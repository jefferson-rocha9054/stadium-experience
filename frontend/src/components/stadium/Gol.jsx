
import RedeMalha from './RedeMalha'

export default function Gol({ lado }) {
  const largura = 1.3
  const altura = 0.48
  const profundidade = 0.55

  const z = lado * 9.08
  const zFundo = lado * (9.08 + profundidade)

  return (
    <group>
      {[-1, 1].map((ladoX) => (
        <mesh
          key={ladoX}
          position={[ladoX * largura / 2, altura / 2, z]}
        >
          <cylinderGeometry args={[0.025, 0.025, altura, 16]} />
          <meshStandardMaterial color="white" />
        </mesh>
      ))}

      <mesh
        position={[0, altura, z]}
        rotation={[0, 0, Math.PI / 2]}
      >
        <cylinderGeometry args={[0.025, 0.025, largura + 0.05, 16]} />
        <meshStandardMaterial color="white" />
      </mesh>

      <mesh
        position={[0, altura, (z + zFundo) / 2]}
        rotation={[Math.PI / 2, 0, 0]}
      >
        <cylinderGeometry args={[0.009, 0.009, profundidade, 8]} />
        <meshBasicMaterial color="white" />
      </mesh>

      <mesh
        position={[0, 0.015, (z + zFundo) / 2]}
        rotation={[Math.PI / 2, 0, 0]}
      >
        <cylinderGeometry args={[0.009, 0.009, profundidade, 8]} />
        <meshBasicMaterial color="white" />
      </mesh>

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

      <group position={[0, 0, zFundo]}>
        <RedeMalha largura={largura} altura={altura} />
      </group>

      <group
        position={[-largura / 2, 0, (z + zFundo) / 2]}
        rotation={[0, Math.PI / 2, 0]}
      >
        <RedeMalha largura={profundidade} altura={altura} />
      </group>

      <group
        position={[largura / 2, 0, (z + zFundo) / 2]}
        rotation={[0, Math.PI / 2, 0]}
      >
        <RedeMalha largura={profundidade} altura={altura} />
      </group>

      <group
        position={[0, altura, z]}
        rotation={[lado * Math.PI / 2, 0, 0]}
      >
        <RedeMalha largura={largura} altura={profundidade} />
      </group>
    </group>
  )
}
