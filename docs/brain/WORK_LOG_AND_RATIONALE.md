# Çalışma Günlüğü ve Gerekçe Kayıtları (`WORK_LOG_AND_RATIONALE.md`)

> **ZORUNLU FORMAT:** Her görev sonunda buraya kronolojik (en yeni en üstte) kayıt eklenir. Her kayıt şu 4 başlığı eksiksiz taşır: **Ne istendi? → Neden istendi? → Ne yapıldı? → Nasıl doğrulandı?**

---

## 2026-12-18 · `T-20` — Gramer Mimari Yenilemesi: 3 Büyük Direk Kartı, 6 CEFR Seviye Kartı, 2 Görünümlü Atölye & Tıklanan Tüm Alt Ekranlarda Birleşik Modern Tasarım Dili

- **Ne istendi?**
  - `Gramer` bölümünün karmaşık ve göz korkutucu yapısının giderilmesi; neyin neye ait olduğunun ilk bakışta rahatça görülebildiği büyük, modern ve kaliteli bir arayüz kurulması ve tıklanan tüm alt ekranların da aynı modern arayüz dilini taşıması.
- **Neden istendi?**
  - Eski `Gramer` ekranında üstteki 3 küçük metin sekmesi arkasındaki devasa 3 ayrı ekosistemi gizliyor, 30 ünitelik dikey liste + 3 kenar çubuğu aracı + 30 atölye modülü tek ekranda yüksek bilişsel yük oluşturuyor, ders ekranı çift üst başlık ve iç içe kartlarla daralıyor, alt ekranlar arasında genişlik ve hiyerarşi kopukluğu yaşanıyordu.
- **Ne yapıldı?**
  - **1. Saf Mimari Veri Katmanı (`src/lib/ingilizce/grammar-hub-architecture.ts`, `tests/ingilizce/grammar.test.ts`):**
    - `buildGrammarPillarSummaries`, `buildCefrLevelCards` ve `groupTopicLabsByCategory` saf yardımcıları oluşturuldu; mobil 3 direk kartının taşma/kesilme yapmadan (`...` olmadan) sığması için kısa `mobileStatusText` (`"0/30 ünite"`, `"6 yöntem"`, `"5 araç"`) eklendi ve birim testleriyle korundu.
  - **2. Büyük, Ferah ve Unmistakable Gramer Girişi (`src/components/ingilizce/grammar-roadmap-screen.tsx`):**
    - 3 kelimelik sekme çubuğu yerine **3 büyük Mimari Direk Kartı** (`01 Dersler (A1–C2)`, `02 Pratik Atölyesi`, `03 İnteraktif Araçlar`), aktif kartta içten oturan yuvarlatılmış teal üst çizgi (sıfır köşe taşması) ve 1 ferah **Odak Devam** kahraman kartı kuruldu.
    - 30 satırlık yorucu liste + 3 widget'lı yan sütun kaldırılarak yerine **6 büyük CEFR Seviye Kartı** (`A1`–`C2`, ilerleme oranı, konu önizlemesi ve tek tıkla 5 ünitelik odaklı 2 sütunlu `UnitArchitecturalCard` ızgarasına giriş + üstte anlık `A1–C2` seviye değiştirici) getirildi.
  - **3. Pratik Atölyesi & İnteraktif Araçlar Hizalaması (`grammar-lab-hub.tsx`, `grammar-interactive-labs.tsx`):**
    - `Pratik Atölyesi` `max-w-[1120px]` kanvasa, `rounded-3xl` kahraman kartına ve 2 görünümlü anahtara (`Aktif Yöntemler (6)` varsayılan ↔ kategorili `Konu Atölyeleri (24)`) geçirildi; `İnteraktif Araçlar` `max-w-[1120px]` hizalı, `rounded-3xl p-6` ve büyük `18px–19px` başlıklı 5 Bento kartına yükseltildi.
  - **4. Tıklanan Tüm Alt Ekranlarda Tek Mimari Dil (`grammar-lesson-screen.tsx`, `grammar-guided-lesson.tsx`, `grammar-practice-panel.tsx`, `grammar-lab-session.tsx`, `lab-ui-primitives.tsx`):**
    - Çift yığılmış ders başlığı tek bir `max-w-[1120px]` mimari başlıkta birleştirildi (`Dersler › {level} › Ünite {order}` ekmek kırıntısı + satır içi `Adım adım | Tümü` ve `Anlatım | Alıştırma`).
    - Rehberli ders ve alıştırma sahneleri `680px → 820px`, atölye oturumu `840px`, tüm `LabHeader` başlıkları `1120px` + `Atölye › ...` / `Araçlar › {no}` ekmek kırıntısına yükseltildi; `Öz Mantık` ve 2 sütunlu `Türkçe → İngilizce Zihin Köprüsü` kutu-içinde-kutu yığmadan düzleştirilmiş `rounded-3xl` kartlara ayrıldı, seçenek dokunma hedefleri `min-h-[54px] rounded-2xl` büyütüldü.
  - **5. 2 Turlu Canlı Tarayıcı Öz-Eleştirisi ve Düzeltmeler:**
    - 1. turda yakalanan 4 görsel kusur giderildi: (a) tembel sekme geçişinde `initial={{ opacity: 0 }}` + gecikmeli stagger yüzünden geciken/görünmeyen Atölye ve Araçlar kartları anında `opacity: 1` açılacak biçimde düzeltildi; (b) mobil 3 direk kartındaki `"6 yöntem · ..."` / `"5 canlı gör..."` kesilmeleri `mobileStatusText` ile sıfırlandı; (c) mobil kahraman üst satırındaki sarkan nokta (`·`) gizlendi; (d) pasif Direk `03` köşesindeki ince boya taşması `opacity-85` + `overflow-hidden` kaldırılıp üst çubuğun yalnızca aktif karta bağlanmasıyla giderildi.
- **Nasıl doğrulandı?**
  - **Birim Testleri (`npx --yes tsx --test tests/ingilizce/*.test.ts`):** **127/127 geçti (14 suite · 12 dosya · 0 hata)** — yeni `grammar-hub-architecture.ts` testleri (`buildGrammarPillarSummaries`, `buildCefrLevelCards`, `groupTopicLabsByCategory`) ve `us-english-corpus.test.ts` dâhil.
  - **2 Turlu Canlı Headless Chromium Doğrulaması (`http://localhost:3000`):** Masaüstü `1440×900` (Koyu + Açık `Mimari Porselen`, 3 direk kartı, 6 CEFR kartı → `A1` 5 ünite ızgarası → `Ünite 01` tek başlıklı rehberli ders, `02 Pratik Atölyesi` 6 yöntem + 24 konu + oturum `Atölye ›` ekmek kırıntısı, `03 İnteraktif Araçlar` 5 Bento kartı anında görünür + `Araçlar ›` ekmek kırıntısı) ve Mobil `390×844` (3 direk kartı `0` kesilme, tek satır kahraman başlık, `overflow: false`, `blurred: 0`, `selects: 0`, `searchInputs: 0`, `errors: []`).
  - Final `compile_applet` (`vite build`) ve `lint_applet` (`tsc --noEmit`) birlikte sıfır hata ile geçti.

---

## 2026-12-18 · `T-20` — Gramer Mimari Yenilemesi: 3 Büyük Direk Kartı, 6 CEFR Seviye Kartı, 2 Görünümlü Atölye & Tıklanan Tüm Alt Ekranlarda Birleşik Modern Tasarım Dili

- **Ne istendi?**
  - `Gramer` bölümünün karmaşık ve göz korkutucu yapısının giderilmesi; neyin neye ait olduğunun ilk bakışta rahatça görülebildiği büyük, modern ve kaliteli bir arayüz kurulması ve tıklanan tüm alt ekranların da aynı modern arayüz dilini taşıması.
- **Neden istendi?**
  - Eski `Gramer` ekranında üstteki 3 küçük metin sekmesi arkasındaki devasa 3 ayrı ekosistemi gizliyor, 30 ünitelik dikey liste + 3 kenar çubuğu aracı + 30 atölye modülü tek ekranda yüksek bilişsel yük oluşturuyor, ders ekranı çift üst başlık ve iç içe kartlarla daralıyor, alt ekranlar arasında genişlik ve hiyerarşi kopukluğu yaşanıyordu.
- **Ne yapıldı?**
  - **1. Saf Mimari Veri Katmanı (`src/lib/ingilizce/grammar-hub-architecture.ts`, `tests/ingilizce/grammar.test.ts`):**
    - `buildGrammarPillarSummaries`, `buildCefrLevelCards` ve `groupTopicLabsByCategory` saf yardımcıları oluşturuldu; mobil 3 direk kartının taşma/kesilme yapmadan (`...` olmadan) sığması için kısa `mobileStatusText` (`"0/30 ünite"`, `"6 yöntem"`, `"5 araç"`) eklendi ve birim testleriyle korundu.
  - **2. Büyük, Ferah ve Unmistakable Gramer Girişi (`src/components/ingilizce/grammar-roadmap-screen.tsx`):**
    - 3 kelimelik sekme çubuğu yerine **3 büyük Mimari Direk Kartı** (`01 Dersler (A1–C2)`, `02 Pratik Atölyesi`, `03 İnteraktif Araçlar`), aktif kartta içten oturan yuvarlatılmış teal üst çizgi (sıfır köşe taşması) ve 1 ferah **Odak Devam** kahraman kartı kuruldu.
    - 30 satırlık yorucu liste + 3 widget'lı yan sütun kaldırılarak yerine **6 büyük CEFR Seviye Kartı** (`A1`–`C2`, ilerleme oranı, konu önizlemesi ve tek tıkla 5 ünitelik odaklı 2 sütunlu `UnitArchitecturalCard` ızgarasına giriş + üstte anlık `A1–C2` seviye değiştirici) getirildi.
  - **3. Pratik Atölyesi & İnteraktif Araçlar Hizalaması (`grammar-lab-hub.tsx`, `grammar-interactive-labs.tsx`):**
    - `Pratik Atölyesi` `max-w-[1120px]` kanvasa, `rounded-3xl` kahraman kartına ve 2 görünümlü anahtara (`Aktif Yöntemler (6)` varsayılan ↔ kategorili `Konu Atölyeleri (24)`) geçirildi; `İnteraktif Araçlar` `max-w-[1120px]` hizalı, `rounded-3xl p-6` ve büyük `18px–19px` başlıklı 5 Bento kartına yükseltildi.
  - **4. Tıklanan Tüm Alt Ekranlarda Tek Mimari Dil (`grammar-lesson-screen.tsx`, `grammar-guided-lesson.tsx`, `grammar-practice-panel.tsx`, `grammar-lab-session.tsx`, `lab-ui-primitives.tsx`):**
    - Çift yığılmış ders başlığı tek bir `max-w-[1120px]` mimari başlıkta birleştirildi (`Dersler › {level} › Ünite {order}` ekmek kırıntısı + satır içi `Adım adım | Tümü` ve `Anlatım | Alıştırma`).
    - Rehberli ders ve alıştırma sahneleri `680px → 820px`, atölye oturumu `840px`, tüm `LabHeader` başlıkları `1120px` + `Atölye › ...` / `Araçlar › {no}` ekmek kırıntısına yükseltildi; `Öz Mantık` ve 2 sütunlu `Türkçe → İngilizce Zihin Köprüsü` kutu-içinde-kutu yığmadan düzleştirilmiş `rounded-3xl` kartlara ayrıldı, seçenek dokunma hedefleri `min-h-[54px] rounded-2xl` büyütüldü.
  - **5. 2 Turlu Canlı Tarayıcı Öz-Eleştirisi ve Düzeltmeler:**
    - 1. turda yakalanan 4 görsel kusur giderildi: (a) tembel sekme geçişinde `initial={{ opacity: 0 }}` + gecikmeli stagger yüzünden geciken/görünmeyen Atölye ve Araçlar kartları anında `opacity: 1` açılacak biçimde düzeltildi; (b) mobil 3 direk kartındaki `"6 yöntem · ..."` / `"5 canlı gör..."` kesilmeleri `mobileStatusText` ile sıfırlandı; (c) mobil kahraman üst satırındaki sarkan nokta (`·`) gizlendi; (d) pasif Direk `03` köşesindeki ince boya taşması `opacity-85` + `overflow-hidden` kaldırılıp üst çubuğun yalnızca aktif karta bağlanmasıyla giderildi.
- **Nasıl doğrulandı?**
  - **Birim Testleri (`npx --yes tsx --test tests/ingilizce/*.test.ts`):** **127/127 geçti (14 suite · 12 dosya · 0 hata)** — yeni `grammar-hub-architecture.ts` testleri (`buildGrammarPillarSummaries`, `buildCefrLevelCards`, `groupTopicLabsByCategory`) ve `us-english-corpus.test.ts` dâhil.
  - **2 Turlu Canlı Headless Chromium Doğrulaması (`http://localhost:3000`):** Masaüstü `1440×900` (Koyu + Açık `Mimari Porselen`, 3 direk kartı, 6 CEFR kartı → `A1` 5 ünite ızgarası → `Ünite 01` tek başlıklı rehberli ders, `02 Pratik Atölyesi` 6 yöntem + 24 konu + oturum `Atölye ›` ekmek kırıntısı, `03 İnteraktif Araçlar` 5 Bento kartı anında görünür + `Araçlar ›` ekmek kırıntısı) ve Mobil `390×844` (3 direk kartı `0` kesilme, tek satır kahraman başlık, `overflow: false`, `blurred: 0`, `selects: 0`, `searchInputs: 0`, `errors: []`).
  - Final `compile_applet` (`vite build`) ve `lint_applet` (`tsc --noEmit`) birlikte sıfır hata ile geçti.

---

## 2026-12-17 · `T-19` — Canlı Cümle Mutasyon Makinesi (`03`): 6 Eksen × 1.320 Kombinasyon, Cümle Mimarisi, Delta Açıklama, Aktif Yazmalı Tahmin & 2 Sütunlu Mimari Kontrol Paneli

- **Ne istendi?**
  - Canlı Cümle Mutasyon Makinesi (`03`) ekranının hem dilbilgisi/pedagoji derinliği hem de görsel mimari ve etkileşim kalitesi açısından baştan sona mükemmelleştirilmesi.
- **Neden istendi?**
  - Kullanıcının paylaştığı mevcut ekran görüntüsünde 10 cümle 2 satırlık geniş çip duvarı oluşturuyor, kontrol anahtarları çok dikey uzandığı için masaüstünde cümleyi görürken 4. ve 5. eksenlere ulaşmak kaydırma gerektiriyordu; ayrıca yalnızca 4 zaman destekleniyor (`Present/Past Continuous` ve `Modal` yok), "Az Önce Ne Değişti?" kutusu zaman değiştirildiğinde bile hâlâ etken çatıdan bahsediyor ve "Kendin Tahmin Et" modu yalnızca metni gizleyip aktif yazma/kontrol sunmuyordu.
- **Ne yapıldı?**
  - **1. 6 Eksenli Motor & 1.320 Kombinasyon (`src/lib/ingilizce/grammar-sentence-mutator.ts`):**
    - `MutatorTense` 4'ten **6 zamana** çıkarıldı (`present`, `present-continuous`, `past`, `past-continuous`, `present-perfect`, `future` — `is being built`, `were not being delivered` dâhil); tüm 10 `MUTATOR_CORE_SENTENCES` kaydına `ing` ve doğal Türkçe ünlü uyumlu çekim kökleri (`trInfActive`, `trInfPassive`, `trStemPresentCont`, `trPassivePresentCont`) eklendi.
    - Geriye dönük uyumlu **6. eksen `MutatorModal` (`none` | `can` | `should` | `must`)** eklendi (`cannot`/`can't`, `shouldn't`, `mustn't`, `must be developed` edilgen kip ve öncelik kilitleri: `Koşul` zaman+modalı, `Modal` zamanı kilitler).
    - Her dönüşüme birebir `res.en` oluşturan **Cümle Mimarisi (`slots: MutatorBlueprintSlot[]`)**, yalnızca son dokunuşta değişen ekseni açıklayan **`explainMutationDelta(core, prevState, nextState)`**, aktif cümle ve duruma özel **`commonMistake` ("Nasıl Olmalı?")**, 4 tek dokunuşlu **`MUTATOR_CURATED_RECIPES`** (`Şu An Edilgen`, `Edilgen Geçmiş Soru`, `3rd Cond. Pişmanlık`, `Resmi Zorunluluk`) ve aktif yazmalı denetleyici **`evaluateMutatorPrediction(userInput, targetEn)`** (birebir / kısaltma-üslup farkı / LCS kelime geri bildirimi, sıfır sahte puan) eklendi.
  - **2. Mimari Kontrol Paneli & Sıfır-Spoiler Tahmin Sahnesi (`src/components/ingilizce/lab-sentence-mutator.tsx`, `src/components/ingilizce/grammar-interactive-labs.tsx`):**
    - 10 cümle tek satırlık yatay şeride alındı (masaüstünde `<` / `>` kaydırma okları + kenar geçiş maskesi); altına 4 tek dokunuşlu `Hızlı tarif:` şeridi eklendi.
    - CSS Grid duyarlı sıralama kuruldu: Masaüstünde (`1440×900`) solda `Canlı Sahne` + `Cümle Mimarisi` + `Az Önce Ne Değişti?` + `Nasıl Olmalı?`, sağda `lg:sticky` kompakt 6 eksenli kontrol paneli (tüm 6 eksen tek ekranda kaydırmasız görünür); mobilde (`390×844`) `Canlı Sahne` → hemen altında `6 Eksenli Kontrol Paneli` → açıklama kartları akar.
    - `Önce → Şimdi` karşılaştırma şeridi, LCS değişen kelime vurgusu, 12 adımlı `Geri Al (N)` geçmişi ve aktif yazmalı **"Kendin Tahmin Et"** (yazarak kontrol, ipucu, cevabı aç) eklendi; Laboratuvar `03` kart özeti `10 çekirdek cümle · 6 eksen · 1.320 kombinasyon` olarak güncellendi.
  - **3. 2 Turlu Canlı Tarayıcı Öz-Eleştirisi ve Düzeltmeler:**
    - 1. turda yakalanan 5 kusur düzeltildi: (a) "Kendin Tahmin Et" modunda `Az Önce Ne Değişti?` kutusunun `would have + V3` ipucunu sızdırması (spoiler) `!hiddenForPrediction` içine alınarak sıfırlandı; (b) mobilde kontrol paneli açıklama kartlarının üstüne, canlı sahnenin hemen altına taşındı; (c) 10 cümle şeridine masaüstü `<` / `>` kaydırma düğmeleri eklendi; (d) mimari blok boşlukları sıkılaştırıldı; (e) mobil tarif şeridine kenar geçiş maskesi eklendi.
- **Nasıl doğrulandı?**
  - **Birim Testleri (`npx --yes tsx --test tests/ingilizce/*.test.ts`):** **126/126 geçti (14 suite · 12 dosya · 0 hata)** — tüm **1.320 kombinasyonun** eksiksiz İngilizce/Türkçe ünlü uyumu, `slots` birebir metin yeniden kurulumu (`reconstructed === res.en`), `wrongEn !== rightEn`, kilit bayrakları, `explainMutationDelta`, `MUTATOR_CURATED_RECIPES`, `evaluateMutatorPrediction` ve `us-english-corpus.test.ts` (%100 US English) dâhil.
  - **2 Turlu Canlı Headless Chromium Doğrulaması (`http://localhost:3000`):** Masaüstü `1440×900` (Koyu + Açık `Mimari Porselen` tema, 6 eksen kat üstünde görünür, `Hızlı tarif` → `Önce → Şimdi` + `Geri Al`, aktif tahmin yazma & sıfır spoiler) ve Mobil `390×844` (canlı sahne altında kontrol paneli, `overflow: 0`, `blurredVisible: 0`, `consoleErrors: 0`).
  - Final `compile_applet` (`vite build`) ve `lint_applet` (`tsc --noEmit`) birlikte sıfır hata ile geçti.

---

## 2026-12-17 · `T-18` — İnteraktif Zaman Çizelgesi (`02`): 12 Duraklı Hassas Kronolojik Scrubber, B2–C2 Karmaşık Cümleler, Gerçek Olumlu/Olumsuz/Soru Dönüşümü ve "Nasıl Kurulur / Nasıl Olmalı?" Rehberi

- **Ne istendi?**
  - İnteraktif Zaman Çizelgesi'ndeki geçmiş–şimdi–gelecek kaydırma çubuğu ve görsel göstergesinin çok daha kaliteli ve açıklayıcı hâle getirilmesi, kaydırdıkça cümlelerin canlı dönüşmesi, daha karmaşık cümlelerin eklenmesi ve cümlelerin nasıl kurulması / nasıl olması gerektiğinin net biçimde gösterilmesi.
- **Neden istendi?**
  - Kullanıcının paylaştığı mevcut ekran görüntüsünde standart tarayıcı `<input type="range">` çubuğu yalnızca 3 kaba bölge (`Past/Present/Future`) arasında atlıyor, sürüklerken `Şimdi` yazısında tarayıcı metin seçimi kalıyor, `Olumlu/Olumsuz/Soru` sekmeleri yalnızca alt formül satırını değiştirip ana İngilizce/Türkçe cümleyi sabit bırakıyor ve yalnızca tek basit cümle seviyesi sunuyordu.
- **Ne yapıldı?**
  - **1. 12 Duraklı Kronolojik Motor & "Nasıl Kurulur / Nasıl Olmalı?" Verisi (`src/lib/ingilizce/grammar-tense-timeline.ts`, `src/lib/ingilizce/grammar-tense-timeline-advanced.ts`):**
    - 12 İngilizce zaman uzak geçmişten uzak geleceğe tek sürekli eksene dizildi (`CHRONOLOGICAL_TENSE_ORDER`, `CHRONOLOGICAL_STOP_META`, `coordinateToChronologicalTenseId`, `tenseIdToChronologicalCoordinate`, eski `coordinateToTimeZone` uyumluluğu korunarak).
    - 12 zaman × 3 kutup (`positive`/`negative`/`question`) için adım adım mimari yapı taşları (`TENSE_GUIDANCE`) ve her zamanın en sık yapılan hatasını gösteren `correctVsWrong` (`wrongEn` → `rightEn` + `whyTr`) eklendi.
    - 6 senaryo × 12 zaman için **72 yeni çok cümlecikli %100 US English ileri (B2–C2) cümle** (`ADVANCED_TENSE_EXAMPLES`: `anchorClauseEn`, `anchorLabelTr`, `slots`, `negative`, `question`) ve 72 temel cümlenin gerçek `negative`/`question` dönüşümleri (`CORE_SCENARIO_POLARITIES`) + saf çözümleyici `resolveTimelineSentenceView` (toplam **432 benzersiz çözümlenmiş cümle varyantı**) yazıldı.
  - **2. Hassas Mimari SVG Sahnesi & Dokunsal 12 Duraklı Scrubber (`src/components/ingilizce/timeline-stage-visual.tsx`):**
    - `TimelineDiagramSvg`: 3 renk-kodlu zaman bölgesi (Geçmiş `sky`, Şimdi `teal`, Gelecek `amber`), `ŞİMDİ · NOW` elmas işaretli dikey ekseni, `1 → 2` sıralı oklar, akış okları, ileri cümlelerde gerçek senaryo zaman çıpasını gösteren dinamik kapı etiketi (`anchorLabelOverride`), başlık metnini asla kesmeyen alt kılavuz iğnesi ve doğrudan SVG üzerinde pointer sürükleme desteği.
    - `ChronologicalScrubberBar`: Pointer-capture destekli özel erişilebilir kaydırıcı (`role="slider"`, `touch-none select-none` ile sıfır metin seçimi), kenarlarda güvenle sınırlanan yüzen `CEFR · Zaman` göstergesi, 12 tıklanabilir numaralı durak (`1–12`), bölge hızlı atlama ve `‹ Önceki` / `▶ Akış` (otomatik tur) / `Sonraki ›` kontrolleri.
  - **3. Canlı Cümle Dönüştürücü & Öğretici Kurulum Rehberi (`src/components/ingilizce/lab-tense-timeline.tsx`, `src/components/ingilizce/grammar-interactive-labs.tsx`):**
    - `Temel (A1–B1)` ↔ `İleri · Karmaşık (B2–C2)` seviye anahtarı (Karşılaştırma Modunda da aktif!), çift vurgulu canlı cümle (`DualHighlightedSentence`: ana zaman fiili + yan cümlecik zaman çıpası alt çizgisi), gerçek canlı `Olumlu / Olumsuz / Soru` dönüşümü (sesli okuma ve tekrar düğmesi de anlık dönüşen cümleyi okur!), numaralı rol bloklarıyla **"Nasıl Kurulur?"** mimarisi, **"Nasıl Olmalı? · Doğru vs. Yanlış"** bloğu ve `01–12` kronolojik indeksli 3×4 matris.
    - Canlı tarayıcı öz-eleştirisiyle 3 kusur giderildi: (a) hızlı sürüklemede cümle güncellemesini kuyruğa sokan `<AnimatePresence mode="wait">` kaldırılıp sıfır gecikmeli GPU yerleşimine geçildi; (b) mobil 390px okunabilirliği için SVG `viewBox` oranı sıkılaştırıldı (`560×162`), playhead çizgisi başlık altına alındı ve yüzen gösterge `23%..77%` bandına çekildi; (c) bloklar arası sarkan `+` ayraçları yerine numaralı rol başlıkları (`1 · ÖZNE`, `2 · YARDIMCI`...) kullanıldı.
- **Nasıl doğrulandı?**
  - **Birim Testleri (`npx --yes tsx --test tests/ingilizce/*.test.ts`):** **126/126 geçti (14 suite · 12 dosya · 0 hata)** — 12 durak koordinat gidiş-dönüşleri, 432 çözümlenmiş temel/ileri × olumlu/olumsuz/soru varyantı, `anchorClauseEn`/vurgulama bütünlüğü ve `us-english-corpus.test.ts` (%100 Amerikan İngilizcesi denetimi) dâhil.
  - **3 Turlu Canlı Headless Chromium Doğrulaması (`http://localhost:3000`):** Masaüstü `1440×900` (Koyu + Açık `Mimari Porselen` tema), Karşılaştırma Modu, pointer ile `12% → 90%` canlı sürükleme (`Future Perfect`, `selectedAfterDrag: ""`), `Olumlu → Olumsuz → Soru` anlık dönüşümü ve Mobil `390×844` (Durak `11` ve Durak `12` üst + mimari görünüm: `overflow: 0`, `blurredVisible: 0`, `consoleErrors: 0`).
  - Final `compile_applet` (`vite build`) ve `lint_applet` (`tsc --noEmit`) birlikte sıfır hata ile geçti.

---

## 2026-12-17 · `T-17` — Giriş Ekranı 3 Halkalı Canlı Obsidyen Spiral, Merkezden Pürüzsüz Kart Yükselmesi ve Kare Kare Hareket Cilası

- **Ne istendi?**
  - Giriş ekranındaki arka gri obsidyen kartların hafifçe canlı oynaması, sağa veya sola atılan kartın ardından arkadan gelen kartın takılmadan düzgün yükselmesi, yeni kartın soldan gelme sorununun kökünden çözülmesi ve tüm giriş sahnesinin kare kare incelenerek yüksek stabillik ve hızda mükemmelleştirilmesi.
- **Neden istendi?**
  - Kullanıcı kartı sağa/sola attığında yeni kartın soldan kayarak geldiğini ve arka gri plakaların neredeyse hareketsiz kaldığını gözlemledi; kök neden analizinde Motion'ın `drag="x" dragConstraints={{ left: 0, right: 0 }}` geri-yay sızıntısının paylaşılan `dragX` üzerinden yeni kartı yatay savurduğu, `dragX.set(0)` anında spiral torkunun geri sıçradığı ve 2 halkalı çok koyu obsidyen plakaların salınımının ekranda zayıf okunduğu saptandı.
- **Ne yapıldı?**
  - **1. 3 Halkalı Canlı Ters-Faz Obsidyen Spiral & Açısal İvme Aktarımı (`src/index.css`, `src/lib/ingilizce/welcome-stack.ts`, `src/components/ingilizce/welcome-stack-reveal.tsx`):**
    - `ObsidianSpiralStage` sıfır-dikişli 3 orantılı ön-boyalı `<canvas>` halkasına (`outer` `8..12` / `mid` `4..7` / `inner` `0..3`, `splitWelcomeSpiralThreeRings`, sıfır `<svg>`, sıfır `ctx.shadowBlur`, `< 3 ms` tek seferlik çizim) yükseltildi.
    - Obsidyen plaka yüzeyi ve CNC pah kenarı (`topLuma: 43 - progress * 24`, `rimAlpha <= 0.68`) belirginleştirildi; 3 katmanlı ters-faz saf GPU salınımı (`.welcome-spiral-outer-drift` `9.4s`, `.welcome-spiral-mid-drift` `7.2s`, `.welcome-spiral-inner-drift` `5.6s`, `prefers-reduced-motion` korumalı) ve kademeli 1. perde iris açılışı eklendi.
    - Sürükleme sırasında dış/iç halka + orta halka ters torkla (`spiralCouplingDeg` ±6.8°, `midSpiralCouplingDeg` ∓3.4°) tepki verir; kart fırlatıldığında mevcut açı `spiralImpulse` MotionValue'suna aktarılıp ivmeli sönümlenerek arka plan sıçramasını tamamen giderir.
  - **2. Yeni Kartın Soldan Gelme Hatasının Kök Çözümü & Merkezden Sürekli Yükselme (`welcome-stack-reveal.tsx`, `welcome-stack.ts`):**
    - Motion `drag="x" dragConstraints` kaldırılarak yerine doğrudan `dragX` süren yerel Pointer Events motoru (`onPointerDown`/`Move`/`Up`/`Cancel` + mobil Safari için `window` `pointerup`/`pointercancel` güvenlik ağı, `pointermove` içinde `0` React `setState`, eşik altında manyetik geri yay, commit anında anında `dragX.stop(); dragX.set(0)`) kuruldu.
    - Sıradaki arka kart her an `x: 0, opacity: 1` konumunda bekleyip sürükleme boyunca `nextScale` (`0.935 → 0.99`), `nextY` (`10 → 0 px`) ve GPU parlaklık perdesi `nextDimOpacity` (`0.36 → 0.06`) ile açılır; commit anında `deckState = { headIndex, promo }` atomik güncellenir ve yeni ön kart `computeWelcomePromotionStart` başlangıcından (`x: 0`) kritik sönümlü `STACK_PROMOTE_SPRING` (`stiffness: 248, damping: 29, mass: 0.9`) ile tam merkezden sıfır sapmayla yükselir.
  - **3. Kare Kare Hareket Cilası (2 Turlu Canlı Tarayıcı İyileştirmesi):**
    - Fırlatılan kartlar kalan mesafeye orantılı süre ve `[1, 1, 0]` (`times: [0, 0.54, 1]`) sönümlemesiyle doğal ivmeyle çıkar (`.slice(-4)` eşzamanlı koruma).
    - `.welcome-hero-breathe` sınıfı sürükleme sırasında artık sökülmediğinden dikey kare-0 zıplaması yok; ortam arka ışığı `<AnimatePresence>` ile yumuşak crossfade yapar; otomatik kaydırma `useEffect`'i `isDraggingRef` kullanarak zamanlayıcıyı gereksiz sıfırlamaz; 3 metalik JPEG dokusu açılışta önceden decode edilir.
- **Nasıl doğrulandı?**
  - **Birim Testleri (`npx --yes tsx --test tests/ingilizce/*.test.ts`):** **124/124 geçti (14 suite · 12 dosya · 0 hata)** — `splitWelcomeSpiralThreeRings`, 3 halkalı `computeWelcomeSpiralCanvasSize`, `nextDimOpacity`/`midSpiralCouplingDeg` ve `computeWelcomePromotionStart` (`x === 0` sürekliliği) testleri dâhil.
  - **2 Turlu Kare Kare Canlı Headless Chromium Doğrulaması (`http://localhost:3000`):**
    - **Masaüstü (`1440×900`):** 3 halka (`outer`, `mid`, `inner`) `950 ms` aralıkta canlı ters-faz açıları üretti (`+4.67° → +6.98°`, `-6.40° → -7.72°`, `+5.99° → +4.70°`); yarım `+38 px` sürükleme aynı karta pürüzsüz geri döndü; hem **sağa** (`midInnerCx: 865.7 px`) hem **sola** (`midInnerCx: 574.1 px`) kart fırlatıldıktan sonra yükselen yeni kartın her karesinde merkez sapması **`0.00 px`** (`outerCx: 720.0`, sabit `innerCx: 722.2`); `canvases: 3`, `svgRects: 0`, `overflowX: false`, `errors: []`.
    - **Mobil (`390×844` + 6× CPU + `.webm` video + Kompakt `390×700`):** Hem sağa (`22/22` kare `maxCenterDevPx: 0`) hem sola (`16/16` kare `maxCenterDevPx: 0`) sürüklemede `0.00 px` yatay sapma; 6× CPU kısıtında `48 FPS`; `canvases: 3`, `svgRects: 0`, `blurs: 0`, `overflowX: false`, `errors: []`; `Başla` portal geçişi → `Anasayfa` (`welcomeGone: true, hasA1: true`); `390×700` ekran görüntüsünde `Başla` düğmesi görünüm içinde (`680/700`).
  - Final `compile_applet` (`vite build`) ve `lint_applet` (`tsc --noEmit`) birlikte sıfır hata ile geçti.

---

## 2026-12-17 · `T-16` — Giriş Ekranı Kökten Hızlandırma, 2 Katmanlı Ön-Boyalı CNC Obsidyen Spiral, 1:1 GPU Fiziği ve Sıfır-Takılmalı Portal

- **Ne istendi?**
  - Masaüstünde dahi hissedilen giriş ekranı kasmasının hem masaüstü hem mobil için kökünden çözülmesi, açılışın belirgin biçimde hızlandırılması ve animasyonların kalitesinin animasyonları eksiltmeden çok daha yüksek seviyeye çıkarılması.
- **Neden istendi?**
  - Kullanıcı masaüstünde dahi giriş ekranında belirgin kasma yaşadığını ve mobilde çok daha ağırlaşacağını bildirdi; adli tarayıcı profili (`BEFORE`) masaüstünde `32.4 FPS` (`maxDt: 1.566 ms`, `readyMs: 4.809 ms`, `9` uzun görev / `760 ms`), 6× CPU mobilde ise `17.9 FPS` (`readyMs: 15.994 ms`, `38` uzun görev / `5.442 ms`) ölçerek 6 ayrı kök darboğazı ortaya çıkardı.
- **Ne yapıldı?**
  - **1. Başlangıç Paket Bölünmesi & Ertelenmiş Worker Teslimi (`english-app.tsx`, `english-workspace.tsx`, `lexicon.worker.ts`, `lexicon-loader.ts`, `index.html`, `main.tsx`):**
    - `english-app.tsx` yalnızca `WelcomeStackReveal` + `ShopifyPortalTransition` içeren hafif açılış kabuğuna indirildi; ~2,5 MB'lık tüm ana uygulama (`DeckList`, `HomeHubView`, gramer, dinleme, ses, sözlük, keep-alive sekmeler) tembel yüklenen `english-workspace.tsx` modülüne ayrıldı ve `entryPhase === "welcome"` boyunca mount edilmez (yalnızca `Başla` hover/touch/tıklama veya `?autostart=1` anında yüklenir).
    - `lexicon.worker.ts` ve `lexicon-loader.ts` içine `deferDeliveryUntilEnter` eklendi: 7,9 MB sözlük t=0'da arka planda hemen indirilip önbelleğe alınır ve Worker RAM'inde ayrıştırılır; ancak 9.528 nesnelik `postMessage` yapısal klonlaması `signalLexiconAppEntered()` anına kadar tutulur (2. perdedeki `53–382 ms` donmalar tamamen yok oldu).
    - `index.html` ana IBM Plex Sans `.woff2` yazı tiplerini `<link rel="preload">` ile önceliklendirir; `main.tsx` PWA `registerSW` kaydını `requestIdleCallback` ile 1. perde sonrasına erteler.
  - **2. 2 Katmanlı Ön-Boyalı CNC Obsidyen `<canvas>` Spiral + Makas Açılışı (`welcome-stack.ts`, `welcome-stack-reveal.tsx`, `index.css`):**
    - 26 canlı dönen yarı saydam `<rect>` içeren `<svg>` (ve tel kafes çakışmaları) kaldırılarak `ObsidianSpiralStage` kuruldu: dış halka (`5..12`) ve sıkı iç yuva (`0..4`) bir kez `< 2 ms`'de (sıfır `ctx.shadowBlur`, 3 geçişli temas gölgesi + katı opak mat-titanyum dolgu + CNC üst-sol gümüş-grafit pah parlaması + gömülü dairesel vinyet) iki hafif `<canvas>` diskine boyanır (`computeWelcomeSpiralCanvasSize`, `splitWelcomeSpiralLayers`).
    - 1. perdede iki halka zıt yönlerde makas-açılışı (`-26° → 0°` / `+22° → 0°`) yaparak sinematik derinlik üretir; ardından yalnızca GPU compositor üzerinde dönen `.welcome-spiral-outer-drift` ve `.welcome-spiral-inner-drift` devreye girer.
  - **3. Sıfır-Re-Render 1:1 GPU Sürükleme Fiziği & Kart İşçiliği (`welcome-stack-reveal.tsx`, `welcome-stack.ts`):**
    - 3D dönen kartlardan tüm `mix-blend-overlay` kaldırıldı, tam ekran katman sayısı 7'den 2'ye indirildi, canlı kart gölge yarıçapı sıkılaştırıldı (`70px → 42px`), `.welcome-hero-breathe` ile masaüstü `heroTiltRef` 3D fare paralaksı ayrı katmanlara ayrıldı.
    - Tek `useMotionValue(0)` (`dragX`) + `useTransform` zinciri (`computeWelcomeDragPhysics`) bilek eğimini (`rotateZ`/`rotateY`), dikey yükselmeyi, akan metal parlamasını, sürekli zümrüt (`✓ Biliyorum`) / gül (`✕ Tekrarla`) damgasını, arkadaki sıradaki kartın 1:1 yükselişini ve iç spiral halkasının mekanik eşleşmesini sıfır React re-render ile sürer.
    - Çakışan `setTimeout(2500)` + `setInterval(4000)` çift zamanlayıcı hatası temiz zincirli `setTimeout` (`2600 ms` sakin başlangıç → `3600 ms` ritim) ile düzeltildi; parlak şampanya/platin üst çubuk metin gölgesi güçlendirildi.
  - **4. Sıfır-Takılmalı Organik Portal Geçişi (`portal-transition.ts`, `shopify-portal-transition.tsx`):**
    - `Başla` tıklamasındaki senkron WebGL GLSL gölgelendirici derleme duraklaması kaldırılarak 72 noktalı 3 geçişli lifli organik Canvas2D yırtılma motoru (`< 1 ms` ilk kare, `920 ms` süre, `180 ms` azaltılmış hareket, `useLayoutEffect` ref senkronu) kuruldu.
- **Nasıl doğrulandı?**
  - **Birim Testleri (`npx --yes tsx --test tests/ingilizce/*.test.ts`):** **124/124 geçti (14 suite · 12 dosya · 0 hata)** — yeni `computeWelcomeSpiralCanvasSize`, `splitWelcomeSpiralLayers` ve `computeWelcomeDragPhysics` testleri dâhil.
  - **Önce vs Sonra Canlı Headless Chromium Profili (`http://localhost:3000`):**
    - **Masaüstü (`1440×900`, 1× CPU):** Açılış süresi `4.809 ms → 787–1.792 ms`, `Başla → Anasayfa` geçişi `927 ms → 115–377 ms`, toplam uzun görev `9 (760 ms) → 2 (223 ms)` (**2. perdede 0 uzun görev!**), `act2` ort. `50.2 FPS` (`p50: 16.7 ms`), `svgRects: 26 → 0`, `canvases: 2`, `blurs: 0`, `overflowX: false`, `consoleErrors: []`.
    - **Mobil (`390×844`, 6× CPU):** Açılış süresi `15.994 ms → 3.407–5.558 ms` (**~3–4.7× daha hızlı**), uzun görevler `38 (5.442 ms) → 12 (2.713 ms)`, 1× CPU mobil açılış `652–681 ms` (`2` uzun görev, 2. perdede `0` uzun görev, `blurs: 0`, `overflowX: false`).
  - **Görsel & Hareket Video Denetimi (2 Tur):** `1440×900` (durağan + canlı sürükleme + `Başla` portal yırtılması → `Anasayfa`), `390×844`, `390×700`, `?autostart=1` ve `prefers-reduced-motion: reduce` ekran görüntüleri ve `.webm` hareket kayıtlarıyla incelendi; tel kafes çizgilerinin tamamen kaybolduğu, katı mat obsidyen spiralin ve dairesel portal açılışının pürüzsüz çalıştığı doğrulandı.
  - Final `compile_applet` (`vite build`) ve `lint_applet` (`tsc --noEmit`) birlikte sıfır hata ile geçti.

---

## 2026-12-17 · `T-15` — Revolut Card Ready İlhamlı Dikey (Portre) Makro Açılış, 13 Katmanlı Obsidyen Mimari Spiral ve Saf Beyaz Hap CTA

- **Ne istendi?**
  - `https://60fps.design/shots/revolut-card-ready-animation` referansındaki sinematik etki ve sadelikte, dikey (portre) formatta ve üst düzey bir giriş ekranı (`WelcomeStackReveal`) tasarlanması.
- **Neden istendi?**
  - Kullanıcı giriş ekranının yalnızca statik bir kart destesi değil; açılışta dikkat çeken, dikey formda mimari derinlik ve lüks donanım hissi veren, tek bakışta ürünü anlatan akıcı bir vitrin olmasını istedi.
- **Ne yapıldı?**
  - **Referans Kare Analizi & Saf Geometri Motoru (`src/lib/ingilizce/welcome-stack.ts`, `src/index.css`):**
    - `60fps.design/shots/revolut-card-ready-animation` referansı canlı tarayıcıda 4 anahtar karede incelendi (makro yakın plan köşe düşüşü → 3D geri çekilme & koyu katmanlı spiral açılışı → merkezde duran kart + 2 satırlı beyaz başlık + saf beyaz hap düğme).
    - `computeWelcomeHeroEntrance(isCompact)` eklendi (`macro`: `scale 2.22–2.32, y -156/-196, rotateZ +34°` → `settled`: `scale 1, rotateZ -9.5°, rotateX 7.5°, rotateY -9.5°`).
    - `computeWelcomeSpiralPlates(13)` eklendi: merkezdeki dikey kartın arkasından logaritmik büyüyen (`1.08 × 1.132^i`) ve saat yönünde (`+11.4°/adım`) kademelenen 13 mat obsidyen mimari plaka geometrisi üretir.
    - `MetallicCardFinish` 6 seçkin saten-anotize kaplamaya genişletildi: ilk vitrin kartı `ephemeral` için Revolut ilhamlı kobalt→iris mor→saten pembe-kırmızı `"revolut"` kaplaması; kaydırdıkça `"emerald"` (`resilient`), `"platinum"` (`eloquent`), `"champagne"` (`serendipity`) ve `"sapphire"` (`luminous`) kaplamaları gelir.
    - `src/index.css` içine saf GPU dönüşlü `.welcome-spiral-drift` (`rotate` + `translateZ(0)`, sürekli `scale` yeniden rasterleştirmesi olmadan) ve `.welcome-hero-breathe` eklendi (`prefers-reduced-motion` korumalı).
  - **Sinematik Dikey Sahne & 3 Turlu Canlı Öz-Eleştiri Cilası (`src/components/ingilizce/welcome-stack-reveal.tsx`):**
    - `ObsidianSpiralVortex` (`memo`): 13 mat obsidyen plakayı `0` SVG `feGaussianBlur` filtresi, `0` CSS `filter` ve `0` mobil `backdrop-blur` ile tek hafif vektör `<svg>` içinde çizer; 1. perde açılışında kartın makro düşüşüyle eşzamanlı (`scale 0.66 → 1, rotate -38° → 0°`) açılır.
    - Masaüstünde DOM ref tabanlı sıfır `setState` 3D fare eğim paralaksı, 1:1 yatay parmak/fare kaydırma, sakin otomatik önizleme kaydırması, klavye kısayolları (`Enter`/`Space`/`ArrowDown`, `ArrowLeft`/`ArrowRight`), 2 satırlı net beyaz başlık (`Kartları kaydır,` / `kalıcı öğren`) ve Revolut'un imzası saf beyaz tam genişlik hap `Başla` düğmesi (`data-testid="welcome-enter-btn"`, dokunulan tam `(clientX, clientY)` noktasından `ShopifyPortalTransition` başlatır) kuruldu.
    - **Canlı Tarayıcı Öz-Eleştiri Düzeltmeleri (4 Tur):**
      1. Arka yuvadaki dik kutu çakışması ve kenardan taşan 2. kart kalabalığı kaldırıldı; sıradaki kart yalnızca sürükleme/kaydırma anında spiralin gözünden yükselir.
      2. `ObsidianSpiralVortex` plaka başına 5 `<rect>` (65 öğe) yerine 2 `<rect>`'e (26 öğe, **%60 daha az GPU overdraw**), katman boyutu `min(152vmax, 1140px)` sınırına indirildi ve tam ekran gradient `transition-[background]` yeniden boyaması kaldırıldı.
      3. Kompakt mobilde (`390×700`, `192×278` kart) `C1 · sıfat` ile `✓ Biliyorum` damgasının temas etmesini önleyen tipografi sıkılaştırması ve portre telefonda spiral kenar parlamasını belirginleştiren genişletilmiş vinyet eklendi.
- **Nasıl doğrulandı?**
  - `npx --yes tsx --test tests/ingilizce/*.test.ts`: **124/124 test geçti (14 suite · 12 dosya · 0 hata)** — `computeWelcomeHeroEntrance`, `computeWelcomeSpiralPlates(13)` monotonik ölçek/açı/opaklık ve `"revolut"` kaplama testleri dâhil.
  - Canlı headless Chromium 4 turlu görsel ve işlevsel doğrulama (`1440×900` masaüstü + `390×844` standart mobil + `390×700` kompakt mobil): tüm ekranlarda `overflowX: false` (`390 === 390`), `blurCount: 0`, `svgRects: 26`, `Başla` düğmesi görünüm içinde (`816/844` ve `680/700`), `Başla` tıklamasıyla `ShopifyPortalTransition` → `Anasayfa` geçişi (`welcomeGone: true, hasA1: true`), `0` konsol hatası ve `0` uyarı.
  - Final `compile_applet` (`vite build`) ve `lint_applet` (`tsc --noEmit`) birlikte sıfır hata ile geçti.

---

## 2026-12-17 · `T-14` — Giriş Ekranı Dikey (Portre) Albenili 3D Metalik Kart Yelpazesi

- **Ne istendi?**
  - Giriş ekranındaki (`WelcomeStackReveal`) 5 yatay fırçalanmış metalik kartın dikey (portre) formata çevrilmesi ve daha albenili, seçkin bir görsel işçilikle yeniden tasarlanması.
- **Neden istendi?**
  - Yatay kartlar (`284×186` / `376×240`) özellikle dikey mobil ekranlarda kısa kalıyor, örnek cümleleri tek satırda kesiyor ve lüks koleksiyon/metal kart hissini yeterince vurgulamıyordu.
- **Ne yapıldı?**
  - **Dikey Portre Oranları & 3D Yelpaze Geometrisi (`src/lib/ingilizce/welcome-stack.ts`):**
    - `computeWelcomeCardDimensions(isCompact, viewportHeight)` saf yardımcısı eklendi: masaüstünde `252×364` (kısa masaüstünde `222×320`), standart mobilde `212×306`, kompakt mobilde (`< 740px` yükseklik) `184×266` dikey kart oranları ve kırpılmasız sahne yüksekliği hesaplanır.
    - `computeWelcomeFanSlot` ve `computeWelcomeSwipeThrow` dikey kartlara göre yeniden kalibre edildi: ön kart zarif `+9.5°` eğimle durur, arka kartlar `-14.5°`'ye kadar gerçek bir el-yelpazesi yayında açılır; her arka kartın platin/şampanya/obsidyen sol metalik kenarı seçilir.
    - 5 vitrin kartına özgün Amerikan İngilizcesi IPA fonetik transkripsiyonları (`ipa`) eklendi (`/ɪˈfem.ər.əl/`, `/rɪˈzɪl.jənt/`, `/ˈel.ə.kwənt/`, `/ˌser.ənˈdɪp.ə.ti/`, `/ˈluː.mə.nəs/`).
  - **Albenili Dikey Metalik Kart İşçiliği & Eksiz Stüdyo Sahnesi (`src/components/ingilizce/welcome-stack-reveal.tsx`):**
    - Mevcut 3 hafif fırçalanmış metal dokusu (`109,1 KB`, `0` CSS `filter`, `0` mobil `backdrop-blur`) korunarak her metal bitiş (`platinum`, `champagne`, `obsidian`) için özel dikey stüdyo ışığı, CNC üst/sol parlama kenarı (`topSpecLine`, `leftSpecLine`), ince lazer iç çerçeve (`inset-[9px]`/`inset-[11px]`), köşede sessiz `01`–`05` seri numarası, orta-üst açık fırçalanmış metal ışık alanı ve altta tam 2 satırlık kesintisiz örnek cümle düzeni kuruldu.
    - `onEnterRef.current = onEnter` render içi ref yazımı `useLayoutEffect`'e taşındı (strict React Compiler uyumu).
    - 1. tur canlı tarayıcı öz-eleştirisi sonrası 4 görsel kusur giderildi: üst başlık şeridi + IPA okunurluğu için kontrollü üst karartma ve `57%` alt anote geçişi, orta-üst fırçalanmış metal parlaması (`44% 34%`), yönlü yan ışıkların üst sahneye alınarak alt vinyetteki yatay çizginin tamamen yok edilmesi ve masaüstü dikey hizalamanın sıkılaştırılması.
- **Nasıl doğrulandı?**
  - `npx --yes tsx --test tests/ingilizce/*.test.ts`: **124/124 test geçti (14 suite · 12 dosya · 0 hata)** — yeni `computeWelcomeCardDimensions` portre oran ve IPA testleri dâhil.
  - Canlı headless Chromium 2 turlu görsel doğrulama (`1440×900` masaüstü + `390×844` standart mobil + `390×700` kompakt mobil): tüm ekranlarda `scrollWidth === innerWidth`, `blurCount: 0`, `Başla` düğmesi ve etiketi kırpılmadan görünüm içinde, `ArrowRight` canlı kaydırma ve `welcome-enter-btn` → `Anasayfa` portal geçişi sorunsuz, `0` konsol hatası ve `0` uyarı.
  - Final `compile_applet` (`vite build`) ve `lint_applet` (`tsc --noEmit`) birlikte sıfır hata ile geçti.

---

## 2026-12-17 · `T-13` — `Dinle ve Anla` A1–C2 Kategori Merkezi, +100 Gerçek Hayat US English Parçası (120 Parça / 360 Cümle) ve `Tane tane` v3 Telaffuz Yükseltmesi

- **Ne istendi?**
  - `Dinle ve Anla` bölümünün 100 yeni gerçek hayat örneğiyle genişletilmesi, A1'den C2'ye seviye kategorilerine ayrılıp girişte sade ve şık bir kategori arayüzünde sunulması, her örneğin Amerikan İngilizcesine göre titizlikle seçilmesi ve `Tane tane` telaffuz modunda üst düzey işçilik sağlanması.
- **Neden istendi?**
  - Önceki 20 parça yalnızca A2–C1 aralığını kapsıyordu; yeni başlayanlar (A1) ve ileri/ustalık düzeyindeki (C2) kullanıcılar kendi kapasitelerine uygun doğrudan bir giriş ekranına ve zengin günlük hayat dinleme repertuvarına ihtiyaç duyuyordu.
- **Ne yapıldı?**
  - **100 Yeni Gerçek Hayat US English Parçası (Toplam 120 Parça / 360 Cümle · Her Seviyede Tam 20):**
    - Mevcut `lc-01`–`lc-20` kayıtları ve `ingilizce:listening-comprehension:v1` depolama şeması geriye dönük korunarak 4 modüler dosya eklendi: `listening-comprehension-types.ts`, `listening-comprehension-a1-a2.ts` (A1: `lc-21`–`lc-40`, A2: `lc-41`–`lc-56`), `listening-comprehension-b1-b2.ts` (B1: `lc-57`–`lc-70`, B2: `lc-71`–`lc-84`) ve `listening-comprehension-c1-c2.ts` (C1: `lc-85`–`lc-100`, C2: `lc-101`–`lc-120`); `listening-comprehension-data.ts` tüm 120 parçayı `A1 → C2` sırasında birleştirir.
    - Her parça 3 bağlantılı Amerikan İngilizcesi cümlesi, elle tasarlanmış Thought Groups (`breathGroups`), birebir `keyEvidenceEn`, uzunluk ipucu vermeyen dengeli 3 şık (`[40, 40, 40]` genel dağılım, her seviyede `6–7`) ve öğretmen açıklamaları içerir; 13 C1/C2 cümlesindeki bitişik uzun tireler eSpeak/Piper fonemleştirme netliği için boşluklu (` — `) hâle getirildi ve `lc-109`/`lc-112` şık uzunluk dengesi sıkılaştırıldı.
  - **Mimari A1–C2 Kategori Merkezi & Akıllı Devam (`listening-comprehension-view.tsx`, `listening-comprehension.ts`, `home-hub.ts`):**
    - `Dinle ve Anla` varsayılan olarak `"levels"` (A1–C2 Kategori Merkezi) görünümünde açılır: 6 temiz kart (`Temel`, `Günlük`, `Orta`, `Orta-İleri`, `İleri`, `Ustalık`), her kartta `mastered / 20` ve 3px turkuaz ilerleme çubuğu + altta `"Tüm seviyeler · Sıralı akış"` düğmesi; `HomeHubView` `"120 parça · A1–C2"` meta bilgisini gösterir.
    - Saf yardımcılar (`computeLevelMasterySummaries`, `findResumePassageIndex`, `findRecommendedListeningLevel`, `buildVisiblePassageDotIndices`) sayesinde seçilen seviye ilk kavranmamış parçadan açılır, alıştırmadaki `←` düğmesi A1–C2 merkezine döner, `"Tümü"` (120 parça) görünümünde kompakt 12'li kayan nokta penceresi çalışır ve `⋯` çekmecesinde 7 seviyeli (`Tümü` + `A1`–`C2`) hızlı geçiş bulunur.
  - **`Tane tane` v3 Telaffuz Yükseltmesi (`speech-pronunciation.ts`, `speech.ts`):**
    - Piper VITS `applyThoughtGroupPhonemeBreaths`: 1–2 fonemli artikellerin (`a`, `the`) doğal akışını bozmadan 3+ fonemli tamamen vurgusuz işlev kelimelerine hafif ikincil vurgu (`ˌ`) ekler; `—`/`–` tire sınırlarını çift boşluksuz nefeslendirir.
    - Cihaz Sesi `prepareBrowserSpeech`: açık `breathGroups` dizisini kısa A1 (`short-phrase`) cümlelerinde de uygular; önbellek anahtarı `::darticulated-v3::` olarak güncellendi.
- **Nasıl doğrulandı?**
  - `npx --yes tsx --test tests/ingilizce/*.test.ts`: **124/124 test geçti (14 suite · 12 dosya · 0 hata)** — 120 parça / 360 cümle Thought Groups, TTS kısaltma/sembol filtresi, `us-english-corpus.test.ts` (%100 US English), Tane tane v3 ve Kategori Merkezi saf yardımcı testleri dâhil.
  - Canlı headless Chromium denetimi (`1440×900` masaüstü + `390×844` mobil, koyu & açık tema): 1. tur ekran görüntüsü öz-eleştirisinde mobilde `C2 · Ustalık` alt başlığı ve `"Tüm seviyeler · Sıralı akış"` alt metnindeki üç nokta kırpılması yakalanıp kısaltıldı; 2. tur doğrulamasında sıfır kırpılma (`allSubClipped: false`), `1 / 20` canlı ilerleme çubuğu, `"Tüm seviyeler"` akıllı devam (`2 / 120` + 12'li nokta penceresi), `overflow: false`, `blurred: 0`, `ZERO_FAILED_REQUESTS` ve `0` konsol hatası doğrulandı.
  - Final `compile_applet` (`vite build`) ve `lint_applet` (`tsc --noEmit`) birlikte sıfır hata ile geçti.

---

## 2026-12-16 · `T-12` — Dürüst Çapraz Denetim, A1–C2 Seviye Doğrulaması, 120 Temel US Eklemesi ve 3 Bağımsız Kör Yeniden Denetim Turu

- **Ne istendi?**
  - `T-11` dâhil hem son yapılan işlerin hem de önceki tüm modüllerin dürüstçe yeniden denetlenmesi; Amerika'da günlük hayat için eksik kelimelerin eklenmesi, gereksiz/mükerrer kayıtların silinmesi, A1'den C2'ye tüm kelimelerin doğru seviyede olup olmadığının kontrol edilmesi ve tüm düzeltmelerin ardından 3 bağımsız denetim turuyla kaçırılan her ayrıntının sıfırlanması.
- **Neden istendi?**
  - Büyük korpus dönüşümlerinde gizli totolojiler, eski modüllerde unutulan BK ifadeleri, yeniden adlandırılmış başlıklarda kalan eski A–Z bölüm harfleri, Türkçe notlardaki İngiliz RP fonetiği, belirgin CEFR seviye kaymaları ve Amerika'da her gün kullanılan eksik kelimeler kalabiliyordu.
- **Ne yapıldı?**
  - **Sözlük Derin Kusur Temizliği (`public/data/ingilizce-lexicon.v1.json`):**
    - `B2-2245 (underground)` (var olmayan `Chicago Underground` → Manhattan metro tünelleri), `B2-2375 (whiskey)` (totoloji temizliği), `C1-0881 (verandah → veranda)`, `C1-0673 (repellant → repellent)`, `B1-1097 (leapt → leaped)`, `B2-0205 (bloody)` (BK argo → US gerçek anlam), `A2-0390 (return → round-trip)`, `B1-1260`/`C1-0126` (`gearbox/handbrake → transmission/parking brake`), `B1-0720`/`B1-1456`/`B1-1513` (`optician → optometrist`), `B2-0992 (four-nil → four-nothing)`, `B2-2203 (trolley)`, 13 fiziksel `queue → line/lined up` cümlesi, 3 apartman `caretaker → building manager` cümlesi, `A1-0214 (coach)`, `A2-0272 (cricket)`, `A2-0587 (jelly)`, `A2-1126 (timetable)`, `B2-1567 (pint)`, `B2-1570 (pitch)`, `B2-2177 (tramp)`, `C1-0466 (lavatory)`, `C2-0317 (fete)`, `A2-0743 (orphan)`, 4 para birimi EN/TR uyumsuzluğu (`B2-1529`, `PV-069`, `B2-0189`, `B2-0743`) ve 3 `şehirler arası otobüs → uzun yol otobüsü` düzeltildi; `B2-0318 (chip)` ve `C2-0668 (redundancy)` 6'şar özgün US çok-anlamlı cümleye çıkarıldı.
  - **7 Çöp / Mükerrer Kart Temizliği:** `B1-1258 (ness)`, `B2-1216 (ling)`, `C1-0844 (turn to)`, `ED-054 (take place)`, `ED-154 (miss the point)`, `ED-299 (deal with)`, `ED-325 (can't help + -ing)` çıkarıldı.
  - **165 Belirgin CEFR A1–C2 Seviye Düzeltmesi (Kullanıcı İlerlemesi Korunarak):** `item.id` değerlerine dokunulmadan yalnızca `item.t` güncellendi (ör. `B2-0854 friendly` → A1, `B1-0754 finger` / `B1-0777 foot` / `B1-0160 backpack` / `B1-1307 ocean` → A1; `B2-1174 laptop` / `B2-0149 backyard` / `B2-1482 pajamas` / `B2-1705 rainbow` / `B2-1290 microwave` / `C1-0051 aquarium` → A2; `B2-1579 plumber` / `C1-0093 carpenter` / `C1-0910 wrench` → B1; `A1-0907 smith` / `A2-0201 chirp` / `A2-0441 flea` / `A2-1206 weep` → B2; `A2-0786 pilgrim` / `B1-0818 gall` → C1).
  - **120 Temel Günlük Amerikan İngilizcesi Kelimesi Eklendi (`9.415 → 9.528` kart, `32.959` cümle):**
    - `A1` (+15: `fall` [isim], `restroom`, `sneakers`, `closet`, `faucet`, `eraser`, `french fries`, `potato chips`, `ketchup`, `donut`, `hoodie`, `charger`, `cashier`, `groceries`, `shopping cart`), `A2` (+45: `crosswalk`, `freeway`, `flashlight`, `zip code`, `middle school`, `janitor`, `appetizer`, `leftovers`, `refill`, `oatmeal`, `peanut butter`, `bagel`, `muffin`, `waffle`, `smoothie`, `flip-flops`, `sweatpants`, `sunscreen`, `lotion`, `deodorant`, `mattress`, `broom`, `mop`, `dryer`, `toaster`, `blender`, `vacuum cleaner`, `detergent`, `hanger`, `patio`, `stoplight`, `road trip`, `motel`, `campfire`, `brunch`, `podcast`, `barista`, `coupon`, `squirrel`, `gasoline`, `air conditioner`, `earbuds`, `boarding pass`, `green onion`, `carry-on`), `B1` (+48: `interstate`, `overpass`, `curb`, `alley`, `turn signal`, `license plate`, `pickup truck`, `sedan`, `round-trip`, `one-way`, `attorney`, `realtor`, `checking account`, `savings account`, `emergency room`, `paycheck`, `intern`, `freelancer`, `layoff`, `thermostat`, `laundromat`, `dumpster`, `stroller`, `crib`, `pacifier`, `bathrobe`, `tuxedo`, `bangs`, `cilantro`, `beet`, `pretzel`, `hurricane`, `blizzard`, `wildfire`, `heat wave`, `sunburn`, `national park`, `campground`, `kayak`, `raccoon`, `nickel`, `buck`, `gratuity`, `bleach`, `comforter`, `nightstand`, `layover`, `jet lag`), `B2` (+12: `copay`, `deductible`, `severance`, `arugula`, `fahrenheit`, `quart`, `playoffs`, `touchdown`, `home run`, `tailgate`, `potluck`, `credit score`).
    - Güncel dağılım: `A1: 1.177, A2: 1.352, B1: 2.158, B2: 2.362, C1: 903, C2: 871, PV: 240, GK: 115, ED: 350` (`toplam 9.528`).
  - **`T-11` Dışı Eski Modüllerde Bulunan Kusurlar:** `grammar-data-b2.ts` (`at the optician's → at the optical shop`), `grammar-lab-data-active.ts` (`avoid queues → avoid long lines`), `grammar-tense-timeline.ts` (`Dublin → Seattle`), `supplemental-glossary.ts` (`pickup` bileşen kaydı eklendi).
  - **3 Bağımsız Kör Yeniden Denetim Turunda Yakalanıp Sıfırlanan Ek Kusurlar:**
    - **Kör Tur 1 (Yapısal & A–Z Dizini):** `T-11`'de yeniden adlandırılan 15 US kartının A–Z bölüm harfinin (`item.s`) hâlâ eski BK baş harfinde kaldığı yakalandı (`A1-0195 movie theater: C→M`, `A1-0636 cell phone: M→C`, `A2-0168 parking lot: C→P`, `A2-0450 soccer player: F→S`, `A2-0522 principal: H→P`, `A2-0779 gas station: P→G`, `B1-0292 ATM: C→A`, `B1-0318 talk show: C→T`, `B1-0325 dresser: C→D`, `B1-0435 zucchini: C→Z`, `B1-0603 trash can: D→T`, `B1-1437 mail carrier: P→M`, `B1-1466 elementary school: P→E`, `B2-0137 eggplant: A→E`, `B2-2349 vest: W→V`) ve tamamı düzeltildi; `A2-1143` tekrar eden kelime (`right right → right just`) temizlendi.
    - **Kör Tur 2 (Derin US Kalıpları & Fonetik IPA):** `B2-0495 (wing mirror → side mirror)`, `B1-1118`/`C1-0356`/`C2-0654` (`off/onto the pitch → off/onto the field`), `ED-330` (`small secondhand caravan → small used camper`), `C2-0673` (`BBC/Guardian` notu) ve 47 karttaki **51 İngiliz RP IPA transkripsiyonu** (`/əʊ/`, `/ɒ/`, `/ɪə/`, `/ʊə/` → Genel Amerikan `/oʊ/`, `/ɑː/`, `/ɪr/`, `/ʊr/`) düzeltildi; tüm `src/` dosyaları tarandı (`0` kullanıcıya dönük BK içeriği).
    - **Kör Tur 3 (Çapraz Referans, Mimari & Konfigürasyon):** Tüm `src/` ve `tests/` genelinde `0` kırık kart ID referansı, `0` bayat `9.452`/`9.415` sayısı, `0` mobil `backdrop-blur`, `0` `<select>`, `0` `type="search"`, `LEXICON_DATA_REV = "2026-12-16-us-english-v2"`, `metadata.json` (`requestFramePermissions: []`) ve `server.ts`/`vite.config.ts` kilitleri doğrulandı; yeni A–Z harf + ince BK + Genel Amerikan IPA koruma kuralları `tests/ingilizce/us-english-corpus.test.ts` içine kalıcı olarak eklendi.
- **Nasıl doğrulandı?**
  - `npx --yes tsx --test tests/ingilizce/*.test.ts`: **123/123 test geçti (14 suite · 12 dosya · 0 hata)** — Stage 4 Global QA (`32.959` cümle), `speech-pronunciation` (`9.528` kart) ve güçlendirilmiş `us-english-corpus.test.ts` dâhil.
  - Canlı headless Chromium doğrulaması (`1440×900` masaüstü + `390×844` mobil): Karşılama ekranında `"9.528 kelime · A1–C2 · Çevrimdışı"`, `Anasayfa`'da birebir güncel seviye sayıları (`A1 1.177`, `A2 1.352`, `B1 2.158`, `B2 2.362`, `C1 903`, `C2 871`, `PV 240`, `GK 115`, `ED 350`), `Sözlük`'te `movie theater`, `cell phone`, `restroom`, `copay`, `friendly (A1)` doğrulandı; mobilde `overflow: false` (`390/390`), `blurCount: 0`, `ZERO_FAILED_REQUESTS`, `0` konsol hatası ve `0` uyarı.
  - Final `compile_applet` (`vite build`) ve `lint_applet` (`tsc --noEmit`) birlikte sıfır hata ile geçti.

---

## 2026-12-16 · `T-11` — Tam Amerikan İngilizcesi (US English) Sözlük, Cümle ve İçerik Standardizasyonu (7 Turlu Derin Denetim)

- **Ne istendi?**
  - Uygulamadaki tüm kelimelerin, örnek cümlelerin, gramer/dinleme/kalıp içeriklerinin eksiksiz biçimde **Amerika'da kullanılan Amerikan İngilizcesine (US English)** göre düzenlenmesi, yalnızca İngiltere'de kullanılan gereksiz kelime ve cümlelerin ayıklanması, bundan sonra eklenecek tüm kelime ve cümlelerin bu standarda göre hazırlanması ve en az 5 kapsamlı denetim turuyla tüm hataların ve gözden kaçan ayrıntıların sıfırlanması.
- **Neden istendi?**
  - Sözlükte (`9.452` kayıt) ve `32.600+` örnek cümlede BK'ye özgü başlıklar (`lorry`, `petrol`, `flat`, `bookshop`, `motorway`, `fortnight`, `rubbish`, `trousers`, `cinema`, `mobile phone`, `dustbin`, `courgette`, `aubergine`, `whilst`, `amongst` vb.), `UK/US` eğik çizgili çift başlıklar, İngiliz yazımları (`colour`, `centre`, `realise`, `travelled`, `theatre`, `programme`, `grey`, `cheque`, `tyre`, `towards`, `learnt`), BK kalıpları (`at the weekend`, `in hospital`, `at university`, `have a shower`, `have got`, `on holiday`), Londra/£/€ bağlamları ve Türkçe notlarda BK–ABD kıyaslama kalabalığı bulunuyordu. Kullanıcının hedefi tutarlı, sade ve gerçek Amerikan İngilizcesiyle çalışmak.
- **Ne yapıldı?**
  - **Sözlük (`public/data/ingilizce-lexicon.v1.json`) — 7 Bağımsız Denetim & İyileştirme Turu:**
    - **Tur 1–2 (Ana Dönüşüm & Temizlik):** 37 saf BK/mükerrer BK kartı çıkarıldı (`9.452 → 9.415`; `A1: 1.162, A2: 1.229, B1: 2.121, B2: 2.411, C1: 912, C2: 871, PV: 240, GK: 115, ED: 354`), karşılığı olmayan BK kartları kullanıcı ilerlemesini korumak için **mevcut `id`'leri sabit tutularak** günlük US karşılıklarına dönüştürüldü (`A1-0195 movie theater`, `A1-0224 color`, `A1-0636 cell phone`, `A2-0168 parking lot`, `A2-0450 soccer player`, `A2-0779 gas station`, `B1-0292 ATM`, `B1-0603 trash can`, `B1-1437 mail carrier`, `B1-1466 elementary school`, `B1-1506 public transportation`, `B2-0137 eggplant`, `B2-0742 exclamation point`, `B2-0809 fire department`, `ED-043 take a course`, `ED-076 get some rest` vb.); `GK`/`ED` dışındaki tüm `UK/US` eğik çizgili başlıklar sade US başlığa indirildi (`0` slash başlık); `bundle.counts` ve `bundle.total` (`9415`) senkronize edildi.
    - **Tur 3 (Derin Anlam & Kalıp Denetimi):** Kalan `channelled → channeled`, `maths → math`, `to hospital → to the hospital`, `to university → to college`, `haven't got → haven't gotten`, `ring road → beltway`, `estate car → station wagon`, `trainers → running shoes`, `queue → line`, 34 futbol-anlamlı `football → soccer`, 18 tatil-anlamlı `holiday → vacation`, `purse` (US el çantası), `lift`, `revise/revision`, `accommodation`, `pound` (`sterlin` temizliği), `PV-041` (`dollars`) ve 75 BK karşılaştırma notu düzeltildi.
    - **Tur 4–5 (Kör Kalite Denetimi & Aşırı Değişim Geri Alma):** `B1-0444 crossing`, `B2-1549` (`an historian's → a historian's`) düzeltildi; resmî/millî bayram anlamındaki 10 `holiday` kaydında (`A1-0488`, `A1-1063`, `A2-0678`, `B1-0741`, `B1-1582`, `B1-1668`, `B2-0466`, `GK-009`, `GK-061`, `ED-185`) aşırı `vacation` dönüşümü geri alınarak EN/TR anlam uyumu %100 sağlandı.
    - **Tur 6 (Etiket `e.l`, Not `e.n` ve Kısaltma Cilası):** `A1-0002 (A.M.)`, `A1-0725 (P.M.)`, `B1-1097 (leaped)`, eksik 27 `sense` etiketi, 80 `e.l` BK rozeti ve 39 Türkçe not içi İngiliz yazımı temizlendi.
    - **Tur 7 (Tam Vurgu, Soru, Zengin Kart & Son `BK` Not Temizliği):** 35 vurgusuz cümle (`A1-0280`, `A1-0438`, `A1-0462`, `A1-0701`, `A2-0122`, `A2-0170`, `A2-0347`, `A2-0535`, `B1-0319`, `B1-0561`, `B1-0614`, `B1-1205`, `B1-1314`, `B1-1399`, `B1-1886`, `B1-1966`, `B2-0047`, `B2-0099`, `B2-0490`, `B2-0716`, `B2-0955`, `B2-0964`, `B2-1242`, `B2-1373`, `B2-1711`, `B2-1856`, `B2-1876`, `PV-015`), 7 `k:"q"` soru cümlesi, `C2-0620` non-`q` soru işareti, son 17 `BK` Türkçe notu düzeltildi; `B2-0318 (chip)` ve `C2-0668 (redundancy)` 3'er zengin Amerikan İngilizcesi anlam cümlesiyle 6'şar cümleye çıkarıldı (`32.634` toplam cümle).
  - **Sözlük Dışı Tüm İçerik Modülleri & Üstveri:**
    - `grammar-data-a2..c2.ts`, `grammar-lab-data-active.ts` (`pr-c2-04` US `to prison`), `grammar-lab-data-core.ts`, `grammar-lab-examples-*.ts`, `grammar-lab-topics-1..2.ts`, `grammar-tense-timeline.ts`, `grammar-corpus.ts`, `listening-comprehension-data.ts` (`lc-11`, `breathGroups` korunarak), `welcome-stack.ts` (`Fall light`), `phrase-expressions-stage2..3.ts` ve `supplemental-glossary.ts` (`cilantro`, `beet`, `disc`, `modal` eklendi) %100 Amerikan İngilizcesine uyarlandı.
    - `LEXICON_DATA_REV = "2026-12-16-us-english-v1"` artırıldı; UI/meta/manifest sayıları (`welcome-stack-reveal.tsx`, `settings-sheet.tsx`, `index.html`, `metadata.json` açıklaması, `vite.config.ts`) `9.415` olarak güncellendi.
  - **Kalıcı Korpus Koruma Testi & İkinci Beyin Kilidi:**
    - `tests/ingilizce/us-english-corpus.test.ts` (5 kapsamlı test) eklendi; `ISTEMEDIKLERIM.md`, `USER_PREFERENCES_AND_MINDSET.md`, `MISTAKES_AND_GUARDRAILS.md` (`H-16`), `DECISIONS.md` (`ADR-16`) ve `SITE_AKTARIM_REHBERI.md` kalıcı US standardıyla güncellendi.
- **Nasıl doğrulandı?**
  - `npx --yes tsx --test tests/ingilizce/*.test.ts`: **123/123 test geçti (14 suite · 12 dosya · 0 hata)** — yeni `us-english-corpus.test.ts` (5/5) ve `engine.test.ts` tüm A1–C2/PV/GK/ED vurgu, soru, Piper nokta ve Stage 4 Global QA (32.634 cümle) testleri dâhil.
  - Canlı headless Chromium doğrulaması (`1440×900` masaüstü + `390×844` mobil): Karşılama ekranında `"Fall light feels beautifully ephemeral."` ve `"9.415 kelime"`, `Anasayfa`'da `9.415` toplam ve birebir tüm güncel seviye sayıları (`A1 1.162`, `A2 1.229`, `B1 2.121`, `B2 2.411`, `C1 912`, `C2 871`, `PV 240`, `GK 115`, `ED 354`), `Sözlük`'te `playwright` kartında `Chicago` (`hasChicago: true, hasLondon: false`), `0` yatay taşma, `0` konsol hatası ve `0` uyarı.
  - Final `compile_applet` (`vite build`) ve `lint_applet` (`tsc --noEmit`) birlikte sıfır hata ile geçti.

---

## 2026-12-16 · `T-10` — `smitelagwar/muhendislik-site` Doğrudan Repo Analizi, React Compiler Uyumluluğu, Mobil Anlık Dokunma & Portal Hazırlığı

- **Ne istendi?**
  - Kullanıcının paylaştığı gerçek mühendislik sitesi reposunun (`https://github.com/smitelagwar/muhendislik-site`) incelenmesi, aktarımda gereken işin çoğunun doğrudan bu kaynak repoda halledilmesi ve `SITE_AKTARIM_REHBERI.md` dosyasının gerçek portal yapısına birebir uyarlanması.
- **Neden istendi?**
  - `smitelagwar/muhendislik-site` deposunun 15 Aralık `ADR-061` tabanında kaldığı, strict React Compiler ESLint kuralları (`react-hooks/refs`, `react-hooks/set-state-in-effect`), `initialSearch` SSR prop'u, özel Piper Worker hattı (`piper-worker-client.ts` / `piper.worker.ts`) ve `.ingilizce-scope` izolasyonu kullandığı tespit edildi. Bunları doğrudan kaynak kodda uyumlu hâle getirmek hem aktarım maliyetini ve hata riskini sıfıra indirir hem de gerçek telefonlarda hızı daha da artırır.
- **Ne yapıldı?**
  - **Doğrudan Portal Uyumluluğu & React Compiler ESLint Temizliği:**
    - `navigation-stage.tsx`, `english-app.tsx` ve `settings-sheet.tsx` içindeki tüm render-phase `ref.current = ...` yazımları `useLayoutEffect` içine taşındı (`react-hooks/refs` 0 ihlal).
    - `english-app.tsx` (`welcomeSettled`), `settings-sheet.tsx` (`open`, `resetNonce`, `activatedNonce`, `confirmResetTarget`) ve `grammar-roadmap-screen.tsx` (`prevWorkspaceSync`) içindeki tüm `useEffect` senkron `setState` çağrıları temizlendi (`react-hooks/set-state-in-effect` 0 ihlal + sıfır flash).
    - `english-app.tsx` doğrudan opsiyonel `initialSearch?: string` (`EnglishAppProps`) prop'u kabul eder hâle getirildi (`src/app/ingilizce/page.tsx` ile birebir uyumlu); `welcome-stack-reveal.tsx` hem Vite `string` hem Next.js `StaticImageData` destekleyen `resolveStaticAssetSrc` yardımcısı aldı.
  - **Ek Mobil Hız & Görsel Cila:**
    - `english-app.tsx` içindeki kademeli idle chunk ön ısıtması `welcomeSettled && bundle` anında (980 ms karşılama yelpazesi biter bitmez) başlayacak şekilde öne çekildi → mobil 4G'de ilk sekme tıklamasında JS chunk'ları zaten bellekte hazır.
    - `src/index.css`: tüm etkileşimli düğme/sekmelere `touch-action: manipulation` eklendi (mobilde 0 ms dokunma yanıtı); canlı ekran görüntüsü öz-eleştirisinde `Ayarlar` alt çekmecesinin arkasından %4 metin sızdığı görülünce mobil `@media` bloğunda `--glass-bg` ve `--glass-bg-strong` %100 opak (`#ffffff` / `#131317`) yapıldı (sıfır metin sızıntısı + sıfır GPU alpha-blend maliyeti).
  - **Gerçek `muhendislik-site` Reposuna Özel Handoff Rehberi (`/docs/SITE_AKTARIM_REHBERI.md`):**
    - Eksik 10 yeni dosyanın tam listesi, **`piper-worker-client.ts` + `piper.worker.ts` içine `delivery` ve `breathGroups` ekleme uyarısı** (yapılmazsa portalda `Tane tane` Thought Groups sessizce çalışmaz!), `.ingilizce-scope` CSS deltası, `public/ingilizce-sw.js` varlık önbelleği ve portalın 6 gerçek doğrulama komutu (`tsc -p tsconfig.next.json`, `eslint`, `check-ingilizce-parite.mjs`, `next build`, Playwright) eksiksiz işlendi.
- **Nasıl doğrulandı?**
  - `npx --yes tsx --test tests/ingilizce/*.test.ts`: **118/118 test geçti (14 suite · 11 dosya · 0 hata)**.
  - Canlı Chromium `390×844` mobil doğrulaması: karşılama ekranı görselleri sağlam, `Anasayfa → Ustalık Atölyesi` doğrudan geçiş sıfır flash, `Ayarlar` aç-kapa temiz, 45 ms hızlı 4 sekme stres testinde `activeCount: 1, visibleCount: 1, op: 1`, `blurredVisible: 0`, `overflowX: false`, `0` hata; ekran görüntüsü öz-eleştirisiyle yakalanan mobil çekmece şeffaflığı %100 opak olarak giderildi.
  - Final `compile_applet` (`vite build`) ve `lint_applet` (`tsc --noEmit`) birlikte sıfır hata ile geçti.

---

## 2026-12-16 · `T-09` — Mühendislik Sitesi (`muhendislik-site.vercel.app/ingilizce`) Aktarım ve Hız Rehberi

- **Ne istendi?**
  - Bu GitHub reposundaki `İngilizce` değişikliklerini mühendislik sitesine (`muhendislik-site.vercel.app/ingilizce`) aktaracak yapay zekâ ajanının nelere dikkat etmesi gerektiğini, canlı sitede tespit edilen hataları, hız/performans kurallarını ve Next.js/Vercel entegrasyon tuzaklarını anlatan kalıcı bir rehber hazırlanması ve `MASTER.md`'yi okuyan ajanın bunu doğrudan görmesi.
- **Neden istendi?**
  - Vite tabanlı bu çalışma reposundaki kodlar Next.js/Vercel tabanlı çok sayfalı mühendislik sitesine aktarılırken Vite→Next.js farkları (statik `.jpg` import'u, global `overflow: hidden` sızıntısı, Web Worker derlemesi, `/piper-wasm/*` MIME başlıkları, ana site layout'undan gelen `backdrop-blur` veya SSR çakışmaları) hızı ve stabiliteyi bozabiliyordu.
- **Ne yapıldı?**
  - `/docs/SITE_AKTARIM_REHBERI.md` oluşturuldu: birebir aktarılacak/aktarılmayacak dosya haritası, gerekli NPM paketleri, canlı sitede profilleyerek bulduğumuz tüm kök hatalar (`T-08` Keep-Alive, `pop-exit` remount, `H-15` WAAPI `anim.cancel()`, `H-01` Worker, `H-02` 0 `backdrop-blur`), Next.js/Vercel entegrasyon tuzakları (`welcome-stack-reveal.tsx` `StaticImageData`, izole tam ekran kabuk, `ssr: false`, MIME/cache başlıkları, middleware dışlamaları, `localStorage`/IndexedDB koruması) ve aktarım sonrası zorunlu doğrulama listesi tek yerde toplandı.
  - `/MASTER.md` Bölüm 1 (Dosya Haritası) ve Bölüm 2 (`READ BEFORE ACTING`) güncellenerek `MASTER.md`'yi okuyan her ajanın aktarım sırasında `/docs/SITE_AKTARIM_REHBERI.md` dosyasına yönlendirilmesi bağlayıcı hâle getirildi.
  - `docs/STATUS.md` ve `DEGISIKLIK_KAYDI.md` tutarlı biçimde güncellendi.
- **Nasıl doğrulandı?**
  - Rehberdeki tüm dosya sayıları (`src/components/ingilizce/` 47, `src/lib/ingilizce/` 77, `public/piper-wasm/` 5, `public/voice-samples/` 9, `tests/ingilizce/` 11 · 118 test), `"use client"` kapsamı, Worker yolları, statik görsel import'ları ve CSS sınıfları kaynak koddan birebir doğrulanarak yazıldı; `compile_applet` + `lint_applet` ile sıfır regresyon doğrulandı.

---

## 2026-12-16 · `T-08` — Canlı Site Profili, Yön-Duyarlı Keep-Alive GPU Geçiş Mimarisi ve Mobil Geçiş Hızlandırma

- **Ne istendi?**
  - Canlı üretim sitesinin (`https://muhendislik-site.vercel.app/ingilizce`) gerçek tarayıcıda incelenerek mobil sekme/ekran geçişlerindeki yavaşlığın kök nedenlerinin bulunması.
  - `Anasayfa ↔ Gramer ↔ Duy ve Seç ↔ Sözlük`, kart/ders alt ekranlarına giriş-çıkış ve `Ayarlar` dahil tüm geçişlerin animasyonları silmeden basılan sekmenin yönüne sadık, birbiriyle tutarlı, anlık ve pürüzsüz hâle getirilmesi.
- **Neden istendi?**
  - Canlı site profilinde (`390×844`, 6× mobil CPU) her sekme değişiminde tüm ekranların baştan unmount/remount edilmesi, Framer Motion `layoutId` FLIP ölçümleri, kararsız callback referansları ve `isActive`/`settingsOpen` prop değişimlerinin tüm sekmeleri + `Ayarlar` içeriğini yeniden çizmesi yüzünden sekme geçişleri 150–335 ms uzun görevlere, alt ekrandan geri dönüş ise 755 ms takılmaya yol açıyordu.
- **Ne yapıldı?**
  - **Saf Gezinme Hareket Motoru (`src/lib/ingilizce/navigation-motion.ts` + `tests/ingilizce/navigation-motion.test.ts`):** Kanonik 4 sekme sırası (`["home", "grammar", "audio", "list"]`), yön-duyarlı geçiş yönü (`resolveTabTransitionDirection`), katman modu (`resolveTabLayerMode`), saf GPU WAAPI `translate3d + opacity` eğrileri (`computeTabGlideSpec`, `computeOverlayGlideSpec`) ve `markTabMounted` / `getMobileBottomTabIndex` saf işlevleri yazıldı.
  - **4 Sekmeli Keep-Alive Sahne + Tek Örnekli Push/Pop Alt Ekranlar (`src/components/ingilizce/navigation-stage.tsx`, `src/components/ingilizce/english-app.tsx`):**
    - `KeepAliveTabLayer` ve `DrilldownOverlayLayer`, Web Animations API (`el.animate`) ile yalnızca `transform: translate3d` + `opacity` animasyonu, sabit `contain: "strict"`, pasif katmanlarda `visibility: hidden` + `inert` ve biten `fill: "forwards"` çıkış animasyonlarının dönen sekmeyi `opacity: 0`'da kilitlememesi için koşulsuz `anim.cancel()` + `el.getAnimations()` temizliğiyle kuruldu.
    - `EnglishApp` içinde `navStateRef` ile tüm gezinme/ayar callback'leri %100 sabit kimliğe alındı; 4 sekmenin JSX elementleri ayrı `useMemo` ile sabitlendi; yalnızca aktif/çıkan katmana `direction`/`transitionId` iletildi; alt ekranlar (`StudyScreen`, `AudioQuizScreen`, `GrammarLessonScreen`) tek canlı `ActiveOverlayState` (`key=overlay-${instanceId}`) ve `phase`/`transitionId`'den bağımsız `useMemo` ile `pop-exit` sırasında sıfır remount ve sıfır re-render ile geri alınır hâle getirildi; açılış sonrası kademeli idle chunk ön-ısıtma ve paylaşımlı `sharedDeckData`/`sharedResumeSuggestion` eklendi.
  - **Hafif GPU `SettingsSheet` & Sıfır `layoutId` FLIP (`settings-sheet.tsx`, `mobile-bottom-nav.tsx`, `home-hub-view.tsx`, `deck-list.tsx`, `grammar-roadmap-screen.tsx`, `word-list.tsx`, `lexicon-loader.ts`, `resume-deck.ts`):**
    - `SettingsSheet` `memo` ile sarmalandı; dış saf CSS GPU kabuğu (`renderedOpen`, rAF girişi, `inert`, sıfır `setState` sürükle-kapat) iç `memo` `SettingsSheetContent`'ten ayrıldı; depolama/OPFS/Cache istatistikleri geçiş bittikten 230 ms sonra yenilenir, `speechSynthesis.getVoices()` yalnızca `"audio"` alt sayfasında okunur, `<SectionPickerSheet>` portalları `document.body`'ye taşındı.
    - Mobil alt çubuk ve üst sekmelerdeki Framer Motion `layoutId` FLIP ölçümleri saf GPU CSS `translate3d` göstergesine çevrildi; `HomeHubView` B1–C2 kartları kademeli hidrasyon + `cv-auto` kazandı; `filterLexicon` O(1) hızlı yolu ve `resume-deck.ts` `WeakMap` önbelleği eklendi; `WordList` masaüstü üst çubuğu 4 sekmeli tutarlı düzene alındı.
- **Nasıl doğrulandı?**
  - Birim testleri (`npx --yes tsx --test tests/ingilizce/*.test.ts`): **118/118 test geçti (14 suite · 11 dosya · 0 hata)** — yeni `navigation-motion.test.ts` (6 test) dâhil.
  - Canlı tarayıcı görsel + stres + 6× mobil CPU benchmark doğrulaması (`playwright-cli`, Chromium):
    - **Görsel Öz-Eleştiri Yakalaması & Düzeltmesi:** İlk mobil ekran görüntüsü turunda (`t08-mobile-home-2.png`) `onfinish` içinde `animRef.current = null` yapılması nedeniyle bitmiş `fill: "forwards"` çıkış animasyonunun dönen sekmeyi `opacity: 0` bıraktığı yakalandı; koşulsuz `anim.cancel()` + `el.getAnimations()` temizliği eklenip tüm 4 mobil ekran görüntüsü (`Anasayfa`, `Gramer`, `Ayarlar`, `Dinle ve Anla`) + masaüstü `WordList` yeniden doğrulandı (%100 net, `op: 1`, `blurredVisible: 0`, `overflowX: false`, `0` hata).
    - **Hızlı 4 Sekme Kesme Stres Testi (`40 ms` aralıkla `Gram → Audio → List → Audio`):** Temiz biçimde tek aktif/görünür katmanda (`activeCount: 1, visibleCount: 1, op: 1`) oturdu, hayalet katman veya hata oluşmadı.
    - **Ölçülen JS Tıklama → Commit Gecikmesi (`390×844` Keep-Alive 2. ziyaret):** Normal CPU'da `0.2–0.9 ms` (`raf1: 5.4–8.9 ms`); 6× mobil CPU'da `Home→Gram 3.8 ms`, `Gram→Audio 5.0 ms`, `Audio→List 4.3 ms`, `List→Home 0.6 ms`, `Home→Ayarlar 0.3 ms`.
    - **Üretim Derlemesi (`dist/`) vs Canlı Site (`muhendislik-site.vercel.app/ingilizce`, `390×844`, 6× CPU):** `Home→Gram` `335 ms → 78 ms` (`-77%` Long Task), `Home→Ayarlar` `283 ms → 111 ms` (`-61%`), `Pop Study→Home` `755 ms → 125 ms` (`-82%`, sıfır remount; kalan ~75–125 ms headless yazılım Skia boyaması, JS maliyeti `0.3–5.0 ms`).
  - Final `compile_applet` (`vite build`) ve `lint_applet` (`tsc --noEmit`) birlikte sıfır hata ile geçti.

---

## 2026-12-15 · `T-07` — `Dinle ve Anla` Sadeleştirme, Tek Tuşlu `Tane tane` Hız Döngüsü ve `⋯` Seçenekler Menüsü

- **Ne istendi?**
  - `Nefesli` tuşunun adının **`Tane tane`** yapılması ve 3 hız modunun yan yana durmak yerine tek bir tuşla döngü hâline getirilmesi (`Normal 1.0×` → `Yavaş 0.78×` → `Tane tane` → `Normal 1.0×`).
  - Özellikle mobilde üst üste binen marka/tema başlığı, `Kelime Tanıma | Dinle ve Anla` sekmesi, `Tümü / A2 / B1 / B2 / C1` filtre çubuğu, `0/20 kavrandı` satırı ve ses açılır düğmesi yüzünden soru ve A/B/C şıklarının ekran dışına itilmesinin kökünden çözülmesi; ikincil ayrıntıların `⋯` (üç nokta) seçenekler menüsüne alınıp `←` Geri düğmesi eklenmesi.
  - Bundan sonraki tüm ekranlarda **uygulamayı ilk kez açan sıradan kullanıcının gözüyle sade, kafa karıştırmayan ilk ekran** kuralının kalıcı hafızaya işlenmesi.
- **Neden istendi?**
  - Kullanıcının gönderdiği mobil ekran görüntüsünde (~390×700 px) üst üste yığılan ~620 px'lik ikincil kontroller yüzünden asıl kavrama sorusu ve 3 seçenek hiç görünmüyordu. İlk kez giren bir kullanıcı dinleme yaparken soruyu ve şıkları anında görebilmeli, kafa karıştıran ayrıntılar gerektiğinde `⋯` menüsünden açılabilmeliydi.
- **Ne yapıldı?**
  - **Tek Tuşlu Hız Döngüsü (`src/lib/ingilizce/listening-comprehension.ts`):** `articulated` modunun etiketi `"Tane tane"` olarak güncellendi ve `getNextListeningPlaybackSpeed` saf döngü yardımcısı (`normal → slow → articulated → normal`) eklendi.
  - **Odaklı Üst Şerit & Dış Kalabalığın Kaldırılması (`src/components/ingilizce/deck-list.tsx`):** `Dinle ve Anla` açıkken mobilde tekrarlayan dış `İngilizce` + tema başlığı ve her ekranda tekrarlayan `Kelime Tanıma | Dinle ve Anla` üst çubuğu gizlendi; `onBackToHome`, `onSwitchToWordQuiz`, `resolvedTheme` ve `onToggleTheme` prop'ları `ListeningComprehensionView`'a iletildi.
  - **Kompakt Oynatıcı + `⋯` Seçenekler Çekmecesi (`src/components/ingilizce/listening-comprehension-view.tsx`):**
    - Üstte tek satırlık `←` Geri · `Dinle ve Anla` · `⋯` (`MoreHorizontal`) çubuğu; aktif CEFR filtresi varsa yalnız sade `· A2` metni ve küçük teal nokta.
    - Kompakt yatay oynatıcı kartı: solda `58px` (masaüstü `66px`) ana hoparlör, sağda tek satır durum metni + tek satırda **`[ Normal 1.0× ••• ]`** (tek tuş döngü: `Normal 1.0×` → `Yavaş 0.78×` → `Tane tane`) ve **`[ Metni gör ]`**, altta 3'lü `1./2./3. Cümle` şeridi.
    - `document.body` portalında **0 `backdrop-blur`** (`bg-black/55` + opak `bg-card`) kullanan `⋯` Seçenekler çekmecesi/penceresi: Seviye filtresi (`Tümü / A2 / B1 / B2 / C1`) + `X/Y kavrandı` özeti, Konuşan ses & aksan seçici (`Nöral AI` / `Cihaz Sesi`, US/UK, konuşmacılar, `Dene`, `Tüm ses paketlerini yönet`), `Kelime Tanıma moduna geç` ve `Açık / Koyu tema`.
    - Canlı ekran görüntüsü öz-eleştirisi sonrası masaüstünde `20` düğmesinin 2. satıra tek başına düşmemesi için parça gezgini aralıkları tek satıra sığacak biçimde (`sm:gap-1 sm:min-w-[30px]`) hizalandı.
  - **Kalıcı Tasarım Kuralı İşleme:** `ISTEMEDIKLERIM.md`, `USER_PREFERENCES_AND_MINDSET.md`, `USER_INSTRUCTIONS_ARCHIVE.md` (`T-07`), `DECISIONS.md` (`ADR-14`), `GOALS_AND_ROADMAP.md`, `VERIFICATION_AND_CHECKLIST.md`, `STATUS.md` ve `DEGISIKLIK_KAYDI.md` güncellendi.
- **Nasıl doğrulandı?**
  - `tests/ingilizce/listening-comprehension.test.ts` içinde `"Tane tane"` etiketi ve `getNextListeningPlaybackSpeed` tam 3 adımlı döngü testi eklendi → `npx --yes tsx --test tests/ingilizce/*.test.ts` **112/112 test geçti (14 suite · 10 dosya · 0 hata)**.
  - Canlı Chromium doğrulaması: Kompakt mobil `390×700` (Koyu), standart mobil `390×844` (Açık, `A2` + `Tane tane`), `⋯` Seçenekler alt çekmecesi ve masaüstü `1440×900` (Koyu) üzerinde doğrulandı: en kısa mobil ekranda (`390×700`) bile ses oynatıcı, soru başlığı ve **tüm 3 şık (A, B, C)** kaydırmasız ilk ekranda tam göründü; tek hız tuşu döngüsü (`Normal 1.0× → Yavaş 0.78× → Tane tane → Normal 1.0×`), `Tane tane` Thought Groups konuşma çıktısı + `/` ayraçları, `⋯` menüsünden `A2` filtresi (`1 / 4`), tema geçişi, `Kelime Tanıma`'ya geçiş ve `←` ile `Anasayfa`'ya dönüş doğrulandı; `blurredVisibleCount: 0`, `sheetBlurred: 0`, `overflowX: false`, `desktopOverflow: false`, `0` konsol/sayfa hatası.
  - Final `compile_applet` (`vite build`) ve `lint_applet` (`tsc --noEmit`) birlikte sıfır hata ile geçti.

---

## 2026-12-15 · `T-06` — `Dinle ve Anla` `Nefesli` Modu: Ana Dili İngilizce Anlam ve Nefes Öbekleri (`Thought Groups`)

- **Ne istendi?**
  - `Dinle ve Anla`'daki `Nefesli` okuma modunun kelime kelime duraksama yerine, ana dili İngilizce olan bir konuşmacının karşıdakine tane tane ve anlaşılır anlatırken kullandığı dilbilimsel yönteme (**Thought Groups / Rhythm Groups — Anlam ve Nefes Öbekleri**) yükseltilmesi; mevcut 20 parçadaki 60 cümlenin tamamının tek tek bu öbeklere ayrılıp her iki çevrimdışı TTS motoruna öğretilmesi ve ileride eklenecek tüm yeni parçalar (`lc-21+`) için bunun kalıcı standart yapılması.
- **Neden istendi?**
  - Ana dili İngilizce konuşmacılar tane tane konuşurken kelimeleri tek tek ayırmaz; tamlamaları, phrasal verb'leri, edat öbeklerini ve yan cümlecikleri doğal anlam öbekleri içinde akıcı tutar, yalnızca öbek sınırlarında hafif ve düşmeyen devam nefesi verir. Bu ritmi öğretmek hem kulağın gerçek İngilizce gruplamayı yakalamasını sağlar hem de okumanın çok daha doğal duyulmasını sağlar.
- **Ne yapıldı?**
  - **60 Cümlenin Tamamına Elle Anlam ve Nefes Öbekleri (`src/lib/ingilizce/listening-comprehension-data.ts`):** `ListeningSentence` arayüzüne zorunlu `breathGroups: readonly string[]` alanı (ve `lc-21+` kalıcı kural belgesi) eklendi; `lc-01`–`lc-20` arasındaki 20 parçanın tüm 60 cümlesi tek tek doğal **Thought Groups** (söylem belirteçleri, yan cümlecik menteşeleri, edat/zarf öbekleri, bozulmayan eşdizimler, sıfır asılı tekil parça) olarak elle yazıldı.
  - **Çift Motorlu Tek-Geçişli Thought-Group Sentezi (`src/lib/ingilizce/speech-pronunciation.ts`, `src/lib/ingilizce/local-neural-tts.ts`, `src/lib/ingilizce/speech.ts`):**
    - `formatThoughtGroupsForSpeech(breathGroups)` mevcut noktalama işaretlerini (`, ; : — – . ! ?`) asla çiftlemeden tüm cümleyi tek bütün hâlinde doğal devam nefes sınırlarıyla birleştirir.
    - `applyThoughtGroupPhonemeBreaths` Piper VITS'te öbek içi kelimelerin doğal akışına dokunmaz, yalnızca öbek sınırındaki duraklara kalibre edilmiş temiz mikro-nefes ekler; `local-neural-tts.ts` cümleyi tek bütün geçişte sentezleyerek her öbek sonunda düşen yapay nokta tonlamasını engeller.
    - `prepareBrowserSpeech` açık `breathGroups` verildiğinde doğrudan `formatThoughtGroupsForSpeech` kullanır; `buildClientCacheKey` eski `::darticulated` önbelleğini temizleyen `::darticulated-v2::tg<imza>` sürümlemesine geçirildi.
  - **Arayüz & Görsel Öbek Ayraçları (`src/lib/ingilizce/listening-comprehension.ts`, `src/components/ingilizce/listening-comprehension-view.tsx`):** `articulated` modu `rate: 0.85`, `betweenSentencePauseMs: 460` olarak kalibre edildi; `breathGroups` hem tüm parça hem tekil cümle oynatma ve `prefetchSpeech` akışlarına iletildi; `Metni gör` çekmecesinde `Nefesli` aktifken öbek sınırları zarif teal `/` işaretleriyle gösterildi (Normal/Yavaş'ta temiz düz metne döner).
  - **Kalıcı Kural İşleme:** İleride eklenecek her yeni `Dinle ve Anla` parçasının (`lc-21+`) `breathGroups` ile hazırlanması kuralı TypeScript tipi, birim testi ve tüm İkinci Beyin belgelerine (`USER_PREFERENCES_AND_MINDSET.md`, `USER_INSTRUCTIONS_ARCHIVE.md` `T-06`, `DECISIONS.md` `ADR-13`, `GOALS_AND_ROADMAP.md`) kalıcı olarak işlendi.
- **Nasıl doğrulandı?**
  - `tests/ingilizce/listening-comprehension.test.ts` genişletildi: 60/60 cümlenin `breathGroups.join(" ") === en` harfiyen örtüşmesi, 2–7 doğal öbek aralığı, asılı artikel/iyelik olmaması, `formatThoughtGroupsForSpeech`, `applyThoughtGroupPhonemeBreaths`, `prepareBrowserSpeech` ve `::darticulated-v2::tg...` önbellek anahtarı doğrulandı → `npx --yes tsx --test tests/ingilizce/*.test.ts` **112/112 test geçti (14 suite · 10 dosya · 0 hata)**.
  - Canlı Chromium doğrulaması (Masaüstü `1440×900` koyu + Mobil `390×844` koyu & açık): `Nefesli` + `Metni gör` içinde teal `/` öbek ayraçları temiz ve taşmasız görüntülendi; `1. Cümle` ve `2. Cümle` seslendirmelerinde yakalanan gerçek utterance metinlerinin elle yazılmış Thought Groups çıktısıyla (`rate: 0.85`) birebir eşleştiği, `Normal 1.0×` geçişinde `/` ayraçlarının temizlendiği, mobilde `overflowX: false`, `blurredVisibleCount: 0` ve `0` konsol/sayfa hatası olduğu doğrulandı.
  - Final `compile_applet` (`vite build`) ve `lint_applet` (`tsc --noEmit`) birlikte sıfır hata ile geçti.

---

## 2026-12-15 · `T-05` — `Dinle ve Anla` 3. Okuma Modu (`Nefesli` — Doğal Mikro-Nefesli Anlaşılır Okuma)

- **Ne istendi?**
  - `Dinle ve Anla` ekranında mevcut `Normal 1.0×` ve `Yavaş 0.78×` seçeneklerinin yanına 3. bir okuma modu eklenmesi: yavaş modda bile bitişik/hızlı duyulabilen kelimelerin (*"we were working out"* gibi) arasına hafif doğal nefesler koyarak her kelimenin seçilebilir okunması; ancak bunu yaparken robotik/kesik tane tane okumaya veya aşırı yavaş/kolaylaştırıcı tempoya düşmemesi; hem tüm parçayı dinlerken hem tek tek cümle düğmelerinde çalışması.
- **Neden istendi?**
  - Sürekli yavaşlatma (`0.78×`) ses süresini eşit uzatsa da bağlı konuşma geçişlerinde zayıf işlev kelimeleri (*we, were, to, along, the*) yine birbirine yapışabiliyordu. Kullanıcının doğal cümle melodisini kaybetmeden her kelimeyi net yakalayabileceği orta-tempolu, hafif nefesli bir öğretmen okuması gerekiyordu.
- **Ne yapıldı?**
  - **Çift Motorlu Çevrimdışı Akustik Motor (`src/lib/ingilizce/speech-pronunciation.ts`, `src/lib/ingilizce/local-neural-tts.ts`, `src/lib/ingilizce/speech.ts`):**
    - `SpeechDeliveryStyle = "natural" | "articulated"` türü `SpeakOptions`, `synthesizeWithLocalNeural`, `prefetchSpeech` ve ses önbellek anahtarına (`buildClientCacheKey` → `::darticulated`) eklendi; mevcut `natural` önbellek kayıtlarıyla sıfır çakışma sağlandı.
    - **Piper VITS (`local-neural`):** Cümle tek bütün hâlinde fonemleştirilerek doğal entonasyon korundu (kelime aralarına yapay düşen nokta `.` veya liste virgülü `,` kesinlikle konulmadı). `applyArticulatedPhonemeBreaths` ile mevcut noktalama sınırlarını çiftlemeden kelime boşluklarına kalibre edilmiş mikro-nefes (`" ", " ", " "`, ~95–130 ms) ve vurgusuz kalan işlev kelimelerine hafif ikincil vurgu (`ˌ`) eklendi; `planVitsScales` ile `rate = 0.86` için `lengthScale` normal (`1.00`) ile yavaş (`1.28`) arasında doğal canlı tempoda (`~1.16`), daha kararlı süre/ünsüz netliğiyle (`noiseW × 0.82`, `noiseScale × 0.94`) ayarlandı.
    - **Cihaz Sesi (`browser` Web Speech API):** Çoklu boşlukları yok sayan tarayıcı motorları için `formatArticulatedBrowserSentence` eklendi; sözdizimine saygılı 2–3 kelimelik doğal nefes öbekleri üretir, artikel/edat/iyelik sözcüklerini öbek sonunda asılı bırakmaz ve `of heavy wind` gibi 3 kelimelik edat öbeklerini bölmez.
  - **`Dinle ve Anla` Arayüzü (`src/lib/ingilizce/listening-comprehension.ts`, `src/components/ingilizce/listening-comprehension-view.tsx`):**
    - `LISTENING_PLAYBACK_MODES` (`Normal 1.0×` | `Yavaş 0.78×` | `Nefesli`) tek kaynaklı yapılandırmaya alındı; tüm parçayı sıralı okuma, 1./2./3. cümle düğmeleri, `Metni gör` çekmecesi, cevap sonrası tekrar düğmeleri, canlı hız değiştirme ve arka plan `prefetchSpeech` ön-yüklemesi aktif `rate` + `delivery` + cümle arası bekleme süresiyle (`320 / 380 / 440 ms`) eşitlendi.
- **Nasıl doğrulandı?**
  - `tests/ingilizce/listening-comprehension.test.ts` içine 5 yeni kapsamlı birim testi eklendi (20 parçadaki tüm 60 cümlenin kelime bütünlüğü ve sözdizimsel öbek doğrulaması, Piper fonem nefes/ikincil vurgu, VITS ölçek aralığı ve önbellek anahtarı ayrımı): `npx --yes tsx --test tests/ingilizce/*.test.ts` → **109/109 test geçti (14 suite · 10 dosya · 0 hata)**.
  - Canlı Chromium doğrulaması (Masaüstü `1440×900` koyu + Mobil `390×844` koyu & açık): `[ Normal 1.0× | Yavaş 0.78× | Nefesli ]` her iki ekranda tek satırda taşmasız ve hizalı (`allSameRow: true`, `overflowX: false`, mobilde `blurredVisibleCount: 0`, `0` konsol/uyarı hatası); öz-eleştiri turunda canlı çıktıda yakalanan `"of heavy, wind"` edat öbeği bölünmesi `ARTICULATED_PREP_STARTERS` ile kökünden düzeltilip birim testine bağlandı.
  - Final `compile_applet` (`vite build`) ve `lint_applet` (`tsc --noEmit`) birlikte sıfır hata ile geçti.

---

## 2026-12-15 · `T-04` — Cümle Aralık Sürükleme Hakemliği, `Bilmediklerime ekle` + Sözlük Dışı Akıllı Özel Kartlar ve Sıfır Kısayol Kuralı

- **Ne istendi?**
  - (1) Örnek cümlede bir kelimeye (ör. `"Turkish"`) basılı tutup sola/sağa sürükleyerek aralık seçerken üstteki slaytın kaymasının kökünden çözülmesi;
  - (2) Kelime anlam penceresine (`WordLookupPopover`) `Bilmediklerime ekle` düğmesi eklenmesi, A1–C2 sözlüğünde bulunmayan gerçek öğrenilebilir içerik kelimelerinin (`acclaim`, `tragicomedy` vb.) sadeliği bozmadan desteklenmesi, buna karşın özel isim/şehir/milliyet ve temel işlev kelimelerinin (`London`, `Turkish`, `the`, `for`, `her` vb.) dışarıda tutulması;
  - (3) Token sınırı bahanesiyle kısayol yapılmaması ve her işin teslimden önce mutlaka tekrar kontrol edilmesi kuralının kalıcı hafızaya (`MASTER.md` + İkinci Beyin) işlenmesi.
- **Neden istendi?**
  - Cümle içi sürükle-seç yaparken slaytın yatay kayması doğrudan okuma/çeviri deneyimini bozuyordu. Örnek cümlelerde karşılaşılan bilinmeyen kelimelerin (hem 9.452 ana sözlüktekilerin hem de sözlük dışında kalan `acclaim`/`tragicomedy` gibi değerli kelimelerin) tek tıkla `Bilmediklerim` hazinesine alınabilmesi gerekiyordu; ancak `London` gibi şehir/özel isimlerin veya `the` gibi işlev kelimelerinin desteyi kirletmemesi şarttı.
- **Ne yapıldı?**
  - **Jest Hakemliği (`src/lib/ingilizce/sentence-drag-arbitration.ts`, `sentence-carousel.tsx`, `use-sentence-range-drag.ts`, `study-screen.tsx`, `word-lookup-popover.tsx`):** `SentenceCarousel` üzerindeki `<m.div>` yerel DOM `pointerdown` çakışmasını kökünden çözmek için `dragListener={false}` + `useDragControls()` mimarisine geçirildi; sürükleme yalnızca `shouldStartSlideDragFromTarget` boş slayt alanını onayladığında başlatılır. Dokunmatikte `classifyTouchDragIntent` yatay aralık seçimini dikey kaydırmadan ayırır; kelime tokenları `touch-pan-y` (kilitliyken `touch-none`) kullanır; `StudyScreen` kenar geri kaydırma jesti aralık seçimi sırasında devre dışı bırakılır.
  - **Sözlük Kapsama & Akıllı `Bilmediklerime ekle` (`src/lib/ingilizce/lookup-weak-words.ts`, `supplemental-glossary.ts`, `word-network.ts`, `types.ts`, `deck.ts`, `audio-quiz.ts`, `resume-deck.ts`, `storage.ts`, `sync.ts`, `word-lookup-popover.tsx`, `english-app.tsx`, `deck-list.tsx`, `study-screen.tsx`):**
    - 32.768 cümlelik korpus denetimiyle `SUPPLEMENTAL_GLOSSARY`'ye 141 yüksek frekanslı gerçek sözcük (`acclaim`, `tragicomedy`, `constitutional`, `infrastructure`, `relentless`, `observatory` vb.) eklendi; `resolveLexiconCardForLookup` eğik çizgili yazım varyantlarını (`neighbor/neighbour`, `color/colour`, `practice/practise` vb.) çözebilecek şekilde güçlendirildi.
    - `evaluateLookupWeakEligibility` saf sınıflandırıcısı kuruldu: 9.452 sözlükteki kartları doğrudan `progress[id] = "bilmiyorum"` olarak işaretler; sözlük dışı gerçek içerik kelimelerini `CustomWeakWord` (`id: "custom:<lemma>"`) olarak mevcut çift dilli örnek cümlesiyle birlikte yalnızca `Bilmediklerim` (`WEAK`) destesine ve `Duy ve Seç → Bilmediklerim` kuyruğuna ekler (ana A1–C2/PV/GK/ED sayıları asla bozulmaz); özel isim/şehir/milliyet/gün/ay, temel işlev kelimeleri/kısaltmalar/sayılar, aralık seçimleri, sentetik bileşikler ve aktif kartın kendi kelimesini eler.
  - **Kalıcı Hafıza Güncellemesi:** `MASTER.md` Kural 7, `USER_PREFERENCES_AND_MINDSET.md`, `USER_INSTRUCTIONS_ARCHIVE.md` (`T-04`), `MISTAKES_AND_GUARDRAILS.md` (`H-14`), `DECISIONS.md` (`ADR-11`), `VERIFICATION_AND_CHECKLIST.md`, `GOALS_AND_ROADMAP.md`, `STATUS.md` ve `DEGISIKLIK_KAYDI.md` eksiksiz güncellendi.
- **Nasıl doğrulandı?**
  - Yeni birim testleri (`tests/ingilizce/sentence-drag-arbitration.test.ts`, `tests/ingilizce/lookup-weak-words.test.ts`) dâhil tüm 10 dosya: `npx --yes tsx --test tests/ingilizce/*.test.ts` → **117/117 test geçti** (`0` hata).
  - `compile_applet` (`vite build`) ve `lint_applet` (`tsc --noEmit`) sıfır hata.
  - Canlı Chromium doğrulaması (Masaüstü `1440×900` koyu + Mobil `390×844` açık · `playwright` `B2-1574` kartı): `"Turkish" → "The"` sola sürükleme ve `"Turkish" → "won"` sağa sürüklemede slayt kayması **0 px**; `sharp` (lexicon) ve `tragicomedy` (custom) tek tıkla `Bilmediklerime ekle` / `Kaldır` + sayfa yenileme sonrası `WEAK` destesinde çift dilli örnek cümlesiyle kalıcı açılış doğrulandı; `London`, `Turkish`, `The`, `for`, `her`, `playwright` için ekle düğmesinin çıkmadığı doğrulandı; mobilde `blurredVisibleCount: 0`, `overflow: false`, `popFitsViewport: true` ve `0` konsol hatası doğrulandı.

---

## 2026-12-15 · `T-03` — Mimari `Anasayfa` Merkezi (`HomeHubView`) ve Tek Dokunuşla Doğrudan Yönlendirme

- **Ne istendi?**
  - Uygulamaya ilk girildiğinde kullanıcıyı karşılayan; tüm çalışma özelliklerine ve tüm kart destelerine tek dokunuşla hızlı erişim sağlayan, gereksiz/acemice açıklamalardan arınmış, her şeyin net seçilebildiği yüksek kaliteli bir `Anasayfa` tasarlanması ve uygulanması.
- **Neden istendi?**
  - Önceki ana ekranda yalnızca kart desteleri listeleniyor; Gramer'in alt çalışma alanlarına (`Ustalık Atölyesi`, `İnteraktif Lab`) ve `Dinle ve Anla` moduna ulaşmak için birden fazla sekme geçişi gerekiyordu. Uygulamanın ana giriş kapısının tüm ekosistemi sade, taranabilir ve acemilikten uzak biçimde birleştirmesi hedeflendi.
- **Ne yapıldı?**
  - Saf veri katmanı `src/lib/ingilizce/home-hub.ts` ve birim testleri `tests/ingilizce/home-hub.test.ts` oluşturuldu (`buildHomeFeatureSummaries`, `getCompactDeckTitle`); tüm 6 modül için gerçek canlı ilerleme ve bekleyen SRS tekrar verileri tek satırlık dürüst özete dönüştürüldü.
  - `src/components/ingilizce/home-hub-view.tsx` 3 net bölgeyle kuruldu: (1) Hızlı devam kartı + eşit yükseklikli `MasteryDial` (masaüstünde satır içi `EN → TR / Sıralı` kontrolleri; `knownCount === 0` iken sahte ilerleme çizgisi yok), (2) 6 çalışma alanı (`Gramer Yolu`, `Ustalık Atölyesi`, `İnteraktif Lab`, `Dinle ve Anla`, `Duy ve Seç`, `Sözlük`), (3) Birleşik kart anatomili tüm 10 deste (`A1`–`C2` matrisi + `PV`, `GK`, `ED`, `Bilmediklerim`).
  - `english-app.tsx`, `deck-list.tsx`, `grammar-roadmap-screen.tsx` (`workspaceSyncKey` ile tekrarlı alt sekme eşitleme) ve `mobile-bottom-nav.tsx` güncellenerek ilk sekme `Anasayfa` (`LayoutGrid`) yapıldı; her çalışma alanı kutusundan tek dokunuşla doğrudan ilgili alt sekmeye geçiş bağlandı.
  - Canlı ekran görüntüsü öz-eleştirisi sonrası 2. tur cilada: `B2` kısa başlığı `Orta-İleri` ile eşitlendi, `knownCount === 0` durumundaki %2 dolgu kaldırıldı, `MasteryDial` üst başlık + çubuk eşlemesi dengelendi ve 10 deste kartının tamamı aynı üst-sağ sayaç anatomisine kavuşturuldu.
- **Nasıl doğrulandı?**
  - Birim testleri: `npx --yes tsx --test tests/ingilizce/*.test.ts` → **94/94 geçti** (`8` dosya, `0` hata).
  - Derleme & tip denetimi: `compile_applet` (`vite build`) ve `lint_applet` (`tsc --noEmit`) sıfır hata.
  - Canlı tarayıcı doğrulaması (Playwright · Masaüstü `1440×900` + Mobil `390×844` · Koyu & Açık tema): 6 modül + 10 deste doğrulandı, 5 adet tek dokunuşlu rota (`Ustalık Atölyesi`, `İnteraktif Lab`, `Dinle ve Anla`, `Sözlük`, `B2`) uçtan uca test edildi; `htmlOverflow: false`, `scrollerOverflow: false`, mobilde `blurredVisibleCount: 0`, `smallButtons: []` (tüm hedefler ≥44px), `0` `<select>`, `0` `type="search"` ve `0` konsol/sayfa hatası doğrulandı.

---

## 2026-12-15 · `T-02` — Geçmiş Sohbet ve İşlem Tarihçesinden İkinci Beyin Hafıza Tamamlaması

- **Ne istendi?**
  - Tüm geçmiş sohbet/işlem geçmişi taranarak İkinci Beyin dosyalarında eksik kalmış eski tercihlerin, yasakların, talimatların ve çözülmüş hataların yalnızca gerçekten gerekli yerlerde tamamlanması.
- **Neden istendi?**
  - 9–15 Aralık arasındaki erken kararların (kısa kelime öğretmen telaffuzu, ışınlanmayan kart destesi, hover renk koruması, kategorili Ayarlar, adım adım gramer, tıklanabilir örnek penceresi, `H-11`–`H-13` kök hataları) kalıcı hafızada hiç boşluk bırakmadan görünür olması için.
- **Ne yapıldı?**
  - `DEGISIKLIK_KAYDI.md` baştan sona (9–15 Aralık tüm oturumlar) okunup mevcut İkinci Beyin dosyalarıyla karşılaştırıldı; yalnızca gerçek boşluk tespit edilen dosyalarda hedefe yönelik tamamlama yapıldı:
    - `ISTEMEDIKLERIM.md`: Tek sayfa dağınık Ayarlar / duvar gibi gramer düzeni, şeffaf karttan metin sızması, ışınlanan kart geçişi, hover renk ezilmesi, kesik kısa kelime / ham nokta kısaltma patlaması, EN↔TR sahte eşleşme ve onay dışı ekstra özellik uydurma vetoları eklendi.
    - `docs/brain/USER_PREFERENCES_AND_MINDSET.md`: Hareket referans çıtası (`Plasma Platinum` / `Shopify Editions`), `1× ↔ 0.68×` hoparlör geçişi, bırakınca otomatik okuyan aralık çevirisi, birebir EN↔TR renk eşitliği ve derin araştırma/korpus testi beklentisi eklendi.
    - `docs/brain/USER_INSTRUCTIONS_ARCHIVE.md`: Kurulum öncesi talimatlar 9–15 Aralık eksiksiz olacak şekilde `P-01`–`P-14` olarak tamamlandı ve `T-02` eklendi.
    - `docs/brain/MISTAKES_AND_GUARDRAILS.md`: `H-11` (şeffaf kart sızması & ışınlanan kart), `H-12` (hover renk ezilmesi, sahte `-es` kökleri, `Esc`/`E` sızıntısı) ve `H-13` (eksik Piper WASM ikilileri, `stderr` iptali, WASM bellek sızıntısı) eklendi; `VERIFICATION_AND_CHECKLIST.md` aralığı `H-01`–`H-13` olarak eşitlendi.
  - Zaten eksiksiz olan `AGENTS.md`, `MASTER.md`, `GOALS_AND_ROADMAP.md` ve `docs/DECISIONS.md` dosyalarına gereksiz dokunuş yapılmadı; uygulama kaynak koduna hiç dokunulmadı.
- **Nasıl doğrulandı?**
  - 12/12 dosya çapraz tutarlılık taraması (`0` kırık aktif yol, `0` yer tutucu/şablon sızıntısı), `npx --yes tsx --test tests/ingilizce/*.test.ts` (**91/91 geçti**), `compile_applet` ve `lint_applet` son düzenlemeden sonra sıfır hata ile geçti.

---

## 2026-12-15 · `T-01` (Denetim) — İkinci Beyin 7 Kapılı Acımasız Denetim ve Tutarlılık Düzeltmeleri

- **Ne istendi?**
  - Kurulan 12 dosyalık İkinci Beyin Markdown sisteminin yüzeysel onay verilmeden 7 ayrı kapıdan (dosya varlığı, bağlayıcı zincir & `"Devam"` protokolü, kırmızı çizgi & format disiplini, canlı kod/yapılandırma uyumu, çapraz tutarlılık, uygulama kodunun bozulmadığının doğrulanması ve dürüst raporlama) geçirilip bulunan her eksiğin düzeltilmesi.
- **Neden istendi?**
  - İkinci Beyin belgelerinde tek bir bayat ifade, eksik kontrol başlığı veya kod tabanıyla uyumsuz detay kalmasının uzun vadede yanlış ajan kararlarına yol açmasını en baştan önlemek.
- **Ne yapıldı?**
  - 12 dosyanın tamamı diskten tek tek okundu ve canlı kaynak koduyla (`package.json`, `metadata.json`, `index.html`, `vite.config.ts`, `server.ts`, `src/`, `public/`, `tests/`) karşılaştırıldı.
  - **4 gerçek eksiklik yakalanıp düzeltildi:** (1) `DEGISIKLIK_KAYDI.md` üstündeki `Mevcut Aktif Özellikler` özeti 2026-12-10'dan kalma bayat bilgiler içeriyordu; güncel tüm modüllerle senkronlandı. (2) `MASTER.md` Bölüm 5'e görev türüne göre somut **Zorunlu Güncelleme ve Tutarlılık Matrisi** tablosu eklendi. (3) `MISTAKES_AND_GUARDRAILS.md` içindeki tüm `H-01`–`H-10` maddelerine eksiksiz `Kök Neden` ve `Regresyon & Doğrulama` başlıkları ile kesin ölçümler (`7,87 MB`, `109,1 KB`) işlendi. (4) `AGENTS.md` Bölüm 1'e `metadata.json` platform `majorCapabilities` notu (`src/` içinde 0 bulut çağrısı) ve `index.html` FOUC önleyici tema betiği (`ingilizce-theme-v1`) kilidi eklendi; Bölüm 0 doğrudan `MASTER.md` Bölüm 5 matrisine bağlandı.
- **Nasıl doğrulandı?**
  - Canlı kod taramasında `0 <select>`, `0 type="search"`, `0` ön eksiz `backdrop-blur`, `0` `@google/genai`/`/api/tts` kullanımı, `0` yabancı şablon/placeholder ve `0` bozuk dosya yolu doğrulandı.
  - Tüm 7 test dosyası (`npx --yes tsx --test tests/ingilizce/*.test.ts` → **91/91 geçti · 13 suite · 0 hata**), `compile_applet` (`vite build`) ve `lint_applet` (`tsc --noEmit`) son düzenlemeden sonra sıfır hata ile geçti.

---

## 2026-12-15 · `T-01` — Kalıcı "İkinci Beyin" Markdown İşletim Sistemi Kurulumu

- **Ne istendi?**
  - Projeye uzun süreli geliştirme boyunca kullanıcının zevkini, ürün mantığını, kırmızı çizgilerini, talimatlarını, yapılan işlerin gerekçelerini ve çözülmüş hataları kalıcı olarak koruyacak tam bir "İkinci Beyin" Markdown işletim sistemi kurulması (`AGENTS.md`, `MASTER.md`, `ISTEMEDIKLERIM.md`, `docs/brain/` altında 6 çekirdek dosya, `docs/STATUS.md`, `docs/DECISIONS.md`, `DEGISIKLIK_KAYDI.md`); mevcut uygulama kodunun bozulmaması ve tüm dosyaların gerçek proje bilgileriyle doldurulması.
- **Neden istendi?**
  - Uzun sohbetlerde bağlam sıkıştırması, yeni oturum veya ajan/model değişiminde daha önce verilmiş kararların, iptal edilen öğelerin ve zor kazanılmış teknik derslerin unutulmasını kökünden engellemek; `"Devam"` komutuyla sıfır sürtünmeyle tutarlı ilerleyebilmek.
- **Ne yapıldı?**
  - Önce mevcut proje yapılandırması (`package.json`, `vite.config.ts`, `server.ts`, `tsconfig.json`, `metadata.json`), tüm modül dizinleri (`src/lib/ingilizce/` 73 dosya, `src/components/ingilizce/` 45 dosya, `tests/ingilizce/` 7 test dosyası) ve `DEGISIKLIK_KAYDI.md` incelendi.
  - Kök sözleşmeler (`/AGENTS.md`, `/MASTER.md`, `/ISTEMEDIKLERIM.md`), `/docs/brain/` altındaki 6 çekirdek dosya (`USER_PREFERENCES_AND_MINDSET.md`, `USER_INSTRUCTIONS_ARCHIVE.md`, `MISTAKES_AND_GUARDRAILS.md`, `GOALS_AND_ROADMAP.md`, `WORK_LOG_AND_RATIONALE.md`, `VERIFICATION_AND_CHECKLIST.md`) ve teknik hafıza dosyaları (`/docs/STATUS.md`, `/docs/DECISIONS.md`, `/DEGISIKLIK_KAYDI.md`) mevcut projenin gerçek verileriyle tutarlı biçimde oluşturuldu/güncellendi.
  - Uygulama kaynak koduna (`src/`, `public/`, `server.ts`, `vite.config.ts`) hiç dokunulmadı.
- **Nasıl doğrulandı?**
  - Mevcut tüm 7 test dosyası gerçek ortamda çalıştırıldı: `npx --yes tsx --test tests/ingilizce/*.test.ts` → **91/91 test geçti (13 suite, 0 hata)**.
  - `compile_applet` (`vite build`) ve `lint_applet` (`tsc --noEmit`) ile mevcut kod tabanının bozulmadığı doğrulandı.
  - Oluşturulan/güncellenen tüm 12 Markdown dosyası çapraz kontrol edilerek dosya adları, test sayıları, komutlar ve kırmızı çizgiler arasında sıfır çelişki ve sıfır bayat bilgi olduğu doğrulandı.

---

## 2026-12-15 · Mobil 60 FPS Performans Mimarisi (Web Worker + Sıfır `backdrop-blur` + İzole Sanallaştırma)

- **Ne istendi?**
  - `muhendislik-site.vercel.app/ingilizce` mobil sürümündeki yoğun kasma ve donmaların, animasyonları ve görsel kaliteyi bozmadan kesin olarak çözülmesi.
- **Neden istendi?**
  - Canlı site mobil testinde ana ekranın 2 FPS'ye (`max 967 ms`), ilk kart açılışının 1.550 ms donmaya düştüğü ve telefon kullanım deneyimini bozduğu görüldü.
- **Ne yapıldı?**
  - `src/lib/ingilizce/lexicon.worker.ts` oluşturularak 7,9 MB sözlük `JSON.parse`, 9.452 kayıtlık NFD arama dizini ve `serializeWordNetworkCoreIndex` tamamen Web Worker'a taşındı; ana iş parçacığı ~14 ms hidrasyona indirildi.
  - Ana iş parçacığını 20 saniye meşgul eden `scheduleSearchIndexWarmup` kaldırıldı; dış `<AnimatePresence>` üzerinden `mode="popLayout"` kaldırıldı; mobildeki tüm `backdrop-blur` sınıfları yalnızca masaüstüne (`md:backdrop-blur-*`) sınırlandı.
  - `WordList` sanallaştırıcısı `VirtualizedWordRows` (`memo`) içine izole edildi, `SwipeableWordRow` `touchmove` sıfır `setState` GPU transform'a geçirildi, `ShopifyPortalTransition` `Float32Array` önceden hesaplanmış polar tablolara geçirildi ve açılış kart dokuları 1,8 MB'tan ~110 KB'a indirildi.
- **Nasıl doğrulandı?**
  - 6× CPU kısıtlamalı mobil (`390×844`) Playwright stres testinde `worker: true`, `mainLexicon: 0`, `blurredVisibleCount: 0`, 0 konsol hatası, `study_open_and_swipe` tepe donmasının `1.550 ms → 283 ms` (ve ardından Worker kelime ağı hidrasyonuyla 550 ms'lik Gramer spike'ının kalkması), `wordlist_scroll_and_search` jank karelerinin `24 → 6` düşüşü doğrulandı; `compile_applet`, `lint_applet` ve birim testleri 0 hatayla geçti.
