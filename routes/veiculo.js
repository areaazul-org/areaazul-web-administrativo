module.exports = function(app) {
    var veiculo = app.controllers.veiculo;

    app.get("/veiculo/index", veiculo.index);
    app.get('/veiculo/listar', veiculo.listar);
    app.post('/veiculo/cadastrar_veiculo', veiculo.inserir);
    app.get('/veiculo/formEditar/:id_veiculo', veiculo.alterar);
    app.post('/veiculo/editar/:id_veiculo', veiculo.editar);
    app.get('/veiculo/desativar/:id_veiculo', veiculo.desativar);
}