// Exercício 7 — Copiando e alterando objeto

const aluno = {
    nome: 'Lucas',
    idade: 17,
};

const alunoAtualizado = {
    ...aluno,
    curso: 'Desenvolvimento de Sistemas',
};

console.log(aluno);
console.log(alunoAtualizado);
