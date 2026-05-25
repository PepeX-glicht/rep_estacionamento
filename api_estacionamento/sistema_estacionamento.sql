CREATE DATABASE IF NOT EXISTS sistema_estacionamento;
USE sistema_estacionamento;

CREATE TABLE IF NOT EXISTS Proprietario (
    CPF VARCHAR(11) PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    endereco VARCHAR(150),
    telefone VARCHAR(15),
    email VARCHAR(100),
    genero VARCHAR(20)
);

CREATE TABLE IF NOT EXISTS Veiculo (
    placa VARCHAR(7) PRIMARY KEY,
    modelo VARCHAR(50) NOT NULL,
    ano INT,
    cor VARCHAR(20),
    tipo VARCHAR(30),
    marca VARCHAR(30),
    cpf_proprietario VARCHAR(11),
    FOREIGN KEY (cpf_proprietario) REFERENCES Proprietario(CPF) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS Vaga (
    id_vaga INT AUTO_INCREMENT PRIMARY KEY,
    tipo VARCHAR(30) NOT NULL,
    status VARCHAR(20) NOT NULL
);

CREATE TABLE IF NOT EXISTS Registro (
    codigo INT AUTO_INCREMENT PRIMARY KEY,
    dataEntrada DATE NOT NULL,
    horarioEntrada TIME NOT NULL,
    dataSaida DATE,
    horarioSaida TIME,
    id_proprietario VARCHAR(11),
    id_vaga INT,
    status VARCHAR(20) NOT NULL,
    FOREIGN KEY (id_proprietario) REFERENCES Proprietario(CPF) ON DELETE SET NULL,
    FOREIGN KEY (id_vaga) REFERENCES Vaga(id_vaga) ON DELETE SET NULL
);

INSERT INTO Proprietario VALUES ('11122233344', 'Carlos Silva', 'Rua A, 10', '11999998888', 'carlos@email.com', 'Masculino') ON DUPLICATE KEY UPDATE CPF=CPF;
INSERT INTO Proprietario VALUES ('22233344455', 'Ana Souza', 'Av B, 250', '11988887777', 'ana@email.com', 'Feminino') ON DUPLICATE KEY UPDATE CPF=CPF;
INSERT INTO Proprietario VALUES ('33344455566', 'Marcos Lima', 'Rua C, 45', '11977776666', 'marcos@email.com', 'Masculino') ON DUPLICATE KEY UPDATE CPF=CPF;
INSERT INTO Proprietario VALUES ('44455566677', 'Julia Costa', 'Alameda D, 89', '11966665555', 'julia@email.com', 'Feminino') ON DUPLICATE KEY UPDATE CPF=CPF;
INSERT INTO Proprietario VALUES ('55566677788', 'Roberto Alves', 'Rua E, 12', '11955554444', 'roberto@email.com', 'Masculino') ON DUPLICATE KEY UPDATE CPF=CPF;

INSERT INTO Veiculo VALUES ('ABC1D23', 'Gol', 2020, 'Preto', 'Hatch', 'Volkswagen', '11122233344') ON DUPLICATE KEY UPDATE placa=placa;
INSERT INTO Veiculo VALUES ('XYZ9K87', 'Civic', 2022, 'Cinza', 'Sedan', 'Honda', '22233344455') ON DUPLICATE KEY UPDATE placa=placa;
INSERT INTO Veiculo VALUES ('MNO4P56', 'Onix', 2021, 'Branco', 'Hatch', 'Chevrolet', '33344455566') ON DUPLICATE KEY UPDATE placa=placa;
INSERT INTO Veiculo VALUES ('KJD2L99', 'Compass', 2023, 'Azul', 'SUV', 'Jeep', '44455566677') ON DUPLICATE KEY UPDATE placa=placa;
INSERT INTO Veiculo VALUES ('QWE7R12', 'Corolla', 2019, 'Prata', 'Sedan', 'Toyota', '55566677788') ON DUPLICATE KEY UPDATE placa=placa;

INSERT INTO Vaga (id_vaga, tipo, status) VALUES 
(1, 'Carro Pequeno', 'Livre'), (2, 'Carro Pequeno', 'Ocupada'),
(3, 'Sedan/SUV', 'Livre'), (4, 'Sedan/SUV', 'Ocupada'),
(5, 'Idoso', 'Livre'), (6, 'Idoso', 'Ocupada'),
(7, 'PCD', 'Livre'), (8, 'Moto', 'Livre'),
(9, 'Moto', 'Ocupada'), (10, 'Carga/Descarga', 'Livre')
ON DUPLICATE KEY UPDATE id_vaga=id_vaga;

INSERT INTO Registro (codigo, dataEntrada, horarioEntrada, dataSaida, horarioSaida, id_proprietario, id_vaga, status) VALUES 
(1, '2026-05-20', '08:00:00', '2026-05-20', '12:00:00', '11122233344', 1, 'Finalizado'),
(2, '2026-05-20', '09:15:00', '2026-05-20', '10:15:00', '22233344455', 2, 'Finalizado'),
(3, '2026-05-21', '14:00:00', '2026-05-21', '18:30:00', '33344455566', 3, 'Finalizado'),
(4, '2026-05-22', '07:30:00', NULL, NULL, '44455566677', 4, 'Ativo'),
(5, '2026-05-22', '10:00:00', '2026-05-22', '11:00:00', '55566677788', 5, 'Finalizado'),
(6, '2026-05-23', '13:00:00', NULL, NULL, '11122233344', 6, 'Ativo'),
(7, '2026-05-24', '19:00:00', NULL, NULL, '22233344455', 9, 'Ativo'),
(8, '2026-05-24', '20:30:00', '2026-05-24', '21:30:00', '33344455566', 3, 'Finalizado')
ON DUPLICATE KEY UPDATE codigo=codigo;