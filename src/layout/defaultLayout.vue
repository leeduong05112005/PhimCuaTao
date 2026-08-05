<template>
  <div class="layout">
    <AppHeader />

    <main class="layout-content">
      <router-view />
    </main>

    <AppFooter />
  </div>
</template>

<script setup lang="ts">
import AppHeader from '@/components/organisms/organismHeader.vue'
import AppFooter from '@/components/organisms/organismFooter.vue'
</script>

<style scoped>

</style>