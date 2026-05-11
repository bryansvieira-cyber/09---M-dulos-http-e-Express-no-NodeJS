// Importo o framework Express que instalei via NPM
const express = require('express');
// Inicializo o Express dentro da variável 'app'
const app = express();

// ROTA PRINCIPAL: Quando o usuário acessar apenas o "/"
app.get('/', (req, res) => {
    // O res.send é mais inteligente: ele já entende o texto e configura o cabeçalho sozinho
    res.send('<h1>Bem-vindo à Startup de Tecnologia!</h1>');
});

// ROTA DE DADOS: Quando o usuário acessar "/perfil"
app.get('/perfil', (req, res) => {
    // Envio um objeto JSON. O Express converte isso automaticamente para o formato de dados
    res.json({
        nome: "Seu Nome Aqui",
        turma: "Sua Turma Aqui"
    });
});

// DESAFIO EXTRA (404): O "Pulo do Gato"
// O app.use aqui funciona como um filtro final. Se o código chegar aqui, é porque não achou as rotas acima.
app.use((req, res) => {
    // Defino o status manualmente para 404 (Não encontrado) e envio a mensagem de erro
    res.status(404).send('Ops! Caminho não encontrado.');
});

// Comando para o servidor começar a rodar na porta 3000
app.listen(3000, () => {
    console.log("Servidor Profissional Express rodando em http://localhost:3000");
});