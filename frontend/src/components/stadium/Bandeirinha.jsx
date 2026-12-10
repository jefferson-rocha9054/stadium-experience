
import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { CanvasTexture, SRGBColorSpace } from 'three'

export default function Bandeirinha({ x, z, rotacao = 0 }) {
  const tecidoRef = useRef()

  const largura = 0.28
  const altura = 0.22

  const textura = useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = 200
    canvas.height = 200

    const ctx = canvas.getContext('2d')

    for (let l = 0; l < 2; l++) {
      for (let c = 0; c < 2; c++) {
        ctx.fillStyle =
          (l + c) % 2 === 0 ? '#e8451e' : '#c3e22a'

        ctx.fillRect(c * 100, l * 100, 100, 100)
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

      const progresso = (px + largura / 2) / largura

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
      <mesh position={[0, alturaHaste / 2, 0]}>
        <cylinderGeometry args={[0.01, 0.01, alturaHaste, 12]} />
        <meshStandardMaterial color="#eeeeee" />
      </mesh>

      <mesh position={[0, alturaHaste + 0.02, 0]}>
        <sphereGeometry args={[0.018, 12, 12]} />
        <meshStandardMaterial color="white" />
      </mesh>

      <mesh
        position={[largura / 2, alturaHaste - altura / 2 + 0.01, 0]}
      >
        <planeGeometry
          ref={tecidoRef}
          args={[largura, altura, 16, 10]}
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
