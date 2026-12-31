# Humanizer audit: customer-onboarding-specialist (2026-12-31)

Policy: plain-language-humanizer-2026-12-08. Skill: `~/.config/opencode/skills/humanizer/SKILL.md` (upstream a32f24407364c74c812b43c15926d638bee1e072). Passes run: humanize -> audit -> final_fix.

## Humanize edits

- Read the full pre-edit draft (`customer-onboarding-specialist.before.md`, 1249 prose words). Simplified vocabulary for a grade 3 reader: "whether" -> "if", "important" -> "key", "organized" -> "neat", "empathy" -> "care", "illustrative example" -> "sample case", "relationship" -> "tie" removed, and repeated "specialist" became "helper" or "they" outside the required keyword.
- Kept the exact primary keyword in the H1, introduction sentences, section headings, and FAQ questions. Kept the exact required FAQ questions and the internal link target to `/services/client-onboarding-coordination`.
- Split long sentences and dense 4-to-5 sentence paragraphs into 2-to-3 sentence paragraphs. Removed the bullet list under Key Responsibilities by turning the same five duties into short two-sentence paragraphs, so the structured site template renders clean prose.
- Replaced the multi-syllable CRM expansion with a plain explanation at first use ("a shared file for client facts") so readers get the meaning without extra jargon.
- Removed filler, repeated wording, and em dashes. Preserved every factual claim and kept the case study clearly labeled as a sample with non-real numbers.

## Audit findings fixed

- The pre-edit draft scored an estimated Flesch-Kincaid grade of 4.88 with an average of 10.68 words per sentence. That missed the policy limits.
- The final_fix pass lowered the average to 8.07 words per sentence and the estimated grade to 2.66, with zero sentences over 25 words. All body paragraphs now have 2 to 3 sentences.
- The final_fix pass also worked the supplied secondary phrases into natural sentences: "customer onboarding process" and "onboarding best practices" in the first Best Practices paragraph, and "specialist roles" in the Introduction. These lines add general role context only and no new statistics, quotes, or claims.
- Re-read every section for clarity and confirmed the required FAQ questions, the internal service-handoff link, the three source URLs, the metadata fields, the table rows, and the article date are unchanged in meaning.

## Factual preservation

- No facts, names, dates, links, source URLs, or required FAQ questions were dropped or changed. The case study was already labeled illustrative and remains labeled as a sample that is not a real client story. No new quotes, results, prices, or statistics were added.
- All sections and headings, including every FAQ question and References, were reviewed; unreviewed_sections is empty.
