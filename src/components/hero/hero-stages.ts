export type HeroStage = {
  id: string;
  kind: "intro" | "step";
  kick?: string;
  title: string;
  em?: string;
  body: string;
  /** Kaydirma ilerlemesi araligi (0-1). Gercek klipler gelince videoya gore yeniden ayarlanir. */
  from: number;
  to: number;
  rail?: string;
  cta?: boolean;
};

export const PHONE_HREF = "tel:+905326776152";
export const PHONE_DISPLAY = "+90 (532) 677 61 52";
export const WHATSAPP_URL =
  "https://wa.me/905326776152?text=" +
  encodeURIComponent("Merhaba, banyo ürünleri için fiyat almak istiyorum.");

export const HERO_STAGES: HeroStage[] = [
  {
    id: "intro",
    kind: "intro",
    title: "Ham odadan hayalinizdeki banyoya.",
    body: "Duvar ve zemin karosundan armatüre, **banyonuzun tüm malzemesi** tek yerde.",
    from: 0,
    to: 0.07,
  },
  {
    id: "duvar",
    kind: "step",
    kick: "Duvar",
    title: "Duvarda kesintisiz",
    em: "mermer dokusu.",
    body: "**Büyük ebat**, ince derzli mermer görünümlü porselen plakalar ve kırmızı damarlı vurgu yüzeyi.",
    from: 0.09,
    to: 0.18,
    rail: "Duvar",
  },
  {
    id: "dus",
    kind: "step",
    kick: "Işık ve duş",
    title: "Cam kabin,",
    em: "ışıklı niş.",
    body: "**Duşakabin**, yağmur başlığı, **robot duş takımı** ve gizli ışık.",
    from: 0.2,
    to: 0.28,
    rail: "Duş",
  },
  {
    id: "dolap",
    kind: "step",
    kick: "Dolap ve ayna",
    title: "Taş lavabo,",
    em: "ışıklı ayna.",
    body: "**Banyo dolabı**, lavabo, armatür ve musluk seçenekleri.",
    from: 0.3,
    to: 0.38,
    rail: "Dolap",
  },
  {
    id: "kuvet",
    kind: "step",
    kick: "Küvet",
    title: "Küvet, klozet,",
    em: "son dokunuşlar.",
    body: "**Serbest duran küvet**, asma klozet ve banyo aksesuarları.",
    from: 0.4,
    to: 0.52,
    rail: "Küvet",
  },
  {
    id: "hazir",
    kind: "step",
    kick: "Hazır",
    title: "Banyonuz hazır.",
    em: "Fiyatı sorun.",
    body: "Metrajınıza ve seçtiğiniz ürünlere göre **fiyat teklifi** alın.",
    from: 0.68,
    to: 1,
    rail: "Hazır",
    cta: true,
  },
];

export const HERO_RAIL = HERO_STAGES.filter((s) => s.rail).map((s) => ({
  label: s.rail as string,
  from: s.from,
}));
