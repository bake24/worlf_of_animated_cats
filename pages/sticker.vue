<template>
  <div class="sticker-page">
    <header class="page-header">
      <div class="container">
        <h1>Страница с анимированным стикером</h1>
        <NuxtLink to="/" class="btn btn-outline">
          Назад на главную
        </NuxtLink>
      </div>
    </header>
    
    <main class="main-content">
      <div class="container">
        <div class="intro-section">
          <h2>Интерактивный стикер</h2>
          <p>Наведите курсор на стикер справа, чтобы увидеть анимацию!</p>
        </div>
        
        <div class="content-section">
          <h3>О проекте</h3>
          
          <div class="content-card">
            <h4>Технологии</h4>
            <p>Nuxt 4, Vue 3, TypeScript, CSS3</p>
            <p>API: Cataas.com для изображений котиков</p>
          </div>

          <div class="content-card">
            <h4>Функции стикера</h4>
            <ul>
              <li>Анимация при наведении</li>
              <li>Загрузка новых изображений</li>
              <li>Адаптивный дизайн</li>
              <li>Интерактивные элементы</li>
            </ul>
          </div>

          <div class="content-card">
            <h4>Особенности</h4>
            <ul>
              <li>Современный интерфейс</li>
              <li>Плавные анимации</li>
              <li>Мобильная адаптация</li>
              <li>Обработка ошибок</li>
            </ul>
          </div>

          <div class="content-card">
            <h4>Использование</h4>
            <p>Наведите курсор на стикер для раскрытия, кликните для обновления изображения котика. Используйте кнопку "Новый котик" для загрузки нового изображения.</p>
          </div>
        </div>
      </div>
    </main>
    
    <SimpleSticker />
  </div>
</template>

<script setup lang="ts">
useHead({
  title: 'Стикер - Анимированный стикер с котиками',
  meta: [
    { name: 'description', content: 'Интерактивная страница с анимированным стикером' }
  ]
})
</script>

<style scoped>
.sticker-page {
  min-height: 100vh;
  padding-bottom: 120px;
}

.page-header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 2rem 0;
  text-align: center;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1rem;
}

h1 {
  font-size: 2.5rem;
  margin-bottom: 1rem;
}

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.75rem 1.5rem;
  text-decoration: none;
  border-radius: 8px;
  font-weight: 600;
  transition: all 0.3s ease;
}

.btn-outline {
  background: transparent;
  color: white;
  border: 2px solid white;
}

.btn-outline:hover {
  background: white;
  color: #667eea;
}

.main-content {
  padding: 3rem 0;
  background: #f8fafc;
}

.intro-section {
  text-align: center;
  margin-bottom: 3rem;
}

h2 {
  font-size: 2rem;
  margin-bottom: 1rem;
  color: #667eea;
}

h3 {
  font-size: 1.5rem;
  margin-bottom: 1.5rem;
  color: #4a5568;
}

.content-section {
  max-width: 800px;
  margin: 0 auto;
}

.content-card {
  background: white;
  padding: 2rem;
  border-radius: 12px;
  margin-bottom: 1.5rem;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  line-height: 1.6;
  color: #4a5568;
  border-left: 4px solid #667eea;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.content-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.15);
}

.content-card h4 {
  color: #667eea;
  font-size: 1.25rem;
  margin-bottom: 1rem;
  font-weight: 600;
}

.content-card p {
  margin-bottom: 1rem;
}

.content-card ul {
  margin-left: 1.5rem;
  margin-bottom: 1rem;
}

.content-card li {
  margin-bottom: 0.5rem;
  position: relative;
}

.content-card li::marker {
  color: #667eea;
}

.content-card strong {
  color: #2d3748;
  font-weight: 600;
}

@media (max-width: 768px) {
  h1 {
    font-size: 2rem;
  }
  
  h2 {
    font-size: 1.5rem;
  }
  
  .content-paragraph {
    padding: 1rem;
  }
}
</style>