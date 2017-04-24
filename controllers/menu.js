module.exports.index = function(req, res) {
  res.render('menu/index', {
    messages: {
      info: req.flash('info'),
      danger: req.flash('danger'),
      warning: req.flash('warning'),
      success: req.flash('success')
    }
  });
};

module.exports.usuario = function(req, res) {
  res.render('menu/menu_usuario');
};

module.exports.estado = function(req, res) {
  res.render('menu/menu_estado');
};

module.exports.veiculo = function(req, res) {
  res.render('menu/menu_veiculo');
};

module.exports.revendedor = function(req, res) {
  res.render('menu/menu_revendedor');
};

module.exports.credenciado = function(req, res) {
  res.render('menu/menu_credenciado');
};

module.exports.fiscal = function(req, res) {
  res.render('menu/menu_fiscal');
};

module.exports.funcionario = function(req, res) {
  res.render('menu/menu_funcionario');
};

module.exports.menuprincipal = function(req, res) {
  res.render('menu/menu_principal');
};

module.exports.fiscalizacao = function(req, res) {
  res.render('/fiscalizacao/mapa');
};

module.exports.menu_administrativo = function(req, res) {
  res.render('menu/menu_administrativo');
};
