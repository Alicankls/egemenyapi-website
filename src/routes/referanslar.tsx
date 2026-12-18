import { createFileRoute } from "@tanstack/react-router";
import { ReferanslarPage } from "@/components/referanslar/ReferanslarPage";

export const Route = createFileRoute("/referanslar")({
  head: () => ({
    meta: [
      { title: "Referanslarımız | Egemen Yapı" },
      {
        name: "description",
        content:
          "Egemen Yapı'nın iş ortakları: Termal Seramik, Ege Seramik, Kalekim, Vitra, Weber ve daha fazlası. Seramik, granit, vitrifiye ve yapı kimyasalları markaları.",
      },
    ],
  }),
  component: ReferanslarPage,
});
