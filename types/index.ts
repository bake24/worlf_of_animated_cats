// Основные типы для приложения
export interface CatImage {
  id: string;
  url: string;
  width: number;
  height: number;
  tags?: string[];
  createdAt?: string;
}

export interface CatApiResponse {
  _id: string;
  tags: string[];
  createdAt: string;
  updatedAt: string;
  validated: boolean;
  owner: string;
  file: string;
  mimetype: string;
  size: number;
  url: string;
}

// Состояние стикера
export interface StickerState {
  isExpanded: boolean;
  isHovered: boolean;
  isVisible: boolean;
  position: {
    x: number;
    y: number;
  };
}

// Анимации
export interface AnimationConfig {
  duration: number;
  easing: string;
  delay?: number;
  direction?: 'normal' | 'reverse' | 'alternate' | 'alternate-reverse';
  fillMode?: 'none' | 'forwards' | 'backwards' | 'both';
  iterationCount?: number | 'infinite';
}

// Настройки уведомлений
export interface ToastConfig {
  id: string;
  type: 'success' | 'warning' | 'error' | 'info';
  title: string;
  message: string;
  duration?: number;
  position?: 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left';
  closable?: boolean;
}

// Состояние загрузки
export interface LoadingState {
  isLoading: boolean;
  progress?: number;
  message?: string;
}

// Настройки темы
export interface ThemeConfig {
  mode: 'light' | 'dark' | 'auto';
  primaryColor: string;
  accentColor: string;
  fontSize: 'sm' | 'md' | 'lg';
  animations: boolean;
}

// Настройки стикера
export interface StickerConfig {
  size: 'sm' | 'md' | 'lg';
  position: 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left' | 'center-right' | 'center-left';
  animation: 'fade' | 'slide' | 'zoom' | 'bounce';
  autoHide: boolean;
  autoHideDelay: number;
  showOnHover: boolean;
  hoverDelay: number;
}

// События
export interface StickerEvents {
  onShow: () => void;
  onHide: () => void;
  onToggle: (isVisible: boolean) => void;
  onImageLoad: (image: CatImage) => void;
  onImageError: (error: Error) => void;
}

// API ответы
export interface ApiResponse<T = any> {
  data: T;
  success: boolean;
  message?: string;
  error?: string;
}

// Настройки анимации
export interface AnimationSettings {
  name: string;
  duration: number;
  easing: string;
  delay: number;
  direction: 'normal' | 'reverse' | 'alternate' | 'alternate-reverse';
  fillMode: 'none' | 'forwards' | 'backwards' | 'both';
  iterationCount: number | 'infinite';
}

// Состояние компонента
export interface ComponentState {
  isVisible: boolean;
  isAnimating: boolean;
  isLoaded: boolean;
  hasError: boolean;
  error?: string;
}

// Пропсы для компонентов
export interface BaseComponentProps {
  class?: string;
  style?: string | Record<string, any>;
  id?: string;
  'data-testid'?: string;
}

// Пропсы для анимированных компонентов
export interface AnimatedComponentProps extends BaseComponentProps {
  animation?: string;
  animationDelay?: number;
  animationDuration?: number;
  animationEasing?: string;
  onAnimationStart?: () => void;
  onAnimationEnd?: () => void;
}

// Пропсы для стикера
export interface StickerProps extends AnimatedComponentProps {
  config?: Partial<StickerConfig>;
  events?: Partial<StickerEvents>;
  theme?: Partial<ThemeConfig>;
}

// Утилиты для типов
export type Optional<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>;
export type Required<T, K extends keyof T> = T & { [P in K]-?: T[P] };
export type DeepPartial<T> = {
  [P in keyof T]?: T[P] extends object ? DeepPartial<T[P]> : T[P];
};

// Типы для событий
export type EventHandler<T = Event> = (event: T) => void;
export type AsyncEventHandler<T = Event> = (event: T) => Promise<void>;

// Типы для анимаций
export type AnimationName = 
  | 'fadeInUp' 
  | 'fadeInDown' 
  | 'fadeInLeft' 
  | 'fadeInRight'
  | 'slideInUp'
  | 'slideInDown'
  | 'slideInLeft'
  | 'slideInRight'
  | 'zoomIn'
  | 'zoomOut'
  | 'pulse'
  | 'bounce'
  | 'shake'
  | 'wobble'
  | 'spin'
  | 'ping'
  | 'float'
  | 'glow'
  | 'gradient'
  | 'morphing';

export type EasingFunction = 
  | 'ease'
  | 'ease-in'
  | 'ease-out'
  | 'ease-in-out'
  | 'linear'
  | 'cubic-bezier(0.4, 0, 0.2, 1)'
  | 'cubic-bezier(0.68, -0.55, 0.265, 1.55)';

// Типы для API
export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
export type ResponseType = 'json' | 'text' | 'blob' | 'arrayBuffer';

// Типы для уведомлений
export type ToastType = 'success' | 'warning' | 'error' | 'info';
export type ToastPosition = 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left';

// Типы для темы
export type ThemeMode = 'light' | 'dark' | 'auto';
export type FontSize = 'sm' | 'md' | 'lg';

// Типы для стикера
export type StickerSize = 'sm' | 'md' | 'lg';
export type StickerPosition = 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left' | 'center-right' | 'center-left';
export type StickerAnimation = 'fade' | 'slide' | 'zoom' | 'bounce';

// Константы
export const ANIMATION_DURATIONS = {
  fast: 150,
  normal: 300,
  slow: 500,
  slower: 1000,
} as const;

export const EASING_FUNCTIONS = {
  ease: 'ease',
  easeIn: 'ease-in',
  easeOut: 'ease-out',
  easeInOut: 'ease-in-out',
  linear: 'linear',
  bounce: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
  smooth: 'cubic-bezier(0.4, 0, 0.2, 1)',
} as const;

export const TOAST_DURATIONS = {
  short: 2000,
  medium: 4000,
  long: 6000,
  infinite: 0,
} as const;
