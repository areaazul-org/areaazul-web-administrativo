module.exports = function(app) {
    var funcionario = app.controllers.funcionario;
    var routesUtil = require('../routes/utils');

    app.get('/funcionario/listar', routesUtil.ensureAuthenticated, funcionario.listar);
    app.get("/funcionario/index", routesUtil.ensureAuthenticated, funcionario.index);
    app.post('/cadastrar_funcionario', routesUtil.ensureAuthenticated, funcionario.inserir);
    app.get('/funcionario/formEditar/:id_funcionario', routesUtil.ensureAuthenticated, funcionario.alterar);
    app.post('/funcionario/editar/:id_funcionario', routesUtil.ensureAuthenticated, funcionario.editar);
    app.get('/funcionario/desativar/:id_funcionario', routesUtil.ensureAuthenticated, funcionario.desativar);
}
