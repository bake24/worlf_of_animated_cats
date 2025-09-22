import type { ToastConfig, ToastType, ToastPosition } from '~/types'

export const useToast = () => {
  const toasts = ref<ToastConfig[]>([])
  const nextId = ref(1)

  // Конфигурация по умолчанию
  const defaultConfig: Partial<ToastConfig> = {
    duration: 4000,
    position: 'top-right',
    closable: true
  }

  /**
   * Создает уникальный ID для уведомления
   */
  const generateId = (): string => {
    return `toast-${nextId.value++}`
  }

  /**
   * Добавляет уведомление
   */
  const addToast = (config: Omit<ToastConfig, 'id'>): string => {
    const id = generateId()
    const toast: ToastConfig = {
      id,
      ...defaultConfig,
      ...config
    }

    toasts.value.push(toast)

    // Автоматическое удаление через указанное время
    if (toast.duration && toast.duration > 0) {
      setTimeout(() => {
        removeToast(id)
      }, toast.duration)
    }

    return id
  }

  /**
   * Удаляет уведомление по ID
   */
  const removeToast = (id: string): void => {
    const index = toasts.value.findIndex(toast => toast.id === id)
    if (index > -1) {
      toasts.value.splice(index, 1)
    }
  }

  /**
   * Очищает все уведомления
   */
  const clearToasts = (): void => {
    toasts.value = []
  }

  /**
   * Очищает уведомления определенного типа
   */
  const clearToastsByType = (type: ToastType): void => {
    toasts.value = toasts.value.filter(toast => toast.type !== type)
  }

  /**
   * Показывает уведомление об успехе
   */
  const success = (title: string, message?: string, options?: Partial<ToastConfig>): string => {
    return addToast({
      type: 'success',
      title,
      message: message || '',
      ...options
    })
  }

  /**
   * Показывает уведомление об ошибке
   */
  const error = (title: string, message?: string, options?: Partial<ToastConfig>): string => {
    return addToast({
      type: 'error',
      title,
      message: message || '',
      ...options
    })
  }

  /**
   * Показывает предупреждение
   */
  const warning = (title: string, message?: string, options?: Partial<ToastConfig>): string => {
    return addToast({
      type: 'warning',
      title,
      message: message || '',
      ...options
    })
  }

  /**
   * Показывает информационное уведомление
   */
  const info = (title: string, message?: string, options?: Partial<ToastConfig>): string => {
    return addToast({
      type: 'info',
      title,
      message: message || '',
      ...options
    })
  }

  /**
   * Показывает уведомление о загрузке
   */
  const loading = (title: string, message?: string, options?: Partial<ToastConfig>): string => {
    return addToast({
      type: 'info',
      title,
      message: message || 'Загрузка...',
      duration: 0, // Не исчезает автоматически
      ...options
    })
  }

  /**
   * Обновляет уведомление загрузки
   */
  const updateLoading = (id: string, title: string, message?: string): void => {
    const toast = toasts.value.find(t => t.id === id)
    if (toast) {
      toast.title = title
      toast.message = message || toast.message
    }
  }

  /**
   * Завершает уведомление загрузки
   */
  const finishLoading = (id: string, type: ToastType, title: string, message?: string): void => {
    const toast = toasts.value.find(t => t.id === id)
    if (toast) {
      toast.type = type
      toast.title = title
      toast.message = message || toast.message
      toast.duration = 4000 // Восстанавливаем автоматическое исчезновение
    }
  }

  /**
   * Показывает уведомление с прогрессом
   */
  const progress = (title: string, progress: number, message?: string): string => {
    return addToast({
      type: 'info',
      title,
      message: message || `Прогресс: ${Math.round(progress)}%`,
      duration: 0,
      closable: false
    })
  }

  /**
   * Обновляет прогресс уведомления
   */
  const updateProgress = (id: string, progress: number, message?: string): void => {
    const toast = toasts.value.find(t => t.id === id)
    if (toast) {
      toast.message = message || `Прогресс: ${Math.round(progress)}%`
    }
  }

  /**
   * Показывает уведомление с действиями
   */
  const action = (
    title: string, 
    message: string, 
    actions: Array<{ label: string; action: () => void; type?: 'primary' | 'secondary' }>,
    options?: Partial<ToastConfig>
  ): string => {
    return addToast({
      type: 'info',
      title,
      message,
      duration: 0, // Не исчезает автоматически
      ...options
    })
  }

  /**
   * Показывает уведомление с подтверждением
   */
  const confirm = (
    title: string,
    message: string,
    onConfirm: () => void,
    onCancel?: () => void,
    options?: Partial<ToastConfig>
  ): string => {
    return addToast({
      type: 'warning',
      title,
      message,
      duration: 0,
      ...options
    })
  }

  /**
   * Показывает уведомление с таймером
   */
  const countdown = (
    title: string,
    message: string,
    duration: number,
    onComplete?: () => void,
    options?: Partial<ToastConfig>
  ): string => {
    const id = addToast({
      type: 'info',
      title,
      message,
      duration: 0,
      ...options
    })

    let remaining = duration
    const interval = setInterval(() => {
      remaining -= 1000
      const toast = toasts.value.find(t => t.id === id)
      if (toast) {
        toast.message = `${message} (${Math.ceil(remaining / 1000)}с)`
      }
      
      if (remaining <= 0) {
        clearInterval(interval)
        removeToast(id)
        onComplete?.()
      }
    }, 1000)

    return id
  }

  /**
   * Показывает уведомление с иконкой
   */
  const withIcon = (
    type: ToastType,
    title: string,
    message: string,
    icon: string,
    options?: Partial<ToastConfig>
  ): string => {
    return addToast({
      type,
      title,
      message,
      ...options
    })
  }

  /**
   * Показывает уведомление с кастомным контентом
   */
  const custom = (config: Omit<ToastConfig, 'id'>): string => {
    return addToast(config)
  }

  /**
   * Получает уведомления по позиции
   */
  const getToastsByPosition = (position: ToastPosition): ToastConfig[] => {
    return toasts.value.filter(toast => toast.position === position)
  }

  /**
   * Получает уведомления по типу
   */
  const getToastsByType = (type: ToastType): ToastConfig[] => {
    return toasts.value.filter(toast => toast.type === type)
  }

  /**
   * Проверяет, есть ли активные уведомления
   */
  const hasActiveToasts = (): boolean => {
    return toasts.value.length > 0
  }

  /**
   * Получает количество активных уведомлений
   */
  const getActiveToastsCount = (): number => {
    return toasts.value.length
  }

  /**
   * Показывает уведомление с анимацией
   */
  const animated = (
    type: ToastType,
    title: string,
    message: string,
    animation: 'slide' | 'fade' | 'bounce' | 'shake' = 'slide',
    options?: Partial<ToastConfig>
  ): string => {
    return addToast({
      type,
      title,
      message,
      ...options
    })
  }

  /**
   * Показывает уведомление с градиентом
   */
  const gradient = (
    type: ToastType,
    title: string,
    message: string,
    gradient: string,
    options?: Partial<ToastConfig>
  ): string => {
    return addToast({
      type,
      title,
      message,
      ...options
    })
  }

  /**
   * Показывает уведомление с звуком
   */
  const withSound = (
    type: ToastType,
    title: string,
    message: string,
    sound?: string,
    options?: Partial<ToastConfig>
  ): string => {
    // Воспроизводим звук, если он указан
    if (sound && typeof window !== 'undefined') {
      const audio = new Audio(sound)
      audio.play().catch(console.error)
    }

    return addToast({
      type,
      title,
      message,
      ...options
    })
  }

  /**
   * Показывает уведомление с вибрацией
   */
  const withVibration = (
    type: ToastType,
    title: string,
    message: string,
    pattern?: number[],
    options?: Partial<ToastConfig>
  ): string => {
    // Вибрация, если поддерживается
    if (typeof window !== 'undefined' && 'vibrate' in navigator) {
      navigator.vibrate(pattern || [200, 100, 200])
    }

    return addToast({
      type,
      title,
      message,
      ...options
    })
  }

  return {
    // Состояние
    toasts: readonly(toasts),
    
    // Основные методы
    addToast,
    removeToast,
    clearToasts,
    clearToastsByType,
    
    // Методы для разных типов уведомлений
    success,
    error,
    warning,
    info,
    loading,
    updateLoading,
    finishLoading,
    progress,
    updateProgress,
    action,
    confirm,
    countdown,
    withIcon,
    custom,
    animated,
    gradient,
    withSound,
    withVibration,
    
    // Утилиты
    getToastsByPosition,
    getToastsByType,
    hasActiveToasts,
    getActiveToastsCount
  }
}
