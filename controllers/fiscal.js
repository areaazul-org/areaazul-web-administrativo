module.exports = function(app) {

    var AreaAzul = require('areaazul'),
        Fiscal = AreaAzul.models.fiscal,
        PessoaFisica = AreaAzul.models.pessoafisica,
        Pessoa = AreaAzul.models.pessoa;
        app.locals.moment = require('moment');

    var fiscalController = {        
        index: function(req, res) {
            res.render('fiscal/index');
        },
        inserir: function(req, res) {
                var fiscal = {
                        nome: req.body.nome,
                        email: req.body.email,
                        telefone: req.body.telefone,
                        cpf: req.body.cpf,
                        data_nascimento: req.body.data_nascimento,
                        rg: req.body.rg,
                        sexo: req.body.sexo,
                        nome_usuario: req.body.nome_usuario
                }

                Fiscal.cadastrar(fiscal,
                function(result) {
                    console.log("Cadastrado com sucesso!!!");
                    req.flash('info', 'Salvo com sucesso!');
                    res.render('fiscal/index', {message: req.flash('info')});
                },
                function(result) {
                    req.flash('info','Erro ao salvar!');
                    console.log("Campos Obrigatórios devem ser preenchidos!!!");
                    res.render('fiscal/index', {message: req.flash('info')});
                })
          },   
        listar: function(req, res){       
           var fiscal = Fiscal.listar(
             function(result){
                res.render("fiscal/listar", {lista: result.models});
               // console.log(result);
                return result;
             })
            },
        alterar: function(req, res){
            Fiscal.procurar({ id_fiscal: req.params.id_fiscal},
            function(result){
                console.log("result"+result);
                res.render("fiscal/formEditar", {value:result.attributes});
                return result;
            })
        },
        editar: function(req, res){
            Fiscal.editar({
                    id_fiscal: req.params.id_fiscal,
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
                    res.redirect('/fiscal/listar');
                },
                function(result) {
                    console.log("Erro ao alterar!!!");
                    res.redirect('/formEditar/:id_fiscal');
                })
        },
        desativar: function(req, res){
            Fiscal.desativar({id_fiscal: req.params.id_fiscal},
                function(result) {
                    console.log("Desativado com sucesso!!!");
                    res.redirect('/fiscal/listar');
                },
                function(result) {
                    console.log("Erro ao desativar!!!");
                    res.redirect('/fiscal/listar');
                })
        }
}
return fiscalController;
}