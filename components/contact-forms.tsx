"use client";

import { FormEvent, useState } from "react";
import { CheckCircle2, LoaderCircle } from "lucide-react";

type ContactFormState = {
  status: "idle" | "loading" | "success" | "error";
  message: string;
};

const initialState: ContactFormState = {
  status: "idle",
  message: ""
};

async function submitLead(payload: Record<string, string>, formType: string) {
  const response = await fetch("/api/lead", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ ...payload, formType })
  });

  if (!response.ok) {
    throw new Error("Unable to submit");
  }

  return response.json();
}

export function ContactForms() {
  const [contactState, setContactState] = useState(initialState);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const payload = Object.fromEntries(
      Array.from(formData.entries()).map(([key, value]) => [key, String(value)])
    );

    setContactState({ status: "loading", message: "" });

    try {
      await submitLead(payload, "contact");
      event.currentTarget.reset();
      setContactState({
        status: "success",
        message: "Thanks, your enquiry has been sent. Cemimax can follow up with the right system recommendation."
      });
    } catch (error) {
      setContactState({
        status: "error",
        message: "Something went wrong while sending the form. Please try again or email us directly."
      });
    }
  }

  return (
    <div className="bg-white p-6 font-calibri sm:p-8 lg:p-10">
      <form className="mx-auto max-w-4xl" onSubmit={handleSubmit}>
        <h2 className="text-4xl font-bold tracking-tight text-slate-950">Let&apos;s Talk With Us.</h2>
        <p className="mt-4 max-w-xl text-base leading-8 text-slate-600">
          Please fill out the form below and we will contact you back as soon as possible.
        </p>
        <div className="mt-10 grid gap-5">
          <label>
            <span className="mb-3 block text-xs font-semibold uppercase tracking-[0.38em] text-slate-900">
              Name
            </span>
            <input
              name="name"
              required
              className="w-full border border-slate-200 bg-slate-50 px-5 py-4 text-lg text-slate-900 outline-none transition focus:border-accent"
              placeholder="Name"
            />
          </label>
          <label>
            <span className="mb-3 block text-xs font-semibold uppercase tracking-[0.38em] text-slate-900">
              Company
            </span>
            <input
              name="company"
              className="w-full border border-slate-200 bg-slate-50 px-5 py-4 text-lg text-slate-900 outline-none transition focus:border-accent"
              placeholder="Company"
            />
          </label>
          <label>
            <span className="mb-3 block text-xs font-semibold uppercase tracking-[0.38em] text-slate-900">
              Phone
            </span>
            <input
              name="phone"
              className="w-full border border-slate-200 bg-slate-50 px-5 py-4 text-lg text-slate-900 outline-none transition focus:border-accent"
              placeholder="Phone"
            />
          </label>
          <label>
            <span className="mb-3 block text-xs font-semibold uppercase tracking-[0.38em] text-slate-900">
              Email
            </span>
            <input
              name="email"
              type="email"
              required
              className="w-full border border-slate-200 bg-slate-50 px-5 py-4 text-lg text-slate-900 outline-none transition focus:border-accent"
              placeholder="Email"
            />
          </label>
          <label>
            <span className="mb-3 block text-xs font-semibold uppercase tracking-[0.38em] text-slate-900">
              Message
            </span>
            <textarea
              name="message"
              required
              rows={6}
              className="w-full resize-y border border-slate-200 bg-slate-50 px-5 py-4 text-lg text-slate-900 outline-none transition focus:border-accent"
              placeholder="Message"
            />
          </label>
        </div>
        <button
          type="submit"
          className="mt-8 inline-flex w-full items-center justify-center bg-accent px-6 py-4 text-xl font-bold text-white opacity-100 transition hover:bg-[var(--accent-hover)] disabled:opacity-70"
          disabled={contactState.status === "loading"}
        >
          {contactState.status === "loading" ? (
            <>
              <LoaderCircle className="h-4 w-4 animate-spin text-white" />
              <span className="text-white">Sending...</span>
            </>
          ) : (
            <span className="text-white">Contact Us</span>
          )}
        </button>
        {contactState.message ? (
          <p
            className={`mt-4 flex items-start gap-2 text-sm ${contactState.status === "success" ? "text-emerald-700" : "text-red-600"}`}
          >
            {contactState.status === "success" ? <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" /> : null}
            {contactState.message}
          </p>
        ) : null}
      </form>
    </div>
  );
}
