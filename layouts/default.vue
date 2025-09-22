<template>
  <div class="app-layout">
    <AppHeader v-if="showHeader" />
    <main class="main-content">
      <slot />
    </main>
    <AppFooter v-if="showFooter" />
    <AppToasts />
  </div>
</template>

<script setup lang="ts">
interface Props {
  showHeader?: boolean
  showFooter?: boolean
}

withDefaults(defineProps<Props>(), {
  showHeader: true,
  showFooter: true
})
</script>

<style scoped>
.app-layout {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.main-content {
  flex: 1;
}
</style>
