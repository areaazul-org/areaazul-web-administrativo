module.exports = function(app) {

    var AreaAzul = require('areaazul'),
        Funcionario = AreaAzul.models.funcionario,
        PessoaFisica = AreaAzul.models.pessoafisica,
        Pessoa = AreaAzul.models.pessoa;
        app.locals.moment = require('moment');

    var funcionarioController = {        
        index: function(req, res) {
            res.render('funcionario/index');
        },
        inserir: function(req, res) {
            console.log(req.body.data_nascimento);

            var funcionario = {
                    nome: req.body.nome,
                    email: req.body.email,
                    telefone: req.body.telefone,
                    cpf: req.body.cpf,
                    data_nascimento: req.body.data_nascimento,
                    rg: req.body.rg,
                    sexo: req.body.sexo,
                    nome_usuario: req.body.nome_usuario
            }
            if(Funcionario.validate){
            Funcionario.cadastrar(funcionario,
                function(result) {
                    console.log("Cadastrado com sucesso!!!");
                    res.redirect('/funcionario/index');
                },
                function(result) {
                    console.log("Erro ao salvar!!!");
                    res.redirect('/funcionario/index');
                })
            }else{

            }
          },   
        listar: function(req, res){       
           var funcionario = Funcionario.listar(
             function(result){
                res.render("funcionario/listar", {lista: result.models});
                return result;
             })
            },
        alterar: function(req, res){
            Funcionario.procurar({id_funcionario: req.params.id_funcionario},
            function(result){
                res.render("funcionario/formEditar", {value:result.attributes});
                return result;
            })

        },
        editar: function(req, res){
            var funcionario = {
                    id_funcionario: req.params.id_funcionario,
                    nome: req.body.nome,
                    email: req.body.email,
                    telefone: req.body.telefone,
                    cpf: req.body.cpf,
                    data_nascimento: req.body.data_nascimento,
                    rg: req.body.rg,
                    sexo: req.body.sexo,
                    pessoa_id: req.body.pessoa_id,
                    id_pessoa_fisica: req.body.id_pessoa_fisica
            }

            Funcionario.editar(funcionario,
                function(result) {
                    console.log("Alterado com sucesso!!!");
                    res.redirect('/funcionario/listar');
                },
                function(result) {
                    console.log("Erro ao alterar!!!");
                    res.redirect('/formEditar/:id_funcionario');
                })
        },
        desativar: function(req, res){
            Funcionario.desativar({id_funcionario: req.params.id_funcionario},
                function(result) {
                    console.log(result);
                    console.log("Desativado com sucesso!!!");
                    res.redirect('/funcionario/listar');
                },
                function(result) {
                    console.log("Erro ao desativar!!!");
                    res.redirect('/funcionario/listar');
                })
        }
}
return funcionarioController;
}