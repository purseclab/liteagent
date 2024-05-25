/*!
	Modaal - accessible modals - v0.4.4
	by Humaan, for all humans.
	http://humaan.com
 */
!function(a){function t(a){var t={},o=!1;a.attr("data-modaal-type")&&(o=!0,t.type=a.attr("data-modaal-type")),a.attr("data-modaal-content-source")&&(o=!0,t.content_source=a.attr("data-modaal-content-source")),a.attr("data-modaal-animation")&&(o=!0,t.animation=a.attr("data-modaal-animation")),a.attr("data-modaal-animation-speed")&&(o=!0,t.animation_speed=a.attr("data-modaal-animation-speed")),a.attr("data-modaal-after-callback-delay")&&(o=!0,t.after_callback_delay=a.attr("data-modaal-after-callback-delay")),a.attr("data-modaal-is-locked")&&(o=!0,t.is_locked="true"===a.attr("data-modaal-is-locked")),a.attr("data-modaal-hide-close")&&(o=!0,t.hide_close="true"===a.attr("data-modaal-hide-close")),a.attr("data-modaal-background")&&(o=!0,t.background=a.attr("data-modaal-background")),a.attr("data-modaal-overlay-opacity")&&(o=!0,t.overlay_opacity=a.attr("data-modaal-overlay-opacity")),a.attr("data-modaal-overlay-close")&&(o=!0,t.overlay_close="false"!==a.attr("data-modaal-overlay-close")),a.attr("data-modaal-accessible-title")&&(o=!0,t.accessible_title=a.attr("data-modaal-accessible-title")),a.attr("data-modaal-start-open")&&(o=!0,t.start_open="true"===a.attr("data-modaal-start-open")),a.attr("data-modaal-fullscreen")&&(o=!0,t.fullscreen="true"===a.attr("data-modaal-fullscreen")),a.attr("data-modaal-custom-class")&&(o=!0,t.custom_class=a.attr("data-modaal-custom-class")),a.attr("data-modaal-close-text")&&(o=!0,t.close_text=a.attr("data-modaal-close-text")),a.attr("data-modaal-close-aria-label")&&(o=!0,t.close_aria_label=a.attr("data-modaal-close-aria-label")),a.attr("data-modaal-background-scroll")&&(o=!0,t.background_scroll="true"===a.attr("data-modaal-background-scroll")),a.attr("data-modaal-width")&&(o=!0,t.width=parseInt(a.attr("data-modaal-width"))),a.attr("data-modaal-height")&&(o=!0,t.height=parseInt(a.attr("data-modaal-height"))),a.attr("data-modaal-confirm-button-text")&&(o=!0,t.confirm_button_text=a.attr("data-modaal-confirm-button-text")),a.attr("data-modaal-confirm-cancel-button-text")&&(o=!0,t.confirm_cancel_button_text=a.attr("data-modaal-confirm-cancel-button-text")),a.attr("data-modaal-confirm-title")&&(o=!0,t.confirm_title=a.attr("data-modaal-confirm-title")),a.attr("data-modaal-confirm-content")&&(o=!0,t.confirm_content=a.attr("data-modaal-confirm-content")),a.attr("data-modaal-gallery-active-class")&&(o=!0,t.gallery_active_class=a.attr("data-modaal-gallery-active-class")),a.attr("data-modaal-loading-content")&&(o=!0,t.loading_content=a.attr("data-modaal-loading-content")),a.attr("data-modaal-loading-class")&&(o=!0,t.loading_class=a.attr("data-modaal-loading-class")),a.attr("data-modaal-ajax-error-class")&&(o=!0,t.ajax_error_class=a.attr("data-modaal-ajax-error-class")),a.attr("data-modaal-instagram-id")&&(o=!0,t.instagram_id=a.attr("data-modaal-instagram-id")),o&&a.modaal(t)}var o={init:function(t,o){var e=this;if(e.dom=a("body"),e.$elem=a(o),e.options=a.extend({},a.fn.modaal.options,e.$elem.data(),t),e.xhr=null,e.scope={is_open:!1,id:"modaal_"+(new Date).getTime()+Math.random().toString(16).substring(2),source:e.options.content_source?e.options.content_source:e.$elem.attr("href")},e.$elem.attr("data-modaal-scope",e.scope.id),e.private_options={active_class:"is_active"},e.lastFocus=null,e.options.is_locked||"confirm"==e.options.type||e.options.hide_close?e.scope.close_btn="":e.scope.close_btn='<button type="button" class="modaal-close" id="modaal-close" aria-label="'+e.options.close_aria_label+'"><span>'+e.options.close_text+"</span></button>","none"===e.options.animation&&(e.options.animation_speed=0,e.options.after_callback_delay=0),a(o).on("click.Modaal",function(a){a.preventDefault(),e.create_modaal(e,a)}),!0===e.options.outer_controls)var i="outer";else var i="inner";e.scope.prev_btn='<button type="button" class="modaal-gallery-control modaal-gallery-prev modaal-gallery-prev-'+i+'" id="modaal-gallery-prev" aria-label="Previous image (use left arrow to change)"><span>Previous Image</span></button>',e.scope.next_btn='<button type="button" class="modaal-gallery-control modaal-gallery-next modaal-gallery-next-'+i+'" id="modaal-gallery-next" aria-label="Next image (use right arrow to change)"><span>Next Image</span></button>',!0===e.options.start_open&&e.create_modaal(e)},create_modaal:function(a,t){var o,a=this;if(a.lastFocus=a.$elem,!1!==a.options.should_open&&("function"!=typeof a.options.should_open||!1!==a.options.should_open())){switch(a.options.before_open.call(a,t),a.options.type){case"inline":a.create_basic();break;case"ajax":o=a.options.source(a.$elem,a.scope.source),a.fetch_ajax(o);break;case"confirm":a.options.is_locked=!0,a.create_confirm();break;case"image":a.create_image();break;case"iframe":o=a.options.source(a.$elem,a.scope.source),a.create_iframe(o);break;case"video":a.create_video(a.scope.source);break;case"instagram":a.create_instagram()}a.watch_events()}},watch_events:function(){var t=this;t.dom.off("click.Modaal keyup.Modaal keydown.Modaal"),t.dom.on("keydown.Modaal",function(o){var e=o.keyCode,i=o.target;9==e&&t.scope.is_open&&(a.contains(document.getElementById(t.scope.id),i)||a("#"+t.scope.id).find('*[tabindex="0"]').focus())}),t.dom.on("keyup.Modaal",function(o){var e=o.keyCode,i=o.target;return o.shiftKey&&9==o.keyCode&&t.scope.is_open&&(a.contains(document.getElementById(t.scope.id),i)||a("#"+t.scope.id).find(".modaal-close").focus()),!t.options.is_locked&&27==e&&t.scope.is_open?!a(document.activeElement).is("input:not(:checkbox):not(:radio)")&&void t.modaal_close():"image"==t.options.type?(37==e&&t.scope.is_open&&!a("#"+t.scope.id+" .modaal-gallery-prev").hasClass("is_hidden")&&t.gallery_update("prev"),void(39==e&&t.scope.is_open&&!a("#"+t.scope.id+" .modaal-gallery-next").hasClass("is_hidden")&&t.gallery_update("next"))):void 0}),t.dom.on("click.Modaal",function(o){var e=a(o.target);if(!t.options.is_locked&&(t.options.overlay_close&&e.is(".modaal-inner-wrapper")||e.is(".modaal-close")||e.closest(".modaal-close").length))return void t.modaal_close();if(e.is(".modaal-confirm-btn"))return e.is(".modaal-ok")&&t.options.confirm_callback.call(t,t.lastFocus),e.is(".modaal-cancel")&&t.options.confirm_cancel_callback.call(t,t.lastFocus),void t.modaal_close();if(e.is(".modaal-gallery-control")){if(e.hasClass("is_hidden"))return;return e.is(".modaal-gallery-prev")&&t.gallery_update("prev"),void(e.is(".modaal-gallery-next")&&t.gallery_update("next"))}})},build_modal:function(t){var o=this,e="";"instagram"==o.options.type&&(e=" modaal-instagram");var i,l="video"==o.options.type?"modaal-video-wrap":"modaal-content";switch(o.options.animation){case"fade":i=" modaal-start_fade";break;case"slide-down":i=" modaal-start_slidedown";break;default:i=" modaal-start_none"}var n="";o.options.fullscreen&&(n=" modaal-fullscreen"),""===o.options.custom_class&&void 0===o.options.custom_class||(o.options.custom_class=" "+o.options.custom_class);var s="";o.options.width&&o.options.height&&"number"==typeof o.options.width&&"number"==typeof o.options.height?s=' style="max-width:'+o.options.width+"px;height:"+o.options.height+'px;overflow:auto;"':o.options.width&&"number"==typeof o.options.width?s=' style="max-width:'+o.options.width+'px;"':o.options.height&&"number"==typeof o.options.height&&(s=' style="height:'+o.options.height+'px;overflow:auto;"'),("image"==o.options.type||"video"==o.options.type||"instagram"==o.options.type||o.options.fullscreen)&&(s="");var d="";o.is_touch()&&(d=' style="cursor:pointer;"');var r='<div class="modaal-wrapper modaal-'+o.options.type+i+e+n+o.options.custom_class+'" id="'+o.scope.id+'"><div class="modaal-outer-wrapper"><div class="modaal-inner-wrapper"'+d+">";"video"!=o.options.type&&(r+='<div class="modaal-container"'+s+">"),r+='<div class="'+l+' modaal-focus" aria-hidden="false" aria-label="'+o.options.accessible_title+" - "+o.options.close_aria_label+'" role="dialog">',"inline"==o.options.type?r+='<div class="modaal-content-container" role="document"></div>':r+=t,r+="</div>"+o.scope.close_btn,"video"!=o.options.type&&(r+="</div>"),r+="</div>","image"==o.options.type&&!0===o.options.outer_controls&&(r+=o.scope.prev_btn+o.scope.next_btn),r+="</div></div>",a("#"+o.scope.id+"_overlay").length<1&&o.dom.append(r),"inline"==o.options.type&&t.appendTo("#"+o.scope.id+" .modaal-content-container"),o.modaal_overlay("show")},create_basic:function(){var t=this,o=a(t.scope.source),e="";o.length?(e=o.contents().detach(),o.empty()):e="Content could not be loaded. Please check the source and try again.",t.build_modal(e)},create_instagram:function(){var t=this,o=t.options.instagram_id,e="",i="Instagram photo couldn't be loaded, please check the embed code and try again.";if(t.build_modal('<div class="modaal-content-container'+(""!=t.options.loading_class?" "+t.options.loading_class:"")+'">'+t.options.loading_content+"</div>"),""!=o&&null!==o&&void 0!==o){var l="https://api.instagram.com/oembed?url=http://instagr.am/p/"+o+"/";a.ajax({url:l,dataType:"jsonp",cache:!1,success:function(o){t.dom.append('<div id="temp-ig" style="width:0;height:0;overflow:hidden;">'+o.html+"</div>"),t.dom.attr("data-igloaded")?window.instgrm.Embeds.process():t.dom.attr("data-igloaded","true");var e="#"+t.scope.id+" .modaal-content-container";a(e).length>0&&setTimeout(function(){a("#temp-ig").contents().clone().appendTo(e),a("#temp-ig").remove()},1e3)},error:function(){e=i;var o=a("#"+t.scope.id+" .modaal-content-container");o.length>0&&(o.removeClass(t.options.loading_class).addClass(t.options.ajax_error_class),o.html(e))}})}else e=i;return!1},fetch_ajax:function(t){var o=this;null==o.options.accessible_title&&(o.options.accessible_title="Dialog Window"),null!==o.xhr&&(o.xhr.abort(),o.xhr=null),o.build_modal('<div class="modaal-content-container'+(""!=o.options.loading_class?" "+o.options.loading_class:"")+'">'+o.options.loading_content+"</div>"),o.xhr=a.ajax(t,{success:function(t){var e=a("#"+o.scope.id).find(".modaal-content-container");e.length>0&&(e.removeClass(o.options.loading_class),e.html(t),o.options.ajax_success.call(o,e))},error:function(t){if("abort"!=t.statusText){var e=a("#"+o.scope.id+" .modaal-content-container");e.length>0&&(e.removeClass(o.options.loading_class).addClass(o.options.ajax_error_class),e.html("Content could not be loaded. Please check the source and try again."))}}})},create_confirm:function(){var a,t=this;a='<div class="modaal-content-container"><h1 id="modaal-title">'+t.options.confirm_title+'</h1><div class="modaal-confirm-content">'+t.options.confirm_content+'</div><div class="modaal-confirm-wrap"><button type="button" class="modaal-confirm-btn modaal-ok" aria-label="Confirm">'+t.options.confirm_button_text+'</button><button type="button" class="modaal-confirm-btn modaal-cancel" aria-label="Cancel">'+t.options.confirm_cancel_button_text+"</button></div></div></div>",t.build_modal(a)},create_image:function(){var t,o,e=this,i="";if(e.$elem.is("[data-group]")||e.$elem.is("[rel]")){var l=e.$elem.is("[data-group]"),n=l?e.$elem.attr("data-group"):e.$elem.attr("rel"),s=a(l?'[data-group="'+n+'"]':'[rel="'+n+'"]');s.removeAttr("data-gallery-active","is_active"),e.$elem.attr("data-gallery-active","is_active"),o=s.length-1;var d=[];i='<div class="modaal-gallery-item-wrap">',s.each(function(t,o){var e="",i="",l="",n=!1,s=!1,r=o.getAttribute("data-modaal-desc"),c=o.getAttribute("data-gallery-active");a(o).attr("data-modaal-content-source")?e=a(o).attr("data-modaal-content-source"):a(o).attr("href")?e=a(o).attr("href"):a(o).attr("src")?e=a(o).attr("src"):(e="trigger requires href or data-modaal-content-source attribute",s=!0),""!=r&&null!==r&&void 0!==r?(i=r,l='<div class="modaal-gallery-label"><span class="modaal-accessible-hide">Image '+(t+1)+" - </span>"+r.replace(/</g,"&lt;").replace(/>/g,"&gt;")+"</div>"):l='<div class="modaal-gallery-label"><span class="modaal-accessible-hide">Image '+(t+1)+"</span></div>",c&&(n=!0);var m={url:e,alt:i,rawdesc:r,desc:l,active:n,src_error:s};d.push(m)});for(var r=0;r<d.length;r++){var c="",m=d[r].rawdesc?"Image: "+d[r].rawdesc:"Image "+r+" no description";d[r].active&&(c=" "+e.private_options.active_class);var p=d[r].src_error?d[r].url:'<img src="'+d[r].url+'" alt=" " style="width:100%">';i+='<div class="modaal-gallery-item gallery-item-'+r+c+'" aria-label="'+m+'">'+p+d[r].desc+"</div>"}i+="</div>",1!=e.options.outer_controls&&(i+=e.scope.prev_btn+e.scope.next_btn)}else{var u,_=!1;e.$elem.attr("data-modaal-content-source")?u=e.$elem.attr("data-modaal-content-source"):e.$elem.attr("href")?u=e.$elem.attr("href"):e.$elem.attr("src")?u=e.$elem.attr("src"):(u="trigger requires href or data-modaal-content-source attribute",_=!0);var v="",f="",m="";e.$elem.attr("data-modaal-desc")?(m=e.$elem.attr("data-modaal-desc"),v=e.$elem.attr("data-modaal-desc"),f='<div class="modaal-gallery-label"><span class="modaal-accessible-hide">Image - </span>'+v.replace(/</g,"&lt;").replace(/>/g,"&gt;")+"</div>"):m="Image with no description";var p=_?u:'<img src="'+u+'" alt=" " style="width:100%">';i='<div class="modaal-gallery-item is_active" aria-label="'+m+'">'+p+f+"</div>"}t=i,e.build_modal(t),a(".modaal-gallery-item.is_active").is(".gallery-item-0")&&a(".modaal-gallery-prev").hide(),a(".modaal-gallery-item.is_active").is(".gallery-item-"+o)&&a(".modaal-gallery-next").hide()},gallery_update:function(t){var o=this,e=a("#"+o.scope.id),i=e.find(".modaal-gallery-item"),l=i.length-1;if(0==l)return!1;var n=e.find(".modaal-gallery-prev"),s=e.find(".modaal-gallery-next"),d=0,r=0,c=e.find(".modaal-gallery-item."+o.private_options.active_class),m="next"==t?c.next(".modaal-gallery-item"):c.prev(".modaal-gallery-item");return o.options.before_image_change.call(o,c,m),("prev"!=t||!e.find(".gallery-item-0").hasClass("is_active"))&&(("next"!=t||!e.find(".gallery-item-"+l).hasClass("is_active"))&&void c.stop().animate({opacity:0},250,function(){m.addClass("is_next").css({position:"absolute",display:"block",opacity:0});var t=a(document).width(),i=t>1140?280:50;d=e.find(".modaal-gallery-item.is_next").width(),r=e.find(".modaal-gallery-item.is_next").height();var p=e.find(".modaal-gallery-item.is_next img").prop("naturalWidth"),u=e.find(".modaal-gallery-item.is_next img").prop("naturalHeight");p>t-i?(d=t-i,e.find(".modaal-gallery-item.is_next").css({width:d}),e.find(".modaal-gallery-item.is_next img").css({width:d}),r=e.find(".modaal-gallery-item.is_next").find("img").height()):(d=p,r=u),e.find(".modaal-gallery-item-wrap").stop().animate({width:d,height:r},250,function(){c.removeClass(o.private_options.active_class+" "+o.options.gallery_active_class).removeAttr("style"),c.find("img").removeAttr("style"),m.addClass(o.private_options.active_class+" "+o.options.gallery_active_class).removeClass("is_next").css("position",""),m.stop().animate({opacity:1},250,function(){a(this).removeAttr("style").css({width:"100%"}),a(this).find("img").css("width","100%"),e.find(".modaal-gallery-item-wrap").removeAttr("style"),o.options.after_image_change.call(o,m)}),e.find(".modaal-gallery-item").removeAttr("tabindex"),e.find(".modaal-gallery-item."+o.private_options.active_class).attr("tabindex","0").focus(),e.find(".modaal-gallery-item."+o.private_options.active_class).is(".gallery-item-0")?n.stop().animate({opacity:0},150,function(){a(this).hide()}):n.stop().css({display:"block",opacity:n.css("opacity")}).animate({opacity:1},150),e.find(".modaal-gallery-item."+o.private_options.active_class).is(".gallery-item-"+l)?s.stop().animate({opacity:0},150,function(){a(this).hide()}):s.stop().css({display:"block",opacity:n.css("opacity")}).animate({opacity:1},150)})}))},create_video:function(a){var t,o=this;t='<iframe src="'+a+'" class="modaal-video-frame" frameborder="0" allowfullscreen></iframe>',o.build_modal('<div class="modaal-video-container">'+t+"</div>")},create_iframe:function(a){var t,o=this;t=null!==o.options.width||void 0!==o.options.width||null!==o.options.height||void 0!==o.options.height?'<iframe src="'+a+'" class="modaal-iframe-elem" frameborder="0" allowfullscreen></iframe>':'<div class="modaal-content-container">Please specify a width and height for your iframe</div>',o.build_modal(t)},modaal_open:function(){var t=this,o=a("#"+t.scope.id),e=t.options.animation;"none"===e&&(o.removeClass("modaal-start_none"),t.options.after_open.call(t,o)),"fade"===e&&o.removeClass("modaal-start_fade"),"slide-down"===e&&o.removeClass("modaal-start_slide_down");var i=o;a(".modaal-wrapper *[tabindex=0]").removeAttr("tabindex"),i="image"==t.options.type?a("#"+t.scope.id).find(".modaal-gallery-item."+t.private_options.active_class):o.find(".modaal-iframe-elem").length?o.find(".modaal-iframe-elem"):o.find(".modaal-video-wrap").length?o.find(".modaal-video-wrap"):o.find(".modaal-focus"),i.attr("tabindex","0").focus(),"none"!==e&&setTimeout(function(){t.options.after_open.call(t,o)},t.options.after_callback_delay)},modaal_close:function(){var t=this,o=a("#"+t.scope.id);t.options.before_close.call(t,o),null!==t.xhr&&(t.xhr.abort(),t.xhr=null),"none"===t.options.animation&&o.addClass("modaal-start_none"),"fade"===t.options.animation&&o.addClass("modaal-start_fade"),"slide-down"===t.options.animation&&o.addClass("modaal-start_slide_down"),setTimeout(function(){"inline"==t.options.type&&a("#"+t.scope.id+" .modaal-content-container").contents().detach().appendTo(t.scope.source),o.remove(),t.options.after_close.call(t),t.scope.is_open=!1},t.options.after_callback_delay),t.modaal_overlay("hide"),null!=t.lastFocus&&t.lastFocus.focus()},modaal_overlay:function(t){var o=this;"show"==t?(o.scope.is_open=!0,o.options.background_scroll||o.dom.addClass("modaal-noscroll"),a("#"+o.scope.id+"_overlay").length<1&&o.dom.append('<div class="modaal-overlay" id="'+o.scope.id+'_overlay"></div>'),a("#"+o.scope.id+"_overlay").css("background",o.options.background).stop().animate({opacity:o.options.overlay_opacity},o.options.animation_speed,function(){o.modaal_open()})):"hide"==t&&a("#"+o.scope.id+"_overlay").stop().animate({opacity:0},o.options.animation_speed,function(){a(this).remove(),o.dom.removeClass("modaal-noscroll")})},is_touch:function(){return"ontouchstart"in window||navigator.maxTouchPoints}},e=[];a.fn.modaal=function(t){return this.each(function(i){var l=a(this).data("modaal");if(l){if("string"==typeof t)switch(t){case"open":l.create_modaal(l);break;case"close":l.modaal_close()}}else{var n=Object.create(o);n.init(t,this),a.data(this,"modaal",n),e.push({element:a(this).attr("class"),options:t})}})},a.fn.modaal.options={type:"inline",content_source:null,animation:"fade",animation_speed:300,after_callback_delay:350,is_locked:!1,hide_close:!1,background:"#000",overlay_opacity:"0.8",overlay_close:!0,accessible_title:"Dialog Window",start_open:!1,fullscreen:!1,custom_class:"",background_scroll:!1,should_open:!0,close_text:"Close",close_aria_label:"Close (Press escape to close)",width:null,height:null,before_open:function(){},after_open:function(){},before_close:function(){},after_close:function(){},source:function(a,t){return t},confirm_button_text:"Confirm",confirm_cancel_button_text:"Cancel",confirm_title:"Confirm Title",confirm_content:"<p>This is the default confirm dialog content. Replace me through the options</p>",confirm_callback:function(){},confirm_cancel_callback:function(){},gallery_active_class:"gallery_active_item",outer_controls:!1,before_image_change:function(a,t){},after_image_change:function(a){},loading_content:'<div class="modaal-loading-spinner"><div><div></div></div><div><div></div></div><div><div></div></div><div><div></div></div><div><div></div></div><div><div></div></div><div><div></div></div><div><div></div></div></div>',loading_class:"is_loading",ajax_error_class:"modaal-error",ajax_success:function(){},instagram_id:null},a(function(){var o=a(".modaal");o.length&&o.each(function(){t(a(this))});var i=new MutationObserver(function(o){o.forEach(function(o){if(o.addedNodes&&o.addedNodes.length>0){[].some.call(o.addedNodes,function(o){var i=a(o);(i.is("a")||i.is("button"))&&(i.hasClass("modaal")?t(i):e.forEach(function(t){if(t.element==i.attr("class"))return a(i).modaal(t.options),!1}))})}})}),l={subtree:!0,attributes:!0,childList:!0,characterData:!0};setTimeout(function(){i.observe(document.body,l)},500)})}(jQuery,window,document);

/** ----------------------------------------
 * Slider
 ---------------------------------------- */
(function($){
	$(function() {

	/*-------------------------------------
	lang
	-------------------------------------*/
	var langSlide = "Slide";
	var langNextslide = "Next";
	var langPrevtslide = "Prev";
	var langPlay = "Play";
	var langPause = "Pause";


	/*-------------------------------------
	sclick (width modaal) update 2023/08/31 Accessibility
	-------------------------------------*/
	if($('.slick-wrapper').length){
		var duration = 6000;
		$('.slick-wrapper').each(function (i){
			var option = {
        // draggable: false,
        focusOnSelect: true,
        centerMode: true,
        variableWidth: true,
				autoplay: true,
				autoplaySpeed: duration,
				speed: 600,
				dots: false,
				arrows: true,
				infinite: true,
				pauseOnFocus: false,
				pauseOnHover: false,
				prevArrow: '<a href="#" class="slider_arrow slider_arrow-prev"><svg role="img" aria-labelledby="title-prev" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 7.591 13.061"><title id="title-prev">' + langPrevtslide +'</title><style type="text/css">.path{stroke: #6c6c6c;}</style><path d="M7.1,12.5l-6-6l6-6" fill="none" class="path" stroke-width="1.5" stroke-linejoin="miter"/></svg></a>',
				nextArrow: '<a href="#" class="slider_arrow slider_arrow-next"><svg role="img" aria-labelledby="title-next" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 7.591 13.061"><title id="title-next">' + langNextslide +'</title><style type="text/css">.path{stroke: #6c6c6c;}</style><path d="M0,6,6,0l6,6" transform="translate(6.53 0.53) rotate(90)" fill="none" class="path" stroke-width="1.5" stroke-linejoin="miter"/></svg></a>',
			}
			var slickWrapper = $(this);
			var slickMain = $(this).find('.slick');
			var arrowController = $(this).find(".slider_arrowController");
			var pauseController = $(this).find(".slider_pauseController");
			var playBtn;
			var pauseBtn;
			var currentIndex = 0;
			var currentTime = 0;
			var isPause = false;
			var isModalPause = false;

			var dotContainer = $(this).find(".slider_dotContainer");
			var dot;
			var dotTween;

			var length = slickMain.children().length;
			var display = 1;
			var displaySP = 1;
			var displayResponsive = display;
			var lengthPage = Math.ceil(length / display);
			var lengthPageSP = Math.ceil(length / displaySP);
			var lengthResponsive = lengthPage;

			var initial = slickWrapper.attr('data-slick-initial');
			var initialSlidePC = 0;
			var initialSlideSP = 0;
			var initialListPC = [];
			var initialListSP = [];
			for (var i = 0; i < lengthPage; i++) { initialListPC.push(pageNum(i, display));}
			for (var i = 0; i < lengthPageSP; i++) { initialListSP.push(pageNum(i, displaySP)); }

			if(initial == "random"){
				var randomPC = Math.floor(Math.random() * initialListPC.length)
				initialSlidePC = initialListPC[randomPC];
				var randomSP = Math.floor(Math.random() * initialListSP.length)
				initialSlideSP = initialListSP[randomSP];
			}else if(initial != "0"){
				if(initialListPC[initial]) initialSlidePC = initialListPC[initial];
				if(initialListSP[initial]) initialSlideSP = initialListSP[initial];
			}

			option.appendArrows = arrowController;
			option.responsive = [
				{
					breakpoint: 10000,
					settings: {
						arrows: true,
						initialSlide: initialSlidePC
					}
				},{
					breakpoint: 640,
					settings: {
						arrows: false,
						initialSlide: initialSlideSP
					}
				}
			]

			// init
			slickMain.on('init', function(event, slick){
				currentIndex = slick.currentSlide;
				appendPlays()
				addEvents();
				slickMain.find(".slick-item").css("opacity", 1);
				setTimeout(function(){
					slickMain.find('.slick-current').removeAttr('tabindex');
				},200);
			});
			slickMain.on('init breakpoint', function(event, slick){
				slickMain.find(".slick-item").css("opacity", 1);
				if(window.matchMedia("(max-width: 640px)").matches){
					displayResponsive = displaySP;
					lengthResponsive = lengthPageSP;
				}else{
					displayResponsive = display;
					lengthResponsive = lengthPage;
				}
				appendDots();
				addEventModal();
			});
			slickMain.slick(option);

			function addEvents(){
				slickMain.on("beforeChange", function (e, slick) {
					currentIndex = slick.currentSlide;
					offCurrentDot();
				});
				slickMain.on("afterChange", function (e, slick) {
					currentIndex = slick.currentSlide;
					onCurrentDot();
					if (isPause) slick.slickPause();
					setTimeout(function(){
						slickMain.find('.slick-current').removeAttr('tabindex');
					},200);
				});
        // 左右の透過の2周目ががたつく対応
        slickMain.on("beforeChange", (event, slick, currentSlide, nextSlide) => {
          slickMain.find(".slick-slide").each((index, el) => {
            const $this = $(el),
              slickindex = $this.attr("data-slick-index");
            if (nextSlide == slick.slideCount - 1 && currentSlide == 0) {
              if (slickindex == "-1") {
                $this.addClass("is-active-next");
              } else {
                $this.removeClass("is-active-next");
              }
            } else if (nextSlide == 0) {
              if (slickindex == slick.slideCount) {
                $this.addClass("is-active-next");
              } else {
                $this.removeClass("is-active-next");
              }
            } else {
              $this.removeClass("is-active-next");
            }
          });
        });
        // Adobe Analytics
        slickMain.find('a[data-click]').on({'click': function(){
          if(typeof s == "object" && typeof s.tl == "function") s.tl(true,'o',$(this).attr('data-click'));
        }});
			}

			function addEventModal(){
				slickMain.find('[data-modal="video"]').modaal({
					type: 'video',
					accessible_title: 'Movie Window',
					before_open: modal_open,
					before_close: modal_close
				});
				slickMain.find('[data-modal="image"]').modaal({
					type: 'image',
					accessible_title: 'Image Window',
					before_open: modal_open,
					before_close: modal_close
				});
				slickMain.find('[data-modal="iframe"]').modaal({
					type: 'iframe',
					accessible_title: 'Frame Window',
					before_open: modal_open,
					before_close: modal_close
				});
				// CSR Modal
				slickMain.find('[href^="#inline-"]').modaal({
					accessible_title: 'Dialog Window',
					custom_class: 'com_csr_modal',
					background: '#fff',
					overlay_opacity: 0.8,
					width: 646,
					before_open: modal_open,
					before_close: modal_close
				});
				slickMain.find('.com_csr_modalmain_close').click(function (){
					$('[href^="#inline-"]').modaal('close');
					return false;
				});
			}

			function appendPlays(){
				var html = '<a href="#" class="slider_btn slider_btn-pause" aria-pressed="false"><svg xmlns="http://www.w3.org/2000/svg" aria-labelledby="title-pause" width="9" height="12" viewBox="0 0 9 12"><title id="title-pause">' + langPause +'</title><g transform="translate(-1237 -767)"><rect width="3" height="12" transform="translate(1237 767)" fill="#6c6c6c" /><rect width="3" height="12" transform="translate(1243 767)" fill="#6c6c6c" /></g></svg></a>'
				html += '<a href="#" class="slider_btn slider_btn-play is-active" aria-pressed="true"><svg xmlns="http://www.w3.org/2000/svg" aria-labelledby="title-play" width="7.714" height="8.02" viewBox="0 0 7.714 8.02"><title id="title-play">' + langPlay +'</title><path d="M4.01,0,8.02,7.714H0Z" transform="translate(7.714) rotate(90)" fill="#000" /></svg></a>'
				pauseController.append(html);
				playBtn = pauseController.find(".slider_btn-play");
				pauseBtn = pauseController.find(".slider_btn-pause");
				playBtn.on('click', function() {
					slick_play();
					return false;
				});
				pauseBtn.on('click', function() {
					slick_pause();
					return false;
				});
			}

			function appendDots(){
				dotContainer.html("");
				for (var i = 0; i < lengthResponsive; i++) {
					var html = '<li>';
					html += '<a href="#" class="slider_dot" aria-current="false" data-slider-page="' + pageNum(i, displayResponsive) + '">';
					html += '<svg aria-labelledby="title-dot-' + (i + 1) + '" width="34" height="34" class="move"><title id="title-dot-' + (i + 1) + '">' + langSlide + (i + 1) + '</title><circle cx="17" cy="17" r="16" class="move_circle"></circle></svg><svg width="34" height="34"><circle cx="17" cy="17" r="16"></circle></svg>';
					html += '</a>';
					html += '</li>';
					dotContainer.append(html);
				}
				dot = dotContainer.find(".slider_dot");
				onCurrentDot();
				dot.on("click", function(){
					slickMain.slick('slickGoTo', $(this).attr('data-slider-page'));
					return false;
				});
			}

			function onCurrentDot(){
				var circle = dot.filter('[data-slider-page="' + currentIndex +'"]').find(".move_circle");
				var circumference = calcCircumference(32);
				dot.filter('[data-slider-page="' + currentIndex +'"]').addClass("is-current");
				dot.attr("aria-current", false);
				dot.filter('[data-slider-page="' + currentIndex +'"]').attr("aria-current", true);

				circle.css("stroke-dasharray", "0 " + circumference);
				dotTween = TweenMax.to(circle, duration / 1000, {
					"stroke-dasharray": circumference + " " + circumference,
					ease: Power0.easeNone,
					onUpdate: function () {
						currentTime = this.time() * 1000;
					}
				});
				if (isPause) {
					slickMain.slick('slickPlay')
						.slick("slickSetOption", "autoplaySpeed", duration);
					dotTween.pause();
				}
			}

			function offCurrentDot(){
				var circle = dot.filter('[data-slider-page="' + currentIndex +'"]').find(".move_circle");
				var circumference = calcCircumference(32);
				dot.filter('[data-slider-page="' + currentIndex +'"]').removeClass("is-current");
				dotTween = TweenMax.to(circle, 0, {
					"stroke-dasharray": "0 " + circumference
				});
			}

			function modal_open(){
				isModalPause = isPause;
				slick_pause();
			}
			function modal_close(){
				if(!isModalPause) slick_play();
			}

			function slick_play(){
				if (!isPause) return;
				isPause = false;
				playBtn.attr("aria-pressed", true);
				pauseBtn.attr("aria-pressed", false);
				playBtn.addClass("is-active");
				pauseBtn.removeClass("is-active");
				slickMain.slick('slickPlay')
					.slick("slickSetOption", "autoplaySpeed", duration)
				if (dotTween) dotTween.play();
			}

			function slick_pause(){
				if (isPause) return;
				isPause = true;
				pauseBtn.attr("aria-pressed", true);
				playBtn.attr("aria-pressed", false);
				pauseBtn.addClass("is-active");
				playBtn.removeClass("is-active");
				slickMain.slick('slickPause')
					.slick("slickSetOption", "autoplaySpeed", duration - currentTime)
				if (dotTween) dotTween.pause();
			}

			function calcCircumference(diameter){
				return diameter * Math.PI;
			}

			function pageNum(page, display){
				var result = page  * display;
				return result;
			}

		});
	}

	});
})(jQuery);

/** ----------------------------------------
 * NEWS xml 読み込み
 ---------------------------------------- */
var News = function () {
  // this.$topics = $(".news_list-topics");
  this.$release = $(".news_list-release");
  this.$important = $(".news_list-important");
};
News.prototype = {
  _url: {
    // topics: "/corporate/information/topics/data/rss.xml",
    release: "/corporate/information/news/data/rss.xml",
    important: "/SonyInfo/News/ServiceArea/data/important.xml",
  },

  _option: {
    // topics: {
    //   id: "topics",
    //   length: 3, // Topics の表示件数.
    // },
    release: {
      id: "release",
      length: 5, // News の表示件数.
    },
    important: {
      id: "important",
      length: 1
    }
  },

  init: function () {
    // this._option.topics.$target = this.$topics;
    this._option.release.$target = this.$release;
    this._option.important.$target = this.$important;

    // this.loadXml(this._url.topics, this._option.topics);
    this.loadXml(this._url.release, this._option.release);
    this.loadXml(this._url.important, this._option.important);
  },

  loadXml: function (url, option) {

    var _self = this;
    $.ajax({
      url: url,
      type: "get",
      dataType: "xml",
      cache: false,
      success: function (data) {
        _self.appendNews(data, option);
      },
      error: function () {
        console.log("error");
      }
    });
  },

  appendNews: function (data, option) {
    var _self = this;
    var $data = $(data);
    var $item = $data.find("item");

    $item.each(function (index, elem) {
      if (index >= option.length) return;

      var $elem = $(elem);
      var $ttl = $elem.find("title");
      var $date = $elem.find("pubDate");
      var $link = $elem.find("link");

      var ttl = $ttl.text();
      var month_english_list = ['Jan.', 'Feb.', 'Mar.', 'Apr.', 'May', 'Jun.', 'Jul.', 'Aug.', 'Sep.', 'Oct.', 'Nov.', 'Dec.'];
      var date = new Date($date.text());

      var newsData = {};
      newsData.id = option.id;
      newsData.subTxt = ttl.match(/\[.*?\]/);
      newsData.subTxt = newsData.subTxt ? newsData.subTxt[0].replace(/\[|\]/g, "") : "";
      newsData.mainTxt = ttl.replace(/\[.*?\]/, "");
      newsData.year = date.getFullYear();
      newsData.month = month_english_list[date.getMonth()];
      newsData.day = date.getDate();
      newsData.url = $link.text();

      var html = _self.defineHtml(newsData);

      option.$target.append(html);
    });
  },

  defineHtml: function (data) {
    var html = "";

    switch (data.id) {
      // case "topics":
      //   html += '<li class="news_item">';
      //   html += '<a href="' + data.url + '">';
      //   html += '<p class="news_item_date">' + data.month + ' ' + data.day + ', ' + data.year + '</p>';
      //   html += '<p class="news_item_txt font-medium">';
      //   html += '<span>' + data.subTxt + '</span>' + data.mainTxt;
      //   html += '</p></a></li>';
      //   break;
      case "release":
        html += '<li class="news_item">';
        html += '<a href="' + data.url + '">';
        html += '<p class="news_item_date">' + data.month + ' ' + data.day + ', ' + data.year + '</p>';
        html += '<p class="news_item_txt font-medium">';
        html += '<span>' + data.subTxt + '</span>' + data.mainTxt;
        html += '</p></a></li>';
        break;
      case "important":
        html += '<li class="news_item">'
        html += '<a href="' + data.url + '">'
        html += '<p class="news_item_date">' + data.month + ' ' + data.day + ', ' + data.year + '</p>';
        html += '<p class="news_item_txt font-medium">' + data.mainTxt + '</p>'
        html += '</a></li>'
        break;
      default:
        break;
    }

    return html;
  }
}

/** ----------------------------------------
 * 画像 読み込み後に表示
 ---------------------------------------- */
var OnLoadImg = function () {
  this.$img = $("img");
  this.$bgImg = $(".js-bgImg");
}
OnLoadImg.prototype = {
  init: function () {
    this.loadImg();
    this.loadBgImg();
  },

  loadImg: function () {
    var _self = this;
    this.$img.each(function (_, elem) {
      var img = new Image();
      var $elem = $(elem);
      img.src = $elem.attr("src");
      _self.onloadImg(img, $elem);
    });
  },

  loadBgImg: function () {
    var _self = this;
    this.$bgImg.each(function (_, elem) {
      var img = new Image();
      var $elem = $(elem);
      // background-image から 「 url, (, ), " 」 をとる.
      var src = $elem.css("background-image").replace(/url|\(|\)|"/g, "");
      img.src = src;
      _self.onloadImg(img, $elem);
    });
  },

  onloadImg: function (img, $elem) {
    img.onload = function () {
      var fitImg = new FitImg($elem);
      fitImg.init();

      $elem.css("opacity", 1);
    }
  }
}

/**
 * コーポレート活動, グループトピックスの画像を background-size: cover と同じ挙動にする. 
 * 画像名の支持はマニュアルには無いのでimgタグで実現.
 * */
var FitImg = function ($elem) {
  this.$img = $elem;
  this.$parent = $elem.parent();
}
FitImg.prototype = {

  _TARGET_CLASSNAMES: [
    "slider_item_inner",
    "initiativeItem_img",
    "activityItem_img"
  ],

  init: function () {
    var _self = this;

    this._TARGET_CLASSNAMES.forEach(function (classname) {
      if (_self.$parent.hasClass(classname)) {
        _self.checkImgShape();
      }
    });
  },

  /**
   * 縦長の画像か横長の画像かを判断.
   */
  checkImgShape: function () {
    this.$img.each(function (_, elem) {
      var $elem = $(elem);
      var width = $elem.width();
      var height = $elem.height();
      if (width > height) {
        $elem.css("height", "calc(100% + 2px)");
      } else {
        $elem.css("width", "calc(100% + 2px)");
      }
    })
  }
}

// ready
$(function () {

  var news = new News();
  news.init();

  var onLoadImg = new OnLoadImg();
  onLoadImg.init();

});