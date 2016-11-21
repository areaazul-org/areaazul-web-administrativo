module.exports = function(app) {
  const AreaAzul = require('areaazul');
  const Revendedor = AreaAzul.facade.Revendedor;

  return {
    index: function(req, res) {
      res.render('revendedor/index');
    },
    listar: function(req, res) {
      res.render('revendedor/listar');
    },
    pessoafisica: function(req, res) {
      res.render('revendedor/indexpf');
    },

    pessoajuridica: function(req, res) {
      res.render('revendedor/indexpj');
    },
    inserir: function(req, res) {
      const revendedor = {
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
          console.log('Cadastrado com sucesso!!!');
          res.redirect('/revendedor');
        },
        function(result) {
          console.log('Erro ao salvar!!!');
          res.redirect('/revendedor');
        })

    },
    listarpf: function(req, res) {
      console.log('Passei aq.');
      Revendedor.listarpf(
        function(result) {
          res.render('revendedor/listarpf', {
            lista: result.models
          });
          //console.log(result);
          return result;
        })
    },
    listarpj: function(req, res) {
      console.log('Passei aq.');
      Revendedor.listarpj(
        function(result) {
          res.render('revendedor/listarpj', {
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
          res.render('revendedor/formEditarpj', {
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
          res.render('revendedor/formEditarpf', {
            value: result.attributes
          });
          console.log(result.attributes);
          return result;
        })
    },
    editarpf: function(req, res) {
      const revendedor = {
        id_revendedor: req.params.id_revendedor,
        nome: req.body.nome,
        email: req.body.email,
        telefone: req.body.telefone,
        cpf: req.body.cpf,
        pessoa_id: req.body.pessoa_id,
        id_pessoa_fisica: req.body.id_pessoa_fisica,
        id_usuario: req.body.id_usuario
      };
      Revendedor.editar(revendedor,
        function(result) {
          console.log('Alterado com sucesso!!!');
          res.redirect('/revendedor/listarpf');
        },
        function(result) {
          console.log('Erro ao alterar!!!');
          res.redirect('/formEditarpf/:id_revendedor');
        })
    },
    editarpj: function(req, res) {
      const revendedor = {
        id_revendedor: req.params.id_revendedor,
        nome: req.body.nome,
        email: req.body.email,
        telefone: req.body.telefone,
        cnpj: req.body.cnpj,
        razao_social: req.body.razao_social,
        contato: req.body.contato,
        pessoa_id: req.body.pessoa_id,
        id_pessoa_juridica: req.body.id_pessoa_juridica,
        id_usuario: req.body.id_usuario
      };

      Revendedor.editar(revendedor,
        function(result) {
          console.log('Alterado com sucesso!!!');
          res.redirect('/revendedor/listarpj');
        },
        function(result) {
          console.log('Erro ao alterar!!!');
          res.redirect('/formEditarpj/:id_revendedor');
        })
    },
    creditos: function(req, res) {
    },
    salvarCreditos: function(req, res) {
    }
  };
}
