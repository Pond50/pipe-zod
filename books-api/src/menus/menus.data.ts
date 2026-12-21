export const MENU_CATEGORIES = ['rice', 'noodle', 'drink', 'dessert'] as const;
export type MenuCategory = (typeof MENU_CATEGORIES)[number];

export type Menu = {
  id: number;
  sku: string;
  name: string;
  shop: string | null;
  category: string;
  price: number;
  spicyLevel: number;
};

export const menus: Menu[] = [
  { id: 1, sku: 'MENU-1', name: 'Khao Pad Kra Pao Gai', shop: 'Pa Lek Kitchen', category: 'rice', price: 55, spicyLevel: 4 },
  { id: 2, sku: 'MENU-2', name: 'Khao Man Gai', shop: 'Heng Chicken Rice', category: 'rice', price: 50, spicyLevel: 1 },
  { id: 3, sku: 'MENU-3', name: 'Pad Thai Goong', shop: 'Pa Lek Kitchen', category: 'noodle', price: 75, spicyLevel: 2 },
  { id: 4, sku: 'MENU-4', name: 'Boat Noodle Beef', shop: 'Lung Chai Noodle', category: 'noodle', price: 60, spicyLevel: 3 },
  { id: 5, sku: 'MENU-5', name: 'Tom Yum Noodle', shop: 'Lung Chai Noodle', category: 'noodle', price: 65, spicyLevel: 5 },
  { id: 6, sku: 'MENU-6', name: 'Thai Iced Tea', shop: 'Cha Yen Bar', category: 'drink', price: 35, spicyLevel: 0 },
  { id: 7, sku: 'MENU-7', name: 'Iced Americano', shop: 'Cha Yen Bar', category: 'drink', price: 45, spicyLevel: 0 },
  { id: 8, sku: 'MENU-8', name: 'Mango Sticky Rice', shop: 'Sweet Corner', category: 'dessert', price: 80, spicyLevel: 0 },
  { id: 9, sku: 'MENU-9', name: 'Bua Loy Sam See', shop: 'Sweet Corner', category: 'dessert', price: 40, spicyLevel: 0 },
  { id: 10, sku: 'MENU-10', name: 'Khao Moo Daeng', shop: 'Heng Chicken Rice', category: 'rice', price: 60, spicyLevel: 1 },
];
