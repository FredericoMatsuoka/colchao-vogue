"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";

const EASE = [0.16, 1, 0.3, 1] as [number, number, number, number];

const depoimentos = [
  {
    nome: "Mariana Costa",
    cidade: "Sao Paulo, SP",
    texto: "Comprei o Vogue Supreme e foi a melhor decisao da minha vida. Minha dor nas costas desapareceu em duas semanas. Durmo melhor do que nunca!",
    nota: 5,
    produto: "Vogue Supreme",
    iniciais: "MC",
    cor: "#2A3D35",
  },
  {
    nome: "Carlos Rodrigues",
    cidade: "Rio de Janeiro, RJ",
    texto: "Usei o periodo de teste de 100 noites. Nao precisei devolver! O conforto e incrivel e o atendimento foi excelente durante todo o processo.",
    nota: 5,
    produto: "Vogue Ortopedico",
    iniciais: "CR",
    cor: "#1A2A4A",
  },
  {
    nome: "Ana Lima",
    cidade: "Belo Horizonte, MG",
    texto: "Comprei o kit completo com entrega rapida e montagem inclusa. O casal saiu por um preco justo e a qualidade superou minhas expectativas.",
    nota: 5,
    produto: "Kit Vogue Completo",
    iniciais: "AL",
    cor: "#4A3728",
  },
  {
    nome: "Pedro Souza",
    cidade: "Curitiba, PR",
    texto: "Ja troquei de colchao varias vezes. O Vogue Comfort e definitivamente o melhor que tive. Vale muito cada centavo investido.",
    nota: 5,
    produto: "Vogue Comfort",
    iniciais: "PS",
    cor: "#3D2A1A",
  },
  {
    nome: "Fernanda Oliveira",
    cidade: "Porto Alegre, RS",
    texto: "O atendimento da equipe Vogue e excepcional. Me ajudaram a escolher o colchao ideal para o meu perfil. Recomendo a todos!",
    nota: 5,
    produto: "Vogue Supreme",
    iniciais: "FO",
    cor: "#1A3D2A",
  },
];

function Stars({ count }: { count: number }) {
  return (
    <div style={{ display: "flex", gap: "3px" }}>
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} width="14" height="14" viewBox="0 0 24 24" fill="var(--color-cv-gold)" stroke="none">
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
        </svg>
      ))}
    </div>
  );
}

export default function TestemunhosSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-5%", "5%"]);

  const [active, setActive] = useState(0);

  return (
    <section ref={ref} style={{ padding: "7rem 0", background: "var(--color-cv-bg)", overflow: "hidden", position: "relative" }}>
      <motion.div
        style={{
          position: "absolute",
          inset: 0,
          y,
          background: "radial-gradient(ellipse at 30% 60%, var(--color-cv-gold-dim) 0%, transparent 60%)",
          pointerEvents: "none",
        }}
      />

      <div className="container" style={{ position: "relative" }}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: EASE }}
          style={{ textAlign: "center", marginBottom: "4rem" }}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "0.75rem", marginBottom: "1.25rem" }}>
            <span className="divider" />
            <span className="label">Depoimentos</span>
            <span className="divider" />
          </div>
          <h2 className="heading-lg" style={{ color: "var(--color-cv-text)" }}>
            O que nossos clientes
            <br />
            <em style={{ color: "var(--color-cv-green)" }}>dizem sobre nos</em>
          </h2>
        </motion.div>

        {/* Featured testimonial */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -24 }}
            transition={{ duration: 0.5, ease: EASE }}
            style={{
              background: "#fff",
              border: "1px solid var(--color-cv-border)",
              padding: "3rem",
              maxWidth: "780px",
              margin: "0 auto 3rem",
              position: "relative",
            }}
          >
            <div style={{
              position: "absolute",
              top: "-20px",
              left: "3rem",
              fontFamily: "var(--font-heading)",
              fontSize: "5rem",
              color: "var(--color-cv-green)",
              opacity: 0.15,
              lineHeight: 1,
            }}>"</div>

            <Stars count={depoimentos[active].nota} />
            <p style={{ fontFamily: "var(--font-heading)", fontSize: "clamp(1.1rem, 2vw, 1.4rem)", color: "var(--color-cv-text)", lineHeight: 1.65, margin: "1.5rem 0" }}>
              "{depoimentos[active].texto}"
            </p>
            <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
              <div style={{ width: 44, height: 44, borderRadius: "50%", background: depoimentos[active].cor, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <span style={{ fontFamily: "var(--font-body)", fontSize: "0.75rem", fontWeight: 600, color: "rgba(248,246,241,0.9)" }}>
                  {depoimentos[active].iniciais}
                </span>
              </div>
              <div>
                <div style={{ fontFamily: "var(--font-body)", fontSize: "0.9rem", fontWeight: 500, color: "var(--color-cv-text)" }}>{depoimentos[active].nome}</div>
                <div style={{ fontFamily: "var(--font-body)", fontSize: "0.78rem", color: "var(--color-cv-muted)" }}>{depoimentos[active].cidade} &mdash; {depoimentos[active].produto}</div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Dots + arrows */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "1rem" }}>
          <motion.button
            onClick={() => setActive((a) => (a - 1 + depoimentos.length) % depoimentos.length)}
            style={{ width: 40, height: 40, border: "1px solid var(--color-cv-border)", background: "transparent", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--color-cv-muted)" }}
            whileHover={{ borderColor: "var(--color-cv-green)", color: "var(--color-cv-green)" }}
            whileTap={{ scale: 0.95 }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
          </motion.button>

          {depoimentos.map((_, i) => (
            <motion.button
              key={i}
              onClick={() => setActive(i)}
              style={{ width: active === i ? 24 : 8, height: 8, borderRadius: "9999px", background: active === i ? "var(--color-cv-green)" : "var(--color-cv-border)", border: "none", cursor: "pointer", padding: 0 }}
              animate={{ width: active === i ? 24 : 8 }}
              transition={{ duration: 0.3 }}
            />
          ))}

          <motion.button
            onClick={() => setActive((a) => (a + 1) % depoimentos.length)}
            style={{ width: 40, height: 40, border: "1px solid var(--color-cv-border)", background: "transparent", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--color-cv-muted)" }}
            whileHover={{ borderColor: "var(--color-cv-green)", color: "var(--color-cv-green)" }}
            whileTap={{ scale: 0.95 }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </motion.button>
        </div>

        {/* Thumbnails */}
        <div style={{ display: "flex", gap: "1rem", justifyContent: "center", marginTop: "2.5rem", flexWrap: "wrap" }}>
          {depoimentos.map((d, i) => (
            <motion.button
              key={i}
              onClick={() => setActive(i)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.6rem",
                padding: "0.6rem 1rem",
                border: `1px solid ${active === i ? "var(--color-cv-green)" : "var(--color-cv-border)"}`,
                background: active === i ? "rgba(42,61,53,0.06)" : "transparent",
                cursor: "pointer",
              }}
              whileHover={{ borderColor: "var(--color-cv-green)" }}
              transition={{ duration: 0.2 }}
            >
              <div style={{ width: 28, height: 28, borderRadius: "50%", background: d.cor, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <span style={{ fontFamily: "var(--font-body)", fontSize: "0.6rem", fontWeight: 600, color: "rgba(248,246,241,0.9)" }}>{d.iniciais}</span>
              </div>
              <span style={{ fontFamily: "var(--font-body)", fontSize: "0.78rem", fontWeight: 500, color: active === i ? "var(--color-cv-green)" : "var(--color-cv-muted)", whiteSpace: "nowrap" }}>{d.nome}</span>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
