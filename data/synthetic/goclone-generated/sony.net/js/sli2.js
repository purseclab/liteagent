function sli2(){
    let duration = 5000;
    let langNextslide = "Next";
    let langPrevtslide = "Prev";
    $(".sli_main").slick({
          autoplay: true,
          autoplaySpeed: duration,
          speed: 400,
          dots: false,
          arrows: true,
          infinite: true,
          lazyLoad: 'ondemand',
          appendArrows: $('.sli2_arrows'),
          prevArrow: `<button class="sli2 slick-prev"> ${langPrevtslide} </button>`,
          nextArrow: `<button class="sli2 slick-next"> ${langNextslide} </button>`,
          asNavFor: ".sli_thum",
      }).on('afterChange', function(event, slick, currentSlide , slideCount){
        let coun_sli = slick.currentSlide + 1;
        let max_sli = slick.slideCount;
        $('.sli2_count').text(`${coun_sli} / ${max_sli}`);
      });
    $(".sli_thum").slick({
            accessibility:false,
            focusOnSelect: true,
            autoplay: false,
            dots: false,
            arrows: false,
            infinite: false,
            pauseOnFocus: false,
            pauseOnHover: false,
            asNavFor: ".sli_main",
    }).on('afterChange', function(event, slick, currentSlide , slideCount){
      $(".sli_thum").find(".sli_cul").attr("aria-selected","false");
      $(".sli_thum").find(".slick-current").attr("aria-selected","true");

    });
    $(".sli2_play_stop button").on("click", function() {
        if($(this).hasClass("paused")){
          $(".sli_main").slick("slickPlay");
          $(this).removeClass("paused").html(`<svg xmlns="http://www.w3.org/2000/svg" width="9" height="12" viewBox="0 0 9 12"><title id="sli2title-pause">Pause</title><g transform="translate(-1237 -767)"><rect width="3" height="12" transform="translate(1237 767)" fill="#6c6c6c"></rect><rect width="3" height="12" transform="translate(1243 767)" fill="#6c6c6c"></rect></g></svg>`);
        }else{
          $(".sli_main").slick("slickPause");
          $(this).addClass("paused").html(`<svg xmlns="http://www.w3.org/2000/svg" width="7.714" height="8.02" viewBox="0 0 7.714 8.02"><title id="sli2title-pause">Start</title><path d="M4.01,0,8.02,7.714H0Z" transform="translate(7.714) rotate(90)" fill="#6c6c6c"></path></svg>`);
        }
      });
      $('.sli_main')
  };
  $(document).ready(function(){
    sli2();
    $(".sli_thum").find(".sli_cul").attr("aria-selected","false");
    $(".sli_thum").find(".slick-current").attr("aria-selected","true");
  });
  