#!/usr/bin/env python3
"""PreToolUse hook: prompt before destructive git operations."""
import json
import re
import sys

DANGEROUS_PATTERNS = (
    r'\bgit\s+push\b[^\n]*(--force\b|-f\b|--force-with-lease\b)',
    r'\bgit\s+reset\s+--hard\b',
    r'\brm\s+-rf\s+\.git\b',
)


def main():
    raw = sys.stdin.read().strip()
    try:
        payload = json.loads(raw) if raw else {}
    except Exception:
        print(json.dumps({'decision': 'allow'}))
        return

    cmd = (payload.get('toolCall', {}).get('args', {}) or {}).get('CommandLine', '')
    for pat in DANGEROUS_PATTERNS:
        if re.search(pat, cmd):
            print(json.dumps({
                'decision': 'ask',
                'reason': 'Destructive git command detected; please confirm before proceeding.'
            }))
            return

    print(json.dumps({'decision': 'allow'}))


if __name__ == '__main__':
    main()
