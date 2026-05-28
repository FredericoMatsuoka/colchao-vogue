"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const EASE = [0.16, 1, 0.3, 1] as [number, number, number, number];

const fields = [
  { label: "Nome completo", name: "nome", type: "text", placeholder: "Seu nome" },
  { label: "Telefone / WhatsApp", name: "telefone", type: "tel", placeholder: "(62) 9 0000-0000" },
  { label: "E-mail", name: "email", type: "email", placeholder: "seu@email.com" },
  { label: "Produto de interesse", name: "produto", type: "text", placeholder: "Ex: Colchao Vogue Supreme Casal" },
];

export default function ContatoSection() {
  const [form, setForm] = useState<Record<string, string>>({});
  const [focused, setFocused] = useState<string | null>(null);
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    setTimeout(() => { setSending(false); setSent(true); }, 1400);
  };

  return (
    <section id="contato" style={{ padding: "6rem 0", background: "var(--color-cv-bg)", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", top: 0, right: 0, width: "40%", height: "100%", background: "rgba(204,0,0,0.03)", borderLeft: "1px solid rgba(204,0,0,0.08)", pointerEvents: "none" }} />

      <div className="container" style={{ position: "relative", zIndex: 1 }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "5rem", alignItems: "start" }}>
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: EASE }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "1rem" }}>
              <span className="divider-red" />
              <span className="label">Fale Conosco</span>
            </div>
            <h2 className="heading-lg" style={{ color: "var(--color-cv-text)", marginBottom: "1.5rem" }}>
              PRONTO PARA<br />
              <span style={{ color: "var(--color-cv-red)" }}>DORMIR MELHOR?</span>
            </h2>
            <p className="body-text" style={{ marginBottom: "3rem" }}>
              Visite nossa loja em Goiania ou envie uma mensagem. Nossa equipe responde em ate 2 horas.
            </p>

            {/* Info */}
            {[
              {
                icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.57 2 2 0 0 1 3.6 1.39h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 9a16 16 0 0 0 6 6l.92-.91a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21.61 16z"/></svg>,
                titulo: "WhatsApp",
                desc: "(62) 9 9999-0000",
                href: "https://wa.me/556299999999",
              },
              {
                icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>,
                titulo: "Loja Fisica",
                desc: "Av. Circular, 322 — Parque Oeste Industrial, Goiania - GO",
                href: "https://maps.google.com",
              },
              {
                icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>,
                titulo: "Horario",
                desc: "Seg a Sex 8h–18h | Sab 8h–14h",
                href: null,
              },
            ].map((info) => (
              <motion.div
                key={info.titulo}
                style={{ display: "flex", gap: "1rem", alignItems: "flex-start", marginBottom: "1.5rem" }}
                whileHover={{ x: 4 }}
                transition={{ duration: 0.2 }}
              >
                <div style={{ color: "var(--color-cv-red)", marginTop: "2px", flexShrink: 0 }}>{info.icon}</div>
                <div>
                  <div style={{ fontFamily: "var(--font-body)", fontSize: "0.65rem", fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--color-cv-muted)", marginBottom: "3px" }}>{info.titulo}</div>
                  {info.href ? (
                    <a href={info.href} target="_blank" rel="noopener noreferrer" style={{ fontFamily: "var(--font-body)", fontSize: "0.9rem", color: "var(--color-cv-text)" }}>{info.desc}</a>
                  ) : (
                    <div style={{ fontFamily: "var(--font-body)", fontSize: "0.9rem", color: "var(--color-cv-text)" }}>{info.desc}</div>
                  )}
                </div>
              </motion.div>
            ))}

            {/* Instagram link */}
            <motion.a
              href="https://www.instagram.com/colchaovogue"
              target="_blank"
              rel="noopener noreferrer"
              style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", fontFamily: "var(--font-body)", fontSize: "0.8rem", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--color-cv-red)", marginTop: "1rem" }}
              whileHover={{ opacity: 0.75 }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
              @colchaovogue
            </motion.a>
          </motion.div>

          {/* Right: form */}
          <motion.div
            initial={{ opacity: 0, x: 32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: EASE }}
            style={{ background: "var(--color-cv-card)", border: "1px solid var(--color-cv-border)", padding: "2.5rem" }}
          >
            <AnimatePresence mode="wait">
              {sent ? (
                <motion.div key="success" initial={{ scale: 0.92, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.45, ease: EASE }}
                  style={{ textAlign: "center", padding: "3rem 0" }}>
                  <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 280, damping: 18, delay: 0.1 }}
                    style={{ width: 60, height: 60, background: "var(--color-cv-red)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 1.5rem" }}>
                    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#F0EDED" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>
                  </motion.div>
                  <h3 style={{ fontFamily: "var(--font-heading)", fontSize: "1.5rem", fontWeight: 600, textTransform: "uppercase", color: "var(--color-cv-text)", letterSpacing: "0.04em", marginBottom: "0.75rem" }}>Mensagem Enviada!</h3>
                  <p className="body-text">Entraremos em contato em ate 2 horas via WhatsApp ou e-mail.</p>
                </motion.div>
              ) : (
                <motion.form key="form" onSubmit={handleSubmit}>
                  <h3 style={{ fontFamily: "var(--font-heading)", fontSize: "1.35rem", fontWeight: 600, textTransform: "uppercase", color: "var(--color-cv-text)", letterSpacing: "0.04em", marginBottom: "2rem" }}>
                    Solicitar Orcamento
                  </h3>
                  {fields.map((f) => (
                    <div key={f.name} style={{ marginBottom: "1.25rem" }}>
                      <label style={{ display: "block", fontFamily: "var(--font-body)", fontSize: "0.65rem", fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--color-cv-muted)", marginBottom: "0.5rem" }}>
                        {f.label}
                      </label>
                      <motion.input
                        type={f.type}
                        placeholder={f.placeholder}
                        value={form[f.name] || ""}
                        onChange={(e) => setForm({ ...form, [f.name]: e.target.value })}
                        onFocus={() => setFocused(f.name)}
                        onBlur={() => setFocused(null)}
                        animate={{ borderColor: focused === f.name ? "var(--color-cv-red)" : "rgba(240,237,237,0.1)" }}
                        style={{ width: "100%", background: "rgba(240,237,237,0.04)", border: "1px solid rgba(240,237,237,0.1)", padding: "0.75rem 1rem", fontFamily: "var(--font-body)", fontSize: "0.9rem", color: "var(--color-cv-text)", outline: "none" }}
                      />
                    </div>
                  ))}
                  <div style={{ marginBottom: "1.75rem" }}>
                    <label style={{ display: "block", fontFamily: "var(--font-body)", fontSize: "0.65rem", fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--color-cv-muted)", marginBottom: "0.5rem" }}>
                      Mensagem
                    </label>
                    <motion.textarea
                      placeholder="Conte o que voce precisa..."
                      rows={4}
                      onFocus={() => setFocused("msg")}
                      onBlur={() => setFocused(null)}
                      animate={{ borderColor: focused === "msg" ? "var(--color-cv-red)" : "rgba(240,237,237,0.1)" }}
                      style={{ width: "100%", background: "rgba(240,237,237,0.04)", border: "1px solid rgba(240,237,237,0.1)", padding: "0.75rem 1rem", fontFamily: "var(--font-body)", fontSize: "0.9rem", color: "var(--color-cv-text)", outline: "none", resize: "vertical" }}
                    />
                  </div>
                  <motion.button
                    type="submit"
                    disabled={sending}
                    style={{ width: "100%", background: "var(--color-cv-red)", color: "#F0EDED", fontFamily: "var(--font-body)", fontSize: "0.8rem", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", padding: "1rem", border: "none", cursor: sending ? "wait" : "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: "0.5rem" }}
                    whileHover={!sending ? { backgroundColor: "var(--color-cv-red-h)", scale: 1.01 } : {}}
                    whileTap={!sending ? { scale: 0.99 } : {}}
                    transition={{ duration: 0.15 }}
                  >
                    {sending ? (
                      <motion.span animate={{ rotate: 360 }} transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }} style={{ display: "block", width: 16, height: 16, border: "2px solid #F0EDED", borderTopColor: "transparent", borderRadius: "50%" }} />
                    ) : "Enviar Mensagem"}
                  </motion.button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
