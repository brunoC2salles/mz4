"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { copy } from "@/content/pt";
import { pieces } from "@/content/images";
import { Rings } from "./Rings";
import { PieceImage } from "./Photo";
import { OpenLeadButton } from "./OpenLeadButton";

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const t = copy.home.hero;
  const reduce = useReducedMotion();
  return (
    <section className="relative flex min-h-[100svh] items-center overflow-hidden">
      <Rings className="pointer-events-none absolute -right-[22%] top-1/2 h-[130vmin] w-[130vmin] -translate-y-1/2 opacity-60" />
      <div className="container-x relative z-10 grid items-center gap-10 pb-20 pt-32 md:grid-cols-12 md:gap-6">
        <div className="md:col-span-6">
          <motion.h1
            className="max-w-[12ch] text-[clamp(1.9rem,4.6vw,4.2rem)]"
            initial={reduce ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.2, ease }}
          >
            {t.h1}
          </motion.h1>
          <motion.p
            className="mt-8 max-w-[38ch] text-lg text-sand-soft"
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.55, ease }}
          >
            {t.support}
          </motion.p>
          <motion.div
            className="mt-10 flex flex-col gap-4 sm:flex-row"
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.75, ease }}
          >
            <Link href="/pecas" className="btn btn-primary">
              {copy.buttons.seePieces}
            </Link>
            <OpenLeadButton className="btn btn-ghost">{copy.buttons.specialist}</OpenLeadButton>
          </motion.div>
        </div>
        <motion.div
          className="md:col-span-6 md:-mr-[8vw]"
          initial={reduce ? false : { opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.6, delay: 0.35, ease }}
        >
          <PieceImage piece={pieces.poltrona} priority sizes="(min-width: 768px) 58vw, 100vw" />
        </motion.div>
      </div>
      <div aria-hidden className="absolute bottom-8 left-1/2 hidden h-14 w-px -translate-x-1/2 overflow-hidden md:block">
        <span className="scroll-line block h-full w-px bg-sand/60" />
      </div>
    </section>
  );
}
