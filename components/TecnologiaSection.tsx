"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const EASE = [0.16, 1, 0.3, 1] as [number, number, number, number];

const features = [
  { num: "01", titulo: "Espuma D45", desc: "Nucleo em espuma de alta densidade certificada pelo INMETRO. Suporte ideal para todos os perfis, sem deformar com o uso." },
  { num: "02", titulo: "Molas Ensacadas", desc: "Molas independentes que se adaptam ao seu corpo, eliminando a transferencia de movimento do parceiro." },
  { num: "03", titulo: "Termoregulacao", desc: "Tecido de superficie com fibras termoreguladas. Fresco no verao, aquecido no inverno." },
  { num: "04", titulo: "Sistema One-Side", desc: "Sem necessidade de virar o colchao. Design otimizado para maximo conforto e durabilidade prolongada." },
];

export default function TecnologiaSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-5%", "5%"]);

  return (
    <section ref={ref} style={{ position: "relative", padding: "6rem 0", background: "var(--color-cv-card)", overflow: "hidden" }}>
      <motion.div
        style={{ position: "absolute", inset: 0, y, background: "radial-gradient(ellipse at 80% 50%, rgba(204,0,0,0.06) 0%, transparent 65%)", pointerEvents: "none" }}
      />

      <div className="container" style={{ position: "relative", zIndex: 1 }}>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: EASE }}
          style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "1rem" }}
        >
          <span className="divider-red" />
          <span className="label">Nossa Tecnologia</span>
        </motion.div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4rem", alignItems: "start" }}>
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            <h2 className="heading-lg" style={{ color: "var(--color-cv-text)", marginBottom: "1.5rem" }}>
              CIENCIA A<br />
              <span style={{ color: "var(--color-cv-red)" }}>SERVICO DO SONO</span>
            </h2>
            <p className="body-text" style={{ marginBottom: "3rem" }}>
              Cada colchao Vogue e desenvolvido com materiais de ultima geracao, testados e aprovados para garantir anos de conforto e bem-estar.
            </p>

            {/* Layer diagram */}
            <div style={{ border: "1px solid rgba(204,0,0,0.2)", padding: "1.75rem" }}>
              <div style={{ fontFamily: "var(--font-body)", fontSize: "0.65rem", fontWeight: 700, letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--color-cv-red)", marginBottom: "1.25rem" }}>
                Estrutura Interna
              </div>
              {[
                { label: "Capa Termoreguladora", h: 16, op: 0.3 },
                { label: "Pillow Top", h: 28, op: 0.5 },
                { label: "Espuma D45", h: 40, op: 0.7 },
                { label: "Molas Ensacadas", h: 48, op: 0.85 },
                { label: "Base de Apoio", h: 20, op: 1 },
              ].map((layer, i) => (
                <motion.div
                  key={layer.label}
                  initial={{ scaleX: 0, opacity: 0 }}
                  whileInView={{ scaleX: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.55, ease: EASE }}
                  style={{ transformOrigin: "left", display: "flex", alignItems: "center", gap: "1rem", marginBottom: "4px" }}
                >
                  <div style={{ flex: 1, height: layer.h, background: `rgba(204,0,0,${layer.op})`, border: "1px solid rgba(204,0,0,0.2)" }} />
                  <span style={{ fontFamily: "var(--font-body)", fontSize: "0.68rem", color: "var(--color-cv-muted)", minWidth: "130px" }}>{layer.label}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right: feature list */}
          <div style={{ paddingTop: "5rem" }}>
            {features.map((f, i) => (
              <motion.div
                key={f.num}
                initial={{ opacity: 0, x: 32 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: i * 0.1, duration: 0.65, ease: EASE }}
                style={{ padding: "1.75rem 0", borderBottom: "1px solid var(--color-cv-border)", display: "flex", gap: "1.25rem" }}
              >
                <span style={{ fontFamily: "var(--font-heading)", fontSize: "2.5rem", fontWeight: 700, color: "rgba(204,0,0,0.2)", lineHeight: 1, minWidth: "3.5rem" }}>
                  {f.num}
                </span>
                <div>
                  <h3 style={{ fontFamily: "var(--font-heading)", fontSize: "1.15rem", fontWeight: 600, textTransform: "uppercase", color: "var(--color-cv-text)", letterSpacing: "0.04em", marginBottom: "0.5rem" }}>
                    {f.titulo}
                  </h3>
                  <p className="body-text">{f.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
