import type { WeakContextThemeProfile } from "./weak-context-scenario-types";

/**
 * Kategoriler 1–3 (Senaryo 1–27):
 * 1. Tanışma, Sohbet ve Sosyal Hayat (1–9)
 * 2. Ulaşım, Şehir İçi ve Yolculuk (10–18)
 * 3. Yeme-İçme, Kafe ve Sipariş (19–27)
 *
 * %100 doğal, B1–C1 düzeyinde, Amerikan İngilizcesi (US English).
 */
export const WEAK_CONTEXT_SCENARIOS_1: readonly WeakContextThemeProfile[] = [
  // =========================================================================
  // 1. TANIŞMA, SOHBET VE SOSYAL HAYAT (1–9)
  // =========================================================================
  {
    id: "sc-where-are-you-from",
    categoryId: "social-life",
    titleTr: '"Where are you from?" ve Tanışmanın Devamı',
    titleEn: 'Beyond "Where Are You From?"',
    shortLabelTr: "Where are you from?",
    register: "spoken",
    keywords: [
      "accent", "hometown", "abroad", "culture", "move", "relocate", "settle",
      "adjust", "native", "language", "background", "origin", "tradition",
      "family", "visit", "miss", "hospitality", "conversation", "curious", "community",
    ],
    openers: [
      {
        en: "Whenever someone notices a slight accent at a neighborhood coffee shop, a casual 'Where are you from?' quickly opens into a longer conversation about how you ended up in the States.",
        tr: "Mahalledeki bir kafede biri hafif bir aksan fark ettiğinde, gelişigüzel bir 'Nerelisin?' sorusu kısa sürede ABD'ye nasıl geldiğinize dair daha uzun bir sohbete açılır.",
      },
      {
        en: "Although 'Where are you from?' starts as simple small talk, people are usually genuinely curious about what surprised you most during your first few months in an American city.",
        tr: "'Nerelisin?' basit bir ayaküstü sohbet gibi başlasa da insanlar genellikle bir Amerikan şehrindeki ilk birkaç ayında seni en çok neyin şaşırttığını gerçekten merak eder.",
      },
    ],
    storyBeats: [
      {
        en: "Most locals brighten up once you mention the food, the pace of daily life, and the subtle cultural habits that took a while to figure out.",
        tr: "Yemeklerden, günlük yaşamın temposundan ve çözmesi biraz zaman alan ince kültürel alışkanlıklardan söz ettiğinde çoğu yerli hemen canlanır.",
      },
      {
        en: "Before long, the exchange stops feeling like an interview and turns into both of you comparing favorite neighborhoods, travel stories, and family traditions.",
        tr: "Çok geçmeden konuşma bir mülakat gibi hissettirmeyi bırakır ve ikinizin sevdiğiniz mahalleleri, gezi anılarını ve aile geleneklerini karşılaştırdığı bir sohbete dönüşür.",
      },
    ],
    leadIns: [
      { enPrefix: "Once the 'Where are you from?' icebreaker got going, ", trPrefix: "'Nerelisin?' buz kırıcısı açıldıktan sonra " },
      { enPrefix: "While comparing life back home with life in the States, ", trPrefix: "Memleketteki hayatla ABD'deki hayatı kıyaslarken " },
    ],
    closings: [
      {
        en: "By the time you trade phone numbers or social handles, a two-minute introduction has already laid the groundwork for a real friendship.",
        tr: "Telefon numaralarınızı ya da sosyal medya hesaplarınızı paylaştığınızda, iki dakikalık bir tanışma çoktan gerçek bir dostluğun temelini atmış olur.",
      },
      {
        en: "Honest curiosity about each other's background almost always carries a conversation farther than rehearsed polite answers ever could.",
        tr: "Birbirinin geçmişine duyulan samimi merak, sohbeti ezberlenmiş kibar yanıtların götürebileceğinden neredeyse her zaman daha ileri taşır.",
      },
    ],
  },
  {
    id: "sc-neighbor-chat",
    categoryId: "social-life",
    titleTr: "Komşuyla Kapı Önü Sohbeti",
    titleEn: "Hallway Chat with a New Neighbor",
    shortLabelTr: "Komşuyla Sohbet",
    register: "spoken",
    keywords: [
      "neighbor", "apartment", "building", "hallway", "package", "delivery",
      "trash", "recycling", "quiet", "neighborhood", "grocery", "bakery",
      "landlord", "super", "noise", "mailbox", "greet", "recommend", "local",
    ],
    openers: [
      {
        en: "Running into your next-door neighbor while juggling grocery bags by the mailboxes is often the easiest way to learn the unwritten rules of a new apartment building.",
        tr: "Posta kutularının yanında market poşetlerini dengelerken yan komşunla karşılaşmak, yeni bir apartmanın yazılı olmayan kurallarını öğrenmenin çoğu zaman en kolay yoludur.",
      },
      {
        en: "After I finished unpacking the last few boxes, the neighbor across the hall stopped by to introduce himself and share which local spots actually live up to their reputation.",
        tr: "Son birkaç koliyi yerleştirmeyi bitirdikten sonra karşı dairedeki komşu kendini tanıtmak ve mahallede gerçekten namına yaraşır yerleri paylaşmak için uğradı.",
      },
    ],
    storyBeats: [
      {
        en: "He pointed out which day recycling goes out to the curb and warned me that the package room fills up fast during holiday sales.",
        tr: "Geri dönüşümün hangi gün kaldırıma çıkarıldığını gösterdi ve indirim dönemlerinde kargo odasının hızla dolduğu konusunda beni uyardı.",
      },
      {
        en: "Having someone on the same floor who knows the building superintendent and the best late-night diner immediately makes an unfamiliar street feel manageable.",
        tr: "Aynı katta apartman görevlisini ve gece geç saatte açık en iyi lokantayı bilen birinin olması, yabancı bir sokağı anında daha yaşanabilir kılar.",
      },
    ],
    leadIns: [
      { enPrefix: "While chatting with the neighbor out in the hallway, ", trPrefix: "Koridorda komşuyla sohbet ederken " },
      { enPrefix: "During our brief doorstep conversation about the building, ", trPrefix: "Bina hakkındaki kısa kapı önü sohbetimiz sırasında " },
    ],
    closings: [
      {
        en: "A friendly five-minute check-in on move-in week usually prevents months of awkward silence in the elevator.",
        tr: "Taşınma haftasındaki beş dakikalık sıcak bir sohbet, genellikle asansörde aylarca sürecek tuhaf sessizliklerin önüne geçer.",
      },
      {
        en: "Knowing you can knock on a neighbor's door when you need a spare wrench or a quick tip gives the whole building a warmer rhythm.",
        tr: "Yedek bir anahtara ya da hızlı bir tavsiyeye ihtiyacın olduğunda komşunun kapısını çalabileceğini bilmek, tüm binaya daha sıcak bir ritim katar.",
      },
    ],
  },
  {
    id: "sc-roommate-first-week",
    categoryId: "social-life",
    titleTr: "Ev Arkadaşıyla İlk Hafta",
    titleEn: "First Week with a Roommate",
    shortLabelTr: "Ev Arkadaşı",
    register: "spoken",
    keywords: [
      "roommate", "kitchen", "dishes", "chores", "schedule", "quiet", "guest",
      "rent", "utilities", "split", "clean", "boundary", "respect", "fridge",
      "shelf", "compromise", "habit", "shared", "lease",
    ],
    openers: [
      {
        en: "Living with a new roommate goes far more smoothly when you sit down during the first week and talk openly about kitchen habits, overnight guests, and quiet hours.",
        tr: "Yeni bir ev arkadaşıyla yaşamak, ilk hafta oturup mutfak alışkanlıklarını, yatılı misafirleri ve sessizlik saatlerini açıkça konuştuğunuzda çok daha sorunsuz ilerler.",
      },
      {
        en: "Even two easygoing people can clash quickly if nobody clarifies how shared groceries, cleaning rotations, and monthly utility bills are supposed to work.",
        tr: "Ortak market alışverişinin, temizlik sırasının ve aylık faturaların nasıl yürüyeceği netleştirilmezse uyumlu iki insan bile kısa sürede çatışabilir.",
      },
    ],
    storyBeats: [
      {
        en: "We ended up dividing the refrigerator shelves clearly and agreeing that dirty pans should never linger in the sink past bedtime.",
        tr: "Sonunda buzdolabı raflarını net biçimde paylaştık ve kirli tavaların yatma saatinden sonra lavaboda kalmaması konusunda anlaştık.",
      },
      {
        en: "Because our work schedules barely overlap on weekdays, a quick text before inviting friends over keeps surprises to a minimum.",
        tr: "Hafta içi çalışma saatlerimiz neredeyse hiç çakışmadığı için, arkadaş çağırmadan önce atılan kısa bir mesaj sürprizleri en aza indiriyor.",
      },
    ],
    leadIns: [
      { enPrefix: "While working out the house rules with my roommate, ", trPrefix: "Ev arkadaşımla ev kurallarını belirlerken " },
      { enPrefix: "Over a late-night kitchen talk about shared chores, ", trPrefix: "Ortak ev işleri üzerine gece geç saatteki mutfak sohbetinde " },
    ],
    closings: [
      {
        en: "Setting realistic expectations early saves both of you from letting tiny annoyances build into unspoken resentment.",
        tr: "Baştan gerçekçi beklentiler belirlemek, ikinizi de ufak rahatsızlıkların dile getirilmeyen bir kırgınlığa dönüşmesinden korur.",
      },
      {
        en: "Once the basics are respected, sharing an apartment stops feeling like a negotiation and starts feeling like home.",
        tr: "Temel kurallara saygı duyulduğunda, bir daireyi paylaşmak müzakere gibi hissettirmeyi bırakır ve gerçekten ev gibi gelmeye başlar.",
      },
    ],
  },
  {
    id: "sc-coffee-shop-small-talk",
    categoryId: "social-life",
    titleTr: "Kafede Yabancıyla Ayaküstü Muhabbet",
    titleEn: "Spontaneous Coffee Shop Small Talk",
    shortLabelTr: "Kafede Sohbet",
    register: "spoken",
    keywords: [
      "coffee", "cafe", "table", "line", "barista", "laptop", "weekend",
      "weather", "book", "stranger", "chat", "relax", "outlet", "wifi",
      "espresso", "roast", "friendly", "casual", "morning",
    ],
    openers: [
      {
        en: "Waiting for a pour-over at a crowded corner cafe often sparks the kind of effortless small talk that only happens when everyone is slightly under-caffeinated.",
        tr: "Kalabalık bir köşe kafesinde filtre kahve beklemek, çoğu zaman yalnızca herkesin kafeini biraz eksik olduğunda ortaya çıkan o zahmetsiz ayaküstü sohbeti başlatır.",
      },
      {
        en: "When the only open seat was across from someone reading a dog-eared novel, asking whether the outlet worked naturally led into a relaxed twenty-minute conversation.",
        tr: "Boş olan tek yer kıvrık sayfalı bir roman okuyan birinin karşısı olunca, prizin çalışıp çalışmadığını sormak kendiliğinden yirmi dakikalık rahat bir sohbete dönüştü.",
      },
    ],
    storyBeats: [
      {
        en: "We traded recommendations for quiet work spots in the area and laughed about how quickly a quick coffee run turns into half a morning.",
        tr: "Bölgedeki sakin çalışma mekânları için öneriler paylaştık ve hızlı bir kahve molasının nasıl yarım sabaha dönüştüğüne güldük.",
      },
      {
        en: "There is something refreshing about talking with someone who has no agenda beyond enjoying a warm mug before the workday starts.",
        tr: "İş günü başlamadan önce sıcak bir fincanın tadını çıkarmaktan başka hiçbir gündemi olmayan biriyle sohbet etmenin ferahlatıcı bir yanı var.",
      },
    ],
    leadIns: [
      { enPrefix: "While sharing a communal table at the coffee shop, ", trPrefix: "Kafedeki ortak masayı paylaşırken " },
      { enPrefix: "As we waited in line for our morning drinks, ", trPrefix: "Sabah içeceklerimiz için sırada beklerken " },
    ],
    closings: [
      {
        en: "Even if you never cross paths again, a brief, unhurried conversation with a stranger can reset the tone of the entire day.",
        tr: "Bir daha hiç karşılaşmasanız bile, bir yabancıyla acele etmeden edilen kısa bir sohbet bütün günün havasını değiştirebilir.",
      },
      {
        en: "Moments like that remind you how much everyday warmth hides behind a simple remark about the music or the weather.",
        tr: "Böyle anlar, müzik ya da hava hakkında edilen basit bir sözün ardında ne kadar gündelik sıcaklık saklı olduğunu hatırlatır.",
      },
    ],
  },
  {
    id: "sc-rooftop-party",
    categoryId: "social-life",
    titleTr: "Parti / Çatı Buluşmasında Kaynaşma",
    titleEn: "Mingling at a Rooftop Gathering",
    shortLabelTr: "Partide Kaynaşma",
    register: "spoken",
    keywords: [
      "party", "rooftop", "birthday", "host", "guest", "introduce", "crowd",
      "music", "drink", "mingle", "friend", "colleague", "evening", "skyline",
      "toast", "laugh", "atmosphere", "social", "invite",
    ],
    openers: [
      {
        en: "Walking onto a lively rooftop deck where you only know the birthday host takes a bit of nerve, yet joining a small circle near the snack table usually breaks the ice right away.",
        tr: "Yalnızca doğum günü sahibini tanıdığın hareketli bir çatı terasına çıkmak biraz cesaret ister, ama atıştırmalık masasının yanındaki küçük bir gruba katılmak buzları genelde hemen eritir.",
      },
      {
        en: "Over the hum of string lights and summer playlists, most guests are relieved when someone skips the stiff job-title script and asks how they know the host.",
        tr: "Süs ışıklarının ve yaz çalma listelerinin uğultusu arasında, çoğu konuk biri o katı meslek sorusunu atlayıp ev sahibini nereden tanıdıklarını sorduğunda rahatlar.",
      },
    ],
    storyBeats: [
      {
        en: "Before the sunset faded behind the downtown skyline, our little corner had grown into a debate over the most overrated restaurants in town.",
        tr: "Gün batımı şehir siluetinin ardında kaybolmadan önce, bizim küçük köşemiz şehirdeki en abartılan restoranlar üzerine keyifli bir tartışmaya dönüşmüştü.",
      },
      {
        en: "Knowing when to keep a story concise and hand the floor back to a quieter guest is what separates great company from someone who just dominates the room.",
        tr: "Bir hikâyeyi ne zaman kısa kesip sözü daha sessiz bir konuğa bırakacağını bilmek, keyifli bir sohbet arkadaşını ortamı tekeline alan birinden ayırır.",
      },
    ],
    leadIns: [
      { enPrefix: "While mingling with new faces at the rooftop party, ", trPrefix: "Çatı partisinde yeni yüzlerle kaynaşırken " },
      { enPrefix: "Halfway through the birthday get-together, ", trPrefix: "Doğum günü buluşmasının ortalarına doğru " },
    ],
    closings: [
      {
        en: "Walking home afterward, you realize that the nights you almost talked yourself out of attending are often the ones you remember longest.",
        tr: "Sonrasında eve yürürken, neredeyse gitmekten vazgeçtiğin akşamların çoğu zaman en uzun süre hatırladığın geceler olduğunu fark edersin.",
      },
      {
        en: "Leaving with two genuine invitations for next weekend feels far better than collecting a dozen forgettable introductions.",
        tr: "Gelecek hafta sonu için iki samimi davetle ayrılmak, unutulup gidecek bir düzine tanışmadan çok daha iyi hissettirir.",
      },
    ],
  },
  {
    id: "sc-old-friend-reunion",
    categoryId: "social-life",
    titleTr: "Eski Bir Arkadaşla Yıllar Sonra Buluşma",
    titleEn: "Catching Up with an Old Friend",
    shortLabelTr: "Eski Arkadaş",
    register: "narrative",
    keywords: [
      "reunion", "memory", "years", "catch up", "college", "change", "career",
      "family", "nostalgia", "laugh", "distance", "update", "friendship",
      "past", "chapter", "mutual", "reminisce", "growth",
    ],
    openers: [
      {
        en: "Meeting a close college friend after five years apart feels surreal for the first thirty seconds, until an inside joke erases the gap as if no time had passed at all.",
        tr: "Beş yıl ayrı kaldıktan sonra yakın bir üniversite arkadaşıyla buluşmak ilk otuz saniye gerçeküstü gelir; ta ki eski bir şaka sanki hiç zaman geçmemiş gibi aradaki mesafeyi silene dek.",
      },
      {
        en: "Although we had kept up through occasional holiday texts, sitting across from each other over dinner revealed how many quiet turning points never make it into a quick message.",
        tr: "Bayramdan bayrama atılan mesajlarla haberleşsek de akşam yemeğinde karşılıklı oturmak, kısa bir mesaja hiç sığmayan ne çok sessiz dönüm noktası olduğunu ortaya çıkardı.",
      },
    ],
    storyBeats: [
      {
        en: "We laughed at the lofty plans we used to sketch on dorm whiteboards and marveled at how winding our actual paths turned out to be.",
        tr: "Yurt odasındaki yazı tahtalarına çizdiğimiz büyük planlara güldük ve gerçek yollarımızın ne kadar dolambaçlı çıktığına hayret ettik.",
      },
      {
        en: "Talking with someone who knew you before your current job title strips away the pressure to polish every update into a highlight reel.",
        tr: "Seni şu anki unvanından önce tanıyan biriyle konuşmak, her gelişmeyi parlak bir vitrine dönüştürme baskısını ortadan kaldırır.",
      },
    ],
    leadIns: [
      { enPrefix: "While catching up over dinner after years apart, ", trPrefix: "Yıllar sonra akşam yemeğinde hasret giderirken " },
      { enPrefix: "As we traded updates about mutual friends and old memories, ", trPrefix: "Ortak arkadaşlar ve eski anılar üzerine haberleşirken " },
    ],
    closings: [
      {
        en: "True friendships rarely depend on daily check-ins; they survive because both people still recognize each other beneath every new chapter.",
        tr: "Gerçek dostluklar nadiren günlük mesajlaşmalara bağlıdır; ikiniz de her yeni dönemin altında birbirinizi hâlâ tanıyabildiğiniz için ayakta kalır.",
      },
      {
        en: "Before saying goodbye on the sidewalk, we put an actual date on the calendar so another five years would not slip by unnoticed.",
        tr: "Kaldırımda vedalaşmadan önce takvime gerçek bir tarih yazdık ki bir beş yıl daha farkında olmadan akıp gitmesin.",
      },
    ],
  },
  {
    id: "sc-first-date",
    categoryId: "social-life",
    titleTr: "İlk Buluşma (First Date)",
    titleEn: "Navigating a First Date",
    shortLabelTr: "İlk Buluşma",
    register: "spoken",
    keywords: [
      "date", "nervous", "chemistry", "restaurant", "walk", "humor", "hobby",
      "travel", "movie", "music", "impression", "authentic", "listen", "smile",
      "evening", "bill", "spark", "comfortable",
    ],
    openers: [
      {
        en: "A good first date rarely depends on picking the trendiest restaurant in town; what actually matters is whether the conversation flows easily once the initial nerves wear off.",
        tr: "İyi bir ilk buluşma nadiren şehirdeki en popüler restoranı seçmeye bağlıdır; asıl önemli olan, baştaki heyecan geçtikten sonra sohbetin kendiliğinden akıp akmamasıdır.",
      },
      {
        en: "We decided to skip a formal three-course dinner in favor of tacos and a walk along the riverfront, which took the stiffness out of the evening immediately.",
        tr: "Resmî bir üç çeşit akşam yemeği yerine taco yiyip nehir kıyısında yürümeyi seçtik; bu da akşamın bütün kasıntısını anında dağıttı.",
      },
    ],
    storyBeats: [
      {
        en: "Instead of rattling off rehearsed bios, we somehow ended up debating which terrible travel mishaps make the best stories afterward.",
        tr: "Ezberlenmiş özgeçmişler sıralamak yerine, bir şekilde hangi berbat seyahat aksiliklerinin sonradan en iyi hikâyeye dönüştüğünü tartışmaya başladık.",
      },
      {
        en: "Paying attention to how someone treats the server and listens without interrupting tells you far more than any carefully curated profile.",
        tr: "Birinin garsona nasıl davrandığına ve sözünü kesmeden dinleyip dinlemediğine dikkat etmek, özenle hazırlanmış herhangi bir profilden çok daha fazlasını söyler.",
      },
    ],
    leadIns: [
      { enPrefix: "Halfway through our first date downtown, ", trPrefix: "Şehir merkezindeki ilk buluşmamızın ortasında " },
      { enPrefix: "While strolling past the lights after dinner, ", trPrefix: "Yemekten sonra ışıkların altından yürürken " },
    ],
    closings: [
      {
        en: "When two hours disappear without either person checking their phone once, you already know a second date is worth planning.",
        tr: "İkiniz de telefona bir kez bile bakmadan iki saat uçup gittiğinde, ikinci bir buluşmayı planlamaya değeceğini zaten bilirsin.",
      },
      {
        en: "Being relaxed enough to laugh at a minor awkward moment is usually the clearest sign that the chemistry is real.",
        tr: "Küçük bir tuhaf ana birlikte gülebilecek kadar rahat olmak, aradaki uyumun gerçek olduğunun genellikle en net işaretidir.",
      },
    ],
  },
  {
    id: "sc-wedding-family-dinner",
    categoryId: "social-life",
    titleTr: "Düğün veya Aile Yemeğinde Sohbet",
    titleEn: "Table Talk at a Wedding or Family Dinner",
    shortLabelTr: "Düğün & Aile",
    register: "spoken",
    keywords: [
      "wedding", "reception", "bride", "groom", "toast", "speech", "relative",
      "generation", "dinner", "table", "celebrate", "family", "polite",
      "story", "tradition", "photograph", "dance", "holiday",
    ],
    openers: [
      {
        en: "Being seated at a mixed wedding reception table means smoothly bridging conversations between college roommates, proud grandparents, and coworkers who just met that afternoon.",
        tr: "Karma bir düğün masasına oturmak, üniversite arkadaşları, gururlu büyükanneler ve o öğleden sonra yeni tanışmış iş arkadaşları arasında sohbet köprüsü kurmayı gerektirir.",
      },
      {
        en: "During a long holiday family dinner, keeping the mood warm often comes down to asking older relatives about stories from decades ago before politics can hijack the table.",
        tr: "Uzun bir bayram aile yemeğinde ortamı sıcak tutmak, çoğu zaman siyaset masayı ele geçirmeden önce yaşlı akrabalara yıllar öncesinden anılar sormaya bakar.",
      },
    ],
    storyBeats: [
      {
        en: "Halfway through the best man's toast, half the room was wiping away tears while the other half was laughing at an embarrassing college road trip.",
        tr: "Sağdıcın kadeh kaldırma konuşmasının ortasında salonun yarısı gözlerini silerken, diğer yarısı utandırıcı bir üniversite yolculuğu anısına gülüyordu.",
      },
      {
        en: "Even when relatives ask overly personal questions about your career or timeline, a light, confident answer keeps the evening gracious.",
        tr: "Akrabalar kariyerin ya da hayat planların hakkında fazla kişisel sorular sorsa bile, hafif ve kendinden emin bir yanıt akşamın zarafetini korur.",
      },
    ],
    leadIns: [
      { enPrefix: "Between courses at the wedding reception, ", trPrefix: "Düğün yemeğinde servisler arasında " },
      { enPrefix: "Around the crowded family dinner table, ", trPrefix: "Kalabalık aile yemek masasının etrafında " },
    ],
    closings: [
      {
        en: "By the time the dance floor fills up, people who started the evening as polite strangers are swapping photos like lifelong friends.",
        tr: "Dans pisti dolduğunda, akşama mesafeli yabancılar olarak başlayan insanlar ömürlük dostlar gibi fotoğraf paylaşır hâle gelir.",
      },
      {
        en: "Big family milestones are rarely tidy, yet those overlapping voices around a long table are what make them unforgettable.",
        tr: "Büyük aile buluşmaları nadiren kusursuz düzende geçer; yine de uzun bir masanın etrafındaki o iç içe geçmiş sesler onları unutulmaz kılar.",
      },
    ],
  },
  {
    id: "sc-hobby-club-meetup",
    categoryId: "social-life",
    titleTr: "Dil Değişim veya Hobi Kulübü Buluşması",
    titleEn: "Language Exchange & Hobby Club Meetup",
    shortLabelTr: "Hobi Kulübü",
    register: "spoken",
    keywords: [
      "club", "meetup", "hobby", "running", "book", "exchange", "practice",
      "member", "group", "schedule", "weekly", "event", "organize", "interest",
      "welcome", "beginner", "regular", "community",
    ],
    openers: [
      {
        en: "Joining a weekly neighborhood running club or book group is one of the most reliable ways to meet people in a big city without forcing awkward small talk.",
        tr: "Haftalık bir mahalle koşu kulübüne veya kitap grubuna katılmak, büyük bir şehirde zorlama sohbetlere girmeden yeni insanlarla tanışmanın en güvenilir yollarından biridir.",
      },
      {
        en: "At our Thursday language exchange, newcomers sometimes hesitate to speak at first, yet the room relaxes as soon as everyone admits they still stumble over idioms.",
        tr: "Perşembe günkü dil değişimi buluşmamızda yeni gelenler başta konuşmaya çekinse de herkes deyimlerde hâlâ tökezlediğini itiraf eder etmez ortam rahatlar.",
      },
    ],
    storyBeats: [
      {
        en: "Sharing a concrete activity gives your hands and attention somewhere natural to land, so conversations develop steadily week after week.",
        tr: "Somut bir etkinliği paylaşmak dikkatine doğal bir odak verir; böylece sohbetler hafta hafta kendiliğinden derinleşir.",
      },
      {
        en: "After the session wraps up, half the group usually lingers at a nearby patio to vote on next month's book or trail route.",
        tr: "Oturum bittikten sonra grubun yarısı genellikle yakındaki bir bahçede oturup gelecek ayın kitabını veya yürüyüş rotasını oylar.",
      },
    ],
    leadIns: [
      { enPrefix: "During the weekly hobby club meetup, ", trPrefix: "Haftalık hobi kulübü buluşması sırasında " },
      { enPrefix: "While discussing next month's plans with the group, ", trPrefix: "Grupla gelecek ayın planlarını konuşurken " },
    ],
    closings: [
      {
        en: "Showing up to the same community space three weeks in a row quietly turns familiar faces into a dependable circle.",
        tr: "Üç hafta üst üste aynı topluluk alanına katılmak, aşina yüzleri sessizce güvenilir bir çevreye dönüştürür.",
      },
      {
        en: "A shared curiosity does half the work of building belonging in a city that can otherwise feel overwhelming.",
        tr: "Ortak bir merak, aksi hâlde bunaltıcı gelebilecek bir şehirde aidiyet kurma işinin yarısını tek başına halleder.",
      },
    ],
  },

  // =========================================================================
  // 2. ULAŞIM, ŞEHİR İÇİ VE YOLCULUK (10–18)
  // =========================================================================
  {
    id: "sc-uber-driver",
    categoryId: "transport-city",
    titleTr: "Uber / Lyft Sürücüsüyle Sohbet",
    titleEn: "Riding and Chatting with an Uber Driver",
    shortLabelTr: "Uber Sürücüsü",
    register: "spoken",
    keywords: [
      "uber", "lyft", "driver", "traffic", "highway", "expressway", "route",
      "shortcut", "pickup", "dropoff", "fare", "surge", "airport", "shift",
      "tip", "rating", "navigation", "detour", "downtown", "rush",
    ],
    openers: [
      {
        en: "Five minutes after merging onto the expressway, the Uber driver glanced in the rearview mirror and warned that downtown roadwork had been choking traffic all afternoon.",
        tr: "Otoyola çıktıktan beş dakika sonra Uber sürücüsü dikiz aynasından bakıp şehir merkezindeki yol çalışmasının bütün öğleden sonra trafiği kilitlediği konusunda uyardı.",
      },
      {
        en: "Rather than riding in silence through the evening rush, we struck up an easy conversation with our Lyft driver about how unpredictable airport pickups get during heavy rain.",
        tr: "Akşam trafiğinde sessizce gitmek yerine, şiddetli yağmurda havalimanı yolcu alımlarının ne kadar öngörülemez hâle geldiği hakkında Lyft sürücümüzle rahat bir sohbete koyulduk.",
      },
    ],
    storyBeats: [
      {
        en: "He knew two side-street shortcuts that shaved twelve minutes off the navigation estimate and casually pointed out a hole-in-the-wall taco spot locals swear by.",
        tr: "Navigasyon tahmininden on iki dakika kazandıran iki ara sokak kestirmesi biliyordu ve yerlilerin bayıldığı salaş bir tacocuyu gösterdi.",
      },
      {
        en: "Between red lights, he explained why he prefers early-morning airport runs over late-night weekend shifts even when surge pricing looks tempting.",
        tr: "Kırmızı ışıklar arasında, yoğun saat ücretleri cazip görünse bile hafta sonu gece vardiyası yerine sabah erken havalimanı seferlerini neden tercih ettiğini anlattı.",
      },
    ],
    leadIns: [
      { enPrefix: "Halfway through the Uber ride across town, ", trPrefix: "Şehrin bir ucundan diğerine Uber yolculuğunun ortasında " },
      { enPrefix: "While our driver navigated around the downtown bottleneck, ", trPrefix: "Sürücümüz şehir merkezindeki tıkanıklığın etrafından dolaşırken " },
    ],
    closings: [
      {
        en: "Stepping out at the curb right on schedule, I left a generous tip and jotted down the two neighborhood diners he had recommended.",
        tr: "Tam vaktinde kaldırımda inerken cömert bir bahşiş bıraktım ve önerdiği iki mahalle lokantasının adını not aldım.",
      },
      {
        en: "Few people read the real pulse of an American city better than a driver who spends eight hours a day crossing every neighborhood.",
        tr: "Bir Amerikan şehrinin gerçek nabzını, günde sekiz saat her mahalleden geçen bir sürücüden daha iyi okuyabilen çok az insan vardır.",
      },
    ],
  },
  {
    id: "sc-nyc-subway",
    categoryId: "transport-city",
    titleTr: "New York Metrosunda Yön ve Aktarma",
    titleEn: "Navigating the New York Subway",
    shortLabelTr: "NY Metrosu",
    register: "narrative",
    keywords: [
      "subway", "train", "express", "local", "platform", "transfer", "uptown",
      "downtown", "station", "turnstile", "delay", "announcement", "commute",
      "manhattan", "brooklyn", "tap", "crowded", "exit", "line",
    ],
    openers: [
      {
        en: "Mastering the New York subway comes down to two instincts: checking whether you need an uptown or downtown entrance before tapping your card, and never confusing an express train with a local.",
        tr: "New York metrosunda ustalaşmak iki refleks ister: kartını okutmadan önce kuzey mi güney girişi mi gerektiğini kontrol etmek ve ekspres treni asla her durakta duran trenle karıştırmamak.",
      },
      {
        en: "When a muffled platform announcement warned of signal delays ahead, half the car immediately started scanning the strip map for the fastest crosstown transfer.",
        tr: "Perondaki boğuk bir anons ileride sinyal gecikmesi olduğunu bildirince, vagonun yarısı anında en hızlı aktarma için hat haritasını taramaya başladı.",
      },
    ],
    storyBeats: [
      {
        en: "A commuter standing by the doors calmly told me to stay on for one more stop and switch across the platform instead of climbing two flights of stairs.",
        tr: "Kapı yanında duran bir yolcu, iki kat merdiven çıkmak yerine bir durak daha gidip doğrudan karşı perona geçmemi sakin bir dille önerdi.",
      },
      {
        en: "Despite the screeching brakes and packed rush-hour cars, the sheer speed of skipping surface gridlock makes the system indispensable.",
        tr: "Gıcırdayan frenlere ve tıklım tıklım iş çıkışı vagonlarına rağmen, yer üstündeki kilitli trafiği aşma hızı sistemi vazgeçilmez kılıyor.",
      },
    ],
    leadIns: [
      { enPrefix: "While changing from the express to the local train, ", trPrefix: "Ekspres trenden normal trene aktarma yaparken " },
      { enPrefix: "Waiting on the crowded Manhattan subway platform, ", trPrefix: "Kalabalık Manhattan metro peronunda beklerken " },
    ],
    closings: [
      {
        en: "Emerging onto the avenue ten blocks closer to your meeting than a cab would have gotten you feels like a small urban victory.",
        tr: "Bir taksinin seni götürebileceğinden on blok daha yakında caddeye çıkmak küçük bir şehir zaferi gibi hissettirir.",
      },
      {
        en: "Once you survive your first surprise reroute without panicking, the entire subway map starts making intuitive sense.",
        tr: "İlk sürpriz güzergâh değişikliğini paniklemeden atlattığında, tüm metro haritası sezgisel olarak anlam kazanmaya başlar.",
      },
    ],
  },
  {
    id: "sc-airport-tsa-delay",
    categoryId: "transport-city",
    titleTr: "Havalimanı TSA Güvenlik ve Kapı Gecikmesi",
    titleEn: "Airport TSA Security & Gate Delays",
    shortLabelTr: "Havalimanı & TSA",
    register: "narrative",
    keywords: [
      "airport", "flight", "boarding", "gate", "delay", "connection", "security",
      "tsa", "carry-on", "terminal", "rebook", "airline", "standby", "crew",
      "runway", "weather", "announcement", "pass", "layover",
    ],
    openers: [
      {
        en: "Clearing the TSA security checkpoint took half an hour longer than usual, only for the departure board to flash a ninety-minute mechanical delay right as I reached the gate.",
        tr: "TSA güvenlik kontrolünden geçmek normalden yarım saat uzun sürdü; üstelik tam kapıya vardığım anda kalkış panosunda doksan dakikalık teknik rötar yanıp sönmeye başladı.",
      },
      {
        en: "Because a tight layover in Denver was suddenly in jeopardy, I stepped up to the gate counter early to ask what backup routing options were still open.",
        tr: "Denver'daki dar aktarma süresi bir anda tehlikeye girdiği için, hâlâ açık olan yedek uçuş seçeneklerini sormak üzere kapı bankosuna erkenden yaklaştım.",
      },
    ],
    storyBeats: [
      {
        en: "Staying polite while everyone else lost their temper paid off: the agent quietly held a window seat for me on a nonstop flight leaving forty minutes later.",
        tr: "Herkes sinirlerine hâkim olamazken kibar kalmak işe yaradı: görevli kırk dakika sonra kalkan aktarmasız uçuşta benim için sessizce cam kenarı bir koltuk ayırdı.",
      },
      {
        en: "Travelers who download the airline app ahead of time usually grab the last rebooking slots long before the line at the counter even moves.",
        tr: "Havayolu uygulamasını önceden indiren yolcular, son bilet değişikliklerini çoğu zaman banko sırası daha kıpırdamadan kapar.",
      },
    ],
    leadIns: [
      { enPrefix: "While sorting out a tight connection at the departure gate, ", trPrefix: "Kalkış kapısında dar bir aktarmayı çözmeye çalışırken " },
      { enPrefix: "After the airline announced a sudden gate change, ", trPrefix: "Havayolu ani bir kapı değişikliği anons ettikten sonra " },
    ],
    closings: [
      {
        en: "Hearing your boarding group finally called after a chaotic afternoon in the terminal brings a wave of pure relief.",
        tr: "Terminalde geçen kaotik bir öğleden sonranın ardından nihayet kendi biniş grubunun çağrıldığını duymak insana saf bir rahatlama verir.",
      },
      {
        en: "Seasoned flyers know that a calm tone and a charged power bank solve more airport crises than frustration ever will.",
        tr: "Deneyimli yolcular bilir ki sakin bir ses tonu ve dolu bir taşınabilir şarj cihazı, havalimanı krizlerini öfkeden çok daha etkili çözer.",
      },
    ],
  },
  {
    id: "sc-lost-luggage",
    categoryId: "transport-city",
    titleTr: "Kayıp Bagaj Başvurusu",
    titleEn: "Filing a Lost Luggage Claim",
    shortLabelTr: "Kayıp Bagaj",
    register: "spoken",
    keywords: [
      "luggage", "suitcase", "baggage", "carousel", "claim", "tag", "receipt",
      "missing", "courier", "deliver", "reimburse", "essentials", "airline",
      "track", "reference", "handle", "strap", "delayed",
    ],
    openers: [
      {
        en: "Watching the baggage carousel grind to a halt with everyone else's suitcases gone is the moment every traveler dreads after an overnight flight.",
        tr: "Gece uçuşundan sonra diğer herkesin valizi gitmişken bagaj bandının durduğunu görmek, her yolcunun korktuğu o andır.",
      },
      {
        en: "At the baggage claim office, the representative scanned my paper luggage tag and traced the missing hardshell suitcase back to our connecting hub in Atlanta.",
        tr: "Bagaj başvuru ofisinde görevli kâğıt bagaj fişimi taradı ve kayıp sert kabuklu valizin Atlanta'daki aktarma noktasında kaldığını tespit etti.",
      },
    ],
    storyBeats: [
      {
        en: "I gave a detailed description of the luggage, left my hotel address for courier delivery, and asked how the airline handles reimbursement for basic toiletries and a change of clothes.",
        tr: "Valizin ayrıntılı tarifini verdim, kurye teslimatı için otel adresimi bıraktım ve temel bakım ürünleri ile yedek kıyafet masraflarının havayolu tarafından nasıl karşılandığını sordum.",
      },
      {
        en: "Taking a quick photo of your suitcase and keeping essential medications in your carry-on turns a minor disaster into a temporary inconvenience.",
        tr: "Valizinin hızlı bir fotoğrafını çekmek ve hayati ilaçları el bagajında tutmak, küçük bir felaketi geçici bir aksaklığa indirger.",
      },
    ],
    leadIns: [
      { enPrefix: "While filing the delayed-baggage report at the airport, ", trPrefix: "Havalimanında geciken bagaj raporunu doldururken " },
      { enPrefix: "Checking the baggage tracking link from the hotel lobby, ", trPrefix: "Otel lobisinden bagaj takip bağlantısını kontrol ederken " },
    ],
    closings: [
      {
        en: "When the front desk called the next morning to say a courier had dropped off my bag intact, the whole ordeal finally felt behind me.",
        tr: "Ertesi sabah resepsiyon arayıp kuryenin çantamı sapasağlam bıraktığını söylediğinde, bütün o stres nihayet geride kalmış gibi hissettirdi.",
      },
      {
        en: "Holding onto the claim reference number and every receipt makes getting reimbursed far less painful than most passengers expect.",
        tr: "Başvuru takip numarasını ve her fişi saklamak, masraf iadesi alma sürecini çoğu yolcunun sandığından çok daha zahmetsiz kılar.",
      },
    ],
  },
  {
    id: "sc-car-rental",
    categoryId: "transport-city",
    titleTr: "Araç Kiralama (Car Rental) Bankosu",
    titleEn: "At the Car Rental Counter",
    shortLabelTr: "Araç Kiralama",
    register: "spoken",
    keywords: [
      "rental", "car", "insurance", "coverage", "deductible", "fuel", "tank",
      "mileage", "upgrade", "compact", "sedan", "suv", "toll", "transponder",
      "deposit", "scratch", "inspection", "contract", "driver",
    ],
    openers: [
      {
        en: "At an American car rental counter, the base daily rate is only half the story once insurance waivers, toll passes, and fuel options enter the conversation.",
        tr: "Bir Amerikan araç kiralama bankosunda, sigorta muafiyetleri, otoyol geçiş cihazları ve yakıt seçenekleri devreye girdiğinde günlük temel fiyat hikâyenin yalnızca yarısıdır.",
      },
      {
        en: "Because my credit card already included primary collision coverage, I politely declined the extra daily protection and asked to verify the exact security deposit hold.",
        tr: "Kredi kartım zaten birincil kaza sigortasını kapsadığı için ek günlük korumayı kibarca reddettim ve provizyon depozitosunun tam tutarını teyit etmek istedim.",
      },
    ],
    storyBeats: [
      {
        en: "Before pulling out of the garage, I walked around the sedan and filmed every existing scuff on the bumper so nothing could be disputed at return.",
        tr: "Garajdan çıkmadan önce sedanın etrafında dönüp tampondaki mevcut tüm çizikleri videoya çektim ki iade sırasında hiçbir şey tartışma konusu olmasın.",
      },
      {
        en: "Choosing the 'return full' fuel policy almost always beats prepaying for a tank unless you plan to roll back into the lot on empty.",
        tr: "Otoparka neredeyse boş depoyla dönmeyi planlamıyorsan, 'dolu teslim et' yakıt seçeneği neredeyse her zaman ön ödemeli depodan daha avantajlıdır.",
      },
    ],
    leadIns: [
      { enPrefix: "Before signing the car rental agreement at the counter, ", trPrefix: "Bankoda araç kiralama sözleşmesini imzalamadan önce " },
      { enPrefix: "While inspecting the rental car in the airport garage, ", trPrefix: "Havalimanı garajında kiralık aracı kontrol ederken " },
    ],
    closings: [
      {
        en: "Spending five careful minutes clarifying fees at pickup prevents unpleasant surprises on your statement weeks after the trip ends.",
        tr: "Teslim alırken ücretleri netleştirmek için beş dikkatli dakika harcamak, gezi bittikten haftalar sonra ekstrede tatsız sürprizler görmeyi önler.",
      },
      {
        en: "Once the mirrors are adjusted and your phone pairs with the dashboard, the open highway ahead feels completely yours.",
        tr: "Aynalar ayarlanıp telefonun araç ekranına bağlandığında, önündeki açık otoyol tamamen seninmiş gibi hissettirir.",
      },
    ],
  },
  {
    id: "sc-gas-station-roadside",
    categoryId: "transport-city",
    titleTr: "Benzinlik ve Lastik / Yol Yardım Durumu",
    titleEn: "Gas Station, Tire Check & Roadside Assistance",
    shortLabelTr: "Benzinlik & Yol",
    register: "narrative",
    keywords: [
      "gas", "fuel", "pump", "zip code", "tire", "pressure", "flat", "spare",
      "roadside", "tow", "truck", "hazard", "shoulder", "highway", "engine",
      "battery", "jump", "attendant", "station",
    ],
    openers: [
      {
        en: "When the card reader at a highway gas pump rejects a foreign billing zip code, stepping inside to prepay at the register solves the problem in thirty seconds.",
        tr: "Otoyol benzinliğinde pompadaki kart okuyucu yabancı posta kodunu reddettiğinde, içeri girip kasadan ön ödeme yapmak sorunu otuz saniyede çözer.",
      },
      {
        en: "Seeing the low tire-pressure warning flicker on twenty miles outside town meant pulling over at the next service station to check all four valves before dark.",
        tr: "Şehir dışında yirmi mil ileride düşük lastik basıncı uyarısının yanıp söndüğünü görmek, hava kararmadan bir sonraki istasyonda durup dört sibobu birden kontrol etmek demekti.",
      },
    ],
    storyBeats: [
      {
        en: "A tiny roofing nail had lodged in the rear tread, so I called roadside assistance and shared the nearest mile marker while keeping the hazard lights flashing.",
        tr: "Arka lastiğin dişine küçük bir çivi saplanmıştı; bu yüzden dörtlüleri yakık tutarak yol yardımı aradım ve en yakın mil işaretini paylaştım.",
      },
      {
        en: "Knowing where the spare tire, jack, and roadside policy number sit in your glove box turns a stressful highway stop into a routine fix.",
        tr: "Yedek lastiğin, krikonun ve yol yardım poliçe numarasının torpidoda nerede durduğunu bilmek, stresli bir otoyol duruşunu sıradan bir işleme dönüştürür.",
      },
    ],
    leadIns: [
      { enPrefix: "Pulling off the interstate at the service station, ", trPrefix: "Otoyoldan servis istasyonuna saparken " },
      { enPrefix: "While waiting on the shoulder for roadside assistance, ", trPrefix: "Emniyet şeridinde yol yardımını beklerken " },
    ],
    closings: [
      {
        en: "Half an hour later, with a patched tire and a fresh cup of diner coffee, the rest of the drive felt remarkably peaceful.",
        tr: "Yarım saat sonra, yamanmış bir lastik ve taze bir kahveyle yolculuğun geri kalanı şaşırtıcı derecede huzurlu geçti.",
      },
      {
        en: "A two-minute look at your tires and dashboard lights before a long highway run is always cheaper than an unexpected tow.",
        tr: "Uzun bir otoyol sürüşünden önce lastiklere ve gösterge ışıklarına iki dakika bakmak, beklenmedik bir çekiciden her zaman daha ucuzdur.",
      },
    ],
  },
  {
    id: "sc-hotel-checkin",
    categoryId: "transport-city",
    titleTr: "Otel Check-in ve Oda Talebi",
    titleEn: "Hotel Check-In & Room Requests",
    shortLabelTr: "Otel Check-in",
    register: "spoken",
    keywords: [
      "hotel", "reservation", "front desk", "check-in", "checkout", "lobby",
      "keycard", "deposit", "incidentals", "quiet", "floor", "upgrade", "view",
      "air conditioning", "housekeeping", "luggage", "breakfast", "voucher",
    ],
    openers: [
      {
        en: "Arriving at the hotel four hours before official check-in rarely guarantees a room, yet asking politely whether an upper-floor room might open early often works wonders.",
        tr: "Resmî giriş saatinden dört saat önce otele varmak nadiren oda garantisi verir; ancak üst katta bir odanın erken boşalıp boşalamayacağını kibarca sormak çoğu zaman harikalar yaratır.",
      },
      {
        en: "At the front desk, the clerk explained the temporary credit card hold for incidentals and pointed out where we could store our suitcases until the room was ready.",
        tr: "Resepsiyonda görevli olası ek harcamalar için kredi kartına konulan geçici provizyonu açıkladı ve oda hazırlanana kadar valizlerimizi nereye bırakabileceğimizi gösterdi.",
      },
    ],
    storyBeats: [
      {
        en: "When we noticed the air conditioning unit rattling loudly against the window frame, a quick call downstairs got us moved to a quieter corner room within ten minutes.",
        tr: "Klimanın pencere çerçevesine vurarak yüksek sesle takırdadığını fark ettiğimizde, aşağıya açılan kısa bir telefon bizi on dakika içinde daha sessiz bir köşe odaya taşıdı.",
      },
      {
        en: "Confirming late checkout the evening before departure gives you breathing room to pack and grab breakfast without watching the clock.",
        tr: "Ayrılmadan önceki akşam geç çıkış saatini teyit etmek, saate bakıp durmadan toparlanmak ve kahvaltı yapmak için rahat bir alan sunar.",
      },
    ],
    leadIns: [
      { enPrefix: "While checking in at the hotel front desk, ", trPrefix: "Otel resepsiyonunda giriş işlemlerini yaparken " },
      { enPrefix: "After settling into the quiet upper-floor room, ", trPrefix: "Üst kattaki sessiz odaya yerleştikten sonra " },
    ],
    closings: [
      {
        en: "Most hotel staff genuinely appreciate clear, respectful requests and will go out of their way to make a weary guest comfortable.",
        tr: "Çoğu otel çalışanı net ve saygılı talepleri gerçekten takdir eder ve yorgun bir misafiri rahat ettirmek için elinden geleni yapar.",
      },
      {
        en: "Double-checking the final itemized folio at checkout ensures no stray minibar or parking charges slip onto your bill.",
        tr: "Çıkışta ayrıntılı faturayı son bir kez kontrol etmek, hesabına yanlışlıkla minibar ya da otopark ücreti sızmasını önler.",
      },
    ],
  },
  {
    id: "sc-parking-towing",
    categoryId: "transport-city",
    titleTr: "Park Cezası ve Çekilen Araç Sorunu",
    titleEn: "Parking Tickets & Towed-Car Headaches",
    shortLabelTr: "Park & Çekici",
    register: "narrative",
    keywords: [
      "parking", "ticket", "fine", "tow", "sign", "meter", "permit", "street",
      "cleaning", "curb", "hydrant", "garage", "dispute", "lot", "release",
      "receipt", "violation", "zone",
    ],
    openers: [
      {
        en: "Reading three stacked street-parking signs in an unfamiliar American downtown feels like decoding a legal puzzle, especially when street-sweeping hours change block by block.",
        tr: "Yabancı bir Amerikan şehir merkezinde üst üste dizilmiş üç sokak park tabelasını okumak, özellikle cadde temizlik saatleri bloktan bloka değişirken hukuki bir bulmaca çözmeye benzer.",
      },
      {
        en: "Walking back from lunch to find an empty curb where your car used to sit triggers an instant rush of adrenaline followed by a frantic search for the tow-zone sign.",
        tr: "Öğle yemeğinden dönüp arabanı bıraktığın kaldırımı bomboş bulmak, anlık bir adrenalin patlamasının ardından telaşla çekici tabelasını aramana yol açar.",
      },
    ],
    storyBeats: [
      {
        en: "At the municipal impound lot, getting the car released required both the registration paperwork and a steep fee, though the clerk walked me through how to contest an obscured sign online.",
        tr: "Belediye otoparkında aracı teslim alabilmek için hem ruhsat belgeleri hem de yüklü bir ücret gerekti; yine de görevli, önü kapalı bir tabelaya çevrimiçi nasıl itiraz edileceğini anlattı.",
      },
      {
        en: "Snapping a timestamped photo of the nearest parking sign before walking away has saved plenty of drivers from paying an unfair citation.",
        tr: "Aracın yanından ayrılmadan önce en yakın park tabelasının tarih saatli fotoğrafını çekmek, pek çok sürücüyü haksız bir ceza ödemekten kurtarmıştır.",
      },
    ],
    leadIns: [
      { enPrefix: "While deciphering the street-parking rules downtown, ", trPrefix: "Şehir merkezindeki sokak park kurallarını çözmeye çalışırken " },
      { enPrefix: "Dealing with the unexpected parking violation, ", trPrefix: "Beklenmedik park cezasıyla uğraşırken " },
    ],
    closings: [
      {
        en: "Paying twenty dollars for a covered garage suddenly looks like a bargain compared to losing half an afternoon at an impound lot.",
        tr: "Kapalı bir otoparka yirmi dolar ödemek, belediye çekici otoparkında yarım öğleden sonra kaybetmekle kıyaslanınca bir anda kelepir gibi görünür.",
      },
      {
        en: "Every city driver learns the hard way at least once never to gamble on a faded yellow curb.",
        tr: "Her şehir sürücüsü, solmuş sarı bir kaldırım taşı üzerinde kumar oynanmaması gerektiğini en az bir kez zor yoldan öğrenir.",
      },
    ],
  },
  {
    id: "sc-amtrak-train",
    categoryId: "transport-city",
    titleTr: "Amtrak Tren veya Şehirlerarası Otobüs Yolculuğu",
    titleEn: "Amtrak Train & Intercity Bus Travel",
    shortLabelTr: "Amtrak Tren",
    register: "narrative",
    keywords: [
      "train", "amtrak", "rail", "station", "conductor", "coach", "quiet car",
      "window", "outlet", "wifi", "corridor", "departure", "track", "seat",
      "luggage rack", "cafe car", "scenery", "schedule",
    ],
    openers: [
      {
        en: "Taking the Amtrak Northeast Regional between Boston and New York trades airport security lines for wide seats, reliable outlets, and coastal views outside the window.",
        tr: "Boston ile New York arasında Amtrak trenine binmek, havalimanı güvenlik kuyruklarını geniş koltuklar, çalışan prizler ve pencere dışındaki kıyı manzaralarıyla takas etmek demektir.",
      },
      {
        en: "If you actually want to read or finish a report onboard, heading straight for the quiet car—where phone calls and loud conversations are strictly off-limits—makes all the difference.",
        tr: "Trende gerçekten kitap okumak veya bir raporu bitirmek istiyorsan, telefon görüşmelerinin ve yüksek sesli sohbetin kesinlikle yasak olduğu sessiz vagona yönelmek büyük fark yaratır.",
      },
    ],
    storyBeats: [
      {
        en: "When the conductor scanned tickets and announced a brief freight-traffic pause ahead, passengers simply wandered toward the cafe car for coffee and pretzels.",
        tr: "Kondüktör biletleri tarayıp ileride yük treni nedeniyle kısa bir bekleme olacağını anons ettiğinde, yolcular sakince kahve ve kraker için kafe vagonuna yöneldi.",
      },
      {
        en: "Compared with fighting interstate traffic on a Friday evening, stepping straight off the platform into the heart of downtown feels almost civilized.",
        tr: "Cuma akşamı otoyol trafiğiyle boğuşmakla kıyaslandığında, perondan inip doğrudan şehir merkezinin kalbine adım atmak neredeyse medeniyetin zirvesi gibi gelir.",
      },
    ],
    leadIns: [
      { enPrefix: "Settling into a window seat in the quiet car, ", trPrefix: "Sessiz vagondaki cam kenarı koltuğa yerleşirken " },
      { enPrefix: "As the intercity train glided past coastal towns, ", trPrefix: "Şehirlerarası tren kıyı kasabalarının yanından süzülürken " },
    ],
    closings: [
      {
        en: "Arriving rested enough to walk straight to dinner is the quiet advantage that keeps regulars coming back to rail travel.",
        tr: "Doğrudan akşam yemeğine yürüyebilecek kadar dinlenmiş varmak, müdavimleri tren yolculuğuna geri getiren sessiz avantajdır.",
      },
      {
        en: "Even with spotty onboard Wi-Fi over the bridges, three uninterrupted hours of scenery and focus pass far quicker than expected.",
        tr: "Köprülerden geçerken trendeki Wi-Fi kesilse bile, üç saatlik kesintisiz manzara ve odaklanma beklenenden çok daha hızlı geçer.",
      },
    ],
  },

  // =========================================================================
  // 3. YEME-İÇME, KAFE VE SİPARİŞ (19–27)
  // =========================================================================
  {
    id: "sc-mcdonalds-drive-thru",
    categoryId: "food-dining",
    titleTr: "McDonald's Drive-Thru Siparişi",
    titleEn: "Ordering at a McDonald's Drive-Thru",
    shortLabelTr: "McDonald's Drive-Thru",
    register: "spoken",
    keywords: [
      "drive-thru", "order", "combo", "meal", "fries", "burger", "sauce",
      "drink", "soda", "iced tea", "ketchup", "napkin", "window", "receipt",
      "speaker", "pull forward", "upgrade", "missing", "fast food",
    ],
    openers: [
      {
        en: "Pulling up to a busy McDonald's drive-thru speaker during the Friday lunch rush means placing your combo order crisply while clearly specifying no pickles and unsweetened iced tea.",
        tr: "Cuma öğle yoğunluğunda kalabalık bir McDonald's araç servisi hoparlörüne yanaşmak, menü siparişini net biçimde verirken turşusuz ve şekersiz soğuk çay istediğini açıkça belirtmek demektir.",
      },
      {
        en: "Between static from the intercom and cars lining up behind you, repeating your sauce choices and asking for fresh fries takes a steady, unhurried voice.",
        tr: "Diyafondaki cızırtı ile arkanda uzayan araba kuyruğu arasında sos tercihlerini tekrarlamak ve taze patates istemek, sakin ve acele etmeyen bir ses tonu gerektirir.",
      },
    ],
    storyBeats: [
      {
        en: "At the second window, I took ten seconds to peek inside the paper bag before pulling away—just in time to catch that the ranch dipping sauces and extra napkins had been left out.",
        tr: "İkinci pencerede hareket etmeden önce kâğıt poşetin içine on saniye göz attım; tam da ranch sosların ve ekstra peçetelerin unutulduğunu yakalayacak vakitte.",
      },
      {
        en: "When the cashier asked me to pull forward to the waiting spot for a fresh batch of nuggets, they brought the bag straight to the car window two minutes later with an apology.",
        tr: "Kasiyer taze nugget çıkması için bekleme alanına çekmemi rica ettiğinde, iki dakika sonra özür dileyerek poşeti doğrudan arabanın camına kadar getirdiler.",
      },
    ],
    leadIns: [
      { enPrefix: "Pulling up to the drive-thru pickup window, ", trPrefix: "Araç servisi teslim penceresine yanaşırken " },
      { enPrefix: "While double-checking our fast-food order in the parking lot, ", trPrefix: "Otoparkta fast-food siparişimizi son kez kontrol ederken " },
    ],
    closings: [
      {
        en: "Every seasoned American driver learns early that checking the bag before leaving the drive-thru lane saves a frustrating U-turn later.",
        tr: "Her deneyimli sürücü, araç servisi şeridinden çıkmadan poşeti kontrol etmenin sonradan sinir bozucu bir U dönüşünü önlediğini erkenden öğrenir.",
      },
      {
        en: "Once the warm fries are passed to the passenger seat, a ten-minute detour feels completely worth it on a long highway drive.",
        tr: "Sıcak patatesler yolcu koltuğuna uzatıldığında, uzun bir otoyol sürüşünde verilen on dakikalık mola kesinlikle buna değmiş gibi hissettirir.",
      },
    ],
  },
  {
    id: "sc-starbucks-custom",
    categoryId: "food-dining",
    titleTr: "Starbucks'ta Özelleştirilmiş Kahve Siparişi",
    titleEn: "Customizing a Coffee Order at Starbucks",
    shortLabelTr: "Starbucks Siparişi",
    register: "spoken",
    keywords: [
      "starbucks", "latte", "espresso", "iced", "oat milk", "almond", "syrup",
      "pump", "grande", "venti", "barista", "foam", "decaf", "shot", "cup",
      "mobile order", "pastry", "warmed", "sweet",
    ],
    openers: [
      {
        en: "Ordering a customized iced latte at Starbucks has its own compact grammar: size first, then espresso adjustments, milk swap, and how light you want the ice and syrup.",
        tr: "Starbucks'ta özelleştirilmiş buzlu latte sipariş etmenin kendine has yoğun bir düzeni vardır: önce boyut, sonra espresso ayarı, süt değişikliği, ardından buz ve şurup miktarı.",
      },
      {
        en: "Because standard flavored drinks can turn overly sweet, I asked the barista for a grande iced oat-milk latte with half the usual vanilla syrup and an extra shot.",
        tr: "Standart aromalı içecekler fazla şekerli olabildiği için baristadan normal vanilya şurubunun yarısıyla ve ekstra shot eklenmiş büyük boy yulaf sütlü buzlu latte rica ettim.",
      },
    ],
    storyBeats: [
      {
        en: "Rather than spelling out an unfamiliar name over the hiss of the steam wand, giving a short easy-to-hear nickname keeps the pickup counter moving cleanly.",
        tr: "Buhar çubuğunun tıslaması arasında yabancı bir ismi harf harf kodlamak yerine, kolay duyulan kısa bir ad söylemek teslim tezgâhının akışını temiz tutar.",
      },
      {
        en: "On mornings when the mobile-order shelf is packed two rows deep, glancing at the printed sticker on the cup prevents accidentally walking off with someone else's decaf.",
        tr: "Mobil sipariş rafının iki sıra dolduğu sabahlarda, bardağın üzerindeki basılı etikete göz atmak yanlışlıkla başkasının kafeinsiz kahvesini alıp gitmeyi önler.",
      },
    ],
    leadIns: [
      { enPrefix: "While customizing my drink order with the barista, ", trPrefix: "Baristayla içecek siparişimi özelleştirirken " },
      { enPrefix: "Waiting by the espresso pickup counter, ", trPrefix: "Espresso teslim tezgâhının yanında beklerken " },
    ],
    closings: [
      {
        en: "Once you nail your exact go-to order, walking into any cafe across the country feels effortless.",
        tr: "Kendi standart siparişini tam oturttuğunda, ülkenin neresinde olursa olsun herhangi bir kafeye girmek zahmetsiz hâle gelir.",
      },
      {
        en: "Getting the balance of roast and sweetness just right turns a routine morning errand into a small daily ritual.",
        tr: "Kavrum ve tatlılık dengesini tam tutturmak, sıradan bir sabah işini küçük bir günlük ritüele dönüştürür.",
      },
    ],
  },
  {
    id: "sc-ny-pizza-counter",
    categoryId: "food-dining",
    titleTr: "New York Pizzacısında Hızlı Sipariş",
    titleEn: "Ordering Slices at a New York Pizza Counter",
    shortLabelTr: "NY Pizzacısı",
    register: "spoken",
    keywords: [
      "pizza", "slice", "crust", "oven", "crispy", "cheese", "pepperoni",
      "garlic", "oregano", "cash", "counter", "fold", "plate", "box", "reheat",
      "neighborhood", "late-night", "quick", "topping",
    ],
    openers: [
      {
        en: "Stepping into a classic New York slice shop means knowing what you want before reaching the glass display, because the guy behind the counter moves at the speed of the lunch crowd.",
        tr: "Klasik bir New York dilim pizzacısına girmek, cam vitrine ulaşmadan ne istediğini bilmek demektir; çünkü tezgâhın arkasındaki usta öğle kalabalığının hızıyla çalışır.",
      },
      {
        en: "A proper plain cheese slice gets slid straight back onto the hot brick deck for ninety seconds until the underside snaps crisply when you fold it lengthwise.",
        tr: "Usulüne uygun sade peynirli bir dilim, boylamasına katladığında altı çıtır çıtır kırılana kadar doksan saniyeliğine tekrar kızgın taş fırına sürülür.",
      },
    ],
    storyBeats: [
      {
        en: "Before grabbing the paper plate, regulars reach instinctively for crushed red pepper, dried oregano, and garlic powder without blocking the line.",
        tr: "Müdavimler kâğıt tabağı almadan önce sırayı tıkamadan içgüdüsel olarak pul biber, kuru kekik ve sarımsak tozuna uzanır.",
      },
      {
        en: "Noticing the 'cash only' sign taped beside the register early saves you an awkward sprint to the corner ATM while your slices cool down.",
        tr: "Kasanın yanına bantlanmış 'yalnızca nakit' yazısını erkenden fark etmek, dilimlerin soğurken köşedeki ATM'ye telaşla koşmanı önler.",
      },
    ],
    leadIns: [
      { enPrefix: "Standing at the busy corner pizza counter, ", trPrefix: "Kalabalık köşe pizzacısının tezgâhında beklerken " },
      { enPrefix: "While waiting for our slices to crisp up in the oven, ", trPrefix: "Dilimlerimizin fırında çıtırlaşmasını beklerken " },
    ],
    closings: [
      {
        en: "For under ten dollars, two hot slices eaten standing at a narrow window ledge still beat half the sit-down lunches in Manhattan.",
        tr: "On doların altında bir fiyata, dar pencere kenarında ayakta yenen iki sıcak dilim, Manhattan'daki oturmalı öğle yemeklerinin yarısını hâlâ geride bırakır.",
      },
      {
        en: "Nothing captures the unpretentious energy of the city quite like a bustling slice shop at eleven o'clock at night.",
        tr: "Gece saat on birde harıl harıl çalışan bir dilim pizzacısı kadar şehrin gösterişsiz enerjisini yansıtan çok az şey vardır.",
      },
    ],
  },
  {
    id: "sc-build-your-own-bowl",
    categoryId: "food-dining",
    titleTr: "Chipotle / Subway'de Kendi Öğününü Oluşturma",
    titleEn: "Building a Custom Bowl or Sub",
    shortLabelTr: "Chipotle / Subway",
    register: "spoken",
    keywords: [
      "bowl", "burrito", "sub", "sandwich", "rice", "beans", "chicken",
      "salsa", "guacamole", "spicy", "mild", "extra", "toasted", "dressing",
      "lettuce", "line", "portion", "customize", "fresh",
    ],
    openers: [
      {
        en: "Moving down a build-your-own assembly line at Chipotle or Subway feels fast at first, since each staff member fires off quick choices from base and protein down to toppings.",
        tr: "Chipotle veya Subway'de kendi öğününü oluşturma bandında ilerlemek başta hızlı gelir; çünkü her çalışan taban ve proteinden soslara kadar seri seçimler sorar.",
      },
      {
        en: "Asking for half brown rice, black beans, grilled chicken, and medium salsa on the side keeps the bowl balanced without turning it soggy before you get back to your desk.",
        tr: "Yarım esmer pirinç, siyah fasulye, ızgara tavuk ve orta acı sosu ayrı kapta istemek, masana dönene kadar kâseyi hamurlaştırmadan dengeli tutar.",
      },
    ],
    storyBeats: [
      {
        en: "The line worker always pauses to remind you that guacamole or double meat carries an extra charge, giving you a clear chance to confirm before the lid goes on.",
        tr: "Tezgâhtaki çalışan guakamole veya çift etin ek ücrete tabi olduğunu her zaman hatırlatarak kapak kapanmadan önce net onay vermeni sağlar.",
      },
      {
        en: "Once you know the exact vocabulary for toasted bread, light dressing, and mild versus hot peppers, you never end up nodding nervously at ingredients you dislike.",
        tr: "Kızarmış ekmek, az sos ve hafif ya da acı biber için doğru ifadeleri bildiğinde, sevmediğin malzemelere çekinerek baş sallamak zorunda kalmazsın.",
      },
    ],
    leadIns: [
      { enPrefix: "Moving down the lunch assembly line, ", trPrefix: "Öğle yemeği hazırlama bandında ilerlerken " },
      { enPrefix: "While choosing toppings and sauces for my bowl, ", trPrefix: "Kâsem için malzemeleri ve sosları seçerken " },
    ],
    closings: [
      {
        en: "Being able to customize every layer in under a minute is why fast-casual spots dominate the American weekday lunch break.",
        tr: "Her katmanı bir dakikadan kısa sürede özelleştirebilmek, fast-casual mekânların Amerika'da hafta içi öğle aralarına hükmetmesinin sebebidir.",
      },
      {
        en: "Grabbing a couple of lime wedges and a fork on your way out completes one of the most dependable meals on a busy workday.",
        tr: "Çıkarken birkaç dilim misket limonu ve çatal almak, yoğun bir iş gününün en güvenilir öğünlerinden birini tamamlar.",
      },
    ],
  },
  {
    id: "sc-american-diner-tipping",
    categoryId: "food-dining",
    titleTr: "Amerikan Diner'ı ve Bahşiş Kültürü",
    titleEn: "American Diner Breakfast & Tipping Culture",
    shortLabelTr: "Diner & Bahşiş",
    register: "spoken",
    keywords: [
      "diner", "booth", "server", "waitress", "breakfast", "eggs", "over easy",
      "scrambled", "pancakes", "hash browns", "refill", "check", "split",
      "tip", "gratuity", "tax", "subtotal", "cash",
    ],
    openers: [
      {
        en: "Sliding into a vinyl booth at a classic American diner means deciding not just what breakfast platter you want, but exactly how you like your eggs, toast, and hash browns cooked.",
        tr: "Klasik bir Amerikan lokantasında deri sedire yerleşmek, yalnızca hangi kahvaltı tabağını istediğini değil; yumurtanın, kızarmış ekmeğin ve patatesin tam nasıl pişeceğini de seçmek demektir.",
      },
      {
        en: "Before your coffee mug even drops below half full, the server glides by with a fresh pot for a complimentary refill and checks whether everything came out right.",
        tr: "Kahve kupan daha yarıya bile inmeden garson ücretsiz tazeleme için taze demlikle yanından süzülür ve her şeyin yolunda olup olmadığını sorar.",
      },
    ],
    storyBeats: [
      {
        en: "When the check arrives, newcomers are often surprised that sales tax is added at the end and that an eighteen-to-twenty-percent tip is standard for attentive table service.",
        tr: "Hesap geldiğinde, yeni gelenler çoğu zaman satış vergisinin sonda eklendiğini ve ilgili masa servisi için yüzde on sekiz ila yirmi bahşişin standart olduğunu görünce şaşırır.",
      },
      {
        en: "Asking politely if the server can split the check by seat—or simply having one friend pay and reimbursing them on Venmo—keeps the end of the meal smooth.",
        tr: "Garsondan hesabı kişiye göre bölüp bölemeyeceğini kibarca sormak ya da bir arkadaşın ödeyip diğerlerinin Venmo ile göndermesi, yemeğin sonunu pürüzsüz tutar.",
      },
    ],
    leadIns: [
      { enPrefix: "Over bottomless coffee in the corner diner booth, ", trPrefix: "Köşe lokanta sedirinde sınırsız kahve eşliğinde " },
      { enPrefix: "When the check and tip line arrived at the table, ", trPrefix: "Masaya hesap ve bahşiş satırı geldiğinde " },
    ],
    closings: [
      {
        en: "Understanding how servers rely on tips makes tipping feel less like a hidden fee and more like a straightforward part of dining out in the US.",
        tr: "Garsonların gelirinin bahşişe dayandığını anlamak, bahşiş bırakmayı gizli bir ek ücret değil, ABD'de dışarıda yemenin doğal bir parçası olarak görmeyi sağlar.",
      },
      {
        en: "Nothing beats a unhurried Sunday morning diner breakfast when you have nowhere urgent to be until noon.",
        tr: "Öğlene kadar acil hiçbir işin yokken yapılan telaşsız bir Pazar sabahı lokanta kahvaltısının yerini hiçbir şey tutmaz.",
      },
    ],
  },
  {
    id: "sc-food-allergy-restaurant",
    categoryId: "food-dining",
    titleTr: "Restoranda Gıda Alerjisi ve Özel İstek",
    titleEn: "Communicating Food Allergies at a Restaurant",
    shortLabelTr: "Gıda Alerjisi",
    register: "spoken",
    keywords: [
      "allergy", "allergic", "peanut", "tree nut", "gluten", "dairy", "shellfish",
      "cross-contamination", "ingredient", "kitchen", "chef", "substitute",
      "oil", "sauce", "safe", "menu", "server", "dietary",
    ],
    openers: [
      {
        en: "Dining out with a serious peanut or shellfish allergy requires being direct right from the start, distinguishing a true medical allergy from a casual dietary preference.",
        tr: "Ciddi bir yer fıstığı veya kabuklu deniz ürünü alerjisiyle dışarıda yemek yemek, gerçek tıbbi alerjiyi sıradan bir beslenme tercihinden ayırarak baştan açık konuşmayı gerektirir.",
      },
      {
        en: "I asked the server to double-check with the kitchen whether the stir-fry used sesame oil or shared a fryer with breaded items before placing the order.",
        tr: "Siparişi vermeden önce garsondan sotelenmiş yemekte susam yağı kullanılıp kullanılmadığını ve paneli ürünlerle aynı fritözün paylaşılıp paylaşılmadığını mutfağa teyit etmesini rica ettim.",
      },
    ],
    storyBeats: [
      {
        en: "A conscientious chef came out briefly to confirm the ingredients and offered a clean-pan modification that kept all the original flavor without the risk.",
        tr: "Özenli bir şef malzemeleri teyit etmek için kısa süreliğine masaya geldi ve riski ortadan kaldırıp özgün lezzeti koruyan temiz tava uyarlaması önerdi.",
      },
      {
        en: "Being clear about hidden triggers—such as stock bases, dressings, and marinades—helps the staff look out for you accurately.",
        tr: "Et suları, soslar ve marinasyonlar gibi gizli tetikleyiciler konusunda net olmak, çalışanların seni doğru biçimde korumasına yardımcı olur.",
      },
    ],
    leadIns: [
      { enPrefix: "While clarifying my dietary restrictions with the server, ", trPrefix: "Garsona beslenme kısıtlarımı netleştirirken " },
      { enPrefix: "After the kitchen confirmed a safe ingredient swap, ", trPrefix: "Mutfak güvenli bir malzeme değişimini onayladıktan sonra " },
    ],
    closings: [
      {
        en: "Good restaurants treat allergy communication as routine hospitality rather than an inconvenience, which lets you actually relax and enjoy your meal.",
        tr: "İyi restoranlar alerji iletişimini bir yük değil sıradan bir misafirperverlik olarak görür; bu da gerçekten rahatlayıp yemeğinin tadını çıkarmanı sağlar.",
      },
      {
        en: "Speaking up clearly before the first bite is always better than hoping a garnish was left off by chance.",
        tr: "İlk lokmadan önce açıkça konuşmak, bir sosun şans eseri konmamış olmasını ummaktan her zaman daha iyidir.",
      },
    ],
  },
  {
    id: "sc-wrong-order-polite",
    categoryId: "food-dining",
    titleTr: "Yanlış veya Soğuk Gelen Yemeği Kibar Bildirme",
    titleEn: "Politely Addressing a Wrong or Cold Dish",
    shortLabelTr: "Sipariş Hatası",
    register: "spoken",
    keywords: [
      "order", "mistake", "cold", "undercooked", "wrong", "dish", "plate",
      "apologize", "polite", "kitchen", "replace", "comp", "manager", "server",
      "calm", "resolve", "bill", "dining",
    ],
    openers: [
      {
        en: "Sending back a dish that arrived lukewarm or completely different from what you ordered does not have to feel confrontational if you speak calmly and treat it as an honest mix-up.",
        tr: "Ilık ya da sipariş ettiğinden bambaşka gelen bir tabağı geri göndermek, sakin konuşup bunu masum bir karışıklık olarak ele aldığında gerilimli olmak zorunda değildir.",
      },
      {
        en: "Rather than picking awkwardly at a steak cooked well-done instead of medium-rare, I caught our server's eye and asked nicely if the kitchen could remake it.",
        tr: "Orta-az yerine çok pişmiş gelen bir bifteği isteksizce didiklemek yerine garsonumuzla göz göze geldim ve mutfağın yeniden hazırlayıp hazırlayamayacağını kibarca sordum.",
      },
    ],
    storyBeats: [
      {
        en: "She apologized right away, rushed a fresh plate out in six minutes, and checked back to make sure the timing worked with the rest of our table.",
        tr: "Hemen özür diledi, altı dakika içinde taze bir tabak çıkardı ve zamanlamanın masadaki diğerleriyle uyup uymadığını tekrar kontrol etti.",
      },
      {
        en: "Keeping your tone appreciative reminds everyone that busy Friday kitchens make occasional mistakes without anyone acting in bad faith.",
        tr: "Takdir edici bir ses tonu korumak, yoğun Cuma mutfaklarında kimse kötü niyetli olmadan da zaman zaman hata yapılabileceğini herkese hatırlatır.",
      },
    ],
    leadIns: [
      { enPrefix: "After politely flagging the mix-up with our server, ", trPrefix: "Karışıklığı garsonumuza kibarca bildirdikten sonra " },
      { enPrefix: "While waiting for the kitchen to bring out a fresh plate, ", trPrefix: "Mutfağın taze bir tabak çıkarmasını beklerken " },
    ],
    closings: [
      {
        en: "To our surprise, the manager even took dessert off the bill, proving how far basic courtesy goes when something goes sideways.",
        tr: "Şaşırtıcı biçimde müdür tatlıyı hesaptan bile düşerek, işler ters gittiğinde temel nezaketin ne kadar etkili olduğunu kanıtladı.",
      },
      {
        en: "Speaking up respectfully protects both your evening and the dignity of the people working hard on the floor.",
        tr: "Saygılı biçimde hakkını aramak hem kendi akşamını hem de salonda emek veren insanların saygınlığını korur.",
      },
    ],
  },
  {
    id: "sc-food-delivery-issue",
    categoryId: "food-dining",
    titleTr: "Yemek Teslimatı (DoorDash / Uber Eats) Sorunu",
    titleEn: "Handling a Food Delivery Mix-Up",
    shortLabelTr: "Yemek Teslimatı",
    register: "spoken",
    keywords: [
      "delivery", "driver", "doordash", "buzzer", "intercom", "porch", "lobby",
      "sealed", "bag", "missing", "item", "refund", "credit", "support",
      "chat", "photo", "instructions", "eta",
    ],
    openers: [
      {
        en: "Leaving crystal-clear drop-off instructions—including the building buzzer code and which entrance faces the main avenue—prevents half of all food-delivery headaches.",
        tr: "Apartman zil kodunu ve hangi girişin ana caddeye baktığını içeren net bırakma talimatları yazmak, yemek teslimatı sorunlarının yarısını baştan önler.",
      },
      {
        en: "When the sealed delivery bag arrived on the porch missing the side salad and drink we had paid for, I snapped a quick photo of the receipt and opened the in-app support chat.",
        tr: "Mühürlü teslimat poşeti kapıya parasını ödediğimiz yan salata ve içecek olmadan gelince, fişin hızlı bir fotoğrafını çekip uygulama içi destek sohbetini açtım.",
      },
    ],
    storyBeats: [
      {
        en: "Because the restaurant stapled the bag shut before handoff, I made sure not to blame the courier in the rating while requesting a partial refund for the missing items.",
        tr: "Poşeti teslimden önce restoran zımbaladığı için, eksik ürünlerin kısmi iadesini isterken değerlendirmede kuryeyi suçlamamaya özen gösterdim.",
      },
      {
        en: "Messaging the driver early when GPS pins the wrong alley saves them ten minutes of circling in the rain and keeps your dinner from arriving cold.",
        tr: "GPS yanlış ara sokağı gösterdiğinde sürücüye erkenden mesaj atmak, onu yağmurda on dakika dönüp durmaktan, yemeğini de soğumaktan kurtarır.",
      },
    ],
    leadIns: [
      { enPrefix: "While coordinating drop-off with the delivery driver, ", trPrefix: "Teslimat sürücüsüyle bırakma noktasını koordine ederken " },
      { enPrefix: "Sorting out the missing items through delivery support, ", trPrefix: "Teslimat desteği üzerinden eksik ürünleri çözerken " },
    ],
    closings: [
      {
        en: "Within two minutes the app issued an instant credit back to my card, sparing me a tedious phone call on a tired weeknight.",
        tr: "İki dakika içinde uygulama kartıma anında iade tanımlayarak yorgun bir hafta içi akşamında beni uzun bir telefon görüşmesinden kurtardı.",
      },
      {
        en: "Saving a clean template of your apartment directions in the app means every future order finds your door on the first try.",
        tr: "Uygulamada apartman tarifinin net bir şablonunu kaydetmek, sonraki her siparişin kapını ilk denemede bulmasını sağlar.",
      },
    ],
  },
  {
    id: "sc-farmers-market-bakery",
    categoryId: "food-dining",
    titleTr: "Yerel Pazar (Farmers Market) ve Kahvaltı Fırını",
    titleEn: "Saturday Farmers Market & Neighborhood Bakery",
    shortLabelTr: "Yerel Pazar & Fırın",
    register: "narrative",
    keywords: [
      "farmers market", "produce", "organic", "seasonal", "peach", "tomato",
      "honey", "bakery", "sourdough", "croissant", "vendor", "sample", "fresh",
      "harvest", "local", "tote bag", "saturday", "artisan",
    ],
    openers: [
      {
        en: "Wandering through a Saturday morning farmers market with a canvas tote bag turns grocery shopping into an unhurried ritual of tasting heirloom tomatoes and chatting with local growers.",
        tr: "Cumartesi sabahı bez çantayla yerel üretici pazarında dolaşmak, market alışverişini ata tohumu domates tadıp yerel çiftçilerle sohbet edilen telaşsız bir ritüele dönüştürür.",
      },
      {
        en: "The line outside the corner bakery always stretches past the flower stall by nine o'clock, because everyone wants a still-warm sourdough loaf before the first batch sells out.",
        tr: "Köşedeki fırının önündeki sıra saat dokuzda her zaman çiçek tezgâhını geçer; çünkü herkes ilk parti tükenmeden hâlâ sıcak ekşi mayalı ekmek kapmak ister.",
      },
    ],
    storyBeats: [
      {
        en: "An orchard grower handed us slices of late-summer peaches and explained how a cool June delayed the harvest while making the fruit unusually sweet.",
        tr: "Bir meyve bahçesi üreticisi bize geç yaz şeftalisinden dilimler uzattı ve serin geçen Haziran'ın hasadı geciktirirken meyveyi alışılmadık biçimde tatlandırdığını anlattı.",
      },
      {
        en: "Asking vendors what just came off the truck that morning almost always leads you to better ingredients than sticking rigidly to a supermarket list.",
        tr: "Tezgâhtarlara o sabah kamyondan yeni inen ürünleri sormak, katı bir süpermarket listesine bağlı kalmaktan neredeyse her zaman daha iyi malzemelere götürür.",
      },
    ],
    leadIns: [
      { enPrefix: "Strolling between stalls at the Saturday farmers market, ", trPrefix: "Cumartesi üretici pazarında tezgâhlar arasında dolaşırken " },
      { enPrefix: "While picking up warm sourdough at the neighborhood bakery, ", trPrefix: "Mahalle fırınından sıcak ekşi mayalı ekmek alırken " },
    ],
    closings: [
      {
        en: "Heading home with fresh basil, crusty bread, and local honey makes cooking dinner feel like a reward instead of a chore.",
        tr: "Eve taze fesleğen, çıtır kabuklu ekmek ve yerel balla dönmek, akşam yemeği yapmayı bir angarya değil ödül gibi hissettirir.",
      },
      {
        en: "Even a modest budget stretches nicely at the market once you learn to shop strictly around what is peaking in season.",
        tr: "Tam mevsiminde olan ürünlere göre alışveriş yapmayı öğrendiğinde, mütevazı bir bütçe bile pazarda şaşırtıcı derecede bereketlenir.",
      },
    ],
  },
];
