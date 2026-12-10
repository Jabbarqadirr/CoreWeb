import { contact, services } from "@/data/content";

export type ContactInput = {
  name: string;
  email: string;
  phone: string;
  service: string;
  package: string;
  message: string;
  /** Honeypot. Real people never see or fill this. */
  website: string;
};

export type ContactErrors = Partial<Record<keyof ContactInput, string>>;

export const serviceOptions = services.map((s) => s.title);
export const packageOptions = contact.packageOptions;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE = /^[+()\d\s-]{7,20}$/;

/** Shared by the form and the API route so both enforce the same rules. */
export function validateContact(input: Partial<ContactInput>): ContactErrors {
  const e: ContactErrors = {};
  const name = (input.name ?? "").trim();
  const email = (input.email ?? "").trim();
  const phone = (input.phone ?? "").trim();
  const message = (input.message ?? "").trim();

  if (name.length < 2) e.name = "Please tell us your name.";
  else if (name.length > 100) e.name = "That name is a bit long. 100 characters max.";

  if (!EMAIL.test(email)) e.email = "That email doesn't look right.";
  else if (email.length > 200) e.email = "That email is too long.";

  if (phone && !PHONE.test(phone)) e.phone = "Use digits, spaces, + or - only.";

  if (!input.service || !serviceOptions.includes(input.service)) e.service = "Pick the service closest to what you need.";
  if (!input.package || !packageOptions.includes(input.package)) e.package = "Pick a package, or choose Not sure.";

  if (message.length < 10) e.message = "A couple of sentences helps us reply properly.";
  else if (message.length > 5000) e.message = "Please keep it under 5,000 characters.";

  return e;
}
