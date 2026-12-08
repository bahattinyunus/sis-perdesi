# 📋 Sürüm Geçmişi (Changelog)

> [← Ana Sayfaya Dön](README.md) | [Kaynakça →](kaynakca.md)

`sis-perdesi` deposunun önemli mimari, içerik, görsel ve yazılım aşamaları aşağıda kayıt altına alınmıştır.

---

## [v4.0.0] — Tek Kaynaklı Veri Hattı, Sayfa İçi Monografi Okuyucu, SVG Kanıt Panosu ve Netlify Yayını
- **Tek Kaynaklı Derleme Hattı (`scripts/build_site_data.py`):**
  - `data/*.json` ve 27 Markdown belgesini tek noktadan derleyerek `docs/data-bundle.js` ve `docs/docs-bundle.js` dosyalarını deterministik biçimde üreten (ve `--check` ile senkron doğrulayan) yapı kuruldu; `docs/app.js` içindeki kopyalanmış sabit veriler kaldırıldı.
- **Genişletilmiş Veri & Kültür Seçkisi:**
  - `data/quotes.json` 38 kayıttan **60 çoğulcu kayda** genişletildi; `README.md` 3. bölümü ve tüm ana bölümleri bol alıntılı monografi formatına yükseltildi.
- **Web Portalı v4 (`docs/` & `https://sis-perdesi.netlify.app`):**
  - **Sayfa İçi Tam Monografi Okuyucu:** Bento sütun kartları, 27 arşiv belgesi, 38 sözlük kavramı ve dahili `.md` bağlantıları doğrudan site içi biçimlendirilmiş Markdown okuyucu modalında açılır hale getirildi.
  - **Ampirik Veri & Kanıt Panosu:** BMJ (2004) ömür kazanımı, Cochrane tedavi çarpanları, NEJM (2008) sosyal ağ bulaşması ve piroliz ısı profili için etkileşimli SVG grafikler eklendi.
  - **Yeni Keşif Araçları:** `Ctrl+K` tam metin arama paleti, 6 sekmeli Dünya Kültürleri ve İnançlar Atlası, 38 terimli Kavramlar Sözlüğü, saniye saniye işleyen kişisel bırakma sayacı, HTML5 Canvas parçacık katmanı, `404.html`, `manifest.webmanifest`, `robots.txt` ve `sitemap.xml` eklendi.
- **Canlı Yayın & CI Sertleştirme:**
  - `netlify.toml` ve `.gitignore` ile Netlify yayını yapılandırıldı; `tests/test_repo_integrity.py` 7 otomatik bütünlük testine çıkarıldı.

---

## [v3.0.0] — Hukuk Sütunu, Klinik Farmakoloji, Açık Veri ve Test Altyapısı
- **Yeni Hukuk & Siyaset Felsefesi Sütunu (`hukuk-ve-politika/`):**
  - 1954–1994 dava duvarı, ihbarcı Dr. Jeffrey Wigand, 1998 MSA (206 milyar USD), ISDS tahkim davaları ve WHO FCTC Madde 5.3 ([davalar-ve-lobicilik.md](hukuk-ve-politika/davalar-ve-lobicilik.md)).
  - John Stuart Mill'in Zarar İlkesi, özgürlükçü itirazlar ve "Dumansız Nesil" tartışması ([ozgurluk-ve-paternalizm.md](hukuk-ve-politika/ozgurluk-ve-paternalizm.md)).
- **Klinik Derinleşme (`biyokimya/`):**
  - 10 organ sistemi atlası, Buerger hastalığı, gebelik ve cerrahi öncesi bırakma penceresi ([sistemik-etkiler-ve-ozel-gruplar.md](biyokimya/sistemik-etkiler-ve-ozel-gruplar.md)).
  - Cochrane meta-analizleriyle NRT, Kombinasyon NRT, Vareniklin, Sitizin, Bupropion ve BDT rehberi ([farmakoloji-ve-tedavi-rehberi.md](biyokimya/farmakoloji-ve-tedavi-rehberi.md)).
- **Açık JSON Veri Setleri (`data/`):** `quotes.json`, `timeline.json`, `products-comparison.json` ve `glossary.json`.
- **Web Portalı v3 (`docs/`):** Koyu "Sis" / Aydınlık "Berrak" tema değiştirici, mobil menü, Ürün Karşılaştırma Laboratuvarı, "Gerçek mi, Mit mi?" testi, Etkileşimli Tarih Çizelgesi, Markdown dışa aktarmalı 21 Günlük İrade Takipçisi ve canlı arşiv araması.
- **Test & CLI Altyapısı:** `scripts/repo_stats.py` analitik CLI aracı ve `tests/test_repo_integrity.py` (`unittest`) test paketi + CI entegrasyonu.

---

## [v2.5.0] — Dünya Kültürleri, Çoğulcu Aydınlar ve 97 Alıntı
- **Yeni Kültür & Edebiyat Sütunu (`kulturler-ve-edebiyat/`):**
  - Yerli *Chanupa*'dan Japon *kiseru*'suna, 1891 İran Tönbeki Boykotu'ndan dünya dinlerine küresel inceleme ([dunya-kulturlerinde-tutun.md](kulturler-ve-edebiyat/dunya-kulturlerinde-tutun.md)).
  - Savunan, estetize eden, ironik ve eleştiren aydınlar seçkisi: Wilde, Einstein, Molière, Sartre, Tolstoy, Balzac, Freud, Svevo, Hitchens ve Türk edebiyatı ([aydinlar-ve-edebiyat.md](kulturler-ve-edebiyat/aydinlar-ve-edebiyat.md)).
  - Resim (*vanitas*, Van Gogh, Magritte), sinema ve Anadolu Reji türküleri ([sanat-muzik-ve-sinemada-tutun.md](kulturler-ve-edebiyat/sanat-muzik-ve-sinemada-tutun.md)).
- **Antoloji & SSS:** [alintilar.md](alintilar.md) 11 bölüm ve **97 alıntıya**, [sss.md](sss.md) ise **18 soruya** genişletildi.

---

## [v2.0.0] — Ekonomi-Ekoloji, Psikoloji, 12 Özel Banner ve Etkileşimli Web
- **Yeni Modüller:** `ekonomi-ve-ekoloji/` (1,4 trilyon USD yük, 4,5 trilyon plastik izmarit, e-sigara/HTP/nargile analizi) ve `psikoloji-ve-sosyoloji/` (bilişsel çelişki, Prochaska 5 evre, Fagerström testi, WHO FCTC/MPOWER, 4207 sayılı Kanun).
- **Görsel Kimlik (`assets/images/`):** Ultra-geniş `SİS PERDESİ` tepe banner'ı ve tüm ana sütunlar için 12 özel editoryal görsel üretildi.
- **Referanslar & Teknik Hijyen:** `README.md` UTF-16LE'den temiz UTF-8'e geçirildi; `kronoloji.md`, `sozluk.md`, `birakma-gunlugu-sablonu.md`, `.editorconfig`, `.github/` şablonları ve `scripts/validate_repo.py` eklendi.

---

## [v1.0.0] — İlk Çok Disiplinli Çekirdek
- `tarihce/`, `biyokimya/` ve `maneviyat/` sütunları, ilk `alintilar.md`, `kaynakca.md` ve `README.md` sentez metni yayımlandı.
