module.exports = function(app) {
    var usuario = app.controllers.usuario;
    var routesUtil = require('../routes/utils');

    app.get('/usuario/listar', routesUtil.ensureAuthenticated, usuario.listar);
    app.get("/usuario/index", usuario.index)
    app.post('/cadastrar_usuario', usuario.inserir);
    app.get('/usuario/formEditar/:id_usuario', routesUtil.ensureAuthenticated, usuario.alterar);
    app.post('/usuario/editar/:id_usuario', routesUtil.ensureAuthenticated, usuario.editar);
    app.get('/usuario/desativar/:id_usuario', routesUtil.ensureAuthenticated, usuario.desativar);
    app.post('/usuario/alteracao_senha/:id_usuario', routesUtil.ensureAuthenticated, usuario.alterarSenha);
}
