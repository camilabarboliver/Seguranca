CREATE DATABASE seguranca;

USE seguranca;

CREATE TABLE cidadao (
     id_cidadao INT PRIMARY KEY AUTO_INCREMENT,
    nome_cidadao VARCHAR(30) not null,
    cpf VARCHAR(14) not null,
    email VARCHAR(50),
    telefone VARCHAR(15),
    rua VARCHAR(100),
    bairro varchar(50),
    cidade VARCHAR(50),
    data_nascimento DATE
   
);


CREATE TABLE agente_seguranca (
    id_agente_seguranca INT PRIMARY KEY AUTO_INCREMENT,
    nome_agente VARCHAR(30) not null,
    cpf VARCHAR(14) not null,
    email VARCHAR(50),
    telefone VARCHAR(15),
    matricula VARCHAR(20) not null,
    cargo VARCHAR(50),
    turno VARCHAR(10),

   
);

CREATE TABLE bairro (
    id_bairro INT PRIMARY KEY AUTO_INCREMENT,
    nome_do_bairro VARCHAR(30),
    zona VARCHAR(20),
    populacao_estimada INT,
    observacoes VARCHAR(100)

 
);
CREATE TABLE ocorrencia (
    id_ocorrencia INT PRIMARY KEY AUTO_INCREMENT,
    id_cidadao INT NOT NULL,
    id_agente_seguranca INT NOT NULL,
    id_bairro INT NOT NULL,
    tipo_ocorrencia VARCHAR(30),
    descricao VARCHAR(100),
    data_hora_ocorrencia DATETIME,
    status_ocorrencia VARCHAR (15),

   
    FOREIGN KEY (id_cidadao) REFERENCES cidadao(id_cidadao),
    FOREIGN KEY (id_agente_seguranca) REFERENCES agente_seguranca(id_agente_seguranca),
FOREIGN KEY (id_bairro) REFERENCES bairro(id_bairro)
);

