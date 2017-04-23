module.exports = function(app) {

  const passport = require('passport');



  app.get('/login', function(req, res) {
    res.render('login', {
      messages: {
        info: req.flash('info'),
        danger: req.flash('danger'),
        warning: req.flash('warning'),
        success: req.flash('success')
      }
    });
  });



  app.post('/login', function(req, res, next) {
    passport.authenticate('local', function(err, user) {
      if (err || !user) {
        return res.render('login', { error: 'true' });
      }
      req.logIn(user, function(err) {
        if (err) {
          return res.render('login', { error: 'true' });
        }
        if (user.primeiro_acesso) {
          req.session.user_id = user.id;
          return res.render('usuario/home', { value: user });
        }
        req.session.user_id = user.id;
        return res.redirect('/');
      });
    })(req, res, next);
  });



  app.get('/logout', function(req, res) {
    req.logout();
    req.flash('info', 'Sessão encerrada com sucesso.');
    res.redirect('/');
  });
};
