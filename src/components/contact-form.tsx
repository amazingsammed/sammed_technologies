"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { Mail, MessageCircle } from "lucide-react";
import { Button } from "@/components/button";
import { services } from "@/content/services";
import { mailtoLink, site, whatsappLink } from "@/content/site";

type FormState = {
  name: string;
  email: string;
  phone: string;
  service: string;
  budget: string;
  message: string;
};

const initialState: FormState = {
  name: "",
  email: "",
  phone: "",
  service: "",
  budget: "",
  message: "",
};

const inputClass =
  "w-full rounded-xl border border-ink/10 bg-surface px-4 py-3 text-sm text-ink placeholder:text-ink/35 transition focus:border-brand-500 focus:bg-white";

export function ContactForm() {
  const [form, setForm] = useState<FormState>(initialState);
  const [error, setError] = useState("");
  const [opened, setOpened] = useState<"whatsapp" | "email" | null>(null);

  function update(field: keyof FormState, value: string) {
    setForm((previous) => ({ ...previous, [field]: value }));
    if (error) setError("");
    if (opened) setOpened(null);
  }

  function validate() {
    if (!form.name.trim()) return "Please tell us your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      return "Please enter a valid email address.";
    }
    if (form.message.trim().length < 10) {
      return "Please add a little more detail about your project.";
    }
    return "";
  }

  function buildMessage() {
    return [
      "Hello Sammed Technologies,",
      "",
      `Name: ${form.name}`,
      `Email: ${form.email}`,
      form.phone ? `Phone: ${form.phone}` : "",
      form.service ? `Service: ${form.service}` : "",
      form.budget ? `Budget: ${form.budget}` : "",
      "",
      form.message,
    ]
      .filter(Boolean)
      .join("\n");
  }

  function handleWhatsApp(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const validationError = validate();
    if (validationError) {
      setError(validationError);
      return;
    }
    window.open(whatsappLink(buildMessage()), "_blank", "noopener,noreferrer");
    setOpened("whatsapp");
  }

  function handleEmail() {
    const validationError = validate();
    if (validationError) {
      setError(validationError);
      return;
    }
    window.location.href = mailtoLink(
      `Project enquiry from ${form.name}`,
      buildMessage(),
    );
    setOpened("email");
  }

  return (
    <form
      onSubmit={handleWhatsApp}
      className="rounded-3xl border border-ink/10 bg-white p-6 shadow-card sm:p-8"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Your name" htmlFor="name" required>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Kwame Mensah"
            className={inputClass}
            value={form.name}
            onChange={(event) => update("name", event.target.value)}
            required
          />
        </Field>

        <Field label="Email address" htmlFor="email" required>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@company.com"
            className={inputClass}
            value={form.email}
            onChange={(event) => update("email", event.target.value)}
            required
          />
        </Field>

        <Field label="Phone or WhatsApp" htmlFor="phone">
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="+233 50 000 0000"
            className={inputClass}
            value={form.phone}
            onChange={(event) => update("phone", event.target.value)}
          />
        </Field>

        <Field label="What do you need?" htmlFor="service">
          <select
            id="service"
            name="service"
            className={inputClass}
            value={form.service}
            onChange={(event) => update("service", event.target.value)}
          >
            <option value="">Select a service</option>
            {services.map((service) => (
              <option key={service.slug} value={service.title}>
                {service.title}
              </option>
            ))}
            <option value="Not sure yet">Not sure yet</option>
          </select>
        </Field>

        <Field label="Budget range" htmlFor="budget" className="sm:col-span-2">
          <select
            id="budget"
            name="budget"
            className={inputClass}
            value={form.budget}
            onChange={(event) => update("budget", event.target.value)}
          >
            <option value="">Select a range (optional)</option>
            <option value="Under GHS 5,000">Under GHS 5,000</option>
            <option value="GHS 5,000 – 15,000">GHS 5,000 – 15,000</option>
            <option value="GHS 15,000 – 50,000">GHS 15,000 – 50,000</option>
            <option value="GHS 50,000+">GHS 50,000+</option>
            <option value="Not sure yet">Not sure yet</option>
          </select>
        </Field>

        <Field
          label="Tell us about the project"
          htmlFor="message"
          required
          className="sm:col-span-2"
        >
          <textarea
            id="message"
            name="message"
            rows={5}
            placeholder="What are you trying to build, who is it for, and what is the deadline?"
            className={`${inputClass} resize-none`}
            value={form.message}
            onChange={(event) => update("message", event.target.value)}
            required
          />
        </Field>
      </div>

      {error ? (
        <p
          role="alert"
          className="mt-4 rounded-xl bg-rose-50 px-4 py-3 text-sm text-rose-700"
        >
          {error}
        </p>
      ) : null}

      {opened ? (
        <p
          role="status"
          className="mt-4 rounded-xl bg-emerald-50 px-4 py-3 text-sm text-emerald-800"
        >
          {opened === "whatsapp"
            ? "WhatsApp opened in a new tab. Press send there to deliver your message."
            : "Your email app should have opened with the message ready to send."}
        </p>
      ) : null}

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <Button type="submit" className="flex-1">
          <MessageCircle />
          Send via WhatsApp
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={handleEmail}
          className="flex-1"
        >
          <Mail />
          Send via email
        </Button>
      </div>

      <p className="mt-4 text-xs leading-relaxed text-ink/40">
        This opens WhatsApp or your email app with the message ready to send. No
        form data is stored on this site. You can also reach us directly at{" "}
        <a
          href={`mailto:${site.email}`}
          className="text-ink/60 underline underline-offset-4 hover:text-brand-700"
        >
          {site.email}
        </a>
        .
      </p>
    </form>
  );
}

function Field({
  label,
  htmlFor,
  required = false,
  className,
  children,
}: {
  label: string;
  htmlFor: string;
  required?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={className}>
      <label
        htmlFor={htmlFor}
        className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.12em] text-ink/45"
      >
        {label}
        {required ? <span className="text-rose-500"> *</span> : null}
      </label>
      {children}
    </div>
  );
}
