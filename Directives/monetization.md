# MONETIZATION & REVENUE ENGINE

## 1. Pricing Tiers (Updated March 2026)
| Tier | Entry Cost | Success Royalty | Core Value |
| :--- | :--- | :--- | :--- |
| **Solo Info** | £4.99 | 0% | Complete identification report + manual filing templates. |
| **Pro Reaper** | £2.99/mo | 15% | Full agentic retrieval, 24/7 inbox monitoring, automated escalation. |

## 2. Active-Consent Billing Logic (Pro)
- **Monthly Trigger:** 24h before `billing_anniversary`.
- **Action:** Send Push Notification: "Ready for monthly sweep? Charge £2.99?"
- **Logic:**
    - IF User Response == 'YES' -> Charge VRP via Stripe.
    - IF User Response == 'NO' or NULL -> Skip charge; `subscription_status` = 'paused'.

## 3. Royalty Settlement (Stripe Connect)
- **Trigger:** Open Banking webhook detects `credit_transaction` from `verified_lender_list`.
- **Action:**
    - Calculate `royalty_amount` = `payout_value` * 0.15.
    - Execute `stripe_transfer` from User to Platform.
