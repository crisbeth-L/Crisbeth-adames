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
	
);CREATE TABLE movimentacoes (
    id SERIAL PRIMARY KEY,
    produto_id INTEGER NOT NULL,
    usuario_id INTEGER NOT NULL,
    quantidade INTEGER NOT NULL,
    data_movimento TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (produto_id) REFERENCES produto(id),
    FOREIGN KEY (usuario_id) REFERENCES usuario(id)
);




ALTER TABLE usuario ADD email VARCHAR(255);
ALTER TABLE usuario ALTER COLUMN perfil TYPE INTEGER
USING perfil::INTEGER;