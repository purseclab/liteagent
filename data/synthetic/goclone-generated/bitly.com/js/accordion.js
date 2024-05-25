jQuery(document).ready(function ($) {


    $('section.accordion-block.Horizontal .tabs-title').mouseenter(function(event) {
        //console.log('enter')
        $('section.accordion-block.Horizontal .tabs-title').removeClass('is-active');
        $('.tabs-panel').removeClass('is-active').attr('aria-hidden', 'true');
        $(this).addClass('is-active');
        panel = $(this).attr('data-toggle');
        $('.tabs-panel').attr('aria-hidden', 'true');
        $(panel).addClass('is-active').attr('aria-hidden', 'false');
    });

    $(' section.accordion-block.Horizontal .tabs-title a').on('click', function() {
        window.location = $(this).attr('href');
    });



    $(' section.accordion-block.v3 .accordion-item:first-child .accordion-title').trigger('click');

})