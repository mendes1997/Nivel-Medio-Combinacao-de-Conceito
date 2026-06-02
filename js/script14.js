// 14. Map para Criar Objetos

const statusNums = [10, 15].map(n => ({ valor: n, par: n % 2 === 0 }));

console.log("14. Números com Status:", statusNums);