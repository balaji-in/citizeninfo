"""Pre-release validation + Desktop & Mobile UX verification workflow."""
import subprocess
import time

base_url = (args.get("baseUrl") or "http://127.0.0.1:8765").rstrip("/")
cb = int(time.time())

phase("Validate Syntax, Catalog & Links (Offline)")
v1 = subprocess.run(
    ["python3", ".agents/skills/author-citizen-guide/scripts/validate_catalog.py"],
    capture_output=True, text=True,
)
log(v1.stdout.strip())
if v1.returncode != 0:
    raise RuntimeError(f"Catalog validation failed:\n{v1.stderr}")

v2 = subprocess.run(
    ["python3", ".agents/skills/audit-source-links/scripts/audit_links.py", "--offline"],
    capture_output=True, text=True,
)
log(v2.stdout.strip())
if v2.returncode != 0:
    raise RuntimeError(f"Offline link structural check failed:\n{v2.stdout}")

phase("Live Desktop & Mobile UX Verification")
routes = [
    ("Home & Nav", f"{base_url}/?cb={cb}#/"),
    ("Departments & Topics", f"{base_url}/?cb={cb}#/departments"),
    ("Life Events & Qualify", f"{base_url}/?cb={cb}#/my-situation"),
    ("Contacts & Helplines", f"{base_url}/?cb={cb}#/contacts"),
    ("Official Sources", f"{base_url}/?cb={cb}#/sources"),
    ("Guide Detail (Metro)", f"{base_url}/?cb={cb}#/guide/hyderabad-metro"),
]

schema = {
    "type": "object",
    "properties": {
        "route": {"type": "string"},
        "desktopPass": {"type": "boolean"},
        "mobilePass": {"type": "boolean"},
        "consoleErrors": {"type": "integer"},
        "notes": {"type": "string"},
    },
    "required": ["route", "desktopPass", "mobilePass", "consoleErrors", "notes"],
}

results = await pipeline(
    routes,
    lambda pair: agent(
        prompt=(
            f"Verify `{pair[0]}` at {pair[1]} on Desktop (1440x900) and Mobile (390x844).\n"
            "Check: 0px horizontal overflow on both viewports, 0 raw i18n keys, 0 console/page errors, "
            "clean visual alignment, and clickable links."
        ),
        schema=schema,
        role=f"Verify {pair[0]}",
        type_name="browser",
        model="flash",
    ),
)

phase("Release Summary")
all_ok = all(r["desktopPass"] and r["mobilePass"] and r["consoleErrors"] == 0 for r in results)
for r in results:
    status = "PASS" if (r["desktopPass"] and r["mobilePass"] and r["consoleErrors"] == 0) else "FAIL"
    print(f"[{status}] {r['route']}: desktop={r['desktopPass']} mobile={r['mobilePass']} errors={r['consoleErrors']} — {r['notes']}")
log("RELEASE_GATE:", "PASS" if all_ok else "FAIL")
