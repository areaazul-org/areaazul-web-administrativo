'use strict';

var passport = require('passport');
var areaazul = require('areaazul');

module.exports = function(app) {
  return {
    index: function(req, res) {
      res.render('login/index');
    },
    home: function(req, res) {
      res.render('login/home', {value: user.attributes});
    },
    autenticar: function(req, res, next) {
      passport.authenticate('local', function(err, user) {
        console.log('---err');
        console.dir(err);
        console.log('---user');
        console.dir(user);
        console.log('---');
        if (err || !user) {
          console.log('Login1');
          return res.render('login', {
            error: 'true',
          });
        }
        req.logIn(user, function(err) {
          if (err) {
            return res.render('login', {
              error: 'true',
            });
          }
          if (user.primeiro_acesso == true) {
            req.session.user_id = user.id_usuario;
            return res.render('usuario/home', {value: user});
          }
          req.session.user_id = user.id_usuario;
          return res.redirect('/');
        });
      })(req, res, next);
    },
  };
};
