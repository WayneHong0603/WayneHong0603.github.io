<script setup lang="ts">
import { onMounted, onUnmounted, ref, watch } from "vue";

// Floating particles drawn on a canvas that fills its positioned parent.
// It only animates while visible, active and motion is allowed.
const props = withDefaults(
  defineProps<{
    /** Particles per 10,000 px² of canvas area. */
    density?: number;
    maxCount?: number;
    active?: boolean;
    /** Scales brightness (and slightly size); 1 is the base look. */
    intensity?: number;
  }>(),
  { density: 0.9, maxCount: 70, active: true, intensity: 1 },
);

interface Particle {
  x: number;
  y: number;
  r: number;
  vy: number;
  drift: number;
  phase: number;
  twinkle: number;
  white: boolean;
}

const canvas = ref<HTMLCanvasElement | null>(null);
let ctx: CanvasRenderingContext2D | null = null;
let particles: Particle[] = [];
let width = 0;
let height = 0;
let frame = 0;
let visible = false;
let reducedMotion = false;
let resizeObserver: ResizeObserver | undefined;
let intersectionObserver: IntersectionObserver | undefined;
let motionQuery: MediaQueryList | undefined;

function spawn(atBottom = false): Particle {
  return {
    x: Math.random() * width,
    y: atBottom ? height + Math.random() * 20 : Math.random() * height,
    r: 0.6 + Math.random() * 1.6,
    vy: 0.08 + Math.random() * 0.28,
    drift: 0.2 + Math.random() * 0.6,
    phase: Math.random() * Math.PI * 2,
    twinkle: 0.6 + Math.random() * 1.4,
    white: Math.random() < 0.25,
  };
}

function resize() {
  const el = canvas.value;
  if (!el || !ctx) return;
  const rect = el.getBoundingClientRect();
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  width = rect.width;
  height = rect.height;
  el.width = Math.round(width * ratio);
  el.height = Math.round(height * ratio);
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  const count = Math.min(
    props.maxCount,
    Math.round(((width * height) / 10000) * props.density),
  );
  particles = Array.from({ length: count }, () => spawn());
  draw(performance.now());
}

function draw(time: number) {
  if (!ctx) return;
  ctx.clearRect(0, 0, width, height);
  const t = time / 1000;
  for (const p of particles) {
    const alpha = Math.min(
      1,
      (0.25 + 0.55 * (0.5 + 0.5 * Math.sin(t * p.twinkle + p.phase))) *
        props.intensity,
    );
    const x = p.x + Math.sin(t * 0.5 + p.phase) * p.drift * 6;
    ctx.beginPath();
    ctx.arc(x, p.y, p.r * (1 + (props.intensity - 1) * 0.5), 0, Math.PI * 2);
    ctx.fillStyle = p.white
      ? `rgba(232, 241, 255, ${alpha})`
      : `rgba(128, 183, 255, ${alpha})`;
    ctx.fill();
  }
}

function step(time: number) {
  frame = 0;
  for (const p of particles) {
    p.y -= p.vy;
    if (p.y < -10) Object.assign(p, spawn(true));
  }
  draw(time);
  schedule();
}

function running() {
  return visible && props.active && !reducedMotion && !document.hidden;
}
function schedule() {
  if (!frame && running()) frame = requestAnimationFrame(step);
}
function stop() {
  cancelAnimationFrame(frame);
  frame = 0;
}
function update() {
  if (running()) schedule();
  else stop();
}
function onMotionChange() {
  reducedMotion = !!motionQuery?.matches;
  update();
}

onMounted(() => {
  const el = canvas.value;
  if (!el) return;
  ctx = el.getContext("2d");
  motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  reducedMotion = motionQuery.matches;
  motionQuery.addEventListener("change", onMotionChange);
  document.addEventListener("visibilitychange", update);
  resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(el);
  intersectionObserver = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    update();
  });
  intersectionObserver.observe(el);
  resize();
});
onUnmounted(() => {
  stop();
  resizeObserver?.disconnect();
  intersectionObserver?.disconnect();
  motionQuery?.removeEventListener("change", onMotionChange);
  document.removeEventListener("visibilitychange", update);
});
watch(() => props.active, update);
</script>

<template>
  <canvas ref="canvas" class="particle-field" aria-hidden="true"></canvas>
</template>
