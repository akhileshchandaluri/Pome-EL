// Report text: abstract, chapters and references. Loaded by build_report.js.
module.exports = function content(h) {
  const { P, B, H1, H2, H3, TABLE, FIGURE, BOX, add, TITLE, PageBreak, Paragraph, TextRun, HeadingLevel, AlignmentType, runs } = h;

  const abstract = [
    new Paragraph({ children: [new PageBreak()] }),
    new Paragraph({ heading: HeadingLevel.HEADING_1, alignment: AlignmentType.CENTER, children: [new TextRun("Abstract")] }),
    P("HackerRank helps employers hire software developers by testing their coding skills online. Its value to customers rests on one promise: that a candidate’s score reflects the candidate’s own ability. Generative AI broke that promise. Since the release of ChatGPT (November 2022) and GPT-4 (March 2023), candidates have been able to produce working code in seconds, and, by HackerRank’s own admission, AI-written code bypasses the similarity checks the industry relied on for years."),
    P("This case study examines how HackerRank’s management has tried to solve this problem between 2023 and 2026, and why the problem is still not solved. The company responded first with AI-powered plagiarism detection (June 2023), then with AI-based proctoring (2025), and then with phone, tablet and screen-mirroring detection (April 2026). Each new control was followed by a new way of cheating, such as stealth AI “interview copilots” reported in 2025, while the cost of monitoring, the risk of wrongly flagging honest candidates and privacy concerns kept rising. The analysis, based on documentary evidence and Unit I and II concepts (the contingency and systems approaches, POSDCORB, planning, the strategic management process, SWOT, Porter’s Five Forces, competitive strategy and organizational structure), concludes that the current approach treats the symptom, which is AI use, rather than the root cause, which is test design."),
    P("The study therefore proposes an **AI-Permitted Assessment Model (APAM)**. AI is allowed openly in every assessment, but the tasks are designed so that AI alone is not enough. The model rests on five pillars: open and logged AI, AI-resistant tasks, debug-the-AI questions, scoring of the AI-collaboration process, and a short explain-and-extend viva. These sit on a light-touch integrity base. The report sets out a sample assessment blueprint, a scoring rubric, an implementation plan structured by POSDCORB, a phased roadmap with performance indicators, and a risk and contingency plan."),
    P("**Keywords:** HackerRank, generative AI, assessment integrity, AI-permitted assessment, contingency approach, strategic management, technical hiring"),
  ];

  // ================= Chapter 1 =================
  add(H1(1, "Introduction"));
  add(H2("1.1 Title of the Case"));
  add(P(`**“${TITLE}.”**`));
  add(P("The case falls under the problem categories _“Adapting to a changing business environment: how did management modify its approach?”_ and _“Increasing competition: how did the organization respond to competitive pressure?”_ listed in the Experiential Learning guidelines."));

  add(H2("1.2 Organization Profile"));
  add(TABLE("Organization profile of HackerRank", 1, [2900, 6739], [
    ["Attribute", "Details"],
    ["Legal / former name", "HackerRank (formerly Interview Street, Inc.) [1]"],
    ["Founded", "Incorporated as HackerRank on 1 July 2012; roots in Interview Street, started by the same founders [1]"],
    ["Founders", "Vivek Ravisankar (CEO) and Harishankaran Karunanidhi, both alumni of NIT Tiruchirappalli [1]"],
    ["Headquarters", "Mountain View, California, USA [1]"],
    ["India presence", "Bengaluru, Karnataka: engineering, product, design, data-science and research roles [2]"],
    ["Industry", "HR technology: technical recruitment and developer-skills assessment (B2B Software-as-a-Service)"],
    ["Core offerings", "Screen (online coding tests), Interview (live coding interviews), Engage, SkillUp (upskilling) and a free Developer Community [6][8]"],
    ["Scale (company-reported)", "“Over 3,000 customers” and “over 21 million” developers (June 2023) [3]; “over 2,500 companies” and 40% of developers worldwide (March 2025) [6]; over 3 million assessments per year [5]"],
    ["Funding (selected)", "Y Combinator (first Indian company accepted); US$7.5 million (2015, Recruit Holdings); US$30 million Series C (February 2018, led by JMI Equity) [1]"],
    ["Acquisition", "Mimir (December 2019), its first acquisition [1]"],
    ["Employees", "About 1,050 (third-party estimate, Built In) [2]"],
  ]));
  add(P("_Note:_ the customer counts in HackerRank’s 2023 press release and its 2025 blog differ. Both are company-reported and are reproduced as published."));

  add(H2("1.3 Background of the Organization"));
  add(P("HackerRank began as **Interview Street**, founded by two NIT Trichy graduates who first offered mock-interview practice to students. When students proved unwilling to pay, the founders pivoted to selling coding challenges to companies. Interview Street became the first Indian start-up admitted to the Y Combinator accelerator and was renamed HackerRank in 2012 [1]. The company is headquartered in Mountain View, California, and has a large team in Bengaluru [1][2]."));
  add(P("The business model is **two-sided**. Developers practise for free on the HackerRank community site, which builds a large pool of candidates who already know the platform. Employers pay subscription fees to use the same platform for screening and interviewing. HackerRank therefore sells **trust in a signal**: an employer pays because a score of, say, 85% is believed to show what the candidate can do personally. Anything that weakens that belief threatens the core of the business."));
  add(P("Over the past decade the company has grown through **product development** rather than diversification, adding live interviews, a large question library, upskilling products and, since 2023, a series of AI-based features [6][7][8][20]."));

  add(H2("1.4 Background of the Problem"));
  add(P("On 30 November 2022 OpenAI released ChatGPT to the public [10], and on 14 March 2023 it released GPT-4 [11]. These tools can read a programming question in plain English and produce working code within seconds. Online coding assessments are mostly taken unsupervised from home, so the risk was immediate: a candidate could copy a question into an AI tool and paste the answer back."));
  add(P("The industry’s standard defence had been **code-similarity checking** with tools such as MOSS (Measure of Software Similarity), which flag submissions that closely match one another. AI-generated code is new each time, so similarity checks largely miss it. HackerRank acknowledged this publicly: _“GPT-4 can not only pass AP exams and simpler coding challenges; it can also bypass MOSS code similarity”_ and _“If you’re relying on MOSS code similarity, you can’t. Not anymore.”_ [4]"));
  add(P("The problem has **not gone away**. In March 2025, CNBC reported on _Interview Coder_, a tool built by a 21-year-old student to give candidates hidden, real-time AI help during remote coding interviews. Its creator said he had used it to obtain internship offers from large technology firms, which were later revoked [18][19]. The same report quotes Google’s CEO suggesting that “some fraction of the interviews” may need to be in person again, and notes that Deloitte reinstated in-person interviews for its UK graduate programme [18]. Industry data points the same way: a competing platform, CodeSignal, reported that cheating and fraud attempts on its proctored assessments rose from **16% in 2024 to 35% in 2025** [9]. In HackerRank’s own 2025 survey, **76%** of respondents said AI makes it easier to “game” technical assessments [5]."));

  add(H2("1.5 Problem Statement"));
  add(BOX("Problem Statement", [
    "Despite three successive rounds of integrity controls since 2023 (AI plagiarism detection, AI proctoring, and phone and screen-mirroring detection), AI-assisted cheating in online technical assessments continues to grow and change form. HackerRank’s current approach treats AI use as something to be caught. This has locked the company into a costly detection arms race that raises surveillance, risks wrongly flagging honest candidates, and still does not restore employers’ full trust in assessment scores. The management problem is to find a more efficient and lasting way to produce credible skill signals in a world where developers use AI every day at work.",
  ], "EAF1F8", "1F3A5F"));

  add(H2("1.6 Objectives of the Case Study"));
  add(B([
    "To understand HackerRank’s business and why assessment integrity is central to its value proposition.",
    "To identify the causes of AI-assisted cheating and explain why the problem persists.",
    "To document the management approach HackerRank has adopted from 2023 to 2026.",
    "To analyse that approach using relevant Unit I and Unit II management concepts.",
    "To evaluate the efficiency and effectiveness of the current approach.",
    "To propose and plan an improved solution: the AI-Permitted Assessment Model.",
  ]));

  add(H2("1.7 Method of Data Collection / Investigation"));
  add(P("The study follows a **qualitative, documentary case-study design**. Evidence was gathered from publicly available organizational documents (press releases, official blogs, product release notes and feature documentation), from HackerRank’s own survey research, and from independent news reporting and industry data. Every factual statement in this report can be traced to a numbered source in the References. Interpretations, evaluations and recommendations are the team’s own and are presented as such. One hypothetical scenario is used to illustrate the problem, and it is clearly labelled."));
  add(TABLE("Sources of evidence used in the study", 1, [3000, 4139, 2500], [
    ["Source type", "Examples", "Used for"],
    ["Company press releases and blogs", "PR Newswire release (7 June 2023); HackerRank blog posts (2023, 2025) [3][4][6]", "Dates, features, management statements"],
    ["Product documentation", "Release notes (April 2025, April 2026); AI Add-on page; Proctor Mode article [7][8][20][21]", "Details of the management response"],
    ["Company research report", "2025 Developer Skills Report: n = 13,732, 102 countries [5]", "Survey evidence on AI use and cheating"],
    ["Independent news reporting", "CNBC (March 2025); eWeek (March 2025) [18][19]", "Evidence that the problem persists"],
    ["Industry data", "CodeSignal press release (February 2026) [9]; G2 competitor listing [16]", "Industry trend and competitive context"],
    ["Reference sources", "Wikipedia; Built In company profile [1][2]", "Company history and profile"],
    ["Course material and textbooks", "HS251TA Unit I and II notes; Robbins & Coulter; Chandler; Porter [12]–[15]", "Analytical frameworks"],
  ]));
  add(P("**Analytical tools:** cause-and-effect (fishbone) analysis, stakeholder impact analysis, SWOT, Porter’s Five Forces, the open-systems model, a POSDCORB mapping, an evaluation scorecard and an arms-race cycle model."));
  add(P("**Treatment of evidence:** figures such as detection accuracy are reported by HackerRank itself. They are labelled **company-reported**, and the report notes where no independent verification was found. Where sources disagree, both figures are shown."));

  add(H2("1.8 Scope and Limitations"));
  add(B([
    "**Scope:** HackerRank’s response to AI-assisted cheating in technical assessments from November 2022 to December 2026, and the design of an improved solution.",
    "**Internal data:** budgets, internal metrics and the internal organization chart are not in the public domain. Observations about internal structure are therefore inferences from public information and are labelled as such.",
    "**Company-reported data:** effectiveness figures for HackerRank’s integrity tools are self-reported and have not been independently audited.",
    "**Fast-changing field:** product features change frequently, so the information is accurate as of the access dates given in the References.",
  ]));

  // ================= Chapter 2 =================
  add(H1(2, "Analysis of the Problem"));
  add(H2("2.1 Nature of the Problem"));
  add(P("The problem is **strategic**, not merely technical, because it attacks the source of HackerRank’s competitive advantage: credible skill signals. It is also a **two-sided trust problem**:"));
  add(B([
    "**Employers (paying customers)** need valid scores. If AI can produce a high score, employers risk hiring unqualified candidates, blame the platform and question the subscription.",
    "**Honest candidates (users)** need a fair contest. In the 2025 survey, 73% of developers said it is unfair to lose out to candidates who use AI to game assessments [5].",
  ]));
  add(P("A **dilemma** makes the problem harder. Developers use AI at work every day: 97% of the 2025 survey respondents use at least one AI assistant [5]. A test that forbids AI therefore measures a way of working that no longer exists, while a test that allows AI without redesign measures nothing. The core question is not “how do we stop AI?” but “**what should a coding assessment measure when AI is everywhere?**”"));
  add(FIGURE("fig2_dsr_stats.png", 560, 261, "Selected findings of the HackerRank 2025 Developer Skills Report [5]", 2));

  add(H2("2.2 Why the Problem Persists"));
  add(P("Three observations from the evidence show that the problem is ongoing rather than solved:"));
  add(B([
    "**HackerRank keeps adding new controls.** After plagiarism detection (2023) and Proctor Mode (2025), the April 2026 release added object detection that _“identifies and flags mobile phones and tablets in the candidate’s webcam feed”_, detection of typed-and-deleted messages that _“may indicate communication with others”_, and a screen-mirroring check [20]. Each addition implies that the previous controls were being bypassed.",
    "**Cheating tools have become products.** Stealth AI assistants built for interviews, such as Interview Coder, were openly marketed in 2025 as undetectable [18][19].",
    "**The industry trend is rising, not falling.** Fraud attempts on a competitor’s proctored assessments more than doubled between 2024 and 2025, and for entry-level assessments rose from 15% to 40% [9].",
  ]));
  add(FIGURE("fig3_industry_cheating.png", 420, 228, "Industry indicator: cheating and fraud attempt rates on CodeSignal’s proctored assessments [9]", 2));

  add(H2("2.3 Causes of the Problem"));
  add(P("Figure 2.3 groups the causes into six categories. The causes in the top half are **technological and design-related**; those in the bottom half are **human and market-related**. Items without a citation are the team’s analytical inferences."));
  add(FIGURE("fig4_fishbone.png", 600, 258, "Cause-and-effect (fishbone) analysis of declining trust in online assessments (team analysis)", 2));
  add(B([
    "**Technology:** free, capable AI tools [10][11]; AI output evades similarity-based detection [4].",
    "**Assessment design (root cause):** classic algorithm-puzzle questions are exactly the well-defined problems AI solves best. HackerRank’s own report recommends moving away from algorithm-heavy tests towards real-world projects [5].",
    "**Remote delivery:** screening tests are taken at home without a supervisor, so a second device is hard to see.",
    "**Candidate behaviour:** 74% of developers report difficulty landing jobs [5], which raises the pressure to gain an edge.",
    "**Customer side:** employers are still “determining when to allow the use of AI in their hiring process” [5].",
    "**Industry and market:** competitors market integrity features, which raises customer expectations [9][16].",
  ]));

  add(H2("2.4 Impact on the Organization"));
  add(TABLE("Stakeholder impact analysis", 2, [2100, 4639, 2900], [
    ["Stakeholder", "Impact", "Basis"],
    ["Employer customers", "Risk of hiring candidates whose skills were overstated; extra cost of re-testing and in-person rounds; doubts about the value of the subscription", "Shift to in-person interviews reported [18]"],
    ["Honest candidates", "Unfair competition; growing surveillance and risk of being wrongly flagged", "73% call AI gaming unfair [5]; detector limits [21]"],
    ["HackerRank (revenue and brand)", "Core product credibility at risk; buyers can switch to rivals or to in-person interviews", "Competitors market integrity [9][16]"],
    ["HackerRank (operations)", "Continuous R&D spending on detection and monitoring; question libraries lose value", "New integrity features every release cycle [3][7][20]"],
    ["HackerRank (people)", "Shift in skills needed towards machine-learning and AI research", "Deep-learning roles advertised in Bengaluru [2]"],
  ]));

  add(H2("2.5 A Hypothetical Illustration"));
  add(BOX("HYPOTHETICAL ILLUSTRATION (not an observed event)", [
    "A mid-sized Bengaluru IT services firm screens 2,000 graduates for 100 roles with a 90-minute online coding test. In 2021, about 15% of candidates score above 80%. In 2025 the same test is used and 40% score above 80%, yet more new hires struggle in their first month. The firm adds webcam proctoring; some honest candidates are flagged for looking away from the screen, and the share of high scorers falls only slightly.",
    "The test still produces numbers, but they no longer separate strong candidates from weak ones, and more monitoring has not fixed this. The firm’s options are to add costly in-person rounds, demand a better assessment design, or switch vendors. Each is a threat to HackerRank. All figures in this box are invented for illustration only.",
  ]));

  add(H2("2.6 SWOT Analysis of HackerRank (with respect to the problem)"));
  add(TABLE("SWOT analysis", 2, [4819, 4820], [
    ["Strengths (internal)", "Weaknesses (internal)"],
    ["• Large data set (3M+ assessments per year) [5]\n• Large developer community and brand [3][6]\n• Strong engineering base in Bengaluru [2]\n• Existing AI building blocks: AI-assisted IDE, AI Interviewer [6][8]",
     "• Question library built around algorithm puzzles that AI solves easily [5]\n• Integrity model is reactive and detection-based\n• Effectiveness claims are self-reported\n• Proctoring adds friction for candidates"],
    ["Opportunities (external)", "Threats (external)"],
    ["• Become the standard for assessing AI-collaboration skills\n• Employers need guidance on AI policies [5]\n• Research and data leadership (Developer Skills Report)",
     "• Ever-improving AI and stealth cheating tools [18][19]\n• Competitors (CodeSignal, HackerEarth, Codility, Mercer Mettl) [16]\n• Employers returning to in-person interviews [18]\n• Privacy regulation, e.g. India’s DPDP Act, 2023 [17]"],
  ], "2A9D8F"));

  add(H2("2.7 Industry Analysis: Porter’s Five Forces"));
  add(TABLE("Porter’s Five Forces applied to the developer-assessment industry after generative AI", 2, [2300, 1300, 6039], [
    ["Force", "Strength", "Explanation"],
    ["Threat of new entrants", "Medium–High", "AI makes it cheaper to build basic assessment and AI-interview tools, so new start-ups can enter."],
    ["Bargaining power of buyers", "High", "Enterprise customers can switch platforms, assess in-house, or return to in-person interviews if trust falls [18]."],
    ["Bargaining power of suppliers", "Medium", "Platforms increasingly depend on a few providers of large AI models for AI features."],
    ["Threat of substitutes", "High", "In-person interviews, take-home projects, referrals and portfolio-based hiring can all replace online tests."],
    ["Industry rivalry", "High", "Rivals such as CodeSignal, HackerEarth and Codility compete on integrity and AI features [9][16]."],
  ]));
  add(P("Generative AI has **raised** the power of buyers and the threat of substitutes. If online assessment scores lose credibility, employers simply stop buying them, which is why the problem is strategic."));

  // ================= Chapter 3 =================
  add(H1(3, "Management Approach Adopted by the Organization"));
  add(H2("3.1 Overview: A Chronology of Management Decisions"));
  add(P("HackerRank’s management did not respond with a single fix. It made a sequence of decisions, each triggered by a change in the environment and each adding a new layer of control. Table 3.1 reconstructs this chronology from the company’s own announcements and release notes. The final column records what happened next, which explains why each decision led to the one after it."));
  add(TABLE("Chronology of HackerRank’s key management decisions, 2023–2026", 3, [1250, 2000, 2700, 1500, 2189], [
    ["Date", "Trigger", "Management decision", "Decision level", "What followed"],
    ["Jun 2023", "GPT-4 bypasses similarity checks [4][11]", "Replace similarity checking with AI-based behavioural plagiarism detection [3][4]", "Top management (CEO-announced) [3]", "Cheating moves to channels outside the test window, such as second devices (inferred from the later controls [20])"],
    ["Q4 2024 – early 2025", "Uncertainty over how AI is changing hiring", "Commission a global survey (13,732 respondents) [5]", "Top management / research", "Data confirms both the gaming risk (76%) and near-universal AI use (97%) [5]"],
    ["Mar–Apr 2025", "Gaming risk persists while AI use becomes near-universal [5]", "Launch Proctor Mode and copy-paste blocking; introduce AI Interviewer and a guarded AI assistant [6][7][8]", "Top and middle management (product)", "Stealth AI interview tools reported as “undetectable” [18][19]"],
    ["Apr 2026", "Evasion through phones, tablets and screen sharing (implied by the controls added) [20]", "Add object detection, conversation detection and screen-mirroring checks [20]", "Middle management (product / integrity)", "Industry fraud attempts still rising [9]; surveillance footprint grows"],
  ]));
  add(P("Taken together, the decisions fall into three overlapping stages, shown in Figures 3.1 and 3.2: **Detect, Deter and Partial Opening**. The stage labels are our analytical framing; every element under them is drawn from HackerRank’s own announcements and documentation."));
  add(FIGURE("fig1_timeline.png", 620, 230, "Timeline of the external disruption and HackerRank’s responses [3]–[8], [10], [11], [18]–[20]", 3));
  add(FIGURE("fig6_three_layers.png", 560, 202, "HackerRank’s three-stage response (team framework based on [4]–[8], [20])", 3));

  add(H2("3.2 Stage 1, Detect: AI-Powered Plagiarism Detection (June 2023)"));
  add(P("On **7 June 2023**, about three months after GPT-4 was released, HackerRank announced an **AI-powered plagiarism detection system** [3][4]:"));
  add(B([
    "It tracks **“dozens of signals across three categories”**: coding behaviour, attempt submission and question features [4]. In other words, it looks at _how_ an answer was produced, such as typing patterns and copy-paste events, not only _what_ was submitted [3].",
    "HackerRank claimed it **“achieves an incredible 93% accuracy rate”** [4]; a later company article gives **85–93% precision** [21].",
    "The model judges only coding behaviour and ignores characteristics such as gender, race, age or school [3]. CEO Vivek Ravisankar said the launch **“marks a significant milestone”** [3].",
  ]));

  add(H2("3.3 Stage 2, Deter: Proctoring and Device Detection (2025–26)"));
  add(P("At its “AI Day” on **13 March 2025**, HackerRank announced features to be rolled out from April 2025 [6]. The April 2025 release notes include [7]:"));
  add(B([
    "**Proctor Mode** (limited availability): _“AI-powered integrity monitoring”_ with real-time detection, **session replay** and **flagged-session reports** for recruiters [6][7].",
    "**External copy-paste prevention in Secure Mode** [7].",
  ]));
  add(P("In **April 2026**, monitoring was extended again [20]:"));
  add(B([
    "**Object detection** that flags mobile phones and tablets in the candidate’s webcam feed.",
    "**Conversation detection**, which flags typed-and-deleted messages that may indicate communication with others.",
    "A **screen-mirroring detection** check in the desktop app, real-time interview integrity signals, and webcam pre-checks for lighting and face presence.",
  ]));

  add(H2("3.4 Stage 3, Partial Opening: Allowing AI in Limited Form (2025–26)"));
  add(P("HackerRank has also started to accept AI as part of real work, but only in part:"));
  add(B([
    "**AI Interviewer** (April 2025, limited availability) simulates a first-round technical interview and captures more than code correctness [6][7].",
    "**AI Add-on / AI-assisted IDE:** in screening tests, the AI works only _“as a guarded assistant, providing syntax and debugging support while maintaining assessment integrity”_; in live interviews _“the IDE offers an unguarded AI environment that mirrors the real world”_ [8].",
    "**New question types** such as RAG (retrieval-augmented generation) questions, and **code-quality grading** [7].",
    "HackerRank now describes the developer of the future as an **“orchestrator of AI agents”** [6], and its 2025 report recommends real-world projects over algorithm-heavy tests [5].",
  ]));
  add(P("In the **screening stage**, which handles the largest volume of candidates and is where most cheating occurs, AI therefore remains restricted and policed. Full AI use is permitted only in live interviews."));

  add(H2("3.5 Supporting Actions: Research and Communication"));
  add(P("HackerRank also uses **research and communication** as management tools. Its 2025 Developer Skills Report surveyed 13,732 developers, managers, recruiters, executives and students across 102 countries [5]. Publishing findings, such as the fact that 76% believe AI makes gaming assessments easier, positions the company as an authority on the problem and helps justify its new products."));

  // ================= Chapter 4 =================
  add(H1(4, "Application of Relevant Management Concepts"));
  add(P("In line with the guideline that theory should not be forced into a case, this chapter applies only the Unit I and Unit II concepts that clearly explain HackerRank’s behaviour."));

  add(H2("4.1 Contingency Approach (Unit I)"));
  add(P("The contingency approach holds that there is **no single best way to manage**; the right action depends on situational variables such as environmental uncertainty and task routineness [12]. HackerRank applies this partly: AI is _guarded_ in unsupervised screening tests and _unguarded_ in live interviews [8]. The analysis in Chapter 5 shows, however, that the contingency variable HackerRank has chosen, **supervision**, is less important than a variable it has not yet fully used: **test design**. A well-designed task makes AI use safe in either setting."));

  add(H2("4.2 Systems Approach (Unit I)"));
  add(P("The systems approach views an organization as an **open system** that takes inputs from its environment, transforms them, produces outputs and receives feedback [12] (Figure 4.1)."));
  add(B([
    "**Environmental dependence:** a change outside HackerRank’s control (generative AI) disrupted its main output, credible scores.",
    "**Interdependence of sub-systems:** tighter monitoring in the integrity sub-system lowers candidate experience, which affects the developer community that feeds the brand. Fixing one part in isolation creates problems in another. This is a systems explanation of why detection alone is inefficient.",
  ]));
  add(FIGURE("fig5_systems.png", 590, 247, "HackerRank as an open system in the context of AI-assisted cheating (team analysis)", 4));

  add(H2("4.3 Management Functions: POSDCORB (Unit I)"));
  add(TABLE("POSDCORB functions as seen in HackerRank’s response", 4, [1800, 5339, 2500], [
    ["Function", "Evidence from the case", "Source"],
    ["Planning", "Phased roadmap: detection (2023) → proctoring (2025) → device detection (2026); rollouts announced in advance", "[3][6][7][20]"],
    ["Organizing", "Capabilities organized around product lines (Screen, Interview, Engage, SkillUp); integrity features shared across products", "[6][8]"],
    ["Staffing", "Recruitment of machine-learning, deep-learning research and data roles, including in Bengaluru", "[2]"],
    ["Directing", "CEO publicly frames the change around fairness", "[3]"],
    ["Coordinating", "Multi-product integrity releases in one cycle (April 2025, April 2026)", "[7][20]"],
    ["Reporting", "Externally: Developer Skills Report; to customers: flagged-session and integrity reports", "[5][6][7]"],
    ["Budgeting", "Not publicly disclosed; the steady stream of new integrity features indicates continuing investment", "[7][20]"],
  ]));

  add(H2("4.4 Planning and Goal Setting (Unit II)"));
  add(TABLE("Types of plans identified in the case", 4, [2000, 4639, 3000], [
    ["Plan type", "Application at HackerRank", "Level"],
    ["Strategic", "Remain the trusted standard for developer hiring in an AI world [5][6]", "Top management"],
    ["Tactical", "Launch detection (2023), Proctor Mode and AI Interviewer (2025), device detection (2026)", "Middle management / product heads"],
    ["Operational", "Release schedules (e.g. live by 23 April 2025), limited-availability pilots [7]", "First-line / team leads"],
    ["Contingency", "Limited-availability launches allow adjustment before full rollout [7]", "All levels"],
  ]));
  add(P("These plans form a **means–ends chain**, in which each lower-level plan is the means to the goal above it. The weakness is at the tactical level. Every tactical plan so far has been a new _control_, so the chain keeps producing more monitoring rather than a different way of reaching the strategic goal."));

  add(H2("4.5 Strategic Management Process (Unit II)"));
  add(P("Chandler (1962) defines strategy as determining long-term goals, adopting courses of action and allocating resources to achieve them [14]. HackerRank completed the first steps well: it identified the threat early and formulated a response quickly. The **evaluation** step shows that results have not matched the goal, since cheating continues [9][18][20]. The strategic management process therefore calls for **reformulating the strategy**, which is what Chapter 6 proposes."));

  add(H2("4.6 Corporate and Competitive Strategy (Unit II)"));
  add(P("**Corporate strategy:** HackerRank pursues **growth through concentration and product development**. It has stayed in its core industry and added AI features rather than diversifying or retrenching."));
  add(P("**Competitive strategy:** in Porter’s terms, HackerRank competes on **differentiation** [15]. Detection and proctoring are now offered by rivals too [9][16], so they provide only **competitive parity**. A differentiated position would come from being the first to measure AI-collaboration skill credibly."));

  add(H2("4.7 Organizational Structure and Design (Unit II)"));
  add(P("HackerRank’s internal organization chart is not public, so the following are **inferences from public information**:"));
  add(B([
    "**Departmentalization:** the offerings are presented as distinct product lines (Screen, Interview, Engage, SkillUp) [6][8], which suggests **product departmentalization**.",
    "**Centralization:** integrity features appear as a **shared, central capability** used by several products, such as Secure Mode and Proctor Mode [7][20].",
    "**Organic structure:** the quick response to GPT-4 and the use of limited-availability pilots are typical of an **organic** structure suited to a dynamic environment [13].",
    "**Geographic spread:** the Mountain View headquarters and the Bengaluru team [1][2] require coordination across time zones.",
  ]));

  add(H2("4.8 Managerial Skills, Roles and the Behavioral Approach (Unit I)"));
  add(P("**Katz’s skills** [12]: top management showed **conceptual skill** in recognising an industry-level threat early. Middle managers needed **human skill** to align product, sales and customer-success teams, and engineers needed **technical skill** to build the detection models. **Mintzberg’s roles** [12]: the CEO acted as **spokesperson** [3], **entrepreneur** (new AI products) and **disturbance handler**."));
  add(P("**Behavioral approach:** people’s perceptions decide whether a system is accepted. Proctoring relies on the behavioral effect that people act differently when observed, a theme related to the Hawthorne Studies [12]. Heavy surveillance can also make honest candidates feel distrusted. HackerRank’s own material admits that detection _“may flag legitimate fast coders”_ [21]."));

  // ================= Chapter 5 =================
  add(H1(5, "Evaluation of the Solution"));
  add(H2("5.1 Evaluation Scorecard"));
  add(P("HackerRank does not publish independently audited results, so the evaluation uses explicit criteria and states the evidence behind each rating. The ratings are the team’s judgement."));
  add(TABLE("Evaluation of HackerRank’s current approach", 5, [2200, 4539, 1400, 1500], [
    ["Criterion", "Evidence", "Rating", "Confidence"],
    ["Speed of initial response", "Detection launched about 3 months after GPT-4 [4][11]", "Strong", "High"],
    ["Problem actually solved?", "Cheating continues and new forms keep appearing [9][18][20]", "Weak", "High"],
    ["Detection accuracy", "85–93% precision, company-reported [4][21]; no independent audit found", "Uncertain", "Low"],
    ["Fairness to honest candidates", "Company admits possible false flags of “legitimate fast coders” [21]; no public appeal process found", "Weak", "Medium"],
    ["Efficiency (cost per credible signal)", "Each cycle adds monitoring layers: detection, proctoring, phone and screen-mirroring checks [3][7][20]", "Weak", "Medium"],
    ["Candidate experience and privacy", "Webcam monitoring and object detection collect personal data [20]; DPDP Act obligations [17]", "Concern", "Medium"],
    ["Strategic fit with AI-era work", "AI allowed fully only in live interviews; still restricted in screening [8]", "Partial", "High"],
    ["Competitive position", "Rivals offer similar integrity features [9][16]", "Parity", "Medium"],
  ]));

  add(H2("5.2 Why the Current Approach Remains Inefficient"));
  add(H3("5.2.1 It is a detection arms race"));
  add(P("Every control so far has been answered by a new way of cheating (Figure 5.1). Similarity checks were beaten by AI-generated code, AI detection pushed cheating onto second screens and phones, and webcam proctoring is now being extended to look for those devices [20], while stealth AI tools are marketed as undetectable [18][19]. In an arms race, the defender must pay continuously just to stand still."));
  add(FIGURE("fig7_arms_race.png", 470, 300, "The detection arms race in online technical assessment (team analysis based on [3], [7], [10], [11], [18]–[21])", 5));
  add(H3("5.2.2 Rising cost and false flags"));
  add(P("By HackerRank’s own figure of **85–93% precision** [21], roughly **7 to 15 of every 100 flagged attempts may be wrong**. As monitoring widens to phones, conversations and screen mirroring, there are more signals that can be misread, and each flag needs human review, which adds cost for recruiters. This is a loss of **efficiency** in the Unit I sense: more input (monitoring, review time) for the same or less output (credible signals)."));
  add(H3("5.2.3 It treats the symptom, not the root cause"));
  add(P("The root cause identified in Chapter 2 is **test design**: questions that AI can solve on its own. Detection and proctoring do not change the questions; they only try to stop candidates using the tool that solves them. Even HackerRank’s own report recommends moving away from algorithm-heavy tests [5], yet in screening tests AI remains restricted rather than designed for [8]."));
  add(H3("5.2.4 It conflicts with how developers now work"));
  add(P("Since 97% of developers use AI assistants [5], banning or limiting AI in screening measures a way of working that employers no longer need. This lowers **effectiveness**: the test is not measuring the right thing, however well it is policed."));
  add(H3("5.2.5 It damages candidate trust and raises privacy risk"));
  add(P("Webcam monitoring and object detection [20] require the collection of personal data. Under India’s Digital Personal Data Protection Act, 2023 [17], such processing needs a clear purpose and consent. Heavy surveillance also tells honest candidates that they are presumed guilty, which harms the free developer community on which HackerRank’s model depends."));

  add(H2("5.3 What the Current Approach Got Right"));
  add(B([
    "**Speed:** the early response shows strong conceptual skill at the top.",
    "**Fairness intent:** excluding demographics from detection models [3] and offering human review of replays [6].",
    "**Building blocks:** the AI-assisted IDE and AI Interviewer [6][8] already contain much of what an improved solution needs, so a better model does not have to start from scratch.",
  ]));

  add(H2("5.4 Overall Assessment"));
  add(P("In the Unit I terms of **efficiency** (doing things right) and **effectiveness** (doing the right things), HackerRank’s current approach is becoming **less efficient**, because each cycle costs more, and is only **partly effective**, because it still measures coding without AI in screening. The response was fast and well-intentioned, but it is a short-term fix to a long-term structural change. A different strategy is needed."));

  // ================= Chapter 6 =================
  add(H1(6, "Alternative / Improved Solutions Suggested by Students"));
  add(H2("6.1 The Core Idea: Permit AI, Redesign the Test"));
  add(P("The team proposes the **AI-Permitted Assessment Model (APAM)**. Instead of trying to catch candidates using AI, HackerRank should **allow AI openly in every assessment, including screening tests and interviews**, and **design the tasks so that AI alone cannot complete them well**. When AI use is permitted, using AI is no longer cheating, so most of the detection arms race disappears. What remains to verify is only that the right person took the test, which is a much simpler problem."));
  add(BOX("Why APAM is practical, not complex", [
    "APAM does not require new technology. HackerRank already has an AI-assisted IDE that runs in an “unguarded” mode in interviews, an AI Interviewer, question types such as RAG problems, and code-quality grading [6][7][8]. APAM extends what already works in live interviews to the screening stage, and changes **what is scored** rather than **what is watched**.",
  ], "EAF7F5", "2A9D8F"));

  add(H2("6.2 The Five Pillars of APAM"));
  add(FIGURE("fig8_apam_model.png", 610, 234, "The proposed AI-Permitted Assessment Model (team proposal)", 6));
  add(B([
    "**1. Open, logged AI:** every candidate gets the same built-in AI assistant. Because using it is allowed and recorded, there is little incentive to use a hidden second device.",
    "**2. AI-resistant tasks:** questions set inside a larger existing codebase, with ambiguous requirements or business constraints, so that judgement, not just code generation, is required.",
    "**3. Debug-the-AI:** candidates receive AI-generated code containing subtle errors and must find, explain and fix them, which tests the most important skill in AI-assisted work.",
    "**4. Process scoring:** the AI interaction log is scored. Did the candidate break the problem down, prompt clearly, test the output, and reject wrong suggestions?",
    "**5. Explain and extend:** a short viva, live or through the AI Interviewer, in which the candidate explains their own solution and then handles a change request. A candidate who did not understand their code cannot do this.",
  ]));
  add(P("**Light-touch integrity base:** identity verification and a single-device check replace continuous webcam surveillance. Monitoring is reduced to answering one question: is this the right person?"));

  add(H2("6.3 Current Approach versus APAM"));
  add(TABLE("Comparison of the current approach and the proposed model", 6, [2300, 3670, 3669], [
    ["Dimension", "Current approach (2023–26)", "Proposed APAM"],
    ["View of AI", "A threat to be detected and restricted", "A tool to be used openly and assessed"],
    ["What is measured", "Can the candidate code without AI?", "Can the candidate deliver correct, well-reasoned work with AI?"],
    ["Main integrity tool", "Behavioural detection, webcam proctoring, device detection", "Task design, process logs, explain-and-extend viva"],
    ["Cost trend", "Rising: new controls every cycle", "Falling: fewer controls, more reuse of questions"],
    ["False-flag risk", "7–15 per 100 flags (from 85–93% precision) [21]", "Low: AI use is not an offence"],
    ["Candidate experience", "Surveillance, suspicion", "Realistic, respectful"],
    ["Fit with real work", "Partial (AI only in live interviews) [8]", "Full: matches how 97% of developers work [5]"],
    ["Competitive position", "Parity with rivals [9][16]", "Differentiation: first credible AI-skills signal"],
  ]));

  add(H2("6.4 Sample Assessment Blueprint"));
  add(P("Table 6.2 shows how a 90-minute screening test could be structured under APAM. It is an illustrative design by the team, not an existing HackerRank product."));
  add(TABLE("Illustrative 90-minute APAM screening test (team design)", 6, [1100, 3200, 3039, 1100, 1200], [
    ["Part", "Task", "What it tests", "Time", "Weight"],
    ["A", "Extend a feature in a provided 1,500-line codebase, with AI allowed", "Reading unfamiliar code, judgement, integration", "35 min", "35%"],
    ["B", "Review and fix an AI-generated module with planted bugs", "Critical evaluation of AI output, testing", "20 min", "25%"],
    ["C", "Write tests and handle an edge-case requirement change", "Verification discipline, adaptability", "15 min", "15%"],
    ["D", "AI-led viva: explain the Part A design, then handle a change request", "Understanding and ownership of the work", "15 min", "20%"],
    ["—", "Process score from the AI interaction log", "Prompting, verifying, rejecting wrong output", "—", "5%"],
  ]));

  add(H2("6.5 AI-Collaboration Scoring Rubric"));
  add(TABLE("Proposed rubric for scoring AI collaboration (team design)", 6, [2400, 2400, 2400, 2439], [
    ["Criterion", "Weak (1)", "Competent (2)", "Strong (3)"],
    ["Problem decomposition", "Pastes the whole question into the AI", "Splits the task into a few steps", "Plans the steps first, then uses AI for specific parts"],
    ["Prompt quality", "Vague, repeated prompts", "Clear prompts with context", "Precise prompts with constraints and examples"],
    ["Verification", "Accepts output untested", "Runs the provided tests", "Writes own tests, checks edge cases"],
    ["Critical judgement", "Keeps incorrect AI code", "Fixes obvious errors", "Rejects or improves flawed suggestions with reasons"],
    ["Ownership (viva)", "Cannot explain the code", "Explains the main logic", "Explains trade-offs and adapts to a change quickly"],
  ]));

  add(H2("6.6 Implementation Plan using POSDCORB"));
  add(TABLE("Implementing APAM through the management functions", 6, [1700, 5239, 2700], [
    ["Function", "Action", "Responsible level"],
    ["Planning", "Set the strategic goal (“credible AI-era skill signals”); approve a three-phase roadmap (Table 6.5)", "Top management"],
    ["Organizing", "Create a cross-functional **APAM programme team** (assessment science, ML, product, customer success, legal) in a matrix structure", "Top and middle management"],
    ["Staffing", "Train content teams in AI-resistant question design; add assessment-science specialists", "Middle management / HR"],
    ["Directing", "CEO communicates the shift from policing to designing, internally and to customers", "Top management"],
    ["Coordinating", "Align Screen, Interview and SkillUp so candidates meet the same AI rules throughout", "Middle management"],
    ["Reporting", "Publish an annual integrity and validity report with independently audited metrics", "Top management"],
    ["Budgeting", "Re-allocate part of the detection and monitoring spend to question design and validation studies", "Top management / Finance"],
  ]));

  add(H2("6.7 Phased Roadmap and Performance Indicators"));
  add(TABLE("Three-phase roadmap for APAM", 6, [1500, 1500, 3639, 3000], [
    ["Phase", "Time frame", "Key actions", "Success indicators (proposed KPIs)"],
    ["1. Pilot", "0–6 months", "Run APAM tests alongside current tests with 10–20 volunteer customers; build the rubric and viva flow", "Correlation of APAM scores with interview outcomes; candidate satisfaction; recruiter review time"],
    ["2. Scale", "6–18 months", "Make APAM the default for new tests; offer AI-policy templates to employers; launch an appeal process for remaining flags", "Share of tests on APAM; flagged-session rate; customer renewal rate"],
    ["3. Lead", "18–36 months", "Publish an audited validity report; position “AI-collaboration score” as an industry benchmark", "Independent validity results; new-customer wins; brand perception"],
  ]));
  add(P("The indicators follow the Unit II distinction between **outcome goals**, such as renewal and validity, and **process goals**, such as the share of tests converted. No values are given because none are publicly available; they would be set during the pilot."));

  add(H2("6.8 Risks and Contingency Plan"));
  add(TABLE("Risks of APAM and contingency responses", 6, [3000, 3319, 3320], [
    ["Risk", "Likelihood / impact", "Contingency response"],
    ["Proxy test-taker (someone else sits the test)", "Medium / High", "Identity verification at start and before the viva; the viva itself exposes proxies"],
    ["Customers insist on “no-AI” tests", "Medium / Medium", "Keep a restricted mode as an option, but make APAM the default and share pilot evidence"],
    ["New AI models solve AI-resistant tasks", "High / Medium", "Test every question against current AI models before release; rotate questions quickly"],
    ["Longer test duration reduces completion", "Medium / Medium", "Keep the total at 90 minutes or less; allow a short version for high-volume roles"],
    ["Bias in scoring the AI logs", "Low / High", "Human calibration of the rubric; independent fairness audit"],
  ]));

  add(H2("6.9 Supporting Recommendations"));
  add(B([
    "**Independent audit** of any remaining detection models, with published false-positive rates (Reporting).",
    "**Transparent appeal process** for flagged candidates (behavioral approach, fairness).",
    "**AI-use policy templates** for employers, by role and seniority (planning, contingency approach).",
    "**Privacy by design:** minimal data retention, clear consent, and compliance with the DPDP Act, 2023 [17].",
  ]));

  // ================= Chapter 7 =================
  add(H1(7, "Key Learnings and Discussion"));
  add(H2("7.1 Theory–Practice Connection"));
  add(TABLE("Connecting classroom learning to the case", 7, [2400, 3700, 3539], [
    ["What we learned in class", "Where we saw it in the case", "What it helped us understand"],
    ["Contingency approach", "Guarded AI in tests vs. unguarded AI in interviews", "Choosing the right contingency variable matters; design beats supervision"],
    ["Systems approach", "Generative AI disrupted HackerRank’s outputs; monitoring hurt candidate experience", "Fixing one sub-system in isolation creates problems elsewhere"],
    ["Strategic management process", "Evaluation shows the goal is not being met", "Strategy must be reformulated when results fall short"],
    ["Efficiency vs. effectiveness", "More monitoring at higher cost; tests still measure the wrong skill", "A fix can be busy without being efficient or effective"],
    ["Competitive strategy", "Integrity features now offered by all rivals", "Parity is not differentiation; innovation must move to a new dimension"],
    ["POSDCORB", "Used to build the APAM implementation plan", "Management functions are a practical planning checklist"],
  ]));
  add(H2("7.2 Discussion"));
  add(P("**Technology changes the meaning of skill.** The central lesson is that HackerRank must decide _what skill is worth measuring_, not just how to stop cheating. When calculators became common, mathematics exams changed rather than banning calculators. Generative AI calls for the same shift in programming assessment."));
  add(P("**Policing has limits.** Each new control in the case was followed by a new workaround. Management problems caused by a structural change in the environment are rarely solved by adding more controls; they need a redesign of the system itself."));
  add(P("**Evidence matters.** Many figures in this field are reported by the companies themselves. Separating verified facts from company claims made our evaluation more credible and helped us recognise where the current approach falls short."));

  // ================= Chapter 8 =================
  add(H1(8, "Conclusion"));
  add(P("HackerRank faced an external, technology-driven threat to the core of its business when generative AI made it easy to submit AI-written answers in online coding tests. Management responded quickly, first with AI plagiarism detection (2023), then with AI proctoring (2025) and then with phone and screen-mirroring detection (2026). The evidence shows that the problem persists: cheating tools have become products, industry fraud rates are rising, and each new control is followed by a new workaround."));
  add(P("Using POME concepts, the study finds that the current approach treats the symptom (AI use) rather than the root cause (test design). This has locked HackerRank into an inefficient detection arms race with rising cost, false-flag risk and privacy concerns, while providing only competitive parity. The team therefore proposes the **AI-Permitted Assessment Model**: allow AI openly, design tasks that AI alone cannot complete, score the AI-collaboration process, and confirm understanding through a short explain-and-extend viva, on a light-touch integrity base. APAM reuses tools HackerRank already has, is practical to implement through the phased, POSDCORB-based plan in Chapter 6, and offers a path from parity to genuine differentiation."));
  add(P("**Future scope:** the next step would be to pilot APAM and measure whether its scores predict on-the-job performance better than the current tests. This could be tested through a study with recruiters and recent hires at Bengaluru technology firms."));

  const refs = [
    "Wikipedia, “HackerRank.” [Online]. Available: https://en.wikipedia.org/wiki/HackerRank (accessed Dec. 3, 2026).",
    "Built In, “HackerRank – Jobs and company profile.” [Online]. Available: https://builtin.com/company/hackerrank/jobs (accessed Dec. 3, 2026).",
    "HackerRank, “HackerRank launches groundbreaking AI-powered plagiarism detection system, setting a new standard for fairness in developer hiring,” PR Newswire, Mountain View, CA, Jun. 7, 2023. [Online]. Available: https://www.prnewswire.com/news-releases/hackerrank-launches-groundbreaking-ai-powered-plagiarism-detection-system-setting-a-new-standard-for-fairness-in-developer-hiring-301845182.html",
    "M. McDougall, “HackerRank launches AI-powered plagiarism detection,” HackerRank Blog, Jun. 7, 2023. [Online]. Available: https://www.hackerrank.com/blog/hackerrank-launches-ai-powered-plagiarism-detection/",
    "HackerRank, “2025 Developer Skills Report,” 2025. [Online]. Available: https://www.hackerrank.com/reports/developer-skills-report-2025",
    "M. McDougall, “HackerRank’s AI Day 2025 product launch recap,” HackerRank Blog, Mar. 13, 2025. [Online]. Available: https://www.hackerrank.com/blog/hackerranks-ai-day-2025-product-launch-recap/",
    "HackerRank Knowledge Base, “April 2025 release notes,” 2025. [Online]. Available: https://hackerrank-knowledge-base.help.usepylon.com/articles/5686123513-april-2025-release-notes",
    "HackerRank, “AI Add-on.” [Online]. Available: https://www.hackerrank.com/features/hiring/ai-add-on (accessed Dec. 3, 2026).",
    "CodeSignal, “CodeSignal detection systems identify and stop record-high cheating attempts as assessment fraud more than doubled in 2025,” press release, San Francisco, CA, Feb. 25, 2026. [Online]. Available: https://codesignal.com/newsroom/press-releases/codesignal-detection-systems-identify-and-stop-record-high-cheating-attempts-as-assessment-fraud-more-than-doubled-in-2025/",
    "OpenAI, “Introducing ChatGPT,” Nov. 30, 2022. [Online]. Available: https://openai.com/index/chatgpt/",
    "OpenAI, “GPT-4,” Mar. 14, 2023. [Online]. Available: https://openai.com/index/gpt-4-research/",
    "S. P. Robbins and M. Coulter, _Management_. Pearson Education; and HS251TA Unit I course notes, RV College of Engineering, 2026.",
    "S. P. Robbins and T. A. Judge, _Organizational Behavior_. Pearson Education (chapter “Foundations of Organization Structure”); and HS251TA Unit II course notes, RV College of Engineering, 2026.",
    "A. D. Chandler, _Strategy and Structure: Chapters in the History of the American Industrial Enterprise_. Cambridge, MA: MIT Press, 1962.",
    "M. E. Porter, _Competitive Strategy: Techniques for Analyzing Industries and Competitors_. New York: Free Press, 1980.",
    "G2, “HackerRank Developer Skills Platform – competitors and alternatives.” [Online]. Available: https://www.g2.com/products/hackerrank-developer-skills-platform/competitors/alternatives (accessed Dec. 3, 2026).",
    "Government of India, _The Digital Personal Data Protection Act, 2023_ (No. 22 of 2023), Ministry of Law and Justice, Aug. 11, 2023.",
    "J. Elias, “Meet the 21-year-old helping coders use AI to cheat in Google and other tech job interviews,” CNBC (via NBC New York), Mar. 9, 2025. [Online]. Available: https://www.nbcnewyork.com/news/business/money-report/meet-the-21-year-old-helping-coders-use-ai-to-cheat-in-google-and-other-tech-job-interviews/6178911/",
    "L. Ticong, “Cheating-as-a-Service: How one student is hacking tech hiring with AI,” eWeek, Mar. 12, 2025. [Online]. Available: https://www.eweek.com/news/tech-hiring-interviews-ai-hacks/",
    "HackerRank Knowledge Base, “April 2026 release notes,” 2026. [Online]. Available: https://hackerrank-knowledge-base.help.usepylon.com/articles/4368819843-april-2026-release-notes",
    "HackerRank, “Can Proctor Mode really detect ChatGPT? Inside HackerRank’s 2025 AI plagiarism engine.” [Online]. Available: https://www.hackerrank.com/writing/can-proctor-mode-detect-chatgpt-hackerrank-2025-ai-plagiarism-engine (accessed Dec. 3, 2026).",
  ];
  return { abstract, refs };
};
