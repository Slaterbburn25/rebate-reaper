
const MOCK_EMAILS = [
  {
    id: "mail_001",
    from: "finance@bmw-group.co.uk",
    subject: "Your PCP Agreement Final Statement - AG-99210",
    body: "Thank you for completing your PCP agreement for the BMW 3 Series. Your final balloon payment was received on 14/06/2019. Note: Discretionary Commission Arrangement (DCA) of £2,450.00 was paid to the dealer as per standard retail terms."
  },
  {
    id: "mail_002",
    from: "refunds@gwr.com",
    subject: "GWR: Delay Repay Status",
    body: "We regret to inform you that your journey from Paddington to Bristol Temple Meads on 12/03/2026 was delayed by 65 minutes due to signal failure. Please apply for compensation within 28 days."
  },
  {
    id: "mail_003",
    from: "hello@netflix.com",
    subject: "We miss you, Slater",
    body: "Your Premium plan (£17.99/mo) has been active for 3 years. We notice you haven't watched anything since July 2025. Is it time to say goodbye?"
  }
];

async function triggerScan() {
  console.log("🚀 The Reaper is sniffing the inbox...");
  
  try {
    const response = await fetch('http://localhost:3000/api/scan', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ emailData: MOCK_EMAILS })
    });

    const findings = await response.json();
    console.table(findings.map(f => ({
      Type: f.type,
      Title: f.title,
      Value: `£${f.estimatedValue}`,
      Confidence: `${Math.round(f.confidence * 100)}%`
    })));

    console.log("\n💰 TOTAL POTENTIAL REBATE IDENTIFIED.");
  } catch (err) {
    console.error("❌ The Reaper tripped: ", err.message);
  }
}

triggerScan();
