module.exports = function(app) {
    var configuracao = app.controllers.configuracao;
    var routesUtil = require('../routes/utils');

    app.post("/configuracao/salvar", configuracao.alterar);
    app.get("/configuracao", configuracao.buscarConfiguracao);
    
}