// OG Title
$(document).ready(function($) {	 
var meta = document.createElement('meta');
	  meta.setAttribute('property', 'og:title');
	  meta.setAttribute('content', document.title);
	  document.head.appendChild(meta);
});

// OG URL
$(document).ready(function($) {
var meta = document.createElement('meta');
	  meta.setAttribute('property', 'og:url');
	  meta.setAttribute('content', location.protocol + '//' + location.host + location.pathname);
	  document.head.appendChild(meta);
});

// OG Description
$(document).ready(function($) {
var meta = document.createElement('meta');
	  meta.setAttribute('property', 'og:description');
	  meta.setAttribute('content', document.querySelector("meta[name='description']").getAttribute('content'));
	  document.head.appendChild(meta);
});

// Twitter Title
$(document).ready(function($) {	 
var meta = document.createElement('meta');
	  meta.setAttribute('name', 'twitter:title');
	  meta.setAttribute('content', document.title);
	  document.head.appendChild(meta);
});

// Twitter Description
$(document).ready(function($) {
var meta = document.createElement('meta');
	  meta.setAttribute('name', 'twitter:description');
	  meta.setAttribute('content', document.querySelector("meta[name='description']").getAttribute('content'));
	  document.head.appendChild(meta);
});

// Twitter Site
$(document).ready(function($) {
	var mobile =  window._dl.page_name.bu;
	var keyPre = "mc";
	if (mobile == keyPre){
		  var meta = document.createElement('meta');
		  meta.setAttribute('name', 'twitter:site');
		  meta.setAttribute('content', '@LGUSAMobile');
		  document.head.appendChild(meta);
	} else {
			var meta = document.createElement('meta');
		  meta.setAttribute('name', 'twitter:site');
		  meta.setAttribute('content', '@LGUS');
		  document.head.appendChild(meta);
		}	
});

// Hide Breadcrumbs
$(document).ready(function($) {
	$(".breadcrumb").css("display", "none");
});

// Footer Mobile Fix
$(document).ready(function () { 
  if ( $(window).width() > 768) {      
	//Do Nothing
	} 
	else {
	$(".footer-box").css("margin", "0 0");
	}
});










