const filmeModel = require('../models/filmeModel');

const listarFilmes = async (req, res) => {
    try {
        const filmes = await filmeModel.selectAllFilmes();
        if (filmes && filmes.length > 0) {
            return res.status(200).json({
                status: 200,
                quantidade: filmes.length,
                filmes: filmes
            });
        } else {
            return res.status(404).json({
                status: 404,
                message: 'Nenhum filme encontrado na base de dados.'
            });
        }
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            status: 500,
            message: 'Erro interno do servidor ao listar filmes.'
        });
    }
};

const buscarFilmePorId = async (req, res) => {
    try {
        const { id } = req.params;

        if (!id || isNaN(id)) {
            return res.status(400).json({
                status: 400,
                message: 'O ID informado é inválido. Deve ser um número.'
            });
        }

        const filme = await filmeModel.selectFilmeById(id);

        if (filme) {
            return res.status(200).json({
                status: 200,
                filme: filme
            });
        } else {
            return res.status(404).json({
                status: 404,
                message: `Filme com ID ${id} não encontrado.`
            });
        }
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            status: 500,
            message: 'Erro interno do servidor ao buscar o filme.'
        });
    }
};

const filtrarFilmes = async (req, res) => {
    try {
        const { nome } = req.query;

        if (!nome || nome.trim() === '') {
            return res.status(400).json({
                status: 400,
                message: 'É obrigatório informar o parâmetro "nome" na consulta.'
            });
        }

        const filmes = await filmeModel.selectFilmeByFiltro(nome);

        if (filmes && filmes.length > 0) {
            return res.status(200).json({
                status: 200,
                quantidade: filmes.length,
                filmes: filmes
            });
        } else {
            return res.status(404).json({
                status: 404,
                message: `Nenhum filme encontrado com o termo "${nome}".`
            });
        }
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            status: 500,
            message: 'Erro interno do servidor ao filtrar filmes.'
        });
    }
};

module.exports = {
    listarFilmes,
    buscarFilmePorId,
    filtrarFilmes
};
