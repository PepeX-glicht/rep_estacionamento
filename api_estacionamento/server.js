import express from 'express';
import mysql from 'mysql2';

const app = express();
app.use(express.json());

// CONFIGURAÇÃO DA CONEXÃO COM O SEU MYSQL
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '1234',
    database: 'sistema_estacionamento'
});

db.connect((err) => {
    if (err) {
        console.error('Erro ao conectar ao banco de dados:', err);
        return;
    }
    console.log('Conectado ao banco de dados MySQL.');
});

// ==========================================
// 1. ENTIDADE: PROPRIETARIO
// ==========================================

// Consulta todos -> Status 200
app.get('/api/proprietarios', (req, res) => {
    db.query('SELECT * FROM Proprietario', (err, results) => {
        if (err) return res.status(500).json({ status: 500, erro: err.message });
        res.status(200).json(results);
    });
});

// Consulta específico -> Status 200 ou 400
app.get('/api/proprietarios/:cpf', (req, res) => {
    db.query('SELECT * FROM Proprietario WHERE CPF = ?', [req.params.cpf], (err, results) => {
        if (err) return res.status(500).json({ status: 500, erro: err.message });
        if (results.length === 0) return res.status(400).json({ status: 400, mensagem: "Proprietário não encontrado" });
        res.status(200).json(results[0]);
    });
});

// Incluir novo -> Status 200 ou 400
app.post('/api/proprietarios', (req, res) => {
    const { CPF, nome, endereco, telefone, email, genero } = req.body;
    if (!CPF || !nome) return res.status(400).json({ status: 400, mensagem: "CPF e Nome são obrigatórios." });
    
    const sql = 'INSERT INTO Proprietario (CPF, nome, endereco, telefone, email, genero) VALUES (?, ?, ?, ?, ?, ?)';
    db.query(sql, [CPF, nome, endereco, telefone, email, genero], (err) => {
        if (err) return res.status(500).json({ status: 500, erro: err.message });
        res.status(200).json({ status: 200, mensagem: "Criado com sucesso", dados: req.body });
    });
});

// Edição completa -> Status 200 ou 300 (304)
app.put('/api/proprietarios/:cpf', (req, res) => {
    const { nome, endereco, telefone, email, genero } = req.body;
    const sql = 'UPDATE Proprietario SET nome=?, endereco=?, telefone=?, email=?, genero=? WHERE CPF=?';
    db.query(sql, [nome, endereco, telefone, email, genero, req.params.cpf], (err, result) => {
        if (err) return res.status(500).json({ status: 500, erro: err.message });
        if (result.affectedRows === 0) return res.status(400).json({ status: 400, mensagem: "Inexistente" });
        if (result.changedRows === 0) return res.status(304).end(); // Status família 300!
        res.status(200).json({ status: 200, mensagem: "Atualizado completo", dados: req.body });
    });
});

// Edição parcial -> Status 200 ou 300 (304)
app.patch('/api/proprietarios/:cpf', (req, res) => {
    const sql = 'UPDATE Proprietario SET ? WHERE CPF = ?';
    db.query(sql, [req.body, req.params.cpf], (err, result) => {
        if (err) return res.status(500).json({ status: 500, erro: err.message });
        if (result.changedRows === 0) return res.status(304).end(); // Status família 300!
        res.status(200).json({ status: 200, mensagem: "Modificado parcial" });
    });
});

// Excluir -> Status 200 ou 400
app.delete('/api/proprietarios/:cpf', (req, res) => {
    db.query('DELETE FROM Proprietario WHERE CPF = ?', [req.params.cpf], (err, result) => {
        if (err) return res.status(500).json({ status: 500, erro: err.message });
        if (result.affectedRows === 0) return res.status(400).json({ status: 400, mensagem: "Não encontrado" });
        res.status(200).json({ status: 200, mensagem: "Excluído com sucesso." });
    });
});


// ==========================================
// 2. ENTIDADE: VEICULO
// ==========================================

app.get('/api/veiculos', (req, res) => {
    db.query('SELECT * FROM Veiculo', (err, results) => {
        if (err) return res.status(500).json({ status: 500, erro: err.message });
        res.status(200).json(results);
    });
});

app.get('/api/veiculos/:placa', (req, res) => {
    db.query('SELECT * FROM Veiculo WHERE placa = ?', [req.params.placa], (err, results) => {
        if (err) return res.status(500).json({ status: 500, erro: err.message });
        if (results.length === 0) return res.status(400).json({ status: 400, mensagem: "Não encontrado" });
        res.status(200).json(results[0]);
    });
});

app.post('/api/veiculos', (req, res) => {
    const { placa, modelo, ano, cor, tipo, marca, cpf_proprietario } = req.body;
    if (!placa || !modelo) return res.status(400).json({ status: 400, mensagem: "Campos obrigatórios ausentes" });

    const sql = 'INSERT INTO Veiculo (placa, modelo, ano, cor, tipo, marca, cpf_proprietario) VALUES (?, ?, ?, ?, ?, ?, ?)';
    db.query(sql, [placa, modelo, ano, cor, tipo, marca, cpf_proprietario], (err) => {
        if (err) return res.status(500).json({ status: 500, erro: err.message });
        res.status(200).json({ status: 200, dados: req.body });
    });
});

app.put('/api/veiculos/:placa', (req, res) => {
    const { modelo, ano, cor, tipo, marca, cpf_proprietario } = req.body;
    const sql = 'UPDATE Veiculo SET modelo=?, ano=?, cor=?, tipo=?, marca=?, cpf_proprietario=? WHERE placa=?';
    db.query(sql, [modelo, ano, cor, tipo, marca, cpf_proprietario, req.params.placa], (err, result) => {
        if (err) return res.status(500).json({ status: 500, erro: err.message });
        if (result.changedRows === 0) return res.status(304).end(); // Status família 300!
        res.status(200).json({ status: 200, mensagem: "Atualizado completo" });
    });
});

app.patch('/api/veiculos/:placa', (req, res) => {
    const sql = 'UPDATE Veiculo SET ? WHERE placa = ?';
    db.query(sql, [req.body, req.params.placa], (err, result) => {
        if (err) return res.status(500).json({ status: 500, erro: err.message });
        if (result.changedRows === 0) return res.status(304).end(); // Status família 300!
        res.status(200).json({ status: 200, mensagem: "Modificado parcial" });
    });
});

app.delete('/api/veiculos/:placa', (req, res) => {
    db.query('DELETE FROM Veiculo WHERE placa = ?', [req.params.placa], (err, result) => {
        if (err) return res.status(500).json({ status: 500, erro: err.message });
        if (result.affectedRows === 0) return res.status(400).json({ status: 400, mensagem: "Não encontrado" });
        res.status(200).json({ status: 200, mensagem: "Excluído" });
    });
});


// ==========================================
// 3. ENTIDADE: VAGA
// ==========================================

app.get('/api/vagas', (req, res) => {
    db.query('SELECT * FROM Vaga', (err, results) => {
        if (err) return res.status(500).json({ status: 500, erro: err.message });
        res.status(200).json(results);
    });
});

app.get('/api/vagas/:id', (req, res) => {
    db.query('SELECT * FROM Vaga WHERE id_vaga = ?', [req.params.id], (err, results) => {
        if (err) return res.status(500).json({ status: 500, erro: err.message });
        if (results.length === 0) return res.status(400).json({ status: 400, mensagem: "Não encontrado" });
        res.status(200).json(results[0]);
    });
});

app.post('/api/vagas', (req, res) => {
    const { tipo, status } = req.body;
    if (!tipo || !status) return res.status(400).json({ status: 400, mensagem: "Campos ausentes" });

    const sql = 'INSERT INTO Vaga (tipo, status) VALUES (?, ?)';
    db.query(sql, [tipo, status], (err, result) => {
        if (err) return res.status(500).json({ status: 500, erro: err.message });
        res.status(200).json({ status: 200, id_vaga: result.insertId });
    });
});

app.put('/api/vagas/:id', (req, res) => {
    const { tipo, status } = req.body;
    const sql = 'UPDATE Vaga SET tipo=?, status=? WHERE id_vaga=?';
    db.query(sql, [tipo, status, req.params.id], (err, result) => {
        if (err) return res.status(500).json({ status: 500, erro: err.message });
        if (result.changedRows === 0) return res.status(304).end(); // Status família 300!
        res.status(200).json({ status: 200, mensagem: "Atualizado completo" });
    });
});

app.patch('/api/vagas/:id', (req, res) => {
    const sql = 'UPDATE Vaga SET ? WHERE id_vaga = ?';
    db.query(sql, [req.body, req.params.id], (err, result) => {
        if (err) return res.status(500).json({ status: 500, erro: err.message });
        if (result.changedRows === 0) return res.status(304).end(); // Status família 300!
        res.status(200).json({ status: 200, mensagem: "Modificado parcial" });
    });
});

app.delete('/api/vagas/:id', (req, res) => {
    db.query('DELETE FROM Vaga WHERE id_vaga = ?', [req.params.id], (err, result) => {
        if (err) return res.status(500).json({ status: 500, erro: err.message });
        if (result.affectedRows === 0) return res.status(400).json({ status: 400, mensagem: "Não encontrado" });
        res.status(200).json({ status: 200, mensagem: "Excluído" });
    });
});


// ==========================================
// 4. ENTIDADE: REGISTRO
// ==========================================

app.get('/api/registros', (req, res) => {
    db.query('SELECT * FROM Registro', (err, results) => {
        if (err) return res.status(500).json({ status: 500, erro: err.message });
        res.status(200).json(results);
    });
});

app.get('/api/registros/:codigo', (req, res) => {
    db.query('SELECT * FROM Registro WHERE codigo = ?', [req.params.codigo], (err, results) => {
        if (err) return res.status(500).json({ status: 500, erro: err.message });
        if (results.length === 0) return res.status(400).json({ status: 400, mensagem: "Não encontrado" });
        res.status(200).json(results[0]);
    });
});

app.post('/api/registros', (req, res) => {
    const { dataEntrada, horarioEntrada, id_proprietario, id_vaga, status } = req.body;
    if (!dataEntrada || !horarioEntrada || !status) return res.status(400).json({ status: 400, mensagem: "Campos ausentes" });

    const sql = 'INSERT INTO Registro (dataEntrada, horarioEntrada, id_proprietario, id_vaga, status) VALUES (?, ?, ?, ?, ?)';
    db.query(sql, [dataEntrada, horarioEntrada, id_proprietario, id_vaga, status], (err, result) => {
        if (err) return res.status(500).json({ status: 500, erro: err.message });
        res.status(200).json({ status: 200, codigo: result.insertId });
    });
});

app.put('/api/registros/:codigo', (req, res) => {
    const { dataEntrada, horarioEntrada, dataSaida, horarioSaida, id_proprietario, id_vaga, status } = req.body;
    const sql = 'UPDATE Registro SET dataEntrada=?, horarioEntrada=?, dataSaida=?, horarioSaida=?, id_proprietario=?, id_vaga=?, status=? WHERE codigo=?';
    db.query(sql, [dataEntrada, horarioEntrada, dataSaida, horarioSaida, id_proprietario, id_vaga, status, req.params.codigo], (err, result) => {
        if (err) return res.status(500).json({ status: 500, erro: err.message });
        if (result.changedRows === 0) return res.status(304).end(); // Status família 300!
        res.status(200).json({ status: 200, mensagem: "Atualizado completo" });
    });
});

app.patch('/api/registros/:codigo', (req, res) => {
    const sql = 'UPDATE Registro SET ? WHERE codigo = ?';
    db.query(sql, [req.body, req.params.codigo], (err, result) => {
        if (err) return res.status(500).json({ status: 500, erro: err.message });
        if (result.changedRows === 0) return res.status(304).end(); // Status família 300!
        res.status(200).json({ status: 200, mensagem: "Modificado parcial" });
    });
});

app.delete('/api/registros/:codigo', (req, res) => {
    db.query('DELETE FROM Registro WHERE codigo = ?', [req.params.codigo], (err, result) => {
        if (err) return res.status(500).json({ status: 500, erro: err.message });
        if (result.affectedRows === 0) return res.status(400).json({ status: 400, mensagem: "Não encontrado" });
        res.status(200).json({ status: 200, mensagem: "Excluído" });
    });
});

// INICIALIZA O SERVIDOR NA PORTA 3000
app.listen(3000, () => {
    console.log('API REST Rodando na porta 3000. Pronto para testar!');
});