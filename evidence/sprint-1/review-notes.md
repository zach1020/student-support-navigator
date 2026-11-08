# Sprint 1 evidence record

Review date: November 8, 2026 (America/Chicago). Course window: November 2–8; implementation and verification performed on November 8. No daily work history, story points, or velocity is inferred.

## Results

Node v26.5.0: 15/15 tests passed. Full named results are in unit-tests.txt.
Google Chrome 156.0.8078.80 on macOS: observed the C1 No → R-C1 referral; Back restored No; Restart cleared it; C1 Yes → C2 No → C4 Not sure reached R-C6; Back twice restored C2 No; changing it to Yes reached C3 with no selection; uncovered issue reached fallback; Return to Scenarios and reload returned to the initial screen. Keyboard activation using Enter, Space, and ArrowDown reached R-C1. Console review returned no warnings/errors.

The observed viewport was 1028 px wide with scrollWidth 1028. The requested viewport override did not produce a 375 px viewport, so exact 375/1280 checks remain unverified; 04-fallback-layout.jpg is a desktop capture, not mobile evidence. Screen-reader, Firefox, and measured rendering latency checks remain pending. Source inspection shows no cookies, storage APIs, analytics, or answer-bearing network requests; this is not a full network audit.

## Prior feedback reviewed

Canvas charter, SRS and SDD comments by Jessie Walker, dated November 2, were reviewed November 8. Charter: add five measurable stories, Hub integration and simulated case status, scope approval, assigned tracker evidence/access, and sprint definitions of done. SRS: connect to the Hub and Team 1 IDs, prioritize backlog and connect checks to sprints. SDD: add a sequence diagram and concrete content example. The existing SRS already has six stories; this increment supplies actual catalog data and executable acceptance tests. Hub mapping, status simulation and scope approval remain open.

The charter comment refers to a six-scenario brief and reduced-scope approval; the SRS comment describes three assigned scenarios. This discrepancy is recorded for instructor clarification, not treated as approval.

## Jira limitation

Atlassian login succeeded, but the linked workspace zachsworkspace-39cb2de6.atlassian.net reported Page unavailable. The app inventory did not expose Jira. jira-unavailable.jpg records the blocker. No Jira sprint, issue keys or burndown is claimed. jira-backlog-import.csv is prepared content, not evidence of import. GitHub Issues/Projects are the tracker specified in the original charter; substitution for Jira requires instructor acceptance.

## Resource review

Public pages checked November 8 for availability and relevance: RES-01 ITAC (technical/account help), RES-02 Canvas FAQ (publication and support guidance), RES-03 Student Registration (Self-Service and schedule), RES-06 Academic Advising (registration support division), RES-10 Resources (general directory), RES-11 Campus Directory (requires login for lookup). URLs are in src/content.js. Authenticated university services were not exercised.

## Review decisions proposed for owner confirmation

Retain the static architecture and in-memory state. Carry registration and academic support to Sprint 2 (Nov 15). Keep optional visual enhancements behind required scope and integration. Resolve Jira access, instructor repository access, Hub contract and scope before claiming final product acceptance. Record wider compatibility/accessibility checks in the test-report milestone.

## Owner decision after review

November 8: the project owner selected continued use of the existing GitHub Projects board instead of Jira. The working tracker is therefore GitHub Issues/Projects. Instructor acceptance of this substitution remains unconfirmed because the assignment names Jira. No further Jira provisioning is planned for this packet. The Jira import CSV remains an unused contingency.
