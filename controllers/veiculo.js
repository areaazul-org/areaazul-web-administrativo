module.exports = function(app) {
    var AreaAzul = require('areaazul'),
        Veiculo = AreaAzul.models.veiculo;
        estado = AreaAzul.models.estado;
  
    var veiculoController = {
        index: function(req, res) {
           var est = new estado.listar(
             function(result){
                res.render("veiculo/index", {lista: result.models});
                console.log(result);
                return result;
             })

        },
        inserir: function(req, res) {
            var vehicle = {
                    estado_id: req.body.id_estado,
                    placa: req.body.placa + req.body.number_placa,
                    estado: req.body.estado,
                    marca: req.body.marca,
                    modelo: req.body.modelo,
                    cor: req.body.cor,
                    ano_fabricado: req.body.ano_fabricado,
                    ano_modelo: req.body.ano_modelo,
                    usuario_id: req.session.user_id 
            }
         if(Veiculo.validate(vehicle) == true){
               Veiculo.cadastrar(vehicle,
                function(result) {
                    var est = new estado.listar(
                    function(result){
                        req.flash('info', 'Veiculo já cadastrado!');
                        res.render("veiculo/index", {lista: result.models, message: req.flash('info')});
                        return result;
                    });
                },
                function(result) {
                    var est = new estado.listar(
                    function(result){
                        req.flash('info', 'Salvo com sucesso!');
                        res.render("veiculo/index", {lista: result.models, message: req.flash('info')});
                        return result;
                    });
                });
            }else{
                var est = new estado.listar(
                    function(result){
                        req.flash('info','Erro ao salvar!!');
                        console.log("Campos Obrigatórios devem ser preenchidos!!!");
                        res.render('veiculo/index', {value:req.body, lista: result.models, message: req.flash('info')});
                        return result;
                });
            }
        },
        listar: function(req, res){
           var veiculo = Veiculo.listar(
             function(result){
                res.render("veiculo/listar", {lista: result.models});
                console.log(result);
                return result;
             })

        },
        alterar: function(req, res){
            console.log(req.params.id_veiculo);
            Veiculo.procurar({id_veiculo: req.params.id_veiculo},
            function(resul){
                   var valores = new estado.listar(
                    function(result){
                        console.log("Atributes: "+result.attributes);
                        res.render("veiculo/formEditar", {value:resul.attributes, lista: result.attributes});
                    return resul;
                });
                
            })
        },

        editar: function(req, res){
               veiculo.editar({
                    id_veiculo: req.params.id_veiculo,
                    estado_id: req.body.id_estado,
                    placa: req.body.placa,
                    estado: req.body.estado,
                    marca: req.body.marca,
                    modelo: req.body.modelo,
                    cor: req.body.cor,
                    ano_fabricado: req.body.ano_fabricado,
                    ano_modelo: req.body.ano_modelo
                },
                function(result) {
                    console.log("Erro ao alterar!!!");
                    res.redirect('/veiculo/listar');
                },
                function(result) {
                    console.log("Alterado com sucesso!!!");
                    res.redirect('/veiculo/listar');
                })
        },

        desativar: function(req, res){
            Veiculo.desativar({id_veiculo: req.params.id_veiculo, ativo: 'false'},
                function(result) {
                    console.log("Desativado com sucesso!!!");
                    res.redirect('/veiculo/listar');
                },
                function(result) {
                    console.log("Erro ao desativar!!!");
                    res.redirect('/veiculo/listar');
                })
        }

}
    return veiculoController;
}