"""Staged live source-link & deep-link audit workflow."""
import json
import subprocess

offline = bool(args.get("offline", False))

phase("Run URL Audit")
cmd = [
    "python3",
    ".agents/skills/audit-source-links/scripts/audit_links.py",
    "--json-out",
    "/tmp/citizeninfo_link_audit.json",
]
if offline:
    cmd.append("--offline")

proc = subprocess.run(cmd, capture_output=True, text=True)
log(proc.stdout.strip())

if proc.returncode == 0:
    print("ALL_LINKS_VALID: Zero structural or live reachability issues found.")
else:
    phase("Cluster & Recommend Official Replacements")
    raw = open("/tmp/citizeninfo_link_audit.json", encoding="utf-8").read() if not offline else "{}"
    data = json.loads(raw) if raw.strip() else {}
    bad = [
        r for r in data.get("results", [])
        if r.get("category") not in ("OK", "HTTP_302", "WAF_403")
    ]
    clusters = {
        "telangana": [r for r in bad if "telangana" in r["url"] or "tg" in r["url"] or "ts" in r["url"]],
        "indiacode": [r for r in bad if "indiacode" in r["url"]],
        "central": [
            r for r in bad
            if "indiacode" not in r["url"] and "telangana" not in r["url"] and "tg" not in r["url"] and "ts" not in r["url"]
        ],
    }
    non_empty = [(name, items) for name, items in clusters.items() if items]
    schema = {
        "type": "object",
        "properties": {
            "cluster": {"type": "string"},
            "recommendations": {
                "type": "array",
                "items": {
                    "type": "object",
                    "properties": {
                        "oldUrl": {"type": "string"},
                        "newUrl": {"type": "string"},
                        "notes": {"type": "string"},
                    },
                    "required": ["oldUrl", "newUrl", "notes"],
                },
            },
        },
        "required": ["cluster", "recommendations"],
    }

    async def resolve_cluster(pair):
        cname, items = pair
        sample = "\n".join(f"- {r['url']} ({r['category']}) ref={r['refs'][0]}" for r in items[:40])
        return await agent(
            prompt=(
                f"Find verified live official government replacement URLs (deep links wherever applicable) "
                f"for these failing `{cname}` URLs in Telangana Citizens Information:\n{sample}\n"
                "Use search_web to confirm official domains. Never guess India Code handles."
            ),
            schema=schema,
            role=f"Resolve {cname} links",
            type_name="research",
            model="flash",
        )

    recs = await parallel(non_empty, resolve_cluster)
    for rec in recs:
        print(f"\n### {rec['cluster']} ({len(rec['recommendations'])} fixes)")
        for item in rec["recommendations"]:
            print(f"  - {item['oldUrl']} -> {item['newUrl']} ({item['notes']})")
