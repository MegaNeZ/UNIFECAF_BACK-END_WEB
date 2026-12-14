CREATE DATABASE IF NOT EXISTS db_unifecaf_flix;
USE db_unifecaf_flix;
tbl_filme
CREATE TABLE tbl_filme (
    id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    sinopse TEXT NOT NULL,
    duracao TIME NOT NULL,
    data_lancamento DATE NOT NULL,
    foto_capa VARCHAR(255),
    valor_unitario FLOAT
);

INSERT INTO tbl_filme (nome, sinopse, duracao, data_lancamento, foto_capa, valor_unitario) VALUES
('O Poderoso Chefão', 'Uma família mafiosa luta para estabelecer sua supremacia nos Estados Unidos depois da Segunda Guerra Mundial.', '02:55:00', '1972-03-24', 'https://exemplo.com/chefao.jpg', 19.90),
('Interestelar', 'Uma equipe de exploradores viaja através de um buraco de minhoca no espaço na tentativa de garantir a sobrevivência da humanidade.', '02:49:00', '2014-11-06', 'https://exemplo.com/interestelar.jpg', 24.90),
('Matrix', 'Um jovem programador é atormentado por estranhos pesadelos nos quais sempre está conectado por cabos a um imenso sistema de computadores do futuro.', '02:16:00', '1999-05-21', 'https://exemplo.com/matrix.jpg', 14.90);