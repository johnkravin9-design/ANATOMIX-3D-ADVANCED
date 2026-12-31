import { Canvas } from "@react-three/fiber";
import {
  OrbitControls,
  PerspectiveCamera,
  ContactShadows
} from "@react-three/drei";

function AnatomicalMannequin() {
  return (
    <group position={[0, -0.9, 0]}>

      {/* Head */}
      <mesh position={[0, 2.65, 0]}>
        <sphereGeometry args={[0.32, 32, 32]} />
        <meshStandardMaterial color="#d8b49a" />
      </mesh>

      {/* Neck */}
      <mesh position={[0, 2.2, 0]}>
        <cylinderGeometry args={[0.12, 0.14, 0.35, 24]} />
        <meshStandardMaterial color="#d8b49a" />
      </mesh>

      {/* Chest */}
      <mesh position={[0, 1.55, 0]}>
        <capsuleGeometry args={[0.48, 0.65, 8, 24]} />
        <meshStandardMaterial color="#b9c7d8" />
      </mesh>

      {/* Pelvis */}
      <mesh position={[0, 0.65, 0]}>
        <boxGeometry args={[0.85, 0.45, 0.38]} />
        <meshStandardMaterial color="#d8b49a" />
      </mesh>

      {/* Left and right arms */}
      {[-1, 1].map(side => (
        <group key={side} position={[side * 0.62, 1.65, 0]}>

          <mesh rotation={[0, 0, side * -0.12]}>
            <capsuleGeometry args={[0.13, 0.7, 8, 16]} />
            <meshStandardMaterial color="#d8b49a" />
          </mesh>

          <mesh position={[side * 0.12, -0.65, 0]}>
            <capsuleGeometry args={[0.11, 0.65, 8, 16]} />
            <meshStandardMaterial color="#d8b49a" />
          </mesh>

          <mesh position={[side * 0.13, -1.15, 0]}>
            <sphereGeometry args={[0.12, 16, 16]} />
            <meshStandardMaterial color="#d8b49a" />
          </mesh>
        </group>
      ))}

      {/* Left and right legs */}
      {[-1, 1].map(side => (
        <group key={side} position={[side * 0.24, 0.35, 0]}>

          <mesh position={[0, -0.65, 0]}>
            <capsuleGeometry args={[0.17, 0.8, 8, 16]} />
            <meshStandardMaterial color="#d8b49a" />
          </mesh>

          <mesh position={[0, -1.45, 0]}>
            <capsuleGeometry args={[0.13, 0.75, 8, 16]} />
            <meshStandardMaterial color="#d8b49a" />
          </mesh>

          <mesh position={[0, -1.95, 0.12]}>
            <boxGeometry args={[0.25, 0.15, 0.45]} />
            <meshStandardMaterial color="#d8b49a" />
          </mesh>
        </group>
      ))}

    </group>
  );
}

function Scene() {
  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 1.2, 7]} />

      <ambientLight intensity={1.5} />

      <directionalLight
        position={[5, 8, 5]}
        intensity={2}
      />

      <directionalLight
        position={[-5, 3, -4]}
        intensity={1}
      />

      <AnatomicalMannequin />

      <ContactShadows
        position={[0, -1, 0]}
        opacity={0.35}
        scale={8}
        blur={2}
      />

      <OrbitControls
        enablePan
        enableZoom
        enableRotate
        minDistance={3}
        maxDistance={12}
      />
    </>
  );
}

export default function AnatomyViewer() {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        minHeight: "450px",
        background: "#101827",
        borderRadius: "12px",
        overflow: "hidden"
      }}
    >
      <Canvas>
        <Scene />
      </Canvas>
    </div>
  );
}
