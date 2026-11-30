# VoiceAtelier

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · **Esperanto** · [Latina](README.la.md)

**Versio:** 2.2.3 · **Laste ĝisdatigita:** 22 novembro 2026

**Stato:** stabila (2.1.0). La katalogo de voĉoj laste ŝanĝiĝis en la deponejo je 2026-04-12 kaj ne estis kontrolita rilate al la nuna listo de edge-tts. Aŭdaj specimenoj por ĉiu voĉo: aldonotaj.

**Senrete:** parte. La fasado, la katalogo kaj la Script studio (kun la voĉoj instalitaj en via aparato) funkcias senrete post la unua vizito (service worker); la langeto "Ĉiuj lingvoj" bezonas retan konekton al la relajso kaj restas malŝaltita ĝis vi konsentas.

Lingvoj de la fasado: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar** + 8 pliaj

Katalogo kaj gvidilo pri senpagaj neŭralaj voĉoj por aŭdlibroj, en unu sola HTML-dosiero.

**Rete:** https://chiuta.github.io/VoiceAtelier/

![Screenshot](screenshot.en.png)

## Kio ĝi estas

VoiceAtelier estas aplikaĵo en unu sola dosiero `index.html`, kiu prezentas voĉojn de parolsintezo uzeblajn senpage por rakontado de aŭdlibroj. La fasado anoncas 427 neŭralajn voĉojn en 141 lingvoj, organizitajn en nivelojn (Starter, Storyteller, All languages, Studio Pro), kaj enhavas gvidilon pri laborfluo por longformata rakontado.

## Funkcioj

- Ses sekcioj (langetoj): **Starter**, **Storyteller**, **All languages**, **Studio Pro**, **Guide**, **Legal & GDPR**.
- Provaŭskultado de la voĉoj disponeblaj en la retumilo per la Web Speech API (`speechSynthesis`).
- Specimena teksto elektebla el listo (ekstraktoj el Moby Dick, Pride & Prejudice, A Tale of Two Cities, The Time Machine, Anna Karenina, Mrs Dalloway, *Printre inteligențe*, *Nota Zero*), kun reguliloj de rapido kaj tonalto kaj butono "Stop all".
- La langeto "All languages": krado de lingvoj kun serĉo, provbutono kaj butono kiu kopias la komandon `edge-tts` por ĉiu lingvo.
- Studio Pro: superrigardaj fiŝoj pri ElevenLabs, Microsoft Edge TTS, Kokoro TTS, Bark, Google Cloud TTS, Coqui TTS kaj Amazon Polly (limoj, lingvoj, formatoj, ligilo).
- Guide: klarigo de la tri niveloj, kriterioj por elekti voĉon, laborfluo kun `edge-tts`, Audacity kaj ffmpeg (`loudnorm`), postuloj de ACX/Audible.
- Fasado en 16 lingvoj: en, ro, fr, de, es, pt, it, nl, pl, ru, ar, zh, ja, ko, tr, hu.
- Aŭtomata/hela/malhela etoso.
- Informaj dialogoj (GDPR, kuketoj, impresumo, alirebleco, forigpeto ktp.).

## Uzantogvidilo

1. Malfermu la paĝon. La lingvo de la fasado estas detektata aŭtomate; vi povas ŝanĝi ĝin per la listo "Language" en la kaplinio.
2. Ŝanĝu la etoson per la butono en la kaplinio (ĝi ciklas inter aŭtomata, hela, malhela).
3. Elektu tekston el "Sample text"; ĝustigu "Speed" kaj "Pitch".
4. En **Starter** kaj **Storyteller**, premu ▶ sur voĉa karto por aŭdi ĝin (per klavaro: Tab ĝis la butono ▶, poste Enter aŭ Space). La insigno "On-device" markas lokajn voĉojn; tiuj liveritaj tra la reto de la retumilo/sistemo portas la insignon "Online voice".
5. En **All languages**, serĉu lingvon, poste premu la provbutonon aŭ la butonon kiu kopias la komandon `edge-tts`.
6. Premu "⏹ Stop all" por haltigi la ludadon.
7. Vidu **Studio Pro** por eksteraj iloj kaj **Guide** por la laborfluo.
8. Escape fermas la modalajn dialogojn.

## Privateco kaj reto

- **Loka konservado:** `localStorage`, ŝlosiloj `va_lang` (lingvo) kaj `va_theme` (etoso). Laŭvole la ŝlosilo `va_endpoint`, se vi mane agordas alian TTS-relajson.
- **Reto:** la voĉoj en la langetoj Starter kaj Storyteller funkcias loke per la Web Speech API (la aplikaĵo notas ke, se la retumilo interne sendas la tekston al servilo, la respondeco apartenas al la vendisto de la retumilo).
- **Eksplicita konsento (opt-in):** en la langeto "All languages" (malfermita implicite) videbla averto klarigas kio estas sendata, kaj retaj voĉoj estas ludataj **nur post kiam vi krucumas** la konsentan skatolon ("I understand and agree…"). Sen la kruco nenio estas sendata (kontrolite: 0 petoj dum ŝargado kaj dum klako sen la kruco). La kruco estas memorata en `localStorage` (`va_relay_ok`).
- Kiam voĉo el la langeto "All languages" estas ludata, la specimena teksto, la nomo de la voĉo, la rapido kaj la tonalto estas senditaj per HTTPS (`fetch`) al la relajso **https://alexio.tf/tts**, kiu generas MP3-sonon per `edge-tts` kaj resendas ĝin. **`edge-tts` estas neoficiala biblioteko kiu uzas la retan servon Microsoft Edge TTS: la teksto do estas plusendata al Microsoft**, kiu prilaboras ĝin laŭ siaj propraj kondiĉoj (neoficiala, sen garantio de disponebleco; "senpaga" dependas de tiu servo). Laŭ la noto en la aplikaĵo, la relajso ne konservas la tekston post la peto (la aserto koncernas la servilon de la aŭtoro kaj ne povas esti kontrolita el ĉi tiu deponejo).
- CSP: `connect-src 'self' https://alexio.tf`. La ŝlosilo `va_endpoint` (alterna relajso mane agordita en `localStorage`) funkcias nur por adresoj en `alexio.tf`; por alia relajso la CSP en `index.html` devas esti vastigita.
- **Averto:** la relajso generas sonon per `edge-tts`, neoficiala kliento por la reta servo Microsoft Edge/Azure TTS; tial verŝajne la specimena teksto ankaŭ estas plusendata al Microsoft.
- Ligiloj al aliaj retejoj (ElevenLabs, GitHub, Hugging Face, Buy Me a Coffee ktp.) estas simplaj hiperligoj, malfermataj nur per klako.
- La aplikaĵo enhavas nek analizilojn nek registriĝajn formularojn.

## Loka / senreta ruliĝo

Elŝutu `index.html` kaj malfermu ĝin en la retumilo. La tiparoj estas inkluzivitaj en la dosiero. La langetoj Starter kaj Storyteller funkcias sen interreto, en la limoj de la voĉoj instalitaj en la sistemo/retumilo. Ludado el "All languages" postulas interreton kaj aliron al `alexio.tf`.

## Historio / Ŝanĝoprotokolo

- 2.0.1 — 2026-10-27: nur teksto. Noto pri la dato de la katalogo (427 voĉoj / 141 lokaĵaroj, laste ŝanĝita 2026-04-12 laŭ git, ne re-kontrolita), noto ke la aŭdaj specimenoj estas "aldonotaj", linioj Status / Offline. Detaloj en CHANGELOG.md.
- 2.0.0 — 2026-10-26: nova langeto **Script studio**: verku manuskripton kun pluraj roluloj (`Name: text`), donu al ĉiu sian voĉon, rapidon, tonalton kaj laŭtecon, aldonu paŭzojn kaj emfazojn, konservu prononcgvidilon kaj konservitajn stilojn, ludu ĝin per la voĉoj de via aparato, kaj eksportu projekton (JSON) aŭ skripton edge-tts + ffmpeg kiu konstruas unu vicigitan sonspuron por ĉiu rolulo. La ludado mem ne estas registrata (retumiloj ne donas aliron al ĝi).
- 1.3.7 — 2026-10-23: sur tuŝekranoj (`pointer: coarse`) la voĉbutonoj, la kampoj por specimeno/serĉo/filtrilo, la butonoj por etoso kaj halto kaj la butonoj de la jura piedlinio nun havas tuŝcelon de 44 px.
- 1.3.5 — 2026-10-22: fff-kit 1.1.4: tuŝceloj kaj minimuma teksta grandeco; tuŝceloj/teksto korektitaj.
- 1.3.4 — 2026-10-22: fff-kit 1.1.2: PBKDF2 kun 600 000 iteracioj, protekto kontraŭ clickjacking.
- 1.3.3 — 2026-10-22: Poŝtelefona trairo je 360 px: la tuta teksto ≥ 12 px, celoj ≥ 24 px (voĉbutonoj formo pilola, ŝovoj, kontrolskatolo, piedliniaj ligiloj, langetoj kaj butonoj ≥ 36 px); la versia etikedo en la piedlinio sinkronigita.

- 1.3.2 — 2026-10-22: Aldonitaj mankantaj ĉenoj en la franca, itala, hispana, portugala kaj germana (privateca avizo kaj konsento por retaj voĉoj, voĉnombriloj, priskriboj de iloj en la langeto Studio); la meta-priskribo kaj la priskribo de la panelo fff-kit nun sekvas la lingvon de la fasado.
- 1.2.0 — 2026-10-18: Nova specimeno en la listo: *Nota Zero* (du frazoj el Vol. I).
- 1.1.0 — 2026-10-14: Sekurkopio kaj etikedado de datenoj (fff-kit).

- 1.0.0 — 2026-10-12: la versio kaj la dato de la lasta ĝisdatigo estas montrataj en la aplikaĵo
- Ĉirkaŭo 7: forigita la nesubtenata aserto ke la iloj de Studio Pro produktas sonon "nedistingeblan de profesia rakontado" (kaj "dissendkvalitan") en ĉiuj 15 lingvoj — la teksto nun diras ke natureco varias de voĉo al voĉo kaj rekomendas aŭskulti la specimenojn; la malplena stato en Starter/Storyteller (neniu loka voĉo) nun havas butonon "→ All languages" kiu kondukas rekte al la retaj voĉoj.
- Retumilaj voĉoj kiuj ne estas lokaj (`localService = false`) ricevas la insignon "Online voice" (tradukitan en 15 lingvojn), por ke estu klare kiam la teksto povas iri al la vendisto de la retumilo; la voĉkarto ne plu estas `role="button"` kun butono ▶ interne (axe-malobservo "nested-interactive", videbla nur kiam voĉoj ekzistas), kaj la butono ▶ estas la fokusebla kontrolilo; CSP: `script-src` per SHA-256-haketo (2 skriptoj), sen `'unsafe-inline'`.
- Forigitaj ĉiuj 44 enliniaj traktiloj (`onclick`/`oninput`/`onchange`); agoj nun uzas atributojn `data-click`/`data-input`/`data-change`/`data-overlay` kaj delegitajn aŭskultilojn.
- Se tute ne ekzistas loka voĉo (eĉ ne post 5 s), la paĝoj Starter/Storyteller nun montras eksplicitan malplenan staton, en ĉiuj 15 lingvoj, kiu montras al la langeto "All languages", anstataŭ "Loading voices…".
- Merkatikaj tekstoj moderigitaj: "The gold standard" → "A leading commercial service", "Unlimited (unofficial)" → "No published limit (unofficial)".
- La subtena fenestraĵo estas orientpunkto `complementary`; axe-core: 0 malobservoj je 1280 kaj 360 px. La reta sekcio de la README estis korektita (nuna CSP: `connect-src 'self' https://alexio.tf`).

## Licenco

MIT — vidu la dosieron LICENSE

## Revizio

2026-10-10: kontrolitaj la nombro de voĉoj (427) kaj lingvoj (141) en la paĝo; la sola ekstera peto estas `POST https://alexio.tf/tts` laŭ uzanta ago; korektita la kontrasto kaj kaŝita fokusebla elemento. La paĝo ne proponas rolulan distribuon de voĉoj nek SSML.

## Aŭtoro

Alexio — Alexandru-Ionuț Chiuță, kontakto: alexio@trom.tf
