# Humanizer audit: customer-success-coordinator (2026-12-30)

Passes: humanize -> audit -> final_fix. Skill: `~/.config/opencode/skills/humanizer/SKILL.md` (upstream a32f24407364c74c812b43c15926d638bee1e072). Policy: plain-language-humanizer-2026-12-08.

## Humanize edits

- Rewrote the 2026-12-30 first full draft in simpler words for a grade 3 reading level. Common multi-syllable wording became short plain words: "customer" usually became "client", "company" became "firm", "product" and "service" often became "tool", "follow-ups" became "next steps", "communication" became "plain talk", and "organization" became "good habits".
- Kept the exact customer success coordinator keyword in the H1, section headings, and FAQ questions. Explained CRM as a tool that stores client notes at first use.
- Removed filler, repeated phrasing, and long clauses. Every body paragraph now has 2 to 3 sentences. No em dashes or en dashes appear in the body.
- Replaced vague phrases ("a sense of the market", "one such page", "as noted above" is retained only where it points to the Baltimore remote search paragraph) with shorter direct wording. Kept the labels "sample goal" and "sample" for the illustrative one-business-day email target so it cannot be read as a measured benchmark.
- Left all link targets, frontmatter fields, source URLs, table rows, FAQ answers, and metadata unchanged in meaning.

## Audit findings fixed

- First simplified pass scored an estimated Flesch-Kincaid grade of 7.01 and averaged 11.9 words per sentence because of long words and clauses. A second rewrite brought it to grade 3.64, average 11.95 words, and zero sentences over 25 words. Final trims and a precision fix to the O*NET email sentence produced grade 3.62, average 11.96 words, and zero long sentences.
- Fixed an inaccurate plain word in the draft: "high school sheet" was replaced with "high school diploma" in both the body and the FAQ so the BLS claim stays accurate.
- Checked every factual sentence against BLS, O*NET, or the job-search pages provided in the assigned brief. BLS supports the skills list, high school diploma, short-term training context, work-from-home possibility, set shifts, and advancement to supervisory roles. O*NET supports record keeping, follow-up checks, CRM/email/spreadsheet/chat tool use, and the daily email figure ("most" reflects the published 83% every-day response).
- The role comparison with a customer success manager is labeled as a general tendency ("often", "can blur") and remains career guidance rather than a measured statistic. The networking suggestions are advice, not claims of fact.
- Final word count in the Humanizer metric is 1,172 prose words, inside the 950-1,450 target. The 13 Markdown headings, 5 table rows, 3 job-search links, internal QBR preparation link, 5 FAQ answers, and 5 reference entries are all preserved.

## Factual preservation

- BLS OOH Customer Service Representatives page (last modified October 29, 2026) was fetched on 2026-12-30 and checked for median pay, outlook, skills, training, work-from-home possibility, and advancement.
- O*NET OnLine profile 43-4051.00 (updated 2026) was fetched on 2026-12-30 and checked for tasks, software, and work context.
- The three job-board search URLs come from the assigned SERP evidence observed 2026-12-08. Automated fetches returned 429/403 on 2026-12-30, so the article cites them only as job-search pages and does not use live counts from them.
