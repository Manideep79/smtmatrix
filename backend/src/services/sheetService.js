const SHEET_TIMEOUT_MS = 8000;

/**
 * Appends a demo enquiry to the Google Sheet via a Google Apps Script
 * web-app endpoint (GOOGLE_SHEET_WEBHOOK_URL). Best-effort: failures are
 * logged but never block or fail the enquiry submission.
 */
export async function logLeadToSheet(lead) {
  const webhookUrl = process.env.GOOGLE_SHEET_WEBHOOK_URL;
  if (!webhookUrl) {
    console.warn('[SMTMATRIX API] GOOGLE_SHEET_WEBHOOK_URL not set; skipping sheet logging.');
    return;
  }

  const row = {
    timestamp: new Date().toISOString(),
    referenceId: lead.id,
    name: lead.name,
    email: lead.email,
    contactHandle: lead.contactHandle,
    preferredContactMethod: lead.preferredContactMethod,
    marketPreference: lead.marketPreference,
    tradingExperience: lead.tradingExperience,
    strategyDescription: lead.strategyDescription || '',
  };

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), SHEET_TIMEOUT_MS);

  try {
    const response = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(row),
      signal: controller.signal,
    });
    if (!response.ok) {
      console.warn(`[SMTMATRIX API] Sheet webhook responded ${response.status}.`);
    }
  } catch (err) {
    console.warn('[SMTMATRIX API] Failed to log lead to Google Sheet:', err.message);
  } finally {
    clearTimeout(timeout);
  }
}
