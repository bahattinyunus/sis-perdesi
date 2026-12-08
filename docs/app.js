"use strict";

const REPO_BLOB_BASE = "https://github.com/bahattinyunus/sis-perdesi/blob/main/";
const STORAGE_KEY = "sis_perdesi_calc_v1";
const THEME_KEY = "sis_perdesi_theme_v1";
const TRACKER_KEY = "sis_perdesi_21days_v1";
const QUIT_DATE_KEY = "sis_perdesi_quitdate_v1";

const SIS_DATA = window.SIS_DATA || { quotes: [], timeline: [], products: [], glossary: [] };
const SIS_DOCS = window.SIS_DOCS || {};

const QUOTES = SIS_DATA.quotes || [];
const PRODUCTS = SIS_DATA.products || [];
const HISTORY_TIMELINE = SIS_DATA.timeline || [];
const GLOSSARY_TERMS = SIS_DATA.glossary || [];

const STANCE_LABELS = {
  savunan: "Savunan",
  estetik: "Estetik",
  savunan_estetik: "Savunan & Estetik",
  ironik: "İronik & Trajik",
  elestirel: "Eleştirel & Ahlaki",
  bilimsel: "Bilim & Hukuk",
  tarihsel: "Tarihsel",
  manevi: "Fıkıh & Tasavvuf"
};

const TIMELINE_CAT_LABELS = {
  kultur: "Kültür",
  tarih: "Tarih",
  edebiyat: "Edebiyat & Felsefe",
  bilim: "Bilim & Tıp",
  hukuk: "Hukuk & Yasaklar",
  ekonomi: "Ekonomi & Ekoloji"
};

const PILLAR_DOC_PATHS = {
  tarih: "tarihce/endustriyel-yayilim.md",
  kultur: "kulturler-ve-edebiyat/dunya-kulturlerinde-tutun.md",
  aydinlar: "kulturler-ve-edebiyat/aydinlar-ve-edebiyat.md",
  biyokimya: "biyokimya/duman-analizi.md",
  ekoloji: "ekonomi-ve-ekoloji/ekolojik-tahribat.md",
  psikoloji: "hukuk-ve-politika/ozgurluk-ve-paternalizm.md",
  fikih: "maneviyat/fikih-ve-fetvalar.md",
  metafizik: "maneviyat/metafizik-okuma.md"
};

const QUIZ_QUESTIONS = [
  {
    q: "Katkısız veya elde sarma tütün içmek, fabrikasyon sigaraya kıyasla yanma kaynaklı kanserojen üretmez.",
    answerIsTrue: false,
    explain: "MİT: Zararın ana kaynağı yalnızca katkı maddeleri değil, bitkisel materyalin 800–900 °C'de yanmasıdır (piroliz). Sarma tütün de katran, CO ve nitrozamin üretir."
  },
  {
    q: "Nargilede dumanın su haznesinden geçmesi kanserojen maddelerin çoğunu süzüp temizlemez.",
    answerIsTrue: true,
    explain: "GERÇEK: Su haznesi dumanı yalnızca soğutur; suda çözünmeyen katran, ağır metaller ve kömür kaynaklı yüksek karbonmonoksit ciğerlere ulaşmaya devam eder."
  },
  {
    q: "Sigara dumanı yalnızca nikotin vermez; beyindeki MAO-B enzimini baskılayarak bağımlılığı nikotin bandından çok daha güçlü hale getirir.",
    answerIsTrue: true,
    explain: "GERÇEK: Fowler ve ark. (Nature, 1996) PET taramalarıyla sigara dumanının dopamini parçalayan MAO-B enzimini %30–40 baskıladığını göstermiştir."
  },
  {
    q: "Elektronik sigaralardan (vape) çıkan bulut yalnızca zararsız su buharıdır.",
    answerIsTrue: false,
    explain: "MİT: Çıkan şey su buharı değil; propilen glikol, gliserin, formaldehit, akrolein ve ısıtma bobininden gelen nikel/kurşun partikülleri içeren bir aerosoldür."
  },
  {
    q: "40 yaşında sigarayı bırakan bir birey, ömür boyu içmeye devam etmeye kıyasla beklenen ömür kaybının büyük kısmını (~9 yıl) geri kazanabilir.",
    answerIsTrue: true,
    explain: "GERÇEK: 50 yıllık British Doctors Study (Doll ve ark., BMJ 2004), 40 yaşında bırakmanın yaşam süresi kaybının çok büyük bölümünü önlediğini kanıtlamıştır."
  },
  {
    q: "1891 İran Tönbeki Boykotu'nda Mîrzâ Hasan Şîrâzî'nin fetvası üzerine şahın sarayında bile nargileler kırılmıştır.",
    answerIsTrue: true,
    explain: "GERÇEK: İngiliz tütün tekeline karşı verilen bu boykot, İran'daki imtiyazın iptal edilmesini sağlayan tarihi sivil direniştir."
  },
  {
    q: "Balkonda içilip içeri girildiğinde çocukların duman kalıntılarına maruz kalma riski tamamen sıfırlanır.",
    answerIsTrue: false,
    explain: "MİT: İçicinin nefesine, saçına ve kıyafetlerine sinen toksik partiküller ('üçüncü el duman') temas ve solunum yoluyla çocuklara geçmeye devam eder."
  },
  {
    q: "'Light' sigaraya geçmek, vücudun aldığı kanserojen ve katran yükünü yarı yarıya düşürür.",
    answerIsTrue: false,
    explain: "MİT: İçici beyin alıştığı nikotin dozunu almak için daha derin ve sık nefes çeker ('telafi edici içim') ve filtre deliklerini kapatır."
  }
];

const TIMELINE_STEPS = [
  { id: "20m", label: "20 Dakika", title: "Nabız ve Tansiyon Normalleşmeye Başlar", body: "Nikotinin damar daraltıcı akut etkisi zayıflamaya başlar; kalp atış hızınız ve kan basıncınız düşer, el ve ayak uçlarınızdaki periferik kan akışı ısınır." },
  { id: "12h", label: "8–12 Saat", title: "Karbonmonoksit Temizlenir, Oksijen Yükselir", body: "Hemoglobine oksijenden 200+ kat hızlı bağlanan karbonmonoksit düzeyi yarılanır ve normale döner. Beyin, kalp kası ve dokular yeniden tam oksijen almaya başlar." },
  { id: "48h", label: "24–48 Saat", title: "Tat ve Koku Sinirleri Yeniden Uyanır", body: "Akut kalp krizi riski düşmeye başlar. Duman nedeniyle körelmiş sinir uçları kendini onarır; yemeklerin gerçek tadını ve temiz havanın kokusunu fark etmeye başlarsınız." },
  { id: "72h", label: "72 Saat (3 Gün)", title: "Nikotin Vücuttan Atılır — Büyük Eşik!", body: "Vücuttaki serbest nikotin neredeyse tamamen temizlenir. Bronş tüpleri gevşediği için nefes alma kolaylaşır. Akut fiziksel yoksunluk zirvesi bu eşikten sonra inişe geçer." },
  { id: "12w", label: "2–12 Hafta", title: "Reseptörler Normalleşir, Akciğer Kapasitesi Artar", body: "Kan dolaşımı belirgin biçimde güçlenir ve akciğer fonksiyonları %30'a kadar iyileşir. Beyindeki fazla nikotinik reseptör sayısı sigara içmeyen bir bireyin düzeyine geri döner." },
  { id: "9m", label: "1–9 Ay", title: "Bronş Silleri Canlanır, Öksürük Azalır", body: "Hava yollarını süpüren mikroskobik tüycükler (siller) yeniden çalışmaya başlar; sabah öksürüğü, balgam, sinüs tıkanıklığı ve eforla gelen nefes darlığı azalır." },
  { id: "1y", label: "1 Yıl", title: "Koroner Kalp Hastalığı Riski Yarıya İner", body: "Tek bir dumansız yılın sonunda kalp damar hastalığı riski, içmeye devam eden bir bireye kıyasla %50 oranında azalır." },
  { id: "5y", label: "5 Yıl", title: "İnme Riski Normal Seviyeye Yaklaşır", body: "Ağız, boğaz, yemek borusu ve mesane kanseri riski yarı yarıya düşer; beyin damar kaynaklı inme riski sigara hiç içmemiş bireylerin seviyesine yaklaşır." },
  { id: "10y", label: "10 Yıl", title: "Akciğer Kanseri Riski Yarıya Düşer", body: "Akciğer kanserinden ölüm riski sigaraya devam edenlerin yaklaşık yarısına iner; gırtlak ve pankreas kanseri riskleri de belirgin biçimde geriler." },
  { id: "15y", label: "15 Yıl", title: "Kalp Sağlığında Tam Yenilenme", body: "Koroner kalp hastalığı riskiniz, hayatı boyunca hiç sigara içmemiş bir kişinin seviyesine iner." }
];

const ARCHIVE_DOCS = [
  { cat: "tarih", tag: "Tarihçe", title: "Mezoamerika ve Avrupa'ya Giriş", desc: "Şamanik ritüellerden 1492 Kolomb seyrine, Jean Nicot yanılgısından Kral I. James'in eleştirisine.", path: "tarihce/mezoamerika-avrupa.md" },
  { cat: "tarih", tag: "Tarihçe", title: "Osmanlı'da Tütün, IV. Murad ve Reji", desc: "Peçevi, Naima, 1633 Cibali Yangını, Kâtip Çelebi, Kadızadeliler ve Reji kolcuları.", path: "tarihce/osmanli-yasaklari.md" },
  { cat: "tarih", tag: "Tarihçe", title: "Endüstriyel Yayılım ve Reklam Mühendisliği", desc: "1880 Bonsack makinesi, 1954 Plaza zirvesi, Edward Bernays ve 1998 MSA uzlaşması.", path: "tarihce/endustriyel-yayilim.md" },
  { cat: "kultur", tag: "Kültür & Dinler", title: "Farklı Kültürlerde ve Medeniyetlerde Tütün", desc: "Yerli Chanupa'dan Japon Kiseru'suna, İran 1891 Tönbeki Boykotu'ndan dünya dinlerine.", path: "kulturler-ve-edebiyat/dunya-kulturlerinde-tutun.md" },
  { cat: "kultur", tag: "Aydınlar & Edebiyat", title: "Aydınlar ve Yazarlar Sigara İçin Ne Dedi?", desc: "Wilde, Einstein, Sartre, Molière, Tolstoy, Freud, Svevo, Hitchens ve Türk edebiyatı.", path: "kulturler-ve-edebiyat/aydinlar-ve-edebiyat.md" },
  { cat: "kultur", tag: "Sanat & Sinema", title: "Resim, Sinema ve Müzikte Tütün", desc: "Van Gogh, René Magritte ('Bu bir pipo değildir'), Film Noir, The Insider ve Reji türküleri.", path: "kulturler-ve-edebiyat/sanat-muzik-ve-sinemada-tutun.md" },
  { cat: "biyokimya", tag: "Biyokimya", title: "Dumanın Kimyasal Analizi", desc: "800–900 °C piroliz, 7.000+ bileşik, TP53 mutasyonları, katkı kimyası ve Polonyum-210.", path: "biyokimya/duman-analizi.md" },
  { cat: "biyokimya", tag: "Klinik Atlas", title: "Sistemik Etkiler ve Özel Risk Grupları", desc: "10 organ sistemi atlası, Buerger hastalığı, gebelik riskleri ve cerrahi öncesi bırakma.", path: "biyokimya/sistemik-etkiler-ve-ozel-gruplar.md" },
  { cat: "biyokimya", tag: "Nörobilim", title: "Nikotin Reseptörleri ve Dopamin Döngüsü", desc: "10 saniyede beyin, α4β2 upregulation, MAO-B blokajı ve insula korteksi bulguları.", path: "biyokimya/dopamin-dongusu.md" },
  { cat: "biyokimya", tag: "Bırakma", title: "Bilimsel Bırakma Rehberi", desc: "İyileşme takvimi, 5D protokolü, NRT/klinik destekler ve ALO 171 başvuru rehberi.", path: "biyokimya/birakma-rehberi.md" },
  { cat: "biyokimya", tag: "Farmakoloji", title: "Kanıta Dayalı Farmakoloji ve Tedavi Rehberi", desc: "Cochrane verileriyle Tekli/Kombinasyon NRT, Vareniklin, Sitizin, Bupropion ve BDT.", path: "biyokimya/farmakoloji-ve-tedavi-rehberi.md" },
  { cat: "ekoloji", tag: "Ekonomi", title: "Tütün Ekonomisi ve Bireysel İsraf", desc: "1,4 trilyon dolarlık küresel maliyet, tütün oligopolü, fırsat maliyeti ve tebzîr analizi.", path: "ekonomi-ve-ekoloji/ekonomik-maliyet.md" },
  { cat: "ekoloji", tag: "Ekoloji", title: "Ekolojik Tahribat ve İzmarit Kirliliği", desc: "600M ağaç, 22B ton su, 4,5T plastik izmarit, mikroplastikler ve Yeşil Tütün Hastalığı.", path: "ekonomi-ve-ekoloji/ekolojik-tahribat.md" },
  { cat: "ekoloji", tag: "Yeni Nesil", title: "Yeni Nesil Nikotin Tuzağı", desc: "E-sigara (vape) aerosolü, ısıtılmış tütün (HTP), nargile yanılgısı ve nikotin keseleri.", path: "ekonomi-ve-ekoloji/yeni-nesil-urunler.md" },
  { cat: "psikoloji", tag: "Psikoloji", title: "Bağımlılık Psikolojisi ve FTND", desc: "Bilişsel çelişki, Prochaska 5 evre, dürtü sörfü ve Fagerström bağımlılık testi.", path: "psikoloji-ve-sosyoloji/bagimlilik-psikolojisi.md" },
  { cat: "psikoloji", tag: "Sosyoloji", title: "Sinema, Gençlik ve Tütün Kontrolü", desc: "Ergen beyni (25 yaş eşiği), WHO FCTC / MPOWER ve Türkiye 4207 sayılı Kanun devrimi.", path: "psikoloji-ve-sosyoloji/kultur-sinema-ve-genclik.md" },
  { cat: "hukuk", tag: "Hukuk & Davalar", title: "Tütün Davaları, İhbarcılar ve Lobicilik", desc: "Jeffrey Wigand, 1998 MSA (206B USD), Avustralya/Uruguay ISDS tahkim ve FCTC Madde 5.3.", path: "hukuk-ve-politika/davalar-ve-lobicilik.md" },
  { cat: "hukuk", tag: "Hukuk Felsefesi", title: "Bireysel Özgürlük mü, Devlet Korumacılığı mı?", desc: "John Stuart Mill'in Zarar İlkesi, regresif vergi tartışması ve dumansız nesil analizi.", path: "hukuk-ve-politika/ozgurluk-ve-paternalizm.md" },
  { cat: "maneviyat", tag: "Fıkıh", title: "İslam Hukuku: Tarihi ve Çağdaş Fetvalar", desc: "Dört mezhep matrisi, tahrimen mekruh tartışmaları ve modern tıpla netleşen haram hükmü.", path: "maneviyat/fikih-ve-fetvalar.md" },
  { cat: "maneviyat", tag: "Kelam", title: "Cinler, Koku, İrade ve Bilgi Sınırı", desc: "Hurafeden uzak kelami denge, melek-koku prensibi, zaaf kapısı ve 1492 sorusunun yanıtı.", path: "maneviyat/cinler-koku-ve-irade.md" },
  { cat: "maneviyat", tag: "Metafizik", title: "Metafizik Okuma: Nefes-i Rahmânî", desc: "Anâsır-ı Erbaa, topraktan ateşe kayış, Duhân sembolizmi ve basiret perdelenmesi.", path: "maneviyat/metafizik-okuma.md" },
  { cat: "rehber", tag: "Antoloji", title: "97 Seçme Alıntılar Antolojisi", desc: "11 bölümde bilim, tarih, kültür, aydınlar, Kur'an, hadis, fıkıh ve tasavvuf sözleri.", path: "alintilar.md" },
  { cat: "rehber", tag: "Referans", title: "Kapsamlı Tütün Tarihi Kronolojisi", desc: "MÖ 6000'den 2026'ya tüm tarihsel, kültürel, tıbbi ve hukuki dönüm noktaları.", path: "kronoloji.md" },
  { cat: "rehber", tag: "Referans", title: "Çok Disiplinli Kavramlar Sözlüğü", desc: "Biyokimya, kültür, psikoloji, fıkıh ve tasavvuftan 38+ temel kavram.", path: "sozluk.md" },
  { cat: "rehber", tag: "Referans", title: "18 Maddelik Sıkça Sorulan Sorular (SSS)", desc: "Sarma tütün, Buerger, gebelik, Mill'in Zarar İlkesi, tarafsızlık ve dini sorular.", path: "sss.md" },
  { cat: "rehber", tag: "Uygulama", title: "21 Günlük İrade ve Bırakma Günlüğü", desc: "Tetikleyici haritası, ilk 72 saat kriz kaydı ve 21 günlük takip şablonu.", path: "birakma-gunlugu-sablonu.md" },
  { cat: "rehber", tag: "Proje", title: "Sürüm Geçmişi (CHANGELOG)", desc: "v1.0.0'dan v4.0.0'a mimari, içerik, açık veri ve web portalı güncellemeleri.", path: "CHANGELOG.md" }
];

const CULTURE_TABS = [
  {
    id: "amerika",
    label: "Amerika Yerlileri",
    region: "Kuzey & Güney Amerika",
    title: "Kutsal Chanupa ve Amazon Mapacho Geleneği",
    summary: "Avrupa temasından binlerce yıl önce Lakota, Maya, Aztek ve Amazon toplulukları tütünü gündelik bir keyif nesnesi değil, ateşkes, yemin ve arınma törenlerinin kutsal aracı olarak kullandı. Günümüzde ‘Keep Tobacco Sacred’ inisiyatifleri, törensel saf bitki ile kimyasal katkılı ticari sigara arasındaki keskin uçuruma dikkat çeker.",
    pills: ["Chanupa (Barış Çubuğu)", "Mapacho (N. rustica)", "Curanderos Şifacılığı", "Keep Tobacco Sacred"],
    quote: "Kutsal çubuk (Chanupa) sıradan bir eğlence ya da günlük bağımlılık aracı değildir; ondan yükselen duman yalnızca doğruluk, barış ve dua anlarında gökyüzüne sunulan bir yemindir.",
    author: "Kuzey Amerika Yerli Geleneği"
  },
  {
    id: "uzakdogu",
    label: "Japonya & Çin",
    region: "Edo Dönemi & Ming/Qing",
    title: "Yasaklardan Kiseru Zarafetine ve Enfiye Şişelerine",
    summary: "Tokugawa Şogunluğu (1609–1616) ve Ming İmparatoru Chongzhen’in idama varan yasaklarına rağmen Uzak Doğu’da tütün zanaatla birleşti. Japonya’da bambu-metal ‘kiseru’ pipoları ve misafirperverlik simgesi ‘tabako-bon’ tepsileri doğarken; Qing dönemi Çin seçkinleri yeşim ve içten boyalı cam ‘biyan hu’ enfiye şişeleriyle yeni bir estetik geliştirdi.",
    pills: ["Tokugawa Yasakları (1609)", "Kiseru & Tabako-bon", "Ukiyo-e Baskıları", "Qing Biyan Hu Şişeleri"],
    quote: "Edo şehrinin misafirperverliğinde küçük bir kiseru piposu ve tütün tepsisi, sohbetin zamanını yavaşlatan ve konuğa hürmeti gösteren zarif bir eşlikçidir.",
    author: "Japonya Edo Dönemi Geleneği"
  },
  {
    id: "iran",
    label: "İran (1891 Boykotu)",
    region: "Safevîler & Kaçar Dönemi",
    title: "Qalyan Kültüründen Sömürge Tekelini Yıkan Fetvaya",
    summary: "1891’de Kaçar Şahı Nâsırüddin Şah ülkenin tüm tütün tekelini 50 yıllığına bir İngiliz şirketine (Major Talbot imtiyazı) devredince büyük müçtehit Âyetullah Mîrzâ Hasan Şîrâzî tarihi bir boykot fetvası yayımladı. Tüm ülkede ve şahın kendi sarayında dahi nargileler kırıldı; boykot İngiliz imtiyazını iptal ettirerek modern Ortadoğu tarihinin ilk büyük sivil direnişlerinden biri oldu.",
    pills: ["Safevî Qalyan Kültürü", "1891 Major Talbot İmtiyazı", "Mîrzâ Şîrâzî Fetvası", "Sarayda Kırılan Nargileler"],
    quote: "Bugün tütün ve tönbeki kullanımı, İmam-ı Zaman’a savaş açmak hükmündedir.",
    author: "Âyetullah Mîrzâ Hasan Şîrâzî (1891)"
  },
  {
    id: "rusya",
    label: "Rusya (1634 → 1697)",
    region: "Romanov Çarlığı",
    title: "Kırbaç ve Sürgünden Donanma Vergisi Reformuna",
    summary: "Çar Mihail Romanov 1634’te ahşap Moskova yangınları ve Ortodoks Kilisesi’nin tepkisi üzerine tütünü burun kesme, kırbaç ve Sibirya sürgünüyle yasakladı. Ancak 1697’de Avrupa seyahatinden dönen Çar I. Petro (Deli Petro), Batılılaşma hamlesi ve donanma hazinesine gelir sağlamak için yasağı kaldırarak tütünü devlet vergi nizamına bağladı.",
    pills: ["1634 Çar Mihail Yasağı", "Moskova Yangınları", "1697 I. Petro Reformu", "Papirosa & Makhorka"],
    quote: "Eski yasaklar ne kadar sert olursa olsun, tütünü yasallaştırıp vergi ve ticaret nizamına bağlamak modernleşen bir devletin donanmasına ve hazinesine güç katacaktır.",
    author: "Rus Çarı I. Petro (1697, tarihsel özet)"
  },
  {
    id: "hindistan",
    label: "Hindistan & Sihizm",
    region: "Babürler & Güney Asya",
    title: "Cihangir’in 1617 Fermanı, Bidi ve Sihizmin Kurahit Yasağı",
    summary: "Babür İmparatoru Cihangir 1617’de tütünü ‘insanların mizacını bozan bir illet’ diyerek yasakladı. Bölgede hukkah, tendu yaprağına sarılı bidi ve çiğneme karışımları yaygınlaşırken; Sihizm 1699’dan itibaren vaftizli Sihler (Khalsa) için tütünü dört büyük yasaktan (Kurahit) biri kıldı. Mahatma Gandhi ise çocukluk hatıralarında gizli sigara itirafını öz-denetimin (swaraj) ilk adımı saydı.",
    pills: ["Tüzük-i Cihângîrî (1617)", "Bidi & Hukkah", "Sihizm Kurahit Yasağı", "Gandhi & Swaraj"],
    quote: "Vaftizli bir Sih için tütün (tamaku) dört büyük yasaktan biridir; zira beden ve zihin berraklığı korunmadan ruhsal disiplin ayakta kalamaz.",
    author: "Sihizm Rahit Maryada Geleneği"
  },
  {
    id: "dinler",
    label: "Dünya Dinleri Matrisi",
    region: "Karşılaştırmalı İnançlar",
    title: "Altı Büyük İnanç Geleneğinin Tütüne Bakışı",
    isTable: true,
    rows: [
      ["İslam", "İlk dönemde ihtilaf ve tahrimen mekruh; modern tıpla çağdaş kurullarda (Diyanet, Ezher) haram.", "Hıfzu’n-nefs, lâ darar, habâis, tebzîr"],
      ["Hıristiyanlık", "Papa VIII. Urban (1642) kilisede yasakladı; Adventist ve LDS (Word of Wisdom) kesin yasak; Chesterton/Lewis sivil özgürlük savunusu.", "Bedenin tapınak olması vs. ölçülülük"],
      ["Yahudilik", "Modern tıbbi kanıtlardan sonra çağdaş Ortodoks ve Muhafazakâr otoritelerin büyük çoğunluğu yasak kabul eder.", "Pikuach Nefesh (canı koruma, Tesniye 4:15)"],
      ["Sihizm", "Vaftizli Sihler (Khalsa) için kesinlikle yasaktır (Kurahit).", "1699 Guru Gobind Singh arınma kuralları"],
      ["Budizm", "Çoğu çağdaş okul bağımlılığı zihin berraklığını bulandıran bağlanma (tanha) olarak reddeder.", "Beşinci İlke ve zarar vermeme (ahimsa)"],
      ["Yerli Amerikan", "Saf bitkinin törensel kullanımı kutsal; ticari/katkılı sigaralar geleneğin tahrifi olarak reddedilir.", "Törensel emanet ve doğayla uyum"]
    ]
  }
];

const EVIDENCE_CHARTS = [
  {
    id: "life-years",
    tab: "Ömür Kazanımı (BMJ 2004)",
    title: "Bırakma Yaşına Göre Geri Kazanılan Beklenen Ömür (Yıl)",
    badge: "British Doctors Study · 50 Yıllık Takip",
    unit: "yıl",
    maxVal: 11,
    color: "#34d399",
    source: "Kaynak: Doll, Peto ve ark. (BMJ, 2004). Yaşam boyu içenlerde ortalama ~10 yıl kayba kıyasla bırakma yaşına göre kazanılan yaşam yılı.",
    items: [
      { label: "30 Yaşında Bırakma", value: 10.0, display: "+10 Yıl (Neredeyse tam geri kazanım)" },
      { label: "40 Yaşında Bırakma", value: 9.0, display: "+9 Yıl (~%90 kaybı önler)" },
      { label: "50 Yaşında Bırakma", value: 6.0, display: "+6 Yıl (Riski yarıya yakın azaltır)" },
      { label: "60 Yaşında Bırakma", value: 3.0, display: "+3 Yıl (Her yaşta net kazanç)" }
    ]
  },
  {
    id: "cochrane-rr",
    tab: "Tedavi Başarı Çarpanı",
    title: "Sigara Bırakmada Kanıta Dayalı Yöntemlerin Başarı Oranı (RR)",
    badge: "Cochrane Sistematik Derlemeleri",
    unit: "x",
    maxVal: 2.6,
    color: "#38bdf8",
    source: "Kaynak: Cochrane Tobacco Addiction Group meta-analizleri (plasebo/desteksiz denemeye kıyasla göreceli bırakma olasılığı çarpanı).",
    items: [
      { label: "Vareniklin (α4β2 Kısmi Agonist)", value: 2.3, display: "2,3x Başarı Şansı" },
      { label: "Sitizin (Bitkisel Alkaloid)", value: 2.2, display: "2,2x Başarı Şansı" },
      { label: "Kombinasyon NRT (Bant + Sakız/Pastil)", value: 2.1, display: "2,1x Başarı Şansı" },
      { label: "Bupropion (NDRI)", value: 1.64, display: "1,64x Başarı Şansı" },
      { label: "Tekli NRT (Yalnızca Bant veya Sakız)", value: 1.55, display: "1,55x Başarı Şansı" },
      { label: "Plasebo / Tek Başına Kontrol", value: 1.0, display: "1,0x Referans" }
    ]
  },
  {
    id: "social-network",
    tab: "Sosyal Bulaşma (NEJM)",
    title: "Bir Kişi Bıraktığında Yakın Çevresinin Bırakma İhtimali Artışı",
    badge: "Christakis & Fowler · Framingham Kohortu",
    unit: "%",
    maxVal: 75,
    color: "#e07a3f",
    source: "Kaynak: Christakis & Fowler, The New England Journal of Medicine (2008). 12.067 kişinin 32 yıllık sosyal ağ analizi.",
    items: [
      { label: "Eş / Partner Bıraktığında", value: 67, display: "+%67 Olasılık Artışı" },
      { label: "Yakın Arkadaş Bıraktığında", value: 36, display: "+%36 Olasılık Artışı" },
      { label: "İş Arkadaşı Bıraktığında", value: 34, display: "+%34 Olasılık Artışı" },
      { label: "Kardeş Bıraktığında", value: 25, display: "+%25 Olasılık Artışı" }
    ]
  },
  {
    id: "thermal-load",
    tab: "Isı & Piroliz Profili",
    title: "Ürün Türüne Göre Çalışma / Yanma Sıcaklığı (°C)",
    badge: "Toksikoloji & Piroliz Karşılaştırması",
    unit: "°C",
    maxVal: 950,
    color: "#f59e0b",
    source: "Kaynak: IARC Monographs & WHO Study Group on Tobacco Product Regulation (TobReg). Düşük ısı, toksinlerin sıfırlandığı anlamına gelmez.",
    items: [
      { label: "Klasik Fabrikasyon Sigara", value: 850, display: "800–900 °C (Tam Piroliz)" },
      { label: "Elde Sarma / Katkısız Tütün", value: 850, display: "800–900 °C (Tam Piroliz)" },
      { label: "Nargile Kömür Közü", value: 575, display: "450–700 °C + Yüksek CO" },
      { label: "Isıtılmış Tütün (HTP / IQOS)", value: 325, display: "300–350 °C (Kısmi Piroliz)" },
      { label: "Elektronik Sigara (Vape)", value: 225, display: "150–300 °C (Metal/Kimyasal Aerosol)" }
    ]
  }
];

const DAY_MILESTONES = {
  1: "Başlangıç",
  2: "Koku & Tat",
  3: "Nikotin Atıldı",
  7: "1. Hafta!",
  14: "Dolaşım +",
  21: "Yeni Rutin!"
};

let openDocModalHandler = null;

function formatTR(value) {
  return Math.round(value).toLocaleString("tr-TR");
}

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function formatQuoteAuthor(q) {
  if (!q) return "";
  return q.year ? `${q.author} — ${q.work} (${q.year})` : `${q.author} — ${q.work}`;
}

function matchesStance(itemStance, filterVal) {
  if (filterVal === "all") return true;
  if (filterVal === "savunan_estetik") {
    return itemStance === "savunan" || itemStance === "estetik" || itemStance === "savunan_estetik";
  }
  return itemStance === filterVal;
}

function resolveDocPath(baseDocPath, relTarget) {
  const clean = relTarget.split("#")[0];
  const baseParts = baseDocPath.split("/");
  baseParts.pop();
  for (const seg of clean.split("/")) {
    if (!seg || seg === ".") continue;
    if (seg === "..") baseParts.pop();
    else baseParts.push(seg);
  }
  return baseParts.join("/");
}

function renderInlineMd(rawText, baseDocPath) {
  let s = escapeHtml(rawText);
  s = s.replace(/`([^`]+)`/g, "<code>$1</code>");
  s = s.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  s = s.replace(/\*([^*]+)\*/g, "<em>$1</em>");
  s = s.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_m, label, url) => {
    const cleanUrl = url.replaceAll("&amp;", "&");
    if (/^https?:\/\//i.test(cleanUrl)) {
      return `<a href="${escapeHtml(cleanUrl)}" target="_blank" rel="noopener noreferrer">${label}</a>`;
    }
    if (cleanUrl.endsWith(".md") || cleanUrl.includes(".md#")) {
      const resolved = resolveDocPath(baseDocPath || "", cleanUrl);
      if (SIS_DOCS[resolved]) {
        return `<a href="${REPO_BLOB_BASE}${escapeHtml(resolved)}" data-doc-path="${escapeHtml(resolved)}">${label}</a>`;
      }
      return `<a href="${REPO_BLOB_BASE}${escapeHtml(resolved)}" target="_blank" rel="noopener noreferrer">${label}</a>`;
    }
    return label;
  });
  return s;
}

function renderMarkdown(mdText, baseDocPath) {
  const lines = String(mdText || "").replace(/\r\n/g, "\n").split("\n");
  const out = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    if (!trimmed) {
      i += 1;
      continue;
    }

    // Skip top H1 (shown in modal header) and top breadcrumb bar
    if (i < 4 && (trimmed.startsWith("# ") || (trimmed.startsWith("> ") && trimmed.includes("Ana Sayfa")))) {
      i += 1;
      continue;
    }

    // Image line
    const imgMatch = trimmed.match(/^!\[([^\]]*)\]\(([^)]+)\)$/);
    if (imgMatch) {
      const alt = escapeHtml(imgMatch[1]);
      const src = imgMatch[2].replace(/^(\.\.\/)+/, "");
      out.push(`<p><img src="${escapeHtml(src)}" alt="${alt}" loading="lazy" style="max-width:100%;border-radius:12px;border:1px solid var(--border);" /></p>`);
      i += 1;
      continue;
    }

    if (/^---+$/.test(trimmed)) {
      out.push("<hr />");
      i += 1;
      continue;
    }

    const hMatch = trimmed.match(/^(#{2,4})\s+(.+)$/);
    if (hMatch) {
      const lvl = hMatch[1].length;
      out.push(`<h${lvl}>${renderInlineMd(hMatch[2], baseDocPath)}</h${lvl}>`);
      i += 1;
      continue;
    }

    // GFM table
    if (trimmed.startsWith("|") && i + 1 < lines.length && lines[i + 1].trim().startsWith("|") && lines[i + 1].includes("---")) {
      const parseCells = (row) => row.trim().replace(/^\|/, "").replace(/\|$/, "").split("|").map((c) => c.trim());
      const headers = parseCells(trimmed);
      i += 2;
      const bodyRows = [];
      while (i < lines.length && lines[i].trim().startsWith("|")) {
        bodyRows.push(parseCells(lines[i]));
        i += 1;
      }
      out.push(
        `<div class="md-table-wrap"><table class="md-table"><thead><tr>${headers
          .map((h) => `<th>${renderInlineMd(h, baseDocPath)}</th>`)
          .join("")}</tr></thead><tbody>${bodyRows
          .map((r) => `<tr>${r.map((c) => `<td>${renderInlineMd(c, baseDocPath)}</td>`).join("")}</tr>`)
          .join("")}</tbody></table></div>`
      );
      continue;
    }

    // Blockquote
    if (trimmed.startsWith(">")) {
      const bqLines = [];
      while (i < lines.length && lines[i].trim().startsWith(">")) {
        bqLines.push(lines[i].trim().replace(/^>\s?/, ""));
        i += 1;
      }
      out.push(`<blockquote>${bqLines.map((l) => renderInlineMd(l, baseDocPath)).join("<br />")}</blockquote>`);
      continue;
    }

    // Lists
    if (/^[-*]\s+/.test(trimmed) || /^\d+\.\s+/.test(trimmed)) {
      const isOl = /^\d+\.\s+/.test(trimmed);
      const tag = isOl ? "ol" : "ul";
      const items = [];
      while (i < lines.length) {
        const cur = lines[i].trim();
        const m = isOl ? cur.match(/^\d+\.\s+(.+)$/) : cur.match(/^[-*]\s+(.+)$/);
        if (!m) break;
        items.push(`<li>${renderInlineMd(m[1], baseDocPath)}</li>`);
        i += 1;
      }
      out.push(`<${tag}>${items.join("")}</${tag}>`);
      continue;
    }

    // Paragraph
    const pLines = [];
    while (i < lines.length) {
      const cur = lines[i].trim();
      if (!cur || cur.startsWith("#") || cur.startsWith(">") || cur.startsWith("|") || /^[-*]\s+/.test(cur) || /^\d+\.\s+/.test(cur) || /^---+$/.test(cur)) {
        break;
      }
      pLines.push(cur);
      i += 1;
    }
    out.push(`<p>${renderInlineMd(pLines.join(" "), baseDocPath)}</p>`);
  }

  return out.join("\n");
}

function initScrollEffects() {
  const progressBar = document.getElementById("scrollProgress");
  const backTopBtn = document.getElementById("backToTopBtn");
  const navLinks = Array.from(document.querySelectorAll("#mainNav a[href^='#']"));
  const bottomLinks = Array.from(document.querySelectorAll("#mobileBottomNav a[data-bnav]"));
  const sections = navLinks
    .map((a) => {
      const id = a.getAttribute("href").slice(1);
      const sec = document.getElementById(id);
      return sec ? { id, link: a, sec } : null;
    })
    .filter(Boolean);

  function onScroll() {
    const doc = document.documentElement;
    const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
    const pct = Math.min(100, Math.max(0, (window.scrollY / maxScroll) * 100));
    progressBar.style.width = `${pct.toFixed(2)}%`;

    backTopBtn.classList.toggle("visible", window.scrollY > 520);

    const marker = window.scrollY + 150;
    let activeId = "top";
    for (const item of sections) {
      if (item.sec.offsetTop <= marker) activeId = item.id;
    }
    sections.forEach((item) => {
      item.link.classList.toggle("active", item.id === activeId);
    });
    bottomLinks.forEach((bLink) => {
      const target = bLink.dataset.bnav;
      const isMatch = target === activeId || (target === "top" && window.scrollY < 320);
      bLink.classList.toggle("active", isMatch);
    });
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  backTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }
}

function initLiveTelemetry() {
  const secEl = document.getElementById("liveSeconds");
  const deathEl = document.getElementById("liveDeaths");
  const buttEl = document.getElementById("liveButts");

  const DEATHS_PER_SEC = 8000000 / 31536000;
  const BUTTS_PER_SEC = 4500000000000 / 31536000;
  let elapsed = 0;

  function render() {
    secEl.textContent = formatTR(elapsed);
    const deaths = elapsed * DEATHS_PER_SEC;
    deathEl.textContent = deaths < 10 ? deaths.toFixed(1).replace(".", ",") : formatTR(deaths);
    buttEl.textContent = formatTR(elapsed * BUTTS_PER_SEC);
  }

  render();
  setInterval(() => {
    elapsed += 1;
    render();
  }, 1000);
}

function initQuotes() {
  const categorySelect = document.getElementById("quoteCategory");
  const stanceSelect = document.getElementById("quoteStance");
  const quoteText = document.getElementById("quoteText");
  const quoteAuthor = document.getElementById("quoteAuthor");
  const countBadge = document.getElementById("quoteCountBadge");
  const prevBtn = document.getElementById("prevQuoteBtn");
  const nextBtn = document.getElementById("nextQuoteBtn");
  const copyBtn = document.getElementById("copyQuoteBtn");

  let index = 0;

  function getPool() {
    const cat = categorySelect.value;
    const stance = stanceSelect.value;
    return QUOTES.filter((q) => {
      const catOk = cat === "all" || q.category === cat;
      const stanceOk = matchesStance(q.stance, stance);
      return catOk && stanceOk;
    });
  }

  function renderQuote() {
    const pool = getPool();
    countBadge.textContent = `${pool.length} alıntı`;
    if (pool.length === 0) {
      quoteText.textContent = "Bu filtre birleşimi için alıntı bulunamadı; lütfen tutumu 'Tümü' yapın.";
      quoteAuthor.textContent = "";
      return;
    }
    const safeIdx = ((index % pool.length) + pool.length) % pool.length;
    const chosen = pool[safeIdx];
    quoteText.textContent = `“${chosen.text}”`;
    quoteAuthor.textContent = `— ${formatQuoteAuthor(chosen)}`;
  }

  prevBtn.addEventListener("click", () => {
    index -= 1;
    renderQuote();
  });

  nextBtn.addEventListener("click", () => {
    index += 1;
    renderQuote();
  });

  [categorySelect, stanceSelect].forEach((el) => {
    el.addEventListener("change", () => {
      index = 0;
      renderQuote();
    });
  });

  copyBtn.addEventListener("click", async () => {
    const full = `${quoteText.textContent}\n${quoteAuthor.textContent}`.trim();
    if (!full) return;
    try {
      await navigator.clipboard.writeText(full);
      copyBtn.textContent = "✓ Kopyalandı";
      setTimeout(() => {
        copyBtn.textContent = "📋 Kopyala";
      }, 1500);
    } catch {
      copyBtn.textContent = "Seçip kopyalayın";
      setTimeout(() => {
        copyBtn.textContent = "📋 Kopyala";
      }, 1500);
    }
  });

  // Touch swipe on quote card for mobile ergonomics
  const quoteCard = quoteText.closest(".quote-card");
  if (quoteCard) {
    let touchStartX = 0;
    let touchStartY = 0;
    quoteCard.addEventListener(
      "touchstart",
      (e) => {
        if (e.changedTouches && e.changedTouches.length) {
          touchStartX = e.changedTouches[0].clientX;
          touchStartY = e.changedTouches[0].clientY;
        }
      },
      { passive: true }
    );
    quoteCard.addEventListener(
      "touchend",
      (e) => {
        if (!e.changedTouches || !e.changedTouches.length) return;
        const dx = e.changedTouches[0].clientX - touchStartX;
        const dy = e.changedTouches[0].clientY - touchStartY;
        if (Math.abs(dx) >= 42 && Math.abs(dx) > Math.abs(dy) * 1.4) {
          index += dx < 0 ? 1 : -1;
          renderQuote();
        }
      },
      { passive: true }
    );
  }

  renderQuote();
}

function initQuoteGallery() {
  const searchInput = document.getElementById("gallerySearch");
  const filtersWrap = document.getElementById("galleryFilters");
  const countEl = document.getElementById("galleryCount");
  const grid = document.getElementById("quoteGalleryGrid");
  const moreBtn = document.getElementById("galleryMoreBtn");
  const filterBtns = filtersWrap.querySelectorAll(".chip");
  let activeStance = "all";
  let showAll = false;
  const INITIAL_LIMIT = 12;

  function render() {
    const q = (searchInput.value || "").trim().toLocaleLowerCase("tr-TR");
    const items = QUOTES.filter((item) => {
      const stanceOk = matchesStance(item.stance, activeStance);
      if (!stanceOk) return false;
      if (!q) return true;
      const hay = `${item.text} ${item.author} ${item.work} ${item.year} ${STANCE_LABELS[item.stance] || ""}`.toLocaleLowerCase("tr-TR");
      return hay.includes(q);
    });

    const isFiltered = activeStance !== "all" || Boolean(q);
    const visibleItems = isFiltered || showAll ? items : items.slice(0, INITIAL_LIMIT);

    countEl.textContent = `${items.length} alıntı`;
    if (!isFiltered && items.length > INITIAL_LIMIT) {
      moreBtn.hidden = false;
      moreBtn.textContent = showAll ? "Daha Az Göster ↑" : `Tümünü Göster (${items.length} Alıntı) ↓`;
    } else {
      moreBtn.hidden = true;
    }

    if (items.length === 0) {
      grid.innerHTML = `<p class="muted">Aramanızla eşleşen alıntı bulunamadı.</p>`;
      return;
    }

    grid.innerHTML = visibleItems
      .map((item, idx) => {
        const stanceLabel = STANCE_LABELS[item.stance] || item.stance;
        const fullAuthor = formatQuoteAuthor(item);
        return `
          <article class="g-quote-card">
            <div class="g-quote-top">
              <span class="stance-pill ${escapeHtml(item.stance)}">${escapeHtml(stanceLabel)}</span>
            </div>
            <blockquote class="g-quote-text">“${escapeHtml(item.text)}”</blockquote>
            <div class="g-quote-foot">
              <span class="g-quote-author">— ${escapeHtml(fullAuthor)}</span>
              <button type="button" class="mini-copy-btn" data-qidx="${idx}">Kopyala</button>
            </div>
          </article>`;
      })
      .join("");

    grid.querySelectorAll(".mini-copy-btn").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const item = visibleItems[Number(btn.dataset.qidx)];
        if (!item) return;
        const payload = `“${item.text}”\n— ${formatQuoteAuthor(item)}`;
        try {
          await navigator.clipboard.writeText(payload);
          btn.textContent = "✓";
          setTimeout(() => {
            btn.textContent = "Kopyala";
          }, 1400);
        } catch {
          btn.textContent = "Kopyalanamadı";
        }
      });
    });
  }

  moreBtn.addEventListener("click", () => {
    showAll = !showAll;
    render();
  });

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeStance = btn.dataset.stance;
      render();
    });
  });

  searchInput.addEventListener("input", render);
  render();
}

function initEvidenceCharts() {
  const tabsWrap = document.getElementById("chartTabs");
  const stage = document.getElementById("chartStage");

  function renderChart(chart) {
    tabsWrap.querySelectorAll(".chip").forEach((b) => {
      const active = b.dataset.chartId === chart.id;
      b.classList.toggle("active", active);
      b.setAttribute("aria-selected", String(active));
    });

    const rowsHtml = chart.items
      .map((item) => {
        const pct = Math.max(4, Math.min(100, Math.round((item.value / chart.maxVal) * 100)));
        return `
          <div class="ev-row">
            <div class="ev-top">
              <span class="ev-label">${escapeHtml(item.label)}</span>
              <span class="ev-val" style="color:${escapeHtml(chart.color)};">${escapeHtml(item.display)}</span>
            </div>
            <div class="ev-track">
              <div class="ev-fill" style="width:${pct}%; background:${escapeHtml(chart.color)};"></div>
            </div>
          </div>`;
      })
      .join("");

    stage.innerHTML = `
      <div class="chart-head">
        <h3>${escapeHtml(chart.title)}</h3>
        <span class="badge">${escapeHtml(chart.badge)}</span>
      </div>
      <div class="evidence-bars" role="img" aria-label="${escapeHtml(chart.title)}">
        ${rowsHtml}
      </div>
      <p class="chart-source">${escapeHtml(chart.source)}</p>
    `;
  }

  EVIDENCE_CHARTS.forEach((chart, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `chip${idx === 0 ? " active" : ""}`;
    btn.dataset.chartId = chart.id;
    btn.setAttribute("role", "tab");
    btn.textContent = chart.tab;
    btn.addEventListener("click", () => renderChart(chart));
    tabsWrap.appendChild(btn);
  });

  renderChart(EVIDENCE_CHARTS[0]);
}

function initCalculator() {
  const dailyInput = document.getElementById("dailyCount");
  const dailyOut = document.getElementById("dailyCountOut");
  const packPriceInput = document.getElementById("packPrice");
  const yearsInput = document.getElementById("yearsUsed");
  const modeSelect = document.getElementById("calcMode");
  const presetBtns = document.querySelectorAll(".preset-row .chip");

  const moneyLabel = document.getElementById("moneyLabel");
  const resMoney = document.getElementById("resMoney");
  const resMonthly = document.getElementById("resMonthly");
  const resInvest = document.getElementById("resInvest");
  const resCount = document.getElementById("resCount");
  const resTar = document.getElementById("resTar");
  const resLife = document.getElementById("resLife");
  const resEco = document.getElementById("resEco");
  const barDirect = document.getElementById("barDirect");
  const barInvest = document.getElementById("barInvest");
  const insightEl = document.getElementById("opportunityInsight");

  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
    if (saved) {
      if (saved.daily) dailyInput.value = saved.daily;
      if (saved.packPrice) packPriceInput.value = saved.packPrice;
      if (saved.years) yearsInput.value = saved.years;
      if (saved.mode) modeSelect.value = saved.mode;
    }
  } catch {
    // localStorage erişimi yoksa varsayılanlarla devam et
  }

  function saveState(state) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // yoksay
    }
  }

  function compute() {
    const daily = Math.max(1, Number(dailyInput.value) || 20);
    const packPrice = Math.max(1, Number(packPriceInput.value) || 85);
    const years = Math.max(1, Math.min(80, Number(yearsInput.value) || 1));
    const mode = modeSelect.value;

    saveState({ daily, packPrice, years, mode });
    dailyOut.textContent = daily;

    const totalDays = years * 365;
    const totalCigarettes = daily * totalDays;
    const pricePerStick = packPrice / 20;
    const dailySpend = daily * pricePerStick;
    const monthlySpend = dailySpend * 30;
    const annualSpend = dailySpend * 365;
    const directMoney = annualSpend * years;

    const r = 0.05 / 12;
    const n = years * 12;
    const compounded = monthlySpend * ((Math.pow(1 + r, n) - 1) / r);

    const tarGrams = (totalCigarettes * 10) / 1000;
    const waterLiters = totalCigarettes * 3.7;
    const trees = totalCigarettes / 300;
    const lifeDays = (totalCigarettes * 20) / (60 * 24);
    const lifeYears = lifeDays / 365;

    moneyLabel.textContent = mode === "future" ? "Doğrudan Maddi Kazanç" : "Doğrudan Harcanan Tutar";
    resMoney.textContent = `${formatTR(directMoney)} TL`;
    resMonthly.textContent = `Aylık ~${formatTR(monthlySpend)} TL · Yıllık ${formatTR(annualSpend)} TL`;
    resInvest.textContent = `${formatTR(compounded)} TL`;
    resCount.textContent = `${formatTR(totalCigarettes)} adet`;
    resTar.textContent =
      mode === "future"
        ? `Akciğer yükünden kurtarılan katran: ~${formatTR(tarGrams)} g`
        : `Solunan tahmini katran yükü: ~${formatTR(tarGrams)} g`;

    resLife.textContent =
      lifeYears >= 1 ? `~${lifeYears.toFixed(1).replace(".", ",")} Yıl` : `~${formatTR(lifeDays)} Gün`;
    resEco.textContent = `~${formatTR(waterLiters)} L temiz su · ~${formatTR(trees)} ağaç eşdeğeri`;

    const maxVal = Math.max(1, compounded, directMoney);
    barDirect.style.width = `${Math.round((directMoney / maxVal) * 100)}%`;
    barInvest.style.width = `${Math.round((compounded / maxVal) * 100)}%`;

    const extraGain = Math.max(0, compounded - directMoney);
    insightEl.textContent = `${years} yılda aylık tasarrufun bileşik değerlendirilmesiyle yalnızca getiri farkı +${formatTR(extraGain)} TL; kurtarılan su ise yaklaşık ${formatTR(waterLiters / 1000)} ton temiz su kaynağıdır.`;
  }

  [dailyInput, packPriceInput, yearsInput, modeSelect].forEach((el) => {
    el.addEventListener("input", compute);
    el.addEventListener("change", compute);
  });

  presetBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      presetBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      yearsInput.value = btn.dataset.years;
      compute();
    });
  });

  compute();
}

function initFagerstrom() {
  const form = document.getElementById("ftndForm");
  const scoreEl = document.getElementById("ftndScore");
  const barEl = document.getElementById("ftndBar");
  const levelEl = document.getElementById("ftndLevel");
  const adviceEl = document.getElementById("ftndAdvice");
  const ringEl = document.getElementById("ftndRingProgress");
  const CIRCUMFERENCE = 2 * Math.PI * 52;

  function updateScore() {
    let total = 0;
    for (let i = 1; i <= 6; i += 1) {
      total += Number(document.getElementById(`q${i}`).value) || 0;
    }

    scoreEl.textContent = total;
    const ratio = total / 10;
    barEl.style.width = `${ratio * 100}%`;
    ringEl.style.strokeDasharray = `${CIRCUMFERENCE.toFixed(1)}`;
    ringEl.style.strokeDashoffset = `${(CIRCUMFERENCE * (1 - ratio)).toFixed(1)}`;
    ringEl.style.stroke = total >= 6 ? "#e07a3f" : total >= 4 ? "#f59e0b" : "#34d399";

    if (total <= 2) {
      levelEl.textContent = "Çok Düşük Düzey Bağımlılık (0–2)";
      adviceEl.textContent = "Fiziksel nikotin bağımlılığınız düşük; psikolojik ve rutin tetikleyicileri yöneterek 5D protokolüyle tek başına yüksek başarı elde edebilirsiniz.";
    } else if (total <= 4) {
      levelEl.textContent = "Düşük Düzey Bağımlılık (3–4)";
      adviceEl.textContent = "Net bir bırakma tarihi belirleyip ilk 72 saatlik kriz dalgalarını 5D ve nefes egzersiziyle aşarak hızla özgürleşebilirsiniz.";
    } else if (total === 5) {
      levelEl.textContent = "Orta Düzey Bağımlılık (5)";
      adviceEl.textContent = "Davranışsal hazırlığa ek olarak ALO 171 veya hekim görüşmesi başarı şansınızı 2–3 kat artıracaktır.";
    } else if (total <= 7) {
      levelEl.textContent = "Yüksek Düzey Bağımlılık (6–7)";
      adviceEl.textContent = "Beyninizdeki nikotin reseptörleri belirgin düzeyde çoğalmıştır. Hekim kontrolünde Nikotin Replasman Tedavisi (NRT) veya reçeteli destek değerlendirmeniz önerilir.";
    } else {
      levelEl.textContent = "Çok Yüksek Düzey Bağımlılık (8–10)";
      adviceEl.textContent = "Güçlü fiziksel bağımlılık söz konusudur. Tek başınıza zorlanmak yerine bir Sigara Bırakma Polikliniği ile tıbbi ve davranışsal desteği birlikte yürütün.";
    }
  }

  form.addEventListener("change", updateScore);
  updateScore();
}

function initComparator() {
  const selA = document.getElementById("productA");
  const selB = document.getElementById("productB");
  const grid = document.getElementById("compareGrid");

  PRODUCTS.forEach((p, idx) => {
    const optA = new Option(p.name, p.id, idx === 0, idx === 0);
    const optB = new Option(p.name, p.id, idx === 2, idx === 2);
    selA.add(optA);
    selB.add(optB);
  });

  function renderCol(product) {
    return `
      <div class="compare-col">
        <h3>${escapeHtml(product.name)}</h3>
        <div class="compare-row"><strong>Isı &amp; Mekanizma</strong><span>${escapeHtml(product.temperature)} · ${escapeHtml(product.mechanism)}</span></div>
        <div class="compare-row"><strong>Toksin Profili</strong><span>${escapeHtml(product.toxins)}</span></div>
        <div class="compare-row"><strong>Karbonmonoksit (CO)</strong><span>${escapeHtml(product.coLoad)}</span></div>
        <div class="compare-row"><strong>Nikotin Hızı / Yükü</strong><span>${escapeHtml(product.nicotineSpeed)}</span></div>
        <div class="compare-row"><strong>Yaygın Yanılgı</strong><span>“${escapeHtml(product.myth)}”</span></div>
        <div class="compare-row"><strong>Bilimsel Gerçek</strong><span>${escapeHtml(product.reality)}</span></div>
      </div>`;
  }

  function render() {
    const pA = PRODUCTS.find((p) => p.id === selA.value) || PRODUCTS[0];
    const pB = PRODUCTS.find((p) => p.id === selB.value) || PRODUCTS[2];
    grid.innerHTML = renderCol(pA) + renderCol(pB);
  }

  selA.addEventListener("change", render);
  selB.addEventListener("change", render);
  render();
}

function initQuiz() {
  const progressEl = document.getElementById("quizProgress");
  const scoreEl = document.getElementById("quizScoreLabel");
  const progressBar = document.getElementById("quizProgressBar");
  const qEl = document.getElementById("quizQuestion");
  const trueBtn = document.getElementById("quizTrueBtn");
  const mythBtn = document.getElementById("quizMythBtn");
  const feedbackEl = document.getElementById("quizFeedback");
  const nextBtn = document.getElementById("quizNextBtn");
  const restartBtn = document.getElementById("quizRestartBtn");

  let qIdx = 0;
  let score = 0;
  let answered = false;

  function renderQuestion() {
    answered = false;
    const item = QUIZ_QUESTIONS[qIdx];
    progressEl.textContent = `Soru ${qIdx + 1} / ${QUIZ_QUESTIONS.length}`;
    progressBar.style.width = `${((qIdx + 1) / QUIZ_QUESTIONS.length) * 100}%`;
    scoreEl.textContent = `Doğru: ${score}`;
    qEl.textContent = item.q;
    trueBtn.disabled = false;
    mythBtn.disabled = false;
    feedbackEl.hidden = true;
    nextBtn.hidden = true;
    restartBtn.hidden = true;
  }

  function handleAnswer(userSaysTrue) {
    if (answered) return;
    answered = true;
    const item = QUIZ_QUESTIONS[qIdx];
    const isCorrect = userSaysTrue === item.answerIsTrue;
    if (isCorrect) score += 1;

    trueBtn.disabled = true;
    mythBtn.disabled = true;
    scoreEl.textContent = `Doğru: ${score}`;
    feedbackEl.hidden = false;
    feedbackEl.className = `quiz-feedback ${isCorrect ? "ok" : "bad"}`;
    feedbackEl.textContent = `${isCorrect ? "✓ Tebrikler! " : "✕ Yanlış seçim. "}${item.explain}`;

    if (qIdx < QUIZ_QUESTIONS.length - 1) {
      nextBtn.hidden = false;
    } else {
      progressEl.textContent = `Test Tamamlandı (${score} / ${QUIZ_QUESTIONS.length})`;
      restartBtn.hidden = false;
    }
  }

  trueBtn.addEventListener("click", () => handleAnswer(true));
  mythBtn.addEventListener("click", () => handleAnswer(false));
  nextBtn.addEventListener("click", () => {
    qIdx += 1;
    renderQuestion();
  });
  restartBtn.addEventListener("click", () => {
    qIdx = 0;
    score = 0;
    renderQuestion();
  });

  renderQuestion();
}

function initCrisisTool() {
  const circle = document.getElementById("breathCircle");
  const phaseEl = document.getElementById("breathPhase");
  const timerEl = document.getElementById("breathTimer");
  const waveEl = document.getElementById("waveTimer");
  const startBtn = document.getElementById("startBreathBtn");
  const resetBtn = document.getElementById("resetBreathBtn");
  const checks = document.querySelectorAll(".five-d-check");
  const statusEl = document.getElementById("fiveDStatus");
  const fiveDBar = document.getElementById("fiveDBar");

  let running = false;
  let intervalId = null;
  let waveRemaining = 180;
  let cycleTick = 0;

  const phases = [
    { name: "Nefes Al", cls: "inhale", duration: 4 },
    { name: "Tut", cls: "hold", duration: 4 },
    { name: "Yavaşça Ver", cls: "exhale", duration: 6 }
  ];

  function formatMMSS(sec) {
    const m = String(Math.floor(sec / 60)).padStart(2, "0");
    const s = String(sec % 60).padStart(2, "0");
    return `${m}:${s}`;
  }

  function renderCycle(tick) {
    const totalCycle = 14;
    let pos = tick % totalCycle;
    for (const p of phases) {
      if (pos < p.duration) {
        phaseEl.textContent = p.name;
        timerEl.textContent = `${p.duration - pos} sn`;
        circle.className = `breath-circle ${p.cls}`;
        return;
      }
      pos -= p.duration;
    }
  }

  function stopExercise() {
    running = false;
    clearInterval(intervalId);
    intervalId = null;
    startBtn.textContent = "Nefes & Sayacı Devam Ettir";
  }

  startBtn.addEventListener("click", () => {
    if (running) {
      stopExercise();
      return;
    }

    running = true;
    startBtn.textContent = "Duraklat";
    renderCycle(cycleTick);

    intervalId = setInterval(() => {
      cycleTick += 1;
      renderCycle(cycleTick);

      if (waveRemaining > 0) {
        waveRemaining -= 1;
        waveEl.textContent = formatMMSS(waveRemaining);
      } else {
        stopExercise();
        phaseEl.textContent = "Dalga Geçti!";
        timerEl.textContent = "Tebrikler";
        circle.className = "breath-circle";
        startBtn.textContent = "Tekrar Başlat";
      }
    }, 1000);
  });

  resetBtn.addEventListener("click", () => {
    stopExercise();
    waveRemaining = 180;
    cycleTick = 0;
    waveEl.textContent = "03:00";
    phaseEl.textContent = "Hazır";
    timerEl.textContent = "4-4-6";
    circle.className = "breath-circle";
    startBtn.textContent = "Nefes & Sayacı Başlat";
  });

  function updateChecklist() {
    const done = Array.from(checks).filter((c) => c.checked).length;
    fiveDBar.style.width = `${(done / checks.length) * 100}%`;
    statusEl.textContent =
      done === checks.length
        ? "5 / 5 adım tamamlandı — Bu kriz dalgasını başarıyla yendiniz!"
        : `${done} / ${checks.length} adım tamamlandı.`;
  }

  checks.forEach((c) => c.addEventListener("change", updateChecklist));
}

function initTimeline() {
  const pillsWrap = document.getElementById("timelineButtons");
  const detailWrap = document.getElementById("timelineDetail");

  function selectStep(step) {
    pillsWrap.querySelectorAll(".chip").forEach((btn) => {
      const active = btn.dataset.id === step.id;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", String(active));
    });
    detailWrap.innerHTML = `
      <span class="stat-label mono-tag">Geçen Süre: ${escapeHtml(step.label)}</span>
      <h3>${escapeHtml(step.title)}</h3>
      <p>${escapeHtml(step.body)}</p>
    `;
  }

  TIMELINE_STEPS.forEach((step, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `chip${idx === 0 ? " active" : ""}`;
    btn.dataset.id = step.id;
    btn.setAttribute("role", "tab");
    btn.textContent = step.label;
    btn.addEventListener("click", () => selectStep(step));
    pillsWrap.appendChild(btn);
  });

  selectStep(TIMELINE_STEPS[0]);
}

function initArchive() {
  const grid = document.getElementById("archiveGrid");
  const filtersWrap = document.getElementById("archiveFilters");
  const filterBtns = filtersWrap.querySelectorAll(".chip");
  const searchInput = document.getElementById("archiveSearch");
  const countEl = document.getElementById("archiveCount");
  let activeFilter = "all";

  function render() {
    const query = (searchInput.value || "").trim().toLocaleLowerCase("tr-TR");
    const items = ARCHIVE_DOCS.filter((d) => {
      const catOk = activeFilter === "all" || d.cat === activeFilter;
      if (!catOk) return false;
      if (!query) return true;
      const docObj = SIS_DOCS[d.path];
      const fullText = docObj ? docObj.content : "";
      const haystack = `${d.tag} ${d.title} ${d.desc} ${d.path} ${fullText}`.toLocaleLowerCase("tr-TR");
      return haystack.includes(query);
    });

    countEl.textContent = `${items.length} belge`;
    if (items.length === 0) {
      grid.innerHTML = `<p class="muted">Aramanızla eşleşen belge bulunamadı.</p>`;
      return;
    }

    grid.innerHTML = items
      .map((doc) => {
        const meta = SIS_DOCS[doc.path];
        const readBadge = meta ? ` · ${meta.readMin} dk` : "";
        return `
      <a class="archive-card" data-doc-path="${escapeHtml(doc.path)}" href="${REPO_BLOB_BASE}${escapeHtml(doc.path)}" target="_blank" rel="noopener noreferrer">
        <div>
          <span class="badge">${escapeHtml(doc.tag)}${escapeHtml(readBadge)}</span>
          <h3>${escapeHtml(doc.title)}</h3>
          <p>${escapeHtml(doc.desc)}</p>
        </div>
        <span class="archive-link">Site İçinde Oku →</span>
      </a>`;
      })
      .join("");
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeFilter = btn.dataset.filter;
      render();
    });
  });

  grid.addEventListener("click", (e) => {
    if (e.ctrlKey || e.metaKey || e.shiftKey) return;
    const card = e.target.closest("[data-doc-path]");
    if (card && openDocModalHandler && SIS_DOCS[card.dataset.docPath]) {
      e.preventDefault();
      openDocModalHandler(card.dataset.docPath);
    }
  });

  searchInput.addEventListener("input", render);
  render();
}

function initThemeAndNav() {
  const themeBtn = document.getElementById("themeToggle");
  const mobileBtn = document.getElementById("mobileMenuBtn");
  const nav = document.getElementById("mainNav");

  function applyTheme(theme) {
    const isLight = theme === "light";
    document.body.classList.toggle("theme-light", isLight);
    themeBtn.textContent = isLight ? "🌙 Sis" : "☀️ Berrak";
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      // yoksay
    }
  }

  let savedTheme = "dark";
  try {
    savedTheme = localStorage.getItem(THEME_KEY) || "dark";
  } catch {
    savedTheme = "dark";
  }
  applyTheme(savedTheme);

  themeBtn.addEventListener("click", () => {
    const next = document.body.classList.contains("theme-light") ? "dark" : "light";
    applyTheme(next);
  });

  mobileBtn.addEventListener("click", () => {
    const opened = nav.classList.toggle("open");
    mobileBtn.setAttribute("aria-expanded", String(opened));
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      mobileBtn.setAttribute("aria-expanded", "false");
    });
  });
}

function initHistoryTimeline() {
  const filtersWrap = document.getElementById("historyFilters");
  const grid = document.getElementById("historyTimeline");
  const btns = filtersWrap.querySelectorAll(".chip");

  function render(cat) {
    const items = cat === "all" ? HISTORY_TIMELINE : HISTORY_TIMELINE.filter((item) => item.category === cat);
    grid.innerHTML = items
      .map(
        (item) => `
      <article class="history-card">
        <div class="history-meta">
          <span class="history-year">${escapeHtml(item.year)}</span>
          <span class="badge">${escapeHtml(TIMELINE_CAT_LABELS[item.category] || item.category)} · ${escapeHtml(item.region)}</span>
        </div>
        <h3>${escapeHtml(item.title)}</h3>
        <p>${escapeHtml(item.summary)}</p>
      </article>`
      )
      .join("");
  }

  btns.forEach((btn) => {
    btn.addEventListener("click", () => {
      btns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      render(btn.dataset.hcat);
    });
  });

  render("all");
}

function initDayTracker() {
  const grid = document.getElementById("trackerGrid");
  const summaryEl = document.getElementById("trackerSummary");
  const savedEl = document.getElementById("trackerSaved");
  const barEl = document.getElementById("trackerBar");
  const exportBtn = document.getElementById("exportTrackerBtn");
  const resetBtn = document.getElementById("resetTrackerBtn");
  const quitDateInput = document.getElementById("quitDateInput");
  const clearQuitBtn = document.getElementById("clearQuitDateBtn");
  const liveQuitClock = document.getElementById("liveQuitClock");
  const liveQuitMeta = document.getElementById("liveQuitMeta");

  let checkedDays = new Set();
  try {
    const raw = JSON.parse(localStorage.getItem(TRACKER_KEY) || "[]");
    if (Array.isArray(raw)) checkedDays = new Set(raw);
  } catch {
    checkedDays = new Set();
  }

  let quitDateVal = "";
  try {
    quitDateVal = localStorage.getItem(QUIT_DATE_KEY) || "";
  } catch {
    quitDateVal = "";
  }
  if (quitDateVal) quitDateInput.value = quitDateVal;

  function getDailySpend() {
    const daily = Number(document.getElementById("dailyCount")?.value) || 20;
    const packPrice = Number(document.getElementById("packPrice")?.value) || 85;
    return (daily / 20) * packPrice;
  }

  function updateQuitClock() {
    const val = quitDateInput.value;
    if (!val) {
      liveQuitClock.textContent = "Tarih seçilmedi";
      liveQuitMeta.textContent = "Bıraktığınız anı seçin; içilmeyen sigara ve kurtarılan bütçe saniye saniye aksın.";
      return;
    }
    const startMs = new Date(val).getTime();
    if (Number.isNaN(startMs)) return;
    const diffMs = Date.now() - startMs;
    if (diffMs < 0) {
      liveQuitClock.textContent = "Hedef tarih bekleniyor";
      liveQuitMeta.textContent = "Seçtiğiniz bırakma tarihi henüz gelmedi; hazırlık aşamasındasınız.";
      return;
    }
    const totalSec = Math.floor(diffMs / 1000);
    const days = Math.floor(totalSec / 86400);
    const hrs = Math.floor((totalSec % 86400) / 3600);
    const mins = Math.floor((totalSec % 3600) / 60);
    const secs = totalSec % 60;
    liveQuitClock.textContent = `${days} Gün · ${String(hrs).padStart(2, "0")} Sa · ${String(mins).padStart(2, "0")} Dk · ${String(secs).padStart(2, "0")} Sn`;

    const dailyCount = Number(document.getElementById("dailyCount")?.value) || 20;
    const exactDays = diffMs / 86400000;
    const avoidedCigs = exactDays * dailyCount;
    const savedTL = exactDays * getDailySpend();
    liveQuitMeta.textContent = `İçilmeyen ~${formatTR(avoidedCigs)} sigara · Korunan ~${formatTR(savedTL)} TL`;
  }

  quitDateInput.addEventListener("change", () => {
    try {
      localStorage.setItem(QUIT_DATE_KEY, quitDateInput.value);
    } catch {
      // yoksay
    }
    updateQuitClock();
  });

  clearQuitBtn.addEventListener("click", () => {
    quitDateInput.value = "";
    try {
      localStorage.removeItem(QUIT_DATE_KEY);
    } catch {
      // yoksay
    }
    updateQuitClock();
  });

  updateQuitClock();
  setInterval(updateQuitClock, 1000);

  function save() {
    try {
      localStorage.setItem(TRACKER_KEY, JSON.stringify(Array.from(checkedDays).sort((a, b) => a - b)));
    } catch {
      // yoksay
    }
  }

  function render() {
    const count = checkedDays.size;
    const pct = Math.round((count / 21) * 100);
    const savedMoney = count * getDailySpend();

    summaryEl.textContent = `${count} / 21 Gün Tamamlandı (%${pct})`;
    savedEl.textContent = `Tahmini korunan bütçe: ${formatTR(savedMoney)} TL`;
    barEl.style.width = `${pct}%`;

    grid.innerHTML = "";
    for (let d = 1; d <= 21; d += 1) {
      const btn = document.createElement("button");
      btn.type = "button";
      const isDone = checkedDays.has(d);
      btn.className = `day-btn${isDone ? " done" : ""}`;
      btn.setAttribute("aria-pressed", String(isDone));
      const note = DAY_MILESTONES[d] || (isDone ? "Dumansız" : "Bekliyor");
      btn.innerHTML = `<span>${isDone ? "✓ " : ""}${d}. Gün</span><small>${note}</small>`;
      btn.addEventListener("click", () => {
        if (checkedDays.has(d)) checkedDays.delete(d);
        else checkedDays.add(d);
        save();
        render();
      });
      grid.appendChild(btn);
    }
  }

  exportBtn.addEventListener("click", () => {
    const count = checkedDays.size;
    const savedMoney = formatTR(count * getDailySpend());
    const lines = [
      "# 📓 Sis Perdesi — 21 Günlük İrade Raporum",
      "",
      `- **Tamamlanan Dumansız Gün:** ${count} / 21`,
      `- **Tahmini Korunan Bütçe:** ${savedMoney} TL`,
      "",
      "## Günlük Durum",
      ""
    ];
    for (let d = 1; d <= 21; d += 1) {
      const mark = checkedDays.has(d) ? "x" : " ";
      const note = DAY_MILESTONES[d] ? ` *(${DAY_MILESTONES[d]})*` : "";
      lines.push(`- [${mark}] **${d}. Gün**${note}`);
    }
    const blob = new Blob([lines.join("\n")], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "sis-perdesi-21-gun-raporum.md";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  });

  resetBtn.addEventListener("click", () => {
    checkedDays.clear();
    save();
    render();
  });

  render();
}

function initSmokeCanvas() {
  const canvas = document.getElementById("smokeCanvas");
  if (!canvas || !canvas.getContext) return;
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const ctx = canvas.getContext("2d");
  let w = 0;
  let h = 0;
  let rafId = null;

  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener("resize", resize);

  const particles = Array.from({ length: 34 }, () => ({
    x: Math.random() * (w || 1200),
    y: Math.random() * (h || 800),
    r: 1.5 + Math.random() * 3.5,
    vx: (Math.random() - 0.5) * 0.25,
    vy: -0.18 - Math.random() * 0.35,
    alpha: 0.08 + Math.random() * 0.22
  }));

  function frame() {
    ctx.clearRect(0, 0, w, h);
    const scrollMax = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const scrollRatio = Math.min(1, Math.max(0, window.scrollY / scrollMax));

    const rCol = Math.round(224 * (1 - scrollRatio) + 52 * scrollRatio);
    const gCol = Math.round(122 * (1 - scrollRatio) + 211 * scrollRatio);
    const bCol = Math.round(63 * (1 - scrollRatio) + 153 * scrollRatio);

    for (const p of particles) {
      p.x += p.vx + Math.sin(p.y * 0.01) * 0.12;
      p.y += p.vy;
      if (p.y < -20) {
        p.y = h + 20;
        p.x = Math.random() * w;
      }
      if (p.x < -20) p.x = w + 20;
      if (p.x > w + 20) p.x = -20;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${rCol}, ${gCol}, ${bCol}, ${p.alpha})`;
      ctx.fill();
    }
    rafId = requestAnimationFrame(frame);
  }

  document.addEventListener("visibilitychange", () => {
    if (document.hidden && rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    } else if (!document.hidden && !rafId) {
      rafId = requestAnimationFrame(frame);
    }
  });

  rafId = requestAnimationFrame(frame);
}

function initDocModal() {
  const modal = document.getElementById("docModal");
  const closeBtn = document.getElementById("modalCloseBtn");
  const fontBtn = document.getElementById("modalFontBtn");
  const prevBtn = document.getElementById("modalPrevBtn");
  const nextBtn = document.getElementById("modalNextBtn");
  const kickerEl = document.getElementById("modalKicker");
  const metaEl = document.getElementById("modalMeta");
  const titleEl = document.getElementById("modalTitle");
  const bodyEl = document.getElementById("modalBody");
  const ghLink = document.getElementById("modalGithubLink");

  let currentDocIdx = -1;

  function openDocByPath(docPath) {
    const doc = SIS_DOCS[docPath];
    if (!doc) return;
    currentDocIdx = ARCHIVE_DOCS.findIndex((d) => d.path === docPath);
    const archiveMeta = currentDocIdx >= 0 ? ARCHIVE_DOCS[currentDocIdx] : null;
    kickerEl.textContent = archiveMeta ? archiveMeta.tag : "Monografi";
    metaEl.textContent = `${formatTR(doc.words)} kelime · ~${doc.readMin} dk okuma`;
    titleEl.textContent = doc.title;
    bodyEl.innerHTML = renderMarkdown(doc.content, docPath);
    ghLink.href = `${REPO_BLOB_BASE}${docPath}`;

    prevBtn.disabled = currentDocIdx <= 0;
    nextBtn.disabled = currentDocIdx < 0 || currentDocIdx >= ARCHIVE_DOCS.length - 1;

    modal.hidden = false;
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    const dialog = modal.querySelector(".modal-dialog");
    if (dialog) dialog.scrollTop = 0;
    closeBtn.focus();
  }

  openDocModalHandler = openDocByPath;

  function closeModal() {
    modal.hidden = true;
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  fontBtn.addEventListener("click", () => {
    const isLarge = bodyEl.classList.toggle("large-text");
    fontBtn.textContent = isLarge ? "Aa-" : "Aa+";
  });

  prevBtn.addEventListener("click", () => {
    if (currentDocIdx > 0) openDocByPath(ARCHIVE_DOCS[currentDocIdx - 1].path);
  });

  nextBtn.addEventListener("click", () => {
    if (currentDocIdx >= 0 && currentDocIdx < ARCHIVE_DOCS.length - 1) {
      openDocByPath(ARCHIVE_DOCS[currentDocIdx + 1].path);
    }
  });

  document.querySelectorAll("[data-pillar]").forEach((card) => {
    card.addEventListener("click", (e) => {
      if (e.ctrlKey || e.metaKey || e.shiftKey) return;
      const docPath = PILLAR_DOC_PATHS[card.dataset.pillar];
      if (docPath && SIS_DOCS[docPath]) {
        e.preventDefault();
        openDocByPath(docPath);
      }
    });
  });

  bodyEl.addEventListener("click", (e) => {
    if (e.ctrlKey || e.metaKey || e.shiftKey) return;
    const link = e.target.closest("[data-doc-path]");
    if (link && SIS_DOCS[link.dataset.docPath]) {
      e.preventDefault();
      openDocByPath(link.dataset.docPath);
    }
  });

  closeBtn.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.hidden) closeModal();
  });
}

function initCultureAtlas() {
  const tabsWrap = document.getElementById("cultureTabs");
  const panel = document.getElementById("culturePanel");

  function selectTab(tab) {
    tabsWrap.querySelectorAll(".chip").forEach((btn) => {
      const active = btn.dataset.ctab === tab.id;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", String(active));
    });

    if (tab.isTable) {
      panel.innerHTML = `
        <div class="culture-header">
          <h3>${escapeHtml(tab.title)}</h3>
          <span class="badge">${escapeHtml(tab.region)}</span>
        </div>
        <div class="religion-table-wrap">
          <table class="religion-table">
            <thead>
              <tr><th>Gelenek / İnanç</th><th>Tarihsel ve Güncel Yaklaşım</th><th>Dayanak İlke</th></tr>
            </thead>
            <tbody>
              ${tab.rows
                .map(
                  (r) => `<tr><td><strong>${escapeHtml(r[0])}</strong></td><td>${escapeHtml(r[1])}</td><td>${escapeHtml(r[2])}</td></tr>`
                )
                .join("")}
            </tbody>
          </table>
        </div>
      `;
      return;
    }

    panel.innerHTML = `
      <div class="culture-header">
        <h3>${escapeHtml(tab.title)}</h3>
        <span class="badge">${escapeHtml(tab.region)}</span>
      </div>
      <p>${escapeHtml(tab.summary)}</p>
      <div class="culture-pills">
        ${tab.pills.map((p) => `<span class="chip">${escapeHtml(p)}</span>`).join("")}
      </div>
      <blockquote class="culture-quote">
        “${escapeHtml(tab.quote)}”
        <footer>— ${escapeHtml(tab.author)}</footer>
      </blockquote>
    `;
  }

  CULTURE_TABS.forEach((tab, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `chip${idx === 0 ? " active" : ""}`;
    btn.dataset.ctab = tab.id;
    btn.setAttribute("role", "tab");
    btn.textContent = tab.label;
    btn.addEventListener("click", () => selectTab(tab));
    tabsWrap.appendChild(btn);
  });

  selectTab(CULTURE_TABS[0]);
}

function initGlossary() {
  const searchInput = document.getElementById("glossarySearch");
  const countEl = document.getElementById("glossaryCount");
  const filtersWrap = document.getElementById("glossaryFilters");
  const grid = document.getElementById("glossaryGrid");
  const moreBtn = document.getElementById("glossaryMoreBtn");
  const btns = filtersWrap.querySelectorAll(".chip");
  let activeCat = "all";
  let showAll = false;
  const INITIAL_LIMIT = 12;

  function render() {
    const q = (searchInput.value || "").trim().toLocaleLowerCase("tr-TR");
    const items = GLOSSARY_TERMS.filter((item) => {
      const catOk = activeCat === "all" || item.category === activeCat;
      if (!catOk) return false;
      if (!q) return true;
      const hay = `${item.term} ${item.category} ${item.definition}`.toLocaleLowerCase("tr-TR");
      return hay.includes(q);
    });

    const isFiltered = activeCat !== "all" || Boolean(q);
    const visibleItems = isFiltered || showAll ? items : items.slice(0, INITIAL_LIMIT);

    countEl.textContent = `${items.length} kavram`;
    if (!isFiltered && items.length > INITIAL_LIMIT) {
      moreBtn.hidden = false;
      moreBtn.textContent = showAll ? "Daha Az Göster ↑" : `Tümünü Göster (${items.length} Kavram) ↓`;
    } else {
      moreBtn.hidden = true;
    }

    if (items.length === 0) {
      grid.innerHTML = `<p class="muted">Aramanızla eşleşen kavram bulunamadı.</p>`;
      return;
    }

    grid.innerHTML = visibleItems
      .map(
        (item) => `
      <article class="glossary-card">
        <div>
          <span class="badge">${escapeHtml(item.category)}</span>
          <h3>${escapeHtml(item.term)}</h3>
          <p>${escapeHtml(item.definition)}</p>
        </div>
        <a class="archive-link" data-doc-path="${escapeHtml(item.relatedDoc)}" href="${REPO_BLOB_BASE}${escapeHtml(item.relatedDoc)}" target="_blank" rel="noopener noreferrer">İlgili Bölümü Oku →</a>
      </article>`
      )
      .join("");
  }

  moreBtn.addEventListener("click", () => {
    showAll = !showAll;
    render();
  });

  grid.addEventListener("click", (e) => {
    if (e.ctrlKey || e.metaKey || e.shiftKey) return;
    const link = e.target.closest("[data-doc-path]");
    if (link && openDocModalHandler && SIS_DOCS[link.dataset.docPath]) {
      e.preventDefault();
      openDocModalHandler(link.dataset.docPath);
    }
  });

  btns.forEach((btn) => {
    btn.addEventListener("click", () => {
      btns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeCat = btn.dataset.gcat;
      render();
    });
  });

  searchInput.addEventListener("input", render);
  render();
}

function initCommandPalette() {
  const modal = document.getElementById("cmdModal");
  const openBtn = document.getElementById("cmdOpenBtn");
  const closeBtn = document.getElementById("cmdCloseBtn");
  const input = document.getElementById("cmdInput");
  const resultsEl = document.getElementById("cmdResults");

  const sectionItems = [
    { kind: "Bölüm", title: "Yedi Sütunda Tütün Anatomisi", sub: "Görsel Bento Vitrini & Sayfa İçi Okuyucu", href: "#yedi-sutun" },
    { kind: "Bölüm", title: "Farklı Kültürlerde Tütün Atlası", sub: "5 kıta & 6 inanç geleneği", href: "#kultur-atlas" },
    { kind: "Bölüm", title: "Kim Ne Dedi? Aydınlar Galerisi", sub: `${QUOTES.length} çoğulcu alıntı duvarı`, href: "#aydinlar-galerisi" },
    { kind: "Grafik", title: "Ampirik Veri & Kanıt Panosu", sub: "BMJ, Cochrane, NEJM ve Piroliz SVG grafikleri", href: "#veri-panosu" },
    { kind: "Araç", title: "Maliyet, Sağlık ve Ekoloji Hesaplayıcı", sub: "Fırsat maliyeti & su ayak izi", href: "#hesaplayici" },
    { kind: "Araç", title: "Fagerström Bağımlılık Testi (FTND)", sub: "6 soruluk klinik ölçek", href: "#fagerstrom" },
    { kind: "Araç", title: "Ürün Karşılaştırma Laboratuvarı", sub: "Sigara, Vape, HTP, Nargile", href: "#karsilastirma" },
    { kind: "Araç", title: "5D Kriz Söndürücü & 4-4-6 Nefes", sub: "3 dakikalık akut müdahale", href: "#kriz-araci" },
    { kind: "Araç", title: "Dumansız 21 Gün & Canlı Sayaç", sub: "Kişisel bırakma sayacı ve Markdown", href: "#gunluk-takip" },
    { kind: "Bölüm", title: "Çok Disiplinli Kavramlar Sözlüğü", sub: `${GLOSSARY_TERMS.length} temel terim`, href: "#sozluk" }
  ];

  function openPalette() {
    modal.hidden = false;
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    input.value = "";
    renderResults("");
    setTimeout(() => input.focus(), 20);
  }

  function closePalette() {
    modal.hidden = true;
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  function renderResults(rawQ) {
    const q = rawQ.trim().toLocaleLowerCase("tr-TR");
    const list = [];

    if (!q) {
      sectionItems.forEach((s) => list.push(s));
    } else {
      sectionItems.forEach((s) => {
        if (`${s.title} ${s.sub}`.toLocaleLowerCase("tr-TR").includes(q)) list.push(s);
      });
      GLOSSARY_TERMS.forEach((g) => {
        if (`${g.term} ${g.definition}`.toLocaleLowerCase("tr-TR").includes(q)) {
          list.push({ kind: "Sözlük", title: g.term, sub: g.definition, href: "#sozluk", searchTarget: { id: "glossarySearch", val: g.term } });
        }
      });
      QUOTES.forEach((qt) => {
        if (`${qt.author} ${qt.work} ${qt.text}`.toLocaleLowerCase("tr-TR").includes(q)) {
          list.push({ kind: "Alıntı", title: formatQuoteAuthor(qt), sub: qt.text, href: "#aydinlar-galerisi", searchTarget: { id: "gallerySearch", val: qt.author } });
        }
      });
      ARCHIVE_DOCS.forEach((doc) => {
        const docObj = SIS_DOCS[doc.path];
        const body = docObj ? docObj.content : "";
        if (`${doc.title} ${doc.desc} ${doc.tag} ${body}`.toLocaleLowerCase("tr-TR").includes(q)) {
          list.push({ kind: "Monografi", title: doc.title, sub: doc.desc, href: `${REPO_BLOB_BASE}${doc.path}`, docPath: doc.path });
        }
      });
    }

    const capped = list.slice(0, 14);
    if (capped.length === 0) {
      resultsEl.innerHTML = `<p class="muted small-text">Eşleşen sonuç bulunamadı.</p>`;
      return;
    }

    resultsEl.innerHTML = capped
      .map(
        (item, idx) => `
      <a class="cmd-item" data-cmd-idx="${idx}" href="${escapeHtml(item.href)}" ${item.docPath ? `data-doc-path="${escapeHtml(item.docPath)}"` : ""}>
        <div>
          <strong>${escapeHtml(item.title)}</strong>
          <small>${escapeHtml(item.sub.length > 105 ? `${item.sub.slice(0, 102)}...` : item.sub)}</small>
        </div>
        <span class="badge">${escapeHtml(item.kind)}</span>
      </a>`
      )
      .join("");

    resultsEl.querySelectorAll(".cmd-item").forEach((el) => {
      el.addEventListener("click", (e) => {
        const item = capped[Number(el.dataset.cmdIdx)];
        if (item && item.docPath && openDocModalHandler && SIS_DOCS[item.docPath]) {
          e.preventDefault();
          closePalette();
          openDocModalHandler(item.docPath);
          return;
        }
        if (item && item.searchTarget) {
          const targetInput = document.getElementById(item.searchTarget.id);
          if (targetInput) {
            targetInput.value = item.searchTarget.val;
            targetInput.dispatchEvent(new Event("input"));
          }
        }
        closePalette();
      });
    });
  }

  openBtn.addEventListener("click", openPalette);
  closeBtn.addEventListener("click", closePalette);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closePalette();
  });
  input.addEventListener("input", () => renderResults(input.value));

  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (modal.hidden) openPalette();
      else closePalette();
    } else if (e.key === "Escape" && !modal.hidden) {
      closePalette();
    }
  });
}

function initMobileAndShare() {
  const bottomSearchBtn = document.getElementById("bottomSearchBtn");
  const cmdOpenBtn = document.getElementById("cmdOpenBtn");
  const shareBtn = document.getElementById("sharePortalBtn");

  bottomSearchBtn.addEventListener("click", () => {
    cmdOpenBtn.click();
  });

  shareBtn.addEventListener("click", async () => {
    const shareData = {
      title: "Sis Perdesi — Tütün ve Sigaranın Çok Disiplinli Anatomisi",
      text: "7 disiplinli açık kaynak tütün araştırması, 60 çoğulcu alıntı ve bırakma portalı:",
      url: window.location.href
    };
    if (navigator.share) {
      try {
        await navigator.share(shareData);
        return;
      } catch {
        // Kullanıcı iptal ettiyse veya desteklenmiyorsa panoya kopyalamaya geç
      }
    }
    try {
      await navigator.clipboard.writeText(window.location.href);
      shareBtn.textContent = "✓ Bağlantı Kopyalandı";
      setTimeout(() => {
        shareBtn.textContent = "📤 Paylaş";
      }, 1600);
    } catch {
      shareBtn.textContent = "Bağlantıyı kopyalayın";
      setTimeout(() => {
        shareBtn.textContent = "📤 Paylaş";
      }, 1600);
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initThemeAndNav();
  initSmokeCanvas();
  initScrollEffects();
  initLiveTelemetry();
  initDocModal();
  initCultureAtlas();
  initQuotes();
  initQuoteGallery();
  initEvidenceCharts();
  initCalculator();
  initFagerstrom();
  initComparator();
  initQuiz();
  initCrisisTool();
  initTimeline();
  initHistoryTimeline();
  initDayTracker();
  initGlossary();
  initArchive();
  initCommandPalette();
  initMobileAndShare();
});
