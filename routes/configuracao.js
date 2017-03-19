module.exports = function(app) {
  const Configuracao = app.controllers.configuracao;
  const RoutesUtil = require('../routes/utils');

  app.post('/configuracao', RoutesUtil.ensureAuthenticated, Configuracao.alterar);
  app.get('/configuracao', RoutesUtil.ensureAuthenticated, Configuracao.buscarConfiguracao);
};
