import Link from "next/link";
import Image from "next/image";
import { MapPin, Phone, Mail } from "lucide-react";

import { BrandLogo } from "@/components/brand-logo";
import { getSiteData } from "@/lib/content";
import { RichText } from "@/components/rich-text";
import { navLinks } from "@/lib/site";

export async function Footer() {
  const content = await getSiteData();

  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="container-shell grid gap-10 py-12 lg:grid-cols-[1.25fr_0.82fr_1fr]">
        <div>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:gap-8">
            <BrandLogo logo={content.settings.logo} />
            <Image
              src="/brand/floornz-member-2026.jpg"
              alt="FloorNZ member 2026 logo"
              width={200}
              height={200}
              className="mt-3 h-[88px] w-[88px] shrink-0 rounded-full object-contain sm:mt-4 sm:h-[104px] sm:w-[104px]"
            />
          </div>
          <RichText
            value={content.settings.companyDescription}
            variant="compact"
            className="mt-4 max-w-[34rem]"
          />
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-950">Pages</p>
          <div className="mt-4 flex flex-col gap-1.5 text-sm leading-5 text-slate-600">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} className="transition hover:text-accent">
                {link.label}
              </Link>
            ))}
            <Link href="/downloads" className="transition hover:text-accent">
              Downloads
            </Link>
          </div>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-950">Contact</p>
          <div className="mt-4 space-y-2.5 text-sm leading-5 text-slate-600">
            <p className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
              <span className="leading-5">
                <RichText value={content.settings.address} variant="compact" />
              </span>
            </p>
            <p className="flex items-center gap-2.5">
              <Phone className="h-4 w-4 shrink-0 text-accent" />
              <a href={`tel:${content.settings.phone.replace(/\s+/g, "")}`}>{content.settings.phone}</a>
            </p>
            <p className="flex items-center gap-2.5">
              <Mail className="h-4 w-4 shrink-0 text-accent" />
              <a href={`mailto:${content.settings.email}`}>{content.settings.email}</a>
            </p>
          </div>
        </div>
      </div>
      <div className="border-t border-slate-200">
        <div className="container-shell flex flex-col gap-2 py-5 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Cemimax New Zealand. All rights reserved.</p>
          <p>Built for lead generation, SEO, and future content expansion.</p>
        </div>
      </div>
    </footer>
  );
}
