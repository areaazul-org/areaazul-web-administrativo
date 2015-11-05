'use strict';

module.exports = function() {
	var AreaAzul = require('areaazul'),
        Veiculo = AreaAzul.collections.Veiculos,
        Ativacoes = AreaAzul.collections.Ativacoes;

    return {
        mapa: function(req, res) {
           /* res.render('fiscalizacao/mapa');*/
           Veiculo.listar(
             function(result){
                res.render("fiscalizacao/mapa", {lista: result});
                
                return result;
             })


        },
    };

};
