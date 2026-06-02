// 19. Extração de API

const rawData = [{ id: 1, log: "err", user: "Vini" }];

const cleanData = rawData.map(({ id, user }) => ({ id, user }));

console.log("19. Dados Limpos:", cleanData);