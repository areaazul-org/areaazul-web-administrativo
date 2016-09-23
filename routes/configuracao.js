module.exports = function(app) {
  var configuracao = app.controllers.configuracao;
  var routesUtil = require('../routes/utils');

  app.post('/configuracao/salvar', routesUtil.ensureAuthenticated, configuracao.alterar);
  app.get('/configuracao', routesUtil.ensureAuthenticated, configuracao.buscarConfiguracao);
};
