module.exports = function(app) {
	var fiscalizacao = app.controllers.fiscalizacao;
	var routesUtil = require('../routes/utils');

    app.get('/fiscalizacao/mapa', fiscalizacao.mapa);
    /*app.get('/fiscalizacao/listar', routesUtil.ensureAuthenticated, fiscalizacao.listar);*/
}
