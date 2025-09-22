<template>
  <section class="demo-section animate-fade-in-up" style="animation-delay: 0.3s">
    <div class="section-header">
      <h2 class="section-title">Демонстрационный контент</h2>
      <p class="section-description">
        Прокрутите страницу, чтобы увидеть, как стикер остается зафиксированным
      </p>
    </div>
    
    <div class="demo-grid">
      <div 
        v-for="(item, index) in demoItems" 
        :key="item.id"
        class="demo-card"
        :class="{ 'animate-fade-in-up': isVisible }"
        :style="{ animationDelay: `${0.05 * index}s` }"
        @mouseenter="onDemoHover(index)"
        @mouseleave="onDemoLeave(index)"
      >
        <div class="demo-header">
          <div class="demo-avatar" :class="item.avatarClass">
            {{ item.avatar }}
          </div>
          <div class="demo-info">
            <h4 class="demo-title">{{ item.title }}</h4>
            <p class="demo-subtitle">{{ item.subtitle }}</p>
          </div>
          <div class="demo-status" :class="item.statusClass">
            {{ item.status }}
          </div>
        </div>
        
        <div class="demo-content">
          <p class="demo-text">{{ item.description }}</p>
          <div class="demo-tags">
            <span 
              v-for="tag in item.tags" 
              :key="tag"
              class="demo-tag"
            >
              {{ tag }}
            </span>
          </div>
        </div>
        
        <div class="demo-footer">
          <div class="demo-meta">
            <span class="demo-date">{{ item.date }}</span>
            <span class="demo-views">{{ item.views }} просмотров</span>
          </div>
          <div class="demo-actions">
            <button class="demo-action">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M20.84 4.61A5.5 5.5 0 0 0 7.5 3.5L12 8L16.5 3.5A5.5 5.5 0 0 0 20.84 4.61Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </button>
            <button class="demo-action">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M4 12V20A2 2 0 0 0 6 22H18A2 2 0 0 0 20 20V12" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M16 6L12 2L8 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M12 2V15" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </button>
            <button class="demo-action">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M4 12V20A2 2 0 0 0 6 22H18A2 2 0 0 0 20 20V12" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M16 6L12 2L8 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M12 2V15" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
interface DemoItem {
  id: number
  title: string
  subtitle: string
  description: string
  avatar: string
  avatarClass: string
  status: string
  statusClass: string
  tags: string[]
  date: string
  views: number
}

const isVisible = ref(false)

const demoItems = ref<DemoItem[]>([
  {
    id: 1,
    title: 'Карточка 1',
    subtitle: 'Демонстрационный контент',
    description: 'Это пример контента для демонстрации скролла страницы. Стикер остается зафиксированным справа во время прокрутки.',
    avatar: '🎨',
    avatarClass: 'avatar-primary',
    status: 'Активно',
    statusClass: 'status-active',
    tags: ['Дизайн', 'UI/UX', 'Анимации'],
    date: '2 часа назад',
    views: 42
  },
  {
    id: 2,
    title: 'Карточка 2',
    subtitle: 'Интерактивные элементы',
    description: 'Показывает, как стикер взаимодействует с контентом страницы и остается доступным для пользователя.',
    avatar: '⚡',
    avatarClass: 'avatar-secondary',
    status: 'Новое',
    statusClass: 'status-new',
    tags: ['Интерактивность', 'UX', 'Производительность'],
    date: '4 часа назад',
    views: 28
  },
  {
    id: 3,
    title: 'Карточка 3',
    subtitle: 'Адаптивный дизайн',
    description: 'Демонстрирует адаптивность стикера на разных размерах экрана и устройствах.',
    avatar: '📱',
    avatarClass: 'avatar-accent',
    status: 'Популярно',
    statusClass: 'status-popular',
    tags: ['Адаптивность', 'Mobile', 'Responsive'],
    date: '6 часов назад',
    views: 156
  },
  {
    id: 4,
    title: 'Карточка 4',
    subtitle: 'Современные технологии',
    description: 'Использование последних версий фреймворков и библиотек для создания лучшего опыта.',
    avatar: '🚀',
    avatarClass: 'avatar-success',
    status: 'Рекомендуется',
    statusClass: 'status-recommended',
    tags: ['Технологии', 'Современность', 'Инновации'],
    date: '8 часов назад',
    views: 89
  },
  {
    id: 5,
    title: 'Карточка 5',
    subtitle: 'Типизация и безопасность',
    description: 'Строгая типизация TypeScript обеспечивает надежность и масштабируемость кода.',
    avatar: '🔒',
    avatarClass: 'avatar-warning',
    status: 'Важно',
    statusClass: 'status-important',
    tags: ['TypeScript', 'Безопасность', 'Типизация'],
    date: '12 часов назад',
    views: 73
  },
  {
    id: 6,
    title: 'Карточка 6',
    subtitle: 'Производительность',
    description: 'Оптимизированная производительность с использованием лучших практик разработки.',
    avatar: '⚡',
    avatarClass: 'avatar-info',
    status: 'Оптимизировано',
    statusClass: 'status-optimized',
    tags: ['Производительность', 'Оптимизация', 'Скорость'],
    date: '1 день назад',
    views: 201
  }
])

const onDemoHover = (index: number) => {
  // Логика для hover эффектов демо карточек
}

const onDemoLeave = (index: number) => {
  // Логика для leave эффектов демо карточек
}

onMounted(() => {
  isVisible.value = true
})
</script>

<style scoped>
.demo-section {
  padding: 4rem 0;
  background: var(--gray-50);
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

.demo-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 2rem;
}

.demo-card {
  background: white;
  border-radius: var(--radius-xl);
  box-shadow: var(--shadow-md);
  border: 1px solid var(--gray-200);
  overflow: hidden;
  transition: var(--transition-all);
}

.demo-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-xl);
}

.demo-header {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1.5rem 1.5rem 1rem;
}

.demo-avatar {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  flex-shrink: 0;
}

.avatar-primary { background: var(--gradient-primary); }
.avatar-secondary { background: var(--gradient-accent); }
.avatar-accent { background: linear-gradient(135deg, #f59e0b, #f97316); }
.avatar-success { background: linear-gradient(135deg, #10b981, #059669); }
.avatar-warning { background: linear-gradient(135deg, #f59e0b, #d97706); }
.avatar-info { background: linear-gradient(135deg, #3b82f6, #2563eb); }

.demo-info {
  flex: 1;
}

.demo-title {
  font-size: 1.125rem;
  font-weight: 600;
  margin-bottom: 0.25rem;
  color: var(--gray-900);
}

.demo-subtitle {
  font-size: 0.875rem;
  color: var(--gray-600);
  margin: 0;
}

.demo-status {
  padding: 0.25rem 0.75rem;
  border-radius: var(--radius-full);
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.status-active { background: var(--success-500); color: white; }
.status-new { background: var(--info-500); color: white; }
.status-popular { background: var(--accent-500); color: white; }
.status-recommended { background: var(--primary-500); color: white; }
.status-important { background: var(--error-500); color: white; }
.status-optimized { background: var(--gray-500); color: white; }

.demo-content {
  padding: 0 1.5rem 1rem;
}

.demo-text {
  color: var(--gray-600);
  line-height: 1.6;
  margin-bottom: 1rem;
}

.demo-tags {
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
}

.demo-tag {
  background: var(--gray-100);
  color: var(--gray-700);
  padding: 0.25rem 0.75rem;
  border-radius: var(--radius-full);
  font-size: 0.75rem;
  font-weight: 500;
}

.demo-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 1.5rem;
  border-top: 1px solid var(--gray-200);
  background: var(--gray-50);
}

.demo-meta {
  display: flex;
  gap: 1rem;
  font-size: 0.875rem;
  color: var(--gray-500);
}

.demo-actions {
  display: flex;
  gap: 0.5rem;
}

.demo-action {
  width: 32px;
  height: 32px;
  border: none;
  background: transparent;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: var(--transition-all);
  color: var(--gray-500);
}

.demo-action:hover {
  background: var(--gray-200);
  color: var(--gray-700);
}

.demo-action svg {
  width: 16px;
  height: 16px;
}

@media (max-width: 768px) {
  .section-title {
    font-size: 2rem;
  }
  
  .demo-grid {
    grid-template-columns: 1fr;
  }
}
</style>
