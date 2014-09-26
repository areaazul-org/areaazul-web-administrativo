module.exports = function(app) {
    var revendedor = app.controllers.revendedor;
    app.get('/revendedor/listar', revendedor.listar);
    app.post("/revendedor/cadastrar_revendedor", revendedor.inserir);
    app.get("/revendedor/index", revendedor.index);
 
    app.get("/revendedor/pj", revendedor.pessoajuridica);
    app.get('/revendedor/listarpj', revendedor.listarpj);
    app.post('/revendedor/editarpj/:id_revendedor', revendedor.editarpj);
  	app.get('/revendedor/desativarpj/:id_revendedor', revendedor.desativarpj);
    app.get('/revendedor/formEditarpj/:id_revendedor', revendedor.alterarpj);
    
    app.get("/revendedor/pf", revendedor.pessoafisica);
    app.get('/revendedor/formEditarpf/:id_revendedor', revendedor.alterarpf);
    app.get('/revendedor/listarpf', revendedor.listarpf);
    app.post('/revendedor/editarpf/:id_revendedor', revendedor.editarpf);
    app.get('/revendedor/desativarpf/:id_revendedor', revendedor.desativarpf);
}