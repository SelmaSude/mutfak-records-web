# Mutfak Records · React ile yeniden yazılmış web sitesi

Canlı site: https://mutfak-records-web.vercel.app
GitHub: https://github.com/SelmaSude/mutfak-records-web

> Not: [mutfakrecords.com](https://mutfakrecords.com) şu an sitenin eski sürümü, düz HTML ve JavaScript ile yazdığım hali Cloudflare'de duruyor. Buradaki React sürümü ise kursta öğrendiklerimle yenilediğim ve üzerinde hâlâ çalıştığım yeni sürüm. Admin paneli ve birkaç değişiklik daha tamamlanınca canlıdaki sayfayı bu yeni sürümle değiştireceğim. O zamana kadar yeni sürüm Vercel adresinde yayında, içerik ve görseller aynı, kodu farklı.

Web Geliştirme; Yapay Zeka eğitiminin proje haftası için hazırladığım proje. Konu olarak bilerek Mutfak Records'u seçtim çünkü zaten içindeyim, mutfakrecords.com'un künyesinde sorumlu olarak benim adım yazıyor. Sitenin aslını zaten kurs döneminde yazıp Cloudflare Pages'te canlıya almıştım. O zaman kendimi en rahat hissettiğim şekilde, düz HTML ve JavaScript ile yazdım (yönetim paneli de Cloudflare'in fonksiyonlarında JavaScript ile çalışıyor). Ama proje şartlarında modern bir framework istendiği için siteyi eğitimde gördüğümüz React + Vite ile baştan yazdım. Görünüş ve içerik canlı sitedekiyle aynı kaldı, değişen kısım arkada: şarkılar ve sanatçılar ayrı bir veri dosyasından geliyor, sayfalar da bileşenlere bölündü.

Mutfak Records, Halis Efe ve chefmelo808'in bağımsız müzik projesi. Sitede son çıkan şarkı, Mutfaktakiler (sanatçıların kendi anlattıkları) ve şarkı arşivi var.

![Ana sayfa](docs/ekran-goruntuleri/masaustu-ana-sayfa.png)

## Neler var

- **Son çıkan şarkı (hero):** en yeni şarkı veri dosyasından otomatik seçiliyor. Şarkının çıkış tarihi henüz gelmediyse başlığın altında saniye saniye geri sayım çıkıyor, tarih gelince yerine Spotify butonu geliyor.
- **Mutfak Radyosu:** üstteki ses butonuna ya da hero'daki radyo butonuna basınca ekranın altında son şarkının Spotify oynatıcısı açılıyor. İki buton aynı durumu paylaşıyor, biri açınca diğeri de "açık" görünüyor.
- **Mutfaktakiler:** chefmelo808 ve Halis Efe'nin kartları, kendi sözleri ve sosyal medya linkleriyle.
- **Arşiv:** şarkı listesi veri dosyasından geliyor. Spotify, YouTube ya da Apple Music'e göre süzülebiliyor, şarkı sayısı da süzgece göre değişiyor.
- **Şarkı sayfası:** arşivde bir kapağa tıklayınca `/arsiv/sarki-adi` adresinde o şarkının sayfası açılıyor (kapak, platform linkleri, Spotify oynatıcı).
- **Yasal sayfa:** künye, KVKK aydınlatma metni, çerezler ve telif hakları (`/yasal`).
- **404 sayfası**, mobil uyumlu tasarım, sayfa kaydıkça beliren kartlar.

Canlı sitedeki yönetim panelini ve ona bağlı arka uç kısımlarını bu sürüme henüz almadım, onlar üzerinde hâlâ çalışıyorum. Bu teslimdeki kısım ön yüz (frontend). Haliyle yasal sayfadaki çerez tablosundan da panelin çerezini çıkardım.

## Kullandığım teknolojiler

- React 19 + Vite
- React Router (sayfa geçişleri: `/`, `/arsiv/:slug`, `/yasal`)
- Düz CSS (tek dosya, CSS değişkenleriyle renkler ve fontlar)
- Fontlar: Anton (başlıklar) ve Montserrat (metin), `@fontsource` paketleriyle projenin içinden yükleniyor
- Yayın: Vercel (`vercel.json` sayesinde `/yasal` gibi sayfalar yenilenince de açılıyor; Netlify için `public/_redirects` dosyası da hazır)

## Klasör yapısı

```
src/
  components/   Header, Hero, Countdown, Artists, ArtistCard, Archive, ReleaseCard, RadioPlayer, Footer ...
  pages/        Home, ReleaseDetail, Legal, NotFound
  data/         releases.js (şarkılar), artists.js (sanatçılar), site.js (künye bilgileri)
  assets/img/   logo, kapaklar, sanatçı fotoğrafları
  styles/       global.css
```

Yeni bir şarkı çıktığında sadece `src/data/releases.js` dosyasına bir kayıt ekliyorum, ana sayfa, arşiv ve şarkı sayfası kendiliğinden güncelleniyor. Her şey tek bir dosyadan yönetiliyor, o yüzden projenin en sevdiğim kısmı da bu.

## Bilgisayarda çalıştırmak için

Node.js 20 ya da üstü lazım.

```bash
npm install
npm run dev
```

Sonra tarayıcıda `http://localhost:5173` açılıyor. Yayına hazır halini almak için:

```bash
npm run build
npm run preview
```

## Yapay zekayı nasıl kullandım

Bu projede yapay zeka asistanı olarak Claude'u kullandım (Anthropic'in asistanı). Kodu Claude ile birlikte yazdık, ben ne istediğimi anlattım, o önerdi, ben kontrol edip değiştirdim. Hangi kısımda ne yaptığını tek tek yazıyorum çünkü eğitimde de bunun açık olması istendi:

- **Planlama:** önce canlı siteyi Claude'a gezdirip hangi bölümler var, hangi ekranlara bölünmeli diye konuştuk. Ekranlar (ana sayfa, şarkı sayfası, yasal sayfa, 404) ve veri yapısı (şarkıda hangi alanlar olacak: başlık, sanatçılar, yıl, kapak, platform linkleri) bu konuşmadan çıktı.
- **Bileşenler:** Header, Hero, Archive gibi bileşenlerin ilk hallerini Claude yazdı, sonra isimleri ve metinleri ben düzelttim. Metinlerin hepsi canlı sitedeki metinler.
- **Hata ayıklama:** birkaç gerçek sorun çıktı ve Claude ile çözdük:
  - Büyük başlıkta "İ" harfinin noktası üstteki yazının üstüne biniyordu, başlığa üstten boşluk verdik.
  - Site Türkçe olduğu için CSS büyük harfe çevirirken "Spotify" yazısı "SPOTİFY" oluyordu. Marka isimlerine `lang="en"` verince düzeldi.
  - React Router'da menüdeki `#arsiv` gibi linkler sayfayı kaydırmıyordu, bunun için `ScrollManager` bileşenini yazdık.
  - Vercel'de `/yasal` sayfasını yenileyince 404 veriyordu, `vercel.json` ile bütün adresleri `index.html`'e yönlendirdik.
  - `npm audit` eski React Router sürümünde güvenlik uyarısı verdi, en son sürüme geçtik.
- **Kodu anlamak:** `useEffect`, `IntersectionObserver` (kartların kaydırınca belirmesi) ve geri sayımın nasıl hesaplandığını Claude'a sorup açıklattım. Koddaki Türkçe yorumlar da o konuşmalardan.
- **Stil:** renkleri ve font boyutlarını canlı siteden alıp CSS değişkenlerine çevirdik, mobil görünümü Claude'un önerisiyle ayarladım.

Kodu VS Code'da açıp çalıştırdım ve kontrol ettim.

## Ekran görüntüleri

| Mobil | Şarkı sayfası |
| --- | --- |
| ![Mobil ana sayfa](docs/ekran-goruntuleri/mobil-ana-sayfa.png) | ![Şarkı sayfası](docs/ekran-goruntuleri/masaustu-sarki-sayfasi.png) |

Ana sayfanın tamamı: [masaustu-tam-sayfa.png](docs/ekran-goruntuleri/masaustu-tam-sayfa.png) · Yasal sayfa: [masaustu-yasal.png](docs/ekran-goruntuleri/masaustu-yasal.png)

## Telif

Sitedeki müzikler, kapaklar, fotoğraflar, logo ve metinler Mutfak Records'a ve ilgili sanatçılara ait. Kod bu proje için yazıldı.

Selma Sude KIRBAŞ (Aralık 2026)
