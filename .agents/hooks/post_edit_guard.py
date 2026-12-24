#!/usr/bin/env python3
"""PostToolUse hook: fast structural link & syntax check after editing JS/data/HTML files."""
import json
import os
import re
import subprocess
import sys

KNOWN_DEAD = (
    'Applicationforms.htm',
    'online.tgsrtcpass.com',
    'epassonlinelinks.do',
    'bcwelfare.telangana.gov.in',
    'minorities.telangana.gov.in',
    'endowments.telangana.gov.in',
    'hmfw.telangana.gov.in',
    'randb.telangana.gov.in',
    'kviconline.gov.in',
    'pmayg.nic.in',
    'tsocmms.nic.in',
    'hrcnet.nic.in',
)
JSC = '/System/Library/Frameworks/JavaScriptCore.framework/Versions/A/Helpers/jsc'


def main():
    raw = sys.stdin.read().strip()
    try:
        payload = json.loads(raw) if raw else {}
    except Exception:
        print('{}')
        return

    tool_args = payload.get('toolCall', {}).get('args', {}) or {}
    path = tool_args.get('Path') or tool_args.get('path') or ''
    if not path or not os.path.isfile(path):
        print('{}')
        return

    norm = path.replace('\\', '/')
    if not (norm.endswith('.js') and ('/data/' in norm or '/js/' in norm)):
        print('{}')
        return

    warnings = []
    try:
        text = open(path, encoding='utf-8').read()
        for bad in KNOWN_DEAD:
            if bad in text:
                warnings.append(f'Known-dead URL detected: {bad}')
        if re.search(r'"?url"?:\s*["\']https://www\.indiacode\.nic\.in/?["\']', text):
            warnings.append('Generic root https://www.indiacode.nic.in URL found — use a deep link.')
        if re.search(r'\.(?:htm|html|jsp|aspx|do)[—–]', text):
            warnings.append('URL directly concatenated with em-dash/en-dash — add spaces around dash.')
    except Exception:
        pass

    if os.path.exists(JSC) and norm.endswith('/js/app.js'):
        check = (
            f"const s = readFile({json.dumps(path)});"
            r"new Function(s.replace(/import[\s\S]*?from\s+['\"][^'\"]+['\"];/g, ''));"
        )
        res = subprocess.run([JSC, '-e', check], capture_output=True, text=True)
        if res.returncode != 0:
            warnings.append(f'JS syntax error in {os.path.basename(path)}: {res.stderr.strip()[:160]}')

    if warnings:
        sys.stderr.write('[citizeninfo-guard] ' + ' | '.join(warnings) + '\n')

    print('{}')


if __name__ == '__main__':
    main()
