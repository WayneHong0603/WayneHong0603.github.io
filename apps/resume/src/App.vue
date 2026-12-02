<script setup lang="ts">
import { onMounted } from "vue";
import { profile, skillSets } from "./data/resume";
import { useReadingExperience } from "./composables/useReadingExperience";
import { restoreLocale, useLocale } from "./composables/useLocale";
import SiteHeader from "./components/SiteHeader.vue";
import SignalField from "./components/SignalField.vue";
import FeaturedWork from "./components/FeaturedWork.vue";
import Lines from "./components/Lines.vue";
import ParticleField from "./components/ParticleField.vue";

const {
  activeSection,
  reducedMotion,
  showHeaderName,
  scrolled,
} = useReadingExperience();
const { c } = useLocale();
// Marks keywords (rating, award) so they can be styled apart from the
// sentence, and turns the event name into a link.
const links: Record<string, string> = { "Intel DevCup 2022": profile.links.devcup };
const highlight = (text: string) =>
  text
    .split(/(Excellent|Honorable Mention|佳作|Intel DevCup 2022)/)
    .filter(Boolean)
    .map((part) => ({
      text: part,
      href: links[part],
      hit: ["Excellent", "Honorable Mention", "佳作"].includes(part),
    }));
const evidenceIcons = [profile.icons.years, profile.icons.led, profile.icons.rating];
onMounted(restoreLocale);
</script>

<template>
  <div
    :class="['site-shell', { 'motion-paused': reducedMotion }]"
  >
    <SiteHeader
      :active-section="activeSection"
      :show-name="showHeaderName"
    />
    <main id="main" tabindex="-1">
      <section id="intro" class="hero dark-section" data-section>
        <ParticleField :density="1.08" :max-count="84" :intensity="1.2" />
        <div class="hero-grid content-width">
          <div class="hero-copy">
            <h1 class="hero-name name-en hero-enter">{{ profile.name }}</h1>
            <p class="hero-tagline hero-enter">
              {{ c.hero.tagline[0] }} <span>·</span> {{ c.hero.tagline[1] }}
              <span>·</span> {{ c.hero.tagline[2] }}
            </p>
            <ul class="hero-facts">
              <li class="hero-role hero-fact">
                <span
                  v-for="part in c.hero.eyebrow.split(/[·．]/)"
                  :key="part"
                  >{{ part.trim() }}</span
                >
              </li>
              <li class="hero-fact">
                {{ c.hero.degree.join(" ") }}<br />{{
                  c.hero.school.join(" ")
                }}
              </li>
              <li>
                <dl class="hero-contact">
                  <dt class="label hero-fact">{{ c.hero.emailLabel }}</dt>
                  <dd class="hero-fact">{{ profile.email }}</dd>
                  <dt class="label hero-fact">{{ c.hero.locationLabel }}</dt>
                  <dd class="hero-fact">{{ profile.location }}</dd>
                </dl>
              </li>
            </ul>
          </div>
          <div class="hero-art hero-enter">
            <SignalField />
            <figure class="portrait-frame">
              <img
                :src="profile.portrait"
                :alt="c.hero.portraitAlt"
                width="540"
                height="720"
                fetchpriority="high"
              />
            </figure>
          </div>
        </div>
        <div class="hero-footer content-width">
          <a
            href="#expertise"
            :class="['scroll-cue', { 'is-hidden': scrolled }]"
            :tabindex="scrolled ? -1 : undefined"
            >{{ c.hero.scrollCue }} <span aria-hidden="true">↓</span></a
          >
        </div>
      </section>

      <section
        id="expertise"
        data-section
        class="expertise-section section-pad"
      >
        <div class="content-width">
          <h2 class="section-label">
            <span class="index">01 /</span> {{ c.expertise.eyebrow }}
          </h2>
          <div class="about-text" data-reveal>
            <p v-for="(paragraph, i) in c.expertise.about" :key="i">
              <template v-for="(part, k) in highlight(paragraph)" :key="k"
                ><a
                  v-if="part.href"
                  :href="part.href"
                  target="_blank"
                  rel="noopener noreferrer"
                  >{{ part.text }}</a
                ><span v-else-if="part.hit" class="highlight">{{
                  part.text
                }}</span
                ><template v-else>{{ part.text }}</template></template
              >
            </p>
          </div>
          <div class="evidence-strip" data-reveal>
            <div
              v-for="(item, i) in c.expertise.evidence"
              :key="i"
            >
              <div class="evidence-head">
                <img
                  class="evidence-icon"
                  :src="evidenceIcons[i]"
                  alt=""
                  width="160"
                  height="160"
                />
                <span class="evidence-value">{{ item.title }}</span>
              </div>
              <p>
                <template v-for="(part, k) in highlight(item.text)" :key="k"
                  ><span v-if="part.hit" class="highlight">{{ part.text }}</span
                  ><template v-else>{{ part.text }}</template></template
                >
              </p>
            </div>
          </div>
          <div class="toolkit-header" data-reveal>
            <h3>{{ c.expertise.toolkit }}</h3>
          </div>
          <div class="skill-groups">
            <article
              v-for="(group, i) in c.expertise.skillGroups"
              :key="i"
              data-reveal
            >
              <h4>{{ group.title }}</h4>
              <p>{{ group.description }}</p>
              <ul class="tags">
                <li v-for="skill in skillSets[i]" :key="skill">{{ skill }}</li>
              </ul>
            </article>
          </div>
        </div>
      </section>

      <FeaturedWork />

      <section
        id="journey"
        data-section
        class="journey-section dark-section section-pad"
      >
        <div class="content-width">
          <h2 class="section-label">
            <span class="index">03 /</span> {{ c.journey.eyebrow }}
          </h2>
          <div class="heading-row" data-reveal>
            <p class="journey-tenure">
              <strong>ASUS</strong><br />{{ c.journey.tenure }}<br /><span
                class="mono"
                >{{ profile.location }}</span
              >
            </p>
          </div>
          <ol class="timeline">
            <li
              v-for="(step, i) in c.journey.career"
              :key="step.iso"
              :class="{ current: i === c.journey.career.length - 1 }"
              data-reveal
            >
              <span class="timeline-dot" aria-hidden="true"></span
              ><time :datetime="step.iso" class="mono">{{ step.date }}</time>
              <h3>{{ step.title }}</h3>
              <span
                v-if="i === c.journey.career.length - 1"
                class="current-label mono"
                >{{ c.journey.currentLabel }}</span
              >
            </li>
          </ol>
        </div>
      </section>

      <section
        id="credentials"
        data-section
        class="credentials-section section-pad"
      >
        <div class="content-width">
          <h2 class="section-label">
            <span class="index">04 /</span> {{ c.credentials.eyebrow }}
          </h2>
          <div class="patents-layout">
            <div class="patent-feature" data-reveal>
              <p class="eyebrow">{{ c.credentials.leadEyebrow }}</p>
              <h3>{{ c.credentials.leadPatent }}</h3>
            </div>
            <div class="patent-contributions" data-reveal>
              <p class="eyebrow">{{ c.credentials.contributorEyebrow }}</p>
              <ol>
                <li v-for="(patent, i) in c.credentials.patents" :key="patent">
                  <span class="mono">0{{ i + 1 }}</span>
                  <h3>{{ patent }}</h3>
                </li>
              </ol>
              <p class="patent-note">{{ c.credentials.patentNote }}</p>
            </div>
          </div>
        </div>
      </section>

      <section
        id="contact"
        data-section
        class="contact-section dark-section section-pad"
      >
        <div class="content-width">
          <div class="contact-heading" data-reveal>
            <h2>
              <Lines :lines="c.contact.heading.lines" /><br /><span
                class="accent"
                >{{ c.contact.heading.accent }}</span
              >
            </h2>
          </div>
          <div class="contact-bottom" data-reveal>
            <p>{{ c.contact.text }}</p>
          </div>
          <footer class="site-footer">
            <p>{{ c.contact.tagline }}</p>
            <a href="#intro" class="mono">{{ c.contact.backToTop }}</a>
          </footer>
        </div>
      </section>
    </main>
  </div>
</template>
