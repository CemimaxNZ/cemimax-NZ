const resolvedSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/+$/, "") || "https://cemimax.co.nz";

export const siteConfig = {
  name: "Cemimax New Zealand",
  shortName: "Cemimax",
  title: "High Performance Flooring Solutions for New Zealand Construction",
  description:
    "Cemimax provides professional self-leveling compounds, repair mortars, primers, and flooring preparation systems for New Zealand contractors, builders, and commercial construction teams.",
  url: resolvedSiteUrl,
  ogImage: "/og-image.svg",
  email: "info@cemimax.co.nz",
  phone: "021 023 13450",
  whatsapp: "642102313450",
  address: "Suite A 23 Canaveral Drive, Rosedale, Auckland 0632, New Zealand",
  brandPink: "#e5007e",
  socialLinks: [
    {
      platform: "Facebook",
      url: "https://www.facebook.com/profile.php?id=61583085480401"
    },
    {
      platform: "Instagram",
      url: "https://www.instagram.com/cemimax_nz/"
    },
    {
      platform: "YouTube",
      url: "https://www.youtube.com/@CemimaxNZFlooringSolutions"
    }
  ],
  keywords: [
    "Cemimax",
    "self-leveling compound New Zealand",
    "floor repair mortar NZ",
    "construction flooring systems",
    "commercial flooring preparation",
    "industrial floor leveling",
    "builders Auckland flooring materials"
  ]
} as const;

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about-us", label: "About Us" },
  { href: "/products", label: "Products" },
  { href: "/downloads", label: "Download" },
  { href: "/projects", label: "Projects" },
  { href: "/sustainability", label: "Sustainability" },
  { href: "/contact", label: "Contact Us" }
] as const;
