"use client";

import { motion } from "framer-motion";
import { ProjectPlaceholderScreen } from "@/components/projects/ProjectPlaceholderScreen";
import { cn } from "@/lib/utils";

type MockPhoneProps = {
  name: string;
  category: string;
  accent: string;
  variant?: "home" | "scan" | "control" | "audio" | "map" | "chart";
  label?: string;
  className?: string;
  offset?: "up" | "down" | "none";
};

export function MockPhone({
  name,
  category,
  accent,
  variant = "home",
  label,
  className,
  offset = "none",
}: MockPhoneProps) {
  return (
    <motion.div
      className={cn(
        "relative mx-auto w-[190px] sm:w-[210px] md:w-[230px]",
        offset === "up" && "md:-translate-y-6",
        offset === "down" && "md:translate-y-8",
        className,
      )}
      whileHover={{ y: -8 }}
      transition={{ type: "spring", stiffness: 260, damping: 20 }}
    >
      <div
        className="absolute -inset-5 rounded-[2.75rem] opacity-25 blur-2xl"
        style={{ background: accent }}
      />
      <div className="relative overflow-hidden rounded-[2rem] border border-white/15 bg-[#0b0b0b] p-2 shadow-2xl">
        <div className="absolute left-1/2 top-2.5 z-10 h-4 w-20 -translate-x-1/2 rounded-full bg-black" />
        <div className="overflow-hidden rounded-[1.55rem]">
          <ProjectPlaceholderScreen
            name={name}
            category={category}
            accent={accent}
            variant={variant}
            label={label}
          />
        </div>
      </div>
    </motion.div>
  );
}
