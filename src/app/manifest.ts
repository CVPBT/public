import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "CapCapacity",
    short_name: "CapCapacity",
    description:
      "Plataforma B2B que liga empresas com capacidade industrial disponível a empresas que precisam de produzir, armazenar ou operar.",
    start_url: "/pt",
    display: "standalone",
    background_color: "#0c1d33",
    theme_color: "#0c1d33",
    icons: [
      {
        src: "/icon.png",
        sizes: "192x192",
        type: "image/png",
      },
    ],
  };
}
