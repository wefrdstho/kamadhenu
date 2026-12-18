"use client";

import { useRef, useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { categories } from "@/data/categories";
import {
  buildEnquiryDraft, todayInIndia, validateEnquiry, whatsappDraftUrl, whatsappRecipient,
  type EnquiryErrors, type EnquiryInput,
} from "@/lib/enquiry";
import { Arrow } from "@/components/ui/arrow";

const fieldLabels: Record<keyof EnquiryInput, string> = {
  name: "Customer name", phone: "Phone number", shootType: "Shoot type",
  date: "Preferred date", location: "Location", description: "Project description",
};

export function EnquiryEntry({ studioNumber }: { studioNumber: string }) {
  const searchParams = useSearchParams();
  const requested = searchParams.get("shoot") ?? "";
  const initialShoot = categories.some((category) => category.id === requested) ? requested : "";
  return <EnquiryForm key={initialShoot} studioNumber={studioNumber} initialShoot={initialShoot} />;
}

function EnquiryForm({ studioNumber, initialShoot }: { studioNumber: string; initialShoot: string }) {
  const [fields, setFields] = useState<EnquiryInput>({
    name: "", phone: "", shootType: initialShoot, date: "", location: "", description: "",
  });
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [draft, setDraft] = useState<string | null>(null);
  const errorSummary = useRef<HTMLDivElement>(null);
  const reviewHeading = useRef<HTMLHeadingElement>(null);
  const configured = whatsappRecipient(studioNumber) !== null;
  const url = draft ? whatsappDraftUrl(studioNumber, draft) : null;

  function update(field: keyof EnquiryInput, value: string) {
    setFields((previous) => ({ ...previous, [field]: value }));
    setErrors((previous) => ({ ...previous, [field]: undefined }));
    setDraft(null); // Never leave a stale handoff link after an edit.
  }

  function review(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const result = validateEnquiry(fields, todayInIndia(), categories.map((category) => category.id));
    setErrors(result.errors);
    if (Object.keys(result.errors).length) {
      setDraft(null);
      requestAnimationFrame(() => errorSummary.current?.focus());
      return;
    }
    const label = categories.find((category) => category.id === result.input.shootType)!.label;
    setDraft(buildEnquiryDraft(result.input, label));
    requestAnimationFrame(() => reviewHeading.current?.focus());
  }

  const errorKeys = (Object.keys(errors) as (keyof EnquiryInput)[]).filter((key) => errors[key]);
  const accessibility = (field: keyof EnquiryInput, hint?: string) => ({
    "aria-invalid": errors[field] ? true as const : undefined,
    "aria-describedby": [hint, errors[field] ? field + "-error" : undefined].filter(Boolean).join(" ") || undefined,
  });
  const error = (field: keyof EnquiryInput) => errors[field] ? (
    <p className="field-error" id={field + "-error"}>{errors[field]}</p>
  ) : null;

  return (
    <div className="enquiry-form-container">
      {!configured && (
        <div className="configuration-note" role="status">
          <p><strong>Studio contact configuration needed.</strong> Draft review is available. WhatsApp requires a verified studio number.</p>
        </div>
      )}
      <form className="enquiry-form" noValidate onSubmit={review} aria-describedby="enquiry-privacy">
        <p className="form-legend">All fields are required unless marked optional.</p>
        {errorKeys.length > 0 && (
          <div className="error-summary" ref={errorSummary} tabIndex={-1} role="alert" aria-labelledby="error-summary-title">
            <h2 id="error-summary-title">Please check {errorKeys.length} {errorKeys.length === 1 ? "field" : "fields"}.</h2>
            <ul>{errorKeys.map((key) => <li key={key}><a href={"#" + key}>{fieldLabels[key]}: {errors[key]}</a></li>)}</ul>
          </div>
        )}
        <div className="form-grid">
          <div className="form-field">
            <label htmlFor="name">Customer name</label>
            <input id="name" name="name" autoComplete="name" required maxLength={80} value={fields.name}
              onChange={(event) => update("name", event.target.value)} {...accessibility("name")} />
            {error("name")}
          </div>
          <div className="form-field">
            <label htmlFor="phone">Phone number</label>
            <input id="phone" name="phone" type="tel" autoComplete="tel" required maxLength={30} value={fields.phone}
              onChange={(event) => update("phone", event.target.value)} {...accessibility("phone", "phone-hint")} />
            <p className="field-hint" id="phone-hint">Include your country code if possible.</p>
            {error("phone")}
          </div>
          <div className="form-field">
            <label htmlFor="shootType">Shoot type</label>
            <select id="shootType" name="shootType" required value={fields.shootType}
              onChange={(event) => update("shootType", event.target.value)} {...accessibility("shootType")}>
              <option value="">Choose a shoot type</option>
              {categories.map((category) => <option key={category.id} value={category.id}>{category.label}</option>)}
            </select>
            {error("shootType")}
          </div>
          <div className="form-field">
            <label htmlFor="date">Preferred date</label>
            <input id="date" name="date" type="date" required min={todayInIndia()} value={fields.date}
              onChange={(event) => update("date", event.target.value)} {...accessibility("date", "date-hint")} />
            <p className="field-hint" id="date-hint">India time. This does not reserve a date.</p>
            {error("date")}
          </div>
          <div className="form-field form-wide">
            <label htmlFor="location">Location</label>
            <input id="location" name="location" autoComplete="off" required maxLength={160} value={fields.location}
              onChange={(event) => update("location", event.target.value)} {...accessibility("location", "location-hint")} />
            <p className="field-hint" id="location-hint">A city or proposed setting is enough. No full address needed.</p>
            {error("location")}
          </div>
          <div className="form-field form-wide">
            <label htmlFor="description">Project description <span>(optional)</span></label>
            <textarea id="description" name="description" rows={5} maxLength={1500} value={fields.description}
              onChange={(event) => update("description", event.target.value)} {...accessibility("description", "description-hint")} />
            <p className="field-hint" id="description-hint">A little about the mood, people or moments you have in mind. Up to 1,500 characters.</p>
            {error("description")}
          </div>
        </div>
        <p id="enquiry-privacy" className="enquiry-privacy">
          The site prepares your draft here without saving it or sending it to the studio. With a verified studio number, you can open it separately in WhatsApp and decide whether to send it there. WhatsApp&apos;s privacy terms apply. Reviewing a draft does not confirm a booking.
        </p>
        <button className="button-primary" type="submit">Review enquiry draft <Arrow diagonal /></button>
      </form>
      {draft && (
        <section className="draft-review" aria-labelledby="draft-title">
          <p className="eyebrow">Draft ? Not sent</p>
          <h2 ref={reviewHeading} tabIndex={-1} id="draft-title">Review your enquiry</h2>
          <p>Check the details below. Editing any field clears this preview until you review it again.</p>
          <pre id="enquiry-draft">{draft}</pre>
          {url ? (
            <a className="button-primary" href={url} target="_blank" rel="noopener noreferrer" referrerPolicy="no-referrer">
              Open WhatsApp draft <Arrow diagonal />
              <span className="sr-only"> (opens a new tab; message is not sent automatically)</span>
            </a>
          ) : (
            <p className="configuration-note">Configuration needed: no WhatsApp link can be opened until the studio provides a verified number.</p>
          )}
        </section>
      )}
    </div>
  );
}
