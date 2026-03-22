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
import { Html, Head, Main, NextScript } from "next/document";

export default function Document() {
  return (
    <Html lang="en" className="dark scroll-smooth">
      <Head>
        <meta name="description" content={brand.branding.description} />
        <meta property="og:title" content={brand.branding.og.ogTitle} />
        <meta property="og:description" content={brand.branding.og.ogDescription} />
        <meta property="og:image" content={brand.branding.og.ogImage} />
        <meta property="og:theme-color" content={brand.branding.og.ogThemeColor} />
        <meta property="og:type" content="website" />
        <meta name="favicon" content={brand.branding.logoPath} />
      </Head>
      <body className="antialiased">
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
