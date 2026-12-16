import type { Lang } from "@/i18n";

export const galleryCategories = ["rooms", "playrooms", "activities", "holidays", "daily"] as const;
export type GalleryCategory = (typeof galleryCategories)[number];

export type GalleryItem = {
  category: GalleryCategory;
  type?: "image" | "video";
  /** Путь от public/ */
  src: string;
  /** Обложка видео */
  poster?: string;
  alt: Record<Lang, string>;
  /** Точка кадра, которую нельзя обрезать (CSS object-position) */
  focus?: string;
  /** true — фото из открытого банка, а не съёмка детского сада. У своих фото не указывайте. */
  stock?: boolean;
};

/**
 * Галерея. Чтобы добавить своё фото или видео, положите файл в public/images/… или
 * public/videos/ и добавьте строку сюда. Кнопки категорий появляются сами,
 * когда в категории есть хотя бы один файл. Пример видео:
 * { category: "holidays", type: "video", src: "/videos/nauryz.mp4", poster: "/images/gallery/nauryz.webp",
 *   alt: { kk: "Наурыз мерекесі", ru: "Праздник Наурыз" } },
 */
export const gallery: GalleryItem[] = [
  {
    category: "daily",
    src: "/images/gallery/friends.webp",
    alt: { kk: "Құшақтасып тұрған екі қыз", ru: "Две девочки обнимаются" },
    focus: "45% 30%",
    stock: true,
  },
  {
    category: "activities",
    src: "/images/activities/drawing-girl.webp",
    alt: { kk: "Қыз бала үстел басында сурет салып отыр", ru: "Девочка рисует за столом" },
    focus: "20% 40%",
    stock: true,
  },
  {
    category: "playrooms",
    src: "/images/gallery/wooden-toys.webp",
    alt: { kk: "Ағаштан жасалған ойыншық жануарлар", ru: "Деревянные игрушечные животные" },
    stock: true,
  },
  {
    category: "daily",
    src: "/images/gallery/running.webp",
    alt: { kk: "Балалар саябақта жүгіріп жүр", ru: "Дети бегут по парку" },
    focus: "45% 40%",
    stock: true,
  },
  {
    category: "activities",
    src: "/images/activities/table-game.webp",
    alt: { kk: "Балалар үстел үстінде ойнап отыр", ru: "Дети играют за столом" },
    stock: true,
  },
  {
    category: "playrooms",
    src: "/images/gallery/colour-blocks.webp",
    alt: { kk: "Түрлі түсті ағаш текшелер", ru: "Разноцветные деревянные кубики" },
    stock: true,
  },
  {
    category: "daily",
    src: "/images/gallery/laughing-boy.webp",
    alt: { kk: "Орындықта күліп отырған бала", ru: "Мальчик смеётся на скамейке" },
    focus: "30% 30%",
    stock: true,
  },
  {
    category: "activities",
    src: "/images/activities/drawing-hands.webp",
    alt: { kk: "Бала түрлі түсті қарындашпен сурет бояп отыр", ru: "Ребёнок раскрашивает рисунок карандашами" },
    stock: true,
  },
  {
    category: "daily",
    src: "/images/gallery/tricycle.webp",
    alt: { kk: "Үш доңғалақты велосипед мінген бала", ru: "Малыш на трёхколёсном велосипеде" },
    focus: "50% 25%",
    stock: true,
  },
  {
    category: "activities",
    src: "/images/activities/chess.webp",
    alt: { kk: "Тақтадағы шахмат фигуралары", ru: "Шахматные фигуры на доске" },
    stock: true,
  },
  {
    category: "daily",
    src: "/images/gallery/playground.webp",
    alt: { kk: "Ойын алаңындағы бала", ru: "Ребёнок на игровой площадке" },
    focus: "50% 40%",
    stock: true,
  },
  {
    category: "playrooms",
    src: "/images/gallery/block-tower.webp",
    alt: { kk: "Текшелерден құралған мұнара", ru: "Башня из кубиков" },
    stock: true,
  },
  {
    category: "activities",
    src: "/images/activities/alphabet.webp",
    alt: { kk: "Суретті ағылшын әліпбиі", ru: "Английский алфавит с картинками" },
    focus: "70% 50%",
    stock: true,
  },
];
