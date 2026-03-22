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

import { brand } from "@/config/brand";
import React from "react";
import Image from "next/image";
import { Button } from "./ui/button";
import { ShimmerButton } from "./ui/shimmer-button";
import { navbar } from "@/config/navbar";
import { motion } from "motion/react";

const Navbar = () => {
  return (
    <motion.nav initial={{ top: -100, filter: "blur(30px)" }} animate={{ top: 0, filter: "blur(0px)" }} transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }} className="absolute top-0 w-full px-10 max-md:px-5 py-2 flex justify-between items-center flex-row">
      {navbar.navbarSettings.logo ? (
        <Image
          src={brand.branding.logoPath}
          alt={brand.branding.name + " logo"}
          className="w-12 h-12 object-contain grayscale opacity-85 hover:opacity-100 duration-300 ease-in-out"
          width={64}
          height={64}
        />
      ) : (
        <div className="relative">
          <div className="w-full h-5 absolute bg-white blur-[40px] opacity-25 pointer-events-none" />
          <span className="font-semibold text-base">{brand.branding.name}</span>
        </div>
      )}
      <ShimmerButton className="shadow-2xl">
        <span className="whitespace-pre-wrap text-center text-sm font-medium leading-none tracking-tight text-white dark:from-white dark:to-slate-900/10 lg:text-base">
          Get started
        </span>
      </ShimmerButton>
    </motion.nav>
  );
};

export default Navbar;
