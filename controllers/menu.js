module.exports = function(app){
	var menuController = {
		index: function(req, res){
			res.render('menu/index');
		}
	}
	return menuController;
}
