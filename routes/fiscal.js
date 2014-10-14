module.exports = function(app) {
    var fiscal = app.controllers.fiscal;

    app.get('/fiscal/listar', fiscal.listar);
    app.get("/fiscal/index", fiscal.index)
    app.post('/cadastrar_fiscal', fiscal.inserir);
    app.get('/fiscal/formEditar/:id_fiscal', fiscal.alterar);
    app.post('/fiscal/editar/:id_fiscal', fiscal.editar);
    app.get('/fiscal/desativar/:id_fiscal', fiscal.desativar);
}
