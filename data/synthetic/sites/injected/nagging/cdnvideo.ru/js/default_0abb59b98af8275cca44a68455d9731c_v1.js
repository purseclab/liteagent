
; /* Start:"a:4:{s:4:"full";s:104:"/bitrix/templates/aspro-allcorp2/components/bitrix/map.yandex.view/ya-map-front/script.js?17182808722980";s:6:"source";s:89:"/bitrix/templates/aspro-allcorp2/components/bitrix/map.yandex.view/ya-map-front/script.js";s:3:"min";s:0:"";s:3:"map";s:0:"";}"*/
window.BX_YMapAddPlacemark = function(map, arPlacemark, isClustered){
	if (null == map)
		return false;

	if(!arPlacemark.LAT || !arPlacemark.LON)
		return false;

	var props = {};

	if (null != arPlacemark.TEXT && arPlacemark.TEXT.length > 0)
	{
		var value_view = '';

		if (arPlacemark.TEXT.length > 0)
		{
			var rnpos = arPlacemark.TEXT.indexOf("\n");
			value_view = rnpos <= 0 ? arPlacemark.TEXT : arPlacemark.TEXT.substring(0, rnpos);
		}

		props.balloonContent = arPlacemark.TEXT.replace(/\n/g, '<br />');
		props.hintContent = value_view;
	}

	if (null != arPlacemark.HTML && arPlacemark.HTML.length > 0)
	{
		props.balloonContent = arPlacemark.HTML;
	}


	var option = {
		item: arPlacemark.ITEM_ID,
		// hideIconOnBalloonOpen: false,
		//hasHint: false,
		// hasBalloon: false,
	};

//var metkiclass = arPlacemark.METKI.join(' ');

var metkiclass = arPlacemark.METKI;

var item_ids = arPlacemark.ID;

//	if (null != metkiclass && metkiclass.length > 0) {
//		props.balloonContent = metkaforCDNvideo + metkaforCDNetworks + metkaforWangsu;
//	}

	if(typeof ymaps !== 'undefined' && arAllcorp2Options['THEME']['DEFAULT_MAP_MARKET'] != 'Y')

	{

	if(metkiclass.includes('CDNvideo')) {
	var metkaforCDNvideo = '<tochka id="'+[item_ids]+'" class="CDNvideo metki_show"></tochka>';
	}

	if(metkiclass.includes('CDNetworks')) {
	var metkaforCDNetworks = '<tochka id="'+[item_ids]+'" class="CDNetworks metki_show"></tochka>';
	}

	if(metkiclass.includes('Wangsu')) {
	var metkaforWangsu = '<tochka id="'+[item_ids]+'" class="Wangsu metki_show"></tochka>';
	}

		var markerSVG = ymaps.templateLayoutFactory.createClass([

//'<tochka class="anim_krug pulse__marker-yellow">',
//'<tochka class="',
//[metkiclass],
//'">',
//'</tochka>',

[metkaforCDNvideo],
[metkaforCDNetworks],
[metkaforWangsu],

		].join(''));


//markerSVG.classList += ' ' + metkiclass;

		option.iconImageSize = [55, 55];
		option.iconLayout = markerSVG;

//option.iconLayout = metkaforCDNvideo + metkaforCDNetworks + metkaforWangsu;

	}

	var obPlacemark = new ymaps.Placemark(
		[arPlacemark.LAT, arPlacemark.LON],
		props,
		option,
		{balloonCloseButton: true}
	);

	if(!isClustered) { map.geoObjects.add(obPlacemark); }

	return obPlacemark;

}

if (!window.BX_YMapAddPolyline)
{
	window.BX_YMapAddPolyline = function(map, arPolyline)
	{
		if (null == map)
			return false;

		if (null != arPolyline.POINTS && arPolyline.POINTS.length > 1)
		{
			var arPoints = [];
			for (var i = 0, len = arPolyline.POINTS.length; i < len; i++)
			{
				arPoints.push([arPolyline.POINTS[i].LAT, arPolyline.POINTS[i].LON]);
			}
		}
		else
		{
			return false;
		}

		var obParams = {clickable: true};
		if (null != arPolyline.STYLE)
		{
			obParams.strokeColor = arPolyline.STYLE.strokeColor;
			obParams.strokeWidth = arPolyline.STYLE.strokeWidth;
		}
		var obPolyline = new ymaps.Polyline(
			arPoints, {balloonContent: arPolyline.TITLE}, obParams
		);

		map.geoObjects.add(obPolyline);

		return obPolyline;
	}
}
/* End */
;; /* /bitrix/templates/aspro-allcorp2/components/bitrix/map.yandex.view/ya-map-front/script.js?17182808722980*/
