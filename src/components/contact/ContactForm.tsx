"use client";

import { useActionState } from "react";
import { submitContact, type ContactFormState } from "@/app/contact/actions";
import { SERVICES } from "@/data/services";

const initialState: ContactFormState = { ok: false };

const SERVICE_OPTIONS = [
  { value: "", label: "What are you interested in?" },
  ...SERVICES.map((s) => ({ value: s.slug, label: s.title })),
  { value: "other", label: "Something else" },
];

export function ContactForm() {
  const [state, formAction, pending] = useActionState(
    submitContact,
    initialState,
  );

  if (state?.ok && state.message) {
    return (
      <div
        className="rounded-2xl border border-yellow-600/35 bg-[#1A1A1A] p-8 text-center shadow-lg shadow-yellow-900/10"
        role="status"
        aria-live="polite"
      >
        <p className="text-lg font-semibold text-[#D4AF37]">Message sent</p>
        <p className="mt-3 text-stone-300">{state.message}</p>
      </div>
    );
  }

  return (
    <form
      action={formAction}
      className="rounded-2xl border border-yellow-600/25 bg-[#1A1A1A] p-6 shadow-lg shadow-black/20 sm:p-8"
      noValidate
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label
            htmlFor="contact-name"
            className="text-sm font-medium text-stone-300"
          >
            Name <span className="text-[#D4AF37]">*</span>
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            className="mt-2 w-full rounded-lg border border-white/10 bg-[#141414] px-4 py-3 text-[#f5f0e8] outline-none ring-amber-500/40 transition placeholder:text-stone-600 focus:border-amber-500/50 focus:ring-2"
            placeholder="Your name"
          />
          {state?.errors?.name ? (
            <p className="mt-1.5 text-sm text-red-400">{state.errors.name}</p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="text-sm font-medium text-stone-300"
          >
            Email <span className="text-[#D4AF37]">*</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            className="mt-2 w-full rounded-lg border border-white/10 bg-[#141414] px-4 py-3 text-[#f5f0e8] outline-none ring-amber-500/40 transition placeholder:text-stone-600 focus:border-amber-500/50 focus:ring-2"
            placeholder="you@company.com"
          />
          {state?.errors?.email ? (
            <p className="mt-1.5 text-sm text-red-400">{state.errors.email}</p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="contact-phone"
            className="text-sm font-medium text-stone-300"
          >
            Phone <span className="text-stone-600">(optional)</span>
          </label>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            className="mt-2 w-full rounded-lg border border-white/10 bg-[#141414] px-4 py-3 text-[#f5f0e8] outline-none ring-amber-500/40 transition placeholder:text-stone-600 focus:border-amber-500/50 focus:ring-2"
            placeholder="+94 …"
          />
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="contact-service"
            className="text-sm font-medium text-stone-300"
          >
            Service
          </label>
          <select
            id="contact-service"
            name="service"
            className="mt-2 w-full appearance-none rounded-lg border border-white/10 bg-[#141414] px-4 py-3 text-[#f5f0e8] outline-none ring-amber-500/40 transition focus:border-amber-500/50 focus:ring-2"
            defaultValue=""
          >
            {SERVICE_OPTIONS.map((o) => (
              <option key={o.value || "empty"} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="contact-message"
            className="text-sm font-medium text-stone-300"
          >
            Project details <span className="text-[#D4AF37]">*</span>
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={5}
            required
            className="mt-2 w-full resize-y rounded-lg border border-white/10 bg-[#141414] px-4 py-3 text-[#f5f0e8] outline-none ring-amber-500/40 transition placeholder:text-stone-600 focus:border-amber-500/50 focus:ring-2"
            placeholder="Timeline, deliverables, references, budget range—anything that helps."
          />
          {state?.errors?.message ? (
            <p className="mt-1.5 text-sm text-red-400">
              {state.errors.message}
            </p>
          ) : null}
        </div>
      </div>

      <button
        type="submit"
        disabled={pending}
        className="mt-8 inline-flex min-h-12 w-full items-center justify-center rounded-md bg-gradient-to-b from-amber-400 to-amber-600 px-8 py-3 text-base font-semibold text-[#080808] shadow-lg shadow-yellow-600/35 transition-[filter,opacity] hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {pending ? "Sending…" : "Send message"}
      </button>

      <p className="mt-4 text-center text-xs text-stone-500">
        We typically reply within 1–2 business days.
      </p>
    </form>
  );
}
