module.exports = function(app){
	var menuController = {
		index: function(req, res){
			res.render('menu/index');
		},
		usuario: function(req, res){
			res.render('menu/menu_usuario');
		},
		estado: function(req, res){
			res.render('menu/menu_estado');
		},
		veiculo: function(req, res){
			res.render('menu/menu_veiculo');
		},
		revendedor: function(req, res){
			res.render('menu/menu_revendedor');
		},
		credenciado: function(req, res){
			res.render('menu/menu_credenciado');
		},
		fiscal: function(req, res){
			res.render('menu/menu_fiscal');
		},
		funcionario: function(req, res){
			res.render('menu/menu_funcionario');
		},
		configuracao: function(req, res){
			res.render('menu/menu_configuracao');
		},
		menuprincipal: function(req, res){
			res.render('menu/menu_principal');
		},
		fiscalizacao: function(req, res){
			res.render('/fiscalizao/mapa');
		},
		menu_administrativo: function(req, res){
			res.render('menu/menu_administrativo');
		}

	}
	return menuController;
}
