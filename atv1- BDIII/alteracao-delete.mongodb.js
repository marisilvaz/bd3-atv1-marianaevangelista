const database = 'BD3-NoSQL-AtlasMongoDB';

const collection = 'bd3-nosql-atv1';

use(database);

// db['bd3-nosql-atv1'].updateOne(
//     {cod_aluno: 2},
//     {$set:{nome:'Noah', cpf:'492587613587', rg:'694872581'}}
// );

db['bd3-nosql-atv1'].deleteOne({cod_aluno: 1});