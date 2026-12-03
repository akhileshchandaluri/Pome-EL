"""Generate report figures. All numbers come from cited public sources (see report references)."""
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
from matplotlib.patches import FancyBboxPatch, FancyArrowPatch
import os

OUT = os.path.join(os.path.dirname(__file__), "..", "figures")
NAVY, TEAL, ORANGE, GREY, LIGHT = "#1F3A5F", "#2A9D8F", "#E76F51", "#6C757D", "#E9EEF4"
plt.rcParams.update({"font.family": "DejaVu Serif", "font.size": 11})

def save(fig, name):
    fig.savefig(os.path.join(OUT, name), dpi=200, bbox_inches="tight", facecolor="white")
    plt.close(fig)

# Fig 1: two-track swimlane timeline (citations are given in the report caption)
cols = ["Nov 2022", "Mar 2023", "Jun 2023", "Mar 2025", "Apr 2025", "Jan 2026", "Apr 2026", "Jul 2026", "Oct 2026"]
lanes = {"env": (2, "External\nenvironment", ORANGE), "int": (1, "Integrity\ntrack", NAVY), "ai": (0, "AI-permitted\ntrack", TEAL)}
events = [
    ("Nov 2022", "env", "ChatGPT\nreleased"),
    ("Mar 2023", "env", "GPT-4\nreleased"),
    ("Jun 2023", "int", "Behavioural AI\nplagiarism\ndetection"),
    ("Mar 2025", "env", "Stealth interview\nassistants\nreported"),
    ("Apr 2025", "int", "Proctor Mode;\ncopy-paste\nblocking"),
    ("Apr 2025", "ai", "AI Interviewer\n(limited\navailability)"),
    ("Jan 2026", "ai", "AI Fluency\ngrade added\nto reports"),
    ("Apr 2026", "int", "Phone & tablet,\nconversation and\nscreen-mirror checks"),
    ("Apr 2026", "ai", "Unguarded AI\nlisted for six\nquestion types"),
    ("Jul 2026", "int", "Gaze detection\n(limited\navailability)"),
    ("Jul 2026", "ai", "AI Fluency uses\nIDE activity;\nPlan Mode"),
    ("Oct 2026", "ai", "Chakra AI\ninterviewer\n(general release)"),
]
fig, ax = plt.subplots(figsize=(14, 5.0))
dx = 1.5
ax.set_xlim(-2.35, (len(cols) - 1) * dx + 0.8); ax.set_ylim(-0.75, 2.5); ax.axis("off")
for key, (y, name, c) in lanes.items():
    ax.add_patch(FancyBboxPatch((-2.3, y - 0.42), (len(cols) - 1) * dx + 3.0, 0.84, boxstyle="round,pad=0.01", fc=c, ec="none", alpha=0.07))
    ax.text(-1.55, y, name, ha="center", va="center", fontsize=9.5, fontweight="bold", color=c)
for i, d in enumerate(cols):
    ax.text(i * dx, -0.62, d, ha="center", va="center", fontsize=8.8, fontweight="bold", color="#333333")
    ax.plot([i * dx, i * dx], [-0.48, 2.45], color="#CCCCCC", lw=0.8, ls=":", zorder=0)
for d, lane, t in events:
    x = cols.index(d) * dx; y, _, c = lanes[lane]
    ax.add_patch(FancyBboxPatch((x - 0.7, y - 0.36), 1.4, 0.72, boxstyle="round,pad=0.02", fc="white", ec=c, lw=1.4, zorder=2))
    ax.text(x, y, t, ha="center", va="center", fontsize=7.0, zorder=3)
save(fig, "fig1_timeline.png")

# Fig 2: 2025 Developer Skills Report statistics
labels = ["Use at least one AI assistant", "Say AI helps finish projects faster",
          "Say AI makes 'gaming' assessments easier", "Find it unfair to lose to candidates\nwho use AI to game tests",
          "Say AI has increased pressure\nto deliver faster"]
vals = [97, 85, 76, 73, 67]
colors = [TEAL, TEAL, ORANGE, ORANGE, GREY]
fig, ax = plt.subplots(figsize=(9, 4.2))
bars = ax.barh(labels[::-1], vals[::-1], color=colors[::-1])
for b, v in zip(bars, vals[::-1]):
    ax.text(v + 1, b.get_y() + b.get_height() / 2, f"{v}%", va="center", fontsize=10, fontweight="bold")
ax.set_xlim(0, 110); ax.set_xlabel("% of respondents")
for s in ["top", "right"]: ax.spines[s].set_visible(False)
ax.set_title("HackerRank 2025 Developer Skills Report: selected findings\n(company-run survey, n = 13,732 respondents)", fontsize=11)
save(fig, "fig2_dsr_stats.png")

# Fig 3: industry cheating-attempt rates (CodeSignal)
fig, ax = plt.subplots(figsize=(7, 3.8))
x = [0, 1]; w = 0.35
a = ax.bar([i - w/2 for i in x], [16, 15], w, color=GREY, label="2024")
b = ax.bar([i + w/2 for i in x], [35, 40], w, color=ORANGE, label="2025")
for bars in (a, b):
    for r in bars:
        ax.text(r.get_x() + r.get_width()/2, r.get_height() + 0.8, f"{int(r.get_height())}%", ha="center", fontsize=10, fontweight="bold")
ax.set_xticks(x); ax.set_xticklabels(["All proctored assessments", "Entry-level assessments"])
ax.set_ylabel("Cheating / fraud attempt rate"); ax.set_ylim(0, 48)
for s in ["top", "right"]: ax.spines[s].set_visible(False)
ax.legend(frameon=False)
ax.set_title("Fraud-attempt rates on CodeSignal proctored assessments\n(competitor-reported; one platform only)", fontsize=11)
save(fig, "fig3_industry_cheating.png")

# Fig 4: fishbone (cause-and-effect) diagram
fig, ax = plt.subplots(figsize=(11, 5))
ax.set_xlim(0, 11); ax.set_ylim(0, 6); ax.axis("off")
ax.annotate("", xy=(9.2, 3), xytext=(0.4, 3), arrowprops=dict(arrowstyle="-|>", lw=2.5, color=NAVY))
ax.text(9.3, 3, "Pressure on the\ncredibility of online\nassessment scores", va="center", fontsize=10.5, fontweight="bold",
        bbox=dict(boxstyle="round,pad=0.4", fc=NAVY, ec=NAVY), color="white")
cats = [
    (1.8, "Technology", True, ["Free GenAI tools solve\ntypical test questions", "LLM output evades\nMOSS-style similarity"]),
    (4.6, "Assessment design", True, ["Algorithm-puzzle questions\nare easy for AI", "Question leakage to\npublic forums"]),
    (7.2, "Remote delivery", True, ["Unsupervised take-home\ntests", "Second devices / screen\nsharing hard to detect"]),
    (1.8, "Candidate behaviour", False, ["Tough job market (74% of\nrespondents report difficulty)", "'Everyone else uses AI'\nnorm"]),
    (4.6, "Customer (employer) side", False, ["Unclear policies on\nallowed AI use", "High-volume screening\nrelies on auto-scores"]),
    (7.2, "Industry / market", False, ["Rival platforms advertise\nintegrity features", "Job reality now includes\nAI-assisted coding"]),
]
for x, name, top, items in cats:
    y0 = 5.4 if top else 0.6
    ax.plot([x, x + 1.2], [y0, 3], color=GREY, lw=1.5)
    ax.text(x, y0 + (0.25 if top else -0.25), name, ha="center", va="bottom" if top else "top", fontsize=10, fontweight="bold", color=ORANGE)
    for k, it in enumerate(items):
        frac = 0.3 + 0.35 * k
        px = x + 1.2 * frac; py = y0 + (3 - y0) * frac
        ax.plot([px - 0.25, px], [py, py], color=GREY, lw=1)
        ax.text(px - 0.3, py, it, ha="right", va="center", fontsize=7.8)
save(fig, "fig4_fishbone.png")

# Fig 5: open-systems view
fig, ax = plt.subplots(figsize=(11, 4.6))
ax.set_xlim(0, 11); ax.set_ylim(0, 5); ax.axis("off")
ax.add_patch(FancyBboxPatch((0.15, 0.15), 10.7, 4.7, boxstyle="round,pad=0.05", fc="#FBFBFB", ec=GREY, ls="--"))
ax.text(5.5, 4.6, "External environment: generative AI tools, competitors (CodeSignal, HackerEarth, Codility),\nemployer expectations, candidate behaviour, privacy expectations",
        ha="center", va="center", fontsize=9, style="italic", color=GREY)
boxes = [(0.5, "INPUTS", "Engineers & data scientists\nQuestion library\nPlatform activity data\nAI models (external)\nCustomer feedback", TEAL),
         (4.0, "TRANSFORMATION", "Assessment design\nIntegrity models\n(plagiarism / proctoring)\nAI-assisted IDE (no AI /\nguarded / unguarded)\nAI interviewer", NAVY),
         (7.5, "OUTPUTS", "Skill signals for employers\nIntegrity flags & AI\ntranscripts for recruiters\nCandidate experience", ORANGE)]
for x, h, body, c in boxes:
    ax.add_patch(FancyBboxPatch((x, 1.0), 3.0, 2.9, boxstyle="round,pad=0.05", fc="white", ec=c, lw=2))
    ax.text(x + 1.5, 3.55, h, ha="center", fontsize=11, fontweight="bold", color=c)
    ax.text(x + 1.5, 2.35, body, ha="center", va="center", fontsize=9)
for x in (3.55, 7.05):
    ax.annotate("", xy=(x + 0.4, 2.45), xytext=(x, 2.45), arrowprops=dict(arrowstyle="-|>", lw=2, color=GREY))
ax.annotate("", xy=(2.0, 0.95), xytext=(9.0, 0.95), arrowprops=dict(arrowstyle="-|>", lw=1.5, color=GREY, connectionstyle="arc3,rad=0.25"))
ax.text(5.5, 0.32, "FEEDBACK: flag reviews, customer input, survey data → revise models, features and questions", ha="center", fontsize=9, color=GREY)
save(fig, "fig5_systems.png")

# Fig 7: the detection arms race (cycle)
import math
fig, ax = plt.subplots(figsize=(11, 7.0)); ax.set_xlim(-6.4, 6.4); ax.set_ylim(-4.3, 4.3); ax.axis("off"); ax.set_aspect("equal")
steps = [("New capability appears", "Generative AI produces fresh\ncode on demand (2022–23)", ORANGE),
         ("Control added", "Behavioural plagiarism\ndetection (2023)", NAVY),
         ("Misconduct shifts (reported)", "Second devices, stealth\ninterview assistants (2025)", ORANGE),
         ("Further controls added", "Proctoring; device, screen-\nmirroring, gaze checks (2025–26)", NAVY),
         ("Side effects to manage", "More personal data collected;\nmore flags for human review", GREY)]
R = 3.7
for i, (h, b, c) in enumerate(steps):
    a = math.pi / 2 - i * 2 * math.pi / len(steps)
    x, y = 4.3 * math.cos(a), 3.3 * math.sin(a)
    ax.add_patch(FancyBboxPatch((x - 1.9, y - 0.72), 3.8, 1.44, boxstyle="round,pad=0.06", fc="white", ec=c, lw=2))
    ax.text(x, y + 0.36, h, ha="center", va="center", fontsize=9.6, fontweight="bold", color=c)
    ax.text(x, y - 0.22, b, ha="center", va="center", fontsize=8.3)
    a2 = a - 2 * math.pi / len(steps)
    p1 = (3.0 * math.cos(a - 0.42), 2.2 * math.sin(a - 0.42)); p2 = (3.0 * math.cos(a2 + 0.42), 2.2 * math.sin(a2 + 0.42))
    ax.add_patch(FancyArrowPatch(p1, p2, connectionstyle="arc3,rad=-0.35", arrowstyle="-|>", mutation_scale=16, lw=1.6, color=GREY))
ax.text(0, 0.15, "DETECTION–EVASION\nCYCLE", ha="center", va="center", fontsize=12.5, fontweight="bold", color=NAVY)
ax.text(0, -0.55, "(team interpretation)", ha="center", va="center", fontsize=9.5, style="italic", color=GREY)
save(fig, "fig7_arms_race.png")

# Fig 8: proposed AI-Permitted Assessment Model (student proposal)
fig, ax = plt.subplots(figsize=(12, 5.0)); ax.set_xlim(0, 12); ax.set_ylim(0, 5.0); ax.axis("off")
ax.add_patch(FancyBboxPatch((0.2, 4.15), 11.6, 0.7, boxstyle="round,pad=0.04", fc=NAVY, ec=NAVY))
ax.text(6, 4.5, "AI-PERMITTED ASSESSMENT MODEL (APAM): five additions to existing capabilities",
        ha="center", va="center", color="white", fontsize=11.5, fontweight="bold")
ax.add_patch(FancyBboxPatch((0.2, 3.45), 11.6, 0.5, boxstyle="round,pad=0.03", fc=LIGHT, ec=GREY, lw=1))
ax.text(6, 3.7, "Existing foundation: AI-Assisted Tests (no AI / guarded / unguarded) · AI transcript · AI Fluency · project and repository questions · AI interviewer",
        ha="center", va="center", fontsize=8.8, color="#333333", style="italic")
pillars = [("1. Role-based\nAI defaults", "AI-permitted settings\nby role, with guidance\nfor employers"),
           ("2. AI-solvability\ntesting", "Questions tried against\ncurrent AI models\nbefore release"),
           ("3. Seeded-defect\nreview", "Find and fix planted\ndefects in AI-generated\ncode"),
           ("4. Explain and\nextend", "Interview starts from the\ncandidate's own screening\nsubmission"),
           ("5. Validation and\ngovernance", "Published validity and\nerror data; audit;\ncandidate appeals")]
for i, (hd, b_) in enumerate(pillars):
    x = 0.2 + i * 2.35
    ax.add_patch(FancyBboxPatch((x, 1.25), 2.15, 2.0, boxstyle="round,pad=0.04", fc="#F2F8F7", ec=TEAL, lw=1.8))
    ax.text(x + 1.075, 2.75, hd, ha="center", va="center", fontsize=9.8, fontweight="bold", color=NAVY)
    ax.text(x + 1.075, 1.95, b_, ha="center", va="center", fontsize=8.8)
ax.add_patch(FancyBboxPatch((0.2, 0.2), 11.6, 0.85, boxstyle="round,pad=0.04", fc="#FDEDE8", ec=ORANGE, lw=1.5))
ax.text(6, 0.62, "Foundation: risk-triggered integrity. Identity and single-device check as baseline;\nmore intrusive signals only on defined risk indicators, always with human review",
        ha="center", va="center", fontsize=9.6, color="#9C3B22", fontweight="bold")
save(fig, "fig8_apam_model.png")

print("figures written:", sorted(os.listdir(OUT)))
