module.exports = function(app) {
  const menu = app.controllers.menu;
  const routesUtil = require('../routes/utils');

  app.get('/', routesUtil.ensureAuthenticated, menu.index);
  app.get('/usuario', routesUtil.ensureAuthenticated, menu.usuario);
  app.get('/estado', routesUtil.ensureAuthenticated, menu.estado);
  app.get('/veiculo', routesUtil.ensureAuthenticated, menu.veiculo);
  app.get('/revendedor', routesUtil.ensureAuthenticated, menu.revendedor);
  app.get('/credenciado', routesUtil.ensureAuthenticated, menu.credenciado);
  app.get('/funcionario', routesUtil.ensureAuthenticated, menu.funcionario);
  app.get('/fiscal', routesUtil.ensureAuthenticated, menu.fiscal);
  app.get('/menu_principal', routesUtil.ensureAuthenticated, menu.menuprincipal);
  app.get('/fiscalizacao/mapa', routesUtil.ensureAuthenticated, menu.fiscalizacao);
  app.get('/menu_administrativo', routesUtil.ensureAuthenticated, menu.menu_administrativo);
};
