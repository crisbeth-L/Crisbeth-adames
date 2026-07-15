
CREATE TABLE usuario(
	id INTEGER NOT NULL ,
	nome VARCHAR(255) NOT NULL,
	perfil VARCHAR(255) NOT NULL,
	PRIMARY KEY(id)
);

CREATE TABLE produto (
	id INTEGER NOT NULL ,
	nome_produto VARCHAR(255) NOT NULL,
	quantidade_estoque INTEGER NOT NULL,
	usuario_id INTEGER NOT NULL,
	PRIMARY KEY (id), FOREIGN KEY(usuario_id) REFERENCES usuario(id)
	
);

ALTER TABLE usuario ADD email VARCHAR(255);
