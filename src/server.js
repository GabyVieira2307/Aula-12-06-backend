require('dotenv').config();

const app = require('./app');
const sequelize = require('./config/database');

const PORT = process.env.PORT || 3000;

async function startServer() {
    try {

        await sequelize.authenticate();
        console.log('Banco conectado com sucesso.');

        await sequelize.sync();
        console.log('Modelos sincronizados.');

        app.listen(PORT, () => {
            console.log(`Servidor rodando na porta ${PORT}`);
        });

    } catch (error) {
        console.error('Erro ao iniciar aplicação:', error);
    }
}

startServer();