'use strict';

const AreaAzul = require('@areaazul/api');

const express = require('express');
const consign = require('consign');
const path = require('path');
const favicon = require('serve-favicon');
const logger = require('morgan');
const bodyParser = require('body-parser');
const errorHandler = require('errorhandler');
const session = require('express-session');
const KnexSessionStore = require('connect-session-knex')(session);
const store = new KnexSessionStore({ knex: AreaAzul._internals.Bookshelf.knex });

const app = express();
const flash = require('connect-flash');

const passport = require('passport');
require('./authentication')(passport);

const expressValidator = require('express-validator');

// View engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'pug');

const webSecret = process.env.AREAAZUL_WEB_SECRET || '4r344zu1';

app.get('/robots.txt', (req, res) => {
  res.type('text/plain');
  res.send('User-agent: *\nDisallow: /');
});

app.use(favicon(__dirname + '/public/favicon.ico'));
app.use(logger('dev'));
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));
app.use((req, res, next) => {
  res.cookie('api-endpoint', process.env.AREAAZUL_API_ENDPOINT);
  next();
});
app.use(session({
  secret: webSecret,
  name: 'areaazul-web-adm',
  resave: true,
  saveUninitialized: true,
  cookie: {
    maxAge: 60 * 60 * 1000 // 60 minutos
  },
  store: store
}));
app.use(flash());
app.use(passport.initialize());
app.use(passport.session());
app.use(expressValidator());

// Modulos - Modelo - Controller - Rotas
consign()
  .include('controllers')
  .then('routes')
  .into(app);

if (app.get('env') === 'development') {
  app.use(errorHandler());
} else {
  // Production error handler no stack traces leaked to user
  app.use(function(err, req, res, next) {
    res.status(err.status || 500);
    res.render('error', {
      message: err.message,
      error: {}
    });
    next();
  });
}

module.exports = app;
