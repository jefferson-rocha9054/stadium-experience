
import { Link } from 'react-router-dom'
import Stadium3D from '../components/Stadium3D'
import { ArrowLeft, Maximize2 } from 'lucide-react'

export default function Estadio3D() {
  return (
    <main className="stadium-page">
      <header className="stadium-page-header">
        <Link to="/" className="back-button">
          <ArrowLeft size={20} />
          Voltar para o início
        </Link>

        <span className="stadium-page-brand">
          STADIUM <strong>EXPERIENCE</strong>
        </span>
      </header>

      <section className="stadium-page-content">
        <div className="stadium-page-heading">
          <span>EXPERIÊNCIA IMERSIVA 3D</span>
          <h1>Arena Castelão</h1>
          <p>
            Explore o estádio, observe o campo e descubra
            uma nova maneira de escolher seu lugar.
          </p>
        </div>

        <div className="stadium-viewer">
          <div className="viewer-label">
            <span>MODELO 3D EXPERIMENTAL</span>
            <Maximize2 size={18} />
          </div>

          <Stadium3D />
        </div>
      </section>
    </main>
  )
}
