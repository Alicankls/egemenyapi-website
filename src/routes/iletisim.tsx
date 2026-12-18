import { createFileRoute } from "@tanstack/react-router";
import { IletisimPage } from "@/components/iletisim/IletisimPage";

export const Route = createFileRoute("/iletisim")({
  head: () => ({
    meta: [
      { title: "İletişim | Egemen Yapı" },
      {
        name: "description",
        content:
          "Egemen Yapı iletişim: Yeniçiftlik, Marmaraereğlisi, Tekirdağ. Seramik, granit ve banyo ürünleri için telefon, WhatsApp veya form ile bize ulaşın.",
      },
    ],
  }),
  component: IletisimPage,
});
