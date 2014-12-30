module.exports = function(app) {

    var AreaAzul = require('areaazul'),
        Estado = AreaAzul.models.estado;

    var estadoController = {        
        index: function(req, res) {
            res.render('estado/index');
        },
        inserir: function(req, res) {
            var estado = {
                nome: req.body.nome,
                uf: req.body.uf,
            }

            if(Estado.validate(estado) == true){
                Estado.cadastrar(estado,
                function(result) {
                    req.flash('info', 'Estado já cadastrado!!!');
                    res.render('estado/index', {message: req.flash('info')});
                },
                function(result) {
                    req.flash('info', 'Salvo com sucesso!!!');
                    res.render('estado/index', {message: req.flash('info')});
                })
            }else{
                req.flash('info','Preenche os campos obrigatórios!');
                res.render('estado/index', {message: req.flash('info')});
            }
          },   
         listar: function(req, res){       
           var est = new Estado.listar(
             function(result){
                res.render("estado/listar", {lista: result.models});
                console.log(result);
                return result;
             })
            },

       alterar: function(req, res){
            console.log(req.params.id_estado);
        
            Estado.procurar({id_estado: req.params.id_estado},
            function(result){

                res.render("estado/formEditar", {value:result.attributes});
                console.log(result.attributes);
                return result;
            })

        },

        editar: function(req, res){
               var estado = {
                    id_estado: req.params.id_estado,
                    nome: req.body.nome,
                    uf: req.body.uf,
                    ativo: req.body.ativo
                }

            if(Estado.validate(estado) == true){
               Estado.editar(estado,
                function(result) {
                    console.log("result"+result);
                    req.flash('info', 'Estado já cadastrado!!!');
                    res.redirect('/estado/listar');
                },
                function(result) {
                    req.flash('info', 'Alterado com sucesso!!!');
                    res.redirect('/estado/listar');
                })
            }else{
                req.flash('info','Preenche os campos obrigatórios!');
                res.render('estado/formEditar', {value:req.body, message: req.flash('info')});
            }
        },

        desativar: function(req, res){
            Estado.desativar({id_estado: req.params.id_estado, ativo: 'false'},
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