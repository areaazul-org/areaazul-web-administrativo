module.exports = function(app) {
  const debug = require('debug')('areaazul:routes:configuracao');
  const AreaAzul = require('@areaazul/api');
  const Configuracao = AreaAzul.facade.Configuracao;
  const RoutesUtil = require('../routes/utils');



  app.post('/configuracao', RoutesUtil.ensureAuthenticated, function(req, res) {
    Configuracao.alterar({
      cidade_id: req.body.cidade_id,
      valor_ativacao_reais: req.body.valor_ativacao_reais,
      tempo_tolerancia_minutos: req.body.tempo_tolerancia_minutos,
      franquia_minutos: req.body.franquia_minutos,
      ciclo_ativacao_minutos: req.body.ciclo_ativacao_minutos,
      ciclo_fiscalizacao_minutos: req.body.ciclo_fiscalizacao_minutos,
      parametros: {
        fuso_horario: req.body['parametros.fuso_horario'],
        mapa: {
          latitude: req.body['parametros.mapa.latitude'],
          longitude: req.body['parametros.mapa.longitude'],
          zoom: req.body['parametros.mapa.zoom']
        }
      }
    })
      .then(function(configuracao) {
        debug('configuracao alterada', { configuracao: configuracao });
        req.flash('success', 'Configurações alteradas com sucesso!');
        res.redirect('/configuracao');
      })
      .catch(function(err) {
        debug('erro alterando configuração', { err: err });
        req.flash('danger', 'Erro ao salvar!');
        res.redirect('/configuracao');
      });
  });



  app.get('/configuracao', RoutesUtil.ensureAuthenticated, function(req, res) {
    Configuracao.buscar()
      .then(function(configuracao) {
        res.render('configuracao', {
          configuracao: configuracao,
          messages: {
            info: req.flash('info'),
            danger: req.flash('danger'),
            warning: req.flash('warning'),
            success: req.flash('success')
          }
        });
      })
      .catch(function(err) {
        debug('erro buscando configuração', { err: err });
        res.status(500).end();
      });
  });



};
