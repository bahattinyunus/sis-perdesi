# 🤝 Katkıda Bulunma Rehberi

`sis-perdesi` deposuna katkıda bulunmak istediğiniz için teşekkürler! Bu proje; tarih, kültür ve edebiyat, biyokimya ve klinik tıp, ekonomi-ekoloji, psikoloji, hukuk/siyaset felsefesi ve İslam fıkhı/tasavvuf alanlarında doğrulanabilir, nitelikli ve çoğulcu bir açık kaynak araştırma arşivi oluşturmayı hedefler.

---

## 📌 Nasıl Katkı Sağlayabilirsiniz?

1. **Tarihsel & Kültürel Belgeler:** Osmanlı arşiv kayıtları, vakanüvis alıntıları, dünya kültürleri veya aydınların tütüne dair çoğulcu yaklaşımları.
2. **Tıbbi, Ekonomik ve Hukuki Güncellemeler:** Hakemli dergilerden (NEJM, BMJ, Lancet, WHO, IARC, Cochrane vb.) güncel toksikoloji, nörobilim, ekoloji veya hukuk/tahkim verileri.
3. **Fıkhi ve Tasavvufi Referanslar:** Klasik ve çağdaş İslam hukuku metinlerinden, tasavvuf klasiklerinden kaynaklı alıntılar.
4. **Açık Veri & Web Portalı İyileştirmeleri:** `data/*.json` katalogları, Markdown biçimlendirme, `docs/` arayüz erişilebilirliği ve test kapsamı katkıları.

---

## 🧭 Yazım ve Kalite İlkeleri

- **Kaynak Temelli Yaklaşım:** Tıbbi iddialar mutlaka hakemli veya resmi sağlık kurumu kaynaklarına (WHO, CDC, IARC, Sağlık Bakanlığı vb.) dayanmalıdır.
- **Tarafsızlık ve Çoğulculuk:** Bu depo hiçbir görüşü sansürlemeyen bir araştırma arşividir. Tıbbi zarar bilimsel olarak nesnel biçimde sunulurken; farklı kültürlerin gelenekleri ve filozofların/yazarların tütüne dair estetik, varoluşsal, savunucu, ironik veya eleştirel görüşleri de eksiksiz belgelenir.
- **Metodolojik Ayrım:** Kesin dini nasslar (Kur'an ve sahih hadis) ile fıkhi içtihatlar, tasavvufi yorumlar ve felsefi/sembolik okumalar birbirinden açıkça ayırt edilmelidir.
- **Tek Kaynak Kuralı:** `data/*.json` veya herhangi bir `.md` dosyası değiştirildiğinde web paketlerini güncellemek için mutlaka `python scripts/build_site_data.py` çalıştırılmalıdır.
- **Saygılı ve Yapıcı Üslup:** Bağımlılıkla mücadele eden bireyleri yargılayıcı değil, bilgilendirici ve güçlendirici bir dil tercih edilir.

---

## 🔧 Pull Request Süreci ve Yerel Doğrulama

1. Depoyu forklayın (`Fork`) ve yeni bir dal oluşturun (`git checkout -b katki/konu-basligi`).
2. Değişikliklerinizi yapın; yeni belge eklediyseniz `README.md` içinde referanslayın ve ilgili kaynakları `kaynakca.md` dosyasına ekleyin.
3. Web veri paketlerini güncelleyin ve tüm doğrulama testlerini çalıştırın:
   ```bash
   python scripts/build_site_data.py
   python scripts/build_site_data.py --check
   python scripts/validate_repo.py
   python -m unittest discover -s tests -v
   node --check docs/app.js
   ```
4. Açıklayıcı bir commit mesajıyla kaydedin (`git commit -m "docs: ..."`), dalınızı gönderin ve bir **Pull Request** açın.
