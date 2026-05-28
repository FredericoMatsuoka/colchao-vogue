"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const EASE = [0.16, 1, 0.3, 1] as [number, number, number, number];

const stats = [
  { val: "+15", label: "Anos de mercado" },
  { val: "50k+", label: "Clientes satisfeitos" },
  { val: "100", label: "Noites de garantia" },
  { val: "5★", label: "Avaliacao media" },
];

export default function SobreSection() {
  return (
    <section id="sobre" style={{ padding: "6rem 0", background: "var(--color-cv-bg)", overflow: "hidden" }}>
      <div className="container">
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4rem", alignItems: "center" }}>

          {/* Left: image with accent */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: EASE }}
            style={{ position: "relative" }}
          >
            {/* Red accent box behind */}
            <div style={{ position: "absolute", top: "-20px", left: "-20px", width: "60%", height: "60%", background: "var(--color-cv-red-d)", zIndex: 0, opacity: 0.4 }} />

            <div style={{ position: "relative", zIndex: 1, height: "520px", overflow: "hidden" }}>
              <Image
                src="/instagram/img4.jpg"
                alt="Loja Colchao Vogue Goiania"
                fill
                style={{ objectFit: "cover" }}
                sizes="50vw"
              />
              {/* Address overlay */}
              <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "1.5rem", background: "linear-gradient(to top, rgba(8,8,8,0.95) 0%, transparent 100%)" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--color-cv-red)" strokeWidth="2">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
                  </svg>
                  <span style={{ fontFamily: "var(--font-body)", fontSize: "0.75rem", color: "rgba(240,237,237,0.7)" }}>
                    Av. Circular, 322 — Parque Oeste Industrial, Goiania - GO
                  </span>
                </div>
              </div>
            </div>

            {/* Stats grid */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5px", marginTop: "1.5px", position: "relative", zIndex: 1 }}>
              {stats.map((s) => (
                <div key={s.val} style={{ background: "var(--color-cv-card)", padding: "1.25rem 1.5rem" }}>
                  <div style={{ fontFamily: "var(--font-heading)", fontSize: "2rem", fontWeight: 700, color: "var(--color-cv-red)", lineHeight: 1, letterSpacing: "0.02em" }}>{s.val}</div>
                  <div style={{ fontFamily: "var(--font-body)", fontSize: "0.78rem", color: "var(--color-cv-muted)", marginTop: "0.35rem" }}>{s.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: text */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: EASE }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "1rem" }}>
              <span className="divider-red" />
              <span className="label">Sobre a Vogue</span>
            </div>
            <h2 className="heading-lg" style={{ color: "var(--color-cv-text)", marginBottom: "1.5rem" }}>
              MAIS DE 15 ANOS<br />
              <span style={{ color: "var(--color-cv-red)" }}>TRANSFORMANDO NOITES</span>
            </h2>
            <p className="body-text" style={{ marginBottom: "1.25rem" }}>
              Fundada em 2010 em Goiania, a Colchao Vogue nasceu com uma missao clara: oferecer colchoes e camas box de alta qualidade para os goianienses.
            </p>
            <p className="body-text" style={{ marginBottom: "2.5rem" }}>
              Nossa loja no Parque Oeste Industrial conta com showroom completo, onde voce pode experimentar cada produto antes de comprar. Atendimento especializado e sem pressao.
            </p>

            {/* Diferenciais */}
            <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              {[
                { title: "Garantia de 5 anos", desc: "Contra defeitos de fabricacao em todos os produtos" },
                { title: "100 noites de teste", desc: "Experimente em casa. Nao gostou? Devolvemos" },
                { title: "Entrega em Goiania", desc: "Entrega rapida com montagem inclusa" },
                { title: "INMETRO Certificado", desc: "Todos os colchoes aprovados pelas normas ABNT" },
              ].map((d, i) => (
                <motion.div
                  key={d.title}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08, duration: 0.5, ease: EASE }}
                  style={{ display: "flex", alignItems: "flex-start", gap: "1rem", paddingBottom: "1rem", borderBottom: "1px solid rgba(240,237,237,0.06)" }}
                >
                  <div style={{ width: 8, height: 8, background: "var(--color-cv-red)", marginTop: "6px", flexShrink: 0 }} />
                  <div>
                    <div style={{ fontFamily: "var(--font-body)", fontSize: "0.88rem", fontWeight: 600, color: "var(--color-cv-text)", marginBottom: "2px" }}>{d.title}</div>
                    <div style={{ fontFamily: "var(--font-body)", fontSize: "0.82rem", color: "var(--color-cv-muted)" }}>{d.desc}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
