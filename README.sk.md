# VoiceAtelier

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · **Slovenčina** · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzia:** 2.2.3 · **Posledná aktualizácia:** 2026-11-22

**Stav:** stabilná (2.1.0). Katalóg hlasov bol v repozitári naposledy zmenený 2026-04-12 a nebol znovu overený voči aktuálnemu zoznamu edge-tts. Zvukové ukážky pre jednotlivé hlasy: budú doplnené.

**Offline:** čiastočne. Rozhranie, katalóg a Script studio (s hlasmi nainštalovanými vo vašom zariadení) fungujú offline po prvej návšteve (service worker); karta „Všetky jazyky“ vyžaduje sieťové pripojenie k relé a je vypnutá, kým sa pre ňu nerozhodnete.

Jazyky rozhrania: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar** + 8 ďalších

Katalóg a sprievodca bezplatnými neurónovými hlasmi pre audioknihy v jedinom súbore HTML.

**Naživo:** https://chiuta.github.io/VoiceAtelier/

![Snímka obrazovky](screenshot.en.png)

## Čo to je

VoiceAtelier je aplikácia v jedinom súbore `index.html`, ktorá predstavuje hlasy na syntézu reči, ktoré možno bezplatne použiť na rozprávanie audioknih. Rozhranie uvádza 427 neurónových hlasov v 141 jazykoch, usporiadaných do úrovní (Starter, Storyteller, Všetky jazyky, Studio Pro), a obsahuje sprievodcu pracovným postupom pre dlhé rozprávanie.

## Funkcie

- Šesť sekcií (kariet): **Starter**, **Storyteller**, **Všetky jazyky**, **Studio Pro**, **Sprievodca**, **Právne informácie a GDPR**.
- Skúšobné prehrávanie hlasov dostupných v prehliadači prostredníctvom Web Speech API (`speechSynthesis`).
- Ukážkový text vybraný zo zoznamu (úryvky z Moby Dick, Pride & Prejudice, A Tale of Two Cities, The Time Machine, Anna Karenina, Mrs Dalloway, *Printre inteligențe*, *Nota Zero*), s ovládaním rýchlosti a výšky tónu a tlačidlom „Zastaviť všetko“.
- Karta „Všetky jazyky“: mriežka jazykov s vyhľadávaním, tlačidlom na vyskúšanie a tlačidlom, ktoré skopíruje príkaz `edge-tts` pre každý jazyk.
- Studio Pro: prehľadové listy pre ElevenLabs, Microsoft Edge TTS, Kokoro TTS, Bark, Google Cloud TTS, Coqui TTS a Amazon Polly (limity, jazyky, formáty, odkaz).
- Sprievodca: vysvetlenie troch úrovní, kritériá výberu hlasu, pracovný postup s `edge-tts`, Audacity a ffmpeg (`loudnorm`), požiadavky ACX/Audible.
- Rozhranie v 16 jazykoch: en, ro, fr, de, es, pt, it, nl, pl, ru, ar, zh, ja, ko, tr, hu.
- Automatický/svetlý/tmavý motív.
- Informačné dialógy (GDPR, cookies, tiráž, prístupnosť, žiadosť o odstránenie atď.).

## Používateľská príručka

1. Otvorte stránku. Jazyk rozhrania sa zistí automaticky; môžete ho zmeniť v zozname „Jazyk“ v hlavičke.
2. Motív prepnite tlačidlom v hlavičke (prepína medzi automatickým, svetlým a tmavým).
3. V časti „Ukážkový text“ vyberte text; upravte „Rýchlosť“ a „Výšku tónu“.
4. V kartách **Starter** a **Storyteller** stlačte ▶ na karte hlasu, aby ste ho počuli (z klávesnice: Tab na tlačidlo ▶, potom Enter alebo medzerník). Odznak „Na zariadení“ označuje lokálne hlasy; tie, ktoré prehliadač/systém dodáva cez sieť, nesú odznak „Online hlas“.
5. V karte **Všetky jazyky** vyhľadajte jazyk a potom stlačte tlačidlo na vyskúšanie alebo tlačidlo, ktoré skopíruje príkaz `edge-tts`.
6. Stlačením „⏹ Zastaviť všetko“ zastavíte prehrávanie.
7. Externé nástroje nájdete v **Studio Pro** a pracovný postup v **Sprievodcovi**.
8. Escape zatvára modálne dialógy.

## Súkromie a sieť

- **Lokálne úložisko:** `localStorage`, kľúče `va_lang` (jazyk) a `va_theme` (motív). Voliteľne kľúč `va_endpoint`, ak ručne nastavíte iné relé TTS.
- **Sieť:** hlasy v kartách Starter a Storyteller bežia lokálne cez Web Speech API (aplikácia upozorňuje, že ak prehliadač interne odosiela text na server, zodpovednosť nesie dodávateľ prehliadača).
- **Výslovný súhlas:** v karte „Všetky jazyky“ (predvolene otvorenej) viditeľné upozornenie vysvetľuje, čo sa odosiela, a online hlasy sa prehrávajú **až po zaškrtnutí** políčka súhlasu („Rozumiem a súhlasím…“). Bez zaškrtnutia sa nič neodosiela (overené: 0 požiadaviek pri načítaní a pri kliknutí bez zaškrtnutia). Zaškrtnutie sa zapamätá v `localStorage` (`va_relay_ok`).
- Pri prehrávaní hlasu z karty „Všetky jazyky“ sa ukážkový text, názov hlasu, rýchlosť a výška tónu odosielajú cez HTTPS (`fetch`) na relé **https://alexio.tf/tts**, ktoré pomocou `edge-tts` vygeneruje zvuk MP3 a vráti ho. **`edge-tts` je neoficiálna knižnica, ktorá používa online službu Microsoft Edge TTS: text sa teda preposiela spoločnosti Microsoft**, ktorá ho spracúva podľa vlastných podmienok (neoficiálne, bez záruky dostupnosti; „bezplatné“ závisí od tejto služby). Podľa poznámky v aplikácii relé text po vybavení požiadavky neuchováva (tvrdenie sa týka autorovho servera a z tohto repozitára sa nedá overiť).
- CSP: `connect-src 'self' https://alexio.tf`. Kľúč `va_endpoint` (alternatívne relé nastavené ručne v `localStorage`) funguje len pre adresy na `alexio.tf`; pre iné relé treba rozšíriť CSP v `index.html`.
- **Upozornenie:** relé generuje zvuk pomocou `edge-tts`, neoficiálneho klienta online služby Microsoft Edge/Azure TTS; je preto pravdepodobné, že sa ukážkový text preposiela aj spoločnosti Microsoft.
- Odkazy na iné stránky (ElevenLabs, GitHub, Hugging Face, Buy Me a Coffee atď.) sú obyčajné hypertextové odkazy, otvárané len po kliknutí.
- Aplikácia neobsahuje analytiku ani registračné formuláre.

## Lokálne spustenie / offline

Stiahnite si `index.html` a otvorte ho v prehliadači. Písma sú súčasťou súboru. Karty Starter a Storyteller fungujú bez internetu, v medziach hlasov nainštalovaných v systéme/prehliadači. Prehrávanie z karty „Všetky jazyky“ vyžaduje internet a prístup na `alexio.tf`.

## História / Zoznam zmien

- 2.0.1 — 2026-10-27: iba text. Poznámka o dátume katalógu (427 hlasov / 141 lokalít, posledná zmena 2026-04-12 podľa gitu, znovu neoverené), poznámka, že zvukové ukážky „budú doplnené“, riadky Stav / Offline. Podrobnosti v CHANGELOG.md.
- 2.0.0 — 2026-10-26: nová karta **Script studio**: napíšte scenár s viacerými postavami (`Name: text`), každej priraďte vlastný hlas, rýchlosť, výšku tónu a hlasitosť, pridajte pauzy a zdôraznenia, vedzte si výslovnostného sprievodcu a uložené štýly, prehrajte ho hlasmi vo svojom zariadení a exportujte projekt (JSON) alebo skript edge-tts + ffmpeg, ktorý zostaví jednu zarovnanú zvukovú stopu na postavu. Samotné prehrávanie sa nenahráva (prehliadače k nemu neposkytujú prístup).
- 1.3.7 — 2026-10-23: na dotykových obrazovkách (`pointer: coarse`) majú tlačidlá hlasov, polia ukážky/vyhľadávania/filtra, tlačidlá motívu a zastavenia a tlačidlá v právnej päte teraz dotykovú plochu 44 px.
- 1.3.5 — 2026-10-22: fff-kit 1.1.4: dotykové plochy a minimálna veľkosť textu; opravené dotykové plochy/text
- 1.3.4 — 2026-10-22: fff-kit 1.1.2: PBKDF2 so 600 000 iteráciami, ochrana proti clickjackingu.
- 1.3.3 — 2026-10-22: Úprava pre mobil pri 360 px: všetok text ≥ 12 px, plochy ≥ 24 px (tablety hlasov, posuvníky, začiarkavacie políčko, odkazy v päte, karty a tlačidlá ≥ 36 px); štítok verzie v päte zosúladený.

- 1.3.2 — 2026-10-22: Doplnené chýbajúce reťazce vo francúzštine, taliančine, španielčine, portugalčine a nemčine (oznámenie o súkromí a súhlas pre online hlasy, počítadlá hlasov, popisy nástrojov v karte Studio); meta popis a popis panela fff-kit teraz sledujú jazyk rozhrania.
- 1.2.0 — 2026-10-18: Nová ukážka v zozname: *Nota Zero* (dve vety z I. dielu).
- 1.1.0 — 2026-10-14: Záloha a označovanie údajov (fff-kit).

- 1.0.0 — 2026-10-12: verzia a dátum poslednej aktualizácie sa zobrazujú v aplikácii
- Kolo 7: odstránené nepodložené tvrdenie, že nástroje Studio Pro vytvárajú zvuk „nerozoznateľný od profesionálneho rozprávania“ (a „vysielacej kvality“) vo všetkých 15 jazykoch — text teraz uvádza, že prirodzenosť sa líši hlas od hlasu, a odporúča počúvať ukážky; prázdny stav v kartách Starter/Storyteller (bez lokálnych hlasov) má teraz tlačidlo „→ Všetky jazyky“, ktoré vedie priamo k online hlasom.
- Hlasy prehliadača, ktoré nie sú lokálne (`localService = false`), dostávajú odznak „Online hlas“ (preložený do 15 jazykov), takže je jasné, kedy text môže odísť dodávateľovi prehliadača; karta hlasu už nie je `role="button"` s tlačidlom ▶ vo vnútri (porušenie axe „nested-interactive“, viditeľné len ak hlasy existujú) a zaostriteľným ovládacím prvkom je tlačidlo ▶; CSP: `script-src` podľa hashu SHA-256 (2 skripty), bez `'unsafe-inline'`.
- Odstránených všetkých 44 inline obslužných rutín (`onclick`/`oninput`/`onchange`); akcie teraz používajú atribúty `data-click`/`data-input`/`data-change`/`data-overlay` a delegované poslucháče.
- Ak nie je k dispozícii žiadny lokálny hlas (ani po 5 s), stránky Starter/Storyteller teraz zobrazia výslovný prázdny stav, vo všetkých 15 jazykoch, odkazujúci na kartu „Všetky jazyky“, namiesto „Načítavajú sa hlasy…“.
- Marketingové texty zmiernené: „The gold standard“ → „A leading commercial service“, „Unlimited (unofficial)“ → „No published limit (unofficial)“.
- Miniaplikácia podpory je orientačný bod `complementary`; axe-core: 0 porušení pri 1280 a 360 px. Sieťová časť README bola opravená (aktuálne CSP: `connect-src 'self' https://alexio.tf`).

## Licencia

MIT — pozri súbor LICENSE

## Audit

2026-10-10: overený počet hlasov (427) a jazykov (141) na stránke; jediná externá požiadavka je `POST https://alexio.tf/tts` na akciu používateľa; opravený kontrast a skrytý zaostriteľný prvok. Stránka neponúka obsadzovanie postáv ani SSML.

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf
