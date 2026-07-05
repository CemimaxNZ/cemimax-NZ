import Link from "next/link";

import { StudioClient } from "@/components/studio-client";
import { isSanityConfigured } from "@/sanity/env";

export { metadata, viewport } from "next-sanity/studio";

export const dynamic = "force-static";

export default function StudioPage() {
  if (!isSanityConfigured) {
    return (
      <section className="container-shell py-16">
        <div className="card max-w-3xl p-8">
          <p className="eyebrow">Sanity setup needed</p>
          <h1 className="mt-4 text-3xl font-semibold text-slate-950">
            Connect a Sanity project to open the real CMS dashboard
          </h1>
          <p className="mt-4 text-base leading-7 text-slate-600">
            This project has been prepared for Sanity CMS, but the required environment variables are not set yet.
            Add your Sanity project ID and dataset, then refresh this page.
          </p>
          <div className="mt-5 rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm leading-6 text-slate-600">
            <p>Expected file: <code>.env.local</code></p>
            <p>Required values: <code>NEXT_PUBLIC_SANITY_PROJECT_ID</code> and <code>NEXT_PUBLIC_SANITY_DATASET</code></p>
            <p>After updating env vars, restart the local app before trying Studio again.</p>
          </div>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Link href="/admin" className="button-base button-secondary">
              Back to admin help
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return <StudioClient />;
}
