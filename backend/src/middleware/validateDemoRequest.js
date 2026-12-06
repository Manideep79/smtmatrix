const ALLOWED_EXPERIENCE = ['Beginner', 'Intermediate', 'Professional'];
const ALLOWED_MARKETS = ['Forex', 'Crypto', 'Indian Markets', 'Multiple Markets', 'Other'];
const ALLOWED_CONTACT_METHODS = ['WhatsApp', 'Email', 'Phone Call'];

const FORBIDDEN_CREDENTIAL_FIELDS = new Set([
  'password',
  'passcode',
  'pin',
  'mpin',
  'otp',
  'apikey',
  'api_key',
  'apisecret',
  'api_secret',
  'secretkey',
  'secret_key',
  'tradingpassword',
  'trading_password',
  'brokerpassword',
  'broker_password',
  'access_token',
  'accesstoken',
]);

const SENSITIVE_TEXT_PATTERNS = [
  /\b(api[_\s-]?secret|secret[_\s-]?key|broker[_\s-]?password|trading[_\s-]?password|mpin|otp)\b\s*[:=]/i,
  /\bsk_[a-z0-9]{16,}\b/i,
];

function sanitizeString(value, maxLength = 500) {
  if (typeof value !== 'string') return '';
  return value
    .replace(/[\u0000-\u001F\u007F]/g, ' ')
    .replace(/[<>]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLength);
}

export function validateDemoRequest(req, res, next) {
  const rawBody = req.body;
  if (!rawBody || typeof rawBody !== 'object' || Array.isArray(rawBody)) {
    return res.status(400).json({
      status: 'error',
      message: 'Invalid request payload.',
    });
  }

  for (const key of Object.keys(rawBody)) {
    if (FORBIDDEN_CREDENTIAL_FIELDS.has(key.toLowerCase())) {
      return res.status(400).json({
        status: 'error',
        message: 'Sensitive credentials, passwords, API secrets, or OTPs must not be submitted.',
      });
    }
  }

  const name = sanitizeString(rawBody.name, 120);
  const email = sanitizeString(rawBody.email, 190).toLowerCase();
  const whatsapp = sanitizeString(rawBody.whatsapp, 32);
  const tradingExperience = sanitizeString(rawBody.tradingExperience, 40);
  const marketPreference = sanitizeString(rawBody.marketPreference, 60);
  const strategyDescription = sanitizeString(rawBody.strategyDescription ?? '', 2000);
  const preferredContactMethod = sanitizeString(rawBody.preferredContactMethod, 40);

  const errors = {};

  if (!name || name.length < 2) {
    errors.name = 'Full name is required (at least 2 characters).';
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!email || !emailRegex.test(email)) {
    errors.email = 'Please provide a valid email address.';
  }

  const digitsOnly = whatsapp.replace(/\D/g, '');
  const phoneRegex = /^[+]?[\d\s()-]{7,25}$/;
  if (!whatsapp || !phoneRegex.test(whatsapp) || digitsOnly.length < 7 || digitsOnly.length > 15) {
    errors.whatsapp = 'Please provide a valid WhatsApp/phone number (7 to 15 digits).';
  }

  if (!ALLOWED_EXPERIENCE.includes(tradingExperience)) {
    errors.tradingExperience = 'Please select a valid trading experience level.';
  }

  if (!ALLOWED_MARKETS.includes(marketPreference)) {
    errors.marketPreference = 'Please select a valid market preference.';
  }

  if (!ALLOWED_CONTACT_METHODS.includes(preferredContactMethod)) {
    errors.preferredContactMethod = 'Please select a valid preferred contact method.';
  }

  for (const pattern of SENSITIVE_TEXT_PATTERNS) {
    if (pattern.test(strategyDescription)) {
      errors.strategyDescription =
        'Do not include passwords, API secret keys, account credentials, or OTPs.';
      break;
    }
  }

  if (Object.keys(errors).length > 0) {
    return res.status(400).json({
      status: 'error',
      message: 'Validation failed. Please check the highlighted fields.',
      errors,
    });
  }

  req.sanitizedDemoLead = {
    name,
    email,
    whatsapp,
    tradingExperience,
    marketPreference,
    strategyDescription,
    preferredContactMethod,
  };

  return next();
}
