module.exports = function(app) {
    var AreaAzul = require('areaazul'),
        Configuracao = AreaAzul.db.model('Configuracao');

    var configuracaoController = {

        alterar: function(req, res){
            Configuracao.alterar({
                valor_ativacao: req.body.valor_ativacao,
                tempo_tolerancia: req.body.tempo_tolerancia,
                franquia: req.body.franquia,
                ciclo_ativacao: req.body.ciclo_ativacao,
                ciclo_fiscalizacao: req.body.ciclo_fiscalizacao,
            })
            .then(function(configuracao){
                console.log("configuracao");
                req.flash('info', 'Configurações alteradas com sucesso!');
             /*   res.render("configuracao", {
                    message: res.flash('info')
                });*/
            res.redirect('/configuracao/');
            })
            .catch(function(err){
                console.log("Err");
                console.dir(err);
                req.flash('info', 'Erro ao salvar!');
              /*  res.render("configuracao", {
                    message: res.flash('info')
                });*/
            res.redirect('/configuracao/');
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
