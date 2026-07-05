import type { Metadata } from "next";
import Link from "next/link";

import {
  hasSanityWriteToken,
  isSanityConfigured,
  requiredSanityEnvVars
} from "@/sanity/env";

export const metadata: Metadata = {
  title: "Admin",
  robots: {
    index: false,
    follow: false
  }
};

export default function AdminPage() {
  return (
    <section className="container-shell py-12 sm:py-16">
      <div className="card max-w-4xl p-8">
        <p className="eyebrow">CMS admin</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight text-slate-950">
          Sanity CMS is now the production content layer
        </h1>
        <p className="mt-4 text-base leading-7 text-slate-600">
          Office staff will manage the live website through Sanity Studio. This page is the handoff point into the Studio and the setup guide.
        </p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl bg-slate-50 p-5">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
              Studio status
            </p>
            <p className="mt-3 text-sm leading-6 text-slate-700">
              {isSanityConfigured
                ? "Sanity environment variables are present. You can open the Studio route below."
                : "Sanity environment variables are not set yet. Add them first, then open Studio."}
            </p>
            <div className="mt-4 rounded-xl border border-slate-200 bg-white p-4 text-xs leading-6 text-slate-600">
              {requiredSanityEnvVars.map((name) => (
                <p key={name}>{name}</p>
              ))}
              <p className="mt-2 text-slate-500">
                Seed token: {hasSanityWriteToken ? "Present" : "Missing"}
              </p>
            </div>
          </div>
          <div className="rounded-2xl bg-slate-50 p-5">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
              Editor workflow
            </p>
            <p className="mt-3 text-sm leading-6 text-slate-700">
              Editors will sign into Sanity, update text, images and PDFs in Studio, then publish changes without touching code.
            </p>
            <p className="mt-4 text-xs leading-6 text-slate-500">
              If Studio shows a 404 after setup, restart the local app so the new route is picked up.
            </p>
          </div>
        </div>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link href="/studio" className="button-base button-accent">
            Open Sanity Studio
          </Link>
          <Link href="/downloads" className="button-base button-secondary">
            View downloads page
          </Link>
        </div>
      </div>
    </section>
  );
}
