# VoiceAtelier

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · **Polski** · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Wersja:** 2.2.3 · **Ostatnia aktualizacja:** 2026-11-22

**Status:** stabilna (2.1.0). Katalog głosów był ostatnio zmieniany w repozytorium 2026-04-12 i nie został ponownie sprawdzony z aktualną listą edge-tts. Próbki dźwiękowe poszczególnych głosów: do dodania.

**Offline:** częściowo. Interfejs, katalog i Script studio (z głosami zainstalowanymi na urządzeniu) działają offline po pierwszej wizycie (service worker); karta „Wszystkie języki” wymaga połączenia sieciowego z przekaźnikiem i jest wyłączona, dopóki jej nie włączysz.

Języki interfejsu: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar** + 8 kolejnych

Katalog i przewodnik po darmowych głosach neuronowych do audiobooków, w jednym pliku HTML.

**Na żywo:** https://chiuta.github.io/VoiceAtelier/

![Zrzut ekranu](screenshot.en.png)

## Czym jest

VoiceAtelier to aplikacja w jednym pliku `index.html`, która prezentuje głosy syntezy mowy możliwe do bezpłatnego użycia do narracji audiobooków. Interfejs podaje 427 głosów neuronowych w 141 językach, uporządkowanych w poziomy (Starter, Storyteller, Wszystkie języki, Studio Pro), i zawiera przewodnik po przebiegu pracy przy długiej narracji.

## Funkcje

- Sześć sekcji (kart): **Starter**, **Storyteller**, **Wszystkie języki**, **Studio Pro**, **Przewodnik**, **Informacje prawne i RODO**.
- Próbne odtwarzanie głosów dostępnych w przeglądarce za pomocą Web Speech API (`speechSynthesis`).
- Przykładowy tekst wybierany z listy (fragmenty z Moby Dick, Pride & Prejudice, A Tale of Two Cities, The Time Machine, Anna Karenina, Mrs Dalloway, *Printre inteligențe*, *Nota Zero*), z regulacją szybkości i wysokości głosu oraz przyciskiem „Zatrzymaj wszystko”.
- Karta „Wszystkie języki”: siatka języków z wyszukiwaniem, przyciskiem próby i przyciskiem kopiującym polecenie `edge-tts` dla każdego języka.
- Studio Pro: karty przeglądowe ElevenLabs, Microsoft Edge TTS, Kokoro TTS, Bark, Google Cloud TTS, Coqui TTS i Amazon Polly (limity, języki, formaty, link).
- Przewodnik: wyjaśnienie trzech poziomów, kryteria wyboru głosu, przebieg pracy z `edge-tts`, Audacity i ffmpeg (`loudnorm`), wymagania ACX/Audible.
- Interfejs w 16 językach: en, ro, fr, de, es, pt, it, nl, pl, ru, ar, zh, ja, ko, tr, hu.
- Motyw automatyczny/jasny/ciemny.
- Okna informacyjne (RODO, pliki cookie, impressum, dostępność, zgłoszenie usunięcia itd.).

## Instrukcja użytkownika

1. Otwórz stronę. Język interfejsu jest wykrywany automatycznie; możesz go zmienić na liście „Język” w nagłówku.
2. Przełącz motyw przyciskiem w nagłówku (przełącza między automatycznym, jasnym i ciemnym).
3. Wybierz tekst z „Przykładowy tekst”; ustaw „Szybkość” i „Wysokość głosu”.
4. W kartach **Starter** i **Storyteller** naciśnij ▶ na karcie głosu, aby go usłyszeć (z klawiatury: Tab do przycisku ▶, następnie Enter lub spacja). Odznaka „Na urządzeniu” oznacza głosy lokalne; te dostarczane przez przeglądarkę/system przez sieć mają odznakę „Głos online”.
5. W karcie **Wszystkie języki** wyszukaj język, a następnie naciśnij przycisk próby lub przycisk kopiujący polecenie `edge-tts`.
6. Naciśnij „⏹ Zatrzymaj wszystko”, aby zatrzymać odtwarzanie.
7. Zobacz **Studio Pro** (narzędzia zewnętrzne) i **Przewodnik** (przebieg pracy).
8. Escape zamyka okna modalne.

## Prywatność i sieć

- **Pamięć lokalna:** `localStorage`, klucze `va_lang` (język) i `va_theme` (motyw). Opcjonalnie klucz `va_endpoint`, jeśli ręcznie ustawisz inny przekaźnik TTS.
- **Sieć:** głosy w kartach Starter i Storyteller działają lokalnie przez Web Speech API (aplikacja zaznacza, że jeśli przeglądarka wewnętrznie wysyła tekst na serwer, odpowiedzialność leży po stronie producenta przeglądarki).
- **Wyraźna zgoda:** w karcie „Wszystkie języki” (domyślnie otwartej) widoczne ostrzeżenie wyjaśnia, co jest wysyłane, a głosy online są odtwarzane **dopiero po zaznaczeniu** pola zgody („Rozumiem i zgadzam się…”). Bez zaznaczenia nic nie jest wysyłane (zweryfikowano: 0 żądań przy ładowaniu i przy kliknięciu bez zaznaczenia). Zaznaczenie jest zapamiętywane w `localStorage` (`va_relay_ok`).
- Gdy odtwarzany jest głos z karty „Wszystkie języki”, przykładowy tekst, nazwa głosu, szybkość i wysokość są wysyłane przez HTTPS (`fetch`) do przekaźnika **https://alexio.tf/tts**, który generuje dźwięk MP3 za pomocą `edge-tts` i go zwraca. **`edge-tts` to nieoficjalna biblioteka korzystająca z usługi online Microsoft Edge TTS: tekst jest więc przekazywany firmie Microsoft**, która przetwarza go na własnych warunkach (nieoficjalnie, bez gwarancji dostępności; „bezpłatne” zależy od tej usługi). Według uwagi w aplikacji przekaźnik nie przechowuje tekstu po obsłużeniu żądania (twierdzenie dotyczy serwera autora i nie można go zweryfikować na podstawie tego repozytorium).
- CSP: `connect-src 'self' https://alexio.tf`. Klucz `va_endpoint` (alternatywny przekaźnik ustawiony ręcznie w `localStorage`) działa tylko dla adresów w `alexio.tf`; dla innego przekaźnika trzeba rozszerzyć CSP w `index.html`.
- **Ostrzeżenie:** przekaźnik generuje dźwięk za pomocą `edge-tts`, nieoficjalnego klienta usługi online Microsoft Edge/Azure TTS; jest więc prawdopodobne, że przykładowy tekst jest przekazywany także firmie Microsoft.
- Odnośniki do innych witryn (ElevenLabs, GitHub, Hugging Face, Buy Me a Coffee itd.) to zwykłe hiperłącza, otwierane tylko po kliknięciu.
- Aplikacja nie zawiera analityki ani formularzy rejestracji.

## Uruchamianie lokalne / offline

Pobierz `index.html` i otwórz go w przeglądarce. Czcionki są zawarte w pliku. Karty Starter i Storyteller działają bez internetu, w granicach głosów zainstalowanych w systemie/przeglądarce. Odtwarzanie z karty „Wszystkie języki” wymaga internetu i dostępu do `alexio.tf`.

## Historia / Dziennik zmian

- 2.0.1 — 2026-10-27: tylko tekst. Uwaga o dacie katalogu (427 głosów / 141 ustawień regionalnych, ostatnia zmiana 2026-04-12 według gita, nie sprawdzono ponownie), uwaga, że próbki dźwiękowe są „do dodania”, wiersze Status / Offline. Szczegóły w CHANGELOG.md.
- 2.0.0 — 2026-10-26: nowa karta **Script studio**: napisz scenariusz z wieloma postaciami (`Name: text`), przypisz każdej własny głos, szybkość, wysokość i głośność, dodaj pauzy i akcenty, prowadź przewodnik wymowy i zapisane style, odtwórz go głosami na swoim urządzeniu i wyeksportuj projekt (JSON) lub skrypt edge-tts + ffmpeg, który buduje jedną wyrównaną ścieżkę dźwiękową na postać. Samo odtwarzanie nie jest nagrywane (przeglądarki nie dają do niego dostępu).
- 1.3.7 — 2026-10-23: na ekranach dotykowych (`pointer: coarse`) przyciski głosów, pola próbki/wyszukiwania/filtra, przyciski motywu i zatrzymania oraz przyciski w prawnej stopce mają teraz cel dotyku 44 px.
- 1.3.5 — 2026-10-22: fff-kit 1.1.4: cele dotyku i minimalny rozmiar tekstu; poprawiono cele dotyku/tekst
- 1.3.4 — 2026-10-22: fff-kit 1.1.2: PBKDF2 z 600 000 iteracji, ochrona przed clickjackingiem.
- 1.3.3 — 2026-10-22: Przegląd mobilny przy 360 px: cały tekst ≥ 12 px, cele ≥ 24 px (pigułki głosów, suwaki, pole wyboru, odnośniki w stopce, karty i przyciski ≥ 36 px); etykieta wersji w stopce zsynchronizowana.

- 1.3.2 — 2026-10-22: Dodano brakujące ciągi po francusku, włosku, hiszpańsku, portugalsku i niemiecku (informacja o prywatności i zgoda dla głosów online, liczniki głosów, opisy narzędzi w karcie Studio); opis meta i opis panelu fff-kit podążają teraz za językiem interfejsu.
- 1.2.0 — 2026-10-18: Nowa próbka na liście: *Nota Zero* (dwa zdania z tomu I).
- 1.1.0 — 2026-10-14: Kopia zapasowa i oznaczanie danych (fff-kit).

- 1.0.0 — 2026-10-12: wersja i data ostatniej aktualizacji są wyświetlane w aplikacji
- Runda 7: usunięto niepoparte twierdzenie, że narzędzia Studio Pro tworzą dźwięk „nieodróżnialny od profesjonalnej narracji” (i „jakości emisyjnej”) we wszystkich 15 językach — tekst mówi teraz, że naturalność różni się między głosami, i zaleca odsłuchanie próbek; pusty stan w Starter/Storyteller (brak głosów lokalnych) ma teraz przycisk „→ Wszystkie języki”, który prowadzi bezpośrednio do głosów online.
- Głosy przeglądarki, które nie są lokalne (`localService = false`), otrzymują odznakę „Głos online” (przetłumaczoną na 15 języków), aby było jasne, kiedy tekst może trafić do producenta przeglądarki; karta głosu nie jest już `role="button"` z przyciskiem ▶ w środku (naruszenie axe „nested-interactive”, widoczne tylko gdy istnieją głosy), a przycisk ▶ jest kontrolką przyjmującą fokus; CSP: `script-src` według skrótu SHA-256 (2 skrypty), bez `'unsafe-inline'`.
- Usunięto wszystkie 44 procedury obsługi inline (`onclick`/`oninput`/`onchange`); akcje używają teraz atrybutów `data-click`/`data-input`/`data-change`/`data-overlay` i delegowanych nasłuchiwaczy.
- Jeśli nie ma żadnego głosu lokalnego (nawet po 5 s), strony Starter/Storyteller pokazują teraz wyraźny pusty stan, we wszystkich 15 językach, odsyłający do karty „Wszystkie języki”, zamiast „Ładowanie głosów…”.
- Złagodzono teksty marketingowe: „The gold standard” → „A leading commercial service”, „Unlimited (unofficial)” → „No published limit (unofficial)”.
- Widżet wsparcia jest punktem orientacyjnym `complementary`; axe-core: 0 naruszeń przy 1280 i 360 px. Sekcja sieciowa README została poprawiona (aktualne CSP: `connect-src 'self' https://alexio.tf`).

## Licencja

MIT — zobacz plik LICENSE

## Audyt

2026-10-10: zweryfikowano liczbę głosów (427) i języków (141) na stronie; jedyne zewnętrzne żądanie to `POST https://alexio.tf/tts` po akcji użytkownika; poprawiono kontrast i ukryty element przyjmujący fokus. Strona nie oferuje obsady głosowej według postaci ani SSML.

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf
