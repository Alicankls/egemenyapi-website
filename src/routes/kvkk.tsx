import { createFileRoute } from "@tanstack/react-router";
import { KvkkPage } from "@/components/kvkk/KvkkPage";

export const Route = createFileRoute("/kvkk")({
  head: () => ({
    meta: [
      { title: "KVKK Aydınlatma Metni | Egemen Yapı" },
      {
        name: "description",
        content: "Egemen Yapı kişisel verilerin korunması (KVKK) aydınlatma metni: hangi veriler, neden ve nasıl işlenir, haklarınız nelerdir.",
      },
    ],
  }),
  component: KvkkPage,
});
