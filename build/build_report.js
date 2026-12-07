// Builds the POME EL Phase 2 case-study report (RVCE template layout).
// Run: node build/build_report.js  -> POME_EL_HackerRank_Case_Study.docx
const fs = require("fs");
const path = require("path");
const {
  Document, Packer, Paragraph, TextRun, HeadingLevel, AlignmentType, ImageRun,
  Table, TableRow, TableCell, WidthType, ShadingType, BorderStyle, PageBreak,
  Footer, PageNumber, NumberFormat, LevelFormat, VerticalAlign, TabStopType, TableLayoutType,
} = require("docx");

const ROOT = path.join(__dirname, "..");
const FIG = (f) => fs.readFileSync(path.join(ROOT, "figures", f));
const FONT = "Times New Roman";
const CONTENT_W = 9639; // A4 width 11906 - left 1275 - right 992

// ---------- helpers ----------
function runs(text, base = {}) {
  // **bold**, _italic_ and [[placeholder]] inline markup
  const out = [];
  const re = /(\[\[[^\]]+\]\]|\*\*[^*]+\*\*|_[^_]+_)/g;
  let last = 0, m;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(new TextRun({ text: text.slice(last, m.index), ...base }));
    const t = m[0];
    if (t.startsWith("[[")) out.push(new TextRun({ text: `[${t.slice(2, -2)}]`, ...base, italics: true, shading: { type: ShadingType.CLEAR, fill: "FFE699", color: "auto" } }));
    else if (t.startsWith("**")) out.push(new TextRun({ text: t.slice(2, -2), bold: true, ...base }));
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
  new Paragraph({ heading: HeadingLevel.HEADING_1, alignment: AlignmentType.CENTER, pageBreakBefore: true,
    children: [new TextRun(`Chapter ${num}: ${title}`)] }),
]);
const H2 = (t) => (headings.push({ level: 2, text: t }), new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun(t)] }));
const H3 = (t) => new Paragraph({ heading: HeadingLevel.HEADING_3, children: [new TextRun(t)] });
const B = (items, ref = "bullets") => items.map((t) => new Paragraph({
  numbering: { reference: ref, level: 0 }, alignment: AlignmentType.JUSTIFIED,
  spacing: { line: 360, after: 60 }, children: runs(t),
}));

const figures = [], tables = [];
const stripCites = (t) => t.replace(/\s*\((?:[^()]*)\[[^()]*\)/g, "").replace(/\s*(\[[^\]]*\][,–\s]*)+/g, " ").trim();
const citesOf = (t) => (t.match(/\[[^\]]*\]/g) || ["Team analysis"]).join(" ");
function FIGURE(file, w, h, caption, chap) {
  const n = `${chap}.${figures.filter((f) => f.chap === chap).length + 1}`;
  figures.push({ chap, n, caption });
  return [
    new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 120 }, keepNext: true,
      children: [new ImageRun({ type: /\.jpe?g$/.test(file) ? "jpg" : "png", data: FIG(file), transformation: { width: w, height: h } })] }),
    new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 200 },
      children: [new TextRun({ text: `Figure ${n}: `, bold: true, size: 22 }), ...runs(caption, { size: 22 })] }),
  ];
}
const border = { style: BorderStyle.SINGLE, size: 2, color: "A9B4C2" };
const borders = { top: border, bottom: border, left: border, right: border };
const headBorders = { top: { style: BorderStyle.SINGLE, size: 2, color: "1F3A5F" }, bottom: { style: BorderStyle.SINGLE, size: 8, color: "1F3A5F" }, left: border, right: border };
function TABLE(caption, chap, widths, rows, opts = {}) {
  // opts: header (fill), align (per-column "left"|"center"), boldFirstCol, subheaderRows, bullets, totalRow, note
  if (typeof opts === "string") opts = { header: opts };
  const headerFill = opts.header || "1F3A5F";
  const n = `${chap}.${tables.filter((t) => t.chap === chap).length + 1}`;
  tables.push({ chap, n, caption });
  const total = widths.reduce((a, b) => a + b, 0);
  const sub = new Set(opts.subheaderRows || []);
  const AL = { left: AlignmentType.LEFT, center: AlignmentType.CENTER, right: AlignmentType.RIGHT };
  let band = 0;
  const trows = rows.map((r, i) => {
    const isHead = i === 0, isSub = sub.has(i), isTotal = opts.totalRow && i === rows.length - 1;
    if (!isHead && !isSub) band++;
    const fill = isHead ? headerFill : isSub ? "DCE4EE" : isTotal ? "E4EAF1" : (band % 2 === 0 ? "F3F6FA" : "FFFFFF");
    return new TableRow({
      tableHeader: isHead, cantSplit: true,
      children: r.map((cell, j) => {
        const span = isSub && r.length === 1 ? widths.length : undefined;
        const align = isHead || isSub ? AlignmentType.LEFT : AL[(opts.align || [])[j] || "left"];
        const base = isHead ? { bold: true, color: "FFFFFF", size: 20 }
          : { size: 20, bold: isSub || isTotal || (opts.boldFirstCol && j === 0) ? true : undefined, color: isSub ? "1F3A5F" : undefined };
        const lines = String(cell).split("\n");
        const asBullets = opts.bullets && !isHead && !isSub && lines.length > 1;
        return new TableCell({
          borders: isHead ? headBorders : borders, width: { size: span ? total : widths[j], type: WidthType.DXA }, ...(span ? { columnSpan: span } : {}),
          margins: { top: 70, bottom: 70, left: 110, right: 110 },
          verticalAlign: isHead ? VerticalAlign.CENTER : VerticalAlign.TOP,
          shading: { fill, type: ShadingType.CLEAR, color: "auto" },
          children: lines.map((line) => new Paragraph({
            alignment: isHead && (opts.align || [])[j] === "center" ? AlignmentType.CENTER : align,
            spacing: { before: 0, after: asBullets ? 40 : 0, line: 252 },
            ...(asBullets ? { numbering: { reference: "cellbullets", level: 0 } } : {}),
            children: runs(line, base),
          })),
        });
      }),
    });
  });
  const out = [
    new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 200, after: 100 }, keepNext: true, keepLines: true,
      children: [new TextRun({ text: `Table ${n}: `, bold: true, size: 22 }), ...runs(caption, { size: 22 })] }),
    new Table({ width: { size: total, type: WidthType.DXA }, columnWidths: widths, layout: TableLayoutType.FIXED, alignment: AlignmentType.CENTER, rows: trows }),
  ];
  if (opts.note) out.push(new Paragraph({ spacing: { before: 60 }, children: runs(opts.note, { size: 18, italics: true }) }));
  out.push(new Paragraph({ spacing: { before: 0, after: 0, line: 240, lineRule: "exact" }, children: [new TextRun({ text: "", size: 8 })] }));
  return out;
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
const TITLE = "Beyond Detection: HackerRank’s Response to AI-Assisted Misconduct in Technical Assessments and a Proposal for AI-Permitted Assessment";
const logo = () => new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 200, after: 200 },
  children: [new ImageRun({ type: "png", data: FIG("rvce_logo.png"), transformation: { width: 150, height: 150 } })] });

const PH = (t, o = {}) => new TextRun({ text: t, color: "7F7F7F", italics: true, ...o }); // placeholder text
const noBorder = { style: BorderStyle.NONE, size: 0, color: "FFFFFF" };
const noBorders = { top: noBorder, bottom: noBorder, left: noBorder, right: noBorder };
const coverBorder = { style: BorderStyle.SINGLE, size: 4, color: "000000" };
const STUDENTS = [["1RV24CI098", "Rishab Rajesh Nayak"], ["1RV24CI073", "Naga Venkata Akhilesh Chandaluri"], ["1RV24CI139", "Vikas Y K"], ["1RV24CI133", "Tarun R A"]];
const studentTable = new Table({
  width: { size: 7000, type: WidthType.DXA }, columnWidths: [2600, 4400], alignment: AlignmentType.CENTER,
  rows: [["USN", "Name"], ...STUDENTS].map((r, i) => new TableRow({
    height: { value: 440, rule: "atLeast" },
    children: r.map((c, j) => new TableCell({ borders: { top: coverBorder, bottom: coverBorder, left: coverBorder, right: coverBorder },
      width: { size: [2600, 4400][j], type: WidthType.DXA }, verticalAlign: VerticalAlign.CENTER,
      children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: c, bold: i === 0, size: i === 0 ? 24 : 22 })] })] })),
  })),
});

const cover = [
  C("RV COLLEGE OF ENGINEERING®", 36, true, 160),
  C("DEPARTMENT OF COMPUTER SCIENCE AND ENGINEERING", 26, true, 0),
  C("(ARTIFICIAL INTELLIGENCE AND MACHINE LEARNING)", 24, true, 0),
  logo(),
  C("V Semester", 26, true, 80),
  C("Experiential Learning – Phase 2", 26, true, 80),
  C("HS251TA – PRINCIPLES OF MANAGEMENT AND ECONOMICS", 26, true, 80),
  C("Component I: Organizational Case Study", 24, false, 360),
  C(TITLE, 30, true, 400),
  studentTable,
  new Paragraph({ spacing: { before: 400, after: 60 }, alignment: AlignmentType.CENTER, children: [new TextRun({ text: "Mentor/s", bold: true, size: 26 })] }),
  C("Dr. Meghasree V", 24, false, 0),
  C("Research Associate, Department of Industrial Engineering and Management", 22, false, 500),
  C("2026–2027", 26, true, 0),
];

const sigCell = (lines) => new TableCell({ borders: noBorders, width: { size: CONTENT_W / 2, type: WidthType.DXA },
  children: lines.map((l, k) => new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 40 },
    children: [new TextRun({ text: l, bold: k === 0 })] })) });
const certificate = [
  logo(),
  C("CERTIFICATE", 32, true, 300),
  new Paragraph({ alignment: AlignmentType.JUSTIFIED, spacing: { line: 360, after: 200 }, children: [
    new TextRun("This is to certify that the work titled "), new TextRun({ text: `“${TITLE}”`, bold: true }),
    new TextRun(" carried out by "),
    ...STUDENTS.flatMap(([u, n], k) => [new TextRun({ text: `${n} (${u})`, bold: true }), new TextRun(k < 2 ? ", " : k === 2 ? " and " : "")]),
    new TextRun(" in partial fulfilment of the requirements of the "), new TextRun({ text: "Experiential Learning", bold: true }),
    new TextRun(" course ("), new TextRun({ text: "HS251TA", bold: true }),
    new TextRun(") introduced in the curriculum during the "), new TextRun({ text: "2026–2027", bold: true }),
    new TextRun(" has been completed successfully. It is further certified that all necessary corrections and suggestions indicated during internal assessments have been duly incorporated into the final report. The project work has been evaluated and approved as it meets the academic standards and experiential learning objectives of "),
    new TextRun({ text: "Principles of Management and Economics", bold: true }), new TextRun(" as prescribed by the institution."),
  ] }),
  new Paragraph({ spacing: { before: 1300 }, children: [] }),
  new Table({ width: { size: CONTENT_W, type: WidthType.DXA }, columnWidths: [CONTENT_W / 2, CONTENT_W / 2], borders: { top: noBorder, bottom: noBorder, left: noBorder, right: noBorder, insideHorizontal: noBorder, insideVertical: noBorder },
    rows: [new TableRow({ children: [
      sigCell(["Signature of Mentor/s"]),
      sigCell(["Signature of Head of Department"]),
    ] })] }),
];

const toc = [
  new Paragraph({ children: [new PageBreak()] }),
  new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 200 }, children: [new TextRun({ text: "Table of Contents", bold: true, size: 32 })] }),
];
function buildToc() {
  const f = path.join(__dirname, "toc_pages.json");
  const pages = fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, "utf8")) : {};
  const all = [...headings, { level: 1, text: "References" }, { level: 1, text: "Appendix A: Supporting Evidence" }, { level: 1, text: "Appendix B: Photographs from the Organizational Visit" }];
  fs.writeFileSync(path.join(__dirname, "headings.json"), JSON.stringify(all.map((h) => h.text), null, 1));
  return all.map((h) => new Paragraph({
    tabStops: [{ type: TabStopType.RIGHT, position: CONTENT_W, leader: "dot" }],
    indent: { left: h.level === 1 ? 0 : 400 }, spacing: { before: h.level === 1 ? 60 : 0, after: 0, line: 240 },
    children: [new TextRun({ text: h.text, bold: h.level === 1, size: h.level === 1 ? 22 : 20 }),
      new TextRun({ text: `\t${pages[h.text] ?? ""}`, bold: h.level === 1, size: h.level === 1 ? 22 : 20 })],
  }));
}

// ---------- body ----------
const body = [];
const add = (...xs) => xs.flat().forEach((x) => body.push(x));

const { abstract, refs, cite } = require("./report_content.js")({ P, B, H1, H2, H3, TABLE, FIGURE, BOX, add, TITLE, PageBreak, Paragraph, TextRun, HeadingLevel, AlignmentType, runs });
const references = [
  new Paragraph({ children: [new PageBreak()] }),
  new Paragraph({ heading: HeadingLevel.HEADING_1, alignment: AlignmentType.CENTER, children: [new TextRun("References")] }),
  ...refs.map((r, i) => new Paragraph({ spacing: { after: 100, line: 300 }, indent: { left: 560, hanging: 560 },
    children: [new TextRun(`[${i + 1}]\t`), ...runs(r)] })),
];

// Appendix: supporting evidence index
const appendix = [
  new Paragraph({ children: [new PageBreak()] }),
  new Paragraph({ heading: HeadingLevel.HEADING_1, alignment: AlignmentType.CENTER, children: [new TextRun("Appendix A: Supporting Evidence")] }),
  P("The guidelines ask for relevant supporting evidence. Table A.1 reproduces short verbatim extracts from the sources behind the key findings, grouped by type of source, so that key statements can be checked. Company documents show what HackerRank offers and claims; they are not independent proof of effectiveness. The data source of every figure is given in its caption."),
  ...TABLE("Key verbatim extracts from sources, grouped by source type", "A", [1900, 5539, 900, 1300], [
    ["Topic", "Extract (verbatim)", "Source", "Used in"],
    ["A. Company profile (company and accelerator statements)"],
    ["Founders", "“computer science graduates Vivek and Hari worked at Amazon and IBM (respectively)”", cite("about"), "§1.2"],
    ["B. HackerRank product documentation (company-reported)"],
    ["Detection precision", "“Human oversight remains crucial, as the ML model currently has an overall precision of 85%, meaning flagged sessions are correct 85% of the time.”", cite("kbplag"), "§3.2, §5.2.2"],
    ["Guarded mode", "Guarded assistance “does not generate complete solutions.”", cite("kbaat"), "§3.3"],
    ["Unguarded mode", "“Allows candidates to interact freely with the AI.”", cite("kbaat"), "§3.3"],
    ["AI transcript", "“enabled by default for all AI-Assisted Tests”", cite("kbaat"), "§3.3"],
    ["AI Fluency scope", "“AI Fluency is available only when Advanced Evaluation and Proctor Mode are enabled for the test.”", cite("kbflu"), "§3.3, §5.2.3"],
    ["AI Fluency data", "“AI Fluency evaluation now uses IDE activity instead of only AI chat interactions.”", cite("rn2607"), "§3.3"],
    ["Device detection", "Object detection “identifies and flags mobile phones and tablets in the candidate’s webcam feed”", cite("rn2604"), "§2.2, §3.2"],
    ["C. HackerRank blogs and survey (company-reported)"],
    ["Similarity checks", "“GPT-4 can not only pass AP exams and simpler coding challenges; it can also bypass MOSS code similarity”", cite("blog2023"), "§1.4"],
    ["Survey scope", "“We also surveyed 13,732 developers, engineering managers, recruiters, executives, and students across 102 countries.”", cite("dsr"), "§2.1"],
    ["Strategic direction", "“stop measuring whether a candidate can work without AI, and start measuring whether they can work well with it”", cite("blog2607"), "§3.3"],
    ["D. Government of India (official Gazette)"],
    ["Publication date", "Gazette of India: Extraordinary, No. 760, “NEW DELHI, THURSDAY, NOVEMBER 13, 2025”; notification G.S.R. 846(E)", cite("gazette"), "§5.2.4"],
    ["Commencement, Rule 1(2)–(4)", "(2) “Rules 1, 2 and 17 to 21 shall come into force on the date of their publication in the Official Gazette.”\n(3) “Rule 4 shall come into force one year after the date of publication of this Gazette.”\n(4) “Rules 3, 5 to 16, 22 and 23 shall come into force eighteen months after the date of publication of this Gazette.”", cite("gazette"), "§5.2.4"],
  ], { align: ["left", "left", "center", "center"], boldFirstCol: true, subheaderRows: [1, 3, 11, 15],
       note: "Extracts were checked against each source on 3–4 December 2026. Product pages change; wording may differ after that date." }).slice(0, -1),
];

// Appendix B: visit photographs in a 2-column grid (images and captions in borderless cells)
const PHOTOS = [
  ["v3_reception.jpg", "Reception area of HackerRank’s Indiranagar office"],
  ["v6_workspace.jpg", "Open-plan workspace with shared desks and an enclosed call booth"],
  ["v2_orchestrate_banner.jpg", "Team members at the office"],
  ["v4_event_desk.jpg", "Interaction at a desk in the office (photograph carries HackerRank’s watermark)"],
  ["v7_participants.jpg", "Developers working at shared desks"],
  ["v5_participant.jpg", "A workstation in use at the office"],
];
const photoCell = ([file, cap], k) => {
  const { width, height } = require(path.join(ROOT, "figures", "visit", "sizes.json"))[file];
  const maxW = 290, maxH = 215, sc = Math.min(maxW / width, maxH / height);
  return new TableCell({ borders: noBorders, width: { size: CONTENT_W / 2, type: WidthType.DXA }, margins: { top: 80, bottom: 80, left: 80, right: 80 },
    children: [
      new Paragraph({ alignment: AlignmentType.CENTER, children: [new ImageRun({ type: "jpg", data: FIG("visit/" + file), transformation: { width: Math.round(width * sc), height: Math.round(height * sc) } })] }),
      new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 60, after: 120 }, children: [new TextRun({ text: `Figure B.${k + 1}: `, bold: true, size: 20 }), new TextRun({ text: cap, size: 20 })] }),
    ] });
};
const appendixB = [
  new Paragraph({ children: [new PageBreak()] }),
  new Paragraph({ heading: HeadingLevel.HEADING_1, alignment: AlignmentType.CENTER, children: [new TextRun("Appendix B: Photographs from the Organizational Visit")] }),
  P("These photographs were taken at HackerRank’s office in Indiranagar, Bengaluru, on 24 October 2026, during our visit (Section 1.8). They support the visit observations in Table 1.4. Figure B.4 bears HackerRank’s watermark. Captions describe the scene only and do not identify individuals."),
  new Table({ width: { size: CONTENT_W, type: WidthType.DXA }, columnWidths: [CONTENT_W / 2, CONTENT_W / 2], alignment: AlignmentType.CENTER,
    borders: { top: noBorder, bottom: noBorder, left: noBorder, right: noBorder, insideHorizontal: noBorder, insideVertical: noBorder },
    rows: [0, 2, 4].map((i) => new TableRow({ cantSplit: true, children: [photoCell(PHOTOS[i], i), photoCell(PHOTOS[i + 1], i + 1)] })) }),
];

// Lists of figures and tables (built after body is assembled)
const listPage = [
  new Paragraph({ children: [new PageBreak()] }),
  new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 200 }, children: [new TextRun({ text: "List of Figures", bold: true, size: 32 })] }),
  ...figures.map((f) => new Paragraph({ spacing: { after: 80 }, children: [new TextRun({ text: `Figure ${f.n}  `, bold: true }), new TextRun(stripCites(f.caption))] })),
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
    style: { paragraph: { indent: { left: 720, hanging: 360 } } } }] },
    { reference: "cellbullets", levels: [{ level: 0, format: LevelFormat.BULLET, text: "•", alignment: AlignmentType.LEFT,
      style: { paragraph: { indent: { left: 220, hanging: 200 } } } }] }] },
  sections: [
    { properties: { page: { ...page, borders: { pageBorders: { display: "allPages", offsetFrom: "page" },
      pageBorderTop: { style: BorderStyle.DOUBLE, size: 12, color: "000000", space: 24 }, pageBorderBottom: { style: BorderStyle.DOUBLE, size: 12, color: "000000", space: 24 },
      pageBorderLeft: { style: BorderStyle.DOUBLE, size: 12, color: "000000", space: 24 }, pageBorderRight: { style: BorderStyle.DOUBLE, size: 12, color: "000000", space: 24 } } } }, children: cover },
    { properties: { page: { ...page, pageNumbers: { start: 1, formatType: NumberFormat.LOWER_ROMAN } } },
      footers: { default: footer() }, children: [...certificate, ...abstract, ...toc, ...buildToc()] },
    { properties: { page: { ...page, pageNumbers: { start: 1, formatType: NumberFormat.DECIMAL } } },
      footers: { default: footer() }, children: [...body, ...references, ...appendix, ...appendixB] },
  ],
});

const out = path.join(ROOT, "POME_EL_HackerRank_Case_Study.docx");
Packer.toBuffer(doc).then((buf) => { fs.writeFileSync(out, buf); console.log("wrote", out, figures.length, "figures", tables.length, "tables"); });
