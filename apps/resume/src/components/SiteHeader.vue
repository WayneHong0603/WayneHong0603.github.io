<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from "vue";
import { localeOptions } from "../data/content";
import { useLocale } from "../composables/useLocale";
import { profile } from "../data/resume";
import ParticleField from "./ParticleField.vue";
defineProps<{
  activeSection: string;
  showName: boolean;
}>();
const { locale, c, setLocale } = useLocale();
const currentName = computed(
  () => localeOptions.find((option) => option.id === locale.value)?.name,
);
// Cycles to the next language, so the whole control acts as one switch.
function toggleLocale() {
  const index = localeOptions.findIndex((option) => option.id === locale.value);
  setLocale(localeOptions[(index + 1) % localeOptions.length].id);
}
const menuOpen = ref(false);
const menuButton = ref<HTMLButtonElement | null>(null);
const nav = ref<HTMLElement | null>(null);
// Listens on the document so Escape works wherever focus is (Safari does not
// focus a button on tap).
function closeWithEscape(event: KeyboardEvent) {
  if (event.key !== "Escape" || !menuOpen.value) return;
  menuOpen.value = false;
  menuButton.value?.focus();
}
// Scrolls with the page's own scroll-behavior, so reduced motion still jumps.
function backToTop() {
  menuOpen.value = false;
  window.scrollTo({ top: 0 });
}
// A press anywhere outside the dropdown and its toggle closes the menu.
function closeOnOutsidePress(event: PointerEvent) {
  if (!menuOpen.value) return;
  const target = event.target as Node;
  if (nav.value?.contains(target) || menuButton.value?.contains(target)) return;
  menuOpen.value = false;
}
onMounted(() => {
  document.addEventListener("keydown", closeWithEscape);
  document.addEventListener("pointerdown", closeOnOutsidePress);
});
onUnmounted(() => {
  document.removeEventListener("keydown", closeWithEscape);
  document.removeEventListener("pointerdown", closeOnOutsidePress);
});
</script>

<template>
  <a class="skip-link" href="#main">{{ c.header.skipLink }}</a>
  <header class="site-header">
    <div class="header-inner">
      <button
        class="lang-switch"
        :aria-label="`${c.header.language}: ${currentName}`"
        @click="toggleLocale"
      >
        <span
          v-for="option in localeOptions"
          :key="option.id"
          :lang="option.id"
          :class="['lang-option', { active: locale === option.id }]"
          aria-hidden="true"
          >{{ option.label }}</span
        >
      </button>
      <nav
        id="primary-nav"
        ref="nav"
        :aria-label="c.header.navLabel"
        :class="['primary-nav', { 'is-open': menuOpen }]"
      >
        <a
          v-for="(link, i) in c.header.links"
          :key="link.id"
          :style="{ '--i': i }"
          :href="`#${link.id}`"
          :aria-current="activeSection === link.id ? 'location' : undefined"
          @click="menuOpen = false"
          >{{ link.title }}</a
        >
      </nav>
      <a
        href="#intro"
        :class="['header-name', 'name-en', { visible: showName }]"
        :aria-hidden="!showName"
        :title="c.contact.backToTop"
        @click.prevent="backToTop"
        ><ParticleField :density="14" :max-count="16" :active="showName" />{{
          profile.name
        }}</a
      >
      <div class="header-actions">
        <button
          ref="menuButton"
          class="menu-toggle"
          :aria-expanded="menuOpen"
          aria-controls="primary-nav"
          @click="menuOpen = !menuOpen"
        >
          {{ menuOpen ? c.header.menuClose : c.header.menuOpen }}
        </button>
      </div>
    </div>
    <div class="reading-progress" aria-hidden="true"></div>
  </header>
</template>
