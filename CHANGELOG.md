# Jurnal de modificări

## 2.3.0 — 2026-12-26

- Actualizare automată v2: bara „Este disponibilă o versiune nouă” apare în cele 8 limbi ale interfeței, versiunea nouă se caută la deschidere și la revenirea în filă, iar orice republicare a paginii (nu doar schimbarea numărului de versiune) e detectată; pagina se reîncarcă doar după „Actualizează”.
- Data afișată lângă versiune (în pagină / în copia de siguranță) rămăsese la o lansare veche: aliniată cu `last-updated`.

## 2.2.5 — 2026-12-13

- SEO: canonical către domeniul propriu, Open Graph/Twitter, JSON-LD WebApplication, robots.txt, sitemap.xml; PromptVault/TranslateHub/VoiceAtelier: hreflang și JSON-LD aliniate la domeniul real.

## 2.2.4 — 2026-11-30

fff-kit 1.8.2 + fff-texturi 1.2.0: bara de distribuire strânsă implicit pe orice ecran; «Buy Me a Coffee» apare după câteva minute de utilizare activă, fără să acopere alte elemente; contrast garantat (WCAG) pentru textul de pe texturile fractale.

## 2.2.3 — 2026-11-20

- fff-kit 1.8.1: când `localStorage`/`sessionStorage` aruncă sau lipsesc (cookie-uri și date de site blocate, WebView fără stocare, `<iframe sandbox>`), kitul pune în loc o stocare în memorie, iar pagina pornește în loc să se oprească; datele nu se păstrează după închiderea paginii
- fff-kit 1.8.1: ghidajul care mărește controalele mici la 44 px măsoară acum și lățimea corpului paginii și a părintelui, deci un rând de butoane nu mai poate ieși din ecran (grupul rămâne neatins când mărirea l-ar depăși)

## 2.2.2 — 2026-11-17

- Compatibilitate cu browsere mai vechi (Chrome/Edge 55+, Firefox 52+, Safari 10.1+/iOS 10.3+): kitul 1.8.0 aduce stratul de compatibilitate (rezerve pentru API-urile care lipsesc în motoarele vechi), iar sintaxa JavaScript mai nouă decât ES2017 a fost înlocuită cu forme echivalente acolo unde exista; expresiile regulate noi și `import()` trec prin rezerve. Fără modificări de funcționalitate intenționate. Verificat cu parser ES2017 și într-un motor vechi simulat, nu pe dispozitive reale.

## 2.2.1 — 2026-11-15

- Nou: butoane de distribuire pe rețele sociale (vertical, pe marginea din stânga; fără scripturi externe, doar linkuri deschise la clic); bara de zoom cu lupă și „potrivire ecran” revine pe marginea din dreapta, centrată pe verticală; corectat afișarea suprapusă la zoom mare (panourile cu înălțimi în vh/vw nu mai ies din ecran).

## 2.2.0 — 2026-11-15

- Nou: accesibilitate pe toate ecranele — butonul „Aa” (mărimea textului, contrast ridicat, fără animații, text lizibil, linkuri subliniate, citire cu voce), săgeata „Înapoi sus” și „Sari la conținut”; fereastra se potrivește mereu ecranului; zoom-ul cu lupă și „potrivire ecran” stau acum pe marginea din stânga (fff-kit 1.6.0).

## 2.1.7 — 2026-11-15

- Nou: texturi fractale hiper-detaliate (fff-texturi 1.1.2) — fundalul și suprafețele mari (carduri, panouri, antete, butoane; filele și dialogurile ascunse la încărcare, când se deschid) primesc un material generat local (WebGL2, fără rețea și fără imagini), care se repetă fără cusătură; culorile aplicației rămân ale ei. Se oprește din dialogul „Transparență” sau cu `?notex=1`.

## 2.1.0 — 2026-11-02 (reîmprospătare kit)

- Nou (kit): **Sincronizare între dispozitive** (`FFF.sync`) — în dialogul «Transparență» (clic pe versiune → Copie de siguranță): conectezi două dispozitive direct (WebRTC, cod/QR, fără server și fără cont) și își schimbă datele aplicației; cea mai recentă valoare câștigă, secretele (chei API, parole) nu se trimit, ștergerile nu se propagă. Aplicarea trece prin importul kitului (confirmare, chei permise, rollback).
- Nou (kit): **Istoric local — «mașina timpului»** (`FFF.history`) — instantanee automate ale datelor (IndexedDB, fără secrete), diferență față de starea curentă și restaurare reversibilă; «Șterge datele aplicației» șterge și istoricul.
- Module adăugate: `qr`, `p2p`, `sync`, `history` (+~140 KB). Versiunea aplicației nu se schimbă.

## 2.1.0 — 2026-10-27

### Corectat
- Amazon Polly: textul „excepțional pentru română" corectat în toate limbile — documentația AWS listează pentru română o singură voce (Carmen), doar pe motorul Standard.

### Adăugat
- Nota despre catalogul de voci (427 de voci, 141 de localizări, circa 77 de limbi de bază, ultima modificare în depozit 2026-04-12 din istoricul git, **nereverificată** față de edge-tts) și nota „eșantioane audio pre-înregistrate: de adăugat” sunt acum disponibile și în **fr, de, es, pt, it, hu** (traducere automată, neverificată de vorbitori nativi); înainte cădeau pe engleză. Limbile fără dicționar complet (nl, pl, ru, ar, zh, ja, ko, tr) rămân pe engleză.
- Test nou `tests/catalog-note.test.mjs` (24 de verificări): cifrele și data apar în fiecare limbă, textul diferă de engleză, 0 cereri de rețea.

### Neimplementat (rămâne „de adăugat” / „de verificat”)
- **Eșantioane audio pre-înregistrate** ale vocilor din catalog: ar cere generare prin relay (rețea) sau fișiere audio în depozit; nu se pot genera local, iar un eșantion făcut cu vocea browserului ar fi o voce diferită de cea din catalog (înșelător). Aplicația deja redă textul de probă cu vocea însăși.
- Reverificarea catalogului față de lista curentă edge-tts (fără acces la serviciu din mediul de lucru).

## 2.0.1 — 2026-10-27

Recenzie 2026-10-27. Doar text, fără funcții noi.

### Adăugat
- Notă în aplicație (RO/EN; celelalte limbi folosesc engleza) despre catalogul de voci: 427 de voci, 141 de localizări (circa 77 de limbi de bază), ultima modificare în depozit la 2026-04-12 (data din istoricul git, nedeclarată în cod), neverificat față de lista curentă edge-tts.
- Mențiune explicită: eșantioanele audio pre-înregistrate pe voce sunt „de adăugat”.
- Linii „Stare” și „Offline” în README.

### Neschimbat
- Nimic șters; fără dependențe noi.

Istoricul anterior (până la 2.0.0, 2026-10-26) este în secțiunea „Istoric / Changelog” din README.md.
