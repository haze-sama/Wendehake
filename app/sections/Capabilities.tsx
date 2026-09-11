"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import GlassCard from "@/components/GlassCard";
import Modal from "@/components/Modal";
import { capabilities } from "@/lib/data";

const glowByIndex: Array<"glow-blue" | "glow-cyan" | "glow-gold"> = [
  "glow-blue",
  "glow-cyan",
  "glow-gold",
];

export default function Capabilities() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const active = capabilities.find((c) => c.id === activeId) ?? null;

  return (
    <section id="capacidades" className="relative py-28">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-14 max-w-2xl text-center"
        >
          <h2 className="section-heading">Tres disciplinas, un solo estándar</h2>
          <p className="mt-4 text-mist">
            Cada proyecto combina ingeniería, diseño y narrativa visual en la
            proporción exacta que tu negocio necesita.
          </p>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-3">
          {capabilities.map((cap, i) => (
            <GlassCard
              key={cap.id}
              glow={glowByIndex[i % 3]}
              onClick={() => setActiveId(cap.id)}
              className="group flex flex-col p-0"
            >
              <div className="relative h-48 w-full overflow-hidden rounded-t-3xl">
                <Image
                  src={cap.image}
                  alt={cap.alt}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0c0a17] via-[#0c0a17]/20 to-transparent" />
              </div>
              <div className="flex flex-1 flex-col p-7">
                <h3 className="font-display text-xl text-white">{cap.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-mist">
                  {cap.summary}
                </p>
                <span className="mt-5 text-sm font-semibold text-neo-cyan">
                  {cap.metric}
                </span>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>

      <Modal open={!!active} onClose={() => setActiveId(null)}>
        {active && (
          <div>
            <div className="relative mb-5 h-44 w-full overflow-hidden rounded-2xl">
              <Image src={active.image} alt={active.alt} fill className="object-cover" />
            </div>
            <h3 className="font-display text-2xl text-white">{active.title}</h3>
            <p className="mt-4 text-sm leading-relaxed text-mist">{active.detail}</p>
            <div className="mt-5 inline-block rounded-full bg-white/5 px-4 py-1.5 text-sm font-semibold text-neo-cyan">
              {active.metric}
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
}
