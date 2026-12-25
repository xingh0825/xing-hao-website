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
  tint: 0 | 1 | 2; // 0: crisp white, 1: subtle cool blue-white, 2: subtle warm white
  isHero: boolean;
  hasFlare: boolean;
}

interface DustLayer {
  canvas: HTMLCanvasElement;
  phase: number;
  speed: number;
  rotation: number;
  rotSpeed: number;
  offsetX: number;
  offsetY: number;
  opacity: number;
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
  '214, 230, 255', // subtle cool blue-white
  '255, 244, 228', // subtle warm starlight
];

function clamp(v: number, min: number, max: number): number {
  return v < min ? min : v > max ? max : v;
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

/** Deterministic PRNG (Mulberry32) so initial starfield & dust always look artfully balanced */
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
  if (r < 0.82) return 0;
  if (r < 0.94) return 1;
  return 2;
}

/** Pre-render soft optical star halo sprites for each subtle color temperature */
function createStarSprites(): {
  soft: HTMLCanvasElement[];
  flare: HTMLCanvasElement[];
} {
  const soft: HTMLCanvasElement[] = [];
  const flare: HTMLCanvasElement[] = [];

  for (const rgb of STAR_COLORS) {
    // Crisp bright core + subtle optical halo
    const sc = document.createElement('canvas');
    sc.width = 48;
    sc.height = 48;
    const sctx = sc.getContext('2d');
    if (sctx) {
      const half = 24;
      const g = sctx.createRadialGradient(half, half, 0, half, half, half);
      g.addColorStop(0, 'rgba(255, 255, 255, 1)');
      g.addColorStop(0.18, `rgba(${rgb}, 0.95)`);
      g.addColorStop(0.4, `rgba(${rgb}, 0.30)`);
      g.addColorStop(0.72, `rgba(${rgb}, 0.06)`);
      g.addColorStop(1, `rgba(${rgb}, 0)`);
      sctx.fillStyle = g;
      sctx.fillRect(0, 0, 48, 48);
    }
    soft.push(sc);

    // Hero star with whisper-subtle astronomical diffraction cross
    const fc = document.createElement('canvas');
    fc.width = 64;
    fc.height = 64;
    const fctx = fc.getContext('2d');
    if (fctx) {
      const half = 32;
      const g = fctx.createRadialGradient(half, half, 0, half, half, half);
      g.addColorStop(0, 'rgba(255, 255, 255, 1)');
      g.addColorStop(0.14, `rgba(${rgb}, 0.96)`);
      g.addColorStop(0.34, `rgba(${rgb}, 0.28)`);
      g.addColorStop(0.68, `rgba(${rgb}, 0.05)`);
      g.addColorStop(1, `rgba(${rgb}, 0)`);
      fctx.fillStyle = g;
      fctx.fillRect(0, 0, 64, 64);

      fctx.save();
      fctx.translate(half, half);
      for (let i = 0; i < 2; i++) {
        const lg = fctx.createLinearGradient(-28, 0, 28, 0);
        lg.addColorStop(0, `rgba(${rgb}, 0)`);
        lg.addColorStop(0.42, `rgba(${rgb}, 0.16)`);
        lg.addColorStop(0.5, 'rgba(255, 255, 255, 0.48)');
        lg.addColorStop(0.58, `rgba(${rgb}, 0.16)`);
        lg.addColorStop(1, `rgba(${rgb}, 0)`);
        fctx.fillStyle = lg;
        fctx.fillRect(-28, -0.6, 56, 1.2);
        fctx.rotate(Math.PI / 2);
      }
      fctx.restore();
    }
    flare.push(fc);
  }

  return { soft, flare };
}

/** Pre-render monochromatic deep-space cosmic dust / faint Milky Way veil */
function createDustCanvas(seed: number): HTMLCanvasElement {
  const size = 512;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');
  if (!ctx) return c;

  const rng = createRng(seed);

  // Subtle diagonal galactic dust band reminiscent of monochrome deep-space photography
  const puffCount = 28;
  for (let i = 0; i < puffCount; i++) {
    const along = rng();
    const across = (rng() - 0.5) * 0.52;
    const px = size * (0.12 + along * 0.76 + across * 0.34);
    const py = size * (0.86 - along * 0.72 + across * 0.34);
    const radius = size * (0.14 + rng() * 0.24);
    const alpha = 0.022 + rng() * 0.032;
    const tone = rng() < 0.65 ? '178, 192, 214' : '202, 210, 224';

    const g = ctx.createRadialGradient(px, py, 0, px, py, radius);
    g.addColorStop(0, `rgba(${tone}, ${alpha})`);
    g.addColorStop(0.5, `rgba(${tone}, ${alpha * 0.45})`);
    g.addColorStop(1, `rgba(${tone}, 0)`);
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(px, py, radius, 0, Math.PI * 2);
    ctx.fill();
  }

  // Subtle dark absorption rifts for organic astronomical depth
  ctx.globalCompositeOperation = 'destination-out';
  for (let i = 0; i < 8; i++) {
    const px = size * (0.2 + rng() * 0.6);
    const py = size * (0.2 + rng() * 0.6);
    const radius = size * (0.08 + rng() * 0.14);
    const g = ctx.createRadialGradient(px, py, 0, px, py, radius);
    g.addColorStop(0, 'rgba(0, 0, 0, 0.36)');
    g.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(px, py, radius, 0, Math.PI * 2);
    ctx.fill();
  }

  // Soft outer radial mask so dust edges never clip while scaling toward camera
  ctx.globalCompositeOperation = 'destination-in';
  const mask = ctx.createRadialGradient(
    size / 2,
    size / 2,
    size * 0.12,
    size / 2,
    size / 2,
    size * 0.5
  );
  mask.addColorStop(0, 'rgba(0, 0, 0, 1)');
  mask.addColorStop(0.65, 'rgba(0, 0, 0, 0.72)');
  mask.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = mask;
  ctx.fillRect(0, 0, size, size);

  return c;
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
  let dustLayers: DustLayer[] = [];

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
        const dist = minR + rng() * Math.min(width, height) * 0.18;
        sx = Math.cos(angle) * dist;
        sy = Math.sin(angle) * dist;
      }
    }

    return [sx * z, sy * z];
  }

  function spawnStar(
    rng: () => number,
    layer: 'deep' | 'mid' | 'hero',
    randomInitialZ: boolean
  ): Star {
    if (layer === 'deep') {
      const minZ = 0.72;
      const maxZ = 1.95;
      const z = randomInitialZ ? minZ + rng() * (maxZ - minZ) : maxZ;
      const [x, y] = sampleFrustumXY(rng, z, 1.12);
      return {
        x,
        y,
        z,
        maxZ,
        minZ,
        baseSize: 0.55 + rng() * 0.65,
        brightness: 0.34 + rng() * 0.58,
        speedMul: 0.38 + rng() * 0.24,
        twinkleSpeed: 0.45 + rng() * 1.25,
        twinklePhase: rng() * Math.PI * 2,
        twinkleAmp: 0.14 + rng() * 0.26,
        tint: pickTint(rng),
        isHero: false,
        hasFlare: false,
      };
    }

    if (layer === 'mid') {
      const minZ = 0.1;
      const maxZ = 1.65;
      // Bias slightly toward mid-far depths so initial density matches steady-state 3D volume
      const z = randomInitialZ ? minZ + Math.pow(rng(), 0.58) * (maxZ - minZ) : maxZ;
      const [x, y] = sampleFrustumXY(rng, z, 1.08, 0.04);
      return {
        x,
        y,
        z,
        maxZ,
        minZ,
        baseSize: 0.65 + rng() * 0.78,
        brightness: 0.48 + rng() * 0.5,
        speedMul: 0.82 + rng() * 0.36,
        twinkleSpeed: 0.55 + rng() * 1.4,
        twinklePhase: rng() * Math.PI * 2,
        twinkleAmp: 0.1 + rng() * 0.2,
        tint: pickTint(rng),
        isHero: false,
        hasFlare: false,
      };
    }

    // Hero stars: brighter optical glow, occasional subtle diffraction spikes
    const minZ = 0.14;
    const maxZ = 1.7;
    const z = randomInitialZ ? minZ + Math.pow(rng(), 0.65) * (maxZ - minZ) : maxZ;
    const [x, y] = sampleFrustumXY(rng, z, 1.04, 0.08);
    return {
      x,
      y,
      z,
      maxZ,
      minZ,
      baseSize: 1.05 + rng() * 0.95,
      brightness: 0.76 + rng() * 0.24,
      speedMul: 0.9 + rng() * 0.32,
      twinkleSpeed: 0.4 + rng() * 0.9,
      twinklePhase: rng() * Math.PI * 2,
      twinkleAmp: 0.08 + rng() * 0.14,
      tint: pickTint(rng),
      isHero: true,
      hasFlare: rng() < 0.38,
    };
  }

  function spawnCluster(
    rng: () => number,
    index: number,
    randomInitialZ: boolean
  ): StarCluster {
    const maxZ = 1.85;
    const z = randomInitialZ ? 0.85 + (index / 3) * 0.85 + rng() * 0.1 : maxZ;

    // Place first cluster slightly below-left (reminiscent of the Pleiades in bg_cosmos.jpg)
    let screenX: number;
    let screenY: number;
    if (randomInitialZ && index === 0) {
      screenX = -width * 0.18;
      screenY = height * 0.14;
    } else if (randomInitialZ && index === 1) {
      screenX = width * 0.24;
      screenY = -height * 0.2;
    } else {
      const angle = rng() * Math.PI * 2;
      const dist = Math.min(width, height) * (0.16 + rng() * 0.26);
      screenX = Math.cos(angle) * dist;
      screenY = Math.sin(angle) * dist;
    }

    const clusterRadius = Math.min(width, height) * 0.036 * z;
    const memberCount = 20 + Math.floor(rng() * 10);
    const members: ClusterStar[] = [];
    for (let i = 0; i < memberCount; i++) {
      // Concentrated toward cluster core
      const r = (rng() + rng()) * 0.5 * clusterRadius;
      const theta = rng() * Math.PI * 2;
      members.push({
        ox: Math.cos(theta) * r,
        oy: Math.sin(theta) * r,
        oz: (rng() - 0.5) * 0.04,
        size: 0.55 + Math.pow(rng(), 2) * 0.95,
        brightness: 0.52 + Math.pow(rng(), 1.3) * 0.48,
        tint: rng() < 0.55 ? 1 : 0,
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
    const deepCount = Math.round(1350 * areaFactor);
    const midCount = Math.round(680 * areaFactor);
    const heroCount = Math.round(115 * areaFactor);

    const rng = createRng(20261225);
    stars = [];
    for (let i = 0; i < deepCount; i++) stars.push(spawnStar(rng, 'deep', true));
    for (let i = 0; i < midCount; i++) stars.push(spawnStar(rng, 'mid', true));
    for (let i = 0; i < heroCount; i++) stars.push(spawnStar(rng, 'hero', true));

    clusters = [
      spawnCluster(rng, 0, true),
      spawnCluster(rng, 1, true),
      spawnCluster(rng, 2, true),
    ];

    if (dustLayers.length === 0) {
      dustLayers = [
        {
          canvas: createDustCanvas(101),
          phase: 0.18,
          speed: 0.012,
          rotation: -0.08,
          rotSpeed: 0.003,
          offsetX: -0.04,
          offsetY: 0.02,
          opacity: 0.95,
        },
        {
          canvas: createDustCanvas(202),
          phase: 0.52,
          speed: 0.014,
          rotation: 0.16,
          rotSpeed: -0.0025,
          offsetX: 0.05,
          offsetY: -0.03,
          opacity: 0.85,
        },
        {
          canvas: createDustCanvas(303),
          phase: 0.84,
          speed: 0.011,
          rotation: -0.22,
          rotSpeed: 0.002,
          offsetX: 0.01,
          offsetY: 0.04,
          opacity: 0.8,
        },
      ];
    }
  }

  const recycleRng = createRng(987654321);

  function renderFrame(dt: number): void {
    if (!ctx) return;

    const modalVisible = document.body.classList.contains('is-article-visible');
    const targetSpeed = modalVisible ? 0.32 : 1.0;
    currentSpeedScale += (targetSpeed - currentSpeedScale) * Math.min(1, dt * 3.5);

    const motionDt = reducedMotion ? 0 : dt * currentSpeedScale;
    elapsed += motionDt;

    // Smooth camera parallax + imperceptible organic breathing drift
    const lerpRate = Math.min(1, dt * 2.2);
    parallaxX += (targetParallaxX - parallaxX) * lerpRate;
    parallaxY += (targetParallaxY - parallaxY) * lerpRate;

    const driftX = Math.sin(elapsed * 0.085) * 9 + Math.cos(elapsed * 0.045) * 5;
    const driftY = Math.cos(elapsed * 0.07) * 7 + Math.sin(elapsed * 0.04) * 4;
    const cx = width * 0.5 + parallaxX + driftX;
    const cy = height * 0.5 + parallaxY + driftY;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // 1. Deep obsidian space backdrop with subtle central depth gradient
    const bgGrad = ctx.createRadialGradient(
      cx,
      cy,
      0,
      width * 0.5,
      height * 0.5,
      Math.hypot(width, height) * 0.65
    );
    bgGrad.addColorStop(0, '#090b10');
    bgGrad.addColorStop(0.5, '#040508');
    bgGrad.addColorStop(1, '#010204');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, width, height);

    // 2. Slowly approaching monochromatic cosmic dust / Milky Way layers
    const maxDim = Math.max(width, height);
    for (const layer of dustLayers) {
      if (motionDt > 0) {
        layer.phase = (layer.phase + layer.speed * motionDt) % 1;
        layer.rotation += layer.rotSpeed * motionDt;
      }
      const scale = 0.82 + layer.phase * 1.48;
      const fade = Math.pow(Math.sin(layer.phase * Math.PI), 1.45);
      const alpha = fade * layer.opacity;
      if (alpha <= 0.005) continue;

      const drawSize = maxDim * scale;
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.translate(
        cx + layer.offsetX * width * scale,
        cy + layer.offsetY * height * scale
      );
      ctx.rotate(layer.rotation);
      ctx.drawImage(layer.canvas, -drawSize * 0.5, -drawSize * 0.5, drawSize, drawSize);
      ctx.restore();
    }

    // Base forward velocity: serene, unmistakable slow voyage into deep space
    const baseSpeed = 0.052;
    const margin = 48;

    // 3. Cohesive open star clusters slowly gliding toward and past the viewer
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
        if (sx < -24 || sx > width + 24 || sy < -24 || sy > height + 24) continue;

        const scale = 0.85 / Math.pow(mz, 0.72);
        const twinkle = 0.84 + 0.16 * Math.sin(elapsed * 0.9 + m.twinklePhase);
        const alpha = clamp(m.brightness * clusterAlpha * twinkle, 0, 1);
        const radius = clamp(m.size * scale, 0.45, 2.4);

        if (radius > 1.0) {
          const spriteSize = radius * 7.2;
          ctx.globalAlpha = alpha;
          ctx.drawImage(
            sprites.soft[m.tint],
            sx - spriteSize * 0.5,
            sy - spriteSize * 0.5,
            spriteSize,
            spriteSize
          );
          ctx.globalAlpha = 1;
        } else {
          ctx.fillStyle = `rgba(${STAR_COLORS[m.tint]}, ${alpha.toFixed(3)})`;
          const d = Math.max(0.85, radius * 1.35);
          ctx.fillRect(sx - d * 0.5, sy - d * 0.5, d, d);
        }
      }
    }

    // 4. Multi-layer 3D perspective starfield
    ctx.globalAlpha = 1;
    for (let i = 0; i < stars.length; i++) {
      const s = stars[i];
      const prevZ = s.z;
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
        // Recycle seamlessly back into deep space at maxZ
        s.z = s.maxZ;
        const isDeep = s.minZ >= 0.7;
        const [nx, ny] = sampleFrustumXY(
          recycleRng,
          s.maxZ,
          isDeep ? 1.12 : 1.04,
          isDeep ? 0 : 0.04
        );
        s.x = nx;
        s.y = ny;
        continue;
      }

      // Smooth distance fade-in from deep space and gentle near-camera fade-out
      const fadeIn = 1 - smoothstep(s.maxZ * 0.76, s.maxZ, s.z);
      const fadeNear = smoothstep(s.minZ, s.minZ + 0.14, s.z);
      const twinkle =
        1 -
        s.twinkleAmp +
        s.twinkleAmp * (0.5 + 0.5 * Math.sin(elapsed * s.twinkleSpeed + s.twinklePhase));
      const depthBoost = clamp(0.55 + 0.6 * (1 - s.z / s.maxZ), 0.45, 1.15);
      const alpha = clamp(s.brightness * fadeIn * fadeNear * twinkle * depthBoost, 0, 1);
      if (alpha <= 0.015) continue;

      const apparentSize = clamp(
        (s.baseSize * 0.85) / Math.pow(s.z, 0.7),
        0.45,
        s.isHero ? 3.5 : 2.2
      );

      // Whisper-subtle micro-trail on very close foreground stars to cue smooth forward travel
      if (!reducedMotion && s.z < 0.36 && prevZ > s.z) {
        const trailZ = Math.min(prevZ + baseSpeed * s.speedMul * 0.07, s.maxZ);
        const px = cx + s.x / trailZ;
        const py = cy + s.y / trailZ;
        const trailLen = Math.hypot(sx - px, sy - py);
        if (trailLen > 0.7 && trailLen < 16) {
          ctx.strokeStyle = `rgba(${STAR_COLORS[s.tint]}, ${(alpha * 0.22).toFixed(3)})`;
          ctx.lineWidth = Math.max(0.6, apparentSize * 0.7);
          ctx.beginPath();
          ctx.moveTo(px, py);
          ctx.lineTo(sx, sy);
          ctx.stroke();
        }
      }

      if (s.isHero || apparentSize >= 1.2) {
        const sprite = s.hasFlare && s.z < 0.9 ? sprites.flare[s.tint] : sprites.soft[s.tint];
        const spriteDim = apparentSize * (s.hasFlare ? 10.5 : 7.0);
        ctx.globalAlpha = alpha;
        ctx.drawImage(sprite, sx - spriteDim * 0.5, sy - spriteDim * 0.5, spriteDim, spriteDim);
        ctx.globalAlpha = 1;
      } else {
        ctx.fillStyle = `rgba(${STAR_COLORS[s.tint]}, ${alpha.toFixed(3)})`;
        const d = Math.max(0.85, apparentSize * 1.35);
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
      targetParallaxX = -nx * 20;
      targetParallaxY = -ny * 14;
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
