import * as cartService from "./services/cart.js";
import { createItem, calcularDesconto } from "./services/item.js";

const myCart = [];
const myWhishList = [];

console.log("Welcome to the your Shopee Cart!");

//criando dois itens no carrinho e aplicando desconto
const item1 = await createItem("hotwheels ferrari", 20.99, 1);
const item2 = await createItem("hotwheels lamborghini", 39.99, 3);
const descontoItem1 = await calcularDesconto(item1, 20);
console.log(descontoItem1);
const descontoItem2 = await calcularDesconto(item2, 30);
console.log(descontoItem2);

//criando um item restrito(testando validação de produto)
const item3 = await createItem("cigarro", 10.0, 2);
await cartService.addItem(myCart, item3);

// adicionei dois itens ao carrinho
await cartService.addItem(myCart, item1);
await cartService.addItem(myCart, item2);

// opcão de bloco para remover itens do carrinho
/*
await cartService.removeItem(myCart, item2);
await cartService.removeItem(myCart, item2);
await cartService.removeItem(myCart, item2);
*/

await cartService.displaycart(myCart);

// deleter dois itens do carrinho
// await cartService.deleteItem(myCart, item2.name);
// await cartService.deleteItem(myCart, item1.name);
await cartService.calculateTotal(myCart);
// fim do programa
