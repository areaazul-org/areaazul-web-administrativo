module.exports = function(app) {

    var AreaAzul = require('areaazul'),
        Usuario = AreaAzul.models.usuario,
        PessoaFisica = AreaAzul.models.pessoafisica,
        Pessoa = AreaAzul.models.pessoa;
        app.locals.moment = require('moment');

    var usuarioController = {        
        index: function(req, res) {
            res.render('usuario/index');
        },
        inserir: function(req, res) {
            console.log(req.body.data_nascimento);
            Usuario.cadastrar({
                    nome: req.body.nome,
                    email: req.body.email,
                    telefone: req.body.telefone,
                    cpf: req.body.cpf,
                    data_nascimento: req.body.data_nascimento,
                    rg: req.body.rg,
                    sexo: req.body.sexo
                },
                function(result) {
                    console.log("Cadastrado com sucesso!!!");
                    res.redirect('/usuario/index');
                },
                function(result) {
                    console.log("Erro ao salvar!!!");
                    res.redirect('/usuario/index');
                })

          },   
        listar: function(req, res){       
           var usuario = Usuario.listar(
             function(result){
                res.render("usuario/listar", {lista: result.models});
                console.log(result);
                return result;
             })
            },
        alterar: function(req, res){
            console.log(req);
        
            Usuario.procurar({ id_usuario: req.params.id_usuario},
            function(result){

                res.render("usuario/formEditar", {value:result.attributes});
                console.log(result.attributes);
                return result;
            })

        },
        editar: function(req, res){
            Usuario.editar({
                    id_usuario: req.params.id_usuario,
                    nome: req.body.nome,
                    email: req.body.email,
                    telefone: req.body.telefone,
                    cpf: req.body.cpf,
                    data_nascimento: req.body.data_nascimento,
                    rg: req.body.rg,
                    sexo: req.body.sexo,
                    pessoa_id: req.body.pessoa_id,
                    id_pessoa_fisica: req.body.id_pessoa_fisica
                },
                function(result) {
                    console.log("Alterado com sucesso!!!");
                    res.redirect('/usuario/listar');
                },
                function(result) {
                    console.log("Erro ao alterar!!!");
                    res.redirect('/formEditar/:id_usuario');
                })
        },
        desativar: function(req, res){
            Usuario.desativar({id_usuario: req.params.id_usuario},
                function(result) {
                    console.log("Desativado com sucesso!!!");
                    res.redirect('/usuario/listar');
                },
                function(result) {
                    console.log("Erro ao desativar!!!");
                    res.redirect('/usuario/listar');
                })
        }
}
return usuarioController;
}