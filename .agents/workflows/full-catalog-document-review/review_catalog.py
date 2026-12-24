"""Fan-out document review workflow across Telangana Citizens Information guide modules."""
import glob

DEFAULT_FILES = sorted(
    glob.glob("data/atomic-*.js")
    + glob.glob("data/guides*.js")
    + ["data/dept-catalog-compiled.js"]
)

target_files = args.get("files") or DEFAULT_FILES

phase("Parallel Guide Review")
log(f"Reviewing {len(target_files)} guide data file(s)...")

schema = {
    "type": "object",
    "properties": {
        "file": {"type": "string"},
        "issues": {
            "type": "array",
            "items": {
                "type": "object",
                "properties": {
                    "guideId": {"type": "string"},
                    "severity": {"type": "string"},
                    "category": {"type": "string"},
                    "summary": {"type": "string"},
                },
                "required": ["guideId", "severity", "category", "summary"],
            },
        },
        "summary": {"type": "string"},
    },
    "required": ["file", "issues", "summary"],
}


async def review_file(path):
    prompt = (
        f"Review `{path}` in Telangana Citizens Information.\n"
        "Check every guide for:\n"
        "1. Plain-language citizen readability and unambiguous document notes (e.g. specify whose bank passbook/certificate and why).\n"
        "2. One-scheme-per-page atomicity (flag merged schemes).\n"
        "3. Complete English and Telugu (en/te) parity across title, summary, facts, ratesTable, eligibility, steps, tips.\n"
        "4. Original Act / Telangana G.O. grounding with verified deep links (zero generic root https://www.indiacode.nic.in links).\n"
        "5. Accurate checklistId and related guide IDs.\n"
        "Do not edit files; return only concrete findings."
    )
    return await agent(
        prompt=prompt,
        schema=schema,
        role=f"Review {path}",
        type_name="research",
        model="flash",
    )


reports = await with_budget(
    lambda: parallel(target_files, review_file),
    max_agents=len(target_files) + 1,
    max_seconds=600,
)

phase("Aggregate Report")
total_issues = sum(len(r.get("issues", [])) for r in reports)
log(f"Completed review of {len(reports)} file(s): {total_issues} issue(s) identified.")
for rep in reports:
    issues = rep.get("issues", [])
    print(f"\n## {rep['file']} ({len(issues)} issues) — {rep['summary']}")
    for iss in issues:
        print(f"  - [{iss['severity']}] {iss['guideId']} ({iss['category']}): {iss['summary']}")
