"use strict";

const REPO_BLOB_BASE = "https://github.com/bahattinyunus/sis-perdesi/blob/main/";
const STORAGE_KEY = "sis_perdesi_calc_v1";
const THEME_KEY = "sis_perdesi_theme_v1";
const TRACKER_KEY = "sis_perdesi_21days_v1";
const QUIT_DATE_KEY = "sis_perdesi_quitdate_v1";

const STANCE_LABELS = {
  savunan_estetik: "Savunan & Estetik",
  ironik: "İronik & Trajik",
  elestirel: "Eleştirel & Ahlaki",
  bilimsel: "Bilim & Hukuk",
  manevi: "Fıkıh & Tasavvuf"
};

const QUOTES = [
  { category: "aydinlar", stance: "savunan_estetik", text: "Sigara, kusursuz bir hazzın kusursuz örneğidir. Enfestir ve insanı tatmin olmamış bırakır. Bundan daha fazla ne isteyebilirsiniz ki?", author: "Oscar Wilde — Dorian Gray'in Portresi (1891)" },
  { category: "aydinlar", stance: "savunan_estetik", text: "Pipo içmenin, tüm insani meselelerde bir ölçüde sakin ve nesnel bir yargıya katkı sağladığına inanıyorum.", author: "Albert Einstein — Montreal Pipo İçicileri Kulübü Mesajı (1950)" },
  { category: "aydinlar", stance: "savunan_estetik", text: "Aristoteles ve bütün filozoflar ne derse desin, dünyada tütün gibisi yoktur; yalnızca ruhu ferahlatmakla kalmaz, kalbi de cömertliğe alıştırır.", author: "Molière — Don Juan (1665, Sganarelle)" },
  { category: "aydinlar", stance: "savunan_estetik", text: "Ben bir yazarın piposuyum; gökyüzü gibi mavi bir duman sararım efendimin etrafını ve çalışmaktan yorulan ruhunu okşayıp acılarını uyuturum.", author: "Charles Baudelaire — Kötülük Çiçekleri (La Pipe)" },
  { category: "aydinlar", stance: "savunan_estetik", text: "Sigara içmek, dünyanın bir parçasını yakıp duman halinde kendi içine çekerek nesneyi 'sahiplenici yok etme' eylemidir; bilince zaman içinde bir özgürlük alanı açar.", author: "Jean-Paul Sartre — Varlık ve Hiçlik (1943, kavramsal özet)" },
  { category: "aydinlar", stance: "savunan_estetik", text: "İnsanın elinden masum bir keyfi ve dost meclislerinin sıcak dumanını zorla almaya kalkan katı yasakçılık, çoğu zaman iyileştirmek istediği alışkanlıktan daha büyük bir özgürlük kaybına yol açar.", author: "G. K. Chesterton — Sivil Özgürlükler Yazıları (kavramsal özet)" },
  { category: "aydinlar", stance: "savunan_estetik", text: "Uzun bir yolculuğun ardından oturup pipo otunu yakmak, en fırtınalı günlerin ortasında bile insana yuvayı, barışı ve sade bir dostluk sofrasını hatırlatır.", author: "J. R. R. Tolkien — Yüzüklerin Efendisi (kavramsal özet)" },
  { category: "aydinlar", stance: "savunan_estetik", text: "Bırakın insanlar kendi dumanlarının bedelini kendileri hesaplasın; çünkü devletin her küçük keyfe dadılık etmeye başlaması özgür bireyin sonudur.", author: "C. S. Lewis — Devlet Paternalizmi Eleştirisi (kavramsal özet)" },
  { category: "aydinlar", stance: "savunan_estetik", text: "Bir insan sigarasını bırakmıyorsa, bunun nedeni yalnızca bağımlılık değildir; tütün, tehlikeli ve ölümcül doğasına rağmen modern edebiyatta estetik bir 'yüce' (sublime) ve melankolik cazibe üretmiştir.", author: "Richard Klein — Cigarettes Are Sublime (1993, kavramsal özet)" },
  { category: "aydinlar", stance: "savunan_estetik", text: "Eski İstanbul kahvehanelerinde nargilelerin fokurtusu ve yükselen duman, geçmiş zamanın ağırbaşlı sükûnetini ve şehrin kaybolan hafızasını hatırlatan bir dekor gibiydi.", author: "Ahmet Hamdi Tanpınar — Beş Şehir / Huzur (kavramsal özet)" },
  { category: "aydinlar", stance: "ironik", text: "Sigarayı bırakmak dünyanın en kolay işidir; bunu çok iyi biliyorum çünkü tam bin kez bıraktım.", author: "Mark Twain" },
  { category: "aydinlar", stance: "ironik", text: "Her sigarayı 'son sigara' (ultima sigaretta) ilan ederim; çünkü yarın bırakacağımı düşündüğüm an, o gün içtiğim sigara bana dünyadaki bütün sigaralardan daha lezzetli gelir.", author: "Italo Svevo — Zeno'nun Bilinci (1923, kavramsal aktarım)" },
  { category: "aydinlar", stance: "ironik", text: "Otuzdan fazla ameliyat geçirdim, acı içindeyim ve doktorlar yasaklıyor; ama puro olmadan düşünemiyor ve çalışamıyorum.", author: "Sigmund Freud — Mektuplar ve Tanıklıklar (1923–1939, kavramsal özet)" },
  { category: "aydinlar", stance: "ironik", text: "Sigara içmeyi seviyorum ama tütünü bıraktığımda kendimi yeniden doğmuş gibi hissediyorum; insanı kendine köle eden bir alışkanlığa 'zevk' demek büyük bir yanılgıdır.", author: "George Bernard Shaw — Alışkanlık Üzerine (kavramsal özet)" },
  { category: "aydinlar", stance: "ironik", text: "Yaşamım boyunca sigaranın ve içkinin risklerini bilerek savundum; fakat hastalık kapıyı çaldığında bedenin ödediği faturanın hiçbir felsefi kılıf tanımadığını bütün çıplaklığıyla gördüm.", author: "Christopher Hitchens — Mortality (2012, kavramsal özet)" },
  { category: "aydinlar", stance: "ironik", text: "Burgazada'nın bir kıyı kahvesinde yakılan sigara, yalnız bir balıkçının ya da memurun derdini denize anlatırken eline aldığı en sessiz arkadaştır.", author: "Sait Faik Abasıyanık — İstanbul Hikâyeciliği (tematik özet)" },
  { category: "aydinlar", stance: "ironik", text: "Modern insan kalabalıkların ortasında ne diyeceğini ve ellerini nereye koyacağını bilemediğinde, bir sigara yakarak kendi yalnızlığına ince bir duman perdesi çeker.", author: "Oğuz Atay — Tutunamayanlar (tematik analiz özeti)" },
  { category: "aydinlar", stance: "elestirel", text: "Artık ben aranızda değilim; size şunu söylemek istiyorum: Ne yaparsanız yapın, sakın sigara içmeyin.", author: "Yul Brynner — Amerikan Kanser Derneği Kamu Spotu (1985)" },
  { category: "aydinlar", stance: "elestirel", text: "İnsanlar neden kendilerini uyuştururlar? Doğru olmayan bir şey yapacakları zaman vicdanlarının sesini bastırmak için; işte tam o anda bir sigara yakar ve zihinlerini dumanla örterler.", author: "Lev Tolstoy — İnsanlar Neden Kendilerini Uyuştururlar? (1890, kavramsal aktarım)" },
  { category: "aydinlar", stance: "elestirel", text: "Tütün, insan beyninin ince ve berrak çalışma gücünü sinsice köreltir; bedeni uyuşukluğa, ruhu ise sessiz bir tembelliğe sürükler.", author: "Honoré de Balzac — Modern Uyarıcılar Üzerine İnceleme (1839, kavramsal özet)" },
  { category: "aydinlar", stance: "elestirel", text: "Dumanın doldurduğu bir odada ne temiz nefes kalır ne de incelik; doğanın saf havasını bozan her alışkanlık insan ruhunun berraklığına gölge düşürür.", author: "Johann Wolfgang von Goethe — Sohbet ve Mektuplar (kavramsal özet)" },
  { category: "aydinlar", stance: "elestirel", text: "Gençliğimde özendiğim o gizli sigara alışkanlığı beni evden para aşırmaya kadar sürüklediğinde, kurtuluşun tek yolunun hatamı babama dürüstçe itiraf etmek ve irademi özgürleştirmek olduğunu anladım.", author: "Mahatma Gandhi — Gerçekle Deneylerimin Hikâyesi (1927, özet)" },
  { category: "aydinlar", stance: "elestirel", text: "Mahalle kahvesi ki hâlâ Şark'ın o tembel, dumanlı ve hareketsiz uykusunu temsil eder; orada vakit de nefes de ömür de boşuna tükenir.", author: "Mehmed Âkif Ersoy — Safahat, Mahalle Kahvesi (kavramsal özet)" },
  { category: "aydinlar", stance: "elestirel", text: "Ne belâdır ki kokuşmuş bir dumanı zevk sanıp akçeni ateşe verir, temiz nefesini ve vaktini havaya savurursun.", author: "Yûsuf Nâbî — Hayriyye (17. yy, sadeleştirilmiş özet)" },
  { category: "tarih", stance: "elestirel", text: "Merhum Sultan Murad Han zamanında bu uğurda nice başlar kesildiği halde halkın hevesi kırılmadı; akıl sahiplerine düşen, zararı nizam ve bilinçle tedricen azaltmaktır.", author: "Kâtip Çelebi — Mîzânü'l-Hak fî İhtiyâri'l-Ahak (1656, sadeleştirilmiş aktarım)" },
  { category: "tarih", stance: "elestirel", text: "Göze iğrenç, buruna nefret verici, beyne zararlı, akciğere tehlikeli bir alışkanlık... O kara ve pis dumanı, cehennemin dipsiz çukurundan yükselen korkunç Kara Styx buharına en çok benzeyen şeydir.", author: "İngiltere Kralı I. James — A Counterblaste to Tobacco (1604)" },
  { category: "tarih", stance: "elestirel", text: "İngiliz kâfirleri, Hicri 1009 senesinde tütün denilen o kerih otu memleketimize getirdiler. Kahvehanelerde o murdar dumanın kesafetinden insanlar birbirini göremez oldu.", author: "Peçevi İbrahim Efendi — Peçevi Tarihi (17. yy, sadeleştirilmiş aktarım)" },
  { category: "tarih", stance: "elestirel", text: "Tütün kullanımının yarattığı zarar ve halkın mizacında açtığı bozulma açıkça görüldüğünden, memleketimizde bu maddenin içilmesi kesinlikle yasaklanmıştır.", author: "Babür İmparatoru Cihangir — Tüzük-i Cihângîrî (1617, özet)" },
  { category: "tarih", stance: "elestirel", text: "Bugün tütün ve tönbeki kullanımı, İmam-ı Zaman'a savaş açmak hükmündedir.", author: "Âyetullah Mîrzâ Hasan Şîrâzî — 1891 İran Tönbeki Boykotu Fetvası" },
  { category: "tarih", stance: "savunan_estetik", text: "Kutsal çubuk (Chanupa) sıradan bir eğlence ya da günlük bağımlılık aracı değildir; ondan yükselen duman yalnızca doğruluk, barış ve dua anlarında gökyüzüne sunulan bir yemindir.", author: "Kuzey Amerika Yerli Geleneği — Keep Tobacco Sacred" },
  { category: "tarih", stance: "savunan_estetik", text: "Edo şehrinin misafirperverliğinde küçük bir kiseru piposu ve tütün tepsisi, sohbetin zamanını yavaşlatan ve konuğa hürmeti gösteren zarif bir eşlikçidir.", author: "Japonya Edo Dönemi Tabako-bon Geleneği" },
  { category: "tarih", stance: "bilimsel", text: "Şüphe bizim ürünümüzdür; çünkü halkın zihninde var olan 'gerçekler bütünü' ile rekabet etmenin en iyi yolu budur.", author: "Brown & Williamson Tobacco Corp. — Gizli İç Belge (1969)" },
  { category: "tarih", stance: "bilimsel", text: "Sigara 20. yüzyılda kendiliğinden yayılan bir salgın değildi; modern reklamcılık, bilimsel şüphe üretimi ve siyasal lobicilikle adım adım tasarlanmış bir salgındı.", author: "Allan M. Brandt — The Cigarette Century (2007)" },
  { category: "tarih", stance: "elestirel", text: "Sigara yalnızca bireysel bir ölüm nedeni değil; tarihin en kârlı ticari ürünü uğruna bilimsel gerçeğin on yıllarca sistematik olarak gizlendiği endüstriyel bir felakettir.", author: "Robert N. Proctor — Golden Holocaust (2011, kavramsal özet)" },
  { category: "bilim", stance: "bilimsel", text: "Tütün, kullanım talimatına birebir uyulduğunda dahi kullanıcılarının yarısını öldüren yegâne yasal tüketim ürünüdür. Yılda 8 milyondan fazla insan tütün kaynaklı ölmektedir.", author: "Dünya Sağlık Örgütü (WHO) — Tobacco Fact Sheet" },
  { category: "bilim", stance: "bilimsel", text: "Tütün dumanına maruziyetin güvenli bir düzeyi yoktur. Tek bir sigaradan alınan duman bile kan damarlarının iç yüzeyine anında zarar verir.", author: "U.S. Surgeon General Raporu (2010)" },
  { category: "bilim", stance: "bilimsel", text: "Günde bir paket sigara içmek, sigara dumanına doğrudan maruz kalan dokularda her yıl yüzlerce somatik DNA mutasyonu biriktirir; yalnızca akciğer hücrelerinde yılda ortalama 150 kalıcı mutasyon ortaya çıkar.", author: "Ludmil B. Alexandrov ve ark. — Science (2016, özet bulgu)" },
  { category: "bilim", stance: "bilimsel", text: "Tütün dumanı yalnızca nikotin sağlamaz; insan beynindeki monoamin oksidaz B (MAO-B) enzimini yaklaşık %40 oranında baskılayarak dopaminin parçalanmasını yavaşlatır.", author: "Dr. Joanna S. Fowler ve ark. — Nature (1996, özet bulgu)" },
  { category: "bilim", stance: "bilimsel", text: "Sigara içmeye devam eden bir birey için her bir tekil sigara, yaşam beklentisinden ortalama yaklaşık 20 dakika eksiltmektedir.", author: "Sarah E. Jackson, Martin J. Jarvis & Robert West — Addiction (2024)" },
  { category: "bilim", stance: "bilimsel", text: "Nikotin bağımlılığı, basit bir alışkanlık değil; beynin ödül devrelerinin nöroadaptasyonu, reseptör çoğalması ve öğrenilmiş çevresel tetikleyicilerin birleşimiyle oluşan kronik ve nüksedici bir beyin sürecidir.", author: "Dr. Neal L. Benowitz — NEJM (2010)" },
  { category: "bilim", stance: "elestirel", text: "Sigara sizin içinizdeki bir boşluğu doldurmaz; o boşluğu bizzat kendisi yaratır.", author: "Allen Carr — Sigarayı Bırakmanın Kolay Yolu (kavramsal aktarım)" },
  { category: "bilim", stance: "bilimsel", text: "Dürtüye direnmek ya da ona teslim olmak yerine, bedende o an gerçekte ne hissettiğinizi yargılamadan gözlemlediğinizde otomatik döngü çözülmeye başlar.", author: "Dr. Judson Brewer — The Craving Mind (kavramsal özet)" },
  { category: "ekoloji", stance: "bilimsel", text: "Tütün yalnızca insan sağlığını değil, üzerinde yaşadığımız gezegenin tüm ekosistemini zehirlemektedir; her yıl trilyonlarca zehirli izmarit toprağa ve denizlere karışmaktadır.", author: "Dünya Sağlık Örgütü (WHO) — Tobacco: Poisoning Our Planet (2022)" },
  { category: "ekoloji", stance: "bilimsel", text: "Tütün kullanımının yol açtığı ekonomik yük, endüstrinin ödediği toplam vergi gelirlerini katbekat aşmaktadır.", author: "WHO & U.S. National Cancer Institute — Monograph 21" },
  { category: "ekoloji", stance: "bilimsel", text: "Yeni nesil nikotin ürünleri agresif biçimde gençlere pazarlanmaktadır; e-sigaralar etkili bir bırakma aracı değil, yeni bir bağımlılık dalgasıdır.", author: "Dünya Sağlık Örgütü (WHO) — Call to Action on E-Cigarettes (2023)" },
  { category: "ekoloji", stance: "bilimsel", text: "Bir kişinin sigarayı bırakması eşinin bırakma olasılığını %67, yakın arkadaşınınkini %36 ve iş arkadaşınınkini %34 artırmaktadır.", author: "Nicholas A. Christakis & James H. Fowler — NEJM (2008, özet bulgu)" },
  { category: "ekoloji", stance: "savunan_estetik", text: "Medeni bir toplumda birey üzerinde iradesi dışında güç kullanmanın haklı kılınabileceği yegâne amaç, başkalarına gelecek zararı önlemektir.", author: "John Stuart Mill — On Liberty (1859, kavramsal aktarım)" },
  { category: "ekoloji", stance: "bilimsel", text: "Taraflar, tütün kontrolüne ilişkin halk sağlığı politikalarını tütün endüstrisinin ticari ve diğer kazanılmış çıkarlarından koruyacaklardır.", author: "WHO FCTC — Madde 5.3 (2003)" },
  { category: "maneviyat", stance: "manevi", text: "Sıhhatin korunmasında en birinci şart, solunan havanın temizliği ve dengesidir; hava bozulduğunda bedenin mizacı da bozulur.", author: "İbn Sînâ — el-Kânûn fi't-Tıb" },
  { category: "maneviyat", stance: "manevi", text: "Kalp bir kale gibidir; şeytan ise bu kaleye girmek isteyen bir düşmandır. Düşman, ancak senin nefsinde açık bıraktığın kapılardan içeri sızabilir.", author: "İmam Gazâlî — İhyâü Ulûmi'd-Dîn (kavramsal aktarım)" },
  { category: "maneviyat", stance: "manevi", text: "Alem, Rahmân'ın nefesiyle (Nefes-i Rahmânî) varlık bulur ve her an o nefesle hayatla tazelenir.", author: "Muhyiddîn İbnü'l-Arabî — el-Fütûhâtü'l-Mekkiyye (kavramsal sentez)" },
  { category: "maneviyat", stance: "manevi", text: "Şüphesiz ki bedenin senin üzerinde hakkı vardır.", author: "Hz. Muhammed (s.a.v.) — Buhârî, Savm, 51" },
  { category: "maneviyat", stance: "manevi", text: "Zarar izâle olunur. Kötülüklerin defedilmesi, menfaatlerin celbedilmesinden önceliklidir.", author: "Mecelle-i Ahkâm-ı Adliyye — Madde 20 & 30" },
  { category: "maneviyat", stance: "manevi", text: "Ey nefsine uyan! Seni bağlayan zincir demirden değil, her gün kendi ellerinle ördüğün alışkanlıklarındandır; alışkanlık zincirini kırmadan hürriyete eremezsin.", author: "Mevlânâ Celâleddîn-i Rûmî — Mesnevî (hikmetli aktarım)" }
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
    reality: "Su yalnızca dumanı soğutur; suda çözünmeyen kanserojenleri ve kömür CO yükünü tutmaz."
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

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function initScrollEffects() {
  const progressBar = document.getElementById("scrollProgress");
  const backTopBtn = document.getElementById("backToTopBtn");
  const navLinks = Array.from(document.querySelectorAll("#mainNav a"));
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
    let activeId = "";
    for (const item of sections) {
      if (item.sec.offsetTop <= marker) activeId = item.id;
    }
    sections.forEach((item) => {
      item.link.classList.toggle("active", item.id === activeId);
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
    const safeIdx = ((index % pool.length) + pool.length) % pool.length;
    const chosen = pool[safeIdx];
    quoteText.textContent = `“${chosen.text}”`;
    quoteAuthor.textContent = `— ${chosen.author}`;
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

  renderQuote();
}

function initQuoteGallery() {
  const searchInput = document.getElementById("gallerySearch");
  const filtersWrap = document.getElementById("galleryFilters");
  const countEl = document.getElementById("galleryCount");
  const grid = document.getElementById("quoteGalleryGrid");
  const filterBtns = filtersWrap.querySelectorAll(".chip");
  let activeStance = "all";

  function render() {
    const q = (searchInput.value || "").trim().toLocaleLowerCase("tr-TR");
    const items = QUOTES.filter((item) => {
      const stanceOk = activeStance === "all" || item.stance === activeStance;
      if (!stanceOk) return false;
      if (!q) return true;
      const hay = `${item.text} ${item.author} ${STANCE_LABELS[item.stance] || ""}`.toLocaleLowerCase("tr-TR");
      return hay.includes(q);
    });

    countEl.textContent = `${items.length} alıntı`;
    if (items.length === 0) {
      grid.innerHTML = `<p class="muted">Aramanızla eşleşen alıntı bulunamadı.</p>`;
      return;
    }

    grid.innerHTML = items
      .map((item, idx) => {
        const stanceLabel = STANCE_LABELS[item.stance] || item.stance;
        return `
          <article class="g-quote-card">
            <div class="g-quote-top">
              <span class="stance-pill ${escapeHtml(item.stance)}">${escapeHtml(stanceLabel)}</span>
            </div>
            <blockquote class="g-quote-text">“${escapeHtml(item.text)}”</blockquote>
            <div class="g-quote-foot">
              <span class="g-quote-author">— ${escapeHtml(item.author)}</span>
              <button type="button" class="mini-copy-btn" data-qidx="${idx}">Kopyala</button>
            </div>
          </article>`;
      })
      .join("");

    grid.querySelectorAll(".mini-copy-btn").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const item = items[Number(btn.dataset.qidx)];
        if (!item) return;
        const payload = `“${item.text}”\n— ${item.author}`;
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
      const haystack = `${d.tag} ${d.title} ${d.desc} ${d.path}`.toLocaleLowerCase("tr-TR");
      return haystack.includes(query);
    });

    countEl.textContent = `${items.length} belge`;
    if (items.length === 0) {
      grid.innerHTML = `<p class="muted">Aramanızla eşleşen belge bulunamadı.</p>`;
      return;
    }

    grid.innerHTML = items
      .map(
        (doc) => `
      <a class="archive-card" href="${REPO_BLOB_BASE}${escapeHtml(doc.path)}" target="_blank" rel="noopener noreferrer">
        <div>
          <span class="badge">${escapeHtml(doc.tag)}</span>
          <h3>${escapeHtml(doc.title)}</h3>
          <p>${escapeHtml(doc.desc)}</p>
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
          <span class="history-year">${escapeHtml(item.year)}</span>
          <span class="badge">${escapeHtml(item.catLabel)} · ${escapeHtml(item.region)}</span>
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

const PILLAR_SUMMARIES = {
  tarih: {
    kicker: "1. Sütun · Tarih & Endüstri",
    title: "Kolomb’dan Bonsack Makinesine 500 Yıllık Yolculuk",
    path: "tarihce/endustriyel-yayilim.md",
    points: [
      "1492 öncesi yalnızca Amerika kıtasında şamanik ritüellerde kullanılan bitki, 1560’ta Jean Nicot aracılığıyla Avrupa’ya ‘mucize şifa’ sanrısıyla girdi.",
      "1633 Cibali Yangını sonrası IV. Murad sert yasaklar koyarken, Kâtip Çelebi (1656) kılıç zoru yerine nizam ve tedrici bilinci savundu.",
      "1880 Bonsack makinesi dakikada 200 sigara sararak kitle tüketimini başlattı; 1929 Edward Bernays PR kampanyası ve 1954 ‘A Frank Statement’ bilimsel gerçeği perdeledi."
    ],
    quote: "“Şüphe bizim ürünümüzdür; çünkü halkın zihninde var olan ‘gerçekler bütünü’ ile rekabet etmenin en iyi yolu budur.” — Brown & Williamson (1969)"
  },
  kultur: {
    kicker: "2. Sütun · Dünya Kültürleri",
    title: "Chanupa’dan Edo Kiseru’suna ve 1891 Tönbeki Boykotuna",
    path: "kulturler-ve-edebiyat/dunya-kulturlerinde-tutun.md",
    points: [
      "Amerika yerlilerinde Chanupa (kutsal barış çubuğu) ve Mapacho törenseldir; günümüzde ‘Keep Tobacco Sacred’ akımı endüstriyel sigarayı bu gelenekten ayırır.",
      "Japonya’da Tokugawa yasaklarının ardından zarif kiseru pipoları ve tabako-bon tepsileri, Çin’de ise Qing hanedanlığı minyatür enfiye şişeleri (biyan hu) doğdu.",
      "1891 İran Tönbeki Boykotu’nda Âyetullah Mîrzâ Hasan Şîrâzî’nin fetvasıyla şah sarayındaki nargileler bile kırıldı ve İngiliz tekeli iptal ettirildi."
    ],
    quote: "“Bugün tütün ve tönbeki kullanımı, İmam-ı Zaman’a savaş açmak hükmündedir.” — Âyetullah Mîrzâ Hasan Şîrâzî (1891)"
  },
  aydinlar: {
    kicker: "3. Sütun · Aydınlar, Edebiyat & Sanat",
    title: "Estetize Edenler, İronik Tanıklar ve Keskin Eleştirmenler",
    path: "kulturler-ve-edebiyat/aydinlar-ve-edebiyat.md",
    points: [
      "Molière, Oscar Wilde, Baudelaire, Einstein, Sartre, Chesterton ve Tolkien pipo/sigarayı haz, tefekkür, zamanı bölme ve sivil özgürlükle yorumladı.",
      "Italo Svevo ‘ultima sigaretta’ (son sigara) paradoksunu, Sigmund Freud 30+ çene ameliyatına rağmen bırakamayışını, Yul Brynner ise son nefesteki açık uyarısını bıraktı.",
      "Tolstoy vicdanın sesini uyuşturma eleştirisi yaparken, Türk edebiyatında Nâbî ve Mehmed Âkif toplumsal ataleti; Tanpınar, Sait Faik ve Oğuz Atay modern yalnızlığı işledi."
    ],
    quote: "“Her sigarayı ‘son sigara’ ilan ederim; çünkü yarın bırakacağımı düşündüğüm an, o gün içtiğim sigara bana dünyadaki bütün sigaralardan daha lezzetli gelir.” — Italo Svevo (1923)"
  },
  biyokimya: {
    kicker: "4. Sütun · Moleküler Biyokimya & Nörobilim",
    title: "850 °C Piroliz, TP53 Mutasyonları ve MAO-B Blokajı",
    path: "biyokimya/duman-analizi.md",
    points: [
      "Yanan sigara ucunda 7.000’den fazla kimyasal ve en az 70 IARC kanserojeni oluşur; günde 1 paket yılda akciğer hücrelerinde ortalama ~150 kalıcı DNA mutasyonu bırakır.",
      "Nikotin 7–10 saniyede beyne ulaşır; duman içindeki beta-karbolinler MAO-B enzimini %30–40 baskılayarak dopamin ödülünü güçlendirir.",
      "Son sigaradan 72 saat sonra serbest nikotin atılır; 4–12 haftada çoğalmış α4β2 reseptörleri normalleşir."
    ],
    quote: "“Tütün dumanına maruziyetin güvenli bir düzeyi yoktur.” — U.S. Surgeon General (2010)"
  },
  ekoloji: {
    kicker: "5. Sütun · Ekonomi, Ekoloji & Yeni Nesil Ürünler",
    title: "1,4 Trilyon $ Küresel Yük ve 4,5 Trilyon Plastik İzmarit",
    path: "ekonomi-ve-ekoloji/ekolojik-tahribat.md",
    points: [
      "Küresel sağlık ve verimlilik kaybı yılda 1,4+ trilyon USD’dir ve endüstrinin ödediği toplam vergiyi katbekat aşar.",
      "Her yıl 600 milyon ağaç kesilir, 22 milyar ton su harcanır, 84 milyon ton CO₂e salınır ve 4,5 trilyon selüloz asetat izmarit doğaya atılır.",
      "E-sigara (vape), ısıtılmış tütün (HTP) ve nargile ‘zararsız alternatif’ değil; farklı ısı ve aerosollerle süren nikotin taşıyıcılarıdır."
    ],
    quote: "“Tütün yalnızca insan sağlığını değil, üzerinde yaşadığımız gezegenin tüm ekosistemini zehirlemektedir.” — WHO (2022)"
  },
  psikoloji: {
    kicker: "6. Sütun · Psikoloji, Sosyoloji & Hukuk",
    title: "Bilişsel Çelişki, Ergen Beyni, 1998 MSA ve Mill’in Zarar İlkesi",
    path: "hukuk-ve-politika/ozgurluk-ve-paternalizm.md",
    points: [
      "Yetişkin içicilerin ~%85–90’ı ilk nefesini prefrontal korteks olgunlaşmadan (18 yaş öncesi) alır; bırakmak eşin bırakma ihtimalini %67 artırır.",
      "1994’te Dr. Jeffrey Wigand amonyak mühendisliğini ifşa etti; 1998 MSA ile 206 milyar USD tazminat ve gizli belgelerin açılması kararlaştırıldı.",
      "John Stuart Mill’in Zarar İlkesi bağlamında pasif duman ve 18 yaş öncesi başlama, kamusal korumacılık tartışmasının merkezindedir."
    ],
    quote: "“Medeni bir toplumda birey üzerinde iradesi dışında güç kullanmanın haklı kılınabileceği yegâne amaç, başkalarına gelecek zararı önlemektir.” — John Stuart Mill (1859)"
  },
  fikih: {
    kicker: "7a. Sütun · İslam Hukuku & Usûl-i Fıkıh",
    title: "Tarihi Mekruh Tartışmalarından Çağdaş Haram Hükmüne",
    path: "maneviyat/fikih-ve-fetvalar.md",
    points: [
      "Tıbbi zararın henüz bilinmediği 17.–19. yüzyıllarda istishâb ve kötü koku kıyasıyla tahrimen mekruh tartışmaları yürütüldü; ancak İbn Âbidîn dahi ‘zarar sabit olursa haram’ şartını koydu.",
      "Modern tıbbın kesin kanserojen ve ölümcül kanıtlarıyla Diyanet Din İşleri Yüksek Kurulu, Ezher ve İslam Fıkıh Akademisi haram hükmünde birleşti.",
      "Beş şer’î dayanak: Hıfzu’n-nefs (Bakara 2/195, Nisâ 4/29), Lâ darar (kul hakkı), habâis (A’râf 7/157), malın korunması/tebzîr (İsrâ 17/27) ve emanet bilinci."
    ],
    quote: "“Zarar izâle olunur. Kötülüklerin defedilmesi, menfaatlerin celbedilmesinden önceliklidir.” — Mecelle, Madde 20 & 30"
  },
  metafizik: {
    kicker: "7b. Sütun · Kelam, Tasavvuf & Metafizik Okuma",
    title: "Nefes-i Rahmânî, Elementler Ontolojisi ve Ahir Zaman",
    path: "maneviyat/metafizik-okuma.md",
    points: [
      "Anâsır-ı Erbaa okumasında toprak-su merkezli insanın kendi rızasıyla ateş ve dumana yönelmesi, özüne yabancılaşma sembolü olarak okunur.",
      "Tasavvufta nefes, ‘Hûş der-dem’ (her nefeste uyanıklık) ve ‘Nefes-i Rahmânî’ bağıdır; zehirli duman bu latif kanala çekilen bir sis perdesidir.",
      "Kelami düzlemde cinlerin 1492 öncesi tütünü bilmediği gerçeği üzerinden, şeytani tesirin yeni bitki icat etmek değil irade zaaflarını ‘tezyîn’ ile araçsallaştırmak olduğu vurgulanır."
    ],
    quote: "“Alem, Rahmân’ın nefesiyle varlık bulur ve her an o nefesle hayatla tazelenir.” — Muhyiddîn İbnü’l-Arabî"
  }
};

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

const GLOSSARY_TERMS = [
  { term: "Aerosol", category: "Biyokimya & Tıp", definition: "Gaz içinde asılı duran mikroskobik sıvı veya katı damlacıklar; e-sigara bulutu su buharı değil kimyasal/metal partikülü taşıyan bir aerosoldür.", relatedDoc: "ekonomi-ve-ekoloji/yeni-nesil-urunler.md" },
  { term: "Alveol", category: "Biyokimya & Tıp", definition: "Akciğerlerin en uç noktasında oksijen ile karbondioksit değişiminin gerçekleştiği mikroskobik hava kesecikleri.", relatedDoc: "biyokimya/duman-analizi.md" },
  { term: "α4β2 Nikotinik Reseptör (nAChR)", category: "Biyokimya & Tıp", definition: "Nikotinin kan-beyin bariyerini geçtikten sonra hızla bağlanıp dopamin patlamasını tetiklediği ana beyin reseptör alt tipi.", relatedDoc: "biyokimya/dopamin-dongusu.md" },
  { term: "Buerger Hastalığı", category: "Biyokimya & Tıp", definition: "Neredeyse yalnızca tütün kullanan bireylerde görülen, el ve ayak damarlarını tıkayıp kangrene kadar ilerleyebilen iltihabi damar hastalığı.", relatedDoc: "biyokimya/sistemik-etkiler-ve-ozel-gruplar.md" },
  { term: "EVALI", category: "Biyokimya & Tıp", definition: "E-sigara aerosolündeki zararlı katkılara bağlı gelişen akut akciğer hasarı sendromu.", relatedDoc: "ekonomi-ve-ekoloji/yeni-nesil-urunler.md" },
  { term: "Karboksihemoglobin (COHb)", category: "Biyokimya & Tıp", definition: "Karbonmonoksitin hemoglobine oksijenden ~200–250 kat güçlü bağlanmasıyla oluşan ve dokularda hipoksiye yol açan bileşik.", relatedDoc: "biyokimya/duman-analizi.md" },
  { term: "Katran (Zift)", category: "Biyokimya & Tıp", definition: "Tütünün yanmasıyla partikül fazında açığa çıkan yüzlerce kanserojen ve yapışkan kimyasalın toplam kalıntısı.", relatedDoc: "biyokimya/duman-analizi.md" },
  { term: "MAO-B İnhibisyonu", category: "Biyokimya & Tıp", definition: "Sigara dumanındaki beta-karbolinlerin beyinde dopamini parçalayan monoamin oksidaz B enzimini %30–40 baskılayarak bağımlılığı güçlendirmesi.", relatedDoc: "biyokimya/dopamin-dongusu.md" },
  { term: "Nöroplastisite", category: "Biyokimya & Tıp", definition: "Beynin sigara bırakıldıktan sonraki 4–12 haftada fazla nikotin reseptörlerini normale döndürerek kendini yeniden yapılandırma kapasitesi.", relatedDoc: "biyokimya/birakma-rehberi.md" },
  { term: "Piroliz", category: "Biyokimya & Tıp", definition: "Sınırlı oksijen altında yüksek ısıda (sigarada 800–900 °C; HTP'de 300–350 °C) organik maddenin ısıl bozunmaya uğrayarak toksik bileşikler üretmesi.", relatedDoc: "biyokimya/duman-analizi.md" },
  { term: "Polonyum-210 (210Po)", category: "Biyokimya & Tıp", definition: "Tütün bitkisinin fosfatlı gübrelerden emdiği ve akciğer bronş çatalında birikerek yerel alfa radyasyonu yayan radyoaktif izotop.", relatedDoc: "biyokimya/duman-analizi.md" },
  { term: "Sitizin (Cytisine)", category: "Biyokimya & Tıp", definition: "Sigara bırakma tedavisinde kullanılan, varenikline benzer şekilde α4β2 reseptörlerine kısmi bağlanan bitkisel kökenli alkaloid.", relatedDoc: "biyokimya/farmakoloji-ve-tedavi-rehberi.md" },
  { term: "Telafi Edici İçim", category: "Biyokimya & Tıp", definition: "Light sigara içicisinin alışık olduğu nikotini almak için farkında olmadan daha derin ve sık nefes çekerek aynı toksin dozunu alması.", relatedDoc: "biyokimya/duman-analizi.md" },
  { term: "Upregulation (Reseptör Çoğalması)", category: "Biyokimya & Tıp", definition: "Kronik nikotine maruz kalan beynin duyarsızlaşmayı telafi etmek için milyonlarca ekstra nikotinik reseptör üretmesi.", relatedDoc: "biyokimya/dopamin-dongusu.md" },
  { term: "Üçüncü El Duman", category: "Biyokimya & Tıp", definition: "Sigara söndürüldükten sonra duvar, halı, koltuk ve kıyafetlere sinip günlerce toksik kalıntı salmaya devam eden kimyasal tabaka.", relatedDoc: "biyokimya/duman-analizi.md" },
  { term: "Vareniklin", category: "Biyokimya & Tıp", definition: "Hem yoksunluğu hafifleten hem de sigaradan alınan dopamin ödülünü bloke eden α4β2 kısmi nikotinik agonist ilaç.", relatedDoc: "biyokimya/farmakoloji-ve-tedavi-rehberi.md" },
  { term: "Bonsack Makinesi (1880)", category: "Tarih, Ekonomi & Ekoloji", definition: "James Albert Bonsack tarafından icat edilen, dakikada 200 sigara sararak kitle bağımlılığı çağını başlatan otomatik makine.", relatedDoc: "tarihce/endustriyel-yayilim.md" },
  { term: "Dışlama Etkisi (Crowding-Out)", category: "Tarih, Ekonomi & Ekoloji", definition: "Dar gelirli hanelerde tütüne ayrılan bütçenin gıda, eğitim ve temel sağlık harcamalarından kesinti yapması.", relatedDoc: "ekonomi-ve-ekoloji/ekonomik-maliyet.md" },
  { term: "Master Settlement Agreement (1998)", category: "Tarih, Ekonomi & Ekoloji", definition: "46 ABD eyaleti ile büyük tütün şirketleri arasında 206 milyar USD tazminat ve şirket içi belgelerin kamuya açılmasını sağlayan tarihi uzlaşma.", relatedDoc: "hukuk-ve-politika/davalar-ve-lobicilik.md" },
  { term: "Reji İdaresi (1883)", category: "Tarih, Ekonomi & Ekoloji", definition: "Osmanlı dış borçlarını ödemek için Düyûn-ı Umûmiye bünyesinde kurulan, silahlı kolcularıyla bilinen yabancı sermayeli tütün tekeli.", relatedDoc: "tarihce/osmanli-yasaklari.md" },
  { term: "Selüloz Asetat", category: "Tarih, Ekonomi & Ekoloji", definition: "Sigara filtrelerinin %95'ten fazlasını oluşturan, pamuk görünümlü ancak doğada yıllarca parçalanmayıp mikroplastik üreten sentetik plastik.", relatedDoc: "ekonomi-ve-ekoloji/ekolojik-tahribat.md" },
  { term: "Yeşil Tütün Hastalığı (GTS)", category: "Tarih, Ekonomi & Ekoloji", definition: "Hasat sırasında yaş tütün yapraklarına temas eden tarım işçilerinin deri yoluyla yüksek doz nikotin emmesi sonucu gelişen zehirlenme.", relatedDoc: "ekonomi-ve-ekoloji/ekolojik-tahribat.md" },
  { term: "5D Protokolü", category: "Psikoloji & Halk Sağlığı", definition: "3–5 dakikalık kriz dalgasını aşmak için kullanılan klinik yöntem: Delay, Deep Breathe, Drink Water, Do Something Else, Discuss.", relatedDoc: "biyokimya/birakma-rehberi.md" },
  { term: "Bilişsel Çelişki", category: "Psikoloji & Halk Sağlığı", definition: "Kişinin sigaranın zararını bilmesine rağmen içmeye devam etmesinin yarattığı iç gerilimi bahanelerle bastırma mekanizması.", relatedDoc: "psikoloji-ve-sosyoloji/bagimlilik-psikolojisi.md" },
  { term: "Çift Kullanım (Dual Use)", category: "Psikoloji & Halk Sağlığı", definition: "Bırakmak için e-sigara veya HTP'ye geçip klasik sigarayı da bırakamadığı için iki nikotin kaynağını birlikte kullanma durumu.", relatedDoc: "ekonomi-ve-ekoloji/yeni-nesil-urunler.md" },
  { term: "Dürtü Sörfü (Urge Surfing)", category: "Psikoloji & Halk Sağlığı", definition: "İstek dalgasıyla savaşmak yerine onu geçici bir bedensel duyum olarak yargılamadan izleyip sönmesini bekleme tekniği.", relatedDoc: "psikoloji-ve-sosyoloji/bagimlilik-psikolojisi.md" },
  { term: "Fagerström Testi (FTND)", category: "Psikoloji & Halk Sağlığı", definition: "6 soru ve 0–10 puan ölçeği üzerinden fiziksel nikotin bağımlılığının şiddetini ölçen standart klinik ölçek.", relatedDoc: "psikoloji-ve-sosyoloji/bagimlilik-psikolojisi.md" },
  { term: "MPOWER", category: "Psikoloji & Halk Sağlığı", definition: "WHO FCTC sözleşmesinin 6 temel tütün kontrolü sütununu özetleyen küresel eylem paketi.", relatedDoc: "psikoloji-ve-sosyoloji/kultur-sinema-ve-genclik.md" },
  { term: "Zarar İlkesi (Harm Principle)", category: "Hukuk & Felsefe", definition: "John Stuart Mill'in devlet müdahalesini yalnızca başkalarına gelecek zararı önleme koşuluyla meşru sayan klasik liberal hukuk ilkesi.", relatedDoc: "hukuk-ve-politika/ozgurluk-ve-paternalizm.md" },
  { term: "Anâsır-ı Erbaa", category: "Fıkıh & Tasavvuf", definition: "Klasik kozmolojide maddi alemi oluşturan dört temel unsur: toprak, su, hava ve ateş.", relatedDoc: "maneviyat/metafizik-okuma.md" },
  { term: "Habâis", category: "Fıkıh & Tasavvuf", definition: "Kur'an'da (A'râf 7/157) haram kılındığı bildirilen pis, zararlı ve fıtratı bozan şeyler (tayyibâtın zıddı).", relatedDoc: "maneviyat/fikih-ve-fetvalar.md" },
  { term: "Hûş Der-Dem", category: "Fıkıh & Tasavvuf", definition: "Tasavvufta her nefeste uyanıklık ve farkındalık halinde olma disiplini.", relatedDoc: "maneviyat/metafizik-okuma.md" },
  { term: "Nefes-i Rahmânî", category: "Fıkıh & Tasavvuf", definition: "İbnü'l-Arabî metafiziğinde alemin her an kendisiyle varlık ve hayat bulduğu ilahi rahmet nefesi.", relatedDoc: "maneviyat/metafizik-okuma.md" },
  { term: "Tebzîr", category: "Fıkıh & Tasavvuf", definition: "Malı meşru ve faydalı bir amaç olmaksızın zararlı veya anlamsız biçimde yakıp telef etme; israftan daha ağır mali savurganlık.", relatedDoc: "ekonomi-ve-ekoloji/ekonomik-maliyet.md" },
  { term: "Chanupa & Mapacho", category: "Dünya Kültürleri & Edebiyat", definition: "Amerika yerli kültürlerinde barış, dua ve şamanik arınma törenlerinde kullanılan kutsal törensel pipo (Chanupa) ve saf törensel tütün (Mapacho).", relatedDoc: "kulturler-ve-edebiyat/dunya-kulturlerinde-tutun.md" },
  { term: "Kiseru", category: "Dünya Kültürleri & Edebiyat", definition: "Edo dönemi Japonya'sında bambu gövdeli, metal uçlu ince uzun geleneksel pipo.", relatedDoc: "kulturler-ve-edebiyat/dunya-kulturlerinde-tutun.md" },
  { term: "Tönbeki Boykotu (1891–1892)", category: "Dünya Kültürleri & Edebiyat", definition: "İran'da Mîrzâ Hasan Şîrâzî'nin fetvasıyla İngiliz tütün tekeline karşı şah sarayında bile nargilelerin kırıldığı tarihi sivil direniş.", relatedDoc: "kulturler-ve-edebiyat/dunya-kulturlerinde-tutun.md" },
  { term: "Ultima Sigaretta", category: "Dünya Kültürleri & Edebiyat", definition: "Italo Svevo'nun Zeno'nun Bilinci romanında her sigarayı 'son sigara' ilan ederek bırakmayı sürekli erteleme paradoksu.", relatedDoc: "kulturler-ve-edebiyat/aydinlar-ve-edebiyat.md" }
];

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

    // Top of page: warm amber smoke; deeper scroll: emerald fresh breath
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
  const kickerEl = document.getElementById("modalKicker");
  const titleEl = document.getElementById("modalTitle");
  const bodyEl = document.getElementById("modalBody");
  const ghLink = document.getElementById("modalGithubLink");

  function openPillar(key) {
    const data = PILLAR_SUMMARIES[key];
    if (!data) return;
    kickerEl.textContent = data.kicker;
    titleEl.textContent = data.title;
    bodyEl.innerHTML = `
      <ul>${data.points.map((pt) => `<li>${escapeHtml(pt)}</li>`).join("")}</ul>
      <blockquote class="culture-quote">${escapeHtml(data.quote)}</blockquote>
    `;
    ghLink.href = `${REPO_BLOB_BASE}${data.path}`;
    modal.hidden = false;
    modal.setAttribute("aria-hidden", "false");
    closeBtn.focus();
  }

  function closeModal() {
    modal.hidden = true;
    modal.setAttribute("aria-hidden", "true");
  }

  document.querySelectorAll("[data-pillar]").forEach((card) => {
    card.addEventListener("click", (e) => {
      if (e.ctrlKey || e.metaKey || e.shiftKey) return;
      e.preventDefault();
      openPillar(card.dataset.pillar);
    });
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
  const btns = filtersWrap.querySelectorAll(".chip");
  let activeCat = "all";

  function render() {
    const q = (searchInput.value || "").trim().toLocaleLowerCase("tr-TR");
    const items = GLOSSARY_TERMS.filter((item) => {
      const catOk = activeCat === "all" || item.category === activeCat;
      if (!catOk) return false;
      if (!q) return true;
      const hay = `${item.term} ${item.category} ${item.definition}`.toLocaleLowerCase("tr-TR");
      return hay.includes(q);
    });

    countEl.textContent = `${items.length} kavram`;
    if (items.length === 0) {
      grid.innerHTML = `<p class="muted">Aramanızla eşleşen kavram bulunamadı.</p>`;
      return;
    }

    grid.innerHTML = items
      .map(
        (item) => `
      <article class="glossary-card">
        <div>
          <span class="badge">${escapeHtml(item.category)}</span>
          <h3>${escapeHtml(item.term)}</h3>
          <p>${escapeHtml(item.definition)}</p>
        </div>
        <a class="archive-link" href="${REPO_BLOB_BASE}${escapeHtml(item.relatedDoc)}" target="_blank" rel="noopener noreferrer">İlgili Bölümü Oku ↗</a>
      </article>`
      )
      .join("");
  }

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
    { kind: "Bölüm", title: "Yedi Sütunda Tütün Anatomisi", sub: "Görsel Bento Vitrini", href: "#yedi-sutun" },
    { kind: "Bölüm", title: "Farklı Kültürlerde Tütün Atlası", sub: "5 kıta & 6 inanç geleneği", href: "#kultur-atlas" },
    { kind: "Bölüm", title: "Kim Ne Dedi? Aydınlar Galerisi", sub: "54 çoğulcu alıntı duvarı", href: "#aydinlar-galerisi" },
    { kind: "Araç", title: "Maliyet, Sağlık ve Ekoloji Hesaplayıcı", sub: "Fırsat maliyeti & su ayak izi", href: "#hesaplayici" },
    { kind: "Araç", title: "Fagerström Bağımlılık Testi (FTND)", sub: "6 soruluk klinik ölçek", href: "#fagerstrom" },
    { kind: "Araç", title: "Ürün Karşılaştırma Laboratuvarı", sub: "Sigara, Vape, HTP, Nargile", href: "#karsilastirma" },
    { kind: "Araç", title: "5D Kriz Söndürücü & 4-4-6 Nefes", sub: "3 dakikalık akut müdahale", href: "#kriz-araci" },
    { kind: "Araç", title: "Dumansız 21 Gün & Canlı Sayaç", sub: "Kişisel bırakma sayacı ve Markdown", href: "#gunluk-takip" },
    { kind: "Bölüm", title: "Çok Disiplinli Kavramlar Sözlüğü", sub: "38 temel terim", href: "#sozluk" }
  ];

  function openPalette() {
    modal.hidden = false;
    modal.setAttribute("aria-hidden", "false");
    input.value = "";
    renderResults("");
    setTimeout(() => input.focus(), 20);
  }

  function closePalette() {
    modal.hidden = true;
    modal.setAttribute("aria-hidden", "true");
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
        if (`${qt.author} ${qt.text}`.toLocaleLowerCase("tr-TR").includes(q)) {
          list.push({ kind: "Alıntı", title: qt.author, sub: qt.text, href: "#aydinlar-galerisi", searchTarget: { id: "gallerySearch", val: qt.author.split("—")[0].trim() } });
        }
      });
      ARCHIVE_DOCS.forEach((doc) => {
        if (`${doc.title} ${doc.desc} ${doc.tag}`.toLocaleLowerCase("tr-TR").includes(q)) {
          list.push({ kind: "Monografi", title: doc.title, sub: doc.desc, href: `${REPO_BLOB_BASE}${doc.path}`, external: true });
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
      <a class="cmd-item" data-cmd-idx="${idx}" href="${escapeHtml(item.href)}" ${item.external ? 'target="_blank" rel="noopener noreferrer"' : ""}>
        <div>
          <strong>${escapeHtml(item.title)}</strong>
          <small>${escapeHtml(item.sub.length > 105 ? `${item.sub.slice(0, 102)}...` : item.sub)}</small>
        </div>
        <span class="badge">${escapeHtml(item.kind)}</span>
      </a>`
      )
      .join("");

    resultsEl.querySelectorAll(".cmd-item").forEach((el) => {
      el.addEventListener("click", () => {
        const item = capped[Number(el.dataset.cmdIdx)];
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

document.addEventListener("DOMContentLoaded", () => {
  initThemeAndNav();
  initSmokeCanvas();
  initScrollEffects();
  initLiveTelemetry();
  initDocModal();
  initCultureAtlas();
  initQuotes();
  initQuoteGallery();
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
});
