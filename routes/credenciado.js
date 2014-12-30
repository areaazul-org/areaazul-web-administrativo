module.exports = function(app) {
    var credenciado = app.controllers.credenciado;
    var routesUtil = require('../routes/utils');
    
    app.get('/credenciado/listar', routesUtil.ensureAuthenticated, credenciado.listar);
    app.post("/credenciado/cadastrar_credenciado", routesUtil.ensureAuthenticated, credenciado.inserir);
    app.get("/credenciado/index", routesUtil.ensureAuthenticated, credenciado.index);
 
    app.get("/credenciado/pj", routesUtil.ensureAuthenticated, credenciado.pessoajuridica);
    app.get('/credenciado/listarpj', routesUtil.ensureAuthenticated, credenciado.listarpj);
    app.post('/credenciado/editarpj/:id_credenciado', routesUtil.ensureAuthenticated, credenciado.editarpj);
  	app.get('/credenciado/desativarpj/:id_credenciado',routesUtil.ensureAuthenticated, credenciado.desativarpj);
    app.get('/credenciado/formEditarpj/:id_credenciado', routesUtil.ensureAuthenticated, credenciado.alterarpj);
    
    app.get("/credenciado/pf", routesUtil.ensureAuthenticated, credenciado.pessoafisica);
    app.get('/credenciado/formEditarpf/:id_credenciado', routesUtil.ensureAuthenticated, credenciado.alterarpf);
    app.get('/credenciado/listarpf', routesUtil.ensureAuthenticated, credenciado.listarpf);
    app.post('/credenciado/editarpf/:id_credenciado', routesUtil.ensureAuthenticated, credenciado.editarpf);
    app.get('/credenciado/desativarpf/:id_credenciado', routesUtil.ensureAuthenticated, credenciado.desativarpf);
}