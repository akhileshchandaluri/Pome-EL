// Builds the POME EL presentation on the RVCE EL template frame.
// Run from build/: NODE_PATH=$PWD/node_modules node build_deck.js -> ../POME_EL_HackerRank_Presentation.pptx
// Needs react-icons, react, react-dom and sharp in build/node_modules.
const path = require("path");
const pptxgen = require("pptxgenjs");
const React = require("react");
const { renderToStaticMarkup } = require("react-dom/server");
const sharp = require("sharp");
const fa = require("react-icons/fa");
const { applyTheme } = require(process.env.PPTX_SKILL
  ? path.join(process.env.PPTX_SKILL, "scripts/apply_theme.js")
  : "/root/.claude/skills/synced/d5c5db2b-b63d-4acc-a438-4ee29f28ad5d_0092439a-4f19-4a99-8c00-8ea85dfafc1b/pptx/scripts/apply_theme.js");

const FIG = (f) => path.join(__dirname, "..", "figures", f);
const OUT = path.join(__dirname, "..", "POME_EL_HackerRank_Presentation.pptx");

// RVCE template colours: navy 002060, title red C00000, footer purple 422C75.
const HEX = { navy: "002060", red: "C00000", purple: "422C75", blue: "2E75B6", gold: "FFC000", grey: "5A6270", tint: "EEF3FA", line: "C9D3E3", white: "FFFFFF", ink: "1A1A2E", green: "2E8B57", amber: "D48A00" };
const THEME = {
  name: "RVCE EL", headFontFace: "Bookman Old Style", bodyFontFace: "Calibri",
  colors: { dk1: HEX.ink, lt1: HEX.white, dk2: HEX.navy, lt2: HEX.tint,
    accent1: HEX.navy, accent2: HEX.red, accent3: HEX.blue, accent4: HEX.grey, accent5: HEX.gold, accent6: HEX.purple,
    hlink: HEX.blue, folHlink: HEX.purple },
};

const pres = new pptxgen();
pres.layout = "LAYOUT_WIDE"; // 13.333 x 7.5, as the template
pres.theme = { headFontFace: THEME.headFontFace, bodyFontFace: THEME.bodyFontFace };
pres.title = "Beyond Detection: HackerRank case study (POME EL)";

// Share the report's reference numbering so citations match exactly.
const stub = () => [];
class Dummy { constructor() {} }
const { refs, cite: c } = require("./report_content.js")({ P: stub, B: stub, H1: stub, H2: stub, H3: stub, TABLE: stub, FIGURE: stub, BOX: stub, add: () => {}, TITLE: "",
  PageBreak: Dummy, Paragraph: Dummy, TextRun: Dummy, HeadingLevel: {}, AlignmentType: {}, runs: stub });
const C = pres.SchemeColor;

// ---------- layouts: the template frame (logo, red title, footer, slide number) ----------
const frame = [
  { image: { path: FIG("rvce/logo_wordmark.png"), x: 0, y: 0.08, w: 2.41, h: 1.09 } },
  { text: { text: "Go, change the world", options: { x: 4.67, y: 6.98, w: 4.0, h: 0.3, fontSize: 14, bold: true, italic: true, color: HEX.purple, align: "center", fontFace: "Bookman Old Style", margin: 0 } } },
];
const slideNumber = { x: 11.9, y: 6.98, w: 0.9, h: 0.3, fontSize: 12, bold: true, color: HEX.navy, align: "right", fontFace: "Bookman Old Style" };
pres.defineSlideMaster({ title: "RVCE_TITLE", background: { color: C.background1 }, objects: frame, slideNumber });
pres.defineSlideMaster({
  title: "RVCE_CONTENT", background: { color: C.background1 }, margin: [1.2, 0.6, 0.6, 0.6], slideNumber,
  objects: [...frame,
    { placeholder: { options: { name: "title", type: "title", x: 2.45, y: 0.2, w: 8.45, h: 0.85, fontSize: 32, bold: true, color: C.accent2, align: "center", valign: "middle", fontFace: "Bookman Old Style" }, text: "" } }],
});

// ---------- helpers ----------
let n = 0;
const T = (s, text, o) => s.addText(text, { isTextBox: true, objectName: `t${++n}`, fontSize: 16, color: C.text1, valign: "top", ...o });
const card = (s, x, y, w, h, fill = C.background2) =>
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w, h, rectRadius: 0.1, fill: { color: fill }, line: { color: fill, width: 0.5 }, objectName: `card${++n}` });
const shadowCard = (s, x, y, w, h, fill = C.background1) =>
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w, h, rectRadius: 0.1, fill: { color: fill }, line: { color: HEX.line, width: 0.75 },
    shadow: { type: "outer", color: "000000", opacity: 0.12, blur: 6, offset: 2, angle: 90 }, objectName: `sc${++n}` });
const src = (s, t) => T(s, t, { x: 0.6, y: 6.5, w: 12.1, h: 0.38, fontSize: 11, color: C.accent4, italic: true, valign: "middle" });
const bullets = (items, o = {}) => items.map((t, i) => ({ text: t, options: { bullet: { indent: 16 }, breakLine: i < items.length - 1, paraSpaceAfter: 6, ...o } }));
function content(title, notes) {
  const s = pres.addSlide({ masterName: "RVCE_CONTENT" });
  s.addText(title, { placeholder: "title" });
  if (notes) s.addNotes(notes);
  return s;
}
const ICON = {};
async function icon(name, color) {
  const key = name + color;
  if (!ICON[key]) {
    const svg = renderToStaticMarkup(React.createElement(fa[name], { color: "#" + color, size: 256 }));
    ICON[key] = "image/png;base64," + (await sharp(Buffer.from(svg)).png().toBuffer()).toString("base64");
  }
  return ICON[key];
}
// Icon in a filled circle: the deck's repeated visual motif.
async function badge(s, name, x, y, d, fill = HEX.navy, fg = HEX.white) {
  s.addShape(pres.shapes.OVAL, { x, y, w: d, h: d, fill: { color: fill }, line: { color: fill }, objectName: `b${++n}` });
  const p = d * 0.26;
  s.addImage({ data: await icon(name, fg), x: x + p, y: y + p, w: d - 2 * p, h: d - 2 * p, objectName: `i${++n}` });
}
const numDot = (s, k, x, y, d, fill = HEX.red) => {
  s.addShape(pres.shapes.OVAL, { x, y, w: d, h: d, fill: { color: fill }, line: { color: fill }, objectName: `nd${++n}` });
  T(s, String(k), { x, y, w: d, h: d, fontSize: 14, bold: true, color: C.background1, align: "center", valign: "middle", margin: 0 });
};
const chartText = { catAxisLabelFontFace: "+mn-lt", valAxisLabelFontFace: "+mn-lt", dataLabelFontFace: "+mn-lt", titleFontFace: "+mn-lt", legendFontFace: "+mn-lt" };

(async () => {
  // 1 ---------- Title ----------
  {
    const s = pres.addSlide({ masterName: "RVCE_TITLE" });
    s.addImage({ path: FIG("rvce/gate.jpg"), x: 2.6, y: 1.2, w: 8.13, h: 2.95, sizing: { type: "cover", w: 8.13, h: 2.95 }, objectName: "gate" });
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 0.38, y: 4.3, w: 12.57, h: 0.95, rectRadius: 0.12, fill: { color: HEX.navy }, line: { color: "42719B" }, objectName: "titleBox" });
    T(s, "Beyond Detection: HackerRank and AI in Technical Hiring", { x: 0.5, y: 4.3, w: 12.33, h: 0.95, fontSize: 30, bold: true, color: "FF0000", align: "center", valign: "middle", fontFace: "Bookman Old Style" });
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 0.38, y: 5.35, w: 12.57, h: 0.72, rectRadius: 0.12, fill: { color: HEX.navy }, line: { color: "42719B" }, objectName: "themeBox" });
    T(s, "Organizational Case Study  |  HS251TA Principles of Management and Economics  |  EL Phase 2", { x: 0.5, y: 5.35, w: 12.33, h: 0.72, fontSize: 18, bold: true, color: C.background1, align: "center", valign: "middle" });
    T(s, [
      { text: "Rishab Rajesh Nayak (1RV24CI098)   ·   Naga Venkata Akhilesh Chandaluri (1RV24CI073)   ·   Vikas Y K (1RV24CI139)   ·   Tarun R A (1RV24CI133)", options: { bold: true, breakLine: true } },
      { text: "Mentor: Dr. Meghasree V, Research Associate, Dept. of IEM   |   Dept. of CSE (AI & ML)   |   2026–2027" },
    ], { x: 0.4, y: 6.1, w: 12.5, h: 0.75, fontSize: 13, color: C.text2, align: "center", valign: "middle" });
    s.addNotes("Introduce the team and the case. We studied HackerRank, a technical hiring platform, visited its Bengaluru office, and looked at how it has handled AI-assisted misconduct in online tests since 2023. We end with our own proposal, APAM.");
  }

  // 2 ---------- Journey ----------
  {
    const s = content("Our Journey Through the Case", "This is the order of the talk: who HackerRank is, our visit, the problem, how HackerRank responded and how well that worked, and finally our proposal.");
    const steps = [["FaBuilding", "Meet HackerRank", "What the company does and how it earns"],
      ["FaWalking", "Our Visit", "Indiranagar office, 24 Oct 2026"],
      ["FaExclamationTriangle", "The Problem", "Generative AI can answer online tests"],
      ["FaChartLine", "Response & Evaluation", "What HackerRank did, judged against criteria"],
      ["FaLightbulb", "Our Proposal", "APAM: test how people work with AI"]];
    s.addShape(pres.shapes.LINE, { x: 1.6, y: 2.55, w: 10.1, h: 0, line: { color: HEX.line, width: 3, dashType: "dash" }, objectName: "road" });
    for (let i = 0; i < steps.length; i++) {
      const [ic, h, b] = steps[i], cx = 1.6 + i * 2.525;
      await badge(s, ic, cx - 0.6, 1.95, 1.2, i === 4 ? HEX.red : HEX.navy);
      T(s, `0${i + 1}`, { x: cx - 1.15, y: 3.3, w: 2.3, h: 0.45, fontSize: 18, bold: true, color: C.accent2, align: "center", fontFace: "Bookman Old Style" });
      T(s, h, { x: cx - 1.2, y: 3.75, w: 2.4, h: 0.75, fontSize: 18, bold: true, color: C.text2, align: "center", valign: "middle" });
      T(s, b, { x: cx - 1.15, y: 4.5, w: 2.3, h: 0.9, fontSize: 14, color: C.accent4, align: "center" });
    }
    card(s, 0.6, 5.65, 12.1, 0.85, C.background2);
    T(s, [{ text: "Our evidence:  ", options: { bold: true, color: C.accent2 } },
      { text: "a first-hand visit to the office, and published sources (company documentation, a developer survey, news reporting, law and management texts). Every published claim carries a reference number [n]." }],
      { x: 0.85, y: 5.65, w: 11.6, h: 0.85, fontSize: 15, valign: "middle" });
  }

  // 3 ---------- What is HackerRank ----------
  {
    const s = content("What Is HackerRank?", "HackerRank sits between two groups. Developers use it free to practise; companies pay to test and interview candidates. So what companies are really paying for is trust in the result. Figures are what the company publishes, not audited.");
    T(s, [{ text: "A technical hiring platform. ", options: { bold: true, color: C.text2 } },
      { text: "Companies use it to test, interview and hire software developers. Developers use it free of charge to practise coding and build skills." }],
      { x: 0.6, y: 1.3, w: 6.5, h: 1.15, fontSize: 17 });
    const rows = [["FaUserTie", "Founders", `Vivek Ravisankar (CEO) and Harishankaran Karunanidhi (CTO) ${c("team")}`],
      ["FaRocket", "Origins", `Began in Bangalore as InterviewStreet; Y Combinator, Summer 2011 ${c("about", "yc")}`],
      ["FaGlobeAmericas", "Base", `Headquartered in California, USA; original office in Bengaluru ${c("about", "gnw2025")}`]];
    for (let i = 0; i < rows.length; i++) {
      const [ic, h, b] = rows[i], y = 2.55 + i * 0.95;
      await badge(s, ic, 0.6, y + 0.05, 0.7, HEX.navy);
      T(s, [{ text: h, options: { bold: true, breakLine: true, color: C.text2 } }, { text: b, options: { fontSize: 14 } }], { x: 1.45, y, w: 5.65, h: 0.85, fontSize: 16, valign: "middle" });
    }
    card(s, 0.6, 5.5, 6.5, 0.95, HEX.navy);
    T(s, [{ text: "The real product is trust: ", options: { bold: true, color: HEX.gold } },
      { text: "employers pay for confidence that a score says something true about a candidate." }],
      { x: 0.8, y: 5.5, w: 6.1, h: 0.95, fontSize: 15, color: C.background1, valign: "middle" });
    const stats = [["2009", "journey began as InterviewStreet"], ["2012", "HackerRank product launched (Sept)"], ["26M+", "developers on the platform*"], ["2,500", "customer companies*"]];
    stats.forEach(([big, lab], i) => {
      const x = 7.55 + (i % 2) * 2.65, y = 1.35 + Math.floor(i / 2) * 2.5;
      shadowCard(s, x, y, 2.45, 2.25);
      T(s, big, { x: x + 0.1, y: y + 0.25, w: 2.25, h: 1.0, fontSize: 40, bold: true, color: i < 2 ? C.text2 : C.accent2, align: "center", valign: "middle", fontFace: "Bookman Old Style" });
      T(s, lab, { x: x + 0.15, y: y + 1.3, w: 2.15, h: 0.8, fontSize: 14, color: C.accent4, align: "center" });
    });
    src(s, `Sources: ${c("about")} HackerRank About page; ${c("team")} leadership page; ${c("yc")} Y Combinator.  *Company-reported figures, not independently audited.`);
  }

  // 4 ---------- Our visit ----------
  {
    const s = content("Our Visit to HackerRank, Bengaluru", "The four of us went to the Indiranagar office on 24 October 2026 for about an hour to an hour and a half. We met the co-founder and CTO, Mr Harishankaran Karunanidhi, and Ms Sanskruti Joshi from the marketing and community team, and we saw the office and how people work there.");
    s.addImage({ path: FIG("visit/v1_group_leaderboard.jpg"), x: 0.6, y: 1.3, w: 6.6, h: 4.95, objectName: "groupPhoto" });
    T(s, "Our team at HackerRank’s Indiranagar office (our photograph)", { x: 0.6, y: 6.27, w: 6.6, h: 0.35, fontSize: 12, italic: true, color: C.accent4 });
    const rows = [["FaCalendarAlt", "Date", "24 October 2026"],
      ["FaMapMarkerAlt", "Venue", "HackerRank office, Indiranagar, Bengaluru"],
      ["FaClock", "Duration", "About 1 to 1.5 hours, in person"],
      ["FaUsers", "Team", "All four members"],
      ["FaHandshake", "We met", `Mr Harishankaran Karunanidhi, Co-founder and CTO ${c("team")}; Ms Sanskruti Joshi, marketing and community team`]];
    shadowCard(s, 7.55, 1.3, 5.15, 5.3);
    for (let i = 0; i < rows.length; i++) {
      const [ic, h, b] = rows[i], y = 1.5 + i * 0.98;
      await badge(s, ic, 7.75, y + 0.08, 0.62, i === 4 ? HEX.red : HEX.navy);
      T(s, [{ text: h, options: { bold: true, breakLine: true, color: C.accent2, fontSize: 13 } }, { text: b }], { x: 8.5, y, w: 4.1, h: i === 4 ? 1.1 : 0.85, fontSize: 15, valign: "middle" });
    }
  }

  // 5 ---------- What we observed ----------
  {
    const s = content("What We Observed at the Office", "Three things we saw ourselves, each backed by our photographs, and where we use them in the analysis. A short visit shows the workplace, not internal processes or data, so we keep these observations separate from the published evidence.");
    const obs = [["visit/v3_reception.jpg", "A branded front office", "HackerRank branding at reception and across the office spaces", "Company profile"],
      ["visit/v6_workspace.jpg", "Open-plan, shared desks", "Shared desks, external monitors and an enclosed call booth", "Organizing (POSDCORB)"],
      ["visit/v7_participants.jpg", "Developers at work on site", "People coding on laptops and shared workstations", "Systems view"]];
    obs.forEach(([img, h, b, use], i) => {
      const x = 0.6 + i * 4.1;
      shadowCard(s, x, 1.3, 3.85, 5.05);
      s.addImage({ path: FIG(img), x: x + 0.12, y: 1.42, w: 3.61, h: 2.55, sizing: { type: "cover", w: 3.61, h: 2.55 }, objectName: `obs${i}` });
      T(s, h, { x: x + 0.2, y: 4.05, w: 3.45, h: 0.6, fontSize: 17, bold: true, color: C.text2, valign: "middle" });
      T(s, b, { x: x + 0.2, y: 4.68, w: 3.45, h: 0.85, fontSize: 14 });
      card(s, x + 0.2, 5.62, 3.45, 0.55, C.background2);
      T(s, [{ text: "Used in: ", options: { bold: true, color: C.accent2 } }, { text: use }], { x: x + 0.3, y: 5.62, w: 3.3, h: 0.55, fontSize: 13, valign: "middle" });
    });
    src(s, "Visit observations are what our team saw, supported by our photographs; they are kept separate from published sources [n].");
  }

  // 6 ---------- The trigger ----------
  {
    const s = content("The Trigger: AI Can Answer the Test", "MOSS compares submissions with each other. AI writes a fresh answer each time, so similarity checks are poorly suited to catching it. That is the heart of the problem.");
    card(s, 0.6, 1.3, 7.2, 3.15, HEX.navy);
    T(s, "“", { x: 0.75, y: 1.2, w: 1, h: 1, fontSize: 72, bold: true, color: HEX.gold, fontFace: "Bookman Old Style" });
    T(s, [{ text: "GPT-4 can not only pass AP exams and simpler coding challenges; it can also bypass MOSS code similarity.", options: { italic: true, breakLine: true, fontSize: 24, fontFace: "Bookman Old Style", paraSpaceAfter: 12 } },
      { text: `HackerRank blog, 7 June 2023 ${c("blog2023")}`, options: { fontSize: 15, color: HEX.gold, bold: true } }],
      { x: 1.0, y: 1.55, w: 6.6, h: 2.75, color: C.background1, valign: "middle" });
    shadowCard(s, 8.1, 1.3, 4.6, 3.15);
    await badge(s, "FaQuestion", 8.3, 1.5, 0.65, HEX.red);
    T(s, "Problem statement", { x: 9.1, y: 1.5, w: 3.5, h: 0.65, fontSize: 18, bold: true, color: C.accent2, valign: "middle" });
    T(s, "How can HackerRank give employers valid, reliable and fair skill signals while AI is part of everyday software work, without relying on ever-expanding monitoring?", { x: 8.3, y: 2.25, w: 4.25, h: 2.1, fontSize: 18, valign: "middle" });
    const tl = [["Nov 2022", `ChatGPT released ${c("chatgpt")}`, HEX.grey], ["Mar 2023", `GPT-4 released ${c("gpt4")}`, HEX.grey], ["Jun 2023", `HackerRank responds ${c("pr2023")}`, HEX.red]];
    s.addShape(pres.shapes.LINE, { x: 1.0, y: 5.4, w: 11.3, h: 0, line: { color: HEX.navy, width: 2.5, endArrowType: "triangle" }, objectName: "tlLine" });
    tl.forEach(([d, t, col], i) => {
      const x = 1.4 + i * 4.0;
      s.addShape(pres.shapes.OVAL, { x, y: 5.15, w: 0.5, h: 0.5, fill: { color: col }, line: { color: HEX.white, width: 2 }, objectName: `tl${i}` });
      T(s, d, { x: x + 0.6, y: 4.7, w: 3.0, h: 0.45, fontSize: 17, bold: true, color: C.text2 });
      T(s, t, { x: x + 0.6, y: 5.65, w: 3.0, h: 0.5, fontSize: 15 });
    });
    T(s, "About three months from GPT-4 to HackerRank’s first response", { x: 0.6, y: 6.2, w: 12.1, h: 0.38, fontSize: 14, italic: true, bold: true, color: C.accent2, align: "center" });
  }

  // 7 ---------- The problem in numbers ----------
  {
    const s = content("The Problem in Numbers", "Left: HackerRank's own survey; percentages describe its respondents, not all developers. Right: a competitor's data on its own platform. Neither measures misconduct on HackerRank, but together they show the pressure is real and growing.");
    s.addChart(pres.charts.BAR, [{ name: "% of respondents",
      labels: ["Use at least one AI assistant", "AI helps them finish faster", "AI makes 'gaming' tests easier", "Unfair to lose to AI-gamers", "AI raised delivery pressure"],
      values: [97, 85, 76, 73, 67] }], {
      x: 0.6, y: 1.3, w: 7.6, h: 5.05, barDir: "bar", catAxisOrientation: "maxMin", barGapWidthPct: 45,
      chartColors: [HEX.navy, HEX.navy, HEX.red, HEX.red, HEX.grey], invertedColors: [HEX.navy, HEX.navy, HEX.red, HEX.red, HEX.grey],
      showValue: true, dataLabelPosition: "outEnd", dataLabelFormatCode: '0"%"', dataLabelFontSize: 14, dataLabelColor: HEX.ink, dataLabelFontBold: true,
      valAxisHidden: true, valAxisMaxVal: 112, valGridLine: { style: "none" }, catGridLine: { style: "none" },
      catAxisLabelFontSize: 14, catAxisLabelColor: HEX.ink, catAxisLineShow: false,
      showTitle: true, title: `2025 Developer Skills Report ${c("dsr")} (HackerRank survey, n = 13,732)`, titleFontSize: 14, titleColor: HEX.navy,
      showLegend: false, objectName: "dsrChart", ...chartText,
    });
    shadowCard(s, 8.5, 1.3, 4.2, 5.05);
    T(s, "Fraud attempts on a rival’s proctored tests", { x: 8.7, y: 1.4, w: 3.8, h: 0.75, fontSize: 15, bold: true, color: C.text2, align: "center", valign: "middle" });
    s.addChart(pres.charts.BAR, [{ name: "Fraud attempts", labels: ["2024", "2025"], values: [16, 35] }], {
      x: 8.7, y: 2.15, w: 3.8, h: 3.3, barDir: "col", barGapWidthPct: 60, chartColors: [HEX.grey, HEX.red], invertedColors: [HEX.grey, HEX.red],
      showValue: true, dataLabelPosition: "outEnd", dataLabelFormatCode: '0"%"', dataLabelFontSize: 20, dataLabelFontBold: true, dataLabelColor: HEX.ink,
      valAxisHidden: true, valAxisMaxVal: 45, valGridLine: { style: "none" }, catGridLine: { style: "none" },
      catAxisLabelFontSize: 14, catAxisLabelColor: HEX.ink, showLegend: false, objectName: "csChart", ...chartText,
    });
    T(s, `CodeSignal-reported, its own platform only ${c("codesignal")}`, { x: 8.7, y: 5.5, w: 3.8, h: 0.7, fontSize: 13, italic: true, color: C.accent4, align: "center" });
    src(s, `Sources: ${c("dsr")} HackerRank survey across 102 countries (not a random sample); ${c("codesignal")} CodeSignal, 2025.`);
  }

  // 8 ---------- Root causes (fishbone) ----------
  {
    const s = content("Why It Happens: Root Causes", "Top row: technology and test-design causes. Bottom row: human and market causes. All six push the same way: online scores become harder to trust. Items with a reference are cited; the rest are our inferences.");
    const top = [["Technology", ["Free GenAI tools solve typical test questions", "AI output evades MOSS-style similarity checks"]],
      ["Assessment design", ["Algorithm puzzles are easy for AI", "Questions leak to public forums"]],
      ["Remote delivery", ["Unsupervised take-home tests", "Second devices and screen sharing are hard to detect"]]];
    const bot = [["Candidate behaviour", ["“Everyone else uses AI” norm", "Tough job market (74% report difficulty)"]],
      ["Employer side", ["High-volume screening relies on auto-scores", "Unclear policies on allowed AI use"]],
      ["Industry / market", ["Real jobs now include AI-assisted coding", "Rivals advertise integrity features"]]];
    s.addShape(pres.shapes.LINE, { x: 0.6, y: 3.82, w: 9.1, h: 0, line: { color: HEX.navy, width: 4, endArrowType: "triangle" }, objectName: "spine" });
    const row = (set, y, cl) => set.forEach(([h, items], i) => {
      const x = 0.6 + i * 3.0;
      const top = y < 3;
      s.addShape(pres.shapes.LINE, { x: x + 1.4, y: top ? y + 1.9 : 3.82, w: 0, h: top ? 3.82 - (y + 1.9) : y - 3.82, line: { color: HEX.grey, width: 1.5 }, objectName: `bone${++n}` });
      shadowCard(s, x, y, 2.8, 1.9);
      T(s, h, { x: x + 0.1, y: y + 0.06, w: 2.6, h: 0.5, fontSize: 16, bold: true, color: cl, align: "center", valign: "middle" });
      T(s, bullets(items, { fontSize: 14, paraSpaceAfter: 6 }), { x: x + 0.12, y: y + 0.56, w: 2.6, h: 1.3 });
    });
    row(top, 1.4, C.text2); row(bot, 4.35, C.accent2);
    card(s, 9.85, 2.9, 2.85, 1.85, HEX.red);
    T(s, "Pressure on the credibility of online assessment scores", { x: 9.95, y: 2.9, w: 2.65, h: 1.85, fontSize: 17, bold: true, color: C.background1, align: "center", valign: "middle" });
    src(s, `Team analysis (fishbone). Cited: ${c("chatgpt", "gpt4", "blog2023", "dsr")}; other items are team inferences.`);
  }

  // 9 ---------- HackerRank's response ----------
  {
    const s = content("HackerRank’s Response: Two Tracks", `HackerRank's July 2026 post sums up the shift: “stop measuring whether a candidate can work without AI, and start measuring whether they can work well with it” ${c("blog2607")}. The track labels are our framing; every item comes from HackerRank's documentation.`);
    const tracks = [["Integrity track", "FaShieldAlt", HEX.navy, "Catch misuse", [["2023", `Behavioural AI plagiarism detection; 85% precision reported ${c("blog2023", "kbplag")}`],
      ["2025", `Proctor Mode with integrity report and session replay; copy-paste blocking ${c("rn2504")}`],
      ["2026", `Phone and tablet, conversation, screen-mirroring and gaze checks ${c("rn2604", "rn2607")}`]]],
      ["AI-permitted track", "FaRobot", HEX.red, "Use AI openly", [["Modes", `Employer picks No AI, guarded (default) or unguarded, per section ${c("kbaat")}`],
      ["Reports", `AI chat transcript in reports, on by default ${c("kbaat")}`],
      ["2026", `AI Fluency grade for Projects (Jan); Chakra AI interviewer (Oct) ${c("rn2601", "kbflu", "tc2610")}`]]]];
    for (let i = 0; i < 2; i++) {
      const [h, ic, col, sub, items] = tracks[i], x = 0.6 + i * 6.2;
      shadowCard(s, x, 1.3, 5.9, 4.6);
      await badge(s, ic, x + 0.25, 1.45, 0.8, col);
      T(s, [{ text: h, options: { bold: true, breakLine: true, fontSize: 20, color: col === HEX.navy ? C.text2 : C.accent2 } }, { text: sub, options: { fontSize: 14, color: C.accent4, italic: true } }], { x: x + 1.2, y: 1.45, w: 4.5, h: 0.8, valign: "middle" });
      items.forEach(([tag, t], k) => {
        const y = 2.5 + k * 1.1;
        card(s, x + 0.25, y + 0.2, 1.0, 0.5, col);
        T(s, tag, { x: x + 0.25, y: y + 0.2, w: 1.0, h: 0.5, fontSize: 14, bold: true, color: C.background1, align: "center", valign: "middle", margin: 0 });
        T(s, t, { x: x + 1.4, y, w: 4.35, h: 0.95, fontSize: 14, valign: "middle" });
      });
    }
    card(s, 0.6, 6.05, 12.1, 0.55, C.background2);
    T(s, "HackerRank does not only police AI: employers can already allow it in tests. That shaped our own proposal.", { x: 0.8, y: 6.05, w: 11.7, h: 0.55, fontSize: 15, bold: true, italic: true, color: C.text2, valign: "middle" });
  }

  // 10 ---------- Management lens ----------
  {
    const s = content("Through a Management Lens", "Left: three course concepts and how HackerRank's actions fit them. Right: POSDCORB, where we only mark a function if public evidence or our visit supports it. Staffing and budgeting are not public, so we do not judge them.");
    const L = [["FaSitemap", "Contingency approach", `No one best way: employers set AI access per section ${c("kbaat")}. Needs role-based guidance.`],
      ["FaSyncAlt", "Systems approach", "An open system: GenAI (input) hit credible scores (output); detection, proctoring and reports all had to change."],
      ["FaChess", "Strategy and Porter", `Detection-led (2023), then AI-permitted ${c("blog2023", "blog2607")}. Proctoring gives parity; AI Fluency can differentiate ${c("porter")}.`]];
    for (let i = 0; i < L.length; i++) {
      const [ic, h, b] = L[i], y = 1.3 + i * 1.72;
      shadowCard(s, 0.6, y, 5.3, 1.57);
      await badge(s, ic, 0.78, y + 0.42, 0.7, HEX.navy);
      T(s, [{ text: h, options: { bold: true, breakLine: true, fontSize: 17, color: C.text2 } }, { text: b, options: { fontSize: 13 } }], { x: 1.6, y: y + 0.06, w: 4.2, h: 1.45, valign: "middle" });
    }
    const G = HEX.green, A = HEX.amber, Gy = HEX.grey;
    const rows = [["Function", "What we found", "Verdict"],
      ["Planning", `Features announced ahead, staged rollouts ${c("aiday", "rn2504")}`, ["Visible", G]],
      ["Organizing", `Product lines and AI Add-on ${c("addon")}; open-plan office (visit)`, ["Clear", G]],
      ["Directing", `CEO and blogs frame the change ${c("pr2023", "blog2607")}`, ["Consistent", G]],
      ["Coordinating", `Same AI modes in Screen and Interview ${c("rn2607")}`, ["Growing", G]],
      ["Reporting", `Flags, AI transcript, AI Fluency ${c("kbaat", "kbflu")}`, ["Partial", A]],
      ["Staffing, Budgeting", "Not publicly documented", ["Unknown", Gy]]];
    s.addTable(rows.map((r, i) => r.map((cell, j) => {
      if (i === 0) return { text: cell, options: { bold: true, color: HEX.white, fill: { color: HEX.navy } } };
      if (j === 2) return { text: cell[0], options: { bold: true, color: HEX.white, fill: { color: cell[1] }, align: "center" } };
      return { text: cell, options: { bold: j === 0, color: j === 0 ? HEX.navy : HEX.ink, fill: { color: i % 2 ? HEX.white : HEX.tint } } };
    })), { x: 6.2, y: 1.3, w: 6.5, colW: [1.75, 3.45, 1.3], rowH: 0.69, fontSize: 13, fontFace: "Calibri", valign: "middle", border: { type: "solid", color: HEX.line, pt: 0.75 }, objectName: "posdcorb" });
    T(s, "POSDCORB: the management functions", { x: 6.2, y: 6.2, w: 6.5, h: 0.35, fontSize: 12, italic: true, color: C.accent4, align: "center" });
  }

  // 11 ---------- Evaluation ----------
  {
    const s = content("How Well Did It Work?", "'Unknown' means the evidence is not public, not that performance is poor. On precision: it only answers 'of the sessions flagged, how many were right'. It says nothing about how much misconduct is missed or how many honest candidates are flagged.");
    const R = { Strong: HEX.green, Improving: HEX.green, Unknown: HEX.grey, "Partly known": HEX.amber, "Partly addressed": HEX.amber, Uncertain: HEX.amber, Concern: HEX.red };
    const rows = [["Criterion", "Evidence we found", "Verdict"],
      ["Speed", `Detection about 3 months after GPT-4 ${c("gpt4", "blog2023")}`, "Strong"],
      ["Relevance", `Unguarded AI, transcripts, AI Fluency ${c("kbaat", "kbflu")}`, "Improving"],
      ["Validity", "No published predictive-validity data", "Unknown"],
      ["Detection", `85% precision (company-reported) ${c("kbplag")}`, "Partly known"],
      ["Fairness", `Human review advised; no formal appeal process found ${c("plagblog")}`, "Partly addressed"],
      ["Efficiency", "Controls added each cycle; cost not public", "Uncertain"],
      ["Proportionality", `Webcam, object and gaze detection ${c("rn2604", "rn2607")}`, "Concern"]];
    s.addTable(rows.map((r, i) => r.map((cell, j) => ({ text: cell, options: i === 0 ? { bold: true, color: HEX.white, fill: { color: HEX.navy } }
      : j === 2 ? { bold: true, color: HEX.white, fill: { color: R[cell] }, align: "center" } : { bold: j === 0, color: j === 0 ? HEX.navy : HEX.ink, fill: { color: i % 2 ? HEX.white : HEX.tint } } }))),
      { x: 0.6, y: 1.3, w: 8.1, colW: [1.9, 4.3, 1.9], rowH: 0.6, fontSize: 14, fontFace: "Calibri", border: { type: "solid", color: HEX.line, pt: 0.75 }, valign: "middle", objectName: "scorecard" });
    card(s, 9.0, 1.3, 3.7, 2.6, HEX.navy);
    T(s, "85%", { x: 9.1, y: 1.4, w: 3.5, h: 1.0, fontSize: 48, bold: true, color: HEX.gold, align: "center", fontFace: "Bookman Old Style", valign: "middle" });
    T(s, "precision means about 15 in every 100 flagged sessions are wrong. Recall and false-positive rate are not published.", { x: 9.2, y: 2.4, w: 3.3, h: 1.4, fontSize: 15, color: C.background1, align: "center" });
    shadowCard(s, 9.0, 4.1, 3.7, 2.0);
    T(s, [{ text: "Overall", options: { bold: true, breakLine: true, color: C.accent2, fontSize: 17 } },
      { text: "Fast and increasingly relevant; effectiveness unconfirmed; efficiency uncertain." }], { x: 9.15, y: 4.15, w: 3.4, h: 1.9, fontSize: 16, valign: "middle" });
    src(s, `Criteria from testing standards and selection research ${c("standards", "messick", "schmidt")}. Verdicts are our interpretation.`);
  }

  // 12 ---------- APAM ----------
  {
    const s = content("Our Proposal: APAM", "Example: a back-end candidate uses an AI assistant to extend a feature, then finds and fixes planted bugs in AI-written code. The interview starts from their own code. The score reflects judgement and ownership, not who typed each line. APAM builds on features HackerRank already has.");
    card(s, 0.6, 1.3, 12.1, 0.95, HEX.navy);
    T(s, [{ text: "AI-Permitted Assessment Model: ", options: { bold: true, color: HEX.gold } },
      { text: "let candidates use AI as they would at work, and design the test so the score shows their own judgement, not what the AI can do alone." }],
      { x: 0.85, y: 1.3, w: 11.6, h: 0.95, fontSize: 17, color: C.background1, valign: "middle" });
    const P = [["FaUserCog", "Role-based AI defaults", "AI on where the job uses it, with guidance"],
      ["FaVial", "AI-solvability testing", "Try every question on AI before release"],
      ["FaBug", "Seeded-defect review", "Find and fix bugs planted in AI code"],
      ["FaComments", "Explain and extend", "Interview opens with the candidate’s own work"],
      ["FaBalanceScale", "Validation and governance", "Publish validity and error data; appeals"]];
    for (let i = 0; i < P.length; i++) {
      const [ic, h, b] = P[i], x = 0.6 + i * 2.45;
      shadowCard(s, x, 2.45, 2.25, 2.85);
      numDot(s, i + 1, x + 0.12, 2.57, 0.42, HEX.navy);
      await badge(s, ic, x + 0.75, 2.6, 0.75, HEX.red);
      T(s, h, { x: x + 0.1, y: 3.42, w: 2.05, h: 0.75, fontSize: 15, bold: true, color: C.text2, align: "center", valign: "middle" });
      T(s, b, { x: x + 0.12, y: 4.18, w: 2.01, h: 1.0, fontSize: 13, color: C.text1, align: "center" });
    }
    card(s, 0.6, 5.45, 12.1, 0.5, "FCE8E8");
    T(s, [{ text: "Foundation: risk-triggered integrity. ", options: { bold: true, color: C.accent2 } }, { text: "Identity and single-device check as baseline; stronger checks only on risk signals, always with human review." }],
      { x: 0.8, y: 5.45, w: 11.7, h: 0.5, fontSize: 14, valign: "middle" });
    card(s, 0.6, 6.02, 12.1, 0.45, C.background2);
    T(s, `Builds on what exists: AI-assisted tests, AI transcripts, AI Fluency, project questions, AI interviewer ${c("kbaat", "kbflu", "tc2610")}`, { x: 0.8, y: 6.02, w: 11.7, h: 0.45, fontSize: 13, italic: true, color: C.text2, valign: "middle" });
  }

  // 13 ---------- APAM in practice ----------
  {
    const s = content("APAM in Practice: Test and Pilot", "The weights are starting assumptions. The pilot decides whether APAM scales: only if it predicts early-job performance at least as well as today's tests, without making fairness or candidate experience worse.");
    shadowCard(s, 0.6, 1.3, 6.3, 5.1);
    T(s, "A sample 85-minute screening test", { x: 0.8, y: 1.38, w: 5.9, h: 0.5, fontSize: 17, bold: true, color: C.text2 });
    s.addChart(pres.charts.DOUGHNUT, [{ name: "Weight", labels: ["A", "B", "C", "AI transcript"], values: [40, 30, 20, 10] }], {
      x: 0.7, y: 1.95, w: 2.95, h: 3.3, holeSize: 52, chartColors: [HEX.navy, HEX.red, HEX.blue, HEX.gold],
      showValue: false, showPercent: true, showLabel: false, dataLabelColor: HEX.white, dataLabelFontSize: 14, dataLabelFontBold: true, showLegend: false, objectName: "apamDonut", ...chartText,
    });
    const parts = [["A", "Extend a feature in a codebase, AI allowed", "40 min", HEX.navy], ["B", "Find and fix defects in AI code", "25 min", HEX.red], ["C", "Write tests for a changed requirement", "20 min", HEX.blue], ["+", "AI chat transcript scored on the rubric", "", HEX.gold]];
    parts.forEach(([k, t, m, col], i) => {
      const y = 2.0 + i * 0.82;
      numDot(s, k, 3.75, y + 0.11, 0.5, col);
      T(s, [{ text: t, options: { breakLine: !!m } }, ...(m ? [{ text: m, options: { color: C.accent4, fontSize: 12 } }] : [])], { x: 4.35, y, w: 2.45, h: 0.74, fontSize: 13, valign: "middle" });
    });
    card(s, 0.8, 5.45, 5.9, 0.75, C.background2);
    T(s, [{ text: "Rubric:  ", options: { bold: true, color: C.accent2 } }, { text: "Insufficient Evidence · Developing · Competent · Strong" }], { x: 0.95, y: 5.45, w: 5.7, h: 0.75, fontSize: 14, valign: "middle" });
    card(s, 7.2, 1.3, 5.5, 5.1, HEX.navy);
    await badge(s, "FaFlask", 7.45, 1.5, 0.7, HEX.gold, HEX.navy);
    T(s, "Six-month pilot", { x: 8.3, y: 1.5, w: 4.2, h: 0.7, fontSize: 20, bold: true, color: HEX.gold, valign: "middle" });
    T(s, [
      { text: "Who", options: { bold: true, color: HEX.gold, breakLine: true } },
      { text: "Volunteer employers; APAM against the current set-up; informed consent", options: { breakLine: true, paraSpaceAfter: 10 } },
      { text: "Primary measure", options: { bold: true, color: HEX.gold, breakLine: true } },
      { text: "Predictive validity against early-job performance", options: { breakLine: true, paraSpaceAfter: 10 } },
      { text: "Also tracked", options: { bold: true, color: HEX.gold, breakLine: true } },
      { text: "Rater agreement, flag and overturn rates, adverse impact, candidate experience, recruiter time", options: { breakLine: true, paraSpaceAfter: 10 } },
      { text: "Scale only if", options: { bold: true, color: HEX.gold, breakLine: true } },
      { text: "validity is at least equal, fairness does not worsen and candidate experience holds" },
    ], { x: 7.45, y: 2.35, w: 5.05, h: 3.95, fontSize: 15.5, color: C.background1, paraSpaceAfter: 4 });
    src(s, "Our design, not an existing HackerRank product. Weights are starting assumptions; targets set from pilot baselines.");
  }

  // 14 ---------- Conclusion ----------
  {
    const s = content("Conclusion and Key Learnings", "Close with the one-line message: from policing AI towards designing for it. Then invite questions.");
    card(s, 0.6, 1.3, 5.6, 5.1, HEX.navy);
    T(s, "From policing AI to designing for it", { x: 0.85, y: 1.45, w: 5.1, h: 0.95, fontSize: 21, bold: true, color: HEX.gold, fontFace: "Bookman Old Style", valign: "middle" });
    T(s, bullets(["HackerRank responded early, on two tracks: integrity controls and AI-permitted tests.",
      "Open questions remain: widening monitoring, unpublished error rates and no public validity data.",
      "Our visit gave first-hand context; the analysis rests on published evidence.",
      "APAM builds on existing features and should be piloted before it scales."], { fontSize: 16, paraSpaceAfter: 14 }),
      { x: 0.85, y: 2.45, w: 5.15, h: 3.0, color: C.background1 });
    T(s, "We thank HackerRank for hosting our team’s visit on 24 October 2026.", { x: 0.85, y: 5.55, w: 5.15, h: 0.7, fontSize: 14, italic: true, color: HEX.gold, valign: "middle" });
    const L = [["FaSitemap", "Contingency", "Flexibility needs guidance"], ["FaSyncAlt", "Systems", "Parts change together"],
      ["FaRoute", "Strategy", "Evaluation must feed back"], ["FaTachometerAlt", "Efficiency", "Activity is not results"],
      ["FaChess", "Competition", "Differentiate on the hard to copy"], ["FaSearch", "Evidence", "Separate fact, claim and opinion"]];
    for (let i = 0; i < L.length; i++) {
      const [ic, h, b] = L[i], x = 6.5 + (i % 2) * 3.13, y = 1.3 + Math.floor(i / 2) * 1.72;
      shadowCard(s, x, y, 2.95, 1.55);
      await badge(s, ic, x + 0.15, y + 0.42, 0.7, i % 2 ? HEX.red : HEX.navy);
      T(s, [{ text: h, options: { bold: true, breakLine: true, fontSize: 16, color: C.text2 } }, { text: b, options: { fontSize: 13 } }], { x: x + 0.95, y: y + 0.1, w: 1.95, h: 1.35, valign: "middle" });
    }
  }

  // 15 ---------- References ----------
  {
    const s = content("References", "Full references with URLs and access dates are in the report.");
    const short = refs.map((r, i) => `[${i + 1}] ${r.split(" [Online]")[0].replace(/_/g, "").replace(/\s+/g, " ")}`)
      .map((r) => (r.length > 125 ? r.slice(0, 122).replace(/\s+\S*$/, "") + "…" : r));
    const per = Math.ceil(short.length / 3);
    [0, 1, 2].forEach((k) => {
      const col = short.slice(k * per, (k + 1) * per);
      T(s, col.map((r, i) => ({ text: r, options: { breakLine: i < col.length - 1, paraSpaceAfter: 2 } })), { x: 0.4 + k * 4.2, y: 1.2, w: 4.05, h: 5.7, fontSize: 10, color: C.text2, valign: "top", margin: 2 });
    });
  }

  // 16 ---------- Thank you ----------
  {
    const s = pres.addSlide({ masterName: "RVCE_TITLE" });
    s.addImage({ path: FIG("rvce/thankyou.jpg"), x: 3.95, y: 1.05, w: 5.43, h: 3.36, objectName: "thanks" });
    T(s, "Questions and discussion welcome", { x: 1.5, y: 4.55, w: 10.33, h: 0.6, fontSize: 24, bold: true, color: C.accent2, align: "center", fontFace: "Bookman Old Style" });
    T(s, [
      { text: "Rishab Rajesh Nayak   ·   Naga Venkata Akhilesh Chandaluri   ·   Vikas Y K   ·   Tarun R A", options: { bold: true, breakLine: true } },
      { text: "Dept. of CSE (AI & ML), RV College of Engineering   |   Mentor: Dr. Meghasree V" },
    ], { x: 0.6, y: 5.35, w: 12.1, h: 0.9, fontSize: 16, color: C.text2, align: "center", valign: "middle" });
  }

  await pres.writeFile({ fileName: OUT });
  await applyTheme(OUT, THEME);
  console.log("wrote", OUT);
})();
