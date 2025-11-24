module.exports = (app) => {
    app.get("/getnoticias", async (req, res) => {
        await app.dbClient.connect();
        const nome = req.params.nome
        const users = await app.dbClient.db('portalnoticias')
            .collection('noticias')
            .find()
            .toArray();
        res.json(users);
    })
}