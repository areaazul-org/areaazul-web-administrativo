const debug = require('debug')('areaazul:controllers:usuario');
const AreaAzul = require('areaazul');
const Usuario = AreaAzul.db.model('Usuario');
const PessoaFisica = AreaAzul.db.model('PessoaFisica');

module.exports.index = function (req, res) {
  res.render('usuario/index');
};

module.exports.inserir = function (req, res) {
  var usuario = {
    nome: req.body.nome,
    email: req.body.email,
    telefone: req.body.telefone,
    cpf: req.body.cpf,
    data_nascimento: req.body.data_nascimento,
    rg: req.body.rg,
    sexo: req.body.sexo
  };

  var arr = Usuario.validate(usuario);

  if (arr.length == 0) {
    PessoaFisica.CPFnovo(usuario, function () {
      Usuario.cadastrar(usuario,
        function () {
          req.flash('info', 'Salvo com sucesso!');
          res.render('usuario', {message: req.flash('info')});
        },
        function () {
          req.flash('info', 'Erro ao salvar!');
          res.render('usuario', {message: req.flash('info')});
        });
    }, function () {
      req.flash('info', 'CPF já cadastrado!');
      res.render('usuario', {message: req.flash('info')});
    });
  } else {
    for (var i = 0; i < arr.length; i++)
      req.flash('info', arr[i].problem);
    res.render('usuario', {message: req.flash('info')});

  }
};

module.exports.listar = function (req, res) {
  var usuario = Usuario.listar(
    function (result) {
      res.render('usuario/listar', {lista: result.models});
    })
};

module.exports.alterar = function (req, res) {
  Usuario.procurar({id_usuario: req.params.id_usuario},
    function (result) {
      res.render('usuario/formEditar', {value: result.attributes});
    })

};

module.exports.editar = function (req, res) {
  var usuario = {
    id_usuario: req.params.id_usuario,
    nome: req.body.nome,
    email: req.body.email,
    telefone: req.body.telefone,
    cpf: req.body.cpf,
    data_nascimento: req.body.data_nascimento,
    rg: req.body.rg,
    sexo: req.body.sexo,
    pessoa_id: req.body.pessoa_id,
    id_pessoa_fisica: req.body.id_pessoa_fisica
  };
  var arr = Usuario.validate(usuario);
  if (arr.length == 0) {
    Usuario.editar(usuario,
      function () {
        debug('Alterado com sucesso!');
        res.redirect('/usuario/listar');
      },
      function () {
        debug('Erro ao alterar!');
        res.redirect('/usuario/listar');
      })
  } else {
    for (var i = 0; i < arr.length; i++)
      req.flash('info', arr[i].problem);

    res.render('usuario/formEditar', {value: req.body, message: req.flash('info')});

  }
};

module.exports.desativar = function (req, res) {
  Usuario.desativar({id_usuario: req.params.id_usuario},
    function () {
      debug('Desativado com sucesso!');
      res.redirect('/usuario/listar');
    },
    function () {
      debug('Erro ao desativar!');
      res.redirect('/usuario/listar');
    })
};

module.exports.alterarSenha = function (req, res) {
  var usuario = {
    id_usuario: req.body.id_usuario,
    login: req.body.login,
    senha: req.body.senha,
    nova_senha: req.body.nova_senha,
    conf_senha: req.body.conf_senha
  };

  var arr = Usuario.validarSenha(usuario);
  if (arr.length == 0) {
    Usuario.alterarSenha(usuario,
      function () {
        req.flash('info', 'Alterado com sucesso!');
        debug('Alterado com sucesso!');
        res.redirect('/');
      },
      function (result) {
        req.flash('info', 'Erro ao alterar!');
        debug('Erro ao alterar!');
        res.render('usuario/home', {value: result.attributes, message: req.flash('info')});
      });
  } else {
    for (var i = 0; i < arr.length; i++)
      req.flash('info', arr[i].problem);
    res.render('usuario/home', {value: req.body, message: req.flash('info')});
  }
};
