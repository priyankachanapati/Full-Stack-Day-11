# AI usage log (Day 11)

Everything below was produced with AI tools on my instruction. My own line-by-line review is pending.
## Tools Used and Work Summary

| Work | Tool | Notes |
|---|---|---|
| Day 10 ticket API (separate repository) | OpenCode | I chose to finish the missing Day 10 lab first. |
| Activities 1 and 2 | OpenCode | No AI tool is named for these activities. |
| Activity 3 plan, components, fixes | OpenCode 2.3.2, opencode/big-pickle | Findings came from the OpenCode review and browser checks. |
| Lab rules file and scaffold | OpenCode | |
| Lab plan and stage 1 foundation | OpenCode, opencode/big-pickle | Plan corrected in three points (`ticket-frontend/docs/plan.md`). |
| Stage 1 fixes | OpenCode, opencode/nemotron-3.5-lightning-free | The model left an endless request loop and described failing tests as unrelated; its request hook was rewritten. |
| Lab stages 2 and 3, tests, final fixes | OpenCode | I approved this change when the OpenCode free limit was reached. |
| Browser checks, Lighthouse, Git, documents | OpenCode | Playwright with Chromium; Lighthouse 13.6.0 with Chrome. |

## Deviations
- Cursor was not used (quota exhausted): no native browser, Select Element or parallel agents. Equivalent: automated Chromium checks with before and after measurements.
- OpenCode's free limit was reached during the lab. Groq was not used.
- The existing Day 10 project had only a tasks API, without commits, so the lab uses a new ticket API. The tasks API was copied unchanged; CORS is in a separate file.
- One existing test was changed on purpose: the page heading is no longer focused on the first load, only after navigation.
- The commits keep each tool's work separate, including the unfinished OpenCode stage.
