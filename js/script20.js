// 20. Percentual (Map com Array Original)

const notas = [10, 20, 30];

const percent = notas.map((v, _, arr) => (v / arr.length).toFixed(1) + "%");

console.log("20. Percentual:", percent);

