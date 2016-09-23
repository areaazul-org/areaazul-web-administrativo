#!/usr/bin/env node
var debug = require('debug')('areaazul');
var app = require('../app');

app.set('port', process.env.AREAAZUL_WEB_ADM_PORT || 18320);

var server = app.listen(app.get('port'), 'localhost', function() {
    debug('Express server listening on port ' + server.address().port);
});
