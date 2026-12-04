ALTER TABLE `products` ADD `figma_link` text DEFAULT '' NOT NULL;
ALTER TABLE `products` ADD `website_link` text DEFAULT '' NOT NULL;
UPDATE `products` SET `figma_link` = `link` WHERE `link` LIKE '%figma.com/%';
UPDATE `products` SET `website_link` = `link` WHERE `link` NOT LIKE '%figma.com/%';
