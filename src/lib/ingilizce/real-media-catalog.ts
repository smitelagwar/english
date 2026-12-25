import type { RealMediaClipMeta } from "./real-media-types";

/**
 * Doğrulanmış milisaniyelik segment sınırlarına sahip 59 tam sahnelik Gerçek Medya kataloğu.
 * Tam cümle/kelime altyazıları /public/data/real-media/clips/<id>.json dosyalarından
 * isteğe bağlı (lazy) yüklenir; böylece başlangıç JavaScript paketi hafif kalır.
 */
export const REAL_MEDIA_CATALOG: readonly RealMediaClipMeta[] = [
  {
    "id": "rm-mov-01",
    "youtubeId": "SIYkhb2NjfE",
    "category": "movie",
    "level": "B2",
    "titleTr": "Bazı İnsanlar Dünyanın Yanışını İzlemek İster · The Dark Knight",
    "titleEn": "The Dark Knight — Some Men Just Want to Watch the World Burn",
    "sourceName": "The Dark Knight",
    "year": "2008",
    "accentLabel": "ABD Sinema",
    "summaryTr": "Alfred, Bruce Wayne'e Joker'in para ya da mantıkla açıklanamayan kaotik doğasını Burma'daki eşkıya hikâyesiyle anlatıyor.",
    "clipStartSec": 0.46,
    "clipEndSec": 81.56,
    "segmentCount": 21,
    "wordCount": 212,
    "keyExpressions": [
      {
        "en": "watch the world burn",
        "tr": "dünyanın yanışını izlemek"
      },
      {
        "en": "crossed the line",
        "tr": "çizgiyi aşmak"
      },
      {
        "en": "go down without a fight",
        "tr": "savaşmadan pes etmek"
      },
      {
        "en": "figure out",
        "tr": "çözmek, anlamak"
      }
    ],
    "searchPreview": "Targeting me won't get their money back. I knew the mob wouldn't go down without a fight, but this is different. They've crossed the line. You crossed the line first, sir. You squeezed them, you hammered them to the point of desperation. And in that desperation, they turned to a man they didn't fully understand.",
    "timingPrecision": "segment"
  },
  {
    "id": "rm-mov-02",
    "youtubeId": "X1ITMj2XaF0",
    "category": "movie",
    "level": "B2",
    "titleTr": "Batman ve Joker Son Yüzleşme · The Dark Knight",
    "titleEn": "The Dark Knight — Batman vs. Joker Final Confrontation",
    "sourceName": "The Dark Knight",
    "year": "2008",
    "accentLabel": "ABD Sinema",
    "summaryTr": "Batman ve Joker, Gotham gökdeleninin tepesinde kaos, ahlak ve kırılmaz irade üzerine unutulmaz son yüzleşmeye giriyor.",
    "clipStartSec": 0.62,
    "clipEndSec": 142.68,
    "segmentCount": 28,
    "wordCount": 228,
    "keyExpressions": [
      {
        "en": "unstoppable force",
        "tr": "durdurulamaz güç"
      },
      {
        "en": "immovable object",
        "tr": "yerinden oynamaz engel"
      },
      {
        "en": "ace in the hole",
        "tr": "gizli koz"
      },
      {
        "en": "rely on",
        "tr": "güvenmek, bel bağlamak"
      }
    ],
    "searchPreview": "I can't rely on anyone these days. You gotta do everything yourself, don't we? That's okay. I came prepared. It's a funny world we live in. Speaking of which, you know how I got these scars? No. No, but I know how you got these. Just couldn't let me go, could you?",
    "timingPrecision": "segment"
  },
  {
    "id": "rm-mov-03",
    "youtubeId": "0b-H8oQUs1A",
    "category": "movie",
    "level": "B2",
    "titleTr": "Paris Kafesinde Rüya Eğitimi · Inception",
    "titleEn": "Inception — Dream Training Scene",
    "sourceName": "Inception",
    "year": "2010",
    "accentLabel": "ABD Sinema",
    "summaryTr": "Cobb, Ariadne'ye paylaşılan rüyalarda bilinçaltının nasıl tepki verdiğini ve Paris sokaklarının nasıl katlandığını gösteriyor.",
    "clipStartSec": 2,
    "clipEndSec": 155.23,
    "segmentCount": 11,
    "wordCount": 82,
    "keyExpressions": [
      {
        "en": "converge on",
        "tr": "üzerine toplanmak, saldırmak"
      },
      {
        "en": "white blood cells",
        "tr": "akyuvarlar, beyaz kan hücreleri"
      },
      {
        "en": "take it easy",
        "tr": "sakin olmak, ağırdan almak"
      },
      {
        "en": "my subconscious",
        "tr": "bilinçaltım"
      }
    ],
    "searchPreview": "Because my subconscious feels that someone else is creating this world. The more you change things, the quicker the projections start to converge on you. Converge? They sense the foreign nature of the dreamer. They attack like white blood cells fighting an infection. You think they're gonna attack us? No. Just you.",
    "timingPrecision": "segment"
  },
  {
    "id": "rm-mov-04",
    "youtubeId": "i9zjvUywVG8",
    "category": "movie",
    "level": "B2",
    "titleTr": "Rüya Çöküyor · Inception",
    "titleEn": "Inception — The Dream Collapses",
    "sourceName": "Inception",
    "year": "2010",
    "accentLabel": "ABD Sinema",
    "summaryTr": "Açılış görevindeki rüya mimarisi hızla çökerken Cobb, Arthur ve Nash, Saito'yu uyandırmak için zamanla yarışıyor.",
    "clipStartSec": 2.1,
    "clipEndSec": 155.6,
    "segmentCount": 10,
    "wordCount": 44,
    "keyExpressions": [
      {
        "en": "the dream's collapsing",
        "tr": "rüya çöküyor"
      },
      {
        "en": "a little bit longer",
        "tr": "biraz daha uzun süre"
      },
      {
        "en": "we're almost there",
        "tr": "neredeyse bitirmek üzereyiz"
      },
      {
        "en": "give him the kick",
        "tr": "ona uyanma sarsıntısını ver"
      }
    ],
    "searchPreview": "What are you doing? It's too soon! I know, but the dream's collapsing. Try to keep Saito under a little bit longer. We're almost there. It's not gonna work. Wake him up! He won't wake! Give him the kick! What? Dunk him! He's out!",
    "timingPrecision": "segment"
  },
  {
    "id": "rm-mov-05",
    "youtubeId": "jUuGWp2IMFo",
    "category": "movie",
    "level": "B2",
    "titleTr": "Mann Gezegeninde Cooper'ı Kurtarmak · Interstellar",
    "titleEn": "Interstellar — Saving Cooper Scene",
    "sourceName": "Interstellar",
    "year": "2014",
    "accentLabel": "ABD Sinema",
    "summaryTr": "Dr. Mann'in ihaneti sonrası kaskı çatlayan Cooper hayatta kalmaya çalışırken Brand ve CASE onu kurtarmak için zamana karşı yarışıyor.",
    "clipStartSec": 0.5,
    "clipEndSec": 124.12,
    "segmentCount": 17,
    "wordCount": 73,
    "keyExpressions": [
      {
        "en": "on my way",
        "tr": "yoldayım, geliyorum"
      },
      {
        "en": "hang in there",
        "tr": "dayan, sık dişini"
      },
      {
        "en": "as little as possible",
        "tr": "mümkün olduğunca az"
      },
      {
        "en": "security lockout",
        "tr": "güvenlik kilidi"
      }
    ],
    "searchPreview": "Cooper! CASE! Cooper! Cooper, we're coming! Let's go, go, go! I'm on my way! Hang in there. Don't talk. Try to breathe as little as possible. We're almost there. There's a security lockout, sir. It requires a person to access that function. We're coming! We gotta go faster, we gotta go faster! Faster, faster, faster!",
    "timingPrecision": "segment"
  },
  {
    "id": "rm-mov-06",
    "youtubeId": "TF2nIlCs9Qg",
    "category": "movie",
    "level": "B2",
    "titleTr": "Miller Gezegeninde Dev Dalga · Interstellar",
    "titleEn": "Interstellar — The Giant Wave Scene",
    "sourceName": "Interstellar",
    "year": "2014",
    "accentLabel": "ABD Sinema",
    "summaryTr": "Cooper ve Brand, dağ sandıkları şeyin aslında devasa bir gelgit dalgası olduğunu fark edince uzay mekiğini kurtarmak için saniyelerle yarışıyor.",
    "clipStartSec": 0.5,
    "clipEndSec": 145.19,
    "segmentCount": 25,
    "wordCount": 121,
    "keyExpressions": [
      {
        "en": "those aren't mountains",
        "tr": "onlar dağ değil"
      },
      {
        "en": "moving away from",
        "tr": "uzaklaşmak"
      },
      {
        "en": "in the middle of",
        "tr": "tam ortasında"
      },
      {
        "en": "hold on",
        "tr": "sıkı tutunmak, dayanmak"
      }
    ],
    "searchPreview": "Those aren't mountains... they're waves. That one's moving away from us. We need the recorder. Brand, Doyle, back to the Ranger now! We're not leaving without her data! Get back here now! We do not have time. The second wave is coming! We're in the middle of the swell! I got it! Get your ass back to the Ranger now!",
    "timingPrecision": "segment"
  },
  {
    "id": "rm-mov-07",
    "youtubeId": "h6XlRn8-CsY",
    "category": "movie",
    "level": "B2",
    "titleTr": "Pişmanlık Yok ve Bir Kızla Görüşmeliyim · Good Will Hunting",
    "titleEn": "Good Will Hunting — No Regrets Scene",
    "sourceName": "Good Will Hunting",
    "year": "1997",
    "accentLabel": "ABD Sinema",
    "summaryTr": "Sean ile Will, aşkın fedakârlığı ve hayatın pişmanlıkları üzerine dertleşiyor; Will kendi yolunu seçmek için unutulmaz bir karar veriyor.",
    "clipStartSec": 0.96,
    "clipEndSec": 128.74,
    "segmentCount": 59,
    "wordCount": 466,
    "keyExpressions": [
      {
        "en": "the one for you",
        "tr": "senin için doğru kişi"
      },
      {
        "en": "slept out",
        "tr": "dışarıda gecelemek"
      },
      {
        "en": "steps up to the plate",
        "tr": "vuruş noktasına çıkmak; sorumluluk almak"
      },
      {
        "en": "on their feet",
        "tr": "ayakta, coşkuyla"
      }
    ],
    "searchPreview": "So when did you know that she was the one for you? October 21st, 1975. Jesus Christ, you know the fucking day? Oh yeah. Because it was Game 6 of the World Series. Biggest game in Red Sox history? Yeah, sure. My friends and I slept out on a sidewalk all night to get tickets. You got tickets? Yeah. Day of the game.",
    "timingPrecision": "segment"
  },
  {
    "id": "rm-mov-08",
    "youtubeId": "r1g-zDnHF8E",
    "category": "movie",
    "level": "B2",
    "titleTr": "Harvard Barında Bilgi Düellosu · Good Will Hunting",
    "titleEn": "Good Will Hunting — My Boy's Wicked Smart (Harvard Bar)",
    "sourceName": "Good Will Hunting",
    "year": "1997",
    "accentLabel": "ABD Sinema",
    "summaryTr": "Will Hunting, Harvard barında arkadaşı Chuckie'yi küçümseyen yüksek lisans öğrencisini tarih bilgisi ve keskin zekâsıyla alt ediyor.",
    "clipStartSec": 0.4,
    "clipEndSec": 129.32,
    "segmentCount": 39,
    "wordCount": 378,
    "keyExpressions": [
      {
        "en": "wicked smart",
        "tr": "acayip zeki (Boston argosu)"
      },
      {
        "en": "give me some insight",
        "tr": "bana biraz fikir / içgörü vermek"
      },
      {
        "en": "market economy",
        "tr": "piyasa ekonomisi"
      },
      {
        "en": "regurgitating",
        "tr": "ezberden aynen tekrarlamak"
      }
    ],
    "searchPreview": "I was just hoping you might give me some insight into the evolution of the market economy in the southern colonies. My contention is that prior to the revolutionary war, the economic modalities, especially in the southern colonies, could most aptly be characterized as agrarian and pre-capitalist.",
    "timingPrecision": "segment"
  },
  {
    "id": "rm-mov-09",
    "youtubeId": "VlSkPA60ujQ",
    "category": "movie",
    "level": "C1",
    "titleTr": "Harvard Barında Ayrılık Diyaloğu · The Social Network",
    "titleEn": "The Social Network — Opening Bar Scene",
    "sourceName": "The Social Network",
    "year": "2010",
    "accentLabel": "ABD Sinema",
    "summaryTr": "Mark Zuckerberg ile Erica Albright arasında hızlı tempo, keskin diyalog ve sosyal statü gerilimiyle açılan unutulmaz sahne.",
    "clipStartSec": 0.38,
    "clipEndSec": 161.88,
    "segmentCount": 83,
    "wordCount": 625,
    "keyExpressions": [
      {
        "en": "final club",
        "tr": "Harvard'a özgü seçkin öğrenci kulübü"
      },
      {
        "en": "speaking in code",
        "tr": "şifreli konuşmak"
      },
      {
        "en": "obsessed with",
        "tr": "takıntılı olmak"
      },
      {
        "en": "side effects",
        "tr": "yan etkiler"
      }
    ],
    "searchPreview": "Mark, I'm not speaking in code. Erica. You're obsessed with finals clubs. You have final clubs OCD and you need to see someone about it. They'll prescribe you some sort of medication. You don't care if the side effects may include blindness. Final clubs. Not finals clubs.",
    "timingPrecision": "segment"
  },
  {
    "id": "rm-mov-10",
    "youtubeId": "Dwiczhta4e0",
    "category": "movie",
    "level": "C1",
    "titleTr": "Yangınları Söndürmek · The Social Network",
    "titleEn": "The Social Network — Putting Out Fires Scene",
    "sourceName": "The Social Network",
    "year": "2010",
    "accentLabel": "ABD Sinema",
    "summaryTr": "Christy, Facebook ilişki durumu yüzünden Eduardo'yu köşeye sıkıştırıp atkısını yakarken Eduardo dondurulan hesaplar ve Peter Thiel yatırımı konusunda Mark ile gerilimli bir yüzleşme yaşıyor.",
    "clipStartSec": 0.62,
    "clipEndSec": 165.28,
    "segmentCount": 80,
    "wordCount": 523,
    "keyExpressions": [
      {
        "en": "relationship status",
        "tr": "ilişki durumu"
      },
      {
        "en": "bothered to",
        "tr": "zahmet etmek"
      },
      {
        "en": "sign of trust",
        "tr": "güven göstergesi"
      },
      {
        "en": "take it easy",
        "tr": "sakin ol, ağır ol"
      }
    ],
    "searchPreview": "Why does your status say single on your Facebook page? What? Why does your relationship status say single on your Facebook page? Well, I was single when I set up the page. And you just never bothered to change it? What? I don't know how. Do I look stupid to you? No, calm down.",
    "timingPrecision": "segment"
  },
  {
    "id": "rm-mov-11",
    "youtubeId": "bSMxl1V8FSg",
    "category": "movie",
    "level": "B1",
    "titleTr": "Koş Forrest, Koş! · Forrest Gump",
    "titleEn": "Forrest Gump — Run, Forrest, Run!",
    "sourceName": "Forrest Gump",
    "year": "1994",
    "accentLabel": "ABD Sinema",
    "summaryTr": "Zorbalardan kaçan küçük Forrest, Jenny'nin seslenişiyle bacak desteklerini parçalayarak rüzgâr gibi koşabileceğini keşfediyor.",
    "clipStartSec": 3.14,
    "clipEndSec": 135,
    "segmentCount": 21,
    "wordCount": 71,
    "keyExpressions": [
      {
        "en": "run like the wind",
        "tr": "rüzgâr gibi koşmak"
      },
      {
        "en": "from that day on",
        "tr": "o günden itibaren"
      },
      {
        "en": "hurry up",
        "tr": "acele etmek"
      },
      {
        "en": "look out",
        "tr": "dikkat etmek"
      }
    ],
    "searchPreview": "Hey dummy! Are you just plain stupid or something? No, I'm Forrest. Just run away, Forrest! Run, Forrest! Run away! Get the bikes! Hurry up! Let's get him! Oh, look out, Jenny! Here we go! We're gonna get you! Run, Forrest, run! Run, Forrest! Get back here! Come on, go! Forrest! Run! I could run like the wind blows.",
    "timingPrecision": "segment"
  },
  {
    "id": "rm-mov-13",
    "youtubeId": "tYm7xeg27Rw",
    "category": "movie",
    "level": "B2",
    "titleTr": "Hasta Triceratops Sahnesi · Jurassic Park",
    "titleEn": "Jurassic Park — The Sick Triceratops Scene",
    "sourceName": "Jurassic Park",
    "year": "1993",
    "accentLabel": "ABD Sinema",
    "summaryTr": "Dr. Alan Grant ve Dr. Ellie Sattler, park gezisi sırasında hastalanmış dev Triceratops'u inceleyerek nedenini bulmaya çalışıyor.",
    "clipStartSec": 5.42,
    "clipEndSec": 212.58,
    "segmentCount": 54,
    "wordCount": 231,
    "keyExpressions": [
      {
        "en": "every six weeks",
        "tr": "her altı haftada bir"
      },
      {
        "en": "labored breathing",
        "tr": "güçlükle nefes alma"
      },
      {
        "en": "pupils are dilated",
        "tr": "göz bebekleri genişlemiş"
      },
      {
        "en": "cut the tour short",
        "tr": "turu yarıda kesmek"
      }
    ],
    "searchPreview": "Don't be scared. Come on, it's okay. She's a Triceratops. She's sick. Oh. Oh, my God. It's okay. Microvesicles. That's interesting. What are her symptoms? Imbalance, disorientation, labored breathing. It seems to happen about every six weeks. Six weeks. The pupils are dilated. Take a look. They are? It's okay.",
    "timingPrecision": "segment"
  },
  {
    "id": "rm-mov-14",
    "youtubeId": "PkGN64d2O2c",
    "category": "movie",
    "level": "B1",
    "titleTr": "Yedek Fransızca Öğretmeni · Catch Me If You Can",
    "titleEn": "Catch Me If You Can — Substitute French Teacher Scene",
    "sourceName": "Catch Me If You Can",
    "year": "2002",
    "accentLabel": "ABD Sinema",
    "summaryTr": "Genç Frank Abagnale Jr., yeni okulunda ilk gününde kendini yedek Fransızca öğretmeni gibi tanıtıp tüm sınıfı ikna ediyor.",
    "clipStartSec": 1.94,
    "clipEndSec": 165.2,
    "segmentCount": 45,
    "wordCount": 312,
    "keyExpressions": [
      {
        "en": "substitute teacher",
        "tr": "yedek öğretmen"
      },
      {
        "en": "quiet down",
        "tr": "sessiz olmak"
      },
      {
        "en": "left off",
        "tr": "kaldığı yer"
      },
      {
        "en": "take your seats",
        "tr": "yerlerinize oturun"
      }
    ],
    "searchPreview": "Excuse me. Oh, yes? Would you know where Room 17, French, is? Yes! Oh, I forgot the words. Did you forget to comb it? Don't be shy! You sell encyclopedias? It looks like he's supposed to teach you. That's really not cool. Take it easy. Oh, come on! Here you go. No, no, no. Come on! Quiet down, people! My name is Mr.",
    "timingPrecision": "segment"
  },
  {
    "id": "rm-mov-15",
    "youtubeId": "aNDj-H1jxV0",
    "category": "movie",
    "level": "B2",
    "titleTr": "Bu Adil Bir Oyun Değil · Moneyball",
    "titleEn": "Moneyball — It's an Unfair Game",
    "sourceName": "Moneyball",
    "year": "2011",
    "accentLabel": "ABD Sinema",
    "summaryTr": "Billy Beane, oyuncu gözlemcileri toplantısında düşük bütçeyle zengin takımları yenmek için eski alışkanlıkları yıkmaları gerektiğini anlatıyor.",
    "clipStartSec": 0.14,
    "clipEndSec": 175.3,
    "segmentCount": 64,
    "wordCount": 500,
    "keyExpressions": [
      {
        "en": "unfair game",
        "tr": "adil olmayan oyun"
      },
      {
        "en": "think differently",
        "tr": "farklı düşünmek"
      },
      {
        "en": "full of it",
        "tr": "saçmalamak, palavra atmak"
      },
      {
        "en": "business as usual",
        "tr": "her zamanki rutin düzen"
      }
    ],
    "searchPreview": "Ugly girlfriend means no confidence, okay? Oh no, you guys are full of it, Artie's right. This guy's got an attitude, an attitude is good. I mean, he's the kind of guy walks into a room. His dick has already been there for two minutes. Yeah, it passes the eye candy test.",
    "timingPrecision": "segment"
  },
  {
    "id": "rm-mov-16",
    "youtubeId": "PlKDQqKh03Y",
    "category": "movie",
    "level": "B2",
    "titleTr": "Kaleye Çıkıyor · Moneyball",
    "titleEn": "Moneyball — He Gets on Base",
    "sourceName": "Moneyball",
    "year": "2011",
    "accentLabel": "ABD Sinema",
    "summaryTr": "Billy Beane ve Peter Brand, dış görünüş yerine yalnızca istatistiksel 'kaleye çıkma oranı' verisiyle tüm gözlemci odasını şaşırtıyor.",
    "clipStartSec": 0.08,
    "clipEndSec": 171.48,
    "segmentCount": 60,
    "wordCount": 380,
    "keyExpressions": [
      {
        "en": "recreate him in the aggregate",
        "tr": "etkisini toplamda yeniden üretmek"
      },
      {
        "en": "on-base percentage",
        "tr": "kaleye ulaşma yüzdesi"
      },
      {
        "en": "add that up",
        "tr": "bunu toplamak"
      },
      {
        "en": "carry the one",
        "tr": "elde var biri taşımak"
      }
    ],
    "searchPreview": "You can't deny his offensive output, he can play. And we need people who can play. Who do you want to talk about? None of them. Billy, we got 38 home runs, 120 RBIs. You guys are still trying to replace Giambi. I told you we can't do it, and we can't do it. Now what we might be able to do is recreate him.",
    "timingPrecision": "segment"
  },
  {
    "id": "rm-mov-17",
    "youtubeId": "YpOuuX8PXFA",
    "category": "movie",
    "level": "B2",
    "titleTr": "Malikânede Büyük İtiraf · Knives Out",
    "titleEn": "Knives Out — A Confession Scene",
    "sourceName": "Knives Out",
    "year": "2019",
    "accentLabel": "ABD Sinema",
    "summaryTr": "Benoit Blanc ve polis memurları eşliğinde Thrombey malikânesinde köşeye sıkışan Ransom, Marta karşısında öfkesine yenilip suçunu itiraf ediyor.",
    "clipStartSec": 2.38,
    "clipEndSec": 173.52,
    "segmentCount": 41,
    "wordCount": 233,
    "keyExpressions": [
      {
        "en": "in custody",
        "tr": "gözaltında"
      },
      {
        "en": "take Fran's statement",
        "tr": "Fran'in ifadesini almak"
      },
      {
        "en": "steal it from us",
        "tr": "onu bizden çalmak"
      },
      {
        "en": "real estate",
        "tr": "emlak, gayrimenkul"
      }
    ],
    "searchPreview": "Yes? Doctor, that's great news. We'll be there soon. Thank you. She's okay. She's ready to talk. Trooper Wagner, if you could keep Mr. Drysdale in custody while Lieutenant Elliott, Nurse Cabrera, and myself go to the hospital and take Fran's statement. All right. Oh, come on! I'm going to say this just to you.",
    "timingPrecision": "segment"
  },
  {
    "id": "rm-mov-18",
    "youtubeId": "C3J1AO9z0tA",
    "category": "movie",
    "level": "B2",
    "titleTr": "Houston, Bir Sorunumuz Var · Apollo 13",
    "titleEn": "Apollo 13 — Houston, We Have a Problem",
    "sourceName": "Apollo 13",
    "year": "1995",
    "accentLabel": "ABD Sinema",
    "summaryTr": "Ay yolundaki oksijen tankı patlamasının ardından Jim Lovell ve mürettebat, Houston Görev Kontrol ile hayati kriz iletişimine geçiyor.",
    "clipStartSec": 0.56,
    "clipEndSec": 174.1,
    "segmentCount": 62,
    "wordCount": 370,
    "keyExpressions": [
      {
        "en": "we have a problem",
        "tr": "bir sorunumuz var"
      },
      {
        "en": "Main Bus B undervolt",
        "tr": "Ana Hat B düşük voltajı"
      },
      {
        "en": "say again",
        "tr": "tekrar edin (telsiz)"
      },
      {
        "en": "went offline",
        "tr": "devre dışı kalmak"
      }
    ],
    "searchPreview": "Well, between Jack's back taxes and the Fred Haise show, I'd say that was a pretty successful broadcast. Thanks for the show, huh? Thank you very much, Houston. We got a couple of housekeeping procedures for you. We'd like you to roll right to 060. And roll right? Roger, that rolling right, 060.",
    "timingPrecision": "segment"
  },
  {
    "id": "rm-mov-19",
    "youtubeId": "2fweZsmH4Tw",
    "category": "movie",
    "level": "C1",
    "titleTr": "Apple II Ekibine Hakkını Vermek · Steve Jobs",
    "titleEn": "Steve Jobs — Acknowledge the Apple II Team",
    "sourceName": "Steve Jobs",
    "year": "2015",
    "accentLabel": "ABD Sinema",
    "summaryTr": "Steve Wozniak ile Steve Jobs, ürün lansmanı kulisinde liderlik, mühendislik emeği ve 'orkestra şefi' metaforu üzerine sert bir tartışmaya giriyor.",
    "clipStartSec": 0.26,
    "clipEndSec": 199.08,
    "segmentCount": 56,
    "wordCount": 519,
    "keyExpressions": [
      {
        "en": "put me off",
        "tr": "beni geçiştirmek / ertelemek"
      },
      {
        "en": "box of garbage",
        "tr": "çöp kutusu gibi başarısız ürün"
      },
      {
        "en": "crucial part",
        "tr": "hayati parça"
      },
      {
        "en": "the least you could do",
        "tr": "yapabileceğin en az şey"
      }
    ],
    "searchPreview": "Just acknowledge the top guys. Have a mimosa and relax. You will not put me off right now, Steve! The top guys... There are no top guys, all right? On the Apple II team, there are no top guys. There are B players. And B players discourage the A players, and I want A players at Apple. They're not B players!",
    "timingPrecision": "segment"
  },
  {
    "id": "rm-mov-20",
    "youtubeId": "ORrQKFliVLM",
    "category": "movie",
    "level": "B1",
    "titleTr": "Feribot Kurtarma Sahnesi · Spider-Man: Homecoming",
    "titleEn": "Spider-Man: Homecoming — Ferry Fight Scene",
    "sourceName": "Spider-Man: Homecoming",
    "year": "2017",
    "accentLabel": "ABD Sinema",
    "summaryTr": "Peter Parker, Staten Island feribotunda silah kaçakçılarını durdurmaya çalışırken gemi ikiye ayrılınca Iron Man yardıma yetişiyor.",
    "clipStartSec": 0.5,
    "clipEndSec": 265.97,
    "segmentCount": 37,
    "wordCount": 145,
    "keyExpressions": [
      {
        "en": "not so fast",
        "tr": "o kadar hızlı değil, dur bakalım"
      },
      {
        "en": "my bad",
        "tr": "benim hatam, kusura bakma"
      },
      {
        "en": "get on the ground",
        "tr": "yere yat!"
      },
      {
        "en": "messing with",
        "tr": "bulaşmak, kurcalamak"
      }
    ],
    "searchPreview": "Hey guys, the illegal weapons deal ferry was at 10:30, you missed it! Spider-Guy's here! Whoa, whoa, whoa, not so fast! Are you guys okay? My bad, that was a little hard. I gotta say, the other guy was way better with that thing. Whoa! Shocker! Freeze! FBI! Get on the ground! FBI! Wait, what do you mean FBI?",
    "timingPrecision": "segment"
  },
  {
    "id": "rm-mov-21",
    "youtubeId": "wenA0EYglfw",
    "category": "movie",
    "level": "B1",
    "titleTr": "Kendimi Kanıtlamalıyım · Creed",
    "titleEn": "Creed — I Gotta Prove It Scene",
    "sourceName": "Creed",
    "year": "2015",
    "accentLabel": "ABD Sinema",
    "summaryTr": "Şampiyonluk maçının son raundu öncesi ağır darbe alan Adonis Creed, Rocky'ye neden ringden çekilmeyeceğini ve kendini kanıtlamak zorunda olduğunu haykırıyor.",
    "clipStartSec": 1,
    "clipEndSec": 191.92,
    "segmentCount": 77,
    "wordCount": 412,
    "keyExpressions": [
      {
        "en": "not a mistake",
        "tr": "hata değil"
      },
      {
        "en": "in bad shape",
        "tr": "kötü durumda"
      },
      {
        "en": "trading shots",
        "tr": "karşılıklı yumruklaşmak"
      },
      {
        "en": "heart of a champion",
        "tr": "şampiyon yüreği"
      }
    ],
    "searchPreview": "The champ is in bad shape, Jim. Creed realized he has a better chance of hurting Conlan to the body than to the head. And Creed staggers back. Body, body, body! To the body, trading shots. Conlan with his jab. Creed looks to land one big shot. He looks! Move! Move! Move! Go! Go! Not your job! Get off me!",
    "timingPrecision": "segment"
  },
  {
    "id": "rm-movie-sintel",
    "youtubeId": "eRsGyueVLvQ",
    "category": "movie",
    "level": "B1",
    "titleTr": "Sintel · Ejderha Arayışı",
    "titleEn": "Sintel — Full Animated Fantasy Film",
    "sourceName": "Sintel · Blender",
    "year": "2010",
    "accentLabel": "Sinema",
    "summaryTr": "Genç savaşçı Sintel'in yaralı bulup büyüttüğü ejderha Scales'i bulmak için karlı dağlara çıktığı duygu yüklü 15 dakikalık tam kısa film.",
    "clipStartSec": 12,
    "clipEndSec": 878.91,
    "segmentCount": 26,
    "wordCount": 110,
    "keyExpressions": [
      {
        "en": "kindred spirit",
        "tr": "ruh ikizi"
      },
      {
        "en": "a dark past",
        "tr": "karanlık bir geçmiş"
      },
      {
        "en": "searching for someone",
        "tr": "birini aramak"
      },
      {
        "en": "closer than you know",
        "tr": "sandığından daha yakın"
      }
    ],
    "searchPreview": "This blade has a dark past. It has shed much innocent blood. You're a fool for traveling alone, so completely unprepared. You're lucky your blood's still flowing. Thank you. So... What brings you to the land of the gatekeepers? I'm searching for someone. Someone very dear? A kindred spirit? A dragon.",
    "timingPrecision": "segment"
  },
  {
    "id": "rm-ser-01",
    "youtubeId": "44G3dPME330",
    "category": "series",
    "level": "B1",
    "titleTr": "Wi-Fi Şifresi Nedir? · The Big Bang Theory",
    "titleEn": "The Big Bang Theory — What's the Password for the Wi-Fi?",
    "sourceName": "The Big Bang Theory",
    "year": "2014",
    "accentLabel": "ABD Komedi",
    "summaryTr": "Penny'nin internet şifresini sormasıyla başlayan, Sheldon'ın takıntılı şifre kuralları ve arkadaş grubunun kahkaha dolu 8 dakikalık sekansı.",
    "clipStartSec": 5.1,
    "clipEndSec": 481.3,
    "segmentCount": 141,
    "wordCount": 1063,
    "keyExpressions": [
      {
        "en": "freeloader",
        "tr": "beleşçi"
      },
      {
        "en": "change the password",
        "tr": "şifreyi değiştirmek"
      },
      {
        "en": "no spaces",
        "tr": "boşluk yok"
      },
      {
        "en": "poke around",
        "tr": "etrafı kurcalamak, kolaçan etmek"
      }
    ],
    "searchPreview": "That's it! There's the house I found—America's Next Top Model! Are you sure? Look on the roof. See? Girls are sunbathing. European style. You can recognize people on Google Earth? Of course not. I got a buddy of mine at NORAD to have a spy drone fly over. NORAD, you're using military aircraft?",
    "timingPrecision": "segment"
  },
  {
    "id": "rm-ser-02",
    "youtubeId": "TIK01MpwWGg",
    "category": "series",
    "level": "B1",
    "titleTr": "Ross Dişlerini Beyazlatıyor · Friends",
    "titleEn": "Friends — Ross Gets His Teeth Whitened",
    "sourceName": "Friends",
    "year": "1999",
    "accentLabel": "ABD Komedi",
    "summaryTr": "Randevusu öncesi diş beyazlatma jelini fazla bekleten Ross, karanlıkta bile parlayan dişlerini saklamaya çalışırken Friends ekibi kahkahaya boğuluyor.",
    "clipStartSec": 0.94,
    "clipEndSec": 291.46,
    "segmentCount": 98,
    "wordCount": 514,
    "keyExpressions": [
      {
        "en": "black light",
        "tr": "mor ötesi ışık"
      },
      {
        "en": "demon, demon!",
        "tr": "iblis, iblis!"
      },
      {
        "en": "what's up",
        "tr": "ne haber, naber"
      },
      {
        "en": "a little longer",
        "tr": "biraz daha uzun süre"
      }
    ],
    "searchPreview": "Hey guys! Hey! What's up? You know... Oh my god! What happened to your teeth? I whitened them. Really? What do you think? I think I shouldn't look directly at them. Come on, seriously. What? They're really, really, really white. Yeah, what was wrong with your old... Human teeth?",
    "timingPrecision": "segment"
  },
  {
    "id": "rm-ser-03",
    "youtubeId": "4aPxxE345OM",
    "category": "series",
    "level": "B1",
    "titleTr": "Manny'nin Yeni Arkadaşı ve Gloria · Modern Family",
    "titleEn": "Modern Family — Manny's New Friend & Gloria",
    "sourceName": "Modern Family",
    "year": "2015",
    "accentLabel": "ABD Komedi",
    "summaryTr": "Manny'nin eve getirdiği yeni arkadaşının aslında Gloria'ya hayran olduğu ortaya çıkınca Jay ve Gloria arasında tatlı bir aile komedisi yaşanıyor.",
    "clipStartSec": 0.6,
    "clipEndSec": 291.76,
    "segmentCount": 120,
    "wordCount": 765,
    "keyExpressions": [
      {
        "en": "hang out with",
        "tr": "biriyle takılmak"
      },
      {
        "en": "come over",
        "tr": "uğramak, eve gelmek"
      },
      {
        "en": "by far",
        "tr": "açık ara, tartışmasız"
      },
      {
        "en": "made a great catch",
        "tr": "harika bir yakalama yapmak"
      }
    ],
    "searchPreview": "I see you. What? I'm scratching. Hey, Mom. Is it okay if I have a friend come over tomorrow? Who? Ruben? Or the nervous one that gets the nosebleeds? It's Griffin Cooper. Griffin Cooper? Griffin Cooper is by far the coolest kid in Manny's grade. Terrific athlete, he's confident.",
    "timingPrecision": "segment"
  },
  {
    "id": "rm-ser-04",
    "youtubeId": "iC54QQSe4_I",
    "category": "series",
    "level": "A2",
    "titleTr": "Caltech Kabul Mektubu · Young Sheldon",
    "titleEn": "Young Sheldon — Caltech Acceptance Letter",
    "sourceName": "Young Sheldon",
    "year": "2020",
    "accentLabel": "ABD Komedi",
    "summaryTr": "Genç Sheldon, annesi Mary'nin Caltech üniversitesinden gelen kabul mektubunu kendisinden sakladığını öğrenince aile içinde duygusal bir tartışma patlak veriyor.",
    "clipStartSec": 0.22,
    "clipEndSec": 242.86,
    "segmentCount": 94,
    "wordCount": 610,
    "keyExpressions": [
      {
        "en": "hide that from me",
        "tr": "bunu benden saklamak"
      },
      {
        "en": "going through",
        "tr": "karıştırmak, gözden geçirmek"
      },
      {
        "en": "get a say in",
        "tr": "söz hakkı olmak"
      },
      {
        "en": "addressed to",
        "tr": "adına gönderilmiş"
      }
    ],
    "searchPreview": "Say cheese! Cheese. Now tell me what was in that letter. You're pretty cranky for a princess at a rodeo. Missy! Caltech wants you to go to school there. Really? They want to talk to Mom and Dad about it. I can't believe she would hide that from me. Whatever. Put your eyes back on. I'm home.",
    "timingPrecision": "segment"
  },
  {
    "id": "rm-ser-05",
    "youtubeId": "r-ySDrO4uf4",
    "category": "series",
    "level": "B2",
    "titleTr": "Adalet Terazisi ve Taweret · Moon Knight",
    "titleEn": "Moon Knight — Taweret & the Scales of Justice",
    "sourceName": "Moon Knight",
    "year": "2022",
    "accentLabel": "Dizi",
    "summaryTr": "Steven Grant ve Marc Spector, öte dünya gemisinde hipopotam tanrıça Taweret ile karşılaşıp kalplerinin adalet terazisinde tartılmasına tanık oluyor.",
    "clipStartSec": 2.9,
    "clipEndSec": 355.36,
    "segmentCount": 123,
    "wordCount": 794,
    "keyExpressions": [
      {
        "en": "scales of justice",
        "tr": "adalet terazisi"
      },
      {
        "en": "pretty much",
        "tr": "aşağı yukarı, neredeyse"
      },
      {
        "en": "makes two of us",
        "tr": "benden de o kadar, ikimiz de aynı durumdayız"
      },
      {
        "en": "bake your noodle",
        "tr": "aklına durgunluk vermek"
      }
    ],
    "searchPreview": "Oh, man! Wow, these meds are really amazing! Is he always so... intense? Who, him? Yeah, pretty much. So are you two like twins? No, we're not— Hey! Really cleared this whole situation up for me. Well, that makes two of us, because just a second ago I thought that I'd been shot to death. Oh, gosh!",
    "timingPrecision": "segment"
  },
  {
    "id": "rm-ser-06",
    "youtubeId": "323v_FtWqvo",
    "category": "series",
    "level": "B2",
    "titleTr": "Lise Tiyatro Gösterisi · Emma Stone · SNL",
    "titleEn": "Saturday Night Live — High School Theater Show (Emma Stone)",
    "sourceName": "Saturday Night Live",
    "year": "2019",
    "accentLabel": "ABD Komedi",
    "summaryTr": "Emma Stone'un konuk olduğu, abartılı lise tiyatrosu klişelerini tiye alan 5 dakikalık kesintisiz Saturday Night Live skeci.",
    "clipStartSec": 0.9,
    "clipEndSec": 283.883,
    "segmentCount": 79,
    "wordCount": 486,
    "keyExpressions": [
      {
        "en": "political climate",
        "tr": "siyasi iklim / ortam"
      },
      {
        "en": "now more than ever",
        "tr": "şimdi her zamankinden daha fazla"
      },
      {
        "en": "without further ado",
        "tr": "lafı daha fazla uzatmadan"
      },
      {
        "en": "made a good point",
        "tr": "yerinde bir noktaya değinmek"
      }
    ],
    "searchPreview": "Welcome everyone to Woodbridge High School Student Theater Showcase written and directed by us the students. And yes, it's very hard for us to be up here doing theater in this current political climate, but now more than ever, we artists cannot and will not be silenced. So without further ado, please enjoy our show.",
    "timingPrecision": "segment"
  },
  {
    "id": "rm-ser-07",
    "youtubeId": "kq9Q9-U0vrc",
    "category": "series",
    "level": "B2",
    "titleTr": "Otel Resepsiyonu Skeci · SNL",
    "titleEn": "Saturday Night Live — Hotel Check-In Sketch",
    "sourceName": "Saturday Night Live",
    "year": "2021",
    "accentLabel": "ABD Komedi",
    "summaryTr": "Otele giriş yapmaya çalışan konukların tuhaf istekleri ve resepsiyon görevlisinin şaşkın tepkileri üzerine kurulu 4,5 dakikalık canlı komedi skeci.",
    "clipStartSec": 1.2,
    "clipEndSec": 255.3,
    "segmentCount": 86,
    "wordCount": 649,
    "keyExpressions": [
      {
        "en": "check in",
        "tr": "otele giriş yapmak"
      },
      {
        "en": "can't thank you enough",
        "tr": "ne kadar teşekkür etsem az"
      },
      {
        "en": "just doing our job",
        "tr": "sadece işimizi yapıyoruz"
      },
      {
        "en": "picking up the tab",
        "tr": "hesabı / masrafı karşılamak"
      }
    ],
    "searchPreview": "Here we are, Mr. Adams. We figured you'd like to spend your first night stateside at something a little nicer than a Motel 6. Yeah, this is...wow. I can't thank you enough, sir. Not just for this, but for everything you guys did to get me out of North Korea. Just doing our job.",
    "timingPrecision": "segment"
  },
  {
    "id": "rm-ser-08",
    "youtubeId": "bYXhA8VG8Lw",
    "category": "series",
    "level": "C1",
    "titleTr": "Uçuş Çıkarımı ve Hızlı Zekâ · Sherlock",
    "titleEn": "Sherlock — Flight Deduction Scene",
    "sourceName": "Sherlock",
    "year": "2012",
    "accentLabel": "Dizi",
    "summaryTr": "Sherlock Holmes, küçük ayrıntılardan saniyeler içinde zincirleme çıkarımlar yaparak gizli bir uçuş komplosunun şifresini çözüyor.",
    "clipStartSec": 0.9,
    "clipEndSec": 96.37,
    "segmentCount": 27,
    "wordCount": 280,
    "keyExpressions": [
      {
        "en": "margin for error",
        "tr": "hata payı"
      },
      {
        "en": "seat allocations",
        "tr": "koltuk yerleşimi / tahsisi"
      },
      {
        "en": "mistaken for",
        "tr": "başka bir şeyle karıştırılmak"
      },
      {
        "en": "all over the place",
        "tr": "her yerde, dağınık biçimde"
      }
    ],
    "searchPreview": "Press go. There's a margin for error, but I'm pretty sure there's a 747 leaving Heathrow tomorrow at 6:30 in the evening for Baltimore. Apparently, it's going to save the world. Not sure how that could be true, but give me a moment. I've only been in the case for eight seconds. Oh, come on, it's not code.",
    "timingPrecision": "segment"
  },
  {
    "id": "rm-ser-09",
    "youtubeId": "RqA3LAo75kw",
    "category": "series",
    "level": "B1",
    "titleTr": "Marvel Oyuncuları Çizim Oyunu Oynuyor · Avengers",
    "titleEn": "Avengers: Endgame Cast — Drawing Game",
    "sourceName": "Avengers: Endgame Cast",
    "year": "2019",
    "accentLabel": "ABD Röportaj",
    "summaryTr": "Avengers: Endgame oyuncuları keyifli bir tahmin ve çizim oyununda doğal, filtresiz günlük İngilizceyle atışıyor.",
    "clipStartSec": 0.56,
    "clipEndSec": 108.01,
    "segmentCount": 62,
    "wordCount": 253,
    "keyExpressions": [
      {
        "en": "on your mark",
        "tr": "yerlerinize (yarış başlangıcı)"
      },
      {
        "en": "get set, go",
        "tr": "hazırlan, başla!"
      },
      {
        "en": "got that right",
        "tr": "doğru bildi"
      },
      {
        "en": "good luck",
        "tr": "iyi şanslar"
      }
    ],
    "searchPreview": "Avengers, in this game, one of you will draw and the rest of you will guess. Welcome to the Avengers End-Games—that's games with an S, get it? Who wants to draw first? Mark does, come on! Up here. I'm coming here. I'm coming. Oh, let me look here. On your mark... Get set, go! Get set, go! Hmm, hot dog! Bow and arrows!",
    "timingPrecision": "segment"
  },
  {
    "id": "rm-series-cosmos",
    "youtubeId": "Y-rmzh0PI3c",
    "category": "series",
    "level": "B2",
    "titleTr": "Cosmos Laundromat · İlk Döngü",
    "titleEn": "Cosmos Laundromat — First Cycle (Full Episode)",
    "sourceName": "Cosmos Laundromat · Blender",
    "year": "2015",
    "accentLabel": "Sinema Dizi",
    "summaryTr": "Issız bir adada umudunu yitiren koyun Franck, gizemli satış temsilcisi Victor'un sunduğu tuhaf yeni hayat teklifiyle bambaşka bir dünyaya açılıyor.",
    "clipStartSec": 16,
    "clipEndSec": 351.01,
    "segmentCount": 55,
    "wordCount": 299,
    "keyExpressions": [
      {
        "en": "in the middle of something",
        "tr": "bir işin ortasında"
      },
      {
        "en": "come a long way",
        "tr": "uzun bir yol gelmek"
      },
      {
        "en": "lone wolf",
        "tr": "yalnız kurt"
      },
      {
        "en": "minding its own business",
        "tr": "kendi işine bakmak"
      }
    ],
    "searchPreview": "Excuse me? Excuse me, sir? Oh, come on. Do you have a moment, sir? I'm kind of in the middle of something here. Yes? Thank you. I've come a long way for you, Franck. My name is Victor. Hi. And you are... You are so much more than just a sheep, aren't you? Oh yeah? How would you know? Look at you.",
    "timingPrecision": "segment"
  },
  {
    "id": "rm-ani-01",
    "youtubeId": "edAu5_O4C54",
    "category": "animation",
    "level": "B1",
    "titleTr": "Örümcek-Adam'ı Durdurun! Kovalamaca · Spider-Verse",
    "titleEn": "Spider-Man: Across the Spider-Verse — Stop Spider-Man Chase",
    "sourceName": "Spider-Man: Across the Spider-Verse",
    "year": "2023",
    "accentLabel": "ABD Animasyon",
    "summaryTr": "Miles Morales yüzlerce farklı evrenden Örümcek-Adam'dan kaçarken hem komik diyaloglar hem de Peter B. Parker ile duygusal bir yüzleşme yaşanıyor.",
    "clipStartSec": 0.26,
    "clipEndSec": 330.96,
    "segmentCount": 79,
    "wordCount": 404,
    "keyExpressions": [
      {
        "en": "nowhere to run",
        "tr": "kaçacak yer yok"
      },
      {
        "en": "my bad",
        "tr": "benim hatam, kusura bakma"
      },
      {
        "en": "turn out like",
        "tr": "biri gibi olmak/yetişmek"
      },
      {
        "en": "heartfelt conversation",
        "tr": "içten sohbet"
      }
    ],
    "searchPreview": "Stop Spider-Man! Wait, me? You? Him? Me? Me? Me? Me? I knew you! Miles! Miles Morales! He's entering Sector 4! Set it! Do I, uh, have web on my face? Oh, so do you. Miles! He's right there, he's right... Hurry! Around! He's getting faster! Hehehehehe! I'm gonna pass it on up! I'm gonna get out of here! I'm gonna go!",
    "timingPrecision": "segment"
  },
  {
    "id": "rm-ani-02",
    "youtubeId": "iI7ODpgalnw",
    "category": "animation",
    "level": "B1",
    "titleTr": "Spot ile Çarpıştırıcı Yüzleşmesi · Spider-Verse",
    "titleEn": "Spider-Man: Across the Spider-Verse — The Spot Confrontation",
    "sourceName": "Spider-Man: Across the Spider-Verse",
    "year": "2023",
    "accentLabel": "ABD Animasyon",
    "summaryTr": "Miles Morales, portallar açabilen Spot'un aslında kendi köken hikâyesiyle nasıl iç içe geçtiğini ve aralarındaki ilginç bağı öğreniyor.",
    "clipStartSec": 0.48,
    "clipEndSec": 193.93,
    "segmentCount": 75,
    "wordCount": 402,
    "keyExpressions": [
      {
        "en": "back where it all started",
        "tr": "her şeyin başladığı yere döndük"
      },
      {
        "en": "villain of the week",
        "tr": "haftalık sıradan kötü adam"
      },
      {
        "en": "lighten the mood",
        "tr": "ortamı yumuşatmak"
      },
      {
        "en": "coming back to you",
        "tr": "aklına geri gelmek"
      }
    ],
    "searchPreview": "Oh, hey! Spider-Man! Oh, a super-villain! I mean, oh, a super-villain. This is not what it looks like. Hey! Hey! My kid goes here, man! This is a disaster! I'm on the PTA! You know how many lemon bars I gotta make for that? You left in the middle of a fight, you know. Are you serious?",
    "timingPrecision": "segment"
  },
  {
    "id": "rm-ani-03",
    "youtubeId": "EkASynf8rJo",
    "category": "animation",
    "level": "B1",
    "titleTr": "Kendi Yolumu Çizeceğim · Miles ve Miguel",
    "titleEn": "Spider-Man: Across the Spider-Verse — I'm Gonna Do My Own Thing",
    "sourceName": "Spider-Man: Across the Spider-Verse",
    "year": "2023",
    "accentLabel": "ABD Animasyon",
    "summaryTr": "Miguel O'Hara, Miles'a çoklu evrenin anomalisi olduğunu söylediğinde Miles kendi hikâyesini başkalarının yazmasına izin vermeyeceğini ilan ediyor.",
    "clipStartSec": 0.68,
    "clipEndSec": 189.38,
    "segmentCount": 51,
    "wordCount": 282,
    "keyExpressions": [
      {
        "en": "do my own thing",
        "tr": "kendi bildiğim yoldan gitmek"
      },
      {
        "en": "belong here",
        "tr": "buraya ait olmak"
      },
      {
        "en": "supposed to be",
        "tr": "olması gereken"
      },
      {
        "en": "original anomaly",
        "tr": "asıl aykırılık / ilk anomali"
      }
    ],
    "searchPreview": "Where are those claws? Dude, are you sure you're even Spider-Man? Are you? Who do you think you are? Really? My name is Miles Morales. I was bitten by a radioactive spider. I'm pretty sure you know the rest. What's up, man? We don't get it! You're not going anywhere. If you let me go home... Stop!",
    "timingPrecision": "segment"
  },
  {
    "id": "rm-ani-04",
    "youtubeId": "GuqCibVW5wo",
    "category": "animation",
    "level": "A2",
    "titleTr": "Veda ve İnanç Sıçrayışı · Into the Spider-Verse",
    "titleEn": "Spider-Man: Into the Spider-Verse — Saying Goodbye & Leap of Faith",
    "sourceName": "Spider-Man: Into the Spider-Verse",
    "year": "2018",
    "accentLabel": "ABD Animasyon",
    "summaryTr": "Miles, Gwen ve Peter B. Parker'a veda ederken korkusunu yenip kendi Örümcek-Adam kimliğine ilk büyük adımı atıyor.",
    "clipStartSec": 1.04,
    "clipEndSec": 100.2,
    "segmentCount": 33,
    "wordCount": 128,
    "keyExpressions": [
      {
        "en": "leap of faith",
        "tr": "inanç sıçrayışı, gözü kara güven"
      },
      {
        "en": "mess it up",
        "tr": "işi berbat etmek"
      },
      {
        "en": "see you around",
        "tr": "görüşürüz"
      },
      {
        "en": "hold him off",
        "tr": "onu oyalamak / durdurmak"
      }
    ],
    "searchPreview": "Do I get to like the hairdo now? Yeah, I don't know. You know I'm older than you. Fifteen months, but it's pretty significant if you ask me. Well, Einstein said time was relative, right? Nice. Friends? Friends. Cool. See you around, Spider-Man. Your turn. Yeah, yeah. Right. You're not going anywhere! Hold him off!",
    "timingPrecision": "segment"
  },
  {
    "id": "rm-ani-06",
    "youtubeId": "1o8GWhoD53I",
    "category": "animation",
    "level": "B1",
    "titleTr": "Çizmeli Kedi ve Kurt Final Düellosu · Puss in Boots",
    "titleEn": "Puss in Boots: The Last Wish — Final Duel with the Wolf",
    "sourceName": "Puss in Boots: The Last Wish",
    "year": "2022",
    "accentLabel": "ABD Animasyon",
    "summaryTr": "Çizmeli Kedi, kaçmayı bırakıp son canı için Kurt ile yüzleşiyor ve hayatın gerçek değerini kabul ederek unutulmaz bir düelloya giriyor.",
    "clipStartSec": 1.3,
    "clipEndSec": 240.6,
    "segmentCount": 22,
    "wordCount": 119,
    "keyExpressions": [
      {
        "en": "pick it up",
        "tr": "yerden al onu"
      },
      {
        "en": "done running",
        "tr": "kaçmayı bırakmak"
      },
      {
        "en": "live it well",
        "tr": "hayatı dolu dolu yaşamak"
      },
      {
        "en": "coward's way out",
        "tr": "korkakça kaçış yolu"
      }
    ],
    "searchPreview": "What is that? Who's that? He's here for... me. I've enjoyed the chase, gato. But I think we've reached the end now, you and I. You're gonna take the coward's way out, run away to more lives? Or are you gonna fight? Pick it up. Pick it up! No. Just one. I'm done running. Fear me, if you dare! This is gonna be fun.",
    "timingPrecision": "segment"
  },
  {
    "id": "rm-ani-07",
    "youtubeId": "weOrNMHcDTI",
    "category": "animation",
    "level": "B2",
    "titleTr": "Sadece Tek Kurşun Yeter · Rango",
    "titleEn": "Rango — It Only Takes One Bullet (Extended Sequence)",
    "sourceName": "Rango",
    "year": "2011",
    "accentLabel": "ABD Animasyon",
    "summaryTr": "Tiyatral bukalemun Rango'nun vahşi batı kasabasında yeni kurallar koyduğu, şahinle yüzleştiği ve efsaneye dönüştüğü 10 dakikalık tam sekans.",
    "clipStartSec": 29.98,
    "clipEndSec": 590,
    "segmentCount": 90,
    "wordCount": 422,
    "keyExpressions": [
      {
        "en": "last chance to reconsider",
        "tr": "yeniden düşünmek için son şans"
      },
      {
        "en": "peripheral vision",
        "tr": "çevresel görüş alanı"
      },
      {
        "en": "stick together",
        "tr": "bir arada kalmak"
      },
      {
        "en": "what's his angle",
        "tr": "amacı ne, neyin peşinde"
      }
    ],
    "searchPreview": "Not going to get that. Oh, yeah. No. No. I don't care. Oh! Oh! Just take care of that for you. There. All better. All right now, listen, I want to give you fellows one last chance to reconsider. See? And if you don't want to reconsider, I might consider reconsidering. Huh? Huh? Now that's what I'm talking about. Yeah.",
    "timingPrecision": "segment"
  },
  {
    "id": "rm-ani-08",
    "youtubeId": "dcYgBU4t98E",
    "category": "animation",
    "level": "A2",
    "titleTr": "Tavuk Joe'nun En İyi Sahneleri · Surf's Up",
    "titleEn": "Surf's Up — Best Scenes with Chicken Joe",
    "sourceName": "Surf's Up",
    "year": "2007",
    "accentLabel": "ABD Animasyon",
    "summaryTr": "Sörf tutkunu rahat Tavuk Joe'nun Cody Maverick ile dostluğu, ormandaki sıcak küvet macerası ve final dalgalarıyla dolu 7 dakikalık komedi sekansı.",
    "clipStartSec": 0.44,
    "clipEndSec": 413.11,
    "segmentCount": 182,
    "wordCount": 918,
    "keyExpressions": [
      {
        "en": "bump into",
        "tr": "tesadüfen karşılaşmak"
      },
      {
        "en": "stand the sight of",
        "tr": "görmeye tahammül etmek"
      },
      {
        "en": "brain freeze",
        "tr": "soğuktan ani baş ağrısı"
      },
      {
        "en": "pays off",
        "tr": "karşılığını vermek, işe yaramak"
      }
    ],
    "searchPreview": "Hey! Whoa! You gotta try this blowhole thing, man. This whale dude is giving me a brain freeze. We got you. We got you. Oh, you were heavier than you look. Oh, man, we did it. It worked. Always pays off. I'm Chicken Joe, man. Oh, I'm sure. My name's Cody Maverick. Shiverpool. You? No, I'm not from Shiverpool.",
    "timingPrecision": "segment"
  },
  {
    "id": "rm-ani-09",
    "youtubeId": "vaJ2yQC_ktY",
    "category": "animation",
    "level": "A2",
    "titleTr": "Çizmeli Kedi ile Tanışma · Shrek 2",
    "titleEn": "Shrek 2 — Meeting Puss in Boots Scene",
    "sourceName": "Shrek 2",
    "year": "2004",
    "accentLabel": "ABD Animasyon",
    "summaryTr": "Shrek ve Eşek ormanda kiralık kedi Çizmeli Kedi tarafından pusuya düşürülüyor; kovalamaca komik bir ittifaka ve yol arkadaşlığına dönüşüyor.",
    "clipStartSec": 0.68,
    "clipEndSec": 279.53,
    "segmentCount": 112,
    "wordCount": 601,
    "keyExpressions": [
      {
        "en": "fear me, if you dare",
        "tr": "cesaretin varsa benden kork"
      },
      {
        "en": "nothing personal",
        "tr": "kişisel bir şey değil"
      },
      {
        "en": "join the club",
        "tr": "kulübe hoş geldin"
      },
      {
        "en": "lighten up",
        "tr": "biraz gevşe, rahatla"
      }
    ],
    "searchPreview": "Well, well, well, Donkey. I know it was kind of a tender moment back there. But the purring, what are you talking about? I ain't purring. Oh, sure. What's next? Uh-huh. Great. Shrek, donkeys don't purr. You think I am? What kind of... Ha-ha! Fear me, if you dare. Hey, look, a little cat. Look out, Shrek!",
    "timingPrecision": "segment"
  },
  {
    "id": "rm-ani-10",
    "youtubeId": "LSD1fq3xDA8",
    "category": "animation",
    "level": "A2",
    "titleTr": "Gerçek Aşkın İlk Öpücüğü · Shrek",
    "titleEn": "Shrek — True Love's First Kiss Scene",
    "sourceName": "Shrek",
    "year": "2001",
    "accentLabel": "ABD Animasyon",
    "summaryTr": "Lord Farquaad'ın düğününü basan Shrek, Eşek ve Ejderha'nın yardımıyla Fiona'ya aşkını ilan ediyor ve büyünün gerçek anlamı ortaya çıkıyor.",
    "clipStartSec": 0.22,
    "clipEndSec": 213.2,
    "segmentCount": 44,
    "wordCount": 197,
    "keyExpressions": [
      {
        "en": "happily ever after",
        "tr": "sonsuza dek mutlu yaşamak"
      },
      {
        "en": "out of my sight",
        "tr": "gözümün önünden çekil"
      },
      {
        "en": "happy ending",
        "tr": "mutlu son"
      },
      {
        "en": "on the edge",
        "tr": "sınırda, patlamak üzere"
      }
    ],
    "searchPreview": "Who cares? It's preposterous! Fiona, my love, we're but a kiss away from our 'happily ever after.' Now kiss me! By night, one way, by day, another. I wanted to show you before. Ugh, it's disgusting! Guards! Guards! I order you to get them out of my sight! Now! Get them! Get them both! Oh, no!",
    "timingPrecision": "segment"
  },
  {
    "id": "rm-ani-11",
    "youtubeId": "Jy2_J5WCzDY",
    "category": "animation",
    "level": "A2",
    "titleTr": "Savaşımız Efsanevi Olacak! · Kung Fu Panda",
    "titleEn": "Kung Fu Panda — Our Battle Will Be Legendary!",
    "sourceName": "Kung Fu Panda",
    "year": "2008",
    "accentLabel": "ABD Animasyon",
    "summaryTr": "Hapisten kaçan Tai Lung, Öfkeli Beşli ile köprüde karşılaşıp yeni Ejderha Savaşçı Po'nun adını duyunca efsanevi savaş yeminini ediyor.",
    "clipStartSec": 1,
    "clipEndSec": 179.75,
    "segmentCount": 14,
    "wordCount": 78,
    "keyExpressions": [
      {
        "en": "worthy opponent",
        "tr": "dişine göre / layık rakip"
      },
      {
        "en": "out of the sky",
        "tr": "gökten düşercesine"
      },
      {
        "en": "unlike anything",
        "tr": "hiçbir şeye benzemeyen"
      },
      {
        "en": "our battle will be legendary",
        "tr": "savaşımız efsanevi olacak"
      }
    ],
    "searchPreview": "How do you know you're not looking at her? You think I'm a fool? I know you're not the Dragon Warrior. None of you! I heard how he fell out of the sky on a ball of fire, that he's a warrior unlike anything the world has ever seen. Po... so that is his name. Oh, finally, a worthy opponent. Our battle will be legendary!",
    "timingPrecision": "segment"
  },
  {
    "id": "rm-ani-12",
    "youtubeId": "STqJ_Up4iFg",
    "category": "animation",
    "level": "A2",
    "titleTr": "Efsanevi Savaşçı Rüyası · Kung Fu Panda",
    "titleEn": "Kung Fu Panda — The Legendary Warrior Opening Dream",
    "sourceName": "Kung Fu Panda",
    "year": "2008",
    "accentLabel": "ABD Animasyon",
    "summaryTr": "Po, Çin'in en büyük kung fu ustası olduğu epik bir rüya görürken babasının erişte dükkânına geç kaldığını söylemesiyle uyanıyor.",
    "clipStartSec": 2.6,
    "clipEndSec": 161.17,
    "segmentCount": 37,
    "wordCount": 204,
    "keyExpressions": [
      {
        "en": "the stuff of legend",
        "tr": "efsaneye konu olacak türden"
      },
      {
        "en": "no match for",
        "tr": "dengi olmamak"
      },
      {
        "en": "late for work",
        "tr": "işe geç kalmak"
      },
      {
        "en": "bowed in respect",
        "tr": "saygıyla eğilmek"
      }
    ],
    "searchPreview": "Legend tells of a legendary warrior whose kung fu skills were the stuff of legend. He traveled the land in search of worthy foes. I see you like to chew. Maybe you should chew on my fist! The warrior said nothing, for his mouth was full. Then he swallowed. And then he spoke. Enough talk. Let's fight! Sha-sha-booey!",
    "timingPrecision": "segment"
  },
  {
    "id": "rm-ani-13",
    "youtubeId": "aFnS18LM8Ws",
    "category": "animation",
    "level": "A2",
    "titleTr": "Hiccup'ın Final Sınavı · Ejderhanı Nasıl Eğitirsin",
    "titleEn": "How to Train Your Dragon — Hiccup's Final Test",
    "sourceName": "How to Train Your Dragon",
    "year": "2010",
    "accentLabel": "ABD Animasyon",
    "summaryTr": "Hiccup arenada ejderhaların düşman olmadığını tüm Viking köyüne kanıtlamaya çalışırken Dişsiz onu kurtarmak için sahaya iniyor.",
    "clipStartSec": 0.12,
    "clipEndSec": 186.3,
    "segmentCount": 26,
    "wordCount": 97,
    "keyExpressions": [
      {
        "en": "out of my way",
        "tr": "çekil yolumdan"
      },
      {
        "en": "not what we think",
        "tr": "sandığımız gibi değil"
      },
      {
        "en": "stop the fight",
        "tr": "dövüşü durdurmak"
      },
      {
        "en": "don't hurt him",
        "tr": "ona zarar verme"
      }
    ],
    "searchPreview": "Oh, it's hot. What is he doing? Hey, it's okay. It's okay. I'm not one of them. What's he thinking? Stop the fight. No, I need you all to see this. They're not what we think they are. We don't have to kill them. I said stop the fight! Out of my way! This way! Night Fury! All right, Toothless, let's go!",
    "timingPrecision": "segment"
  },
  {
    "id": "rm-ani-14",
    "youtubeId": "kPE7ZCGjw4o",
    "category": "animation",
    "level": "A2",
    "titleTr": "Grand Central İstasyonu'nda Yakalanış · Madagascar",
    "titleEn": "Madagascar — Caught in Grand Central Station",
    "sourceName": "Madagascar",
    "year": "2005",
    "accentLabel": "ABD Animasyon",
    "summaryTr": "Hayvanat bahçesinden kaçan Marty'yi Grand Central İstasyonu'nda bulan Alex, Gloria ve Melman, kurnaz penguenlerle birlikte polis tarafından kuşatılıyor.",
    "clipStartSec": 2.38,
    "clipEndSec": 222.26,
    "segmentCount": 86,
    "wordCount": 386,
    "keyExpressions": [
      {
        "en": "cute and cuddly",
        "tr": "sevimli ve sarılmalık"
      },
      {
        "en": "no harm, no foul",
        "tr": "zarar yoksa sorun da yok"
      },
      {
        "en": "what's the matter with",
        "tr": "neyi var, derdi ne"
      },
      {
        "en": "get a grip",
        "tr": "kendine gel, sakinleş"
      }
    ],
    "searchPreview": "Grand Central Station. It's grand and it's central! Hey, hey, just chill out. It's not that big of an emergency. Hey, hey! I'm a lion! Don't be like this! Lady, what is wrong with you?! Ow! Get a grip on yourselves, people! Bad kitty! Dang nabbit! I missed the express.",
    "timingPrecision": "segment"
  },
  {
    "id": "rm-ani-15",
    "youtubeId": "a_hsjTExzbw",
    "category": "animation",
    "level": "B1",
    "titleTr": "Süper Kötü Olmanın Farkı: Sunum! · Megamind",
    "titleEn": "Megamind — Making an Entrance (Presentation!)",
    "sourceName": "Megamind",
    "year": "2010",
    "accentLabel": "ABD Animasyon",
    "summaryTr": "Megamind, şehri tehdit eden Titan'ın karşısına unutulmaz bir sahne şovuyla çıkarak sıradan bir kötü ile süper kötü arasındaki farkı gösteriyor.",
    "clipStartSec": 7.04,
    "clipEndSec": 143.36,
    "segmentCount": 21,
    "wordCount": 113,
    "keyExpressions": [
      {
        "en": "what's the difference",
        "tr": "farkı ne"
      },
      {
        "en": "living a fantasy",
        "tr": "hayal dünyasında yaşamak"
      },
      {
        "en": "wake up",
        "tr": "uyanmak, gerçeği görmek"
      },
      {
        "en": "isn't big enough for",
        "tr": "... için yeterince büyük değil"
      }
    ],
    "searchPreview": "Please don't do this. I know there's still good in you, Hal. You're so naive, Roxy. You see the good in everybody even when it's not there. You're living a fantasy. There is no Easter Bunny, there is no Tooth Fairy, and there is no Queen of England! This is the real world, and you need to wake up!",
    "timingPrecision": "segment"
  },
  {
    "id": "rm-ani-16",
    "youtubeId": "B5goHV7tFnE",
    "category": "animation",
    "level": "A2",
    "titleTr": "Gru ve İkiz Kardeşi Dru · Çılgın Hırsız 3",
    "titleEn": "Despicable Me 3 — Gru and Dru Scene",
    "sourceName": "Despicable Me 3",
    "year": "2017",
    "accentLabel": "ABD Animasyon",
    "summaryTr": "Dru, ikiz kardeşi Gru'ya babalarının gizli kötü adam üssünü ve süper arabasını göstererek onu aile geleneğine döndürmeye çalışıyor.",
    "clipStartSec": 0.72,
    "clipEndSec": 166.2,
    "segmentCount": 40,
    "wordCount": 188,
    "keyExpressions": [
      {
        "en": "feast your eyes on",
        "tr": "gözlerin bayram etsin, şuna bak"
      },
      {
        "en": "prove him wrong",
        "tr": "onu haksız çıkarmak"
      },
      {
        "en": "take it for a spin",
        "tr": "deneme sürüşüne çıkarmak"
      },
      {
        "en": "end of story",
        "tr": "konu kapandı, o kadar"
      }
    ],
    "searchPreview": "Now feast your eyes on... Dad's Lair! Ta-da! Whoa, whoa, whoa. Wait, so our dad was a villain? No, no, not just a villain, but one of the greatest of all time. He was known as the Bald Terror. That's him? Our dad? He was so proud of you and what a great villain you were. Me? Not so much. To him, I was just a failure.",
    "timingPrecision": "segment"
  },
  {
    "id": "rm-ani-17",
    "youtubeId": "Kvz7Lc9n_cM",
    "category": "animation",
    "level": "A2",
    "titleTr": "Gizli Tarif Şarkısı · SüngerBob",
    "titleEn": "The SpongeBob Movie — Secret Formula Scene",
    "sourceName": "The SpongeBob Movie",
    "year": "2020",
    "accentLabel": "ABD Animasyon",
    "summaryTr": "SüngerBob'un ünlü gizli formülün gerçek malzemesini neşeli ve akılda kalıcı dizelerle anlattığı keyifli animasyon sekansı.",
    "clipStartSec": 5.84,
    "clipEndSec": 125.9,
    "segmentCount": 21,
    "wordCount": 171,
    "keyExpressions": [
      {
        "en": "steady hand",
        "tr": "sabit ve kararlı el"
      },
      {
        "en": "liquid gold",
        "tr": "sıvı altın"
      },
      {
        "en": "mixed together",
        "tr": "birbirine karıştırılmış"
      },
      {
        "en": "secret to the formula",
        "tr": "formülün sırrı"
      }
    ],
    "searchPreview": "A formula is something like a recipe. A recipe is something like a plan. With elements and measurements all mixed together by a steady hand. But careful you must be, or else you'll see it's a muddle in the mix—it is no soup! So... what's the one ingredient that turns this awesome sauce to liquid gold? I'll tell ya!",
    "timingPrecision": "segment"
  },
  {
    "id": "rm-ani-18",
    "youtubeId": "gpkncObsNqY",
    "category": "animation",
    "level": "A2",
    "titleTr": "Otel Transilvanya'ya Hoş Geldiniz · Hotel Transylvania",
    "titleEn": "Hotel Transylvania — Welcome to Hotel Transylvania",
    "sourceName": "Hotel Transylvania",
    "year": "2012",
    "accentLabel": "ABD Animasyon",
    "summaryTr": "Kont Drakula, kızı Mavis'in doğum günü için canavar dostlarını —Frankenstein, Kurt Adam Wayne ve Mumya Murray'yi— otel lobisinde karşılıyor.",
    "clipStartSec": 4.56,
    "clipEndSec": 216.44,
    "segmentCount": 80,
    "wordCount": 400,
    "keyExpressions": [
      {
        "en": "look forward to",
        "tr": "dört gözle beklemek"
      },
      {
        "en": "out of the shadows",
        "tr": "gölgelerden çıkmak"
      },
      {
        "en": "never gets old",
        "tr": "hiç eskimiyor"
      },
      {
        "en": "off the hook",
        "tr": "efsane, harika (günlük deyim)"
      }
    ],
    "searchPreview": "Welcome! To Hotel Transylvania! Human-free since 1898. Your safest destination. Take an itinerary. I have personally designed the spectacular schedule of events. All leading up to my daughter's birthday extravaganza. Have a blast until tomorrow! We always look forward to coming every year, Count.",
    "timingPrecision": "segment"
  },
  {
    "id": "rm-ani-19",
    "youtubeId": "mIGCgzqFR0s",
    "category": "animation",
    "level": "A2",
    "titleTr": "Bebek Şirketi Genel Merkezi · The Boss Baby",
    "titleEn": "The Boss Baby — BabyCo Headquarters Scene",
    "sourceName": "The Boss Baby",
    "year": "2017",
    "accentLabel": "ABD Animasyon",
    "summaryTr": "Patron Bebek, ağabeyi Tim'i emzik yardımıyla Bebek Şirketi'ne götürüyor ve bebeklerin dünyadaki sevgi payını yavru köpeklere karşı neden koruması gerektiğini açıklıyor.",
    "clipStartSec": 0.46,
    "clipEndSec": 280.5,
    "segmentCount": 112,
    "wordCount": 604,
    "keyExpressions": [
      {
        "en": "upper management",
        "tr": "üst yönetim"
      },
      {
        "en": "live up to",
        "tr": "beklentiye / efsaneye layık olmak"
      },
      {
        "en": "get a promotion",
        "tr": "terfi almak"
      },
      {
        "en": "in a crisis",
        "tr": "krizin ortasında olmak"
      }
    ],
    "searchPreview": "Paci, nuk-nuk, boo-boo, ba-ba, chupi, hushy baby, dudsy. It goes by many names, but through its power, you will know the truth. Come on, faster! Oh, wait! Oh... Aaaahhh! Help! Where are we? Welcome to Baby Corp. Whoa! No way! Like it, of course? Grab on! Relax. Relax. They can't see us or hear us.",
    "timingPrecision": "segment"
  },
  {
    "id": "rm-ani-20",
    "youtubeId": "pOz54-XkXbI",
    "category": "animation",
    "level": "A2",
    "titleTr": "Shaggy ve Scooby-Doo Nasıl Tanıştı? · Scoob!",
    "titleEn": "Scoob! — Shaggy Meets Scooby-Doo",
    "sourceName": "Scoob!",
    "year": "2020",
    "accentLabel": "ABD Animasyon",
    "summaryTr": "Sahilde tek başına sandviçini yerken sevimli bir köpekle karşılaşan küçük Shaggy, ona Scooby-Dooby-Doo adını vererek ömür boyu sürecek dostluğunu başlatıyor.",
    "clipStartSec": 0.42,
    "clipEndSec": 174.53,
    "segmentCount": 54,
    "wordCount": 232,
    "keyExpressions": [
      {
        "en": "make friends",
        "tr": "arkadaş edinmek"
      },
      {
        "en": "work on it",
        "tr": "üzerinde çalışmak"
      },
      {
        "en": "hanging out by myself",
        "tr": "tek başıma takılmak"
      },
      {
        "en": "coming through",
        "tr": "yol açın, geçiyorum"
      }
    ],
    "searchPreview": "Oh, hey, coming through! Whoa! Oh! Hey! Huh? Make friends. Check. Nice to meet you, Shelley and Sandy. How was your day? Oh, you want me to start? How polite, Sandy. Well, I told my mom I was meeting my pals at the beach. So if she asks, this technically counts as a play date. But it's all good.",
    "timingPrecision": "segment"
  },
  {
    "id": "rm-ani-21",
    "youtubeId": "e-P5IFTqB98",
    "category": "animation",
    "level": "B2",
    "titleTr": "Kara Delikler: Doğumdan Ölüme · Kurzgesagt",
    "titleEn": "Kurzgesagt — Black Holes Explained: From Birth to Death",
    "sourceName": "Kurzgesagt – In a Nutshell",
    "year": "2015",
    "accentLabel": "Bilim Animasyon",
    "summaryTr": "Dev yıldızların çöküşünden olay ufkuna, tekillikten Hawking radyasyonuna kadar kara deliklerin tüm yaşam döngüsünü berrak bir İngilizceyle anlatan tam bölüm.",
    "clipStartSec": 0.52,
    "clipEndSec": 337.68,
    "segmentCount": 75,
    "wordCount": 1023,
    "keyExpressions": [
      {
        "en": "event horizon",
        "tr": "olay ufku"
      },
      {
        "en": "delicate balance",
        "tr": "hassas denge"
      },
      {
        "en": "as a rule of thumb",
        "tr": "genel kural olarak"
      },
      {
        "en": "nuclear fusion",
        "tr": "nükleer füzyon"
      }
    ],
    "searchPreview": "Black holes are one of the strangest things in existence. They don't seem to make any sense at all. Where do they come from? And what happens if you fall into one? Stars are incredibly massive collections of mostly hydrogen atoms that collapse from enormous gas clouds under their own gravity.",
    "timingPrecision": "segment"
  },
  {
    "id": "rm-ani-22",
    "youtubeId": "A9fQPzZ1-hg",
    "category": "animation",
    "level": "B2",
    "titleTr": "Berlin Duvarı'nın Yükselişi ve Yıkılışı · TED-Ed",
    "titleEn": "TED-Ed — The Rise and Fall of the Berlin Wall",
    "sourceName": "TED-Ed",
    "year": "2019",
    "accentLabel": "ABD Eğitim Animasyon",
    "summaryTr": "1961'de şehri ikiye bölen dikenli tellerden 1989'da duvarın yıkılışına dek Berlin Duvarı'nın tarihini zengin akademik İngilizceyle aktaran tam TED-Ed bölümü.",
    "clipStartSec": 5.72,
    "clipEndSec": 369.18,
    "segmentCount": 64,
    "wordCount": 888,
    "keyExpressions": [
      {
        "en": "at odds over",
        "tr": "bir konuda ters düşmek"
      },
      {
        "en": "Iron Curtain",
        "tr": "Demir Perde"
      },
      {
        "en": "defuse tension",
        "tr": "gerilimi düşürmek"
      },
      {
        "en": "impede freedom",
        "tr": "özgürlüğü engellemek"
      }
    ],
    "searchPreview": "In the early hours of August 13, 1961, East German construction workers, flanked by soldiers and police, Began tearing up streets and erecting barriers throughout the city of Berlin and its surroundings. This night marked the beginning of one of history's most infamous dividing lines, the Berlin Wall.",
    "timingPrecision": "segment"
  },
  {
    "id": "rm-ani-23",
    "youtubeId": "p7HKvqRI_Bo",
    "category": "animation",
    "level": "B2",
    "titleTr": "Borsa Nasıl Çalışır? · TED-Ed",
    "titleEn": "TED-Ed — How Does the Stock Market Work?",
    "sourceName": "TED-Ed",
    "year": "2018",
    "accentLabel": "ABD Eğitim Animasyon",
    "summaryTr": "1600'lerdeki ilk hisse satışlarından modern halka arza (IPO), arz-talep dengesinden uzun vadeli yatırıma dek borsanın işleyişini anlatan tam eğitim bölümü.",
    "clipStartSec": 6.88,
    "clipEndSec": 248.8,
    "segmentCount": 45,
    "wordCount": 632,
    "keyExpressions": [
      {
        "en": "supply and demand",
        "tr": "arz ve talep"
      },
      {
        "en": "long-term investing",
        "tr": "uzun vadeli yatırım"
      },
      {
        "en": "market value",
        "tr": "piyasa değeri"
      },
      {
        "en": "in exchange for",
        "tr": "karşılığında"
      }
    ],
    "searchPreview": "In the 1600s, the Dutch East India Company employed hundreds of ships to trade gold, porcelain, spices and silks around the globe. But running this massive operation wasn't cheap. In order to fund their expensive voyages, the company turned to private citizens, individuals who could invest money to support the trip In",
    "timingPrecision": "segment"
  },
  {
    "id": "rm-talk-jobs",
    "youtubeId": "UF8uR6Z6KLc",
    "category": "talk",
    "level": "B2",
    "titleTr": "Steve Jobs · Stanford Mezuniyet Konuşması",
    "titleEn": "Steve Jobs — 2005 Stanford Commencement Address (Full)",
    "sourceName": "Steve Jobs · Stanford",
    "year": "2005",
    "accentLabel": "ABD Hitabet",
    "summaryTr": "Steve Jobs'un 'Noktaları Birleştirmek', 'Sevgi ve Kayıp' ve 'Ölüm / Aç Kal, Budala Kal' bölümlerinden oluşan 15 dakikalık kesintisiz efsanevi konuşması.",
    "clipStartSec": 1,
    "clipEndSec": 877.71,
    "segmentCount": 176,
    "wordCount": 2267,
    "keyExpressions": [
      {
        "en": "connect the dots",
        "tr": "noktaları birleştirmek"
      },
      {
        "en": "don't settle",
        "tr": "yetinmeyin, razı olmayın"
      },
      {
        "en": "stay hungry, stay foolish",
        "tr": "aç kal, çılgın kal"
      },
      {
        "en": "dropped out of",
        "tr": "okulu yarıda bırakmak"
      }
    ],
    "searchPreview": "I am honored to be with you today for your commencement from one of the finest universities in the world. Truth be told. I never graduated from college and this is the closest I've ever gotten to a college graduation. Today I want to tell you three stories from my life. That's it. No big deal. Just three stories.",
    "timingPrecision": "segment"
  },
  {
    "id": "rm-tlk-01",
    "youtubeId": "ad_higXixRA",
    "category": "talk",
    "level": "B1",
    "titleTr": "Bill Gates Market Fiyatlarını Tahmin Ediyor · Ellen",
    "titleEn": "Bill Gates Guesses Grocery Store Prices on Ellen",
    "sourceName": "Bill Gates · The Ellen Show",
    "year": "2018",
    "accentLabel": "ABD Röportaj",
    "summaryTr": "Milyarder Bill Gates, Ellen DeGeneres'in programında deterjan kapsülünden diş ipine günlük market ürünlerinin fiyatlarını tahmin etmeye çalışıyor.",
    "clipStartSec": 0.36,
    "clipEndSec": 240.53,
    "segmentCount": 89,
    "wordCount": 427,
    "keyExpressions": [
      {
        "en": "within a dollar",
        "tr": "bir dolarlık farkla"
      },
      {
        "en": "what a bargain",
        "tr": "ne büyük fırsat, çok ucuz"
      },
      {
        "en": "do laundry",
        "tr": "çamaşır yıkamak"
      },
      {
        "en": "student loans",
        "tr": "öğrenci kredileri"
      }
    ],
    "searchPreview": "All right, we're going to test your knowledge of some everyday items that you get at the supermarket. When's the last time that you have been at a supermarket? Long time ago. Okay. All right, this will be interesting.",
    "timingPrecision": "segment"
  },
  {
    "id": "rm-nws-01",
    "youtubeId": "K64wRD8eaus",
    "category": "news",
    "level": "B2",
    "titleTr": "Titanik'te Neden Yeterli Filika Yoktu? · Vox",
    "titleEn": "Vox — Why the Titanic Didn't Have Enough Lifeboats",
    "sourceName": "Vox",
    "year": "2020",
    "accentLabel": "ABD Belgesel",
    "summaryTr": "1894 denizcilik yasaları, su geçirmez bölme duvarları, Marconi telsiz devrimi ve SOLAS sözleşmesi üzerinden Titanik'in mühendislik hikâyesini anlatan tam Vox belgeseli.",
    "clipStartSec": 0.44,
    "clipEndSec": 484,
    "segmentCount": 92,
    "wordCount": 1297,
    "keyExpressions": [
      {
        "en": "stay afloat",
        "tr": "su üstünde kalmak, batmamak"
      },
      {
        "en": "watertight compartments",
        "tr": "su geçirmez bölmeler"
      },
      {
        "en": "distress signal",
        "tr": "imdat sinyali"
      },
      {
        "en": "a thing of the past",
        "tr": "tarihe karışmış bir şey"
      }
    ],
    "searchPreview": "There's this moment in James Cameron's 1997 blockbuster Titanic, where Kate Winslet's character, Rose, notices something about the lifeboats that ends up Being kind of important. To which Victor Garber, who played Titanic's architect Thomas Andrews, responds in a flawless Irish accent.",
    "timingPrecision": "segment"
  },
  {
    "id": "rm-nws-02",
    "youtubeId": "HLxvq_M4218",
    "category": "news",
    "level": "B2",
    "titleTr": "Einstein'ı Ünlü Yapan Güneş Tutulması Fotoğrafı · Vox",
    "titleEn": "Vox — The Eclipse Photo That Made Einstein Famous",
    "sourceName": "Vox",
    "year": "2017",
    "accentLabel": "ABD Belgesel",
    "summaryTr": "1919 tam güneş tutulması sırasında Arthur Eddington'ın çektiği fotoğrafın genel göreliliği nasıl kanıtladığını ve Einstein'ı bir gecede dünya ünlüsü yaptığını anlatan tam belgesel.",
    "clipStartSec": 1.06,
    "clipEndSec": 327.28,
    "segmentCount": 62,
    "wordCount": 902,
    "keyExpressions": [
      {
        "en": "total solar eclipse",
        "tr": "tam güneş tutulması"
      },
      {
        "en": "general relativity",
        "tr": "genel görelilik"
      },
      {
        "en": "laid the foundation",
        "tr": "temelini atmak"
      },
      {
        "en": "right place at the right time",
        "tr": "doğru zamanda doğru yerde"
      }
    ],
    "searchPreview": "There's only one way to see the stars while the sun is out, and that's during a total solar eclipse. You have to be at the right place at the right time, under a clear sky, Standing somewhere along the narrow path where the moon aligns perfectly between the sun and the earth.",
    "timingPrecision": "segment"
  },
  {
    "id": "rm-nws-03",
    "youtubeId": "QTA8j5wSTx4",
    "category": "news",
    "level": "C1",
    "titleTr": "Napolyon'un Ceketindeki Gizli El Pozu · Vox",
    "titleEn": "Vox — Napoleon's Missing Hand, Explained",
    "sourceName": "Vox",
    "year": "2020",
    "accentLabel": "ABD Belgesel",
    "summaryTr": "Antik Yunan hatiplerinden 1812 Jacques-Louis David portresine ve erken dönem fotoğrafçılığına dek Napolyon'un ünlü 'ceket içi el' pozunun şaşırtıcı tarihi.",
    "clipStartSec": 0.76,
    "clipEndSec": 501.32,
    "segmentCount": 105,
    "wordCount": 1289,
    "keyExpressions": [
      {
        "en": "strike a pose",
        "tr": "poz vermek"
      },
      {
        "en": "roll the clock back",
        "tr": "zamanı geri sarmak"
      },
      {
        "en": "public image",
        "tr": "kamuoyu imajı"
      },
      {
        "en": "at all costs",
        "tr": "ne pahasına olursa olsun"
      }
    ],
    "searchPreview": "Okay, I read this book back in grade school. The title says it all. Dear Napoleon, I know you're dead, but it's about a kid who writes letters to Napoleon Bonaparte, Who is of course dead. The cover design is classic 90s chapter book, and shows something the main character is obsessed with.",
    "timingPrecision": "segment"
  },
  {
    "id": "rm-nws-04",
    "youtubeId": "HooZ84rpovQ",
    "category": "news",
    "level": "C1",
    "titleTr": "Akdeniz'in Kuruyup Yeniden Dolduğu Gün · PBS Eons",
    "titleEn": "PBS Eons — That Time the Mediterranean Sea Disappeared",
    "sourceName": "PBS Eons",
    "year": "2019",
    "accentLabel": "ABD Bilim Belgesel",
    "summaryTr": "Milyonlarca yıl önce Cebelitarık Boğazı'nın kapanmasıyla Akdeniz'in dev bir tuz çölüne dönüşmesini, ada devliğini ve Zankliyen Tufanı'nı anlatan 12 dakikalık tam belgesel.",
    "clipStartSec": 1.64,
    "clipEndSec": 661.74,
    "segmentCount": 132,
    "wordCount": 1994,
    "keyExpressions": [
      {
        "en": "insular gigantism",
        "tr": "ada devleşmesi"
      },
      {
        "en": "evaporate",
        "tr": "buharlaşmak"
      },
      {
        "en": "for one thing",
        "tr": "her şeyden önce, bir kere"
      },
      {
        "en": "out of sight",
        "tr": "gözden uzak, görünmez"
      }
    ],
    "searchPreview": "In 2011, paleontologists working on the Spanish island of Menorca announced the discovery of some very odd fossils. They were the bones of a rabbit, but it wasn't like any rabbit you've ever seen. For one thing, this bunny was a giant, up to six times heavier than your average cotton tail.",
    "timingPrecision": "segment"
  }
];
