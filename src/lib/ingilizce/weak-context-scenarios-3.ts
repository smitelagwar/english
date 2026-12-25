import type { WeakContextThemeProfile } from "./weak-context-scenario-types";

/**
 * Kategoriler 7–9 (Senaryo 55–81):
 * 7. İş Hayatı, Kariyer ve Kurumsal İletişim (55–63)
 * 8. Sağlık, Spor ve Acil Durumlar (64–72)
 * 9. Resmi İşler, Kampüs ve Eğitim (73–81)
 *
 * %100 doğal, B1–C1 düzeyinde, Amerikan İngilizcesi (US English).
 */
export const WEAK_CONTEXT_SCENARIOS_3: readonly WeakContextThemeProfile[] = [
  // =========================================================================
  // 7. İŞ HAYATI, KARİYER VE KURUMSAL İLETİŞİM (55–63)
  // =========================================================================
  {
    id: "sc-job-interview",
    categoryId: "work-career",
    titleTr: 'İş Mülakatı ve "Tell Me About Yourself"',
    titleEn: "Job Interview and Behavioral Questions",
    shortLabelTr: "İş Mülakatı",
    register: "professional",
    keywords: [
      "interview", "resume", "experience", "role", "hiring", "manager", "team",
      "impact", "project", "challenge", "strength", "candidate", "culture",
      "company", "position", "career", "background", "skill", "question", "lead",
    ],
    openers: [
      {
        en: "When the hiring manager opened with 'Tell me about yourself,' I skipped reciting my resume chronologically and instead connected my last two projects directly to the problem her team was trying to solve.",
        tr: "İşe alım yöneticisi 'Bana biraz kendinden bahset' diye açılış yaptığında, özgeçmişimi kronolojik olarak ezberden okumak yerine son iki projemi doğrudan ekibinin çözmeye çalıştığı soruna bağladım.",
      },
      {
        en: "Strong behavioral interviews rarely hinge on sounding flawless; they depend on walking clearly through a messy real-world setback, the trade-offs you weighed, and the measurable outcome you delivered.",
        tr: "Güçlü davranışsal mülakatlar nadiren kusursuz görünmeye bağlıdır; karmaşık bir gerçek hayat aksiliğini, tarttığınız ödünleşimleri ve ortaya koyduğunuz ölçülebilir sonucu net biçimde anlatmanıza dayanır.",
      },
    ],
    storyBeats: [
      {
        en: "During the technical follow-up, I paused for five seconds to structure my thoughts out loud instead of rushing into a half-baked answer just to fill the silence.",
        tr: "Teknik devam sorusunda, yalnızca sessizliği doldurmak için yarım yamalak bir yanıta atlamak yerine düşüncelerimi sesli olarak yapılandırmak için beş saniye duraksadım.",
      },
      {
        en: "When they turned the floor over to me, I asked what separated an average performer from an exceptional one during the first ninety days in the role.",
        tr: "Sözü bana bıraktıklarında, bu pozisyondaki ilk doksan günde ortalama bir çalışanı olağanüstü bir çalışandan neyin ayırdığını sordum.",
      },
    ],
    leadIns: [
      { enPrefix: "Midway through the final-round job interview, ", trPrefix: "Son tur iş mülakatının ortasında " },
      { enPrefix: "While answering the hiring panel's toughest behavioral question, ", trPrefix: "İşe alım komitesinin en zorlu davranışsal sorusunu yanıtlarken " },
    ],
    closings: [
      {
        en: "Sending a concise thank-you note that referenced one specific challenge from our conversation kept the exchange warm without sounding rehearsed.",
        tr: "Görüşmemizdeki somut bir zorluğa değinen kısa bir teşekkür e-postası göndermek, ezberlenmiş gibi durmadan iletişimi sıcak tuttu.",
      },
      {
        en: "Even before the recruiter called back with an offer, I knew the interview had worked both ways—I had learned enough to be genuinely excited about joining.",
        tr: "İşe alım uzmanı teklifle geri aramadan önce bile mülakatın iki taraflı işlediğini biliyordum; ekibe katılmak için gerçekten heyecanlanacak kadar çok şey öğrenmiştim.",
      },
    ],
  },
  {
    id: "sc-salary-negotiation",
    categoryId: "work-career",
    titleTr: "Maaş ve Teklif Pazarlığı",
    titleEn: "Negotiating Salary, Equity, and Benefits",
    shortLabelTr: "Maaş Pazarlığı",
    register: "professional",
    keywords: [
      "salary", "offer", "compensation", "equity", "bonus", "benefits", "negotiate",
      "counteroffer", "market", "range", "base", "recruiter", "package", "raise",
      "review", "value", "budget", "sign-on", "terms", "career",
    ],
    openers: [
      {
        en: "Even when you are thrilled to receive a written job offer, taking twenty-four hours to review the full compensation package—base salary, bonus, health coverage, and PTO—is completely standard in the US.",
        tr: "Yazılı bir iş teklifi aldığınızda çok heyecanlansanız bile, taban maaş, prim, sağlık sigortası ve ücretli izin dahil tüm paketi incelemek için yirmi dört saat istemek ABD'de tamamen standarttır.",
      },
      {
        en: "Rather than framing my counteroffer around personal expenses, I anchored the conversation in current market benchmarks and the specific revenue impact I had driven in similar roles.",
        tr: "Karşı teklifimi kişisel harcamalarıma dayandırmak yerine, konuşmayı güncel piyasa verilerine ve benzer rollerde yarattığım somut gelir etkisine dayandırdım.",
      },
    ],
    storyBeats: [
      {
        en: "The recruiter explained that the base salary band was tightly capped, so I asked whether we could bridge the gap with a sign-on bonus and an earlier six-month performance review.",
        tr: "İşe alım uzmanı taban maaş bandının kesin bir tavanı olduğunu açıklayınca, aradaki farkı işe başlama primi ve altıncı ayda erken performans değerlendirmesiyle kapatıp kapatamayacağımızı sordum.",
      },
      {
        en: "Keeping my tone collaborative and appreciative made it clear that I genuinely wanted to join the team—I simply wanted the package to reflect the scope of the job.",
        tr: "Üslubumu işbirlikçi ve takdir edici tutmak, ekibe gerçekten katılmak istediğimi açıkça gösterdi; yalnızca paketin işin kapsamını yansıtmasını istiyordum.",
      },
    ],
    leadIns: [
      { enPrefix: "While discussing the written offer with the recruiter, ", trPrefix: "İşe alım uzmanıyla yazılı teklifi görüşürken " },
      { enPrefix: "Before accepting the final compensation package, ", trPrefix: "Nihai ücret ve yan haklar paketini kabul etmeden önce " },
    ],
    closings: [
      {
        en: "One calm ten-minute phone call added eight thousand dollars to my first-year package without creating a trace of tension before day one.",
        tr: "Sakin geçen on dakikalık tek bir telefon görüşmesi, daha ilk günden önce en ufak bir gerginlik yaratmadan ilk yıl paketime sekiz bin dolar ekledi.",
      },
      {
        en: "Asking thoughtfully for what your skills are worth never costs you a serious offer—it usually signals that you know how to advocate professionally.",
        tr: "Becerilerinizin karşılığını ölçülü biçimde istemek ciddi bir teklifi asla kaybettirmez; aksine profesyonelce hak savunabildiğinizi gösterir.",
      },
    ],
  },
  {
    id: "sc-daily-standup",
    categoryId: "work-career",
    titleTr: "Ekip Toplantısı ve Daily Standup",
    titleEn: "Running a Crisp Daily Standup Update",
    shortLabelTr: "Ekip Toplantısı",
    register: "professional",
    keywords: [
      "standup", "meeting", "update", "blocker", "sprint", "priority", "deploy",
      "review", "sync", "agenda", "ticket", "deadline", "handoff", "team",
      "collaborate", "progress", "status", "launch", "task", "workflow",
    ],
    openers: [
      {
        en: "In a fifteen-minute morning standup with twelve people on the call, the most appreciated updates skip every tiny detail and immediately surface what shipped, what is next, and where you are blocked.",
        tr: "On iki kişinin katıldığı on beş dakikalık sabah toplantısında en takdir edilen güncellemeler her ufak ayrıntıyı atlayıp doğrudan neyin tamamlandığını, sırada ne olduğunu ve nerede tıkandığınızı söyler.",
      },
      {
        en: "When two engineers began diving into a thorny database bug during standup, the tech lead gently suggested taking the deep dive offline right after the call so the rest of the team could get back to work.",
        tr: "İki mühendis günlük toplantıda çetrefilli bir veritabanı hatasının derinine inmeye başlayınca, teknik lider ekibin geri kalanının işine dönebilmesi için detaylı incelemeyi görüşme sonrasında ayrı yapmayı nazikçe önerdi.",
      },
    ],
    storyBeats: [
      {
        en: "Flagging a missing API credential early on Tuesday morning saved three teammates from sitting idle until Thursday afternoon.",
        tr: "Salı sabahı erkenden eksik bir API erişim bilgisini bildirmek, üç ekip arkadaşının Perşembe öğleden sonraya kadar boşta beklemesini önledi.",
      },
      {
        en: "I also dropped a quick three-bullet summary in the team Slack channel so colleagues in European and West Coast time zones stayed aligned without another meeting.",
        tr: "Ayrıca Avrupa ve Batı Yakası saat dilimlerindeki iş arkadaşlarının yeni bir toplantıya gerek kalmadan aynı sayfada kalması için ekip Slack kanalına üç maddelik kısa bir özet bıraktım.",
      },
    ],
    leadIns: [
      { enPrefix: "During our ten-o'clock morning standup on Zoom, ", trPrefix: "Zoom'daki saat on sabah toplantımız sırasında " },
      { enPrefix: "Before wrapping up the weekly product sync, ", trPrefix: "Haftalık ürün eşgüdüm toplantısını kapatmadan önce " },
    ],
    closings: [
      {
        en: "Crisp communication in short daily check-ins quietly prevents far more emergencies than heroic late-night rescues ever could.",
        tr: "Kısa günlük eşgüdümlerdeki net iletişim, kahramanca gece yarısı kurtarmalarının önleyebileceğinden çok daha fazla acil durumu sessizce engeller.",
      },
      {
        en: "Finishing three minutes early with clear owners for every follow-up item is the gold standard of a well-run meeting.",
        tr: "Her takip maddesinin net sorumlusu belirlenmiş halde toplantıyı üç dakika erken bitirmek, iyi yönetilen bir toplantının altın standardıdır.",
      },
    ],
  },
  {
    id: "sc-missed-deadline",
    categoryId: "work-career",
    titleTr: "Geciken Teslimat ve Yöneticiyle Şeffaf Konuşma",
    titleEn: "Flagging a Slipping Deadline Professionally",
    shortLabelTr: "Geciken Teslimat",
    register: "professional",
    keywords: [
      "deadline", "delay", "schedule", "manager", "scope", "priority", "risk",
      "transparent", "accountable", "timeline", "client", "deliverable", "plan",
      "tradeoff", "estimate", "communicate", "buffer", "quality", "solution", "slip",
    ],
    openers: [
      {
        en: "The worst time to tell your manager a deliverable is going to slip is four o'clock on the day it is due; raising a yellow flag forty-eight hours early turns a crisis into a manageable trade-off.",
        tr: "Yöneticinize bir teslimatın gecikeceğini söylemek için en kötü zaman teslim gününün saat dördüdür; kırk sekiz saat önceden sarı bayrak kaldırmak bir krizi yönetilebilir bir ödünleşime dönüştürür.",
      },
      {
        en: "Instead of walking into my manager's office with vague excuses, I brought two concrete options: ship the core feature on Friday without the polish pass, or push the full release cleanly to Tuesday.",
        tr: "Yöneticimin odasına muğlak bahanelerle girmek yerine iki somut seçenekle gittim: temel özelliği ince cilası olmadan Cuma yayınlamak ya da tam sürümü temiz biçimde Salı gününe ertelemek.",
      },
    ],
    storyBeats: [
      {
        en: "I owned the part of the estimate I had misjudged without pointing fingers at another department, then laid out exactly how we would protect the client demo.",
        tr: "Başka bir departmanı suçlamadan yanlış öngördüğüm tahmin kısmının sorumluluğunu üstlendim ve müşteri demosunu tam olarak nasıl koruyacağımızı ortaya koydum.",
      },
      {
        en: "She appreciated the heads-up immediately and helped trim two low-impact requirements from the sprint so quality did not have to suffer.",
        tr: "Erken uyarımı hemen takdir etti ve kaliteden ödün vermemek için sprint'ten düşük etkili iki gereksinimi çıkarmama yardımcı oldu.",
      },
    ],
    leadIns: [
      { enPrefix: "While flagging a potential timeline slip to my manager, ", trPrefix: "Yöneticime olası bir takvim kaymasını bildirirken " },
      { enPrefix: "Once it became clear the original deadline was unrealistic, ", trPrefix: "İlk teslim tarihinin gerçekçi olmadığı netleştikten sonra " },
    ],
    closings: [
      {
        en: "Leaders rarely punish honest early warnings, because surprises—not occasional delays—are what actually erode trust on a team.",
        tr: "Liderler dürüst erken uyarıları nadiren cezalandırır; çünkü bir ekipte güveni asıl aşındıran şey ara sıra yaşanan gecikmeler değil, son dakika sürprizleridir.",
      },
      {
        en: "Delivering the revised scope cleanly on Tuesday morning ended up strengthening our credibility far more than rushing out buggy work would have.",
        tr: "Güncellenen kapsamı Salı sabahı temiz biçimde teslim etmek, hatalı bir işi aceleyle çıkarmaktan çok daha fazla itibarımızı güçlendirdi.",
      },
    ],
  },
  {
    id: "sc-pto-remote-request",
    categoryId: "work-career",
    titleTr: "İzin (PTO) ve Uzaktan Çalışma Talebi",
    titleEn: "Requesting PTO and Flexible Remote Days",
    shortLabelTr: "İzin & Uzaktan Çalışma",
    register: "professional",
    keywords: [
      "pto", "vacation", "leave", "remote", "hybrid", "coverage", "handoff",
      "schedule", "approve", "calendar", "time", "off", "balance", "travel",
      "timezone", "flexibility", "policy", "office", "boundary", "team",
    ],
    openers: [
      {
        en: "Asking for two weeks of PTO to visit family abroad goes much more smoothly when you give a month's notice and attach a crisp coverage plan showing who owns each recurring task.",
        tr: "Yurt dışındaki ailenizi ziyaret etmek için iki hafta ücretli izin istemek, bir ay önceden haber verip her düzenli görevi kimin üstleneceğini gösteren net bir devir planı eklediğinizde çok daha sorunsuz ilerler.",
      },
      {
        en: "When I asked to work remotely for a few days around Thanksgiving, I made sure to confirm my core overlap hours and check that no in-person client workshops were scheduled that week.",
        tr: "Şükran Günü civarında birkaç gün uzaktan çalışma izni isterken, ekiple çakışan temel mesai saatlerimi teyit ettim ve o hafta yüz yüze müşteri atölyesi planlanmadığından emin oldum.",
      },
    ],
    storyBeats: [
      {
        en: "Before logging off for vacation, I documented every open link in a shared handoff doc and set an out-of-office reply pointing urgent questions straight to my backup.",
        tr: "Tatil için çıkış yapmadan önce açık kalan tüm bağlantıları ortak bir devir belgesinde topladım ve acil soruları doğrudan yedek arkadaşıma yönlendiren bir ofis dışı yanıtı ayarladım.",
      },
      {
        en: "My manager actually encouraged me to mute work notifications completely during the trip, reminding me that half-resting while checking Slack helps nobody.",
        tr: "Yöneticim seyahat boyunca iş bildirimlerini tamamen sessize almam için beni özellikle teşvik etti ve Slack'e bakarak yarım yamalak dinlenmenin kimseye faydası olmadığını hatırlattı.",
      },
    ],
    leadIns: [
      { enPrefix: "While coordinating my upcoming PTO handoff with the team, ", trPrefix: "Yaklaşan iznimin iş devrini ekiple koordine ederken " },
      { enPrefix: "Before submitting a remote-work request for next month, ", trPrefix: "Gelecek ay için uzaktan çalışma talebi göndermeden önce " },
    ],
    closings: [
      {
        en: "Coming back genuinely recharged—without a pile of missed fires waiting in your inbox—makes proactive handoffs worth every minute.",
        tr: "Gelen kutunuzda birikmiş krizler olmadan gerçekten dinlenmiş biçimde işe dönmek, önden yapılan devir hazırlığının her dakikasına değer.",
      },
      {
        en: "Healthy boundaries around time off start with treating your own PTO as normal rather than apologizing for taking it.",
        tr: "İzin konusunda sağlıklı sınırlar, kendi ücretli izninizi kullanmak için özür dilemek yerine bunu son derece doğal görmekle başlar.",
      },
    ],
  },
  {
    id: "sc-new-hire-onboarding",
    categoryId: "work-career",
    titleTr: "Yeni İşte İlk Hafta ve Oryantasyon",
    titleEn: "Surviving and Thriving in Your First Week",
    shortLabelTr: "Yeni İşte İlk Hafta",
    register: "professional",
    keywords: [
      "onboarding", "new", "hire", "mentor", "buddy", "access", "tool", "culture",
      "acronym", "context", "listen", "note", "coffee", "chat", "expectation",
      "first", "week", "team", "learn", "ramp",
    ],
    openers: [
      {
        en: "Your first week at a new American company feels like drinking from a firehose of internal acronyms, Slack channels, and IT setup tickets—and nobody expects you to memorize all of it by Friday.",
        tr: "Yeni bir Amerikan şirketindeki ilk haftanız şirket içi kısaltmalar, Slack kanalları ve bilişim kurulum taleplerinden oluşan bir bilgi seli gibi hissettirir ve kimse Cuma'ya kadar hepsini ezberlemenizi beklemez.",
      },
      {
        en: "Setting up short fifteen-minute intro chats with teammates from adjacent departments gave me far more real context than reading forty pages of outdated onboarding slides.",
        tr: "Komşu departmanlardaki iş arkadaşlarıyla on beşer dakikalık kısa tanışma sohbetleri ayarlamak, bana kırk sayfalık eskimiş oryantasyon sunumu okumaktan çok daha gerçek bir bağlam kazandırdı.",
      },
    ],
    storyBeats: [
      {
        en: "Whenever someone threw around an unfamiliar internal nickname for a legacy system, I asked right away and jotted it down in my personal glossary instead of nodding politely.",
        tr: "Biri eski bir sistem için bilmediğim bir şirket içi takma ad kullandığında, kibarca başımı sallamak yerine hemen sorup kişisel sözlüğüme not ettim.",
      },
      {
        en: "My onboarding buddy also walked me through the unwritten norms—like which decisions need a formal doc and which ones can be settled with a two-sentence message.",
        tr: "Oryantasyon rehberim bana yazılı olmayan kuralları da anlattı: hangi kararların resmi belge gerektirdiğini, hangilerinin iki cümlelik bir mesajla çözülebileceğini öğrendim.",
      },
    ],
    leadIns: [
      { enPrefix: "During my first-week onboarding chats across the team, ", trPrefix: "Ekip genelindeki ilk hafta oryantasyon sohbetlerim sırasında " },
      { enPrefix: "As I ramped up on the company's tools and workflows, ", trPrefix: "Şirketin araçlarına ve iş akışlarına alışırken " },
    ],
    closings: [
      {
        en: "Being curious, taking clean notes, and shipping one tiny helpful improvement in week two builds immediate momentum.",
        tr: "Meraklı olmak, düzenli not tutmak ve ikinci haftada küçük ama faydalı bir iyileştirme ortaya koymak anında ivme kazandırır.",
      },
      {
        en: "Every single veteran on the team once sat in the exact same chair wondering which channel to post their first question in.",
        tr: "Ekipteki her kıdemli çalışan bir zamanlar aynı koltukta oturup ilk sorusunu hangi kanala yazacağını düşünmüştü.",
      },
    ],
  },
  {
    id: "sc-constructive-feedback",
    categoryId: "work-career",
    titleTr: "Yapıcı Geri Bildirim Verme ve Alma",
    titleEn: "Giving and Receiving Constructive Feedback",
    shortLabelTr: "Yapıcı Geri Bildirim",
    register: "professional",
    keywords: [
      "feedback", "constructive", "review", "improve", "specific", "behavior",
      "defensive", "growth", "coach", "clarity", "direct", "kind", "example",
      "blindspot", "listen", "colleague", "performance", "trust", "habit", "one-on-one",
    ],
    openers: [
      {
        en: "Giving tough feedback to a peer works best when you stay private, focus strictly on one observable habit rather than their personality, and explain the concrete effect on the shared project.",
        tr: "Bir iş arkadaşına zorlu bir geri bildirim vermek; özelde kaldığınızda, kişiliğine değil yalnızca gözlemlenebilir bir alışkanlığa odaklandığınızda ve ortak proje üzerindeki somut etkisini açıkladığınızda en iyi sonucu verir.",
      },
      {
        en: "Receiving blunt criticism without immediately getting defensive takes real practice, yet pausing to ask 'Can you give me an example so I can fix it?' transforms the whole conversation.",
        tr: "Açık sözlü bir eleştiriyi hemen savunmaya geçmeden karşılamak ciddi bir pratik ister; ancak durup 'Düzeltebilmem için bir örnek verebilir misin?' diye sormak tüm konuşmayı dönüştürür.",
      },
    ],
    storyBeats: [
      {
        en: "During our quarterly one-on-one, my lead pointed out that my presentations buried the main recommendation on slide nine instead of leading with the conclusion up front.",
        tr: "Üç aylık birebir görüşmemizde ekip liderim, sunumlarımda ana öneriyi baştan vermek yerine dokuzuncu slayta gömdüğümü belirtti.",
      },
      {
        en: "She balanced the critique with genuine recognition for how well I had handled a tricky client escalation, which made the coaching feel fair and grounded.",
        tr: "Eleştiriyi, zorlu bir müşteri krizini ne kadar iyi yönettiğime dair samimi bir takdirle dengelemesi, koçluğun adil ve ayakları yere basan biçimde hissettirmesini sağladı.",
      },
    ],
    leadIns: [
      { enPrefix: "During a candid one-on-one feedback conversation, ", trPrefix: "Samimi bir birebir geri bildirim görüşmesi sırasında " },
      { enPrefix: "While reflecting on a colleague's constructive critique, ", trPrefix: "Bir iş arkadaşının yapıcı eleştirisi üzerine düşünürken " },
    ],
    closings: [
      {
        en: "The teams that grow fastest are rarely the ones where everyone avoids awkward truths—they are the ones where honesty feels safe.",
        tr: "En hızlı gelişen ekipler nadiren herkesin rahatsız edici gerçeklerden kaçındığı ekiplerdir; dürüstlüğün güvenli hissettirdiği ekiplerdir.",
      },
      {
        en: "Applying one clear piece of feedback in your very next meeting shows people that investing time in coaching you actually pays off.",
        tr: "Net bir geri bildirimi hemen bir sonraki toplantıda uygulamak, insanlara size koçluk yapmak için harcadıkları zamanın gerçekten karşılık bulduğunu gösterir.",
      },
    ],
  },
  {
    id: "sc-conference-networking",
    categoryId: "work-career",
    titleTr: "Konferans ve Sektör Etkinliğinde Tanışma",
    titleEn: "Networking Naturally at a Conference",
    shortLabelTr: "Konferans & Networking",
    register: "professional",
    keywords: [
      "conference", "networking", "panel", "speaker", "badge", "booth", "industry",
      "connect", "linkedin", "follow-up", "insight", "session", "keynote",
      "conversation", "peer", "opportunity", "introduce", "exchange", "event", "mixer",
    ],
    openers: [
      {
        en: "Working a crowded conference mixer stops feeling transactional the moment you stop pitching yourself and start asking people which session genuinely surprised them.",
        tr: "Kalabalık bir konferans kokteylinde tanışmak, kendinizi pazarlamayı bırakıp insanlara hangi oturumun onları gerçekten şaşırttığını sormaya başladığınız anda çıkar odaklı hissettirmeyi bırakır.",
      },
      {
        en: "Standing in the coffee line after an AI keynote turned out to be far more productive than sitting through three back-to-back panels, because two founders behind me were wrestling with the exact challenge my team just solved.",
        tr: "Bir yapay zekâ açılış konuşmasının ardından kahve sırasında beklemek, arka arkaya üç panel dinlemekten çok daha verimli çıktı; çünkü arkamdaki iki kurucu, ekibimin henüz çözdüğü sorunun tıpatıp aynısıyla uğraşıyordu.",
      },
    ],
    storyBeats: [
      {
        en: "Instead of collecting thirty forgettable business cards, I aimed for four unhurried conversations where we actually traded practical lessons and honest war stories.",
        tr: "Unutulup gidecek otuz kartvizit toplamak yerine, gerçekten pratik dersler ve samimi saha deneyimleri paylaştığımız dört telaşsız sohbet hedefledim.",
      },
      {
        en: "Right after each chat, I jotted two quick lines in my notes app so my LinkedIn follow-up on Monday mentioned something specific rather than a generic template.",
        tr: "Her sohbetin hemen ardından not uygulamama iki kısa satır yazdım ki Pazartesi günkü LinkedIn mesajım basmakalıp bir şablon yerine somut bir ayrıntıya değinsin.",
      },
    ],
    leadIns: [
      { enPrefix: "Between breakout sessions at the industry conference, ", trPrefix: "Sektör konferansındaki oturum aralarında " },
      { enPrefix: "While striking up a conversation at the evening mixer, ", trPrefix: "Akşam etkinliğinde yeni bir sohbet başlatırken " },
    ],
    closings: [
      {
        en: "Real professional networks are built slowly out of curiosity and generosity, never out of speed-handing resumes to strangers.",
        tr: "Gerçek profesyonel ağlar yabancılara hızla özgeçmiş dağıtarak değil, merak ve cömertlikle yavaş yavaş inşa edilir.",
      },
      {
        en: "Two months later, one of those casual coffee-line introductions turned into an invitation to speak on a regional panel.",
        tr: "İki ay sonra, o kahve sırasındaki samimi tanışmalardan biri bölgesel bir panelde konuşmacı davetine dönüştü.",
      },
    ],
  },
  {
    id: "sc-freelance-scope",
    categoryId: "work-career",
    titleTr: "Müşteriyle Proje Kapsamı ve Bütçe Netleştirme",
    titleEn: "Defining Freelance Scope, Milestones, and Rates",
    shortLabelTr: "Proje Kapsamı & Bütçe",
    register: "professional",
    keywords: [
      "freelance", "client", "scope", "milestone", "invoice", "contract", "rate",
      "deposit", "revision", "deliverable", "timeline", "proposal", "budget",
      "creep", "agreement", "retainer", "estimate", "approval", "boundary", "work",
    ],
    openers: [
      {
        en: "Every seasoned freelancer learns the hard way that an unwritten 'quick extra tweak' quietly turns a two-week project into a six-week headache unless scope and revision rounds are spelled out up front.",
        tr: "Her deneyimli serbest çalışan, kapsam ve revizyon turları baştan açıkça yazılmadıkça sözlü bir 'ufak ek dokunuşun' iki haftalık projeyi sessizce altı haftalık bir baş ağrısına çevirdiğini zor yoldan öğrenir.",
      },
      {
        en: "On the discovery call, I listened carefully to the client's business goals before sending a tiered proposal with clear milestones, a fifty-percent kickoff deposit, and defined turnaround windows.",
        tr: "Keşif görüşmesinde müşterinin iş hedeflerini dikkatle dinledikten sonra; net kilometre taşları, yüzde elli başlangıç peşinatı ve tanımlı teslim süreleri içeren kademeli bir teklif gönderdim.",
      },
    ],
    storyBeats: [
      {
        en: "When the client asked mid-project to add a custom analytics dashboard that was never in the contract, I welcomed the idea and sent a concise change order showing the extra cost and timeline.",
        tr: "Müşteri projenin ortasında sözleşmede hiç olmayan özel bir analiz paneli eklememi isteyince, fikri memnuniyetle karşılayıp ek maliyet ile süreyi gösteren kısa bir kapsam değişikliği teklifi gönderdim.",
      },
      {
        en: "Tying each invoice to an objective milestone approval—rather than vague 'final satisfaction'—kept cash flow predictable and prevented endless nitpicking.",
        tr: "Her faturayı muğlak bir 'nihai memnuniyet' yerine nesnel bir kilometre taşı onayına bağlamak, nakit akışını öngörülebilir tuttu ve bitmeyen ince ayar döngülerini önledi.",
      },
    ],
    leadIns: [
      { enPrefix: "During the project kickoff call with a new freelance client, ", trPrefix: "Yeni bir serbest çalışma müşterisiyle proje başlangıç görüşmesinde " },
      { enPrefix: "While outlining deliverables and revision limits in the proposal, ", trPrefix: "Teklifte teslimatları ve revizyon sınırlarını netleştirirken " },
    ],
    closings: [
      {
        en: "Clear contracts do not signal distrust; they protect a great working relationship so both sides stay focused on doing strong work.",
        tr: "Net sözleşmeler güvensizlik göstergesi değildir; her iki tarafın da iyi iş çıkarmaya odaklanabilmesi için harika bir çalışma ilişkisini korur.",
      },
      {
        en: "Delivering on schedule with zero billing surprises turned a one-off contract into an ongoing quarterly retainer.",
        tr: "Hiçbir fatura sürprizi olmadan zamanında teslimat yapmak, tek seferlik bir işi düzenli üç aylık danışmanlık anlaşmasına dönüştürdü.",
      },
    ],
  },

  // =========================================================================
  // 8. SAĞLIK, SPOR VE ACİL DURUMLAR (64–72)
  // =========================================================================
  {
    id: "sc-urgent-care-visit",
    categoryId: "health-emergency",
    titleTr: "Urgent Care / Doktor Muayenesi",
    titleEn: "Visiting an Urgent Care Clinic for Symptoms",
    shortLabelTr: "Doktor / Urgent Care",
    register: "spoken",
    keywords: [
      "clinic", "urgent", "doctor", "nurse", "symptom", "fever", "cough", "ache",
      "insurance", "copay", "in-network", "test", "swab", "prescription", "allergy",
      "intake", "vitals", "blood", "pressure", "diagnosis",
    ],
    openers: [
      {
        en: "When a stubborn fever and sore throat worsened over the weekend, I checked that the neighborhood urgent care clinic was in-network with my insurance before walking in to avoid an unexpected emergency room bill.",
        tr: "İnatçı bir ateş ve boğaz ağrısı hafta sonu ağırlaşınca, beklenmedik bir acil servis faturasından kaçınmak için mahalledeki acil bakım kliniğinin sigorta ağımda olduğunu doğrulayıp içeri girdim.",
      },
      {
        en: "At the front desk, I handed over my photo ID and insurance card, paid the flat copay, and filled out the digital intake form listing when my symptoms started and what I had already taken.",
        tr: "Danışmada kimliğimi ve sigorta kartımı verdim, sabit katılım payını ödedim ve belirtilerimin ne zaman başladığını ile halihazırda hangi ilaçları aldığımı yazan dijital kabul formunu doldurdum.",
      },
    ],
    storyBeats: [
      {
        en: "The nurse practitioner checked my vitals, ran a quick rapid swab to rule out strep and flu, and listened carefully to my breathing before recommending a treatment plan.",
        tr: "Uzman hemşire hayati bulgularımı ölçtü, streptokok ve gribi elemek için hızlı sürüntü testi yaptı ve bir tedavi planı önermeden önce solunumumu dikkatle dinledi.",
      },
      {
        en: "Before wrapping up, she sent the prescription electronically straight to my nearest pharmacy and outlined exactly which warning signs meant I should follow up immediately.",
        tr: "Muayeneyi bitirmeden önce reçeteyi elektronik olarak doğrudan en yakınımdaki eczaneye gönderdi ve hangi uyarı belirtilerinin derhal kontrole dönmem gerektiği anlamına geldiğini açıkça anlattı.",
      },
    ],
    leadIns: [
      { enPrefix: "While describing my symptoms at the urgent care clinic, ", trPrefix: "Acil bakım kliniğinde belirtilerimi anlatırken " },
      { enPrefix: "After the nurse practitioner reviewed my rapid test results, ", trPrefix: "Uzman hemşire hızlı test sonuçlarımı inceledikten sonra " },
    ],
    closings: [
      {
        en: "Knowing the difference between primary care, urgent care, and the ER is one of the most practical survival skills in the American healthcare system.",
        tr: "Aile hekimi, acil bakım kliniği ve hastane acil servisi arasındaki farkı bilmek, Amerikan sağlık sistemindeki en pratik hayatta kalma becerilerinden biridir.",
      },
      {
        en: "I left with a clear printed after-visit summary and genuine relief that it was a routine viral bug that simply needed rest and fluids.",
        tr: "Net bir basılı muayene özetiyle ve durumun yalnızca dinlenme ile sıvı gerektiren sıradan bir viral enfeksiyon olmasının verdiği gerçek rahatlamayla klinikten ayrıldım.",
      },
    ],
  },
  {
    id: "sc-pharmacy-prescription",
    categoryId: "health-emergency",
    titleTr: "Eczanede Reçete ve İlaç Danışma",
    titleEn: "Picking Up a Prescription at the Pharmacy",
    shortLabelTr: "Eczane & Reçete",
    register: "spoken",
    keywords: [
      "pharmacy", "pharmacist", "prescription", "generic", "brand", "dosage",
      "side", "effect", "refill", "over-the-counter", "antibiotic", "capsule",
      "insurance", "interaction", "food", "drowsy", "allergy", "medicine", "pickup",
    ],
    openers: [
      {
        en: "When I stepped up to the CVS pharmacy counter to pick up my prescription, I confirmed my date of birth and asked whether the FDA-approved generic version would save money under my plan.",
        tr: "Reçetemi almak için CVS eczane bankosuna yaklaştığımda doğum tarihimi teyit ettim ve FDA onaylı eşdeğer ilacın sigorta planımda daha ekonomik olup olmayacağını sordum.",
      },
      {
        en: "Talking directly to the pharmacist for two minutes is always worth it, especially when you need to check whether a new prescription clashes with over-the-counter allergy medicine.",
        tr: "Eczacıyla doğrudan iki dakika konuşmak her zaman değerlidir; özellikle yeni bir reçetenin reçetesiz alerji ilaçlarıyla çakışıp çakışmadığını kontrol etmeniz gerektiğinde.",
      },
    ],
    storyBeats: [
      {
        en: "The pharmacist explained that I should take each dose with a full meal to avoid stomach upset and finish the entire seven-day course even if I felt fine by day three.",
        tr: "Eczacı, mide rahatsızlığından kaçınmak için her dozu tok karnına almam ve üçüncü günde kendimi iyi hissetsem bile yedi günlük kürün tamamını bitirmem gerektiğini anlattı.",
      },
      {
        en: "She also flagged that the medication could cause mild drowsiness and suggested taking the evening dose an hour before bed rather than right before driving.",
        tr: "Ayrıca ilacın hafif uyku hali yapabileceğine dikkat çekti ve akşam dozunu araba sürmeden hemen önce değil yatmadan bir saat önce almamı önerdi.",
      },
    ],
    leadIns: [
      { enPrefix: "At the pharmacy consultation window with the pharmacist, ", trPrefix: "Eczane danışma penceresinde eczacıyla konuşurken " },
      { enPrefix: "Before leaving the drugstore with my prescription bag, ", trPrefix: "Reçete poşetimle eczaneden ayrılmadan önce " },
    ],
    closings: [
      {
        en: "Setting automatic refill text alerts in the pharmacy app ensures you never realize you are down to your last pill on a holiday weekend.",
        tr: "Eczane uygulamasında otomatik yenileme SMS uyarılarını açmak, bir tatil hafta sonunda son hapınıza kaldığınızı fark etmenizi önler.",
      },
      {
        en: "Having plain, practical dosage instructions in mind made recovering at home noticeably easier.",
        tr: "Aklımda sade ve pratik kullanım talimatlarıyla eve dönmek, iyileşme sürecini belirgin biçimde kolaylaştırdı.",
      },
    ],
  },
  {
    id: "sc-dentist-appointment",
    categoryId: "health-emergency",
    titleTr: "Dişçi Randevusu ve Sigorta Kapsamı",
    titleEn: "Dental Checkup, Cleaning, and Coverage Estimate",
    shortLabelTr: "Dişçi Randevusu",
    register: "spoken",
    keywords: [
      "dentist", "dental", "hygienist", "cleaning", "cavity", "filling", "xray",
      "crown", "gum", "floss", "sensitive", "tooth", "ache", "numb", "coverage",
      "estimate", "insurance", "appointment", "checkup", "bite",
    ],
    openers: [
      {
        en: "I went in for a routine six-month cleaning and X-rays, and immediately mentioned a faint twinge of sensitivity whenever I drank iced coffee on my left side.",
        tr: "Altı aylık rutin diş temizliği ve röntgen için gittim ve sol tarafımda buzlu kahve içtiğimde hissettiğim hafif sızlamadan hemen söz ettim.",
      },
      {
        en: "Before agreeing to any non-urgent dental procedure in the US, asking the front office for a written itemized breakdown of what insurance covers versus your out-of-pocket share prevents nasty billing shocks.",
        tr: "ABD'de acil olmayan herhangi bir diş işlemine onay vermeden önce, sekreterlikten sigortanın karşıladığı tutarla cebinizden çıkacak payın yazılı dökümünü istemek tatsız fatura şoklarını önler.",
      },
    ],
    storyBeats: [
      {
        en: "The dentist pulled up the digital X-ray on the chairside screen, showed me a tiny early cavity between two molars, and explained why catching it now avoided a far pricier crown later.",
        tr: "Diş hekimi koltuk yanındaki ekranda dijital röntgeni açtı, iki azı dişi arasındaki minik bir başlangıç çürüğünü gösterdi ve bunu şimdi yakalamanın ileride çok daha pahalı bir kaplamayı nasıl önlediğini anlattı.",
      },
      {
        en: "During the filling the following week, she checked twice that the local anesthetic had completely numbed the area and let me raise my hand anytime I needed a brief pause.",
        tr: "Ertesi haftaki dolgu sırasında lokal anestezinin bölgeyi tamamen uyuşturduğunu iki kez kontrol etti ve kısa bir mola istediğimde elimi kaldırabileceğimi söyledi.",
      },
    ],
    leadIns: [
      { enPrefix: "Reviewing the digital X-rays in the dentist's chair, ", trPrefix: "Diş hekimi koltuğunda dijital röntgenleri incelerken " },
      { enPrefix: "At the dental office checkout desk while reviewing my coverage, ", trPrefix: "Diş kliniği danışmasında sigorta kapsamımı incelerken " },
    ],
    closings: [
      {
        en: "Two quick preventative cleanings a year feel minor until you compare them with the cost and discomfort of ignoring a small problem.",
        tr: "Yılda iki kısa koruyucu temizlik, küçük bir sorunu görmezden gelmenin maliyeti ve rahatsızlığıyla kıyaslanana kadar önemsiz görünür.",
      },
      {
        en: "Walking out with my next checkup already booked six months ahead makes staying consistent effortless.",
        tr: "Bir sonraki kontrolüm altı ay sonrasına şimdiden ayarlanmış halde klinikten çıkmak, düzenli kalmayı zahmetsizleştirir.",
      },
    ],
  },
  {
    id: "sc-eye-exam-glasses",
    categoryId: "health-emergency",
    titleTr: "Göz Muayenesi ve Gözlük / Lens Seçimi",
    titleEn: "Eye Exam, Prescription Update, and Picking Frames",
    shortLabelTr: "Göz Muayenesi",
    register: "spoken",
    keywords: [
      "eye", "exam", "optometrist", "vision", "prescription", "glasses", "frame",
      "lens", "contacts", "astigmatism", "blurry", "screen", "strain", "coating",
      "anti-glare", "pupil", "distance", "reading", "fit", "bridge",
    ],
    openers: [
      {
        en: "After weeks of evening headaches and squinting at highway exit signs at dusk, I finally booked a comprehensive eye exam with an optometrist.",
        tr: "Haftalarca süren akşam baş ağrılarından ve alacakaranlıkta otoyol çıkış tabelalarına gözlerimi kısarak bakmaktan sonra sonunda bir göz uzmanından kapsamlı muayene randevusu aldım.",
      },
      {
        en: "Flipping between 'better one or better two' behind the refractor lens always makes me second-guess myself, yet the optometrist quickly dialed in a mild astigmatism shift I had not noticed.",
        tr: "Mercek cihazının arkasında 'birinci mi daha net, ikinci mi' arasında gidip gelmek beni hep tereddütte bıraksa da uzman fark etmediğim hafif bir astigmat artışını çabucak tespit etti.",
      },
    ],
    storyBeats: [
      {
        en: "Since I spend eight hours a day staring at code and documents, she recommended an anti-reflective coating and reminded me to take twenty-second breaks looking across the room.",
        tr: "Günde sekiz saat koda ve belgelere baktığım için yansıma önleyici kaplama önerdi ve odanın öbür ucuna bakarak yirmi saniyelik molalar vermemi hatırlattı.",
      },
      {
        en: "Before ordering frames, I asked for a printed copy of my prescription—including my pupillary distance—so I could compare local optical shops and online frame options freely.",
        tr: "Çerçeve sipariş etmeden önce, yerel optikçilerle çevrimiçi çerçeve seçeneklerini özgürce karşılaştırabilmek için göz bebeği mesafem dahil reçetemin basılı kopyasını istedim.",
      },
    ],
    leadIns: [
      { enPrefix: "During my annual eye exam with the optometrist, ", trPrefix: "Göz uzmanıyla yıllık göz muayenem sırasında " },
      { enPrefix: "While trying on lightweight frames at the optical shop, ", trPrefix: "Optik mağazasında hafif çerçeveler denerken " },
    ],
    closings: [
      {
        en: "Putting on an updated prescription for the first time and seeing sharp tree leaves across the street makes you wonder how long you lived slightly out of focus.",
        tr: "Güncellenmiş bir gözlük reçetesini ilk kez takıp karşı sokaktaki ağaç yapraklarını keskin biçimde görmek, ne kadar süredir hafif bulanık yaşadığınızı sorgulatır.",
      },
      {
        en: "A tiny adjustment to the nose pads took thirty seconds at pickup and made the frames feel weightless all day.",
        tr: "Teslim alırken burun pedlerine yapılan otuz saniyelik ufak bir ayar, çerçevelerin gün boyu yokmuş gibi hissettirmesini sağladı.",
      },
    ],
  },
  {
    id: "sc-gym-trainer-consult",
    categoryId: "health-emergency",
    titleTr: "Spor Salonu Üyeliği ve Antrenör Görüşmesi",
    titleEn: "Gym Membership Terms and Trainer Consultation",
    shortLabelTr: "Spor Salonu & Antrenör",
    register: "spoken",
    keywords: [
      "gym", "membership", "trainer", "workout", "strength", "cardio", "form",
      "posture", "mobility", "routine", "cancel", "contract", "freeze", "goal",
      "recovery", "stretch", "weight", "session", "schedule", "consistent",
    ],
    openers: [
      {
        en: "Touring a neighborhood gym before signing up is mostly about two things: checking how crowded the free weights get at six p.m. and reading the exact cancellation clause before giving them your card.",
        tr: "Kayıt olmadan önce mahalledeki bir spor salonunu gezmek esasen iki şeye bakar: akşam altıda serbest ağırlık alanının ne kadar kalabalık olduğunu görmek ve kartınızı vermeden önce iptal maddesini harfiyen okumak.",
      },
      {
        en: "During my complimentary intro session with a certified trainer, I was upfront that I wanted a sustainable three-day strength routine around a desk job rather than an exhausting boot camp.",
        tr: "Sertifikalı bir antrenörle yaptığım ücretsiz tanışma seansında, yıpratıcı bir askeri kamp yerine masa başı işime uyumlu sürdürülebilir üç günlük bir kuvvet programı istediğimi açıkça söyledim.",
      },
    ],
    storyBeats: [
      {
        en: "She filmed two quick reps of my squat and deadlift to show me subtle hip alignment habits, then scaled back the weight until my form felt rock solid.",
        tr: "İnce kalça hizalama alışkanlıklarımı göstermek için squat ve deadlift hareketlerimin iki kısa tekrarını videoya çekti, ardından tekniğim kaya gibi oturana kadar ağırlığı düşürdü.",
      },
      {
        en: "Instead of pushing supplements, she emphasized progressive overload, decent protein intake, and actually taking rest days seriously so my joints could adapt.",
        tr: "Takviye satmaya çalışmak yerine kademeli yüklenmeyi, yeterli protein alımını ve eklemlerimin uyum sağlayabilmesi için dinlenme günlerini gerçekten ciddiye almayı vurguladı.",
      },
    ],
    leadIns: [
      { enPrefix: "During my introductory assessment with the fitness coach, ", trPrefix: "Spor antrenörüyle başlangıç değerlendirmem sırasında " },
      { enPrefix: "Before signing the monthly gym membership agreement, ", trPrefix: "Aylık spor salonu üyelik sözleşmesini imzalamadan önce " },
    ],
    closings: [
      {
        en: "A modest program you actually look forward to showing up for beats a brutal routine you abandon after three weeks.",
        tr: "Gitmeyi gerçekten iple çektiğiniz makul bir program, üç hafta sonra bıraktığınız acımasız bir rutinden her zaman iyidir.",
      },
      {
        en: "Within two months, my lower-back stiffness from sitting all day had faded and carrying heavy groceries up three flights felt effortless.",
        tr: "İki ay içinde bütün gün oturmaktan kaynaklanan bel tutukluğum geçti ve ağır market poşetlerini üç kat yukarı taşımak zahmetsizleşti.",
      },
    ],
  },
  {
    id: "sc-physical-therapy",
    categoryId: "health-emergency",
    titleTr: "Fizik Tedavi ve Sakatlık İyileşme Süreci",
    titleEn: "Physical Therapy and Recovering from an Injury",
    shortLabelTr: "Fizik Tedavi",
    register: "spoken",
    keywords: [
      "physical", "therapy", "injury", "sprain", "knee", "shoulder", "back",
      "rehab", "mobility", "stretch", "strengthen", "pain", "swelling", "ice",
      "recovery", "therapist", "progress", "joint", "patient", "exercise",
    ],
    openers: [
      {
        en: "After twisting my ankle badly during a weekend trail run, I learned quickly that resting on the couch alone would not restore full balance—structured physical therapy made all the difference.",
        tr: "Hafta sonu patika koşusunda bileğimi fena burktuktan sonra, yalnızca koltukta dinlenmenin tam dengeyi geri kazandırmayacağını çabucak öğrendim; yapılandırılmış fizik tedavi bütün farkı yarattı.",
      },
      {
        en: "My physical therapist spent the first appointment testing range of motion and pinpointing weak stabilizing muscles rather than merely putting an ice pack on the sore spot.",
        tr: "Fizyoterapistim ilk randevuyu yalnızca ağrıyan yere buz koymak yerine hareket açıklığımı ölçmeye ve zayıf kalan dengeleyici kasları tespit etmeye ayırdı.",
      },
    ],
    storyBeats: [
      {
        en: "The tiny resistance-band drills she assigned for home looked deceptively simple, yet ten slow repetitions left muscles burning that I did not even know existed.",
        tr: "Ev için verdiği küçük direnç bandı egzersizleri aldatıcı derecede basit görünse de on yavaş tekrar, varlığından bile haberdar olmadığım kasları yaktı.",
      },
      {
        en: "Every session she calibrated the load based on how the joint felt twenty-four hours afterward, teaching me to distinguish normal rebuilding soreness from sharp warning pain.",
        tr: "Her seansta yükü eklemin yirmi dört saat sonra nasıl hissettiğine göre ayarladı ve bana normal toparlanma ağrısını keskin uyarı ağrısından ayırt etmeyi öğretti.",
      },
    ],
    leadIns: [
      { enPrefix: "During my weekly physical therapy rehab session, ", trPrefix: "Haftalık fizik tedavi rehabilitasyon seansım sırasında " },
      { enPrefix: "While working steadily through my injury recovery plan, ", trPrefix: "Sakatlık iyileşme planımı sabırla uygularken " },
    ],
    closings: [
      {
        en: "Doing fifteen minutes of unglamorous home exercises every evening shaved weeks off my recovery and prevented the same injury from coming right back.",
        tr: "Her akşam on beş dakikalık gösterişsiz ev egzersizlerini yapmak, iyileşme süremden haftalar kısalttı ve aynı sakatlığın tekrar etmesini önledi.",
      },
      {
        en: "Returning to my first pain-free jog felt sweeter than any personal record I had ever run before.",
        tr: "Ağrısız ilk koşuma geri dönmek, daha önce kırdığım herhangi bir kişisel rekordan daha tatlı hissettirdi.",
      },
    ],
  },
  {
    id: "sc-burnout-friend-talk",
    categoryId: "health-emergency",
    titleTr: "Tükenmişlik ve Zihinsel Sağlık Sohbeti",
    titleEn: "An Honest Talk About Burnout and Mental Health",
    shortLabelTr: "Tükenmişlik & Sağlık",
    register: "spoken",
    keywords: [
      "burnout", "stress", "exhausted", "overwhelmed", "mental", "health", "therapy",
      "boundary", "rest", "sleep", "anxious", "focus", "recharge", "pace", "honest",
      "support", "friend", "pressure", "recovery", "balance",
    ],
    openers: [
      {
        en: "When a close friend finally admitted over an unhurried walk that he had been running on fumes for six months, I resisted jumping straight into advice and just let him talk it out.",
        tr: "Yakın bir arkadaşım telaşsız bir yürüyüşte altı aydır son enerjisiyle ayakta durduğunu sonunda itiraf ettiğinde, hemen tavsiye vermeye atlamaktan kaçındım ve sadece içini dökmesine izin verdim.",
      },
      {
        en: "Burnout rarely shows up overnight as a dramatic breakdown; more often it creeps in quietly until small errands feel heavy and even things you normally love start feeling like chores.",
        tr: "Tükenmişlik nadiren bir gecede dramatik bir çöküş olarak ortaya çıkar; çoğu zaman küçük işler bile ağır gelmeye ve normalde sevdiğiniz şeyler bile angarya gibi hissettirmeye başlayana kadar sessizce sızar.",
      },
    ],
    storyBeats: [
      {
        en: "He talked about how answering work messages late at night had blurred every boundary between his job and his actual life, leaving his mind stuck in permanent alert mode.",
        tr: "Gece geç saatlerde iş mesajlarına yanıt vermenin işiyle gerçek hayatı arasındaki tüm sınırları nasıl bulanıklaştırdığını ve zihnini sürekli alarm halinde bıraktığını anlattı.",
      },
      {
        en: "We also talked openly about how helpful speaking with a licensed therapist had been for me the year before—just having a neutral space to sort out priorities without guilt.",
        tr: "Ayrıca bir önceki yıl lisanslı bir terapistle görüşmenin bana ne kadar iyi geldiğinden—suçluluk duymadan öncelikleri düzenleyebilecek tarafsız bir alana sahip olmaktan—açıkça konuştuk.",
      },
    ],
    leadIns: [
      { enPrefix: "During an honest late-afternoon walk about work stress, ", trPrefix: "İş stresi üzerine samimi bir ikindi yürüyüşünde " },
      { enPrefix: "Once we started talking openly about burnout and boundaries, ", trPrefix: "Tükenmişlik ve sınırlar hakkında açıkça konuşmaya başladıktan sonra " },
    ],
    closings: [
      {
        en: "Simply hearing someone you trust say 'You do not have to carry all of this by yourself' lowers the pressure more than any productivity tip ever could.",
        tr: "Güvendiğiniz birinden 'Bunların hepsini tek başına taşımak zorunda değilsin' cümlesini duymak bile, herhangi bir üretkenlik tavsiyesinden çok daha fazla baskıyı azaltır.",
      },
      {
        en: "Protecting real downtime is not laziness; it is the maintenance that lets you show up thoughtfully for the people and work you care about.",
        tr: "Gerçek dinlenme zamanını korumak tembellik değildir; değer verdiğiniz insanlar ve işiniz için özenle orada olabilmenizi sağlayan bakımdır.",
      },
    ],
  },
  {
    id: "sc-roadside-911-accident",
    categoryId: "health-emergency",
    titleTr: "Trafik Kazası ve 911 / Yol Yardımı Çağrısı",
    titleEn: "Handling a Fender Bender and Roadside Assistance",
    shortLabelTr: "Kaza & Yol Yardımı",
    register: "spoken",
    keywords: [
      "accident", "emergency", "911", "dispatcher", "roadside", "tow", "hazard",
      "shoulder", "insurance", "license", "plate", "report", "police", "injury",
      "witness", "photo", "bumper", "claim", "calm", "safety",
    ],
    openers: [
      {
        en: "After a pickup clipped my rear bumper at a rainy intersection, my first move was turning on the hazard lights, pulling safely onto the shoulder, and checking that everyone in both cars was unhurt.",
        tr: "Yağmurlu bir kavşakta bir kamyonet arka tamponuma çarptıktan sonra ilk hamlem dörtlüleri yakmak, güvenle emniyet şeridine çekmek ve iki araçtaki herkesin yaralanmadığını kontrol etmek oldu.",
      },
      {
        en: "When you call 911 or roadside assistance under stress, giving your exact highway mile marker, direction of travel, and whether traffic lanes are blocked helps responders reach you minutes faster.",
        tr: "Stres altında 911'i veya yol yardımını aradığınızda, tam otoyol kilometre işaretini, gidiş yönünü ve şeritlerin kapalı olup olmadığını söylemek ekiplerin size dakikalarca daha erken ulaşmasını sağlar.",
      },
    ],
    storyBeats: [
      {
        en: "While waiting for the non-emergency officer to file an official report, I photographed the damage from multiple angles, snapped the other driver's license plate, and exchanged insurance cards calmly.",
        tr: "Polis memurunun resmi tutanak tutmasını beklerken hasarı farklı açılardan fotoğrafladım, diğer sürücünün plakasını çektim ve sigorta kartlarımızı sakin biçimde paylaştık.",
      },
      {
        en: "I avoided arguing about fault on the side of the road and stuck strictly to clear facts when the officer and my insurance adjuster later asked what happened.",
        tr: "Yol kenarında kimin kusurlu olduğunu tartışmaktan kaçındım; polis memuru ve sigorta eksperi sonradan ne olduğunu sorduğunda yalnızca net gerçeklere bağlı kaldım.",
      },
    ],
    leadIns: [
      { enPrefix: "Standing safely off the shoulder after the minor collision, ", trPrefix: "Küçük çarpışmanın ardından yol kenarında güvenli bir noktada beklerken " },
      { enPrefix: "While sharing the exact location with roadside assistance, ", trPrefix: "Yol yardım ekibine tam konumu iletirken " },
    ],
    closings: [
      {
        en: "Keeping your insurance card, roadside number, and a small flashlight in the glove compartment pays off tenfold on the one night you actually need them.",
        tr: "Torpido gözünde sigorta kartınızı, yol yardım numarasını ve küçük bir el fenerini bulundurmak, gerçekten ihtiyaç duyduğunuz o tek gecede on katıyla karşılığını verir.",
      },
      {
        en: "Metal and bumpers can always be repaired; staying composed and getting home safely is the only thing that genuinely counts.",
        tr: "Kaporta ve tampon her zaman tamir edilir; soğukkanlı kalıp eve sağ salim dönmek gerçekten önemli olan tek şeydir.",
      },
    ],
  },
  {
    id: "sc-vet-pet-visit",
    categoryId: "health-emergency",
    titleTr: "Veteriner Kliniğinde Evcil Hayvan Kontrolü",
    titleEn: "Taking a Dog or Cat to the Vet Clinic",
    shortLabelTr: "Veteriner Kontrolü",
    register: "spoken",
    keywords: [
      "vet", "veterinarian", "pet", "dog", "cat", "vaccine", "checkup", "limp",
      "appetite", "microchip", "flea", "tick", "medication", "diet", "carrier",
      "anxious", "exam", "treat", "clinic", "healthy",
    ],
    openers: [
      {
        en: "The second we pulled into the veterinary clinic parking lot, my dog realized this was not a trip to the park and planted all four paws firmly by the automatic glass doors.",
        tr: "Veteriner kliniğinin otoparkına girdiğimiz saniye köpeğim bunun parka yapılan bir gezi olmadığını anladı ve dört patisini birden otomatik cam kapının önüne dikti.",
      },
      {
        en: "When our rescue cat stopped finishing her breakfast for two straight days, I booked a same-day vet visit and brought a short note detailing her water intake and energy levels.",
        tr: "Sahiplendiğimiz kedi iki gün üst üste kahvaltısını bitirmeyince, aynı güne veteriner randevusu aldım ve su tüketimi ile enerji düzeyini anlatan kısa bir not götürdüm.",
      },
    ],
    storyBeats: [
      {
        en: "The vet tech won her over with peanut butter treats before weighing her, updating her annual vaccines, and scanning her microchip to confirm our new apartment address was on file.",
        tr: "Veteriner teknikeri onu tartmadan, yıllık aşılarını yenilemeden ve yeni apartman adresimizin kayıtlı olduğunu doğrulamak için mikroçipini taramadan önce fıstık ezmeli ödül mamalarıyla gönlünü kazandı.",
      },
      {
        en: "After checking her teeth and listening to her heart, the veterinarian walked me through a gentle dietary switch and showed me how to hide a chewable tablet without a wrestling match.",
        tr: "Dişlerini kontrol edip kalbini dinledikten sonra veteriner bana yumuşak bir mama geçişini anlattı ve çiğnenebilir tableti boğuşmaya girmeden nasıl saklayacağımı gösterdi.",
      },
    ],
    leadIns: [
      { enPrefix: "In the exam room while the veterinarian checked my pet, ", trPrefix: "Muayene odasında veteriner evcil hayvanımı kontrol ederken " },
      { enPrefix: "Before heading home from the annual vet checkup, ", trPrefix: "Yıllık veteriner kontrolünden eve dönmeden önce " },
    ],
    closings: [
      {
        en: "Keeping vaccination records in a phone folder comes in handy every time you book boarding, grooming, or a pet-friendly hotel.",
        tr: "Aşı kayıtlarını telefonda bir klasörde saklamak; pansiyon, tıraş ya da evcil hayvan dostu otel ayırttığınız her seferinde çok işe yarar.",
      },
      {
        en: "Five minutes after leaving the clinic, she was happily trotting down the sidewalk as if the whole exam had never happened.",
        tr: "Klinikten çıktıktan beş dakika sonra, tüm muayene hiç yaşanmamış gibi kaldırımda neşeyle koşuşturuyordu.",
      },
    ],
  },

  // =========================================================================
  // 9. RESMİ İŞLER, KAMPÜS VE EĞİTİM (73–81)
  // =========================================================================
  {
    id: "sc-dmv-real-id",
    categoryId: "campus-bureaucracy",
    titleTr: "DMV'de Ehliyet ve REAL ID İşlemleri",
    titleEn: "Getting a Driver's License and REAL ID at the DMV",
    shortLabelTr: "DMV & Ehliyet",
    register: "spoken",
    keywords: [
      "dmv", "license", "real", "id", "appointment", "document", "proof", "residency",
      "utility", "bill", "passport", "written", "test", "road", "vision", "photo",
      "counter", "form", "temporary", "mail",
    ],
    openers: [
      {
        en: "Walking into the DMV without an appointment and two separate printed proofs of residency is the fastest way to lose an entire Tuesday morning only to be turned away at the window.",
        tr: "DMV'ye randevusuz ve basılı iki ayrı ikamet belgesi olmadan gitmek, koskoca bir Salı sabahını kaybedip gişeden geri çevrilmenin en hızlı yoludur.",
      },
      {
        en: "Because I wanted a federally compliant REAL ID for domestic flights, I double-checked every original document in my folder—passport, visa paperwork, lease, and a bank statement—before my ticket number flashed on the board.",
        tr: "İç hat uçuşları için federal standartlara uygun REAL ID istediğimden, sıra numaram panoda yanmadan önce dosyamındaki her asıl belgeyi—pasaport, vize evrakları, kira sözleşmesi ve banka ekstresi—iki kez kontrol ettim.",
      },
    ],
    storyBeats: [
      {
        en: "After passing the quick vision screening and the computerized rules-of-the-road test, I moved to the camera station for the universally unflattering DMV license photo.",
        tr: "Hızlı görme taramasını ve bilgisayarlı trafik kuralları sınavını geçtikten sonra, evrensel olarak kimsenin beğenmediği DMV ehliyet fotoğrafı için kamera istasyonuna geçtim.",
      },
      {
        en: "The clerk handed me a stamped paper temporary permit on the spot and explained that the permanent laminated card would arrive in a plain envelope within ten business days.",
        tr: "Memur bana anında mühürlü kâğıt bir geçici belge verdi ve kalıcı kartın on iş günü içinde sade bir zarfla postayla geleceğini açıkladı.",
      },
    ],
    leadIns: [
      { enPrefix: "Standing at the DMV counter with my folder of original documents, ", trPrefix: "Elimde asıl belgeler dosyasıyla DMV gişesinde dururken " },
      { enPrefix: "While waiting for my number to be called at the licensing office, ", trPrefix: "Ehliyet dairesinde sıra numaramın çağrılmasını beklerken " },
    ],
    closings: [
      {
        en: "Ten minutes of careful checklist prep the night before turned one of America's most dreaded errands into a smooth thirty-minute visit.",
        tr: "Bir gece önce yapılan on dakikalık dikkatli evrak kontrolü, Amerika'nın en çok çekinilen resmi işlerinden birini otuz dakikalık pürüzsüz bir ziyarete dönüştürdü.",
      },
      {
        en: "Finally holding a state ID in your wallet means you no longer have to carry your passport everywhere just to board a flight or enter a venue.",
        tr: "Cüzdanınızda sonunda bir eyalet kimliği taşımak, artık yalnızca uçağa binmek ya da bir mekâna girmek için her yere pasaport taşımak zorunda kalmamak demektir.",
      },
    ],
  },
  {
    id: "sc-us-customs-border",
    categoryId: "campus-bureaucracy",
    titleTr: "ABD Havalimanı Pasaport ve Gümrük Kontrolü",
    titleEn: "Clearing US Immigration and Customs at the Airport",
    shortLabelTr: "Pasaport & Gümrük",
    register: "spoken",
    keywords: [
      "customs", "immigration", "border", "officer", "passport", "visa", "purpose",
      "stay", "address", "declare", "food", "luggage", "fingerprint", "stamp",
      "arrival", "international", "terminal", "question", "clear", "travel",
    ],
    openers: [
      {
        en: "Stepping up to the US Customs and Border Protection booth after a ten-hour overnight flight goes smoothly when you answer every question directly, calmly, and without volunteering nervous rambling.",
        tr: "On saatlik gece uçuşunun ardından ABD Gümrük ve Sınır Koruma gişesine yaklaştığınızda, her soruyu gergin biçimde lafı uzatmadan doğrudan ve sakin yanıtlamak süreci pürüzsüz kılar.",
      },
      {
        en: "I kept my hotel confirmation, return itinerary, and host address printed in an accessible sleeve so I did not have to panic if airport Wi-Fi failed inside the immigration hall.",
        tr: "Pasaport kontrol salonunda havalimanı Wi-Fi'ı çalışmazsa panik yaşamamak için otel onayımı, dönüş uçuş planımı ve kalacağım adresi kolayca ulaşılabilir bir dosyada basılı tuttum.",
      },
    ],
    storyBeats: [
      {
        en: "The officer asked the purpose of my visit, how long I planned to stay, and whether I was carrying any fresh produce, meat, or packaged snacks that needed to be declared.",
        tr: "Memur ziyaretimin amacını, ne kadar kalmayı planladığımı ve beyan edilmesi gereken taze sebze-meyve, et ya da paketli gıda taşıyıp taşımadığımı sordu.",
      },
      {
        en: "Being completely upfront about two sealed bags of Turkish coffee and dried figs meant a quick ten-second glance at agriculture inspection instead of risking a steep fine.",
        tr: "İki kapalı paket Türk kahvesi ve kuru incir konusunda tamamen dürüst olmak, ağır bir ceza riskine girmek yerine tarım kontrolünde on saniyelik hızlı bir bakışla geçmemi sağladı.",
      },
    ],
    leadIns: [
      { enPrefix: "At the airport immigration booth after landing in the US, ", trPrefix: "ABD'ye indikten sonra havalimanı pasaport gişesinde " },
      { enPrefix: "While answering the customs officer's routine arrival questions, ", trPrefix: "Gümrük memurunun rutin giriş sorularını yanıtlarken " },
    ],
    closings: [
      {
        en: "Once the officer smiled, handed back my passport, and said 'Welcome to the United States,' the exhaustion of the long flight vanished instantly.",
        tr: "Memur gülümseyip pasaportumu geri vererek 'Amerika Birleşik Devletleri'ne hoş geldiniz' dediğinde, uzun uçuşun tüm yorgunluğu anında uçup gitti.",
      },
      {
        en: "Double-checking your electronic I-94 arrival record online the next day is a smart habit for any international visitor or student.",
        tr: "Ertesi gün elektronik I-94 giriş kaydınızı internetten kontrol etmek, her uluslararası ziyaretçi veya öğrenci için akıllıca bir alışkanlıktır.",
      },
    ],
  },
  {
    id: "sc-visa-interview-prep",
    categoryId: "campus-bureaucracy",
    titleTr: "Konsolosluk / Vize Görüşmesi Hazırlığı",
    titleEn: "Preparing for a Consular Visa Interview",
    shortLabelTr: "Vize Görüşmesi",
    register: "professional",
    keywords: [
      "visa", "consulate", "embassy", "officer", "interview", "document", "ties",
      "sponsor", "funding", "program", "university", "employer", "purpose", "plan",
      "concise", "honest", "application", "approve", "passport", "timeline",
    ],
    openers: [
      {
        en: "Because consular visa interviews often last less than three minutes, practicing concise, natural two-sentence answers matters far more than memorizing robotic speeches.",
        tr: "Konsolosluk vize görüşmeleri çoğu zaman üç dakikadan kısa sürdüğü için, robotik konuşmalar ezberlemek yerine özlü ve doğal iki cümlelik yanıtlar çalışmak çok daha önemlidir.",
      },
      {
        en: "Before my appointment at the embassy, I organized every supporting record—admission letter, financial statements, and employment verification—into clearly tabbed sleeves so I could pull out anything asked in seconds.",
        tr: "Büyükelçilikteki randevumdan önce kabul mektubu, finansal belgeler ve iş doğrulaması gibi tüm destekleyici evrakları etiketli ayraçlarla düzenledim ki istenen her belgeyi saniyeler içinde çıkarabileyim.",
      },
    ],
    storyBeats: [
      {
        en: "When the officer asked why I chose that specific graduate program and how it connected to my long-term plans back home, I gave concrete academic reasons instead of vague praise.",
        tr: "Görevli neden özellikle o yüksek lisans programını seçtiğimi ve bunun memleketteki uzun vadeli planlarımla nasıl bağlandığını sorduğunda, muğlak övgüler yerine somut akademik gerekçeler sundum.",
      },
      {
        en: "Keeping steady eye contact and speaking at an unhurried pace helped me sound composed even when the follow-up question came faster than I expected.",
        tr: "Sakin göz teması kurmak ve telaşsız bir tempoda konuşmak, devam sorusu beklediğimden hızlı geldiğinde bile soğukkanlı görünmeme yardımcı oldu.",
      },
    ],
    leadIns: [
      { enPrefix: "Standing at the consular window during my visa interview, ", trPrefix: "Vize görüşmem sırasında konsolosluk penceresinde dururken " },
      { enPrefix: "While rehearsing clear, honest answers before my embassy date, ", trPrefix: "Büyükelçilik randevumdan önce net ve dürüst yanıtlar prova ederken " },
    ],
    closings: [
      {
        en: "Hearing 'Your visa is approved; your passport will be couriered next week' made weeks of careful preparation instantly worthwhile.",
        tr: "'Vizeniz onaylandı, pasaportunuz gelecek hafta kuryeyle gönderilecek' cümlesini duymak, haftalar süren titiz hazırlığa anında değdi.",
      },
      {
        en: "Clarity, honesty, and a genuine plan always carry more weight at the window than carrying a suitcase full of unnecessary paperwork.",
        tr: "Gişede netlik, dürüstlük ve gerçekçi bir plan, gereksiz evraklarla dolu bir çanta taşımaktan her zaman daha fazla ağırlık taşır.",
      },
    ],
  },
  {
    id: "sc-college-course-advisor",
    categoryId: "campus-bureaucracy",
    titleTr: "Üniversite Ders Seçimi ve Akademik Danışman",
    titleEn: "Planning Your Semester with an Academic Advisor",
    shortLabelTr: "Ders Seçimi & Danışman",
    register: "spoken",
    keywords: [
      "advisor", "semester", "course", "credit", "prerequisite", "major", "elective",
      "schedule", "waitlist", "register", "workload", "lab", "seminar", "degree",
      "graduate", "campus", "drop", "add", "balance", "syllabus",
    ],
    openers: [
      {
        en: "Meeting with my academic advisor two weeks before registration opened saved me from stacking three writing-heavy seminars and a four-hour lab into the same semester.",
        tr: "Ders kayıtları açılmadan iki hafta önce akademik danışmanımla görüşmek, yoğun yazılı üç seminerle dört saatlik bir laboratuvarı aynı döneme yığmamı engelledi.",
      },
      {
        en: "Navigating degree requirements and prerequisites can get confusing quickly, especially when you are trying to squeeze in a practical elective alongside mandatory core classes.",
        tr: "Özellikle zorunlu çekirdek derslerin yanına pratik bir seçmeli ders sıkıştırmaya çalışırken, diploma gereksinimleri ve ön koşul dersleri arasında yol bulmak çabucak kafa karıştırıcı hale gelebilir.",
      },
    ],
    storyBeats: [
      {
        en: "She checked my degree audit line by line, spotted one hidden prerequisite that was only offered in the fall, and helped me build a backup schedule in case my top section filled up in seconds.",
        tr: "Mezuniyet dökümümü satır satır kontrol etti, yalnızca güz döneminde açılan gizli bir ön koşul dersini yakaladı ve ilk tercihim saniyeler içinde dolarsa diye yedek bir program kurmama yardım etti.",
      },
      {
        en: "She also explained how the add-drop period works during the first week of classes so I could read each syllabus carefully before committing permanently.",
        tr: "Ayrıca derslerin ilk haftasındaki ekle-bırak döneminin nasıl işlediğini anlattı ki kalıcı karar vermeden önce her dersin müfredatını dikkatle inceleyebileyim.",
      },
    ],
    leadIns: [
      { enPrefix: "Reviewing my fall semester schedule with the academic advisor, ", trPrefix: "Akademik danışmanla güz dönemi ders programımı incelerken " },
      { enPrefix: "Before registration opened at eight a.m. sharp, ", trPrefix: "Ders kayıtları tam sabah sekizde açılmadan önce " },
    ],
    closings: [
      {
        en: "Balancing challenging core courses with one genuinely inspiring elective keeps you motivated well past midterm week.",
        tr: "Zorlu temel dersleri gerçekten ilham verici tek bir seçmeli dersle dengelemek, vize haftasının çok ötesinde bile motivasyonunuzu canlı tutar.",
      },
      {
        en: "Walking out with a realistic four-semester roadmap made graduation feel tangible instead of overwhelming.",
        tr: "Gerçekçi bir dört dönemlik yol haritasıyla ofisten çıkmak, mezuniyeti bunaltıcı olmaktan çıkarıp somut hissettirdi.",
      },
    ],
  },
  {
    id: "sc-professor-office-hours",
    categoryId: "campus-bureaucracy",
    titleTr: "Profesör Ofis Saatinde Soru ve Proje Görüşmesi",
    titleEn: "Visiting a Professor During Office Hours",
    shortLabelTr: "Profesör Ofis Saati",
    register: "professional",
    keywords: [
      "professor", "office", "hours", "thesis", "paper", "argument", "source",
      "draft", "feedback", "rubric", "lecture", "concept", "research", "question",
      "grade", "clarify", "citation", "outline", "seminar", "academic",
    ],
    openers: [
      {
        en: "Most undergraduates wait until the night before a midterm to email their professor, whereas dropping by office hours in week four with two specific questions almost always leads to a rich conversation.",
        tr: "Çoğu lisans öğrencisi profesöre e-posta atmak için vizeden önceki geceyi bekler; oysa dördüncü haftada iki somut soruyla ofis saatine uğramak neredeyse her zaman verimli bir sohbete kapı açar.",
      },
      {
        en: "I brought a one-page outline of my research paper to office hours so the professor could tell me early if my central thesis was still too broad for a ten-page assignment.",
        tr: "Ana tezimin on sayfalık bir ödev için hâlâ fazla geniş olup olmadığını erkenden öğrenebilmek adına ofis saatine araştırma makalemin bir sayfalık taslağını götürdüm.",
      },
    ],
    storyBeats: [
      {
        en: "Instead of rewriting my argument for me, she pointed out two stronger primary sources in the library archive and asked a sharp question that immediately exposed a gap in my logic.",
        tr: "Argümanımı benim yerime yeniden yazmak yerine kütüphane arşivindeki daha güçlü iki birincil kaynağı gösterdi ve mantığımdaki bir boşluğu anında ortaya çıkaran keskin bir soru sordu.",
      },
      {
        en: "We ended up spending an extra ten minutes talking about summer research assistantships that were never even posted on the public campus job board.",
        tr: "Sonunda kampüsün açık iş ilanları panosunda hiç yayınlanmamış yaz araştırma asistanlıkları hakkında fazladan on dakika daha sohbet ettik.",
      },
    ],
    leadIns: [
      { enPrefix: "Sitting down with my professor during Tuesday office hours, ", trPrefix: "Salı ofis saatinde profesörümle masaya otururken " },
      { enPrefix: "While discussing the early outline of my seminar paper, ", trPrefix: "Seminer makalemin ilk taslağını tartışırken " },
    ],
    closings: [
      {
        en: "Showing up prepared to office hours is the easiest way to turn a two-hundred-seat lecture hall into a genuine mentorship.",
        tr: "Ofis saatlerine hazırlıklı gitmek, iki yüz kişilik bir amfi dersini gerçek bir mentorluğa dönüştürmenin en kolay yoludur.",
      },
      {
        en: "Those fifteen minutes of targeted guidance saved me days of wandering down a dead-end research angle.",
        tr: "On beş dakikalık o hedefe yönelik rehberlik, beni çıkmaz bir araştırma açısında günlerce dolaşmaktan kurtardı.",
      },
    ],
  },
  {
    id: "sc-library-group-project",
    categoryId: "campus-bureaucracy",
    titleTr: "Kampüs Kütüphanesi ve Grup Ödevi Koordinasyonu",
    titleEn: "Coordinating a Campus Library Group Project",
    shortLabelTr: "Kütüphane & Grup Ödevi",
    register: "spoken",
    keywords: [
      "library", "study", "room", "group", "project", "slides", "deadline",
      "divide", "section", "edit", "presentation", "rehearse", "citation", "data",
      "research", "teammate", "shared", "doc", "sync", "campus",
    ],
    openers: [
      {
        en: "Booking a glass study room on the fourth floor of the library beat trying to coordinate a five-person capstone presentation over chaotic midnight group texts.",
        tr: "Kütüphanenin dördüncü katında camlı bir çalışma odası ayırtmak, beş kişilik bitirme sunumunu gece yarısı kaotik grup mesajlarıyla yürütmeye çalışmaktan çok daha etkili oldu.",
      },
      {
        en: "Group projects only go off the rails when everyone vaguely promises to 'handle their part' without agreeing on a shared outline, consistent formatting, and a realistic internal deadline.",
        tr: "Grup projeleri yalnızca herkes ortak bir taslak, tutarlı biçimlendirme ve gerçekçi bir iç teslim tarihi üzerinde anlaşmadan muğlak biçimde 'kendi kısmını halledeceğine' söz verdiğinde rayından çıkar.",
      },
    ],
    storyBeats: [
      {
        en: "We set a soft draft deadline forty-eight hours before the actual submission so we had time to weave four different writing styles into one cohesive voice.",
        tr: "Dört farklı yazım tarzını tek ve tutarlı bir seste birleştirecek zamanımız olsun diye gerçek teslimden kırk sekiz saat öncesine bir taslak teslim tarihi koyduk.",
      },
      {
        en: "Doing one timed run-through of the slides together immediately revealed that our intro ran three minutes too long and left almost no breathing room for the Q&A.",
        tr: "Slaytları birlikte süre tutarak bir kez prova etmek, giriş bölümümüzün üç dakika fazla uzadığını ve soru-cevap için neredeyse hiç nefes payı bırakmadığını anında ortaya çıkardı.",
      },
    ],
    leadIns: [
      { enPrefix: "Huddled around a whiteboard in the campus library study room, ", trPrefix: "Kampüs kütüphanesi çalışma odasında beyaz tahtanın etrafında toplanmışken " },
      { enPrefix: "While pulling our group presentation slides together before Friday, ", trPrefix: "Cuma öncesinde grup sunumu slaytlarımızı bir araya getirirken " },
    ],
    closings: [
      {
        en: "By the time we stepped up to present in class, the handoffs between speakers felt natural enough that the professor actually complimented our polish.",
        tr: "Sınıfta sunuma çıktığımızda konuşmacılar arasındaki geçişler o kadar doğal aktı ki profesör özenimizi özellikle övdü.",
      },
      {
        en: "A little upfront structure turns dreaded group assignments into surprisingly painless practice for real workplace teamwork.",
        tr: "Baştan kurulan küçük bir düzen, korkulan grup ödevlerini gerçek iş hayatı ekip çalışması için şaşırtıcı derecede zahmetsiz bir pratiğe dönüştürür.",
      },
    ],
  },
  {
    id: "sc-recommendation-scholarship",
    categoryId: "campus-bureaucracy",
    titleTr: "Referans Mektubu ve Burs Başvurusu",
    titleEn: "Asking for a Recommendation Letter and Applying for Aid",
    shortLabelTr: "Referans & Burs",
    register: "professional",
    keywords: [
      "recommendation", "letter", "scholarship", "fellowship", "application",
      "essay", "statement", "purpose", "deadline", "faculty", "mentor", "award",
      "grant", "tuition", "resume", "accomplishment", "grateful", "submit", "merit",
    ],
    openers: [
      {
        en: "Asking a professor or former manager for a strong letter of recommendation starts with giving them at least four weeks of lead time and making it easy to say yes—or gracefully decline.",
        tr: "Bir profesörden veya eski yöneticiden güçlü bir referans mektubu istemek, onlara en az dört hafta önceden zaman tanımakla ve hem kabul etmelerini hem de nazikçe reddetmelerini kolaylaştırmakla başlar.",
      },
      {
        en: "Instead of sending a vague 'Could you write me a letter?' email, I attached my updated resume, my personal statement draft, and three brief reminders of the projects we worked on together.",
        tr: "Muğlak bir 'Bana bir mektup yazar mısınız?' e-postası atmak yerine, güncel özgeçmişimi, niyet mektubu taslağımı ve birlikte çalıştığımız projelere dair üç kısa hatırlatmayı ekledim.",
      },
    ],
    storyBeats: [
      {
        en: "For the scholarship essay, I scrapped a generic life chronology and focused tightly on one community engineering project that showed both initiative and measurable impact.",
        tr: "Burs kompozisyonu için basmakalıp bir hayat kronolojisini çöpe attım ve hem inisiyatif hem de ölçülebilir etki gösteren tek bir topluluk mühendisliği projesine odaklandım.",
      },
      {
        en: "A week before the portal closed, I sent a polite reminder with the direct upload link so my recommenders did not have to hunt through old email threads.",
        tr: "Başvuru portalı kapanmadan bir hafta önce, referanslarım eski e-posta zincirlerini aramak zorunda kalmasın diye doğrudan yükleme bağlantısını içeren nazik bir hatırlatma gönderdim.",
      },
    ],
    leadIns: [
      { enPrefix: "While putting together my fellowship and scholarship packet, ", trPrefix: "Burs ve araştırma desteği başvuru dosyamı hazırlarken " },
      { enPrefix: "When requesting a detailed reference letter from a former mentor, ", trPrefix: "Eski bir mentordan ayrıntılı bir referans mektubu rica ederken " },
    ],
    closings: [
      {
        en: "Following up afterward to share the good news—and thanking everyone who vouched for you—keeps those mentors genuinely invested in your journey.",
        tr: "Sonrasında güzel haberi paylaşmak ve size kefil olan herkese teşekkür etmek, o mentorların yolculuğunuza gerçekten gönül vermesini sürdürür.",
      },
      {
        en: "Landing even a partial merit grant eased an entire year of tuition stress and proved why applying thoughtfully is always worth the effort.",
        tr: "Kısmi bir başarı bursu bile kazanmak, bir yıllık harç stresini hafifletti ve özenle başvurmanın neden her zaman çabaya değdiğini kanıtladı.",
      },
    ],
  },
  {
    id: "sc-public-library-class",
    categoryId: "campus-bureaucracy",
    titleTr: "Halk Kütüphanesi Kartı ve Ücretsiz Kurslar",
    titleEn: "Getting a Public Library Card and Free Resources",
    shortLabelTr: "Halk Kütüphanesi",
    register: "spoken",
    keywords: [
      "library", "card", "borrow", "ebook", "audiobook", "free", "workshop",
      "community", "pass", "museum", "printer", "quiet", "librarian", "resident",
      "catalog", "hold", "renew", "class", "local", "resource",
    ],
    openers: [
      {
        en: "Many newcomers are amazed to learn that a free American public library card unlocks way more than paperbacks—it covers audiobooks, museum passes, language workshops, and even quiet coworking tables.",
        tr: "Pek çok yeni gelen, ücretsiz bir Amerikan halk kütüphanesi kartının kâğıt kitaplardan çok daha fazlasını açtığını öğrenince şaşırır: sesli kitaplar, müze biletleri, dil atölyeleri ve hatta sessiz çalışma masaları.",
      },
      {
        en: "Signing up at the neighborhood branch took five minutes with a photo ID and a piece of mail showing my local address, and the librarian immediately walked me through the digital borrowing apps.",
        tr: "Mahalle şubesinde kayıt olmak kimlik ve yerel adresimi gösteren bir postayla beş dakika sürdü; kütüphaneci bana hemen dijital ödünç alma uygulamalarını tanıttı.",
      },
    ],
    storyBeats: [
      {
        en: "When a popular new nonfiction release had a long waitlist on the shelf, the librarian placed a network hold from another branch and showed me how to reserve free passes to the city art museum.",
        tr: "Popüler bir kurgu dışı kitabın rafta uzun bekleme listesi olunca, kütüphaneci başka bir şubeden ağ ayırtması yaptı ve şehir sanat müzesine ücretsiz biletleri nasıl ayırtacağımı gösterdi.",
      },
      {
        en: "I also spotted a bulletin board advertising weekly conversation clubs, resume clinics, and beginner photography classes hosted right in the basement community room.",
        tr: "Ayrıca bodrumdaki toplum salonunda düzenlenen haftalık konuşma kulüplerini, özgeçmiş atölyelerini ve başlangıç fotoğrafçılık derslerini duyuran bir ilan panosu gördüm.",
      },
    ],
    leadIns: [
      { enPrefix: "At the neighborhood public library's front desk, ", trPrefix: "Mahalle halk kütüphanesinin danışma masasında " },
      { enPrefix: "While exploring the free workshops listed at the local library, ", trPrefix: "Yerel kütüphanedeki ücretsiz atölyeleri incelerken " },
    ],
    closings: [
      {
        en: "In a city where nearly every social space expects you to buy something, a vibrant public library feels like an everyday gift.",
        tr: "Neredeyse her sosyal mekânın sizden bir şeyler satın almanızı beklediği bir şehirde, canlı bir halk kütüphanesi gündelik bir armağan gibi hissettirir.",
      },
      {
        en: "Between borrowed audiobooks on my commute and free weekend museum passes, that little plastic card paid for itself a hundred times over.",
        tr: "İşe gidiş gelişte dinlediğim ödünç sesli kitaplar ve ücretsiz hafta sonu müze girişleriyle o küçük plastik kart değerini yüz katıyla çıkardı.",
      },
    ],
  },
  {
    id: "sc-parent-teacher-conference",
    categoryId: "campus-bureaucracy",
    titleTr: "Veli-Öğretmen Görüşmesi",
    titleEn: "Attending a Parent-Teacher Conference",
    shortLabelTr: "Veli-Öğretmen Görüşmesi",
    register: "spoken",
    keywords: [
      "parent", "teacher", "conference", "school", "student", "progress", "reading",
      "math", "homework", "classroom", "participation", "confidence", "habit",
      "support", "strength", "challenge", "grade", "report", "encourage", "routine",
    ],
    openers: [
      {
        en: "Sitting in miniature classroom chairs for a fifteen-minute parent-teacher conference always goes by fast, so I jotted down three specific questions about reading stamina and classroom confidence ahead of time.",
        tr: "On beş dakikalık veli-öğretmen görüşmesi için minik sınıf sandalyelerinde oturmak hep çabucak geçer; bu yüzden okuma dayanıklılığı ve sınıf içi özgüven hakkında üç somut soruyu önceden not aldım.",
      },
      {
        en: "The teacher opened with genuine specifics—pointing to a science notebook full of thoughtful diagrams—before explaining gently where timed math drills still caused unnecessary frustration.",
        tr: "Öğretmen, özenli çizimlerle dolu bir fen defterini göstererek samimi gözlemlerle açılış yaptı; ardından süreli matematik alıştırmalarının nerede hâlâ gereksiz gerginlik yarattığını nazikçe anlattı.",
      },
    ],
    storyBeats: [
      {
        en: "Rather than turning home evenings into a battle over worksheets, we agreed on twenty quiet minutes of shared reading and one fun math game twice a week.",
        tr: "Ev akşamlarını çalışma kâğıtları yüzünden bir savaşa çevirmek yerine, günde yirmi dakika sakin ortak okuma ve haftada iki kez eğlenceli bir matematik oyunu konusunda anlaştık.",
      },
      {
        en: "I also mentioned that our bilingual home sometimes meant new vocabulary took an extra week to click, and the teacher shared two wonderful read-aloud resources tailored for bilingual kids.",
        tr: "Ayrıca iki dilli ev ortamımızda yeni kelimelerin oturmasının bazen fazladan bir hafta sürdüğünü belirttim ve öğretmen iki dilli çocuklar için harika iki sesli okuma kaynağı paylaştı.",
      },
    ],
    leadIns: [
      { enPrefix: "During the fall parent-teacher conference in the classroom, ", trPrefix: "Sınıftaki güz dönemi veli-öğretmen görüşmesinde " },
      { enPrefix: "While discussing how to reinforce school habits at home, ", trPrefix: "Okul alışkanlıklarını evde nasıl destekleyebileceğimizi konuşurken " },
    ],
    closings: [
      {
        en: "When parents and teachers approach challenges as partners instead of keeping score, kids feel supported rather than scrutinized.",
        tr: "Veliler ve öğretmenler zorluklara puan tutmak yerine ortak gibi yaklaştığında, çocuklar sorgulanmak yerine desteklendiklerini hisseder.",
      },
      {
        en: "By the spring check-in, the extra encouragement had turned a hesitant reader into the first student raising a hand to read aloud.",
        tr: "Bahar görüşmesine gelindiğinde, o ek teşvik çekingen bir okuru sınıfta sesli okumak için ilk parmak kaldıran öğrenciye dönüştürmüştü.",
      },
    ],
  },
];
