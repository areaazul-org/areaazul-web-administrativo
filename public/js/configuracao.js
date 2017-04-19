/**
 * Created by flavio on 4/19/17.
 */
'use strict';

const AREAAZUL_API_HOST = Cookies.get('api-endpoint');

$(document).ready(function() {
  const $campoCidade = $('#campoCidade');

  $campoCidade.select2({
    theme: 'bootstrap',
    placeHolder: 'Selecione a cidade do veículo',
    width: '100%',
    ajax: {
      url: `${AREAAZUL_API_HOST}/cidade`,
      dataType: 'json',
      delay: 250,
      data: function(params) {
        return {
          termos: params.term
        };
      },
      processResults: function(data/*, params*/) {
        // Parse the results into the format expected by Select2
        // since we are using custom formatting functions we do not need to
        // alter the remote JSON data, except to indicate that infinite
        // scrolling can be used
        if (!data) {
          return { results: [] };
        }
        return {
          results: data.map(cidade => ({
            id: cidade.id,
            text: cidade.nome + '/' + cidade.estado.uf
          }))
        };
      },
      cache: true
    }
  });
});
