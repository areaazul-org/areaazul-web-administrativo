module.exports = function (app) {
  var fiscalizacao = app.controllers.fiscalizacao;
  var routesUtil = require('../routes/utils');

  app.get('/fiscalizacao/mapa', routesUtil.ensureAuthenticated, fiscalizacao.mapa);
};
