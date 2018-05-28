module.exports = function(app) {
  const AreaAzul = require('@areaazul/api');
  const Revendedor = AreaAzul.facade.Revendedor;
  const routesUtil = require('../routes/utils');



  app.get('/revendedor/creditos', routesUtil.ensureAuthenticated, function(req, res) {
    res.render('revendedor/creditos', {
      compra: req.body,
      messages: {
        info: req.flash('info'),
        danger: req.flash('danger'),
        warning: req.flash('warning'),
        success: req.flash('success')
      }
    });
  });



  app.post('/revendedor/creditos', routesUtil.ensureAuthenticated, function(req, res) {
    Revendedor
      .comprarCreditos(req.body)
      .then(() => {
        req.flash('info', 'Créditos vendidos com sucesso');
        res.redirect('/revendedor/creditos');
      })
      .catch(e => {
        AreaAzul.log.error('POST /revendedor/creditos error', { error: e });
        res.status(500).end();
      });
  });
};
