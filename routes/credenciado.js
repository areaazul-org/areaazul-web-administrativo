module.exports = function(app) {
    var credenciado = app.controllers.credenciado;
    app.get('/credenciado/listar', credenciado.listar);
    app.post("/credenciado/cadastrar_credenciado", credenciado.inserir);
    app.get("/credenciado/index", credenciado.index);
 
    app.get("/credenciado/pj", credenciado.pessoajuridica);
    app.get('/credenciado/listarpj', credenciado.listarpj);
    app.post('/credenciado/editarpj/:id_credenciado', credenciado.editarpj);
  	app.get('/credenciado/desativarpj/:id_credenciado', credenciado.desativarpj);
    app.get('/credenciado/formEditarpj/:id_credenciado', credenciado.alterarpj);
    
    app.get("/credenciado/pf", credenciado.pessoafisica);
    app.get('/credenciado/formEditarpf/:id_credenciado', credenciado.alterarpf);
    app.get('/credenciado/listarpf', credenciado.listarpf);
    app.post('/credenciado/editarpf/:id_credenciado', credenciado.editarpf);
    app.get('/credenciado/desativarpf/:id_credenciado', credenciado.desativarpf);
}