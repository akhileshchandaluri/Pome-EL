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

# Fig 1: timeline of disruption and response
events = [
    ("Nov 2022", "ChatGPT released\npublicly", "env"),
    ("Mar 2023", "GPT-4 released;\ncan bypass MOSS\nsimilarity checks [4]", "env"),
    ("7 Jun 2023", "HackerRank launches\nAI-powered plagiarism\ndetection (93% claimed) [3][4]", "org"),
    ("Q4 2024–\nearly 2025", "Developer Skills Report:\n13,732 respondents,\n102 countries [5]", "org"),
    ("13 Mar 2025", "'AI Day' – Proctor Mode,\nAI Interviewer announced [6]", "org"),
    ("Apr 2025", "Proctor Mode & AI\nInterviewer go live\n(limited availability) [7]", "org"),
    ("Mar 2025", "Stealth AI 'interview\ncopilots' (e.g. Interview\nCoder) reported [18][19]", "env"),
    ("Apr 2026", "Phone/tablet object\ndetection, conversation &\nscreen-mirroring checks [20]", "org"),
]
fig, ax = plt.subplots(figsize=(13, 4.4))
ax.axhline(0, color=GREY, lw=2, zorder=1)
for i, (d, t, kind) in enumerate(events):
    c = ORANGE if kind == "env" else NAVY
    ax.scatter(i, 0, s=140, color=c, zorder=3)
    up = i % 2 == 0
    y = 0.55 if up else -0.55
    ax.plot([i, i], [0, y * 0.7], color=c, lw=1.2, zorder=2)
    ax.text(i, y, t, ha="center", va="bottom" if up else "top", fontsize=8.2,
            bbox=dict(boxstyle="round,pad=0.35", fc=LIGHT, ec=c, lw=1))
    ax.text(i, -0.12 if up else 0.12, d, ha="center", va="top" if up else "bottom", fontsize=8.6, fontweight="bold", color=c)
ax.set_xlim(-0.6, len(events) - 0.4); ax.set_ylim(-1.45, 1.45); ax.axis("off")
ax.scatter([], [], color=ORANGE, label="External environment change")
ax.scatter([], [], color=NAVY, label="HackerRank management response")
ax.legend(loc="lower center", bbox_to_anchor=(0.5, -0.12), ncol=2, frameon=False, fontsize=9)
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
ax.set_title("HackerRank 2025 Developer Skills Report – selected findings (n = 13,732)", fontsize=11)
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
ax.set_title("Industry indicator: assessment fraud attempts (CodeSignal data)", fontsize=11)
save(fig, "fig3_industry_cheating.png")

# Fig 4: fishbone (cause-and-effect) diagram
fig, ax = plt.subplots(figsize=(11, 5))
ax.set_xlim(0, 11); ax.set_ylim(0, 6); ax.axis("off")
ax.annotate("", xy=(9.2, 3), xytext=(0.4, 3), arrowprops=dict(arrowstyle="-|>", lw=2.5, color=NAVY))
ax.text(9.3, 3, "Erosion of trust in\nonline coding\nassessment results", va="center", fontsize=10.5, fontweight="bold",
        bbox=dict(boxstyle="round,pad=0.4", fc=NAVY, ec=NAVY), color="white")
cats = [
    (1.8, "Technology", True, ["Free GenAI tools solve\ntypical test questions", "LLM output evades\nMOSS-style similarity"]),
    (4.6, "Assessment design", True, ["Algorithm-puzzle questions\nare easy for AI", "Question leakage to\npublic forums"]),
    (7.2, "Remote delivery", True, ["Unsupervised take-home\ntests", "Second devices / screen\nsharing hard to detect"]),
    (1.8, "Candidate behaviour", False, ["Tough job market (74% struggle\nto land jobs) [5]", "'Everyone else uses AI'\nnorm"]),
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
boxes = [(0.5, "INPUTS", "Engineers & data scientists\nQuestion library\nPlatform data (3M+\nassessments/yr) [5]\nCustomer feedback", TEAL),
         (4.0, "TRANSFORMATION", "Assessment design\nIntegrity models\n(plagiarism / proctoring)\nAI Interviewer & AI IDE\nProduct release cycles", NAVY),
         (7.5, "OUTPUTS", "Trustworthy skill signals\nIntegrity reports for\nrecruiters\nFair candidate experience", ORANGE)]
for x, h, body, c in boxes:
    ax.add_patch(FancyBboxPatch((x, 1.0), 3.0, 2.9, boxstyle="round,pad=0.05", fc="white", ec=c, lw=2))
    ax.text(x + 1.5, 3.55, h, ha="center", fontsize=11, fontweight="bold", color=c)
    ax.text(x + 1.5, 2.35, body, ha="center", va="center", fontsize=9)
for x in (3.55, 7.05):
    ax.annotate("", xy=(x + 0.4, 2.45), xytext=(x, 2.45), arrowprops=dict(arrowstyle="-|>", lw=2, color=GREY))
ax.annotate("", xy=(2.0, 0.95), xytext=(9.0, 0.95), arrowprops=dict(arrowstyle="-|>", lw=1.5, color=GREY, connectionstyle="arc3,rad=0.25"))
ax.text(5.5, 0.32, "FEEDBACK: flagged-session reviews, customer complaints, survey data → retrain models, redesign questions", ha="center", fontsize=9, color=GREY)
save(fig, "fig5_systems.png")

# Fig 6: three-layer integrity response (student analytical framework)
fig, ax = plt.subplots(figsize=(10, 3.6))
ax.set_xlim(0, 10); ax.set_ylim(0, 3.6); ax.axis("off")
layers = [("1. DETECT (2023)", "AI-powered plagiarism detection:\ndozens of behavioural signals,\n93% accuracy claimed [4]", GREY),
          ("2. DETER (2025)", "Proctor Mode: real-time AI\nmonitoring, session replay,\nflagged-session reports [6][7]", TEAL),
          ("3. PARTIAL OPENING (2025–26)", "AI allowed only in a limited,\n‘guarded’ form in screening tests;\nunguarded only in live interviews [8]", NAVY)]
for i, (h, b, c) in enumerate(layers):
    x = 0.2 + i * 3.3
    ax.add_patch(FancyBboxPatch((x, 0.3), 3.0, 2.9, boxstyle="round,pad=0.05", fc=c, ec=c))
    ax.text(x + 1.5, 2.75, h, ha="center", color="white", fontsize=11, fontweight="bold")
    ax.text(x + 1.5, 1.55, b, ha="center", va="center", color="white", fontsize=9.3)
    if i < 2:
        ax.annotate("", xy=(x + 3.32, 1.75), xytext=(x + 3.02, 1.75), arrowprops=dict(arrowstyle="-|>", lw=2, color="black"))
save(fig, "fig6_three_layers.png")
# Fig 7: the detection arms race (cycle)
import math
fig, ax = plt.subplots(figsize=(11, 7.0)); ax.set_xlim(-6.4, 6.4); ax.set_ylim(-4.3, 4.3); ax.axis("off"); ax.set_aspect("equal")
steps = [("New cheating method", "Generative AI writes fresh\ncode (2022–23) [10][11]", ORANGE),
         ("Platform adds a control", "AI plagiarism detection\n(Jun 2023) [3]", NAVY),
         ("Cheating moves elsewhere", "Second screens, phones,\nstealth AI copilots [18][19]", ORANGE),
         ("Platform adds a control", "Proctor Mode, phone & screen-\nmirroring detection (2025–26) [7][20]", NAVY),
         ("Costs rise for everyone", "More surveillance, false flags,\nworse candidate experience [21]", GREY)]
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
ax.text(0, 0, "DETECTION\nARMS RACE", ha="center", va="center", fontsize=13, fontweight="bold", color=NAVY)
save(fig, "fig7_arms_race.png")

# Fig 8: proposed AI-Permitted Assessment Model (student proposal)
fig, ax = plt.subplots(figsize=(12, 4.6)); ax.set_xlim(0, 12); ax.set_ylim(0, 4.6); ax.axis("off")
ax.add_patch(FancyBboxPatch((0.2, 3.6), 11.6, 0.85, boxstyle="round,pad=0.04", fc=NAVY, ec=NAVY))
ax.text(6, 4.02, "AI-PERMITTED ASSESSMENT MODEL (APAM)\nAI is allowed openly; the test is designed so that AI alone is not enough",
        ha="center", va="center", color="white", fontsize=11.5, fontweight="bold")
pillars = [("1. Open, logged AI", "Built-in AI assistant\navailable to everyone;\nevery prompt logged"),
           ("2. AI-resistant tasks", "Large existing codebase,\nambiguous requirements,\nbusiness constraints"),
           ("3. Debug-the-AI", "Candidate reviews and\nfixes flawed AI-generated\ncode"),
           ("4. Process scoring", "Score how AI is used:\nprompting, verifying,\naccepting / rejecting"),
           ("5. Explain & extend", "Short live / AI-led viva:\nexplain own code, then\nhandle a change request")]
for i, (h, b) in enumerate(pillars):
    x = 0.2 + i * 2.35
    ax.add_patch(FancyBboxPatch((x, 1.3), 2.15, 2.1, boxstyle="round,pad=0.04", fc="#F2F8F7", ec=TEAL, lw=1.8))
    ax.text(x + 1.075, 3.0, h, ha="center", va="center", fontsize=10, fontweight="bold", color=NAVY)
    ax.text(x + 1.075, 2.1, b, ha="center", va="center", fontsize=9.3)
ax.add_patch(FancyBboxPatch((0.2, 0.2), 11.6, 0.9, boxstyle="round,pad=0.04", fc="#FDEDE8", ec=ORANGE, lw=1.5))
ax.text(6, 0.65, "Light-touch integrity base: identity check + single-device check only (replaces heavy webcam surveillance)",
        ha="center", va="center", fontsize=10.5, color="#9C3B22", fontweight="bold")
save(fig, "fig8_apam_model.png")

print("figures written:", sorted(os.listdir(OUT)))
