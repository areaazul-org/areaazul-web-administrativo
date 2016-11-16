'use strict';

module.exports = function(app) {
  const passport = require('passport');

  return {
    index: function(req, res) {
      res.render('login/index');
    },
    home: function(req, res) {
      res.render('login/home', { value: user });
    },
    autenticar: function(req, res, next) {
      passport.authenticate('local', function(err, user) {
        if (err || !user) {
          return res.render('login', { error: 'true' });
        }
        req.logIn(user, function(err) {
          if (err) {
            return res.render('login', { error: 'true' });
          }
          if (user.primeiro_acesso == true) {
            req.session.user_id = user.id;
            return res.render('usuario/home', { value: user });
          }
          req.session.user_id = user.id;
          return res.redirect('/');
        });
      })(req, res, next);
    }
  };
};
