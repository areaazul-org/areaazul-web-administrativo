module.exports = function(app) {
    var fiscal = app.controllers.fiscal;
	var routesUtil = require('../routes/utils');

    app.get('/fiscal/listar', routesUtil.ensureAuthenticated, fiscal.listar);
    app.get("/fiscal/index", routesUtil.ensureAuthenticated, fiscal.index)
    app.post('/cadastrar_fiscal', routesUtil.ensureAuthenticated, fiscal.inserir);
    app.get('/fiscal/formEditar/:id_fiscal', routesUtil.ensureAuthenticated, fiscal.alterar);
    app.post('/fiscal/editar/:id_fiscal', routesUtil.ensureAuthenticated, fiscal.editar);
    app.get('/fiscal/desativar/:id_fiscal', routesUtil.ensureAuthenticated, fiscal.desativar);
}
