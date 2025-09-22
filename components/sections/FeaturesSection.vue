<template>
  <section ref="sectionRef" class="features-section">
    <div class="container">
      <div class="section-header">
        <h2 class="section-title animate-fade-in-up">
          Продвинутые возможности
        </h2>
        <p class="section-description animate-fade-in-up" style="animation-delay: 0.1s">
          Современные технологии и лучшие практики разработки в одном приложении
        </p>
      </div>
      
      <div class="features-grid">
        <div 
          v-for="(feature, index) in features" 
          :key="feature.id"
          class="feature-card"
          :class="{ 'animate-fade-in-up': isVisible }"
          :style="{ animationDelay: `${0.1 * index}s` }"
          @mouseenter="onFeatureHover(index)"
          @mouseleave="onFeatureLeave(index)"
        >
          <div class="feature-icon" :class="{ 'animate-bounce': feature.isHovered }">
            {{ feature.icon }}
          </div>
          <h3 class="feature-title">{{ feature.title }}</h3>
          <p class="feature-description">{{ feature.description }}</p>
          <ul class="feature-list">
            <li v-for="item in feature.items" :key="item">{{ item }}</li>
          </ul>
          <div class="feature-footer">
            <span class="feature-tag">{{ feature.tag }}</span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
interface Feature {
  id: number
  icon: string
  title: string
  description: string
  items: string[]
  tag: string
  isHovered: boolean
}

const sectionRef = ref<HTMLElement>()
const isVisible = ref(false)

const features = ref<Feature[]>([
  {
    id: 1,
    icon: '🎨',
    title: 'Продвинутые анимации',
    description: 'Сложные CSS анимации и переходы с использованием современных техник',
    items: [
      'CSS Keyframes анимации',
      'Плавные переходы',
      'Интерактивные эффекты',
      'Адаптивные анимации'
    ],
    tag: 'Frontend',
    isHovered: false
  },
  {
    id: 2,
    icon: '⚡',
    title: 'Высокая производительность',
    description: 'Оптимизированная производительность с использованием лучших практик',
    items: [
      'Lazy loading изображений',
      'Кэширование данных',
      'Оптимизация рендеринга',
      'Минификация ресурсов'
    ],
    tag: 'Performance',
    isHovered: false
  },
  {
    id: 3,
    icon: '🔷',
    title: 'TypeScript интеграция',
    description: 'Строгая типизация для надежной и масштабируемой разработки',
    items: [
      'Строгая типизация',
      'Автокомплит',
      'Рефакторинг',
      'Отладка ошибок'
    ],
    tag: 'TypeScript',
    isHovered: false
  },
  {
    id: 4,
    icon: '📱',
    title: 'Адаптивный дизайн',
    description: 'Идеальное отображение на всех устройствах и размерах экрана',
    items: [
      'Mobile-first подход',
      'Flexible grid система',
      'Адаптивные изображения',
      'Touch-friendly интерфейс'
    ],
    tag: 'Responsive',
    isHovered: false
  },
  {
    id: 5,
    icon: '🎯',
    title: 'UX/UI дизайн',
    description: 'Современный и интуитивный пользовательский интерфейс',
    items: [
      'Material Design принципы',
      'Accessibility стандарты',
      'Интуитивная навигация',
      'Визуальная иерархия'
    ],
    tag: 'Design',
    isHovered: false
  },
  {
    id: 6,
    icon: '🚀',
    title: 'Современные технологии',
    description: 'Использование последних версий фреймворков и библиотек',
    items: [
      'Nuxt 4',
      'Vue 3 Composition API',
      'Vite сборщик',
      'ES2022+ синтаксис'
    ],
    tag: 'Modern',
    isHovered: false
  }
])

const onFeatureHover = (index: number) => {
  features.value[index].isHovered = true
}

const onFeatureLeave = (index: number) => {
  features.value[index].isHovered = false
}

const observer = ref<IntersectionObserver>()

onMounted(() => {
  observer.value = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          isVisible.value = true
        }
      })
    },
    { threshold: 0.1 }
  )

  if (sectionRef.value) {
    observer.value.observe(sectionRef.value)
  }
})

onUnmounted(() => {
  if (observer.value) {
    observer.value.disconnect()
  }
})
</script>

<style scoped>
.features-section {
  padding: 8rem 0;
  background: var(--gray-50);
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1rem;
}

.section-header {
  text-align: center;
  margin-bottom: 4rem;
}

.section-title {
  font-size: 3rem;
  font-weight: 800;
  margin-bottom: 1rem;
  color: var(--gray-900);
}

.section-description {
  font-size: 1.25rem;
  color: var(--gray-600);
  max-width: 600px;
  margin: 0 auto;
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 2rem;
}

.feature-card {
  background: white;
  padding: 2.5rem;
  border-radius: var(--radius-2xl);
  box-shadow: var(--shadow-md);
  border: 1px solid var(--gray-200);
  transition: var(--transition-all);
  position: relative;
  overflow: hidden;
}

.feature-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 4px;
  background: var(--gradient-primary);
  transform: scaleX(0);
  transition: transform var(--transition-normal);
}

.feature-card:hover::before {
  transform: scaleX(1);
}

.feature-card:hover {
  transform: translateY(-8px);
  box-shadow: var(--shadow-xl);
}

.feature-icon {
  font-size: 3rem;
  margin-bottom: 1.5rem;
  display: block;
  transition: var(--transition-all);
}

.feature-title {
  font-size: 1.5rem;
  font-weight: 700;
  margin-bottom: 1rem;
  color: var(--gray-900);
}

.feature-description {
  color: var(--gray-600);
  line-height: 1.6;
  margin-bottom: 1.5rem;
}

.feature-list {
  list-style: none;
  margin-bottom: 1.5rem;
}

.feature-list li {
  position: relative;
  padding-left: 1.5rem;
  margin-bottom: 0.5rem;
  color: var(--gray-700);
  font-size: 0.875rem;
}

.feature-list li::before {
  content: '✓';
  position: absolute;
  left: 0;
  color: var(--primary-500);
  font-weight: 600;
}

.feature-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.feature-tag {
  background: var(--primary-100);
  color: var(--primary-700);
  padding: 0.25rem 0.75rem;
  border-radius: var(--radius-full);
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

@media (max-width: 768px) {
  .section-title {
    font-size: 2rem;
  }
  
  .features-grid {
    grid-template-columns: 1fr;
  }
}
</style>
