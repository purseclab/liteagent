/**
 * @version 4.24.4
 * Date: 2024-05-16T13:28:11.025Z
 */
/* CDC COMMON COMPONENT */

// Establish the CDC namespace
// @TODO: move back to const eventually -
//        too many contrib libs try to redefine currently
window.CDC = window.CDC || {};

(function () {
	'use strict';
	/**
	 * Common methods and utilities
	 * @namespace CDC.Common
	 */
	CDC.Common = {};
	CDC.Common.runtime = CDC.Common.runtime || {};

	/**
	 * Sanitize HTML string
	 * from: https://github.com/cure53/DOMPurify/
	 * @name CDC.Common.cleanHTML
	 * @param {string} content HTML string to sanitize
	 * @returns {string} Sanitized HTML
	 */
	CDC.Common.cleanHTML = function (content) {
		// Make certain DOMPurify script is loaded
		if ('function' !== typeof window.DOMPurify) {
			return content;
		}
		//eslint-disable-next-line
		return DOMPurify.sanitize(content);
	};

	/**
	 * Clean a string for use as an attribute
	 * @name CDC.Common.cleanAttr
	 * @param {string} attribute Element attribute value to clean
	 * @returns {string} Cleaned attibute value
	 */
	CDC.Common.cleanAttr = function (attribute) {
		return String(attribute)
			.trim()
			.replace(/&/g, '&amp;') /* This MUST be the 1st replacement. */
			.replace(/'/g, '&apos;') /* The 4 other predefined entities, required. */
			.replace(/"/g, '&quot;')
			.replace(/</g, '&lt;')
			.replace(/>/g, '&gt;')
			.replace(/\r\n/g, '') /* Must be before the next replacement. */
			.replace(/[\r\n]/g, '');
	};

	/**
	 * Sanitize URL - only tests for XSS issues
	 * from: https://github.com/braintree/sanitize-url
	 * @name CDC.Common.cleanURL
	 * @param {string} targetURL URL to sanitize
	 * @param {any} blankValue [optional] Value to return on blank, default 'about:blank'
	 * @returns {string|any} Returns sanitized URL, or if unsafe, 'about:blank' or blankValue param
	 */
	CDC.Common.cleanUrl = function (targetURL, blankValue) {
		blankValue = undefined === blankValue ? 'about:blank' : blankValue;
		var urlScheme, urlSchemeParseResults, sanitizedUrl, decodedUrl;
		if (!targetURL) {
			return blankValue;
		}
		sanitizedUrl = String(targetURL)
			.replace(/[^\x20-\x7E]/gim, '')
			.replace(/[^-A-Za-z0-9+&@#/%?=~_|!:,.;\(\){}']+/g, '')
			.trim();
		try {
			decodedUrl = decodeURI(sanitizedUrl);
		} catch (error) {
			// malformed URI
			return blankValue;
		}
		if (/<script/im.test(decodedUrl)) {
			return blankValue;
		}
		urlSchemeParseResults = sanitizedUrl.match(/^([^:]+):/gm);
		if (!urlSchemeParseResults) {
			return sanitizedUrl;
		}
		urlScheme = urlSchemeParseResults[0];
		if (/^(%20|\s)*(javascript|data)/im.test(urlScheme)) {
			return blankValue;
		}
		return sanitizedUrl;
	};

	/**
	 * Normalize a url for comparison later. Strips host, lowercase, removes default index.html
	 * Used for comparing local URLs for equality
	 * @param {*} url url
	 * @return {string}
	 */
	CDC.Common.normalizeUrl = (url) => {
		const defaultFiles = 'index.html|index.htm|default.htm|default.asp|default.html'.split('|');
		const parsed = CDC.Common.parseUrl(url);
		let path = String(parsed.pathname || '').trim();
		let file = '';
		let fileMatch = path.match(/[^\/]+\.[^\/]{2,4}$/);
		if (fileMatch) {
			file = fileMatch[0];
			path = path.replace(/[^\/]+\.[^\/]{2,4}$/, '');
		}
		if (defaultFiles.includes(file.trim().toLowerCase())) {
			file = '';
		}
		return `${path}${file}`.toLowerCase();
	};

	/**
	 * Safe parse a JSON string with optional whitelist array of expected properties
	 *
	 * @name CDC.Common.parseJSON
	 * @param {string} string Input JSON string value
	 * @param {array} props [optional] Array of properties to allow from converted JSON object
	 * @returns {object|null} If JSON is parsed, converted JSON object, otherwise nul
	 */
	CDC.Common.parseJSON = function (string, props) {
		var parsedObj;
		var safeObj = {};
		try {
			parsedObj = $.parseJSON(String(string));
			if ('object' !== typeof parsedObj || !Array.isArray(props)) {
				safeObj = parsedObj;
			} else {
				// copy only expected properties to the safeObj
				props.forEach(function (prop) {
					if (parsedObj.hasOwnProperty(prop)) {
						safeObj[prop] = parsedObj[prop];
					}
				});
			}
			return safeObj;
		} catch (e) {
			console.info("can't parse JSON string: ", string);
			return null;
		}
	};

	/**
	 * Safe method for opening urls, either in current tab or new tab. If URL isn't safe, no action is taken.
	 *
	 * @name CDC.Common.open
	 * @param {string} targetURL URL to open
	 * @param {string} targetWindow [optional] Target tab to open up in.
	 * @example
	 * CDC.Common.open( 'test.html', '_blank' );
	 */
	CDC.Common.open = function (targetURL, targetWindow) {
		targetURL = CDC.Common.cleanUrl(targetURL, false);
		if (!targetURL) {
			console.error('URL is blank. ', targetURL);
			return;
		}
		if (targetWindow) {
			//eslint-disable-next-line
			var target = typeof targetWindow ? targetWindow : null;
			window.open(targetURL, target);
		} else {
			location.href = targetURL;
		}
	};

	/**
	 * Loads a JS script, and runs an optional callback once loaded
	 * @name CDC.Common.loadScript
	 * @param {string|array} scripts  Script or Scripts to load (in order)
	 * @param {function}     callback [optional] Function to callback after JS is loaded
	 */
	CDC.Common.loadScript = function (scripts, callback) {
		if (!Array.isArray(scripts)) {
			scripts = [scripts];
		}
		if (!scripts.length) {
			callback();
			return;
		}
		var script = scripts.shift();
		var eleScript = document.createElement('script'), // NEW SCRIPT TAG
			eleHead = document.getElementsByTagName('head')[0]; // FIRST SCRIPT TAG IN CALLING PAGE

		// LOAD IF SCRIPT VALID ARGUMENT PASSED
		script = CDC.Common.cleanUrl(script, false);
		if (script && 0 < script.length) {
			// SET SCRIPT TAG ATTRIBUTES
			eleScript.src = script; // set the src of the script to your script
			var fctLocalCallback = function () {
				// LOGGING
				// if more scripts to load, continue loading
				if (scripts.length) {
					CDC.Common.loadScript(scripts, callback);
					return;
				}

				// CALLBACK PASSED?
				if (callback !== undefined) {
					// LOG & EXECUTE CALLBACK
					return callback();
				}
			};

			// BIND THE EVENT TO THE CALLBACK FUNCTION
			if (eleScript.addEventListener) {
				eleScript.addEventListener('load', fctLocalCallback, false); // IE9+, Chrome, Firefox
			} else if (eleScript.readyState) {
				eleScript.onreadystatechange = fctLocalCallback; // IE8
			}

			// APPEND SCRIPT TO PAGE
			eleHead.appendChild(eleScript);
		}
	};

	/**
	 * Alias of CDC.Common.loadScript
	 * @name CDC.Common.loadJS
	 * @alias CDC.Common.loadScript
	 */
	CDC.Common.loadJS = CDC.Common.loadScript;

	CDC.Common.typeof = function (data) {
		if (Array.isArray(data)) {
			return 'array';
		}
		return typeof data;
	};

	CDC.Common.toArray = (value) => {
		if (!Array.isArray(value)) {
			if (undefined === value || null === value) {
				return [];
			}
			return [value];
		}
		return value;
	};

	/**
	 * Dynamically load a CSS file from the current domain.
	 *
	 * @name CDC.Common.loadCss
	 * @param {string|array} stylesheetPaths Path or Paths to CSS file(s)
	 * @param {string}       media           Media to apply styles to, default 'print,screen'
	 */
	CDC.Common.loadCss = function (stylesheetPaths, media) {
		if (!Array.isArray(stylesheetPaths)) {
			stylesheetPaths = [stylesheetPaths];
		}
		stylesheetPaths.forEach(function (stylesheetPath) {
			var link = document.createElement('link'),
				hostname = CDC.Common.getSafeHostName(),
				path = CDC.Common.parseUrl(stylesheetPath).pathname;
			link.href = '//' + hostname + path;
			link.type = 'text/css';
			link.rel = 'stylesheet';
			link.media = CDC.Common.cleanAttr(media || 'print,screen');
			document.getElementsByTagName('head')[0].appendChild(link);
		});
	};

	/**
	 * Alias of CDC.Common.loadCss
	 * @name CDC.Common.loadCSS
	 * @alias CDC.Common.loadCss
	 */
	CDC.Common.loadCSS = CDC.Common.loadCss;

	/**
	 * Strips new lines from a string
	 *
	 * @name CDC.Common.cleanString
	 * @param {string} anyString
	 * @returns {string} String stripped of unwanted characters
	 */
	CDC.Common.cleanString = function (anyString) {
		// DEFAULT STRING
		anyString = String(anyString || '');

		// CLEAN IT UP & RETURN IT
		return anyString.replace('\t', '').replace('\r', '').replace('\n', '');
	};

	/**
	 * Generates a randomized 4 character hexadecimal string
	 * @name CDC.Common.s4
	 * @returns {string}
	 */
	CDC.Common.s4 = function () {
		return Math.floor((1 + Math.random()) * 0x10000)
			.toString(16)
			.substring(1);
	};

	// GUID GENERATOR
	/**
	 * Generates a randomized 36 character string with hexadecimal characters and dashes
	 * @name CDC.Common.guid
	 * @returns {string}
	 */
	CDC.Common.guid = function () {
		return (
			CDC.Common.s4() +
			CDC.Common.s4() +
			'-' +
			CDC.Common.s4() +
			'-' +
			CDC.Common.s4() +
			'-' +
			CDC.Common.s4() +
			'-' +
			CDC.Common.s4() +
			CDC.Common.s4() +
			CDC.Common.s4()
		);
	};

	// REPLACE ALL HANDLER
	CDC.Common.replaceAll = function (find, replace, str) {
		if ('|' === find) {
			find = new RegExp('\\|', 'g');
		} else {
			find = new RegExp(find, 'g');
		}
		return str.replace(find, replace);
	};

	/**
	 * Sanitized method for getting the current page's hostname
	 * @name CDC.Common.getSafeHostName
	 * @returns {string} Current page's hostname
	 */
	CDC.Common.getSafeHostName = function () {
		var safeHost = CDC.Common.parseUrl().host;
		var inputHost = CDC.Common.getCallParam('cHost') || CDC.Common.getCallParam('host') || false;
		if (inputHost) {
			inputHost = CDC.Common.parseUrl('//' + inputHost).hostname;
			if (inputHost.match(/\.cdc\.gov$/i)) {
				safeHost = inputHost;
			}
		}
		return safeHost;
	};

	/**
	 * Break a given url into its child parts
	 * _(via: https://www.abeautifulsite.net/parsing-urls-in-javascript)_
	 * @name CDC.Common.parseUrl
	 * @param {string} targetURL [optional] URL to parce, default is the current location href
	 * @returns {{searchObject, protocol: string, hostname: string, search: string, port: string, host: string, hash: string, pathname: string}}
	 */
	CDC.Common.parseUrl = function (targetURL) {
		var parser = document.createElement('a'),
			searchObject = {},
			queries,
			split,
			i;
		// Let the browser do the work
		parser.href = CDC.Common.cleanUrl(targetURL || location.href, '');
		// Convert query string to object
		queries = parser.search.replace(/^\?/, '').split('&');
		for (i = 0; i < queries.length; i++) {
			split = queries[i].split('=');
			searchObject[split[0]] = 2 <= split.length ? split[1] : '';
		}
		// IE fix for pathname - misses leading slash
		var pathname = String(parser.pathname);
		if ('/' !== pathname.charAt(0)) {
			pathname = '/' + pathname;
		}
		return {
			protocol: parser.protocol,
			host: parser.host,
			hostname: parser.hostname,
			port: parser.port,
			pathname: pathname,
			search: parser.search,
			searchObject: searchObject,
			params: searchObject,
			hash: parser.hash,
		};
	};

	// return a random 5 char alphanumeric string
	CDC.Common.getHash = () => Math.floor((1 + Math.random()) * 0x10000).toString(16);

	/**
	 * Checks if url is a cdc.gov domain
	 * @name CDC.Common.cdcUrl
	 * @param targetURL
	 * @returns {boolean}
	 */
	CDC.Common.cdcUrl = function (targetURL) {
		var parts = CDC.Common.parseUrl(targetURL);
		var host = parts.hostname.toLowerCase();
		return 'cdc.gov' === host || 'localhost' === host || '127.0.0.1' === host || RegExp('.cdc.gov$').test(host) || RegExp('.wcms$').test(host);
	};

	// DATA ATTRIBUTE TO CAMEL CASE CONVERTER
	CDC.Common.attrToCamelCase = function (strAttribute) {
		var aryDestination = [],
			arySource,
			strCurr,
			i;

		arySource = strAttribute.toLowerCase().replace('data-', '').split('-');

		for (i = 0; i < arySource.length; i++) {
			strCurr = arySource[i];
			if (0 < i) {
				strCurr = strCurr.charAt(0).toUpperCase() + strCurr.substring(1);
			}
			aryDestination.push(strCurr);
		}

		return aryDestination.join('');
	};

	// LOCAL STORAGE API HELPER
	/**
	 * Local storage helper object
	 * @name CDC.Common.getLocalStorageApi
	 * @param {string} storeName Name of value in localStorage to work with
	 * @returns {Object}
	 */
	CDC.Common.getLocalStorageApi = function (storeName) {
		var localStorageName = storeName;

		var api = {
			val: function () {
				try {
					if ('undefined' !== typeof window.localStorage) {
						var localStore = window.localStorage[localStorageName];
						if (localStore) {
							return JSON.parse(localStore);
						}
					}
				} catch (e) {
					// localStorage is in the browser, but not available for this site.
				}
				return undefined;
			},
			save: function (anyValue) {
				api.valueType = typeof anyValue;
				if ('object' === api.valueType) {
					if ('[object Array]' === Object.prototype.toString.call(anyValue)) {
						api.valueType = 'array';
					}
				}
				try {
					if ('undefined' !== typeof window.localStorage) {
						window.localStorage[localStorageName] = JSON.stringify(anyValue);
					}
				} catch (e) {
					// localStorage is in the browser, but not available for this site.
				}
			},
			clear: function () {
				try {
					if ('undefined' !== typeof window.localStorage) {
						window.localStorage.removeItem(localStorageName);
					}
				} catch (e) {
					// localStorage is in the browser, but not available for this site.
				}
			},
		};

		return api;
	};

	/**
	 * Creates a shallow copy of a given native object
	 * @name CDC.Common.cloneShallow
	 * @param {any} obj Native object to clone
	 * @returns {any} Copy of the given object
	 */
	CDC.Common.cloneShallow = function (obj) {
		var anyReturn = null;
		switch (CDC.Common.typeof(obj)) {
			case 'array':
				anyReturn = obj.slice(0);
				break;
			case 'object':
				anyReturn = Object.assign({}, obj);
				break;
			default:
				anyReturn = obj;
				break;
		}
		return anyReturn;
	};

	/**
	 * Creates a deep copy of a given native object
	 * @name CDC.Common.cloneDeep
	 * @param {any} obj Native object to clone
	 * @returns {any} Copy of the given object
	 */
	CDC.Common.cloneDeep = function (anyVar, safeCopy) {
		if ('undefined' === typeof safeCopy) {
			safeCopy = true;
		}

		var anyReturn = null;

		switch (CDC.Common.typeof(anyVar)) {
			case 'object':
				anyReturn = {};
				var key;
				for (key in anyVar) {
					if (anyVar.hasOwnProperty(key) || !safeCopy) {
						anyReturn[key] = CDC.Common.cloneDeep(anyVar[key]);
					}
				}
				break;

			case 'array':
				anyReturn = anyVar.slice(0);
				break;

			default:
				anyReturn = anyVar;
				break;
		}
		return anyReturn;
	};

	/**
	 * Merge two objects to their first level of properties
	 * @name CDC.Common.mergeShallow
	 * @param {object} obj1 Object to merge
	 * @param {object} obj2 Second object to merge
	 * @returns {object} A merged object
	 */
	CDC.Common.mergeShallow = function (obj1, obj2) {
		return Object.assign(CDC.Common.cloneShallow(obj1), CDC.Common.cloneShallow(obj2));
	};

	// DATE DIFF METHODS
	CDC.Common.dateDiff = {
		/**
		 * Get difference between two date objects in days
		 * @name CDC.Common.dateDiff.inDays
		 * @param {Date} d1 Date 1
		 * @param {Date} d2 Date 2
		 * @returns {number} Difference in days
		 */
		inDays: function (d1, d2) {
			var t2 = d2.getTime();
			var t1 = d1.getTime();
			return parseInt((t2 - t1) / (24 * 3600 * 1000));
		},
		/**
		 * Get difference between two date objects in weeks
		 * @name CDC.Common.dateDiff.inWeeks
		 * @param {Date} d1 Date 1
		 * @param {Date} d2 Date 2
		 * @returns {number} Difference in weeks
		 */
		inWeeks: function (d1, d2) {
			var t2 = d2.getTime();
			var t1 = d1.getTime();
			return parseInt((t2 - t1) / (24 * 3600 * 1000 * 7));
		},
		/**
		 * Get difference between two date objects in months
		 * @name CDC.Common.dateDiff.inMonths
		 * @param {Date} d1 Date 1
		 * @param {Date} d2 Date 2
		 * @returns {number} Difference in months
		 */
		inMonths: function (d1, d2) {
			var d1Y = d1.getFullYear();
			var d2Y = d2.getFullYear();
			var d1M = d1.getMonth();
			var d2M = d2.getMonth();
			return (d2M + 12) * d2Y - (d1M + 12) * d1Y;
		},
		inYears: function (d1, d2) {
			return d2.getFullYear() - d1.getFullYear();
		},
	};

	/**
	 * Given a url with query string as an object
	 * @name CDC.Common.parseQueryString
	 * @param {string} strUrl URl with querystring
	 * @return {object} Parsed query string
	 */
	CDC.Common.parseQueryString = function (strUrl) {
		var objReturn = {};

		strUrl = 0 === strUrl.indexOf('?') ? strUrl.substring(1) : strUrl;

		if (strUrl.length) {
			var aryCallParams = strUrl.split('&');
			var len = aryCallParams.length;
			while (len--) {
				var aryNvp = aryCallParams[len].split('=');
				objReturn[aryNvp[0]] = aryNvp[1];
			}
		}

		return objReturn;
	};

	/**
	 * Render a number with thousandths commas
	 * @name CDC.Common.numberWithCommas
	 * @param {string|number} number Number to return as a comma'd string
	 * @returns string Number with commas
	 */
	CDC.Common.numberWithCommas = function (number) {
		return String(number).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
	};

	// SAFE CALL PARAMETER RETREIVAL METHOD
	CDC.Common.getCallParam = (function () {
		// SET RUNTIME CALLPARAMS TO THAT OF CALLING PAGS LOCATION URL (THIS IS WHERE MOST REQUESTS WILL COME FROM)
		if (!CDC.Common.runtime.callParams) {
			CDC.Common.runtime.callParams = CDC.Common.parseQueryString(window.location.search);
		}

		return function (paramName, blnDecode, strUrl) {
			blnDecode = 'undefined' === typeof blnDecode ? true : blnDecode;
			var objParams = strUrl ? CDC.Common.parseQueryString(strUrl) : CDC.Common.runtime.callParams;
			var anyVar = objParams[paramName] || null;
			return blnDecode && null !== anyVar ? decodeURIComponent(anyVar) : anyVar;
		};
	})();

	// Standard Query getParam
	// getCallParam doesn't uridecode results
	/**
	 * Fetch a query string parameter from the current page by name
	 * @name CDC.Common.getParam
	 * @param {string} name Name of query param to fetch
	 * @returns {string|null} Value of query param if found, or null
	 */
	CDC.Common.getParam = function (name) {
		var url = window.location.href;
		name = name.replace(/[\[\]]/g, '\\$&');
		var regex = new RegExp('[?&]' + name + '(=([^&#]*)|&|#|$)'),
			results = regex.exec(url);
		if (!results) {
			return null;
		}

		if (!results[2]) {
			return '';
		}
		return decodeURIComponent(results[2].replace(/\+/g, ' ')).replace(/[<>]/g, '');
	};

	/**
	 * Fetch a query parameter as a boolean switch
	 * ?<param>    true
	 * ?<param>=0  false
	 * ?<param>=y  true
	 * ?<param>=n  false
	 * @name CDC.Common.getParam
	 * @param {string} name          Name of query param to fetch
	 * @param {boolean} defaultValue Default value to return when no param found
	 * @returns {boolean} Switch value
	 */
	CDC.Common.getParamSwitch = function (name, defaultValue) {
		var param = CDC.Common.getParam(name);
		var value = false;
		if ('string' !== typeof param) {
			return Boolean(defaultValue);
		}
		if ('' === param) {
			return true;
		}
		param = String(param).trim().toLowerCase();
		if (param.match(/^\d+$/)) {
			value = Boolean(parseInt(param, 10));
		} else if (param.match(/^(n|no|f|false|off)$/)) {
			value = false;
		} else {
			value = true;
		}
		return value;
	};

	// DEBOUNCE FUNCTION
	CDC.Common.debounce = function (func, wait, immediate) {
		var timeout;
		return function () {
			var context = this,
				args = arguments;
			var later = function () {
				timeout = null;
				if (!immediate) {
					func.apply(context, args);
				}
			};
			var callNow = immediate && !timeout;
			clearTimeout(timeout);
			timeout = setTimeout(later, wait);
			if (callNow) {
				func.apply(context, args);
			}
		};
	};

	/**
	 * String HTML tags from a string
	 * @name CDC.Common.stripTags
	 * @param {string} input String to clean
	 * @param {array} allowed Array of allowed tags
	 * @returns {string} String stripped of tags
	 */
	CDC.Common.stripTags = function (input, allowed) {
		allowed = (
			String(allowed || '')
				.toLowerCase()
				.match(/<[a-z][a-z0-9]*>/g) || []
		).join(''); // making sure the allowed arg is a string containing only tags in lowercase (<a><b><c>)
		var tags = /<\/?([a-z][a-z0-9]*)\b[^>]*>/gi,
			commentsAndPhpTags = /<!--[\s\S]*?-->|<\?(?:php)?[\s\S]*?\?>/gi,
			brokenTags = /(<\w+(?:\s+\w+=\"[^"]+\")*)(?=[^>]+(?:<|$))/g;
		return String(input)
			.replace(commentsAndPhpTags, '')
			.replace(brokenTags, '')
			.replace(tags, function ($0, $1) {
				return -1 < allowed.indexOf('<' + $1.toLowerCase() + '>') ? $0 : '';
			});
	};

	/**
	 * Return string in TitleCase
	 * @name CDC.Common.titleCase
	 * @param {string} string String to convert
	 * @returns {string} TitleCase string
	 */
	CDC.Common.titleCase = function (string) {
		return String(string)
			.toLowerCase()
			.split(' ')
			.map(function (word) {
				return word.charAt(0).toUpperCase() + word.slice(1);
			})
			.join(' ');
	};

	/**
	 * Return string capitalized
	 * @name CDC.Common.capitalize
	 * @param {string} string String to convert
	 * @returns {string} capitalized string
	 */
	CDC.Common.capitalize = function (string) {
		return String(string).charAt(0).toUpperCase() + String(string).slice(1);
	};

	/**
	 * Diff 2 arrays
	 * @name Returns an array with elements from array b removed from array a
	 * @param {array} a Source array
	 * @param {array} b Target array to remove from source array
	 * @returns {array} Array a with items in array b removed
	 */
	CDC.Common.arrayDiff = function (a, b) {
		if (!Array.isArray(a)) {
			return [];
		}
		if (!Array.isArray(b)) {
			b = [b];
		}
		var c = a.slice();
		$.each(b, function (i, term) {
			var index = c.indexOf(term);
			if (-1 < index) {
				c.splice(index, 1);
			}
		});
		return c;
	};

	/**
	 * Returns an array with all duplicate items removed
	 * @name CDC.Common.unique
	 * @param {array} array Input array
	 * @returns {array} Array with duplicates removed
	 */
	CDC.Common.unique = function (array) {
		if (!Array.isArray(array)) {
			return [];
		}
		array = array.filter(function (el) {
			return Boolean(el);
		});
		return array.filter(function (el, index, arr) {
			return index === arr.indexOf(el);
		});
	};

	/**
	 * Alias of CDC.Common.unique
	 * @name CDC.Common.arrayUnique
	 * @alias CDC.Common.unique
	 */
	CDC.Common.arrayUnique = CDC.Common.unique;

	/**
	 * Left pad a string with leading chars
	 *
	 * @param string  Input string
	 * @param size    Final length of string, default = 2
	 * @param padding Default is '0'
	 * @returns {string}
	 */
	CDC.Common.lpad = function (string, size, padding) {
		string = String(string);
		padding = padding ? String(padding).charAt(0) : '0';
		size = size || 2;
		while (string.length < size) {
			string = padding + string;
		}
		return string;
	};

	/**
	 * Return boolean based on whether or not the hostname is in the development environments
	 * @name CDC.Common.isProd
	 * @returns {Boolean}
	 */
	CDC.Common.isProd = function () {
		return !CDC.parseUrl().hostname.match(/local|vvv|dev|test|stage|prototype/);
	};

	/**
	 * Compares two software version string
	 *
	 * @name CDC.Common.compareVersion
	 * @param {string} v1 Version 1
	 * @param {string} v2 Version 2
	 * @returns {false|integer} False if no comparison can be made, -1|0|1 if comparison made
	 */
	CDC.Common.compareVersion = function (v1, v2) {
		if ('string' !== typeof v1) return false;
		if ('string' !== typeof v2) return false;
		v1 = v1.split('.');
		v2 = v2.split('.');
		const k = Math.min(v1.length, v2.length);
		for (let i = 0; i < k; ++i) {
			v1[i] = parseInt(v1[i], 10);
			v2[i] = parseInt(v2[i], 10);
			if (v1[i] > v2[i]) return 1;
			if (v1[i] < v2[i]) return -1;
		}
		if (v1.length === v2.length) {
			return 0;
		}
		return (v1.length < v2.length) ? -1 : 1;
	};

	// jQuery "safe" overrides for sanitizing HTML
	// clean any HTML before injecting into the page
	if (window.$ && window.$.fn) {
		$.fn.safehtml = function () {
			var args = arguments;
			if (args.length && 'string' === typeof args[0]) {
				// here we're cleaning the set HTML from XSS vulnerabilities
				args[0] = CDC.Common.cleanHTML(args[0]);
			}
			return $.fn.html.apply(this, args);
		};

		// same, cleaning HTML
		$.fn.safeappend = function () {
			var args = arguments;
			if (args.length && 'string' === typeof args[0]) {
				// here we're cleaning the set HTML from XSS vulnerabilities
				args[0] = CDC.Common.cleanHTML(args[0]);
			}
			return $.fn.append.apply(this, args);
		};
	}

	// Store path to TP root, fetched from first /TemplatePackage script
	CDC.tpPath = (function(){
		var scripts = document.getElementsByTagName('script');
		for ( var i = 0; i < scripts.length; i++ ) {
			var src = String(scripts[i].getAttribute('src'));
			if ( -1 < src.indexOf( '/TemplatePackage') ) {
				return String(src).replace(/\/TemplatePackage\/.*/, '')
			}
		}
		return '';
	})();

	CDC.Common.isElement = function(node) {
		if ('object' !== typeof (node)) {
			return false;
		}
		return node && node.nodeType && node.nodeType === Node.ELEMENT_NODE;
	}

	/**
	 * Make an HTML Element
	 * @param {string} tagName tag name of element to make
	 * @param {string|array} classNames class / list of classes to add
	 * @param {object} attributes element attributes
	 * @param {string|HTMLElement} content content inside new element
	 * @returns
	 */
	CDC.Common.make = function(tagName, classNames = '', attributes = {}, content) {
		const el = document.createElement(tagName);
		// merge all classnames and split by whitespace
		let flatClassNames = String( Array.isArray(classNames) ? classNames.join(' ') : classNames ).trim();
		if (flatClassNames) {
			classNames = flatClassNames.split(/\s+/);
			el.classList.add(...classNames);
		}
		if ('object' === typeof attributes) {
			for (const attrName in attributes) {
				el[attrName] = attributes[attrName];
				el.setAttribute(attrName, attributes[attrName]);
			}
		};
		if (content) {
			if (CDC.Common.isElement(content)) {
				el.append(content);
			} else {
				el.innerHTML = content;
			}
		}
		return el;
	};

	// Grab /config/cdc_config.js values from WCMS
	CDC.config = Object.assign({}, window.CDC_WEB_CONFIG, window.CDC_CONFIG);

	// Add aliases
	CDC.isProd = CDC.Common.isProd;
	CDC.getParam = CDC.Common.getParam;
	CDC.open = CDC.Common.open;
	CDC.parseUrl = CDC.Common.parseUrl;
	CDC.cleanUrl = CDC.Common.cleanUrl;
	CDC.cleanHTML = CDC.Common.cleanHTML;
	CDC.cleanAttr = CDC.Common.cleanAttr;
	CDC.debug = CDC.Common.getParamSwitch('cdcdebug', false);
	CDC.make = CDC.Common.make;
	// finally load DOMPurify script if it's not available
	if ('function' !== typeof window.DOMPurify) {
		CDC.Common.loadScript('https://www.cdc.gov/TemplatePackage/contrib/libs/dompurify/latest/purify.min.js');
	}
})();

// Simple event emitter
class CDCEvents {

	// private array of all event listeners
	_events = {};
	// private array of all queued once event listeners
	_queues = {};
	// private array of listeners that fire on every event
	_all = [];
	// events that only run once, so later hooks trigger on attach
	RUNONCE_EVENTS = ['init', 'ready'];

	// past events
	_pastEvents = [];

	constructor() {}

	/**
	 * Watch for a specific event
	 * @param {string|array} eventName Name of event(s) to watch
	 * @param {function} callback Callback function to execute
	 */
	on(eventName, callback) {
		if ('function' !== typeof callback) {
			return;
		}
		if (Array.isArray(eventName)) {
			eventName = eventName.join(' ');
		}
		let eventNames = CDC.Common.cleanString(eventName).trim().split(/[ ,]+/);
		eventNames.forEach(name => {
			name = CDC.Common.cleanString(name);
			if (!name) {
				return
			}
			if (!this._events[name]) {
				this._events[name] = [];
			}
			// special case: event 'now' runs immediately
			if ('now' === name) {
				return callback();
			}
			this._events[name].push(callback);
			// special case: init or ready event, if already ran - trigger callback
			if (this.RUNONCE_EVENTS.includes(name) && this._pastEvents.includes(name)) {
				return callback();
			}
		});
	}

	/**
	 * Fire a callback on the next fire of an event
	 * @param {string|array} eventName Name of event(s) to watch
	 * @param {function} callback Callback function to execute
	 */
	once(eventName, callback) {
		if (Array.isArray(eventName)) {
			eventName = eventName.join(' ');
		}
		let eventNames = CDC.Common.cleanString(eventName).trim().split(/[ ,]+/);
		eventNames.forEach(name => {
			name = CDC.Common.cleanString(name);
			if (!name) {
				return
			}
			if (!this._queues[name]) {
				this._queues[name] = [];
			}
			this._queues[name].push(callback);
		});
	}

	/**
	 * A call back to run on all events
	 * @param {function} callback Callback function to execute
	 *   Format of callback has 2 arguments
	 *    - {string} eventName Name of event called
	 *    - {mixed} data Any data sent from emitter
	 */
	onAll(callback) {
		this._all.push(callback);
	}

	/**
	 * Trigger an event
	 * @param {string} eventName Name of event to emit
	 * @param {mixed} data [optional] Additional param to send along
	 */
	emit(eventName, data) {
		eventName = CDC.Common.cleanString(eventName);
		if (!eventName) {
			return eventName;
		}
		if (Array.isArray(this._events[eventName])) {
			this._events[eventName].forEach(method => {
				if ('function' === typeof method) {
					method(data);
				}
			});
		}
		// go through all queued run once events
		if (Array.isArray(this._queues[eventName])) {
			this._queues[eventName].forEach(method => {
				if ('function' === typeof method) {
					method(data);
				}
			});
			this._queues[eventName] = [];
		}
		// call any "always" events with event name
		if (Array.isArray(this._all)) {
			this._all.forEach(method => {
				if ('function' === typeof method) {
					// these get eventName first, then optional param
					method(eventName, data);
				}
			});
		}
		// add to pastEvents
		this._pastEvents.push(eventName)
	}
}

/**
 * General Modal helper class
 */
class CDCModal {

	// dom element for modal
	element;
	// various dom nodes for reference
	nodes = {};

	// bootstrap modal class
	modal;

	// is open
	isOpen = false;

	// individual config
	config = {};

	// default modal configuration all start with
	static defaultConfig = {
		open: true,
		title: 'Notice',
		className: [],
		id: null,
		size: '',
		message: '',
		buttons: [
			{
				text: 'Close',
				className: 'btn-secondary',
			}
		]
	}

	// default button configuration
	static buttonConfig = {
		text: '',
		className: '',
		closeOnClick: true,
		onClick: null,
	};

	constructor(config) {
		config = Object.assign({}, CDCModal.defaultConfig, config);
		this.config = config;
		if (!config.id) {
			config.id = `modal-${CDC.Common.getHash()}`;
		}
		let classNames = ['modal fade'];
		if (config.className) {
			if (Array.isArray(config.className)) {
				classNames = classNames.concat(config.className);
			} else {
				classNames.push(config.className);
			}
		}
		this.element = CDC.Common.make('div', 'modal fade', {id: config.id, 'aria-labelledby': `${config.id}-title`, 'aria-hidden': true, tabindex:-1},
		`
			<div class="modal-dialog ${config.size}">
				<div class="modal-content">
					<div class="modal-header">
						<h5 class="modal-title" id="${config.id}-title"></h5>
						<button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"><span class="cdc-icon-close"></span></button>
					</div>
					<div class="modal-body">
					</div>
					<div class="modal-footer">
					</div>
				</div>
			</div>
		`);
		document.body.append(this.element);
		this.nodes = {
			header: this.element.querySelector('.modal-header'),
			title: this.element.querySelector('.modal-title'),
			body: this.element.querySelector('.modal-body'),
			footer: this.element.querySelector('.modal-footer'),
		};
		this.nodes.title.innerHTML = CDC.Common.cleanHTML((config.title || '').trim());
		this.nodes.body.innerHTML = CDC.Common.cleanHTML(String(config.message || '').trim());

		// build buttons
		if (Array.isArray(this.config.buttons)) {
			this.config.buttons.forEach(buttonConfig => {
				buttonConfig = Object.assign({}, CDCModal.buttonConfig, buttonConfig);
				let buttonClassNames = ['btn'];
				if (Array.isArray(buttonConfig.className)) {
					buttonClassNames = buttonClassNames.concat(buttonConfig.className);
				}
				if ('string' === typeof buttonConfig.className) {
					buttonClassNames.push(buttonConfig.className);
				}
				const buttonElement = CDC.Common.make('button', buttonClassNames, {}, buttonConfig.text);
				if ('function' === typeof buttonConfig.onClick) {
					buttonElement.addEventListener('click', () => buttonConfig.onClick());
				}
				if (buttonConfig.closeOnClick) {
					buttonElement.addEventListener('click', () => this.close());
				}
				this.nodes.footer.append(buttonElement);
			})
		}

		this.modal = new bootstrap.Modal(this.element);

		this.element.addEventListener('shown.bs.modal', () => {
			this.isOpen = true;
			// @TODO: optionally add onShow method and config
		});
		this.element.addEventListener('hidden.bs.modal', () => {
			this.isOpen = false;
			// @TODO: optionally add onHide method and config
		});

		if (config.open) {
			this.modal.show();
		}
	}

	show() {
		this.modal.show();
	}
	open() {
		this.modal.show();
	}
	hide() {
		this.modal.hide();
	}
	close() {
		this.modal.hide();
	}
}

/**
 * Logic for common page features like accordions, popovers, etc.
 */
class CDCFeatures {

	accordions = [];
	popovers = [];

	constructor() {
		this.init();
	}

	init() {
		this.loadAccordions();
		this.loadPopovers();
		this.handleReferences();
		this.handleClipboardBtns();
		this.audioLengthUpdate();
		this.handleSocialSharing();
		this.handleOTPPosition();
		// site alert for prototype
		this.loadBannerAlert();
		this.fixSSIerrors();
		this.loadQRCode();
		this.handleExternalLinksModal();
		this.toggleContentFinder();
		this.toggleTextDescriptionFinder();
	}

	// logic for accordions
	loadAccordions() {
		$('main .accordions ').each(function() {
			let accordionTitle = $(this).parent().find('h2').first();

			if(accordionTitle.hasClass('accordion-header')){
				return
			}
			accordionTitle.wrapInner('<span></span>')
			accordionTitle.append('<a href="#" class="accordion__toggle-all expand-all">Expand All</a>');
			accordionTitle.addClass('accordion-title');
		});

		$('main .accordion-title a.accordion__toggle-all ').each(function( i ) {
			const $toggle = $( this );
			$toggle.addClass( `panel-${i}`).on( 'click', function() {

				if ( 'Expand All' === $toggle.text() ) {
					$($toggle.parent().next().parent().find('.accordion-header button')).each( function() {
						let btn = $( this );
						btn.removeClass( 'collapsed' );
						btn.attr( 'aria-expanded', true );
						btn.parent().next( '.accordion-collapse' ).removeClass( 'collapse' );
					} );
					$toggle.text( 'Collapse All' );
					$toggle.removeClass( 'expand-all' )
					$toggle.addClass( 'collapse-all' )
				} else {
					$( 'button[aria-expanded="true"]' ).each( function() {
						let btn = $( this );
						btn.addClass( 'collapsed' );
						btn.attr( 'aria-expanded', false );
						btn.parent().next( '.accordion-collapse' ).addClass( 'collapse' ).removeClass( 'show' );
					} );
					$toggle.text( 'Expand All' );
					$toggle.removeClass( 'collapse-all' )
					$toggle.addClass( 'expand-all' )
				}
				return false;
			});
		})
	}

	// logic for initializing popovers
	loadPopovers() {
		const popovers = document.querySelectorAll('[data-bs-toggle="popover"]');
		if (popovers?.length) {
			this.popovers = popovers.map(popoverTriggerEl => new bootstrap.Popover(popoverTriggerEl));
		}
	}

	audioLengthUpdate() {
		const audioTags = document.getElementsByTagName('audio');
		// you don't look like an HTMLCollection, let's get out of here
		if (!HTMLCollection.prototype.isPrototypeOf(audioTags)) { return; }

		for (let i = 0; i < audioTags.length; i++) {
		  const audio = new Audio();
		  audio.preload = "metadata";
		  audio.src = audioTags[i].getElementsByTagName('source')[0].getAttribute('src');
		  audio.addEventListener('loadedmetadata', function() {
			const seconds = audio.duration;
			const h = Math.floor(seconds / 3600);
			const m = Math.floor((seconds % 3600) / 60);
			const s = Math.floor(seconds % 60);
			const formattedTime = [h > 0 ? h + " hours" : 0, m + " minutes ", s + " seconds"].filter(a => a).join(' ');
			document.getElementById(audioTags[i].id + '__length').innerText = formattedTime;
			if (s + m + h > 0) {
				const x = document.getElementById(audioTags[i].id + "_length_container");
				x.style.display = "inline";
			}
		  });
		}
	}

	handleReferences() {
		$('main .cdc-references-cite a, main .cdc-footnotes-cite a').on('click',(e) => {
			const id = e.target?.getAttribute('href')
			if (id) {
				e.preventDefault();
				if ($('#content-sources').hasClass('show')) {
					document.querySelector(id)?.scrollIntoView();
				} else {
					$('#content-sources').collapse('show');
					setTimeout(() => {
						document.querySelector(id)?.scrollIntoView();
					}, 400)
				}
			}
		})
	}

	handleClipboardBtns() {
		$('[data-clipboard-btn]').each((i,button) => {
			button.addEventListener('click', (e) => {
				e.preventDefault();
				const selector = button.getAttribute('data-clipboard-btn');
				const textChange = button.getAttribute('data-textChange');
				if (!selector) {
					return;
				}
				if ( !textChange ) {
					textChange = 'Copied';
				}
				const $target = $(selector);
				if (!$target.length || !$target.val()) {
					return;
				}
				const $temp = $('<input>');
				$('body:first').append($temp);
				$temp.val($target.val()).select();
				try {
					document.execCommand("copy");
					button.innerText = textChange;
				} catch (error) {
					console.error('Failed to copy to clipboard:', error);
				}
				$temp.remove();

			})
		});

	}

	handleSocialSharing() {
		var isProd = !window.location.hostname.match(/local|vvv|dev|test|stage|prototype/);
		var title = [$('main h1:first').text(), String(document.title).replace(/\s\|.*/, '')].shift();
		var url = [$('head link[rel="canonical"]').attr('href'), document.location.href].shift();

		// don't share non-prod urls, unless debugging
		url = isProd || CDC.Common.getParamSwitch('cdcdebug') ? url : 'https://www.cdc.gov';
		var props = {
			title: encodeURIComponent(title),
			url: encodeURIComponent(url),
		};
		var socialUrl = '';

		// Facebook
		socialUrl = 'https://www.facebook.com/sharer/sharer.php?u=' + props.url;
		$('.page-share-facebook').attr('href', socialUrl);

		// Twitter
		socialUrl = 'http://twitter.com/share?url=' + props.url + '&text=' + props.title;
		$('.page-share-twitter').attr('href', socialUrl);

		// LinkedIn
		socialUrl = 'https://www.linkedin.com/shareArticle?url=' + props.url + '&title=' + props.title;
		$('.page-share-linkedin').attr('href', socialUrl);
	}

	handleOTPPosition() {
		// TODO: Delete eventually, but saving for reference sakes for now
		// const h2 = $( '#content h2' ).first(),
		// 	otp = $( '.right-rail__static .on-this-page' ).first();
		// 	otp.css( 'margin-top', h2.height() + 36 );		// 36 is the bonus 2rem top

		function initOTPPosition() {
			// Should only work on desktop/lg screen sizes
			if (window.innerWidth < 992) return;

			// `querySelector()` method grabs the first matched element (even when more than one exists)
			const h2 = document.querySelector('#content h2');

			// truthy check... DO NOTHING if there are no h2's
			if (!h2 || h2.length === 0) return;

			// Get the h2's height
			const height = h2.offsetHeight;
			// Get the h2's marginTop value, returns 0 if marginTop is not set
			const computedMarginTop = parseInt(window.getComputedStyle(h2).marginTop);
			const otp = document.querySelector('.page-right-rail__static .on-this-page');

			// truthy check... DO NOTHING if there is no otp
			if (!otp || otp.length === 0) return;

			// Sets the margin-top based on h2's height+marginTop/Bottom computed values
			// 18px is the equivalent of 1rem (18px)
			otp.style.marginTop = `${height + computedMarginTop - 18}px`;
		}

		initOTPPosition(); // init on load
		window.onresize = initOTPPosition; // init on resize
	}

	// @TODO: address another way
	loadBannerAlert() {
		const siteAlert = document.querySelector('[data-cdc-site-alert]');
		const betaNoticeFlag = CDC.Page?.config?.beta_notice;
		if (siteAlert) {
			if (window.location.hostname.includes('prototype.cdc')) {
				siteAlert.innerHTML = `
					<div class="cdc-site-alert">
						<div class="alert alert-error alert-icon" role="alert">
							<p><b>DISCLAIMER:</b><br/> This page is not for official use and does not represent cleared content. This page is published temporarily and is for user testing purposes only.</p>
						</div>
					</div>
				`
			} else if (betaNoticeFlag) {
				siteAlert.innerHTML = `
					<div class="alert alert-warning p-2 text-center my-2 cdc-beta-notice" role="alert" style="background:#ffecb3">
						This is a <b>beta preview</b> of a small <b>part</b> of CDC's upcoming redesigned website. <a href="https://eex-survey.fr011.ttecfed.com/se/5FB5E59F3B4ED556" target="_blank" rel="noopener">Please let us know what you think!</a> <span class="cdc-link-external"></span>
					</div>
				`;
			// snapshot banner
			} else if ('snapshot2024.cdc.gov' === window.location.hostname) {
				siteAlert.innerHTML = `
					<div class="alert alert-danger my-2 p-2 text-center" style="border:0;color:#000;">
						<div style="max-width:800px; margin: auto">
							This is a complete historical copy of <a href="https://www.cdc.gov">www.cdc.gov</a> as it appeared on May 15 before relaunch. This site will be available through November 2024.
							For the new CDC.gov, visit <b><a href="https://www.cdc.gov">www.cdc.gov</a></b>.
						</div>
					</div>
				`;
			}
		}
	}

	fixSSIerrors() {
		try {
			// in debug mode, disable
			document.querySelectorAll('B').forEach((element) => {
				if ('Error processing SSI file' === element.innerHTML) {
					if ('BR' === element.nextSibling?.nodeName) {
						element.nextSibling.remove();
					}
					element.remove();
				}
			});
		} catch (e) {
			console.debug('ssi fix stop:', e);
		}
	}

	/**
	 * Generate QR Code on page for print
	 */
	loadQRCode() {
		try {
			CDC.Common.loadJS( CDC.tpPath + '/TemplatePackage/contrib/libs/qrcodejs/latest/qrcode.min.js', function () {
				var pageUrl = CDC.cleanUrl(location.href).replace(/[\?#].*$/, '');
				var qrCodeDiv = $('#cdc-print-qrcode:first');
				if (!qrCodeDiv.length) {
					qrCodeDiv = $('<div id="cdc-print-qrcode" class="d-none d-print-block ms-auto" />').hide();
					$('header.cdc-header').append(qrCodeDiv);
				}

				if (!window.QRCode) {
					console.log('returned');
					return;
				}
				// latest version
				window.QRCode.toDataURL(
					pageUrl + '?s_cid=qr2022',
					{
						errorCorrectionLevel: 'H',
						type: 'image/jpeg',
						quality: 0.3,
						margin: 0,
						scale: 2,
						color: {
							dark: '#000000',
							light: '#ffffff',
						},
					},
					function (err, url) {
						if (!err && url) {
							qrCodeDiv.safeappend($('<img />').attr('src', url)).show();
						}
					}
				);
			});
		} catch (e) {
			console.log('QR Code not loaded', e);
		}
	}

	/**
	 * Show a modal if users click on any external link
	 */
	handleExternalLinksModal() {
		// For now all external links have a similar class
		const links = document.querySelectorAll('.tp-link-policy');

		// Do nothing if no external links then do nothing
		if (!links.length) return;

		links.forEach((link) => {
			link.addEventListener('click', (event) => {
				// Do nothing if users have already seen modal
				if (sessionStorage.getItem('externalLinkModalShown') === 'true') return;

				// Hijack default behavior
				event.preventDefault();

				// Build a new Modal from existing Class
				// CDCModal class located at `src/5.0/js/_page/cdc-features.js`
				const modal = new CDCModal({
					id: 'modal-external',
					size: 'modal-lg',
					title:
						CDC.Page.isEnglish ? 'Exit Notification / Disclaimer Policy' : 'Política de notificación de salida / descargo de responsabilidad',
					message:
						CDC.Page.isEnglish ?
							`
								<strong>Links with this icon <span class="cdc-icon-external" aria-hidden="true" alt="external icon"></span> indicate that you are leaving the CDC website.</strong>
								<ul class="pt-2">
									<li>The Centers for Disease Control and Prevention (CDC) cannot attest to the accuracy of a non-federal website.</li>
									<li>Linking to a non-federal website does not constitute an endorsement by CDC or any of its employees of the sponsors or the information and products presented on the website.</li>
									<li>You will be subject to the destination website's privacy policy when you follow the link.</li>
									<li>CDC is not responsible for Section 508 compliance (accessibility) on other federal or private website.</li>
								</ul>
								<p>For more information on CDC's web notification policies, see <a href="https://www.cdc.gov/Other/disclaimer.html">Website Disclaimers</a></p>
							`
							:
							`
								<strong>Los enlaces con este icono <span class="cdc-icon-external" aria-hidden="true" alt="external icon"></span> indican que está abandonando el sitio web de los CDC.</strong>
								<ul class="pt-2">
									<li>Los Centros para el Control y la Prevención de Enfermedades (CDC) no pueden dar fe de la precisión de un sitio web no federal.</li>
									<li>Los vinculos a un sitio web no federal no constituye un respaldo de los CDC o cualquiera de sus empleados a los patrocinadores o la información y los productos presentados en el sitio web.</li>
									<li>Usted estará sujeto a la política de privacidad del sitio web de destino cuando visite el enlace externo.</li>
									<li>Los CDC no se hacen responsables del cumplimiento de la Sección 508 (accesibilidad) en otros sitios web no federales o privados.</li>
								</ul>
								<p>Para obtener más información sobre las políticas de notificación web de los CDC, visite <a href="https://www.cdc.gov/Other/disclaimer.html">Descargos de responsabilidad del sitio web</a>.</p>
							`
					,
					buttons: [
						{
							text: CDC.Page.isEnglish ? 'Cancel' : 'Cancelar',
							className: 'btn-gray'
						},
						{
							text: CDC.Page.isEnglish ? 'Continue' : 'Continuar',
							className: 'btn-blue',
							onClick: () => {
								// Set the session storage boolean
								sessionStorage.setItem('externalLinkModalShown', true);
								window.location.href = event.target.href;
							}
						}
					]
				});

				// Show the modal
				modal.show();
			});
		});
	}

	toggleContent( contentId, link ) {
		let content = document.getElementById(contentId);
		let seeMoreText = link.innerText;
		if ( "Show More" === seeMoreText ) {
			content.style.whiteSpace = "normal";
			content.innerHTML = content.dataset.originalContent;
			link.innerHTML = "Show Less"
		} else {
			content.innerHTML = content.dataset.truncatedContent;
			link.innerHTML = "Show More";
		}
	}

	toggleContentFinder() {
		let ellipsisContents = document.querySelectorAll('[data-toggle-content]');
		ellipsisContents.forEach( item => {
			// Get Data Value, use it to find ID of content to truncate
			let dataValue = item.getAttribute('data-toggle-content');
			let content = document.getElementById(dataValue);

			// Store Original Content
			content.dataset.originalContent = content?.innerHTML;

			// Truncate Content
			content.dataset.truncatedContent = content?.innerHTML.substring(0,140).split( /\s(?=\w)/ ).join( ' ' ).replace( /<[^>]+$/, '' ).trim() + '...';

			content.innerHTML = content.dataset.truncatedContent;
			item.style.display = "block";
			item.addEventListener('click', () => this.toggleContent(dataValue, item) );
		});
	}

	toggleTextDescription( link, id ) {
		let item = document.getElementById(id);
		item.classList.toggle('hide');
		if ( item.classList.contains('hide') ) {
			link.innerHTML = 'Show Text Description';
		} else {
			link.innerHTML = 'Hide Text Description';
		}
	}

	toggleTextDescriptionFinder() {
		let textContents = document.querySelectorAll('[data-toggle-text]');
		textContents.forEach( item => {
			// Get Data Value, use it to find ID of content to truncate
			let dataValue = item.getAttribute('data-toggle-text');
			item.addEventListener('click', () => this.toggleTextDescription( item, dataValue ) );
		});
	}


}


/**
 * Encapsulates logic for mobile navigation features
 * Mobile menu dropdown
 * Mobile page jumplinks
 *
 * window.CDC.MobileMenu
 */
class CDCMobileMenu {

	// moved below to quiet eslint
	// static SELECTOR = '.cdc-header__logo-menu-search__mobile .dropdown-toggle';
	elements = {
		mobileMenu: null,
		mobileMenus: [],
		backdrop: null,
	};
	eventsAttached = false;

	isOpen = false;

	// bs5 dropdown object
	mobileMenu = null;
	mobileCurrentAccordion = null;

	constructor() {
		this.elements = {
			mobileMenu: document.querySelector('.cdc-mobile-menu'),
			mobileButtons: document.querySelector('.cdc-header-mobile__buttons'),
			mobileMenuToggles: document.querySelectorAll('.cdc-header-mobile__buttons a'),
			mobileMenus: document.querySelectorAll( CDCMobileMenu.SELECTOR ),
			navbar: document.querySelector( '.cdc-mobile-navbar__links' ),
			pagingButton: document.querySelector( '.cdc-mobile-navbar__paging' ),
			mobileAccordion: document.querySelectorAll( '.cdc-mobile-audience .accordion-button'),
		}

		if (!this.elements.mobileMenu) {
			return;
		}

		// search input
		this.elements.mobileMenu.search = this.elements.mobileMenu.querySelector('[data-search-input]');

		// checking if pagingButton is being pressed/touched
		// check if width of mobile navbar needs pagingButton
		this.hidePagingButton();

		if (this.elements.mobileMenu) {
			this.mobileMenu = new bootstrap.Dropdown(this.elements.mobileMenu, {
				display: 'static',
				autoClose: true,
			});

			this.elements.mobileMenu.addEventListener('shown.bs.dropdown', () => {
				this.isOpen = true
			});
			this.elements.mobileMenu.addEventListener('hidden.bs.dropdown', () => {
				this.isOpen = false
			});

			this.elements.mobileMenuToggles.forEach(button => {
				button.addEventListener('click', (e) => {
					this.mobileMenu.toggle();
					if (this.isOpen) {
						if ('search' === e.currentTarget.dataset.mobileToggle && this.elements.mobileMenu.search) {
							this.elements.mobileMenu.search.focus();
						} else {
							this.elements.mobileMenu.querySelector('button[aria-expanded="true"]')?.focus();
						}
					}
				})
			})
			// expand current audience in mobile menu
			if (CDC.Page.audience) {
				let activeAccordion = document.getElementById(`mobilemenu-${CDC.Page.audience}`);
				if (activeAccordion) {
					this.mobileCurrentAccordion = new bootstrap.Collapse(activeAccordion);
					this.mobileCurrentAccordion.show();
				}
			}

			// expand related and more from cdc audience in mobile menu
			let relatedAccordion = document.getElementById(`mobilemenu-related`);
			let cdcMoreAccordion = document.getElementById(`mobilemenu-cdcmore`);

			if (cdcMoreAccordion){
				//remove more from cdc header
				cdcMoreAccordion.querySelector('.cdc-megamenu__heading').remove()
				//extract child nodes
				let ul = cdcMoreAccordion.querySelector('.cdc-megamenu__links').childNodes[1]

				//clean up attritudes
				ul.removeAttribute('class')
				ul.removeAttribute('role')

				cdcMoreAccordion.querySelector('.accordion-body').prepend(ul)
				//remove cdc-megamenu__links
				cdcMoreAccordion.querySelector('.cdc-megamenu__links').remove()
			}
			//expand both links by default
			if ( relatedAccordion && cdcMoreAccordion ) {
				this.mobileCurrentAccordion = new bootstrap.Collapse(relatedAccordion);
				this.mobileCurrentAccordion.show();

				this.mobileCurrentAccordion = new bootstrap.Collapse(cdcMoreAccordion);
				this.mobileCurrentAccordion.show();

			} else if ( cdcMoreAccordion) {
				this.mobileCurrentAccordion = new bootstrap.Collapse(cdcMoreAccordion);
				this.mobileCurrentAccordion.show();
			}

			// focus out closes menu
			document.addEventListener('focusin', (e) => {
				if (this.isOpen && !this.elements.mobileMenu.contains(e.target) && !this.elements.mobileButtons?.contains(e.target)) {
					this.mobileMenu.hide();
				}
			})

		}

		// mobile paging button
		if (this.elements.pagingButton) {
			this.elements.pagingButton.onclick = () => {
				// NOTE: nicer animation than above, but doesn't reliably scroll 300...
				this.elements.navbar.scrollBy({
					left: 100,
					behavior: 'smooth'
				});
			};
		}

		// Prevent Dropdown from being closed when clicking in accordion
		if (this.elements.mobileAccordion?.length) {
			this.elements.mobileAccordion.forEach( function(header){
				header.addEventListener( 'click', function(e){
					e.preventDefault();
					e.stopPropagation();
				});
				header.hasEventListener = true;
			});
		}
		window.addEventListener( 'resize', () => {
			this.hidePagingButton();
		});
	}

	hidePagingButton() {
		let linkwidths = 0;
		const links = document.querySelectorAll( '.cdc-mobile-navbar-links a' );
		if (links?.length) {
			links.forEach( ( item ) => {
				linkwidths += item.offsetWidth + 18; // adding up links and gap widths
			} );
			if ( linkwidths <= this.elements.navbar.offsetWidth ) {
				this.elements.pagingButton.style.display = 'none';
			} else {
				this.elements.pagingButton.style.display = 'block';
			}
		}
	}
}

CDCMobileMenu.SELECTOR = '.cdc-header__logo-menu-search__mobile .dropdown-toggle';
class USWDSBanner {
	constructor() {
		this.banner = document.querySelector('.cdc-site-gov-notice');
		this.bannerBtn = document.querySelector('a[data-bs-toggle="collapse"');
		this.bannerBody = document.querySelector('#gov-notice');

		CDC.Page.on('init', () => this.init());
	}

	init() {
		// addinga fail-safe, if no uswds banner then do nothing
		// homepages don't have mega menus
		if (!this.banner) return;

		this.bannerBtn.addEventListener('click', (event) => {
			if (event.target.classList.contains('collapsed')) {
				this.bannerBody.setAttribute('aria-hidden', true);
			} else {
				this.bannerBody.setAttribute('aria-hidden', false);
			}
		});
	}
}

class CDCTopMenu {
	constructor() {
		CDC.Page.on('init', () => this.init());
	}

	init() {
		// NOTE TO FUTURE JS DEV
		// below needs to be added to above - thanks!

		const headerBody = document.querySelector('.cdc-header__body');

		if ( null === headerBody ) {
			return;
		}

		const headerMenu = headerBody.querySelector('.cdc-header__menu');
		const headerLinks = headerBody.querySelector('.cdc-header__links');

		if (!headerMenu) {
			// check if we have headerLinks
			if (!headerLinks) headerBody.classList.add('align-to-bottom');
		}

		// the cdc-megamenu container
		const megaMenu = document.querySelector('.cdc-megamenu');

		// homepages don't have mega menus
		if (!megaMenu) {
			return;
		}

		// observes whenever the 'cdc-megamenu-open' class is added/removed from the body tag
		let prevClassState = document.body.classList.contains('cdc-megamenu-open');
		const classObserver = new MutationObserver((mutations) => {
			mutations.forEach((mutation) => {
				if ('class' === mutation.attributeName){
					var currentClassState = mutation.target.classList.contains('cdc-megamenu-open');
					if (prevClassState !== currentClassState)    {
						prevClassState = currentClassState;
						if (currentClassState) {
							handleMegaMenuNavFocus(true);
						} else {
							handleMegaMenuNavFocus(false);
						}
					}
				}
			});
		});
		classObserver.observe(document.body, { attributes: true });

		const megaButton = headerBody.querySelector('#megaButton');

		// clicking on the button should open the menu. It should also not propagate up because it'll trigger window.onclick
		// opening or closing the menu is done by toggling the cdc-megamenu-open class on the body
		megaButton?.addEventListener( 'click', function( e ) {
			$(e.target).trigger( 'dfe_custom_interaction' );
			e.stopImmediatePropagation();
			document.body.classList.toggle( 'cdc-megamenu-open' );
		} );

		// when clicking anywhere in the window, if the menu is open and they've clicked outside of the menu toggle it closed
		window.addEventListener('click', function( e ) {
			const menuIsOpen = document.body.classList.contains( 'cdc-megamenu-open' );

			// if(document.querySelector('.cdc-megamenu').contains(e.target)) {
			// 	document.body.classList.toggle( 'cdc-megamenu-open' );
			// }
			if ( menuIsOpen && null === e.target.closest( '.cdc-megamenu' ) ) {
				document.body.classList.toggle( 'cdc-megamenu-open' );
			}
		});

		// grab all the focusable items in the megaMenu
		const focusableItems = megaMenu.querySelectorAll('a, button');

		// fn to help set tabindex for all focusableItems in megaMenu
		const handleMegaMenuNavFocus = (activate) => {
			for (let i = 0; i < focusableItems.length; i++) {
				focusableItems[i].setAttribute('tabindex', !activate ? '-1' : '0');
			}
		};
		// Run it!
		handleMegaMenuNavFocus();

		// helps trap focus in the megamenu nav since it is treated as a modal
		// detect when focusing out...
		document.addEventListener('focusout', (event) => {
			// if our megamenu is active/open
			if (document.body.classList.contains( 'cdc-megamenu-open' )) {
				// if the last focused item is the last focusable item in megaMenu
				if (event.target === focusableItems[focusableItems.length - 1]) {
					// focus on the megaButton
					megaButton.focus();
				}
			}
		});
	}
}

class CDCBottomMenu {
	constructor() {
		this.footer = document.querySelector('.cdc-footer');
		if (!this.footer) {
			return;
		}
		this.innerFooter = this.footer.querySelector('.cdc-footer__inner');
		this.links = this.innerFooter.querySelectorAll('[data-bs-toggle="collapse"');
		this.subnavs = this.innerFooter.querySelectorAll('.cdc-footer__subnav');

		CDC.Page.on('init', () => this.init());
	}

	init() {
		this.links.forEach((element) => {
			const subnav = document.querySelector(`${element.getAttribute('href')}`);

			// Subnavs are hidden visually through CSS
			// But they are still available DOM-wise because we want to grab the computed div height
			// Though we are hidden visually, the below will stop screen readers from access the subnav
			// As well as user's being able to tab into it
			subnav.setAttribute('aria-hidden', true);
			subnav.setAttribute('data-height', subnav.clientHeight);

			// When users click on a footer link
			element.addEventListener('click', (event) => {
				// Because we don't control the adding/removing of the 'show' class...
				// We create a mutationObserver to check when the subnav gets the 'show' class
				let prevClassState = subnav.classList.contains('show');
				const classObserver = new MutationObserver((mutations) => {
					mutations.forEach((mutation) => {
						if ('class' === mutation.attributeName){
							const currentClassState = mutation.target.classList.contains('show');
							if (prevClassState !== currentClassState)    {
								prevClassState = currentClassState;
								if (currentClassState) {
									// Give the innerFooter padding so our abolustely positioned subnav can show naturally...
									this.innerFooter.style.paddingBottom = `${subnav.getAttribute('data-height')}px`;
									subnav.style.visibility = 'visible';
								} else {
									this.innerFooter.style.paddingBottom = `${0}px`;
									subnav.style.visibility = 'hidden';
								}
							}
						}
					});
				});
				classObserver.observe(subnav, { attributes: true });
			});
		});
	}
}

/**
 * Handles loading necessary CSS / JS assets for individual page modules
 */
class CDCModules {

	static loaded = {};

	// in prod we use minified files
	static minSuffix = CDC.Common.isProd ? '.min' : '';

	/**
	 * This is the full list of modules supported
	 *
	 *   selector:  {string}       is the DOM selector to test presence of modules on the page
	 *   js:        {string|array} relative path(s) to any JS files to load, in order
	 *   css:       {string|array} relative path(s) to any CSS files to load, in order
	 *
	 */
	static MODULES = {
		datatable: {
			selector: 'main .cdc-datatable-module',
			js: `/TemplatePackage/5.0/js/modules/datatable${CDCModules.minSuffix}.js`,
		},
		contentcollection: {
			selector: 'content-collection',
			js: '/TemplatePackage/contrib/apps/contentcollection/widget.js'
		},
		orgChartAccordion: {
			selector: '[data-app="orgChart"][data-type="accordion"]',
			js: '/TemplatePackage/contrib/apps/orgchart/react-accordions.js',
		},
		orgChartInteractive: {
			selector: '[data-app="orgChart"][data-type="interactive"]',
			js: '/TemplatePackage/contrib/apps/orgchart/react-orgcharts.js',
		},
	};

	static load() {
		Object.entries(CDCModules.MODULES).forEach(([module, config]) => {
			if (!CDCModules.loaded[module] && $(config.selector).length) {

				// load module assets
				if (config.js) {
					const jsFiles = CDC.Common.toArray(config.js)
						.filter((file) => !!String(file||'').trim())
						.map(file => CDC.tpPath + file);

					CDC.Common.loadJS(jsFiles, () => CDCModules.ready(module, config));
				}
				if (config.css) {
					const cssFiles = CDC.Common.toArray(config.css)
						.filter((file) => !!String(file||'').trim())
						.map(file => CDC.tpPath + file);

					CDC.Common.loadJS(cssFiles, () => CDCModules.ready(module, config));
				}
			}
		});
	}

	static ready(module, config) {
		console.info(`Module ${module} ready`);
		CDCModules.loaded[module] = true;
	}

}

/**
 * Handles loading necessary CSS / JS assets for individual page modules
 */
class CDCNavigation {
	nav = {};
	flatNav = [];
	site = {};
	nodes = {};
	homepage = {};

	// current url, "normalized" for comparison
	currentNormalizedUrl = CDC.Common.normalizeUrl(location.href);

	navCurrent = null;
	navCurrentIndex = 0;
	navNext = null;

	constructor() {
		this.init();
	}

	init() {
		this.nodes = {
			related: document.querySelector('[data-related-nav]'),
			related_mobile: document.querySelector('[data-related-nav-mobile]'),
			journey: document.querySelector('[data-journey-next]'),
		};
		this.load()
			.then(() => this.render())
			.catch((e) => console.error('Failed loading nav:', e));

		window.addEventListener(
			'resize',
			CDC.Common.debounce(() => {
				this.renderTOC();
			}, 250)
		);
	}

	load() {
		return new Promise((resolve, reject) => {
			// when previewing nav is available locally
			if ('object' === typeof window.CDC_SITE_NAV) {
				this.processNav(Object.assign({}, window.CDC_SITE_NAV));
				return resolve();
			}

			if (!CDC.Page.config.nav || !CDC.Page.context) {
				return resolve();
			}

			// test
			let navUrl = CDC.Page.config.nav + (CDC.Page.isSpanish ? '/es' : '') + `/nav.${CDC.Page.context}.json`;
			$.ajax({
				url: navUrl,
				method: 'get',
				contentType: 'json',
			})
				.then((nav) => {
					this.processNav(Object.assign({}, nav));
					return resolve();
				})
				.catch((e) => {
					console.error('Failed to load nav:', e);
					return reject(e);
				});
		});
	}

	// looks through nav for some details relative to current page
	processNav(nav) {
		this.nav = nav;
		this.site = Object.assign(this.site, nav.site);
		if (this.site.homepage) {
			this.homepage = this.site.homepage;
		}

		// build flat nav for sequential crawling
		// eslint-disable-next-line no-undef
		CDCPage.AUDIENCES.forEach((audience) => {
			if (!this.nav[audience]?.length) {
				return;
			}
			this.flatNav = this.flatNav.concat(this.getFlatNavs(this.nav[audience], audience));
			this.nav[audience] = nav[audience];
		});

		// if we don't have a next nav item, it's the first nav item
		if (!this.navNext && this.flatNav.length && this.isCurrentNav(this.flatNav[0])) {
			this.navNext = this.flatNav[0];
		}
	}

	/**
	 * Flattens the nav to 1 list
	 * @param {array} navs array of nav items
	 * @param {string} audience Audience of nav
	 * @param {int} level Level of nav items, default 1
	 * @returns {array}
	 */
	getFlatNavs(navs, audience, parent, level) {
		level = level || 1;
		let flatNavs = [];
		if (!Array.isArray(navs)) {
			return flatNavs;
		}
		navs.forEach((nav) => {
			nav.audience = audience;
			nav.level = level;
			if (parent) {
				nav.parent = parent;
			}

			// catch the current nav item and next item
			if (!this.navCurrent && nav?.url && this.isCurrentNav(nav)) {
				this.navCurrent = nav;
				nav.active = true;
			}
			if (this.navCurrent && !this.navNext) {
				// If A Child, Next Logical Link is a Sibling
				if (this.navCurrent.parent) {
					let siblings = this.navCurrent.parent.children;
					let parentIndex = this.nav[audience].findIndex(
						(sibling) => sibling.post_id === this.navCurrent.parent.post_id
					);
					let currentIndex = siblings.findIndex((child) => child.post_id === this.navCurrent.post_id);

					// If We Have No Siblings to Point To
					if (parentIndex !== this.nav[audience].length - 1) {
						// Point to Next Parent if No More Siblings
						if (currentIndex === siblings.length - 1) {
							this.navNext = this.nav[audience][parentIndex + 1];
							// Point to Next Sibling if not Last Child
						} else if (currentIndex !== siblings.length - 1) {
							this.navNext = siblings[currentIndex + 1];
						}
						// If Our Parent is Last Parent, Start at Beginning of our Audience
					} else if (parentIndex === this.nav[audience].length - 1) {
						// Point to First Parent if No More Siblings
						if (currentIndex === siblings.length - 1) {
							// HomePage can't be the Next Item, so get 2nd
							if (this.nav[audience][0].homepage) {
								this.navNext = this.nav[audience][1];
							} else {
								this.navNext = this.nav[audience][0];
							}
							// Point to Sibling if not Last Child
						} else if (currentIndex !== siblings.length - 1) {
							this.navNext = siblings[currentIndex + 1];
						}
					}
				} else {
					let parentIndex = this.nav[audience].findIndex(
						(sibling) => sibling.post_id === this.navCurrent.post_id
					);
					// If We Are a Parent, Point to First Child
					if (this.navCurrent.children && 0 < this.navCurrent.children.length) {
						this.navNext = this.navCurrent.children[0];
						// If No Children, Point to Next Parent
					} else if (!this.navCurrent.children || 0 === this.navCurrent.children.length) {
						if (parentIndex !== this.nav[audience].length - 1) {
							this.navNext = this.nav[audience][parentIndex + 1];
							// If Last Parent, Point to Beginning of Audience.
						} else {
							if (this.nav[audience][0].homepage) {
								this.navNext = this.nav[audience][1];
							} else {
								this.navNext = this.nav[audience][0];
							}
						}
					}
				}
			}

			flatNavs.push(nav);
			if (nav.children?.length) {
				flatNavs = flatNavs.concat(this.getFlatNavs(nav.children, audience, nav, level + 1));
			}
		});
		return flatNavs;
	}

	isCurrentNav(nav) {
		if (this.testPostId) {
			return this.testPostId === nav.post_id;
		} else {
			return CDC.Common.normalizeUrl(nav?.url) === this.currentNormalizedUrl;
		}
	}

	/**
	 * Test nav elements with a given postId
	 * @param {int} postId
	 */
	testNav(postId) {
		this.navCurrent = null;
		this.navNext = null;
		this.testPostId = parseInt(postId);
		this.load()
			.then(() => {
				// when testing, page assumes audience of current nav
				CDC.Page.audience = this.navCurrent?.audience;
				this.render();
			})
			.catch((e) => console.error('Failed loading nav:', e));
	}

	render() {
		if (!this.nav) {
			return;
		}
		if (this.nodes.related) {
			this.renderRelated();
			// console.log(document.querySelector('.related-pages__footer'))
		}
		if (this.nodes.journey) {
			this.renderJourney();
		}
		// possibly render table of contents
		this.renderTOC();
	}

	fillL1sAbove(originalArray, startingIndex, resultArray, count, currentIndex, remainingSpots) {
		let spotsLeft = 0;
		let itemsAbove = Math.min(count, startingIndex);
		for (let i = 1; i <= itemsAbove && 0 < remainingSpots; i++) {
			const currentIndexAbove = (startingIndex - i + originalArray.length) % originalArray.length;
			if (currentIndexAbove !== currentIndex) {
				if (currentIndexAbove >= 0) {
					resultArray.unshift(originalArray[currentIndexAbove]);
					remainingSpots--;
				}
			}
		}
		spotsLeft = remainingSpots;
		return spotsLeft;
	}

	fillItemsBelow(originalArray, startingIndex, resultArray, count, currentIndex, remainingSpots) {
		let spotsLeft = 0;
		let currentIndexBelow = (startingIndex + 1) % originalArray.length;
		const itemsBelow = Math.min(count, originalArray.length - startingIndex - 1);
		for (let i = 0; i < itemsBelow && 0 < remainingSpots; i++) {
			if (currentIndexBelow !== currentIndex && currentIndexBelow < originalArray.length) {
				resultArray.push(originalArray[currentIndexBelow]);
				remainingSpots--;
			}
			currentIndexBelow = (currentIndexBelow + 1) % originalArray.length;
		}
		spotsLeft = remainingSpots;
		return spotsLeft;
	}

	renderRelated() {
		if (!this.nodes.related || !this.navCurrent) {
			return;
		}

		let nextNavs = [];
		let linksToShow = 5;
		let currentAudience = CDC.Page.audience;
		if (!Array.isArray(this.nav[currentAudience])) {
			return;
		}

		let audienceArray = this.nav[currentAudience].filter((nav, index) => !nav.homepage);
		let audienceHome = this.nav[currentAudience].filter((nav) => nav.homepage);
		audienceHome = audienceHome.length ? audienceHome[0] : {};
		let totalLinks = audienceArray.length;

		if (!this.nodes.related || !this.navCurrent) {
			return;
		}
		this.nodes.related.innerHTML = '';
		this.navCurrentIndex = audienceArray.findIndex((item) => item?.post_id === this.navCurrent?.post_id);

		function flattenChildren(link) {
			let flattened = [];
			if (link?.children) {
				for (const child of link.children) {
					flattened.push(child);
					const flattenedChild = flattenChildren(child);
					flattened = flattened.concat(flattenedChild);
				}
			}
			return flattened;
		}

		// find next pages for related nav items
		// Make sure they are related
		// L1 Logic With/Without Children
		if (1 === this.navCurrent?.level) {
			let results = flattenChildren(audienceArray[this.navCurrentIndex]);
			// If We have Exactly 5 OR 6 Children.
			if (6 === results.length || linksToShow === results.length) {
				nextNavs.push(...results);
				// More than 5 Children of L1 Logic
			} else if (results.length > linksToShow) {
				for (let i = 0; i < linksToShow; i++) {
					nextNavs.push(results[i]);
				}
				// Less than 5 Children of L1 Logic
			} else if (results.length < linksToShow) {
				let remainingSlots = linksToShow - results.length;
				// First L1 Logic
				if (0 === this.navCurrentIndex) {
					for (let nav of audienceArray) {
						if (results.length < linksToShow) {
							if (
								nav?.url &&
								nav?.title &&
								!this.isCurrentNav(nav) &&
								!nextNavs.find((item) => item?.post_id === nav?.post_id)
							) {
								results.push(nav);
							}
						} else {
							break;
						}
					}
					nextNavs = [...results];
					// If Somewhere In Between
				} else if (
					0 !== this.navCurrentIndex &&
					this.navCurrentIndex !== totalLinks - 1 &&
					this.navCurrentIndex !== Math.floor(totalLinks / 2)
				) {
					let lastIndex = audienceArray.length - 1;
					let remainder;
					// We Only Want to Follow Position Logic if We Have no children
					if (results.length === 0) {
						// Logic to Check if Item is Among the last 5 Items
						if (this.navCurrentIndex > Math.floor(totalLinks / 2)) {
							if (this.navCurrentIndex === lastIndex - 1) {
								// If it's the 2nd to last item, grab the last item and fill with up to 4 L1s above
								// If our 2nd to last item has any children, we need to be sure we arent adding items ABOVE them
								let tempArray = [];
								tempArray.push(audienceArray[lastIndex]);
								this.fillL1sAbove(
									audienceArray,
									lastIndex - 1,
									tempArray,
									4,
									this.navCurrentIndex,
									remainingSlots - 1
								);
								results = results.concat(tempArray);
								results.splice(linksToShow);
							} else if (this.navCurrentIndex === lastIndex - 2) {
								// If it's the 3rd to last item, grab the two last items and fill with up to 3 L1s above
								let tempArray = [];
								remainder = this.fillItemsBelow(
									audienceArray,
									lastIndex - 2,
									tempArray,
									2,
									this.navCurrentIndex,
									remainingSlots
								);
								if (0 < remainder) {
									this.fillL1sAbove(
										audienceArray,
										lastIndex - 2,
										tempArray,
										3,
										this.navCurrentIndex,
										remainder
									);
								}
								results = results.concat(tempArray);
								results.splice(linksToShow);
							} else if (this.navCurrentIndex === lastIndex - 3) {
								// If it's the 4th to last item, grab the three last items and fill with up to 2 L1s above
								let tempArray = [];
								remainder = this.fillItemsBelow(
									audienceArray,
									lastIndex - 3,
									tempArray,
									3,
									this.navCurrentIndex,
									remainingSlots
								);
								if (0 < remainder) {
									this.fillL1sAbove(
										audienceArray,
										lastIndex - 3,
										tempArray,
										2,
										this.navCurrentIndex,
										remainder
									);
								}
								results = results.concat(tempArray);
								results.splice(linksToShow);
							} else if (this.navCurrentIndex === lastIndex - 4) {
								// If it's the 5th to last item
								// If there are at least 2 above, grab the 2 above and the 3 below
								let tempArray = [];
								if (audienceArray.length >= 2) {
									remainder = this.fillL1sAbove(
										audienceArray,
										this.navCurrentIndex,
										tempArray,
										2,
										this.navCurrentIndex,
										remainingSlots
									);
									if (0 < remainder) {
										this.fillItemsBelow(
											audienceArray,
											this.navCurrentIndex,
											tempArray,
											3,
											this.navCurrentIndex,
											remainder
										);
									}
								} else {
									remainder = this.fillL1sAbove(
										audienceArray,
										this.navCurrentIndex,
										tempArray,
										1,
										this.navCurrentIndex,
										remainingSlots
									);
									if (0 < remainder) {
										this.fillItemsBelow(
											audienceArray,
											this.navCurrentIndex,
											tempArray,
											4,
											this.navCurrentIndex,
											remainder
										);
									}
								}
								results = results.concat(tempArray);
								results.splice(linksToShow);
							} else {
								let startingIndex = this.navCurrentIndex;
								let itemsBefore = 2;
								let itemsAfter = 3;
								// Calculate the actual range based on the available items
								let startIndexBefore = Math.max(0, startingIndex - itemsBefore);
								let endIndexBefore = startingIndex - 1;
								let startIndexAfter = startingIndex + 1;
								let endIndexAfter = startingIndex + itemsAfter;

								// Grab items from the non-empty array based on the calculated ranges
								let itemsToAdd = audienceArray
									.slice(startIndexBefore, endIndexBefore + 1)
									.concat(audienceArray.slice(startIndexAfter, endIndexAfter + 1));

								results = results.concat(itemsToAdd.slice(0, remainingSlots));
							}
						} else if (this.navCurrentIndex < Math.floor(totalLinks / 2)) {
							if (this.navCurrentIndex === 1) {
								let tempArray = [];
								remainder = this.fillL1sAbove(
									audienceArray,
									this.navCurrentIndex,
									tempArray,
									1,
									this.navCurrentIndex,
									remainingSlots
								);
								if (0 < remainder) {
									this.fillItemsBelow(
										audienceArray,
										this.navCurrentIndex,
										tempArray,
										4,
										this.navCurrentIndex,
										remainder
									);
								}
								// Trim to 5
								results = results.concat(tempArray);
								results.splice(linksToShow);
							} else if (this.navCurrentIndex === 2) {
								// If it's the 3rd item, grab the 2 previous L1 and the 3 After
								// If We Have Children, They Need to be Top
								let tempArray = [];
								remainder = this.fillL1sAbove(
									audienceArray,
									this.navCurrentIndex,
									tempArray,
									2,
									this.navCurrentIndex,
									remainingSlots
								);
								if (0 < remainder) {
									this.fillItemsBelow(
										audienceArray,
										this.navCurrentIndex,
										tempArray,
										3,
										this.navCurrentIndex,
										remainder
									);
								}
								// Trim to 5
								results = results.concat(tempArray);
								results.splice(linksToShow);
							} else if (this.navCurrentIndex === 3) {
								// If its 4th In the List
								let tempArray = [];
								if (audienceArray.length >= this.navCurrentIndex + 3) {
									// If there are at least 3 L1s below, grab the 2 above and 3 below
									remainder = this.fillL1sAbove(
										audienceArray,
										this.navCurrentIndex,
										tempArray,
										2,
										this.navCurrentIndex,
										remainingSlots
									);
									if (0 < remainder) {
										this.fillItemsBelow(
											audienceArray,
											this.navCurrentIndex,
											tempArray,
											3,
											this.navCurrentIndex,
											remainder
										);
									}
									// Else grab the 3 above and 2 below
								} else {
									remainder = this.fillL1sAbove(
										audienceArray,
										this.navCurrentIndex,
										tempArray,
										3,
										this.navCurrentIndex,
										remainingSlots
									);
									if (0 < remainder) {
										this.fillItemsBelow(
											audienceArray,
											this.navCurrentIndex,
											tempArray,
											2,
											this.navCurrentIndex,
											remainder
										);
									}
								}
								// Trim to 5
								results = results.concat(tempArray);
								results.splice(linksToShow);
							} else {
								let startingIndex = this.navCurrentIndex;
								let itemsBefore = 2;
								let itemsAfter = 3;
								// Calculate the actual range based on the available items
								let startIndexBefore = Math.max(0, startingIndex - itemsBefore);
								let endIndexBefore = startingIndex - 1;
								let startIndexAfter = startingIndex + 1;
								let endIndexAfter = startingIndex + itemsAfter;

								// Grab items from the non-empty array based on the calculated ranges
								let itemsToAdd = audienceArray
									.slice(startIndexBefore, endIndexBefore + 1)
									.concat(audienceArray.slice(startIndexAfter, endIndexAfter + 1));

								results = results.concat(itemsToAdd.slice(0, remainingSlots));
							}
						}
						// Put them All Together
						nextNavs = [...results];
					} else {
						let itemsBeforeIndex = (this.navCurrentIndex - 1 + audienceArray.length) % audienceArray.length;
						// let itemsAfter = remainingSlots - itemsBefore;
						let nav = audienceArray[itemsBeforeIndex];
						if (0 === results.length) {
							results.unshift(nav);
						} else {
							results.push(nav);
						}
						remainingSlots--;
						for (let i = 1; i <= remainingSlots; i++) {
							let currentIndex = (this.navCurrentIndex + i) % audienceArray.length;
							nav = audienceArray[currentIndex];
							if (
								nav?.url &&
								nav?.title &&
								!this.isCurrentNav(nav) &&
								!results.find((item) => item?.post_id === nav?.post_id)
							) {
								results.push(nav);
							}
						}
						// Put them All Together
						nextNavs = [...results];
					}
					// Last L1 Logic
				} else if (this.navCurrentIndex === totalLinks - 1) {
					let tempArray = [];
					for (
						let i = this.navCurrentIndex - 1;
						i >= Math.max(this.navCurrentIndex - remainingSlots, 0);
						i--
					) {
						let nav = audienceArray[i];
						// Temp Array to get the Subsequent L1s in the Right Order.
						if (
							nav?.url &&
							nav?.title &&
							!this.isCurrentNav(nav) &&
							!results.find((item) => item?.post_id === nav?.post_id)
						) {
							tempArray.unshift(nav);
						}
					}
					results = results.concat(tempArray);
					nextNavs = [...results];
					// Middle without Children Logic
				} else if (this.navCurrentIndex === Math.floor(totalLinks / 2) && 0 === results.length) {
					for (let i = this.navCurrentIndex - 2; i <= this.navCurrentIndex + 3; i++) {
						let currentIndex = (i + totalLinks) % totalLinks;
						let nav = audienceArray[currentIndex];
						if (
							nav?.url &&
							nav?.title &&
							!this.isCurrentNav(nav) &&
							!results.find((item) => item?.post_id === nav?.post_id)
						) {
							results.push(nav);
						}
					}
					nextNavs = [...results];
					// Middle with Children Logic
					// Always Grab the L1 Before and the Remaining Slots go to Subsequent L1s
				} else if (this.navCurrentIndex === Math.floor(totalLinks / 2) && 0 !== results.length) {
					for (let i = this.navCurrentIndex - 1; i <= this.navCurrentIndex + (remainingSlots - 1); i++) {
						let currentIndex = (i + totalLinks) % totalLinks;
						let nav = audienceArray[currentIndex];
						if (
							nav?.url &&
							nav?.title &&
							!this.isCurrentNav(nav) &&
							!results.find((item) => item?.post_id === nav?.post_id)
						) {
							results.push(nav);
						}
					}
					nextNavs = [...results];
				}
			}
		} else if (2 === this.navCurrent?.level) {
			// #L2 Logic
			// If We're Starting on L2 Level, Find our Parent L1 and Sibling L2s
			if (this.navCurrent.parent) {
				let siblings = flattenChildren(this.navCurrent.parent);
				let parentIndex = audienceArray.findIndex((item) => item.title === this.navCurrent.parent.title);
				//  #1 5 Sibling Logic
				if (siblings.length - 1 === linksToShow) {
					siblings = siblings.filter((item) => item.title !== this.navCurrent.title);
					nextNavs = [audienceArray[parentIndex], ...siblings];
					// #2  Less than 5 Sibling Logic
				} else if (siblings.length - 1 < linksToShow) {
					for (let i = 0; i <= siblings.length; i++) {
						let nav = siblings[i];
						if (
							nav?.url &&
							nav.title &&
							!this.isCurrentNav(nav) &&
							!nextNavs.find((item) => item?.post_id === nav?.post_id)
						) {
							nextNavs.push(nav);
						}
					}
					// Add Parent to Top:
					nextNavs.unshift(audienceArray[parentIndex]);
					// If We Have Spots Left Over, Grab the L1 Before the Parent too as long as our parent is the 1st parent
					if (nextNavs.length < linksToShow) {
						if (0 !== parentIndex) {
							nextNavs.push(audienceArray[parentIndex - 1]);
						}
					}
					// #3 More than 5 Sibling Logic
				} else if (siblings.length - 1 > linksToShow) {
					let remainingSlots = linksToShow;
					let remainder;
					let lastIndex = siblings.length - 1;
					// If In First Half of Siblings Logic
					let childIndex = siblings.findIndex((child) => child.title === this.navCurrent.title);
					// If First Child
					if (childIndex === 0) {
						for (let child of siblings) {
							if (nextNavs.length < linksToShow) {
								if (
									child?.url &&
									child?.title &&
									!this.isCurrentNav(child) &&
									!nextNavs.find((item) => item?.post_id === child?.post_id)
								) {
									nextNavs.push(child);
								}
							} else {
								break;
							}
						}
						nextNavs = [...nextNavs];
					}
					// If Second Child
					if (childIndex === 1) {
						let tempArray = [];
						remainder = this.fillL1sAbove(siblings, childIndex, tempArray, 1, childIndex, remainingSlots);
						if (0 < remainder) {
							this.fillItemsBelow(siblings, childIndex, tempArray, 4, childIndex, remainder);
						}
						// Trim to 5
						nextNavs = nextNavs.concat(tempArray);
						nextNavs.splice(linksToShow);
					}
					// If Middle Sibling Logic
					if (childIndex === Math.floor(siblings.length / 2)) {
						for (let i = childIndex - 2; i <= childIndex + 2; i++) {
							let currentIndex = (i + siblings.length) % siblings.length;
							let nav = siblings[currentIndex];
							if (
								nav?.url &&
								nav?.title &&
								!this.isCurrentNav(nav) &&
								!nextNavs.find((item) => item?.post_id === nav?.post_id)
							) {
								nextNavs.push(nav);
							}
						}
						nextNavs = [...nextNavs];
					}
					// If 3rd to Last
					if (childIndex === lastIndex - 2) {
						let tempArray = [];
						remainder = this.fillItemsBelow(
							siblings,
							lastIndex - 2,
							tempArray,
							2,
							childIndex,
							remainingSlots
						);
						if (0 < remainder) {
							this.fillL1sAbove(siblings, lastIndex - 2, tempArray, 3, childIndex, remainder);
						}
						nextNavs = nextNavs.concat(tempArray);
						nextNavs.splice(linksToShow);
					}
					// If 2nd to Last
					if (childIndex === lastIndex - 1) {
						let tempArray = [];
						tempArray.push(siblings[lastIndex]);
						this.fillL1sAbove(siblings, lastIndex - 1, tempArray, 4, childIndex, remainingSlots - 1);
						nextNavs = nextNavs.concat(tempArray);
						nextNavs.splice(linksToShow);
					}
					// If Last Child
					if (childIndex === lastIndex) {
						let tempArray = [];
						for (let i = childIndex - 1; i >= Math.max(childIndex - remainingSlots, 0); i--) {
							let nav = siblings[i];
							// Temp Array to get the Subsequent L1s in the Right Order.
							if (
								nav?.url &&
								nav?.title &&
								!this.isCurrentNav(nav) &&
								!nextNavs.find((item) => item?.post_id === nav?.post_id)
							) {
								tempArray.unshift(nav);
							}
						}
						nextNavs = nextNavs.concat(tempArray);
						nextNavs = [...nextNavs];
					}
					// If Somewhere In Between
					if (
						0 !== childIndex &&
						childIndex !== siblings - 1 &&
						childIndex !== Math.floor(siblings.length / 2)
					) {
						let itemsBefore = 2;
						let itemsAfter = 2;
						// Calculate the actual range based on the available items
						let startIndexBefore = Math.max(0, childIndex - itemsBefore);
						let endIndexBefore = childIndex - 1;
						let startIndexAfter = childIndex + 1;
						let endIndexAfter = childIndex + itemsAfter;

						// Grab items from the non-empty array based on the calculated ranges
						let itemsToAdd = siblings
							.slice(startIndexBefore, endIndexBefore + 1)
							.concat(siblings.slice(startIndexAfter, endIndexAfter + 1));

						nextNavs = nextNavs.concat(itemsToAdd.slice(0, remainingSlots));
						// Put them All Together
						nextNavs = [...nextNavs];
					}
					// Add Parent to Top of List
					nextNavs.unshift(audienceArray[parentIndex]);
				}
				// Logic to Fill out Remaining Spots
				let totalResults = nextNavs.length;
				if (nextNavs.length < linksToShow) {
					for (let i = 0; i <= linksToShow - totalResults; i++) {
						const currentIndex = (parentIndex + i) % audienceArray.length;
						let nav = audienceArray[currentIndex];
						if (
							nav?.url &&
							nav?.title &&
							!this.isCurrentNav(nav) &&
							!nextNavs.find((item) => item?.post_id === nav?.post_id)
						) {
							nextNavs.push(nav);
						}
					}
				}
			}
		}
		if (!nextNavs.length) {
			return;
		}
		// remove duplicates
		nextNavs = CDC.Common.unique(nextNavs);

		this.nodes.related.classList.add('related-pages');

		let relatedPagesText = 'RELATED PAGES';
		let topicText = 'Topic';
		if (CDC.Page.isSpanish) {
			relatedPagesText = 'PÁGINAS RELACIONADAS';
			topicText = 'Tema';
		}

		let html = `
			<div class="related-pages__body">
				<h2 class="related-pages__heading">${relatedPagesText}</h2>
				<ul>
					${nextNavs
			.map(
				(nav) =>
					`<li>
									<span class="truncate truncate__60">
										<a href="${CDC.cleanAttr(nav.url)}">${nav.title}</a>
									</span>
								</li>`
			)
			.join('\n')}
				</ul>
			</div>
		`;
		let homepage_path = this.homepage?.url || this.site?.site_index  || this.site?.path;
		if (this.site?.title && homepage_path) {
			html += `
				<div class="related-pages__footer">
					<a href="${CDC.cleanAttr(audienceHome.url ? audienceHome.url : homepage_path)}">
						<span>${topicText}</span>
						<span>${this.site?.short_title ? this.site.short_title : this.site.title}</span>
					</a>
				</div>
			`;
		}
		$(this.nodes.related).safehtml(html);
		$(this.nodes.related_mobile).safehtml(html);

		// Check for relatedPages module
		if (this.nodes.related) {
			const btn = document.createElement('button');
			btn.classList.add('back-to-top');
			btn.innerHTML += `<span class="cdc-fa-angle-up"></span>`;
			btn.innerHTML += `<span class="back-to-top__info">${CDC.Page.isSpanish ? 'Inicio de la página' : 'Back to Top'}</span>`;
			// Add scroll to top click event
			btn.addEventListener('click', () => {
				window.scrollTo({top: 0, behavior: 'smooth'})
			});

			this.nodes.related.appendChild(btn);
		}
	}

	renderJourney() {
		if (!this.nodes.journey) {
			return;
		}
		this.nodes.journey.innerHTML = '';
		if (!this.navNext) {
			return;
		}
		let nav = this.navNext;
		if (nav.audience !== CDC.Page.audience) {
			nav = this.nav[CDC.Page.audience][0];
		}
		if (!nav || nav === this.navCurrent) {
			return;
		}
		$(this.nodes.journey).safehtml(`
            <a href="${CDC.cleanAttr(nav.url)}" class="cdc-journey-nav">
                <span>${nav.title}</span>
            </a>
        `);
	}

	// renders table of content (multipage menu) if set
	renderTOC() {
		// first see if page is part of a TOC
		if (!this.navCurrent) {
			return;
		}

		let tocElement = document.querySelector('.page-toc');
		if (tocElement) {
			tocElement.remove();
		}
		let tocNav = null;
		let tocTop = true;
		let $element = $(`<div id="tocBox" class="page-toc"></div>`);
		let otp = document.querySelector('.on-this-page');
		let relatedPages = document.querySelector('.related-pages');
		const toc = {
			title: 'Table of Contents',
			type: 'numbered',
		};

		if (this.navCurrent.toc_enabled) {
			tocNav = this.navCurrent;
		} else if (this.navCurrent.parent?.toc_enabled) {
			tocNav = this.navCurrent.parent;
		}
		if (tocNav) {
			// TOC goes top for L1, bottom for L2s
			tocTop = 1 === this.navCurrent.level;
			toc.type = tocNav.toc_type || toc.type;
			if (tocTop) {
				otp?.setAttribute('hidden', 'hidden');
				relatedPages?.setAttribute('hidden', 'hidden');
				toc.title = tocNav.toc_title
					? toc.title +
					'<span class="title-pipe"> | </span><span class="title-break"><br></span>' +
					tocNav.toc_title
					: toc.title;
			} else {
				relatedPages?.setAttribute('hidden', 'hidden');
				toc.title = tocNav.toc_title
					? toc.title +
					'<span class="title-pipe"> | </span><span class="title-break"><br></span>' +
					'<a href="' +
					tocNav.url +
					'">' +
					tocNav.toc_title +
					'</a>'
					: toc.title;
			}
		} else {
			// no toc
			return;
		}

		// we have a TOC, now find where to render
		if (tocTop) {
			$element.addClass('toc-l1');
			if ($('.dfe-section--page-summary:first').length) {
				$('.dfe-section--page-summary:first').after($element);
			} else {
				console.error("CDC_Navigation: can't place top TOC");
				return;
			}
		} else {
			$element.addClass('toc-l2');
			if (this.nodes.journey) {
				$(this.nodes.journey).after($element);
			} else {
				console.error("CDC_Navigation: can't place bottom TOC");
				return;
			}
		}
		$element.html(`
            <div class="headline-container"><h2>${toc.title}</h2></div>`);

		// all links in TOC
		let navs = tocNav.children;
		let linksContainer = document.createElement('div');
		let outputContainer = document.createElement('div');
		outputContainer.id = 'contents';
		navs.forEach((nav) => {
			let li = document.createElement('li');
			if (nav.active) {
				li.className = 'active';
			}

			let a = document.createElement('a');
			a.href = CDC.cleanAttr(nav.url);
			a.innerHTML = nav.title;

			li.appendChild(a);
			linksContainer.appendChild(li);
		});

		if (!tocTop) {
			const targetIndex = navs.findIndex((element) => element.hasOwnProperty('active'));
			const itemCount = navs.length;
			let l2H1 = document.querySelector('h1');
			let allPages = document.querySelector('.all-pages');
			//make sure it isnt already (page resizing re-renders)
			if (!allPages) {
				let parentLink = document.createElement('a');
				parentLink.href = CDC.cleanAttr(tocNav.url);
				parentLink.className = 'parent-link';

				parentLink.innerHTML = tocNav.toc_title ? tocNav.toc_title : toc.title;
				let l2AnchorLink = document.createElement('div');
				l2AnchorLink.classList.add('toc-heading');

				// Append parentLink to l2AnchorLink
				l2AnchorLink.appendChild(parentLink);

				let contentHTML = `<span class="title-pipe"> | </span><span class="title-break"><br></span>PAGE ${
					targetIndex + 1
				} of ${itemCount}<span class="pipe-2"> | </span><a class="all-pages" href="#tocBox">ALL PAGES <span class="cdc-fa-arrow-down-long"></span></a>`;
				l2AnchorLink.innerHTML += contentHTML;
				l2H1.insertAdjacentElement('afterend', l2AnchorLink);
			}

			let tocLink = document.querySelector('.toc-heading');
			if (tocLink) {
				tocLink.addEventListener('click', (e) => {
					this.toggleTOC(true, false)();
				});
			}
		}

		let items = Array.from(linksContainer.querySelectorAll('li'));
		let columns = 2;
		//originally rendered single col if items.length <= 3, now if screen <992px
		if (992 > window.innerWidth) {
			outputContainer.className = 'single-column';
			columns = 1;
			if ('numbered' === toc.type) {
				let ol = document.createElement('ol');
				while (linksContainer.firstChild) {
					ol.appendChild(linksContainer.firstChild);
				}
				outputContainer.append(ol);
			} else {
				let ul = document.createElement('ul');
				while (linksContainer.firstChild) {
					ul.appendChild(linksContainer.firstChild);
				}
				outputContainer.append(ul);
			}
		} else {
			let middle = Math.ceil(items.length / 2);
			outputContainer.className = 'flex-container';
			let column1, column2;
			if ('numbered' === toc.type) {
				column1 = document.createElement('ol');
				column2 = document.createElement('ol');
				column2.setAttribute('start', middle + 1);
			} else {
				column1 = document.createElement('ul');
				column2 = document.createElement('ul');
			}
			items.slice(0, middle).forEach((li) => column1.appendChild(li));
			items.slice(middle).forEach((li) => column2.appendChild(li));

			outputContainer.appendChild(column1);
			outputContainer.appendChild(column2);
		}
		$element.append(outputContainer);

		//select minimum # of elements to trigger read more link for each layout
		if ((columns == 1 && items.length < 5) || (columns == 2 && items.length < 10)) {
			$element.css({
				'max-height': 9999,
			});
		} else {
			$element.append('<p class="read-more-fade"><a href="#" class="see-more">See More</a></p>');
			//add listener for read more
			$element.find('.see-more').click(this.toggleTOC());
			if (tocTop) {
				this.toggleTOC(true, false)();
			} else {
				$('.read-more-fade').addClass('opened');
				this.toggleTOC(false, false)();
			}
		}

	}

	/**
	 *
	 * @param open
	 * @returns {function(): boolean}
	 */
	toggleTOC(open = false, animate = true) {
		return function () {
			let $el,
				$readMore,
				$headlineHeight,
				$paddingHeight,
				$contentsHeight,
				$readMoreHeight,
				$toc,
				totalHeight,
				closedHeight,
				closedOffset,
				openOffset;
			$el = $('.page-toc').find('.see-more');
			$readMore = $el.parent();
			$toc = $readMore.parent();
			$paddingHeight = parseInt($toc.css('padding-bottom'));
			$headlineHeight = $('.headline-container').outerHeight();
			$contentsHeight = $('#contents').outerHeight();
			$readMoreHeight = $readMore.outerHeight();
			closedOffset = 52;
			closedHeight = $paddingHeight + $headlineHeight + $readMoreHeight + closedOffset;
			$toc.css('max-height', closedHeight);
			if (!$readMore.hasClass('opened') || open === true) {
				totalHeight = 0;
				openOffset = -35;
				totalHeight += $paddingHeight;
				totalHeight += $headlineHeight;
				totalHeight += $contentsHeight;
				totalHeight += $readMoreHeight;
				totalHeight += openOffset;
				//open the box
				if (animate) {
					$readMore.animate({
						paddingTop: '25px',
						paddingBottom: '56px',
					});
					$toc.css({
						height: closedHeight,
						'max-height': 9999,
					}).animate({
						height: totalHeight,
					});
				} else {
					$toc.css({
						height: totalHeight,
						'max-height': 9999,
					});
					$readMore.css({
						paddingTop: '25px',
						paddingBottom: '56px',
					});
				}
				$el.text('See Less');

				$readMore.addClass('opened');
			} else {
				//close the box
				if (animate) {
					$readMore.css({
						paddingTop: '55px',
						paddingBottom: '26px'
					});
					$toc.animate(
						{
							height: closedHeight,
						},
						function () {
							$toc.css('max-height', closedHeight);
						}
					);
				} else {
					$toc.css({
						height: closedHeight,
						'max-height': closedHeight,
					});
					$readMore.css('padding', '55px 0 26px 20px');
				}
				$el.text('See More');
				$readMore.removeClass('opened');
			}

			return false;
		};
	}
}

/**
 * Handles calculating scroll position and progress in 1 spot
 * @TODO: Method to add other listeners to throttled scroll progress
 * @TODO: General methods/events to trigger at certain scroll %age/direction
 *
 * window.CDC.ScrollProgress
 */
class CDCScrollProgress {

	elements = {};

	touchStartY = 0;
	touchEndY = 0;

	scrolling = false;
	lastScrollPosition = 0;

	constructor() {
		this.elements = {
			userJourneyMobile: document.querySelector( '.user-journey__mobile' ),
			userJourneyWrapper: document.querySelector( '.user-journey__wrapper' ),
			progressContainer: document.querySelector( '.cdc-page-progress-bar' ),
			progressScrubber: document.querySelector( '.cdc-page-progress-bar__scrubber' ),
			toTopButton: CDC.Page?.getElement('toTopButton'),
		}

		// page without progress or toTop is an outlier, stop here
		if (!this.elements.progressContainer){
			return;
		}
		// pages less than 1500 scrollHeight, also an outlier
		else if (document.body.scrollHeight < 1500) {
			return;
		}

		//resize likely changes scroll %age
		window.addEventListener( 'resize', (event) => this.resize(event) );

		// determine the scroll or swipe direction in order to display things in mobile
		document.addEventListener( 'wheel', (event) => this.getScrollDirection(event) );
		document.addEventListener( 'touchstart', e => {
			this.touchstartY = e.changedTouches[ 0 ].screenY;
		} );
		document.addEventListener( 'touchend', e => {
			this.touchendY = e.changedTouches[ 0 ].screenY;
			if(this.touchendY < this.touchstartY){
				this.logDirection('down','swipe');
			}else if(this.touchendY > this.touchstartY){
				this.logDirection('up','swipe');
			}
		} );

		// scrolling
		window.addEventListener( 'scroll', () => {
			//throttle scroll functions
			this.lastScrollPosition = window.scrollY;
			if(!this.scrolling){
				window.requestAnimationFrame(() => {
					this.scrollProgress();
					this.scrolling = false;
				})
				this.scrolling = true;
			}
		} );
	}

	get() {
		let winScroll = document.body.scrollTop || document.documentElement.scrollTop,
		height = document.documentElement.scrollHeight - document.documentElement.clientHeight,
		scrolled = ( winScroll / height ) * 100;

		return parseInt(Math.floor(scrolled));
	}

	logDirection(direction,type){
		console.log( direction, type );
	}

	// checking scroll direction
	getScrollDirectionIsUp(evt) {
		if ( evt.wheelDelta ) {
			return 0 < evt.wheelDelta; // > 0;
		}
		return 0 > evt.deltaY;	// < 0;
	}

	getScrollDirection(evt){
		if ( this.getScrollDirectionIsUp( evt ) ) {
			this.logDirection( 'up', 'scroll' );
		} else {
			this.logDirection( 'down', 'scroll' );
		}
	};

	// when scrolling, set the progress bar and top toTopButton radial
	scrollProgress() {
		let scrolled = this.get();

		// progress bar at top
		this.adjustProgressBar(scrolled);

		// --progress-value is a CSS variable set in totop.scss; updating this will update the radial
		document.documentElement.style.setProperty( '--progress-value', scrolled + '%' );
		// this.adjustTopButtonDisplay(scrolled);

		// Show and hide the mobile version of the User Journey
		// WARN: Don't use these values, it is supposed to be based on position within content area
		// Shown at 75% of the content body (not 75% of the full page), slides up.   Disappears (slides down) before user gets to the real “user journey” link within the body of the page.
		// NOTE: I'd rather this was done another way
		if( CDC.Viewport.isMobile() ) {
			if( null !== this.elements.userJourneyMobile ) {
				if ( 76 > scrolled && 45 < scrolled ) {
					this.elements.userJourneyMobile.classList.remove( 'user-journey__mobile-hidden' );
				} else {
					this.elements.userJourneyMobile.classList.add( 'user-journey__mobile-hidden' );
				}

				// ANOTHER NOTE: just hiding the wrapper isn't idea since the element should use its CSS transitions to hide and show (please don't use JS to do that)
				if ( 77 < scrolled ) {
					this.elements.userJourneyWrapper.classList.remove('d-block');
				} else {
					this.elements.userJourneyWrapper.classList.add('d-block');
				}
			}
		}

		// if( CDC.Viewport.isDesktop() ) {
		// 	this.elements.userJourneyWrapper?.classList.remove('d-block');

		// 	// 508 fix: Add some type of indicator once user has scrolled 100%
		// 	if (scrolled == 100) {
		// 		this.elements.toTopButton.classList.add('is-bottom');
		// 	} else {
		// 		this.elements.toTopButton.classList.remove('is-bottom')
		// 	}
		// }
	};

	resize() {
		// this.adjustTopButtonDisplay(this.get());
		this.scrollProgress();
	}

	adjustProgressBar(scrolled) {
		if ( 5 < scrolled ) {
			this.elements.progressContainer?.classList.remove( 'd-none' );
			this.elements.progressScrubber.style.width = scrolled + '%';
		} else {
			this.elements.progressContainer?.classList.add( 'd-none' );
		}
	}

	// adjustTopButtonDisplay(scrolled) {
	// 	if (!CDC.Viewport.isMobile()){
	// 		if ( 60 < scrolled ) {
	// 			this.elements.toTopButton?.classList.add('d-block');
	// 		} else {
	// 			this.elements.toTopButton?.classList.remove('d-block');
	// 		}
	// 	} else {
	// 		// top button radial, should not appear in mobile
	// 		this.elements.toTopButton?.classList.remove('d-block');
	// 	}
	// }
}


/**
 * Encapsulates logic for header search
 */
class CDCSearch {
	constructor() {
		this.currentTerm = '';
		this.currentResults = [];
		this.siteLimit = null;
		this.searchResultsUrl = CDC.Common.cleanString( window.CDC_CONFIG?.search_url || 'https://search.cdc.gov/search/' );
		this.searchTypeaheadSolr = CDC.Common.cleanString( window.CDC_CONFIG?.search_typeahead || 'https://search.cdc.gov/srch/internet_autocomplete/autocomplete' );
		this.typeaheadEnabled = (false !== CDC.Page.config.search_typeahead);

		this.searchCompletes = [];
		this.init();
	}

	init() {
		this.desktop = document.querySelector('header form.cdc-header__search');
		this.mobile = document.querySelector('form#cdc-mobile-search');
		this.mobileSearch = document.querySelector('form#cdc-mobile-search .btn--search');
		this.skipBtn = document.querySelector('#skipmenu a[href="#cdc-search"]');

		// mobile search
		if (this.mobile && this.mobileSearch) {
			this.mobileSearch.addEventListener('click', () => this.mobile.submit());
		}

		// update search results page
		if (this.searchResultsUrl) {
			if ('es' === CDC?.Page?.lang) {
				this.searchResultsUrl += 'spanish/';
			}
		}

		// init search fields
		document.querySelectorAll('form [data-search-input]').forEach(input => {
			this.searchCompletes.push(new CDCSearchField(input, this));
		});

		// 508 fix - Skip to search button
		this.skipBtn?.addEventListener('click', (event) => {
			this.activateSearch();
		});

		// init standard desktop form
		if (this.desktop) {
			this.nodes = {
				searchToggle: this.desktop.querySelector('#cdc-search__toggle'),
				searchInput: this.desktop.querySelector('#cdc-search__input'),
				searchGroup: this.desktop.querySelector('.input-group'),
				searchClear: this.desktop.querySelector('#cdc-search__clear'),
				searchSubmit: this.desktop.querySelector('#cdc-search__submit'),
				searchComplete: this.desktop.querySelector('.cdc-search-complete'),
				searchCompleteResults: [],
				localSearch: document.querySelector('.cdc-header [data-local-search]'),
			};

			this.nodes.searchClear?.addEventListener( 'click', (e) => {
				this.nodes.searchInput.value = '';
				this.desktop.classList.remove('cdc-header__search--active');
			} );

			this.nodes.searchToggle?.addEventListener( 'click', (e) => {
				e.preventDefault();
				this.desktop.classList.add('cdc-header__search--active');
				this.nodes.searchInput.focus();
			} );

			// local site search
			if (this.nodes.localSearch) {
				this.desktop.append(this.nodes.localSearch);
				document.querySelector('#cdc-mobile-search')?.append(this.nodes.localSearch.cloneNode(true));
				if (this.nodes.localSearch.value) {
					this.siteLimit = this.nodes.localSearch.value;
				}
			}
		}
	}

	activateSearch() {
		this.desktop.classList.add('cdc-header__search--active');
		this.nodes.searchInput.focus();
	}
}

// Search field class, handles autocomplete
class CDCSearchField {
	// nodes
	nodes = {
		form: null,
		searchComplete: null,
	};
	// parent CDCSearch instance
	search = null;
	isOpen = false;
	typeaheadEnabled = true;

	constructor(element, searchObj) {
		this.element = element;
		this.search = searchObj;
		if (!this.element) {
			CDC.debug && console.error('CDCSearchComplete: no element found', this.element);
			return;
		}

		// carry over config
		this.searchTypeaheadSolr = this.search.searchTypeaheadSolr;
		this.searchResultsUrl = this.search.searchResultsUrl;
		this.typeaheadEnabled = this.search.typeaheadEnabled;
		if ('off' === this.element.dataset['searchComplete']) {
			this.typeaheadEnabled = false;
		}

		// parent form must be present
		this.nodes.form = this.element.closest('form');
		if (!this.nodes.form) {
			CDC.debug && console.error('CDCSearchComplete: no parent form', this.element);
			return;
		}

		// initialize a typeahead element only once
		if (this.element.dataset.init) {
			return;
		}

		// manually update search form if search results url is different
		if (!this.nodes.form.getAttribute('action')?.includes(this.searchResultsUrl)) {
			this.nodes.form.setAttribute('action', this.searchResultsUrl);
		}

		this.element.autocorrect = 'off';
		this.element.spellcheck = false;

		if (this.typeaheadEnabled) {

			// disable native autocomplete
			this.element.autocomplete = 'off';

			if (!this.nodes.searchComplete) {
				this.nodes.searchComplete = CDC.Common.make('div', 'cdc-search-complete');
				this.element?.after(this.nodes.searchComplete);
			}

			if (this.nodes.searchComplete && this.element && 'en' === CDC.Page?.lang) {
				this.onQueryUpdate = CDC.Common.debounce(() => this.onQuery(), 300);
				this.element.addEventListener('input', () => this.onQueryUpdate());
				this.element.addEventListener('keydown', (e) => this.onCompleteKey(e))
				this.nodes.searchComplete.addEventListener('keydown', (e) => this.onCompleteKey(e))

				this.nodes.form.addEventListener('blur', () => this.toggleComplete(false));
				window.document.addEventListener('focus', (e) => {
					if (this.isOpen && !this.nodes.form.contains(e.target)) {
						this.toggleComplete(false)
					}
				});
				window.document.addEventListener('click', (e) => {
					if (this.isOpen && !this.nodes.form.contains(e.target)) {
						this.toggleComplete(false)
					}
				});
			}
		}
	}

	onQuery() {
		let newTerm = this.cleanTerm(this.element.value).toLowerCase();
		let oldTerm = this.currentTerm;
		this.currentTerm = newTerm;
		if (!newTerm) {
			this.toggleComplete(false);
		}
		if (oldTerm === newTerm) {
			return;
		}
		$.ajax({
			method: 'get',
			url: this.searchTypeaheadSolr,
			data: {
				q: this.currentTerm,
				wt: 'json',
				rows: 5,
				fl: 'autocomplete_search_term',
			},
			dataType: 'json',
		}).then((response) => {
			let results = [].concat(response?.response?.docs).map(result => result.autocomplete_search_term);
			this.onQueryResults(results);
		})
	}

	onCompleteKey(e) {
		switch (e.key) {
			case 'ArrowDown':
				e.preventDefault();
				return this.onCompleteNav(e, 1);
			case 'Tab':
				if (this.isOpen) {
					e.preventDefault();
					return this.onCompleteNav(e, 1);
				}
				break;
			case 'ArrowUp':
				e.preventDefault();
				return this.onCompleteNav(e, -1);
			case 'Escape':
				this.element.focus();
				return this.toggleComplete(false);
		}
	}

	// move up or down suggestions
	onCompleteNav(event, index) {
		if (!this.isOpen) {
			return;
		}
		let cancel = false;
		const el = event.target;
		if (!this.nodes.searchComplete.contains(el)) {
			this.nodes.searchCompleteResults[0]?.focus();
			cancel = true;
		} else {
			let lastResultIndex = this.nodes.searchCompleteResults.length - 1;
			let resultIndex = this.nodes.searchCompleteResults.indexOf(el);
			let newResultIndex = resultIndex + index;
			if (0 > newResultIndex) {
				newResultIndex = lastResultIndex;
			} else if (lastResultIndex < newResultIndex) {
				newResultIndex = 0;
			}
			this.nodes.searchCompleteResults[newResultIndex]?.focus();
			cancel = true;
		}

		if (cancel) {
			event.preventDefault();
		}

	}

	onQueryResults(results) {
		results = Array.isArray(results) ? results.slice(0,5) : [];
		this.currentResults = results;
		this.nodes.searchComplete.innerHTML = '';
		this.nodes.searchCompleteResults = [];
		if (results.length) {
			results.forEach(result => {
				result = this.cleanTerm(result);
				if (!result) {
					return;
				}
				let url = `${this.searchResultsUrl}?query=${result}`;
				if (this.siteLimit) {
					url += `&sitelimit=${this.siteLimit}`;
				}
				const a = CDC.Common.make('a', 'cdc-search-complete__result', {href: url}, result);
				this.nodes.searchComplete.append(a);
				this.nodes.searchCompleteResults.push(a);
				a.addEventListener('click', () => {
					window.location = url;
				})
				a.addEventListener('keyup', (e) => {
					if ('Enter' === e.key) {
						window.location = url;
					}
				})
			})
		}
		this.toggleComplete(results.length);
	}

	toggleComplete(onoff) {
		this.nodes.searchComplete.classList.toggle('show', !!onoff);
		this.isOpen = !!onoff;
	}

	cleanTerm(term){
		return CDC.Common.cleanString(String(term).replace(/["|;&$%#<>()+\?\~\*]/g, ''));
	}

}

/**
 * Viewport object
 * Concerned with determining properties of current viewport
 * NOTE: These values are provided through media queries, don't use JS to calculate
 * @TODO: Set breakpoint at certain times to prevent unneeded selections and reads. At call time, at load, on resize?
 *
 * CDC.Viewport
 */
class CDCViewport{
	constructor(){}

	/**
	 * Gets viewport size and value. ex. "xs,1"
	 * @returns string
	 */
	getBreakpoint() {
		return getComputedStyle( document.querySelector( 'html' ), ':before' ).getPropertyValue( 'content' );
	}

	/**
	 * Get the value of viewport size
	 * @returns int
	 */
	getBreakpointValue() {
		return parseInt( this.getBreakpoint().split( ',' )[ 1 ] );
	}

	/**
	 * True when considered mobile sized viewport
	 * @returns bool
	 */
	isMobile() {
		return ( 2 > parseInt( this.getBreakpointValue() ) );
	}

	/**
	 * True when considered desktop sized viewport - generally !isMobile, but maybe not always
	 * @returns bool
	 */
	isDesktop() {
		return ( 2 < parseInt( this.getBreakpointValue() ) );
	}
}

CDC.Viewport = new CDCViewport();

/**
 * Base utilties and entry point for final output file
 * window.CDC.Page.getElement( 'element_name' )
 * window.CDC.Page.debug(arg1,arg2,arg3,...);
 */
class CDCPage {

	static ENGLISH = 'en';
	static SPANISH = 'es';

	static AUDIENCE_GEN = 'gen';
	static AUDIENCE_HCP = 'hcp';
	static AUDIENCE_PHP = 'php';
	static AUDIENCES = [
		CDCPage.AUDIENCE_GEN,
		CDCPage.AUDIENCE_HCP,
		CDCPage.AUDIENCE_PHP,
	];

	elements = {};
	lang = CDCPage.ENGLISH;
	postId = 0;
	siteId = 0;
	context = '';
	pid = '';
	audience = CDCPage.AUDIENCE_GEN;
	tax = {};
	config = {};

	constructor() {
		// eslint-disable-next-line no-undef
		this.events = new CDCEvents();
		this.on = (eventName, callback) => this.events.on(eventName, callback);
		this.once = (eventName, callback) => this.events.once(eventName, callback);
		this.emit = (eventName, data) => this.events.emit(eventName, data);
		// on window load, page initiates
		window.addEventListener('load', () => {
			this.init();
		});
	}

	/**
	 * Address elements that may be used across modules, so they are found once and can be referenced later
	 * These should be elements on nearly every page
	 */
	init() {
		this.elements = {
			toTopButton: document.querySelector('.cdc-page-to-top'),
			otp: document.querySelector('.on-this-page.show'),
		}

		this.emit('init');

		// gather page properties (language, site ID, post ID...)
		this.loadProperties();

		// load all page features
		try {
			this.loadFeatures();
		} catch (e) {
			console.error('Failed loading features:', e);
		}

		// attach UI event handlers
		this.attachEvents();

		// check for page modules to load
		// eslint-disable-next-line no-undef
		CDCModules.load();

		this.emit('ready');
	}

	// test if page is English
	get isEnglish() {
		return this.lang === CDCPage.ENGLISH;
	}

	// test if page is English
	get isSpanish() {
		return this.lang === CDCPage.SPANISH;
	}

	loadProperties() {
		// get language
		let lang = String( document.querySelector('html')?.getAttribute('lang') || 'en' ).trim().toLocaleLowerCase();
		if (lang) {
			switch (lang) {
				case 'es-us':
				case 'es':
					this.lang = CDCPage.SPANISH;
					break;
				case 'en-us':
				case 'en':
					this.lang = CDCPage.ENGLISH;
					break;
				default:
					this.lang = lang.replace(/^.*\-/, '');
			};
		}

		// pull page CDC_POST page var
		if ('object' === typeof window.CDC_POST) {
			this.pid = String(window.CDC_POST.id || '').trim();
			[this.siteId, this.postId] = this.pid.split(/[\-\_]+/).map(val => parseInt(val));
			this.tax = Object.assign(this.tax, window.CDC_POST.tax);
			this.lang = this.lang || window.CDC_POST.lang;
			this.context = window.CDC_POST.context;
			if (CDCPage.AUDIENCES.includes(window.CDC_POST.audience)) {
				this.audience = window.CDC_POST.audience;
			}
		}

		// pull in site config
		this.config = Object.assign({}, this.config, window.CDC_CONFIG);
	}

	loadFeatures() {

		// uswds gov banner
		try {
			// eslint-disable-next-line no-undef
			this.uswdsBanner = new USWDSBanner();
		} catch (e) {
			console.error(e);
		}

		// header menu
		try {
			// eslint-disable-next-line no-undef
			this.topMenu = new CDCTopMenu();
		} catch (e) {
			console.error(e);
		}

		// header mobile menu
		try {
			// eslint-disable-next-line no-undef
			this.mobileMenu = new CDCMobileMenu();
		} catch (e) {
			console.error(e);
		}

		// header search
		try {
			// eslint-disable-next-line no-undef
			this.search = new CDCSearch();
		} catch (e) {
			console.error(e);
		}

		// footer menu
		try {
			// eslint-disable-next-line no-undef
			this.bottomMenu = new CDCBottomMenu();
		} catch (e) {
			console.error(e);
		}

		// scroll progress
		try {
			// eslint-disable-next-line no-undef
			this.scrollProgress = new CDCScrollProgress();
		} catch (e) {
			console.error(e);
		}

		// navigation
		try {
			// eslint-disable-next-line no-undef
			this.navigation = new CDCNavigation();
		} catch (e) {
			console.error(e);
		}

		// common page components
		try {
			// eslint-disable-next-line no-undef
			this.features = new CDCFeatures();
		} catch (e) {
			console.error(e);
		}
	}

	attachEvents() {
		// load // document.addEventListener('DOMContentLoaded', {});
		// `DOMContentLoaded` event is fired when the main document has been loaded and parsed, but before all of the resources (images, iframes, scripts, etc.) have finished loading. The `load` event is fired when the entire page has finished loading, including all resources.

		// window.addEventListener( 'load', () => {
		// 	this.debug( 'Current VP', window.CDC.Viewport.getBreakpoint() );
		// } );
		this.positionOTP( true );

		// WARN: resize event listener also appears in scroll-progress JS, need to limit these listeners
		window.addEventListener( 'resize', () => {
			this.positionOTP( false );
		} );
	}

	// WARN: don't leave this here.
	// NOTE: this is to align the OTP module with the first paragraph in the content (per UX)
	// SIDE NOTE: this will cause a little jump when the calculation is finished, it might be better to keep the OTP hidden until after it is repositioned, then show it.
	positionOTP ( isFirstLoad ) {
		if (!this.elements.otp) {
			return;
		}
		this.elements.otp.style.marginTop = ( document.querySelector( '#content p' ).offsetTop - document.querySelector( '#content' ).offsetTop ) + 'px';
		if( isFirstLoad ) {
			this.elements.otp.classList.add( 'show' );	// NOTE: this is just an example of how it might be done.
		}
	}

	/**
	 * @param {string} element global element to be retrieved
	 * @returns HTML Element
	 */
	getElement( element ) {
		let { [element]:htmlElement } = this.elements || null;
		return htmlElement;
	}

	/**
	 * General place for debugging logic
	 * @TODO Determine what is appropriate for different environments with instructions for enabling if
	 */
	debug() {
		console.debug( arguments );
	}
}

// there can only be 1
if (!window.CDC || !CDC.Page) {
	CDC.Page = new CDCPage();
}
