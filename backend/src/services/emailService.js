import nodemailer from 'nodemailer';

function getTransportConfig() {
  const host = process.env.SMTP_HOST;
  const port = Number(process.env.SMTP_PORT || 587);
  const user = process.env.SMTP_USER;
  const password = process.env.SMTP_PASSWORD;
  const from = process.env.SMTP_FROM || user;
  const to = process.env.COMPANY_EMAIL;

  if (!host || !Number.isInteger(port) || port < 1 || port > 65535 || !from || !to) {
    const error = new Error('Email notification is not configured.');
    error.statusCode = 503;
    error.publicMessage = 'Email notifications are not configured. Please try again later.';
    throw error;
  }

  if (Boolean(user) !== Boolean(password)) {
    const error = new Error('SMTP credentials are incomplete.');
    error.statusCode = 503;
    error.publicMessage = 'Email notifications are temporarily unavailable. Please try again later.';
    throw error;
  }

  return {
    host,
    port,
    secure: process.env.SMTP_SECURE === undefined
      ? port === 465
      : process.env.SMTP_SECURE === 'true',
    auth: user ? { user, pass: password } : undefined,
    from,
    to,
  };
}

export async function notifyLeadByEmail(lead) {
  const config = getTransportConfig();
  const transport = nodemailer.createTransport({
    host: config.host,
    port: config.port,
    secure: config.secure,
    auth: config.auth,
    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 15000,
  });

  await transport.sendMail({
    from: config.from,
    to: config.to,
    replyTo: lead.email,
    subject: `New SMTMATRIX demo enquiry #${lead.id}`,
    text: [
      `Reference: #${lead.id}`,
      `Name: ${lead.name}`,
      `Email: ${lead.email}`,
      `Messaging handle (${lead.preferredContactMethod}): ${lead.contactHandle}`,
      `Trading experience: ${lead.tradingExperience}`,
      `Market preference: ${lead.marketPreference}`,
      `Preferred contact method: ${lead.preferredContactMethod}`,
      `Strategy description: ${lead.strategyDescription || 'Not provided'}`,
    ].join('\n'),
  });
}
