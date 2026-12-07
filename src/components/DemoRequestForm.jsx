import { useState } from 'react';
import { ArrowRightIcon } from './Icons';
import { submitDemoEnquiry } from '../services/api';

const EXPERIENCE_OPTIONS = ['Beginner', 'Intermediate', 'Professional'];
const MARKET_OPTIONS = [
  'Forex',
  'Crypto',
  'Indian Markets',
  'Multiple Markets',
  'Other',
];
const CONTACT_METHODS = ['WhatsApp Message', 'Telegram', 'Email'];

const HANDLE_FIELD_CONFIG = {
  'WhatsApp Message': {
    label: 'WhatsApp Number',
    placeholder: '+91 98XXXXXXXX',
    inputType: 'tel',
    validate: (value) => {
      const digits = value.replace(/\D/g, '');
      const phoneRegex = /^[+]?[\d\s()-]{7,25}$/;
      if (!value || !phoneRegex.test(value) || digits.length < 7 || digits.length > 15) {
        return 'Please enter a valid WhatsApp number (7 to 15 digits).';
      }
      return '';
    },
  },
  Telegram: {
    label: 'Telegram Username',
    placeholder: '@yourusername',
    inputType: 'text',
    validate: (value) => {
      if (!/^@?[A-Za-z0-9_]{5,32}$/.test(value.trim())) {
        return 'Please enter a valid Telegram username (e.g. @yourusername).';
      }
      return '';
    },
  },
  Email: {
    label: 'Email Address',
    placeholder: 'you@domain.com',
    inputType: 'email',
    validate: (value) => {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim())) {
        return 'Please enter a valid email address for messages.';
      }
      return '';
    },
  },
};

const INITIAL_FORM = {
  name: '',
  email: '',
  contactHandle: '',
  tradingExperience: 'Beginner',
  marketPreference: '',
  strategyDescription: '',
  preferredContactMethod: 'WhatsApp Message',
};

const SENSITIVE_INPUT_PATTERN =
  /\b(api[_\s-]?secret|secret[_\s-]?key|broker[_\s-]?password|trading[_\s-]?password|mpin|otp)\b\s*[:=]/i;

function validateClientForm(values) {
  const errors = {};

  if (!values.name.trim() || values.name.trim().length < 2) {
    errors.name = 'Full Name is required (at least 2 characters).';
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!values.email.trim() || !emailRegex.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  const handleConfig = HANDLE_FIELD_CONFIG[values.preferredContactMethod] || HANDLE_FIELD_CONFIG['WhatsApp Message'];
  const handleError = handleConfig.validate(values.contactHandle.trim());
  if (handleError) {
    errors.contactHandle = handleError;
  }

  if (!MARKET_OPTIONS.includes(values.marketPreference)) {
    errors.marketPreference = 'Please select your market preference.';
  }

  if (SENSITIVE_INPUT_PATTERN.test(values.strategyDescription)) {
    errors.strategyDescription =
      'Please do not include passwords, API secret keys, account credentials, or OTPs.';
  }

  return errors;
}

export default function DemoRequestForm({ idPrefix = 'demo' }) {
  const [formState, setFormState] = useState(INITIAL_FORM);
  const [fieldErrors, setFieldErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name]) {
      setFieldErrors((prev) => ({ ...prev, [name]: '' }));
    }
    // Switching contact method changes the handle field's label/validation
    if (name === 'preferredContactMethod' && fieldErrors.contactHandle) {
      setFieldErrors((prev) => ({ ...prev, contactHandle: '' }));
    }
    if (submitError) {
      setSubmitError('');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');

    const validationErrors = validateClientForm(formState);
    if (Object.keys(validationErrors).length > 0) {
      setFieldErrors(validationErrors);
      return;
    }

    setSubmitting(true);
    try {
      const response = await submitDemoEnquiry({
        name: formState.name.trim(),
        email: formState.email.trim(),
        contactHandle: formState.contactHandle.trim(),
        tradingExperience: formState.tradingExperience,
        marketPreference: formState.marketPreference,
        strategyDescription: formState.strategyDescription.trim(),
        preferredContactMethod: formState.preferredContactMethod,
      });

      const referenceId = response?.data?.referenceId;
      if (!referenceId) {
        throw new Error('The server did not confirm the enquiry. Please try again.');
      }
      setFieldErrors({});
      window.location.assign(`/thank-you?reference=${encodeURIComponent(referenceId)}`);
    } catch (err) {
      if (err.fieldErrors && Object.keys(err.fieldErrors).length > 0) {
        setFieldErrors(err.fieldErrors);
      }
      setSubmitError(err.message || 'Could not submit your request. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-4 rounded-2xl border border-slate-800 bg-[#040812]/95 p-5 sm:p-7"
    >
      {submitError && (
        <div
          role="alert"
          className="rounded-xl border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-sm text-rose-200"
        >
          {submitError}
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor={`${idPrefix}-name`}
            className="block font-mono text-xs uppercase tracking-wider text-slate-300"
          >
            Full Name <span className="text-[#00ff88]">*</span>
          </label>
          <input
            id={`${idPrefix}-name`}
            name="name"
            type="text"
            required
            value={formState.name}
            onChange={handleChange}
            placeholder="Your full name"
            className={`mt-1.5 w-full rounded-xl border bg-[#070e1c] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 transition-colors focus:outline-none ${
              fieldErrors.name
                ? 'border-rose-400 focus:border-rose-400'
                : 'border-slate-700/90 focus:border-[#00e5ff]'
            }`}
          />
          {fieldErrors.name && <p className="mt-1 text-xs text-rose-300">{fieldErrors.name}</p>}
        </div>

        <div>
          <label
            htmlFor={`${idPrefix}-email`}
            className="block font-mono text-xs uppercase tracking-wider text-slate-300"
          >
            Email <span className="text-[#00ff88]">*</span>
          </label>
          <input
            id={`${idPrefix}-email`}
            name="email"
            type="email"
            required
            value={formState.email}
            onChange={handleChange}
            placeholder="you@domain.com"
            className={`mt-1.5 w-full rounded-xl border bg-[#070e1c] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 transition-colors focus:outline-none ${
              fieldErrors.email
                ? 'border-rose-400 focus:border-rose-400'
                : 'border-slate-700/90 focus:border-[#00e5ff]'
            }`}
          />
          {fieldErrors.email && <p className="mt-1 text-xs text-rose-300">{fieldErrors.email}</p>}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor={`${idPrefix}-handle`}
            className="block font-mono text-xs uppercase tracking-wider text-slate-300"
          >
            {HANDLE_FIELD_CONFIG[formState.preferredContactMethod]?.label || 'Messaging Handle'}{' '}
            <span className="text-[#00ff88]">*</span>
          </label>
          <input
            id={`${idPrefix}-handle`}
            name="contactHandle"
            type={HANDLE_FIELD_CONFIG[formState.preferredContactMethod]?.inputType || 'text'}
            required
            value={formState.contactHandle}
            onChange={handleChange}
            placeholder={HANDLE_FIELD_CONFIG[formState.preferredContactMethod]?.placeholder || ''}
            className={`mt-1.5 w-full rounded-xl border bg-[#070e1c] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 transition-colors focus:outline-none ${
              fieldErrors.contactHandle
                ? 'border-rose-400 focus:border-rose-400'
                : 'border-slate-700/90 focus:border-[#00e5ff]'
            }`}
          />
          {fieldErrors.contactHandle && (
            <p className="mt-1 text-xs text-rose-300">{fieldErrors.contactHandle}</p>
          )}
        </div>

        <div>
          <label
            htmlFor={`${idPrefix}-experience`}
            className="block font-mono text-xs uppercase tracking-wider text-slate-300"
          >
            Trading Experience
          </label>
          <select
            id={`${idPrefix}-experience`}
            name="tradingExperience"
            value={formState.tradingExperience}
            onChange={handleChange}
            className="mt-1.5 w-full rounded-xl border border-slate-700/90 bg-[#070e1c] px-3.5 py-2.5 text-sm text-white transition-colors focus:border-[#00e5ff] focus:outline-none"
          >
            {EXPERIENCE_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor={`${idPrefix}-market`}
            className="block font-mono text-xs uppercase tracking-wider text-slate-300"
          >
            Market Preference <span className="text-[#00ff88]">*</span>
          </label>
          <select
            id={`${idPrefix}-market`}
            name="marketPreference"
            required
            value={formState.marketPreference}
            onChange={handleChange}
            className={`mt-1.5 w-full rounded-xl border bg-[#070e1c] px-3.5 py-2.5 text-sm text-white transition-colors focus:outline-none ${
              fieldErrors.marketPreference
                ? 'border-rose-400 focus:border-rose-400'
                : 'border-slate-700/90 focus:border-[#00e5ff]'
            }`}
          >
            <option value="">Select market preference</option>
            {MARKET_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          {fieldErrors.marketPreference && (
            <p className="mt-1 text-xs text-rose-300">{fieldErrors.marketPreference}</p>
          )}
        </div>

        <div>
          <label
            htmlFor={`${idPrefix}-contact-method`}
            className="block font-mono text-xs uppercase tracking-wider text-slate-300"
          >
            Preferred Contact Method
          </label>
          <select
            id={`${idPrefix}-contact-method`}
            name="preferredContactMethod"
            value={formState.preferredContactMethod}
            onChange={handleChange}
            className="mt-1.5 w-full rounded-xl border border-slate-700/90 bg-[#070e1c] px-3.5 py-2.5 text-sm text-white transition-colors focus:border-[#00e5ff] focus:outline-none"
          >
            {CONTACT_METHODS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor={`${idPrefix}-strategy`}
          className="block font-mono text-xs uppercase tracking-wider text-slate-300"
        >
          Strategy Description <span className="text-slate-500">(Optional)</span>
        </label>
        <textarea
          id={`${idPrefix}-strategy`}
          name="strategyDescription"
          rows={4}
          value={formState.strategyDescription}
          onChange={handleChange}
          placeholder="Describe your rules, indicators, or broker/exchange goals..."
          className={`mt-1.5 min-h-[130px] w-full rounded-xl border bg-[#070e1c] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 transition-colors focus:outline-none ${
            fieldErrors.strategyDescription
              ? 'border-rose-400 focus:border-rose-400'
              : 'border-slate-700/90 focus:border-[#00e5ff]'
          }`}
        />
        {fieldErrors.strategyDescription && (
          <p className="mt-1 text-xs text-rose-300">{fieldErrors.strategyDescription}</p>
        )}
        <p className="mt-1.5 font-mono text-[11px] text-slate-400">
          Do not enter broker passwords, API secret keys, trading account credentials, or OTPs.
        </p>
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="glow-btn-primary inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-bold tracking-wide disabled:cursor-not-allowed disabled:opacity-65"
      >
        {submitting ? 'SUBMITTING REQUEST...' : 'REQUEST FREE SOFTWARE DEMO'}
        {!submitting && <ArrowRightIcon className="h-4 w-4" />}
      </button>

      <p className="text-center font-mono text-xs text-slate-400">
        Your information will only be used to respond to your enquiry.
      </p>
    </form>
  );
}
