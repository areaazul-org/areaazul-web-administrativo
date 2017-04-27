/* globals jQuery: false, $: false, Map: false, document: false, google: false,
 window: false */
'use strict';

jQuery(document).ready(function() {
  const $ativacoesNaoFiscalizadas = $('#ativacoesNaoFiscalizadas');
  $.areaazul = {};
  $.areaazul.marcadores = {
    ativados: new Map(),
    naoAtivados:  new Map()
  };
  $.areaazul.map = undefined;
  $.areaazul.apiHost = Cookies.get('api-endpoint');

  $.areaazul.updateMarkers = function() {
    let ativacoes = new Map();
    let fiscalizacoesAtivadas = new Map();
    let fiscalizacoesNaoAtivadas = new Map();
    $.getJSON($.areaazul.apiHost + '/ativacao')
      .then(function(_ativacoes) {
        _ativacoes.forEach(function(ativacao) {
          ativacoes.set(ativacao.placa, ativacao);
        });
      })
      .then(function() {
        return $.getJSON($.areaazul.apiHost + '/fiscalizacao');
      })
      .then(function(_fiscalizacoes) {
        _fiscalizacoes.forEach(function(f) {
          if (ativacoes.has(f.placa)) {
            f.ativacao = ativacoes.get(f.placa);
            fiscalizacoesAtivadas.set(f.placa, f);
            ativacoes.delete(f.placa);
          } else {
            fiscalizacoesNaoAtivadas.set(f.placa, f);
          }
        });
      })
      .then(function() {
        $ativacoesNaoFiscalizadas.find('li').remove();
        ativacoes.forEach(function(a) {
          $ativacoesNaoFiscalizadas.append('<li>Placa ' + a.placa + '</li>');
        });
        function removerMarcadores(marcadores, fiscalizacoes) {
          marcadores.forEach(function(m) {
            if (!fiscalizacoes.has(m.fiscalizacao.placa)) {
              m.marker.setMap(null);
              marcadores.delete(m.fiscalizacao.placa);
            }
          });
        }
        removerMarcadores($.areaazul.marcadores.ativados, fiscalizacoesAtivadas);
        removerMarcadores($.areaazul.marcadores.naoAtivados, fiscalizacoesNaoAtivadas);

        function adicionarMarcador(fiscalizacao, map, icon) {
          if (map.has(fiscalizacao.placa)) {
            return;
          }
          let ma = new google.maps.Marker({
            position: new google.maps.LatLng(fiscalizacao.latitude, fiscalizacao.longitude),
            label: fiscalizacao.placa,
            icon: icon
          });
          ma.setMap($.areaazul.map);
          map.set(fiscalizacao.placa, { marker: ma, fiscalizacao: fiscalizacao });
        }
        fiscalizacoesAtivadas.forEach(function(f) {
          adicionarMarcador(f, $.areaazul.marcadores.ativados, '/images/marcador-verde.png');
        });
        fiscalizacoesNaoAtivadas.forEach(function(f) {
          adicionarMarcador(f, $.areaazul.marcadores.naoAtivados, '/images/marcador-vermelho.png');
        });
        window.setTimeout($.areaazul.updateMarkers, 2000);
      });
  };
  $.getJSON(`${$.areaazul.apiHost}/configuracao`, function(configuracao) {
    $.areaazul.configuracao = configuracao;
    $.areaazul.map = new google.maps.Map(
      document.getElementById('mapa'),
      {
        center: {
          lat: Number($.areaazul.configuracao.parametros.mapa.latitude),
          lng: Number($.areaazul.configuracao.parametros.mapa.longitude)
        },
        zoom: Number($.areaazul.configuracao.parametros.mapa.zoom)
      });
    window.setTimeout($.areaazul.updateMarkers, 2000);
  });
});
