"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Download, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { profile } from "@/data/profile";
import { LanguageSwitcher } from "@/components/layout/LanguageSwitcher";
import { Button } from "@/components/ui/Button";
import { useActiveSection } from "@/hooks/useActiveSection";
import { useI18n } from "@/i18n/provider";
import { cn } from "@/lib/utils";

export function Navbar() {
  const { locale, dictionary } = useI18n();
  const active = useActiveSection();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  const navItems = [
    { label: dictionary.nav.about, href: "#about" },
    { label: dictionary.nav.techStack, href: "#tech-stack" },
    { label: dictionary.nav.projects, href: "#projects" },
    { label: dictionary.nav.experience, href: "#experience" },
    { label: dictionary.nav.contact, href: "#contact" },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "border-b border-border bg-background/80 backdrop-blur-xl"
          : "bg-transparent",
      )}
    >
      <div className="container-wide section-padding flex h-16 items-center justify-between md:h-20">
        <Link
          href={`/${locale}`}
          className="font-mono text-sm font-semibold tracking-[0.18em] text-white transition-colors hover:text-accent"
        >
          AKRAM MOUSA
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => {
            const isActive = active === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                className={cn(
                  "relative px-3 py-2 text-sm transition-colors",
                  isActive ? "text-accent" : "text-foreground-muted hover:text-white",
                )}
              >
                {item.label}
                {isActive ? (
                  <motion.span
                    layoutId="nav-indicator"
                    className="absolute inset-x-3 -bottom-0.5 h-px bg-accent"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                ) : null}
              </a>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <LanguageSwitcher />
          <Button href={profile.resumePath} download variant="secondary" className="gap-2">
            <Download className="h-4 w-4" />
            {dictionary.nav.resume}
          </Button>
        </div>

        <button
          type="button"
          aria-label={open ? dictionary.nav.closeMenu : dictionary.nav.openMenu}
          className="rounded-lg border border-border p-2 text-accent lg:hidden"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="border-b border-border bg-background/95 backdrop-blur-xl lg:hidden"
          >
            <nav className="section-padding flex flex-col gap-1 py-4">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "rounded-xl px-4 py-3 text-base transition-colors",
                    active === item.href
                      ? "bg-accent-soft text-accent"
                      : "text-foreground-muted hover:bg-white/5 hover:text-white",
                  )}
                >
                  {item.label}
                </a>
              ))}
              <div className="mt-3 px-1">
                <LanguageSwitcher className="w-full justify-center" />
              </div>
              <Button
                href={profile.resumePath}
                download
                variant="primary"
                className="mt-3 w-full"
              >
                <Download className="h-4 w-4" />
                {dictionary.nav.resume}
              </Button>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
