#!/usr/bin/env python3
"""Audit explicit and inline source URLs in Telangana Citizens Information."""
import argparse
import concurrent.futures
import glob
import json
import re
import socket
import ssl
import subprocess
import sys
import urllib.error
import urllib.parse
import urllib.request

URL_RE = re.compile(r'https?://[^\s"\'<>\]\)—–]+')
INLINE_RE = re.compile(
    r'(?:^|[\s(「"\'›–—•])((?:https?:\/\/)?(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?)\.)+'
    r'(?:gov\.in|nic\.in|org\.in|ac\.in|edu\.in|co\.in|res\.in|org|com|info|in|net|io|gov)'
    r'(?![a-z0-9])(?:\/[^\s<>"\'()\[\]）,;。—–]*)?)'
)
KNOWN_DEAD = (
    'Applicationforms.htm',
    'online.tgsrtcpass.com',
    'epassonlinelinks.do',
    'ipass.telangana.gov.in/incentive.aspx',
    'bcwelfare.telangana.gov.in',
    'minorities.telangana.gov.in',
    'endowments.telangana.gov.in',
    'hmfw.telangana.gov.in',
    'randb.telangana.gov.in',
    'kviconline.gov.in',
    'pmayg.nic.in',
    'tsocmms.nic.in',
    'hrcnet.nic.in',
    'rajannarajanna',
    'ttgbcstudycircle',
)
UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36'


def collect_urls():
    url_map = {}
    structural_issues = []
    for path in sorted(glob.glob('data/*.js') + ['js/locator.js']):
        with open(path, encoding='utf-8') as f:
            for i, line in enumerate(f, 1):
                if 'import ' in line or 'sub.guides.in' in line or 'id.includes' in line:
                    continue
                for bad in KNOWN_DEAD:
                    if bad in line:
                        structural_issues.append((f'{path}:{i}', 'KNOWN_DEAD', bad))
                if re.search(r'https?://[^\s"\']+[—–]', line) or re.search(r'\.(?:htm|html|jsp|aspx|do)[—–]', line):
                    structural_issues.append((f'{path}:{i}', 'EM_DASH_URL', line.strip()[:100]))
                if re.search(r'"?url"?:\s*["\']https://www\.indiacode\.nic\.in/?["\']', line):
                    structural_issues.append((f'{path}:{i}', 'ROOT_INDIACODE', 'https://www.indiacode.nic.in'))

                found = set()
                for m in URL_RE.finditer(line):
                    u = m.group(0).rstrip('.,;:!?)')
                    if any(skip in u for skip in ('127.0.0.1', 'localhost', 'fonts.google', 'w3.org', 'google.com/maps', '${')):
                        continue
                    found.add(u)
                for m in INLINE_RE.finditer(line):
                    raw = m.group(1).rstrip('.,;:!?)')
                    if any(skip in raw for skip in ('127.0.0.1', 'localhost', 'fonts.google', 'w3.org', 'google.com/maps', '${')):
                        continue
                    host = re.sub(r'^https?://', '', raw, flags=re.I).split('/')[0]
                    first_lbl = host.split('.')[0]
                    if not first_lbl or len(first_lbl) < 2 or any(c.isupper() for c in host):
                        continue
                    u = raw if re.match(r'^https?://', raw, re.I) else 'https://' + raw
                    found.add(u)
                for u in found:
                    url_map.setdefault(u, []).append(f'{path}:{i}')
    return url_map, structural_issues


def curl_fallback(url):
    try:
        p = subprocess.run(
            ['curl', '-sS', '-k', '-L', '--max-time', '14', '-o', '/dev/null', '-w', '%{http_code}', '-A', UA, url],
            capture_output=True, text=True, timeout=16,
        )
        code = int(p.stdout.strip() or '0')
        if 200 <= code < 400:
            return {'url': url, 'category': 'OK', 'status': code, 'method': 'curl'}
        if code in (401, 403, 429):
            return {'url': url, 'category': 'WAF_403', 'status': code, 'method': 'curl'}
        if code in (404, 410):
            return {'url': url, 'category': 'BROKEN_404', 'status': code, 'method': 'curl'}
        if code > 0:
            return {'url': url, 'category': f'HTTP_{code}', 'status': code, 'method': 'curl'}
        return None
    except Exception:
        return None


def check_live(url):
    host = urllib.parse.urlparse(url).hostname
    if not host:
        return {'url': url, 'category': 'INVALID_URL', 'detail': 'Missing hostname'}
    try:
        socket.getaddrinfo(host, None)
    except socket.gaierror as e:
        return {'url': url, 'category': 'DNS_DEAD', 'detail': str(e)}

    ctx_ok = ssl.create_default_context()
    ctx_no = ssl._create_unverified_context()
    for ctx_name, ctx in (('verified', ctx_ok), ('unverified', ctx_no)):
        for method in ('HEAD', 'GET'):
            try:
                req = urllib.request.Request(url, method=method, headers={'User-Agent': UA})
                with urllib.request.urlopen(req, timeout=12, context=ctx) as resp:
                    return {'url': url, 'category': 'OK' if 200 <= resp.status < 400 else f'HTTP_{resp.status}', 'status': resp.status}
            except urllib.error.HTTPError as e:
                if method == 'HEAD' and e.code in (400, 403, 404, 405, 406, 500, 501, 503):
                    continue
                cf = curl_fallback(url)
                if cf and cf['category'] in ('OK', 'WAF_403'):
                    return cf
                cat = 'WAF_403' if e.code in (401, 403, 406, 429) else ('BROKEN_404' if e.code in (404, 410) else f'HTTP_{e.code}')
                return {'url': url, 'category': cat, 'status': e.code, 'detail': str(e.reason)}
            except Exception as e:
                if method == 'HEAD':
                    continue
                if ctx_name == 'verified':
                    break
                cf = curl_fallback(url)
                if cf:
                    return cf
                return {'url': url, 'category': 'TIMEOUT' if 'timed out' in str(e).lower() else 'CONN_ERR', 'detail': str(e)}
    return curl_fallback(url) or {'url': url, 'category': 'CONN_ERR', 'detail': 'Exhausted retries'}


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--offline', action='store_true', help='Run fast structural audit without network calls')
    parser.add_argument('--json-out', default='', help='Optional path to write full JSON report')
    args = parser.parse_args()

    url_map, structural = collect_urls()
    print(f'Discovered {len(url_map)} unique URLs across {sum(len(v) for v in url_map.values())} references.')
    print(f'Structural issues: {len(structural)}')
    for loc, kind, detail in structural:
        print(f'  [{kind}] {loc}: {detail}')

    if args.offline:
        sys.exit(1 if structural else 0)

    results = []
    with concurrent.futures.ThreadPoolExecutor(max_workers=28) as ex:
        for res in ex.map(check_live, sorted(url_map.keys())):
            res['refs'] = url_map[res['url']]
            results.append(res)

    by_cat = {}
    for r in results:
        by_cat.setdefault(r['category'], []).append(r)

    print('\n=== LIVE AUDIT SUMMARY ===')
    for k in sorted(by_cat):
        print(f'  {k}: {len(by_cat[k])}')

    bad_total = 0
    for k in sorted(c for c in by_cat if c not in ('OK', 'HTTP_302', 'WAF_403')):
        print(f'\n--- {k} ({len(by_cat[k])}) ---')
        for r in by_cat[k]:
            bad_total += 1
            print(f"  {r['url']} [{r.get('status', '')} {r.get('detail', '')[:70]}] ({r['refs'][0]})")

    if args.json_out:
        with open(args.json_out, 'w', encoding='utf-8') as f:
            json.dump({'structural': structural, 'summary': {k: len(v) for k, v in by_cat.items()}, 'results': results}, f, indent=2)

    sys.exit(1 if (structural or bad_total) else 0)


if __name__ == '__main__':
    main()
