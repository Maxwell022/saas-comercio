CREATE TABLE Usuarios_configuracoes_comunicacao(
id INTEGER PRIMARY KEY AUTO_INCREMENT,
id_usuario INT NOT NULL,
email VARCHAR(100),
whatsapp BIGINT(14),
ligacao TINYINT,
foreign key(id_usuario) references Usuarios(id)
);