// Marks navbar item matching URL as active
$(document).ready(function() {
  $('.nav > li > a').each(function() {
    console.log(`${window.location.pathname} ${this.pathname}`);
    if (window.location.pathname.endsWith(this.pathname)) {
      $($(this).parents()[0]).addClass('active');
    }
  });
});
