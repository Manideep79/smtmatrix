const ALLOWED_EXPERIENCE = ['Beginner', 'Intermediate', 'Professional'];
const ALLOWED_MARKETS = ['Forex', 'Crypto', 'Indian Markets', 'Multiple Markets', 'Other'];
const ALLOWED_CONTACT_METHODS = ['WhatsApp Message', 'Telegram', 'Email'];

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const TELEGRAM_REGEX = /^@?[A-Za-z0-9_]{5,32}$/;
const PHONE_REGEX = /^[+]?[\d\s()-]{7,25}$/;

function validateContactHandle(method, handle) {
  if (!handle) {
    return 'Messaging handle is required.';
  }
  if (method === 'WhatsApp Message') {
    const digits = handle.replace(/\D/g, '');
    if (!PHONE_REGEX.test(handle) || digits.length < 7 || digits.length > 15) {
      return 'Please provide a valid WhatsApp number (7 to 15 digits).';
    }
  } else if (method === 'Telegram') {
    if (!TELEGRAM_REGEX.test(handle)) {
      return 'Please provide a valid Telegram username (e.g. @yourusername).';
    }
  } else if (method === 'Email') {
    if (!EMAIL_REGEX.test(handle)) {
      return 'Please provide a valid email address for messages.';
    }
  }
  return '';
}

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
  const contactHandle = sanitizeString(rawBody.contactHandle ?? rawBody.whatsapp ?? '', 190);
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

  const handleError = validateContactHandle(preferredContactMethod, contactHandle);
  if (handleError) {
    errors.contactHandle = handleError;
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
    contactHandle,
    tradingExperience,
    marketPreference,
    strategyDescription,
    preferredContactMethod,
  };

  return next();
}
