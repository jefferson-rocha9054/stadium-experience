
import { useEffect, useState } from 'react'
import { Canvas, useThree } from '@react-three/fiber'
import {
  OrbitControls,
  PointerLockControls
} from '@react-three/drei'

function Linha({ x = 0, z = 0, largura, comprimento }) {
  return (
    <mesh position={[x, 0.025, z]}>
      <boxGeometry args={[largura, 0.025, comprimento]} />
      <meshBasicMaterial color="#ffffff" />
    </mesh>
  )
}

// Faixas de corte do gramado
function Gramado() {
  const tons = [
    '#247a3c',
    '#2b8543',
    '#247a3c',
    '#2b8543',
    '#247a3c',
    '#2b8543',
    '#247a3c',
    '#2b8543',
    '#247a3c'
  ]

  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
        <planeGeometry args={[12, 18]} />
        <meshStandardMaterial
          color="#247a3c"
          roughness={1}
        />
      </mesh>

      {tons.map((tom, i) => (
        <mesh
          key={i}
          rotation={[-Math.PI / 2, 0, 0]}
          position={[0, 0.012, -8 + i * 2]}
        >
          <planeGeometry args={[12, 2]} />
          <meshStandardMaterial
            color={tom}
            roughness={1}
          />
        </mesh>
      ))}
    </group>
  )
}

function Campo() {
  return (
    <group>
      <Gramado />

      {/* Linhas externas */}
      <Linha x={0} z={-9} largura={12} comprimento={0.06} />
      <Linha x={0} z={9} largura={12} comprimento={0.06} />
      <Linha x={-6} z={0} largura={0.06} comprimento={18} />
      <Linha x={6} z={0} largura={0.06} comprimento={18} />

      {/* Linha central */}
      <Linha x={0} z={0} largura={12} comprimento={0.05} />

      {/* Círculo central */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 0.04, 0]}
      >
        <ringGeometry args={[1.48, 1.52, 96]} />
        <meshBasicMaterial color="white" />
      </mesh>

      {/* Ponto central */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 0.045, 0]}
      >
        <circleGeometry args={[0.08, 32]} />
        <meshBasicMaterial color="white" />
      </mesh>

      {/* Áreas dos dois gols */}
      {[-1, 1].map((lado) => (
        <group key={lado}>
          {/* Grande área */}
          <Linha x={0} z={lado * 6} largura={7.2} comprimento={0.05} />
          <Linha x={-3.6} z={lado * 7.5} largura={0.05} comprimento={3} />
          <Linha x={3.6} z={lado * 7.5} largura={0.05} comprimento={3} />

          {/* Pequena área */}
          <Linha x={0} z={lado * 7.8} largura={3.5} comprimento={0.05} />
          <Linha x={-1.75} z={lado * 8.4} largura={0.05} comprimento={1.2} />
          <Linha x={1.75} z={lado * 8.4} largura={0.05} comprimento={1.2} />

          {/* Ponto de pênalti */}
          <mesh
            rotation={[-Math.PI / 2, 0, 0]}
            position={[0, 0.045, lado * 6.5]}
          >
            <circleGeometry args={[0.07, 24]} />
            <meshBasicMaterial color="white" />
          </mesh>
        </group>
      ))}
    </group>
  )
}

// Posiciona a câmera na altura dos olhos,
// olhando para uma das extremidades do campo.
function PrepararCameraJogador() {
  const { camera } = useThree()

  useEffect(() => {
    camera.position.set(0, 1.7, 0)
    camera.rotation.set(0, Math.PI, 0)
    camera.updateProjectionMatrix()
  }, [camera])

  return null
}

export default function Stadium3D() {
  const [cameraMode, setCameraMode] = useState('jogador')

  const isPlayerView = cameraMode === 'jogador'

  return (
    <div style={{ width: '100%' }}>

      {/* SELETOR DE CÂMERAS */}
      <div style={{
        display: 'flex',
        gap: '12px',
        justifyContent: 'center',
        flexWrap: 'wrap',
        marginBottom: '16px'
      }}>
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
      <div style={{
        width: '100%',
        height: '560px',
        overflow: 'hidden',
        borderRadius: '14px',
        background: '#101813'
      }}>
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
              enableRotate={true}
              enableZoom={true}
              enableDamping={true}
              dampingFactor={0.06}
              minDistance={8}
              maxDistance={28}
              minPolarAngle={0.15}
              maxPolarAngle={Math.PI / 2.05}
            />
          )}
        </Canvas>
      </div>

      <p style={{
        color: '#a5b1aa',
        fontSize: '13px',
        textAlign: 'center',
        marginTop: '12px'
      }}>
        {isPlayerView
          ? 'Clique no campo para ativar a câmera. Mova o mouse para olhar em 360°. Pressione ESC para sair.'
          : 'Arraste o mouse para girar ao redor do campo. Use a rodinha para controlar o zoom.'}
      </p>

    </div>
  )
}
