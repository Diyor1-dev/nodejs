class Product {


    constructor(name, price) {
        this.name = name;
        this.price = price;
    }
    info() {
        console.log(`${this.name} - ${this.price} som`);
    }
}

module.exports = Product;