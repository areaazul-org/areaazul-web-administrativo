module.exports = function(app) {
    app.get('/fiscalizacao/mapa', app.controllers.fiscalizacao.mapa)
}
