const express = require("express");
const path = require("path");

const { Cidadao, Agente_seguranca, Bairro, Ocorrencia } = require("./models/classes");

const app = express();
const porta = 3000;

app.use(express.urlencoded({ extended: true }));

app.use(express.static(path.join(__dirname, "public")));

app.post("/cadastrar-cidadao", (req, res) => {
    const { nome_cidadao,cpf, email, telefone, rua, bairro, cidade, data_nascimento } = req.body;

    const cidadao = new Cidadao( nome_cidadao, cpf, email, telefone, rua, bairro, cidade, data_nascimento );

    cidadao.cadastrar((erro) => {
        if (erro) {
            console.log("Erro ao cadastrar cidadão:", erro);
            return res.send("Erro ao cadastrar cidadão.");
        }
        res.redirect("/cadastro-cidadao.html?sucesso=true");
    });
});

app.post("/cadastrar-agente", (req, res) => {
    const {  nome_agente, cpf, email, telefone, matricula, cargo, turno } = req.body;

    const agente = new Agente_seguranca( nome_agente, cpf,email, telefone, matricula, cargo, turno);

    agente.cadastrar((erro) => {
        if (erro) {
            console.log("Erro ao cadastrar agente de segurança:", erro);
            return res.send("Erro ao cadastrar agente de segurança.");
        }
res.redirect("/cadastro-agente.html?sucesso=true");
        
    });

    
});

app.post("/cadastrar-bairro", (req, res) => {
    const { nome_do_bairro, zona, populacao_estimada, observacoes } = req.body;

    const bairro = new Bairro(nome_do_bairro, zona, populacao_estimada, observacoes);

    bairro.cadastrar((erro) => {
        if (erro) {
            console.log("Erro ao cadastrar bairro:", erro);
            return res.send("Erro ao cadastrar bairro.");
        }
res.redirect("/cadastro-bairro.html?sucesso=true");
        
    });



});

app.post("/cadastrar-ocorrencia", (req, res) => {
    
    const { 
        id_cidadao, 
        id_agente_seguranca, 
        id_bairro, 
        tipo_ocorrencia, 
        descricao, 
        data_hora_ocorrencia,
        status 
    } = req.body;

    
    const ocorrencia = new Ocorrencia(
        Number(id_cidadao),           
        Number(id_agente_seguranca),  
        Number(id_bairro),            
        tipo_ocorrencia, 
        descricao, 
        data_hora_ocorrencia,
        status                       
    );

    ocorrencia.cadastrar((erro) => {
        if (erro) {
            console.log("Erro ao cadastrar ocorrência:", erro);
            return res.send("Erro ao cadastrar ocorrência.");
        }
        res.redirect("/cadastro-ocorrencia.html?sucesso=true");
    });
});

app.listen(porta, () => {
    console.log(`Servidor rodando em http://localhost:${porta}`);
});
