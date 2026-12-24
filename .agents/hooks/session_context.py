#!/usr/bin/env python3
"""SessionStart hook: inject concise Telangana Citizens Information invariants."""
import json
import sys


def main():
    try:
        sys.stdin.read()
    except Exception:
        pass

    reminder = (
        "Telangana Citizens Information workspace active: "
        "maintain English+Telugu parity, ground every guide in original Acts/G.O.s with verified deep links "
        "(zero generic root indiacode.nic.in URLs), keep one scheme per page, use context-aware offices in js/locator.js, "
        "bump ?v= cache-busters after JS/CSS/data edits (.agents/skills/bump-cache-busters/scripts/bump_version.py), "
        "and validate with .agents/skills/author-citizen-guide/scripts/validate_catalog.py."
    )
    print(json.dumps({
        "injectSteps": [
            {"systemMessage": {"systemMessage": reminder}}
        ]
    }))


if __name__ == "__main__":
    main()
