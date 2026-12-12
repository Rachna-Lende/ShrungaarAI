'use client';

import { Suspense, useRef, useState, useCallback, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import {
  OrbitControls,
  Environment,
  useGLTF,
  PerspectiveCamera,
  ContactShadows,
  Loader,
} from '@react-three/drei';
import * as THREE from 'three';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import type { StudioState } from '@/lib/studio-store';

// ── Camera preset positions ───────────────────────────────────────────────
export type CameraPreset = 'fullBody' | 'upperBody' | 'faceDetail';

const CAMERA_PRESETS: Record<CameraPreset, {
  position: [number, number, number];
  target: [number, number, number];
  fov: number;
}> = {
  // Model is Mixamo-rigged, 1.66m tall, feet at y=0, head top at y≈1.66
  // T-pose arm span ~1.6m wide; wider fov and closer Z frames the full figure
  fullBody:   { position: [0, 0.83, 2.2],  target: [0, 0.83, 0], fov: 55 },
  upperBody:  { position: [0, 1.35, 1.2],  target: [0, 1.35, 0], fov: 42 },
  faceDetail: { position: [0, 1.55, 0.6],  target: [0, 1.55, 0], fov: 30 },
};

// ── Asset paths ───────────────────────────────────────────────────────────
// Local paths are served from /public/models/ once Vercel deploys the binary.
// The CDN fallback (raw.githubusercontent.com) works immediately from GitHub.
const GITHUB_RAW = 'https://raw.githubusercontent.com/Rachna-Lende/ShrungaarAI/master/public';

const MODEL_PATHS = {
  baseMesh:  `${GITHUB_RAW}/models/shrungaar-base.glb`,
  // Garments — slot-based, one active at a time:
  garments: {
    banarasi_bridal:    '/models/garments/banarasi-bridal.glb',
    kanjeevaram_silk:   '/models/garments/kanjeevaram-silk.glb',
    paithani_maharashtrian: '/models/garments/paithani-nauvari.glb',
    bridal_red_lehenga: '/models/garments/bridal-lehenga-red.glb',
    pink_sangeet_lehenga: '/models/garments/sangeet-lehenga-pink.glb',
    emerald_reception_lehenga: '/models/garments/reception-lehenga-emerald.glb',
    floorlength_anarkali: '/models/garments/anarkali-floor.glb',
    straight_cut_suit:  '/models/garments/straight-suit.glb',
    ball_gown:          '/models/garments/ball-gown.glb',
  } as Record<string, string>,
  // Jewellery — independent meshes, multiple active simultaneously:
  jewellery: {
    kundan_choker:      '/models/jewellery/kundan-choker.glb',
    temple_necklace:    '/models/jewellery/temple-necklace.glb',
    rani_haar:          '/models/jewellery/rani-haar.glb',
    jhumka_classic:     '/models/jewellery/jhumka-classic.glb',
    chandbali:          '/models/jewellery/chandbali.glb',
    maangtikka_simple:  '/models/jewellery/maangtikka-simple.glb',
    matha_patti:        '/models/jewellery/matha-patti.glb',
    gold_bangles:       '/models/jewellery/gold-bangles.glb',
    kamarbandh:         '/models/jewellery/kamarbandh.glb',
    payal_simple:       '/models/jewellery/payal.glb',
  } as Record<string, string>,
};

// ── Asset readiness check ─────────────────────────────────────────────────
// Returns true once real GLB files have been placed in /public/models/
async function checkAssetReady(path: string): Promise<boolean> {
  try {
    const res = await fetch(path, { method: 'HEAD' });
    return res.ok;
  } catch { return false; }
}

// ── Morph target names expected from the base GLB ─────────────────────────
// These correspond to shape keys exported from Blender.
// The Blender export script (scripts/blender/export-base-mesh.py) names them.
export const MORPH_TARGETS = {
  // Face
  faceRound:        'face_round',
  faceOval:         'face_oval',
  faceSquare:       'face_square',
  faceHeart:        'face_heart',
  eyesLarger:       'eyes_larger',
  eyesAlmond:       'eyes_almond',
  noseNarrow:       'nose_narrow',
  noseBroad:        'nose_broad',
  lipsFuller:       'lips_fuller',
  lipsThin:         'lips_thin',
  cheeksHigh:       'cheeks_high',
  jawWide:          'jaw_wide',
  // Body
  heightTaller:     'height_taller',
  heightShorter:    'height_shorter',
  shouldersBroad:   'shoulders_broad',
  shouldersNarrow:  'shoulders_narrow',
  waistNarrow:      'waist_narrow',
  waistWide:        'waist_wide',
  hipsWider:        'hips_wider',
  hipsNarrow:       'hips_narrow',
  bustLarger:       'bust_larger',
  legsLonger:       'legs_longer',
};

// ── GLB Garment component ─────────────────────────────────────────────────
function GarmentMesh({
  path,
  colors,
}: {
  path: string;
  colors: Record<string, string>;
}) {
  const { scene } = useGLTF(path);
  const cloned = scene.clone(true);

  // Apply colour overrides to named material slots
  cloned.traverse(child => {
    if (child instanceof THREE.Mesh && child.material) {
      const mat = child.material as THREE.MeshStandardMaterial;
      const slot = child.userData.colorSlot as string | undefined;
      if (slot && colors[slot]) {
        const color = new THREE.Color(colors[slot]);
        mat.color = color;
        mat.needsUpdate = true;
      }
    }
  });

  return <primitive object={cloned} />;
}

// ── GLB Jewellery component ───────────────────────────────────────────────
function JewelleryMesh({
  path,
  metalColor,
  stoneColor,
}: {
  path: string;
  metalColor: string;
  stoneColor: string;
}) {
  const { scene } = useGLTF(path);
  const cloned = scene.clone(true);

  cloned.traverse(child => {
    if (child instanceof THREE.Mesh && child.material) {
      const mat = child.material as THREE.MeshStandardMaterial;
      if (child.userData.material === 'metal') {
        mat.color = new THREE.Color(metalColor);
        mat.roughness = 0.1;
        mat.metalness = 0.95;
        mat.needsUpdate = true;
      } else if (child.userData.material === 'stone') {
        mat.color = new THREE.Color(stoneColor);
        mat.roughness = 0.05;
        mat.metalness = 0;
        mat.needsUpdate = true;
      }
    }
  });

  return <primitive object={cloned} />;
}

// ── Base mesh — realistic human model ─────────────────────────────────────
// Loads the Mixamo-rigged female GLB.  Applies a skin-tone colour multiplier
// over the diffuse texture so the same geometry works for all skin tones.
function BaseMesh({
  path,
  skinHex,
  morphValues,
}: {
  path: string;
  skinHex: string;
  morphValues: Record<string, number>;
}) {
  const { scene } = useGLTF(path);

  // Clone so multiple instances / HMR don't share the same mutated material
  const cloned = scene.clone(true);

  useEffect(() => {
    cloned.traverse(child => {
      if (child instanceof THREE.SkinnedMesh || child instanceof THREE.Mesh) {
        const mats = Array.isArray(child.material) ? child.material : [child.material];
        mats.forEach(mat => {
          if (mat instanceof THREE.MeshStandardMaterial) {
            if (!mat.map) {
              // Tint only untextured materials with the skin color
              const tint = new THREE.Color(skinHex);
              const neutral = new THREE.Color('#E8C9A0');
              mat.color = neutral.clone().lerp(tint, 0.45);
            } else {
              // Reset textured materials to white so the texture shows naturally
              mat.color.set('#ffffff');
            }
            mat.needsUpdate = true;
          }
        });
        // Morph targets
        if (child instanceof THREE.SkinnedMesh &&
            child.morphTargetDictionary && child.morphTargetInfluences) {
          Object.entries(morphValues).forEach(([key, value]) => {
            const idx = child.morphTargetDictionary![key];
            if (idx !== undefined) child.morphTargetInfluences![idx] = value;
          });
        }
      }
    });
  }, [cloned, skinHex, morphValues]);

  return <primitive object={cloned} />;
}

// ── Camera controller ─────────────────────────────────────────────────────
function CameraRig({
  preset,
  controlsRef,
}: {
  preset: CameraPreset;
  controlsRef: React.RefObject<OrbitControlsImpl | null>;
}) {
  const { camera } = useThree();
  const target = CAMERA_PRESETS[preset];

  useEffect(() => {
    const cam = camera as THREE.PerspectiveCamera;
    cam.fov = target.fov;
    cam.updateProjectionMatrix();

    const pos = new THREE.Vector3(...target.position);
    const tgt = new THREE.Vector3(...target.target);

    // Smooth transition
    const start = camera.position.clone();
    const startTarget = controlsRef.current
      ? controlsRef.current.target.clone()
      : tgt.clone();

    let t = 0;
    const duration = 0.6; // seconds
    let last = performance.now();

    const animate = () => {
      const now = performance.now();
      t += (now - last) / 1000 / duration;
      last = now;
      if (t >= 1) {
        camera.position.copy(pos);
        if (controlsRef.current) controlsRef.current.target.copy(tgt);
        return;
      }
      const ease = t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
      camera.position.lerpVectors(start, pos, ease);
      if (controlsRef.current) {
        controlsRef.current.target.lerpVectors(startTarget, tgt, ease);
        controlsRef.current.update();
      }
      requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [preset]);

  return null;
}

// ── Asset-not-ready screen ────────────────────────────────────────────────
function AssetRequiredOverlay() {
  return (
    <div className="asset-overlay">
      <div className="asset-overlay-inner">
        <div className="asset-overlay-icon">◈</div>
        <h2 className="asset-overlay-title">3D Assets Pending</h2>
        <p className="asset-overlay-body">
          The realistic Indian female model and garments are being prepared in
          Blender using the MPFB character generator. See{' '}
          <code>/asset-pipeline/PIPELINE.md</code> for the production workflow.
        </p>
        <div className="asset-overlay-steps">
          <div className="asset-step asset-step-done">
            <span className="asset-step-num">1</span>
            Three.js viewer infrastructure
          </div>
          <div className="asset-step asset-step-done">
            <span className="asset-step-num">2</span>
            Morph target system ready
          </div>
          <div className="asset-step asset-step-done">
            <span className="asset-step-num">3</span>
            Material colour replacement ready
          </div>
          <div className="asset-step asset-step-done">
            <span className="asset-step-num">4</span>
            Blender export scripts written
          </div>
          <div className="asset-step">
            <span className="asset-step-num">5</span>
            Base mesh GLB — run <code>scripts/blender/export-base-mesh.py</code>
          </div>
          <div className="asset-step">
            <span className="asset-step-num">6</span>
            Garment GLBs — run <code>scripts/blender/export-garments.py</code>
          </div>
          <div className="asset-step">
            <span className="asset-step-num">7</span>
            Jewellery GLBs — run <code>scripts/blender/export-jewellery.py</code>
          </div>
        </div>
        <a
          href="/asset-pipeline/PIPELINE.md"
          className="btn-gold asset-overlay-btn"
          target="_blank"
        >
          View Asset Pipeline
        </a>
      </div>
    </div>
  );
}

// ── Main viewer component ─────────────────────────────────────────────────
interface ModelViewerProps {
  store: Pick<StudioState,
    'model' | 'garment' | 'jewellery'
  >;
  cameraPreset?: CameraPreset;
  onPresetChange?: (p: CameraPreset) => void;
  baseModelReady?: boolean; // set true once /public/models/shrungaar-base.glb exists
}

export default function ModelViewer({
  store,
  cameraPreset = 'fullBody',
  onPresetChange,
  baseModelReady = false,
}: ModelViewerProps) {
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const [preset, setPreset] = useState<CameraPreset>(cameraPreset);

  const switchPreset = (p: CameraPreset) => {
    setPreset(p);
    onPresetChange?.(p);
  };

  if (!baseModelReady) {
    return <AssetRequiredOverlay />;
  }

  const morphValues: Record<string, number> = {};
  // morph target values would come from store.model.morphTargets when implemented

  return (
    <div className="viewer-wrapper">
      {/* Camera preset controls */}
      <div className="viewer-camera-controls">
        <button
          className={`viewer-cam-btn${preset === 'faceDetail' ? ' active' : ''}`}
          onClick={() => switchPreset('faceDetail')}
          title="Face close-up"
        >Face</button>
        <button
          className={`viewer-cam-btn${preset === 'upperBody' ? ' active' : ''}`}
          onClick={() => switchPreset('upperBody')}
          title="Upper body"
        >Upper</button>
        <button
          className={`viewer-cam-btn${preset === 'fullBody' ? ' active' : ''}`}
          onClick={() => switchPreset('fullBody')}
          title="Full body"
        >Full</button>
      </div>

      <Canvas
        shadows
        gl={{
          antialias: true,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.1,
        }}
        style={{ width: '100%', height: '100%', background: '#1A0F1E' }}
      >
        <PerspectiveCamera
          makeDefault
          position={CAMERA_PRESETS[preset].position}
          fov={CAMERA_PRESETS[preset].fov}
          near={0.1}
          far={20}
        />

        <CameraRig preset={preset} controlsRef={controlsRef} />

        {/* Lighting — high fashion editorial: soft key, warm fill, gold rim */}
        <ambientLight intensity={0.55} color="#FFF5EC" />
        <directionalLight
          position={[1.5, 3.5, 2.5]}
          intensity={1.4}
          castShadow
          shadow-mapSize={[2048, 2048]}
          color="#FFFAF5"
        />
        {/* Warm golden fill from left */}
        <directionalLight position={[-2.5, 2.5, 1]} intensity={0.5} color="#FFD580" />
        {/* Cool blue rim/hair light from behind */}
        <directionalLight position={[0, 2.5, -3]} intensity={0.35} color="#C8D8FF" />
        {/* Soft upfill — simulates studio floor bounce */}
        <pointLight position={[0, 0.1, 1.2]} intensity={0.2} color="#FFE8C8" />

        <Environment preset="studio" />

        <Suspense fallback={null}>
          {/* Base human mesh */}
          <BaseMesh
            path={MODEL_PATHS.baseMesh}
            skinHex={store.model.skinHex}
            morphValues={morphValues}
          />

          {/* Active garment */}
          {store.garment && MODEL_PATHS.garments[store.garment.garmentId] && (
            <GarmentMesh
              path={MODEL_PATHS.garments[store.garment.garmentId]}
              colors={store.garment.colors}
            />
          )}

          {/* Active jewellery — multiple simultaneous */}
          {store.jewellery.necklaceId && MODEL_PATHS.jewellery[store.jewellery.necklaceId] && (
            <JewelleryMesh
              path={MODEL_PATHS.jewellery[store.jewellery.necklaceId]}
              metalColor={store.jewellery.necklaceColors.metal}
              stoneColor={store.jewellery.necklaceColors.stone}
            />
          )}
          {store.jewellery.earringId && MODEL_PATHS.jewellery[store.jewellery.earringId] && (
            <JewelleryMesh
              path={MODEL_PATHS.jewellery[store.jewellery.earringId]}
              metalColor={store.jewellery.earringColors.metal}
              stoneColor={store.jewellery.earringColors.stone}
            />
          )}
          {store.jewellery.maangtikkaId && MODEL_PATHS.jewellery[store.jewellery.maangtikkaId] && (
            <JewelleryMesh
              path={MODEL_PATHS.jewellery[store.jewellery.maangtikkaId]}
              metalColor={store.jewellery.necklaceColors.metal}
              stoneColor={store.jewellery.necklaceColors.stone}
            />
          )}
          {store.jewellery.banglesId && MODEL_PATHS.jewellery[store.jewellery.banglesId] && (
            <JewelleryMesh
              path={MODEL_PATHS.jewellery[store.jewellery.banglesId]}
              metalColor={store.jewellery.necklaceColors.metal}
              stoneColor={store.jewellery.necklaceColors.stone}
            />
          )}
          {store.jewellery.waistbeltId && MODEL_PATHS.jewellery[store.jewellery.waistbeltId] && (
            <JewelleryMesh
              path={MODEL_PATHS.jewellery[store.jewellery.waistbeltId]}
              metalColor={store.jewellery.necklaceColors.metal}
              stoneColor={store.jewellery.necklaceColors.stone}
            />
          )}
          {store.jewellery.payalId && MODEL_PATHS.jewellery[store.jewellery.payalId] && (
            <JewelleryMesh
              path={MODEL_PATHS.jewellery[store.jewellery.payalId]}
              metalColor="#C0C0C0"
              stoneColor="#C0C0C0"
            />
          )}
        </Suspense>

        {/* Ground shadow — model feet sit at y=0 */}
        <ContactShadows
          position={[0, -0.01, 0]}
          opacity={0.5}
          scale={3}
          blur={2.5}
          far={1.5}
          color="#2D1B2E"
        />

        <OrbitControls
          ref={controlsRef}
          target={CAMERA_PRESETS[preset].target}
          minDistance={0.4}
          maxDistance={5.0}
          minPolarAngle={Math.PI * 0.05}
          maxPolarAngle={Math.PI * 0.88}
          enablePan={false}
          dampingFactor={0.07}
          enableDamping
          rotateSpeed={0.6}
          zoomSpeed={0.8}
        />
      </Canvas>

      <Loader />
    </div>
  );
}
