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
               Veiculo.cadastrar({
                    estado_id: req.body.id_estado,
                    placa_numero: req.body.placa_numero,
                    placa: req.body.placa,
                    estado: req.body.estado,
                    marca: req.body.marca,
                    modelo: req.body.modelo,
                    cor: req.body.cor,
                    ano_fabricado: req.body.ano_fabricado,
                    ano_modelo: req.body.ano_modelo
                },
                function(result) {
                    console.log("Erro ao salvar!!!");
                    res.redirect('/veiculo/index');
                },
                function(result) {

                    console.log("Cadastrado com sucesso!!!");
                    res.redirect('/veiculo/index');
                });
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
            var valores =   new estado.listar(
                    function(resul){
                    resul
                })
           
            Veiculo.procurar({id_veiculo: req.params.id_veiculo},
            function(result){
                res.render("veiculo/formEditar", {value:result.attributes, lista:valores.models});
            })
        },

        editar: function(req, res){
               veiculo.editar({
                    id_veiculo: req.params.id_veiculo,
                    estado_id: req.body.id_estado,
                    placa_numero: req.body.placa_numero,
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