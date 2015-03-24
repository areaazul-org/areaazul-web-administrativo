module.exports = function(app) {
    var revendedor = app.controllers.revendedor;
    var routesUtil = require('../routes/utils');

    app.get('/revendedor/listar', routesUtil.ensureAuthenticated, revendedor.listar);
    app.post("/revendedor/cadastrar_revendedor", routesUtil.ensureAuthenticated, revendedor.inserir);
    app.get("/revendedor/index", routesUtil.ensureAuthenticated, revendedor.index);
 
    app.get("/revendedor/pj", routesUtil.ensureAuthenticated, revendedor.pessoajuridica);
    app.get('/revendedor/listarpj', routesUtil.ensureAuthenticated, revendedor.listarpj);
    app.post('/revendedor/editarpj/:id_revendedor', routesUtil.ensureAuthenticated,revendedor.editarpj);
  	app.get('/revendedor/desativarpj/:id_revendedor', routesUtil.ensureAuthenticated, revendedor.desativarpj);
    app.get('/revendedor/formEditarpj/:id_revendedor', routesUtil.ensureAuthenticated, revendedor.alterarpj);
    
    app.get("/revendedor/pf", routesUtil.ensureAuthenticated, revendedor.pessoafisica);
    app.get('/revendedor/formEditarpf/:id_revendedor', routesUtil.ensureAuthenticated, revendedor.alterarpf);
    app.get('/revendedor/listarpf', routesUtil.ensureAuthenticated, revendedor.listarpf);
    app.post('/revendedor/editarpf/:id_revendedor', routesUtil.ensureAuthenticated, revendedor.editarpf);
    app.get('/revendedor/desativarpf/:id_revendedor', routesUtil.ensureAuthenticated, revendedor.desativarpf);

    app.get('/revendedor/ativacao_revendedor', routesUtil.ensureAuthenticated, revendedor.ativacao);
    app.post('/revendedor/ativar', routesUtil.ensureAuthenticated, revendedor.ativar);
}