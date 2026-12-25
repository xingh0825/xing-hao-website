interface Star {
  /** Focal-scaled 3D coordinates: projects to (cx + x / z, cy + y / z) */
  x: number;
  y: number;
  z: number;
  maxZ: number;
  minZ: number;
  baseSize: number;
  brightness: number;
  speedMul: number;
  twinkleSpeed: number;
  twinklePhase: number;
  twinkleAmp: number;
  tint: 0 | 1 | 2; // 0: crisp white, 1: subtle cool silver-blue, 2: subtle warm white
  isBright: boolean;
  inBand: boolean;
}

interface ClusterStar {
  ox: number;
  oy: number;
  oz: number;
  size: number;
  brightness: number;
  tint: 0 | 1 | 2;
  twinklePhase: number;
}

interface StarCluster {
  x: number;
  y: number;
  z: number;
  maxZ: number;
  members: ClusterStar[];
}

const STAR_COLORS: readonly [string, string, string] = [
  '255, 255, 255', // crisp neutral starlight
  '220, 232, 252', // whisper-cool silver-white
  '255, 246, 234', // whisper-warm white
];

function clamp(v: number, min: number, max: number): number {
  return v < min ? min : v > max ? max : v;
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

/** Deterministic PRNG (Mulberry32) for consistent initial deep-field balance */
function createRng(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function pickTint(rng: () => number): 0 | 1 | 2 {
  const r = rng();
  if (r < 0.86) return 0;
  if (r < 0.95) return 1;
  return 2;
}

/**
 * Pre-render tight, crisp pinpoint star sprites (no hazy lens glare or cross flares).
 * Keeps stars razor-sharp like deep-space monochrome astrophotography.
 */
function createStarSprites(): HTMLCanvasElement[] {
  const sprites: HTMLCanvasElement[] = [];

  for (const rgb of STAR_COLORS) {
    const size = 20;
    const half = size / 2;
    const c = document.createElement('canvas');
    c.width = size;
    c.height = size;
    const ctx = c.getContext('2d');
    if (ctx) {
      const g = ctx.createRadialGradient(half, half, 0, half, half, half);
      g.addColorStop(0, 'rgba(255, 255, 255, 1)');
      g.addColorStop(0.24, `rgba(${rgb}, 0.96)`);
      g.addColorStop(0.46, `rgba(${rgb}, 0.24)`);
      g.addColorStop(0.72, `rgba(${rgb}, 0.03)`);
      g.addColorStop(1, `rgba(${rgb}, 0)`);
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, size, size);
    }
    sprites.push(c);
  }

  return sprites;
}

export function initCosmosBackground(): void {
  const bg = document.getElementById('bg');
  const canvas = document.getElementById('cosmos-canvas') as HTMLCanvasElement | null;
  if (!bg || !canvas) return;

  const ctx = canvas.getContext('2d', { alpha: false });
  if (!ctx) return;

  const sprites = createStarSprites();
  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  let reducedMotion = reducedMotionQuery.matches;

  let width = 0;
  let height = 0;
  let dpr = 1;

  let stars: Star[] = [];
  let clusters: StarCluster[] = [];

  // Camera state: damped pointer parallax + gentle autonomous drift
  let targetParallaxX = 0;
  let targetParallaxY = 0;
  let parallaxX = 0;
  let parallaxY = 0;
  let currentSpeedScale = 1;
  let elapsed = 0;
  let rafId: number | null = null;
  let lastTime = 0;

  /** Sample focal-scaled (x, y) across the visible frustum at depth `z` */
  function sampleFrustumXY(
    rng: () => number,
    z: number,
    overscan: number,
    avoidCenterRatio = 0
  ): [number, number] {
    let sx = (rng() - 0.5) * width * overscan;
    let sy = (rng() - 0.5) * height * overscan;

    if (avoidCenterRatio > 0) {
      const minR = Math.min(width, height) * avoidCenterRatio;
      if (Math.hypot(sx, sy) < minR) {
        const angle = rng() * Math.PI * 2;
        const dist = minR + rng() * Math.min(width, height) * 0.16;
        sx = Math.cos(angle) * dist;
        sy = Math.sin(angle) * dist;
      }
    }

    return [sx * z, sy * z];
  }

  /**
   * Sample subtle galactic star-band coordinates (bottom-left to top-right).
   * Recreates faint Milky Way richness via dense micro-stars rather than hazy clouds.
   */
  function sampleBandXY(rng: () => number, z: number): [number, number] {
    const along = (rng() - 0.5) * 1.18;
    // Soft Gaussian-like spread perpendicular to the diagonal galactic plane
    const across = ((rng() + rng() + rng()) / 3 - 0.5) * 0.62;
    const sx = (along * 0.88 + across * 0.52) * width;
    const sy = (-along * 0.72 + across * 0.64) * height;
    return [sx * z, sy * z];
  }

  function spawnStar(
    rng: () => number,
    layer: 'band' | 'deep' | 'mid' | 'bright',
    randomInitialZ: boolean
  ): Star {
    if (layer === 'band') {
      const minZ = 0.8;
      const maxZ = 2.05;
      const z = randomInitialZ ? minZ + rng() * (maxZ - minZ) : maxZ;
      const [x, y] = sampleBandXY(rng, z);
      return {
        x,
        y,
        z,
        maxZ,
        minZ,
        baseSize: 0.36 + rng() * 0.42,
        brightness: 0.16 + rng() * 0.34,
        speedMul: 0.3 + rng() * 0.2,
        twinkleSpeed: 0.4 + rng() * 1.1,
        twinklePhase: rng() * Math.PI * 2,
        twinkleAmp: 0.12 + rng() * 0.24,
        tint: pickTint(rng),
        isBright: false,
        inBand: true,
      };
    }

    if (layer === 'deep') {
      const minZ = 0.74;
      const maxZ = 1.98;
      const z = randomInitialZ ? minZ + rng() * (maxZ - minZ) : maxZ;
      const [x, y] = sampleFrustumXY(rng, z, 1.12);
      return {
        x,
        y,
        z,
        maxZ,
        minZ,
        baseSize: 0.42 + rng() * 0.5,
        brightness: 0.24 + rng() * 0.48,
        speedMul: 0.38 + rng() * 0.22,
        twinkleSpeed: 0.45 + rng() * 1.25,
        twinklePhase: rng() * Math.PI * 2,
        twinkleAmp: 0.14 + rng() * 0.24,
        tint: pickTint(rng),
        isBright: false,
        inBand: false,
      };
    }

    if (layer === 'mid') {
      const minZ = 0.1;
      const maxZ = 1.65;
      const z = randomInitialZ ? minZ + Math.pow(rng(), 0.58) * (maxZ - minZ) : maxZ;
      const [x, y] = sampleFrustumXY(rng, z, 1.08, 0.04);
      return {
        x,
        y,
        z,
        maxZ,
        minZ,
        baseSize: 0.5 + rng() * 0.6,
        brightness: 0.42 + rng() * 0.5,
        speedMul: 0.82 + rng() * 0.34,
        twinkleSpeed: 0.55 + rng() * 1.35,
        twinklePhase: rng() * Math.PI * 2,
        twinkleAmp: 0.1 + rng() * 0.18,
        tint: pickTint(rng),
        isBright: false,
        inBand: false,
      };
    }

    // Bright guide stars: crisp, jewel-like pinpoints without blurry glare
    const minZ = 0.14;
    const maxZ = 1.72;
    const z = randomInitialZ ? minZ + Math.pow(rng(), 0.65) * (maxZ - minZ) : maxZ;
    const [x, y] = sampleFrustumXY(rng, z, 1.04, 0.08);
    return {
      x,
      y,
      z,
      maxZ,
      minZ,
      baseSize: 0.82 + rng() * 0.62,
      brightness: 0.74 + rng() * 0.26,
      speedMul: 0.88 + rng() * 0.3,
      twinkleSpeed: 0.38 + rng() * 0.85,
      twinklePhase: rng() * Math.PI * 2,
      twinkleAmp: 0.08 + rng() * 0.14,
      tint: pickTint(rng),
      isBright: true,
      inBand: false,
    };
  }

  function spawnCluster(
    rng: () => number,
    index: number,
    randomInitialZ: boolean
  ): StarCluster {
    const maxZ = 1.85;
    const z = randomInitialZ ? 0.88 + (index / 3) * 0.82 + rng() * 0.1 : maxZ;

    // Place primary cluster slightly lower-left (reminiscent of the Pleiades in bg_cosmos.jpg)
    let screenX: number;
    let screenY: number;
    if (randomInitialZ && index === 0) {
      screenX = -width * 0.16;
      screenY = height * 0.12;
    } else if (randomInitialZ && index === 1) {
      screenX = width * 0.26;
      screenY = -height * 0.18;
    } else {
      const angle = rng() * Math.PI * 2;
      const dist = Math.min(width, height) * (0.16 + rng() * 0.26);
      screenX = Math.cos(angle) * dist;
      screenY = Math.sin(angle) * dist;
    }

    const clusterRadius = Math.min(width, height) * 0.038 * z;
    const memberCount = 16 + Math.floor(rng() * 8);
    const members: ClusterStar[] = [];
    const tilt = rng() * Math.PI;
    const cosT = Math.cos(tilt);
    const sinT = Math.sin(tilt);
    for (let i = 0; i < memberCount; i++) {
      // Slightly elliptical, organic open-cluster scatter with 3-4 brighter core stars
      const isCore = i < 4;
      const r = (isCore ? rng() * 0.42 : Math.pow(rng(), 0.72)) * clusterRadius;
      const theta = rng() * Math.PI * 2;
      const lx = Math.cos(theta) * r * 1.25;
      const ly = Math.sin(theta) * r * 0.78;
      members.push({
        ox: lx * cosT - ly * sinT,
        oy: lx * sinT + ly * cosT,
        oz: (rng() - 0.5) * 0.035,
        size: isCore ? 0.85 + rng() * 0.45 : 0.4 + Math.pow(rng(), 2) * 0.6,
        brightness: isCore ? 0.78 + rng() * 0.22 : 0.35 + Math.pow(rng(), 1.4) * 0.5,
        tint: rng() < 0.5 ? 1 : 0,
        twinklePhase: rng() * Math.PI * 2,
      });
    }

    return {
      x: screenX * z,
      y: screenY * z,
      z,
      maxZ,
      members,
    };
  }

  function rebuildScene(): void {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas!.width = Math.max(1, Math.floor(width * dpr));
    canvas!.height = Math.max(1, Math.floor(height * dpr));

    const areaFactor = clamp((width * height) / (1440 * 900), 0.5, 1.35);
    const bandCount = Math.round(780 * areaFactor);
    const deepCount = Math.round(1150 * areaFactor);
    const midCount = Math.round(620 * areaFactor);
    const brightCount = Math.round(95 * areaFactor);

    const rng = createRng(20261225);
    stars = [];
    for (let i = 0; i < bandCount; i++) stars.push(spawnStar(rng, 'band', true));
    for (let i = 0; i < deepCount; i++) stars.push(spawnStar(rng, 'deep', true));
    for (let i = 0; i < midCount; i++) stars.push(spawnStar(rng, 'mid', true));
    for (let i = 0; i < brightCount; i++) stars.push(spawnStar(rng, 'bright', true));

    clusters = [
      spawnCluster(rng, 0, true),
      spawnCluster(rng, 1, true),
      spawnCluster(rng, 2, true),
    ];
  }

  const recycleRng = createRng(987654321);

  function renderFrame(dt: number): void {
    if (!ctx) return;

    const modalVisible = document.body.classList.contains('is-article-visible');
    const targetSpeed = modalVisible ? 0.32 : 1.0;
    currentSpeedScale += (targetSpeed - currentSpeedScale) * Math.min(1, dt * 3.5);

    const motionDt = reducedMotion ? 0 : dt * currentSpeedScale;
    elapsed += motionDt;

    // Smooth camera parallax + imperceptible autonomous drift
    const lerpRate = Math.min(1, dt * 2.2);
    parallaxX += (targetParallaxX - parallaxX) * lerpRate;
    parallaxY += (targetParallaxY - parallaxY) * lerpRate;

    const driftX = Math.sin(elapsed * 0.085) * 8 + Math.cos(elapsed * 0.045) * 4;
    const driftY = Math.cos(elapsed * 0.07) * 6 + Math.sin(elapsed * 0.04) * 3;
    const cx = width * 0.5 + parallaxX + driftX;
    const cy = height * 0.5 + parallaxY + driftY;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // 1. Pure abyssal deep-space black backdrop (zero lifted grey haze)
    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, width, height);

    // Base forward velocity: calm, contemplative voyage into deep space
    const baseSpeed = 0.05;
    const margin = 40;

    // 2. Cohesive open star clusters slowly gliding toward and past the viewer
    for (let i = 0; i < clusters.length; i++) {
      const cluster = clusters[i];
      if (motionDt > 0) {
        cluster.z -= baseSpeed * 0.65 * motionDt;
      }

      const centerSx = cx + cluster.x / cluster.z;
      const centerSy = cy + cluster.y / cluster.z;
      const outOfBounds =
        cluster.z <= 0.16 ||
        centerSx < -margin * 4 ||
        centerSx > width + margin * 4 ||
        centerSy < -margin * 4 ||
        centerSy > height + margin * 4;

      if (outOfBounds && motionDt > 0) {
        clusters[i] = spawnCluster(recycleRng, i, false);
        continue;
      }

      const depthFadeIn = 1 - smoothstep(cluster.maxZ * 0.72, cluster.maxZ, cluster.z);
      const depthFadeOut = smoothstep(0.16, 0.3, cluster.z);
      const clusterAlpha = depthFadeIn * depthFadeOut;
      if (clusterAlpha <= 0.01) continue;

      for (const m of cluster.members) {
        const mz = cluster.z + m.oz;
        if (mz <= 0.08) continue;
        const sx = cx + (cluster.x + m.ox) / mz;
        const sy = cy + (cluster.y + m.oy) / mz;
        if (sx < -16 || sx > width + 16 || sy < -16 || sy > height + 16) continue;

        const scale = 0.78 / Math.pow(mz, 0.68);
        const twinkle = 0.85 + 0.15 * Math.sin(elapsed * 0.9 + m.twinklePhase);
        const alpha = clamp(m.brightness * clusterAlpha * twinkle, 0, 1);
        const radius = clamp(m.size * scale, 0.4, 1.75);

        if (radius > 1.05) {
          const spriteSize = radius * 3.4;
          ctx.globalAlpha = alpha;
          ctx.drawImage(
            sprites[m.tint],
            sx - spriteSize * 0.5,
            sy - spriteSize * 0.5,
            spriteSize,
            spriteSize
          );
          ctx.globalAlpha = 1;
        } else {
          ctx.fillStyle = `rgba(${STAR_COLORS[m.tint]}, ${alpha.toFixed(3)})`;
          const d = Math.max(0.8, radius * 1.25);
          ctx.fillRect(sx - d * 0.5, sy - d * 0.5, d, d);
        }
      }
    }

    // 3. Multi-layer 3D perspective starfield (crisp astronomical pinpoints)
    ctx.globalAlpha = 1;
    for (let i = 0; i < stars.length; i++) {
      const s = stars[i];
      if (motionDt > 0) {
        s.z -= baseSpeed * s.speedMul * motionDt;
      }

      const invZ = 1 / s.z;
      const sx = cx + s.x * invZ;
      const sy = cy + s.y * invZ;

      const outOfView =
        s.z <= s.minZ ||
        sx < -margin ||
        sx > width + margin ||
        sy < -margin ||
        sy > height + margin;

      if (outOfView && motionDt > 0) {
        s.z = s.maxZ;
        if (s.inBand) {
          const [nx, ny] = sampleBandXY(recycleRng, s.maxZ);
          s.x = nx;
          s.y = ny;
        } else {
          const isDeep = s.minZ >= 0.7;
          const [nx, ny] = sampleFrustumXY(
            recycleRng,
            s.maxZ,
            isDeep ? 1.12 : 1.04,
            isDeep ? 0 : 0.04
          );
          s.x = nx;
          s.y = ny;
        }
        continue;
      }

      // Smooth fade-in from far deep space and gentle fade-out very close to lens
      const fadeIn = 1 - smoothstep(s.maxZ * 0.76, s.maxZ, s.z);
      const fadeNear = smoothstep(s.minZ, s.minZ + 0.14, s.z);
      const twinkle =
        1 -
        s.twinkleAmp +
        s.twinkleAmp * (0.5 + 0.5 * Math.sin(elapsed * s.twinkleSpeed + s.twinklePhase));
      const depthBoost = clamp(0.55 + 0.55 * (1 - s.z / s.maxZ), 0.45, 1.1);
      const alpha = clamp(s.brightness * fadeIn * fadeNear * twinkle * depthBoost, 0, 1);
      if (alpha <= 0.015) continue;

      const apparentSize = clamp(
        (s.baseSize * 0.8) / Math.pow(s.z, 0.65),
        0.4,
        s.isBright ? 2.15 : 1.55
      );

      if (s.isBright || apparentSize >= 1.18) {
        const spriteDim = apparentSize * 3.5;
        ctx.globalAlpha = alpha;
        ctx.drawImage(
          sprites[s.tint],
          sx - spriteDim * 0.5,
          sy - spriteDim * 0.5,
          spriteDim,
          spriteDim
        );
        ctx.globalAlpha = 1;
      } else {
        ctx.fillStyle = `rgba(${STAR_COLORS[s.tint]}, ${alpha.toFixed(3)})`;
        const d = Math.max(0.8, apparentSize * 1.25);
        ctx.fillRect(sx - d * 0.5, sy - d * 0.5, d, d);
      }
    }
  }

  function loop(now: number): void {
    const dt = lastTime ? Math.min((now - lastTime) / 1000, 0.05) : 0.016;
    lastTime = now;
    renderFrame(dt);
    if (!reducedMotion && !document.hidden) {
      rafId = window.requestAnimationFrame(loop);
    } else {
      rafId = null;
    }
  }

  function start(): void {
    if (rafId !== null) return;
    lastTime = 0;
    if (reducedMotion) {
      renderFrame(0);
      return;
    }
    rafId = window.requestAnimationFrame(loop);
  }

  function stop(): void {
    if (rafId !== null) {
      window.cancelAnimationFrame(rafId);
      rafId = null;
    }
  }

  // Initial setup + immediate first frame so there is no blank flash
  rebuildScene();
  renderFrame(0);
  bg.classList.add('is-cosmos-ready');

  if (!reducedMotion) {
    start();
  }

  // Resize handling with debounce
  let resizeTimer: number | undefined;
  window.addEventListener('resize', () => {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => {
      rebuildScene();
      if (reducedMotion || document.hidden) {
        renderFrame(0);
      }
    }, 120);
  });

  // Gentle desktop pointer parallax
  window.addEventListener(
    'pointermove',
    (e) => {
      if (e.pointerType !== 'mouse' || reducedMotion) return;
      const nx = (e.clientX / Math.max(width, 1) - 0.5) * 2;
      const ny = (e.clientY / Math.max(height, 1) - 0.5) * 2;
      targetParallaxX = -nx * 18;
      targetParallaxY = -ny * 12;
    },
    { passive: true }
  );

  window.addEventListener('pointerleave', () => {
    targetParallaxX = 0;
    targetParallaxY = 0;
  });

  // Pause animation when tab is hidden to conserve battery
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      stop();
    } else if (!reducedMotion) {
      start();
    }
  });

  // React to OS reduced-motion preference changes
  const onMotionPrefChange = (e: MediaQueryListEvent) => {
    reducedMotion = e.matches;
    if (reducedMotion) {
      stop();
      renderFrame(0);
    } else {
      start();
    }
  };
  if (typeof reducedMotionQuery.addEventListener === 'function') {
    reducedMotionQuery.addEventListener('change', onMotionPrefChange);
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initCosmosBackground);
} else {
  initCosmosBackground();
}
