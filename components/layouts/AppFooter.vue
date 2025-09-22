<template>
  <footer class="app-footer">
    <div class="container">
      <div class="footer-content">
        <div class="footer-section">
          <div class="footer-logo">
            <span class="logo-icon">🐱</span>
            <span class="logo-text">StickerApp</span>
          </div>
          <p class="footer-description">
            Современное приложение с анимированным стикером, созданное с использованием Nuxt 4, Vue 3 и TypeScript.
          </p>
        </div>
        
        <div class="footer-section">
          <h4 class="footer-title">Технологии</h4>
          <ul class="footer-links">
            <li><a href="https://nuxt.com" target="_blank" rel="noopener">Nuxt 4</a></li>
            <li><a href="https://vuejs.org" target="_blank" rel="noopener">Vue 3</a></li>
            <li><a href="https://typescriptlang.org" target="_blank" rel="noopener">TypeScript</a></li>
            <li><a href="https://developer.mozilla.org/en-US/docs/Web/CSS" target="_blank" rel="noopener">CSS3</a></li>
          </ul>
        </div>
        
        <div class="footer-section">
          <h4 class="footer-title">Возможности</h4>
          <ul class="footer-links">
            <li>Анимированный стикер</li>
            <li>API интеграция</li>
            <li>Адаптивный дизайн</li>
            <li>Современные анимации</li>
          </ul>
        </div>
        
        <div class="footer-section">
          <h4 class="footer-title">Контакты</h4>
          <div class="footer-social">
            <a href="#" class="social-link">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M18 2H15C13.6739 2 12.4021 2.52678 11.4645 3.46447C10.5268 4.40215 10 5.67392 10 7V10H7V14H10V22H14V14H17L18 10H14V7C14 6.73478 14.1054 6.48043 14.2929 6.29289C14.4804 6.10536 14.7348 6 15 6H18V2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </a>
            <a href="#" class="social-link">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M23 3A10.9 10.9 0 0 1 18.5 4.5C17.5 3.5 16.2 3 14.8 3C11.4 3 8.7 5.7 8.7 9.1C8.7 9.6 8.8 10.1 8.9 10.6C6.1 10.4 3.7 8.8 2.1 6.4C1.6 7.2 1.3 8.1 1.3 9.1C1.3 11.1 2.4 12.8 4 13.8C3.2 13.8 2.5 13.6 1.9 13.2V13.3C1.9 16.2 4.1 18.6 7 19.1C6.5 19.2 6 19.3 5.4 19.3C5 19.3 4.6 19.2 4.2 19.1C5 21.3 7.1 22.8 9.5 22.9C7.4 24.3 4.8 25.1 2 25.1C1.5 25.1 1 25 0.5 24.9C2.9 26.4 5.8 27.3 9 27.3C19.5 27.3 25.3 19.4 25.3 12.2C25.3 11.9 25.3 11.6 25.2 11.3C26.2 10.6 27 9.7 27.6 8.6C26.6 9 25.5 9.3 24.3 9.4C25.5 8.7 26.4 7.6 26.8 6.3C25.7 6.9 24.5 7.3 23.2 7.5C22.2 6.4 20.8 5.7 19.2 5.7C16.1 5.7 13.6 8.2 13.6 11.3C13.6 11.8 13.7 12.3 13.8 12.8C9.1 12.5 4.9 10.2 2 6.8C1.4 7.8 1.1 9 1.1 10.3C1.1 12.8 2.5 15 4.6 16.1C3.9 16 3.3 15.8 2.8 15.5C2.8 15.5 2.8 15.5 2.8 15.6C2.8 18.2 4.9 20.3 7.6 20.8C7 21 6.4 21.1 5.7 21.1C5.3 21.1 5 21 4.7 21C5.3 23.1 7.2 24.6 9.4 24.6C7.6 26 5.3 26.9 2.8 26.9C2.3 26.9 1.8 26.8 1.3 26.7C3.6 28.2 6.3 29.1 9.2 29.1C19.2 29.1 24.8 21.2 24.8 12.5C24.8 12.2 24.8 11.9 24.7 11.6C25.7 10.9 26.5 10 27.1 8.9Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </a>
            <a href="#" class="social-link">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M16 8A6 6 0 0 1 4 8C4 11.31 6.55 14.1 10 14.83V17H13V14.83C16.45 14.1 19 11.31 19 8A6 6 0 0 1 16 8Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M12 3A3 3 0 0 0 9 6A3 3 0 0 0 12 9A3 3 0 0 0 15 6A3 3 0 0 0 12 3Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </a>
          </div>
        </div>
      </div>
      
      <div class="footer-bottom">
        <p class="footer-copyright">
          &copy; 2025 StickerApp. Все права защищены.
        </p>
        <div class="footer-links-bottom">
          <a href="#" class="footer-link">Политика конфиденциальности</a>
          <a href="#" class="footer-link">Условия использования</a>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
</script>

<style scoped>
.app-footer {
  background: var(--gray-900);
  color: white;
  margin-top: auto;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1rem;
}

.footer-content {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 3rem;
  padding: 4rem 0 2rem;
}

.footer-section {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.footer-logo {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-weight: 700;
  font-size: 1.25rem;
  margin-bottom: 0.5rem;
}

.logo-icon {
  font-size: 1.5rem;
}

.footer-description {
  color: var(--gray-400);
  line-height: 1.6;
  margin: 0;
}

.footer-title {
  font-size: 1.125rem;
  font-weight: 600;
  margin-bottom: 1rem;
  color: white;
}

.footer-links {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.footer-links li a {
  color: var(--gray-400);
  text-decoration: none;
  transition: var(--transition-colors);
}

.footer-links li a:hover {
  color: white;
}

.footer-social {
  display: flex;
  gap: 1rem;
}

.social-link {
  width: 40px;
  height: 40px;
  background: var(--gray-800);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--gray-400);
  text-decoration: none;
  transition: var(--transition-all);
}

.social-link:hover {
  background: var(--primary-600);
  color: white;
  transform: translateY(-2px);
}

.social-link svg {
  width: 20px;
  height: 20px;
}

.footer-bottom {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 2rem 0;
  border-top: 1px solid var(--gray-800);
  flex-wrap: wrap;
  gap: 1rem;
}

.footer-copyright {
  color: var(--gray-400);
  margin: 0;
}

.footer-links-bottom {
  display: flex;
  gap: 2rem;
}

.footer-link {
  color: var(--gray-400);
  text-decoration: none;
  font-size: 0.875rem;
  transition: var(--transition-colors);
}

.footer-link:hover {
  color: white;
}

@media (max-width: 768px) {
  .footer-content {
    grid-template-columns: 1fr;
    gap: 2rem;
    padding: 3rem 0 2rem;
  }
  
  .footer-bottom {
    flex-direction: column;
    text-align: center;
  }
  
  .footer-links-bottom {
    justify-content: center;
  }
}
</style>
