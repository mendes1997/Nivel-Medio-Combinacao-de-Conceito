// 15. Aninhamento

const empresa = { motor: { cavalos: 300 } };

const { motor: { cavalos: hp } } = empresa;

console.log("15. Aninhado:", hp);