import { useEffect, useId, useRef, useState, type FormEvent } from 'react';
import { getWebsitePlanById, WEBSITE_PLANS } from '../data/plans';
import { SERVICES } from '../data/services';
import { BRAND, CONTACT, getSiteConfig } from '../data/site';
import { trackContactSubmit, trackWhatsAppClick } from '../lib/analytics';
import { useRouter } from '../lib/router';

interface FieldErrors {
  name?: string;
  email?: string;
  message?: string;
}

const WEDDING_WEBSITE_OPTION = 'Wedding Website — Starting at ₹999';

function resolveOptionFromSearch(search: string): string | null {
  const planId = new URLSearchParams(search).get('plan')?.toLowerCase();
  if (!planId) return null;
  if (planId === 'wedding-website') {
    return WEDDING_WEBSITE_OPTION;
  }
  const matchedPlan = getWebsitePlanById(planId);
  if (matchedPlan) {
    return `Website Development — ${matchedPlan.name} Plan (${matchedPlan.priceDisplay})`;
  }
  return null;
}

type SubmissionState =
  | { kind: 'idle' }
  | { kind: 'submitting' }
  | { kind: 'unconfigured'; mailtoHref: string }
  | { kind: 'sent' }
  | { kind: 'error'; text: string };

export function ContactForm() {
  const { contactEndpoint } = getSiteConfig();
  const { search } = useRouter();
  const initialSelected = resolveOptionFromSearch(search) ?? SERVICES[0].title;

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState(initialSelected);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<SubmissionState>({ kind: 'idle' });

  useEffect(() => {
    const resolved = resolveOptionFromSearch(search);
    if (resolved) {
      setService(resolved);
    }
  }, [search]);

  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  const nameId = useId();
  const emailId = useId();
  const serviceId = useId();
  const messageId = useId();

  const validate = (): FieldErrors => {
    const next: FieldErrors = {};
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (trimmedName.length < 2) {
      next.name = 'Enter your name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      next.email = 'Enter a valid email address such as name@example.com.';
    }
    if (trimmedMessage.length < 10) {
      next.message =
        'Describe your project briefly (at least 10 characters).';
    }
    return next;
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      `${BRAND.name} Inquiry: ${service} (${name.trim()})`,
    );
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\nService: ${service}\n\nProject Details:\n${message.trim()}`,
    );
    return `${CONTACT.emailHref}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);

    if (nextErrors.name) {
      nameRef.current?.focus();
      return;
    }
    if (nextErrors.email) {
      emailRef.current?.focus();
      return;
    }
    if (nextErrors.message) {
      messageRef.current?.focus();
      return;
    }

    if (!contactEndpoint) {
      trackContactSubmit(service, false);
      setStatus({
        kind: 'unconfigured',
        mailtoHref: buildMailtoHref(),
      });
      return;
    }

    setStatus({ kind: 'submitting' });
    try {
      const response = await fetch(contactEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          service,
          message: message.trim(),
          studio: BRAND.name,
        }),
      });

      if (!response.ok) {
        setStatus({
          kind: 'error',
          text: 'Your message could not be sent right now. Please try WhatsApp or email directly.',
        });
        return;
      }

      trackContactSubmit(service, true);
      setStatus({ kind: 'sent' });
      setName('');
      setEmail('');
      setMessage('');
      setErrors({});
    } catch {
      setStatus({
        kind: 'error',
        text: 'Network error while submitting the form. Please try WhatsApp or email directly.',
      });
    }
  };

  return (
    <form
      className="contact-form"
      data-endpoint={contactEndpoint}
      onSubmit={handleSubmit}
      noValidate
    >
      <h2>Send an inquiry</h2>
      <p>
        Share what you want to build with {BRAND.name}. Website plans start at ₹1,999 (Wedding Websites from ₹999); custom scopes are {BRAND.pricing}.
      </p>

      <div className="form-field">
        <label htmlFor={nameId} className="form-label">
          Your name
        </label>
        <input
          ref={nameRef}
          id={nameId}
          name="name"
          type="text"
          autoComplete="name"
          required
          className="form-control"
          value={name}
          onChange={(e) => setName(e.target.value)}
          aria-invalid={errors.name ? 'true' : undefined}
          aria-describedby={errors.name ? `${nameId}-err` : undefined}
        />
        <span id={`${nameId}-err`} className="form-error" role="status">
          {errors.name ?? ''}
        </span>
      </div>

      <div className="form-field">
        <label htmlFor={emailId} className="form-label">
          Email address
        </label>
        <input
          ref={emailRef}
          id={emailId}
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          required
          className="form-control"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          aria-invalid={errors.email ? 'true' : undefined}
          aria-describedby={errors.email ? `${emailId}-err` : undefined}
        />
        <span id={`${emailId}-err`} className="form-error" role="status">
          {errors.email ?? ''}
        </span>
      </div>

      <div className="form-field">
        <label htmlFor={serviceId} className="form-label">
          Service needed
        </label>
        <select
          id={serviceId}
          name="service"
          className="form-control"
          value={service}
          onChange={(e) => setService(e.target.value)}
        >
          <optgroup label="Digital Services">
            {SERVICES.map((item) => (
              <option key={item.id} value={item.title}>
                {item.title}
              </option>
            ))}
          </optgroup>
          <optgroup label="Website Development Plans">
            {WEBSITE_PLANS.map((plan) => {
              const label = `Website Development — ${plan.name} Plan (${plan.priceDisplay})`;
              return (
                <option key={plan.id} value={label}>
                  {label}
                </option>
              );
            })}
          </optgroup>
          <optgroup label="Special Celebration Showcase">
            <option value={WEDDING_WEBSITE_OPTION}>
              {WEDDING_WEBSITE_OPTION}
            </option>
          </optgroup>
        </select>
      </div>

      <div className="form-field">
        <label htmlFor={messageId} className="form-label">
          Project details
        </label>
        <textarea
          ref={messageRef}
          id={messageId}
          name="message"
          required
          className="form-control"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          aria-invalid={errors.message ? 'true' : undefined}
          aria-describedby={errors.message ? `${messageId}-err` : undefined}
        />
        <span id={`${messageId}-err`} className="form-error" role="status">
          {errors.message ?? ''}
        </span>
      </div>

      <div className="actions-row">
        <button
          type="submit"
          className="btn"
          disabled={status.kind === 'submitting'}
          aria-busy={status.kind === 'submitting'}
        >
          {status.kind === 'submitting' ? 'Sending...' : 'Request Quote'}
        </button>
      </div>

      {status.kind === 'unconfigured' && (
        <div className="form-status" role="status" aria-live="polite">
          <p>
            Nothing was sent automatically because no form submission endpoint is
            configured yet (VITE_CONTACT_ENDPOINT). Send this validated inquiry
            using your email app or WhatsApp instead:
          </p>
          <div className="actions-row">
            <a href={status.mailtoHref} className="btn btn--quiet">
              Send via Email App
            </a>
            <a
              href={CONTACT.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--quiet"
              onClick={() => trackWhatsAppClick('contact_form_fallback')}
            >
              Message on WhatsApp
            </a>
          </div>
        </div>
      )}

      {status.kind === 'sent' && (
        <div className="form-status" role="status" aria-live="polite">
          <p>
            Your inquiry has been submitted. Nikhil Thote will review it and
            respond via email.
          </p>
        </div>
      )}

      {status.kind === 'error' && (
        <div
          className="form-status form-status--error"
          role="alert"
          aria-live="assertive"
        >
          <p>{status.text}</p>
        </div>
      )}
    </form>
  );
}
