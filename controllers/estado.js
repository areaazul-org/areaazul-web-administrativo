module.exports = function(app) {

    var AreaAzul = require('areaazul'),
        estado = AreaAzul.models.estado;

    var estadoController = {        
        index: function(req, res) {
            res.render('estado/index');
        },
        inserir: function(req, res) {
            estado.cadastrar({
                    nome: req.body.nome,
                    uf: req.body.uf,
                },
                function(result) {
                    console.log("Erro ao salvar!!!");
                    res.redirect('/estado/index');
                },
                function(result) {
                    console.log("Cadastrado com sucesso!!!");
                    res.redirect('/estado/index');
                })
          },   
         listar: function(req, res){       
           var est = new estado.listar(
             function(result){
                res.render("estado/listar", {lista: result.models});
                console.log(result);
                return result;
             })
            },

       alterar: function(req, res){
            console.log(req.params.id_estado);
        
            estado.procurar({id_estado: req.params.id_estado},
            function(result){

                res.render("estado/formEditar", {value:result.attributes});
                console.log(result.attributes);
                return result;
            })

        },

        editar: function(req, res){
               estado.editar({
                    id_estado: req.params.id_estado,
                    nome: req.body.nome,
                    uf: req.body.uf,
                    ativo: req.body.ativo
                },
                function(result) {
                    console.log("Erro ao alterar!!!");
                    res.redirect('/estado/listar');
                },
                function(result) {
                    console.log("Alterado com sucesso!!!");
                    res.redirect('/estado/listar');
                })
        },

        desativar: function(req, res){
            estado.desativar({id_estado: req.params.id_estado, ativo: 'false'},
                function(result) {
                    console.log("Desativado com sucesso!!!");
                    res.redirect('/estado/listar');
                },
                function(result) {
                    console.log("Erro ao desativar!!!");
                    res.redirect('/estado/listar');
                })
        }
}

return estadoController;
}