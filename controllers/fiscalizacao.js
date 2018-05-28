'use strict';

module.exports = function() {
  const AreaAzul = require('@areaazul/api');
  const Veiculo = AreaAzul.facade.Veiculo;
  const Ativacoes = AreaAzul.facade.Ativacao;

  return {
    mapa: function(req, res) {
      Veiculo
        .listar()
        .then(result => {
          res.render('fiscalizacao/mapa', { lista: result });

          return result;
        });
    }
  };

};
