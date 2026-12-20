import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { RotateCcw, ZoomIn, ZoomOut, Eye, Sparkles } from 'lucide-react';

export const METAL_OPTIONS = [
  {
    id: 'champagne-gold',
    label: '18k Champagne Gold',
    swatch: '#C6A16B',
    color: 0xc6a16b,
    metalness: 0.96,
    roughness: 0.14
  },
  {
    id: 'rose-gold',
    label: '18k Rose Gold',
    swatch: '#C98A7E',
    color: 0xd18f82,
    metalness: 0.95,
    roughness: 0.15
  },
  {
    id: 'platinum',
    label: 'Satin Platinum',
    swatch: '#D9DDE3',
    color: 0xe3e6ec,
    metalness: 0.97,
    roughness: 0.13
  }
];

export const STONE_OPTIONS = [
  {
    id: 'diamond',
    label: 'White Diamond',
    swatch: '#F3F7FF',
    color: 0xf4f8ff,
    attenuation: 0xffffff,
    ior: 2.417,
    transmission: 0.9,
    roughness: 0.015,
    emissive: 0x10151f
  },
  {
    id: 'emerald',
    label: 'Deep Emerald',
    swatch: '#1F6E4B',
    color: 0x1e7d52,
    attenuation: 0x0e4d31,
    ior: 1.58,
    transmission: 0.74,
    roughness: 0.035,
    emissive: 0x051c12
  },
  {
    id: 'ruby',
    label: 'Burgundy Ruby',
    swatch: '#7A1C32',
    color: 0x8f1d38,
    attenuation: 0x520a1c,
    ior: 1.77,
    transmission: 0.76,
    roughness: 0.035,
    emissive: 0x1f040b
  },
  {
    id: 'sapphire',
    label: 'Royal Sapphire',
    swatch: '#23427C',
    color: 0x224991,
    attenuation: 0x102857,
    ior: 1.77,
    transmission: 0.78,
    roughness: 0.03,
    emissive: 0x071126
  }
];

export const LIGHTING_MOODS = [
  {
    id: 'warm-atelier',
    label: 'Warm Atelier',
    keyColor: 0xffe4b8,
    keyIntensity: 2.75,
    fillColor: 0xf6e6ef,
    fillIntensity: 1.15,
    rimColor: 0xffcf87,
    rimIntensity: 15,
    exposure: 1.2,
    backdropClass: 'mood-warm-atelier'
  },
  {
    id: 'gallery-daylight',
    label: 'Gallery Daylight',
    keyColor: 0xffffff,
    keyIntensity: 3.1,
    fillColor: 0xe6effa,
    fillIntensity: 1.45,
    rimColor: 0xfff5e4,
    rimIntensity: 12,
    exposure: 1.28,
    backdropClass: 'mood-gallery-daylight'
  },
  {
    id: 'nocturne-rim',
    label: 'Nocturne Rim',
    keyColor: 0xffd7a3,
    keyIntensity: 2.15,
    fillColor: 0x733248,
    fillIntensity: 1.05,
    rimColor: 0xffb86c,
    rimIntensity: 20,
    exposure: 1.12,
    backdropClass: 'mood-nocturne-rim'
  }
];

const CAMERA_PRESETS = [
  { id: 'atelier', label: '3/4 Atelier', pos: [2.35, 1.78, 3.25], target: [0, 0.3, 0] },
  { id: 'crown', label: 'Crown View', pos: [0.0, 3.85, 0.68], target: [0, 0.35, 0] },
  { id: 'profile', label: 'Profile', pos: [3.9, 0.56, 0.16], target: [0, 0.24, 0] }
];

/**
 * Builds a faceted round brilliant-cut gemstone geometry (table, crown, girdle, pavilion).
 */
function createBrilliantStoneGeometry(radius = 0.36, segments = 16) {
  const tableRadius = radius * 0.56;
  const crownHeight = radius * 0.34;
  const girdleHalf = radius * 0.045;
  const pavilionDepth = radius * 0.88;

  const positions = [];

  const pushTri = (a, b, c) => {
    positions.push(a[0], a[1], a[2], b[0], b[1], b[2], c[0], c[1], c[2]);
  };

  const tableCenter = [0, crownHeight, 0];
  const culet = [0, -pavilionDepth, 0];

  for (let i = 0; i < segments; i++) {
    const a0 = (i / segments) * Math.PI * 2;
    const a1 = ((i + 1) / segments) * Math.PI * 2;

    const t0 = [Math.cos(a0) * tableRadius, crownHeight, Math.sin(a0) * tableRadius];
    const t1 = [Math.cos(a1) * tableRadius, crownHeight, Math.sin(a1) * tableRadius];

    const gTop0 = [Math.cos(a0) * radius, girdleHalf, Math.sin(a0) * radius];
    const gTop1 = [Math.cos(a1) * radius, girdleHalf, Math.sin(a1) * radius];

    const gBot0 = [Math.cos(a0) * radius, -girdleHalf, Math.sin(a0) * radius];
    const gBot1 = [Math.cos(a1) * radius, -girdleHalf, Math.sin(a1) * radius];

    pushTri(tableCenter, t1, t0);
    pushTri(t0, t1, gTop1);
    pushTri(t0, gTop1, gTop0);
    pushTri(gTop0, gTop1, gBot1);
    pushTri(gTop0, gBot1, gBot0);
    pushTri(gBot0, gBot1, culet);
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.computeVertexNormals();
  return geometry;
}

export default function AtelierRing() {
  const containerRef = useRef(null);
  const controlsRef = useRef(null);
  const cameraRef = useRef(null);
  const rendererRef = useRef(null);
  const metalMatRef = useRef(null);
  const stoneMatRef = useRef(null);
  const lightsRef = useRef(null);

  const reducedMotionRef = useRef(false);
  const autoRotateRef = useRef(true);
  const targetMetalRef = useRef(METAL_OPTIONS[0]);
  const targetStoneRef = useRef(STONE_OPTIONS[0]);
  const targetMoodRef = useRef(LIGHTING_MOODS[0]);
  const cameraGoalRef = useRef(null);
  const targetGoalRef = useRef(null);

  const [selectedMetal, setSelectedMetal] = useState(METAL_OPTIONS[0]);
  const [selectedStone, setSelectedStone] = useState(STONE_OPTIONS[0]);
  const [selectedMood, setSelectedMood] = useState(LIGHTING_MOODS[0]);
  const [autoRotate, setAutoRotate] = useState(() => {
    if (typeof window !== 'undefined' && window.matchMedia) {
      return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }
    return true;
  });
  const [activePreset, setActivePreset] = useState('atelier');
  const [hasInteracted, setHasInteracted] = useState(false);
  const [webglError, setWebglError] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined' && window.matchMedia) {
      const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
      reducedMotionRef.current = mq.matches;
    }
  }, []);

  useEffect(() => {
    autoRotateRef.current = autoRotate;
    if (controlsRef.current) {
      controlsRef.current.autoRotate = autoRotate;
    }
  }, [autoRotate]);

  useEffect(() => {
    targetMetalRef.current = selectedMetal;
  }, [selectedMetal]);

  useEffect(() => {
    targetStoneRef.current = selectedStone;
    if (stoneMatRef.current) {
      stoneMatRef.current.ior = selectedStone.ior;
    }
  }, [selectedStone]);

  useEffect(() => {
    targetMoodRef.current = selectedMood;
  }, [selectedMood]);

  useEffect(() => {
    const host = containerRef.current;
    if (!host) return;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance'
      });
    } catch {
      setWebglError(true);
      return;
    }
    rendererRef.current = renderer;

    const width = host.clientWidth || 640;
    const height = host.clientHeight || 500;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = targetMoodRef.current.exposure;
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    // Studio reflection environment for crisp precious metal & gemstone reflections
    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmrem.fromScene(roomEnv, 0.035);
    scene.environment = envTarget.texture;
    roomEnv.dispose();

    const camera = new THREE.PerspectiveCamera(31, width / height, 0.1, 100);
    camera.position.set(...CAMERA_PRESETS[0].pos);
    cameraRef.current = camera;

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.enablePan = false;
    controls.minDistance = 2.35;
    controls.maxDistance = 7.2;
    controls.minPolarAngle = 0.14;
    controls.maxPolarAngle = Math.PI * 0.72;
    controls.touches = {
      ONE: THREE.TOUCH.ROTATE,
      TWO: THREE.TOUCH.DOLLY_ROTATE
    };
    controls.target.set(...CAMERA_PRESETS[0].target);
    controls.autoRotate = autoRotateRef.current;
    controls.autoRotateSpeed = 0.95;
    controlsRef.current = controls;

    const onControlStart = () => {
      setHasInteracted(true);
      cameraGoalRef.current = null;
      targetGoalRef.current = null;
    };
    controls.addEventListener('start', onControlStart);

    // Luxury studio multi-point lighting + emerald hemisphere bounce + crown catch-lights
    const hemiLight = new THREE.HemisphereLight(0xfff6e8, 0x0d261e, 0.65);
    scene.add(hemiLight);

    const ambient = new THREE.AmbientLight(0xfff4e6, 0.35);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(targetMoodRef.current.keyColor, targetMoodRef.current.keyIntensity);
    keyLight.position.set(4.5, 6.2, 4.2);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(targetMoodRef.current.fillColor, targetMoodRef.current.fillIntensity);
    fillLight.position.set(-4.5, 2.5, 3.0);
    scene.add(fillLight);

    const rimLight = new THREE.PointLight(targetMoodRef.current.rimColor, targetMoodRef.current.rimIntensity, 18);
    rimLight.position.set(0.5, 2.8, -3.5);
    scene.add(rimLight);

    const crownSparkLight = new THREE.PointLight(0xffffff, 5.2, 7);
    crownSparkLight.position.set(0.95, 2.35, 1.45);
    scene.add(crownSparkLight);

    const warmGlintLight = new THREE.PointLight(0xe5c99a, 3.6, 8);
    warmGlintLight.position.set(-1.35, 1.9, 1.6);
    scene.add(warmGlintLight);

    lightsRef.current = { keyLight, fillLight, rimLight };

    // Materials
    const metalMaterial = new THREE.MeshPhysicalMaterial({
      color: targetMetalRef.current.color,
      metalness: targetMetalRef.current.metalness,
      roughness: targetMetalRef.current.roughness,
      clearcoat: 0.48,
      clearcoatRoughness: 0.08,
      envMapIntensity: 1.85
    });
    metalMatRef.current = metalMaterial;

    const stoneMaterial = new THREE.MeshPhysicalMaterial({
      color: targetStoneRef.current.color,
      attenuationColor: new THREE.Color(targetStoneRef.current.attenuation),
      attenuationDistance: 0.85,
      metalness: 0.0,
      roughness: targetStoneRef.current.roughness,
      transmission: targetStoneRef.current.transmission,
      thickness: 1.25,
      ior: targetStoneRef.current.ior,
      clearcoat: 1.0,
      clearcoatRoughness: 0.012,
      iridescence: 0.42,
      iridescenceIOR: 1.5,
      reflectivity: 1.0,
      envMapIntensity: 2.65,
      emissive: targetStoneRef.current.emissive,
      flatShading: true
    });
    stoneMatRef.current = stoneMaterial;

    const accentDiamondMaterial = new THREE.MeshPhysicalMaterial({
      color: 0xf7faff,
      metalness: 0.04,
      roughness: 0.012,
      transmission: 0.9,
      thickness: 0.34,
      ior: 2.417,
      clearcoat: 1.0,
      iridescence: 0.35,
      envMapIntensity: 2.65,
      flatShading: true
    });

    // Ring Assembly
    const ringGroup = new THREE.Group();
    scene.add(ringGroup);

    // 1. Sculpted comfort-fit shank
    const bandGeo = new THREE.TorusGeometry(0.96, 0.105, 44, 128);
    bandGeo.scale(1.0, 1.0, 0.84);
    ringGroup.add(new THREE.Mesh(bandGeo, metalMaterial));

    const innerRimGeo = new THREE.TorusGeometry(0.875, 0.028, 20, 100);
    ringGroup.add(new THREE.Mesh(innerRimGeo, metalMaterial));

    // 2. Cathedral shoulder arches
    const createShoulder = (sign) => {
      const curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(sign * 0.92, 0.25, 0),
        new THREE.Vector3(sign * 0.72, 0.76, 0),
        new THREE.Vector3(sign * 0.45, 1.04, 0)
      ]);
      return new THREE.Mesh(new THREE.TubeGeometry(curve, 32, 0.068, 16, false), metalMaterial);
    };
    ringGroup.add(createShoulder(1), createShoulder(-1));

    // 3. Under-gallery collet & halo seat
    const lowerColletGeo = new THREE.TorusGeometry(0.24, 0.028, 20, 64);
    lowerColletGeo.rotateX(Math.PI / 2);
    const lowerCollet = new THREE.Mesh(lowerColletGeo, metalMaterial);
    lowerCollet.position.y = 0.96;
    ringGroup.add(lowerCollet);

    const haloSeatGeo = new THREE.TorusGeometry(0.45, 0.042, 24, 72);
    haloSeatGeo.rotateX(Math.PI / 2);
    const haloSeat = new THREE.Mesh(haloSeatGeo, metalMaterial);
    haloSeat.position.y = 1.15;
    ringGroup.add(haloSeat);

    // 4. Six sculpted prongs
    const prongGeo = new THREE.CylinderGeometry(0.021, 0.032, 0.34, 16);
    const prongTipGeo = new THREE.SphereGeometry(0.024, 14, 14);
    for (let i = 0; i < 6; i++) {
      const angle = (i / 6) * Math.PI * 2 + Math.PI / 6;
      const prongPivot = new THREE.Group();
      prongPivot.position.set(Math.cos(angle) * 0.29, 1.11, Math.sin(angle) * 0.29);
      prongPivot.rotation.y = -angle;
      prongPivot.rotation.z = -0.28;

      const shaft = new THREE.Mesh(prongGeo, metalMaterial);
      const tip = new THREE.Mesh(prongTipGeo, metalMaterial);
      tip.position.y = 0.175;
      prongPivot.add(shaft, tip);
      ringGroup.add(prongPivot);
    }

    // 5. Center brilliant-cut gemstone
    const centerStone = new THREE.Mesh(createBrilliantStoneGeometry(0.34, 16), stoneMaterial);
    centerStone.position.y = 1.24;
    ringGroup.add(centerStone);

    // 6. Sixteen pavé halo stones & bead prongs
    const haloStoneGeo = createBrilliantStoneGeometry(0.056, 8);
    const beadProngGeo = new THREE.SphereGeometry(0.015, 10, 10);
    const haloCount = 16;
    for (let i = 0; i < haloCount; i++) {
      const angle = (i / haloCount) * Math.PI * 2;
      const microStone = new THREE.Mesh(haloStoneGeo, accentDiamondMaterial);
      microStone.position.set(Math.cos(angle) * 0.455, 1.185, Math.sin(angle) * 0.455);
      ringGroup.add(microStone);

      const beadAngle = angle + Math.PI / haloCount;
      const bead = new THREE.Mesh(beadProngGeo, metalMaterial);
      bead.position.set(Math.cos(beadAngle) * 0.465, 1.19, Math.sin(beadAngle) * 0.465);
      ringGroup.add(bead);
    }

    // 7. Shoulder pavé accents
    const shoulderStoneGeo = createBrilliantStoneGeometry(0.042, 8);
    [0.64, 0.77, 0.89].forEach((radiusDist, idx) => {
      const yPos = 0.92 - idx * 0.18;
      const tilt = 0.62 + idx * 0.24;
      [-1, 1].forEach((side) => {
        const sMesh = new THREE.Mesh(shoulderStoneGeo, accentDiamondMaterial);
        sMesh.position.set(side * radiusDist, yPos, 0);
        sMesh.rotation.z = -side * tilt;
        ringGroup.add(sMesh);
      });
    });

    // Dark emerald studio pedestal & concentric champagne gold hairline rings below
    const plinthDiscGeo = new THREE.CircleGeometry(1.62, 72);
    plinthDiscGeo.rotateX(-Math.PI / 2);
    const plinthDiscMat = new THREE.MeshStandardMaterial({
      color: 0x091f17,
      metalness: 0.32,
      roughness: 0.72,
      transparent: true,
      opacity: 0.9
    });
    const plinthDisc = new THREE.Mesh(plinthDiscGeo, plinthDiscMat);
    plinthDisc.position.y = -1.18;
    scene.add(plinthDisc);

    const plinthRingGeo = new THREE.RingGeometry(1.605, 1.635, 80);
    plinthRingGeo.rotateX(-Math.PI / 2);
    const plinthRingMat = new THREE.MeshBasicMaterial({
      color: 0xc6a16b,
      transparent: true,
      opacity: 0.42,
      side: THREE.DoubleSide
    });
    const plinthRing = new THREE.Mesh(plinthRingGeo, plinthRingMat);
    plinthRing.position.y = -1.175;
    scene.add(plinthRing);

    const innerPlinthRingGeo = new THREE.RingGeometry(1.06, 1.078, 72);
    innerPlinthRingGeo.rotateX(-Math.PI / 2);
    const innerPlinthRingMat = new THREE.MeshBasicMaterial({
      color: 0xe5c99a,
      transparent: true,
      opacity: 0.24,
      side: THREE.DoubleSide
    });
    const innerPlinthRing = new THREE.Mesh(innerPlinthRingGeo, innerPlinthRingMat);
    innerPlinthRing.position.y = -1.172;
    scene.add(innerPlinthRing);

    ringGroup.rotation.z = -0.05;

    // Reusable scratch colours for zero-allocation lerp
    const desiredMetalColor = new THREE.Color();
    const desiredStoneColor = new THREE.Color();
    const desiredAttenColor = new THREE.Color();
    const desiredEmissiveColor = new THREE.Color();
    const desiredKeyColor = new THREE.Color();
    const desiredFillColor = new THREE.Color();
    const desiredRimColor = new THREE.Color();

    let animationId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      animationId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();
      const lerpFactor = 0.085;

      // Smoothly interpolate metal finish
      const m = targetMetalRef.current;
      desiredMetalColor.setHex(m.color);
      metalMaterial.color.lerp(desiredMetalColor, lerpFactor);
      metalMaterial.metalness += (m.metalness - metalMaterial.metalness) * lerpFactor;
      metalMaterial.roughness += (m.roughness - metalMaterial.roughness) * lerpFactor;

      // Smoothly interpolate gemstone hue & refraction
      const s = targetStoneRef.current;
      desiredStoneColor.setHex(s.color);
      desiredAttenColor.setHex(s.attenuation);
      desiredEmissiveColor.setHex(s.emissive);
      stoneMaterial.color.lerp(desiredStoneColor, lerpFactor);
      stoneMaterial.attenuationColor.lerp(desiredAttenColor, lerpFactor);
      stoneMaterial.emissive.lerp(desiredEmissiveColor, lerpFactor);
      stoneMaterial.transmission += (s.transmission - stoneMaterial.transmission) * lerpFactor;
      stoneMaterial.roughness += (s.roughness - stoneMaterial.roughness) * lerpFactor;

      // Smoothly interpolate lighting mood
      const mood = targetMoodRef.current;
      desiredKeyColor.setHex(mood.keyColor);
      desiredFillColor.setHex(mood.fillColor);
      desiredRimColor.setHex(mood.rimColor);
      keyLight.color.lerp(desiredKeyColor, lerpFactor);
      fillLight.color.lerp(desiredFillColor, lerpFactor);
      rimLight.color.lerp(desiredRimColor, lerpFactor);
      keyLight.intensity += (mood.keyIntensity - keyLight.intensity) * lerpFactor;
      fillLight.intensity += (mood.fillIntensity - fillLight.intensity) * lerpFactor;
      rimLight.intensity += (mood.rimIntensity - rimLight.intensity) * lerpFactor;
      renderer.toneMappingExposure += (mood.exposure - renderer.toneMappingExposure) * lerpFactor;

      // Smoothly glide camera when a preset or zoom button is clicked
      if (cameraGoalRef.current && targetGoalRef.current) {
        camera.position.lerp(cameraGoalRef.current, 0.1);
        controls.target.lerp(targetGoalRef.current, 0.1);
        if (camera.position.distanceTo(cameraGoalRef.current) < 0.015) {
          cameraGoalRef.current = null;
          targetGoalRef.current = null;
        }
      }

      if (!reducedMotionRef.current) {
        ringGroup.position.y = Math.sin(elapsed * 1.1) * 0.022;
      }

      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      if (!host.clientWidth || !host.clientHeight) return;
      camera.aspect = host.clientWidth / host.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(host.clientWidth, host.clientHeight);
    };

    const observer = new ResizeObserver(handleResize);
    observer.observe(host);

    return () => {
      cancelAnimationFrame(animationId);
      observer.disconnect();
      controls.removeEventListener('start', onControlStart);
      controls.dispose();
      envTarget.dispose();
      pmrem.dispose();

      scene.traverse((obj) => {
        if (obj.geometry) obj.geometry.dispose();
        if (obj.material) {
          if (Array.isArray(obj.material)) {
            obj.material.forEach((mat) => mat.dispose());
          } else {
            obj.material.dispose();
          }
        }
      });

      renderer.dispose();
      if (renderer.domElement.parentNode === host) {
        host.removeChild(renderer.domElement);
      }
    };
  }, []);

  const applyPreset = (preset) => {
    setActivePreset(preset.id);
    setHasInteracted(true);
    if (reducedMotionRef.current && cameraRef.current && controlsRef.current) {
      cameraRef.current.position.set(...preset.pos);
      controlsRef.current.target.set(...preset.target);
      controlsRef.current.update();
      return;
    }
    cameraGoalRef.current = new THREE.Vector3(...preset.pos);
    targetGoalRef.current = new THREE.Vector3(...preset.target);
  };

  const adjustZoom = (factor) => {
    setHasInteracted(true);
    const camera = cameraRef.current;
    const controls = controlsRef.current;
    if (!camera || !controls) return;
    const basePos = cameraGoalRef.current ? cameraGoalRef.current.clone() : camera.position.clone();
    const targetPos = targetGoalRef.current ? targetGoalRef.current.clone() : controls.target.clone();
    const offset = basePos.sub(targetPos);
    const newLength = THREE.MathUtils.clamp(offset.length() * factor, 2.35, 7.2);
    offset.setLength(newLength);
    if (reducedMotionRef.current) {
      camera.position.copy(targetPos).add(offset);
      controls.update();
      return;
    }
    cameraGoalRef.current = targetPos.clone().add(offset);
    targetGoalRef.current = targetPos;
  };

  const resetView = () => {
    setAutoRotate(!reducedMotionRef.current);
    applyPreset(CAMERA_PRESETS[0]);
  };

  return (
    <div className="atelier-grid">
      <div className="atelier-viewport-card">
        <div className="atelier-stage-header">
          <span className="atelier-badge">
            <Sparkles size={13} />
            PROCEDURAL 3D STUDY · FLORAL HALO SOLITAIRE
          </span>
          <div className="atelier-camera-presets" role="group" aria-label="Camera angles">
            {CAMERA_PRESETS.map((preset) => (
              <button
                key={preset.id}
                type="button"
                className={`preset-btn ${activePreset === preset.id ? 'active' : ''}`}
                onClick={() => applyPreset(preset)}
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>

        <div className={`atelier-canvas-wrap ${selectedMood.backdropClass}`}>
          <div className="atelier-spotlight" aria-hidden="true" />
          <div className="atelier-orbital-ring" aria-hidden="true" />
          <span className="atelier-corner-tl" aria-hidden="true" />
          <span className="atelier-corner-br" aria-hidden="true" />
          {webglError ? (
            <div className="atelier-fallback">
              <p>Interactive WebGL preview is unavailable in this browser context.</p>
              <span>Switch metals and stones on the right to review material specifications.</span>
            </div>
          ) : (
            <div ref={containerRef} className="atelier-mount" aria-label="Interactive 3D Ring Model" />
          )}

          {!hasInteracted && !webglError && (
            <div className="atelier-drag-cue" aria-hidden="true">
              Drag to orbit · Scroll or pinch to zoom
            </div>
          )}

          <div className="atelier-toolbar">
            <button
              type="button"
              className="tool-icon-btn"
              onClick={() => adjustZoom(0.82)}
              aria-label="Zoom in"
              title="Zoom in"
            >
              <ZoomIn size={16} />
            </button>
            <button
              type="button"
              className="tool-icon-btn"
              onClick={() => adjustZoom(1.2)}
              aria-label="Zoom out"
              title="Zoom out"
            >
              <ZoomOut size={16} />
            </button>
            <button
              type="button"
              className={`tool-icon-btn ${autoRotate ? 'active' : ''}`}
              onClick={() => setAutoRotate((prev) => !prev)}
              aria-label={autoRotate ? 'Pause rotation' : 'Resume rotation'}
              title={autoRotate ? 'Pause rotation' : 'Resume rotation'}
            >
              <Eye size={16} />
            </button>
            <button
              type="button"
              className="tool-icon-btn"
              onClick={resetView}
              aria-label="Reset camera view"
              title="Reset camera view"
            >
              <RotateCcw size={16} />
            </button>
          </div>
        </div>

        <div className="atelier-stage-footer">
          <span>Real-Time PBR Metals · Smooth Material &amp; Camera Transitions</span>
          <span>Study No. 01 · Cathedral Halo</span>
        </div>
      </div>

      <aside className="atelier-controls-panel">
        <span className="eyebrow-light">BESPOKE 3D SALON · MODEL 001</span>
        <h3>Floral Halo <em>Solitaire</em></h3>
        <span className="atelier-script-caption">L&apos;Atelier Numérique</span>
        <p className="atelier-description">
          An interactive 3D ring study exploring cathedral shank curvature, a sixteen-stone pavé halo, and light refraction across faceted crown angles.
        </p>

        <div className="control-group">
          <div className="control-header">
            <span className="control-label">PRECIOUS METAL</span>
            <span className="control-value">{selectedMetal.label}</span>
          </div>
          <div className="swatch-row">
            {METAL_OPTIONS.map((metal) => (
              <button
                key={metal.id}
                type="button"
                className={`swatch-pill ${selectedMetal.id === metal.id ? 'selected' : ''}`}
                onClick={() => setSelectedMetal(metal)}
              >
                <span className="swatch-dot" style={{ backgroundColor: metal.swatch }} />
                <span>{metal.label.replace('18k ', '')}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="control-group">
          <div className="control-header">
            <span className="control-label">CENTER GEMSTONE</span>
            <span className="control-value">{selectedStone.label}</span>
          </div>
          <div className="swatch-row">
            {STONE_OPTIONS.map((stone) => (
              <button
                key={stone.id}
                type="button"
                className={`swatch-pill ${selectedStone.id === stone.id ? 'selected' : ''}`}
                onClick={() => setSelectedStone(stone)}
              >
                <span className="swatch-dot" style={{ backgroundColor: stone.swatch }} />
                <span>{stone.label.split(' ').pop()}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="control-group">
          <div className="control-header">
            <span className="control-label">STUDIO LIGHTING</span>
            <span className="control-value">{selectedMood.label}</span>
          </div>
          <div className="swatch-row">
            {LIGHTING_MOODS.map((mood) => (
              <button
                key={mood.id}
                type="button"
                className={`swatch-pill ${selectedMood.id === mood.id ? 'selected' : ''}`}
                onClick={() => setSelectedMood(mood)}
              >
                <span>{mood.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="atelier-specs-grid">
          <div>
            <small>CUT GEOMETRY</small>
            <strong>16-Facet Brilliant</strong>
          </div>
          <div>
            <small>GALLERY</small>
            <strong>6-Prong + Halo</strong>
          </div>
          <div>
            <small>EXPERIENCE</small>
            <strong>Real-Time WebGL</strong>
          </div>
        </div>

        <p className="atelier-note">
          Drag freely to inspect facets, prong geometry, and gemstone fire in real-time Three.js lighting.
        </p>
      </aside>
    </div>
  );
}
