"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

const EASE = [0.16, 1, 0.3, 1] as [number, number, number, number];

const produtos = [
  {
    id: 1,
    categoria: "Colchao",
    nome: "Vogue Supreme",
    sub: "Espuma D45 | Molas Ensacadas",
    preco: "R$ 2.490",
    tag: "MAIS VENDIDO",
    desc: "Espuma D45 certificada pelo INMETRO com molas ensacadas de ultima geracao. Durabilidade e conforto incomparaveis.",
    imagem: "/instagram/img4.jpg",
  },
  {
    id: 2,
    categoria: "Colchao",
    nome: "Vogue Comfort",
    sub: "Espuma D33 | Pillow Top",
    preco: "R$ 1.290",
    tag: "CUSTO-BENEFICIO",
    desc: "Conforto acessivel com pillow top integrado e espuma D33 certificada. Ideal para o dia a dia.",
    imagem: "/instagram/img5.jpg",
  },
  {
    id: 3,
    categoria: "Colchao",
    nome: "Vogue Ortopedico",
    sub: "Molas Bonell | Alta Firmeza",
    preco: "R$ 1.890",
    tag: "ORTOPEDICO",
    desc: "Suporte firme e alinhamento perfeito da coluna. Indicado por especialistas em saude do sono.",
    imagem: "/instagram/img6.jpg",
  },
  {
    id: 4,
    categoria: "Cama Box",
    nome: "Box Base Flex",
    sub: "Cama Box + 2 Gavetas",
    preco: "R$ 1.690",
    tag: "COM GAVETAS",
    desc: "Base robusta em madeira compensada com duas gavetas de armazenamento. Praticidade e elegancia.",
    imagem: "/instagram/img1.jpg",
  },
  {
    id: 5,
    categoria: "Cama Box",
    nome: "Box Premium Bau",
    sub: "Abertura a Gas | Bau",
    preco: "R$ 2.190",
    tag: "COM BAU",
    desc: "Abertura pneumatica a gas. Maximo aproveitamento do espaco sem esforco algum.",
    imagem: "/instagram/img9.jpg",
  },
  {
    id: 6,
    categoria: "Conjunto",
    nome: "Kit Vogue Completo",
    sub: "Colchao + Box + 2 Travesseiros",
    preco: "R$ 3.490",
    tag: "KIT COMPLETO",
    desc: "Tudo que voce precisa. Kit completo com entrega e montagem inclusa em Goiania e regiao.",
    imagem: "/instagram/img7.jpg",
  },
];

const categorias = ["Todos", "Colchao", "Cama Box", "Conjunto"];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.05 } },
};
const item = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
};

export default function ColecaoSection() {
  const [cat, setCat] = useState("Todos");
  const filtered = cat === "Todos" ? produtos : produtos.filter((p) => p.categoria === cat);

  return (
    <section id="colecao" style={{ padding: "6rem 0", background: "var(--color-cv-surface)" }}>
      <div className="container">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: EASE }}
          style={{ marginBottom: "3rem" }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "1rem" }}>
            <span className="divider-red" />
            <span className="label">Nossa Colecao</span>
          </div>
          <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", flexWrap: "wrap", gap: "1.5rem" }}>
            <h2 className="heading-lg" style={{ color: "var(--color-cv-text)" }}>
              ENCONTRE SEU<br />
              <span style={{ color: "var(--color-cv-red)" }}>COLCHAO IDEAL</span>
            </h2>
            {/* Filtros */}
            <div style={{ display: "flex", gap: "0.4rem", flexWrap: "wrap" }}>
              {categorias.map((c) => (
                <motion.button
                  key={c}
                  onClick={() => setCat(c)}
                  style={{
                    background: cat === c ? "var(--color-cv-red)" : "transparent",
                    color: cat === c ? "#F0EDED" : "rgba(240,237,237,0.45)",
                    fontFamily: "var(--font-body)",
                    fontSize: "0.72rem",
                    fontWeight: 600,
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    padding: "0.5rem 1.25rem",
                    border: cat === c ? "1.5px solid var(--color-cv-red)" : "1.5px solid rgba(240,237,237,0.12)",
                    cursor: "pointer",
                  }}
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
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
            exit={{ opacity: 0, transition: { duration: 0.15 } }}
            style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(360px, 1fr))", gap: "1.5px" }}
          >
            {filtered.map((p) => (
              <motion.div
                key={p.id}
                variants={item}
                style={{ position: "relative", background: "var(--color-cv-card)", overflow: "hidden", cursor: "pointer" }}
                whileHover="hover"
              >
                {/* Image */}
                <div style={{ position: "relative", height: "260px", overflow: "hidden" }}>
                  <motion.div
                    variants={{ hover: { scale: 1.05 } }}
                    transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
                    style={{ position: "absolute", inset: 0 }}
                  >
                    <Image
                      src={p.imagem}
                      alt={p.nome}
                      fill
                      style={{ objectFit: "cover" }}
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  </motion.div>
                  <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(8,8,8,0.85) 0%, transparent 60%)" }} />
                  {/* Tag */}
                  <div style={{ position: "absolute", top: "1rem", left: "1rem", background: "var(--color-cv-red)", color: "#F0EDED", fontFamily: "var(--font-body)", fontSize: "0.62rem", fontWeight: 700, letterSpacing: "0.12em", padding: "0.3rem 0.75rem" }}>
                    {p.tag}
                  </div>
                  {/* Price on image */}
                  <div style={{ position: "absolute", bottom: "1rem", left: "1rem" }}>
                    <div style={{ fontFamily: "var(--font-body)", fontSize: "0.65rem", color: "rgba(240,237,237,0.5)", marginBottom: "2px" }}>A partir de</div>
                    <div style={{ fontFamily: "var(--font-heading)", fontSize: "2rem", fontWeight: 700, color: "#F0EDED", lineHeight: 1 }}>{p.preco}</div>
                  </div>
                </div>

                {/* Body */}
                <div style={{ padding: "1.5rem" }}>
                  <div style={{ fontFamily: "var(--font-body)", fontSize: "0.65rem", fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--color-cv-muted)", marginBottom: "0.4rem" }}>
                    {p.sub}
                  </div>
                  <h3 style={{ fontFamily: "var(--font-heading)", fontSize: "1.5rem", fontWeight: 600, textTransform: "uppercase", color: "var(--color-cv-text)", letterSpacing: "0.03em", marginBottom: "0.75rem" }}>
                    {p.nome}
                  </h3>
                  <p style={{ fontFamily: "var(--font-body)", fontSize: "0.85rem", color: "var(--color-cv-muted)", lineHeight: 1.65, marginBottom: "1.5rem" }}>
                    {p.desc}
                  </p>
                  <motion.button
                    style={{ width: "100%", background: "var(--color-cv-red)", color: "#F0EDED", fontFamily: "var(--font-body)", fontSize: "0.75rem", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", padding: "0.75rem", border: "none", cursor: "pointer" }}
                    whileHover={{ backgroundColor: "var(--color-cv-red-h)" }}
                    whileTap={{ scale: 0.98 }}
                    transition={{ duration: 0.15 }}
                  >
                    Pedir Orcamento
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
