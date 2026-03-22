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

import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import { brand } from "@/config/brand";
import Head from "next/head";

export default function Home() {
  return (
    <main className="min-h-screen max-h-screen h-screen">
      <Head>
        <title>{brand.branding.name} - {brand.branding.description}</title>
      </Head>
      <div className="w-[150px] h-[150px] bg-white rounded-full absolute -bottom-12 -right-12 blur-[210px] opacity-75 -z-1 pointer-events-none"/>
      <div
        className="pointer-events-none absolute left-1/2 top-[4px] z-0 w-full bg-contain max-md:bg-contain h-[1100px] max-md:h-full -translate-x-1/2"
        style={{
          backgroundImage: "url(/kafelki.svg)",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          opacity: 0.08,
          WebkitMask: "linear-gradient(#000 82%, #0000 100%)",
          mask: "linear-gradient(#000 82%, #0000 100%)",
        }}
      />
      <Navbar/>
      <Hero/>
      <Footer/>
    </main>
  );
}
