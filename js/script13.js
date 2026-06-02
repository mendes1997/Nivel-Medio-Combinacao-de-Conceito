// 13. Desestruturação em Parâmetros

const msgUser = ({ nome, email }) => `User: ${nome} (${email})`;

console.log("13. Função:", msgUser({ nome: "Vini", email: "v@v.com" }));