// Arşivdeki şarkılar. Yeni şarkı çıkınca sadece buraya bir kayıt eklemek yetiyor,
// ana sayfadaki "son çıkan" alanı ve arşiv listesi buradan besleniyor.
import gozlerimeBak from '../assets/img/gozlerime-bak.jpg'
import oldugumGunu from '../assets/img/oldugum-gunu.jpg'

export const releases = [
  {
    slug: 'gozlerime-bak',
    title: 'Gözlerime Bak',
    artists: 'Halis Efe & chefmelo808',
    year: 2026,
    releaseDate: '4 Aralık 2026',
    // Çıkış anı: bu tarihten önce ana sayfada geri sayım gösteriliyor
    releaseAt: '2026-12-04T00:00:00+03:00',
    order: 2,
    cover: gozlerimeBak,
    spotifyId: '6ibhgdM5Lo8e7H0c16Tnz6',
    links: {
      spotify: 'https://open.spotify.com/track/6ibhgdM5Lo8e7H0c16Tnz6',
    },
  },
  {
    slug: 'oldugum-gunu',
    title: 'Öldüğüm Günü',
    artists: 'Halis Efe & chefmelo808',
    year: 2026,
    order: 1,
    cover: oldugumGunu,
    spotifyId: '5lTHRdtZYFucxmsLrKVt76',
    links: {
      spotify: 'https://open.spotify.com/track/5lTHRdtZYFucxmsLrKVt76',
      youtube: 'https://www.youtube.com/watch?v=QOfmFP_FQo0',
      apple:
        'https://music.apple.com/tr/album/%C3%B6ld%C3%BC%C4%9F%C3%BCm-g%C3%BCn%C3%BC/6832826362?i=6832826363',
    },
  },
]

export const platforms = {
  spotify: 'Spotify',
  youtube: 'YouTube',
  apple: 'Apple Music',
}

// En yeni şarkı en üstte olacak şekilde sıralı liste
export const sortedReleases = [...releases].sort((a, b) => b.order - a.order)
export const latestRelease = sortedReleases[0]

export function findRelease(slug) {
  return releases.find((r) => r.slug === slug)
}
