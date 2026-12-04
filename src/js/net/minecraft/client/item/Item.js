export default class Item {

    static items = new Map();

    constructor(id, name, textureSlot) {
        this.id = id;
        this.name = name;
        this.textureSlot = textureSlot;

        // Register item
        Item.items.set(id, this);
    }

    getId() {
        return this.id;
    }

    getName() {
        return this.name;
    }

    getTextureSlot() {
        return this.textureSlot;
    }

    static getById(typeId) {
        let item = Item.items.get(typeId);
        return typeof item === "undefined" ? null : item;
    }
}
