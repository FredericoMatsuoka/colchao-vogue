"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";

const EASE = [0.16, 1, 0.3, 1] as [number, number, number, number];

export default function HeroSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  const words = ["QUALIDADE", "CONFORTO", "VOGUE."];

  return (
    <section
      ref={ref}
      style={{ position: "relative", height: "100svh", minHeight: 600, overflow: "hidden", display: "flex", alignItems: "flex-end" }}
    >
      {/* Background image with parallax */}
      <motion.div style={{ position: "absolute", inset: 0, y: imgY }}>
        <Image
          src="/instagram/img2.jpg"
          alt="Colchao Vogue — produto em destaque"
          fill
          priority
          style={{ objectFit: "cover", objectPosition: "center" }}
        />
        {/* Strong dark overlay */}
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(8,8,8,1) 0%, rgba(8,8,8,0.7) 40%, rgba(8,8,8,0.3) 100%)" }} />
        {/* Red tint edge */}
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, rgba(204,0,0,0.15) 0%, transparent 60%)" }} />
      </motion.div>

      {/* Noise texture overlay */}
      <div style={{ position: "absolute", inset: 0, backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.03'/%3E%3C/svg%3E\")", opacity: 0.4, pointerEvents: "none" }} />

      {/* Content */}
      <motion.div
        className="container"
        style={{ y: textY, opacity, position: "relative", zIndex: 2, paddingBottom: "6rem" }}
      >
        {/* Label */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4, duration: 0.7, ease: EASE }}
          style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "1.5rem" }}
        >
          <span style={{ width: 36, height: 2, background: "var(--color-cv-red)" }} />
          <span className="label">Goiania, GO — Desde 2010</span>
        </motion.div>

        {/* Headline */}
        <div style={{ overflow: "hidden" }}>
          {words.map((word, i) => (
            <div key={word} style={{ overflow: "hidden" }}>
              <motion.span
                initial={{ y: "110%" }}
                animate={{ y: "0%" }}
                transition={{ delay: 0.55 + i * 0.1, duration: 0.85, ease: EASE }}
                style={{
                  display: "block",
                  fontFamily: "var(--font-heading)",
                  fontSize: "clamp(3.5rem, 9vw, 11rem)",
                  fontWeight: 700,
                  lineHeight: 0.92,
                  letterSpacing: "0.02em",
                  textTransform: "uppercase",
                  color: word === "VOGUE." ? "var(--color-cv-red)" : "#F0EDED",
                }}
              >
                {word}
              </motion.span>
            </div>
          ))}
        </div>

        {/* Bottom row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.95, duration: 0.7, ease: EASE }}
          style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "2rem", marginTop: "2.5rem", paddingTop: "2rem", borderTop: "1px solid rgba(204,0,0,0.2)" }}
        >
          <p style={{ fontFamily: "var(--font-body)", fontSize: "0.95rem", color: "rgba(240,237,237,0.5)", lineHeight: 1.7, maxWidth: "360px" }}>
            Colchoes e camas box de alta qualidade para o sono que voce merece. Atendemos Goiania e regiao.
          </p>

          <div style={{ display: "flex", gap: "0.875rem", flexWrap: "wrap" }}>
            <motion.a
              href="#colecao"
              style={{ background: "var(--color-cv-red)", color: "#F0EDED", fontFamily: "var(--font-body)", fontSize: "0.8rem", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", padding: "0.875rem 2rem", display: "inline-flex", alignItems: "center", gap: "0.5rem" }}
              whileHover={{ backgroundColor: "var(--color-cv-red-h)", scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.96 }}
              transition={{ type: "spring", stiffness: 400, damping: 25 }}
            >
              Ver Colecao
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </motion.a>
            <motion.a
              href="https://wa.me/556299999999"
              target="_blank"
              rel="noopener noreferrer"
              style={{ background: "transparent", color: "#F0EDED", fontFamily: "var(--font-body)", fontSize: "0.8rem", fontWeight: 500, letterSpacing: "0.1em", textTransform: "uppercase", padding: "0.875rem 2rem", display: "inline-flex", alignItems: "center", gap: "0.5rem", border: "1.5px solid rgba(240,237,237,0.2)" }}
              whileHover={{ borderColor: "var(--color-cv-red)", color: "#F0EDED" }}
              whileTap={{ scale: 0.97 }}
              transition={{ duration: 0.2 }}
            >
              WhatsApp
            </motion.a>
          </div>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        style={{ position: "absolute", right: "2.5rem", bottom: "2.5rem", display: "flex", flexDirection: "column", alignItems: "center", gap: "0.5rem" }}
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          style={{ width: 1, height: 48, background: "linear-gradient(to bottom, var(--color-cv-red), transparent)" }}
        />
      </motion.div>
    </section>
  );
}
