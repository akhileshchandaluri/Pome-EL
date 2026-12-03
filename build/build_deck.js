// Builds the POME EL Phase 2 presentation, consistent with the report.
// Run from build/: node build_deck.js -> ../POME_EL_HackerRank_Presentation.pptx
const path = require("path");
const pptxgen = require("pptxgenjs");
const { applyTheme } = require(process.env.PPTX_SKILL
  ? path.join(process.env.PPTX_SKILL, "scripts/apply_theme.js")
  : "/root/.claude/skills/synced/d5c5db2b-b63d-4acc-a438-4ee29f28ad5d_0092439a-4f19-4a99-8c00-8ea85dfafc1b/pptx/scripts/apply_theme.js");

const FIG = (f) => path.join(__dirname, "..", "figures", f);
const OUT = path.join(__dirname, "..", "POME_EL_HackerRank_Presentation.pptx");

const THEME = {
  name: "POME HackerRank", headFontFace: "Cambria", bodyFontFace: "Calibri",
  colors: { dk1: "1B1F24", lt1: "FFFFFF", dk2: "1F3A5F", lt2: "EEF2F7",
    accent1: "1F3A5F", accent2: "2A9D8F", accent3: "E76F51", accent4: "6C757D", accent5: "F4A261", accent6: "264653",
    hlink: "2A9D8F", folHlink: "6C757D" },
};
const HEX = { navy: "1F3A5F", teal: "2A9D8F", coral: "E76F51", grey: "6C757D", light: "EEF2F7", white: "FFFFFF", ink: "1B1F24" };

const pres = new pptxgen();
pres.layout = "LAYOUT_WIDE"; // 13.33 x 7.5
pres.theme = { headFontFace: THEME.headFontFace, bodyFontFace: THEME.bodyFontFace };
pres.title = "Beyond Detection – HackerRank case study (POME EL)";
const C = pres.SchemeColor;
const W = 13.333;

// ---------- layouts ----------
pres.defineSlideMaster({
  title: "DARK", background: { color: C.text2 },
  objects: [
    { placeholder: { options: { name: "title", type: "title", x: 0.8, y: 2.0, w: 11.7, h: 1.9, fontSize: 40, bold: true, color: C.background1, valign: "bottom" }, text: "" } },
    { placeholder: { options: { name: "body", type: "body", x: 0.8, y: 4.1, w: 11.7, h: 2.2, fontSize: 18, color: C.background2, valign: "top" }, text: "" } },
  ],
});
pres.defineSlideMaster({
  title: "CONTENT", background: { color: C.background1 },
  margin: [0.5, 0.6, 0.8, 0.6],
  objects: [
    { placeholder: { options: { name: "title", type: "title", x: 0.6, y: 0.35, w: 12.1, h: 0.9, fontSize: 32, bold: true, color: C.text2, valign: "middle" }, text: "" } },
    { text: { text: "HS251TA POME  |  Experiential Learning Phase 2  |  HackerRank Case Study", options: { x: 0.6, y: 7.0, w: 9, h: 0.3, fontSize: 10, color: C.accent4 } } },
  ],
  slideNumber: { x: 12.2, y: 7.0, w: 0.6, h: 0.3, fontSize: 10, color: C.accent4, align: "right" },
});

// ---------- helpers ----------
let n = 0;
const T = (s, text, o) => s.addText(text, { isTextBox: true, objectName: `t${++n}`, fontSize: 16, color: C.text1, valign: "top", ...o });
function card(s, x, y, w, h, fill = C.background2) {
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w, h, rectRadius: 0.08, fill: { color: fill }, line: { color: fill }, objectName: `card${++n}` });
}
const bullets = (items, o = {}) => items.map((t, i) => ({ text: t, options: { bullet: true, breakLine: i < items.length - 1, paraSpaceAfter: 8, ...o } }));
const src = (s, t) => T(s, t, { x: 0.6, y: 6.55, w: 12.1, h: 0.35, fontSize: 11, color: C.accent4, italic: true });
function content(section, title) {
  const s = pres.addSlide({ masterName: "CONTENT", sectionTitle: section });
  s.addText(title, { placeholder: "title" });
  return s;
}

// ---------- slides ----------
pres.addSection({ title: "Introduction" });
{
  const s = pres.addSlide({ masterName: "DARK", sectionTitle: "Introduction" });
  s.addText("Beyond Detection", { placeholder: "title" });
  s.addText([
    { text: "HackerRank’s ongoing struggle with AI-assisted cheating in technical assessments, and the case for AI-permitted assessments", options: { breakLine: true, italic: true } },
    { text: " ", options: { breakLine: true } },
    { text: "HS251TA Principles of Management and Economics  |  EL Phase 2, Component I: Organizational Case Study", options: { breakLine: true, fontSize: 15 } },
    { text: "Team: NAME1 (USN)  ·  NAME2 (USN)  ·  NAME3 (USN)  ·  NAME4 (USN)  |  Mentor: __________", options: { fontSize: 15 } },
  ], { placeholder: "body" });
  s.addNotes("Introduce the team and the case: how HackerRank’s management has tried to protect the integrity of its core product against generative AI, why the problem persists, and what we propose instead.");
}
{
  const s = content("Introduction", "HackerRank at a glance");
  const stats = [["2012", "Incorporated as HackerRank (formerly Interview Street); first Indian start-up in Y Combinator [1]"],
    ["3M+", "Assessments run on the platform every year [5]"],
    ["2,500+", "Companies using HackerRank (company-reported, 2025) [6]"],
    ["2", "Main locations: Mountain View HQ and a large Bengaluru team [1][2]"]];
  stats.forEach(([big, lab], i) => {
    const x = 0.6 + i * 3.08;
    card(s, x, 1.55, 2.85, 2.6);
    T(s, big, { x: x + 0.2, y: 1.7, w: 2.45, h: 1.1, fontSize: 48, bold: true, color: C.accent2, fontFace: "Cambria", valign: "middle" });
    T(s, lab, { x: x + 0.2, y: 2.8, w: 2.45, h: 1.3, fontSize: 14 });
  });
  card(s, 0.6, 4.45, 12.1, 1.9, C.text2);
  T(s, [
    { text: "Business model: a two-sided platform", options: { bold: true, breakLine: true, fontSize: 18 } },
    { text: "Developers practise for free; employers pay to screen and interview candidates. HackerRank really sells ", options: {} },
    { text: "trust in a score", options: { bold: true, color: "F4A261" } },
    { text: ": a score is only valuable if it shows what the candidate can do on their own.", options: {} },
  ], { x: 0.9, y: 4.6, w: 11.5, h: 1.65, color: C.background1, fontSize: 16, valign: "middle" });
  src(s, "Sources: [1] Wikipedia; [2] Built In; [5] HackerRank 2025 Developer Skills Report; [6] HackerRank blog, Mar 2025");
  s.addNotes("Founded by NIT Trichy alumni Vivek Ravisankar and Harishankaran Karunanidhi. Customer counts differ by source: over 3,000 in a 2023 press release and over 2,500 in a 2025 blog. Both are company-reported.");
}
{
  const s = content("Introduction", "Research approach");
  card(s, 0.6, 1.55, 6.9, 4.8);
  T(s, [{ text: "Qualitative, documentary case-study design", options: { bold: true, breakLine: true, fontSize: 18, color: C.text2 } },
    ...bullets(["HackerRank press releases, blogs, release notes (2023–2026) and product documentation [3]–[8][20][21]",
      "HackerRank 2025 Developer Skills Report: 13,732 respondents, 102 countries [5]",
      "Independent news reporting and industry data [9][16][18][19]",
      "Unit I & II course notes and textbooks [12]–[15]"])], { x: 0.85, y: 1.75, w: 6.4, h: 4.4 });
  card(s, 7.8, 1.55, 4.9, 4.8, C.text2);
  T(s, [{ text: "Evidence standards", options: { bold: true, breakLine: true, fontSize: 18, color: "F4A261" } },
    ...bullets(["Every factual claim carries a numbered citation",
      "Company-reported figures are labelled as such",
      "Team inferences and proposals are marked",
      "The one illustrative scenario is marked “Hypothetical”"])], { x: 8.05, y: 1.75, w: 4.4, h: 4.4, color: C.background1 });
  s.addNotes("Explain the evidence base: company announcements and release notes trace each management decision; the survey, news reporting and industry data show the scale of the problem.");
}
pres.addSection({ title: "The problem" });
{
  const s = content("The problem", "The trigger: AI can now answer the test");
  card(s, 0.6, 1.55, 7.3, 3.2, C.text2);
  T(s, [{ text: "“GPT-4 can not only pass AP exams and simpler coding challenges; it can also bypass MOSS code similarity.”", options: { italic: true, breakLine: true, fontSize: 22, fontFace: "Cambria" } },
    { text: "HackerRank blog, 7 June 2023 [4]", options: { fontSize: 14, color: "F4A261" } }],
    { x: 0.9, y: 1.75, w: 6.7, h: 2.8, color: C.background1, valign: "middle" });
  T(s, [{ text: "Problem statement", options: { bold: true, breakLine: true, fontSize: 18, color: C.text2 } },
    { text: "Despite three rounds of integrity controls since 2023, AI-assisted cheating keeps growing and changing form. Policing AI has locked HackerRank into a costly detection arms race that still does not restore employers’ trust in scores.", options: { fontSize: 15 } }],
    { x: 8.2, y: 1.55, w: 4.5, h: 3.2 });
  const tl = [["Nov 2022", "ChatGPT released [10]"], ["Mar 2023", "GPT-4 released [11]"], ["Jun 2023", "HackerRank responds [3]"]];
  tl.forEach(([d, t], i) => {
    const x = 0.6 + i * 4.1;
    s.addShape(pres.shapes.OVAL, { x, y: 5.25, w: 0.55, h: 0.55, fill: { color: i < 2 ? C.accent3 : C.accent1 }, line: { color: C.background1 }, objectName: `dot${i}` });
    T(s, [{ text: d, options: { bold: true, breakLine: true } }, { text: t }], { x: x + 0.7, y: 5.1, w: 3.2, h: 0.9, fontSize: 15 });
  });
  s.addNotes("Explain MOSS: a code-similarity tool that flags matching submissions. AI writes fresh code each time, so similarity checks largely miss it. HackerRank said this itself.");
}
{
  const s = content("The problem", "The evidence: candidates see it too");
  s.addChart(pres.charts.BAR, [{ name: "% of respondents",
    labels: ["Use ≥1 AI assistant", "AI helps finish faster", "AI makes 'gaming' tests easier", "Unfair to lose to AI-gamers", "AI raised delivery pressure"],
    values: [97, 85, 76, 73, 67] }], {
    x: 0.6, y: 1.45, w: 7.6, h: 4.95, barDir: "bar", catAxisOrientation: "maxMin",
    chartColors: [HEX.teal, HEX.teal, HEX.coral, HEX.coral, HEX.grey], invertedColors: [HEX.teal, HEX.teal, HEX.coral, HEX.coral, HEX.grey],
    showValue: true, dataLabelPosition: "outEnd", dataLabelFormatCode: '0"%"', dataLabelFontSize: 13, dataLabelFontFace: "+mn-lt", dataLabelColor: HEX.ink,
    valAxisHidden: true, valAxisMaxVal: 110, valGridLine: { style: "none" }, catGridLine: { style: "none" },
    catAxisLabelFontSize: 13, catAxisLabelFontFace: "+mn-lt", catAxisLabelColor: HEX.ink,
    showTitle: true, title: "HackerRank 2025 Developer Skills Report (n = 13,732)", titleFontSize: 14, titleFontFace: "+mn-lt", titleColor: HEX.navy,
    showLegend: false, objectName: "dsrChart",
  });
  card(s, 8.6, 1.55, 4.1, 4.8, C.text2);
  T(s, "The dilemma", { x: 8.85, y: 1.7, w: 3.6, h: 0.45, bold: true, fontSize: 17, color: "F4A261" });
  T(s, "97%", { x: 8.85, y: 2.15, w: 3.6, h: 0.85, fontSize: 40, bold: true, color: C.background1, fontFace: "Cambria" });
  T(s, "use AI assistants at work", { x: 8.85, y: 2.95, w: 3.6, h: 0.45, fontSize: 15, color: C.background1 });
  T(s, "76%", { x: 8.85, y: 3.45, w: 3.6, h: 0.85, fontSize: 40, bold: true, color: C.background1, fontFace: "Cambria" });
  T(s, "say AI makes gaming tests easier", { x: 8.85, y: 4.25, w: 3.6, h: 0.45, fontSize: 15, color: C.background1 });
  T(s, "Ban AI, or measure how it is used?", { x: 8.85, y: 5.0, w: 3.6, h: 0.9, fontSize: 16, italic: true, bold: true, color: "F4A261" });
  src(s, "Source: [5] HackerRank 2025 Developer Skills Report");
  s.addNotes("The dilemma: 97% of developers use AI at work, yet 76% say it makes gaming tests easier. HackerRank had to protect integrity without banning the way work is actually done today.");
}
{
  const s = content("The problem", "Three rounds of controls later, the problem persists");
  const items = [["Controls keep being added", "April 2026: phone and tablet object detection, conversation detection, screen-mirroring checks [20]. Each new control implies that the last one was being bypassed.", C.accent1],
    ["Cheating has become a product", "March 2025: “Interview Coder”, a stealth AI interview tool, was marketed as undetectable; its creator used it to win internship offers, later revoked [18][19]", C.accent3],
    ["Employers are reacting", "Google’s CEO suggested “some fraction of the interviews” be in person; Deloitte reinstated in-person interviews for its UK graduate programme [18]", C.accent2]];
  items.forEach(([h, b, c], i) => {
    const y = 1.5 + i * 1.65;
    card(s, 0.6, y, 8.0, 1.5, C.background2);
    s.addShape(pres.shapes.OVAL, { x: 0.8, y: y + 0.4, w: 0.7, h: 0.7, fill: { color: c }, line: { color: c }, objectName: `pp${i}` });
    T(s, String(i + 1), { x: 0.8, y: y + 0.4, w: 0.7, h: 0.7, fontSize: 20, bold: true, color: C.background1, align: "center", valign: "middle", margin: 0 });
    T(s, [{ text: h, options: { bold: true, breakLine: true, fontSize: 17, color: C.text2 } }, { text: b, options: { fontSize: 14 } }], { x: 1.7, y: y + 0.08, w: 6.8, h: 1.35, valign: "middle" });
  });
  card(s, 8.9, 1.5, 3.8, 4.8, C.text2);
  T(s, "16% → 35%", { x: 9.1, y: 2.0, w: 3.4, h: 1.0, fontSize: 40, bold: true, color: "F4A261", fontFace: "Cambria" });
  T(s, "Cheating and fraud attempts on a competitor’s proctored assessments, 2024 → 2025 [9]", { x: 9.1, y: 3.0, w: 3.4, h: 1.1, fontSize: 15, color: C.background1 });
  T(s, "The industry trend is rising, not falling.", { x: 9.1, y: 4.5, w: 3.4, h: 1.2, fontSize: 16, italic: true, color: C.background1 });
  src(s, "Sources: [9] CodeSignal, Feb 2026; [18] CNBC, Mar 2025; [19] eWeek, Mar 2025; [20] HackerRank April 2026 release notes");
  s.addNotes("This slide establishes that the challenge is ongoing in 2026, which is the basis for our evaluation and proposal.");
}
{
  const s = content("The problem", "Why it happened: root causes");
  s.addImage({ path: FIG("fig4_fishbone.png"), x: 0.9, y: 1.4, w: 11.5, h: 4.95, objectName: "fishbone" });
  src(s, "Team analysis. Items without a citation are the team’s inferences. [4][5][9][10][11]");
  s.addNotes("Top half: technology and design causes. Bottom half: human and market causes. Note that HackerRank’s own report recommends moving away from algorithm-heavy questions.");
}
{
  const s = content("The problem", "Impact: a two-sided trust problem");
  const cols = [["Employer customers", "Risk of hiring people whose skills were overstated; costly re-testing; doubts about renewing", C.accent1],
    ["Honest candidates", "Unfair competition: 73% say losing to AI-gamers is unfair [5]", C.accent2],
    ["HackerRank", "Core product credibility, brand and revenue at risk; new R&D priorities; need for ML and AI talent [2][3]", C.accent3]];
  cols.forEach(([h, b, c], i) => {
    const x = 0.6 + i * 4.1;
    card(s, x, 1.55, 3.8, 3.3, C.background2);
    s.addShape(pres.shapes.OVAL, { x: x + 0.25, y: 1.75, w: 0.7, h: 0.7, fill: { color: c }, line: { color: c }, objectName: `ic${i}` });
    T(s, String(i + 1), { x: x + 0.25, y: 1.75, w: 0.7, h: 0.7, fontSize: 20, bold: true, color: C.background1, align: "center", valign: "middle", margin: 0 });
    T(s, h, { x: x + 1.1, y: 1.75, w: 2.6, h: 0.7, fontSize: 18, bold: true, color: C.text2, valign: "middle" });
    T(s, b, { x: x + 0.25, y: 2.6, w: 3.3, h: 2.1, fontSize: 15 });
  });
  card(s, 0.6, 5.1, 12.1, 1.3, "FFF4E5");
  T(s, [{ text: "Hypothetical illustration (not an observed event): ", options: { bold: true, color: C.accent3 } },
    { text: "a recruiter sees the share of candidates scoring above 80% jump from 15% to 40%, yet new hires struggle more. The scores no longer separate strong candidates from weak ones." }],
    { x: 0.85, y: 5.2, w: 11.6, h: 1.1, fontSize: 15, valign: "middle" });
  s.addNotes("Stress that the scenario in the orange box is labelled hypothetical, as the guidelines require.");
}
{
  const s = content("The problem", "Strategic position: SWOT and industry forces");
  const q = [["Strengths", "Large data set (3M+ tests/yr) · brand and community · Bengaluru engineering · fast early mover", C.accent2],
    ["Weaknesses", "Algorithm-style question library · self-reported effectiveness · proctoring friction", C.accent4],
    ["Opportunities", "Assess AI-collaboration skills · employer AI-policy guidance · AI Interviewer", C.accent1],
    ["Threats", "Ever-better AI tools · rivals (CodeSignal, HackerEarth, Codility) · return to in-person interviews · DPDP Act", C.accent3]];
  q.forEach(([h, b, c], i) => {
    const x = 0.6 + (i % 2) * 3.65, y = 1.5 + Math.floor(i / 2) * 2.5;
    card(s, x, y, 3.5, 2.35, c);
    T(s, [{ text: h, options: { bold: true, breakLine: true, fontSize: 17 } }, { text: b, options: { fontSize: 14 } }], { x: x + 0.15, y: y + 0.1, w: 3.2, h: 2.15, color: C.background1 });
  });
  const rows = [["Porter’s force", "Level"], ["Threat of substitutes", "High"], ["Buyer power", "High"], ["Industry rivalry", "High"], ["Threat of new entrants", "Med–High"], ["Supplier power (AI models)", "Medium"]];
  s.addTable(rows.map((r, i) => r.map((c) => ({ text: c, options: i === 0 ? { bold: true, color: HEX.white, fill: { color: HEX.navy } } : { fill: { color: i % 2 ? HEX.white : HEX.light } } }))),
    { x: 8.1, y: 1.5, w: 4.6, colW: [3.1, 1.5], fontSize: 15, fontFace: "Calibri", border: { type: "solid", color: "BFC7D1", pt: 0.75 }, rowH: 0.55, objectName: "fiveForces" });
  T(s, "Generative AI raised the power of buyers and the threat of substitutes, which turned integrity into a strategic issue.", { x: 8.1, y: 5.0, w: 4.6, h: 1.3, fontSize: 14, italic: true, color: C.text2 });
  s.addNotes("SWOT is internal plus external; Porter's Five Forces is the industry view. Both are Unit II tools.");
}

pres.addSection({ title: "Management response" });
{
  const s = content("Management response", "HackerRank’s response: detect, deter, partially open");
  const st = [["1  DETECT", "June 2023", "AI-powered plagiarism detection: dozens of behavioural signals; 93% accuracy claimed (company figure) [3][4]", C.accent4],
    ["2  DETER", "2025–26", "Proctor Mode with session replay (2025); phone and tablet detection, conversation and screen-mirroring checks (2026) [7][20]", C.accent2],
    ["3  PARTIAL OPENING", "2025–26", "AI Interviewer; AI allowed only as a ‘guarded’ assistant in screening tests, fully only in live interviews [6]–[8]", C.accent1]];
  st.forEach(([h, d, b, c], i) => {
    const x = 0.6 + i * 4.1;
    card(s, x, 1.55, 3.8, 4.25, c);
    T(s, h, { x: x + 0.25, y: 1.7, w: 3.3, h: 0.6, fontSize: 22, bold: true, color: C.background1, fontFace: "Cambria" });
    T(s, d, { x: x + 0.25, y: 2.3, w: 3.3, h: 0.45, fontSize: 15, bold: true, color: "F4A261" });
    T(s, b, { x: x + 0.25, y: 2.85, w: 3.3, h: 2.8, fontSize: 15, color: C.background1 });
  });
  T(s, "Every tactical decision so far has added a new control. The screening stage, where volume and cheating are highest, still treats AI as something to catch.", { x: 0.6, y: 5.95, w: 12.1, h: 0.6, fontSize: 15, italic: true, color: C.text2 });
  s.addNotes("The labels Detect/Deter/Redesign are our own framing; every element under them is documented. CEO Vivek Ravisankar called the 2023 launch one that 'marks a significant milestone'.");
}
{
  const s = content("Management response", "Timeline of disruption and response");
  s.addImage({ path: FIG("fig1_timeline.png"), x: 0.7, y: 1.6, w: 11.9, h: 4.6, objectName: "timeline" });
  src(s, "Orange: external environment change; navy: HackerRank management response. Sources [3]–[8], [10], [11], [18]–[20]");
  s.addNotes("Response time: about three months from the GPT-4 release to the launch of the detection system. Rollouts in 2025 used limited availability first, a form of contingency planning.");
}

pres.addSection({ title: "Concepts applied" });
{
  const s = content("Concepts applied", "Contingency and systems approaches (Unit I)");
  card(s, 0.6, 1.55, 6.0, 4.8, C.background2);
  T(s, [{ text: "Contingency approach: no one best way", options: { bold: true, breakLine: true, fontSize: 18, color: C.text2 } },
    { text: "The same goal of credible hiring signals is pursued with different methods in different situations [8]:", options: { breakLine: true, fontSize: 15 } }],
    { x: 0.85, y: 1.7, w: 5.5, h: 1.3 });
  [["Take-home test", "high risk, unsupervised", "Guarded AI + monitoring", C.accent3], ["Live interview", "interviewer present", "Unguarded AI, real-world", C.accent2]].forEach(([a, b, c, col], i) => {
    const y = 3.1 + i * 1.6;
    card(s, 0.85, y, 5.5, 1.4, C.background1);
    T(s, [{ text: a, options: { bold: true, breakLine: true } }, { text: b, options: { fontSize: 13, color: C.accent4 } }], { x: 1.0, y: y + 0.15, w: 2.4, h: 1.1, fontSize: 16 });
    T(s, c, { x: 3.4, y: y + 0.15, w: 2.8, h: 1.1, fontSize: 16, bold: true, color: col, valign: "middle" });
  });
  s.addImage({ path: FIG("fig5_systems.png"), x: 6.9, y: 1.7, w: 5.8, h: 2.43, objectName: "systems" });
  T(s, [{ text: "Systems approach: an open system", options: { bold: true, breakLine: true, fontSize: 18, color: C.text2 } },
    ...bullets(["An external change (ChatGPT) disrupted HackerRank’s outputs", "Sub-systems interact: stricter proctoring can improve integrity but worsen candidate experience"], { fontSize: 15 })],
    { x: 6.9, y: 4.3, w: 5.8, h: 2.1 });
  s.addNotes("Contingency: situational variables such as risk and supervision decide the method. Systems: inputs, transformation, outputs and feedback, within an environment.");
}
{
  const s = content("Concepts applied", "Management functions: POSDCORB in action");
  const rows = [["Function", "Evidence from the case"],
    ["Planning", "Phased roadmap: detection (2023) → proctoring (2025) → device detection (2026) [3][7][20]"],
    ["Organizing", "Product lines (Screen, Interview, Engage, SkillUp); shared integrity features [6][8]"],
    ["Staffing", "Hiring of ML, deep-learning and data roles, incl. Bengaluru [2]"],
    ["Directing", "CEO publicly frames the change around fairness [3]"],
    ["Coordinating", "Multi-product integrity releases (April 2025, April 2026) [7][20]"],
    ["Reporting", "Developer Skills Report; integrity reports for recruiters [5][6]"],
    ["Budgeting", "Not disclosed; steady new integrity features indicate continuing spend [7][20]"]];
  s.addTable(rows.map((r, i) => r.map((c, j) => ({ text: c, options: i === 0 ? { bold: true, color: HEX.white, fill: { color: HEX.navy } } : { bold: j === 0, color: j === 0 ? HEX.navy : HEX.ink, fill: { color: i % 2 ? HEX.white : HEX.light } } }))),
    { x: 0.6, y: 1.5, w: 12.1, colW: [2.4, 9.7], fontSize: 15, fontFace: "Calibri", border: { type: "solid", color: "BFC7D1", pt: 0.75 }, rowH: 0.6, valign: "middle", objectName: "posdcorb" });
  s.addNotes("We only mark a function where there is public evidence. For budgeting there is none, and we say so rather than guess.");
}
{
  const s = content("Concepts applied", "Planning, strategy and structure (Unit II)");
  const blocks = [
    ["Planning types and means–ends chain", ["Strategic: remain the trusted hiring standard in an AI world", "Tactical: detection (2023), proctoring (2025), device detection (2026)", "Operational: release dates, e.g. live by 23 Apr 2025 [7]", "Contingency: limited-availability pilots first"]],
    ["Corporate and competitive strategy", ["Growth through concentration and product development, not diversification", "Porter: detection and proctoring now give only parity with rivals [15][16]", "Strategic management process: SWOT → formulate → implement → evaluate [14]"]],
    ["Structure, levels and skills", ["Product departmentalization; integrity as a shared central capability (inferred)", "Organic structure: fast response suits a dynamic environment", "Katz: conceptual skills at the top; Mintzberg: CEO as spokesperson and entrepreneur"]],
  ];
  blocks.forEach(([h, items], i) => {
    const x = 0.6 + i * 4.1;
    card(s, x, 1.55, 3.8, 4.85, C.background2);
    T(s, h, { x: x + 0.2, y: 1.7, w: 3.4, h: 0.85, fontSize: 18, bold: true, color: C.text2 });
    T(s, bullets(items, { fontSize: 14 }), { x: x + 0.2, y: 2.55, w: 3.4, h: 3.75 });
  });
  s.addNotes("Structure points are inferences: HackerRank's internal org chart is not public. We used its product lines and job postings as evidence.");
}

pres.addSection({ title: "Evaluation" });
{
  const s = content("Evaluation", "Evaluation: fast response, but the problem is not solved");
  const R = { Strong: HEX.teal, Weak: HEX.coral, Uncertain: "F4A261", Concern: HEX.coral, Partial: "F4A261", Parity: HEX.grey };
  const rows = [["Criterion", "Evidence", "Rating"],
    ["Speed of initial response", "Detection launched ~3 months after GPT-4 [4][11]", "Strong"],
    ["Problem actually solved?", "Cheating continues; new forms keep appearing [9][18][20]", "Weak"],
    ["Detection accuracy", "85–93% precision, company-reported; no independent audit [21]", "Uncertain"],
    ["Fairness to honest candidates", "Company admits it “may flag legitimate fast coders” [21]", "Weak"],
    ["Efficiency (cost per credible signal)", "New monitoring layers every cycle [3][7][20]", "Weak"],
    ["Privacy and candidate experience", "Webcam and object detection; DPDP Act duties [17][20]", "Concern"],
    ["Fit with AI-era work", "AI fully allowed only in live interviews [8]", "Partial"],
    ["Competitive position", "Rivals offer similar features [9][16]", "Parity"]];
  s.addTable(rows.map((r, i) => r.map((c, j) => ({ text: c, options: i === 0 ? { bold: true, color: HEX.white, fill: { color: HEX.navy } }
    : j === 2 ? { bold: true, color: HEX.white, fill: { color: R[c] }, align: "center" } : { fill: { color: i % 2 ? HEX.white : HEX.light } } }))),
    { x: 0.6, y: 1.45, w: 12.1, colW: [3.4, 6.9, 1.8], fontSize: 15, fontFace: "Calibri", border: { type: "solid", color: "BFC7D1", pt: 0.75 }, rowH: 0.53, valign: "middle", objectName: "scorecard" });
  s.addNotes("Ratings are our judgement from the cited evidence. The key point: the response was fast, but it has not solved the problem.");
}
{
  const s = content("Evaluation", "Why the current approach is inefficient");
  s.addImage({ path: FIG("fig7_arms_race.png"), x: 0.6, y: 1.4, w: 6.6, h: 4.2, objectName: "armsRace" });
  const pts = [["An arms race", "Every control is answered by a new workaround; the defender pays just to stand still"],
    ["7–15 wrong flags per 100", "From the company’s own 85–93% precision figure [21]; each flag needs human review"],
    ["Treats the symptom", "Root cause is test design: questions AI can solve alone [5]"],
    ["Measures the wrong skill", "97% of developers use AI at work [5], yet screening still limits it [8]"]];
  pts.forEach(([h, b], i) => {
    const y = 1.45 + i * 1.22;
    card(s, 7.5, y, 5.2, 1.08, i === 1 ? C.text2 : C.background2);
    T(s, [{ text: h, options: { bold: true, breakLine: true, fontSize: 16, color: i === 1 ? "F4A261" : C.text2 } }, { text: b, options: { fontSize: 13 } }],
      { x: 7.65, y: y + 0.04, w: 4.95, h: 1.0, color: i === 1 ? C.background1 : C.text1, valign: "middle" });
  });
  src(s, "Efficiency = more monitoring and review input for the same or fewer credible signals (Unit I). Sources [3][5][7][8][20][21]");
  s.addNotes("Explain precision: of every 100 attempts flagged, 85 to 93 are genuine by the company's own figure, so 7 to 15 may be honest candidates.");
}
pres.addSection({ title: "Proposed solution" });
{
  const s = content("Proposed solution", "Our proposal: the AI-Permitted Assessment Model");
  s.addImage({ path: FIG("fig8_apam_model.png"), x: 0.9, y: 1.4, w: 11.5, h: 4.41, objectName: "apam" });
  T(s, "Permit AI openly in every assessment, and design the test so that AI alone is not enough. Once AI is allowed, using it is no longer cheating, so most of the arms race disappears.", { x: 0.9, y: 5.95, w: 11.5, h: 0.7, fontSize: 16, italic: true, color: C.text2 });
  s.addNotes("This is the central idea of the report. It is practical: HackerRank already has an unguarded AI IDE in interviews and an AI Interviewer; APAM extends these to screening and changes what is scored rather than what is watched.");
}
{
  const s = content("Proposed solution", "Current approach vs APAM");
  const rows = [["Dimension", "Current approach (2023–26)", "Proposed APAM"],
    ["View of AI", "A threat to detect and restrict", "A tool to use openly and assess"],
    ["What is measured", "Coding without AI", "Correct, well-reasoned work with AI"],
    ["Main integrity tool", "Behavioural detection, webcam and device monitoring", "Task design, process logs, explain-and-extend viva"],
    ["Cost trend", "Rising: new controls every cycle", "Falling: fewer controls"],
    ["False-flag risk", "7–15 per 100 flags [21]", "Low: AI use is not an offence"],
    ["Fit with real work", "Partial (AI only in live interviews) [8]", "Full: matches how 97% of developers work [5]"],
    ["Competitive position", "Parity with rivals [9][16]", "Differentiation: first credible AI-skills signal"]];
  s.addTable(rows.map((r, i) => r.map((c, j) => ({ text: c, options: i === 0 ? { bold: true, color: HEX.white, fill: { color: j === 2 ? HEX.teal : HEX.navy } }
    : { bold: j === 0, color: j === 0 ? HEX.navy : HEX.ink, fill: { color: j === 2 ? "E6F4F2" : (i % 2 ? HEX.white : HEX.light) } } }))),
    { x: 0.6, y: 1.45, w: 12.1, colW: [2.8, 4.65, 4.65], fontSize: 15, fontFace: "Calibri", border: { type: "solid", color: "BFC7D1", pt: 0.75 }, rowH: 0.6, valign: "middle", objectName: "compare" });
  s.addNotes("Walk through each row; emphasise cost trend and competitive position.");
}
{
  const s = content("Proposed solution", "What an APAM screening test looks like");
  const parts = [["A", "Extend a feature in a 1,500-line codebase, AI allowed", "35 min", "35%"],
    ["B", "Review and fix AI-generated code with planted bugs", "20 min", "25%"],
    ["C", "Write tests; handle a requirement change", "15 min", "15%"],
    ["D", "AI-led viva: explain Part A, then a change request", "15 min", "20%"],
    ["+", "Process score from the AI interaction log", "–", "5%"]];
  parts.forEach(([k, t, m, w], i) => {
    const y = 1.5 + i * 0.95;
    card(s, 0.6, y, 7.4, 0.8, C.background2);
    s.addShape(pres.shapes.OVAL, { x: 0.75, y: y + 0.1, w: 0.6, h: 0.6, fill: { color: C.accent2 }, line: { color: C.accent2 }, objectName: `bp${i}` });
    T(s, k, { x: 0.75, y: y + 0.1, w: 0.6, h: 0.6, fontSize: 18, bold: true, color: C.background1, align: "center", valign: "middle", margin: 0 });
    T(s, t, { x: 1.5, y: y + 0.05, w: 4.6, h: 0.7, fontSize: 14, valign: "middle" });
    T(s, m, { x: 6.1, y: y + 0.05, w: 0.95, h: 0.7, fontSize: 14, valign: "middle", color: C.accent4 });
    T(s, w, { x: 7.05, y: y + 0.05, w: 0.85, h: 0.7, fontSize: 16, bold: true, valign: "middle", color: C.text2 });
  });
  card(s, 8.3, 1.5, 4.4, 4.6, C.text2);
  T(s, [{ text: "Roadmap", options: { bold: true, breakLine: true, fontSize: 18, color: "F4A261" } },
    { text: "1. Pilot (0–6 months)", options: { bold: true, breakLine: true } }, { text: "10–20 volunteer customers; validate against interview outcomes", options: { breakLine: true, fontSize: 13 } },
    { text: "2. Scale (6–18 months)", options: { bold: true, breakLine: true } }, { text: "APAM as default; AI-policy templates; appeal process", options: { breakLine: true, fontSize: 13 } },
    { text: "3. Lead (18–36 months)", options: { bold: true, breakLine: true } }, { text: "Publish an audited validity report; set the industry benchmark", options: { fontSize: 13 } }],
    { x: 8.5, y: 1.65, w: 4.0, h: 4.3, fontSize: 15, color: C.background1, paraSpaceAfter: 4 });
  src(s, "Illustrative 90-minute test designed by the team; not an existing HackerRank product. Owners and KPIs in report Tables 6.4–6.5.");
  s.addNotes("The blueprint and roadmap are our design. Implementation follows POSDCORB: a cross-functional APAM programme team in a matrix structure, with spending moved from monitoring to question design.");
}
pres.addSection({ title: "Conclusion" });
{
  const s = content("Conclusion", "Key learnings: theory meets practice");
  const L = [["Contingency", "Pick the right variable: design matters more than supervision"], ["Systems", "The environment can upend a business model overnight"],
    ["Strategy", "When evaluation shows the goal is not met, reformulate"], ["Efficiency vs effectiveness", "Catching cheaters is not enough; measure the right skill"],
    ["Competitive strategy", "Parity is not differentiation; innovate on a new dimension"], ["Skills and roles", "Every management level contributed to the response"]];
  L.forEach(([h, b], i) => {
    const x = 0.6 + (i % 3) * 4.1, y = 1.55 + Math.floor(i / 3) * 2.45;
    card(s, x, y, 3.8, 2.25, C.background2);
    s.addShape(pres.shapes.OVAL, { x: x + 0.2, y: y + 0.25, w: 0.6, h: 0.6, fill: { color: [C.accent1, C.accent2, C.accent3][i % 3] }, line: { color: C.background1 }, objectName: `lo${i}` });
    T(s, h, { x: x + 0.95, y: y + 0.2, w: 2.7, h: 0.7, fontSize: 17, bold: true, color: C.text2, valign: "middle" });
    T(s, b, { x: x + 0.2, y: y + 1.0, w: 3.4, h: 1.15, fontSize: 15 });
  });
  s.addNotes("Tie each learning back to the course: what we learned in class, where we saw it in the case, and what it taught us.");
}
{
  const s = pres.addSlide({ masterName: "DARK", sectionTitle: "Conclusion" });
  s.addText("Conclusion: stop policing AI, start designing for it", { placeholder: "title" });
  s.addText([
    { text: "HackerRank responded fast, but each control has been met by a new workaround. The problem persists in 2026.", options: { bullet: true, breakLine: true, paraSpaceAfter: 10 } },
    { text: "Detection treats the symptom (AI use), not the root cause (test design), at rising cost and with only competitive parity.", options: { bullet: true, breakLine: true, paraSpaceAfter: 10 } },
    { text: "The AI-Permitted Assessment Model reuses existing tools, ends most of the arms race and turns integrity into differentiation.", options: { bullet: true } },
  ], { placeholder: "body" });
  s.addNotes("Close by inviting questions.");
}
{
  const s = content("Conclusion", "References");
  const refs = ["[1] Wikipedia, “HackerRank” (accessed 3 Dec 2026)", "[2] Built In, HackerRank jobs and company profile (accessed 3 Dec 2026)",
    "[3] HackerRank, PR Newswire release on AI plagiarism detection, 7 Jun 2023", "[4] M. McDougall, HackerRank Blog, 7 Jun 2023",
    "[5] HackerRank, 2025 Developer Skills Report", "[6] M. McDougall, “AI Day 2025 product launch recap”, 13 Mar 2025",
    "[7] HackerRank Knowledge Base, April 2025 release notes", "[8] HackerRank, AI Add-on product page (accessed 3 Dec 2026)",
    "[9] CodeSignal, press release on assessment fraud, 25 Feb 2026", "[10] OpenAI, “Introducing ChatGPT”, 30 Nov 2022",
    "[11] OpenAI, “GPT-4”, 14 Mar 2023", "[12] Robbins & Coulter, Management; HS251TA Unit I notes",
    "[13] Robbins & Judge, Organizational Behavior; Unit II notes", "[14] A. D. Chandler, Strategy and Structure, 1962",
    "[15] M. E. Porter, Competitive Strategy, 1980", "[16] G2, HackerRank competitors and alternatives",
    "[17] Govt. of India, Digital Personal Data Protection Act, 2023", "[18] J. Elias, CNBC, 9 Mar 2025", "[19] L. Ticong, eWeek, 12 Mar 2025", "[20] HackerRank Knowledge Base, April 2026 release notes", "[21] HackerRank, “Can Proctor Mode really detect ChatGPT?”"];
  T(s, refs.slice(0, 11).map((r, i) => ({ text: r, options: { breakLine: i < 10, paraSpaceAfter: 4 } })), { x: 0.6, y: 1.45, w: 6.0, h: 5.3, fontSize: 12 });
  T(s, refs.slice(11).map((r, i, a) => ({ text: r, options: { breakLine: i < a.length - 1, paraSpaceAfter: 4 } })), { x: 6.8, y: 1.45, w: 5.9, h: 5.3, fontSize: 12 });
  s.addNotes("Full references with URLs are in the report.");
}

(async () => {
  await pres.writeFile({ fileName: OUT });
  await applyTheme(OUT, THEME);
  console.log("wrote", OUT);
})();
