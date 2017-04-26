/* globals jQuery: false, $: false, _: false, document: false, google: false,
 window: false */
'use strict';

jQuery(document).ready(function() {
  const $ativacoesNaoFiscalizadas = $('#ativacoesNaoFiscalizadas');
  $.areaazul = {};
  $.areaazul.markers = new Map();
  $.areaazul.map = undefined;
  $.areaazul.apiHost = Cookies.get('api-endpoint');
  $.areaazul.updateMarkers = function() {
    let ativacoes = new Map();
    let fiscalizacoes = new Map();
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
          fiscalizacoes.set(f.placa, f);
          if (ativacoes.has(f.placa)) {
            fiscalizacoes.get(f.placa).ativacao = ativacoes.get(f.placa);
            ativacoes.delete(f.placa);
          }
        });
      })
      .then(function() {
        $ativacoesNaoFiscalizadas.find('li').remove();
        ativacoes.forEach(function(a) {
          $ativacoesNaoFiscalizadas.append('<li>Placa ' + a.placa + '</li>');
        });
        $.areaazul.markers.forEach(function(marker) {
          if (!fiscalizacoes.has(marker.fiscalizacao.placa)) {
            marker.marker.setMap(null);
            $.areaazul.markers.delete(marker.fiscalizacao.placa);
          } else {
            let f = fiscalizacoes.get(marker.fiscalizacao.placa);
            if (marker.fiscalizacao.ativacao && f.ativacao || !marker.fiscalizacao.ativacao && !f.ativacao) {
              // Manteve estado, apenas atualiza com a última fiscalizacao
              marker.fiscalizacao = fiscalizacoes.get(marker.fiscalizacao.placa);
              fiscalizacoes.delete(marker.fiscalizacao.placa);
              return;
            }
            // Mudou estado, apaga marcador corrente
            marker.marker.setMap(null);
            $.areaazul.markers.delete(marker.fiscalizacao.placa);
          }
        });
        fiscalizacoes.forEach(function(f) {
          let icon = f.ativacao ? '/images/marcador-verde.png' : '/images/marcador-vermelho.png';

          let mc = new google.maps.LatLng(f.latitude, f.longitude);
          let ma = new google.maps.Marker({
            position: mc,
            label: f.placa,
            icon: icon
          });
          ma.setMap($.areaazul.map);
          $.areaazul.markers.set(f.placa, { marker: ma, fiscalizacao: f });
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
