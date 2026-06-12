const LeituraService = require('../services/LeituraService');

class LeituraController {
    async listar(req, res) {
        const dados = await LeituraService.listar();
        return res.status(200).json(dados);
    }

    async buscarPorId(req, res) {
        const dado = await LeituraService.buscarPorId(req.params.id);

        if (!dado) {
            return res.status(404).json({
                success: false,
                message: 'Leitura não encontrada'
            });
        }

        return res.status(200).json(dado);
    }

    async criar(req, res) {
        const leitura = await LeituraService.criar(req.body);

        return res.status(201).json({
            success: true,
            data: leitura
        });
    }

    async atualizar(req, res) {
        const leitura = await LeituraService.atualizar(
            req.params.id,
            req.body
        );

        return res.status(200).json({
            success: true,
            data: leitura
        });
    }

    async excluir(req, res) {
        await LeituraService.excluir(req.params.id);

        return res.status(200).json({
            success: true,
            message: 'Leitura excluída'
        });
    }

    async excluirTodas(req, res) {
        await LeituraService.excluirTodas();

        return res.status(200).json({
            success: true,
            message: 'Todas as leituras foram removidas'
        });
    }
}

module.exports = new LeituraController();
