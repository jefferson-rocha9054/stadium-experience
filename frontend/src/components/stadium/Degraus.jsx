
export default function Degraus({
  raioX,
  raioZ,
  alturaBase,
  fileiras,
  largura = 0.22
}) {
  return (
    <group>
      {Array.from({ length: fileiras }, (_, i) => {
        const raioInterno = raioX + i * 0.22
        const raioExterno = raioInterno + largura

        return (
          <mesh
            key={i}
            position={[0, alturaBase + i * 0.17 - 0.07, 0]}
            rotation={[-Math.PI / 2, 0, 0]}
            scale={[1, raioZ / raioX, 1]}
          >
            <ringGeometry
              args={[raioInterno, raioExterno, 192]}
            />
            <meshStandardMaterial
              color={i % 2 === 0 ? '#68736e' : '#59645f'}
              roughness={0.95}
              side={2}
            />
          </mesh>
        )
      })}
    </group>
  )
}
