"use client";

import { motion } from "framer-motion";

const EASE = [0.16, 1, 0.3, 1] as [number, number, number, number];

const diferenciais = [
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
      </svg>
    ),
    titulo: "Garantia de 5 Anos",
    desc: "Todos os produtos com garantia total contra defeitos de fabricacao.",
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="1" y="3" width="22" height="18" rx="2"/>
        <path d="M8 12h8M12 8v8"/>
      </svg>
    ),
    titulo: "100 Noites de Teste",
    desc: "Experimente em casa. Nao gostou? Devolvemos sem perguntas.",
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="10"/>
        <path d="M12 6v6l4 2"/>
      </svg>
    ),
    titulo: "Entrega Expressa",
    desc: "Entrega em ate 5 dias uteis para todo o Brasil. Montagem inclusa.",
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
      </svg>
    ),
    titulo: "INMETRO Certificado",
    desc: "Todos os colchoes aprovados pelo INMETRO e normas ABNT vigentes.",
  },
];

export default function SobreSection() {
  return (
    <section id="sobre" style={{ padding: "7rem 0", background: "var(--color-cv-bg-alt)" }}>
      <div className="container">
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "5rem", alignItems: "center" }}>
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: EASE }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "1.25rem" }}>
              <span className="divider" />
              <span className="label">Sobre a Vogue</span>
            </div>
            <h2 className="heading-lg" style={{ color: "var(--color-cv-text)", marginBottom: "1.5rem" }}>
              Mais de 15 anos
              <br />
              <em style={{ color: "var(--color-cv-green)" }}>transformando noites</em>
            </h2>
            <p className="body-text" style={{ marginBottom: "1.25rem" }}>
              Fundada em 2010, a Colchao Vogue nasceu com uma missao clara: oferecer produtos de alta qualidade que realmente fazem diferenca na qualidade de vida das pessoas.
            </p>
            <p className="body-text" style={{ marginBottom: "2.5rem" }}>
              Cada produto e desenvolvido com tecnologia de ponta, materiais sustentaveis e aprovado por especialistas em medicina do sono. Nossa equipe de consultores esta sempre pronta para ajudar voce a encontrar o colchao perfeito.
            </p>

            <motion.a
              href="#colecao"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.75rem",
                fontFamily: "var(--font-body)",
                fontSize: "0.85rem",
                fontWeight: 500,
                color: "var(--color-cv-green)",
                letterSpacing: "0.04em",
              }}
              whileHover={{ x: 4 }}
              transition={{ duration: 0.3 }}
            >
              Ver nossa colecao
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </motion.a>
          </motion.div>

          {/* Right: diferenciais grid */}
          <motion.div
            style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.25rem" }}
          >
            {diferenciais.map((d, i) => (
              <motion.div
                key={d.titulo}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ delay: i * 0.1, duration: 0.65, ease: EASE }}
                whileHover={{ y: -4 }}
                style={{
                  background: "#fff",
                  border: "1px solid var(--color-cv-border)",
                  padding: "1.75rem 1.5rem",
                  cursor: "default",
                }}
              >
                <div style={{ color: "var(--color-cv-green)", marginBottom: "1rem" }}>
                  {d.icon}
                </div>
                <h3 style={{ fontFamily: "var(--font-heading)", fontSize: "1.05rem", fontWeight: 500, color: "var(--color-cv-text)", marginBottom: "0.5rem", lineHeight: 1.3 }}>
                  {d.titulo}
                </h3>
                <p style={{ fontFamily: "var(--font-body)", fontSize: "0.85rem", color: "var(--color-cv-muted)", lineHeight: 1.65 }}>
                  {d.desc}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
