"""Find the printed page number of each heading in the rendered PDF -> build/toc_pages.json"""
import json, subprocess, sys, re, os
pdf = sys.argv[1]; here = os.path.dirname(os.path.abspath(__file__))
heads = json.load(open(os.path.join(here, "headings.json")))
n = int(re.search(r"Pages:\s+(\d+)", subprocess.run(["pdfinfo", pdf], capture_output=True, text=True).stdout).group(1))
norm = lambda t: re.sub(r"\s+", " ", t.replace("’", "'"))
pages = [norm(subprocess.run(["pdftotext", "-f", str(i), "-l", str(i), pdf, "-"], capture_output=True, text=True).stdout) for i in range(1, n + 1)]
start = next(i for i, t in enumerate(pages) if "The case falls under the problem categories" in t)
out, cur = {}, start
for h in heads:
    k = norm(h)
    for i in range(cur, n):
        if k in pages[i]:
            out[h] = i - start + 1; cur = i; break
    else:
        print("NOT FOUND:", h)
json.dump(out, open(os.path.join(here, "toc_pages.json"), "w"), indent=1)
print(len(out), "of", len(heads), "headings located")
