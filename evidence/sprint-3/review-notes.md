# Sprint 3 review and testing evidence

Date: November 22, 2026, America/Denver (same calendar date in Central time).
Baseline: 7cd997fb0baff59684e55a52d2930d6396595611, PR #11. Tracker: GitHub Issues and pull requests.

## Scope and requirements

The standalone browser increment implements SRS v1.0 / SDD v1.0's three scenarios, eight questions, fifteen referrals and shared fallback. The user confirmed this remains a solo project. No Hub API, Team 1 identifiers, simulated case status or scope approval has been invented. Issue #9 remains the dependency record.

Reviewed SDD v1.0 (November 1), Sprint 2 evidence and current implementation. FR-01–05 / US-01–03 map to the catalog and referral routes; FR-06–09 / US-04 map to the history stack; FR-10–11 and FR-16 / US-05 map to restart, home and reload; FR-12–15 / US-06 map to fallback. NFR-01–04/08 require accessibility and compatibility checks; NFR-05–07 cover performance, privacy and maintainability; NFR-09–10 cover resources and catalog integrity. Requirements labels follow the SDD traceability table.

## Instructor feedback and response

November 20 Sprint 2 feedback: 92/100. The instructor requested Hub/scope decisions, tracker clarification, completed review/merge, broader accessibility/compatibility testing, per-scenario acceptance and embedded demonstration evidence. This sprint adds review fixes, reproducible tests, route results and screenshots. GitHub remains the owner's chosen tracker; instructor acceptance is not established by that choice. PR #11 was open, draft and unmerged when inspected, with no submitted reviews. Integration and final acceptance remain unresolved.

Canvas Sprint 3 assignment 43058258 confirms November 22 at 11:59 PM CT. The linked Definition of Done & Code Review Checklist, file 412358023, was downloaded and read. No Sprint 3 rubric control or rubric criteria were exposed in the assignment page or its grade row; rubric verification remains a submission check. Prior grading feedback is not substituted for the Sprint 3 rubric.

## Assisted code review and fixes

Reviewed src/content.js, src/controller.js, src/app.js, tests, package.json and index.html against the SDD and course checklist. This is assisted source review, not an independent teammate approval.

- CR-01: choose accepted inherited array property names and string indices; invalid selection could alter history. Require a nonnegative integer, with a state-preservation regression.
- CR-02: destination lookup accepted inherited object properties. Require an own catalog property; a toString target now reaches reversible fallback.
- CR-03: the validator did not reject cross-scenario edges, broken resource references, malformed choices, blank titles/actions or invalid resource URLs. Add diagnostics and failure fixtures. Scenario ownership uses the existing SRS C/G/A identifier convention.
- CR-04: a Not sure fallback could mask a missing explicit uncovered-issue option. Require the labeled option. The first new test run exposed this gap; it was fixed before the final passing run.
- Add npm run validate as a reproducible catalog gate. Update README and sprint badge. No application dependency was added.

Existing view/controller/catalog separation remains intact. Back restores the actual selected answer; popped history stays discarded. Resource rendering uses textContent, official static URLs and noopener noreferrer. Static inspection found no fetch, XHR, analytics, storage or cookie writes in the application. This is not a runtime network audit.

## Executed checks

Environment: macOS 27.2.1 arm64; Node 24.22.3; installed Chrome 157.0.8103.79; local static server at 127.0.0.1:5393.

- Baseline: 32 tests passed. Final: 49 tests passed, zero failed, skipped or cancelled. See unit-tests.txt and tests/sprint3.test.js. Seventeen new tests cover review regressions and catalog failure conditions.
- Catalog CLI passes on the committed content. Run node scripts/validate.mjs.
- Chrome: 16 route cases pass, covering all 15 distinct referrals, including both No and Not sure at G2. Expected and actual headings are in browser-routes.json. Screenshots show Canvas R-C1, registration R-G4 and academic R-A5.
- At 375 x 900, all 25 distinct screens (selection, eight questions, fifteen referrals, fallback) have scrollWidth no greater than innerWidth. At 1280 x 900, the three scenario roots have no horizontal overflow. See responsive.json and keyboard.json. The full desktop matrix is still planned.
- Keyboard activation with Enter/Space works for all three roots, uncovered-issue fallback, Back, Restart and Return to Scenarios. Back restores the uncovered-issue selection; Restart clears selection, disables Back and focuses H1. This is targeted keyboard activation, not a complete sequential Tab-order audit.
- Academic A2 Back restores Both (index 2) and focuses H1. Reload returns to scenario selection. Chrome's captured console query returned no warnings or errors.
- Eleven official resource pages were retrieved and reviewed for relevance; see resource-review.json. Search-service retrieval may use cached page content. Authenticated services, bookings, current availability and live end-to-end link clicks were not exercised.

## Known limits and release decision

Ready to begin formal testing of the standalone increment. Not accepted as a completed Hub-integrated product. No independent human review, merge, stakeholder acceptance, team approval or Canvas submission is implied by passing tests.

Deferred: Firefox, screen-reader announcements, full Tab order, browser timing against the one-second target, runtime network/storage audit, all-screen desktop checks and final live resource checks. The SDD promises duplicate-ID diagnostics; the JavaScript object representation cannot detect an overwritten source key after construction. A future catalog loader or source lint gate must reject duplicates. Current graph validation passes; no duplicate key was observed during source review. Review dates are in the evidence manifest, not individual resource tuples; scenario descriptions are provided in UI text rather than separate catalog fields.

## Formal testing handoff

Owner: Zachary Bohl. November 23: establish a test baseline and record scope/Hub decisions in #9. If the contract remains unavailable, explicitly exclude Hub integration from the standalone test scope rather than simulate acceptance. November 23–25: run Chrome and Firefox acceptance cases for all routes, navigation and invalid content. November 25–26: complete keyboard, screen-reader, contrast, privacy and one-second transition measurements. November 27–28: triage defects, fix and retest; recheck resource links. November 29: assemble the Module 7 test report (#6).

Entry criteria: fixed commit, reproducible setup, passing unit/catalog checks, documented expected outcomes and declared exclusions. Exit criteria: all agreed cases pass; no open critical/high defects; accessibility/privacy/performance results recorded; accepted exceptions identify approver and rationale; integration remains blocked until actual interfaces are available.

Reproduce: serve this repository over HTTP, open the local page, run node --test tests/*.test.js and node scripts/validate.mjs. Browser route answer arrays use zero-based radio indices. Reset to scenario selection before each route. Never enter real student data.

## Post-review release update

On November 22 the owner authorized merging PR #12 and submitting packet version 1.1. PR #12 merged as 021266d57db98b8b3b07cf9d46d0958253c11fc9. This supersedes the pre-merge review status above; remaining Hub and formal testing limitations are unchanged.
