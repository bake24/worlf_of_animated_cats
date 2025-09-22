<template>
  <section class="instructions-section animate-fade-in-up" style="animation-delay: 0.4s">
    <div class="instructions-card">
      <div class="card-header">
        <h2 class="card-title">Как использовать стикер</h2>
        <p class="card-description">
          Следуйте этим простым шагам, чтобы получить максимальное удовольствие от использования стикера
        </p>
      </div>
      
      <div class="steps">
        <div 
          v-for="(step, index) in steps" 
          :key="step.id"
          class="step"
          :class="{ 'animate-fade-in-up': isVisible }"
          :style="{ animationDelay: `${0.1 * index}s` }"
        >
          <div class="step-number">
            <span>{{ index + 1 }}</span>
          </div>
          <div class="step-content">
            <h3 class="step-title">{{ step.title }}</h3>
            <p class="step-description">{{ step.description }}</p>
            <div class="step-tips">
              <span 
                v-for="tip in step.tips" 
                :key="tip"
                class="step-tip"
              >
                {{ tip }}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
interface Step {
  id: number
  title: string
  description: string
  tips: string[]
}

const isVisible = ref(false)

const steps = ref<Step[]>([
  {
    id: 1,
    title: 'Наведите курсор',
    description: 'Наведите курсор на стикер справа от страницы',
    tips: ['Стикер подсветится при наведении', 'Анимация запустится автоматически']
  },
  {
    id: 2,
    title: 'Дождитесь анимации',
    description: 'Стикер плавно раскроется через 300мс',
    tips: ['Анимация длится 400мс', 'Можно настроить задержку']
  },
  {
    id: 3,
    title: 'Наслаждайтесь',
    description: 'Просматривайте котиков и используйте все возможности',
    tips: ['Переключайте режимы просмотра', 'Скачивайте понравившиеся изображения']
  }
])

onMounted(() => {
  isVisible.value = true
})
</script>

<style scoped>
.instructions-section {
  padding: 4rem 0;
  background: white;
}

.instructions-card {
  background: var(--gray-50);
  border-radius: var(--radius-2xl);
  padding: 3rem;
  border: 1px solid var(--gray-200);
}

.card-header {
  text-align: center;
  margin-bottom: 2rem;
}

.card-title {
  font-size: 2rem;
  font-weight: 700;
  margin-bottom: 1rem;
  color: var(--gray-900);
}

.card-description {
  color: var(--gray-600);
  line-height: 1.6;
  margin: 0;
}

.steps {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.step {
  display: flex;
  gap: 1.5rem;
  align-items: flex-start;
}

.step-number {
  width: 48px;
  height: 48px;
  background: var(--gradient-primary);
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 1.25rem;
  flex-shrink: 0;
}

.step-content {
  flex: 1;
}

.step-title {
  font-size: 1.25rem;
  font-weight: 600;
  margin-bottom: 0.5rem;
  color: var(--gray-900);
}

.step-description {
  color: var(--gray-600);
  line-height: 1.6;
  margin-bottom: 1rem;
}

.step-tips {
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
}

.step-tip {
  background: var(--primary-100);
  color: var(--primary-700);
  padding: 0.25rem 0.75rem;
  border-radius: var(--radius-full);
  font-size: 0.75rem;
  font-weight: 500;
}

@media (max-width: 768px) {
  .step {
    flex-direction: column;
    text-align: center;
  }
  
  .step-number {
    align-self: center;
  }
  
  .instructions-card {
    padding: 2rem;
  }
}
</style>
