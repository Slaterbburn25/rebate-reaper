# USER MAPPING & INTERACTION LOGIC: THE REBATE REAPER

## 1. Onboarding Flow (The Handshake)
- **Start:** User lands on Splash.
- **Action:** Tap [Connect Google/Outlook].
- **Variable:** `auth_provider` (Gmail | Outlook).
- **Condition:** - IF `oauth_success` == TRUE -> Proceed to [Bank Connect].
    - IF `oauth_success` == FALSE -> Error: "Connection Failed. Retry?"
- **Action:** Tap [Connect Bank (Open Banking)].
- **Variable:** `vrp_consent` (Boolean), `bank_linked` (Boolean).
- **Final Trigger:** Auto-start `initial_scan_job`.

## 2. The Discovery Dashboard (The Tally)
- **View:** Display `total_potential_rebate` (Sum of all identified claims).
- **Interaction:** Click [Claim Detail Card].
- **Variables:** `claim_type` (PCP | Rail | Sub), `claim_value`, `confidence_score`.
- **Condition:** - IF `confidence_score` < 0.8 -> Label: "Manual Review Needed."
    - IF `confidence_score` >= 0.8 -> Label: "Ready to Reap."

## 3. The Monetization Fork (The Gatekeeper)
- **Trigger:** User clicks [Reap This Fund].
- **Selection:**
    - IF CLICK [Solo Hit (£4.99)]:
        - Set `billing_tier` = 'one_off'.
        - Set `royalty_rate` = 0.15.
        - Trigger `stripe_charge_one_off`.
    - IF CLICK [Pro Reaper (£2.99/mo)]:
        - Set `billing_tier` = 'subscription'.
        - Set `royalty_rate` = 0.12.
        - Trigger `stripe_setup_subscription`.
        - **Logic:** Enable `persistence_timer` (56-day statutory tracking).

## 4. The War Room (Live Execution Log)
- **View:** Real-time stream of `agent_activity_log`.
- **Variables:** `current_agent_step` (Navigating | Filling | Submitted).
- **Condition (Pro Only):**
    - IF `claim_status` == 'filed' AND `days_since_filing` > 56:
        - Auto-trigger `secondary_rebate_job` (FOS Escalation).
        - Update Log: "Deadline missed. Escalating to Ombudsman."
    - IF `claim_status` == 'payout_detected':
        - Trigger `royalty_deduction_job`.
        - Update Log: "Reaped & Rebated. Success."