module.exports = function(app) {
    var AreaAzul = require('areaazul'),
        Configuracao = AreaAzul.models.configuracao;

    var configuracaoController = {
        index: function(req, res) {
            res.render("configuracao/index");
        },
        inserir: function(req, res){

            var configuracao = {
                tempo_limite: req.body.tempo_limite,
                tempo_maximo: req.body.tempo_maximo,
                tempo_tolerancia: req.body.tempo_tolerancia,
                valor_unitario: req.body.valor_unitario,
                comissao_credenciado: req.body.comissao_credenciado,
                comissao_revendedor: req.body.comissao_revendedor
            }

            Configuracao.cadastrar(configuracao, 
             function(result) {
                    console.log("Cadastrado com sucesso!!!");
                    res.redirect('/configuracao/index');
                },
                function(result) {
                    console.log("Erro ao salvar!!!");
                    res.redirect('/configuracao/index');
            
            })

        },
        listar: function(req, res){       
            console.log("Listar");
           Configuracao.listar(
             function(result){
                res.render("configuracao/listar", {lista: result.models});
                //console.log(result);
                return result;
             })
            },
    }
    return configuracaoController;
}