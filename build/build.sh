#!/usr/bin/env bash
# Full build: figures -> docx (pass 1) -> PDF -> page numbers -> docx (pass 2) -> PDF
set -euo pipefail
cd "$(dirname "$0")/.."
SK=${DOCX_SKILL:-/root/.claude/skills/synced/d5c5db2b-b63d-4acc-a438-4ee29f28ad5d_0092439a-4f19-4a99-8c00-8ea85dfafc1b/docx}
OUT=POME_EL_HackerRank_Case_Study
python3 build/make_figures.py
for pass in 1 2; do
  node build/build_report.js
  zip -d $OUT.docx '*/' >/dev/null 2>&1 || true
  python3 "$SK/scripts/office/soffice.py" --headless --convert-to pdf $OUT.docx >/dev/null 2>&1
  [ $pass = 1 ] && python3 build/compute_toc.py $OUT.pdf
done
pdfinfo $OUT.pdf | grep Pages
