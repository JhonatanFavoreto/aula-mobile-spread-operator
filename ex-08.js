// Exercício 8 — Alterando propriedade

const produto = {
    nome: 'Notebook',
    preco: 3000,
};

const produtoAtualizado = {
    ...produto,
    preco: 3500,
};

console.log(produto);
console.log(produtoAtualizado);
