"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const EASE = [0.16, 1, 0.3, 1] as [number, number, number, number];

const depoimentos = [
  { nome: "Mariana Costa", cidade: "Goiania, GO", texto: "Comprei o Vogue Supreme e foi a melhor decisao da minha vida. Minha dor nas costas desapareceu em duas semanas. Atendimento excelente na loja!", nota: 5, produto: "Vogue Supreme", iniciais: "MC" },
  { nome: "Carlos Rodrigues", cidade: "Aparecida de Goiania, GO", texto: "Fui pessoalmente na loja do Parque Oeste e o atendimento foi impecavel. Entrega rapida e montagem inclusa. Recomendo demais!", nota: 5, produto: "Kit Vogue Completo", iniciais: "CR" },
  { nome: "Ana Lima", cidade: "Goiania, GO", texto: "Comprei a cama box com bau e amei. O produto e de otima qualidade e o preco e justo. Ja indiquei para varios amigos.", nota: 5, produto: "Box Premium Bau", iniciais: "AL" },
  { nome: "Pedro Souza", cidade: "Senador Canedo, GO", texto: "Melhor colchao que ja tive. O Vogue Ortopedico resolveu meu problema de coluna. Durmo muito melhor desde que comprei.", nota: 5, produto: "Vogue Ortopedico", iniciais: "PS" },
];

function Stars({ count }: { count: number }) {
  return (
    <div style={{ display: "flex", gap: "3px" }}>
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} width="14" height="14" viewBox="0 0 24 24" fill="var(--color-cv-red)" stroke="none">
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
        </svg>
      ))}
    </div>
  );
}

export default function TestemunhosSection() {
  const [active, setActive] = useState(0);

  return (
    <section style={{ padding: "6rem 0", background: "var(--color-cv-surface)" }}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: EASE }}
          style={{ textAlign: "center", marginBottom: "3.5rem" }}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "0.75rem", marginBottom: "1rem" }}>
            <span className="divider-red" />
            <span className="label">Depoimentos</span>
            <span className="divider-red" />
          </div>
          <h2 className="heading-lg" style={{ color: "var(--color-cv-text)" }}>
            O QUE DIZEM<br />
            <span style={{ color: "var(--color-cv-red)" }}>NOSSOS CLIENTES</span>
          </h2>
        </motion.div>

        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.45, ease: EASE }}
            style={{ background: "var(--color-cv-card)", border: "1px solid rgba(204,0,0,0.15)", padding: "2.5rem 3rem", maxWidth: "720px", margin: "0 auto 3rem", position: "relative" }}
          >
            <div style={{ position: "absolute", top: "-10px", left: "3rem", fontFamily: "Georgia, serif", fontSize: "6rem", color: "var(--color-cv-red)", opacity: 0.15, lineHeight: 1 }}>"</div>
            <Stars count={depoimentos[active].nota} />
            <p style={{ fontFamily: "var(--font-body)", fontSize: "1.05rem", color: "rgba(240,237,237,0.8)", lineHeight: 1.7, margin: "1.25rem 0" }}>
              "{depoimentos[active].texto}"
            </p>
            <div style={{ display: "flex", alignItems: "center", gap: "1rem", paddingTop: "1.25rem", borderTop: "1px solid var(--color-cv-border)" }}>
              <div style={{ width: 42, height: 42, background: "var(--color-cv-red)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <span style={{ fontFamily: "var(--font-body)", fontSize: "0.75rem", fontWeight: 700, color: "#F0EDED" }}>{depoimentos[active].iniciais}</span>
              </div>
              <div>
                <div style={{ fontFamily: "var(--font-body)", fontSize: "0.9rem", fontWeight: 600, color: "var(--color-cv-text)" }}>{depoimentos[active].nome}</div>
                <div style={{ fontFamily: "var(--font-body)", fontSize: "0.75rem", color: "var(--color-cv-muted)" }}>{depoimentos[active].cidade} — {depoimentos[active].produto}</div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Controls */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "1rem" }}>
          <motion.button
            onClick={() => setActive((a) => (a - 1 + depoimentos.length) % depoimentos.length)}
            style={{ width: 40, height: 40, border: "1.5px solid rgba(204,0,0,0.3)", background: "transparent", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--color-cv-muted)" }}
            whileHover={{ borderColor: "var(--color-cv-red)", color: "var(--color-cv-red)" }}
            whileTap={{ scale: 0.92 }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
          </motion.button>

          {depoimentos.map((_, i) => (
            <motion.button
              key={i}
              onClick={() => setActive(i)}
              style={{ height: 4, background: active === i ? "var(--color-cv-red)" : "rgba(240,237,237,0.15)", border: "none", cursor: "pointer", padding: 0, borderRadius: 0 }}
              animate={{ width: active === i ? 32 : 12 }}
              transition={{ duration: 0.3 }}
            />
          ))}

          <motion.button
            onClick={() => setActive((a) => (a + 1) % depoimentos.length)}
            style={{ width: 40, height: 40, border: "1.5px solid rgba(204,0,0,0.3)", background: "transparent", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--color-cv-muted)" }}
            whileHover={{ borderColor: "var(--color-cv-red)", color: "var(--color-cv-red)" }}
            whileTap={{ scale: 0.92 }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </motion.button>
        </div>
      </div>
    </section>
  );
}
