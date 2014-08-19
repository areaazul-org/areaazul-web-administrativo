module.exports = function(app) {
    var usuario = app.controllers.usuario;

    app.get('/listar', usuario.listar);
    app.get("/usuario", usuario.index)
    app.post('/cadastrar', usuario.inserir);
    app.get('/formEditar/:id_usuario', usuario.alterar);
    app.post('/editar/:id_usuario', usuario.editar);
    app.get('/desativar/:id_usuario', usuario.desativar);
}
