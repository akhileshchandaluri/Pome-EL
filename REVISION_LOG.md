# Revision log: POME EL Phase 2, HackerRank case study

Revision date: 3 December 2026. Files: `POME_EL_HackerRank_Case_Study.docx` / `.pdf` (30 pages) and `POME_EL_HackerRank_Presentation.pptx` (22 slides).

## Length
| Part | Pages |
|---|---|
| Front matter (cover, certificate, abstract, contents, lists) | 5 |
| Chapters 1–8 (body) | 21 |
| References | 3 |
| Appendix | 1 |

The body is about one page over the 18–20 target. The extra length comes from the tables that the revision requires: evaluation criteria, the metric-by-metric detection table, the gap analysis, and the pilot KPIs. Each chapter starts on a new page, as in the template.

## Audit fixes
| Item | Change made |
|---|---|
| A. Abstract | "Generative AI broke that promise" removed. The abstract now frames the problem as pressure on validity, reliability and relevance, and makes no claim of business-model failure. |
| B. §2.2 | States that new controls are *consistent with* an evolving threat but do not prove earlier controls were bypassed. Each type of evidence now carries its limitation. |
| C. §2.4 | The table now separates *documented evidence* from *potential risk (team assessment)*, followed by a labelled interpretation. The report states that no source shows lost customers or revenue. |
| D. §3.1 | The "Decision level" column and all claims about internal decision-makers are removed. Public actions (table) are now kept separate from the team's interpretation (paragraph). |
| E. §5.2.2 → §5.3.2 | "85–93% precision" and "7–15 per 100" are removed. The report now uses the knowledge-base figure: 85% **precision**, meaning "flagged sessions are correct 85% of the time", so about 15 in 100 flags are incorrect. The 2023 "93% accuracy" is shown as a different metric and is not combined with it. Recall, false-positive rate, subgroup error rates and audit status are listed as not reported (Table 5.3). |
| F. §5.4 → §5.1–5.2 | Evaluation criteria (validity, reliability, integrity accuracy, fairness, efficiency, proportionality, relevance) are now defined from testing standards and selection research. The scorecard adds an evidence-strength column and is labelled as team interpretation. |
| G. Ch 8 | "Inefficient detection arms race" is replaced by measured wording. The conclusion states that APAM's benefits are untested. |

## AI-assisted assessment facts corrected
- **Removed** the claim that AI is restricted in screening tests and allowed only in interviews.
- **Added**, as current offerings (AI Add-on):
  - per-section *No AI / Guarded (default) / Unguarded* settings, configured by the employer
  - Agent Mode and inline completions in unguarded mode only
  - an AI transcript in reports, on by default
  - the AI Fluency grade (A/B/C/NA) for Projects questions, which requires Advanced Evaluation and Proctor Mode, introduced January 2026 and moved to IDE activity in July 2026
  - project and code-repository questions
  - Chakra AI interviewer, generally available October 2026
- **Added** Table 3.2, which shows the status of each capability (offered, limited availability, generally available).
- **Added** July 2026 gaze detection (limited availability) to the integrity track.

## APAM repositioned
"Permit AI openly" is no longer proposed as new, because HackerRank already offers it. APAM now adds five components not found in the public documentation:
1. role-based AI defaults
2. pre-release AI-solvability testing
3. seeded-defect review tasks
4. an explain-and-extend link from the screening test to the interview
5. validation and governance (published validity and error data, audit, appeals)

These rest on a foundation of risk-triggered integrity. Table 6.1 maps each component to what exists today and to the gap it fills. The chapter also covers:
- the candidate workflow
- the blueprint and rubric (the rubric builds on AI Fluency's three dimensions)
- the POSDCORB implementation plan
- technical, operational, financial and privacy considerations
- the pilot design, eight KPIs and a decision rule

None of the claims about cost, false flags or cheating reduction is presented as certain; they are hypotheses for the pilot.

## POME analysis (Chapter 4)
- Each concept (contingency, systems, POSDCORB, planning and decision-making, strategic management process, industry analysis, competitive strategy) now follows the same pattern: principle → documented action → why it applies → evaluation → limitations.
- SWOT and Five Forces are labelled as team judgements.
- Removed:
  - the Hawthorne link
  - the Katz and Mintzberg claims about internal skills
  - the inferred organisation-structure section

## Methodology
Stated once in §1.7: a qualitative, secondary-source study with no primary data. The scope section explains that internal decisions are not attributed to managers or levels.

## DPDP
Verified against the PIB backgrounder (17 Nov 2025) and India Briefing:
- The Rules were notified on 14 November 2025, with an 18-month phased compliance period.
- The Board provisions applied immediately.
- The consent-manager rules apply after 12 months.
- The core fiduciary duties (notice, consent, security safeguards, retention) apply after 18 months, which the report calculates as about May 2027.

The discussion is kept to one paragraph and does not allege non-compliance.

## References
- Rebuilt as 35 IEEE-style entries, numbered in order of first citation (the numbering is generated automatically).
- **Removed:** Wikipedia and Built In (both tertiary), and the old [21], a HackerRank marketing page. The old [21] is replaced by the AI Plagiarism Detection knowledge-base article.
- **Company facts** now come from the HackerRank About page, the Y Combinator directory and TechCrunch (2018 funding, 2019 Mimir acquisition).
- **Old [12] and [13]:**
  - Robbins & Coulter, *Management* (Pearson), is cited without an edition, because the course notes do not state one.
  - Robbins & Judge OB is dropped (no longer used).
  - The course notes have their own entry.
- **Added:**
  - academic sources: Messick (1995); Schmidt & Hunter (1998); AERA/APA/NCME *Standards* (2014)
  - knowledge-base articles: AI-Assisted Tests, AI Fluency
  - January and July 2026 release notes
  - the July 2026 HackerRank blog
  - TechCrunch (Oct 2026)
  - PIB and India Briefing
- **Labelled:** survey findings (company-run, n = 13,732, 102 countries, not random) and CodeSignal data (competitor-reported, one platform).

## Tables, figures and layout
- **Table helper:**
  - thin grey borders, a navy header with a heavier bottom rule
  - a shaded total row
  - wider cell padding, 10-pt text, fixed column widths
  - per-column alignment
  - real bullet lists in SWOT cells
  - repeating header rows; rows never split across pages
- **Tables removed:** the hypothetical-illustration box and the old comparison table containing the 7–15 figure.
- **Figures:**
  - the timeline is redrawn as a three-lane chart (environment / integrity track / AI-permitted track)
  - the "arms race" is renamed the "detection–evasion cycle (team interpretation)"
  - the APAM figure is redrawn around the five additions and the existing foundation
  - citation numbers are removed from inside images
  - the CodeSignal chart and the three-stage figure are dropped as redundant
- **Appendix:** now contains verbatim extracts from primary sources (Table A.1) and a source list for each figure (Table A.2).
- **Layout fix:** chapter headings use page-break-before, which removed a blank page.
- **Checks:** a page-by-page visual check of the PDF and the docx validator both passed.

## Presentation
The deck was rebuilt to match the report, and its citation numbers are taken from the report's reference list:
- two-track response
- correct AI-assisted test facts
- measured problem statement
- evaluation criteria
- the precision explanation
- APAM gap table
- pilot and decision rule

## Information you need to supply
1. **Team details:** student names and USNs (cover table and certificate, `NAME1 (USN)`…), mentor names, and the department name (cover: `DEPARTMENT OF ____`).
2. **Signatures** of the mentor(s) and Head of Department on the certificate.
3. **Academic year:** confirm "2026–27" on the cover. The template shows 2025–26 on the cover but 2026–2027 in the certificate.
4. **Course textbook edition:** the edition and year of the Robbins & Coulter *Management* text your course uses, if your faculty wants them in reference [26].
5. **Any primary evidence** you genuinely hold (e.g. a real conversation with a HackerRank employee or user). If none, leave the methodology as written.
6. **Your faculty's length rule:** whether the 18–20 pages covers the body only or the whole document. If it is the whole document, tell me which sections to shorten.
