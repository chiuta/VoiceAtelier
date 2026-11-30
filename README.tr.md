# VoiceAtelier

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · **Türkçe** · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Sürüm:** 2.2.3 · **Son güncelleme:** 2026-11-22

**Durum:** kararlı (2.1.0). Ses kataloğu depoda en son 2026-04-12 tarihinde değiştirildi ve güncel edge-tts listesiyle yeniden karşılaştırılmadı. Ses başına ses örnekleri: eklenecek.

**Çevrimdışı:** kısmen. Arayüz, katalog ve Script studio (cihazınızda kurulu seslerle) ilk ziyaretten sonra çevrimdışı çalışır (service worker); "All languages" sekmesi relay'e ağ bağlantısı gerektirir ve siz onay verene kadar kapalıdır.

Arayüz dilleri: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar** + 8 dil daha

Sesli kitaplar için ücretsiz nöral seslerin tek bir HTML dosyasında kataloğu ve rehberi.

**Canlı:** https://chiuta.github.io/VoiceAtelier/

![Ekran görüntüsü](screenshot.en.png)

## Nedir

VoiceAtelier, sesli kitap anlatımında ücretsiz kullanılabilen konuşma sentezi seslerini tanıtan, tek bir `index.html` dosyasından oluşan bir uygulamadır. Arayüz, katmanlar (Starter, Storyteller, All languages, Studio Pro) halinde düzenlenmiş, 141 dilde 427 nöral ses duyurur ve uzun soluklu anlatım için bir iş akışı rehberi içerir.

## Özellikler

- Altı bölüm (sekme): **Starter**, **Storyteller**, **All languages**, **Studio Pro**, **Guide**, **Legal & GDPR**.
- Tarayıcıda bulunan seslerin Web Speech API (`speechSynthesis`) ile deneme çalması.
- Bir listeden seçilebilen örnek metin (Moby Dick, Pride & Prejudice, A Tale of Two Cities, The Time Machine, Anna Karenina, Mrs Dalloway, *Printre inteligențe*, *Nota Zero* alıntıları), hız ve perde denetimleri ve bir "Stop all" düğmesi.
- "All languages" sekmesi: arama özellikli bir dil ızgarası, bir deneme düğmesi ve her dil için `edge-tts` komutunu kopyalayan bir düğme.
- Studio Pro: ElevenLabs, Microsoft Edge TTS, Kokoro TTS, Bark, Google Cloud TTS, Coqui TTS ve Amazon Polly için genel bakış kartları (sınırlar, diller, biçimler, bağlantı).
- Guide: üç katmanın açıklaması, ses seçme ölçütleri, `edge-tts`, Audacity ve ffmpeg (`loudnorm`) ile iş akışı, ACX/Audible gereksinimleri.
- 16 dilde arayüz: en, ro, fr, de, es, pt, it, nl, pl, ru, ar, zh, ja, ko, tr, hu.
- Otomatik/açık/koyu tema.
- Bilgilendirme iletişim kutuları (GDPR, çerezler, imprint, erişilebilirlik, içerik kaldırma vb.).

## Kullanım kılavuzu

1. Sayfayı açın. Arayüz dili otomatik algılanır; başlıktaki "Language" listesinden değiştirebilirsiniz.
2. Başlıktaki düğmeyle temayı değiştirin (otomatik, açık, koyu arasında döner).
3. "Sample text" içinden bir metin seçin; "Speed" ve "Pitch" değerlerini ayarlayın.
4. **Starter** ve **Storyteller** sekmelerinde bir ses kartındaki ▶ düğmesine basarak sesi dinleyin (klavyeden: ▶ düğmesine Tab ile gidin, ardından Enter veya Boşluk). "On-device" rozeti yerel sesleri belirtir; tarayıcı/sistem tarafından ağ üzerinden sunulanlar "Online voice" rozetini taşır.
5. **All languages** sekmesinde bir dil arayın, ardından deneme düğmesine ya da `edge-tts` komutunu kopyalayan düğmeye basın.
6. Oynatmayı durdurmak için "⏹ Stop all" düğmesine basın.
7. Harici araçlar için **Studio Pro**'ya, iş akışı için **Guide**'a bakın.
8. Escape, kipli iletişim kutularını kapatır.

## Gizlilik ve ağ

- **Yerel depolama:** `localStorage`, `va_lang` (dil) ve `va_theme` (tema) anahtarları. İsteğe bağlı olarak, farklı bir TTS relay'ini elle ayarlarsanız `va_endpoint` anahtarı.
- **Ağ:** Starter ve Storyteller sekmelerindeki sesler Web Speech API üzerinden yerel olarak çalışır (uygulama, tarayıcı metni dahili olarak bir sunucuya gönderirse sorumluluğun tarayıcı sağlayıcısına ait olduğunu belirtir).
- **Açık onay (opt-in):** "All languages" sekmesinde (varsayılan olarak açık) görünür bir uyarı nelerin gönderildiğini açıklar ve çevrimiçi sesler **yalnızca onay kutusunu işaretledikten sonra** ("I understand and agree…") çalınır. İşaret olmadan hiçbir şey gönderilmez (doğrulandı: yüklemede ve işaretsiz tıklamada 0 istek). İşaret `localStorage` içinde (`va_relay_ok`) hatırlanır.
- "All languages" sekmesinden bir ses çalındığında, örnek metin, ses adı, hız ve perde HTTPS (`fetch`) üzerinden `edge-tts` ile MP3 ses üreten ve geri döndüren **https://alexio.tf/tts** relay'ine gönderilir. **`edge-tts`, çevrimiçi Microsoft Edge TTS hizmetini kullanan resmî olmayan bir kütüphanedir: bu nedenle metin Microsoft'a iletilir**; Microsoft bunu kendi koşullarına göre işler (resmî değil, kullanılabilirlik garantisi yok; "ücretsiz" olması bu hizmete bağlıdır). Uygulamadaki nota göre relay, metni istekten sonra saklamaz (bu iddia yazarın sunucusuyla ilgilidir ve bu depodan doğrulanamaz).
- CSP: `connect-src 'self' https://alexio.tf`. `va_endpoint` anahtarı (`localStorage` içinde elle ayarlanan alternatif bir relay) yalnızca `alexio.tf` üzerindeki adresler için çalışır; başka bir relay için `index.html` içindeki CSP genişletilmelidir.
- **Uyarı:** relay, çevrimiçi Microsoft Edge/Azure TTS hizmetinin resmî olmayan bir istemcisi olan `edge-tts` ile ses üretir; bu nedenle örnek metnin de Microsoft'a iletilmesi muhtemeldir.
- Diğer sitelere (ElevenLabs, GitHub, Hugging Face, Buy Me a Coffee vb.) bağlantılar düz köprülerdir ve yalnızca tıklandığında açılır.
- Uygulama analitik veya kayıt formu içermez.

## Yerel / çevrimdışı çalıştırma

`index.html` dosyasını indirin ve tarayıcıda açın. Yazı tipleri dosyanın içindedir. Starter ve Storyteller sekmeleri, sistemde/tarayıcıda kurulu seslerin sınırları içinde internetsiz çalışır. "All languages" sekmesinden oynatma internet ve `alexio.tf` erişimi gerektirir.

## Geçmiş / Değişiklik günlüğü

- 2.0.1 — 2026-10-27: yalnızca metin. Katalog tarihi notu (427 ses / 141 yerel ayar, git'e göre en son 2026-04-12'de değiştirildi, yeniden doğrulanmadı), ses örneklerinin "eklenecek" olduğu notu, Status / Offline satırları. Ayrıntılar CHANGELOG.md içinde.
- 2.0.0 — 2026-10-26: yeni **Script studio** sekmesi: birden çok karakterli bir senaryo yazın (`Name: text`), her birine kendi sesini, hızını, perdesini ve ses düzeyini verin, duraklamalar ve vurgular ekleyin, bir telaffuz sözlüğü ve kayıtlı stiller tutun, cihazınızdaki seslerle oynatın ve bir proje (JSON) ya da karakter başına hizalanmış bir ses izi oluşturan bir edge-tts + ffmpeg betiği dışa aktarın. Oynatmanın kendisi kaydedilmez (tarayıcılar buna erişim vermez).
- 1.3.7 — 2026-10-23: dokunmatik ekranlarda (`pointer: coarse`) ses düğmeleri, örnek/arama/filtre alanları, tema ve durdur düğmeleri ile yasal altbilgi düğmeleri artık 44 px dokunma hedefine sahip.
- 1.3.5 — 2026-10-22: fff-kit 1.1.4: dokunma hedefleri ve en küçük metin boyutu; dokunma hedefleri/metin düzeltildi
- 1.3.4 — 2026-10-22: fff-kit 1.1.2: PBKDF2 600.000 yineleme, clickjacking koruması.
- 1.3.3 — 2026-10-22: 360 px'te mobil geçiş: tüm metin ≥ 12 px, hedefler ≥ 24 px (ses hapları, kaydırıcılar, onay kutusu, altbilgi bağlantıları, sekmeler ve düğmeler ≥ 36 px); altbilgideki sürüm etiketi eşitlendi.

- 1.3.2 — 2026-10-22: Eksik Fransızca, İtalyanca, İspanyolca, Portekizce ve Almanca metinler eklendi (çevrimiçi ses gizlilik bildirimi ve onayı, ses sayaçları, Studio sekmesindeki araç açıklamaları); meta description ve fff-kit panel açıklaması artık arayüz dilini izliyor.
- 1.2.0 — 2026-10-18: Listede yeni örnek: *Nota Zero* (Cilt I'den iki cümle).
- 1.1.0 — 2026-10-14: Yedekleme ve veri etiketleme (fff-kit).

- 1.0.0 — 2026-10-12: sürüm ve son güncelleme tarihi uygulamada gösterilir
- Round 7: Studio Pro araçlarının 15 dilin tamamında "profesyonel anlatımdan ayırt edilemez" (ve "yayın kalitesinde") ses ürettiği yönündeki dayanaksız iddia kaldırıldı — metin artık doğallığın sesten sese değiştiğini söylüyor ve örnekleri dinlemeyi öneriyor; Starter/Storyteller'daki boş durumda (yerel ses yok) artık doğrudan çevrimiçi seslere götüren bir "→ All languages" düğmesi var.
- Yerel olmayan (`localService = false`) tarayıcı sesleri "Online voice" rozetini alır (15 dile çevrildi), böylece metnin tarayıcı sağlayıcısına gidebileceği anlaşılır; ses kartı artık içinde ▶ düğmesi olan `role="button"` değildir (axe "nested-interactive" ihlali, yalnızca ses varken görünür) ve odaklanabilir denetim ▶ düğmesidir; CSP: `script-src` SHA-256 özetiyle (2 betik), `'unsafe-inline'` olmadan.
- 44 satır içi işleyicinin tümü (`onclick`/`oninput`/`onchange`) kaldırıldı; eylemler artık `data-click`/`data-input`/`data-change`/`data-overlay` öznitelikleri ve devredilmiş dinleyiciler kullanıyor.
- Hiç yerel ses yoksa (5 sn sonra bile), Starter/Storyteller sayfaları artık "Loading voices…" yerine, 15 dilin tamamında, "All languages" sekmesine yönlendiren açık bir boş durum gösteriyor.
- Pazarlama metinleri yumuşatıldı: "The gold standard" → "A leading commercial service", "Unlimited (unofficial)" → "No published limit (unofficial)".
- Destek bileşeni bir `complementary` işaret noktasıdır; axe-core: 1280 ve 360 px'te 0 ihlal. README'nin ağ bölümü düzeltildi (güncel CSP: `connect-src 'self' https://alexio.tf`).

## Lisans

MIT — LICENSE dosyasına bakın

## Denetim

2026-10-10: sayfadaki ses (427) ve dil (141) sayısı doğrulandı; tek harici istek, kullanıcı eylemiyle yapılan `POST https://alexio.tf/tts`; kontrast ve gizli odaklanabilir bir öğe düzeltildi. Sayfa karakter başına rol dağıtımı veya SSML sunmaz.

## Yazar

Alexio — Alexandru-Ionuț Chiuță, iletişim: alexio@trom.tf
