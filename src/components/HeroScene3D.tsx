import { Component, ReactNode, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

const _camTargetPos = new THREE.Vector3();
const _lookAtTarget = new THREE.Vector3();
const _currentLookAt = new THREE.Vector3(0, 0, 0);

const isSoftwareGl = (() => {
  if (typeof document === 'undefined') return false;
  try {
    const gl = document.createElement('canvas').getContext('webgl2');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param));
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return false;
  }
})();

class WebGLErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  { hasError: boolean }
> {
  constructor(props: { fallback: ReactNode; children: ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function StudioEnvironment() {
  const { gl, scene } = useThree();

  useEffect(() => {
    const pmremGenerator = new THREE.PMREMGenerator(gl);
    const envTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;

    return () => {
      scene.environment = null;
      envTarget.dispose();
      pmremGenerator.dispose();
    };
  }, [gl, scene]);

  return null;
}

function createHelixCurve(radius: number, height: number, turns: number, phaseOffset: number) {
  const points: THREE.Vector3[] = [];
  const segments = 110;
  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    const angle = t * Math.PI * 2 * turns + phaseOffset;
    const y = (t - 0.5) * height;
    const r = radius + Math.sin(t * Math.PI) * 0.28;
    points.push(new THREE.Vector3(Math.cos(angle) * r, y, Math.sin(angle) * r));
  }
  return new THREE.CatmullRomCurve3(points);
}

function createParticleTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    grad.addColorStop(0, 'rgba(240, 206, 117, 1)');
    grad.addColorStop(0.4, 'rgba(200, 150, 46, 0.5)');
    grad.addColorStop(1, 'rgba(200, 150, 46, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 64, 64);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function ImmersiveEngineeringWorld({
  mouseRef,
  reducedMotion,
}: {
  mouseRef: React.MutableRefObject<{ x: number; y: number }>;
  reducedMotion: boolean;
}) {
  const rootGroupRef = useRef<THREE.Group>(null);
  const outerRingRef = useRef<THREE.Mesh>(null);
  const innerGimbalRef = useRef<THREE.Mesh>(null);
  const collarRingRef = useRef<THREE.Mesh>(null);
  const rotorGroupRef = useRef<THREE.Group>(null);
  const helixGroupRef = useRef<THREE.Group>(null);
  const crystalCoreRef = useRef<THREE.Mesh>(null);
  const lugMeshRef = useRef<THREE.InstancedMesh>(null);
  const orbitalRingGroupRef = useRef<THREE.Group>(null);
  const particlesRef = useRef<THREE.Points>(null);
  const smoothScrollRef = useRef(0);

  const materials = useMemo(() => {
    const brushedGold = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#D6A238'),
      metalness: 0.94,
      roughness: 0.16,
      clearcoat: 0.7,
      clearcoatRoughness: 0.12,
      anisotropy: 0.75,
    });

    const champagneGold = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#F0CE75'),
      metalness: 0.92,
      roughness: 0.13,
      clearcoat: 0.85,
      clearcoatRoughness: 0.08,
    });

    const navyAlloy = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#0E2C56'),
      metalness: 0.86,
      roughness: 0.25,
    });

    const deepSteel = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#091D3A'),
      metalness: 0.82,
      roughness: 0.32,
    });

    const sapphireCrystal = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#16427C'),
      emissive: new THREE.Color('#0B2447'),
      emissiveIntensity: 0.55,
      metalness: 0.16,
      roughness: 0.08,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
      transparent: true,
      opacity: 0.9,
    });

    const coreBeacon = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#F0CE75'),
      emissive: new THREE.Color('#E5BE5E'),
      emissiveIntensity: 1.55,
      metalness: 0.3,
      roughness: 0.2,
    });

    const architecturalRingMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#C8962E'),
      metalness: 0.88,
      roughness: 0.25,
      transparent: true,
      opacity: 0.42,
    });

    return {
      brushedGold,
      champagneGold,
      navyAlloy,
      deepSteel,
      sapphireCrystal,
      coreBeacon,
      architecturalRingMat,
    };
  }, []);

  const geometries = useMemo(() => {
    const outerStator = new THREE.TorusGeometry(2.55, 0.072, 24, 110);
    const innerGimbal = new THREE.TorusGeometry(1.98, 0.052, 24, 96);
    const collarRing = new THREE.TorusGeometry(1.42, 0.036, 18, 84);
    const horizonRing1 = new THREE.TorusGeometry(4.4, 0.018, 12, 128);
    const horizonRing2 = new THREE.TorusGeometry(6.2, 0.016, 12, 128);
    const horizonRing3 = new THREE.TorusGeometry(8.5, 0.014, 12, 140);

    const bladeShape = new THREE.Shape();
    bladeShape.moveTo(0, -0.045);
    bladeShape.lineTo(1.02, -0.022);
    bladeShape.lineTo(1.12, 0.035);
    bladeShape.lineTo(0.14, 0.058);
    bladeShape.closePath();

    const bladeGeo = new THREE.ExtrudeGeometry(bladeShape, {
      depth: 0.068,
      bevelEnabled: true,
      bevelThickness: 0.014,
      bevelSize: 0.014,
      bevelSegments: 2,
    });
    bladeGeo.center();

    const hubPoints = [
      new THREE.Vector2(0.0, -0.55),
      new THREE.Vector2(0.32, -0.55),
      new THREE.Vector2(0.42, -0.25),
      new THREE.Vector2(0.42, 0.25),
      new THREE.Vector2(0.32, 0.55),
      new THREE.Vector2(0.0, 0.55),
    ];
    const hubGeo = new THREE.LatheGeometry(hubPoints, 36);

    const helixA = new THREE.TubeGeometry(createHelixCurve(1.68, 2.8, 1.75, 0), 110, 0.024, 10, false);
    const helixB = new THREE.TubeGeometry(createHelixCurve(1.68, 2.8, 1.75, Math.PI), 110, 0.024, 10, false);

    const crystalGeo = new THREE.OctahedronGeometry(0.68, 0);
    const beaconGeo = new THREE.IcosahedronGeometry(0.26, 1);
    const lugGeo = new THREE.BoxGeometry(0.08, 0.16, 0.11);
    const nodeGeo = new THREE.SphereGeometry(0.09, 16, 16);

    const particleCount = 220;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const r = 2.6 + (i % 11) * 0.65;
      const theta = (i / particleCount) * Math.PI * 2 * 5.3;
      const ySpread = ((i % 23) / 22 - 0.5) * 9.5;
      positions[i * 3] = Math.cos(theta) * r;
      positions[i * 3 + 1] = ySpread;
      positions[i * 3 + 2] = Math.sin(theta) * r - 1.5;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    return {
      outerStator,
      innerGimbal,
      collarRing,
      horizonRing1,
      horizonRing2,
      horizonRing3,
      bladeGeo,
      hubGeo,
      helixA,
      helixB,
      crystalGeo,
      beaconGeo,
      lugGeo,
      nodeGeo,
      particleGeo,
    };
  }, []);

  const particleTexture = useMemo(() => createParticleTexture(), []);

  useEffect(() => {
    if (!lugMeshRef.current) return;
    const dummy = new THREE.Object3D();
    const count = 28;
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2;
      dummy.position.set(Math.cos(angle) * 2.55, Math.sin(angle) * 2.55, 0);
      dummy.rotation.set(0, 0, angle);
      dummy.updateMatrix();
      lugMeshRef.current.setMatrixAt(i, dummy.matrix);
    }
    lugMeshRef.current.instanceMatrix.needsUpdate = true;
    lugMeshRef.current.computeBoundingSphere();
  }, []);

  useEffect(() => {
    return () => {
      Object.values(materials).forEach((m) => m.dispose());
      Object.values(geometries).forEach((g) => g.dispose());
      particleTexture.dispose();
    };
  }, [materials, geometries, particleTexture]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const maxScroll = Math.max(
      document.documentElement.scrollHeight - window.innerHeight,
      1
    );
    const targetScroll = Math.min(Math.max(window.scrollY / maxScroll, 0), 1);
    smoothScrollRef.current = THREE.MathUtils.damp(
      smoothScrollRef.current,
      targetScroll,
      5.5,
      dt
    );
    const s = smoothScrollRef.current;
    const mouse = mouseRef.current;
    const motionScale = reducedMotion ? 0 : 1;

    // 1. Choreographed Scroll Camera Flight Path through the 3D World
    // Chapter 1 (s=0): Monumental turbine framed slightly right of Hero copy
    // Chapter 2 (s=0.35): Sweeping lateral flyby & close inspection
    // Chapter 3 (s=0.7): Elevated panoramic industrial orbital angle
    // Chapter 4 (s=1.0): Grand wide perspective behind conversion finale
    const camX =
      THREE.MathUtils.lerp(-1.45, 1.8, Math.sin(s * Math.PI * 1.15)) +
      mouse.x * 0.45 * motionScale;
    const camY =
      THREE.MathUtils.lerp(0.35, 1.85, s) -
      Math.sin(s * Math.PI) * 0.6 +
      mouse.y * 0.3 * motionScale;
    const camZ =
      7.4 - Math.sin(s * Math.PI) * 2.25 + s * 1.1;

    _camTargetPos.set(camX, camY, camZ);
    state.camera.position.lerp(_camTargetPos, 1 - Math.exp(-5 * dt));

    const lookX = THREE.MathUtils.lerp(-1.15, 0.0, Math.min(s * 2.4, 1));
    const lookY = THREE.MathUtils.lerp(0.05, -0.35, s);
    _lookAtTarget.set(lookX, lookY, 0);
    _currentLookAt.lerp(_lookAtTarget, 1 - Math.exp(-5 * dt));
    state.camera.lookAt(_currentLookAt);

    // 2. Sculpture Scroll-Driven Assembly Explosion & Rotation
    if (rootGroupRef.current) {
      const targetRotY = s * Math.PI * 1.65 + mouse.x * 0.25 * motionScale;
      const targetRotX = -mouse.y * 0.16 * motionScale + Math.sin(s * Math.PI) * 0.28;
      rootGroupRef.current.rotation.y = THREE.MathUtils.damp(
        rootGroupRef.current.rotation.y,
        targetRotY,
        4.5,
        dt
      );
      rootGroupRef.current.rotation.x = THREE.MathUtils.damp(
        rootGroupRef.current.rotation.x,
        targetRotX,
        4.5,
        dt
      );
    }

    if (outerRingRef.current) {
      outerRingRef.current.rotation.z += dt * 0.12 * motionScale;
      outerRingRef.current.rotation.x = THREE.MathUtils.damp(
        outerRingRef.current.rotation.x,
        0.38 + s * 1.15,
        4.5,
        dt
      );
      const outerScale = 1 + Math.sin(s * Math.PI) * 0.16;
      outerRingRef.current.scale.setScalar(
        THREE.MathUtils.damp(outerRingRef.current.scale.x, outerScale, 4.5, dt)
      );
    }

    if (innerGimbalRef.current) {
      innerGimbalRef.current.rotation.y -= dt * 0.24 * motionScale;
      innerGimbalRef.current.rotation.z = THREE.MathUtils.damp(
        innerGimbalRef.current.rotation.z,
        -0.55 - s * 1.45,
        4.5,
        dt
      );
      const innerZ = Math.sin(s * Math.PI) * 0.85;
      innerGimbalRef.current.position.z = THREE.MathUtils.damp(
        innerGimbalRef.current.position.z,
        innerZ,
        4.5,
        dt
      );
    }

    if (collarRingRef.current) {
      const collarZ = -Math.sin(s * Math.PI) * 0.95;
      collarRingRef.current.position.z = THREE.MathUtils.damp(
        collarRingRef.current.position.z,
        collarZ,
        4.5,
        dt
      );
      collarRingRef.current.rotation.y += dt * 0.18 * motionScale;
    }

    if (rotorGroupRef.current) {
      rotorGroupRef.current.rotation.y += dt * (0.38 + s * 1.4) * motionScale;
      const rotorY = Math.sin(s * Math.PI * 2) * 0.45;
      rotorGroupRef.current.position.y = THREE.MathUtils.damp(
        rotorGroupRef.current.position.y,
        rotorY,
        4.5,
        dt
      );
    }

    if (helixGroupRef.current) {
      helixGroupRef.current.rotation.y -= dt * 0.2 * motionScale;
      const spread = 1 + Math.sin(s * Math.PI) * 0.42;
      helixGroupRef.current.scale.set(
        THREE.MathUtils.damp(helixGroupRef.current.scale.x, spread, 4.5, dt),
        1 + s * 0.25,
        THREE.MathUtils.damp(helixGroupRef.current.scale.z, spread, 4.5, dt)
      );
    }

    if (crystalCoreRef.current) {
      crystalCoreRef.current.rotation.y += dt * 0.32 * motionScale;
      crystalCoreRef.current.rotation.z += dt * 0.15 * motionScale;
    }

    if (orbitalRingGroupRef.current) {
      orbitalRingGroupRef.current.rotation.z = s * 0.65;
      orbitalRingGroupRef.current.position.y = -2.85 + s * 0.6;
    }

    if (particlesRef.current) {
      particlesRef.current.rotation.y = s * 0.85 + state.clock.elapsedTime * 0.035 * motionScale;
    }
  });

  const blades = useMemo(() => Array.from({ length: 14 }, (_, i) => i), []);

  return (
    <>
      <fogExp2 attach="fog" args={['#07172E', 0.048]} />

      <group ref={rootGroupRef} position={[0, 0, 0]}>
        {/* Outer Precision Stator Ring + 28 Instanced Calibration Lugs */}
        <group rotation={[0.38, 0.15, 0]}>
          <mesh ref={outerRingRef} geometry={geometries.outerStator} material={materials.brushedGold}>
            <instancedMesh
              ref={lugMeshRef}
              args={[geometries.lugGeo, materials.navyAlloy, 28]}
            />
          </mesh>
        </group>

        {/* Counter-Rotating Gyroscopic Gimbal Ring */}
        <mesh
          ref={innerGimbalRef}
          geometry={geometries.innerGimbal}
          material={materials.champagneGold}
          rotation={[0.95, 0.2, -0.55]}
        >
          <mesh geometry={geometries.nodeGeo} material={materials.champagneGold} position={[1.98, 0, 0]} />
          <mesh geometry={geometries.nodeGeo} material={materials.champagneGold} position={[-1.98, 0, 0]} />
          <mesh geometry={geometries.nodeGeo} material={materials.champagneGold} position={[0, 1.98, 0]} />
          <mesh geometry={geometries.nodeGeo} material={materials.champagneGold} position={[0, -1.98, 0]} />
        </mesh>

        {/* Secondary Structural Collar */}
        <mesh
          ref={collarRingRef}
          geometry={geometries.collarRing}
          material={materials.navyAlloy}
          rotation={[Math.PI / 2, 0, 0]}
        />

        {/* Helical Energy Conduit Coils */}
        <group ref={helixGroupRef}>
          <mesh geometry={geometries.helixA} material={materials.champagneGold} />
          <mesh geometry={geometries.helixB} material={materials.brushedGold} />
        </group>

        {/* Radial Precision Turbine Rotor Blades & Hub */}
        <group ref={rotorGroupRef} rotation={[0.25, 0, 0.12]}>
          <mesh geometry={geometries.hubGeo} material={materials.deepSteel} />
          {blades.map((index) => {
            const angle = (index / blades.length) * Math.PI * 2;
            return (
              <group key={index} rotation={[0, angle, 0]}>
                <mesh
                  geometry={geometries.bladeGeo}
                  material={index % 2 === 0 ? materials.brushedGold : materials.navyAlloy}
                  position={[0.88, 0, 0]}
                  rotation={[0.48, 0, 0]}
                />
              </group>
            );
          })}
        </group>

        {/* Deep-Blue Sapphire Crystal Core + Warm Energy Beacon */}
        <mesh
          ref={crystalCoreRef}
          geometry={geometries.crystalGeo}
          material={materials.sapphireCrystal}
        />
        <mesh geometry={geometries.beaconGeo} material={materials.coreBeacon} />
      </group>

      {/* Architectural Horizon Rings anchored beneath the 3D World */}
      <group ref={orbitalRingGroupRef} position={[0, -2.85, 0]} rotation={[Math.PI / 2 - 0.12, 0, 0]}>
        <mesh geometry={geometries.horizonRing1} material={materials.architecturalRingMat} />
        <mesh geometry={geometries.horizonRing2} material={materials.architecturalRingMat} />
        <mesh geometry={geometries.horizonRing3} material={materials.architecturalRingMat} />
      </group>

      {/* Depth-Layered Spatial Field Particles */}
      <points ref={particlesRef} geometry={geometries.particleGeo}>
        <pointsMaterial
          map={particleTexture}
          size={0.16}
          transparent
          opacity={0.78}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </>
  );
}

function EngineeringBackdropFallback() {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none bg-[#07172E] architectural-grid-dark opacity-80" />
  );
}

export function HeroScene3D() {
  const mouseRef = useRef({ x: 0, y: 0 });
  const [contextLost, setContextLost] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);

    const handlePointerMove = (e: PointerEvent) => {
      mouseRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouseRef.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => {
      mq.removeEventListener('change', onChange);
      window.removeEventListener('pointermove', handlePointerMove);
    };
  }, []);

  if (contextLost) {
    return <EngineeringBackdropFallback />;
  }

  return (
    <WebGLErrorBoundary fallback={<EngineeringBackdropFallback />}>
      <div
        aria-hidden="true"
        className="fixed inset-0 z-0 pointer-events-none bg-[#07172E]"
      >
        <Canvas
          dpr={isSoftwareGl ? 1 : [1, 2]}
          camera={{ position: [-1.45, 0.35, 7.4], fov: 44, near: 0.1, far: 100 }}
          gl={{
            antialias: !isSoftwareGl,
            alpha: false,
            powerPreference: 'high-performance',
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.18,
          }}
          onCreated={({ gl, scene }) => {
            gl.outputColorSpace = THREE.SRGBColorSpace;
            scene.background = new THREE.Color('#07172E');
            const dom = gl.domElement;
            dom.addEventListener('webglcontextlost', (e) => {
              e.preventDefault();
              setContextLost(true);
            });
            dom.addEventListener('webglcontextrestored', () => {
              setContextLost(false);
            });
          }}
        >
          <StudioEnvironment />
          <hemisphereLight args={['#9BC8FF', '#07172E', 0.9]} />
          <directionalLight position={[6, 7, 6]} intensity={2.4} color="#FFF3D6" />
          <directionalLight position={[-6, -3, -4]} intensity={1.45} color="#4A8FE7" />
          <pointLight position={[0, 0, 2.5]} intensity={1.9} color="#F0CE75" distance={10} />
          <ImmersiveEngineeringWorld mouseRef={mouseRef} reducedMotion={reducedMotion} />
        </Canvas>
        {/* Subtle edge vignette ensuring foreground text legibility across the whole scroll */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_65%_42%,transparent_18%,rgba(7,23,46,0.52)_85%)]" />
      </div>
    </WebGLErrorBoundary>
  );
}
