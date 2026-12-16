# MASTER.md — İkinci Beyin İşletim Sistemi ve Zorunlu Protokol

> **DEĞİŞMEZ BAĞLAYICI KURAL:** Bu dosya, `İngilizce` projesinin İkinci Beyin işletim sistemidir. Kullanıcıdan gelen **HER komutta**, tek satır kod yazmadan önce okunur; görev bittiğinde tüm ilgili hafıza dosyaları çelişkisiz biçimde güncellenir. Hiçbir kural kısayol adına atlanamaz.

---

## 1. İkinci Beyin Dosya Haritası (Hangi Bilgi Nereye Gider?)

| Dosya | Rolü ve İçeriği | Ne Zaman Güncellenir? |
| --- | --- | --- |
| `/AGENTS.md` | Ajan sözleşmesi, Bölüm 0 zorunlu okuma kuralı, kritik altyapı kilitleri, `"Devam"` protokolü | Yalnızca mimari kilit veya çalışma protokolü değiştiğinde |
| `/MASTER.md` | İşletim sistemi, dosya haritası, okuma/güncelleme protokolü, çelişki önceliği, altın kurallar | Yeni sistem kuralı veya dosya sorumluluğu eklendiğinde |
| `/ISTEMEDIKLERIM.md` | Kullanıcının kesin veto ve kırmızı çizgileri (UI, UX, veri/sistem, ajan disiplini) | Kullanıcı yeni bir "bunu istemiyorum" / iptal kararı verdiğinde **anında** |
| `/docs/brain/USER_PREFERENCES_AND_MINDSET.md` | Kullanıcının ürün vizyonu, tasarım/sadelik zevki, pedagoji çıtası ve iletişim tarzı | Yeni tasarım/ürün tercihi veya kalite kriteri netleştiğinde |
| `/docs/brain/USER_INSTRUCTIONS_ARCHIVE.md` | Tüm önemli kullanıcı talimatlarının kalıcı arşivi (`T-01`, `T-02`...; eskiler silinmez) | Her önemli kullanıcı talimatında (yeni satır eklenir; değişen eski satır işaretlenir) |
| `/docs/brain/MISTAKES_AND_GUARDRAILS.md` | Yaşanmış/önleyici hatalar, kök nedenler, kalıcı teknik yasaklar, regresyon test kuralları | Her kök hata çözümünde veya yeni teknik tuzak keşfinde |
| `/docs/brain/GOALS_AND_ROADMAP.md` | Tamamlanan kilometre taşları, aktif çalışma ve sıradaki hedefler | Bir hedef tamamlandığında veya yeni yol haritası eklendiğinde |
| `/docs/brain/WORK_LOG_AND_RATIONALE.md` | Her görev sonunda zorunlu 4 başlıklı gerekçe ve kanıt günlüğü | **Her görev sonunda** (istisnasız) |
| `/docs/brain/VERIFICATION_AND_CHECKLIST.md` | Pre-Flight, altyapı, UX/sıfır hile, gerçek test/derleme kapıları, ortam sınırları, tutarlılık | Yeni test/build komutu, tarayıcı kapısı veya altyapı kontrolü eklendiğinde |
| `/docs/STATUS.md` | Güncel durum, çalışan bileşenler, son gerçek derleme/test çıktısı, sıradaki `"Devam"` işi | **Her anlamlı görev sonunda** |
| `/docs/DECISIONS.md` | Kalıcı mimari karar kayıtları (`ADR`: Karar, Gerekçe, Alternatifler) | Yeni bir mimari veya kütüphane/tasarım sistemi kararı alındığında |
| `/docs/SITE_AKTARIM_REHBERI.md` | Mühendislik sitesine (`muhendislik-site.vercel.app/ingilizce`, Next.js/Vercel) aktarım haritası, canlı sitede bulunan hatalar, hız kuralları ve entegrasyon tuzakları | Canlı siteye aktarım kuralları, paket/varlık yapısı veya performans kilitleri değiştiğinde |
| `/DEGISIKLIK_KAYDI.md` | Kronolojik değişiklik ve sistem hafızası kaydı (en yeni en üstte) | Her önemli özellik, düzeltme veya sistem değişikliğinde |

---

## 2. Her Komuttan Önce Zorunlu Okuma Protokolü (`READ BEFORE ACTING`)

Kullanıcıdan gelen **her komutta** kod yazmaya veya düzenlemeye geçmeden önce şu sırayı uygula:

1. `/MASTER.md` ve `/ISTEMEDIKLERIM.md` dosyalarını oku.
2. `/docs/brain/` altındaki 6 çekirdek dosyayı oku (`USER_PREFERENCES_AND_MINDSET.md`, `USER_INSTRUCTIONS_ARCHIVE.md`, `MISTAKES_AND_GUARDRAILS.md`, `GOALS_AND_ROADMAP.md`, `WORK_LOG_AND_RATIONALE.md`, `VERIFICATION_AND_CHECKLIST.md`).
3. Görevle ilgili ise `/docs/STATUS.md`, `/docs/DECISIONS.md`, `/DEGISIKLIK_KAYDI.md` ve dokunulacak kaynak dosyaları incele. **Eğer görev bu repodaki değişiklikleri mühendislik sitesine (`muhendislik-site.vercel.app/ingilizce`, Next.js/Vercel) aktarmakla ilgiliyse `/docs/SITE_AKTARIM_REHBERI.md` dosyasını mutlaka baştan sona oku.**
4. **Kod yazmadan önce şu 5 soruyu kendi içinde kesinleştir:**
   1. **Kullanıcı bunu gerçekte NEDEN istiyor ve kalite çıtası ne?**
   2. **Yapacağım şey `ISTEMEDIKLERIM.md` içindeki herhangi bir kırmızı çizgiyi tetikliyor mu?**
   3. **Bu görev, `MISTAKES_AND_GUARDRAILS.md` içindeki geçmiş bir hataya dokunma riski taşıyor mu?**
   4. **Çalışan hangi sistemi kesinlikle bozmamam gerekiyor?**
   5. **Görevi bitirdiğimde hangi somut derleme/test/doğrulama kapılarını geçmeliyim?**

---

## 3. Çelişki Çözüm Önceliği

Belgeler veya eski/yeni kararlar arasında çelişki çıkarsa şu sıraya göre karar verilir:

1. **Güvenlik, sistem bütünlüğü ve platform politikaları** (çalışma zamanı sınırları, kullanıcı verisi güvenliği, gizli anahtar koruması)
2. **Kullanıcının kesin veto listesi (`ISTEMEDIKLERIM.md`) ve en güncel açık talimatı (`docs/brain/USER_INSTRUCTIONS_ARCHIVE.md`)**
3. **Çalışan sistemlerin korunması ve regresyon yasakları (`docs/brain/MISTAKES_AND_GUARDRAILS.md`)**
4. **Eski plan ve yol haritası belgeleri (`docs/brain/GOALS_AND_ROADMAP.md` ve arşiv kayıtları)**

---

## 4. Projenin Değişmez Altın Kuralları

1. **Çalışan Sistemi Bozma:** Mevcut 9.528 kelimelik sözlük, kart destesi, 30 ünitelik gramer + atölye + 5 laboratuvar, Duy ve Seç, Dinle ve Anla, çevrimdışı Piper/Whisper motorları ve kullanıcı ilerleme verileri yeni iş eklerken korunur.
2. **Yavaş ve Derin Düşün, Kök Nedeni Çöz:** Yüzeysel semptom yaması yerine mimari kök nedeni bul; büyük işleri temiz, test edilebilir adımlara böl.
3. **Sıfır Hile, Sıfır Sahte Veri, Sıfır Dekoratif Çalışmayan Buton:** Her kontrol gerçek duruma bağlı çalışır; uydurma veri, sahte telaffuz puanı veya boş yer tutucu kabul edilmez.
4. **Animasyon ve Kaliteden Ödün Vermeden Mobil 60 FPS:** Mobilde kasmayı çözmek için animasyonlar silinmez; ağır işler Web Worker'a taşınır, mobilde `backdrop-blur` sıfırlanır, GPU-only hareket dili korunur.
5. **%100 Çevrimdışı ve Kotasız Eğitim:** Temel öğrenme, sözlük, seslendirme ve konuşma analizi internet veya ücretli API gerektirmeden çalışır.
6. **Ortam Sınırlarında Mutlak Dürüstlük:** Çalıştırmadığın testi geçmiş, ölçmediğin performansı hızlanmış, görmediğin ekranı düzgün gibi sunma; fiziksel cihaz veya ortam kısıtı nedeniyle test edilemeyen noktaları açıkça ayır.
7. **Token Sınırı Bahane Edilemez — Sıfır Kısayol, Zorunlu Öz-Denetim:** Token veya zaman tasarrufu uğruna yüzeysellik, yarım yama, eksik veri taraması veya atlanmış kenar durum kesinlikle yasaktır. Her görevde en temiz ve en derin kök çözüm uygulanır; yanıt vermeden önce yapılan tüm iş baştan sona tekrar kontrol edilir (birim testi, derleme, canlı tarayıcı + görsel inceleme ve çapraz tutarlılık).

---

## 5. Her Görev Sonunda Zorunlu Güncelleme ve Tutarlılık Matrisi (`UPDATE AFTER ACTING`)

### 5.1. Görev Türüne Göre Zorunlu Güncelleme Matrisi

| Görev Türü | Zorunlu Güncellenecek Dosyalar | Koşullu Güncellenecek Dosyalar |
| --- | --- | --- |
| **Yeni Özellik / Modül** | `WORK_LOG_AND_RATIONALE.md`, `GOALS_AND_ROADMAP.md`, `docs/STATUS.md`, `DEGISIKLIK_KAYDI.md` | `USER_INSTRUCTIONS_ARCHIVE.md` (yeni kalıcı talimatsa), `docs/DECISIONS.md` (mimari kararsa), `VERIFICATION_AND_CHECKLIST.md` (yeni test/kapıysa) |
| **Kök Hata / Regresyon Düzeltmesi** | `MISTAKES_AND_GUARDRAILS.md`, `WORK_LOG_AND_RATIONALE.md`, `docs/STATUS.md`, `DEGISIKLIK_KAYDI.md` | `VERIFICATION_AND_CHECKLIST.md` (yeni kontrol kapısı gerekiyorsa) |
| **Kullanıcı Vetosu / Özellik İptali** | `ISTEMEDIKLERIM.md`, `USER_INSTRUCTIONS_ARCHIVE.md`, `WORK_LOG_AND_RATIONALE.md`, `DEGISIKLIK_KAYDI.md` | `USER_PREFERENCES_AND_MINDSET.md`, `docs/DECISIONS.md` |
| **Performans / Altyapı / Tasarım Sistemi** | `WORK_LOG_AND_RATIONALE.md`, `docs/DECISIONS.md`, `docs/STATUS.md`, `DEGISIKLIK_KAYDI.md` | `MISTAKES_AND_GUARDRAILS.md`, `AGENTS.md` (yeni altyapı kilidi doğduysa), `VERIFICATION_AND_CHECKLIST.md` |
| **Denetim / Dokümantasyon Güncellemesi** | `WORK_LOG_AND_RATIONALE.md`, `DEGISIKLIK_KAYDI.md`, `docs/STATUS.md` | Düzeltilen tüm ilgili `.md` dosyaları |

### 5.2. Görev Sonu Zorunlu Kontrol Listesi

Her görev tamamlanmadan önce aşağıdaki liste eksiksiz uygulanır:

- [ ] **Gerçek Doğrulama:** `docs/brain/VERIFICATION_AND_CHECKLIST.md` kapıları (birim testleri, `npm run lint`, `npm run build`, UI/performans işlerinde canlı Chromium kontrolü) **son düzenlemeden sonra** geçirildi.
- [ ] **Gerekçe ve Kanıt Kaydı:** `docs/brain/WORK_LOG_AND_RATIONALE.md` dosyasına **Ne istendi? → Neden istendi? → Ne yapıldı? → Nasıl doğrulandı?** formatında yeni kayıt işlendi.
- [ ] **Talimat Arşivi:** Kullanıcının yeni bir kalıcı talimatı veya kural değişikliği varsa `docs/brain/USER_INSTRUCTIONS_ARCHIVE.md` içine sıradaki `T-XX` koduyla eklendi (eski bir kural değiştiyse silinmeden *Güncellendi* olarak işaretlendi).
- [ ] **Veto / Tercih / Hata / Hedef Senkronu:** Yeni veto `/ISTEMEDIKLERIM.md`, yeni tercih `USER_PREFERENCES_AND_MINDSET.md`, yeni kök hata `MISTAKES_AND_GUARDRAILS.md`, hedef değişimi `GOALS_AND_ROADMAP.md` içine işlendi.
- [ ] **Teknik Hafıza Güncellemesi:** `docs/STATUS.md` (son gerçek test/derleme sayılarıyla), gerekirse `docs/DECISIONS.md` ve `DEGISIKLIK_KAYDI.md` güncellendi.
- [ ] **Çapraz Tutarlılık Kontrolü:** İkinci Beyin ve teknik hafıza `.md` dosyalarının hiçbirinde çelişkili kural, eski/bayat test sayısı, kaldırılmış özellik referansı veya bozuk dosya yolu bırakılmadı.
