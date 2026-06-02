// 18. Cálculo de Desconto (Spread Operator)

const produtosDesc = produtos.map(p => ({ ...p, preco: p.preco * 0.9 }));

console.log("18. Com Desconto:", produtosDesc);