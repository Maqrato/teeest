/**
 * Copyright (c) 2026 dekriss1337/dekriss_
 *
 * This software is provided for personal and commercial use AS IS,
 * with the following conditions:
 *
 * You are allowed to use this code in your own projects and run it on your servers.
 * You are NOT allowed to modify, alter, or create derivative works based on this code.
 * You are NOT allowed to remove this copyright notice or claim this code as your own.
 * Redistribution of modified versions is strictly forbidden.
 *
 * The software is provided "AS IS", without warranty of any kind. The author
 * is not responsible for any damage, loss, or issues caused by the use of this software.
 */

import React from "react";
import { ShimmerButton } from "./ui/shimmer-button";
import Link from "next/link";
import { hero } from "@/config/hero";
import { motion } from "motion/react";

const Hero = () => {
  return (
    <section
      id="hero"
      className="h-[85%] max-md:px-5 flex flex-col gap-5 items-center justify-center text-center"
    >
      <div className="relative">
        <div className="w-full h-14 absolute bg-white blur-[50px] opacity-5 pointer-events-none" />
        <motion.h1 initial={{ opacity: 0, y: 30, filter: "blur(10px)"}} animate={{ opacity: 1, y: 0, filter: "blur(0px)"}} transition={{ duration: 0.7, delay: 0.5 }} className="text-4xl sm:text-5xl md:text-5xl font-bold leading-[1.08] tracking-[-2px] text-neutral-100">
          {hero.title}
        </motion.h1>
      </div>
      <motion.p initial={{ opacity: 0, y: 30, filter: "blur(10px)"}} animate={{ opacity: 1, y: 0, filter: "blur(0px)"}} transition={{ duration: 0.7, delay: 0.7 }} className="max-w-1/4 max-md:max-w-3/4 text-neutral-400">{hero.description}</motion.p>
      <div className="flex gap-5 flex-row items-center justify-center">
        <motion.a initial={{ opacity: 0, y: 30, filter: "blur(10px)"}} animate={{ opacity: 1, y: 0, filter: "blur(0px)"}} transition={{ duration: 0.7, delay: 0.8 }} href={hero.cta.href}>
          <ShimmerButton className="shadow-2xl">
            <span className="whitespace-pre-wrap text-center text-sm font-medium leading-none tracking-tight text-white dark:from-white dark:to-slate-900/10 lg:text-base">
              {hero.cta.text}
            </span>
          </ShimmerButton>
        </motion.a>
        <motion.a
        initial={{ opacity: 0, y: 30, filter: "blur(10px)"}} animate={{ opacity: 1, y: 0, filter: "blur(0px)"}} transition={{ duration: 0.7, delay: 0.9 }}
          href={hero.secondaryCta.href}
          className="hover:underline underline-offset-2 text-neutral-200 hover:text-neutral-400 duration-150 ease-in-out"
        >
          {hero.secondaryCta.text}
        </motion.a>
      </div>
    </section>
  );
};

export default Hero;
