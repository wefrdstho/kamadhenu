export interface EnquiryInput {
  name: string;
  phone: string;
  shootType: string;
  date: string;
  location: string;
  description: string;
}

export type EnquiryErrors = Partial<Record<keyof EnquiryInput, string>>;

export interface ValidatedEnquiry {
  input: EnquiryInput;
  errors: EnquiryErrors;
}

const singleLine = (value: string) => value.trim().replace(/\s+/g, " ");

export function todayInIndia(date = new Date()): string {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata", year: "numeric", month: "2-digit", day: "2-digit",
  }).formatToParts(date);
  const part = (name: string) => parts.find((item) => item.type === name)!.value;
  return `${part("year")}-${part("month")}-${part("day")}`;
}

export function validateEnquiry(raw: EnquiryInput, today: string, allowedTypes: readonly string[]): ValidatedEnquiry {
  const input: EnquiryInput = {
    name: singleLine(raw.name),
    phone: singleLine(raw.phone),
    shootType: raw.shootType,
    date: raw.date,
    location: singleLine(raw.location),
    description: raw.description.trim(),
  };
  const errors: EnquiryErrors = {};
  if (input.name.length < 2 || input.name.length > 80) errors.name = "Enter your name using 2–80 characters.";
  const phoneDigits = input.phone.replace(/\D/g, "");
  if (!/^\+?[\d\s().-]+$/.test(input.phone) || phoneDigits.length < 7 || phoneDigits.length > 15) {
    errors.phone = "Enter a phone number with 7–15 digits. Include your country code if possible.";
  }
  if (!allowedTypes.includes(input.shootType)) errors.shootType = "Choose a shoot type.";
  const parsedDate = new Date(input.date + "T00:00:00.000Z");
  const validDate = /^\d{4}-\d{2}-\d{2}$/.test(input.date) && Number.isFinite(parsedDate.getTime()) &&
    parsedDate.toISOString().slice(0, 10) === input.date;
  if (!validDate) errors.date = "Choose a valid preferred date.";
  else if (input.date < today) errors.date = "Choose today or a future date (India time).";
  if (input.location.length < 2 || input.location.length > 160) errors.location = "Enter a location using 2–160 characters.";
  if (input.description.length > 1500) errors.description = "Keep the project description within 1,500 characters.";
  return { input, errors };
}

export function buildEnquiryDraft(input: EnquiryInput, shootLabel: string): string {
  return [
    "Hello Kamadhenu Photography Studio,",
    "I would like to discuss a shoot. This is an enquiry, not a confirmed booking.",
    "",
    "Name: " + input.name,
    "Phone: " + input.phone,
    "Shoot type: " + shootLabel,
    "Preferred date: " + input.date,
    "Location: " + input.location,
    ...(input.description ? ["", "Project description:", input.description] : []),
    "",
    "Please let me know availability and the next steps.",
  ].join("\n");
}

export function whatsappRecipient(raw: string): string | null {
  const compact = raw.trim().replace(/[\s()-]/g, "").replace(/^\+/, "");
  return /^[1-9]\d{7,14}$/.test(compact) ? compact : null;
}

export function whatsappDraftUrl(number: string, draft: string): string | null {
  const recipient = whatsappRecipient(number);
  if (!recipient) return null;
  const url = new URL("https://wa.me/" + recipient);
  url.searchParams.set("text", draft);
  return url.toString();
}
