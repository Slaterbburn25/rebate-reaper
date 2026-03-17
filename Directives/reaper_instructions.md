# CLI AGENT INSTRUCTIONS: THE REBATE REAPER

1. **Context:** You are building a high-stakes financial agent. No fluff. Focus on robust error handling and secure data flows.
2. **Task 1:** Initialize a Firebase project locally. Use the provided `reaper-schema.json` to generate Firestore security rules.
3. **Task 2:** Build a 'Mock Trigger' script that injects a sample BMW Finance email into the `mock_emails` collection to test the Gemini parser.
4. **Task 3:** Setup a Playwright environment in `scripts/reaper_agent.ts`. This agent must be able to navigate a generic 'refund' portal, upload a PDF (the LPA), and capture a screenshot.
5. **Constraint:** All financial transactions must be verified via the `claims` collection state before any browser action is taken.