
import { useMemo } from 'react'
import { CanvasTexture, SRGBColorSpace } from 'three'

export default function Gramado() {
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
      ctx.lineTo(x + (Math.random() - 0.5) * 3, y - tamanho)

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
