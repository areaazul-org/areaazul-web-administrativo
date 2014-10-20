module.exports = function(app) {
    var funcionario = app.controllers.funcionario;

    app.get('/funcionario/listar', funcionario.listar);
    app.get("/funcionario/index", funcionario.index);
    app.post('/cadastrar_funcionario', funcionario.inserir);
    app.get('/funcionario/formEditar/:id_funcionario', funcionario.alterar);
    app.post('/funcionario/editar/:id_funcionario', funcionario.editar);
    app.get('/funcionario/desativar/:id_funcionario', funcionario.desativar);
}
