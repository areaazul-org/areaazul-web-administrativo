/* globals jQuery: false, $: false, _: false, document: false, google: false,
 window: false */

jQuery(document).ready(function() {
  $.areaazul = {};
  $.areaazul.markers = [];
  $.areaazul.map = undefined;
  $.areaazul.apiHost = Cookies.get('api-endpoint');
  $.areaazul.updateMarkers = function() {
    $.ajax({
      url: $.areaazul.apiHost + '/fiscalizacao',
      type: 'GET',
      dataType: 'json'
    })
      .then(function(json) {
        let newMarkers = [];
        if (json.length > 0) {
          _.forEach(json, function(m) {
            let mc = new google.maps.LatLng(m.latitude, m.longitude);
            let ma = new google.maps.Marker({
              position: mc,
              title: m.placa
            });
            ma.setMap($.areaazul.map);
            newMarkers.push(m);
          });
          $.areaazul.markers = newMarkers;
        }
        window.setTimeout($.areaazul.updateMarkers, 2000);
      })
      // Swallow.catch(function(/*Xhr, status, errorThrown*/) {/*Swallow exception*/})
    ;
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
