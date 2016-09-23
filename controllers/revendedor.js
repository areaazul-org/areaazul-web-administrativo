module.exports = function(app) {
    var AreaAzul = require('areaazul'),
        Veiculo = AreaAzul.db.model('veiculo'),
        Revendedor = AreaAzul.db.model('revendedor'),
        Ativacao = AreaAzul.db.model('ativacao');

    var revendedorController = {
        index: function(req, res) {
            res.render("revendedor/index");
        },
        listar: function(req, res) {
            res.render("revendedor/listar");
        },
        pessoafisica: function(req, res) {
            res.render("revendedor/indexpf");
        },

        pessoajuridica: function(req, res) {
            res.render("revendedor/indexpj");
        },
        inserir: function(req, res) {
            var revendedor = {
                nome: req.body.nome,
                email: req.body.email,
                telefone: req.body.telefone,
                cpf: req.body.cpf,
                cnpj: req.body.cnpj,
                // nome_fantasia : req.body.nome,
                razao_social: req.body.razao_social,
                contato: req.body.contato
            }

            Revendedor.cadastrar(revendedor,
                function(result) {
                    console.log("Cadastrado com sucesso!!!");
                    res.redirect('/revendedor');
                },
                function(result) {
                    console.log("Erro ao salvar!!!");
                    res.redirect('/revendedor');
                })

        },
        listarpf: function(req, res) {
            console.log("Passei aq.");
            Revendedor.listarpf(
                function(result) {
                    res.render("revendedor/listarpf", {
                        lista: result.models
                    });
                    //console.log(result);
                    return result;
                })
        },
        listarpj: function(req, res) {
            console.log("Passei aq.");
            Revendedor.listarpj(
                function(result) {
                    res.render("revendedor/listarpj", {
                        lista: result.models
                    });
                    //console.log(result);
                    return result;
                })
        },
        alterarpj: function(req, res) {
            console.log(req);
            Revendedor.procurarpj({
                    id_revendedor: req.params.id_revendedor
                },
                function(result) {
                    res.render("revendedor/formEditarpj", {
                        value: result.attributes
                    });
                    console.log(result.attributes);
                    return result;
                })
        },
        alterarpf: function(req, res) {
            console.log(req);
            Revendedor.procurarpf({
                    id_revendedor: req.params.id_revendedor
                },
                function(result) {
                    res.render("revendedor/formEditarpf", {
                        value: result.attributes
                    });
                    console.log(result.attributes);
                    return result;
                })
        },
        editarpf: function(req, res) {
            var revendedor = {
                id_revendedor: req.params.id_revendedor,
                nome: req.body.nome,
                email: req.body.email,
                telefone: req.body.telefone,
                cpf: req.body.cpf,
                pessoa_id: req.body.pessoa_id,
                id_pessoa_fisica: req.body.id_pessoa_fisica,
                id_usuario: req.body.id_usuario
            }
            Revendedor.editar(revendedor,
                function(result) {
                    console.log("Alterado com sucesso!!!");
                    res.redirect('/revendedor/listarpf');
                },
                function(result) {
                    console.log("Erro ao alterar!!!");
                    res.redirect('/formEditarpf/:id_revendedor');
                })
        },
        editarpj: function(req, res) {
            var revendedor = {
                id_revendedor: req.params.id_revendedor,
                nome: req.body.nome,
                email: req.body.email,
                telefone: req.body.telefone,
                cnpj: req.body.cnpj,
                // nome_fantasia : req.body.nome,
                razao_social: req.body.razao_social,
                contato: req.body.contato,
                pessoa_id: req.body.pessoa_id,
                id_pessoa_juridica: req.body.id_pessoa_juridica,
                id_usuario: req.body.id_usuario
            }

            Revendedor.editar(revendedor,
                function(result) {
                    console.log("Alterado com sucesso!!!");
                    res.redirect('/revendedor/listarpj');
                },
                function(result) {
                    console.log("Erro ao alterar!!!");
                    res.redirect('/formEditarpj/:id_revendedor');
                })
        },

        ativacao: function(req, res) {

            //console.log("tipoVeiculo"+tipoVeiculo);
            res.render("revendedor/ativacao_revendedor");

        },
        ativar: function(req, res) {
            var vehicle = {
                placa: req.body.placa+req.body.number_placa,
                usuario_id: req.session.user_id
            };


            Veiculo.procurarVeiculoPorPlaca(vehicle,
                function(result){
                    console.log("model"+result.id);
                    var ativacao = {
                        tipoVeiculo: req.body.tipoVeiculo,
                        credito: req.body.credito,
                        usuario_id: req.session.user_id,
                        veiculo_id: result.id
                    };

                    Ativacao.ativarPelaRevenda(ativacao,
                        function(results){
                            res.render("revendedor/ativacao_revendedor");
                    }, function(results){
                            res.render("revendedor/ativacao_revendedor");
                    });
                }, function(result){
                    Veiculo.cadastrar(vehicle,
                        function(results){
                            var ativacao = {
                                tipoVeiculo: req.body.tipoVeiculo,
                                credito: req.body.credito,
                                usuario_id: req.session.user_id,
                                veiculo_id: results.id
                            };
                            Ativacao.ativarPelaRevenda(ativacao,
                                function(results){
                                    res.render("revendedor/ativacao_revendedor");
                                }, function(results){
                                    res.render("revendedor/ativacao_revendedor");
                                });

                    }, function(results){
                            console.log("err"+results);
                    });
                });
            console.log("req---" + req.body);
        },

        desativarpf: function(req, res) {
            Revendedor.desativarpf({
                    id_revendedor: req.params.id_revendedor
                },
                function(result) {
                    console.log("Desativado com sucesso!!!");
                    res.redirect('/revendedor/listarpf');
                },
                function(result) {
                    console.log("Erro ao desativar!!!");
                    res.redirect('/revendedor/listarpf');
                })
        },

        desativarpj: function(req, res) {
            Revendedor.desativarpj({
                    id_revendedor: req.params.id_revendedor
                },
                function(result) {
                    console.log("Desativado com sucesso!!!");
                    res.redirect('/revendedor/listarpj');
                },
                function(result) {
                    console.log("Erro ao desativar!!!");
                    res.redirect('/revendedor/listarpf');
                })
        }

    }
    return revendedorController;
}
