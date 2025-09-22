<template>
  <section class="technology-section">
    <div class="container">
      <div class="section-header">
        <h2 class="section-title animate-fade-in-up">
          Технологический стек
        </h2>
        <p class="section-description animate-fade-in-up" style="animation-delay: 0.1s">
          Современные инструменты и фреймворки для создания лучшего пользовательского опыта
        </p>
      </div>
      
      <div class="tech-grid">
        <div 
          v-for="(tech, index) in technologies" 
          :key="tech.name"
          class="tech-card"
          :class="{ 'animate-fade-in-up': isVisible }"
          :style="{ animationDelay: `${0.1 * index}s` }"
          @mouseenter="onTechHover(index)"
          @mouseleave="onTechLeave(index)"
        >
          <div class="tech-icon" :class="tech.iconClass">
            <component :is="tech.icon" />
          </div>
          <h3 class="tech-name">{{ tech.name }}</h3>
          <p class="tech-description">{{ tech.description }}</p>
          <div class="tech-features">
            <span 
              v-for="feature in tech.features" 
              :key="feature"
              class="tech-feature"
            >
              {{ feature }}
            </span>
          </div>
          <div class="tech-footer">
            <span class="tech-version">{{ tech.version }}</span>
            <a :href="tech.link" target="_blank" class="tech-link">
              Документация
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M7 17L17 7M17 7H7M17 7V17" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
interface Technology {
  name: string
  description: string
  version: string
  link: string
  icon: string
  iconClass: string
  features: string[]
}

const isVisible = ref(false)

const technologies = ref<Technology[]>([
  {
    name: 'Nuxt 4',
    description: 'Современный фреймворк для Vue.js с улучшенной производительностью',
    version: 'v4.1.2',
    link: 'https://nuxt.com',
    icon: 'div',
    iconClass: 'nuxt-icon',
    features: ['SSR', 'SSG', 'Auto-imports', 'File-based routing']
  },
  {
    name: 'Vue 3',
    description: 'Прогрессивный JavaScript фреймворк для создания пользовательских интерфейсов',
    version: 'v3.5.21',
    link: 'https://vuejs.org',
    icon: 'div',
    iconClass: 'vue-icon',
    features: ['Composition API', 'Reactivity', 'Components', 'Directives']
  },
  {
    name: 'TypeScript',
    description: 'Типизированный JavaScript для масштабируемых приложений',
    version: 'v5.0+',
    link: 'https://typescriptlang.org',
    icon: 'div',
    iconClass: 'typescript-icon',
    features: ['Static typing', 'IntelliSense', 'Refactoring', 'Error checking']
  },
  {
    name: 'CSS3',
    description: 'Современные стили с продвинутыми возможностями',
    version: 'Level 3',
    link: 'https://developer.mozilla.org/en-US/docs/Web/CSS',
    icon: 'div',
    iconClass: 'css-icon',
    features: ['Animations', 'Transitions', 'Flexbox', 'Grid']
  }
])

const onTechHover = (index: number) => {
  // Логика для hover эффектов технологий
}

const onTechLeave = (index: number) => {
  // Логика для leave эффектов технологий
}

onMounted(() => {
  isVisible.value = true
})
</script>

<style scoped>
.technology-section {
  padding: 8rem 0;
  background: white;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1rem;
}

.section-header {
  text-align: center;
  margin-bottom: 3rem;
}

.section-title {
  font-size: 2.5rem;
  font-weight: 800;
  margin-bottom: 1rem;
  color: var(--gray-900);
}

.section-description {
  font-size: 1.125rem;
  color: var(--gray-600);
  max-width: 600px;
  margin: 0 auto;
}

.tech-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 2rem;
}

.tech-card {
  background: var(--gray-50);
  padding: 2rem;
  border-radius: var(--radius-xl);
  text-align: center;
  transition: var(--transition-all);
  border: 1px solid var(--gray-200);
}

.tech-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-lg);
  background: white;
}

.tech-icon {
  width: 80px;
  height: 80px;
  border-radius: var(--radius-xl);
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 1.5rem;
  font-size: 2rem;
  font-weight: 700;
  color: white;
  transition: var(--transition-all);
}

.nuxt-icon {
  background: var(--gradient-primary);
}

.vue-icon {
  background: #4fc08d;
}

.typescript-icon {
  background: #3178c6;
}

.css-icon {
  background: #1572b6;
}

.tech-name {
  font-size: 1.25rem;
  font-weight: 700;
  margin-bottom: 1rem;
  color: var(--gray-900);
}

.tech-description {
  color: var(--gray-600);
  line-height: 1.6;
  margin-bottom: 1.5rem;
}

.tech-features {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  justify-content: center;
  margin-bottom: 1.5rem;
}

.tech-feature {
  background: var(--gray-200);
  color: var(--gray-700);
  padding: 0.25rem 0.75rem;
  border-radius: var(--radius-full);
  font-size: 0.75rem;
  font-weight: 500;
}

.tech-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.tech-version {
  color: var(--gray-500);
  font-size: 0.875rem;
  font-weight: 600;
}

.tech-link {
  color: var(--primary-600);
  text-decoration: none;
  font-size: 0.875rem;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 0.25rem;
  transition: var(--transition-colors);
}

.tech-link:hover {
  color: var(--primary-700);
}

.tech-link svg {
  width: 14px;
  height: 14px;
}

@media (max-width: 768px) {
  .section-title {
    font-size: 2rem;
  }
  
  .tech-grid {
    grid-template-columns: 1fr;
  }
}
</style>
