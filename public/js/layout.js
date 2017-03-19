// Marks navbar item matching URL as active
$(document).ready(function() {
  $('.nav > li > a').each(function() {
    if (window.location.pathname.endsWith(this.pathname)) {
      $($(this).parents()[0]).addClass('active');
    }
  });
});
