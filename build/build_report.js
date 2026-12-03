// Builds the POME EL Phase 2 case-study report (RVCE template layout).
// Run: node build/build_report.js  -> POME_EL_HackerRank_Case_Study.docx
const fs = require("fs");
const path = require("path");
const {
  Document, Packer, Paragraph, TextRun, HeadingLevel, AlignmentType, ImageRun,
  Table, TableRow, TableCell, WidthType, ShadingType, BorderStyle, PageBreak,
  Footer, PageNumber, NumberFormat, LevelFormat, VerticalAlign, TabStopType,
} = require("docx");

const ROOT = path.join(__dirname, "..");
const FIG = (f) => fs.readFileSync(path.join(ROOT, "figures", f));
const FONT = "Times New Roman";
const CONTENT_W = 9639; // A4 width 11906 - left 1275 - right 992

// ---------- helpers ----------
function runs(text, base = {}) {
  // **bold** and _italic_ inline markup
  const out = [];
  const re = /(\*\*[^*]+\*\*|_[^_]+_)/g;
  let last = 0, m;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(new TextRun({ text: text.slice(last, m.index), ...base }));
    const t = m[0];
    if (t.startsWith("**")) out.push(new TextRun({ text: t.slice(2, -2), bold: true, ...base }));
    else out.push(new TextRun({ text: t.slice(1, -1), italics: true, ...base }));
    last = m.index + t.length;
  }
  if (last < text.length) out.push(new TextRun({ text: text.slice(last), ...base }));
  return out;
}
const P = (text, opts = {}) => new Paragraph({
  children: runs(text), alignment: opts.align ?? AlignmentType.JUSTIFIED,
  spacing: { line: 360, after: 120 }, ...opts.extra,
});
const C = (text, size = 24, bold = false, after = 120) => new Paragraph({
  alignment: AlignmentType.CENTER, spacing: { after },
  children: [new TextRun({ text, size, bold, font: FONT })],
});
const headings = [];
const H1 = (num, title) => (headings.push({ level: 1, text: `Chapter ${num}: ${title}` }), [
  new Paragraph({ children: [new PageBreak()] }),
  new Paragraph({ heading: HeadingLevel.HEADING_1, alignment: AlignmentType.CENTER,
    children: [new TextRun(`Chapter ${num}: ${title}`)] }),
]);
const H2 = (t) => (headings.push({ level: 2, text: t }), new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun(t)] }));
const H3 = (t) => new Paragraph({ heading: HeadingLevel.HEADING_3, children: [new TextRun(t)] });
const B = (items, ref = "bullets") => items.map((t) => new Paragraph({
  numbering: { reference: ref, level: 0 }, alignment: AlignmentType.JUSTIFIED,
  spacing: { line: 360, after: 60 }, children: runs(t),
}));

const figures = [], tables = [];
function FIGURE(file, w, h, caption, chap) {
  const n = `${chap}.${figures.filter((f) => f.chap === chap).length + 1}`;
  figures.push({ chap, n, caption });
  return [
    new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 120 }, keepNext: true,
      children: [new ImageRun({ type: "png", data: FIG(file), transformation: { width: w, height: h } })] }),
    new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 200 },
      children: [new TextRun({ text: `Figure ${n}: `, bold: true, size: 22 }), ...runs(caption, { size: 22 })] }),
  ];
}
const border = { style: BorderStyle.SINGLE, size: 4, color: "808080" };
const borders = { top: border, bottom: border, left: border, right: border };
function TABLE(caption, chap, widths, rows, headerFill = "1F3A5F") {
  const n = `${chap}.${tables.filter((t) => t.chap === chap).length + 1}`;
  tables.push({ chap, n, caption });
  const total = widths.reduce((a, b) => a + b, 0);
  const trows = rows.map((r, i) => new TableRow({
    tableHeader: i === 0, cantSplit: true,
    children: r.map((cell, j) => new TableCell({
      borders, width: { size: widths[j], type: WidthType.DXA },
      margins: { top: 60, bottom: 60, left: 100, right: 100 },
      shading: i === 0 ? { fill: headerFill, type: ShadingType.CLEAR, color: "auto" }
        : (i % 2 === 0 ? { fill: "F2F5F9", type: ShadingType.CLEAR, color: "auto" } : undefined),
      children: String(cell).split("\n").map((line) => new Paragraph({
        spacing: { after: 20 },
        children: runs(line, i === 0 ? { bold: true, color: "FFFFFF", size: 21 } : { size: 21 }),
      })),
    })),
  }));
  return [
    new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 160, after: 80 }, keepNext: true,
      children: [new TextRun({ text: `Table ${n}: `, bold: true, size: 22 }), ...runs(caption, { size: 22 })] }),
    new Table({ width: { size: total, type: WidthType.DXA }, columnWidths: widths, rows: trows }),
    new Paragraph({ spacing: { after: 120 }, children: [] }),
  ];
}
function BOX(title, paras, fill = "FFF4E5", edge = "E76F51") {
  const e = { style: BorderStyle.SINGLE, size: 12, color: edge };
  return [
    new Table({ width: { size: CONTENT_W, type: WidthType.DXA }, columnWidths: [CONTENT_W], rows: [
      new TableRow({ children: [new TableCell({
        borders: { top: e, bottom: e, left: e, right: e }, width: { size: CONTENT_W, type: WidthType.DXA },
        shading: { fill, type: ShadingType.CLEAR, color: "auto" },
        margins: { top: 120, bottom: 120, left: 180, right: 180 },
        children: [
          new Paragraph({ spacing: { after: 80 }, children: [new TextRun({ text: title, bold: true, color: edge })] }),
          ...paras.map((t) => new Paragraph({ alignment: AlignmentType.JUSTIFIED, spacing: { line: 300, after: 80 }, children: runs(t, { size: 22 }) })),
        ],
      })] }),
    ] }),
    new Paragraph({ spacing: { after: 120 }, children: [] }),
  ];
}

// ---------- front matter ----------
const TITLE = "Keeping Hiring Honest in the Age of Generative AI: How HackerRank Responded to AI-Assisted Cheating in Online Technical Assessments";
const logo = () => new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 200, after: 200 },
  children: [new ImageRun({ type: "png", data: FIG("rvce_logo.png"), transformation: { width: 150, height: 150 } })] });

const studentTable = new Table({
  width: { size: 7000, type: WidthType.DXA }, columnWidths: [2600, 4400], alignment: AlignmentType.CENTER,
  rows: [["USN", "Name"], ["", ""], ["", ""], ["", ""], ["", ""]].map((r, i) => new TableRow({
    height: { value: 420, rule: "atLeast" },
    children: r.map((c, j) => new TableCell({ borders, width: { size: [2600, 4400][j], type: WidthType.DXA },
      verticalAlign: VerticalAlign.CENTER,
      children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: c, bold: i === 0 })] })] })),
  })),
});

const cover = [
  C("RV COLLEGE OF ENGINEERING®", 36, true, 60),
  C("(Autonomous Institution affiliated to VTU, Belagavi)", 22, false, 60),
  C("DEPARTMENT OF ____________________________", 24, true, 0),
  logo(),
  C("V Semester", 26, true, 60),
  C("Experiential Learning – Phase 2 | Component I: Organizational Case Study", 24, false, 60),
  C("HS251TA – PRINCIPLES OF MANAGEMENT AND ECONOMICS", 26, true, 300),
  C(TITLE, 30, true, 300),
  new Paragraph({ children: [] }),
  studentTable,
  new Paragraph({ spacing: { before: 300 }, children: [] }),
  C("Mentor/s: ______________________________", 24, false, 60),
  C("Academic Year 2026–27", 24, true, 60),
];

const certificate = [
  logo(),
  C("CERTIFICATE", 32, true, 300),
  new Paragraph({ alignment: AlignmentType.JUSTIFIED, spacing: { line: 360, after: 200 }, children: [
    new TextRun("This is to certify that the work titled "), new TextRun({ text: `“${TITLE}”`, bold: true }),
    new TextRun(" carried out by "), new TextRun({ text: "NAME1 (USN), NAME2 (USN), NAME3 (USN), NAME4 (USN)", bold: true }),
    new TextRun(" in partial fulfilment of the requirements of the "), new TextRun({ text: "Experiential Learning", bold: true }),
    new TextRun(" course ("), new TextRun({ text: "HS251TA", bold: true }),
    new TextRun(") introduced in the curriculum during the "), new TextRun({ text: "2026–2027", bold: true }),
    new TextRun(" has been completed successfully. It is further certified that all necessary corrections and suggestions indicated during internal assessments have been duly incorporated into the final report. The project work has been evaluated and approved as it meets the academic standards and experiential learning objectives of "),
    new TextRun({ text: "Principles of Management and Economics", bold: true }), new TextRun(" as prescribed by the institution."),
  ] }),
  new Paragraph({ spacing: { before: 1200 }, tabStops: [{ type: TabStopType.RIGHT, position: CONTENT_W }], children: [
    new TextRun({ text: "Signature of Mentor/s", bold: true }), new TextRun("\t"),
    new TextRun({ text: "Signature of Head of Department", bold: true }) ] }),
];

const abstract = [
  new Paragraph({ children: [new PageBreak()] }),
  new Paragraph({ heading: HeadingLevel.HEADING_1, alignment: AlignmentType.CENTER, children: [new TextRun("Abstract")] }),
  P("HackerRank is a technology company that helps employers hire software developers by testing their coding skills online. Its entire value proposition rests on one promise: that a candidate’s score reflects the candidate’s own ability. The public release of ChatGPT in November 2022 and GPT-4 in March 2023 put that promise at risk, because freely available AI tools could now solve many standard coding questions in seconds and, by HackerRank’s own admission, could bypass the code-similarity checks the industry had relied on for years."),
  P("This case study examines how HackerRank’s management identified and responded to this threat between 2023 and 2026. Using secondary data from company press releases, product documentation, HackerRank’s 2025 Developer Skills Report (13,732 respondents in 102 countries), industry data and course material, the study traces a three-stage response: **detect** (an AI-powered plagiarism detection system launched in June 2023), **deter** (AI-based Proctor Mode, rolled out from April 2025) and **redesign** (accepting AI as part of real work and measuring how candidates use it, through an AI Interviewer and an AI-assisted IDE)."),
  P("The response is analysed using concepts from Units I and II of the course: the contingency and systems approaches, POSDCORB, managerial levels and skills, planning and goal setting, the strategic management process, SWOT analysis, Porter’s Five Forces, competitive strategy and organizational structure. The study finds the response fast and strategically sound, but notes that its effectiveness is largely self-reported, that proctoring raises privacy and fairness concerns, and that detection alone is an arms race. Recommendations include independent audits of integrity models, a transparent candidate appeal process, AI-use policy templates for client employers and privacy-by-design under India’s Digital Personal Data Protection Act, 2023."),
  P("**Keywords:** HackerRank, generative AI, assessment integrity, contingency approach, strategic management, competitive strategy, technical hiring"),
];

const toc = [
  new Paragraph({ children: [new PageBreak()] }),
  new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 200 }, children: [new TextRun({ text: "Table of Contents", bold: true, size: 32 })] }),
];
function buildToc() {
  const f = path.join(__dirname, "toc_pages.json");
  const pages = fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, "utf8")) : {};
  const all = [...headings, { level: 1, text: "References" }, { level: 1, text: "Appendix: Supporting Evidence" }];
  fs.writeFileSync(path.join(__dirname, "headings.json"), JSON.stringify(all.map((h) => h.text), null, 1));
  return all.map((h) => new Paragraph({
    tabStops: [{ type: TabStopType.RIGHT, position: CONTENT_W, leader: "dot" }],
    indent: { left: h.level === 1 ? 0 : 400 }, spacing: { before: h.level === 1 ? 120 : 0, after: 40 },
    children: [new TextRun({ text: h.text, bold: h.level === 1, size: h.level === 1 ? 24 : 22 }),
      new TextRun({ text: `\t${pages[h.text] ?? ""}`, bold: h.level === 1, size: h.level === 1 ? 24 : 22 })],
  }));
}

// ---------- body ----------
const body = [];
const add = (...xs) => xs.flat().forEach((x) => body.push(x));

// Chapter 1
add(H1(1, "Introduction"));
add(H2("1.1 Title of the Case"));
add(P(`**“${TITLE}.”**`));
add(P("The case belongs to the problem category _“Adapting to a changing business environment: how did management modify its approach?”_ listed in the Phase 1 guidelines, and it also touches _“Increasing competition”_ and _“Employee (here, customer and candidate) resistance to a new technology”_."));

add(H2("1.2 Organization Profile"));
add(TABLE("Organization profile of HackerRank", 1, [2900, 6739], [
  ["Attribute", "Details"],
  ["Legal / former name", "HackerRank (formerly Interview Street, Inc.) [1]"],
  ["Founded", "Incorporated as HackerRank on 1 July 2012; roots in Interview Street, started by the same founders [1]"],
  ["Founders", "Vivek Ravisankar (CEO) and Harishankaran Karunanidhi, both alumni of NIT Tiruchirappalli [1]"],
  ["Headquarters", "Mountain View, California, USA [1]"],
  ["India presence", "Bengaluru, Karnataka: engineering, product, design, data science and research roles are advertised from Bengaluru [2]"],
  ["Industry", "HR technology: technical recruitment and developer skills assessment (B2B Software-as-a-Service)"],
  ["Core offerings", "Screen (online coding tests), Interview (live coding interviews), Engage, SkillUp (upskilling) and a free Developer Community [6][8]"],
  ["Scale (company-reported)", "“Over 3,000 customers” and “over 21 million” developers (June 2023) [3]; “over 2,500 companies” and 40% of developers worldwide (March 2025) [6]; over 3 million assessments per year [5]"],
  ["Funding (selected)", "Y Combinator (first Indian company accepted); US$7.5 million (2015, Recruit Holdings); US$30 million Series C (Feb 2018, led by JMI Equity) [1]"],
  ["Acquisition", "Mimir (December 2019), its first acquisition [1]"],
  ["Employees", "About 1,050 (third-party estimate, Built In) [2]"],
]));
add(P("_Note:_ customer counts differ between HackerRank’s 2023 press release and its 2025 blog. Both figures are company-reported, and we reproduce them as published rather than choosing one."));

add(H2("1.3 Background of the Organization"));
add(P("HackerRank began as **Interview Street**, a venture by two NIT Trichy graduates who first tried to sell mock-interview practice to students. They found students unwilling to pay, so they pivoted to selling coding challenges to companies [1]. Interview Street became the first Indian start-up accepted into the Y Combinator accelerator, and it was renamed HackerRank in 2012 [1]. The company now has its headquarters in Mountain View, California, with a large Bengaluru team that builds much of the product [1][2]."));
add(P("The business model is **two-sided**. Developers practise for free on the HackerRank community site, which builds a large pool of users familiar with the platform. Employers pay subscription fees to use the same platform for screening and interviewing candidates. HackerRank therefore sells **trust in a signal**: an employer pays because a score of, say, 85% is believed to mean the candidate personally solved 85% of the problem. Anything that weakens that belief threatens the core of the business."));
add(P("The company has grown through product development rather than diversification. It added live interviews, a question library, upskilling products and, since 2023, a set of AI-based features [6][7][8]."));

add(H2("1.4 Background of the Problem"));
add(P("On 30 November 2022, OpenAI released ChatGPT to the public [10], and on 14 March 2023 it released GPT-4 [11]. These tools could read a programming question in plain English and produce working code within seconds. For online coding assessments, which are mostly taken unsupervised at home, this created an immediate risk: a candidate could copy a question into an AI tool and paste the answer back."));
add(P("The industry’s standard defence had been **code-similarity checking**, using tools such as MOSS (Measure of Software Similarity), which flag submissions that closely match one another. AI-generated code is new each time, so similarity checks largely miss it. HackerRank stated this problem publicly: _“GPT-4 can not only pass AP exams and simpler coding challenges; it can also bypass MOSS code similarity”_ and _“If you’re relying on MOSS code similarity, you can’t. Not anymore.”_ [4]"));
add(P("Data from the following years shows the problem growing. In HackerRank’s 2025 Developer Skills Report, **76%** of respondents said AI makes it easier to “game” technical assessments, and **73%** said it is unfair to lose out to candidates who use AI to do so [5]. A competing platform, CodeSignal, reported that the rate of cheating and fraud attempts on its proctored assessments rose from **16% in 2024 to 35% in 2025**, and for entry-level assessments from 15% to 40% [9]. These figures come from a competitor’s platform, not HackerRank’s, but they indicate the direction of the industry (Figure 2.2)."));

add(H2("1.5 Problem Statement"));
add(BOX("Problem Statement", [
  "Generative AI tools made it easy for candidates to submit work that was not their own in unsupervised online coding assessments. HackerRank’s existing integrity controls, based on code similarity, could not reliably detect this. This threatened the credibility of HackerRank’s core product, the trust of its paying employer customers and fairness for honest candidates. Management had to decide how to protect assessment integrity while remaining relevant in a world where developers routinely use AI at work.",
], "EAF1F8", "1F3A5F"));

add(H2("1.6 Objectives of the Case Study"));
add(B([
  "To understand HackerRank’s business and why assessment integrity is central to its value proposition.",
  "To identify the causes of the AI-assisted cheating problem and analyse its impact on HackerRank and its stakeholders.",
  "To document the management approach HackerRank adopted between 2023 and 2026.",
  "To explain that approach using relevant Unit I and Unit II concepts.",
  "To evaluate how effective the approach has been, using the available evidence.",
  "To suggest alternative or improved solutions.",
]));

add(H2("1.7 Method of Data Collection / Investigation"));
add(P("**Research design.** This is a qualitative case study based on **secondary data**. Because of time constraints, the team did **not** carry out an on-site visit to HackerRank and did **not** interview HackerRank employees. All organizational information in this report comes from the published sources listed in the References, and every factual claim is cited. Where we illustrate a point with an imagined situation, it is clearly labelled **“Hypothetical illustration”**."));
add(TABLE("Sources of data used in the study", 1, [3000, 4139, 2500], [
  ["Source type", "Examples", "Used for"],
  ["Company press releases and blogs", "PR Newswire release (7 June 2023); HackerRank blog posts (2023, 2025) [3][4][6]", "Dates, features, management statements"],
  ["Product documentation", "April 2025 release notes; AI Add-on product page [7][8]", "Details of the management response"],
  ["Company research report", "2025 Developer Skills Report, n = 13,732, 102 countries [5]", "Survey evidence on AI use and cheating"],
  ["Industry data", "CodeSignal press release (Feb 2026) [9]; G2 competitor listing [16]", "Industry trend, competitive context"],
  ["Reference sources", "Wikipedia; Built In company profile [1][2]", "Company history and profile"],
  ["Course material and textbooks", "HS251TA Unit I and Unit II notes; Robbins & Coulter; Porter [12]–[15]", "Analytical frameworks"],
]));
add(P("**Analytical tools.** Cause-and-effect (fishbone) analysis, stakeholder impact analysis, SWOT analysis, Porter’s Five Forces, the open-systems model, a POSDCORB mapping and an evaluation scorecard."));
add(P("**Treatment of evidence.** Many figures, such as the 93% accuracy claim, are reported by HackerRank itself. We present them as **company-reported** and say where no independent verification was found. Where sources disagree, both figures are shown."));

add(H2("1.8 Scope and Limitations"));
add(B([
  "**Scope:** HackerRank’s response to AI-assisted cheating in technical assessments, from November 2022 to December 2026.",
  "**No primary data:** without a visit or interviews, we cannot report internal discussions, budgets or the internal organization chart. Statements about internal structure are inferences from public information and are labelled as such.",
  "**Company-reported data:** product effectiveness figures are mostly self-reported and have not been independently audited.",
  "**Fast-changing field:** product names and features change frequently, and the information is accurate as of the access dates given in the References.",
]));

// Chapter 2
add(H1(2, "Analysis of the Problem"));
add(H2("2.1 Nature of the Problem"));
add(P("The problem is not just a technical bug. It is a **strategic problem**, because it attacks the source of HackerRank’s competitive advantage: credible skill signals. It is also a **two-sided trust problem**:"));
add(B([
  "**Employers (paying customers)** need scores that are valid. If an AI tool can produce a high score, employers may hire unqualified candidates, blame the platform and stop paying for it.",
  "**Honest candidates (users)** need a fair contest. If cheating goes unpunished, honest candidates lose out, and 73% of surveyed developers already see this as unfair [5].",
]));
add(P("At the same time, a **dilemma** made the problem harder. Developers increasingly use AI on the job: 97% of the 2025 survey respondents use at least one AI assistant [5]. A test that bans AI completely may measure a skill that is no longer how work is actually done. Management therefore had to balance two goals that partly conflict: **integrity** (stop misuse) and **relevance** (reflect real AI-assisted work)."));
add(FIGURE("fig2_dsr_stats.png", 560, 261, "Selected findings of the HackerRank 2025 Developer Skills Report [5]", 2));

add(H2("2.2 Causes of the Problem"));
add(P("Figure 2.2 groups the causes into six categories. The causes in the top half are mainly **technological and design-related**; those in the bottom half are **human and market-related**. Items without a citation are the team’s own analytical inferences."));
add(FIGURE("fig4_fishbone.png", 600, 258, "Cause-and-effect (fishbone) analysis of declining trust in online assessments (student analysis)", 2));
add(B([
  "**Technology:** free, capable AI tools [10][11]; AI output evades similarity-based detection [4].",
  "**Assessment design:** classic algorithm-puzzle questions are exactly the kind of well-defined problem AI solves best. HackerRank’s own report recommends moving away from algorithm-heavy tests towards real-world projects [5].",
  "**Remote delivery:** most screening tests are taken at home without a supervisor, so a second device or a hidden window is hard to see.",
  "**Candidate behaviour:** 74% of developers report difficulty landing jobs [5], which raises the pressure to gain an advantage, and a perception that “everyone uses AI” normalises it.",
  "**Customer side:** many employers had no clear policy on whether AI use was allowed; HackerRank notes employers are still “determining when to allow the use of AI in their hiring process” [5].",
  "**Industry/market:** competitors also market integrity features, which raises customer expectations [9][16].",
]));
add(FIGURE("fig3_industry_cheating.png", 420, 228, "Industry indicator: cheating and fraud attempt rates on CodeSignal’s proctored assessments [9]", 2));

add(H2("2.3 Impact on the Organization"));
add(TABLE("Stakeholder impact analysis", 2, [2100, 4639, 2900], [
  ["Stakeholder", "Impact", "Basis"],
  ["Employer customers", "Risk of hiring candidates whose skills were overstated; extra cost of re-testing; doubts about whether the subscription is worth renewing", "Inferred from the business model; concern reflected in the CEO’s framing of “fairness” [3]"],
  ["Honest candidates", "Unfair competition; good candidates rejected because AI-assisted rivals score higher", "73% call it unfair [5]"],
  ["HackerRank (revenue and brand)", "Core product credibility at risk; brand associated with “easy to cheat”; possible customer churn to rivals", "Inferred; competitors market integrity [9][16]"],
  ["HackerRank (operations)", "New R&D priority: machine-learning integrity models, proctoring, AI features; existing question libraries lose value", "New products launched 2023–2025 [3][6][7]"],
  ["HackerRank employees", "Shift in skill needs towards machine-learning and AI research roles", "Bengaluru openings include deep-learning research roles [2]"],
]));

add(H2("2.4 A Hypothetical Illustration"));
add(BOX("HYPOTHETICAL ILLUSTRATION: not an observed event", [
  "Imagine a mid-sized Bengaluru IT services firm screening 2,000 freshers for 100 roles with a 90-minute online coding test. In 2021, about 15% of candidates score above 80%. In 2023, the same test is used again and 40% score above 80%, but the share of new hires who struggle in their first month also rises. The hiring manager cannot tell which high scores are genuine.",
  "This illustrates the problem from the customer’s side: the test still produces numbers, but the numbers no longer separate strong candidates from weak ones. The firm’s rational choices are to add costly in-person rounds, demand better integrity tools from the vendor, or switch vendors. Each of these is a threat to HackerRank. The figures in this box are invented for illustration only.",
]));

add(H2("2.5 SWOT Analysis of HackerRank (with respect to the problem)"));
add(TABLE("SWOT analysis", 2, [4819, 4820], [
  ["Strengths (internal)", "Weaknesses (internal)"],
  ["• Large data set (3M+ assessments per year) to train integrity models [5]\n• Large developer community and brand recognition [3][6]\n• Strong engineering base in Bengaluru [2]\n• Early mover: integrity system launched about 3 months after GPT-4 [4]",
   "• Library built around algorithm-style questions that AI solves easily [5]\n• Effectiveness claims are self-reported, not audited\n• Proctoring adds friction to the candidate experience\n• Unsupervised, remote format is hard to secure"],
  ["Opportunities (external)", "Threats (external)"],
  ["• Sell “AI-skills” assessment: measure how well candidates work with AI [6][8]\n• Employers need guidance on AI policies [5]\n• Data and research leadership (Developer Skills Report)\n• AI Interviewer can automate first-round screening [6]",
   "• Rapidly improving AI tools and second-device cheating\n• Competitors (CodeSignal, HackerEarth, Codility, Mercer Mettl) [16]\n• Employers returning to in-person interviews\n• Privacy regulation, e.g. India’s DPDP Act, 2023 [17]"],
], "2A9D8F"));

add(H2("2.6 Industry Analysis: Porter’s Five Forces"));
add(TABLE("Porter’s Five Forces applied to the developer-assessment industry after generative AI", 2, [2300, 1300, 6039], [
  ["Force", "Strength", "Explanation"],
  ["Threat of new entrants", "Medium–High", "AI makes it cheaper to build basic assessment and AI-interview tools, so new start-ups can enter."],
  ["Bargaining power of buyers", "High", "Enterprise customers can switch platforms, run assessments in-house, or return to in-person interviews if trust falls."],
  ["Bargaining power of suppliers", "Medium", "Platforms increasingly depend on a few providers of large AI models for AI features."],
  ["Threat of substitutes", "High", "In-person interviews, take-home projects, referrals and portfolio-based hiring can all replace online tests."],
  ["Industry rivalry", "High", "Rivals such as CodeSignal, HackerEarth and Codility compete on integrity and AI features [9][16]."],
]));
add(P("The analysis shows that generative AI **raised** the threat of substitutes and the power of buyers. This is why integrity became a strategic, not merely technical, priority for HackerRank."));

// Chapter 3
add(H1(3, "Management Approach Adopted by the Organization"));
add(H2("3.1 Overview: A Three-Stage Response"));
add(P("Public evidence shows that HackerRank did not respond with a single fix. It responded in three stages, each building on the previous one (Figures 3.1 and 3.2). We have labelled these stages **Detect, Deter and Redesign**; the labels are our own analytical framing, but every element under them is documented in the cited sources."));
add(FIGURE("fig1_timeline.png", 610, 235, "Timeline of the external disruption and HackerRank’s responses [3]–[8][10][11]", 3));
add(FIGURE("fig6_three_layers.png", 560, 202, "Three-stage integrity response (student framework based on [4]–[8])", 3));

add(H2("3.2 Stage 1, Detect: AI-Powered Plagiarism Detection (June 2023)"));
add(P("On **7 June 2023**, about three months after GPT-4’s release, HackerRank announced an **AI-powered plagiarism detection system** [3][4]. Its main features, as described by the company:"));
add(B([
  "It moves beyond code similarity and tracks **“dozens of signals across three categories”**: coding behaviour, attempt submission and question features [4]. In plain terms, it looks at _how_ an answer was produced (typing patterns, copy-paste events, switching away from the test window) rather than only _what_ was submitted [3].",
  "HackerRank claimed the system **“achieves an incredible 93% accuracy rate”** [4].",
  "The company stressed fairness: the model judges only coding behaviour and ignores characteristics such as gender, race, age or school [3].",
  "CEO Vivek Ravisankar described the launch as one that **“marks a significant milestone”** for the company [3].",
]));

add(H2("3.3 Stage 2, Deter: Proctor Mode and Secure Mode (2025)"));
add(P("At its **“AI Day”** on **13 March 2025**, HackerRank announced a new set of AI features, to be “rolled out gradually starting in April 2025” [6]. The April 2025 release notes state that updates would go live by 23 April [7] and included:"));
add(B([
  "**Proctor Mode** (limited availability): _“AI-powered integrity monitoring”_ for assessments, with real-time detection, **session replay** and **flagged-session reports** for recruiters [6][7].",
  "**External copy-paste prevention in Secure Mode**, which stops candidates from pasting text from outside the test [7].",
]));
add(P("Proctor Mode adds **deterrence**: when candidates know they are monitored, fewer try to cheat. Session replays also let a human recruiter review a flagged case, which lowers the cost of wrongly rejecting someone."));

add(H2("3.4 Stage 3, Redesign: Making AI Part of the Assessment (2025–26)"));
add(P("The most significant change in management thinking was the move from **“ban and catch AI”** to **“allow AI and measure how it is used”**:"));
add(B([
  "**AI Interviewer** (April 2025, limited availability) simulates a first-round technical interview and captures more than code correctness, such as thought process [6][7]. HackerRank reported “over 12,000 interviews” in its developer-practice version [6].",
  "**AI Add-on / AI-assisted IDE:** in take-home screening tests the AI works _“as a guarded assistant, providing syntax and debugging support while maintaining assessment integrity”_; in live interviews _“the IDE offers an unguarded AI environment that mirrors the real world”_, including an agentic mode [8].",
  "**New question types** that are harder for AI to solve alone, such as RAG (retrieval-augmented generation) questions, and **code-quality grading** [7].",
  "**Re-framing the skill itself:** HackerRank describes the future developer as an **“orchestrator of AI agents”** [6], and its 2025 report recommends replacing algorithm-heavy tests with real-world projects [5].",
]));

add(H2("3.5 Supporting Actions: Research, Reporting and Customer Education"));
add(P("HackerRank also used **research and communication** as management tools. Its 2025 Developer Skills Report surveyed 13,732 developers, managers, recruiters, executives and students across 102 countries [5]. Publishing these findings, such as the fact that 76% believe AI makes gaming assessments easier, helps HackerRank shape customer opinion, justify new products and position itself as an expert on the problem rather than a victim of it."));

// Chapter 4
add(H1(4, "Application of Relevant Management Concepts"));
add(P("Following the guideline that theory should not be forced into a case, this chapter applies only the Unit I and Unit II concepts that clearly explain HackerRank’s behaviour."));

add(H2("4.1 Contingency Approach (Unit I)"));
add(P("The contingency approach holds that there is **no single best way to manage**; the right action depends on situational variables such as environmental uncertainty and the routineness of the task [12]. HackerRank’s response is a clear example. It did **not** adopt a single, universal AI policy. Instead:"));
add(B([
  "In **unsupervised take-home tests**, where integrity risk is high, AI is _guarded_, monitoring is stronger, and copy-paste is blocked [7][8].",
  "In **live interviews**, where an interviewer is present, AI is _unguarded_, because the goal is to see how a candidate works in realistic conditions [8].",
]));
add(P("The same company, with the same goal of credible hiring signals, chose different methods for different situations. That is contingency thinking in practice."));

add(H2("4.2 Systems Approach (Unit I)"));
add(P("The systems approach views an organization as an **open system** that takes inputs from its environment, transforms them, produces outputs and receives feedback [12]. Figure 4.1 shows HackerRank in these terms. The case demonstrates two key systems ideas:"));
add(B([
  "**Environmental dependence:** a change entirely outside HackerRank’s control (the release of ChatGPT) disrupted its outputs. A closed-system view would have missed this.",
  "**Interdependence of sub-systems:** an integrity change affects other parts of the system. Stricter proctoring can improve integrity but hurt candidate experience, which affects the developer community that feeds HackerRank’s brand.",
]));
add(FIGURE("fig5_systems.png", 590, 247, "HackerRank as an open system in the context of AI-assisted cheating (student analysis)", 4));

add(H2("4.3 Management Functions: POSDCORB (Unit I)"));
add(TABLE("POSDCORB functions as seen in HackerRank’s response", 4, [1800, 5339, 2500], [
  ["Function", "Evidence from the case", "Source"],
  ["Planning", "Phased roadmap: detection (2023) → proctoring and AI Interviewer (2025) → AI-assisted assessment; gradual rollout plan announced in advance", "[3][6][7]"],
  ["Organizing", "Capabilities organised around product lines (Screen, Interview, Engage, SkillUp); integrity features shared across products", "[6][8]"],
  ["Staffing", "Recruitment of machine-learning, deep-learning research and data roles, including in Bengaluru", "[2]"],
  ["Directing", "CEO publicly sets direction and explains the change, e.g. framing the launch as a “significant milestone” for fairness", "[3]"],
  ["Coordinating", "Coordinated, multi-feature releases across products in a single release cycle (April 2025)", "[7]"],
  ["Reporting", "Externally: Developer Skills Report. To customers: flagged-session and integrity reports", "[5][6][7]"],
  ["Budgeting", "Not publicly disclosed. The scale of AI investment can only be inferred from the number of new AI products", "n/a"],
]));

add(H2("4.4 Planning and Goal Setting (Unit II)"));
add(P("The four types of plans in the Unit II notes all appear in the case. They form a **means–ends chain**, in which each lower-level plan is the means of achieving the goal above it:"));
add(TABLE("Types of plans identified in the case", 4, [2000, 4639, 3000], [
  ["Plan type", "Application at HackerRank", "Level"],
  ["Strategic", "Stay the trusted standard for developer hiring in an AI world; redefine the skill being tested as working with AI [5][6]", "Top management"],
  ["Tactical", "Launch plagiarism detection (2023); launch Proctor Mode and AI Interviewer (2025)", "Middle management / product heads"],
  ["Operational", "Release schedules (live by 23 April 2025), limited-availability pilots, new question types [7]", "First-line / team leads"],
  ["Contingency", "Limited-availability launches let the company observe results and adjust before a full rollout [7]", "All levels"],
]));
add(P("In goal-setting terms, “restore employer trust” is an **outcome goal** that HackerRank cannot fully control, while “ship Proctor Mode to customers by April 2025” is a **process goal** it can control. Combining both is consistent with the Unit II guidance on balancing outcome and process goals."));

add(H2("4.5 Strategic Management Process (Unit II)"));
add(P("Chandler (1962) defines strategy as setting long-term goals, adopting courses of action and allocating resources to achieve them [14]. HackerRank’s response follows the strategic management process closely:"));
add(B([
  "**Identify mission and current strategy:** to provide trusted skill signals for hiring.",
  "**SWOT analysis:** the threat (AI cheating) and the opportunity (AI-skills assessment) were both recognised early (Table 2.2).",
  "**Formulate strategy:** protect integrity in the short run; redesign the product in the long run.",
  "**Implement:** product launches in 2023 and 2025.",
  "**Evaluate:** survey research and limited-availability pilots provide feedback for the next cycle.",
]));

add(H2("4.6 Corporate and Competitive Strategy (Unit II)"));
add(P("**Corporate strategy:** HackerRank pursued a **growth strategy through concentration and product development**. It stayed in its core industry of developer hiring and added AI-based products, rather than diversifying into unrelated businesses or retrenching. Given the threat, it could have retrenched to supervised testing only. It instead chose growth."));
add(P("**Competitive strategy:** in Porter’s terms, HackerRank competes on **differentiation** rather than cost leadership [15]. After generative AI, the main differentiator became **credibility**, combined with being seen as an AI-ready platform. Integrity features and AI-skills assessment are therefore investments in differentiation."));

add(H2("4.7 Organizational Structure and Design (Unit II)"));
add(P("HackerRank’s internal organization chart is not public, so the points below are **inferences from public information**, made using the structural elements covered in class:"));
add(B([
  "**Departmentalization:** the company presents its offerings as distinct product lines (Screen, Interview, Engage, SkillUp) [6][8]. This suggests **product departmentalization**, which allows each line to respond quickly to its own customers.",
  "**Geographic dispersion:** headquarters in Mountain View with a large Bengaluru workforce [1][2], so teams coordinate across time zones.",
  "**Centralization and decentralization:** integrity features appear as a **shared, centrally provided capability** used by several products (e.g. Secure Mode and Proctor Mode) [7]. Centralising this avoids each product team building its own version.",
  "**Organic vs. mechanistic structure:** the speed of the 2023 response (about three months after GPT-4) and the use of limited-availability pilots are characteristic of an **organic** structure, with wide information flow and quick decisions, which suits a dynamic environment [13].",
]));

add(H2("4.8 Management Levels, Skills and Roles (Unit I)"));
add(P("**Katz’s managerial skills** [12]: top management needed **conceptual skills** to see that a technology change was a strategic threat to the whole business model, not just a support issue. Middle managers needed **human skills** to align product, sales and customer-success teams around new features. First-line managers and engineers needed **technical skills** to build machine-learning models and proctoring tools."));
add(P("**Mintzberg’s roles** [12]: the CEO acted as **spokesperson** (press release statements [3]), **entrepreneur** (launching new AI products) and **disturbance handler** (responding to an unexpected external shock)."));

add(H2("4.9 Behavioral Approach (Unit I)"));
add(P("The behavioral approach reminds managers that people’s perceptions and feelings matter. HackerRank’s emphasis on **fairness**, including judging only coding behaviour and not demographics [3], and its use of human review of flagged sessions [6], show awareness that both candidates and recruiters must **accept** the system. Proctoring also relies on a behavioral effect: people behave differently when they know they are observed, a theme that recalls the Hawthorne Studies discussed in Unit I [12]."));

// Chapter 5
add(H1(5, "Evaluation of the Solution"));
add(H2("5.1 Evaluation Scorecard"));
add(P("Because HackerRank does not publish independently audited results, the evaluation below uses explicit criteria and states the evidence behind each rating. The ratings are the team’s judgement."));
add(TABLE("Evaluation of HackerRank’s management approach", 5, [2200, 4339, 1500, 1600], [
  ["Criterion", "Evidence", "Rating", "Confidence"],
  ["Speed of response", "Detection system launched about 3 months after GPT-4 [4][11]", "Strong", "High"],
  ["Detection effectiveness", "93% accuracy claimed by the company [4]; no independent audit found", "Promising", "Low"],
  ["Fairness to candidates", "Demographics excluded [3]; human review via session replay [6]; no public appeal process found", "Partial", "Medium"],
  ["Candidate experience and privacy", "Webcam proctoring and monitoring add friction and collect personal data", "Concern", "Medium"],
  ["Strategic fit", "Redesign aligns tests with real AI-assisted work [5][8]", "Strong", "Medium"],
  ["Competitive position", "Rivals offer similar integrity features [9][16], so this is needed to compete but does not by itself set HackerRank apart", "Parity", "Medium"],
  ["Long-term sustainability", "Detection is an arms race as AI improves; redesign is more durable", "Mixed", "Medium"],
]));

add(H2("5.2 Strengths of the Approach"));
add(B([
  "**Speed and early recognition** of an existential threat, showing strong conceptual skills at the top.",
  "A **layered** response. Detection, deterrence and redesign together are more robust than any single measure.",
  "**Contingency-based design**: guarded AI where risk is high, unguarded AI where realism matters.",
  "A **strategic reframing** that turned a threat into an opportunity (AI-skills assessment), consistent with SWOT logic.",
]));
add(H2("5.3 Limitations of the Approach"));
add(B([
  "**Unverified effectiveness:** the key performance figure is self-reported, which makes it hard for customers to judge.",
  "**Risk of false positives:** any detector that flags behaviour can wrongly flag honest candidates, for example a candidate who copies from their own notes; the consequences for the candidate can be serious.",
  "**Privacy and trust:** monitoring raises data-protection questions, particularly under India’s Digital Personal Data Protection Act, 2023 [17].",
  "**Arms race:** detection must constantly catch up with new tools, such as second devices or AI agents.",
  "**Customer policy gap:** employers are still deciding when to allow AI [5]; tools alone cannot fix unclear customer policies.",
]));
add(H2("5.4 Overall Assessment"));
add(P("Using the Unit I distinction, Stage 1 and Stage 2 mainly improve **efficiency**: they make screening at scale workable again. Stage 3 improves **effectiveness**: it makes sure the test measures the right thing, namely how a developer actually works today. On balance, we judge the approach **effective in direction and timing, but only partly proven in outcome**. The redesign stage is the most durable part of the response."));

// Chapter 6
add(H1(6, "Alternative / Improved Solutions Suggested by Students"));
add(P("The following recommendations address the limitations identified in Chapter 5. Each is linked to a course concept and the management level that would own it."));
add(TABLE("Recommended improvements", 6, [3100, 2600, 1800, 2139], [
  ["Recommendation", "Concept basis", "Owner (level)", "Time frame"],
  ["1. Commission an **independent audit** of integrity models and publish false-positive rates", "Reporting (POSDCORB); trust as differentiation", "Top management", "6–12 months"],
  ["2. Create a transparent **candidate appeal process** for flagged sessions", "Behavioral approach; fairness", "Middle management (Trust & Safety)", "3–6 months"],
  ["3. Provide **AI-use policy templates** for employers by role and seniority", "Planning; contingency approach", "Middle management (Customer Success)", "3 months"],
  ["4. Score **AI-collaboration skills** (prompting, verifying, debugging AI output) as an explicit rubric", "Strategic planning; effectiveness", "Product leadership", "6–12 months"],
  ["5. **Test every new question against current AI models** before release, and rotate questions quickly", "Operational planning; standardization", "First-line (content teams)", "Ongoing"],
  ["6. **Privacy by design**: minimal data retention, clear consent, DPDP Act compliance", "Systems approach (environment); social responsibility", "Top management / Legal", "6 months"],
  ["7. Form a cross-functional **Assessment Integrity Council** (product, ML, legal, customer success)", "Organizational design; coordination; matrix structure", "Top and middle management", "3 months"],
  ["8. Prepare a **contingency plan** for next-generation threats (AI agents, smart glasses)", "Contingency planning", "Top management", "Annual review"],
]));
add(P("**Why these alternatives?** Recommendations 1 and 2 directly target the weakest points in the evaluation: unverified effectiveness and fairness. Recommendations 3 and 4 strengthen the redesign stage, which we judged the most durable. Recommendation 7 addresses coordination, since integrity touches every product, and a cross-functional council follows the coordinating function in POSDCORB and the matrix structure covered in Unit II."));

// Chapter 7
add(H1(7, "Key Learnings and Discussion"));
add(H2("7.1 Theory–Practice Connection"));
add(TABLE("Connecting classroom learning to the real-world case", 7, [2400, 3700, 3539], [
  ["What we learned in class", "Where we saw it in the case", "What it helped us understand"],
  ["Contingency approach", "Guarded AI in tests vs. unguarded AI in interviews", "Good managers match the method to the situation rather than applying one rule everywhere"],
  ["Systems approach", "ChatGPT’s release disrupted HackerRank’s product", "An organization cannot ignore its environment, so environmental scanning is a management duty"],
  ["Strategic management and SWOT", "A threat was reframed as an opportunity (AI-skills assessment)", "Strategy is not fixed; it is revised as the environment changes"],
  ["Planning types and means–ends chain", "Strategic aim → product launches → release dates", "How a vision becomes deadlines that teams can actually meet"],
  ["Efficiency vs. effectiveness", "Detection (efficiency) vs. redesign (effectiveness)", "Doing things right is not enough without doing the right things"],
  ["Katz’s skills and Mintzberg’s roles", "CEO as spokesperson and entrepreneur; engineers’ technical skills", "Different levels contribute different skills to one response"],
]));
add(H2("7.2 Discussion"));
add(P("**Technology changes the meaning of skill.** The deepest lesson of the case is that HackerRank had to ask _what skill is worth measuring_, not just how to stop cheating. When calculators became common, mathematics exams changed. Generative AI is having a similar effect on programming assessment."));
add(P("**Integrity is a business asset.** For a company that sells assessments, trust is the product. Integrity spending therefore protects revenue directly; it is not just an ethical cost."));
add(P("**Evidence matters.** In researching this case, we often found claims that were reported only by the company. We learned to separate verified facts from company claims and to state the limits of our own method openly, which made the analysis more credible."));

// Chapter 8
add(H1(8, "Conclusion"));
add(P("HackerRank faced a sudden, externally driven threat to the core of its business when generative AI made it easy to submit AI-written answers in online coding tests. Its management responded quickly and in stages. It first detected misuse with an AI-powered plagiarism system (June 2023). It then deterred misuse through AI-based proctoring and secure-mode controls (2025). Finally, it redesigned its assessments to measure how developers work _with_ AI rather than banning AI outright."));
add(P("Seen through POME concepts, the response is a strong example of the **contingency** and **systems** approaches, a structured **strategic management process**, and a **growth and differentiation** strategy. Its main weaknesses are a lack of independently verified effectiveness, potential unfairness to wrongly flagged candidates and privacy concerns. We recommend independent audits, a candidate appeal process, AI-use policy templates for employers, explicit scoring of AI-collaboration skills and privacy-by-design."));
add(P("**Future scope:** this study relied on secondary data. A follow-up study could add primary data, for example by interviewing recruiters at Bengaluru firms that use online assessments, or surveying students about their experience of proctored tests, to test whether these measures have actually restored trust."));

// References
const refs = [
  "Wikipedia, “HackerRank.” [Online]. Available: https://en.wikipedia.org/wiki/HackerRank (accessed Dec. 3, 2026).",
  "Built In, “HackerRank – Jobs and company profile.” [Online]. Available: https://builtin.com/company/hackerrank/jobs (accessed Dec. 3, 2026).",
  "HackerRank, “HackerRank launches groundbreaking AI-powered plagiarism detection system, setting a new standard for fairness in developer hiring,” PR Newswire, Mountain View, CA, Jun. 7, 2023. [Online]. Available: https://www.prnewswire.com/news-releases/hackerrank-launches-groundbreaking-ai-powered-plagiarism-detection-system-setting-a-new-standard-for-fairness-in-developer-hiring-301845182.html",
  "M. McDougall, “HackerRank launches AI-powered plagiarism detection,” HackerRank Blog, Jun. 7, 2023. [Online]. Available: https://www.hackerrank.com/blog/hackerrank-launches-ai-powered-plagiarism-detection/",
  "HackerRank, “2025 Developer Skills Report,” 2025. [Online]. Available: https://www.hackerrank.com/reports/developer-skills-report-2025",
  "M. McDougall, “HackerRank’s AI Day 2025 product launch recap,” HackerRank Blog, Mar. 13, 2025. [Online]. Available: https://www.hackerrank.com/blog/hackerranks-ai-day-2025-product-launch-recap/",
  "HackerRank Knowledge Base, “April 2025 release notes,” 2025. [Online]. Available: https://hackerrank-knowledge-base.help.usepylon.com/articles/5686123513-april-2025-release-notes",
  "HackerRank, “AI Add-on.” [Online]. Available: https://www.hackerrank.com/features/hiring/ai-add-on (accessed Dec. 3, 2026).",
  "CodeSignal, “CodeSignal detection systems identify and stop record-high cheating attempts as assessment fraud more than doubled in 2025,” press release, San Francisco, CA, Feb. 25, 2026. [Online]. Available: https://codesignal.com/newsroom/press-releases/",
  "OpenAI, “Introducing ChatGPT,” Nov. 30, 2022. [Online]. Available: https://openai.com/index/chatgpt/",
  "OpenAI, “GPT-4,” Mar. 14, 2023. [Online]. Available: https://openai.com/index/gpt-4-research/",
  "S. P. Robbins and M. Coulter, _Management_, Pearson Education; and HS251TA Unit I course notes, RV College of Engineering, 2026.",
  "S. P. Robbins and T. A. Judge, _Organizational Behavior_, Pearson Education (Ch. “Foundations of Organization Structure”); and HS251TA Unit II course notes on organizational structure and design, 2026.",
  "A. D. Chandler, _Strategy and Structure: Chapters in the History of the American Industrial Enterprise_. Cambridge, MA: MIT Press, 1962.",
  "M. E. Porter, _Competitive Strategy: Techniques for Analyzing Industries and Competitors_. New York: Free Press, 1980.",
  "G2, “HackerRank Developer Skills Platform – competitors and alternatives.” [Online]. Available: https://www.g2.com/products/hackerrank-developer-skills-platform/competitors/alternatives (accessed Dec. 3, 2026).",
  "Government of India, _The Digital Personal Data Protection Act, 2023_ (No. 22 of 2023), Ministry of Law and Justice, Aug. 11, 2023.",
];
const references = [
  new Paragraph({ children: [new PageBreak()] }),
  new Paragraph({ heading: HeadingLevel.HEADING_1, alignment: AlignmentType.CENTER, children: [new TextRun("References")] }),
  ...refs.map((r, i) => new Paragraph({ spacing: { after: 100, line: 300 }, indent: { left: 560, hanging: 560 },
    children: [new TextRun(`[${i + 1}]\t`), ...runs(r)] })),
];

// Appendix: supporting evidence index
const appendix = [
  new Paragraph({ children: [new PageBreak()] }),
  new Paragraph({ heading: HeadingLevel.HEADING_1, alignment: AlignmentType.CENTER, children: [new TextRun("Appendix: Supporting Evidence")] }),
  P("This appendix indexes the supporting evidence (figures and tables) presented in the report, as required by Section 15 of the report structure. Because the study is based on secondary research, no organizational photographs were taken. All charts were drawn by the team from the cited data."),
  ...TABLE("Index of supporting evidence", "A", [1500, 5139, 3000], [
    ["Item", "Description", "Data source"],
    ...figures.map((f) => [`Figure ${f.n}`, f.caption.replace(/\s*\[[^\]]*\]/g, ""), (f.caption.match(/\[[^\]]*\]/g) || ["Student analysis"]).join(" ")]),
  ]),
];

// Lists of figures and tables (built after body is assembled)
const listPage = [
  new Paragraph({ children: [new PageBreak()] }),
  new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 200 }, children: [new TextRun({ text: "List of Figures", bold: true, size: 32 })] }),
  ...figures.map((f) => new Paragraph({ spacing: { after: 80 }, children: [new TextRun({ text: `Figure ${f.n}  `, bold: true }), new TextRun(f.caption.replace(/\s*\[[^\]]*\]/g, ""))] })),
  new Paragraph({ spacing: { before: 400, after: 200 }, alignment: AlignmentType.CENTER, children: [new TextRun({ text: "List of Tables", bold: true, size: 32 })] }),
  ...tables.filter((t) => t.chap !== "A").map((t) => new Paragraph({ spacing: { after: 80 }, children: [new TextRun({ text: `Table ${t.n}  `, bold: true }), new TextRun(t.caption)] })),
];

// ---------- document ----------
const footer = (fmt) => new Footer({ children: [new Paragraph({ alignment: AlignmentType.CENTER,
  children: [new TextRun({ children: [PageNumber.CURRENT], size: 20 })] })] });
const page = { size: { width: 11906, height: 16838 }, margin: { top: 1134, bottom: 1134, left: 1275, right: 992 } };

const doc = new Document({
  creator: "POME EL Team", title: TITLE,
  features: { updateFields: true },
  styles: {
    default: { document: { run: { font: FONT, size: 24 } } },
    paragraphStyles: [
      { id: "Heading1", name: "Heading 1", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { font: FONT, size: 32, bold: true, color: "1F3A5F" }, paragraph: { spacing: { before: 120, after: 240 }, keepNext: true, outlineLevel: 0 } },
      { id: "Heading2", name: "Heading 2", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { font: FONT, size: 28, bold: true }, paragraph: { spacing: { before: 240, after: 120 }, keepNext: true, outlineLevel: 1 } },
      { id: "Heading3", name: "Heading 3", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { font: FONT, size: 24, bold: true }, paragraph: { spacing: { before: 180, after: 100 }, keepNext: true, outlineLevel: 2 } },
    ],
  },
  numbering: { config: [{ reference: "bullets", levels: [{ level: 0, format: LevelFormat.BULLET, text: "•", alignment: AlignmentType.LEFT,
    style: { paragraph: { indent: { left: 720, hanging: 360 } } } }] }] },
  sections: [
    { properties: { page }, children: cover },
    { properties: { page: { ...page, pageNumbers: { start: 1, formatType: NumberFormat.LOWER_ROMAN } } },
      footers: { default: footer() }, children: [...certificate, ...abstract, ...toc, ...buildToc(), ...listPage] },
    { properties: { page: { ...page, pageNumbers: { start: 1, formatType: NumberFormat.DECIMAL } } },
      footers: { default: footer() }, children: [...body.slice(1), ...references, ...appendix] },
  ],
});

const out = path.join(ROOT, "POME_EL_HackerRank_Case_Study.docx");
Packer.toBuffer(doc).then((buf) => { fs.writeFileSync(out, buf); console.log("wrote", out, figures.length, "figures", tables.length, "tables"); });
