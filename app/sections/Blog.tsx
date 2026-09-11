"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import GlassCard from "@/components/GlassCard";
import { blogPosts } from "@/lib/data";

export default function Blog() {
  return (
    <section id="blog" className="relative py-28">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-14 max-w-2xl text-center"
        >
          <h2 className="section-heading">Perspectivas recientes</h2>
          <p className="mt-4 text-mist">
            Ideas sobre producto, rendimiento y diseño, sin relleno.
          </p>
        </motion.div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {blogPosts.map((post) => (
            <GlassCard key={post.id} className="flex flex-col overflow-hidden p-0">
              <div className="relative h-36 w-full overflow-hidden">
                <Image src={post.image} alt={post.title} fill className="object-cover" />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <span className="text-xs font-semibold text-neo-cyan">{post.date}</span>
                <h3 className="mt-2 font-display text-base leading-snug text-white">
                  {post.title}
                </h3>
                <p className="mt-2 flex-1 text-sm text-mist">{post.summary}</p>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
