
export default function Linha({ x = 0, z = 0, largura, comprimento }) {
  return (
    <mesh position={[x, 0.025, z]}>
      <boxGeometry args={[largura, 0.025, comprimento]} />
      <meshBasicMaterial color="white" />
    </mesh>
  )
}
