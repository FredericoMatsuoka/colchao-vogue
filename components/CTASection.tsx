"use client";

import { motion } from "framer-motion";

const EASE = [0.16, 1, 0.3, 1] as [number, number, number, number];

export default function CTASection() {
  return (
    <section style={{ padding: "6rem 0", background: "var(--color-cv-red)", position: "relative", overflow: "hidden" }}>
      {/* Animated lines */}
      {[0, 1, 2].map((i) => (
        <motion.div
          key={i}
          animate={{ x: ["-100%", "200%"] }}
          transition={{ duration: 8 + i * 2, repeat: Infinity, ease: "linear", delay: i * 1.5 }}
          style={{
            position: "absolute",
            top: `${25 + i * 25}%`,
            left: 0,
            width: "200px",
            height: "1px",
            background: "rgba(240,237,237,0.15)",
            pointerEvents: "none",
          }}
        />
      ))}

      <div className="container" style={{ position: "relative", zIndex: 1, textAlign: "center" }}>
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.8, ease: EASE }}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "0.75rem", marginBottom: "1.25rem" }}>
            <span style={{ width: 36, height: 2, background: "rgba(240,237,237,0.4)" }} />
            <span style={{ fontFamily: "var(--font-body)", fontSize: "0.68rem", fontWeight: 600, letterSpacing: "0.2em", textTransform: "uppercase", color: "rgba(240,237,237,0.7)" }}>
              Garantia Total
            </span>
            <span style={{ width: 36, height: 2, background: "rgba(240,237,237,0.4)" }} />
          </div>

          <h2 style={{ fontFamily: "var(--font-heading)", fontSize: "clamp(2.5rem, 6vw, 7rem)", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.02em", color: "#F0EDED", lineHeight: 0.95, marginBottom: "1.5rem" }}>
            100 NOITES<br />PARA DECIDIR
          </h2>
          <p style={{ fontFamily: "var(--font-body)", fontSize: "1rem", color: "rgba(240,237,237,0.65)", maxWidth: "480px", margin: "0 auto 2.5rem", lineHeight: 1.75 }}>
            Experimente qualquer colchao Vogue por 100 noites em casa. Nao gostou? Devolvemos 100% do seu dinheiro. Sem perguntas.
          </p>

          <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
            <motion.a
              href="#colecao"
              style={{ background: "#080808", color: "#F0EDED", fontFamily: "var(--font-body)", fontSize: "0.8rem", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", padding: "1rem 2.5rem", display: "inline-flex", alignItems: "center", gap: "0.5rem" }}
              whileHover={{ scale: 1.05, y: -2, backgroundColor: "#1a1a1a" }}
              whileTap={{ scale: 0.96 }}
              transition={{ type: "spring", stiffness: 400, damping: 25 }}
            >
              Escolher Meu Colchao
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </motion.a>
            <motion.a
              href="https://wa.me/556299999999"
              target="_blank"
              rel="noopener noreferrer"
              style={{ background: "transparent", color: "#F0EDED", fontFamily: "var(--font-body)", fontSize: "0.8rem", fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", padding: "1rem 2.5rem", display: "inline-flex", alignItems: "center", gap: "0.5rem", border: "2px solid rgba(240,237,237,0.4)" }}
              whileHover={{ borderColor: "rgba(240,237,237,0.9)", scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              transition={{ duration: 0.2 }}
            >
              WhatsApp
            </motion.a>
          </div>

          <div style={{ display: "flex", gap: "2.5rem", justifyContent: "center", marginTop: "3.5rem", flexWrap: "wrap" }}>
            {["Frete Gratis", "Montagem Inclusa", "12x sem juros", "Devolucao Gratis"].map((b) => (
              <div key={b} style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="rgba(240,237,237,0.65)" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>
                <span style={{ fontFamily: "var(--font-body)", fontSize: "0.78rem", color: "rgba(240,237,237,0.65)", letterSpacing: "0.04em" }}>{b}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
