# VoiceAtelier

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · **Shqip** · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versioni:** 2.2.3 · **Përditësimi i fundit:** 22 nëntor 2026

**Statusi:** i qëndrueshëm (2.1.0). Katalogu i zërave është ndryshuar për herë të fundit në depo më 2026-04-12 dhe nuk është rishikuar ndaj listës aktuale të edge-tts. Mostra audio për çdo zë: do të shtohen.

**Jashtë linje:** pjesërisht. Ndërfaqja, katalogu dhe Script studio (me zërat e instaluar në pajisjen tuaj) funksionojnë jashtë linje pas vizitës së parë (service worker); skeda "Të gjitha gjuhët" kërkon lidhje rrjeti me relenë dhe është e çaktivizuar derisa të jepni pëlqimin.

Gjuhët e ndërfaqes: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar** + edhe 8

Një katalog dhe udhëzues për zërat nervorë falas për libra audio, në një skedar të vetëm HTML.

**Live:** https://chiuta.github.io/VoiceAtelier/

![Screenshot](screenshot.en.png)

## Çfarë është

VoiceAtelier është një aplikacion në një skedar të vetëm `index.html` që paraqet zëra të sintezës së të folurit që mund të përdoren falas për rrëfimin e librave audio. Ndërfaqja shpall 427 zëra nervorë në 141 gjuhë, të organizuar në nivele (Starter, Storyteller, All languages, Studio Pro), dhe përfshin një udhëzues të rrjedhës së punës për rrëfime të gjata.

## Veçoritë

- Gjashtë seksione (skeda): **Starter**, **Storyteller**, **All languages**, **Studio Pro**, **Guide**, **Legal & GDPR**.
- Dëgjim provë i zërave të disponueshëm në shfletues përmes Web Speech API (`speechSynthesis`).
- Tekst shembull që zgjidhet nga një listë (fragmente nga Moby Dick, Pride & Prejudice, A Tale of Two Cities, The Time Machine, Anna Karenina, Mrs Dalloway, *Printre inteligențe*, *Nota Zero*), me kontrolle të shpejtësisë dhe të lartësisë së tonit dhe një buton "Stop all".
- Skeda "All languages": një grilë gjuhësh me kërkim, një buton prove dhe një buton që kopjon komandën `edge-tts` për çdo gjuhë.
- Studio Pro: fletë përmbledhëse për ElevenLabs, Microsoft Edge TTS, Kokoro TTS, Bark, Google Cloud TTS, Coqui TTS dhe Amazon Polly (kufizime, gjuhë, formate, lidhje).
- Guide: shpjegim i tri niveleve, kritere për zgjedhjen e një zëri, një rrjedhë pune me `edge-tts`, Audacity dhe ffmpeg (`loudnorm`), kërkesat e ACX/Audible.
- Ndërfaqe në 16 gjuhë: en, ro, fr, de, es, pt, it, nl, pl, ru, ar, zh, ja, ko, tr, hu.
- Tema automatike/e çelët/e errët.
- Dritare informuese (GDPR, cookies, të dhënat ligjore, aksesueshmëria, kërkesa për heqje etj.).

## Udhëzues për përdoruesin

1. Hapni faqen. Gjuha e ndërfaqes zbulohet automatikisht; mund ta ndryshoni nga lista "Language" në krye.
2. Ndërroni temën me butonin në krye (kalon mes automatikes, të çelëtës dhe të errëtës).
3. Zgjidhni një tekst nga "Sample text"; rregulloni "Speed" dhe "Pitch".
4. Te **Starter** dhe **Storyteller**, shtypni ▶ në kartën e një zëri për ta dëgjuar (nga tastiera: Tab te butoni ▶, pastaj Enter ose Space). Distinktivi "On-device" shënon zërat vendorë; ata që shfletuesi/sistemi i jep përmes rrjetit mbajnë distinktivin "Online voice".
5. Te **All languages**, kërkoni një gjuhë, pastaj shtypni butonin e provës ose butonin që kopjon komandën `edge-tts`.
6. Shtypni "⏹ Stop all" për të ndalur dëgjimin.
7. Shihni **Studio Pro** për mjetet e jashtme dhe **Guide** për rrjedhën e punës.
8. Escape mbyll dritaret modale.

## Privatësia dhe rrjeti

- **Ruajtja vendore:** `localStorage`, çelësat `va_lang` (gjuha) dhe `va_theme` (tema). Opsionalisht, çelësi `va_endpoint` nëse caktoni dorazi një rele tjetër TTS.
- **Rrjeti:** zërat në skedat Starter dhe Storyteller funksionojnë vendërisht përmes Web Speech API (aplikacioni shënon se, nëse shfletuesi e dërgon brenda vetes tekstin te një server, përgjegjësia i takon furnizuesit të shfletuesit).
- **Pëlqim i shprehur (opt-in):** te skeda "All languages" (e hapur si parazgjedhje) një paralajmërim i dukshëm shpjegon çfarë dërgohet, dhe zërat në linjë luhen **vetëm pasi të shënoni** kutinë e pëlqimit ("I understand and agree…"). Pa shenjë, nuk dërgohet asgjë (verifikuar: 0 kërkesa gjatë ngarkimit dhe gjatë klikimit pa shenjë). Shenja mbahet mend në `localStorage` (`va_relay_ok`).
- Kur luhet një zë nga skeda "All languages", teksti shembull, emri i zërit, shpejtësia dhe lartësia e tonit dërgohen përmes HTTPS (`fetch`) te releja **https://alexio.tf/tts**, e cila gjeneron audio MP3 me `edge-tts` dhe e kthen. **`edge-tts` është një bibliotekë jozyrtare që përdor shërbimin në linjë Microsoft Edge TTS: teksti, pra, përcillet te Microsoft**, i cili e përpunon sipas kushteve të veta (jozyrtare, pa garanci disponueshmërie; "falas" varet nga ky shërbim). Sipas shënimit në aplikacion, releja nuk e ruan tekstin pas kërkesës (pohimi lidhet me serverin e autorit dhe nuk mund të verifikohet nga ky depo).
- CSP: `connect-src 'self' https://alexio.tf`. Çelësi `va_endpoint` (një rele alternative e caktuar dorazi në `localStorage`) funksionon vetëm për adresa në `alexio.tf`; për një rele tjetër duhet zgjeruar CSP në `index.html`.
- **Paralajmërim:** releja gjeneron audio me `edge-tts`, një klient jozyrtar për shërbimin në linjë Microsoft Edge/Azure TTS; prandaj është e mundshme që edhe teksti shembull të përcillet te Microsoft.
- Lidhjet te faqe të tjera (ElevenLabs, GitHub, Hugging Face, Buy Me a Coffee etj.) janë hiperlidhje të thjeshta, që hapen vetëm me klikim.
- Aplikacioni nuk përmban analitikë as formularë regjistrimi.

## Ekzekutimi vendor / jashtë linje

Shkarkoni `index.html` dhe hapeni në shfletues. Shkronjat janë të përfshira në skedar. Skedat Starter dhe Storyteller funksionojnë pa internet, brenda kufijve të zërave të instaluar në sistem/shfletues. Dëgjimi nga "All languages" kërkon internet dhe qasje te `alexio.tf`.

## Historia / Ditari i ndryshimeve

- 2.0.1 — 2026-10-27: vetëm tekst. Shënim për datën e katalogut (427 zëra / 141 gjuhë-rajone, ndryshuar së fundi më 2026-04-12 sipas git, i pariverifikuar), shënim se mostrat audio "do të shtohen", rreshtat Status / Offline. Detaje te CHANGELOG.md.
- 2.0.0 — 2026-10-26: skedë e re **Script studio**: shkruani një skenar me disa personazhe (`Name: text`), jepini secilit zërin, shpejtësinë, lartësinë e tonit dhe volumin e vet, shtoni pauza dhe theksime, mbani një udhëzues shqiptimi dhe stile të ruajtura, luajeni me zërat e pajisjes tuaj dhe eksportoni një projekt (JSON) ose një skript edge-tts + ffmpeg që ndërton një pistë audio të rreshtuar për çdo personazh. Vetë luajtja nuk regjistrohet (shfletuesit nuk japin qasje në të).
- 1.3.7 — 2026-10-23: në ekranet me prekje (`pointer: coarse`) butonat e zërave, fushat e shembullit/kërkimit/filtrit, butonat e temës dhe të ndalimit dhe butonat e fundit ligjor kanë tani një objektiv prekjeje 44 px.
- 1.3.5 — 2026-10-22: fff-kit 1.1.4: objektiva prekjeje dhe madhësi minimale e tekstit; objektivat e prekjes/teksti të korrigjuar.
- 1.3.4 — 2026-10-22: fff-kit 1.1.2: PBKDF2 me 600 000 përsëritje, mbrojtje kundër clickjacking.
- 1.3.3 — 2026-10-22: Kalim për celular në 360 px: i gjithë teksti ≥ 12 px, objektivat ≥ 24 px (pilulat e zërave, rrëshqitësit, kutia e zgjedhjes, lidhjet e fundit, skedat dhe butonat ≥ 36 px); etiketa e versionit në fund e sinkronizuar.

- 1.3.2 — 2026-10-22: U shtuan vargjet që mungonin në frëngjisht, italisht, spanjisht, portugalisht dhe gjermanisht (njoftimi i privatësisë dhe pëlqimi për zërat në linjë, numëruesit e zërave, përshkrimet e mjeteve në skedën Studio); përshkrimi meta dhe përshkrimi i panelit fff-kit ndjekin tani gjuhën e ndërfaqes.
- 1.2.0 — 2026-10-18: Mostër e re në listë: *Nota Zero* (dy fjali nga Vëll. I).
- 1.1.0 — 2026-10-14: Kopje rezervë dhe etiketim i të dhënave (fff-kit).

- 1.0.0 — 2026-10-12: versioni dhe data e përditësimit të fundit shfaqen në aplikacion
- Raundi 7: u hoq pohimi i pambështetur se mjetet e Studio Pro prodhojnë audio "të padallueshme nga rrëfimi profesional" (dhe "cilësi transmetimi") në të 15 gjuhët — teksti tani thotë se natyrshmëria ndryshon nga zëri në zë dhe rekomandon dëgjimin e mostrave; gjendja e zbrazët te Starter/Storyteller (pa zëra vendorë) tani ka një buton "→ All languages" që të çon drejtpërdrejt te zërat në linjë.
- Zërat e shfletuesit që nuk janë vendorë (`localService = false`) marrin distinktivin "Online voice" (të përkthyer në 15 gjuhë), që të jetë e qartë kur teksti mund të shkojë te furnizuesi i shfletuesit; karta e zërit nuk është më `role="button"` me një buton ▶ brenda (shkelja axe "nested-interactive", e dukshme vetëm kur ka zëra), dhe butoni ▶ është kontrolli që merr fokus; CSP: `script-src` me hash SHA-256 (2 skripte), pa `'unsafe-inline'`.
- U hoqën të 44 trajtuesit inline (`onclick`/`oninput`/`onchange`); veprimet tani përdorin atributet `data-click`/`data-input`/`data-change`/`data-overlay` dhe dëgjues të deleguar.
- Nëse nuk ka asnjë zë vendor (as pas 5 s), faqet Starter/Storyteller tani shfaqin një gjendje të zbrazët të qartë, në të 15 gjuhët, që drejton te skeda "All languages", në vend të "Loading voices…".
- Tekstet e marketingut u zbutën: "The gold standard" → "A leading commercial service", "Unlimited (unofficial)" → "No published limit (unofficial)".
- Widget-i i mbështetjes është një pikë referimi `complementary`; axe-core: 0 shkelje në 1280 dhe 360 px. Seksioni i rrjetit i README u korrigjua (CSP aktuale: `connect-src 'self' https://alexio.tf`).

## Licenca

MIT — shihni skedarin LICENSE

## Auditimi

2026-10-10: u verifikuan numri i zërave (427) dhe i gjuhëve (141) në faqe; e vetmja kërkesë e jashtme është `POST https://alexio.tf/tts` me veprim të përdoruesit; u rregullua kontrasti dhe një element i fshehur që merr fokus. Faqja nuk ofron shpërndarje zërash për çdo personazh as SSML.

## Autori

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf
