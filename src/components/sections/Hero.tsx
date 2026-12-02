"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { Download, Github, Linkedin, MapPin } from "lucide-react";
import { profile, socialLinks } from "@/data/profile";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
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
                .map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={link.label}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-foreground-muted transition-all hover:border-accent hover:text-accent"
                  >
                    {link.icon === "github" ? (
                      <Github className="h-4 w-4" />
                    ) : (
                      <Linkedin className="h-4 w-4" />
                    )}
                  </a>
                ))}
            </motion.div>
          </div>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="relative order-1 mx-auto w-full max-w-[320px] sm:max-w-[360px] lg:order-2 lg:ms-auto lg:max-w-[380px]"
          >
            <div className="pointer-events-none absolute -inset-8 rounded-full bg-accent/20 blur-3xl" />

            <div className="relative overflow-hidden rounded-[2rem] border border-accent/30 bg-[#141814] shadow-glow">
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(182,255,92,0.16),transparent_55%)]" />
              <div className="relative aspect-[4/5]">
                <Image
                  src={profile.photo}
                  alt={profile.name}
                  fill
                  priority
                  className="object-cover object-[center_12%] transition duration-700 hover:scale-[1.03]"
                  sizes="(max-width: 768px) 320px, 380px"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-[#141814] to-transparent" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
