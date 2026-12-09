export declare const MENU_CATEGORIES: readonly ["rice", "noodle", "drink", "dessert"];
export type MenuCategory = (typeof MENU_CATEGORIES)[number];
export type Menu = {
    id: number;
    name: string;
    shop: string;
    category: MenuCategory;
    price: number;
    spicyLevel: number;
};
export declare const menus: Menu[];
