
import { Link } from 'react-router-dom'
import Stadium3D from '../components/Stadium3D'
import { ArrowLeft, Maximize2 } from 'lucide-react'

export default function Estadio3D() {
  return (
    <main className="stadium-page">
      <header className="stadium-page-header">
        <Link to="/" className="back-button">
          <ArrowLeft size={20} />
          Voltar ao início
        </Link>

        <span className="stadium-page-brand">
          STADIUM <strong>EXPERIENCE</strong>
        </span>
      </header>

      <section className="stadium-page-content">
        <div className="stadium-page-heading">
          <span>EXPERIÊNCIA 3D INTERATIVA</span>

          <h1>Arena Castelão</h1>

          <p>
            Explore cada perspectiva do estádio e conheça o ambiente
            antes de escolher seu lugar para o próximo evento.
          </p>
        </div>

        <div className="stadium-viewer">
          <div className="viewer-label">
            <span>PRÉVIA INTERATIVA DO ESTÁDIO</span>
            <Maximize2 size={18} />
          </div>

          <Stadium3D />
        </div>
      </section>
    </main>
  )
}
