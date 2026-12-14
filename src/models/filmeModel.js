const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const selectAllFilmes = async () => {
    try {
        return await prisma.filme.findMany();
    } catch (error) {
        throw error;
    }
};

const selectFilmeById = async (id) => {
    try {
        return await prisma.filme.findUnique({
            where: { id: Number(id) }
        });
    } catch (error) {
        throw error;
    }
};

const selectFilmeByFiltro = async (termo) => {
    try {
        return await prisma.filme.findMany({
            where: {
                OR: [
                    { nome: { contains: termo } },
                    { sinopse: { contains: termo } }
                ]
            }
        });
    } catch (error) {
        throw error;
    }
};

module.exports = {
    selectAllFilmes,
    selectFilmeById,
    selectFilmeByFiltro
};
