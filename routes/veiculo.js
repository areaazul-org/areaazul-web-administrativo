module.exports = function(app) {
    var veiculo = app.controllers.veiculo;
	var routesUtil = require('../routes/utils');

    app.get("/veiculo/index", routesUtil.ensureAuthenticated, veiculo.index);
    app.get('/veiculo/listar', routesUtil.ensureAuthenticated, veiculo.listar);
    app.post('/veiculo/cadastrar_veiculo', routesUtil.ensureAuthenticated, veiculo.inserir);
    app.get('/veiculo/formEditar/:id_veiculo', routesUtil.ensureAuthenticated, veiculo.alterar);
    app.post('/veiculo/editar/:id_veiculo', routesUtil.ensureAuthenticated, veiculo.editar);
    app.get('/veiculo/desativar/:id_veiculo', routesUtil.ensureAuthenticated, veiculo.desativar);
}