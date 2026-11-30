# VoiceAtelier

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · **Čeština** · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verze:** 2.2.3 · **Naposledy aktualizováno:** 2026-11-22

**Stav:** stabilní (2.1.0). Katalog hlasů byl v repozitáři naposledy změněn 2026-04-12 a nebyl znovu ověřen podle aktuálního seznamu edge-tts. Zvukové ukázky jednotlivých hlasů: budou doplněny.

**Offline:** částečně. Rozhraní, katalog a Script studio (s hlasy nainstalovanými ve vašem zařízení) fungují offline po první návštěvě (service worker); karta „Všechny jazyky“ vyžaduje síťové připojení k relé a je vypnutá, dokud se pro ni nerozhodnete.

Jazyky rozhraní: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar** + dalších 8

Katalog a průvodce bezplatnými neuronovými hlasy pro audioknihy v jediném souboru HTML.

**Živě:** https://chiuta.github.io/VoiceAtelier/

![Snímek obrazovky](screenshot.en.png)

## Co to je

VoiceAtelier je aplikace v jediném souboru `index.html`, která představuje hlasy pro syntézu řeči, jež lze zdarma použít k namluvení audioknih. Rozhraní uvádí 427 neuronových hlasů ve 141 jazycích, uspořádaných do úrovní (Starter, Storyteller, Všechny jazyky, Studio Pro), a obsahuje průvodce pracovním postupem pro dlouhé vyprávění.

## Funkce

- Šest sekcí (karet): **Starter**, **Storyteller**, **Všechny jazyky**, **Studio Pro**, **Průvodce**, **Právní informace a GDPR**.
- Zkušební přehrávání hlasů dostupných v prohlížeči prostřednictvím Web Speech API (`speechSynthesis`).
- Ukázkový text vybíraný ze seznamu (úryvky z Moby Dick, Pride & Prejudice, A Tale of Two Cities, The Time Machine, Anna Karenina, Mrs Dalloway, *Printre inteligențe*, *Nota Zero*), s ovládáním rychlosti a výšky tónu a tlačítkem „Zastavit vše“.
- Karta „Všechny jazyky“: mřížka jazyků s vyhledáváním, tlačítkem pro vyzkoušení a tlačítkem, které zkopíruje příkaz `edge-tts` pro každý jazyk.
- Studio Pro: přehledové listy pro ElevenLabs, Microsoft Edge TTS, Kokoro TTS, Bark, Google Cloud TTS, Coqui TTS a Amazon Polly (limity, jazyky, formáty, odkaz).
- Průvodce: vysvětlení tří úrovní, kritéria výběru hlasu, pracovní postup s `edge-tts`, Audacity a ffmpeg (`loudnorm`), požadavky ACX/Audible.
- Rozhraní v 16 jazycích: en, ro, fr, de, es, pt, it, nl, pl, ru, ar, zh, ja, ko, tr, hu.
- Automatický/světlý/tmavý motiv.
- Informační dialogy (GDPR, cookies, tiráž, přístupnost, žádost o odstranění atd.).

## Uživatelská příručka

1. Otevřete stránku. Jazyk rozhraní se zjistí automaticky; můžete jej změnit v seznamu „Jazyk“ v záhlaví.
2. Motiv přepnete tlačítkem v záhlaví (přepíná mezi automatickým, světlým a tmavým).
3. V části „Ukázkový text“ vyberte text; upravte „Rychlost“ a „Výšku tónu“.
4. V kartách **Starter** a **Storyteller** stiskněte ▶ na kartě hlasu, abyste jej uslyšeli (z klávesnice: Tab na tlačítko ▶, pak Enter nebo mezerník). Štítek „Na zařízení“ označuje místní hlasy; ty, které prohlížeč/systém dodává přes síť, nesou štítek „Online hlas“.
5. V kartě **Všechny jazyky** vyhledejte jazyk a poté stiskněte tlačítko pro vyzkoušení nebo tlačítko, které zkopíruje příkaz `edge-tts`.
6. Stisknutím „⏹ Zastavit vše“ přehrávání zastavíte.
7. Externí nástroje najdete v **Studio Pro** a pracovní postup v **Průvodci**.
8. Escape zavírá modální dialogy.

## Soukromí a síť

- **Místní úložiště:** `localStorage`, klíče `va_lang` (jazyk) a `va_theme` (motiv). Volitelně klíč `va_endpoint`, pokud ručně nastavíte jiné relé TTS.
- **Síť:** hlasy v kartách Starter a Storyteller běží lokálně přes Web Speech API (aplikace upozorňuje, že pokud prohlížeč interně odesílá text na server, odpovědnost nese dodavatel prohlížeče).
- **Výslovný souhlas:** v kartě „Všechny jazyky“ (ve výchozím stavu otevřené) viditelné upozornění vysvětluje, co se odesílá, a online hlasy se přehrávají **až po zaškrtnutí** pole souhlasu („Rozumím a souhlasím…“). Bez zaškrtnutí se nic neodesílá (ověřeno: 0 požadavků při načtení a při kliknutí bez zaškrtnutí). Zaškrtnutí se pamatuje v `localStorage` (`va_relay_ok`).
- Při přehrávání hlasu z karty „Všechny jazyky“ se ukázkový text, název hlasu, rychlost a výška tónu odesílají přes HTTPS (`fetch`) na relé **https://alexio.tf/tts**, které pomocí `edge-tts` vygeneruje zvuk MP3 a vrátí jej. **`edge-tts` je neoficiální knihovna, která používá online službu Microsoft Edge TTS: text se tedy předává společnosti Microsoft**, která jej zpracovává podle vlastních podmínek (neoficiální, bez záruky dostupnosti; „zdarma“ závisí na této službě). Podle poznámky v aplikaci relé text po vyřízení požadavku neuchovává (tvrzení se týká autorova serveru a z tohoto repozitáře jej nelze ověřit).
- CSP: `connect-src 'self' https://alexio.tf`. Klíč `va_endpoint` (alternativní relé nastavené ručně v `localStorage`) funguje jen pro adresy na `alexio.tf`; pro jiné relé je třeba rozšířit CSP v `index.html`.
- **Upozornění:** relé generuje zvuk pomocí `edge-tts`, neoficiálního klienta online služby Microsoft Edge/Azure TTS; je proto pravděpodobné, že se ukázkový text předává i společnosti Microsoft.
- Odkazy na jiné weby (ElevenLabs, GitHub, Hugging Face, Buy Me a Coffee atd.) jsou obyčejné hypertextové odkazy, otevírané pouze po kliknutí.
- Aplikace neobsahuje analytiku ani registrační formuláře.

## Spuštění lokálně / offline

Stáhněte si `index.html` a otevřete jej v prohlížeči. Písma jsou součástí souboru. Karty Starter a Storyteller fungují bez internetu, v mezích hlasů nainstalovaných v systému/prohlížeči. Přehrávání z karty „Všechny jazyky“ vyžaduje internet a přístup na `alexio.tf`.

## Historie / Seznam změn

- 2.0.1 — 2026-10-27: pouze text. Poznámka o datu katalogu (427 hlasů / 141 lokalit, poslední změna 2026-04-12 podle gitu, znovu neověřeno), poznámka, že zvukové ukázky „budou doplněny“, řádky Stav / Offline. Podrobnosti v CHANGELOG.md.
- 2.0.0 — 2026-10-26: nová karta **Script studio**: napište scénář s více postavami (`Name: text`), každé přiřaďte vlastní hlas, rychlost, výšku tónu a hlasitost, přidejte pauzy a zdůraznění, veďte si výslovnostního průvodce a uložené styly, přehrajte jej hlasy ve svém zařízení a exportujte projekt (JSON) nebo skript edge-tts + ffmpeg, který sestaví jednu zarovnanou zvukovou stopu na postavu. Samotné přehrávání se nenahrává (prohlížeče k němu neposkytují přístup).
- 1.3.7 — 2026-10-23: na dotykových obrazovkách (`pointer: coarse`) mají tlačítka hlasů, pole ukázky/hledání/filtru, tlačítka motivu a zastavení a tlačítka v právní patičce nyní dotykovou plochu 44 px.
- 1.3.5 — 2026-10-22: fff-kit 1.1.4: dotykové plochy a minimální velikost textu; opraveny dotykové plochy/text
- 1.3.4 — 2026-10-22: fff-kit 1.1.2: PBKDF2 se 600 000 iteracemi, ochrana proti clickjackingu.
- 1.3.3 — 2026-10-22: Průchod pro mobily při 360 px: veškerý text ≥ 12 px, plochy ≥ 24 px (pilulky hlasů, posuvníky, zaškrtávací pole, odkazy v patičce, karty a tlačítka ≥ 36 px); štítek verze v patičce sladěn.

- 1.3.2 — 2026-10-22: Doplněny chybějící řetězce ve francouzštině, italštině, španělštině, portugalštině a němčině (oznámení o soukromí a souhlas pro online hlasy, počítadla hlasů, popisy nástrojů v kartě Studio); meta popis a popis panelu fff-kit nyní sledují jazyk rozhraní.
- 1.2.0 — 2026-10-18: Nová ukázka v seznamu: *Nota Zero* (dvě věty z I. dílu).
- 1.1.0 — 2026-10-14: Záloha a označování dat (fff-kit).

- 1.0.0 — 2026-10-12: verze a datum poslední aktualizace se zobrazují v aplikaci
- Kolo 7: odstraněno nepodložené tvrzení, že nástroje Studio Pro vytvářejí zvuk „k nerozeznání od profesionálního vyprávění“ (a „vysílací kvality“) ve všech 15 jazycích — text nyní uvádí, že přirozenost se liší hlas od hlasu, a doporučuje poslech ukázek; prázdný stav v kartách Starter/Storyteller (bez místních hlasů) má nyní tlačítko „→ Všechny jazyky“, které vede přímo k online hlasům.
- Hlasy prohlížeče, které nejsou místní (`localService = false`), dostávají štítek „Online hlas“ (přeložený do 15 jazyků), takže je jasné, kdy může text odejít dodavateli prohlížeče; karta hlasu již není `role="button"` s tlačítkem ▶ uvnitř (porušení axe „nested-interactive“, viditelné jen když hlasy existují) a zaostřitelným ovládacím prvkem je tlačítko ▶; CSP: `script-src` podle hashe SHA-256 (2 skripty), bez `'unsafe-inline'`.
- Odstraněno všech 44 inline obslužných rutin (`onclick`/`oninput`/`onchange`); akce nyní používají atributy `data-click`/`data-input`/`data-change`/`data-overlay` a delegované posluchače.
- Pokud není k dispozici žádný místní hlas (ani po 5 s), stránky Starter/Storyteller nyní zobrazí výslovný prázdný stav, ve všech 15 jazycích, odkazující na kartu „Všechny jazyky“, místo „Načítání hlasů…“.
- Marketingové texty zmírněny: „The gold standard“ → „A leading commercial service“, „Unlimited (unofficial)“ → „No published limit (unofficial)“.
- Widget podpory je orientační bod `complementary`; axe-core: 0 porušení při 1280 a 360 px. Síťová část README byla opravena (aktuální CSP: `connect-src 'self' https://alexio.tf`).

## Licence

MIT — viz soubor LICENSE

## Audit

2026-10-10: ověřen počet hlasů (427) a jazyků (141) na stránce; jediný externí požadavek je `POST https://alexio.tf/tts` na akci uživatele; opraven kontrast a skrytý zaostřitelný prvek. Stránka nenabízí obsazování postav ani SSML.

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf
