<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from "vue";
import { useLocale } from "../composables/useLocale";
import { projectMedia } from "../data/resume";
const props = defineProps<{ number: string }>();
const { c } = useLocale();
const root = ref<HTMLElement | null>(null);
const track = ref<HTMLElement | null>(null);
const index = ref(0);
const media = computed(() => projectMedia[props.number]);
const info = computed(() =>
  c.value.work.projects.find((project) => project.number === props.number),
);
const count = computed(() => media.value?.shots.length ?? 0);

const autoplayMs = 2000;
let timer = 0;
let hovering: boolean = false;
let focused: boolean = false;
let touching: boolean = false;
let visible: boolean = false;
let reducedMotion = false;
let observer: IntersectionObserver | undefined;

// The track scrolls natively (touch swipe, snap); the index just follows it.
function onScroll() {
  const el = track.value;
  if (el && el.clientWidth) {
    index.value = Math.round(el.scrollLeft / el.clientWidth);
  }
}
function goTo(next: number) {
  const el = track.value;
  if (!el) return;
  el.scrollTo({ left: next * el.clientWidth, behavior: "smooth" });
}
function next() {
  goTo(index.value + 1 >= count.value ? 0 : index.value + 1);
}
// Restarting the timer on every manual move keeps a click from being
// followed immediately by an automatic advance.
function startTimer() {
  window.clearInterval(timer);
  timer = window.setInterval(() => {
    const paused = hovering || focused || touching || reducedMotion;
    if (count.value > 1 && visible && !paused && !document.hidden) next();
  }, autoplayMs);
}
function advance() {
  next();
  startTimer();
}
function onEnter(event: PointerEvent) {
  hovering = event.pointerType === "mouse";
}
function onLeave() {
  hovering = false;
}
// Only keyboard focus pauses autoplay; a mouse click also focuses the track.
function onFocusIn(event: FocusEvent) {
  focused = (event.target as HTMLElement).matches(":focus-visible");
}
function onFocusOut() {
  focused = false;
}
function onDown(event: PointerEvent) {
  touching = event.pointerType !== "mouse";
}
function onUp() {
  touching = false;
  startTimer();
}
function jump(i: number) {
  goTo(i);
  startTimer();
}

const motionQuery =
  typeof window === "undefined"
    ? undefined
    : window.matchMedia("(prefers-reduced-motion: reduce)");
function updateMotion() {
  reducedMotion = !!motionQuery?.matches;
}

onMounted(() => {
  updateMotion();
  motionQuery?.addEventListener("change", updateMotion);
  if (root.value) {
    observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    observer.observe(root.value);
  }
  startTimer();
});
onUnmounted(() => {
  window.clearInterval(timer);
  motionQuery?.removeEventListener("change", updateMotion);
  observer?.disconnect();
});
</script>

<template>
  <div
    v-if="media && info"
    ref="root"
    class="project-shots"
    role="group"
    aria-roledescription="carousel"
    :aria-label="info.name"
    @pointerenter="onEnter"
    @pointerleave="onLeave"
    @pointerdown="onDown"
    @pointerup="onUp"
    @pointercancel="onUp"
    @focusin="onFocusIn"
    @focusout="onFocusOut"
  >
    <div
      ref="track"
      class="shots-track"
      tabindex="0"
      @scroll.passive="onScroll"
      @click="advance"
      @keydown.left.prevent="jump(Math.max(0, index - 1))"
      @keydown.right.prevent="advance"
      @keydown.enter.prevent="advance"
    >
      <figure
        v-for="(shot, i) in media.shots"
        :key="shot.src"
        class="shot"
        :style="{ aspectRatio: media.ratio }"
        role="group"
        aria-roledescription="slide"
        :aria-label="`${i + 1} / ${count}`"
      >
        <img
          :src="shot.src"
          :alt="info.shots[i]?.alt ?? ''"
          :width="shot.width"
          :height="shot.height"
          loading="lazy"
          decoding="async"
        />
      </figure>
    </div>
    <div v-if="count > 1" class="shots-dots">
      <button
        v-for="(_, i) in media.shots"
        :key="i"
        :aria-label="`${c.work.carousel.slide} ${i + 1}`"
        :aria-current="index === i"
        @click="jump(i)"
      ></button>
    </div>
  </div>
</template>
