"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useRef, useState, type FormEvent, type ReactNode } from "react";
import { contact } from "@/data/content";
import { packageOptions, serviceOptions, validateContact, type ContactErrors, type ContactInput } from "@/lib/contact";
import { EASE } from "@/lib/motion";
import { cn } from "@/lib/cn";
import { ArrowGlyph } from "@/components/ui/Button";

type Status = "idle" | "sending" | "success" | "error";

const empty: ContactInput = { name: "", email: "", phone: "", service: "", package: "Not sure", message: "", website: "" };

export function ContactForm() {
  const [values, setValues] = useState<ContactInput>(empty);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [touched, setTouched] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const [serverMessage, setServerMessage] = useState("");
  const formRef = useRef<HTMLFormElement>(null);

  const set = (key: keyof ContactInput) => (e: { target: { value: string } }) => {
    const next = { ...values, [key]: e.target.value };
    setValues(next);
    if (touched) setErrors(validateContact(next));
  };

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setTouched(true);
    const found = validateContact(values);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      const first = Object.keys(found)[0];
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setStatus("sending");
    setServerMessage("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string; errors?: ContactErrors };
      if (res.ok && data.ok) {
        setStatus("success");
        setValues(empty);
        setTouched(false);
        return;
      }
      if (data.errors) setErrors(data.errors);
      setServerMessage(data.error === "rate_limited" ? contact.rateLimited : contact.error);
      setStatus("error");
    } catch {
      setServerMessage(contact.error);
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <motion.div
        role="status"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: EASE }}
        className="border-t border-paper/15 pt-10"
      >
        <p className="meta text-acid">Sent</p>
        <p className="display-md mt-4 max-w-[18ch]">{contact.success}</p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-8 text-[0.95rem] underline decoration-1 underline-offset-[6px] opacity-80 hover:opacity-100"
        >
          Send another message
        </button>
      </motion.div>
    );
  }

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate aria-describedby="form-note" className="relative">
      <p id="form-note" className="meta mb-8 opacity-70">Fields marked * are required</p>

      {/* Honeypot: hidden from people and assistive tech. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" value={values.website} onChange={set("website")} />
        </label>
      </div>

      <div className="grid gap-x-8 sm:grid-cols-2">
        <Field label="Name" name="name" required error={errors.name}>
          <input id="f-name" name="name" type="text" autoComplete="name" value={values.name} onChange={set("name")} {...aria("name", errors)} className={inputCls(errors.name)} />
        </Field>
        <Field label="Email" name="email" required error={errors.email}>
          <input id="f-email" name="email" type="email" autoComplete="email" inputMode="email" value={values.email} onChange={set("email")} {...aria("email", errors)} className={inputCls(errors.email)} />
        </Field>
        <Field label="Phone" name="phone" hint="optional" error={errors.phone}>
          <input id="f-phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" value={values.phone} onChange={set("phone")} {...aria("phone", errors)} className={inputCls(errors.phone)} />
        </Field>
        <Field label="Service" name="service" required error={errors.service}>
          <Select id="f-service" name="service" value={values.service} onChange={set("service")} error={errors.service}>
            <option value="" disabled>Choose one</option>
            {serviceOptions.map((o) => <option key={o}>{o}</option>)}
          </Select>
        </Field>
        <Field label="Package" name="package" required error={errors.package} className="sm:col-span-2">
          <Select id="f-package" name="package" value={values.package} onChange={set("package")} error={errors.package}>
            {packageOptions.map((o) => <option key={o}>{o}</option>)}
          </Select>
        </Field>
        <Field label="Message" name="message" required error={errors.message} className="sm:col-span-2">
          <textarea
            id="f-message"
            name="message"
            rows={5}
            value={values.message}
            onChange={set("message")}
            placeholder="What are you building, roughly when do you need it, and do you have a budget in mind?"
            {...aria("message", errors)}
            className={cn(inputCls(errors.message), "resize-y")}
          />
        </Field>
      </div>

      <AnimatePresence>
        {status === "error" && serverMessage && (
          <motion.p
            role="alert"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mb-6 rounded-lg border border-[#ff8a6b]/50 px-4 py-3 text-[0.95rem] text-[#ffb39e]"
          >
            {serverMessage}
          </motion.p>
        )}
      </AnimatePresence>

      <button
        type="submit"
        disabled={status === "sending"}
        className="group mt-4 inline-flex min-w-48 items-center justify-between gap-6 rounded-full bg-acid px-7 py-4 font-medium text-ink transition-colors duration-500 ease-house hover:bg-paper disabled:cursor-wait disabled:opacity-70"
      >
        <span aria-live="polite">{status === "sending" ? "Sending…" : "Send message"}</span>
        {status === "sending" ? (
          <span aria-hidden="true" className="size-4 animate-spin rounded-full border-2 border-ink border-t-transparent" />
        ) : (
          <ArrowGlyph />
        )}
      </button>
    </form>
  );
}

function aria(name: keyof ContactInput, errors: ContactErrors) {
  return { "aria-invalid": errors[name] ? true : undefined, "aria-describedby": errors[name] ? `f-${name}-error` : undefined };
}

function inputCls(error?: string) {
  return cn(
    "w-full appearance-none rounded-none border-0 border-b bg-transparent px-0 py-3 text-[1.1rem] outline-none transition-colors duration-300 placeholder:text-paper/30",
    "focus:border-acid focus-visible:outline-none",
    error ? "border-[#ff8a6b]" : "border-paper/25 hover:border-paper/50",
  );
}

function Select({ children, error, ...props }: { children: ReactNode; error?: string; id: string; name: string; value: string; onChange: (e: { target: { value: string } }) => void }) {
  return (
    <div className="relative">
      <select {...props} aria-invalid={error ? true : undefined} aria-describedby={error ? `${props.id}-error` : undefined} className={cn(inputCls(error), "cursor-pointer pr-8 [&>option]:bg-ink")}>
        {children}
      </select>
      <svg aria-hidden="true" viewBox="0 0 12 12" className="pointer-events-none absolute right-1 top-1/2 size-3 -translate-y-1/2 opacity-60">
        <path d="M2 4.5 6 8.5l4-4" fill="none" stroke="currentColor" strokeWidth="1.4" />
      </svg>
    </div>
  );
}

function Field({ label, name, required, hint, error, children, className }: { label: string; name: string; required?: boolean; hint?: string; error?: string; children: ReactNode; className?: string }) {
  return (
    <div className={cn("mb-8", className)}>
      <label htmlFor={`f-${name}`} className="meta flex gap-2 opacity-70">
        {label}
        {required && <span aria-hidden="true" className="text-acid">*</span>}
        {required && <span className="sr-only">(required)</span>}
        {hint && <span className="normal-case tracking-normal">({hint})</span>}
      </label>
      {children}
      <AnimatePresence>
        {error && (
          <motion.p
            id={`f-${name}-error`}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="pt-2 text-[0.85rem] text-[#ffb39e]"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
