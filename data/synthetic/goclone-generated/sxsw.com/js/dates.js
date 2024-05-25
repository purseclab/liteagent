;(function ($) {
  $(document).ready(function () {
    function showdates() {
      $('.deadlines').slideDown()
      $(this).one('click', hidedates)
      return false
    }

    function hidedates() {
      $('.deadlines').slideUp()
      $(this).one('click', showdates)
      return false
    }

    $('.dates-open').one('click', showdates)

    $('.deadlines .close').on('click', function () {
      $(this).parent().slideUp()
    })

    // This is a simple hide show toggle where toggles are dearly needed.
    $('.hentry button.show-hide').click(function () {
      $this = $(this)
      $target = $this.prev('div')

      // Toggle the hidden class to show hide the rest of the whatever
      // you are show and hiding.
      $target.toggleClass('display-none')
      if (!$target.hasClass('display-none')) {
        $this.text('View less')
      }
      if ($target.hasClass('display-none')) {
        $this.text('View more')
      }
    })

    // logo for notitle in carousel
    $('div.notitle-text').html(
      '<div class="hero home-feature"><div class="relative md-col-10 lg-col-8 mx-auto center px-2"><header class="message inline-block"><h1>SXSW<span class="fs-8"><sub>®</sub></span>&nbsp;<span class="home-arrow mr2"><svg viewBox="0 0 100 100" style="fill: #000000;"><title>SXSW Arrow</title><polygon points="100 100 100 74.1 44.9 74.1 100 19.2 80.9 0 25.9 54.8 25.9 0 0 0 0 100 100 100"/></svg></span> 2018<br><span class="hc-dates">March 9&ndash;18<br></span></h1></header></div></div>'
    )

    // Final Countdown
    var finalCountDown =
      '<a id="top-countdown" class="final-countdown bg-purple fs-5" href="/attend/" target="_new"><strong>Registration Rates Increase In:</strong> <span class="ticker"></span></a>'
    var currentTime = new Date(Date.now())
    var time = new Date('3 March 2024 8:00 UTC')

    if (time > currentTime) {
      var element = document.getElementById('page')
      element.classList.add('countdown')

      // Header countdown
      $('header#globalHeader').prepend(finalCountDown)
      //console.log(time);
      $('.ticker').countdown({
        until: time, // change this, obviously
        layout: '{d<}{dn} {dl} {d>},' + '&nbsp;' + '{hn} {hl},' + '&nbsp;' + '{mn} {ml},' + '&nbsp;' + '{sn} {sl}',
        onExpiry: refreshPage,
      })

      function refreshPage() {
        window.location.reload(true)
      }

      // Vex Countdown
      // vex.defaultOptions.className = 'vex-theme-os'

      // function setVexClosedState() {
      //   sessionStorage.setItem('vex2closed', 'true')
      // }
      // var vex2closed = sessionStorage.getItem('vex2closed')
      // if (!vex2closed && typeof (vex2closed !== 'undefined')) {
      //   vex.dialog.alert({
      //     unsafeMessage:
      //       '<a id="pop-countdown" class="final-countdown vex-countdown center mt1" href="https://www.sxsw.com/attend/" target="_new">Registration rates increase in:</a><a href="https://www.sxsw.com/attend/" target="_new" class="final-countdown ticker2 founders-grotesque"></a><a id="button-countdown" href="https://cart.sxsw.com/" target="_new" class="btn btn-black mt2 vex-button">Register Now</a>',
      //     className: 'vex-theme-bottom-right-corner', // Overwrites defaultOptions
      //   })
      //   $('.ticker2').countdown({
      //     until: time,
      //     padZeroes: true,
      //     layout:
      //       '<span class="countdown-row countdown-show4">' +
      //       '<span class="countdown-section">' +
      //       '<span class="countdown-amount">' +
      //       '{dn}' +
      //       '<span class="vex-separator">' +
      //       ':' +
      //       '</span>' +
      //       '</span>' +
      //       '<span class="countdown-period">' +
      //       '{dl}' +
      //       '</span>' +
      //       '</span>' +
      //       '<span class="countdown-section">' +
      //       '<span class="countdown-amount">' +
      //       '{hnn}' +
      //       '<span class="vex-separator">' +
      //       ':' +
      //       '</span>' +
      //       '</span>' +
      //       '<span class="countdown-period">' +
      //       '{hl}' +
      //       '</span>' +
      //       '</span>' +
      //       '<span class="countdown-section">' +
      //       '<span class="countdown-amount">' +
      //       '{mnn}' +
      //       '<span class="vex-separator">' +
      //       ':' +
      //       '</span>' +
      //       '</span>' +
      //       '<span class="countdown-period">' +
      //       '{ml}' +
      //       '</span>' +
      //       '</span>' +
      //       '<span class="countdown-section">' +
      //       '<span class="countdown-amount">' +
      //       '{snn}' +
      //       '</span>' +
      //       '<span class="countdown-period">' +
      //       '{sl}' +
      //       '</span>' +
      //       '</span>' +
      //       '</span>',
      //   })
      //   $('button.vex-dialog-button-primary.vex-dialog-button.vex-first').html(
      //     '<svg fill="#FFFFFF" height="24" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg"><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/><path d="M0 0h24v24H0z" fill="none"/></svg>'
      //   )
      //   $('button.vex-dialog-button-primary.vex-dialog-button.vex-first').click(function () {
      //     setVexClosedState()
      //   })
      // }
    } else {
      $('a.final-countdown').remove() //remove header countdown
    }
  })
})(jQuery)
