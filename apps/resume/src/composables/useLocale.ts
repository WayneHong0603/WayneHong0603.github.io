import { computed, ref } from "vue";
import { content, localeOptions, type Locale } from "../data/content";

const storageKey = "wayne-site-locale";
const locale = ref<Locale>("en");

function applyDocument(next: Locale) {
  const copy = content[next];
  document.documentElement.lang = next;
  document.title = copy.meta.title;
  document
    .querySelector('meta[name="description"]')
    ?.setAttribute("content", copy.meta.description);
}

export function setLocale(next: Locale) {
  locale.value = next;
  applyDocument(next);
  try {
    localStorage.setItem(storageKey, next);
  } catch {
    // Storage can be blocked; the choice then lasts for this visit only.
  }
}

// Called after mount so the prerendered English markup hydrates unchanged.
export function restoreLocale() {
  try {
    const stored = localStorage.getItem(storageKey);
    const match = localeOptions.find((option) => option.id === stored);
    if (match && match.id !== locale.value) {
      locale.value = match.id;
      applyDocument(match.id);
    }
  } catch {
    // Storage can be blocked; keep the default language.
  }
}

export function useLocale() {
  const c = computed(() => content[locale.value]);
  return { locale, c, setLocale };
}
