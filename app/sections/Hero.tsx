"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import ParticleField from "@/components/ParticleField";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

export default function Hero() {
  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden pt-32">
      <Image
        src="https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=2000&q=80"
        alt="Render arquitectónico abstracto de estructuras de luz futuristas"
        fill
        priority
        className="object-cover opacity-40"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/70 to-obsidian/30" />
      <ParticleField density={70} />

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 mx-auto max-w-4xl px-6 text-center"
      >
        <motion.span
          variants={item}
          className="mb-6 inline-block rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-sm text-mist backdrop-blur"
        >
          Consultoría digital independiente · Bogotá
        </motion.span>
        <motion.h1
          variants={item}
          className="font-display text-4xl font-medium leading-[1.1] text-white sm:text-6xl md:text-7xl"
        >
          Producto digital construido para
          <span className="bg-gradient-to-r from-neo-cyan to-electric-blue bg-clip-text text-transparent">
            {" "}
            competir en serio
          </span>
        </motion.h1>
        <motion.p variants={item} className="mx-auto mt-7 max-w-2xl text-lg text-mist sm:text-xl">
          Diseño y desarrollo sitios y productos digitales para empresas que
          necesitan resultados medibles: ingeniería web, diseño de interacción
          y una identidad visual que sostiene la confianza de tu audiencia.
        </motion.p>
        <motion.div variants={item} className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a href="#contacto" className="glow-btn">
            Inicia un proyecto
          </a>
          <a
            href="#portafolio"
            className="rounded-full border border-white/20 px-7 py-3.5 font-semibold text-white transition hover:border-white/40"
          >
            Ver portafolio
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
