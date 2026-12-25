"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import type { FormEvent, ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { COPIAS } from "@/content/idiomas";
import { waLink } from "@/lib/site";
import { useIdioma } from "./idioma";

type LeadContextValue = { openLead: () => void };

const LeadContext = createContext<LeadContextValue>({ openLead: () => {} });

export function useLead(): LeadContextValue {
  return useContext(LeadContext);
}

export function LeadProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const openLead = useCallback(() => setOpen(true), []);
  const close = useCallback(() => setOpen(false), []);

  return (
    <LeadContext.Provider value={{ openLead }}>
      {children}
      <AnimatePresence>{open ? <LeadDialog onClose={close} /> : null}</AnimatePresence>
    </LeadContext.Provider>
  );
}

type Status = "idle" | "sending" | "done" | "error";
type FieldErrors = Partial<Record<"name" | "phone" | "email" | "consent", string>>;

function LeadDialog({ onClose }: { onClose: () => void }) {
  const { lang, copy, rota } = useIdioma();
  const t = copy.form;
  const TIPOS = copy.products.items;
  const pathname = usePathname();
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [tipos, setTipos] = useState<string[]>([]);
  const firstField = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const previous = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    const timer = window.setTimeout(() => firstField.current?.focus(), 250);
    return () => {
      document.documentElement.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
      window.clearTimeout(timer);
    };
  }, [onClose]);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;

    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const digitado = String(data.get("phone") ?? "").trim();
    /* "+" ou "00" na frente, ou site em inglês/espanhol: o número já traz o código do país */
    const internacional = lang !== "pt" || /^(\+|00)/.test(digitado);
    const phone = digitado.replace(/\D/g, "").replace(/^00/, "");
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    const consent = data.get("consent") === "on";
    const website = String(data.get("website") ?? "");

    const next: FieldErrors = {};
    if (name.length < 2) next.name = t.invalidName;
    if (phone.length < 10 || phone.length > 13) next.phone = t.invalidPhone;
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = t.invalidEmail;
    if (!consent) next.consent = t.invalidConsent;
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setStatus("sending");

    /* tipos guarda o slug: a mensagem vai no idioma do visitante e o CRM recebe em português */
    const escolhidos = TIPOS.filter((c) => tipos.includes(c.slug)).map((c) => c.title);
    const paraCrm = COPIAS.pt.products.items.filter((c) => tipos.includes(c.slug)).map((c) => c.title);

    /* A janela do WhatsApp abre já no clique (senão o navegador bloqueia) e recebe o link depois de salvar */
    const janela = window.open("", "_blank");
    const texto = [
      copy.whatsapp.hello.replace("{nome}", () => name),
      escolhidos.length ? copy.whatsapp.looking.replace("{tipos}", escolhidos.join(", ")) : "",
      message,
    ]
      .filter(Boolean)
      .join("\n");
    const link = waLink(texto);

    try {
      await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          /* o "+" avisa o CRM que o número já tem o código do país */
          phone: internacional ? `+${phone}` : phone,
          email,
          message,
          consent,
          website,
          source: pathname,
          types: paraCrm,
        }),
      });
    } catch {
      /* mesmo se a gravação falhar, a conversa segue pelo WhatsApp */
    }

    if (janela) {
      janela.location.href = link;
    } else {
      window.location.href = link;
    }
    setStatus("idle");
    onClose();
  }

  return (
    <motion.div
      className="fixed inset-0 z-[80] flex items-center justify-center p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden
      />
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="lead-title"
        className="relative max-h-[92svh] w-full max-w-lg overflow-y-auto border border-edge bg-ink-2 p-7 md:p-10"
        initial={{ opacity: 0, y: 24, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 16, scale: 0.98 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label={t.close}
          className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center text-sand-soft transition-colors hover:text-paper"
        >
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden>
            <path d="M3 3l12 12M15 3L3 15" stroke="currentColor" strokeWidth="1.2" />
          </svg>
        </button>

        {status === "done" ? (
          <div className="py-4">
            <h2 id="lead-title" className="text-lg md:text-xl">
              {t.successTitle}
            </h2>
            <p className="mt-4 text-sand-soft">{t.successText}</p>
            <a
              href={waLink(copy.whatsapp.first)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary mt-8 w-full"
              onClick={onClose}
            >
              {t.successButton}
            </a>
          </div>
        ) : (
          <form onSubmit={onSubmit} noValidate>
            <h2 id="lead-title" className="pr-8 text-lg md:text-xl">
              {t.title}
            </h2>
            <p className="mt-3 text-sm text-sand-soft">{t.intro}</p>

            <div className="mt-8 space-y-6">
              <Field label={t.name} error={errors.name}>
                <input
                  ref={firstField}
                  name="name"
                  type="text"
                  autoComplete="name"
                  aria-invalid={Boolean(errors.name)}
                  className="field-input"
                />
              </Field>
              <Field label={t.phone} error={errors.phone}>
                <input
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  aria-invalid={Boolean(errors.phone)}
                  className="field-input"
                />
              </Field>
              <Field label={t.email} error={errors.email}>
                <input
                  name="email"
                  type="email"
                  autoComplete="email"
                  aria-invalid={Boolean(errors.email)}
                  className="field-input"
                />
              </Field>
              <fieldset>
                <legend className="block text-xs uppercase tracking-[0.18em] text-sand-soft">{t.types}</legend>
                <div className="mt-3 flex flex-wrap gap-2">
                  {TIPOS.map(({ slug, title }) => {
                    const ativo = tipos.includes(slug);
                    return (
                      <button
                        key={slug}
                        type="button"
                        aria-pressed={ativo}
                        onClick={() => setTipos((ts) => (ativo ? ts.filter((x) => x !== slug) : [...ts, slug]))}
                        className={`rounded-full border px-3.5 py-1.5 text-xs tracking-[0.08em] transition-colors ${
                          ativo ? "border-sand bg-sand text-tinta" : "border-edge text-sand-soft hover:border-sand-soft"
                        }`}
                      >
                        {title}
                      </button>
                    );
                  })}
                </div>
              </fieldset>
              <Field label={t.message}>
                <textarea name="message" rows={3} className="field-input resize-none" />
              </Field>

              <input
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden
                className="absolute -left-[9999px] h-0 w-0 opacity-0"
              />

              <div>
                <label className="flex items-start gap-3 text-sm text-sand-soft">
                  <input
                    name="consent"
                    type="checkbox"
                    aria-invalid={Boolean(errors.consent)}
                    className="mt-1 h-4 w-4 shrink-0 accent-[#dccaa9]"
                  />
                  <span>
                    {t.consentBefore}
                    <Link
                      href={rota("legal")}
                      target="_blank"
                      className="text-sand underline underline-offset-4"
                    >
                      {t.consentLink}
                    </Link>
                    {t.consentAfter}
                  </span>
                </label>
                {errors.consent ? (
                  <p role="alert" className="mt-2 text-xs text-sand">
                    {errors.consent}
                  </p>
                ) : null}
              </div>
            </div>

            {status === "error" ? (
              <div role="alert" className="mt-6 border border-edge p-4 text-sm text-sand-soft">
                <p>{t.errorText}</p>
                <a
                  href={waLink(copy.whatsapp.first)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-block text-sand underline underline-offset-4"
                >
                  {t.errorButton}
                </a>
              </div>
            ) : null}

            <button
              type="submit"
              disabled={status === "sending"}
              className="btn btn-primary mt-8 w-full disabled:opacity-60"
            >
              {status === "sending" ? t.sending : t.submit}
            </button>
          </form>
        )}
      </motion.div>
    </motion.div>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <label className="block">
      <span className="block text-xs uppercase tracking-[0.18em] text-sand-soft">{label}</span>
      {children}
      {error ? (
        <span role="alert" className="mt-2 block text-xs text-sand">
          {error}
        </span>
      ) : null}
    </label>
  );
}
