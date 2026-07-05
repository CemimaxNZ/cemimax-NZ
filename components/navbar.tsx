"use client";

import Image from "next/image";
import Link from "next/link";
import { Mail, Menu, Phone, X } from "lucide-react";
import { useState } from "react";
import { usePathname } from "next/navigation";

import { BrandLogo } from "@/components/brand-logo";
import { ButtonLink } from "@/components/button-link";
import { navLinks, siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

type NavbarProps = {
  logo?: {
    url?: string | null;
    alt?: string;
  } | null;
  phone?: string;
  email?: string;
};

export function Navbar({ logo, phone, email }: NavbarProps) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const socialIconMap = {
    Facebook: "/brand/social/facebook.png",
    Instagram: "/brand/social/instagram.png",
    YouTube: "/brand/social/youtube.png"
  } as const;

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/96 shadow-[0_10px_36px_rgba(16,24,40,0.08)] backdrop-blur-xl">
      <div className="hidden bg-[#1d1820] text-white lg:block">
        <div className="container-shell flex items-center justify-between py-2 text-sm">
          <div className="flex flex-wrap items-center gap-6">
            {phone ? (
              <a
                href={`tel:${phone.replace(/\s+/g, "")}`}
                className="inline-flex items-center gap-2 text-white/80 transition hover:text-white"
              >
                <Phone className="h-4 w-4 text-accent" />
                {phone}
              </a>
            ) : null}
            {email ? (
              <a
                href={`mailto:${email}`}
                className="inline-flex items-center gap-2 text-white/80 transition hover:text-white"
              >
                <Mail className="h-4 w-4 text-accent" />
                {email}
              </a>
            ) : null}
          </div>

          <div className="flex items-center gap-2">
            {siteConfig.socialLinks.map((social) => {
              const iconSrc = socialIconMap[social.platform as keyof typeof socialIconMap];

              return (
                <a
                  key={social.platform}
                  href={social.url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.platform}
                  className="inline-flex h-8 w-8 items-center justify-center transition"
                >
                  <Image src={iconSrc} alt={social.platform} width={32} height={32} className="h-8 w-8" />
                </a>
              );
            })}
          </div>
        </div>
      </div>

      <div className="container-shell flex items-center justify-between py-4">
        <Link href="/" className="flex items-center gap-3 text-slate-950">
          <BrandLogo logo={logo} priority variant="navbar" />
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {navLinks.filter((item) => item.href !== "/contact").map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "text-sm font-semibold uppercase tracking-[0.12em] text-slate-700 transition hover:text-[var(--accent)]",
                  active && "text-[var(--accent)]"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:block">
          <ButtonLink href="/contact" variant="accent">
            Contact Us
          </ButtonLink>
        </div>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 text-slate-900 lg:hidden"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open ? (
        <div className="border-t border-slate-200 bg-white lg:hidden">
          <div className="container-shell flex flex-col gap-4 py-4">
            {phone || email ? (
              <div className="mb-2 rounded-[1.25rem] bg-[#1d1820] px-4 py-4 text-sm text-white">
                {phone ? <p>{phone}</p> : null}
                {email ? <p className="mt-1 text-white/75">{email}</p> : null}
              </div>
            ) : null}
            <div className="flex items-center gap-2">
              {siteConfig.socialLinks.map((social) => {
                const iconSrc = socialIconMap[social.platform as keyof typeof socialIconMap];

                return (
                  <a
                    key={social.platform}
                    href={social.url}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={social.platform}
                    className="inline-flex h-9 w-9 items-center justify-center transition"
                  >
                    <Image src={iconSrc} alt={social.platform} width={36} height={36} className="h-9 w-9" />
                  </a>
                );
              })}
            </div>
            {navLinks.filter((item) => item.href !== "/contact").map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-base font-semibold text-slate-800"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <ButtonLink href="/contact" variant="accent">
              Contact Us
            </ButtonLink>
          </div>
        </div>
      ) : null}
    </header>
  );
}
