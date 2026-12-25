import type { WeakContextThemeProfile } from "./weak-context-scenario-types";

/**
 * Kategoriler 10–12 (Senaryo 82–108):
 * 10. Amerikan Şehirleri, Doğa ve Gezi (82–90)
 * 11. Kültür, Medya, Sanat ve Dijital Yaşam (91–99)
 * 12. Hayat Kararları, İkilemler ve Anlatılar (100–108)
 *
 * %100 doğal, B1–C1 düzeyinde, Amerikan İngilizcesi (US English).
 */
export const WEAK_CONTEXT_SCENARIOS_4: readonly WeakContextThemeProfile[] = [
  // =========================================================================
  // 10. AMERİKAN ŞEHİRLERİ, DOĞA VE GEZİ (82–90)
  // =========================================================================
  {
    id: "sc-central-park-day",
    categoryId: "us-places-nature",
    titleTr: "New York Central Park ve Şehirde Bir Gün",
    titleEn: "A Crisp Day in New York and Central Park",
    shortLabelTr: "New York & Central Park",
    register: "narrative",
    keywords: [
      "new york", "manhattan", "central park", "brooklyn", "avenue", "skyline",
      "bridge", "walk", "bench", "musician", "bagel", "coffee", "crowd", "ferry",
      "neighborhood", "brownstone", "street", "city", "evening", "sunset",
    ],
    openers: [
      {
        en: "On a crisp October morning in Manhattan, grabbing a warm sesame bagel on the Upper West Side and wandering into Central Park feels like stepping into an entirely different pace of life.",
        tr: "Manhattan'da serin ve berrak bir Ekim sabahında, Upper West Side'dan sıcak bir susamlı bagel alıp Central Park'a dalmak bambaşka bir yaşam temposuna adım atmak gibi hissettirir.",
      },
      {
        en: "What makes New York endlessly compelling is not the neon glow of Times Square, but how dramatically the mood shifts every ten blocks—from hushed brownstone stoops to bustling jazz bars.",
        tr: "New York'u bitimsiz biçimde büyüleyici kılan şey Times Square'in neon parıltısı değil; sessiz kumtaşı merdivenlerden hareketli caz barlarına kadar atmosferin her on blokta ne kadar köklü değiştiğidir.",
      },
    ],
    storyBeats: [
      {
        en: "Near Bethesda Terrace, a string quartet played under the vaulted ceiling while joggers, tourists, and locals walking dogs briefly slowed down to listen together.",
        tr: "Bethesda Terası'nın yakınında bir yaylı dörtlüsü tonozlu tavanın altında çalarken koşucular, turistler ve köpeklerini gezdiren yerliler birlikte dinlemek için kısa süreliğine yavaşladı.",
      },
      {
        en: "Later, we caught the East River ferry toward Brooklyn right before golden hour, watching the glass towers of Lower Manhattan catch the amber light across the water.",
        tr: "Daha sonra altın saatten hemen önce Brooklyn'e giden East River feribotuna bindik ve Aşağı Manhattan'ın cam kulelerinin suyun üzerinden kehribar ışığını yakalayışını izledik.",
      },
    ],
    leadIns: [
      { enPrefix: "Walking south through Central Park on a bright Saturday afternoon, ", trPrefix: "Aydınlık bir Cumartesi öğleden sonra Central Park'tan güneye doğru yürürken " },
      { enPrefix: "Across the busy avenues and quiet side streets of New York, ", trPrefix: "New York'un işlek caddeleri ve sakin ara sokakları boyunca " },
    ],
    closings: [
      {
        en: "By the time your feet ache after twenty thousand steps, New York has somehow rewarded you with ten small street moments you could never plan from a guidebook.",
        tr: "Yirmi bin adımın ardından ayaklarınız sızlamaya başladığında, New York size bir gezi rehberinden asla planlayamayacağınız on küçük sokak anı armağan etmiş olur.",
      },
      {
        en: "Every visit reminds you why people complain about the rent all week and still fall back in love with the skyline on Sunday evening.",
        tr: "Her ziyaret, insanların hafta boyu kiradan şikâyet edip Pazar akşamı silüete neden yeniden âşık olduğunu hatırlatır.",
      },
    ],
  },
  {
    id: "sc-california-road-trip",
    categoryId: "us-places-nature",
    titleTr: "Kaliforniya Highway 1 Yolculuğu (Road Trip)",
    titleEn: "Driving California's Pacific Coast Highway",
    shortLabelTr: "Kaliforniya Road Trip",
    register: "narrative",
    keywords: [
      "california", "highway", "coast", "pacific", "road", "trip", "cliff",
      "ocean", "turnout", "fog", "redwood", "scenic", "drive", "bridge", "sunset",
      "town", "playlist", "stop", "waves", "view",
    ],
    openers: [
      {
        en: "Driving south down California's Highway 1 from Monterey to Big Sur is the rare road trip where pulling over every twenty minutes feels mandatory rather than like a detour.",
        tr: "Monterey'den Big Sur'a doğru Kaliforniya'nın 1 numaralı otoyolunda güneye sürmek, her yirmi dakikada bir kenara çekmenin sapma değil zorunluluk gibi hissettirdiği nadir yolculuklardandır.",
      },
      {
        en: "Morning marine fog hugged the jagged cliffs as we started out, then suddenly lifted near Bixby Bridge to reveal turquoise coves crashing hundreds of feet below the guardrail.",
        tr: "Yola çıktığımızda sabah deniz sisi sarp kayalıkları sarıyordu; ardından Bixby Köprüsü civarında aniden dağılarak bariyerin yüzlerce fit altında köpüren turkuaz koyları ortaya çıkardı.",
      },
    ],
    storyBeats: [
      {
        en: "Because cell service disappears along long stretches of the coast, downloading offline maps and filling the gas tank before leaving Carmel proved essential.",
        tr: "Kıyının uzun bölümlerinde telefon çekimi tamamen kaybolduğu için, Carmel'den ayrılmadan önce çevrimdışı harita indirmek ve depoyu doldurmak hayati önem taşıdı.",
      },
      {
        en: "We stopped at a redwood grove for a quiet trail lunch and traded recommendations with a retired couple traveling in a vintage camper van.",
        tr: "Sakin bir patika öğle yemeği için sekoya korusunda mola verdik ve klasik bir karavanla gezen emekli bir çiftle rota tavsiyeleri paylaştık.",
      },
    ],
    leadIns: [
      { enPrefix: "Pulling into a scenic overlook along California's Pacific Coast, ", trPrefix: "Kaliforniya'nın Pasifik Kıyısı boyunca manzaralı bir seyir cebine çekerken " },
      { enPrefix: "Winding down the cliffside curves of Highway 1 with the windows open, ", trPrefix: "Camlar açık halde Highway 1'in uçurum virajlarından inerken " },
    ],
    closings: [
      {
        en: "Watching the Pacific sun drop cleanly behind the horizon while salt air blew across the hood made the entire drive unforgettable.",
        tr: "Tuzlu deniz havası kaputun üzerinden eserken Pasifik güneşinin ufkun ardında kayboluşunu izlemek tüm yolculuğu unutulmaz kıldı.",
      },
      {
        en: "The best road trips leave generous margins in the itinerary so unexpected roadside bakeries and quiet beaches become the real highlights.",
        tr: "En iyi kara yolculukları programda cömert boşluklar bırakır ki beklenmedik yol kenarı fırınları ve sakin plajlar gezinin asıl yıldızlarına dönüşsün.",
      },
    ],
  },
  {
    id: "sc-national-park-ranger",
    categoryId: "us-places-nature",
    titleTr: "Ulusal Park Yürüyüşü ve Ranger Tavsiyesi",
    titleEn: "Hiking a US National Park and Ranger Advice",
    shortLabelTr: "Ulusal Park & Yürüyüş",
    register: "spoken",
    keywords: [
      "national", "park", "ranger", "trail", "hike", "elevation", "summit",
      "wildlife", "bear", "water", "layer", "canyon", "valley", "visitor",
      "center", "permit", "leave", "trace", "boots", "sunrise",
    ],
    openers: [
      {
        en: "Stopping by the national park visitor center at seven in the morning gave us far better intel than any blog—the ranger warned us which shaded switchbacks still held icy patches and suggested a quieter ridge loop.",
        tr: "Sabah yedide ulusal park ziyaretçi merkezine uğramak bize her blogdan daha iyi bilgi verdi; park görevlisi gölgede kalan hangi virajlarda hâlâ buzlanma olduğunu söyledi ve daha sakin bir sırt rotası önerdi.",
      },
      {
        en: "Hiking at higher elevation in places like Yosemite or Zion humbles you fast if you underestimate dry air, sudden afternoon storms, and how much extra water you actually burn climbing two thousand feet.",
        tr: "Yosemite veya Zion gibi yüksek irtifalı yerlerde yürüyüş yapmak, kuru havayı, ani öğleden sonra fırtınalarını ve iki bin fit tırmanırken gerçekte ne kadar fazla su tükettiğinizi küçümserseniz sizi çabucak hizaya getirir.",
      },
    ],
    storyBeats: [
      {
        en: "The ranger also reminded us to keep every snack sealed inside bear-proof storage lockers and maintain a respectful distance whenever deer or elk crossed the meadow.",
        tr: "Park görevlisi ayrıca tüm atıştırmalıkları ayı geçirmez dolaplarda kapalı tutmamızı ve çayırda geyik ya da kanada geyiği geçtiğinde saygılı bir mesafeyi korumamızı hatırlattı.",
      },
      {
        en: "Starting just after sunrise meant we reached the granite overlook while the valley floor was still wrapped in cool blue shadow and almost empty of tour buses.",
        tr: "Gün doğumunun hemen ardından yola çıkmak, vadi tabanı hâlâ serin mavi gölgeyle kaplıyken ve tur otobüslerinden neredeyse arınmışken granit seyir noktasına ulaşmamızı sağladı.",
      },
    ],
    leadIns: [
      { enPrefix: "After checking trail conditions with a park ranger at dawn, ", trPrefix: "Şafakta bir park görevlisiyle patika koşullarını kontrol ettikten sonra " },
      { enPrefix: "Halfway up the steep granite switchbacks in the national park, ", trPrefix: "Ulusal parktaki dik granit virajların yarısındayken " },
    ],
    closings: [
      {
        en: "Following Leave No Trace principles is a small promise we make so the next traveler finds the canyon just as wild and quiet.",
        tr: "İz Bırakma ilkelerine uymak, bir sonraki gezginin de kanyonu aynı derecede vahşi ve sessiz bulması için verdiğimiz küçük bir sözdür.",
      },
      {
        en: "Tired legs and dusty boots never feel better than when you look back across a valley you climbed under your own steam.",
        tr: "Yorgun bacaklar ve tozlu botlar, kendi gücünüzle tırmandığınız bir vadiye geri dönüp baktığınız andaki kadar asla iyi hissettirmez.",
      },
    ],
  },
  {
    id: "sc-weather-seasons",
    categoryId: "us-places-nature",
    titleTr: "Mevsim Değişimi ve Şehirde Havanın Güzelliği",
    titleEn: "Changing Seasons and That First Perfect Spring Day",
    shortLabelTr: "Havanın Güzelliği",
    register: "narrative",
    keywords: [
      "weather", "season", "spring", "autumn", "fall", "breeze", "sunlight",
      "crisp", "warm", "blossom", "foliage", "humidity", "rain", "sky", "park",
      "mood", "outdoor", "temperature", "patio", "evening",
    ],
    openers: [
      {
        en: "After four gray months of heavy coats and icy crosswinds, the first seventy-degree spring afternoon transforms an entire city's mood almost instantaneously.",
        tr: "Kalın paltolar ve buz gibi rüzgârlarla geçen dört gri ayın ardından, yirmi bir derecelik ilk bahar öğleden sonrası tüm şehrin ruh halini neredeyse anında dönüştürür.",
      },
      {
        en: "There is a brief two-week window in mid-October when the humidity finally vanishes, maple leaves turn deep amber, and walking anywhere feels effortless from sunrise to dusk.",
        tr: "Ekim ortasında nemin sonunda kaybolduğu, akçaağaç yapraklarının koyu kehribara döndüğü ve gün doğumundan alacakaranlığa kadar her yere yürümenin zahmetsiz hissettirdiği iki haftalık kısa bir pencere vardır.",
      },
    ],
    storyBeats: [
      {
        en: "Sidewalk café patios fill up by noon, neighbors linger on front stoops without checking their watches, and even the rush-hour crowd seems noticeably more patient.",
        tr: "Kaldırım kafelerinin açık alanları öğlene kadar dolar, komşular saatlerine bakmadan kapı önü merdivenlerinde oyalanır ve iş çıkışı kalabalığı bile belirgin biçimde daha sabırlı görünür.",
      },
      {
        en: "Because spring weather in the Northeast can swing twenty degrees between morning sun and sunset, carrying one light overshirt is still the wisest local habit.",
        tr: "Kuzeydoğu'da bahar havası sabah güneşiyle gün batımı arasında on derece oynayabildiği için, yanında ince bir üst gömlek taşımak hâlâ en akıllıca yerel alışkanlıktır.",
      },
    ],
    leadIns: [
      { enPrefix: "On one of those rare, crisp afternoons when the weather is just right, ", trPrefix: "Havanın tam kıvamında olduğu o nadir ve berrak öğleden sonraların birinde " },
      { enPrefix: "As the seasons shifted and bright golden sunlight warmed the avenue, ", trPrefix: "Mevsim dönerken ve parlak altın güneş ışığı caddeyi ısıtırken " },
    ],
    closings: [
      {
        en: "On days when the sky is cloudless and a cool breeze cuts through the sunlight, canceling indoor plans just to walk outside feels like the smartest decision of the week.",
        tr: "Gökyüzünün bulutsuz olduğu ve serin bir esintinin güneş ışığını yumuşattığı günlerde, yalnızca dışarıda yürümek için kapalı mekân planlarını iptal etmek haftanın en akıllıca kararı gibi hissettirir.",
      },
      {
        en: "Paying attention to subtle seasonal shifts—first blossoms, longer evenings, crisp fall air—grounds you in the present better than any app.",
        tr: "İlk çiçekler, uzayan akşamlar ve serin sonbahar havası gibi ince mevsim geçişlerine dikkat etmek, sizi herhangi bir uygulamadan daha iyi ana bağlar.",
      },
    ],
  },
  {
    id: "sc-chicago-architecture",
    categoryId: "us-places-nature",
    titleTr: "Chicago Göl Kıyısı ve Mimari Turu",
    titleEn: "Chicago Lakefront and River Architecture Cruise",
    shortLabelTr: "Chicago & Mimari",
    register: "narrative",
    keywords: [
      "chicago", "lake", "river", "architecture", "skyscraper", "bridge", "wind",
      "cruise", "docent", "history", "brick", "steel", "design", "skyline",
      "trail", "bike", "museum", "downtown", "midwest", "waterfront",
    ],
    openers: [
      {
        en: "Taking the Chicago Architecture Center river cruise is the one tourist attraction that locals genuinely recommend without hesitation, because the city's entire history is written right into its steel and limestone facades.",
        tr: "Chicago Mimarlık Merkezi'nin nehir turuna katılmak, yerlilerin tereddütsüz önerdiği tek turistik etkinliktir; çünkü şehrin tüm tarihi doğrudan çelik ve kireçtaşı cephelerine yazılmıştır.",
      },
      {
        en: "Along the eighteen-mile Lakefront Trail, Lake Michigan stretches out so wide and turquoise on a summer morning that first-time visitors often forget they are looking at freshwater rather than an ocean.",
        tr: "On sekiz millik Göl Kıyısı Rotası boyunca Michigan Gölü bir yaz sabahında o kadar uçsuz bucaksız ve turkuaz uzanır ki ilk kez gelenler çoğu zaman okyanusa değil tatlı suya baktıklarını unutur.",
      },
    ],
    storyBeats: [
      {
        en: "Our volunteer docent pointed out how the Great Fire of 1871 forced engineers to pioneer fireproof steel-frame skyscrapers that reshaped modern urban skylines worldwide.",
        tr: "Gönüllü rehberimiz, 1871 Büyük Yangını'nın mühendisleri dünya çapında modern şehir silüetlerini yeniden şekillendiren yangına dayanıklı çelik iskeletli gökdelenlere öncülük etmeye nasıl zorladığını anlattı.",
      },
      {
        en: "After the boat docked, we rented bikes along the waterfront and caught a breezy lakeside sunset before heading into the West Loop for dinner.",
        tr: "Tekne yanaştıktan sonra kıyı boyunca bisiklet kiraladık ve akşam yemeği için West Loop'a geçmeden önce esintili bir göl kıyısı gün batımını yakaladık.",
      },
    ],
    leadIns: [
      { enPrefix: "Gliding beneath Chicago's steel bridges on the river architecture tour, ", trPrefix: "Nehir mimari turunda Chicago'nun çelik köprülerinin altından süzülürken " },
      { enPrefix: "Strolling along Chicago's breezy Michigan lakefront, ", trPrefix: "Chicago'nun esintili Michigan Gölü kıyısında gezinirken " },
    ],
    closings: [
      {
        en: "Between its ambitious architecture, warm Midwestern hospitality, and unpretentious food scene, Chicago leaves a far bigger impression than its windy-city clichés suggest.",
        tr: "İddialı mimarisi, sıcak Ortabatı misafirperverliği ve gösterişten uzak yemek kültürüyle Chicago, rüzgârlı şehir klişelerinin düşündürdüğünden çok daha derin bir iz bırakır.",
      },
      {
        en: "Looking up from river level gives you a completely new appreciation for the quiet craft behind every cornice and glass tower.",
        tr: "Nehir seviyesinden yukarı bakmak, her kornişin ve cam kulenin ardındaki sessiz zanaata bambaşka bir hayranlık duymanızı sağlar.",
      },
    ],
  },
  {
    id: "sc-miami-beach-storm",
    categoryId: "us-places-nature",
    titleTr: "Miami Sahili ve Tropikal Yağmur Anı",
    titleEn: "Miami Beach Sun and a Sudden Tropical Downpour",
    shortLabelTr: "Miami & Tropikal Yağmur",
    register: "narrative",
    keywords: [
      "miami", "beach", "ocean", "tropical", "downpour", "humidity", "palm",
      "art deco", "cuban", "coffee", "cafecito", "sunscreen", "cloud", "thunder",
      "boardwalk", "breeze", "warm", "umbrella", "rainbow", "coast",
    ],
    openers: [
      {
        en: "In Miami during late summer, you can be walking down Ocean Drive under a blinding blue sky one minute and dashing under an Art Deco awning during a dramatic ten-minute tropical downpour the next.",
        tr: "Yaz sonunda Miami'de bir dakika göz kamaştıran masmavi bir gökyüzü altında Ocean Drive'da yürürken, ertesi dakika on dakikalık dramatik bir tropikal sağanak yüzünden bir Art Deco tentenin altına sığınabilirsiniz.",
      },
      {
        en: "Locals barely flinch at the sudden afternoon cloudburst; they simply step over to a walk-up Cuban ventanita, order a sweet cafecito, and wait for the pavement to steam dry.",
        tr: "Yerliler öğleden sonraki ani sağanağa neredeyse hiç şaşırmaz; yalnızca bir Küba kahve penceresine yanaşıp tatlı bir cafecito söyler ve kaldırımın buharlaşarak kurumasını beklerler.",
      },
    ],
    storyBeats: [
      {
        en: "The warm rain washed the salt air clean, dropped the sticky afternoon humidity by five degrees, and cleared out the crowded beach boardwalk in seconds.",
        tr: "Ilık yağmur tuzlu havayı yıkayıp tazeledi, yapışkan öğleden sonra nemini biraz kırdı ve kalabalık sahil yürüyüş yolunu saniyeler içinde boşalttı.",
      },
      {
        en: "Fifteen minutes later, bright sunlight punched straight back through the purple clouds and painted a vivid double rainbow right above the Atlantic surf.",
        tr: "On beş dakika sonra parlak güneş ışığı mor bulutları delip geçti ve Atlantik dalgalarının tam üzerine canlı bir çifte gökkuşağı çizdi.",
      },
    ],
    leadIns: [
      { enPrefix: "Waiting out a brief tropical downpour along Miami Beach, ", trPrefix: "Miami Beach boyunca kısa bir tropikal sağanağın dinmesini beklerken " },
      { enPrefix: "Walking past pastel Art Deco facades after the warm afternoon rain, ", trPrefix: "Ilık öğleden sonra yağmurunun ardından pastel Art Deco cephelerin önünden geçerken " },
    ],
    closings: [
      {
        en: "Miami teaches you to pack a compact umbrella, embrace spontaneous rhythm changes, and never judge a whole beach day by a passing storm cloud.",
        tr: "Miami size kompakt bir şemsiye taşımayı, ani tempo değişimlerini kucaklamayı ve koskoca bir plaj gününü gelip geçici bir fırtına bulutuna göre asla yargılamamayı öğretir.",
      },
      {
        en: "By evening, Spanish music drifted from open patios and the ocean breeze made sitting outside feel effortless.",
        tr: "Akşama doğru açık teraslardan İspanyolca müzikler yükseldi ve okyanus esintisi dışarıda oturmayı zahmetsiz kıldı.",
      },
    ],
  },
  {
    id: "sc-boston-historic-walk",
    categoryId: "us-places-nature",
    titleTr: "Boston Tarih Yürüyüşü ve Kampüs Havası",
    titleEn: "Walking Historic Boston and Campus Neighborhoods",
    shortLabelTr: "Boston & Tarih",
    register: "narrative",
    keywords: [
      "boston", "historic", "cobblestone", "brick", "freedom", "trail", "charles",
      "river", "campus", "university", "bookstore", "autumn", "walkable", "beacon",
      "hill", "harbor", "harborwalk", "seafood", "subway", "architecture",
    ],
    openers: [
      {
        en: "Following the red-brick Freedom Trail through downtown Boston feels less like visiting a museum and more like watching three centuries of American history squeeze politely beside modern coffee shops.",
        tr: "Boston şehir merkezinde kırmızı tuğlalı Özgürlük Yolu'nu takip etmek, bir müze gezmekten çok üç yüzyıllık Amerikan tarihinin modern kafelerin yanına kibarca sığışmasını izlemek gibi hissettirir.",
      },
      {
        en: "Crossing the Charles River on foot toward Cambridge brings an immediate shift in energy—rowers gliding beneath stone bridges, ivy-covered courtyards, and independent bookstores packed floor to ceiling.",
        tr: "Charles Nehri'ni yürüyerek Cambridge'e doğru geçmek anında bir enerji değişimi getirir: taş köprülerin altından süzülen kürekçiler, sarmaşık kaplı avlular ve tavana kadar dolu bağımsız kitapçılar.",
      },
    ],
    storyBeats: [
      {
        en: "Because Boston's older streets follow colonial cow paths rather than a neat Manhattan grid, even locals laugh about taking one wrong turn in Beacon Hill and discovering a hidden cobblestone alley.",
        tr: "Boston'ın eski sokakları Manhattan'ın düzenli ızgara planı yerine koloni dönemi patikalarını izlediği için, yerliler bile Beacon Hill'de yanlış bir dönüş yapıp gizli bir Arnavut kaldırımlı geçit keşfetmeye güler.",
      },
      {
        en: "We warmed up with clam chowder near the harbor before catching an evening lecture at a campus auditorium open to the public.",
        tr: "Halka açık bir kampüs salonundaki akşam konferansına gitmeden önce liman yakınında sıcak istiridye çorbasıyla içimizi ısıttık.",
      },
    ],
    leadIns: [
      { enPrefix: "Wandering through Boston's brick-lined historic neighborhoods, ", trPrefix: "Boston'ın tuğla döşeli tarihi mahallelerinde gezinirken " },
      { enPrefix: "Crossing the Charles River toward the university squares, ", trPrefix: "Üniversite meydanlarına doğru Charles Nehri'ni geçerken " },
    ],
    closings: [
      {
        en: "Few American cities reward slow, curious walking as generously as Boston does on a clear autumn weekend.",
        tr: "Çok az Amerikan şehri, berrak bir sonbahar hafta sonunda yavaş ve meraklı yürüyüşleri Boston kadar cömertçe ödüllendirir.",
      },
      {
        en: "Between the harbor air and the lively student energy, it is easy to see why so many graduates end up staying far longer than they planned.",
        tr: "Liman havası ile canlı öğrenci enerjisi arasında, bu kadar çok mezunun neden planladığından çok daha uzun süre burada kaldığını anlamak kolaydır.",
      },
    ],
  },
  {
    id: "sc-colorado-ski-lodge",
    categoryId: "us-places-nature",
    titleTr: "Colorado Dağ Kasabası ve Kayak Hafta Sonu",
    titleEn: "A Colorado Mountain Town and Ski Weekend",
    shortLabelTr: "Colorado & Kayak",
    register: "narrative",
    keywords: [
      "colorado", "mountain", "ski", "snowboard", "powder", "lift", "lodge",
      "altitude", "hydrate", "rental", "boots", "slope", "pine", "fireplace",
      "winter", "goggles", "cabin", "pass", "trail", "snow",
    ],
    openers: [
      {
        en: "Arriving in a high-altitude Colorado mountain town hits you with two immediate surprises: air crisp enough to smell like pine and snow, and how quickly a single flight of stairs reminds you that you are at nine thousand feet.",
        tr: "Yüksek rakımlı bir Colorado dağ kasabasına varmak sizi anında iki sürprizle karşılar: çam ve kar kokacak kadar berrak bir hava ve tek bir merdiven çıkmanın dokuz bin fitte olduğunuzu ne kadar çabuk hatırlatması.",
      },
      {
        en: "Renting properly fitted ski boots the afternoon before hitting the slopes saved us from wasting the best morning powder standing in a chaotic rental line.",
        tr: "Pistlere çıkmadan bir önceki öğleden sonra ayağa tam oturan kayak botları kiralamak, sabahın en güzel taze karını kaotik kiralama sırasında bekleyerek harcamamızı önledi.",
      },
    ],
    storyBeats: [
      {
        en: "Our instructor focused on balanced stance and smooth turns on wide blue runs rather than encouraging anyone to rush down steep black diamonds before their legs were ready.",
        tr: "Eğitmenimiz bacaklarımız hazır olmadan dik siyah pistlere atılmayı teşvik etmek yerine, geniş mavi pistlerde dengeli duruşa ve akıcı dönüşlere odaklandı.",
      },
      {
        en: "Drinking twice as much water as usual and layering breathable wool underneath a windproof shell made all the difference when the chairlift climbed into biting ridge gusts.",
        tr: "Her zamankinden iki kat fazla su içmek ve rüzgâr geçirmez montun altına nefes alan yün katman giymek, telesiyej keskin sırt rüzgârlarına tırmandığında bütün farkı yarattı.",
      },
    ],
    leadIns: [
      { enPrefix: "Warming up by the fireplace inside the Colorado ski lodge, ", trPrefix: "Colorado kayak kulübesinde şöminenin yanında ısınırken " },
      { enPrefix: "After a full morning carving fresh snow down the Rockies, ", trPrefix: "Rocky Dağları'nda taze karda geçen dolu bir sabahın ardından " },
    ],
    closings: [
      {
        en: "Swapping stories over hot chili by a crackling lodge fire while fresh snow drifts past the timber windows is winter at its finest.",
        tr: "Ahşap pencerelerin dışından taze kar süzülürken çıtırdayan şömine başında sıcak chili eşliğinde sohbet etmek, kış mevsiminin en güzel halidir.",
      },
      {
        en: "By Sunday afternoon, my quads were thoroughly sore, yet my mind felt cleaner than it had in months.",
        tr: "Pazar öğleden sonraya gelindiğinde bacaklarım iyice sızlıyordu ama zihnim aylardır olmadığı kadar berrak hissettiriyordu.",
      },
    ],
  },
  {
    id: "sc-weekend-camping",
    categoryId: "us-places-nature",
    titleTr: "Hafta Sonu Kampı ve Doğa Hazırlığı",
    titleEn: "Setting Up a Weekend Campsite in the Woods",
    shortLabelTr: "Hafta Sonu Kampı",
    register: "narrative",
    keywords: [
      "camping", "tent", "campsite", "campfire", "sleeping", "bag", "pad",
      "headlamp", "stove", "woods", "stars", "forecast", "cooler", "pack",
      "unplug", "quiet", "dawn", "coffee", "gear", "outdoor",
    ],
    openers: [
      {
        en: "Pitching a tent before sunset is the golden rule of weekend camping, because fumbling with aluminum poles and rainfly clips by headlamp after dark tests even the best friendships.",
        tr: "Hava kararmadan önce çadırı kurmak hafta sonu kampının altın kuralıdır; çünkü karanlıkta kafa lambasıyla alüminyum direkler ve yağmurluk klipsleriyle boğuşmak en sağlam dostlukları bile sınar.",
      },
      {
        en: "Once you realize an insulated sleeping pad matters more for warmth than a heavy blanket, sleeping comfortably under the pines stops feeling like an endurance test.",
        tr: "Yalıtımlı bir uyku matının ısınmak için kalın bir battaniyeden daha önemli olduğunu fark ettiğinizde, çam ağaçlarının altında rahat uyumak bir dayanıklılık sınavı olmaktan çıkar.",
      },
    ],
    storyBeats: [
      {
        en: "We pre-chopped vegetables and marinated dinner at home so cooking over the single-burner camp stove took fifteen painless minutes instead of creating a messy cleanup.",
        tr: "Tek ocaklı kamp ocağında yemek pişirmek karmaşık bir temizlik yaratmak yerine on beş zahmetsiz dakika sürsün diye sebzeleri doğrayıp akşam yemeğini evde marine etmiştik.",
      },
      {
        en: "Without notifications buzzing every five minutes, an unhurried evening around the embers stretched out effortlessly while the Milky Way sharpened overhead.",
        tr: "Beş dakikada bir titreyen bildirimler olmadan, közlerin etrafındaki telaşsız akşam zahmetsizce uzadı ve başımızın üstünde Samanyolu giderek netleşti.",
      },
    ],
    leadIns: [
      { enPrefix: "Brewing pour-over coffee beside our tent in the chilly morning woods, ", trPrefix: "Serin sabah ormanında çadırımızın yanında kahve demlerken " },
      { enPrefix: "While packing up our weekend campsite and checking the gear list, ", trPrefix: "Hafta sonu kamp alanımızı toplayıp ekipman listesini kontrol ederken " },
    ],
    closings: [
      {
        en: "Two quiet nights offline in the woods reset your internal clock more thoroughly than sleeping in until noon ever does.",
        tr: "Ormanda çevrimdışı geçirilen iki sakin gece, iç saatinizi öğlene kadar uyumaktan çok daha derin biçimde sıfırlar.",
      },
      {
        en: "Drying the tent out immediately back home guarantees it will be fresh and ready the next time a clear weekend pops up.",
        tr: "Eve döner dönmez çadırı havalandırıp kurutmak, bir sonraki açık hafta sonu geldiğinde tertemiz ve hazır olmasını garanti eder.",
      },
    ],
  },

  // =========================================================================
  // 11. KÜLTÜR, MEDYA, SANAT VE DİJİTAL YAŞAM (91–99)
  // =========================================================================
  {
    id: "sc-movie-theater-debate",
    categoryId: "culture-digital",
    titleTr: "Sinema Çıkışı Film Eleştirisi",
    titleEn: "Debating a Film Right Outside the Theater",
    shortLabelTr: "Sinema & Film Yorumu",
    register: "spoken",
    keywords: [
      "movie", "film", "director", "screenplay", "pacing", "ending", "character",
      "performance", "cinematography", "score", "plot", "twist", "review",
      "theater", "dialogue", "subtle", "overrated", "scene", "act", "critique",
    ],
    openers: [
      {
        en: "Half the joy of seeing an ambitious film in a real theater happens during the twenty-minute walk afterward, when two people who watched the exact same ending walk out with completely opposite interpretations.",
        tr: "İddialı bir filmi gerçek bir sinema salonunda izlemenin keyfinin yarısı çıkışta yapılan yirmi dakikalık yürüyüşte yaşanır; birebir aynı finali izleyen iki kişi taban tabana zıt yorumlarla çıkar.",
      },
      {
        en: "While the cinematography and lead performance were undeniably gripping, I felt the third act rushed past the emotional fallout just to squeeze in one last predictable plot twist.",
        tr: "Görüntü yönetmenliği ve başrol performansı tartışmasız biçimde sürükleyici olsa da, üçüncü perdenin sırf son bir tahmin edilebilir sürpriz sıkıştırmak uğruna duygusal yankıyı aceleye getirdiğini hissettim.",
      },
    ],
    storyBeats: [
      {
        en: "My friend defended the ambiguous final shot, arguing that explaining every motive out loud would have undercut the quiet tension the director spent two hours building.",
        tr: "Arkadaşım ucu açık son kareyi savundu; her motivasyonu yüksek sesle açıklamanın yönetmenin iki saat boyunca ördüğü sessiz gerilimi baltalayacağını öne sürdü.",
      },
      {
        en: "We both agreed, however, that the understated musical score did more heavy lifting in the quiet dialogue scenes than any big-budget visual effect.",
        tr: "Bununla birlikte ikimiz de abartısız film müziğinin sessiz diyalog sahnelerinde her türlü yüksek bütçeli görsel efektten daha fazla yük taşıdığı konusunda hemfikirdik.",
      },
    ],
    leadIns: [
      { enPrefix: "Walking out of the indie movie theater after the credits rolled, ", trPrefix: "Jenerik aktıktan sonra bağımsız sinema salonundan çıkarken " },
      { enPrefix: "While debating the film's pacing and ambiguous ending over dinner, ", trPrefix: "Akşam yemeğinde filmin temposunu ve ucu açık finalini tartışırken " },
    ],
    closings: [
      {
        en: "The movies worth remembering are rarely the ones everyone immediately agrees on—they are the ones you are still unpacking three days later.",
        tr: "Hatırlanmaya değer filmler nadiren herkesin anında hemfikir olduğu filmlerdir; üç gün sonra bile hâlâ katmanlarını açtığınız filmlerdir.",
      },
      {
        en: "Even when we disagreed on the final rating, arguing over what a director was really trying to say made the evening twice as fun.",
        tr: "Son puanda anlaşamasak bile bir yönetmenin gerçekte ne söylemeye çalıştığını tartışmak akşamı iki kat keyifli kıldı.",
      },
    ],
  },
  {
    id: "sc-concert-stadium-entry",
    categoryId: "culture-digital",
    titleTr: "Konser ve Stadyum Girişi / Atmosfer",
    titleEn: "Live Concert Energy and Arena Logistics",
    shortLabelTr: "Konser & Stadyum",
    register: "spoken",
    keywords: [
      "concert", "arena", "stadium", "ticket", "security", "clear", "bag",
      "opener", "setlist", "encore", "crowd", "acoustics", "stage", "live",
      "band", "merch", "venue", "sing", "energy", "exit",
    ],
    openers: [
      {
        en: "Checking the venue's strict clear-bag policy and adding your mobile tickets to your phone wallet before leaving home saves you from watching the opening act from the security line.",
        tr: "Evden çıkmadan önce mekânın katı şeffaf çanta kuralını kontrol etmek ve mobil biletleri telefon cüzdanına eklemek, ön grubu güvenlik sırasında beklerken kaçırmanızı önler.",
      },
      {
        en: "No matter how polished a studio album sounds on headphones, nothing comes close to the roar when the house lights drop and twenty thousand people catch the very first chord together.",
        tr: "Bir stüdyo albümü kulaklıkta ne kadar kusursuz duyulursa duyulsun, salon ışıkları sönüp yirmi bin kişi ilk akoru hep birlikte yakaladığında çıkan uğultunun yerini hiçbir şey tutmaz.",
      },
    ],
    storyBeats: [
      {
        en: "Halfway through the setlist, the band stripped away the full lighting rig for two acoustic songs, turning a massive arena briefly into an intimate living room.",
        tr: "Şarkı listesinin ortasında grup tüm sahne ışıklarını kısarak iki akustik şarkı çaldı ve devasa arenayı kısa süreliğine samimi bir oturma odasına dönüştürdü.",
      },
      {
        en: "Instead of staring through a glowing phone screen all night, I snapped one quick photo during the opener and spent the rest of the encore actually soaking in the live sound.",
        tr: "Bütün gece parlak bir telefon ekranından bakmak yerine, açılış şarkısında tek bir hızlı fotoğraf çektim ve bis dahil gecenin geri kalanında canlı sesin tadını çıkardım.",
      },
    ],
    leadIns: [
      { enPrefix: "Filing into the packed arena minutes before the headliner went on, ", trPrefix: "Ana grup sahneye çıkmadan dakikalar önce dolu arenaya yerleşirken " },
      { enPrefix: "Caught up in the electric atmosphere of a live stadium show, ", trPrefix: "Canlı bir stadyum konserinin elektrikli atmosferine kapılmışken " },
    ],
    closings: [
      {
        en: "Walking two blocks past the main exit to catch transit beat waiting forty-five minutes in surge-priced rideshare gridlock.",
        tr: "Toplu taşımaya binmek için ana çıkıştan iki blok öteye yürümek, katlanmış fiyatlı araç paylaşımı trafiğinde kırk beş dakika beklemekten çok daha akıllıcaydı.",
      },
      {
        en: "My ears rang slightly and my voice was hoarse the next morning, yet that shared live energy stays with you for years.",
        tr: "Ertesi sabah kulaklarım hafifçe çınlıyor ve sesim kısıktı ama o paylaşılan canlı enerji yıllarca insanın içinde kalıyor.",
      },
    ],
  },
  {
    id: "sc-museum-gallery-visit",
    categoryId: "culture-digital",
    titleTr: "Müze ve Sanat Galerisi Gezisi",
    titleEn: "Exploring a Major Museum Without Burning Out",
    shortLabelTr: "Müze & Galeri",
    register: "narrative",
    keywords: [
      "museum", "gallery", "exhibit", "exhibition", "painting", "sculpture",
      "curator", "audio", "guide", "wing", "portrait", "canvas", "brushstroke",
      "modern", "collection", "bench", "quiet", "detail", "artist", "visit",
    ],
    openers: [
      {
        en: "Trying to conquer a massive museum like the Met or the Art Institute in a single afternoon is a guaranteed recipe for museum fatigue; picking two wings and lingering slowly is infinitely richer.",
        tr: "Met veya Art Institute gibi devasa bir müzeyi tek bir öğleden sonra fethetmeye çalışmak müze yorgunluğunun garantisidir; iki kanat seçip yavaşça sindirmek katbekat daha doyurucudur.",
      },
      {
        en: "Standing close enough to see raised brushstrokes and faint pencil sketches beneath a famous oil painting reveals a human presence that no glossy art book ever conveys.",
        tr: "Ünlü bir yağlıboya tablonun altındaki kabarık fırça darbelerini ve silik kurşunkalem eskizlerini görecek kadar yakından bakmak, hiçbir kuşe sanat kitabının veremeyeceği bir insan dokunuşunu ortaya çıkarır.",
      },
    ],
    storyBeats: [
      {
        en: "The curator's brief wall notes explained the political turmoil surrounding the exhibition, suddenly turning an abstract canvas I might have walked past into the highlight of the afternoon.",
        tr: "Küratörün kısa duvar notları serginin etrafındaki siyasi çalkantıyı açıklayınca, yanından geçip gidebileceğim soyut bir tuval bir anda öğleden sonranın yıldızına dönüştü.",
      },
      {
        en: "Sitting quietly on a gallery bench for five full minutes with a single work lets details emerge—light, shadow, facial tension—that vanish when you glance for ten seconds and move on.",
        tr: "Bir galeri bankında tek bir eserin karşısında beş tam dakika sessizce oturmak, on saniye bakıp geçince kaybolan ışık, gölge ve yüz gerginliği gibi ayrıntıları görünür kılar.",
      },
    ],
    leadIns: [
      { enPrefix: "Pausing inside the quiet sunlit wing of the art museum, ", trPrefix: "Sanat müzesinin sessiz ve gün ışığı alan kanadında duraksarken " },
      { enPrefix: "While wandering through the temporary photography exhibition, ", trPrefix: "Geçici fotoğraf sergisinde gezinirken " },
    ],
    closings: [
      {
        en: "Leaving a museum while you still feel curious—rather than dragging tired feet through the last hallway—makes you eager to come back next month.",
        tr: "Son koridorda yorgun ayakları sürümek yerine hâlâ meraklıyken müzeden ayrılmak, gelecek ay tekrar gelmek için sizi heveslendirir.",
      },
      {
        en: "Stopping by the museum shop for one postcard of the piece that stayed with me has become my favorite quiet souvenir.",
        tr: "Aklımda kalan eserin tek bir kartpostalını müze dükkânından almak, en sevdiğim sade hatıra alışkanlığına dönüştü.",
      },
    ],
  },
  {
    id: "sc-podcast-documentary-recap",
    categoryId: "culture-digital",
    titleTr: "Podcast veya Belgesel Önerisi Tartışması",
    titleEn: "Swapping Podcast and Documentary Recommendations",
    shortLabelTr: "Podcast & Belgesel",
    register: "spoken",
    keywords: [
      "podcast", "episode", "host", "guest", "documentary", "interview", "story",
      "investigative", "perspective", "nuance", "commute", "recommend", "insight",
      "topic", "deep", "dive", "research", "listen", "series", "highlight",
    ],
    openers: [
      {
        en: "The best podcast recommendations rarely come from algorithm charts; they come from a friend who says 'Listen to this forty-minute episode on your next commute—it completely changed how I look at urban design.'",
        tr: "En iyi podcast önerileri nadiren algoritma listelerinden gelir; 'Bir sonraki yolculuğunda bu kırk dakikalık bölümü dinle, şehir tasarımına bakışımı tamamen değiştirdi' diyen bir arkadaştan gelir.",
      },
      {
        en: "What separated that three-part investigative documentary from ordinary true-crime filler was how patiently the filmmakers interviewed experts on both sides without spoon-feeding an easy villain.",
        tr: "O üç bölümlük araştırmacı belgeseli sıradan suç içeriklerinden ayıran şey, yönetmenlerin kolay bir kötü adam dayatmadan her iki taraftan uzmanlarla ne kadar sabırla röportaj yapmasıydı.",
      },
    ],
    storyBeats: [
      {
        en: "Listening to long-form conversations at normal speed while walking also sharpened my ear for natural American idioms, interruptions, and subtle dry humor far better than textbook audio ever did.",
        tr: "Yürürken normal hızda uzun sohbetler dinlemek, doğal Amerikan deyimlerine, söz kesmelere ve ince kuru mizaha kulağımı herhangi bir ders kitabı kaydından çok daha iyi alıştırdı.",
      },
      {
        en: "Whenever a guest cited a surprising statistic, I paused and jotted down the book title they mentioned so the episode became a launching pad instead of background noise.",
        tr: "Bir konuk şaşırtıcı bir istatistik paylaştığında durdurup sözünü ettiği kitabın adını not aldım; böylece bölüm arka plan gürültüsü değil yeni bir keşif kapısı oldu.",
      },
    ],
    leadIns: [
      { enPrefix: "Trading podcast and documentary picks over Friday lunch, ", trPrefix: "Cuma öğle yemeğinde podcast ve belgesel önerileri paylaşırken " },
      { enPrefix: "Reflecting on an investigative episode I listened to on my commute, ", trPrefix: "İşe giderken dinlediğim araştırmacı bir bölüm üzerine düşünürken " },
    ],
    closings: [
      {
        en: "Curating five thoughtful shows you genuinely learn from beats subscribing to forty feeds that only leave you feeling behind.",
        tr: "Gerçekten bir şeyler öğrendiğiniz beş özenli yayını seçip dinlemek, sizi yalnızca geri kalmış hissettiren kırk kanala abone olmaktan çok daha iyidir.",
      },
      {
        en: "Sharing one great episode with someone who loves the same rabbit holes is still one of the easiest ways to spark a great conversation.",
        tr: "Aynı merak alanlarını seven biriyle harika tek bir bölüm paylaşmak, hâlâ güzel bir sohbet başlatmanın en kolay yollarından biridir.",
      },
    ],
  },
  {
    id: "sc-streaming-no-spoilers",
    categoryId: "culture-digital",
    titleTr: "Dizi Finali ve Spoilersız Yorumlaşma",
    titleEn: "Talking About a Season Finale Without Spoilers",
    shortLabelTr: "Dizi & Spoilersız Yorum",
    register: "spoken",
    keywords: [
      "series", "season", "finale", "spoiler", "episode", "binge", "character",
      "arc", "writing", "cliffhanger", "streaming", "watch", "pacing", "twist",
      "subtitles", "cast", "dialogue", "favorite", "hooked", "reaction",
    ],
    openers: [
      {
        en: "Trying to rave about a brilliant season finale to a coworker who is still three episodes behind is a delicate dance of enthusiastic hand gestures and carefully tiptoeing around every major spoiler.",
        tr: "Hâlâ üç bölüm geride olan bir iş arkadaşına harika bir sezon finalini övmeye çalışmak, heyecanlı el hareketleriyle her büyük spoiler'ın etrafından ustaca dolaşılan hassas bir danstır.",
      },
      {
        en: "I usually dislike binge-watching a prestige drama in one weekend, because giving each episode a few days to breathe lets the character arcs and quiet foreshadowing actually sink in.",
        tr: "Genellikle nitelikli bir diziyi tek hafta sonunda arka arkaya tüketmeyi sevmem; çünkü her bölüme sindirmesi için birkaç gün tanımak karakter gelişimlerinin ve ince ipuçlarının gerçekten oturmasını sağlar.",
      },
    ],
    storyBeats: [
      {
        en: "Without giving anything away, I simply told her to pay close attention to the kitchen conversation in episode six—everything in the finale quietly echoes back to that single exchange.",
        tr: "Hiçbir şey ele vermeden ona yalnızca altıncı bölümdeki mutfak sohbetine dikkat etmesini söyledim; finaldeki her şey sessizce o tek konuşmaya geri bağlanıyor.",
      },
      {
        en: "Switching from Turkish subtitles to English closed captions also helped me catch sharp wordplay and regional slang that translations inevitably flatten out.",
        tr: "Türkçe altyazıdan İngilizce kapalı altyazıya geçmek, çevirilerin kaçınılmaz olarak düzleştirdiği keskin kelime oyunlarını ve bölgesel argoyu yakalamama da yardımcı oldu.",
      },
    ],
    leadIns: [
      { enPrefix: "Carefully dancing around spoilers during our Monday coffee break, ", trPrefix: "Pazartesi kahve molasında spoiler vermemek için dikkatle konuşurken " },
      { enPrefix: "While comparing our favorite character arcs from the show, ", trPrefix: "Dizideki en sevdiğimiz karakter gelişimlerini karşılaştırırken " },
    ],
    closings: [
      {
        en: "Nothing beats the text message you get two nights later at eleven p.m. reading simply: 'Okay, I just finished it—we need to talk tomorrow.'",
        tr: "İki gece sonra saat on birde gelen ve yalnızca 'Tamam, az önce bitirdim—yarın konuşmamız lazım' yazan o mesajın yerini hiçbir şey tutmaz.",
      },
      {
        en: "Great television writing earns its big moments slowly instead of relying on cheap shock value.",
        tr: "İyi dizi yazarlığı ucuz şok etkisine yaslanmak yerine büyük anlarını sabırla hak eder.",
      },
    ],
  },
  {
    id: "sc-gaming-voice-chat",
    categoryId: "culture-digital",
    titleTr: "Çevrimiçi Oyunda Takım İletişimi",
    titleEn: "Clear Callouts and Teamwork in Gaming Voice Chat",
    shortLabelTr: "Oyun & Sesli İletişim",
    register: "spoken",
    keywords: [
      "game", "squad", "voice", "chat", "callout", "strategy", "match", "round",
      "teammate", "flank", "objective", "cooldown", "ping", "mute", "focus",
      "comeback", "coop", "timing", "lobby", "headset",
    ],
    openers: [
      {
        en: "In a tight competitive match, crisp two-second callouts—location, count, and direction—win far more rounds than clogging voice chat with frustration after getting knocked out.",
        tr: "Başa baş geçen rekabetçi bir maçta konum, sayı ve yön içeren iki saniyelik net bildirimler, elendikten sonra sesli sohbeti sitemle doldurmaktan çok daha fazla tur kazandırır.",
      },
      {
        en: "Playing co-op strategy games with American teammates over Discord turned out to be one of the fastest, lowest-pressure ways to sharpen spontaneous spoken English under real time pressure.",
        tr: "Discord üzerinden Amerikalı takım arkadaşlarıyla eşli strateji oyunları oynamak, gerçek zaman baskısı altında anlık konuşma İngilizcesini keskinleştirmenin en hızlı ve en stressiz yollarından biri çıktı.",
      },
    ],
    storyBeats: [
      {
        en: "When our usual rush stopped working halfway through the match, we paused for ten seconds between rounds, swapped roles, and baited the other squad into overextending.",
        tr: "Alışık olduğumuz baskın taktiği maçın ortasında işlemez olunca, turlar arasında on saniye durup rolleri değiştirdik ve rakip takımı fazla açılmaya çektik.",
      },
      {
        en: "Keeping the lobby upbeat even when someone whiffed an easy shot kept everyone communicating cleanly instead of tilting into silence.",
        tr: "Biri kolay bir atışı kaçırdığında bile lobinin moralini yüksek tutmak, herkesin sinirlenip susmak yerine temiz iletişim kurmasını sağladı.",
      },
    ],
    leadIns: [
      { enPrefix: "Coordinating a late-game comeback over squad voice chat, ", trPrefix: "Takım sesli sohbetinde maç sonu geri dönüşünü koordine ederken " },
      { enPrefix: "Between rounds while adjusting our team strategy on Discord, ", trPrefix: "Turlar arasında Discord'da takım stratejimizi güncellerken " },
    ],
    closings: [
      {
        en: "Pulling off a coordinated last-second clutch with friends across three time zones feels ridiculously satisfying for a Tuesday night.",
        tr: "Üç farklı saat dilimindeki arkadaşlarla son saniyede kusursuz bir hamle çıkarmak, bir Salı akşamı için inanılmaz tatmin edici hissettirir.",
      },
      {
        en: "Good sportsmanship online is mostly about remembering there is a real person trying to unwind on the other end of every headset.",
        tr: "Çevrimiçi centilmenlik esasen her kulaklığın öbür ucunda kafa dağıtmaya çalışan gerçek bir insan olduğunu unutmamaktır.",
      },
    ],
  },
  {
    id: "sc-digital-detox",
    categoryId: "culture-digital",
    titleTr: "Sosyal Medya Molası ve Dijital Detoks",
    titleEn: "Taking a Weekend Digital Detox and Reclaiming Attention",
    shortLabelTr: "Dijital Detoks",
    register: "narrative",
    keywords: [
      "screen", "time", "attention", "focus", "scroll", "notification", "detox",
      "phone", "social", "media", "habit", "boredom", "read", "quiet", "sleep",
      "mindful", "disconnect", "algorithm", "feed", "peace",
    ],
    openers: [
      {
        en: "Deleting social apps from my home screen for one full week revealed something slightly humbling: my thumb reached for the empty corner of the display at least twenty times a day on pure autopilot.",
        tr: "Sosyal medya uygulamalarını bir tam hafta boyunca ana ekranımdan silmek biraz düşündürücü bir gerçeği ortaya çıkardı: başparmağım tamamen otomatik pilotta günde en az yirmi kez ekranın o boş köşesine uzanıyordu.",
      },
      {
        en: "I was not trying to move off the grid permanently; I just wanted to stop chopping every quiet five-minute wait into frantic micro-doses of outrage and short videos.",
        tr: "Teknolojiden kalıcı olarak kopmaya çalışmıyordum; yalnızca her sakin beş dakikalık bekleyişi aceleci öfke dozlarına ve kısa videolara bölüp durmayı bırakmak istedim.",
      },
    ],
    storyBeats: [
      {
        en: "Leaving my phone charging in the living room instead of on the nightstand immediately gave me back thirty calm minutes of reading before sleep and ended groggy morning doomscrolling.",
        tr: "Telefonumu komodin yerine salonda şarja bırakmak bana hemen uyku öncesi otuz sakin okuma dakikası geri kazandırdı ve sersem sabah haber akışı kaydırmasını bitirdi.",
      },
      {
        en: "Once the initial restlessness faded around day three, I noticed my concentration stretching noticeably longer during deep work and even during ordinary conversations with friends.",
        tr: "Üçüncü gün civarında ilk huzursuzluk geçtikten sonra, hem derin çalışmada hem de arkadaşlarla sıradan sohbetlerde odaklanma süremin belirgin biçimde uzadığını fark ettim.",
      },
    ],
    leadIns: [
      { enPrefix: "Midway through my self-imposed weekend digital detox, ", trPrefix: "Kendi koyduğum hafta sonu dijital detoksunun ortasında " },
      { enPrefix: "After turning off non-essential phone notifications for a month, ", trPrefix: "Bir ay boyunca gereksiz telefon bildirimlerini kapattıktan sonra " },
    ],
    closings: [
      {
        en: "Treating your attention like a finite budget—not an endless resource for apps to mine—changes the texture of an ordinary week.",
        tr: "Dikkatinize uygulamaların sömüreceği sınırsız bir kaynak değil sınırlı bir bütçe gibi davranmak, sıradan bir haftanın dokusunu değiştirir.",
      },
      {
        en: "A little unscheduled boredom turns out to be the quiet soil where most original ideas actually grow.",
        tr: "Biraz plansız can sıkıntısı, çoğu özgün fikrin gerçekte filizlendiği sessiz toprak çıkıyor.",
      },
    ],
  },
  {
    id: "sc-street-photography",
    categoryId: "culture-digital",
    titleTr: "Sokak Fotoğrafçılığı ve Şehir Detayları",
    titleEn: "Street Photography and Noticing Everyday Light",
    shortLabelTr: "Sokak Fotoğrafçılığı",
    register: "narrative",
    keywords: [
      "camera", "lens", "light", "shadow", "frame", "composition", "street",
      "moment", "reflection", "puddle", "golden", "hour", "contrast", "candid",
      "shutter", "angle", "patience", "observe", "city", "story",
    ],
    openers: [
      {
        en: "Carrying a compact camera on an early Sunday walk trains your eyes to notice things commuters rush past every day—sharp shafts of sunlight slicing between fire escapes, steam rising from a manhole, or reflections in a wet crosswalk.",
        tr: "Erken bir Pazar yürüyüşünde kompakt bir kamera taşımak, gözünüzü işe koşanların her gün yanından geçip gittiği ayrıntıları görmeye alıştırır: yangın merdivenleri arasından sızan keskin güneş hüzmeleri, rögar buharı veya ıslak yaya geçidindeki yansımalar.",
      },
      {
        en: "The secret to candid street photography is rarely chasing dramatic scenes across town; it is spotting one striking pocket of light and waiting patiently until the right silhouette steps into the frame.",
        tr: "Doğal sokak fotoğrafçılığının sırrı nadiren şehrin öbür ucunda dramatik sahneler kovalamaktır; çarpıcı tek bir ışık cebi bulup doğru silüet kadraja girene kadar sabırla beklemektir.",
      },
    ],
    storyBeats: [
      {
        en: "Switching to a fixed thirty-five-millimeter lens forced me to move my feet and think deliberately about composition instead of lazily zooming in from across the street.",
        tr: "Sabit otuz beş milimetrelik bir lense geçmek, karşı kaldırımdan tembelce yakınlaştırma yapmak yerine adımlarımı hareket ettirmeye ve kadrajı bilinçli kurmaya beni zorladı.",
      },
      {
        en: "When a flower vendor noticed me admiring his colorful buckets in the morning rain, a quick smile and a polite ask led to the warmest portrait of the entire roll.",
        tr: "Bir çiçekçi sabah yağmurunda renkli kovalarına hayranlıkla baktığımı fark edince, kısa bir gülümseme ve nazik bir izin tüm çekimin en sıcak portresini ortaya çıkardı.",
      },
    ],
    leadIns: [
      { enPrefix: "Walking through downtown during golden hour with my camera, ", trPrefix: "Altın saatte kameramla şehir merkezinde yürürken " },
      { enPrefix: "Waiting patiently for the light to hit the brick corner just right, ", trPrefix: "Işığın tuğla köşeye tam istediğim gibi vurmasını sabırla beklerken " },
    ],
    closings: [
      {
        en: "Even on mornings when I come home with only two keepers out of a hundred shots, slowing down enough to truly look feels like its own reward.",
        tr: "Yüz kareden eve yalnızca iki iyi fotoğrafla döndüğüm sabahlarda bile, gerçekten bakabilecek kadar yavaşlamak başlı başına bir ödül gibi hissettirir.",
      },
      {
        en: "Good street photographs preserve ordinary Tuesday moments that nobody realizes will look priceless twenty years from now.",
        tr: "İyi sokak fotoğrafları, yirmi yıl sonra paha biçilmez görüneceğini kimsenin o an fark etmediği sıradan Salı anlarını korur.",
      },
    ],
  },
  {
    id: "sc-music-playlist-discovery",
    categoryId: "culture-digital",
    titleTr: "Müzik Keşfi ve Çalma Listesi Paylaşımı",
    titleEn: "Discovering New Artists and Sharing Playlists",
    shortLabelTr: "Müzik & Çalma Listesi",
    register: "spoken",
    keywords: [
      "music", "playlist", "album", "track", "vinyl", "record", "store", "artist",
      "genre", "rhythm", "lyrics", "acoustic", "indie", "jazz", "mood", "vibe",
      "discover", "recommend", "headphones", "listen",
    ],
    openers: [
      {
        en: "Flipping through hand-labeled crates at an independent record store still introduces you to albums no recommendation algorithm would ever think to pair together.",
        tr: "Bağımsız bir plak dükkânında elle etiketlenmiş kasaları karıştırmak, hiçbir öneri algoritmasının yan yana getirmeyi akıl edemeyeceği albümlerle sizi hâlâ tanıştırır.",
      },
      {
        en: "Sending someone a thoughtfully sequenced ten-track playlist—tailored for rainy late-night drives or Sunday cooking—feels like the modern equivalent of burning them a mix CD.",
        tr: "Yağmurlu gece sürüşleri ya da Pazar yemek pişirme saatleri için özenle sıralanmış on parçalık bir çalma listesi göndermek, birine karışık CD hazırlamanın modern karşılığı gibi hissettirir.",
      },
    ],
    storyBeats: [
      {
        en: "One afternoon a barista played an instrumental soul record I had never heard before, and asking the artist's name sent me down a whole week of discovering incredible 1970s studio sessions.",
        tr: "Bir öğleden sonra barista daha önce hiç duymadığım enstrümantal bir soul plağı çaldı ve sanatçının adını sormak beni bir hafta boyunca harika 1970'ler stüdyo kayıtlarını keşfetmeye götürdü.",
      },
      {
        en: "Listening to an album straight through from track one to the closer—rather than hitting shuffle—reminded me how much intention goes into transitions and pacing.",
        tr: "Karışık çalmaya basmak yerine bir albümü ilk parçadan kapanışa kadar baştan sona dinlemek, geçişlere ve akışa ne kadar büyük bir özen konulduğunu hatırlattı.",
      },
    ],
    leadIns: [
      { enPrefix: "Swapping favorite underground tracks while making dinner, ", trPrefix: "Akşam yemeği hazırlarken en sevdiğimiz keşif parçaları paylaşırken " },
      { enPrefix: "Browsing the staff-picks shelf at a neighborhood record store, ", trPrefix: "Mahalledeki plak dükkânının çalışan seçkileri rafına göz atarken " },
    ],
    closings: [
      {
        en: "Certain songs lock a season of your life in amber so completely that hearing the opening riff years later brings back the exact street corner.",
        tr: "Bazı şarkılar hayatınızın bir dönemini kehribar gibi öylesine mühürler ki yıllar sonra ilk gitar girişini duymak birebir o sokak köşesini geri getirir.",
      },
      {
        en: "Keeping a running playlist of songs people mention in passing turns everyday conversations into the best soundtrack of your year.",
        tr: "İnsanların laf arasında sözünü ettiği şarkılardan oluşan bir liste tutmak, gündelik sohbetleri yılınızın en iyi film müziğine dönüştürür.",
      },
    ],
  },

  // =========================================================================
  // 12. HAYAT KARARLARI, İKİLEMLER VE ANLATILAR (100–108)
  // =========================================================================
  {
    id: "sc-career-change-30s",
    categoryId: "life-stories",
    titleTr: "30'larında Kariyer Değiştirme Kararı",
    titleEn: "Pivoting Careers in Your Thirties",
    shortLabelTr: "Kariyer Değişimi",
    register: "narrative",
    keywords: [
      "career", "pivot", "change", "risk", "comfort", "zone", "skill", "transfer",
      "savings", "learn", "beginner", "ego", "decision", "fulfilling", "mentor",
      "transition", "resume", "patience", "future", "regret",
    ],
    openers: [
      {
        en: "Deciding to switch careers in your thirties is rarely about waking up inspired and quitting on a whim; it is usually months of quiet research, honest math, and testing the new field on weekends first.",
        tr: "Otuzlu yaşlarda kariyer değiştirmeye karar vermek nadiren bir sabah ilhamla uyanıp aniden istifa etmekle olur; genellikle aylarca sessiz araştırma, dürüst bütçe hesabı ve yeni alanı önce hafta sonları test etmektir.",
      },
      {
        en: "The hardest part of starting over in a new industry is not learning the technical tools—it is checking your ego at the door and letting yourself be an eager beginner again.",
        tr: "Yeni bir sektörde sıfırdan başlamanın en zor yanı teknik araçları öğrenmek değil; egonuzu kapıda bırakıp yeniden hevesli bir başlangıç öğrencisi olmanıza izin vermektir.",
      },
    ],
    storyBeats: [
      {
        en: "What surprised me most was how many skills transferred directly across fields: running calm client meetings, breaking messy problems into clear steps, and writing without jargon.",
        tr: "Beni en çok şaşırtan şey kaç becerinin alanlar arasında doğrudan aktarılabildiğiydi: sakin müşteri toplantıları yönetmek, karmaşık sorunları net adımlara bölmek ve jargonsuz yazabilmek.",
      },
      {
        en: "Setting aside six months of living expenses before making the leap took away the panic and let me choose my next role carefully instead of grabbing the very first offer.",
        tr: "Adımı atmadan önce altı aylık yaşam giderini kenara ayırmak paniği ortadan kaldırdı ve ilk gelen teklife atlamak yerine bir sonraki rolümü dikkatle seçmemi sağladı.",
      },
    ],
    leadIns: [
      { enPrefix: "While weighing the risks and rewards of a mid-career pivot, ", trPrefix: "Kariyer ortası bir yön değişikliğinin risklerini ve getirilerini tartarken " },
      { enPrefix: "Looking back on the year I decided to reinvent my career, ", trPrefix: "Kariyerimi yeniden kurmaya karar verdiğim yıla dönüp bakarken " },
    ],
    closings: [
      {
        en: "Five years are going to pass either way—you might as well spend them building toward work that actually makes you curious on Monday morning.",
        tr: "Beş yıl her halükârda geçecek; o zamanı Pazartesi sabahı sizi gerçekten meraklandıran bir işe doğru ilerleyerek geçirmek çok daha anlamlı.",
      },
      {
        en: "None of your earlier career is ever wasted; it simply becomes the unusual combination of perspective that sets you apart.",
        tr: "Önceki kariyerinizin hiçbir parçası boşa gitmez; yalnızca sizi diğerlerinden ayıran sıra dışı bakış açısı bileşimine dönüşür.",
      },
    ],
  },
  {
    id: "sc-moving-city-alone",
    categoryId: "life-stories",
    titleTr: "Başka Bir Şehre Tek Başına Taşınmak",
    titleEn: "Moving to a Brand-New City on Your Own",
    shortLabelTr: "Tek Başına Taşınmak",
    register: "narrative",
    keywords: [
      "move", "relocate", "alone", "new", "city", "suitcase", "lonely", "independent",
      "routine", "regular", "community", "belong", "explore", "adjust", "courage",
      "home", "neighborhood", "friend", "chapter", "growth",
    ],
    openers: [
      {
        en: "The first month after moving to a new city alone swings wildly between electric independence and quiet Sunday evenings when you suddenly realize nobody within five hundred miles knows your history.",
        tr: "Tek başına yeni bir şehre taşındıktan sonraki ilk ay, coşkulu bir özgürlükle beş yüz mil çevrende geçmişini bilen tek bir kişi olmadığını aniden fark ettiğin sessiz Pazar akşamları arasında gidip gelir.",
      },
      {
        en: "Turning an unfamiliar zip code into home happens through tiny repetitions—becoming a familiar face at the corner bakery, learning the shortcuts without GPS, and saying yes to invitations even when you feel tired.",
        tr: "Tanımadık bir posta kodunu eve dönüştürmek küçük tekrarlarla olur: köşedeki fırında tanıdık bir yüz haline gelmek, GPS olmadan kestirmeleri öğrenmek ve yorgun hissetsen bile davetlere evet demek.",
      },
    ],
    storyBeats: [
      {
        en: "Around month three, I stopped waiting for friendships to magically drop into my lap and joined a weekly running group plus a neighborhood volunteer shift.",
        tr: "Üçüncü ay civarında dostlukların sihirli biçimde kucağıma düşmesini beklemeyi bıraktım ve haftalık bir koşu grubu ile mahalle gönüllülük vardiyasına katıldım.",
      },
      {
        en: "Handling lease paperwork, furniture assembly, and unfamiliar transit lines entirely solo built a quiet resilience I never could have developed by staying comfortable.",
        tr: "Kira evraklarını, mobilya kurulumunu ve yabancı toplu taşıma hatlarını tamamen tek başıma halletmek, konfor alanımda kalarak asla geliştiremeyeceğim sessiz bir dayanıklılık kazandırdı.",
      },
    ],
    leadIns: [
      { enPrefix: "During my first few months settling into a new city solo, ", trPrefix: "Yeni bir şehre tek başıma yerleştiğim ilk birkaç ayda " },
      { enPrefix: "As an unfamiliar neighborhood gradually started feeling like home, ", trPrefix: "Yabancı bir mahalle yavaş yavaş ev gibi hissettirmeye başlarken " },
    ],
    closings: [
      {
        en: "One evening you realize you just gave a lost tourist accurate directions without thinking—and suddenly the city is yours too.",
        tr: "Bir akşam kaybolmuş bir turiste hiç düşünmeden doğru yol tarifi verdiğini fark edersin ve bir anda o şehir artık senin de şehrin olmuştur.",
      },
      {
        en: "Proving to yourself that you can land anywhere and build a meaningful life from scratch is a quiet confidence that stays forever.",
        tr: "Nereye gidersen git sıfırdan anlamlı bir hayat kurabileceğini kendine kanıtlamak, ömür boyu seninle kalan sessiz bir özgüvendir.",
      },
    ],
  },
  {
    id: "sc-unexpected-setback",
    categoryId: "life-stories",
    titleTr: "Planların Bozulduğu Gün ve Soğukkanlılık",
    titleEn: "Staying Composed When Carefully Laid Plans Fall Apart",
    shortLabelTr: "Planlar Bozulduğunda",
    register: "narrative",
    keywords: [
      "setback", "plan", "unexpected", "calm", "adapt", "backup", "pivot", "stress",
      "perspective", "control", "flexibility", "problem", "solve", "breathe",
      "priority", "patience", "handle", "resilient", "surprise", "mindset",
    ],
    openers: [
      {
        en: "You can map out a big day down to fifteen-minute blocks and still watch one canceled train or sudden power outage knock the whole schedule sideways before nine in the morning.",
        tr: "Önemli bir günü on beşer dakikalık bloklara kadar planlasanız bile, iptal edilen tek bir trenin ya da ani bir elektrik kesintisinin sabah dokuzdan önce tüm programı yan yatırmasını izleyebilirsiniz.",
      },
      {
        en: "Over time I learned a simple triage habit whenever plans unravel: separate what actually needs fixing in the next hour from what merely bruised my sense of control.",
        tr: "Zamanla planlar dağıldığında basit bir önceliklendirme alışkanlığı edindim: önümüzdeki bir saat içinde gerçekten çözülmesi gerekeni, yalnızca kontrol hissimi zedeleyen şeyden ayırmak.",
      },
    ],
    storyBeats: [
      {
        en: "Taking sixty seconds to breathe and make two calm phone calls kept a frustrating morning glitch from snowballing into snapped words and bad decisions.",
        tr: "Nefes alıp sakin iki telefon görüşmesi yapmak için altmış saniye ayırmak, sinir bozucu bir sabah aksaklığının kırıcı sözlere ve kötü kararlara dönüşmesini engelledi.",
      },
      {
        en: "Funny enough, the backup plan we cobbled together on the fly ended up introducing us to a quieter café and a far better conversation than the original itinerary.",
        tr: "İşin garibi, ayaküstü kurduğumuz B planı bizi ilk programdakinden çok daha sakin bir kafeyle ve çok daha güzel bir sohbetle buluşturdu.",
      },
    ],
    leadIns: [
      { enPrefix: "When carefully laid plans unraveled right before noon, ", trPrefix: "Özenle yapılan planlar öğleden hemen önce dağılınca " },
      { enPrefix: "Instead of panicking over the unexpected setback, ", trPrefix: "Beklenmedik aksilik karşısında paniklemek yerine " },
    ],
    closings: [
      {
        en: "People rarely remember how smoothly things went when conditions were ideal; they remember how steady you stayed when everything went off script.",
        tr: "İnsanlar koşullar ideal olduğunda işlerin ne kadar pürüzsüz gittiğini nadiren hatırlar; her şey senaryo dışına çıktığında ne kadar dengeli kaldığınızı hatırlar.",
      },
      {
        en: "Adaptability is not lowering your standards—it is refusing to let a minor detour ruin the entire day.",
        tr: "Uyum sağlayabilmek standartlarınızı düşürmek değildir; ufak bir rota değişikliğinin bütün günü mahvetmesine izin vermemektir.",
      },
    ],
  },
  {
    id: "sc-cultural-misunderstanding",
    categoryId: "life-stories",
    titleTr: "Küçük Bir Kültürel Yanlış Anlaşılma ve Kahkaha",
    titleEn: "Laughing Through a Small Cultural Misunderstanding",
    shortLabelTr: "Kültürel Yanlış Anlaşılma",
    register: "spoken",
    keywords: [
      "culture", "idiom", "misunderstanding", "polite", "direct", "literal", "laugh",
      "awkward", "translate", "nuance", "custom", "host", "guest", "small", "talk",
      "tone", "explain", "warm", "bridge", "story",
    ],
    openers: [
      {
        en: "During my first month in the US, when a colleague walked past in the hallway and chirped 'How's it going?' without breaking stride, I actually stopped to give a detailed update before realizing it simply meant 'Hi.'",
        tr: "ABD'deki ilk ayımda bir iş arkadaşım koridordan geçerken adımlarını yavaşlatmadan neşeyle 'Nasıl gidiyor?' dediğinde, bunun yalnızca 'Selam' anlamına geldiğini anlamadan önce gerçekten durup ayrıntılı bilgi vermiştim.",
      },
      {
        en: "Every bilingual speaker eventually has a moment where a literal translation or an unfamiliar American idiom creates five seconds of total confusion followed by an unforgettable burst of laughter.",
        tr: "İki dil konuşan herkesin er ya da geç birebir çevirinin ya da yabancı bir Amerikan deyiminin beş saniyelik tam bir şaşkınlık ve ardından unutulmaz bir kahkaha tufanı yarattığı bir anı olur.",
      },
    ],
    storyBeats: [
      {
        en: "Similarly, I had to learn that when an American manager says 'That's an interesting approach, we might consider another angle,' it is actually a very polite way of saying 'Please rethink this.'",
        tr: "Benzer şekilde, Amerikalı bir yönetici 'İlginç bir yaklaşım, başka bir açı daha düşünebiliriz' dediğinde bunun aslında 'Lütfen bunu yeniden düşün' demenin çok kibar bir yolu olduğunu öğrenmem gerekti.",
      },
      {
        en: "Once we unpacked the difference between direct hospitality back home and casual American phrasing, the momentary awkwardness dissolved into one of our favorite running jokes.",
        tr: "Memleketteki doğrudan misafirperverlikle gündelik Amerikan ifadeleri arasındaki farkı konuştuğumuzda, anlık tuhaflık en sevdiğimiz devam eden şakalardan birine dönüştü.",
      },
    ],
    leadIns: [
      { enPrefix: "Laughing over a classic cross-cultural mix-up with friends, ", trPrefix: "Arkadaşlarla klasik bir kültürler arası yanlış anlaşılmaya gülerken " },
      { enPrefix: "Once we realized the polite phrasing meant something completely different, ", trPrefix: "O kibar ifadenin bambaşka bir anlama geldiğini fark ettikten sonra " },
    ],
    closings: [
      {
        en: "Being willing to ask 'Wait, did that come across the way I meant it?' turns potential misunderstandings into moments of genuine warmth.",
        tr: "'Bir saniye, bu tam kastettiğim gibi mi anlaşıldı?' diye sorabilme açıklığı, olası yanlış anlaşılmaları samimi sıcaklık anlarına dönüştürür.",
      },
      {
        en: "Mastering a language is always half vocabulary and half learning the invisible music between the lines.",
        tr: "Bir dile hâkim olmak her zaman yarı yarıya kelime bilgisi, yarı yarıya da satır aralarındaki görünmez müziği öğrenmektir.",
      },
    ],
  },
  {
    id: "sc-remote-vs-office",
    categoryId: "life-stories",
    titleTr: "Evden Çalışmak mı, Ofise Dönmek mi?",
    titleEn: "Weighing Remote Freedom Against In-Office Connection",
    shortLabelTr: "Evden vs Ofisten",
    register: "narrative",
    keywords: [
      "remote", "office", "hybrid", "commute", "focus", "isolation", "collaborate",
      "whiteboard", "flexibility", "routine", "boundary", "coworker", "deep",
      "work", "energy", "balance", "schedule", "desk", "team", "choice",
    ],
    openers: [
      {
        en: "Debating remote work versus returning to the office rarely yields a one-size-fits-all answer, because what saves one person two exhausting hours of commuting leaves another feeling strangely disconnected.",
        tr: "Uzaktan çalışma ile ofise dönüşü tartışmak nadiren herkese uyan tek bir yanıt verir; çünkü bir kişiyi yorucu iki saatlik yol çilesinden kurtaran düzen, bir başkasını garip biçimde kopuk hissettirebilir.",
      },
      {
        en: "Working from home gave me uninterrupted morning blocks for deep analytical work, yet I still missed the accidental five-minute hallway chats where creative ideas suddenly clicked.",
        tr: "Evden çalışmak bana derin analitik işler için kesintisiz sabah blokları kazandırdı; yine de yaratıcı fikirlerin bir anda oturduğu o beş dakikalık tesadüfi koridor sohbetlerini özledim.",
      },
    ],
    storyBeats: [
      {
        en: "A thoughtful two-day hybrid rhythm turned out to be the sweet spot—saving collaborative workshops and mentoring for Tuesdays and Wednesdays while guarding quiet solo execution at home.",
        tr: "Düşünülmüş iki günlük hibrit bir ritim en ideal denge çıktı: işbirlikçi atölyeleri ve mentorluğu Salı ve Çarşamba günlerine saklayıp evde sessiz bireysel odaklanmayı korumak.",
      },
      {
        en: "At the same time, nothing frustrates hybrid employees faster than commuting forty-five minutes into an office only to spend the entire day on Zoom calls with people in other states.",
        tr: "Aynı zamanda hibrit çalışanları, kırk beş dakika yol gidip ofise vardıktan sonra bütün günü başka eyaletlerdeki insanlarla Zoom görüşmelerinde geçirmekten daha hızlı sinirlendiren bir şey yoktur.",
      },
    ],
    leadIns: [
      { enPrefix: "Comparing the real trade-offs of remote and hybrid schedules, ", trPrefix: "Uzaktan ve hibrit çalışma düzenlerinin gerçek ödünleşimlerini kıyaslarken " },
      { enPrefix: "While deciding whether an in-office role was worth the commute, ", trPrefix: "Ofis temelli bir rolün yol süresine değip değmeyeceğine karar verirken " },
    ],
    closings: [
      {
        en: "Ultimately, trust and clear outcomes matter far more than whether someone's laptop sits on a kitchen table or a twentieth-floor desk.",
        tr: "Nihayetinde güven ve net çıktılar, birinin dizüstü bilgisayarının mutfak masasında mı yoksa yirminci kat masasında mı durduğundan çok daha önemlidir.",
      },
      {
        en: "Knowing which environment brings out your best work makes choosing your next team infinitely clearer.",
        tr: "Hangi ortamın en iyi çalışmanızı ortaya çıkardığını bilmek, bir sonraki ekibinizi seçmeyi son derece netleştirir.",
      },
    ],
  },
  {
    id: "sc-honest-advice-friend",
    categoryId: "life-stories",
    titleTr: "Yakın Bir Arkadaşa Dürüst Tavsiye Vermek",
    titleEn: "Giving a Close Friend Honest, Caring Advice",
    shortLabelTr: "Dürüst Tavsiye",
    register: "spoken",
    keywords: [
      "advice", "honest", "friend", "listen", "truth", "kind", "blindspot",
      "decision", "relationship", "career", "perspective", "respect", "trust",
      "support", "care", "gentle", "clear", "question", "choice", "real",
    ],
    openers: [
      {
        en: "When a close friend asks what you really think about a risky decision, the easiest path is nodding warmly—yet real loyalty sometimes means offering a gentle, honest perspective they might not want to hear right away.",
        tr: "Yakın bir arkadaşınız riskli bir karar hakkında gerçekten ne düşündüğünüzü sorduğunda en kolay yol sıcakça baş sallamaktır; oysa gerçek dostluk bazen hemen duymak istemeyebileceği nazik ama dürüst bir bakış açısı sunmayı gerektirir.",
      },
      {
        en: "Before sharing my opinion, I always ask one simple question first: 'Do you want me to just listen right now, or do you want my unfiltered take?'",
        tr: "Fikrimi paylaşmadan önce her zaman tek bir basit soru sorarım: 'Şu an sadece dinlememi mi istersin, yoksa filtresiz düşüncemi mi duymak istersin?'",
      },
    ],
    storyBeats: [
      {
        en: "Rather than lecturing him on what to do, I walked through the red flags I had noticed over the past few months and asked what advice he would give me if our roles were reversed.",
        tr: "Ona ne yapması gerektiği konusunda nutuk çekmek yerine, son birkaç aydır fark ettiğim kırmızı bayrakları tek tek sıraladım ve rollerimiz değişse bana ne tavsiye vereceğini sordum.",
      },
      {
        en: "He went quiet for a long moment, took a sip of coffee, and admitted he had already been having the exact same doubts—he just needed to hear someone he trusted say them out loud.",
        tr: "Uzun bir an sessiz kaldı, kahvesinden bir yudum aldı ve aslında tıpatıp aynı şüpheleri zaten taşıdığını, sadece güvendiği birinin bunları sesli söylemesini duymaya ihtiyaç duyduğunu itiraf etti.",
      },
    ],
    leadIns: [
      { enPrefix: "Over a late-night kitchen-table talk with a longtime friend, ", trPrefix: "Eski bir arkadaşla gece yarısı mutfak masası sohbetinde " },
      { enPrefix: "Trying to balance complete honesty with genuine kindness, ", trPrefix: "Tam dürüstlüğü samimi nezaketle dengelemeye çalışırken " },
    ],
    closings: [
      {
        en: "Once you have spoken honestly out of care, the best gift you can give a friend is respecting their right to make the final call themselves.",
        tr: "Özenle ve dürüstçe konuştuktan sonra bir arkadaşa verebileceğiniz en güzel hediye, son kararı kendisinin verme hakkına saygı duymaktır.",
      },
      {
        en: "The rarest friends in adulthood are the ones who tell you the truth privately and still have your back publicly.",
        tr: "Yetişkinlikte en nadir bulunan dostlar, size gerçeği özelde söyleyip toplum içinde hâlâ arkanızda duranlardır.",
      },
    ],
  },
  {
    id: "sc-chaotic-travel-day",
    categoryId: "life-stories",
    titleTr: "Her Şeyin Aksadığı Ama Unutulmaz Seyahat Günü",
    titleEn: "A Chaotic Travel Day That Became a Favorite Story",
    shortLabelTr: "Kaotik Seyahat Günü",
    register: "narrative",
    keywords: [
      "travel", "chaos", "missed", "connection", "delayed", "train", "rain",
      "detour", "stranger", "kindness", "adventure", "laugh", "hotel", "midnight",
      "luggage", "reroute", "memorable", "story", "unexpected", "journey",
    ],
    openers: [
      {
        en: "By the time a thunderstorm stranded our connecting flight in Denver, our rental reservation timed out, and the shuttle bus broke down in the rain, we had crossed straight past anger into helpless laughter.",
        tr: "Bir fırtına aktarmalı uçağımızı Denver'da mahsur bırakıp araç kiralama rezervasyonumuzun süresi dolduğunda ve servis otobüsü yağmurda arızalandığında, öfkeyi çoktan aşıp çaresiz bir kahkahaya geçmiştik.",
      },
      {
        en: "Strangely enough, the smooth trips where every transfer clicks like clockwork blur together in memory, whereas the chaotic travel days turn into the stories your friends beg you to retell years later.",
        tr: "Garip biçimde, her aktarmanın saat gibi işlediği pürüzsüz geziler hafızada birbirine karışır; oysa kaotik seyahat günleri yıllar sonra arkadaşlarınızın tekrar anlatmanızı istediği hikâyelere dönüşür.",
      },
    ],
    storyBeats: [
      {
        en: "Sharing a makeshift airport-terminal picnic with two equally stranded musicians turned a miserable four-hour overnight layover into one of the warmest conversations of the whole trip.",
        tr: "Aynı şekilde mahsur kalmış iki müzisyenle havalimanı terminalinde doğaçlama bir piknik paylaşmak, berbat bir dört saatlik gece aktarmasını tüm gezinin en sıcak sohbetlerinden birine çevirdi.",
      },
      {
        en: "When we finally stumbled into our hotel room at two in the morning with mismatched socks and half a box of pretzels, the bed felt like pure five-star luxury.",
        tr: "Sonunda gece saat ikide tekleri tutmayan çoraplar ve yarım kutu krakerle otel odamıza kendimizi attığımızda, yatak saf beş yıldızlı lüks gibi hissettirdi.",
      },
    ],
    leadIns: [
      { enPrefix: "Halfway through a travel day where everything seemed to go sideways, ", trPrefix: "Her şeyin ters gittiği bir seyahat gününün tam ortasında " },
      { enPrefix: "Looking back on the night our entire itinerary fell apart, ", trPrefix: "Tüm gezi planımızın dağıldığı o geceye dönüp bakarken " },
    ],
    closings: [
      {
        en: "Good travel companions are measured not by how well they pose for photos, but by whether they can crack a joke when the last train leaves without you.",
        tr: "İyi yol arkadaşları fotoğraflarda ne kadar iyi poz verdikleriyle değil, son tren sizsiz kalktığında şaka yapabilip yapamadıklarıyla ölçülür.",
      },
      {
        en: "Everything that feels like a disaster at midnight usually ages into comedy by the following Friday.",
        tr: "Gece yarısı felaket gibi hissettiren her şey, genellikle ertesi Cuma gününe kadar komediye dönüşür.",
      },
    ],
  },
  {
    id: "sc-long-term-habit",
    categoryId: "life-stories",
    titleTr: "Uzun Vadeli Bir Alışkanlık Kazanmak",
    titleEn: "Building a Long-Term Habit That Actually Sticks",
    shortLabelTr: "Alışkanlık Kazanmak",
    register: "narrative",
    keywords: [
      "habit", "consistent", "daily", "routine", "streak", "discipline", "small",
      "compound", "momentum", "motivation", "skip", "practice", "language",
      "read", "morning", "friction", "environment", "patient", "progress", "identity",
    ],
    openers: [
      {
        en: "Every ambitious habit I ever failed to keep collapsed for the same reason: I designed it for my most energetic Sunday self instead of my exhausted Wednesday-night self.",
        tr: "Sürdüremediğim her iddialı alışkanlık aynı sebepten çöktü: onu yorgun Çarşamba akşamı halim için değil, en enerjik Pazar günü halim için tasarlamıştım.",
      },
      {
        en: "Once I shrank my daily English reading and speaking goal down to fifteen non-negotiable minutes right after morning coffee, consistency stopped relying on willpower and became automatic.",
        tr: "Günlük İngilizce okuma ve konuşma hedefimi sabah kahvesinin hemen ardından pazarlıksız on beş dakikaya indirdiğimde, istikrar iradeye dayanmayı bırakıp otomatikleşti.",
      },
    ],
    storyBeats: [
      {
        en: "My favorite rule became 'never miss twice'—missing a single busy day never ruins momentum as long as you calmly show up again the very next morning.",
        tr: "En sevdiğim kural 'asla üst üste iki kez aksatma' oldu; yoğun bir tek günü kaçırmak, ertesi sabah sakin biçimde yeniden masaya oturduğun sürece ivmeyi asla bozmaz.",
      },
      {
        en: "Removing tiny points of friction—leaving the book open on the table or queuing the next audio clip the night before—made starting effortless on low-energy days.",
        tr: "Kitabı masada açık bırakmak veya bir sonraki ses kaydını bir gece önceden sıraya almak gibi ufak sürtünmeleri kaldırmak, enerjisi düşük günlerde başlamayı zahmetsiz kıldı.",
      },
    ],
    leadIns: [
      { enPrefix: "After six months of sticking to a quiet fifteen-minute daily habit, ", trPrefix: "Sessiz bir on beş dakikalık günlük alışkanlığı altı ay sürdürdükten sonra " },
      { enPrefix: "While reshaping my morning routine around small repeatable steps, ", trPrefix: "Sabah rutinimi küçük ve tekrarlanabilir adımlar etrafında şekillendirirken " },
    ],
    closings: [
      {
        en: "Quiet daily compounding looks unimpressive in week two and nearly magical in month twelve.",
        tr: "Sessiz günlük birikim ikinci haftada pek etkileyici görünmez ama on ikinci ayda neredeyse sihirli bir sonuç verir.",
      },
      {
        en: "Showing up modestly every day quietly rewrites how you see yourself far more than any dramatic one-week sprint.",
        tr: "Her gün mütevazı biçimde işin başında olmak, kendinize bakışınızı dramatik bir haftalık herhangi bir ataktan çok daha derinden değiştirir.",
      },
    ],
  },
  {
    id: "sc-childhood-memory",
    categoryId: "life-stories",
    titleTr: "Bir Çocukluk Anısını İngilizce Anlatmak",
    titleEn: "Telling a Vivid Childhood Memory in English",
    shortLabelTr: "Çocukluk Anısı",
    register: "narrative",
    keywords: [
      "childhood", "memory", "summer", "grandparent", "backyard", "bicycle",
      "neighborhood", "smell", "nostalgia", "evening", "kitchen", "remember",
      "story", "grow", "up", "simple", "laugh", "family", "vivid", "moment",
    ],
    openers: [
      {
        en: "One of the richest ways to practice narrative English is describing a vivid childhood afternoon—not just the bare plot, but the exact smells, background sounds, and small details that still linger decades later.",
        tr: "Anlatı İngilizcesi çalışmanın en zengin yollarından biri, canlı bir çocukluk öğleden sonrasını yalnızca kaba olay örgüsüyle değil, on yıllar sonra bile kalan kokular, arka plan sesleri ve küçük ayrıntılarla tarif etmektir.",
      },
      {
        en: "I can still picture the long summer evenings when every kid on our block stayed outside riding bicycles until the streetlights flickered on and someone's parent finally called us in for dinner.",
        tr: "Sokağımızdaki her çocuğun sokak lambaları yanıp birinin ebeveyni sonunda bizi akşam yemeğine çağırana kadar dışarıda bisiklet sürdüğü o uzun yaz akşamlarını hâlâ gözümün önünde canlandırabiliyorum.",
      },
    ],
    storyBeats: [
      {
        en: "In my grandmother's kitchen, warm bread and sliced watermelon waited on an oilcloth table while an old radio hummed softly from the windowsill.",
        tr: "Anneannemin mutfağında, pencere pervazındaki eski radyo usulca çalarken muşamba kaplı masada sıcak ekmek ve dilimlenmiş karpuz bizi beklerdi.",
      },
      {
        en: "What felt ordinary back then—unhurried afternoons with zero phones and neighbors dropping by unannounced—now feels like a treasure you only appreciate fully in hindsight.",
        tr: "O zamanlar sıradan gelen şeyler—telefonsuz telaşsız ikindiler ve habersiz uğrayan komşular—şimdi yalnızca geriye dönüp baktığında tam değerini anladığın bir hazine gibi hissettiriyor.",
      },
    ],
    leadIns: [
      { enPrefix: "Looking back on a vivid summer memory from childhood, ", trPrefix: "Çocukluktan kalma canlı bir yaz anısına dönüp bakarken " },
      { enPrefix: "Whenever a familiar scent pulls me straight back to growing up, ", trPrefix: "Tanıdık bir koku beni dosdoğru büyüdüğüm yıllara götürdüğünde " },
    ],
    closings: [
      {
        en: "Sharing specific childhood stories across cultures almost always reveals how surprisingly similar our happiest early memories really are.",
        tr: "Kültürler arasında somut çocukluk anıları paylaşmak, en mutlu erken hatıralarımızın gerçekte ne kadar şaşırtıcı biçimde benzediğini neredeyse her zaman ortaya çıkarır.",
      },
      {
        en: "Putting your own real memories into English turns grammar and past tenses from dry exercises into something deeply personal.",
        tr: "Kendi gerçek anılarınızı İngilizceye dökmek, dilbilgisi ve geçmiş zamanları kuru alıştırmalardan çıkarıp derinden kişisel bir deneyime dönüştürür.",
      },
    ],
  },
];
