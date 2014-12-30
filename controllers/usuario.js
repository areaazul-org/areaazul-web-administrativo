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

            var usuario = {
                    nome: req.body.nome,
                    email: req.body.email,
                    telefone: req.body.telefone,
                    cpf: req.body.cpf,
                    data_nascimento: req.body.data_nascimento,
                    rg: req.body.rg,
                    sexo: req.body.sexo
            }
            if(Usuario.validate(usuario) == true){
                Usuario.cadastrar(usuario,
                         function(result) {
                          // console.log(result);
                           req.flash('info', 'Salvo com sucesso!');
                           res.render('usuario', {message: req.flash('info')});
                        },
                        function(result) {
                            req.flash('info', 'CPF já cadastrado!');
                            console.log("CPF já cadastrado!!!");
                            res.render('usuario', {message: req.flash('info')});
                        });
              }else{
                    req.flash('info','Erro ao salvar!');
                    console.log("Campos Obrigatórios devem ser preenchidos!!!");
                    res.render('usuario', {message: req.flash('info')});

              }
          },   
        listar: function(req, res){       
           var usuario = Usuario.listar(
             function(result){
                res.render("usuario/listar", {lista: result.models});
              //  console.log(result);
                return result;
             })
            },
        alterar: function(req, res){
            Usuario.procurar({ id_usuario: req.params.id_usuario},
            function(result){
                res.render("usuario/formEditar", {value:result.attributes});
             //   console.log(result.attributes);
                return result;
            })

        },
        editar: function(req, res){
            var usuario = {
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
             }
         if(Usuario.validateAlteracao(usuario) == true){
            Usuario.editar(usuario,
                function(result) {
                    console.log("Alterado com sucesso!!!");
                    res.redirect('/usuario/listar');
                },
                function(result) {
                    console.log("Erro ao alterar!!!");
                    res.redirect('/usuario/listar');
                })
            }else{
                console.log("req.body"+req.body.login);
                req.flash('info','Erro ao salvar!');
                console.log("Campos Obrigatórios devem ser preenchidos!!!");
                res.render('usuario/formEditar', {value:req.body, message: req.flash('info')});

            }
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
        },
        alterarSenha: function(req, res){
            var usuario = {
                id_usuario: req.body.id_usuario,
                login: req.body.login,
                senha: req.body.senha,
                nova_senha: req.body.nova_senha,
                conf_senha: req.body.conf_senha
            }

            if(Usuario.validarSenha(usuario) == true){
                Usuario.alterarSenha(usuario,
                function(result) {
                    req.flash('info','Alterado com sucesso!!!');
                    console.log("Alterado com sucesso!!!");
                    res.redirect('/cadastro');
                },
                function(result) {
                    req.flash('info','Senha antiga está incorreta!!!');
                    console.log("Senha antiga está incorreta!!!");
                    res.render('usuario/home', {value:result.attributes, message: req.flash('info')});
                });
            }else{
                req.flash('info','Erro ao salvar!!');
                console.log("Campos Obrigatórios devem ser preenchidos!!!");
                res.render('usuario/home', {value:req.body, message: req.flash('info')});
            }
    }
}
return usuarioController;
}