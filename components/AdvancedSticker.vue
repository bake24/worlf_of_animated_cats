<template>
  <div 
    ref="stickerContainer"
    class="advanced-sticker"
    :class="stickerClasses"
    :style="stickerStyles"
    @mouseenter="handleMouseEnter"
    @mouseleave="handleMouseLeave"
    @click="handleClick"
  >
    <!-- Триггер стикера -->
    <div 
      ref="stickerTrigger"
      class="sticker-trigger"
      :class="triggerClasses"
    >
      <div class="sticker-icon">
        <svg 
          v-if="!isExpanded" 
          viewBox="0 0 24 24" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
          class="icon-sparkles"
        >
          <path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z" fill="currentColor"/>
          <path d="M19 15L19.5 18L22 18.5L19.5 19L19 22L18.5 19L16 18.5L18.5 18L19 15Z" fill="currentColor"/>
          <path d="M5 11L5.5 13L7 13.5L5.5 14L5 16L4.5 14L3 13.5L4.5 13L5 11Z" fill="currentColor"/>
        </svg>
        <svg 
          v-else 
          viewBox="0 0 24 24" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
          class="icon-close"
        >
          <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </div>
      
      <!-- Индикатор уведомлений -->
      <div v-if="hasNotifications" class="notification-badge">
        {{ notificationCount }}
      </div>
      
      <!-- Анимированные частицы -->
      <div class="particles">
        <div 
          v-for="i in 6" 
          :key="i" 
          class="particle"
          :style="{ '--delay': `${i * 0.1}s` }"
        ></div>
      </div>
    </div>
    
    <!-- Контент стикера -->
    <Transition
      name="sticker-content"
      @enter="onContentEnter"
      @leave="onContentLeave"
    >
      <div 
        v-if="isExpanded" 
        ref="stickerContent"
        class="sticker-content"
        :class="contentClasses"
      >
        <!-- Заголовок -->
        <div class="sticker-header">
          <div class="header-left">
            <h3 class="sticker-title">
              <span class="title-icon">🐱</span>
              Милые котики
            </h3>
            <div class="sticker-subtitle">
              {{ catImages.length }} изображений
            </div>
          </div>
          <div class="header-right">
            <button 
              @click="toggleSticker" 
              class="close-button"
              :disabled="isAnimating"
            >
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </button>
          </div>
        </div>
        
        <!-- Тело стикера -->
        <div class="sticker-body">
          <!-- Состояние загрузки -->
          <div v-if="loadingState.isLoading" class="loading-state">
            <div class="loading-spinner">
              <div class="spinner-ring"></div>
              <div class="spinner-ring"></div>
              <div class="spinner-ring"></div>
            </div>
            <p class="loading-text">{{ loadingState.message || 'Загружаем котиков...' }}</p>
            <div v-if="loadingState.progress" class="loading-progress">
              <div class="progress-bar">
                <div 
                  class="progress-fill" 
                  :style="{ width: `${loadingState.progress}%` }"
                ></div>
              </div>
              <span class="progress-text">{{ loadingState.progress }}%</span>
            </div>
          </div>
          
          <!-- Состояние ошибки -->
          <div v-else-if="error" class="error-state">
            <div class="error-icon">😿</div>
            <h4 class="error-title">Ошибка загрузки</h4>
            <p class="error-message">{{ error }}</p>
            <button @click="refreshImages" class="retry-button">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M3 12A9 9 0 0 1 12 3A9 9 0 0 1 21 12" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M21 12A9 9 0 0 1 12 21A9 9 0 0 1 3 12" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M12 3V12L16 16" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
              Попробовать снова
            </button>
          </div>
          
          <!-- Галерея изображений -->
          <div v-else class="images-gallery">
            <div class="gallery-header">
              <div class="gallery-controls">
                <button 
                  @click="previousImage" 
                  class="gallery-button"
                  :disabled="currentImageIndex === 0"
                >
                  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M15 18L9 12L15 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                  </svg>
                </button>
                <span class="gallery-counter">
                  {{ currentImageIndex + 1 }} / {{ catImages.length }}
                </span>
                <button 
                  @click="nextImage" 
                  class="gallery-button"
                  :disabled="currentImageIndex === catImages.length - 1"
                >
                  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M9 18L15 12L9 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                  </svg>
                </button>
              </div>
              <div class="gallery-actions">
                <button @click="toggleViewMode" class="view-toggle">
                  <svg v-if="viewMode === 'grid'" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M3 3H10V10H3V3Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    <path d="M14 3H21V10H14V3Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    <path d="M3 14H10V21H3V14Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    <path d="M14 14H21V21H14V14Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                  </svg>
                  <svg v-else viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M3 3H21V21H3V3Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    <path d="M9 9H15V15H9V9Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                  </svg>
                </button>
              </div>
            </div>
            
            <!-- Сетка изображений -->
            <div 
              v-if="viewMode === 'grid'" 
              class="images-grid"
              :class="gridClasses"
            >
              <div 
                v-for="(image, index) in catImages" 
                :key="image.id"
                class="image-card"
                :class="{ 'active': index === currentImageIndex }"
                @click="selectImage(index)"
              >
                <div class="image-wrapper">
                  <img 
                    :src="image.url" 
                    :alt="`Котик ${index + 1}`"
                    @load="onImageLoad(image)"
                    @error="onImageError(image, $event)"
                    class="image"
                  />
                  <div class="image-overlay">
                    <div class="image-number">{{ index + 1 }}</div>
                    <div class="image-actions">
                      <button @click.stop="downloadImage(image)" class="action-button">
                        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M21 15V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V15" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                          <path d="M7 10L12 15L17 10" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                          <path d="M12 15V3" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                        </svg>
                      </button>
                      <button @click.stop="shareImage(image)" class="action-button">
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
            </div>
            
            <!-- Карусель изображений -->
            <div v-else class="images-carousel">
              <div class="carousel-container">
                <div 
                  class="carousel-track"
                  :style="{ transform: `translateX(-${currentImageIndex * 100}%)` }"
                >
                  <div 
                    v-for="(image, index) in catImages" 
                    :key="image.id"
                    class="carousel-slide"
                  >
                    <img 
                      :src="image.url" 
                      :alt="`Котик ${index + 1}`"
                      class="carousel-image"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <!-- Подвал стикера -->
        <div class="sticker-footer">
          <div class="footer-actions">
            <button 
              @click="refreshImages" 
              class="action-button primary"
              :disabled="loadingState.isLoading"
            >
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M3 12A9 9 0 0 1 12 3A9 9 0 0 1 21 12" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M21 12A9 9 0 0 1 12 21A9 9 0 0 1 3 12" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M12 3V12L16 16" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
              Обновить
            </button>
            <button @click="addRandomImage" class="action-button secondary">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 5V19M5 12H19" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
              Добавить
            </button>
            <button @click="clearImages" class="action-button danger">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M3 6H5H21" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M8 6V4A2 2 0 0 1 10 2H14A2 2 0 0 1 16 4V6M19 6V20A2 2 0 0 1 17 22H7A2 2 0 0 1 5 20V6H19Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
              Очистить
            </button>
          </div>
        </div>
      </div>
    </Transition>
  </div>
</template>

<script setup lang="ts">
import type { StickerProps, StickerConfig, StickerEvents, CatImage } from '~/types'

// Пропсы
const props = withDefaults(defineProps<StickerProps>(), {
  config: () => ({}),
  events: () => ({}),
  theme: () => ({})
})

// Эмиты
const emit = defineEmits<{
  show: []
  hide: []
  toggle: [isVisible: boolean]
  imageLoad: [image: CatImage]
  imageError: [error: Error]
}>()

// Composables
const { catImages, loadingState, error, fetchCatImages, refreshImages, addImage, clearImages } = useCatImages()
const { fadeIn, fadeOut, slideIn, zoomIn, bounce, shake } = useAnimations()
const { success, error: showError } = useToast()

// Рефы
const stickerContainer = ref<HTMLElement>()
const stickerTrigger = ref<HTMLElement>()
const stickerContent = ref<HTMLElement>()

// Состояние
const isExpanded = ref(false)
const isHovered = ref(false)
const isAnimating = ref(false)
const currentImageIndex = ref(0)
const viewMode = ref<'grid' | 'carousel'>('grid')
const hasNotifications = ref(false)
const notificationCount = ref(0)

// Конфигурация
const config = computed(() => ({
  size: 'md',
  position: 'center-right',
  animation: 'fade',
  autoHide: true,
  autoHideDelay: 3000,
  showOnHover: true,
  hoverDelay: 300,
  ...props.config
}))

// Классы
const stickerClasses = computed(() => [
  'sticker',
  `sticker--${config.value.size}`,
  `sticker--${config.value.position}`,
  {
    'sticker--expanded': isExpanded.value,
    'sticker--hovered': isHovered.value,
    'sticker--animating': isAnimating.value
  }
])

const triggerClasses = computed(() => [
  'trigger',
  {
    'trigger--expanded': isExpanded.value,
    'trigger--hovered': isHovered.value
  }
])

const contentClasses = computed(() => [
  'content',
  `content--${config.value.animation}`,
  `content--${viewMode.value}`
])

const gridClasses = computed(() => [
  'grid',
  `grid--${catImages.value.length > 4 ? 'large' : 'small'}`
])

// Стили
const stickerStyles = computed(() => {
  const styles: Record<string, string> = {}
  
  if (config.value.position.includes('right')) {
    styles.right = '2rem'
  } else if (config.value.position.includes('left')) {
    styles.left = '2rem'
  }
  
  if (config.value.position.includes('top')) {
    styles.top = '2rem'
  } else if (config.value.position.includes('bottom')) {
    styles.bottom = '2rem'
  } else {
    styles.top = '50%'
    styles.transform = 'translateY(-50%)'
  }
  
  return styles
})

// Методы
const handleMouseEnter = async () => {
  isHovered.value = true
  
  if (config.value.showOnHover && !isExpanded.value) {
    setTimeout(async () => {
      if (isHovered.value) {
        await showSticker()
      }
    }, config.value.hoverDelay)
  }
}

const handleMouseLeave = () => {
  isHovered.value = false
  
  if (config.value.autoHide && isExpanded.value) {
    setTimeout(async () => {
      if (!isHovered.value) {
        await hideSticker()
      }
    }, config.value.autoHideDelay)
  }
}

const handleClick = async () => {
  if (isExpanded.value) {
    await hideSticker()
  } else {
    await showSticker()
  }
}

const showSticker = async () => {
  if (isAnimating.value) return
  
  isAnimating.value = true
  isExpanded.value = true
  
  // Загружаем изображения, если их нет
  if (catImages.value.length === 0) {
    await fetchCatImages()
  }
  
  // Анимация появления
  if (stickerContent.value) {
    await slideIn(stickerContent.value, 'right', { duration: 400 })
  }
  
  isAnimating.value = false
  emit('show')
  props.events?.onShow?.()
}

const hideSticker = async () => {
  if (isAnimating.value) return
  
  isAnimating.value = true
  
  // Анимация исчезновения
  if (stickerContent.value) {
    await fadeOut(stickerContent.value, 'right', { duration: 300 })
  }
  
  isExpanded.value = false
  isAnimating.value = false
  emit('hide')
  props.events?.onHide?.()
}

const toggleSticker = async () => {
  if (isExpanded.value) {
    await hideSticker()
  } else {
    await showSticker()
  }
  
  emit('toggle', isExpanded.value)
  props.events?.onToggle?.(isExpanded.value)
}

const refreshImages = async () => {
  try {
    await refreshImages()
    success('Изображения обновлены', 'Новые котики загружены!')
  } catch (err) {
    showError('Ошибка обновления', 'Не удалось загрузить новые изображения')
  }
}

const addRandomImage = async () => {
  try {
    await addImage()
    success('Изображение добавлено', 'Новый котик добавлен в коллекцию!')
  } catch (err) {
    showError('Ошибка добавления', 'Не удалось добавить новое изображение')
  }
}

const clearImages = () => {
  clearImages()
  success('Коллекция очищена', 'Все изображения удалены')
}

const selectImage = (index: number) => {
  currentImageIndex.value = index
}

const nextImage = () => {
  if (currentImageIndex.value < catImages.value.length - 1) {
    currentImageIndex.value++
  }
}

const previousImage = () => {
  if (currentImageIndex.value > 0) {
    currentImageIndex.value--
  }
}

const toggleViewMode = () => {
  viewMode.value = viewMode.value === 'grid' ? 'carousel' : 'grid'
}

const onImageLoad = (image: CatImage) => {
  emit('imageLoad', image)
  props.events?.onImageLoad?.(image)
}

const onImageError = (image: CatImage, event: Event) => {
  const error = new Error(`Failed to load image: ${image.url}`)
  emit('imageError', error)
  props.events?.onImageError?.(error)
  showError('Ошибка загрузки', `Не удалось загрузить изображение ${image.id}`)
}

const downloadImage = async (image: CatImage) => {
  try {
    const response = await fetch(image.url)
    const blob = await response.blob()
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `cat-${image.id}.jpg`
    document.body.appendChild(a)
    a.click()
    window.URL.revokeObjectURL(url)
    document.body.removeChild(a)
    success('Изображение скачано', 'Котик сохранен на вашем устройстве!')
  } catch (err) {
    showError('Ошибка скачивания', 'Не удалось скачать изображение')
  }
}

const shareImage = async (image: CatImage) => {
  try {
    if (navigator.share) {
      await navigator.share({
        title: 'Милый котик',
        text: 'Посмотрите на этого милого котика!',
        url: image.url
      })
    } else {
      await navigator.clipboard.writeText(image.url)
      success('Ссылка скопирована', 'Ссылка на изображение скопирована в буфер обмена')
    }
  } catch (err) {
    showError('Ошибка шаринга', 'Не удалось поделиться изображением')
  }
}

const onContentEnter = (el: Element) => {
  // Дополнительная логика при появлении контента
}

const onContentLeave = (el: Element) => {
  // Дополнительная логика при исчезновении контента
}

// Клавиатурные сокращения
const handleKeydown = (event: KeyboardEvent) => {
  if (!isExpanded.value) return
  
  switch (event.key) {
    case 'Escape':
      hideSticker()
      break
    case 'ArrowLeft':
      previousImage()
      break
    case 'ArrowRight':
      nextImage()
      break
    case 'r':
      if (event.ctrlKey || event.metaKey) {
        event.preventDefault()
        refreshImages()
      }
      break
  }
}

// Жизненный цикл
onMounted(() => {
  document.addEventListener('keydown', handleKeydown)
})

onUnmounted(() => {
  document.removeEventListener('keydown', handleKeydown)
})

// Автоматическое скрытие при клике вне стикера
const handleClickOutside = (event: MouseEvent) => {
  if (isExpanded.value && stickerContainer.value && !stickerContainer.value.contains(event.target as Node)) {
    hideSticker()
  }
}

onMounted(() => {
  document.addEventListener('click', handleClickOutside)
})

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside)
})
</script>

<style scoped lang="css">
/* Основные стили стикера */
.advanced-sticker {
  position: fixed;
  z-index: var(--z-fixed);
  transition: var(--transition-all);
}

.sticker--sm .sticker-trigger {
  width: 50px;
  height: 50px;
}

.sticker--md .sticker-trigger {
  width: 60px;
  height: 60px;
}

.sticker--lg .sticker-trigger {
  width: 80px;
  height: 80px;
}

/* Триггер стикера */
.sticker-trigger {
  position: relative;
  background: var(--gradient-primary);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: var(--shadow-lg);
  transition: var(--transition-all);
  overflow: hidden;
}

.sticker-trigger::before {
  content: '';
  position: absolute;
  inset: -2px;
  background: var(--gradient-accent);
  border-radius: 50%;
  opacity: 0;
  transition: var(--transition-all);
  z-index: -1;
}

.sticker-trigger:hover::before {
  opacity: 0.3;
}

.sticker-trigger:hover {
  transform: scale(1.1);
  box-shadow: var(--shadow-xl);
}

.sticker-icon {
  width: 32px;
  height: 32px;
  color: white;
  transition: var(--transition-all);
}

.icon-sparkles {
  animation: pulse 2s infinite;
}

.icon-close {
  animation: spin 0.3s ease-in-out;
}

/* Индикатор уведомлений */
.notification-badge {
  position: absolute;
  top: -8px;
  right: -8px;
  background: var(--error-500);
  color: white;
  font-size: 0.75rem;
  font-weight: 600;
  padding: 0.25rem 0.5rem;
  border-radius: var(--radius-full);
  min-width: 20px;
  height: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  animation: bounce 1s infinite;
}

/* Анимированные частицы */
.particles {
  position: absolute;
  inset: 0;
  pointer-events: none;
}

.particle {
  position: absolute;
  width: 4px;
  height: 4px;
  background: white;
  border-radius: 50%;
  opacity: 0;
  animation: float 3s ease-in-out infinite;
  animation-delay: var(--delay);
}

.particle:nth-child(1) { top: 20%; left: 20%; }
.particle:nth-child(2) { top: 30%; right: 20%; }
.particle:nth-child(3) { bottom: 30%; left: 30%; }
.particle:nth-child(4) { bottom: 20%; right: 30%; }
.particle:nth-child(5) { top: 50%; left: 10%; }
.particle:nth-child(6) { top: 60%; right: 10%; }

/* Контент стикера */
.sticker-content {
  position: absolute;
  right: 0;
  top: 0;
  width: var(--sticker-expanded-width);
  height: var(--sticker-expanded-height);
  background: white;
  border-radius: var(--radius-2xl);
  box-shadow: var(--shadow-2xl);
  border: 1px solid var(--gray-200);
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

/* Заголовок */
.sticker-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1.5rem 1.5rem 1rem;
  border-bottom: 1px solid var(--gray-200);
  background: var(--gradient-primary);
  color: white;
}

.header-left {
  flex: 1;
}

.sticker-title {
  font-size: 1.25rem;
  font-weight: 700;
  margin: 0;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.title-icon {
  font-size: 1.5rem;
}

.sticker-subtitle {
  font-size: 0.875rem;
  opacity: 0.8;
  margin-top: 0.25rem;
}

.close-button {
  width: 32px;
  height: 32px;
  border: none;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: var(--transition-all);
  color: white;
}

.close-button:hover {
  background: rgba(255, 255, 255, 0.3);
  transform: scale(1.1);
}

.close-button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

/* Тело стикера */
.sticker-body {
  flex: 1;
  padding: 1.5rem;
  overflow-y: auto;
}

/* Состояние загрузки */
.loading-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100%;
  text-align: center;
}

.loading-spinner {
  position: relative;
  width: 60px;
  height: 60px;
  margin-bottom: 1rem;
}

.spinner-ring {
  position: absolute;
  inset: 0;
  border: 3px solid transparent;
  border-top: 3px solid var(--primary-500);
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

.spinner-ring:nth-child(2) {
  animation-delay: 0.2s;
  border-top-color: var(--secondary-500);
}

.spinner-ring:nth-child(3) {
  animation-delay: 0.4s;
  border-top-color: var(--accent-500);
}

.loading-text {
  font-size: 1rem;
  color: var(--gray-600);
  margin-bottom: 1rem;
}

.loading-progress {
  width: 100%;
  max-width: 200px;
}

.progress-bar {
  width: 100%;
  height: 8px;
  background: var(--gray-200);
  border-radius: var(--radius-full);
  overflow: hidden;
  margin-bottom: 0.5rem;
}

.progress-fill {
  height: 100%;
  background: var(--gradient-primary);
  border-radius: var(--radius-full);
  transition: width 0.3s ease;
}

.progress-text {
  font-size: 0.875rem;
  color: var(--gray-500);
  font-weight: 600;
}

/* Состояние ошибки */
.error-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100%;
  text-align: center;
}

.error-icon {
  font-size: 4rem;
  margin-bottom: 1rem;
}

.error-title {
  font-size: 1.25rem;
  font-weight: 700;
  color: var(--error-500);
  margin-bottom: 0.5rem;
}

.error-message {
  color: var(--gray-600);
  margin-bottom: 1.5rem;
}

.retry-button {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  background: var(--error-500);
  color: white;
  border: none;
  padding: 0.75rem 1.5rem;
  border-radius: var(--radius-lg);
  cursor: pointer;
  font-weight: 600;
  transition: var(--transition-all);
}

.retry-button:hover {
  background: #dc2626;
  transform: translateY(-1px);
}

.retry-button svg {
  width: 16px;
  height: 16px;
}

/* Галерея изображений */
.images-gallery {
  height: 100%;
  display: flex;
  flex-direction: column;
}

.gallery-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1rem;
}

.gallery-controls {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.gallery-button {
  width: 32px;
  height: 32px;
  border: 1px solid var(--gray-300);
  background: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: var(--transition-all);
  color: var(--gray-600);
}

.gallery-button:hover:not(:disabled) {
  background: var(--gray-100);
  border-color: var(--gray-400);
  color: var(--gray-900);
}

.gallery-button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.gallery-button svg {
  width: 16px;
  height: 16px;
}

.gallery-counter {
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--gray-600);
}

.gallery-actions {
  display: flex;
  gap: 0.5rem;
}

.view-toggle {
  width: 32px;
  height: 32px;
  border: 1px solid var(--gray-300);
  background: white;
  border-radius: var(--radius-md);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: var(--transition-all);
  color: var(--gray-600);
}

.view-toggle:hover {
  background: var(--gray-100);
  border-color: var(--gray-400);
  color: var(--gray-900);
}

.view-toggle svg {
  width: 16px;
  height: 16px;
}

/* Сетка изображений */
.images-grid {
  display: grid;
  gap: 1rem;
  flex: 1;
}

.grid--small {
  grid-template-columns: repeat(2, 1fr);
}

.grid--large {
  grid-template-columns: repeat(3, 1fr);
}

.image-card {
  position: relative;
  border-radius: var(--radius-lg);
  overflow: hidden;
  cursor: pointer;
  transition: var(--transition-all);
  border: 2px solid transparent;
}

.image-card:hover {
  transform: scale(1.05);
  box-shadow: var(--shadow-lg);
}

.image-card.active {
  border-color: var(--primary-500);
  box-shadow: var(--shadow-glow);
}

.image-wrapper {
  position: relative;
  aspect-ratio: 1;
  overflow: hidden;
}

.image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: var(--transition-all);
}

.image-overlay {
  position: absolute;
  inset: 0;
  background: rgba(0, 0, 0, 0.7);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: var(--transition-all);
}

.image-card:hover .image-overlay {
  opacity: 1;
}

.image-number {
  position: absolute;
  top: 0.5rem;
  right: 0.5rem;
  background: rgba(0, 0, 0, 0.7);
  color: white;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.75rem;
  font-weight: 600;
}

.image-actions {
  display: flex;
  gap: 0.5rem;
}

.action-button {
  width: 32px;
  height: 32px;
  border: none;
  background: rgba(255, 255, 255, 0.9);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: var(--transition-all);
  color: var(--gray-700);
}

.action-button:hover {
  background: white;
  transform: scale(1.1);
  color: var(--gray-900);
}

.action-button svg {
  width: 16px;
  height: 16px;
}

/* Карусель изображений */
.images-carousel {
  flex: 1;
  overflow: hidden;
}

.carousel-container {
  width: 100%;
  height: 100%;
  overflow: hidden;
  border-radius: var(--radius-lg);
}

.carousel-track {
  display: flex;
  height: 100%;
  transition: transform 0.3s ease;
}

.carousel-slide {
  min-width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.carousel-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: var(--radius-lg);
}

/* Подвал стикера */
.sticker-footer {
  padding: 1rem 1.5rem;
  border-top: 1px solid var(--gray-200);
  background: var(--gray-50);
}

.footer-actions {
  display: flex;
  gap: 0.5rem;
  justify-content: center;
}

.action-button.primary {
  background: var(--gradient-primary);
  color: white;
  border: none;
  padding: 0.75rem 1.5rem;
  border-radius: var(--radius-lg);
  cursor: pointer;
  font-weight: 600;
  transition: var(--transition-all);
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.action-button.primary:hover:not(:disabled) {
  transform: translateY(-1px);
  box-shadow: var(--shadow-lg);
}

.action-button.primary:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.action-button.secondary {
  background: var(--gray-100);
  color: var(--gray-700);
  border: 1px solid var(--gray-300);
  padding: 0.75rem 1.5rem;
  border-radius: var(--radius-lg);
  cursor: pointer;
  font-weight: 600;
  transition: var(--transition-all);
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.action-button.secondary:hover {
  background: var(--gray-200);
  border-color: var(--gray-400);
  color: var(--gray-900);
}

.action-button.danger {
  background: var(--error-500);
  color: white;
  border: none;
  padding: 0.75rem 1.5rem;
  border-radius: var(--radius-lg);
  cursor: pointer;
  font-weight: 600;
  transition: var(--transition-all);
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.action-button.danger:hover {
  background: #dc2626;
  transform: translateY(-1px);
}

.action-button svg {
  width: 16px;
  height: 16px;
}

/* Анимации переходов */
.sticker-content-enter-active,
.sticker-content-leave-active {
  transition: all 0.3s ease;
}

.sticker-content-enter-from {
  opacity: 0;
  transform: translateX(100%) scale(0.9);
}

.sticker-content-leave-to {
  opacity: 0;
  transform: translateX(100%) scale(0.9);
}

/* Адаптивность */
@media (max-width: 768px) {
  .sticker-content {
    width: 280px;
    height: 350px;
  }
  
  .grid--large {
    grid-template-columns: repeat(2, 1fr);
  }
  
  .footer-actions {
    flex-wrap: wrap;
  }
  
  .action-button {
    flex: 1;
    min-width: 0;
  }
}

@media (max-width: 480px) {
  .sticker-content {
    width: 260px;
    height: 320px;
  }
  
  .grid--small,
  .grid--large {
    grid-template-columns: 1fr;
  }
}
</style>
