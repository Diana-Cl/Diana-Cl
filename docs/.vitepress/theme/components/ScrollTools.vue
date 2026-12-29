<script setup>
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useData, useRoute } from 'vitepress'

// Reading progress along the top edge, plus a back-to-top button that
// shows up once you've scrolled a fair way down.
const { lang } = useData()
const route = useRoute()
const fa = computed(() => lang.value.startsWith('fa'))

const progress = ref(0)
const showTop = ref(false)
let ticking = false

function update() {
  ticking = false
  const doc = document.documentElement
  const max = doc.scrollHeight - window.innerHeight
  progress.value = max > 0 ? Math.min(1, window.scrollY / max) : 0
  showTop.value = window.scrollY > 600
}

function onScroll() {
  if (!ticking) {
    ticking = true
    requestAnimationFrame(update)
  }
}

function toTop() {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' })
}

onMounted(() => {
  update()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onScroll, { passive: true })
})
onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('resize', onScroll)
})

// A new page starts at the top; don't carry the old page's progress over.
watch(() => route.path, () => requestAnimationFrame(update))
</script>

<template>
  <div
    class="reading-progress"
    role="progressbar"
    aria-hidden="true"
    :style="{ '--progress': progress }"
  >
    <div class="reading-progress-fill"></div>
  </div>
  <button
    class="back-to-top"
    :class="{ visible: showTop }"
    type="button"
    :aria-label="fa ? 'برگشت به بالا' : 'Back to top'"
    :tabindex="showTop ? 0 : -1"
    @click="toTop"
  >
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
      <path
        d="M12 19V5m0 0-6 6m6-6 6 6"
        fill="none"
        stroke="currentColor"
        stroke-width="2.2"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>
  </button>
</template>

<style scoped>
.reading-progress {
  position: fixed;
  top: 0;
  inset-inline: 0;
  height: 3px;
  z-index: 100;
  pointer-events: none;
}
.reading-progress-fill {
  height: 100%;
  background: var(--vp-c-brand-2);
  transform: scaleX(var(--progress, 0));
  transform-origin: left;
  position: relative;
}
:global([dir='rtl']) .reading-progress-fill {
  transform-origin: right;
}
/* A little nib at the leading edge, like the tip of a pen. */
.reading-progress-fill::after {
  content: '';
  position: absolute;
  top: 50%;
  inset-inline-end: -3px;
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--vp-c-brand-2);
  transform: translateY(-50%);
}

.back-to-top {
  position: fixed;
  bottom: 22px;
  inset-inline-end: 22px;
  z-index: 90;
  width: 42px;
  height: 42px;
  border-radius: 50%;
  border: 1px solid var(--vp-c-border);
  background: var(--vp-c-bg-elv);
  color: var(--vp-c-brand-1);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.12);
  opacity: 0;
  transform: translateY(8px);
  pointer-events: none;
  transition: opacity 0.2s ease, transform 0.2s ease;
}
.back-to-top.visible {
  opacity: 1;
  transform: none;
  pointer-events: auto;
}
.back-to-top:hover {
  border-color: var(--vp-c-brand-2);
}
</style>
