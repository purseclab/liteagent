'use strict'

/* * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * 

* 兼容操作 *

* * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * */
$('body').addClass(XHOME.browser.browserVersion().browserType)
if (XHOME.browser.browserVersion().browserType == 'isIE') {
    $('body').addClass(XHOME.browser.browserVersion().ieType)
}
if (
    XHOME.browser.browserVersion().browserType == 'isIE' &&
    (XHOME.browser.browserVersion().ieType == 'ie9' ||
        XHOME.browser.browserVersion().ieType == 'ie8')
) {
    XHOME.browser.removeCss(
        'http://www.news.cn/global/lib/swiper/swiper3.4.0/swiper.css'
    )
    XHOME.browser.removeScript(
        'http://www.news.cn/global/lib/swiper/swiper3.4.0/swiper.jquery.min.js'
    )
}
if (
    XHOME.browser.browserVersion().browserType == 'isIE' &&
    (XHOME.browser.browserVersion().ieType == 'ie10' ||
        XHOME.browser.browserVersion().ieType == 'ie9' ||
        XHOME.browser.browserVersion().ieType == 'ie8')
) {
    $('.breath').removeClass('breath')
}
/* * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * 

* 通用功能设置  (轮播图 音频播放) *

* * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * /
/* swiper 设置 */
function setSwiper(opts, callback, slideChange) {
    var defaultOpts = {
        swiperID: opts.swiperID || '.swiper-container',
        id: opts.id,
        loop: opts.loop || false,
        autoplay: opts.autoplay || 0,
        effect: opts.effect || 'slide',
        slidesPerView: opts.slidesPerView || 1,
        slidesPerGroup: opts.slidesPerGroup || 1,
        spaceBetween: opts.spaceBetween || 0,
        onSlideChangeEnd: slideChange,
        centeredSlides: opts.centeredSlides || false,
        preventClicks: false,
        onInit: function onInit(swiper) {
            //Swiper初始化了
            // // // console.log(opts.id, '初始化了');
        },
    }
    if (
        XHOME.browser.browserVersion().browserType == 'isIE' &&
        XHOME.browser.browserVersion().ieType == 'ie10'
    ) {
        defaultOpts.effect = 'slide'
    }
    if (
        XHOME.browser.browserVersion().browserType == 'isIE' &&
        (XHOME.browser.browserVersion().ieType == 'ie9' ||
            XHOME.browser.browserVersion().ieType == 'ie8')
    ) {
        defaultOpts.mode = opts.direction || 'horizontal'
        if (opts.lazy) {
            XHOME.lazy.loading(defaultOpts.id)
        }
    } else {
        defaultOpts.direction = opts.direction || 'horizontal'
        if (opts.lazy) {
            defaultOpts.lazyLoading = true
            defaultOpts.lazyLoadingInPrevNext = true
            defaultOpts.lazyLoadingInPrevNextAmount = 2
        }
        if (opts.hasArrow) {
            defaultOpts.prevButton = opts.id + ' .swiper-button-prev'
            defaultOpts.nextButton = opts.id + ' .swiper-button-next'
        }
    }
    if (opts.hasPagination) {
        defaultOpts.pagination = opts.id + ' .swiper-pagination'
        defaultOpts.paginationClickable = true
    }
    var mySwiper = new Swiper(
        defaultOpts.id + ' ' + defaultOpts.swiperID,
        defaultOpts
    )
    if (
        XHOME.browser.browserVersion().browserType == 'isIE' &&
        (XHOME.browser.browserVersion().ieType == 'ie9' ||
            XHOME.browser.browserVersion().ieType == 'ie8')
    ) {
        if (opts.hasArrow) {
            $(opts.id + ' .swiper-button-prev').on('click', function (e) {
                e.preventDefault()
                mySwiper.swipePrev()
            })
            $(opts.id + ' .swiper-button-next').on('click', function (e) {
                e.preventDefault()
                mySwiper.swipeNext()
            })
        }
    }
    callback && callback(mySwiper)
}
/* 关闭全媒体播放器 */
function closeAllMedia(id) {
    // 关闭视频播放
    $(id).on('click', '.media-close', function () {
        XHOME.media.close()
        IE11TipsHide('#scrollTips')
    })
}
/* IE11 直播提示 */
function IE11TipsShow(id) {
    var u = window.navigator.userAgent.toLocaleLowerCase(),
        ie11 = /(trident)\/([\d.]+)/,
        b = u.match(ie11)
    // console.log(u);
    if (b) {
        $(id).removeClass('hide')
    }
}
function IE11TipsHide(id) {
    $(id).addClass('hide')
}

/* * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * 

* 大头条相关 *

* * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * /
/* 大头条字号颜色设置 */
function setFontSize() {
    var fs = $.trim($('#headline').attr('data-fontsize'))
    var fc = $.trim($('#headline').attr('data-fontcolor'))
    if (fs != '') {
        $('#headline')
            .find('h1')
            .css({
                'font-size': fs + 'px',
            })
    }
    if (fc != '') {
        $('#headline').find('h1').find('a').css({
            color: fc,
        })
        $('#headline').find('p').find('a').css({
            color: fc,
        })
    }
}
/* * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * 

* 头屏区相关功能（轮播图 云直播 产品区 小头条） *

* * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * /
/* 全媒体播放器顶部焦点图 */
function focusMediaScroll() {
    var slideArticleNum = parseInt(
        $.trim($('#focusMediaScroll').find('.scroll-articleNum').html())
    )
    var slideOriginArticleNum = parseInt(
        $('#focusMediaScroll').find('.scroll-articles').length
    )
    var videoList = []
    var iframeList = []
    var liveList = []
    var initIndex = 0
    console.log(slideArticleNum, slideOriginArticleNum)
    if (slideArticleNum < slideOriginArticleNum && slideArticleNum !== 0) {
        $('#focusMediaScroll')
            .find('.scroll-articles')
            .each(function (index) {
                if (index >= slideArticleNum) {
                    $(this).remove()
                }
            })
    }

    // 设置播放按钮和播放列表
    $('#focusMediaScroll')
        .find('.swiper-slide')
        .each(function (index) {
            var title = $(this).find('.tit').find('a').text()
            var url = $(this).attr('data-url')
            var poster = $(this).find('.img').find('img').attr('src')
            if ($.trim(url) != '') {
                if (
                    XHOME.browser.browserVersion().ieType != 'ie9' &&
                    XHOME.browser.browserVersion().ieType != 'ie10'
                ) {
                    $(this).find('.img').find('a').removeAttr('href')
                }
                $(this).find('.tit').find('.btn').removeClass('hide')
                if (url.indexOf('.mp4') > -1) {
                    videoList.push({
                        swiperIdx: index,
                        title: title,
                        url: url,
                        poster: poster,
                    })
                }
                if (url.indexOf('.m3u8') > -1 || url.indexOf('.flv') > -1) {
                    liveList.push({
                        swiperIdx: index,
                        title: title,
                        url: url,
                        poster: poster,
                    })
                }
                if (url.indexOf('.html') > -1 || url.indexOf('.htm') > -1) {
                    iframeList.push({
                        swiperIdx: index,
                        title: title,
                        url: url,
                        poster: poster,
                    })
                }
            }
        })
    // 启动swiper
    var swiperOpts = {
        id: '#focusMediaScroll',
        effect: 'fade',
        autoplay: 4000,
        hasPagination: true,
        hasArrow: true,
        loop: true,
        lazy: true,
    }
    setSwiper(swiperOpts, function (mySwiper) {
        $('#focusMediaScroll').hover(
            function () {
                mySwiper.stopAutoplay()
            },
            function () {
                mySwiper.startAutoplay()
            }
        )
        // 图片和播放按钮点击 播放视频
        $('#focusMediaScroll').on('click', '.img,.btn', function () {
            if (
                XHOME.browser.browserVersion().browserType == 'isIE' &&
                (XHOME.browser.browserVersion().ieType == 'ie9' ||
                    XHOME.browser.browserVersion().ieType == 'ie10')
            ) {
                return
            }
            var selector = '#focusMediaScroll'
            var playList = videoList
            var type = 'mp4'
            var isOnLive = false
            if (
                $(this)
                    .parents('.swiper-slide')
                    .attr('data-url')
                    .indexOf('.html') > -1 ||
                $(this)
                    .parents('.swiper-slide')
                    .attr('data-url')
                    .indexOf('.htm') > -1
            ) {
                playList = iframeList
                type = 'iframe'
            }
            if (
                $(this)
                    .parents('.swiper-slide')
                    .attr('data-url')
                    .indexOf('.m3u8') > -1 ||
                $(this)
                    .parents('.swiper-slide')
                    .attr('data-url')
                    .indexOf('.flv') > -1
            ) {
                playList = liveList
                type = 'mp4'
                isOnLive = true
            }
            if (isOnLive) {
                IE11TipsShow('#scrollTips')
                $('#scrollTips')
                    .find('.scroll-tips-close')
                    .on('click', function () {
                        IE11TipsHide('#scrollTips')
                    })
            }
            playList.filter(function (item, index) {
                if (parseInt(item.swiperIdx) === parseInt(mySwiper.realIndex)) {
                    initIndex = index
                    XHOME.media.begin({
                        selector: selector,
                        initIndex: initIndex,
                        type: type,
                        list: playList,
                        isOnLive: isOnLive,
                        callback: function callback(res) {
                            XHOME.scroll.monitorLocation({
                                selector: res.selector,
                                height: res.height,
                                callback: function callback(res) {
                                    // // // console.log(res)
                                    var isFixed = true
                                    if (
                                        res.location === 'windowTop' &&
                                        res.status === 'show'
                                    ) {
                                        // 页面down 从顶部出现
                                        isFixed = false
                                    }
                                    if (
                                        res.location === 'windowTop' &&
                                        res.status === 'hide'
                                    ) {
                                        // 页面up 从顶部消失
                                        isFixed = true
                                    }
                                    // // // console.log(isFixed)
                                    if (isFixed) {
                                        XHOME.media.setBoxSize({
                                            selector: res.selector,
                                        })
                                    } else {
                                        XHOME.media.clearBoxSize()
                                    }
                                },
                            })
                        },
                    })
                }
            })
        })
    })
}
/* 全媒体播放器底部 新华云直播 */
function livePlay() {
    $('#living').on('click', '.img', function () {
        var url = $.trim($(this).parents('.live-ing').attr('data-url'))
        var post = $(this).find('img').attr('src')
        var tit = $(this).siblings('.tit').find('a').text()
        var isOnLive = true
        if (url !== '') {
            if (
                XHOME.browser.browserVersion().ieType != 'ie9' &&
                XHOME.browser.browserVersion().ieType != 'ie10'
            ) {
                $(this).find('a').removeAttr('href')
            } else {
                return
            }
        } else {
            return
        }
        if (url.indexOf('.mp4') >= 0) {
            isOnLive = false
        }
        if (isOnLive) {
            IE11TipsShow('#scrollTips')
            $('#scrollTips')
                .find('.scroll-tips-close')
                .on('click', function () {
                    IE11TipsHide('#scrollTips')
                })
        }
        XHOME.media.begin({
            selector: '#focusMediaScroll',
            type: 'mp4',
            isOnLive: isOnLive,
            list: [
                {
                    url: url,
                    title: tit,
                    post: post,
                },
            ],
            callback: function callback(param) {
                // $('#focusMediaScroll1').addClass('isLive')
                XHOME.scroll.monitorLocation({
                    selector: '#focusMediaScroll',
                    height: $('#focusMediaScroll').height(),
                    callback: function callback(res) {
                        // // // console.log(res)
                        var isFixed = true
                        if (
                            res.location === 'windowTop' &&
                            res.status === 'show'
                        ) {
                            // 页面down 从顶部出现
                            isFixed = false
                        }
                        if (
                            res.location === 'windowTop' &&
                            res.status === 'hide'
                        ) {
                            // 页面up 从顶部消失
                            isFixed = true
                        }
                        // // // console.log(isFixed)
                        if (isFixed) {
                            XHOME.media.setBoxSize({
                                selector: '#focusMediaScroll',
                            })
                        } else {
                            XHOME.media.clearBoxSize()
                        }
                    },
                })
            },
        })
    })
}
/* 全媒体播放器底部产品区 */
function focusProducts() {
    var videoList = []
    var iframeList = []
    var liveList = []
    var initIndex = 0

    // 设置播放按钮和播放列表
    $('#focusProducts')
        .find('li')
        .each(function (index) {
            var title = $(this).find('.tit').find('a').text()
            var url = $(this).attr('data-url')
            var poster = $(this).find('.img').find('img').attr('src')
            if ($.trim(url) != '') {
                if (
                    XHOME.browser.browserVersion().ieType != 'ie9' &&
                    XHOME.browser.browserVersion().ieType != 'ie10'
                ) {
                    $(this).find('.img').find('a').removeAttr('href')
                }
                $(this).find('.btn').removeClass('hide')
                if (url.indexOf('.mp4') > -1) {
                    videoList.push({
                        swiperIdx: index,
                        title: title,
                        url: url,
                        poster: poster,
                    })
                }
                if (url.indexOf('.m3u8') > -1 || url.indexOf('.flv') > -1) {
                    liveList.push({
                        swiperIdx: index,
                        title: title,
                        url: url,
                        poster: poster,
                    })
                }
                if (url.indexOf('.html') > -1 || url.indexOf('.htm') > -1) {
                    iframeList.push({
                        swiperIdx: index,
                        title: title,
                        url: url,
                        poster: poster,
                    })
                }
            }
        })
    $('#focusProducts').on('click', '.img,.btn', function (param) {
        if (
            XHOME.browser.browserVersion().browserType == 'isIE' &&
            (XHOME.browser.browserVersion().ieType == 'ie9' ||
                XHOME.browser.browserVersion().ieType == 'ie10')
        ) {
            return
        }
        var selector = '#focusMediaScroll'
        var playList = videoList
        var type = 'mp4'
        var isOnLive = false
        if (
            $(this).parents('li').attr('data-url').indexOf('.html') > -1 ||
            $(this).parents('li').attr('data-url').indexOf('.htm') > -1
        ) {
            playList = iframeList
            type = 'iframe'
        }
        if (
            $(this).parents('li').attr('data-url').indexOf('.m3u8') > -1 ||
            $(this).parents('li').attr('data-url').indexOf('.flv') > -1
        ) {
            playList = liveList
            type = 'mp4'
            isOnLive = true
        }
        var clickedIdx = parseInt($(this).parents('li').attr('data-idx'))
        // // console.log(clickedIdx);
        // // console.log(playList);
        playList.filter(function (item, index) {
            // // console.log(item.swiperIdx, clickedIdx);
            if (parseInt(item.swiperIdx) === parseInt(clickedIdx)) {
                // // console.log(index);
                initIndex = index
                XHOME.media.begin({
                    selector: selector,
                    initIndex: initIndex,
                    type: type,
                    list: playList,
                    isOnLive: isOnLive,
                    callback: function callback(res) {
                        XHOME.scroll.monitorLocation({
                            selector: res.selector,
                            height: res.height,
                            callback: function callback(res) {
                                // // // console.log(res)
                                var isFixed = true
                                if (
                                    res.location === 'windowTop' &&
                                    res.status === 'show'
                                ) {
                                    // 页面down 从顶部出现
                                    isFixed = false
                                }
                                if (
                                    res.location === 'windowTop' &&
                                    res.status === 'hide'
                                ) {
                                    // 页面up 从顶部消失
                                    isFixed = true
                                }
                                // // // console.log(isFixed)
                                if (isFixed) {
                                    XHOME.media.setBoxSize({
                                        selector: res.selector,
                                    })
                                } else {
                                    XHOME.media.clearBoxSize()
                                }
                            },
                        })
                    },
                })
            }
        })
    })
}
/* 小头条 */
function focusListNewsHover() {
    $('#focusListNews').on('mouseenter', 'li', function () {
        $(this).addClass('active').siblings().removeClass('active')
    })
}

/* * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * 

* 图集 新华访谈 特别推荐 最新播报和新华之窗滚动 *

* * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * */
/* 图集 */
function gallery() {
    // 启动swiper
    var swiperOpts = {
        id: '#galleryScroll',
        autoplay: 3000,
        slidesPerView: 4,
        spaceBetween: 16,
        hasArrow: true,
        loop: true,
        lazy: true,
    }
    setSwiper(swiperOpts, function (mySwiper) {
        $('#galleryScroll').hover(
            function () {
                mySwiper.stopAutoplay()
            },
            function () {
                mySwiper.startAutoplay()
            }
        )
    })
}

/* 访谈 */
function talk() {
    // 启动swiper
    var swiperOpts = {
        id: '#talkScroll',
        autoplay: 5000,
        hasPagination: true,
        loop: true,
        lazy: true,
    }
    setSwiper(swiperOpts, function (mySwiper) {
        $('#talkScroll').hover(
            function () {
                mySwiper.stopAutoplay()
            },
            function () {
                mySwiper.startAutoplay()
            }
        )
    })
}

/* 特别推荐 */
function recommend() {
    // 启动swiper
    var swiperOpts = {
        id: '#recommendScroll',
        autoplay: 3000,
        slidesPerView: 6,
        spaceBetween: 8.5,
        hasArrow: true,
        loop: true,
        lazy: true,
    }
    setSwiper(swiperOpts, function (mySwiper) {
        $('#recommendScroll').hover(
            function () {
                mySwiper.stopAutoplay()
            },
            function () {
                mySwiper.startAutoplay()
            }
        )
    })
}

/* 滚动函数 */
function marquee(id, width, duration) {
    var tl = gsap.timeline({
        repeat: -1,
    })
    tl.to(id, {
        x: -width / 2,
        duration: duration,
        ease: 'none',
    })
    $(id).on('mouseenter', function () {
        tl.pause()
    })
    $(id).on('mouseleave', function () {
        tl.play()
    })
}
/* 最新播报 */
function latest() {
    var latestWidth = 0
    var latestLength = $('#latest').find('li').length
    var allDom = $('#latest').find('ul').html()
    $('#latest')
        .find('ul')
        .html(allDom + allDom)
    $('#latest')
        .find('li')
        .each(function (index, item) {
            latestWidth += $(item).width() - 0
            if (latestLength - 1 === index) {
                marquee('#latest ul', (latestWidth * 2) / 3, latestLength * 4)
            }
        })
}
function languages() {
    var languagesScroll = new Swiper('#languagesScroll .swiper-container', {
        loop: true,
        autoplay: 3000,
        prevButton: '#languagesScroll .swiper-button-prev',
        nextButton: '#languagesScroll .swiper-button-next',
        pagination: '#languagesScroll .swiper-pagination',
    })
    var xiTimeENSwiper = new Swiper('#xiTime .swiper-container', {
        loop: true,
        autoplay: 3000,
        pagination: '#xiTime .swiper-pagination',
    })
}

/* 媒体矩阵 */
function matrix(id) {
    $(id).on('mouseenter', 'span', function () {
        var imgUrl = $(this).attr('data-img')
        if ($.trim(imgUrl) !== '') {
            var codeDom =
                '<div class="code"> <img src="' + imgUrl + '" alt=""></div>'
            $(this).append(codeDom)
        }
    })
    $(id).on('mouseout', 'span', function () {
        $(this).find('.code').remove()
    })
}
/* 党政机关门户网站 */
function government() {
    // $('#government').on('mouseenter', '.name', function () {
    //     $(this).parent().find('.layer').removeClass('hide')
    // })
    // $('#government').on('mouseleave', function () {
    //     $(this).find('.layer').addClass('hide')
    // })
    $('#government .links').on('mouseenter', 'span', function () {
        var isMore = $(this).attr('data-isMore')
        if (isMore) {
            var layerNumber = $(this).attr('data-layer')
            $('#government .layer').addClass('show')
            $('#government .layer-item').each(function () {
                if ($(this).attr('data-index') == layerNumber) {
                    $(this).addClass('show')
                }
            })
        } else {
            $('#government .layer').removeClass('show')
            $('#government .layer-item').removeClass('show')
        }
    })
    $('#government').on('mouseleave', function () {
        $('#government .layer').removeClass('show')
        $('#government .layer-item').removeClass('show')
    })
}
/* * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * 

* 地方新闻 *

* * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * */
/* jq 扩展新增 cookie 方法 */
jQuery.cookie = function (name, value, options) {
    if (typeof value != 'undefined') {
        // name and value given, set cookie
        options = options || {}
        if (value === null) {
            value = ''
            options.expires = -1
        }
        var expires = ''
        if (
            options.expires &&
            (typeof options.expires == 'number' || options.expires.toUTCString)
        ) {
            var date
            if (typeof options.expires == 'number') {
                date = new Date()
                date.setTime(
                    date.getTime() + options.expires * 24 * 60 * 60 * 1000
                )
            } else {
                date = options.expires
            }
            expires = '; expires=' + date.toUTCString() // use expires attribute, max-age is not supported by IE
        }

        var path = options.path ? '; path=' + options.path : ''
        var domain = options.domain ? '; domain=' + options.domain : ''
        var secure = options.secure ? '; secure' : ''
        document.cookie = [
            name,
            '=',
            encodeURIComponent(value),
            expires,
            path,
            domain,
            secure,
        ].join('')
    } else {
        // only name given, get cookie
        var cookieValue = null
        if (document.cookie && document.cookie != '') {
            var cookies = document.cookie.split(';')
            for (var i = 0; i < cookies.length; i++) {
                var cookie = jQuery.trim(cookies[i])
                // Does this cookie string begin with the name we want?
                if (cookie.substring(0, name.length + 1) == name + '=') {
                    cookieValue = decodeURIComponent(
                        cookie.substring(name.length + 1)
                    )
                    break
                }
            }
        }
        return cookieValue
    }
}
/* 地方信息数组 */
var localInfo = [
    {
        name: '北京',
        code: '1561100000',
        en: 'beijing',
        picDatasource: '6c9f88ce6c9146cea904245d87ac0c98',
        txtDatasource: 'ae78a81d89c0401faace1806db5ef6ce',
    },
    {
        name: '天津',
        code: '1561200000',
        en: 'tianjin',
        picDatasource: '36aebaf888cd47ab9fee63393d681bb5',
        txtDatasource: '9162c6f73424477f9d7320816dca9ce2',
    },
    {
        name: '河北',
        code: '1561300000',
        en: 'hebei',
        picDatasource: '0459f8b670d14f24862f7c64e9ec75dc',
        txtDatasource: '4fbccb2fda0f4e53b72880a2a6cd4ec9',
    },
    {
        name: '山西',
        code: '1561400000',
        en: 'shanxisx',
        picDatasource: 'e6cdba9a93af4e25a0a957b262ae6c44',
        txtDatasource: '3a914c02d2284e69b65c406241923020',
    },
    {
        name: '辽宁',
        code: '1562100000',
        en: 'liaoning',
        picDatasource: '42a9e7554e174f4daa9c0e6e6246b15c',
        txtDatasource: '7adab9373b14444d93b03da6017bf5aa',
    },
    {
        name: '吉林',
        code: '1562200000',
        en: 'jilin',
        picDatasource: '26faad62e9cf4792b3da02976384d8c0',
        txtDatasource: '9546f66531a44ee6aa5ff420fabbdf77',
    },
    {
        name: '上海',
        code: '1563100000',
        en: 'shanghai',
        picDatasource: 'e83a6c62eddf4ebc9f869019012a7dd4',
        txtDatasource: '8b0c7f1143394d7f91f4f21a625e479e',
    },
    {
        name: '江苏',
        code: '1563200000',
        en: 'jiangsu',
        picDatasource: '78f3b128ee154a309673508f61a09f01',
        txtDatasource: '6bb120ed7aba4d5aa4e9f760f6b48fd6',
    },
    {
        name: '浙江',
        code: '1563300000',
        en: 'zhejiang',
        picDatasource: '0b66ba43484f4a5eaa0e52de37be6691',
        txtDatasource: '6dd4d2a4d496444d9fb9d9cecd6c279b',
    },
    {
        name: '安徽',
        code: '1563400000',
        en: 'anhui',
        picDatasource: '47414d973d504528ac640607ff02974f',
        txtDatasource: '0574c88faf384b84a51e4a54341ac6bf',
    },
    {
        name: '福建',
        code: '1563500000',
        en: 'fujian',
        picDatasource: '5ed0b2aa421543dabeef2808aada556d',
        txtDatasource: 'b42d31f288da44a78e4b7747b5e032e2',
    },
    {
        name: '江西',
        code: '1563600000',
        en: 'jiangxi',
        picDatasource: 'b09d897f77bb4b8e8cf9ded48d60017a',
        txtDatasource: '05bca2946f6043459a8da37b3848843a',
    },
    {
        name: '山东',
        code: '1563700000',
        en: 'shandong',
        picDatasource: '43483a8588fe457b84dbf3dba8e439b3',
        txtDatasource: '4b947dc129b0460788b2542a7210a41c',
    },
    {
        name: '河南',
        code: '1564100000',
        en: 'henan',
        picDatasource: '78fd911ada554304811a6ea88d3d7cc0',
        txtDatasource: 'a7a931c13ebf4364ac97cf9528584647',
    },
    {
        name: '湖北',
        code: '1564200000',
        en: 'hubei',
        picDatasource: 'd3cb586cb39a4a5291fc3c8ad5e286dd',
        txtDatasource: 'a085b51f73074ea7846d692f7407696f',
    },
    {
        name: '湖南',
        code: '1564300000',
        en: 'hunan',
        picDatasource: '9b03b8e08b7a4e9899c1501c8e0c9681',
        txtDatasource: '96f80aa418ea41a3bc3b78131de643f2',
    },
    {
        name: '广东',
        code: '1564400000',
        en: 'guangdong',
        picDatasource: '03ee7242a18a4a0a95c7aa74903b23f6',
        txtDatasource: 'd3f43084cef24c398720e1e37c2ab561',
    },
    {
        name: '广西',
        code: '1564500000',
        en: 'guangxi',
        picDatasource: '569a757c3adf46e8b7a6b86b01353d11',
        txtDatasource: '9a8dc91f0100437fbc398da662fcc605',
    },
    {
        name: '海南',
        code: '1564600000',
        en: 'hainan',
        picDatasource: 'b097817083ac4371ba470c5dc8a6cebf',
        txtDatasource: '5ec744d41c714a2e81b53e92d3d6dc99',
    },
    {
        name: '重庆',
        code: '1565000000',
        en: 'chongqing',
        picDatasource: '4742ea7fe571401da400570c2e91d67c',
        txtDatasource: '588f85c8d6724d1aaa0858cc0e700165',
    },
    {
        name: '四川',
        code: '1565100000',
        en: 'sichuan',
        picDatasource: '79e3a6ab24744e2182547bd0b546d0d6',
        txtDatasource: '5404bfe9dd584b0ab08c79645600734c',
    },
    {
        name: '贵州',
        code: '1565200000',
        en: 'guizhou',
        picDatasource: '109631ff576a4d3c9fbc7d17c10777db',
        txtDatasource: '13b00fa552e34582acf6628f30ddd3ff',
    },
    {
        name: '云南',
        code: '1565300000',
        en: 'yunnan',
        picDatasource: 'c7ce194eea414056917ba314910498ad',
        txtDatasource: 'e37ea8c134d24295b875d24c6e885a6f',
    },
    {
        name: '西藏',
        code: '1565400000',
        en: 'xizang',
        picDatasource: '27217075c07549f2bab5e3298f458f14',
        txtDatasource: '1cdfb983ba3b4711ad6a5b1a4ea0d66f',
    },
    {
        name: '陕西',
        code: '1566100000',
        en: 'shanxisn',
        picDatasource: 'bf5d5d2aa2524e6ab6242854e4a1f586',
        txtDatasource: '463137ea035841f2bf9670ef422f2ee5',
    },
    {
        name: '甘肃',
        code: '1566200000',
        en: 'gansu',
        picDatasource: '4059af5efb68410e912f90e1d3800956',
        txtDatasource: '4655c6919d724427b2743693ee2c025a',
    },
    {
        name: '青海',
        code: '1566300000',
        en: 'qinghai',
        picDatasource: '73d561b32fe74997983d2c817581cce2',
        txtDatasource: '600f59e5d86b462d8a1554ae6d457ffa',
    },
    {
        name: '宁夏',
        code: '1566400000',
        en: 'ningxia',
        picDatasource: '2f22ca8f0ee74afdaed9d3f5fd949d71',
        txtDatasource: 'f1a86a77b6804b7a988c24a8a3f5f748',
    },
    {
        name: '新疆',
        code: '1566500000',
        en: 'xinjiang',
        picDatasource: '0d4068acbce54ec19ec28aefc8629dc5',
        txtDatasource: 'f836b66ee45c4d0cb3379c4e50ed08b1',
    },
    {
        name: '内蒙古',
        code: '1561500000',
        en: 'neimenggu',
        picDatasource: '02c0eccaafe140ef9ddedccf5e4fa5bb',
        txtDatasource: 'c6156c5dfad7477483f84484eba81aca',
    },
    {
        name: '黑龙江',
        code: '1562300000',
        en: 'heilongjiang',
        picDatasource: 'd3b6acfb5550428692c651922bfd75d1',
        txtDatasource: '7b74335a02a143b7bfd016e4d03b738e',
    },
]
/* 获取地方信息 */
function getLocalInfoData() {
    console.log($.cookie('localNewsIndex'), $.cookie('localNewsInfo'))
    if ($.cookie('localNewsInfo')) {
        // cookie有当前地方信息
        var info = localInfo[$.cookie('localNewsIndex')]
        $('#localNews').find('.current').html($.cookie('localNewsInfo'))
        getLocalNewsTopList(info.picDatasource, info.en, info.name)
        getLocalNewsBottomList(info.txtDatasource, info.en, info.name)
    } else {
        // cookie无当前地方信息
        $.getScript('htt' + 'p://t.home.news.cn/ip/getIpInfo.js', function () {
            var codestatus = _ipinfo_data['code']
            // 请求成功获取地方信息
            if (codestatus === 0) {
                var region = _ipinfo_data['data'].region_id
                for (var i = 0; i < localInfo.length; i++) {
                    if (region == localInfo[i].code) {
                        var regionName = localInfo[i].name
                        //     var nodeid = localInfo[i].nodeid
                        var en = localInfo[i].en
                        var picDatasource = localInfo[i].picDatasource
                        var txtDatasource = localInfo[i].txtDatasource
                        // console.log(regionName)
                        // 创建一个cookie并设置cookie的有效路径：
                        $.cookie('localNewsIndex', i, {
                            path: '/',
                            expires: 7,
                        })
                        $.cookie('localNewsInfo', regionName, {
                            path: '/',
                            expires: 7,
                        })
                        $('#localNews').find('.current').html(regionName)
                        getLocalNewsTopList(picDatasource, en, regionName)
                        getLocalNewsBottomList(txtDatasource, en, regionName)
                        break
                    }
                }
            } else {
                // 请求失败设置为默认地方
                setDefaultLocalData()
            }
        })
    }
}
/* 默认为北京 */
function setDefaultLocalData() {
    $.cookie('localNewsIndex', 0, {
        path: '/',
        expires: 7,
    })
    $.cookie('localNewsInfo', '北京', {
        path: '/',
        expires: 7,
    })
    $('#localNews').find('.current').html('北京')
    getLocalNewsTopList(picDatasource, en, '北京')
    getLocalNewsBottomList(txtDatasource, en, '北京')
}
/* 点击更换地方 */
function changeLocalInfo() {
    $('#localNews .sub').on('click', 'span', function () {
        var regionName = $.trim($(this).html())
        $('#localNews')
            .find('.list-mix')
            .html(
                '<ul><li><div class="img"></div><div class="tit" style="color:#999;">新闻努力加载中</div></li></ul>'
            )
        $('#localNews')
            .find('.list-txt')
            .html('<ul><li style="color:#999;">新闻努力加载中······</li></ul>')
        for (var i = 0; i < localInfo.length; i++) {
            if (regionName == localInfo[i].name) {
                // 创建一个cookie并设置cookie的有效路径：
                $.cookie('localNewsIndex', i, {
                    path: '/',
                    expires: 7,
                })
                $.cookie('localNewsInfo', regionName, {
                    path: '/',
                    expires: 7,
                })

                var info = localInfo[i]

                $('#localNews').find('.current').html(regionName)
                getLocalNewsTopList(info.picDatasource, info.en, regionName)
                getLocalNewsBottomList(info.txtDatasource, info.en, regionName)
                break
            }
        }
    })
}
/* 获取当前地方新闻列表 */
function getLocalNewsTopList(datasource, en, currentRegionName) {
    $.getJSON(
        '/localnews/' + en + '/ds_' + datasource + '.json',
        function (res, textStatus, jqXHR) {
            // console.log(res)
            if (res.datasource) {
                let list = res.datasource
                let liDom = ''
                for (let i = 0; i < list.length; i++) {
                    const element = list[i]

                    var imgClass = 'img breath'
                    if (
                        XHOME.browser.browserVersion().browserType == 'isIE' &&
                        (XHOME.browser.browserVersion().ieType == 'ie10' ||
                            XHOME.browser.browserVersion().ieType == 'ie9' ||
                            XHOME.browser.browserVersion().ieType == 'ie8')
                    ) {
                        imgClass = 'img'
                    }

                    if (
                        element.titleImages.length > 0 &&
                        element.titleImages[0].imageUrl.indexOf('../../') > -1
                    ) {
                        // console.log(11111, element.titleImages[0].imageUrl)
                        element.titleImages[0].imageUrl =
                            element.titleImages[0].imageUrl.replace(
                                '../../',
                                ''
                            )
                        // console.log(2222, element.titleImages[0].imageUrl)
                    }

                    var img =
                        element.titleImages.length > 0
                            ? '<div class="' +
                              imgClass +
                              '"><a href="' +
                              element.publishUrl +
                              '" target="_blank"><img src="' +
                              element.titleImages[0].imageUrl +
                              '"></a></div>'
                            : ''
                    if (element.showTitle.indexOf('<a ')<0) {
                        element.showTitle =
                            '<a href="' +
                            element.publishUrl +
                            '" target="_blank">' +
                            element.showTitle +
                            '</a>'
                    }
                    console.log(element.showTitle)
                    liDom +=
                        '<li>' +
                        img +
                        '<div class="tit">' +
                        element.showTitle +
                        '</div>' +
                        '</li>'
                }
                if (
                    $('#localNews').find('.current').html() ===
                    currentRegionName
                ) {
                    let ulDom = '<ul>' + liDom + '</ul>'
                    $('#localNews').find('.list-mix').html(ulDom)
                }
            } else {
                $('#localNews')
                    .find('.list-mix')
                    .html(
                        '<ul><li><div class="img"></div><div class="tit" style="color:#999;">暂无数据，请稍后刷新再试！</div></li></ul>'
                    )
            }
        }
    )
}

function getLocalNewsBottomList(datasource, en, currentRegionName) {
    $.getJSON(
        '/localnews/' + en + '/ds_' + datasource + '.json',
        function (res, textStatus, jqXHR) {
            console.log(res)
            if (res.datasource) {
                let list = res.datasource
                let liDom = ''
                for (let i = 0; i < list.length; i++) {
                    const element = list[i]
                    if (element.showTitle.indexOf('<a ') < 0) {
                        element.showTitle =
                            '<a href="' +
                            element.publishUrl +
                            '" target="_blank">' +
                            element.showTitle +
                            '</a>'
                    }
                    console.log(element.showTitle)
                    liDom += '<li>' + element.showTitle + '</li>'
                }
                if (
                    $('#localNews').find('.current').html() ===
                    currentRegionName
                ) {
                    let ulDom = '<ul>' + liDom + '</ul>'
                    $('#localNews').find('.list-txt').html(ulDom)
                }
            } else {
                $('#localNews')
                    .find('.list-txt')
                    .html(
                        '<ul><li style="color:#999;">暂无数据，请稍后刷新再试！</li></ul>'
                    )
            }
        }
    )
}

/* * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * 

* 延迟加载及滚动监听 *

* * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * */
function addTopPart() {
    XHOME.lazy.loading('#focus')
    /* 最新播报 */
    latest()
}
function addCenterPart() {
    XHOME.lazy.loading('#main')
    /* 图集 */
    gallery()
    /* 新华访谈 */
    talk()
    /* 特别推荐 */
    recommend()
    /* 地方新闻 */
    getLocalInfoData()
    changeLocalInfo()
}
function addBottomPart() {
    XHOME.lazy.loading('#bottom')
    /* 多语种 */
    // languages()
    $('#languagesIframe').attr('src', $('#languagesIframe').attr('data-src'))
    /* 新华之窗 */
    // marquee('#xhWindowGovern', 3466, 75)
    /* 媒体矩阵和承建网站二维码弹窗 */
    matrix('#matrix')
    matrix('#contract')
    government()
}
/* 首次加载参数 */
var productIsFirstLoad = true
var mainIsFirstLoad = true
var bottomIsFirstLoad = true
$(function () {
    /* 大头条 */
    setFontSize()
    /* 头屏区 */
    focusMediaScroll() //全媒体播放器焦点图
    closeAllMedia('#focusMediaScroll') //关闭全媒体播放器
    livePlay() // 云直播
    focusProducts() // 产品区
    focusListNewsHover() //小头条鼠标滑过
    /* 产品区图片延迟加载 */

    XHOME.scroll.monitorLocation({
        selector: '#focus',
        height: $('#focus').height(),
        reference: 'winBottom',
        distants: 50,
        callback: function callback(res) {
            if (res.location === 'windowBottom' && res.status === 'show') {
                if (productIsFirstLoad) {
                    addTopPart()
                    productIsFirstLoad = false
                }
            }
        },
    })

    /* 中间内容滚动监听 */

    XHOME.scroll.monitorLocation({
        selector: '#main',
        height: $('#main').height(),
        reference: 'winBottom',
        distants: 50,
        callback: function callback(res) {
            if (res.location === 'windowBottom' && res.status === 'show') {
                if (mainIsFirstLoad) {
                    addCenterPart()
                    mainIsFirstLoad = false
                }
            }
        },
    })

    /* 底部内容滚动监听 */

    XHOME.scroll.monitorLocation({
        selector: '#bottom',
        height: $('#bottom').height(),
        reference: 'winBottom',
        callback: function callback(res) {
            if (res.location === 'windowBottom' && res.status === 'show') {
                if (bottomIsFirstLoad) {
                    addBottomPart()
                    bottomIsFirstLoad = false
                }
            }
        },
    })
})
window.onload = function () {
    // console.log($('#focus').offset().top ,$(window).scrollTop() - 800)
    if (
        $('#focus').offset().top >= $(window).scrollTop() - 800 &&
        $('#focus').offset().top < $(window).scrollTop() + $(window).height() &&
        productIsFirstLoad
    ) {
        // console.log('页面在产品区');
        addTopPart()
        productIsFirstLoad = false
    }
    if (
        $('#main').offset().top >= $(window).scrollTop() - 1800 &&
        $('#main').offset().top < $(window).scrollTop() + $(window).height() &&
        mainIsFirstLoad
    ) {
        // console.log('页面在中间');
        addCenterPart()
        mainIsFirstLoad = false
    }
    if (
        $('#bottom').offset().top >= $(window).scrollTop() - 3000 &&
        $('#bottom').offset().top <
            $(window).scrollTop() + $(window).height() &&
        bottomIsFirstLoad
    ) {
        // console.log('页面在底部');
        addBottomPart()
        bottomIsFirstLoad = false
    }
}
