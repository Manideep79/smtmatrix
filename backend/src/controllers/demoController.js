import { createLead } from '../services/leadService.js';
import { notifyLeadByEmail } from '../services/emailService.js';
import { logLeadToSheet } from '../services/sheetService.js';

export async function submitDemoRequest(req, res, next) {
  try {
    const lead = await createLead(req.sanitizedDemoLead, notifyLeadByEmail);
    logLeadToSheet(lead);

    return res.status(201).json({
      status: 'success',
      message: 'Your demo enquiry has been received. Our team will reach out shortly.',
      data: {
        referenceId: lead.id,
        name: lead.name,
        marketPreference: lead.marketPreference,
        preferredContactMethod: lead.preferredContactMethod,
      },
    });
  } catch (err) {
    return next(err);
  }
}
