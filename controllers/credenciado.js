module.exports = function(app) {
     var AreaAzul = require('areaazul'),
        Credenciado = AreaAzul.models.credenciado;
    
    var credenciadoController = {
        index: function(req, res) {
            res.render("credenciado/index");
        },
        listar: function(req, res) {
            res.render("credenciado/listar");
        },
        pessoafisica: function(req, res) {
            res.render("credenciado/indexpf");
        },

        pessoajuridica: function(req, res) {
            res.render("credenciado/indexpj");
        },
        inserir: function(req, res){
            var credenciado = {
                    nome: req.body.nome,
                    email: req.body.email,
                    telefone: req.body.telefone,
                    cpf: req.body.cpf,
                    cnpj : req.body.cnpj,
                   // nome_fantasia : req.body.nome,
                    razao_social : req.body.razao_social,
                    contato : req.body.contato
                }

            Credenciado.cadastrar(credenciado,
                function(result) {
                    console.log("Cadastrado com sucesso!!!");
                    res.redirect('/credenciado');
                },
                function(result) {
                    console.log("Erro ao salvar!!!");
                    res.redirect('/credenciado');
                })

          },
         listarpf: function(req, res){       
            console.log("Passei aq.");
           Credenciado.listarpf(
             function(result){
                res.render("credenciado/listarpf", {lista: result.models});
                //console.log(result);
                return result;
             })
            },
        listarpj: function(req, res){       
           console.log("Passei aq.");
           Credenciado.listarpj(
             function(result){
                res.render("credenciado/listarpj", {lista: result.models});
                //console.log(result);
                return result;
             })
            },
        alterarpj: function(req, res){
            console.log(req);
            Credenciado.procurarpj({ id_credenciado: req.params.id_credenciado},
            function(result){
                res.render("credenciado/formEditarpj", {value:result.attributes});
                console.log(result.attributes);
                return result;
            })
        },
        alterarpf: function(req, res){
            console.log(req);
            Credenciado.procurarpf({ id_credenciado: req.params.id_credenciado},
            function(result){
                res.render("credenciado/formEditarpf", {value:result.attributes});
                console.log(result.attributes);
                return result;
            })
        },
        editarpf: function(req, res){
            var credenciado = {
                    id_credenciado: req.params.id_credenciado,
                    nome: req.body.nome,
                    email: req.body.email,
                    telefone: req.body.telefone,
                    cpf: req.body.cpf,
                    pessoa_id: req.body.pessoa_id,
                    id_pessoa_fisica: req.body.id_pessoa_fisica,
                    id_usuario: req.body.id_usuario
            }
            Credenciado.editar(credenciado,
                function(result) {
                    console.log("Alterado com sucesso!!!");
                    res.redirect('/credenciado/listarpf');
                },
                function(result) {
                    console.log("Erro ao alterar!!!");
                    res.redirect('/formEditarpf/:id_credenciado');
                })
        },
        editarpj: function(req, res){

            var credenciado = {
                    id_credenciado: req.params.id_credenciado,
                    nome: req.body.nome,
                    email: req.body.email,
                    telefone: req.body.telefone,
                    cnpj : req.body.cnpj,
                   // nome_fantasia : req.body.nome,
                    razao_social : req.body.razao_social,
                    contato : req.body.contato,
                    pessoa_id: req.body.pessoa_id,
                    id_pessoa_juridica: req.body.id_pessoa_juridica,
                    id_usuario: req.body.id_usuario
                }

            Credenciado.editar(credenciado,
                function(result) {
                    console.log("Alterado com sucesso!!!");
                    res.redirect('/credenciado/listarpj');
                },
                function(result) {
                    console.log("Erro ao alterar!!!");
                    res.redirect('/formEditarpj/:id_credenciado');
                })
        },

       desativarpf: function(req, res){
            Credenciado.desativarpf({id_credenciado: req.params.id_credenciado},
                function(result) {
                    console.log("Desativado com sucesso!!!");
                    res.redirect('/credenciado/listarpf');
                },
                function(result) {
                    console.log("Erro ao desativar!!!");
                    res.redirect('/credenciado/listarpf');
                })
        },

        desativarpj: function(req, res){
            Credenciado.desativarpj({id_credenciado: req.params.id_credenciado},
                function(result) {
                    console.log("Desativado com sucesso!!!");
                    res.redirect('/credenciado/listarpj');
                },
                function(result) {
                    console.log("Erro ao desativar!!!");
                    res.redirect('/credenciado/listarpf');
                })
        }

    }
    return credenciadoController;
}