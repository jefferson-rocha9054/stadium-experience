
import { useMemo } from 'react'
import { BufferGeometry, Float32BufferAttribute } from 'three'

export default function RedeMalha({
  largura,
  altura,
  espacamento = 0.055
}) {
  const geometria = useMemo(() => {
    const pontos = []

    function adicionarLinha(x1, y1, x2, y2) {
      pontos.push(x1, y1, 0, x2, y2, 0)
    }

    for (let inicio = -altura; inicio <= largura; inicio += espacamento) {
      const linha = []

      for (let t = 0; t <= altura + largura; t += 0.015) {
        const x = inicio + t
        const y = altura - t

        if (x >= 0 && x <= largura && y >= 0 && y <= altura) {
          linha.push([x, y])
        }
      }

      for (let i = 0; i < linha.length - 1; i++) {
        adicionarLinha(
          linha[i][0] - largura / 2,
          linha[i][1],
          linha[i + 1][0] - largura / 2,
          linha[i + 1][1]
        )
      }
    }

    for (let inicio = -altura; inicio <= largura; inicio += espacamento) {
      const linha = []

      for (let t = 0; t <= altura + largura; t += 0.015) {
        const x = inicio + t
        const y = t - inicio

        if (x >= 0 && x <= largura && y >= 0 && y <= altura) {
          linha.push([x, y])
        }
      }

      for (let i = 0; i < linha.length - 1; i++) {
        adicionarLinha(
          linha[i][0] - largura / 2,
          linha[i][1],
          linha[i + 1][0] - largura / 2,
          linha[i + 1][1]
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
      <lineBasicMaterial color="white" transparent opacity={0.9} />
    </lineSegments>
  )
}
