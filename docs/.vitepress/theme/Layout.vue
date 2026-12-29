<script setup>
import DefaultTheme from 'vitepress/theme'
import NotFound from './components/NotFound.vue'
import ScrollTools from './components/ScrollTools.vue'

const { Layout } = DefaultTheme
</script>

<template>
  <Layout>
    <template #layout-top>
      <ScrollTools />
    </template>
    <template #not-found>
      <NotFound />
    </template>
  </Layout>
</template>
