module.exports = function() {
  const debug = require('debug')('areaazul:controller:configuracao');
  const AreaAzul = require('areaazul');
  const Configuracao = AreaAzul.facade.Configuracao;

  return {
    alterar: function(req, res) {
      Configuracao.alterar({
        valor_ativacao_reais: req.body.valor_ativacao_reais,
        tempo_tolerancia_minutos: req.body.tempo_tolerancia_minutos,
        franquia_minutos: req.body.franquia_minutos,
        ciclo_ativacao_minutos: req.body.ciclo_ativacao_minutos,
        ciclo_fiscalizacao_minutos: req.body.ciclo_fiscalizacao_minutos,
      })
        .then(function(configuracao) {
          console.log('configuracao');
          req.flash('success', 'Configurações alteradas com sucesso!');
          res.redirect('/configuracao');
        })
        .catch(function(err) {
          console.dir(err);
          req.flash('danger', 'Erro ao salvar!');
          res.redirect('/configuracao');
        })
    },

    buscarConfiguracao: function(req, res) {
      Configuracao.buscar()
        .then(function(result) {
          debug('buscarConfiguracao() success', req.flash('success'));
          debug('buscarConfiguracao() danger', req.flash('danger'));
          res.render('configuracao/cadastrar', {
            configuracao: result,
            messages: {
              info: req.flash('info'),
              danger: req.flash('danger'),
              warning: req.flash('warning'),
              success: req.flash('success')
            }
          });
        });

    },

  };
};
