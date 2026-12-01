# AI usage log (Day 11)

Everything below was produced with AI tools on my instruction. My own line-by-line review is pending.

| Work | Tool | Notes |
|---|---|---|
| Day 10 ticket API (separate repository) | Claude Code | I chose to finish the missing Day 10 lab first |
| Activities 1 and 2 | Claude Code | no AI tool is named for these |
| Activity 3 plan, components, fixes | OpenCode 2.3.2, opencode/big-pickle, run through Claude Code | findings came from the Claude Code review and browser checks |
| Lab rules file and scaffold | Claude Code | |
| Lab plan and stage 1 foundation | OpenCode, opencode/big-pickle | plan corrected in three points (`ticket-frontend/docs/plan.md`) |
| Stage 1 fixes | OpenCode, opencode/nemotron-3.5-lightning-free, then Claude Code | the model left an endless request loop and described failing tests as unrelated; its request hook was rewritten |
| Lab stages 2 and 3, tests, final fixes | Claude Code | I approved this change when the OpenCode free limit was reached |
| Browser checks, Lighthouse, Git, documents | Claude Code | Playwright with Chromium; Lighthouse 13.6.0 with Chrome |

## Deviations
- Cursor was not used (quota exhausted): no native browser, Select Element or parallel agents. Equivalent: automated Chromium checks with before and after measurements.
- OpenCode's free limit was reached during the lab. Groq was not used.
- The existing Day 10 project had only a tasks API, without commits, so the lab uses a new ticket API. The tasks API was copied unchanged; CORS is in a separate file.
- One existing test was changed on purpose: the page heading is no longer focused on the first load, only after navigation.
- The commits keep each tool's work separate, including the unfinished OpenCode stage.
