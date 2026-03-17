# MONETIZATION & REVENUE ENGINE

## 1. Pricing Tiers
| Tier | Entry Cost | Success Royalty | Core Value |
| :--- | :--- | :--- | :--- |
| **Solo Reaper** | £4.99 | 15% | Single claim filing; no follow-up. |
| **Pro Reaper** | £2.99/mo | 12% | Full inbox sweep, monthly active-consent, automated escalation. |

## 2. Active-Consent Billing Logic (Pro)
- **Monthly Trigger:** 24h before `billing_anniversary`.
- **Action:** Send Push Notification: "Ready for monthly sweep? Charge £2.99?"
- **Logic:**
    - IF User Response == 'YES' -> Charge VRP via Stripe.
    - IF User Response == 'NO' or NULL -> Skip charge; `subscription_status` = 'paused'.

## 3. Royalty Settlement (Stripe Connect)
- **Trigger:** Open Banking webhook detects `credit_transaction` from `verified_lender_list`.
- **Action:**
    - Calculate `royalty_amount` = `payout_value` * `royalty_rate`.
    - Execute `stripe_transfer` from User to Platform.