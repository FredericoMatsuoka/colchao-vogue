"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const EASE = [0.16, 1, 0.3, 1] as [number, number, number, number];

export default function HeroSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "15%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  const words = ["Durma.", "Sonhe.", "Renove."];

  return (
    <section
      ref={ref}
      style={{
        position: "relative",
        height: "100svh",
        minHeight: "640px",
        overflow: "hidden",
        display: "flex",
        alignItems: "flex-end",
        paddingBottom: "7rem",
        background: "var(--color-cv-dark)",
      }}
    >
      {/* Background gradient */}
      <motion.div
        style={{
          position: "absolute",
          inset: 0,
          y: bgY,
          background: "linear-gradient(135deg, #0C0A07 0%, #1A2A20 50%, #0C0A07 100%)",
        }}
      />

      {/* Decorative grid overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: "linear-gradient(rgba(201,169,110,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(201,169,110,0.04) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
          pointerEvents: "none",
        }}
      />

      {/* Glowing orb */}
      <motion.div
        animate={{ scale: [1, 1.15, 1], opacity: [0.15, 0.25, 0.15] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        style={{
          position: "absolute",
          top: "20%",
          right: "15%",
          width: "400px",
          height: "400px",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(42,61,53,0.6) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      {/* Badge top */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.8, ease: EASE }}
        style={{
          position: "absolute",
          top: "calc(var(--header-h) + 2.5rem)",
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          alignItems: "center",
          gap: "0.75rem",
          padding: "0.5rem 1.25rem",
          border: "1px solid rgba(201,169,110,0.3)",
          borderRadius: "9999px",
        }}
      >
        <span style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--color-cv-gold)" }} />
        <span style={{ fontFamily: "var(--font-body)", fontSize: "0.7rem", fontWeight: 600, letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--color-cv-gold)" }}>
          Qualidade Certificada
        </span>
      </motion.div>

      {/* Content */}
      <motion.div
        className="container"
        style={{ y: textY, opacity, position: "relative", zIndex: 2 }}
      >
        <div style={{ maxWidth: "900px" }}>
          {/* Label */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5, duration: 0.7, ease: EASE }}
            style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "2rem" }}
          >
            <span style={{ width: 32, height: 1.5, background: "var(--color-cv-gold)" }} />
            <span className="label-gold">Colchao Vogue — Desde 2010</span>
          </motion.div>

          {/* Headline words */}
          <div style={{ overflow: "hidden" }}>
            {words.map((word, i) => (
              <div key={word} style={{ overflow: "hidden", display: "block" }}>
                <motion.span
                  initial={{ y: "110%" }}
                  animate={{ y: "0%" }}
                  transition={{ delay: 0.65 + i * 0.12, duration: 0.9, ease: EASE }}
                  style={{
                    display: "block",
                    fontFamily: "var(--font-heading)",
                    fontSize: "clamp(3.5rem, 8vw, 9.5rem)",
                    fontWeight: 400,
                    lineHeight: 1.0,
                    letterSpacing: "-0.02em",
                    color: i === 2 ? "var(--color-cv-gold)" : "#F8F6F1",
                  }}
                >
                  {word}
                </motion.span>
              </div>
            ))}
          </div>

          {/* Bottom row */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 0.8, ease: EASE }}
            style={{ display: "flex", alignItems: "center", flexWrap: "wrap", gap: "2rem", marginTop: "3rem" }}
          >
            <p style={{ fontFamily: "var(--font-body)", fontSize: "1rem", fontWeight: 400, color: "rgba(248,246,241,0.55)", lineHeight: 1.7, maxWidth: "380px" }}>
              Colchoes e camas box desenvolvidos com tecnologia de ponta para o sono que voce merece.
            </p>

            <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
              <motion.a
                href="#colecao"
                style={{ background: "var(--color-cv-gold)", color: "#0C0A07", fontFamily: "var(--font-body)", fontSize: "0.82rem", fontWeight: 600, letterSpacing: "0.08em", padding: "0.875rem 2rem", display: "inline-flex", alignItems: "center", gap: "0.5rem" }}
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.96 }}
                transition={{ type: "spring", stiffness: 400, damping: 25 }}
              >
                Ver Colecao
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
              </motion.a>
              <motion.a
                href="#contato"
                style={{ background: "transparent", color: "#F8F6F1", fontFamily: "var(--font-body)", fontSize: "0.82rem", fontWeight: 500, letterSpacing: "0.08em", padding: "0.875rem 2rem", display: "inline-flex", alignItems: "center", gap: "0.5rem", border: "1px solid rgba(248,246,241,0.25)" }}
                whileHover={{ borderColor: "rgba(248,246,241,0.6)", scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: "spring", stiffness: 400, damping: 25 }}
              >
                Falar com Consultor
              </motion.a>
            </div>
          </motion.div>
        </div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3, duration: 0.7, ease: EASE }}
          style={{ display: "flex", gap: "3rem", marginTop: "4rem", paddingTop: "2.5rem", borderTop: "1px solid rgba(248,246,241,0.1)", flexWrap: "wrap" }}
        >
          {[
            { value: "+15 Anos", label: "de Experiencia" },
            { value: "50.000+", label: "Clientes Felizes" },
            { value: "100 Noites", label: "Garantia de Teste" },
          ].map((s) => (
            <div key={s.value}>
              <div style={{ fontFamily: "var(--font-heading)", fontSize: "clamp(1.5rem, 3vw, 2.2rem)", fontWeight: 500, color: "var(--color-cv-gold)", lineHeight: 1 }}>{s.value}</div>
              <div style={{ fontFamily: "var(--font-body)", fontSize: "0.78rem", color: "rgba(248,246,241,0.45)", marginTop: "0.4rem", letterSpacing: "0.04em" }}>{s.label}</div>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
        style={{ position: "absolute", bottom: "2.5rem", right: "3rem", display: "flex", flexDirection: "column", alignItems: "center", gap: "0.5rem" }}
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          style={{ width: 1, height: 48, background: "linear-gradient(to bottom, var(--color-cv-gold), transparent)" }}
        />
        <span style={{ fontFamily: "var(--font-body)", fontSize: "0.6rem", letterSpacing: "0.2em", color: "rgba(248,246,241,0.35)", textTransform: "uppercase", writingMode: "vertical-rl" }}>Scroll</span>
      </motion.div>
    </section>
  );
}
