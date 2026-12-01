let items = [];

function add(product) {
    items.push(product);
}

function total() {
    let sum = 0;
    for (const item of items) {
        sum+= item.price;
    }
    return sum;
}

function list() {
    for(const item of items) {
        item.info();
    }
}
module.exports = {add, total, list};