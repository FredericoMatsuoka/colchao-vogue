"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const EASE = [0.16, 1, 0.3, 1] as [number, number, number, number];

const produtos = [
  {
    id: 1,
    categoria: "Colchao",
    nome: "Vogue Supreme",
    sub: "Espuma D45 | Molas Ensacadas",
    preco: "R$ 2.490",
    tag: "Mais Vendido",
    desc: "Combinacao perfeita de suporte e maciez com espuma de alta densidade e molas ensacadas de ultima geracao.",
    cor: "#2A3D35",
    tam: ["Solteiro", "Casal", "Queen", "King"],
  },
  {
    id: 2,
    categoria: "Colchao",
    nome: "Vogue Comfort",
    sub: "Espuma D33 | Pillow Top",
    preco: "R$ 1.290",
    tag: "Custo-Beneficio",
    desc: "Conforto acessivel com pillow top integrado e espuma D33 certificada pelo INMETRO.",
    cor: "#4A3728",
    tam: ["Solteiro", "Casal", "Queen"],
  },
  {
    id: 3,
    categoria: "Colchao",
    nome: "Vogue Ortopedico",
    sub: "Molas Bonell | Alta Firmeza",
    preco: "R$ 1.890",
    tag: "Ortopedico",
    desc: "Indicado por especialistas para quem precisa de suporte firme e alinhamento perfeito da coluna.",
    cor: "#1A2A4A",
    tam: ["Solteiro", "Casal", "Queen", "King"],
  },
  {
    id: 4,
    categoria: "Cama Box",
    nome: "Box Base Flex",
    sub: "Cama Box + Base | 2 Gavetas",
    preco: "R$ 1.690",
    tag: "Com Gavetas",
    desc: "Conjunto completo com base robusta em madeira compensada e duas gavetas de armazenamento.",
    cor: "#3D2A1A",
    tam: ["Casal", "Queen", "King"],
  },
  {
    id: 5,
    categoria: "Cama Box",
    nome: "Box Premium Bal",
    sub: "Box Bau | Abertura a Gas",
    preco: "R$ 2.190",
    tag: "Com Bau",
    desc: "Base bau com abertura pneumatica a gas. Maximo aproveitamento do espaco sem esforco.",
    cor: "#2A1A3D",
    tam: ["Casal", "Queen", "King"],
  },
  {
    id: 6,
    categoria: "Conjunto",
    nome: "Kit Vogue Completo",
    sub: "Colchao + Cama Box + 2 Travesseiros",
    preco: "R$ 3.490",
    tag: "Kit Completo",
    desc: "Tudo que voce precisa para dormir com qualidade. Kit completo com entrega e montagem inclusa.",
    cor: "#1A3D2A",
    tam: ["Casal", "Queen", "King"],
  },
];

const categorias = ["Todos", "Colchao", "Cama Box", "Conjunto"];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
};
const item = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: EASE } },
};

export default function ColecaoSection() {
  const [cat, setCat] = useState("Todos");

  const filtered = cat === "Todos" ? produtos : produtos.filter((p) => p.categoria === cat);

  return (
    <section id="colecao" style={{ padding: "7rem 0", background: "var(--color-cv-bg)" }}>
      <div className="container">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: EASE }}
          style={{ marginBottom: "3.5rem" }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "1.25rem" }}>
            <span className="divider" />
            <span className="label">Nossa Colecao</span>
          </div>
          <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", flexWrap: "wrap", gap: "1.5rem" }}>
            <h2 className="heading-lg" style={{ color: "var(--color-cv-text)" }}>
              Encontre o seu
              <br />
              <em style={{ color: "var(--color-cv-green)" }}>colchao ideal</em>
            </h2>

            {/* Filtros */}
            <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
              {categorias.map((c) => (
                <motion.button
                  key={c}
                  onClick={() => setCat(c)}
                  style={{
                    background: cat === c ? "var(--color-cv-green)" : "transparent",
                    color: cat === c ? "#F8F6F1" : "var(--color-cv-muted)",
                    fontFamily: "var(--font-body)",
                    fontSize: "0.8rem",
                    fontWeight: 500,
                    letterSpacing: "0.04em",
                    padding: "0.5rem 1.25rem",
                    border: cat === c ? "1px solid var(--color-cv-green)" : "1px solid var(--color-cv-border)",
                    cursor: "pointer",
                  }}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ type: "spring", stiffness: 400, damping: 25 }}
                >
                  {c}
                </motion.button>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={cat}
            variants={container}
            initial="hidden"
            animate="show"
            exit={{ opacity: 0, transition: { duration: 0.2 } }}
            style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))", gap: "1.5rem" }}
          >
            {filtered.map((p) => (
              <motion.div
                key={p.id}
                variants={item}
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                style={{
                  background: "#fff",
                  border: "1px solid var(--color-cv-border)",
                  overflow: "hidden",
                  cursor: "pointer",
                }}
              >
                {/* Color band / visual */}
                <div
                  style={{
                    height: "200px",
                    background: p.cor,
                    position: "relative",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    overflow: "hidden",
                  }}
                >
                  {/* Abstract shape */}
                  <div style={{
                    width: "160px",
                    height: "80px",
                    background: "rgba(255,255,255,0.06)",
                    borderRadius: "8px",
                    border: "1px solid rgba(255,255,255,0.1)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}>
                    <div style={{ width: "120px", height: "20px", background: "rgba(255,255,255,0.12)", borderRadius: "4px" }} />
                  </div>
                  <div style={{
                    position: "absolute",
                    top: "1rem",
                    left: "1rem",
                    background: "var(--color-cv-gold)",
                    color: "#0C0A07",
                    fontFamily: "var(--font-body)",
                    fontSize: "0.65rem",
                    fontWeight: 700,
                    letterSpacing: "0.1em",
                    padding: "0.3rem 0.7rem",
                  }}>
                    {p.tag}
                  </div>
                </div>

                {/* Card body */}
                <div style={{ padding: "1.5rem" }}>
                  <div style={{ fontFamily: "var(--font-body)", fontSize: "0.7rem", fontWeight: 600, letterSpacing: "0.15em", color: "var(--color-cv-muted)", textTransform: "uppercase", marginBottom: "0.5rem" }}>
                    {p.sub}
                  </div>
                  <h3 style={{ fontFamily: "var(--font-heading)", fontSize: "1.5rem", fontWeight: 500, color: "var(--color-cv-text)", marginBottom: "0.75rem" }}>
                    {p.nome}
                  </h3>
                  <p style={{ fontFamily: "var(--font-body)", fontSize: "0.9rem", color: "var(--color-cv-muted)", lineHeight: 1.65, marginBottom: "1.25rem" }}>
                    {p.desc}
                  </p>

                  {/* Tamanhos */}
                  <div style={{ display: "flex", gap: "0.4rem", marginBottom: "1.5rem", flexWrap: "wrap" }}>
                    {p.tam.map((t) => (
                      <span
                        key={t}
                        style={{ fontFamily: "var(--font-body)", fontSize: "0.7rem", fontWeight: 500, color: "var(--color-cv-muted)", padding: "0.25rem 0.6rem", border: "1px solid var(--color-cv-border)" }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <div>
                      <div style={{ fontFamily: "var(--font-body)", fontSize: "0.7rem", color: "var(--color-cv-muted)", marginBottom: "2px" }}>A partir de</div>
                      <div style={{ fontFamily: "var(--font-heading)", fontSize: "1.75rem", fontWeight: 500, color: "var(--color-cv-text)" }}>{p.preco}</div>
                    </div>
                    <motion.button
                      style={{
                        background: "var(--color-cv-green)",
                        color: "#F8F6F1",
                        fontFamily: "var(--font-body)",
                        fontSize: "0.78rem",
                        fontWeight: 500,
                        letterSpacing: "0.06em",
                        padding: "0.625rem 1.25rem",
                        border: "none",
                        cursor: "pointer",
                      }}
                      whileHover={{ scale: 1.05, backgroundColor: "var(--color-cv-green-l)" }}
                      whileTap={{ scale: 0.95 }}
                      transition={{ type: "spring", stiffness: 400, damping: 25 }}
                    >
                      Ver Detalhes
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
