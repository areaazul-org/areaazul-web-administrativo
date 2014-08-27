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
		}

	}
	return menuController;
}
