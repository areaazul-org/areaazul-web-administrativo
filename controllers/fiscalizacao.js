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
                console.dir(result.models);
                res.render("fiscalizacao/mapa", {lista: result.models});
                
                return result;
             })


        },
    };

};
