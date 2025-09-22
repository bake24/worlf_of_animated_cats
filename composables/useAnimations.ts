import type { AnimationConfig, AnimationName, EasingFunction } from '~/types'

export const useAnimations = () => {
  const isAnimating = ref(false)
  const animationQueue = ref<Array<() => Promise<void>>>([])
  const isProcessingQueue = ref(false)

  // Конфигурация анимаций
  const animationConfigs = ref<Map<string, AnimationConfig>>(new Map([
    ['fadeInUp', {
      duration: 600,
      easing: 'cubic-bezier(0.4, 0, 0.2, 1)',
      delay: 0,
      direction: 'normal',
      fillMode: 'both',
      iterationCount: 1
    }],
    ['fadeInDown', {
      duration: 600,
      easing: 'cubic-bezier(0.4, 0, 0.2, 1)',
      delay: 0,
      direction: 'normal',
      fillMode: 'both',
      iterationCount: 1
    }],
    ['fadeInLeft', {
      duration: 600,
      easing: 'cubic-bezier(0.4, 0, 0.2, 1)',
      delay: 0,
      direction: 'normal',
      fillMode: 'both',
      iterationCount: 1
    }],
    ['fadeInRight', {
      duration: 600,
      easing: 'cubic-bezier(0.4, 0, 0.2, 1)',
      delay: 0,
      direction: 'normal',
      fillMode: 'both',
      iterationCount: 1
    }],
    ['slideInUp', {
      duration: 600,
      easing: 'cubic-bezier(0.4, 0, 0.2, 1)',
      delay: 0,
      direction: 'normal',
      fillMode: 'both',
      iterationCount: 1
    }],
    ['slideInDown', {
      duration: 600,
      easing: 'cubic-bezier(0.4, 0, 0.2, 1)',
      delay: 0,
      direction: 'normal',
      fillMode: 'both',
      iterationCount: 1
    }],
    ['slideInLeft', {
      duration: 600,
      easing: 'cubic-bezier(0.4, 0, 0.2, 1)',
      delay: 0,
      direction: 'normal',
      fillMode: 'both',
      iterationCount: 1
    }],
    ['slideInRight', {
      duration: 600,
      easing: 'cubic-bezier(0.4, 0, 0.2, 1)',
      delay: 0,
      direction: 'normal',
      fillMode: 'both',
      iterationCount: 1
    }],
    ['zoomIn', {
      duration: 600,
      easing: 'cubic-bezier(0.4, 0, 0.2, 1)',
      delay: 0,
      direction: 'normal',
      fillMode: 'both',
      iterationCount: 1
    }],
    ['zoomOut', {
      duration: 600,
      easing: 'cubic-bezier(0.4, 0, 0.2, 1)',
      delay: 0,
      direction: 'normal',
      fillMode: 'both',
      iterationCount: 1
    }],
    ['pulse', {
      duration: 2000,
      easing: 'ease-in-out',
      delay: 0,
      direction: 'normal',
      fillMode: 'both',
      iterationCount: 'infinite'
    }],
    ['bounce', {
      duration: 1000,
      easing: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
      delay: 0,
      direction: 'normal',
      fillMode: 'both',
      iterationCount: 'infinite'
    }],
    ['shake', {
      duration: 500,
      easing: 'ease-in-out',
      delay: 0,
      direction: 'normal',
      fillMode: 'both',
      iterationCount: 1
    }],
    ['wobble', {
      duration: 1000,
      easing: 'ease-in-out',
      delay: 0,
      direction: 'normal',
      fillMode: 'both',
      iterationCount: 1
    }],
    ['spin', {
      duration: 1000,
      easing: 'linear',
      delay: 0,
      direction: 'normal',
      fillMode: 'both',
      iterationCount: 'infinite'
    }],
    ['ping', {
      duration: 1000,
      easing: 'cubic-bezier(0, 0, 0.2, 1)',
      delay: 0,
      direction: 'normal',
      fillMode: 'both',
      iterationCount: 'infinite'
    }],
    ['float', {
      duration: 3000,
      easing: 'ease-in-out',
      delay: 0,
      direction: 'alternate',
      fillMode: 'both',
      iterationCount: 'infinite'
    }],
    ['glow', {
      duration: 2000,
      easing: 'ease-in-out',
      delay: 0,
      direction: 'alternate',
      fillMode: 'both',
      iterationCount: 'infinite'
    }],
    ['gradient', {
      duration: 3000,
      easing: 'ease',
      delay: 0,
      direction: 'normal',
      fillMode: 'both',
      iterationCount: 'infinite'
    }],
    ['morphing', {
      duration: 8000,
      easing: 'ease-in-out',
      delay: 0,
      direction: 'normal',
      fillMode: 'both',
      iterationCount: 'infinite'
    }]
  ])

  /**
   * Применяет анимацию к элементу
   */
  const animateElement = async (
    element: HTMLElement,
    animationName: AnimationName,
    config?: Partial<AnimationConfig>
  ): Promise<void> => {
    if (!element) return

    const defaultConfig = animationConfigs.value.get(animationName) || {
      duration: 600,
      easing: 'cubic-bezier(0.4, 0, 0.2, 1)',
      delay: 0,
      direction: 'normal',
      fillMode: 'both',
      iterationCount: 1
    }

    const finalConfig = { ...defaultConfig, ...config }

    return new Promise((resolve) => {
      // Устанавливаем CSS переменные для анимации
      element.style.setProperty('--animation-duration', `${finalConfig.duration}ms`)
      element.style.setProperty('--animation-easing', finalConfig.easing)
      element.style.setProperty('--animation-delay', `${finalConfig.delay}ms`)
      element.style.setProperty('--animation-direction', finalConfig.direction)
      element.style.setProperty('--animation-fill-mode', finalConfig.fillMode)
      element.style.setProperty('--animation-iteration-count', 
        typeof finalConfig.iterationCount === 'number' 
          ? finalConfig.iterationCount.toString() 
          : finalConfig.iterationCount
      )

      // Добавляем класс анимации
      element.classList.add(`animate-${animationName}`)

      // Обработчик завершения анимации
      const handleAnimationEnd = () => {
        element.removeEventListener('animationend', handleAnimationEnd)
        element.classList.remove(`animate-${animationName}`)
        resolve()
      }

      element.addEventListener('animationend', handleAnimationEnd)

      // Таймаут на случай, если анимация не завершится
      setTimeout(() => {
        element.removeEventListener('animationend', handleAnimationEnd)
        element.classList.remove(`animate-${animationName}`)
        resolve()
      }, finalConfig.duration + finalConfig.delay + 100)
    })
  }

  /**
   * Анимирует появление элемента
   */
  const fadeIn = async (
    element: HTMLElement,
    direction: 'up' | 'down' | 'left' | 'right' = 'up',
    config?: Partial<AnimationConfig>
  ): Promise<void> => {
    const animationName = `fadeIn${direction.charAt(0).toUpperCase() + direction.slice(1)}` as AnimationName
    return animateElement(element, animationName, config)
  }

  /**
   * Анимирует исчезновение элемента
   */
  const fadeOut = async (
    element: HTMLElement,
    direction: 'up' | 'down' | 'left' | 'right' = 'up',
    config?: Partial<AnimationConfig>
  ): Promise<void> => {
    const animationName = `fadeOut${direction.charAt(0).toUpperCase() + direction.slice(1)}` as AnimationName
    return animateElement(element, animationName, config)
  }

  /**
   * Анимирует скольжение элемента
   */
  const slideIn = async (
    element: HTMLElement,
    direction: 'up' | 'down' | 'left' | 'right' = 'up',
    config?: Partial<AnimationConfig>
  ): Promise<void> => {
    const animationName = `slideIn${direction.charAt(0).toUpperCase() + direction.slice(1)}` as AnimationName
    return animateElement(element, animationName, config)
  }

  /**
   * Анимирует масштабирование элемента
   */
  const zoomIn = async (
    element: HTMLElement,
    config?: Partial<AnimationConfig>
  ): Promise<void> => {
    return animateElement(element, 'zoomIn', config)
  }

  /**
   * Анимирует уменьшение элемента
   */
  const zoomOut = async (
    element: HTMLElement,
    config?: Partial<AnimationConfig>
  ): Promise<void> => {
    return animateElement(element, 'zoomOut', config)
  }

  /**
   * Запускает анимацию пульсации
   */
  const pulse = async (
    element: HTMLElement,
    config?: Partial<AnimationConfig>
  ): Promise<void> => {
    return animateElement(element, 'pulse', config)
  }

  /**
   * Запускает анимацию подпрыгивания
   */
  const bounce = async (
    element: HTMLElement,
    config?: Partial<AnimationConfig>
  ): Promise<void> => {
    return animateElement(element, 'bounce', config)
  }

  /**
   * Запускает анимацию тряски
   */
  const shake = async (
    element: HTMLElement,
    config?: Partial<AnimationConfig>
  ): Promise<void> => {
    return animateElement(element, 'shake', config)
  }

  /**
   * Запускает анимацию покачивания
   */
  const wobble = async (
    element: HTMLElement,
    config?: Partial<AnimationConfig>
  ): Promise<void> => {
    return animateElement(element, 'wobble', config)
  }

  /**
   * Запускает анимацию вращения
   */
  const spin = async (
    element: HTMLElement,
    config?: Partial<AnimationConfig>
  ): Promise<void> => {
    return animateElement(element, 'spin', config)
  }

  /**
   * Запускает анимацию пинга
   */
  const ping = async (
    element: HTMLElement,
    config?: Partial<AnimationConfig>
  ): Promise<void> => {
    return animateElement(element, 'ping', config)
  }

  /**
   * Запускает анимацию плавания
   */
  const float = async (
    element: HTMLElement,
    config?: Partial<AnimationConfig>
  ): Promise<void> => {
    return animateElement(element, 'float', config)
  }

  /**
   * Запускает анимацию свечения
   */
  const glow = async (
    element: HTMLElement,
    config?: Partial<AnimationConfig>
  ): Promise<void> => {
    return animateElement(element, 'glow', config)
  }

  /**
   * Запускает анимацию градиента
   */
  const gradient = async (
    element: HTMLElement,
    config?: Partial<AnimationConfig>
  ): Promise<void> => {
    return animateElement(element, 'gradient', config)
  }

  /**
   * Запускает анимацию морфинга
   */
  const morphing = async (
    element: HTMLElement,
    config?: Partial<AnimationConfig>
  ): Promise<void> => {
    return animateElement(element, 'morphing', config)
  }

  /**
   * Останавливает все анимации элемента
   */
  const stopAnimation = (element: HTMLElement): void => {
    if (!element) return
    
    // Удаляем все классы анимации
    const animationClasses = Array.from(element.classList).filter(cls => 
      cls.startsWith('animate-')
    )
    animationClasses.forEach(cls => element.classList.remove(cls))
    
    // Сбрасываем CSS переменные
    element.style.removeProperty('--animation-duration')
    element.style.removeProperty('--animation-easing')
    element.style.removeProperty('--animation-delay')
    element.style.removeProperty('--animation-direction')
    element.style.removeProperty('--animation-fill-mode')
    element.style.removeProperty('--animation-iteration-count')
  }

  /**
   * Анимирует последовательность элементов
   */
  const animateSequence = async (
    elements: HTMLElement[],
    animationName: AnimationName,
    config?: Partial<AnimationConfig> & { stagger?: number }
  ): Promise<void> => {
    const stagger = config?.stagger || 100
    const promises = elements.map((element, index) => {
      const delay = index * stagger
      return animateElement(element, animationName, { ...config, delay })
    })
    
    await Promise.all(promises)
  }

  /**
   * Анимирует появление элементов с задержкой
   */
  const staggerFadeIn = async (
    elements: HTMLElement[],
    direction: 'up' | 'down' | 'left' | 'right' = 'up',
    config?: Partial<AnimationConfig> & { stagger?: number }
  ): Promise<void> => {
    const stagger = config?.stagger || 100
    const promises = elements.map((element, index) => {
      const delay = index * stagger
      return fadeIn(element, direction, { ...config, delay })
    })
    
    await Promise.all(promises)
  }

  /**
   * Создает анимацию появления с эффектом волны
   */
  const waveAnimation = async (
    elements: HTMLElement[],
    animationName: AnimationName,
    config?: Partial<AnimationConfig> & { waveDelay?: number }
  ): Promise<void> => {
    const waveDelay = config?.waveDelay || 150
    
    for (let i = 0; i < elements.length; i++) {
      const element = elements[i]
      if (element) {
        await animateElement(element, animationName, { ...config, delay: i * waveDelay })
      }
    }
  }

  /**
   * Добавляет анимацию в очередь
   */
  const queueAnimation = (animationFn: () => Promise<void>): void => {
    animationQueue.value.push(animationFn)
    processQueue()
  }

  /**
   * Обрабатывает очередь анимаций
   */
  const processQueue = async (): Promise<void> => {
    if (isProcessingQueue.value || animationQueue.value.length === 0) return
    
    isProcessingQueue.value = true
    
    while (animationQueue.value.length > 0) {
      const animationFn = animationQueue.value.shift()
      if (animationFn) {
        await animationFn()
      }
    }
    
    isProcessingQueue.value = false
  }

  /**
   * Очищает очередь анимаций
   */
  const clearQueue = (): void => {
    animationQueue.value = []
  }

  /**
   * Проверяет, поддерживает ли браузер анимации
   */
  const supportsAnimations = (): boolean => {
    if (typeof window === 'undefined') return false
    
    const testElement = document.createElement('div')
    const animations = [
      'animation',
      'webkitAnimation',
      'mozAnimation',
      'oAnimation',
      'msAnimation'
    ]
    
    return animations.some(prop => prop in testElement.style)
  }

  /**
   * Получает конфигурацию анимации
   */
  const getAnimationConfig = (animationName: AnimationName): AnimationConfig | undefined => {
    return animationConfigs.value.get(animationName)
  }

  /**
   * Устанавливает конфигурацию анимации
   */
  const setAnimationConfig = (animationName: AnimationName, config: AnimationConfig): void => {
    animationConfigs.value.set(animationName, config)
  }

  return {
    // Состояние
    isAnimating: readonly(isAnimating),
    animationQueue: readonly(animationQueue),
    isProcessingQueue: readonly(isProcessingQueue),
    
    // Основные методы анимации
    animateElement,
    fadeIn,
    fadeOut,
    slideIn,
    zoomIn,
    zoomOut,
    pulse,
    bounce,
    shake,
    wobble,
    spin,
    ping,
    float,
    glow,
    gradient,
    morphing,
    
    // Утилиты
    stopAnimation,
    animateSequence,
    staggerFadeIn,
    waveAnimation,
    queueAnimation,
    processQueue,
    clearQueue,
    supportsAnimations,
    getAnimationConfig,
    setAnimationConfig
  }
}
