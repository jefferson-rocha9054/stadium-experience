
import { Object3D } from 'three'
import useTexturaFachada from './useTexturaFachada'
import Degraus from './Degraus'
import AssentosSetor from './AssentosSetor'

export default function Arquibancadas() {
  const texturaFachada = useTexturaFachada()

  return (
    <group>
      {/* BASE INFERIOR DAS ARQUIBANCADAS */}
      <mesh
        position={[0, 0.28, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
        scale={[1, 1.25, 1]}
      >
        <ringGeometry args={[9.9, 14.7, 192]} />
        <meshStandardMaterial
          color="#515c58"
          roughness={0.95}
          side={2}
        />
      </mesh>

      {/* PRIMEIRO NÍVEL */}
      <Degraus
        raioX={9.9}
        raioZ={12.375}
        alturaBase={0.55}
        fileiras={13}
      />

      <AssentosSetor
        raioX={10.02}
        raioZ={12.525}
        alturaBase={0.66}
        fileiras={13}
        quantidade={192}
      />

      {/* PASSARELA ENTRE OS NÍVEIS */}
      <mesh
        position={[0, 2.85, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
        scale={[1, 1.25, 1]}
      >
        <ringGeometry args={[12.9, 15.1, 192]} />
        <meshStandardMaterial
          color="#89938e"
          roughness={0.9}
          side={2}
        />
      </mesh>

      {/* GUARDA-CORPO DA PASSARELA */}
      <mesh position={[0, 3.05, 0]} scale={[1, 1, 1.25]}>
        <cylinderGeometry
          args={[13.05, 13.05, 0.28, 192, 1, true]}
        />
        <meshStandardMaterial
          color="#4c5b5c"
          metalness={0.45}
          roughness={0.5}
          side={2}
        />
      </mesh>

      {/* SEGUNDO NÍVEL */}
      <Degraus
        raioX={12.6}
        raioZ={15.75}
        alturaBase={3.25}
        fileiras={12}
      />

      <AssentosSetor
        raioX={12.72}
        raioZ={15.9}
        alturaBase={3.36}
        fileiras={12}
        quantidade={192}
      />

      {/* FACHADA EXTERNA */}
      <mesh
        position={[0, 3.1, 0]}
        scale={[1, 1, 1.25]}
      >
        <cylinderGeometry
          args={[16.2, 16.2, 6.2, 192, 1, true]}
        />
        <meshStandardMaterial
          map={texturaFachada}
          metalness={0.25}
          roughness={0.58}
          side={2}
        />
      </mesh>

      {/* FAIXA EXTERNA SUPERIOR */}
      <mesh
        position={[0, 6.25, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
        scale={[1, 1.25, 1]}
      >
        <ringGeometry args={[17.0, 17.55, 192]} />
        <meshStandardMaterial
          color="#aeb6b2"
          metalness={0.35}
          roughness={0.5}
          side={2}
        />
      </mesh>

      {/* COBERTURA PRINCIPAL */}
      <mesh
        position={[0, 6.55, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
        scale={[1, 1.25, 1]}
      >
        <ringGeometry args={[16.0, 18.7, 192]} />
        <meshStandardMaterial
          color="#c8ceca"
          metalness={0.3}
          roughness={0.48}
          side={2}
        />
      </mesh>

      {/* FACE INFERIOR DA COBERTURA */}
      <mesh
        position={[0, 6.4, 0]}
        rotation={[Math.PI / 2, 0, 0]}
        scale={[1, 1.25, 1]}
      >
        <ringGeometry args={[16.0, 18.7, 192]} />
        <meshStandardMaterial
          color="#727e7d"
          metalness={0.25}
          roughness={0.7}
          side={2}
        />
      </mesh>

      {/* BORDA EXTERNA DA COBERTURA */}
      <mesh position={[0, 6.48, 0]} scale={[1, 1, 1.25]}>
        <cylinderGeometry
          args={[18.7, 18.7, 0.3, 192, 1, true]}
        />
        <meshStandardMaterial
          color="#aeb7b4"
          metalness={0.35}
          roughness={0.45}
          side={2}
        />
      </mesh>

      {/* BORDA INTERNA DA COBERTURA */}
      <mesh position={[0, 6.48, 0]} scale={[1, 1, 1.25]}>
        <cylinderGeometry
          args={[16.0, 16.0, 0.3, 192, 1, true]}
        />
        <meshStandardMaterial
          color="#56666b"
          metalness={0.3}
          roughness={0.5}
          side={2}
        />
      </mesh>

      {/* VIGAS RADIAIS DO TETO */}
      {Array.from({ length: 48 }, (_, indice) => {
        const angulo = (indice / 48) * Math.PI * 2
        const raio = 17.3

        const x = Math.cos(angulo) * raio
        const z = Math.sin(angulo) * raio * 1.25

        return (
          <mesh
            key={indice}
            position={[x, 6.58, z]}
            rotation={[0, -angulo, 0]}
          >
            <boxGeometry args={[0.055, 0.045, 2.2]} />
            <meshStandardMaterial
              color="#8c9997"
              metalness={0.45}
              roughness={0.5}
            />
          </mesh>
        )
      })}

      {/* PILARES EXTERNOS DE SUSTENTAÇÃO */}
      {Array.from({ length: 24 }, (_, indice) => {
        const angulo = (indice / 24) * Math.PI * 2
        const raio = 18.5

        const x = Math.cos(angulo) * raio
        const z = Math.sin(angulo) * raio * 1.25

        return (
          <group
            key={indice}
            position={[x, 0, z]}
            rotation={[0, -angulo, 0]}
          >
            <mesh position={[0, 3.25, 0]}>
              <boxGeometry args={[0.2, 6.5, 0.2]} />
              <meshStandardMaterial
                color="#aeb8b5"
                metalness={0.4}
                roughness={0.5}
              />
            </mesh>
          </group>
        )
      })}

      {/* CABOS METÁLICOS DA COBERTURA */}
      {Array.from({ length: 32 }, (_, indice) => {
        const angulo = (indice / 32) * Math.PI * 2

        const raioBase = 18.5
        const raioTopo = 16.5

        const x1 = Math.cos(angulo) * raioBase
        const z1 = Math.sin(angulo) * raioBase * 1.25

        const x2 = Math.cos(angulo) * raioTopo
        const z2 = Math.sin(angulo) * raioTopo * 1.25

        const inicio = [x1, 6.4, z1]
        const fim = [x2, 8.0, z2]

        const meio = [
          (inicio[0] + fim[0]) / 2,
          (inicio[1] + fim[1]) / 2,
          (inicio[2] + fim[2]) / 2
        ]

        const direcao = new Object3D()
        direcao.position.set(...meio)
        direcao.lookAt(...fim)

        const distancia = Math.sqrt(
          (fim[0] - inicio[0]) ** 2 +
          (fim[1] - inicio[1]) ** 2 +
          (fim[2] - inicio[2]) ** 2
        )

        return (
          <mesh
            key={indice}
            position={meio}
            quaternion={direcao.quaternion}
          >
            <cylinderGeometry args={[0.025, 0.025, distancia, 6]} />
            <meshStandardMaterial
              color="#9ba6a3"
              metalness={0.6}
              roughness={0.35}
            />
          </mesh>
        )
      })}
    </group>
  )
}
