jQuery(document).ready(function() {
  $.areaazul = {};
  $.areaazul.markers = [];
  $.areaazul.map = undefined;
  google.maps.event.addDomListener(window, 'load', function() {
    $.ajax({
      //Atencao: nao dar commit da url localhost!!!! Descomentar a uri de producao!
      //url: "http://localhost:18300/fiscalizacao",
      url: "http://api.demo.areaazul.org/fiscalizacao",
      type: "GET",
      dataType: "json",
      success: function(json) {
        var newMarkers = [];
        if (json.length > 0) {
          if (!$.areaazul.map) {
            var medlat = (Number(_.max(json, 'latitude').latitude) + Number(_.min(json, 'latitude').latitude)) / 2;
            var medlng = (Number(_.max(json, 'longitude').longitude) + Number(_.min(json, 'longitude').longitude)) / 2;
            $.areaazul.map = new google.maps.Map(document.getElementById('mapa'),
            {
              center: {
                lat: medlat,
                lng: medlng
              },
              zoom: 10,
            });
          }
          _.forEach(json, function(m) {
            var mc = new google.maps.LatLng(m.latitude, m.longitude);
            var ma = new google.maps.Marker({
              position: mc,
              title: m.placa
            });
            ma.setMap($.areaazul.map);
            newMarkers.push(m);
          });
          $.areaazul.markers = newMarkers;
        }
      },
      error: function(xhr, status, errorThrown) {
        console.log("Error: " + errorThrown);
        console.log("Status: " + status);
        console.dir(xhr);
      }
    });
  });
  $('input[name=minutos]')
    .TouchSpin({
      min: 1,
      max: 1440,
      suffix: 'minutos',
    })
    .change(function() {

    });
});
