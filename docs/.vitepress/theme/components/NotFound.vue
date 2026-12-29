<script setup>
import { computed } from 'vue'
import { useData, withBase } from 'vitepress'

const { lang } = useData()
const fa = computed(() => lang.value.startsWith('fa'))
</script>

<template>
  <div class="notebook not-found">
    <p class="code">404</p>
    <h1>{{ fa ? 'این صفحه نیست' : "This page isn't here" }}</h1>
    <p class="intro">
      {{
        fa
          ? 'یا لینک اشتباه است، یا یادداشت جابه‌جا شده. از فهرست یادداشت‌ها پیدایش می‌کنید.'
          : 'Either the link is wrong or the note moved. The index should have it.'
      }}
    </p>
    <p class="more">
      <a :href="withBase(fa ? '/topics/' : '/en/topics/')">
        {{ fa ? 'فهرست یادداشت‌ها' : 'All notes' }}
      </a>
    </p>
  </div>
</template>

<style scoped>
.not-found .code {
  font-size: 0.9rem;
  font-weight: 800;
  color: var(--vp-c-brand-1);
  margin: 0 0 6px;
  direction: ltr;
  text-align: start;
}
</style>
