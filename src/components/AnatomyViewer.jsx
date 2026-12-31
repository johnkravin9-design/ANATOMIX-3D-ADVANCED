import { Component, Suspense, useState } from "react";
import { Canvas } from "@react-three/fiber";
import {
  OrbitControls,
  PerspectiveCamera,
  ContactShadows,
  Environment,
  Html
} from "@react-three/drei";

import SkeletonModel from "./SkeletonModel";

function LoadingScreen() {
  return (
    <Html center>
      <div
        style={{
          color: "#ffffff",
          background: "#172338",
          padding: "18px 24px",
          borderRadius: "12px",
          textAlign: "center",
          width: "220px"
        }}
      >
        <div style={{ fontSize: "16px", fontWeight: "bold" }}>
          Loading 3D Skeleton
        </div>

        <p style={{ fontSize: "12px", color: "#b8c5d8" }}>
          Preparing anatomical model...
        </p>
      </div>
    </Html>
  );
}

class ModelErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <Html center>
          <div
            style={{
              color: "#ffffff",
              background: "#7f1d1d",
              padding: "18px",
              borderRadius: "12px",
              textAlign: "center",
              width: "240px"
            }}
          >
            <strong>3D Model Loading Failed</strong>
            <p style={{ fontSize: "12px" }}>
              Check your internet connection and reload the page.
            </p>
          </div>
        </Html>
      );
    }

    return this.props.children;
  }
}

function Scene({ onMeshSelect }) {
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
        castShadow
      />

      <directionalLight
        position={[-5, 3, -4]}
        intensity={1}
      />

      <Environment preset="studio" />

      <ModelErrorBoundary>
        <Suspense fallback={<LoadingScreen />}>
          <SkeletonModel onMeshSelect={onMeshSelect} />
        </Suspense>
      </ModelErrorBoundary>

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
  const [selectedMesh, setSelectedMesh] = useState(null);

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        minHeight: "450px",
        background: "#101827",
        borderRadius: "12px",
        overflow: "hidden",
        position: "relative"
      }}
    >
      <Canvas shadows>
        <Scene onMeshSelect={setSelectedMesh} />
      </Canvas>

      {selectedMesh && (
        <div
          style={{
            position: "absolute",
            bottom: "15px",
            left: "15px",
            padding: "10px 14px",
            background: "#172338",
            color: "#ffffff",
            borderRadius: "8px",
            fontSize: "13px",
            pointerEvents: "none"
          }}
        >
          Selected structure: {selectedMesh.name}
        </div>
      )}
    </div>
  );
}
