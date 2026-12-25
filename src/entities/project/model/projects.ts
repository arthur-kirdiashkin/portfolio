import type { Project } from "./types";

export const PROJECTS: Project[] = [
  {
    id: "workout-tracker",
    title: "Workout & Rest Tracker",
    description:
      "Кроссплатформенное мобильное приложение с офлайн-базой SQLite, таймером отдыха и плавными анимациями.",
    fullDescription:
      "Полноценный трекер тренировок с офлайн-архитектурой, планированием расписания, учётом подходов и весов, локальными уведомлениями и резервным копированием базы данных вместе с медиафайлами.",
    role: "Mobile Developer (полный цикл)",
    year: "2026",
    highlights: [
      "Офлайн-хранилище на Expo SQLite с версионированием схемы и безопасным импортом бэкапов.",
      "60 FPS анимации на Reanimated, синхронизированные со скроллом и клавиатурой.",
      "Настраиваемый таймер отдыха и локальные push-уведомления.",
      "Автоматическая сборка iOS/Android артефактов через GitHub Actions.",
    ],
    platform: "mobile",
    stack: ["React Native", "Expo", "TypeScript", "Reanimated", "SQLite", "Zustand"],
    repoUrl: "https://github.com/username/workout-tracker",
  },
  {
    id: "warehouse-dashboard",
    title: "Logistics Web Dashboard",
    description:
      "Веб-приложение для управления складскими ячейками, фильтрацией и печатью отгрузочных документов.",
    fullDescription:
      "Внутренняя система для управления складскими системами хранения: сложная многопараметрическая фильтрация носителей, предпросмотр и генерация печатных форм для отгрузки.",
    role: "Frontend Developer",
    year: "2025",
    highlights: [
      "Строгая типизация GraphQL-запросов и кэширование состояния через Apollo Client.",
      "Композитная фильтрация ячеек по множественным привязкам в реальном времени.",
      "Модуль предпросмотра и печати многостраничных складских ведомостей.",
    ],
    platform: "web",
    stack: ["React", "TypeScript", "GraphQL", "Apollo"],
    demoUrl: "https://example.com",
  },
  {
    id: "ui-kit-mobile",
    title: "Adaptive Mobile UI Kit",
    description:
      "Набор переиспользуемых компонентов и хуков с поддержкой жестов и синхронизацией клавиатуры.",
    fullDescription:
      "Библиотека внутренних UI-примитивов для мобильных приложений: анимированные FAB-меню, модальные окна с блюром, кастомные контролы и хуки для отслеживания несохранённых изменений форм.",
    role: "Author & Maintainer",
    year: "2026",
    highlights: [
      "Адаптивное поведение элементов при появлении системной клавиатуры на iOS и Android.",
      "Плавные переходы без скачков верстки при динамическом изменении списков.",
      "Изолированная документация и минимальные репродукции для тестирования багов.",
    ],
    platform: "mobile",
    stack: ["React Native", "Zustand", "TypeScript", "Reanimated"],
    repoUrl: "https://github.com/username/ui-kit",
  },
];
