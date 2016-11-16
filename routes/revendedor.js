module.exports = function(app) {
  const revendedor = app.controllers.revendedor;
  const routesUtil = require('../routes/utils');

  app.get('/revendedor/creditos', routesUtil.ensureAuthenticated, revendedor.creditos);
  app.post('/revendedor/creditos', routesUtil.ensureAuthenticated, revendedor.salvarCreditos);
};
