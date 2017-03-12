module.exports = function (app) {
  const login = app.controllers.login;

  app.get('/login', login.index);
  app.post('/login', login.autenticar);
};
