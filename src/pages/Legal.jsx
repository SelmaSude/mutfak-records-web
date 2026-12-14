import { useEffect } from 'react'
import { site } from '../data/site.js'

const cookies = [
  {
    name: 'Spotify çerezleri',
    owner: 'Spotify AB',
    purpose: 'Spotify oynatıcısının çalışması (sadece radyo ya da şarkı sayfası açıldığında)',
    duration: 'Spotify’ın kendi politikasına göre',
  },
]

export default function Legal() {
  useEffect(() => {
    document.title = 'Yasal · Mutfak Records'
    return () => {
      document.title = 'Mutfak Records'
    }
  }, [])

  return (
    <div className="page legal">
      <h1 className="section-title">Aydınlatma Metni ve Künye</h1>
      <p className="legal-updated">Son güncelleme: {site.legalUpdated}</p>

      <section id="kunye" className="legal-block">
        <h2>Künye</h2>
        <dl className="legal-list">
          <dt>Site</dt>
          <dd>{site.domain}</dd>
          <dt>Proje</dt>
          <dd>Mutfak Records (bağımsız müzik projesi)</dd>
          <dt>Sorumlu</dt>
          <dd>{site.responsible}</dd>
          <dt>E-posta</dt>
          <dd>
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </dd>
          <dt>Barındırma</dt>
          <dd>{site.hosting}</dd>
        </dl>
      </section>

      <section id="kvkk" className="legal-block">
        <h2>KVKK Aydınlatma Metni</h2>
        <p>
          Bu metin, 6698 sayılı Kişisel Verilerin Korunması Kanunu (KVKK) kapsamında, {site.domain}{' '}
          adresini ziyaret edenleri bilgilendirmek için hazırlanmıştır. Veri sorumlusu, künyede adı
          geçen {site.responsible}’tır.
        </p>
        <h3>Hangi veriler işleniyor?</h3>
        <p>
          Sitede üyelik, form ya da yorum alanı yoktur; sizden ad, e-posta gibi bir bilgi istenmez.
          Siteye girdiğinizde barındırma hizmeti, sitenin çalışması ve güvenliği için IP adresi,
          tarayıcı bilgisi ve ziyaret zamanı gibi teknik kayıtları tutabilir.
        </p>
        <h3>Neden ve hangi hukuki sebeple?</h3>
        <p>
          Bu teknik kayıtlar sitenin düzgün ve güvenli çalışması için, KVKK madde 5/2-f’deki meşru
          menfaat sebebine dayanarak işlenir.
        </p>
        <h3>Kimlere aktarılıyor?</h3>
        <p>
          Site {site.hosting} altyapısında barındırılır, bu yüzden teknik kayıtlar yurt dışındaki bu
          hizmet sağlayıcının sunucularında işlenebilir. Spotify oynatıcısı Spotify AB tarafından
          çalıştırılır ve yalnızca oynatıcıyı açtığınızda yüklenir.
        </p>
        <h3>Nasıl toplanıyor, ne kadar saklanıyor?</h3>
        <p>
          Veriler siteyi ziyaret ettiğinizde otomatik olarak toplanır ve hizmet sağlayıcının
          belirlediği süre boyunca saklanır. Bu süre dolunca silinir ya da anonim hale getirilir.
        </p>
        <h3>Haklarınız</h3>
        <p>
          KVKK madde 11 uyarınca verilerinizin işlenip işlenmediğini öğrenme, bilgi isteme, düzeltme
          ya da silinmesini isteme ve itiraz etme haklarınız vardır. Başvurularınızı{' '}
          <a href={`mailto:${site.email}`}>{site.email}</a> adresine iletebilirsiniz; en geç 30 gün
          içinde yanıt verilir.
        </p>
      </section>

      <section id="cerez" className="legal-block">
        <h2>Çerezler</h2>
        <p>Bu sitenin kendi koyduğu bir çerez yoktur. Üçüncü taraf çerezler aşağıdadır.</p>
        <div className="table-wrap">
          <table className="cookie-table">
            <thead>
              <tr>
                <th>Çerez</th>
                <th>Sahibi</th>
                <th>Amacı</th>
                <th>Süresi</th>
              </tr>
            </thead>
            <tbody>
              {cookies.map((c) => (
                <tr key={c.name}>
                  <td>{c.name}</td>
                  <td>{c.owner}</td>
                  <td>{c.purpose}</td>
                  <td>{c.duration}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          Çerezleri tarayıcınızın ayarlarından istediğiniz zaman silebilir ya da engelleyebilirsiniz.
          Engellerseniz Spotify oynatıcısı çalışmayabilir.
        </p>
      </section>

      <section id="telif" className="legal-block">
        <h2>Telif Hakları</h2>
        <p>
          © {site.year} {site.name}. Tüm hakları saklıdır. Bu sitedeki müzik eserleri, ses kayıtları,
          kapaklar, fotoğraflar, videolar, logolar ve metinler {site.name}’a ve ilgili sanatçılara
          aittir; yazılı izin alınmadan kopyalanamaz, çoğaltılamaz ve kullanılamaz.
        </p>
      </section>
    </div>
  )
}
