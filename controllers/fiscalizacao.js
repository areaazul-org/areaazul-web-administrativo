'use strict';

module.exports = function() {
  const AreaAzul = require('areaazul');
  const Veiculo = AreaAzul.facade.Veiculo;
  const Ativacoes = AreaAzul.facade.Ativacao;

  return {
    mapa: function(req, res) {
      Veiculo.listar(
        function(result) {
          res.render('fiscalizacao/mapa', { lista: result });

          return result;
        })


    }
  };

};
