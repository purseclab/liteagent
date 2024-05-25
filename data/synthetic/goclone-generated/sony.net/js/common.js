/**
 * グロナビの処理.
 * コンテンツ内でjQueryのバージョンが競合して上書きされてしまうため
 * jQuery を使用せずに実装.
 */

if (!Element.prototype.matches) {
  Element.prototype.matches =
    Element.prototype.msMatchesSelector ||
    Element.prototype.webkitMatchesSelector;
}

if (!Element.prototype.closest) {
  Element.prototype.closest = function (s) {
    var el = this;

    do {
      if (Element.prototype.matches.call(el, s)) return el;
      el = el.parentElement || el.parentNode;
    } while (el !== null && el.nodeType === 1);
    return null;
  };
}

var COMMON_DATA = {
  lang: "en",
};

var Header = function () {
  var getDOM = function (selector) {
    return document.querySelector(selector);
  };

  var getDOMAll = function (selector) {
    return document.querySelectorAll(selector);
  };

  this.$body = getDOM("body");
  this.$header = getDOM("#tmpl-header");
  this.$bg = getDOM(".tmpl-header_bg");
  this.$head = getDOM(".tmpl-header_head");
  this.$logo = getDOM(".tmpl-header_logo");
  this.$logoImg = getDOM(".tmpl-header_logo_img");
  this.$hamburgerBtn = getDOM(".tmpl-headerHamburger");
  this.$hamburgerBtnName = getDOM(".tmpl-headerHamburger_name");
  this.$nav = getDOM(".tmpl-headerNav"); // SP サイズ スクロール要素.
  this.$navItem = getDOMAll(".tmpl-headerNav_item");
  this.$navItemHome = getDOM(".tmpl-headerNavItem_home");
  this.$navItemLink = getDOMAll(".tmpl-headerNavItem_label");
  this.$contentTtlLink = getDOMAll(".tmpl-headerContents_ttl > a"); // 関連コンテンツ
  this.$contentItem = getDOMAll(".tmpl-headerContents_item > a"); // 関連コンテンツ内要素
  this.$navTopLink = getDOMAll(".tmpl-headerNavDropDown_toCategoryTop > a");
  this.$navLink = getDOMAll(".tmpl-headerNavDropDown_item > a");
  this.$dropDownBg = getDOM(".tmpl-headerNavDropDownBg");
  this.$dropDownBtn = getDOMAll(".tmpl-headerNavItem_label");
  this.$spDropDownBtn = getDOMAll(".tmpl-headerNavItem_home, .tmpl-headerNavItem_label, .contactLink");
  this.$dropDown = getDOMAll(".tmpl-headerNavDropDown");
  this.$dropClose = getDOMAll(".tmpl-headerClose");
  this.$dropDownItem = getDOMAll(".tmpl-headerNavDropDownItem");
  this.$searchBtn = getDOM(
    ".tmpl-header_searchBtn:not(.tmpl-headerSearch_close)"
  );
  this.$searchOpenBtn = getDOM(".search_open");
  this.$searchNotBtn = getDOM(".search_close");
  this.$search = getDOM(".tmpl-headerSearch");
  this.$searchInput = getDOM(".tmpl-headerSearch_input");
  this.$searchBlue = getDOM("#searchBlue");
  this.searchImg = getDOM(".tmpl-header_searchBtn svg");
  this.searchcloseBtn = getDOM(".tmpl-header_searchCloseBtn");
  // this.$searchSubmit = getDOM('.tmpl-headerSearch input[type="submit"]');
  this.$searchName = getDOM(".tmpl-header_searchBtn_name");
  this.$searchClose = getDOMAll(".tmpl-headerSearch_close");
  this.$contact = getDOM(".contactLink");
  this.$pauseBtn = getDOM(".tmpl-headerNav_pauseController_btn");
  this.$link = this.$header.querySelectorAll("a");

  this.dropDownClassNames = ["js-dropDown", "js-dropDownBg"];

  this.pathname = location.pathname;

  this.isOpen = false;
  this.isEnter = false;
  this.onReadySlider = false;
  this.isTablet = false;

  this.dropDownDelay = 150; // メガドロのナナメ移動などを制御するための判定時間.
  this.savedScrollTop = 0;
  this.scrollTimer = false;
  this.isPauseSlider = false;

  this.duration = 0.28;

  this.className = {
    open: "is-open",
    hide: "is-hide",
    active: "is-active",
  };

  this.Slider = {};
  this.$sliderPauseBtn = getDOMAll(".pause");
  this.$sliderPlayBtn = getDOMAll(".play");
  this.$sliderBtn = getDOMAll(".tmpl-headerNav_pauseController_btn");
  this.$noBtn = getDOMAll(".no_button");
  this.dropCategoryItem = getDOMAll(".tmpl-headerNavItem_dropDown");

  this.isShowSearchArea = false;
  this.isDrop = false;
  // this.isIE = this.getIsIE();
};

/** ----------------------------------------
 * Header.prototype START
 ---------------------------------------- */
Header.prototype = {
  init: function () {
    this.prepare();
    // this.initSlider();
    this.addEvents();
    this.setImg();
  },

  prepare: function () {
    this.isSmallLayout = window.innerWidth < 641;
    if (window.innerWidth > 640 && window.ontouchstart === null) {
      this.isTablet = true;
    }

    // グロナビリンク表示判定
    if (this.isSmallLayout) {
      this.$header.classList.add("sp-header");
    } else {
      this.$header.classList.remove("sp-header");
    }

    // タッチデバイス判定
    if (this.isTouchDevice() && navigator.userAgent.indexOf('iPhone') > 0 || navigator.userAgent.indexOf('iPad') > 0 || navigator.userAgent.indexOf('iPod') > 0) {
      this.$body.classList.add("touch");
    }

    // パスが/でなければh1ではなくpになる
    if (this.pathname == "/") {
      const tabP = document.createElement("p");
      tabP.innerHTML = '<a href="/" data-analytics-name="SonyLogo"><img src="/template/2020/en/img/logo.svg" alt="SONY" class="tmpl-header_logo_img"></a>';
      tabP.classList.add("tmpl-header_logo");
      this.$logo.replaceWith(tabP);
    }
  },

  addEvents: function () {
    var that = this;
    this.$hamburgerBtn.addEventListener(
      "click",
      this.onClickHamburgerBtn.bind(this)
    );

    //ドロップダウンボタン
    for (var i = 0; i < this.$dropDownBtn.length; i++) {
      this.$dropDownBtn[i].addEventListener("click", function (e) {
        that.onClickDropDownBtn(e);
      });
    }

    document.addEventListener("click", function (e) {
      // クラス属性の値で判定
      if (e.target && e.target.classList.contains("search_open")) {
        that.showSearchArea(e);
      } else if (e.target && e.target.classList.contains("search_close")) {
        that.hideSearchArea(e);
      }
    });

    for (var s = 0; s < this.$searchClose.length; s++) {
      this.$searchClose[s].addEventListener("click", function (e) {
        that.hideSearchArea(e);
      });
    }

    for (var i = 0; i < this.$dropDownBtn.length; i++) {
      this.$dropDownBtn[i].addEventListener("click", function (e) {
        var $target = e.currentTarget;
        if (window.innerWidth > 641) {
          e.preventDefault();
          // console.log(e.currentTarget)
          if (e.currentTarget.parentNode.classList.contains("is-open")) {
            that.$navItem.forEach(navItem => {
              that.closeDropDown(navItem, that.$dropDown, {
                duration: 0
              });
              var $targetLabel = navItem.querySelector('.tmpl-headerNavItem_label');
              // console.log($targetLabel)
              $targetLabel && $targetLabel.setAttribute("aria-expanded", false);
            });

            that.$dropDown.forEach(element => {
              element.querySelectorAll('.tmpl-headerContents_item > a').forEach(item => {
                item.style.visibility = 'hidden';
              });
            });
          } else {
            // console.log(1)
            that.onMouseEnterDropDownBtn(e);
            that.$navItem.forEach(element => {
              var $targetLabel = element.querySelector('.tmpl-headerNavItem_label');
              $targetLabel && $targetLabel.setAttribute("aria-expanded", false);
              $target.setAttribute("aria-expanded", true);
            });
            that.$dropDown.forEach(element => {
              element.querySelectorAll('.tmpl-headerContents_item > a').forEach(item => {
                item.style.visibility = 'visible';
              });
            });
            // this.$navItemLink.setAttribute("aria-expanded", false);
          }
        }
      });
      // this.$dropDownBtn[i].addEventListener("mouseleave", function (e) {
      //   that.onMouseLeaveDropDownBtn(e);
      // });
    }


    // for (var i = 0; i < this.$dropDown.length; i++) {
    //   this.$dropDown[i].addEventListener("click", function (e) {
    //     that.onMouseEnterDropDown(e);
    //   });
    //   this.$dropDown[i].addEventListener("mouseleave", function (e) {
    //     that.onMouseLeaveDropDown(e);
    //   });
    // }
    // どこかしらバツボタンを押したらメニューを閉じる
    for (var i = 0; i < this.$dropClose.length; i++) {
      this.$dropClose[i].addEventListener("click", function (e) {
        var $navItem = e.currentTarget.closest('.tmpl-headerNav_item');
        var $navItem_label = $navItem.querySelector('.tmpl-headerNavItem_label');
        $navItem_label.setAttribute("aria-expanded", false);
        that.closeDropBtn($navItem, that.$dropDown, {
          duration: 0
        });
      });
    }
    // ホームにマウスオーバーしたらメニューを閉じる
    // this.$navItemHome.addEventListener("mouseenter",  function(e) {
    //   that.closeDropDown(that.$navItem, that.$dropDown, { duration: 0 });
    // });
    // PCはお問い合わせにフォーカスがあったらドロップダウンが閉じる仕組み
    this.$contact.addEventListener("focus", function (e) {
      that.closeDropDown(that.$navItem, that.$dropDown, {
        duration: 0
      });
    });
    // スマホ版は検索アイコンにフォーカスが合ったら閉じる仕組み
    this.$searchBtn.addEventListener("focus", function () {
      that.onCloseHamburgerBtn();
    });

    for (var i = 0; i < this.$link.length; i++) {
      this.$link[i].addEventListener("click", function (e) {
        that.analyticsClickLink(e);
      });
    }

    // for (var n = 0; n < this.$navItemLink.length; n++) {
    //   this.$navItemLink[n].addEventListener("click", function (e) {
    //     that.navClickLink(e);
    //   });
    // }

    //関連コンテンツのクリックイベント（SP）
    for (var c = 0; c < this.$contentTtlLink.length; c++) {
      this.$contentTtlLink[c].addEventListener("click", function (e) {
        that.conClickLink(e);
      });
    }

    // スマホ版のみ
    if (window.innerWidth < 641) {
      this.$hamburgerBtn.addEventListener("blur", function (e) {
        if (that.isOpen) {
          that.$navItemHome.focus();
        }
      });
    }

    /** 検索関係のイベントまとめ */
    this.addSearchEvents(that);

    window.addEventListener("resize", this.onResize.bind(this));

    document.addEventListener("keydown", function (e) {
      that.onKeyDown(e);
    });
  },

  setImg() {
    const src = this.$logoImg.getAttribute('src');
    this.$logoImg.setAttribute('src', '');
    this.$logoImg.addEventListener("load", () => {
      this.$header.style.visibility = "visible";
    });
    this.$logoImg.setAttribute('src', src);
  },

  /** 検索関係のイベントまとめ */
  addSearchEvents: function (that) {
    /**
     * 行数が離れているのでコメント...
     * this.$searchBtn = getDOM(".tmpl-header_searchBtn:not(.tmpl-headerSearch_close)");
     * this.$searchInput = getDOM(".tmpl-headerSearch_input");
     * this.$searchSubmit = getDOM('.tmpl-headerSearch input[type="submit"]');
     */

    var $searchClose = document.getElementById("tmpl-header_searchClose");

    /** キーボード操作時に検索エリア内でループさせる. */
    // this.$searchSubmit.addEventListener("blur", function () {
    //   that.$searchBtn.focus();
    //   $searchClose.classList.add("onfocus");
    // });

    // this.$searchBtn.addEventListener("blur", function () {
    //   that.$searchInput.focus();
    //   $searchClose.classList.remove("onfocus");
    // });

    // this.$searchInput.addEventListener("blur", function () {
    //   that.$searchBlue.focus();
    // });
  },

  onClickHamburgerBtn: function () {
    var tweenOption = {
      ease: "circ.out",
    };

    if (this.isOpen == true) {
      this.isOpen = false;
      for (var i = 0; i < this.$spDropDownBtn.length; i++) {
        this.$spDropDownBtn[i].style.visibility = "hidden";
      }
      this.close(tweenOption);
      this.$hamburgerBtnName.innerText = "menu";
      this.$hamburgerBtn.setAttribute("aria-expanded", false);
    } else if (this.isOpen == false) {
      this.isOpen = true;
      for (var i = 0; i < this.$spDropDownBtn.length; i++) {
        this.$spDropDownBtn[i].style.visibility = "visible";
      }
      this.open(tweenOption);
      this.$hamburgerBtnName.innerText = "close";
      this.$hamburgerBtn.setAttribute("aria-expanded", true);
    }
  },

  // 検索アイコンにフォーカスがのった時にメニューを閉じる
  onCloseHamburgerBtn: function () {
    if (window.innerWidth < 641) {
      var tweenOption = {
        ease: "circ.out",
      };

      this.isOpen = false;
      for (var i = 0; i < this.$spDropDownBtn.length; i++) {
        this.$spDropDownBtn[i].style.visibility = "hidden";
      }
      this.close(tweenOption);
      this.$hamburgerBtnName.innerText = "menu";
    }
  },

  // SPサイズでのアコーディオン. タブレットは別挙動
  onClickDropDownBtn: function (e) {
    if (
      (this.isSmallLayout = window.innerWidth < 641 || this.isTablet == true)
    ) {
      e.preventDefault();
    }
    if (!this.isTouchDevice() && !this.isSmallLayout) return;

    if (this.isTablet) {
      var option = this.setDropDownTarget(e);
      var $navItem = option.$navItem;
      var $dropDown = option.$dropDown;
      var tweenOption = option.tweenOption;

      var that = this;
      // 一旦is-openを外す
      $navItem.classList.remove(this.className.open);
      $navItem.setAttribute("aria-expanded", true); //いつ効いてるのか不明

      // 通り過ぎた場合は無視
      setTimeout(function () {
        var isheaderItemHover = that.checkIsHoverDropDown();

        if (e.type === "focus") isheaderItemHover = true;

        // - !_self.isEnter ナナメのカーソル移動を制御.
        if (isheaderItemHover && !that.isEnter) {
          if ($navItem.classList.contains("js-dropDown") == true) {
            that.openDropDown($navItem, $dropDown, tweenOption, e);
          } else {
            that.closeDropDown($navItem, $dropDown, tweenOption);
          }
        }
      }, this.dropDownDelay);
    } else {
      var option = this.setDropDownTarget(e);
      var $navItem = option.$navItem;
      var $dropDown = option.$dropDown;
      var tweenOption = option.tweenOption;
      var $navItemLink = $navItem.querySelector('.tmpl-headerNavItem_label');

      if ($navItem.classList.contains(this.className.open) == true) {
        let connectionContent = $navItem.getElementsByClassName("tmpl-headerContents");
        if(connectionContent.length != 0) {
          let $dropDown = connectionContent[0].querySelector('.tmpl-headerContents_items');
          let $conTtl = connectionContent[0].querySelector('.tmpl-headerContents_ttl > a');
          let $dropDownItem = $dropDown.querySelectorAll('.tmpl-headerContents_item > a');
          $dropDownItem.forEach(element => {
            element.style.visibility = 'hidden';
          });
          $conTtl.setAttribute("aria-expanded", false);
          $conTtl.querySelector(".tmpl-headerContents_name").innerText = "open";
          $conTtl.closest(".tmpl-headerContents").classList.remove(this.className.open);
          // インナーの高さに揃える
          $conTtl.closest(".tmpl-headerNavDropDown").style.height = $conTtl.closest(".tmpl-headerNavDropDown_inner").clientHeight + "px";
        }
        $navItem.querySelector(".tmpl-headerNavItem_name").innerText = "open";
        $navItemLink.setAttribute("aria-expanded", false);
        this.closeDropDown($navItem, $dropDown, tweenOption);
      } else {
        $navItem.querySelector(".tmpl-headerNavItem_name").innerText = "close";
        $navItemLink.setAttribute("aria-expanded", true);
        this.openDropDown($navItem, $dropDown, tweenOption);
      }
    }
  },

  //PCのみ
  onMouseEnterDropDownBtn: function (e) {
    if (this.isSmallLayout) return;

    var option = this.setDropDownTarget(e);
    var $navItem = option.$navItem;
    var $dropDown = option.$dropDown;
    var tweenOption = option.tweenOption;

    // 通り過ぎた場合は無視
    var that = this;

    // クラスの追加する前に一旦削除
    for (var l = 0; l < this.$navItemLink.length; l++) {
      this.$navItemLink[l].classList.remove("enterLink");
      this.$navItemLink[l].setAttribute("aria-expanded", false);
    }

    // 全てのドロップダウンリンクをhiddenにする
    for (var t = 0; t < this.$navTopLink.length; t++) {
      this.$navTopLink[t].style.visibility = "hidden";
    }
    for (var o = 0; o < this.$navLink.length; o++) {
      this.$navLink[o].style.visibility = "hidden";
    }
    
    // クラスの追加する
    e.currentTarget.classList.add("enterLink");
    e.currentTarget.setAttribute("aria-expanded", true);

    setTimeout(function () {
      var isheaderItemHover = that.checkIsHoverDropDown();

      if (e.type === "focus") isheaderItemHover = true;

      // - !_self.isEnter ナナメのカーソル移動を制御.
      // if (isheaderItemHover && !that.isEnter) {
      if ($navItem.classList.contains("js-dropDown") == true) {
        that.openDropDown($navItem, $dropDown, tweenOption, e);
      } else {
        that.closeDropDown($navItem, $dropDown, tweenOption);
      }
      // }
    }, this.dropDownDelay);
  },

  onMouseLeaveDropDownBtn: function (e) {
    // console.log('onMouseLeave')
    if (this.isSmallLayout) return;
    this.isEnter = false;

    var option = this.setDropDownTarget(e);
    var $navItem = option.$navItem;
    var $dropDown = option.$dropDown;
    var tweenOption = option.tweenOption;

    var isDropDownHover = this.checkIsHoverDropDown();

    if (isDropDownHover && !this.isEnter) return;

    var that = this;

    // クラスの削除
    for (var l = 0; l < this.$navItemLink.length; l++) {
      this.$navItemLink[l].classList.remove("enterLink");
      this.$navItemLink[l].setAttribute("aria-expanded", false);
    }

    setTimeout(function () {
      var isheaderNavItemHover = that.checkIsHoverDropDown();

      // - カーソルが外れた直後にドロップダウンに戻った場合は無視.
      if (isheaderNavItemHover && that.isEnter) return;
      that.closeDropDown($navItem, $dropDown, tweenOption);
    }, that.dropDownDelay);
  },

  onMouseEnterDropDown: function () {
    this.isEnter = true;
  },

  onMouseLeaveDropDown: function (e) {
    this.onMouseLeaveDropDownBtn(e);
  },

  /**
   * TAB + shift で focus した際もドロップダウンを開く.
   * @param {Event} e
   */
  onFocusDropDownItem: function (e) {
    var $target = $(e.currentTarget);
    var $navItem = $target[0].closest(".tmpl-headerNav_item");
    var $dropDown = $navItem.querySelector(".tmpl-headerNavItem_dropDown");

    var tweenOption = {
      ease: "circ.out",
      duration: this.duration,
    };

    var isFocusEvent = true;

    this.openDropDown($navItem, $dropDown, tweenOption, isFocusEvent);
  },

  onTouchStart: function (e) {
    if (!this.isOpen) return;
    this.touchStartX = e.touches[0].pageX;
    this.touchStartY = e.touches[0].pageY;
  },

  onTouchMove: function (e) {
    if (!this.isOpen) return;
    this.touchMoveX = e.changedTouches[0].pageX;
    this.touchMoveY = e.changedTouches[0].pageY;
  },

  onTouchEnd: function (e) {
    if (!this.isOpen) return;
    const isSwipeRight =
      this.touchMoveX - this.touchStartX > 50 &&
      Math.abs(this.touchMoveY - this.touchStartY) < 100;

    if (this.$header.classList.contains(this.className.open) && isSwipeRight) {
      this.close({
        ease: "circ.out"
      });
      this.touchMoveX = this.touchStartX;
      this.touchMoveY = this.touchStartY;
    }
  },

  onKeyDown: function (e) {
    this.isShiftKeyDown = e.shiftKey ? true : false;

    if (e.ctrlKey && e.shiftKey && e.keyCode === 70) {
      this.$header.classList.remove(this.className.hide);
      return false;
    } else if (e.keyCode === 27) {
      if (this.isShowSearchArea) this.hideSearchArea();
      if (this.isDrop)
        this.closeDropDown(this.$navItem, this.$dropDown, {
          duration: 0
        });
      return false;
    }
  },

  onScroll: function () {
    this.scrollTop = window.scrollTo();
    var ScrollDirection = this.getScrollDirection();

    if (this.scrollTop < 50 || this.isOpen) {
      this.$header.classList.remove(this.className.hide);
    } else {
      switch (ScrollDirection) {
        case "down":
          this.$header.classList.add(this.className.hide);
          break;
        case "up":
          this.$header.classList.remove(this.className.hide);
          break;
      }
    }
    this.saveScrollTop();
  },

  onResize: function (e) {
    if (this.resizeTimer) clearTimeout(this.resizeTimer);

    var that = this;
    this.resizeTimer = setTimeout(function () {
      that.prepare();
      that.reset();
      if (window.innerWidth < 641) {
        that.$header.classList.add("sp-header");
        for (var i = 0; i < that.$spDropDownBtn.length; i++) {
          that.$spDropDownBtn[i].style.visibility = "hidden";
        }
      } else {
        that.$header.classList.remove("sp-header");
        for (var i = 0; i < that.$spDropDownBtn.length; i++) {
          that.$spDropDownBtn[i].style.visibility = "visible";
        }
      }
    }, 100);
  },

  // navClickLink: function (e) {
  //   // enterが押されたか判定する
  //   var $target = e.currentTarget;
  //   if (
  //     e.detail == 0 ||
  //     window.innerWidth < 641 ||
  //     document.activeElement == $target
  //   ) {
  //     e.preventDefault();
  //     if ($target.classList.contains("enterLink")) {
  //       this.onMouseLeaveDropDownBtn(e);
  //     } else {
  //       this.onMouseEnterDropDownBtn(e);
  //     }
  //   }
  // },

  conClickLink: function (e) {
    // enterが押されたか判定する
    e.preventDefault();
    var $target = e.currentTarget;
    if (window.innerWidth < 641) {
      var $dropDown = $target.closest(".tmpl-headerContents").querySelector('.tmpl-headerContents_items');
      var $dropDownItem = $dropDown.querySelectorAll('.tmpl-headerContents_item > a');
      var $isOpen = $target.closest(".tmpl-headerContents").classList.contains(this.className.open);

      if ($isOpen) {
        $dropDownItem.forEach(element => {
          element.style.visibility = 'hidden';
        });
        $target.setAttribute("aria-expanded", false);
        $target.querySelector(".tmpl-headerContents_name").innerText = "open";
      } else {
        $dropDownItem.forEach(element => {
          element.style.visibility = 'visible';
        });
        $target.setAttribute("aria-expanded", true);
        $target.querySelector(".tmpl-headerContents_name").innerText = "close";
      }

      $target.closest(".tmpl-headerContents").classList.toggle(this.className.open);
      // インナーの高さに揃える
      $target.closest(".tmpl-headerNavDropDown").style.height = $target.closest(".tmpl-headerNavDropDown_inner").clientHeight + "px";
    }
  },

  /**
   * グロナビ内のリンクをクリックした際の計測.
   * @param {Event} e
   */
  analyticsClickLink: function (e) {
    // s: AppMeasurement.js, s_code.js が問題なく読み込めていれば定義されている.
    if (!s) return;

    var $target = e.currentTarget;
    var name = $target.getAttribute("data-analytics-name");
    var category = "";

    /**
     * closest: ドロップダウン内のリンクをクリックした場合.
     * nextElementSibling: グロナビの項目をクリックした場合.
     */
    var dropDownDOM =
      $target.closest(".tmpl-headerNavItem_dropDown") ||
      $target.nextElementSibling;
    // ハンバーガーも除外
    if (dropDownDOM) {
      category = dropDownDOM.getAttribute("data-category") || '';
    }
    var url = location.href;
    var lang = COMMON_DATA.lang;
    var txt = "headernavi_" + lang + "+" + category + "_to_" + name + "+" + url;
    console.log(txt);

    s.tl(true, "o", txt);
  },

  /**
   * ドロップダウンが開いたタイミングで発火する計測.
   * @param {JQuery} $dropDown // - ドロップダウンのJqueryオブジェクト.
   */
  analyticsOpenDropDown: function ($dropDown) {
    var category = $dropDown.getAttribute("data-category");
    var url = location.href;
    var txt =
      "headernavi_" + COMMON_DATA.lang + "_show_" + category + "+" + url;

    s.tl(true, "o", txt);
  },

  /**
   * スクロールの方向を "down" か "up" 文字列で返す.
   */
  getScrollDirection: function () {
    return this.scrollTop > this.savedScrollTop ? "down" : "up";
  },

  /**
   * this.scrollTop を this.savedScrollTop に保存.
   */
  saveScrollTop: function () {
    // IE の挙動が不安定なので出しわけ.
    var that = this;
    if (this.isIE) {
      if (this.scrollTimer) clearTimeout(that.scrollTimer);
      this.scrollTimer = setTimeout(function () {
        that.savedScrollTop = that.scrollTop;
      }, 100);
    } else {
      this.savedScrollTop = this.scrollTop;
    }
  },

  setDropDownTarget: function (e) {
    var $target = e.currentTarget;
    var $navItem = $target.parentNode;
    var $dropDown = $navItem.querySelector(".tmpl-headerNavItem_dropDown");

    var tweenOption = {
      ease: "circ.out",
      duration: this.duration,
    };

    var option = {
      $navItem: $navItem,
      $dropDown: $dropDown,
      tweenOption: tweenOption,
    };

    return option;
  },

  /**
   * ホバー要素のセレクタに this.dropDownClassNames が含まれているかを判定.
   */
  checkIsHoverDropDown: function () {
    var $hovers = document.querySelectorAll(":hover");
    let isDropDownHover = false;

    var that = this;

    for (var i = 0; i < $hovers.length; i++) {
      var $elem = $hovers[i];
      this.dropDownClassNames.forEach(function (className) {
        if ($elem.classList.contains(className) == true) {
          return (isDropDownHover = true);
        }
      });
      if (isDropDownHover) break;
    }

    return isDropDownHover;
  },

  /**
   * グロナビを開く処理.
   * @param {*} tweenOption - アニメーションの設定.
   */
  open: function (tweenOption) {
    this.isOpen = true;
    this.$head.classList.add(this.className.open);
    this.headHeight = this.$head.offsetHeight;
    // tweenOption.x = 0;
    tweenOption.height = window.innerHeight - this.headHeight;
    // this.$nav.height(window.innerHeight - this.headHeight);
    this.$header.classList.add(this.className.open);

    // TweenMax.to(this.$nav, this.duration, tweenOption);
    this.$nav.style.height = tweenOption.height + "px";

    this.toDisableScroll();
    this.onOutScroll(this.$nav, "HeaderEvent");

    // イベント発火
    var detail = {
      foo: 1
    };
    var event;

    try {
      event = new CustomEvent("onOpenDropDown", {
        detail: detail
      });
    } catch (e) {
      event = document.createEvent("CustomEvent");
      event.initCustomEvent("onOpenDropDown", false, false, detail);
    }
  },

  /**
   * グロナビを閉じる処理.
   * @param {*} tweenOption - アニメーションの設定.
   */
  close: function (tweenOption) {
    this.isOpen = false;
    this.$head.classList.remove(this.className.open);
    this.$header.classList.remove(this.className.open);
    // tweenOption.x = this.$nav.width();
    // tweenOption.height = 0;

    // var that = this;
    // tweenOption.onComplete = function () {
    //   that.$nav.style.height = "0px";
    // };

    // TweenMax.to(this.$nav, this.duration, tweenOption);
    this.$nav.style.height = "0px";

    this.toEnableScroll();
    this.offOutScroll(this.$nav, "HeaderEvent");

    document.dispatchEvent(new Event("onCloseDropDown"));
  },

  /**
   * ドロップダウンを開く関数.
   * @param {JQuery} $navItem
   * @param {JQuery} $dropDown
   * @param {Object} tweenOption - アニメーションの設定.
   */
  openDropDown: function ($navItem, $dropDown, tweenOption, e) {
    // console.log($navItem, $dropDown, tweenOption, e)
    /**
     * focus イベントの場合.
     */
    if (e && e.type === "focus") {
      var focusNavItem = this.openDropDownByFocus($navItem, $dropDown);
      if (focusNavItem) $navItem = focusNavItem;
    }

    var $dropDownContent = $dropDown.querySelector(
      ".tmpl-headerNavDropDown_inner"
    );
    var $topLink = $dropDownContent.querySelector(
      ".tmpl-headerNavDropDown_toCategoryTop > a"
    );
    var $dropLink = $dropDownContent.querySelectorAll(
      ".tmpl-headerNavDropDown_item > a"
    );
    var $dropBtn = $dropDownContent.querySelector(
      ".tmpl-headerNavDropDown_imgContainer a"
    );
    var dropDownHeight = $dropDownContent.offsetHeight;
    var category = $dropDown.getAttribute("data-category");

    var $headerContentsCategoryTop = $dropDownContent.querySelector(
      ".tmpl-headerContents_ttl > a"
    );
    var $headerContentsItem = $dropDownContent.querySelectorAll(
      ".tmpl-headerContents_item > a"
    );

    this.isDrop = true;

    if (this.isSmallLayout) {
      for (var i = 0; i < this.$navItem.length; i++) {
        if (!this.$dropDown[i]) {
          break;
        }
        this.closeDropDown(this.$navItem[i], this.$dropDown[i], {
          duration: 0,
        }); // いったんすべてのドロップダウンを閉じる.
      }
    }

    // ナビゲーション内のリンクをvisibleにする
    $topLink.style.visibility = "visible";
    for (var v = 0; v < $dropLink.length; v++) {
      $dropLink[v].style.visibility = "visible";
    }
    //「関連コンテンツ」がある場合だけ「関連コンテンツ」もvisible
    if ($headerContentsCategoryTop) {
      $headerContentsCategoryTop.style.visibility = "visible";
      //   for (var v = 0; v < $headerContentsItem.length; v++) {
      //     $headerContentsItem[v].style.visibility = "visible";
      //   }
    }
    // スライドコントロールボタン
    if ($dropBtn != null) {
      $dropBtn.style.visibility = "visible";
    }

    for (var i = 0; i < this.$navItem.length; i++) {
      this.$navItem[i].classList.remove(this.className.open);
    }

    $navItem.classList.add(this.className.open);

    tweenOption.height = dropDownHeight;

    // ウィンドウサイズで処理を出しわけ
    var that = this;
    if (this.isSmallLayout) {
      var itemHeight = $navItem.offsetHeight;
      // var scrollPos = itemHeight * $navItem.index();
      var scrollPos =
        itemHeight * Array.prototype.indexOf.call($navItem, this.target);
      TweenMax.to($dropDown, that.duration, tweenOption);
      this.$nav.animate({
        scrollTop: scrollPos
      }, this.duration * 1000);
    } else {
      TweenMax.to(this.$dropDownBg, this.duration, tweenOption);
      this.$dropDownBg.classList.add(this.className.open);
    }

    this.analyticsOpenDropDown($dropDown);

    // TOP ページのスライダーを止めるためにイベントを発火
    var detail = {
      foo: 1
    };
    var event;

    try {
      event = new CustomEvent("onOpenDropDown", {
        detail: detail
      });
    } catch (e) {
      event = document.createEvent("CustomEvent");
      event.initCustomEvent("onOpenDropDown", false, false, detail);
    }
    document.dispatchEvent(event);
  },

  /**
   * ドロップダウンを閉じる関数.
   * @param {JQuery} $navItem
   * @param {JQuery} $dropDown
   * @param {Object} tweenOption - アニメーションの設定.
   */
  closeDropDown: function ($navItem, $dropDown, tweenOption) {
    // console.log($navItem, $dropDown, tweenOption);
    // クラスの削除
    for (var l = 0; l < this.$navItemLink.length; l++) {
      this.$navItemLink[l].classList.remove("enterLink");
      // this.$navItemLink[l].setAttribute("aria-expanded", false);
    }

    // for (var i = 0; i < this.$navItem.length; i++) {
    //   this.$navItem[i].classList.remove(this.className.open); // 全部消さないと移動が早いときに消えない.
    //   this.$navItem[i].classList.remove("play");
    // }
    // console.log($navItem)
    $navItem.classList.remove(this.className.open);
    $navItem.classList.remove("play");

    // 全てのドロップダウンリンクをhiddenにする
    for (var t = 0; t < this.$navTopLink.length; t++) {
      this.$navTopLink[t].style.visibility = "hidden";
    }
    for (var o = 0; o < this.$navLink.length; o++) {
      this.$navLink[o].style.visibility = "hidden";
    }
    for (var m = 0; m < this.$contentTtlLink.length; m++) {
      this.$contentTtlLink[m].style.visibility = "hidden";
      this.$contentTtlLink[m].closest(".tmpl-headerContents").classList.remove(this.className.open);
    }
    for (var n = 0; n < this.$contentItem.length; n++) {
      this.$contentItem[n].style.visibility = "hidden";
    }

    tweenOption.ease = this.isSmallLayout ? "circ.out" : "none";
    tweenOption.height = 0;

    var duration = tweenOption.duration === 0 ? 0 : this.duration;

    // ウィンドウサイズで処理を出しわけ.
    if (this.isSmallLayout) {
      TweenMax.to($dropDown, duration, tweenOption);
    } else {
      TweenMax.to(this.$dropDownBg, this.duration, tweenOption);
      this.$dropDownBg.classList.remove(this.className.open);
    }

    this.isDrop = false;

    // TOP ページのスライダーを止めるためにイベントを発火.
    var detail = {
      foo: 1
    };
    var event;

    try {
      event = new CustomEvent("onCloseDropDown", {
        detail: detail
      });
    } catch (e) {
      event = document.createEvent("CustomEvent");
      event.initCustomEvent("onCloseDropDown", false, false, detail);
    }
    document.dispatchEvent(event);

    // グロナビスライド全部止める
    // for (var i = 0; i < this.dropCategoryItem.length; i++) {
    //   var sliderItems = this.dropCategoryItem[i].querySelectorAll(
    //     ".tmpl-headerNavSlider_item"
    //   );
    //   var categoryItem = this.dropCategoryItem[i].getAttribute("data-category");
    //   /**
    //    * スライドのアイテムが1つだけの時は定義させない.
    //    * @update 20.10.29
    //    */
    //   if (sliderItems.length <= 1) continue;
    //   this.Slider[categoryItem].autoplay.stop();
    // }
  },

  // グロナビバツボタン押したとき
  closeDropBtn: function ($navItem, $dropDown, tweenOption) {
    // クラスの削除
    for (var l = 0; l < this.$navItemLink.length; l++) {
      this.$navItemLink[l].classList.remove("enterLink");
      // this.$navItemLink[l].setAttribute("aria-expanded", false);
    }

    $navItem.classList.remove(this.className.open);
    $navItem.classList.remove("play");

    // 全てのドロップダウンリンクをhiddenにする
    for (var t = 0; t < this.$navTopLink.length; t++) {
      this.$navTopLink[t].style.visibility = "hidden";
    }
    for (var o = 0; o < this.$navLink.length; o++) {
      this.$navLink[o].style.visibility = "hidden";
    }
    for (var m = 0; m < this.$contentTtlLink.length; m++) {
      this.$contentTtlLink[m].style.visibility = "hidden";
      this.$contentTtlLink[m].closest(".tmpl-headerContents").classList.remove(this.className.open);
    }
    for (var n = 0; n < this.$contentItem.length; n++) {
      this.$contentItem[n].style.visibility = "hidden";
    }


    tweenOption.ease = this.isSmallLayout ? "circ.out" : "none";
    tweenOption.height = 0;

    var duration = tweenOption.duration === 0 ? 0 : this.duration;

    // ウィンドウサイズで処理を出しわけ.
    if (this.isSmallLayout) {
      TweenMax.to($dropDown, duration, tweenOption);
    } else {
      TweenMax.to(this.$dropDownBg, this.duration, tweenOption);
      this.$dropDownBg.classList.remove(this.className.open);
    }

    this.isDrop = false;

    // TOP ページのスライダーを止めるためにイベントを発火.
    var detail = {
      foo: 1
    };
    var event;

    try {
      event = new CustomEvent("onCloseDropDown", {
        detail: detail
      });
    } catch (e) {
      event = document.createEvent("CustomEvent");
      event.initCustomEvent("onCloseDropDown", false, false, detail);
    }
    document.dispatchEvent(event);

    // 項目にフォーカスする
    $navItem.querySelector(".tmpl-headerNavItem_label").focus();
  },

  /**
   * ドロップダウンの要素に focus したときに発生する処理.
   * @returns {DOM} prevNavItem - shift + Tab で戻った時のグロナビアイテム.
   */
  openDropDownByFocus: function ($navItem, $dropDown) { //check
    if (this.isEnter) return;
    var topLink = $dropDown.querySelector(
      ".tmpl-headerNavDropDown_toCategoryTop > a"
    );
    if (this.isShiftKeyDown) {
      var index = [].slice.call(this.$navItem).indexOf($navItem);
      if (index > 0) {
        var selector = {
          videoBtn: ".tmpl-headerNav_pauseController_btn",
          linkItem: ".tmpl-headerNavDropDown_item a",
        };
        var prevNavItem = this.$navItem[index - 1];
        var prevVideoBtn = prevNavItem.querySelector(selector.videoBtn);
        var prevLinkItem = prevNavItem.querySelectorAll(selector.linkItem);
        var focusTarget = prevVideoBtn || prevLinkItem[prevLinkItem.length - 1];

        focusTarget.focus();
        return prevNavItem;
      }
    } else {
      topLink.focus();
    }
  },

  checkHasVideo: function ($elm) {
    var $video = $elm.querySelectorAll("video");
    var hasVideo = $video.length ? true : false;
    return hasVideo;
  },

  showSearchArea: function (e) {
    e.preventDefault();
    this.isShowSearchArea = true;
    this.$search.style.display = "block";
    this.$search.classList.add(this.className.open);
    this.$searchInput.focus();

    // クラスの付けはずし
    this.$searchBtn.classList.remove("search_open");
    this.$searchBtn.classList.add("search_close");
    this.$searchBtn.setAttribute("aria-expanded", true);
    // 閉じるボタンに変換する
    this.$searchName.innerText = "close";
    // アイコンを変更する
    this.searchImg.style.display = "none";
    this.searchcloseBtn.style.display = "block";
  },

  hideSearchArea: function () {
    this.isShowSearchArea = false;
    this.$search.style.display = "none";
    this.$search.classList.remove(this.className.open);
    // クラスの付けはずし
    this.$searchBtn.classList.remove("search_close");
    this.$searchBtn.classList.add("search_open");
    this.$searchBtn.setAttribute("aria-expanded", false);
    // 開くボタンに変更する
    this.$searchName.innerText = "Search";
    // アイコンを変更する
    this.searchcloseBtn.style.display = "none";
    this.searchImg.style.display = "block";
    this.$searchInput.blur();
    this.$searchBtn.focus();
  },

  /**
   * SP サイズ時に fixed 要素のスクロール領域から外れた場合を監視.
   * touch イベントを無効化させる.
   * @param {JQuery} $elem - スクロール要素.
   * @param {String} nameSpace - イベントの名前空間.
   */
  onOutScroll: function ($elem, nameSpace) {
    let touchStartY = 0,
      touchMoveY = 0,
      diff = 0;

    var elem = $elem[0];

    $elem.addEventListener("touchstart." + nameSpace, function (e) {
      touchStartY = e.touches[0].pageY;
    });
    $elem.addEventListener("touchmove." + nameSpace, function (e) {
      touchMoveY = e.changedTouches[0].pageY;
      diff = touchStartY - touchMoveY;

      var scrollPosFlg = {
        top: elem.scrollTop == 0 && diff < 0,
        bottom: elem.scrollTop + elem.clientHeight == elem.scrollHeight && diff > 0,
      };

      if (scrollPosFlg.top || scrollPosFlg.bottom) {
        if (e.cancelable) e.preventDefault();
      }
    });
  },

  offOutScroll: function ($elem, nameSpace) {
    // $elem.off(nameSpace);
    $elem.removeEventListener(nameSpace, $elem, false);
  },

  isTouchDevice: function () {
    window.ontouchstart = false;
    return window.ontouchstart === null ? true : false;
  },

  /**
   * 無効化したスクロールを有効化する.
   */
  toEnableScroll: function () {
    this.$body.style.position = "";
    this.$body.style.top = "";
    window.scrollTo(0, this.savedScrollTop);
  },

  /**
   * スクロールを無効化する.
   */
  toDisableScroll: function () {
    this.savedScrollTop = this.scrollTop ? this.scrollTop : window.scrollTo();

    var that = this;
    setTimeout(function () {
      that.$body.style.position = "fixed";
      that.$body.style.top = "-" + that.savedScrollTop;
    }, 0);
  },

  /**
   * JS で付与したスタイルやクラス名をリセット.
   */
  reset: function () {
    this.$head.classList.remove(this.className.open);
    for (var i = 0; i < this.$navItem.length; i++) {
      this.$navItem[i].classList.remove(this.className.open);
    }
    this.$nav.style.height = "";
    for (var i = 0; i < this.$dropDown.length; i++) {
      this.$dropDown[i].style.height = "";
    }
    this.$dropDownBg.style.width = "";
    this.$dropDownBg.style.height = "";
  },
};

//ready
document.addEventListener("DOMContentLoaded", function () {
  var header = new Header();
  header.init();
});
