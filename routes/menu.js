module.exports = function(app){
	var menu = app.controllers.menu;
	app.get("/", menu.index);
	app.get("/usuario", menu.usuario);
	app.get("/estado", menu.estado);
	app.get("/veiculo", menu.veiculo);
	app.get("/revendedor", menu.revendedor);
	app.get("/credenciado", menu.credenciado);
	app.get("/funcionario", menu.funcionario);
	app.get("/fiscal", menu.fiscal);
}