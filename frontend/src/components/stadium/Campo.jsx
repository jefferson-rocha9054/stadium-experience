
import Linha from './Linha'
import Gramado from './Gramado'
import Piso from './Piso'
import Bandeirinha from "./Bandeirinha";
import Gol from './Gol'
import Arquibancadas from './Arquibancadas'

export default function Campo() {
  return (
    <group>
      <Piso />
      <Gramado />
      <Arquibancadas />

      {/* LIMITES DO CAMPO */}
      <Linha x={0} z={-9} largura={12} comprimento={0.06} />
      <Linha x={0} z={9} largura={12} comprimento={0.06} />
      <Linha x={-6} z={0} largura={0.06} comprimento={18} />
      <Linha x={6} z={0} largura={0.06} comprimento={18} />

      {/* LINHA CENTRAL */}
      <Linha x={0} z={0} largura={12} comprimento={0.05} />

      {/* CÍRCULO CENTRAL */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 0.04, 0]}
      >
        <ringGeometry args={[1.48, 1.52, 96]} />
        <meshBasicMaterial color="white" />
      </mesh>

      {/* PONTO CENTRAL */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 0.045, 0]}
      >
        <circleGeometry args={[0.08, 32]} />
        <meshBasicMaterial color="white" />
      </mesh>

      {/* ÁREAS */}
      {[-1, 1].map((lado) => (
        <group key={lado}>
          <Linha
            x={0}
            z={lado * 6}
            largura={7.2}
            comprimento={0.05}
          />

          <Linha
            x={-3.6}
            z={lado * 7.5}
            largura={0.05}
            comprimento={3}
          />

          <Linha
            x={3.6}
            z={lado * 7.5}
            largura={0.05}
            comprimento={3}
          />

          <Linha
            x={0}
            z={lado * 7.8}
            largura={3.5}
            comprimento={0.05}
          />

          <Linha
            x={-1.75}
            z={lado * 8.4}
            largura={0.05}
            comprimento={1.2}
          />

          <Linha
            x={1.75}
            z={lado * 8.4}
            largura={0.05}
            comprimento={1.2}
          />

          <mesh
            rotation={[-Math.PI / 2, 0, 0]}
            position={[0, 0.045, lado * 6.5]}
          >
            <circleGeometry args={[0.07, 24]} />
            <meshBasicMaterial color="white" />
          </mesh>
        </group>
      ))}

      {/* BANDEIRINHAS */}
      {[-1, 1].map((ladoX) =>
        [-1, 1].map((ladoZ) => (
          <Bandeirinha
            key={`${ladoX}-${ladoZ}`}
            x={ladoX * 5.95}
            z={ladoZ * 8.95}
            rotacao={-ladoZ * Math.PI / 2}
          />
        ))
      )}

      {/* GOLS */}
      <Gol lado={-1} />
      <Gol lado={1} />
    </group>
  )
}
