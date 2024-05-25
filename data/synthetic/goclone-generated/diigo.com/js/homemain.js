/**
 * User: Yixi
 * Date: 7/8/13
 * Time: 6:03 PM
 */

jQuery(function($){


//    $('.userpanelMenu').show();
    $("#userpanel")
        .on("mouseenter",function(e){
            $('.userpanelMenu').stop().show(0);
        })
        .on("mouseleave",function(e){
            $('.userpanelMenu').delay(400).hide(0);
        })

    var slide1 = $(".slide:eq(0)");
    var slide2 = $(".slide:eq(1)");
    var control1 = $(".controlButton:eq(0)");
    var control2 = $(".controlButton:eq(1)");



    $('.handlerButton').on('click',function(){

      if($('.mobileNav').length > 0){
          $('.mobileNav').remove();
      }else{
        var $ele;
        if($('.mobile .homeUserNav').length > 0){
            $ele = $('.mobile .homeUserNav').clone();
            $ele.addClass('mobileNav').removeClass('homeUserNav');

        }else if($('.mobile .userpanelMenu').length > 0){
            $ele = $('.mobile .userpanelMenu').clone();
            console.log($ele);
            $ele.attr('class','mobileNav').attr('style',"");

        }


        $ele.appendTo(document.body);
      }
    })




    $('#SignInButton').on('click',function(){
        if(_gaq && _gaq.push) {
            _gaq.push(['_trackEvent', 'homepage', 'click', 'sign in']);
        }
    });
    $('#_signUp').on('click',function(){
        if(_gaq && _gaq.push) {
            _gaq.push(['_trackEvent', 'homepage', 'click', 'sign up']);
        }

    });
    $('#_getStart').on('click',function(){
        if(_gaq && _gaq.push) {
            _gaq.push(['_trackEvent', 'homepage', 'click', 'get diigo now']);
        }

    });


});
