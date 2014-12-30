module.exports = function(app) {
    var estado = app.controllers.estado;
    var routesUtil = require('../routes/utils');

    app.get('/estado/listar', routesUtil.ensureAuthenticated, estado.listar);
    app.get('/estado/index', routesUtil.ensureAuthenticated, estado.index);
    app.post('/cadastrar_estado', routesUtil.ensureAuthenticated, estado.inserir);
    app.get('/estado/formEditar/:id_estado', routesUtil.ensureAuthenticated, estado.alterar);
    app.post('/estado/editar/:id_estado', routesUtil.ensureAuthenticated, estado.editar);
    app.get('/estado/desativar/:id_estado', routesUtil.ensureAuthenticated, estado.desativar);
}
