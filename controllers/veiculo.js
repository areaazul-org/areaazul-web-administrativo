const debug = require('debug')('areaazul:controllers:veiculo');
const AreaAzul = require('areaazul');
const Veiculo = AreaAzul.db.model('Veiculo');
const Estado = AreaAzul.db.model('Estado');

module.exports.index = function (req, res) {
  new Estado.listar(
    function (result) {
      res.render('veiculo/index', {lista: result.models});
      debug(result);
      return result;
    })
};

module.exports.inserir = function (req, res) {
  var vehicle = {
    estado_id: req.body.id_estado,
    placa: req.body.placa + req.body.number_placa,
    estado: req.body.estado,
    marca: req.body.marca,
    modelo: req.body.modelo,
    cor: req.body.cor,
    ano_fabricado: req.body.ano_fabricado,
    ano_modelo: req.body.ano_modelo,
    usuario_id: req.session.user_id
  };
  if (Veiculo.validate(vehicle) == true) {
    Veiculo.cadastrar(vehicle,
      function () {
        new Estado.listar(
          function (result) {
            req.flash('info', 'Veiculo já cadastrado!');
            res.render('veiculo/index', {lista: result.models, message: req.flash('info')});
            return result;
          });
      },
      function () {
        new Estado.listar(
          function (result) {
            req.flash('info', 'Salvo com sucesso!');
            res.render('veiculo/index', {lista: result.models, message: req.flash('info')});
            return result;
          });
      });
  } else {
    new Estado.listar(
      function (result) {
        req.flash('info', 'Erro ao salvar!!');
        debug('Campos Obrigatórios devem ser preenchidos!!!');
        res.render('veiculo/index', {value: req.body, lista: result.models, message: req.flash('info')});
        return result;
      });
  }
};

module.exports.listar = function (req, res) {
  var veiculo = Veiculo.listar(
    function (result) {
      res.render('veiculo/listar', {lista: result.models});
      debug(result);
      return result;
    })

};

module.exports.alterar = function (req, res) {
  debug(req.params.id_veiculo);
  Veiculo.procurar({id_veiculo: req.params.id_veiculo},
    function () {
      new Estado.listar(
        function (result) {
          debug('Atributos: ' + result.attributes);
          res.render('veiculo/formEditar', {value: result.attributes, lista: result.attributes});
          return result;
        });

    })
};

module.exports.editar = function (req, res) {
  veiculo.editar({
      id_veiculo: req.params.id_veiculo,
      estado_id: req.body.id_estado,
      placa: req.body.placa,
      estado: req.body.estado,
      marca: req.body.marca,
      modelo: req.body.modelo,
      cor: req.body.cor,
      ano_fabricado: req.body.ano_fabricado,
      ano_modelo: req.body.ano_modelo
    },
    function () {
      debug('Erro ao alterar!!!');
      res.redirect('/veiculo/listar');
    },
    function () {
      debug('Alterado com sucesso!!!');
      res.redirect('/veiculo/listar');
    })
};

module.exports.desativar = function (req, res) {
  Veiculo.desativar({id_veiculo: req.params.id_veiculo, ativo: 'false'},
    function () {
      debug('Desativado com sucesso!!!');
      res.redirect('/veiculo/listar');
    },
    function () {
      debug('Erro ao desativar!!!');
      res.redirect('/veiculo/listar');
    })
};
