import { useMemo } from "react";
import { Canvas } from "@react-three/fiber";
import {
  OrbitControls,
  PerspectiveCamera,
  ContactShadows,
  Environment
} from "@react-three/drei";
import { Vector3, Quaternion } from "three";

const BONE_COLOR = "#e8dfc8";
const JOINT_COLOR = "#c9b99b";

function BoneSegment({ start, end, radius = 0.055 }) {
  const { position, quaternion, length } = useMemo(() => {
    const a = new Vector3(...start);
    const b = new Vector3(...end);
    const direction = new Vector3().subVectors(b, a);

    return {
      position: a.clone().add(b).multiplyScalar(0.5),
      quaternion: new Quaternion().setFromUnitVectors(
        new Vector3(0, 1, 0),
        direction.clone().normalize()
      ),
      length: direction.length()
    };
  }, [start, end]);

  return (
    <mesh position={position} quaternion={quaternion}>
      <cylinderGeometry args={[radius, radius * 1.15, length, 12]} />
      <meshStandardMaterial
        color={BONE_COLOR}
        roughness={0.8}
      />
    </mesh>
  );
}

function Joint({ position, radius = 0.09 }) {
  return (
    <mesh position={position}>
      <sphereGeometry args={[radius, 16, 16]} />
      <meshStandardMaterial
        color={JOINT_COLOR}
        roughness={0.75}
      />
    </mesh>
  );
}

function Skull() {
  return (
    <group position={[0, 2.55, 0]}>
      <mesh scale={[0.32, 0.39, 0.29]}>
        <sphereGeometry args={[1, 32, 32]} />
        <meshStandardMaterial color={BONE_COLOR} roughness={0.8} />
      </mesh>

      <mesh position={[0, -0.29, 0.13]} scale={[0.19, 0.15, 0.19]}>
        <sphereGeometry args={[1, 24, 24]} />
        <meshStandardMaterial color={BONE_COLOR} />
      </mesh>

      {/* Eye socket indications */}
      {[-1, 1].map(side => (
        <mesh key={side} position={[side * 0.13, -0.05, 0.255]}>
          <sphereGeometry args={[0.075, 16, 16]} />
          <meshStandardMaterial
            color="#293548"
            roughness={1}
          />
        </mesh>
      ))}
    </group>
  );
}

function VertebralColumn() {
  const vertebrae = Array.from({ length: 24 }, (_, index) => {
    const y = 2.05 - index * 0.115;
    const width = index < 7 ? 0.12 : index < 19 ? 0.15 : 0.19;

    return { y, width, index };
  });

  return (
    <group>
      {vertebrae.map(({ y, width, index }) => (
        <group key={index}>
          <mesh position={[0, y, -0.03]}>
            <sphereGeometry args={[width, 12, 12]} />
            <meshStandardMaterial color={BONE_COLOR} />
          </mesh>

          <BoneSegment
            start={[0, y, -0.03]}
            end={[0, y, -0.19]}
            radius={0.035}
          />
        </group>
      ))}

      {/* Sacrum */}
      <mesh position={[0, -0.82, -0.02]} scale={[0.22, 0.28, 0.13]}>
        <coneGeometry args={[1, 1, 5]} />
        <meshStandardMaterial color={BONE_COLOR} />
      </mesh>

      {/* Coccyx */}
      <BoneSegment
        start={[0, -1.05, 0]}
        end={[0, -1.2, 0.02]}
        radius={0.035}
      />
    </group>
  );
}

function RibCage() {
  const ribs = [];

  for (let index = 0; index < 12; index++) {
    const y = 1.65 - index * 0.085;
    const width = 0.32 + Math.sin((index / 12) * Math.PI) * 0.28;
    const frontZ = 0.22;

    [-1, 1].forEach(side => {
      ribs.push(
        <group key={`${index}-${side}`}>
          <BoneSegment
            start={[side * 0.08, y, -0.03]}
            end={[side * width, y - 0.06, 0.02]}
            radius={0.035}
          />

          <BoneSegment
            start={[side * width, y - 0.06, 0.02]}
            end={[side * (width * 0.78), y - 0.12, frontZ]}
            radius={0.03}
          />
        </group>
      );
    });
  }

  return (
    <group>
      {ribs}

      {/* Sternum */}
      <BoneSegment
        start={[0, 1.7, 0.25]}
        end={[0, 0.85, 0.25]}
        radius={0.065}
      />

      <Joint position={[0, 1.68, 0.25]} radius={0.08} />
    </group>
  );
}

function PectoralGirdle() {
  return (
    <group>
      {[-1, 1].map(side => (
        <group key={side}>
          <BoneSegment
            start={[0, 1.95, 0]}
            end={[side * 0.52, 1.85, 0.02]}
            radius={0.065}
          />

          <mesh position={[side * 0.52, 1.58, -0.06]}>
            <sphereGeometry args={[0.14, 16, 16]} />
            <meshStandardMaterial color={BONE_COLOR} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function UpperLimbs() {
  return (
    <group>
      {[-1, 1].map(side => (
        <group key={side}>
          {/* Humerus */}
          <BoneSegment
            start={[side * 0.58, 1.8, 0]}
            end={[side * 0.77, 1.02, 0.02]}
            radius={0.085}
          />

          <Joint position={[side * 0.77, 1.02, 0.02]} />

          {/* Radius */}
          <BoneSegment
            start={[side * 0.72, 1.0, 0.04]}
            end={[side * 0.82, 0.28, 0.08]}
            radius={0.045}
          />

          {/* Ulna */}
          <BoneSegment
            start={[side * 0.81, 1.0, -0.04]}
            end={[side * 0.9, 0.28, -0.02]}
            radius={0.045}
          />

          <Joint position={[side * 0.86, 0.24, 0.03]} radius={0.07} />

          {/* Simplified hand and fingers */}
          <mesh position={[side * 0.88, 0.02, 0.08]}>
            <boxGeometry args={[0.19, 0.22, 0.09]} />
            <meshStandardMaterial color={BONE_COLOR} />
          </mesh>

          {[-1, 0, 1].map(finger => (
            <BoneSegment
              key={finger}
              start={[
                side * (0.88 + finger * 0.055),
                -0.08,
                0.08
              ]}
              end={[
                side * (0.88 + finger * 0.07),
                -0.27,
                0.08
              ]}
              radius={0.018}
            />
          ))}
        </group>
      ))}
    </group>
  );
}

function Pelvis() {
  return (
    <group>
      {[-1, 1].map(side => (
        <group key={side}>
          <mesh position={[side * 0.24, -0.82, 0]} rotation={[0, 0, side * 0.15]}>
            <torusGeometry args={[0.29, 0.055, 10, 24, Math.PI * 1.35]} />
            <meshStandardMaterial color={BONE_COLOR} />
          </mesh>

          <Joint position={[side * 0.3, -0.85, 0]} radius={0.11} />
        </group>
      ))}

      <BoneSegment
        start={[-0.25, -0.98, 0]}
        end={[0.25, -0.98, 0]}
        radius={0.07}
      />
    </group>
  );
}

function LowerLimbs() {
  return (
    <group>
      {[-1, 1].map(side => (
        <group key={side}>
          {/* Femur */}
          <BoneSegment
            start={[side * 0.27, -0.9, 0]}
            end={[side * 0.32, -1.85, 0]}
            radius={0.105}
          />

          <Joint position={[side * 0.32, -1.85, 0]} radius={0.11} />

          {/* Patella */}
          <mesh position={[side * 0.32, -1.85, 0.12]}>
            <sphereGeometry args={[0.09, 16, 16]} />
            <meshStandardMaterial color={BONE_COLOR} />
          </mesh>

          {/* Tibia */}
          <BoneSegment
            start={[side * 0.32, -1.88, 0]}
            end={[side * 0.32, -2.8, 0.02]}
            radius={0.065}
          />

          {/* Fibula */}
          <BoneSegment
            start={[side * 0.42, -1.9, 0]}
            end={[side * 0.4, -2.78, -0.02]}
            radius={0.035}
          />

          <Joint position={[side * 0.32, -2.82, 0.02]} radius={0.07} />

          {/* Foot */}
          <BoneSegment
            start={[side * 0.32, -2.82, 0.02]}
            end={[side * 0.32, -2.9, 0.4]}
            radius={0.065}
          />

          {[-1, 0, 1].map(toe => (
            <BoneSegment
              key={toe}
              start={[side * 0.32, -2.9, 0.35]}
              end={[
                side * 0.32 + toe * 0.07,
                -2.91,
                0.58
              ]}
              radius={0.025}
            />
          ))}
        </group>
      ))}
    </group>
  );
}

function SkeletonModel() {
  return (
    <group position={[0, 0.1, 0]}>
      <Skull />
      <VertebralColumn />
      <RibCage />
      <PectoralGirdle />
      <UpperLimbs />
      <Pelvis />
      <LowerLimbs />
    </group>
  );
}

function Scene() {
  return (
    <>
      <PerspectiveCamera
        makeDefault
        position={[0, 0.3, 8]}
        fov={42}
      />

      <ambientLight intensity={1.1} />

      <directionalLight
        position={[5, 8, 6]}
        intensity={2}
      />

      <directionalLight
        position={[-5, 3, -4]}
        intensity={1}
      />

      <Environment preset="studio" />

      <SkeletonModel />

      <ContactShadows
        position={[0, -3.05, 0]}
        opacity={0.35}
        scale={7}
        blur={2}
      />

      <OrbitControls
        enablePan
        enableZoom
        enableRotate
        minDistance={4}
        maxDistance={13}
        target={[0, 0.2, 0]}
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
