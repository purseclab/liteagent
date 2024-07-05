var CLOUD_JS_FILE_LOADED = 1;
var AJAXPAGES_URL = '/ajaxPages.php';
var AJAXACTIONS_URL = '/ajaxActions.php';
var ZONE_UPDATE_STATUS_AUTO_REFRESH = false;

/* ********************* */
/*     Core functions    */
/* ********************* */


function number_format(number, decimals, dec_point, thousands_sep) {
	// Formats a number with grouped thousands
	// version: 906.1806
	var n = number, prec = decimals;
 
	var toFixedFix = function (n,prec) {
		var k = Math.pow(10,prec);
		return (Math.round(n*k)/k).toString();
	};
 
	n = !isFinite(+n) ? 0 : +n;
	prec = !isFinite(+prec) ? 0 : Math.abs(prec);
	var sep = (typeof thousands_sep === 'undefined') ? ',' : thousands_sep;
	var dec = (typeof dec_point === 'undefined') ? '.' : dec_point;
 
	var s = (prec > 0) ? toFixedFix(n, prec) : toFixedFix(Math.round(n), prec); //fix for IE parseFloat(0.55).toFixed(0) = 0;
 
	var abs = toFixedFix(Math.abs(n), prec);
	var _, i;
 
	if (abs >= 1000) {
		_ = abs.split(/\D/);
		i = _[0].length % 3 || 3;
 
		_[0] = s.slice(0,i + (n < 0)) +
		_[0].slice(i).replace(/(\d{3})/g, sep+'$1');
		s = _.join(dec);
	} else {
		s = s.replace('.', dec);
	}

	var decPos = s.indexOf(dec);
	if (prec >= 1 && decPos !== -1 && (s.length-decPos-1) < prec) {
		s += new Array(prec-(s.length-decPos-1)).join(0)+'0';
	}
	else if (prec >= 1 && decPos === -1) {
		s += dec+new Array(prec).join(0)+'0';
	}
	return s;
}
function htmlspecialchars(str) {
	if (typeof(str) == "string") {
		str = str.replace(/&/g, "&amp;"); /* must do &amp; first */
		str = str.replace(/"/g, "&quot;");
		str = str.replace(/'/g, "&#039;");
		str = str.replace(/</g, "&lt;");
		str = str.replace(/>/g, "&gt;");
	}
	return str;
}

function addslashes(str) {

	if (typeof(str) == "string") {
		str = str.replace(/\\/g, '\\\\');
		str = str.replace(/\t/g, '\\t');
		str = str.replace(/\n/g, '\\n');
		str = str.replace(/\f/g, '\\f');
		str = str.replace(/\r/g, '\\r');
		str = str.replace(/"/g, '\\"');
		str = str.replace(/'/g, "\\'");
	}
	
	return str;
}

function showOverlay() {
	$('#cloudOverlay').show();
	$('#cloudOverlay').click(function() {
		hideCloudPage(0);
	});
}
function hideOverlay() {
	$('#cloudOverlay').hide();
}

var cloudPageCallback = undefined;
var cloudPageCallbackPageOpen = undefined;

function hideCloudPage(status) {
	$('#cloudPage').hide();
	hideOverlay();

	if (typeof(cloudPageCallback) != 'undefined') {
		if (typeof cloudPageCallback == 'object') {
			var i;
			for (i in cloudPageCallback) {
				cloudPageCallback[i](status);
			}
		} else {
			cloudPageCallback(status);
		}
	}
	cloudPageCallback = undefined;
}

function showPopup(action, ajaxData, callback, callbackPageOpen) {
	
	hideCloudPage();
	cloudPageCallback = callback;
	cloudPageCallbackPageOpen = callbackPageOpen;
	$('#cloudnspop .popup-content').html('');
	
	$('#popupOverlay').show();
	
	$('#cloudnspop .popup-content').css('min-height', '200px');
	$('#cloudnspop .popup-content').html('<div class="a-c lds-roller-centered" style="min-height: inherit;"><div class="lds-roller"><div></div><div></div><div></div><div></div><div></div><div></div><div></div><div></div></div></div>');
	$('#cloudnspop').addClass('show');

	fixPopupPosition('#cloudnspop');
	$(window).resize(function() {
		fixPopupPosition('#cloudnspop');
	});

	if (typeof ajaxData != 'undefined') {
		action = action + ajaxData;
	}

	$.get(AJAXPAGES_URL + '?action=' + action + '&nocache='+ (new Date).getTime(), function(data) {
		$('#cloudnspop .popup-content').css('min-height', '0');
		$('#cloudnspop .popup-content').html(data);
		fixPopupPosition('#cloudnspop');
		
		if (typeof cloudPageCallbackPageOpen !== 'undefined') {
			cloudPageCallbackPageOpen();
		}
	});
}


function hidePopup(status) {
	$('#cloudnspop').removeClass('show');
	$('#popupOverlay').hide();
	
	if (typeof(cloudPageCallback) != 'undefined') {
		if (typeof cloudPageCallback == 'object') {
			var i;
			for (i in cloudPageCallback) {
				cloudPageCallback[i](status);
			}
		} else {
			cloudPageCallback(status);
		}
	}
	cloudPageCallback = undefined;
}

function addCloudPageCallBack (callback) {
	if (typeof cloudPageCallback == 'undefined') {
		cloudPageCallback = callback;
	} else if (typeof cloudPageCallback == 'object') {
		cloudPageCallback.push(callback);
	} else {
		var newCallback = [cloudPageCallback, callback];
		cloudPageCallback = newCallback;
	}
}

function insideCloudPage(insideElement, action, ajaxData, callback) {

	if ($('#' + insideElement).css('display') == 'none') {
		$('#' + insideElement).css('display', 'block');
	}

	if (insideElement == 'subUsersTableBody' || insideElement == 'zoneStatus') {
		$('#' + insideElement).html('<tr><td colspan="8"><div class="a-c lds-roller-centered"><div class="lds-roller"><div></div><div></div><div></div><div></div><div></div><div></div><div></div><div></div></div></div></td></tr>');
	} else {
		$('#' + insideElement).html('<div class="a-c lds-roller-centered"><div class="lds-roller"><div></div><div></div><div></div><div></div><div></div><div></div><div></div><div></div></div></div>');
	}
	
	if ($('#' + insideElement).css('height') == '0px') {
		$('#' + insideElement).css('min-height', '200px');
	} else {
		$('#' + insideElement).css('min-height', $('#' + insideElement).css('height'));
	}

	$.post(AJAXPAGES_URL + '?action=' + action + '&nocache='+ (new Date).getTime(), ajaxData, function(data) {
		if (data == 'error') {
			window.location = '/';
			return true;
		}

		$('#' + insideElement).html(data);
		$('#' + insideElement).css('min-height', '0px');

		if (typeof(callback) != 'undefined') {
			callback();
		}
		fixPopupPosition('#cloudnspop');
	});
}
function insideCloudPageAdd(insideElement, action, ajaxData) {
	$.post(AJAXPAGES_URL + '?action=' + action + '&nocache='+ (new Date).getTime(), ajaxData, function(data) {
		if (data == 'error') {
			window.location = '/';
			return true;
		}

		$('#' + insideElement).html($('#' + insideElement).html() + data);
		fixPopupPosition('#cloudnspop');
	});
}

var CLOUD_MESSAGE_CALLBACK = undefined;
function hideCloudMessage(status) {
	$('#cloudMessageContent').html('');
	$('#cloudMessage').hide();
	$('#cloudSecondOverlay').hide();
        
	if (typeof CLOUD_MESSAGE_CALLBACK !== 'undefined') {
		CLOUD_MESSAGE_CALLBACK(status);
	}
}

var popupMessageCallbackOpen = undefined;
function showPopupMessage(message, callback, callbackOpen) {
	CLOUD_MESSAGE_CALLBACK = callback;
	popupMessageCallbackOpen = callbackOpen;

	$('#popupSecondOverlay').show();

	$('#popup-message').addClass('show');

	$('#popup-message .popup-content').html(message);
	fixPopupPosition('#popup-message');

	$(window).resize(function() {
		fixPopupPosition('#popup-message');
	});

	if (typeof popupMessageCallbackOpen !== 'undefined') {
		popupMessageCallbackOpen();
	}
}
function hidePopupMessage(status) {
	$('#popup-message .popup-content').html('');
	$('#popup-message').removeClass('show');
        $('#popupSecondOverlay').hide();
	
	if (typeof CLOUD_MESSAGE_CALLBACK !== 'undefined') {
		CLOUD_MESSAGE_CALLBACK(status);
	}
}

var POPUP_CONFIRMATION_CALLBACK_OK = undefined;
var POPUP_CONFIRMATION_CALLBACK_CANCEL = undefined;
function showConfirmation (message, callback_ok, callback_cancel) {
	POPUP_CONFIRMATION_CALLBACK_OK = callback_ok;
	POPUP_CONFIRMATION_CALLBACK_CANCEL = callback_cancel;
	$('#popupConfirmationOverlay').show();
	$('#popup-confirmation').addClass('show');
	$('#popup-confirmation .popup-content').addClass('ww-bw');

	var escapedMessage = $('<div>').text(message).html();
	escapedMessage = escapedMessage.replace(/&lt;br&gt;/g, '<br/>').replace(/&lt;strong&gt;/g, '<strong>').replace(/&lt;\/strong&gt;/g, '</strong>');
	$('#popup-confirmation .popup-content').html(escapedMessage);
	
	fixPopupPosition('#popup-confirmation');
	$(window).resize(function() {
		fixPopupPosition('#popup-confirmation');
	});
}

function hideConfirmation (status) {
	if (typeof status !== 'undefined' && status && typeof POPUP_CONFIRMATION_CALLBACK_OK !== 'undefined') {
		POPUP_CONFIRMATION_CALLBACK_OK(status);
	}
	if (typeof status !== 'undefined' && !status && typeof POPUP_CONFIRMATION_CALLBACK_CANCEL !== 'undefined') {
		POPUP_CONFIRMATION_CALLBACK_CANCEL(status);
	}
	$('#popup-confirmation .popup-content').html('');
	$('#popup-confirmation').removeClass('show');
        $('#popupConfirmationOverlay').hide();
}

function fixPopupPosition(element, scroll, forceAbsolute) {
	var overlay = '#popupOverlay';
	if (element == '#popup-confirmation') {
		var overlay = '#popupConfirmationOverlay';
	}
	
	if (element == '#popup-message') {
		var overlay = '#popupSecondOverlay';
	}
	
	if (forceAbsolute == true) {
		positionAbsolute(element, scroll);
	} else {
		if (($(element + ' ' + overlay).height() > ($(element + ' .popup-wraper').height() + parseInt($(element + ' .popup-wraper').css('top')) + parseInt($(element + ' .popup-wraper').css('margin-bottom'))))) {
			$(element).css('position', 'fixed');
			$(element + ' .popup-wraper').css('position', 'relative');
		} else {
			positionAbsolute(element, scroll);
		}
	}
}

function positionAbsolute (element, scroll) {
	$(element).css('position', 'absolute');
	$(element + ' .popup-wraper').css('position', 'relative');
	if (typeof(scroll) == 'undefined' || scroll == true) {
		window.scrollTo(0, 0);
	}
}

function positionRelative (element, scroll) {
	$(element).css('position', 'absolute');
	$(element + ' .popup-wraper').css('position', 'absolute');
	if (typeof(scroll) == 'undefined' || scroll == true) {
		window.scrollTo(0, 0);
	}
}

function userData() {
	$.post(AJAXACTIONS_URL + '?action=userData', {
		'type': 'userData'
	}, function(response) {
		
		if (typeof(response) == 'undefined') {
			return false;
		}
		
		$('#userDataZones').html(response.zones_used);
		$('#userDataZonesAvailable').html(response.zones_available);
		$('#userDataMailForwards').html(response.mail_forwards_used);
		$('#userDataMailForwardsAvailable').html(response.mail_forwards_available);
		$('#userDataRecords').html(response.records_used);
		$('#userDataRecordsAvailable').html(response.records_available);
		$('#userDataPlan').html(response.user_plan);
		$('#userDataPlan').prop('title', response.user_premium_time);
		
		$(".user-data-tooltip").tooltip({
			track: true,
			delay: 0,
			showURL: false,
			showBody: "<body>",
			fade: 250 
		});
		
		if (typeof response.failover_available !== 'undefined') {
			$('#userDataFailover').html(response.failover_used);
			$('#userDataFailoverAvailable').html(response.failover_available);
		}
	}, 'json');
}

function removeFieldChars (element, chars) {
	$.each(chars, function (index, char) {
		if ($('#' + element).length) {
			$('#' + element).val($('#' + element).val().replace(char, ''));
		}
	});
}

function countDown (element, time, callback) {
	// new timer
	if (typeof time !== 'undefined') {
		$(element).data('time', time);
		$(element).data('callback', callback);
	}
	
	var timeLeft = parseInt($(element).data('time')) - 1;
	if (timeLeft <= 0) {
		var elementCallback = $(element).data('callback');
		if (typeof elementCallback !== 'undefined') {
			elementCallback();
		}
		return false;
	}

	$(element).html(timeToString(timeLeft));
	$(element).data('time', timeLeft);
	
	setTimeout(function () {
		countDown(element);
	}, 1000);
}
function timeToString (time) {
	var days = 0;
	var hours = 0;
	var minutes = 0;
	var seconds = 0;
	if (time > 24*60*60) {
		days = Math.floor(time / (24*60*60));
	}
	if (time > 60*60) {
		hours = Math.floor((time - days * 24*60*60) / (60*60));
	}
	if (time > 60) {
		minutes = Math.floor((time - days * 24*60*60 - hours * 60*60) / 60);
	}
	seconds = Math.floor(time - days * 24*60*60 - hours * 60*60 - minutes * 60);
	
	if (days > 1) {
		return days +" "+ translate('days') +" "+ formatTimeNumber(hours) +":"+ formatTimeNumber(minutes) +":"+ formatTimeNumber(seconds);
	}
	if (days === 1) {
		return days +" "+ translate('day') +" "+ formatTimeNumber(hours) +":"+ formatTimeNumber(minutes) +":"+ formatTimeNumber(seconds);
	}
	return formatTimeNumber(hours) +":"+ formatTimeNumber(minutes) +":"+ formatTimeNumber(seconds);
}
function formatTimeNumber (number) {
	if (number < 10) {
		return "0"+ number;
	}
	return number;
}

var TRANSLATIONS_MAP = [];
function translate (tag) {
	if (typeof TRANSLATIONS_MAP[tag] !== 'undefined') {
		return TRANSLATIONS_MAP[tag];
	}
	return tag;
}
function __ (tag) {
	return translate(tag);
}

function __js(translation) {
      return addslashes(translation);
}

function addTranslation (tag, translation) {
	TRANSLATIONS_MAP[tag] = translation;
	return true;
}

function openLink (element) {
	if ($(element).length) {   
		var target = $(element).data('target');
		var href = $(element).data('href');
		
		if (target == '_blank') {
			window.open(href); 
		} else {
			window.location.href = href;
		}

		if (href.includes('data-centers')) {
			toggleDataCenterBox();
		}
	}
}

function toggleDataCenterBox () {
	var path = window.location.href;
	var element = path.split('/data-centers/')[1];
	
	if (element && element.includes("/") === false && !$(element).children(".news").hasClass("news-focus")) {
		$(element).children(".news").toggleClass("news" + "-focus");
	}
}

function showDataCenterPopup (datacenter) {
	showPopup('data-centers', '&show=dataCenter&datacenter=' + datacenter, null, function(){
		setTimeout(function () {
			fixPopupPosition('#cloudnspop');
		}, 100);
	});
}

function logWebsiteLatency () {
	$.post(AJAXACTIONS_URL + '?action=latency', {
		'type': 'log',
		'uri': window.location.pathname,
		'ttfb': WL_TTFB,
		'fcp': WL_FCP,
		'rt': WL_RT,
		'static': STATIC_URL,
		'version': STATIC_VERSION
	});
}

/* ********************* */
/*       INDEX           */
/* ********************* */
function hideCookiesAlert () {
	$.post(AJAXACTIONS_URL +'?action=index', {
		'type':'hideCookiesAlert'
	});
	$('#cookiesAlert').hide();
}

var REGISTRATION_ACTION;
var REGISTRATION_TYPE;
function showRegisterForm(type, action) {
	var register = '';
	if (typeof(type) !== 'undefined') {
		register = '&register='+type;
	}
	REGISTRATION_TYPE = type;
	
	// registration action
	if (typeof(action) === 'undefined') {
		action = 'undefined';
	}
	REGISTRATION_ACTION = action;

	showPopup('index', '&show=registerForm&registrationAction='+ REGISTRATION_ACTION + register, function() {
		$('.tipsy').remove();
		$('#cloudnspop').removeClass('popup-login');
	}, function() {
		$('#cloudnspop').addClass('popup-login');
	});
}
var blockSignUp = false;
function register() {
	
	if (blockSignUp == true) {
		return false;
	}
	blockSignUp = true;
	blockButton('signupButton', 'signup_loading', 'block');

	var hcaptchaResponse = '';
	if ($('.register-form .h-captcha').length && typeof hcaptcha_id !== 'undefined') {
		loadJs(function () {
			hcaptchaResponse = hcaptcha.getResponse(hcaptcha_id);
			registerPost('register', hcaptchaResponse, function(){unBlockButton('signupButton', 'signup_loading', 'block');});
		}, 'hcaptcha');
	} else {
		registerPost('register', '', function(){unBlockButton('signupButton', 'signup_loading', 'block');});
	}
}

function registerPost (type, hcaptchaResponse, callback) {
	var mobile = false;
	if ($('.popup').width() < 800) {
		mobile = true;
	}
	$.post(AJAXACTIONS_URL + '?action=index', {
			'type': type,
			'name': $('#registerName').val(),
			'mail': $('#registerMail').val(),
			'password': $('#registerPassword').val(),
			'tos': $('#registerTos').is(':checked') ? 1 : 0,
			'registrationDomain': window.location.host,
			'registrationPage': window.location.pathname,
			'registrationAction': REGISTRATION_ACTION,
			'mobile': mobile,
			'captcha': hcaptchaResponse
		}, function(response) {
			blockSignUp = false;
			blockDirectSignUp = false;
			$('#registerName').tipsy('hide');
			$('#registerMail').tipsy('hide');
			$('#registerPassword').tipsy('hide');
			$('#registerTos').parent().tipsy('hide');
			$('#registerName').removeClass('error');
			$('#registerMail').removeClass('error');
			$('#registerPassword').removeClass('error');
			if (response.showcaptcha) {
				showPopupMessage(response.message, function () {
					showRegisterForm(REGISTRATION_TYPE, REGISTRATION_ACTION);
				});
			}
			if (typeof(response.message) !== 'undefined') {
				showPopupMessage(response.message);
				if (!response.status) {
					hidePopup();
					showRegisterForm(REGISTRATION_TYPE, REGISTRATION_ACTION);
				}
			}
			if (typeof(response.errors) !== 'undefined') {
				var popupMessage = '';
				if (mobile === true) {
					popupMessage += response.errors.title + '<br>';
				}

				$.each(response.errors, function(type, message) {
					var html_enable = false;
					switch (type) {
						case 'name':
							var element = $('#registerName');
							element.addClass('error');
							popupMessage += '- ' + message + '<br>';
							break;
						case 'activation':
							var element = $('#registerMail');
							element.addClass('error');
							html_enable = true;
							popupMessage += '- ' + message + '<br>';
							break;
						case 'mail':
							var element = $('#registerMail');
							element.addClass('error');
							popupMessage += '- ' + message + '<br>';
							break;
						case 'password':
							var element = $('#registerPassword');
							element.addClass('error');
							popupMessage += '- ' + message + '<br>';
							break;
						case 'tos':
							var element = $('#registerTos').parent();
							popupMessage += '- ' + message + '<br>';
							break;
						case 'title':
							var element = true;
							break;
						default:
							var element = false;
							break;
					}

					if (mobile === true) {
						showPopupMessage(popupMessage);
					} else if (element === false) {
						showPopupMessage(message);
					} else {
						if (element === true) {
							return true;
						}
						element.attr('title', message);
						element.tipsy({
							gravity: 'w',
							trigger: 'manual',
							html: html_enable
						});
						element.tipsy('show');
						$(window).resize(function(){
							element.tipsy('show');
						});
					}
				});
			}
			callback(response.status);
		}, 'json');
}

var DIRECT_REGISTER_CALLBACK = false;
var blockDirectSignUp = false;
function directRegister(callback, enableLogin) {
	DIRECT_REGISTER_CALLBACK = callback;

	if (blockDirectSignUp == true) {
		return false;
	}
	blockDirectSignUp = true;
	blockButton('signupButton', 'signup_loading', 'block');

	var newcallback = function(status) {
		unBlockButton('signupButton', 'signup_loading', 'block');
		if (status) {
			if (typeof (DIRECT_REGISTER_CALLBACK) === 'undefined' || !DIRECT_REGISTER_CALLBACK) {
				window.location.href = '/main/?directRegister=1';
			} else {
				DIRECT_REGISTER_CALLBACK(1);
			}
		}
	};
	var hcaptchaResponse = '';
	if ($('.register-form .h-captcha').length && typeof hcaptcha_id !== 'undefined') {
		loadJs(function () {
			hcaptchaResponse = hcaptcha.getResponse(hcaptcha_id);
			registerPost('directRegister', hcaptchaResponse, newcallback);

		}, 'hcaptcha');
	} else {
		registerPost('directRegister', hcaptchaResponse, newcallback);
	}

	return false;
}

var blockLogin = false;
var TWOFA_USER_MAIL = TWOFA_USER_PASSWORD = TWOFA_ENTER_TOKEN = '';
function login() {
	if (blockLogin == true) {
		return false;
	}
	blockLogin = true;
	blockButton('loginButton', 'login_loading');
	$.post(AJAXACTIONS_URL + '?action=index', {
		'type': 'login',
		'mail': $('#loginMail').val(),
		'password': $('#loginPassword').val()
	}, function(response) {
		unBlockButton('loginButton', 'login_loading');
		blockLogin = false;
		if (response.status == 0) {
			if (response.twofa) {
				TWOFA_USER_MAIL = $('#loginMail').val();
				TWOFA_USER_PASSWORD = $('#loginPassword').val();
				TWOFA_ENTER_TOKEN = response.message;
				show2FALoginForm();
			} else {
				showPopupMessage(response.message);
			}
		} else {
			window.location = '/main/';
		}
	}, 'json');
	return false;
}
function show2FALoginForm (direct) {
	var register = '';
	if (typeof(direct) !== 'undefined') {
		register = '&register=direct';
	}
	showPopup('index', '&show=2FALoginForm' + register, 
		function() {
			TWOFA_USER_MAIL = TWOFA_USER_PASSWORD = TWOFA_ENTER_TOKEN = '';
			$('.tipsy').remove();
			$('#cloudnspop').removeClass('popup-login');
		}, 
		function () {
			$('#login2FAMail').val(TWOFA_USER_MAIL);
			$('#login2FAPassword').val(TWOFA_USER_PASSWORD);
			$('#login2FAToken').attr('title', TWOFA_ENTER_TOKEN);
			$('#cloudnspop').addClass('popup-login');
		}
	);
}

var LOGIN_2FA_CALLBACK = false;
var blockLogin2FA = false;
function login2FA (callback) {
	if (blockLogin2FA == true) {
		return false;
	}
	blockLogin2FA = true;
	blockButton('login2faButton', 'login2fa_loading', 'block');
	
	LOGIN_2FA_CALLBACK = callback;
	var newcallback = function() {
		unBlockButton('login2faButton', 'login2fa_loading', 'block');
	}
	
	var hcaptchaResponse = '';
	if ($('.register-form .h-captcha').length && typeof hcaptcha_id !== 'undefined') {
		loadJs(function() {
			hcaptchaResponse = hcaptcha.getResponse(hcaptcha_id);
			loginPost(hcaptchaResponse, newcallback);
		}, 'hcaptcha');
	} else {
		loginPost('', newcallback);
	}

	return false;
}

function loginPost (hcaptchaResponse, callback) {
	$.post(AJAXACTIONS_URL + '?action=index', {
		type: 'login2FA',
		mail: $('#login2FAMail').val(),
		password: $('#login2FAPassword').val(),
		token: $('#login2FAToken').val(),
		captcha: hcaptchaResponse
	}, function(response) {
		callback();
		blockLogin2FA = false;
		if (!response.status) {
			if (typeof(LOGIN_2FA_CALLBACK) === 'undefined' || !LOGIN_2FA_CALLBACK) {
				if (response.showcaptcha) {
					showPopupMessage(response.message, function () {
						show2FALoginForm();
					});
				} else {
					showPopupMessage(response.message);
				}
			} else {
				LOGIN_2FA_CALLBACK(0, response.message);
			}
		} else {
			if (typeof(LOGIN_2FA_CALLBACK) === 'undefined' || !LOGIN_2FA_CALLBACK) {
				if (response.dashboard) {
					window.location.href = '/main/dashboard/' + response.dashboard + '/';
				} else {
					window.location.href = '/main/';
				}
			} else {
				LOGIN_2FA_CALLBACK(1);
			}
		}
	}, 'json');
}

function loginPromo2FA () {
	var token = $('#login2FAToken').val();
	if (token === '') {
		token = 0;
	}
	window.location = '/promo/code/' + $('#login2FAPromoCode').val() + '/twofa/' + token + '/';
}

function requestActivation(mail) {
	$.post(AJAXACTIONS_URL + '?action=index', {
		'type': 'requestActivationMail',
		'mail': mail
	}, function(response) {
		$('#registerMail').tipsy('hide');
		$('#registerPassword').tipsy('hide');
		$('#registerTos').parent().tipsy('hide');
		if (typeof(response.message) != 'undefined') {
			showPopupMessage(response.message);
		}
	}, 'json');
}
var blockConfirmReg = false;
function confirmRegistration (key) {
	if (blockConfirmReg == true) {
		return false;
	}
	blockConfirmReg = true;
	blockButton('confirmRegButton', 'confirmReg_loading', 'block');
	$.post(AJAXACTIONS_URL + '?action=index', {
		'type': 'confirmRegistration',
		'token': key
	}, function(response) {
		unBlockButton('confirmRegButton', 'confirmReg_loading', 'block');
		blockConfirmReg = false;
		if (response.status == 0) {
			showPopupMessage(response.message);
		} else {
			if (response.page == 'monitoring') {
				window.location = '/main/dashboard/monitoring/?firstLogin=1';
			} else {
				window.location = '/main/?firstLogin=1';
			}
		}
	}, 'json');
}

function forgottenPassword () {
	if (typeof hcaptcha_id !== 'undefined') {
		loadJs(function() {
			var hcaptchaResponse = '';
			if ($('.forgotten-password-form .h-captcha').length) {
				hcaptchaResponse = hcaptcha.getResponse(hcaptcha_id);
			}
			$.post(AJAXACTIONS_URL + '?action=index', {
				'type': 'forgottenPassword',
				'mail': $('#mail').val(),
				'captcha': hcaptchaResponse
			}, function (response) {
				if (response) {
					if (response.status == 0) {
						showPopupMessage(response.message, function() {
							location.reload();
						});
					} else {
						showPopupMessage('<p class="a-c">' + response.message + '</p>' + '<button onclick="hidePopupMessage();" class="h-c round-btn m-btn color-btn mt-20">' + __('okay') + '</button>', function () {
								location.reload();
						});
					}
				}
			}, 'json');
			return false;
		}, 'hcaptcha');
	}
}
blockChangePassword = false;
function changePassword () {
	if (blockChangePassword == true) {
		return false;
	}
	
	blockChangePassword = true;
	blockButton('changePasswordButton', 'changePasswordButton_loading', 'block');
	
	$.post(AJAXACTIONS_URL + '?action=index', {
		'type': 'changePassword',
		'password': $('#new_password').val(),
		'verify_password': $('#verify_password').val(),
		'request': $('#request').val()
	}, function (response) {
		unBlockButton('changePasswordButton', 'changePasswordButton_loading', 'block');
		blockChangePassword = false;
		if (response.status == 1) {
			showPopupMessage('<p class="a-c">' + response.message + '</p>' + '<button onclick="hidePopupMessage();" class="h-c round-btn m-btn color-btn mt-20">' + __('okay') + '</button>', function () {
					window.location.href = '/index/show/login/';
			});
		} else {
			showPopupMessage(response.message);
		}
	}, 'json');
	return false;
}

function show2faDeactivationForm () {
	showPopup('index', '&show=deactivate2faForm', function() {
		$('.tipsy').remove();
		$('#cloudnspop').addClass('popup-login');
	}, function() {
		$('#cloudnspop').addClass('popup-login');
	});
}

blockDeactivate2FA = false;
function index_deactivate2FA () {
	if (blockDeactivate2FA == true) {
		return false;
	}
	blockDeactivate2FA = true;
	blockButton('deactivate2faButton', 'deactivate2fa_loading', 'block');
	loadJs(function() {
		var hcaptchaResponse = '';
		if ($('.register-form .h-captcha').length && typeof hcaptcha_id !== 'undefined') {
			hcaptchaResponse = hcaptcha.getResponse(hcaptcha_id);
		}

		$.post(AJAXACTIONS_URL + '?action=index', {
			'type': 'deactivate2FA',
			'password': $('#deactivate2FAPassword').val(),
			'token': $('#deactivate2FAToken').val(),
			'mail': $('#deactivate2FAMail').val(),
			'captcha': hcaptchaResponse
		}, function (response) {
			unBlockButton('deactivate2faButton', 'deactivate2fa_loading', 'block');
			blockDeactivate2FA = false;
			if (response) {
				if (response.status == 1) {
					showPopupMessage(response.message);
					hideCloudPage();
					show2FALoginForm()
				} else {
					showPopupMessage(response.message, function() {
						show2faDeactivationForm()
					});
				}
			}
		}, 'json');
		return false;
	}, 'hcaptcha');
}

var FEATURES_PAGE = 1;
var FEATURES_PAGES = 10;
function featuresChange(page) {
	if (page > FEATURES_PAGES) {
		page = 1;
	}
	if (FEATURES_PAGE == page) {
		return false;
	}
	$('.features .pages. .page' + FEATURES_PAGE).fadeOut(1000);
	$('.features .paging .page' + FEATURES_PAGE).delay(1000).removeClass('active');
	$('.features .pages. .page' + page).fadeIn(1000);
	$('.features .paging .page' + page).delay(1000).addClass('active');

	FEATURES_PAGE = page;
	return true;
}
function featuresChangeAuto() {
	setTimeout(function() {
		featuresChange(FEATURES_PAGE+1);
		featuresChangeAuto();
	}, 5000);
}
/* ********************* */
/*   SIGNUP REQUIREMENT  */
/* ********************* */

var blockLoginReq = false;
function loginReq() {
	if (blockLoginReq == true) {
		return false;
	}
	blockLoginReq = true;
	blockButton('signupRecuiredLoginButton', 'signup_required_loading');
	$.post(AJAXACTIONS_URL + '?action=index', {
		'type': 'login',
		'mail': $('#loginMailReq').val(),
		'password': $('#loginPasswordReq').val()
	}, function(response) {
		unBlockButton('signupRecuiredLoginButton', 'signup_required_loading');
		blockLoginReq = false;
		if (response.status == 0) {
			showPopupMessage(response.message);
		} else {
			window.location = '/main/';
		}
	}, 'json');
	return false;
}

/* ********************* */
/*       DASHBOARD       */
/* ********************* */
var NEW_ZONE_POPUP_TUTORIAL = false;
function dashboard_newZonePopup(domain) {
	var prepend = '';
	if (typeof(domain) != 'undefined') {
		prepend = '&domain=' + domain;
	}
	$('.tipsy').remove();
	var mobile = isMobile(1035);
	showPopup('newzone', '&show=chooseZoneType' + prepend, function () {
		if (NEW_ZONE_POPUP_TUTORIAL) {
			$('.newZoneButtonsContainer .newZoneBox.masterZone').tipsy('hide');
			$('.newZoneButtonsContainer .newZoneBox.freeZone').tipsy('hide');
		}
	}, function () {
		if (NEW_ZONE_POPUP_TUTORIAL) {
			var mGravity = 'e';
			var fGravity = 'w';
			if (mobile) {
				mGravity = 's';
				fGravity = 'n';
			}
			$('.newZoneButtonsContainer .newZoneBox.masterZone').attr('title', __('tutorial_master_zone_info'));
			$('.newZoneButtonsContainer .newZoneBox.masterZone').tipsy({'gravity':mGravity, 'trigger':'manual'});
			$('.newZoneButtonsContainer .newZoneBox.masterZone').tipsy('show');
			$(window).resize(function(){
				$('.newZoneButtonsContainer .newZoneBox.masterZone').tipsy('show');
			});
			$(window).scroll(function(){
				$('.newZoneButtonsContainer .newZoneBox.masterZone').tipsy('show');
			});
			addCloudPageCallBack(function () {
				$(window).scroll(function(){
					$('.newZoneButtonsContainer .newZoneBox.masterZone').tipsy('hide');
				});
			});
			
			$('.newZoneButtonsContainer .newZoneBox.freeZone').attr('title', __('tutorial_free_zone_info'));
			$('.newZoneButtonsContainer .newZoneBox.freeZone').tipsy({'gravity':fGravity, 'trigger':'manual'});
			$('.newZoneButtonsContainer .newZoneBox.freeZone').tipsy('show');
			$(window).resize(function(){
				$('.newZoneButtonsContainer .newZoneBox.freeZone').tipsy('show');
			});
			$(window).scroll(function(){
				$('.newZoneButtonsContainer .newZoneBox.freeZone').tipsy('show');
			});
			addCloudPageCallBack(function () {
				$(window).scroll(function(){
					$('.newZoneButtonsContainer .newZoneBox.freeZone').tipsy('hide');
				});
			});
		}
	});
}

function isMobile (width) {
	if ($('body').width() < width) {
		return true;
	}
	
	return false;
}

var BLOCK_NEW_MASTER_ZONE_BUTTON = false;
function dashboard_addMasterZone() {
	if (BLOCK_NEW_MASTER_ZONE_BUTTON === true) {
		return false;
	}
	BLOCK_NEW_MASTER_ZONE_BUTTON = true;
	blockButton('masterDomain_button', 'masterDomain_loading', 'block');
	var domain = $('#masterDomain').val();
	if (typeof(domain) == 'undefined') {
		showPopupMessage('Invalid zone type');
		return false;
	}
	var data = {
		'type': 'addMaster',
		'domain': domain
	};
	if ($('input[name*="newZoneOptions"]:checked').val() == 1) {
		var servers = new Array();

		$.each($('#masterDNSServers').children(), function() {
			if ($(this).children().prop('checked')) {
				servers.splice(servers.length, 0, $(this).children().val());
			}
		});
		data['option'] = 'servers';
		data['servers'] = servers;
	} else if ($('input[name*="newZoneOptions"]:checked').val() == 2) {
		data['option'] = 'copyFrom';
		data['copyFromDomain'] = $('#from_domain').val();
		data['followDomain'] = $('#followDomain').is(':checked') ? 1 : 0;
	} else {
		data['option'] = 'empty';
	}

	$.post(AJAXACTIONS_URL + '?action=newzone', data, function(response) {
		unBlockButton('masterDomain_button', 'masterDomain_loading', 'block');
		BLOCK_NEW_MASTER_ZONE_BUTTON = false;
		if (response.status == 1) {
			window.location.href = '/records/domain/' + response.domain + '/';
		} else {
			// only if status == 0, because we don't want to show
			// the button for a second before redirecting to the zone
			$('#masterDomain').css('border-color', 'red');
			showPopupMessage(response.msg);
		}
	}, 'json');
}

function dashboard_checkIfFiOrDeZone(alertText, zone) {
	if (zone == 'master') {
		var zoneName = $('#masterDomain').val();
	} else if (zone == 'parked') {
		var zoneName = $('#parkedDomain').val();
	} else if (zone == 'geodns') {
		var zoneName = $('#geodnsDomain').val();
	}
	if (typeof(zoneName) == 'undefined') {
		return false;
	}
	var split = zoneName.split(".");
	var tld = (split[split.length-1]).trim();
	if (tld == 'de' || tld == 'fi') {
		alert(alertText);
	}
	return false;
}

function dashboard_checkNewZoneName(selector, message) {
	var element = $('#' + selector);
	var val = element.val();
	if (typeof(val) != 'undefined') {
		element.tipsy('hide');
		if (val.indexOf('www.') == 0) {
			element.attr('title', message);
			element.tipsy({
				gravity: 'n',
				trigger: 'manual',
				html: false
			});
			element.tipsy('show');
			$(window).resize(function(){
				element.tipsy('show');
			});
			$(window).scroll(function(){
				element.tipsy('show');
			});
			addCloudPageCallBack(function () {
				$(window).scroll(function(){
					element.tipsy('hide');
				});
			});
		}
	}
}

function showNewZoneOptions(options) {
	$('.zoneOptions').css('display', 'none');
	$('#zoneOptions' + options).css('display', 'block')
}

function showDynamicDnsIP () {
        if ($('#activateDynamicDNS').is(":checked")) {
                $(".dynamicIP").show();
        } else {
                $(".dynamicIP").hide();
        }
}

var blockNewSlaveZone = false;
function dashboard_addSlaveZone() {
	if (blockNewSlaveZone == true) {
		return false;
	}
	blockNewSlaveZone = true;
	blockButton('newSlaveZoneButton', 'newSlaveZone_loading', 'block');
	
	var domain = $('#slaveDomain').val();
	var master_ip = $('#slaveMasterIp').val();

	$.post(AJAXACTIONS_URL + '?action=newzone', {
		'type': 'addSlave',
		'domain': domain,
		'master_ip': master_ip
	}, function(data) {
		unBlockButton('newSlaveZoneButton', 'newSlaveZone_loading', 'block');
		blockNewSlaveZone = false;
		response = JSON.parse(data);
		if (response.status == 1) {
			window.location.href = '/slave/domain/' + response.domain + '/';
		} else {
			showPopupMessage(response.msg);
		}
	});
}

var blockNewFreeZone = false;
function dashboard_addFreeZone() {
	if (blockNewFreeZone == true) {
		return false;
	}
	blockNewFreeZone = true;
	blockButton('newFreeZoneButton', 'newFreeZone_loading', 'block');
	
	var prefix = $('#freePrefix').val();
	var domain = $('#freeDomain').val();
        var ip = '';
        var dynamicDNS = 0;
        
        if ($('#activateDynamicDNS').is(":checked")) {
                ip = $('#ip').val();
                dynamicDNS = 1;
        }

	$.post(AJAXACTIONS_URL + '?action=newzone', {
		'type': 'freeDomain',
		'domain': domain,
		'prefix': prefix,
                'dynamicDNS': dynamicDNS,
                'ip': ip
	}, function(response) {
		unBlockButton('newFreeZoneButton', 'newFreeZone_loading', 'block');
		blockNewFreeZone = false;
		if (response.status == 1) {
                        if (dynamicDNS == 1) {
				if (response.message) {
					showPopupMessage(response.message, function(){
						window.location.href = '/records/domain/' + response.domain + '/';
					});
				} else {
					window.location.href = '/records/domain/' + response.domain + '/dynamic/' + response.dynamic_id + '/';
				}
                        } else {
                                window.location.href = '/records/domain/' + response.domain + '/';
                        }
		} else {
			showPopupMessage(response.msg);
		}
	}, 'json');
}

blockNewGeodnsZone = false;
function dashboard_addGeodnsZone() {
	if (blockNewGeodnsZone == true) {
		return false;
	}
	blockNewGeodnsZone = true;
	blockButton('newGeoDNSZoneButton', 'newGeoDNSZone_loading', 'block');
	
	var domain = $('#geodnsDomain').val();
	var data = {
		'type': 'addGeodns',
		'domain': domain,
		'servers': []
	};

	$.each($('#masterDNSServers').children(), function() {
		if ($(this).children().prop('checked')) {
			data.servers.splice(data.servers.length, 0, $(this).children().val());
		}
	});

	$.post(AJAXACTIONS_URL + '?action=newzone', data, function(response) {
		unBlockButton('newGeoDNSZoneButton', 'newGeoDNSZone_loading', 'block');
		blockNewGeodnsZone = false;
		if (response.status) {
			window.location.href = '/records-geodns/domain/' + response.domain + '/';
		} else {
			$('#geodnsDomain').css('border-color', 'red');
			showPopupMessage(response.message);
		}
	}, 'json');
	return false;
}

var FROM_MONITORING = false;
var FIRST_ITERATION = true;
function startTutorial (fromMonitoring) {
	if (__('tutorial_start_title') == 'tutorial_start_title') {
		if (FIRST_ITERATION === true) {
			$.post('/ajaxActions.php?action=errorlog', {
				'action': 'log',
				'error': 'Tutorial started without translation',
				'url': '/',
				'line': 1,
				'extra': '',
				'lastClicked': 'New registration',
				'lastClickedTimestamp': 0,
				'timestampErrorSent': Math.floor(Date.now() / 1000),
				'errorStack': __('tutorial_start_title') + ' shown without a translation',
			});	
		}			
		setTimeout(function() {
			FIRST_ITERATION = false;
			return startTutorial(fromMonitoring);
		}, 100);
	}
	if (typeof fromMonitoring != 'undefined') {
		FROM_MONITORING = fromMonitoring;
	}
	$('#popup-message').addClass('a-c');
	
	showPopupMessage('<h2>'+ __('tutorial_start_title') +'</h2><p>'+ __('tutorial_start_message') +'</p><div><a href="#" onclick="hidePopupMessage(0);" class="round-btn s-btn bright-btn">'+ __('no') +'</a> <a href="#" onclick="hidePopupMessage(1)" class="round-btn s-btn color-btn">'+ __('yes') +'</a></div>', function (status) {
		$('#popup-message').removeClass('a-c');
		$('#popupSecondOverlay').css('display', 'block');
		$('#cloudOverlay').css('display', 'none');
		if (status) {
			tutorialStep1();
		}
	});
	$('#popupSecondOverlay').css('display', 'none');
	$('#cloudOverlay').css('display', 'block');
}
function tutorialStep1 () {
	$('header.dashboard').addClass('tutorial');
	$('#popup-message').addClass('a-c');
	
	showPopupMessage('<p>' + __('tutorial_step_1')+'</p><div><a href="#" onclick="hidePopupMessage(1)" class="round-btn s-btn color-btn">'+ __('okay')+'</a></div>', function (status) {
		$('header.dashboard').removeClass('tutorial');
		$('#popup-message').removeClass('a-c');
		$('#popupSecondOverlay').css('display', 'block');
		$('#cloudOverlay').css('display', 'none');
		
		if (status) {
			tutorialStep2();
		} else {
			abortTutorial('tutorialStep1()');
		}
	});
	
	var margin_top = '40';
	
	var mobile = isMobile(870);
	if (mobile) {
		var element_height = $('header.dashboard').height();
		var element_offset = $('header.dashboard').offset().top + element_height;
		margin_top = element_offset + 15;
	}
	
	$('#popupSecondOverlay').css('display', 'none');
	$('#cloudOverlay').css('display', 'block');
	$('.popup-wraper').css('marginTop', margin_top + 'px');
}
function tutorialStep2 () {
	$('.sub-header').addClass('tutorial');
	$('#popup-message').addClass('a-c');
	
	showPopupMessage('<p>' + __('tutorial_step_2')+'</p><div><a href="#dashboard-zones" onclick="hidePopupMessage(1)" class="round-btn s-btn color-btn">'+ __('okay')+'</a></div>', function (status) {
		$('.sub-header').removeClass('tutorial');
		$('#popup-message').removeClass('a-c');
		$('#popupSecondOverlay').css('display', 'block');
		$('#cloudOverlay').css('display', 'none');
		
		if (status) {
			tutorialStep3();
		} else {
			abortTutorial('tutorialStep2()');
		}
	});
	
	var margin_top = '100';
	var mobile = isMobile(870);
	
	if (mobile) {
		margin_top = $('.sub-header').outerHeight(true) + $('.sub-header').offset().top + 15;
	}
	
	$('#popupSecondOverlay').css('display', 'none');
	$('#cloudOverlay').css('display', 'block');
	$('.popup-wraper').css('marginTop', margin_top + 'px');
}
function tutorialStep3() {
	$('#dashboard-zones').addClass('tutorial');
	$('#popup-message').addClass('a-c');
	var mobile = isMobile(870);
	var popup_href = '#dashboard-domains';
	
	if (mobile) {
		popup_href = '#dashboard-zones';
	}
	
	showPopupMessage('<p>' + __('tutorial_step_3')+'</p><div><a href="' + popup_href + '" onclick="hidePopupMessage(1)" class="round-btn s-btn color-btn">'+ __('okay') +'</a></div>', function (status) {
		$('#dashboard-zones').removeClass('tutorial');
		$('#popup-message').removeClass('a-c');
		$('#popupSecondOverlay').css('display', 'block');
		$('#cloudOverlay').css('display', 'none');
		
		if (status) {
			if (mobile) {
				tutorialStep9();
			} else {
				tutorialStep4();
			}
		} else {
			abortTutorial('tutorialStep3()');
		}
	});
	
	$('#popupSecondOverlay').css('display', 'none');
	$('#cloudOverlay').css('display', 'block');
	
	if (mobile) {
		var margin_top = $('#dashboard-zones').height() + 15;

		$('.popup-wraper').css('marginTop', margin_top + 'px');
	}
}
function tutorialStep4() {
	$('#dashboard-domains').addClass('tutorial');
	$('#popup-message').addClass('a-c');
	
	showPopupMessage('<p>' + __('tutorial_step_4')+'</p><div><a href="#dashboard-monitoring-records" onclick="hidePopupMessage(1)" class="round-btn s-btn color-btn">'+ __('okay')+'</a></div>', function (status) {
		$('#dashboard-domains').removeClass('tutorial');
		$('#popup-message').removeClass('a-c');
		$('#popupSecondOverlay').css('display', 'block');
		$('#cloudOverlay').css('display', 'none');
		
		if (status) {
			tutorialStep5();
		} else {
			abortTutorial('tutorialStep4()');
		}
	});
	
	$('#popupSecondOverlay').css('display', 'none');
	$('#cloudOverlay').css('display', 'block');

	var mobile = isMobile(870);
	if (mobile) {
		var margin_top = $('#dashboard-domains').height() + $('#dashboard-domains').offset().top + 15;

		$('.popup-wraper').css('marginTop', margin_top + 'px');
	}
}
function tutorialStep5() {
	$('#dashboard-monitoring-records').addClass('tutorial');
	$('#popup-message').addClass('a-c');
	
	showPopupMessage('<p>' + __('tutorial_step_5')+'</p><div><a href="#dashboard-ssl-certificates" onclick="hidePopupMessage(1)" class="round-btn s-btn color-btn">'+ __('okay')+'</a></div>', function (status) {
		$('#dashboard-monitoring-records').removeClass('tutorial');
		$('#popup-message').removeClass('a-c');
		$('#popupSecondOverlay').css('display', 'block');
		$('#cloudOverlay').css('display', 'none');
		
		if (status) {
			tutorialStep6();
		} else {
			abortTutorial('tutorialStep5()');
		}
	});
	
	$('#popupSecondOverlay').css('display', 'none');
	$('#cloudOverlay').css('display', 'block');

	var mobile = isMobile(870);
	if (mobile) {
		var margin_top = $('#dashboard-monitoring-records').height() + 15;

		$('.popup-wraper').css('marginTop', margin_top + 'px');
	}
}

function tutorialStep6() {
	$('#dashboard-ssl-certificates').addClass('tutorial');
	$('#popup-message').addClass('a-c');
	
	showPopupMessage('<p>' + __('tutorial_step_6')+'</p><div><a href="#dashboard-google-workspace" onclick="hidePopupMessage(1)" class="round-btn s-btn color-btn">'+ __('okay')+'</a></div>', function (status) {
		$('#dashboard-ssl-certificates').removeClass('tutorial');
		$('#popup-message').removeClass('a-c');
		$('#popupSecondOverlay').css('display', 'block');
		$('#cloudOverlay').css('display', 'none');
		
		if (status) {
			tutorialStep7();
		} else {
			abortTutorial('tutorialStep6()');
		}
	});
	
	$('#popupSecondOverlay').css('display', 'none');
	$('#cloudOverlay').css('display', 'block');
}

function tutorialStep7() {
	$('#dashboard-google-workspace').addClass('tutorial');
	$('#popup-message').addClass('a-c');
	
	if (FROM_MONITORING === '1') {
		var nextStep = function(){tutorialStep8()};
		var hilghlightTable = "dashboard-monitoring-records";
	} else {
		var nextStep = function(){tutorialStep9()};
		var hilghlightTable = "dashboard-zones";
	}
	showPopupMessage('<p>' + __('tutorial_step_7')+'</p><div><a href="#' + hilghlightTable + '" onclick="hidePopupMessage(1)" class="round-btn s-btn color-btn">'+ __('okay')+'</a></div>', function (status) {
		$('#dashboard-google-workspace').removeClass('tutorial');
		$('#popup-message').removeClass('a-c');
		$('#popupSecondOverlay').css('display', 'block');
		$('#cloudOverlay').css('display', 'none');
		
		if (status) {
			nextStep();
		} else {
			abortTutorial('tutorialStep7()');
		}
	});
	
	$('#popupSecondOverlay').css('display', 'none');
	$('#cloudOverlay').css('display', 'block');

	var mobile = isMobile(870);
	if (mobile) {
		var margin_top = $('#dashboard-google-workspace').height() + 15;

		$('.popup-wraper').css('marginTop', margin_top + 'px');
	}
}
function tutorialStep8() {
	
	$('#dashboard-monitoring-records').addClass('tutorial');
	$('#popup-message').addClass('a-c');
	
	showPopupMessage('<p>' + __('tutorial_step_8')+'</p><div><a href="#dashboard-zones" onclick="hidePopupMessage(1)" class="round-btn s-btn bright-btn">'+ __('no') +'</a> <a href="#dashboard-monitoring-records" onclick="hidePopupMessage(2)" class="round-btn s-btn color-btn">'+ __('yes') +'</a></div>', function (status) {
		$('#dashboard-monitoring-records').removeClass('tutorial');
		$('#popup-message').removeClass('a-c');
		$('#popupSecondOverlay').css('display', 'block');
		$('#cloudOverlay').css('display', 'none');
		
		if (status) {
			if (status == 2) {
				showPopup('monitoring-records', '&show=add-new&page=1');
			} else if (status == 1) {
				tutorialStep9();
			}
		} else {
			abortTutorial('tutorialStep8()');
		}
	});
	
	$('#popupSecondOverlay').css('display', 'none');
	$('#cloudOverlay').css('display', 'block');
	
}
function tutorialStep9() {
	$('#dashboard-zones').addClass('tutorial');
	$('#popup-message').addClass('a-c');
	
	showPopupMessage('<p>' + __('tutorial_step_9')+'</p><div><a href="#" onclick="hidePopupMessage(1)" class="round-btn s-btn bright-btn">'+ __('no') +'</a> <a href="#" onclick="hidePopupMessage(2)" class="round-btn s-btn color-btn">'+ __('yes') +'</a></div>', function (status) {
		$('#dashboard-zones').removeClass('tutorial');
		$('#popup-message').removeClass('a-c');
		$('#popupSecondOverlay').css('display', 'block');
		$('#cloudOverlay').css('display', 'none');
		
		if (status) {
			if (status == 2) {
				tutorialStep10();
			} else if (status == 1) {
				tutorialStepEnd()
			}
		} else {
			abortTutorial('tutorialStep9()');
		}
	});
	
	$('#popupSecondOverlay').css('display', 'none');
	$('#cloudOverlay').css('display', 'block');
	
	var mobile = isMobile(870);
	if (mobile) {
		var margin_top = $('#dashboard-zones').height() + 15;

		$('.popup-wraper').css('marginTop', margin_top + 'px');
	}
}

function tutorialStep10() {
	NEW_ZONE_POPUP_TUTORIAL = true;
	var mobile = isMobile(870);
	
	if (mobile) {
		$('.popup-wraper').css('marginTop', '80px');
	}
	
	dashboard_newZonePopup();
}

function tutorialStepEnd () {
	$('#popup-message').addClass('a-c');
	showPopupMessage('<h2>'+ __('tutorial_end_title') +'</h2>'+'<p>' + __('tutorial_end_message')+'</p><div><a href="#" onclick="hidePopupMessage(1)" class="round-btn s-btn color-btn">'+__('okay')+'</a></div>', function () {
		$('#popup-message').removeClass('a-c');
	});
}

function abortTutorial (step) {	
	showConfirmation(__('tutorial_abort_message'), function () {
		hidePopupMessage(0);
	}, function () {
		eval(step);
	});
}

function search (search, element) {
	var category = $(element).closest('.qsw').find('.heading').attr('id');
	if (typeof category == 'undefined') {
		var category = $(element).closest('.qswWraper').attr('id');
	}

	if (category == 'ssl-heading' || category == 'ssl-heading-mob' || category == 'gw-heading' || category == 'gw-heading-mob') {
		return productTableSearch(search, category);
	}
	$(element).closest('.qswWraper').find('.domainSearchBox div').html('');

	search = search.trim();
	if (search.length == 0) {
		$('.zone-manage-search div#domainSearchBox').css('border', 'none');
                $(element).closest('.table-h-scroll').css('padding-bottom', '0');
		return false;
	}

	$(element).closest('.qswWraper').find('.domainSearchBox div').html('<span class="progress ml-10" style="margin-bottom: 0px;"></span> Loading');

	search = search.replace('\.', '.');
	search = search.replace('_', '\\_');

	var rand = Math.floor((Math.random() * 100) + 1) + '' + Math.round((new Date()).getTime() / 1000);
	$(element).closest('.qswWraper').find('.domainSearchBox div').removeClass();
	$(element).closest('.qswWraper').find('.domainSearchBox div').addClass('' + rand + '');
	$('#quickSearchWraper .zone-manage-search div#domainSearchBox').css('border', '5px solid #ededed');

	$.post(AJAXACTIONS_URL + '?action=main', {
		'type': 'quickSearch',
		'name': search,
		'class': rand,
		'category': category
	}, function(data) {
		try {
			response = JSON.parse(data);
		} catch (e) {
			return false;
		}

		if (typeof(response.action) != 'undefined') {
			eval(response.action);
			return false;
		}

		var results = response.domainsList;

		$('.' + response.randid).html('');
		$.each(results, function (index, value) {
			if (value['type'] == 1) {
				if (value['registered'] == 0) {
					if (value['bulk'] == 0) {
						if (value['zone'] == 1) {
							$('.' + response.randid).html($('.' + response.randid).html() + '<div onclick="window.location = \'/records/domain/' + value['url'] + '/\';" title="' + translation_primary_zone + ' - '+ value['title'] +'" style="overflow: hidden;" class="searchTitle">' + '<span class="icon icon-darker icon-master-dns-zone f-l"></span><div class="f-l quickSearchOverflow"> ' + value['name'] + '</div></div>');
						} else if (value['zone'] == 4) {
							$('.' + response.randid).html($('.' + response.randid).html() + '<div onclick="window.location = \'/parked/domain/' + value['url'] + '/\';" title="' + translation_parked_zone + ' - '+ value['title'] +'" style="overflow: hidden;" class="searchTitle">' + '<span class="icon icon-darker icon-parked-dns-zone f-l"></span><div class="f-l quickSearchOverflow"> ' + value['name'] + '</div></div>');
						} else if (value['zone'] == 5) {
							$('.' + response.randid).html($('.' + response.randid).html() + '<div onclick="window.location = \'/records-geodns/domain/' + value['url'] + '/\';" title="' + translation_dns_zone + ' - '+ value['title'] +'" style="overflow: hidden;" class="searchTitle">' + '<span class="icon icon-darker icon-geodns-zone f-l"></span><div class="f-l quickSearchOverflow"> ' + value['name'] + '</div></div>');
						} else if (value['zone'] == 6) {
							$('.' + response.randid).html($('.' + response.randid).html() + '<div onclick="window.location = \'/enum/domain/' + value['url'] + '/\';" title="' + translation_primary_zone + ' - '+ value['title'] +'" style="overflow: hidden;" class="searchTitle">' + '<span class="icon icon-darker icon-master-dns-zone f-l"></span><div class="f-l quickSearchOverflow"> ' + value['name'] + '</div></div>');
						} else {
							$('.' + response.randid).html($('.' + response.randid).html() + '<div onclick="window.location = \'/reverse/domain/' + value['url'] + '/\';" title="' + translation_primary_zone + ' - '+ value['title'] +'" style="overflow: hidden;" class="searchTitle">' + '<span class="icon icon-darker icon-master-dns-zone f-l"></span><div class="f-l quickSearchOverflow"> ' + value['name'] + '</div></div>');
						}
					} else {
						$('.' + response.randid).html($('.' + response.randid).html() + '<div onclick="window.location = \'/records'+(value['zone'] == 5 ? '-geodns' : '')+'/domain/' + value['bulk'] + '/show/cloud/\';" title="' + translation_cloud_domain + ' - '+ value['title'] +'" style="overflow: hidden;" class="searchTitle">' + '<span class="icon icon-darker icon-master-dns-zone f-l"></span><div class="f-l quickSearchOverflow"> ' + value['name'] + '</div></div>');
					}
				} else {
					$('.' + response.randid).html($('.' + response.randid).html() + '<div onclick="window.location = \'/domainManage/domain/' + value['url'] + '/\';" title="' + translation_domain_name + ' - '+ value['title'] +'" style="overflow: hidden;" class="searchTitle">' + '<span class="icon icon-darker icon-domains f-l"></span><div class="f-l quickSearchOverflow"> ' + value['name'] + '</div></div>');
				}
			} else if (value['type'] == 'monitoring') {
				$('.' + response.randid).html($('.' + response.randid).html() + '<div onclick="window.location = \'/monitoring-records/record/' + value['url'] + '/\';" title="' + translation_monitoring_check + ' - '+ value['title'] +'" style="overflow: hidden;" class="searchTitle">' + '<span class="icon icon-darker icon-failover f-l"></span><div class="f-l quickSearchOverflow"> ' + value['name'] + '</div></div>');
			} else if (value['type'] == 'failover') {
				$('.' + response.randid).html($('.' + response.randid).html() + '<div onclick="window.location = \'/failover-manage/domain/' + value['zone_id'] + '/record/' + value['url'] + '/\';" title="' + translation_failover_record + ' - '+ value['title'] +'" style="overflow: hidden;" class="searchTitle">' + '<span class="icon icon-darker icon-failover f-l"></span><div class="f-l quickSearchOverflow"> ' + value['name'] + '</div></div>');
			} else if (value['type'] == 'ssl') {
				$('.' + response.randid).html($('.' + response.randid).html() + '<div onclick="window.location = \'/failover-manage/domain/' + value['zone_id'] + '/record/' + value['url'] + '/\';" title="' + translation_failover_record + ' - '+ value['title'] +'" style="overflow: hidden;" class="searchTitle">' + '<span class="icon icon-darker icon-failover f-l"></span><div class="f-l quickSearchOverflow"> ' + value['name'] + '</div></div>');
			} else {
				$('.' + response.randid).html($('.' + response.randid).html() + '<div onclick="window.location = \'/slave/domain/' + value['url'] + '/\';" title="' + translation_secondary_zone + ' - '+ value['title'] +'" style="overflow: hidden;" class="searchTitle">' + '<span class="icon icon-darker icon-slave-dns-zone f-l"></span><div class="f-l quickSearchOverflow"> ' + value['name'] + '</div></div>');
			}
		});

		$(element).closest('.qswWraper').find('.domainSearchBox div').css('width', $('#quickSearchWraper').width());

		if (results.length <= 0) {
			$(element).closest('.qswWraper').find('.domainSearchBox div').html('<div class="no-results">' + translation_no_results_found + '</div>');
		}

		$(".searchTitle").tooltip({
			track: true,
			delay: 0,
			showURL: false,
			showBody: "<body>",
			fade: 250
		});
                
                var tableType = $(element).closest('.table-h-scroll').attr('class');
                
                if (results.length <= 0 || search.length <= 0) {
                        $(element).closest('.table-h-scroll').css('padding-bottom', '0');
                } else {
                    if (typeof(tableType) !== 'undefined') {
                        if (tableType.indexOf("overx") >= 0) {
                                if ($(element).closest('.quickSearchWraper').height() > $(element).closest('.table-h-scroll').height()) {
                                        $(element).closest('.table-h-scroll').css('padding-bottom', $(element).closest('.quickSearchWraper').height());
                                }
                        }
                    }    
                }

		$(document).click(function () {
			if (this != $(".domainSearchBox div")[0]) {
				$(element).closest('.qswWraper').find('.domainSearchBox div').html('');
			}
			$('.zone-manage-search div#domainSearchBox').css('border', 'none');
			$(document).off('click');
		});
		$("#searchButton").click(function() {
			$('#quickSearchWraper .zone-manage-search div#domainSearchBox').css('border', '5px solid #ededed');
			$(document).off('click');
		});

		scrollList('.domainSearchBox div.searchTitle');
	});
}

function productTableSearch (search, category) {
	if (category == 'ssl-heading' || category == 'ssl-heading-mob') {
		insideCloudPage('ssl-table-body', 'main', '&show=ssl-certificates-body&name=' + search, function() {
			$(".showSSLTitleBody").tooltip({
				track: true,
				delay: 0,
				showURL: false,
				showBody: "<body>",
				fade: 250 
			});
		});
	} else if (category == 'gw-heading' || category == 'gw-heading-mob') {
		insideCloudPage('gw-table-body', 'main', '&show=google-workspace-body&name=' + search, function() {
			$(".showGWTitleBody").tooltip({
				track: true,
				delay: 0,
				showURL: false,
				showBody: "<body>",
				fade: 250 
			});
		});
	}
}

function showQuickSearch(element, tableType) {
	$.post(AJAXACTIONS_URL + '?action=main', {
		'type': 'showQuickSearch'
	}, function(data) {
		
		try {
			var response = JSON.parse(data);
			if (typeof(response.action) != 'undefined') {
				eval(response.action);
				return false;
			}
		} catch (e) {
			
		}
		
		$('#zone-name-wraper').addClass('zone-name-wraper-search');
		$(element).closest('.qsw').find('.qswWraper').removeClass('hidden');
		
		$(element).closest('.qsw').find('.quickSearchWraper').html(data);
		
		$('.' + tableType).closest('.qsw').find('.qswWraper').removeClass('hidden');
		$('.' + tableType).closest('.qsw').find('.quickSearchWraper').html(data);
		
		$(element).closest('.qsw').find('.heading').addClass('hidden');
		$(element).closest('.qsw').css('height', '35px');
		
		$(element).addClass('hidden');
		$('.' + tableType).addClass('hidden');
		
		$('.' + tableType).closest('.qsw').css('height', '35px');
		$('.' + tableType).closest('.qsw').css('margin-left', '-30px');
		$('.zones-table-buttons').css('padding-left', '310px');
		$('#searchField').focus();
	});
}

function hideQuickSearch(element) {
	$('#zone-name-wraper').removeClass('zone-name-wraper-search');
	
	$(element).closest('tr').find('th .icon-search').removeClass('hidden');
	
	$(element).closest('th').find('.qsw').css('margin-left', '0px');
	$(element).closest('.qsw').find('.heading .icon-search').removeClass('hidden');
	
	$(element).closest('.qsw').find('.heading').removeClass('hidden');
	$(element).closest('.qsw').find('.qswWraper').addClass('hidden');
	$(element).closest('.qsw').css('height', 'auto');
	$(element).closest('.qsw').find('.quickSearchWraper').html('');
	$('.zones-table-buttons').css('padding-left', '0');
}

function scrollList(list) {
	var element = $(list);
	var elementSelected;
	
	$(window).keydown(function (e) {
		if (e.which === 40) {
			e.preventDefault();
			if (elementSelected) {
				elementSelected.removeClass('selected');
				next = elementSelected.next();
				if (next.length > 0) {
					elementSelected = next.addClass('selected');
				} else {
					elementSelected = element.eq(0).addClass('selected');
				}
			} else {
				elementSelected = element.eq(0).addClass('selected');
			}
		} else if (e.which === 38) {
			e.preventDefault();
			if (elementSelected) {
				elementSelected.removeClass('selected');
				next = elementSelected.prev();
				if (next.length > 0) {
					elementSelected = next.addClass('selected');
				} else {
					elementSelected = element.last().addClass('selected');
				}
			} else {
				elementSelected = element.last().addClass('selected');
			}
		} else if (e.which === 13) {
			$(".selected").click();
		}
	});
	
	$('.searchTitle').hover(function() {
		$(".selected").removeClass('selected');
		elementSelected = false;
	});
}

function dashboard_deleteZone(warning, zone, page, group_id) {
	var scroll = $(window).scrollTop();
	showConfirmation(warning, function () {
		showSplashScreen();
		$.post(AJAXACTIONS_URL + '?action=main', {
			'type': 'deleteZone',
			'zone': zone
		}, function(data) {
			response = JSON.parse(data);
			hideSplashScreen();
			if (!response.status) {
				showPopupMessage(response.message);
			} else {
				userData();
				insideCloudPage('dashboard-zones', 'main', '&show=zones&page=' + page + '&group_id=' + group_id, function() {
					$('html').scrollTop(scroll);
				});
				insideCloudPage('dashboard-failover-records', 'failover-records', '&show=showRecords');
			}
		});
	});
}

function dashboard_updateZone(warning, zone, page, group_id, page_location) {
	showConfirmation(warning, function () {
		$.post(AJAXACTIONS_URL + '?action=main', {
			'type': 'updateZone',
			'zone': zone
		}, function(data) {
			response = JSON.parse(data);
			
			if (response.status == 0) {
				showPopupMessage(response.msg);
			} else {
				insideCloudPage("zoneStatus", "records", "&show=zoneUpdateInfoRow&zone=" + zone);
				zone_checkIfUpdated(zone);
			}
		});
	});
}

var blockNewReverseZone = false;
function dashboard_addMasterReverseZone() {
	if (blockNewReverseZone == true) {
		return false;
	}
	blockNewReverseZone = true;
	blockButton('newReverseZoneButton', 'newReverseZone_loading', 'block');
	
	var data = {
		'type': 'addMasterReverse',
		'zoneName': $('#reverseZone').val(),
		'zoneNameSub': $('#reverseZoneSub').val(),
		'newZoneOption': $("input[name=newZoneOptions]:checked").val(),
		'zoneType': $('#zoneType').val()
	};
	
	var servers = new Array();
	$.each($('#masterDNSServers').children(), function() {
		if ($(this).children().prop('checked')) {
			servers.splice(servers.length, 0, $(this).children().val());
		}
	});
	data['servers'] = servers;
	$.post(AJAXACTIONS_URL + '?action=newzone', data, function(response) {
		unBlockButton('newReverseZoneButton', 'newReverseZone_loading', 'block');
		blockNewReverseZone = false;
		
		if (response.status === 0) {
			showPopupMessage(response.message);
		} else {
			window.location.href = '/reverse/domain/' + response.zone + '/';
		}
	}, 'json');
}

var blockNewSlaveReverseZone = false;
function dashboard_addSlaveReverseZone() {
	if (blockNewSlaveReverseZone == true) {
		return false;
	}
	blockNewSlaveReverseZone = true;
	blockButton('newSlaveReverseZoneButton', 'newSlaveReverseZone_loading', 'block');
	
	var data = {
		'type': 'addSlaveReverse',
		'zoneName': $('#reverseZone').val(),
		'zoneType': $('#zoneType').val(),
		'masterIP': $('#slaveMasterIp').val(),
		'zoneNameSub': $('#reverseZoneSub').val(),
		'newZoneOption': $("input[name=newZoneOptions]:checked").val(),
		
	};
	
	$.post(AJAXACTIONS_URL + '?action=newzone', data, function(response) {
		unBlockButton('newSlaveReverseZoneButton', 'newSlaveReverseZone_loading', 'block');
		blockNewSlaveReverseZone = false;
		if (response.status === 0) {
			showPopupMessage(response.message);
		} else {
			window.location.href = '/slave/domain/' + response.zone + '/';
		}
	}, 'json');
}

var blockNewEnumZone = false;
function dashboard_addMasterEnumZone() {
	if (blockNewEnumZone == true) {
		return false;
	}
	blockNewEnumZone = true;
	blockButton('newEnumZoneButton', 'newEnumZone_loading', 'block');
	
	var data = {
		'type': 'addMasterEnum',
		'zoneName': $('#enumZone').val()
	};
	
	var servers = new Array();
	$.each($('#masterDNSServers').children(), function() {
		if ($(this).children().prop('checked')) {
			servers.splice(servers.length, 0, $(this).children().val());
		}
	});
	data['servers'] = servers;
	$.post(AJAXACTIONS_URL + '?action=newzone', data, function(response) {
		unBlockButton('newEnumZoneButton', 'newEnumZone_loading', 'block');
		blockNewEnumZone = false;
		if (response.status === 0) {
			showPopupMessage(response.message);
		} else {
			window.location.href = '/enum/domain/' + response.zone + '/';
		}
	}, 'json');
}

var blockNewSlaveEnumZone = false;
function dashboard_addSlaveEnumZone() {
	if (blockNewSlaveEnumZone == true) {
		return false;
	}
	blockNewSlaveEnumZone = true;
	blockButton('newSlaveEnumZoneButton', 'newSlaveEnumZone_loading', 'block');
	
	var data = {
		'type': 'addSlaveEnum',
		'zoneName': $('#enumZone').val(),
		'masterIP': $('#slaveMasterIp').val()
		
	};
	
	$.post(AJAXACTIONS_URL + '?action=newzone', data, function(response) {
		unBlockButton('newSlaveEnumZoneButton', 'newSlaveEnumZone_loading', 'block');
		blockNewSlaveEnumZone = false;
		if (response.status === 0) {
			showPopupMessage(response.message);
		} else {
			window.location.href = '/slave/domain/' + response.zone + '/';
		}
	}, 'json');
}

function dashboard_soaEdit(zone) {
	var data = {
		'show': 'editSOA',
		'domain': zone,
		'primary_ns': $('#primary_ns').val(),
		'mail': $('#mail').val(),
		'refresh': $('#refresh').val(),
		'retry': $('#retry').val(),
		'expire': $('#expire').val(),
		'minimum': $('#minimum').val()
		
	};
	
	$.post(AJAXACTIONS_URL + '?action=soa-settings', data, function(response) {
		
		if (typeof(response.action) != 'undefined') {
			eval(response.action);
		} else if (response.status == 0) {
			showPopupMessage(response.message);
		} else {
			hidePopup();
			showPopup('soa-settings', '&show=get&domain=' + zone);
			showPopupMessage(response.message);
			zone_checkIfUpdated(zone);
		}
	}, 'json');
}

function dashboard_soaReset(zone, warning) {
	showConfirmation(warning, function () {
		var data = {
			'show': 'resetSOA',
			'domain': zone

		};
		$.post(AJAXACTIONS_URL + '?action=soa-settings', data, function(response) {
			if (typeof(response.action) != 'undefined') {
				eval(response.action);
			} else if (response.status == 0) {
				showPopupMessage(response.message);
			} else {
				hidePopup();
				showPopup('soa-settings', '&show=get&domain=' + zone);
				showPopupMessage(response.message);
				zone_checkIfUpdated(zone);
			}

		}, 'json');
	});
}

var blockNewParkedZone = false;
function dashboard_addParkedDomain() {
	if (blockNewParkedZone == true) {
		return false;
	}
	blockNewParkedZone = true;
	blockButton('newParkedZoneButton', 'newParkedZone_loading', 'block');
	
	var domain = $('#parkedDomain').val();
	var data = {
		'type': 'addParked',
		'domain': domain
	};
	
	var servers = new Array();

	$.each($('#masterDNSServers').children(), function() {
		if ($(this).children().prop('checked')) {
			servers.splice(servers.length, 0, $(this).children().val());
		}
	});
	data['option'] = 'servers';
	data['servers'] = servers;
	

	$.post(AJAXACTIONS_URL + '?action=newzone', data, function(response) {
		unBlockButton('newParkedZoneButton', 'newParkedZone_loading', 'block');
		blockNewParkedZone = false;
		if (response.status == 1) {
			window.location.href = '/parked/domain/' + response.domain + '/';
		} else {
			$('#parkedDomain').css('border-color', 'red');
			showPopupMessage(response.message);
		}
	}, 'json');
}

var dashboardAutoreloadZones = false;
var dashboardAutoreloadZonesPage = 1;
var dashboardAutoreloadZonesGroup = 'all';
var dashboardAutoreloadZonesOrderBy = '';
function dashboard_autoReloadZones (page, group_id, order) {
	dashboardAutoreloadZones = true;
	dashboardAutoreloadZonesPage = page;
	dashboardAutoreloadZonesGroup = group_id;
	dashboardAutoreloadZonesOrderBy = '&orderBy=' + order;
}
function dashboard_stopAutoReloadZones () {
	dashboardAutoreloadZones = false;
}
function dashboard_autoReloadZonesRefresh () {
	if (dashboardAutoreloadZones) {
		insideCloudPage("dashboard-zones", "main", "&show=zones&page="+ dashboardAutoreloadZonesPage + "&group_id=" + dashboardAutoreloadZonesGroup + dashboardAutoreloadZonesOrderBy);
	}
	if (dashboardAutoreloadSharedZones) {
		insideCloudPage("dashboard-shared-zones", "main", "&show=sharedZones&page="+ dashboardAutoreloadSharedZonesPage);
	}
	setTimeout(function () {
		dashboard_autoReloadZonesRefresh();
	}, 30000);
}

var productsTableReload = false;
var productsTableReloadOrderID = 0;
function productsTableReloadStart (order) {
	productsTableReload = true;
	productsTableReloadOrderID = order;
}
function productsTableReloadStop () {
	productsTableReload = false;
}
function productsTableReloadRefresh () {
	if (productsTableReload) {
		insideCloudPage("productsTable", "orders", "&type=showProducts&order_id=" + productsTableReloadOrderID);
	}
	setTimeout(function () {
		productsTableReloadRefresh();
	}, 60000);
}

function orderPaidStatusCheck(order, status) {
	$.post(AJAXACTIONS_URL + '?action=orders', {
		'type': 'getOrderStatus',
		'order_id': order
	}, function(newStatus) {
		if (newStatus != status) {
			location.reload();
		} else {
			setTimeout(function () {
				orderPaidStatusCheck(order, status);
			}, 30000);
		}
	}, 'json');
}


var dashboardAutoreloadSharedZones = false;
var dashboardAutoreloadSharedZonesPage = 1;
function dashboard_autoReloadSharedZones (page) {
	dashboardAutoreloadSharedZones = true;
	dashboardAutoreloadSharedZonesPage = page;
}
function dashboard_stopAutoReloadSharedZones () {
	dashboardAutoreloadSharedZones = false;
}

function dashboard_changeZoneStatus(zone, page, group_id, warning) {
	if (typeof(warning) == 'undefined') {
		executeZoneStatusChange(zone, page, group_id);
	} else {
		showConfirmation(warning, function () {
			executeZoneStatusChange(zone, page, group_id);
		})
	}
}

function dashboard_monitoring_deactivate(record_id, warning, page) {
	showConfirmation(warning, function () {
		showSplashScreen();
		$.post(AJAXACTIONS_URL + '?action=monitoring-records', {
			'type': 'deactivate',
			'record_id': record_id
		}, function (data) {
			response = JSON.parse(data);
			hideSplashScreen();

			if (!response.status) {
				showPopupMessage(response.message);
			} else {
				userData();
			}
			insideCloudPage('dashboard-monitoring-records', 'main', '&show=monitoring-records&page=' + page);
		});
	});
}

function executeZoneStatusChange (zone, page, group_id) {
	$.post(AJAXACTIONS_URL + '?action=main', {
		'show': 'changeZoneStatus',
		'zone': zone
	}, function(response) {
		if (response.status == 0) {
			if (typeof(response.message) != 'undefined') {
				showPopupMessage(response.message);
			} else {
				var show = '';

				$.each(response.errors, function(key, error) {
					$.each(error, function(type, message) {
						show += message + '<br />';
					});
				});
				showPopupMessage(show);
			}
		} else {
			if (typeof(page) != 'undefined') {
				insideCloudPage('dashboard-zones', 'main', '&show=zones&page=' + page + '&group_id=' + group_id);
			} else {
				location.reload();
			}
		}
	}, 'json');
	return false;
}


function dashboard_changeSharedZoneStatus(zone, page, warning) {
	if (typeof(warning) == 'undefined') {
		executeSharedZoneStatusChange(zone, page);
	} else {
		showConfirmation(warning, function () {
			executeSharedZoneStatusChange(zone, page);
		})
	}
}

function executeSharedZoneStatusChange (zone, page) {
	$.post(AJAXACTIONS_URL + '?action=main', {
		'show': 'changeZoneStatus',
		'zone': zone
	}, function(response) {
		if (response.status == 0) {
			if (typeof(response.message) != 'undefined') {
				showPopupMessage(response.message);
			} else {
				var show = '';

				$.each(response.errors, function(key, error) {
					$.each(error, function(type, message) {
						show += message + '<br />';
					});
				});
				showPopupMessage(show);
			}
		} else {
			insideCloudPage('dashboard-shared-zones', 'main', '&show=sharedZones&page=' + page);
		}
	}, 'json');
	return false;
}

function groupChangeShow (products, product_id, group_id, page, forPage) {	
	$('html body .popup-wraper').addClass('noMinHeight');
	showPopup('main', '&show=groupChange&products=' + products + '&domain=' + product_id + '&group_id=' + group_id + '&page=' + page + '&forPage=' + forPage, function() {
		$('html body .popup-wraper').removeClass('noMinHeight');
	});
}

function groupChange (productType) {
	var scroll = $(window).scrollTop();
	var goto = '&sortBy=' + $('#sortBy').val() + '&group_id=' + $('#' + productType + '-group').val();
	var page = '&page=' + $('#page').val();
	var new_group_id = $('#group').val();
	var forPage = $('#forPage').val();
	var product_id = $('#domain').val();
	var responsive = $('#responsive').val();
	$.post(AJAXACTIONS_URL + '?action=main', {
		'type': 'groupChange',
		'productType': productType,
		'product': product_id,
		'group': new_group_id,
		'current_group': $('#current_group').val(),
                'new_group_name': $('#new_group_name').val()
	}, function(response) {
		showPopupMessage(response.message);
		if (response.status == 1) {
			if (forPage == 'records') {
				insideCloudPage('showGroup', 'main', '&show=groupName&zone_id=' + product_id);
				insideCloudPage('showGroupResponsive', 'main', '&show=groupName&zone_id=' + product_id + '&responsive=1');
			} else if (forPage == 'domain-manage') {
				insideCloudPage('showGroup', 'domainManage', '&show=groupName&domain=' + product_id);
				insideCloudPage('showGroupResponsive', 'domainManage', '&show=groupName&domain=' + product_id + '&responsive=1');
			} else if (forPage == 'monitoring-records') {
				insideCloudPage('showGroup', 'monitoring-records', '&show=groupName&record=' + product_id);
				insideCloudPage('showGroupResponsive', 'monitoring-records', '&show=groupName&record=' + product_id + '&responsive=1');
			} else {
				insideCloudPage("dashboard-" + productType, "main", "&show=" + productType + page + goto, function() {
					$('html').scrollTop(scroll);
				});
			}
			hidePopup();
		}
	}, 'json');
}

function showNewGroupInput () {
    var val = $('#group').val();
    $('#new_group_name').css('display', 'none');
    $('#new_group_name_p').css('display', 'none');
    if (val == 'new') {
        $('#new_group_name').css('display', 'inline');
	$('#new_group_name_p').css('display', 'block');
    }
}

function groupAdd (productType) {
	var page = $('#page').val();
	
	$.post(AJAXACTIONS_URL + '?action=main', {
		'type': 'groupAdd',
		'productType': productType,
		'group_name': $('#group_name').val()
	}, function(response) {
		showPopupMessage(response.message);
		if (response.status == 1) {
			hidePopup();
			showPopup("main", "&show=groupManage&products=" + productType + "&page=" + page);
			insideCloudPage("dashboard-" + productType, "main", "&show=" + productType + "&page=" + page);
		}
	}, 'json');
}

function groupDelete (confirmText, productType, group_id, innerpage, page) {
	showConfirmation(confirmText, function () {
		$.post(AJAXACTIONS_URL + '?action=main', {
			'type': 'groupDelete',
			'productType': productType,
			'group_id': group_id
		}, function(response) {
			showPopupMessage(response.message);
			if (response.status == 1) {
				hidePopup();
				showPopup('main', '&show=groupManage&products=' + productType + '&page=' + page + '&innerpage=' + innerpage);
				insideCloudPage("dashboard-" + productType, "main", "&show=" + productType + "&page=" + page);
			}
		}, 'json');
	});
}

function groupShowRename (group_id, productType, group_name, innerpage, page) {
	showPopup('main', '&show=groupRename&products=' + productType + '&group_id=' + group_id + '&page=' + page + '&innerpage=' + innerpage);
}

function groupRename (group_id, productType) {
	var name = $('#name-' + group_id).val();

	$.post(AJAXACTIONS_URL + '?action=main', {
		'type': 'groupRename',
		'productType': productType,
		'group_id': group_id,
		'name': name
	}, function(response) {
		showPopupMessage(response.message);
		if (response.status == 1) {
			showPopup('main', '&show=groupManage&products=' + productType + '&page=1');
		}
	}, 'json');
}

function groupShowShare (group_id) {
	var html = '<h3>' + __('share_group_with') + ':</h3><form onsubmit="return false;" class="flat-input-style s-input-wraper a-c"><input type="text" name="shere" id="share" placeholder="account-mail@example.com">&nbsp;<button type="button" class="round-btn s-btn color-btn group-rename-button" onclick="groupShare(' + group_id + ')">' + __('share') + '</button></form>';
	showPopupMessage(html);
}

function groupShare (group_id) {
	$.post(AJAXACTIONS_URL + '?action=main', {
		'type': 'groupShare',
		'group_id': group_id,
		'mail': $('#share').val()
	}, function(response) {
		showPopupMessage(response.message);
		if (response.status == 1) {
			showPopup('main', '&show=groupManage&products=zones&page=1');
		}
	}, 'json');
}

function deleteGroupShare (group_id, mail, warning) {
	showConfirmation(htmlspecialchars(warning), function () {
		$.post(AJAXACTIONS_URL + '?action=main', {
			'type': 'deleteGroupShare',
			'group_id': group_id,
			'mail': mail
		}, function(response) {
			if (response.status == 1) {
				showPopup('main', '&show=groupManage&products=zones&page=1');
			} else {
				showPopupMessage(response.message);
			}
		}, 'json');
	});
}

function filterByGroup (select, productType) {
	var group = $(select).val();
	insideCloudPage('dashboard-' + productType, 'main', '&show=' + productType + '&sortBy=group&group_id=' + group + '&page=1');
}

function failoverFilterBy (select, type, sortBy) {
	var value = $(select).val();
	insideCloudPage('dashboard-failover-records', 'failover-records', '&show=showRecords' + sortBy + '&' + type + '=' + value + '&page=1');
}

function monitoringFilterBy (select, type, sortBy) {
	var value = $(select).val();
	insideCloudPage('dashboard-monitoring-records', 'main', '&show=monitoring-records' + sortBy + '&' + type + '=' + value + '&page=1');
}

function sharedMonitoringFilterBy (select, type, sortBy) {
	var value = $(select).val();
	insideCloudPage('dashboard-shared-monitoring-records', 'main', '&show=shared-monitoring-records' + sortBy + '&' + type + '=' + value + '&page=1');
}

function dashboard_monitoringActivate (status, state, check_type, page) {
	var sortBy = '';
	if (status != '') {
		sortBy = '&status=' + status;
	}
	if (state != '') {
		sortBy = '&state=' + state;
	}
	if (check_type != '') {
		sortBy = '&check_type=' + check_type;
	}
	
	$.post(AJAXACTIONS_URL + '?action=monitoring-records', {
		'action': 'activate',
		'check_type': $('#fo_check_type').val(),
		'monitoring_region': $('#fo_monitoring_region').val(),
		'check_period': $('#fo_check_period').val(),
		'ip': $('#fo_ip').val(),
		'name': $('#fo_name').val(),
		'http_host': $('#fo_http_host').val(),
		'http_port': $('#fo_http_port').val(),
		'http_path': $('#fo_http_path').val(),
		'http_content': $('#fo_http_content').val(),
		'http_status_code': $('#fo_http_status_code').val(),
		'http_match_type': $('input[name=match_type]:checked').val(),
		'port': $('#fo_port').val(),
		'dns_host': $('#fo_dns_host').val(),
		'dns_type': $('#fo_dns_type').val(),
		'dns_response': $('#fo_dns_response').val(),
		'ssl_host': $('#fo_ssl_host').val(),
		'ssl_port': $('#fo_ssl_port').val(),
		'ssl_timeout': $('#fo_ssl_timeout').val(),
		'ssl_cacert': $('#fo_ssl_cacert').val(),
		'self_cacert': $('#fo_self_cacert').is(':checked') ? 1 : 0,
		'http_timeout': $('#fo_http_timeout').val(),
		'open_port': $('#monitoring_port_open').is(':checked') ? 1 : 0,
		'state': $('#monitoring_state_active').is(':checked') ? 1 : 0,
		'status_change_checks': $('#fo_status_change_checks').val(),
		'header': $('#fo_header').is(':checked') ? 1 : 0,
		'header_name': $('#fo_header_name').val(),
		'header_value': $('#fo_header_value').val(),
		'latency_limit': $('#fo_latency_limit').val(),
		'notification_days': $('#fo_notification_days').val(),
		'ping_timeout': $('#fo_ping_timeout').val(),
		'http_request_type': $('#http_request_type').val(),
	}, function(response) {
			if (!response.status) {
				var escapedMessage = $('<div>').text(response.message).html();
				escapedMessage = escapedMessage.replace(/&lt;a/, '<a').replace(/&lt;\/a&gt;/, '</a>').replace(/&gt;/, '>');
				
				showPopupMessage(escapedMessage);
			} else {
				userData();
				window.location.href = '/monitoring-records/record/' + response.id + '/';
			}
	}, 'json');
	return false;
}

function dashboard_monitoringChangeType () {
	var foType = parseInt($('#fo_check_type').val());
	$('.monitoringType').css('display', 'none');
	$('.monitoringType'+ foType).css('display', '');
	$('.monitoringTypeNot').css('display', '');
	$('.monitoringTypeNot'+ foType).css('display', 'none');
		
	fixPopupPosition('#cloudnspop');
}

function dashboard_monitoringCustomHeaderFileds () {
	if ($('#fo_header').is(':checked')) {
		$('.fo-header-fields').css('display', '');
		fixPopupPosition('#cloudnspop');
	} else {
		$('.fo-header-fields').css('display', 'none');
	}
}

function dashboard_monitoringSslSelfSigned () {
	if ($('#fo_self_cacert').is(':checked')) {
		$('.fo-self-cacert').css('display', '');
		fixPopupPosition('#cloudnspop');
	} else {
		$('.fo-self-cacert').css('display', 'none');
	}
}

function monitoringRegionDisclamer () {
	$('#region_location_disclamer').css('display', 'none');
	if ($.isNumeric($('#fo_monitoring_region').val())) {
		$('#region_location_disclamer').css('display', 'block');
	}
}

function monitoring_log (record_id, page, select, type, sortBy) {
	if (typeof page === 'undefined') {
		page = 1;
	}
	
	var value = '';
	if (select !== '') {
		value = $(select).val();
		sortBy = sortBy + '&' + type + '=' + value;
	}
	insideCloudPage('fo_monitoring_table', 'monitoring-records', '&show=monitoring-log&record_id=' + record_id + '&page=' + page + sortBy);
	
	return false;
}

function monitoring_uptime_log (record_id, page) {
	if (typeof page === 'undefined') {
		page = 1;
	}
	insideCloudPage('monitoring_uptime_table', 'monitoring-records', '&show=monitoring-uptime-log&record_id='+ record_id +'&page='+page);
	return false;
}

function monitoring_recordModify (record_id) {
	$.post(AJAXACTIONS_URL + '?action=monitoring-records', {
		'type': 'modify',
		'record_id': record_id,
		'check_type': $('#fo_check_type').val(),
		'monitoring_region': $('#fo_monitoring_region').val(),
		'check_period': $('#fo_check_period').val(),
		'ip': $('#fo_ip').val(),
		'name': $('#fo_name').val(),
		'http_host': $('#fo_http_host').val(),
		'http_port': $('#fo_http_port').val(),
		'http_path': $('#fo_http_path').val(),
		'http_content': $('#fo_http_content').val(),
		'http_status_code': $('#fo_http_status_code').val(),
		'http_match_type': $('input[name=match_type]:checked').val(),
		'port': $('#fo_port').val(),
		'dns_host': $('#fo_dns_host').val(),
		'dns_type': $('#fo_dns_type').val(),
		'dns_response': $('#fo_dns_response').val(),
		'ssl_host': $('#fo_ssl_host').val(),
		'ssl_port': $('#fo_ssl_port').val(),
		'ssl_timeout': $('#fo_ssl_timeout').val(),
		'ssl_cacert': $('#fo_ssl_cacert').val(),
		'self_cacert': $('#fo_self_cacert').is(':checked') ? 1 : 0,
		'http_timeout': $('#fo_http_timeout').val(),
		'open_port': $('#monitoring_port_open').is(':checked') ? 1 : 0,
		'state': $('#monitoring_state_active').is(':checked') ? 1 : 0,
		'status_change_checks': $('#fo_status_change_checks').val(),
		'notification_subject': $('#fo_notification_subject').val(),
		'header': $('#fo_header').is(':checked') ? 1 : 0,
		'header_name': $('#fo_header_name').val(),
		'header_value': $('#fo_header_value').val(),
		'latency_limit': $('#fo_latency_limit').val(),
		'notification_days': $('#fo_notification_days').val(),
		'ping_timeout': $('#fo_ping_timeout').val(),
		'http_request_type': $('#http_request_type').val(),
	}, function(response) {
		if (typeof(response.action) !== 'undefined') {
			eval(response.action);
		} else {
			showPopupMessage(htmlspecialchars(response.message), function() {
				if (response.status == 1) {
					window.location.href = '/monitoring-records/record/' + record_id + '/';
				}
			});
		}
	}, 'json');
	return false;
}

function monitoring_deactivate(record_id, warning) {
	showConfirmation(warning, function () {
		$.post(AJAXACTIONS_URL + '?action=monitoring-records', {
			'type': 'deactivate',
			'record_id': record_id
		}, function (response) {
			if (typeof (response.action) !== 'undefined') {
				eval(response.action);
			} else {
				if (!response.status) {
					showPopupMessage(response.message);
				} else {
					showPopupMessage(response.message, function () {
						window.location = '/main/#dashboard-monitoring-records';
					});
				}
			}
		}, 'json');
		return false;
	});
}
function monitoring_changeNotificationsOption(formId) {
	var type = $('#'+ formId +' select#type').val();
	if (type == '1') {
		$('#'+ formId +' .emailInput').css('display', '');
		$('#'+ formId +' .webhookInput').css('display', 'none');
		$('#'+ formId +' .smsInput').css('display', 'none');
		$('#'+ formId +' .telegramInput').css('display', 'none');
		$('#'+ formId +' .discordInput').css('display', 'none');
	} else if (type == 2 || type == 3) {
		$('#'+ formId +' .webhookInput').css('display', '');
		$('#'+ formId +' .emailInput').css('display', 'none');
		$('#'+ formId +' .smsInput').css('display', 'none');
		$('#'+ formId +' .telegramInput').css('display', 'none');
		$('#'+ formId +' .discordInput').css('display', 'none');
		var placeholder = 'up';
		if (type == 3) {
			placeholder = 'down';
		}
		$('#'+ formId +' #url').attr('placeholder', 'http://example.com?content='+placeholder);
	} else if (type == 4) {
		$('#'+ formId +' .webhookInput').css('display', 'none');
		$('#'+ formId +' .emailInput').css('display', 'none');
		$('#'+ formId +' .smsInput').css('display', '');
		$('#'+ formId +' .telegramInput').css('display', 'none');
		$('#'+ formId +' .discordInput').css('display', 'none');
	} else if (type == 5) {
		$('#'+ formId +' .webhookInput').css('display', 'none');
		$('#'+ formId +' .emailInput').css('display', 'none');
		$('#'+ formId +' .smsInput').css('display', 'none');
		$('#'+ formId +' .discordInput').css('display', 'none');
		$('#'+ formId +' .telegramInput').css('display', 'flex');
	} else {
		$('#'+ formId +' .webhookInput').css('display', 'none');
		$('#'+ formId +' .emailInput').css('display', 'none');
		$('#'+ formId +' .smsInput').css('display', 'none');
		$('#'+ formId +' .telegramInput').css('display', 'none');
		$('#'+ formId +' .discordInput').css('display', 'flex');
	}
}

function monitoring_showNotifications (record_id, page) {
	if (typeof page === 'undefined') {
		page = 1;
	}
	
	showPopup("monitoring-records", "&show=notifications&record=" + record_id + "&page=" + page);
	return false;
}

function monitoring_showNotificationsTable (record_id, page) {
	if (typeof page === 'undefined') {
		page = 1;
	}
	insideCloudPage("notifications", "monitoring-records", "&show=notifications-table&record=" + record_id + "&page=" + page);
	return false;
}

function monitoring_createNotification (record_id) {
	var type = $('#type').val();
	var code = '';
	var value = '';
	var id = '';
	if (type == '1') {
		value = $('#email').val();
	} else if (type == 2 || type == 3) {
		value = $('#url').val();
	} else if (type == 4) {
		code = $('#telnocc').val();
		value = $('#telno').val();
	} else if (type == 5) {
		value = $('#message').val();
		code = $('#botToken').val();
		id = $('#chatID').val();
	} else {
		value = $('#discordMessage').val();
		code = $('#discordToken').val();
		id = $('#discordChatID').val();
	}
	
	$.post(AJAXACTIONS_URL + '?action=monitoring-records', {
		'type': 'create-notification',
		'record_id': record_id,
		'nType': type,
		'code': code,
		'value': value,
		'id': id
	}, function(response) {
		if (!response.status) {
			showPopupMessage(response.message);
		} else {
			showPopupMessage(response.message);
			monitoring_showNotifications(record_id);
		}
	}, 'json');
}

function monitoring_deleteNotification (id, record_id, page, warning) {
	showConfirmation(warning, function () {
		$.post(AJAXACTIONS_URL + '?action=monitoring-records', {
			'type': 'delete-notification',
			'record_id': record_id,
			'id': id
		}, function(response) {
			if (!response.status) {
				showPopupMessage(response.message);
			} else {
				monitoring_showNotifications(record_id, page);
			}
		}, 'json');
	});
}

function monitoring_calcSmsPrice () {
	$.post(AJAXACTIONS_URL + '?action=monitoring-records', {
		'type': 'calc-sms-price',
		'code': $('#telnocc').val(),
		'number': $('#telno').val()
	}, function(response) {
		if (response.status == 0) {
			showPopupMessage(response.message);
		} else {
			$('#calcPriceLink').css('display', 'none')
			$('#priceText').html(response.message);
		}
	}, 'json');
}

function monitoring_toggleSmsPrice () {
	$('#calcPriceLink').css('display', '')
	$('#priceText').html('');
}

/* ********************* */
/*       DOMAINS         */
/* ********************* */
function domains_toggie(header, show, domain) {

	$('.managerBox').css('display', 'none');

	if ($('#' + show).css('display') == 'block') {
		$(header).css('color', '#000');
		$('#' + show).hide();
		return true;
	} else if ($('#' + show).html() == '') {
		insideCloudPage(show, 'domainManage', {'show': show, 'domain': domain});
	}

	$('#' + show).show();

}

var blockDomainSaveContacts = false;
function domains_saveContacts(domain, type, fields) {
	if (blockDomainSaveContacts === true) {
		return false;
	}
	blockDomainSaveContacts = true;
	blockButton('button_contacts_' + type,'loading_contacts_' + type, 'inline-block');
	fields = eval('{' + fields + '}');

	var contacts = '';
	$.each(fields, function(index, value) {
		if (typeof($('#' + type + '_' + value).val()) == 'undefined') {
			field = '';
		} else {
			field = $('#' + type + '_' + value).val();
		}
		if (contacts != '') {
			contacts = contacts + ',';
		}
		contacts = contacts + "'" + addslashes(value) + "':" + '"' + addslashes(field) + '"';
	});
	contacts = eval('[{' + contacts + '}]');
	$('#loading_records_'+type).css('display', 'inline');
	var useForAll = $('#useForAllContactTypes').is(':checked') ? 1 : 0;
	$.post(AJAXACTIONS_URL + '?action=domainManage', {
		'action': 'setContacts',
		'domain': domain,
		'type': type,
		'contacts': contacts,
		'useForAllTypes': useForAll
	}, function(data) {
		blockDomainSaveContacts = false;
		unBlockButton('button_contacts_' + type,'loading_contacts_' + type);
		if (data.status == 0) {
			showPopupMessage(data.message);
			$('#loading_records_'+type).css('display', 'none');
		} else {
			if (useForAll == 0) {
				insideCloudPage('modifyContact-' + type, 'domainManage', '&show=getContactDetails&domain=' + domain + '&type=' + type + '&contacts=' + contacts);
			} else {
				insideCloudPage('contactDetails', 'domainManage', '&show=contactDetails&domain=' + htmlspecialchars(domain));
			}
			showPopupMessage(data.message);
		}
	}, 'json');
}

blockNameserversChange = false;
function domains_saveNameservers(domain, max_ns) {
	if (typeof(max_ns) == 'undefined') {
		max_ns = 4;
	}
	if (blockNameserversChange == true) {
		return false;
	}
	blockNameserversChange = true;
	blockButton('save_nameservers', 'save_nameservers_loading', 'block');
	var servers = {};
	for (i = 1; i <= max_ns; i++) {
		servers[i] = $('#ns_' + i).val();
		if (typeof($('#ns_ip_' + i).val()) != 'undefined' && $('#ns_ip_' + i).val() != '' && $('#ns_' + i).val() != '') {
			servers[i] += ' ' + $('#ns_ip_' + i).val();
		}
	}
	
	$.post(AJAXACTIONS_URL + '?action=domainManage', {
		'action': 'setNameservers',
		'domain': domain,
		'servers': servers
	}, function(data) {
		unBlockButton('save_nameservers', 'save_nameservers_loading', 'block');
		blockNameserversChange = false;
		if (data.status == 0) {
			showPopupMessage(data.message);
		} else {
			insideCloudPage('nameservers', 'domainManage', '&show=nameservers&domain=' + domain);
			showPopupMessage(data.message);
		}
	}, 'json');
}

blockCDNSmodify = {};
function domains_modifyChildNameserverIP(domain, cns, old_ip, new_ip, i) {
	// setting the unique block of the form to be false if is not set
	if (typeof(blockCDNSmodify[i]) == 'undefined') {
		blockCDNSmodify[i] = false;
	}
	// checking if it's set to true, 
	// which means the form is already submited and is waiting a response
	// so we block next submits
	if (blockCDNSmodify[i] == true) {
		return false;
	}
	// if it's not already blocked we block it
	blockCDNSmodify[i] = true;
	blockButton('button_cns_'+i, 'loading_cns_'+i, 'inline-block');
	
	$.post(AJAXACTIONS_URL + '?action=domainManage', {
		'action': 'modifyChildNameserverIP',
		'domain': domain,
		'cns': cns,
		'old_ip': old_ip,
		'new_ip': new_ip
	}, function(data) {
		// a response is received and we unblock the form and the button
		unBlockButton('button_cns_'+i, 'loading_cns_'+i);
		blockCDNSmodify[i] = false;
		if (data.status == 0) {
			showPopupMessage(data.message);
		} else {
			$('#form_' + i).attr('onSubmit', 'return false;');
			$('#ip_' + i).attr('value', ''+htmlspecialchars(new_ip)+'');
			$('#button_cns_' + i).attr('onclick', 'domains_modifyChildNameserverIP(\'' + domain + '\', \'' + cns + '\', \'' + new_ip + '\', $(\'#ip_' + i +'\').val(),  \''+ i + '\');');
			$('#button_deleting_cns_' + i).attr('onclick', 'domains_deleteChildNameserver(\'' + domain + '\', \'' + cns + '\', \'' + new_ip + '\', \'' + i + '\');');
			showPopupMessage(data.message);
		}
	}, 'json');
}
function domains_deleteChildNameserver(domain, cns, ip, i) {
	
	$('#deleting_cns_'+i).css('display', 'inline-block');
	$('#button_deleting_cns_'+i).css('display', 'none');
	var scroll = $(window).scrollTop();
	$.post(AJAXACTIONS_URL + '?action=domainManage', {
		'action': 'deleteChildNameserver',
		'domain': domain,
		'cns': cns,
		'ip': ip,
	}, function(data) {
		insideCloudPage('childNameservers', 'domainManage', '&show=childNameservers&domain=' + domain, function() {
			$(window).scrollTop(scroll);
		});
		showPopupMessage(data.message);
	}, 'json');
}

blockCDNSadd = false;
function domains_addChildNameserver(domain, host, ip) {
	if (blockCDNSadd == true) {
		return false;
	}
	blockCDNSadd = true;
	blockButton('button_adding_cns', 'adding_cns', 'block');
	$.post(AJAXACTIONS_URL + '?action=domainManage', {
		'action': 'addChildNameserver',
		'domain': domain,
		'host': host,
		'ip': ip,
	}, function(data) {
		unBlockButton('button_adding_cns', 'adding_cns', 'block');
		blockCDNSadd = false;
		if (data.status == 0) {
			showPopupMessage(data.message);
		} else {
			insideCloudPage('childNameservers', 'domainManage', '&show=childNameservers&domain=' + domain);
			showPopupMessage(data.message);
		}
	}, 'json');
}


function domains_enableTransferProtection (domain) {
	$('#changing').css('display', 'inline-block');
	$('#button_transfer').css('display', 'none');
	$.post(AJAXACTIONS_URL + '?action=domainManage', {
		'action': 'enableTransferProtection',
		'domain': domain
	}, function(response) {
		$('#changing').css('display', 'none');
		$('#button_transfer').css('display', 'inline-block');
		if (response.status == 0) {
			showPopupMessage(response.message);
			return false;
		}
		insideCloudPage('transferProtection', 'domainManage', '&show=transferProtection&domain=' + domain);
	}, 'json');
}
function domains_disableTransferProtection (domain, warning) {
	showConfirmation(warning, function () {
		$('#changing').css('display', 'inline-block');
		$('#button_transfer').css('display', 'none');
		$.post(AJAXACTIONS_URL + '?action=domainManage', {
			'action': 'disableTransferProtection',
			'domain': domain
		}, function(response) {
			if (response.status == 0) {
				showPopupMessage(response.message);
				return false;
			}
			insideCloudPage('transferProtection', 'domainManage', '&show=transferProtection&domain=' + domain);
		} , 'json');
	});
}

function domains_sendTransferCode (domain) {
	$('#code_sending').css('display', 'inline-block');
	$('#button_code').css('display', 'none');
	$.post(AJAXACTIONS_URL + '?action=domainManage', {
		'action': 'sendTransferCode',
		'domain': domain
	}, function(response) {
		$('#code_sending').css('display', 'none');
		$('#button_code').css('display', 'inline');
		showPopupMessage(response.message);
	}, 'json');
}

function domains_enablePrivacyProtection (domain) {
	$('#enable').css('display', 'inline');
	$('#enable_button').css('display', 'none');
	$.post(AJAXACTIONS_URL + '?action=domainManage', {
		'action': 'enablePrivacyProtection',
		'domain': domain
	}, function(response) {
		$('#enable').css('display', 'none');
		$('#enable_button').css('display', 'inline');
		if (response.status == 0) {
			showPopupMessage(response.message);
			return false;
		}
		insideCloudPage('privacyProtection', 'domainManage', '&show=privacyProtection&domain='+ domain);
	}, 'json');
}
function domains_disablePrivacyProtection (domain) {
	$('#disable').css('display', 'inline-block');
	$('#disable_button').css('display', 'none');
	$.post(AJAXACTIONS_URL + '?action=domainManage', {
		'action': 'disablePrivacyProtection',
		'domain': domain
	}, function(response) {
		$('#disable').css('display', 'none');
		$('#disable_button').css('display', 'inline');
		insideCloudPage('privacyProtection', 'domainManage', '&show=privacyProtection&domain='+ domain);
	}, 'json');
}

function domains_deleteDNSZone (domain, zone_id) {
	$('#delete').css('display', 'inline');
	$.post(AJAXACTIONS_URL + '?action=domainManage', {
		'action': 'dnsZoneDelete',
		'domain': domain,
		'zone_id': zone_id
	}, function(response) {
		insideCloudPage('dnsZone', 'domainManage', '&show=dnsZone&domain='+ domain);
	}, 'json');
}

var BLOCK_ADD_DNSSEC_BUTTON = false;
function domains_addDNSSECRecords (domain) {
	if (BLOCK_ADD_DNSSEC_BUTTON == true) {
		return false;
	}
	BLOCK_ADD_DNSSEC_BUTTON = true;
	blockButton('save_dnssec', 'loading_save_dnssec', 'block');
	$.post(AJAXACTIONS_URL + '?action=domainManage', {
		'action': 'addDNSSECRecords',
		'domain': domain,
		'records': $('#dnssecRecords').val()
	}, function(response) {
		unBlockButton('save_dnssec', 'loading_save_dnssec', 'block');
		BLOCK_ADD_DNSSEC_BUTTON = false;
		
		showPopupMessage(response.message, function () {
			$('#popup-message .popup-content').removeClass('wb-ba')
		});
			
		if (response.status == 1) {
			insideCloudPage('dnssec', 'domainManage', '&show=dnssec&domain='+ domain);
		}
	}, 'json');
}

var BLOCK_DELETE_DNSSEC_BUTTON = false;
function domains_deleteDnssec (domain, record, i) {
	if (BLOCK_DELETE_DNSSEC_BUTTON == true) {
		return false;
	}
	BLOCK_DELETE_DNSSEC_BUTTON = true;
	blockButton('delete_dnssec_' + i, 'loading_delete_dnssec_' + i, 'inline');
	var scroll = $(window).scrollTop();
	$.post(AJAXACTIONS_URL + '?action=domainManage', {
		'action': 'deleteDNSSECRecord',
		'domain': domain,
		'record': record
	}, function(response) {
		unBlockButton('delete_dnssec_' + i, 'loading_delete_dnssec_' + i, 'inline');
		BLOCK_DELETE_DNSSEC_BUTTON = false;
		showPopupMessage(response.message);
		if (response.status == 1) {
			insideCloudPage('dnssec', 'domainManage', '&show=dnssec&domain='+ domain, function () {
				$(window).scrollTop(scroll);
			});
		}
	}, 'json');
}

function domains_restartTransfer(domain, max_ns, page, sortby) {
	$('.tipsy').remove();
        var servers = {};
	for (i = 1; i <= max_ns; i++) { 
		servers[i] = $('#ns_' + i).val();

	}
	$.post(AJAXACTIONS_URL + '?action=domainManage', {
		'action': 'restartDomainTransfer',
		'domain': domain,
		'transferCode': $('#transferCode').val(),
		'form': $('#domainTransferAdditionalData').serialize(),
		'servers': servers,
		'submitForm': $('#submitForm').val(),
		'page': page,
		'sortby': sortby
	}, function(response) {
		showPopupMessage(response.message, function(){
			$('.tipsy').remove();
		});
		if (response.status == 1) {
			insideCloudPage('dashboard-domains', 'main', '&show=domains' + sortby + '&page=' + page);
		}
	}, 'json');
	return false;
}

function domains_changeOwnership (domain, confirmText) {
	confirmText = confirmText.replace('*mail*', $('#transfer_to').val());
	showConfirmation(confirmText, function () {
		var newOwner = encodeURIComponent($('#transfer_to').val());
		var customerID = htmlspecialchars($('#customer_id').val());

		$.post(AJAXACTIONS_URL + '?action=domainManage', {
			'action': 'changeOwnership',
			'newOwner': newOwner,
			'domain': domain,
			'customerID' : customerID
		}, function(response) {
			if (response.status == 0) {
				if (typeof(response.message) != 'undefined') {
					showPopupMessage(response.message);
				}
			} else {
				window.location = '/main/domain-account-changed/' + domain + '/';
			}
		}, 'json');
	});
}

function domains_resendIrtpMails (domain, warning) {
	showConfirmation(warning, function () {
		$.post(AJAXACTIONS_URL + '?action=domainManage', {
			'action': 'resendIrtpMails',
			'domain': domain
		}, function(response) {
			showPopupMessage(response.message, function() {
				window.location = '/domainManage/domain/' + domain + '/page/contactDetails/';
			});
		}, 'json');
	});
}

/* ********************* */
/* DOMAIN REGISTRATIONS  */
/* ********************* */
function domain_showSingleRegistration () {
	$('.popup-content .overview').removeClass('bulk-domains');
	if ($('#singleDomainRegistration').hasClass('active')) {
		return false;
	}
	
	$('.single-domain-registration').addClass(" active");
	$('.bulk-domain-registration').removeClass("active");
	$('.bulk-domain-check').removeClass("focus");
	$('.single-domain-check').addClass(" focus");
	
	fixPopupPosition('#cloudnspop');
}
function domain_showBulkRegistration () {
	$('.popup-content .overview').addClass('bulk-domains');
	
	if ($('#bulkDomainRegistration').hasClass('active')) {
		return false;
	}
	
	$('.bulk-domain-registration').addClass("active");
	$('.single-domain-registration').removeClass("active");
	$('.single-domain-check').removeClass("focus");
	$('.bulk-domain-check').addClass("focus");
	
	if ($('#domainNames').val() == '') {
		$('#domainNames').val($('#singleDomainRegistrationName').val());
	}
	
	fixPopupPosition('#cloudnspop', true, true);
}

function domain_singleCheck () {
	insideCloudPage('domainSingleRegistrationResult', 'domainRegister', {'show':'checkSingleDomain', 'name':$('#singleDomainRegistrationName').val(), 'tld':$('#singleDomainRegistrationTld').val()});
	return false;
}

function domain_frRegistrantChange(formId) {
	var type = $('#'+ formId +' select.registrantType').val();
	$('#'+ formId +' .frFields').css('display', 'none');
	$('#'+ formId +' .frFields.'+type).css('display', '');
}

function domain_comauRegistrantChange(formId) {
	var type = $('#'+ formId +' select.registrantType').val();
	$('#'+ formId +' .comauFields').css('display', 'none');
	$('#'+ formId +' .comauFields.'+type).css('display', '');
}

function domain_auRegistrantChange(formId) {
	var type = $('#'+ formId +' select.registrantType').val();
	$('#'+ formId +' .auFields.COMPANY').css('display', 'none');
	
	if (type == 'Company' || type == 'Sole Trader' || type == 'Trademark Owner' || type == 'Registered Business') {
		$('#'+ formId +' .auFields.COMPANY').css('display', '');
		$('#registrantType').html(__('registrant_id_number'));
	} else {
		$('#'+ formId +' .auFields.COMPANY').css('display', 'none');
		$('#registrantType').html('Australian ID Number');
	}
}

function domain_ruRegistrantChange(formId) {
	var type = $('#'+ formId +' select.registrantType').val();
	$('#'+ formId +' .ruFields').css('display', 'none');
	$('#'+ formId +' .ruFields.'+type).css('display', '');
	if (type == 'ORG') {
		var country = $('#'+ formId +' select#country').val();
		if (country == 'RU') {
			$('#'+ formId +' .ruFields.forRuCompany').css('display', '');
		}
	}
}

function domain_itRegistrantChange(formId) {
	var type = $('#'+ formId +' select.registrantType').val();
	$('#'+ formId +' .itTypeFields').css('display', 'none');
	if (type == '2' || type == '7') {
		$('#'+ formId +' .itTypeFields').css('display', '');
	}
}

function domain_nycRegistrantChange(formId) {
	$('#'+ formId +' #city').prop('readonly', 'readonly');
	$('#'+ formId +' #state').prop('readonly', 'readonly');
}

function domain_berlinRegistrantChange(formId) {
	$('#'+ formId +' #city').prop('readonly', 'readonly');
}

function domain_roRegistrantChange(formId) {
	$('#'+ formId +' .forRoCompany').css('display', 'none');
	$('#'+ formId +' .forRo').css('display', 'none');
	$('#'+ formId +' .roFields').css('display', 'none');
	var country = $('#'+ formId +' select#country').val();
	var type = $('#'+ formId +' select.registrantType').val();
	if (country == 'RO') {
		$('#'+ formId +' .forRo').css('display', '');
		if (type == 'c') {
			$('#'+ formId +' .forRoCompany').css('display', '');
		}
	}
	if (type == 'c') {
		$('#'+ formId +' .roFields').css('display', '');
	}
}

function domain_cnRegistrantChange (formId) {
	$('#'+ formId +' .cnFields').css('display', '');
}

function domain_srlRegistrantChange (formId) {
	$('#'+ formId +' .srlFields').css('display', '');
}

function domain_fiRegistrantChange(formId) {
	var type = $('#'+ formId +' select.registrantType').val();
	var country = $('#'+ formId +' select#country').val();
	
	if (type == 'ORG') {
		if (country == 'FI') {
			$('#registrantType').html(__('fi_company_number'));
		} else {
			$('#registrantType').html(__('company_registration_number'));
		}
		
		$('#registrantTypeTooltip').css('display', 'none');
		$('#registrantTypeInput').attr('placeholder', '');
		$('#'+ formId +' .fiFields').css('display', '');
	} else {
		$('#'+ formId +' .fiFields').css('display', 'none');
		if (country == 'FI') {
			$('#registrantTypeTooltip').css('display', 'none');
			$('#registrantTypeInput').attr('placeholder', '');
			$('#registrantType').html(__('hetu_number') + ':');
		} else {
			$('#registrantType').html(__('birth_date') + ':');
			$('#registrantTypeInput').attr('placeholder', 'YYYY-MM-DD');
			$('#registrantTypeTooltip').css('display', 'block');
		}
	}
}

function domain_hkRegistrantChange(formId) {
	var type = $('#'+ formId +' select.registrantType').val();
	$('#registrantType').html(__('personal_id_number') + ':');
	$('#'+ formId +' .hkFields').css('display', 'none');
	
	if (type != 'IND' && type != '') {
		$('#'+ formId +' .hkFields').css('display', '');
		$('#registrantType').html(__('company_registration_number'));
	}
}

function domain_cyRegistrantChange(formId) {
	var type = $('#'+ formId +' select.registrantType').val();
	$('#registrantType').html(__('personal_id_number') + ':');
	$('#'+ formId +' .hkFields').css('display', 'none');

	if (type === 'ORG') {
		$('#'+ formId +' .hkFields').css('display', '');
		$('#'+ formId +' .indType').css('display', 'none');
		$('#registrantType').html(__('company_registration_number'));
	} else {
		$('#'+ formId +' .indType').css('display', '');
	}
}

function domain_combrRegistrantChange(formId) {
	var type = $('#' + formId + ' select.registrantType').val();
	$('#' + formId + ' .combrFields').css('display', 'none');
	
	if (type === 'org') {
		$('#' + formId + ' .combrFields').css('display', '');
	}
}

function domain_skRegistrantChange(formId) {
	var type = $('#' + formId + ' input[name="contacts[company]"]').val();
	var label = $('label[for=""]');

	if (type.trim() !== '') {
		label.text(label.data('original-label') + ' *');
	} else {
		label.text(label.data('original-label'));
	}
}

function changeCodeType(formId) {
    var companyType = $('#' + formId + ' input[name="contacts[company]"]').val();
    var companyLabel = $('label[for="company"]');

    var codeType = $('#' + formId + ' input[name="additional_data[code]"]').val();
    var codeLabel = $('label[for=""]');
    
    if (companyType.trim() !== '' || codeType.trim() !== '') {
        companyLabel.text(companyLabel.data('original-label') + ' *');
        codeLabel.text(codeLabel.data('original-label') + ' *');
    } else {
        companyLabel.text(companyLabel.data('original-label'));
        codeLabel.text(codeLabel.data('original-label'));
    }
}

function domain_nuRegistrantChange(formId) {
	var country = $('#'+ formId +' select#country').val();
	var type = $('#'+ formId +' select.registrantType').val();
	const euCountries = ['BG', 'AT', 'BE', 'HR', 'CY', 'CZ', 'DK', 'EE', 'FI', 'FR', 'MC', 'DE', 'HU', 'IE', 'IT', 'LV', 'LT', 'LU', 'MT', 'NL', 'PL', 'PT', 'RO', 'SK', 'SI', 'ES', 'SE', 'IM', 'GR'];
	
	if (type != 'IND') {
		$('#'+ formId +' .nuFields').css('display', '');
		$('#registrantType').html(__('company_registration_number') + ':');
		
		if (euCountries.includes(country)) {
			$('#'+ formId +' .nuVatNumber').css('display', 'table-row');
		} else {
			$('#'+ formId +' .nuVatNumber').css('display', 'none');
		}
	} else {
		$('#'+ formId +' .nuVatNumber').css('display', 'none');
		$('#'+ formId +' .nuFields').css('display', 'none');
		$('#registrantType').html(__('personal_id_number') + ':');
	}
}

function domain_hrRegistrantChange(formId) {
	var country = $('#'+ formId +' select#country').val();
	$('#registrantType').html(__('vat_number') + ':');
	$('#'+ formId +' .hr-eu-reg').css('display', 'table-row');
	$('#'+ formId +' .hrFields').css('display', '');
	
	if (country == 'HR') {
		$('#registrantType').html(__('oib_number') + ':');
		$('#'+ formId +' .hr-eu-reg').css('display', 'none');
		$('#registrantTypeSelect').val('');
		$('#'+ formId +' .hrFields').css('display', 'none');
	}
}

function domain_huRegistrantChange(formId) {
	var type = $('#'+ formId +' select.registrantType').val();
	$('#'+ formId +' .huIdNumber').css('display', 'table-row');
	$('#'+ formId +' .huVatNumber').css('display', 'none');
	$('#'+ formId +' .huFields').css('display', 'none');
	
	if (type != 'IND' && type != '') {
		$('#'+ formId +' .huVatNumber').css('display', 'table-row');
		$('#'+ formId +' .huIdNumber').css('display', 'none');
		$('#'+ formId +' .huFields').css('display', '');
	}
}

function domain_mdRegistrantChange(formId) {
	var type = $('#'+ formId +' select.registrantType').val();
	$('#'+ formId +' .mdIndividual').css('display', 'table-row');
	$('#'+ formId +' .mdFields').css('display', 'none');
	$('#'+ formId +' .LERM').css('display', 'none');
	$('#'+ formId +' .LEREU').css('display', 'none');
	var companyNumberLabel = $('#' + formId + ' .vatNumber .s-t');
	if (type === 'IND') {
		$('#'+ formId +' .mdIndividual').css('display', 'table-row');
		$('#'+ formId +' .mdFields').css('display', 'none');
		$('#'+ formId +' .LERM').css('display', 'none');
		$('#'+ formId +' .vatNumber').css('display', 'none');
		$('#'+ formId +' .LEROC').css('display', 'none');
	} else if (type === "LERM") {
		$('#'+ formId +' .mdIndividual').css('display', 'none');
		$('#'+ formId +' .mdFields').css('display', '');
		$('#'+ formId +' .LERM').css('display', '');
		$('#'+ formId +' .vatNumber').css('display', 'none');
	} else if (type === "LEREU") {
		$('#'+ formId +' .mdIndividual').css('display', 'none');
		$('#'+ formId +' .mdFields').css('display', '');
		$('#'+ formId +' .LERM').css('display', 'none');
		$('#'+ formId +' .vatNumber').css('display', '');
		companyNumberLabel.text('Vat Number:');
	} else if (type === 'LEROC') {
		$('#'+ formId +' .mdIndividual').css('display', 'none');
		$('#'+ formId +' .mdFields').css('display', '');
		$('#'+ formId +' .LERM').css('display', 'none');
		$('#'+ formId +' .vatNumber').css('display', '');
		companyNumberLabel.text('Company Identification Number:');
	}
}

function domain_byRegistrantChange(formId) {
	var type = $('#'+ formId +' select.registrantType').val();
	$('#'+ formId +' .byFields').css('display', 'none');
	$('#'+ formId +' .byFields.'+type).css('display', '');
	if (type == 'ORG') {
		var country = $('#'+ formId +' select#country').val();
		if (country == 'BY') {
			$('#'+ formId +' .byFields.forByCompany').css('display', '');
		} else {
			$('#'+ formId +' .byFields').css('display', 'none');
			$('#'+ formId +' .byFields.'+type+'.COMPANY').css('display', '');
		}
	}
}

function domain_trRegistrantChange(formId) {
	var type = $('#'+ formId +' select.registrantType').val();
	$('#'+ formId +' .trFields').css('display', 'none');
	
	switch (type) {
		case '1':
			$('#registrantType').html(__('info_tr_tld_citizen'));
                        $('#registrantTypeId').html(__('registrant_id_number'));
                        $('#'+ formId +' .trFields.INDIVIDUAL').css('display', '');
			break;
		case '2':
			$('#registrantType').html(__('info_tr_tld_company'));
                        $('#registrantTypeId').html(__('company_registration_number'));
			$('#'+ formId +' .trFields.COMPANY').css('display', '');
			break;
		case '3':
			$('#registrantType').html(__('info_tr_tld_trademark'));
			$('#'+ formId +' .trFields.TRADEMARK.TM').css('display', '');
			break;
		case '4':
			$('#registrantType').html(__('info_tr_tld_foreign_company'));
                        $('#registrantTypeId').html(__('company_registration_number'));
                        $('#'+ formId +' .trFields.COMPANY').css('display', '');
			$('#'+ formId +' .trFields.ORG').css('display', '');
			break;
		default:
	}
}

function domain_alRegistrantChange(formId) {
	var type = $('#'+ formId +' select.registrantType').val();
	var type_id = $('#'+ formId +' select.registrantTypeId').val();
	var country = $('#'+ formId +' select#country').val();
	
	$('#'+ formId +' .alFields').css('display', 'none');
	
	if (type == 'IND') {
		$('#'+ formId +' .alFields.idType').css('display', '');
		if (type_id == 1) {
			$('#registrantTypeId').html(__('id_card_number') + ':');
		} else {
			$('#registrantTypeId').html(__('passport_number') + ':');
		}
	} else {
		$('#'+ formId +' .alFields.COMPANY').css('display', '');
		if (country == 'AL') {
			$('#'+ formId +' .alFields.idType').css('display', '');
			$('#'+ formId +' .alFields.VAT').css('display', '');
			if (type_id == 1) {
				$('#registrantTypeId').html(__('id_card_number') + ':');
			} else {
				$('#registrantTypeId').html(__('passport_number') + ':');
			}
		} else {
			var euCountries = ['BG', 'AT', 'BE', 'HR', 'CY', 'CZ', 'DK', 'EE', 'FI', 'FR', 'MC', 'DE', 'HU', 'IE', 'IT', 'LV', 'LT', 'LU', 'MT', 'NL', 'PL', 'PT', 'RO', 'SK', 'SI', 'ES', 'SE', 'IM', 'GR'];
			$('#'+ formId +' .alFields.companyRegNumber').css('display', '');
			if (euCountries.includes(country)) {
				$('#'+ formId +' .alFields.VAT').css('display', '');
			} else {
				$('#'+ formId +' .alFields.idType').css('display', '');
				if (type_id == 1) {
					$('#registrantTypeId').html(__('id_card_number') + ':');
				} else {
					$('#registrantTypeId').html(__('passport_number') + ':');
				}
			}
		}
	}
}

function domain_comalRegistrantChange(formId) {
	var type = $('#' + formId + ' select.registrantType').val();
	var type_id = $('#' + formId + ' select.registrantTypeId').val();

	$('#' + formId + ' .alFields').css('display', 'none');

	$('#' + formId + ' .alFields.idType').css('display', '');
	if (type_id == 1) {
		$('#registrantTypeId').html(__('id_card_number') + ':');
	} else {
		$('#registrantTypeId').html(__('passport_number') + ':');
	}

	$('#' + formId + ' .alFields.COMPANY').css('display', '');
	$('#' + formId + ' .alFields.VAT').css('display', '');
}

function domain_vnRegistrantChange(formId) {
	var type = $('#'+ formId +' select.registrantType').val();
	
	$('#'+ formId +' .vnFields').css('display', 'none');
	
	if (type == 'IND') {
		$('#'+ formId +' .vnFields.indType').css('display', '');
		$('#registrantTypeId').html(__('id_card_number') + ':');
	} else {
		$('#'+ formId +' .vnFields.COMPANY').css('display', '');
		$('#registrantTypeId').html(__('company_registration_number') + ':');
	}
}

function domain_sgRegistrantChange(formId) {
	var type = $('#'+ formId +' select.registrantType').val();
	$('#'+ formId +' .sgFields').css('display', 'none');
	
	if (type == 'IND') {
		$('#'+ formId +' .sgFields.INDIVIDUAL').css('display', '');
	} else if (type == 'ORG') {
		$('#'+ formId +' .sgFields.COMPANY').css('display', '');
	} else {
		$('#'+ formId +' .sgFields.COMPANY').css('display', '');
	}
}

function domain_rsRegistrantChange(formId) {
	var type = $('#'+ formId +' select.registrantType').val();
	$('#'+ formId +' .rsFields').css('display', 'none');
	
	if (type == 'ORG') {
		$('#'+ formId +' .rsFields.COMPANY').css('display', '');
	}
}

function domain_mcRegistrantChange(formId) {
	var type = $('#'+ formId +' select.registrantType').val();
	$('#'+ formId +' .mcFields').css('display', 'none');
	
	if (type == 'ORG') {
		$('#'+ formId +' .mcFields.COMPANY').css('display', '');
	} else {
		$('#'+ formId +' .mcFields.INDIVIDUAL').css('display', '');
	}
}

function domain_bgRegistrantChange(formId) {
	$('#'+ formId +' .bgFields.COMPANY').css('display', '');
}

function domain_krRegistrantChange(formId) {
	var type = $('#'+ formId +' select.registrantType').val();
	$('#'+ formId +' .krFields.COMPANY').css('display', 'none');
	
	if (type == 'ORG') {
		$('#'+ formId +' .krFields.COMPANY').css('display', '');
	}
}

function domain_swissRegistrantChange(formId) {
	$('#'+ formId +' .swissFields').css('display', '');
}

function domain_madridRegistrantChange(formId) {
	$('#'+ formId +' .madridFields').css('display', '');
}

function domain_radioRegistrantChange(formId) {
	$('#'+ formId +' .radioFields').css('display', '');
}

function domain_gnRegistrantChange(formId) {
	$('#'+ formId +' .gnFields').css('display', '');
}

function domain_cozaRegistrantChange(formId) {
	$('#' + formId + ' .cozaFields').css('display', '');
}

function domain_djRegistrantChange(formId) {
	$('#'+ formId +' .djFields').css('display', '');
}

function domain_ltdukRegistrantChange(formId) {
	$('#'+ formId +' .ltdukFields').css('display', '');
}

var BLOCK_ADD_TO_CART = false;
function domain_addRegisrationToCart (name, tld, additionalParam, max_ns) {
	if (BLOCK_ADD_TO_CART == true) {
		return false;
	}
	blockButton('single_register_button', 'single_register_loading', 'inline-block');
	BLOCK_ADD_TO_CART = true;
        $('.tipsy').remove();
	var servers = {};
	for (i = 1; i <= max_ns; i++) { 
		servers[i] = $('#ns_' + i).val();

	}
	$.post(AJAXACTIONS_URL + '?action=cart&nocache='+ (new Date).getTime(), {
		'type': 'addDomainRegistration',
		'name': name,
		'tld': tld,
		'period': $('#domainRegisterPeriod').val(),
		'form': $('#domainRegisterAdditionalData').serialize(),
		'jsCallback': 'domain_addRegisrationToCart',
		'servers': servers
	}, function (response) {
		unBlockButton('single_register_button', 'single_register_loading');
		BLOCK_ADD_TO_CART = false;
		if (response.status) {
			$('#popup-message .popup-wraper').addClass('registrationAddedToCart');
			
			showPopupMessage(response.message, function () {
				$('#popup-message .popup-wraper').removeClass('registrationAddedToCart');
			});
			$('#domainSingleRegistrationResult').css('display', 'none');
			$('#singleDomainRegistrationName').val('');
			updateCart();
		} else {
			showPopupMessage(response.message, function () {
                                $('.tipsy').remove();
			});
		}
	}, 'json');
	return false;
}

var BLOCK_ADD_BULK_TO_CART = false;
function domain_addBulkRegisrationToCart (name, tld, requestId, max_ns) {
	if (BLOCK_ADD_BULK_TO_CART == true) {
		return false;
	}
	blockButton('bulk_register_button' + requestId, 'bulk_register_loading' + requestId, 'inline-block');
	BLOCK_ADD_BULK_TO_CART = true;
        $('.tipsy').remove();
	var servers = {};
	for (i = 1; i <= max_ns; i++) { 
		servers[i] = $('#ns_' + i).val();

	}
	var period = $('#bulkDomainPeriod'+requestId).val();
	$.post(AJAXACTIONS_URL + '?action=cart&nocache='+ (new Date).getTime(), {
		'type': 'addDomainRegistration',
		'name': name,
		'tld': tld,
		'period': period,
		'form': $('#domainRegisterAdditionalData').serialize(),
		'jsCallback': 'domain_addBulkRegisrationToCart',
		'jsAdditionalParam': requestId,
		'servers': servers
	}, function (response) {
		unBlockButton('bulk_register_button' + requestId, 'bulk_register_loading' + requestId);
		BLOCK_ADD_BULK_TO_CART = false;
		showPopupMessage(response.message, function () {
                        $('.tipsy').remove();
		});
		if (response.status) {
			$('#bulkDomainResult'+requestId+' td:nth-child(2)').html('<input type="button" onclick="window.location.href=\'/order/step/1/\';" class="button" value="'+response.continue_to_cart+' &raquo;" />');
			setTimeout(function () {
				$('#bulk_register_button'+requestId).hide();
			}, 1000);
			$('#bulkDomainPeriod'+requestId).hide();
			$('#bulk_checkout_button'+requestId).css('display', 'inline');
		}
		updateCart();
	}, 'json');
	return false;
}
var DOMAIN_BULK_CHECK_COUNT = 0;
var DOMAIN_BULK_CHECK_RESPONSE = 0;
var DOMAIN_BULK_CHECK_WAIT = 0;
function domain_bulkCheck() {
	$('#domainSearchResults ul').html('');

	var namesCheck = $('#domainNames').val().trim();
	if (!namesCheck) {
		return showPopupMessage(__('bulk_domain_name_missing'));
	}
	var names = namesCheck.split("\n");
	
	$.each(names, function (index, name) {
		if (!name) {
			return;
		}
		$.each($('input[name=tld]'), function(index, element) {
			if ($(element).is(':checked') === true) {
				DOMAIN_BULK_CHECK_COUNT++;
				var tld = $(element).val();
				$('#domainSearchResults').css('display', 'block');
				$('#domainSearchResults ul').append('<li id="bulkDomainResult'+ DOMAIN_BULK_CHECK_COUNT +'"><span>'+ htmlspecialchars(name) +'.'+ tld +'</span><span><img src="/images/icons/status/updating.gif" /></span></li>');
				fixPopupPosition('#cloudnspop', false);
			}
		});
	});
	
	DOMAIN_BUCK_CHECK_WAIT = 0;
	$.each(names, function (index, name) {
		if (!name) {
			return;
		}
		$.each($('input[name=tld]'), function(index, element) {
			if ($(element).is(':checked') === true) {
				DOMAIN_BULK_CHECK_WAIT++;
				setTimeout(function() {
					DOMAIN_BULK_CHECK_RESPONSE++;
					var tld = $(element).val();
					$.post(AJAXPAGES_URL +'?action=domainRegister&nocache='+ (new Date).getTime(), {
						'show': 'checkBulkDomain',
						'name': name,
						'tld': tld,
						'requestId': DOMAIN_BULK_CHECK_RESPONSE
					}, function (response) {
						$('#bulkDomainResult'+response.requestId).html(response.response);
					}, 'json');
				}, DOMAIN_BULK_CHECK_WAIT*500);
			}
		});
	});
	
}

function domain_showRegister (name, tld) {
	$('#cloudnspop .popup-content').addClass('popup-content-tabs');
	
	var domainTld = '';
	var domainName = '';
	
	if (typeof(name) != 'undefined') {
		domainName = '&name='+name;
	}
	if (typeof(tld) != 'undefined') {
		domainTld = '&tld='+tld;
	}
	showPopup('domainRegister', '&show=viewRegister' + domainTld + domainName, function() {
		$('#cloudnspop .popup-content').removeClass('popup-content-tabs');
	});
}
function domain_showTransfer (name, tld) {
	var domainTld = '';
	var domainName = '';
	
	if (typeof(name) != 'undefined') {
		domainName = '&domainName='+name;
	}
	if (typeof(tld) != 'undefined') {
		domainTld = '&tld='+tld;
	}
	showPopup('domainTransfer', '&show=viewTransfer' + domainTld + domainName);
}
function domain_showSuggestions (domain) {	
	$.post(AJAXPAGES_URL + '?action=domainRegister', {
		'show': 'getDomainSuggestions',
		'domain': domain,
	}, function (response) {
		$('div.domainSuggestionsMenu').html(response);
	});
	return false;
}
/* ********************* */
/* DOMAIN TRANSFER       */
/* ********************* */
function domainTransfer_updateInfo() {
	var tld = $('#domainTransferTld').select().val();
	var tldEx = tld;
	if (tld) {
		var exploded = tld.split('.');

		if (exploded.length > 1) {
			tldEx = exploded[0] + '-' + exploded[1];
		}
	}

	$('.transferInfo').hide();
	$('#transfer_code').hide();
	$('#transfer_code_info').hide();
	$('.transferInfo-' + tldEx).show();

	$.post(AJAXACTIONS_URL + '?action=domainTransfer', {
		'type': 'price',
		'tld': tld
	}, function(response) {
		$('#transfer-fee').html(response.transfer_fee);
		$('#renewal-price').html(response.renewal_price);
		$('#renewal-years').html(response.renewal_years);
		
		if (tld == 'com.au' || tld == 'net.au' || tld == 'cx') {
			$('#dont-show').css('display', 'none');
		} else {
			$('#dont-show').css('display', 'inline');
		}
	}, 'json');


}

var blockTransferDomain = false;
function domainTransfer_addDomainTransfer(max_ns) {
        if (blockTransferDomain == true) {
		return false;
	}
        
        blockButton('domain_transfer_btn', 'domain_transfer_loading', 'block');
	blockTransferDomain = true;
        
        $('.tipsy').remove();
	var servers = {};
	for (i = 1; i <= max_ns; i++) { 
		servers[i] = $('#ns_' + i).val();

	}
	$.post(AJAXACTIONS_URL + '?action=cart', {
		'type': 'addDomainTransfer',
		'name': $('#domainTransferName').val(),
		'tld': $('#domainTransferTld').select().val(),
		'transferCode': $('#domainTransferCode').val(),
		'form': $('#domainTransferAdditionalData').serialize(),
		'servers': servers,
	}, function(response) {
                
                unBlockButton('domain_transfer_btn', 'domain_transfer_loading', 'block');
		blockTransferDomain = false;
                
		if (!response.status) {
			showPopupMessage(response.message, function () {
                                $('.tipsy').remove();
			});
		} else {
                    $('#popup-message .popup-wraper').addClass('transferAddedToCart');
			showPopupMessage(response.message, function () {
				$('#popup-message .popup-wraper').removeClass('transferAddedToCart');
			});
			$('#domainTransferName').val('');
			$('#domainTransferCode').val('');
			updateCart();
		}
	}, 'json');
	return false;
}

function domainTransfer_addDomainTransferToUs(id) {
        
	$.post(AJAXACTIONS_URL + '?action=cart', {
		'type': 'addDomainTransferToUs',
		'id': id,
		'transferCode': $('#transferCode').val(),
	}, function(response) {
		if (response.status) {
			updateCart();
		}
		showPopupMessage(response.message);
	}, 'json');
	return false;
}

/* ********************* */
/* DOMAIN RENEW          */
/* ********************* */
function domainRenew_addToCart() {
	var domain = '';
	var period = 0;
	var i = 0;
	var data = '';

	$.each($('select[name=domains]'), function(index, element) {
		id = $(element).attr('id');
		domain = $('#name_' + id).val();
		period = parseInt($(element).val());
		key = $('#key_' + id).val();

		if (period > 0) {
			if (data != '') {
				data = data + ',';
			}

			data = data + '"' + i + '":{"name":"' + domain + '", "period":"' + period + '", "key":"' + key + '", "type":"1"}';
			i++;
		}
	});

	var domains = JSON.parse('{' + data + '}');

	$.post(AJAXACTIONS_URL + '?action=cart', {
		'type': 'addDomains',
		'domains': domains
	}, function(response) {
		if (!response.status) {
			showPopupMessage(response.message);
		} else {
			window.location.href = '/order/step/1/';
		}
	}, 'json');
}

/* ********************* */
/* PREMIUM               */
/* ********************* */
function premium_addToCart(type_id, period) {
	// select
	if (typeof period === 'undefined') {
		var period = $('#period_' + type_id).val();
	}
	// radio button
	if (typeof period === 'undefined') {
		period = $('input[name=period_' + type_id + ']:checked').val();
	}

	$.post(AJAXACTIONS_URL + '?action=cart', {
		'type': 'addPremium',
		'type_id': type_id,
		'months': period
	}, function(response) {
		if (response.status == 0) {
			showPopupMessage(response.message);
		} else {
			window.location.href = '/order/step/1/';
		}
	}, 'json');
}
function showExtendedFeatures () {
	$('a.showExtendedFeatures').hide();
	$('a.hideExtendedFeatures').show();
	$('table.dnsPlansTable tr.extendedDnsFeatures').show();
}
function hideExtendedFeatures () {
	$('a.hideExtendedFeatures').hide();
	$('a.showExtendedFeatures').show();
	$('table.dnsPlansTable tr.extendedDnsFeatures').hide();
}

function premium_upgradePlan (type_id, confirmText) {
	showConfirmation(confirmText, function () {
		$.post(AJAXACTIONS_URL + '?action=premium', {
			'type': 'upgrade',
			'type_id': type_id
		}, function(response) {
			showPopupMessage(response.message,
			function () {
				location.reload();
			});
		}, 'json');
	});
}

var blockActivatePremiumTrial = false;
function activatePremiumTrial (action) {
	if (blockActivatePremiumTrial == true) {
		return false;
	}
	blockActivatePremiumTrial = true;
	blockButton(action + '-button', action + '-loading', 'block');
	
	$.post(AJAXACTIONS_URL + '?action=premium', {
		'type': 'activateTrial',
		'trialAction': action
	}, function(response) {
		unBlockButton(action + '-button', action + '-loading', 'block');
		blockActivatePremiumTrial = false;
		if (!response.status) {
			showPopupMessage(response.message);
		} else {
			showPopupMessage(response.message,
			function () {
				location.reload();
			});
		}
	}, 'json');
}

function useVoucher () {
	$.post(AJAXACTIONS_URL + '?action=vouchers', {
		'action': 'useVoucher',
		'code': $('#voucherCode').val(),
	}, function(response) {
		if (response.status == 1) {
			userData();
		}
		showPopupMessage(response.message);
	}, 'json');
}

/* ********************* */
/* ZONE MANAGEMENT       */
/* ********************* */
var ZONE_RECORDS_PAGE = 1;
var ZONE_RECORDS_ORDER_BY = null;
var ZONE_GET_RECORDS_CALLBACK = false;
function zone_getRecords(type, page, order, callback) {
	if (typeof(type) != 'undefined' && type != '') {
		window.recordsType = type;
	}
	if (typeof(page) != 'undefined' && page != '') {
		ZONE_RECORDS_PAGE = page;
	}
	if (typeof(order) != 'undefined' && order != '') {
		ZONE_RECORDS_ORDER_BY = order;
	}
	
	if (typeof(callback) !== 'undefined') {
		ZONE_GET_RECORDS_CALLBACK = callback;
	}
	
	$.each($('.recordsType'), function(index, element) {
		if ($(element).attr('id') == 'records-' + window.recordsType) {
			$(element).parent('li').addClass('active');
		} else {
			$(element).parent('li').removeClass('active');
		}
	});
	
	var host = '';
	if (ZONE_RECORDS_HOSTNAME) {
		host = '&host=' + ZONE_RECORDS_HOSTNAME;
	}
	
	var location = '';
	if (ZONE_RECORDS_LOCATION) {
		location = '&location=' + ZONE_RECORDS_LOCATION;
	}
	
	showSplashScreen();

	if (SEARCH_BY_POINTS_TO !== null) {
		RELOAD_WITH_SEARCH = true;
	}
	
	$.post(AJAXPAGES_URL + '?action=records', "&show=get&zone=" + window.domain + "&type=" + window.recordsType + '&order-by=' + ZONE_RECORDS_ORDER_BY + '&page=' + ZONE_RECORDS_PAGE + host + location, function(data) {
		if (data === 'error') {
			window.location = '/';
			return true;
		}

		$('#records-table').html(data);
                
                loadJs(function () {
                        $(".showRecordTitle").tooltip({
                                track: true,
                                delay: 0,
                                showURL: false,
                                showBody: "<body>",
                                fade: 250 
                        });
                });
		
		hideSplashScreen();
		
		if (SEARCH_BY_POINTS_TO !== null) {
			zone_searchByPointsTo();
		}
		
		if (ZONE_GET_RECORDS_CALLBACK) {
			ZONE_GET_RECORDS_CALLBACK();
			ZONE_GET_RECORDS_CALLBACK = false;
		}
	});
}

var blockEditButton = false;
function zone_editRecord(zone, id, type) {
	if (blockEditButton == true) {
		return false;
	}
	blockEditButton = true;
	blockButton('editRecordButton', 'loading_edit_record', 'block');
	
	var settings = new Object;
	settings['additional_data'] = new Object;

	settings['host'] = $('#editRecordHost').val();
	settings['record'] = $('#editRecordRecord').val();
	settings['ttl'] = $('#editRecordTtl').val();

	var geodns_location = $('#addRecordGeoDNSLocation').val();
	if (geodns_location) {
		settings['additional_data']['geodns_location'] = geodns_location;
	}
	
	if (type == 'SRV') {
		settings['additional_data']['priority'] = $('#editRecordPriority').val();
		settings['additional_data']['weight'] = $('#editRecordWeight').val();
		settings['additional_data']['port'] = $('#editRecordPort').val();
	} else if (type == 'MX') {
		settings['additional_data']['priority'] = $('#editRecordPriority').val();
	} else if (type == 'WR') {
		settings['additional_data']['frame'] = $('#editRecordWRFrame:checked').val();
		settings['additional_data']['frame_title'] = $('#editRecordWRFrameTitle').val();
		settings['additional_data']['frame_description'] = $('#editRecordWRFrameDescription').val();
		settings['additional_data']['frame_keywords'] = $('#editRecordWRFrameKeywords').val();
		settings['additional_data']['frame_favicon'] = $('#editRecordWRFrameFaviconUrl').val();
		settings['additional_data']['savepath'] = $('#editRecordWRSavePath:checked').val();
		settings['additional_data']['wrtype'] = $('.editWRType:checked').val();
		settings['additional_data']['mobile_meta'] = $('#editRecordWRFrameMobileMeta:checked').val();
	} else if (type == 'RP') {
		settings['additional_data']['mail'] = $('#editRecordMail').val();
		settings['additional_data']['txt'] = $('#editRecordTxt').val();
	} else if (type == 'SSHFP') {
		settings['additional_data']['algorithm'] = $('#editRecordAlgorithm').val();
		settings['additional_data']['type'] = $('#editRecordFingerprintType').val();;
	} else if (type == 'NAPTR') {
		settings['additional_data']['order'] = $('#editRecordOrder').val();
		settings['additional_data']['pref'] = $('#editRecordPref').val();
		settings['additional_data']['flag'] = $('#editRecordFlag').val();
		settings['additional_data']['params'] = $('#editRecordParams').val();
		settings['additional_data']['regexp'] = $('#editRecordRegexp').val();
		settings['additional_data']['replace'] = $('#editRecordReplace').val();
	}else if (type == 'CAA') {
		settings['additional_data']['flag'] = $('#editRecordCAAflag').val();
		settings['additional_data']['type'] = $('#editRecordCAAtype').val();
		settings['additional_data']['value'] = $('#editRecordCAAvalue').val();
	} else if (type == 'TLSA') {
		settings['additional_data']['usage'] = $('#editRecordUsage').val();
		settings['additional_data']['selector'] = $('#editRecordSelector').val();
		settings['additional_data']['matching_type'] = $('#editRecordMatchingType').val();
	} else if (type == 'DS') {
		settings['additional_data']['key_tag'] = $('#editRecordKeyTag').val();
		settings['additional_data']['algorithm'] = $('#editRecordDsAlgorithm').val();
		settings['additional_data']['digest_type'] = $('#editRecordDigestType').val();
	} else if (type == 'CERT') {
		settings['additional_data']['type'] = $('#editRecordCertType').val();
		settings['additional_data']['key_tag'] = $('#editRecordCertKeyTag').val();
		settings['additional_data']['algorithm'] = $('#editRecordCertAlgorithm').val();
	} else if (type == 'HINFO') {
		settings['additional_data']['cpu'] = $('#editRecordCPU').val();
		settings['additional_data']['os'] = $('#editRecordOS').val();
	} else if (type == 'LOC') {
		settings['additional_data']['lat_deg'] = $('#editRecordLatDeg').val();
		settings['additional_data']['lat_min'] = $('#editRecordLatMin').val();
		settings['additional_data']['lat_sec'] = $('#editRecordLatSec').val();
		settings['additional_data']['lat_dir'] = $('#editRecordLatDir').val();
		settings['additional_data']['long_deg'] = $('#editRecordLongDeg').val();
		settings['additional_data']['long_min'] = $('#editRecordLongMin').val();
		settings['additional_data']['long_sec'] = $('#editRecordLongSec').val();
		settings['additional_data']['long_dir'] = $('#editRecordLongDir').val();
		settings['additional_data']['altitude'] = $('#editRecordAltitude').val();
		settings['additional_data']['size'] = $('#editRecordSize').val();
		settings['additional_data']['h_precision'] = $('#editRecordHPrecision').val();
		settings['additional_data']['v_precision'] = $('#editRecordVPrecision').val();
	} else if (type == 'SMIMEA') {
		settings['additional_data']['usage'] = $('#editRecordSmimeaUsage').val();
		settings['additional_data']['selector'] = $('#editRecordSmimeaSelector').val();
		settings['additional_data']['matching_type'] = $('#editRecordSmimeaMatchingType').val();
	}

	
	$.post(AJAXACTIONS_URL + '?action=records', {
		'show': 'editRecord',
		'zone': zone,
		'record_id': id,
		'settings': settings
	}, function(data) {
		$('.editRecordField').css('border-color', 'black');
	       
		$.each($('.editRecordField'), function(index, element) {
			$(element).tipsy('hide');
		});

		blockEditButton = false;
		unBlockButton('editRecordButton', 'loading_edit_record', 'block');
		response = JSON.parse(data);
		if (typeof(response.action) != 'undefined') {
			eval(response.action);
		} else if (response.status == 0) {
			$.each(response.errors, function(index, message) {
				var elementSelector = '#editRecord' + index.charAt(0).toUpperCase() + index.slice(1);
				var element = $(elementSelector);
				
				if ($.inArray(elementSelector, ['#editRecordKeyTag', '#editRecordDsAlgorithm', '#editRecordDigestType', '#editRecordCPU', '#editRecordOS', '#editRecordLatDeg', '#editRecordLatMin', '#editRecordLatSec', '#editRecordLatDir', '#editRecordLongDeg', '#editRecordLongMin', '#editRecordLongSec', '#editRecordLongDir', '#editRecordAltitude', '#editRecordSize', '#editRecordHPrecision', '#editRecordVPrecision']) > -1) {
					var gravity = 'n';
				} else {
					var gravity = 'w';
				}
				element.addClass('error');
				element.attr('title', message);
				element.tipsy({
					gravity: gravity,
					trigger: 'manual',
					html: false
				});
				element.tipsy('show');
				$(window).resize(function(){
					element.tipsy('show');
				});
				$(window).scroll(function(){
					element.tipsy('show');
				});
				
				addCloudPageCallBack(function () {
					$(elementSelector).tipsy('hide');
					$(window).scroll(function(){
						element.tipsy('hide');
					});
					$(window).resize(function(){
						element.tipsy('hide');
					});
				});
			});
		} else {
			zone_getRecords();
			hidePopup(0);
			zone_checkIfUpdated(zone);
		}
	});
	
}

function zone_copyExistingRecord(zone_id, record_id) {
	$.post(AJAXACTIONS_URL + '?action=records', {
		'show': 'copyRecord',
		'zone': zone_id,
		'record': record_id
	}, function(data) {
		response = JSON.parse(data);               
		if (typeof(response.action) != 'undefined') {
			eval(response.action);
		} else if (response.status == 0) {
			showPopupMessage(response.message);
		} else {
			additionalData = response.additional_data;
			showPopup('records', '&show=addNew&zone=' + zone_id + '&defaultType=' + response.type, function(){}, function() {
				$('#addRecordHost').val(response.host);
				$('#addRecordRecord').val(response.record);
				$('#addRecordTtl').val(response.ttl);
				if (additionalData.geodns_location) {
					$('#addRecordGeoDNSLocation').val(additionalData.geodns_location);
				}
				if (response.type == 'SRV') {
					$('#addRecordSRVPriority').val(additionalData.priority);
					$('#addRecordWeight').val(additionalData.weight);
					$('#addRecordPort').val(additionalData.port);
				} else if (response.type == 'MX') {
					$('#addRecordPriority').val(additionalData.priority);
				} else if (response.type == 'WR') {
					if (additionalData.frame == '1') {
						$('#addRecordWRFrame').prop('checked', true);
						$('#WRFrameOptions').css('display', 'block');
						$('#WRTypeOptions').css('display', 'none');
					}
					$('#addRecordWRFrame:checked').val(additionalData.frame);
					$('#addRecordWRFrameTitle').val(additionalData.frame_title);
					$('#addRecordWRFrameDescription').val(additionalData.frame_description);
					$('#addRecordWRFrameKeywords').val(additionalData.frame_keywords);
					$('#addRecordWRFrameFaviconUrl').val(additionalData.frame_favicon);
					$('#addRecordWRSavePath:checked').val(additionalData.savepath);
					if (additionalData.savepath == '1') {
						$('#addRecordWRSavePath').prop('checked', true);
					}
					if(additionalData.wrtype == '301') {
						$('#addWRType301').prop('checked', true);
					} else if (additionalData.wrtype == '302') {
						$('#addWRType302').prop('checked', true);
					}
					$('#addRecordWRFrameMobileMeta:checked').val(additionalData.mobile_meta);
					if (additionalData.mobile_meta == '1') {
						$('#addRecordWRFrameMobileMeta').prop('checked', true);
					}
				} else if (response.type == 'RP') {
					$('#addRecordMail').val(additionalData.mail);
					$('#addRecordTxt').val(additionalData.txt);
				} else if (response.type == 'SSHFP') {
					$('#addRecordAlgorithm').val(additionalData.algorithm);
					$('#addRecordFingerprintType').val(additionalData.type);
				} else if (response.type == 'NAPTR') {
					$('#addRecordOrder').val(additionalData.order);
					$('#addRecordPref').val(additionalData.pref);
					$('#addRecordFlag').val(additionalData.flag);
					$('#addRecordParams').val(additionalData.params);
					$('#addRecordRegexp').val(additionalData.regexp);
					$('#addRecordReplace').val(additionalData.replace);
				} else if (response.type == 'CAA') {
					$('#addRecordCAAflag').val(additionalData.flag);
					$('#addRecordCAAtype').val(additionalData.type);
					$('#addRecordCAAvalue').val(additionalData.value);
				} else if (response.type == 'TLSA') {
					$('#addRecordUsage').val(additionalData.usage);
					$('#addRecordSelector').val(additionalData.selector);
					$('#addRecordMatchingType').val(additionalData.matching_type);
				} else if (response.type == 'DS') {
					$('#addRecordKeyTag').val(additionalData.key_tag);
					$('#addRecordDsAlgorithm').val(additionalData.algorithm);
					$('#addRecordDigestType').val(additionalData.digest_type);
				} else if (response.type == 'CERT') {
					$('#addRecordCertType').val(additionalData.type);
					$('#addRecordCertKeyTag').val(additionalData.key_tag);
					$('#addRecordCertAlgorithm').val(additionalData.algorithm);
				} else if (response.type == 'HINFO') {
					$('#addRecordCPU').val(additionalData.cpu);
					$('#addRecordOS').val(additionalData.os);
				} else if (response.type == 'LOC') {
					$('#addRecordLatDeg').val(additionalData.lat_deg);
					$('#addRecordLatMin').val(additionalData.lat_min);
					$('#addRecordLatSec').val(additionalData.lat_sec);
					$('#addRecordLatDir').val(additionalData.lat_dir);
					$('#addRecordLongDeg').val(additionalData.long_deg);
					$('#addRecordLongMin').val(additionalData.long_min);
					$('#addRecordLongSec').val(additionalData.long_sec);
					$('#addRecordLongDir').val(additionalData.long_dir);
					$('#addRecordAltitude').val(additionalData.altitude);
					$('#addRecordSize').val(additionalData.size);
					$('#addRecordHPrecision').val(additionalData.h_precision);
					$('#addRecordVPrecision').val(additionalData.v_precision);
				} else if (response.type == 'SMIMEA') {
					$('#addRecordSmimeaUsage').val(additionalData.usage);
					$('#addRecordSmimeaSelector').val(additionalData.selector);
					$('#addRecordSmimeaMatchingType').val(additionalData.matching_type);
				}
			});
		}
	});
}

function zone_deleteRecord(zone, id, confirmText) {
	showConfirmation(confirmText, function () {
		$.post(AJAXACTIONS_URL + '?action=records', {
			'type': 'deleteRecord',
			'zone': zone,
			'record_id': id
		}, function(data) {
			response = JSON.parse(data);
			if (typeof(response.action) != 'undefined') {
				eval(response.action);
			}
			if (!response.status) {
				showPopupMessage(response.message);
			}
			userData();
			zone_getRecords();
			zone_checkIfUpdated(zone);
		});
	});
}

function zone_addRecord_selectType() {
	var type = $('#addRecordType').val();
	
	$.each($('.addRecordField'), function(index, element) {
		$(element).tipsy('hide');
		$(window).scroll(function(){
			$(element).tipsy('hide');
		});
	});
	$('.addRecordField').removeClass('error');

	$('.type_fields').hide();
	$('.' + type + '_fields').show();

	if (type == 'RP' || type == 'NAPTR' || type == 'CAA' || type == 'HINFO' || type == 'LOC') {
		$('.recordContainter').hide();
	} else {
		$('.recordContainter').show();
	}
	
	if (type == 'OPENPGPKEY' || type == 'SMIMEA') {
		$('.recordContainter .records-label').hide();
	} else {
		$('.recordContainter .records-label').show();
	}
	
	fixPopupPosition('#cloudnspop');
}

var blockAddButton = false;
function zone_addRecord(zone) {
	if (blockAddButton == true) {
		return false;
	}
	blockAddButton = true;
	blockButton('saveButton', 'loading_add_record', 'block');
	
	var settings = new Object;
	settings['additional_data'] = new Object;

	var type = $('#addRecordType').val();

	settings['host'] = $('#addRecordHost').val();
	settings['record'] = $('#addRecordRecord').val();
	settings['ttl'] = $('#addRecordTtl').val();

	var geodns_location = $('#addRecordGeoDNSLocation').val();
	if (geodns_location) {
		settings['additional_data']['geodns_location'] = geodns_location;
	}
	
	if (type == 'SRV') {
		settings['additional_data']['priority'] = $('#addRecordSRVPriority').val();
		settings['additional_data']['weight'] = $('#addRecordWeight').val();
		settings['additional_data']['port'] = $('#addRecordPort').val();
	} else if (type == 'MX') {
		settings['additional_data']['priority'] = $('#addRecordPriority').val();
	} else if (type == 'WR') {
		settings['additional_data']['frame'] = $('#addRecordWRFrame:checked').val();
		settings['additional_data']['frame_title'] = $('#addRecordWRFrameTitle').val();
		settings['additional_data']['frame_description'] = $('#addRecordWRFrameDescription').val();
		settings['additional_data']['frame_keywords'] = $('#addRecordWRFrameKeywords').val();
		settings['additional_data']['frame_favicon'] = $('#addRecordWRFrameFaviconUrl').val();
		settings['additional_data']['savepath'] = $('#addRecordWRSavePath:checked').val();
		settings['additional_data']['wrtype'] = $('.addWRType:checked').val();
		settings['additional_data']['mobile_meta'] = $('#addRecordWRFrameMobileMeta:checked').val();
	} else if (type == 'RP') {
		settings['additional_data']['mail'] = $('#addRecordMail').val();
		settings['additional_data']['txt'] = $('#addRecordTxt').val();
	} else if (type == 'SSHFP') {
		settings['additional_data']['algorithm'] = $('#addRecordAlgorithm').val();
		settings['additional_data']['type'] = $('#addRecordFingerprintType').val();
	} else if (type == 'NAPTR') {
		settings['additional_data']['order'] = $('#addRecordOrder').val();
		settings['additional_data']['pref'] = $('#addRecordPref').val();
		settings['additional_data']['flag'] = $('#addRecordFlag').val();
		settings['additional_data']['params'] = $('#addRecordParams').val();
		settings['additional_data']['regexp'] = $('#addRecordRegexp').val();
		settings['additional_data']['replace'] = $('#addRecordReplace').val();
	} else if (type == 'CAA') {
		settings['additional_data']['flag'] = $('#addRecordCAAflag').val();
		settings['additional_data']['type'] = $('#addRecordCAAtype').val();
		settings['additional_data']['value'] = $('#addRecordCAAvalue').val();
	} else if (type == 'TLSA') {
		settings['additional_data']['usage'] = $('#addRecordUsage').val();
		settings['additional_data']['selector'] = $('#addRecordSelector').val();
		settings['additional_data']['matching_type'] = $('#addRecordMatchingType').val();
	} else if (type == 'DS') {
		settings['additional_data']['key_tag'] = $('#addRecordKeyTag').val();
		settings['additional_data']['algorithm'] = $('#addRecordDsAlgorithm').val();
		settings['additional_data']['digest_type'] = $('#addRecordDigestType').val();
	} else if (type == 'CERT') {
		settings['additional_data']['type'] = $('#addRecordCertType').val();
		settings['additional_data']['key_tag'] = $('#addRecordCertKeyTag').val();
		settings['additional_data']['algorithm'] = $('#addRecordCertAlgorithm').val();
	} else if (type == 'HINFO') {
		settings['additional_data']['cpu'] = $('#addRecordCPU').val();
		settings['additional_data']['os'] = $('#addRecordOS').val();
	} else if (type == 'LOC') {
		settings['additional_data']['lat_deg'] = $('#addRecordLatDeg').val();
		settings['additional_data']['lat_min'] = $('#addRecordLatMin').val();
		settings['additional_data']['lat_sec'] = $('#addRecordLatSec').val();
		settings['additional_data']['lat_dir'] = $('#addRecordLatDir').val();
		settings['additional_data']['long_deg'] = $('#addRecordLongDeg').val();
		settings['additional_data']['long_min'] = $('#addRecordLongMin').val();
		settings['additional_data']['long_sec'] = $('#addRecordLongSec').val();
		settings['additional_data']['long_dir'] = $('#addRecordLongDir').val();
		settings['additional_data']['altitude'] = $('#addRecordAltitude').val();
		settings['additional_data']['size'] = $('#addRecordSize').val();
		settings['additional_data']['h_precision'] = $('#addRecordHPrecision').val();
		settings['additional_data']['v_precision'] = $('#addRecordVPrecision').val();
	} else if (type == 'SMIMEA') {
		settings['additional_data']['usage'] = $('#addRecordSmimeaUsage').val();
		settings['additional_data']['selector'] = $('#addRecordSmimeaSelector').val();
		settings['additional_data']['matching_type'] = $('#addRecordSmimeaMatchingType').val();
	}

	$.post(AJAXACTIONS_URL + '?action=records', {
		'show': 'addRecord',
		'zone': zone,
		'recordType': type,
		'active': $('#inactive').is(':checked') ? 0 : 1,
		'settings': settings,
		'note': $('#noteRecord').val()
	}, function(data) {
		$('.addRecordField').removeClass('error');
		
		$.each($('.addRecordField'), function(index, element) {
			$(element).tipsy('hide');
		});
		unBlockButton('saveButton', 'loading_add_record', 'block');
		blockAddButton = false;
		response = JSON.parse(data);
		if (typeof(response.action) != 'undefined') {
			eval(response.action);
		} else if (response.status == 0) {
			$.each(response.errors, function(index, message) {
				if (index == 'message') {
					showPopupMessage(message);
				} else {
					
					var elementSelector = '#addRecord' + index.charAt(0).toUpperCase() + index.slice(1);
					var element = $(elementSelector);
					
					if ($.inArray(elementSelector, ['#addRecordKeyTag', '#addRecordDsAlgorithm', '#addRecordDigestType', '#addRecordCPU', '#addRecordOS', '#addRecordLatDeg', '#addRecordLatMin', '#addRecordLatSec', '#addRecordLatDir', '#addRecordLongDeg', '#addRecordLongMin', '#addRecordLongSec', '#addRecordLongDir', '#addRecordAltitude', '#addRecordSize', '#addRecordHPrecision', '#addRecordVPrecision']) > -1) {
						var gravity = 'n';
					} else if (elementSelector == '#addRecordType') {
						var gravity = 's';
					} else {
						var gravity = 'w';
					}
					
					element.addClass('error');
					element.attr('title', message);
					element.tipsy({
						gravity: gravity,
						trigger: 'manual',
						html: false
					});
					element.tipsy('show');
					$(window).resize(function(){
						element.tipsy('show');
					});
					$(window).scroll(function(){
						element.tipsy('show');
					});

					addCloudPageCallBack(function () {
						$(elementSelector).tipsy('hide');
						$(window).scroll(function(){
							element.tipsy('hide');
						});
						$(window).resize(function(){
							element.tipsy('hide');
						});
					});
				}
			});
		} else {
			zone_getRecords();
			userData();
			hidePopup(0);
			zone_checkIfUpdated(zone);
		}
	});
}

var blockCopyRecordsButton = false;
function copyRecordsFromDomain(zone) {
	
	if (blockCopyRecordsButton == true) {
		return false;
	}
	
	var display = 'inline';
	
	if ($('body').width() < 670) {
		display = 'block';
	}
	
	blockCopyRecordsButton = true;
	blockButton('copyRecordsFrom', 'loading_records_copy', display);
	
	$.post(AJAXACTIONS_URL + '?action=records', {
		'show': 'copyRecordsFrom',
		'from_domain': $('#from_domain').val(),
		'zone': zone
	}, function(response) {
		unBlockButton('copyRecordsFrom', 'loading_records_copy', display);
		blockCopyRecordsButton = false;
		if (response.status == 0) {
			showPopupMessage(response.message);
			$('#copyRecordsFrom').css('display', 'inline');
			$('#loading_records_copy').css('display', 'none');
		} else {
			window.location = '/records/domain/' + zone + '/';
		}
	}, 'json');
	return false;
}

function copyRecordsToDomain(zone) {
	
	$('#copyRecordsButton').css('display', 'none');
	$('#loading_own_records_copy').css('display', 'inline');
	var record = {};
	var toDomain = $('#to_domain').val();
	$('#recordsBody input:checked').each(function() {
		record[$(this).val()] = $(this).val();

	});

	$.post(AJAXACTIONS_URL + '?action=records', {
		'show': 'copyRecordsTo',
		'to_domain': toDomain,
		'zone': zone,
		'record': record
	}, function(response) {

		if (response.status == 0) {
			if (typeof response.action != 'undefined') {
				window.location = response.action;
			} else {
			showPopupMessage(response.message);
				$('#copyRecordsButton').css('display', 'inline');
				$('#loading_own_records_copy').css('display', 'none');
			}
		} else {
			window.location = '/records/domain/' + response.zone_id + '/';
		}
	}, 'json');
	return false;
}

blockTTLButton = false;
function zone_BulkTTL(zone) {
	if (blockTTLButton == true) {
		return false;
	}
	blockTTLButton = true;
	blockButton('bulkTTLbutton', 'loading_bulkttl');
	var type = $('#bulkRecordType').val();
	var ttl = $('#bulkRecordTtl').val();

	$.post(AJAXACTIONS_URL + '?action=records', {
		'show': 'bulkTTLChange',
		'zone': zone,
		'recordType': type,
		'ttl': ttl
	}, function(data) {
		blockTTLButton = false;
		unBlockButton('bulkTTLbutton', 'loading_bulkttl');
		response = JSON.parse(data);
		if (typeof(response.action) != 'undefined') {
			eval(response.action);
		} else if (response.status == 0) {
			if (typeof(response.message) != 'undefined') {
				showPopupMessage(response.message);
			}
		} else {
			zone_getRecords();
			hidePopup(0);
			zone_checkIfUpdated(zone);
		}
	});
}

function zone_WRFrameToggie() {
	if ($('#addRecordWRFrame').prop('checked') || $('#editRecordWRFrame').prop('checked')) {
		$('#WRFrameOptions').show();
		$('#WRTypeOptions').hide();
	} else {
		$('#WRFrameOptions').hide();
		$('#WRTypeOptions').show();
	}
}

function checkClearable() {
	$(".clearable").each(function() {
		var input = $(this).find("input:text");
		var clear_btn = $(this).find(".icon-clear");
		
		if (input.val()) {
			clear_btn.toggle(true);
		}
		
	});
}

function clearableText(element) {
	$(element).closest('.clearable').each(function() {
		var clear_btn = $(this).find(".icon-clear");
		clear_btn.toggle(!!element.value);
	});
}

function clearText(e, element, callback) {
	$(element).closest('.clearable').each(function() {
		var input = $(this).find("input:text");
	
		e.preventDefault();
		input.val("").trigger("input");
		if (callback !== 'undefined') {
			callback();
		}
	});
}

function zone_getMailForwards(zone, page) {
	$('#forwards-table').html('<div class="a-c"><div class="lds-roller"><div></div><div></div><div></div><div></div><div></div><div></div><div></div><div></div></div></div>');

	$.post(AJAXPAGES_URL + '?action=mail-forwards', {
		'show': 'get',
		'zone': zone,
		'page': page
	}, function(data) {
		$('#forwards-table').html(data);
	});
}

var blockAddMailForward = false;
function zone_addMailForward(zone, page) {
	if (blockAddMailForward == true) {
		return false;
	}
	blockAddMailForward = true;
	blockButton('addMailForwardButton', 'addMailForward_loading', 'block');
	
	$.each($('.mailForwardsPopupContainer input.input-text'), function (index, element) {
		$(element).tipsy('hide');
		$(element).css('border-color', 'black');
	});
	$.post(AJAXACTIONS_URL + '?action=mail-forwards', {
		'show': 'add',
		'zone': $('#mailForwardDomain').val(),
		'sourceBox': $('#mailForwardSourceBox').val(),
		'sourcePrefix': $('#mailForwardSourcePrefix').val(),
		'destination': $('#mailForwardDestination').val()
	}, function(data) {
		unBlockButton('addMailForwardButton', 'addMailForward_loading', 'block');
		blockAddMailForward = false;
		response = JSON.parse(data);
		if (typeof(response.action) != 'undefined') {
			eval(response.action);
		} else if (response.status == 0) {
			if (typeof(response.message) != 'undefined') {
				showPopupMessage('<span class="wb-bw">' + response.message + '</span>');
			}

			$.each(response.errors, function(index, value) {
				if (index == 0) {
					return false;
				}
				value = htmlspecialchars(value);
				var elementSelector = '#mailForward' + index.charAt(0).toUpperCase() + index.slice(1);
				var element = $(elementSelector);
				if (element.length == 0) {
					showPopupMessage('<span class="wb-bw">' + value + '</span>');
				} else {
					element.css('border-color', 'red');
					element.attr('title', value);
					element.tipsy({
						gravity: 'n',
						trigger: 'manual',
						html: false
					});
					element.tipsy('show');
					$(window).resize(function(){
						element.tipsy('show');
					});

					$(window).scroll(function(){
						element.tipsy('show');
					});

					addCloudPageCallBack(function () {
						$(elementSelector).tipsy('hide');
						$(window).scroll(function(){
							element.tipsy('hide');
						});
					});
				}
			});
		} else {
			zone_getMailForwards(zone, page);
			hidePopup(0);
			userData();
		}
	});
}

function zone_deleteMailForward(zone, forward, warning, page) {
	showConfirmation(warning, function () {
		$.post(AJAXACTIONS_URL + '?action=mail-forwards', {
			'show': 'del',
			'forward': forward,
			'zone': zone,
		}, function(data) {
			response = JSON.parse(data);
			if (typeof(response.action) != 'undefined') {
				 eval(response.action);
			} else if (response.status == 0) {
				if (typeof(response.message) != 'undefined') {
					showPopupMessage(response.message);
				}
			} else {
				zone_getMailForwards(zone, page);
				hidePopup(0);
				userData();
			}
		});
	});
}

var blockEditMailForward = false;
function zone_editMailForward(forward, page) {
	if (blockEditMailForward == true) {
		return false;
	}
	blockEditMailForward = true;
	blockButton('editMailForwardButton', 'editMailForward_loading', 'block');
	
	$.each($('.mailForwardsPopupContainer input.input-text'), function (index, element) {
		$(element).tipsy('hide');
		$(element).css('border-color', 'black');
	});
	
	$.post(AJAXACTIONS_URL + '?action=mail-forwards', {
		'show': 'edit',
		'forward': forward,
		'sourceBox': $('#mailForwardSourceBox').val(),
		'sourcePrefix': $('#mailForwardSourcePrefix').val(),
		'destination': $('#mailForwardDestination').val()
	}, function(data) {
		unBlockButton('editMailForwardButton', 'editMailForward_loading', 'block');
		blockEditMailForward = false;
		response = JSON.parse(data);
		if (typeof(response.action) != 'undefined') {
			eval(response.action);
		} else if (response.status == 0) {
			$.each(response.errors, function(index, value) {
				value = htmlspecialchars(value);
                                if (index == 'mail-forward-id' || index == 'destination' || index == 'sourceBox' || index == 'sourcePrefix' || index == 'limit' || index == 'mail') {
				    showPopupMessage('<span class="wb-bw">' + value + '</span>');
                                    return true;
                                }
				
				var elementSelector = '#mailForward' + index.charAt(0).toUpperCase() + index.slice(1);
				var element = $(elementSelector);
				element.css('border-color', 'red');
				element.attr('title', value);
				element.tipsy({
					gravity: 'n',
					trigger: 'manual',
					html: false
				});
				element.tipsy('show');
				$(window).resize(function(){
					element.tipsy('show');
				});
				
				addCloudPageCallBack(function () {
					$(elementSelector).tipsy('hide');
				});
			});
		} else {
			zone_getMailForwards(response.showZone, page);
			hidePopup(0);
			userData();
		}
	});
}

function zone_changeMfStatus (zone_id, mf_id, page, status) {
	$.post(AJAXACTIONS_URL + '?action=mail-forwards', {
		'show': 'change-status',
		'id': mf_id,
		'zone_id': zone_id,
		'status': status
	}, function(response) {
		unBlockButton('editMailForwardButton', 'editMailForward_loading', 'block');
		blockEditMailForward = false;
		if (response.status == 1) {
			zone_getMailForwards(zone_id, page);
		} else {
			showPopupMessage(response.message);
		}
	}, 'json');
}

function zone_getAxfr(zone) {
	$('#axfrBody').html('');
	$('#axfrBody').append('<tr><td colspan="2"><div class="lds-roller"><div></div><div></div><div></div><div></div><div></div><div></div><div></div><div></div></div>&nbsp;</td></tr>');

	if ($('#axfrBody').css('display') == 'none') {
		if ($.browser.msie) {
			$('#axfrBody').show();
		} else {
			$('#axfrBody').slideDown();
		}
	}

	$.post(AJAXPAGES_URL + '?action=axfr', "&show=get&zone=" + zone, function(data) {
		if (data == 'error') {
			window.location = '/';
			return true;
		}

		$('#axfrBody').html(data);
		$(".showAXFRTitle").tooltip({
			track: true,
			delay: 0,
			showURL: false,
			showBody: "<body>",
			fade: 250 
		});
		fixPopupPosition('#cloudnspop');
	});
}

function zone_addAxfr(zone) {
	$.post(AJAXACTIONS_URL + '?action=axfr', {
		'show': 'add',
		'zone': zone,
		'ip': $('#axfrIp').val()
	}, function(response) {
		if (typeof(response.action) != 'undefined') {
			eval(response.action);
		} else if (response.status == 0) {
			if (typeof(response.message) != 'undefined') {
				showPopupMessage(response.message);
			}
		} else {
			$('#axfrIp').val('');
			zone_getAxfr(zone);
			zone_checkIfUpdated(zone);
		}
	}, 'json');
}

function zone_delAxfr(zone, record_id, warning) {
	showConfirmation(warning, function () {
		$.post(AJAXACTIONS_URL + '?action=axfr', {
			'show': 'del',
			'zone': zone,
			'record_id': record_id
		}, function(data) {
			response = JSON.parse(data);
			if (typeof(response.action) != 'undefined') {
				eval(response.action);
			} else if (response.status == 0) {
				if (typeof(response.message) != 'undefined') {
					showPopupMessage(response.message);
				}
			} else {
				zone_getAxfr(zone);
			}
		});
	});
}

blockBulkAdding = false;
function zone_addBulk(cloud, page, group) {
	var pageParam = '';
	if (typeof(page) != 'undefined') {
		pageParam = '&page=' + page;
	}
	
	var groupParam = '';
	if (typeof(page) != 'undefined') {
		groupParam = '&group_id=' + group;
	}
	
	if (blockBulkAdding == true) {
		return false;
	}
	blockBulkAdding = true;
	blockButton('addBulkButton', 'addBulkLoading', 'block');
	$.post(AJAXACTIONS_URL + '?action=cloud', {
		'type': 'add',
		'domain': $('#bulkDomains').val(),
		'cloud': cloud
	}, function(data) {
		blockBulkAdding = false;
		unBlockButton('addBulkButton', 'addBulkLoading', 'block');
		response = JSON.parse(data);
		if (typeof(response.action) != 'undefined') {
			eval(response.action);
		} else if (response.status != 0) {
			$('#bulkName').val('');
		}

		if (typeof(response.message) != 'undefined') {
			zone_getCloud(cloud, page, group);
			userData();
			showPopupMessage(response.message);
			insideCloudPage("dashboard-zones", "main", "&show=zones" + pageParam + groupParam);
		}
	});
}

function zone_delBulk(cloud, bulk, warning, page, group) {
	showConfirmation(warning, function () {
		showSplashScreen();
		var pageParam = '';
		if (typeof(page) != 'undefined') {
			pageParam = '&page=' + page;
		}

		var groupParam = '';
		if (typeof(page) != 'undefined') {
			groupParam = '&group_id=' + group;
		}

		$.post(AJAXACTIONS_URL + '?action=cloud', {
			'type': 'del',
			'domain': bulk
		}, function(data) {
			userData();
			zone_getCloud(cloud, page, group);
			insideCloudPage("dashboard-zones", "main", "&show=zones" + pageParam + groupParam, function(){
				hideSplashScreen();
			});
			
		});
	});
}

function zone_getCloud(cloud, page, group) {
	var pageParam = '';
	if (typeof(page) != 'undefined') {
		pageParam = '&page=' + page;
	}
	
	var groupParam = '';
	if (typeof(page) != 'undefined') {
		groupParam = '&group_id=' + group;
	}
	
	insideCloudPage('cloudDomainsContainer', 'cloud', '&show=get&zone=' + cloud + pageParam + groupParam, function() {
		$('#cloudDomainsContainer a').tooltip({showURL: false});
		fixPopupPosition('#cloudnspop');
	});
	
			
}

function zone_setBulkMaster(domain, warning) {
	showConfirmation(warning, function () {
		showSplashScreen();
		$.post(AJAXACTIONS_URL + '?action=cloud', {
			'type': 'setMaster',
			'domain': domain
		}, function(data) {
			window.location = '/records/domain/' + domain + '/show/cloud/';
		});
	});
}

var blockZoneShare = false;
function zone_shareSettings (zone_name) {
	if (blockZoneShare == true) {
		return false;
	}
	blockZoneShare = true;
	blockButton('shareZoneButton', 'shareZone_loading', 'block');
	
	$.post(AJAXACTIONS_URL + '?action=records', {
		'show': 'shareSettings',
		'mail': $('#share_with').val(),
		'zone': zone_name
	}, function(data) {
		unBlockButton('shareZoneButton', 'shareZone_loading', 'block');
		blockZoneShare = false;
		response = JSON.parse(data);
		if (response.status == 0) {
			if (typeof(response.message) != 'undefined') {
				showPopupMessage(response.message);
			}
		} else {
			insideCloudPage('shareSettingsContainer', 'records', '&show=shareSettings&zone=' + zone_name);
		}
	});
}

function zone_deleteZoneShare(zone_name, user_mail, warning) {
	showConfirmation(warning, function () {
		$.post(AJAXACTIONS_URL + '?action=records', {
			'show': 'deleteZoneShare',
			'mail': user_mail,
			'zone': zone_name
		}, function(data) {
			response = JSON.parse(data);
			if (response.status == 0) {
				if (typeof(response.message) != 'undefined') {
					showPopupMessage(response.message);
				}
			} else {
				insideCloudPage('shareSettingsContainer', 'records', '&show=shareSettings&zone=' + zone_name);
			}
		});
	});
}

function zone_deleteYourZoneShare(zone_name, warning, page) {
	showConfirmation(warning, function () {
		$.post(AJAXACTIONS_URL + '?action=records', {
			'show': 'deleteYourZoneShare',
			'zone': zone_name,
			'page': page
		}, function(response) {
			if (!response.status) {
				if (typeof(response.message) != 'undefined') {
					showPopupMessage(response.message);
				} else {
					window.location = '/';
				}
			} else if ($('#dashboard-shared-zones').length) {
				insideCloudPage('dashboard-shared-zones', 'main', '&show=sharedZones&page=' + response.page);
			} else {
				window.location = '/';
			}
		}, 'json');
	});
}

function zone_deleteZoneApiDelegation (authid, zoneid, warning, page) {
	showConfirmation(warning, function () {
		$.post(AJAXACTIONS_URL + '?action=api-settings', {
			'action': 'deleteZoneDelegation',
			'auth-id': authid,
			'zone-id': zoneid
		}, function(data) {
			response = JSON.parse(data);
			if (response.status == 0) {
				showPopupMessage(response.message);
			} else {
				insideCloudPage('shareSettingsContainer', 'records', '&show=shareSettings&zone=' + zoneid);
			}
		});
	});
}

var isZoneUpdated = false;
var isCheckTriggered = false;
function zone_updateZoneIcon (zone_id, callback) {
	$.post(AJAXACTIONS_URL + '?action=main', {
		'type': 'checkZoneUpdateStatus',
		'zone': zone_id,
	}, function(response) {
		if (typeof(response) == 'undefined') {
			return false;
		}
		
		if (response.status == true) {
			$("#updateZoneButton").removeClass('progress progress-icon');
			$("#updateZoneButton").addClass('icon-ok');
			$("#updateZoneButton span").html(__('Updated'));
			callback(true);
		} else {
			$("#updateZoneButton").removeClass('icon-ok');
			$("#updateZoneButton").addClass('progress progress-icon');
			$("#updateZoneButton span").html(__('Updating'));
			callback(false);
		}
	}, 'json');
}

var timer;
function zone_checkIfUpdated(zone) {
	
	zone_updateZoneIcon(zone, function (isZoneUpdated) {
		if (!isZoneUpdated) {
			clearTimeout(timer);

			timer = setTimeout(function() {
				zone_checkIfUpdated(zone);
			}, 10000);
		}
	});
}

function refreshUpdateRow(server_id, zone_id, timeout) {
	$.post(AJAXACTIONS_URL + '?action=records', {
		'type': 'refreshUpdateRow',
		'zone': zone_id,
		'server': server_id
	}, function (response) {
		if (response.status == 1) {
			$('#soaCheck' + server_id).html('<span class="icon icon-ok icon-darker"> </span>');
			clearInterval(timeout);
		} else {
			$('#soaCheck' + server_id).html('<span class="progress"></span>');
		}
	}, 'json');
}

function zone_addMasterServer (zone) {
	$.post(AJAXACTIONS_URL + '?action=slave', {
		'type': 'addMasterServer',
		'zone': zone,
		'mip': $('#masterIP').val()
	}, function(data) {
		response = JSON.parse(data);

		if (response.status == 0) {
			
			if (typeof(response.message) != 'undefined') {
				showPopupMessage(response.message);
			} else {
				var message = '';
				$.each(response.errors, function(key, error) {
					message += error;
				});
				showPopupMessage(message);
			}
		} else {
			$('#masterIP').val("");
			zone_checkIfUpdated(zone);
			insideCloudPage("mipTable", "slave", "&show=showMips&zone_id=" + zone);
		}
	});
}

function zone_deleteMasterServer (zone, id, warning) {
	showConfirmation(warning, function () {
		$.post(AJAXACTIONS_URL + '?action=slave', {
			'type': 'deleteMasterServer',
			'zone': zone,
			'mip': id
		}, function(data) {
			response = JSON.parse(data);

			if (response.status == 0) {
				showPopupMessage(response.message);
			} else {
				zone_checkIfUpdated(zone);
				insideCloudPage("mipTable", "slave", "&show=showMips&zone_id=" + zone);
			}
		});
	});
}

var records = [];
function zone_extractAXFR(zone_id, zone_name) {
	$('#loading_records').css('display', 'block');
	$('#recordsTable').css('display', 'none');
	$('#exportedRecordsBody').html('');
	$.post(AJAXACTIONS_URL + '?action=records', {
		'show': 'extractAXFR',
		'server': $('#server').val(),
		'zone': zone_id
	}, function(data) {
		response = JSON.parse(data);
		if (typeof response.action !== 'undefined') {
			eval(response.action);
			return false;
		}
		$('#loading_records').css('display', 'none');
		if (typeof(response.message) == 'string') {
			showPopupMessage(response.message);
		} else {
			$('.importAXFRContainer .table-h-scroll').css('display', 'block');
			$('#recordsTable').css('display', 'inline-table');
			$('#recordsTableFoot').css('display', 'inline-table');
			$('#exportedRecordsBody').html('');
			
			$.each(response.records, function(key, record) {
				// these are the records to be imported, this is a global var, used in zone_importExtractedRecords()
				records.push(record);
							
				$('#exportedRecordsBody').append('<tr><td class="checkbox-cell a-l"><label class="s-t"><input id="check_' + key + '" type="checkbox" class="minus-999-em" name="record[' + key +']" value="' + key +'"><span class="checkbox"></span></label></td><td class="a-l overflowHidden"><div class="overflowHiddenContainer"><div class="overflowHiddenContent showImportTitle host-name" title="' + htmlspecialchars(record['shortHost']['title']) + '">' + htmlspecialchars(record['displayHost']) + '</div></div></td><td class="type-column a-l">' + record['type'] + '</td><td class="a-l overflowHidden"><div class="overflowHiddenContainer"><div class="overflowHiddenContent showImportTitle" title="' + htmlspecialchars(record['shortRecord']['title']) +'">' + htmlspecialchars(record['displayRecord']) +'</div></div></td><td class="a-l">' + record['ttl'] + '</td></tr>');
			});
			var unsupported = response.unsupported;
			if (unsupported.length != '') {
				showPopupMessage(__('cannot_add_unsupported_records') + ':<br><br><div class="wb-bw">' + unsupported + '</div>', undefined, function() {
					
					fixPopupPosition('#popup-message');
					setTimeout(function () {
						positionRelative('#popup-message', true);
					}, 1000);
				});
				
			}
			$(".showImportTitle").tooltip({
				track: true,
				delay: 0,
				showURL: false,
				showBody: "<body>",
				fade: 250 
			});
			
			fixPopupPosition('#cloudnspop');
			checkWidth('table-h-scroll');
		}
	});
}

function zone_importTransferDeletionConfirm (warning) {
	if ($('#deleteExisting').is(':checked')) {
		showConfirmation(warning, function(){}, function () {
			$('#deleteExisting').prop('checked', false);
		});
	}
	return true;
}

var importCalled = false;
function zone_importExtractedRecords (zone, warning) {
	if (importCalled == true) {
	   // the function is called and we don't want to import the records every time the button is pushed
	   return false;
	}
	
	importCalled = true;
	blockButton('importRecordsBtn', 'loading', 'block');
	
	var chosenRecords = [];
	// the value is an int from 0 to count($record_we_get_from_dig_axfr)
	$('#exportedRecordsBody input:checked').each(function() {
		// pushing only the records with the checked values
		chosenRecords.push(records[$(this).val()]);
	});
	
	$.post(AJAXACTIONS_URL + '?action=records', {
		'show': 'importExtracted',
		'deleteExisting': $('#deleteExisting').is(':checked') ? 1 : 0,
		'zone': zone,
		'records': JSON.stringify(chosenRecords),
	}, function(response) {
		if (typeof(response.action) != 'undefined') {
			eval(response.action);
		} else if (typeof(response.message) == 'string') {
			showPopupMessage(response.message);
		} else {
			var errors = '';
			var errorsCount = 0;
			$.each(response.message, function(key, error) {
				errors += error + '<br />';
				errorsCount++;
			});
			
			showPopupMessage(errors);
			zone_getRecords();
			zone_checkIfUpdated(zone);
		}
		unBlockButton('importRecordsBtn', 'loading', 'block');
		importCalled = false;
	}, 'json');
}

function toggleRecordTypes() {
	$('#recordTypes label input').prop('disabled', false);
	$('#recordTypes').css('display', 'block');
	if ($('#fileFormat').val() == 'tinydns') {
		$('#recordTypes label input').prop('disabled', 'disabled');
		$('#recordTypes').css('display', 'none');
	}
}

function zone_deleteZone(warning, zone) {
	showConfirmation(warning, function () {
		showSplashScreen();
		$.post(AJAXACTIONS_URL + '?action=main', {
			'type': 'deleteZone',
			'zone': zone
		}, function(data) {
			response = JSON.parse(data);
			hideSplashScreen();
			if (!response.status) {
				showPopupMessage(response.message);
			} else {
				window.location = '/main/';
			}
		});
	});
}

function zone_changeOwnership (zone_name) {
	var newOwner = encodeURIComponent($('#transfer_to').val());
	var customerID = htmlspecialchars($('#customer_id').val());
	
	$.post(AJAXACTIONS_URL + '?action=records', {
		'show': 'changeOwnership',
		'newOwner': newOwner,
		'confirm': $('#confirm').val(),
		'zone': zone_name,
		'customerID' : customerID
	}, function(data) {
		response = JSON.parse(data);
		
		if (response.status == 2) {
			showPopup('records', '&show=confirmChangeOwnership&newOwner=' + newOwner + '&zone=' + zone_name + '&customerID=' + customerID);
		} else if (response.status == 0) {
			if (typeof(response.message) != 'undefined') {
				showPopupMessage(response.message);
			}
		} else {
			window.location = '/main/';
		}
	});
}

function zone_parkedShowTemplate() {
	var template = $('#templates').select().val();
	if (template == 0) {
		$('#showTemplate').html('');
	} else {
		$('#showTemplate').html('<img src="/images/parked/parked-template-' + template + '.jpg" alt="" style="width: 100%; margin: 10px 0;" />');
	}
}

function zone_parkedSaveSettings(domain) {
	
	$.post(AJAXACTIONS_URL + '?action=parked', {
		'action': 'settings',
		'template': $('#templates').select().val(),
		'title': $('#title').val(),
		'keywords': $('#keywords').val(),
		'description': $('#description').val(),
		'contact_form': $("input[type='radio'][name='contact_form']:checked").val(),
		'domain': domain
	}, function(response) {
		if (typeof(response.message) != 'undefined') {
			showPopupMessage(response.message);
		}
	}, 'json');
	return false;
}

function zone_changeSelectRecordsAction (zone) {
	var action = $('#action').val();
	if (action == 'delete') {
		$('#deleteSelected').css('display', 'inline');
		$('#copySelected').css('display', 'none');
		$('#ttlChangeSelected').css('display', 'none');
	} else if (action == 'ttl') {
		$('#ttlChangeSelected').css('display', 'inline');
		$('#deleteSelected').css('display', 'none');
		$('#copySelected').css('display', 'none');
	} else {
		$('#copySelected').css('display', 'inline');
		$('#deleteSelected').css('display', 'none');
		$('#ttlChangeSelected').css('display', 'none');
		if ($('#copySelected').is(':empty')) {
			$('#loading_records_copy').css('display', 'inline');
			showZonesToCopyRecordsFrom(zone);
		}
	}
}

function zone_changeZoneStatus(zone, warning) {
	if (typeof(warning) == 'undefined') {
		executeZoneStatusChange(zone);
	} else {
		showConfirmation(warning, function () {
			executeZoneStatusChange(zone);
		})
	}
}

function deleteSelectedRecords(zone, warning) {
        showConfirmation(warning, function() {
	
		var record = {};
		$('#recordsBody input:checked').each(function() {
			if ($(this).parents('.records.select')[0]) {
				record[$(this).val()] = $(this).val();
			}
		});

		$('#deleteSelected').css('display', 'none');
		$('#loading_records_copy').css('display', 'inline');

		$.post(AJAXACTIONS_URL + '?action=records', {
			'type': 'deleteSelectedRecords',
			'zone': zone,
			'record': JSON.stringify(record)
		}, function(response) {
			if (response.status == 0) {
				$('#deleteSelected').css('display', 'inline');
				$('#loading_records_copy').css('display', 'none');
				showPopupMessage(response.message);
			} else {
				forcedTitleHide();
				zone_getRecords();
				userData();
				if ($('#checkall').prop('checked')) {
					$('#checkall').prop('checked', false);
				}
				zone_checkIfUpdated(zone);
			}
		}, 'json');
		return false;
	});
}

function changeTTLofSelectedRecords (zone) {
	var record = {};
	$('#recordsBody input:checked').each(function() {
		record[$(this).val()] = $(this).val();

	});
	
	$('#ttlChangeSelected').css('display', 'none');
	$('#loading_records_copy').css('display', 'inline');
	
	$.post(AJAXACTIONS_URL + '?action=records', {
		'type': 'changeTTLofSelectedRecords',
		'zone': zone,
		'ttl': $('#ttlValues').val(),
		'record': JSON.stringify(record)
	}, function(response) {
		if (response.status == 0) {
			$('#ttlChangeSelected').css('display', 'inline');
			$('#loading_records_copy').css('display', 'none');
			showPopupMessage(response.message);
		} else {
			forcedTitleHide();
			zone_getRecords();
			if ($('#checkall').prop('checked')) {
				$('#checkall').prop('checked', false);
			}
			zone_checkIfUpdated(zone);
		}
	}, 'json');
	return false;
}

function showZonesToCopyRecordsFrom (zone) {
	
	$.post(AJAXPAGES_URL + '?action=records', {
		'show': 'showZonesToCopyRecordsFrom',
		'zone': zone
	}, function(data) {
		$('#copySelected').html(data);
		$('#loading_records_copy').css('display', 'none');
	});
}

function showImportPage(action, ajaxData) {
	$('#cloudnspop .popup-wraper').css('max-width', '500px');
	showPopup(action, ajaxData, function() {
		$('#cloudnspop .popup-wraper').css('max-width', '700px');
	});
}


function showSOAPage(action, ajaxData) {
	$('#popup-content').css('min-height', '42px');
	showPopup(action, ajaxData, function() {
		$('#popup-content').css('min-height', '300px');
	});
}
function zone_activateRecord(record_id, domain_id) {
	
	$.post(AJAXACTIONS_URL + '?action=records', {
		'show': 'changeRecordStatus',
		'status': '1',
		'record_id': record_id,
		'zone': domain_id
	}, function(response) {
		if (response.status == 0) {
			if (typeof(response.message) != 'undefined') {
				showPopupMessage(response.message);
			} else {
				var show = '';

				$.each(response.errors, function(key, error) {
					$.each(error, function(type, message) {
						if (type != 'colliding') {
							show += message + '<br />';
						}
					});
				});
				showPopupMessage(show);
			}
		} else {
			zone_getRecords();
			zone_checkIfUpdated(domain_id);
		}
	}, 'json');
	return false;

}
function zone_deactivateRecord(record_id, domain_id, warning) {
	showConfirmation(warning, function () {
		$.post(AJAXACTIONS_URL + '?action=records', {
			'show': 'changeRecordStatus',
			'status': '0',
			'record_id': record_id,
			'zone': domain_id
		}, function(response) {
			if (response.status == 0) {
				if (typeof(response.message) != 'undefined') {
					showPopupMessage(response.message);
				} else {
					var show = '';

					$.each(response.errors, function(key, error) {
						$.each(error, function(type, message) {
							show += message + '<br />';
						});
					});
					showPopupMessage(show);
				}
			} else {
				zone_getRecords();
				zone_checkIfUpdated(domain_id);
			}
		}, 'json');
		return false;
	});
}

var activating = false;
function activate_dynamicURL(domain_id, record_id) {
	if (activating == true) {
		return false;
	}
	activating = true;
	blockButton('activateDynURL', 'activatingDynURL', 'block');
	$.post(AJAXACTIONS_URL + '?action=records', {
		'show': 'activateDynamicUrl',
		'record_id': record_id,
		'zone': domain_id
	}, function(response) {
		unBlockButton('activateDynURL', 'activatingDynURL');
		if (response.status == 0) {
			hidePopup();
			showPopupMessage(response.message);
			zone_getRecords();
		} else {
			hideCloudPage();
			zone_getRecords();
			show_dynamicURL(domain_id, record_id);
		}
	}, 'json');
	activating = false;
	return false;
}

function deactivate_dynamicURL(domain_id, record_id, confirmText) {
    showConfirmation(confirmText, function () {
	$('#editDynURL').css('display', 'inline-block');
	$.post(AJAXACTIONS_URL + '?action=records', {
		'show': 'deactivateDynamicUrl',
		'record_id': record_id,
		'zone': domain_id
	}, function(response) {
		if (response.status == 0) {
			hidePopup();
			showPopupMessage(response.message);
			zone_getRecords();
		} else {
			hidePopup();
			zone_getRecords();
			show_dynamicURL(domain_id, record_id);
		}
	}, 'json');
        return false;
    });	
}

var changing = false;
function change_dynamicURL(domain_id, record_id, confirmText) {
	if (changing == true) {
		return false;
	}
	changing = true;
	
        showConfirmation(confirmText, function () {
	$('#editDynURL').css('display', 'inline-block');
	$.post(AJAXACTIONS_URL + '?action=records', {
		'show': 'changeDynamicUrl',
		'record_id': record_id,
		'zone': domain_id
	}, function(response) {
		if (response.status == 0) {
			hidePopup();
		} else {
			changing = false;
			hidePopup();
			show_dynamicURL(domain_id, record_id);
			showPopupMessage(response.message);
		}
	}, 'json');
        return false;
    });
    changing = false;
}

function show_dynamicURL(domain_id, record_id) {
	showPopup('records', '&show=dynamicUrl&zone=' + domain_id + '&record=' + record_id);
}

function zone_showFailover (zone_id, record_id, page) {
	var pageParam = '';
	if (typeof(page) != 'undefined') {
		pageParam = '&page=' + page;
	}
	
	var scroll = $(window).scrollTop();
	$.post(AJAXACTIONS_URL + '?action=records', {
		'type': 'failover',
		'zone': zone_id,
		'record_id': record_id
	}, function(response) {
		if (typeof(response.action) !== 'undefined') {
			eval(response.action);
		} else {
			if (response.status == 0) {
				showPopup('records', '&show=failover&zone=' + zone_id + '&record=' + record_id + pageParam, function () {
					$(window).scrollTop(scroll);
				});
			} else {
				window.location = '/failover-manage/domain/' + zone_id + '/record/' + record_id + '/';
			}
		}
	}, 'json');
	return false;
}

function zone_failoverChangeType () {
	var foType = parseInt($('#fo_check_type').val());
	$('.monitoringType').css('display', 'none');
	$('.monitoringType'+ foType).css('display', '');
		
	fixPopupPosition('#cloudnspop');
}
function zone_failoverChangeDownEvent () {
	var downEventHandler = $('#fo_down_event_handler').val();
	$('.monitoringDownEvent').css('display', 'none');
	$('.monitoringDownEvent'+ downEventHandler).css('display', '');
	
	// down event handler - monitoring
	if (downEventHandler == 0) {
		$('#fo_up_handler_active').attr('disabled', 'disabled');
	} else {
		$('#fo_up_handler_active').removeAttr('disabled');
	}
	
	if (downEventHandler != 2) {
		$('#fo_main_ip').attr('readonly', 'readonly');
	} else {
		$('#fo_main_ip').removeAttr('readonly');
	}
	
	fixPopupPosition('#cloudnspop');
}

function zone_failoverToggleMailInput() {
	$('#notification_mail').prop('disabled', false);
	if ($('#mail_notifications_disable').is(':checked')) {
		$('#notification_mail').prop('disabled', true);
	}
}

function zone_failoverActivate (zone_id, record_id) {
	$.post(AJAXACTIONS_URL + '?action=records', {
		'type': 'activateFailover',
		'zone': zone_id,
		'record_id': record_id,
		'check_type': $('#fo_check_type').val(),
		'monitoring_region': $('#fo_monitoring_region').val(),
		'check_period': $('#fo_check_period').val(),
		'main_ip': $('#fo_main_ip').val(),
		'http_host': $('#fo_http_host').val(),
		'http_port': $('#fo_http_port').val(),
		'http_path': $('#fo_http_path').val(),
		'http_content': $('#fo_http_content').val(),
		'port': $('#fo_port').val(),
		'dns_host': $('#fo_dns_host').val(),
		'dns_type': $('#fo_dns_type').val(),
		'dns_response': $('#fo_dns_response').val(),
		'down_event_handler': $('#fo_down_event_handler').val(),
		'up_event_handler': $('#fo_up_event_handler').val(),
		'backup_ip_1': $('#fo_backup_ip_1').val(),
		'backup_ip_2': $('#fo_backup_ip_2').val(),
		'backup_ip_3': $('#fo_backup_ip_3').val(),
		'backup_ip_4': $('#fo_backup_ip_4').val(),
		'backup_ip_5': $('#fo_backup_ip_5').val(),
		'mail_notifications': $('#mail_notifications_enable').is(':checked') ? 1 : 0,
		'notification_mail': $('#notification_mail').val(),
		'state': $('#monitoring_state_active').is(':checked') ? 1 : 0,
		'deactivate_record': $('#fo_deactivate_record').is(':checked') ? 1 : 0,
		'latency_limit': $('#fo_latency_limit').val(),
		'ping_timeout': $('#fo_ping_timeout').val(),
		'http_request_type': $('#http_request_type').val(),
	}, function(response) {
		if (typeof(response.action) !== 'undefined') {
			eval(response.action);
		} else {
			if (!response.status) {
				showPopupMessage(htmlspecialchars(response.message));
			} else {
				window.location = '/failover-manage/domain/' + zone_id + '/record/' + record_id + '/';
			}
		}
	}, 'json');
	return false;
}
function zone_failoverModify (zone_id, record_id, page) {
	$.post(AJAXACTIONS_URL + '?action=records', {
		'type': 'modifyFailover',
		'zone': zone_id,
		'record_id': record_id,
		'check_type': $('#fo_check_type').val(),
		'monitoring_region': $('#fo_monitoring_region').val(),
		'check_period': $('#fo_check_period').val(),
		'main_ip': $('#fo_main_ip').val(),
		'http_host': $('#fo_http_host').val(),
		'http_port': $('#fo_http_port').val(),
		'http_path': $('#fo_http_path').val(),
		'http_content': $('#fo_http_content').val(),
		'port': $('#fo_port').val(),
		'dns_host': $('#fo_dns_host').val(),
		'dns_type': $('#fo_dns_type').val(),
		'dns_response': $('#fo_dns_response').val(),
		'down_event_handler': $('#fo_down_event_handler').val(),
		'up_event_handler': $('#fo_up_event_handler').val(),
		'backup_ip_1': $('#fo_backup_ip_1').val(),
		'backup_ip_2': $('#fo_backup_ip_2').val(),
		'backup_ip_3': $('#fo_backup_ip_3').val(),
		'backup_ip_4': $('#fo_backup_ip_4').val(),
		'backup_ip_5': $('#fo_backup_ip_5').val(),
		'mail_notifications': $('#mail_notifications_enable').is(':checked') ? 1 : 0,
		'notification_mail': $('#notification_mail').val(),
		'state': $('#monitoring_state_active').is(':checked') ? 1 : 0,
		'deactivate_record': $('#fo_deactivate_record').is(':checked') ? 1 : 0,
		'latency_limit': $('#fo_latency_limit').val(),
		'ping_timeout': $('#fo_ping_timeout').val(),
		'http_request_type': $('#http_request_type').val(),
	}, function(response) {
		if (typeof(response.action) !== 'undefined') {
			eval(response.action);
		} else {
			if (!response.status) {
				showPopupMessage(htmlspecialchars(response.message));
			} else {
				showPopupMessage(htmlspecialchars(response.message), function() {
				if (response.status == 1) {
					window.location = '/failover-manage/domain/' + zone_id + '/record/' + record_id + '/';
				}
			});
			}
		}
	}, 'json');
	return false;
}
function zone_failoverDeactivate(zone_id, record_id, page, warning) {
	var pageParam = '';
	if (typeof(page) != 'undefined') {
		pageParam = '&page=' + page;
	}
	showConfirmation(warning, function () {
		$.post(AJAXACTIONS_URL + '?action=records', {
			'type': 'deactivateFailover',
			'zone': zone_id,
			'record_id': record_id
		}, function(response) {
			if (typeof(response.action) !== 'undefined') {
				eval(response.action);
			} else {
				if (!response.status) {
					showPopupMessage(response.message);
				} else {
					window.location = '/records/domain/' + zone_id + '/';
				}
			}
		}, 'json');
		return false;
	});
}
function zone_failoverMonitoringLog (zone_id, record_id, page, select, type, sortBy) {
	if (typeof page === 'undefined') {
		page = 1;
	}
	var value = '';
	if (select !== '') {
		value = $(select).val();
		sortBy = sortBy + '&' + type + '=' + value;
	}
	insideCloudPage('fo_monitoring_table', 'records', '&show=failoverMonitoringLog&zone=' + zone_id + '&record_id=' + record_id + '&page=' + page + sortBy);
	return false;
}
function zone_failoverActionsLog (zone_id, record_id, page) {
	if (typeof page === 'undefined') {
		page = 1;
	}
	insideCloudPage('fo_actions_table', 'records', '&show=failoverActionsLog&zone='+ zone_id +'&record_id='+ record_id +'&page='+page);
	return false;
}

function failover_showNotifications (record_id, page, domain_id) {
	if (typeof page === 'undefined') {
		page = 1;
	}
	
	showPopup("records", "&show=failover-notifications&record=" + record_id + "&zone=" + domain_id + "&page=" + page);
	return false;
}

function failover_showNotificationsTable (record_id, page, domain_id) {
	if (typeof page === 'undefined') {
		page = 1;
	}
	
	insideCloudPage("notifications", "records", "&show=notifications-table&record=" + record_id + "&zone=" + domain_id + "&page=" + page);
	return false;
}

function failover_createNotification (record_id, domain_id) {
	var type = $('#type').val();
	var value = '';
	var code = '';
	var id = '';
	if (type == '1') {
		value = $('#email').val();
	} else if (type == 2 || type == 3) {
		value = $('#url').val();
	} else if (type == 4) {
		code = $('#telnocc').val();
		value = $('#telno').val();
	} else if (type == 5) {
		value = $('#message').val();
		code = $('#botToken').val();
		id = $('#chatID').val();
	} else {
		value = $('#discordMessage').val();
		code = $('#discordToken').val();
		id = $('#discordChatID').val();
	}
	
	$.post(AJAXACTIONS_URL + '?action=records', {
		'type': 'create-failover-notification',
		'record_id': record_id,
		'zone': domain_id,
		'nType': type,
		'value': value,
		'code': code,
		'id': id
	}, function(response) {
		if (!response.status) {
			showPopupMessage(response.message);
		} else {
			showPopupMessage(response.message);
			failover_showNotifications(record_id, 1, domain_id);
		}
	}, 'json');
}

function failover_deleteNotification (id, record_id, domain_id, page, warning) {
	showConfirmation(warning, function () {
		$.post(AJAXACTIONS_URL + '?action=records', {
			'type': 'delete-failover-notification',
			'record_id': record_id,
			'zone': domain_id,
			'id': id
		}, function(response) {
			if (!response.status) {
				showPopupMessage(response.message);
			} else {
				failover_showNotifications(record_id, page, domain_id);
			}
		}, 'json');
	});
}

function equalizeFOHostnameValues (element) {
	var elementClass = $(element).attr("class");
	var value = $(element).val();
	
	if (elementClass == 'fo-domain' || elementClass == 'fo-domainm') {
		$('.fo-domain').val(value);
		$('.fo-domainm').val(value);
	}
	if (elementClass == 'fo-port' || elementClass == 'fo-portm') {
		$('.fo-port').val(value);
		$('.fo-portm').val(value);
	}
	if (elementClass == 'fo-path' || elementClass == 'fo-pathm') {
		$('.fo-path').val(value);
		$('.fo-pathm').val(value);
	}
}

function zone_getSecondaryZoneFile (zone_id) {
	showSplashScreen();
	$.post(AJAXACTIONS_URL + '?action=slave', {
		'type': 'getSecondaryZoneFile',
		'zone': zone_id
	}, function(response) {
		hideSplashScreen();
		if (!response.status) {
			showPopupMessage(response.message);
		} else {
			var blob = new Blob([response.file], { type: "application/octetstream" });
			var isIE = false || !!document.documentMode;
                    if (isIE) {
                        window.navigator.msSaveBlob(blob, fileName);
                    } else {
			var url = URL.createObjectURL(blob);
			var atag = $('<a />', {
			  'href': url,
			  'download': response.zone,
			  'text': "click"
			}).hide().appendTo("body")[0].click();

			URL.revokeObjectURL(url);
                    }
		}
	}, 'json');
}

/* ********************* */
/* PROFILE               */
/* ********************* */
function profile_saveSubscriptions() {
	$.post(AJAXACTIONS_URL + '?action=profile', {
		'type': 'saveMailSettings',
		'form': {
			'domain_expire': $('#domain_expire').is(':checked') ? 1 : 0,
			'domain_promotions': $('#domain_promotions').is(':checked') ? 1 : 0,
			'premium_expire': $('#premium_expire').is(':checked') ? 1 : 0,
			'premium_promotions': $('#premium_promotions').is(':checked') ? 1 : 0,
			'ssl_expire': $('#ssl_expire').is(':checked') ? 1 : 0,
			'ssl_promotions': $('#ssl_promotions').is(':checked') ? 1 : 0,
			'monitoring_expire': $('#monitoring_expire').is(':checked') ? 1 : 0,
			'monitoring_promotions': $('#monitoring_promotions').is(':checked') ? 1 : 0,
			'newsletter': $('#newsletter').is(':checked') ? 1 : 0,
			'maintenance': $('#maintenance').is(':checked') ? 1 : 0,
			'failover_weekly': $('#failover_weekly').is(':checked') ? 1 : 0,
			'monitoring_weekly': $('#monitoring_weekly').is(':checked') ? 1 : 0,
			'free_ssl_notify': $('#free_ssl_notify').is(':checked') ? 1 : 0
		}
	}, function(response) {
		if (typeof(response.action) != 'undefined') {
			eval(response.action);
		} else {
			showPopupMessage(response.message);
		}
	}, 'json');
}

function showMHBody(num) {
	$('#MHBody' + num).toggle();
	$('#MHBody' + num + ' td').css('background-color', '#EEEBEB');
	$(this).css('background-color', '#EEEBEB');
}

function showMHMessage (message_id) {
	$.post(AJAXACTIONS_URL + '?action=profile', {
		'show': 'showMessage',
		'id': message_id
	}, function(response) {
		
	}, 'json');
}

function webAccess_changeIpRestriction() {
	$.post(AJAXACTIONS_URL + '?action=profile', {
		'type': 'changeIpRestriction',
		'restriction_mode': $('#change_ip_restriction').is(':checked') ? 1 : 0

	}, function(response) {
		if (typeof(response.action) != 'undefined') {
			eval(response.action);
		} else {
			if (response.status == 1) {
				window.location.href = '/profile/sub-page/web-access/';
			} else {
				showPopupMessage(response.message);
			}
		}
	}, 'json');
}

function webAccess_addNewIp() {
	$.post(AJAXACTIONS_URL + '?action=profile', {
		'type': 'webAccess_addNewIP',
		'allowed_ip': $('#allowed_ip').val()

	}, function(response) {
		if (response.status == 1) {
			insideCloudPage("IPlist", "profile", "&show=webAccess_getIPs");
			$('#allowed_ip').val('');
		} else {
			showPopupMessage(response.message);
		}
	}, 'json');
}

function webAccess_deleteIP(id, warning) {
	showConfirmation(warning, function () {
		$.post(AJAXACTIONS_URL + '?action=profile', {
			'type': 'webAccess_deleteIP',
			'row_id': id

		}, function(response) {
			if (response.status == 1) {
				insideCloudPage("IPlist", "profile", "&show=webAccess_getIPs");
			} else {
				showPopupMessage(response.message);
			}
		}, 'json');
	});
}

function webAccess_enable2FA() {
	$.post(AJAXACTIONS_URL + '?action=profile', {
		'type': 'webAccess_enable2FA'

	}, function(response) {
		if (response.status == 1) {
			showPopup("profile", "&show=webAccess_show2faQR", null, function(){
				fixPopupPosition('#cloudnspop', true, true);
			});
		} else {
			showPopupMessage(response.message);
		}
	}, 'json');
}

function webAccess_activate2FA() {
	$.post(AJAXACTIONS_URL + '?action=profile', {
		'type': 'webAccess_activate2FA',
		'token': $('#login2FAToken').val(),
		'password': $('#password').val()

	}, function(response) {
		if (response.status == 1) {
			insideCloudPage("show2FA", "profile", "&show=webAccess_show2FA");
			hidePopup();
		}
		showPopupMessage(response.message);
	}, 'json');
}

function webAccess_deactivate2FA() {
	$.post(AJAXACTIONS_URL + '?action=profile', {
		'type': 'webAccess_deactivate2FA',
		'password': $('#depassword').val(),
		'token': $('#detoken2fa').val()

	}, function(response) {
		if (response.status == 1) {
			insideCloudPage("show2FA", "profile", "&show=webAccess_show2FA");
		}
		showPopupMessage(response.message);
	}, 'json');
}

function webAccess_show2faSecret () {
	$.post(AJAXACTIONS_URL + '?action=profile', {
		'type': 'webAccess_show2faSecret',
		'password': $('#password').val(),
		'token': $('#token2fa').val()

	}, function(response) {
		if (response.status == 1) {
			showPopup('profile', '&show=webAccess_show2faSecret');
		} else {
			showPopupMessage(response.message);
		}
	}, 'json');
}

function profile_doDeposite (type_id) {
	$.post(AJAXACTIONS_URL + '?action=cart', {
		'type': 'addDeposit',
		'type_id': type_id,
		'amount': $('#amount').val()
	}, function(response) {
		if (response.status == 0) {
			if (typeof response.redirect != 'undefined') {
				window.location.href = response.redirect;
				return false;
			}
			showPopupMessage(response.message);
		} else {
			window.location.href = '/order/step/1/';
		}
	}, 'json');
}

function profile_saveWebSettings () {
	$.post(AJAXACTIONS_URL + '?action=profile', {
		'type': 'saveWebSettings',
		'rows_per_page': $('#rows_per_page').val(),
		'notes': $('#notes').is(':checked') ? 1 : 0,
		'disable_records': $('#disableRecords').is(':checked') ? 1 : 0,
		'enable_records_pagination': $('#recordsPagination').is(':checked') ? 1 : 0,
		'groups': $('#groups').is(':checked') ? 1 : 0,
		'default_ttl': $('#default_ttl').val(),
		'notify_on_login': $('#notifyOnLogin').is(':checked') ? 1 : 0,
		'preferred_currency': $('#preferred_currency').val(),
		'default_dashboard': $('#default_dashboard').val(),
	}, function(response) {
		if (typeof response.action !== 'undefined') {
			eval(response.action);
			return false;
		}
		if (response.status == 0) {
			if (typeof(response.message) == 'object') {
				$.each(response.message, function(type, message) {
					var element = $('#' + type);
					element.attr('title', message);
					element.tipsy({
						gravity: 'w',
						trigger: 'manual',
						html: false
					});
					element.tipsy('show');
					$(window).resize(function(){
						element.tipsy('show');
					});
				});
			} else {
				showPopupMessage(response.message);
			}
		} else {
			showPopupMessage(response.message);
		}
	}, 'json');
}

function profile_saveAccountSettings () {
	$.post(AJAXACTIONS_URL + '?action=profile', {
		'type': 'saveAccountSettings',
		'balance_notify': $('#balanceNotify').val(),
		'additional_email': $('#additionalMail').val(),
		'invocies_email': $('#invoicesMail').val(),
		'time_zone': $('#timeZone').val(),
		'remaining_zones_notification': $('#remainingZonesNotification').val(),
		'restricted_invoice_download': $('#restrictedInvoiceDownload').is(':checked') ? 1 : 0,
		'monitoring_service_email': $('#monitoringServiceEmail').val()
	}, function(response) {
		if (typeof response.action !== 'undefined') {
			eval(response.action);
			return false;
		}
		if (response.status == 0) {
			if (typeof(response.message) == 'object') {
				$.each(response.message, function(type, message) {
					var element = $('#' + type);
					element.attr('title', message);
					element.tipsy({
						gravity: 'w',
						trigger: 'manual',
						html: false
					});
					element.tipsy('show');
					$(window).resize(function(){
						element.tipsy('show');
					});
				});
			} else {
				showPopupMessage(response.message);
			}
		} else {
			showPopupMessage(response.message);
		}
	}, 'json');
}

function profile_saveSOASettings () {
	$.post(AJAXACTIONS_URL + '?action=profile', {
		'type': 'saveSOASettings',
		'admin_mail': $('#soaAdminMail').val(),
		'primary_ns': $('#soaServer').val(),
		'refresh': $('#soaRefresh').val(),
		'retry': $('#soaRetry').val(),
		'expire': $('#soaExpire').val(),
		'ttl': $('#soaTtl').val()
	}, function(response) {
		if (typeof response.action !== 'undefined') {
			eval(response.action);
			return false;
		}
		if (response.status == 0) {
			if (typeof(response.message) == 'object') {
				$.each(response.message, function(type, message) {
					var element = $('#' + type);
					element.attr('title', message);
					element.tipsy({
						gravity: 'w',
						trigger: 'manual',
						html: false
					});
					element.tipsy('show');
					$(window).resize(function(){
						element.tipsy('show');
					});
				});
			} else {
				showPopupMessage(response.message);
			}
		} else {
			showPopupMessage(response.message);
		}
	}, 'json');
}

function profile_changePassword () {
	$.each($('.input-text-big'), function (index, element) {
		$(element).tipsy('hide');
	});
	$.post(AJAXACTIONS_URL + '?action=profile', {
		'type': 'changePassword',
		'current_password': $('#current_password').val(),
		'new_password': $('#new_password').val(),
		'verify_password': $('#verify_password').val()
	}, function(response) {
		if (typeof response.action !== 'undefined') {
			eval(response.action);
			return false;
		}
		if (response.status == 0) {
			if (typeof(response.message) == 'object') {
				$.each(response.message, function(type, message) {
					var element = $('#' + type);
					element.attr('title', message);
					element.tipsy({
						gravity: 'w',
						trigger: 'manual',
						html: false
					});
					element.tipsy('show');
					$(window).resize(function(){
						element.tipsy('show');
					});
				});
			} else {
				showPopupMessage(response.message);
			}
		} else {
			showPopupMessage(response.message, function() {
				window.location = '/';
                        });
		}
	}, 'json');
}

function profile_changeMail () {
	
	$.each($('.input-text-big'), function (index, element) {
		$(element).tipsy('hide');
	});
	$.post(AJAXACTIONS_URL + '?action=profile', {
		'type': 'changeMail',
		'new_mail': $('#new_mail').val(),
		'verify_mail': $('#verify_mail').val(),
		'password': $('#password').val()
	}, function(response) {
		if (typeof response.action !== 'undefined') {
			eval(response.action);
			return false;
		}
		if (response.status == 0) {
			if (typeof(response.message) == 'object') {
				$.each(response.message, function(type, message) {
					var element = $('#' + type);
					element.attr('title', message);
					element.tipsy({
						gravity: 'w',
						trigger: 'manual',
						html: false
					});
					element.tipsy('show');
					$(window).resize(function(){
						element.tipsy('show');
					});
				});
			} else {
				showPopupMessage(response.message);
			}
		} else {
			showPopupMessage(response.message);
		}
	}, 'json');
}

var blockConstactsSave = false;
function profile_saveContactDetails () {
	var mobile = false;
	if ($('body').width() < 800) {
		mobile = true;
	}
	if (blockConstactsSave === true) {
		return false;
	}
	blockConstactsSave = true;
	blockButton('updateContacts', 'checkout_loading');
	$.each($('.input-text'), function (index, element) {
		$(element).tipsy('hide');
		$(element).removeClass('error');
	});
	$('.select').tipsy('hide');
	$.post(AJAXACTIONS_URL + '?action=profile', {
		'type': 'saveContactDetails',
		'name': $('#name').val(),
		'company': $('#company').val(),
		'vat': $('#vat').val(),
		'eik': $('#eik').val(),
		'address': $('#address').val(),
		'zip': $('#zip').val(),
		'city': $('#city').val(),
		'state': $('#state').val(),
		'country': $('#country').val(),
		'telno': $('#telno').val(),
		'telnocc': $('#telnocc').val(),
		'faxno': $('#faxno').val(),
		'faxnocc': $('#faxnocc').val(),
		'password': $('#password').val()
	}, function(response) {
		if (typeof response.action !== 'undefined') {
			eval(response.action);
			return false;
		}
		blockConstactsSave = false;
		unBlockButton('updateContacts', 'checkout_loading');
		$('#password').val('');
		if (response.status == 0) {
			if (typeof(response.errors) == 'object') {
				if (mobile == true) {
					var mobileErrorMessage = '';
					var errorCounter = 0;
				}
				$.each(response.errors, function(type, message) {
					var element = $('#' + type);
					element.addClass('error');
					if (mobile == true) {
						var errorType = $('#' + type + 'Label').text();
						if (type == 'telnocc' || type == 'telno') {
							errorType = $('#telnoLabel').text();
						}
						if (type == 'faxnocc' || type == 'faxno') {
							errorType = $('#faxnoLabel').text();
						}
						errorCounter++;
						mobileErrorMessage += "<strong>" + errorType + "</strong>" + "<br>" + message + "<br><br>";
					} else {
						if (type == 'telnocc' || type == 'faxnocc') {
							var tipsyGravity = 'e';
						} else {
							var tipsyGravity = 'w';
						}
						element.attr('title', message);
						element.tipsy({
							gravity: tipsyGravity,
							trigger: 'manual',
							html: true
						});
						element.tipsy('show');
						$(window).resize(function(){
							element.tipsy('show');
						});
					}
				});
				if (mobile == true) {
					if (errorCounter < 2) {
						mobileErrorMessage = mobileErrorMessage.substring(0, mobileErrorMessage.lastIndexOf("<br>"));
					}
					showPopupMessage(__('following_error_occured') + ":<br><br>" + mobileErrorMessage);
				}
			} else {
				showPopupMessage(response.errors);
			}
		} else {
			showPopupMessage(response.message);
		}
	}, 'json');
}

/* ********************* */
/* API-HELP              */
/* ********************* */
function toggleMenu(act) {
	$('li#' + act + ' ul.' + act).toggle('fast');
	if ($('li#' + act).attr('class') == 'open') {
		$('li#' + act).removeClass('open').addClass('closed');
		$('li#' + act + ' a img.'+ act).attr('src', '/images/icons/nav-plus.gif');
	} else {
		$('li#' + act).removeClass('closed').addClass('open');
		$('li#' + act + ' img.'+ act).attr("src", "/images/icons/nav-minus.gif");
	}
	
	$('li#' + act + ' li').css('list-style-image', 'none');

}

/* ********************* */
/* ORDERS                */
/* ********************* */
function refreshPaymentMethods() {
	var country = $('#orderCountry').val();
	var currency = $('input[name=currency]:checked').val();
	$('.paymentMethod').hide();
	$('.paymentMethod'+ currency +'All').show();
	$('.paymentMethod'+ currency + country).show();
	
	$('.paymentMethodDisabled' + country).hide();
	
	$('.paymentMethod:visible input:enabled:first').prop('checked', true);
}

/* ********************* */
/* DNS SERVERS           */
/* ********************* */
function DNServer_addToCart(location, server) {
	$.post(AJAXACTIONS_URL + '?action=cart', {
		'type': 'addServer',
		'location': location,
		'server': server
	}, function(response) {
		if (!response.status) {
			showPopupMessage(response.message);
		} else {
			window.location.href = '/order/step/1/';
		}
	}, 'json');
}

// Global execution code
function keyUpHandler(key) {
	// Escape
	if (key == 27) {
		// confirmation popup
		if ($('#popup-confirmation').hasClass('show')) {
			hideConfirmation(0);
			return;
		}
		// cloud message - old design
		else if ($('#cloudMessage:visible').length > 0) {
			hideCloudMessage(0);
			return;
		}
		// popup message - new design
		else if ($('#popup-message').hasClass('show')) {
			hidePopupMessage(0);
			return;
		}
		
		// cloud page - old design
		else if ($('#cloudPage:visible').length > 0) {
			hideCloudPage(0);
			return;
		}
		
		// popup - new design
		else if ($('#cloudnspop').hasClass('show')) {
			hidePopup(0);
			return;
		}
	}
	
	// enter
	if (key == 13) {
		// confirmation popup
		if ($('#popup-confirmation').hasClass('show')) {
			hideConfirmation(1);
			return;
		}
	}
	
	// space
	if (key == 32) {
		// confirmation popup
		if ($('#popup-confirmation').hasClass('show')) {
			hideConfirmation(1);
			return false;
		}
	}
}
$(function() {
	$(document).keyup(function(event) {
		return keyUpHandler(event.which);
	});
});

/* ********************* */
/* DOMAINS PRICING LIST  */
/* ********************* */

function domains_changeCategory (tab) {
	/* the two tabs */
	$('ul.domainCategorieTabs li').removeClass('active');
	$('#' + tab).addClass('active');
	
	/* showing and hiding the different categories depending on which tab is clicked */
	$('.tlds').toggle();
};

function refreshCountryPaymentMethods() {
	$('.payment-method').hide();
	$('.default_method').show();
	$('.' + $('#country').val() + '_method').show();
	$('.' + $('#country').val() + '_disabled_method').hide();
}

function checkUncheckAll (controller, container, exclude, excludeClass) {
	if (typeof(exclude) == 'undefined') {
		exclude = 'undefinedID';
	}
	if (typeof(excludeClass) == 'undefined') {
		excludeClass = 'undefinedClass';
	}
	var isChecked = $('#' + controller).prop('checked');
	$('#' + container).find('input[type="checkbox"]').not('#' + exclude).not('.' + excludeClass).prop('checked', isChecked);
	$('#' + container).find('tr').not('#' + exclude).not('.' + excludeClass).removeClass('select');
	if (isChecked === true) {
		$('#' + container).find('tr').not('#' + exclude).not('.' + excludeClass).addClass('select');
	}
}

function markRowSelected(selector, row) {
	var isChecked = $(selector).prop('checked');
	
	$('#' + row).removeClass('select');
	if (isChecked === true) {
		$('#' + row).addClass('select');
	}

}

/* *************************** */
/* GLOBAL AND USERS TEMPLATES  */
/* *************************** */

function templates_updateRecordHost (domain) {
	var host = htmlspecialchars($('#host').val());
	
	var explodedHostName = shortenLongString(host + '.' + domain, 25);
	var checked = '';
	if ($('#wr').is(':checked')) {
		checked = 'checked="checked"';
	}
	
	var forwww = '';
	forwww += '<div>';
	forwww +=	'<label class="label-auto" for="wr">';
		
	forwww +=		'<input type="checkbox" name="wr" id="wr" onClick="templates_updateWR(\'' + domain + '\');" ' + checked + '/> ';
	forwww +=			'<span class="checkbox"></span>';
	forwww +=			'Create Web Redirect for the root domain to&nbsp;http://';
	forwww +=			'<span class="newHost" title="http://www.' + domain + '">www.' + domain + '</span>';
	forwww +=		'</div>';
	forwww +=	'</label>';
	forwww += '</div>'

	if (host != 'www') {
		
		$.each($('.WR'), function (index, element) {
			$(element).tipsy('hide');
		});
		$('#forwww').empty();
		$('#WRrecord').remove();
	} else {
		$('#forwww').html(forwww);
	}

	$('div.newHost').html('');
	$('div.newHost').html(host +'.'+ domain);
	$("div.newHost").prop('title', explodedHostName);
	$("div.newHost, span.newHost").tooltip({
		track: true,
		delay: 0,
		showURL: false,
		showBody: "<body>",
		fade: 250 
	});
}

function templates_updateWR (domain) {
	var host = htmlspecialchars($('#host').val());
	
	$.each($('.WR'), function (index, element) {
		$(element).tipsy('hide');
	});
	$('#WRrecord').remove();
	if ($('#wr').is(':checked') && host == 'www') {
		$('#templatesRecordsBody').append('<tr id="WRrecord"><td class="checkbox-cell a-l"><label class="s-t"><input id="check_wrcheck" type="checkbox" value="wrcheck" checked="checked"><span class="checkbox"></span></label></td><td class="addRecordField host-column a-l overflowHidden"><div class="WR overflowHiddenContainer"><div class="showWRtitle overflowHiddenContent" title="' + domain + '">'+ domain + '</div></div></td><td>WR</td><td class="pointsto-column overflowHidden"><div class="overflowHiddenContainer"><div class="overflowHiddenContent showWRtitle" title="http://' + host +'.'+ domain + '">http://www.'+ domain + '</div></div></td><td>3600</td></tr>');
	}
	
	$(".showWRtitle").tooltip({
		track: true,
		delay: 0,
		showURL: false,
		showBody: "<body>",
		fade: 250 
	});
	fixPopupPosition('#cloudnspop');
}

function templates_enableService (domain, service) {
	$.each($('.' + service), function (index, element) {
		$(element).tipsy('hide');
	});
	$('#WRrecord').remove();
	if ($('#' + service).is(':checked')) {
		$('#templatesRecordsBody').append('<tr id="' + service + '"><td class="' + service + ' addRecordField">'+ domain + '</td><td>WR</td><td><div>http://</div><div class="showTitle" title="' + host +'.'+ domain + '>' + host +'.'+ domain + '</div></td><td>3600</td></tr>');
	}
}

function insertARecords (domain, template) {
	var host = htmlspecialchars($('#host').val());
	
	$.each($('.addRecordField'), function (index, element) {
		$(element).tipsy('hide');
	});
	
	var records = '';
	if (template == 'blogger') {
		records += '<tr class="Arecord"><td class="checkbox-cell a-l"><label class="s-t"><input id="check_1" type="checkbox" value="1" checked="checked"><span class="checkbox"></span></label></td><td class="A addRecordField host-column a-l overflowHidden"><div class="overflowHiddenContainer"><div title="'+ domain +'" class="overflowHiddenContent showArecordTitle">'+ domain + '</div></div></td><td>A</td><td class="pointsto-column a-l overflowHidden"><div class="overflowHiddenContainer"><div title="216.239.32.21" class="showArecordTitle overflowHiddenContent">216.239.32.21</div></div></td><td>3600</td></tr>';
		records += '<tr class="Arecord"><td class="checkbox-cell a-l"><label class="s-t"><input id="check_2" type="checkbox" value="2" checked="checked"><span class="checkbox"></span></label></td><td class="A addRecordField host-column a-l overflowHidden"><div class="overflowHiddenContainer"><div title="'+ domain +'" class="overflowHiddenContent showArecordTitle">'+ domain + '</div></div></td><td>A</td><td class="pointsto-column a-l overflowHidden"><div class="overflowHiddenContainer"><div title="216.239.34.21" class="showArecordTitle overflowHiddenContent">216.239.34.21</div></div></td><td>3600</td></tr>';
		records += '<tr class="Arecord"><td class="checkbox-cell a-l"><label class="s-t"><input id="check_3" type="checkbox" value="3" checked="checked"><span class="checkbox"></span></label></td><td class="A addRecordField host-column a-l overflowHidden"><div class="overflowHiddenContainer"><div title="'+ domain +'" class="overflowHiddenContent showArecordTitle">'+ domain + '</div></div></td><td>A</td><td class="pointsto-column a-l overflowHidden"><div class="overflowHiddenContainer"><div title="216.239.36.21" class="showArecordTitle overflowHiddenContent">216.239.36.21</div></div></td><td>3600</td></tr>';
		records += '<tr class="Arecord"><td class="checkbox-cell a-l"><label class="s-t"><input id="check_4" type="checkbox" value="4" checked="checked"><span class="checkbox"></span></label></td><td class="A addRecordField host-column a-l overflowHidden"><div class="overflowHiddenContainer"><div title="'+ domain +'" class="overflowHiddenContent showArecordTitle">'+ domain + '</div></div></td><td>A</td><td class="pointsto-column a-l overflowHidden"><div class="overflowHiddenContainer"><div title="216.239.38.21" class="showArecordTitle overflowHiddenContent">216.239.38.21</div></div></td><td>3600</td></tr>';
	} else if (template == 'shopify') {
		records += '<tr class="Arecord"><td class="checkbox-cell a-l"><label class="s-t"><input id="check_1" type="checkbox" value="1" checked="checked"><span class="checkbox"></span></label></td><td class="A addRecordField noHost host-column a-l overflowHidden"><div class="overflowHiddenContainer"><div title="'+ domain +'" class="overflowHiddenContent showArecordTitle">' + domain + '</div></div></td><td>A</td><td class="pointsto-column a-l overflowHidden"><div class="overflowHiddenContainer"><div title="' + $('#ltoken').val() + '" class="newPointsTo record overflowHiddenContent showArecordTitle">' + $('#ltoken').val() +'</div></div></td><td>3600</td></tr>';
	}
	
	if (host == 'www') {
		$('.Arecord').remove();
		$('#templatesRecordsBody').prepend(records);
	} else {
		$('.Arecord').remove();
	}
	
	$(".showArecordTitle").tooltip({
		track: true,
		delay: 0,
		showURL: false,
		showBody: "<body>",
		fade: 250 
	});
}

function templates_updateRecordstokens (domain, record) {
	var stoken = htmlspecialchars($('#stoken').val());
	var ltoken = htmlspecialchars($('#ltoken').val());
	
	var newRecord = '';
	if(typeof(record) != "undefined") {
		newRecord = '.' + record;
		if (record == '') {
			newRecord = record;
		}
	}
	
	var explodedLtokenName = shortenLongString(ltoken + newRecord, 25);
	var explodedStokenName = shortenLongString(stoken + '.' + domain, 25);
	
	if(typeof(stoken) != "undefined" && stoken !== null) {
		$('#newStoken').html(stoken + '.' + domain);
		$('#newStoken').prop('title', explodedStokenName);
		$('#newStoken').addClass('showRecordTitle');
	}
	if(typeof(ltoken) != "undefined" && ltoken !== null) {
		$('#newLtoken').html(ltoken + newRecord);
		$('#newLtoken').prop('title', explodedLtokenName);
		$('#newLtoken').addClass('showRecordTitle');
	}
	checkWidth('table-h-scroll.templates-table');
	$(".showRecordTitle").tooltip({
		track: true,
		delay: 0,
		showURL: false,
		showBody: "<body>",
		fade: 250 
	});
}

function templates_updateRecordsMXtoken (domain, record) {
	var mxtoken = $('#mxtoken').val();
	var newMX = htmlspecialchars(mxtoken + '.' + record);
	var shortMXname = shortenLongString(newMX, 25);
	
	if(typeof(mxtoken) != "undefined" && mxtoken !== null) {
		$('#newMXtoken').html(newMX);
		$('#newMXtoken').prop('title', shortMXname);
		$('#newMXtoken').addClass('showRecordTitle');
		$(".newMXtoken, .showRecordTitle").tooltip({
			track: true,
			delay: 0,
			showURL: false,
			showBody: "<body>",
			fade: 250 
		});
		checkWidth('table-h-scroll.templates-table');
	}
}

function templates_updateRecordPointsTo (domain, record) {
	var host = htmlspecialchars($('#host').val());
	
	if (typeof(record) == "undefined") {
                var record = htmlspecialchars($('#ltoken').val());
        }
	
	var shortHostName = shortenLongString(host + '.' + domain + '.' + record, 25);
	var shortRecordName = shortenLongString(record, 25);
        
	if(typeof(host) != "undefined" && host !== null) {
		$('#newPointsTo').html(host + '.' + domain + '.' + record);
		$('#newPointsTo').prop('title', shortHostName);
		$('#newPointsTo').addClass('showRecordTitle');
		$('.newPointsTo').html(record);
		$('.newPointsTo').prop('title', shortRecordName);
		$('.newPointsTo').addClass('showRecordTitle');
		
		$(".showRecordTitle").tooltip({
			track: true,
			delay: 0,
			showURL: false,
			showBody: "<body>",
			fade: 250 
		});
		checkWidth('table-h-scroll.templates-table');
	}
}

function templates_updateRecordGitHub (domain, record) {
	var record = htmlspecialchars($('#ltoken').val()) + '.' + record;
	var shortRecord = shortenLongString(record, 25);
        
	$('.newPointsTo').html('<div title="' + shortRecord +'" class="overflowHiddenContent showRecordTitle">' + record + '</div>');
	
	$(".showRecordTitle").tooltip({
		track: true,
		delay: 0,
		showURL: false,
		showBody: "<body>",
		fade: 250 
	});
	checkWidth('table-h-scroll.templates-table');
}

function templates_chooseVerification (domain, record) {
	var host = htmlspecialchars($('#stoken').val());
	
	var shortRecordName = shortenLongString(record, 25);
	var shortHostName = shortenLongString(host + '.' + domain, 25);
	
	$('#verify-record').remove();
	$('#proveOwnership').css('display', 'none');
	if ($('#verify').is(':checked')) {
		$('#proveOwnership').css('display', 'inline');
		$('#templatesRecordsBody').append('<tr id="verify-record"><td class="checkbox-cell a-l"><label class="s-t"><input id="check_verifycheck" type="checkbox" value="verifycheck" checked="checked"><span class="checkbox"></span></label></td><td class="verify host-column a-l overflowHidden"><div class="CNAME overflowHiddenContainer"><div title="' + shortHostName + '" id="newStoken" class="overflowHiddenContent showRecordTitle">' + host + '.' + domain + '</div></div></td><td>CNAME</td><td class="pointsto-column a-l overflowHidden"><div class="overflowHiddenContainer"><div class="newHost overflowHiddenContent showRecordTitle" title="' + shortRecordName + '">' + record + '</div></div></td><td>3600</td></tr>');
		$(".showRecordTitle").tooltip({
			track: true,
			delay: 0,
			showURL: false,
			showBody: "<body>",
			fade: 250 
		});
		checkWidth('table-h-scroll.templates-table');
		fixPopupPosition('#cloudnspop');
	}
}

function templates_chooseVerificationMethod (domain, record) {
	var host = htmlspecialchars($('#stoken').val());
	
	$('#verify-record').remove();
	$('#proveOwnership').css('display', 'none');
	
	if ($('#verify-CNAME').is(':checked')) {
		var shortHost = shortenLongString(host + '.' + domain, 25);
		var shortRecord = shortenLongString(record, 25);
		$('#proveOwnership').css('display', 'inline');
		$('#templatesRecordsBody').append('<tr id="verify-record"><td class="checkbox-cell a-l"><label class="s-t"><input id="check_cnamecheck" type="checkbox" value="cnamecheck" checked="checked"><span class="checkbox"></span></label></td><td class="verify addRecordField host-column a-l overflowHidden"><div class="overflowHiddenContainer"><div class="help overflowHiddenContent showRecordTitle" title="' + shortHost + '">' + host + '.' + domain + '</div></div></td><td>CNAME</td><td class="pointsto-column a-l overflowHidden"><div class="overflowHiddenContainer"><div class="newHost overflowHiddenContent showRecordTitle" title="' + shortRecord + '">' + record + '</div></div></td><td>3600</td></tr>');
	}
	if ($('#verify-TXT').is(':checked')) {
		var splitedRecord = record.split("=");
		var shortHost = shortenLongString(splitedRecord[0] + '=' + host + '.' + splitedRecord[1], 25);
		$('#proveOwnership').css('display', 'inline');
		$('#templatesRecordsBody').append('<tr id="verify-record"><td class="checkbox-cell a-l"><label class="s-t"><input id="check_txtcheck" type="checkbox" value="txtcheck" checked="checked"><span class="checkbox"></span></label></td><td class="verify host-column a-l overflowHidden"><div class="overflowHiddenContainer"><div class="TXT addRecordField help overflowHiddenContent showRecordTitle" title="' + domain + '">' + domain + '"</div></div></td><td>TXT</td><td class="pointsto-column a-l overflowHidden"><div class="overflowHiddenContainer"><div class="newHost overflowHiddenContent showRecordTitle" title="' + shortHost + '">' + splitedRecord[0] + '=' + host + '.' + splitedRecord[1] + '</div></div></td><td>3600</td></tr>');
	}
	$(".showRecordTitle").tooltip({
		track: true,
		delay: 0,
		showURL: false,
		showBody: "<body>",
		fade: 250 
	});
}

function templates_updateZohoToken (domain, cname, txt) {
	var host = htmlspecialchars($('#stoken').val());
	
	if ($('#verify-CNAME').is(':checked')) {
		var shortHost = shortenLongString(host + '.' + domain, 25);
		var shortRecord = shortenLongString(cname, 25);
		$('#templatesRecordsBody #verify-record').html('<td class="checkbox-cell a-l"><label class="s-t"><input id="check_cnamecheck" type="checkbox" value="cnamecheck" checked="checked"><span class="checkbox"></span></label></td><td class="verify addRecordField host-column a-l overflowHidden"><div class="CNAME overflowHiddenContainer"><div class="overflowHiddenContent showRecordTitle" title="' + shortHost + '">' + host + '.' + domain + '</div></div></td><td>CNAME</td><td class="pointsto-column a-l overflowHidden"><div class="overflowHiddenContainer"><div class="newHost overflowHiddenContent showRecordTitle" title="' + shortRecord + '">' + cname + '</div></div></td><td>3600</td>');
	}
	if ($('#verify-TXT').is(':checked')) {
		var splitedRecord = txt.split("=");
		var shortHost = shortenLongString(splitedRecord[0] + '=' + host + '.' + splitedRecord[1], 25);
		$('#templatesRecordsBody #verify-record').html('<td class="checkbox-cell a-l"><label class="s-t"><input id="check_txtcheck" type="checkbox" value="txtcheck" checked="checked"><span class="checkbox"></span></label></td><td class="verify host-column a-l overflowHidden"><div class="TXT overflowHiddenContainer"><div title = "' + domain + '" class="TXT addRecordField overflowHiddenContent showRecordTitle">' + domain + '</div></div></td><td>TXT</td><td class="pointsto-column a-l overflowHidden"><div class="overflowHiddenContainer"><div class="newHost overflowHiddenContent showRecordTitle" title="' + splitedRecord[0] + '=' + shortHost + '">' + splitedRecord[0] + '=' + host + '.' + splitedRecord[1] + '</div></div></td><td>3600</td>');
	}
	
	$(".showRecordTitle").tooltip({
		track: true,
		delay: 0,
		showURL: false,
		showBody: "<body>",
		fade: 250 
	});
	checkWidth('table-h-scroll.templates-table');
}

function templates_updateProveOwnership (domain) {
	if ($('#wr').is(':checked')) {
		$('#txttokenWrap').css('display', 'inline');
		$('#templatesRecordsBody').append('<tr id="TXTrecord"><td class="checkbox-cell a-l"><label class="s-t"><input id="check_txtcheck" type="checkbox" value="txtcheck" checked="checked"><span class="checkbox"></span></label></td><td class="TXT host-column a-l overflowHidden"><div class="overflowHiddenContainer"><div title="'+ domain +'" class="overflowHiddenContent showRecordTitle">' + domain + '</div></div></td><td>TXT</td><td class="pointsto-column a-l overflowHidden"><div class="overflowHiddenContainer"><div id="newTXT" clas="overflowHiddenContent showRecordTitle" title="mailru-domain:"></div></div></td><td>3600</td></tr>');
		$(".showRecordTitle").tooltip({
			track: true,
			delay: 0,
			showURL: false,
			showBody: "<body>",
			fade: 250 
		});
	} else {
		$('#txttokenWrap').css('display', 'none');
		$('#TXTrecord').remove();
	}
}

function templates_updateTXTtoken (domain) {
	if ($('#wr').is(':checked')) {
		var txtrecord = htmlspecialchars($('#ltoken').val());
		var shortRecord = shortenLongString(txtrecord, 25);
		$('#TXTrecord').html('<td class="checkbox-cell a-l"><label class="s-t"><input id="check_txtcheck" type="checkbox" value="txtcheck" checked="checked"><span class="checkbox"></span></label></td><td class="TXT host-column a-l overflowHidden"><div class="overflowHiddenContainer"><div class="help showMXTitle overflowHiddenContent" title="' + domain + '">' + domain + '</div></div></td><td>TXT</td><td class="pointsto-column a-l overflowHidden"><div class="overflowHiddenContainer"><div id="newTXT" title="' + shortRecord + '" class="showMXTitle overflowHiddenContent">' + txtrecord + '</div></div></td><td>3600</td>');
		$(".showMXTitle").tooltip({
			track: true,
			delay: 0,
			showURL: false,
			showBody: "<body>",
			fade: 250 
		});
	} else {
		$('#TXTrecord').remove();
	}
}

function templates_updateMXhost (domain) {
	var newHost = htmlspecialchars($('#host').val());
	var shortName = shortenLongString(newHost + '.' + domain, 32);
	
	if (newHost != '') {
		$('.MX').html('<div title="' + shortName + '" class="newHost showRecordTitle overflowHiddenContent">' + newHost + '.' + domain + '</div>');
	} else {
		$('.MX').html('<div title="' + domain + '" class="newHost showRecordTitle overflowHiddenContent">' + domain + '</div>');
	}
	$(".showRecordTitle").tooltip({
		track: true,
		delay: 0,
		showURL: false,
		showBody: "<body>",
		fade: 250 
	});
	checkWidth('table-h-scroll.templates-table');
}

function shortenLongString (string, cutBy) {
	var title = '';
	
	for (var i = 0; i < string.length; i++) {
		var part = string.substr(i * cutBy, cutBy);
		
		if (part.length > 0) {
			title += part +'<br>';
		}
	}

	return title;
}

function templates_updateAhost (domain) {
	var newHost = htmlspecialchars($('#host').val());
	var shortHost = shortenLongString(newHost + '.' + domain, 25)
	
	if (newHost != '') {
		$('.A').html('<div title="' + shortHost + '" class="newHost overflowHiddenContent showArecordTitle">' + newHost + '.' + domain + '</div>');
		$('#newRecord').html(newHost + '.' + domain);
		$('#newRecord').prop('title', shortHost);
		$('#newRecord').addClass('showArecordTitle');
	} else {
		$('.A').html('<div title="' + domain + '" class="newHost overflowHiddenContent showArecordTitle">' + domain + '</div>');
		$('#newRecord').html('minecraft.' + domain);
		$('#newRecord').prop('title', 'minecraft.' + domain);
		$('#newRecord').addClass('showArecordTitle');
	}
	$(".newHost, .showArecordTitle").tooltip({
		track: true,
		delay: 0,
		showURL: false,
		showBody: "<body>",
		fade: 250 
	});
	checkWidth('table-h-scroll.templates-table');
}

function templates_updateRecordCloludcone (domain, record) {
	var newRecord = record + htmlspecialchars($('#ltoken').val());
	var shortRecord = shortenLongString(newRecord, 25);
        
	$('#newLtoken').html(newRecord);
	$('#newLtoken').prop('title', shortRecord);
	$('#newLtoken').addClass('showRecordTitle');
	
	$(".showRecordTitle").tooltip({
		track: true,
		delay: 0,
		showURL: false,
		showBody: "<body>",
		fade: 250 
	});
	checkWidth('table-h-scroll.templates-table');
}

function templates_updateHostTeamspeak (domain) {
	var host = htmlspecialchars($('#host').val());
	if (host != '') {
		var newHost = host + '.' + domain;
	} else {
		var newHost = domain;
	}
	$('#newSRVRecord').html('<div class="help" style="width: 210px; overflow: hidden;" title="' + newHost + '" class="newRecord fleft">' + newHost + '</div>');
	$(".help").tooltip({
		track: true,
		delay: 0,
		showURL: false,
		showBody: "<body>",
		fade: 250 
	});
}
function templates_updateTeamspeak (domain, additional_data) {
	var host = htmlspecialchars($('#host').val());
	if (host != '') {
		var record = $('#host').val() + '.' + domain;
	} else {
		var record = domain;
	}
	var newRecord = additional_data + ' ' + htmlspecialchars($('#stoken').val()) + ' ' + record;
	var shortRecord = shortenLongString(newRecord, 25);
        
	$('#newSRVRecord').html('<div class="overflowHiddenContent showSRVRecordTitle" title="' + shortRecord + '">' + newRecord + '</div>');
	$(".showSRVRecordTitle").tooltip({
		track: true,
		delay: 0,
		showURL: false,
		showBody: "<body>",
		fade: 250 
	});
}

var blockFormSubmit = false;
function templates_activate(zone, template, deactivateRecords) {
	if (blockFormSubmit == true) {
		return false;
	}
	blockFormSubmit = true;
	var host = htmlspecialchars($('#host').val());
	
	var checkedRecords = [];
	$('#templatesRecordsBody input:checked').each(function() {
		checkedRecords.push($(this).val());
	});
	
	var mobile = false;
	if ($('.popup').width() < 1024) {
		mobile = true;
	}
	
	blockButton('activateButton', 'activate_template_loading');
	$.post(AJAXACTIONS_URL + '?action=templates', {
		'show': 'activate',
		'zone': zone,
		'host': host,
		'template': template,
		'wr': $('input#wr').is(':checked') ? 1 : 0,
		'verify': $('input#verify').is(':checked') ? 1 : 0,
		'verify-TXT': $('input#verify-TXT').is(':checked') ? 1 : 0,
		'verify-CNAME': $('input#verify-CNAME').is(':checked') ? 1 : 0,
		'pointsto': $('#pointsto').val(),
		'stoken': $('#stoken').val(),
		'ltoken': $('#ltoken').val(),
		'mxtoken': $('#mxtoken').val(),
		'checkedRecords': checkedRecords,
		'recordsForDeactivation' : deactivateRecords,
		'mobile': mobile
	}, function(data) {
		$.each($('#templates-form input'), function (index, element) {
			$(element).tipsy('hide');
		});
		$.each($('#templates-form div'), function (index, element) {
			$(element).tipsy('hide');
		});

		response = JSON.parse(data);
		
		$('#templates-form').data('errors', '');
		
		if (typeof(response.action) != 'undefined') {
			eval(response.action);
		} else if (response.status == 0) {
			unBlockButton('activateButton', 'activate_template_loading');
			blockFormSubmit = false;
			if (typeof(response.message) != 'undefined') {
				showPopupMessage(response.message);
			} else if (typeof(response.deactivateCollidingRecords) != 'undefined'){
				showConfirmation(response.warning, function () {
					templates_activate(zone, template, response.deactivateCollidingRecords);
				});
			} else {
				$('#templates-form').data('errors', response.errors);
				if ($('#templates-form').length > 0 && typeof $('#templates-form').data('errors') != 'undefined') {
					var popupMessage = '';
					$.each($('#templates-form').data('errors'), function(index, error) {
						$.each(error, function(type, message) {
							popupMessage += message + '<br>';
							if (mobile !== true) {
								$.each($('.' + type), function (index, element) {
									$(element).attr('title', message);
									$(element).tipsy({
										gravity: 'w',
										trigger: 'manual',
										html: false
									});
									$(element).tipsy('show');

									addCloudPageCallBack(function () {
										$(element).tipsy('hide');
									});
								});
							}
						});
					});
					if (mobile === true) {
						showPopupMessage(popupMessage);
						$.each($('#templates-form input'), function (index, element) {
							$(element).tipsy('hide');
						});
					}
				}
				
				$(window).resize(function(){
					if ($('.popup').width() < 1024) {
						mobile = true;
					} else {
						mobile = false;
					}
					if ($('#templates-form').length > 0 && typeof $('#templates-form').data('errors') != 'undefined') {
						$.each($('#templates-form').data('errors'), function(index, error) {
							$.each(error, function(type, message) {
								popupMessage = message;
								if (mobile !== true) {
									$.each($('.' + type), function (index, element) {
										$(element).attr('title', message);
										$(element).tipsy({
											gravity: 'w',
											trigger: 'manual',
											html: false
										});
										$(element).tipsy('show');

										addCloudPageCallBack(function () {
											$(element).tipsy('hide');
											$(window).off('resize');
										});
									});
								}
							});
						});
						
						if (mobile === true) {
							showPopupMessage(popupMessage);
							$.each($('#templates-form input'), function (index, element) {
								$(element).tipsy('hide');
							});
						} else {
							hidePopupMessage();
						}
					}
				});
			}
		} else {
			$('.addRecordField').tipsy('hide');
			$('.record').tipsy('hide');
			window.location = '/records/domain/' + zone + '/';
		}
	});
}

function forcedTitleHide () {
	$("#tooltip").hide();
}

/* ********************* */
/* API                   */
/* ********************* */

function api_addNewUser () {
	$.post(AJAXACTIONS_URL + '?action=api-settings', {
		'action': 'addNewUser',
		'password': $('#password').val(),
		'ip': $('#ip').val()
	}, function(data) {
		response = JSON.parse(data);
		if (response.status == 0) {
			showPopupMessage(response.message);
		} else {
			hidePopup();
			insideCloudPage("apiUsers", "api-settings", "&show=apiUsers&page=" + response.page);
		}
	});
}

function api_changePassword (page) {
	$.post(AJAXACTIONS_URL + '?action=api-settings', {
		'action': 'changePassword',
		'auth-id': $('#auth-id').val(),
		'password': $('#password').val()
	}, function(data) {
		response = JSON.parse(data);
		if (response.status == 0) {
			showPopupMessage(response.message);
		} else {
			hidePopup();
			insideCloudPage("apiUsers", "api-settings", "&show=apiUsers&page=" + page);
			showPopupMessage(response.message);
		}
	});
}

function api_addNewIP (page) {
	$.post(AJAXACTIONS_URL + '?action=api-settings', {
		'action': 'addNewIp',
		'auth-id': $('#auth-id').val(),
		'ip': $('#ip').val()
	}, function(data) {
		response = JSON.parse(data);
		if (response.status == 0) {
			showPopupMessage(response.message);
		} else {
			hidePopup();
			insideCloudPage("apiUsers", "api-settings", "&show=apiUsers&page=" + page);
			showPopupMessage(response.message);
		}
	});
}

function api_changeStatus (authid, page, warning) {
	showConfirmation(warning, function () {
		$.post(AJAXACTIONS_URL + '?action=api-settings', {
			'action': 'changeStatus',
			'auth-id': authid
		}, function(data) {
			response = JSON.parse(data);
			if (response.status == 0) {
				showPopupMessage(response.message);
			} else {
				hidePopup();
				insideCloudPage("apiUsers", "api-settings", "&show=apiUsers&page=" + page);
			}
		});
	});
}

function api_deleteIP (authid, ip, page, warning) {
	showConfirmation(warning, function () {
		$.post(AJAXACTIONS_URL + '?action=api-settings', {
			'action': 'deleteIp',
			'auth-id': authid,
			'ip': ip
		}, function(data) {
			response = JSON.parse(data);
			if (response.status == 0) {
				showPopupMessage(response.message);
			} else {
				hidePopup();
				insideCloudPage("apiUsers", "api-settings", "&show=apiUsers&page=" + page);
			}
		});
	});
}

function api_deleteUser (authid, warning, page) {
	showConfirmation(warning, function () {
		$.post(AJAXACTIONS_URL + '?action=api-settings', {
			'action': 'deleteUser',
			'auth-id': authid,
			'page': page
		}, function(data) {
			response = JSON.parse(data);
			if (response.status == 0) {
				showPopupMessage(response.message);
			} else {
				hidePopup();
				insideCloudPage("apiUsers", "api-settings", "&show=apiUsers&page=" + response.page);
			}
		});
	});
}

/* sub users */
function api_addNewSubUser () {
	$.post(AJAXACTIONS_URL + '?action=api-settings', {
		'action': 'addNewSubUser',
		'user': $('#user').val(),
		'password': $('#password').val(),
		'ip': $('#ip').val(),
		'zones': $('#zones').val(),
		'mailforwards': $('#mailforwards').val(),
		'failover_checks': $('#failover_checks').val(),
		'records': $('#records').val(),
                'access_level': $('input[name="access_level"]:checked').val(),
		
	}, function(data) {
		response = JSON.parse(data);
		if (response.status == 0) {
			showPopupMessage(response.message);
		} else {
			hidePopup();
			insideCloudPage("apiSubUsers", "api-settings", "&show=apiSubUsers&page=" + response.page);
		}
	});
}

function api_changeSubPassword (page) {
	$.post(AJAXACTIONS_URL + '?action=api-settings', {
		'action': 'changeSubPassword',
		'auth-id': $('#auth-id').val(),
		'password': $('#password').val()
	}, function(data) {
		response = JSON.parse(data);
		if (response.status == 0) {
			showPopupMessage(response.message);
		} else {
			hidePopup();
			insideCloudPage("apiSubUsers", "api-settings", "&show=apiSubUsers&page=" + page);
			showPopupMessage(response.message);
		}
	});
}

function api_addNewSubIP (page) {
	$.post(AJAXACTIONS_URL + '?action=api-settings', {
		'action': 'addNewSubIp',
		'auth-id': $('#auth-id').val(),
		'ip': $('#ip').val()
	}, function(data) {
		response = JSON.parse(data);
		if (response.status == 0) {
			showPopupMessage(response.message);
		} else {
			hidePopup();
			insideCloudPage("apiSubUsers", "api-settings", "&show=apiSubUsers&page=" + page);
			showPopupMessage(response.message);
		}
	});
}

function api_changeSubStatus (authid, page, warning) {
	showConfirmation(warning, function () {
		$.post(AJAXACTIONS_URL + '?action=api-settings', {
			'action': 'changeSubStatus',
			'auth-id': authid
		}, function(data) {
			response = JSON.parse(data);
			if (response.status == 0) {
				showPopupMessage(response.message);
			} else {
				hidePopup();
				insideCloudPage("apiSubUsers", "api-settings", "&show=apiSubUsers&page=" + page);
			}
		});
	});
}

function api_deleteSubIP (authid, ip, page, warning) {
	showConfirmation(warning, function () {
		$.post(AJAXACTIONS_URL + '?action=api-settings', {
			'action': 'deleteSubIp',
			'auth-id': authid,
			'ip': ip
		}, function(data) {
			response = JSON.parse(data);
			if (response.status == 0) {
				showPopupMessage(response.message);
			} else {
				hidePopup();
				insideCloudPage("apiSubUsers", "api-settings", "&show=apiSubUsers&page=" + page);
			}
		});
	});
}

function api_deleteSubUser (authid, warning, page) {
	showConfirmation(warning, function () {
		$.post(AJAXACTIONS_URL + '?action=api-settings', {
			'action': 'deleteSubUser',
			'auth-id': authid,
			'page': page
		}, function(data) {
			response = JSON.parse(data);
			if (response.status == 0) {
				showPopupMessage(response.message);
			} else {
				hidePopup();
				insideCloudPage("apiSubUsers", "api-settings", "&show=apiSubUsers&page=" + response.page);
			}
		});
	});
}

function api_getSubUserZones (authid, page) {
	insideCloudPage('apiSubUserZones', 'api-settings', '&show=subUserZonesList&auth-id=' + authid + '&page=' + page, function() {
		$('#apiSubUserZones a').tooltip({showURL: false});
		fixPopupPosition('#cloudnspop');
	});
}

function api_getSubUserRegisteredDomains (authid, page) {
	insideCloudPage('apiSubUserRegisteredDomains', 'api-settings', '&show=subUserRegisteredDomainsList&auth-id=' + authid + '&page=' + page, function() {
		$('#apiSubUserRegisteredDomains a').tooltip({showURL: false});
		fixPopupPosition('#cloudnspop');
	});
}

var blockApiDelegateZone = false;
function api_delegateZone (authid, page) {
	if (blockApiDelegateZone == true) {
		return false;
	}
	blockApiDelegateZone = true;
	blockButton('apiDelegateZoneButton', 'apiDelegateZone_loading', 'block');
	
	$.post(AJAXACTIONS_URL + '?action=api-settings', {
		'action': 'delegateZone',
		'auth-id': authid,
		'zone-id': $('#zones').select().val()
	}, function(data) {
		unBlockButton('apiDelegateZoneButton', 'apiDelegateZone_loading', 'block');
		blockApiDelegateZone = false;
		response = JSON.parse(data);
		if (response.status == 0) {
			showPopupMessage(response.message);
		} else {
			showPopup('api-settings', '&show=subUserZones&auth-id=' + authid + '&page=' + page);
			insideCloudPage("apiSubUsers", "api-settings", "&show=apiSubUsers&page=" + page);
		}
	});
}

function api_deleteZoneDelegation (authid, zoneid, warning, page) {
	showConfirmation(warning, function () {
		$.post(AJAXACTIONS_URL + '?action=api-settings', {
			'action': 'deleteZoneDelegation',
			'auth-id': authid,
			'zone-id': zoneid
		}, function(data) {
			response = JSON.parse(data);
			if (response.status == 0) {
				showPopupMessage(response.message);
			} else {
				showPopup('api-settings', '&show=subUserZones&auth-id=' + authid + '&page=' + page);
				insideCloudPage("apiSubUsers", "api-settings", "&show=apiSubUsers&page=" + page);
			}
		});
	});
}

var blockApiDelegateRegisteredDomain = false;
function api_delegateRegisteredDomain (authid, page) {
	if (blockApiDelegateRegisteredDomain == true) {
		return false;
	}
	blockApiDelegateRegisteredDomain = true;
	blockButton('apiDelegateRegisteredDomainButton', 'apiDelegateRegisteredDomain_loading', 'block');
	
	$.post(AJAXACTIONS_URL + '?action=api-settings', {
		'action': 'delegateRegisteredDomain',
		'auth-id': authid,
		'domain-id': $('#registeredDomains').select().val()
	}, function(data) {
		unBlockButton('apiDelegateRegisteredDomainButton', 'apiDelegateRegisteredDomain_loading', 'block');
		blockApiDelegateRegisteredDomain = false;
		response = JSON.parse(data);
		if (response.status == 0) {
			showPopupMessage(response.message);
		} else {
			showPopup('api-settings', '&show=subUserRegisteredDomains&auth-id=' + authid + '&page=' + page);
			insideCloudPage("apiSubUsers", "api-settings", "&show=apiSubUsers&page=" + page);
		}
	});
}

function api_deleteRegisteredDomainDelegation (authid, domainid, warning, page) {
	showConfirmation(warning, function () {
		$.post(AJAXACTIONS_URL + '?action=api-settings', {
			'action': 'deleteRegisteredDomainDelegation',
			'auth-id': authid,
			'domain-id': domainid
		}, function(data) {
			response = JSON.parse(data);
			if (response.status == 0) {
				showPopupMessage(response.message);
			} else {
				showPopup('api-settings', '&show=subUserRegisteredDomains&auth-id=' + authid + '&page=' + page);
				insideCloudPage("apiSubUsers", "api-settings", "&show=apiSubUsers&page=" + page);
			}
		});
	});
}

function api_zonesLimitEdit (page) {
	var auth_id = $("#auth-id").val();
	
	$.post(AJAXACTIONS_URL + '?action=api-settings', {
		'action': 'editZonesLimit',
		'auth-id': auth_id,
		'zones': $("#zones").val()
	}, function(data) {
		response = JSON.parse(data);
		if (response.status == 0) {
			showPopupMessage(response.message);
		} else {
			hidePopup();
			showPopup('api-settings', '&show=subUserSettings&auth-id=' + auth_id + '&page=' + page);
		}
	});
}

function api_recordsLimitEdit (page) {
	var records = $("#records").val();
	var auth_id = $("#auth-id").val();
	if (records == '∞') {
		records = -1;
	}
	$.post(AJAXACTIONS_URL + '?action=api-settings', {
		'action': 'editRecordsLimit',
		'auth-id': auth_id,
		'records': records
	}, function(data) {
		response = JSON.parse(data);
		if (response.status == 0) {
			showPopupMessage(response.message);
		} else {
			hidePopup();
			showPopup('api-settings', '&show=subUserSettings&auth-id=' + auth_id + '&page=' + page);
		}
	});
}

function api_mailForwardsLimitEdit (page) {
	var auth_id = $("#auth-id").val();
	
	$.post(AJAXACTIONS_URL + '?action=api-settings', {
		'action': 'editMailForwardsLimit',
		'auth-id': auth_id,
		'mailforwards': $("#mailforwards").val()
	}, function(data) {
		response = JSON.parse(data);
		if (response.status == 0) {
			showPopupMessage(response.message);
		} else {
			hidePopup();
			showPopup('api-settings', '&show=subUserSettings&auth-id=' + auth_id + '&page=' + page);
		}
	});
}

function api_failoverChecksEdit (page) {
	var auth_id = $("#auth-id").val();
	
	$.post(AJAXACTIONS_URL + '?action=api-settings', {
		'action': 'editFailoverChecks',
		'auth-id': auth_id,
		'failover-checks': $("#failover_checks").val()
	}, function(data) {
		response = JSON.parse(data);
		if (response.status == 0) {
			showPopupMessage(response.message);
		} else {
			hidePopup();
			showPopup('api-settings', '&show=subUserSettings&auth-id=' + auth_id + '&page=' + page);
		}
	});
}

function api_editSubUserPanel(auth_id) {
	
	$.post(AJAXACTIONS_URL + '?action=api-settings', {
		'action': 'editSubUserPanel',
		'auth_id': auth_id,
		'panel_id': $("#api_panels").val(),
	}, function(data) {
		response = JSON.parse(data);
		if (response.status == 0) {
			showPopupMessage(response.message);
		} else {
			hidePopup();
			showPopup('api-settings', '&show=subUserSettings&auth-id=' + auth_id);
		}
	});
}

function api_editSubUsername (authid, page) {
	$.post(AJAXACTIONS_URL + '?action=api-settings', {
		'action': 'editSubUsername',
		'auth-id': authid,
		'username': $('#username').val()
	}, function(data) {
		response = JSON.parse(data);
		if (response.status == 0) {
			showPopupMessage(response.message);
		} else {
			showPopupMessage(response.message);
			insideCloudPage("apiSubUsers", "api-settings", "&show=apiSubUsers&page=" + page);
		}
	});
}

function api_addNewPanel (page) {
	$.post(AJAXACTIONS_URL + '?action=api-settings', {
		'action': 'createPanel',
		'domain': $('#domain').val()
	}, function(data) {
		response = JSON.parse(data);
		
		if (response.status == 1) {
			hidePopup();
			insideCloudPage("resellersPanel", "api-settings", "&show=resellersPanel&page=" + page);
			showPopup('api-settings', '&show=panelSettingsEdit&id=' + response.panel + '&page=' + page);
		} else {
			showPopupMessage(response.message);
		}
	});
}

function api_deletePanel (id, page, warning) {
	showConfirmation(warning, function () {
		$.post(AJAXACTIONS_URL + '?action=api-settings', {
			'action': 'deletePanel',
			'id': id
		}, function(data) {
			response = JSON.parse(data);

			showPopupMessage(response.message);
			if (response.status == 1) {
				insideCloudPage("resellersPanel", "api-settings", "&show=resellersPanel&page=" + page);
			}
		});
	});
}

function api_changeAcessLevel (id, write) {
        $.post(AJAXACTIONS_URL + '?action=api-settings', {
		'action': 'changeAccessLevel',
		'auth_id': id,
                'write': write
	}, function(data) {
		response = JSON.parse(data);
		if (response.status == 0) {
			showPopupMessage(response.message);
		} else {
			hidePopup();
			showPopup('api-settings', '&show=subUserSettings&auth-id=' + id);
		}
	});
}

function api_subUserZonesGroup (sub_id, page) {
	showPopup('api-settings', '&show=subUserZonesGroupChange&auth-id=' + sub_id + '&page=' + page + '');
}

function api_subUserZonesGroupChange (sub_id, page) {
	$.post(AJAXACTIONS_URL + '?action=api-settings', {
		'action': 'api_subUserZonesGroupChange',
		'auth_id': sub_id,
		'group_id': $('#group').val(),
		'to_all_zones': $('#toAllZones').is(':checked') ? 1 : 0,
	}, function(response) {
		if (response.status == 0) {
			showPopupMessage(response.message);
		} else {
			hidePopup();
			showPopupMessage(response.message);
			showPopup('api-settings', '&show=subUserSettings&auth-id=' + sub_id);
		}
	}, 'json');
}

function api_removeToAllZonesCheckbox () {
	if ($('#group').val() == '0') {
		$('#toAllZonesCheckbox').css('display', 'none');
		$('#toAllZonesCheckbox input#toAllZones').attr('disabled', 'disabled');
		$('#toAllZonesCheckbox input#toAllZones').prop('checked', false );
	} else {
		$('#toAllZonesCheckbox').css('display', 'block');
		$('#toAllZonesCheckbox input#toAllZones').prop('disabled', false);
	}
}

var domain_records = [];
var reverse_records = [];
var parked_records = [];
var enum_records = [];
function setRecordTypes (domain, reverse, parked, enumt) {
	domain_records = domain;
	reverse_records = reverse;
	parked_records = parked;
	enum_records = enumt;
}

function api_panelSettingsEdit (id) {
	var settings = {
		logo: $('#logo_url').val(),
		favicon: $('#favicon').val(),
		header_color: $('#header_color').val(),
		header_links_color: $('#header_links_color').val(),
		sub_header_color: $('#sub_header_color').val(),
		sub_header_links_color: $('#sub_header_links_color').val(),
		buttons_color: $('#buttons_color').val(),
		links_color: $('#links_color').val(),
		lang_default: $('#lang_default').val(),
		rows_per_page: $('#rows_per_page').val(),
		hide_nameserver_ips: $('#hide_nameserver_ips').is(':checked') ? 1 : 0,
		feature_hide_nameservers: $('#feature_hide_nameservers').is(':checked') ? 1 : 0,
		feature_zone_count: $('#feature_zone_count').is(':checked') ? 1 : 0,
		feature_add_zone: $('#feature_add_zone').is(':checked') ? 1 : 0,
		feature_delete_zones: $('#feature_delete_zones').is(':checked') ? 1 : 0,
		feature_cloud_domains: $('#feature_cloud_domains').is(':checked') ? 1 : 0,
		feature_disable_zones_and_records: $('#feature_disable_zones_and_records').is(':checked') ? 1 : 0,
		feature_dnssec: $('#feature_dnssec').is(':checked') ? 1 : 0,
		feature_soa: $('#feature_soa').is(':checked') ? 1 : 0,
		feature_transfers: $('#feature_transfers').is(':checked') ? 1 : 0,
		feature_update_zone: $('#feature_update_zone').is(':checked') ? 1 : 0,
		feature_zone_import: $('#feature_zone_import').is(':checked') ? 1 : 0,
		feature_zone_export: $('#feature_zone_export').is(':checked') ? 1 : 0,
		feature_freessl: $('#feature_freessl').is(':checked') ? 1 : 0,
		feature_records_pagination: $('#feature_records_pagination').is(':checked') ? 1 : 0,
		feature_disable_primary_domain_zones: $('#feature_disable_primary_domain_zones').is(':checked') ? 1 : 0,
		feature_disable_secondary_domain_zones: $('#feature_disable_secondary_domain_zones').is(':checked') ? 1 : 0,
		feature_disable_primary_reverse_zones: $('#feature_disable_primary_reverse_zones').is(':checked') ? 1 : 0,
		feature_disable_secondary_reverse_zones: $('#feature_disable_secondary_reverse_zones').is(':checked') ? 1 : 0,
		feature_disable_primary_enum_zones: $('#feature_disable_primary_enum_zones').is(':checked') ? 1 : 0,
		feature_disable_secondary_enum_zones: $('#feature_disable_secondary_enum_zones').is(':checked') ? 1 : 0,
		feature_domain_records: [],
		feature_reverse_records: [],
		feature_parked_records: [],
		feature_enum_records: [],
	};
	
	$.each(domain_records, function(id, type) {
		if ($('#feature_domain_records_' + type).is(':checked')) {
			settings['feature_domain_records'].push(type);
		}
		
	});
	
	$.each(reverse_records, function(id, type) {
		if ($('#feature_reverse_records_' + type).is(':checked')) {
			settings['feature_reverse_records'].push(type);
		}
	});
	
	$.each(parked_records, function(id, type) {
		if ($('#feature_parked_records_' + type).is(':checked')) {
			settings['feature_parked_records'].push(type);
		}
	});
	
	$.each(enum_records, function(id, type) {
		if ($('#feature_enum_records_' + type).is(':checked')) {
			settings['feature_enum_records'].push(type);
		}
	});
	
	$('.panel-input').removeClass('error');
	$('#logo_url').tipsy('hide');
	$('#favicon').tipsy('hide');
	$('#header_color').tipsy('hide');
	$('#header_links_color').tipsy('hide');
	$('#sub_header_color').tipsy('hide');
	$('#sub_header_links_color').tipsy('hide');
	$('#buttons_color').tipsy('hide');
	$('#links_color').tipsy('hide');
	$('#lang_default').tipsy('hide');
	$('#rows_per_page').tipsy('hide');
	$(window).scroll(function(){
		$('#logo_url').tipsy('hide');
		$('#favicon').tipsy('hide');
		$('#header_color').tipsy('hide');
		$('#header_links_color').tipsy('hide');
		$('#sub_header_color').tipsy('hide');
		$('#sub_header_links_color').tipsy('hide');
		$('#buttons_color').tipsy('hide');
		$('#links_color').tipsy('hide');
		$('#lang_default').tipsy('hide');
		$('#rows_per_page').tipsy('hide');
	});
	$(window).resize(function(){
		$('#logo_url').tipsy('hide');
		$('#favicon').tipsy('hide');
		$('#header_color').tipsy('hide');
		$('#header_links_color').tipsy('hide');
		$('#sub_header_color').tipsy('hide');
		$('#sub_header_links_color').tipsy('hide');
		$('#buttons_color').tipsy('hide');
		$('#links_color').tipsy('hide');
		$('#lang_default').tipsy('hide');
		$('#rows_per_page').tipsy('hide');
	});
	$.post(AJAXACTIONS_URL + '?action=api-settings', {
		'action': 'editPanelSettings',
		'id': id,
		'settings': settings
	}, function(data) {
		response = JSON.parse(data);
		if (typeof response.message != 'undefined') {
			showPopupMessage(response.message);
		}
		if (response.status == 0) {
			if (typeof(response.errors) == 'object') {
				$.each(response.errors, function(type, message) {
					var element = $('#' + type);
					element.attr('title', message);
					element.tipsy({
						gravity: 'w',
						trigger: 'manual',
						html: true
					});
					element.tipsy('show');
					$(window).resize(function(){
						element.tipsy('show');
					});
					$(window).scroll(function(){
						element.tipsy('show');
					});
					
					addCloudPageCallBack(function () {
						$(element).tipsy('hide');
						$(window).scroll(function(){
							element.tipsy('hide');
						});
						$(window).resize(function(){
							element.tipsy('hide');
						});
					});
					
					element.addClass('error');
				});
			}
		}
		if (response.status == 1) {
			hidePopup();
		}
	});
}

function external_saveSubscriptions() {
	$.post(AJAXACTIONS_URL + '?action=index', {
		'type': 'externalSaveMailSettings',
		'form': {
			'domain_expire': $('#domain_expire').is(':checked') ? 1 : 0,
			'domain_promotions': $('#domain_promotions').is(':checked') ? 1 : 0,
			'premium_expire': $('#premium_expire').is(':checked') ? 1 : 0,
			'premium_promotions': $('#premium_promotions').is(':checked') ? 1 : 0,
			'newsletter': $('#newsletter').is(':checked') ? 1 : 0,
			'ssl_expire': $('#ssl_expire').is(':checked') ? 1 : 0,
			'ssl_promotions': $('#ssl_promotions').is(':checked') ? 1 : 0,
			'monitoring_expire': $('#monitoring_expire').is(':checked') ? 1 : 0,
			'monitoring_promotions': $('#monitoring_promotions').is(':checked') ? 1 : 0,
			'maintenance': $('#maintenance').is(':checked') ? 1 : 0,
			'failover_weekly': $('#failover_weekly').is(':checked') ? 1 : 0,
			'monitoring_weekly': $('#monitoring_weekly').is(':checked') ? 1 : 0,
			'free_ssl_notify': $('#free_ssl_notify').is(':checked') ? 1 : 0
		},
		'user_id': $('#user_id').val(),
		'hash': $('#key').val()
	}, function(response) {
		if (typeof(response.action) != 'undefined') {
			eval(response.action);
		} else {
			showPopupMessage(response.message);
		}
	}, 'json');
}

function notes_addEditZone (page, group_id, zone) {
	$.post(AJAXACTIONS_URL + '?action=notes', {
		'action': 'addEditZone',
		'type_name': $('#type_name').val(),
		'note': $('#note').val()
	}, function(response) {
		showPopupMessage(response.message);
		if (typeof(page) != 'undefined') {
			insideCloudPage("dashboard-zones", "main", "&show=zones&page=" + page + '&group_id=' + group_id);
		}
		
		insideCloudPage('showNote', 'main', '&show=note&zone_id=' + zone);
	}, 'json');
}

function notes_addEditRecord (type, page, order) {
	$.post(AJAXACTIONS_URL + '?action=notes', {
		'action': 'addEditRecord',
		'type_name': $('#type_name').val(),
		'record_id': $('#record_id').val(),
		'note': $('#note').val()
	}, function(response) {
		if (response.status == 0) {
			showPopupMessage(response.message);
		} else {
			hidePopup();
			zone_getRecords(type, page, order);
		}
	}, 'json');
}

function notes_addEditDomain (sortby, page, domain) {
	var scroll = $(window).scrollTop();
	$.post(AJAXACTIONS_URL + '?action=notes', {
		'action': 'addEditDomain',
		'type_name': $('#type_name').val(),
		'note': $('#note').val()
	}, function(response) {
		showPopupMessage(response.message);
		if (typeof(page) != 'undefined') {
			insideCloudPage("dashboard-domains", "main", "&show=domains&sortBy=" + sortby + "&page=" + page, function() {
				$('html').scrollTop(scroll);
			});
		}
		insideCloudPage('showNote', 'main', '&show=note-domain&domain=' + domain);
	}, 'json');
}

function notes_addEditAPIUser (page) {
	$.post(AJAXACTIONS_URL + '?action=notes', {
		'action': 'addEditAPIUser',
		'type_name': $('#type_name').val(),
		'note': $('#note').val()
	}, function(response) {
		showPopupMessage(response.message);
		if (typeof(page) != 'undefined') {
			insideCloudPage("apiUsers", "api-settings", "&show=apiUsers&page=" + page);
		}
	}, 'json');
}

function notes_addEditAPISubUser (page) {
	$.post(AJAXACTIONS_URL + '?action=notes', {
		'action': 'addEditAPISubUser',
		'type_name': $('#type_name').val(),
		'note': $('#note').val()
	}, function(response) {
		showPopupMessage(response.message);
		if (typeof(page) != 'undefined') {
			insideCloudPage("apiSubUsers", "api-settings", "&show=apiSubUsers&page=" + page);
		}
	}, 'json');
}

function notes_addEditSSL (page, group_id, user_id) {
	$.post(AJAXACTIONS_URL + '?action=notes', {
		'action': 'addEditSSL',
		'type_name': $('#type_name').val(),
		'note': $('#note').val()
	}, function(response) {
		showPopupMessage(response.message);
		if (typeof(page) != 'undefined') {
			insideCloudPage("dashboard-ssl-certificates", "main", "&show=ssl-certificates&page=" + page + "&group_id=" + group_id);
		}
	}, 'json');
}

function notes_addEditMonitoring (page, group_id) {
	$.post(AJAXACTIONS_URL + '?action=notes', {
		'action': 'addEditMonitoring',
		'type_name': $('#type_name').val(),
		'note': $('#note').val()
	}, function(response) {
		showPopupMessage(response.message);
		if (typeof(page) != 'undefined' || page != '') {
			insideCloudPage("dashboard-monitoring-records", "main", "&show=monitoring-records&page=" + page + "&group_id=" + group_id);
		}
		insideCloudPage('showNote', 'main', '&show=note-monitoring&monitoring-record=' + $('#type_name').val());
	}, 'json');
}

function notes_addEditWebAccess () {
	$.post(AJAXACTIONS_URL + '?action=notes', {
		'action': 'addEditWebAccess',
		'type_name': $('#type_name').val(),
		'note': $('#note').val()
	}, function(response) {
		hidePopup();
		showPopupMessage(response.message);
		if (typeof(page) != 'undefined') {
			insideCloudPage("IPlist", "profile", "&show=webAccess_getIPs");
		}
	}, 'json');
}

function showLineChart(data, daily) {
	if (typeof window.myLine !== 'undefined') {
		window.myLine.destroy();
	}
	
	var lineChartData = data;
	var chartElement  = document.getElementById(element_id);
	
	if (!chartElement) {
		return false;
	}
	
	if (typeof(daily) == 'undefinded') {
		var daily = true;
	}
	
	var ctx = chartElement.getContext("2d");
	
	window.myLine = new Chart(ctx, {
		type: 'line',
		data: lineChartData,
		options: {
			elements: {
				line: {
					tension: 0.4  // smooth lines
				},
			},
			scales: {
				x: {
					grid: {
						display:false
					}, 
					
					ticks: {
						maxTicksLimit: 25,
						autoSkip: false
					},
				},
				y: {
					ticks: {
						maxTicksLimit: 25,
						autoSkip: true,
						callback: function(value) {if (value % 1 === 0 && value >= 0) {return value;}}
					},
				}
			}
		},
	});

	if (date.length < 8) {
		$('#'+element_id).click(function(evt){
			var activePoints = myLine.getElementsAtEventForMode(evt, 'nearest', { intersect: true }, true);
			
			if (activePoints.length > 0) {
				var str = lineChartData.labels[activePoints[0].index];
				var dateLink = str;
				
				if (date.length > 1) {
					dateLink = str.replace(/-/g, "");
				}
				if (showLink[dateLink] == true && daily) {
					var url = "/stats/domain/"+ zone +"/date/" + dateLink + "/";
					window.location = url;
				}
			}
		});
	}
}

function expandWiki(article) {
	if (typeof(article) != 'undefined') {
		$('#menu li').each( function() {
			if ( $('#' + article).parents('ul').length > 0 ) {
				$('#' + article ).children('a').addClass('active');
				$('#' + article ).parents('li').children('a').addClass('active');
			}
		});
	}
	
	$('#menu li').each(function() {
		if ($(this).children('ul').length > 0) {
			$(this).addClass('drop-down');
			var span = $('<span class="open"></span>').click(function( ) {
				wikiOpen(this);
			});
			$(this).children('a').after(span);
			if ($(this).children('a').attr('class') == 'active') {
				$(this).children('span').removeClass('open').addClass('close').click(function( ) {
					wikiClose(this);
				});
			}
		}
	});
}

function wikiOpen (element) {
	$(element).parent('li').children('a').addClass('active');
	$(element).removeClass('open').addClass('close').click(function () {
		wikiClose(this);
	});
}

function wikiClose (element) {
	$(element).parent('li').children('a').removeClass('active');
	$(element).removeClass('close').addClass('open').click(function () {
		wikiOpen(this);
	});
}

function filterTLDs () {
	var tld = $('#tldFilter').val().toLowerCase();
	
	if (tld.length >= 1) {
		var nomatch = $('td.tld:not(:contains("' + tld + '"))');
		var match = $('td.tld:contains("' + tld + '")');

		nomatch.parents('tr').addClass('tldsHide');
		match.parents('tr').removeClass('tldsHide');
	} else {
		$('.tlds').removeClass('tldsHide');
	}
}

function enablePrivacyProtection (id, product_name) {
	$.post(AJAXACTIONS_URL + '?action=cart', {
		'type': 'enablePrivacyProtection',
		'id': id,
		'product_name': product_name
	}, function(response) {
		if (response.status == 1) {
			
			$('#privacy_' + id).html('<a href="javascript: void(0);" onClick="disablePrivacyProtection(' + id + ', \'' + product_name + '\')"><span title="' + response.tooltip + '" class="icon-privacy-protection icon icon-dark showTitle"> </span></a>');
			$(".showTitle").tooltip({
				track: true,
				delay: 0,
				showURL: false,
				showBody: "<body>",
				fade: 250 
			});
		} else {
			showPopupMessage(response.message);
		}
	}, 'json');
}

function disablePrivacyProtection (id, product_name) {
	$.post(AJAXACTIONS_URL + '?action=cart', {
		'type': 'disablePrivacyProtection',
		'id': id,
		'product_name': product_name
	}, function(response) {
		if (response.status == 1) {
			$('#privacy_' + id).html('<a href="javascript: void(0);" onClick="enablePrivacyProtection(' + id + ', \'' + product_name + '\')"><span title="' + response.tooltip + '" class="icon-privacy-protection icon icon-bright showTitle"> </span></a>');
			$(".showTitle").tooltip({
				track: true,
				delay: 0,
				showURL: false,
				showBody: "<body>",
				fade: 250 
			});
		} else {
			showPopupMessage(response.message);
		}
	}, 'json');
}

function activateCartDNSAutorenewal (product_id, type) {
        $.post(AJAXACTIONS_URL + '?action=cart', {
		'type': 'activateCartDNSAutorenewal',
		'product_id': product_id
	}, function(response) {
		if (response.status == 1) {
                        if (type == 'domain') {
                               $('#autorenewal-domain-' + product_id).html('<span class="icon icon-ok"></span> ' + translate('auto_renewal_activated')); 
                        } else {
                               $('#autorenewal').html('<span class="icon icon-ok"></span> ' + translate('auto_renewal_activated'));
                        }
                        
			$(".showTitle").tooltip({
				track: true,
				delay: 0,
				showURL: false,
				showBody: "<body>",
				fade: 250 
			});
		} else {
			showPopupMessage(response.message);
		}
	}, 'json');
}

 function updateCart () {
	 $.post(AJAXACTIONS_URL + '?action=cart', {
		'type': 'updateCart',
	}, function(response) {
		
		if (typeof(response) == 'undefined') {
			return false;
		}
		
		if (response.message > 0) {
			$('#cartHeaderProducts').css('display', 'inline-block');
			$('#cartHeaderProductsTitle').css('display', 'inline-block');
				$('#cartLogin').css('display', 'inline-block');
			$('#sign-in').css('display', 'none');
		} else {
			$('#cartHeaderProducts').css('display', 'none');
			if (!response.logged) {
				$('#cartHeaderProductsTitle').css('display', 'none');
				$('#cartLogin').css('display', 'none');
				$('#sign-in').css('display', 'inline-block');
			}
		}
		
		$('#cartHeaderProductsTitle').attr('title', translate('cart_menu').replace('%s', response.message));
		$("#cartHeaderProductsTitle").tooltip({
			track: true,
			delay: 0,
			showURL: false,
			showBody: "<body>",
			fade: 250 
		});
		$('#cartHeaderProducts').html(response.message);
	}, 'json');
 }
 
 function cartUsePromoCode () {
	 $.post(AJAXACTIONS_URL + '?action=cart', {
		'type': 'usePromoCode',
		'code': $('#cartPromoCode').val()
	}, function(response) {
		if (typeof(response) == 'undefined') {
			return false;
		}
		if (!response.status) {
			showPopupMessage(response.message);
		} else {
			insideCloudPage('cart-products', 'cart', '&show=products-table');
			insideCloudPage('cart-payment', 'cart', '&show=payment-page');
		}
	}, 'json');
 }
 
 function cartAddMonitoringUpsell (type_id, parent_id) {
         $.post(AJAXACTIONS_URL + '?action=cart', {
		'type': 'addMonitoringUpsell',
		'type_id': type_id,
                'parent_id': parent_id
	}, function(response) {
		if (!response.status) {
                        showPopupMessage(response.message);
                } else {
			insideCloudPage('cart-products', 'cart', '&show=products-table');
			insideCloudPage('cart-payment', 'cart', '&show=payment-page');
		}
	}, 'json');
 }
 
 function monitoringPromo_addToCart (type_id) {
         var period = $('input[name=period_' + type_id + ']:checked').val();
         
         $.post(AJAXACTIONS_URL + '?action=monitoring-promo', {
		'type': 'addToCart',
		'type_id': type_id,
		'months': period
	}, function(response) {
		if (!response.status) {
                        if (typeof(response.message) == 'undefined') {
                                window.location.href = '/';
                        } else {
                                showPopupMessage(response.message);
                        }
		} else {
			window.location.href = '/order/step/1/';
		}
	}, 'json');
 }
 
 function playVideo () {
	 $('#indexVideo').html('<iframe id="indexVideo" style="width:100%; max-width:512px; height:288px;" src="https://www.youtube.com/embed/eZcOmhm2THI?rel=0&autoplay=1" frameborder="0" allowfullscreen></iframe>');
	 $('#videoThumb').css('display', 'none');
 }
 
 function blockButton (button_name, loading, display) {
	if (typeof(display) == 'undefined') {
		display = 'inline';
	}
	
	$('#' + button_name).data('start', new Date());
	$('#' + button_name).prop('disabled', true);
	$('#' + button_name).css('display', 'none');
	$('#' + loading).css('display', display);
 }
 
 function unBlockButton (button_name, loading, display) {
	if (typeof(display) == 'undefined') {
		display = 'inline';
	}	
	if ($('#' + button_name).length > 0) {
		if (typeof $('#' + button_name).data('start') != 'undefined') {
			var start = $('#' + button_name).data('start').getTime();
		} else {
			var start = (new Date).getTime();
		}
		var now = (new Date).getTime();
		var delay = 0;

		if (start + 1000 > now) {
			delay = start + 1000 - now;
		}
		setTimeout(function () {
			$('#' + button_name).prop('disabled', false);
			$('#' + button_name).css('display', display);
			$('#' + loading).css('display', 'none');
		}, delay);
	}
 }
 
function showSplashScreen() {
	$('#splashScreen').show();
}

function hideSplashScreen() {
	$('#splashScreen').hide();
}

function showMessageBody(num) {
	$('.messageBody.msg' + num).toggle('fast');
	if ($('.messageBody.msg' + num).hasClass('open')) {
		$('.messageBody.msg' + num).removeClass('open').addClass('closed');
		$('.messageBodyContainer' + num + ' img.'+ num).attr('src', '/images/icons/nav-plus.gif');
	} else {
		$('.messageBody.msg' + num).removeClass('closed').addClass('open');
		$('.messageBodyContainer' + num + ' img.'+ num).attr("src", "/images/icons/nav-minus.gif");
	}
}

function rateMessagePopup(message_id, rating, key, z) {
	$.post(AJAXACTIONS_URL + '?action=rating', {
		'action': 'checkRating',
		'message_id': message_id,
		'rating': rating,
		'key': key
	}, function(response) {
		if (response.status == 0) {
			showPopupMessage(response.message);
		} else {
			showPopup('rating', '&show=addComment&message_id=' + message_id + '&key=' + key + '&rating=' + rating + '&z=' + z);
		}
	}, 'json');
}

var blockRateMessage = false;
function rateMessage(message_id, key, z) {
	if (blockRateMessage == true) {
		return false;
	}
	blockRateMessage = true;
	blockButton('rateMessageButton', 'rateMessage_loading', 'block');
	var rating = $('#ratingVal').val();
	$.post(AJAXACTIONS_URL + '?action=rating', {
		'action': 'rating',
		'message_id': message_id,
		'rating': rating,
		'key': key
	}, function(response) {
		unBlockButton('rateMessageButton', 'rateMessage_loading', 'block');
		blockRateMessage = false;
		if (response.status == 0) {
			showPopupMessage(response.message);
		} else {
			var position = getStarsPosition(rating);
			var comment = $('#comment').val();
			$('.rating' + z +' span').css('width', position);
			commentRating(message_id, key, comment);
		}
	}, 'json');
}

function commentRating(message_id, key, comment) {
	$.post(AJAXACTIONS_URL + '?action=rating', {
		'action': 'commentRating',
		'comment': comment,
		'message_id': message_id,
		'key': key
	}, function(response) {
		if (response.status == 0) {
			showPopupMessage(response.message);
		} else {
			hidePopup();
		}
	}, 'json');
}

function getStarsPosition(num) {
	var position = '0';
	if (num == 1) {
		position = '20%';
	} else if (num == 2) {
		position = '40%';
	} else if (num == 3) {
		position = '60%';
	} else if (num == 4) {
		position = '80%';
	} else if (num == 5) {
		position = '100%';
	} else {
		position = '0';
	}
	
	return position;
}

function markAllRead () {
	$.post(AJAXACTIONS_URL + '?action=support', {
		'action': 'markAllRead'
	}, function(response) {
		window.location = '/support/';
		return true;
	});
}

function closeTicket (ticket_id, warning) {
	showConfirmation(warning, function () {
		$.post(AJAXACTIONS_URL + '?action=support', {
			'action': 'closeTicket',
			'ticket_id': ticket_id
		}, function(response) {
			eval(response.action);
			return true;
		}, 'json');
	});
}

function checkIfFileAttached() {
	if ($('#file').val()) {
		$('#resetFileButton').css('display', 'inline-block');
	}
}

function resetAttachedFile() {
	$('#file').val('');
	$('#resetFileButton').css('display', 'none');
}

var blockConfirmMailChange = false;
function confirmMailChange (token) {
	if (blockConfirmMailChange == true) {
		return false;
	}
	blockConfirmMailChange = true;
	blockButton('confirmMailChangeButton', 'confirmMailChange_loading', 'block');
	
	$.post(AJAXACTIONS_URL + '?action=index', {
		'type': 'processMailChange',
		'token': token
	}, function(response) {
		unBlockButton('confirmMailChangeButton', 'confirmMailChange_loading', 'block');
		blockConfirmMailChange = false;
		showPopupMessage(response.message);
		hidePopup();
	}, 'json');
}
var blockConfirmAllowedIP = false;
function confirmAllowedIP (token) {
	if (blockConfirmAllowedIP == true) {
		return false;
	}
	blockConfirmAllowedIP = true;
	blockButton('confirmAllowedIpButton', 'confirmAllowedIp_loading', 'block');
	
	$.post(AJAXACTIONS_URL + '?action=index', {
		'type': 'processAllowedIP',
		'token': token
	}, function(response) {
		unBlockButton('confirmAllowedIpButton', 'confirmAllowedIp_loading', 'block');
		blockConfirmAllowedIP = false;
		showPopupMessage(response.message);
		hidePopup();
	}, 'json');
}

function removeTipsy () {
	$('.tipsy').remove();
}

function showLanguages (event) {
	if (!$(".lang-bar .drop-down-menu").hasClass('active')) {
		$(".lang-bar .drop-down-menu").addClass("active");
		event.stopPropagation();
	}
	
	$(document).on("click", function (e) {
		$(".lang-bar .drop-down-menu").removeClass("active");
		$(document).off('click');
	});
}

function showThemes (event) {
	if (!$(".theme-bar .drop-down-menu").hasClass('active')) {
		$(".theme-bar .drop-down-menu").addClass("active");
		event.stopPropagation();
	}
	
	$(document).on("click", function (e) {
		$(".theme-bar .drop-down-menu").removeClass("active");
		$(document).off('click');
	});
}

/* testimonials */

var leftIncrement = 1210;
var page = 1;
// when clicking on a dot we go to the exact page
function carouselPagination (n) {
	carouselSlide (page = n);
}
// when clicking on the arrows we are incrementing or decrementing the page
function carouselPlus(n) {
	carouselSlide(page += n);
}

// calculating and showing the pages(dots) under the testimonials
function carouselCountPages(testimonialsCount) {
	
	$('#carousel-indicator').html('');
	
	//1200px
	var viewportW = $('.carousel-viewport').width();
	if (viewportW < 1200) {
		var perPage = 1;
		var count = Math.round(testimonialsCount/perPage);
		$('.carousel-overview > ul').width(viewportW-5);
		$('.carousel-overview > ul > li').css('margin', 'auto');
		$('.carousel-overview').width((viewportW*count));
		leftIncrement = viewportW;
		
		$(".carousel-overview").animate({left:-leftIncrement*(page-1)}, 5);
	} else {
		var perPage = 2;
		var count = Math.round(testimonialsCount/perPage);
		
		// calculates the page after the resizing
		if (page > count) {
			page = Math.round(page/perPage);
		}
		// resetting the leftIncrement in case it
		// was changed for small rez above
		leftIncrement = 1210;
		
		$(".carousel-overview").animate({left:-leftIncrement*(page-1)}, 5);
		$('.carousel-overview > ul').css('width', 'auto');
		$('.carousel-overview > ul > li').css('margin', '0 30px');
		$('.carousel-overview').width((viewportW*count));
	}
	
	var dots = '';
	for (var i=1;i<=count;i++) {
		var active = '';
		
		if (i == page) {
			active = ' class="active"';
		}
		dots +=	'<span' + active + ' onClick="carouselPagination(' + i + ');"></span>';
	}
	
	$('#carousel-indicator').html(dots);
}

function carouselSlide (n) {
	var dots = $('#carousel-indicator').find('span');
	var pages = dots;
	var offset = 0;
	
	if (page > 0 && n <= pages.length) {
		offset -= (leftIncrement * (n-1));
	} else if (n < 0) {
		offset += (leftIncrement * (n-1));
	} else {
		offset = 0;
		page = 1;
	}
	// restore the class of all dosts to empty
	for (i = 0; i < dots.length; i++) {
		dots[i].className = dots[i].className.replace("active", "");
	}
	// changes the value of left to the new one
	$(".carousel-overview").animate({left:offset}, 500);
	// marcs the active dot as active :)

	dots[(page-1)].className += "active";
}

/* Autorenewals */
var blockBillingCreate = false;
function createPayment () {
	if (blockBillingCreate == true) {
		return false;
	}
	blockBillingCreate = true;
	blockButton('create_button', 'create_loading');
	
	$.post(AJAXACTIONS_URL + '?action=billing', {
		'action': 'create',
		'method': $('#method').val()
	}, function(response) {
		if (response.status == 0 && response.contacts == 0) {
			blockBillingCreate = false;
			unBlockButton('create_button', 'create_loading');
			$('.popup-wraper').addClass('popup-700');
			showPopupMessage(response.message, function(){
				$('.tipsy').hide();
				$('.popup-wraper').removeClass('popup-700');
			});
		} else if (response.status == 0) {
			blockBillingCreate = false;
			unBlockButton('create_button', 'create_loading');
			showPopupMessage(response.message);
		} else if (typeof(response.url) != 'undefined') {
			/**
			 * don't unblock here, because there might be a delay
			 * and the button can be pressed again 
			 **/
			window.location = response.url;
		} else {
			blockBillingCreate = false;
			unBlockButton('create_button', 'create_loading');
			showPopupMessage(response.message);
		}
	}, 'json');
}

var blockContactsSave = false;
function billing_saveContacts () {
	if (blockContactsSave == true) {
		return false;
	}
	blockContactsSave = true;
	blockButton('saveContacts', 'contacts_loading');
	
	$.each($('.input-text'), function (index, element) {
		$(element).tipsy('hide');
	});
	$('.select').tipsy('hide');
	$.post(AJAXACTIONS_URL + '?action=profile', {
		'type': 'saveContactDetails',
		'name': $('#name').val(),
		'company': $('#company').val(),
		'vat': $('#vat').val(),
		'eik': $('#eik').val(),
		'address': $('#address').val(),
		'zip': $('#zip').val(),
		'city': $('#city').val(),
		'state': $('#state').val(),
		'country': $('#country').val(),
		'telno': $('#telno').val(),
		'telnocc': $('#telnocc').val(),
		'password': $('#password').val()
	}, function(response) {
		if (typeof response.action !== 'undefined') {
			eval(response.action);
			return false;
		}
		$('#password').val('');
		if (response.status == 0) {
			unBlockButton('saveContacts', 'contacts_loading', 'block');
			blockContactsSave = false;
			if (typeof(response.errors) == 'object') {
				$.each(response.errors, function(type, message) {
					var element = $('#' + type);
					if (type == 'telnocc') {
						var tipsyGravity = 'e';
					} else {
						var tipsyGravity = 'w';
					}
					element.attr('title', message);
					element.tipsy({
						gravity: tipsyGravity,
						trigger: 'manual',
						html: true
					});
					element.tipsy('show');
				});
				
				$(window).resize(function(){
					$.each(response.errors, function(type, message) {
						var element = $('#' + type);
						if (type == 'telnocc') {
							var tipsyGravity = 'e';
						} else {
							var tipsyGravity = 'w';
						}
						element.attr('title', message);
						element.tipsy({
							gravity: tipsyGravity,
							trigger: 'manual',
							html: true
						});
						element.tipsy('show');
					});
				});
				
				$(window).scroll(function(){
					$.each(response.errors, function(type, message) {
						var element = $('#' + type);
						if (type == 'telnocc') {
							var tipsyGravity = 'e';
						} else {
							var tipsyGravity = 'w';
						}
						element.attr('title', message);
						element.tipsy({
							gravity: tipsyGravity,
							trigger: 'manual',
							html: true
						});
						element.tipsy('show');
					});
				});
			} else {
				showPopupMessage(response.errors);
			}
		} else {
			createPayment();
		}
	}, 'json');
}

function verifyPayment (id) {
	$.post(AJAXACTIONS_URL + '?action=billing', {
		'action': 'verify',
		'id': id
	}, function(response) {
		if (response.status == 0) {
			showPopupMessage(response.message);
			insideCloudPage("methodsTable", "billing", "&show=methodsTable");
		} else if (typeof(response.url) != 'undefined') {
			window.location = response.url;
		} else {
			showPopupMessage(response.message);
		}
	}, 'json');
}

var blockAdyenVerify = false;
function billing_adyenVerify (id) {
	
	$('#encryptedCardNumber').tipsy('hide');
	$('#encryptedExpiryMonth').tipsy('hide');
	$('#encryptedExpiryYear').tipsy('hide');
	$('#encryptedSecurityCode').tipsy('hide');
	$('#holderName').tipsy('hide');
	
	if (blockAdyenVerify == true) {
		return false;
	}
	blockAdyenVerify = true;
	blockButton('verifyAdyenMethod', 'loading_adyen', 'block');
	
	$.post(AJAXACTIONS_URL + '?action=billing', {
		'action': 'adyenVerify',
		'id': id,
		'encryptedExpiryMonth': $('#encryptedMonthBlob').val(),
		'encryptedExpiryYear': $('#encryptedYearBlob').val(),
		'encryptedCardNumber': $('#encryptedCardBlob').val(),
		'encryptedSecurityCode': $('#encryptedCvcBlob').val(),
		'holderName': $('#holderName').val(),
	}, function(response) {
		unBlockButton('verifyAdyenMethod', 'loading_adyen');
		blockAdyenVerify = false;
		if (response.status == 0) {
			if (typeof(response.errors) != 'undefined') {
				$.each(response.errors, function(index, message) {
					var element = $('#' + index);
					var tipsyGravity = 'w';
					if (index == 'encryptedExpiryMonth') {
						tipsyGravity = 'n';
					}
					element.addClass('border-color', 'red');
					element.attr('title', message);
					element.tipsy({
						gravity: tipsyGravity,
						trigger: 'manual',
						html: false
					});
					element.tipsy('show');
					$(window).resize(function(){
						element.tipsy('show');
					});
				});
			} else {
				showPopupMessage(response.message);
			}
		} else if (typeof response.redirect !== 'undefined') {
			$('#adyen_redirect_form_container').html(response.redirect);
			$('#adyen_redirect_form').submit();
		} else {
			window.location = '/billing/activate-payment-method/activated/';
		}
	}, 'json');
}

var blockPlanDelete = false;
function cancelPayment (id, warning) {
	if (typeof(warning) == 'undefined') {
		executeCancelPayemnt(id, warning);
	} else {
		showConfirmation(warning, function () {
			executeCancelPayemnt(id, warning);
		});
	}
}

function billing_editMethodLabel (id) {
    $.post(AJAXACTIONS_URL + '?action=billing', {
		'action': 'editLabel',
		'id': id,
		'label': $('#label').val()
	}, function(response) {
		showPopupMessage(response.message);
		if (response.status == 1) {
			insideCloudPage("methodsTable", "billing", "&show=methodsTable");
			hidePopup();
		}
	}, 'json');
}

function executeCancelPayemnt (id, warning) {
	if (blockPlanDelete == true) {
		return false;
	}
	blockPlanDelete = true;
	blockButton('delete_plan_' + id + '_button', 'delete_plan_' + id + '_loading');
	$.post(AJAXACTIONS_URL + '?action=billing', {
		'action': 'cancel',
		'id': id,
	}, function(response) {
		blockPlanDelete = false;
		unBlockButton('delete_plan_' + id + '_button', 'delete_plan_' + id + '_loading');
		if (response.status == 0) {
			showPopupMessage(response.message);
		} else {
			insideCloudPage("methodsTable", "billing", "&show=methodsTable");
		}
	}, 'json');
}

function makeDefualt (id) {
	$.post(AJAXACTIONS_URL + '?action=billing', {
		'action': 'makeDefault',
		'id': id,
	}, function(response) {
		showPopupMessage(response.message);
		if (response.status == 1) {
			insideCloudPage("methodsTable", "billing", "&show=methodsTable");
		}
	}, 'json');
}

var blockDomainAdd = false;
function addDomainAutorenewal(id, warning, billing, domain_name, sortBy, page) {
	showConfirmation(warning, function () {
		var scroll = $(window).scrollTop();
		if (blockDomainAdd == true) {
			return false;
		}
		blockDomainAdd = true;
		blockButton('domainActivateIcon_' + id, 'autorenewal_domain_' + id + '_loading');
		if (typeof(billing) != 'undefined') {
			blockButton('domainsPopupButton', 'domainsPopupLoading');
		}
		$.post(AJAXACTIONS_URL + '?action=billing', {
			'action': 'addDomainAutorenewal',
			'id': id,
		}, function(response) {
			blockDomainAdd = false;
			unBlockButton('domainActivateIcon_' + id, 'autorenewal_domain_' + id + '_loading');
			if (typeof(billing) != 'undefined') {
				unBlockButton('domainsPopupButton', 'domainsPopupLoading');
			}
			if (response.status == 0) {
				showPopupMessage(response.message);
			} else {
				if (typeof(billing) == 'undefined') {
					if (typeof(domain_name) != 'undefined' || domain_name != null) {
						insideCloudPage('domainRenew', 'domainRenew', '&show=view-page&filter=' + domain_name);
					} else {
						showPopup('domainRenew', '&show=view-popup');
						insideCloudPage("dashboard-domains", "main", "&show=domains");
					}
				} else {
					if (billing != 'dashboard-billing') {
						insideCloudPage("domainsTable", "billing", "&show=domainsTable&page=1");
					}
					if (billing == 'dashboard-billing') {
						insideCloudPage("dashboard-domains", "main", "&show=domains&page=" + page + "&sortBy=" + sortBy, function() {
							$('html').scrollTop(scroll);
						});
					}
					hidePopup();
					$('html').scrollTop(scroll);
					showPopupMessage(response.message);
				}
			}
		}, 'json');
	});
}

function billing_addDomainAutorenewal () {
	if (blockDomainAdd == true) {
		return false;
	}
	blockDomainAdd = true;
	blockButton('domainsPopupButton', 'domainsPopupLoading');
	var id = $('#addDomainName').val();
	$.post(AJAXACTIONS_URL + '?action=billing', {
		'action': 'getDomainAutorenewalConfirmation',
		'id': id,
	}, function(response) {
		blockDomainAdd = false;
		unBlockButton('domainsPopupButton', 'domainsPopupLoading');
		if (response.status == 0) {
			showPopupMessage(response.message);
		} else {
			addDomainAutorenewal(id, response.message, 'billing');
		}
	}, 'json');
	
}

function dashboard_addDomainAutorenewal (id, page, sortBy) {
	if (blockDomainAdd == true) {
		return false;
	}
	blockDomainAdd = true;
	blockButton('domainsPopupButton', 'domainsPopupLoading');
	$.post(AJAXACTIONS_URL + '?action=billing', {
		'action': 'getDomainAutorenewalConfirmation',
		'id': id,
	}, function(response) {
		blockDomainAdd = false;
		unBlockButton('domainsPopupButton', 'domainsPopupLoading');
		if (response.status == 0) {
			showPopupMessage(response.message);
		} else {
			addDomainAutorenewal(id, response.message, 'dashboard-billing', null, sortBy, page);
		}
	}, 'json');
	
}

var blockDomainDelete = false;
function billing_cancelDomainAutorenewal (id, page) {
	if (blockDomainDelete == true) {
		return false;
	}
	blockDomainDelete = true;
	blockButton('delete_domain_' + id + '_button', 'delete_domain_' + id + '_loading');
	$.post(AJAXACTIONS_URL + '?action=billing', {
		'action': 'cancelDomainAutorenewal',
		'id': id,
	}, function(response) {
		blockDomainDelete = false;
		unBlockButton('delete_domain_' + id + '_button', 'delete_domain_' + id + '_loading');
		if (response.status == 0) {
			showPopupMessage(response.message);
		} else {
			insideCloudPage("domainsTable", "billing", "&show=domainsTable&page=" + page);
		}
	}, 'json');
}

var unblockcancelDomainAutorenewal = false;
function domainRenew_cancelDomainAutorenewal (id, name, warning, popup) {
	showConfirmation(warning, function () {
		if (unblockcancelDomainAutorenewal == true) {
			return false;
		}
		unblockcancelDomainAutorenewal = true;
		blockButton('domainDeactivateIcon_' + id, 'autorenewal_domain_' + id + '_loading');
		$.post(AJAXACTIONS_URL + '?action=billing', {
			'action': 'cancelDomainAutorenewal',
			'id': id,
		}, function(response) {
			unblockcancelDomainAutorenewal = false;
			unBlockButton('domainDeactivateIcon_' + id, 'autorenewal_domain_' + id + '_loading');
			if (response.status == 0) {
				showPopupMessage(response.message);
			} else {
				if (typeof(popup) != 'undefined') {
					showPopup('domainRenew', '&show=view-popup');
					insideCloudPage("dashboard-domains", "main", "&show=domains");
				} else {
					insideCloudPage('domainRenew', 'domainRenew', '&show=view-page&filter=' + name);
				}
			}
		}, 'json');
	});
}

var blockAddSSLAutorenewalButton = false;
function dashboard_addSSLAutorenewal(id, page, warning, billing) {
	showConfirmation(warning, function () {
		if (blockAddSSLAutorenewalButton == true) {
			return false;
		}
		blockAddSSLAutorenewalButton = true;
		if (typeof (billing) != 'undefined') {
			blockButton('sslsPopupButton', 'sslsPopupLoading');
		} else {
			blockButton('sslActivateIcon_' + id, 'autorenewal_' + id + '_loading', 'block');
		}

		$.post(AJAXACTIONS_URL + '?action=billing', {
			'action': 'addSSLAutorenewal',
			'id': id,
		}, function (response) {
			blockAddSSLAutorenewalButton = false;
			if (typeof (billing) != 'undefined') {
				unBlockButton('sslsPopupButton', 'sslsPopupLoading');
			} else {
				unBlockButton('sslActivateIcon_' + id, 'autorenewal_' + id + '_loading', 'block');
			}
			if (response.status == 0) {
				showPopupMessage(response.message);
			} else {
				if (typeof (billing) == 'undefined') {
					showPopupMessage(response.message);
					insideCloudPage("dashboard-ssl-certificates", "main", "&show=ssl-certificates&page=" + page);
					hidePopup();
				} else {
					showPopupMessage(response.message);
					insideCloudPage("sslTable", "billing", "&show=sslTable&page=1");
					hidePopup();
				}
			}
		}, 'json');
	});
}

function billing_addSSLAutorenewal () {
	if (blockAddSSLAutorenewalButton == true) {
		return false;
	}
	blockAddSSLAutorenewalButton = true;
	blockButton('sslsPopupButton', 'sslsPopupLoading');
	var id = $('#addSSLs').val();
	$.post(AJAXACTIONS_URL + '?action=billing', {
		'action': 'getSSLsAutorenewalConfirmation',
		'id': id,
	}, function(response) {
		blockAddSSLAutorenewalButton = false;
		unBlockButton('sslsPopupButton', 'sslsPopupLoading');
		if (response.status == 0) {
			showPopupMessage(response.message);
		} else {
			dashboard_addSSLAutorenewal(id, 1, response.message, 'billing');
		}
	}, 'json');
	
}

var blockCancelSSLAutorenewalButton = false;
function dashboard_cancelSSLAutorenewal(id, page, warning) {
	showConfirmation(warning, function () {
		if (blockCancelSSLAutorenewalButton == true) {
			return false;
		}
		blockCancelSSLAutorenewalButton = true;
		blockButton('sslDeactivateIcon_' + id, 'autorenewal_' + id + '_loading');
		$.post(AJAXACTIONS_URL + '?action=billing', {
			'action': 'cancelSSLAutorenewal',
			'id': id,
		}, function(response) {
			blockCancelSSLAutorenewalButton = false;
			unBlockButton('sslDeactivateIcon_' + id, 'autorenewal_' + id);
			if (response.status == 0) {
				showPopupMessage(response.message);
			} else {
				insideCloudPage("dashboard-ssl-certificates", "main", "&show=ssl-certificates&page=" + page);
			}
		}, 'json');
	});
}

var blockSSLDelete = false;
function cancelSSLAutorenewal (id, page) {
	if (blockSSLDelete == true) {
		return false;
	}
	blockSSLDelete = true;
	blockButton('delete_ssl_' + id + '_button', 'delete_ssl_' + id + '_loading');
	$.post(AJAXACTIONS_URL + '?action=billing', {
		'action': 'cancelSSLAutorenewal',
		'id': id,
	}, function(response) {
		blockSSLDelete = false;
		unBlockButton('delete_ssl_' + id + '_button', 'delete_ssl_' + id + '_loading');
		if (response.status == 0) {
			showPopupMessage(response.message);
		} else {
			insideCloudPage("sslTable", "billing", "&show=sslTable&page=" + page);
		}
	}, 'json');
}

function billing_cancelPlanAutorenewal() {
	$.post(AJAXACTIONS_URL + '?action=billing', {
		'action': 'cancelPlanAutorenewal'
	}, function(response) {
		if (response.status == 0) {
			showPopupMessage(response.message);
		} else {
			insideCloudPage("planTable", "billing", "&show=planTable");
		}
	}, 'json');
}

function billing_changePlanAutorenewalPeriod () {
	$.post(AJAXACTIONS_URL + '?action=billing', {
		'action': 'changePlanAutorenewalPeriod',
		'period': $('input[name="period"]:checked').val(),
	}, function(response) {
		if (response.status == 0) {
			showPopupMessage(response.message);
		} else {
			insideCloudPage("planTable", "billing", "&show=planTable");
			hidePopup();
		}
	}, 'json');
}

var blockPlanButton = false;
function subscription_addPlanAutorenewal() {
	if (blockPlanButton == true) {
		return false;
	}
	blockPlanButton = true;
	blockButton('planButton', 'plan_loading');
	$.post(AJAXACTIONS_URL + '?action=billing', {
		'action': 'addPlanAutorenewal'
	}, function(response) {
		if (response.status == 0) {
			blockPlanButton = false;
			unBlockButton('planButton', 'plan_loading');
			showPopupMessage(response.message);
		} else if (typeof(response.order_id) != 'undefined') {
			$('#processWaiting').css('display', 'block');
			setTimeout(function () {
				window.location = '/orders/view/' + response.order_id + '/';
			}, 10000);
		} else {
			window.location = '/subscription/';
		}
	}, 'json');
}

function subscription_cancelPlanAutorenewal(warning) {
	showConfirmation(warning, function () {
		$.post(AJAXACTIONS_URL + '?action=billing', {
			'action': 'cancelPlanAutorenewal'
		}, function(response) {
			if (response.status == 0) {
				showPopupMessage(response.message);
			} else {
				window.location = '/subscription/';
			}
		}, 'json');
	});
}

function subscription_hasNoPaymentMethod () {
	$.post(AJAXACTIONS_URL + '?action=billing', {
		'action': 'hasNoPaymentMethod'
	}, function(response) {
		window.location = '/billing/';
	}, 'json');
}



var blockAddGWAutorenewalButton = false;
function dashboard_addGWAutorenewal(id, page, warning, billing) {
	showConfirmation(warning, function () {
		if (blockAddGWAutorenewalButton == true) {
			return false;
		}
		blockAddGWAutorenewalButton = true;
		if (typeof (billing) != 'undefined') {
			blockButton('gwPopupButton', 'gwPopupLoading');
		} else {
			blockButton('gwActivateIcon_' + id, 'autorenewal_' + id + '_loading', 'block');
		}

		$.post(AJAXACTIONS_URL + '?action=billing', {
			'action': 'addGWAutorenewal',
			'id': id,
		}, function (response) {
			blockAddGWAutorenewalButton = false;
			if (typeof (billing) != 'undefined') {
				unBlockButton('gwPopupButton', 'gwPopupLoading');
			} else {
				unBlockButton('gwActivateIcon_' + id, 'autorenewal_' + id + '_loading', 'block');
			}
			if (response.status == 0) {
				showPopupMessage(response.message);
			} else {
				if (typeof (billing) == 'undefined') {
					showPopupMessage(response.message);
					insideCloudPage("dashboard-google-workspace", "main", "&show=google-workspace&page=" + page);
					hidePopup();
				} else {
					showPopupMessage(response.message);
					insideCloudPage("gwTable", "billing", "&show=gwTable&page=1");
					hidePopup();
				}
			}
		}, 'json');
	});
}

function billing_addGWAutorenewal () {
	if (blockAddGWAutorenewalButton == true) {
		return false;
	}
	blockAddGWAutorenewalButton = true;
	blockButton('gwPopupButton', 'gwPopupLoading');
	var id = $('#addGWs').val();
	$.post(AJAXACTIONS_URL + '?action=billing', {
		'action': 'getGWAutorenewalConfirmation',
		'id': id,
	}, function(response) {
		blockAddGWAutorenewalButton = false;
		unBlockButton('gwPopupButton', 'gwPopupLoading');
		if (response.status == 0) {
			showPopupMessage(response.message);
		} else {
			dashboard_addGWAutorenewal(id, 1, response.message, 'billing');
		}
	}, 'json');
	
}

var blockCancelGWAutorenewalButton = false;
function dashboard_cancelGWAutorenewal(id, page, warning) {
	showConfirmation(warning, function () {
		if (blockCancelGWAutorenewalButton == true) {
			return false;
		}
		blockCancelGWAutorenewalButton = true;
		blockButton('gwDeactivateIcon_' + id, 'autorenewal_' + id + '_loading');
		$.post(AJAXACTIONS_URL + '?action=billing', {
			'action': 'cancelGWAutorenewal',
			'id': id,
		}, function(response) {
			blockCancelGWAutorenewalButton = false;
			unBlockButton('gwDeactivateIcon_' + id, 'autorenewal_' + id);
			if (response.status == 0) {
				showPopupMessage(response.message);
			} else {
				insideCloudPage("dashboard-google-workspace", "main", "&show=google-workspace&page=" + page);
			}
		}, 'json');
	});
}

var blockGWDelete = false;
function cancelGWAutorenewal (id, page) {
	if (blockGWDelete == true) {
		return false;
	}
	blockGWDelete = true;
	blockButton('delete_gw_' + id + '_button', 'delete_gw_' + id + '_loading');
	$.post(AJAXACTIONS_URL + '?action=billing', {
		'action': 'cancelGWAutorenewal',
		'id': id,
	}, function(response) {
		blockGWDelete = false;
		unBlockButton('delete_gw_' + id + '_button', 'delete_gw_' + id + '_loading');
		if (response.status == 0) {
			showPopupMessage(response.message);
		} else {
			insideCloudPage("gwTable", "billing", "&show=gwTable&page=" + page);
		}
	}, 'json');
}

/* Autorenewals EOF */

/* Domain Pricing Page */
function openBulkDomainRegistration () {
	$('#cloudnspop .popup-content').addClass('popup-content-tabs');
	showPopup('domainRegister', '&show=viewRegister', function() {
		$('#cloudnspop .popup-content').removeClass('popup-content-tabs');
	}, function(){
		domain_showBulkRegistration();
	});
}


/* *** Responsive *** */

/* Mobile menu */

function openMobileMenu () {
	$(window).resize(function() {
		if($(this).width() > 870) {
			$('.mobile-nav').removeClass('show');
			$('#mobileNavBtn').removeClass("close");
		}
	});
	
	$('.open-drop-down + .menu').css('display', 'none');
	$('.mobile-nav').toggleClass("show");
 	$('#mobileNavBtn').toggleClass("close");
}

function expandMobileMenu (element) {
	$(element).toggleClass('open');
}

function openWikiMenu () {
	$('.wiki-menu').toggleClass("show");
 	$('#mobileWikiBtn').toggleClass("close");
}

function showFeatures (type, element) {
	var translation = '';
	
	if (type == 'basic') {
		translation = 'basic_features';
	}
        
	if (type == 'extended') {
		translation = 'extended_features';
	}
        
        if (type == 'check') {
		translation = 'check_types';
	}
        
        if (type == 'notification') {
		translation = 'notification_types';
	}
	
	$(element).text(function(i, text) {
		return text === "+ " + __(translation) ? "- " + __(translation) : "+ " + __(translation);
	});
	
	$('.' + type + 'Features').toggleClass(type + "FeaturesHide");
}

/* Table scroll */
function checkWidth (element, secondElement){
	if (typeof(secondElement) != 'undefined') {
		var compareTo = secondElement;
	} else {
		var compareTo = element;
	}
	var width = $("." + compareTo).width();
	if ($("." + element + " table").width() > width) {
		$("." + element).addClass("overx");
		if (element == 'table-h-scroll.table-zones') {
			$("#dnsLimits").css('width', width - 20);
		}
	} else {
		$("." + element).removeClass("overx");
	}
}

function showScrollArrows () {
	var width = 0;
	var set = $(".tabs-scroll li");
	set.each(function(index, element){
		width += $(this).width();
		if (element != (set.length - 1)) {
			width += parseInt($(this).css("margin-right"));
		}
	});
	
	var outerWidth = $('.tabs-scroll ul').width();
	if (width > outerWidth) {
		$('.scrollArrow').css('display', 'block');
	} else {
		$('.scrollArrow').css('display', 'none');
	}
}

var SITE_DIRECTION = 'ltr';
function checkDirection (direction) {
	if (direction == 'rtl') {
		SITE_DIRECTION = 'rtl';
	}
}

var z = 0;
var tabsScroll = 0;
function tabsSlideLeft () {
	z = tabsScroll = 0;
	$(".tabs-scroll ul").animate({scrollLeft: "0"});
}

function tabsSlideRight (tab) {
	var set = $(".tabs-scroll li");
	
	if (typeof(tab) != 'undefined') {
		z = tab;
		for (var i=1; i<=z; i++) {
			tabsScroll += parseInt($(".tabs-scroll ul li.tab" + i).width()) + parseInt($(".tabs-scroll ul li.tab" + i).css("margin-right"));
		}
	} else {
		if (z < set.length) {
			z++;
		}
		$(".tabs-scroll ul li.tab" + (set.length-2)).css("margin-right", "15px");
		var newMargin = $(".tabs-scroll ul li.tab" + z).width() + parseInt($(".tabs-scroll ul li.tab" + z).css("margin-right"));
		if (newMargin > tabsScroll) {
			tabsScroll += newMargin;
		}
	}
	
	if (z+2 >= set.length) {
		$(".tabs-scroll ul").addClass('responsiveScroll');
	} else {
		$(".tabs-scroll ul").removeClass('responsiveScroll');
	}
	
	if (SITE_DIRECTION == 'rtl') {
		$('.tabs-scroll ul').animate({scrollLeft: "-=" + tabsScroll});
	} else {
		$('.tabs-scroll ul').animate({scrollLeft: "+=" + tabsScroll});
	}
}

function toggleZoneMenu (id) {
	$('.zones-menu.menu ul').not('#menu-' + id).css('display', 'none');
	$('#menu-' + id).toggle();
	if ($('#menu-' + id).is(':visible')) {
		$('#dashboard-zones table').css('padding-bottom', $('#menu-' + id).height());
	} else {
		$('#dashboard-zones table').css('padding-bottom', '0');
	}
}

function toggleSharedZoneMenu (id) {
	$('.shared-menu.menu ul').not('#shared-menu-' + id).css('display', 'none');
	$('#shared-menu-' + id).toggle();
	if ($('#shared-menu-' + id).is(':visible')) {
		$('#dashboard-shared-zones table').css('padding-bottom', $('#shared-menu-' + id).height());
	} else {
		$('#dashboard-shared-zones table').css('padding-bottom', '0');
	}
}

function toggleSSLMenu (id) {
	$('.ssl-menu.menu ul').not('#ssl-menu-' + id).css('display', 'none');
	$('#ssl-menu-' + id).toggle();
	if ($('#ssl-menu-' + id).is(':visible')) {
		$('#dashboard-ssl-certificates table').css('padding-bottom', $('#ssl-menu-' + id).height());
	} else {
		$('#dashboard-ssl-certificates table').css('padding-bottom', '0');
	}
}

function toggleSharedSSLMenu (id) {
	$('.shared-ssl-menu.menu ul').not('#shared-ssl-menu-' + id).css('display', 'none');
	$('#shared-ssl-menu-' + id).toggle();
	if ($('#shared-ssl-menu-' + id).is(':visible')) {
		$('#dashboard-shared-ssls table').css('padding-bottom', $('#shared-ssl-menu-' + id).height());
	} else {
		$('#dashboard-shared-ssls table').css('padding-bottom', '0');
	}
}

function toggleRecordsMenu (id) {
	
	$('.records-menu.menu ul').not('#records-menu-' + id).css('display', 'none');
	$('#records-menu-' + id).toggle();
	if ($('#records-menu-' + id).is(':visible')) {
		$('#records-table table').css('padding-bottom', $('#records-menu-' + id).height());
	} else {
		$('#records-table table').css('padding-bottom', '0');
	}
}

function toggleZoneButtonMenu (id) {
	$('.zones-button-menu.menu ul').not('#button-menu-' + id).css('display', 'none');
	$('#button-menu-' + id).toggle();
	if ($('#button-menu-' + id).is(':visible')) {
		$('#zone-name-wraper').attr('style', 'padding-bottom: ' + $('#button-menu-' + id).height() + 'px !important');
		$('#quickSearchWraper').css('top', '1px');
	} else {
		$('#zone-name-wraper').css('padding-bottom', '0');
		$('#quickSearchWraper').css('top', '-30px');
	}
}

function toggleGoogleWorkspaceMenu (id) {
	$('.gw-menu.menu ul').not('#gw-menu-' + id).css('display', 'none');
	$('#gw-menu-' + id).toggle();
	if ($('#gw-menu-' + id).is(':visible')) {
		$('#dashboard-google-workspace table').css('padding-bottom', $('#gw-menu-' + id).height());
	} else {
		$('#dashboard-google-workspace table').css('padding-bottom', '0');
	}
}

function toggleMonitoringMenu (id) {
	$('.monitoring-records-menu ul').not('#monitoring-records-menu-' + id).css('display', 'none');
	$('#monitoring-records-menu-' + id).toggle();
	if ($('#monitoring-records-menu-' + id).is(':visible')) {
		$('#dashboard-monitoring-records table').css('padding-bottom', $('#monitoring-records-menu-' + id).height());
	} else {
		$('#dashboard-monitoring-records table').css('padding-bottom', '0');
	}
}

function toggleBackupsMenu (id) {
	$('.zones-menu.menu ul').not('#menu-' + id).css('display', 'none');
	$('#menu-' + id).toggle();
	if ($('#menu-' + id).is(':visible')) {
		$('#backups-table table').css('padding-bottom', $('#menu-' + id).height());
	} else {
		$('#backups-table table').css('padding-bottom', '0');
	}
}

function toggleBackupsRecordsMenu (id) {
	$('.records-menu.menu ul').not('#records-menu-' + id).css('display', 'none');
	$('#records-menu-' + id).toggle();
	if ($('#records-menu-' + id).is(':visible')) {
		$('#backup-zone-table table').css('padding-bottom', $('#records-menu-' + id).height());
		$('#backup-deleted-zone-records-table table').css('padding-bottom', $('#records-menu-' + id).height());
	} else {
		$('#backup-zone-table table').css('padding-bottom', '0');
		$('#backup-deleted-zone-records-table table').css('padding-bottom', '0');
	}
}

function showFreeSslDeleted (zone_id) {
	showPopup('view-dns-backup-deleted', '&show=freessl&zone=' + zone_id);
}

var blockAdyen = false;
function submit_adyenCardDetails (id) {
	
	$('#encryptedCardNumber').tipsy('hide');
	$('#encryptedExpiryMonth').tipsy('hide');
	$('#encryptedExpiryYear').tipsy('hide');
	$('#encryptedSecurityCode').tipsy('hide');
	$('#holderName').tipsy('hide');
	
	if (blockAdyen == true) {
		return false;
	}
	blockAdyen = true;
	blockButton('submitCardDetails', 'loading_adyen');
	
	$.post(AJAXACTIONS_URL + '?action=order', {
		'action': 'adyenCardDetails',
		'order_id': id,
		'encryptedExpiryMonth': $('#encryptedMonthBlob').val(),
		'encryptedExpiryYear': $('#encryptedYearBlob').val(),
		'encryptedCardNumber': $('#encryptedCardBlob').val(),
		'encryptedSecurityCode': $('#encryptedCvcBlob').val(),
		'holderName': $('#holderName').val(),
		'currency': $('#currency').val(),
	}, function(response) {
		unBlockButton('submitCardDetails', 'loading_adyen');
		blockAdyen = false;

		if (response.status == 0) {
			if (typeof(response.errors) != 'undefined') {
				$.each(response.errors, function(index, message) {
					var element = $('#' + index);
					var tipsyGravity = 'w';
					if (index == 'encryptedExpiryMonth') {
						tipsyGravity = 'n';
					}
					if (index == 'amount') {
						tipsyGravity = 'e';
					}
					element.addClass('border-color', 'red');
					element.attr('title', message);
					element.tipsy({
						gravity: tipsyGravity,
						trigger: 'manual',
						html: false
					});
					element.tipsy('show');
					$(window).resize(function(){
						element.tipsy('show');
					});
				});
			} else {
				showPopupMessage(response.message);
			}
		} else if (typeof response.redirect !== 'undefined') {
			$('#adyen_redirect_form_container').html(response.redirect);
			$('#adyen_redirect_form').submit();
		} else if (typeof(response.url) != 'undefined') {
			window.location = response.url;
		} else {
			window.location = '/payment/notify/success/';
		}
		
	}, 'json');
}

var blockAdyenCheckout = false;
function submit_adyenCheckoutCardDetails (id) {
	
	$('#encryptedCardNumber').tipsy('hide');
	$('#encryptedExpiryMonth').tipsy('hide');
	$('#encryptedExpiryYear').tipsy('hide');
	$('#encryptedSecurityCode').tipsy('hide');
	$('#holderName').tipsy('hide');
	
	if (blockAdyenCheckout == true) {
		return false;
	}
	blockAdyenCheckout = true;
	blockButton('submitCardDetails', 'loading_adyen');
	
	$.post(AJAXACTIONS_URL + '?action=order', {
		'action': 'adyenCheckoutCardDetails',
		'order_id': id,
		'encryptedExpiryMonth': $('#encryptedMonthBlob').val(),
		'encryptedExpiryYear': $('#encryptedYearBlob').val(),
		'encryptedCardNumber': $('#encryptedCardBlob').val(),
		'encryptedSecurityCode': $('#encryptedCvcBlob').val(),
		'holderName': $('#holderName').val(),
		'currency': $('#currency').val(),
	}, function(response) {
		unBlockButton('submitCardDetails', 'loading_adyen');
		blockAdyenCheckout = false;

		if (response.status == 0) {
			if (typeof(response.errors) != 'undefined') {
				$.each(response.errors, function(index, message) {
					var element = $('#' + index);
					var tipsyGravity = 'w';
					if (index == 'encryptedExpiryMonth') {
						tipsyGravity = 'n';
					}
					if (index == 'amount') {
						tipsyGravity = 'e';
					}
					element.addClass('border-color', 'red');
					element.attr('title', message);
					element.tipsy({
						gravity: tipsyGravity,
						trigger: 'manual',
						html: false
					});
					element.tipsy('show');
					$(window).resize(function(){
						element.tipsy('show');
					});
				});
			} else {
				showPopupMessage(response.message);
			}
		} else if (typeof response.redirect !== 'undefined') {
			$('#adyen_redirect_form_container').html(response.redirect);
			$('#adyen_redirect_form').submit();
		} else if (typeof(response.url) != 'undefined') {
			window.location = response.url;
		} else {
			window.location = '/payment/notify/success/';
		}
		
	}, 'json');
}

function show30DaysStats (zone_id) {
	$('.popup-wraper').addClass('popup-700');
	showPopup('main', '&show=stats30days&zone=' + zone_id, function () {
		$('.popup-wraper').removeClass('popup-700');
	});
}

function openSubheaderMenu () {
	$('#subHeaderMobileMenu').toggle();
}

function zone_menuButtonsSizes () {
	$('.control-menu button').height('auto');
	var btnWidth = $('.control-menu button').width();
	var btnHeight = $('.control-menu button').height();
	
	if (btnWidth < btnHeight) {
		if (btnWidth+10 > btnHeight) {
			$('.control-menu button').height(btnWidth+10);
		}
	} else {
		$('.control-menu button').height(btnWidth);
	}
}

function showNewsArticle (element, selector) {
	$(element).parents("." + selector).toggleClass(selector + "-focus");
}

function copyToClipboard (id) {
	var copyText = document.getElementById("url-" + id);
	copyText.select();
	document.execCommand("copy");
}

blockCopyBtn = false;
function copyTextToClipboard (element, to_copy, btn, btn_loader) {
	blockCopyBtn = true;
	
        var display = 'block';
	var temp = $("<input>");
	$("body").append(temp);
        
	if (element == 'url') {
		var url = window.location.href;
		temp.val(url).select();
	} else if (element == 'textarea') {
		temp.val($('#' + to_copy).val()).select();
	} else {
		temp.val($('#' + to_copy).text()).select();
	}
        
        if (element = 'promo') {
                display = 'inline-block';
        }
	
	document.execCommand("copy");
	blockButton(btn, btn_loader, display);	
	if (document.execCommand("copy")) {
		unBlockButton(btn, btn_loader, display);
		blockCopyBtn = false;
	}
	temp.remove();
}

function copyPromoCode (to_copy) {
        var temp = $("<input>");
        $("body").append(temp);
        temp.val($('#' + to_copy).text()).select();
        
        //show temporary tipsy
        element = $('#'+to_copy);
        message = 'Copied';
        gravity = 'w';

        element.attr('title', message);
        element.tipsy({
                gravity: gravity,
                trigger: 'manual',
                fade: true,
                html: true
        });
        
        element.tipsy('show');
        document.execCommand("copy");
        
        setTimeout(function () {
		$(element).tipsy('hide');
        }, 1000);
        
	temp.remove();
        
        addCloudPageCallBack(function () {
                $(element).tipsy('hide');
        });
}

function generateSpfRecord () {
	var spf_string = 'v=spf1 ';
	var a_record = $('#spf_a_yes').is(':checked') ? 'a ' : '';
	var mx_record = $('#spf_mx_yes').is(':checked') ? 'mx ' : '';
	var ipv4 = $('#ipv4').val().split(' ').filter(element => element).map(i => 'ip4:' + i).join(' ') + ' ';
	var ipv6 = $('#ipv6').val().split(' ').filter(element => element).map(i => 'ip6:' + i).join(' ') + ' ';
	var include = $('#include').val().split(' ').filter(element => element).map(i => 'include:' + i).join(' ') + ' ';
	var policy = $('#policy').val();
	
	if (policy == '1') {
		policy = ' -all';
	} else if (policy == '2') {
		policy = ' ~all';
	} else if (policy == '3') {
		policy = ' ?all';
	}
	
	spf_string = spf_string.concat(mx_record).concat(a_record).concat(ipv4).concat(ipv6).concat(include).trim().concat(policy);
	
	$(".spf_record").val(spf_string);
	
	$("textarea").each(function () {
		this.setAttribute("style", "height:" + (this.scrollHeight) + "px;");
	}).on("input", function () {
		this.style.height = (this.scrollHeight) + "px";
	});
}

function generateDmarcRecord () {
	var dmarc_string = '';
	var policy = $("input[type='radio'][name='dmarc_policy']:checked").val();
	var version = $('#protocol_version').val();
	var filtering = $('#filtering').val();
	var interval = $('#interval').val();
	var forensic = $('#forensic').val();
	var aggregate = $('#aggregate').val();
	
	if (version) {
		version = 'v=' + version + ';';
	} else {
		version = '';
	}
	
	if (policy) {
		policy = 'p=' + policy + ';'
	} else {
		policy = '';
	}
	
	if (filtering) {
		filtering = 'pct=' + filtering + ';';
	} else {
		filtering = '';
	}
	
	if (interval) {
		interval = 'ri=' + interval;
	} else {
		interval = '';
	}
	
	if (forensic) {
		forensic = $('#forensic').val().split(' ').filter(element => element).map(i => 'mailto:' + i);
		var forensic_result = '';
		
		if (forensic.length === 1) {
			forensic_result = forensic[0];
		} else {
			var forensic_last = forensic.pop();
			forensic_result = forensic.join(',') + ',' + forensic_last;
		}
		
		var forensic_string = 'ruf=' + forensic_result + ';';
	} else {
		var forensic_string = '';
	}
	
	if (aggregate) {
		aggregate = $('#aggregate').val().split(' ').filter(element => element).map(i => 'mailto:' + i);
		var aggregate_result = '';
		
		if (aggregate.length === 1) {
			aggregate_result = aggregate[0];
		} else {
			var aggregate_last = aggregate.pop();
			aggregate_result = aggregate.join(',') + ',' + aggregate_last;
		}
		
		var aggregate_string = 'rua=' + aggregate_result + ';';
	} else {
		aggregate_string = '';
	}
	
	dmarc_string = dmarc_string.concat(version).concat(policy).concat(filtering).concat(aggregate_string).concat(forensic_string).concat(interval);
	
	$(".dmarc_record").val(dmarc_string);
	
	$("textarea").each(function () {
		this.setAttribute("style", "height:" + (this.scrollHeight) + "px;");
	}).on("input", function () {
		this.style.height = (this.scrollHeight) + "px";
	});
}

function deleteFromCart (product_id) {
	$.post(AJAXACTIONS_URL + '?action=order', {
		'action': 'deleteFromCart',
		'product_id': product_id
	}, function(response) {
		if (response.status == 0) {
			showPopupMessage(response.message);
		} else {
			insideCloudPage('cart-products', 'cart', '&show=products-table');
			insideCloudPage('cart-payment', 'cart', '&show=payment-page');
			updateCart();
		}
	}, 'json');
}

var BLOCK_CHECKOUT_BUTTON = false;
function submitCartOrder () {
	if (BLOCK_CHECKOUT_BUTTON === true) {
		return false;
	}
	BLOCK_CHECKOUT_BUTTON = true;
	blockButton('checkout_button', 'checkout_loading');
	var scroll = $('#cartForm').offset().top;
	
	$.post(AJAXACTIONS_URL + '?action=order', {
		'action': 'submitOrder',
		'form': $('#cartForm').serialize(),
		'cvv': $('#encryptedCvcBlob').val(),
		'tos': $('#tos_checkbox').is(':checked') ? 1 : 0,
	}, function(response) {
		
		BLOCK_CHECKOUT_BUTTON = false;
		unBlockButton('checkout_button', 'checkout_loading', 'inline');
		if (typeof response.redirect !== 'undefined') {
			$('#adyen_redirect_form_container').html(response.redirect);
			$('#adyen_redirect_form').submit();
		} else if (typeof(response.url) != 'undefined') {
			window.location = response.url;
		} else {
			$.each($(':input'), function(index, element) {
				$('#tos').tipsy('hide');
				$(element).tipsy('hide');						
				$(element).removeClass('error');
			});
			if (response.status == 0) {
				if (typeof(response.message) != 'undefined') {
					showPopupMessage(response.message);
				} else if (typeof(response.errors) != 'undefined') {
					$(document).scrollTop(scroll);
					var tos = false;
					var gravity = 'w';
					$.each(response.errors, function(type, message) {
						if (type == 'tos') {
							tos = true;
							gravity = 'e';
						}
						element = $('#cartForm #' + type);
						
						if (type == 'payment_method') {
							gravity = 'e';
							element = $('#cartForm input[type="radio"][name="payment_method"]:checked + span');
						}
						
						if (type == 'telnocc' || type == 'faxnocc') {
							gravity = 'e';
							element = $('#cartForm label[for="' + type + '"]');
						}
						
						if (type == 'telnocc' || type == 'faxnocc') {
							$('#cartForm #' + type).addClass('error');
						} else {
							element.addClass('error');
						}
						element.attr('title', message);
						element.tipsy({
							gravity: gravity,
							trigger: 'manual',
							html: true
						});
						element.tipsy('show');
					});
					$(window).resize(function(){
						$.each(response.errors, function(type, message) {
							if (type == 'tos') {
								tos = true;
								gravity = 'e';
							}
							element = $('#cartForm #' + type);

							if (type == 'payment_method') {
								gravity = 'e';
								element = $('#cartForm input[type="radio"][name="payment_method"]:checked + span');
							}

							element.addClass('error');
							element.attr('title', message);
							element.tipsy({
								gravity: gravity,
								trigger: 'manual',
								html: true
							});
							element.tipsy('show');
						});
					});
					if (tos) {
						scrolll = $('#tos').offset().top;
						$(document).scrollTop(scrolll);
					}
				}
			} else {
				insideCloudPage('cart-products', 'cart', '&show=products-table');
				insideCloudPage('cart-payment', 'cart', '&show=payment-page');
				updateCart();
			}
		}
	}, 'json');
}

function payOrderAgain (order_id) {
	blockButton('checkout_button', 'checkout_loading');
	$.post(AJAXACTIONS_URL + '?action=orders', {
		'action': 'payOrderAgain',
		'order_id': order_id,
		'cvv': $('#encryptedCvcBlob').val(),
		'method': $('[name=payment_method]:radio:checked').val()
	}, function(response) {
		if (typeof response.redirect !== 'undefined') {
			$('#adyen_redirect_form_container').html(response.redirect);
			$('#adyen_redirect_form').submit();
		} else if (typeof(response.url) != 'undefined') {
			window.location = response.url;
		} else {
			showPopupMessage(response.message);
		}
	}, 'json');
}

function zone_showHostSearch () {
	$('.host-filed').css('display', 'none');
	$('.search-by-host').css('display', 'flex');
	$('#hostInput').focus();
}

function zone_showPointstoSearch () {
	$('.points-to-filed').css('display', 'none');
	$('.search-by-points-to').css('display', 'flex');
	$('#pointsToInput').focus();
	$('#pointsToInput').val(SEARCH_BY_POINTS_TO);
}

var BLOCK_HOST_SEARCH = false;
var ZONE_RECORDS_HOSTNAME = null;
function zone_searchByHost (pagination) {
	if (BLOCK_HOST_SEARCH == true) {
		return false;
	}
	BLOCK_HOST_SEARCH = true;
	blockButton('hostsearch_button', 'hostsearch_loading');
	
	var tld = $('#hostInput').val().toLowerCase();
	
	if (typeof(pagination) == undefined) {
		if (tld.length >= 1) {

			var nomatch = $('td div.host-name:not(:contains("' + tld + '"))');
			var match = $('td div.host-name:contains("' + tld + '")');

			nomatch.parents('tr').addClass('records-hide');
			match.parents('tr').removeClass('records-hide');
		} else {
			$('.records').removeClass('records-hide');
		}
		
		BLOCK_HOST_SEARCH = false;
		unBlockButton('hostsearch_button', 'hostsearch_loading');
	} else {
		ZONE_RECORDS_HOSTNAME = tld;
		zone_getRecords();
		BLOCK_HOST_SEARCH = false;
		unBlockButton('hostsearch_button', 'hostsearch_loading');
	}
}

var ZONE_RECORDS_LOCATION = null;
function zone_searchByLocation (pagination) {
		
	var location = $('#location').val();
	
	if (typeof(pagination) == undefined) {
		if (location.length >= 1) {

			var nomatch = $('td div.host-name:not(:contains("' + location + '"))');
			var match = $('td div.host-name:contains("' + location + '")');

			nomatch.parents('tr').addClass('records-hide');
			match.parents('tr').removeClass('records-hide');
		} else {
			$('.records').removeClass('records-hide');
		}
		
	} else {
		ZONE_RECORDS_LOCATION = location;
		zone_getRecords();
	}
}

var BLOCK_POINTSTO_SEARCH = false;
var SEARCH_BY_POINTS_TO = null;
var RELOAD_WITH_SEARCH = false;
function zone_searchByPointsTo () {
	if (typeof $('#pointsToInput').val() === 'undefined' || $('#pointsToInput').val().length == 0 && SEARCH_BY_POINTS_TO !== null && RELOAD_WITH_SEARCH !== true) {
		SEARCH_BY_POINTS_TO = null;
	} else {
		RELOAD_WITH_SEARCH = false;
	}
	
	if (BLOCK_POINTSTO_SEARCH == true) {
		return false;
	}
	
	BLOCK_POINTSTO_SEARCH = true;
	blockButton('pointsto_button', 'pointsto_loading');
	
	var record = typeof $('#pointsToInput').val() !== 'undefined' ? $('#pointsToInput').val().toLowerCase() : '';
	if (!SEARCH_BY_POINTS_TO || record.length > 0) {
		SEARCH_BY_POINTS_TO = record;
	}
	
	if (SEARCH_BY_POINTS_TO.length >= 1) {
		zone_showPointstoSearch();
		checkClearable();
		var nomatch = $('td div.pointsto-filed:not(:contains("' + SEARCH_BY_POINTS_TO + '"))');
		var match = $('td div.pointsto-filed:contains("' + SEARCH_BY_POINTS_TO + '")');
		$('.filter-warning').addClass('records-hide');
		$('.ns-warning').addClass('records-hide');
		
		if (match.length < 1) {
			$('.hidden-filter-warning').removeClass('records-hide');
		}
		
		nomatch.parents('tr').addClass('records-hide');
		match.parents('tr').removeClass('records-hide');
	} else {
		$('.records').removeClass('records-hide');
		$('.ns-warning').removeClass('records-hide');
		$('.filter-warning').removeClass('records-hide');
		$('.hidden-filter-warning').addClass('records-hide');
		SEARCH_BY_POINTS_TO = null;
	}
	BLOCK_POINTSTO_SEARCH = false;
	unBlockButton('pointsto_button', 'pointsto_loading');
}

function resizeWikiVideo () {
	var width = $('.wiki-content iframe').width();
	var unit = (width/16);
	var height = (unit*9);
	$('.wiki-content iframe').height(height);
}

function resizeFilterInput () {
	if ($('body').width() <= 870) {
		$('input.tld-filter').width('10px');
		var tldWidth = $('tr.tlds:not(".tldsHide")').children('td.tld').width();
		$('input.tld-filter').width(tldWidth);
	}
}

function checkLivechatMail () {
	
	var element = $('#livechatMail');
		
	element.tipsy('hide');
	element.removeClass('error');
	
	var regex = /^[^\s@]+@[^\s@]+\.[a-zA-z]+$/;
	if (!regex.test(element.val())) {
		element.addClass('error');
		element.attr('title', 'You need to enter a valid email address');
		element.tipsy({
			gravity: 's',
			trigger: 'manual',
			html: true
		});
		element.tipsy('show');
		$(window).resize(function(){
			element.tipsy('show');
		});
	} else {
		Tawk_API.setAttributes({'name' : element.val(), 'email' : element.val() }, function(error){});
		Tawk_API.popup(); 
		hidePopupMessage();
	}
}

function showHideClearButton(id) {
	var inputVal = $('#ns_' + id).val();
	
	if (inputVal != '') {
		$('#clear_ns_' + id).removeClass('hidden');
	} else {
		$('#clear_ns_' + id).addClass('hidden');
	}
}

function checkOrderStatus(order, status, time, callback) {
	$.post(AJAXACTIONS_URL + '?action=orders', {
		'type': 'getOrderStatus',
		'order_id': order
	}, function(newStatus) {
		if (newStatus != status) {
			callback();
		} else {
			setTimeout(function () {
				checkOrderStatus(order, status, time, callback);
			}, time);
		}
	}, 'json');
}

function landing_dnsPremiumPromo (type_id, period) {
	$.post(AJAXACTIONS_URL + '?action=premium-dns-promo', {
		'type': 'orderPremiumDnsPromo',
		'type_id': type_id,
		'period': period
	}, function(response) {
		if (!response.status) {
			showPopupMessage(response.message);
		} else {
			window.location = '/order/step/1/type/dns-promo';
		}
	}, 'json');
	return false;
}

var loadHcaptchaId = false;
function loadHcaptcha (callback) {
        if (typeof callback !== 'undefined') {
                loadHcaptchaId = callback;
        }

        if (typeof hcaptcha === 'undefined') {
                var script = document.createElement('script');
                script.src = "https://js.hcaptcha.com/1/api.js?render=explicit";
                document.head.appendChild(script);

                script.onload = function () {
                        var interval = setInterval(function () {
                                if (typeof window.hcaptcha.render !== 'undefined') {
                                        clearInterval(interval);

                                        if (loadHcaptchaId) {
                                                loadHcaptchaId();
                                        }
                                }
                        }, 100);
                };

                script.onerror = function () {
                        loadJs(function () {
                                loadHcaptchaId();
                        }, 'hcaptcha');
                };
        } else {
                if (loadHcaptchaId) {
                        loadHcaptchaId();
                }
        }
}

function externalJobs_addNew (type, values) {
	
	var request = {
		'request' : 'addNew',
		'type' : parseInt(type),
		'data' : {}
	};
	
	switch (request.type) {
		// export failover history
		case 7:
			request.data.record_id = values.record_id;
			request.data.domain_id = values.domain_id;
			request.data.fullhost = values.fullhost;
			request.data.type = values.type;
			request.data.record_type = values.record_type;
			request.data.record_record = values.record_record;
			break;
		// export zones
		case 11:
			request.data.user_id = values.user_id;
			break;
		// export monitoring history
		case 18:
			request.data.record_id = values.record_id;
			request.data.name = values.name;
			request.data.type = values.type;
			break;
	}
	
	$.post(AJAXACTIONS_URL + '?action=jobs', request, function (response) {
		if (!response.status) {
			var popupMessage = '';
			$.each(response.errors, function (index, message) {
				popupMessage += message + '<br>';
			});
			showPopupMessage(popupMessage);
		} else {
			window.location = '/jobs/job/' + response.job_id + '/';
			return true;
		}
	}, 'json');
}

function monitoring_addToCart (type_id, selector, productType) {
	
	var period = $('input[name=' + selector + 'period_' + type_id + ']:checked').val();
	
	$.post(AJAXACTIONS_URL + '?action=cart', {
		'type': 'addMonitoring',
		'type_id': type_id,
		'months': period,
		'product_type': productType
	}, function(response) {
		if (!response.status) {
			showPopupMessage(response.message);
		} else {
			window.location.href = '/order/step/1/';
		}
	}, 'json');
}

var blockActivateMonitoringTrial = false;
function monitoring_startTrial (action) {
	if (blockActivateMonitoringTrial == true) {
		return false;
	}
	blockActivateMonitoringTrial = true;
	blockButton(action + '-button', action + '-loading', 'block');
	
	$.post(AJAXACTIONS_URL + '?action=monitoring', {
		'type': 'activateTrial',
		'trialAction': action
	}, function(response) {
		unBlockButton(action + '-button', action + '-loading', 'block');
		blockActivateMonitoringTrial = false;
		if (!response.status) {
			showPopupMessage(response.message);
		} else {
			showPopupMessage(response.message,
			function () {
				location.reload();
			});
		}
	}, 'json');
}

var blockUpgradeMonitoringPlan = false;
function monitoring_upgradePlan (type, confirmText) {
	if (blockUpgradeMonitoringPlan == true) {
		return false;
	}
	showConfirmation(confirmText, function () {
		blockUpgradeMonitoringPlan = true;
		blockButton('monitoring-upgrade-' + type +  '-button', 'monitoring-upgrade-' + type + '-loading', 'block');

		$.post(AJAXACTIONS_URL + '?action=monitoring', {
			'type': 'upgrade',
			'type_id': type
		}, function(response) {
			unBlockButton('monitoring-upgrade-' + type +  '-button', 'monitoring-upgrade-' + type + '-loading', 'block');
			blockUpgradeMonitoringPlan = false;
			if (!response.status) {
				showPopupMessage(response.message);
			} else {
				showPopupMessage(response.message,
				function () {
					location.reload();
				});
			}
		}, 'json');
	});
}

function monitoring_upgradeChecks (checks, confirmText) {
	showConfirmation(confirmText, function () {
		blockUpgradeMonitoringChecks = true;
		blockButton('add_checks_button', 'add_checks_loading', 'block');

		$.post(AJAXACTIONS_URL + '?action=monitoring', {
			'type': 'upgradeChecks',
			'checks': checks
		}, function(response) {
			unBlockButton('add_checks_button', 'add_checks_loading', 'inline-block');
			blockUpgradeMonitoringChecks = false;
			if (!response.status) {
				showPopupMessage(response.message);
			} else {
				showPopupMessage(response.message,
				function () {
					location.reload();
				});
			}
		}, 'json');
	});
}

var blockUpgradeMonitoringChecks = false;
function monitoring_getChecksUpgradeTime () {
	if (blockUpgradeMonitoringPlan == true) {
		return false;
	}
	var checks = $('#additional_checks').val();
	$.post(AJAXACTIONS_URL + '?action=monitoring', {
		'type': 'getUpgradeChecksTimeMessage',
		'checks': checks
	}, function(response) {
		if (response.status == 0) {
			showPopupMessage(response.message);
		} else {
			monitoring_upgradeChecks(checks, response.message);
		}
	}, 'json');
}

var blockMonitoringAddAutorenewal = false;
function monitoring_addAutorenewal() {
	if (blockMonitoringAddAutorenewal == true) {
		return false;
	}
	blockMonitoringAddAutorenewal = true;
	blockButton('planButton', 'plan_loading');
	$.post(AJAXACTIONS_URL + '?action=billing', {
		'action': 'addMonitoringAutorenewal'
	}, function(response) {
		if (response.status == 0) {
			blockMonitoringAddAutorenewal = false;
			unBlockButton('planButton', 'plan_loading');
			showPopupMessage(response.message);
		} else if (typeof(response.order_id) != 'undefined') {
			$('#processWaiting').css('display', 'block');
			setTimeout(function () {
				window.location = '/orders/view/' + response.order_id + '/';
			}, 10000);
		} else {
			window.location = '/subscription-monitoring/';
		}
	}, 'json');
}

function monitoring_cancelAutorenewal(warning) {
	showConfirmation(warning, function () {
		$.post(AJAXACTIONS_URL + '?action=billing', {
			'action': 'cancelMonitoringAutorenewal'
		}, function(response) {
			if (response.status == 0) {
				showPopupMessage(response.message);
			} else {
				window.location = '/subscription-monitoring/';
			}
		}, 'json');
	});
}

function monitoring_resetKey (id, warning) {
	showConfirmation(warning, function () {
		$.post(AJAXACTIONS_URL + '?action=monitoring', {
			'type': 'resetKey',
			'id': id
		}, function(response) {
			if (response.status == 0) {
				showPopupMessage(response.message);
			} else {
				showPopupMessage(response.message, function() {
					window.location = '/monitoring-records/record/' + id + '/';
				});
			}
		}, 'json');
	});
}

var blockMonitoringContactsSave = false;
function monitoring_saveContacts (record_id) {
	if (blockMonitoringContactsSave == true) {
		return false;
	}
	blockMonitoringContactsSave = true;
	blockButton('saveContacts', 'contacts_loading');
	
	$.each($('.input-text'), function (index, element) {
		$(element).tipsy('hide');
	});
	$('.select').tipsy('hide');
	$.post(AJAXACTIONS_URL + '?action=profile', {
		'type': 'saveContactDetails',
		'name': $('#name').val(),
		'company': $('#company').val(),
		'vat': $('#vat').val(),
		'eik': $('#eik').val(),
		'address': $('#address').val(),
		'zip': $('#zip').val(),
		'city': $('#city').val(),
		'state': $('#state').val(),
		'country': $('#country').val(),
		'telno': $('#telno').val(),
		'telnocc': $('#telnocc').val(),
		'password': $('#password').val()
	}, function(response) {
		if (typeof response.action !== 'undefined') {
			eval(response.action);
			return false;
		}
		$('#password').val('');
		if (response.status == 0) {
			unBlockButton('saveContacts', 'contacts_loading', 'block');
			blockMonitoringContactsSave = false;
			if (typeof(response.errors) == 'object') {
				$.each(response.errors, function(type, message) {
					var element = $('#' + type);
					if (type == 'telnocc') {
						var tipsyGravity = 'e';
					} else {
						var tipsyGravity = 'w';
					}
					element.attr('title', message);
					element.tipsy({
						gravity: tipsyGravity,
						trigger: 'manual',
						html: true
					});
					element.tipsy('show');
				});
				
				$(window).resize(function(){
					$.each(response.errors, function(type, message) {
						var element = $('#' + type);
						if (type == 'telnocc') {
							var tipsyGravity = 'e';
						} else {
							var tipsyGravity = 'w';
						}
						element.attr('title', message);
						element.tipsy({
							gravity: tipsyGravity,
							trigger: 'manual',
							html: true
						});
						element.tipsy('show');
					});
				});
				
				$(window).scroll(function(){
					$.each(response.errors, function(type, message) {
						var element = $('#' + type);
						if (type == 'telnocc') {
							var tipsyGravity = 'e';
						} else {
							var tipsyGravity = 'w';
						}
						element.attr('title', message);
						element.tipsy({
							gravity: tipsyGravity,
							trigger: 'manual',
							html: true
						});
						element.tipsy('show');
					});
				});
			} else {
				showPopupMessage(response.errors);
			}
		} else {
			monitoring_createNotification(record_id);
		}
	}, 'json');
}

function monitoring_copyExistingRecord(record_id, page) {
	$.post(AJAXACTIONS_URL + '?action=monitoring-records', {
		'action': 'copyMonitoringRecord',
		'record_id': record_id,
	}, function(data) {
		response = JSON.parse(data);
		if (typeof(response.action) != 'undefined') {
			eval(response.action);
		} else if (response.record_status == 0) {
			showPopupMessage(response.message);
		} else {
			additionalData = response.additional_data;
			showPopup('monitoring-records', '&show=add-new&page=' + page, function(){}, function() {
				$('#fo_name').val(response.name);
                                
                                if (response.check_type_id != 12) {
                                        $('#fo_ip').val(response.ip);
                                }
                                
				$('#fo_check_type').val(response.check_type_id);
                                
                                if (response.check_type_id != 10) {
                                        $('#fo_monitoring_region').val(response.monitoring_region);
                                }
                                
                                $('#fo_check_period').val(response.check_period);
                                $('#fo_status_change_checks').val(response.status_change_checks);
                                
                                if (response.state == 1) {
                                        $('#monitoring_state_active').prop('checked', true);
                                } else {
                                        $('#monitoring_state_paused').prop('checked', true);
                                }
                                
                                if (response.check_type_id == 4 || response.check_type_id == 5 || response.check_type_id == 6 || response.check_type_id == 7) {
                                         $('#fo_http_host').val(response.check_settings.host);
                                         $('#fo_http_port').val(response.check_settings.port);
                                         $('#fo_http_path').val(response.check_settings.path);
                                         $('#fo_http_status_code').val(response.check_settings.http_status_code);
                                         $('#fo_http_timeout').val(response.check_settings.timeout);
                                }
                                
                                if (response.check_type_id == 6 || response.check_type_id == 7) {
                                        $('#fo_http_content').val(response.check_settings.content);
                                        
                                        if (response.check_settings.content_match == 1) {
                                              $('#fo_http_match_type_exact').prop('checked', true);  
                                        }
                                        
                                        if (response.check_settings.content_match == 2) {
                                              $('#fo_http_match_type_keyword').prop('checked', true);  
                                        }
                                        
                                        if (response.check_settings.content_match == 3) {
                                              $('#fo_http_match_type_regex').prop('checked', true);  
                                        }
                                }
                                
                                if (response.check_type_id == 8 || response.check_type_id == 9) {
                                        $('#fo_port').val(response.check_settings.port);
                                        
                                        if (response.check_settings.open == 1) {
                                              $('#monitoring_port_open').prop('checked', true);  
                                        }
                                        
                                        if (response.check_settings.open == 0) {
                                              $('#monitoring_port_closed').prop('checked', true);  
                                        }
                                }
                                
                                if (response.check_type_id == 10) {
                                        $('#fo_dns_host').val(response.check_settings.host);
                                        $('#fo_dns_type').val(response.check_settings.query_type);
                                        $('#fo_dns_response').val(response.check_settings.response);
                                }
                                
                                if (response.check_type_id == 13) {
                                        $('#fo_ssl_host').val(response.check_settings.host);
                                        $('#fo_ssl_port').val(response.check_settings.port);
                                        $('#fo_ssl_timeout').val(response.check_settings.timeout);
                                }
			});
		}
	});
}

function billing_cancelMonitoringAutorenewal() {
	$.post(AJAXACTIONS_URL + '?action=billing', {
		'action': 'cancelMonitoringAutorenewal'
	}, function(response) {
		if (response.status == 0) {
			showPopupMessage(response.message);
		} else {
			insideCloudPage("monitoringTable", "billing", "&show=monitoringTable");
		}
	}, 'json');
}

function billing_changeMonitoringAutorenewalPeriod () {
	$.post(AJAXACTIONS_URL + '?action=billing', {
		'action': 'changeMonitoringAutorenewalPeriod',
		'period': $('input[name="period"]:checked').val(),
	}, function(response) {
		if (response.status == 0) {
			showPopupMessage(response.message);
		} else {
			insideCloudPage("monitoringTable", "billing", "&show=monitoringTable");
			hidePopup();
		}
	}, 'json');
}

function billing_changeGwAutorenewalPeriod (id) {
	$.post(AJAXACTIONS_URL + '?action=billing', {
		'action': 'changeGwAutorenewalPeriod',
		'period': $('input[name="period"]:checked').val(),
		'gw_id': id
	}, function(response) {
		if (response.status == 0) {
			showPopupMessage(response.message);
		} else {
			insideCloudPage("gwTable", "billing", "&show=gwTable&page=1");
			hidePopup();
		}
	}, 'json');
}

function billing_changeDomainAutorenewalPeriod (id) {
	$.post(AJAXACTIONS_URL + '?action=billing', {
		'action': 'changeDomainAutorenewalPeriod',
		'period': $('input[name="period"]:checked').val(),
		'domain_id': id
	}, function(response) {
		if (response.status == 0) {
			showPopupMessage(response.message);
		} else {
			insideCloudPage("domainsTable", "billing", "&show=domainsTable&page=1");
			hidePopup();
		}
	}, 'json');
}

function api_showSubIdSearch () {
	$('.sub-id-filed').css('display', 'none');
	$('#sub-id-title').css('display', 'none');
	$('.search-by-sub-id').css('display', 'flex');
}

function api_showSubUserSearch () {
	$('.sub-user-filed').css('display', 'none');
	$('#sub-user-title').css('display', 'none');
	$('.search-by-sub-user').css('display', 'flex');
}

function api_searchBySubUser (page) {
	
	var apiUserId = $('#idInput').val();
	var apiUser = $('#userInput').val();
	
	insideCloudPage('subUsersTableBody', 'api-settings', '&show=apiSubUsersTable&page=' + page + '&api-user-id=' + apiUserId + '&api-user=' + apiUser);
}

function hideSubSearchForms () {
	if ($('#userInput').val() == 0) {
		$('.sub-user-filed').css('display', 'inline-block');
		$('#sub-user-title').css('display', 'inline-block');
		$('.search-by-sub-user').css('display', 'none');
	}
	if ($('#idInput').val() == 0) {
		$('.sub-id-filed').css('display', 'inline-block');
		$('#sub-id-title').css('display', 'inline-block');
		$('.search-by-sub-id').css('display', 'none');
	}
}

function fixTableColSpan (groups, element) {
	var windowWidth = $(window).width();
	
	if (groups == 1) {
		$(element).attr('colspan', 2);
	} else {
		if (windowWidth <= 1020) {
			$(element).attr('colspan', 2);
		} else {
			$(element).attr('colspan', 3);
		}
	}
}

function tools_changeMethodOptions () {
	var toolType = $('.search-tool').val();
	$('.search-resolver').css('display', 'none');
	$('.search-location').css('display', 'none');
	$('.search-record-type').css('display', 'none');
	$('.search-nameserver').css('display', 'none');
	
	if (toolType == 'ip' || toolType == 'audit') {
		$('.search-resolver').css('display', '');
	}
	if (toolType == 'speed') {
		$('.search-location').css('display', '');
		$('.search-record-type').css('display', '');
		$('.search-nameserver').css('display', '');
	}
}

function zone_namedCheckzone (zone_id) {
	$.post(AJAXACTIONS_URL + '?action=records', {
		'show': 'named-checkzone',
		'zone': zone_id
	}, function (data) {
		if (typeof(data.action) != 'undefined') {
			eval(data.action);
		} else {
			showPopupMessage(data);
		}
	});
}

function useForAllContactTypes () {
	if ($('#useForAllContactTypes').is(':checked')) {
		$('table.contacts').css('display', 'none');
		$('#reg_contacts').css('display', 'table');
		$('#registrant_contacts').css('display', 'table');
	} else {
		$('table.contacts').css('display', 'table');
	}
}


var clone = '';
function changeColspan(element, compareWidth, originalValue) {
	var width = $("body").width();
	
	if (width <= compareWidth) {
		$.each(element, function (elm, value) {
			var newColspan = (originalValue + value);
			$('.' + elm).attr('colspan', newColspan);
			if (value == 0 && $('.' + elm).length > 0) {
				clone = $('.' + elm).clone();
				$('.' + elm).remove();
			}
		});
	}
	
	if (width > compareWidth) {
		$(".heading-first-row").append(clone);
		$.each(element, function (elm, value) {
			$('.' + elm).attr('colspan', originalValue);
		});
	}
}

function sendContactForm() {
        $.post(AJAXACTIONS_URL + '?action=case-studies', {
		'action': 'sendContactForm',
		'name': $('#name').val(),
                'email': $('#email').val(),
                'company': $('#company').val(),
                'challenges': $('#challenges').val(),
                'form_type': $('#form-type').val()
	}, function (data) {
		response = JSON.parse(data);
		if (response.status == 0) {
                        $('#name').css('border-color', '');
                        $('#email').css('border-color', '');
                        $('#challenges').css('border-color', '');
                        for (i = 0; i < response.errors.length; i++) {
                                $('#' + response.errors[i]).css('border-color', 'red');
                        }
		} else {
                        $('#name').val('').css('border-color', '');
                        $('#email').val('').css('border-color', '');
                        $('#company').val('');
                        $('#challenges').val('').css('border-color', '');
			showPopupMessage(response.message);
		}
	});
}

function getOffer (product) {
        
        var name = $('#name').val();
        var mail = $('#mail').val();
        var ddos = $('[name=ddos]:radio:checked').val();
        var zones = $('#zones').val();
        var records = $('#records').val();
        var queries = $('#queries').val();
        var queryPeaks = $('#queryPeaks').val();
        var forwards = $('#forwards').val();
        var geodns = $('[name=geodns]:radio:checked').val();
        var dedicatedServerNames = $('[name=dedicatedServerNames]:radio:checked').val();
        var requirements = $('#requirements').val();
        var hcaptchaResponse = '';
        
	if ($('#offer-form .h-captcha').length && typeof hcaptcha_id !== 'undefined') {
		hcaptchaResponse = hcaptcha.getResponse(hcaptcha_id);
	}
        
        $.post(AJAXACTIONS_URL + '?action=get-offer', {
                'action': 'getOffer',
		'name': name,
                'mail': mail,
                'ddos': ddos,
                'zones': zones,
                'records': records,
                'queries': queries,
                'queryPeaks': queryPeaks,
                'forwards': forwards,
                'geodns': geodns,
                'dedicatedServerNames': dedicatedServerNames,
                'requirements': requirements,
		'product': product,
                'hcaptcha': hcaptchaResponse
                
	}, function (data) {
		response = JSON.parse(data);
                
                if (response.status == 1) {
                        if (typeof(response.plan) != 'undefined') {
                                showPopup('get-offer', '&show=planInfo&id='+response.plan+'&name='+name+'&mail='+mail+'&ddos='+ddos+'&zones='+zones+'&records='+records+'&queries='+queries+'&queryPeaks='+queryPeaks+'&forwards='+forwards+'&geodns='+geodns+'&dedicatedServerNames='+dedicatedServerNames+'&requirements='+requirements);
                        } else {
                                sendToSales(product);
                        }
                } else {
                        window.location = response.redirect;
                }
	});
}

function sendToSales (product) {
        $.post(AJAXACTIONS_URL + '?action=get-offer', {
                'action': 'sendToSales',
		'name': $('#name').val(),
                'mail': $('#mail').val(),
                'ddos': $('[name=ddos]:radio:checked').val(),
                'zones': $('#zones').val(),
                'records': $('#records').val(),
                'queries': $('#queries').val(),
                'queryPeaks': $('#queryPeaks').val(),
                'forwards': $('#forwards').val(),
                'geodns': $('[name=geodns]:radio:checked').val(),
                'dedicatedServerNames': $('[name=dedicatedServerNames]:radio:checked').val(),
                'requirements': $('#requirements').val(),
                'product': product
	}, function (data) {
                response = JSON.parse(data);
                window.location = response.redirect;
	});
}

function sortDomainPricingList (element, category) {
	var order = $('.' + element).hasClass('ASC') ? 'DESC' : 'ASC';
        var orderBy = element;
	$('.' + element).removeClass('ASC');
        $('.' + element).removeClass('DESC');
	$('.arrow-span').removeClass('up').removeClass('sorting-arrow');
        
        if (order == 'DESC' && element != 'privacy-protection' && element != 'dnssec') {
                orderBy += '-desc';
        }
        
        if (order == 'ASC' && (element == 'privacy-protection' || element == 'dnssec')) {
                orderBy += '-asc';
        }
	
	insideCloudPage('domain-pricing-list-table', 'domain-pricing-list', '&show=table&order-by=' + orderBy + '&category=' + category, function() {
		$('.' + element).removeClass('ASC').removeClass('DESC');
		$('.' + element).addClass(order);
		if (order == 'ASC') {
			$('.' + element).next('.arrow-span').addClass('sorting-arrow up');
			
		} else {
			$('.' + element).next('.arrow-span').removeClass('up');
			$('.' + element).next('.arrow-span').addClass('sorting-arrow');
		}
	});
}

function initMap() {
	var defaultZoom = 2;
	var isMobile = window.innerWidth <= 768;

	loadJs(function () {
		var map = L.map('map', {
			center: [31.505, -0.09],
			zoom: defaultZoom,
			dragging: isMobile,
			maxBounds: [
				[-90, -180],
				[90, 180]
			],
			zoomControl: false,
			minZoom: 2,
			maxZoom: 7
		});
		var data = mapContent;
		// Обхождане на обектите в GeoJSON и добавяне на latency с някакво random число за сега
		data.features.forEach(function (feature) {
			feature.properties.latency = Math.random() * 100;
		});

		L.geoJSON(data, {
			style: function (feature) {
				var latency = feature.properties.latency;
				var fillColor = latency > 50 ? 'red' : 'green';

				return {
					fillColor: fillColor,
					weight: 0.3,
					opacity: 1,
					color: 'white',
					fillOpacity: 0.7
				};
			},
			onEachFeature: function (feature, layer) {
				layer.on('click', function () {
					var countryInfo = feature.properties;
					alert('Country: ' + countryInfo.name + '\nLatency: ' + countryInfo.latency);
				});

				var latency = feature.properties.latency;
				var fillColor = latency > 50 ? 'red' : 'green';

				// Добавяне на събитие за навлизане на мишката в държава (mouseout)
				layer.on('mouseover', function () {
					layer.setStyle({
						fillColor: fillColor,
						fillOpacity: 0.3
					});
				});

				// Добавяне на събитие за напускане на мишката (mouseout)
				layer.on('mouseout', function () {
					layer.setStyle({
						fillColor: fillColor,
						fillOpacity: 0.7
					});
				});
			}
		}).addTo(map);

		//забранява zoom със скрола
		map.scrollWheelZoom.disable();

		//zoom + бутон
		document.getElementById('zoom-in-button').addEventListener('click', function () {
			var currentZoom = map.getZoom();
			var newZoom = currentZoom + 1;
			map.setZoom(newZoom);
		});

		//zoom - бутон
		document.getElementById('zoom-out-button').addEventListener('click', function () {
			var currentZoom = map.getZoom();
			var newZoom = currentZoom - 1;
			map.setZoom(newZoom);
		});

		//Тук се позволява местенето по картата, само ако е различен от deffault-ния или е на мобилно
		map.on('zoomend', function () {
			var currentZoom = map.getZoom();

			if (isMobile) {
				map.dragging.enable();
			} else {
				if (currentZoom !== defaultZoom) {
					map.dragging.enable();
				} else {
					map.dragging.disable();
					map.setView([51.505, -0.09], defaultZoom);
				}
			}
		});
	}, 'map');
}

function toggleFileInput() {
        var selectFileRadio = document.getElementById("select_file");
        var fileInput = document.getElementById("file_input");
        var textInput = document.getElementById("text_input");

        if (selectFileRadio.checked) {
            fileInput.style.display = "block";
            textInput.style.display = "none";
        } else {
            fileInput.style.display = "none";
            textInput.style.display = "block";
        }
}

