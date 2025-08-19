<template>
  <div class="app-layout">
    <AppHeader />
    <main class="main-content">
      <slot />
    </main>
    <AppFooter />
  </div>
</template>

<script setup>
import { onMounted } from "vue";
import { gsap } from "gsap";

onMounted(() => {
  // Initial page load animation
  gsap.from(".main-content", {
    duration: 0.8,
    y: 30,
    opacity: 1,
    ease: "power3.out",
  });
});
</script>

<style lang="scss" scoped>
.app-layout {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.main-content {
  flex: 1;
  opacity: 1;
}
</style> 