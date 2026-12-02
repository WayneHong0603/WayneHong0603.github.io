<script setup lang="ts">
defineProps<{ lines: string[] }>();
</script>

<template>
  <template v-for="(line, i) in lines" :key="i"
    ><br v-if="i" />{{ line }}</template
  >
</template>
