CREATE TABLE Usuarios_contatos(
id  INTEGER PRIMARY KEY AUTO_INCREMENT,
id_usuario INT NOT NULL,
email VARCHAR(255),
telefone BIGINT(14),
foreign key(id_usuario) references Usuarios(id)
);