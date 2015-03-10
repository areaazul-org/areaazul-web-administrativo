module.exports = function(app) {
    var AreaAzul = require('areaazul'),
        Fiscalizacao = AreaAzul.models.fiscalizacao;

    return {
        mapa: function(req, res) {
            Fiscalizacao.listar(undefined,
                function(collection) {
                    res.render('fiscalizacao/mapa',
                    {
                        fiscalizacoes: collection.toJSON()
                    });
                },
                function(err) {
                    res.render('fiscalizacao/mapa',
                    {
                        mensagem: "Erro ao obter fiscalizacoes: " + err,
                        fiscalizacoes: []
                    });
                });
        }
    }
}
