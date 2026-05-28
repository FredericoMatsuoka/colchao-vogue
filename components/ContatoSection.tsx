"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const EASE = [0.16, 1, 0.3, 1] as [number, number, number, number];

type Field = { label: string; name: string; type: string; placeholder: string };

const fields: Field[] = [
  { label: "Nome completo", name: "nome", type: "text", placeholder: "Seu nome" },
  { label: "Telefone / WhatsApp", name: "telefone", type: "tel", placeholder: "(11) 9 0000-0000" },
  { label: "E-mail", name: "email", type: "email", placeholder: "seu@email.com" },
  { label: "Produto de interesse", name: "produto", type: "text", placeholder: "Ex: Vogue Supreme Casal" },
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
    <section
      id="contato"
      style={{
        padding: "7rem 0",
        background: "var(--color-cv-dark)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* BG decoration */}
      <div style={{
        position: "absolute",
        bottom: 0,
        right: 0,
        width: "500px",
        height: "500px",
        background: "radial-gradient(circle, rgba(42,61,53,0.3) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />

      <div className="container" style={{ position: "relative", zIndex: 1 }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "5rem", alignItems: "start" }}>
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: EASE }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "1.25rem" }}>
              <span className="divider-gold" />
              <span className="label-gold">Fale Conosco</span>
            </div>
            <h2 className="heading-lg" style={{ color: "#F8F6F1", marginBottom: "1.5rem" }}>
              Pronto para
              <br />
              <em style={{ color: "var(--color-cv-gold)" }}>dormir melhor?</em>
            </h2>
            <p style={{ fontFamily: "var(--font-body)", fontSize: "1rem", color: "rgba(248,246,241,0.5)", lineHeight: 1.75, marginBottom: "3rem" }}>
              Nossa equipe de consultores esta pronta para ajudar voce a encontrar o colchao perfeito. Envie sua mensagem e respondemos em ate 2 horas.
            </p>

            {/* Info cards */}
            {[
              {
                icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.57 2 2 0 0 1 3.6 1.39h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 9a16 16 0 0 0 6 6l.92-.91a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 21.61 16z"/></svg>,
                titulo: "WhatsApp",
                desc: "(11) 9 9999-0000",
              },
              {
                icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>,
                titulo: "E-mail",
                desc: "contato@colchaovogue.com.br",
              },
              {
                icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>,
                titulo: "Loja Fisica",
                desc: "Rua das Flores, 123 — Sao Paulo, SP",
              },
            ].map((info) => (
              <motion.div
                key={info.titulo}
                style={{ display: "flex", gap: "1rem", alignItems: "flex-start", marginBottom: "1.5rem" }}
                whileHover={{ x: 4 }}
                transition={{ duration: 0.2 }}
              >
                <div style={{ color: "var(--color-cv-gold)", marginTop: "2px", flexShrink: 0 }}>
                  {info.icon}
                </div>
                <div>
                  <div style={{ fontFamily: "var(--font-body)", fontSize: "0.7rem", fontWeight: 600, letterSpacing: "0.12em", color: "rgba(248,246,241,0.35)", textTransform: "uppercase", marginBottom: "4px" }}>{info.titulo}</div>
                  <div style={{ fontFamily: "var(--font-body)", fontSize: "0.95rem", color: "rgba(248,246,241,0.75)" }}>{info.desc}</div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Right: form */}
          <motion.div
            initial={{ opacity: 0, x: 32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: EASE }}
            style={{
              background: "rgba(248,246,241,0.04)",
              border: "1px solid rgba(248,246,241,0.1)",
              padding: "2.5rem",
            }}
          >
            <AnimatePresence mode="wait">
              {sent ? (
                <motion.div
                  key="success"
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.5, ease: EASE }}
                  style={{ textAlign: "center", padding: "3rem 0" }}
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20, delay: 0.1 }}
                    style={{ width: 64, height: 64, borderRadius: "50%", background: "var(--color-cv-gold)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 1.5rem" }}
                  >
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#0C0A07" strokeWidth="2.5">
                      <polyline points="20 6 9 17 4 12"/>
                    </svg>
                  </motion.div>
                  <h3 style={{ fontFamily: "var(--font-heading)", fontSize: "1.5rem", color: "#F8F6F1", marginBottom: "0.75rem" }}>Mensagem enviada!</h3>
                  <p style={{ fontFamily: "var(--font-body)", fontSize: "0.9rem", color: "rgba(248,246,241,0.5)", lineHeight: 1.65 }}>
                    Entraremos em contato em ate 2 horas. Obrigado pelo interesse!
                  </p>
                </motion.div>
              ) : (
                <motion.form key="form" onSubmit={handleSubmit}>
                  <h3 style={{ fontFamily: "var(--font-heading)", fontSize: "1.35rem", fontWeight: 500, color: "#F8F6F1", marginBottom: "2rem" }}>
                    Solicitar Orcamento
                  </h3>
                  {fields.map((f) => (
                    <div key={f.name} style={{ marginBottom: "1.25rem" }}>
                      <label style={{ display: "block", fontFamily: "var(--font-body)", fontSize: "0.72rem", fontWeight: 600, letterSpacing: "0.1em", color: "rgba(248,246,241,0.5)", textTransform: "uppercase", marginBottom: "0.5rem" }}>
                        {f.label}
                      </label>
                      <motion.input
                        type={f.type}
                        placeholder={f.placeholder}
                        value={form[f.name] || ""}
                        onChange={(e) => setForm({ ...form, [f.name]: e.target.value })}
                        onFocus={() => setFocused(f.name)}
                        onBlur={() => setFocused(null)}
                        animate={{ borderColor: focused === f.name ? "rgba(201,169,110,0.6)" : "rgba(248,246,241,0.12)" }}
                        style={{
                          width: "100%",
                          background: "rgba(248,246,241,0.05)",
                          border: "1px solid rgba(248,246,241,0.12)",
                          padding: "0.75rem 1rem",
                          fontFamily: "var(--font-body)",
                          fontSize: "0.9rem",
                          color: "#F8F6F1",
                          outline: "none",
                        }}
                      />
                    </div>
                  ))}

                  <div style={{ marginBottom: "1.75rem" }}>
                    <label style={{ display: "block", fontFamily: "var(--font-body)", fontSize: "0.72rem", fontWeight: 600, letterSpacing: "0.1em", color: "rgba(248,246,241,0.5)", textTransform: "uppercase", marginBottom: "0.5rem" }}>
                      Mensagem
                    </label>
                    <motion.textarea
                      placeholder="Conte mais sobre o que voce precisa..."
                      rows={4}
                      onFocus={() => setFocused("msg")}
                      onBlur={() => setFocused(null)}
                      animate={{ borderColor: focused === "msg" ? "rgba(201,169,110,0.6)" : "rgba(248,246,241,0.12)" }}
                      style={{
                        width: "100%",
                        background: "rgba(248,246,241,0.05)",
                        border: "1px solid rgba(248,246,241,0.12)",
                        padding: "0.75rem 1rem",
                        fontFamily: "var(--font-body)",
                        fontSize: "0.9rem",
                        color: "#F8F6F1",
                        outline: "none",
                        resize: "vertical",
                      }}
                    />
                  </div>

                  <motion.button
                    type="submit"
                    disabled={sending}
                    style={{
                      width: "100%",
                      background: "var(--color-cv-gold)",
                      color: "#0C0A07",
                      fontFamily: "var(--font-body)",
                      fontSize: "0.85rem",
                      fontWeight: 600,
                      letterSpacing: "0.08em",
                      padding: "1rem",
                      border: "none",
                      cursor: sending ? "wait" : "pointer",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: "0.5rem",
                    }}
                    whileHover={!sending ? { scale: 1.02 } : {}}
                    whileTap={!sending ? { scale: 0.98 } : {}}
                    transition={{ type: "spring", stiffness: 400, damping: 25 }}
                  >
                    {sending ? (
                      <motion.span animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: "linear" }} style={{ display: "block", width: 16, height: 16, border: "2px solid #0C0A07", borderTopColor: "transparent", borderRadius: "50%" }} />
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
