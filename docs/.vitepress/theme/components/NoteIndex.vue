<script setup>
import { computed } from 'vue'
import { withBase } from 'vitepress'
import { data } from '../../posts.data.js'

// lang: 'fa' | 'en' — which set of notes to list
// limit: show only the newest N (home page); omit for the full index
// grouped: split the full index by year (notes page)
const props = defineProps({
  lang: { type: String, required: true },
  limit: { type: Number, default: 0 },
  grouped: { type: Boolean, default: false },
})

const notes = computed(() => {
  const all = data[props.lang] ?? []
  return props.limit > 0 ? all.slice(0, props.limit) : all
})

const locale = computed(() => (props.lang === 'fa' ? 'fa-IR' : 'en-US'))

function formatDate(iso) {
  if (!iso) return ''
  return new Intl.DateTimeFormat(locale.value, {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date(iso))
}

function yearOf(iso) {
  if (!iso) return props.lang === 'fa' ? 'بدون تاریخ' : 'Undated'
  return new Intl.DateTimeFormat(locale.value, { year: 'numeric' }).format(
    new Date(iso),
  )
}

// [{ year, notes }] in the order the notes arrive (newest first)
const groups = computed(() => {
  const out = []
  for (const note of notes.value) {
    const year = yearOf(note.date)
    const last = out[out.length - 1]
    if (last && last.year === year) last.notes.push(note)
    else out.push({ year, notes: [note] })
  }
  return out
})
</script>

<template>
  <template v-if="grouped">
    <section v-for="group in groups" :key="group.year">
      <h2>{{ group.year }}</h2>
      <ul class="note-index">
        <li v-for="note in group.notes" :key="note.url">
          <a :href="withBase(note.url)">
            <span class="when">{{ formatDate(note.date) }}</span>
            <span class="what">
              <span class="title">{{ note.title }}</span>
              <span v-if="note.description" class="about">{{ note.description }}</span>
            </span>
          </a>
        </li>
      </ul>
    </section>
  </template>
  <ul v-else class="note-index">
    <li v-for="note in notes" :key="note.url">
      <a :href="withBase(note.url)">
        <span class="when">{{ formatDate(note.date) }}</span>
        <span class="what">
          <span class="title">{{ note.title }}</span>
          <span v-if="note.description" class="about">{{ note.description }}</span>
        </span>
      </a>
    </li>
  </ul>
</template>
