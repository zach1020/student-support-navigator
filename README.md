# Student Support Navigator (`v1.0.0`)

CS 5391 (Survey of Software Engineering) final project by **Zachary Bohl**, integrated into the cross-team **Student Success Hub** at Texas State University.

- **Live Application (GitHub Pages):** https://zach1020.github.io/student-support-navigator/
- **Integrated Student Success Hub:** https://zaeroni.github.io/student-resource-navigator/student-success-hub/
- **Repository:** https://github.com/zach1020/student-support-navigator
- **Release Tag:** `v1.0.0`

## Overview

Student Support Navigator is a privacy-preserving, client-side troubleshooting guide that routes students through structured questions across three support scenarios—**Canvas access or missing course**, **Course registration**, and **Academic support**—to 15 targeted referrals plus shared general fallback help backed by 11 official Texas State University (`*.txst.edu`) resources.

The application integrates with the overall **Student Success Hub** via bidirectional web navigation: the Hub links directly to the deployed Student Support Navigator alongside the sibling Student Resource Navigator and Academic Planner modules, and the Navigator header provides a persistent `← Student Success Hub` return link.

## Run and verify

Requires Python 3 and Node.js 18 or later. No package installation or build step is required.

```sh
python3 -m http.server 5391 --bind 127.0.0.1
# Open http://127.0.0.1:5391
npm test
npm run validate
```

Serve ES modules over HTTP; direct `file://` opening is unsupported.

## Verification summary (`v1.0.0`)

Recorded December 10, 2026 on macOS 27.2.1 (Build 26B131, arm64), Node `v22.23.5`, and **Google Chrome `159.0.8154.58`**:

- **Automated unit & catalog tests:** 52 / 52 passing (`npm test`), including duplicate source-key detection and Student Success Hub link verification.
- **Catalog integrity gate (`npm run validate`):** PASS — 3 scenarios, 8 questions, 15 referrals, shared fallback, HTTPS `txst.edu` URL validation, and zero duplicate source keys.
- **Browser route verification:** 17 / 17 routes passing (all 15 referrals, both `G2` hold branches, and shared fallback), with `<h1>` focus confirmed on every transition.
- **Responsive layout:** 25 / 25 distinct screens pass with zero horizontal overflow at both desktop (`1280×900`) and mobile (`375×900`).
- **Performance (NFR-05):** 50 measured screen transitions — min `0.2 ms`, median `0.4 ms`, p95 `0.8 ms`, max `3.4 ms` (target: `< 1,000 ms`).
- **Runtime privacy & storage (NFR-06):** 0 outbound network requests during navigation, 0 `localStorage` keys, 0 `sessionStorage` keys, 0 cookies, 0 console errors/warnings.
- **Accessibility & contrast (NFR-01–04):** Semantic landmarks, labeled radios in `<fieldset>`/`<legend>`, heading focus, and 11 / 11 WCAG 2.1 AA contrast ratios passing (`5.80:1` to `12.99:1`).
- **Live links & Hub integration:** 13 / 13 live HTTP 200 OK checks (Student Success Hub, deployed GitHub Pages app, and all 11 official `txst.edu` resource URLs).

## Architecture and evidence

- `index.html`, `style.css`: Accessible shell, `← Student Success Hub` return navigation, responsive layout, and WCAG AA palette.
- `src/content.js`: SRS scenario, question, referral, and official-resource catalog.
- `src/controller.js`: In-memory `Navigator` state machine (`home`, `start`, `choose`, `back`, `restart`) and graph/URL validator.
- `src/app.js`: DOM rendering, labeled forms, heading focus, and navigation controls.
- `scripts/validate.mjs`: Release catalog gate with duplicate source-key detection and nonzero exit on invalid content.
- `tests/`: 52 automated regression tests (`navigation.test.js`, `sprint2.test.js`, `sprint3.test.js`, `final.test.js`).
- `evidence/final/`: Final Module 8 verification logs, JSON reports, and screenshots.
- `docs/`: Sprint 1–3 review packets and final delivery documentation.

## Demonstration walkthrough

1. Start from the **Student Success Hub** (`https://zaeroni.github.io/student-resource-navigator/student-success-hub/`) and select **Student Support Navigator**.
2. **Canvas access or missing course** → `No` → *Get help signing in* (`R-C1`, ITAC).
3. **Return to Scenarios** → **Course registration** → `Account hold` → `Not sure` → *Get help identifying your registration hold* (`R-G4`, Registration Holds & Student Registration).
4. **Return to Scenarios** → **Academic support** → `Understanding course material` → `Both` → *Combine instructor guidance and tutoring* (`R-A5`, Campus Directory & SLAC).
5. **Back** restores `Both`. Select `My issue is not covered` to demonstrate shared fallback (*Find general support*, `RES-10`).
6. **Restart** clears the active scenario; page reload returns to scenario selection; `← Student Success Hub` returns to the Hub.

## Known limitations

- **Cross-browser & assistive-technology testing:** Automated browser verification ran in Google Chrome `159.0.8154.58` on macOS. Firefox was not installed in the test environment, and manual VoiceOver/NVDA screen-reader walkthroughs remain recommended before institutional deployment.
- **Hub integration scope:** Integration with the Student Success Hub is implemented via static bidirectional web navigation rather than a shared backend API, shared Team 1 JSON catalog, or simulated case-status persistence—preserving the zero-backend, zero-PII privacy boundary.
- **External university services:** All 11 official `txst.edu` URLs returned HTTP 200 OK on December 10, 2026; authenticated portals (e.g., Campus Directory) and live office availability remain outside the Navigator's control.
- **Tracker:** GitHub Issues and Pull Requests served as the project tracker throughout the semester.
