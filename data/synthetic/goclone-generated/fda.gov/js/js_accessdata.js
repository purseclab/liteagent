$(document).ready(function() {
var url = window.location.href; 
var title = $(document).prop('title'); 
$('#fb-share').attr('href', 'https://www.facebook.com/sharer/sharer.php?u='+url);
$('#twitter-share').attr('href', 'https://twitter.com/intent/tweet/?text='+title+'&url='+url);
$('#linkedin-share').attr('href', 'https://www.linkedin.com/shareArticle?mini=true&url='+url+'&title='+title+'&source=FDA');
$('#btn-mail-share').attr('href', 'mailto:?subject='+title+'&body='+url);
$('#pageTop').attr('href', url);

$(".js-share").on("click", function(e) {
  e.preventDefault();
  windowPopup($(this).attr("href"), 500, 300);
   _gaq.push(['_trackEvent', 'socialShare',event.target.id]);

});

$('#primary-nav').on('shown.bs.collapse', function() {
    let html = '<span class="fa fa-times" aria-hidden="true">&nbsp;</span>' + 
               '<span class="fda-masthead__btn-label">Close</span>';
  	$('#menu-btn').html( html );
  });

$('#primary-nav').on('hidden.bs.collapse', function() {
    let html = '<span class="fa fa-bars" aria-hidden="true">&nbsp;</span>' + 
               '<span class="fda-masthead__btn-label">Menu</span>';
  	$('#menu-btn').html( html );
});
 
  
var btnTop = $('#pageTop');

$(window).scroll(function() {
  if ($(window).scrollTop() > 300) {
    btnTop.addClass('show');
  } else {
    btnTop.removeClass('show');
  }
});

btnTop.on('click', function(e) {
  e.preventDefault();
  $('html, body').animate({scrollTop:0}, '300');
});
	
$('#btn-search').on('click', function() {
            if ($("#search-form").hasClass("sr-only")) {
                $("#search-form").removeClass("sr-only");
                $("#search-query").focus();
            } else {
                $("#search-form").addClass("sr-only");
            }
});
$("#search-query, #search-btn").focusout(function() {
	setTimeout(function() {
		if ($('#search-btn').is(":focus")) {} else if ($('#search-query').is(":focus")) {} else {
			$("#search-form").addClass("sr-only");
		}
	}, 100);
});
$('.more-share').click(function(e){
      $('.share-li').toggleClass("show hide");
      $('.more-share').toggleClass("expanded-more collapsed-more");
      e.preventDefault();
});
function windowPopup(url, width, height) {
    // Calculate the position of the popup so
    // it is centered on the screen.
  var left = (screen.width / 2) - (width / 2),
      top = (screen.height / 2) - (height / 2);

  window.open(
    url,
    "",
    "menubar=no,toolbar=no,resizable=yes,scrollbars=yes,width=" + width + ",height=" + height + ",top=" + top + ",left=" + left
  );
};
});