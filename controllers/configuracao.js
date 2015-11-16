module.exports = function(app) {
    var AreaAzul = require('areaazul'),
        Configuracao = AreaAzul.models.Configuracao;

    var configuracaoController = {

        alterar: function(req, res){

            console.log("Req. .....");
            console.dir(req.body)
            Configuracao.alterar({
                valor_ativacao: req.body.valor_ativacao,
                tempo_tolerancia: req.body.tempo_tolerancia,
                franquia: req.body.franquia,
                ciclo_ativacao: req.body.ciclo_ativacao,
                ciclo_fiscalizacao: req.body.ciclo_fiscalizacao,
            })
            .then(function(configuracao){
                res.flash('info', 'Configurações alteradas com sucesso!');
                res.render("configuracao", {
                    message: res.flash('info')
                });
            })
            .catch(function(err){
                res.flash('info', 'Erro ao salvar!');
                res.render("configuracao", {
                    message: res.flash('info')
                });
            })
        },

        buscarConfiguracao: function(req, res){
            Configuracao.buscarConfiguracao()
            .then(function(result){
                   res.render('configuracao/cadastrar', {
                        value: result.attributes
                    });
            });

        },

    }
    return configuracaoController;
}