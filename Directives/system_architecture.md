# TECHNICAL SYSTEM ARCHITECTURE

## 1. The Stack
- **Frontend:** Flutter (iOS/Android) for the 'War Room' UI.
- **Backend:** Firebase Cloud Functions (Node.js/TypeScript).
- **Database:** Firestore (Real-time state management).
- **AI Engine:** Gemini 3 Pro (via Firebase Genkit) for parsing.
- **Agentic Proxy:** Browserbase / Playwright (for automated web navigation).
- **Legal/Mail API:** Nylas (Secure IMAP/SMTP proxy).

## 2. Key Microservices
- **The Sniffer:** Periodic cron job triggers Nylas scan -> Gemini Parse -> Firestore Write.
- **The Reaper (Agent):** Triggered by payment. Spins up Playwright instance -> Injects User Session -> Navigates Portal -> Uploads LPA -> Captures Proof.
- **The Chaser (Escalator):** (Pro Only) Checks `claim_status` vs `statutory_deadline`. If breach detected, triggers secondary filing job.