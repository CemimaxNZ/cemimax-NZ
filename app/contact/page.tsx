import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";

import { ContactForms } from "@/components/contact-forms";
import { FadeIn } from "@/components/fade-in";
import { RichText } from "@/components/rich-text";
import { getSiteData, portableTextToPlainText } from "@/lib/content";
import { buildPageMetadata } from "@/lib/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const content = await getSiteData();
  const description =
    content.contactPage.seo.description ||
    portableTextToPlainText(content.contactPage.description) ||
    "Contact Cemimax New Zealand to ask about product suitability or discuss a flooring preparation project.";

  return buildPageMetadata({
    title: content.contactPage.seo.title || "Contact",
    description,
    canonicalPath: "/contact",
    ogImageUrl: content.contactPage.seo.ogImageUrl,
    ogImageAlt: content.contactPage.seo.ogImageAlt || "Contact Cemimax New Zealand"
  });
}

export default async function ContactPage() {
  const content = await getSiteData();
  const addressText = portableTextToPlainText(content.settings.address);
  const mapQuery = encodeURIComponent(addressText || content.settings.companyName);
  const mapEmbedUrl = `https://maps.google.com/maps?hl=en&q=${mapQuery}&t=&z=15&ie=UTF8&iwloc=&output=embed`;
  const mapLink = `https://www.google.com/maps/search/?api=1&query=${mapQuery}`;

  return (
    <>
      <section className="relative border-b border-slate-200 bg-white font-calibri">
        <iframe
          title="Cemimax New Zealand map"
          src={mapEmbedUrl}
          className="h-[320px] w-full md:h-[430px] xl:h-[470px]"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
        <a
          href={mapLink}
          target="_blank"
          rel="noreferrer"
          className="absolute bottom-5 right-5 inline-flex items-center justify-center rounded-full bg-accent px-5 py-3 text-sm font-semibold text-white shadow-[0_16px_36px_rgba(229,0,126,0.28)] transition hover:bg-[var(--accent-hover)]"
        >
          Open In Google Maps
        </a>
      </section>

      <section className="container-shell py-16 font-calibri lg:py-20">
        <div className="grid gap-8 xl:grid-cols-[0.92fr_1.08fr]">
          <FadeIn>
            <aside className="bg-slate-50 p-8 sm:p-10">
              <h1 className="text-5xl font-bold tracking-tight text-slate-950">Get In Touch.</h1>
              <div className="mt-6 h-[3px] w-16 bg-accent" />

              <div className="mt-12 space-y-9 text-slate-700">
                <div className="flex items-start gap-5">
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-[#f8ecdf]">
                    <MapPin className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <h2 className="text-3xl font-bold text-slate-950">Head Office</h2>
                    <div className="mt-3 text-lg leading-8 text-slate-700">
                      <RichText value={content.settings.address} variant="compact" />
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-5">
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-[#f8ecdf]">
                    <Mail className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <h2 className="text-3xl font-bold text-slate-950">Email Us</h2>
                    <a
                      href={`mailto:${content.settings.email}`}
                      className="mt-3 block text-lg leading-8 text-slate-700 hover:text-accent"
                    >
                      {content.settings.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-5">
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-[#f8ecdf]">
                    <Phone className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <h2 className="text-3xl font-bold text-slate-950">Call Us</h2>
                    <a
                      href={`tel:${content.settings.phone.replace(/\s+/g, "")}`}
                      className="mt-3 block text-lg leading-8 text-slate-700 hover:text-accent"
                    >
                      {content.settings.phone}
                    </a>
                  </div>
                </div>
              </div>

            </aside>
          </FadeIn>

          <FadeIn delayMs={100}>
            <ContactForms />
          </FadeIn>
        </div>
      </section>
    </>
  );
}
