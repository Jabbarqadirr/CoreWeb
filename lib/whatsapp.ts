import { business } from "@/data/content";

/** Builds a wa.me link with a prefilled message. */
export function waLink(message?: string) {
  const base = `https://wa.me/${business.whatsapp}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
