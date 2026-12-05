import './App.css'
import { Link } from 'react-router-dom'
import heroImg from './assets/estadio-hero.png'
import {
  ShieldCheck,
  Zap,
  Headphones,
  CircleDot,
  Crown,
  Star,
  Ticket,
  Box
} from 'lucide-react'

function App() {
  return (
    <div className="site">

      <header className="header">
        <a href="#" className="brand">
          <span className="brand-icon">
            <Ticket size={25} />
          </span>

          <span>
            STADIUM
            <strong>EXPERIENCE</strong>
          </span>
        </a>

        <nav className="nav">
          <a href="#inicio">Início</a>
          <a href="#jogos">Jogos</a>
          <a href="#estadios">Estádios</a>
          <a href="#sobre">Sobre</a>
        </nav>

        <button className="login-button">
          Entrar
        </button>
      </header>

      <main>

        {/* DESTAQUE PRINCIPAL */}
        <section className="hero" id="inicio">
          <div className="hero-content">
            <span className="tag">O FUTURO DO FUTEBOL</span>

            <h1>
              O estádio começa
              <span> na sua tela.</span>
            </h1>

            <p>
              Explore cada setor em 3D.
              Escolha seu lugar.
              Viva o jogo antes mesmo de chegar.
            </p>

            <div className="hero-buttons">
              <a href="#estadios" className="primary-button">
                Explorar estádios →
              </a>

              <a href="#jogos" className="secondary-button">
                Ver jogos
              </a>
            </div>
          </div>

          <div className="hero-visual">
            <img src={heroImg} alt="Estádio visto de cima, à noite, lotado" />
          </div>
        </section>

        {/* ACESSO À EXPERIÊNCIA 3D */}
        <section className="stadium-section" id="estadios">
          <div className="section-heading">
            <div>
              <span className="section-tag">
                EXPERIÊNCIA IMERSIVA
              </span>

              <h2>Conheça o estádio de um novo ângulo</h2>

              <p>
                Explore a Arena Castelão em uma experiência
                interativa e descubra onde você quer assistir ao jogo.
              </p>
            </div>
          </div>

          <div className="stadium-access">
            <div className="stadium-access-info">
              <span className="stadium-access-label">
                PRIMEIRO ESTÁDIO DISPONÍVEL
              </span>

              <h3>Arena Castelão</h3>

              <p>
                Entre no ambiente 3D, explore o estádio
                e prepare-se para escolher seu lugar.
              </p>
            </div>

            <Link to="/estadio-3d" className="stadium-glow-button">
              <Box size={22} />
              <span>Estádio Experience 3D</span>
              <span className="button-arrow">→</span>
            </Link>
          </div>
        </section>

        {/* PRÓXIMOS JOGOS */}
        <section className="games" id="jogos">
          <div className="section-heading">
            <div>
              <span className="section-tag">NÃO PERCA</span>
              <h2>Próximos jogos</h2>
            </div>

            <a href="#jogos">Ver todos →</a>
          </div>

          <div className="games-grid">

            <article className="game-card">
              <span className="game-date">06 DE DEZEMBRO</span>

              <div className="teams">
                <div>
                  <span className="team-icon">
                    <CircleDot size={25} />
                  </span>
                  <strong>Atlético Norte</strong>
                </div>

                <span className="versus">VS</span>

                <div>
                  <span className="team-icon">
                    <CircleDot size={25} />
                  </span>
                  <strong>Real Fortaleza</strong>
                </div>
              </div>

              <p>19:00 • Arena Principal</p>
              <button>Ver ingressos →</button>
            </article>

            <article className="game-card">
              <span className="game-date">07 DE DEZEMBRO</span>

              <div className="teams">
                <div>
                  <span className="team-icon">
                    <Crown size={25} />
                  </span>
                  <strong>Império FC</strong>
                </div>

                <span className="versus">VS</span>

                <div>
                  <span className="team-icon">
                    <CircleDot size={25} />
                  </span>
                  <strong>Vila Serena</strong>
                </div>
              </div>

              <p>16:00 • Estádio Central</p>
              <button>Ver ingressos →</button>
            </article>

            <article className="game-card">
              <span className="game-date">08 DE DEZEMBRO</span>

              <div className="teams">
                <div>
                  <span className="team-icon">
                    <Star size={25} />
                  </span>
                  <strong>Pioneiros FC</strong>
                </div>

                <span className="versus">VS</span>

                <div>
                  <span className="team-icon">
                    <CircleDot size={25} />
                  </span>
                  <strong>Estrela do Sul</strong>
                </div>
              </div>

              <p>19:30 • Arena Principal</p>
              <button>Ver ingressos →</button>
            </article>

          </div>
        </section>

        {/* DIFERENCIAIS */}
        <section className="features" id="sobre">
          <div>
            <ShieldCheck size={30} />
            <h3>Compra segura</h3>
            <p>Seus dados protegidos.</p>
          </div>

          <div>
            <Zap size={30} />
            <h3>Acesso rápido</h3>
            <p>Ingressos em poucos cliques.</p>
          </div>

          <div>
            <Headphones size={30} />
            <h3>Experiência imersiva</h3>
            <p>Conheça o estádio em 3D.</p>
          </div>
        </section>

      </main>

      <footer>
        <p>© 2026 Stadium Experience. Todos os direitos reservados.</p>
      </footer>

    </div>
  )
}

export default App