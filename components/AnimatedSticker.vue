<template>
  <div 
    class="sticker-container"
    :class="{ 'expanded': isExpanded, 'hovered': isHovered }"
    @mouseenter="handleMouseEnter"
    @mouseleave="handleMouseLeave"
  >
    <div class="sticker-trigger">
      <div class="sticker-icon">
        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z" fill="currentColor"/>
          <path d="M19 15L19.5 18L22 18.5L19.5 19L19 22L18.5 19L16 18.5L18.5 18L19 15Z" fill="currentColor"/>
          <path d="M5 11L5.5 13L7 13.5L5.5 14L5 16L4.5 14L3 13.5L4.5 13L5 11Z" fill="currentColor"/>
        </svg>
      </div>
    </div>
    
    <div class="sticker-content">
      <div class="sticker-header">
        <h3>Милые котики</h3>
        <button @click="toggleSticker" class="close-btn">
          <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </button>
      </div>
      
      <div class="sticker-body">
        <div v-if="isLoading" class="loading-state">
          <div class="spinner"></div>
          <p>Загружаем котиков...</p>
        </div>
        
        <div v-else-if="error" class="error-state">
          <div class="error-icon">😿</div>
          <p>{{ error }}</p>
          <button @click="refreshImages" class="retry-btn">Попробовать снова</button>
        </div>
        
        <div v-else class="images-grid">
          <div 
            v-for="(image, index) in catImages" 
            :key="image.id"
            class="image-card"
            :style="{ animationDelay: `${index * 0.1}s` }"
          >
            <img 
              :src="image.url" 
              :alt="`Котик ${index + 1}`"
              @load="onImageLoad"
              @error="onImageError"
            />
            <div class="image-overlay">
              <span class="image-number">{{ index + 1 }}</span>
            </div>
          </div>
        </div>
      </div>
      
      <div class="sticker-footer">
        <button @click="refreshImages" class="refresh-btn" :disabled="isLoading">
          <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M3 12A9 9 0 0 1 12 3A9 9 0 0 1 21 12" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M21 12A9 9 0 0 1 12 21A9 9 0 0 1 3 12" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M12 3V12L16 16" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          Обновить
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { StickerState } from '~/types'

const { catImages, isLoading, error, fetchCatImages } = useCatImages()

const isExpanded = ref(false)
const isHovered = ref(false)

const handleMouseEnter = () => {
  isHovered.value = true
  if (!isExpanded.value) {
    setTimeout(() => {
      if (isHovered.value) {
        isExpanded.value = true
        if (catImages.value.length === 0) {
          fetchCatImages()
        }
      }
    }, 300)
  }
}

const handleMouseLeave = () => {
  isHovered.value = false
  setTimeout(() => {
    if (!isHovered.value) {
      isExpanded.value = false
    }
  }, 200)
}

const toggleSticker = () => {
  isExpanded.value = !isExpanded.value
  if (isExpanded.value && catImages.value.length === 0) {
    fetchCatImages()
  }
}

const refreshImages = () => {
  fetchCatImages()
}

const onImageLoad = () => {
  // Дополнительная логика при загрузке изображения
}

const onImageError = () => {
  console.error('Ошибка загрузки изображения')
}

// Загружаем изображения при монтировании компонента
onMounted(() => {
  fetchCatImages()
})
</script>

<style scoped>
.sticker-container {
  position: fixed;
  right: 2rem;
  top: 50%;
  transform: translateY(-50%);
  z-index: 1000;
  transition: all var(--transition-normal);
}

.sticker-container.hovered .sticker-trigger {
  transform: scale(1.1);
  box-shadow: var(--shadow-xl);
}

.sticker-container.expanded .sticker-trigger {
  opacity: 0;
  transform: scale(0.8);
}

.sticker-container.expanded .sticker-content {
  opacity: 1;
  transform: translateX(0) scale(1);
  pointer-events: all;
}

.sticker-trigger {
  width: var(--sticker-size);
  height: var(--sticker-size);
  background: linear-gradient(135deg, var(--primary-color) 0%, var(--secondary-color) 100%);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all var(--transition-normal);
  box-shadow: var(--shadow-lg);
  position: relative;
  z-index: 2;
}

.sticker-trigger::before {
  content: '';
  position: absolute;
  inset: -4px;
  background: linear-gradient(135deg, var(--accent-color) 0%, #f97316 100%);
  border-radius: 50%;
  opacity: 0;
  transition: opacity var(--transition-normal);
  z-index: -1;
}

.sticker-trigger:hover::before {
  opacity: 0.3;
}

.sticker-icon {
  width: 32px;
  height: 32px;
  color: var(--white);
  animation: pulse 2s infinite;
}

.sticker-content {
  position: absolute;
  right: 0;
  top: 0;
  width: var(--sticker-expanded-size);
  background: var(--white);
  border-radius: var(--radius-xl);
  box-shadow: var(--shadow-xl);
  opacity: 0;
  transform: translateX(20px) scale(0.9);
  pointer-events: none;
  transition: all var(--transition-normal);
  overflow: hidden;
  border: 1px solid #e2e8f0;
}

.sticker-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1.5rem 1.5rem 1rem;
  border-bottom: 1px solid #e2e8f0;
}

.sticker-header h3 {
  font-size: 1.25rem;
  font-weight: 700;
  color: var(--text-color);
  margin: 0;
}

.close-btn {
  width: 32px;
  height: 32px;
  border: none;
  background: #f1f5f9;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all var(--transition-fast);
  color: var(--text-light);
}

.close-btn:hover {
  background: #e2e8f0;
  color: var(--text-color);
}

.close-btn svg {
  width: 16px;
  height: 16px;
}

.sticker-body {
  padding: 1.5rem;
  max-height: 400px;
  overflow-y: auto;
}

.loading-state, .error-state {
  text-align: center;
  padding: 2rem 1rem;
}

.loading-state p, .error-state p {
  margin-top: 1rem;
  color: var(--text-light);
}

.spinner {
  width: 40px;
  height: 40px;
  border: 3px solid #e2e8f0;
  border-top: 3px solid var(--primary-color);
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin: 0 auto;
}

.error-icon {
  font-size: 3rem;
  margin-bottom: 1rem;
}

.retry-btn {
  background: var(--primary-color);
  color: var(--white);
  border: none;
  padding: 0.75rem 1.5rem;
  border-radius: var(--radius-md);
  cursor: pointer;
  font-weight: 600;
  transition: all var(--transition-fast);
  margin-top: 1rem;
}

.retry-btn:hover {
  background: #4f46e5;
}

.images-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1rem;
}

.image-card {
  position: relative;
  border-radius: var(--radius-md);
  overflow: hidden;
  aspect-ratio: 1;
  animation: fadeInUp 0.6s ease-out;
}

.image-card img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform var(--transition-normal);
}

.image-card:hover img {
  transform: scale(1.05);
}

.image-overlay {
  position: absolute;
  top: 0.5rem;
  right: 0.5rem;
  background: rgba(0, 0, 0, 0.7);
  color: var(--white);
  width: 24px;
  height: 24px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.75rem;
  font-weight: 600;
}

.sticker-footer {
  padding: 1rem 1.5rem;
  border-top: 1px solid #e2e8f0;
  display: flex;
  justify-content: center;
}

.refresh-btn {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  background: linear-gradient(135deg, var(--primary-color) 0%, var(--secondary-color) 100%);
  color: var(--white);
  border: none;
  padding: 0.75rem 1.5rem;
  border-radius: var(--radius-md);
  cursor: pointer;
  font-weight: 600;
  transition: all var(--transition-fast);
}

.refresh-btn:hover:not(:disabled) {
  transform: translateY(-1px);
  box-shadow: var(--shadow-md);
}

.refresh-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.refresh-btn svg {
  width: 16px;
  height: 16px;
  animation: spin 2s linear infinite;
}

/* Адаптивность */
@media (max-width: 768px) {
  .sticker-container {
    right: 1rem;
  }
  
  .sticker-content {
    width: 280px;
  }
  
  .images-grid {
    grid-template-columns: 1fr;
  }
}
</style>