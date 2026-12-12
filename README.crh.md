# VoiceAtelier

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · **Qırımtatarca** · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versiya:** 2.2.3 · **Soñki yañartma:** 2026-11-22

**Vaziyet:** sabit (2.1.0). Ses katalogı depoda soñki kere 2026-04-12 tarihında deñiştirildi ve cari edge-tts cedveline köre taza teşkerilmedi. Her ses içün ses nümuneleri: ilâve etilecek.

**Oflayn:** qısmen. Arayüz, katalog ve Script studio (cihazıñızda quruvlı seslerle) ilk ziyaretten soñ oflayn çalışa (service worker); "All languages" sekmesi relay'ge tarmaq bağlantısını talap ete ve siz razılıq bermegence qapalıdır.

Arayüz tilleri: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar** + 8 til daa

Sesli kitaplar içün parasız neyral seslerniñ bir HTML dosyasındaki katalogı ve rehberi.

**Canlı:** https://chiuta.github.io/VoiceAtelier/

![Ekran körüntisi](screenshot.en.png)

## Bu nedir

VoiceAtelier — sesli kitap anlatuvında parasız qullanılabilgen laf sintezi seslerini tanıtqan, bir `index.html` dosyasından ibaret olğan bir uygulamadır. Arayüz, qatlar (Starter, Storyteller, All languages, Studio Pro) boyunca tertiplengen, 141 tilde 427 neyral sesni ilân ete ve uzun anlatuv içün bir iş akışı rehberini ihtiva ete.

## İmkânlar

- Altı bölüm (sekme): **Starter**, **Storyteller**, **All languages**, **Studio Pro**, **Guide**, **Legal & GDPR**.
- Tarayıcıda mevcut seslerniñ Web Speech API (`speechSynthesis`) vasıtasınen deneme çalınması.
- Cedvelden saylanabilgen nümune metin (Moby Dick, Pride & Prejudice, A Tale of Two Cities, The Time Machine, Anna Karenina, Mrs Dalloway, *Printre inteligențe*, *Nota Zero* parçaları), sür'at ve ses yüksekligi idareleri ve bir "Stop all" töymesi.
- "All languages" sekmesi: qıdıruv ile til tırnağı, bir deneme töymesi ve er til içün `edge-tts` komandasını kopiyalağan bir töyme.
- Studio Pro: ElevenLabs, Microsoft Edge TTS, Kokoro TTS, Bark, Google Cloud TTS, Coqui TTS ve Amazon Polly içün umumiy baqış kartları (çeklemeler, tiller, formatlar, bağlantı).
- Guide: üç qatnıñ izahı, ses saylav ölçüleri, `edge-tts`, Audacity ve ffmpeg (`loudnorm`) ile iş akışı, ACX/Audible talapları.
- 16 tilde arayüz: en, ro, fr, de, es, pt, it, nl, pl, ru, ar, zh, ja, ko, tr, hu.
- Avtomatik/açıq/qaranğı tema.
- Malümat diyaloglarını (GDPR, cookies, imprint, erişilebilirlik, mazmunnı çıqarma ve ilh.).

## Qullanıcı rehberi

1. Sahifeni açıñız. Arayüz tili avtomatik añlanıla; onı başlıqtaki "Language" cedvelinden deñiştirmek mümkün.
2. Temanı başlıqtaki töyme ile deñiştiriñiz (avtomatik, açıq, qaranğı arasında aylana).
3. "Sample text" içinden bir metin sayłañız; "Speed" ve "Pitch" qıymetlerini sazlañız.
4. **Starter** ve **Storyteller** sekmelerinde ses kartındaki ▶ töymesine basıp sesni dinleñiz (klaviaturadan: ▶ töymesine Tab ile barıñız, soñra Enter yaki Boşluq). "On-device" nişanı yerli sesleri köstere; tarayıcı/sistema tarafından tarmaq ögünden berilgenleri "Online voice" nişanı kösterir.
5. **All languages** sekmesinde bir til qıdırıñız, soñra deneme töymesine yaki `edge-tts` komandasını kopiyalağan töymege basıñız.
6. Çalmanı toqtatmaq içün "⏹ Stop all" töymesine basıñız.
7. Haricî aletler içün **Studio Pro**'ğa, iş akışı içün **Guide**'ğa baqıñız.
8. Escape modal diyaloglarnı qapata.

## Mahremiyet ve tarmaq

- **Yerli saqlav:** `localStorage`, `va_lang` (til) ve `va_theme` (tema) açarları. İhtiyariy olaraq, başqa bir TTS relay'ni elnen sazlasañız, `va_endpoint` açarı.
- **Tarmaq:** Starter ve Storyteller sekmelerindeki sesler Web Speech API vasıtasınen yerli çalışa (uygulama, tarayıcı metnini içeriden bir serverge yibergen olsa, mesuliyet tarayıcı müstehsilindedir, dep qayd ete).
- **Açıq razılıq (opt-in):** "All languages" sekmesinde (kelişim boyunca açıq) körünüvli bir tenbi nelerniñ yiberilgenini añlata ve onlayn sesler **yalıñız razılıq qutusını işaretlegennen soñ** ("I understand and agree…") çalına. İşaretsiz hiç bir şey yiberilmey (teşkerildi: yüklemede ve işaretsiz basuvda 0 istek). İşaret `localStorage` içinde (`va_relay_ok`) este tutula.
- "All languages" sekmesinden bir ses çalınğanda, nümune metin, sesniñ adı, sür'at ve ses yüksekligi HTTPS (`fetch`) vasıtasınen `edge-tts` ile MP3 ses yaratqan ve qaytarğan **https://alexio.tf/tts** relay'ine yiberile. **`edge-tts` — onlayn Microsoft Edge TTS hizmetini qullanğan resmiy olmağan kütüphanedir: şunıñ içün metin Microsoft'qa ketirile**, o ise onı öz şartlarına köre işleye (resmiy degil, mevcutlıq kafaleti yoq; "parasız" olması bu hizmetke bağlıdır). Uygulamadaki nota köre, relay metnini istekten soñ saqlamay (bu iddia müellifniñ serverine ait olıp, bu depodan teşkerilip olmay).
- CSP: `connect-src 'self' https://alexio.tf`. `va_endpoint` açarı (`localStorage` içinde elnen sazlanğan alternativ relay) yalıñız `alexio.tf` üstündeki adreslerge çalışa; başqa relay içün `index.html` içindeki CSP kenişletilmelidir.
- **Tenbi:** relay onlayn Microsoft Edge/Azure TTS hizmetiniñ resmiy olmağan müşterisi olğan `edge-tts` ile ses yarata; şunıñ içün nümune metniniñ de Microsoft'qa ketirilmesi ihtimaldir.
- Başqa saytlarğa (ElevenLabs, GitHub, Hugging Face, Buy Me a Coffee ve ilh.) bağlantılar oñay köprülerdir ve yalıñız basqanda açıla.
- Uygulama analitika yaki kayıt formalarını ihtiva etmey.

## Yerli / oflayn çalıştırmaq

`index.html` dosyasını yüklep alıñız ve tarayıcıda açıñız. Şriftler dosya içindedir. Starter ve Storyteller sekmeleri sistemada/tarayıcıda quruvlı sesler çerçivesinde internetsiz çalışa. "All languages" sekmesinden çalmaq internet ve `alexio.tf` erişimini talap ete.

## Tarih / Deñişiklik jurnalı

- 2.0.1 — 2026-10-27: yalıñız metin. Katalog tarihı notası (427 ses / 141 yerli ayar, git'ke köre soñki kere 2026-04-12'de deñiştirildi, taza teşkerilmedi), ses nümunelerinen "ilâve etilecek" notası, Status / Offline satırları. Tafsilât CHANGELOG.md içinde.
- 2.0.0 — 2026-10-26: yañı **Script studio** sekmesi: bir qaç qarakterli stsenariy yazıñız (`Name: text`), er birine öz sesini, sür'atini, ses yüksekligini ve ses darecesini beriñiz, toqtalmalar ve vurğular ilâve etiñiz, telâffuz lugatını ve saqlanğan stillerni tutuñız, cihazıñızdaki seslerle çalıñız ve proektni (JSON) yaki er qarakter içün tizilgen bir ses izini yaratqan edge-tts + ffmpeg skriptini eksport etiñiz. Çalmanıñ özü yazılmay (tarayıcılar oña erişim bermeyler).
- 1.3.7 — 2026-10-23: sensorlı ekranlarda (`pointer: coarse`) ses töymeleri, nümune/qıdıruv/filtr sahaları, tema ve toqtat töymeleri ile qanuniy altbilgi töymeleri endi 44 px sezgi hedefine saip.
- 1.3.5 — 2026-10-22: fff-kit 1.1.4: sezgi hedefleri ve eñ küçük metin ölçüsi; sezgi hedefleri/metin düzeltildi
- 1.3.4 — 2026-10-22: fff-kit 1.1.2: PBKDF2 600.000 tekrarlav, clickjacking qorçalavı.
- 1.3.3 — 2026-10-22: 360 px'te mobil keçiş: bütün metin ≥ 12 px, hedefler ≥ 24 px (ses tabletkeleri, sürgüçler, işaret qutusı, altbilgi bağlantıları, sekmeler ve töymeler ≥ 36 px); altbilgidaki versiya etiketi eşleştirildi.

- 1.3.2 — 2026-10-22: Yoq Fransuzca, İtalyanca, İspanca, Portugalca ve Almanca metinler ilâve etildi (onlayn ses mahremiyet bildirimi ve razılığı, ses sayğıçları, Studio sekmesindeki alet tarifleri); meta description ve fff-kit panel tarifi endi arayüz tilini taqip ete.
- 1.2.0 — 2026-10-18: Cedveldeki yañı nümune: *Nota Zero* (I ciltten eki cümle).
- 1.1.0 — 2026-10-14: Yedek nusha ve malümat etiketlemesi (fff-kit).

- 1.0.0 — 2026-10-12: versiya ve soñki yañartma tarihı uygulamada kösterile
- Round 7: Studio Pro aletleriniñ 15 tilniñ cümlesinde "peşekâr anlatuvdan ayırt etilmez" (ve "yayın sıfatında") ses yaratqanı aqqındaki esassız iddia çıqarıldı — metin endi tabiiylik sesten sesge farqlı olğanını ayta ve nümunelerni dinlemekni tavsiye ete; Starter/Storyteller'daki boş vaziyetinde (yerli ses yoq) endi doğrudan onlayn seslerge alıp barğan "→ All languages" töymesi bar.
- Yerli olmağan (`localService = false`) tarayıcı sesleri "Online voice" nişanını ala (15 tilge çevirildi), boylece metniñ tarayıcı müstehsiline ketkeni mümkünligi añlaşıla; ses kartı endi içinde ▶ töymesi olğan `role="button"` degil (axe "nested-interactive" bozuvı, yalıñız ses bar olğanda körüne) ve odaqlanabilgen idare ▶ töymesidir; CSP: `script-src` SHA-256 hash ile (2 skript), `'unsafe-inline'` olmadan.
- 44 satır içi işleyicileriniñ cümlesi (`onclick`/`oninput`/`onchange`) çıqarıldı; areketler endi `data-click`/`data-input`/`data-change`/`data-overlay` atributlarını ve devir etilgen dinleyicilerni qullana.
- Er hangi yerli ses yoq olsa (5 san. soñ da), Starter/Storyteller sahifeleri endi "Loading voices…" yerine, 15 tilniñ cümlesinde, "All languages" sekmesine yönelten açıq boş vaziyetni köstere.
- Pazarlama metinleri yumuşatıldı: "The gold standard" → "A leading commercial service", "Unlimited (unofficial)" → "No published limit (unofficial)".
- Destek vidjeti bir `complementary` yönelticidir; axe-core: 1280 ve 360 px'te 0 bozuv. README'niñ tarmaq bölümi düzeltildi (cari CSP: `connect-src 'self' https://alexio.tf`).

## Lisenziya

MIT — LICENSE dosyasına baqıñız

## Denetleme

2026-10-10: sahifedeki ses (427) ve til (141) sayısı teşkerildi; yekâne haricî istek — qullanıcı areketinde `POST https://alexio.tf/tts`; qontrast ve gizli odaqlanabilgen unsur düzeltildi. Sahife er qarakter içün rol taqsimatını yaki SSML'ni teklif etmey.

## Müellif

Alexio — Alexandru-Ionuț Chiuță, bağlantı: alexio@trom.tf
