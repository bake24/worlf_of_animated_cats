<template>
  <header class="page-header">
    <div class="header-background">
      <div class="header-particles">
        <div 
          v-for="i in 30" 
          :key="i" 
          class="particle"
          :style="{ 
            '--delay': `${Math.random() * 2}s`,
            '--duration': `${2 + Math.random() * 2}s`,
            '--x': `${Math.random() * 100}%`,
            '--y': `${Math.random() * 100}%`
          }"
        ></div>
      </div>
      <div class="header-gradient"></div>
    </div>
    
    <div class="container">
      <div class="header-content">
        <NuxtLink to="/" class="back-button">
          <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M19 12H5M12 19L5 12L12 5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          <span>Назад</span>
        </NuxtLink>
        
        <div class="header-text">
          <h1 class="page-title animate-fade-in-up">
            Страница с анимированным стикером
          </h1>
          <p class="page-description animate-fade-in-up" style="animation-delay: 0.1s">
            Прокрутите страницу вниз и наведите на стикер справа, чтобы увидеть магию!
          </p>
        </div>
        
        <div class="header-actions animate-fade-in-up" style="animation-delay: 0.2s">
          <button @click="scrollToContent" class="btn btn-ghost">
            <span>Прокрутить вниз</span>
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M7 13L12 18L17 13M7 6L12 11L17 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </button>
        </div>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
const emit = defineEmits<{
  scrollToContent: []
}>()

const scrollToContent = () => {
  emit('scrollToContent')
}
</script>

<style scoped>
.page-header {
  position: relative;
  min-height: 100vh;
  display: flex;
  align-items: center;
  overflow: hidden;
}

.header-background {
  position: absolute;
  inset: 0;
  z-index: 0;
}

.header-particles {
  position: absolute;
  inset: 0;
  overflow: hidden;
}

.particle {
  position: absolute;
  width: 3px;
  height: 3px;
  background: rgba(255, 255, 255, 0.6);
  border-radius: 50%;
  animation: float var(--duration) ease-in-out infinite;
  animation-delay: var(--delay);
  left: var(--x);
  top: var(--y);
}

.header-gradient {
  position: absolute;
  inset: 0;
  background: var(--gradient-primary);
}

.header-content {
  position: relative;
  z-index: 1;
  color: white;
  text-align: center;
  max-width: 800px;
  margin: 0 auto;
}

.back-button {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  color: white;
  text-decoration: none;
  font-weight: 600;
  margin-bottom: 2rem;
  padding: 0.75rem 1.5rem;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-radius: var(--radius-lg);
  transition: var(--transition-all);
  backdrop-filter: blur(10px);
}

.back-button:hover {
  background: rgba(255, 255, 255, 0.1);
  border-color: rgba(255, 255, 255, 0.5);
  transform: translateY(-2px);
}

.back-button svg {
  width: 20px;
  height: 20px;
}

.header-text {
  margin-bottom: 2rem;
}

.page-title {
  font-size: 3.5rem;
  font-weight: 800;
  margin-bottom: 1.5rem;
  line-height: 1.1;
}

.page-description {
  font-size: 1.25rem;
  opacity: 0.9;
  line-height: 1.6;
  max-width: 600px;
  margin: 0 auto;
}

.header-actions {
  display: flex;
  justify-content: center;
}

.btn {
  display: inline-flex;
  align-items: center;
  gap: 0.75rem;
  padding: 1rem 2rem;
  border-radius: var(--radius-lg);
  text-decoration: none;
  font-weight: 600;
  font-size: 1rem;
  transition: var(--transition-all);
  position: relative;
  overflow: hidden;
  border: none;
  cursor: pointer;
}

.btn::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
  transition: left 0.5s;
}

.btn:hover::before {
  left: 100%;
}

.btn-ghost {
  background: rgba(255, 255, 255, 0.1);
  color: white;
  border: 1px solid rgba(255, 255, 255, 0.3);
}

.btn-ghost:hover {
  background: rgba(255, 255, 255, 0.2);
  border-color: rgba(255, 255, 255, 0.5);
  transform: translateY(-2px);
}

.btn svg {
  width: 20px;
  height: 20px;
  transition: transform var(--transition-normal);
}

.btn:hover svg {
  transform: translateY(2px);
}

@media (max-width: 768px) {
  .page-title {
    font-size: 2.5rem;
  }
  
  .page-description {
    font-size: 1rem;
  }
}
</style>
