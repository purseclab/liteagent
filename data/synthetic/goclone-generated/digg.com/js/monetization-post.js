(function(){if(typeof _bsa!=='undefined'&&_bsa){_bsa.trackConv();var templateNamespaceSidebar=`
<div class="flex flex-col gap-x-8 lg:gap-x-0"><div class="w-full"><a target="_blank" class="block relative" href="##link##" itemprop="url" rel="bookmark nofollow" aria-label="Opens a new window">
<picture><img class="w-full h-40 object-cover rounded" src="##image##" loading="lazy" alt="##headline##">
</picture></a></div><div class="w-full"><header><div itemprop="alternativeHeadline" class="alternativeHeadline alternativeHeadlineAd mr-4 mt-3 block text-xss uppercase text-digg-gray font-bold tracking-widest" data-store="##store##">##kicker##</div><a target="_blank" class="font-bold text-xl leading-tight text-digg-gray-darkest hover:text-digg-blue my-4 mb-0 mt-0 block" href="##link##" itemprop="url" rel="bookmark nofollow" aria-label="Opens a new window">
<h2 itemprop="headline" class="headline">##headline##</h2></a><div class="metadata block mb-1 mt-1">
  <a target="_blank" class="text-xs font-courier whitespace-nowrap bg-digg-gray-lightest text-digg-gray hover:text-digg-blue hover:bg-digg-blue-lighter rounded-full py-0.5 px-2 mr-2 leading-6 tracking-tighter" itemprop="keywords" rel="tag" href="/advertising" alt="Promotion">Promotion</a>
  </div></header><div itemprop="description" class="description text-digg-gray hidden lg:block mt-2"><p>##description##</p>
</div></div></div>
`;window.templateNamespaceSidebar=templateNamespaceSidebar;_bsa.init('custom','CEAIE5QJ','placement:digg',{target:'article.fp-vertical-story[data-id="namespaceSidebarAd"]',template:templateNamespaceSidebar,clear_contents:true,});const sidebarAdZoneOverride=window.namespaceBsaAdZone?window.namespaceBsaAdZone:'CWYDLK3M';_bsa.init('custom',sidebarAdZoneOverride,'placement:digg',{target:'article.fp-vertical-story[data-id="latestSidebarAd"]',template:templateNamespaceSidebar,clear_contents:true,});}})();let adCEAIE53WLoaded=false;window.hideBSAHeaderBanner=()=>{_bsa.close('header-banner');const viewWrapper=document.querySelector('.view-wrapper');if(viewWrapper){viewWrapper.classList.remove('has-header-banner');}
if(!window.isCallerMobile){const flexbarStickyOffsetElements=document.querySelectorAll('.flexbar-sticky-offset');if(flexbarStickyOffsetElements){flexbarStickyOffsetElements.forEach((element)=>{if(element.classList.contains('lg:top-62')){element.classList.add('lg:top-36');element.classList.remove('lg:top-62');}else{element.classList.remove('top-62');element.classList.add('top-36');}});}}}
(function(){let zoneKey='CEAIE53L';if((window.digg.environment==='development'||window.digg.environment==='staging')&&(window.location.pathname!='/')){zoneKey='CVADC53U';}else if(window.location.pathname!='/'){zoneKey='CEAIE53J';}
if(typeof _bsa!=='undefined'&&_bsa){_bsa.init('custom',zoneKey,'placement:digg-homepage',{target:'#header-banner',id:'bsa-standard',template:`
<style>
#bsa-standard {background-color: ##backgroundColor##}
.native-hide {color: ##textColor##;}
.native-hide:hover {color: ##backgroundColor##; background-color: ##textColor##;}
</style>
<div class="bsa-standard">
<a href="##statlink##" class="native-banner" rel="sponsored noopener" target="_blank" title="##company## — ##tagline##">
	<img class="native-img" width="125" src="##logo##" />
	<div class="native-main">
		<div class="native-details" style="
				color: ##textColor##;
				border-left: solid 1px ##textColor##;
			">
			<span class="native-company">Sponsored by ##company##</span>
			<span class="native-desc">##description##</span>
		</div>
		<span class="native-cta" style="
				color: ##ctaTextColor##;
				background-color: ##ctaBackgroundColor##;
			">##callToAction##</span>
	</div>
</a>
<div tabindex="0" class="native-hide" onClick="hideBSAHeaderBanner()">Hide</div>
</div>
`});}})();