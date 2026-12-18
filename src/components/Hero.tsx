"use client";

import { motion, useReducedMotion } from "motion/react";
import { copy } from "@/content/pt";
import { Rings } from "./Rings";
import { OpenLeadButton } from "./OpenLeadButton";
import Link from "next/link";
import { images } from "@/content/images";
import { Photo } from "./Photo";

export function Hero() {
  const t = copy.home.hero;
  const reduce = useReducedMotion();
  const words = t.h1.split(" ");
  return (
    <section className="relative flex min-h-[100svh] items-center overflow-hidden">
      {images.hero ? (
        <Photo
          src={images.hero}
          alt=""
          fade="bottom"
          priority
          sizes="100vw"
          className="absolute inset-0"
        />
      ) : null}
      <Rings className="pointer-events-none absolute -right-[18%] top-1/2 h-[120vmin] w-[120vmin] -translate-y-1/2 md:-right-[6%]" />
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(70% 60% at 20% 55%, rgba(42,29,21,0.15), rgba(42,29,21,0.8) 100%)",
        }}
      />
      <div className="container-x relative z-10 pb-24 pt-32">
        <h1 className="max-w-[14ch] text-[clamp(3.4rem,10vw,8.5rem)]">
          {words.map((word, i) => (
            <span key={i} className="inline-block overflow-hidden pb-[0.12em] align-bottom">
              <motion.span
                className="inline-block"
                initial={reduce ? false : { y: "110%" }}
                animate={{ y: 0 }}
                transition={{ duration: 1.1, delay: 0.25 + i * 0.14, ease: [0.22, 1, 0.36, 1] }}
              >
                {word}
                {i < words.length - 1 ? "\u00A0" : ""}
              </motion.span>
            </span>
          ))}
        </h1>
        <motion.p
          className="mt-8 max-w-[34ch] text-lg text-sand-soft md:text-xl"
          initial={reduce ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          {t.support}
        </motion.p>
        <motion.div
          className="mt-10 flex flex-col gap-4 sm:flex-row"
          initial={reduce ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.1, ease: [0.22, 1, 0.36, 1] }}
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
