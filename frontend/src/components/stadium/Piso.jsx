
import { useMemo } from 'react'
import { CanvasTexture, SRGBColorSpace } from 'three'

export default function Piso() {
  const raioMundo = 70

  const textura = useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = 1024
    canvas.height = 1024

    const ctx = canvas.getContext('2d')
    const centro = 512
    const pxPorUnidade = centro / raioMundo
    const raioPraca = 34
    const raioPracaPx = raioPraca * pxPorUnidade

    ctx.fillStyle = '#292d30'
    ctx.fillRect(0, 0, 1024, 1024)

    for (let i = 0; i < 3000; i++) {
      ctx.fillStyle =
        Math.random() > 0.5
          ? 'rgba(10,10,12,0.2)'
          : 'rgba(90,90,90,0.12)'

      ctx.beginPath()
      ctx.arc(
        Math.random() * 1024,
        Math.random() * 1024,
        1 + Math.random() * 2,
        0,
        Math.PI * 2
      )
      ctx.fill()
    }

    ctx.strokeStyle = 'rgba(235,235,235,0.65)'
    ctx.lineWidth = 3

    for (let x = 0; x <= 1024; x += 46) {
      ctx.beginPath()
      ctx.moveTo(x, 0)
      ctx.lineTo(x, 1024)
      ctx.stroke()
    }

    ctx.strokeStyle = 'rgba(235,235,235,0.3)'
    ctx.lineWidth = 2

    for (let y = 0; y <= 1024; y += 170) {
      ctx.beginPath()
      ctx.moveTo(0, y)
      ctx.lineTo(1024, y)
      ctx.stroke()
    }

    ctx.save()
    ctx.beginPath()
    ctx.arc(centro, centro, raioPracaPx, 0, Math.PI * 2)
    ctx.clip()

    ctx.fillStyle = '#c9c5bb'
    ctx.fillRect(0, 0, 1024, 1024)

    for (let i = 0; i < 1800; i++) {
      ctx.fillStyle =
        Math.random() > 0.5
          ? 'rgba(130,125,115,0.12)'
          : 'rgba(240,235,225,0.16)'

      ctx.beginPath()
      ctx.arc(
        Math.random() * 1024,
        Math.random() * 1024,
        1 + Math.random() * 2,
        0,
        Math.PI * 2
      )
      ctx.fill()
    }

    ctx.strokeStyle = 'rgba(130,124,110,0.5)'
    ctx.lineWidth = 2

    for (let x = 0; x <= 1024; x += 54) {
      ctx.beginPath()
      ctx.moveTo(x, 0)
      ctx.lineTo(x, 1024)
      ctx.stroke()
    }

    for (let y = 0; y <= 1024; y += 54) {
      ctx.beginPath()
      ctx.moveTo(0, y)
      ctx.lineTo(1024, y)
      ctx.stroke()
    }

    ctx.restore()

    ctx.strokeStyle = '#898477'
    ctx.lineWidth = 6
    ctx.beginPath()
    ctx.arc(centro, centro, raioPracaPx, 0, Math.PI * 2)
    ctx.stroke()

    const texture = new CanvasTexture(canvas)
    texture.colorSpace = SRGBColorSpace

    return texture
  }, [])

  return (
    <mesh
      position={[0, -0.03, 0]}
      rotation={[-Math.PI / 2, 0, 0]}
      receiveShadow
    >
      <circleGeometry args={[raioMundo, 128]} />
      <meshStandardMaterial map={textura} roughness={1} />
    </mesh>
  )
}
