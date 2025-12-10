"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import React, { useEffect, useRef, useState } from "react";

import { TTFLoader } from "three/examples/jsm/loaders/TTFLoader";
import { FontLoader } from "three/examples/jsm/loaders/FontLoader";
import gsap from "gsap";

const PARTICLES = 20000;

// -----------------------------------------------------
// Create random sphere
// -----------------------------------------------------
function createSphere() {
  const pts = [];
  const r = 4;
  for (let i = 0; i < PARTICLES; i++) {
    const u = Math.random();
    const v = Math.random();
    const theta = u * Math.PI * 2;
    const phi = Math.acos(2 * v - 1);

    pts.push(
      new THREE.Vector3(
        r * Math.sin(phi) * Math.cos(theta),
        r * Math.sin(phi) * Math.sin(theta),
        r * Math.cos(phi)
      )
    );
  }
  return pts;
}

// -----------------------------------------------------
// Create filled text particle positions
// -----------------------------------------------------
async function createFilledText(text) {
  const ttfLoader = new TTFLoader();
  const fontLoader = new FontLoader();

  const ttfData = await ttfLoader.loadAsync("/fonts/FingerPaint-Regular.ttf");
  const font = fontLoader.parse(ttfData);

  const baseSize = 4.5;
  const dynamicSize = baseSize / Math.sqrt(text.length);

  const shapes = font.generateShapes(text, dynamicSize);

  const geometry = new THREE.ShapeGeometry(shapes);
  geometry.computeBoundingBox();

  const box = geometry.boundingBox;
  const center = new THREE.Vector3();
  box.getCenter(center);

  geometry.translate(-center.x, -center.y, 0);

  const tempMesh = new THREE.Mesh(geometry, new THREE.MeshBasicMaterial());

  const sampler =
    new (require("three/examples/jsm/math/MeshSurfaceSampler").MeshSurfaceSampler)(
      tempMesh
    ).build();

  const points = [];
  const temp = new THREE.Vector3();

  for (let i = 0; i < PARTICLES; i++) {
    sampler.sample(temp);
    temp.z = 0.1;
    points.push(temp.clone());
  }

  return points;
}

// -----------------------------------------------------
// Particle System
// -----------------------------------------------------
function Particles({ mode, text }) {
  const ref = useRef();
  const { camera } = useThree();
  const [spherePositions] = useState(() => createSphere());
  const [currentPositions] = useState(() => new Float32Array(PARTICLES * 3));
  const [targetPositions, setTargetPositions] = useState(null);

  // INIT
  useEffect(() => {
    const geo = ref.current.geometry;
    geo.setAttribute("position", new THREE.BufferAttribute(currentPositions, 3));

    createFilledText(text).then((pts) => setTargetPositions(pts));
  }, []);

  // Update when text changes
  useEffect(() => {
    createFilledText(text).then((pts) => setTargetPositions(pts));
  }, [text]);

  // Morph animation
  useEffect(() => {
    if (!targetPositions) return;

    const geo = ref.current.geometry;
    const pos = geo.attributes.position.array;

    for (let i = 0; i < PARTICLES; i++) {
      const j = i * 3;

      const start = {
        x: pos[j],
        y: pos[j + 1],
        z: pos[j + 2],
      };

      const end = mode === "text" ? targetPositions[i] : spherePositions[i];

      gsap.to(start, {
        x: end.x,
        y: end.y,
        z: end.z,
        duration: 2,
        ease: "power2.inOut",
        onUpdate: () => {
          pos[j] = start.x;
          pos[j + 1] = start.y;
          pos[j + 2] = start.z;
          geo.attributes.position.needsUpdate = true;
        },
      });
    }
  }, [mode, targetPositions]);

  // Auto rotate sphere
  useFrame(() => {
    if (!ref.current) return;

    if (mode === "sphere") {
      ref.current.rotation.y += 0.002;
      ref.current.rotation.x += 0.001;
    }
  });

  // Reset rotation for text
  useEffect(() => {
    if (!ref.current) return;

    if (mode === "text") {
      ref.current.rotation.set(0, 0, 0);
    }
  }, [mode]);

  // Ensure text ALWAYS faces camera
  useFrame(() => {
    if (mode === "text" && ref.current) {
      ref.current.lookAt(camera.position);
    }
  });

  return (
    <points ref={ref}>
      <bufferGeometry />
      <pointsMaterial
        size={0.045}
        color={mode === "sphere" ? "#8c00ff" : "#8c00ff"} // neon sphere vs white text
        transparent
        opacity={0.95}
        sizeAttenuation
      />
    </points>
  );
}

// -----------------------------------------------------
// Scene Export
// -----------------------------------------------------
export default function ParticleMorphScene({ mode, text }) {
  return (
    <div className="w-full h-[500px] ">
      <Canvas camera={{ position: [0, 0, 10], fov: 50 }}>
        <ambientLight intensity={1.5} />
        <pointLight position={[0, 0, 10]} intensity={2} color="#a855f7" />

        <Particles mode={mode} text={text} />
        <OrbitControls enablePan={false} enableZoom={false} />
      </Canvas>
    </div>
  );
}
