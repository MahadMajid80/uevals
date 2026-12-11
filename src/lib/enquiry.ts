/** Contact form definition, shared by the browser and the server so both validate the same way. */

export const ENQUIRY_TYPES = [
  { value: "new-strata-plan", label: "Valuer's Certificate for a new strata plan" },
  { value: "subdivision", label: "Valuer's Certificate for a strata plan of subdivision" },
  { value: "community", label: "Valuer's Certificate for a community title plan" },
  { value: "reallocation", label: "Expert report to reallocate unit entitlements" },
  { value: "other", label: "Another valuation question" },
] as const;

export const PREFERENCES = [
  { value: "call", label: "Call me back" },
  { value: "email", label: "Email me back" },
] as const;

export const HONEYPOT = "company_website";
/** Submissions completed faster than this are treated as automated. */
export const MIN_FILL_MS = 2500;

export interface EnquiryInput {
  name: string;
  phone: string;
  email: string;
  preference: string;
  type: string;
  plan: string;
  message: string;
}

export type EnquiryErrors = Partial<Record<keyof EnquiryInput, string>>;

export const FIELD_ORDER: (keyof EnquiryInput)[] = ["name", "phone", "email", "preference", "type", "plan", "message"];

const LIMITS: Record<keyof EnquiryInput, number> = { name: 120, phone: 40, email: 200, preference: 10, type: 40, plan: 200, message: 4000 };

export function clean(raw: Partial<Record<keyof EnquiryInput, unknown>>): EnquiryInput {
  const s = (k: keyof EnquiryInput) => (typeof raw[k] === "string" ? (raw[k] as string) : "").replace(/\r\n/g, "\n").trim().slice(0, LIMITS[k]);
  return { name: s("name"), phone: s("phone"), email: s("email"), preference: s("preference"), type: s("type"), plan: s("plan"), message: s("message") };
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validate(v: EnquiryInput): EnquiryErrors {
  const e: EnquiryErrors = {};
  if (v.name.length < 2) e.name = "Enter your name.";
  const digits = v.phone.replace(/\D/g, "");
  if (!v.phone) e.phone = "Enter a phone number we can call you on.";
  else if (digits.length < 8 || !/^[+\d\s()-]+$/.test(v.phone)) e.phone = "Enter a phone number with at least 8 digits, for example 0418 259 750.";
  if (v.email && !EMAIL_RE.test(v.email)) e.email = "Enter an email address like name@example.com.";
  if (!PREFERENCES.some((p) => p.value === v.preference)) e.preference = "Choose how you'd like us to reply.";
  else if (v.preference === "email" && !v.email) e.email = "Enter your email address so we can email you back.";
  if (!ENQUIRY_TYPES.some((t) => t.value === v.type)) e.type = "Choose what your enquiry is about.";
  return e;
}

export const labelFor = (list: readonly { value: string; label: string }[], value: string) => list.find((i) => i.value === value)?.label ?? value;
