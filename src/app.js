const express = require('express');
const cors = require('cors');

const leituraRoutes = require('./routes/leituraRoutes');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.json({
        success: true,
        message: 'API em execução',
        banco: 'db_em'
    });
});

app.get('/api', (req, res) => {
    res.json({
        rotas: [
            '/api/health',
            '/api/leituras'
        ]
    });
});

app.get('/api/health', (req, res) => {
    res.json({
        status: 'ok'
    });
});

app.use('/api/leituras', leituraRoutes);

module.exports = app;