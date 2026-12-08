"use strict";

const REPO_BLOB_BASE = "https://github.com/bahattinyunus/sis-perdesi/blob/main/";
const STORAGE_KEY = "sis_perdesi_calc_v1";
const THEME_KEY = "sis_perdesi_theme_v1";
const TRACKER_KEY = "sis_perdesi_21days_v1";

const QUOTES = [
  { category: "bilim", stance: "bilimsel", text: "Tütün, kullanım talimatına birebir uyulduğunda dahi kullanıcılarının yarısını öldüren yegâne yasal tüketim ürünüdür.", author: "Dünya Sağlık Örgütü (WHO) — Tobacco Fact Sheet" },
  { category: "bilim", stance: "bilimsel", text: "Günde bir paket sigara içmek, sigara dumanına doğrudan maruz kalan dokularda her yıl yüzlerce somatik DNA mutasyonu biriktirir; yalnızca akciğer hücrelerinde yılda ortalama 150 kalıcı mutasyon ortaya çıkar.", author: "Ludmil B. Alexandrov ve ark. — Science (2016)" },
  { category: "bilim", stance: "bilimsel", text: "Tütün dumanı yalnızca nikotin sağlamaz; insan beynindeki monoamin oksidaz B (MAO-B) enzimini yaklaşık %40 oranında baskılayarak dopaminin parçalanmasını yavaşlatır.", author: "Dr. Joanna S. Fowler ve ark. — Nature (1996)" },
  { category: "bilim", stance: "bilimsel", text: "Sigara içmeye devam eden bir birey için her bir tekil sigara, yaşam beklentisinden ortalama yaklaşık 20 dakika eksiltmektedir.", author: "Sarah E. Jackson, Martin J. Jarvis & Robert West — Addiction (2024)" },
  { category: "bilim", stance: "elestirel", text: "Sigara sizin içinizdeki bir boşluğu doldurmaz; o boşluğu bizzat kendisi yaratır.", author: "Allen Carr — Sigarayı Bırakmanın Kolay Yolu" },
  { category: "bilim", stance: "bilimsel", text: "Dürtüye direnmek ya da ona teslim olmak yerine, bedende o an gerçekte ne hissettiğinizi yargılamadan gözlemlediğinizde otomatik döngü çözülmeye başlar.", author: "Dr. Judson Brewer — The Craving Mind" },
  { category: "tarih", stance: "elestirel", text: "Merhum Sultan Murad Han zamanında bu uğurda nice başlar kesildiği halde halkın hevesi kırılmadı; akıl sahiplerine düşen, zararı nizam ve bilinçle tedricen azaltmaktır.", author: "Kâtip Çelebi — Mîzânü'l-Hak fî İhtiyâri'l-Ahak (1656)" },
  { category: "tarih", stance: "elestirel", text: "Göze iğrenç, buruna nefret verici, beyne zararlı, akciğere tehlikeli bir alışkanlık... O kara ve pis dumanı cehennemin dipsiz çukurundan yükselen buhara benzer.", author: "İngiltere Kralı I. James — A Counterblaste to Tobacco (1604)" },
  { category: "tarih", stance: "bilimsel", text: "Şüphe bizim ürünümüzdür; çünkü halkın zihninde var olan 'gerçekler bütünü' ile rekabet etmenin en iyi yolu budur.", author: "Brown & Williamson Tobacco Corp. — Gizli İç Belge (1969)" },
  { category: "tarih", stance: "bilimsel", text: "Sigara 20. yüzyılda kendiliğinden yayılan bir salgın değildi; modern reklamcılık, bilimsel şüphe üretimi ve siyasal lobicilikle adım adım tasarlanmış bir salgındı.", author: "Allan M. Brandt — The Cigarette Century (2007)" },
  { category: "tarih", stance: "elestirel", text: "Sigara yalnızca bireysel bir ölüm nedeni değil; tarihin en kârlı ticari ürünü uğruna bilimsel gerçeğin on yıllarca gizlendiği endüstriyel bir felakettir.", author: "Robert N. Proctor — Golden Holocaust (2011)" },
  { category: "tarih", stance: "elestirel", text: "Bugün tütün ve tönbeki kullanımı, İmam-ı Zaman'a savaş açmak hükmündedir.", author: "Âyetullah Mîrzâ Hasan Şîrâzî — 1891 İran Tönbeki Boykotu Fetvası" },
  { category: "ekoloji", stance: "bilimsel", text: "Tütün yalnızca insan sağlığını değil, üzerinde yaşadığımız gezegenin tüm ekosistemini zehirlemektedir; her yıl trilyonlarca zehirli izmarit toprağa ve denizlere karışmaktadır.", author: "Dünya Sağlık Örgütü (WHO) — Tobacco: Poisoning Our Planet (2022)" },
  { category: "ekoloji", stance: "bilimsel", text: "Tütün kullanımının yol açtığı ekonomik yük, endüstrinin ödediği toplam vergi gelirlerini katbekat aşmaktadır.", author: "WHO & U.S. National Cancer Institute — Monograph 21" },
  { category: "ekoloji", stance: "bilimsel", text: "Yeni nesil nikotin ürünleri agresif biçimde gençlere pazarlanmaktadır; e-sigaralar etkili bir bırakma aracı değil, yeni bir bağımlılık dalgasıdır.", author: "Dünya Sağlık Örgütü (WHO) — Call to Action on E-Cigarettes (2023)" },
  { category: "ekoloji", stance: "bilimsel", text: "Bir kişinin sigarayı bırakması eşinin bırakma olasılığını %67, yakın arkadaşınınkini %36 ve iş arkadaşınınkini %34 artırmaktadır.", author: "Nicholas A. Christakis & James H. Fowler — NEJM (2008)" },
  { category: "ekoloji", stance: "savunan_estetik", text: "Medeni bir toplumda birey üzerinde iradesi dışında güç kullanmanın haklı kılınabileceği yegâne amaç, başkalarına gelecek zararı önlemektir.", author: "John Stuart Mill — On Liberty (1859)" },
  { category: "ekoloji", stance: "bilimsel", text: "Taraflar, tütün kontrolüne ilişkin halk sağlığı politikalarını tütün endüstrisinin ticari ve diğer kazanılmış çıkarlarından koruyacaklardır.", author: "WHO FCTC — Madde 5.3" },
  { category: "maneviyat", stance: "manevi", text: "Sıhhatin korunmasında en birinci şart, solunan havanın temizliği ve dengesidir; hava bozulduğunda bedenin mizacı da bozulur.", author: "İbn Sînâ — el-Kânûn fi't-Tıb" },
  { category: "maneviyat", stance: "manevi", text: "Kalp bir kale gibidir; şeytan ise bu kaleye girmek isteyen bir düşmandır. Düşman, ancak senin nefsinde açık bıraktığın kapılardan içeri sızabilir.", author: "İmam Gazâlî — İhyâü Ulûmi'd-Dîn" },
  { category: "maneviyat", stance: "manevi", text: "Alem, Rahmân'ın nefesiyle (Nefes-i Rahmânî) varlık bulur ve her an o nefesle hayatla tazelenir.", author: "Muhyiddîn İbnü'l-Arabî — el-Fütûhâtü'l-Mekkiyye" },
  { category: "maneviyat", stance: "manevi", text: "Şüphesiz ki bedenin senin üzerinde hakkı vardır.", author: "Hz. Muhammed (s.a.v.) — Buhârî, Savm, 51" },
  { category: "maneviyat", stance: "manevi", text: "Zarar izâle olunur. Kötülüklerin defedilmesi, menfaatlerin celbedilmesinden önceliklidir.", author: "Mecelle-i Ahkâm-ı Adliyye — Madde 20 & 30" },
  { category: "maneviyat", stance: "manevi", text: "Nefis bir ejderhadır; başta küçük bir yılan gibi görünür, onu küçük görüp besledikçe büyür ve sonunda sahibini yutar.", author: "Mevlânâ Celâleddîn-i Rûmî — Mesnevî" },
  { category: "aydinlar", stance: "savunan_estetik", text: "Sigara, kusursuz bir hazzın kusursuz örneğidir. Enfestir ve insanı tatmin olmamış bırakır. Bundan daha fazla ne isteyebilirsiniz ki?", author: "Oscar Wilde — Dorian Gray'in Portresi (1891)" },
  { category: "aydinlar", stance: "savunan_estetik", text: "Pipo içmenin, tüm insani meselelerde bir ölçüde sakin ve nesnel bir yargıya katkı sağladığına inanıyorum.", author: "Albert Einstein — Montreal Pipo İçicileri Kulübü Mesajı (1950)" },
  { category: "aydinlar", stance: "savunan_estetik", text: "Aristoteles ve bütün filozoflar ne derse desin, dünyada tütün gibisi yoktur; yalnızca ruhu ferahlatmakla kalmaz, kalbi de cömertliğe alıştırır.", author: "Molière — Don Juan (1665, Sganarelle)" },
  { category: "aydinlar", stance: "savunan_estetik", text: "Sigara içmek, dünyanın bir parçasını yakıp duman halinde kendi içine çekerek nesneyi 'sahiplenici yok etme' eylemidir; bilince zaman içinde bir özgürlük alanı açar.", author: "Jean-Paul Sartre — Varlık ve Hiçlik (1943)" },
  { category: "aydinlar", stance: "savunan_estetik", text: "Sigara, tehlikeli ve ölümcül doğasına rağmen modern edebiyatta estetik bir 'yüce' (sublime) ve melankolik cazibe üretmiştir.", author: "Richard Klein — Cigarettes Are Sublime (1993)" },
  { category: "aydinlar", stance: "elestirel", text: "İnsanlar neden kendilerini uyuştururlar? Doğru olmayan bir şey yapacakları zaman vicdanlarının sesini bastırmak için; işte tam o anda bir sigara yakarlar.", author: "Lev Tolstoy — İnsanlar Neden Kendilerini Uyuştururlar? (1890)" },
  { category: "aydinlar", stance: "elestirel", text: "Tütün, insan beyninin ince ve berrak çalışma gücünü sinsice köreltir; bedeni uyuşukluğa, ruhu sessiz bir tembelliğe sürükler.", author: "Honoré de Balzac — Modern Uyarıcılar Üzerine İnceleme (1839)" },
  { category: "aydinlar", stance: "ironik", text: "Her sigarayı 'son sigara' (ultima sigaretta) ilan ederim; çünkü yarın bırakacağımı düşündüğüm an, o gün içtiğim sigara bana dünyadaki bütün sigaralardan daha lezzetli gelir.", author: "Italo Svevo — Zeno'nun Bilinci (1923)" },
  { category: "aydinlar", stance: "ironik", text: "Otuzdan fazla ameliyat geçirdim, acı içindeyim ve doktorlar yasaklıyor; ama puro olmadan düşünemiyor ve çalışamıyorum.", author: "Sigmund Freud — Mektuplar ve Tanıklıklar" },
  { category: "aydinlar", stance: "elestirel", text: "Gençliğimde özendiğim o gizli sigara alışkanlığı beni evden para aşırmaya sürüklediğinde, kurtuluşun hatamı itiraf etmek ve irademi özgürleştirmek olduğunu anladım.", author: "Mahatma Gandhi — Otobiyografi" },
  { category: "aydinlar", stance: "ironik", text: "Yaşamım boyunca sigaranın risklerini bilerek savundum; fakat hastalık kapıyı çaldığında bedenin ödediği faturanın hiçbir felsefi kılıf tanımadığını gördüm.", author: "Christopher Hitchens — Mortality (2012)" },
  { category: "aydinlar", stance: "elestirel", text: "Artık ben aranızda değilim; size şunu söylemek istiyorum: Ne yaparsanız yapın, sakın sigara içmeyin.", author: "Yul Brynner — Kamu Spotu (1985)" }
];

const PRODUCTS = [
  {
    id: "cigarette",
    name: "Klasik Fabrikasyon Sigara",
    temperature: "800–900 °C (Yanma / Piroliz)",
    mechanism: "Tütün yaprağı, kağıt ve katkıların tam yanması",
    toxins: "7.000+ kimyasal, 70+ IARC kanserojeni, katran, benzen, TSNA, Polonyum-210",
    coLoad: "Çok Yüksek (Hemoglobine O2'den ~200–250x güçlü bağlanır)",
    nicotineSpeed: "7–10 saniye (Amonyak ve şeker katkılarıyla hızlandırılmış)",
    myth: "Filtre zararlı maddelerin çoğunu tutar.",
    reality: "Gaz fazındaki toksinler (~%92) ve ince partiküller filtreden geçer; kullanıcıların yarısı tütüne bağlı ölür."
  },
  {
    id: "rolling",
    name: "Elde Sarma / Katkısız Tütün",
    temperature: "800–900 °C (Yanma / Piroliz)",
    mechanism: "Katkısız dahi olsa bitkisel materyalin yüksek ısıda yanması",
    toxins: "Katran, karbonmonoksit, PAH, tütüne özgü nitrozaminler (NNK, NNN)",
    coLoad: "Çok Yüksek",
    nicotineSpeed: "7–10 saniye (Filtresiz içimde daha yüksek katran alımı olabilir)",
    myth: "'Doğal ve katkısız' olduğu için zararsızdır.",
    reality: "Zararın ana kaynağı yanma (piroliz) reaksiyonudur; IARC'a göre kanserojen riski sürer."
  },
  {
    id: "vape",
    name: "Elektronik Sigara (Vape / Pod)",
    temperature: "150–300 °C (Sıvı Buharlaştırma)",
    mechanism: "PG/VG, nikotin tuzları ve aromaların metal bobinle aerosole dönüşmesi",
    toxins: "Formaldehit, akrolein, bobinden sızan nikel/krom/kurşun, aroma kimyasalları",
    coLoad: "Düşük / İhmal Edilebilir",
    nicotineSpeed: "Hızlı (Nikotin tuzlarıyla boğaz yakmadan yüksek doz emilim)",
    myth: "Çıkan şey yalnızca masum su buharıdır.",
    reality: "Su buharı değil ultra ince kimyasal/metal aerosolüdür; genç beynini hassaslaştırır ve çift kullanımı tetikler."
  },
  {
    id: "htp",
    name: "Isıtılmış Tütün Ürünleri (HTP / IQOS)",
    temperature: "300–350 °C (Kontrollü Isıtma)",
    mechanism: "İşlenmiş tütün çubuğunun alevsiz kısmi pirolizi",
    toxins: "Tütüne özgü nitrozaminler (TSNA), formaldehit, akrolein, düşük düzey CO",
    coLoad: "Düşük–Orta (Sıfır değil)",
    nicotineSpeed: "Klasik sigaraya çok yakın (~10 saniye)",
    myth: "Yanma olmadığı için zararsızdır.",
    reality: "Kısmi piroliz gerçekleşir; WHO'ya göre uzun dönem hastalık azalması bağımsız kanıtla doğrulanmamıştır."
  },
  {
    id: "hookah",
    name: "Nargile",
    temperature: "Kömür Közü (~450–700 °C) + Su Haznesi",
    mechanism: "Tütün-melas karışımının kömür ısısıyla buharlaşıp sudan geçmesi",
    toxins: "Çok yüksek CO, benzen, ağır metaller, PAH, katran ve nikotin",
    coLoad: "Aşırı Yüksek (Kömür kaynaklı akut CO yükselmesi)",
    nicotineSpeed: "45–60 dk seansta ~100 sigara duman hacmine denk kümülatif yük",
    myth: "Su haznesi zehri süzer ve temizler.",
    reality: "Su yalnızca dumanı soğutarak daha derine çekilmesini sağlar; suda çözünmeyen kanserojenleri tutmaz."
  },
  {
    id: "pouch",
    name: "Nikotin Keseleri (Nicotine Pouches)",
    temperature: "Yanmasız (Oda Sıcaklığı)",
    mechanism: "Üst dudak ile diş eti arasından oral mukoza emilimi",
    toxins: "Yüksek konsantrasyonlu sentetik/saflaştırılmış nikotin, pH düzenleyiciler",
    coLoad: "Sıfır (Yanma yoktur)",
    nicotineSpeed: "Orta–Hızlı (Yüksek mg ürünlerde kan nikotin zirvesi çok yüksek)",
    myth: "Dumansız olduğu için tamamen güvenlidir.",
    reality: "Akciğer katranı içermese de şiddetli nikotin bağımlılığı, diş eti çekilmesi ve damar daralması yapar."
  }
];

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
  { cat: "rehber", tag: "Referans", title: "Çok Disiplinli Kavramlar Sözlüğü", desc: "Biyokimya, kültür, psikoloji, fıkıh ve tasavvuftan 40+ temel kavram.", path: "sozluk.md" },
  { cat: "rehber", tag: "Referans", title: "18 Maddelik Sıkça Sorulan Sorular (SSS)", desc: "Sarma tütün, Buerger, gebelik, Mill'in Zarar İlkesi, tarafsızlık ve dini sorular.", path: "sss.md" },
  { cat: "rehber", tag: "Uygulama", title: "21 Günlük İrade ve Bırakma Günlüğü", desc: "Tetikleyici haritası, ilk 72 saat kriz kaydı ve 21 günlük takip şablonu.", path: "birakma-gunlugu-sablonu.md" },
  { cat: "rehber", tag: "Proje", title: "Sürüm Geçmişi (CHANGELOG)", desc: "v1.0.0'dan v3.0.0'a mimari, içerik, açık veri ve web portalı güncellemeleri.", path: "CHANGELOG.md" }
];

const HISTORY_TIMELINE = [
  { year: "~MÖ 6000", region: "Amerika Kıtası", cat: "kultur", catLabel: "Kültür", title: "İlk Tütün Kültivasyonu", summary: "Nicotiana rustica ve N. tabacum And Dağları ve Mezoamerika'da kültüre alındı." },
  { year: "~MÖ 100", region: "Mezoamerika", cat: "kultur", catLabel: "Kültür", title: "Şamanik Ritüel ve Chanupa", summary: "Mayalar, Aztekler ve Ova yerlileri tütünü barış çubuğu ve trans törenlerinde kullandı." },
  { year: "1492", region: "Karayipler / İspanya", cat: "tarih", catLabel: "Tarih", title: "Kolomb ve Eski Dünya Teması", summary: "Yerlilerin kurutulmuş yaprakları hediye etmesi Bartolomé de las Casas tarafından kaydedildi." },
  { year: "1560", region: "Portekiz / Fransa", cat: "tarih", catLabel: "Tarih", title: "Jean Nicot ve Tıbbi İllüzyon", summary: "Jean Nicot tütünü migren ilacı olarak Fransız sarayına sundu; bitki 'Nicotiana' adını aldı." },
  { year: "1600", region: "Osmanlı", cat: "tarih", catLabel: "Tarih", title: "Tütünün İstanbul'a Girişi", summary: "İngiliz ve Venedikli gemiciler tütünü 'rutubet ilacı' iddiasıyla İstanbul'a getirdi." },
  { year: "1604", region: "İngiltere", cat: "edebiyat", catLabel: "Edebiyat", title: "Kral I. James — Counterblaste", summary: "Tütünü beyin ve akciğere zararlı bularak kınayan ilk kapsamlı kraliyet risalesi yazıldı." },
  { year: "1609", region: "Japonya", cat: "kultur", catLabel: "Kültür", title: "Tokugawa Yasakları & Kiseru", summary: "Şogunluk yasaklarının ardından Edo dönemi kiseru ve tabako-bon sanatı doğdu." },
  { year: "1617", region: "Hindistan", cat: "kultur", catLabel: "Kültür", title: "Babür İmparatoru Cihangir Yasağı", summary: "İmparator Cihangir tütün kullanımını yasaklayan fermanı yayımladı." },
  { year: "1633", region: "Osmanlı", cat: "hukuk", catLabel: "Hukuk", title: "Cibali Yangını & IV. Murad", summary: "İstanbul yangını sonrası kahvehaneler kapatılıp tütün ölüm cezasıyla yasaklandı." },
  { year: "1634", region: "Rusya", cat: "hukuk", catLabel: "Hukuk", title: "Çar Mihail Romanov Yasağı", summary: "Moskova yangınları nedeniyle sert bedensel cezalar ve sürgün getirildi." },
  { year: "1656", region: "Osmanlı", catLabel: "Felsefe", cat: "edebiyat", title: "Kâtip Çelebi — Mîzânü'l-Hak", summary: "Yasakların psikolojik olarak ters teptiğini belirterek nizam ve bilinç önerdi." },
  { year: "1665", region: "Fransa", cat: "edebiyat", catLabel: "Edebiyat", title: "Molière — Don Juan", summary: "Sganarelle karakterinin ağzından ünlü tütün övgüsü tiradı sahnelendi." },
  { year: "1697", region: "Rusya", cat: "tarih", catLabel: "Tarih", title: "Çar I. Petro'nun Yasallaştırması", summary: "Batılılaşma reformları ve donanma vergisi amacıyla yasak kaldırıldı." },
  { year: "1828", region: "Almanya", cat: "bilim", catLabel: "Bilim", title: "Nikotinin İzole Edilmesi", summary: "Posselt ve Reimann alkaloidi izole ederek Jean Nicot'ya atfen 'Nikotin' adını verdi." },
  { year: "1880", region: "ABD", cat: "tarih", catLabel: "Tarih", title: "Bonsack Sigara Makinesi", summary: "Dakikada 200 sigara saran makine küresel kitle tüketimini başlattı." },
  { year: "1883", region: "Osmanlı", cat: "ekonomi", catLabel: "Ekonomi", title: "Tütün Rejisi ve Kolcular", summary: "Yabancı sermayeli tekel Anadolu kırsalında ağır toplumsal çatışmalara yol açtı." },
  { year: "1891", region: "İran", cat: "kultur", catLabel: "Kültür", title: "İran Tönbeki Boykotu", summary: "Mîrzâ Şîrâzî fetvasıyla İngiliz tekeline karşı şah sarayında bile nargileler kırıldı." },
  { year: "1929", region: "ABD", cat: "tarih", catLabel: "Tarih", title: "Bernays — Torches of Freedom", summary: "PR mühendisliğiyle kadınlara yönelik tüketim 'özgürlük' imajıyla pazarlandı." },
  { year: "1950", region: "Birleşik Krallık", cat: "bilim", catLabel: "Bilim", title: "Doll & Hill Çalışması", summary: "Sigara ile akciğer kanseri arasındaki kesin nedensellik kanıtlandı." },
  { year: "1964", region: "ABD", cat: "bilim", catLabel: "Bilim", title: "İlk Surgeon General Raporu", summary: "Sigaranın akciğer kanserine yol açtığı resmi devlet raporuyla ilan edildi." },
  { year: "1994", region: "ABD", cat: "hukuk", catLabel: "Hukuk", title: "İhbarcılar ve Wigand İfşası", summary: "Sızan belgeler ve Dr. Jeffrey Wigand amonyak temelli bağımlılık mühendisliğini açıkladı." },
  { year: "1998", region: "ABD", cat: "hukuk", catLabel: "Hukuk", title: "Master Settlement Agreement", summary: "206 milyar USD tazminat ve şirket içi belgelerin kamuya açılması kararlaştırıldı." },
  { year: "2003", region: "Küresel", cat: "hukuk", catLabel: "Hukuk", title: "WHO FCTC Çerçeve Sözleşmesi", summary: "Halk sağlığı tarihinin ilk bağlayıcı küresel antlaşması kabul edildi." },
  { year: "2008", region: "Türkiye", cat: "hukuk", catLabel: "Hukuk", title: "4207/5727 Dumansız Hava Sahası", summary: "Kapalı alan yasağı, ALO 171 hattı ve 2019 düz paket düzenlemesi hayata geçti." },
  { year: "2016", region: "Uruguay / Avustralya", cat: "hukuk", catLabel: "Hukuk", title: "ISDS Tahkim & TP53 Haritası", summary: "Halk sağlığı egemenliği tahkimde tescillendi; yılda 150 akciğer mutasyonu yayımlandı." },
  { year: "2022", region: "Küresel", cat: "ekonomi", catLabel: "Ekoloji", title: "Gezegen Krizi ve Yeni Nesil Dalga", summary: "WHO yılda 4,5T izmarit ve 600M ağaç kaybını raporladı; vape düzenlemeleri hızlandı." }
];

const DAY_MILESTONES = {
  1: "Başlangıç",
  2: "Koku & Tat",
  3: "Nikotin Atıldı",
  7: "1. Hafta!",
  14: "Dolaşım +",
  21: "Yeni Rutin!"
};

function formatTR(value) {
  return Math.round(value).toLocaleString("tr-TR");
}

function initQuotes() {
  const categorySelect = document.getElementById("quoteCategory");
  const stanceSelect = document.getElementById("quoteStance");
  const quoteText = document.getElementById("quoteText");
  const quoteAuthor = document.getElementById("quoteAuthor");
  const countBadge = document.getElementById("quoteCountBadge");
  const nextBtn = document.getElementById("nextQuoteBtn");
  const copyBtn = document.getElementById("copyQuoteBtn");

  let index = 0;

  function getPool() {
    const cat = categorySelect.value;
    const stance = stanceSelect.value;
    return QUOTES.filter((q) => {
      const catOk = cat === "all" || q.category === cat;
      const stanceOk = stance === "all" || q.stance === stance;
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
    const chosen = pool[index % pool.length];
    quoteText.textContent = `“${chosen.text}”`;
    quoteAuthor.textContent = `— ${chosen.author}`;
  }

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

  renderQuote();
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

  function updateScore() {
    let total = 0;
    for (let i = 1; i <= 6; i += 1) {
      total += Number(document.getElementById(`q${i}`).value) || 0;
    }

    scoreEl.textContent = total;
    barEl.style.width = `${(total / 10) * 100}%`;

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
        <h3>${product.name}</h3>
        <div class="compare-row"><strong>Isı &amp; Mekanizma</strong><span>${product.temperature} · ${product.mechanism}</span></div>
        <div class="compare-row"><strong>Toksin Profili</strong><span>${product.toxins}</span></div>
        <div class="compare-row"><strong>Karbonmonoksit (CO)</strong><span>${product.coLoad}</span></div>
        <div class="compare-row"><strong>Nikotin Hızı / Yükü</strong><span>${product.nicotineSpeed}</span></div>
        <div class="compare-row"><strong>Yaygın Yanılgı</strong><span>“${product.myth}”</span></div>
        <div class="compare-row"><strong>Bilimsel Gerçek</strong><span>${product.reality}</span></div>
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
      <span class="stat-label">Geçen Süre: ${step.label}</span>
      <h3>${step.title}</h3>
      <p>${step.body}</p>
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
  const filterBtns = document.querySelectorAll(".filter-bar .chip");
  const searchInput = document.getElementById("archiveSearch");
  let activeFilter = "all";

  function render() {
    const query = (searchInput.value || "").trim().toLocaleLowerCase("tr-TR");
    const items = ARCHIVE_DOCS.filter((d) => {
      const catOk = activeFilter === "all" || d.cat === activeFilter;
      if (!catOk) return false;
      if (!query) return true;
      const haystack = `${d.tag} ${d.title} ${d.desc} ${d.path}`.toLocaleLowerCase("tr-TR");
      return haystack.includes(query);
    });

    if (items.length === 0) {
      grid.innerHTML = `<p class="muted">Aramanızla eşleşen belge bulunamadı.</p>`;
      return;
    }

    grid.innerHTML = items
      .map(
        (doc) => `
      <a class="archive-card" href="${REPO_BLOB_BASE}${doc.path}" target="_blank" rel="noopener noreferrer">
        <div>
          <span class="badge">${doc.tag}</span>
          <h3>${doc.title}</h3>
          <p>${doc.desc}</p>
        </div>
        <span class="archive-link">Belgeyi Oku ↗</span>
      </a>`
      )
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
    const items = cat === "all" ? HISTORY_TIMELINE : HISTORY_TIMELINE.filter((item) => item.cat === cat);
    grid.innerHTML = items
      .map(
        (item) => `
      <article class="history-card">
        <div class="history-meta">
          <span class="history-year">${item.year}</span>
          <span class="badge">${item.catLabel} · ${item.region}</span>
        </div>
        <h3>${item.title}</h3>
        <p>${item.summary}</p>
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

  let checkedDays = new Set();
  try {
    const raw = JSON.parse(localStorage.getItem(TRACKER_KEY) || "[]");
    if (Array.isArray(raw)) checkedDays = new Set(raw);
  } catch {
    checkedDays = new Set();
  }

  function getDailySpend() {
    const daily = Number(document.getElementById("dailyCount")?.value) || 20;
    const packPrice = Number(document.getElementById("packPrice")?.value) || 85;
    return (daily / 20) * packPrice;
  }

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

document.addEventListener("DOMContentLoaded", () => {
  initThemeAndNav();
  initQuotes();
  initCalculator();
  initFagerstrom();
  initComparator();
  initQuiz();
  initCrisisTool();
  initTimeline();
  initHistoryTimeline();
  initDayTracker();
  initArchive();
});
