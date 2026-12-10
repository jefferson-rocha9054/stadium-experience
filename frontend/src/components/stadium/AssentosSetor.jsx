
import { useEffect, useMemo, useRef } from 'react'
import { Object3D, Color } from 'three'

export default function AssentosSetor({
  raioX,
  raioZ,
  alturaBase,
  fileiras,
  quantidade = 192
}) {
  const assentosRef = useRef()

  const matrizes = useMemo(() => {
    const dummy = new Object3D()
    const resultado = []
    const cores = []

    const corA = new Color('#aebbb7')
    const corB = new Color('#536d68')
    const corC = new Color('#d4d9d5')

    for (let fileira = 0; fileira < fileiras; fileira++) {
      for (let setor = 0; setor < quantidade; setor++) {
        const posicaoNoSetor = setor % 24

        if (posicaoNoSetor === 0 || posicaoNoSetor === 1) {
          continue
        }

        const angulo = (setor / quantidade) * Math.PI * 2

        const rx = raioX + fileira * 0.22
        const rz = raioZ + fileira * 0.22

        const x = Math.cos(angulo) * rx
        const z = Math.sin(angulo) * rz

        dummy.position.set(
          x,
          alturaBase + fileira * 0.17,
          z
        )

        dummy.rotation.set(0, -angulo - Math.PI / 2, 0)

        const escala = 1 - (fileira % 2) * 0.04
        dummy.scale.set(escala, 1, 1)

        dummy.updateMatrix()
        resultado.push(dummy.matrix.clone())

        const variacao = (setor + fileira * 3) % 12

        if (variacao < 7) {
          cores.push(corA.clone())
        } else if (variacao < 10) {
          cores.push(corB.clone())
        } else {
          cores.push(corC.clone())
        }
      }
    }

    return { matrizes: resultado, cores }
  }, [raioX, raioZ, alturaBase, fileiras, quantidade])

  useEffect(() => {
    const mesh = assentosRef.current
    if (!mesh) return

    matrizes.matrizes.forEach((matriz, indice) => {
      mesh.setMatrixAt(indice, matriz)
      mesh.setColorAt(indice, matrizes.cores[indice])
    })

    mesh.instanceMatrix.needsUpdate = true

    if (mesh.instanceColor) {
      mesh.instanceColor.needsUpdate = true
    }
  }, [matrizes])

  return (
    <instancedMesh
      ref={assentosRef}
      args={[undefined, undefined, matrizes.matrizes.length]}
      castShadow
      receiveShadow
    >
      <boxGeometry args={[0.32, 0.14, 0.27]} />
      <meshStandardMaterial
        color="white"
        roughness={0.8}
        metalness={0.02}
      />
    </instancedMesh>
  )
}
