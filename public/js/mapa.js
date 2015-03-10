google.maps.event.addDomListener(window, 'load', function() {
	var map = new google.maps.Map(document.getElementById('mapa'),
	{
		center: { lat: -19.82864667, lng: -43.96678 },
		zoom: 20
	});
});