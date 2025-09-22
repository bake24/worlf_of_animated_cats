<template>
  <div class="home-page">
    <h1>Добро пожаловать в мир анимированных котиков!</h1>
    <p>Это главная страница приложения.</p>
    <NuxtLink to="/sticker" class="btn btn-primary">
      Перейти к стикеру
    </NuxtLink>
  </div>
</template>

<script setup lang="ts">
useHead({
  title: 'Главная - Анимированный стикер с котиками',
  meta: [
    { name: 'description', content: 'Добро пожаловать в мир анимированных стикеров с котиками' }
  ]
})
</script>

<style scoped>
.home-page {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 2rem;
}

h1 {
  font-size: 3rem;
  margin-bottom: 1rem;
  color: var(--primary-600);
}

p {
  font-size: 1.25rem;
  margin-bottom: 2rem;
  color: var(--gray-600);
}

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 1rem 2rem;
  background: var(--gradient-primary);
  color: white;
  text-decoration: none;
  border-radius: var(--radius-lg);
  font-weight: 600;
  transition: var(--transition-all);
}

.btn:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-lg);
}
</style>