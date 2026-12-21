-- Add the column as nullable so existing menus can be preserved.
ALTER TABLE `menus` ADD COLUMN `sku` VARCHAR(20) NULL;

-- Assign a distinct SKU to each existing menu.
UPDATE `menus` SET `sku` = CONCAT('MENU-', `id`) WHERE `sku` IS NULL;

ALTER TABLE `menus` MODIFY COLUMN `sku` VARCHAR(20) NOT NULL;
CREATE UNIQUE INDEX `menus_sku_key` ON `menus`(`sku`);
