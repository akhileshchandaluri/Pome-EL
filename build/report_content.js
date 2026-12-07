// Report text: abstract, chapters and references. Loaded by build_report.js.
// Citations use keys; numbers are assigned in order of first appearance (IEEE style).
module.exports = function content(h) {
  const { P, B, H1, H2, H3, TABLE, FIGURE, BOX, add, TITLE, PageBreak, Paragraph, TextRun, HeadingLevel, AlignmentType } = h;

  // ---------------- reference list (IEEE) ----------------
  const R = {
    about: "HackerRank, “About us.” [Online]. Available: https://www.hackerrank.com/about-us (accessed Dec. 3, 2026).",
    yc: "Y Combinator, “HackerRank: Change the world to value skills over pedigree,” YC company directory. [Online]. Available: https://www.ycombinator.com/companies/hackerrank (accessed Dec. 3, 2026).",
    pr2023: "HackerRank, “HackerRank launches groundbreaking AI-powered plagiarism detection system, setting a new standard for fairness in developer hiring,” press release, PR Newswire, Mountain View, CA, Jun. 7, 2023. [Online]. Available: https://www.prnewswire.com/news-releases/hackerrank-launches-groundbreaking-ai-powered-plagiarism-detection-system-setting-a-new-standard-for-fairness-in-developer-hiring-301845182.html",
    tc2018: "TechCrunch, “HackerRank raises $30M to match developers with jobs,” Feb. 13, 2018. [Online]. Available: https://techcrunch.com/2018/02/13/hackerrank-raises-30m-to-match-developers-with-jobs/",
    tc2019: "TechCrunch, “HackerRank acquires Mimir, an online platform for computer science courses,” Dec. 17, 2019. [Online]. Available: https://techcrunch.com/2019/12/17/hackerrank-acquires-mimir-an-online-platform-for-computer-science-courses/",
    aiday: "M. McDougall, “HackerRank’s AI Day 2025 product launch recap,” HackerRank Blog, Mar. 13, 2025. [Online]. Available: https://www.hackerrank.com/blog/hackerranks-ai-day-2025-product-launch-recap/",
    tc2610: "J. Singh, “HackerRank’s AI interviewer offers a glimpse into what job interviews could become,” TechCrunch, Oct. 5, 2026. [Online]. Available: https://techcrunch.com/2026/10/05/hackerranks-ai-interviewer-offers-a-glimpse-into-what-job-interviews-could-become/",
    chatgpt: "OpenAI, “Introducing ChatGPT,” Nov. 30, 2022. [Online]. Available: https://openai.com/index/chatgpt/",
    gpt4: "OpenAI, “GPT-4,” Mar. 14, 2023. [Online]. Available: https://openai.com/index/gpt-4-research/",
    blog2023: "M. McDougall, “HackerRank launches AI-powered plagiarism detection,” HackerRank Blog, Jun. 7, 2023. [Online]. Available: https://www.hackerrank.com/blog/hackerrank-launches-ai-powered-plagiarism-detection/",
    cnbc: "J. Elias, “Meet the 21-year-old helping coders use AI to cheat in Google and other tech job interviews,” CNBC (republished by NBC New York), Mar. 9, 2025. [Online]. Available: https://www.nbcnewyork.com/news/business/money-report/meet-the-21-year-old-helping-coders-use-ai-to-cheat-in-google-and-other-tech-job-interviews/6178911/",
    eweek: "L. Ticong, “Cheating-as-a-Service: How one student is hacking tech hiring with AI,” eWeek, Mar. 12, 2025. [Online]. Available: https://www.eweek.com/news/tech-hiring-interviews-ai-hacks/",
    codesignal: "CodeSignal, “CodeSignal detection systems identify and stop record-high cheating attempts as assessment fraud more than doubled in 2025,” press release, San Francisco, CA, Feb. 25, 2026. [Online]. Available: https://codesignal.com/newsroom/press-releases/codesignal-detection-systems-identify-and-stop-record-high-cheating-attempts-as-assessment-fraud-more-than-doubled-in-2025/",
    dsr: "HackerRank, “2025 Developer Skills Report,” 2025. [Online]. Available: https://www.hackerrank.com/reports/developer-skills-report-2025",
    standards: "American Educational Research Association, American Psychological Association and National Council on Measurement in Education, _Standards for Educational and Psychological Testing_. Washington, DC: AERA, 2014.",
    rn2504: "HackerRank Knowledge Base, “April 2025 release notes.” [Online]. Available: https://hackerrank-knowledge-base.help.usepylon.com/articles/5686123513-april-2025-release-notes (accessed Dec. 3, 2026).",
    rn2601: "HackerRank Knowledge Base, “January 2026 release notes.” [Online]. Available: https://hackerrank-knowledge-base.help.usepylon.com/articles/2321596225-january-2026-release-notes (accessed Dec. 3, 2026).",
    rn2604: "HackerRank Knowledge Base, “April 2026 release notes.” [Online]. Available: https://hackerrank-knowledge-base.help.usepylon.com/articles/4368819843-april-2026-release-notes (accessed Dec. 3, 2026).",
    rn2607: "HackerRank Knowledge Base, “July 2026 release notes.” [Online]. Available: https://hackerrank-knowledge-base.help.usepylon.com/articles/8142080826-july-2026-release-notes (accessed Dec. 3, 2026).",
    kbplag: "HackerRank Knowledge Base, “AI plagiarism detection.” [Online]. Available: https://hackerrank-knowledge-base.help.usepylon.com/articles/7287334157-ai-plagiarism-detection (accessed Dec. 3, 2026).",
    plagblog: "HackerRank, “How plagiarism detection works at HackerRank,” HackerRank Blog, Mar. 16, 2023. [Online]. Available: https://www.hackerrank.com/blog/how-plagiarism-detection-works-at-hackerrank/",
    addon: "HackerRank, “AI Add-on.” [Online]. Available: https://www.hackerrank.com/features/hiring/ai-add-on (accessed Dec. 3, 2026).",
    kbaat: "HackerRank Knowledge Base, “AI-Assisted Tests.” [Online]. Available: https://hackerrank-knowledge-base.help.usepylon.com/articles/1152916770-ai-assisted-tests (accessed Dec. 3, 2026).",
    kbflu: "HackerRank Knowledge Base, “AI Fluency Evaluation.” [Online]. Available: https://hackerrank-knowledge-base.help.usepylon.com/articles/1773201418 (accessed Dec. 3, 2026).",
    blog2607: "D. Bechtel, “How HackerRank is rebuilding developer hiring for the agentic era,” HackerRank Blog, Jul. 29, 2026. [Online]. Available: https://www.hackerrank.com/blog/how-hackerrank-is-rebuilding-developer-hiring-for-the-agentic-era/",
    dpdpact: "Government of India, _The Digital Personal Data Protection Act, 2023_ (Act No. 22 of 2023), Ministry of Law and Justice, Aug. 11, 2023.",
    pib: "Press Information Bureau, Government of India, “DPDP Rules, 2025 notified: A citizen-centric framework for privacy protection and responsible data use,” backgrounder, Nov. 17, 2025. [Online]. Available: https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/nov/doc20251117695301.pdf",
    gazette: "Ministry of Electronics and Information Technology, “Digital Personal Data Protection Rules, 2025,” Notification G.S.R. 846(E), _Gazette of India: Extraordinary_, Part II, Sec. 3(i), Nov. 13, 2025. [Online]. Available: https://www.meity.gov.in/static/uploads/2025/11/53450e6e5dc0bfa85ebd78686cadad39.pdf",
    robbins: "S. P. Robbins and M. Coulter, _Management_. Pearson Education. (Concepts as adapted in the HS251TA Unit I course notes.)",
    notes: "RV College of Engineering, “HS251TA Principles of Management and Economics: Unit I and Unit II course notes,” Bengaluru, n.d.",
    chandler: "A. D. Chandler, _Strategy and Structure: Chapters in the History of the American Industrial Enterprise_. Cambridge, MA: MIT Press, 1962.",
    porter: "M. E. Porter, _Competitive Strategy: Techniques for Analyzing Industries and Competitors_. New York: Free Press, 1980.",
    gnw2025: "HackerRank, “HackerRank transforms tech hiring and upskilling with latest product updates,” press release, GlobeNewswire, Cupertino, CA, Mar. 18, 2025. [Online]. Available: https://manilatimes.net/2025/03/18/tmt-newswire/globenewswire/hackerrank-transforms-tech-hiring-and-upskilling-with-latest-product-updates/2075120",
    team: "HackerRank, “Our team.” [Online]. Available: https://www.hackerrank.com/about-us/our-team (accessed Dec. 7, 2026).",
    g2: "G2, “HackerRank – competitors and alternatives.” [Online]. Available: https://www.g2.com/products/hackerrank-developer-skills-platform/competitors/alternatives (accessed Dec. 3, 2026).",
    messick: "S. Messick, “Validity of psychological assessment: Validation of inferences from persons’ responses and performances as scientific inquiry into score meaning,” _American Psychologist_, vol. 50, no. 9, pp. 741–749, 1995.",
    schmidt: "F. L. Schmidt and J. E. Hunter, “The validity and utility of selection methods in personnel psychology: Practical and theoretical implications of 85 years of research findings,” _Psychological Bulletin_, vol. 124, no. 2, pp. 262–274, 1998.",
  };
  const order = [];
  const c = (...keys) => keys.map((k) => {
    if (!R[k]) throw new Error("unknown reference key " + k);
    if (!order.includes(k)) order.push(k);
    return `[${order.indexOf(k) + 1}]`;
  }).join("");

  // ---------------- abstract ----------------
  const abstract = [
    new Paragraph({ children: [new PageBreak()] }),
    new Paragraph({ heading: HeadingLevel.HEADING_1, alignment: AlignmentType.CENTER, children: [new TextRun("Abstract")] }),
    P("HackerRank sells online coding assessments that employers use to screen and interview software developers. The value of those scores depends on validity (whether they reflect the skills the job requires), reliability (whether they are consistent) and relevance (whether they measure how developers now work). The release of capable generative AI tools in 2022–23 put pressure on all three: a candidate could obtain working code from an AI tool during an unsupervised test, and the code-similarity checks the industry relied on were not designed to catch it."),
    P("This study combines first-hand investigation with secondary research. On 24 October 2026 our team visited HackerRank’s office in Indiranagar, Bengaluru, observed the workplace and met the company’s co-founder and Chief Technology Officer. HackerRank’s response from 2023 to 2026 is traced from published sources. Two tracks run in parallel. The first strengthens integrity controls: behavioural AI plagiarism detection (2023), AI-based proctoring (2025), and webcam object detection, screen-mirroring checks and gaze detection (2026). The second accepts AI as part of the job: employer-configurable AI assistants in tests and interviews, AI interaction transcripts, an AI Fluency grade, and an AI interviewer released generally in October 2026. Using Unit I and Unit II concepts of the HS251TA course, including the contingency and systems approaches, POSDCORB, planning, the strategic management process, industry analysis and competitive strategy, the study finds that the response has been timely and increasingly aligned with real work. It also finds that the integrity model still leans on widening monitoring and that little independent evidence on score validity or detection error rates is public."),
    P("The report proposes an **AI-Permitted Assessment Model (APAM)**: a way of running screening tests in which candidates may use AI as they would at work, while the test is designed so that the score reflects their own judgement. APAM builds on features HackerRank already offers and adds five components: role-based AI-permitted defaults, pre-release testing of questions against current AI models, seeded-defect review tasks, an explain-and-extend link between the screening test and the interview, and a governance layer of published validity data and candidate appeals. A risk-triggered approach to monitoring underpins the model. Its benefits are treated as hypotheses, and a pilot design with measurable indicators is set out to test them."),
    P("**Keywords:** HackerRank, generative AI, assessment integrity, AI-assisted assessment, test validity, contingency approach, strategic management"),
  ];

  // ================= Chapter 1 =================
  add(H1(1, "Introduction"));
  add(H2("1.1 Title of the Case"));
  add(P(`**“${TITLE}.”**`));
  add(P("The case falls under the problem categories _“Adapting to a changing business environment: how did management modify its approach?”_ and _“Increasing competition: how did the organization respond to competitive pressure?”_ in the Experiential Learning guidelines."));

  add(H2("1.2 Organization Profile"));
  add(TABLE("Organization profile of HackerRank", 1, [2600, 7039], [
    ["Attribute", "Details"],
    ["Origin", `Began in July 2009 as InterviewStreet, founded by two computer-science graduates working in Bangalore; the HackerRank product was introduced in September 2012 ${c("about")}`],
    ["Founders", `Vivek Ravisankar (Co-founder and CEO) and Harishankaran Karunanidhi (Co-founder and CTO) ${c("team")}`],
    ["Accelerator", `Y Combinator, Summer 2011 batch ${c("yc")}`],
    ["Headquarters", `California, USA (no address on the About page). Press releases datelined Mountain View (2023) ${c("pr2023")} and Cupertino (2025) ${c("gnw2025")}; YC lists San Francisco ${c("yc")}`],
    ["India presence", `Bangalore office, where the company started; a London office opened in 2015 ${c("about")}. Our team visited the office in Indiranagar, Bengaluru, on 24 October 2026 (Section 1.8)`],
    ["Industry", "HR technology: developer-skills assessment and technical hiring, sold as business-to-business software (SaaS)"],
    ["Main offerings", `Screen and Interview ${c("rn2607")}; Engage and SkillUp ${c("aiday")}; a free developer community ${c("about")}; Chakra AI interviewer (October 2026) ${c("tc2610")}`],
    ["Mission (stated)", `“To change the world to value skills over pedigree” ${c("about")}`],
    ["Scale (company-reported)", `2,500 customers and 26M+ developers ${c("about")}; “over 3,000 customers” and “over 21 million” developers in June 2023 ${c("pr2023")}. Figures are reproduced as published`],
    ["Funding and acquisition", `US$30M Series C led by JMI Equity, February 2018 ${c("tc2018")}; acquired Mimir, December 2019 ${c("tc2019")}`],
  ], { boldFirstCol: true }));
  
  add(H2("1.3 Background of the Organization"));
  add(P(`HackerRank grew out of InterviewStreet, the first product of a company its founders started in Bangalore in 2009. The company joined Y Combinator in 2011 and introduced the HackerRank product in September 2012 ${c("about", "yc")}. The company describes its purpose as helping employers judge developers on demonstrated skill rather than on credentials ${c("about")}.`));
  add(P("The business is two-sided. Developers use the community site free of charge to practise and build profiles, and employers pay to use the same platform for screening and interviews. What employers are buying, in practical terms, is confidence that an assessment result says something useful about a candidate. That makes assessment integrity a commercial issue as well as a technical one."));
  add(P(`Growth has come mainly through product development within this core market, including the 2019 acquisition of the education platform Mimir ${c("tc2019")} and, since 2023, the AI-related features described in Chapter 3.`));

  add(H2("1.4 Background of the Problem"));
  add(P(`OpenAI released ChatGPT on 30 November 2022 and GPT-4 on 14 March 2023 ${c("chatgpt", "gpt4")}. Both could turn a plain-English programming question into working code in seconds. Screening tests on platforms such as HackerRank are usually taken unsupervised, so the opportunity for misuse was obvious: paste the question into an AI tool, then paste the answer back.`));
  add(P(`The established safeguard had been code-similarity checking with tools such as MOSS (Measure of Software Similarity), which compares submissions with one another. Because AI produces a fresh solution each time, similarity checks are poorly suited to detecting it. HackerRank said as much in June 2023: _“GPT-4 can not only pass AP exams and simpler coding challenges; it can also bypass MOSS code similarity”_ ${c("blog2023")}.`));
  add(P(`The issue has continued to evolve since then. In March 2025, CNBC reported on _Interview Coder_, a tool marketed to give candidates hidden, real-time AI help during remote technical interviews, and reported moves back towards in-person interviews, including at Deloitte in the UK ${c("cnbc", "eweek")}. CodeSignal, a competing platform, reported that fraud attempts on its own proctored assessments rose from 16% in 2024 to 35% in 2025 ${c("codesignal")}. HackerRank’s 2025 survey found that 76% of its respondents believed AI makes it easier to “game” technical assessments ${c("dsr")}. The sources measure different things, but together they indicate that the problem remained active in 2025–26.`));

  add(H2("1.5 Problem Statement"));
  add(BOX("Problem Statement", [
    "Since 2023, HackerRank has responded to AI-assisted misconduct in online technical assessments by adding successive integrity controls and, in parallel, by offering employers ways to permit and evaluate AI use. Public evidence suggests that misconduct methods continue to change, that monitoring has widened with each release cycle, and that little independent evidence exists on how valid AI-era assessment scores are or how often integrity flags are wrong. The management problem is how HackerRank can provide employers with valid, reliable and fair skill signals, while AI is a normal part of software work, without depending on an ever-expanding set of monitoring controls.",
  ], "EAF1F8", "1F3A5F"));

  add(H2("1.6 Objectives of the Case Study"));
  add(B([
    "To describe HackerRank’s business and explain why assessment integrity matters to its value proposition.",
    "To observe the organization first-hand through a visit to its Bengaluru office.",
    "To analyse the causes of AI-assisted misconduct in online assessments and why the problem has persisted.",
    "To document, from public sources, the management response HackerRank adopted between 2023 and 2026.",
    "To interpret that response using relevant Unit I and Unit II management concepts.",
    "To evaluate the response against explicit criteria.",
    "To propose and plan an improvement, the AI-Permitted Assessment Model, that builds on existing capabilities.",
  ]));

  add(H2("1.7 Method of Data Collection / Investigation"));
  add(P("This is a qualitative case study that combines **first-hand investigation** with **secondary research**. The first-hand component was a visit by all four members of our team to HackerRank’s office in Indiranagar, Bengaluru, on 24 October 2026, lasting about one to one and a half hours (Section 1.8). It allowed direct observation of the workplace and a meeting with the company’s co-founder and Chief Technology Officer. The secondary component covers HackerRank’s own publications (press releases, blog posts, knowledge-base articles and release notes), its 2025 Developer Skills Report, independent news reporting, a competitor’s published data, Indian legislation, and academic and textbook sources for the analytical frameworks (Table 1.2). Company publications are treated as statements of what HackerRank offers or claims, not as independent proof of effectiveness, and our interpretations are marked as such. The analytical tools are a fishbone analysis, stakeholder impact analysis, an open-systems model, POSDCORB, SWOT, Porter’s Five Forces and a criteria-based scorecard."));
  add(TABLE("Evidence base and how each source type is used", 1, [2500, 3839, 3300], [
    ["Source type", "Examples", "Used for (and caution)"],
    ["Organizational visit", "Indiranagar office, 24 October 2026; photographs (Figure 1.1, Appendix B)", "Direct observation and context; labelled separately from published sources"],
    ["Company publications", `Release notes and help articles ${c("rn2504", "rn2601", "rn2604", "rn2607", "kbaat", "kbflu", "kbplag")}; press release and blogs ${c("pr2023", "blog2023", "aiday", "blog2607")}`, "Features, dates and stated strategy; company claims, not measured outcomes"],
    ["Company survey", `2025 Developer Skills Report ${c("dsr")}`, "Respondent views; company-run, not a random sample"],
    ["Independent reporting", `CNBC, eWeek, TechCrunch ${c("cnbc", "eweek", "tc2610")}`, "External view of the problem and of new products"],
    ["Competitor data", `CodeSignal press release ${c("codesignal")}`, "Industry indicator; covers that company’s platform only"],
    ["Law and government", `DPDP Act 2023; PIB note on DPDP Rules 2025 ${c("dpdpact", "pib")}`, "Privacy obligations relevant to monitoring"],
    ["Academic and course sources", `Testing standards; selection research; management texts ${c("standards", "robbins", "notes", "chandler", "porter")}`, "Evaluation criteria and analytical frameworks"],
  ]));
  
  add(H2("1.8 Organizational Visit and First-Hand Observations"));
  add(P("On 24 October 2026 all four members of our team visited HackerRank’s office in Indiranagar, Bengaluru. Table 1.3 summarises the visit and Figure 1.1 shows our team at the office; further photographs are in Appendix B."));
  add(TABLE("Organizational visit details", 1, [2900, 6739], [
    ["Item", "Details"],
    ["Date of visit", "24 October 2026"],
    ["Venue", "HackerRank office, Indiranagar, Bengaluru"],
    ["Format", "In-person organizational visit: observation of the office and workplace, and a meeting with company representatives"],
    ["Duration", "About 1 to 1.5 hours"],
    ["Team members present", "Rishab Rajesh Nayak, Naga Venkata Akhilesh Chandaluri, Vikas Y K and Tarun R A"],
    ["Company representatives met", `Mr Harishankaran Karunanidhi, Co-founder and Chief Technology Officer ${c("team")}; Ms Sanskruti Joshi, HackerRank marketing and community engagement team`],
    ["Evidence", "Photographs taken during the visit (Figure 1.1; Figures B.1–B.6)"],
  ], { boldFirstCol: true }));
  add(FIGURE("visit/v1_group_leaderboard.jpg", 400, 300, "Our team with others at HackerRank’s Indiranagar office, 24 October 2026 (our photograph)", 1));
  add(P("Three labels keep the evidence apart. A **visit observation** is something our team saw, supported by our photographs. **Company representative** marks information a HackerRank representative shared with us; it is reported only with permission and is not treated as company policy unless it is also published. Numbered citations [n] mark published sources. Table 1.4 lists the visit observations and where each is used."));
  add(TABLE("Visit observations and their use in the analysis", 1, [4300, 1500, 2339, 1500], [
    ["Visit observation", "Evidence", "Related published source", "Used in"],
    ["HackerRank-branded reception and office spaces", "Figure B.1", `Company profile ${c("about")}`, "§1.2"],
    ["Open-plan workspace with shared desks, external monitors and an enclosed call booth", "Figures B.2, B.5", "—", "§4.3"],
    ["Developers working on laptops and shared workstations at the office", "Figures 1.1, B.5, B.6", `Developer community ${c("about")}`, "§4.2"],
    ["Meeting with the Co-founder and CTO and a member of the marketing and community team", "Table 1.3", `Leadership page ${c("team")}`, "§1.2, §7.2"],
  ], { boldFirstCol: false, align: ["left", "center", "left", "center"] }));
  add(P("**Company representative:** [[Main points shared by Mr Karunanidhi and Ms Joshi, with their permission; or delete this line]]"));

  add(H2("1.9 Scope and Limitations"));
  add(B([
    "**Scope:** HackerRank’s response to AI-assisted misconduct, November 2022 to December 2026, and an improvement.",
    "**No internal data:** budgets, internal metrics, decision processes and the organization chart are not public, and none is reported from the visit. The report describes public actions and does not attribute them to particular managers or levels.",
    "**One short visit:** about 1 to 1.5 hours at one office. It shows the workplace, not internal processes, and may not represent the company as a whole.",
    "**Self-reported data and fast-changing products:** detection figures come from the company and are unaudited; feature descriptions are accurate as of December 2026.",
  ]));

  // ================= Chapter 2 =================
  add(H1(2, "Analysis of the Problem"));
  add(H2("2.1 Nature of the Problem"));
  add(P("The problem is strategic as well as technical, because it concerns the credibility of the product HackerRank sells. It also affects two groups whose interests partly conflict:"));
  add(B([
    "**Employers (paying customers)** want scores they can rely on when deciding whom to interview or hire.",
    `**Candidates (users)** want a fair contest. In the 2025 survey, 73% of respondents said it is unfair to lose out to candidates who use AI to game assessments ${c("dsr")}.`,
  ]));
  add(P(`A further tension complicates the picture. The same survey reports that 97% of respondents use at least one AI assistant ${c("dsr")}. A test that bans AI therefore measures something different from everyday work, while a test that allows AI without changing its tasks may measure very little. Seen this way, the question is less about how to stop AI use and more about what a coding assessment ought to measure now that AI is widely used.`));
  add(P(`These survey figures describe the 13,732 respondents to a HackerRank-run survey across 102 countries, which included developers, engineering managers, recruiters, executives and students ${c("dsr")}. The respondents were not randomly selected, so the percentages indicate attitudes among the platform’s audience rather than among all developers.`));
  add(FIGURE("fig2_dsr_stats.png", 520, 243, `Selected findings of the HackerRank 2025 Developer Skills Report (company survey, n = 13,732) ${c("dsr")}`, 2));

  add(H2("2.2 Why the Problem Persists"));
  add(P("Three kinds of evidence suggest that the problem was still active in 2025–26. Each has limits, which are noted alongside it."));
  add(B([
    `**Misconduct tools have been commercialised.** Independent reporting in 2025 described stealth AI assistants marketed specifically for remote interviews ${c("cnbc", "eweek")}. This shows that such tools exist and are promoted. It does not show how widely they are used.`,
    `**A competitor reports rising fraud attempts.** CodeSignal reports attempts on its proctored assessments rising from 16% to 35% between 2024 and 2025, and from 15% to 40% for entry-level assessments ${c("codesignal")}. The data cover one platform, use that company’s definitions, and come from a firm that sells detection.`,
    `**HackerRank keeps extending its controls.** The 2026 releases added webcam detection of phones and tablets, detection of typed-and-deleted messages that _“may indicate communication with others”_, a screen-mirroring check and, in limited availability, gaze detection ${c("rn2604", "rn2607")}. New controls are consistent with an evolving threat, but they do not by themselves prove that earlier controls were being bypassed. Vendors also add features in response to customer demand and competition.`,
  ]));

  add(H2("2.3 Causes of the Problem"));
  add(P("Figure 2.2 groups the likely causes into six categories. Items supported by a source are cited in the text below; the remaining items are our own analytical inferences."));
  add(FIGURE("fig4_fishbone.png", 590, 254, "Cause-and-effect analysis of pressure on the credibility of online assessment scores (team analysis)", 2));
  add(B([
    `**Technology:** capable AI tools are freely available ${c("chatgpt", "gpt4")}, and their output is not caught reliably by similarity checks ${c("blog2023")}.`,
    `**Assessment design:** short, well-specified algorithm problems are the kind of task AI handles well. HackerRank’s own report recommends moving towards real-world, project-style assessment ${c("dsr")}.`,
    "**Remote delivery:** screening tests are usually taken at home, where a second device or screen is difficult to observe.",
    `**Candidate pressure:** 74% of survey respondents reported difficulty finding a job ${c("dsr")}, which may raise the temptation to seek an advantage.`,
    `**Employer policy:** employers are still “determining when to allow the use of AI in their hiring process” ${c("dsr")}, so the rules candidates face vary between tests.`,
    `**Market:** rivals compete on integrity and AI features ${c("codesignal", "g2")}, which shapes what customers expect.`,
  ]));

  add(H2("2.4 Impact on the Organization and its Stakeholders"));
  add(P("Table 2.1 separates three things that are easily blurred: impacts documented in a source, risks that could follow but are not documented for HackerRank, and our own interpretation."));
  add(TABLE("Stakeholder impacts: documented evidence and potential risks", 2, [2000, 3900, 3739], [
    ["Stakeholder", "Documented evidence", "Potential risk (team assessment)"],
    ["Employers", `Google’s CEO suggested some in-person interviews; Deloitte UK reinstated them for graduates ${c("cnbc")}`, "Extra hiring rounds and cost if online scores are trusted less"],
    ["Candidates", `73% see AI-based gaming as unfair ${c("dsr")}; flags require human review ${c("kbplag")}`, "Wider monitoring, more personal data collected, possible incorrect flags"],
    ["HackerRank: product and revenue", `Rivals market integrity and AI features ${c("codesignal", "g2")}`, "Weaker differentiation if integrity features become standard"],
    ["HackerRank: operations", `New integrity features in successive release cycles ${c("rn2504", "rn2604", "rn2607")}`, "Ongoing development, review and support effort; cost not public"],
  ]));
  add(P("**Interpretation.** No source reports a loss of customers or revenue at HackerRank as a result of AI-assisted misconduct, and the report does not claim one. The impact is better described as sustained pressure on the credibility of assessment results, to which the company has had to keep responding."));

  // ================= Chapter 3 =================
  add(H1(3, "Management Approach Adopted by the Organization"));
  add(H2("3.1 Chronology of Public Actions"));
  add(P(`Figure 3.1 sets HackerRank’s publicly documented actions against developments in its environment, from the release of ChatGPT and GPT-4 ${c("chatgpt", "gpt4")} to the general release of the Chakra AI interviewer in October 2026 ${c("tc2610")}. It records what the company announced or released; it does not claim knowledge of how or by whom the decisions were made.`));
  add(P("**Interpretation.** The actions fall into two tracks that run in parallel rather than in sequence (Figure 3.1): an **integrity track** that detects and deters misconduct, and an **AI-permitted track** that lets employers allow AI and assess how it is used. The labels are our framing. The items under them come from the cited documents."));
  add(FIGURE("fig1_timeline.png", 620, 236, `Two-track timeline of HackerRank’s documented actions, 2022–2026 ${c("chatgpt", "gpt4", "pr2023", "cnbc", "rn2504", "rn2601", "rn2604", "rn2607", "tc2610")}`, 3));

  add(H2("3.2 The Integrity Track"));
  add(P(`**Behavioural plagiarism detection (June 2023).** HackerRank replaced reliance on similarity checking with a model that tracks _“dozens of signals across three categories”_: coding behaviour, attempt submission and question features ${c("blog2023")}. At launch the company described a _“93% accuracy rate”_ ${c("blog2023")} and said the model ignores characteristics such as gender, race and age ${c("pr2023")}. Its current knowledge-base article gives a different, company-reported measure: _“an overall precision of 85%, meaning flagged sessions are correct 85% of the time”_. It applies to coding questions only, candidates must consent, and _“human oversight remains crucial”_ ${c("kbplag")}. HackerRank also advises employers not to auto-reject candidates on the basis of a flag ${c("plagblog")}.`));
  add(P(`**Proctoring (2025).** The April 2025 release introduced Proctor Mode in limited availability, described as _“AI-powered integrity monitoring”_ with a post-test integrity report and session replay. Secure Mode also began blocking candidates from pasting external text ${c("rn2504")}.`));
  add(P(`**Device and behaviour monitoring (2026).** The April 2026 release added webcam object detection that _“identifies and flags mobile phones and tablets”_, conversation detection, a screen-mirroring check and webcam pre-checks ${c("rn2604")}. In July 2026, gaze detection was released in limited availability as a medium-severity signal ${c("rn2607")}.`));

  add(H2("3.3 The AI-Permitted Track"));
  add(P("It is sometimes assumed that AI is restricted in screening tests and allowed only in live interviews. HackerRank’s current documentation shows a broader picture. The capabilities below are offered today, mostly as part of HackerRank’s AI Add-on, and each employer decides how to configure them."));
  add(B([
    `**AI-Assisted Tests.** An employer enables AI assistance at company level and then chooses, for each test section, _No AI assistant_, _Guarded AI assistant_ (the default, which helps with syntax, navigation and concepts but _“does not generate complete solutions”_) or _Unguarded AI assistant_, which _“allows candidates to interact freely with the AI”_. Agent Mode, inline completions and model switching are available only in unguarded mode ${c("kbaat")}. The April 2026 release notes list unguarded AI for coding, front-end, back-end, full-stack, data science and code-repository questions ${c("rn2604")}.`,
    `**AI interaction transcript.** The candidate’s conversation with the assistant appears in the Detailed Report and is _“enabled by default for all AI-Assisted Tests”_ ${c("kbaat")}.`,
    `**AI Fluency Evaluation.** Introduced in January 2026 ${c("rn2601")}, it grades how candidates work with AI (A, B, C or NA) on three dimensions: context quality, critical thinking and collaboration. It applies only to Projects questions and requires Advanced Evaluation and Proctor Mode to be enabled ${c("kbflu")}. Since July 2026 it uses IDE activity as well as chat, and candidates with too little data receive no grade ${c("rn2607")}.`,
    `**Project-based and repository questions.** Supported types include front-end, back-end, full-stack and code-repository tasks ${c("kbaat")}, and HackerRank describes “Plan-Build-Review” repository assessments ${c("blog2607")}.`,
    `**AI interviewer.** The AI Interviewer was released in limited availability in April 2025 ${c("rn2504")}. Its successor, Chakra, became generally available in October 2026 after a beta of more than 500,000 interviews. Hiring decisions remain with humans ${c("tc2610")}.`,
  ]));
  add(P(`HackerRank’s stated direction has shifted accordingly. A July 2026 company post argues that employers should _“stop measuring whether a candidate can work without AI, and start measuring whether they can work well with it”_ ${c("blog2607")}. Table 3.1 summarises the status of each capability, because the difference between what is offered, what is in limited release and what is only proposed matters for the evaluation in Chapter 5.`));
  add(TABLE("Status of HackerRank’s AI-related assessment capabilities (December 2026)", 3, [3100, 3339, 2000, 1200], [
    ["Capability", "Main feature", "Status", "Source"],
    ["AI-Assisted Tests", "No AI / guarded / unguarded, per section", "Offered (AI Add-on)", c("kbaat")],
    ["AI Assistant Transcript", "Full chat log in Detailed Report", "Offered, on by default", c("kbaat")],
    ["AI Fluency Evaluation", "A/B/C/NA grade for Projects questions", "Offered (needs Proctor Mode)", c("kbflu")],
    ["AI plagiarism detection", "Behavioural flags, coding questions", "Offered", c("kbplag")],
    ["Gaze detection", "Medium-severity integrity signal", "Limited availability", c("rn2607")],
    ["Chakra AI interviewer", "AI-led technical interview", "Generally available (Oct 2026)", c("tc2610")],
  ], { align: ["left", "left", "left", "center"] }));

  add(H2("3.4 Research and Communication"));
  add(P(`HackerRank also uses research and public communication. The 2025 Developer Skills Report ${c("dsr")} and the 2026 blog posts ${c("blog2607")} present the company’s reading of the problem to customers and candidates, and they frame the products it releases. This is normal practice for a technology vendor. It also means that much of the publicly available evidence on the problem comes from the company itself, which is a limitation this report takes into account.`));

  // ================= Chapter 4 =================
  add(H1(4, "Application of Relevant Management Concepts"));
  add(P(`This chapter applies only those Unit I and Unit II concepts that help explain the case ${c("robbins", "notes")}. For each concept it gives the principle, the documented HackerRank action it relates to, why it applies, a critical evaluation, and its limitations. Because HackerRank’s internal decision-making is not public, the analysis interprets observable actions. It does not describe internal intentions.`));

  add(H2("4.1 Contingency Approach (Unit I)"));
  add(P(`**Principle.** There is no single best way to manage; the appropriate action depends on situational variables ${c("robbins")}. **Documented action.** HackerRank lets each employer decide, section by section, whether AI is absent, guarded or unguarded ${c("kbaat")}, and integrity features are toggled per test ${c("kbplag")}.`));
  add(P("**Why it applies and evaluation.** This is close to a textbook contingency design: the right level of AI access depends on the role, the stage of hiring and the employer’s policy. The weakness is that the choice is pushed to employers who, according to the company’s own survey, are still working out their AI policies. **Limitations.** Configurability can produce inconsistent candidate experiences across employers. An alternative is to offer evidence-based default settings by role, which APAM proposes."));

  add(H2("4.2 Systems Approach (Unit I)"));
  add(P(`**Principle.** An organization is an open system that takes inputs from its environment, transforms them into outputs and adjusts through feedback ${c("robbins")}. **Documented action.** An external change, generative AI, affected HackerRank’s main output (credible results), and the company responded by changing several sub-systems: detection models, proctoring, question types and reports ${c("rn2504", "rn2604", "kbflu")}. Its inputs include the developer community, which uses the platform free of charge ${c("about")}; during our visit we saw developers working at the office itself (visit observation, Section 1.8).`));
  add(FIGURE("fig5_systems.png", 500, 209, "HackerRank viewed as an open system in the context of AI-assisted misconduct (team analysis)", 4));
  add(P("**Why it applies and evaluation.** The systems view highlights interdependence. Stronger monitoring in the integrity sub-system increases the data collected from candidates and the review work for recruiters, which may affect candidate experience and the developer community the business relies on. **Limitations.** Without internal data, the model cannot show how strong these interactions are."));

  add(H2("4.3 Management Functions: POSDCORB (Unit I)"));
  add(P(`**Principle.** Gulick’s POSDCORB lists seven management functions ${c("notes")}. Table 4.1 maps each to documented evidence, with our assessment.`));
  add(TABLE("POSDCORB functions observed in HackerRank’s public actions", 4, [1600, 4339, 3700], [
    ["Function", "Documented evidence", "Team assessment"],
    ["Planning", `Features announced in advance and rolled out in stages ${c("aiday", "rn2504")}`, "Visible forward planning; long-term goals not published"],
    ["Organizing", `Capabilities grouped into product lines and an AI Add-on ${c("addon", "kbaat")}; open-plan, shared-desk office (visit observation)`, "Clear packaging; a layout suited to collaboration; formal structure unknown"],
    ["Directing", `CEO and company blogs frame the change publicly ${c("pr2023", "tc2610", "blog2607")}`, "Consistent external message"],
    ["Coordinating", `Same AI modes offered in Screen and Interview ${c("rn2607")}`, "Growing consistency across products"],
    ["Reporting", `Integrity flags, AI transcript and AI Fluency in reports ${c("kbaat", "kbflu")}`, "Strong reporting to customers; little external audit data"],
    ["Staffing; Budgeting", "Not publicly documented", "Cannot be assessed from public sources"],
  ], { boldFirstCol: true }));
  add(P("**Evaluation and limitations.** As a checklist, POSDCORB shows how much of the response cannot be seen from outside. It also ignores the environment, which is why the systems and contingency views are used alongside it."));

  add(H2("4.4 Planning and Decision-Making (Unit II)"));
  add(P(`**Principle.** Plans range from strategic to operational and form a means–ends chain, and decisions can be programmed (routine) or non-programmed (novel) ${c("notes")}. **Documented action.** Limited-availability releases (Proctor Mode in 2025, gaze detection in 2026) precede wider rollout ${c("rn2504", "rn2607")}, and the AI Fluency method was revised six months after launch ${c("rn2607")}.`));
  add(P("**Why it applies and evaluation.** Generative AI posed a non-programmed decision under high uncertainty. Staged releases act as contingency planning, allowing adjustment before full commitment. **Limitations.** Public material shows the plans carried out, not the alternatives considered, so the decision process itself cannot be judged."));

  add(H2("4.5 Strategic Management Process (Unit II)"));
  add(P(`**Principle.** Chandler defines strategy as setting long-term goals, adopting courses of action and allocating resources to achieve them ${c("chandler")}. The strategic management process runs from environmental analysis to formulation, implementation and evaluation ${c("notes")}. **Documented action.** HackerRank identified the threat early (June 2023), formulated a response and has since repositioned its strategy around measuring work with AI ${c("blog2023", "blog2607")}.`));
  add(P("**Why it applies and evaluation.** The record shows a full cycle and arguably a second: a detection-led strategy was later complemented by an AI-permitted one, as the process predicts when results fall short of goals. The weakest stage is evaluation that outsiders can see. HackerRank has not published independent evidence on whether its AI-era scores predict job performance. **Limitations.** The process model assumes deliberate strategy. Some of what is observed may be emergent."));

  add(H2("4.6 Industry Analysis and Competitive Strategy (Unit II)"));
  add(P(`**Principle.** SWOT relates internal strengths and weaknesses to external opportunities and threats. Porter’s Five Forces explains industry attractiveness through rivalry, entry, substitutes and buyer and supplier power ${c("porter")}. Both tables below are **our analytical judgements**, supported by evidence where it is cited.`));
  add(TABLE("SWOT analysis of HackerRank with respect to the problem (team judgement)", 4, [4819, 4820], [
    ["Strengths (internal)", "Weaknesses (internal)"],
    [`AI-permitted tooling already built: modes, transcripts, AI Fluency ${c("kbaat", "kbflu")}\nLarge developer community ${c("about")}\nAI interviewer at general availability ${c("tc2610")}`,
     `Effectiveness claims mainly self-reported ${c("kbplag")}\nAI Fluency limited to Projects and tied to Proctor Mode ${c("kbflu")}\nMonitoring footprint widening ${c("rn2604", "rn2607")}`],
    ["Opportunities (external)", "Threats (external)"],
    [`Employers still forming AI policies ${c("dsr")}\nDemand for credible evidence of AI-collaboration skill\nPrivacy-respecting design as a differentiator`,
     `Commercial stealth-assistance tools ${c("cnbc", "eweek")}\nRivals with similar features ${c("codesignal", "g2")}\nIn-person interviews as a substitute ${c("cnbc")}\nPrivacy regulation, e.g. DPDP ${c("dpdpact")}`],
  ], { subheaderRows: [2], bullets: true }));
  add(TABLE("Porter’s Five Forces in developer assessment after generative AI (team judgement)", 4, [2400, 1300, 5939], [
    ["Force", "Rating", "Reasoning"],
    ["Rivalry among competitors", "High", `Several platforms compete on integrity and AI features ${c("codesignal", "g2")}`],
    ["Threat of substitutes", "High", `In-person interviews, take-home work and referrals can replace online tests ${c("cnbc")}`],
    ["Bargaining power of buyers", "Medium–High", "Enterprise buyers can switch vendors or assess in-house"],
    ["Threat of new entrants", "Medium", "AI lowers the cost of building basic tools; a brand and question library still take time"],
    ["Supplier power", "Medium", `AI features rely on external model providers; HackerRank offers several models ${c("kbaat")}`],
  ], { align: ["left", "center", "left"], boldFirstCol: true }));
  add(P("**Evaluation and limitations.** Both frameworks suggest that the credibility of results is what protects HackerRank against substitutes and buyer power. The ratings are qualitative and should be read as structured reasoning, not measurement."));

      add(P(`**Competitive strategy.** Porter distinguishes cost leadership, differentiation and focus ${c("porter")}. HackerRank competes through product features, including its AI Add-on, rather than on price ${c("addon")}, which points to differentiation. Proctoring-type features are common across rivals and probably offer parity rather than lasting advantage; AI Fluency and Chakra are a more distinctive basis, provided employers trust their validity. Generic strategies simplify reality, and HackerRank’s pricing is not public.`));

  // ================= Chapter 5 =================
  add(H1(5, "Evaluation of the Existing Solution"));
  add(H2("5.1 Evaluation Criteria and Scorecard"));
  add(P(`The criteria come from testing standards and personnel-selection research ${c("standards", "messick", "schmidt")} and from the Unit I distinction between efficiency (doing things right) and effectiveness (doing the right things) ${c("robbins")}. **Validity**, the most important, means that scores support the hiring decision, above all by predicting job performance; the ideal evidence is a study against early-job performance. **Detection performance** needs precision, recall and false-positive rates; **fairness** needs subgroup error rates and a published appeal process; **efficiency** needs cost and review time; and **proportionality** needs a data inventory. Table 5.1 applies the criteria. The assessments are our interpretation, and the last column states the strength of the evidence so that missing data is not mistaken for poor performance.`));
  add(TABLE("Evaluation of HackerRank’s current approach (team interpretation)", 5, [1800, 4339, 1900, 1600], [
    ["Criterion", "Available evidence", "Assessment", "Evidence strength"],
    ["Speed of response", `Detection launched about three months after GPT-4 ${c("gpt4", "blog2023")}`, "Strong", "High"],
    ["Relevance", `Unguarded AI, transcripts and AI Fluency now offered ${c("kbaat", "kbflu")}`, "Improving", "High"],
    ["Validity", "No published predictive-validity data found", "Unknown", "Low"],
    ["Detection performance", `85% precision (company-reported); recall and false-positive rate not reported ${c("kbplag")}`, "Partly known", "Low–Medium"],
    ["Fairness", `Human review advised ${c("kbplag", "plagblog")}. No formal candidate appeal process was identified in the public documentation reviewed`, "Partly addressed", "Medium"],
    ["Efficiency", `Monitoring layers added each cycle ${c("rn2604", "rn2607")}; cost not public`, "Uncertain", "Low"],
    ["Proportionality", `Webcam, object and gaze detection collect more data ${c("rn2604", "rn2607")}`, "Concern", "Medium"],
  ], { align: ["left", "left", "center", "center"], boldFirstCol: true }));

  add(H2("5.2 Key Findings"));
  add(H3("5.2.1 A detection–evasion cycle"));
  add(P(`The public record is consistent with a cycle in which each new control prompts misconduct to move to channels the control does not cover (Figure 5.1). Similarity checks gave way to behavioural detection. Reports then focused on second devices and stealth assistants ${c("cnbc")}, followed by device, screen-mirroring and gaze detection ${c("rn2604", "rn2607")}. This is our interpretation: the sources do not link a specific control to a specific workaround, and the cycle does not imply the controls are ineffective, only that monitoring needs continuing investment.`));
  add(FIGURE("fig7_arms_race.png", 340, 216, "The detection–evasion cycle in online technical assessment (team interpretation)", 5));

  add(H3("5.2.2 What the reported detection figures show"));
  add(P(`HackerRank’s own knowledge-base article, a company-reported and unaudited figure, states that the AI plagiarism model _“currently has an overall precision of 85%, meaning flagged sessions are correct 85% of the time”_ ${c("kbplag")}. On this **precision** measure, about 15 in every 100 flagged sessions would be incorrect flags. Precision does not show how much misconduct the model misses (**recall**) or what share of honest sessions get flagged (the **false-positive rate**), and neither figure appears in the sources reviewed. The 93% figure from 2023 is described as **accuracy** ${c("blog2023")}, a different measure whose test conditions are not stated, so the two numbers should not be combined. Table 5.2 summarises what is and is not known.`));
  add(TABLE("Reported and unreported detection metrics", 5, [2600, 3539, 3500], [
    ["Metric", "What it answers", "Status in public sources"],
    ["Precision", "Of flagged sessions, how many are correct?", `85%, company-reported ${c("kbplag")}`],
    ["Accuracy", "Share of all classifications that are correct", `93% claimed at launch, 2023 ${c("blog2023")}`],
    ["Recall", "Of actual misconduct, how much is flagged?", "Not reported"],
    ["False-positive rate", "Of honest sessions, how many are flagged?", "Not reported"],
    ["Subgroup error rates", "Do errors differ across groups?", "Not reported"],
    ["Independent audit", "Has a third party verified the figures?", "None found"],
  ], { boldFirstCol: true }));
  add(P("A flag is therefore a prompt for human judgement, not a verdict, as HackerRank’s guidance also says; how review workload changes as signals are added is not published."));

  add(H3("5.2.3 The AI-permitted track is real but optional"));
  add(P(`The most significant development in the case is that HackerRank already lets employers permit AI openly, records how candidates use it and grades AI fluency ${c("kbaat", "kbflu")}. The limits lie in how these features are deployed. Guarded mode is the default ${c("kbaat")}. The features belong to the AI Add-on rather than the base product ${c("kbaat")}. AI Fluency covers Projects questions only and requires Proctor Mode ${c("kbflu")}. The AI-permitted track therefore complements the integrity track rather than replacing it, and the share of employers choosing unguarded mode is not published.`));

  add(H3("5.2.4 Privacy and proportionality"));
  add(P(`Webcam-based object and gaze detection involve processing personal data. India’s Digital Personal Data Protection Act, 2023 ${c("dpdpact")} builds its framework on lawful purpose, notice and consent. The DPDP Rules, 2025 were published in the Gazette on 13 November 2025 as G.S.R. 846(E) and announced by the government on 14 November 2025 ${c("gazette", "pib")}. Commencement is phased ${c("gazette")}: Rules 1, 2 and 17–21 (definitions and the Data Protection Board) applied on publication, Rule 4 (consent managers) one year later, and Rules 3, 5–16, 22 and 23 apply eighteen months after publication, about 13 May 2027 by our calculation. The later group includes notice (Rule 3), security safeguards (Rule 6), breach intimation (Rule 7) and retention limits (Rule 8). For candidates in India, data minimisation is therefore a growing compliance consideration. We do not suggest any current non-compliance.`));

  add(H2("5.3 What the Current Approach Does Well"));
  add(B([
    "**Timeliness and transparency:** the first response came within months of GPT-4, and transcripts and session replay give recruiters material to review.",
    `**Human oversight and direction:** flags are positioned as inputs to human decisions ${c("kbplag", "plagblog")}, and the company has publicly shifted towards measuring work with AI ${c("blog2607")}.`,
      ]));

  add(H2("5.4 Overall Assessment"));
  add(P("On the evidence available, HackerRank’s approach is **responsive and increasingly relevant**. Its effectiveness cannot be confirmed, because validity and error-rate data are not public, and its efficiency is uncertain, because the cost of the growing set of controls is not disclosed. The main gap is not a missing feature but the lack of a published, evidence-based model for when to permit AI, how to validate AI-permitted results and how much monitoring is proportionate, which Chapter 6 addresses."));

  // ================= Chapter 6 =================
  add(H1(6, "Alternative / Improved Solutions Suggested by Students"));
  add(H2("6.1 What APAM Is"));
  add(P(`The **AI-Permitted Assessment Model (APAM)** is our proposal for how HackerRank could run technical screening now that AI is part of everyday software work. Its starting idea is simple: instead of trying to stop candidates from using AI, allow it openly, as an employer would at work, and design the test so that the score depends on the candidate’s own judgement rather than on what an AI tool can produce alone. Recommending that AI be allowed would add little on its own, because HackerRank already offers it ${c("kbaat")}. APAM therefore turns existing features into a default approach and adds what the public documentation does not show.`));
  add(BOX("APAM in brief", [
    "**1. Allow AI where the job uses it**, by default for those roles, and record how it is used through the AI transcript.",
    "**2. Test every question against AI before release**, so that no task can be solved by an AI tool alone.",
    "**3. Assess judgement, not typing:** candidates review and fix flawed AI-generated code, and a rubric scores how they direct, check and correct the AI.",
    "**4. Confirm ownership:** the next interview opens with the candidate explaining and extending their own submission.",
    "**5. Monitor in proportion to risk and publish evidence:** baseline identity checks, extra monitoring only on defined triggers, published validity and error data, and a visible appeal route.",
  ], "EAF1F8", "1F3A5F"));
  add(P("**An example.** A candidate for a back-end role takes a 90-minute test with an unguarded AI assistant. The candidate first extends a feature in a provided codebase with the assistant’s help, then reviews an AI-written module containing three planted defects. The transcript shows that the task was split into steps and that one incorrect AI suggestion was rejected; two of the three defects are found and fixed. The following interview begins with the candidate’s own code: the candidate explains a design choice and adapts the code to a new requirement. The final score reflects judgement and ownership, not whether every line was typed by hand."));

  add(H2("6.2 Starting Point and Gap"));
  add(P("Table 6.1 maps each part of APAM to what HackerRank offers today and the gap it addresses."));
  add(TABLE("Existing capabilities, remaining gaps and the APAM response", 6, [2100, 2600, 2539, 2400], [
    ["Area", "Exists today", "Gap identified", "APAM component"],
    ["AI access", `No AI / guarded / unguarded per section ${c("kbaat")}`, "Guarded is the default; no role-based guidance found", "Role-based AI-permitted defaults"],
    ["Question quality", "Large library; project and repository tasks", "No public process for testing questions against current AI models", "Pre-release AI-solvability testing"],
    ["Judging AI output", `AI Fluency: context, critical thinking, collaboration ${c("kbflu")}`, "Not available outside Projects; tied to Proctor Mode", "Seeded-defect review tasks"],
    ["Ownership of work", `AI interviewer; live interviews ${c("tc2610")}`, "No documented link between a screening submission and the interview", "Explain-and-extend follow-up"],
    ["Monitoring", `Proctoring, object and gaze detection ${c("rn2604", "rn2607")}`, "Monitoring is broad by default", "Risk-triggered integrity"],
    ["Evidence and redress", `Human review advised ${c("kbplag")}`, "No published validity or error data; no formal candidate appeal process identified in public documentation", "Validation and governance layer"],
  ], { boldFirstCol: true }));

  add(H2("6.3 Components of APAM"));
  add(FIGURE("fig8_apam_model.png", 560, 233, "Components of the proposed AI-Permitted Assessment Model (team proposal)", 6));
  add(B([
    "**1. Role-based AI-permitted defaults.** For roles where AI use is part of the job, the default configuration is unguarded AI with the transcript on. Employers can still choose otherwise, but they start from guidance rather than a blank choice.",
    "**2. Pre-release AI-solvability testing.** Before release, and again when major models change, every question is attempted by current AI models alone. Questions that AI solves fully are revised or moved to no-AI sections.",
    "**3. Seeded-defect review tasks.** Candidates receive AI-generated code with planted, realistic defects and must find, explain and fix them, extending the evaluation of critical judgement beyond Projects questions.",
    "**4. Explain-and-extend follow-up.** The next interview, human or AI-led, opens with the candidate’s own screening submission; the candidate explains key choices and handles a small change request.",
    "**5. Validation and governance.** Publish validity and error-rate data regularly, commission an independent audit, and publish a simple route for candidates to contest flags. No formal candidate appeal process was identified in the public documentation reviewed; an internal process may exist, but candidates would benefit from a visible one.",
  ]));
  add(P("**Foundation: risk-triggered integrity.** Identity verification and a single-device check remain the baseline. More intrusive signals, such as continuous gaze analysis, are used only when a defined risk indicator appears, and they are always reviewed by a person. Whether this reduces data collection without weakening integrity is one of the questions the pilot would test."));

  add(H2("6.4 Illustrative Assessment Blueprint and Rubric"));
  add(P("Table 6.2 shows how a 90-minute screening test could be structured under APAM. It is a design for discussion, not an existing HackerRank product. The weights are starting assumptions, to be calibrated in the pilot."));
  add(TABLE("Illustrative 90-minute APAM screening test (team design)", 6, [800, 3600, 3039, 1000, 1200], [
    ["Part", "Task", "What it assesses", "Time", "Weight"],
    ["A", "Extend a feature in a provided codebase, with AI allowed", "Reading unfamiliar code; integration; judgement", "40 min", "40%"],
    ["B", "Find and fix defects in an AI-generated module", "Critical evaluation of AI output; testing", "25 min", "30%"],
    ["C", "Write tests for a changed requirement", "Verification; adaptability", "20 min", "20%"],
    ["—", "Review of the AI transcript against the rubric", "How AI was used", "—", "10%"],
    ["Total", "Plus a 5-minute identity check", "", "85 min", "100%"],
  ], { align: ["center", "left", "left", "center", "center"], totalRow: true }));
  add(P(`The rubric in Table 6.3 builds on the three dimensions HackerRank already uses for AI Fluency ${c("kbflu")} and adds verification and ownership.`));
  add(TABLE("Proposed rubric for AI collaboration (team design)", 6, [1900, 1900, 1900, 1900, 2039], [
    ["Dimension", "Insufficient evidence (IE)", "Developing (1)", "Competent (2)", "Strong (3)"],
    ["Context and decomposition", "Too few AI interactions to judge", "Pastes the whole task into the AI", "Splits the task into steps", "Plans first; gives the AI precise context"],
    ["Critical judgement", "No AI output was used or reviewed", "Keeps incorrect AI code", "Fixes obvious errors", "Rejects or improves flawed output with reasons"],
    ["Verification", "No test activity recorded", "Submits untested code", "Runs the provided tests", "Writes own tests, including edge cases"],
    ["Ownership (follow-up)", "Follow-up not completed", "Cannot explain the code", "Explains the main logic", "Explains trade-offs; adapts to change"],
  ], { boldFirstCol: true }));
  add(P(`**When “Insufficient evidence” applies.** A rater records IE when the transcript, IDE activity or follow-up does not contain enough material to judge a dimension. Typical cases are a candidate who works without the assistant or a follow-up interrupted by a technical failure. IE is not a score of zero: the dimension is left out and its weight shared among the others, and if more than one dimension is IE a person reviews the attempt. This mirrors HackerRank’s own practice of withholding an AI Fluency grade when there is not enough data ${c("rn2607")}.`));

  add(H2("6.5 Implementation Plan using POSDCORB"));
  add(TABLE("Implementing APAM through the management functions", 6, [1600, 5439, 2600], [
    ["Function", "Proposed action", "Output"],
    ["Planning", "Define pilot scope, roles covered and decision criteria (Table 6.5)", "Approved pilot plan"],
    ["Organizing", "Form a cross-functional team: assessment science, content, ML, product, legal, customer success", "Named team with clear ownership"],
    ["Staffing", "Train content writers in AI-solvability testing and seeded-defect design", "Trained authors; review checklist"],
    ["Directing", "Explain to customers and candidates what is allowed, recorded and why", "Candidate notice; customer guide"],
    ["Coordinating", "Link Screen results to Interview and Chakra follow-ups", "Explain-and-extend workflow"],
    ["Reporting", "Publish pilot results, including error rates and validity estimates", "Validity and integrity report"],
    ["Budgeting", "Estimate content, inference and review costs before scaling", "Cost model for decision"],
  ], { boldFirstCol: true }));
  add(P(`**Considerations.** _Technical:_ solvability testing must be repeated as models improve, and screening data must pass to the interview product. _Operational:_ follow-ups add interviewer time, and rubric scoring needs rater calibration. _Financial:_ costs include question redesign, AI inference and validation studies; savings in monitoring or review time are possible but unproven and should be measured. _Privacy:_ collect only what each step needs, explain it in a clear notice and set retention limits, in line with the DPDP framework ${c("dpdpact", "pib")}.`));

  add(H2("6.6 Pilot Design and Performance Indicators"));
  add(P("APAM should be tested before it is scaled. A suitable design is a six-month pilot with a few volunteer employers. Comparable roles are assessed with APAM and with the current configuration, with candidates’ informed consent, and the two are compared mainly on how well scores predict early-job performance. Table 6.5 lists the indicators. Targets are not stated because no baseline data are public; they would be set from the pilot’s first months."));
  add(TABLE("Proposed pilot indicators (KPIs)", 6, [2200, 3739, 2200, 1500], [
    ["Indicator", "Definition", "Data source", "Goal type"],
    ["Predictive validity (primary)", "Correlation of test score with early-job performance, e.g. structured manager ratings at three to six months", "Employer performance records", "Outcome"],
    ["Interview agreement (secondary)", "Correlation of test score with structured-interview ratings", "Interview records", "Process"],
    ["Rater agreement", "Agreement between two raters on rubric scores", "Double-scored sample", "Process"],
    ["AI-solvability rate", "Share of questions fully solved by AI alone before release", "Pre-release testing", "Process"],
    ["Flag rate and overturn rate", "Share of sessions flagged; share of flags overturned on review", "Integrity logs", "Outcome"],
    ["Adverse impact", "Pass-rate ratios across candidate groups", "Anonymised pass data", "Outcome"],
    ["Candidate experience", "Completion rate and post-test rating", "Platform and survey data", "Outcome"],
    ["Recruiter effort", "Review minutes per candidate", "Time logs", "Process"],
    ["Data footprint", "Categories of personal data collected per session", "Data inventory", "Process"],
  ], { boldFirstCol: true, align: ["left", "left", "left", "center"] }));
  add(P(`The indicators follow the Unit II distinction between **outcome goals** and **process goals** ${c("notes")}. Early-job performance is the primary validity criterion, because interview ratings can share the blind spots of the test itself; interview agreement is only a secondary check. The decision rule follows from this: scale APAM only if its correlation with early-job performance is at least equal to that of the current configuration, fairness indicators do not worsen, and candidate experience improves or holds.`));

  add(H2("6.7 Risks and Contingency Plan"));
  add(TABLE("Risks of APAM and contingency responses", 6, [3000, 1600, 5039], [
    ["Risk", "Likelihood / impact", "Contingency response"],
    ["Someone other than the candidate takes the test", "Medium / High", "Identity check at the start and at the follow-up; explain-and-extend exposes mismatch"],
    ["New AI models solve redesigned tasks", "High / Medium", "Repeat solvability testing on each major model release; rotate questions"],
    ["Employers prefer no-AI tests", "Medium / Medium", "Keep no-AI sections available; share pilot evidence"],
    ["Rubric scoring is inconsistent or biased", "Medium / High", "Rater calibration; adverse-impact monitoring; independent audit"],
    ["Longer process lowers completion", "Medium / Medium", "Cap the screen at 90 minutes; shorter variant for high-volume roles"],
  ], { align: ["left", "center", "left"] }));

  // ================= Chapter 7 =================
  add(H1(7, "Key Learnings and Discussion"));
  add(H2("7.1 Theory–Practice Connection"));
  add(TABLE("Connecting classroom concepts to the case", 7, [2300, 3839, 3500], [
    ["Concept", "Where it appeared in the case", "What it showed us"],
    ["Contingency approach", "Per-section AI settings chosen by employers", "Flexibility needs guidance to be useful"],
    ["Systems approach", "Integrity changes affect candidates and recruiters", "Sub-systems cannot be changed in isolation"],
    ["Strategic management", "A detection strategy later complemented by an AI-permitted one", "Evaluation should feed back into formulation"],
    ["Efficiency vs effectiveness", "More controls, but little public evidence on validity", "Activity is not the same as results"],
    ["Competitive strategy", "Integrity features common across rivals", "Differentiation moves to what rivals cannot easily copy"],
  ], { boldFirstCol: true }));
  add(H2("7.2 Discussion"));
  add(P("**Technology can change what a skill means.** The case shows a company moving from asking whether a candidate used AI to asking whether the candidate used it well. Professional examinations went through similar debates when calculators and open-book formats became common, and they generally responded by changing the tasks."));
  add(P("**Controls and design are complements.** Integrity controls remain necessary, for example to confirm identity. The case suggests, though, that controls alone face a moving target, and that task design and validation determine whether a result is worth protecting in the first place."));
  add(P("**Seeing the organization adds context.** Published sources describe products and decisions; the visit showed the people and the workplace behind them. Meeting the co-founder and CTO, whose role covers the technology at the centre of this case, and seeing developers at work in the office reminded us that the integrity problem is ultimately about trust between the company, employers and developers. The visit could not show internal processes, so our conclusions on the response still rest on published evidence."));
  add(P("**Evidence quality shapes conclusions.** Much of what is known about this problem comes from companies with a commercial interest in it. Distinguishing documented facts, company claims and our own interpretation changed several of our conclusions during the study. The clearest example was discovering that open AI use in tests was already available."));

  // ================= Chapter 8 =================
  add(H1(8, "Conclusion"));
  add(P("Generative AI challenged the validity, reliability and relevance of online coding assessments, the basis of HackerRank’s value to employers. Drawing on published sources and our visit to the company’s Bengaluru office, this study found that HackerRank responded early and has continued to adapt along two tracks: integrity controls that have expanded from behavioural detection to proctoring, device detection and gaze detection, and AI-permitted capabilities that let employers allow AI, review transcripts and grade AI fluency. Public evidence indicates that misconduct methods continue to evolve, but it does not show that HackerRank’s business has been harmed, and this report makes no such claim."));
  add(P("Applying Unit I and Unit II concepts, our analysis finds the response timely, consistent with a contingency approach and increasingly aligned with how developers work. Two areas remain open. The integrity track depends on widening monitoring, with costs and error rates that are largely undisclosed. And there is little public evidence on whether AI-era assessment results predict job performance. The proposed AI-Permitted Assessment Model addresses these areas by building on HackerRank’s existing features and adding role-based defaults, AI-solvability testing, seeded-defect review, an explain-and-extend link to interviews, risk-triggered monitoring and a governance layer of published evidence and appeals."));
  add(P("Whether APAM would improve validity, reduce monitoring or lower costs is not known in advance. The report therefore presents it as a proposal to be tested through the pilot in Section 6.6, with clear indicators and a rule for deciding whether to scale."));

  const refs = order.map((k) => R[k]);
  const unused = Object.keys(R).filter((k) => !order.includes(k));
  if (unused.length) console.warn("unused references:", unused.join(", "));
  return { abstract, refs, cite: c };
};
