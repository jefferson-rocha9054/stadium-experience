import { useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import {
  OrbitControls,
  PointerLockControls
} from '@react-three/drei'
import {
  CanvasTexture,
  SRGBColorSpace,
  BufferGeometry,
  Float32BufferAttribute
} from 'three'

// LINHAS DO CAMPO
function Linha({ x = 0, z = 0, largura, comprimento }) {
  return (
    <mesh position={[x, 0.025, z]}>
      <boxGeometry args={[largura, 0.025, comprimento]} />
      <meshBasicMaterial color="white" />
    </mesh>
  )
}

// GRAMADO TEXTURIZADO
function Gramado() {
  const textura = useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = 1024
    canvas.height = 1536

    const ctx = canvas.getContext('2d')

    ctx.fillStyle = '#267a3b'
    ctx.fillRect(0, 0, 1024, 1536)

    const alturaFaixa = 1536 / 9

    for (let i = 0; i < 9; i++) {
      if (i % 2 !== 0) {
        ctx.fillStyle = '#2d8743'
        ctx.fillRect(0, i * alturaFaixa, 1024, alturaFaixa)
      }
    }

    for (let i = 0; i < 12000; i++) {
      const x = Math.random() * 1024
      const y = Math.random() * 1536
      const tamanho = 2 + Math.random() * 7

      ctx.beginPath()
      ctx.moveTo(x, y)
      ctx.lineTo(
        x + (Math.random() - 0.5) * 3,
        y - tamanho
      )

      ctx.strokeStyle =
        Math.random() > 0.5 ? '#4b9b50' : '#175d2d'

      ctx.globalAlpha = 0.35 + Math.random() * 0.35
      ctx.lineWidth = 1 + Math.random()
      ctx.stroke()
    }

    ctx.globalAlpha = 1

    const texture = new CanvasTexture(canvas)
    texture.colorSpace = SRGBColorSpace

    return texture
  }, [])

  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]}>
      <planeGeometry args={[12, 18]} />
      <meshStandardMaterial map={textura} roughness={1} />
    </mesh>
  )
}

// BANDEIRINHA ANIMADA (agora com padrão quadriculado e menor)
function Bandeirinha({ x, z, rotacao = 0 }) {
  const tecidoRef = useRef()

  // Dimensões do pano (menos esticado, mais próximo de um quadrado)
  const LARGURA_PANO = 0.28
  const ALTURA_PANO = 0.22

  const textura = useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = 200
    canvas.height = 200

    const ctx = canvas.getContext('2d')

    // Padrão quadriculado (xadrez) laranja/vermelho e amarelo/verde,
    // igual ao modelo de referência
    const colunas = 2
    const linhas = 2
    const corA = '#e8451e' // laranja-avermelhado
    const corB = '#c3e22a' // amarelo-esverdeado

    const larguraCelula = canvas.width / colunas
    const alturaCelula = canvas.height / linhas

    for (let l = 0; l < linhas; l++) {
      for (let c = 0; c < colunas; c++) {
        const par = (l + c) % 2 === 0
        ctx.fillStyle = par ? corA : corB
        ctx.fillRect(
          c * larguraCelula,
          l * alturaCelula,
          larguraCelula,
          alturaCelula
        )
      }
    }

    const texture = new CanvasTexture(canvas)
    texture.colorSpace = SRGBColorSpace

    return texture
  }, [])

  useFrame((state) => {
    const geometry = tecidoRef.current

    if (!geometry) return

    const positions = geometry.attributes.position
    const tempo = state.clock.elapsedTime

    for (let i = 0; i < positions.count; i++) {
      const px = positions.getX(i)
      const py = positions.getY(i)

      const progresso = (px + LARGURA_PANO / 2) / LARGURA_PANO

      const movimento =
        Math.sin(tempo * 3 + progresso * 5 + py * 3) *
        0.05 *
        progresso

      positions.setZ(i, movimento)
    }

    positions.needsUpdate = true
    geometry.computeVertexNormals()
  })

  const alturaHaste = 0.4

  return (
    <group position={[x, 0, z]} rotation={[0, rotacao, 0]}>
      {/* HASTE */}
      <mesh position={[0, alturaHaste / 2, 0]}>
        <cylinderGeometry args={[0.01, 0.01, alturaHaste, 12]} />
        <meshStandardMaterial
          color="#eeeeee"
          metalness={0.5}
          roughness={0.35}
        />
      </mesh>

      {/* PONTA DA HASTE */}
      <mesh position={[0, alturaHaste + 0.02, 0]}>
        <sphereGeometry args={[0.018, 12, 12]} />
        <meshStandardMaterial color="#ffffff" />
      </mesh>

      {/* TECIDO EM MOVIMENTO */}
      <mesh
        position={[
          LARGURA_PANO / 2,
          alturaHaste - ALTURA_PANO / 2 + 0.01,
          0
        ]}
      >
        <planeGeometry
          ref={tecidoRef}
          args={[LARGURA_PANO, ALTURA_PANO, 16, 10]}
        />
        <meshStandardMaterial
          map={textura}
          side={2}
          roughness={0.8}
        />
      </mesh>
    </group>
  )
}

// REDE EM FORMATO DE LOSANGOS (véu de noiva)
// Genérica: recebe a largura e a altura do painel de rede e desenha
// a malha sempre "deitada" no plano local XY (z = 0). Quem usa este
// componente é responsável por posicionar e rotacionar o painel
// (fundo do gol, lateral esquerda, lateral direita etc).
function RedeMalha({ largura, altura, espacamento = 0.055 }) {
  const geometria = useMemo(() => {
    const pontos = []

    function adicionarLinha(x1, y1, x2, y2) {
      pontos.push(x1, y1, 0, x2, y2, 0)
    }

    // Linhas diagonais descendentes
    for (let inicio = -altura; inicio <= largura; inicio += espacamento) {
      const pontosLinha = []

      for (let t = 0; t <= altura + largura; t += 0.015) {
        const x = inicio + t
        const y = altura - t

        if (x >= 0 && x <= largura && y >= 0 && y <= altura) {
          pontosLinha.push([x, y])
        }
      }

      for (let i = 0; i < pontosLinha.length - 1; i++) {
        adicionarLinha(
          pontosLinha[i][0] - largura / 2,
          pontosLinha[i][1],
          pontosLinha[i + 1][0] - largura / 2,
          pontosLinha[i + 1][1]
        )
      }
    }

    // Linhas diagonais ascendentes
    for (let inicio = -altura; inicio <= largura; inicio += espacamento) {
      const pontosLinha = []

      for (let t = 0; t <= altura + largura; t += 0.015) {
        const x = inicio + t
        const y = t - inicio

        if (x >= 0 && x <= largura && y >= 0 && y <= altura) {
          pontosLinha.push([x, y])
        }
      }

      for (let i = 0; i < pontosLinha.length - 1; i++) {
        adicionarLinha(
          pontosLinha[i][0] - largura / 2,
          pontosLinha[i][1],
          pontosLinha[i + 1][0] - largura / 2,
          pontosLinha[i + 1][1]
        )
      }
    }

    const geometry = new BufferGeometry()

    geometry.setAttribute(
      'position',
      new Float32BufferAttribute(pontos, 3)
    )

    return geometry
  }, [largura, altura, espacamento])

  return (
    <lineSegments geometry={geometria}>
      <lineBasicMaterial color="#ffffff" transparent opacity={0.9} />
    </lineSegments>
  )
}

// TRAVES E REDES
function Gol({ lado }) {
  const largura = 1.3
  const altura = 0.48
  const profundidade = 0.55

  const z = lado * 9.08
  const zFundo = lado * (9.08 + profundidade)

  return (
    <group>
      {/* POSTES */}
      {[-1, 1].map((ladoX) => (
        <mesh
          key={ladoX}
          position={[ladoX * largura / 2, altura / 2, z]}
        >
          <cylinderGeometry args={[0.025, 0.025, altura, 16]} />
          <meshStandardMaterial
            color="#ffffff"
            metalness={0.25}
            roughness={0.3}
          />
        </mesh>
      ))}

      {/* TRAVESSÃO */}
      <mesh
        position={[0, altura, z]}
        rotation={[0, 0, Math.PI / 2]}
      >
        <cylinderGeometry args={[0.025, 0.025, largura + 0.05, 16]} />
        <meshStandardMaterial
          color="#ffffff"
          metalness={0.25}
          roughness={0.3}
        />
      </mesh>

      {/* ESTRUTURA SUPERIOR DA REDE */}
      <mesh
        position={[0, altura, (z + zFundo) / 2]}
        rotation={[Math.PI / 2, 0, 0]}
      >
        <cylinderGeometry args={[0.009, 0.009, profundidade, 8]} />
        <meshBasicMaterial color="white" />
      </mesh>

      {/* ESTRUTURA INFERIOR DA REDE */}
      <mesh
        position={[0, 0.015, (z + zFundo) / 2]}
        rotation={[Math.PI / 2, 0, 0]}
      >
        <cylinderGeometry args={[0.009, 0.009, profundidade, 8]} />
        <meshBasicMaterial color="white" />
      </mesh>

      {/* LATERAIS DA REDE */}
      {[-1, 1].map((ladoX) => (
        <mesh
          key={ladoX}
          position={[
            ladoX * largura / 2,
            altura / 2,
            (z + zFundo) / 2
          ]}
          rotation={[Math.PI / 2, 0, 0]}
        >
          <cylinderGeometry args={[0.009, 0.009, profundidade, 8]} />
          <meshBasicMaterial color="white" />
        </mesh>
      ))}

      {/* MALHA VÉU DE NOIVA — FUNDO (largura x altura) */}
      <group position={[0, 0, zFundo]}>
        <RedeMalha largura={largura} altura={altura} />
      </group>

      {/* MALHA VÉU DE NOIVA — LATERAL ESQUERDA (profundidade x altura) */}
      <group
        position={[-largura / 2, 0, (z + zFundo) / 2]}
        rotation={[0, Math.PI / 2, 0]}
      >
        <RedeMalha largura={profundidade} altura={altura} />
      </group>

      {/* MALHA VÉU DE NOIVA — LATERAL DIREITA (profundidade x altura) */}
      <group
        position={[largura / 2, 0, (z + zFundo) / 2]}
        rotation={[0, Math.PI / 2, 0]}
      >
        <RedeMalha largura={profundidade} altura={altura} />
      </group>

      {/* MALHA VÉU DE NOIVA — TOPO (deitada, do travessão até a barra de trás) */}
      <group
        position={[0, altura, z]}
        rotation={[lado * Math.PI / 2, 0, 0]}
      >
        <RedeMalha largura={largura} altura={profundidade} />
      </group>
    </group>
  )
}

// CAMPO COMPLETO
function Campo() {
  return (
    <group>
      <Gramado />

      {/* MARCAÇÕES EXTERNAS */}
      <Linha x={0} z={-9} largura={12} comprimento={0.06} />
      <Linha x={0} z={9} largura={12} comprimento={0.06} />
      <Linha x={-6} z={0} largura={0.06} comprimento={18} />
      <Linha x={6} z={0} largura={0.06} comprimento={18} />

      {/* LINHA CENTRAL */}
      <Linha x={0} z={0} largura={12} comprimento={0.05} />

      {/* CÍRCULO CENTRAL */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 0.04, 0]}
      >
        <ringGeometry args={[1.48, 1.52, 96]} />
        <meshBasicMaterial color="white" />
      </mesh>

      {/* PONTO CENTRAL */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 0.045, 0]}
      >
        <circleGeometry args={[0.08, 32]} />
        <meshBasicMaterial color="white" />
      </mesh>

      {/* ÁREAS */}
      {[-1, 1].map((lado) => (
        <group key={lado}>
          <Linha x={0} z={lado * 6} largura={7.2} comprimento={0.05} />
          <Linha x={-3.6} z={lado * 7.5} largura={0.05} comprimento={3} />
          <Linha x={3.6} z={lado * 7.5} largura={0.05} comprimento={3} />

          <Linha x={0} z={lado * 7.8} largura={3.5} comprimento={0.05} />
          <Linha x={-1.75} z={lado * 8.4} largura={0.05} comprimento={1.2} />
          <Linha x={1.75} z={lado * 8.4} largura={0.05} comprimento={1.2} />

          <mesh
            rotation={[-Math.PI / 2, 0, 0]}
            position={[0, 0.045, lado * 6.5]}
          >
            <circleGeometry args={[0.07, 24]} />
            <meshBasicMaterial color="white" />
          </mesh>
        </group>
      ))}

      {/* BANDEIRINHAS DOS QUATRO CANTOS */}
      {[-1, 1].map((ladoX) =>
        [-1, 1].map((ladoZ) => (
          <Bandeirinha
            key={`${ladoX}-${ladoZ}`}
            x={ladoX * 5.95}
            z={ladoZ * 8.95}
            rotacao={-ladoZ * Math.PI / 2}
          />
        ))
      )}

      {/* DOIS GOLS */}
      <Gol lado={-1} />
      <Gol lado={1} />
    </group>
  )
}

// CÂMERA DO JOGADOR
function PrepararCameraJogador() {
  const { camera } = useThree()

  useEffect(() => {
    camera.position.set(0, 1.7, 0)
    camera.rotation.set(0, Math.PI, 0)
    camera.updateProjectionMatrix()
  }, [camera])

  return null
}

// COMPONENTE PRINCIPAL
export default function Stadium3D() {
  const [cameraMode, setCameraMode] = useState('jogador')

  const isPlayerView = cameraMode === 'jogador'

  return (
    <div style={{ width: '100%' }}>

      {/* SELETOR DE CÂMERAS */}
      <div
        style={{
          display: 'flex',
          gap: '12px',
          justifyContent: 'center',
          flexWrap: 'wrap',
          marginBottom: '16px'
        }}
      >
        <button
          onClick={() => setCameraMode('jogador')}
          style={{
            padding: '12px 20px',
            borderRadius: '8px',
            border: isPlayerView
              ? '1px solid #39f58a'
              : '1px solid #46534b',
            background: isPlayerView ? '#193323' : '#202923',
            color: 'white',
            cursor: 'pointer',
            fontWeight: 'bold'
          }}
        >
          Visão do jogador
        </button>

        <button
          onClick={() => setCameraMode('panoramica')}
          style={{
            padding: '12px 20px',
            borderRadius: '8px',
            border: !isPlayerView
              ? '1px solid #39f58a'
              : '1px solid #46534b',
            background: !isPlayerView ? '#193323' : '#202923',
            color: 'white',
            cursor: 'pointer',
            fontWeight: 'bold'
          }}
        >
          Visão panorâmica
        </button>
      </div>

      {/* CENA 3D */}
      <div
        style={{
          width: '100%',
          height: '560px',
          overflow: 'hidden',
          borderRadius: '14px',
          background: '#101813'
        }}
      >
        <Canvas
          key={cameraMode}
          camera={{
            position: isPlayerView
              ? [0, 1.7, 0]
              : [14, 12, 18],
            fov: isPlayerView ? 75 : 45
          }}
        >
          <color attach="background" args={['#101813']} />

          <ambientLight intensity={1.2} />

          <directionalLight
            position={[5, 10, 5]}
            intensity={2}
          />

          <Campo />

          {isPlayerView ? (
            <>
              <PrepararCameraJogador />
              <PointerLockControls />
            </>
          ) : (
            <OrbitControls
              target={[0, 0, 0]}
              enablePan={false}
              enableRotate
              enableZoom
              enableDamping
              dampingFactor={0.06}
              minDistance={8}
              maxDistance={28}
              minPolarAngle={0.15}
              maxPolarAngle={Math.PI / 2.05}
            />
          )}
        </Canvas>
      </div>

      <p
        style={{
          color: '#a5b1aa',
          fontSize: '13px',
          textAlign: 'center',
          marginTop: '12px'
        }}
      >
        {isPlayerView
          ? 'Clique no campo para ativar a câmera. Mova o mouse para olhar em 360°. Pressione ESC para sair.'
          : 'Arraste o mouse para girar ao redor do campo. Use a rodinha para controlar o zoom.'}
      </p>
    </div>
  )
}