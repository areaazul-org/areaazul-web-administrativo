'use strict';

var express = require('express');
var load = require('express-load');
var path = require('path');
var favicon = require('static-favicon');
var logger = require('morgan');
var cookieParser = require('cookie-parser');
var bodyParser = require('body-parser');
var app = express();
var flash = require('connect-flash');
var passport = require('passport');
var LocalStrategy = require('passport-local');
var session = require('express-session');
var expressValidator = require('express-validator');
var AreaAzul = require('areaazul');

// View engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'jade');

app.use(favicon());
app.use(logger('dev'));
app.use(bodyParser.json());
app.use(bodyParser.urlencoded());
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));
app.use(session({ secret: 'keyboard cat' }));
app.use(cookieParser('keyboard cat'));
app.use(session({ key: 'sid', cookie: { maxAge: 60000 }}));
app.use(flash());
app.use(passport.initialize());
app.use(passport.session());
app.use(expressValidator());

passport.use(new LocalStrategy(
  function(username, password, done) {
    AreaAzul.models.UsuarioAdministrativo
      .autorizado(username, password)
      .then(function(user) {
        if (!user) { return done(null, false); }
        return done(null, user);
      })
      .catch(function(err) {
        if (err.authentication_event) {
          return done(null, false);
        }
        return done(err);
      });
  }
));

// Modulos - Modelo - Controler - Rotas
load('controllers').then('routes').into(app);

// Catch 404 and forward to error handler
app.use(function(req, res, next) {
  var err = new Error('Not Found');
  err.status = 404;
  next(err);
});

// Error handlers
app.use(function(req, res, next) {
  // Set a flash message by passing the key, followed by the value,
  // to req.flash().
  res.locals.messages = req.flash();
  res.redirect('/');
  next();
});

if (app.get('env') === 'development') {
  // Development error handler will print stacktrace
  app.use(function(err, req, res, next) {
    res.status(err.status || 500);
    res.render('error', {
      message: err.message,
      error: err,
    });
    next();
  });
} else {
  // Production error handler no stacktraces leaked to user
  app.use(function(err, req, res, next) {
  res.status(err.status || 500);
  res.render('error', {
    message: err.message,
    error: {},
  });
  next();
});
}

module.exports = app;
