"use client";

import { useRef, useMemo, type CSSProperties } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { useTheme } from "@/components/ui/ThemeProvider";

interface NetworkNode {
  position: THREE.Vector3;
  activity: number;
  layer: number;
  pulseOffset: number;
}

interface NetworkConnection {
  start: THREE.Vector3;
  end: THREE.Vector3;
  strength: number;
  active: boolean;
  pulseOffset: number;
}

// AI Neural Network with Synaptic Connections
function AIBrainNetwork() {
  const networkRef = useRef<THREE.Group>(null);
  const { actualTheme } = useTheme();

  const brainData = useMemo(() => {
    const layers = 2; // Reduced from 4
    const nodesPerLayer = 3; // Reduced from 12
    const nodes: NetworkNode[] = [];
    const synapses: NetworkConnection[] = [];

    // Create brain-like layered structure
    for (let layer = 0; layer < layers; layer++) {
      for (let i = 0; i < nodesPerLayer; i++) {
        const angle = (i / nodesPerLayer) * Math.PI * 2;
        const radius = 1.5 + layer * 0.8;
        const x = Math.cos(angle) * radius + (Math.random() - 0.5) * 0.5;
        const y = Math.sin(angle) * radius + (Math.random() - 0.5) * 0.5;
        const z = (layer - layers / 2) * 2 + (Math.random() - 0.5) * 0.8;

        nodes.push({
          position: new THREE.Vector3(x, y, z),
          activity: Math.random(),
          layer,
          pulseOffset: Math.random() * Math.PI * 2,
        });
      }
    }

    // Create synaptic connections (more AI-like)
    nodes.forEach((node, i) => {
      nodes.forEach((otherNode, j) => {
        if (i !== j) {
          const distance = node.position.distanceTo(otherNode.position);
          const layerDiff = Math.abs(node.layer - otherNode.layer);

          // Prioritize connections between adjacent layers and nearby nodes
          if (
            (distance < 3 && Math.random() > 0.7) ||
            (layerDiff === 1 && Math.random() > 0.4)
          ) {
            synapses.push({
              start: node.position,
              end: otherNode.position,
              strength: Math.random(),
              active: Math.random() > 0.3,
              pulseOffset: Math.random() * Math.PI * 2,
            });
          }
        }
      });
    });

    return { nodes, synapses };
  }, []);

  const nodeGeometry = useMemo(() => {
    const positions = new Float32Array(brainData.nodes.length * 3);
    const colors = new Float32Array(brainData.nodes.length * 3);
    const sizes = new Float32Array(brainData.nodes.length);

    brainData.nodes.forEach((node, i) => {
      positions[i * 3] = node.position.x;
      positions[i * 3 + 1] = node.position.y;
      positions[i * 3 + 2] = node.position.z;

      const activity = node.activity;
      if (actualTheme === "dark") {
        // Use blue-purple gradient colors from hero section
        colors[i * 3] = 0.2 + activity * 0.4; // Blue component
        colors[i * 3 + 1] = 0.4 + activity * 0.3; // Purple/blue component
        colors[i * 3 + 2] = 0.8 + activity * 0.2; // Cyan/blue component
      } else {
        // Use blue-purple gradient colors from hero section
        colors[i * 3] = 0.1 + activity * 0.3; // Blue component
        colors[i * 3 + 1] = 0.3 + activity * 0.4; // Purple component
        colors[i * 3 + 2] = 0.6 + activity * 0.3; // Indigo/blue component
      }

      sizes[i] = 8 + activity * 12;
    });

    return { positions, colors, sizes };
  }, [brainData, actualTheme]);

  useFrame((state) => {
    if (networkRef.current) {
      // Organic brain-like rotation (much slower)
      networkRef.current.rotation.y =
        Math.sin(state.clock.elapsedTime * 0.05) * 0.02; // Much slower rotation
      networkRef.current.rotation.x =
        Math.cos(state.clock.elapsedTime * 0.03) * 0.01; // Much slower rotation

      // Update neural activity (slower)
      const points = networkRef.current.children.find(
        (child) => child.type === "Points"
      ) as THREE.Points;
      if (points) {
        const colors = (points.geometry as THREE.BufferGeometry).attributes
          .color.array as Float32Array;
        const sizes = (points.geometry as THREE.BufferGeometry).attributes.size
          .array as Float32Array;

        brainData.nodes.forEach((node, i) => {
          node.activity =
            (Math.sin(state.clock.elapsedTime * 0.4 + node.pulseOffset) + 1) *
            0.5; // Much slower pulsing

          const activity = node.activity;
          if (actualTheme === "dark") {
            colors[i * 3] = 0.5 + activity * 0.3; // More subtle color changes
            colors[i * 3 + 1] = 0.7 + activity * 0.2; // More subtle color changes
            colors[i * 3 + 2] = 0.9 + activity * 0.1; // More subtle color changes
          } else {
            colors[i * 3] = 0.3 + activity * 0.2; // More subtle color changes
            colors[i * 3 + 1] = 0.5 + activity * 0.2; // More subtle color changes
            colors[i * 3 + 2] = 0.7 + activity * 0.1; // More subtle color changes
          }

          sizes[i] = 8 + activity * 12;
        });

        (
          (points.geometry as THREE.BufferGeometry).attributes
            .color as THREE.BufferAttribute
        ).needsUpdate = true;
        (
          (points.geometry as THREE.BufferGeometry).attributes
            .size as THREE.BufferAttribute
        ).needsUpdate = true;
      }
    }
  });

  return (
    <group ref={networkRef}>
      <points>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[nodeGeometry.positions, 3]}
            count={nodeGeometry.positions.length / 3}
            array={nodeGeometry.positions}
            itemSize={3}
          />
          <bufferAttribute
            attach="attributes-color"
            args={[nodeGeometry.colors, 3]}
            count={nodeGeometry.colors.length / 3}
            array={nodeGeometry.colors}
            itemSize={3}
          />
          <bufferAttribute
            attach="attributes-size"
            args={[nodeGeometry.sizes, 1]}
            count={nodeGeometry.sizes.length}
            array={nodeGeometry.sizes}
            itemSize={1}
          />
        </bufferGeometry>
        <pointsMaterial
          size={1}
          depthWrite={false}
          sizeAttenuation={true}
          vertexColors={true}
          transparent={true}
          opacity={actualTheme === "dark" ? 0.8 : 1}
          blending={THREE.AdditiveBlending}
        />
      </points>

      {/* Synaptic connections with data flow */}
      {brainData.synapses.map((synapse, i) => (
        <line key={i}>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              args={[
                new Float32Array([
                  synapse.start.x,
                  synapse.start.y,
                  synapse.start.z,
                  synapse.end.x,
                  synapse.end.y,
                  synapse.end.z,
                ]),
                3,
              ]}
              count={2}
              array={
                new Float32Array([
                  synapse.start.x,
                  synapse.start.y,
                  synapse.start.z,
                  synapse.end.x,
                  synapse.end.y,
                  synapse.end.z,
                ])
              }
              itemSize={3}
            />
          </bufferGeometry>
          <lineBasicMaterial
            color={actualTheme === "dark" ? "#00d4ff" : "#0066cc"}
            transparent={true}
            opacity={synapse.strength * (actualTheme === "dark" ? 0.4 : 0.6)}
          />
        </line>
      ))}
    </group>
  );
}

// Floating Data Streams
interface StreamVelocity {
  x: number;
  y: number;
  z: number;
}

interface StreamProperty {
  stream: number;
  t: number;
  originalRadius: number;
}

function DataStreams() {
  const streamRef = useRef<THREE.Points>(null);
  const { actualTheme } = useTheme();

  const streamData = useMemo(() => {
    const streamCount = 5; // Reduced from 8
    const particlesPerStream = 8; // Reduced from 15
    const positions: number[] = [];
    const velocities: StreamVelocity[] = [];
    const streamProperties: StreamProperty[] = [];

    for (let stream = 0; stream < streamCount; stream++) {
      const streamAngle = (stream / streamCount) * Math.PI * 2;
      const streamRadius = 6 + Math.random() * 4;

      for (let p = 0; p < particlesPerStream; p++) {
        const t = p / particlesPerStream;
        const x =
          Math.cos(streamAngle) * streamRadius + Math.sin(t * Math.PI * 6) * 2;
        const y = (Math.random() - 0.5) * 8;
        const z =
          Math.sin(streamAngle) * streamRadius +
          Math.cos(t * Math.PI * 4) * 1.5;

        positions.push(x, y, z);

        velocities.push({
          x: Math.cos(streamAngle) * 0.005, // Much slower movement
          y: (Math.random() - 0.5) * 0.002, // Much slower movement
          z: Math.sin(streamAngle) * 0.005, // Much slower movement
        });

        streamProperties.push({
          stream,
          t,
          originalRadius: streamRadius,
        });
      }
    }

    return {
      positions: new Float32Array(positions),
      velocities,
      streamProperties,
    };
  }, []);

  useFrame((state) => {
    if (streamRef.current) {
      const positions = (streamRef.current.geometry as THREE.BufferGeometry)
        .attributes.position.array as Float32Array;

      for (let i = 0; i < positions.length / 3; i++) {
        const velocity = streamData.velocities[i];
        const prop = streamData.streamProperties[i];

        // Spiral movement
        positions[i * 3] += velocity.x;
        positions[i * 3 + 1] += velocity.y;
        positions[i * 3 + 2] += velocity.z;

        // Add wave motion (much slower and more subtle)
        const waveOffset = state.clock.elapsedTime * 0.4 + prop.stream * 0.1; // Much slower wave motion
        positions[i * 3] += Math.sin(waveOffset + prop.t * Math.PI) * 0.02; // More subtle waves
        positions[i * 3 + 2] += Math.cos(waveOffset + prop.t * Math.PI) * 0.02; // More subtle waves

        // Reset if too far
        const distance = Math.sqrt(
          positions[i * 3] ** 2 +
            positions[i * 3 + 1] ** 2 +
            positions[i * 3 + 2] ** 2
        );

        if (distance > 15) {
          const streamAngle = (prop.stream / 8) * Math.PI * 2;
          positions[i * 3] = Math.cos(streamAngle) * prop.originalRadius;
          positions[i * 3 + 1] = (Math.random() - 0.5) * 8;
          positions[i * 3 + 2] = Math.sin(streamAngle) * prop.originalRadius;
        }
      }

      (
        (streamRef.current.geometry as THREE.BufferGeometry).attributes
          .position as THREE.BufferAttribute
      ).needsUpdate = true;
    }
  });

  return (
    <points ref={streamRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[streamData.positions, 3]}
          count={streamData.positions.length / 3}
          array={streamData.positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        color={actualTheme === "dark" ? "#55B2E8" : "#2D5AA0"} // Darker blue for better contrast in light mode
        size={3}
        depthWrite={false}
        transparent={true}
        opacity={actualTheme === "dark" ? 0.8 : 0.9}
        blending={
          actualTheme === "dark" ? THREE.AdditiveBlending : THREE.NormalBlending
        }
      />
    </points>
  );
}

// Binary Code Rain Effect
interface BinaryVelocity {
  y: number;
  resetY: number;
}

function BinaryRain() {
  const binaryRef = useRef<THREE.Points>(null);
  const { actualTheme } = useTheme();

  const binaryData = useMemo(() => {
    const columns = 8; // Reduced from 15
    const particlesPerColumn = 10; // Reduced from 20
    const positions: number[] = [];
    const velocities: BinaryVelocity[] = [];

    for (let col = 0; col < columns; col++) {
      for (let row = 0; row < particlesPerColumn; row++) {
        const x = (col - columns / 2) * 1.5;
        const y = (row - particlesPerColumn / 2) * 1.2 + Math.random() * 10;
        const z = -5 + Math.random() * 10;

        positions.push(x, y, z);
        velocities.push({
          y: -0.02 - Math.random() * 0.01, // Slower falling speed
          resetY: y + particlesPerColumn * 1.2,
        });
      }
    }

    return {
      positions: new Float32Array(positions),
      velocities,
    };
  }, []);

  useFrame(() => {
    if (binaryRef.current) {
      const positions = (binaryRef.current.geometry as THREE.BufferGeometry)
        .attributes.position.array as Float32Array;

      for (let i = 0; i < positions.length / 3; i++) {
        const velocity = binaryData.velocities[i];

        positions[i * 3 + 1] += velocity.y;

        // Reset when particle falls too low
        if (positions[i * 3 + 1] < -10) {
          positions[i * 3 + 1] = velocity.resetY;
        }
      }

      (
        (binaryRef.current.geometry as THREE.BufferGeometry).attributes
          .position as THREE.BufferAttribute
      ).needsUpdate = true;
    }
  });

  return (
    <points ref={binaryRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[binaryData.positions, 3]}
          count={binaryData.positions.length / 3}
          array={binaryData.positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        color={actualTheme === "dark" ? "#a78bfa" : "#5b21b6"}
        size={actualTheme === "dark" ? 2 : 2.4}
        depthWrite={false}
        transparent={true}
        opacity={actualTheme === "dark" ? 0.6 : 0.95}
        blending={
          actualTheme === "dark" ? THREE.AdditiveBlending : THREE.NormalBlending
        }
      />
    </points>
  );
}

// Circuit Board Traces
interface CircuitTrace {
  points: THREE.Vector3[];
  energy: number;
  pulseOffset: number;
}

function CircuitTraces() {
  const circuitRef = useRef<THREE.Group>(null);
  const { actualTheme } = useTheme();

  const circuitData = useMemo(() => {
    const traces: CircuitTrace[] = [];
    const traceCount = 6; // Reduced from 12

    for (let i = 0; i < traceCount; i++) {
      const points: THREE.Vector3[] = [];
      const startAngle = (i / traceCount) * Math.PI * 2;
      const radius = 3 + Math.random() * 5;

      // Create circuit-like paths
      for (let j = 0; j < 8; j++) {
        const angle = startAngle + (j / 8) * Math.PI * 0.5;
        const r = radius + Math.sin(j * 0.8) * 2;
        const x = Math.cos(angle) * r;
        const y = (Math.random() - 0.5) * 6;
        const z = Math.sin(angle) * r;

        points.push(new THREE.Vector3(x, y, z));
      }

      traces.push({
        points,
        energy: Math.random(),
        pulseOffset: Math.random() * Math.PI * 2,
      });
    }

    return traces;
  }, []);

  useFrame((state) => {
    if (circuitRef.current) {
      circuitRef.current.rotation.y = state.clock.elapsedTime * 0.05; // Slower rotation

      circuitData.forEach((trace) => {
        trace.energy =
          (Math.sin(state.clock.elapsedTime * 1.5 + trace.pulseOffset) + 1) *
          0.5; // Slower energy pulsing
      });
    }
  });

  return (
    <group ref={circuitRef}>
      {circuitData.map((trace, i) => (
        <line key={i}>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              args={[
                new Float32Array(trace.points.flatMap((p) => [p.x, p.y, p.z])),
                3,
              ]}
              count={trace.points.length}
              array={
                new Float32Array(trace.points.flatMap((p) => [p.x, p.y, p.z]))
              }
              itemSize={3}
            />
          </bufferGeometry>
          <lineBasicMaterial
            color={actualTheme === "dark" ? "#55B2E8" : "#1e40af"} // Darker blue for circuit traces in light mode
            transparent={true}
            opacity={trace.energy * (actualTheme === "dark" ? 0.3 : 0.5)}
          />
        </line>
      ))}
    </group>
  );
}

// Main AI Particle System
type ParticleSystemProps = {
  className?: string;
  extendBelow?: number; // pixels to extend below the Hero section
  masked?: boolean; // apply a bottom fade mask
};

export default function AIParticleSystem({
  className = "",
  extendBelow = 0,
  masked = true,
}: ParticleSystemProps) {
  const { actualTheme } = useTheme();

  const maskStyle: CSSProperties | undefined = masked
    ? {
        WebkitMaskImage:
          "linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0.9) 70%, rgba(0,0,0,0.0) 100%)",
        maskImage:
          "linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0.9) 70%, rgba(0,0,0,0.0) 100%)",
      }
    : undefined;

  return (
    <div
      className={`absolute left-0 right-0 top-0 z-0 overflow-visible ${className}`}
      style={{ bottom: extendBelow ? -extendBelow : 0, ...maskStyle }}
    >
      <Canvas
        camera={{ position: [0, 0, 12], fov: 60 }}
        style={{ background: "transparent" }}
      >
        <ambientLight intensity={actualTheme === "dark" ? 0.1 : 0.2} />
        <pointLight
          position={[15, 15, 15]}
          intensity={actualTheme === "dark" ? 0.5 : 0.3}
          color={actualTheme === "dark" ? "#00d4ff" : "#1976d2"}
        />
        <pointLight
          position={[-10, -10, 10]}
          intensity={actualTheme === "dark" ? 0.3 : 0.2}
          color={actualTheme === "dark" ? "#ff6b35" : "#f57c00"}
        />

        <AIBrainNetwork />
        <DataStreams />
        <BinaryRain />
        <CircuitTraces />
      </Canvas>
    </div>
  );
}
