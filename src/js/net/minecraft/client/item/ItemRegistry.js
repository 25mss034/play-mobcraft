import Item from "./Item.js";

export class ItemRegistry {

    // Item ids start above the block ids so both can share the inventory format
    static ITEM_ID_OFFSET = 1000;

    static create() {
        ItemRegistry.WOODEN_SWORD = new Item(1000, "Wooden Sword", 0);
        ItemRegistry.STONE_SWORD = new Item(1001, "Stone Sword", 1);
        ItemRegistry.IRON_SWORD = new Item(1002, "Iron Sword", 2);
        ItemRegistry.DIAMOND_SWORD = new Item(1003, "Diamond Sword", 3);
        ItemRegistry.IRON_PICKAXE = new Item(1004, "Iron Pickaxe", 4);
        ItemRegistry.IRON_AXE = new Item(1005, "Iron Axe", 5);
        ItemRegistry.IRON_SHOVEL = new Item(1006, "Iron Shovel", 6);
    }
}
