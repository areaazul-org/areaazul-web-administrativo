module.exports = function(app) {
    var AreaAzul = require('areaazul'),
        Configuracao = AreaAzul.models.configuracao;

    var configuracaoController = {
        index: function(req, res) {
            res.render("configuracao/cadastrar");
        },
        inserir: function(req, res){

            var configuracao = {
                tempo_limite_estacionamento: req.body.tempo_limite_estacionamento,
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
                return result;
             })
            },

        alterar: function(req, res){
            console.log("Id: "+req.params.id_configuracao);
            Configuracao.procurar({id_configuracao: req.params.id_configuracao},
            function(result){
                console.log("Resul:"+result);
                res.render("configuracao/formEditar", {value:result.attributes});
                return result;
            })

        },
        editar: function(req, res){
            console.log("req.params.id_configuracao"+req.params.id_configuracao);
            var configuracao = {
                id_configuracao: req.params.id_configuracao,
                tempo_limite: req.body.tempo_limite,
                tempo_maximo: req.body.tempo_maximo,
                tempo_tolerancia: req.body.tempo_tolerancia,
                valor_unitario: req.body.valor_unitario,
                comissao_credenciado: req.body.comissao_credenciado,
                comissao_revendedor: req.body.comissao_revendedor
            }

           Configuracao.editar(configuracao,
                function(result) {
                    console.log("Alterado com sucesso!!!");
                    res.redirect('/configuracao/listar');
                },
                function(result) {
                    console.log("Erro ao alterar!!!");
                    res.redirect('/formEditar/:id_configuracao');
                })
        },
        desativar: function(req, res){
            Configuracao.desativar({id_configuracao: req.params.id_configuracao, ativo : false},
                function(result) {
                    console.log(result);
                    console.log("Desativado com sucesso!!!");
                    res.redirect('/configuracao/listar');
                },
                function(result) {
                    console.log("Erro ao desativar!!!");
                    res.redirect('/configuracao/listar');
                })
        }

    }
    return configuracaoController;
}