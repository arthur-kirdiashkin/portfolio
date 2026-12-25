import type { Project } from "./types";

import akmalGalleryImg from "#shared/ui/assets/images/akmal.jpeg";
import akmalCover from "#shared/ui/assets/images/akmal-cover.png";

export const PROJECTS: Project[] = [
  {
    id: "concert-tour",
    title: "Афиша концертного тура",
    description:
      "Промо-сайт концертного тура с актуальным расписанием городов, статусами продаж и быстрым переходом к покупке билетов.",
    fullDescription:
      "Сайт для информационной поддержки концертного тура и конверсии трафика из соцсетей в покупку билетов. Главный упор сделан на мгновенную загрузку, понятный список ближайших дат на мобильных устройствах и простое обновление афиши.",
    role: "Web-разработка под ключ",
    year: "2026",
    highlights: [
      "Mobile-first вёрстка под трафик из соцсетей и мессенджеров.",
      "Актуальное расписание концертов с автоматическим скрытием прошедших дат и статусами билетов.",
      "Быстрая загрузка первого экрана и оптимизация графики под пиковые всплески посещаемости.",
    ],
    platform: "web",
    stack: ["TypeScript", "React", "Vite", "CSS"],
    demoUrl: "https://akmalmusic.com/",
    cover: akmalCover,
    gallery: [
      {
        image: akmalGalleryImg,
        alt: "Главный экран сайта концертного тура",
        caption: "Первый экран и мобильная версия",
      },
    ],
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
