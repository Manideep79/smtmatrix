import { getPool } from '../config/db.js';

const DUPLICATE_WINDOW_MINUTES = 15;

export async function createLead(leadData, notifyLead) {
  const pool = getPool();
  const connection = await pool.getConnection();
  let transactionStarted = false;

  try {
    await connection.beginTransaction();
    transactionStarted = true;

    const [existingRows] = await connection.execute(
      `SELECT id
       FROM leads
       WHERE email = ?
         AND created_at >= (NOW() - INTERVAL ? MINUTE)
       LIMIT 1`,
      [leadData.email, DUPLICATE_WINDOW_MINUTES]
    );

    if (existingRows.length > 0) {
      const duplicateError = new Error(
        'A demo request for this email was already received recently. Our team will contact you shortly.'
      );
      duplicateError.statusCode = 409;
      throw duplicateError;
    }

    const [result] = await connection.execute(
      `INSERT INTO leads (
        name,
        email,
        contact_handle,
        trading_experience,
        market_preference,
        strategy_description,
        preferred_contact_method
      ) VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [
        leadData.name,
        leadData.email,
        leadData.contactHandle,
        leadData.tradingExperience,
        leadData.marketPreference,
        leadData.strategyDescription || null,
        leadData.preferredContactMethod,
      ]
    );

    const lead = {
      id: result.insertId,
      name: leadData.name,
      email: leadData.email,
      contactHandle: leadData.contactHandle,
      tradingExperience: leadData.tradingExperience,
      marketPreference: leadData.marketPreference,
      strategyDescription: leadData.strategyDescription,
      preferredContactMethod: leadData.preferredContactMethod,
    };

    await notifyLead(lead);
    await connection.commit();
    return lead;
  } catch (error) {
    if (transactionStarted) {
      try {
        await connection.rollback();
      } catch (rollbackError) {
        console.error('[SMTMATRIX API] Failed to roll back demo enquiry:', rollbackError.message);
      }
    }
    throw error;
  } finally {
    connection.release();
  }
}
