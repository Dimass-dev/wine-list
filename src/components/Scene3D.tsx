import { Component, Suspense, useEffect, useMemo, useRef } from 'react';
import type { MutableRefObject, ReactNode } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { ContactShadows, Environment, Lightformer, useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import type { ScrollState } from '../types/scroll';

const MODEL_PATH = '/models/wine-bottle.glb';

interface Scene3DProps {
  scrollStateRef: MutableRefObject<ScrollState>;
}

class CanvasErrorBoundary extends Component<
  { children: ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return null;
    }
    return this.props.children;
  }
}

function WineBottleRig({ scrollStateRef }: Scene3DProps) {
  const gltf = useGLTF(MODEL_PATH);
  const rigRef = useRef<THREE.Group>(null);
  const bottleInnerRef = useRef<THREE.Group>(null);
  const rimLightRef = useRef<THREE.PointLight>(null);

  const bottleObject = useMemo(() => {
    const source =
      gltf.scene.getObjectByName('wine_bottles_01_bordeaux') ?? gltf.scene;
    const cloned = source.clone(true);

    // Center the isolated Bordeaux bottle on its geometric pivot
    cloned.position.set(0, 0, 0);
    cloned.rotation.set(0, 0, 0);
    cloned.scale.set(1, 1, 1);

    const box = new THREE.Box3().setFromObject(cloned);
    const center = box.getCenter(new THREE.Vector3());
    cloned.position.set(-center.x, -center.y, -center.z);

    cloned.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;
        mesh.castShadow = true;
        mesh.receiveShadow = true;

        const enhanceMat = (mat: THREE.Material) => {
          const std = mat as THREE.MeshStandardMaterial;
          if ('envMapIntensity' in std) {
            std.envMapIntensity = 1.45;
          }
          std.needsUpdate = true;
        };

        if (Array.isArray(mesh.material)) {
          mesh.material.forEach(enhanceMat);
        } else if (mesh.material) {
          enhanceMat(mesh.material);
        }
      }
    });

    return cloned;
  }, [gltf.scene]);

  useEffect(() => {
    return () => {
      bottleObject.traverse((child) => {
        if ((child as THREE.Mesh).isMesh) {
          const mesh = child as THREE.Mesh;
          mesh.geometry?.dispose();
        }
      });
    };
  }, [bottleObject]);

  const targetVec = useMemo(() => new THREE.Vector3(), []);
  const rimColors = useMemo(
    () => ({
      white: new THREE.Color('#F3DCA8'),
      rose: new THREE.Color('#E7B0A8'),
      red: new THREE.Color('#C96873'),
    }),
    []
  );

  useFrame((state, delta) => {
    const rig = rigRef.current;
    const inner = bottleInnerRef.current;
    if (!rig || !inner) return;

    const s = scrollStateRef.current;
    const elapsed = state.clock.getElapsedTime();
    const dt = Math.min(delta, 0.05);

    const hero = THREE.MathUtils.clamp(s.heroProgress, 0, 1);
    const terroir = THREE.MathUtils.clamp(s.terroirProgress, 0, 1);
    const catalog = THREE.MathUtils.clamp(s.catalogProgress, 0, 1);
    const footer = THREE.MathUtils.clamp(s.footerProgress, 0, 1);

    // Responsive horizontal amplitude
    const isNarrow = state.viewport.width < 5.5;
    const xScale = isNarrow ? 0.35 : 1;

    // Position choreography across Hero -> Terroir -> Catalog -> Footer
    let targetX = 0;
    let targetY = -0.04;
    let targetZ = 0;
    let targetScale = isNarrow ? 8.4 : 11.4;

    if (footer > 0.02) {
      targetX = 1.9 * xScale;
      targetY = THREE.MathUtils.lerp(0.6, -2.9, footer);
      targetZ = THREE.MathUtils.lerp(-1.5, -2.8, footer);
      targetScale = THREE.MathUtils.lerp(isNarrow ? 6.2 : 8.2, 5.2, footer);
    } else if (catalog > 0.001) {
      // Drift into an atmospheric corner backdrop so horizontal cards remain crystal clear
      const enter = THREE.MathUtils.smoothstep(catalog, 0, 0.14);
      targetX = THREE.MathUtils.lerp(0.15, 2.15, enter) * xScale;
      targetY = THREE.MathUtils.lerp(-0.08, 0.55, enter);
      targetZ = THREE.MathUtils.lerp(0.2, -1.65, enter);
      targetScale = THREE.MathUtils.lerp(
        isNarrow ? 8.0 : 10.6,
        isNarrow ? 5.8 : 7.8,
        enter
      );
    } else if (terroir > 0.001) {
      // Pinned terroir story: graceful centerpiece slightly centered between narrative and chapter cards
      const sweep = Math.sin(terroir * Math.PI * 2) * 0.22;
      targetX = (0.05 + sweep) * xScale;
      targetY = -0.06 + Math.cos(terroir * Math.PI * 2) * 0.08;
      targetZ = 0.25;
      targetScale = isNarrow ? 8.0 : 10.8;
    } else {
      // Hero -> transition into Terroir
      targetX = THREE.MathUtils.lerp(0, 0.05, hero) * xScale;
      targetY = THREE.MathUtils.lerp(-0.02, -0.06, hero);
      targetZ = THREE.MathUtils.lerp(0, 0.25, hero);
      targetScale = THREE.MathUtils.lerp(
        isNarrow ? 8.4 : 11.4,
        isNarrow ? 8.0 : 10.8,
        hero
      );
    }

    // Subtle vertical idle breathing
    const floatY = Math.sin(elapsed * 0.85) * 0.045;

    rig.position.x = THREE.MathUtils.damp(rig.position.x, targetX, 4.2, dt);
    rig.position.y = THREE.MathUtils.damp(rig.position.y, targetY + floatY, 4.2, dt);
    rig.position.z = THREE.MathUtils.damp(rig.position.z, targetZ, 4.2, dt);

    const nextScale = THREE.MathUtils.damp(rig.scale.x, targetScale, 4.5, dt);
    rig.scale.setScalar(nextScale);

    // Rotation & sculptural tilt driven by scroll progress + pointer parallax + scroll velocity
    const velocityTilt = THREE.MathUtils.clamp(s.velocity * 0.0018, -0.14, 0.14);
    const targetRotY =
      -0.38 +
      hero * 1.15 +
      terroir * Math.PI * 2.25 +
      catalog * Math.PI * 1.6 +
      s.pointerX * 0.22 +
      Math.sin(elapsed * 0.35) * 0.08;

    const targetRotZ =
      -0.06 +
      Math.sin(terroir * Math.PI * 2) * 0.24 -
      hero * 0.12 +
      catalog * 0.16 -
      s.pointerX * 0.06;

    const targetRotX =
      0.04 +
      Math.sin(terroir * Math.PI) * 0.16 +
      s.pointerY * 0.08 +
      velocityTilt;

    inner.rotation.y = THREE.MathUtils.damp(inner.rotation.y, targetRotY, 4.0, dt);
    inner.rotation.z = THREE.MathUtils.damp(inner.rotation.z, targetRotZ, 4.0, dt);
    inner.rotation.x = THREE.MathUtils.damp(inner.rotation.x, targetRotX, 4.0, dt);

    // Subtle camera breathing & depth modulation
    const camZ = 5.4 - terroir * 0.55 + catalog * 0.45;
    const camX = s.pointerX * 0.16;
    const camY = 0.12 - s.pointerY * 0.12;
    state.camera.position.x = THREE.MathUtils.damp(state.camera.position.x, camX, 3.2, dt);
    state.camera.position.y = THREE.MathUtils.damp(state.camera.position.y, camY, 3.2, dt);
    state.camera.position.z = THREE.MathUtils.damp(state.camera.position.z, camZ, 3.2, dt);
    targetVec.set(0, 0, 0);
    state.camera.lookAt(targetVec);

    // Warm rim light shifts subtly between gold (white), blush (rose), and deep ruby (red)
    if (rimLightRef.current) {
      rimLightRef.current.color.lerp(rimColors[s.activeCategory], dt * 3);
    }
  });

  return (
    <>
      {/* Warm luxury editorial studio lighting */}
      <ambientLight intensity={0.48} color="#FFF7EA" />
      <directionalLight
        position={[4.5, 6.5, 5.5]}
        intensity={2.1}
        color="#FFF3DE"
        castShadow
      />
      <directionalLight
        position={[-5, 2.5, -3.5]}
        intensity={1.15}
        color="#F0D3B2"
      />
      <pointLight
        ref={rimLightRef}
        position={[-2.6, 1.4, 2.8]}
        intensity={2.6}
        distance={12}
        color="#C96873"
      />
      <spotLight
        position={[0.5, 6, 2]}
        angle={0.45}
        penumbra={0.9}
        intensity={1.3}
        color="#FFF8EC"
      />

      {/* Procedural studio HDR environment — works offline with crisp bottle glass reflections */}
      <Environment resolution={256} frames={1}>
        <Lightformer
          form="rect"
          intensity={2.6}
          color="#FFF7E8"
          position={[4, 2, 4]}
          rotation={[0, -Math.PI / 4, 0]}
          scale={[2.2, 8, 1]}
        />
        <Lightformer
          form="rect"
          intensity={1.9}
          color="#F7E3C6"
          position={[-4.5, 1.5, 3]}
          rotation={[0, Math.PI / 3, 0]}
          scale={[1.8, 7.5, 1]}
        />
        <Lightformer
          form="ring"
          intensity={1.2}
          color="#E7C89E"
          position={[0, 5, -2]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={[5, 5, 1]}
        />
        <Lightformer
          form="rect"
          intensity={1.1}
          color="#6D1E2C"
          position={[0, -3.5, 1]}
          rotation={[-Math.PI / 2, 0, 0]}
          scale={[10, 10, 1]}
        />
      </Environment>

      <group ref={rigRef} position={[0, -0.04, 0]} scale={11.4}>
        <group ref={bottleInnerRef}>
          <primitive object={bottleObject} />
        </group>
      </group>

      <ContactShadows
        position={[0, -1.95, 0]}
        opacity={0.28}
        scale={7.5}
        blur={2.4}
        far={4.2}
        color="#3B1018"
      />
    </>
  );
}

useGLTF.preload(MODEL_PATH);

export function Scene3D({ scrollStateRef }: Scene3DProps) {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-10 pointer-events-none select-none"
    >
      <CanvasErrorBoundary>
        <Canvas
          dpr={[1, 2]}
          camera={{ position: [0, 0.12, 5.4], fov: 35, near: 0.1, far: 50 }}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: 'high-performance',
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.08,
          }}
        >
          <Suspense fallback={null}>
            <WineBottleRig scrollStateRef={scrollStateRef} />
          </Suspense>
        </Canvas>
      </CanvasErrorBoundary>
    </div>
  );
}
