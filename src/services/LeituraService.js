const LeituraRepository = require('../repositories/LeituraRepository');

class LeituraService {

    async listar() {
        return await LeituraRepository.listar();
    }

    async buscarPorId(id) {
        return await LeituraRepository.buscarPorId(id);
    }

    async criar(dados) {
        return await LeituraRepository.criar(dados);
    }

    async atualizar(id, dados) {
        return await LeituraRepository.atualizar(id, dados);
    }

    async excluir(id) {
        return await LeituraRepository.excluir(id);
    }

    async excluirTodas() {
        return await LeituraRepository.excluirTodas();
    }
}

module.exports = new LeituraService();
