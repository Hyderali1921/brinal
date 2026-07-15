'use client'

import { useRef, useMemo, Suspense } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Environment, Float, MeshWobbleMaterial } from '@react-three/drei'
import * as THREE from 'three'

// Animated mountain geometry
function Mountain({ position, scale, color }: { position: [number, number, number]; scale: number; color: string }) {
  const mesh = useRef<THREE.Mesh>(null!)

  useFrame((state) => {
    mesh.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.1) * 0.05
  })

  const geometry = useMemo(() => {
    const geo = new THREE.ConeGeometry(1, 2, 8)
    return geo
  }, [])

  return (
    <mesh ref={mesh} position={position} scale={scale} castShadow>
      <primitive object={geometry} />
      <meshStandardMaterial color={color} roughness={0.8} metalness={0.1} />
    </mesh>
  )
}

// Snow-capped mountain peak
function SnowMountain({ position, scale }: { position: [number, number, number]; scale: number }) {
  const mesh = useRef<THREE.Mesh>(null!)

  useFrame((state) => {
    if (mesh.current) {
      mesh.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 0.3 + position[0]) * 0.05
    }
  })

  return (
    <group position={position}>
      {/* Main mountain */}
      <mesh ref={mesh} scale={scale} castShadow>
        <coneGeometry args={[1.2, 2.5, 6]} />
        <meshStandardMaterial color="#1a3d2b" roughness={0.9} />
      </mesh>
      {/* Snow cap */}
      <mesh position={[0, scale * 0.8, 0]} scale={scale * 0.4}>
        <coneGeometry args={[0.8, 1, 6]} />
        <meshStandardMaterial color="#e8f4f0" roughness={0.3} />
      </mesh>
    </group>
  )
}

// Floating particles
function Particles({ count = 200 }: { count?: number }) {
  const mesh = useRef<THREE.Points>(null!)

  const [positions, sizes] = useMemo(() => {
    const pos = new Float32Array(count * 3)
    const sz = new Float32Array(count)
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 20
      pos[i * 3 + 1] = (Math.random() - 0.5) * 10
      pos[i * 3 + 2] = (Math.random() - 0.5) * 10
      sz[i] = Math.random() * 0.05 + 0.01
    }
    return [pos, sz]
  }, [count])

  useFrame((state) => {
    if (mesh.current) {
      mesh.current.rotation.y = state.clock.elapsedTime * 0.02
      const posAttr = mesh.current.geometry.attributes.position
      for (let i = 0; i < count; i++) {
        const y = posAttr.getY(i)
        if (y < -5) {
          posAttr.setY(i, 5)
        } else {
          posAttr.setY(i, y - 0.003)
        }
      }
      posAttr.needsUpdate = true
    }
  })

  return (
    <points ref={mesh}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          array={positions}
          count={count}
          itemSize={3}
        />
        <bufferAttribute attach="attributes-size" array={sizes} count={count} itemSize={1} />
      </bufferGeometry>
      <pointsMaterial
        size={0.04}
        color="#22c55e"
        transparent
        opacity={0.6}
        sizeAttenuation
      />
    </points>
  )
}

// Animated pine tree
function Tree({ position }: { position: [number, number, number] }) {
  const group = useRef<THREE.Group>(null!)

  useFrame((state) => {
    if (group.current) {
      group.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.5 + position[0]) * 0.02
    }
  })

  return (
    <group ref={group} position={position}>
      {/* Trunk */}
      <mesh position={[0, -0.3, 0]}>
        <cylinderGeometry args={[0.05, 0.08, 0.6, 6]} />
        <meshStandardMaterial color="#5c3d2e" roughness={0.9} />
      </mesh>
      {/* Layers */}
      {[0, 0.3, 0.6].map((y, i) => (
        <mesh key={i} position={[0, y, 0]}>
          <coneGeometry args={[0.35 - i * 0.08, 0.5, 7]} />
          <meshStandardMaterial color={i === 0 ? '#15803d' : i === 1 ? '#166534' : '#14532d'} roughness={0.8} />
        </mesh>
      ))}
    </group>
  )
}

// River/water plane
function River() {
  const mesh = useRef<THREE.Mesh>(null!)

  useFrame((state) => {
    if (mesh.current) {
      const mat = mesh.current.material as THREE.MeshStandardMaterial
      mat.opacity = 0.6 + Math.sin(state.clock.elapsedTime * 2) * 0.1
    }
  })

  return (
    <mesh ref={mesh} rotation={[-Math.PI / 2, 0, 0]} position={[0, -2, 0]}>
      <planeGeometry args={[20, 20, 32, 32]} />
      <MeshWobbleMaterial
        color="#14b8a6"
        transparent
        opacity={0.4}
        factor={0.3}
        speed={1.5}
        roughness={0.1}
        metalness={0.8}
      />
    </mesh>
  )
}

// Cloud
function Cloud({ position }: { position: [number, number, number] }) {
  const group = useRef<THREE.Group>(null!)

  useFrame((state) => {
    if (group.current) {
      group.current.position.x = position[0] + Math.sin(state.clock.elapsedTime * 0.1) * 0.5
    }
  })

  return (
    <group ref={group} position={position}>
      {[
        [0, 0, 0, 0.6],
        [0.5, 0.1, 0, 0.4],
        [-0.4, 0.05, 0, 0.35],
        [0.2, 0.2, 0, 0.3],
      ].map(([x, y, z, r], i) => (
        <mesh key={i} position={[x, y, z]}>
          <sphereGeometry args={[r, 8, 8]} />
          <meshStandardMaterial color="#e8f4f0" transparent opacity={0.7} roughness={1} />
        </mesh>
      ))}
    </group>
  )
}

// Main Scene
function VillageScene() {
  return (
    <>
      {/* Lighting */}
      <ambientLight intensity={0.4} />
      <directionalLight
        position={[10, 10, 5]}
        intensity={1.2}
        color="#fffad1"
        castShadow
        shadow-mapSize={[2048, 2048]}
      />
      <directionalLight position={[-5, 5, -5]} intensity={0.3} color="#4ade80" />
      <pointLight position={[0, 5, 0]} intensity={0.5} color="#22c55e" />

      {/* Sky fog */}
      <fog attach="fog" args={['#0a2d1a', 15, 35]} />

      {/* Mountains in background */}
      <SnowMountain position={[-6, 0, -8]} scale={2.5} />
      <SnowMountain position={[0, -0.5, -10]} scale={3.5} />
      <SnowMountain position={[6, 0, -8]} scale={2.8} />
      <SnowMountain position={[-3, -1, -6]} scale={1.8} />
      <SnowMountain position={[4, -0.8, -5]} scale={1.5} />

      {/* Mid-ground mountains */}
      <Mountain position={[-4, -1.5, -4]} scale={1.2} color="#166534" />
      <Mountain position={[3.5, -1.5, -4]} scale={1.0} color="#15803d" />
      <Mountain position={[-1, -1.5, -3]} scale={0.8} color="#14532d" />

      {/* Pine trees */}
      {[
        [-5, -2, -2], [-4.5, -2, -1], [-3.5, -2, -2],
        [3, -2, -1.5], [4, -2, -2.5], [5, -2, -1],
        [-2, -2, -1], [2, -2, -1], [-1, -2, -2],
      ].map((pos, i) => (
        <Tree key={i} position={pos as [number, number, number]} />
      ))}

      {/* Clouds */}
      <Cloud position={[-4, 3, -6]} />
      <Cloud position={[3, 4, -8]} />
      <Cloud position={[-1, 5, -12]} />
      <Cloud position={[6, 3.5, -5]} />

      {/* River */}
      <River />

      {/* Ground plane */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2.05, 0]}>
        <planeGeometry args={[20, 20]} />
        <meshStandardMaterial color="#0f3d1a" roughness={0.9} />
      </mesh>

      {/* Particles */}
      <Particles count={150} />
    </>
  )
}

export default function ThreeScene() {
  return (
    <Canvas
      camera={{ position: [0, 1, 8], fov: 60 }}
      gl={{ antialias: true, alpha: true }}
      shadows
      style={{ position: 'absolute', inset: 0 }}
    >
      <Suspense fallback={null}>
        <VillageScene />
      </Suspense>
    </Canvas>
  )
}
