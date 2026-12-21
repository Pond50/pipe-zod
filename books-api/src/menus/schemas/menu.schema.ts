import { z } from 'zod';

export const MenuCategorySchema = z.string().trim().min(1).max(30);

const MenuFieldsSchema = z.object({
  name: z.string().trim().min(1).max(120),
  sku: z.string().trim().min(1).max(20),
  shop: z.string().trim().min(1).max(60).nullable().optional(),
  category: MenuCategorySchema,
  price: z.number().min(0).max(99_999_999.99).multipleOf(0.01),
  spicyLevel: z.number().int().min(0).max(5),
});

function hasValidSpiceLevel(category: string, spicyLevel: number) {
  return !['drink', 'dessert'].includes(category) || spicyLevel === 0;
}

const spiceLevelMessage = 'เครื่องดื่มและของหวานต้องมี spicyLevel เท่ากับ 0';

export const CreateMenuSchema = MenuFieldsSchema.refine(
  (menu) => hasValidSpiceLevel(menu.category, menu.spicyLevel),
  { message: spiceLevelMessage, path: ['spicyLevel'] },
);

export const UpdateMenuSchema = MenuFieldsSchema.partial()
  .strict()
  .refine((menu) => Object.keys(menu).length > 0, {
    message: 'ต้องระบุข้อมูลที่ต้องการแก้ไขอย่างน้อย 1 เขตข้อมูล',
  })
  .superRefine((menu, context) => {
    if (
      menu.category !== undefined &&
      menu.spicyLevel !== undefined &&
      !hasValidSpiceLevel(menu.category, menu.spicyLevel)
    ) {
      context.addIssue({
        code: 'custom',
        path: ['spicyLevel'],
        message: spiceLevelMessage,
      });
    }
  });

export const QueryMenusSchema = z.object({
  category: MenuCategorySchema.optional(),
  maxPrice: z.coerce.number().min(0).max(99_999_999.99).optional(),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(50).default(10),
});

export const SearchMenusSchema = z.object({
  q: z.string().trim().min(1, 'ต้องระบุคำค้น q ใน Query String'),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(50).default(10),
});

export type CreateMenuDto = z.infer<typeof CreateMenuSchema>;
export type UpdateMenuDto = z.infer<typeof UpdateMenuSchema>;
export type QueryMenusDto = z.infer<typeof QueryMenusSchema>;
export type SearchMenusDto = z.infer<typeof SearchMenusSchema>;
