CREATE TABLE Usuarios_enderecos(
id INTEGER PRIMARY KEY AUTO_INCREMENT,
id_usuario INT NOT NULL,
pais VARCHAR(255),
estado VARCHAR(255),
cidade VARCHAR(50),
bairro VARCHAR(50),
cep INT(8),
lugadouro VARCHAR(255),
numero VARCHAR(20),
foreign key(id_usuario) references Usuarios(id)
);