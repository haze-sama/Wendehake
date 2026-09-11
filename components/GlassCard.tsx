"use client";

import { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import clsx from "clsx";

type GlassCardProps = {
  children: React.ReactNode;
  className?: string;
  glow?: "glow-blue" | "glow-cyan" | "glow-gold";
  onClick?: () => void;
};

const glowClass: Record<NonNullable<GlassCardProps["glow"]>, string> = {
  "glow-blue": "hover:shadow-glow-blue",
  "glow-cyan": "hover:shadow-glow-cyan",
  "glow-gold": "hover:shadow-glow-gold",
};

export default function GlassCard({
  children,
  className,
  glow = "glow-blue",
  onClick,
}: GlassCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [8, -8]), {
    stiffness: 200,
    damping: 20,
  });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-8, 8]), {
    stiffness: 200,
    damping: 20,
  });
  const glowX = useTransform(x, [-0.5, 0.5], ["0%", "100%"]);
  const glowY = useTransform(y, [-0.5, 0.5], ["0%", "100%"]);

  const [hovered, setHovered] = useState(false);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
    setHovered(false);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={(e) => {
        handleMove(e);
        setHovered(true);
      }}
      onMouseLeave={handleLeave}
      onClick={onClick}
      style={{ rotateX, rotateY, transformPerspective: 900 }}
      className={clsx(
        "glass-panel relative overflow-hidden transition-shadow duration-300",
        glowClass[glow],
        onClick && "cursor-pointer",
        className
      )}
    >
      <motion.div
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: hovered ? 1 : 0,
          background: useTransform(
            [glowX, glowY],
            ([gx, gy]) =>
              `radial-gradient(240px circle at ${gx} ${gy}, rgba(255,255,255,0.12), transparent 70%)`
          ),
        }}
      />
      {children}
    </motion.div>
  );
}
