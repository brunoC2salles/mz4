"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { copy } from "@/content/pt";
import { details } from "@/content/images";
import { Rings } from "./Rings";
import { DetailImage } from "./Photo";
import { OpenLeadButton } from "./OpenLeadButton";

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const t = copy.home.hero;
  const reduce = useReducedMotion();
  const from = (y: number) => (reduce ? false : { opacity: 0, y });
  return (
    <section className="relative flex min-h-[100svh] items-end overflow-hidden md:items-center">
      <DetailImage
        src={details.tabua.src}
        alt={details.tabua.alt}
        fade="left"
        priority
        sizes="(min-width: 768px) 60vw, 100vw"
        className="absolute inset-y-0 right-0 w-full opacity-70 md:w-[60vw] md:opacity-90"
      />
      <div
        aria-hidden
        className="absolute inset-0 md:hidden"
        style={{ background: "linear-gradient(to top, #1c130d 30%, rgba(28,19,13,0.55) 70%, rgba(28,19,13,0.2))" }}
      />
      <Rings className="pointer-events-none absolute -left-[30%] top-1/2 h-[120vmin] w-[120vmin] -translate-y-1/2 opacity-50" />
      <div className="container-x relative z-10 pb-24 pt-40 md:pb-0 md:pt-0">
        <motion.h1
          className="max-w-[12ch] text-[clamp(1.9rem,4.6vw,4.2rem)]"
          initial={from(24)}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.2, ease }}
        >
          {t.h1}
        </motion.h1>
        <motion.p
          className="mt-8 max-w-[36ch] text-lg text-sand-soft"
          initial={from(16)}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.55, ease }}
        >
          {t.support}
        </motion.p>
        <motion.div
          className="mt-10 flex flex-col gap-4 sm:flex-row"
          initial={from(16)}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.75, ease }}
        >
          <Link href="/pecas" className="btn btn-primary">
            {copy.buttons.seePieces}
          </Link>
          <OpenLeadButton className="btn btn-ghost">{copy.buttons.specialist}</OpenLeadButton>
        </motion.div>
      </div>
      <div aria-hidden className="absolute bottom-8 left-1/2 hidden h-14 w-px -translate-x-1/2 overflow-hidden md:block">
        <span className="scroll-line block h-full w-px bg-sand/60" />
      </div>
    </section>
  );
}
