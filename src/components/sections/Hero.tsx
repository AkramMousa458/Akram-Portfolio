"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Download, Github, Linkedin, MapPin } from "lucide-react";
import { profile, socialLinks } from "@/data/profile";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { ProfilePortrait } from "@/components/ui/ProfilePortrait";
import { useI18n } from "@/i18n/provider";

export function Hero() {
  const prefersReducedMotion = useReducedMotion();
  const { dictionary } = useI18n();
  const t = dictionary.hero;

  return (
    <section
      id="about"
      className="relative overflow-hidden pb-16 pt-28 md:pb-24 md:pt-32"
    >
      <div className="pointer-events-none absolute inset-0 bg-radial-green opacity-80" />
      <div className="pointer-events-none absolute inset-0 bg-radial-soft" />

      {/* Soft drifting glow */}
      {!prefersReducedMotion ? (
        <motion.div
          aria-hidden
          className="pointer-events-none absolute -right-20 top-24 h-72 w-72 rounded-full bg-accent/10 blur-3xl"
          animate={{ x: [0, -30, 0], y: [0, 20, 0], opacity: [0.35, 0.55, 0.35] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
      ) : null}

      <div className="container-wide section-padding relative">
        <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
          <div className="order-2 max-w-xl lg:order-1">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-5 flex flex-wrap items-center gap-2.5"
            >
              <Badge>{t.title}</Badge>
              {profile.openToOpportunities ? (
                <Badge variant="soft">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent" />
                  {t.openToWork}
                </Badge>
              ) : null}
            </motion.div>

            <motion.h1
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.05 }}
              className="text-4xl font-semibold tracking-tight text-white sm:text-5xl md:text-6xl"
            >
              {t.hello}{" "}
              <span className="whitespace-nowrap">
                {profile.firstName}{" "}
                <span className="text-accent">{profile.lastName}</span>
              </span>
            </motion.h1>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.1 }}
              className="mt-4 text-lg text-foreground-muted sm:text-xl"
            >
              {t.subtitle}
            </motion.p>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.15 }}
              className="mt-5 max-w-lg text-base leading-relaxed text-foreground-subtle"
            >
              {t.description}
            </motion.p>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.2 }}
              className="mt-5 flex flex-wrap items-center gap-4 text-sm text-foreground-muted"
            >
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-accent" />
                {t.location}
              </span>
              <span className="h-1 w-1 rounded-full bg-foreground-subtle" />
              <span>{t.experience}</span>
            </motion.div>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.25 }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <Button href={profile.resumePath} download>
                <Download className="h-4 w-4" />
                {t.downloadCv}
              </Button>
              <Button href="#projects" variant="secondary">
                {t.viewProjects}
              </Button>
            </motion.div>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.3 }}
              className="mt-7 flex items-center gap-3"
            >
              {socialLinks
                .filter((link) => link.icon !== "email")
                .map((link, index) => (
                  <motion.a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={link.label}
                    whileHover={prefersReducedMotion ? undefined : { y: -3, scale: 1.06 }}
                    transition={{ type: "spring", stiffness: 400, damping: 18, delay: index * 0.02 }}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-foreground-muted transition-colors hover:border-accent hover:text-accent hover:shadow-glow-sm"
                  >
                    {link.icon === "github" ? (
                      <Github className="h-4 w-4" />
                    ) : (
                      <Linkedin className="h-4 w-4" />
                    )}
                  </motion.a>
                ))}
            </motion.div>
          </div>

          <div className="order-1 lg:order-2 lg:ms-auto">
            <ProfilePortrait />
          </div>
        </div>
      </div>
    </section>
  );
}
