# Humanizer audit: account-planning-in-salesforce (2026-12-19)

Passes: humanize -> audit -> final_fix. Skill: `~/.config/opencode/skills/humanizer/SKILL.md` (upstream a32f24407364c74c812b43c15926d638bee1e072). Policy: plain-language-humanizer-2026-12-08.

## Humanize edits

- Cut one-line closers and restated points, such as "The dashboard helps in three ways" and "A plan stuck in a slide deck goes stale fast" padding, and kept the concrete advice.
- Removed the forced "It shows problems early... It keeps the team... And it gives leaders..." triad and replaced it with two direct sentences that keep all three benefits.
- Replaced "The fix is to keep the plan in Salesforce" and other staged lead-ins with plain directions.
- Shortened the step labels and removed filler sentences ("Now put the plan where the work happens", "Write the rule down so the choice stays fair") while keeping every step and Salesforce feature.
- Used contractions where they sound natural ("You'll", "you're") and kept straight quotes. There are no em dashes or en dashes in the body.
- Kept one labeled illustrative example in Step 3 ("This is a sample") so no invented figures read as measured data.
- Split five paragraphs that ran past three sentences at natural idea boundaries: Steps 1, 3, 4, and 6, and the account health handoff paragraph. Every body paragraph now holds at most three short sentences, with all wording, the inline link, and the sample label preserved.

## Audit findings fixed

- First pass ran long on syllables (grade 4.42). Replaced longer words with plain ones ("client", "scores", "tools", "deals", "each", "all", "set date") and trimmed sentences to reach estimated grade 3.19, average 8.94 words per sentence, and zero sentences over 25 words.
- Checked the full Markdown source, frontmatter, headings, table, FAQ, and references. All six outline H2s, the required table headers (Step, Description, Salesforce Feature), the exact Salesforce internal link URL, metadata title and description, and both source URLs are preserved.
- Verified factual claims against Salesforce Sales Cloud page (account plans, mutual account plans, reports and dashboards) and Salesforce Trailhead Reports & Dashboards module. The FAQ states Salesforce does not list a single built-in "Account Plan KPI dashboard" product, so the article teaches a dashboard built from reports.
- Final word count: 983 prose words in the humanizer metric (1,197 words including headings and table), inside the 800-1,200 target.

## 2026-12-29 refresh note

- Resumed the reviewed 2026-12-19 saved article at commit fdc25402d11ae204b7c5a946fd570d0a4908ccab and reconciled it with the production branch. Prose, headings, table, FAQs, links, and facts are unchanged from the reviewed fdc2540 text.
- Refreshed frontmatter dates, References checked date, and structured source access dates to 2026-12-29 after rechecking the Salesforce Sales Cloud, Trailhead Reports & Dashboards, and internal account health monitoring URLs (all HTTP 200 on 2026-12-29). Updated final_sha256 to the refreshed Markdown hash.
