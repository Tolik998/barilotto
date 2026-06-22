import { saladsAndSoups } from "./menu-salads-soups";
import { mainDishes } from "./menu-main-dishes";
import { grillAndBbq, companyPlatters } from "./menu-grill-bbq";
import { pizza, desserts } from "./menu-pizza-desserts";
import { MenuCategory } from "./types";

export const menu: MenuCategory[] = [
  ...saladsAndSoups,
  mainDishes,
  grillAndBbq,
  companyPlatters,
  pizza,
  desserts,
];
