"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

type DeviceMockupProps = {
  src: string;
  alt: string;
  accent?: string;
  className?: string;
  priority?: boolean;
  offset?: "up" | "down" | "none";
};

export function DeviceMockup({
  src,
  alt,
  accent = "#B6FF5C",
  className,
  priority,
  offset = "none",
}: DeviceMockupProps) {
  return (
    <motion.div
      className={cn(
        "relative mx-auto w-[200px] sm:w-[220px] md:w-[240px]",
        offset === "up" && "md:-translate-y-6",
        offset === "down" && "md:translate-y-6",
        className,
      )}
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 260, damping: 22 }}
    >
      <div
        className="absolute -inset-4 rounded-[2.5rem] opacity-30 blur-2xl"
        style={{ background: accent }}
      />
      <div className="relative overflow-hidden rounded-[2rem] border border-white/15 bg-[#111] p-2 shadow-2xl">
        <div className="absolute left-1/2 top-2 z-10 h-4 w-20 -translate-x-1/2 rounded-full bg-black/80" />
        <div className="relative aspect-[9/19] overflow-hidden rounded-[1.5rem] bg-[#0c0c0c]">
          <Image
            src={src}
            alt={alt}
            fill
            priority={priority}
            unoptimized={src.endsWith(".svg")}
            className="object-cover"
            sizes="240px"
          />
        </div>
      </div>
    </motion.div>
  );
}
