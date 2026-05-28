"use client";

import { motion } from "framer-motion";

const EASE = [0.16, 1, 0.3, 1] as [number, number, number, number];

export default function CTASection() {
  return (
    <section
      style={{
        padding: "6rem 0",
        background: "var(--color-cv-green)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Decorative */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
        style={{
          position: "absolute",
          right: "-150px",
          top: "-150px",
          width: "400px",
          height: "400px",
          border: "1px solid rgba(248,246,241,0.08)",
          borderRadius: "50%",
          pointerEvents: "none",
        }}
      />
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
        style={{
          position: "absolute",
          right: "-80px",
          top: "-80px",
          width: "260px",
          height: "260px",
          border: "1px solid rgba(248,246,241,0.12)",
          borderRadius: "50%",
          pointerEvents: "none",
        }}
      />

      <div className="container" style={{ position: "relative", zIndex: 1, textAlign: "center" }}>
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.8, ease: EASE }}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "0.75rem", marginBottom: "1.5rem" }}>
            <span style={{ width: 36, height: 1.5, background: "rgba(248,246,241,0.4)" }} />
            <span style={{ fontFamily: "var(--font-body)", fontSize: "0.7rem", fontWeight: 600, letterSpacing: "0.18em", textTransform: "uppercase", color: "rgba(248,246,241,0.7)" }}>
              Garantia Total
            </span>
            <span style={{ width: 36, height: 1.5, background: "rgba(248,246,241,0.4)" }} />
          </div>

          <h2 style={{ fontFamily: "var(--font-heading)", fontSize: "clamp(2.5rem, 5vw, 5.5rem)", fontWeight: 400, color: "#F8F6F1", lineHeight: 1.05, letterSpacing: "-0.02em", marginBottom: "1.5rem" }}>
            100 noites para
            <br />
            decidir
          </h2>
          <p style={{ fontFamily: "var(--font-body)", fontSize: "1.05rem", color: "rgba(248,246,241,0.65)", maxWidth: "500px", margin: "0 auto 3rem", lineHeight: 1.75 }}>
            Experimente qualquer colchao Vogue por 100 noites em sua casa. Se nao amar, devolvemos 100% do seu dinheiro. Sem perguntas.
          </p>

          <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
            <motion.a
              href="#colecao"
              style={{
                background: "var(--color-cv-gold)",
                color: "#0C0A07",
                fontFamily: "var(--font-body)",
                fontSize: "0.85rem",
                fontWeight: 600,
                letterSpacing: "0.08em",
                padding: "1rem 2.5rem",
                display: "inline-flex",
                alignItems: "center",
                gap: "0.5rem",
              }}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.96 }}
              transition={{ type: "spring", stiffness: 400, damping: 25 }}
            >
              Escolher Meu Colchao
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </motion.a>
            <motion.a
              href="https://wa.me/5511999990000"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                background: "transparent",
                color: "#F8F6F1",
                fontFamily: "var(--font-body)",
                fontSize: "0.85rem",
                fontWeight: 500,
                letterSpacing: "0.08em",
                padding: "1rem 2.5rem",
                display: "inline-flex",
                alignItems: "center",
                gap: "0.5rem",
                border: "1.5px solid rgba(248,246,241,0.35)",
              }}
              whileHover={{ borderColor: "rgba(248,246,241,0.7)", scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 400, damping: 25 }}
            >
              Falar no WhatsApp
            </motion.a>
          </div>

          {/* Trust badges */}
          <div style={{ display: "flex", gap: "2.5rem", justifyContent: "center", marginTop: "4rem", flexWrap: "wrap" }}>
            {["Frete Gratis", "Montagem Inclusa", "Parcelamento em 12x", "Devolucao Gratis"].map((b) => (
              <div key={b} style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="rgba(248,246,241,0.6)" strokeWidth="2.5">
                  <polyline points="20 6 9 17 4 12"/>
                </svg>
                <span style={{ fontFamily: "var(--font-body)", fontSize: "0.8rem", color: "rgba(248,246,241,0.6)", letterSpacing: "0.04em" }}>{b}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
