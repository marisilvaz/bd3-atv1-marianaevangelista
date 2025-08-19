const database = 'BD3-NoSQL-AtlasMongoDB';

const collection = 'bd3-nosql-atv1';

use(database);

db['bd3-nosql-atv1'].insertMany(
    [
        {
            "cod_aluno": 1,
            "cod_turma": 101,
            "nome": "Lucas Ferreira",
            "cpf": "98765432100",
            "rg": "112233445",
            "telefone_aluno": "11999887766",
            "telefone_responsavel": "11988776655",
            "email": "lucas.ferreira@email.com",
            "data_nascimento": "2005-05-12T00:00:00Z"
        },
        {
            "cod_aluno": 2,
            "cod_turma": 101,
            "nome": "Mariana Gomes",
            "cpf": "87654321099",
            "rg": "556677889",
            "telefone_aluno": "11911223344",
            "telefone_responsavel": "11944332211",
            "email": "mariana.gomes@email.com",
            "data_nascimento": "2004-10-03T00:00:00Z"
        },
        {
            "cod_aluno": 3,
            "cod_turma": 102,
            "nome": "Renato Dias",
            "cpf": "76543210988",
            "rg": "998877665",
            "telefone_aluno": "21933445566",
            "telefone_responsavel": "21966554433",
            "email": "renato.dias@email.com",
            "data_nascimento": "2006-03-21T00:00:00Z"
        },
        {
            "cod_aluno": 4,
            "cod_turma": 102,
            "nome": "Letícia Andrade",
            "cpf": "65432109877",
            "rg": "443322110",
            "telefone_aluno": "11955667788",
            "telefone_responsavel": "11966778899",
            "email": "leticia.andrade@email.com",
            "data_nascimento": "2003-11-17T00:00:00Z"
        },
        {
            "cod_aluno": 5,
            "cod_turma": 103,
            "nome": "Tiago Moreira",
            "cpf": "54321098766",
            "rg": "334455667",
            "telefone_aluno": "31922334455",
            "telefone_responsavel": "31955667788",
            "email": "tiago.moreira@email.com",
            "data_nascimento": "2005-09-28T00:00:00Z"
        },
        {
            "cod_aluno": 6,
            "cod_turma": 103,
            "nome": "Patrícia Lima",
            "cpf": "43210987655",
            "rg": "776655443",
            "telefone_aluno": "31966554433",
            "telefone_responsavel": "31999887766",
            "email": "patricia.lima@email.com",
            "data_nascimento": "2004-12-07T00:00:00Z"
        },
        {
            "cod_aluno": 7,
            "cod_turma": 104,
            "nome": "Eduardo Pinto",
            "cpf": "32109876544",
            "rg": "221144556",
            "telefone_aluno": "21966778899",
            "telefone_responsavel": "21977889900",
            "email": "eduardo.pinto@email.com",
            "data_nascimento": "2006-07-09T00:00:00Z"
        },
        {
            "cod_aluno": 8,
            "cod_turma": 104,
            "nome": "Juliana Carvalho",
            "cpf": "21098765433",
            "rg": "889900776",
            "telefone_aluno": "11933445566",
            "telefone_responsavel": "11922334455",
            "email": "juliana.carvalho@email.com",
            "data_nascimento": "2003-08-15T00:00:00Z"
        },
        {
            "cod_aluno": 9,
            "cod_turma": 105,
            "nome": "Fernando Ribeiro",
            "cpf": "10987654322",
            "rg": "667788990",
            "telefone_aluno": "21911224455",
            "telefone_responsavel": "21955664433",
            "email": "fernando.ribeiro@email.com",
            "data_nascimento": "2005-01-25T00:00:00Z"
        },
        {
            "cod_aluno": 10,
            "cod_turma": 105,
            "nome": "Amanda Costa",
            "cpf": "09876543211",
            "rg": "445566778",
            "telefone_aluno": "31977886655",
            "telefone_responsavel": "31966775544",
            "email": "amanda.costa@email.com",
            "data_nascimento": "2004-06-13T00:00:00Z"
        }
    ]
)