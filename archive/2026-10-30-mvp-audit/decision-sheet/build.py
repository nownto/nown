import sys, subprocess
from pathlib import Path
sys.path.insert(0, "/Users/niko/Library/Mobile Documents/iCloud~md~obsidian/Documents/Full-stack publishing/tools/newspaper-layout")
import newspaper
here = Path(__file__).resolve().parent
md = (here / "sheet.md").read_text(encoding="utf-8")
src = here / "sheet.full.md"
src.write_text(newspaper.header(title="Nown", subtitle="The MVP audit: what gates a buildable spec, how long it takes, and nine rulings to mark by hand",
                                label="DECISION SHEET", date="30 October 2026", kind="Rulings", meta="six of nine gate the quorum close") + md, encoding="utf-8")
out = here / "nown-decision-sheet-2026-10-30.pdf"
cmd = ["pandoc", str(src), "-o", str(out), "--pdf-engine=xelatex", "--top-level-division=chapter",
       "--lua-filter", str(newspaper.LUA), "--lua-filter", str(here / "spec-div.lua"),
       "-V", "colorlinks=true", "-V", "linkcolor=black", "-V", "urlcolor=black", "-V", "filecolor=black", "-V", "citecolor=black"]
r = subprocess.run(cmd, capture_output=True, text=True)
print("rc", r.returncode)
if r.returncode:
    print(r.stderr[-4000:])
else:
    print("built", out)
