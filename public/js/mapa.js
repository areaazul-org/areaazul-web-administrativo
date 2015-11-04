/* globals jQuery: false, $: false, _: false, document: false, google: false,
window: false */

function mediana(collection, attribute) {
  return (Number(_.max(collection, attribute)[attribute]) +
    Number(_.min(collection, attribute)[attribute])) / 2;
}

jQuery(document).ready(function() {
  $.areaazul = {};
  $.areaazul.markers = [];
  $.areaazul.map = undefined;
  $.areaazul.minutosRef = $('input[name=minutos]');
  $.areaazul.updateMarkers = function() {
    var minutos = Number($.areaazul.minutosRef.val());
    if (minutos <= 0) { return; }
    $.ajax({
      // Atencao:
      // Nao dar commit da url localhost!!!!
      // Descomentar a uri de producao!
      // Desenvolvimento

      // Producao
     /*url: 'http://api.demo.areaazul.org/fiscalizacao?minutos=' + minutos,*/ 
      url: 'http://localhost:18300/fiscalizacao?minutos=' + minutos,
      type: 'GET',
      dataType: 'json',
      success: function(json) {

        var newMarkers = [];
        if (json.length > 0) {
          if (!$.areaazul.map) {
            console.dir(json);
            $.areaazul.map = new google.maps.Map(
              document.getElementById('mapa'),
              {
                center: {
                  lat: mediana(json, 'latitude'),
                  lng: mediana(json, 'longitude'),
                },
                zoom: 10,
              });
          }
          _.forEach(json, function(m) {
 
            var mc = new google.maps.LatLng(m.latitude, m.longitude);
            var ma = new google.maps.Marker({
              position: mc,
              title: m.placa,
              
            });
            ma.setMap($.areaazul.map);
            newMarkers.push(m);
          });
          $.areaazul.markers = newMarkers;
        }
      },
      error: function(xhr, status, errorThrown) {
        console.log('Error: ' + errorThrown);
        console.log('Status: ' + status);
        console.dir(xhr);
      },
    });
  };
  google.maps.event.addDomListener(window, 'load', $.areaazul.updateMarkers);
  $.areaazul.minutosRef
    .TouchSpin({
      min: 1,
      max: 1440,
      suffix: 'minutos',
    })
    .change($.areaazul.updateMarkers);
});
