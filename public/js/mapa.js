jQuery(document).ready(function(){
	google.maps.event.addDomListener(window, 'load', function() {
		var mapa = new google.maps.Map(document.getElementById('mapa'),
		{
			center: { lat: -19.82864667, lng: -43.96678 },
			zoom: 20
		});
		$.ajax({
			url: "http://localhost:18300/fiscalizacao",
			type: "GET",
			dataType : "json",
			success: function( json ) {
				$("<li>").text(json).appendTo("#lista");
			},
			error: function( xhr, status, errorThrown ) {
				console.log( "Error: " + errorThrown );
				console.log( "Status: " + status );
				console.dir( xhr );
			}
		});
	});
});
