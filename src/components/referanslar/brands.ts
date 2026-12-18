export type Brand = {
  name: string;
  /** logo yolu; yoksa isim yazi karti olarak gosterilir */
  logo?: string;
  note: string;
  /** logoyu gorsel olarak buyutur (kart kutusunu degistirmez) */
  scale?: number;
};

/** Termal Seramik en basta; siralama musteri istegine gore. */
export const BRANDS: Brand[] = [
  { name: "Termal Seramik", logo: "/referanslar/markalar/termal.png", note: "Seramik" },
  { name: "Bien", logo: "/referanslar/markalar/bien.png", note: "Banyo ürünleri", scale: 1 },
  { name: "Rino", logo: "/referanslar/markalar/rino.png", note: "Seramik ve porselen", scale: 1.45 },
  { name: "Qua Granite", logo: "/referanslar/markalar/qua.png", note: "Granit" },
  { name: "Ege Seramik", logo: "/referanslar/markalar/ege-seramik.png", note: "Seramik" },
  { name: "Kalekim", logo: "/referanslar/markalar/kalekim.png", note: "Yapı kimyasalları" },
  { name: "Graniser", logo: "/referanslar/markalar/graniser.png", note: "Granit" },
  { name: "Turkuaz Seramik", logo: "/referanslar/markalar/turkuaz.svg", note: "Vitrifiye" },
  { name: "Weber", logo: "/referanslar/markalar/weber.webp", note: "Yapı kimyasalları" },
  { name: "Ege Vitrifiye", logo: "/referanslar/markalar/ege-vitrifiye.svg", note: "Vitrifiye" },
  { name: "Vitra", logo: "/referanslar/markalar/vitra.png", note: "Banyo ürünleri", scale: 1.1 },
  { name: "İzmir Seramik", logo: "/referanslar/markalar/izmir-seramik.png", note: "Seramik" },
  { name: "Yurtbay", logo: "/referanslar/markalar/yurtbay.png", note: "Seramik" },
  { name: "Seramiksan", logo: "/referanslar/markalar/seramiksan.png", note: "Seramik" },
  { name: "Duratiles", logo: "/referanslar/markalar/duratiles.svg", note: "Seramik" },
  { name: "Uşak Seramik", logo: "/referanslar/markalar/usak.png", note: "Seramik" },
  { name: "Newarc", logo: "/referanslar/markalar/newarc.png", note: "Banyo ürünleri" },
  { name: "Roca", logo: "/referanslar/markalar/roka.png", note: "Banyo ürünleri" },
  { name: "Tema", logo: "/referanslar/markalar/tema.png", note: "Banyo ürünleri" },
];
