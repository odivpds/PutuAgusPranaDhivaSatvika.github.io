import React, {
  useState,
  useEffect,
  useLayoutEffect,
  useRef,
  useMemo,
  useCallback,
  Component
} from 'react';
import * as THREE from 'three';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { PerspectiveCamera } from '@react-three/drei';
import { Link, useNavigate } from 'react-router-dom';
import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion
} from 'framer-motion';

const MotionDiv = motion.div;
const MotionSpan = motion.span;
import { projectsData } from '../data/projectsData';
import { useTheme } from '../context/ThemeContext';
import { useAudio } from '../context/AudioContext';
import { useLanguage } from '../context/LanguageContext';
import { isCrawlerBot, shouldSkipMotion } from '../utils/seoRuntime';

const SLOT_COUNT = 12;
const CYLINDER_RADIUS = 5.2;
const CYLINDER_Y_OFFSET = 0.23;
const CAMERA_Y = -0.24;
const BOWL_LIFT = 0.72;
const SLOT_ANGLE = (Math.PI * 2) / SLOT_COUNT;
const PANEL_ARC = SLOT_ANGLE * 0.972;
const PANEL_ASPECT = 2.09;
const PANEL_HEIGHT = (CYLINDER_RADIUS * PANEL_ARC) / PANEL_ASPECT;
const AUTO_SPIN_SPEED = 0.022;
const MAX_MANUAL_ANGULAR_SPEED = 0.48;
const UNFURLED_INITIAL_SPEED = 0.40;
const UNFURL_DECAY_RATE = 0.78;
const INERTIA_DECAY_RATE = 0.90;
const UNFURLED_SWEEP = UNFURLED_INITIAL_SPEED / UNFURL_DECAY_RATE;
const INITIAL_RING_ROTATION = Math.PI;
const HERO_WORDMARK = ['D', 'H', 'I', 'V', 'A'];
const preloadedImageMap = new Map();

const lerp = (a, b, t) => a + (b - a) * Math.max(0, Math.min(1, t));

const getResponsiveCamera = (aspect) => {
  if (aspect <= 0.72) {
    const t = (aspect - 0.46) / (0.72 - 0.46);
    return {
      camZ: lerp(-1.55, -2.05, t),
      camY: lerp(-0.18, -0.23, t),
      fov: lerp(76, 80, t)
    };
  }
  if (aspect <= 1.25) {
    const t = (aspect - 0.72) / (1.25 - 0.72);
    return {
      camZ: lerp(-2.05, -2.65, t),
      camY: lerp(-0.23, -0.25, t),
      fov: lerp(80, 83, t)
    };
  }
  if (aspect <= 1.78) {
    const t = (aspect - 1.25) / (1.78 - 1.25);
    return {
      camZ: lerp(-2.65, -2.85, t),
      camY: lerp(-0.25, -0.26, t),
      fov: lerp(83, 82, t)
    };
  }
  const t = (aspect - 1.78) / (2.20 - 1.78);
  return {
    camZ: lerp(-2.85, -2.72, t),
    camY: lerp(-0.26, -0.23, t),
    fov: lerp(82, 78, t)
  };
};

const PANEL_VERTEX_SHADER = `
  uniform float uBowlLift;

  varying vec2 vUv;
  varying vec2 vRawUv;

  void main() {
    vRawUv = uv;
    vUv = vec2(1.0 - uv.x, uv.y);
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    float worldAngle = atan(worldPos.x, -worldPos.z);
    worldPos.y += uBowlLift * (1.0 - cos(worldAngle));
    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`;

const PANEL_FRAGMENT_SHADER = `
  uniform sampler2D uTexture;
  uniform float uTexAspect;
  uniform float uPanelAspect;
  uniform float uSaturation;
  uniform float uFade;
  uniform vec3 uFadeColor;
  uniform vec3 uBorderColor;
  uniform vec3 uAccentBorderColor;
  uniform float uHoverMix;
  uniform float uBorderOpacity;
  uniform float uOpacity;
  uniform float uLoaded;

  varying vec2 vUv;
  varying vec2 vRawUv;

  void main() {
    float safeTexAspect = max(0.2, uTexAspect);
    vec2 contentSize = safeTexAspect >= uPanelAspect
      ? vec2(uPanelAspect, uPanelAspect / safeTexAspect)
      : vec2(safeTexAspect, 1.0);
    vec2 halfSize = contentSize * 0.5 - vec2(0.002);
    vec2 p = (vRawUv - 0.5) * vec2(uPanelAspect, 1.0);
    float radius = 0.028;
    vec2 q = abs(p) - (halfSize - vec2(radius));
    float dist = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - radius;
    float alphaMask = 1.0 - smoothstep(-0.004, 0.004, dist);
    if (alphaMask < 0.01) discard;

    vec2 frameSize = halfSize * 2.0;
    vec2 mappedUv = (vUv - 0.5) * vec2(uPanelAspect / frameSize.x, 1.0 / frameSize.y) + 0.5;
    vec3 texColor = texture2D(uTexture, clamp(mappedUv, 0.001, 0.999), -0.45).rgb;
    vec3 baseColor = mix(uFadeColor, texColor, clamp(uLoaded, 0.0, 1.0));

    float luma = dot(baseColor, vec3(0.2126, 0.7152, 0.0722));
    vec3 bw = vec3(luma);
    vec3 toned = mix(bw, baseColor, uSaturation);
    vec3 finalColor = mix(toned, uFadeColor, uFade);

    float rimMask = clamp(
      smoothstep(-0.010, -0.002, dist) * (1.0 - smoothstep(-0.001, 0.004, dist)),
      0.0,
      1.0
    );
    vec3 activeBorder = mix(uBorderColor, uAccentBorderColor, uHoverMix);
    finalColor = mix(finalColor, activeBorder, rimMask * uBorderOpacity);

    gl_FragColor = vec4(finalColor, uOpacity * alphaMask);
    #include <colorspace_fragment>
  }
`;

class CanvasErrorBoundary extends Component {
  constructor(props) {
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

const CurvedPanel = ({
  slotIndex,
  projectIndex,
  textureEntriesRef,
  phase,
  isDark,
  isInteractiveRef,
  hoveredSlot,
  activeSlot,
  hasDraggedRef,
  onHoverEnter,
  onHoverLeave,
  onSelectProject
}) => {
  const meshRef = useRef(null);
  const materialRef = useRef(null);

  const slotAngle = slotIndex * SLOT_ANGLE;
  const isWaitingIntro = phase === 'typing' || phase === 'gliding';

  const uniforms = useMemo(
    () => ({
      uTexture: { value: null },
      uTexAspect: { value: PANEL_ASPECT },
      uPanelAspect: { value: PANEL_ASPECT },
      uBowlLift: { value: BOWL_LIFT },
      uSaturation: { value: 1.0 },
      uFade: { value: 0.0 },
      uFadeColor: { value: new THREE.Color(isDark ? '#0b0b0b' : '#f7f6f3') },
      uBorderColor: { value: new THREE.Color(isDark ? '#2a2a2a' : '#d6d4ce') },
      uAccentBorderColor: { value: new THREE.Color(isDark ? '#f2f1ed' : '#111111') },
      uHoverMix: { value: 0.0 },
      uBorderOpacity: { value: isDark ? 0.34 : 0.28 },
      uOpacity: { value: 1.0 },
      uLoaded: { value: 0.0 }
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  useEffect(() => {
    if (!materialRef.current) return;
    materialRef.current.uniforms.uFadeColor.value.set(isDark ? '#0b0b0b' : '#f7f6f3');
    materialRef.current.uniforms.uBorderColor.value.set(isDark ? '#2a2a2a' : '#d6d4ce');
    materialRef.current.uniforms.uBorderOpacity.value = isDark ? 0.34 : 0.28;
  }, [isDark]);

  useFrame(({ camera }, delta) => {
    const dt = Math.min(delta, 0.05);
    const mat = materialRef.current;
    const mesh = meshRef.current;
    if (!mat || !mesh) return;

    const textureEntry = textureEntriesRef.current?.[projectIndex];
    const colorAlpha = 1 - Math.exp(-6.0 * dt);
    if (textureEntry?.texture) {
      if (mat.uniforms.uTexture.value !== textureEntry.texture) {
        mat.uniforms.uTexture.value = textureEntry.texture;
      }
      mat.uniforms.uTexAspect.value = textureEntry.aspect;
      if (textureEntry.instant && mat.uniforms.uLoaded.value < 0.99) {
        mat.uniforms.uLoaded.value = 1.0;
      } else {
        const targetLoaded = textureEntry.loaded ? 1.0 : 0.0;
        mat.uniforms.uLoaded.value += (targetLoaded - mat.uniforms.uLoaded.value) * colorAlpha;
      }
    }

    const focusSlot = hoveredSlot !== null ? hoveredSlot : activeSlot;
    const hasFocus = focusSlot !== null;
    const isFocused = focusSlot === slotIndex;

    const targetSaturation = !hasFocus || isFocused ? 1.0 : 0.0;
    const targetOpacity = !hasFocus || isFocused ? 1.0 : 0.36;
    const targetHoverMix = 0.0;

    const opacityAlpha = 1 - Math.exp(-9.0 * dt);

    mat.uniforms.uSaturation.value +=
      (targetSaturation - mat.uniforms.uSaturation.value) * colorAlpha;
    mat.uniforms.uOpacity.value +=
      (targetOpacity - mat.uniforms.uOpacity.value) * opacityAlpha;
    mat.uniforms.uHoverMix.value +=
      (targetHoverMix - mat.uniforms.uHoverMix.value) * colorAlpha;
    mat.uniforms.uFade.value = 0.0;

    // Evaluate surface midpoint of curved panel (at +CYLINDER_RADIUS on local arc) in world space
    const worldPos = mesh.userData.worldPos || (mesh.userData.worldPos = new THREE.Vector3());
    worldPos.set(0, 0, CYLINDER_RADIUS);
    mesh.localToWorld(worldPos);
    const isFront = worldPos.z < camera.position.z - 0.35;
    mesh.userData.isFront = isFront;

    if (
      !isFront &&
      isInteractiveRef?.current &&
      (hoveredSlot === slotIndex || activeSlot === slotIndex)
    ) {
      onHoverLeave(slotIndex);
    }
  });

  const handlePointerOver = (e) => {
    e.stopPropagation();
    if (!isInteractiveRef?.current || isWaitingIntro) return;
    if (!meshRef.current?.userData?.isFront) return;
    if (hasDraggedRef.current) return;
    document.body.style.cursor = 'pointer';
    onHoverEnter(slotIndex, projectIndex);
  };

  const handlePointerOut = (e) => {
    e.stopPropagation();
    onHoverLeave(slotIndex);
  };

  const handleClick = (e) => {
    e.stopPropagation();
    if (!isInteractiveRef?.current || isWaitingIntro) return;
    if (hasDraggedRef.current) return;
    if (!meshRef.current?.userData?.isFront) return;
    onSelectProject(slotIndex, projectIndex, e.pointerType || 'mouse');
  };

  return (
    <group rotation={[0, slotAngle, 0]}>
      <mesh
        ref={meshRef}
        onPointerOver={handlePointerOver}
        onPointerOut={handlePointerOut}
        onClick={handleClick}
      >
        <cylinderGeometry
          args={[
            CYLINDER_RADIUS,
            CYLINDER_RADIUS,
            PANEL_HEIGHT,
            48,
            1,
            true,
            -PANEL_ARC / 2,
            PANEL_ARC
          ]}
        />
        <shaderMaterial
          ref={materialRef}
          vertexShader={PANEL_VERTEX_SHADER}
          fragmentShader={PANEL_FRAGMENT_SHADER}
          uniforms={uniforms}
          transparent={true}
          depthWrite={true}
          side={THREE.BackSide}
          toneMapped={false}
        />
      </mesh>
    </group>
  );
};

const CurvedCarouselScene = ({
  isDark,
  phase,
  isInteractiveRef,
  hoveredSlot,
  activeSlot,
  currentRotationRef,
  angularVelocityRef,
  dragPendingDeltaRef,
  dragReleaseVelRef,
  lastDragMoveTimeRef,
  unfurlActiveRef,
  isDraggingRef,
  hasDraggedRef,
  hasInteractedRef,
  prefersReducedMotion,
  onHoverEnter,
  onHoverLeave,
  onSelectProject,
  onCenterProjectChange
}) => {
  const { size, gl } = useThree();
  const ringRef = useRef(null);
  const lastCenterProjectRef = useRef(0);
  const textureEntriesRef = useRef([]);

  useEffect(() => {
    const maxAniso = gl.capabilities.getMaxAnisotropy();
    let disposed = false;

    const configureTexture = (tex) => {
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.generateMipmaps = true;
      tex.minFilter = THREE.LinearMipmapLinearFilter;
      tex.magFilter = THREE.LinearFilter;
      tex.wrapS = THREE.ClampToEdgeWrapping;
      tex.wrapT = THREE.ClampToEdgeWrapping;
      tex.anisotropy = maxAniso;
      tex.needsUpdate = true;
      return tex;
    };

    const placeholderTexture = new THREE.DataTexture(
      new Uint8Array([253, 250, 246, 255]),
      1,
      1,
      THREE.RGBAFormat
    );
    placeholderTexture.needsUpdate = true;

    const entries = projectsData.map((project) => {
      const cachedImg = preloadedImageMap.get(project.image);
      if (cachedImg && cachedImg.complete && cachedImg.naturalWidth > 0) {
        const tex = configureTexture(new THREE.Texture(cachedImg));
        return {
          texture: tex,
          aspect: cachedImg.naturalWidth / cachedImg.naturalHeight,
          loaded: true,
          instant: true
        };
      }

      const entry = {
        texture: placeholderTexture,
        aspect: PANEL_ASPECT,
        loaded: false,
        instant: false
      };

      const img = new Image();
      img.decoding = 'async';
      img.onload = () => {
        if (img.naturalWidth > 0) {
          preloadedImageMap.set(project.image, img);
        }
        if (disposed) return;
        const tex = configureTexture(new THREE.Texture(img));
        entry.texture = tex;
        if (img.naturalWidth && img.naturalHeight) {
          entry.aspect = img.naturalWidth / img.naturalHeight;
        }
        entry.loaded = true;
      };
      img.src = project.image;

      return entry;
    });

    textureEntriesRef.current = entries;

    return () => {
      disposed = true;
      textureEntriesRef.current = [];
      placeholderTexture.dispose();
      entries.forEach((entry) => {
        if (entry.texture && entry.texture !== placeholderTexture) {
          entry.texture.dispose();
        }
      });
    };
  }, [gl]);

  // Adapt camera perspective smoothly across viewports so full landscape panels stay clear & unclipped
  const aspect = size.width / Math.max(1, size.height);
  const { camZ, camY, fov } = getResponsiveCamera(aspect);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);

    if (phase === 'typing' || phase === 'gliding') {
      unfurlActiveRef.current = true;
      currentRotationRef.current = INITIAL_RING_ROTATION - UNFURLED_SWEEP;
      angularVelocityRef.current = AUTO_SPIN_SPEED + UNFURLED_INITIAL_SPEED;
      dragPendingDeltaRef.current = 0;
      dragReleaseVelRef.current = 0;
    } else if (prefersReducedMotion) {
      if (Math.abs(dragPendingDeltaRef.current) > 0.0001) {
        currentRotationRef.current += dragPendingDeltaRef.current;
        dragPendingDeltaRef.current = 0;
      }
      angularVelocityRef.current = 0;
    } else if (isDraggingRef.current) {
      const dragDamp = 1 - Math.exp(-12.0 * dt);
      const step = dragPendingDeltaRef.current * dragDamp;
      currentRotationRef.current += step;
      dragPendingDeltaRef.current -= step;
      if (performance.now() - lastDragMoveTimeRef.current > 70) {
        dragReleaseVelRef.current *= Math.exp(-10.0 * dt);
      }
    } else {
      const decayRate =
        unfurlActiveRef.current && !hasInteractedRef.current
          ? UNFURL_DECAY_RATE
          : INERTIA_DECAY_RATE;
      const blend = 1 - Math.exp(-decayRate * dt);
      const prevVel = angularVelocityRef.current;
      const nextVel = prevVel + (AUTO_SPIN_SPEED - prevVel) * blend;
      angularVelocityRef.current = nextVel;
      currentRotationRef.current += 0.5 * (prevVel + nextVel) * dt;

      if (
        unfurlActiveRef.current &&
        Math.abs(nextVel - AUTO_SPIN_SPEED) < 0.0005
      ) {
        unfurlActiveRef.current = false;
      }
    }

    if (ringRef.current) {
      ringRef.current.rotation.y = currentRotationRef.current;
    }

    // Track which project sits closest to dead-center (-Z / angle PI) for subtle HUD counter
    const relativeToCenter =
      (((Math.PI - currentRotationRef.current) % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
    const centerSlot = Math.round(relativeToCenter / SLOT_ANGLE) % SLOT_COUNT;
    const centerProjectIdx = centerSlot % projectsData.length;
    if (centerProjectIdx !== lastCenterProjectRef.current) {
      lastCenterProjectRef.current = centerProjectIdx;
      if (isInteractiveRef?.current !== false) {
        onCenterProjectChange(centerProjectIdx);
      }
    }
  });

  return (
    <>
      <PerspectiveCamera
        makeDefault
        position={[0, camY, camZ]}
        fov={fov}
        near={0.1}
        far={40}
      />
      <group
        ref={ringRef}
        position={[0, CYLINDER_Y_OFFSET, 0]}
        rotation={[0, INITIAL_RING_ROTATION, 0]}
      >
        {Array.from({ length: SLOT_COUNT }).map((_, slotIndex) => {
          const projectIndex = slotIndex % projectsData.length;
          return (
            <CurvedPanel
              key={slotIndex}
              slotIndex={slotIndex}
              projectIndex={projectIndex}
              textureEntriesRef={textureEntriesRef}
              phase={phase}
              isDark={isDark}
              isInteractiveRef={isInteractiveRef}
              hoveredSlot={hoveredSlot}
              activeSlot={activeSlot}
              hasDraggedRef={hasDraggedRef}
              onHoverEnter={onHoverEnter}
              onHoverLeave={onHoverLeave}
              onSelectProject={onSelectProject}
            />
          );
        })}
      </group>
    </>
  );
};

const ShowcaseFallback = ({ isDark, hoveredIdx, onHoverIdx, playClickSFX }) => (
  <div
    className="w-100 d-flex align-items-start justify-content-start gap-2 px-4 overflow-x-auto"
    style={{ height: '100%', paddingTop: 'clamp(80px, 12vh, 118px)' }}
  >
    {projectsData.map((project, idx) => {
      const hasFocus = hoveredIdx !== null;
      const isFocused = hoveredIdx === idx;
      return (
        <Link
          key={project.slug}
          to={`/project/${project.slug}`}
          onMouseEnter={() => onHoverIdx(idx)}
          onMouseLeave={() => onHoverIdx(null)}
          onClick={() => playClickSFX?.()}
          aria-label={`${project.title} — ${project.category}`}
          className="text-decoration-none p-0 flex-shrink-0 text-start d-block"
          style={{
            width: 'clamp(300px, 38vw, 520px)',
            background: 'transparent',
            cursor: 'pointer',
            filter: hasFocus && !isFocused ? 'grayscale(100%)' : 'grayscale(0%)',
            opacity: hasFocus && !isFocused ? 0.36 : 1,
            transition: 'filter 0.45s ease, opacity 0.32s ease'
          }}
        >
          <img
            src={project.image}
            alt={`${project.title} — ${project.category} by DHIVA`}
            loading="lazy"
            decoding="async"
            style={{
              width: '100%',
              height: 'auto',
              display: 'block',
              borderRadius: '4px',
              border: `1px solid ${isDark ? 'rgba(255,255,255,0.12)' : 'rgba(17,17,17,0.12)'}`,
              boxShadow: 'none'
            }}
          />
        </Link>
      );
    })}
  </div>
);

const ShowcaseGallery = ({
  playOpeningIntro = false,
  onIntroFinish,
  isInteractive = true,
  suspended = false,
  onBeforeNavigate
}) => {
  const { isDark } = useTheme();
  const { playClickSFX } = useAudio();
  const { t } = useLanguage();
  const navigate = useNavigate();
  const prefersReducedMotion = useReducedMotion();
  const isBot = isCrawlerBot();
  const skipMotion = shouldSkipMotion(prefersReducedMotion);

  const [initialPhase] = useState(() =>
    playOpeningIntro && !skipMotion ? 'typing' : 'ready'
  );
  const [phase, setPhase] = useState(initialPhase);

  const [hoveredSlot, setHoveredSlot] = useState(null);
  const [hoveredProjectIdx, setHoveredProjectIdx] = useState(null);
  const [activeSlot, setActiveSlot] = useState(null);
  const [centerProjectIdx, setCenterProjectIdx] = useState(0);
  const [fallbackHoveredIdx, setFallbackHoveredIdx] = useState(null);
  const [prevInteractive, setPrevInteractive] = useState(isInteractive);

  if (prevInteractive !== isInteractive) {
    setPrevInteractive(isInteractive);
    if (!isInteractive) {
      setHoveredSlot(null);
      setHoveredProjectIdx(null);
      setActiveSlot(null);
      setFallbackHoveredIdx(null);
    }
  }

  const stageRef = useRef(null);
  const wordmarkAnchorRef = useRef(null);
  const isInteractiveRef = useRef(isInteractive);
  const prefersReducedMotionRef = useRef(prefersReducedMotion);
  const hoveredSlotRef = useRef(null);
  const activeSlotRef = useRef(null);
  const currentRotationRef = useRef(
    initialPhase === 'typing' ? INITIAL_RING_ROTATION - UNFURLED_SWEEP : INITIAL_RING_ROTATION
  );
  const angularVelocityRef = useRef(
    initialPhase === 'typing' ? AUTO_SPIN_SPEED + UNFURLED_INITIAL_SPEED : AUTO_SPIN_SPEED
  );
  const unfurlActiveRef = useRef(initialPhase === 'typing');
  const dragPendingDeltaRef = useRef(0);
  const dragReleaseVelRef = useRef(0);
  const lastDragMoveTimeRef = useRef(0);
  const isDraggingRef = useRef(false);
  const hasDraggedRef = useRef(false);
  const hasInteractedRef = useRef(false);
  const dragStateRef = useRef({ startX: 0, lastX: 0, lastTime: 0 });
  const navTimerRef = useRef(null);
  const onIntroFinishRef = useRef(onIntroFinish);
  const onBeforeNavigateRef = useRef(onBeforeNavigate);

  const wordmarkX = useMotionValue(0);
  const wordmarkY = useMotionValue(0);
  const wordmarkScale = useMotionValue(1);
  const wordmarkOpacity = useMotionValue(initialPhase === 'typing' ? 0 : 1);
  const carouselMaskX = useMotionValue(initialPhase === 'typing' ? '0%' : '114%');

  useEffect(() => {
    onBeforeNavigateRef.current = onBeforeNavigate;
  }, [onBeforeNavigate]);

  useEffect(() => {
    prefersReducedMotionRef.current = prefersReducedMotion;
  }, [prefersReducedMotion]);

  useEffect(() => {
    isInteractiveRef.current = isInteractive;
    if (!isInteractive) {
      hoveredSlotRef.current = null;
      activeSlotRef.current = null;
      isDraggingRef.current = false;
      hasDraggedRef.current = false;
      dragPendingDeltaRef.current = 0;
      dragReleaseVelRef.current = 0;
      if (navTimerRef.current) {
        clearTimeout(navTimerRef.current);
        navTimerRef.current = null;
      }
      document.body.style.cursor = '';
    }
  }, [isInteractive]);

  useEffect(() => {
    onIntroFinishRef.current = onIntroFinish;
  }, [onIntroFinish]);

  useLayoutEffect(() => {
    if (initialPhase !== 'typing') return;
    const anchor = wordmarkAnchorRef.current;
    if (!anchor) return;

    const rect = anchor.getBoundingClientRect();
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const startScale = vw < 640 ? 0.64 : 0.54;

    wordmarkX.set(vw * 0.5 - (rect.left + rect.width * 0.5));
    wordmarkY.set(vh * 0.5 - (rect.top + rect.height * 0.5));
    wordmarkScale.set(startScale);
    wordmarkOpacity.set(1);
  }, [initialPhase, wordmarkOpacity, wordmarkScale, wordmarkX, wordmarkY]);

  useEffect(() => {
    if (initialPhase !== 'typing') return undefined;

    let cancelled = false;
    const activeControls = [];

    const glideTimer = setTimeout(() => {
      if (cancelled) return;
      setPhase('gliding');
      const glideEase = [0.64, 0, 0.16, 1];
      activeControls.push(animate(wordmarkX, 0, { duration: 1.12, ease: glideEase }));
      activeControls.push(animate(wordmarkY, 0, { duration: 1.12, ease: glideEase }));
      activeControls.push(animate(wordmarkScale, 1, { duration: 1.12, ease: glideEase }));
    }, 1620);

    const revealTimer = setTimeout(() => {
      if (cancelled) return;
      setPhase('unfurl');
      onIntroFinishRef.current?.();
      const maskControl = animate(carouselMaskX, '114%', {
        duration: 1.12,
        ease: [0.22, 1, 0.36, 1]
      });
      activeControls.push(maskControl);
      maskControl.then(() => {
        if (!cancelled) {
          setPhase('ready');
        }
      });
    }, 2740);

    return () => {
      cancelled = true;
      clearTimeout(glideTimer);
      clearTimeout(revealTimer);
      activeControls.forEach((ctrl) => ctrl.stop());
    };
  }, [initialPhase, carouselMaskX, wordmarkScale, wordmarkX, wordmarkY]);

  const clearSelectionFocus = useCallback(() => {
    hoveredSlotRef.current = null;
    activeSlotRef.current = null;
    document.body.style.cursor = '';
    setHoveredSlot(null);
    setHoveredProjectIdx(null);
    setActiveSlot(null);
    setFallbackHoveredIdx(null);
  }, []);

  const finishPointerDrag = useCallback(() => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    const idleMs = Math.max(0, performance.now() - lastDragMoveTimeRef.current);
    let releaseVel = dragReleaseVelRef.current;
    if (idleMs > 70) {
      releaseVel *= Math.exp(-10.0 * ((idleMs - 70) / 1000));
    }
    angularVelocityRef.current = Math.max(
      -MAX_MANUAL_ANGULAR_SPEED,
      Math.min(MAX_MANUAL_ANGULAR_SPEED, releaseVel)
    );
    dragPendingDeltaRef.current = 0;
    dragReleaseVelRef.current = 0;
    setTimeout(() => {
      hasDraggedRef.current = false;
    }, 40);
  }, []);

  useEffect(() => {
    const handleWindowBlur = () => {
      isDraggingRef.current = false;
      dragPendingDeltaRef.current = 0;
      dragReleaseVelRef.current = 0;
      clearSelectionFocus();
    };
    window.addEventListener('blur', handleWindowBlur);
    window.addEventListener('pointerup', finishPointerDrag);
    document.addEventListener('mouseleave', clearSelectionFocus);
    return () => {
      window.removeEventListener('blur', handleWindowBlur);
      window.removeEventListener('pointerup', finishPointerDrag);
      document.removeEventListener('mouseleave', clearSelectionFocus);
      document.body.style.cursor = '';
      if (navTimerRef.current) clearTimeout(navTimerRef.current);
    };
  }, [clearSelectionFocus, finishPointerDrag]);

  const handleHoverEnter = useCallback((slotIdx, projIdx) => {
    if (!isInteractiveRef.current) return;
    hoveredSlotRef.current = slotIdx;
    setHoveredSlot(slotIdx);
    setHoveredProjectIdx(projIdx);
  }, []);

  const handleHoverLeave = useCallback((slotIdx) => {
    if (hoveredSlotRef.current === slotIdx) {
      hoveredSlotRef.current = null;
      document.body.style.cursor = '';
      setHoveredSlot(null);
      setHoveredProjectIdx(null);
    }
    if (activeSlotRef.current === slotIdx) {
      activeSlotRef.current = null;
      setActiveSlot(null);
    }
  }, []);

  const openProjectDetail = useCallback(
    (projIdx) => {
      if (!isInteractiveRef.current) return;
      const target = projectsData[projIdx];
      if (!target) return;
      clearSelectionFocus();
      const nextPath = `/project/${target.slug}`;
      onBeforeNavigateRef.current?.(nextPath);
      navigate(nextPath);
    },
    [clearSelectionFocus, navigate]
  );

  const handleSelectProject = useCallback(
    (slotIdx, projIdx, pointerType) => {
      if (!isInteractiveRef.current) return;
      playClickSFX();
      if (navTimerRef.current) clearTimeout(navTimerRef.current);

      if (pointerType === 'touch' || hoveredSlot !== slotIdx) {
        activeSlotRef.current = slotIdx;
        hoveredSlotRef.current = slotIdx;
        setActiveSlot(slotIdx);
        setHoveredSlot(slotIdx);
        setHoveredProjectIdx(projIdx);
        navTimerRef.current = setTimeout(() => {
          openProjectDetail(projIdx);
        }, 200);
        return;
      }

      openProjectDetail(projIdx);
    },
    [hoveredSlot, openProjectDetail, playClickSFX]
  );

  // Pointer drag rotation + silky inertial throw on release
  const handlePointerDown = (e) => {
    if (!isInteractiveRef.current) return;
    if (e.button !== undefined && e.button !== 0 && e.pointerType === 'mouse') return;
    const now = performance.now();
    isDraggingRef.current = true;
    hasDraggedRef.current = false;
    dragPendingDeltaRef.current = 0;
    dragReleaseVelRef.current = 0;
    angularVelocityRef.current = 0;
    lastDragMoveTimeRef.current = now;
    dragStateRef.current = {
      startX: e.clientX,
      lastX: e.clientX,
      lastTime: now
    };
  };

  const handlePointerMove = (e) => {
    if (!isDraggingRef.current) return;
    if (e.pointerType === 'mouse' && (e.buttons & 1) === 0) {
      finishPointerDrag();
      return;
    }
    const now = performance.now();
    const dx = e.clientX - dragStateRef.current.lastX;
    const dtMs = Math.max(4, now - dragStateRef.current.lastTime);

    if (Math.abs(e.clientX - dragStateRef.current.startX) > 6) {
      hasDraggedRef.current = true;
      hasInteractedRef.current = true;
      unfurlActiveRef.current = false;
      if (hoveredSlotRef.current !== null || activeSlotRef.current !== null) {
        clearSelectionFocus();
      }
    }

    const weightedDelta = -dx * 0.0016;
    dragPendingDeltaRef.current += weightedDelta;
    const instantVel = Math.max(
      -MAX_MANUAL_ANGULAR_SPEED,
      Math.min(MAX_MANUAL_ANGULAR_SPEED, weightedDelta / (dtMs / 1000))
    );
    dragReleaseVelRef.current = dragReleaseVelRef.current * 0.6 + instantVel * 0.4;
    lastDragMoveTimeRef.current = now;

    dragStateRef.current.lastX = e.clientX;
    dragStateRef.current.lastTime = now;
  };

  // Weighted mouse wheel / trackpad scrub with smooth fast-to-slow inertial decay
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;

    const handleWheel = (e) => {
      if (!isInteractiveRef.current) return;
      e.preventDefault();
      hasInteractedRef.current = true;
      unfurlActiveRef.current = false;
      let raw = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      if (e.deltaMode === 1) raw *= 16;
      else if (e.deltaMode === 2) raw *= window.innerHeight * 0.5;

      const clamped = Math.max(-60, Math.min(60, raw));
      if (prefersReducedMotionRef.current) {
        currentRotationRef.current += clamped * 0.0018;
        return;
      }
      const nextVel = angularVelocityRef.current + clamped * 0.0032;
      angularVelocityRef.current = Math.max(
        -MAX_MANUAL_ANGULAR_SPEED,
        Math.min(MAX_MANUAL_ANGULAR_SPEED, nextVel)
      );
    };

    el.addEventListener('wheel', handleWheel, { passive: false });
    return () => el.removeEventListener('wheel', handleWheel);
  }, []);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!isInteractiveRef.current) return;
      if (e.key === 'ArrowRight') {
        hasInteractedRef.current = true;
        unfurlActiveRef.current = false;
        if (prefersReducedMotionRef.current) {
          currentRotationRef.current += SLOT_ANGLE * 0.5;
          return;
        }
        const nextVel = angularVelocityRef.current + SLOT_ANGLE * 0.72;
        angularVelocityRef.current = Math.max(
          -MAX_MANUAL_ANGULAR_SPEED,
          Math.min(MAX_MANUAL_ANGULAR_SPEED, nextVel)
        );
      } else if (e.key === 'ArrowLeft') {
        hasInteractedRef.current = true;
        unfurlActiveRef.current = false;
        if (prefersReducedMotionRef.current) {
          currentRotationRef.current -= SLOT_ANGLE * 0.5;
          return;
        }
        const nextVel = angularVelocityRef.current - SLOT_ANGLE * 0.72;
        angularVelocityRef.current = Math.max(
          -MAX_MANUAL_ANGULAR_SPEED,
          Math.min(MAX_MANUAL_ANGULAR_SPEED, nextVel)
        );
      } else if (e.key === 'Enter' && document.activeElement === document.body) {
        const idx = hoveredProjectIdx !== null ? hoveredProjectIdx : centerProjectIdx;
        openProjectDetail(idx);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [centerProjectIdx, hoveredProjectIdx, openProjectDetail]);

  const canvasBg = isDark ? '#0b0b0b' : '#f7f6f3';
  const inkPrimary = isDark ? '#f2f1ed' : '#111111';
  const inkMuted = isDark ? '#8f8e88' : '#6b6a65';
  const subtleBorder = isDark ? 'rgba(255, 255, 255, 0.24)' : 'rgba(17, 17, 17, 0.24)';
  const showHeroMeta = phase === 'unfurl' || phase === 'ready';

  return (
    <main
      ref={stageRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={finishPointerDrag}
      onPointerCancel={finishPointerDrag}
      onPointerLeave={clearSelectionFocus}
      style={{
        position: 'relative',
        width: '100%',
        height: '100dvh',
        minHeight: '560px',
        backgroundColor: canvasBg,
        overflow: 'hidden',
        touchAction: 'pan-y',
        userSelect: 'none',
        transition: 'background-color 0.3s ease'
      }}
    >
      {/* 3D Concave Cylindrical Gallery (upper arc + 60fps GPU sliding curtain wipe) */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 4 }}>
        {isBot ? (
          <ShowcaseFallback
            isDark={isDark}
            hoveredIdx={fallbackHoveredIdx}
            onHoverIdx={setFallbackHoveredIdx}
            playClickSFX={playClickSFX}
          />
        ) : (
          <CanvasErrorBoundary
            fallback={
              <ShowcaseFallback
                isDark={isDark}
                hoveredIdx={fallbackHoveredIdx}
                onHoverIdx={setFallbackHoveredIdx}
                playClickSFX={playClickSFX}
              />
            }
          >
            <Canvas
              frameloop={suspended ? 'never' : 'always'}
              dpr={[1, 2]}
              onPointerMissed={clearSelectionFocus}
              gl={{
                antialias: true,
                alpha: true,
                powerPreference: 'high-performance'
              }}
              camera={{ position: [0, CAMERA_Y, -2.85], fov: 82, near: 0.1, far: 40 }}
            >
              <CurvedCarouselScene
                isDark={isDark}
                phase={phase}
                isInteractiveRef={isInteractiveRef}
                hoveredSlot={isInteractive ? hoveredSlot : null}
                activeSlot={isInteractive ? activeSlot : null}
                currentRotationRef={currentRotationRef}
                angularVelocityRef={angularVelocityRef}
                dragPendingDeltaRef={dragPendingDeltaRef}
                dragReleaseVelRef={dragReleaseVelRef}
                lastDragMoveTimeRef={lastDragMoveTimeRef}
                unfurlActiveRef={unfurlActiveRef}
                isDraggingRef={isDraggingRef}
                hasDraggedRef={hasDraggedRef}
                hasInteractedRef={hasInteractedRef}
                prefersReducedMotion={skipMotion}
                onHoverEnter={handleHoverEnter}
                onHoverLeave={handleHoverLeave}
                onSelectProject={handleSelectProject}
                onCenterProjectChange={setCenterProjectIdx}
              />
            </Canvas>
          </CanvasErrorBoundary>
        )}

        {phase !== 'ready' && !skipMotion && (
          <MotionDiv
            aria-hidden="true"
            style={{
              position: 'absolute',
              top: 0,
              bottom: 0,
              left: '-8%',
              width: '124%',
              backgroundColor: canvasBg,
              x: carouselMaskX,
              skewX: -4.5,
              zIndex: 6,
              pointerEvents: 'none',
              willChange: 'transform'
            }}
          />
        )}
      </div>

      {/* Editorial Lower Showcase Band (DHIVA entrance wordmark left + LET'S CONNECT & bio right) */}
      <div
        className="w-100 d-flex flex-column flex-md-row align-items-start align-items-md-end justify-content-between gap-3"
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 0,
          padding: '0 clamp(20px, 3vw, 48px) clamp(20px, 3.6vh, 42px)',
          pointerEvents: 'none',
          zIndex: 30
        }}
      >
        {/* Stationary untransformed anchor reserving final footprint for exact StrictMode-safe coordinates */}
        <div
          ref={wordmarkAnchorRef}
          style={{
            position: 'relative',
            display: 'inline-block',
            zIndex: 35
          }}
        >
          <span
            aria-hidden="true"
            className="d-inline-flex"
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: 'clamp(4.6rem, 21vw, 11.2rem)',
              fontWeight: 700,
              lineHeight: 0.84,
              letterSpacing: '-0.028em',
              visibility: 'hidden',
              pointerEvents: 'none',
              userSelect: 'none'
            }}
          >
            {HERO_WORDMARK.map((char, idx) => (
              <span key={`anchor-${char}-${idx}`} style={{ display: 'inline-block' }}>
                {char}
              </span>
            ))}
          </span>

          {/* Opening Wordmark: reveals big centered then glides cleanly into bottom-left */}
          <MotionDiv
            style={{
              position: 'absolute',
              inset: 0,
              x: wordmarkX,
              y: wordmarkY,
              scale: wordmarkScale,
              opacity: wordmarkOpacity,
              transformOrigin: 'center center',
              willChange:
                phase === 'typing' || phase === 'gliding' ? 'transform, opacity' : 'auto',
              userSelect: 'none'
            }}
          >
            <h1
              aria-label="DHIVA"
              className="m-0 d-inline-flex"
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: 'clamp(4.6rem, 21vw, 11.2rem)',
                fontWeight: 700,
                lineHeight: 0.84,
                letterSpacing: '-0.028em',
                color: inkPrimary
              }}
            >
              {HERO_WORDMARK.map((char, idx) => (
                <MotionSpan
                  key={`${char}-${idx}`}
                  initial={
                    initialPhase === 'typing'
                      ? { opacity: 0, x: 34, scale: 0.94 }
                      : false
                  }
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  transition={
                    initialPhase === 'typing'
                      ? {
                          duration: 0.62,
                          delay: 0.16 + idx * 0.16,
                          ease: [0.22, 1, 0.36, 1]
                        }
                      : { duration: 0 }
                  }
                  style={{ display: 'inline-block' }}
                >
                  {char}
                </MotionSpan>
              ))}
            </h1>
          </MotionDiv>
        </div>

        {/* Bottom-Right Corner CTA + Concise Editorial Bio */}
        <MotionDiv
          initial={initialPhase === 'typing' ? { opacity: 0, y: 14 } : false}
          animate={showHeroMeta ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
          transition={
            prefersReducedMotion
              ? { duration: 0 }
              : {
                duration: 0.72,
                delay: showHeroMeta && initialPhase === 'typing' ? 0.16 : 0,
                ease: [0.22, 1, 0.36, 1]
              }
          }
          className="d-flex flex-column-reverse flex-md-column align-items-start align-items-md-end text-start text-md-end"
          style={{
            gap: '14px',
            maxWidth: '470px',
            pointerEvents: showHeroMeta && isInteractive ? 'auto' : 'none'
          }}
        >
          <div className="showcase-cta-group d-flex flex-wrap align-items-center justify-content-start justify-content-md-end">
            <MotionDiv
              whileHover={prefersReducedMotion ? undefined : { y: -2 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
            >
              <Link
                to="/home#contact"
                onClick={() => playClickSFX()}
                className="showcase-cta-btn text-decoration-none position-relative d-inline-flex align-items-center justify-content-center"
                style={{
                  color: inkPrimary,
                  border: `1px solid ${subtleBorder}`,
                  backgroundColor: 'transparent'
                }}
              >
                <span
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '5px',
                    height: '5px',
                    borderTop: `1.5px solid ${subtleBorder}`,
                    borderLeft: `1.5px solid ${subtleBorder}`
                  }}
                />
                <span
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    top: 0,
                    right: 0,
                    width: '5px',
                    height: '5px',
                    borderTop: `1.5px solid ${subtleBorder}`,
                    borderRight: `1.5px solid ${subtleBorder}`
                  }}
                />
                <span
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    width: '5px',
                    height: '5px',
                    borderBottom: `1.5px solid ${subtleBorder}`,
                    borderLeft: `1.5px solid ${subtleBorder}`
                  }}
                />
                <span
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    bottom: 0,
                    right: 0,
                    width: '5px',
                    height: '5px',
                    borderBottom: `1.5px solid ${subtleBorder}`,
                    borderRight: `1.5px solid ${subtleBorder}`
                  }}
                />
                LET&apos;S CONNECT
              </Link>
            </MotionDiv>

            <MotionDiv
              whileHover={prefersReducedMotion ? undefined : { y: -2 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
            >
              <Link
                to="/services"
                onClick={() => playClickSFX()}
                className="showcase-cta-btn text-decoration-none d-inline-flex align-items-center justify-content-center"
                style={{
                  color: canvasBg,
                  backgroundColor: inkPrimary,
                  border: `1px solid ${inkPrimary}`,
                  gap: '7px'
                }}
              >
                <span>{t('EXPLORE SERVICES', 'LAYANAN')}</span>
                <span aria-hidden="true">→</span>
              </Link>
            </MotionDiv>
          </div>

          <p
            className="m-0"
            style={{
              color: inkMuted,
              fontSize: 'clamp(0.95rem, 1.05vw, 1.02rem)',
              fontWeight: 500,
              lineHeight: 1.5
            }}
          >
            {t(
              <>
                Building clean, scalable web products with Laravel, ReactJS, and NodeJS.
                <br className="d-none d-sm-inline" /> Full-stack engineering &amp; digital craft
                designed to stand out.
              </>,
              <>
                Membangun produk web yang bersih dan skalabel dengan Laravel, ReactJS, dan NodeJS.
                <br className="d-none d-sm-inline" /> Rekayasa full-stack &amp; desain digital
                yang menonjol.
              </>
            )}
          </p>
        </MotionDiv>
      </div>
    </main>
  );
};

export default ShowcaseGallery;
