# VoiceAtelier

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · **Hrvatski** · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzija:** 2.2.3 · **Zadnje ažuriranje:** 2026-11-22

**Status:** stabilna (2.1.0). Katalog glasova zadnji je put promijenjen u repozitoriju 2026-04-12 i nije ponovno provjeren prema trenutnom popisu edge-tts. Zvučni uzorci po glasovima: bit će dodani.

**Izvan mreže:** djelomično. Sučelje, katalog i Script studio (s glasovima instaliranima na vašem uređaju) rade izvan mreže nakon prvog posjeta (service worker); kartica „Svi jezici” zahtijeva mrežnu vezu s relejem i isključena je dok se za nju ne odlučite.

Jezici sučelja: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar** + još 8

Katalog i vodič kroz besplatne neuronske glasove za zvučne knjige, u jednoj HTML datoteci.

**Uživo:** https://chiuta.github.io/VoiceAtelier/

![Snimka zaslona](screenshot.en.png)

## Što je to

VoiceAtelier je aplikacija u jednoj datoteci `index.html` koja predstavlja glasove za sintezu govora koji se mogu besplatno koristiti za naraciju zvučnih knjiga. Sučelje navodi 427 neuronskih glasova na 141 jeziku, organiziranih po razinama (Starter, Storyteller, Svi jezici, Studio Pro), i uključuje vodič kroz radni tijek za dugu naraciju.

## Značajke

- Šest odjeljaka (kartica): **Starter**, **Storyteller**, **Svi jezici**, **Studio Pro**, **Vodič**, **Pravne informacije i GDPR**.
- Probno slušanje glasova dostupnih u pregledniku putem Web Speech API-ja (`speechSynthesis`).
- Uzorak teksta koji se bira s popisa (odlomci iz Moby Dick, Pride & Prejudice, A Tale of Two Cities, The Time Machine, Anna Karenina, Mrs Dalloway, *Printre inteligențe*, *Nota Zero*), s kontrolama brzine i visine tona te gumbom „Zaustavi sve”.
- Kartica „Svi jezici”: mreža jezika s pretraživanjem, gumbom za probu i gumbom koji kopira naredbu `edge-tts` za svaki jezik.
- Studio Pro: pregledni listovi za ElevenLabs, Microsoft Edge TTS, Kokoro TTS, Bark, Google Cloud TTS, Coqui TTS i Amazon Polly (ograničenja, jezici, formati, poveznica).
- Vodič: objašnjenje triju razina, kriteriji za odabir glasa, radni tijek s `edge-tts`, Audacity i ffmpeg (`loudnorm`), zahtjevi ACX/Audible.
- Sučelje na 16 jezika: en, ro, fr, de, es, pt, it, nl, pl, ru, ar, zh, ja, ko, tr, hu.
- Automatska/svijetla/tamna tema.
- Informacijski dijalozi (GDPR, kolačići, impressum, pristupačnost, zahtjev za uklanjanje itd.).

## Korisnički vodič

1. Otvorite stranicu. Jezik sučelja prepoznaje se automatski; možete ga promijeniti na popisu „Jezik” u zaglavlju.
2. Temu promijenite gumbom u zaglavlju (izmjenjuje automatsku, svijetlu i tamnu).
3. Odaberite tekst iz „Uzorak teksta”; podesite „Brzinu” i „Visinu tona”.
4. U karticama **Starter** i **Storyteller** pritisnite ▶ na kartici glasa da biste ga čuli (s tipkovnice: Tab do gumba ▶, zatim Enter ili Space). Oznaka „Na uređaju” označava lokalne glasove; oni koje preglednik/sustav isporučuje putem mreže nose oznaku „Mrežni glas”.
5. U kartici **Svi jezici** potražite jezik, zatim pritisnite gumb za probu ili gumb koji kopira naredbu `edge-tts`.
6. Pritisnite „⏹ Zaustavi sve” da zaustavite reprodukciju.
7. Pogledajte **Studio Pro** za vanjske alate i **Vodič** za radni tijek.
8. Escape zatvara modalne dijaloge.

## Privatnost i mreža

- **Lokalna pohrana:** `localStorage`, ključevi `va_lang` (jezik) i `va_theme` (tema). Po želji ključ `va_endpoint` ako ručno postavite drugi TTS relej.
- **Mreža:** glasovi u karticama Starter i Storyteller rade lokalno putem Web Speech API-ja (aplikacija napominje da, ako preglednik interno šalje tekst poslužitelju, odgovornost je na proizvođaču preglednika).
- **Izričit pristanak:** u kartici „Svi jezici” (zadano otvorenoj) vidljivo upozorenje objašnjava što se šalje, a mrežni glasovi reproduciraju se **tek nakon što označite** okvir za pristanak („Razumijem i slažem se…”). Bez oznake ništa se ne šalje (provjereno: 0 zahtjeva pri učitavanju i pri kliku bez oznake). Oznaka se pamti u `localStorage` (`va_relay_ok`).
- Kada se reproducira glas iz kartice „Svi jezici”, uzorak teksta, naziv glasa, brzina i visina tona šalju se putem HTTPS-a (`fetch`) releju **https://alexio.tf/tts**, koji pomoću `edge-tts` generira MP3 zvuk i vraća ga. **`edge-tts` je neslužbena biblioteka koja koristi mrežnu uslugu Microsoft Edge TTS: tekst se stoga prosljeđuje tvrtki Microsoft**, koja ga obrađuje prema vlastitim uvjetima (neslužbeno, bez jamstva dostupnosti; „besplatno” ovisi o toj usluzi). Prema napomeni u aplikaciji, relej ne čuva tekst nakon zahtjeva (tvrdnja se odnosi na autorov poslužitelj i ne može se provjeriti iz ovog repozitorija).
- CSP: `connect-src 'self' https://alexio.tf`. Ključ `va_endpoint` (alternativni relej ručno postavljen u `localStorage`) radi samo za adrese na `alexio.tf`; za drugi relej treba proširiti CSP u `index.html`.
- **Upozorenje:** relej generira zvuk pomoću `edge-tts`, neslužbenog klijenta za mrežnu uslugu Microsoft Edge/Azure TTS; stoga je vjerojatno da se uzorak teksta prosljeđuje i tvrtki Microsoft.
- Poveznice na druga web-mjesta (ElevenLabs, GitHub, Hugging Face, Buy Me a Coffee itd.) obične su hiperveze, otvaraju se samo klikom.
- Aplikacija ne sadrži analitiku ni obrasce za registraciju.

## Pokretanje lokalno / izvan mreže

Preuzmite `index.html` i otvorite ga u pregledniku. Fontovi su uključeni u datoteku. Kartice Starter i Storyteller rade bez interneta, u granicama glasova instaliranih u sustavu/pregledniku. Reprodukcija iz kartice „Svi jezici” zahtijeva internet i pristup `alexio.tf`.

## Povijest / Popis promjena

- 2.0.1 — 2026-10-27: samo tekst. Napomena o datumu kataloga (427 glasova / 141 lokalitet, zadnja promjena 2026-04-12 prema gitu, nije ponovno provjereno), napomena da su zvučni uzorci „bit će dodani”, retci Status / Izvan mreže. Pojedinosti u CHANGELOG.md.
- 2.0.0 — 2026-10-26: nova kartica **Script studio**: napišite scenarij s više likova (`Name: text`), svakome dodijelite vlastiti glas, brzinu, visinu tona i glasnoću, dodajte stanke i naglaske, vodite vodič za izgovor i spremljene stilove, reproducirajte ga glasovima na svom uređaju te izvezite projekt (JSON) ili skriptu edge-tts + ffmpeg koja gradi jednu poravnatu zvučnu stazu po liku. Sama reprodukcija se ne snima (preglednici ne daju pristup njoj).
- 1.3.7 — 2026-10-23: na zaslonima osjetljivima na dodir (`pointer: coarse`) gumbi glasova, polja uzorka/pretrage/filtra, gumbi teme i zaustavljanja te gumbi u pravnom podnožju sada imaju dodirnu površinu od 44 px.
- 1.3.5 — 2026-10-22: fff-kit 1.1.4: dodirne površine i minimalna veličina teksta; ispravljene dodirne površine/tekst
- 1.3.4 — 2026-10-22: fff-kit 1.1.2: PBKDF2 sa 600 000 iteracija, zaštita od clickjackinga.
- 1.3.3 — 2026-10-22: Prolaz za mobilne uređaje na 360 px: sav tekst ≥ 12 px, površine ≥ 24 px (pločice glasova, klizači, potvrdni okvir, poveznice u podnožju, kartice i gumbi ≥ 36 px); oznaka verzije u podnožju usklađena.

- 1.3.2 — 2026-10-22: Dodani nedostajući nizovi na francuskom, talijanskom, španjolskom, portugalskom i njemačkom (obavijest o privatnosti i pristanak za mrežne glasove, brojači glasova, opisi alata u kartici Studio); meta opis i opis ploče fff-kit sada prate jezik sučelja.
- 1.2.0 — 2026-10-18: Novi uzorak na popisu: *Nota Zero* (dvije rečenice iz I. sveska).
- 1.1.0 — 2026-10-14: Sigurnosna kopija i označavanje podataka (fff-kit).

- 1.0.0 — 2026-10-12: verzija i datum zadnjeg ažuriranja prikazuju se u aplikaciji
- Krug 7: uklonjena je nepotkrijepljena tvrdnja da alati Studio Pro stvaraju zvuk „neprepoznatljiv od profesionalne naracije” (i „emitersku kvalitetu”) na svih 15 jezika — tekst sada kaže da se prirodnost razlikuje od glasa do glasa i preporučuje slušanje uzoraka; prazno stanje u karticama Starter/Storyteller (nema lokalnih glasova) sada ima gumb „→ Svi jezici” koji vodi izravno do mrežnih glasova.
- Glasovi preglednika koji nisu lokalni (`localService = false`) dobivaju oznaku „Mrežni glas” (prevedenu na 15 jezika), pa je jasno kada tekst može otići proizvođaču preglednika; kartica glasa više nije `role="button"` s gumbom ▶ unutra (povreda axe „nested-interactive”, vidljiva samo kad glasovi postoje), a gumb ▶ je kontrola koja prima fokus; CSP: `script-src` po SHA-256 hashu (2 skripte), bez `'unsafe-inline'`.
- Uklonjeno je svih 44 inline rukovatelja (`onclick`/`oninput`/`onchange`); radnje sada koriste atribute `data-click`/`data-input`/`data-change`/`data-overlay` i delegirane slušatelje.
- Ako uopće nema lokalnog glasa (čak ni nakon 5 s), stranice Starter/Storyteller sada prikazuju izričito prazno stanje, na svih 15 jezika, koje upućuje na karticu „Svi jezici”, umjesto „Učitavanje glasova…”.
- Ublaženi marketinški tekstovi: „The gold standard” → „A leading commercial service”, „Unlimited (unofficial)” → „No published limit (unofficial)”.
- Widget za podršku je orijentir `complementary`; axe-core: 0 povreda na 1280 i 360 px. Mrežni odjeljak README-a ispravljen je (trenutni CSP: `connect-src 'self' https://alexio.tf`).

## Licencija

MIT — pogledajte datoteku LICENSE

## Revizija

2026-10-10: provjeren je broj glasova (427) i jezika (141) na stranici; jedini vanjski zahtjev je `POST https://alexio.tf/tts` na radnju korisnika; ispravljeni su kontrast i skriveni element koji prima fokus. Stranica ne nudi podjelu uloga po likovima niti SSML.

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf
