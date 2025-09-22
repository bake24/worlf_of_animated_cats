<template>
  <div 
    class="simple-sticker"
    :class="{ 'expanded': isExpanded }"
    @mouseenter="handleMouseEnter"
    @mouseleave="handleMouseLeave"
    @click="handleClick"
  >
    <div class="sticker-content">
      <img 
        :src="currentImage" 
        alt="Cat" 
        class="sticker-image"
      />
      <div v-if="isExpanded" class="sticker-info">
        <p>Привет! Я анимированный стикер!</p>
        <button 
          @click.stop="refreshImage" 
          class="refresh-btn"
          :disabled="isLoading"
        >
          {{ isLoading ? '⏳ Загрузка...' : '🔄 Новый котик' }}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const isExpanded = ref(false)
const currentImage = ref('https://cataas.com/cat/says/Hello!')
const isLoading = ref(false)

const handleMouseEnter = () => {
  isExpanded.value = true
}

const handleMouseLeave = () => {
  isExpanded.value = false
}

const handleClick = () => {
  isExpanded.value = true
  refreshImage()
}

const refreshImage = async () => {
  if (isLoading.value) return
  
  try {
    isLoading.value = true
    currentImage.value = 'https://cataas.com/cat/says/Loading...'
    
    const response = await fetch('https://cataas.com/cat?json=true', {
      method: 'GET',
      headers: {
        'Accept': 'application/json',
      },
    })
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }
    
    const data = await response.json()
    console.log('API Response:', data) // Для отладки
    
    // Проверяем, что _id существует и не undefined
    if (data._id && data._id !== 'undefined') {
      currentImage.value = `https://cataas.com/cat/${data._id}`
    } else {
      // Fallback: используем случайный параметр
      const randomId = Math.random().toString(36).substring(7)
      currentImage.value = `https://cataas.com/cat?${randomId}`
    }
  } catch (error) {
    console.error('Error fetching cat image:', error)
    currentImage.value = 'https://cataas.com/cat/says/Error!'
  } finally {
    isLoading.value = false
  }
}
</script>

<style scoped>
.simple-sticker {
  position: fixed;
  right: 20px;
  top: 50%;
  transform: translateY(-50%);
  width: 80px;
  height: 80px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 50%;
  cursor: pointer;
  transition: all 0.3s ease;
  z-index: 1000;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
  overflow: hidden;
}

.simple-sticker.expanded {
  width: 300px;
  height: 200px;
  border-radius: 20px;
  transform: translateY(-50%) scale(1.05);
}

.sticker-content {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  padding: 10px;
}

.sticker-image {
  width: 60px;
  height: 60px;
  border-radius: 50%;
  object-fit: cover;
  border: 3px solid white;
  transition: all 0.3s ease;
}

.simple-sticker.expanded .sticker-image {
  width: 100px;
  height: 100px;
  border-radius: 15px;
  margin-right: 15px;
}

.sticker-info {
  color: white;
  font-size: 14px;
  text-align: center;
  opacity: 0;
  transform: translateX(20px);
  transition: all 0.3s ease;
}

.simple-sticker.expanded .sticker-info {
  opacity: 1;
  transform: translateX(0);
}

.sticker-info p {
  margin: 0 0 10px 0;
  font-weight: 600;
}

.refresh-btn {
  background: rgba(255, 255, 255, 0.2);
  border: none;
  color: white;
  padding: 8px 12px;
  border-radius: 20px;
  cursor: pointer;
  font-size: 12px;
  transition: all 0.3s ease;
}

.refresh-btn:hover:not(:disabled) {
  background: rgba(255, 255, 255, 0.3);
  transform: scale(1.05);
}

.refresh-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
  transform: none;
}

@media (max-width: 768px) {
  .simple-sticker {
    right: 10px;
    width: 60px;
    height: 60px;
  }
  
  .simple-sticker.expanded {
    width: 250px;
    height: 150px;
  }
  
  .sticker-image {
    width: 40px;
    height: 40px;
  }
  
  .simple-sticker.expanded .sticker-image {
    width: 80px;
    height: 80px;
  }
}
</style>
