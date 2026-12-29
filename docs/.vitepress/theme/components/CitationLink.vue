<script setup>
import { computed } from 'vue'

const props = defineProps({
  url: { type: String, required: true },
  label: { type: String, default: '' },
})

const faviconUrl = computed(() => {
  try {
    return `https://www.google.com/s2/favicons?domain=${new URL(props.url).hostname}&sz=32`
  } catch {
    return ''
  }
})
</script>

<template>
  <a :href="url" class="citation-link" rel="noopener noreferrer">
    <img v-if="faviconUrl" :src="faviconUrl" alt="" loading="lazy" class="favicon-icon" />
    {{ label || 'منبع' }}
  </a>
</template>

<style scoped>
.citation-link {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  color: var(--vp-c-brand-1);
  text-decoration: none;
  text-underline-offset: 3px;
}
.citation-link:hover {
  text-decoration: underline;
}
.favicon-icon {
  width: 15px;
  height: 15px;
  border: 0;
  border-radius: 3px;
}
</style>
