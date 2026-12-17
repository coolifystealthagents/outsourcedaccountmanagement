# Humanizer audit — software-crm-customer-relationship-management (2026-12-17)

Passes: humanize -> audit -> final_fix. Skill: ~/.config/opencode/skills/humanizer/SKILL.md (upstream a32f24407364c74c812b43c15926d638bee1e072).

## Humanize edits
- Split every paragraph that ran past three sentences at a natural idea boundary. This covered the rep-call example, the vendor overview sentences, the table note, the shared-inbox reply example, the QBR handoff, the renewal view, all five trends paragraphs, all five choosing paragraphs, and all four longer FAQ answers. Each body paragraph now holds two or three short sentences.
- Removed filler lead-ins that added no fact: "The value is easy to see.", "AI is a big part of CRM news.", and the "Data care stays key." opener (the word "key" as an adjective is a Humanizer tell).
- Cut the vague summary closer "Steady care helps a firm grow." from the renewal paragraph so the point ends on the concrete planning step.
- Changed "meets" to "meetings" for natural wording in the activity-history paragraph.
- Kept the exact metadata title and description, all six outline headings, the customer QBR preparation link, the comparison table facts, the illustrative-only labels, and all six source URLs.

## Audit findings fixed
- Checked every body paragraph and every FAQ answer in the Markdown article and the rendered content JSON. The longest paragraph is now three sentences.
- Verified short, familiar words throughout. The required phrases "software crm customer relationship management", "CRM software", "customer management", and "business growth" still appear naturally.
- Verified every sentence stays under 25 words and both illustrative labels remain attached to the rep example and the one-day setup estimate.
- Final check: 1,243 words, estimated grade 3.03, average sentence length 8.12 words, no sentence over 25 words.

## Final check
- Plain-language review completed on the whole article and every section in order.
- Facts preserved: vendor features and trial terms from Salesforce, HubSpot, Microsoft Learn, Zoho, Pipedrive, and Freshworks pages accessed 2026-12-17; Freshsales $9 start plan; Zoho 350K+ firms; Pipedrive 500+ app links; HubSpot 14-day trial.
- Heading order, metadata, table, link targets, and references unchanged.
