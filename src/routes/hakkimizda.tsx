import { createFileRoute } from "@tanstack/react-router";
import { AboutPage } from "@/components/about/AboutPage";

export const Route = createFileRoute("/hakkimizda")({
  head: () => ({
    meta: [
      { title: "Hakkımızda | Egemen Yapı" },
      {
        name: "description",
        content:
          "Egemen Yapı, 15 yılı aşkın süredir Marmaraereğlisi'nde seramik, granit ve porselen ürünlerini toptan ve perakende sunar. Vizyonumuz ve misyonumuz.",
      },
    ],
  }),
  component: AboutPage,
});
