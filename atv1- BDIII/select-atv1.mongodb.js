const database = 'BD3-NoSQL-AtlasMongoDB';

const collection = 'bd3-nosql-atv1';

use(database);

db['bd3-nosql-atv1'].find();

// db['bd3-nosql-atv1'].find({"cpf":"65432109877"},{"cod_aluno":0});
