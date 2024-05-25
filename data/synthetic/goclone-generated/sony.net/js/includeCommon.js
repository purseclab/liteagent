var $tmpl = jQuery.noConflict();

(function(){
  /**
   * @namespace
   */
  var tmpl = {};

  tmpl.el = {
    'headerAll'      : '.tmpl-header-all',
    'utilityBtn'     : '.tmpl-js-spNav',
    'gnavItem'       : '.tmpl-header__gnav__item',
    'subMenuBtn'     : '.tmpl-js-subMenu',
    'subMenu'        : '.tmpl-submenu-wrap',
    'subMenuService' : '.tmpl-service',
    'subMenuAboutPC' : '.tmpl-about--pc',
    'navWrap'        : '.tmpl-header__nav-wrap',
    // 'searchSubmitPC' : '.tmpl-header__search__submit--pc',
    'searchSubmitPC' : '.tmpl-header_searchBtnContainer',
    'footerGroup'    : '.tmpl-footer__groupsite',
    'footerNav'      : '.tmlp-footer__nav-wrap'
  }

  tmpl.state = {
    'device'     : '',
    '_device'    : '',
    'event'      : 'click',
    'spMenuView' : false
  }

  /**
   * tmpl.updateState
   * @param {string} key stateType
   * @param {string} val stateValue
   */
  tmpl.updateState = function(key, val) {
    Object.keys(tmpl.state).forEach(function(item) {
      if(item === key) {
        tmpl.state[key] = val;
      }
    })
  }

  /**
   * tmpl.watch
   */
  tmpl.watch = function() {
    tmpl.replacement();
    
    $tmpl(window).on('resize', function() {
      tmpl.updateState('_device', tmpl.state.device);
      tmpl.updateState('device', tmpl.getDevice());

      if(tmpl.state._device === tmpl.state.device) return false;

      // var clickOrTap = (tmpl.state.device === 'pc')? 'click' : 'touchstart click';
      // tmpl.updateState('event', clickOrTap);

      $tmpl(tmpl.el.subMenuBtn).attr('aria-expanded', false).parent().removeClass('is-active');
      $tmpl(tmpl.el.subMenu).attr('aria-expanded', false).removeClass('is-active');

      if(window.matchMedia('(min-width:641px)').matches) {
        // PC or Tablet
        $tmpl(tmpl.el.utilityBtn).attr('aria-expanded', false).removeClass('is-active');
        $tmpl(tmpl.el.navWrap).attr('aria-expanded', true).show();
        $tmpl(tmpl.el.subMenu).hide();
        tmpl.updateState('spMenuView', false);
      } else {
        // SP
        if(tmpl.state.spMenuView) return false;
        $tmpl(tmpl.el.navWrap).attr('aria-expanded', false).hide();
        $tmpl(tmpl.el.subMenu).hide();
      }

      tmpl.replacement();
    });
  }

  /**
   * tmpl.getDevice
   * @return {string} deviceType
   */
  tmpl.getDevice = function(){
    if(window.matchMedia('(min-width:641px)').matches) {
      return 'pc';
    }else{
      return 'sp';
    }
  }

  /**
   * tmpl.replacement
   */
  tmpl.replacement = function() {
    if(window.matchMedia('(min-width:641px)').matches) {
      $tmpl(tmpl.el.footerGroup).after($tmpl(tmpl.el.footerNav));
    }else {
      $tmpl(tmpl.el.footerNav).after($tmpl(tmpl.el.footerGroup));
    }
  }

  /**
   * tmpl.toggleMenu
   */
  tmpl.toggleMenu = function() {
    var event = tmpl.state.event;
    
    $tmpl(tmpl.el.subMenuBtn).on(event, function(e) {
      e.preventDefault();

      if($tmpl(this).next(tmpl.el.subMenu).is(':animated')) return false;
      if($tmpl(tmpl.el.subMenuAboutPC).is(':animated')) return false;

      var $isnotThisSubMenuBtn = $tmpl(tmpl.el.subMenuBtn).not(this);
      var $isnotThisSubMenu = $isnotThisSubMenuBtn.next(tmpl.el.subMenu);

      var thisAboutFlg = $tmpl(this).next(tmpl.el.subMenu).hasClass('tmpl-about');

      if(tmpl.state.device === 'pc'){
        $isnotThisSubMenu.stop().animate({
          'top': '-145px'
        }, 400, function() {
          $isnotThisSubMenuBtn.attr('aria-expanded', false).parent().removeClass('is-active');
          $isnotThisSubMenu.attr('aria-expanded', false).removeClass('is-active');
          $tmpl(this).hide();
        });
        if(thisAboutFlg === false) {
          $tmpl(tmpl.el.subMenuAboutPC).stop().slideUp(300).attr('aria-expanded', false);
        }
      }

      if($tmpl(this).parent().hasClass('is-active')) {
        $tmpl(this).attr('aria-expanded', false).parent().removeClass('is-active');
        $tmpl(this).next(tmpl.el.subMenu).attr('aria-expanded', false).removeClass('is-active');
        if(tmpl.state.device === 'sp') $tmpl(this).stop().next(tmpl.el.subMenu).slideUp(300);
        if(tmpl.state.device === 'pc') {
          if($tmpl(this).next().hasClass('tmpl-service')){
            $tmpl(this).stop().next(tmpl.el.subMenuService).animate({
              'top': '-145px'
            }, 400, function(){
              $tmpl(this).hide();
            }); 
          } else{
            $tmpl(tmpl.el.subMenuAboutPC).stop().slideUp(300).attr('aria-expanded', false)
          }
        }
      } else {
        $tmpl(this).attr('aria-expanded', true).parent().addClass('is-active');
        $tmpl(this).next(tmpl.el.subMenu).attr('aria-expanded', true).addClass('is-active');
        if(tmpl.state.device === 'sp') $tmpl(this).stop().next(tmpl.el.subMenu).slideDown(300);
        if(tmpl.state.device === 'pc') {
          if($tmpl(this).next().hasClass('tmpl-service')){
            $tmpl(this).stop().next(tmpl.el.subMenuService).show().animate({
              'top': '68px'
            }, 400);
          } else{
            $tmpl(tmpl.el.subMenuAboutPC).stop().slideDown(300).attr('aria-expanded', true);
          }
        }
      }
      
      return false;
    });
  }

  /**
   * tmpl.keyEvent
   */
  tmpl.keyEvent = function() {
    // SP
    if(tmpl.state.device === 'sp') return false;

    // PC
    $tmpl('[data-gnav]').on('keydown', function(e) {
      var target = $tmpl(this).data('gnav');
      if(!e.shiftKey && e.keyCode === 9) {
        if($tmpl('[data-gnav-menu="' + target + '"]').css('display') === 'block'){
          e.preventDefault();
          $tmpl('[data-gnav-menu="' + target + '"]').find('.tmpl-item--first > a').focus();
        }
      }

      if(e.shiftKey && e.keyCode === 9) {
        var target = $tmpl(this).closest(tmpl.el.gnavItem).prev().children('a').data('gnav');
        if($tmpl('[data-gnav-menu="' + target + '"]').css('display') === 'block'){
          e.preventDefault();
          $tmpl('[data-gnav-menu="' + target + '"]').find('.tmpl-item--last > a').focus();
        }
      }
    });

    $tmpl('.tmpl-item--first > a').on('keydown', function(e) {
      var target = $tmpl(this).closest(tmpl.el.subMenu).data('gnav-menu');
      if(e.shiftKey && e.keyCode === 9) {
        e.preventDefault();
        $tmpl('[data-gnav="' + target + '"]').focus();
      }
    });

    $tmpl('.tmpl-item--last > a').on('keydown', function(e) {
      var target = $tmpl(this).closest(tmpl.el.subMenu).data('gnav-menu');
      if(!e.shiftKey && e.keyCode === 9) {
        e.preventDefault();
        $tmpl('[data-gnav="' + target + '"]').closest(tmpl.el.gnavItem).next().children('a').focus();
      }
    });

    $tmpl(tmpl.el.searchSubmitPC).on('keydown', function(e) {
      if(!e.shiftKey && e.keyCode === 9) {
        e.preventDefault();
        $tmpl('#tmpl_content').find('a').eq(0).focus();
      }
    });

    $tmpl('#tmpl_content').find('a').eq(0).on('keydown', function(e) {
      if(e.shiftKey && e.keyCode === 9) {
        e.preventDefault();
        $tmpl(tmpl.el.searchSubmitPC).find('a').eq(0).focus();
      }
    });
  }

  /**
   * tmpl.toggleSpMenu
   */
  tmpl.toggleSpMenu = function() {
    var event = tmpl.state.event;
    
    $tmpl(tmpl.el.utilityBtn).on(event, function(e) {
      e.preventDefault();

      if($tmpl(tmpl.el.navWrap).is(':animated')) return false;

      var bool = (tmpl.state.spMenuView)? false: true;
      $tmpl(this).toggleClass('is-active').attr('aria-expanded', bool);
      $tmpl(tmpl.el.navWrap).stop().slideToggle(200).attr('aria-expanded', bool);
      tmpl.updateState('spMenuView', !tmpl.state.spMenuView);
    });
  }

  /**
   * tmpl.init
   */
  tmpl.init = function() {
    tmpl.updateState('device', tmpl.getDevice());

    // var clickOrTap = (tmpl.state.device === 'pc')? 'click' : 'touchstart click';
    // tmpl.updateState('event', clickOrTap);

    // start scripts
    $tmpl(function() {
      tmpl.watch();
      tmpl.toggleSpMenu();
      tmpl.toggleMenu();
      tmpl.keyEvent();
    });
  }

  // start init
  tmpl.init();
})();