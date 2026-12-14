import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="page not-found">
      <p className="eyebrow">404</p>
      <h1 className="section-title">Bu tencerede bir şey yok</h1>
      <p>Aradığın sayfa bulunamadı.</p>
      <Link to="/" className="pill-btn">Ana sayfaya dön</Link>
    </div>
  )
}
