<script setup lang="ts">
const lines = Array.from({ length: 27 }, (_, index) => {
  const y = 56 + index * 16;
  const points = Array.from({ length: 51 }, (_, xIndex) => {
    const x = xIndex * 12;
    const envelope = Math.sin((Math.PI * xIndex) / 50) ** 2;
    const wave =
      Math.sin(xIndex * 0.24 + index * 0.16) *
      envelope *
      (36 + 30 * Math.sin(index * 0.1));
    return `${xIndex === 0 ? "M" : "L"}${x.toFixed(1)},${(y + wave).toFixed(1)}`;
  }).join(" ");
  return points;
});
</script>

<template>
  <svg
    class="signal-field"
    viewBox="0 0 600 530"
    fill="none"
    aria-hidden="true"
  >
    <g class="field-lines">
      <path
        v-for="(line, i) in lines"
        :key="i"
        :d="line"
        stroke="currentColor"
        :opacity="0.14 + i / 90"
        stroke-width=".8"
      />
    </g>
    <circle
      cx="305"
      cy="265"
      r="210"
      stroke="currentColor"
      stroke-opacity=".2"
      stroke-dasharray="3 11"
    />
    <circle
      cx="305"
      cy="265"
      r="155"
      stroke="currentColor"
      stroke-opacity=".08"
    />
  </svg>
</template>
