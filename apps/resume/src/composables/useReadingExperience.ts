import { onMounted, onUnmounted, ref } from "vue";

export function useReadingExperience() {
  const activeSection = ref("intro");
  const reducedMotion = ref(false);
  const showHeaderName = ref(false);
  // True once the page has left the very top.
  const scrolled = ref(false);
  let cleanup = () => {};

  onMounted(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => {
      reducedMotion.value = media.matches;
    };
    updatePreference();
    media.addEventListener("change", updatePreference);

    const sections = [
      ...document.querySelectorAll<HTMLElement>("[data-section]"),
    ];
    const heroName = document.querySelector<HTMLElement>(".hero-name");
    const header = document.querySelector<HTMLElement>(".site-header");
    const root = document.documentElement;
    let frame = 0;
    const readPosition = () => {
      frame = 0;
      scrolled.value = window.scrollY > 4;
      // The header shows the name only once the hero name has scrolled under it.
      showHeaderName.value =
        !!heroName &&
        !!header &&
        heroName.getBoundingClientRect().bottom <= header.offsetHeight;
      const reference = window.innerHeight * 0.35;
      let current = sections[0]?.id ?? "intro";
      for (const section of sections) {
        if (section.getBoundingClientRect().top <= reference)
          current = section.id;
      }
      activeSection.value = current;
      const distance =
        document.documentElement.scrollHeight - window.innerHeight;
      // A CSS variable keeps scroll updates out of Vue's render path.
      root.style.setProperty(
        "--progress",
        String(
          distance > 0 ? Math.max(0, Math.min(1, window.scrollY / distance)) : 0,
        ),
      );
    };
    const scheduleRead = () => {
      if (!frame) frame = requestAnimationFrame(readPosition);
    };
    // A pinned label taller than ~14% of the screen (large system text,
    // landscape phones) would hide too much content, so it scrolls instead.
    const labels = [...document.querySelectorAll<HTMLElement>(".section-label")];
    const fitLabels = () => {
      for (const label of labels) {
        label.classList.remove("is-tall");
        label.classList.toggle("is-tall", label.offsetHeight > window.innerHeight * 0.14);
      }
    };
    const onResize = () => {
      fitLabels();
      scheduleRead();
    };
    window.addEventListener("scroll", scheduleRead, { passive: true });
    window.addEventListener("resize", onResize);
    // Labels also change height on language switch and web-font swap.
    const labelObserver = new ResizeObserver(fitLabels);
    labels.forEach((label) => labelObserver.observe(label));
    readPosition();

    const revealObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            revealObserver.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -25px 0px" },
    );
    document
      .querySelectorAll<HTMLElement>("[data-reveal]")
      .forEach((element) => {
        if (element.getBoundingClientRect().top > window.innerHeight)
          element.classList.add("reveal-ready");
        revealObserver.observe(element);
      });
    cleanup = () => {
      media.removeEventListener("change", updatePreference);
      window.removeEventListener("scroll", scheduleRead);
      window.removeEventListener("resize", onResize);
      labelObserver.disconnect();
      cancelAnimationFrame(frame);
      revealObserver.disconnect();
    };
  });

  onUnmounted(() => cleanup());
  return {
    activeSection,
    reducedMotion,
    showHeaderName,
    scrolled,
  };
}
