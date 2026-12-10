
import { useMemo } from 'react'
import {
  CanvasTexture,
  SRGBColorSpace,
  RepeatWrapping
} from 'three'

export default function useTexturaFachada() {
  return useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = 1024
    canvas.height = 256

    const ctx = canvas.getContext('2d')

    ctx.fillStyle = '#39434a'
    ctx.fillRect(0, 0, 1024, 256)

    for (let i = 0; i < 1000; i++) {
      ctx.fillStyle =
        Math.random() > 0.5
          ? 'rgba(180,195,200,0.08)'
          : 'rgba(5,10,15,0.12)'

      ctx.fillRect(
        Math.random() * 1024,
        Math.random() * 256,
        2 + Math.random() * 4,
        2 + Math.random() * 4
      )
    }

    ctx.strokeStyle = 'rgba(15,22,27,0.65)'
    ctx.lineWidth = 3

    for (let x = 0; x <= 1024; x += 32) {
      ctx.beginPath()
      ctx.moveTo(x, 0)
      ctx.lineTo(x, 256)
      ctx.stroke()
    }

    ctx.strokeStyle = 'rgba(190,200,200,0.18)'
    ctx.lineWidth = 2

    for (let y = 0; y <= 256; y += 32) {
      ctx.beginPath()
      ctx.moveTo(0, y)
      ctx.lineTo(1024, y)
      ctx.stroke()
    }

    ctx.strokeStyle = 'rgba(190,205,210,0.22)'
    ctx.lineWidth = 1

    for (let x = -256; x <= 1280; x += 28) {
      ctx.beginPath()
      ctx.moveTo(x, 0)
      ctx.lineTo(x + 256, 256)
      ctx.stroke()

      ctx.beginPath()
      ctx.moveTo(x, 256)
      ctx.lineTo(x + 256, 0)
      ctx.stroke()
    }

    const texture = new CanvasTexture(canvas)
    texture.colorSpace = SRGBColorSpace
    texture.wrapS = RepeatWrapping
    texture.wrapT = RepeatWrapping
    texture.repeat.set(10, 1)

    return texture
  }, [])
}
