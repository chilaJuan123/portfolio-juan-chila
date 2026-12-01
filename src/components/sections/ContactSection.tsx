"use client";

import { useState } from "react";
import { CheckCircle2, Lock, Send } from "lucide-react";
import { PortfolioContent } from "@/types/portfolio";

interface ContactSectionProps {
  section: PortfolioContent["contactSection"];
  social: PortfolioContent["social"];
}

export function ContactSection({ section, social }: ContactSectionProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // Honeypot
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message, website }),
      });

      if (!response.ok) {
        setStatus("error");
        return;
      }

      setStatus("success");
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="contact" className="py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-white">{section.title}</h2>
          <p className="mt-2 text-zinc-400">{section.subtitle}</p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="mt-10 space-y-5 rounded-2xl border border-zinc-800 bg-zinc-900/40 p-6 sm:p-8"
        >
          {/* Campo Honeypot oculto para bots */}
          <div className="hidden" aria-hidden="true">
            <label htmlFor="website">Website</label>
            <input
              id="website"
              name="website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
            />
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="name" className="block text-xs font-medium text-zinc-300">
                {section.nameLabel}
              </label>
              <input
                id="name"
                type="text"
                required
                minLength={2}
                maxLength={80}
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3.5 py-2.5 text-sm text-white outline-none transition focus:border-cyan-500"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-xs font-medium text-zinc-300">
                {section.emailLabel}
              </label>
              <input
                id="email"
                type="email"
                required
                maxLength={120}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3.5 py-2.5 text-sm text-white outline-none transition focus:border-cyan-500"
              />
            </div>
          </div>

          <div>
            <label htmlFor="message" className="block text-xs font-medium text-zinc-300">
              {section.messageLabel}
            </label>
            <textarea
              id="message"
              rows={4}
              required
              minLength={10}
              maxLength={1500}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3.5 py-2.5 text-sm text-white outline-none transition focus:border-cyan-500"
            />
          </div>

          {status === "success" && (
            <div className="flex items-center gap-2 rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-3 text-xs text-emerald-300">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              <span>{section.successMessage}</span>
            </div>
          )}

          {status === "error" && (
            <div className="rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-xs text-red-300">
              {section.errorMessage} ({social.email})
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-zinc-500">
              <Lock className="h-3.5 w-3.5 text-cyan-500" />
              <span>Zod Schema + Rate-Limited API</span>
            </span>

            <button
              type="submit"
              disabled={status === "sending"}
              className="inline-flex items-center gap-2 rounded-lg bg-cyan-500 px-5 py-2.5 text-sm font-semibold text-zinc-950 transition hover:bg-cyan-400 disabled:opacity-60"
            >
              <Send className="h-4 w-4" />
              <span>{status === "sending" ? section.sendingBtn : section.submitBtn}</span>
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}