const mysql = require("mysql2");

const conexao = mysql.createConnection({
    host: "127.0.0.1",
    port: 3306,
    user: "root",
    password: "alunolab",
    database: "seguranca"
});

class Cidadao {
    constructor(nome_cidadao, cpf, email, telefone, rua, bairro, cidade, data_nascimento) {

        this.nome_cidadao = nome_cidadao;
        this.cpf = cpf;
        this.email = email;
        this.telefone = telefone;
        this.rua = rua;
        this.bairro = bairro;
        this.cidade = cidade;
        this.data_nascimento = data_nascimento;
    }

    cadastrar(callback) {
        const sql = `
            INSERT INTO cidadao ( nome_cidadao, cpf, email, telefone, rua, bairro, cidade, data_nascimento)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)
        `;

        conexao.query(sql, [

            this.nome_cidadao,
            this.cpf,
            this.email,
            this.telefone,
            this.rua,
            this.bairro,
            this.cidade,
            this.data_nascimento
        ], callback);
    }
}

class Agente_seguranca {
    constructor(nome_agente, cpf,email, telefone, matricula, cargo, turno) {

        this.nome_agente = nome_agente;
        this.cpf = cpf;
        this.email = email;
        this.telefone = telefone;
        this.matricula = matricula;
        this.cargo = cargo;
        this.turno = turno;
    }


    cadastrar(callback) {
        const sql = `
            INSERT INTO agente_seguranca (nome_agente, cpf, email, telefone, matricula, cargo, turno)
            VALUES  ( ?, ?, ?, ?, ?, ?, ?)
        `;

        conexao.query(sql, [

            this.nome_agente,
            this.cpf,
            this.email,
            this.telefone,
            this.matricula,
            this.cargo,
            this.turno,
        ], callback);
    }
}

class Bairro {
    constructor(nome_do_bairro, zona, populacao_estimada, observacoes) {

        this.nome_do_bairro = nome_do_bairro;
        this.zona = zona;
        this.populacao_estimada = populacao_estimada;
        this.observacoes = observacoes;
        
    }

    cadastrar(callback) {
        const sql = `
            INSERT INTO bairro ( nome_do_bairro, zona, populacao_estimada, observacoes)
            VALUES (?, ?, ?, ?)
        `;

        conexao.query(sql, [

            this.nome_do_bairro,
            this.zona,
            this.populacao_estimada,
            this.observacoes,
            
        ], callback);
    }
}

class Ocorrencia {
    constructor(id_cidadao, id_agente_seguranca, id_bairro, tipo_ocorrencia, descricao, data_hora_ocorrencia,status_ocorrencia){
        this.id_cidadao = id_cidadao;
        this.id_agente_seguranca = id_agente_seguranca;
        this.id_bairro = id_bairro;
        this.tipo_ocorrencia = tipo_ocorrencia;
        this.descricao= descricao;
        this.data_hora_ocorrencia = data_hora_ocorrencia;
        this.status_ocorrencia = status_ocorrencia;
    }

    cadastrar(callback) {
        const sql = `
            INSERT INTO ocorrencia ( id_cidadao, id_agente_seguranca, id_bairro, tipo_ocorrencia, descricao, data_hora_ocorrencia,status_ocorrencia)
            VALUES (?, ?, ?, ?, ?, ?, ?)
        `;

        conexao.query(sql, [

            this.id_cidadao,
            this.id_agente_seguranca,
            this.id_bairro,
            this.tipo_ocorrencia,
            this.descricao,
            this.data_hora_ocorrencia,
            this.status_ocorrencia

        ], callback);
    }
}







module.exports = {
    Cidadao,
    Agente_seguranca,
    Bairro,
    Ocorrencia
};