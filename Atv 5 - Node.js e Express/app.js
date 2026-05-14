const express = require('express');

const app = express();
const PORT = 3000;

app.use(express.urlencoded({ extended: true }));

let feedbacks = [];

app.get('/', (req, res) => {
    res.send(`
        <html>
        <head>
            <title>Cadastro de Feedback</title>
        </head>
        <body>
            <h1>Enviar Feedback</h1>

            <form action="/feedbacks/enviar" method="POST">
                
                <label>Nome:</label><br>
                <input type="text" name="nome" required><br><br>

                <label>Comentário:</label><br>
                <textarea name="comentario" required></textarea><br><br>

                <button type="submit">Enviar Feedback</button>
            </form>

            <br>

            <a href="/feedbacks/lista">
                Ver Feedbacks
            </a>
        </body>
        </html>
    `);
});

app.post('/feedbacks/enviar', (req, res) => {

    const { nome, comentario } = req.body;

    feedbacks.push({
        nome,
        comentario
    });

    res.redirect('/feedbacks/lista');
});

app.get('/feedbacks/lista', (req, res) => {

    let listaHTML = '';

    feedbacks.forEach((feedback, index) => {

        listaHTML += `
            <div style="border:1px solid #000; padding:10px; margin-bottom:10px;">
                
                <h3>${feedback.nome}</h3>

                <p>${feedback.comentario}</p>

                <form action="/feedbacks/remover" method="POST">
                    
                    <input type="hidden" name="index" value="${index}">

                    <button type="submit">
                        Remover
                    </button>

                </form>

            </div>
        `;
    });

    res.send(`
        <html>
        <head>
            <title>Lista de Feedbacks</title>
        </head>
        <body>

            <h1>Feedbacks Enviados</h1>

            ${listaHTML}

            <br>

            <a href="/">Voltar</a>

        </body>
        </html>
    `);
});

app.post('/feedbacks/remover', (req, res) => {

    const index = req.body.index;

    feedbacks.splice(index, 1);

    res.redirect('/feedbacks/lista');
});

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});