"use client";

import { useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { services } from "@/lib/data/services";
import { CheckCircle2 } from "lucide-react";
import { contactChannels } from "@/lib/data/site";
import { trackEvent } from "@/lib/analytics";

interface FormState {
  name: string;
  phone: string;
  email: string;
  service: string;
  customerType: string;
  location: string;
  message: string;
  /** Honeypot: hidden from people, filled in by spam bots. */
  website: string;
}

type FieldErrors = Partial<Record<keyof FormState, string>>;

const initialState: FormState = {
  name: "",
  phone: "",
  email: "",
  service: "",
  customerType: "",
  location: "",
  message: "",
  website: "",
};

function validate(state: FormState): FieldErrors {
  const errors: FieldErrors = {};
  if (!state.name.trim()) errors.name = "Please enter your name.";
  if (!state.phone.trim()) errors.phone = "Please enter a phone number so we can reach you.";
  if (state.email && !/^\S+@\S+\.\S+$/.test(state.email)) {
    errors.email = "Please enter a valid email address.";
  }
  if (!state.message.trim()) errors.message = "Tell us a little about the job.";
  return errors;
}

export function ContactForm() {
  const searchParams = useSearchParams();
  const requestedService = searchParams.get("service");
  // Links such as /contact?service=pest-control preselect the service.
  const [values, setValues] = useState<FormState>(() => ({
    ...initialState,
    service: services.some((service) => service.slug === requestedService) ? (requestedService ?? "") : "",
  }));
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  function handleChange<K extends keyof FormState>(key: K, value: FormState[K]) {
    setValues((prev) => ({ ...prev, [key]: value }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fieldErrors = validate(values);
    setErrors(fieldErrors);
    if (Object.keys(fieldErrors).length > 0) return;

    setStatus("submitting");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (!response.ok) throw new Error("Request failed");
      trackEvent("quote_submitted", { service: values.service || "not_selected" });
      setStatus("success");
      setValues(initialState);
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div
        role="status"
        className="flex flex-col items-center gap-3 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-highlight)] p-8 text-center"
      >
        <CheckCircle2 className="size-8 text-[var(--color-accent-ink)]" aria-hidden="true" />
        <p className="text-lg font-medium text-[var(--color-ink)]">
          Thank you — your request has been sent.
        </p>
        <p className="text-sm text-[var(--color-muted)]">
          We will contact you as soon as we can during business hours to confirm your quotation.
        </p>
      </div>
    );
  }

  return (
    <form noValidate onSubmit={handleSubmit} className="grid gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <Label htmlFor="name">Full name</Label>
          <Input
            id="name"
            name="name"
            autoComplete="name"
            invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "name-error" : undefined}
            value={values.name}
            onChange={(e) => handleChange("name", e.target.value)}
          />
          {errors.name ? (
            <p id="name-error" className="mt-1.5 text-xs text-[var(--color-danger)]">
              {errors.name}
            </p>
          ) : null}
        </div>
        <div>
          <Label htmlFor="phone">Phone number</Label>
          <Input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="07XX XXX XXX"
            invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "phone-error" : undefined}
            value={values.phone}
            onChange={(e) => handleChange("phone", e.target.value)}
          />
          {errors.phone ? (
            <p id="phone-error" className="mt-1.5 text-xs text-[var(--color-danger)]">
              {errors.phone}
            </p>
          ) : null}
        </div>
      </div>

      <div>
        <Label htmlFor="email">Email (optional)</Label>
        <Input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? "email-error" : undefined}
          value={values.email}
          onChange={(e) => handleChange("email", e.target.value)}
        />
        {errors.email ? (
          <p id="email-error" className="mt-1.5 text-xs text-[var(--color-danger)]">
            {errors.email}
          </p>
        ) : null}
      </div>

      <div>
        <Label htmlFor="service">Service needed</Label>
        <select
          id="service"
          name="service"
          value={values.service}
          onChange={(e) => handleChange("service", e.target.value)}
          className="h-11 w-full rounded-[var(--radius-sm)] border border-[var(--color-border)] bg-[var(--color-surface)] px-3.5 text-sm text-[var(--color-ink)] focus:border-[var(--color-primary)]"
        >
          <option value="">Select a service</option>
          {services.map((service) => (
            <option key={service.slug} value={service.slug}>
              {service.name}
            </option>
          ))}
          <option value="other">Something else</option>
        </select>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <Label htmlFor="customerType">This enquiry is for</Label>
          <select
            id="customerType"
            name="customerType"
            value={values.customerType}
            onChange={(e) => handleChange("customerType", e.target.value)}
            className="h-11 w-full rounded-[var(--radius-sm)] border border-[var(--color-border)] bg-[var(--color-surface)] px-3.5 text-sm text-[var(--color-ink)] focus:border-[var(--color-primary)]"
          >
            <option value="">Select one</option>
            <option value="Home or Airbnb">A home or Airbnb</option>
            <option value="Business or property">A business or property</option>
          </select>
        </div>
        <div>
          <Label htmlFor="location">Area or location</Label>
          <Input
            id="location"
            name="location"
            autoComplete="off"
            placeholder="e.g. Milimani, Nakuru"
            value={values.location}
            onChange={(e) => handleChange("location", e.target.value)}
          />
        </div>
      </div>

      {/* Honeypot field: hidden from people and assistive technology. */}
      <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
        <label htmlFor="website">Leave this field empty</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.website}
          onChange={(e) => handleChange("website", e.target.value)}
        />
      </div>

      <div>
        <Label htmlFor="message">Tell us about the job</Label>
        <Textarea
          id="message"
          name="message"
          invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "message-error" : undefined}
          value={values.message}
          onChange={(e) => handleChange("message", e.target.value)}
          placeholder="Property size, preferred date, and any specific concerns…"
        />
        {errors.message ? (
          <p id="message-error" className="mt-1.5 text-xs text-[var(--color-danger)]">
            {errors.message}
          </p>
        ) : null}
      </div>

      {status === "error" ? (
        <p role="alert" className="text-sm text-[var(--color-danger)]">
          Your request could not be sent. Please try again, or contact us directly on{" "}
          <a href={contactChannels.find((c) => c.type === "phone")?.href} className="font-semibold underline">
            {contactChannels.find((c) => c.type === "phone")?.value}
          </a>{" "}
          or{" "}
          <a
            href={contactChannels.find((c) => c.type === "whatsapp")?.href}
            className="font-semibold underline"
            target="_blank"
            rel="noopener noreferrer"
          >
            WhatsApp
          </a>
          .
        </p>
      ) : null}

      <Button type="submit" size="lg" disabled={status === "submitting"}>
        {status === "submitting" ? "Sending…" : "Send Request"}
      </Button>
    </form>
  );
}
