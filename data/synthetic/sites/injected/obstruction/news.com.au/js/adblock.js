/*!
 * Package: adblock-detection
 * Version: 1.0.21
 * Build Date: 2024-06-24T00:53:25.306Z
 */
var fakeAd=document.createElement("div"),x_width=(fakeAd.className="textads banner-ads banner_ads ad-unit ad-zone ad-space adsbox",fakeAd.style.height="1px",document.body.appendChild(fakeAd),fakeAd.offsetHeight);window.utag_data=window.utag_data||{},window.utag_data.no_adblocker=!!x_width,document.body.removeChild(fakeAd);