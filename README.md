# Student Support Navigator

CS 5391 solo project by Zachary Bohl. Sprint 3 verifies the standalone Canvas, registration and academic-support increment and strengthens content validation. The catalog contains eight questions, fifteen referrals and shared fallback help. GitHub is the project tracker.

## Run and verify

Requires Python 3 and Node.js 18 or later. No package installation is needed.

```sh
python3 -m http.server 5393 --bind 127.0.0.1
# Open http://127.0.0.1:5393
npm test
npm run validate
```

Serve ES modules over HTTP; direct file opening is unsupported. The recorded run used Node 24.22.3 and Chrome 157.0.8103.79 on macOS arm64. All 49 automated tests and the catalog gate passed.

## Architecture and evidence

- src/content.js: SRS scenario, question, referral and official-resource records.
- src/controller.js: in-memory history and catalog validation. C/G/A ID prefixes identify scenario ownership; fallback is shared.
- src/app.js: labeled forms, heading focus and navigation controls.
- scripts/validate.mjs: catalog release check with nonzero exit on invalid content.
- tests/: route, history, reset, fallback and invalid-content regressions.
- evidence/sprint-3/: code review, browser expected/actual results, screenshots, resource review and formal-testing handoff.

No server application, analytics or answer persistence is implemented. Official links open separately with no answers attached. Static source review supports these boundaries; full runtime privacy testing remains planned.

## Demonstration

1. Canvas access -> No -> Get help signing in (ITAC).
2. Return to Scenarios -> Course registration -> Account hold -> Not sure -> Get help identifying your registration hold.
3. Return to Scenarios -> Academic support -> Understanding course material -> Both -> Combine instructor guidance and tutoring.
4. Back restores Both. Choose My issue is not covered to reach general support.
5. Restart clears the active scenario. Reload returns to selection.

## Acceptance limits

The standalone build is ready for formal testing, not final integrated acceptance. Hub interfaces, Team 1 resource IDs, simulated case status and scope decisions remain in issue #9. Firefox, screen-reader, full Tab order, runtime privacy and measured transition latency remain planned. Duplicate source keys need a future lint/loader gate because runtime objects overwrite duplicates. Resource review dates are in the evidence manifest. Review and merge status must be read from the current PR; this README does not establish approval or deployment.
