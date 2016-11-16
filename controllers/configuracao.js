module.exports = function(app) {
  const AreaAzul = require('areaazul');
  const Configuracao = AreaAzul.facade.Configuracao;

  return {
    alterar: function(req, res) {
      Configuracao.alterar({
        valor_ativacao: req.body.valor_ativacao,
        tempo_tolerancia: req.body.tempo_tolerancia,
        franquia: req.body.franquia,
        ciclo_ativacao: req.body.ciclo_ativacao,
        ciclo_fiscalizacao: req.body.ciclo_fiscalizacao,
      })
        .then(function(configuracao) {
          console.log('configuracao');
          req.flash('info', 'Configurações alteradas com sucesso!');
          res.redirect('/configuracao/');
        })
        .catch(function(err) {
          console.dir(err);
          req.flash('info', 'Erro ao salvar!');
          res.redirect('/configuracao/');
        })
    },

    buscarConfiguracao: function(req, res) {
      Configuracao.buscar()
        .then(function(result) {
          res.render('configuracao/cadastrar', {
            value: result.attributes
          });
        });

    },

  };
}
