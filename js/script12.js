// 12. Formatação de Preços

const produtos = [{nome: "Pão", preco: 5}, {nome: "Leite", preco: 10}];

const etiquetas = produtos.map(p => `O produto ${p.nome} custa R$ ${p.preco}`);

console.log("12. Etiquetas:", etiquetas);