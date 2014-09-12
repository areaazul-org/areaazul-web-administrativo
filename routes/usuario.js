module.exports = function(app) {
    var usuario = app.controllers.usuario;

    app.get('/usuario/listar', usuario.listar);
    app.get("/usuario/index", usuario.index)
    app.post('/cadastrar_usuario', usuario.inserir);
    app.get('/usuario/formEditar/:id_usuario', usuario.alterar);
    app.post('/usuario/editar/:id_usuario', usuario.editar);
  //  app.get('/usuario/desativar/:id_usuario', usuario.desativar);
}
