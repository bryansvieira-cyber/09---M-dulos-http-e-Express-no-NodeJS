//Para que serve o método http.createServer()?
// Serve para você puxar uam função do Node.js para transformar o seu computador em um servidor na nuvem

//O que o objeto res (response) faz em uma requisição?
//Ele é uma resposta para assim que a pessoa entra no site

//O que é o Express e por que ele é chamado de "Framework"?

// O que é uma "Rota" (Route) no Express

// Importo o módulo nativo do Node para lidar com protocolo HTTP
const http = require('http');

// Uso o motor do Node para criar o servidor e defino o que ele responde
const server = http.createServer((req, res) => {
    // Escrevo o "cabeçalho" avisando que deu tudo certo (200) e que enviarei um HTML com acentos (utf-8)
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });

    // Envio a mensagem final para o navegador e encerro a conexão
    res.end('Bem-vindo ao servidor nativo! Missão 1 concluída.');
});

// Digo ao servidor para ficar "vigiando" a porta 3000
server.listen(3000, () => {
    // Mostro um aviso no meu terminal para eu saber que o servidor está funcionando
    console.log("Servidor Raiz rodando em http://localhost:3000");
});
