
import { chromium } from 'playwright';
import path from 'path';

async function runReaper(claimData: { id: string; type: string; value: number }) {
  console.log(`🤖 REAPER AGENT: Initializing for Claim ${claimData.id}...`);

  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext();
  const page = await context.newPage();

  try {
    // 1. Navigate to the Portal
    const portalPath = `file://${path.resolve('mock_portal.html')}`;
    console.log(`🌍 Navigating to ${claimData.type} Portal...`);
    await page.goto(portalPath);

    // 2. Fill the Form
    console.log(`📝 Filling claim details: Value £${claimData.value}...`);
    await page.fill('#claim_id', claimData.id);
    await page.fill('#claim_type', claimData.type);
    await page.fill('#claim_value', claimData.value.toString());

    // 3. Upload the LPA (Limited Power of Attorney)
    console.log(`📎 Uploading LPA authorization...`);
    const lpaPath = path.resolve('dummy_lpa.pdf');
    await page.setInputFiles('input[type="file"]', lpaPath);

    // 4. Submit
    console.log(`⚡ Submitting Claim to corporate portal...`);
    await page.click('#submit_claim');

    // 5. Capture Proof
    const proofPath = `proofs/claim_${claimData.id}_success.png`;
    await page.screenshot({ path: proofPath });
    console.log(`✅ CLAIM FILED. Proof captured at: ${proofPath}`);

  } catch (err) {
    console.error(`❌ REAPER AGENT ERROR: ${err.message}`);
  } finally {
    await browser.close();
  }
}

// Mock Test
runReaper({ id: 'PCP-BM-9921', type: 'car_finance', value: 2450.00 });
