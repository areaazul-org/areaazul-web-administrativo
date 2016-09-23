const debug = require('debug')('areaazul:routes:util');

exports.ensureAuthenticated = function(req, res, next) {
 	debug("request", req);
  if (req.isAuthenticated()) {
    return next();
  }

  res.redirect('/login');
};
