import { renderToString } from "react-dom/server";
import { describe, expect, it } from "vitest";
import {
  RouterProvider,
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import { SiteHeader } from "@/components/hero/SiteHeader";
import { AboutPage } from "@/components/about/AboutPage";
import { ReferanslarPage } from "@/components/referanslar/ReferanslarPage";
import { IletisimPage } from "@/components/iletisim/IletisimPage";

async function html(Component: () => React.ReactElement, path = "/") {
  const root = createRootRoute();
  const paths = ["/", "/hakkimizda", "/referanslar", "/iletisim", "/kvkk"];
  const routes = paths.map((p) => createRoute({ getParentRoute: () => root, path: p, component: Component }));
  const router = createRouter({
    routeTree: root.addChildren(routes),
    history: createMemoryHistory({ initialEntries: [path] }),
  });
  await router.load();
  return renderToString(<RouterProvider router={router} />);
}

describe("SiteHeader", () => {
  it("menu dugmesi var ve kapali baslar", async () => {
    const out = await html(() => <SiteHeader />);
    expect(out).toContain('class="hero-burger"');
    expect(out).toContain('aria-expanded="false"');
    expect(out).toContain('aria-controls="site-menu"');
    expect(out).toContain('id="site-menu"');
  });
  it("tum menu baglantilari var", async () => {
    const out = await html(() => <SiteHeader />);
    for (const href of ["/hakkimizda", "/referanslar", "/iletisim"]) expect(out).toContain(`href="${href}"`);
    expect(out).toContain("Fiyat sor");
  });
});

describe("sayfalar", () => {
  it("Hakkimizda: tek h1 ve main", async () => {
    const out = await html(() => <AboutPage />, "/hakkimizda");
    expect((out.match(/<h1/g) ?? []).length).toBe(1);
    expect(out).toContain("<main");
  });
  it("Referanslar: tek h1, main, markalar", async () => {
    const out = await html(() => <ReferanslarPage />, "/referanslar");
    expect((out.match(/<h1/g) ?? []).length).toBe(1);
    expect(out).toContain("<main");
    expect(out).toContain("Newarc");
    expect(out).toContain("Termal Seramik");
  });
  it("Iletisim: tek h1, main, form etiketleri", async () => {
    const out = await html(() => <IletisimPage />, "/iletisim");
    expect((out.match(/<h1/g) ?? []).length).toBe(1);
    expect(out).toContain("<main");
    // her alanin bagli bir etiketi var
    for (const id of ["ic-name", "ic-phone", "ic-subject", "ic-msg"]) {
      expect(out, id).toContain(`for="${id}"`);
    }
    expect(out).toContain("Adınız soyadınız");
    expect(out).toContain("Telefon numaranız");
  });
});

import { KvkkPage } from "@/components/kvkk/KvkkPage";

describe("KVKK", () => {
  it("sayfa: tek h1, main, veri sorumlusu bilgileri, 8 baslik", async () => {
    const out = await html(() => <KvkkPage />, "/kvkk");
    expect((out.match(/<h1/g) ?? []).length).toBe(1);
    expect(out).toContain("<main");
    expect(out).toContain("25220040780");
    expect(out).toContain("muhasebe@egemenyapi.com");
    expect((out.match(/<h2/g) ?? []).length).toBe(8);
  });
  it("footer ve iletisim formu KVKK sayfasina baglanir", async () => {
    expect(await html(() => <IletisimPage />, "/iletisim")).toContain('href="/kvkk"');
  });
});
