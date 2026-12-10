
import { useEffect, useState } from 'react'
import { Canvas, useThree } from '@react-three/fiber'
import { OrbitControls, PointerLockControls } from '@react-three/drei'
import Campo from './stadium/Campo'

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
  const [cameraMode, setCameraMode] = useState('panoramica')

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
              : [25, 19, 29],
            fov: isPlayerView ? 75 : 45
          }}
        >
          <color attach="background" args={['#101813']} />

          <ambientLight intensity={1.2} />

          <directionalLight
            position={[8, 15, 8]}
            intensity={2.1}
          />

          <directionalLight
            position={[-8, 8, -8]}
            intensity={0.7}
          />

          <Campo />

          {isPlayerView ? (
            <>
              <PrepararCameraJogador />
              <PointerLockControls />
            </>
          ) : (
            <OrbitControls
              target={[0, 3.5, 0]}
              enablePan={false}
              enableRotate
              enableZoom
              enableDamping
              dampingFactor={0.06}
              minDistance={22}
              maxDistance={60}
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
