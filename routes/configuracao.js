module.exports = function(app) {
    var configuracao = app.controllers.configuracao;
    var routesUtil = require('../routes/utils');

    app.get('/configuracao/listar', routesUtil.ensureAuthenticated, configuracao.listar);
    app.get("/configuracao/index", routesUtil.ensureAuthenticated, configuracao.index);
    app.post("/configuracao/cadastrar_configuracao", routesUtil.ensureAuthenticated, configuracao.inserir);
    app.get('/configuracao/formEditar/:id_configuracao', routesUtil.ensureAuthenticated, configuracao.alterar);
    app.post('/configuracao/editar/:id_configuracao', routesUtil.ensureAuthenticated, configuracao.editar);
    app.get('/configuracao/desativar/:id_configuracao', routesUtil.ensureAuthenticated, configuracao.desativar);
}