const Leitura = require('../models/Leitura');

class LeituraRepository {

    async listar() {
        return await Leitura.findAll();
    }

    async buscarPorId(id) {
        return await Leitura.findByPk(id);
    }

    async criar(dados) {
        return await Leitura.create(dados);
    }

    async bulkCreate(dados) {
        return await Leitura.bulkCreate(dados);
    }

    async deleteAll() {
        return await Leitura.destroy({
            where: {},
            truncate: true
        });
    }

    async atualizar(id, dados) {
        const leitura = await Leitura.findByPk(id);

        if (!leitura) {
            return null;
        }

        await leitura.update(dados);

        return leitura;
    }

    async excluir(id) {
        const leitura = await Leitura.findByPk(id);

        if (!leitura) {
            return null;
        }

        await leitura.destroy();
    }

    async excluirTodas() {
        await Leitura.destroy({
            where: {},
            truncate: true
        });
    }
}

module.exports = new LeituraRepository();