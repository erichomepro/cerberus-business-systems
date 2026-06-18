"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

/**
 * A living "connected systems" network. Nodes drift gently in 3D, edges link
 * the ones that started close together, and the whole lattice leans toward the
 * cursor. This is the literal idea of systems integration, rendered in WebGL.
 */

const NODE_COUNT = 150;
const LINK_DISTANCE = 1.45;
const MAX_LINKS = 320;
const BOUNDS = { x: 7, y: 4, z: 3 };

function Network() {
  const group = useRef<THREE.Group>(null);
  const pointsRef = useRef<THREE.Points>(null);
  const linesRef = useRef<THREE.LineSegments>(null);
  const { pointer } = useThree();

  const { positions, velocities, phases, edges } = useMemo(() => {
    const positions = new Float32Array(NODE_COUNT * 3);
    const velocities = new Float32Array(NODE_COUNT * 3);
    const phases = new Float32Array(NODE_COUNT);

    for (let i = 0; i < NODE_COUNT; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 2 * BOUNDS.x;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 2 * BOUNDS.y;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 2 * BOUNDS.z;
      velocities[i * 3] = (Math.random() - 0.5) * 0.06;
      velocities[i * 3 + 1] = (Math.random() - 0.5) * 0.06;
      velocities[i * 3 + 2] = (Math.random() - 0.5) * 0.04;
      phases[i] = Math.random() * Math.PI * 2;
    }

    // Precompute edges between nodes that begin close together.
    const edges: number[] = [];
    for (let a = 0; a < NODE_COUNT && edges.length / 2 < MAX_LINKS; a++) {
      for (let b = a + 1; b < NODE_COUNT && edges.length / 2 < MAX_LINKS; b++) {
        const dx = positions[a * 3] - positions[b * 3];
        const dy = positions[a * 3 + 1] - positions[b * 3 + 1];
        const dz = positions[a * 3 + 2] - positions[b * 3 + 2];
        if (Math.sqrt(dx * dx + dy * dy + dz * dz) < LINK_DISTANCE) {
          edges.push(a, b);
        }
      }
    }
    return { positions, velocities, phases, edges };
  }, []);

  const linePositions = useMemo(() => new Float32Array(edges.length * 3), [edges]);

  const pointsGeo = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    return g;
  }, [positions]);

  const linesGeo = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(linePositions, 3));
    return g;
  }, [linePositions]);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const d = Math.min(delta, 0.05);

    for (let i = 0; i < NODE_COUNT; i++) {
      const ix = i * 3;
      positions[ix] += velocities[ix] * d + Math.sin(t * 0.3 + phases[i]) * 0.0012;
      positions[ix + 1] += velocities[ix + 1] * d + Math.cos(t * 0.25 + phases[i]) * 0.0012;
      positions[ix + 2] += velocities[ix + 2] * d;

      // Soft reflective bounds keep the lattice on screen.
      if (Math.abs(positions[ix]) > BOUNDS.x) velocities[ix] *= -1;
      if (Math.abs(positions[ix + 1]) > BOUNDS.y) velocities[ix + 1] *= -1;
      if (Math.abs(positions[ix + 2]) > BOUNDS.z) velocities[ix + 2] *= -1;
    }
    pointsGeo.attributes.position.needsUpdate = true;

    // Stretch precomputed edges to follow their nodes.
    for (let e = 0; e < edges.length; e += 2) {
      const a = edges[e] * 3;
      const b = edges[e + 1] * 3;
      const o = e * 3;
      linePositions[o] = positions[a];
      linePositions[o + 1] = positions[a + 1];
      linePositions[o + 2] = positions[a + 2];
      linePositions[o + 3] = positions[b];
      linePositions[o + 4] = positions[b + 1];
      linePositions[o + 5] = positions[b + 2];
    }
    linesGeo.attributes.position.needsUpdate = true;

    if (group.current) {
      const targetY = pointer.x * 0.32;
      const targetX = -pointer.y * 0.22;
      group.current.rotation.y += (targetY - group.current.rotation.y) * 0.04;
      group.current.rotation.x += (targetX - group.current.rotation.x) * 0.04;
      group.current.rotation.z = Math.sin(t * 0.05) * 0.04;
    }
  });

  return (
    <group ref={group}>
      <lineSegments ref={linesRef} geometry={linesGeo}>
        <lineBasicMaterial
          color="#2b7bff"
          transparent
          opacity={0.22}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </lineSegments>
      <points ref={pointsRef} geometry={pointsGeo}>
        <pointsMaterial
          color="#38e8ff"
          size={0.06}
          sizeAttenuation
          transparent
          opacity={0.95}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>
    </group>
  );
}

export default function HeroCanvas() {
  return (
    <Canvas
      dpr={[1, 1.75]}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      camera={{ position: [0, 0, 9], fov: 55 }}
      style={{ position: "absolute", inset: 0 }}
    >
      <Network />
    </Canvas>
  );
}
