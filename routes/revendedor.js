module.exports = function(app) {
  const AreaAzul = require('areaazul');
  const Revendedor = AreaAzul.facade.Revendedor;
  const routesUtil = require('../routes/utils');

  app.get('/revendedor/creditos', routesUtil.ensureAuthenticated, function(req, res) {
    res.render('revendedor/creditos', { compra: {} });
  });
  app.post('/revendedor/creditos', routesUtil.ensureAuthenticated, function(req, res) {
    Revendedor
      .comprarCreditos(req.body)
      .then(() => {
        res.redirect('/revendedor/creditos');
      })
      .catch(e => {
        AreaAzul.log.error('POST /revendedor/creditos error', { error: e });
        res.status(500).end();
      });
  });
};
