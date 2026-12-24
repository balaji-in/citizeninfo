#!/usr/bin/env python3
"""Consistently bump ?v=N cache-buster query strings across HTML, JS, and data ES module imports."""
import argparse
import re

TARGETS = [
    'index.html',
    'js/app.js',
    'js/locator.js',
    'data/guides.js',
    'data/sources.js',
]

VER_RE = re.compile(r'(\.(?:js|css))\?v=(\d+)')


def find_max_version():
    highest = 1
    for path in TARGETS:
        with open(path, encoding='utf-8') as f:
            for m in VER_RE.finditer(f.read()):
                highest = max(highest, int(m.group(2)))
    return highest


def main():
    parser = argparse.ArgumentParser()
    group = parser.add_mutually_exclusive_group(required=True)
    group.add_argument('--next', action='store_true', help='Increment highest ?v=N by 1')
    group.add_argument('--version', type=int, help='Explicit integer version to set')
    parser.add_argument('--dry-run', action='store_true', help='Preview without writing files')
    args = parser.parse_args()

    new_v = (find_max_version() + 1) if args.next else args.version
    total = 0
    for path in TARGETS:
        with open(path, encoding='utf-8') as f:
            orig = f.read()
        updated, count = VER_RE.subn(rf'\1?v={new_v}', orig)
        if count and not args.dry_run:
            with open(path, 'w', encoding='utf-8') as f:
                f.write(updated)
        if count:
            print(f'{path}: {count} reference(s) -> ?v={new_v}')
            total += count
    print(f'Total updated: {total} (dry_run={args.dry_run})')


if __name__ == '__main__':
    main()
