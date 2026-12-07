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
// Share the report's reference list and numbering so citations match exactly.
const stub = () => [];
class Dummy { constructor() {} }
const { refs, cite } = require("./report_content.js")({ P: stub, B: stub, H1: stub, H2: stub, H3: stub, TABLE: stub, FIGURE: stub, BOX: stub, add: () => {}, TITLE: "",
  PageBreak: Dummy, Paragraph: Dummy, TextRun: Dummy, HeadingLevel: {}, AlignmentType: {}, runs: stub });
const c = cite;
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
const tbl = (s, rows, o) => s.addTable(rows.map((r, i) => r.map((cell, j) => ({ text: cell, options: i === 0
  ? { bold: true, color: HEX.white, fill: { color: (o.headFill && o.headFill[j]) || HEX.navy } }
  : { bold: j === 0, color: j === 0 ? HEX.navy : HEX.ink, fill: { color: (o.colFill && o.colFill[j]) || (i % 2 ? HEX.white : HEX.light) } } }))),
  { fontSize: 14, fontFace: "Calibri", border: { type: "solid", color: "BFC7D1", pt: 0.75 }, valign: "middle", ...o.t });

pres.addSection({ title: "Introduction" });
{
  const s = pres.addSlide({ masterName: "DARK", sectionTitle: "Introduction" });
  s.addText("Beyond Detection", { placeholder: "title" });
  s.addText([
    { text: "HackerRank’s response to AI-assisted misconduct in technical assessments, and a proposal for AI-permitted assessment", options: { breakLine: true, italic: true } },
    { text: " ", options: { breakLine: true } },
    { text: "HS251TA Principles of Management and Economics  |  EL Phase 2, Component I: Organizational Case Study", options: { breakLine: true, fontSize: 15 } },
    { text: "Rishab Rajesh Nayak (1RV24CI098)  ·  Naga Venkata Akhilesh Chandaluri (1RV24CI073)  ·  Vikas Y K (1RV24CI139)  ·  Tarun R A (1RV24CI133)", options: { breakLine: true, fontSize: 14 } },
    { text: "Mentor: Dr. Meghasree V, Research Associate, Dept. of Industrial Engineering and Management  |  Dept. of CSE (AI & ML), RVCE  |  2026–2027", options: { fontSize: 14 } },
  ], { placeholder: "body" });
  s.addNotes("Introduce the team and the case: how HackerRank has responded to AI-assisted misconduct since 2023, how we evaluated that response, and what we propose to add.");
}
{
  const s = content("Introduction", "HackerRank at a glance");
  const stats = [["2009", `Journey began in Bangalore as InterviewStreet; HackerRank product launched Sept 2012 ${c("about")}`],
    ["S11", `Y Combinator Summer 2011; co-founders Vivek Ravisankar (CEO) and Harishankaran Karunanidhi (CTO) ${c("yc", "team")}`],
    ["2,500", `Customers (company-reported) ${c("about")}`],
    ["26M+", `Developers (company-reported) ${c("about")}`]];
  stats.forEach(([big, lab], i) => {
    const x = 0.6 + i * 3.08;
    card(s, x, 1.55, 2.85, 2.6);
    T(s, big, { x: x + 0.2, y: 1.7, w: 2.45, h: 1.1, fontSize: 48, bold: true, color: C.accent2, fontFace: "Cambria", valign: "middle" });
    T(s, lab, { x: x + 0.2, y: 2.8, w: 2.45, h: 1.3, fontSize: 14 });
  });
  card(s, 0.6, 4.45, 12.1, 1.9, C.text2);
  T(s, [
    { text: "Business model: a two-sided platform", options: { bold: true, breakLine: true, fontSize: 18 } },
    { text: "Developers practise for free; employers pay to screen and interview. What employers buy is ", options: {} },
    { text: "confidence that a result says something useful", options: { bold: true, color: "F4A261" } },
    { text: " about a candidate, so assessment integrity is a commercial issue.", options: {} },
  ], { x: 0.9, y: 4.6, w: 11.5, h: 1.65, color: C.background1, fontSize: 16, valign: "middle" });
  src(s, `Sources: ${c("about")} HackerRank About page; ${c("team")} leadership page; ${c("yc")} Y Combinator directory. Company figures are as published, not audited.`);
  s.addNotes("Figures differ by source and date: the June 2023 press release said over 3,000 customers and over 21 million developers. All are company-reported.");
}
{
  const s = content("Introduction", "Research approach");
  card(s, 0.6, 1.55, 6.9, 4.8);
  T(s, [{ text: "Organizational visit and secondary research", options: { bold: true, breakLine: true, fontSize: 18, color: C.text2 } },
    ...bullets(["Organizational visit to HackerRank’s Indiranagar office, Bengaluru, 24 Oct 2026 (about 1–1.5 hours); met the Co-founder and CTO",
      `HackerRank release notes, help articles, press release and blogs, 2023–2026 ${c("pr2023", "blog2023", "rn2504", "kbaat", "kbflu", "kbplag")}`,
      `HackerRank 2025 Developer Skills Report (company survey) ${c("dsr")}`,
      `Independent reporting and competitor data ${c("cnbc", "tc2610", "codesignal")}`,
      `DPDP Act and Rules; testing standards; course texts ${c("dpdpact", "pib", "standards", "robbins", "notes")}`])], { x: 0.85, y: 1.75, w: 6.4, h: 4.4 });
  card(s, 7.8, 1.55, 4.9, 4.8, C.text2);
  T(s, [{ text: "Evidence standards", options: { bold: true, breakLine: true, fontSize: 18, color: "F4A261" } },
    ...bullets(["Visit observations and representatives’ information labelled separately", "Every published claim is cited",
      "Company claims labelled as company-reported", "Team interpretations and proposals marked as such"])], { x: 8.05, y: 1.75, w: 4.4, h: 4.4, color: C.background1 });
  s.addNotes("Company publications tell us what HackerRank offers and claims, not independent proof of effectiveness.");
}
{
  const s = content("Introduction", "Organizational visit: HackerRank, Indiranagar, Bengaluru");
  s.addImage({ path: FIG("visit/v1_group_leaderboard.jpg"), x: 0.6, y: 1.45, w: 5.2, h: 3.9, objectName: "visit1" });
  s.addImage({ path: FIG("visit/v3_reception.jpg"), x: 5.95, y: 1.45, w: 2.93, h: 3.9, objectName: "visit2" });
  T(s, "Our team at the office (left); reception area (right)", { x: 0.6, y: 5.4, w: 8.3, h: 0.35, fontSize: 12, italic: true, color: C.accent4 });
  card(s, 9.1, 1.45, 3.6, 4.9, C.text2);
  T(s, [{ text: "Visit details", options: { bold: true, breakLine: true, fontSize: 17, color: "F4A261" } },
    ...bullets(["24 October 2026, about 1–1.5 hours", "All four team members",
      `Met Mr Harishankaran Karunanidhi, Co-founder and CTO ${c("team")}, and Ms Sanskruti Joshi (marketing and community)`,
      "Observed: branded reception, open-plan shared-desk workspace, developers at work"], { fontSize: 13 })],
    { x: 9.3, y: 1.6, w: 3.25, h: 4.65, color: C.background1, fontSize: 13 });
  src(s, "First-hand observations are labelled separately from published sources in the report (Section 1.8, Appendix B).");
  s.addNotes("Describe the visit: date, who we met, and what we saw. The analysis of HackerRank's response rests on published sources; the visit gave us direct context on the organization.");
}
pres.addSection({ title: "The problem" });
{
  const s = content("The problem", "The trigger: AI can answer the test");
  card(s, 0.6, 1.55, 7.3, 3.2, C.text2);
  T(s, [{ text: "“GPT-4 can not only pass AP exams and simpler coding challenges; it can also bypass MOSS code similarity.”", options: { italic: true, breakLine: true, fontSize: 22, fontFace: "Cambria" } },
    { text: `HackerRank blog, 7 June 2023 ${c("blog2023")}`, options: { fontSize: 14, color: "F4A261" } }],
    { x: 0.9, y: 1.75, w: 6.7, h: 2.8, color: C.background1, valign: "middle" });
  T(s, [{ text: "Problem statement", options: { bold: true, breakLine: true, fontSize: 18, color: C.text2 } },
    { text: "How can HackerRank give employers valid, reliable and fair skill signals, while AI is part of everyday software work, without relying on ever-expanding monitoring?", options: { fontSize: 15 } }],
    { x: 8.2, y: 1.55, w: 4.5, h: 3.2 });
  const tl = [["Nov 2022", `ChatGPT released ${c("chatgpt")}`], ["Mar 2023", `GPT-4 released ${c("gpt4")}`], ["Jun 2023", `HackerRank responds ${c("pr2023")}`]];
  tl.forEach(([d, t], i) => {
    const x = 0.6 + i * 4.1;
    s.addShape(pres.shapes.OVAL, { x, y: 5.25, w: 0.55, h: 0.55, fill: { color: i < 2 ? C.accent3 : C.accent1 }, line: { color: C.background1 }, objectName: `dot${i}` });
    T(s, [{ text: d, options: { bold: true, breakLine: true } }, { text: t }], { x: x + 0.7, y: 5.1, w: 3.2, h: 0.9, fontSize: 15 });
  });
  s.addNotes("MOSS compares submissions with each other. AI writes a fresh answer each time, so similarity checks are poorly suited to catching it.");
}
{
  const s = content("The problem", "What respondents say: a survey view");
  s.addChart(pres.charts.BAR, [{ name: "% of respondents",
    labels: ["Use ≥1 AI assistant", "AI helps finish faster", "AI makes 'gaming' tests easier", "Unfair to lose to AI-gamers", "AI raised delivery pressure"],
    values: [97, 85, 76, 73, 67] }], {
    x: 0.6, y: 1.45, w: 7.6, h: 4.95, barDir: "bar", catAxisOrientation: "maxMin",
    chartColors: [HEX.teal, HEX.teal, HEX.coral, HEX.coral, HEX.grey], invertedColors: [HEX.teal, HEX.teal, HEX.coral, HEX.coral, HEX.grey],
    showValue: true, dataLabelPosition: "outEnd", dataLabelFormatCode: '0"%"', dataLabelFontSize: 13, dataLabelFontFace: "+mn-lt", dataLabelColor: HEX.ink,
    valAxisHidden: true, valAxisMaxVal: 110, valGridLine: { style: "none" }, catGridLine: { style: "none" },
    catAxisLabelFontSize: 13, catAxisLabelFontFace: "+mn-lt", catAxisLabelColor: HEX.ink,
    showTitle: true, title: "HackerRank 2025 Developer Skills Report (company survey, n = 13,732)", titleFontSize: 14, titleFontFace: "+mn-lt", titleColor: HEX.navy,
    showLegend: false, objectName: "dsrChart",
  });
  card(s, 8.6, 1.55, 4.1, 4.8, C.text2);
  T(s, "The tension", { x: 8.85, y: 1.7, w: 3.6, h: 0.45, bold: true, fontSize: 17, color: "F4A261" });
  T(s, "97%", { x: 8.85, y: 2.15, w: 3.6, h: 0.85, fontSize: 40, bold: true, color: C.background1, fontFace: "Cambria" });
  T(s, "use at least one AI assistant", { x: 8.85, y: 2.95, w: 3.6, h: 0.45, fontSize: 15, color: C.background1 });
  T(s, "76%", { x: 8.85, y: 3.45, w: 3.6, h: 0.85, fontSize: 40, bold: true, color: C.background1, fontFace: "Cambria" });
  T(s, "say AI makes gaming tests easier", { x: 8.85, y: 4.25, w: 3.6, h: 0.45, fontSize: 15, color: C.background1 });
  T(s, "What should a test measure when AI is normal?", { x: 8.85, y: 5.0, w: 3.6, h: 1.0, fontSize: 15, italic: true, bold: true, color: "F4A261" });
  src(s, `Source: ${c("dsr")} HackerRank-run survey of developers, managers, recruiters and students in 102 countries; not a random sample.`);
  s.addNotes("These percentages describe the survey's respondents, not all developers.");
}
{
  const s = content("The problem", "Evidence that the problem remained active in 2025–26");
  const items = [["Misconduct tools commercialised", `2025 reporting on stealth AI tools marketed for remote interviews ${c("cnbc", "eweek")}. Shows the tools exist, not how widely they are used.`, C.accent3],
    ["Controls keep being extended", `2026: phone and tablet detection, conversation and screen-mirroring checks, gaze detection ${c("rn2604", "rn2607")}. Consistent with an evolving threat, but not proof earlier controls failed.`, C.accent1],
    ["Some employers reconsider formats", `Reporting notes moves back towards in-person interviews ${c("cnbc")}.`, C.accent2]];
  items.forEach(([h, b, col], i) => {
    const y = 1.5 + i * 1.65;
    card(s, 0.6, y, 8.0, 1.5, C.background2);
    s.addShape(pres.shapes.OVAL, { x: 0.8, y: y + 0.4, w: 0.7, h: 0.7, fill: { color: col }, line: { color: col }, objectName: `pp${i}` });
    T(s, String(i + 1), { x: 0.8, y: y + 0.4, w: 0.7, h: 0.7, fontSize: 20, bold: true, color: C.background1, align: "center", valign: "middle", margin: 0 });
    T(s, [{ text: h, options: { bold: true, breakLine: true, fontSize: 17, color: C.text2 } }, { text: b, options: { fontSize: 14 } }], { x: 1.7, y: y + 0.08, w: 6.8, h: 1.35, valign: "middle" });
  });
  card(s, 8.9, 1.5, 3.8, 4.8, C.text2);
  T(s, "16% → 35%", { x: 9.1, y: 2.0, w: 3.4, h: 1.0, fontSize: 40, bold: true, color: "F4A261", fontFace: "Cambria" });
  T(s, `Fraud attempts on CodeSignal’s proctored assessments, 2024 → 2025 ${c("codesignal")}`, { x: 9.1, y: 3.0, w: 3.4, h: 1.1, fontSize: 15, color: C.background1 });
  T(s, "Competitor-reported; covers that platform only.", { x: 9.1, y: 4.5, w: 3.4, h: 1.2, fontSize: 15, italic: true, color: C.background1 });
  s.addNotes("Each source has limits, and we state them. Together they indicate the problem was still active, not that HackerRank's business has been harmed.");
}
{
  const s = content("The problem", "Likely causes");
  s.addImage({ path: FIG("fig4_fishbone.png"), x: 0.9, y: 1.4, w: 11.5, h: 4.95, objectName: "fishbone" });
  src(s, `Team analysis; cited causes ${c("chatgpt", "gpt4", "blog2023", "dsr")}; other items are team inferences.`);
  s.addNotes("Top half: technology and design causes. Bottom half: human and market causes. HackerRank's own report recommends project-style assessment.");
}
{
  const s = content("The problem", "Impact: documented evidence vs potential risk");
  const cols = [["Employers", `Documented: some reconsider in-person interviews ${c("cnbc")}`, "Potential: extra rounds and cost if online scores are trusted less", C.accent1],
    ["Candidates", `Documented: 73% see AI gaming as unfair ${c("dsr")}`, "Potential: more personal data collected; possible incorrect flags", C.accent2],
    ["HackerRank", `Documented: new integrity features each cycle ${c("rn2604", "rn2607")}`, "Potential: weaker differentiation; ongoing cost (not public)", C.accent3]];
  cols.forEach(([h, d, pt, col], i) => {
    const x = 0.6 + i * 4.1;
    card(s, x, 1.55, 3.8, 3.6, C.background2);
    s.addShape(pres.shapes.OVAL, { x: x + 0.25, y: 1.75, w: 0.7, h: 0.7, fill: { color: col }, line: { color: col }, objectName: `ic${i}` });
    T(s, String(i + 1), { x: x + 0.25, y: 1.75, w: 0.7, h: 0.7, fontSize: 20, bold: true, color: C.background1, align: "center", valign: "middle", margin: 0 });
    T(s, h, { x: x + 1.1, y: 1.75, w: 2.6, h: 0.7, fontSize: 18, bold: true, color: C.text2, valign: "middle" });
    T(s, [{ text: d, options: { breakLine: true, paraSpaceAfter: 10 } }, { text: pt, options: { italic: true, color: C.accent4 } }], { x: x + 0.25, y: 2.6, w: 3.3, h: 2.4, fontSize: 15 });
  });
  card(s, 0.6, 5.4, 12.1, 0.95, "FFF4E5");
  T(s, "No source reports lost customers or revenue at HackerRank from AI-assisted misconduct; the impact is sustained pressure on the credibility of results.", { x: 0.85, y: 5.45, w: 11.6, h: 0.85, fontSize: 15, valign: "middle" });
  s.addNotes("Separate what is documented from what is a risk; the second is our assessment.");
}
pres.addSection({ title: "Management response" });
{
  const s = content("Management response", "HackerRank’s response: two parallel tracks");
  const tracks = [["Integrity track", C.accent1, [`2023: behavioural AI plagiarism detection; 85% precision reported ${c("blog2023", "kbplag")}`,
      `2025: Proctor Mode (limited availability) with integrity report and session replay; copy-paste blocking ${c("rn2504")}`,
      `2026: phone/tablet, conversation, screen-mirroring and gaze checks ${c("rn2604", "rn2607")}`]],
    ["AI-permitted track", C.accent2, [`Employer chooses No AI / guarded (default) / unguarded, per section ${c("kbaat")}`,
      `AI chat transcript in reports, on by default ${c("kbaat")}`,
      `AI Fluency grade (A/B/C/NA) for Projects, since Jan 2026 ${c("rn2601", "kbflu")}`,
      `Chakra AI interviewer generally available, Oct 2026 ${c("tc2610")}`]]];
  tracks.forEach(([h, col, items], i) => {
    const x = 0.6 + i * 6.15;
    card(s, x, 1.55, 5.95, 4.4, C.background2);
    s.addShape(pres.shapes.RECTANGLE, { x, y: 1.55, w: 5.95, h: 0.6, fill: { color: col }, line: { color: col }, objectName: `trk${i}` });
    T(s, h, { x: x + 0.2, y: 1.55, w: 5.5, h: 0.6, fontSize: 20, bold: true, color: C.background1, valign: "middle" });
    T(s, bullets(items, { fontSize: 15 }), { x: x + 0.2, y: 2.3, w: 5.55, h: 3.55 });
  });
  T(s, "Track labels are our framing; every item comes from HackerRank’s documentation. AI is not limited to interviews: employers can allow it in tests.", { x: 0.6, y: 6.05, w: 12.1, h: 0.5, fontSize: 14, italic: true, color: C.text2 });
  s.addNotes(`HackerRank's July 2026 post: "stop measuring whether a candidate can work without AI, and start measuring whether they can work well with it" ${c("blog2607")}.`);
}
{
  const s = content("Management response", "Timeline of developments and documented actions");
  s.addImage({ path: FIG("fig1_timeline.png"), x: 0.6, y: 1.5, w: 12.1, h: 4.36, objectName: "timeline" });
  src(s, `Sources: ${c("chatgpt", "gpt4", "pr2023", "cnbc", "rn2504", "rn2601", "rn2604", "rn2607", "tc2610")}`);
  s.addNotes("The first response came about three months after GPT-4. Limited-availability releases precede wider rollout.");
}
pres.addSection({ title: "Concepts applied" });
{
  const s = content("Concepts applied", "Contingency and systems approaches (Unit I)");
  card(s, 0.6, 1.55, 6.0, 4.8, C.background2);
  T(s, [{ text: "Contingency approach: no one best way", options: { bold: true, breakLine: true, fontSize: 18, color: C.text2 } },
    { text: `HackerRank lets each employer set AI access per test section ${c("kbaat")}: a contingency design.`, options: { breakLine: true, fontSize: 15, paraSpaceAfter: 10 } },
    { text: "Critique: ", options: { bold: true, fontSize: 15 } },
    { text: `the choice is left to employers who are still forming AI policies ${c("dsr")}. Evidence-based defaults by role would help.`, options: { fontSize: 15 } }],
    { x: 0.85, y: 1.7, w: 5.5, h: 4.5 });
  s.addImage({ path: FIG("fig5_systems.png"), x: 6.9, y: 1.6, w: 5.8, h: 2.43, objectName: "systems" });
  T(s, [{ text: "Systems approach: an open system", options: { bold: true, breakLine: true, fontSize: 18, color: C.text2 } },
    ...bullets(["An external change (generative AI) affected HackerRank’s main output", "Sub-systems interact: more monitoring means more data and more review work", "Limit: strength of effects unknown without internal data"], { fontSize: 15 })],
    { x: 6.9, y: 4.2, w: 5.8, h: 2.2 });
  s.addNotes("For each concept: principle, documented action, why it applies, critique and limits.");
}
{
  const s = content("Concepts applied", "Management functions: POSDCORB");
  const rows = [["Function", "Documented evidence", "Team assessment"],
    ["Planning", `Features announced ahead and rolled out in stages ${c("aiday", "rn2504")}`, "Visible forward planning"],
    ["Organizing", `Product lines and a paid AI Add-on ${c("addon", "kbaat")}`, "Clear packaging; internal structure unknown"],
    ["Directing", `CEO and company blogs frame the change ${c("pr2023", "tc2610", "blog2607")}`, "Consistent external message"],
    ["Coordinating", `Same AI modes in Screen and Interview ${c("rn2607")}`, "Growing consistency"],
    ["Reporting", `Flags, AI transcript and AI Fluency in reports ${c("kbaat", "kbflu")}`, "Strong to customers; little audit data"],
    ["Staffing; Budgeting", "Not publicly documented", "Cannot be assessed"]];
  tbl(s, rows, { t: { x: 0.6, y: 1.5, w: 12.1, colW: [2.4, 5.6, 4.1], rowH: 0.62, objectName: "posdcorb" } });
  s.addNotes("We mark a function only where public evidence exists; staffing and budgeting are not public.");
}
{
  const s = content("Concepts applied", "Planning, strategy and industry analysis (Unit II)");
  const blocks = [
    ["Planning and decision-making", ["Generative AI posed a non-programmed decision", `Limited-availability releases act as contingency plans ${c("rn2504", "rn2607")}`, "Limit: alternatives considered are not public"]],
    ["Strategic management process", [`Detection-led strategy (2023) later complemented by an AI-permitted one ${c("blog2023", "blog2607")}`, "Weakest visible stage: evaluation (no published validity data)"]],
    ["Industry and competitive strategy", [`Rivalry and substitutes high; buyer power medium–high (team judgement) ${c("porter")}`, "Proctoring gives parity; AI Fluency and Chakra are more distinctive if shown to be valid"]],
  ];
  blocks.forEach(([h, items], i) => {
    const x = 0.6 + i * 4.1;
    card(s, x, 1.55, 3.8, 4.85, C.background2);
    T(s, h, { x: x + 0.2, y: 1.7, w: 3.4, h: 0.85, fontSize: 18, bold: true, color: C.text2 });
    T(s, bullets(items, { fontSize: 14 }), { x: x + 0.2, y: 2.55, w: 3.4, h: 3.75 });
  });
  s.addNotes("SWOT and Five Forces ratings are our analytical judgements; see report Tables 4.2 and 4.3.");
}
pres.addSection({ title: "Evaluation" });
{
  const s = content("Evaluation", "Evaluation against explicit criteria");
  const R = { Strong: HEX.teal, Improving: HEX.teal, Unknown: HEX.grey, "Partly known": "F4A261", "Partly addressed": "F4A261", Uncertain: "F4A261", Concern: HEX.coral };
  const rows = [["Criterion", "Available evidence", "Assessment", "Evidence"],
    ["Speed of response", `Detection ~3 months after GPT-4 ${c("gpt4", "blog2023")}`, "Strong", "High"],
    ["Relevance", `Unguarded AI, transcripts, AI Fluency offered ${c("kbaat", "kbflu")}`, "Improving", "High"],
    ["Validity", "No published predictive-validity data found", "Unknown", "Low"],
    ["Detection performance", `85% precision (company-reported); recall and false-positive rate not reported ${c("kbplag")}`, "Partly known", "Low–Med"],
    ["Fairness", `Human review advised; no formal candidate appeal process identified in public documentation ${c("kbplag", "plagblog")}`, "Partly addressed", "Medium"],
    ["Efficiency", "Controls added each cycle; cost not public", "Uncertain", "Low"],
    ["Proportionality", `Webcam, object and gaze detection ${c("rn2604", "rn2607")}`, "Concern", "Medium"]];
  s.addTable(rows.map((r, i) => r.map((cell, j) => ({ text: cell, options: i === 0 ? { bold: true, color: HEX.white, fill: { color: HEX.navy } }
    : j === 2 ? { bold: true, color: HEX.white, fill: { color: R[cell] }, align: "center" } : { bold: j === 0, fill: { color: i % 2 ? HEX.white : HEX.light } } }))),
    { x: 0.6, y: 1.45, w: 12.1, colW: [2.5, 6.0, 2.2, 1.4], fontSize: 14, fontFace: "Calibri", border: { type: "solid", color: "BFC7D1", pt: 0.75 }, rowH: 0.56, valign: "middle", objectName: "scorecard" });
  src(s, `Criteria from testing standards and selection research ${c("standards", "messick", "schmidt")}. Assessments are the team’s interpretation.`);
  s.addNotes("'Unknown' means the evidence is not public, not that performance is poor.");
}
{
  const s = content("Evaluation", "Key findings");
  s.addImage({ path: FIG("fig7_arms_race.png"), x: 0.6, y: 1.4, w: 6.2, h: 3.95, objectName: "cycle" });
  const pts = [["A detection–evasion cycle", "Each control is followed by misconduct in channels it does not cover (our interpretation)"],
    ["What 85% precision means", `About 15 in 100 flagged sessions incorrect; recall and false-positive rate unpublished ${c("kbplag")}`],
    ["AI-permitted track is optional", `Guarded is the default; AI Add-on feature; AI Fluency needs Proctor Mode ${c("kbaat", "kbflu")}`],
    ["Privacy obligations are phasing in", `DPDP Rules published 13 Nov 2025 (G.S.R. 846(E)); notice, security and retention rules apply from about May 2027 ${c("gazette")}`]];
  pts.forEach(([h, b], i) => {
    const y = 1.45 + i * 1.22;
    card(s, 7.1, y, 5.6, 1.08, i === 1 ? C.text2 : C.background2);
    T(s, [{ text: h, options: { bold: true, breakLine: true, fontSize: 16, color: i === 1 ? "F4A261" : C.text2 } }, { text: b, options: { fontSize: 13 } }],
      { x: 7.25, y: y + 0.04, w: 5.35, h: 1.0, color: i === 1 ? C.background1 : C.text1, valign: "middle" });
  });
  src(s, "Overall: responsive and increasingly relevant; effectiveness unconfirmed; efficiency uncertain.");
  s.addNotes("Precision answers only: of flagged sessions, how many are correct. It does not say how much misconduct is missed or how many honest sessions are flagged. The 2023 '93% accuracy' figure is a different measure and should not be combined with it.");
}
pres.addSection({ title: "Proposed solution" });
{
  const s = content("Proposed solution", "What is APAM?");
  card(s, 0.6, 1.45, 12.1, 1.05, C.text2);
  T(s, [{ text: "AI-Permitted Assessment Model: ", options: { bold: true, color: "F4A261" } },
    { text: "allow candidates to use AI as they would at work, and design the test so the score reflects their own judgement, not what the AI can do alone." }],
    { x: 0.85, y: 1.5, w: 11.6, h: 0.95, fontSize: 17, color: C.background1, valign: "middle" });
  const pts = [["1", "Allow AI where the job uses it", "On by default for those roles; AI chat recorded"],
    ["2", "Test questions against AI first", "Change any question AI can solve alone"],
    ["3", "Assess judgement, not typing", "Find and fix bugs in AI-written code; rubric scoring"],
    ["4", "Check ownership", "Interview starts with the candidate explaining their own submission"],
    ["5", "Proportionate monitoring, published evidence", "Extra checks only on risk; validity data and appeals"]];
  pts.forEach(([k, h, b], i) => {
    const y = 2.7 + i * 0.76;
    s.addShape(pres.shapes.OVAL, { x: 0.7, y: y + 0.08, w: 0.52, h: 0.52, fill: { color: C.accent2 }, line: { color: C.accent2 }, objectName: `ap${i}` });
    T(s, k, { x: 0.7, y: y + 0.08, w: 0.52, h: 0.52, fontSize: 16, bold: true, color: C.background1, align: "center", valign: "middle", margin: 0 });
    T(s, [{ text: h + ": ", options: { bold: true, color: C.text2 } }, { text: b }], { x: 1.4, y: y, w: 11.2, h: 0.68, fontSize: 16, valign: "middle" });
  });
  src(s, "In one line: stop trying to catch AI use, and start measuring how well people work with AI.");
  s.addNotes("Example: a back-end candidate uses an AI assistant to extend a feature, then finds and fixes planted bugs in AI-written code. The interview starts from their own code. The score reflects judgement and ownership, not who typed each line.");
}
{
  const s = content("Proposed solution", "APAM builds on what exists and fills the gaps");
  const rows = [["Area", "Exists today", "Gap", "APAM adds"],
    ["AI access", `No AI / guarded / unguarded ${c("kbaat")}`, "Guarded default; no role guidance", "Role-based AI defaults"],
    ["Question quality", "Project and repository tasks", "No public AI-solvability testing", "Pre-release solvability tests"],
    ["Judging AI output", `AI Fluency ${c("kbflu")}`, "Projects only; needs Proctor Mode", "Seeded-defect review tasks"],
    ["Ownership of work", `AI interviewer ${c("tc2610")}`, "No screen-to-interview link", "Explain-and-extend follow-up"],
    ["Monitoring", `Object and gaze detection ${c("rn2604", "rn2607")}`, "Broad by default", "Risk-triggered integrity"],
    ["Evidence and redress", "Human review advised", "No validity data; no formal appeal process identified", "Validation and governance"]];
  tbl(s, rows, { headFill: [HEX.navy, HEX.navy, HEX.navy, HEX.teal], colFill: [null, null, null, "E6F4F2"], t: { x: 0.6, y: 1.45, w: 12.1, colW: [2.4, 3.3, 3.3, 3.1], rowH: 0.66, objectName: "gap" } });
  src(s, "Gaps are features not found in the public documentation reviewed (December 2026).");
  s.addNotes("We do not re-propose 'allow AI': HackerRank already offers it. APAM is about defaults, question validation, linking screen to interview, proportionate monitoring and published evidence.");
}
{
  const s = content("Proposed solution", "The AI-Permitted Assessment Model (APAM)");
  s.addImage({ path: FIG("fig8_apam_model.png"), x: 0.9, y: 1.4, w: 11.5, h: 4.79, objectName: "apam" });
  T(s, "Benefits are hypotheses to be tested in a pilot, not guaranteed outcomes.", { x: 0.9, y: 6.25, w: 11.5, h: 0.45, fontSize: 15, italic: true, color: C.text2 });
  s.addNotes("Walk through the five components and the risk-triggered integrity foundation.");
}
{
  const s = content("Proposed solution", "Illustrative screening test and pilot plan");
  const parts = [["A", "Extend a feature in a provided codebase, AI allowed", "40 min", "40%"],
    ["B", "Find and fix defects in AI-generated code", "25 min", "30%"],
    ["C", "Write tests for a changed requirement", "20 min", "20%"],
    ["+", "AI transcript scored against the rubric", "–", "10%"]];
  parts.forEach(([k, t, m, w], i) => {
    const y = 1.5 + i * 1.0;
    card(s, 0.6, y, 7.4, 0.85, C.background2);
    s.addShape(pres.shapes.OVAL, { x: 0.75, y: y + 0.12, w: 0.6, h: 0.6, fill: { color: C.accent2 }, line: { color: C.accent2 }, objectName: `bp${i}` });
    T(s, k, { x: 0.75, y: y + 0.12, w: 0.6, h: 0.6, fontSize: 18, bold: true, color: C.background1, align: "center", valign: "middle", margin: 0 });
    T(s, t, { x: 1.5, y: y + 0.07, w: 4.6, h: 0.7, fontSize: 14, valign: "middle" });
    T(s, m, { x: 6.1, y: y + 0.07, w: 0.95, h: 0.7, fontSize: 14, valign: "middle", color: C.accent4 });
    T(s, w, { x: 7.05, y: y + 0.07, w: 0.85, h: 0.7, fontSize: 16, bold: true, valign: "middle", color: C.text2 });
  });
  T(s, "Rubric levels: Insufficient evidence · Developing · Competent · Strong. Next interview opens with the candidate’s own submission.", { x: 0.6, y: 5.6, w: 7.4, h: 0.6, fontSize: 14, italic: true, color: C.text2 });
  card(s, 8.3, 1.5, 4.4, 4.7, C.text2);
  T(s, [{ text: "Six-month pilot", options: { bold: true, breakLine: true, fontSize: 18, color: "F4A261" } },
    { text: "Volunteer employers; APAM vs current set-up; informed consent", options: { breakLine: true, fontSize: 13, paraSpaceAfter: 8 } },
    { text: "Indicators", options: { bold: true, breakLine: true } },
    { text: "Primary: predictive validity against early-job performance. Also: interview agreement · rater agreement · flag and overturn rates · adverse impact · candidate experience · recruiter minutes", options: { breakLine: true, fontSize: 13, paraSpaceAfter: 8 } },
    { text: "Decision rule", options: { bold: true, breakLine: true } },
    { text: "Scale only if validity against early-job performance is at least equal, fairness does not worsen and candidate experience holds or improves", options: { fontSize: 13 } }],
    { x: 8.5, y: 1.65, w: 4.0, h: 4.45, fontSize: 15, color: C.background1 });
  src(s, "Team design, not an existing HackerRank product. Weights are starting assumptions; targets set from pilot baselines.");
  s.addNotes("Implementation follows POSDCORB (report Table 6.4). Costs to estimate: question redesign, AI inference, validation studies; savings must be measured, not assumed.");
}
pres.addSection({ title: "Conclusion" });
{
  const s = content("Conclusion", "Key learnings: theory meets practice");
  const L = [["Contingency", "Flexibility needs guidance to be useful"], ["Systems", "Sub-systems cannot be changed in isolation"],
    ["Strategy", "Evaluation should feed back into formulation"], ["Efficiency vs effectiveness", "Activity is not the same as results"],
    ["Competitive strategy", "Differentiate on what rivals cannot easily copy"], ["Evidence quality", "Separate facts, company claims and interpretation"]];
  L.forEach(([h, b], i) => {
    const x = 0.6 + (i % 3) * 4.1, y = 1.55 + Math.floor(i / 3) * 2.45;
    card(s, x, y, 3.8, 2.25, C.background2);
    s.addShape(pres.shapes.OVAL, { x: x + 0.2, y: y + 0.25, w: 0.6, h: 0.6, fill: { color: [C.accent1, C.accent2, C.accent3][i % 3] }, line: { color: C.background1 }, objectName: `lo${i}` });
    T(s, h, { x: x + 0.95, y: y + 0.2, w: 2.7, h: 0.7, fontSize: 17, bold: true, color: C.text2, valign: "middle" });
    T(s, b, { x: x + 0.2, y: y + 1.0, w: 3.4, h: 1.15, fontSize: 15 });
  });
  s.addNotes("The biggest learning: checking primary documentation showed that open AI use in tests already exists, which changed our proposal.");
}
{
  const s = pres.addSlide({ masterName: "DARK", sectionTitle: "Conclusion" });
  s.addText("Conclusion: from policing AI towards designing for it", { placeholder: "title" });
  s.addText([
    { text: "HackerRank responded early, on two tracks: integrity controls and AI-permitted assessment.", options: { bullet: true, breakLine: true, paraSpaceAfter: 10 } },
    { text: "Open questions: widening monitoring, undisclosed error rates and no public validity evidence.", options: { bullet: true, breakLine: true, paraSpaceAfter: 10 } },
    { text: "Our visit to the Bengaluru office gave first-hand context; the analysis rests on published evidence.", options: { bullet: true, breakLine: true, paraSpaceAfter: 10 } },
    { text: "APAM builds on existing features and should be tested in a pilot before scaling.", options: { bullet: true } },
  ], { placeholder: "body" });
  s.addNotes("Close by inviting questions.");
}
const shortRefs = refs.map((r, i) => `[${i + 1}] ${r.split(" [Online]")[0].replace(/_/g, "")}`);
[[0, 18], [18, shortRefs.length]].forEach(([a, b], k) => {
  const s = content("Conclusion", k === 0 ? "References (1 of 2)" : "References (2 of 2)");
  const part = shortRefs.slice(a, b), half = Math.ceil(part.length / 2);
  [part.slice(0, half), part.slice(half)].forEach((col, j) =>
    T(s, col.map((r, i) => ({ text: r, options: { breakLine: i < col.length - 1, paraSpaceAfter: 3 } })), { x: 0.6 + j * 6.2, y: 1.4, w: 5.9, h: 5.4, fontSize: 11 }));
  s.addNotes("Full references with URLs and access dates are in the report.");
});

(async () => {
  await pres.writeFile({ fileName: OUT });
  await applyTheme(OUT, THEME);
  console.log("wrote", OUT);
})();
