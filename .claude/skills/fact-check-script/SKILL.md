---
name: fact-check-script
description: Check the factual claims in a video script before animating it, and propose corrected narration. Use when the user asks to fact-check, verify or review a script, or before producing any explainer that states facts, numbers, comparisons or product claims.
---

# Fact check a script

1. List every checkable claim with its line number. Include implied claims, such as what a visual metaphor suggests.
2. Check the claims the argument depends on first. Look for absolutes ("none", "every", "only"), comparisons with competitors, mechanisms, numbers, dates, privacy or safety claims, and anything that may have changed recently.
3. Prefer primary sources and read the page. A search summary alone is weak evidence.
4. Write `docs/<TOPIC>_FACT_CHECK.md`:
   - the date checked
   - for each claim: verdict (right, wrong, overstated, out of date, opinion, not checked), what the evidence says, and a link
   - how each source was seen: **[opened]**, **[search]** or **[not checked]**
   - what the findings mean for the video's main argument
5. Write the proposed narration to `inputs/<topic>.corrected.md`. Leave the original unchanged. Keep claims you could not check visible in the report, even if the rewrite keeps them.
6. Tell the user the most serious problems first and wait for approval before animating.

Keep the report while the video is in production. Once it is published, delete it: the repo keeps only `docs/reference/` (guides that apply to every video); a published video's title, description, shorts and subtitles are archived outside the repo.
