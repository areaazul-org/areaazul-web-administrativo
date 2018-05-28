'use strict';

const AreaAzul = require('@areaazul/api');
const UsuarioAdministrativo = AreaAzul.facade.UsuarioAdministrativo;
const BusinessException = AreaAzul.BusinessException;
const LocalStrategy = require('passport-local').Strategy;

module.exports = function(passport) {
  passport.serializeUser(function(user, done) {
    done(null, user.id);
  });

  passport.deserializeUser(function(id, done) {
    UsuarioAdministrativo
      .buscarPorId(id)
      .then(function(ua) {
        done(null, ua);
      })
      .catch(function(err) {
        done(err, null);
      });
  });

  passport.use(new LocalStrategy(
    {
      usernameField: 'login',
      passwordField: 'senha',
      session: true
    },
    function(username, password, done) {
      UsuarioAdministrativo
        .autentico(username, password)
        .then(function(user) {
          if (!user) { return done(null, false); }
          return done(null, user);
        })
        .catch(BusinessException, () => done(null, false))
        .catch(err => done(err));
    }
  ));
};
