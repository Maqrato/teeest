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
import Link from "next/link";
import { navbar } from "@/config/navbar";
import { motion } from "motion/react";

export const DiscordIcon = () => (
  <Link
    href={brand.links.discord.href}
    target="_blank"
    rel="noopener noreferrer"
    className="flex items-center group transition-colors duration-300"
  >
    <svg
      className="fill-neutral-200 group-hover:fill-white duration-300 ease-in-out"
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      viewBox="0 0 24 24"
    >
      <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515a.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0a12.64 12.64 0 0 0-.617-1.25a.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057a19.9 19.9 0 0 0 5.993 3.03a.078.078 0 0 0 .084-.028a14.09 14.09 0 0 0 1.226-1.994a.076.076 0 0 0-.041-.106a13.107 13.107 0 0 1-1.872-.892a.077.077 0 0 1-.008-.128a10.2 10.2 0 0 0 .372-.292a.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127a12.299 12.299 0 0 1-1.873.892a.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028a19.839 19.839 0 0 0 6.002-3.03a.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419c0-1.333.956-2.419 2.157-2.419c1.21 0 2.176 1.096 2.157 2.42c0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419c0-1.333.955-2.419 2.157-2.419c1.21 0 2.176 1.096 2.157 2.42c0 1.333-.946 2.418-2.157 2.418Z" />
    </svg>
  </Link>
);

export const TwitterIcon = () => (
  <Link
    href={brand.links.twitter.href}
    target="_blank"
    rel="noopener noreferrer"
    className="flex items-center group transition-colors duration-300"
  >
    <svg
      className="fill-neutral-200 group-hover:fill-white duration-300 ease-in-out"
      xmlns="http://www.w3.org/2000/svg"
      width="18"
      height="18"
      viewBox="0 0 24 24"
    >
      <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584l-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" />
    </svg>
  </Link>
);

export const GitHubIcon = () => (
  <Link
    href={brand.links.github.href}
    target="_blank"
    rel="noopener noreferrer"
    className="flex items-center group transition-colors duration-300"
  >
    <svg
      className="fill-neutral-200 group-hover:fill-white duration-300 ease-in-out"
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      viewBox="0 0 432 416"
    >
      <path d="M213.5 0q88.5 0 151 62.5T427 213q0 70-41 125.5T281 416q-14 2-14-11v-58q0-27-15-40q44-5 70.5-27t26.5-77q0-34-22-58q11-26-2-57q-18-5-58 22q-26-7-54-7t-53 7q-18-12-32.5-17.5T107 88h-6q-12 31-2 57q-22 24-22 58q0 55 27 77t70 27q-11 10-13 29q-42 18-62-18q-12-20-33-22q-2 0-4.5.5t-5 3.5t8.5 9q14 7 23 31q1 2 2 4.5t6.5 9.5t13 10.5T130 371t30-2v36q0 13-14 11q-64-22-105-77.5T0 213q0-88 62.5-150.5T213.5 0z" />
    </svg>
  </Link>
);

const Footer = () => {
  return (
    <motion.footer initial={{ bottom: -100, filter: "blur(30px)" }} animate={{ bottom: 4, filter: "blur(0px)" }} transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }} className="py-2 absolute bottom-2 px-10 max-md:px-5 w-full flex-row flex justify-between">
      <div className="relative">
        <div className="w-full h-5 absolute bg-white blur-[40px] opacity-25 pointer-events-none" />
        <span className="font-semibold text-base">{brand.branding.name}</span>
      </div>

      <div className="flex flex-row gap-4">
        {brand.links.discord && <DiscordIcon />}
        {brand.links.twitter && <TwitterIcon />}
        {brand.links.github && <GitHubIcon />}
        {/* {/* Nie usuwaj ikony poniżej: */}
        <Link
          href="https://dekriss.pl"
          target="_blank"
          rel="noopener noreferrer"
          className="pl-2 border-l border-l-neutral-400/15 flex items-center group transition-colors duration-300"
        >
          <Image
            src="https://dekriss.pl/logo.png"
            alt="dekriss logo"
            width={30}
            height={30}
            className="grayscale opacity-85 group-hover:opacity-100 duration-300 ease-in-out"
          />
        </Link>
      </div>
    </motion.footer>
  );
};

export default Footer;
