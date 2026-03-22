export const brand = {
  branding: {
    name: "dekriss", // nazwa twojej strony
    logoPath: "/dekriss.png", // sciezka do logo, link lub plik. wrzucaj zawsze do folderu public, nie wpisuj "public" w sciezce.
    description: "Testowy opis strony.", // opis twojej strony, moze byc krotki, moze byc dlugi, zalezy od ciebie
    og: {
      ogTitle: "dekriss - Testowy opis strony.", // og:title
      ogDescription: "Testowy opis strony.", // og:description
      ogImage: "/dekriss.png", // og:image, sciezka do obrazka, link lub plik. wrzucaj zawsze do folderu public, nie wpisuj "public" w sciezce.
      ogThemeColor: "#000000", // og:theme-color, kolor w formacie hex, rgb lub rgba
    },
  },
  links: {
    discord: {
      enabled: true, // czy pokazac link do discorda
      href: "https://discord.gg/elixireshop", // link do discorda
    },
    twitter: {
      enabled: true, // czy pokazac link do X
      href: "https://x.com/X", // link do X
    },
    github: {
      enabled: true, // czy pokazac link do githuba
      href: "https://github.com/X", // link do githuba
    },
  },
};
