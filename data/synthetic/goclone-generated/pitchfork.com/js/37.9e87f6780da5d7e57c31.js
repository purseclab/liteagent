(globalThis.webpackChunkverso=globalThis.webpackChunkverso||[]).push([[37],{20798:(e,o,t)=>{const i=t(67294),a=t(45697),r=t(73955),s=t(23279),{useIntl:n}=t(5917),{Slot:l}=t(86972),d=t(97425),m=t(54866),c=t(3258),{FilterableSummaryList:u}=t(54526),h=t(80152),p=t(37732),g=t(44031),C=t(16126),{trackComponent:y}=t(40199),{modifyItemObjectBasedOnContentType:b,childTobeRendered:S}=t(64767),{formatGtmData:f,productImpressionTracking:P}=t(12190),k=({copilotId:e,buttonConfig:o,ctaCardAspectRatio:t,dangerousHed:a,dangerousDek:k,dropShipSellers:w,editor:T,groups:x,hasAffiliateLinkDisabled:v,hasBorder:A,hasBorderBottom:I,hasCarouselSliderPagination:N,hasControls:L,hasImageGrid:$,hasAtRetailerNameLowerCase:E,hasImpressionTracking:B,hasMediumMarginBottom:R,hasNavigationButtonVariation:D,hasPadding:H,hasProductPriceColor:M,hasProductNewPriceColor:O,hasProductWhiteBackground:U,hasGridColumn:F,hasUnderlineHed:V,isProductCardName:G,isProductCardRetailerName:W,shouldCheckProductInView:j,hasMarginTopAuto:z,hasNoBottomPaddingForGridContent:_,hasPLPBrandNameContextTitle:q,hasPLPCardNameDescriptionCore:K,paginationStyle:Z,sectionTitleVariation:J,shouldChipsRedirectOnClick:Q,shouldEnableBundleComponentAnalytics:X,shouldHideDangerousDek:Y,shouldHidePublishDate:ee,shouldPlayInline:oe,shouldRenderCtaCard:te,showOfferUrl:ie,showShopNowButton:ae,summaryItemVariation:re,shouldUseAlternativeTitleStyle:se,shouldUseProductPriceSecondary:ne,shouldNavigateToNewTab:le,shouldEnableSnowplowTracking:de,shouldUseSmallHed:me,stackedRatingsCardRatingMethod:ce,expVariationName:ue,isDropshipProduct:he,trackingNamespace:pe,isDotClickable:ge,layout:Ce,gridConfig:ye,priceFormatting:be,affiliateDisclaimer:Se,isFirstProductListingContainer:fe,isUpcEnabled:Pe,isPlpCurated:ke,isContentCenter:we,hasCustomSlider:Te,hideDesktopPagination:xe,isSeriesNavigation:ve,hideAffiliateDisclaimer:Ae,isPimCollectionContainer:Ie,hideRubricLink:Ne})=>{i.useEffect((()=>{y("VersoFilterableSummaryList")}),[]);const{formatMessage:Le}=n(),$e=Ce||"Carousel",Ee="ContentCarousel"===$e,Be="GridFourColumns"===$e?"PLP":Ce,Re=a?a.replace(/[^a-zA-Z]+/gi,"-").toLowerCase():"",{gridItemColSpan:De}=ye||{};i.useEffect((()=>{Ee&&!B||(window.addEventListener("scroll",s((()=>{P(Be,document.getElementsByClassName("impressionTracking"))}),1e3)),window.addEventListener("load",(()=>P(Be,document.getElementsByClassName("impressionTracking")))))}),[Be,Ee,B]);function He(o){switch($e){case"ContentCarousel":case"GridFourColumns":case"EditorsPicksCarousel":return(o=>o.items.map(((o,t)=>{const a=o.contentType,{isCurrent:r,isTextExternalLink:s}=o,n={...o,layout:Ce,index:t};if(["commerce-product","product"].includes(a))return Pe?i.createElement(p,{...o,isLazy:!0,key:`${o.dangerousHed}-${t}`,dropShipSellers:w,isDropshipProduct:he,showOfferUrl:ie||v,data_item:n,hasImpressionTracking:B,expVariationName:ue,layout:$e}):i.createElement(h,{...o,key:`${o.dangerousHed}-${t}`,hasAtRetailerNameLowerCase:E,hasImageGrid:$,hasProductPriceColor:M,hasProductNewPriceColor:O,shouldUseProductPriceSecondary:ne,hasProductWhiteBackground:U,isLazy:!0,isProductCardName:G,isProductCardRetailerName:W,hasMarginTopAuto:z,hasPLPBrandNameContextTitle:q,hasPLPCardNameDescriptionCore:K,hasUnderlineHed:V,hasCarouselControl:Ee,shouldCheckProductInView:j,layout:$e,copilotID:e,dropShipSellers:w,isDropshipProduct:he,showOfferUrl:ie,hasImpressionTracking:B,data_item:o,onClick:e=>f(window,{...o,expVariationName:ue,index:t,layout:$e},t,Be,e,Re),expVariationName:ue,layoutName:Re,priceFormatting:be,hideDesktopPagination:xe});const l=b(o,a,oe);let d=g[re];const{showAssetOnly:m,showLinkedAsset:c}=l;return d=(({isTextExternalLink:e,showLinkedAsset:o,showAssetOnly:t,content:i})=>e||o&&e?g.SideBySideDenseNoAsset:t||o?C:"externallink"===i&&we?g.TextBelowCenter:g[re])({isTextExternalLink:s,showLinkedAsset:c,showAssetOnly:m,content:a}),i.createElement(d,{gridItemColSpan:l?.showAssetOnly||l?.showLinkedAsset?1:De,shouldHideIcon:!0,shouldHideMetadataSecondary:!0,...l,key:`${o.dangerousHed}-${t}`,hasBorder:A,hasUnderlineHed:V,shouldHideDangerousDek:!s||Y,shouldHidePublishDate:!0,hasHedCorePrimary:!0,shouldPlayInline:oe,hasNoBottomMarginForCneVideo:"cnevideo"===a,hasNoBottomPaddingForCneVideo:"cnevideo"===a,hasNoBottomPaddingForGridContent:_&&"GridFourColumns"===$e,hasMediumMarginBottom:R,buttonSize:"default",showShopNowButton:ae&&"externallink"===a,isPlpCurated:ke,shouldNavigateToNewTab:le,hideDesktopPagination:xe,shouldUseSmallHed:me&&"externallink"===a&&"GridFourColumns"!==$e,layout:$e,index:t,isSeriesNavigation:ve,isCurrent:r,hideRubricLink:Ne,isTextExternalLink:s})})))(o);case"ArticleCarousel":return(e=>{const o=g[re];return e.items.map(((e,t)=>i.createElement(o,{...e,key:`${e.dangerousHed}-${t}`,hasBorder:A,hasUnderlineHed:V,shouldHideDangerousDek:Y,shouldHidePublishDate:ee})))})(o);default:return o.items.map(((e,t)=>i.createElement(d,{...e,key:`${e.hed}-${t}`,ratingMethod:ce,shouldTrackSnowplowEvent:de,totalItems:o?.items?.length,sectionTitle:a})))}}const Me=F&&"GridFourColumns"===$e,[Oe]=i.useState(parseInt(r(),10));return x&&0!==x.length?i.createElement(u,{dangerousHed:a,dangerousDek:k,editor:T,sectionTitleVariation:J,shouldChipsRedirectOnClick:Q,shouldEnableBundleComponentAnalytics:X,shouldEnableSnowplowTracking:de,shouldUseAlternativeTitleStyle:se,hasImpressionTracking:!0,trackingNamespace:pe,isDotClickable:ge,hasCarouselSliderPagination:N,hasCarouselControl:Ee,hasControls:L,hasNavigationButtonVariation:D,hasToggleGridColor:Me,hasPadding:H,layout:$e,pos:Oe,paginationStyle:Z,buttonConfig:o,gridConfig:ye,hasBorderBottom:I,affiliateDisclaimer:Se,isFirstProductListingContainer:fe,isPimCollectionContainer:Ie,hideAffiliateDisclaimer:Ae,isPlpCurated:ke,hasCustomSlider:Te,hideDesktopPagination:xe,isUpcEnabled:Pe,groups:x,isSeriesNavigation:ve},x.map((e=>{const o=He(e);te&&e.url&&o.push(i.createElement(m,{aspectRatio:t,key:`cta-${e.label}`,url:e.url},Le(c.ctaMessage,{groupName:e.label.toLocaleLowerCase()})));const a=S(o);return i.createElement(l,{key:e.label,name:e.label,url:e.url},a)}))):null};k.propTypes={affiliateDisclaimer:a.string,buttonConfig:a.object,copilotId:a.string,ctaCardAspectRatio:a.arrayOf(a.number),dangerousDek:a.string,dangerousHed:a.string,dropShipSellers:a.arrayOf(a.string),editor:a.object,expVariationName:a.string,gridConfig:a.object,groups:a.arrayOf(a.object),hasAffiliateLinkDisabled:a.bool,hasAtRetailerNameLowerCase:a.bool,hasBorder:a.bool,hasBorderBottom:a.bool,hasCarouselSliderPagination:a.bool,hasControls:a.bool,hasCustomSlider:a.bool,hasGridColumn:a.bool,hasImageGrid:a.bool,hasImpressionTracking:a.bool,hasMarginTopAuto:a.bool,hasMediumMarginBottom:a.bool,hasNavigationButtonVariation:a.bool,hasNoBottomPaddingForGridContent:a.bool,hasPadding:a.bool,hasPLPBrandNameContextTitle:a.bool,hasPLPCardNameDescriptionCore:a.bool,hasProductNewPriceColor:a.bool,hasProductPriceColor:a.bool,hasProductWhiteBackground:a.bool,hasToggleGridColor:a.bool,hasUnderlineHed:a.bool,hideAffiliateDisclaimer:a.bool,hideDesktopPagination:a.bool,hideRubricLink:a.bool,isContentCenter:a.bool,isDotClickable:a.bool,isDropshipProduct:a.bool,isFirstProductListingContainer:a.bool,isPimCollectionContainer:a.bool,isPlpCurated:a.bool,isProductCardName:a.bool,isProductCardRetailerName:a.bool,isSeriesNavigation:a.bool,isTextExternalLink:a.bool,isUpcEnabled:a.bool,layout:a.string,paginationStyle:a.string,priceFormatting:a.shape({fractionDigits:a.number,shouldFormatDecimalSeparator:a.bool}),sectionTitleVariation:a.string,shouldCheckProductInView:a.bool,shouldChipsRedirectOnClick:a.bool,shouldEnableBundleComponentAnalytics:a.bool,shouldEnableSnowplowTracking:a.bool,shouldHideDangerousDek:a.bool,shouldHidePublishDate:a.bool,shouldNavigateToNewTab:a.bool,shouldPlayInline:a.bool,shouldRenderCtaCard:a.bool,shouldUseAlternativeTitleStyle:a.bool,shouldUseProductPriceSecondary:a.bool,shouldUseSmallHed:a.bool,showNewProductCardDesign:a.bool,showOfferUrl:a.bool,showShopNowButton:a.bool,stackedRatingsCardRatingMethod:a.string,summaryItemVariation:a.string,trackingNamespace:a.shape({toggle:a.string,card:a.string})},k.displayName="VersoFilterableSummaryList",k.defaultProps={ctaCardAspectRatio:[2,1],dropShipSellers:[],hasAtRetailerNameLowerCase:!1,hasImpressionTracking:!0,hasMarginTopAuto:!1,hideAffiliateDisclaimer:!1,isDotClickable:!1,isDropshipProduct:!1,isProductCardRetailerName:!1,layout:"Carousel",sectionTitleVariation:"TextCenter",shouldChipsRedirectOnClick:!1,shouldEnableBundleComponentAnalytics:!1,shouldPlayInline:!1,shouldRenderCtaCard:!1,shouldUseSmallHed:!1,showNewProductCardDesign:!1,showShopNowButton:!1,summaryItemVariation:"TextBelowLeft"},e.exports=k},50037:(e,o,t)=>{const{asConfiguredComponent:i}=t(36380),a=t(20798);e.exports=i(a,"VersoFilterableSummaryList")},54526:(e,o,t)=>{const{default:i}=t(51117),{BREAKPOINTS:a}=t(85326),{minScreen:r,calculateSpacing:s,minMaxScreen:n,getTypographyStyles:l,getColorStyles:d}=t(79720),{cssVariablesGrid:m,applyGridSpacing:c}=t(62470),{LabelText:u,ListWrapper:h}=t(10719),{CarouselListItem:p}=t(95764),{CarouselWrapper:g,ChipWrapper:C}=t(78153),y=t(33528),b=t(44031),{SummaryItemHedBase:S}=t(27853),f=i(y).withConfig({displayName:"FilterableSummaryList"})`
  margin: 0 auto;
  ${({hasToggleGridColor:e})=>!e&&`max-width:${a.fullBleed};\n  ${m()}`}
  ${({hasPadding:e})=>!e&&c("padding")}
  ${p}:first-child {
    box-sizing: content-box;
    ${({hasPadding:e})=>e?`padding-left:${s(8)};\n      ${n(0,a.md)}\n      {  \n        padding-left:${s(3)};  \n      }`:"padding-left: 0;"}
  }
  ${p}:last-child {
    box-sizing: content-box;
    ${({hasPadding:e})=>e?`padding-right:${s(8)};\n    ${n(0,a.md)}\n     { padding-right:${s(3)}; \n    }`:null}
  }
  ${r(a.xxl)} {
    ${C},
    ${g} {
      ${({hasToggleGridColor:e})=>!e&&"margin-left: revert;\n      margin-right: revert;"}
      ${u} ,
      ${h} {
        padding-right: revert;
        padding-left: revert;
      }
      ${p}:first-child {
        ${({hasPadding:e})=>!e&&"padding-left: revert;"}
      }
      ${p}:last-child {
        ${({hasPadding:e})=>!e&&"padding-right: revert;"}
      }
    }
  }
`,P=i(b).withConfig({displayName:"SummaryItemExpernalLinkWrapper"})`
  ${S} {
    ${({theme:e})=>`${l(e,"typography.definitions.discovery.hed-core-secondary")};\n      ${d(e,"color","colors.discovery.body.white.heading")}`}
  }
`;e.exports={FilterableSummaryList:f,SummaryItemExpernalLinkWrapper:P}},26760:(e,o,t)=>{const i=t(67294),a=t(45697),{CTACardBody:r,CTACardContent:s,CTACardFooter:n,CTACardIcon:l,CTACardText:d,CTACardWrapper:m}=t(91894),c=({aspectRatio:e,children:o,url:t})=>i.createElement(m,{aspectRatio:e},i.createElement(s,null,i.createElement(r,null,i.createElement(d,{href:t},o)),i.createElement(n,null,i.createElement("a",{href:t},i.createElement(l,null)))));c.propTypes={aspectRatio:a.arrayOf(a.number),children:a.node.isRequired,url:a.string.isRequired},c.defaultProps={aspectRatio:[1,1]},e.exports=c},54866:(e,o,t)=>{e.exports=t(26760)},91894:(e,o,t)=>{const{default:i}=t(51117),{BREAKPOINTS:a}=t(85326),{calculateSpacing:r,getColorToken:s,getDecoration:n,minScreen:l}=t(79720),{BaseLink:d}=t(74327),m=t(32574),c=i.div.withConfig({displayName:"CTACardWrapper"})`
  position: relative;
  border-radius: ${({theme:e})=>n(e,"cardRadiusSm")};
  background-color: ${s("colors.discovery.body.brand.background")};
  padding-top: ${({aspectRatio:e})=>e[1]/e[0]*100}%;

  ${l(a.md)} {
    border-radius: ${({theme:e})=>n(e,"cardRadiusMd")};
  }

  ${l(a.lg)} {
    border-radius: ${({theme:e})=>n(e,"cardRadiusLg")};
  }
`,u=i.div.withConfig({displayName:"CTACardContent"})`
  display: flex;
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  flex-direction: column;
  padding: 0 ${r(3)} ${r(2)}
    ${r(3)};

  ${l(a.lg)} {
    padding: 0 ${r(5)} ${r(5)}
      ${r(5)};
  }
`,h=i.div.withConfig({displayName:"CTACardBody"})`
  display: flex;
  flex: 1 0 auto;
  align-items: center;
`,p=i.div.withConfig({displayName:"CTACardFooter"})`
  height: ${r(6)};
`,g=i(d).withConfig({displayName:"CTACardText"})``;g.defaultProps={colorToken:"colors.discovery.body.brand.heading",typeIdentity:"typography.definitions.discovery.hed-core-secondary"};const C=i(m).withConfig({displayName:"CTACardIcon"})`
  border-radius: 50%;
  background-color: ${s("colors.discovery.body.brand.context-signature")};
  width: ${r(6)};
  height: ${r(6)};
  fill: ${s("colors.discovery.body.brand.context-texture")};

  svg {
    transform: scale(0.6);
  }
`;e.exports={CTACardBody:h,CTACardContent:u,CTACardFooter:p,CTACardIcon:C,CTACardText:g,CTACardWrapper:c}},3258:(e,o,t)=>{const{defineMessages:i}=t(5917);e.exports=i({ctaMessage:{id:"VersoFilterableSummaryList.CTAMessage",defaultMessage:"See more {groupName} recipes",description:"Message to display in the CTACard"}})},64767:(e,o)=>{Object.defineProperty(o,"__esModule",{value:!0}),o.childTobeRendered=o.modifyItemObjectBasedOnContentType=void 0,o.modifyItemObjectBasedOnContentType=(e,o,t)=>("cnevideo"===o&&t&&(e.image={...e.image,url:e?.url||"",dangerousHed:e.dangerousHed||""}),e),o.childTobeRendered=e=>e.filter((e=>(e?.props?.image?.id||e?.props?.aspectRatio||"cnevideo"===e?.props?.contentType&&(e?.props?.image?.scriptUrl||e?.props?.url)||"externallink"===e?.props.contentType&&e?.props?.isTextExternalLink)&&e))},25996:(e,o,t)=>{const i=t(45697),{useInView:a}=t(4225),r=t(67294),{trackComponent:s}=t(40199),{SummaryItemSimpleAnchor:n,SummaryItemSimpleHed:l,SummaryItemResponsiveAsset:d,SummaryItemLiveWrapperAsset:m,SummaryItemLiveSpacerAsset:c,SummaryItemLiveEllipseAsset:u,SummaryItemLiveLabelAsset:h,SummaryItemSimpleSubHed:p,SummaryItemCustomMessage:g}=t(37771),C=t(48349),{handleCommercePromotionBanner:y}=t(68612),b=({image:e,copilotID:o,isLive:t,isRunwayRecommendationSubHed:i,hasMobilePaddingBottom:b,hed:S,showAssetOnly:f,showLinkedAsset:P,subHed:k,liveLabel:w,url:T,analyticsEvent:x,customMessage:v,showPrice:A,hasUnderlineHed:I,isInternalLink:N,layout:L,index:$,contentType:E})=>{r.useEffect((()=>{s("SummaryItemSimple")}),[]);const B="content-click",R=("ContentCarousel"===L||"GridFourColumns"===L)&&"externallink"===E,D={id:o,name:"photo",title:e?.altText,url:T,position:$},[H,M]=a({threshold:.5,trackVisibility:!0,delay:100,triggerOnce:!0});M&&R&&y({type:"impression",event:"content-impression",...D});const O=e&&r.createElement(d,{...e,hasMobilePaddingBottom:b});if(f)return O;const U=e&&r.createElement(n,{href:T,"data-testid":"SummaryItemSimple",ref:H,onClick:()=>{x&&C.emitGoogleTrackingEvent(x,{"event-label":S,"gtm.elementUrl":T}),R&&y({type:"click",event:B,...D})},target:N?"_self":"_blank",hasMobilePaddingBottom:b},r.createElement(d,{...e}));return P?U:r.createElement(n,{href:T,"data-testid":"SummaryItemSimple",onClick:()=>{x&&C.emitGoogleTrackingEvent(x,{"event-label":S,"gtm.elementUrl":T}),R&&y({type:"click",event:B,...D})},hasUnderlineHed:I,hasMobilePaddingBottom:b},O,e&&t&&r.createElement(m,null,r.createElement(u,null),r.createElement(c,null),r.createElement(h,null," ",w," ")),S&&r.createElement(l,{as:"h3",hasMobilePaddingBottom:b},S),k&&r.createElement(p,{showPrice:A,as:"p"},A?k:null),v&&r.createElement(g,{isRunwayRecommendationSubHed:i}," ",v," "))};b.propTypes={analyticsEvent:i.string,contentType:i.string,copilotID:i.string,customMessage:i.string,hasMobilePaddingBottom:i.bool,hasUnderlineHed:i.bool,hed:i.string,image:i.shape(d.propTypes),index:i.number,isInternalLink:i.bool,isLive:i.bool,isRunwayRecommendationSubHed:i.bool,layout:i.string,liveLabel:i.string,showAssetOnly:i.bool,showLinkedAsset:i.bool,showPrice:i.bool,subHed:i.string,url:i.string.isRequired},b.defaultProps={hasUnderlineHed:!0,isLive:!1,isRunwayRecommendationSubHed:!1,liveLabel:"LIVE",showAssetOnly:!1,showLinkedAsset:!1},e.exports=b},16126:(e,o,t)=>{const{asConfiguredComponent:i}=t(36380),a=t(25996);e.exports=i(a,"SummaryItemSimple")},37771:(e,o,t)=>{const i=t(51117).default,{calculateSpacing:a,getColorStyles:r,getTypographyStyles:s}=t(79720),{BREAKPOINTS:n}=t(85326),{BaseLink:l,BaseText:d}=t(74327),m=t(98288),c=i(l).withConfig({displayName:"SummaryItemSimpleAnchor"})`
  display: block;
  position: relative;
  ${({hasMobilePaddingBottom:e})=>`padding-bottom: ${a(e?4:3)};}`};

  && {
    ${({hasUnderlineHed:e})=>!e&&"text-decoration: none"}
  }
`,u=i(d).withConfig({displayName:"SummaryItemSimpleHed"})`
  ${({hasMobilePaddingBottom:e})=>`padding-bottom: ${a(e?.5:1.5)};}`};
  text-align: center;

  ${({theme:e})=>s(e,"typography.definitions.discovery.hed-core-secondary")}
  ${({theme:e})=>r(e,"color","colors.discovery.lead.secondary.hed")};
`,h=i(d).withConfig({displayName:"SummaryItemSimpleSubHed"})`
  text-align: center;
  ${({theme:e,showPrice:o})=>s(e,o?"typography.definitions.discovery.hed-core-secondary":"typography.definitions.globalEditorial.context-tertiary")}
  ${({theme:e})=>r(e,"color","colors.discovery.body.white.context-tertiary")};
`,p=i(m).withConfig({displayName:"SummaryItemResponsiveAsset"})`
  ${({hasMobilePaddingBottom:e})=>`padding-bottom: ${a(e?1.5:.5)};}`};
  @media (min-width: ${n.md}) {
    padding-bottom: ${a(1)};
  }

  img {
    width: 100%;
  }
`,g=i.div.withConfig({displayName:"SummaryItemLiveWrapperAsset"})`
  display: flex;
  position: absolute;
  top: 24px;
  left: 12px;
  flex-direction: row;
  align-items: center;
  background: #a60505;
  padding: 2px 4px;
  height: 19px;
`,C=i.div.withConfig({displayName:"SummaryItemLiveSpacerAsset"})`
  position: static;
  opacity: 0.3;
  width: 4px;
`,y=i.div.withConfig({displayName:"SummaryItemLiveEllipseAsset"})`
  top: 7px;
  left: 4px;
  flex: none;
  flex-grow: 0;
  order: 0;
  margin: 4px 0;
  ${({theme:e})=>r(e,"background-color","colors.interactive.base.white")};
  width: 5px;
  height: 5px;
`,b=i.div.withConfig({displayName:"SummaryItemLiveLabelAsset"})`
  top: 2px;
  left: 13px;
  flex: none;
  flex-grow: 0;
  order: 1;
  margin: 4px 0;
  height: 15px;
  ${({theme:e})=>s(e,"typography.definitions.globalEditorial.context-tertiary")}
  line-height: 15px;
  ${({theme:e})=>r(e,"color","colors.interactive.base.white")};
`,S=i(d).withConfig({displayName:"SummaryItemCustomMessage"})`
  ${({theme:e})=>s(e,"typography.definitions.globalEditorial.ad-label")}
  ${({theme:e})=>r(e,"color","colors.consumption.body.standard.adlabel")};
  text-align: center;

  ${({theme:e,isRunwayRecommendationSubHed:o})=>o&&`\n        ${s(e,"typography.definitions.globalEditorial.context-secondary")}\n        ${r(e,"color","colors.consumption.body.standard.subhed")}\n      `};
`;S.displayName="SummaryItemCustomMessage",e.exports={SummaryItemSimpleAnchor:c,SummaryItemSimpleHed:u,SummaryItemResponsiveAsset:p,SummaryItemLiveWrapperAsset:g,SummaryItemLiveSpacerAsset:C,SummaryItemLiveEllipseAsset:y,SummaryItemLiveLabelAsset:b,SummaryItemSimpleSubHed:h,SummaryItemCustomMessage:S}}}]);