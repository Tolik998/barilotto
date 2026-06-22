import { DrinkCategory } from "./types";

export const drinks: DrinkCategory[] = [
  {
    id: "lemonades",
    title: { ru: "Лимонады", kz: "Лимонадтар" },
    items: [
      {
        id: "classic-lemonade",
        name: { ru: "Классический лимонад", kz: "Классикалық лимонад" },
        description: { ru: "Свежий лимон, мята и тростниковый сахар", kz: "Балауса лимон, жалбыз және құрак қанты" },
        price: 1600,
      },
      {
        id: "berry-lemonade",
        name: { ru: "Ягодный лимонад", kz: "Жидекті лимонад" },
        description: { ru: "Сезонные ягоды с освежающей лимонной основой", kz: "Маусымдық жидектер мен сергітетін лимон негізі" },
        price: 1700,
      },
    ],
  },
  {
    id: "coffee",
    title: { ru: "Кофе", kz: "Кофе" },
    items: [
      {
        id: "espresso",
        name: { ru: "Эспрессо", kz: "Эспрессо" },
        description: { ru: "Насыщенный классический эспрессо", kz: "Қанық дәмді классикалық эспрессо" },
        price: 900,
      },
      {
        id: "cappuccino",
        name: { ru: "Капучино", kz: "Капучино" },
        description: { ru: "Эспрессо с воздушной молочной пенкой", kz: "Жеңіл сүт көбігі бар эспрессо" },
        price: 1300,
      },
      {
        id: "latte",
        name: { ru: "Латте", kz: "Латте" },
        description: { ru: "Мягкий кофе с большим количеством молока", kz: "Мол сүт қосылған жұмсақ кофе" },
        price: 1400,
      },
    ],
  },
  {
    id: "tea",
    title: { ru: "Чай", kz: "Шай" },
    items: [
      {
        id: "black-tea",
        name: { ru: "Чёрный чай", kz: "Қара шай" },
        description: { ru: "Классический чёрный чай высшего сорта", kz: "Жоғары сапалы классикалық қара шай" },
        price: 800,
      },
      {
        id: "green-tea",
        name: { ru: "Зелёный чай", kz: "Жасыл шай" },
        description: { ru: "Лёгкий зелёный чай с травяными нотками", kz: "Шөп дәмі бар жеңіл жасыл шай" },
        price: 800,
      },
    ],
  },
  {
    id: "signature-tea",
    title: { ru: "Фирменный чай", kz: "Фирмалық шай" },
    items: [
      {
        id: "barilotto-tea",
        name: { ru: "Чай Barilotto", kz: "Barilotto шайы" },
        description: { ru: "Авторский чайный сбор с фруктами и специями", kz: "Жеміс пен дәмдеуіштер қосылған авторлық шай жинағы" },
        price: 1900,
      },
    ],
  },
  {
    id: "soft-drinks",
    title: { ru: "Безалкогольные напитки", kz: "Алкогольсіз сусындар" },
    items: [
      {
        id: "cola",
        name: { ru: "Coca-Cola", kz: "Coca-Cola" },
        description: { ru: "Классический освежающий напиток", kz: "Классикалық сергітетін сусын" },
        price: 900,
      },
      {
        id: "sparkling-water",
        name: { ru: "Минеральная вода", kz: "Минералды су" },
        description: { ru: "Газированная или негазированная вода", kz: "Газдалған немесе газдалмаған су" },
        price: 700,
      },
    ],
  },
  {
    id: "cocktails",
    title: { ru: "Коктейли", kz: "Коктейльдер" },
    items: [
      {
        id: "barilotto-old-fashioned",
        name: { ru: "Barilotto Old Fashioned", kz: "Barilotto Old Fashioned" },
        description: { ru: "Бурбон, тростниковый сахар и апельсиновые биттеры", kz: "Бурбон, құрак қанты және апельсин биттерлері" },
        price: 3400,
      },
      {
        id: "smoked-negroni",
        name: { ru: "Дымный Negroni", kz: "Түтінді Negroni" },
        description: { ru: "Классика с лёгкой дымной нотой", kz: "Жеңіл түтін дәмі бар классика" },
        price: 3600,
      },
    ],
  },
  {
    id: "beer",
    title: { ru: "Пиво", kz: "Сыра" },
    items: [
      {
        id: "draft-beer",
        name: { ru: "Разливное пиво", kz: "Құйма сыра" },
        description: { ru: "Светлое пиво местной пивоварни", kz: "Жергілікті сыра зауытының жарық сырасы" },
        price: 1500,
      },
      {
        id: "craft-beer",
        name: { ru: "Крафтовое пиво", kz: "Крафт сыра" },
        description: { ru: "Выбор крафтовых сортов от ремесленных пивоварен", kz: "Қолөнер сыра зауыттарынан таңдалған крафт түрлері" },
        price: 2200,
      },
    ],
  },
  {
    id: "wine",
    title: { ru: "Вино", kz: "Шарап" },
    items: [
      {
        id: "red-wine",
        name: { ru: "Красное вино", kz: "Қызыл шарап" },
        description: { ru: "Подборка красных вин для сочетания с мясными блюдами", kz: "Ет тағамдарына сай қызыл шараптар жинағы" },
        price: 2800,
      },
      {
        id: "white-wine",
        name: { ru: "Белое вино", kz: "Ақ шарап" },
        description: { ru: "Лёгкие белые вина для аперитива", kz: "Аперитивке арналған жеңіл ақ шараптар" },
        price: 2600,
      },
    ],
  },
  {
    id: "whiskey",
    title: { ru: "Виски", kz: "Виски" },
    items: [
      {
        id: "single-malt",
        name: { ru: "Single Malt", kz: "Single Malt" },
        description: { ru: "Шотландский односолодовый виски выдержанной зрелости", kz: "Жетілген шотланд бір сұлы виски" },
        price: 4500,
      },
      {
        id: "bourbon",
        name: { ru: "Бурбон", kz: "Бурбон" },
        description: { ru: "Американский бурбон с нотками карамели и дуба", kz: "Карамель мен емен дәмі бар американдық бурбон" },
        price: 3800,
      },
    ],
  },
  {
    id: "vodka",
    title: { ru: "Водка", kz: "Арақ" },
    items: [
      {
        id: "premium-vodka",
        name: { ru: "Премиальная водка", kz: "Премиум арақ" },
        description: { ru: "Чистая водка высшей очистки", kz: "Жоғары тазалықтағы таза арақ" },
        price: 2200,
      },
    ],
  },
];
