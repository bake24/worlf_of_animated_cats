<template>
  <section class="info-section animate-fade-in-up" style="animation-delay: 0.1s">
    <div class="info-card">
      <div class="card-header">
        <div class="card-icon">✨</div>
        <h2 class="card-title">Интерактивный стикер</h2>
      </div>
      <div class="card-body">
        <p class="card-description">
          Наш анимированный стикер содержит коллекцию милых котиков, загружаемых 
          с внешнего API. При наведении стикер плавно раскрывается, показывая 
          красивую галерею изображений с продвинутыми возможностями.
        </p>
        <div class="features-list">
          <div class="feature-item">
            <div class="feature-icon">🎨</div>
            <div class="feature-content">
              <h4>Плавные анимации</h4>
              <p>Сложные CSS анимации и переходы</p>
            </div>
          </div>
          <div class="feature-item">
            <div class="feature-icon">⚡</div>
            <div class="feature-content">
              <h4>Автоматическая загрузка</h4>
              <p>Умная загрузка изображений с кэшированием</p>
            </div>
          </div>
          <div class="feature-item">
            <div class="feature-icon">📱</div>
            <div class="feature-content">
              <h4>Адаптивный дизайн</h4>
              <p>Идеальное отображение на всех устройствах</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
</script>

<style scoped>
.info-section {
  padding: 4rem 0;
}

.info-card {
  background: white;
  border-radius: var(--radius-2xl);
  box-shadow: var(--shadow-lg);
  border: 1px solid var(--gray-200);
  overflow: hidden;
}

.card-header {
  padding: 2rem 2rem 1rem;
  text-align: center;
  background: var(--gradient-primary);
  color: white;
}

.card-icon {
  font-size: 3rem;
  margin-bottom: 1rem;
  display: block;
}

.card-title {
  font-size: 2rem;
  font-weight: 700;
  margin: 0;
}

.card-body {
  padding: 2rem;
}

.card-description {
  font-size: 1.125rem;
  color: var(--gray-600);
  line-height: 1.7;
  margin-bottom: 2rem;
  text-align: center;
}

.features-list {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
}

.feature-item {
  display: flex;
  gap: 1rem;
  align-items: flex-start;
}

.feature-icon {
  font-size: 2rem;
  flex-shrink: 0;
}

.feature-content h4 {
  font-size: 1.125rem;
  font-weight: 600;
  margin-bottom: 0.5rem;
  color: var(--gray-900);
}

.feature-content p {
  color: var(--gray-600);
  font-size: 0.875rem;
  line-height: 1.5;
  margin: 0;
}

@media (max-width: 768px) {
  .features-list {
    grid-template-columns: 1fr;
  }
}
</style>
