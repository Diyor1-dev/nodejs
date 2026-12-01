const Product = require('./product');
const cart = require('./cart');

const olma =new Product("Olma", 2000);
const non = new Product("NON", 3000);
const sut = new Product("Sut", 5000);

cart.add(olma);
cart.add(non);
cart.add(sut);

cart.list();
console.log(`Jami: ${cart.total()} som`);