# VoiceAtelier

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · **Latina**

**Versio:** 2.2.3 · **Ultima renovatio:** 22 Novembris 2026

**Condicio:** stabilis (2.1.0). Catalogus vocum ultimo in repositorio mutatus est die 2026-04-12 nec cum indice edge-tts hodierno collatus est. Exempla sonora singularum vocum: addenda.

**Sine rete:** ex parte. Interfacies, catalogus et Script studio (cum vocibus in instrumento tuo installatis) sine rete operantur post primam visitationem (service worker); tabella "Omnes linguae" nexum retis cum relay requirit et exstincta est donec consentias.

Linguae interfaciei: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar** + 8 aliae

Catalogus et ductor vocum neuralium gratuitarum pro libris sonoris, in uno tantum fasciculo HTML.

**In directo:** https://chiuta.github.io/VoiceAtelier/

![Screenshot](screenshot.en.png)

## Quid sit

VoiceAtelier est applicatio in uno fasciculo `index.html`, quae voces synthesis locutionis praebet quae gratis ad libros sonoros recitandos adhiberi possunt. Interfacies 427 voces neurales in 141 linguis nuntiat, in gradus ordinatas (Starter, Storyteller, All languages, Studio Pro), et ductorem rationis operandi ad recitationes longas continet.

## Facultates

- Sex partes (tabellae): **Starter**, **Storyteller**, **All languages**, **Studio Pro**, **Guide**, **Legal & GDPR**.
- Probatio auditionis vocum in navigatro praesto per Web Speech API (`speechSynthesis`).
- Textus exemplaris ex indice eligendus (excerpta ex Moby Dick, Pride & Prejudice, A Tale of Two Cities, The Time Machine, Anna Karenina, Mrs Dalloway, *Printre inteligențe*, *Nota Zero*), cum moderatoribus celeritatis et soni altitudinis et bullula "Stop all".
- Tabella "All languages": tabula linguarum cum quaestione, bullula probationis et bullula quae mandatum `edge-tts` pro unaquaque lingua exscribit.
- Studio Pro: schedae summariae pro ElevenLabs, Microsoft Edge TTS, Kokoro TTS, Bark, Google Cloud TTS, Coqui TTS et Amazon Polly (limites, linguae, formae, nexus).
- Guide: explicatio trium graduum, criteria ad vocem eligendam, ratio operandi cum `edge-tts`, Audacity et ffmpeg (`loudnorm`), requisita ACX/Audible.
- Interfacies in 16 linguis: en, ro, fr, de, es, pt, it, nl, pl, ru, ar, zh, ja, ko, tr, hu.
- Thema automaticum/clarum/obscurum.
- Dialogi informativi (GDPR, crustula, impressum, accessibilitas, petitio remotionis, etc.).

## Ductor usuarii

1. Aperi paginam. Lingua interfaciei sponte cognoscitur; eam ex indice "Language" in capite mutare potes.
2. Thema muta bullula in capite (inter automaticum, clarum, obscurum circumvertitur).
3. Elige textum ex "Sample text"; "Speed" et "Pitch" accommoda.
4. In **Starter** et **Storyteller** preme ▶ in charta vocis ut eam audias (e tabula clavium: Tab ad bullulam ▶, deinde Enter vel Space). Insigne "On-device" voces locales notat; eae quas navigator/systema per rete praebet insigne "Online voice" gerunt.
5. In **All languages** linguam quaere, deinde preme bullulam probationis vel bullulam quae mandatum `edge-tts` exscribit.
6. Preme "⏹ Stop all" ut auditio sistatur.
7. Vide **Studio Pro** pro instrumentis externis et **Guide** pro ratione operandi.
8. Escape dialogos modales claudit.

## Secretum et rete

- **Repositio localis:** `localStorage`, claves `va_lang` (lingua) et `va_theme` (thema). Ex arbitrio clavis `va_endpoint`, si alium relay TTS manu constituis.
- **Rete:** voces in tabellis Starter et Storyteller localiter per Web Speech API operantur (applicatio notat, si navigator textum intus ad servitorem mittit, responsalitatem apud venditorem navigatri esse).
- **Consensus expressus (opt-in):** in tabella "All languages" (sua sponte aperta) monitum conspicuum explicat quid mittatur, et voces in linea **tantum postquam signum posueris** in capsula consensus ("I understand and agree…") audiuntur. Sine signo nihil mittitur (comprobatum: 0 petitiones in onere et in pulsu sine signo). Signum in `localStorage` (`va_relay_ok`) servatur.
- Cum vox ex tabella "All languages" auditur, textus exemplaris, nomen vocis, celeritas et soni altitudo per HTTPS (`fetch`) ad relay **https://alexio.tf/tts** mittuntur, quod sonum MP3 cum `edge-tts` gignit et remittit. **`edge-tts` est bibliotheca non officialis quae servitio in linea Microsoft Edge TTS utitur: textus igitur ad Microsoft transmittitur**, quod eum suis condicionibus tractat (non officialis, sine promisso praesto fore; "gratis" ex hoc servitio pendet). Secundum notam in applicatione relay textum post petitionem non servat (adfirmatio ad servitorem auctoris spectat nec ex hoc repositorio comprobari potest).
- CSP: `connect-src 'self' https://alexio.tf`. Clavis `va_endpoint` (relay alternum manu in `localStorage` constitutum) tantum pro inscriptionibus in `alexio.tf` operatur; pro alio relay CSP in `index.html` amplificanda est.
- **Monitum:** relay sonum cum `edge-tts` gignit, cliente non officiali servitii in linea Microsoft Edge/Azure TTS; itaque verisimile est textum exemplarem quoque ad Microsoft transmitti.
- Nexus ad alia loca (ElevenLabs, GitHub, Hugging Face, Buy Me a Coffee, etc.) sunt simplices hypernexus, tantum pulsu aperti.
- Applicatio nec analytica nec formulas inscriptionis continet.

## Locale / sine rete currere

Deonera `index.html` et in navigatro aperi. Litterarum formae in fasciculo insunt. Tabellae Starter et Storyteller sine interrete operantur, intra limites vocum in systemate/navigatro installatarum. Auditio ex "All languages" interrete et aditum ad `alexio.tf` requirit.

## Historia / Index mutationum

- 2.0.1 — 2026-10-27: textus tantum. Nota de die catalogi (427 voces / 141 locales, ultima mutatio 2026-04-12 secundum git, non iterum comprobata), nota exempla sonora "addenda" esse, lineae Status / Offline. Singula in CHANGELOG.md.
- 2.0.0 — 2026-10-26: nova tabella **Script studio**: scribe scriptum cum pluribus personis (`Name: text`), cuique suam vocem, celeritatem, soni altitudinem et volumen da, pausas et emphases adde, ductorem pronuntiationis et stilos servatos tene, cum vocibus instrumenti tui audi, et projectum (JSON) vel scriptum edge-tts + ffmpeg exporta quod unam semitam sonoram aptatam pro qualibet persona construit. Ipsa auditio non registratur (navigatra aditum non praebent).
- 1.3.7 — 2026-10-23: in screeniis tactilibus (`pointer: coarse`) bullulae vocum, campi exempli/quaestionis/cribri, bullulae themae et sistendi, et bullulae pedis iuridici nunc scopum tactus 44 px habent.
- 1.3.5 — 2026-10-22: fff-kit 1.1.4: scopi tactus et minima magnitudo textus; scopi tactus/textus correcti.
- 1.3.4 — 2026-10-22: fff-kit 1.1.2: PBKDF2 cum 600 000 iterationibus, tutela contra clickjacking.
- 1.3.3 — 2026-10-22: Transitus mobilis ad 360 px: omnis textus ≥ 12 px, scopi ≥ 24 px (pilulae vocum, regulae, capsula signandi, nexus pedis, tabellae et bullulae ≥ 36 px); titulus versionis in pede congruens factus.

- 1.3.2 — 2026-10-22: Catenae deficientes Francogallice, Italice, Hispanice, Lusitane et Germanice additae (notitia secreti et consensus pro vocibus in linea, numeratores vocum, descriptiones instrumentorum in tabella Studio); descriptio meta et descriptio tabulae fff-kit nunc linguam interfaciei sequuntur.
- 1.2.0 — 2026-10-18: Novum exemplum in indice: *Nota Zero* (duae sententiae ex Vol. I).
- 1.1.0 — 2026-10-14: Exemplar subsidiarium et notatio datorum (fff-kit).

- 1.0.0 — 2026-10-12: versio et dies ultimae renovationis in applicatione ostenduntur
- Circuitus 7: remota est adfirmatio non suffulta instrumenta Studio Pro sonum "a recitatione professionali indiscernibilem" (et "qualitatis radiophonicae") in omnibus 15 linguis producere — textus nunc dicit naturalitatem a voce ad vocem differre et exempla audire suadet; status vacuus in Starter/Storyteller (nulla vox localis) nunc bullulam "→ All languages" habet quae directe ad voces in linea ducit.
- Voces navigatri quae locales non sunt (`localService = false`) insigne "Online voice" accipiunt (in 15 linguas translatum), ut pateat quando textus ad venditorem navigatri abire possit; charta vocis iam non est `role="button"` cum bullula ▶ intus (violatio axe "nested-interactive", tantum visibilis cum voces adsunt), et bullula ▶ est moderamen quod focum accipit; CSP: `script-src` per SHA-256 hash (2 scripta), sine `'unsafe-inline'`.
- Omnes 44 tractatores inline remoti (`onclick`/`oninput`/`onchange`); actiones nunc attributis `data-click`/`data-input`/`data-change`/`data-overlay` et auditoribus delegatis utuntur.
- Si nulla vox localis adest (ne post 5 s quidem), paginae Starter/Storyteller nunc statum vacuum expressum ostendunt, in omnibus 15 linguis, ad tabellam "All languages" dirigentem, pro "Loading voices…".
- Textus mercatorii mitigati: "The gold standard" → "A leading commercial service", "Unlimited (unofficial)" → "No published limit (unofficial)".
- Instrumentum auxilii est terminus `complementary`; axe-core: 0 violationes ad 1280 et 360 px. Pars retis in README correcta est (CSP hodierna: `connect-src 'self' https://alexio.tf`).

## Licentia

MIT — vide fasciculum LICENSE

## Recensio

2026-10-10: numerus vocum (427) et linguarum (141) in pagina comprobatus; sola petitio externa est `POST https://alexio.tf/tts` ad actionem usuarii; contrastus et elementum occultum quod focum accipit correcta. Pagina nec distributionem vocum per personas nec SSML praebet.

## Auctor

Alexio — Alexandru-Ionuț Chiuță, contactus: alexio@trom.tf
