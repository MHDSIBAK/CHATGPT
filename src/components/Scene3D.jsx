import { Canvas } from "@react-three/fiber";
import { Float, MeshDistortMaterial, OrbitControls } from "@react-three/drei";

function Orb() {
  return (
    <Float
      speed={2}
      rotationIntensity={1.2}
      floatIntensity={1.5}
    >
      <mesh scale={1.65}>
        <icosahedronGeometry args={[1, 32]} />
        <MeshDistortMaterial
          color="#9665ff"
          emissive="#4210a0"
          emissiveIntensity={0.5}
          roughness={0.15}
          metalness={0.75}
          distort={0.38}
          speed={2}
        />
      </mesh>
    </Float>
  );
}

export default function Scene3D() {
  return (
    <div className="scene">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 45 }}
        dpr={[1, 1.5]}
      >
        <ambientLight intensity={1.5} />
        <directionalLight
          position={[3, 4, 5]}
          intensity={3}
        />
        <pointLight
          position={[-3, -2, 2]}
          color="#a855f7"
          intensity={25}
        />

        <Orb />

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate
          autoRotateSpeed={1.5}
        />
      </Canvas>
    </div>
  );
}
