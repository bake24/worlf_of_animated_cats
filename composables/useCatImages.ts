import type { CatImage, CatApiResponse, LoadingState, ApiResponse } from '~/types'

export const useCatImages = () => {
  const catImages = ref<CatImage[]>([])
  const loadingState = ref<LoadingState>({
    isLoading: false,
    progress: 0,
    message: ''
  })
  const error = ref<string | null>(null)
  const retryCount = ref(0)
  const maxRetries = 3

  // Конфигурация API
  const API_BASE_URL = 'https://cataas.com'
  const API_ENDPOINT = '/cat'
  const DEFAULT_IMAGE_COUNT = 3
  const IMAGE_SIZE = 400

  // Состояние кэша
  const cache = ref<Map<string, CatImage[]>>(new Map())
  const cacheExpiry = ref<Map<string, number>>(new Map())
  const CACHE_DURATION = 5 * 60 * 1000 // 5 минут

  /**
   * Проверяет, действителен ли кэш
   */
  const isCacheValid = (key: string): boolean => {
    const expiry = cacheExpiry.value.get(key)
    return expiry ? Date.now() < expiry : false
  }

  /**
   * Сохраняет данные в кэш
   */
  const setCache = (key: string, data: CatImage[]): void => {
    cache.value.set(key, data)
    cacheExpiry.value.set(key, Date.now() + CACHE_DURATION)
  }

  /**
   * Получает данные из кэша
   */
  const getCache = (key: string): CatImage[] | null => {
    if (isCacheValid(key)) {
      return cache.value.get(key) || null
    }
    return null
  }

  /**
   * Очищает кэш
   */
  const clearCache = (): void => {
    cache.value.clear()
    cacheExpiry.value.clear()
  }

  /**
   * Создает ключ кэша на основе параметров
   */
  const createCacheKey = (count: number, tags?: string[]): string => {
    const tagsStr = tags ? tags.sort().join(',') : 'default'
    return `cats_${count}_${tagsStr}`
  }

  /**
   * Обрабатывает ошибку с повторными попытками
   */
  const handleError = async (err: any, retryFn: () => Promise<void>): Promise<void> => {
    console.error('Error fetching cat images:', err)
    
    if (retryCount.value < maxRetries) {
      retryCount.value++
      loadingState.value.message = `Повторная попытка ${retryCount.value}/${maxRetries}...`
      
      // Экспоненциальная задержка
      const delay = Math.pow(2, retryCount.value) * 1000
      await new Promise(resolve => setTimeout(resolve, delay))
      
      try {
        await retryFn()
      } catch (retryErr) {
        await handleError(retryErr, retryFn)
      }
    } else {
      error.value = 'Не удалось загрузить изображения котиков после нескольких попыток'
      loadingState.value.isLoading = false
      loadingState.value.message = ''
    }
  }

  /**
   * Загружает одно изображение котика
   */
  const fetchSingleCat = async (index: number, total: number): Promise<CatImage> => {
    try {
      const response = await $fetch<CatApiResponse>(`${API_BASE_URL}${API_ENDPOINT}`, {
        query: {
          json: true,
          width: IMAGE_SIZE,
          height: IMAGE_SIZE
        },
        timeout: 10000 // 10 секунд таймаут
      })

      // Обновляем прогресс
      const progress = Math.round(((index + 1) / total) * 100)
      loadingState.value.progress = progress

      return {
        id: response._id || `cat-${Date.now()}-${index}`,
        url: `${API_BASE_URL}${response.url}`,
        width: IMAGE_SIZE,
        height: IMAGE_SIZE,
        tags: response.tags || [],
        createdAt: response.createdAt
      }
    } catch (err) {
      throw new Error(`Ошибка загрузки изображения ${index + 1}: ${err}`)
    }
  }

  /**
   * Загружает изображения котиков
   */
  const fetchCatImages = async (count: number = DEFAULT_IMAGE_COUNT, tags?: string[]): Promise<void> => {
    const cacheKey = createCacheKey(count, tags)
    
    // Проверяем кэш
    const cachedData = getCache(cacheKey)
    if (cachedData) {
      catImages.value = cachedData
      return
    }

    // Сбрасываем состояние
    error.value = null
    retryCount.value = 0
    loadingState.value = {
      isLoading: true,
      progress: 0,
      message: 'Загружаем милых котиков...'
    }

    try {
      // Создаем массив промисов для параллельной загрузки
      const promises = Array.from({ length: count }, (_, index) => 
        fetchSingleCat(index, count)
      )

      // Загружаем все изображения параллельно
      const results = await Promise.all(promises)
      
      // Фильтруем успешно загруженные изображения
      const validImages = results.filter(img => img && img.url)
      
      if (validImages.length === 0) {
        throw new Error('Не удалось загрузить ни одного изображения')
      }

      catImages.value = validImages
      
      // Сохраняем в кэш
      setCache(cacheKey, validImages)
      
      loadingState.value = {
        isLoading: false,
        progress: 100,
        message: `Загружено ${validImages.length} изображений`
      }

      // Очищаем сообщение через 2 секунды
      setTimeout(() => {
        loadingState.value.message = ''
      }, 2000)

    } catch (err) {
      await handleError(err, () => fetchCatImages(count, tags))
    }
  }

  /**
   * Загружает изображения с тегами
   */
  const fetchCatImagesByTags = async (tags: string[], count: number = DEFAULT_IMAGE_COUNT): Promise<void> => {
    const cacheKey = createCacheKey(count, tags)
    
    // Проверяем кэш
    const cachedData = getCache(cacheKey)
    if (cachedData) {
      catImages.value = cachedData
      return
    }

    error.value = null
    retryCount.value = 0
    loadingState.value = {
      isLoading: true,
      progress: 0,
      message: `Ищем котиков с тегами: ${tags.join(', ')}...`
    }

    try {
      const promises = Array.from({ length: count }, async (_, index) => {
        const tag = tags[index % tags.length]
        const response = await $fetch<CatApiResponse>(`${API_BASE_URL}${API_ENDPOINT}/${tag}`, {
          query: {
            json: true,
            width: IMAGE_SIZE,
            height: IMAGE_SIZE
          },
          timeout: 10000
        })

        const progress = Math.round(((index + 1) / count) * 100)
        loadingState.value.progress = progress

        return {
          id: response._id || `cat-${tag}-${Date.now()}-${index}`,
          url: `${API_BASE_URL}${response.url}`,
          width: IMAGE_SIZE,
          height: IMAGE_SIZE,
          tags: response.tags || [tag],
          createdAt: response.createdAt
        }
      })

      const results = await Promise.all(promises)
      const validImages = results.filter(img => img && img.url)
      
      if (validImages.length === 0) {
        throw new Error('Не удалось найти котиков с указанными тегами')
      }

      catImages.value = validImages
      setCache(cacheKey, validImages)
      
      loadingState.value = {
        isLoading: false,
        progress: 100,
        message: `Найдено ${validImages.length} котиков`
      }

      setTimeout(() => {
        loadingState.value.message = ''
      }, 2000)

    } catch (err) {
      await handleError(err, () => fetchCatImagesByTags(tags, count))
    }
  }

  /**
   * Обновляет изображения
   */
  const refreshImages = async (): Promise<void> => {
    clearCache()
    await fetchCatImages()
  }

  /**
   * Добавляет новое изображение
   */
  const addImage = async (): Promise<void> => {
    try {
      const newImage = await fetchSingleCat(0, 1)
      catImages.value = [...catImages.value, newImage]
    } catch (err) {
      console.error('Error adding new image:', err)
    }
  }

  /**
   * Удаляет изображение по ID
   */
  const removeImage = (id: string): void => {
    catImages.value = catImages.value.filter(img => img.id !== id)
  }

  /**
   * Очищает все изображения
   */
  const clearImages = (): void => {
    catImages.value = []
    clearCache()
  }

  /**
   * Получает случайное изображение
   */
  const getRandomImage = (): CatImage | null => {
    if (catImages.value.length === 0) return null
    const randomIndex = Math.floor(Math.random() * catImages.value.length)
    return catImages.value[randomIndex]
  }

  /**
   * Фильтрует изображения по тегам
   */
  const filterByTags = (tags: string[]): CatImage[] => {
    return catImages.value.filter(img => 
      img.tags && img.tags.some(tag => tags.includes(tag))
    )
  }

  // Автоматическая загрузка при монтировании
  onMounted(() => {
    fetchCatImages()
  })

  return {
    // Состояние
    catImages: readonly(catImages),
    loadingState: readonly(loadingState),
    error: readonly(error),
    retryCount: readonly(retryCount),
    
    // Методы
    fetchCatImages,
    fetchCatImagesByTags,
    refreshImages,
    addImage,
    removeImage,
    clearImages,
    getRandomImage,
    filterByTags,
    clearCache,
    
    // Утилиты
    isCacheValid: (key: string) => isCacheValid(key),
    getCacheSize: () => cache.value.size,
    getCacheKeys: () => Array.from(cache.value.keys())
  }
}
