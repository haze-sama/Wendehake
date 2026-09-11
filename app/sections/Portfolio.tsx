"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import GlassCard from "@/components/GlassCard";
import Modal from "@/components/Modal";
import { portfolio, type PortfolioItem } from "@/lib/data";

const tabs: { id: PortfolioItem["category"]; label: string }[] = [
  { id: "web", label: "Desarrollo Web" },
  { id: "uiux", label: "Diseño UI/UX" },
  { id: "brand", label: "Marca & Video" },
];

export default function Portfolio() {
  const [active, setActive] = useState<PortfolioItem["category"]>("web");
  const [pageByCategory, setPageByCategory] = useState<Record<PortfolioItem["category"], 1 | 2>>({
    web: 1,
    uiux: 1,
    brand: 1,
  });
  const [openItem, setOpenItem] = useState<PortfolioItem | null>(null);

  const currentPage = pageByCategory[active];

  const items = useMemo(
    () => portfolio.filter((p) => p.category === active && p.page === currentPage),
    [active, currentPage]
  );

  const changeCategory = (cat: PortfolioItem["category"]) => {
    setActive(cat);
  };

  const changePage = (dir: 1 | -1) => {
    setPageByCategory((prev) => {
      const next = prev[active] + dir;
      if (next < 1 || next > 2) return prev;
      return { ...prev, [active]: next as 1 | 2 };
    });
  };

  return (
    <section id="portafolio" className="relative py-28">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-14 max-w-2xl text-center"
        >
          <h2 className="section-heading">Trabajo seleccionado</h2>
          <p className="mt-4 text-mist">
            18 proyectos entregados en los últimos 24 meses. Esta es una
            muestra representativa por disciplina.
          </p>
        </motion.div>

        <div className="mb-10 flex flex-wrap justify-center gap-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => changeCategory(tab.id)}
              className={`rounded-full px-5 py-2.5 text-sm font-semibold transition ${
                active === tab.id
                  ? "bg-gradient-to-r from-neo-cyan to-electric-blue text-obsidian"
                  : "text-mist hover:text-white"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div>
          <AnimatePresence mode="wait">
            <motion.div
              key={`${active}-${currentPage}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35 }}
              className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3"
            >
              {items.map((item) => (
                <GlassCard
                  key={item.id}
                  onClick={() => setOpenItem(item)}
                  className="group flex flex-col overflow-hidden p-0"
                >
                  <div className="relative h-52 w-full overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0c0a17]/80 via-transparent to-transparent" />
                    <span className="absolute bottom-3 left-4 text-xs font-semibold uppercase tracking-wide text-white/80">
                      {item.client}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="font-display text-lg text-white">{item.title}</h3>
                    <p className="mt-2 flex-1 text-sm text-mist">{item.stack}</p>
                    <p className="mt-3 text-sm font-semibold text-neo-cyan">
                      {item.result}
                    </p>
                  </div>
                </GlassCard>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-10 flex items-center justify-center gap-4">
          <button
            onClick={() => changePage(-1)}
            disabled={currentPage === 1}
            aria-label="Página anterior"
            className="flex h-11 w-11 items-center justify-center rounded-full bg-white/5 text-white transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-30"
          >
            <ChevronLeft size={20} />
          </button>
          <span className="text-sm text-mist">Página {currentPage} de 2</span>
          <button
            onClick={() => changePage(1)}
            disabled={currentPage === 2}
            aria-label="Página siguiente"
            className="flex h-11 w-11 items-center justify-center rounded-full bg-white/5 text-white transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-30"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>

      <Modal open={!!openItem} onClose={() => setOpenItem(null)}>
        {openItem && (
          <div>
            <div className="relative mb-5 h-48 w-full overflow-hidden rounded-2xl">
              <Image src={openItem.image} alt={openItem.title} fill className="object-cover" />
            </div>
            <span className="text-xs font-semibold uppercase tracking-wide text-neo-cyan">
              {openItem.client}
            </span>
            <h3 className="mt-1 font-display text-2xl text-white">{openItem.title}</h3>
            <p className="mt-4 text-sm leading-relaxed text-mist">{openItem.summary}</p>
            <p className="mt-4 text-sm font-semibold text-white">{openItem.result}</p>
            <p className="mt-2 text-sm text-mist">{openItem.stack}</p>
          </div>
        )}
      </Modal>
    </section>
  );
}
