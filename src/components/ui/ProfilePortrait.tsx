"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { profile } from "@/data/profile";
import { useI18n } from "@/i18n/provider";
import { cn } from "@/lib/utils";

type ProfilePortraitProps = {
  className?: string;
};

export function ProfilePortrait({ className }: ProfilePortraitProps) {
  const prefersReducedMotion = useReducedMotion();
  const { dictionary } = useI18n();

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 28, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "relative mx-auto w-full max-w-[320px] sm:max-w-[360px]",
        className,
      )}
    >
      {/* Soft ambient glow */}
      <div className="pointer-events-none absolute left-1/2 top-[18%] h-64 w-64 -translate-x-1/2 rounded-full bg-accent/25 blur-3xl" />
      <div className="pointer-events-none absolute bottom-16 left-1/2 h-28 w-52 -translate-x-1/2 rounded-[50%] bg-accent/20 blur-2xl" />

      {/* Decorative orbit ring */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-[-8%] rounded-full border border-accent/20"
        animate={prefersReducedMotion ? undefined : { rotate: 360 }}
        transition={
          prefersReducedMotion
            ? undefined
            : { duration: 28, repeat: Infinity, ease: "linear" }
        }
      >
        <span className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 rounded-full bg-accent shadow-glow-sm" />
        <span className="absolute bottom-[18%] right-[8%] h-1.5 w-1.5 rounded-full bg-accent/70" />
      </motion.div>

      {/* Inner dashed ring */}
      <div className="pointer-events-none absolute inset-[2%] rounded-full border border-dashed border-white/10" />

      {/* Portrait — intrinsic sizing so Next/Image never collapses to height 0 */}
      <motion.div
        className="relative z-[1] w-full"
        animate={prefersReducedMotion ? undefined : { y: [0, -10, 0] }}
        transition={
          prefersReducedMotion
            ? undefined
            : { duration: 5.5, repeat: Infinity, ease: "easeInOut" }
        }
      >
        <div className="relative mx-auto w-full overflow-hidden rounded-[1.75rem]">
          <Image
            src={profile.photo}
            alt={profile.name}
            width={720}
            height={960}
            priority
            className="relative z-[1] h-auto w-full object-contain object-bottom drop-shadow-[0_30px_60px_rgba(182,255,92,0.18)]"
            sizes="(max-width: 640px) 320px, 360px"
          />
          {/* Soft vignette / blend into page */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-28 bg-gradient-to-t from-background via-background/75 to-transparent" />
          <div className="pointer-events-none absolute inset-x-0 top-0 z-[2] h-16 bg-gradient-to-b from-background/40 to-transparent" />
        </div>
      </motion.div>

      {/* Accent badge under portrait */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
        animate={
          prefersReducedMotion
            ? { opacity: 1, y: 0 }
            : { opacity: 1, y: [0, -4, 0] }
        }
        transition={
          prefersReducedMotion
            ? { delay: 0.55, duration: 0.5 }
            : {
                opacity: { delay: 0.55, duration: 0.5 },
                y: {
                  delay: 1.2,
                  duration: 3.8,
                  repeat: Infinity,
                  ease: "easeInOut",
                },
              }
        }
        className="absolute bottom-3 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded-full border border-accent/30 bg-background/80 px-4 py-1.5 text-xs font-medium text-accent shadow-glow-sm backdrop-blur-md"
      >
        {dictionary.hero.title}
      </motion.div>
    </motion.div>
  );
}
