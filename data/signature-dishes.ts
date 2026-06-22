import { SignatureDish } from "./types";

export const signatureDishes: SignatureDish[] = [
  {
    id: "ribeye-steak",
    title: { ru: "Стейк Рибай", kz: "Рибай стейк" },
    description: {
      ru: "Мраморная говядина выдержанной зрелости, обжаренная на живом огне до карамельной корочки снаружи и тающей розовой сердцевины внутри. Подаётся на раскалённой чугунной доске с травяным маслом.",
      kz: "Тірі отта алтын қабыққа дейін қуырылған, ішінде балқыйтын қызғылт түсі сақталған, жетілген мрамор сиыр еті. Қызған шойын тақтада, шөп майымен беріледі.",
    },
    price: 8900,
    image: "premium ribeye steak on fire grill with charred crust, dark moody steakhouse lighting, photorealistic",
  },
  {
    id: "beef-medallions",
    title: { ru: "Медальоны из говядины", kz: "Сиыр етінен медальондар" },
    description: {
      ru: "Три деликатных медальона из вырезки в соусе из красного вина и розмарина, с томлёными овощами — блюдо для тех, кто ценит сдержанную элегантность вкуса.",
      kz: "Қызыл шарап пен розмарин соусындағы үш нәзік сиыр еті медальоны, баяу пісірілген көкөністермен — талғампаздарға арналған тағам.",
    },
    price: 6800,
    image: "beef medallions with red wine sauce, fine dining plating, dark restaurant ambiance, photorealistic",
  },
  {
    id: "tom-yum",
    title: { ru: "Том Ям", kz: "Том Ям" },
    description: {
      ru: "Острый и ароматный суп с тигровыми креветками, кокосовым молоком и лаймовым листом — настоящий взрыв тайских специй в каждой ложке.",
      kz: "Жолбарыс асшаяны, кокос сүті және лайм жапырағы қосылған өткір де хош иісті сорпа — әр қасықта тай дәмдеуіштерінің нағыз жарылысы.",
    },
    price: 3200,
    image: "tom yum soup with tiger shrimp, steaming bowl, vibrant red broth, close-up photorealistic",
  },
  {
    id: "meat-assortment",
    title: { ru: "Мясное ассорти Barilotto", kz: "Barilotto ет ассортименті" },
    description: {
      ru: "Грандиозная подача для компании: говядина, баранина и телятина, приготовленные на открытом огне, дополненные соусами собственного приготовления.",
      kz: "Компанияға арналған көрнекті тағам: ашық отта пісірілген сиыр, қой және бұзау еті, өз дайындаудағы соустармен толықтырылған.",
    },
    price: 12500,
    image: "large meat platter assortment grilled beef lamb veal, steakhouse presentation, dramatic lighting, photorealistic",
  },
  {
    id: "lamb-entrecote",
    title: { ru: "Антрекот из баранины", kz: "Қой етінен антрекот" },
    description: {
      ru: "Антрекот на кости с насыщенным бараньим вкусом, обжаренный на углях до хрустящей корочки — для тех, кто выбирает яркий характер мяса.",
      kz: "Көмірде қытырлақ қабыққа дейін қуырылған, қанық қой еті дәмі бар сүйекті антрекот — еттің айқын мінезін таңдайтындарға арналған.",
    },
    price: 6200,
    image: "lamb entrecote on bone grilled charcoal, dark steakhouse plating, photorealistic close-up",
  },
  {
    id: "apple-strudel",
    title: { ru: "Яблочный штрудель", kz: "Алма штруделі" },
    description: {
      ru: "Тёплая выпечка с карамелизированными яблоками и корицей, шарик ванильного мороженого добавляет контраст температур — изящное завершение вечера.",
      kz: "Карамельденген алма мен дәмбұлдан жасалған жылы нан өнімі, ваниль балмұздағы температура қарама-қайшылығын қосады — кештің талғампаз аяқталуы.",
    },
    price: 2400,
    image: "warm apple strudel with vanilla ice cream scoop, elegant dessert plating, dark moody photography, photorealistic",
  },
];
