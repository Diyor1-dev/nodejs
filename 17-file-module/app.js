/*const calculate =require('./math.js');

const natija = calculate.kopaytirish(80,20 );
console.log("natija", natija);
console.log("*************")

const natija2 = calculate.qoshish(70, 20);
console.log("natija", natija2);
console.log("*************");

const natija3 = calculate.ayirish(80, 20);
console.log("natija", natija3);




console.log(require("module").wrapper);*/



const Account = require("./account");
Account.tellMeAboutClass();
Account.tellMeTime();

console.log("---------------------");

const myAccount = new Account ("Methew", 200000, 75556655565 );
myAccount.giveMeDetalis();

myAccount.makeDeposit(1000000);
//porsche 400000 usd
myAccount.withdrawMoney(400000);
myAccount.makeDeposit(200000);