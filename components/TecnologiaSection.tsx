"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const EASE = [0.16, 1, 0.3, 1] as [number, number, number, number];

const features = [
  {
    num: "01",
    titulo: "Espuma de Alta Densidade",
    desc: "Nucleo em espuma D45 certificada pelo INMETRO. Suporte ideal para todos os perfis corporais, sem deformar com o uso.",
  },
  {
    num: "02",
    titulo: "Molas Ensacadas",
    desc: "Sistema de molas independentes que se adaptam ao seu corpo individualmente, eliminando a transferencia de movimento.",
  },
  {
    num: "03",
    titulo: "Tecido Termoregulador",
    desc: "Tecido de superficie com fibras que regulam a temperatura corporal, mantendo voce fresco no verao e aquecido no inverno.",
  },
  {
    num: "04",
    titulo: "Sistema One-Side",
    desc: "Design sem necessidade de virar o colchao. Camadas otimizadas para maximo conforto e durabilidade prolongada.",
  },
];

export default function TecnologiaSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);

  return (
    <section
      id="tecnologia"
      ref={ref}
      style={{
        position: "relative",
        padding: "7rem 0",
        background: "var(--color-cv-dark)",
        overflow: "hidden",
      }}
    >
      {/* Parallax bg texture */}
      <motion.div
        style={{
          position: "absolute",
          inset: 0,
          y,
          backgroundImage: "radial-gradient(circle at 70% 50%, rgba(42,61,53,0.4) 0%, transparent 60%)",
        }}
      />

      <div className="container" style={{ position: "relative", zIndex: 1 }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "5rem", alignItems: "start" }}>
          {/* Left: header + visual */}
          <motion.div
            initial={{ opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: EASE }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "1.25rem" }}>
              <span className="divider-gold" />
              <span className="label-gold">Nossa Tecnologia</span>
            </div>
            <h2 className="heading-lg" style={{ color: "#F8F6F1", marginBottom: "1.5rem" }}>
              Ciencia a
              <br />
              <em style={{ color: "var(--color-cv-gold)" }}>servico do sono</em>
            </h2>
            <p style={{ fontFamily: "var(--font-body)", fontSize: "1rem", color: "rgba(248,246,241,0.5)", lineHeight: 1.75, marginBottom: "3rem" }}>
              Cada colchao Vogue e desenvolvido com materiais de ultima geracao, testados e aprovados para garantir anos de conforto e bem-estar.
            </p>

            {/* Visual diagram */}
            <div
              style={{
                border: "1px solid rgba(201,169,110,0.2)",
                padding: "2rem",
                position: "relative",
              }}
            >
              <div style={{ fontFamily: "var(--font-body)", fontSize: "0.7rem", fontWeight: 600, letterSpacing: "0.15em", color: "var(--color-cv-gold)", textTransform: "uppercase", marginBottom: "1.5rem" }}>
                Estrutura Interna
              </div>

              {[
                { label: "Capa Termoreguladora", h: 16, color: "rgba(201,169,110,0.3)" },
                { label: "Pillow Top Comfort", h: 28, color: "rgba(42,61,53,0.6)" },
                { label: "Espuma D45", h: 40, color: "rgba(42,61,53,0.8)" },
                { label: "Molas Ensacadas", h: 50, color: "rgba(26,39,30,0.9)" },
                { label: "Base de Apoio", h: 20, color: "rgba(12,10,7,0.9)" },
              ].map((layer, i) => (
                <motion.div
                  key={layer.label}
                  initial={{ opacity: 0, scaleX: 0 }}
                  whileInView={{ opacity: 1, scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.6, ease: EASE }}
                  style={{ transformOrigin: "left" }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "0.375rem" }}>
                    <div
                      style={{
                        flex: 1,
                        height: layer.h,
                        background: layer.color,
                        border: "1px solid rgba(201,169,110,0.15)",
                      }}
                    />
                    <span style={{ fontFamily: "var(--font-body)", fontSize: "0.7rem", color: "rgba(248,246,241,0.5)", whiteSpace: "nowrap", minWidth: "130px" }}>
                      {layer.label}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right: features list */}
          <div style={{ display: "flex", flexDirection: "column", gap: "0rem", paddingTop: "7rem" }}>
            {features.map((f, i) => (
              <motion.div
                key={f.num}
                initial={{ opacity: 0, x: 32 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ delay: i * 0.1, duration: 0.7, ease: EASE }}
                style={{
                  padding: "2rem 0",
                  borderBottom: "1px solid rgba(248,246,241,0.08)",
                  display: "flex",
                  gap: "1.5rem",
                  alignItems: "flex-start",
                }}
              >
                <span style={{ fontFamily: "var(--font-heading)", fontSize: "2.5rem", fontWeight: 400, color: "rgba(201,169,110,0.25)", lineHeight: 1, minWidth: "4rem" }}>
                  {f.num}
                </span>
                <div>
                  <h3 style={{ fontFamily: "var(--font-heading)", fontSize: "1.2rem", fontWeight: 500, color: "#F8F6F1", marginBottom: "0.5rem" }}>
                    {f.titulo}
                  </h3>
                  <p style={{ fontFamily: "var(--font-body)", fontSize: "0.9rem", color: "rgba(248,246,241,0.45)", lineHeight: 1.7 }}>
                    {f.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
