module.exports = function (app) {
  const routesUtil = require('../routes/utils');
  const Estado = app.controllers.estado;

  app.get('/estado/listar', routesUtil.ensureAuthenticated, Estado.listar);
  app.get('/estado/index', routesUtil.ensureAuthenticated, Estado.index);
  app.post('/cadastrar_estado', routesUtil.ensureAuthenticated, Estado.inserir);
  app.get('/estado/formEditar/:id_estado', routesUtil.ensureAuthenticated, Estado.alterar);
  app.post('/estado/editar/:id_estado', routesUtil.ensureAuthenticated, Estado.editar);
  app.get('/estado/desativar/:id_estado', routesUtil.ensureAuthenticated, Estado.desativar);
};
