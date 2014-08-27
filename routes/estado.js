module.exports = function(app) {
    var estado = app.controllers.estado;

    app.get('/estado/listar',estado.listar);
    app.get('/estado/index',estado.index);
    app.post('/cadastrar_estado',estado.inserir);
    app.get('/estado/formEditar/:id_estado',estado.alterar);
    app.post('/estado/editar/:id_estado',estado.editar);
    app.get('/estado/desativar/:id_estado',estado.desativar);
}
