import { business } from "@/data/content";

export function formatPrice(value: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: business.currency,
    maximumFractionDigits: 0,
  }).format(value);
}

export function pad(n: number) {
  return String(n).padStart(2, "0");
}
