"use client";

import Script from "next/script";
import { useEffect, useRef, useState } from "react";
import { ENQUIRY_TYPES, FIELD_ORDER, HONEYPOT, PREFERENCES, clean, validate, type EnquiryErrors, type EnquiryInput } from "@/lib/enquiry";
import { CONTACT } from "@/lib/site";

const SITE_KEY = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY || "";

type Status = { kind: "idle" } | { kind: "sending" } | { kind: "sent"; reference: string } | { kind: "failed"; message: string };

const LABELS: Record<keyof EnquiryInput, string> = {
  name: "Your name",
  phone: "Phone",
  email: "Email",
  preference: "How should we reply?",
  type: "What is your enquiry about?",
  plan: "Strata plan number or property address",
  message: "Anything else we should know?",
};

const QUERY_ERRORS: Record<string, string> = {
  invalid: "Some details were missing. Please check the form and try again.",
  captcha: "Please tick “I'm not a robot” and try again.",
  rate: "Too many messages were sent from this connection. Please call us instead.",
};

export function ContactForm() {
  const form = useRef<HTMLFormElement>(null);
  const summary = useRef<HTMLDivElement>(null);
  const success = useRef<HTMLHeadingElement>(null);
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const started = useRef(0);
  useEffect(() => {
    started.current = Date.now();
    // After a send without JavaScript the server returns here with ?error=...
    const code = new URLSearchParams(window.location.search).get("error");
    if (code) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- one-off read of the URL after the page loads
      setStatus({ kind: "failed", message: QUERY_ERRORS[code] ?? `Your message could not be sent. Please call us on ${CONTACT.phone}.` });
    }
  }, []);

  function read(): EnquiryInput {
    const d = new FormData(form.current!);
    return clean(Object.fromEntries(FIELD_ORDER.map((k) => [k, d.get(k)])));
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status.kind === "sending") return;
    const values = read();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) {
      setStatus({ kind: "idle" });
      requestAnimationFrame(() => summary.current?.focus());
      return;
    }
    setStatus({ kind: "sending" });
    const d = new FormData(form.current!);
    try {
      const res = await fetch("/api/enquiry/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, [HONEYPOT]: d.get(HONEYPOT), startedAt: started.current, "g-recaptcha-response": d.get("g-recaptcha-response") }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.ok) {
        setStatus({ kind: "sent", reference: data.reference });
        requestAnimationFrame(() => success.current?.focus());
        return;
      }
      if (data.errors) {
        setErrors(data.errors);
        setStatus({ kind: "idle" });
        requestAnimationFrame(() => summary.current?.focus());
        return;
      }
      setStatus({ kind: "failed", message: data.message || `Your message could not be sent. Please call us on ${CONTACT.phone}.` });
      requestAnimationFrame(() => summary.current?.focus());
    } catch {
      setStatus({ kind: "failed", message: `We couldn't reach the server. Check your connection, or call us on ${CONTACT.phone}.` });
      requestAnimationFrame(() => summary.current?.focus());
    }
    const w = window as unknown as { grecaptcha?: { reset: () => void } };
    w.grecaptcha?.reset();
  }

  if (status.kind === "sent") {
    return (
      <div className="form-success" role="status">
        <h2 ref={success} tabIndex={-1}>
          Thank you, we have your enquiry
        </h2>
        <p>A Qualified Valuer will be in touch, usually the same day. If it&rsquo;s urgent, call {CONTACT.phone}.</p>
        <p className="updated">Reference: {status.reference}</p>
      </div>
    );
  }

  const errorList = FIELD_ORDER.filter((k) => errors[k]);
  const err = (k: keyof EnquiryInput) => (errors[k] ? `${k}-error` : undefined);
  const hint = (k: keyof EnquiryInput, h?: string) => [h, err(k)].filter(Boolean).join(" ") || undefined;

  return (
    <form ref={form} className="form" action="/api/enquiry/" method="post" noValidate onSubmit={onSubmit} aria-describedby="form-intro">
      <p id="form-intro" className="field__hint">
        Fields marked required must be completed. We use your details only to reply to this enquiry.
      </p>
      <div ref={summary} tabIndex={-1} aria-live="assertive">
        {errorList.length > 0 ? (
          <div className="form-alert">
            <h2>
              There {errorList.length === 1 ? "is a problem with 1 field" : `are problems with ${errorList.length} fields`}
            </h2>
            <ul>
              {errorList.map((k) => (
                <li key={k}>
                  <a href={`#${k}`}>{errors[k]}</a>
                </li>
              ))}
            </ul>
          </div>
        ) : status.kind === "failed" ? (
          <div className="form-alert">
            <h2>Your message was not sent</h2>
            <p>
              {status.message} <a href={CONTACT.phoneHref}>Call {CONTACT.phone}</a>
            </p>
          </div>
        ) : null}
      </div>

      <div className="form-row form-row--2">
        <div className={`field${errors.name ? " field--error" : ""}`}>
          <label htmlFor="name">
            {LABELS.name} <span className="req">(required)</span>
          </label>
          {errors.name ? <p className="field__error" id="name-error">{errors.name}</p> : null}
          <input id="name" name="name" autoComplete="name" required aria-invalid={!!errors.name} aria-describedby={hint("name")} />
        </div>
        <div className={`field${errors.phone ? " field--error" : ""}`}>
          <label htmlFor="phone">
            {LABELS.phone} <span className="req">(required)</span>
          </label>
          {errors.phone ? <p className="field__error" id="phone-error">{errors.phone}</p> : null}
          <input id="phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" required aria-invalid={!!errors.phone} aria-describedby={hint("phone")} />
        </div>
      </div>

      <div className={`field${errors.email ? " field--error" : ""}`}>
        <label htmlFor="email">{LABELS.email}</label>
        <p className="field__hint" id="email-hint">
          Needed if you&rsquo;d like us to email you back.
        </p>
        {errors.email ? <p className="field__error" id="email-error">{errors.email}</p> : null}
        <input id="email" name="email" type="email" autoComplete="email" aria-invalid={!!errors.email} aria-describedby={hint("email", "email-hint")} />
      </div>

      <fieldset className="fieldset" id="preference" tabIndex={-1} aria-describedby={err("preference")}>
        <legend>
          {LABELS.preference} <span className="req">(required)</span>
        </legend>
        {errors.preference ? <p className="field__error" id="preference-error">{errors.preference}</p> : null}
        <div className="choices choices--inline">
          {PREFERENCES.map((p) => (
            <label key={p.value} className="choice">
              <input type="radio" name="preference" value={p.value} required />
              {p.label}
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset className="fieldset" id="type" tabIndex={-1} aria-describedby={err("type")}>
        <legend>
          {LABELS.type} <span className="req">(required)</span>
        </legend>
        {errors.type ? <p className="field__error" id="type-error">{errors.type}</p> : null}
        <div className="choices">
          {ENQUIRY_TYPES.map((t) => (
            <label key={t.value} className="choice">
              <input type="radio" name="type" value={t.value} required />
              {t.label}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="field">
        <label htmlFor="plan">{LABELS.plan}</label>
        <p className="field__hint" id="plan-hint">
          For example SP 12345, or the street address of the development.
        </p>
        <input id="plan" name="plan" aria-describedby="plan-hint" />
      </div>

      <div className="field">
        <label htmlFor="message">{LABELS.message}</label>
        <p className="field__hint" id="message-hint">
          Number of lots, development lots, common property, your deadline.
        </p>
        <textarea id="message" name="message" rows={6} aria-describedby="message-hint" />
      </div>

      <div className="hp" aria-hidden="true">
        <label htmlFor={HONEYPOT}>Leave this field empty</label>
        <input id={HONEYPOT} name={HONEYPOT} tabIndex={-1} autoComplete="off" />
      </div>

      {SITE_KEY ? (
        <>
          <Script src="https://www.google.com/recaptcha/api.js" strategy="lazyOnload" />
          <div className="g-recaptcha" data-sitekey={SITE_KEY} />
        </>
      ) : null}

      <div className="form-foot">
        <button className="btn btn--primary" type="submit" aria-busy={status.kind === "sending"}>
          {status.kind === "sending" ? "Sending…" : "Send enquiry"}
        </button>
        <p>Prefer to talk? Call {CONTACT.phone}, {CONTACT.hours}.</p>
      </div>
    </form>
  );
}
