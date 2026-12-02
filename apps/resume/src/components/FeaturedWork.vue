<script setup lang="ts">
import { useLocale } from "../composables/useLocale";
import { projectMedia } from "../data/resume";
import ProjectShots from "./ProjectShots.vue";
const { c } = useLocale();
</script>

<template>
  <section id="work" data-section class="work-section section-pad">
    <div class="content-width">
      <h2 class="section-label">
        <span class="index">02 /</span> {{ c.work.eyebrow }}
      </h2>
      <div class="plain-stories">
      <article
        v-for="project in c.work.projects"
        :key="project.number"
        class="plain-story"
      >
        <div class="project-intro" data-reveal>
          <div class="project-title">
            <img
              class="project-logo"
              :src="projectMedia[project.number].logo"
              alt=""
              width="56"
              height="56"
            />
            <h3>{{ project.name }}</h3>
          </div>
          <p class="project-period">{{ project.period }}</p>
          <p v-if="project.headline" class="project-headline">
            {{ project.headline }}
          </p>
        </div>
        <div class="plain-shots">
          <ProjectShots :number="project.number" />
        </div>
        <div class="project-narrative" data-reveal>
          <div class="narrative-row">
            <span>{{ c.work.labels.challenge }}</span>
            <p>{{ project.challenge }}</p>
          </div>
          <div class="narrative-row">
            <span>{{ c.work.labels.role }}</span>
            <p>{{ project.approach }}</p>
          </div>
          <div class="narrative-row outcome">
            <span>{{ c.work.labels.outcome }}</span>
            <p>{{ project.outcome }}</p>
          </div>
          <ul class="tags" :aria-label="c.work.tagsLabel">
            <li v-for="tag in project.responsibilities" :key="tag">
              {{ tag }}
            </li>
          </ul>
        </div>
      </article>
      </div>
    </div>
  </section>
</template>
