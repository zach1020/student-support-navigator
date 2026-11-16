# Student Support Navigator

CS 5391 solo project by Zachary Bohl. Sprint 2 extends SRS v1.0 to all three scenarios: eight questions, fifteen referrals, and shared fallback help. The extension was implemented and verified on November 16, 2026, after the November 15 deadline.

## Run and test

Requires Python 3 to serve files and Node.js 18+ for tests. No package installation is needed.

```sh
python3 -m http.server 5391 --bind 127.0.0.1
# Open http://127.0.0.1:5391
node --test tests/*.test.js
```

ES modules must be served over HTTP; opening index.html directly as a file is unsupported.

## Architecture

- `src/content.js`: SRS question IDs, routing, referrals, and official resource URLs.
- `src/controller.js`: in-memory navigation history and a graph validator.
- `src/app.js`: accessible form rendering and navigation controls.
- `tests/sprint2.test.js`: registration and academic routes, scenario switching, active-scenario restart, and fallback.
- `tests/navigation.test.js`: six referral routes, history, reset, fallback, invalid input, catalog structure, and resource references.
- `evidence/sprint-1/`: test output, walkthrough screenshots, backlog snapshot and review notes.

There is no server application, analytics, answer storage, or university API integration. External links open in separate tabs with no answer values attached. The local HTTP server serves static assets only.

## Sprint 1 acceptance

Issue #1 is complete when a fictional student can choose Canvas support, answer C1 No, receive R-C1 and open RES-01; code is versioned, tests pass, and screenshots and reproduction steps are recorded. The increment additionally implements all six Canvas outcomes and shared navigation. This does not complete all SRS requirements.

## Known limits

Hub integration, Team 1 resource-ID mapping, and simulated case-status tracking remain unresolved. Instructor feedback requests clarification of the reduced scenario scope; the charter and SRS feedback use different wording. Firefox, screen-reader, exact 375/1280 viewport, and measured browser transition-time checks remain pending. No hosted deployment is claimed. Private repository access must be arranged for the instructor.

## Demonstration

1. Start the server and open the initial screen.
2. Select Canvas access or missing course, choose No, and Continue. Expect Get help signing in with ITAC.
3. Back restores No at C1; Restart clears it.
4. Choose Yes at C1, No at C2, Not sure at C4. Expect Check your official enrollment.
5. Back twice restores C2 No. Change to Yes. Expect C3 with no answer selected.
6. Choose My issue is not covered. Expect general support with Back, Restart and Return to Scenarios.
7. Reload. Expect the initial scenario-selection screen.

## Sprint 2 review

See `evidence/sprint-2/review-notes.md` for verified results, limitations and final-sprint priorities. Run `node --test tests/*.test.js`: 32 tests pass. This branch is a review candidate; it does not establish instructor approval or completed Hub integration.
