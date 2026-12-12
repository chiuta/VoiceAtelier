# VoiceAtelier

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · **Romani čhib** · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verziya:** 2.2.3 · **Ultimo nevo-kerdipe:** 2026-11-22

**Statuso:** stabilo (2.1.0). O katalogo le glasurengo ulo ultimo drom ispelo ande repozitoriyo ando 2026-04-12 thaj naj palpale dikhlo pe i aktuali lista edge-tts. Audio-misalya vaś sa o glaso: ka ovel tel-čhivde.

**Offline:** disavrikanes. O interfejso, o katalogo thaj o Script studio (le glasurenca instalime pe ćiro aparato) kerena buti offline pala o egto dikhipe (service worker); o tabo „All languages“ trubul rjetako zumavipe ko relay thaj si phandlo-j dži kaj te del tu miraxe.

Čhiba le interfejsoske: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar** + 8 vaver

Katalogo thaj ghidi vaś e bi-love neuronale glasura vaś o audio-lila, ande jek HTML-file.

**Live:** https://chiuta.github.io/VoiceAtelier/

![Screenshot](screenshot.en.png)

## So si

VoiceAtelier si jek aplikacia ande jek file `index.html` savi sikavel e glasura vaś sintezo le vorbako save šaj ovel xasnaime bi-lovengo vaś o vakeribe le audio-lilengo. O interfejso phenel 427 neuronale glasura ande 141 čhiba, ramome pe nivelurya (Starter, Storyteller, All languages, Studio Pro), thaj si les jek ghidi le buteske vaś e lungi vakeripe.

## Funkcii

- Šov sekcii (taburya): **Starter**, **Storyteller**, **All languages**, **Studio Pro**, **Guide**, **Legal & GDPR**.
- Zumavipnaskoro cidipe le glasurengo save si ando browseri, prekal o Web Speech API (`speechSynthesis`).
- Misalyako lil kaj šaj ikliol andar jek lista (iklile andar Moby Dick, Pride & Prejudice, A Tale of Two Cities, The Time Machine, Anna Karenina, Mrs Dalloway, *Printre inteligențe*, *Nota Zero*), le kontrolenca vaś i lokhimata thaj o ton, thaj jek buton „Stop all“.
- O tabo „All languages“: jek rešta le čhibengi la rodipnaske, jek buton vaś zumavipe thaj jek buton kaj kopiyil i komanda `edge-tts` vaś sako čhib.
- Studio Pro: lila-sikavipe vaś ElevenLabs, Microsoft Edge TTS, Kokoro TTS, Bark, Google Cloud TTS, Coqui TTS thaj Amazon Polly (limite, čhiba, formate, linko).
- Guide: i fenipe le trin nivelurengi, kriteriya vaś o alosaripe le glasoskoro, jek buti-ciklo kerdo le `edge-tts`, Audacity thaj ffmpeg (`loudnorm`), kamiba ACX/Audible.
- Interfejso ande 16 čhiba: en, ro, fr, de, es, pt, it, nl, pl, ru, ar, zh, ja, ko, tr, hu.
- Tema automatiko/ušalo/kalo.
- Informaciyake dialogi (GDPR, cookies, imprint, access-ipe, lipsipe-le-kontentoske, th.).

## Ghidi le xasnaritoske

1. Putr i pagina. I čhib le interfejsoski aviel dikhli korkori; šaj ines la andar i lista „Language“ ando kheresko.
2. Parudj i tema le butonesa andro kheresko (sar ciklo maškar automatiko, ušalo, kalo).
3. Alos jek lil andar „Sample text“; ašari „Speed“ thaj „Pitch“.
4. Ande **Starter** thaj **Storyteller**, dab ▶ pe kartela le glasoski te ašunes les (andar i klaviatura: Tab dži ko buton ▶, pale Enter vaj Space). O semno „On-device“ sikavel le lokale glasura; kala save aven prekal o rjeti anda browseri/sistemo ažukeren o semno „Online voice“.
5. Ande **All languages**, rod jek čhib, pale dab o buton le zumavipnaskoro vaj o buton savo kopiyil i komanda `edge-tts`.
6. Dab „⏹ Stop all“ te ačhares o cidipe.
7. Dikh **Studio Pro** vaś e avrunale instrumentya thaj **Guide** vaś o buti-ciklo.
8. Escape phandel e modale dialogi.

## Privatnost thaj rjeta

- **Lokalo ikhlariben:** `localStorage`, ćavi `va_lang` (čhib) thaj `va_theme` (tema). Sar opcia, o ćavi `va_endpoint` te thos korkori avriko TTS-relay.
- **Rjeta:** o glasura andar o taburya Starter thaj Storyteller kerena buti lokalo prekal o Web Speech API (i aplikacia phenel kaj, te o browseri bičhalel andar leste o lil ko servero, i responsabilitate si le browserosko kerdarde).
- **Eksplicito opt-in:** ando tabo „All languages“ (putrdo sar trubul) jek dikhlo ažukeripe fenel so si bičhalo, thaj o online glasura si cidime **numa pala kaj thos o semno** ando četo le miraxeske („I understand and agree…“). Bi-semno, ništo nane bičhalo (dikhlo: 0 manglipe pe ladipe thaj pe dabipe bi-semno). O semno si ikhlardo ando `localStorage` (`va_relay_ok`).
- Kana si cidime jek glaso andar o tabo „All languages“, o misalyako lil, o nav le glasoskoro, i lokhimata thaj o ton si bičhalde prekal HTTPS (`fetch`) ko relay **https://alexio.tf/tts**, savo kerel MP3 audio le `edge-tts` thaj bičhalel les palpale. **`edge-tts` si jek bi-oficialo biblioteka savi xasnaris o online servisi Microsoft Edge TTS: o lil si adaleske bičhalo ko Microsoft**, savo kerel buti pe leste pala peskere kondiciye (bi-oficialo, bi-garancia vaś o dikhipe; „bi-love“ phirel pala kava servisi). Pala i nota ande aplikacia, o relay na ikhlarel o lil pala o manglipe (kado phenipe si pal o servero le autoreskoro thaj na šaj ovel dikhlo andar kava repozitoriyo).
- CSP: `connect-src 'self' https://alexio.tf`. O ćavi `va_endpoint` (jek avri relay thodo korkori ando `localStorage`) kerel buti numa vaś e adrese pe `alexio.tf`; vaś jek avri relay trubul te baryarel i CSP ando `index.html`.
- **Ažukeripe:** o relay kerel audio le `edge-tts`, jek bi-oficialo klienti vaś o online servisi Microsoft Edge/Azure TTS; adaleske si probabilo kaj o misalyako lil si bičhalo ko Microsoft.
- E linkura ko avre sajtura (ElevenLabs, GitHub, Hugging Face, Buy Me a Coffee, th.) si solde hiperlinkura, putrde numa pe dabipe.
- I aplikacia na ašel analitika vaj formulare vaś o ramoipe.

## Te phires lokalo / offline

Ladin `index.html` thaj putr les ando browseri. O fonturi si ande file. O taburya Starter thaj Storyteller kerena buti bi-internetosko, ande o limite le glasurengo instalime ando sistemo/browseri. O cidipe andar „All languages“ trubul internet thaj access ko `alexio.tf`.

## Istoria / Changelog

- 2.0.1 — 2026-10-27: numa lil. Nota vaś o dive le katalogosko (427 glasura / 141 locale, ultimo drom ispelo 2026-04-12 pal git, na palpale dikhlo), nota kaj o audio-misalya si „ka ovel tel-čhivde“, rendurya Status / Offline. Detalya ando CHANGELOG.md.
- 2.0.0 — 2026-10-26: nevo tabo **Script studio**: ram jek skripto le but personajenca (`Name: text`), de sakones peski glaso, lokhimata, ton thaj tikanipe, thov pauze thaj nagljipe, ikhlar jek ghidi vaś o vakeripe thaj stilurya ikhlarde, cid les le glasurenca pe ćiro aparato, thaj eksporto jek proyekto (JSON) vaj jek skripto edge-tts + ffmpeg savo kerel jek audio-drom ranjardo vaś sako personajo. O cidipe korkoro na si ramolo (o browserya na den access ko leste).
- 1.3.7 — 2026-10-23: pe e sensorikane ekrani (`pointer: coarse`) o butonya le glasurengo, o poljurya le misalyako/rodipnaske/filtrengo, o butonya le temako thaj le ačhaviposko, thaj o butonya le legalone footerosko si akana 44 px sensoriko cilji.
- 1.3.5 — 2026-10-22: fff-kit 1.1.4: sensorike cilji thaj minimalo baripe le lilesko; sensorike cilji/lil thodo mištes
- 1.3.4 — 2026-10-22: fff-kit 1.1.2: PBKDF2 600.000 iteracii, arakhipe maškar clickjacking.
- 1.3.3 — 2026-10-22: Mobilo pass pe 360 px: sa o lil ≥ 12 px, cilji ≥ 24 px (pilulke le glasurengo, sliderya, checkbox, linkura ando footer, taburya thaj butonya ≥ 36 px); o semno le verziyako ando footer si sinkronizime.

- 1.3.2 — 2026-10-22: Thodo so naćhi: le frantsuzike, italyanike, spaniolike, portugalike thaj nemcike rendurya (nota vaś i privatnost thaj o miraxe vaś o online glasura, numaritorya le glasurengo, fenipe le instrumentenqoro ando tabo Studio); i meta description thaj o fenipe le panelesko fff-kit aven akana pala i čhib le interfejsoski.
- 1.2.0 — 2026-10-18: Nevo misalya ando lista: *Nota Zero* (duj propozicie andar o Vol. I).
- 1.1.0 — 2026-10-14: Backup thaj markiripe le datenqoro (fff-kit).

- 1.0.0 — 2026-10-12: i verziya thaj o dive le ultimo nevo-keripeskoro si sikade ando aplikacia
- Round 7: ikalde o phenipe bi-dovodosko kaj o instrumentya Studio Pro keren audio „bi-diferencia katar o profesionalo vakeripe“ (thaj „broadcast quality“) ande sa e 15 čhiba — o lil phenel akana kaj i naturalnost si disavri katar jek glaso ko avro thaj sikavel te ašunes o misalya; i čuči pozicia ande Starter/Storyteller (bi-lokale glasura) si akana jek buton „→ All languages“ savo anel direkto ko online glasura.
- E glasura anda browseri save naj lokale (`localService = false`) lena o semno „Online voice“ (paruvdo ande 15 čhiba), sa kaj si sikavdo kana o lil šaj džal ko kerdardo le browserosko; i kartela le glasoski naj buti `role="button"` le butonesa ▶ andre (shkodo axe „nested-interactive“, dikhlo numa kana si glasura), thaj o buton ▶ si i kontrola savi lel fokus; CSP: `script-src` pal hash SHA-256 (2 skriptura), bi-`'unsafe-inline'`.
- Ikalde sa e 44 inline handlerya (`onclick`/`oninput`/`onchange`); e aktsii xasnaren akana atributurya `data-click`/`data-input`/`data-change`/`data-overlay` thaj delegime ašunitorya.
- Te naj ni jek lokalo glaso (ni pala 5 s), e pagine Starter/Storyteller sikaven akana jek eksplicito čuči pozicia, ande sa e 15 čhiba, savi sikavel ko tabo „All languages“, ando than le „Loading voices…“.
- E marketingosko lila si kerde majlokhe: „The gold standard“ → „A leading commercial service“, „Unlimited (unofficial)“ → „No published limit (unofficial)“.
- O widget le ažutorestar si jek orientiri `complementary`; axe-core: 0 shkode pe 1280 thaj 360 px. I sekcia vaś i rjeta ando README si thodi mištes (aktualo CSP: `connect-src 'self' https://alexio.tf`).

## Licenca

MIT — dikh o file LICENSE

## Audit

2026-10-10: dikhlo o numero le glasurengo (427) thaj le čhibengo (141) pe i pagina; o jekhto avrunalo manglipe si `POST https://alexio.tf/tts` pe aktsia le xasnaritoski; thodo mištes o kontrasto thaj jek garuvdo element savo lel fokus. I pagina na del casting pe personaje vaj SSML.

## Autori

Alexio — Alexandru-Ionuț Chiuță, kontakto: alexio@trom.tf
