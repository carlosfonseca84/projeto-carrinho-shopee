//CASOS DE USO DOS ITENS

// -> criar item com subtotal certo
async function createItem(name, price, quantity) {
  return {
    name,
    price,
    quantity,
    subtotal: () => price * quantity,
  };
}

async function calcularDesconto(item, desconto) {
  const descontoValido = desconto >= 0 && desconto <= 50;
  if (!descontoValido) {
    console.log("Desconto inválido. O desconto deve estar entre 0% e 50%.");
  } else {
    const valorComDesconto =
      item.price * item.quantity -
      item.price * item.quantity * (desconto / 100);
    return ` o valorComDesconto do item ${
      item.name
    } é de: R$ ${valorComDesconto.toFixed(2)}`;
  }
}

export { createItem, calcularDesconto };
