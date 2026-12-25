import type { WeakContextThemeProfile } from "./weak-context-scenario-types";

/**
 * Kategoriler 4–6 (Senaryo 28–54):
 * 4. Bankacılık, Finans ve Ev İşleri (28–36)
 * 5. Alışveriş, Hizmetler ve Günlük İşler (37–45)
 * 6. Haberler, Dünya ve Güncel Olaylar (46–54)
 *
 * %100 doğal, B1–C1 düzeyinde, Amerikan İngilizcesi (US English).
 */
export const WEAK_CONTEXT_SCENARIOS_2: readonly WeakContextThemeProfile[] = [
  // =========================================================================
  // 4. BANKACILIK, FİNANS VE EV İŞLERİ (28–36)
  // =========================================================================
  {
    id: "sc-bank-account",
    categoryId: "banking-housing",
    titleTr: "Bankada Hesap Açma (Checking & Savings)",
    titleEn: "Opening a Checking and Savings Account",
    shortLabelTr: "Bankada Hesap Açma",
    register: "spoken",
    keywords: [
      "bank", "account", "checking", "savings", "deposit", "withdraw", "balance",
      "fee", "waive", "transfer", "wire", "debit", "routing", "branch", "teller",
      "identification", "passport", "statement", "interest", "overdraft",
    ],
    openers: [
      {
        en: "When I sat down with a personal banker to open my first checking account, she carefully walked me through which monthly maintenance fees get waived automatically with direct deposit.",
        tr: "İlk vadesiz hesabımı açmak için bireysel bankacıyla oturduğumda, düzenli maaş yatırmayla hangi aylık hesap işletim ücretlerinin otomatik olarak silindiğini tek tek anlattı.",
      },
      {
        en: "Opening a bank account after moving to a new city takes more than handing over your passport and proof of address, especially if you want to avoid hidden wire and overdraft charges.",
        tr: "Yeni bir şehre taşındıktan sonra banka hesabı açmak, özellikle gizli havale ve hesap aşım ücretlerinden kaçınmak istiyorsanız pasaportla adres belgesi vermekten fazlasını gerektirir.",
      },
    ],
    storyBeats: [
      {
        en: "I asked whether linking a high-yield savings account would cover accidental overdrafts without triggering a thirty-five-dollar penalty every time a bill cleared early.",
        tr: "Yüksek getirili bir birikim hesabı bağlamanın, bir fatura erken çekildiğinde her seferinde otuz beş dolarlık ceza doğurmadan kazara hesap aşımlarını karşılayıp karşılamayacağını sordum.",
      },
      {
        en: "She printed out my routing and account numbers on the spot so I could update my payroll form before my permanent debit card arrived in the mail.",
        tr: "Kalıcı banka kartım postayla gelmeden önce bordro formumu güncelleyebilmem için şube yönlendirme ve hesap numaralarımı hemen oracıkta yazdırıp verdi.",
      },
    ],
    leadIns: [
      { enPrefix: "While reviewing the fee schedule at the bank branch, ", trPrefix: "Banka şubesinde ücret tarifesini incelerken " },
      { enPrefix: "Before signing the final checking account paperwork, ", trPrefix: "Vadesiz hesap evraklarına son imzayı atmadan önce " },
    ],
    closings: [
      {
        en: "Walking out with mobile banking already activated and alerts turned on made managing rent and everyday expenses feel dramatically less stressful.",
        tr: "Mobil bankacılık etkinleştirilmiş ve bildirimler açılmış halde şubeden çıkmak, kirayı ve günlük harcamaları yönetmeyi çok daha az stresli hale getirdi.",
      },
      {
        en: "Asking direct questions about minimum balances and foreign transaction fees up front saves dozens of frustrating phone calls later in the year.",
        tr: "Asgari bakiye ve yurt dışı işlem ücretleri hakkında baştan net sorular sormak, yılın ilerleyen aylarında onlarca sinir bozucu telefon görüşmesinden kurtarır.",
      },
    ],
  },
  {
    id: "sc-fraud-dispute",
    categoryId: "banking-housing",
    titleTr: "Kartta Şüpheli İşlem ve İtiraz",
    titleEn: "Disputing a Fraudulent Card Charge",
    shortLabelTr: "Şüpheli İşlem İtirazı",
    register: "spoken",
    keywords: [
      "fraud", "dispute", "charge", "unauthorized", "card", "freeze", "lock",
      "merchant", "statement", "alert", "refund", "reimburse", "provisional",
      "replacement", "verify", "transaction", "security", "claim", "bank",
    ],
    openers: [
      {
        en: "The moment a text alert flagged a four-hundred-dollar electronics purchase from a state I had never even visited, I froze my card in the app and called the fraud department.",
        tr: "Hiç gitmediğim bir eyaletten dört yüz dolarlık bir elektronik alışverişini bildiren SMS uyarısı geldiği anda, uygulamadan kartımı dondurup dolandırıcılık birimini aradım.",
      },
      {
        en: "Checking your monthly statement line by line sounds tedious until you spot an unfamiliar recurring subscription quietly draining thirty dollars every billing cycle.",
        tr: "Aylık ekstreyi satır satır kontrol etmek kulağa sıkıcı gelir, ta ki her fatura döneminde sessizce otuz dolar çeken tanımadık bir aboneliği fark edene kadar.",
      },
    ],
    storyBeats: [
      {
        en: "The specialist verified my last three legitimate purchases, logged a formal dispute, and confirmed that a provisional credit would hit my balance within forty-eight hours.",
        tr: "Uzman son üç gerçek harcamamı doğruladı, resmi bir itiraz kaydı açtı ve kırk sekiz saat içinde hesabıma geçici iade yansıyacağını teyit etti.",
      },
      {
        en: "Because the compromised card number was tied to my transit pass and streaming apps, I also had to make a quick list of autopay bills that would need updating.",
        tr: "Ele geçirilen kart numarası ulaşım kartıma ve dijital platformlara bağlı olduğu için, güncellenmesi gereken otomatik ödeme faturalarının da kısa bir listesini çıkarmam gerekti.",
      },
    ],
    leadIns: [
      { enPrefix: "While on the phone with the bank's fraud team, ", trPrefix: "Bankanın dolandırıcılık birimiyle telefondayken " },
      { enPrefix: "After reporting the unauthorized charge right away, ", trPrefix: "İzinsiz harcamayı vakit kaybetmeden bildirdikten sonra " },
    ],
    closings: [
      {
        en: "Having instant push notifications enabled for every purchase over one dollar proved to be the smartest safety habit I ever set up.",
        tr: "Bir doların üzerindeki her harcama için anlık bildirimleri açık tutmak, şimdiye kadar edindiğim en akıllıca güvenlik alışkanlığı olduğunu kanıtladı.",
      },
      {
        en: "By the end of the week, the replacement card arrived by express mail and the investigation closed permanently in my favor.",
        tr: "Hafta sonuna doğru yeni kartım hızlı kargoyla ulaştı ve inceleme kalıcı olarak benim lehime sonuçlandı.",
      },
    ],
  },
  {
    id: "sc-credit-card-score",
    categoryId: "banking-housing",
    titleTr: "Kredi Kartı Başvurusu ve Kredi Skoru",
    titleEn: "Building Credit and Picking the Right Card",
    shortLabelTr: "Kredi Skoru & Kart",
    register: "narrative",
    keywords: [
      "credit", "score", "limit", "utilization", "interest", "apr", "statement",
      "balance", "payment", "reward", "cashback", "annual", "history", "approve",
      "secured", "loan", "mortgage", "debt", "financial",
    ],
    openers: [
      {
        en: "Anyone who moves to the United States quickly discovers that your credit score affects far more than credit cards—it shapes your apartment deposit, car insurance rate, and even phone plans.",
        tr: "ABD'ye taşınan herkes, kredi skorunun yalnızca kredi kartlarını değil; kira depozitosunu, araç sigortası primini ve hatta telefon tarifelerini bile doğrudan etkilediğini çabucak fark eder.",
      },
      {
        en: "Rather than chasing flashy travel bonuses with steep annual fees, I focused on a simple no-fee cashback card that helped establish a clean payment history from scratch.",
        tr: "Yüksek yıllık ücretli gösterişli seyahat bonuslarının peşinden koşmak yerine, sıfırdan temiz bir ödeme geçmişi kurmama yardımcı olan yıllık ücretsiz sade bir nakit iade kartına odaklandım.",
      },
    ],
    storyBeats: [
      {
        en: "Keeping credit utilization well below thirty percent and paying the full statement balance before the due date mattered far more than spending a large amount each month.",
        tr: "Kredi kullanım oranını yüzde otuzun oldukça altında tutmak ve her ay ekstre borcunun tamamını son ödeme tarihinden önce kapatmak, her ay yüksek harcama yapmaktan çok daha etkiliydi.",
      },
      {
        en: "A banker also warned me not to submit three applications in a single afternoon, since stacked hard inquiries can temporarily shave twenty points off a thin file.",
        tr: "Bir bankacı, üst üste yapılan kredi sorgularının yeni bir dosyadan geçici olarak yirmi puan silebileceğini söyleyerek tek bir öğleden sonra üç başvuruyu birden yapmamam konusunda beni uyardı.",
      },
    ],
    leadIns: [
      { enPrefix: "While comparing credit card terms and interest rates, ", trPrefix: "Kredi kartı koşullarını ve faiz oranlarını karşılaştırırken " },
      { enPrefix: "As my American credit history slowly took shape, ", trPrefix: "Amerikan kredi geçmişim yavaş yavaş şekillenirken " },
    ],
    closings: [
      {
        en: "Within a year of boring, consistent autopay habits, my score crossed into the excellent tier without me ever paying a single cent in interest.",
        tr: "Sıkıcı ama istikrarlı otomatik ödeme alışkanlıklarıyla geçen bir yılın ardından, tek kuruş faiz ödemeden skorum mükemmel bandına çıktı.",
      },
      {
        en: "Treating a credit card strictly like a debit card with extra consumer protection is the easiest rule for staying ahead financially.",
        tr: "Kredi kartını yalnızca ek tüketici koruması sunan bir banka kartı gibi kullanmak, finansal olarak önde kalmanın en kolay kuralıdır.",
      },
    ],
  },
  {
    id: "sc-apartment-tour-lease",
    categoryId: "banking-housing",
    titleTr: "Kiralık Daire Gezme ve Kira Sözleşmesi",
    titleEn: "Touring Apartments and Reviewing a Lease",
    shortLabelTr: "Kiralık Daire & Sözleşme",
    register: "spoken",
    keywords: [
      "apartment", "lease", "rent", "deposit", "landlord", "broker", "utilities",
      "heating", "laundry", "neighborhood", "commute", "sign", "clause", "renew",
      "sublet", "inspection", "lighting", "noise", "tenant", "move",
    ],
    openers: [
      {
        en: "After touring six listings that looked twice as spacious in wide-angle photos, I learned to check water pressure, cell reception, and street noise before getting excited about fresh paint.",
        tr: "Geniş açılı fotoğraflarda iki kat büyük görünen altı daireyi gezdikten sonra, yeni boyaya heyecanlanmadan önce su basıncını, telefon çekimini ve sokak gürültüsünü kontrol etmeyi öğrendim.",
      },
      {
        en: "Before signing a twelve-month lease, I read every single addendum carefully to see whether heat and hot water were included and what the penalty would be for breaking the contract early.",
        tr: "On iki aylık kira sözleşmesini imzalamadan önce, ısınma ile sıcak suyun dahil olup olmadığını ve sözleşmeyi erken feshetmenin cezasını görmek için her ek maddeyi dikkatle okudum.",
      },
    ],
    storyBeats: [
      {
        en: "The leasing agent casually mentioned a mandatory amenity fee that had never appeared in the online ad, which pushed the real monthly cost ninety dollars higher.",
        tr: "Emlak temsilcisi çevrimiçi ilanda hiç geçmeyen zorunlu bir site kullanım ücretinden laf arasında söz etti ve bu durum gerçek aylık maliyeti doksan dolar yukarı çekti.",
      },
      {
        en: "During the walk-through, I photographed every scuffed baseboard and loose cabinet hinge so there would be zero arguments over my security deposit a year later.",
        tr: "Daire teslim kontrolünde her çizik süpürgeliği ve gevşek dolap menteşesini fotoğrafladım ki bir yıl sonra depozitom konusunda en ufak bir tartışma yaşanmasın.",
      },
    ],
    leadIns: [
      { enPrefix: "During the apartment walk-through with the leasing agent, ", trPrefix: "Emlak temsilcisiyle daireyi gezerken " },
      { enPrefix: "Before wiring the security deposit and first month's rent, ", trPrefix: "Depozito ve ilk ayın kirasını göndermeden önce " },
    ],
    closings: [
      {
        en: "Taking an extra evening to negotiate minor lease terms felt awkward for ten minutes, yet it protected me for the entire year ahead.",
        tr: "Küçük sözleşme maddelerini müzakere etmek için fazladan bir akşam ayırmak on dakikalığına garip hissettirse de beni önümüzdeki tüm yıl boyunca korudu.",
      },
      {
        en: "Nothing beats the relief of unlocking a quiet, sunlit apartment knowing there are no surprise fees waiting in the fine print.",
        tr: "Küçük puntolarda bekleyen sürpriz masraflar olmadığını bilerek sessiz, güneş alan bir dairenin kapısını açmanın verdiği rahatlığın yerini hiçbir şey tutmaz.",
      },
    ],
  },
  {
    id: "sc-landlord-maintenance",
    categoryId: "banking-housing",
    titleTr: "Ev Sahibiyle Arıza ve Bakım Görüşmesi",
    titleEn: "Reporting an Urgent Maintenance Issue",
    shortLabelTr: "Ev Arızası & Bakım",
    register: "spoken",
    keywords: [
      "landlord", "maintenance", "repair", "leak", "pipe", "plumber", "heater",
      "radiator", "ac", "electricity", "sink", "clog", "tenant", "schedule",
      "inspect", "damage", "urgent", "super", "fix", "request",
    ],
    openers: [
      {
        en: "When a steady drip started leaking through the bathroom ceiling on a Sunday evening, I sent a time-stamped video to the property manager instead of waiting for Monday morning.",
        tr: "Bir Pazar akşamı banyo tavanından düzenli damlalar akmaya başlayınca, Pazartesi sabahını beklemek yerine bina yöneticisine saat damgalı bir video gönderdim.",
      },
      {
        en: "Dealing with apartment maintenance goes much smoother when you document the exact symptom in writing rather than relying on a quick hallway conversation with the super.",
        tr: "Apartman bakım işleri, kapıcıyla koridorda yapılan hızlı bir sohbete güvenmek yerine sorunun tam belirtisini yazılı olarak belgelediğinizde çok daha sorunsuz ilerler.",
      },
    ],
    storyBeats: [
      {
        en: "I asked whether the plumber would need permission to enter while I was at work, and made sure we agreed on a two-hour arrival window in writing.",
        tr: "Tesisatçının ben işteyken içeri girmek için izne ihtiyacı olup olmadığını sordum ve iki saatlik bir geliş aralığı konusunda yazılı olarak anlaştığımızdan emin oldum.",
      },
      {
        en: "Once the technician opened the panel under the sink, he realized a corroded valve had been slowly dripping for months before finally giving out.",
        tr: "Teknisyen lavabonun altındaki kapağı açtığında, paslanmış bir vananın sonunda tamamen bozulmadan önce aylardır yavaş yavaş sızdırdığını fark etti.",
      },
    ],
    leadIns: [
      { enPrefix: "While coordinating the repair visit with the property manager, ", trPrefix: "Bina yöneticisiyle tamir ziyaretini ayarlarken " },
      { enPrefix: "After submitting an urgent maintenance ticket through the tenant portal, ", trPrefix: "Kiracı portalından acil bakım talebi açtıktan sonra " },
    ],
    closings: [
      {
        en: "A calm, well-documented follow-up email usually gets repairs scheduled twice as fast as an angry voicemail.",
        tr: "Sakin ve iyi belgelenmiş bir takip e-postası, öfkeli bir sesli mesajdan genellikle iki kat daha hızlı tamir randevusu alınmasını sağlar.",
      },
      {
        en: "By the time the plaster dried and the heat kicked back on, I was glad I had spoken up before the leak caused major drywall damage.",
        tr: "Alçı kuruyup kalorifer tekrar devreye girdiğinde, sızıntı ciddi alçıpan hasarına yol açmadan durumu bildirdiğime sevindim.",
      },
    ],
  },
  {
    id: "sc-bill-negotiation",
    categoryId: "banking-housing",
    titleTr: "İnternet veya Telefon Faturası Pazarlığı",
    titleEn: "Negotiating a Lower Internet or Phone Bill",
    shortLabelTr: "Fatura Pazarlığı",
    register: "spoken",
    keywords: [
      "bill", "plan", "promotional", "rate", "increase", "cancel", "retention",
      "provider", "internet", "mobile", "carrier", "discount", "fee", "switch",
      "competitor", "customer", "loyalty", "contract", "monthly", "save",
    ],
    openers: [
      {
        en: "The day my twelve-month promotional internet rate expired, the bill quietly jumped by thirty-five dollars, so I called customer support prepared to switch providers.",
        tr: "On iki aylık indirimli internet tarifemin bittiği gün fatura sessizce otuz beş dolar artınca, sağlayıcı değiştirmeye hazır bir şekilde müşteri hizmetlerini aradım.",
      },
      {
        en: "Most Americans learn eventually that staying polite while asking to be transferred to the retention department is the single most effective way to lower a bloated telecom bill.",
        tr: "Çoğu Amerikalı zamanla, nazik kalırken müşteri elde tutma birimine aktarılmasını istemenin şişmiş bir telekom faturasını düşürmenin en etkili yolu olduğunu öğrenir.",
      },
    ],
    storyBeats: [
      {
        en: "I quoted the exact fiber offer their competitor was advertising for my ZIP code and asked whether they could match it for a loyal customer who never missed a payment.",
        tr: "Rakiplerinin benim posta kodum için duyurduğu fiber teklifini tam fiyatıyla söyledim ve tek bir ödemeyi bile aksatmamış sadık bir müşteri için aynı fiyatı verip veremeyeceklerini sordum.",
      },
      {
        en: "After putting me on hold for four minutes, the representative returned with a loyalty credit that kept my speed the same while cutting twenty-five dollars off every month.",
        tr: "Beni dört dakika hatta beklettikten sonra temsilci, hızımı sabit tutarken her ay faturamdan yirmi beş dolar düşen bir sadakat indirimiyle geri döndü.",
      },
    ],
    leadIns: [
      { enPrefix: "While negotiating my monthly plan with the retention specialist, ", trPrefix: "Müşteri elde tutma uzmanıyla aylık tarifemi pazarlık ederken " },
      { enPrefix: "After noticing the sudden jump on my utility statement, ", trPrefix: "Faturamdaki ani artışı fark ettikten sonra " },
    ],
    closings: [
      {
        en: "I asked for a confirmation email before hanging up and set a calendar reminder eleven months out so the rate hike will not catch me off guard again.",
        tr: "Telefonu kapatmadan önce bir onay e-postası istedim ve fiyat artışı beni bir daha hazırlıksız yakalamasın diye on bir ay sonrasına takvim hatırlatıcısı kurdum.",
      },
      {
        en: "Twenty minutes of calm preparation easily saved three hundred dollars over the next year without changing a single router cable.",
        tr: "Yirmi dakikalık sakin bir hazırlık, tek bir modem kablosuna bile dokunmadan önümüzdeki yıl için kolayca üç yüz dolar tasarruf sağladı.",
      },
    ],
  },
  {
    id: "sc-tax-season",
    categoryId: "banking-housing",
    titleTr: "Vergi Sezonu ve Fatura Düzeni",
    titleEn: "Navigating US Tax Season and Receipts",
    shortLabelTr: "Vergi Sezonu",
    register: "narrative",
    keywords: [
      "tax", "return", "file", "deadline", "refund", "deduction", "income",
      "receipt", "accountant", "form", "withholding", "expense", "freelance",
      "document", "audit", "owe", "estimate", "quarterly", "records",
    ],
    openers: [
      {
        en: "Every spring before the April fifteenth deadline, kitchen tables across the country disappear under W-2 forms, freelance invoices, and spreadsheets of deductible expenses.",
        tr: "Her bahar on beş Nisan son tarihinden önce, ülke genelindeki mutfak masaları W-2 formları, serbest çalışma faturaları ve vergiden düşülebilir gider tablolarının altında kaybolur.",
      },
      {
        en: "Filing taxes for the first time with both a regular paycheck and side-project income taught me why keeping organized digital receipts all year is worth every second.",
        tr: "Hem düzenli maaş hem de yan proje geliriyle ilk kez vergi beyannamesi vermek, yıl boyunca düzenli dijital fiş tutmanın neden her saniyesine değdiğini bana öğretti.",
      },
    ],
    storyBeats: [
      {
        en: "I double-checked whether my employer had withheld enough federal and state tax so I would not be blindsided by an unexpected balance due at filing time.",
        tr: "Beyanname zamanında beklenmedik bir vergi borcuyla şoke olmamak için işverenimin yeterli federal ve eyalet vergisi kesip kesmediğini iki kez kontrol ettim.",
      },
      {
        en: "A brief consultation with a licensed CPA cleared up two confusing state residency rules that online tax software had flagged with vague warnings.",
        tr: "Lisanslı bir mali müşavirle yaptığım kısa bir görüşme, çevrimiçi vergi yazılımının muğlak uyarılarla işaretlediği iki kafa karıştırıcı eyalet ikamet kuralını netleştirdi.",
      },
    ],
    leadIns: [
      { enPrefix: "While sorting through last year's tax forms and receipts, ", trPrefix: "Geçen yılın vergi formlarını ve fişlerini ayıklarken " },
      { enPrefix: "As the April filing deadline crept closer, ", trPrefix: "Nisan beyanname son tarihi giderek yaklaşırken " },
    ],
    closings: [
      {
        en: "Seeing the electronic confirmation accepted by both federal and state portals lifted a weight that had been sitting on my shoulders since February.",
        tr: "Elektronik onayın hem federal hem de eyalet sistemleri tarafından kabul edildiğini görmek, Şubat ayından beri omuzlarımda duran bir yükü kaldırdı.",
      },
      {
        en: "I immediately created a clean folder for next year's statements so future me will never have to dig through twelve months of emails in one weekend.",
        tr: "Gelecekteki halim bir hafta sonunda on iki aylık e-postaları karıştırmak zorunda kalmasın diye hemen gelecek yılın ekstreleri için düzenli bir klasör açtım.",
      },
    ],
  },
  {
    id: "sc-used-car-negotiation",
    categoryId: "banking-housing",
    titleTr: "İkinci El Araba Pazarlığı ve Ekspertiz",
    titleEn: "Inspecting and Negotiating a Used Car",
    shortLabelTr: "İkinci El Araba",
    register: "spoken",
    keywords: [
      "car", "vehicle", "mileage", "dealer", "inspect", "mechanic", "brake",
      "tire", "engine", "accident", "history", "title", "insurance", "loan",
      "negotiate", "offer", "warranty", "test", "drive", "price",
    ],
    openers: [
      {
        en: "Shopping for a reliable used car in the suburbs quickly teaches you to look past a glossy wax job and ask straight away for the maintenance log and vehicle history report.",
        tr: "Banliyölerde güvenilir bir ikinci el araba aramak, parlak cilaya kanmamayı ve doğrudan bakım defteriyle araç geçmiş raporunu istemeyi çabucak öğretir.",
      },
      {
        en: "Before making an offer at the dealership, I insisted on taking the sedan to an independent mechanic for a pre-purchase inspection—a non-negotiable step for any smart buyer.",
        tr: "Galeride teklif vermeden önce, her akıllı alıcı için pazarlıksız bir adım olarak sedan aracı bağımsız bir ustaya satın alma öncesi ekspertize götürmekte ısrar ettim.",
      },
    ],
    storyBeats: [
      {
        en: "The mechanic spotted worn rear brake pads and tires with only one season left on them, giving me concrete leverage to bring the out-the-door price down by twelve hundred dollars.",
        tr: "Usta aşınmış arka fren balatalarını ve yalnızca tek mevsim ömrü kalmış lastikleri tespit etti; bu da anahtar teslim fiyatı bin iki yüz dolar aşağı çekmem için somut bir koz verdi.",
      },
      {
        en: "When the finance desk tried to slip in an overpriced extended warranty and paint protection package, I calmly asked them to strip out every add-on we had not discussed.",
        tr: "Finans masası fahiş fiyatlı bir uzatılmış garanti ve boya koruma paketi eklemeye çalışınca, konuşmadığımız tüm ekstraları sakince çıkarmalarını istedim.",
      },
    ],
    leadIns: [
      { enPrefix: "After reviewing the mechanic's inspection sheet at the dealership, ", trPrefix: "Galeride ustanın ekspertiz raporunu inceledikten sonra " },
      { enPrefix: "While negotiating the final out-the-door price for the car, ", trPrefix: "Aracın son anahtar teslim fiyatı üzerinde pazarlık ederken " },
    ],
    closings: [
      {
        en: "Being genuinely willing to walk away from the table is still the strongest negotiating tactic you can bring onto a car lot.",
        tr: "Masadan gerçekten kalkıp gitmeye hazır olmak, bir araba galerisine götürebileceğiniz hâlâ en güçlü pazarlık taktiğidir.",
      },
      {
        en: "Driving home with a clean title, fair financing, and zero hidden dealer fees made every hour of research completely worthwhile.",
        tr: "Temiz bir ruhsat, makul bir finansman ve sıfır gizli galeri ücretiyle eve dönmek, yapılan her saatlik araştırmaya fazlasıyla değdi.",
      },
    ],
  },
  {
    id: "sc-budget-savings",
    categoryId: "banking-housing",
    titleTr: "Aylık Bütçe ve Birikim Planı",
    titleEn: "Building a Realistic Monthly Budget",
    shortLabelTr: "Bütçe & Birikim",
    register: "narrative",
    keywords: [
      "budget", "savings", "expense", "income", "emergency", "fund", "invest",
      "rent", "groceries", "subscription", "habit", "track", "goal", "spend",
      "cut", "balance", "retire", "financial", "discipline", "plan",
    ],
    openers: [
      {
        en: "The first time I tracked every single swipe for thirty days without judging myself, I was genuinely shocked by how much small convenience purchases added up by the end of the month.",
        tr: "Kendimi yargılamadan otuz gün boyunca her tek kart harcamasını kaydettiğim ilk seferde, küçük kolaylık harcamalarının ay sonunda ne kadar büyüdüğünü görünce gerçekten şaşırdım.",
      },
      {
        en: "A realistic budget is not about punishing yourself over a four-dollar coffee; it is about deciding where your money should go before automatic bills and impulse orders decide for you.",
        tr: "Gerçekçi bir bütçe dört dolarlık bir kahve için kendini cezalandırmak değildir; otomatik faturalar ve anlık siparişler senin yerine karar vermeden önce paranı nereye yönlendireceğine karar vermektir.",
      },
    ],
    storyBeats: [
      {
        en: "Automating a modest transfer into my emergency fund on payday worked far better than promising myself I would save whatever happened to be left over on the thirtieth.",
        tr: "Maaş gününde acil durum fonuma mütevazı bir tutarı otomatik aktarmak, ayın otuzunda geriye ne kalırsa biriktireceğime söz vermekten çok daha iyi işledi.",
      },
      {
        en: "Auditing three forgotten streaming trials and cooking twice as often during the workweek freed up nearly four hundred dollars without making life feel stripped down.",
        tr: "Unutulmuş üç dijital platform denemesini iptal etmek ve hafta içi iki kat daha sık yemek pişirmek, hayatı kısıtlanmış hissettirmeden neredeyse dört yüz dolar açığa çıkardı.",
      },
    ],
    leadIns: [
      { enPrefix: "While reviewing our monthly budget spreadsheet on Sunday night, ", trPrefix: "Pazar akşamı aylık bütçe tablomuzu gözden geçirirken " },
      { enPrefix: "Once I set clear priorities for saving and spending, ", trPrefix: "Birikim ve harcama için net öncelikler belirledikten sonra " },
    ],
    closings: [
      {
        en: "Having three months of living expenses sitting untouched in savings changes how calmly you make career and life decisions.",
        tr: "Üç aylık yaşam giderinin birikimde dokunulmadan durması, kariyer ve hayat kararlarını ne kadar sakin verdiğini kökten değiştirir.",
      },
      {
        en: "Small, repeatable adjustments beat extreme short-term spending freezes every single time.",
        tr: "Küçük ve sürdürülebilir düzenlemeler, her seferinde aşırı ve kısa ömürlü harcama yasaklarından daha iyi sonuç verir.",
      },
    ],
  },

  // =========================================================================
  // 5. ALIŞVERİŞ, HİZMETLER VE GÜNLÜK İŞLER (37–45)
  // =========================================================================
  {
    id: "sc-store-return",
    categoryId: "shopping-services",
    titleTr: "Mağazada İade veya Değişim Yapma",
    titleEn: "Making a Return or Exchange at Customer Service",
    shortLabelTr: "Mağaza İade & Değişim",
    register: "spoken",
    keywords: [
      "return", "exchange", "receipt", "refund", "store", "credit", "policy",
      "defective", "damaged", "size", "tag", "counter", "manager", "original",
      "payment", "warranty", "item", "purchase", "customer", "service",
    ],
    openers: [
      {
        en: "When the winter jacket I ordered online arrived with a broken zipper, I brought the packing slip to the customer service counter to ask for a straight exchange rather than store credit.",
        tr: "İnternetten sipariş ettiğim kışlık mont bozuk fermuarla gelince, hediye çeki yerine doğrudan değişim istemek için irsaliyeyle birlikte müşteri hizmetleri bankosuna gittim.",
      },
      {
        en: "Most major American retailers have surprisingly flexible return windows, provided the tags are still attached and you have either the receipt or the original card you paid with.",
        tr: "Büyük Amerikan perakendecilerinin çoğu, etiketler hâlâ üzerindeyse ve fişiniz ya da ödeme yaptığınız orijinal kart yanınızdaysa şaşırtıcı derecede esnek iade süreleri sunar.",
      },
    ],
    storyBeats: [
      {
        en: "The associate checked the inventory on her handheld scanner and offered to ship the right size straight to my apartment free of charge since the store was out of stock.",
        tr: "Satış görevlisi el terminalinden stoğu kontrol etti ve mağazada kalmadığı için doğru bedeni ücretsiz olarak doğrudan evime kargolamayı teklif etti.",
      },
      {
        en: "I made sure the refund went back to my original debit card rather than a gift card, and kept the return receipt until the pending credit actually posted.",
        tr: "İadenin hediye kartı yerine orijinal banka kartıma yatırıldığından emin oldum ve bekleyen iade hesaba geçene kadar iade fişini sakladım.",
      },
    ],
    leadIns: [
      { enPrefix: "Standing at the store's returns counter with my receipt, ", trPrefix: "Elimde fişle mağazanın iade bankosunda beklerken " },
      { enPrefix: "While sorting out an exchange for the defective item, ", trPrefix: "Kusurlu ürün için değişim işlemini hallederken " },
    ],
    closings: [
      {
        en: "Treating the service desk clerk like a teammate instead of an adversary almost always gets tricky policy exceptions resolved smoothly.",
        tr: "Müşteri hizmetleri görevlisine rakip değil takım arkadaşı gibi davranmak, zorlu politika istisnalarının neredeyse her zaman pürüzsüz çözülmesini sağlar.",
      },
      {
        en: "Within five minutes I had a printed confirmation in my wallet and the replacement order already queued for delivery.",
        tr: "Beş dakika içinde cüzdanımda basılı onay fişi vardı ve yeni ürün siparişi çoktan teslimat sırasına alınmıştı.",
      },
    ],
  },
  {
    id: "sc-costco-trader-joes",
    categoryId: "shopping-services",
    titleTr: "Süpermarkette Haftalık Alışveriş",
    titleEn: "Weekly Grocery Run at Costco or Trader Joe's",
    shortLabelTr: "Süpermarket Alışverişi",
    register: "spoken",
    keywords: [
      "grocery", "aisle", "produce", "organic", "fresh", "cart", "checkout",
      "bulk", "coupon", "discount", "pantry", "ingredient", "frozen", "dairy",
      "bakery", "cashier", "bag", "list", "price", "supermarket",
    ],
    openers: [
      {
        en: "Going to Trader Joe's on a Sunday afternoon without a grocery list is practically a guarantee that you will walk out with three seasonal snacks and somehow forget olive oil.",
        tr: "Pazar öğleden sonra alışveriş listesi olmadan Trader Joe's'a gitmek, üç mevsimlik atıştırmalıkla çıkıp zeytinyağını bir şekilde unutmanın neredeyse garantisidir.",
      },
      {
        en: "Once you learn which staples are worth buying in bulk at Costco and which fresh produce is better picked up at a smaller neighborhood market, weekly meal prep becomes much cheaper.",
        tr: "Hangi temel gıdaları Costco'dan toplu almanın değdiğini, hangi taze sebze-meyvelerin ise küçük mahalle marketinden daha iyi çıktığını öğrendiğinizde haftalık yemek hazırlığı çok daha ucuza gelir.",
      },
    ],
    storyBeats: [
      {
        en: "I compared unit prices per ounce on the shelf tags instead of trusting the bright yellow 'sale' stickers, which often hide smaller package sizes.",
        tr: "Çoğu zaman küçültülmüş paketleri gizleyen parlak sarı 'indirim' etiketlerine güvenmek yerine, raf etiketlerindeki ons başına birim fiyatları karşılaştırdım.",
      },
      {
        en: "At checkout, the cashier noticed my reusable tote bags, chatted briefly about a new pasta sauce I was trying, and packed the cold items together so nothing melted on the walk home.",
        tr: "Kasada kasiyer bez torbalarımı fark etti, yeni denediğim makarna sosu hakkında kısaca sohbet etti ve eve yürürken hiçbir şey erimesin diye soğuk ürünleri bir arada paketledi.",
      },
    ],
    leadIns: [
      { enPrefix: "Pushing my cart down the crowded grocery aisles, ", trPrefix: "Kalabalık market koridorlarında alışveriş arabasını sürerken " },
      { enPrefix: "While checking off our weekly meal-prep list at the market, ", trPrefix: "Markette haftalık yemek listemizi kontrol ederken " },
    ],
    closings: [
      {
        en: "Spending forty-five focused minutes shopping on Saturday morning saves both takeout money and weeknight decision fatigue.",
        tr: "Cumartesi sabahı odaklanarak kırk beş dakika alışveriş yapmak, hem dışarıdan sipariş masrafından hem de hafta içi akşamları ne yiyeceğini düşünme yorgunluğundan kurtarır.",
      },
      {
        en: "By the time everything was washed and stocked in the fridge, the whole week ahead felt noticeably more organized.",
        tr: "Her şey yıkanıp buzdolabına yerleştirildiğinde, önümüzdeki tüm hafta belirgin biçimde daha düzenli hissettirdi.",
      },
    ],
  },
  {
    id: "sc-american-barber",
    categoryId: "shopping-services",
    titleTr: "Berber veya Kuaförde Saç Modeli Tarifi",
    titleEn: "Explaining Your Haircut at an American Barbershop",
    shortLabelTr: "Berber & Kuaför",
    register: "spoken",
    keywords: [
      "haircut", "barber", "salon", "trim", "fade", "layers", "length", "scissors",
      "clippers", "shampoo", "mirror", "style", "appointment", "walk-in", "tip",
      "bangs", "beard", "natural", "photo", "request",
    ],
    openers: [
      {
        en: "Walking into a new barbershop and trying to describe your exact haircut in English is far easier once you know guard numbers, taper terms, and how to bring a clear reference photo.",
        tr: "Yeni bir berbere girip tam istediğiniz saç kesimini İngilizce tarif etmek, makine numaralarını, geçiş terimlerini ve net bir referans fotoğrafı getirmeyi bildiğinizde çok daha kolay olur.",
      },
      {
        en: "Rather than saying 'just a little shorter,' I explained that I wanted a low taper on the sides, scissors only on top, and enough length left to keep it natural as it grows out.",
        tr: "'Sadece biraz kısalsın' demek yerine, yanlarda hafif bir geçiş, üstte yalnızca makas ve uzarken doğal duracak kadar uzunluk bırakılmasını istediğimi anlattım.",
      },
    ],
    storyBeats: [
      {
        en: "Halfway through the cut, the stylist paused and asked how the weight felt around the crown before blending the back so we could adjust early if needed.",
        tr: "Kesimin ortasında kuaför durup arka kısmı kaynaştırmadan önce tepe bölgesindeki yoğunluğun nasıl hissettirdiğini sordu ki gerekirse erkenden ayarlayabilelim.",
      },
      {
        en: "When he held up the hand mirror at the end, I asked him to clean up the neckline slightly and skip heavy styling gel so I could see how it actually sat.",
        tr: "Sonunda el aynasını tuttuğunda ense çizgisini biraz daha toparlamasını ve saçın gerçekte nasıl durduğunu görebilmem için ağır şekillendirici jöle sürmemesini rica ettim.",
      },
    ],
    leadIns: [
      { enPrefix: "Sitting in the barber's chair before the first snip, ", trPrefix: "İlk makas darbesinden önce berber koltuğunda otururken " },
      { enPrefix: "While describing how I wanted my hair styled at the salon, ", trPrefix: "Kuaförde saçımın nasıl şekillendirilmesini istediğimi tarif ederken " },
    ],
    closings: [
      {
        en: "Once you find a barber who actually listens instead of rushing through a template cut, you gladly tip well and book with them every single month.",
        tr: "Kalıp bir kesimi aceleyle geçmek yerine gerçekten dinleyen bir berber bulduğunuzda, gönül rahatlığıyla iyi bahşiş bırakır ve her ay ondan randevu alırsınız.",
      },
      {
        en: "Stepping back out onto the sidewalk with a sharp, clean cut gives you an instant boost of confidence for the rest of the week.",
        tr: "Temiz ve özenli bir kesimle yeniden kaldırıma adım atmak, haftanın geri kalanı için insana anında özgüven verir.",
      },
    ],
  },
  {
    id: "sc-electronics-store",
    categoryId: "shopping-services",
    titleTr: "Teknoloji Mağazasında Ürün Karşılaştırma",
    titleEn: "Comparing Laptops and Gear at an Electronics Store",
    shortLabelTr: "Teknoloji Mağazası",
    register: "spoken",
    keywords: [
      "laptop", "battery", "storage", "memory", "screen", "display", "warranty",
      "compare", "specs", "model", "upgrade", "price", "match", "adapter",
      "headphones", "device", "performance", "portable", "review", "tech",
    ],
    openers: [
      {
        en: "Testing two laptops side by side at an electronics store tells you things online spec sheets never capture, like keyboard feel, screen glare, and how solid the hinge actually feels.",
        tr: "Bir teknoloji mağazasında iki dizüstü bilgisayarı yan yana denemek, klavye hissi, ekran parlaması ve menteşenin gerçek sağlamlığı gibi teknik özellik tablolarının asla göstermediği şeyleri ortaya koyar.",
      },
      {
        en: "When the sales associate immediately pointed me toward the most expensive flagship model, I steered the conversation back to battery life, weight, and whether I could upgrade the storage later.",
        tr: "Satış danışmanı beni doğrudan en pahalı amiral gemisi modele yönlendirince, konuşmayı pil ömrüne, ağırlığa ve depolamayı sonradan yükseltip yükseltemeyeceğime geri çektim.",
      },
    ],
    storyBeats: [
      {
        en: "I asked whether the store would price-match an authorized online retailer and double-checked what the manufacturer's standard warranty actually covered without an extra protection plan.",
        tr: "Mağazanın yetkili bir çevrimiçi satıcının fiyatıyla eşleştirme yapıp yapmayacağını sordum ve ek koruma paketi olmadan üreticinin standart garantisinin gerçekte neleri kapsadığını doğruladım.",
      },
      {
        en: "Comparing the mid-tier model with extra RAM against the pricier version with a faster chip made it obvious which upgrade would matter for everyday multitasking.",
        tr: "Daha fazla RAM'li orta segment modeli daha hızlı işlemcili pahalı versiyonla kıyaslamak, günlük çoklu görevde hangi yükseltmenin gerçekten fark yaratacağını açıkça gösterdi.",
      },
    ],
    leadIns: [
      { enPrefix: "While comparing laptop models with the store specialist, ", trPrefix: "Mağaza uzmanıyla dizüstü bilgisayar modellerini karşılaştırırken " },
      { enPrefix: "Before deciding which tech upgrade was actually worth the money, ", trPrefix: "Hangi teknoloji yükseltmesinin parasına gerçekten değeceğine karar vermeden önce " },
    ],
    closings: [
      {
        en: "Taking ten minutes to test the device in person and ask targeted questions kept me from overpaying for features I would never use.",
        tr: "Cihazı bizzat denemek ve hedefe yönelik sorular sormak için on dakika ayırmak, asla kullanmayacağım özelliklere fazladan para ödememi engelledi.",
      },
      {
        en: "Leaving with the exact machine I needed—and a confirmed thirty-day price-match guarantee—felt like a genuine win.",
        tr: "Tam ihtiyacım olan bilgisayarla ve onaylanmış otuz günlük fiyat eşleştirme garantisiyle mağazadan çıkmak gerçek bir kazanç gibi hissettirdi.",
      },
    ],
  },
  {
    id: "sc-phone-laptop-repair",
    categoryId: "shopping-services",
    titleTr: "Telefon veya Laptop Tamircisiyle Görüşme",
    titleEn: "Talking Through a Phone or Laptop Repair",
    shortLabelTr: "Cihaz Tamiri",
    register: "spoken",
    keywords: [
      "repair", "screen", "crack", "battery", "backup", "data", "diagnostic",
      "quote", "estimate", "part", "replace", "technician", "warranty", "port",
      "overheat", "water", "damage", "pickup", "turnaround", "device",
    ],
    openers: [
      {
        en: "After my laptop's charging port stopped recognizing any cable right before a busy workweek, I brought it into an independent repair shop for a same-day diagnostic.",
        tr: "Yoğun bir iş haftasının hemen öncesinde bilgisayarımın şarj girişi hiçbir kabloyu tanımayınca, aynı gün arıza tespiti için bağımsız bir tamir servisine götürdüm.",
      },
      {
        en: "Before handing over a phone with a cracked screen, I made sure my cloud backup was complete and asked whether the repair used genuine replacement parts or aftermarket glass.",
        tr: "Ekranı çatlak bir telefonu teslim etmeden önce bulut yedeğimin tamamlandığından emin oldum ve tamirde orijinal yedek parça mı yoksa yan sanayi cam mı kullanıldığını sordum.",
      },
    ],
    storyBeats: [
      {
        en: "The technician gave me a written estimate up front and promised to call before replacing anything extra if he uncovered hidden liquid corrosion on the logic board.",
        tr: "Teknisyen baştan yazılı bir fiyat teklifi verdi ve anakartta gizli sıvı oksitlenmesi bulursa ek bir parça değiştirmeden önce mutlaka arayacağına söz verdi.",
      },
      {
        en: "Luckily, the issue turned out to be a worn-out battery swelling slightly against the trackpad rather than a full motherboard failure, cutting the quote in half.",
        tr: "Neyse ki sorun komple bir anakart arızası değil, dokunmatik yüzeye hafifçe baskı yapan ömrü dolmuş bir batarya çıktı ve teklif yarıya indi.",
      },
    ],
    leadIns: [
      { enPrefix: "At the repair shop counter while reviewing the diagnostic quote, ", trPrefix: "Tamir servisi bankosunda arıza tespit teklifini incelerken " },
      { enPrefix: "Before leaving my device with the technician overnight, ", trPrefix: "Cihazımı gece için teknisyene bırakmadan önce " },
    ],
    closings: [
      {
        en: "Picking up a freshly cleaned laptop with a ninety-day labor warranty felt far smarter than rushing out to finance a brand-new machine.",
        tr: "Doksan gün işçilik garantili, temizlenmiş bir bilgisayarı teslim almak, koşup yepyeni bir cihazı taksitle almaktan çok daha akıllıca hissettirdi.",
      },
      {
        en: "That brief scare finally convinced me to turn on automated daily backups so a hardware glitch never costs me an entire week of work.",
        tr: "Bu kısa panik, bir donanım aksaklığının asla bir haftalık emeğime mal olmaması için otomatik günlük yedeklemeleri açmaya sonunda beni ikna etti.",
      },
    ],
  },
  {
    id: "sc-post-office-shipping",
    categoryId: "shopping-services",
    titleTr: "Kargo ve Postanede Yurtdışı Gönderi",
    titleEn: "Shipping an International Package at the Post Office",
    shortLabelTr: "Kargo & Postane",
    register: "spoken",
    keywords: [
      "package", "parcel", "ship", "mail", "customs", "form", "declare",
      "tracking", "insurance", "weight", "postage", "delivery", "priority",
      "address", "fragile", "label", "counter", "international", "box", "delay",
    ],
    openers: [
      {
        en: "Sending a care package overseas at the post office requires more than taping up a box—you have to itemize every object on the customs declaration and choose whether tracking and insurance are worth the extra cost.",
        tr: "Postaneden yurt dışına bir hediye kolisi göndermek kutuyu bantlamaktan fazlasını gerektirir; gümrük beyannamesine her eşyayı tek tek yazmanız ve takip ile sigortanın ek maliyete değip değmeyeceğine karar vermeniz gerekir.",
      },
      {
        en: "When the clerk weighed my parcel on the counter scale, she pointed out that switching to a flat-rate priority box would shave nearly twenty dollars off the international postage.",
        tr: "Görevli kolimi bankodaki tartıya koyduğunda, sabit ücretli öncelikli kutuya geçmenin uluslararası posta ücretinden neredeyse yirmi dolar düşüreceğini belirtti.",
      },
    ],
    storyBeats: [
      {
        en: "I double-checked the recipient's phone number and postal code on the label so the local courier abroad would not return the package after a single missed delivery attempt.",
        tr: "Yurt dışındaki yerel kurye tek bir başarısız teslimat denemesinin ardından paketi iade etmesin diye etiket üzerindeki alıcı telefonunu ve posta kodunu iki kez kontrol ettim.",
      },
      {
        en: "She also reminded me which items—like lithium batteries or liquids—trigger automatic customs holds and could delay the shipment by weeks.",
        tr: "Ayrıca lityum piller veya sıvılar gibi hangi ürünlerin otomatik gümrük bekletmesine yol açtığını ve gönderiyi haftalarca geciktirebileceğini de hatırlattı.",
      },
    ],
    leadIns: [
      { enPrefix: "While filling out the customs form at the post office counter, ", trPrefix: "Postane bankosunda gümrük formunu doldururken " },
      { enPrefix: "After comparing express and standard shipping rates, ", trPrefix: "Hızlı ve standart kargo ücretlerini karşılaştırdıktan sonra " },
    ],
    closings: [
      {
        en: "Snapping a photo of the tracking receipt before leaving the counter saved me later when my family wanted live updates as the parcel cleared customs.",
        tr: "Bankodan ayrılmadan önce takip fişinin fotoğrafını çekmek, paket gümrükten geçerken ailem canlı durum sorduğunda sonradan çok işime yaradı.",
      },
      {
        en: "Ten days later, getting a photo of the intact box on their kitchen table made the brief line at the post office completely worth it.",
        tr: "On gün sonra kutunun hasarsız biçimde mutfak masalarının üzerinde durduğu fotoğrafı almak, postanede beklenen kısa sıraya fazlasıyla değdi.",
      },
    ],
  },
  {
    id: "sc-dry-cleaning-laundromat",
    categoryId: "shopping-services",
    titleTr: "Kuru Temizleme ve Çamaşırhane",
    titleEn: "Dropping Off Dry Cleaning and Using a Laundromat",
    shortLabelTr: "Kuru Temizleme",
    register: "spoken",
    keywords: [
      "laundry", "dry", "clean", "stain", "collar", "press", "iron", "delicate",
      "fabric", "suit", "coat", "detergent", "dryer", "shrink", "pickup",
      "ticket", "alteration", "hem", "button", "laundromat",
    ],
    openers: [
      {
        en: "Dropping off a wool blazer with a stubborn coffee stain at the neighborhood dry cleaner taught me to point out every spot immediately instead of assuming they will catch it under bright lights.",
        tr: "Üzerinde inatçı bir kahve lekesi olan yün ceketi mahalledeki kuru temizlemeciye bırakmak, güçlü ışık altında nasıl olsa görürler diye varsaymak yerine her lekeyi hemen göstermeyi bana öğretti.",
      },
      {
        en: "Living in an older city apartment without in-unit laundry means turning a weekly laundromat trip into a smooth routine—sorting delicate fabrics, watching dryer heat, and never leaving clothes unattended.",
        tr: "Daire içi çamaşır makinesi olmayan eski bir şehir apartmanında yaşamak, haftalık çamaşırhane işini hassas kumaşları ayırarak, kurutma ısısını ayarlayarak ve çamaşırları başıboş bırakmayarak pürüzsüz bir rutine dönüştürmeyi gerektirir.",
      },
    ],
    storyBeats: [
      {
        en: "The owner inspected the fabric label, warned me that the stain might need a gentle pre-treatment, and also offered to sew a loose cuff button back on before Thursday pickup.",
        tr: "Dükkan sahibi kumaş etiketini inceledi, lekenin nazik bir ön işlem gerektirebileceğini söyledi ve Perşembe teslimatından önce gevşeyen manşet düğmesini de dikmeyi teklif etti.",
      },
      {
        en: "I asked for light starch on my dress shirts and made sure they would come back on hangers rather than folded tightly in a plastic bag.",
        tr: "Gömleklerime hafif kola uygulanmasını istedim ve plastik poşette sıkışık katlanmak yerine askıda geri verileceklerinden emin oldum.",
      },
    ],
    leadIns: [
      { enPrefix: "At the neighborhood dry cleaner before the weekend rush, ", trPrefix: "Hafta sonu yoğunluğundan önce mahalledeki kuru temizlemecide " },
      { enPrefix: "While sorting my weekly wash at the laundromat, ", trPrefix: "Çamaşırhanede haftalık çamaşırlarımı ayırırken " },
    ],
    closings: [
      {
        en: "Finding a dependable local cleaner who also handles quick hem alterations saves an enormous amount of time before big interviews or weddings.",
        tr: "Hızlı paça tadilatlarını da yapan güvenilir bir yerel kuru temizlemeci bulmak, önemli mülakatlar ya da düğünler öncesinde muazzam zaman kazandırır.",
      },
      {
        en: "When I picked up the blazer two days later, the stain was completely gone and the jacket looked sharper than the day I bought it.",
        tr: "İki gün sonra ceketi teslim aldığımda leke tamamen kaybolmuştu ve ceket aldığım günkünden bile daha diri görünüyordu.",
      },
    ],
  },
  {
    id: "sc-clothing-store-fit",
    categoryId: "shopping-services",
    titleTr: "Giyim Mağazasında Beden ve Kalıp Sorma",
    titleEn: "Asking About Sizing, Fit, and Tailoring",
    shortLabelTr: "Giyim & Beden",
    register: "spoken",
    keywords: [
      "size", "fit", "tight", "loose", "sleeve", "shoulder", "fabric", "cotton",
      "wool", "fitting", "room", "stock", "color", "shade", "tailor", "hem",
      "comfortable", "style", "try", "wardrobe",
    ],
    openers: [
      {
        en: "Because American clothing sizes vary wildly from one brand to another, stepping into the fitting room with two adjacent sizes almost always saves a second trip back to the rack.",
        tr: "Amerikan giyim bedenleri markadan markaya ciddi ölçüde değiştiği için, deneme kabinine iki ardışık bedenle girmek neredeyse her zaman rafa ikinci kez dönmekten kurtarır.",
      },
      {
        en: "When the pants fit cleanly at the waist but bunched slightly around the ankles, I asked the associate whether they carried a shorter inseam or offered complimentary hemming.",
        tr: "Pantolon belden tam oturup bileklerde hafifçe toplanınca, satış görevlisine daha kısa paça boyu bulunup bulunmadığını ya da ücretsiz paça kısaltma hizmeti sunup sunmadıklarını sordum.",
      },
    ],
    storyBeats: [
      {
        en: "She checked the back room for a darker navy shade and reminded me that hundred-percent linen tends to relax half a size after the first wear.",
        tr: "Arka depoda daha koyu bir lacivert tonu olup olmadığına baktı ve yüzde yüz ketenin ilk giymeden sonra yarım beden kadar esneyebileceğini hatırlattı.",
      },
      {
        en: "Checking the care tag before walking to the register stopped me from buying a 'dry clean only' everyday shirt I would have dreaded maintaining.",
        tr: "Kasaya yürümeden önce yıkama talimatı etiketine bakmak, bakımından üşeneceğim 'yalnızca kuru temizleme' ibareli bir günlük gömlek almamı engelledi.",
      },
    ],
    leadIns: [
      { enPrefix: "Stepping out of the fitting room to check the mirror, ", trPrefix: "Aynaya bakmak için deneme kabininden çıkarken " },
      { enPrefix: "While asking the store associate about fabric and fit, ", trPrefix: "Mağaza görevlisine kumaş ve kalıp hakkında soru sorarken " },
    ],
    closings: [
      {
        en: "Buying one well-tailored staple you genuinely enjoy wearing beats filling a closet with three discounted pieces that never quite feel right.",
        tr: "Giymekten gerçekten keyif aldığınız iyi kalıplı tek bir temel parça almak, hiç tam oturmayan üç indirimli parçayla dolabı doldurmaktan her zaman iyidir.",
      },
      {
        en: "Knowing how to explain subtle fit adjustments in English makes shopping feel effortless instead of awkward.",
        tr: "İnce kalıp düzenlemelerini İngilizce nasıl anlatacağını bilmek, alışverişi garip hissettirmek yerine son derece zahmetsiz kılar.",
      },
    ],
  },
  {
    id: "sc-furniture-delivery",
    categoryId: "shopping-services",
    titleTr: "Mobilya Teslimatı ve Kurulum Takibi",
    titleEn: "Coordinating Furniture Delivery and Assembly",
    shortLabelTr: "Mobilya Teslimatı",
    register: "spoken",
    keywords: [
      "furniture", "delivery", "window", "elevator", "stairs", "measure",
      "doorway", "assemble", "missing", "screw", "damaged", "couch", "desk",
      "dispatch", "driver", "building", "certificate", "schedule", "inspect", "box",
    ],
    openers: [
      {
        en: "Scheduling a couch delivery into a walk-up apartment means measuring the stairwell turns twice and confirming a narrow delivery window so you are not trapped waiting all day.",
        tr: "Asansörsüz bir apartmana koltuk teslimatı ayarlamak, merdiven dönüşlerini iki kez ölçmeyi ve bütün gün evde mahsur kalmamak için dar bir teslimat aralığı teyit etmeyi gerektirir.",
      },
      {
        en: "Half an hour before the truck arrived, the dispatch driver called to verify parking access and double-check whether the building required a service elevator reservation.",
        tr: "Kamyon gelmeden yarım saat önce sevkiyat şoförü arayıp park erişimini doğruladı ve binanın yük asansörü rezervasyonu isteyip istemediğini son kez kontrol etti.",
      },
    ],
    storyBeats: [
      {
        en: "Before signing the digital delivery pad, I unboxed the desk top to inspect the corners and immediately noted a small shipping dent on the driver's paperwork.",
        tr: "Dijital teslimat ekranını imzalamadan önce masa tablasını kutudan çıkarıp köşelerini inceledim ve küçük bir kargo ezilmesini anında şoförün tutanağına işlettim.",
      },
      {
        en: "When I later discovered two mounting bolts missing from the hardware pouch, customer support overnighted the replacement kit without making me disassemble the whole frame.",
        tr: "Sonradan vida poşetinde iki montaj cıvatasının eksik olduğunu fark ettiğimde, müşteri hizmetleri tüm iskeleti sökmeme gerek bırakmadan yedek seti ertesi gün kargoyla gönderdi.",
      },
    ],
    leadIns: [
      { enPrefix: "While coordinating the furniture drop-off with the delivery crew, ", trPrefix: "Teslimat ekibiyle mobilya indirme işini koordine ederken " },
      { enPrefix: "Before signing off on the newly delivered boxes, ", trPrefix: "Yeni teslim edilen kolilere onay imzası atmadan önce " },
    ],
    closings: [
      {
        en: "Inspecting bulky items while the delivery crew is still standing in the doorway prevents weeks of frustrating back-and-forth emails later.",
        tr: "Hacimli eşyaları teslimat ekibi hâlâ kapıdayken kontrol etmek, sonradan haftalar sürecek yorucu e-posta yazışmalarının önüne geçer.",
      },
      {
        en: "Once the cardboard was broken down and the desk finally sat level by the window, the apartment immediately started feeling like home.",
        tr: "Kartonlar parçalanıp masa sonunda pencere kenarında dengeli biçimde yerini aldığında, daire anında ev gibi hissettirmeye başladı.",
      },
    ],
  },

  // =========================================================================
  // 6. HABERLER, DÜNYA VE GÜNCEL OLAYLAR (46–54)
  // =========================================================================
  {
    id: "sc-evening-news",
    categoryId: "news-world",
    titleTr: "Akşam Haber Bülteni Özeti",
    titleEn: "Evening News Broadcast Roundup",
    shortLabelTr: "Akşam Haberleri",
    register: "news",
    keywords: [
      "news", "report", "anchor", "headline", "breaking", "official", "policy",
      "announce", "update", "correspondent", "briefing", "statement", "public",
      "source", "confirm", "investigation", "broadcast", "coverage", "national", "live",
    ],
    openers: [
      {
        en: "Tonight's evening broadcast opened with a developing story from Washington, where lawmakers scrambled to finalize a bipartisan funding bill hours before the midnight deadline.",
        tr: "Bu akşamki haber bülteni, milletvekillerinin gece yarısı son süresinden saatler önce iki partili bir bütçe tasarısını sonuca bağlamak için yarıştığı Washington'dan gelen sıcak bir gelişmeyle açıldı.",
      },
      {
        en: "Across major US networks, anchors spent the top of the hour piecing together verified updates from local correspondents rather than relying on unconfirmed social media clips.",
        tr: "Büyük Amerikan televizyon kanallarında sunucular, doğrulanmamış sosyal medya görüntülerine yaslanmak yerine bültenin ilk bölümünü yerel muhabirlerden gelen teyitli bilgileri bir araya getirmeye ayırdı.",
      },
    ],
    storyBeats: [
      {
        en: "Independent analysts noted that while the headline agreement avoids an immediate shutdown, several contentious provisions were simply pushed into next quarter's negotiations.",
        tr: "Bağımsız analistler, manşetlere çıkan anlaşmanın acil bir kapanmayı önlese de tartışmalı pek çok maddenin yalnızca gelecek çeyreğin müzakerelerine ertelendiğine dikkat çekti.",
      },
      {
        en: "Later in the half-hour, the broadcast pivoted to regional coverage, examining how rising shipping costs are quietly reshaping prices at neighborhood grocery stores.",
        tr: "Yarım saatlik yayının ilerleyen dakikalarında bülten bölgesel haberlere geçerek artan nakliye maliyetlerinin mahalle marketlerindeki fiyatları sessizce nasıl şekillendirdiğini inceledi.",
      },
    ],
    leadIns: [
      { enPrefix: "According to the latest evening news briefing, ", trPrefix: "Son akşam haber bültenine göre " },
      { enPrefix: "As national correspondents broke down the top headlines, ", trPrefix: "Ulusal muhabirler günün öne çıkan başlıklarını analiz ederken " },
    ],
    closings: [
      {
        en: "Comparing two thorough news summaries each evening leaves you far better informed than scrolling through alarming fragments all day.",
        tr: "Her akşam iki kapsamlı haber özetini karşılaştırmak, gün boyu endişe verici haber kırıntıları arasında gezinmekten çok daha iyi bilgilenmenizi sağlar.",
      },
      {
        en: "Officials said a fuller set of data will be released tomorrow morning once state agencies complete their initial review.",
        tr: "Yetkililer, eyalet kurumları ilk incelemelerini tamamladığında yarın sabah daha kapsamlı bir veri setinin paylaşılacağını açıkladı.",
      },
    ],
  },
  {
    id: "sc-storm-weather-alert",
    categoryId: "news-world",
    titleTr: "Fırtına ve Hava Durumu Uyarısı",
    titleEn: "Severe Storm Forecast and Emergency Alert",
    shortLabelTr: "Fırtına Uyarısı",
    register: "news",
    keywords: [
      "storm", "forecast", "warning", "advisory", "hurricane", "blizzard", "flood",
      "wind", "gust", "power", "outage", "shelter", "evacuate", "radar", "rain",
      "snow", "commute", "emergency", "meteorologist", "coast",
    ],
    openers: [
      {
        en: "Forecasters upgraded the coastal advisory to a full severe storm warning this afternoon as radar showed heavy rain bands accelerating toward the metro area ahead of the evening commute.",
        tr: "Radar görüntülerinin yoğun yağış bantlarının akşam iş çıkışından önce metropol bölgesine doğru hızlandığını göstermesi üzerine, meteorologlar bu öğleden sonra kıyı uyarısını tam kapsamlı şiddetli fırtına uyarısına yükseltti.",
      },
      {
        en: "When city officials urge residents to charge backup batteries and clear storm drains before nightfall, seasoned locals know not to wait until the winds pick up to stock essentials.",
        tr: "Şehir yetkilileri sakinleri hava kararmadan önce yedek bataryaları şarj etmeye ve yağmur mazgallarını temizlemeye çağırdığında, deneyimli yerliler temel ihtiyaçları almak için rüzgârın şiddetlenmesini beklememeyi bilir.",
      },
    ],
    storyBeats: [
      {
        en: "Utility crews staged extra trucks near low-lying neighborhoods where saturated soil and fifty-mile-per-hour gusts routinely topple tree limbs onto overhead power lines.",
        tr: "Elektrik dağıtım ekipleri, suya doymuş toprağın ve saatte elli mile ulaşan rüzgâr hamlelerinin sık sık ağaç dallarını havai enerji hatlarının üzerine devirdiği alçak mahallelerin yakınına ek araçlar konuşlandırdı.",
      },
      {
        en: "Several regional airlines issued flexible rebooking waivers early, giving travelers a rare chance to shift flights before terminals turned chaotic.",
        tr: "Birkaç bölgesel havayolu erkenden ücretsiz bilet değişikliği hakkı tanıyarak yolculara terminaller kaosa dönmeden önce uçuşlarını kaydırmaları için nadir bir fırsat sundu.",
      },
    ],
    leadIns: [
      { enPrefix: "With a severe storm warning in effect through tomorrow morning, ", trPrefix: "Yarın sabaha kadar geçerli şiddetli fırtına uyarısıyla birlikte " },
      { enPrefix: "As meteorologists tracked the fast-moving front on live radar, ", trPrefix: "Meteorologlar hızla ilerleyen cepheyi canlı radarda takip ederken " },
    ],
    closings: [
      {
        en: "Staying off flooded underpasses and checking verified municipal alerts remains the simplest way to ride out an extreme weather event safely.",
        tr: "Su basmış alt geçitlerden uzak durmak ve doğrulanmış belediye uyarılarını takip etmek, aşırı bir hava olayını güvenle atlatmanın hâlâ en basit yoludur.",
      },
      {
        en: "By dawn, drier air is expected to sweep in behind the front, leaving crews plenty of daylight to clear downed branches and restore service.",
        tr: "Şafakla birlikte cephenin ardından daha kuru bir havanın gelmesi bekleniyor; bu da ekiplere devrilen dalları temizlemek ve hizmeti yeniden sağlamak için bolca gün ışığı bırakacak.",
      },
    ],
  },
  {
    id: "sc-economy-housing-news",
    categoryId: "news-world",
    titleTr: "Ekonomi, Enflasyon ve Konut Haberleri",
    titleEn: "Economy, Inflation, and Housing Market Report",
    shortLabelTr: "Ekonomi & Konut",
    register: "news",
    keywords: [
      "economy", "inflation", "interest", "rate", "mortgage", "housing", "rent",
      "market", "consumer", "wage", "job", "growth", "price", "supply", "demand",
      "federal", "reserve", "affordability", "investor", "forecast",
    ],
    openers: [
      {
        en: "Fresh federal data released this morning showed consumer inflation cooling slightly for the third straight month, yet stubborn rent and insurance costs continue to squeeze household budgets.",
        tr: "Bu sabah açıklanan yeni federal veriler tüketici enflasyonunun üst üste üçüncü ayda da hafifçe yavaşladığını gösterdi; ancak inatçı kira ve sigorta maliyetleri hane bütçelerini sıkıştırmaya devam ediyor.",
      },
      {
        en: "Economists say the American housing market remains locked in an unusual standoff: elevated mortgage rates are deterring new buyers while keeping current homeowners reluctant to sell.",
        tr: "Ekonomistler Amerikan konut piyasasının olağan dışı bir kilitlenmede kaldığını söylüyor: yüksek konut kredisi faizleri yeni alıcıları caydırırken mevcut ev sahiplerini de satış konusunda isteksiz bırakıyor.",
      },
    ],
    storyBeats: [
      {
        en: "Meanwhile, steady wage gains in healthcare, logistics, and skilled trades have helped keep overall unemployment remarkably low despite slower hiring in tech.",
        tr: "Bu sırada sağlık, lojistik ve nitelikli teknik mesleklerdeki istikrarlı ücret artışları, teknolojideki yavaşlayan işe alımlara rağmen genel işsizliğin dikkat çekici biçimde düşük kalmasına yardımcı oldu.",
      },
      {
        en: "Several mid-sized cities have begun revising zoning codes near transit corridors in hopes that faster apartment construction will ease rental pressure over the next five years.",
        tr: "Orta ölçekli birkaç şehir, daha hızlı apartman inşaatının önümüzdeki beş yılda kira baskısını hafifletmesi umuduyla ulaşım koridorları çevresindeki imar kurallarını yeniden düzenlemeye başladı.",
      },
    ],
    leadIns: [
      { enPrefix: "In the wake of the latest inflation and jobs report, ", trPrefix: "Son enflasyon ve istihdam raporunun ardından " },
      { enPrefix: "As housing economists debated mortgage rates and affordability, ", trPrefix: "Konut ekonomistleri kredi faizlerini ve erişilebilirliği tartışırken " },
    ],
    closings: [
      {
        en: "For everyday families, headline percentages matter far less than whether groceries, childcare, and monthly housing payments finally stop climbing.",
        tr: "Sıradan aileler için manşetlerdeki yüzdeler, market, çocuk bakımı ve aylık barınma giderlerinin sonunda yükselmeyi durdurup durdurmamasından çok daha az anlam taşır.",
      },
      {
        en: "Markets will be watching next week's central bank remarks closely for any hint of when borrowing costs might ease.",
        tr: "Piyasalar, borçlanma maliyetlerinin ne zaman gevşeyebileceğine dair herhangi bir ipucu için gelecek haftaki merkez bankası açıklamalarını yakından izleyecek.",
      },
    ],
  },
  {
    id: "sc-ai-privacy-news",
    categoryId: "news-world",
    titleTr: "Yapay Zekâ ve Veri Gizliliği Haberi",
    titleEn: "AI Regulation and Data Privacy Coverage",
    shortLabelTr: "Yapay Zekâ & Gizlilik",
    register: "news",
    keywords: [
      "ai", "artificial", "intelligence", "privacy", "data", "algorithm", "model",
      "regulation", "consent", "security", "automation", "transparent", "ethics",
      "software", "company", "user", "copyright", "lawmaker", "digital", "trust",
    ],
    openers: [
      {
        en: "Technology reporters spent the week examining a wave of new state privacy bills aimed at giving consumers clearer control over how their personal data trains commercial AI systems.",
        tr: "Teknoloji muhabirleri haftayı, tüketicilere kişisel verilerinin ticari yapay zekâ sistemlerini nasıl eğittiği üzerinde daha net kontrol vermeyi amaçlayan yeni eyalet gizlilik tasarılarını inceleyerek geçirdi.",
      },
      {
        en: "While businesses race to deploy automated tools across customer support and medical billing, researchers warn that speed without independent safety audits can erode public trust quickly.",
        tr: "Şirketler müşteri desteğinden tıbbi faturalandırmaya kadar otomatik araçları hızla devreye alırken, araştırmacılar bağımsız güvenlik denetimleri olmadan ilerlemenin kamu güvenini hızla aşındırabileceği uyarısında bulunuyor.",
      },
    ],
    storyBeats: [
      {
        en: "Industry groups argue that a patchwork of fifty conflicting state rules would overwhelm smaller startups, whereas consumer advocates insist federal inaction left states no real choice.",
        tr: "Sektör temsilcileri birbirleriyle çelişen elli ayrı eyalet kuralının küçük girişimleri zorlayacağını savunurken, tüketici hakları savunucuları federal hareketsizliğin eyaletlere başka seçenek bırakmadığında ısrar ediyor.",
      },
      {
        en: "At the same time, major publishers and independent creators are pressing courts to clarify where fair use ends and unlicensed commercial scraping begins.",
        tr: "Aynı zamanda büyük yayıncılar ve bağımsız üreticiler, adil kullanımın nerede bitip izinsiz ticari veri toplamanın nerede başladığını netleştirmesi için mahkemelere başvuruyor.",
      },
    ],
    leadIns: [
      { enPrefix: "Amid growing debate over AI transparency and user privacy, ", trPrefix: "Yapay zekâ şeffaflığı ve kullanıcı gizliliği tartışmaları büyürken " },
      { enPrefix: "As tech executives testified before a congressional committee, ", trPrefix: "Teknoloji yöneticileri kongre komitesi önünde ifade verirken " },
    ],
    closings: [
      {
        en: "How lawmakers balance rapid innovation with enforceable privacy safeguards will likely shape the next decade of everyday software.",
        tr: "Yasa koyucuların hızlı inovasyonla uygulanabilir gizlilik güvenceleri arasında nasıl bir denge kuracağı, muhtemelen günlük yazılımların önümüzdeki on yılını şekillendirecek.",
      },
      {
        en: "For ordinary users, plain-English privacy settings and real opt-out switches remain the clearest test of whether companies take accountability seriously.",
        tr: "Sıradan kullanıcılar için anlaşılır gizlilik ayarları ve gerçekten çalışan reddetme düğmeleri, şirketlerin hesap verebilirliği ciddiye alıp almadığının en açık göstergesi olmaya devam ediyor.",
      },
    ],
  },
  {
    id: "sc-city-transit-news",
    categoryId: "news-world",
    titleTr: "Şehir İçi Altyapı ve Ulaşım Haberi",
    titleEn: "Urban Transit and Infrastructure Overhaul",
    shortLabelTr: "Altyapı & Ulaşım",
    register: "news",
    keywords: [
      "transit", "infrastructure", "bridge", "highway", "subway", "bus", "commuter",
      "construction", "funding", "congestion", "bike", "lane", "rail", "project",
      "schedule", "modernize", "city", "traffic", "repair", "public",
    ],
    openers: [
      {
        en: "City transportation officials unveiled a five-year modernization plan this morning that promises faster bus corridors, upgraded rail signals, and long-overdue repairs to two aging commuter bridges.",
        tr: "Şehir ulaşım yetkilileri bu sabah, daha hızlı otobüs koridorları, yenilenmiş raylı sinyalizasyon ve yıpranmış iki banliyö köprüsünde uzun süredir beklenen onarımları vadeden beş yıllık bir modernizasyon planı açıkladı.",
      },
      {
        en: "Commuters welcomed the announcement of cleaner electric buses and real-time arrival boards, though many remain skeptical after previous infrastructure projects ran years behind schedule.",
        tr: "İşe gidip gelenler daha temiz elektrikli otobüsler ve anlık varış panoları duyurusunu memnuniyetle karşılasa da, önceki altyapı projelerinin yıllarca gecikmesinden sonra pek çoğu hâlâ temkinli yaklaşıyor.",
      },
    ],
    storyBeats: [
      {
        en: "Neighborhood business owners raised concerns about lane closures during peak summer months, prompting planners to shift the heaviest resurfacing work into overnight hours.",
        tr: "Mahalle esnafı yoğun yaz aylarındaki şerit kapanmalarıyla ilgili endişelerini dile getirince, planlamacılar en ağır asfalt yenileme çalışmalarını gece saatlerine kaydırdı.",
      },
      {
        en: "Urban planners pointed out that reliable off-peak service matters just as much as rush-hour frequency, since hospital staff and restaurant workers commute at every hour of the day.",
        tr: "Şehir plancıları, hastane çalışanları ve restoran personeli günün her saatinde yolculuk ettiği için yoğun olmayan saatlerdeki güvenilir seferlerin en az pik saat sıklığı kadar önemli olduğuna dikkat çekti.",
      },
    ],
    leadIns: [
      { enPrefix: "Following the city's latest public transit announcement, ", trPrefix: "Belediyenin son toplu taşıma duyurusunun ardından " },
      { enPrefix: "While residents weighed the short-term disruption of road construction, ", trPrefix: "Şehir sakinleri yol yapımının kısa vadeli aksaklıklarını değerlendirirken " },
    ],
    closings: [
      {
        en: "If the agency delivers even the first phase on budget and on time, it could rebuild sorely needed confidence in public infrastructure.",
        tr: "Kurum ilk aşamayı bile bütçe dahilinde ve zamanında teslim edebilirse, kamu altyapısına duyulan ve fazlasıyla ihtiyaç duyulan güveni yeniden inşa edebilir.",
      },
      {
        en: "Public hearings will continue across all five districts through next month before crews break ground on the main interchange.",
        tr: "Ekipler ana kavşakta kazma vurmadan önce, halk bilgilendirme toplantıları gelecek ay sonuna kadar beş ilçenin tamamında sürecek.",
      },
    ],
  },
  {
    id: "sc-public-health-news",
    categoryId: "news-world",
    titleTr: "Halk Sağlığı ve Beslenme Araştırması",
    titleEn: "Public Health and Nutrition Study Report",
    shortLabelTr: "Sağlık Araştırması",
    register: "news",
    keywords: [
      "health", "study", "research", "nutrition", "sleep", "diet", "processed",
      "doctor", "clinic", "hospital", "evidence", "habit", "prevent", "disease",
      "exercise", "heart", "mental", "findings", "sample", "scientist",
    ],
    openers: [
      {
        en: "A ten-year cohort study published by a consortium of US universities found that consistent sleep schedules and daily brisk walking lowered cardiovascular risk far more reliably than fad diets.",
        tr: "Amerikan üniversitelerinden oluşan bir konsorsiyumun yayımladığı on yıllık bir izlem araştırması, düzenli uyku saatleri ve günlük tempolu yürüyüşün kalp-damar riskini moda diyetlerden çok daha güvenilir biçimde düşürdüğünü ortaya koydu.",
      },
      {
        en: "Public health editors cautioned readers not to overreact to a single flashy nutrition headline, noting that observational studies highlight patterns rather than proving direct cause and effect.",
        tr: "Halk sağlığı editörleri, gözlemsel çalışmaların doğrudan neden-sonuç kanıtlamak yerine yalnızca örüntüleri ortaya koyduğunu belirterek okurları tek bir çarpıcı beslenme manşetine aşırı tepki vermemeleri konusunda uyardı.",
      },
    ],
    storyBeats: [
      {
        en: "Researchers also tracked how heavily ultra-processed snacks crowd out fiber and protein in busy households, especially in neighborhoods with limited access to affordable fresh produce.",
        tr: "Araştırmacılar ayrıca, özellikle uygun fiyatlı taze sebze-meyveye erişimin sınırlı olduğu mahallelerde aşırı işlenmiş atıştırmalıkların yoğun hanelerde lif ve proteinin yerini nasıl aldığını da inceledi.",
      },
      {
        en: "Clinicians interviewed for the report emphasized that small, realistic swaps—like cooking two extra dinners at home each week—tend to stick far longer than strict January resolutions.",
        tr: "Rapor için görüşü alınan hekimler, her hafta evde iki akşam yemeği fazla pişirmek gibi küçük ve gerçekçi değişimlerin katı yılbaşı kararlarından çok daha uzun süre kalıcı olduğunu vurguladı.",
      },
    ],
    leadIns: [
      { enPrefix: "According to the newly published public health report, ", trPrefix: "Yeni yayımlanan halk sağlığı raporuna göre " },
      { enPrefix: "When medical researchers reviewed a decade of lifestyle data, ", trPrefix: "Tıp araştırmacıları on yıllık yaşam tarzı verilerini incelediğinde " },
    ],
    closings: [
      {
        en: "In the end, the study reinforced an unglamorous truth: boring fundamentals—sleep, movement, and whole foods—still do most of the heavy lifting.",
        tr: "Sonuçta araştırma gösterişsiz bir gerçeği pekiştirdi: uyku, hareket ve işlenmemiş gıdalar gibi temel alışkanlıklar işin büyük kısmını hâlâ tek başına sırtlıyor.",
      },
      {
        en: "The authors plan to publish follow-up data next year focusing specifically on how shift workers can protect their metabolic health.",
        tr: "Yazarlar gelecek yıl özellikle vardiyalı çalışanların metabolik sağlıklarını nasıl koruyabileceğine odaklanan takip verilerini yayımlamayı planlıyor.",
      },
    ],
  },
  {
    id: "sc-climate-wildfire-news",
    categoryId: "news-world",
    titleTr: "İklim, Kuraklık ve Orman Yangını Haberi",
    titleEn: "Western Drought, Air Quality, and Wildfire Coverage",
    shortLabelTr: "İklim & Yangın Haberi",
    register: "news",
    keywords: [
      "climate", "wildfire", "drought", "smoke", "air", "quality", "heatwave",
      "reservoir", "water", "firefighter", "contain", "evacuation", "forest",
      "temperature", "conservation", "grid", "solar", "region", "western", "crisis",
    ],
    openers: [
      {
        en: "Fire crews across Northern California worked through the night to build containment lines before afternoon winds threatened to push wildfire smoke hundreds of miles inland.",
        tr: "Kuzey Kaliforniya genelindeki itfaiye ekipleri, öğleden sonra rüzgârları orman yangını dumanını yüzlerce mil iç kesimlere taşımadan önce kontrol hatları oluşturmak için gece boyunca çalıştı.",
      },
      {
        en: "After three consecutive summers of record heatwaves, western states are rethinking how reservoirs, farms, and fast-growing desert suburbs share a shrinking supply of river water.",
        tr: "Rekor sıcak hava dalgalarıyla geçen üç ardışık yazın ardından, batı eyaletleri barajların, çiftliklerin ve hızla büyüyen çöl banliyölerinin azalan nehir suyunu nasıl paylaşacağını yeniden planlıyor.",
      },
    ],
    storyBeats: [
      {
        en: "Air quality monitors prompted school districts to move afternoon sports indoors while hospitals prepared for a predictable uptick in asthma and respiratory visits.",
        tr: "Hava kalitesi ölçümleri okul bölgelerinin öğleden sonra spor etkinliklerini kapalı alanlara almasına yol açarken, hastaneler astım ve solunum başvurularındaki beklenen artışa hazırlandı.",
      },
      {
        en: "Forestry experts stressed that controlled winter burns and burying vulnerable power lines remain far cheaper than fighting megafires at the height of dry season.",
        tr: "Ormancılık uzmanları, kontrollü kış yakmalarının ve hassas enerji hatlarını yer altına almanın, kurak mevsimin zirvesinde dev yangınlarla savaşmaktan çok daha ucuz olduğunu vurguladı.",
      },
    ],
    leadIns: [
      { enPrefix: "As western states braced for another dry wildfire season, ", trPrefix: "Batı eyaletleri kurak bir orman yangını sezonuna daha hazırlanırken " },
      { enPrefix: "With air quality alerts spreading across the valley, ", trPrefix: "Hava kalitesi uyarıları vadi geneline yayılırken " },
    ],
    closings: [
      {
        en: "Residents say checking the daily air quality index has quietly become just as routine as glancing at the temperature before walking out the door.",
        tr: "Bölge sakinleri, kapıdan çıkmadan önce günlük hava kalitesi endeksini kontrol etmenin sessizce sıcaklığa bakmak kadar sıradan bir rutine dönüştüğünü söylüyor.",
      },
      {
        en: "Cooler coastal fog expected by Friday should give exhausted crews a crucial window to strengthen perimeter lines.",
        tr: "Cuma gününe kadar beklenen daha serin kıyı sisi, yorgun ekiplere çevre kontrol hatlarını güçlendirmek için kritik bir fırsat penceresi sunacak.",
      },
    ],
  },
  {
    id: "sc-election-debate-news",
    categoryId: "news-world",
    titleTr: "Seçim Gündemi ve Kamuoyu Tartışması",
    titleEn: "Election Debate and Voter Turnout Analysis",
    shortLabelTr: "Seçim & Gündem",
    register: "news",
    keywords: [
      "election", "vote", "ballot", "debate", "candidate", "poll", "turnout",
      "policy", "district", "campaign", "issue", "voter", "register", "local",
      "civic", "proposal", "measure", "majority", "swing", "opinion",
    ],
    openers: [
      {
        en: "With early voting underway across several key battleground counties, local reporters focused less on campaign slogans and more on the kitchen-table issues actually driving undecided voters.",
        tr: "Birkaç kilit çekişmeli ilçede erken oy verme süreci devam ederken, yerel muhabirler kampanya sloganlarından çok kararsız seçmenleri gerçekten yönlendiren geçim meselelerine odaklandı.",
      },
      {
        en: "Following last night's televised debate, pollsters noted that viewers responded most strongly to specific plans on healthcare costs and public schools rather than rehearsed attacks.",
        tr: "Dün geceki televizyon tartışmasının ardından anket şirketleri, izleyicilerin ezberlenmiş sataşmalardan çok sağlık maliyetleri ve devlet okullarına dair somut planlara güçlü tepki verdiğini belirtti.",
      },
    ],
    storyBeats: [
      {
        en: "Election clerks reported brisk turnout at neighborhood libraries and community centers, crediting clearer mail-in ballot instructions and extended evening hours.",
        tr: "Seçim görevlileri, daha anlaşılır posta oyu talimatları ve uzatılmış akşam saatleri sayesinde mahalle kütüphaneleri ile toplum merkezlerinde yüksek katılım yaşandığını bildirdi.",
      },
      {
        en: "Political scientists also pointed out that local ballot measures—covering school bonds, transit taxes, and housing rules—often affect daily life more immediately than national headlines.",
        tr: "Siyaset bilimciler ayrıca okul tahvillerini, ulaşım vergilerini ve konut kurallarını kapsayan yerel oylama maddelerinin günlük hayatı çoğu zaman ulusal manşetlerden daha doğrudan etkilediğine dikkat çekti.",
      },
    ],
    leadIns: [
      { enPrefix: "As analysts dissected the post-debate polling numbers, ", trPrefix: "Analistler tartışma sonrası anket verilerini incelerken " },
      { enPrefix: "While voters weighed both national races and local ballot measures, ", trPrefix: "Seçmenler hem ulusal yarışları hem de yerel oylama maddelerini değerlendirirken " },
    ],
    closings: [
      {
        en: "Nonpartisan voter guides and verified precinct counts remain essential whenever razor-thin margins keep results unsettled past election night.",
        tr: "Bıçak sırtı farkların sonuçları seçim gecesinden sonraya bıraktığı her durumda, tarafsız seçmen rehberleri ve doğrulanmış sandık sayımları hayati önem taşımaya devam ediyor.",
      },
      {
        en: "Observers expect final certification to take several days as counties process late-arriving absentee and provisional ballots.",
        tr: "Gözlemciler, ilçeler geç ulaşan posta oylarını ve geçici oy pusulalarını işledikçe kesin onay sürecinin birkaç gün sürmesini bekliyor.",
      },
    ],
  },
  {
    id: "sc-sports-championship-news",
    categoryId: "news-world",
    titleTr: "Spor Gündemi ve Şampiyonluk Maçı",
    titleEn: "Playoff Comeback and Championship Recap",
    shortLabelTr: "Spor & Şampiyonluk",
    register: "news",
    keywords: [
      "playoff", "championship", "game", "team", "coach", "player", "score",
      "comeback", "quarter", "defense", "offense", "overtime", "injury", "roster",
      "stadium", "crowd", "season", "trophy", "rivalry", "victory",
    ],
    openers: [
      {
        en: "Down by twelve points with under five minutes left in the fourth quarter, the home team tightened its perimeter defense and pulled off one of the wildest playoff comebacks of the decade.",
        tr: "Dördüncü çeyreğin bitimine beş dakikadan az kala on iki sayı geride olan ev sahibi takım, dış savunmasını sıkılaştırarak son on yılın en çılgın play-off geri dönüşlerinden birine imza attı.",
      },
      {
        en: "Even casual sports fans could not look away from last night's overtime thriller, where a rookie backup stepped off the bench and calmly drained the game-winning shot at the buzzer.",
        tr: "Sıradan spor izleyicileri bile, çaylak bir yedek oyuncunun kenardan gelip son saniyede maçı kazandıran şutu soğukkanlılıkla soktuğu dün geceki uzatma geriliminden gözlerini alamadı.",
      },
    ],
    storyBeats: [
      {
        en: "In the postgame press conference, the head coach credited the turnaround to disciplined ball movement and a veteran roster that refused to panic when shots stopped falling early.",
        tr: "Maç sonu basın toplantısında başantrenör, bu dönüşü disiplinli top paylaşımına ve maçın başında şutlar girmezken paniklemeyi reddeden tecrübeli kadroya bağladı.",
      },
      {
        en: "Sports columnists immediately began debating whether the grueling seven-game series would leave the winners too fatigued before Sunday's championship opener.",
        tr: "Spor yazarları hemen, yedi maçlık yıpratıcı serinin kazanan takımı Pazar günkü şampiyonluk açılışı öncesinde fazla yorgun bırakıp bırakmayacağını tartışmaya başladı.",
      },
    ],
    leadIns: [
      { enPrefix: "Recapping last night's dramatic championship victory, ", trPrefix: "Dün geceki dramatik şampiyonluk galibiyetini özetlerken " },
      { enPrefix: "After the underdog stunned a packed stadium in overtime, ", trPrefix: "Favori gösterilmeyen takım dolu stadyumu uzatmada şaşkına çevirdikten sonra " },
    ],
    closings: [
      {
        en: "Across downtown sports bars and office coffee stations this morning, every conversation somehow circled back to that final thirty seconds.",
        tr: "Bu sabah şehir merkezindeki spor barlarından ofis kahve köşelerine kadar her sohbet bir şekilde o son otuz saniyeye geri döndü.",
      },
      {
        en: "With both rosters healthy heading into the finals, analysts expect the title race to go right down to the wire.",
        tr: "Her iki kadro da finallere sağlıklı girerken, analistler şampiyonluk yarışının son ana kadar başa baş gitmesini bekliyor.",
      },
    ],
  },
];
