"use client";

import { Suspense, useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import {
  Bounds,
  Center,
  Float,
  OrbitControls,
  useGLTF,
} from "@react-three/drei";
import "./canva-icon.css";

function CanvaModel() {
  const { scene } = useGLTF("/models/canva.glb");

  return <primitive object={scene} />;
}

export default function CanvaIcon() {
  const [autoRotate, setAutoRotate] = useState(true);

  useEffect(() => {
    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );
    const updateAutoRotate = () => {
      setAutoRotate(!motionPreference.matches);
    };

    updateAutoRotate();
    motionPreference.addEventListener("change", updateAutoRotate);

    return () => {
      motionPreference.removeEventListener("change", updateAutoRotate);
    };
  }, []);

  return (
    <div
      className="canva-icon mt-5 h-[min(70vh,40rem)] min-h-96 w-full max-w-xl"
      role="group"
      aria-label="Interactive Canva 3D model"
    >
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0.9, 5, 0.9], up: [0, 0, 1], fov: 40 }}
      >
        <ambientLight intensity={0.2} />
        <directionalLight intensity={2} position={[3, 3, 3]} />
        <Suspense fallback={null}>
          <Bounds fit clip observe margin={1.2}>
            <Center>
              <Float speed={1.2} rotationIntensity={0} floatIntensity={0.12}>
                <CanvaModel />
              </Float>
            </Center>
          </Bounds>
        </Suspense>
        <OrbitControls
          autoRotate={autoRotate}
          autoRotateSpeed={0.8}
          enablePan={false}
          enableZoom={false}
        />
      </Canvas>
    </div>
  );
}
