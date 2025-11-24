module.exports = (app) => {
    app.post('/postnoticias', async (req, res) => {
        try {
            const conteudonoticia = req.body.conteudonoticia
            const titulonoticia = req.body.titulonoticia
            const tiponoticia = req.body.tiponoticia
            await app.dbClient.connect();
            const resultado = await app.dbClient.db('portalnoticias')
                .collection('noticias')
                .insertOne({ conteudonoticia: conteudonoticia, titulonoticia: titulonoticia, datahoracadastro: new Date(), tiponoticia: tiponoticia })
            res.status(200).send('Dados Gravados')
        } catch (error) {
            res.status(400).send('Erro ao Gravar: ' + error)
        }
    })
}