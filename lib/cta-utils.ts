import type { LinkValue } from "@/lib/content";

function isSampleReference(value?: string | null) {
  if (!value) {
    return false;
  }

  return /sample/i.test(value) || /sample-form/i.test(value);
}

export function isSampleCta(cta?: LinkValue | null) {
  if (!cta) {
    return false;
  }

  return isSampleReference(cta.label) || isSampleReference(cta.href);
}

export function normalizeCta(cta: LinkValue | null | undefined, fallback: LinkValue): LinkValue {
  if (!cta || isSampleCta(cta)) {
    return fallback;
  }

  return {
    ...fallback,
    ...cta,
    href: cta.href || fallback.href,
    label: cta.label || fallback.label
  };
}

export function normalizeCtaList(ctas: LinkValue[] | undefined, fallbacks: LinkValue[]): LinkValue[] {
  const cleaned = (ctas || []).filter((cta) => !isSampleCta(cta) && cta.href && cta.label);
  const merged = [...cleaned];

  for (const fallback of fallbacks) {
    if (merged.length >= 2) {
      break;
    }

    if (!merged.some((item) => item.href === fallback.href && item.label === fallback.label)) {
      merged.push(fallback);
    }
  }

  return merged.slice(0, 2);
}
