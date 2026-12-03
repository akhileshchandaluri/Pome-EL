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
      children: [new ImageRun({ type: "png", data: FIG(file), transformation: { width: w, height: h } })] }),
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
        const align = isHead || isSub ? AlignmentType.LEFT : AL[(opts.align || [])[j] || "left"];
        const base = isHead ? { bold: true, color: "FFFFFF", size: 20 }
          : { size: 20, bold: isSub || isTotal || (opts.boldFirstCol && j === 0) ? true : undefined, color: isSub ? "1F3A5F" : undefined };
        const lines = String(cell).split("\n");
        const asBullets = opts.bullets && !isHead && !isSub && lines.length > 1;
        return new TableCell({
          borders: isHead ? headBorders : borders, width: { size: widths[j], type: WidthType.DXA },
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
  new Paragraph({ heading: HeadingLevel.HEADING_1, alignment: AlignmentType.CENTER, children: [new TextRun("Appendix: Supporting Evidence")] }),
  P("Table A.1 reproduces short verbatim extracts from the primary documents behind the key findings, so that the wording can be checked against each source. Table A.2 lists the figures and the sources each draws on."),
  ...TABLE("Key verbatim extracts from primary sources", "A", [2300, 4839, 1300, 1200], [
    ["Topic", "Extract (verbatim)", "Source", "Used in"],
    ["Similarity checks", "“GPT-4 can not only pass AP exams and simpler coding challenges; it can also bypass MOSS code similarity”", cite("blog2023"), "§1.4"],
    ["Detection precision", "“the ML model currently has an overall precision of 85%, meaning flagged sessions are correct 85% of the time”", cite("kbplag"), "§3.2, §5.3.2"],
    ["Guarded mode", "Guarded assistance “does not generate complete solutions.”", cite("kbaat"), "§3.3"],
    ["Unguarded mode", "“Allows candidates to interact freely with the AI.”", cite("kbaat"), "§3.3"],
    ["AI transcript", "“enabled by default for all AI-Assisted Tests”", cite("kbaat"), "§3.3"],
    ["AI Fluency scope", "“AI Fluency is available only when Advanced Evaluation and Proctor Mode are enabled for the test.”", cite("kbflu"), "§3.3, §5.3.3"],
    ["AI Fluency data", "“AI Fluency evaluation now uses IDE activity instead of only AI chat interactions.”", cite("rn2607"), "§3.3"],
    ["Device detection", "Object detection “identifies and flags mobile phones and tablets in the candidate’s webcam feed”", cite("rn2604"), "§2.2, §3.2"],
    ["Strategic direction", "“stop measuring whether a candidate can work without AI, and start measuring whether they can work well with it”", cite("blog2607"), "§3.3"],
    ["DPDP phasing", "“The Rules introduce an eighteen-month period for phased compliance.”", cite("pib"), "§5.3.4"],
  ], { align: ["left", "left", "center", "center"], boldFirstCol: true }),
  ...TABLE("Figures prepared for the report and their data sources", "A", [1500, 5139, 3000], [
    ["Item", "Description", "Data source"],
    ...figures.map((f) => [`Figure ${f.n}`, stripCites(f.caption), citesOf(f.caption)]),
  ], { boldFirstCol: true }),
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
    { properties: { page }, children: cover },
    { properties: { page: { ...page, pageNumbers: { start: 1, formatType: NumberFormat.LOWER_ROMAN } } },
      footers: { default: footer() }, children: [...certificate, ...abstract, ...toc, ...buildToc(), ...listPage] },
    { properties: { page: { ...page, pageNumbers: { start: 1, formatType: NumberFormat.DECIMAL } } },
      footers: { default: footer() }, children: [...body, ...references, ...appendix] },
  ],
});

const out = path.join(ROOT, "POME_EL_HackerRank_Case_Study.docx");
Packer.toBuffer(doc).then((buf) => { fs.writeFileSync(out, buf); console.log("wrote", out, figures.length, "figures", tables.length, "tables"); });
