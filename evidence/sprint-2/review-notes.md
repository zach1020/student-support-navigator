# Sprint 2 evidence record

Implemented and verified November 16, 2026 (America/Chicago), after the November 15 deadline. Sprint window: November 9–15. No earlier completion dates, story points, velocity, daily meetings or burndown are inferred.

## Adaptation from Sprint 1

Jessie Walker's November 13 Sprint 1 feedback (Canvas assignment 43058252) awarded 94/100 and requested broader validation, a more specific contribution statement, and coordination of Hub integration/scope. It explicitly said instructor approval of the alternative tracker was not documented. Owner selection of GitHub Projects remains distinct from instructor approval.

Extend the shared catalog/controller instead of duplicating per-scenario navigation. Add explicit active-scenario state so Restart returns to G1 or A1 rather than always C1. Validate all three roots. Preserve SRS v1.0 IDs and referral-only boundaries. Prioritize integration decisions and remaining quality checks ahead of optional visuals.

## Automated evidence

32 tests passed, 0 failed, November 16. See unit-tests.txt. Includes the 15 Sprint 1 tests and 17 added checks. Ten new route cases cover nine new distinct outcomes, including both No and Not sure for G2. New tests cover scenario switching, restart, fallback, restored answers, changed branches and invalid scenario selection. Automated controller tests do not establish complete UI or accessibility conformance.

## Chrome walkthrough

Local HTTP demonstration on macOS, November 16:
- Registration -> Account hold -> Not sure reached R-G4 with registration-hold and registration-service links.
- Restart returned to G1 with no selected answer and Back disabled.
- Academic support -> Understanding course material, using Space, Tab and Enter, reached A2. Both reached R-A5 and the directory/tutoring links.
- Back restored Both (checked property verified true); uncovered issue reached fallback with all navigation controls.
- Reload returned to the three-scenario initial screen.
- Measured innerWidth/scrollWidth: 375/375 on A1 and R-A5; 1280/1280 on R-A5. This is sampled responsive evidence, not an all-screen audit.
- Heading focus moved to H1; labels and radio groups appeared in the accessibility tree. Console query returned no warnings/errors.
- Screen-reader, Firefox, formal contrast audit, full keyboard traversal of each scenario, measured browser transition latency and network/privacy audit remain pending.

## Content review

Five new public resources checked for availability and relevance November 16: RES-04 registration holds, RES-05 waitlist, RES-07 Writing Center, RES-08 success coaching, RES-09 SLAC. Source URLs are in src/content.js. Authenticated systems, bookings, subject eligibility and service availability were not exercised. The other six resources retain their November 8 review date and require a final recheck.

## Unresolved dependencies

Issue #9 remains open: approved scenario count, real Hub interface, Team 1 ID catalog, simulated case-status requirements, tracker approval and instructor access. Do not invent the Hub contract or claim the local RES IDs are Team 1 IDs. The November 13 instructor feedback confirms access to PR #8 and test evidence at that time; current access to the new branch still needs verification.

## Review and publication status

The work is a review candidate on codex/sprint-2-review. Original issues remain open until accepted; no merge or Canvas submission is claimed. The guide was subsequently supplied as a DOCX and reviewed on November 16. Packet version 1.1 adds a decision log and ranked, bounded follow-up tasks. No Sprint 2 rubric control was exposed on the assignment page; rubric review remains a pre-submission check.
