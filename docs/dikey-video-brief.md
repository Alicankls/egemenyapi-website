# Telefon icin dikey (9:16) hero videosu

Sorun: 16:9 video telefonda tam ekran yapilinca iki yani kesiliyor. Cozum: ayni "oda kuruluyor" hikayesini dikey kadrajda ayri uretmek.

## Karar: kadraj
Dikey kadraja odanin tamami sigmaz. Tek bir dikey kompozisyon sec (oneri): ORTA + SAG.
Arka duvarda yuzer ceviz lavabo + 2 isikli ayna (ust yarim), onunde bagimsiz kuvet ve zeminde pars yuruyus alani (alt yarim). Sol dus bolgesi kadraj disinda kalir; istenirse ayri bir dikey kompozisyon olur.

## Adim 1 - 8 dikey kare (K1-K8)
`taslak/banyo-kareleri/` kareleri ayni oda, ayni isik, ayni perspektifle 9:16 (720x1280) yeniden uretilir.
- Her kare onceki kareyle birebir ayni kadraj olmali (sabit kamera sarti).
- K1 ham beton, K2 kirmizi yalitim, K3 duvar, K4 zemin, K5 dus/cam (dikey kadrajda yalnizca duvar mermeri/ni, cam kisimsiz olabilir), K6 dolap+lavabo+ayna+kuvet, K7 isik+aksesuar, K8 pars.
- Gorsel arac istemi (her kare icin): "Same bathroom as the reference, recomposed as a vertical 9:16 portrait frame, locked-off tripod view looking at the back wall with the floating walnut vanity and two mirrors in the upper half and the freestanding bathtub with dark floor in the lower half. Keep materials, lighting and colours identical. Stage: <K'ye ozgu durum>."

## Adim 2 - 7 klip (Kling, Frames modu)
`taslak/banyo-video-senaryosu.md` icindeki istemler aynen kullanilir. Tek fark: oran 9:16, 720p, 5 sn.
Ek cumle (her istemin sonuna): `Vertical 9:16 portrait framing.`
Negatif istem ve "bitis karesi baslangic karesi" kurali ayni.

## Adim 3 - bana ver
Klipleri `taslak/kling-klipler-dikey/v1..v7.mp4` olarak koy. Ben birlestirir, hizlandirir, kodlar:
`node scripts/build-hero-video.mjs --src-mobile taslak/kling-klipler-dikey/ana-video-dikey.mp4`
Cikti: `public/hero/hero-mobile.mp4` (540x960), `poster-mobile.jpg`, `final-mobile.jpg`.
Sonra telefonda poster ve son kare de dikey olanla degisir.
