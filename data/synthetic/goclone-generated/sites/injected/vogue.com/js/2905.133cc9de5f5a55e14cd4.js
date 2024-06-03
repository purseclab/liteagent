(globalThis.webpackChunkverso=globalThis.webpackChunkverso||[]).push([[2905],{29912:(e,t,o)=>{const{default:i}=o(75999),{calculateSpacing:n,getColorToken:a,getTypographyStyles:r,getLinkStyles:s,styledProperty:l,getColorStyles:d,firstLetterDropCap:c}=o(26865),{BREAKPOINTS:m}=o(96472),{AssetEmbedWrapper:p}=o(41108),{ContentPromoEmbedHedWrapper:u}=o(63665),{universalGridCore:g}=o(89085),{CaptionCredit:h,CaptionText:b}=o(38860),{ButtonCalloutWrapper:y}=o(65881),f=i.div.withConfig({displayName:"BodyWrapper"})`
  ${r("typography.definitions.consumptionEditorial.body-core")}
  padding: 0;
  max-width: ${m.xxl};
  color: ${a("colors.consumption.body.standard.body")};

  ${l("shouldDisableMaxWidth",!0,`@media (min-width: ${m.fullBleed}) {\n      max-width: none;\n    }`)}

  hr {
    clear: both;
    margin: ${n(5,"px")} auto;
  }

  h1,
  h2,
  h3,
  h4,
  h5,
  h6 {
    margin: ${n(2,"px")} 0;
    color: ${a("colors.consumption.body.standard.subhed")};
  }

  h2,
  h3,
  h4,
  h5 {
    margin-top: ${n(5,"px")};
  }

  h1,
  ${u}, h2 {
    ${r("typography.definitions.consumptionEditorial.subhed-break-primary")}
  }

  h1,
  h2,
  h3,
  h4,
  h5,
  h6,
  p {
    ${({shouldEnableFullArticleInverted:e,theme:t})=>e&&`color: ${a(t,"colors.consumption.body.inverted.subhed")}`}
  }

  h3 {
    ${r("typography.definitions.consumptionEditorial.subhed-break-secondary")}
  }

  h4,
  h5,
  h6 {
    ${r("typography.definitions.consumptionEditorial.body-core")}

    font-weight: bold;
  }

  hr {
    border: 0;
    background: ${a("colors.consumption.body.standard.divider")};
    height: 2px;
  }

  .body__container > p,
  .container--body-inner > p,
  .container--full-inner > p {
    margin: ${n(2,"px")} 0;
  }

  a:not(.button) {
    ${({theme:e})=>s(e,"colors.consumption.body.standard.link","colors.consumption.body.standard.link-hover")}
    transition: color 200ms ease;
  }

  p {
    a,
    strong,
    em {
      line-height: inherit;
    }
  }

  ol,
  ul {
    margin: ${n(2,"px")} 0 ${n(2,"px")}
      ${n(4)};
    padding: 0;

    li {
      margin-left: ${n(2)};
    }
  }

  && {
    ${p} {
      display: block;
      margin: 0 auto ${n(5,"px")} auto;
      padding: 0;
      width: 100%;

      img {
        width: 100%;
        height: auto;
      }

      &.callout--group-item-1 {
        margin: 0 auto ${n(5,"px")} auto;
      }
      ${({shouldEnableFullArticleInverted:e,theme:t})=>e&&`\n      ${b}, ${h} {\n        color: ${d(t,"color","colors.consumption.lead.inverted.description")};\n      }`}
    }
  }

  .heading-h1,
  .heading-h2,
  .heading-h3,
  .heading-h4,
  .heading-h5,
  .heading-h6 {
    margin: ${n(2,"px")} 0;
    color: ${a("colors.consumption.body.standard.subhed")};
  }

  .heading-h2,
  .heading-h3,
  .heading-h4,
  .heading-h5 {
    margin-top: ${n(5,"px")};
  }

  .heading-h1,
  .heading-h2 {
    ${r("typography.definitions.consumptionEditorial.subhed-break-primary")}
  }

  .heading-h3 {
    ${r("typography.definitions.consumptionEditorial.subhed-break-secondary")}
  }

  .heading-h1,
  .heading-h2,
  .heading-h3,
  .heading-h4,
  .heading-h5,
  .heading-h6 {
    ${({shouldEnableFullArticleInverted:e,theme:t})=>e&&`color: ${a(t,"colors.consumption.body.inverted.subhed")}`}
  }

  .heading-h4 {
    ${r("typography.definitions.consumptionEditorial.subhed-aux-primary")}
  }

  .heading-h5,
  .heading-h6 {
    ${r("typography.definitions.consumptionEditorial.subhed-aux-secondary")}
  }

  &.body__container {
    p.has-dropcap {
      margin-top: ${n(4,"px")};
      padding-bottom: ${n(2)};

      &::first-letter {
        ${c};
      }

      &.has-dropcap__lead-standard-heading {
        &::first-letter {
          padding: 0.1em 0.05em 0 0;
          color: ${a("colors.consumption.lead.standard.heading")};
        }
      }
    }
  }

  .container--full,
  .container--body {
    ${g()}
  }

  .container + .container {
    margin-top: ${n(-2)};
  }

  .container--full-inner {
    grid-column: 1 / -1;
  }

  .container--body-inner {
    grid-column: 1 / -1;

    @media (min-width: ${m.md}) {
      grid-column: 3 / span 8;
    }
  }

  .container:first-of-type {
    .body__container > *:first-child,
    .container--body-inner > *:first-child,
    .container--full-inner > *:first-child {
      margin-top: 0;

      *:first-child {
        margin-top: 0;
      }
    }
  }

  .lead-in-text-callout {
    ${r("typography.definitions.discovery.hed-bulletin-primary")}
    display: inline-block;
    margin-top: 50px;
    text-transform: uppercase;
    letter-spacing: 1.5px;
  }

  .lead-in-text-callout:first-of-type {
    margin-top: 0;
  }
  ${({shouldEnableFullArticleInverted:e,theme:t})=>e&&`\n  ${y} {\n    a {\n      background: white;\n    }\n    span {\n      color: black;\n    }\n  \n      a {\n        &:hover {\n        border-color: ${a(t,"colors.consumption.body.inverted.link")};\n        border-width: 2px;\n        border-style: solid;\n        background-color: ${a(t,"colors.consumption.body.inverted.link")};\n        }\n        &:active {\n          border-color: ${a(t,"colors.consumption.body.inverted.link")};\n          border-width: 2px;\n          border-style: solid;\n          background-color: ${a(t,"colors.consumption.body.inverted.link")};\n          }\n      }\n      span {\n        &:hover {\n          color: ${a(t,"colors.interactive.base.white")};\n        }\n        &:active {\n          color: ${a(t,"colors.interactive.base.white")};\n        }\n      }\n  } `}
`;e.exports={BodyWrapper:f}},66413:(e,t,o)=>{const i=o(5556),n=o(96540),a=o(62193),r=o(2404),{useState:s,useRef:l,useEffect:d,useMemo:c,useCallback:m}=o(96540),p=o(69571),u=o(70920),{trackComponent:g}=o(92716),{carouselContentClassName:h,carouselItemClassName:b,getAssetWidth:y,getAssetHeightSmBasedOnContent:f,getCurrentIndexes:w,isBackwardArrowActive:C,isForwardArrowActive:v,onScrollComplete:$,onResizeComplete:k,scrollBackward:x,scrollForward:E}=o(30668),{MixedMediaCarouselWrapper:S,MixedMediaCarouselContent:T,MixedMediaCarouselItem:N,MixedMediaCarouselImageWrapper:I,MixedMediaCarouselImage:B,MixedMediaCarouselTextWrapper:P,MixedMediaCarouselTextDek:L,MixedMediaCarouselTextCaption:A,MixedMediaCarousel:H,MixedMediaCarouselFooter:M,MixedMediaCarouselButton:R,MixedMediaCarouselButtonWrapper:D}=o(31243),_=o(56153),O=({slides:e=[]})=>{d((()=>{g("CarouselMixedAspectRatio")}),[]);const[t,o]=u(),i=window.dataLayer,[O,F]=s({}),W=l(O),U="firstFullyVisibleItemIndex",G="lastPartiallyVisibleItemIndex",V=l(null),j=()=>{let e=0,t=0;a(W?.current)||(e=W.current[U],t=W.current[G]);const o=w(V,e,t);r(o,O)||(W.current=o,F(o))},z=m((()=>{V.current&&j()}),[]),q=(e,t)=>{let o=e;const i=e.includes("?")?"&":"?";return o+=0===t?`${i}autoplay=1&muted=1&continuousPlay=0&hideHoverTitle=true&loopVideo=1&hasAnimatedThumb=1&aspectRatio=9x16`:3===t?`${i}autoplay=0&muted=0&continuousPlay=0&hideHoverTitle=true&loopVideo=1&hasAnimatedThumb=1&aspectRatio=9x16`:`${i}adsDisabled=1&autoplay=0&muted=0&continuousPlay=0&hideHoverTitle=true&loopVideo=1&hasAnimatedThumb=1&aspectRatio=9x16`,o};d((()=>{let e=V.current;return e&&(a(O)&&j(),e.addEventListener("scroll",$(z),!0),window.addEventListener("resize",k(z))),()=>{e&&(e.removeEventListener("scroll",$),window.removeEventListener("resize",k),e=null,V.current=null,W.current={})}}),[]);const K=c((()=>O&&v(V)),[O]),Y=c((()=>O&&C(V)),[O]),J=e=>{e?.lg&&e?.sm||j()};if(0===e.length)return null;const X=f(e),Q=e.map((e=>e?.children?{...e.children?.props?.children?.props,href:e?.children?.props?.href,target:e?.children?.props?.target}:e));let Z=0;return n.createElement(n.Fragment,null,n.createElement(H,null,n.createElement(S,{ref:V},n.createElement(T,{className:h,ref:t},o&&Q.filter((({image:e})=>e&&e.sources)).map((({dangerousCaption:t,dangerousCredit:o,dangerousDek:i,dangerousHed:a,scriptUrl:r,contentType:s,image:l,href:d,target:c},m)=>{const p="cneembed"===s,u=l?y(l,X):{sm:"250px",lg:"500px"};return m===e.length-1&&j(),n.createElement(N,{key:`asset-${m}`,"data-carousel-item":"",assetWidth:u,isCNEVideo:p,assetHeightSmBasedOnContent:X,className:b},n.createElement(I,{isCNEVideo:p,assetHeightSmBasedOnContent:X},p&&r?n.createElement(_,{scriptUrl:q(r,Z++),hidePosterTitle:!0,shouldGoFullScreenOnPlay:!1}):n.createElement(n.Fragment,null,d?n.createElement("a",{href:d,target:c},n.createElement(B,{...l,isLazy:!0,assetWidth:u,assetHeightSmBasedOnContent:X,onAssetLoaded:()=>{J(u)},onAssetContainerLoaded:()=>{J(u)}})):n.createElement(B,{...l,isLazy:!0,assetWidth:u,assetHeightSmBasedOnContent:X,onAssetLoaded:()=>{J(u)},onAssetContainerLoaded:()=>{J(u)}}))),n.createElement(P,{isCNEVideo:p},a&&n.createElement(L,{dangerouslySetInnerHTML:{__html:a}}),i&&n.createElement(L,{dangerouslySetInnerHTML:{__html:i}}),o&&n.createElement(A,{dangerouslySetInnerHTML:{__html:o}}),t&&n.createElement(L,{dangerouslySetInnerHTML:{__html:t}})))})))),n.createElement(M,null,n.createElement(D,null,n.createElement(R,{onClick:()=>{if(Y){const e=Math.max(O[U],0);x(V,e)}i&&window.dataLayer.push({event:"carousel-left-arrow-click"})},direction:"back",disabled:!Y},n.createElement(p,null)),n.createElement(R,{onClick:()=>{if(K){let t=Math.min(O[G],e.length-1);0===O[G]&&(t+=1),E(V,t)}i&&window.dataLayer.push({event:"carousel-right-arrow-click"})},direction:"forward",disabled:!K},n.createElement(p,null))))))};O.propTypes={slides:i.arrayOf(i.object)},O.displayName="CarouselMixedAspectRatio",e.exports=O},38337:(e,t,o)=>{e.exports=o(66413)},31243:(e,t,o)=>{const{default:i,css:n}=o(75999),a=o(73275),{calculateSpacing:r,getColorToken:s,getTypographyStyles:l}=o(26865),{BREAKPOINTS:d}=o(96472),{assetHeightForLgViewport:c,carouselItemMarginUnit:m,itemMargins:p}=o(30668),u=i.div.withConfig({displayName:"MixedMediaCarousel"})`
  position: relative;
  width: 100%;
`,g=i.div.withConfig({displayName:"MixedMediaCarouselWrapper"})`
  width: 100%;
  overflow-x: auto;
  -ms-overflow-style: none;
  scrollbar-width: none;
  scroll-behavior: smooth;

  &::-webkit-scrollbar {
    display: none;
  }
`,h=i.div.withConfig({displayName:"MixedMediaCarouselContent"})`
  display: flex;
  min-height: 250px;
`,b=`calc(100% - ${p}px)`,y=i.div.withConfig({displayName:"MixedMediaCarouselItem"})`
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
  margin: 0 ${r(m)};
  max-width: ${b};

  ${({assetWidth:e})=>e&&e.sm&&`width: ${e.sm}`};

  @media (min-width: ${d.md}) {
    ${({assetWidth:e})=>e&&e.lg&&`width: ${e.lg}`};
  }

  ${({isCNEVideo:e,assetHeightSmBasedOnContent:t})=>e&&t&&`\n    &&& {\n      /* div[data-testid="RowWrapper"] & { put rules here to target only the slideshow in 'fullbleed' mode } */\n      /* force 9x16 video size */\n      width: calc(${t}px * 9 / 16);\n  \n      @media (min-width: ${d.md}) {\n        width: calc(${c}px * 9 / 16);\n      }  \n      }\n    }\n  `};

  &:first-of-type {
    margin-left: 0;
  }

  &:last-of-type {
    margin-right: 0;
  }

  figure {
    margin: auto 0;
  }

  video {
    width: auto;
    max-width: 100%;
    ${({assetHeightSmBasedOnContent:e})=>e&&`max-height: ${e}px`};
  }
  @media (min-width: ${d.md}) {
    video {
      height: ${c}px;
      max-height: inherit;
    }
  }
`,f=i.div.withConfig({displayName:"MixedMediaCarouselImageWrapper"})`
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: ${s("colors.consumption.body.inverted.bg-photo")};

  ${({assetHeightSmBasedOnContent:e})=>e&&`height: ${e}px`};

  @media (min-width: ${d.md}) {
    height: ${c}px;
  }
`,w=i(a).withConfig({displayName:"MixedMediaCarouselImage"})`
  ${({assetHeightSmBasedOnContent:e})=>e&&`max-height: ${e}px`};

  ${({assetWidth:e})=>e&&e.sm&&"width: 100%"};

  @media (min-width: ${d.md}) {
    max-height: ${c}px;
    ${({assetWidth:e})=>e&&e.lg&&"width: 100%"};
  }

  img {
    width: 100%;

    ${({assetHeightSmBasedOnContent:e})=>e&&`max-height: ${e}px`};

    @media (min-width: ${d.md}) {
      max-height: ${c}px;
    }
  }

  &::after {
    width: 100%;
    height: 100%;
  }

  .responsive-clip {
    width: auto;
    vertical-align: middle;
  }
`,C=i.div.withConfig({displayName:"MixedMediaCarouselTextWrapper"})`
  align-items: center;
  margin-top: ${r(2)};
  padding: 0 ${r(1)};
  min-width: 100%;
  text-align: center;
  font-size: 13px;

  p {
    display: inline;
    text-align: center;
  }
`,v=i.span.withConfig({displayName:"MixedMediaCarouselTextDek"})`
  ${({theme:e})=>l(e,"typography.definitions.consumptionEditorial.description-core")}
  display: inline-block;
  margin: 0 ${r(1)} 0 0;
  vertical-align: top;
  color: ${s("colors.discovery.body.light.description")};

  p {
    display: inline;
  }
`,$=i.span.withConfig({displayName:"MixedMediaCarouselTextCaption"})`
  ${({theme:e})=>l(e,"typography.definitions.globalEditorial.accreditation-core")}
  display: block;
  margin: 0 0 0.3rem 0;
  vertical-align: top;
  color: ${s("colors.consumption.body.standard.body-deemphasized")};

  p {
    display: inline;
  }
`,k=i.div.withConfig({displayName:"MixedMediaCarouselFooter"})`
  display: flex;
  align-items: flex-start;
  justify-content: flex-end;
  padding-top: 0.75rem;
`,x=i.button.withConfig({displayName:"MixedMediaCarouselButton"})`
  margin-left: ${r(1)};
  background: transparent;
  padding-right: ${r(1)};
  padding-left: ${r(1)};
  width: ${r(4)};
  height: ${r(4)};

  &:disabled svg {
    fill: ${({theme:e})=>s(e,"colors.interactive.base.light")};
  }
  ${({direction:e})=>"back"===e&&n`
      transform: rotate(180deg) scale(0.8);
    `};
  ${({direction:e})=>"forward"===e&&n`
      transform: scale(0.8);
      margin-top: 5px;
    `};
`,E=i.div.withConfig({displayName:"MixedMediaCarouselButtonWrapper"})`
  display: flex;
  width: ${r(11)};
`;e.exports={MixedMediaCarousel:u,MixedMediaCarouselWrapper:g,MixedMediaCarouselContent:h,MixedMediaCarouselImageWrapper:f,MixedMediaCarouselItem:y,MixedMediaCarouselImage:w,MixedMediaCarouselTextWrapper:C,MixedMediaCarouselTextDek:v,MixedMediaCarouselTextCaption:$,MixedMediaCarouselFooter:k,MixedMediaCarouselButton:x,MixedMediaCarouselButtonWrapper:E}},30668:(e,t,o)=>{const i=o(38221),{gridSpacing:n}=o(26865),{mapSourcesToSegmentedSources:a}=o(52009),{isScrollAtEnd:r,isScrollAtStart:s}=o(30271);let l;const d="MixedMediaCarouselContent",c="MixedMediaCarouselItem",m=2*n,p=e=>e?.current,u=e=>e?.current?.querySelectorAll(`.${d} div.${c}`),g=e=>({carouselEl:p(e),carouselItemEls:u(e)||[]}),h=(e,t)=>{if(e?.includes(":")){const o=e.split(":").map(Number),i=t*o[0]/o[1];if(isFinite(i))return`${i}px`}return null},b=(e,t)=>e&&e.offsetLeft>=t.scrollLeft,y=(e,t)=>{if(e){let o=m/2;return e.nextElementSibling||(o=0),e.offsetLeft+e.offsetWidth-o<=t.scrollLeft+t.offsetWidth}return!1},f=(e,t)=>b(e,t)&&y(e,t),w=(e,t=0)=>{const{carouselEl:o,carouselItemEls:i}=g(e);if(s(o))return 0;for(let e=t;e<i.length;e++){const t=i[e];if(f(t,o))return e}for(let e=0;e<t;e++){const t=i[e];if(f(t,o))return e}return-1},C=(e,t=0)=>{let o=t;const{carouselEl:i,carouselItemEls:n}=g(e);if(r(i))return n.length-1;for(let e=t;e<n.length;e++){const t=n[e];if(b(t,i)&&!y(t,i)){o=e;break}e===n.length-1&&(o=n.length-1)}return o},v=(e,t)=>e.scrollTo({left:t,behavior:"smooth"});e.exports={assetHeightForLgViewport:500,carouselContentClassName:d,carouselItemClassName:c,carouselItemMarginUnit:1,itemMargins:m,getAssetWidth:(e,t)=>{if(!e)return{sm:null,lg:null};const o=(e=>{const t={};if(e){const{segmentedSources:o,sources:i={}}=e,n=o??a(i),{height:r,width:s,aspectRatio:l}=n.sm[0]||{},{height:d,width:c,aspectRatio:m}=n.lg[0]||{};t.sm=l&&"master"!==l?l:`${s}:${r}`,t.lg=m&&"master"!==m?m:`${c}:${d}`}return t})(e);return{sm:h(o?.sm,t),lg:h(o?.lg,500)}},getFirstFullyVisibleItemIndex:w,getLastPartiallyVisibleItemIndex:C,getCurrentIndexes:(e,t,o)=>{const{carouselEl:i,carouselItemEls:n}=g(e);if(n.length>0){const n=r(i)?t:o;let a=w(e,n);const s=C(e,-1===a?0:a);return-1===a&&(a=s),{firstFullyVisibleItemIndex:a,lastPartiallyVisibleItemIndex:s}}return{firstFullyVisibleItemIndex:t,lastPartiallyVisibleItemIndex:o}},getAssetHeightSmBasedOnContent:e=>e.some((e=>"cneembed"===e.contentType))?400:250,isBackwardArrowActive:e=>{const t=p(e);return t&&!s(t)},isForwardArrowActive:e=>{const t=p(e);return!(!t||0!==t.scrollLeft||t.scrollWidth!==t.offsetWidth)||t&&!r(t)},onScrollComplete:e=>()=>{clearTimeout(l),l=setTimeout((()=>e()),50)},onResizeComplete:e=>i(e,300),scrollBackward:(e,t=0)=>{const{carouselEl:o,carouselItemEls:i}=g(e),n=i[t].offsetLeft-o.offsetWidth-m;v(o,n)},scrollForward:(e,t=0)=>{const{carouselEl:o,carouselItemEls:i}=g(e),n=i[t],a=n?.offsetLeft;v(o,a)}}},22192:(e,t,o)=>{const{connect:i}=o(67851),n=o(27909),a=i((e=>{const{brandIdentityAssets:{favicon:t=""},inlineRecirc:o,renditions:i}=e;return{favicon:t,addItemsAtFirst:o?.addItemsAtFirst,items:o?.items,renditions:i}}))(n);a.displayName="InlineRecirc",e.exports=a},27909:(e,t,o)=>{const i=o(32485),n=o(5556),a=o(96540),r=o(36049),s=o(97200),{useViewportObserver:l}=o(55030),d=o(74992),c=o(7738),{trackComponent:m}=o(92716),{googleAnalytics:p}=o(90090),u=o(3990),{InlineRecircContainer:g,InlineRecircHeading:h,InlineRecircHeaderLogo:b,InlineRecircItems:y,InlineRecircWrapper:f}=o(2760),w=e=>{const{applicationID:t,categories:o,className:n,contentTypes:d,excludeCategories:w,favicon:C,heading:v,items:$,numberOfDays:k,onIntersectionViewportCallback:x,pageSize:E,addItemsAtFirst:S,recommendedHeading:T,reelId:N,renditions:I,strategy:B,variations:P,variationName:L}=e;a.useEffect((()=>{m("ConnectedInlineRecirc",L)}),[L]);const A=N?`inline-recirc-observer-target-${N}`:"inline-recirc-observer-target",H=N?`inline-recirc-tracking-${N}`:"inline-recirc-tracking";return l(`.${H}`,void 0,(e=>{e&&p.emitUniqueGoogleTrackingEvent(`${P.trackingUnitName}_reel-impression`,{interstitial_reel:{...N?{reel:N}:{}}})})),a.createElement(u,{dataAttrKey:"inline-recirc","data-testid":"InlineRecircViewportMonitor",className:i("inline-recirc-wrapper",A),observerOptions:{rootMargin:"500px"},onIntersectionViewport:(e,i)=>{e&&"function"==typeof x&&(x({applicationID:t,categories:o,contentTypes:d,excludeCategories:w,numberOfDays:k,pageSize:E,renditions:I,strategy:B,variationName:P.variationDisplayName}),i())}},$[0]&&a.createElement(f,{"data-testid":"InlineRecircWrapper",className:i(`inline-recirc--${P.layout}`,"inline-recirc-sparrow-tracking",H,n),recircLayout:P.layout,"data-recirc-id":`mobile-recirc-unit-${N}`,"data-recirc-header":v},(v||T)&&a.createElement(h,null,!P.shouldHideHeaderText&&a.createElement("div",null,S.length&&T?T:v),P.hasBrandLogo&&C&&a.createElement(b,{altText:"logo",contentTypes:"photo",sources:{sm:{url:C}}})),a.createElement(g,null,a.createElement(y,null,(M=r($),S.length&&M.unshift(...S),M.map(((e,t)=>a.createElement(c,{hasBorder:P.hasBorder,item:e,key:s("inline-recirc-"),layout:P.layout,maxHedLines:P.maxHedLines,recircId:t+1,reelId:N,showInlineRubric:P.showInlineRubric,sparrowPattern:"mobile-recirc-interstitial",trackingImpressionThreshold:P.trackingImpressionThreshold,trackingUnitName:P.trackingUnitName,totalItems:$.length}))).slice(0,E))))));var M};w.propTypes={addItemsAtFirst:n.arrayOf(n.shape(d.propTypes)),applicationID:n.string,categories:n.array,className:n.string,contentTypes:n.string,excludeCategories:n.array,favicon:n.string,heading:n.string,items:n.arrayOf(n.shape(d.propTypes)),numberOfDays:n.number,onIntersectionViewportCallback:n.func,pageSize:n.number,recommendedHeading:n.string,reelId:n.number,renditions:n.object,strategy:n.string,variationName:n.string,variations:n.shape({hasBrandLogo:n.bool,hasBorder:n.bool,layout:n.oneOf(["side-by-side","text-only-brand-logo","text-only-brand-logo-personalized","text-overlay"]),maxHedLines:n.number,shouldHideHeaderText:n.bool,showInlineRubric:n.bool,trackingImpressionThreshold:n.number,trackingUnitName:n.string,variationDisplayName:n.oneOf(["SideBySide","TextOnlyBrandLogo","TextOnlyBrandLogoPersonalized","TextOverlay"])})},w.defaultProps={addItemsAtFirst:[],heading:"More",items:[],variations:{hasBrandLogo:!1,hasBorder:!1,layout:"side-by-side",maxHedLines:3,shouldHideHeaderText:!1,showInlineRubric:!1,trackingImpressionThreshold:2,trackingUnitName:"recirc-basic-interstitial",variationDisplayName:"SideBySide"}},e.exports=w},7738:(e,t,o)=>{const i=o(32485),n=o(5556),a=o(96540),{useViewportObserver:r}=o(55030),s=o(74992),{googleAnalytics:l}=o(90090),{trackNavigationEvent:d,extractStrategyFromURL:c}=o(14307),{InlineRecircRubricLineParagraph:m,InlineRecircItemWrapper:p}=o(2760),u=e=>{const{className:t,hasBorder:o,item:n,layout:u,maxHedLines:g,recircId:h,totalItems:b,reelId:y,showInlineRubric:f,sparrowPattern:w,trackingImpressionThreshold:C,trackingUnitName:v}=e,$=y?`inline-recirc__item-${y}-${h}`:`inline-recirc__item-${h}`;let k;switch(r(`.${$}`,{rootSelector:y?`.inline-recirc-${y} .inline-recirc__container`:".inline-recirc .inline-recirc__container",threshold:.5},(e=>{h>=C&&e&&l.emitUniqueGoogleTrackingEvent(`${v}_reel-scroll`,{interstitial_reel:{image:h,...y?{reel:y}:{}}})})),u){case"text-only-brand-logo":case"text-only-brand-logo-personalized":k=s.TextOnlyBrandLogoPersonalized;break;case"text-overlay":k=s.OverlayCenter;break;default:k=s.SideBySideThirds}return a.createElement(p,{"data-testid":"InlineRecircItemWrapper",className:i([t,$])},a.createElement(k,{clickHandler:(S=n.url,T=h,()=>((e=>{const{dangerousHed:t,copilotID:o,contentType:i,url:a}=n,r={type:"click",label:t,subject:"recirc_unit",items:[{content_id:o,content_title:t,content_type:i,content_url:a}],strategy:c(a),placement:"inline_recirc_mid_content",index:h-1,total_index:b};d(r)})(),l.emitUniqueGoogleTrackingEvent(`${v}_reel-click`,{"gtm.elementUrl":S,interstitial_reel:{image:T,...y?{reel:y}:{}}}))),dangerousHed:(x=n.dangerousHed,E=n.rubric,E&&f?`<span class="summary-item__hed-wrapper">${x}</span><${m} class="rubric">${E.name}</${m}>`:x),hasBorder:o,hedTag:"div",image:n.image,isLazy:!1,layout:u,maxHedLines:g,recircId:h,shouldHideDangerousDek:!0,sparrowPattern:w,url:n.url,isRecircListItem:!0,recircPlacement:"inline_recirc_mid_content",totalItems:b,contentType:n.contentType,copilotID:n.copilotID}));var x,E,S,T};u.propTypes={className:n.string,hasBorder:n.bool,item:n.shape(s.propTypes),layout:n.oneOf(["text-only-brand-logo","text-only-brand-logo-personalized","side-by-side","text-overlay"]),maxHedLines:n.number,recircId:n.number,reelId:n.number,showInlineRubric:n.bool,sparrowPattern:n.string,totalItems:n.number,trackingImpressionThreshold:n.number,trackingUnitName:n.string},u.defaultProps={layout:"side-by-side",maxHedLines:3,showInlineRubric:!1,trackingImpressionThreshold:2,trackingUnitName:"recirc-basic-interstitial"},e.exports=u},71436:(e,t,o)=>{const i=o(48608);e.exports=i},2760:(e,t,o)=>{const{default:i,css:n}=o(75999),{BaseText:a}=o(76955),{BREAKPOINTS:r}=o(96472),{calculateSpacing:s,getColorToken:l,getTypographyStyles:d,minScreen:c}=o(26865),m=o(43608),{OverlaySummaryItemContent:p,OverlaySummaryItemHed:u,OverlaySummaryItemResponsiveAsset:g}=o(3265),h=i.ul.withConfig({displayName:"InlineRecircItems"})`
  display: grid;
  grid-gap: 0; /* 1 */
  grid-auto-flow: column;
  grid-template-columns: ${s(1)};
  margin: 0 0 -${s(4)};
  padding: 0 0 ${s(4)};
  overflow-y: hidden;
  list-style: none;
  -webkit-overflow-scrolling: auto;
  backface-visibility: hidden;
  scroll-behavior: smooth;

  &::before,
  &::after {
    width: ${s(1)};
    content: '';
  }
`,b=n`
  ${d("typography.definitions.discovery.hed-bulletin-primary")}

  margin: 0;
`,y=i.li.withConfig({displayName:"InlineRecircItemWrapper"})`
  display: grid;
  padding: 0;

  a:link {
    text-decoration: none;
  }

  .summary-item__hed,
  ${u} {
    ${b}
  }

  .summary-item--layout-placement-side-by-side {
    align-items: flex-start;

    .summary-item__hed {
      ${b}
    }
  }

  .summary-item__hed-link {
    &::after {
      border-bottom: none;
    }
  }

  ${g}::after {
    transition: none;
  }
`,f=i(a).withConfig({displayName:"InlineRecircHeading"})`
  padding: 0 0 ${s(2)};
  text-align: center;
`;f.defaultProps={as:"div",colorToken:"colors.discovery.lead.secondary.accent",typeIdentity:"typography.definitions.discovery.subhed-section-collection"};const w=i.div.withConfig({displayName:"InlineRecircContainer"})`
  overflow: hidden;
`,C=i(m).withConfig({displayName:"InlineRecircHeaderLogo"})``,v=n`
  ${d("typography.definitions.globalEditorial.context-primary")};
  margin: ${s(2)} 0;
  background: ${l("colors.discovery.body.white.background")};
  padding: 0 ${s(2)} ${s(2)}
    ${s(2)};

  ol,
  ul {
    li {
      margin-left: ${s(1)};
    }
  }

  ${h} {
    display: flex;
    flex-direction: column;
  }

  ${f} {
    display: flex;
    align-items: center;
    margin: ${s(-2)} ${s(1)} 0
      ${s(1)};
    border-bottom: 1px solid
      ${l("colors.discovery.body.white.divider")};
    padding: ${s(2)} 0;
    text-align: left;

    ${C} {
      margin-left: ${s(1)};
      width: 15px;

      img {
        vertical-align: text-top;
      }
    }
  }

  ${w} {
    margin-right: ${s(1)};
  }

  .summary-item {
    padding: ${s(1)} 0;

    .summary-item__hed-link::after {
      margin: 0;
    }

    .summary-item__content {
      padding: 0;
    }
  }
`,$=n`
  ${d("typography.definitions.globalEditorial.context-primary")};
  margin: ${s(2)} 0;
  background: ${l("colors.discovery.body.white.background")};
  padding: 0 ${s(2)} ${s(2)}
    ${s(2)};

  ol,
  ul {
    li {
      margin-left: ${s(1)};
    }
  }

  ${h} {
    display: flex;
    flex-direction: column;
  }

  ${f} {
    display: flex;
    align-items: center;
    margin: ${s(-2)} ${s(1)} 0
      ${s(1)};
    border-bottom: 1px solid
      ${l("colors.discovery.body.white.divider")};
    padding: ${s(2)} 0;
    text-align: left;

    ${C} {
      margin-left: ${s(1)};
      width: 15px;

      img {
        vertical-align: bottom;
      }
    }
  }

  ${w} {
    margin-right: ${s(1)};
  }

  .summary-item {
    padding: ${s(1)} 0;

    .summary-item__hed-link::after {
      margin: 0;
    }

    .summary-item__content {
      padding: 0;
    }
  }

  .summary-item__hed-link {
    &:hover {
      text-decoration: none;
    }

    .summary-item__hed {
      .summary-item__hed-wrapper {
        margin-right: ${s(1)};

        &:hover {
          text-decoration: underline;
        }
      }
    }
  }
`,k=n`
  && {
    padding: ${s(4)} 0 ${s(5)};

    ${h} {
      grid-auto-columns: calc(210px + ${s(2)});
      margin-left: -${s(2)};
    }

    ${p} {
      align-self: start;
      padding: ${s(25)} ${s(1)}
        ${s(2)};
    }

    ol,
    ul {
      li {
        margin: 0 0 0 ${s(2)};

        &:first-child {
          margin-left: ${s(3)};
        }
      }
    }
  }
`,x=n`
  padding: ${s(3)} 0;

  ${f} {
    padding-bottom: ${s(2)};
  }

  ${h} {
    grid-auto-columns: calc(260px + ${s(1)}*2);
    grid-template-columns: ${s(2)};
    margin-left: -${s(3)};

    &::before,
    &::after {
      width: ${s(2)};
    }
  }

  .summary-item--layout-proportions-33-66 .summary-item__content {
    margin: 0;
  }

  ol,
  ul {
    li {
      margin: 0 0 0 ${s(2)};

      &:first-child {
        margin-left: ${s(3)};
      }
    }
  }
`,E=i(a).withConfig({displayName:"InlineRecircRubricLineParagraph"})``;E.defaultProps={topSpacing:1};const S=i.div.withConfig({displayName:"InlineRecircWrapper"})`
  margin-bottom: ${s(5)};

  .article-inline-recirc-wrapper {
    margin: 0 ${s(-3)} ${s(5)}
      ${s(-3)};

    ${f} {
      ${C} {
        img {
          vertical-align: baseline;
        }
      }
    }
  }

  background: ${l("colors.discovery.body.light.background")};

  ${c(r.md)} {
    display: none;
  }

  ${({recircLayout:e})=>"text-only-brand-logo"===e?v:"text-only-brand-logo-personalized"===e?$:"text-overlay"===e?k:x}
`;e.exports={InlineRecircContainer:w,InlineRecircHeading:f,InlineRecircHeaderLogo:C,InlineRecircItems:h,InlineRecircRubricLineParagraph:E,InlineRecircWrapper:S,InlineRecircItemWrapper:y}},48608:(e,t,o)=>{const{asVariation:i}=o(81372),{asConfiguredComponent:n}=o(12892),a=o(22192);a.TextOnlyBrandLogo=i(a,"TextOnlyBrandLogo",{hasBrandLogo:!0,hasBorder:!0,layout:"text-only-brand-logo",maxHedLines:4,shouldHideHeaderText:!0,trackingImpressionThreshold:2,trackingUnitName:"recirc-text-only-brand-logo-interstitial",variationDisplayName:"TextOnlyBrandLogo"}),a.TextOnlyBrandLogoPersonalized=i(a,"TextOnlyBrandLogoPersonalized",{hasBrandLogo:!0,hasBorder:!0,layout:"text-only-brand-logo-personalized",maxHedLines:4,trackingImpressionThreshold:2,trackingUnitName:"recirc-text-only-brand-logo-personalized-interstitial",variationDisplayName:"TextOnlyBrandLogoPersonalized"}),a.SideBySide=i(a,"SideBySide",{layout:"side-by-side",maxHedLines:4,trackingImpressionThreshold:2,trackingUnitName:"recirc-basic-interstitial",variationDisplayName:"SideBySide"}),a.TextOverlay=i(a,"TextOverlay",{layout:"text-overlay",maxHedLines:4,trackingImpressionThreshold:3,trackingUnitName:"recirc-interstitial",variationDisplayName:"TextOverlay"}),e.exports=n(a,"InlineRecirc")},55235:(e,t,o)=>{const i=o(5556),n=o(96540),{useEffect:a,useState:r}=n,{injectIntl:s}=o(3442),l=o(44989).A,{connector:d}=o(57744),c=o(89662),{trackComponent:m}=o(92716),{googleAnalytics:p}=o(90090),{saveNewsletterSubscriptions:u}=o(26430),{createCookie:g,getCookie:h}=o(56892),b=o(86659),y=o(36791),f=o(78409),w=o(93744),C=o(26430),v=o(81704),$=o(3990),{buildMarkName:k,buildMeasureName:x,perfMark:E,perfMeasure:S}=o(56822),T=o(48141),{trackNewsletterEvent:N}=o(14307),I="fetch-complete",B="form-focus",P="form-render",L="form-submit",A="newsletter-subscribe",H=36e5;class M extends n.Component{constructor(e){super(e),this.onFocusHandler=()=>{this.state.hasFocused||(this.setBeaconFocusMark(),this.setState({hasFocused:!0}))},this.onSubmitHandler=(e,t)=>{const{enableSlimUnitToggle:o,formFields:i,intl:n,newsletterId:a,provider:r,recaptchaSiteKey:s,siteCode:d,sourceCode:c,loggedInSourceCode:m,textFieldName:b,userEmail:y,userPlatformProxy:f,xClientID:w,newsletterType:C,hasAlternateNewsletterStyle:v,isAuthenticated:$,amguuid:k,dangerousHed:x,frequencyBadge:E,formName:S}=this.props,T=e?.target||document,I=T.querySelector(`[name=${b}]`),B=I?.value||"",P="slim-newsletter"===C?"newsletter-signup-submit-inlineslim":"newsletter-signup-submit";p.emitGoogleTrackingEvent(P,{newsletterId:this.props.newsletterId}),N({type:"signup",newsletter_id:String(a),newsletter_title:x,cadence:E,subject:c});let L={email:y};if(!o&&!y){const e=i.map((({name:e})=>e)).concat(b);L=e.reduce(((e,t)=>{const o=T.querySelector(`[name=${t}]`);return o&&(e[t]=o.value),e}),{})}this.setBeaconSubmitMarks(),this.setState({isRequestInflight:!0}),this.setState({isSubscribeClicked:!0});const A=h("ns-anonymous-user-email"),M={...L,email:L?.email||A,provider:r,siteCode:d,sourceCode:o&&m?m:c,subscriptions:[{status:"SUBSCRIBED",newsletterId:a}],marketingConsents:this.state.checkedMarketing,url:window.location.href,formName:S};let R={userPlatformProxy:f,xClientID:w};return $&&(B&&B!==this.props?.email?M.email=B:(M.email=this.props?.email,R={...R,amgUUID:v&&k})),s&&(M.recaptchaResponse=t),R={...R,payload:M},Promise.resolve(u(R)).then((e=>{this.setBeaconFetchCompletionMarks(),$||!v||A&&L?.email===A||(document.cookie=g("ns-anonymous-user-email",R.payload.email,{path:"/",expirationInMs:H}));const t={status:R.payload.subscriptions[0].status,newsletterId:R.payload.subscriptions[0].newsletterId.toString()},o=h("ns-anonymous-user-pref");if(!$&&v)if(L?.email===A&&o){const e=JSON.parse(o);e.push(t),document.cookie=g("ns-anonymous-user-pref",JSON.stringify(e),{path:"/",expirationInMs:H})}else document.cookie=g("ns-anonymous-user-pref",JSON.stringify([t]),{path:"/",expirationInMs:H});e.savePreference.success?this.handleSuccess():this.setState({error:n.formatMessage(l.badResponse),isRequestInflight:!1})})).catch((e=>{this.setState({error:e.message,isRequestInflight:!1})}))},this.setBeaconFocusMark=()=>{E(k(A,B))},this.setBeaconSubmitMarks=()=>{E(k(A,L)),S(x(A,B,L),k(A,B),k(A,L))},this.setBeaconFetchCompletionMarks=()=>{E(k(A,I)),S(x(A,L,I),k(A,L),k(A,I))},this.setBeaconPostSubmitRenderMarks=()=>{E(k(A,P)),S(x(A,L,P),k(A,L),k(A,P))},this.fetchNewsletterPrefs=async()=>{const{amguuid:e,doUpdateAuthenticatedStatus:t,provider:o,sailthruId:i,userPlatformProxy:n,xClientID:a,newsletterId:r,isArticlePage:s}=this.props,l=i,d=[r];this.setState({isPending:!0});const c={amgUUID:e,newsletterIds:d,provider:o,sailthruId:l,userPlatformProxy:n,xClientID:a};try{const e=await C.getNewsletterSubscriptions(c);if(200!==e.status)throw e;const{newsletterSubscriptions:{data:t=[]}={}}=e;return void(t[0]&&"SUBSCRIBED"===t[0].attributes.status&&this.setState({hasFetchedPrefs:!0,hasSubscribed:!0,isPending:!1,hideSuccessMsg:s}))}catch(e){const o={hasBadResponse:!1,hasFetchedPrefs:!1,isPending:!1};l||401!==e.status?l&&400===e.status?o.hasValidSailthruId=!1:o.hasUnknownError=!0:(t(),o.hasUnknownError=!0),this.setState(o)}},this.recaptchaCallback=e=>new Promise((t=>{this.onSubmitHandler(null,e),t()})),this.handleSuccess=()=>{const{onSuccessHandler:e,newsletterId:t,newsletterType:o,variations:{isSlice:i}}=this.props;this.setState({hasSubscribed:!0},(()=>{i&&(document.cookie=g(`ns-subscribed-${t}`,"true",{path:"/",expirationInMs:5184e6}))}));const n="slim-newsletter"===o?"newsletter-signup-complete_inlineslim":"newsletter-signup-complete";p.emitGoogleTrackingEvent(n,{newsletterId:this.props.newsletterId}),e&&e()},this.renderSubscribeFormFields=e=>e.map((({fieldType:e,...t},o)=>{let i;if("text-field"!==e)throw new Error(`Unsupported form field type: ${e}`);return i=c,n.createElement(i,{key:`form-field-${o}`,...t,formName:this.props.formName})})),this.state={error:"",hasFocused:!1,hasSubscribed:!1,isRequestInflight:!1,hasBadResponse:!1,hasFetchedPrefs:!1,isPending:!1,hasUnknownError:!1,hideSuccessMsg:!1,checkedMarketing:this.props.checkedMarketing||{},isSubscribeClicked:!1}}componentDidMount(){const{isAuthenticated:e,hasAlternateNewsletterStyle:t,newsletterId:o}=this.props,{hasFetchedPrefs:i,isPending:n,hasUnknownError:a,hasBadResponse:r}=this.state;if(m("ConnectedNewsletterSubscribeForm",this.props.variationName),!e&&t&&!this.props.isArticlePage&&h("ns-anonymous-user-pref")){const e=JSON.parse(h("ns-anonymous-user-pref"))?.find((e=>e.newsletterId===o));e&&this.setState({hasSubscribed:!0})}!e||!t||i||n||a||r||this.fetchNewsletterPrefs()}shouldComponentUpdate(e,t){return!(t.hasFocused!==this.state.hasFocused)}componentDidUpdate(e){e.checkedMarketing!==this.props.checkedMarketing&&this.setState({checkedMarketing:this.props.checkedMarketing})}render(){const{error:e,hasSubscribed:t,hideSuccessMsg:o}=this.state;if(o)return null;const{intl:i,dangerousDek:s,dangerousHed:d,dangerousSuccessDek:c,dangerousSuccessHed:m,hasAlternateNewsletterStyle:p,newsletterId:u,recaptchaSiteKey:C,variations:k,formFields:x,frequencyBadge:E,showDangerousHed:S,sourceCode:I,...B}=this.props,P={email:{typeMismatch:i.formatMessage(l.typeMismatchMessage)}},L=C?T.executeV2Recaptcha:this.onSubmitHandler,A=({children:e,...o})=>{const[i,s]=r(!1);if(a((()=>{s(Boolean(h(`ns-dismiss-${u}`))||Boolean(h(`ns-subscribed-${u}`))||!1)}),[]),k.isSlice){let e=w;"top"===k.slicePosition?e=w.PersistTop:"bottom"===k.slicePosition&&(e=w.PersistBottom);const a=()=>{document.cookie=g(`ns-dismiss-${u}`,"true",{path:"/",expirationInMs:12096e5})};return n.createElement(e,{key:"newsletter-slice"+(i?"-hidden":""),hasBeenDismissed:i,hasSubscribed:t,onDismissed:a,...o})}const{newsletterType:l,bgImageOneForHighImpactVariation:d="",bgImageTwoForHighImpactVariation:c=""}=o;return"aggressive-newsletter"===l?n.createElement(f.Aggressive,{...o}):"aggressive-center-newsletter"===l?n.createElement(f.AggressiveCenter,{...o}):"slim-newsletter"===l?n.createElement(f.Slim,{...o}):"impact-newsletter"===l&&(d||c)?n.createElement(f.HighImpact,{...o}):"impact-newsletter"===l&&""===d&&""===c?n.createElement(b.WithMargins,null,n.createElement(y,{...o},e)):n.createElement(y,{...o},e)};A.propTypes=y.propTypes;const H=this.renderSubscribeFormFields(x),{dangerousLoggedInSuccessHed:M}=this.props,R=S?d:"";return n.createElement(n.Fragment,null,"slim-newsletter"===this.props.newsletterType&&this.props.enableSlimUnitToggle?n.createElement($,{onIntersectionViewport:(e,t)=>{if(!e||this.state.isSubscribeClicked)return;t();const o={type:"impression",newsletter_id:String(u),newsletter_title:d,cadence:E,subject:I};N(o)},observerOptions:{rootMargin:"0px"},className:"connected-newsletter-viewport"},n.createElement(v,{hasAlternateNewsletterStyle:p,...this.props,dangerousDek:s,dangerousHed:d,dangerousSuccessHed:M||m,hasSubscribed:t,onToggleChecked:this.onSubmitHandler})):n.createElement(A,{newsletterId:u,hasAlternateNewsletterStyle:p,...B,customInvalidityMessages:P,dangerousDek:t?c||i.formatMessage(l.successDek):s,dangerousHed:t?m||i.formatMessage(l.successHed):R,errors:e?[{text:"",messages:[`${e}`]}]:void 0,hasSubscribed:t,isSubmitDisabled:this.state.isRequestInflight,onFocusHandler:this.onFocusHandler,onSubmitHandler:L,recaptchaCallback:this.recaptchaCallback,recaptchaSiteKey:C,setBeaconPostSubmitRenderMarks:this.setBeaconPostSubmitRenderMarks,sourceCode:I,frequencyBadge:E},H))}}M.propTypes={...y.propTypes,checkedMarketing:i.object,dangerousSuccessDek:i.string,dangerousSuccessHed:i.string,formFields:i.array,hasAlternateNewsletterStyle:i.bool,intl:i.object,isArticlePage:i.bool,marketingPermissions:i.func,newsletterId:i.oneOfType([i.number,i.string]).isRequired,newsletterType:i.string,onSuccessHandler:i.func,position:i.string,provider:i.string,recaptchaSiteKey:i.string,showDangerousHed:i.bool,siteCode:i.string,sourceCode:i.string,textFieldLabel:i.string,textFieldName:i.string,userPlatformProxy:i.string,variationName:i.string,variations:i.shape({isSlice:i.oneOf([!0,!1]),slicePosition:i.oneOf(["top","bottom","inline"])}),xClientID:i.string},M.defaultProps={formFields:[],hasAlternateNewsletterStyle:!1,isArticlePage:!1,showDangerousHed:!0,textFieldName:"email",variations:{isSlice:!1,slicePosition:"inline"}},M.displayName="ConnectedNewsletterSubscribeForm",e.exports=s(d(M,{keysToSpread:["userPlatform","user"]}))},577:(e,t,o)=>{const{asConfiguredComponent:i}=o(12892),n=o(53167);e.exports=i(n,"ConnectedNewsletterSubscribeForm")},75874:(e,t,o)=>{const i=o(96540),{googleAnalytics:n}=o(90090),{connector:a}=o(57744),r=o(577),{getNewsletterSubscriptions:s}=o(29727),l=o(3990),{trackNewsletterEvent:d}=o(14307);class c extends i.Component{constructor(e){super(e),this.fetchNewsletterSubscriptions=async e=>{try{const t=await s(e);if(200===t.status)return t.newsletterSubscriptions&&t.newsletterSubscriptions.data}catch(e){console.log(e)}return{}},this.state={}}async componentDidMount(){let e,t;const o=this.props.newsletters&&this.props.newsletters.map((e=>e.newsletterId))||[];document&&(e="nl"===new URLSearchParams(document.location.search).get("utm_source"));const{user:i,userPlatform:a}=this.props,{userPlatformProxy:r,xClientID:s}=a||{};if(i.isAuthenticated){const e={amgUUID:i.amguuid,newsletterIds:o,userPlatformProxy:r,xClientID:s,provider:"sailthru"},n=(await this.fetchNewsletterSubscriptions(e)).filter((e=>"SUBSCRIBED"===e.attributes.status)).map((e=>e.attributes.newsletterId));t=o.find((e=>!n.includes(e)))}else t=o[0];this.props.isNewsletterSlim&&!e&&t&&n.emitGoogleTrackingEvent("newsletter-loaded-inlineslim",{newslettterId:t}),this.setState({...this.state,isSourceNewsletter:e,newsletterToShow:t})}render(){let e;const{isNewsletterSlim:t,isNewsletterAggressive:o,hasSlimAlternateStyle:n,newsletterType:a,patternType:s,showToggleForLoggedInUser:c,user:m,isArticlePage:p}=this.props;("aggressive-newsletter"===a&&o||"slim-newsletter"===a&&t)&&(e=!0);const{isSourceNewsletter:u,newsletterToShow:g}=this.state,h=this.props.newsletters&&this.props.newsletters.find((e=>e.newsletterId===g));if(u||!e||!h)return null;const{newsletterId:b,dangerousHed:y="",frequencyBadge:f="",sourceCode:w=""}=h;return i.createElement(l,{onIntersectionViewport:(e,t)=>{if(!e)return;t();const o={type:"impression",newsletter_id:String(b),newsletter_title:y,cadence:f,subject:w};d(o)},observerOptions:{rootMargin:"0px"},className:"content-footer-newsletter-viewport"},i.createElement(r,{...h,enableSlimUnitToggle:c&&m?.isAuthenticated&&m?.email,hasSlimAlternateStyle:n,newsletterType:a,patternType:s,userEmail:m?.isAuthenticated&&m?.email,isArticlePage:p}))}}c.propTypes=r.propTypes,c.defaultProps=r.defaultProps,c.displayName="SlimNewsletterWrapper",e.exports=a(c,{keysToPluck:["user","userPlatform"]})},72159:(e,t,o)=>{const i=o(75874),{asConfiguredComponent:n}=o(12892);e.exports=n(i,"SlimNewsletterWrapper")},44989:(e,t,o)=>{const i=o(3442);t.A=(0,i.defineMessages)({errorMessage:{id:"ConnectedNewsletterSubscribeForm.ErrorMessage",defaultMessage:"Subscription failed:",description:"ConnectedNewsletterSubscribeForm component error message"},successDek:{id:"ConnectedNewsletterSubscribeForm.SuccessDek",defaultMessage:"You've successfully subscribed to our newsletter....",description:"ConnectedNewsletterSubscribeForm component success dek"},successHed:{id:"ConnectedNewsletterSubscribeForm.SuccessHed",defaultMessage:"You're all set...",description:"ConnectedNewsletterSubscribeForm component success hed"},typeMismatchMessage:{id:"ConnectedNewsletterSubscribeForm.TypeMismatchMessage",defaultMessage:"Invalid email. Double check and try again.",description:"ConnectedNewsletterSubscribeForm component type mismatch message"},badResponse:{id:"ConnectedNewsletterSubscribeForm.BadResponse",defaultMessage:"Bad response for signup newsletter",description:"ConnectedNewsletterSubscribeForm component bad response message for signup newsletter"}})},53167:(e,t,o)=>{const{asVariation:i}=o(81372),n=o(55235);n.SliceInline=i(n,"SliceInline",{isSlice:!0,slicePosition:"inline",variationDisplayName:"Newsletter Slice Inline"}),n.SliceTop=i(n,"SliceTop",{isSlice:!0,slicePosition:"top",variationDisplayName:"Newsletter Slice Top"}),n.SliceBottom=i(n,"SliceBottom",{isSlice:!0,slicePosition:"bottom",variationDisplayName:"Newsletter Slice Bottom"}),e.exports=n},17685:(e,t,o)=>{const i=o(5556),n=o(96540),a=o(66657),{Disclaimer:r}=o(74307),{trackComponent:s}=o(92716),l=({isVisible:e,additionalText:t,componentWrapper:o})=>{const i=o;return n.useEffect((()=>{s("ContentFooterAdditionalText")}),[]),n.createElement(n.Fragment,null,e&&t&&n.createElement(a,null,n.createElement(i,null,n.createElement(r,{disclaimerHtml:t,className:"grid-layout__content"}))))};l.propTypes={additionalText:i.string,componentWrapper:i.elementType,isVisible:i.bool},l.defaultProps={isVisible:!1},l.displayName="ContentFooterAdditionalText",e.exports=l},15461:(e,t,o)=>{const{asConfiguredComponent:i}=o(12892),n=o(17685);e.exports=i(n,"ContentFooterAdditionalText")},63545:(e,t,o)=>{const i=o(5556),n=o(96540),a=o(19607),r=o(48496),s=o(71284),l=o(7641),d=o(65153),c=o(15461),m=o(1802),p=o(41096),u=o(86659),g=o(63401),{PaymentGateway:h}=o(92807),b=o(66657),y=o(24901),f=o(18805),{trackComponent:w}=o(92716),{Disclaimer:C}=o(74307),v=o(3990),{trackNewsletterEvent:$}=o(14307),{ContentFooterWrapper:k,ContentFooterContributorBio:x,ContentFooterCoralComments:E,ContentFooterTagCloud:S,ContentFooterRelated:T,ContentFooterMagazineDisclaimer:N,ContentFooterBottom:I,ContentFooterNewsletterForm:B,ContentFooterSeriesNavigation:P,ContentFooterContributorSpotlightWrapper:L,ContentFooterNewsletterContentWrapper:A,OutbrainGrid:H,OutbrainGridColumn:M,ReadMoGrid:R,ReadMoGridColumn:D,TaboolaWidget:_,TaboolaWrapper:O}=o(27529),F=({canonicalUrl:e,template:t,widgetId:o})=>n.createElement(r,null,n.createElement(h,{group:"ads"},n.createElement(b,null,n.createElement(H,null,n.createElement(M,{"data-testid":"ContentFooterOutbrainGridColumn"},n.createElement(l,{widgetId:o,template:t,canonicalUrl:e}))))));F.propTypes={canonicalUrl:i.string.isRequired,template:i.string.isRequired,widgetId:i.string};const W=()=>n.createElement(b,null,n.createElement(R,null,n.createElement(D,null,n.createElement("div",{"data-testid":"ContentFooterReadMoElement",id:"readmo-12345"})))),U=e=>n.createElement(r,null,n.createElement(h,{group:"ads"},n.createElement(b,null,n.createElement(O,null,n.createElement(_,{"data-testid":"ContentFooterTaboolaWidget",taboola:e.taboola}))))),G=({ContentWrapper:e,hasWrapper:t,isArticlePage:o,isFullBleed:i,newsletter:a,palette:r})=>{const{newsletterId:s,dangerousHed:l="",frequencyBadge:d="",sourceCode:c=""}=a,m=n.createElement(B,{...a,position:"content-footer",isArticlePage:o});if(!t)return m;const p=i?u.WithMargins:e;return n.createElement(A,{isNewsletterFullBleed:i,newsletterPalette:r},n.createElement(v,{onIntersectionViewport:(e,t)=>{if(!e)return;t();const o={type:"impression",newsletter_id:String(s),newsletter_title:l,cadence:d,subject:c};$(o)},observerOptions:{rootMargin:"0px"},className:"content-footer-newsletter-viewport"},n.createElement(p,null,m)))};G.propTypes={ContentWrapper:i.elementType.isRequired,hasWrapper:i.bool,isArticlePage:i.bool,isFullBleed:i.bool,newsletter:i.shape(B.propTypes),palette:i.string},G.defaultProps={palette:"standard"};const V=({channelMap:e,className:t,consumerMarketing:o,ContentWrapper:i,contributors:l,contributorSpotlight:m,coralComments:u,isNarrow:v,isNewsletterFullBleed:$,isAdRail:B,licensedPartnerLink:A,linkList:H,hasFullBleedRecircBackground:M,hasNewsletterWithoutWrapper:R,hasTopSpacingFooterRelated:D,showWriterBio:_,hideContentFooterAd:O,hideContributorBio:V,showContributorSpotlight:j,showContributor:z,hideRecircList:q,isLinkStackEnabled:K,magazineDisclaimer:Y,newsletter:J,newsletterPalette:X,outbrain:Q,pageBackgroundTheme:Z,related:ee,recircRelated:te,relatedVideo:oe,shouldUseRelatedVideoOverInterlude_variation:ie,showAdBelowNewsletter:ne,showNewsletter:ae,signageConfig:re,taboola:se,tagCloud:le,shouldReplaceOutbrainWithVMG:de,showHotelRecirc:ce,showRecirc:me,savingsUnitedCoupons:pe,shouldDisplaySavingsUnitedCoupons:ue,shouldEnableFullArticleInverted:ge,shouldReplaceOutbrainWithSavingsUnitedCoupons:he,shouldShowSeriesNavigationInFooter:be,dividerColor:ye,recircListElements:fe,sponsoredProps:we,hasDynamicDisclaimer:Ce,currentPage:ve})=>(n.useEffect((()=>{w("ContentFooter")}),[]),n.createElement(k,{isNarrow:v,className:t},!!we&&Ce&&n.createElement(i,null,n.createElement(C,{sponsorName:we.sponsorName,isSponsored:!!we})),Y&&Y.issueDate&&n.createElement(i,null,n.createElement(N,{...Y,"data-testid":"ContentFooterMagazineDisclaimer"})),K&&H&&n.createElement(b,null,n.createElement(i,null,n.createElement(g,{...H,dividerColor:ye}))),!j&&z&&n.createElement(f,{showWriterBio:_,hideContributorBio:V,componentWrapper:i,contributors:l,dividerColor:ye,tagCloud:le}),j&&n.createElement(L,{isAdRail:B},n.createElement(p,{...m})),u?.enableComments&&n.createElement(b,{bottomSpacing:2,topSpacing:2},n.createElement(E,{coralHostName:u.coralHostName,componentWrapper:i})),ie&&n.createElement(y,{...oe,componentWrapper:i}),A&&!j&&n.createElement(b,null,n.createElement(i,null,n.createElement(x,{dangerousBio:A.dangerousDek,photo:A.photo}))),n.createElement(c,{componentWrapper:i}),le&&n.createElement(b,null,n.createElement(i,null,n.createElement(S,{hasBorderTop:!1,tags:le.tags,dividerColor:ye,"data-testid":"ContentFooterTagCloud"}))),ce&&fe,me&&fe,n.createElement(I,{"data-testid":"ContentFooterBottom"},J&&ae&&n.createElement(G,{ContentWrapper:i,hasWrapper:!R,isFullBleed:$,newsletter:J,palette:X,isArticlePage:"article"===ve}),n.createElement("div",{className:"content-bottom-anchor"}),ne&&n.createElement(b,null,n.createElement(h,{group:"ads"},n.createElement(a,{position:"mid-content","data-testid":"AdBelowNewsletter",shouldHoldSpace:!0,shouldDisplayLabel:!0}))),o&&n.createElement(h,{group:"consumer-marketing"},n.createElement(s,{...o})),be&&n.createElement(P,{className:"article__series-navigation",pageBackgroundTheme:Z,dividerColor:ye}),de&&Q&&Q.shouldDisplayAboveRecircList&&n.createElement(W,null),!he&&!de&&Q&&Q.shouldDisplayAboveRecircList&&n.createElement(F,{canonicalUrl:Q.canonicalUrl,template:Q.template,widgetId:Q.widgetId}),!q&&n.createElement(r,null,n.createElement(T,{categoriesMap:le?.tags,channelMap:e,related:ee,recircRelated:te,signageConfig:re,hasFullBleedRecircBackground:M,hasTopSpacingFooterRelated:D,dividerColor:ye,shouldEnableFullArticleInverted:ge})),se&&n.createElement(U,{taboola:se}),de&&Q&&!Q.shouldDisplayAboveRecircList&&n.createElement(W,null),!he&&!de&&Q&&!Q.shouldDisplayAboveRecircList&&n.createElement(F,{canonicalUrl:Q.canonicalUrl,template:Q.template,widgetId:Q.widgetId}),(he||ue)&&pe.length>=1&&n.createElement(d,{items:pe,dividerColor:ye}),!O&&n.createElement(b,null,n.createElement(h,{group:"ads"},n.createElement(a,{position:"footer",shouldHoldSpace:!0}))))));V.propTypes={channelMap:i.object,className:i.string,consumerMarketing:i.shape(s.propTypes),ContentWrapper:i.elementType.isRequired,contributors:i.oneOfType([i.shape({author:i.shape({items:i.arrayOf(i.shape(m.propTypes.contributors))})}),i.shape({writer:i.shape({items:i.arrayOf(i.shape(m.propTypes.contributors))})})]),contributorSpotlight:i.object,coralComments:i.shape({enableComments:i.bool,coralHostName:i.string}),currentPage:i.string,dividerColor:i.string,hasDynamicDisclaimer:i.bool,hasFullBleedRecircBackground:i.bool,hasNewsletterWithoutWrapper:i.bool,hasTopSpacingFooterRelated:i.bool,hideContentFooterAd:i.bool,hideContributorBio:i.bool,hideRecircList:i.bool,isAdRail:i.bool,isLinkStackEnabled:i.bool,isNarrow:i.bool,isNewsletterFullBleed:i.bool,licensedPartnerLink:i.object,linkList:i.object,magazineDisclaimer:i.shape({issueDate:i.string.isRequired,issueLink:i.string.isRequired,originalHed:i.string}),newsletter:i.shape(B.propTypes),newsletterPalette:i.string,outbrain:i.shape({canonicalUrl:i.string.isRequired,shouldDisplayAboveRecircList:i.bool,template:i.string.isRequired,widgetId:i.string}),pageBackgroundTheme:i.string,recircListElements:i.array,recircRelated:i.array,related:i.array,relatedVideo:i.shape({brand:i.string,related:i.any,useRelatedVideo:i.bool,showRelatedVideo:i.bool}),savingsUnitedCoupons:i.array,shouldDisplaySavingsUnitedCoupons:i.bool,shouldEnableFullArticleInverted:i.bool,shouldReplaceOutbrainWithSavingsUnitedCoupons:i.bool,shouldReplaceOutbrainWithVMG:i.bool,shouldShowSeriesNavigationInFooter:i.bool,shouldUseRelatedVideoOverInterlude_variation:i.bool,showAdBelowNewsletter:i.bool,showContributor:i.bool,showContributorSpotlight:i.bool,showHotelRecirc:i.bool,showNewsletter:i.bool,showRecirc:i.bool,showWriterBio:i.bool,signageConfig:i.object,sponsoredProps:i.object,taboola:i.shape({publisherId:i.string}),tagCloud:i.shape({tags:i.arrayOf(i.shape({tag:i.string.isRequired,url:i.string}))})},V.defaultProps={currentPage:"",hasTopSpacingFooterRelated:!1,hideContentFooterAd:!1,newsletterPalette:"standard",shouldDisplaySavingsUnitedCoupons:!1,shouldReplaceOutbrainWithSavingsUnitedCoupons:!1,shouldReplaceOutbrainWithVMG:!1,shouldUseRelatedVideoOverInterlude_variation:!1,showAdBelowNewsletter:!1,showContributor:!0,showHotelRecirc:!1},V.displayName="ContentFooter",e.exports=V},24901:(e,t,o)=>{const i=o(5556),n=o(96540),{useIntl:a}=o(3442),{asConfiguredComponent:r}=o(12892),s=o(52579).A,{ContentFooterRelatedVideo:l,ContentFooterRelatedVideoHeader:d,ContentFooterRelatedPlayer:c,ContentFooterRelatedVideoTitle:m,ContentFooterRelatedVideoDek:p}=o(27529),u=({componentWrapper:e,headerText:t,related:o,showRelatedVideo:i})=>{const r=o&&o.scriptEmbedUrl,{formatMessage:u}=a();return i&&r?n.createElement(e,null,n.createElement(l,null,n.createElement(d,{"data-testid":"ContentFooterRelatedVideoHeader"},t||u(s.headerText)),n.createElement(c,{scriptUrl:r}),n.createElement(m,null,o.title),n.createElement(p,null,o.dek))):null};u.defaultProps={related:{},showRelatedVideo:!1},u.propTypes={componentWrapper:i.elementType.isRequired,headerText:i.string,related:i.shape({dek:i.string,scriptEmbedUrl:i.string,title:i.string}),showRelatedVideo:i.bool},u.displayName="RelatedVideo",e.exports=r(u,"RelatedVideo")},18805:(e,t,o)=>{const i=o(5556),n=o(96540),a=o(66657),r=o(1802),s=({componentWrapper:e,contributors:t,tagCloud:o,showWriterBio:i,dividerColor:s,hideContributorBio:l})=>{const d=i?"writer":"author";return!l&&t?.[d]?.items?n.createElement(a,null,n.createElement(e,null,n.createElement(r,{...o&&{shouldHideBottomLine:!0},contributors:t[d].items,dividerColor:s}))):null};s.propTypes={componentWrapper:i.elementType.isRequired,contributors:i.oneOfType([i.shape({author:i.shape({items:i.arrayOf(i.shape(r.propTypes.contributors))})}),i.shape({writer:i.shape({items:i.arrayOf(i.shape(r.propTypes.contributors))})})]),dividerColor:i.string,hideContributorBio:i.bool,showWriterBio:i.bool,tagCloud:i.shape({tags:i.arrayOf(i.shape({tag:i.string.isRequired,url:i.string}))})},e.exports=s},61127:(e,t,o)=>{const{asConfiguredComponent:i}=o(12892),n=o(63545);e.exports=i(n,"ContentFooter")},27529:(e,t,o)=>{const{css:i,default:n}=o(75999),{applyGridSpacing:a,cssVariablesGrid:r}=o(1123),s=o(65920),l=o(67404),d=o(6494),c=o(10281),m=o(24010),p=o(577),u=o(59098),g=o(59351),{BREAKPOINTS:h}=o(96472),{ContributorSpotlightInnerContainer:b,ContributorSpotlightContainer:y,ContributorSpotlightSummaryGrid:f}=o(5676),{ContributorSpotlightMainSectionGrid:w}=o(12378),{FeaturedStoriesGrid:C,FeaturedStoriesSectionTitle:v}=o(30259),{FeaturedStoriesCarousel:$}=o(74898),{SummaryCarouselRow:k}=o(34751),{ContributorGrid:x}=o(24283),{ResponsiveImageContainer:E}=o(7228),{ToutWrapper:S}=o(15956),{GridWrapper:T,GridItem:N}=o(40653),{BaseText:I}=o(76955),{calculateSpacing:B,getColorToken:P,getTypographyStyles:L,minScreen:A,minMaxScreen:H,styledProperty:M}=o(26865),{universalGridCore:R}=o(89085),D=o(78118),_=n(p).withConfig({displayName:"ContentFooterNewsletterForm"})``,O=n.div.withConfig({displayName:"ContentFooterContributorSpotlightWrapper"})`
  ${R()}
  ${a("padding")}
  ${N} {
    :nth-of-type(1) {
      grid-column: 2 / span 6;
    }

    :nth-of-type(2) {
      grid-column: 2 / span 6;
    }
  }
  ${w} {
    display: block;
  }
  ${x} {
    border-top: ${B(.125)} solid;
    border-bottom: ${B(.125)} solid
      ${P("colors.foundation.menu.dividers")};
    padding: ${B(4)} 0 ${B(2)} 0;
  }
  ${C} {
    border-bottom: ${B(.125)} solid;
    padding: 0 0 ${B(4)} 0;
  }
  ${b} {
    border-bottom: none;
  }
  ${y} {
    grid-column: 1 / -1;
    padding-right: 0;
    padding-left: 0;

    ${({isAdRail:e})=>!e&&`\n      ${A(h.md)} {\n        grid-column: 3 / span 8;\n      }`}

    ${({isAdRail:e})=>e&&`\n      ${A(h.lg)} {\n              grid-column: 2 / span 6;\n            }`}
  }
  ${f} {
    padding-bottom: 0;
  }
  ${v} {
    margin-top: ${B(2)};
    ${A(h.lg)} {
      margin-top: 0;
    }
  }
  ${$} {
    margin-bottom: 0;
    border-bottom: ${B(.125)} solid;
    padding-bottom: ${B(2)};
  }
  ${k} {
    padding-bottom: 0;
  }
  ${S} {
    ${A(h.lg)} {
      margin-top: ${B(4)};
      border-top: none;
      padding-top: 0;
    }
  }
`,F=n.div.withConfig({displayName:"ContentFooterBottom"})`
  .newsletter-subscribe-form {
    padding: ${B(6)} ${B(4)};

    ${A(h.md)} {
      padding: ${B(8)} ${B(4)};
    }
  }
`,W=n(m).withConfig({displayName:"ContentFooterMagazineDisclaimer"})`
  ${({theme:e})=>L(e,"typography.definitions.consumptionEditorial.description-embed")}
  margin: ${B(-1)} 0 ${B(4)} 0;
  color: ${P("colors.consumption.body.standard.body")};

  a:hover,
  a:link,
  a:visited {
    text-decoration: underline;
    color: ${P("colors.consumption.body.standard.body")};
  }
`,U=i`
  margin-top: ${B(6)};
  ${A(h.md)} {
    margin-top: ${B(8)};
  }
`,G=n(c).withConfig({displayName:"ContentFooterRelated"})`
  ${M("hasFullBleedRecircBackground",!0,`\n      background-color: ${P("discovery.lead.secondary.background")};\n    `)}
  ${({hasTopSpacingFooterRelated:e})=>e&&U}
  .recirc-list--high-density {
    ${H("0px",h.md)} {
      margin-top: ${B(2)};
    }
  }

  .rubric.summary-item__rubric a.rubric__link {
    text-decoration: none;
  }
`,V=n.div.withConfig({displayName:"ContentFooterRelatedVideo"})`
  border-top: 2px solid ${P("colors.discovery.body.white.divider")};
  border-bottom: 2px solid
    ${P("colors.discovery.body.white.divider")};
  padding: ${B(2)} 0;
`,j=n(I).withConfig({displayName:"ContentFooterRelatedVideoHeader"})`
  ${({theme:e})=>L(e,"typography.definitions.discovery.subhed-section-tertiary")};
  color: ${P("colors.discovery.body.white.heading")};
`,z=n(u).withConfig({displayName:"ContentFooterRelatedPlayer"})`
  margin: ${B(2)} 0;
`,q=n(I).withConfig({displayName:"ContentFooterRelatedVideoTitle"})`
  ${({theme:e})=>L(e,"typography.definitions.discovery.hed-bulletin-primary")};
  color: ${P("colors.discovery.body.white.heading")};
`,K=n(I).withConfig({displayName:"ContentFooterRelatedVideoDek"})`
  ${({theme:e})=>L(e,"typography.definitions.discovery.description-core")};
  margin-top: ${B(1)};
  color: ${P("colors.discovery.body.white.description")};
`,Y=n.div.withConfig({displayName:"OutbrainGrid"})`
  ${r()}
  ${a("padding")}

  display: grid;
  grid-template-columns: repeat(4, 1fr);
  column-gap: var(--grid-gap);
  margin: 0 auto;
  width: 100%;
  max-width: none;
  row-gap: var(--grid-gap);

  ${A(h.md)} {
    grid-template-columns: repeat(12, 1fr);
  }
`,J=n.div.withConfig({displayName:"OutbrainGridColumn"})`
  grid-column: 1 / span 4;

  ${A(h.md)} {
    grid-column: 3 / span 8;
  }
`,X=n(l).withConfig({displayName:"ContentFooterCoralComments"})`
  grid-column: 1 / span 4;

  ${A(h.md)} {
    grid-column: 3 / span 8;
  }
`,Q=n(d).withConfig({displayName:"ContentFooterTagCloud"})`
  grid-column: 1 / span 4;

  ${A(h.md)} {
    grid-column: 3 / span 8;
  }
`,Z=n(s).withConfig({displayName:"ContentFooterContributorBio"})`
  .contributor-bio__content {
    color: ${P("colors.consumption.body.standard.body-deemphasized")};
  }

  .contributor-bio__responsive-image {
    margin-right: ${B(3)};

    .responsive-image,
    ${E} {
      all: initial;
      max-width: 90px;
    }
  }
`,ee=n.div.withConfig({displayName:"TaboolaWrapper"})`
  ${r()}
  ${a("padding")}

  margin: 0 auto;
  width: 100%;
  max-width: ${h.xxl};
`,te=n(g).withConfig({displayName:"TaboolaWidget"})`
  --grid-margin: 1.5rem;
  margin: 0 auto;
  padding: 0 calc(1 * var(--grid-margin));
  max-width: 728px;
`,oe=n.div.withConfig({displayName:"ReadMoGrid"})`
  ${r()}
  ${a("padding")}

  display: grid;
  grid-template-columns: repeat(4, 1fr);
  column-gap: var(--grid-gap);
  margin: 0 auto;
  width: 100%;
  max-width: none;
  row-gap: var(--grid-gap);

  ${A(h.md)} {
    grid-template-columns: repeat(12, 1fr);
  }
`,ie=n.div.withConfig({displayName:"ReadMoGridColumn"})`
  grid-column: 1 / span 4;

  ${A(h.md)} {
    grid-column: 3 / span 8;
  }
`,ne=n.div.withConfig({displayName:"ContentFooterNewsletterContentWrapper"})`
  ${({isNewsletterFullBleed:e})=>e&&i`
      &:first-child {
        background: ${P("colors.consumption.lead.standard.background")};

        .newsletter-subscribe-form {
          grid-column: 1 / -1;
          ${A(h.md)} {
            grid-column: 3 / span 8;
          }
          ${A(h.lg)} {
            grid-column: 4 / span 6;
          }
        }
      }
    `}

  ${({isNewsletterFullBleed:e,newsletterPalette:t})=>e&&"inverted"===t&&i`
      &:first-child {
        background-color: ${P("colors.foundation.footer.bg")};
      }
    `}

  ${T}

 > :not(.grid-layout__content) {
    display: contents;
  }
`,ae=n.div.withConfig({displayName:"ContentFooterWrapper"})`
  @media print {
    .content-footer__bottom {
      display: none;
    }

    .content-footer {
      .grid {
        display: block;
      }
    }
  }

  ${_}.newsletter-slice {
    /* help with spacing around the newsletter slice in content footer */
    margin-top: ${B(5)};
    margin-bottom: ${B(-5)};
  }

  &.content-footer--mobile-truncated {
    ${_} {
      display: none;
    }
  }

  .contributors,
  .linkstack,
  ${V},
    ${W},
    ${_} {
    grid-column: 1 / -1;

    ${A(h.md)} {
      grid-column: 3 / span 8;

      &.grid--item.grid-columns--start-2-end-10 {
        grid-column-end: 10;
        grid-column-start: 2;
      }
    }
  }

  ${({isNarrow:e})=>e&&`\n      .contributors,\n      .linkstack,\n      ${V},\n      ${W},\n      ${_},\n      ${J},\n      ${ie},\n      ${Q} {\n        ${A(h.md)} {\n          grid-column: 4 / span 6;\n        }\n      }\n  `}
`,re=n.div.withConfig({displayName:"ContentWrapperMarginGrid"})`
  ${R()}
`,se=n(D).withConfig({displayName:"ContentFooterSeriesNavigation"})`
  padding-top: ${B(6)};
`;e.exports={ContentFooterWrapper:ae,ContentFooterRelatedVideo:V,ContentFooterContributorBio:Z,ContentFooterCoralComments:X,ContentFooterTagCloud:Q,ContentFooterRelated:G,ContentFooterMagazineDisclaimer:W,ContentFooterBottom:F,ContentFooterNewsletterForm:_,ContentFooterRelatedVideoHeader:j,ContentFooterRelatedPlayer:z,ContentFooterRelatedVideoTitle:q,ContentFooterContributorSpotlightWrapper:O,ContentFooterRelatedVideoDek:K,ContentFooterNewsletterContentWrapper:ne,OutbrainGrid:Y,OutbrainGridColumn:J,ReadMoGrid:oe,ReadMoGridColumn:ie,TaboolaWidget:te,TaboolaWrapper:ee,ContentWrapperGrid:re,ContentFooterSeriesNavigation:se}},52579:(e,t,o)=>{const i=o(3442);t.A=(0,i.defineMessages)({headerText:{id:"RelatedVideo.HeaderText",defaultMessage:"Featured Video",description:"Title preceding related video embed",isConfigurable:!0}})},90072:(e,t,o)=>{Object.defineProperty(t,"__esModule",{value:!0}),t.transformLegacySources=t.useNativeShare=void 0;const i=o(96540),n=o(52009),a=new Set(["photo","cartoon"]),{isDesktopBrowser:r}=o(72362);t.useNativeShare=(e,t)=>{const[o,n]=(0,i.useState)(!1),[a,s]=(0,i.useState)("");return(0,i.useEffect)((()=>{if(e&&navigator?.share){const{protocol:e,host:o,pathname:i,search:a}=window.location;s(`${e}//${o}${i}${a}`),r()&&!t||n(!0)}}),[e,t]),{showNativeShareButton:o,pageUrl:a}},t.transformLegacySources=e=>{const t={...e};return a.has(e.contentType)&&!e.segmentedSources&&e.sources&&(t.segmentedSources=(0,n.mapSourcesToSegmentedSources)(e.sources)),t}},11269:(e,t,o)=>{const i=o(5556),n=o(96540),{useIntl:a}=o(3442),r=o(20464),{connector:s}=o(57744),{trackComponent:l}=o(92716),d=o(85837).A,{ContributorHeaderWrapper:c,ContributorGrid:m,ContributorAvatarImage:p,ContributorAvatarImageWrapper:u,ContributorHeaderContent:g,ContributorHeaderName:h,ContributorHeaderTitle:b,ContributorHeaderShortBio:y,ContributorHeaderBio:f,ContributorHeaderBioClamp:w,ContributorHeaderSocialIcons:C,ContributorHeaderSeeMoreLink:v,ContributorDenseHeaderWrapper:$,ContributorNameAndTitleWrapper:k,ContributorLogo:x}=o(24283),E=({avatarImageShape:e,clampBreakpoint:t,contributorBioAlignment:o,contributorHedMaxLines:i,contributorHedMaxLinesOnMobile:s,dangerousBio:E,dangerousShortBio:S,descriptionToken:T,featureFlags:{enableFictionContributor:N},hasAvatarImageBackground:I,hasSmallAvatar:B,clampReadLessText:P,clampReadMoreText:L,image:A,ledeAlignment:H,name:M,fallbackBioSuffix:R,shouldHideTitle:D,shouldRemoveNameMargin:_,showSocialIcons:O,socialIconsProps:F,socialIconType:W,title:U,url:G,className:V,shouldApplyMaxWidth:j,hasLeftAlignedHeader:z,hasPaddingTop:q,showSeeMoreLink:K,variations:{isFeaturedAuthor:Y,isDenseHeader:J},externalLinkData:X,hasBorders:Q})=>{n.useEffect((()=>{l("ContributorHeader")}),[]);const{formatMessage:Z}=a(),ee=`${Z(d.seeMoreContributorLink)} ${M} `,te=E||(R?`${M} ${R}`:"");let oe=n.createElement(f,{"data-testid":"ContributorHeaderBio",dangerouslySetInnerHTML:{__html:te},isFeaturedAuthor:Y,isDenseHeader:J,enableFictionContributor:N,contributorBioAlignment:o,descriptionToken:T});const ie=n.createElement(n.Fragment,null,M&&n.createElement(h,{"data-testid":"ContributorHeaderName",shouldRemoveNameMargin:_,isDenseHeader:J},M),U&&!D&&n.createElement(b,{isDenseHeader:J},U)),ne=n.createElement($,{isImage:A},A&&n.createElement(x,{...A}),n.createElement(k,{isDenseHeader:J},ie));return i>0&&(oe=n.createElement(w,{lines:i,clampReadMoreText:L,clampReadLessText:P,contributorBioAlignment:o,isCollapsible:!0,enableFictionContributor:N,breakpoint:t,linesInMobile:s},oe)),n.createElement(c,{className:V,enableFictionContributor:N},n.createElement(m,{shouldApplyMaxWidth:j,hasLeftAlignedHeader:z,hasPaddingTop:q},A&&!J&&n.createElement(u,{ledeAlignment:H,hasAvatarImageBackground:I,hasLeftAlignedHeader:z},n.createElement(p,{...A,avatarImageShape:e,hasSmallAvatar:B})),n.createElement(g,{ledeAlignment:H,isContributorImageEmpty:!A,isFeaturedAuthor:Y,hasLeftAlignedHeader:z,hasBorders:Q},J?ne:ie,S&&n.createElement(y,{"data-testid":"ContributorHeaderShortBio",dangerouslySetInnerHTML:{__html:S}}),te&&oe,O&&F&&n.createElement(C,{...F,variations:{theme:W}}),K&&n.createElement(v,{href:G},ee,"»"),J&&X&&n.createElement(r,{...X}))))};E.propTypes={avatarImageShape:i.oneOf(["round","rectangle"]),clampBreakpoint:i.string,clampReadLessText:i.string,clampReadMoreText:i.string,className:i.string,contributorBioAlignment:i.oneOf(["center","default","left","right"]),contributorHedMaxLines:i.number,contributorHedMaxLinesOnMobile:i.number,dangerousBio:i.string,dangerousShortBio:i.string,descriptionToken:i.string,externalLinkData:i.object,fallbackBioSuffix:i.string,featureFlags:i.object,hasAvatarImageBackground:i.bool,hasBorders:i.bool,hasLeftAlignedHeader:i.bool,hasPaddingTop:i.bool,hasSmallAvatar:i.bool,image:i.object,ledeAlignment:i.oneOf(["center","default"]),name:i.string.isRequired,shouldApplyMaxWidth:i.bool,shouldHideTitle:i.bool,shouldRemoveNameMargin:i.bool,showSeeMoreLink:i.bool,showSocialIcons:i.bool,socialIconsProps:i.object,socialIconType:i.oneOf(["footer","has-background","circular","overlay","standard"]),title:i.string,url:i.string,variations:i.shape({isFeaturedAuthor:i.bool,isDenseHeader:i.bool})},E.defaultProps={avatarImageShape:"rectangle",clampBreakpoint:"xxl",contributorBioAlignment:"default",contributorHedMaxLines:0,contributorHedMaxLinesOnMobile:0,hasAvatarImageBackground:!1,hasBorders:!1,hasLeftAlignedHeader:!1,hasPaddingTop:!0,hasSmallAvatar:!1,ledeAlignment:"default",shouldApplyMaxWidth:!1,shouldHideTitle:!1,shouldRemoveNameMargin:!1,showSocialIcons:!0,socialIconType:"standard",url:"",variations:{isFeaturedAuthor:!1,isDenseHeader:!1}},E.displayName="ContributorHeader",e.exports=s(E,{keysToPluck:["featureFlags"]})},24283:(e,t,o)=>{const{css:i,default:n}=o(75999),{BREAKPOINTS:a}=o(96472),{roundImageBase:r}=o(52027),{applyGridSpacing:s,cssVariablesGrid:l}=o(1123),{calculateSpacing:d,getColorStyles:c,getColorToken:m,getTypographyStyles:p,getLinkStyles:u,minScreen:g}=o(26865),{BaseText:h}=o(76955),{BaseLink:b}=o(60881),y=o(73275),f=o(35676),{SocialIconExternalLink:w,SocialIconsList:C}=o(51e3),v=o(48286),{ButtonLabel:$}=o(18974),{ToutHed:k,ToutDek:x}=o(15956),E="126px",S="200px",T=n(h).withConfig({displayName:"ContributorHeaderName"})`
  ${({isDenseHeader:e,theme:t})=>p(t,e?"typography.definitions.discovery.hed-break-out":"typography.definitions.discovery.page-hed-subsection")};

  margin-top: 0;
  margin-bottom: ${d(1)};

  ${({shouldRemoveNameMargin:e})=>e&&"margin: 0;"}
  color: ${({theme:e})=>m(e,"colors.discovery.lead.secondary.hed")};
`;T.defaultProps={as:"h1"};const N=n(h).withConfig({displayName:"ContributorHeaderTitle"})`
  margin-top: 0;
  margin-bottom: ${d(3)};

  ${({isDenseHeader:e,theme:t})=>e?`\n      color: ${m(t,"colors.discovery.lead.secondary.description")};/* 1 */\n      margin-bottom: 0px;\n      `:`\n     color:${m(t,"colors.discovery.lead.secondary.accent")}; /* 1 */\n    `}
  ${({theme:e})=>p(e,"typography.definitions.globalEditorial.accreditation-feature")};
`;N.defaultProps={as:"h2"};const I=n.div.withConfig({displayName:"ContributorHeaderBio"})`
  ${i`
  ${({enableFictionContributor:e,isDenseHeader:t,isFeaturedAuthor:o,theme:n})=>e||o||t?i`
          ${p(n,"typography.definitions.discovery.description-feature")}
        `:i`
          ${p(n,"typography.definitions.discovery.description-page")}
        `}
`};

  ${({contributorBioAlignment:e})=>"default"!==e&&`text-align: ${e};`}

  margin-top: 0;
  margin-bottom: 1rem;

  ${({theme:e,descriptionToken:t="colors.discovery.lead.secondary.description"})=>c(e,"color",t)};

  ${({isDenseHeader:e,theme:t})=>!e&&`\n  a {\n    ${u(t,"colors.discovery.lead.secondary.link","colors.discovery.lead.secondary.link-hover")}\n  }`}

  ${({isFeaturedAuthor:e})=>e&&`\n    > p {\n      margin-top: ${d(2)};\n      margin-bottom: ${d(2)};\n    }\n  `}
  ${({isDenseHeader:e,theme:t})=>e&&`\n  margin-bottom: 0;\n  margin-top:${d(2)};\n\n  > p {\n    margin-bottom: 0px;\n  }\n  a {\n    ${u(t,"colors.discovery.body.light.accent","colors.discovery.lead.secondary.link-hover","global")}\n  }\n  \n`}
`,B=n.div.withConfig({displayName:"ContributorHeaderShortBio"})`
  margin-top: 0;
  margin-bottom: 1rem;
  color: ${({theme:e})=>m(e,"colors.discovery.lead.secondary.description")};
  ${({theme:e})=>p(e,"typography.definitions.consumptionEditorial.body-core")}; /* 1 */
  a {
    ${({theme:e})=>u(e,"colors.consumption.body.standard.link",null)}
  }

  a + a {
    margin-left: 1rem; /* 2 */
    border-left: 1px solid;
    padding-left: 1rem;
  }
`,P=n.div.withConfig({displayName:"ContributorDenseHeaderWrapper"})`
  display: grid;
  ${({isImage:e})=>e?i`
        grid-template-columns: ${d(10.5)} auto;
      `:i`
      grid-template-columns: auto auto;
    `}
`,L=n.div.withConfig({displayName:"ContributorNameAndTitleWrapper"})`
  ${({isDenseHeader:e})=>e&&"grid-column: auto;\n      min-width: 0;"}
`,A=n(f).withConfig({displayName:"ContributorHeaderSocialIcons"})`
  .contributor-header__social-icons {
    ${C} {
      @media (min-width: ${a.md}) {
        justify-content: flex-start;
      }
    }
  }
  ${C} {
    justify-content: center;
    @media (min-width: ${a.md}) {
      justify-content: flex-start;
    }

    ${w} {
      .icon {
        path {
          fill: ${({theme:e})=>m(e,"colors.discovery.lead.secondary.link")};
        }
      }

      &:hover {
        .icon {
          path {
            fill: ${({theme:e})=>m(e,"colors.discovery.lead.secondary.link-hover")};
          }
        }
      }
    }
  }
`,H=n.div.withConfig({displayName:"ContributorGrid"})`
  ${l()}
  ${s("padding")}
  ${({hasLeftAlignedHeader:e})=>e&&"margin: 0 auto;"}
  ${({shouldApplyMaxWidth:e})=>e&&`max-width: ${a.xxl};`}
  ${({hasPaddingTop:e})=>e&&`padding-top: ${d(8)};`}             
                
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  column-gap: var(--grid-gap);
  padding-bottom: ${d(8)};
  width: 100%;
  text-align: center;
  row-gap: var(--grid-gap);

  ${g(a.md)} {
    grid-template-columns: repeat(12, 1fr);
    justify-items: auto;
    text-align: inherit;
  }
`,M=n.div.withConfig({displayName:"ContributorHeaderWrapper"})`
  ${({enableFictionContributor:e,theme:t})=>e?t&&`background: ${m(t,"colors.discovery.lead.primary.background")}`:t&&`background: ${m(t,"colors.discovery.lead.secondary.background")}`}
`,R=n.div.withConfig({displayName:"ContributorAvatarImageWrapper"})`
  grid-column: 1 / -1;
  justify-self: center;

  ${({theme:e,hasAvatarImageBackground:t})=>t?i`
          background: ${m(e,"colors.discovery.lead.secondary.background")};
          border-radius: 50%;
        `:`background: ${m(e,"colors.discovery.lead.primary.background")};`}

  ${g(a.md)} {
    align-self: start;

    ${({ledeAlignment:e})=>"center"===e?"grid-column: 5 / span 4;":"grid-column: 1 / span 3;"}

    ${({hasLeftAlignedHeader:e})=>e&&`\n        grid-column: 1 / span 3;\n        justify-self: auto;\n        min-width: ${E};\n        max-width: ${S};\n        margin-left: auto;\n        margin-right: auto;\n      `}
  }
`,D=n(y).withConfig({displayName:"ContributorAvatarImage"})`
  img {
    width: 100%;
    min-width: ${E};
    max-width: ${S};
  }

  ${({avatarImageShape:e})=>"round"===e?r("100%",E,S):""}

  ${({hasSmallAvatar:e})=>e?`width: ${E}`:""}
`,_=n(y).withConfig({displayName:"ContributorLogo"})`
  grid-column: auto;

  img {
    margin-right: ${d(2.5)};
    border-radius: 50%;
    width: ${d(8)};
    height: ${d(8)};
  }
`,O=i`
  grid-column: 1 / -1;
  text-align: center;

  ${C} {
    justify-content: center;
  }

  ${g(a.md)} {
    grid-column: 4 / span 6;

    ${({isContributorImageEmpty:e,isFeaturedAuthor:t})=>t&&e&&"\n        grid-column: 1 / span 6;\n      "}
  }
`,F=i`
  grid-column: 1 / -1;

  ${g(a.md)} {
    grid-column: 4 / span 8;

    ${({isContributorImageEmpty:e,isFeaturedAuthor:t})=>t&&e&&"\n        grid-column: 1 / span 8;\n      "}
  }

  ${g(a.lg)} {
    grid-column: 4 / span 6;

    ${({hasLeftAlignedHeader:e})=>e&&"grid-column: 4 / span 6;"}

    ${({isContributorImageEmpty:e,isFeaturedAuthor:t})=>t&&e&&"\n        grid-column: 1 / span 6;\n      "}
  }
`,W=n.div.withConfig({displayName:"ContributorHeaderContent"})`
  ${({ledeAlignment:e})=>"center"===e?O:F}
  ${({hasBorders:e,theme:t})=>e&&`\n  padding-top: ${d(4)};\n  padding-bottom: ${d(4)};\n  border-width: 1px 0;\n  border-style: solid;\n  border-bottom-style: ridge;\n  ${c(t,"border-top-color","colors.consumption.lead.standard.divider")};\n`}
${k}, ${x} {
    color: ${({theme:e})=>m(e,"colors.discovery.body.white.description")};
  }
`,U=n(v).withConfig({displayName:"ContributorHeaderBioClamp"})`
  ${({enableFictionContributor:e,breakpoint:t})=>e&&i`
      ${g(a[t])} {
        button {
          display: none;
        }
      }
    `}

  ${({contributorBioAlignment:e})=>"default"!==e&&`text-align: ${e};`}

  ${$}:hover {
    text-decoration: underline;
  }
`,G=n(b).withConfig({displayName:"ContributorHeaderSeeMoreLink"})`
  ${p("typography.definitions.globalEditorial.context-primary")}
  ${({showReadMore:e})=>e?`\n      font-size: ${d(1.5)};\n    `:""}
  display: inline-block;
`;G.defaultProps={as:"a",colorStaticLinkToken:"colors.discovery.body.light.accent",colorToken:null,linkStyle:"global",typeIdentity:"typography.definitions.discovery.description-core"},e.exports={ContributorHeaderWrapper:M,ContributorGrid:H,ContributorAvatarImage:D,ContributorAvatarImageWrapper:R,ContributorHeaderContent:W,ContributorHeaderName:T,ContributorHeaderTitle:N,ContributorHeaderShortBio:B,ContributorHeaderBio:I,ContributorHeaderBioClamp:U,ContributorHeaderSocialIcons:A,ContributorHeaderSeeMoreLink:G,ContributorDenseHeaderWrapper:P,ContributorNameAndTitleWrapper:L,ContributorLogo:_}},85837:(e,t,o)=>{const i=o(3442);t.A=(0,i.defineMessages)({seeMoreContributorLink:{id:"ContributorHeader.SeeMoreContributorLink",defaultMessage:"See More By",description:"See More article link of contributor"}})},25855:(e,t,o)=>{const{asVariation:i}=o(81372),n=o(11269);n.FeaturedAuthor=i(n,"FeaturedAuthor",{isFeaturedAuthor:!0},{clampBreakpoint:"xxxl",contributorHedMaxLines:6,contributorHedMaxLinesOnMobile:10,contributorBioAlignment:"left",shouldHideTitle:!0,showSocialIcons:!1,shouldRemoveNameMargin:!0,shouldApplyMaxWidth:!0,hasLeftAlignedHeader:!0,hasPaddingTop:!0}),n.DenseHeader=i(n,"DenseHeader",{isDenseHeader:!0},{avatarImageShape:"round",shouldHideTitle:!1,shouldRemoveNameMargin:!0,showSocialIcons:!1}),e.exports=n},7565:(e,t,o)=>{const i=o(96540),n=o(5556),{useIntl:a}=o(3442),r=o(61254).A,{FeaturedStoriesList:s,FeaturedStoriesSectionTitle:l,FeaturedStoriesGrid:d}=o(30259),c=({selectedStories:e,contributorName:t})=>{const{formatMessage:o}=a();return e&&e.length?i.createElement(d,null,i.createElement(l,{className:"FeaturedStoriesSectionTitle",dangerousHed:o(r.hedText,{contributorName:t}),hasDividerBelow:!1}),i.createElement(s,{items:e,shouldHideFinalBorder:!0,shouldHideSponsoredAd:!0,hasMarginSpacing:!0,hideRubricItemSummary:!0,hasUnderlineHed:!1,shouldHideBylines:!0,summaryItemVariation:"SideBySideThirdsImageLeftWithNoDekNoBorder",shouldUseSmallHed:!0})):null};c.propTypes={contributorName:n.string,selectedStories:n.array.isRequired},c.displayName="FeaturedStories",e.exports=c},30259:(e,t,o)=>{Object.defineProperty(t,"__esModule",{value:!0}),t.FeaturedStoriesGrid=t.FeaturedStoriesSectionTitle=t.FeaturedStoriesList=void 0;const{default:i}=o(75999),{calculateSpacing:n,getTypographyStyles:a,maxScreen:r,minScreen:s,getColorToken:l}=o(26865),{maxThresholds:d}=o(99906),{BREAKPOINTS:c}=o(96472),m=o(35864),p=o(22539),{SummaryItemWrapper:u}=o(63637),{SummaryItemBylineWrapper:g}=o(277),{SummaryItemContent:h,SummaryItemDek:b,SummaryItemAssetContainer:y}=o(68116),{SummaryItemHedBase:f}=o(36211),w=i(p).withConfig({displayName:"FeaturedStoriesList"})``;t.FeaturedStoriesList=w;const C=i.section.withConfig({displayName:"FeaturedStoriesGrid"})`
  ${r(`${d.md}px`)} {
    display: none;
  }
  ${w} {
    padding: 0;

    ${y} {
      ${s(c.md)} {
        width: ${n(15,"px")};
        height: ${n(11.25,"px")};
      }
      width: ${n(10,"px")};
      height: ${n(7.5,"px")};
    }

    ${u} {
      display: grid;
      grid-template-areas: 'image content';
      grid-template-columns: ${n(7.5)} auto;
      margin-bottom: ${n(2)};
      padding-bottom: ${n(2)};
      gap: ${n(4)};
      ${s(c.md)} {
        gap: ${n(10)};
        margin-bottom: ${n(1)};
      }

      :last-of-type {
        margin-bottom: 0;
        border-bottom: 0;
        padding-bottom: 0;
      }
    }

    ${h} {
      padding-top: 0;

      ${f} {
        ${({theme:e})=>a(e,"typography.definitions.discovery.hed-core-secondary")};
      }

      ${b} {
        margin: 0;
      }

      ${g} {
        ${({theme:e})=>a(e,"typography.definitions.globalEditorial.context-tertiary")};
        display: flex;
        align-items: center;
        padding-top: ${n(.625,"px")};
      }
    }
  }
`;t.FeaturedStoriesGrid=C;const v=i(m).withConfig({displayName:"FeaturedStoriesSectionTitle"})`
  ${s(c.md)} {
    margin-top: ${n(5)};
    border-bottom-width: 1px;
  }

  h2 {
    ${({theme:e})=>a(e,"typography.definitions.globalEditorial.context-primary")};
    justify-self: start;
    width: 444.8px;
    height: 18px;
    color: ${({theme:e})=>l(e,"colors.discovery.body.white.context-tertiary")};
  }

  ${r(c.md)} {
    margin-bottom: ${n(1)};
  }

  ${s(c.md)} {
    margin-bottom: ${n(2)};
  }
`;t.FeaturedStoriesSectionTitle=v},69865:(e,t,o)=>{const i=o(5556),n=o(96540),{asConfiguredComponent:a}=o(12892),r=o(18083),{ContributorSpotlightContainer:s,ContributorSpotlightInnerContainer:l,ContributorSpotlightSingleColumn:d,ContributorSpotlightSectionTitle:c,ContributorSpotlightSummaryGrid:m}=o(5676),p=({dangerousHed:e,selectedStories:t,header:o,hasBordersForHeader:i})=>{const a={dangerousHed:e,hasDividerBelow:!1,className:"ContributorSpotlightSectionTitle"};return n.createElement(s,{"data-testid":"ContributorSpotlightContainer"},n.createElement(l,null,n.createElement(d,null,e&&n.createElement(c,{...a}),n.createElement(m,null,n.createElement(r,{header:o,selectedStories:t,hasBorders:i})))))};p.propTypes={dangerousHed:i.string,hasBordersForHeader:i.bool,header:i.object,selectedStories:i.array},p.displayName="ContributorSpotlight",e.exports=a(p,"ContributorSpotlight")},18083:(e,t,o)=>{const i=o(96540),n=o(5556),a=o(25855),r=o(7565),s=o(20680),{ContributorSpotlightMainSectionGrid:l}=o(12378),d=({selectedStories:e,header:t,hasBorders:o})=>{const n=t&&t.name||"",d=e&&e.length>0;return i.createElement(l,{hasFeaturedStories:d},t&&i.createElement(a.DenseHeader,{...t,hasBorders:o,showSeeMoreLink:!0}),i.createElement(r,{selectedStories:e,contributorName:n}),i.createElement(s,{selectedStories:e,contributorName:n}))};d.propTypes={hasBorders:n.bool,header:n.object.isRequired,selectedStories:n.array,showSeeMoreLink:n.bool},d.defaultProps={selectedStories:[]},e.exports=d},12378:function(e,t,o){var i=this&&this.__importDefault||function(e){return e&&e.__esModule?e:{default:e}};Object.defineProperty(t,"__esModule",{value:!0}),t.ContributorSpotlightMainSectionGrid=void 0;const n=i(o(86659)),a=o(40653),{default:r}=o(75999),{minScreen:s,maxScreen:l,calculateSpacing:d,getColorToken:c}=o(26865),{BREAKPOINTS:m}=o(96472),{maxThresholds:p}=o(99906),{ContributorHeaderContent:u,ContributorGrid:g}=o(24283),{ToutWrapper:h}=o(15956),b=r(n.default.NoMarginsTwoUp).withConfig({displayName:"ContributorSpotlightMainSectionGrid"})`
  ${l(`${p.lg}px`)} {
    && {
      display: unset;
    }
  }

  > ${a.GridItem} {
    :nth-of-type(1) {
      text-align: left;

      ${({hasFeaturedStories:e})=>!e&&"\n    grid-column: 4/ span 6;\n  "}
    }

    :nth-of-type(2) {
      display: flex;
      flex-direction: column;
      justify-content: space-between;

      ${s(m.xxl)} {
        grid-column: span 5;
      }
    }
  }
  ${u} {
    grid-column: 1 / span 12;
    text-align: left;
  }

  ${g} {
    padding: ${d(6)} 0 0 0;
    ${l(m.lg)} {
      border-bottom: ${d(.125)} solid
        ${c("colors.foundation.menu.dividers")};
      padding: ${d(8)} 0 ${d(4)} 0;
    }
  }

  ${h} {
    ${s(m.lg)} {
      margin-top: ${d(3)};
      border-top: ${d(.125)} solid
        ${c("colors.foundation.menu.dividers")};
      padding-top: ${d(2)};
    }
  }
`;t.ContributorSpotlightMainSectionGrid=b},20680:(e,t,o)=>{const i=o(96540),n=o(5556),{useIntl:a}=o(3442),r=o(43709),s=o(61254).A,{FeaturedStoriesSectionTitle:l,FeaturedStoriesCarousel:d}=o(74898),c=({selectedStories:e,contributorName:t})=>{const{formatMessage:o}=a();return e&&e.length?i.createElement(d,null,i.createElement(l,{className:"FeaturedStoriesSectionTitle",dangerousHed:o(s.hedText,{contributorName:t}),hasDividerBelow:!1}),i.createElement(r,{className:"featured-stories-carousel",items:e,shouldShowViewAllButton:!1,isSummaryHeadingSecondary:!0})):null};c.propTypes={contributorName:n.string,selectedStories:n.array.isRequired},c.displayName="SmallDeviceFeaturedStories",e.exports=c},74898:(e,t,o)=>{Object.defineProperty(t,"__esModule",{value:!0}),t.FeaturedStoriesCarousel=t.FeaturedStoriesSectionTitle=void 0;const{default:i}=o(75999),{calculateSpacing:n,getTypographyStyles:a,minScreen:r,maxScreen:s,getColorToken:l}=o(26865),{BREAKPOINTS:d}=o(96472),c=o(35864),{RubricWrapper:m}=o(6613),{SummaryItemContent:p}=o(68116),{CarouselListButton:u,CarouselWrapper:g}=o(44802),{SummaryCarousel:h,SummaryCarouselRow:b}=o(34751),y=i(c).withConfig({displayName:"FeaturedStoriesSectionTitle"})`
  padding-bottom: 0;
  ${s(d.md)} {
    margin-top: ${n(3)};
    border-bottom-width: 1px;
  }

  h2 {
    ${({theme:e})=>a(e,"typography.definitions.globalEditorial.context-primary")};
    justify-self: start;
    width: 444.8px;
    height: 18px;
    color: ${({theme:e})=>l(e,"colors.discovery.body.white.context-tertiary")};
  }
`;t.FeaturedStoriesSectionTitle=y;const f=i.section.withConfig({displayName:"FeaturedStoriesCarousel"})`
  ${h} {
    ul {
      margin-right: ${n(-3)};
      margin-left: ${n(-3)};

      li {
        width: 60%;

        &:last-child {
          padding-right: ${n(3)};
        }
      }
    }
  }
  ${b} {
    padding-bottom: 0;
  }

  ${r(d.md)} {
    display: none;
  }

  ${u} {
    display: none;
  }
  ${g} {
    margin-bottom: 0;
  }
  ${m} {
    display: none;
  }

  ${p} {
    ${({theme:e})=>a(e,"typography.definitions.discovery.hed-core-secondary")};
  }
`;t.FeaturedStoriesCarousel=f},41096:(e,t,o)=>{e.exports=o(69865)},5676:(e,t,o)=>{Object.defineProperty(t,"__esModule",{value:!0}),t.ContributorSpotlightSummaryGrid=t.ContributorSpotlightSectionTitle=t.ContributorSpotlightSingleColumn=t.ContributorSpotlightInnerContainer=t.ContributorSpotlightContainer=t.SpotlightMainFeatureHeader=void 0;const i=o(1123),{default:n,css:a}=o(75999),{calculateSpacing:r,getColorStyles:s,getColorToken:l,getTypographyStyles:d,getLinkStyles:c,minScreen:m}=o(26865),{BREAKPOINTS:p}=o(96472),u=o(35864),{SectionTitleDek:g}=o(33500),h=n.section.withConfig({displayName:"ContributorSpotlightContainer"})`
  padding: ${r(3)};
  ${m(p.md)} {
    padding-top: ${r(4)};
    padding-bottom: ${r(4)};
  }

  ${(0,i.cssVariablesGrid)()}
  ${(0,i.applyGridSpacing)("padding")}
`;t.ContributorSpotlightContainer=h;const b=n.div.withConfig({displayName:"ContributorSpotlightInnerContainer"})`
  margin: 0 auto;
  border-bottom: ${r(.125,"px")} solid;
  max-width: calc(${p.xxl} - (2 * ${r(8)}));
`;t.ContributorSpotlightInnerContainer=b;const y=n.div.withConfig({displayName:"ContributorSpotlightSingleColumn"})`
  .summary-item {
    width: 100%;
  }
`;t.ContributorSpotlightSingleColumn=y;const f=n(u).withConfig({displayName:"ContributorSpotlightHeader"})`
  display: flex;

  justify-content: center;
  border-top: ${r(.125,"px")} solid;
  border-bottom: ${r(.125)} solid
    ${l("colors.foundation.menu.dividers")};

  ${g} {
    margin-top: 0;
    padding-top: 0;
    text-underline-offset: ${r(.375,"px")};
    ${({theme:e})=>c(e,"colors.foundation.collapsed-menu.utility-link.default","colors.foundation.collapsed-menu.utility-link.hover","navigation")};
    ${({theme:e})=>d(e,"typography.definitions.foundation.link-primary")};
  }
`;t.ContributorSpotlightSectionTitle=f;const w=n.section.withConfig({displayName:"ContributorSpotlightSummaryGrid"})`
  display: grid;
  ${(0,i.cssVariablesGrid)()}
  grid-template-areas:
  'stories'
  'body';
  grid-template-columns: repeat(1, 1fr);
  padding-bottom: ${r(3)};

  ${m(p.md)} {
    grid-template-areas: 'body';
  }
`;t.ContributorSpotlightSummaryGrid=w;const C=n.h2.withConfig({displayName:"SpotlightMainFeatureHeader"})`
  margin: 0 auto;
  padding-bottom: ${r(3)};
  text-align: center;
  text-transform: uppercase;

  ${({theme:e})=>a`
      ${d(e,"typography.definitions.discovery.hed-feature")}
      ${s(e,"color","colors.discovery.body.brand.heading")};
    `};

  ${m(p.lg)} {
    max-width: 80%;
  }
`;t.SpotlightMainFeatureHeader=C},61254:(e,t,o)=>{const i=o(3442);t.A=(0,i.defineMessages)({hedText:{id:"FeaturedStories.HedText",defaultMessage:"Featured Articles By {contributorName}",description:"Hed text for Featured Stories Section"}})},44638:(e,t,o)=>{const i=o(96540),{useEffect:n,useMemo:a,useState:r,useRef:s}=o(96540),l=o(32485),d=o(5556),{Container:c,TopSection:m,LargeImage:p,SmallImage:u,ContentContainer:g,Hed:h,Dek:b,CTAMobileContainer:y,CTADesktopContainer:f,SubscribeBtn:w,SignInText:C,SignInLink:v,RTBContainer:$,RTBGrid:k,RTBRow:x,RTBBullet:E,Divider:S}=o(19053),{withRedirect:T}=o(44920),{trackComponent:N}=o(92716),{withFormatter:I}=o(98750),{withModalFocusTrap:B}=o(96258),P={Hed:I(h),Dek:I(b)};function L(){return i.createElement("svg",{width:"13",height:"13",viewBox:"0 0 13 13",fill:"none",xmlns:"http://www.w3.org/2000/svg"},i.createElement("path",{d:"M1 8.25L5 10.75L12 0.75",strokeWidth:"2"}))}const A=({data:e,viewport:t})=>{const o=s(null),d=s(null),h=s(null),b=e.includeRTBs?[e.rtb.one,e.rtb.two,e.rtb.three]:[],[I,B]=r(!1),[A,H]=r(),M=()=>{const e=d.current;if(!e)return;const t=o.current,i=h.current,n=2*parseInt(window.getComputedStyle(t).paddingTop,10),a=i.offsetHeight+n;return I?a+e.offsetHeight:a};return n((()=>{N("ExpandedCanvas"),setTimeout((()=>{(()=>{if(!d.current)return;const e=M();H(e),window.addEventListener("scroll",(()=>{const e=document.querySelector(".body__inner-container:last-child")?.lastElementChild||document.querySelector('[data-journey-hook="recipe-content"]')?.lastElementChild||document.querySelector("#main-content");B(window.scrollY>=e?.offsetTop);const t=M();t&&H(t)}))})()}),100)}),[]),a((()=>{if(!d.current)return;const e=o.current,t=M();t&&(e.style.maxHeight=`${t}px`)}),[t,I]),i.createElement(c,{ref:o,maxHeight:A},i.createElement(m,{ref:h},i.createElement(p,{src:e.img.src,alt:e.img.alt}),i.createElement(g,null,i.createElement(P.Hed,{html:e.hed}),i.createElement(u,{src:e.img.src,alt:e.img.alt}),i.createElement(P.Dek,{html:e.dek[t]}),i.createElement(y,null,i.createElement(w,{className:"cm__subscribe",href:T(e.cta.url[t])},e.cta.text[t]),i.createElement(C,null,e.signIn.copy," ",i.createElement(v,{className:"cm__signin",href:T(e.signIn.cta.url)},e.signIn.cta.text)))),i.createElement(f,null,i.createElement(w,{className:"cm__subscribe",href:T(e.cta.url[t])},e.cta.text[t]),i.createElement(C,null,e.signIn.copy," ",i.createElement(v,{className:"cm__signin",href:T(e.signIn.cta.url)},e.signIn.cta.text)))),e.includeRTBs&&i.createElement($,{className:l({hidden:!I}),ref:d},i.createElement(S,null),i.createElement(k,null,b.map(((t,o)=>i.createElement(x,{key:o},e.rtbBulletUrl?i.createElement(E,{src:e.rtbBulletUrl,alt:"RTB bullet"}):i.createElement(L,null),i.createElement("span",null,t)))))))};A.propTypes={data:d.shape({hed:d.string,dek:d.shape({mobile:d.string,tablet:d.string,desktop:d.string}),img:d.shape({src:d.string,alt:d.string}),cta:d.shape({url:d.shape({mobile:d.string,tablet:d.string,desktop:d.string}),text:d.shape({mobile:d.string,tablet:d.string,desktop:d.string})}),signIn:d.shape({copy:d.string,cta:d.shape({url:d.string,text:d.string})}),rtbBulletUrl:d.string,rtb:d.shape({one:d.string,two:d.string,three:d.string}),includeRTBs:d.bool}),viewport:d.string.isRequired};const H=B(A);H.displayName="ExpandedCanvas",H.requireDataFields=["hed","dek.desktop","dek.tablet","dek.mobile","img.src","img.alt","cta.url.mobile","cta.url.tablet","cta.url.desktop","cta.text.mobile","cta.text.tablet","cta.text.desktop","signIn.copy","signIn.cta.url","signIn.cta.text","rtb.one","rtb.two","rtb.three","rtbBulletUrl","includeRTBs"],e.exports=H},23043:(e,t,o)=>{const i=o(49870),n=o(44638),a=o(51806),{withViewport:r}=o(17936),s=i([a,r]);e.exports=s(n)},19053:(e,t,o)=>{const{default:i,css:n}=o(75999),{BREAKPOINTS:a}=o(96472),{BaseText:r,BaseLink:s}=o(76955),{getColorToken:l,getTypographyStyles:d}=o(26865),{inTablet:c}=o(94130),m=i.div.withConfig({displayName:"ExpandedCanvasContainer"})`
  display: flex;
  position: fixed;
  right: 0;
  bottom: 0;
  left: 0;
  flex-direction: column;
  transition: all 0.5s ease-in-out;
  box-shadow: 0 -4px 10px 0 rgba(0, 0, 0, 0.1);
  background-color: ${l("colors.interactive.base.white")};
  padding: 32px 20px 24px;
  ${({maxHeight:e})=>e&&n`
      max-height: ${e}px;
    `};

  &::after {
    position: absolute;
    top: -200px;
    right: 0;
    left: 0;
    background: linear-gradient(
      180deg,
      rgba(255, 255, 255, 0) 0%,
      rgba(255, 255, 255, 0.8) 100%
    );
    height: 200px;
    content: '';
    pointer-events: none;
  }

  ${`@media(min-width: ${a.md})`} {
    padding: 40px 48px;
  }
`,p=i.div.withConfig({displayName:"TopSection"})`
  display: flex;
  flex-direction: column;
  align-items: center;
  align-self: center;
  max-width: 1152px;
  gap: 24px;

  ${`@media(min-width: ${a.md})`} {
    flex-direction: row;
  }
  ${c} {
    width: 100%;
  }
  ${`@media(min-width: ${a.lg})`} {
    justify-content: space-around;
    gap: 56px;
  }
`,u=i.img.withConfig({displayName:"LargeImage"})`
  display: none;
  width: 207px;
  height: 139px;

  ${`@media(min-width: ${a.md})`} {
    display: block;
  }

  ${`@media(min-width: ${a.lg})`} {
    width: 264px;
    height: 186px;
  }
`,g=i.img.withConfig({displayName:"SmallImage"})`
  margin-top: 20px;
  width: 120px;
  height: 80px;
  object-fit: cover;

  ${`@media(min-width: ${a.md})`} {
    display: none;
  }
`,h=i.div.withConfig({displayName:"ContentContainer"})`
  display: flex;
  flex-direction: column;
  align-items: center;
  font-family: FuturaPT, Arial, Helvetica, sans-serif;

  ${`@media(min-width: ${a.md})`} {
    align-items: flex-start;
  }

  ${c} {
    flex: 1;
  }
`,b=i(r).withConfig({displayName:"Hed"})``;b.defaultProps={as:"h1",colorToken:"colors.interactive.base.black",typeIdentity:"typography.definitions.utility.modal-hed"};const y=i(r).withConfig({displayName:"Dek"})`
  margin-top: 20px;
  text-align: center;

  ${`@media(min-width: ${a.md})`} {
    margin-top: 16px;
    text-align: left;
  }

  & mark {
    background: transparent;
    color: ${l("colors.interactive.base.brand-primary")};
  }
`;y.defaultProps={as:"p",colorToken:"colors.interactive.base.black",typeIdentity:"typography.definitions.utility.modal-body"};const f=i.div.withConfig({displayName:"CTAMobileContainer"})`
  margin-top: 24px;
  width: 295px;

  ${`@media(min-width: ${a.md})`} {
    margin-top: 16px;
    width: 322px;
  }

  ${`@media(min-width: ${a.lg})`} {
    display: none;
  }
`,w=i.a.withConfig({displayName:"SubscribeBtn"})`
  display: block;
  background-color: ${l("colors.interactive.base.brand-primary")};
  padding: 16px 0;
  width: 100%;
  ${({theme:e})=>d(e,"typography.definitions.utility.button-core")};
  text-align: center;
  text-decoration: none;
  color: ${l("colors.interactive.base.white")};

  &:hover {
    text-decoration: underline;
  }
`,C=i.div.withConfig({displayName:"CTADesktopContainer"})`
  display: none;
  min-width: 322px;

  ${`@media(min-width: ${a.lg})`} {
    display: block;
    min-width: 295px;
  }
`,v=i(r).withConfig({displayName:"SignInText"})`
  margin-top: 8px;
  text-align: center;

  ${`@media(min-width: ${a.md})`} {
    text-align: left;
  }

  ${`@media(min-width: ${a.lg})`} {
    text-align: center;
  }
`;v.defaultProps={as:"div",colorToken:"colors.interactive.base.deemphasized",typeIdentity:"typography.definitions.utility.body"};const $=i(s).withConfig({displayName:"SignInLink"})`
  text-decoration: underline;

  &:link {
    color: ${l("colors.interactive.base.brand-primary")};
  }
`;$.defaultProps={as:"a",colorToken:"colors.interactive.base.brand-primary",typeIdentity:"typography.definitions.utility.button-utility"};const k=i.div.withConfig({displayName:"RTBContainer"})`
  display: flex;
  flex-direction: column;
  align-self: center;
  transition: opacity 0.5s;
  max-width: 1152px;

  &.hidden {
    opacity: 0;
  }
`,x=i.div.withConfig({displayName:"Divider"})`
  margin: 24px 0;
  border-bottom: 1px solid ${l("colors.interactive.base.border")};

  ${`@media(min-width: ${a.md})`} {
    margin: 40px 0;
  }
`,E=i.div.withConfig({displayName:"RTBGrid"})`
  display: grid;
  gap: 8px;

  ${`@media(min-width: ${a.md})`} {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 24px;
  }

  ${`@media(min-width: ${a.lg})`} {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 32px;
  }
`,S=i.div.withConfig({displayName:"RTBRow"})`
  display: flex;
  align-items: flex-start;
  gap: 8px;

  & svg {
    flex-shrink: 0;
    margin-top: 4px;
    stroke: ${l("colors.interactive.base.brand-primary")};
  }

  & span {
    ${({theme:e})=>d(e,"typography.definitions.utility.body")};
    color: ${l("colors.interactive.base.body")};
  }
`,T=i.img.withConfig({displayName:"RTBBullet"})`
  flex-shrink: 0;
  margin-top: 4px;
  width: 13px;
  height: 13px;
  object-fit: cover;
`;e.exports={Container:m,TopSection:p,LargeImage:u,SmallImage:g,ContentContainer:h,Hed:b,Dek:y,CTAMobileContainer:f,CTADesktopContainer:C,SubscribeBtn:w,SignInText:v,SignInLink:$,RTBContainer:k,RTBGrid:E,RTBRow:S,RTBBullet:T,Divider:x}},71372:(e,t,o)=>{const i=o(96540),{useState:n}=i,a=o(5556),{withRedirect:r}=o(44920),{withFormatter:s}=o(98750),{trackComponent:l}=o(92716),{Wrapper:d,ContentContainer:c,ExpandedContentWrapper:m,CollapsedContentWrapper:p,ChevronButton:u,StyledChevron:g,Column:h,SubHedCopy:b,SubHedImage:y,Hed:f,Dek:w,CTAButton:C,CTALink:v,Image:$,SignInContainer:k,SignInCopy:x,SignInLink:E,Copy:S}=o(92669),T={SubHedCopy:s(b),Hed:s(f),Dek:s(w),Copy:s(S)},N={collapsed:a.shape({copy:a.string,cta:a.shape({url:a.string,copy:a.string})}),expanded:a.shape({subHed:a.shape({renderSubHedImage:a.bool,copy:a.string,img:a.shape({alt:a.string,src:a.string})}),hed:a.string,dek:a.string,cta:a.shape({url:a.string,copy:a.string}),signIn:a.shape({copy:a.string,linkCopy:a.string,url:a.string}),img:a.shape({src:a.string,alt:a.string})})},I=({expanded:e={},shouldHide:t,imageSize:o})=>{const{subHed:{renderSubHedImage:n=!1,copy:a,img:s={}}={},hed:l,dek:d,cta:c={},signIn:p={},img:u={}}=e;return i.createElement(m,{shouldHide:t,hasImage:u.src},i.createElement(h,null,!n&&a&&i.createElement(T.SubHedCopy,{html:a}),n&&s.src&&i.createElement(y,{...s}),i.createElement(T.Hed,{html:l}),i.createElement(T.Dek,{html:d}),i.createElement(C,{href:c.url},c.copy),i.createElement(k,null,i.createElement(x,null,p.copy," "),i.createElement(E,{href:r(p.url)},p.linkCopy))),u.src&&i.createElement($,{src:u.src,alt:u.alt,size:o}))};I.propTypes={expanded:N.expanded,imageSize:a.oneOf(["small","large"]),shouldHide:a.bool};const B=({collapsed:e={},shouldHide:t})=>{const{copy:o,cta:n={}}=e;return i.createElement(p,{shouldHide:t},o&&i.createElement(T.Copy,{html:`${o}`})," ",i.createElement(v,{href:n.url},n.copy))};function P({data:e={},viewport:t,isStoryBook:o}){i.useEffect((()=>{l("PaywallBar")}),[]);const[a,r]=n("expanded"===e.initialStatus),s=Math.random().toString(26).substr(2,12).replace(/\d+/g,"");return i.createElement(d,{expanded:a,isStoryBook:o,className:t,role:"dialog","aria-describedby":s},i.createElement(u,{onClick:()=>r(!a),"aria-label":a?"Collapse":"Expand","aria-expanded":a,"aria-controls":s,expanded:a},i.createElement(g,null)),i.createElement(c,{id:s,role:"region","aria-live":"polite"},i.createElement(I,{...e[t],shouldHide:!a,imageSize:e.imageSize}),i.createElement(B,{...e[t],shouldHide:a})))}B.propTypes={collapsed:N.collapsed,shouldHide:a.bool},P.propTypes={data:a.shape({initialStatus:a.oneOf(["expanded","collapsed"]),imageSize:a.oneOf(["small","large"]),mobile:a.shape(N),tablet:a.shape(N),desktop:a.shape(N)}),isStoryBook:a.bool,viewport:a.string},P.displayName="PaywallBar",P.requireDataFields=["initialStatus","imageSize","mobile.expanded.hed","mobile.expanded.dek","mobile.expanded.cta.url","mobile.expanded.cta.copy","mobile.expanded.signIn.url","mobile.expanded.signIn.copy","mobile.expanded.signIn.linkCopy","mobile.collapsed.copy","mobile.collapsed.cta.url","mobile.collapsed.cta.copy","tablet.expanded.hed","tablet.expanded.dek","tablet.expanded.cta.url","tablet.expanded.cta.copy","tablet.expanded.signIn.url","tablet.expanded.signIn.copy","tablet.expanded.signIn.linkCopy","tablet.expanded.img.src","tablet.expanded.img.alt","tablet.collapsed.copy","tablet.collapsed.cta.url","tablet.collapsed.cta.copy","desktop.expanded.hed","desktop.expanded.dek","desktop.expanded.cta.url","desktop.expanded.cta.copy","desktop.expanded.signIn.url","desktop.expanded.signIn.copy","desktop.expanded.signIn.linkCopy","desktop.expanded.img.src","desktop.expanded.img.alt","desktop.collapsed.copy","desktop.collapsed.cta.url","desktop.collapsed.cta.copy"],e.exports=P},26419:(e,t,o)=>{const i=o(49870),n=o(71372),{withDataFallback:a}=o(58872),{withViewport:r}=o(17936),s=i([a,r]);e.exports=s(n)},92669:(e,t,o)=>{const{default:i}=o(75999),{getColorToken:n,getTypographyStyles:a}=o(26865),{Chevron:r}=o(97504),s=o(86659),{GridItem:l}=o(40653),{inMobile:d,inTablet:c,inDesktop:m,inExtraLargeDesktop:p}=o(94130),u=i.div.withConfig({displayName:"PaywallBarWrapper"})`
  display: flex;
  position: relative;
  transition: height 0.4s ease-in-out;
  background-color: ${n("colors.background.light")};
  width: 100%;
  height: ${({expanded:e})=>e?"351":"58"}px;

  ${({isStoryBook:e})=>e&&"margin-top: 150px"};

  ${d} {
    align-items: center;
    ${({expanded:e})=>e?"justify-content: center":""};
  }
  ${m} {
    height: ${({expanded:e})=>e?"320":"58"}px;
  }

  &::before {
    position: absolute;
    top: -130px;
    left: 0;
    background: linear-gradient(
      180deg,
      rgba(255, 255, 255, 0) 0%,
      rgba(255, 255, 255, ${({expanded:e})=>e?.8:.25}) 100%
    );
    width: 100%;
    height: 130px;
    content: '';
    pointer-events: none;
  }
`,g=i.div.withConfig({displayName:"PaywallBarContentContainer"})`
  width: 100%;
  height: 100%;
  ${d} {
    display: flex;
  }
`,h=i(s.NoMargins).withConfig({displayName:"PaywallBarExpandedContent"})`
  > ${l} {
    grid-column: auto / span 6;

    ${d} {
      &:first-child {
        grid-column: span 4;
      }
    }
    ${({hasImage:e})=>e&&"\n      &:last-child{\n        margin: auto;\n      }"}
  }
  display: flex;
  padding: 32px 24px;

  ${d} {
    margin: 0 auto;
    text-align: center;
  }
  ${c} {
    justify-content: space-between;
    padding-right: 48px;
    padding-left: 48px;
    width: 100%;
  }
  ${m} {
    justify-content: space-between;
    padding-right: 48px;
    padding-left: 48px;
    width: 100%;
  }
  ${p} {
    padding-right: 64px;
    padding-left: 64px;
  }

  && {
    ${({shouldHide:e})=>e?"display: none":""}
  }
`,b=i.div.withConfig({displayName:"PaywallBarCollapsedContent"})`
  ${({theme:e})=>a(e,"typography.definitions.utility.body")};
  display: flex;
  align-items: center;
  padding-left: 64px;
  height: 100%;

  ${d} {
    padding-left: 24px;
  }
  ${c} {
    padding-left: 48px;
  }
  ${({shouldHide:e})=>e?"display: none":""}
`,y=i.button.withConfig({displayName:"PaywallBarChevronButton"})`
  position: absolute;
  top: 12px;
  right: 16px;
  transform: rotate(${({expanded:e})=>e?"90":"270"}deg);
  transition: 0.4s ease-in-out, top 0.4s ease-in-out;
  background-color: transparent;
  padding: 0;
  width: 32px;
  height: 32px;
  color: ${n("colors.interactive.base.black")};
`,f=i(r).withConfig({displayName:"PaywallBarChevron"})`
  & {
    width: 32px;
    height: 32px;
    fill: ${n("colors.interactive.base.black")};
  }
`,w=i.div.withConfig({displayName:"PaywallBarColumn"})`
  display: flex;
  flex-direction: column;
  max-height: 256px;
`,C=i.span.withConfig({displayName:"PaywallBarSubHedCopy"})`
  ${({theme:e})=>a(e,"typography.definitions.utility.assistive-text")};
  line-height: 20px;
  color: ${n("colors.interactive.base.black")};
`,v=i.img.withConfig({displayName:"PaywallBarSubHedImage"})`
  margin: 0;
  height: auto;

  ${d} {
    margin: auto;
    width: 200px;
  }

  ${c} {
    width: 230px;
  }

  ${m} {
    width: 250px;
  }
`,$=i.span.withConfig({displayName:"PaywallBarHed"})`
  ${({theme:e})=>a(e,"typography.definitions.utility.modal-hed")};
  margin: 16px 0 0;
  color: ${n("colors.interactive.base.black")};

  ${d} {
    margin: 16px auto 0;
  }
`,k=i.span.withConfig({displayName:"PaywallBarDek"})`
  ${({theme:e})=>a(e,"typography.definitions.utility.modal-body")};

  max-width: 460px;
  max-height: 72px;
  color: ${n("colors.interactive.base.black")};

  ${d} {
    margin: auto;
    max-width: 327px;
  }
  ${c} {
    max-width: 324px;
  }
`,x=i.span.withConfig({displayName:"PaywallBarCopy"})`
  color: ${n("colors.interactive.base.black")};
`,E=i.a.withConfig({displayName:"PaywallBarLink"})`
  &:hover {
    opacity: 0.8;
    text-decoration: underline;
  }
`,S=i.a.withConfig({displayName:"PaywallBarCTAButton"})`
  ${({theme:e})=>a(e,"typography.definitions.utility.button-core")};

  display: block;
  margin: 32px 0 16px;
  border-radius: 4px;
  background-color: ${n("colors.interactive.base.brand-primary")};
  width: 100%;
  max-width: 327px;
  text-align: center;
  text-decoration: none;
  line-height: 48px;
  color: ${n("colors.interactive.base.white")};

  &:hover {
    background-color: ${n("colors.interactive.base.brand-secondary")};
  }

  ${d} {
    margin: 32px auto 16px;
  }
  ${c} {
    width: 320px;
  }
`,T=i(E).withConfig({displayName:"PaywallBarCTALink"})`
  text-decoration: underline;
  color: ${n("colors.interactive.base.black")};
`,N=i.img.withConfig({displayName:"PaywallBarImage"})`
  margin: auto;
  width: 200px;
  height: auto;
  object-fit: cover;

  ${m} {
    ${({size:e})=>"large"===e&&"width: 375px;"};
  }
`,I=i.div.withConfig({displayName:"PaywallBarSignInContainer"})`
  line-height: 20px;
`,B=i.span.withConfig({displayName:"PaywallBarSignInCopy"})`
  ${({theme:e})=>a(e,"typography.definitions.utility.body")};
  color: ${n("colors.interactive.base.deemphasized")};
`,P=i(E).withConfig({displayName:"PaywallBarSignInLink"})`
  ${({theme:e})=>a(e,"typography.definitions.utility.button-utility")};
  color: ${n("colors.interactive.base.brand-primary")};
`;e.exports={Wrapper:u,ContentContainer:g,ExpandedContentWrapper:h,CollapsedContentWrapper:b,ChevronButton:y,StyledChevron:f,Column:w,SubHedCopy:C,SubHedImage:v,Hed:$,Dek:k,Image:N,CTAButton:S,CTALink:T,SignInContainer:I,SignInCopy:B,SignInLink:P,Copy:x}},1038:(e,t,o)=>{const i=o(96540),{useState:n}=i,a=o(5556),{withRedirect:r}=o(44920),{withFormatter:s}=o(98750),{trackComponent:l}=o(92716),{Wrapper:d,ContentContainer:c,ExpandedContentWrapper:m,CollapsedContentWrapper:p,ChevronButton:u,StyledChevron:g,Column:h,SubHedCopy:b,SubHedImage:y,Hed:f,Dek:w,CTAButton:C,CTALink:v,Image:$,SignInContainer:k,SignInCopy:x,SignInLink:E,Copy:S,TopImage:T,CollapsedImage:N,CollapsedCopyWrapper:I}=o(61803),B={SubHedCopy:s(b),Hed:s(f),Dek:s(w),Copy:s(S)},P={collapsed:a.shape({copy:a.string,cta:a.shape({url:a.string,copy:a.string}),img:a.shape({alt:a.string,src:a.string})}),expanded:a.shape({subHed:a.shape({renderSubHedImage:a.bool,copy:a.string,img:a.shape({alt:a.string,src:a.string})}),hed:a.string,dek:a.string,cta:a.shape({url:a.string,copy:a.string}),signIn:a.shape({copy:a.string,linkCopy:a.string,url:a.string}),img:a.shape({src:a.string,alt:a.string}),topImg:a.shape({src:a.string,alt:a.string})})},L=({expanded:e={},shouldHide:t,imageSize:o})=>{const{subHed:{renderSubHedImage:n=!1,copy:a,img:s={}}={},hed:l,dek:d,cta:c={},signIn:p={},img:u={},topImg:g={}}=e;return i.createElement(m,{shouldHide:t,hasImage:u.src},i.createElement(h,null,g.src?i.createElement(T,{src:g.src,alt:g.alt}):i.createElement(i.Fragment,null,!n&&a&&i.createElement(B.SubHedCopy,{html:a}),n&&s.src&&i.createElement(y,{...s})),i.createElement(B.Hed,{html:l}),i.createElement(B.Dek,{html:d}),i.createElement(C,{href:c.url},c.copy),i.createElement(k,null,i.createElement(x,null,p.copy," "),i.createElement(E,{href:r(p.url)},p.linkCopy))),u.src&&i.createElement($,{src:u.src,alt:u.alt,size:o}))};L.propTypes={expanded:P.expanded,imageSize:a.oneOf(["small","large"]),shouldHide:a.bool};const A=({collapsed:e={},shouldHide:t})=>{const{copy:o,cta:n={},img:a={}}=e;return i.createElement(p,{shouldHide:t},a.src&&i.createElement(N,{src:a.src,alt:a.alt}),i.createElement(I,null,o&&i.createElement(B.Copy,{html:`${o}`}),i.createElement(v,{href:n.url},n.copy)))};function H({data:e={},viewport:t,isStoryBook:o}){i.useEffect((()=>{l("PaywallBar")}),[]);const[a,r]=n("expanded"===e.initialStatus),s=Math.random().toString(26).substr(2,12).replace(/\d+/g,"");return i.createElement(d,{expanded:a,isStoryBook:o,className:t,role:"dialog","aria-describedby":s},i.createElement(u,{onClick:()=>r(!a),"aria-label":a?"Collapse":"Expand","aria-expanded":a,"aria-controls":s,expanded:a},i.createElement(g,null)),i.createElement(c,{id:s,role:"region","aria-live":"polite"},i.createElement(L,{...e[t],shouldHide:!a,imageSize:e.imageSize}),i.createElement(A,{...e[t],shouldHide:a})))}A.propTypes={collapsed:P.collapsed,shouldHide:a.bool},H.propTypes={data:a.shape({initialStatus:a.oneOf(["expanded","collapsed"]),imageSize:a.oneOf(["small","large"]),mobile:a.shape(P),tablet:a.shape(P),desktop:a.shape(P)}),isStoryBook:a.bool,viewport:a.string},H.displayName="PaywallBar",H.requireDataFields=["initialStatus","imageSize","mobile.expanded.hed","mobile.expanded.dek","mobile.expanded.cta.url","mobile.expanded.cta.copy","mobile.expanded.signIn.url","mobile.expanded.signIn.copy","mobile.expanded.signIn.linkCopy","mobile.expanded.topImg.src","mobile.expanded.topImg.alt","mobile.collapsed.copy","mobile.collapsed.cta.url","mobile.collapsed.cta.copy","mobile.collapsed.img.src","mobile.collapsed.img.alt","tablet.expanded.hed","tablet.expanded.dek","tablet.expanded.cta.url","tablet.expanded.cta.copy","tablet.expanded.signIn.url","tablet.expanded.signIn.copy","tablet.expanded.signIn.linkCopy","tablet.expanded.img.src","tablet.expanded.img.alt","tablet.collapsed.copy","tablet.collapsed.cta.url","tablet.collapsed.cta.copy","desktop.expanded.hed","desktop.expanded.dek","desktop.expanded.cta.url","desktop.expanded.cta.copy","desktop.expanded.signIn.url","desktop.expanded.signIn.copy","desktop.expanded.signIn.linkCopy","desktop.expanded.img.src","desktop.expanded.img.alt","desktop.collapsed.copy","desktop.collapsed.cta.url","desktop.collapsed.cta.copy"],e.exports=H},1601:(e,t,o)=>{const i=o(49870),n=o(1038),{withDataFallback:a}=o(58872),{withViewport:r}=o(17936),s=i([a,r]);e.exports=s(n)},61803:(e,t,o)=>{const{default:i,css:n,keyframes:a}=o(75999),{getColorToken:r,getTypographyStyles:s}=o(26865),{Chevron:l}=o(97504),d=o(86659),{GridItem:c}=o(40653),{inMobile:m,inTablet:p,inDesktop:u,inExtraLargeDesktop:g}=o(94130),h=a`
  0% { opacity: 0; }

  100% { opacity: 1; }
`,b=i.div.withConfig({displayName:"PaywallBarWrapper"})`
  display: flex;
  position: relative;
  transition: height 0.4s cubic-bezier(0.65, 0, 0.35, 1);
  background-color: ${r("colors.background.light")};
  width: 100%;

  ${({isStoryBook:e})=>e&&n`
      position: absolute;
      bottom: 0;
    `};

  ${m} {
    align-items: center;
    ${({expanded:e})=>e&&"justify-content: center"};

    height: ${({expanded:e})=>e?"320":"104"}px;
  }

  ${p} {
    height: ${({expanded:e})=>e?"351":"58"}px;
  }

  ${u} {
    height: ${({expanded:e})=>e?"320":"58"}px;
  }

  &::before {
    position: absolute;
    top: -130px;
    left: 0;
    background: linear-gradient(
      180deg,
      rgba(255, 255, 255, 0) 0%,
      rgba(255, 255, 255, ${({expanded:e})=>e?.8:.25}) 100%
    );
    width: 100%;
    height: 130px;
    content: '';
    pointer-events: none;
  }
`,y=i.div.withConfig({displayName:"PaywallBarContentContainer"})`
  width: 100%;
  height: 100%;
  ${m} {
    display: flex;
  }
`,f=i(d.NoMargins).withConfig({displayName:"PaywallBarExpandedContent"})`
  > ${c} {
    grid-column: auto / span 6;

    ${m} {
      &:first-child {
        grid-column: span 4;
      }
    }
    ${({hasImage:e})=>e&&"\n      &:last-child{\n        margin: auto;\n      }"}
  }
  display: flex;
  animation: ${h} 0.4s cubic-bezier(0, 0, 1, 1) both;
  padding: 32px 24px;

  ${m} {
    margin: 0 auto;
    padding: 16px 20px;
    text-align: center;
  }
  ${p} {
    justify-content: space-between;
    padding-right: 48px;
    padding-left: 48px;
    width: 100%;
  }
  ${u} {
    justify-content: space-between;
    padding-right: 48px;
    padding-left: 48px;
    width: 100%;
  }
  ${g} {
    padding-right: 64px;
    padding-left: 64px;
  }

  && {
    ${({shouldHide:e})=>e&&"display: none"}
  }
`,w=i.div.withConfig({displayName:"PaywallBarCollapsedContent"})`
  ${({theme:e})=>s(e,"typography.definitions.utility.body")};
  display: flex;
  align-items: center;
  animation: ${h} 0.4s cubic-bezier(0, 0, 1, 1) both;
  padding-left: 64px;
  height: 100%;

  ${m} {
    padding-left: 20px;
  }

  ${p} {
    padding-left: 48px;
  }

  ${({shouldHide:e})=>e&&"display: none"}
`,C=i.img.withConfig({displayName:"PaywallBarCollapsedImage"})`
  margin: auto 12px auto 0;
  width: 80px;
  height: auto;
  object-fit: cover;
`,v=i.div.withConfig({displayName:"PaywallBarCollapsedCopy"})`
  display: flex;
  line-height: 20px;

  ${m} {
    flex-direction: column;

    ${({theme:e})=>s(e,"typography.definitions.utility.body")};
  }
`,$=i.button.withConfig({displayName:"PaywallBarChevronButton"})`
  position: absolute;
  top: 12px;
  right: 16px;
  transform: rotate(${({expanded:e})=>e?"90":"270"}deg);
  transition: 0.4s cubic-bezier(0.65, 0, 0.35, 1),
    top 0.4s cubic-bezier(0.65, 0, 0.35, 1);
  z-index: 1;
  background-color: transparent;
  padding: 0;
  width: 32px;
  height: 32px;
  color: ${r("colors.interactive.base.black")};

  ${m} {
    top: ${({expanded:e})=>e?"32px":"36px"};
    right: 20px;
  }
`,k=i(l).withConfig({displayName:"PaywallBarChevron"})`
  & {
    width: 32px;
    height: 32px;
    fill: ${r("colors.interactive.base.black")};
  }
`,x=i.div.withConfig({displayName:"PaywallBarColumn"})`
  display: flex;
  flex-direction: column;
  max-height: 256px;
`,E=i.span.withConfig({displayName:"PaywallBarSubHedCopy"})`
  ${({theme:e})=>s(e,"typography.definitions.utility.assistive-text")};
  line-height: 20px;
  color: ${r("colors.interactive.base.black")};
`,S=i.img.withConfig({displayName:"PaywallBarSubHedImage"})`
  margin: 0;
  height: auto;

  ${m} {
    margin: auto;
    width: 200px;
  }

  ${p} {
    width: 230px;
  }

  ${u} {
    width: 250px;
  }
`,T=i.span.withConfig({displayName:"PaywallBarHed"})`
  ${({theme:e})=>s(e,"typography.definitions.utility.modal-hed")};
  margin: 16px 0 0;
  color: ${r("colors.interactive.base.black")};

  ${m} {
    margin: 12px auto 0;
    ${({theme:e})=>s(e,"typography.definitions.utility.modal-hed")};
  }
`,N=i.span.withConfig({displayName:"PaywallBarDek"})`
  ${({theme:e})=>s(e,"typography.definitions.utility.modal-body")};

  max-width: 460px;
  max-height: 72px;
  color: ${r("colors.interactive.base.black")};

  ${m} {
    margin: 8px auto 0;
    max-width: 327px;
  }

  ${p} {
    max-width: 324px;
  }
`,I=i.span.withConfig({displayName:"PaywallBarCopy"})`
  padding-right: 8px;
  color: ${r("colors.interactive.base.black")};
`,B=i.a.withConfig({displayName:"PaywallBarLink"})`
  &:hover {
    opacity: 0.8;
    text-decoration: underline;
  }
`,P=i.a.withConfig({displayName:"PaywallBarCTAButton"})`
  ${({theme:e})=>s(e,"typography.definitions.utility.button-core")};

  display: block;
  margin: 32px 0 16px;
  border-radius: 4px;
  background-color: ${r("colors.interactive.base.brand-primary")};
  width: 100%;
  max-width: 327px;
  text-align: center;
  text-decoration: none;
  line-height: 48px;
  color: ${r("colors.interactive.base.white")};

  &:hover {
    background-color: ${r("colors.interactive.base.brand-secondary")};
  }

  ${m} {
    margin: 16px auto;
  }

  ${p} {
    width: 320px;
  }
`,L=i(B).withConfig({displayName:"PaywallBarCTALink"})`
  text-decoration: underline;
  color: ${r("colors.interactive.base.black")};
`,A=i.img.withConfig({displayName:"PaywallBarImage"})`
  margin: auto;
  width: 200px;
  height: auto;
  object-fit: cover;

  ${u} {
    ${({size:e})=>"large"===e&&"width: 375px;"};
  }
`,H=i.img.withConfig({displayName:"PaywallBarTopImage"})`
  margin: auto;
  width: 113px;
  height: auto;
  object-fit: cover;
`,M=i.div.withConfig({displayName:"PaywallBarSignInContainer"})`
  line-height: 20px;
  ${m} {
    line-height: 18px;
  }
`,R=i.span.withConfig({displayName:"PaywallBarSignInCopy"})`
  ${({theme:e})=>s(e,"typography.definitions.utility.body")};
  color: ${r("colors.interactive.base.deemphasized")};
`,D=i(B).withConfig({displayName:"PaywallBarSignInLink"})`
  ${({theme:e})=>s(e,"typography.definitions.utility.button-utility")};
  color: ${r("colors.interactive.base.brand-primary")};
`;e.exports={Wrapper:b,ContentContainer:y,ExpandedContentWrapper:f,CollapsedContentWrapper:w,CollapsedCopyWrapper:v,CollapsedImage:C,ChevronButton:$,StyledChevron:k,Column:x,SubHedCopy:E,SubHedImage:S,Hed:T,Dek:N,Image:A,TopImage:H,CTAButton:P,CTALink:L,SignInContainer:M,SignInCopy:R,SignInLink:D,Copy:I}},86281:(e,t,o)=>{const i=o(26419),n=o(1601),a=o(51806),r=i;r.MobileImage=n,e.exports=a(r)},9445:(e,t,o)=>{const{renderToString:i}=o(65848),n=o(5556),a=o(96540),{useIntl:r}=o(3442),s=o(2768).A,{trackComponent:l}=o(92716),d=({className:e,issueDate:t,issueLink:o,originalHed:n})=>{a.useEffect((()=>{l("MagazineDisclaimer")}),[]);const{formatMessage:d}=r(),c=e=>i(a.createElement("a",{href:o||"/magazine/",dangerouslySetInnerHTML:{__html:e}}));return a.createElement("footer",{className:e,"data-testid":"MagazineDisclaimerWrapper",dangerouslySetInnerHTML:{__html:n?d(s.disclaimerWithHed,{issueDate:c(t),hed:n}):d(s.disclaimerNoHed,{issueDate:c(t)})}})};d.propTypes={className:n.string.isRequired,issueDate:n.string.isRequired,issueLink:n.string.isRequired,originalHed:n.string},d.displayName="Magazine Disclaimer",e.exports=d},24010:(e,t,o)=>{e.exports=o(9445)},2768:(e,t,o)=>{const i=o(3442);t.A=(0,i.defineMessages)({disclaimerNoHed:{id:"MagazineDisclaimer.DisclaimerNoHed",defaultMessage:"Published in the print edition of the {issueDate}, issue.",description:"disclaimer text without headline"},disclaimerWithHed:{id:"MagazineDisclaimer.DisclaimerWithHed",defaultMessage:"Published in the print edition of the {issueDate}, issue, with the headline “{hed}.”",description:"disclaimer text with headline"}})},49512:(e,t,o)=>{const i=o(5556),n=o(96540),a=o(10673),r=o(67685),{NLSecondaryOptionCheckBox:s}=o(94944),{trackComponent:l}=o(92716),d=({checked:e,dangerousLegend:t,formName:o,isDefaultChecked:i,isPending:d,onChangeHandler:c,optins:m})=>(n.useEffect((()=>{l("NewsletterSecondaryOptins")}),[]),n.createElement(a,{dangerousLegend:t,formName:o,isDisabled:d,items:m},m.map(((t,a)=>n.createElement(s,{as:r.Checkbox,...t,assistiveText:t.dangerousDek,formName:o,key:`${t.name}.${t.value}`,index:a,isChecked:e?e[t.id]:i,isDisabled:d,onChangeHandler:c})))));d.propTypes={checked:i.object,dangerousLegend:i.string.isRequired,formName:i.string.isRequired,isDefaultChecked:i.bool,isPending:i.bool,onChangeHandler:i.func,optins:i.arrayOf(i.shape({dangerousDek:i.string,name:i.string,newsletterId:i.number})).isRequired},e.exports=d},14340:(e,t,o)=>{e.exports=o(49512)},94944:(e,t,o)=>{Object.defineProperty(t,"__esModule",{value:!0}),t.NLSecondaryOptionCheckBox=void 0;const{default:i}=o(75999),n="20px";t.NLSecondaryOptionCheckBox=i.div.withConfig({displayName:"NLSecondaryOptionCheckBox"})`
  input[type='checkbox'] {
    width: ${n};
    height: ${n};
  }
`},75719:(e,t,o)=>{const i=o(32485),n=o(5556),a=o(96540),{useIntl:r}=o(3442),{useInView:s}=o(78391),{trackComponent:l}=o(92716),d=o(74398).A,c=o(72983),m=o(59376),p=o(89662),u=o(86659),{googleAnalytics:g}=o(90090),h=o(14340),b=o(26392),y=o(23074),f=o(80046),{NSWrapper:w,NSHeading:C,NSDek:v,NSPrivacy:$,NSRightContainer:k,DismissButton:x}=o(92628),{useState:E}=a,S=({children:e})=>e;function T({buttonLabel:e,children:t,className:o,customInvalidityMessages:n,dangerousDek:T,dangerousDisclaimer:N,dangerousHed:I,errors:B,formName:P,hasDangerousDisclaimerCheck:L,hasBeenDismissed:A,hasSubscribed:H,isDismissable:M,isEmailInvalid:R,isSubmitDisabled:D,newsletterId:_,onFocusHandler:O,onSubmitHandler:F,onDismissed:W,placeholder:U,position:G,recaptchaCallback:V,recaptchaSiteKey:j,setBeaconPostSubmitRenderMarks:z,textFieldAssistiveSubtext:q,textFieldLabel:K,textFieldName:Y,variations:{borderTop:J,borderBottom:X,persist:Q},variationName:Z}){a.useEffect((()=>{l("NewsletterSlice",Z)}),[Z]);const ee=r(),[te,oe]=E(A),ie=(e=>{if(e){if("top"===e)return b;if("bottom"===e)return y}return S})(Q);H&&z&&z();const[ne,ae]=s({threshold:.5,trackVisibility:!0,delay:100,triggerOnce:!0,skip:te});return ae&&g.emitUniqueGoogleTrackingEvent("newsletter-in-view",{newsletter:{newsletterId:_||0,newsletterPosition:G||""}}),!te&&a.createElement(ie,null,a.createElement(w,{ref:ne,className:i("newsletter-slice",o),hasBorderBottom:X,hasBorderTop:J},a.createElement(u.TwoUp,null,a.createElement("div",null,I&&a.createElement(C,{dangerouslySetInnerHTML:{__html:I}}),T&&a.createElement(v,{dangerouslySetInnerHTML:{__html:T}})),a.createElement(k,{isDismissable:M},a.createElement(c,{shouldHideValidationErrorText:!0,customInvalidityMessages:n,errors:B,name:P,onFocusHandler:O,onSubmitHandler:F},t,a.createElement(p.SingleLine,{ariaDescribedBy:"privacy-text",assistiveSubtext:q,buttonInputKind:"submit",buttonVariation:"Primary",buttonLabel:e,formName:P,isNeverStacked:!0,hasAttachedButton:!0,hideLabel:!0,isDisabled:D,isInvalid:R,isRequired:!0,label:K,name:Y,placeholder:U,type:"email"}),N&&!L&&a.createElement($,{id:"privacy-text",tabIndex:"-1"},a.createElement("span",{dangerouslySetInnerHTML:{__html:N}})),N&&L&&a.createElement(h,{optins:[{id:"privacy-text"+(G?`-${G}`:""),name:"nl-disclaimer-consent"+(G?`-${G}`:""),dangerousDek:N,value:"acceptDisclaimer",isRequired:!0}],formName:P,dangerousLegend:ee.formatMessage(d.newsletterSecondaryOptinsLegend)}),j&&a.createElement(m,{recaptchaCallback:V,recaptchaSiteKey:j,widgetId:"recaptcha-id-newsletter-slice"})),M&&a.createElement(x,{isIconButton:!0,ariaLabel:ee.formatMessage(d.dismissButton),onClickHandler:()=>{W(),oe(!0)},ButtonIcon:f})))))||null}S.displayName="NoPersistWrapper",T.propTypes={buttonLabel:n.string.isRequired,children:n.node,className:n.string,customInvalidityMessages:n.object,dangerousDek:n.string,dangerousDisclaimer:n.string,dangerousHed:n.string,errors:n.array,formName:n.string.isRequired,hasBeenDismissed:n.bool,hasDangerousDisclaimerCheck:n.bool,hasSubscribed:n.bool,isDismissable:n.bool,isEmailInvalid:n.bool,isSubmitDisabled:n.bool,newsletterId:n.oneOfType([n.number,n.string]),onDismissed:n.func,onFocusHandler:n.func,onSubmitHandler:n.func,placeholder:n.string,position:n.string,recaptchaCallback:n.func,recaptchaSiteKey:n.string,setBeaconPostSubmitRenderMarks:n.func,textFieldAssistiveSubtext:n.string,textFieldLabel:n.string.isRequired,textFieldName:n.string.isRequired,variationName:n.string,variations:n.shape({persist:n.oneOf(["top","bottom",!1]),borderBottom:n.bool,borderTop:n.bool})},T.defaultProps={hasBeenDismissed:!1,variations:{persist:!1,borderBottom:!0,borderTop:!0}},T.displayName="NewsletterSlice",e.exports=T},93744:(e,t,o)=>{const{asConfiguredComponent:i}=o(12892);e.exports=i(o(91924),"NewsletterSlice")},92628:(e,t,o)=>{Object.defineProperty(t,"__esModule",{value:!0}),t.DismissButton=t.NSRightContainer=t.NSPrivacy=t.NSDek=t.NSHeading=t.NSWrapper=void 0;const{default:i}=o(75999),{calculateSpacing:n,getColorToken:a}=o(26865),{BaseText:r}=o(76955),{INTERACTIVE:{timingButtonDefault:s},BREAKPOINTS:l}=o(96472),{cssVariablesGrid:d}=o(1123),c=o(73730),{ButtonLabel:m}=o(18974);t.NSWrapper=i.div.withConfig({displayName:"NSWrapper"})`
  position: relative;
  border: 0 solid
    ${({theme:e})=>a(e,"colors.discovery.lead.primary.divider")};
  border-top-width: ${({hasBorderTop:e})=>e?"1px":"0"};
  border-bottom-width: ${({hasBorderBottom:e})=>e?"1px":"0"};
  background-color: ${({theme:e})=>a(e,"colors.discovery.lead.primary.background")};
  padding: ${n(2)} 0;

  input {
    margin-top: 0;
  }
`,t.NSHeading=i(r).withConfig({displayName:"NSHeading"})``,t.NSHeading.defaultProps={as:"h2",bottomSpacing:1,colorToken:"colors.discovery.lead.primary.hed",typeIdentity:"typography.definitions.consumptionEditorial.subhed-break-secondary"},t.NSDek=i(r).withConfig({displayName:"NSDek"})``,t.NSDek.defaultProps={as:"p",colorToken:"colors.discovery.lead.primary.description",typeIdentity:"typography.definitions.discovery.description-core"},t.NSPrivacy=i(r).withConfig({displayName:"NSPrivacy"})``,t.NSPrivacy.defaultProps={as:"p",colorToken:"colors.interactive.base.dark",typeIdentity:"typography.definitions.utility.assistive-text"},t.NSRightContainer=i.div.withConfig({displayName:"NSRightContainer"})`
  ${m} {
    white-space: nowrap;
  }

  ${({isDismissable:e})=>e&&`\n    @media (min-width: ${l.md}) {\n     padding-right: ${n(7)};\n   }\n  `}
`,t.DismissButton=i(c.Utility).withConfig({displayName:"DismissButton"})`
  ${d()}

  position: absolute;
  top: ${n(1)};
  right: var(--grid-margin);
  transform: scale(0.5);
  transition: opacity ${s} ease-in;
  margin-right: ${n(-1)};
  padding: 0;

  &,
  &:focus,
  &:hover {
    border: 0;
    background-color: transparent;
  }

  &:focus,
  &:hover {
    opacity: 0.5;
  }
`},74398:(e,t,o)=>{const i=o(3442);t.A=(0,i.defineMessages)({dismissButton:{id:"NewsletterSlice.DismissButton",defaultMessage:"Dismiss Newsletter Slice",description:"ARIA label for the dismiss button"},newsletterSecondaryOptinsLegend:{id:"NewsletterSlice.NewsletterSecondaryOptinsLegend",defaultMessage:"Consent checks",description:"Legend for different opt ins for newsletters"}})},91924:(e,t,o)=>{const{asVariation:i}=o(81372),n=o(75719);n.PersistTop=i(n,"NewsletterSliceTop",{persist:"top",borderTop:!1,borderBottom:!0}),n.PersistBottom=i(n,"NewsletterSliceBottom",{persist:"bottom",borderTop:!0,borderBottom:!1}),e.exports=n},26569:(e,t,o)=>{const i=o(96540),n=o(5556),a=o(32485),{useEffect:r,useState:s}=i,l=o(76196),d=o(85253),{trackComponent:c}=o(92716),{NewsletterSlimLoggedInWrapper:m,NewsletterSlimLoggedInContentWrapper:p,NewsletterSlimLoggedInTextWrapper:u,NewsletterSlimLoggedInHed:g,NewsletterSlimLoggedInDek:h,NewsletterSlimLoggedInDisclaimer:b,NewsletterSlimLoggedInToggleWrapper:y}=o(75116),f=({className:e,dangerousDek:t,dangerousDisclaimer:o,dangerousHed:n,dangerousSuccessDisclaimer:f,dangerousSuccessHed:w,hasSubscribed:C,onToggleChecked:v,patternType:$})=>{i.useEffect((()=>{c("NewsletterSlimLoggedIn")}),[]);const[k,x]=s(!1),[E,S]=s(!1),[T,N]=s(!1);return r((()=>{C&&(k||x(!0),S(C),setTimeout((()=>{N(!0)}),300))}),[C,k,x]),r((()=>{k&&!C&&v(new CustomEvent("change"))}),[k,C,v]),i.createElement(m,{"data-testid":"NewsletterSlimLoggedInWrapper",className:e},i.createElement(p,null,i.createElement(u,null,n&&i.createElement(g,{className:a({"fade-in":T}),htmlFor:"switch-desc",dangerouslySetInnerHTML:{__html:T&&w?w:n},patternType:$}),t&&i.createElement(h,{dangerouslySetInnerHTML:{__html:t},patternType:$,hidden:T})),i.createElement(y,null,i.createElement(d,{id:"switch-desc",isChecked:k,isDisabled:E,isSuccess:E,onChange:e=>{e?.detail?.checked&&x(!0)},isControlled:!0,describedBy:"privacy-text"},i.createElement(l,null)))),o&&i.createElement(b,{id:"privacy-text"},i.createElement("span",{className:a({"fade-in":T}),dangerouslySetInnerHTML:{__html:T&&f?f:o}})))};f.propTypes={className:n.string,dangerousDek:n.string,dangerousDisclaimer:n.string,dangerousHed:n.string,dangerousSuccessDisclaimer:n.string,dangerousSuccessHed:n.string,hasSubscribed:n.bool,onToggleChecked:n.func,patternType:n.oneOf(["consumption","utility"])},f.defaultProps={hasSubscribed:!1,patternType:"consumption"},f.displayName="NewsletterSlimLoggedIn",e.exports=f},81704:(e,t,o)=>{const{asConfiguredComponent:i}=o(12892);e.exports=i(o(26569),"NewsletterSlimLoggedIn")},75116:(e,t,o)=>{const{default:i}=o(75999),{calculateSpacing:n,getColorToken:a,getTypographyStyles:r}=o(26865),{BaseText:s}=o(76955),l=i.div.withConfig({displayName:"NewsletterSlimLoggedInTextWrapper"})`
  width: 100%;

  .fade-in {
    animation-name: fadeInOpacity;
    animation-duration: 0.2s;
    animation-timing-function: ease-in-out;
    animation-iteration-count: 1;
    opacity: 1;
  }

  @keyframes fadeInOpacity {
    0% {
      opacity: 0.4;
    }

    100% {
      opacity: 1;
    }
  }
`,d=i.label.withConfig({displayName:"NewsletterSlimLoggedInHed"})`
  transition: all 0.2s ease-in-out;

  ${({patternType:e})=>r("utility"===e?"typography.definitions.utility.input-core":"typography.definitions.consumptionEditorial.subhed-aux-secondary")};

  margin-bottom: ${n(.5)};
`;d.defaultProps={colorToken:"colors.interactive.base.black"};const c=i(s).withConfig({displayName:"NewsletterSlimLoggedInDek"})`
  transition: all 0.2s ease-in-out;
  ${({patternType:e})=>r("utility"===e?"typography.definitions.utility.input-core":"typography.definitions.consumptionEditorial.description-embed")};
`;c.defaultProps={colorToken:"colors.interactive.base.dark"};const m=i(s).withConfig({displayName:"NewsletterSlimLoggedInDisclaimer"})`
  transition: all 0.2s ease-in-out;
  border-top: 1px solid ${a("colors.interactive.base.light")};
  padding-top: ${n(1)};

  span p a,
  a {
    && {
      color: ${a("colors.interactive.base.dark")};
    }
  }
`;m.defaultProps={as:"div",colorToken:"colors.interactive.base.dark",typeIdentity:"typography.definitions.utility.label"};const p=i.div.withConfig({displayName:"NewsletterSlimLoggedInContentWrapper"})`
  display: flex;
  justify-content: space-between;
  padding: ${n(1)} 0;
  min-height: 86px;
`,u=i.div.withConfig({displayName:"NewsletterSlimLoggedInWrapper"})`
  margin: ${n(7)} 0;
  border-top: 1px solid black;
  padding: 0;
`,g=i.div.withConfig({displayName:"NewsletterSlimLoggedInToggleWrapper"})`
  display: flex;
  align-items: stretch;
  justify-content: flex-end;
  width: 51px;
`;e.exports={NewsletterSlimLoggedInWrapper:u,NewsletterSlimLoggedInContentWrapper:p,NewsletterSlimLoggedInTextWrapper:l,NewsletterSlimLoggedInHed:d,NewsletterSlimLoggedInDek:c,NewsletterSlimLoggedInDisclaimer:m,NewsletterSlimLoggedInToggleWrapper:g}},69872:(e,t,o)=>{const i=o(32485),n=o(5556),a=o(96540),r=o(59376),s=o(89662),{googleAnalytics:l}=o(90090),{useViewportObserver:d}=o(55030),c=o(14340),m=o(45548),p=o(97504),u=o(88456),g=o(84050),h=o(76196),{createValidationErrorMessage:b}=o(88511),{trackComponent:y}=o(92716),{NewsletterSubscribeFormDangerousHed:f,NewsletterSubscribeFormDek:w,NewsletterSubscribeFormDisclaimer:C,NewsletterSubscribeFormValidation:v,NewsletterSubscribeFormHighImpactContent:$,NewsletterSubscribeFormHedDekWrapper:k,NewsletterSubscribeFormInputsWrapper:x,NewsletterSubscribeFormWrapper:E,NewsletterSubscribeFormButton:S}=o(69817);function T({buttonLabel:e,children:t,className:o,customInvalidityMessages:n,dangerousDek:T,dangerousDisclaimer:N,dangerousHed:I,dangerousMobileDek:B,errorPosition:P,errors:L,formName:A,hasAutoFocus:H,hasAttachedButtonForMobile:M,hasBackgroundColor:R,hasBackgroundColorForSubscribePage:D,hasDangerousDisclaimerCheck:_,hasAlternateNewsletterStyle:O,hasHighSidePadding:F,hasIcon:W,hasNoBottomPadding:U,hasSlimAlternateStyle:G,hasSubscribed:V,hasTopSpacer:j,hasCustomBorderTop:z,hasBottomSpacer:q,hideNewsletter:K,iconName:Y,isEmailInvalid:J,isSubmitDisabled:X,isSignedUpUser:Q,isTextFieldAlwaysStacked:Z,shouldApplySpacingForStackedTextField:ee,shouldApplyDarkBackgroundForTextField:te,newsletterId:oe,onFocusHandler:ie,onSubmitHandler:ne,placeholder:ae,recaptchaCallback:re,recaptchaSiteKey:se,setBeaconPostSubmitRenderMarks:le,sourceCode:de,textAlign:ce,textFieldAssistiveSubtext:me,textFieldLabel:pe,textFieldName:ue,textColor:ge,disclaimerColor:he,patternType:be,bgImageOneForHighImpactVariation:ye,bgImageTwoForHighImpactVariation:fe,variations:{newsletterPalette:we,isAggressive:Ce,isSlim:ve,isHighImpact:$e},variationName:ke,marketingPermissions:xe,siteCode:Ee}){a.useEffect((()=>{y("NewsletterSubscribeForm",ke)}),[ke]);const[Se,Te]=a.useState(!1),[Ne,Ie]=a.useState(!1);a.useEffect((()=>{const e=()=>{window.innerWidth<1025?Ie(!0):Ie(!1)};return window.addEventListener("resize",e),()=>window.removeEventListener("resize",e)}));const Be=p[Y]||p.NewsletterArrow,Pe="belowTextField"===P||Z,Le=e=>e&&e.length>0?Te(!0):Te(!1);V&&le&&le(),d(".newsletter-subscribe-form",void 0,(e=>{if(e){const e={newsletterId:oe||0};ve||(e.componentPosition="bottom");const t=ve?"newsletter-in-view-inlineslim":"newsletter-in-view";l.emitUniqueGoogleTrackingEvent(t,{newsletterStats:e})}}));if(Q)return a.createElement(S,{as:u.Primary,hasSubscribed:V,hasEnableIcon:!0,iconPosition:"before",label:V?"You’re signed up":"Sign up",btnStyle:V?"outlined":"filled",onClickHandler:()=>{V||ne()},ButtonIcon:V?h:g});const Ae=()=>a.createElement(E,{"data-testid":"NewsletterSubscribeFormWrapper",className:i("newsletter-subscribe-form",o),hasBackgroundColor:R,hasBackgroundColorForSubscribePage:D,hasSlimAlternateStyle:G,hasAlternateNewsletterStyle:O,sourceCode:de,hasTopSpacer:j,hasBottomSpacer:q,isAggressive:Ce,isAlwaysStacked:Z,isSlim:ve,hideNewsletter:K,isHighImpact:$e,patternType:be,isEmailInvalid:J,isInvalidForm:Se,newsletterPalette:we,hasHighSidePadding:F,shouldApplySpacingForStackedTextField:ee,shouldApplyDarkBackgroundForTextField:te,hasCustomBorderTop:z},a.createElement(k,{"data-testid":"NewsletterSubscribeFormHedDekWrapper",isHighImpact:$e},$e&&W&&a.createElement(Be,null),I&&a.createElement(f,{className:i({"newsletter-subscribe-form__hed":!V},o),hasSubscribed:V,hasNoBottomPadding:U,textAlign:ce,dangerouslySetInnerHTML:{__html:I},newsletterPalette:we,textColor:ge}),T&&a.createElement(w,{className:"newsletter-subscribe-form__dek",dangerouslySetInnerHTML:{__html:Ne&&B?B:T},textColor:ge})),a.createElement(x,{"data-testid":"NewsletterSubscribeFormInputsWrapper",isHighImpact:$e},!V&&a.createElement(v,{customInvalidityMessages:n,errors:L,name:A,onFocusHandler:ie,onSubmitHandler:ne,validationClassName:"newsletter-subscribe-form__validation-description",onInvalidFormHandler:Le,onSubmitAttemptHandler:Le,errorPosition:P},t,$e||ve||"belowTextField"===P?a.createElement(m.Consumer,null,(t=>a.createElement(s.SingleLine,{ariaDescribedBy:"privacy-text",assistiveSubtext:me,buttonInputKind:"submit",buttonInverted:we,buttonLabel:e,formName:A,isAlwaysStacked:Pe,hasAttachedButton:!0,hasAutoFocus:H,isDisabled:X,isInvalid:J||t?.length>0,isRequired:!0,label:pe,name:ue,placeholder:ae,type:"email",errorText:t&&t.length>0?b(t):null,marketingPermissions:xe,errorPosition:P,shouldEnableErrorSuggestions:!0}))):a.createElement(s.SingleLine,{ariaDescribedBy:"privacy-text",assistiveSubtext:me,buttonInputKind:"submit",buttonInverted:we,buttonLabel:e,formName:A,isAlwaysStacked:Z,hasAutoFocus:H,hasAttachedButton:!0,hasAttachedButtonForMobile:M,isDisabled:X,isInvalid:J,isRequired:!0,label:pe,name:ue,placeholder:ae,type:"email",marketingPermissions:xe}),N&&!_&&a.createElement(C,{id:"privacy-text",tabIndex:"-1",textAlign:ce,disclaimerColor:he,siteCode:Ee,hasAlternateNewsletterStyle:O},a.createElement("span",{dangerouslySetInnerHTML:{__html:N}})),N&&_&&a.createElement(c,{optins:[{id:"privacy-text",name:"Disclaimer consent",dangerousDek:N,value:"acceptDisclaimer",isRequired:!0}],formName:A,dangerousLegend:"Consent checks"}),se&&a.createElement(r,{recaptchaCallback:re,recaptchaSiteKey:se,widgetId:"recaptcha-id-newsletter-subscribe-form"}))));return $e?a.createElement($,{"data-testid":"NewsletterSubscribeFormHighImpactContent",bgImageOneForHighImpactVariation:ye,bgImageTwoForHighImpactVariation:fe,isHighImpact:$e},a.createElement(Ae,null)):a.createElement(Ae,null)}T.propTypes={bgImageOneForHighImpactVariation:n.string,bgImageTwoForHighImpactVariation:n.string,buttonLabel:n.string.isRequired,children:n.node,className:n.string,customInvalidityMessages:n.object,dangerousDek:n.string,dangerousDisclaimer:n.string,dangerousHed:n.string,dangerousMobileDek:n.string,disclaimerColor:n.string,errorPosition:n.oneOf(["belowButton","belowTextField"]),errors:n.array,formName:n.string.isRequired,hasAlternateNewsletterStyle:n.bool,hasAttachedButtonForMobile:n.bool,hasAutoFocus:n.bool,hasBackgroundColor:n.bool,hasBackgroundColorForSubscribePage:n.bool,hasBottomSpacer:n.bool,hasCustomBorderTop:n.bool,hasDangerousDisclaimerCheck:n.bool,hasHighSidePadding:n.bool,hasIcon:n.bool,hasNoBottomPadding:n.bool,hasSlimAlternateStyle:n.bool,hasSubscribed:n.bool,hasTopSpacer:n.bool,hideNewsletter:n.bool,iconName:n.string,isEmailInvalid:n.bool,isSignedUpUser:n.bool,isSubmitDisabled:n.bool,isTextFieldAlwaysStacked:n.bool,marketingPermissions:n.func,newsletterId:n.oneOfType([n.number,n.string]),onFocusHandler:n.func,onSubmitHandler:n.func,patternType:n.oneOf(["consumption","utility"]),placeholder:n.string,recaptchaCallback:n.func,recaptchaSiteKey:n.string,setBeaconPostSubmitRenderMarks:n.func,shouldApplyDarkBackgroundForTextField:n.bool,shouldApplySpacingForStackedTextField:n.bool,siteCode:n.string,sourceCode:n.string,textAlign:n.oneOf(["center","left"]),textColor:n.string,textFieldAssistiveSubtext:n.string,textFieldLabel:n.string.isRequired,textFieldName:n.string.isRequired,variationName:n.string,variations:n.shape({newsletterPalette:n.string,isAggressive:n.bool,isSlim:n.bool,isHighImpact:n.bool})},T.defaultProps={disclaimerColor:"dark",errorPosition:"belowButton",hasAlternateNewsletterStyle:!1,hasAttachedButtonForMobile:!1,hasAutoFocus:!1,hasBackgroundColor:!1,hasBackgroundColorForSubscribePage:!1,hasBottomSpacer:!1,hasCustomBorderTop:!1,hasHighSidePadding:!1,hasIcon:!0,hasNoBottomPadding:!1,hasSlimAlternateStyle:!1,hasTopSpacer:!1,hideNewsletter:!1,patternType:"consumption",shouldApplyDarkBackgroundForTextField:!1,shouldApplySpacingForStackedTextField:!1,textAlign:"center",textColor:"light",variations:{newsletterPalette:"standard"}},T.displayName="NewsletterSubscribeForm",e.exports=T},36791:(e,t,o)=>{const{asConfiguredComponent:i}=o(12892);e.exports=i(o(78409),"NewsletterSubscribeForm")},69817:(e,t,o)=>{const{default:i,css:n}=o(75999),{calculateSpacing:a,getColorToken:r,getDecoration:s,getTypographyStyles:l,getLinkStyles:d,getZIndex:c,styledProperty:m}=o(26865),{BREAKPOINTS:p}=o(96472),u=o(72983),{TextFieldButton:g,TextFieldLabel:h,TextFieldInputContainer:b,TextFieldControlInput:y,TextFieldErrorText:f,TextFieldLabelText:w,TextFieldWrapper:C}=o(60434),{UtilityBodyTextContent:v}=o(40437),{UtilityValidationDescriptionError:$,UtilityValidationDescriptionErrors:k,UtilityValidationDescriptionHeading:x,UtilityValidationDescriptionWrapper:E}=o(69195),S=n`
  ${({theme:e,disclaimerColor:t})=>t?`color: ${r(e,`colors.interactive.base.${t}`)}`:`${r("colors.interactive.base.dark")}`};
`,T=i(u).withConfig({displayName:"NewsletterSubscribeFormValidation"})`
  ${({errorPosition:e})=>"belowTextField"===e&&n`
      ${k} {
        display: none;
      }
      ${E} {
        margin-bottom: 0;
        padding: 0;
      }
    `}
  ${C} {
    margin-bottom: ${a(1)};
  }
  ${w} {
    color: ${r("colors.discovery.body.light.heading")};
  }
`,N=n`
  ${l("typography.definitions.discovery.hed-feature")};
  margin: ${a(5)} auto auto auto;
  ${({hasNoBottomPadding:e})=>e?`padding-bottom: ${a(0)};`:`padding-bottom: ${a(2)};`}
  text-align: center;
  ${({theme:e,textColor:t})=>t?`color: ${r(e,`colors.discovery.body.${t}.heading`)}`:`${r("colors.discovery.body.light.heading")}`};
  @media (min-width: ${p.md}) {
    margin-top: ${a(2)};
  }

  ${({theme:e})=>l(e,"typography.definitions.discovery.hed-feature")}
`,I=n`
  ${l("typography.definitions.discovery.hed-core-primary")};
  margin: ${a(4)} auto ${a(1)} auto;
  text-align: center;
  ${({theme:e,textColor:t})=>t?`color: ${r(e,`colors.discovery.body.${t}.heading`)}`:`${r("colors.discovery.body.light.heading")}`};
  @media (min-width: ${p.md}) {
    margin-top: ${a(5)};
    margin-bottom: ${a(5)};
  }
`,B=i.div.withConfig({displayName:"NewsletterSubscribeFormDisclaimer"})`
  ${l("typography.definitions.utility.assistive-text")}
  grid-column-start: 2;
  ${S}

  a {
    ${S}
  }
  ${({hasAlternateNewsletterStyle:e})=>e&&n`
      color: ${r("colors.interactive.base.dark")};

      a {
        ${({theme:e})=>d(e,"colors.consumption.body.standard.link","colors.consumption.body.standard.link-hover")};
      }
    `}
  /* TODO: we can remove this brand specific check once we get solution with BI */
  ${({hasAlternateNewsletterStyle:e,siteCode:t})=>e&&["PITCHFORK"].includes(t)&&n`
      && {
        a {
          color: ${r("colors.interactive.base.dark")};
        }
      }
    `}
`,P=n`
  color: ${r("colors.interactive.base.white")};
`,L=i.h3.withConfig({displayName:"NewsletterSubscribeFormDangerousHed"})`
  ${({hasSubscribed:e})=>e?I:N}

  ${({textAlign:e,hasSubscribed:t})=>e&&!1===t&&n`
      text-align: ${e};
    `}
    ${({newsletterPalette:e})=>"inverted"===e?P:""};
`,A=n`
  && {
    margin-top: ${a(2)};
    padding: ${({hasHighSidePadding:e})=>e?`${a(6)} ${a(30)}`:`${a(6)} ${a(4)}`};
    @media (max-width: ${p.md}) {
      padding: ${a(6)} ${a(5)};
    }
  }

  ${L} {
    ${m("hasSubscribed",!0,l("typography.definitions.discovery.hed-bulletin-secondary"))}
  }

  ${C} {
    ${m("hasAttachedButton",!0," margin-bottom: 0")}
  }

  ${y} {
    &::placeholder {
      color: ${r("colors.interactive.base.light")};
    }
  }
`,H=i.div.withConfig({displayName:"NewsletterSubscribeFormDek"})`
  ${l("typography.definitions.discovery.description-feature")};
  margin: ${a(2)} auto ${a(3)} auto;
  text-align: center;
  ${({theme:e,textColor:t})=>t?`color: ${r(e,`colors.discovery.body.${t}.description`)}`:`${r("colors.discovery.body.light.description")}`};

  @media (min-width: ${p.md}) {
    margin-top: ${a(3)};
    margin-bottom: ${a(4)};
  }
`,M=n`
  ${y} {
    border-color: ${r("colors.discovery.body.light.heading")};
  }
`,R="\n  margin: 0;\n  padding: 0;\n  text-align: left;\n\n  ul li {\n    margin-left: 0;\n  }\n  display: none;\n",D=n`
  && {
    ${({hasCustomBorderTop:e,theme:t})=>e?`border-top: 1px solid ${r(t,"colors.consumption.lead.standard.divider")};`:"border-top: 1px solid black;"}
    margin: ${a(7)} 0;
    padding: 0;
  }

  ${L} {
    ${({patternType:e})=>l("utility"===e?"typography.definitions.utility.input-core":"typography.definitions.consumptionEditorial.subhed-aux-secondary")}

    margin: 0;
    margin-top: ${a(1)};
    padding: 0;
    height: fit-content;
    text-align: left;
    color: ${r("colors.interactive.base.black")};
    @media (min-width: 0) and (max-width: ${p.md}) {
      width: fit-content;
      height: fit-content;
    }
  }

  ${H} {
    ${({patternType:e})=>l("utility"===e?"typography.definitions.utility.input-core":"typography.definitions.consumptionEditorial.description-embed")};
    margin: 0;
    margin-top: ${a(.5)};
    padding: 0;
    height: fit-content;
    text-align: left;
    color: ${r("colors.interactive.base.dark")};
    @media (min-width: 0) and (max-width: ${p.md}) {
      width: fit-content;
      height: fit-content;
    }
  }

  ${B} {
    ${l("typography.definitions.utility.label")};
    margin: 0;
    margin-top: ${a(1)};

    a,
    a:not(.button):link,
    a:not(.button):visited {
      color: ${r("colors.interactive.base.dark")};
    }
    ${({hasAlternateNewsletterStyle:e})=>e&&n`
        ${l("typography.definitions.utility.assistive-text")}
        color: ${r("colors.interactive.base.dark")};

        a,
        a:not(.button):link,
        a:not(.button):visited {
          ${({theme:e})=>d(e,"colors.consumption.body.standard.link","colors.consumption.body.standard.link-hover")};
          text-decoration: none;
        }
      `}
  }

  ${({hasSubscribed:e})=>e?` border-top: 2px solid black;\n    padding-top: ${a(2)};\n    text-align: left;\n    font-size: 20px;`:`margin: 0;\n    border-top: 2px solid black;\n    padding: ${a(1.25)} 0 ${a(.75)} 0;\n    line-height: 16.8px;\n    font-size: 14px;`}

  ${E} {
    ${R}
  }

  ${C} {
    margin-top: ${a(1)};
    margin-bottom: 0;
    ${m("isAlwaysStacked",!0,`gap: ${a(1)};`)}
  }

  ${g} {
    ${({theme:e})=>l(e,"typography.definitions.utility.button-utility")}

    margin-left: ${a(1.25)};
    border: none;
    background-color: ${r("colors.interactive.base.black")};
    color: ${r("colors.interactive.base.white")};
    ${m("isAlwaysStacked",!0,"margin-left: 0;")}

    &:hover {
      background-color: ${r("colors.interactive.base.brand-primary")};
    }
    @media only screen and (min-device-width: 0) and (max-device-width: 767px) {
      margin-left: 0;
    }
    @media (min-device-width: ${p.md}) {
      min-width: 88px;
    }
  }

  ${y} {
    ${l("typography.definitions.utility.input-core")};

    margin: 0;
    border-color: ${e=>e.isEmailInvalid||e.isInvalidForm?r("colors.interactive.feedback.invalid-primary"):r("colors.interactive.base.black")};
    padding: ${a(1)} ${a(18.625)}
      ${a(1)} ${a(1.5)};
    color: ${r("colors.interactive.base.black")};

    &::placeholder {
      color: ${r("colors.interactive.base.dark")};
    }

    &:active {
      color: ${r("colors.interactive.base.black")};
    }
    @media (min-width: 0) and (max-width: ${p.md}) {
      display: inline;
      padding: ${a(1)};
    }
  }

  ${b} {
    @media (min-width: 0) and (max-width: ${p.md}) {
      display: inline-block;
      width: 100%;
    }
  }

  ${h} {
    @media (min-width: 0) and (max-width: ${p.md}) {
      width: 100%;
    }
  }

  ${w} {
    ${l("typography.definitions.utility.assistive-text")};
    position: relative;
    float: left;
    z-index: ${c("content")};
    margin-bottom: ${a(-1)};
    margin-left: ${a(1.375)};
    background-color: white;
    padding: 0 ${a(.375)};
    color: ${r("colors.interactive.base.black")};
  }

  ${f} {
    margin-top: ${a(1)};
  }
`,_=n`
  ${D}
`,O=n`
  ${D}

  ${L} {
    margin-top: ${a(2)};
  }

  ${w} {
    margin-bottom: ${a(1)};
  }

  ${B} {
    ${l("typography.definitions.utility.assistive-text")}
    border-bottom: 1px solid black;
    padding-bottom: ${a(2)};

    a,
    a:not(.button):link,
    a:not(.button):visited {
      text-decoration: underline;
    }
    ${({hasAlternateNewsletterStyle:e})=>e&&n`
        ${l("typography.definitions.utility.assistive-text")}
        color: ${r("colors.interactive.base.dark")};

        a,
        a:not(.button):link,
        a:not(.button):visited {
          ${({theme:e})=>d(e,"colors.consumption.body.standard.link","colors.consumption.body.standard.link-hover")};
        }
      `}

    @media (max-width: ${p.md}) {
      margin-top: ${a(1.5)};
    }
  }

  ${H} {
    color: ${r("colors.interactive.base.black")};
  }

  ${w} {
    ${l("typography.definitions.utility.label")}
    z-index: 0;
    margin: 0;
    margin-bottom: ${a(1)};
    padding: 0;
  }
`,F=n`
  ${N} {
    color: ${r("colors.interactive.base.white")};
  }

  ${H} {
    ${l("typography.definitions.foundation.title-primary")};
    color: ${r("colors.interactive.base.brand-secondary")};
    font-size: 14px;
  }
`,W=n`
  && {
    .newsletter-subscribe-form__hed {
      margin-top: ${a(2)};
      line-height: 33px;
      font-size: 36px;
    }

    .newsletter-subscribe-form__dek {
      margin-bottom: 0;
    }

    .text-field--error .text-field__control--input {
      border-color: ${r("colors.interactive.feedback.invalid-primary")};
    }

    .text-field--activated > .button {
      border: none;
      background: ${r("colors.interactive.base.black")};
    }

    .text-field--activated > .button:hover {
      border: none;
      background: ${r("colors.interactive.base.brand-primary")};
    }
    display: grid;
    margin: ${a(2)} 0;
    padding: ${a(1.5)} 0;
  }

  ${L} {
    ${l("typography.definitions.consumptionEditorial.subhed-break-primary")};

    grid-column-end: 4;
    grid-column-start: 1;
    margin: ${a(2)} ${a(0)};
    padding: 0;
    text-align: left;
    text-transform: uppercase;
    letter-spacing: 1.5px;
    color: ${r("colors.consumption.body.standard.body")};
    font-weight: 500;

    @media (min-width: 0) and (max-width: ${p.md}) {
      margin: ${a(2)} ${a(0)}
        ${a(0)} ${a(0)};
      padding: 0;
      width: fit-content;
      height: fit-content;
      line-height: 33px;
      letter-spacing: 1.5px;
      font-size: 36px;
      font-weight: 500;
    }
  }

  ${H} {
    ${l("typography.definitions.consumptionEditorial.description-embed")};

    grid-column-end: 4;
    grid-column-start: 2;
    margin: 0;
    margin-bottom: ${a(0)};
    padding: 0;
    text-align: left;
    line-height: 21px;
    color: ${r("colors.consumption.body.standard.body")};
    font-size: 15px;
    font-weight: 400;

    @media (min-width: ${p.md}) {
      margin-bottom: 0;
    }
  }

  ${B} {
    margin-top: ${a(1)};
    color: ${r("colors.interactive.base.dark")};

    a,
    a:not(.button):link,
    a:not(.button):visited {
      color: ${r("colors.interactive.base.dark")};
    }

    ${({hasAlternateNewsletterStyle:e})=>e&&n`
        ${l("typography.definitions.utility.assistive-text")}
        color: ${r("colors.interactive.base.dark")};

        a,
        a:not(.button):link,
        a:not(.button):visited {
          ${({theme:e})=>d(e,"colors.consumption.body.standard.link","colors.consumption.body.standard.link-hover")};
        }
      `}
  }

  ${({hasSubscribed:e})=>e?`\n    padding-top: ${a(2)};\n    text-align: left;\n    font-size: 20px;`:`margin: 0;\n    padding: ${a(1.25)} 0 ${a(.75)} 0;\n    line-height: 16.8px;\n    font-size: 14px;`}

  ${E} {
    ${R}
  }

  ${$} {
    margin-left: 0;
  }

  ${k} {
    margin: 0;
    padding: 0 0 ${a(.75)} 0;
  }

  ${x} {
    margin: 0;
  }

  ${C} {
    ${m("hasAttachedButton",!0,`\n      @media (max-width: ${p.md}) {\n        display: grid;\n        grid-template-columns: repeat(1, 1fr);\n        grid-template-rows: repeat(2, 1fr);\n      }`)}
  }

  ${g} {
    ${({theme:e})=>l(e,"typography.definitions.utility.button-utility")}

    ${({shouldApplySpacingForStackedTextField:e})=>e?`margin-top: ${a(2)};`:`margin-left: ${a(1.25)};`}
    ${({shouldApplySpacingForStackedTextField:e})=>e?`border-color: ${r("colors.interactive.base.black")};\n          background: ${r("colors.interactive.base.black")};\n          background-color: ${r("colors.interactive.base.black")};`:`border-color: ${r("colors.interactive.base.light")};\n          background: ${r("colors.interactive.base.light")};\n          background-color: ${r("colors.interactive.base.light")};`}
    
    min-width: 100px;

    &:hover {
      border-color: ${r("colors.interactive.base.black")};
      background-color: ${r("colors.interactive.base.black")};
    }

    @media (max-width: ${p.md}) {
      grid-row-end: 2;
      grid-row-start: 2;
      margin-left: 0;
    }
  }

  ${y} {
    margin: 0;
    padding: ${a(1)} ${a(1)}
      ${a(1)} ${a(1)};
    color: ${r("colors.interactive.base.black")};

    ${l("typography.definitions.utility.input-core")};

    &::placeholder {
      color: ${r("colors.interactive.base.light")};
    }

    &:active {
      color: ${r("colors.discovery.body.light.heading")};
      border-color: ${r("colors.interactive.base.black")}
        ${g} {
        background: ${r("colors.interactive.base.light")};
      }
    }
  }

  ${b} {
    width: 100%;
    @media (max-width: ${p.md}) {
      grid-row-end: 2;
      grid-row-start: 2;
    }
  }

  ${h} {
    margin-top: ${a(1.5)};
  }

  ${h} {
    ${m("isActivated",!0,M)}
  }

  ${f} {
    ${y} {
      border-color: #eb0000;
    }
  }

  ${w} {
    position: relative;
    float: left;
    z-index: ${c("content")};
    margin-bottom: ${a(-1)};
    margin-left: ${a(1)};
    background-color: white;
    padding: 0 ${a(1)};
    color: ${r("colors.interactive.base.light")};
    ${l("typography.definitions.utility.assistive-text")};
  }
`,U=i.div.withConfig({displayName:"NewsletterSubscribeFormHighImpactContent"})`
  display: grid;
  justify-content: center;
  @media (max-width: ${p.md}) {
    grid-column: 1/-1;
  }
  @media (min-width: ${p.lg}) {
    grid-column: 2 / span 6;
  }

  ${({isHighImpact:e})=>!0===e&&n`
      grid-column-end: 12;
      grid-column-start: 1;
      margin: ${a(2)} 0;
      padding: ${a(5)} ${a(3)}
        ${a(6)};
      ${({bgImageOneForHighImpactVariation:e,bgImageTwoForHighImpactVariation:t})=>e&&t?n`
            background-image: url(${e}),
              url(${t});
            background-size: 100% 50%, 100% 50%;
            background-repeat: no-repeat;
            background-position: top, bottom;
          `:e?n`
            background-image: url(${e});
            background-size: cover;
          `:t?n`
            background-image: url(${t});
            background-size: cover;
          `:""}
      @media (min-width: ${p.md}) {
        align-items: center;
        height: 600px;
        ${({bgImageOneForHighImpactVariation:e,bgImageTwoForHighImpactVariation:t})=>e&&t?n`
              background-image: url(${e}),
                url(${t});
              background-repeat: no-repeat;
              background-position: left, right;
              background-size: 50% 100%, 50% 100%;
            `:e?n`
              background-image: url(${e});
              background-size: cover;
            `:t?n`
              background-image: url(${t});
              background-size: cover;
            `:""}
      }
    `}
`,G=i.div.withConfig({displayName:"NewsletterSubscribeFormHedDekWrapper"})`
  ${({isHighImpact:e})=>!e&&n`
      > :first-child {
        margin-top: 0;
      }
    `};
  ${({isHighImpact:e})=>!0===e&&n`
      grid-column-end: 4;
      grid-column-end: 12;
      grid-column-start: 1;
      grid-column-start: 1;
      grid-row-end: 1;
      grid-row-start: 1;
      margin: ${a(5)} ${a(3)}
        ${a(3)} ${a(3)};
      padding: 0;
      @media (min-width: ${p.md}) and (max-width: ${p.lg}) {
        grid-column-end: 1;
        grid-column-start: 1;
        grid-row-end: 1;
        grid-row-start: 1;
        margin: ${a(4)} ${a(2)}
          ${a(5)} ${a(4)};
      }
      @media (min-width: 1025px) {
        grid-column-end: 1;
        grid-column-start: 1;
        grid-row-end: 1;
        grid-row-start: 1;
        margin: ${a(7)} ${a(2)}
          ${a(8)} ${a(4)};
      }
    `}
`,V=i.div.withConfig({displayName:"NewsletterSubscribeFormInputsWrapper"})`
  ${({isHighImpact:e})=>!0===e&&n`
      grid-column-end: 12;
      grid-column-start: 1;
      grid-row-end: 2;
      grid-row-start: 2;
      margin: ${a(0)} ${a(3)}
        ${a(6)} ${a(3)};
      padding: 0;
      @media (min-width: ${p.md}) and (max-width: ${p.lg}) {
        grid-column-end: 2;
        grid-column-start: 2;
        grid-row-end: 1;
        grid-row-start: 1;
        align-self: center;
        margin: ${a(4)} ${a(4)}
          ${a(5)} ${a(2)};
      }
      @media (min-width: 1025px) {
        grid-column-end: 2;
        grid-column-start: 2;
        grid-row-end: 1;
        grid-row-start: 1;
        align-self: center;
        margin: ${a(7)} ${a(4)}
          ${a(8)} ${a(2)};
      }
    `}
`,j=i.div.withConfig({displayName:"NewsletterSubscribeFormWrapper"})`
  ${N} {
    ${({hasAlternateNewsletterStyle:e})=>e&&n`
        text-align: left;
      `}
  }

  ${g} {
    ${({hasAlternateNewsletterStyle:e})=>e&&n`
        margin-left: ${a(0)};
      `}
  }

  ${({isHighImpact:e})=>!1===e&&n`
      > :first-child {
        margin-top: 0;
      }

      > :last-child {
        margin-bottom: 0;
      }
    `}

  margin-top: ${({hasTopSpacer:e})=>e?`${a(2)}`:"none"};

  margin-bottom: ${({hasBottomSpacer:e})=>e?`${a(4)}`:"none"};

  padding: ${a(4)} 0;

  ${({theme:e})=>s(e,"backgroundImagePrimary")};

  @media (min-width: ${p.md}) {
    padding: ${a(4)} 0;
  }

  ${v} {
    color: ${({theme:e})=>r(e,"colors.discovery.body.light.description")};

    a {
      color: ${({theme:e})=>r(e,"colors.discovery.body.light.description")};
    }
  }

  ${({isAggressive:e})=>e?A:""};

  ${({isSlim:e,hasSlimAlternateStyle:t})=>e?t?O:_:""}

  ${({isHighImpact:e})=>e?W:""};

  ${({newsletterPalette:e})=>"inverted"===e?F:""};

  ${({hasBackgroundColor:e,hasBackgroundColorForSubscribePage:t,sourceCode:o})=>(t&&"subscribe-page"===o||e)&&n`
          background: ${r("colors.discovery.body.light.background")};
        `}

  ${({isHighImpact:e})=>!0===e&&n`
      && {
        margin: 0;
        background: ${r("colors.discovery.body.white.background")};
        padding: 0;
        justify-self: center;
        @media (min-width: ${p.md}) and (max-width: ${p.lg}) {
          grid-template-columns: 1fr 1fr;
          margin: 0;
          padding: 0;
          width: 600px;
          justify-self: center;
        }
        @media (min-width: 1025px) {
          grid-template-columns: 1fr 1fr;
          margin: 0;
          padding: 0;
          max-width: 930px;
          justify-self: center;
        }
      }
    `}
    ${({hideNewsletter:e})=>e&&"display: none;\n    "}
`,z=i.button.withConfig({displayName:"NewsletterSubscribeFormButton"})`
  margin-top: 0;
  border-radius: 4px;
  font-size: 1rem;

  .button__icon-container {
    fill: ${r("colors.interactive.base.white")};
  }

  ${({hasSubscribed:e})=>e&&n`
      .button__icon-container {
        fill: ${r("colors.interactive.base.brand-primary")};
      }

      &:hover {
        background-color: ${r("colors.interactive.base.white")};
        color: ${r("colors.interactive.base.brand-primary")};
      }
    `}
`;e.exports={newsletterSubscribeFormAggressive:A,NewsletterSubscribeFormDangerousHed:L,NewsletterSubscribeFormDek:H,NewsletterSubscribeFormDisclaimer:B,NewsletterSubscribeFormValidation:T,newsletterSubscribeFormHedStyles:N,newsletterSubscribeFormInverted:F,newsletterSubscribeFormSlim:_,NewsletterSubscribeFormHedDekWrapper:G,NewsletterSubscribeFormInputsWrapper:V,newsletterSubscribeFormHighImpact:W,NewsletterSubscribeFormHighImpactContent:U,NewsletterSubscribeFormWrapper:j,NewsletterSubscribeFormButton:z}},78409:(e,t,o)=>{const{asVariation:i}=o(81372),n=o(69872);n.NLSubscribeInverted=i(n,"NLSubscribeInverted",{newsletterPalette:"inverted"}),n.Aggressive=i(n,"Aggressive",{isAggressive:!0},{textAlign:"left",hasBackgroundColor:!0}),n.Slim=i(n,"Slim",{isSlim:!0},{textAlign:"left",hasBackgroundColor:!1}),n.HighImpact=i(n,"HighImpact",{isHighImpact:!0},{textAlign:"left",hasBackgroundColor:!1}),n.AggressiveCenter=i(n,"AggressiveCenter",{isAggressive:!0},{textAlign:"center",hasBackgroundColor:!1}),e.exports=n},53151:(e,t,o)=>{const i=o(32485),n=o(5556),a=o(96540),r=o(71284),{PaywallBarWrapper:s}=o(4958),{trackComponent:l}=o(92716),d=function(e){a.useEffect((()=>{l("PaywallBar")}),[]);const{className:t,paywall:o,position:n,visibility:d}=e,c=o.isMuted||d.footer;return a.createElement(s,{className:i("paywall-bar",t),isVisible:!c},a.createElement(r,{className:"paywall-bar__consumer-marketing-unit",position:n,aria:{"aria-live":"polite",...c&&{"aria-hidden":!0}}}))};d.propTypes={className:n.string,paywall:n.object,position:n.string,visibility:n.shape({footer:n.bool})},d.defaultProps={position:"paywall-bar-call-to-action"},e.exports=d},51810:(e,t,o)=>{const i=o(49870),{connectDomain:n}=o(57744),{withVisibilityState:a}=o(15356),r=o(53151),s=i([n("paywall"),a({name:"footer",className:"site-footer"})]);e.exports=s(r)},4958:(e,t,o)=>{const i=o(75999).default,{getColorToken:n}=o(26865),a=i.aside.withConfig({displayName:"PaywallBarWrapper"})`
  position: fixed;
  right: 0;
  bottom: 0;
  left: 0;
  transform: translateY(100%);
  background: ${n("colors.background.adContainer.special")};
  width: 100%;
  height: auto;

  ${({isVisible:e})=>e&&"\n    transform: translateY(0);\n  "};

  .consumer-marketing-unit__slot--paywall-bar-call-to-action {
    height: 0;
  }

  @media print {
    display: none;
  }
`;e.exports={PaywallBarWrapper:a}},83979:(e,t,o)=>{const i=o(32485),n=o(5556),a=o(96540),{PaywallModalWrapper:r,ConsumerMarketingUnitWrapper:s}=o(81682),{trackComponent:l}=o(92716),d=function(e){a.useEffect((()=>{l("PaywallModal")}),[]);const{className:t,position:o}=e;return a.createElement(r,{className:i("paywall-modal",t)},a.createElement(s,{className:"paywall-modal__consumer-marketing-unit",position:o,aria:{"aria-live":"assertive"}}))};d.propTypes={className:n.string,position:n.string},d.defaultProps={position:"paywall-modal-call-to-action"},e.exports=d},97438:(e,t,o)=>{e.exports=o(83979)},81682:(e,t,o)=>{const i=o(75999).default,n=o(71284),a=i.aside.withConfig({displayName:"PaywallModalWrapper"})`
  position: fixed;
  top: 0;
  transition: height 0s, width 0s;
  overflow: hidden;

  @media print {
    display: none;
  }

  .cns-ads-container div {
    display: none;
  }
`,r=i(n).withConfig({displayName:"ConsumerMarketingUnitWrapper"})``;e.exports={PaywallModalWrapper:a,ConsumerMarketingUnitWrapper:r}},41160:(e,t,o)=>{const i=o(96540),{useIntl:n}=o(3442),a=o(5556),{connector:r}=o(57744),s=o(74992),{googleAnalytics:l}=o(90090),d=o(34187),{PaymentGateway:c}=o(92807),m=o(19607),{useOnAdFilled:p}=o(1184),u=o(34472).A,{trackComponent:g}=o(92716),{trackNavigationEvent:h,extractStrategyFromURL:b}=o(14307),{AsideAdListItem:y,RecircMostPopularWrapper:f,RecircMostPopularContiner:w,RecircMostPopularHeading:C,RecircMostPopularHeadingLogo:v,RecircMostPopularItems:$,RecircMostPopularFooter:k,RecircMostPopularFooterLink:x,RecircMostPopularSummaryItem:E}=o(16302),S={},T=e=>{const{applicationID:t,bylineVariation:o,categories:a,recommended:r,categoriesMap:T,contentTypes:N,counterSuffix:I,excludeCategories:B,hasAd:P,hasDiscoveryBodyNumbers:L,hasNoBorderHeading:A,hasRubricHeading:H,hasRule:M,hasThinBorderHeading:R,shouldHideRubric:D,shouldHideSubHed:_,shouldUseDiscoveryColorToken:O,shouldUseDiscoveryHedToken:F,shouldUseSubHedRecircToken:W,hideSummaryItemBorder:U,isVisible:G,items:V,landingPageLink:j,adPosition:z,numberOfDays:q,onIntersectionViewportCallback:K,pageSize:Y,renditions:J,seriesLogos:X,seriesLogoToUse:Q,showHeadTagAsForRecirc:Z,showVerticalBorders:ee,sidebarSectionTitle:te,dividerColor:oe,strategy:ie,useTrailingSlash:ne,variations:{hasListNumber:ae,hasListNumberBySummary:re},variationName:se}=e;i.useEffect((()=>{g("RecircMostPopular",se)}),[se]);const{formatMessage:le}=n(),[de]=i.useState((()=>(e=>{const t=e||"default",o=S[t]||0;return S[t]=o+1,S[t]})(t))),[ce,me]=i.useState(!1),[pe,ue]=i.useState(!1),ge=i.useMemo((()=>({instance:{instance:de}})),[de]);i.useEffect((()=>{pe&&V.length>0&&!ce&&(l.emitUniqueGoogleTrackingEvent("recirc-most_popular-impression",ge),me(!0))}),[ce,pe,V,ge]);const[,he,be]=p("aside-ad");if(!G)return null;const ye=ae?s.TextBelowLeft:s.SideBySideThirds,fe=(e,t)=>()=>{l.emitGoogleTrackingEvent("recirc-most_popular-click",{...ge,"gtm.elementUrl":e.url}),((e,t,o)=>{const i={type:"click",subject:"recirc_unit",strategy:b(t.url),placement:"right_rail",items:[{content_title:t.dangerousHed,content_type:t.contentType.toLowerCase(),content_url:t.url}],index:o,total_index:V.length};h(i)})(0,e,t)},we=V.map(((e,t)=>i.createElement("li",{key:e.url},H&&i.createElement(d.Item,{...e.rubric,className:"summary-item__rubric"}),i.createElement(E,{bylineVariation:o,clickHandler:fe(e,t),contentType:e.contentType,contributors:e.contributors,dangerousHed:e.dangerousHed,ratingValue:e.ratingValue,hasBorder:!U,hasRule:M,hedTag:"div",image:ae?null:e.image,maxHedLines:3,recircId:t+1,rubric:D?null:e.rubric,url:e.url,as:ye,isRecircListItem:!0,totalItems:V.length,recircPlacement:"right_rail",showHeadTagAsForRecirc:Z,dividerColor:oe,subHed:_?null:e.subHed,shouldUseDiscoveryColorToken:O,shouldUseDiscoveryHedToken:F,shouldUseSubHedRecircToken:W,hasListNumberBySummary:re})))),Ce=i.createElement(y,{className:he,hasDiscoveryBodyNumbers:L,key:"aside"},i.createElement(c,{group:"ads"},i.createElement(E,{position:"aside",onFilled:be,hasMobileOnlyBorder:!U,dividerColor:oe,as:m})));if(V.length&&P){const e=z-1>=0?z-1:0;we.splice(e,0,Ce)}const ve=j&&j.url&&j.label,$e=X&&X[Q],ke=r?.customHeading&&T&&Object.values(T)?.some((e=>r?.categoriesToMatch?.includes(e.url))),xe=ke?r?.customHeading:te||le(u.sectionTitle);return i.createElement(f,{onIntersectionViewport:(e,o)=>{e&&"function"==typeof K&&(K({applicationID:t,categories:a,contentTypes:N,excludeCategories:B,numberOfDays:q,pageSize:Y,renditions:J,strategy:ie,useTrailingSlash:ne}),ue(!0),o(),window&&window.cnBus&&window.cnBus.emit&&window.cnBus.emit(`aside${de}.componentDidUpdate`))},observerOptions:{rootMargin:"300px"},className:"recirc-most-popular-wrapper"},we.length>0&&i.createElement(w,{className:"recirc-most-popular-sparrow-tracking","data-most-popular-id":`mod-most-popular-${de}`},i.createElement(C,{hasThinBorderHeading:R,hasNoBorderHeading:A,alignCenter:ke,hasListNumberBySummary:re},$e?i.createElement(v,{...$e}):xe),i.createElement($,{counterSuffix:I,hasListNumberBySummary:re,hasDiscoveryBodyNumbers:L,shouldHideSubHed:_,showVerticalBorders:ee},we),i.createElement(k,{dividerColor:oe,hasListNumberBySummary:re},ve&&i.createElement(x,{href:j.url},j.label))))};T.propTypes={adPosition:a.number,applicationID:a.string,bylineVariation:a.string,categories:a.array,categoriesMap:a.array,contentTypes:a.string,counterSuffix:a.oneOf(["","."]),dividerColor:a.string,excludeCategories:a.array,hasAd:a.bool,hasDiscoveryBodyNumbers:a.bool,hasNoBorderHeading:a.bool,hasRubricHeading:a.bool,hasRule:a.bool,hasThinBorderHeading:a.bool,hideSummaryItemBorder:a.bool,isVisible:a.bool,items:a.arrayOf(a.shape(s.SideBySideThirds.PropTypes)),landingPageLink:a.object,numberOfDays:a.number,onIntersectionViewportCallback:a.func,pageSize:a.number,recommended:a.object,renditions:a.object,seriesLogos:a.object,seriesLogoToUse:a.string,shouldHideRubric:a.bool,shouldHideSubHed:a.bool,shouldUseDiscoveryColorToken:a.bool,shouldUseDiscoveryHedToken:a.bool,shouldUseSubHedRecircToken:a.bool,showHeadTagAsForRecirc:a.string,showVerticalBorders:a.bool,sidebarSectionTitle:a.string,strategy:a.string,useTrailingSlash:a.bool,variationName:a.string,variations:a.shape({hasListNumber:a.bool,hasListNumberBySummary:a.bool})},T.defaultProps={adPosition:99,counterSuffix:".",hasAd:!0,hasDiscoveryBodyNumbers:!1,hasNoBorderHeading:!1,hasRubricHeading:!1,hasRule:!1,hasThinBorderHeading:!1,hideSummaryItemBorder:!1,isVisible:!0,items:[],shouldHideRubric:!1,shouldUseDiscoveryColorToken:!1,shouldUseDiscoveryHedToken:!1,shouldUseSubHedRecircToken:!1,showVerticalBorders:!1,variations:{hasListNumber:!1,hasListNumberBySummary:!1}},T.displayName="RecircMostPopular",e.exports=r(T,{keysToPluck:["renditions","seriesLogos","landingPageLink","useTrailingSlash"]})},69234:(e,t,o)=>{const i=o(16234),{asConfiguredComponent:n}=o(12892);e.exports=n(i,"RecircMostPopular")},16302:(e,t,o)=>{const{default:i,css:n}=o(75999),{BaseLink:a}=o(76955),{calculateSpacing:r,getColorToken:s,getTypographyStyles:l,getLinkStyles:d,getColorStyles:c,getDecoration:m}=o(26865),{INTERACTIVE:p,BREAKPOINTS:u}=o(96472),g=o(3990),h=o(43608),{applyMobileOnlyBorder:b}=o(6528),{SummaryItemFloatingReviewIcon:y}=o(14207),{applyCustomBorderTopColor:f}=o(1123),{BylinesWrapper:w}=o(15384),C=i(g).withConfig({displayName:"RecircMostPopularWrapper"})`
  width: 300px;

  @media (min-width: ${u.xl}) {
    width: 370px;
  }
`,v=i.div.withConfig({displayName:"RecircMostPopularContiner"})`
  display: flex;
  flex-direction: column;
  justify-content: center;
  margin: ${r(2)} auto;
`,$=i.div.withConfig({displayName:"RecircMostPopularHeading"})`
  ${l("typography.definitions.discovery.subhed-section-tertiary")};
  margin: ${r(2)} 0 0;
  border-top: 2px solid ${s("colors.discovery.body.white.heading")};
  border-bottom: 2px solid
    ${s("colors.discovery.body.white.heading")};
  padding: ${r(2)} 0;

  ${({hasThinBorderHeading:e,theme:t})=>e&&`\n    border-top: 1px solid ${s(t,"colors.consumption.body.standard.divider")};\n    border-bottom: 1px solid ${s(t,"colors.consumption.body.standard.divider")};\n    padding: ${r(2)} 0;\n    `}

  ${({alignCenter:e})=>e&&"\n    text-align: center;\n  "}  
  ${({hasNoBorderHeading:e})=>e&&"\n    margin-top: 0;\n    border-top: none;\n    padding-top: 0;\n    "}
  ${({hasListNumberBySummary:e,theme:t})=>e&&`\n    padding-top: ${r(2.5)};\n    padding-bottom: ${r(2.5)};\n    border-bottom: ${m(t,"dividerWidth")} solid ${s(t,"colors.discovery.body.white.border")};\n    border-top: none;\n    `}
`,k=i(h).withConfig({displayName:"RecircMostPopularHeadingLogo"})`
  line-height: ${r(2)};
`,x=i.div.withConfig({displayName:"RecircMostPopularSummaryItem"})`
  && {
    grid-column-gap: ${r(3)};
    grid-template-columns: 75px auto;
    align-items: flex-start;
    border-top: 1px solid ${s("colors.discovery.body.white.border")};
    border-bottom: none;
    padding: ${r(2)} 0;

    .rubric.summary-item__rubric {
      ${l("typography.definitions.globalEditorial.context-primary")};

      display: block;
      margin-bottom: ${r(1)};

      &:not(.rubric--with-bg) {
        color: ${s("colors.discovery.body.white.heading")};
        ${({hasListNumberBySummary:e})=>e&&n`
            color: ${s("colors.discovery.body.white.context-signature")};
          `};
      }
    }

    .summary-item__content {
      padding: 0;
    }

    .summary-item__hed {
      ${l("typography.definitions.discovery.hed-bulletin-primary")};
      transition: color ${p.timingLinkDefault} ease;
      margin-bottom: ${r(1)};
      ${({theme:e,shouldUseDiscoveryHedToken:t})=>t&&c(e,"color","colors.discovery.body.white.heading")};
      ${({theme:e,hasListNumberBySummary:t})=>t&&c(e,"color","colors.discovery.body.light.heading")};
    }

    .summary-item__sub-hed {
      ${({theme:e,shouldUseSubHedRecircToken:t})=>t&&l(e,"typography.definitions.discovery.description-feature")};
      ${({theme:e,shouldUseDiscoveryColorToken:t})=>t&&c(e,"color","colors.discovery.body.white.description")};
    }

    .summary-item__byline {
      margin-bottom: 0;
    }

    .summary-item__byline-authors {
      &.byline,
      &.byline__preamble,
      &.byline__name,
      &.byline__name-link,
      &.byline__social-link {
        ${l("typography.definitions.globalEditorial.accreditation-core")};
        color: ${s("colors.discovery.body.white.heading")};
      }
    }

    .summary-item__byline__content {
      ${w},
      .byline__preamble,
      .byline__name,
      .byline__social-link,
      .byline__name-link:link,
      .byline__name-link:visited {
        ${({theme:e,hasListNumberBySummary:t})=>t&&c(e,"color","colors.discovery.body.light.accreditation")};
      }
    }
    ${({dividerColor:e})=>e&&`\n        ${f(e)};\n      `}
    ${b}
  }
`,E=i.li.withConfig({displayName:"AsideAdListItem"})`
  &.hide-aside-ad {
    display: none;
  }

  &.show-aside-ad {
    display: grid;

    .ad--aside {
      ${({hasDiscoveryBodyNumbers:e})=>e&&"grid-area: content;"}

      ${({dividerColor:e})=>`border-top: 1px solid ${e?f(e):s("colors.discovery.body.white.border")}`}
    }
  }
`,S=i.ul.withConfig({displayName:"RecircMostPopularItems"})`
  ${l("typography.definitions.globalEditorial.numerical-large")};
  margin: 0;
  padding: 0;
  list-style: none;

  ${y} {
    top: ${r(-.05)};
    right: ${r(-1.45)};

    svg {
      width: 70%;
      height: 70%;
    }
  }

  &&& {
    .summary-item__content,
    .ad__slot--aside {
      ${({showVerticalBorders:e,theme:t})=>e&&`\n        border-left: ${m(t,"dividerWidth")} solid\n        ${s(t,"colors.discovery.body.white.border")};\n        padding-left: ${r(2)};\n\n        .ad__slot--aside {\n          margin: ${r(2)} 0;\n        }\n      `}
    }
  }

  li:first-of-type .summary-item--has-border:first-of-type {
    border: none;
  }

  ${({counterSuffix:e,hasDiscoveryBodyNumbers:t,theme:o})=>t&&`\n    li {\n      display: grid;\n      grid-template-areas: \n        '. header' \n        'counter content';\n      grid-template-columns: min-content auto;\n      align-items: center;\n      counter-increment: inst;\n    }\n\n    li::before {\n      grid-area: counter;\n      color: ${s(o,"colors.discovery.body.white.heading")};\n      content: counter(inst) '${e} ';\n      padding-right: ${r(2)};\n    }\n\n    .rubric.summary-item__rubric {\n      grid-area: header;\n    }\n\n    .summary-item {\n      grid-area: content;\n    }\n  `}

  ${({hasListNumberBySummary:e,theme:t})=>e&&`\n        clear: both;\n        margin-left: ${r(2)};\n    \n        .rubric.summary-item__rubric {\n            margin-bottom: ${r(.5)};\n        }\n    \n        ${x} {\n            padding: ${r(2)} 0 ${r(2)} ${r(2)};\n        }\n    \n        .summary-item__hed {\n            margin-bottom: ${r(.5)};\n        }\n        li {\n            display: block;\n            position: relative;\n            counter-increment: inst;\n        }\n        li::before {\n          ${l("typography.definitions.globalEditorial.numerical-large")};\n          position: absolute;\n          margin-left: ${r(-2)};\n          top: 50%;\n          transform: translateY(-50%);\n          color: ${s(t,"colors.discovery.body.white.heading")};\n          content: counter(inst) ' ';     \n        } \n    `}
`,T=i.div.withConfig({displayName:"RecircMostPopularFooter"})`
  ${({hasListNumberBySummary:e})=>!e&&`\n    border-top: ${({theme:e})=>m(e,"dividerWidth")} solid ${s("colors.discovery.body.white.border")};\n    `}

  ${({dividerColor:e})=>e&&n`
      ${f(e)};
    `}
  padding-top: ${r(1)};
`,N=i(a).withConfig({displayName:"RecircMostPopularFooterLink"})`
  ${l("typography.definitions.foundation.link-primary")};
  ${({theme:e})=>d(e,"colors.foundation.collapsed-menu.utility-link.default","colors.foundation.collapsed-menu.utility-link.hover","navigation")};
`;e.exports={AsideAdListItem:E,RecircMostPopularWrapper:C,RecircMostPopularContiner:v,RecircMostPopularHeading:$,RecircMostPopularHeadingLogo:k,RecircMostPopularItems:S,RecircMostPopularFooter:T,RecircMostPopularFooterLink:N,RecircMostPopularSummaryItem:x}},34472:(e,t,o)=>{const i=o(3442);t.A=(0,i.defineMessages)({sectionTitle:{id:"RecircMostPopular.SectionTitle",defaultMessage:"Most Popular",description:"Section title for most popular recirculation items"}})},16234:(e,t,o)=>{const{asVariation:i}=o(81372),n=o(41160);n.MainPattern=i(n,"MainPattern",{hasListNumber:!1}),n.NumberedList=i(n,"NumberedList",{hasListNumber:!0},{hasDiscoveryBodyNumbers:!0}),n.NumberedListBySummary=i(n,"NumberedListBySummary",{hasListNumber:!0,hasListNumberBySummary:!0},{showVerticalBorders:!0}),e.exports=n},20045:(e,t,o)=>{const i=o(96540),{useIntl:n}=o(3442),a=o(5556),r=o(58156),s=o(32485),{googleAnalytics:l}=o(90090),{useViewportObserver:d}=o(55030),c=o(21816).A,{trackComponent:m}=o(92716),{RelatedListWrapper:p,RelatedListHeading:u,RelatedListSummaryItem:g,RelatedListItems:h,RelatedListItem:b}=o(5662),y=({bylineVariation:e,className:t,children:o,heading:a,shouldLinkByline:y,shouldHideRubric:f,shouldHideBylines:w})=>{i.useEffect((()=>{m("RelatedList")}),[]);const{formatMessage:C}=n(),v=e=>()=>{l.emitGoogleTrackingEvent("recirc-related_inline-click",{"gtm.elementUrl":e})};if(d(".related-list",void 0,(e=>{e&&l.emitUniqueGoogleTrackingEvent("recirc-related_inline-impression")})),!o||!o.length)return null;const $=/^h[1-6]$/,k=/^div$/,x=/^heading-h[1-6]$/,E=o.find((e=>{const{type:t,props:{className:o}={}}=e;return"string"==typeof t&&($.test(t)||k.test(t)&&x.test(o))})),S=E?r(E,"props.children"):null,T=o.filter((e=>{const{type:t,props:{newClassName:o}={}}=e;return!$.test(t)&&!k.test(t)&&!x.test(o)}));return i.createElement(p,{className:s("related-list",t)},i.createElement(u,null,S||a||C(c.sectionTitle)),i.createElement(h,null,T.map(((t,o)=>{const{authors:n,dangerousHed:a,image:r,rubric:s,url:l}=t.props;return i.createElement(b,{key:o},i.createElement(g,{bylineVariation:e,clickHandler:v(l),contentType:"article",contributors:{author:n},dangerousHed:a,hasRule:!1,hedTag:"div",image:r,maxHedLines:3,rubric:f?null:s,url:l,shouldHideBylines:w,shouldLinkByline:y}))}))))};y.propTypes={bylineVariation:a.string,children:a.oneOfType([a.func,a.node]),className:a.string,heading:a.string,shouldHideBylines:a.bool,shouldHideRubric:a.bool,shouldLinkByline:a.bool},y.defaultProps={shouldHideBylines:!0,shouldHideRubric:!1,shouldLinkByline:!0},y.displayName="RelatedList",e.exports=y},77666:(e,t,o)=>{const{asConfiguredComponent:i}=o(12892),n=o(20045);e.exports=i(n,"RelatedList")},5662:(e,t,o)=>{const i=o(75999).default,n=o(74992),{BaseText:a}=o(76955),{INTERACTIVE:r}=o(96472),{calculateSpacing:s,getColorToken:l,getTypographyStyles:d}=o(26865),c=i.div.withConfig({displayName:"RelatedListWrapper"})`
  display: flex;
  flex-direction: column;
  justify-content: center;
`,m=i(a).withConfig({displayName:"RelatedListHeading"})`
  border-top: ${s(.25,"px")} solid
    ${l("colors.consumption.body.standard.display-texture")};
  border-bottom: ${s(.25,"px")} solid
    ${l("colors.consumption.body.standard.display-texture")};
  padding: ${s(2)} 0;
`;m.defaultProps={as:"div",typeIdentity:"typography.definitions.discovery.subhed-section-tertiary"};const p=i(n.SideBySideThirds).withConfig({displayName:"RelatedListSummaryItem"})`
  &.summary-item {
    grid-column-gap: ${s(3)};
    grid-template-columns: 75px auto;
    align-items: flex-start;
    padding: ${s(2)} 0;

    .summary-item__hed {
      ${d("typography.definitions.discovery.hed-bulletin-primary")};
      transition: color ${r.timingButtonDefault} ease;
      margin-top: 0;
      margin-bottom: ${s(1)};
    }
  }

  .rubric.summary-item__rubric {
    ${d("typography.definitions.globalEditorial.context-primary")};
    display: block;
    margin-bottom: ${s(1)};
    color: ${l("colors.discovery.body.white.heading")};
  }

  &.summary-item--has-border {
    border-bottom: ${s(.125,"px")} solid
      ${l("colors.consumption.body.standard.divider")};
  }

  .summary-item__byline {
    margin-bottom: 0;
  }

  .summary-item__byline-authors {
    &.byline,
    &.byline__preamble,
    &.byline__name,
    &.byline__name-link,
    &.byline__social-link {
      ${d("typography.definitions.globalEditorial.accreditation-core")};
      color: ${l("colors.discovery.body.white.heading")};
    }
  }

  .summary-item__content {
    .summary-item__hed-link {
      &:link,
      &:visited {
        text-decoration: none;
        color: ${l("colors.consumption.body.standard.subhed")};
      }

      &:active,
      &:focus,
      &:hover {
        text-decoration: underline;
        color: ${l("colors.consumption.body.standard.subhed")};
      }
    }
  }
`,u=i.div.withConfig({displayName:"RelatedListItems"})``,g=i.div.withConfig({displayName:"RelatedListItem"})``;e.exports={RelatedListWrapper:c,RelatedListHeading:m,RelatedListSummaryItem:p,RelatedListItems:u,RelatedListItem:g}},21816:(e,t,o)=>{const i=o(3442);t.A=(0,i.defineMessages)({sectionTitle:{id:"RelatedList.SectionTitle",defaultMessage:"Related Stories",description:"Section title for list of related stories",isConfigurable:!0}})},95831:(e,t,o)=>{const i=o(5556),n=o(96540),a=o(32485),r=o(19607),s=o(42361),l=o(73730),d=o(86659),{PaymentGateway:c}=o(92807),m=o(35864),p=o(28433),u=o(74992),g=o(29237),h=o(99906),{getVariationNames:b}=o(81372),{getPropsForSummaryItemFeatured:y}=o(6518),{componentTracking:f}=o(90090),{useOnAdFilled:w}=o(1184),C=o(69234),{trackComponent:v}=o(92716),{SummaryListWrapper:$,SummaryListTitle:k,SummaryListDangerousDek:x,SummaryListFooterWrapper:E,SummaryListCallToActionWrapper:S,SummaryItemWrapper:T,SummaryListButton:N,SummaryListAside:I}=o(63637),B=o(49312),P=o(68712),L=({adCounter:e,buttonType:t,chunkIndex:o,chunkSize:i,chunksTotal:h,className:b,clickFunction:L,clickItem:A,currentPage:H,dangerousHed:M,dangerousDek:R,filter:D,items:_,isSpecial:O,hasFeatured:F,hasMoreItems:W,hasReducedMargin:U,hasRule:G,recircMostPopularItems:V,hasSectionTitlePrimary:j,hasSideBySideMobileOnlyImageRight:z,hasUnderlineHed:q,hideBottomBorderForLastItem:K,hideBottomBorders:Y,hideBylinesUntil:J,hideRubricItemSummary:X,hasDividerAboveHed:Q,hasDividerBelowHed:Z,itemInViewGAEventName:ee,label:te,link:oe,maxDekLines:ie,maxDekLinesInMobile:ne,maxDekLinesInTablet:ae,maxDekLinesInDesktop:re,maxDekLinesInLargeDesktop:se,maxDekLinesInExtraLargeDesktop:le,nextPage:de,placement:ce,previousPageUrl:me,sectionTitleVariation:pe,imageAlignment:ue,queryParamsForPagination:ge,shouldAlignDekInCenter:he,shouldAppendReadMoreLinkForDek:be,shouldDekHideOnMobileAndShowOnTablet:ye,shouldDisplayLoadMore:fe,shouldEnableBundleComponentAnalytics:we,shouldHideBylines:Ce,shouldHideFinalBorder:ve,shouldHideSponsoredAd:$e,shouldHideDangerousDek:ke,shouldHideMetadataSecondary:xe,shouldTrackItemImpressionForSnowplow:Ee,shouldHidePublishDate:Se,shouldHideVideoDek:Te,shouldHoldImageSpace:Ne,shouldRemoveSummaryItemBorder:Ie,shouldShowStackedRatingsCard:Be,shouldTruncateDek:Pe,shouldUseLargeIconSize:Le,shouldVerticallyAlignHed:Ae,shouldUseSmallImageMobileOnly:He,sideBySideVerticalAlign:Me,sort:Re,snowplowEvent:De,summaryItemClassName:_e,summaryItemFeatured:Oe,summaryItemHedTag:Fe,summaryItemRubricVariation:We,summaryItemVariation:Ue,summaryItemVariationList:Ge,showRecircMostPopularInAsideWithRail:Ve,footerWithLink:{link:je,label:ze},totalResults:qe,trackingNamespace:Ke,recircRiver:Ye,variations:{inputKind:Je,isCollection:Xe,withAside:Qe},variationName:Ze,actionBarConfig:et})=>{n.useEffect((()=>{v("SummaryList",Ze)}),[Ze]);const tt=oe&&!fe,ot=tt?l.Utility:l.Primary,it=tt?"text":"filled",nt=Qe?d.ContentWithAdRail:d.MarginsOnly,at=m[pe],rt=Je||oe||de?"link":"button",[st,lt,dt]=w("river-ad"),ct=Ge&&Ge.length?Ge:[Ue],mt=W&&h===o+1,pt=(()=>{switch(t){case"more":return n.createElement(N,{href:oe||de,inputKind:rt,label:te,btnStyle:it,onClickHandler:L,as:ot});case"pagination":return n.createElement(B,{additionalParams:ge,currentPage:H,limit:i,shouldDisplayItemCount:!1,totalResults:qe,filter:D,nextPageURL:de,previousPageUrl:me,sort:Re});default:return null}})();let ut={};return Be&&(ut={shouldUseLargeIconSize:Le,hasIcon:!0,hasRubric:!0,dangerousDek:"",ratingMethod:"starRating",hedTag:"h3",totalItems:_&&_.length,placement:ce}),n.createElement($,{as:nt,isCollection:Xe,withAside:Qe,className:a("summary-list",b,{"summary-list--collection-list":Xe}),"data-testid":"SummaryListWrapper"},n.createElement("div",null,M&&n.createElement(k,{as:at,dangerousHed:M,link:R&&!he?{html:R}:{},hedTag:"h2",isCollection:Xe,hasSectionTitlePrimary:j,hasDividerAbove:Q,hasDividerBelow:Z}),R&&he&&n.createElement(x,{dangerouslySetInnerHTML:{__html:R}}),n.createElement("div",{className:"summary-list__items"},_.map(((t,s)=>{const l=u[ct[s%ct.length]],d=_.length===s+1,m=!$e&&!Xe&&2===s,p=mt&&d&&!!L||!fe&&(!!L||oe||de),h=i*o+s+e()+1;st&&m&&e(!0);const b={clickHandler:e=>{e&&A(h,e)},clickItem:A,hasUnderlineHed:q,hideRubricItemSummary:X,rubricVariation:We,shouldHideMetadataSecondary:xe,shouldHidePublishDate:Se,shouldHideBylines:Ce,recircRiver:Ye,hasBorder:!Y},{featuredProps:w,isBeforeHidden:C,isFeatured:v}=y({item:t,index:s,sharedSummaryItemProps:b,hasFeatured:F,summaryItemFeatured:Oe,shouldHoldImageSpace:Ne}),$=f.addDataSectionTitleAttribute(we,Ke||M,s),k=!(!K||_.length!==s+1)&&K;return n.createElement(n.Fragment,{key:s},v?n.createElement(g,{...w,shouldEnableBundleComponentAnalytics:we,hedTag:M?"h3":"h2"}):n.createElement(T,{...t,...b,analyticsDataAttribute:$,hasRule:G,hedTag:Fe||(M?"h3":"h2"),hideBottomBorder:k,hideBylinesUntil:J,isTruncateDek:Pe,itemIndex:s,itemInViewGAEventName:ee,maxDekLines:ie,maxDekLinesInMobile:ne,maxDekLinesInTablet:ae,maxDekLinesInDesktop:re,maxDekLinesInLargeDesktop:se,shouldTrackItemImpressionForSnowplow:Ee,maxDekLinesInExtraLargeDesktop:le,shouldAppendReadMoreLinkForDek:be,shouldDekHideOnMobileAndShowOnTablet:ye,shouldHideDangerousDek:ke,shouldHideFinalBorder:ve,shouldHideVideoDek:Te,shouldHoldImageSpace:Ne,shouldVerticallyAlignHed:Ae,shouldUseSmallImageMobileOnly:He,sideBySideVerticalAlign:Me,snowplowEvent:De&&{...De,items:[{content_title:t.dangerousHed,content_url:t.url,content_id:t.copilotID,content_type:t.contentType}],index:s,total_index:De?.total_index?De?.total_index:_.length,placement:ce},hasSideBySideMobileOnlyImageRight:z,key:s,hasReducedMargin:U,noClass:!_e,as:Be?P:l,className:a(_e,{"summary-list__item":!_e,"summary-list__item--before-hidden":C}),imageAlignment:ue,isSpecial:O,shouldRemoveSummaryItemBorder:Ie,...ut,actionBarConfig:et}),m&&n.createElement("div",{className:lt},n.createElement(c,{group:"ads"},n.createElement(r,{position:"river",className:"summary-item summary-item--has-border summary-item--has-rule summary-item--article summary-item--text-align-left summary-list__item",trackClickHandler:()=>A(h+1,!0),onFilled:dt}))),p&&n.createElement(S,{className:"summary-list__call-to-action-wrapper","data-testid":"summary-list_call-to-action"},pt))}))),je&&ze&&n.createElement(E,null,n.createElement(N,{href:je,inputKind:"link",label:ze,btnStyle:"text",as:l.Utility,hasEnableIcon:!0,ButtonIcon:s}))),Qe&&n.createElement(I,{className:"summary-list__aside",showRecircMostPopularInAsideWithRail:Ve},n.createElement(p,null,n.createElement(c,{group:"ads"},n.createElement(r,{position:"rail"})),Ve&&n.createElement(C,{items:V}))))},A=b(u),H=b(m);L.propTypes={actionBarConfig:i.object,adCounter:i.func,buttonType:i.oneOf(["more","pagination"]),chunkIndex:i.number,chunkSize:i.number,chunksTotal:i.number,className:i.string,clickFunction:i.func,clickItem:i.func,currentPage:i.number,dangerousDek:i.string,dangerousHed:i.string,filter:i.string,footerWithLink:i.shape({label:i.string,link:i.string}),hasDividerAboveHed:i.bool,hasDividerBelowHed:i.bool,hasFeatured:i.bool,hasMoreItems:i.bool,hasReducedMargin:i.bool,hasRule:i.bool,hasSectionTitlePrimary:i.bool,hasSideBySideMobileOnlyImageRight:i.bool,hasUnderlineHed:i.bool,hideBottomBorderForLastItem:i.bool,hideBottomBorders:i.bool,hideBylinesUntil:i.oneOf(h.sizes),hideRubricItemSummary:i.bool,imageAlignment:i.oneOf(["top","default","bottom"]),isSpecial:i.bool,itemInViewGAEventName:i.string,items:i.arrayOf(i.shape(u.propTypes)).isRequired,label:i.string,link:i.string,maxDekLines:i.number,maxDekLinesInDesktop:i.number,maxDekLinesInExtraLargeDesktop:i.number,maxDekLinesInLargeDesktop:i.number,maxDekLinesInMobile:i.number,maxDekLinesInTablet:i.number,nextPage:i.string,placement:i.string,previousPageUrl:i.string,queryParamsForPagination:i.array,recircMostPopularItems:i.array,recircRiver:i.string,sectionTitle:i.string,sectionTitleVariation:i.oneOf(H),shouldAlignDekInCenter:i.bool,shouldAppendReadMoreLinkForDek:i.bool,shouldDekHideOnMobileAndShowOnTablet:i.bool,shouldDisplayLoadMore:i.bool,shouldEnableBundleComponentAnalytics:i.bool,shouldHideBylines:i.bool,shouldHideDangerousDek:i.bool,shouldHideFinalBorder:i.bool,shouldHideMetadataSecondary:i.bool,shouldHidePublishDate:i.bool,shouldHideSponsoredAd:i.bool,shouldHideVideoDek:i.bool,shouldHoldImageSpace:i.bool,shouldRemoveSummaryItemBorder:i.bool,shouldShowStackedRatingsCard:i.bool,shouldTrackItemImpressionForSnowplow:i.bool,shouldTruncateDek:i.bool,shouldUseLargeIconSize:i.bool,shouldUseSmallImageMobileOnly:i.bool,shouldVerticallyAlignHed:i.bool,showRecircMostPopularInAsideWithRail:i.bool,sideBySideVerticalAlign:i.oneOf(["top","center"]),snowplowEvent:i.object,sort:i.string,summaryItemClassName:i.string,summaryItemFeatured:i.shape({ctaTextLabel:i.string,ctaUrl:i.string,header:i.string,hideOnMobile:i.bool,itemIndex:i.number}),summaryItemHedTag:i.oneOf(["div","h2","h3"]),summaryItemRubricVariation:i.string,summaryItemVariation:i.oneOf(A),summaryItemVariationList:i.arrayOf(i.oneOf(A)),totalResults:i.number,trackingNamespace:i.oneOfType([i.object,i.string]),variationName:i.string,variations:i.shape({inputKind:i.string,isCollection:i.bool,withAside:i.bool})},L.defaultProps={adCounter:()=>0,buttonType:"more",chunkSize:4,footerWithLink:{},hasDividerAboveHed:!1,hasDividerBelowHed:!1,hasMoreItems:!1,hasReducedMargin:!1,hasRule:!0,hideBottomBorders:!1,hideBylinesUntil:"sm",imageAlignment:"default",isSpecial:!1,sectionTitleVariation:"TextCenter",shouldAlignDekInCenter:!1,shouldDekHideOnMobileAndShowOnTablet:!1,shouldDisplayLoadMore:!1,shouldHideBylines:!1,shouldHideDangerousDek:!1,shouldHideFinalBorder:!1,shouldHidePublishDate:!0,shouldHideSponsoredAd:!1,shouldHideVideoDek:!1,shouldRemoveSummaryItemBorder:!1,shouldShowStackedRatingsCard:!1,shouldUseLargeIconSize:!1,showRecircMostPopularInAsideWithRail:!1,summaryItemVariation:"TextBelowDesktopOnlyThirds",variations:{}},e.exports=L},63637:(e,t,o)=>{const{default:i,css:n}=o(75999),{BREAKPOINTS:a}=o(96472),{SectionTitleHed:r}=o(33500),{calculateSpacing:s,getColorToken:l,getLinkStyles:d,getTypographyStyles:c,minScreen:m}=o(26865),{BaseText:p}=o(76955),u=n`
  border-top: 1px solid ${l("colors.discovery.body.white.border")};
  padding-top: ${s(6)};

  @media (min-width: ${a.lg}) {
    border-top: unset;
    padding-top: unset;
  }

  .summary-item__hed {
    ${c("typography.definitions.discovery.hed-core-primary")};
    @media (min-width: ${a.md}) {
      ${c("typography.definitions.discovery.hed-core-secondary")};
    }
  }
`,g=n`
  .summary-item--layout-proportions-33-66,
  .summary-item--layout-placement-side-by-side-desktop-only,
  .summary-item--layout-placement-side-by-side {
    .summary-item__hed {
      @media (min-width: ${a.md}) {
        ${c("typography.definitions.discovery.hed-core-primary")};
      }
    }
  }
`,h=i.div.withConfig({displayName:"SummaryListWrapper"})`
  .hide-river-ad .summary-list__item {
    display: none;
  }

  .show-river-ad {
    padding-bottom: ${s(4)};
  }

  .show-aside-ad .summary-list__item {
    display: block;
  }

  .summary-item--layout-placement-side-by-side-desktop-only,
  .summary-item--layout-placement-side-by-side {
    .summary-item__hed {
      @media (min-width: ${a.md}) {
        ${({theme:e})=>c(e,"typography.definitions.discovery.hed-feature")};
      }
    }
  }

  .summary-item--layout-placement-side-by-side-desktop-only.summary-item--bundle {
    .summary-item__byline,
    .summary-item__hed,
    .summary-item__hed-link {
      ${({theme:e})=>c(e,"typography.definitions.consumptionEditorial.display-small")};
      margin: auto;
    }
  }

  ${({isCollection:e})=>e&&u};

  ${({withAside:e})=>e&&g};
`,b=i.div.withConfig({displayName:"SummaryListTitle"})`
  margin-bottom: ${s(5)};

  ${({isCollection:e,theme:t,hasSectionTitlePrimary:o})=>e?n`
        ${r} {
          ${c(t,o?"typography.definitions.discovery.subhed-section-primary":"typography.definitions.discovery.subhed-section-tertiary")}
          padding: ${s(2)} ${s(1)};
        }
      `:""}
`,y=i(p).withConfig({displayName:"SummaryListDangerousDek"})`
  margin-bottom: ${s(4)};
  text-align: center;
`;y.defaultProps={colorToken:"colors.discovery.body.white.description",typeIdentity:"typography.definitions.consumptionEditorial.description-core"};const f=i.div.withConfig({displayName:"SummaryListCallToActionWrapper"})`
  display: flex;
  align-items: center;
  justify-content: center;
`,w=i.div.withConfig({displayName:"SummaryListFooterWrapper"})`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  margin-top: ${s(4)};
  margin-bottom: ${s(4)};
  border-top: 1px solid ${l("colors.discovery.body.white.border")};

  a {
    padding: ${s(3)} 0 ${s(6)}
      ${s(4)};
    height: ${s(10.5)};
    ${({theme:e})=>d(e,"colors.consumption.lead.standard.link")};

    .button__icon-container {
      padding-left: ${s(.3)};

      .icon-arrow {
        width: 18px;
      }
    }
  }

  .button__label {
    ${({theme:e})=>c(e,"typography.definitions.foundation.link-secondary")};
  }
`,C=i.div.withConfig({displayName:"SummaryItemWrapper"})`
  && {
    ${({noClass:e})=>e&&`\n    padding-bottom: ${s(4)};\n\n    &.summary-item--has-border {\n      margin-bottom: ${s(4)};\n    }\n\n    &.summary-item--card {\n      padding: 0 ${s(2)} 0 0;\n      margin: 0 0 ${s(2)};\n\n      ${m(a.md)} {\n        padding: 0 ${s(3)} 0 0;\n        margin: 0 0 ${s(4)};\n      }\n\n      ${m(a.lg)} {\n        padding: 0 ${s(4)} 0 0;\n      }\n    }\n\n    &:not(.summary-item--card) {\n      .summary-item__content {\n        padding-bottom: 0;\n      }\n    }\n  \n  `};

    ${({hideBottomBorder:e})=>e&&"\n      border-bottom: none;\n    "}

    ${({hasReducedMargin:e})=>e&&`\n      padding-bottom: ${s(4)};\n    `};
  }
`,v=i.button.withConfig({displayName:"SummaryListButton"})`
  svg {
    transform: scale(0.6);
  }
`,$=i.aside.withConfig({displayName:"SummaryListAside"})`
  ${({showRecircMostPopularInAsideWithRail:e})=>e&&"\n        width:300px;\n      "};
  height: 100%;
`;e.exports={SummaryListTitle:b,SummaryListDangerousDek:y,SummaryListCallToActionWrapper:f,SummaryListFooterWrapper:w,SummaryListWrapper:h,SummaryItemWrapper:C,SummaryListButton:v,SummaryListAside:$}},6518:e=>{e.exports={getPropsForSummaryItemFeatured:({item:e,index:t,sharedSummaryItemProps:o,hasFeatured:i,summaryItemFeatured:n,shouldHoldImageSpace:a})=>{const r={};let s=!1,l=!1;if(i&&n){const i=n.overrideFeaturedLinks&&n.ctaUrl||e.url;s=n.itemIndex===t,l=n.hideOnMobile&&n.itemIndex-1===t,s&&(r.header=n.header,r.isHiddenOnMobile=!!n.hideOnMobile,r.linkLabel=n.ctaTextLabel,r.ctaUrl=n.ctaUrl,r.shouldHoldImageSpace=a,r.summaryItemProps={...e,...o,url:i})}return{featuredProps:r,isFeatured:s,isBeforeHidden:l}}}},62253:(e,t,o)=>{const{asVariation:i}=o(81372),n=o(95831);n.Collection=i(n,"SummaryCollectionList",{isCollection:!0,inputKind:"link"}),n.WithAside=i(n,"SummaryListWithAside",{withAside:!0}),n.WithAside.displayName="SummaryListWithAside",n.WithAside.propTypes={...n.propTypes,summaryItemVariation:n.propTypes.summaryItemVariation},n.WithAside.defaultProps={summaryItemVariation:"SideBySideDesktopOnly"},n.SubHedSecPrimary=i(n,"SubHedSecPrimary",{hasSubhedSecPrimary:!0}),e.exports=n},36793:function(e,t,o){var i=this&&this.__importDefault||function(e){return e&&e.__esModule?e:{default:e}};Object.defineProperty(t,"__esModule",{value:!0}),t.AdmiralScript=void 0;const n=i(o(5556)),a=o(96540),r=o(85438);t.AdmiralScript=({bundle:e})=>{const t=(0,a.useContext)(r.ConsentContext),o=(0,a.useCallback)((()=>{const t=document.createElement("script");t.innerHTML=e,t.async=!0,window.admiral=function(...e){(window.admiral.q=window.admiral.q||[]).push(e)},window.admiral("targeting","pause"),document.body.appendChild(t)}),[e]),i=(0,a.useCallback)((()=>{window.admiral&&window.admiral("targeting","pause")}),[]);return(0,a.useEffect)((()=>{t.targeting?o():i()}),[t,o,i]),null},t.AdmiralScript.propTypes={bundle:n.default.string.isRequired}},5252:(e,t,o)=>{const{AdmiralScript:i}=o(36793);e.exports={AdmiralScript:i}},28701:(e,t,o)=>{const i=o(96540),{useEffect:n}=i,a=o(5556),{scrollToAnchor:r}=o(759),{trackComponent:s}=o(92716),l=e=>{const t=new URL(e.newURL);r(t.hash)},d=e=>{r(e.currentTarget.hash)},c=e=>{const{children:t,attrs:{id:o}}=e;return n((()=>{s("AnchorCallout")})),n((()=>{const e=document.querySelectorAll(`a[href='#${o}']`);return(e=>{e.length&&(window.addEventListener("hashchange",l),e.forEach((e=>{e.addEventListener("click",d)})))})(e),()=>{(e=>{e.length&&(window.removeEventListener("hashchange",l),e.forEach((e=>{e.removeEventListener("click",d)})))})(e)}}),[o]),i.createElement("div",{style:{outline:"none"},id:o,tabIndex:"-1"},t)};c.propTypes={attrs:a.object.isRequired,children:a.node.isRequired},c.displayName="AnchorCallout",e.exports=c},51114:(e,t,o)=>{const i=o(28701);e.exports=i},29201:(e,t,o)=>{const i=o(5556),n=o(96540),{useContext:a,useEffect:r}=n,s=o(79712).default,{getCookie:l}=o(56892),{ConsentContext:d}=o(85438),c=o(70920),m=o(83561),{BizzaboEmbedContainer:p,BizzaboEmbedBlockquote:u}=o(20639),g=o(46937).A,h=({url:e})=>{const t=a(d),[o,i]=c(),h=(()=>{const e=l("pay_ent_pass"),t=s(e),{scopes:o=[]}=t||{};return o.includes("vogue-web-club")})();let b,y=null;const f=t.targeting&&i;r((()=>{if(f){const e=document.getElementById("bizzabo-tickets-widget");null!==e&&e.setAttribute("data-params",y),(()=>{if(!document.getElementById("bizzabo-embed")){const e=document.createElement("script");e.id="bizzabo-embed",e.src="https://organizer.bizzabo.com/widgets/tickets/tickets.js",e.async=!0,document.body.appendChild(e)}})()}}),[f,y]);const w=e?e.split("|"):[];if(w.length<2)return"";const[C=null,v=null,$=null]=w;return y=`isInMinisite=true&widgetId=${v}`,b=`https://accounts.bizzabo.com/widgets/tickets/${C}?isPreview=true&widgetId=${v}`,h&&$&&(y+=`&promo=${$}`,b+=`&promo=${$}`),n.createElement(p,{ref:o},f?n.createElement(u,{className:"bizzabo-tickets-widget",id:"bizzabo-tickets-widget","data-event-id":C,"data-params":y}):n.createElement(m,{hasConsent:t.targeting,url:b,consentBannerHeader:g.consentBannerHeader}))};h.propTypes={url:i.string.isRequired},e.exports=h},99933:(e,t,o)=>{e.exports=o(29201)},20639:(e,t,o)=>{const i=o(75999).default,{calculateSpacing:n}=o(26865),a=i.div.withConfig({displayName:"BizzaboEmbedContainer"})`
  margin: ${n(5)} auto;
`,r=i.blockquote.withConfig({displayName:"BizzaboEmbedBlockquote"})`
  margin-right: auto;
  margin-left: auto;
`;e.exports={BizzaboEmbedContainer:a,BizzaboEmbedBlockquote:r}},46937:(e,t,o)=>{const i=o(3442);t.A=(0,i.defineMessages)({consentBannerHeader:{id:"BizzaboEmbed.ConsentBannerHeader",defaultMessage:"Bizzabo content",description:"Header for message banner"}})},35103:(e,t,o)=>{const{default:i}=o(75999),{calculateSpacing:n,getColorStyles:a,getTypographyStyles:r}=o(26865),{BREAKPOINTS:s}=o(96472),l=i.div.withConfig({displayName:"BlockquoteEmbedContent"})`
  padding-top: ${n(2)};

  &,
  p {
    ${({hasParagraphMargin:e})=>!e&&"margin: 0;"}
  }

  p {
    margin-top: 0;
  }

  &,
  a {
    ${({theme:e})=>r(e,"typography.definitions.consumptionEditorial.citation")};
    ${({theme:e,shouldUseBodyColor:t})=>((e,t)=>a(e,"color",t?"colors.consumption.body.standard.body":"colors.consumption.body.standard.body-deemphasized"))(e,t)};
  }
`,d=i.blockquote.withConfig({displayName:"BlockquoteEmbedWrapper-sc"})`
  margin: ${n(5,"px")} auto;
  width: 100%;
  ${({theme:e})=>a(e,"color","colors.consumption.body.standard.body")};

  @media (min-width: ${s.md}) {
    width: 75%;
  }

  & + & {
    margin-top: 0;
    border-top: 0;
  }

  ${({hasTopBorder:e,theme:t})=>e&&`\n      border-width: 2px 0 0;\n      border-style: solid;\n      ${a(t,"border-color","colors.consumption.body.standard.divider")};\n    `}

  ${({hasSmallMargins:e})=>e&&`\n    margin: ${n(3)} auto;\n    ${l} {\n      padding-top: 0;\n      & > p:last-of-type {\n        margin-bottom: ${n(1)};\n      }\n    }\n  `}
`,c=i.footer.withConfig({displayName:"BlockquoteEmbedFooter"})``,m=i.cite.withConfig({displayName:"BlockquoteEmbedCite"})`
  font-style: italic;
`;e.exports={BlockquoteEmbedWrapper:d,BlockquoteEmbedContent:l,BlockquoteEmbedFooter:c,BlockquoteEmbedCite:m}},83426:(e,t,o)=>{var i=o(65606);const n=o(5556),a=o(96540),{useIntl:r}=o(3442),s=o(46331).A,l=o(99906),{trackComponent:d}=o(92716),{trackNavigationEvent:c}=o(14307),m=({children:e})=>a.createElement("div",{suppressHydrationWarning:!0},e);m.propTypes={children:n.node};const p=({width:e,height:t,mobileWidth:o,mobileHeight:n,url:p})=>{a.useEffect((()=>{d("Ceros")}),[]),a.useEffect((()=>{const e=e=>{const t=e.detail;if(t&&["component-hover","component-click"].includes(t.eventType)){const{componentName:e,eventType:o}=t,i=o.replace(/^component-/,""),n=e.split("-");c({type:n?.[2]&&`${i}_${n?.[2]}`||i,subject:n?.[3]&&`ceros_${n?.[3]}`||null,subject_version:n?.[1]||null})}};return"production"!==i.env.APP_ENV&&document&&document.body&&document.body.addEventListener("ceros-analytics-event",e),()=>{"production"!==i.env.APP_ENV&&document.body.removeEventListener("ceros-analytics-event",e)}}),[]);let u=t,g=e/t;(()=>{const e=`(max-width: ${l.minThresholds.lg}px)`;return window.matchMedia(e).matches})()&&o&&n&&(u=n,g=o/n);const{formatMessage:h}=r();return a.createElement(a.Fragment,null,a.createElement(m,null,a.createElement("div",{style:{position:"relative",width:"auto",padding:`0 0 ${u}%`,height:0,top:0,left:0,bottom:0,right:0,margin:0,border:0},"data-aspectratio":g},a.createElement("iframe",{allowFullScreen:!0,src:p,title:h(s.iframeTitle),style:{position:"absolute",top:0,left:0,bottom:0,right:0,margin:0,padding:0,border:0,height:"1px",width:"1px",minHeight:"100%",minWidth:"100%",WebkitOverflowScrolling:"touch"},frameBorder:"0",className:"ceros-experience",scrolling:"no"}))),a.createElement("script",{src:"https://view.ceros.com/scroll-proxy.min.js","data-ceros-origin-domains":"view.ceros.com"}))};p.propTypes={height:n.number,mobileHeight:n.number,mobileWidth:n.number,url:n.string.isRequired,width:n.number},p.defaultProps={mobileHeight:0,mobileWidth:0},e.exports=p},52818:(e,t,o)=>{e.exports=o(83426)},46331:(e,t,o)=>{const i=o(3442);t.A=(0,i.defineMessages)({iframeTitle:{id:"Ceros.IframeTitle",defaultMessage:"Ceros embed",description:"Ceros component iframe title"}})},94093:(e,t,o)=>{const i=o(96540),n=o(5556),{useIntl:a}=o(3442),{CAN_USE_DOM:r}=o(96472),s=o(60821).A,{trackComponent:l}=o(92716),{ConsentBannerWrapper:d,ConsentBannerTitle:c,ConsentBannerLink:m}=o(63507),p=({consentBannerHeader:e,hasConsent:t,url:o})=>{i.useEffect((()=>{l("ConsentBanner")}),[]);const{formatMessage:n}=a(),p=r&&!t;return i.createElement(d,{contentAlign:"center"},i.createElement(c,null,n(e)),i.createElement("p",null,n(p?s.consentWarningText:s.consentText,{url:o,a:e=>i.createElement(m,{href:o,target:"_blank",rel:"nofollow noreferrer","aria-label":"Opens in a new window",dangerouslySetInnerHTML:{__html:e}})})))};p.propTypes={consentBannerHeader:n.object.isRequired,hasConsent:n.bool.isRequired,url:n.string},e.exports=p},83561:(e,t,o)=>{e.exports=o(94093)},63507:(e,t,o)=>{const i=o(75999).default,n=o(62282),{BaseLink:a}=o(76955),r=i(n).withConfig({displayName:"ConsentBannerWrapper"})`
  width: 100%;
`,s=i.h4.withConfig({displayName:"ConsentBannerTitle"})`
  /* Note: This overrides specificity from .body h4 */
  && {
    margin-top: 0;
  }
`,l=i(a).withConfig({displayName:"ConsentBannerLink"})``;l.defaultProps={colorToken:"colors.consumption.lead.standard.context-tertiary",typeIdentity:"typography.definitions.utility.assistive-text"},e.exports={ConsentBannerWrapper:r,ConsentBannerTitle:s,ConsentBannerLink:l}},60821:(e,t,o)=>{const i=o(3442);t.A=(0,i.defineMessages)({consentWarningText:{id:"ConsentBanner.consentWarningText",defaultMessage:"To honor your privacy preferences, this content can only be viewed on the site it <a>originates</a> from.",description:"Warning text for message banner"},consentText:{id:"ConsentBanner.consentText",defaultMessage:"This content can also be viewed on the site it <a>originates</a> from.",description:"Text for message banner"}})},94851:(e,t,o)=>{const i=o(5556),n=o(96540),a=o(73275),r=o(35676),{trackComponent:s}=o(92716),{ContributorBioWrapper:l,ContributorBioAvatar:d,ContributorBioContent:c,ContributorBioBio:m,ContributorBioFooter:p,ContributorBioHeader:u,ContributorBioTitle:g,ContributorBioName:h}=o(94500),b=({avatarImageShape:e,contentAlign:t,dangerousBio:o,dangerousTitle:i,name:b,photo:y,shouldHideImage:f,shouldHideSocialIcons:w,shouldHideTitle:C,shouldUseNameAsTitle:v,shouldUseTitleForContributorBio:$,dividerColor:k,socialMedia:x,url:E})=>{n.useEffect((()=>{s("ContributorBio")}),[]);const S=$?i:o;if(!S)return null;const T={links:x};return n.createElement(l,{contentAlign:t,dividerColor:k},y&&!f&&n.createElement(d,{avatarShape:e},n.createElement("a",{href:E},n.createElement(a,{...y}))),n.createElement(c,null,n.createElement(u,null,v&&n.createElement(h,{dangerouslySetInnerHTML:{__html:b}})),n.createElement(m,{dangerouslySetInnerHTML:{__html:S}}),n.createElement(p,null,i&&!C&&n.createElement(g,{dangerouslySetInnerHTML:{__html:i}}),x&&!w&&n.createElement(r.Standard,{...T}))))};b.propTypes={avatarImageShape:i.oneOf(["rectangle","round"]),contentAlign:i.string,dangerousBio:i.string,dangerousTitle:i.string,dividerColor:i.string,name:i.string,photo:i.object,shouldHideImage:i.bool,shouldHideSocialIcons:i.bool,shouldHideTitle:i.bool,shouldUseNameAsTitle:i.bool,shouldUseTitleForContributorBio:i.bool,socialMedia:i.arrayOf(i.shape({label:i.string,network:i.string})),url:i.string},b.defaultProps={avatarImageShape:"rectangle",contentAlign:"left",shouldHideImage:!1,shouldHideSocialIcons:!1,shouldHideTitle:!1,shouldUseNameAsTitle:!1,shouldUseTitleForContributorBio:!1},b.displayName="ContributorBio",e.exports=b},65920:(e,t,o)=>{const{asConfiguredComponent:i}=o(12892),n=o(94851);e.exports=i(n,"ContributorBio")},94500:(e,t,o)=>{const{default:i,css:n}=o(75999),{roundImageBase:a}=o(52027),{calculateSpacing:r,getColorStyles:s,getLinkStyles:l,getTypographyStyles:d}=o(26865),{BREAKPOINTS:c,INTERACTIVE:m}=o(96472),{SocialIconsListItem:p,SocialIconExternalLink:u,SocialIconsList:g}=o(51e3),{ResponsiveImageContainer:h}=o(7228),{applyCustomDividerColor:b}=o(1123),y=i.div.withConfig({displayName:"ContributorBioAvatar"})`
  display: flex;
  flex: 0 0 auto;
  justify-self: center;
  margin-bottom: ${r(2)};

  @media (min-width: ${c.md}) {
    align-self: start;
    margin-right: ${r(3)};
    margin-bottom: 0;
  }

  .responsive-image {
    display: block;
    max-width: 90px;
    max-height: 90px;
    ${({theme:e})=>s(e,"background-color","colors.background.light")};
  }

  ${({avatarShape:e})=>"round"===e&&n`
      .responsive-image,
      ${h} {
        ${a("100%","80px","80px")}
      }

      @media (min-width: ${c.md}) {
        .responsive-image,
        ${h} {
          ${a("100%","90px","90px")};
        }
      }
    `}
`,f=i.div.withConfig({displayName:"ContributorBioBio"})`
  margin-top: 0;
  text-align: left;

  a {
    transition: color ${m.timingLinkDefault} ease;
    ${({theme:e})=>l(e,"colors.consumption.body.standard.link","colors.consumption.body.standard.link-hover")}
  }
`,w=i.div.withConfig({displayName:"ContributorBioHeader"})`
  display: flex;
  align-items: center;
  margin-top: ${r(0)};
  margin-bottom: ${r(.5)};

  &:empty {
    display: none;
  }

  @media (min-width: ${c.md}) {
    justify-content: flex-start;
  }
`,C=i.div.withConfig({displayName:"ContributorBioFooter"})`
  display: flex;
  align-items: center;
  margin-top: ${r(2)};
  margin-bottom: ${r(-.5)};

  &:empty {
    display: none;
  }

  @media (min-width: ${c.md}) {
    justify-content: flex-start;
  }

  ${g} {
    margin-left: 0;
  }

  .icon-instagram {
    transform: scale(0.75);
  }

  ${u} {
    width: ${r(4)};
    height: ${r(4)};
  }

  ${p} {
    padding: 0;
  }
`,v=i.div.withConfig({displayName:"ContributorBioWrapper"})`
  padding-top: ${r(4)};
  padding-bottom: ${r(4)};
  text-align: center;

  @media (min-width: ${c.sm}) {
    text-align: left;
  }

  @media (min-width: ${c.md}) {
    display: flex;
    text-align: inherit;
    justify-items: auto;
  }

  &:not(:last-child) {
    border-width: 0 0 1px;
    border-style: solid;
    ${({dividerColor:e,theme:t})=>e?`${b(e)};`:`${s(t,"border-color","colors.consumption.body.standard.divider")};`}
  }

  ${({contentAlign:e})=>(e=>{switch(e){case"left":return n`
        ${y} {
          justify-content: left;
        }

        ${w} {
          justify-content: left;
        }

        ${f} {
          text-align: left;
        }

        ${C} {
          justify-content: left;
        }
      `;case"center":return n`
        ${y} {
          justify-content: center;
        }

        ${w} {
          justify-content: center;

          @media (min-width: ${c.md}) {
            text-align: left;
          }
        }

        ${f} {
          text-align: center;

          @media (min-width: ${c.md}) {
            text-align: left;
          }
        }

        ${C} {
          justify-content: center;

          @media (min-width: ${c.md}) {
            text-align: left;
          }
        }
      `;default:return""}})(e)}
`,$=i.div.withConfig({displayName:"ContributorBioContent"})`
  flex: auto;
`,k=i.span.withConfig({displayName:"ContributorBioTitle"})`
  margin-right: ${r(2)};
  ${({theme:e})=>s(e,"color","colors.consumption.body.standard.body-deemphasized")};
  ${({theme:e})=>d(e,"typography.definitions.globalEditorial.context-tertiary")}

  a {
    text-decoration: none;
    color: inherit;
  }
`,x=i.span.withConfig({displayName:"ContributorBioName"})`
  margin-right: ${r(2)};
  ${({theme:e})=>d(e,"typography.definitions.discovery.subhed-section-tertiary")}

  a {
    text-decoration: none;
    color: inherit;
  }
`;e.exports={ContributorBioWrapper:v,ContributorBioAvatar:y,ContributorBioContent:$,ContributorBioBio:f,ContributorBioFooter:C,ContributorBioHeader:w,ContributorBioName:x,ContributorBioTitle:k}},70759:(e,t,o)=>{const i=o(32485),n=o(96540),a=o(5556),{googleAnalytics:r}=o(90090),{trackComponent:s}=o(92716);class l extends n.Component{constructor(e){super(e),this.scriptInjected=!1,this.elementRef=n.createRef()}componentDidMount(){s("CoralComments");const{coralHostName:e}=this.props;(e=>{if(!document.getElementById("coral-comments-script")){const t=document.createElement("script");t.id="coral-comments-script",t.className="coral-comments-script",t.src=`//${e}/assets/js/embed.js`,t.async=!0,t.defer=!0,t.onload=()=>{const t=Coral.createStreamEmbed({id:"coral_thread",rootURL:`//${e}`,customCSSURL:"https://coral-styles.conde.io/wired_r0_style.css",customFontsCSSURL:"https://coral-styles.conde.io/wired_r0-font.css",events:e=>{e.onAny(((e,t)=>{r.emitGoogleTrackingEvent(`coral-comments-${e}`,{coral:t})}))}});window.requestAnimationFrame((()=>{t.render()}))},document.body.appendChild(t)}})(e),this.scriptInjected=!0}shouldComponentUpdate(){return!this.scriptInjected}render(){const{className:e,componentWrapper:t}=this.props;return n.createElement(t,null,n.createElement("div",{className:i("coral-comments__container",e),ref:this.elementRef},n.createElement("div",{id:"coral_thread"})))}}l.defaultProps={componentWrapper:"div"},l.propTypes={className:a.string,componentWrapper:a.elementType,coralHostName:a.string},e.exports=l},67404:(e,t,o)=>{e.exports=o(70759)},38:(e,t,o)=>{const i=o(32485),n=o(5556),a=o(96540),{trackComponent:r}=o(92716),{EventWrapper:s,EventDetails:l,EventTitle:d,EventTitleLink:c,EventDates:m,EventLocation:p,EventLocationAddress:u,EventLocationName:g,EventLocationCity:h,EventLocationRegion:b,EventLocationCountry:y,EventBodyParagraph:f}=o(20162),w=({body:e,className:t,dangerousHed:o,eventEndDate:n,eventStartDate:w,showVenue:C,url:v,venue:$})=>(a.useEffect((()=>{r("Event")}),[]),a.createElement(s,{className:i("event",t)},a.createElement(l,{className:"event-details"},v?a.createElement(d,{className:"event-title"},a.createElement(c,{dangerouslySetInnerHTML:{__html:o},href:v,rel:"noopener noreferrer"})):a.createElement(d,{dangerouslySetInnerHTML:{__html:o}}),w&&a.createElement(m,{"test-id":"event-date"},w,n&&` - ${n}`),C&&$&&a.createElement(p,null,$.name&&a.createElement(g,null,$.name),$.address&&a.createElement(u,null,$.address.city&&a.createElement(h,null,$.address.city),$.address.region&&a.createElement(b,null,", ",$.address.region),$.address.country&&a.createElement(y,null," ",$.address.country)))),e&&a.createElement(f,{dangerouslySetInnerHTML:{__html:e}})));w.defaultProps={showVenue:!1},w.propTypes={body:n.string,className:n.string,dangerousHed:n.string.isRequired,eventEndDate:n.string,eventStartDate:n.string,showVenue:n.bool,url:n.string,venue:n.object},e.exports=w},12398:(e,t,o)=>{e.exports=o(38)},20162:(e,t,o)=>{const i=o(75999).default,{getColorStyles:n,calculateSpacing:a}=o(26865),{BaseText:r,BaseLink:s}=o(76955),{BREAKPOINTS:l}=o(96472),d={as:"span",colorToken:"colors.discovery.body.white.context-tertiary",typeIdentity:"typography.definitions.discovery.hed-bulletin-secondary"},c=i.div.withConfig({displayName:"EventWrapper"})`
  border-width: 1px 0 0;
  border-style: solid;
  ${({theme:e})=>n(e,"border-color","colors.discovery.body.light.divider")};
  padding: ${a(2)} 0 ${a(3)} 0;

  @media (min-width: ${l.md}) {
    display: grid;
    grid-template-columns: repeat(8, 1fr);
  }
`,m=i.div.withConfig({displayName:"EventDetails"})`
  @media (min-width: ${l.md}) {
    grid-column: 1 / span 4;
  }
`,p=i(r).withConfig({displayName:"EventTitle"})`
  margin: 0;

  a:visited,
  a:active,
  a:link {
    color: inherit;
  }
`;p.defaultProps={as:"h2",colorToken:"colors.interactive.base.brand-primary",typeIdentity:"typography.definitions.discovery.hed-bulletin-primary"};const u=i(s).withConfig({displayName:"EventTitleLink"})`
  margin: 0;
`;u.defaultProps={colorToken:"colors.interactive.base.brand-primary",hasUnderline:!1,typeIdentity:"typography.definitions.discovery.hed-bulletin-primary"};const g=i(r).withConfig({displayName:"EventDates"})`
  margin: 0;
`;g.defaultProps={colorToken:"colors.discovery.body.white.context-tertiary",typeIdentity:"typography.definitions.discovery.hed-bulletin-secondary"};const h=i(r).withConfig({displayName:"EventLocationAddress"})``;h.defaultProps={as:"div",typeIdentity:"typography.definitions.discovery.hed-bulletin-secondary"};const b=i(r).withConfig({displayName:"EventLocationName"})``;b.defaultProps={...d,as:"p"};const y=i(r).withConfig({displayName:"EventLocationCity"})``;y.defaultProps=d;const f=i(r).withConfig({displayName:"EventLocationRegion"})``;f.defaultProps=d;const w=i(r).withConfig({displayName:"EventLocationCountry"})``;w.defaultProps=d;const C=i.div.withConfig({displayName:"EventLocation"})`
  margin: 0 0 ${a(2)};

  ${b} {
    margin: 0;
  }
`,v=i(r).withConfig({displayName:"EventBodyParagraph"})`
  margin: 0 0 ${a(2)} 0;

  @media (min-width: ${l.md}) {
    grid-column: 5 / span 4;
    margin: 0;
  }
`;v.defaultProps={...d,as:"p"},e.exports={EventWrapper:c,EventDetails:m,EventTitle:p,EventTitleLink:u,EventDates:g,EventLocation:C,EventLocationAddress:h,EventLocationName:b,EventLocationCity:y,EventLocationRegion:f,EventLocationCountry:w,EventBodyParagraph:v}},53815:(e,t,o)=>{const i=o(5556),n=o(96540),{useIntl:a}=o(3442),r=o(58156),s=o(45777).A,l=o(70920),{useContentLang:d}=o(76573),{ConsentContext:c}=o(85438),m=o(83561),p=o(73840).A,{FacebookEmbedContainer:u,FacebookPost:g}=o(13670),{trackComponent:h}=o(92716),{useContext:b,useEffect:y,useState:f,useRef:w}=n,C=({attributes:e,className:t,url:o})=>{n.useEffect((()=>{h("FacebookEmbed")}),[]);const{formatMessage:i}=a(),[C,v]=f(null),$=b(c),[k,x]=l(),E=w(),S=d(),T=$.targeting&&x;return y((()=>{v(r(E,"current.offsetWidth",500)),T&&((e="en-US")=>{if(document.getElementById("facebook-embed"))window?.FB?.XFBML?.parse();else{const t=document.createElement("script");t.id="facebook-embed",t.className="facebook-embed";const o="zh-Hant-TW"===e?"zh_TW":e.replace("-","_");t.src=`https://connect.facebook.net/${o}/sdk.js#xfbml=1&version=v3.0`,document.body.appendChild(t)}})(S)}),[S,T,E]),n.createElement(u,{...e,className:t,"data-type":"facebook","aria-label":i(p.facebookEmbedAriaLabelText),ref:s(E,k)},T?n.createElement(g,{className:"fb-post","data-href":o,"data-width":C}):n.createElement(m,{hasConsent:$.targeting,url:o,consentBannerHeader:p.consentBannerHeader}))};C.propTypes={attributes:i.object,className:i.string,url:i.string.isRequired},C.displayName="FacebookEmbed",e.exports=C},90346:(e,t,o)=>{e.exports=o(53815)},13670:(e,t,o)=>{const i=o(75999).default,{calculateSpacing:n}=o(26865),a=i.div.withConfig({displayName:"FacebookEmbedContainer"})`
  align-self: center;
  margin: ${n(5)} auto;
  text-align: center;
  justify-self: center;
`,r=i.div.withConfig({displayName:"FacebookPost"})`
  align-self: center;
  justify-self: center;
  margin: 0 auto;
`;e.exports={FacebookEmbedContainer:a,FacebookPost:r}},73840:(e,t,o)=>{const i=o(3442);t.A=(0,i.defineMessages)({facebookEmbedAriaLabelText:{id:"FacebookEmbed.AriaLabelText",defaultMessage:"social media post",description:"ARIA label for the facebook embed container on Facebook Embed"},consentBannerHeader:{id:"FacebookEmbed.ConsentBannerHeader",defaultMessage:"Facebook content",description:"Header for message banner"}})},66609:(e,t,o)=>{const i=o(5556),n=o(96540),{useContext:a,useEffect:r,useState:s}=n,{ConsentContext:l}=o(85438),d=o(70920),c=o(83561),{FireworkEmbedContainer:m,FireworkEmbedBlockquote:p,FireworkHed:u}=o(1633),{getAttrs:g}=o(47752),h=o(68523).A,b=({channel:e,caption:t,className:o,url:i,hasDividerAbove:b,hasDividerBelow:y,adBrandId:f,adNetworkId:w,isVastTagEnabled:C})=>{const v=a(l),[$,k]=d(),[x,E]=s(null),[S,T]=s(!1),[N,I]=s(!1),B="ads.environment.adblock.detected.#",P="ads.slotRenderEnded._out_of_page_0.#",L=window.cnBus,[A,H]=s(L?.history?.(B)?.length);r((()=>{L?.on(B,H.bind(null,!0))}),[L]),r((()=>{const e=L?.history(P);let t;return e&&T(!0),0===e?.length&&(t=window.cnBus.on(P,L?.on(P,T.bind(null,!0)))),()=>{t&&t()}}),[L,A]);const[M,R]=-1!==i.indexOf("|")?i.split("|"):[null,null],D=e??M??"voguemagazine",_=R??i,O=`https://fw.tv/iframe/embed-feed?channel=${D}&playlist=${_}`,F=v.targeting&&k;r((()=>{F&&(0===A&&C?setTimeout((()=>{!async function(){const e=await g(w,f);E(e),I(!0)}()}),1e3):I(!0),(()=>{if(!document.getElementById("firework-tracking")){const e=document.createElement("script");e.id="firework-tracking",document.body.appendChild(e),["fw:video:impression","fw:video:start","fw:video:first-quartile","fw:video:midpoint","fw:video:third-quartile","fw:video:complete","fw:video:session","fw:video:click-cta","fw:video:click-share","fw:video:share","fw:player:quit","fw:shopping:hydrate-products","fw:shopping:cart-updated","fw:shopping:request-checkout","fw:shopping:product-clicked","fw:embed-feed:impression","fw:embed-feed:thumbnail-load","fw:embed-feed:thumbnail-click","fw:livestream:join","fw:livestream:quit","fw:livestream:send-chat","fw:livestream:send-heart","fw:player:transition"].forEach((e=>{document.addEventListener(e,(t=>{window.dataLayer.push({event:e,detail:t.detail||{}})}),!1)}))}})(),(()=>{if(!document.getElementById("firework-embed")){const e=document.createElement("script");e.id="firework-embed",e.src="https://asset.fwcdn3.com/js/embed-feed.js",e.async=!0,document.body.appendChild(e)}document.querySelectorAll(".grid-layout__content").forEach((e=>{""===e.style.width&&(e.style.width="inherit")}))})())}),[F,A,w,f,C]);const W={channel:D,playlist:_,mode:"row",open_in:"_modal",max_videos:"0",placement:"middle",player_placement:"bottom-right",pip:"false",player_minimize:"false",branding:"false",wait_for_vast_attrs:"true"};x&&(W.vast_attrs=x);const U=t.replace(/<[^>]*>/g,"").trim();return _?n.createElement(m,{className:o,ref:$},U&&n.createElement(u,{dangerousHed:U,hasDividerAbove:b,hasDividerBelow:y,textAlign:"center",hedTag:"div","data-testid":"section-title"}),F?n.createElement(p,null,(A||S&&N)&&n.createElement("fw-embed-feed",{...W})):n.createElement(c,{hasConsent:v.targeting,url:O,consentBannerHeader:h.consentBannerHeader})):null};b.propTypes={adBrandId:i.string,adNetworkId:i.number,caption:i.string,channel:i.string,className:i.string,hasDividerAbove:i.bool,hasDividerBelow:i.bool,isVastTagEnabled:i.bool,url:i.string.isRequired},b.defaultProps={hasDividerAbove:!0,hasDividerBelow:!0},b.displayName="FireworkEmbed",e.exports=b},34943:(e,t,o)=>{const{asConfiguredComponent:i}=o(12892),{asThemedComponent:n}=o(20223),a=o(66609);e.exports=n(i(a,"FireworkEmbed"))},1633:(e,t,o)=>{const i=o(75999).default,{calculateSpacing:n,getTypographyStyles:a,getColorStyles:r}=o(26865),s=o(35864),l=i.div.withConfig({displayName:"FireworkEmbedContainer"})`
  margin: ${n(5)} auto;

  fw-embed-feed {
    ${({theme:e})=>r(e,"color","colors.interactive.base.white")};

    ${({theme:e})=>a(e,"typography.definitions.discovery.hed-core-secondary")}
  }
`,d=i.blockquote.withConfig({displayName:"FireworkEmbedBlockquote"})`
  margin-right: auto;
  margin-left: auto;
`,c=i(s.TextCenter).withConfig({displayName:"FireworkHed"})``;e.exports={FireworkEmbedContainer:l,FireworkEmbedBlockquote:d,FireworkHed:c}},68523:(e,t,o)=>{const i=o(3442);t.A=(0,i.defineMessages)({consentBannerHeader:{id:"FireworkEmbed.ConsentBannerHeader",defaultMessage:"Firework content",description:"Header for message banner"}})},47752:(e,t)=>{Object.defineProperty(t,"__esModule",{value:!0}),t.getAttrs=void 0,t.getAttrs=(e,t)=>{let o="";const i=`iu=/${e}/conde.verticalvideo/${t}/cnvertical`;{const e=window?.googletag?.pubads()?.getTargetingKeys(),t=e=>window?.googletag?.pubads()?.getTargeting(e),n=[];e?.forEach((e=>{n.push(`${e}%3D${t(e)}`)})),o=`&cust_params=${n.join("%26")}&${i}`}return Promise.resolve((()=>o))}},65899:(e,t,o)=>{const i=o(5556),n=o(96540),{FootNoteEmbedWrapper:a}=o(10574),{trackComponent:r}=o(92716),s=({children:e})=>(n.useEffect((()=>{r("FootnoteEmbed")}),[]),n.createElement(a,null,e));s.propTypes={children:i.oneOfType([i.arrayOf(i.node),i.node]).isRequired},e.exports=s},37202:(e,t,o)=>{e.exports=o(65899)},10574:(e,t,o)=>{const{default:i}=o(75999),{calculateSpacing:n,getColorStyles:a}=o(26865),r=i.div.withConfig({displayName:"FootNoteEmbedWrapper"})`
  ${({theme:e})=>a(e,"border-color","colors.consumption.lead.special.context-signature")};

  ${({theme:e})=>a(e,"color","colors.consumption.lead.special.context-signature")};

  margin: ${n(2)} 0;
  border-width: 1px;
  border-style: solid;
  padding: ${n(1)} ${n(2)} ${n(2)};
  width: 100%;
`;e.exports={FootNoteEmbedWrapper:r}},72617:(e,t,o)=>{const{useContext:i,useEffect:n}=o(96540),{ConsentContext:a}=o(85438),r=o(56892);e.exports=()=>{const e=i(a);return n((()=>{if(e.targeting){const e=r.getCookie("CN_xid"),t=`https://4d.condenastdigital.com/user?xid=${encodeURIComponent(e)}`;window._4d=window._4d||{},fetch(t).then((e=>{if(e?.ok)return e.json();throw new Error("Error received from 4d api.")})).then((e=>{window._4d.user=e})).catch((()=>{window._4d.user={}}))}}),[!0,e.targeting]),null}},57389:(e,t,o)=>{e.exports=o(72617)},78247:(e,t,o)=>{const i=o(32485),n=o(5556),a=o(96540),r=o(77666),{trackComponent:s}=o(92716),{getContentTypes:l,getNameStates:d,isAlignedSidebar:c,isArticleGroup:m,isRelatedList:p}=o(38147),{GenericCalloutWrapper:u}=o(64094),g=o(74357),h=e=>{a.useEffect((()=>{s("GenericCallout")}),[]);const{className:t,children:o,childTypes:n,isEmbedSizeEnabled:h,name:b,hasTopBorder:y,hideSideBySide:f,isInsetItemOnMobile:w,smallWidth:C,mediumWidth:v,topBorderPixelWidth:$}=e,k=d(b);if(m(n))return a.createElement(u,{...k,className:i("callout",t),isRelatedList:!0},a.createElement(r,{...e}));let x=0;y&&$>0&&!c(b,n)&&(x=$);let E=o;if(b.startsWith("feature-")&&h||f){const e={};b.startsWith("feature-")&&h&&(e.embedSize=b),f&&(e.showSideBySide=!1,e.showHr=!1),E=a.Children.map(o,(t=>a.cloneElement(t,e)))}const S=Boolean("wide"===C&&k.isFeatureSmall),T=Boolean("narrow"===v&&k.isFeatureMedium),N=Boolean(h&&b),I=Array.isArray(o)&&p(o),B=l(o,n),P=[];return y&&P.push("callout--has-top-border"),a.createElement(u,{...k,...B,borderTopWidth:x,hasTopBorder:y,hasEmbedSizes:N,isSmallWide:S,isMediumNarrow:T,className:i(P,t),"data-testid":"GenericCallout",isInsetItemOnMobile:w},I&&a.createElement(g,null,o),!I&&E)};h.propTypes={children:n.node.isRequired,childTypes:n.array,className:n.string,hasTopBorder:n.bool,hideSideBySide:n.bool,isEmbedSizeEnabled:n.bool,isInsetItemOnMobile:n.bool,mediumWidth:n.oneOf(["narrow"]),name:n.oneOf(["feature-small","feature-medium","feature-xsmall","portrait-justified","intro","inset-left","inset-right"]).isRequired,smallWidth:n.oneOf(["wide"]),topBorderPixelWidth:n.number},h.defaultProps={hasTopBorder:!0,isInsetItemOnMobile:!1,topBorderPixelWidth:0},h.displayName="GenericCallout",e.exports=h},74357:(e,t,o)=>{const i=o(96540),n=o(5556),a=o(58156),{googleAnalytics:r}=o(90090),{useViewportObserver:s}=o(55030),{RelatedLinksContainerWrapper:l}=o(64094),d=({children:e})=>{const t=e=>()=>{const t=e?{"gtm.elementUrl":e}:{};r.emitGoogleTrackingEvent("recirc-related_inline-click",t)};return s(".related-links-list",void 0,(e=>{e&&r.emitUniqueGoogleTrackingEvent("recirc-related_inline-impression")})),i.createElement(l,{className:"related-links-list"},i.Children.map(e,(e=>{const o=a(e,"props.children.props.href","");return i.cloneElement(e,{onClick:t(o)})})))};d.propTypes={children:n.oneOfType([n.node,n.arrayOf(n.node)])},d.displayName="RelatedLinksContainer",e.exports=d},37954:(e,t,o)=>{const{asConfiguredComponent:i}=o(12892),n=o(78247);e.exports=i(n,"GenericCallout")},64094:(e,t,o)=>{const i=o(75999).default,{css:n}=o(75999),{BREAKPOINTS:a}=o(96472),{calculateSpacing:r,getColorStyles:s,getTypographyStyles:l,minScreen:d,minMaxScreen:c}=o(26865),{ExternalLinkEmbedWrapper:m}=o(64010),{CaptionWrapper:p}=o(38860),{BodyWrapper:u}=o(29912),{AssetEmbedWrapper:g}=o(41108),{MixedMediaCarouselButtonWrapper:h}=o(31243),b=i.div.withConfig({displayName:"RelatedLinksContainerWrapper"})``,y=n`
  width: 100%;

  ${p} {
    margin: ${r(1)} 0;
  }

  ${d(a.md)} {
    margin-right: auto;
    margin-left: auto;
    width: 80%;
  }
`,f=n`
  width: 100%;

  ${p} {
    margin: ${r(1)} 0;
  }

  .asset-embed__asset-container {
    margin-right: auto;
    margin-left: auto;
    ${({isSmallWide:e})=>e?"width: 100%;":`width: calc(50% + ${r(3)} * 1.5);`}
  }

  ${d(a.lg)} {
    margin-right: auto;
    margin-left: auto;
    ${({isSmallWide:e})=>e?"":"width: 66.66%;"}

    .asset-embed__asset-container {
      width: 100%;
    }
  }
`,w=n`
  width: 100%;

  &&& {
    margin: 0 auto;
  }

  ${p} {
    margin: ${r(1)} ${r(3)};
  }

  ${h} {
    margin-right: ${r(3)};
  }

  ${d(a.md)} {
    ${p} {
      margin: ${r(1)};
    }
  }

  ${d(a.lg)} {
    margin-right: auto;
    margin-left: auto;
    width: 83.33%;

    ${h} {
      margin-right: 0;
    }
  }

  ${({isMediumNarrow:e})=>e?`\n        ${d(a.md)} {\n          margin-right: auto;\n          margin-left: auto;\n          width: 75%;\n        }\n      `:""}
`,C=n`
  float: none;
  margin: ${r(2)} ${r(5)} ${r(2)} 0;
  width: 100%;

  ${u} & {
    ${g} {
      margin: 0 auto;
    }
  }

  ${d(a.md)} {
    float: left;
    margin: ${r(1)} ${r(2)} ${r(1)}
      0;
    width: 37.5%;
  }

  ${c(a.lg,a.xl)} {
    min-width: 220px;
  }
`,v=n`
  ${l("typography.definitions.consumptionEditorial.description-feature")}
  ${({theme:e})=>s(e,"color","colors.consumption.body.standard.body")};
`,$=n`
  ${l("typography.definitions.consumptionEditorial.citation")}
  ${({isInsetItemOnMobile:e})=>{let t=2,o=5,i=2,n="100%";return e&&(t=1,o=4,i=1,n="37.5%"),`\n    margin: ${r(t)} ${r(o)} ${r(i)} 0;\n    width: ${n};\n  `}}
  border-width: 0 0 1px;
  border-style: solid;
  padding: ${r(2)} 0;

  ${({theme:e})=>s(e,"border-color","colors.consumption.body.standard.divider")};

  ${({theme:e})=>s(e,"color","colors.consumption.body.standard.body")};

  ${u} & {
    ${g} {
      margin: 0 auto;
    }

    h4 {
      line-height: 1.2;
    }

    h4,
    h5 {
      margin-top: ${r(2)};
      margin-bottom: ${r(2)};

      &:first-child {
        margin-top: 0;
      }

      &:last-child {
        margin-bottom: 0;
      }
    }
  }

  > *:first-child {
    margin-top: 0;
    margin-bottom: 0;
  }

  > *:nth-child(2):not(.content-card-embed.callout--group-item) {
    margin: ${r(2)} 0;
  }

  > *:last-child {
    margin-bottom: 0;
  }

  .blockquote-embed {
    margin: 0;
    border: none;
    padding: 0;
    width: 100%;

    + p {
      ${l("typography.definitions.globalEditorial.accreditation-core")}
      ${({theme:e})=>s(e,"color","colors.consumption.body.standard.body")};
      margin: ${r(2)} 0 0;

      &::before {
        margin-right: ${r(1)};
        content: '—';
      }
    }

    .blockquote-embed__content {
      ${l("typography.definitions.consumptionEditorial.display-small")}
      ${({theme:e})=>s(e,"color","colors.consumption.body.standard.body")};
      margin: 0;

      p {
        margin: 0;
      }
    }

    /* there are cases when insets have blockquote-embed as the first child without any inset title
       the blockquote-embed sets padding-top for it's content which is redundant in this case  */
    &:first-child .blockquote-embed__content {
      padding-top: 0;
    }
  }

  .external-link-embed.external-link-embed--inline,
  .external-link-embed.external-link-embed--large {
    margin: 0;
    border-top: none;
    width: 100%;

    &:first-child {
      padding-top: 0;
    }

    &:last-child {
      border-bottom: none;
      padding-bottom: 0;
    }
  }

  .external-link-embed.external-link-embed--large {
    .external-link-embed__image-link,
    .external-link-embed__text {
      grid-column: 1 / -1;
    }
  }

  ${({hasTopBorder:e})=>e?n`
          border-top-width: 2px;
          border-style: solid;
          ${({theme:e})=>s(e,"border-top-color","colors.consumption.body.standard.display-texture")};
          ${b} h2:first-child,
          div[class*='heading-'] {
            margin-top: 0;
          }
        `:""}

  ${({hasExternalLinkEmbed:e,hasTopBorder:t})=>t&&e?n`
          ${({theme:e})=>s(e,"border-top-color","colors.consumption.body.standard.divider")};
        `:""}

  ${({hasSidebarEmbed:e,hasTopBorder:t})=>t&&e?"border-top: none;":""}

  ${({hasAssetEmbed:e,hasSidebarEmbed:t})=>e||t?"\n    border-top: none;\n    border-bottom: none;\n    padding: 0;\n  ":""}

  ${d(a.md)} {
    margin: ${r(1)} ${r(4)} ${r(1)}
      0;
    width: 37.5%;
  }

  ${d(a.lg,a.xl)} {
    min-width: 220px;
  }
`,k=e=>`\n  float: ${e};\n  margin-${"left"===e?"right":"left"}: ${r(4)};\n`,x=e=>({isInsetItemOnMobile:t})=>t?k(e):`\n    ${d(a.md)} {\n      ${k(e)}\n    }\n  `,E=x("left"),S=x("right"),T=`\n  border: 0;\n  padding: 0;\n\n  ${d(a.md)}{\n    min-width: 270px;\n  }\n`,N=`\n  margin: 0;\n  width: 100%;\n\n  ${d(a.md)} {\n    width: 100%;\n  }\n\n  ${d(a.lg)} {\n    width: 100%;\n  }\n`,I=n`
  border-width: 4px 0 0;
  border-style: solid;
  ${({theme:e})=>s(e,"border-color","colors.consumption.body.standard.display-texture")};
`,B=`\n  ${d(a.md)} {\n    min-width: 270px;\n  }\n`,P=n`
  ${m} {
    border: 0;
    padding: 0;

    a {
      text-decoration: none;
    }

    p {
      line-height: 23.9999px;
    }
  }
`,L=n`
  border-top-width: ${({borderTopWidth:e})=>e}px;
`,A=`\n  && {\n    ${g} {\n      margin: 0px auto ${r(5)} auto;\n    }\n  }\n`,H=i.div.withConfig({displayName:"GenericCalloutWrapper"})`
  .responsive-cartoon {
    &::before {
      ${({theme:e})=>s(e,"border-color","colors.consumption.body.standard.divider")};

      display: inline-block;
      grid-column: 1/-1;
      border-width: 0 0 1px;
      border-style: solid;
      height: 0;
      content: '';
    }

    &::after {
      ${({theme:e})=>s(e,"border-top-color","colors.consumption.body.standard.divider")};

      display: inline-block;
      grid-column: 1/-1;
      border-width: 1px 0 0;
      border-style: solid;
      height: 0;
      content: '';
    }
  }

  .responsive-cartoon__caption {
    ${l("typography.definitions.globalEditorial.context-secondary")}
    margin-top: 0;
  }

  ${({hasTopBorder:e})=>e&&A}
  ${({isFeatureXSmall:e})=>e?y:""}
  ${({isFeatureSmall:e})=>e?f:""}
  ${({isFeatureMedium:e})=>e?w:""}
  ${({hasEmbedSizes:e})=>e?N:""}
  ${({isPortraitJustified:e})=>e?C:""}
  ${({isInsetLeft:e,isInsetRight:t})=>e||t?$:""}
  ${({isInsetLeft:e})=>e?E:""}
  ${({isInsetRight:e})=>e?S:""}
  ${({isIntro:e})=>e?v:""}
  ${({isRelatedList:e})=>e?T:""}

  ${({hasBlockquoteEmbed:e,hasPullquoteEmbed:t})=>e||t?I:""}
  ${({hasSidebarEmbed:e})=>e?B:""}
  ${({hasCartoon:e})=>e?"\n  @media print {\n    display: none;\n  }\n":""}
  ${({hasExternalLinkEmbed:e})=>e?P:""}
  ${({borderTopWidth:e})=>e>0?L:""}
`;e.exports={GenericCalloutWrapper:H,RelatedLinksContainerWrapper:b}},38147:(e,t,o)=>{const i=o(96540),n=o(58156),a=o(20249),r=e=>e&&["h1","h2","h3","h4","h5","h6"].includes(e.type),s=e=>!!(e.type&&"p"===e.type&&n(e,"props.children.type")&&"a"===n(e,"props.children.type")&&n(e,"props.children.props.href")&&n(e,"props.children.props.href").startsWith("https://")),l=e=>{let t=!0;return!!Array.isArray(e)&&(((o=e[0]).type?o.type===i.Fragment:o===i.Fragment)?l(e[0]?.props?.children):(e.forEach(((e,o)=>{0!==o||r(e)||s(e)||(t=!1),0===o||s(e)||(t=!1)})),t));var o},d=e=>{const t=e.match(/\((\w+?)\)/);return t&&t[1]||e},c=e=>e?.type?.displayName?d(e.type.displayName):e?.type?.name?e.type.name:void 0,m=e=>a(e.replace("ConfiguredComponent",""));e.exports={getCleanDisplayName:d,getComponentName:c,getContentTypes:(e,t)=>{const o={article:"hasArticleEmbed","asset-embed":"hasAssetEmbed","blockquote-embed":"hasBlockquoteEmbed",cartoon:"isCartoon","external-link-embed":"hasExternalLinkEmbed","pullquote-embed":"hasPullquoteEmbed","related-list":"hasRelatedList","sidebar-embed":"hasSidebarEmbed","callout:sidebar":"hasSidebarEmbed"},n={hasArticleEmbed:!1,hasAssetEmbed:!1,hasBlockquoteEmbed:!1,hasCartoon:!1,hasExternalLinkEmbed:!1,hasPullquoteEmbed:!1,hasRelatedList:!1,hasSidebarEmbed:!1};let a,r;return i.Children.forEach(e,(e=>{a=c(e),void 0!==a&&(a=m(a),Object.hasOwnProperty.call(o,a)&&(r=o[a],n[r]=!0))})),t&&t.forEach((e=>{Object.hasOwnProperty.call(o,e)&&(r=o[e],n[r]=!0)})),n},getNameStates:e=>({isFeatureXSmall:"feature-xsmall"===e,isFeatureSmall:"feature-small"===e,isFeatureMedium:"feature-medium"===e,isPortraitJustified:"portrait-justified"===e,isIntro:"intro"===e,isInsetLeft:"inset-left"===e||"inset-image-left"===e,isInsetRight:"inset-right"===e}),isAlignedSidebar:(e,t=[])=>e?.startsWith("inset-")&&1===t?.length&&"callout:sidebar"===t?.[0],isArticleGroup:(e=[])=>Array.isArray(e)&&e.filter((e=>"article"===e)).length>1,isHeaderElement:r,isParagraphWithLinkElement:s,isRelatedList:l,sanitizeComponentName:m}},4262:(e,t,o)=>{const i=o(5556),n=o(96540),a=o(32485),{useIntl:r}=o(3442),s=o(68766).default,{trackComponent:l}=o(92716),d=e=>{const{formatMessage:t}=r(),{className:o,primaryFill:i,secondaryFill:d,...c}=e;return n.useEffect((()=>{l("CoreIcons","Arrow-thinner")}),[]),n.createElement("svg",{className:a(o,"icon icon-arrow"),focusable:"false",width:"16",height:"16",viewBox:"0 0 16 16",xmlns:"http://www.w3.org/2000/svg",...c},n.createElement("title",null,t(s.arrow)),n.createElement("g",{clipPath:"url(#a)"},n.createElement("path",{fillRule:"evenodd",clipRule:"evenodd",d:"M14.707 8 8.354 1.646l-.708.708L12.793 7.5H1v1h11.793l-5.147 5.146.708.708L14.707 8Z"})),n.createElement("defs",null,n.createElement("clipPath",{id:"a"},n.createElement("path",{d:"M0 0h16v16H0z"}))))};d.defaultProps={primaryFill:"#000",secondaryFill:"#fff"},d.propTypes={className:i.string,primaryFill:i.string,secondaryFill:i.string},e.exports=d},43657:(e,t,o)=>{const i=o(96540),{useIntl:n}=o(3442),a=o(5556),r=o(32485),s=o(68766).default,l=e=>{const{formatMessage:t}=n(),{headphoneIconTitle:o,className:a,primaryFill:l,...d}=e;return i.createElement("svg",{className:r(a,"icon icon-headphone"),focusable:"false",viewBox:"0 0 16 16",width:"16",height:"16",xmlns:"http://www.w3.org/2000/svg",...d},i.createElement("title",null,o||t(s.headphone)),i.createElement("path",{fillRule:"evenodd",clipRule:"evenodd",d:"M8 1a7 7 0 0 0-7 7v3.194C1 13.272 2.728 15 4.806 15h.613v-1.1a1.53 1.53 0 0 0 .958-1.429V9.916a1.53 1.53 0 0 0-.958-1.43V7.387h-.613a3.775 3.775 0 0 0-2.58.99V8C2.226 4.84 4.84 2.226 8 2.226c3.16 0 5.774 2.615 5.774 5.774v.377a3.775 3.775 0 0 0-2.58-.99h-.613v1.1a1.53 1.53 0 0 0-.958 1.43v2.554c0 .626.372 1.198.958 1.43V15h.613C13.272 15 15 13.272 15 11.194V8a7 7 0 0 0-7-7Z",fill:l}))};l.defaultProps={primaryFill:"#000"},l.propTypes={className:a.string,headphoneIconTitle:a.string,primaryFill:a.string},e.exports=l},51295:(e,t,o)=>{const{useContext:i,useEffect:n}=o(96540),a=o(5556),{ConsentContext:r}=o(85438),{initializeInfinityId:s}=o(49250),l=({featureFlags:e})=>{const t=i(r);return n((()=>{e.enableInfinityId&&s(t.targeting)}),[t,e]),null};l.propTypes={featureFlags:a.shape({enableInfinityId:a.bool})},e.exports=l},39868:(e,t,o)=>{e.exports=o(51295)},29501:(e,t,o)=>{const i=o(32485),n=o(5556),a=o(96540),{useContext:r,useEffect:s,useRef:l,useState:d}=a,c=o(45777).A,{isIOSDevice:m}=o(72362),p=o(70920),{ConsentContext:u}=o(85438),g=o(83561),h=o(26180).A,{trackComponent:b}=o(92716),{InstagramEmbedContainer:y,InstagramEmbedBlockQuote:f}=o(55858),w=({attributes:e,className:t,showCaptions:o,url:n})=>{a.useEffect((()=>{b("InstagramEmbed")}),[]);const w=l(),[C,v]=p(),[$]=d(m()),k=r(u),x=k.targeting&&v,E=e=>{const t=e.target;t?.addEventListener("load",(()=>{t.style.minWidth=`${t.offsetWidth+1}px`}))};return s((()=>{x&&(()=>{if(document.getElementById("instagram-embed"))window?.instgrm?.Embeds?.process();else{const e=document.createElement("script");e.id="instagram-embed",e.className="instagram-embed",e.src="https://www.instagram.com/embed.js",document.body.appendChild(e)}})();const e=w.current;return $&&e.addEventListener("DOMNodeInserted",(e=>E(e))),()=>{$&&e.removeEventListener("DOMNodeInserted",(e=>E(e)))}}),[$,w,x]),a.createElement(y,{ref:c(w,C)},x?a.createElement(f,{...e,className:i("instagram-media",t),"data-instgrm-captioned":o||void 0,"data-instgrm-permalink":n,"data-instgrm-version":"8"}):a.createElement(g,{hasConsent:k.targeting,url:n,consentBannerHeader:h.consentBannerHeader}))};w.propTypes={attributes:n.object,className:n.string,showCaptions:n.bool,url:n.string.isRequired},e.exports=w},11518:(e,t,o)=>{e.exports=o(29501)},55858:(e,t,o)=>{const i=o(75999).default,{calculateSpacing:n}=o(26865),a=i.div.withConfig({displayName:"InstagramEmbedContainer"})`
  display: flex;
  align-self: center;
  justify-content: center;
  margin: ${n(5)} auto;
  justify-self: center;
`,r=i.blockquote.withConfig({displayName:"InstagramEmbedBlockQuote"})`
  width: 100%;
`;e.exports={InstagramEmbedContainer:a,InstagramEmbedBlockQuote:r}},26180:(e,t,o)=>{const i=o(3442);t.A=(0,i.defineMessages)({consentBannerHeader:{id:"InstagramEmbed.ConsentBannerHeader",defaultMessage:"Instagram content",description:"Header for message banner"}})},10468:(e,t,o)=>{const i=o(5556),n=o(96540),{InternalLinkEmbedWrapper:a}=o(63486),{trackComponent:r}=o(92716),s=function({url:e,dangerousDek:t}){return n.useEffect((()=>{r("InternalLinkEmbed")}),[]),n.createElement(a,{href:e,dangerouslySetInnerHTML:{__html:t}})};s.propTypes={dangerousDek:i.string.isRequired,url:i.string.isRequired},s.displayName="InternalLinkEmbed",e.exports=s},41506:(e,t,o)=>{e.exports=o(10468)},63486:(e,t,o)=>{const i=o(75999).default,{INTERACTIVE:n}=o(96472),{getLinkStyles:a}=o(26865),r=i.a.withConfig({displayName:"InternalLinkEmbedWrapper"})`
  transition: color ${n.timingLinkDefault} ease;
  ${({theme:e})=>a(e,"colors.consumption.body.standard.link","colors.consumption.body.standard.link-hover")}
`;e.exports={InternalLinkEmbedWrapper:r}},10881:(e,t,o)=>{const i=o(5556),n=o(96540),{useCallback:a,useContext:r,useEffect:s,useMemo:l,useRef:d,useState:c}=n,{useIntl:m}=o(3442),{trackComponent:p}=o(92716),{ConsentContext:u}=o(85438),g=o(70920),h=o(83561),{MastodonEmbedContainer:b,MastodonEmbedIframe:y}=o(75479),f=o(83713).A,w=({attributes:e,className:t,url:o})=>{s((()=>{p("MastodonEmbed")}),[]);const i=l((()=>o.endsWith("/")?`${o}embed`:`${o}/embed`),[o]),w=r(u),[C,v]=g(),{formatMessage:$}=m(),k=w.targeting&&v,[x,E]=c(200),S=d(),T=a((()=>{S.current&&S.current.contentWindow.postMessage({type:"setHeight",id:o},"*")}),[o]);return s((()=>{const e=e=>{const t=e.data||{};"object"==typeof t&&"setHeight"===t.type&&t.id===o&&E(t.height)};return E(200),window.addEventListener("message",e),()=>{window.removeEventListener("message",e)}}),[o,E]),s((()=>(window.addEventListener("resize",T),()=>{window.removeEventListener("resize",T)})),[T]),n.createElement(b,{"aria-label":$(f.mastodonEmbedAriaLabelText),className:t,ref:C},k?n.createElement(y,{className:"mastodon-embed",src:i,style:{height:x},ref:S,onLoad:T,...e}):n.createElement(h,{hasConsent:w.targeting,url:o,consentBannerHeader:f.consentBannerHeader}))};w.propTypes={attributes:i.object,className:i.string,url:i.string.isRequired},w.displayName="MastodonEmbed",e.exports=w},75479:(e,t,o)=>{const i=o(75999).default,{calculateSpacing:n}=o(26865),a=i.iframe.withConfig({displayName:"MastodonEmbedIframe"})`
  display: block;
  border: 0;
  border-radius: 8px;
  width: 600px;
  max-width: 100%;
  overflow: hidden;
`,r=i.div.withConfig({displayName:"MastodonEmbedContainer"})`
  margin: ${n(5)} auto;

  .mastodon-embed {
    margin-right: auto;
    margin-left: auto;
  }
`;e.exports={MastodonEmbedContainer:r,MastodonEmbedIframe:a}},83713:(e,t,o)=>{const i=o(3442);t.A=(0,i.defineMessages)({mastodonEmbedAriaLabelText:{id:"MastodonEmbed.AriaLabelText",defaultMessage:"social media post",description:"ARIA label for the mastodon embed container on Mastodon Embed"},consentBannerHeader:{id:"MastodonEmbed.ConsentBannerHeader",defaultMessage:"Mastodon content",description:"Header for message banner"}})},13447:(e,t,o)=>{const i=o(5556),n=o(96540),{useEffect:a,useState:r}=o(96540),{useIntl:s}=o(3442),{MessageBannerContent:l,MessageBannerWrapper:d,MessageBannerTitle:c,MessageBannerCloseButton:m,MessageBannerBookmarkWrapper:p}=o(8070),u=o(16).A,{trackComponent:g}=o(92716),h=o(30616),{storageFactory:b}=o(60663),{BookmarkIcon:y}=o(72964),f=o(73730),w=b((()=>window.localStorage)),C=({children:e,className:t,contentAlign:o,btnSize:i,btnStyle:b,buttonLabel:C,delayDuration:v,isFixed:$,shouldAddButton:k,buttonClickHandler:x,isDisclaimer:E,shouldShowCloseButton:S,title:T,showMessageBannerBookmark:N})=>{const[I,B]=n.useState(!1);n.useEffect((()=>{g("MessageBanner"),w.removeItem("alreadyShown")}),[]);const{formatMessage:P}=s(),[L,A]=r(),[H,M]=r(!1);if(a((()=>(v>0&&!L&&A(setTimeout((()=>{M(!0)}),v)),()=>{clearTimeout(L)})),[L,v]),H)return null;const R={label:P(u.saveStory),url:"#",network:"bookmark",behavior:"bookmark"};return!I&&n.createElement(d,{className:t,"data-testid":"message-banner",isFixed:$,isDisclaimer:E,shouldShowCloseButton:S},T&&n.createElement(c,{contentAlign:o},T),n.createElement(l,{contentAlign:o,isDisclaimer:E},e),S&&n.createElement(m,{ButtonIcon:h,onClickHandler:()=>{B(!0),M(!0)},role:"button","aria-expanded":h,label:"",isIconButton:!0,btnStyle:"text"}),k&&n.createElement(f,{role:"button",label:C,btnStyle:b,size:i,onClickHandler:x}),N&&n.createElement(p,null,n.createElement(y,{link:R,theme:"standard",isUrlBookmark:!0,isBookmarkButton:!0})))};C.propTypes={btnSize:i.string,btnStyle:i.string,buttonClickHandler:i.func,buttonLabel:i.string,children:i.node.isRequired,className:i.string,contentAlign:i.oneOf(["left","center"]),delayDuration:i.number,isDisclaimer:i.bool,isFixed:i.bool,shouldAddButton:i.bool,shouldShowCloseButton:i.bool,showMessageBannerBookmark:i.bool,title:i.string},C.defaultProps={contentAlign:"left",delayDuration:0,isDisclaimer:!1,isFixed:!1,showMessageBannerBookmark:!1},C.displayName="MessageBanner",e.exports=C},62282:(e,t,o)=>{e.exports=o(13447)},8070:(e,t,o)=>{const i=o(75999).default,{getColorStyles:n,calculateSpacing:a,getColorToken:r,getTypographyStyles:s,minScreen:l,maxScreen:d}=o(26865),{BaseText:c}=o(76955),m=o(73730),{BREAKPOINTS:p}=o(96472),u=i.div.withConfig({displayName:"MessageBannerWrapper"})`
  ${({shouldShowCloseButton:e})=>e&&"display: flex;"}

  ${({theme:e})=>n(e,"background","colors.interactive.base.white")};
  ${({theme:e})=>n(e,"border-color","colors.consumption.body.standard.divider")};

  ${({isDisclaimer:e})=>!e&&`\n    border-width: 1px;\n    border-style: solid;\n    box-sizing: border-box;\n    padding: ${a(1.5,"px")} ${a(2,"px")};\n    ${l(p.md)} {\n      padding: ${a(2,"px")};\n    }\n  `}

  ${({isDisclaimer:e})=>e&&`\n    display: flex;\n    position: fixed;\n    top: 50px;\n    right: 50px;\n    bottom: 50px;\n    left: 50px;\n    flex-direction: row;\n    align-items: flex-start;\n    margin: auto;\n    margin-right: auto;\n    margin-left: auto;\n    border-width: 1px;\n    border-style: solid;\n    padding: 0;\n    width: ${a(87.5,"px")};\n    height: fit-content;\n    box-sizing: border-box;\n    @media (max-width: 768px) {\n      right: ${a(3,"px")};\n      left: ${a(3,"px")};\n      width: auto;\n      top: 120px;\n    }\n  `}
  ${({isFixed:e})=>e?`\n          align-items: center;\n          min-height: ${a(7)};\n          z-index: 1000;\n        `:""}
`,g=i(c).withConfig({displayName:"MessageBannerContent"})`
  ${({isDisclaimer:e})=>!e&&"\n    width: 100%;\n    overflow-wrap: break-word;\n  "}

  ${({isDisclaimer:e})=>e&&`\n    margin: ${a(3,"px")} 0 ${a(3,"px")}\n      ${a(3,"px")};\n    width: 100%;\n    overflow-wrap: break-word;\n    line-height: ${a(2,"px")};\n    font-size: ${a(1.5,"px")};\n    font-style: normal;\n    ${({theme:e})=>s(e,"typography.definitions.utility.assistive-text")}\n    color: ${r("colors.consumption.lead.standard.context-tertiary")} !important;\n  `}

  a:link, a:visited, a:active {
    text-decoration: underline;
    color: ${r("colors.consumption.lead.standard.context-tertiary")};
  }

  text-align: ${({contentAlign:e})=>e};
  /*
   * This is used for the redirect message. It might be that in the future we
   * would prefer to include it in the context only. This is to make the child
   * content sit flush to the padding at the top and bottom.
   */
  > *:first-child {
    margin-top: 0;
  }

  > *:last-child {
    margin-bottom: 0;
  }
`,h=i("div").withConfig({displayName:"MessageBannerTitle"})`
  ${({theme:e})=>s(e,"typography.definitions.consumptionEditorial.description-feature")};
  padding: ${a(2,"px")} 0;
  width: 100%;
  text-align: ${({contentAlign:e})=>e};
  line-height: ${a(3.5,"px")};
`,b=i(m.Utility).withConfig({displayName:"MessageBannerCloseButton"})`
  align-self: flex-start;
  margin: ${a(2,"px")};
  border-width: 0;
  width: 0;
  min-width: 0;
  height: 0;

  svg {
    max-width: fit-content;
  }

  svg path {
    fill: black;
  }
`;g.defaultProps={as:"div",colorToken:"colors.consumption.lead.standard.context-tertiary",typeIdentity:"typography.definitions.utility.assistive-text"};const y=i("div").withConfig({displayName:"MessageBannerBookmarkWrapper"})`
  display: flex;
  flex-direction: column;

  button {
    margin-bottom: 16px;
    ${d(p.md)} {
      margin-right: 16px;
      margin-left: 16px;
    }
    ${({theme:e})=>n(e,"background","colors.interactive.base.brand-primary")};

    &:hover,
    &:focus,
    &:active {
      ${({theme:e})=>n(e,"background-color","colors.interactive.base.brand-primary")};
    }
  }

  span {
    ${({theme:e})=>n(e,"color","colors.interactive.base.white")};
  }

  svg {
    width: 24px;
    height: 24px;

    path {
      ${({theme:e})=>n(e,"fill","colors.interactive.base.white")};
    }
  }
`;e.exports={MessageBannerWrapper:u,MessageBannerContent:g,MessageBannerTitle:h,MessageBannerCloseButton:b,MessageBannerBookmarkWrapper:y}},16:(e,t,o)=>{const{defineMessages:i}=o(3442);t.A=i({saveStory:{id:"MessageBanner.saveStory",defaultMessage:"Save story",description:"Label for the bookmark icon"}})},23616:(e,t,o)=>{const i=o(5556),n=o(96540),{useIntl:a}=o(3442),{useState:r,useEffect:s}=o(96540),l=o(90906),d=o(69657),{trackComponent:c}=o(92716),{NativeShareIconWrapper:m}=o(66702),p=o(73730),u=o(91560).A,g=({buttonTitle:e,parentCallBack:t,shareData:o,shareCallback:i,hasDarkBackground:g,showOnlyIcon:h=!1,shouldUseAlternativeIconStyle:b=!1,theme:y})=>{n.useEffect((()=>{c("NativeShareButton")}),[]);const{formatMessage:f}=a(),[w,C]=r(!1),v=b?d:l,$="inverted"===y?p.UtilityInverted:p.Utility;s((()=>{t&&t(w)}),[w,t]);const k=async(e,t)=>{if(!Object.keys(e||{}).length||!navigator?.share)return!1;let o=null;try{await navigator.share(e)}catch(e){o=e?.message}return"function"==typeof t&&t({type:"native-sharing",error:o}),!0},x=e=>{e&&!navigator?.share&&C(!w)};return h?n.createElement(m,{hasDarkBackground:g},n.createElement(v,{size:b?32:24,onIconClick:()=>{x(t),k(o,i)},onKeyDown:e=>{13===e.keyCode&&(x(t),k(o,i))},tabIndex:"0"})):n.createElement($,{onClickHandler:()=>{k(o,i),x(t)},btnStyle:"outlined",label:e||f(u.buttonTitle),iconPosition:"before",hasEnableIcon:!0,hasDarkBackground:g,ButtonIcon:()=>n.createElement(m,{hasDarkBackground:g},n.createElement(v,null))})};g.propTypes={buttonTitle:i.string,hasDarkBackground:i.bool,parentCallBack:i.func,shareCallback:i.func,shareData:i.object.isRequired,shouldUseAlternativeIconStyle:i.bool,showOnlyIcon:i.bool,theme:i.oneOf(["standard","inverted","special"])},g.displayName="NativeShareButton",e.exports=g},77554:(e,t,o)=>{const{asConfiguredComponent:i}=o(12892),n=o(23616);e.exports=i(n,"NativeShareButton")},66702:function(e,t,o){var i=this&&this.__importDefault||function(e){return e&&e.__esModule?e:{default:e}};Object.defineProperty(t,"__esModule",{value:!0}),t.NativeShareIconWrapper=void 0;const n=i(o(75999)),{INTERACTIVE:a}=o(96472),r=n.default.div.withConfig({displayName:"NativeShareIconWrapper"})`
  height: 14px;

  path {
    transition: fill ${a.timingButtonDefault} ease-in;
    fill: currentColor;
  }
`;t.NativeShareIconWrapper=r},91560:(e,t,o)=>{const i=o(3442);t.A=(0,i.defineMessages)({buttonTitle:{id:"NativeShareButton.ButtonTitle",defaultMessage:"Share",description:"Native Share Button component button title text",isConfigurable:!0}})},24482:(e,t,o)=>{const{connect:i}=o(67851),n=o(85225),a=i((e=>{const{disableOutbrain:t}=e;return{shouldSuppressScriptInjection:t}}))(n);a.displayName="OutbrainWidget",e.exports=a},85225:(e,t,o)=>{const i=o(96540),n=o(5556),{useInView:a}=o(78391),{ConsentContext:r}=o(85438),{googleAnalytics:s}=o(90090),{useHasScrolled:l}=o(52064),{OutbrainWidgetWrapper:d,OutbrainWidgetContent:c}=o(99299),{trackComponent:m}=o(92716),p=({canonicalUrl:e,className:t,shouldSuppressScriptInjection:o,template:n,widgetId:p})=>{i.useEffect((()=>{m("OutbrainWidget")}),[]);const u=i.useContext(r),[g,h]=i.useState(!1),[b,y]=i.useState(!1),[f,w]=a({rootMargin:"500px"}),C=l();return i.useEffect((()=>{w&&(g||(s.emitUniqueGoogleTrackingEvent("outbrain-impression",{}),h(!0)),u.targeting&&!b&&C&&!o&&((()=>{const e="outbrain-widget__script";if(!document.getElementById(e)){const t=document.createElement("script");t.async=!0,t.id=e,t.src="https://widgets.outbrain.com/outbrain.js",document.body.appendChild(t)}})(),y(!0)))}),[u.targeting,g,b,C,w,o]),i.createElement(d,{className:t,ref:f,"data-testid":"OutbrainWidgetWrapper"},i.createElement(c,{className:"OUTBRAIN","data-ob-template":n,"data-src":e,"data-widget-id":p,"data-testid":"OutbrainWidgetContent"}))};p.propTypes={canonicalUrl:n.string.isRequired,className:n.string,shouldSuppressScriptInjection:n.bool,template:n.string.isRequired,widgetId:n.string.isRequired},e.exports=p},7641:(e,t,o)=>{e.exports=o(24482)},99299:(e,t,o)=>{const{default:i}=o(75999),{calculateSpacing:n}=o(26865),a=i.div.withConfig({displayName:"OutbrainWidgetWrapper"})`
  position: relative;
  margin-top: ${n(3)}; /* 1 */
  margin-bottom: ${n(5)};
  width: 100%;
`,r=i.div.withConfig({displayName:"OutbrainWidgetContent"})``;e.exports={OutbrainWidgetWrapper:a,OutbrainWidgetContent:r}},30633:(e,t,o)=>{const i=o(96540),{useContext:n,useEffect:a}=o(96540),r=o(5556),{ConsentContext:s}=o(85438),l=({apiKey:e})=>{const t=n(s);return a((()=>{t.performance&&(()=>{if(!document.getElementById("parsely-script")){const e=document.createElement("script");e.id="parsely-script",e.src="https://d1z2jf7jlzjs58.cloudfront.net/p.js",document.body.appendChild(e)}})()}),[t.performance]),i.createElement(i.Fragment,null,i.createElement("div",{id:"parsely-root",style:{display:"none"}},i.createElement("div",{id:"parsely-cfg","data-parsely-site":e})),i.createElement("script",{dangerouslySetInnerHTML:{__html:"\n            window.PARSELY = {\n              autotrack: false,\n              onReady: () => { window.PARSELY.resolver(); }\n            };\n            window.PARSELY.ready = new Promise((resolver) => { window.PARSELY.resolver = resolver; });\n          "}}))};l.propTypes={apiKey:r.string.isRequired},e.exports=l},66366:(e,t,o)=>{const i=o(30633);e.exports={ParselyScript:i}},78981:(e,t,o)=>{const i=o(5556),n=o(96540),a=o(49870),r=o(9599),s=o(45102),{trackComponent:l}=o(92716),d=o(17468),c=o(87006),{withPaywallSparrowClickTracking:m}=o(97211),p={},u=a([c,d,m]),g=e=>{n.useEffect((()=>{l("PaywallConductor")}),[]);const{component:t,name:o,payment:i,paywall:a}=e;if(void 0===i.form)return null;if(void 0===a.strategy)return null;const d=r[e.strategy||a.strategy];if(void 0===d)return null;if(!d.names.includes(o))return null;const c=p[o]||u(t);return p[o]=c,n.createElement(c,{...s.execute(d,e)})};g.propTypes={component:i.func.isRequired,logo:i.object,name:i.string.isRequired,payment:i.object.isRequired,paywall:i.shape({strategy:i.string}),strategy:i.string,user:i.object.isRequired},g.displayName="PaywallConductor",e.exports=g},46944:(e,t,o)=>{const i=o(49870),n=o(78981),{connectDomain:a}=o(57744),r=a("logo"),s=a("user"),l=a("paywall"),d=a("payment"),c=o(49670),{withIncognitoDetection:m,withVisibilityState:p}=o(15356),{asConfiguredComponent:u}=o(12892),g=i([m,l,s,d,c,p({name:"footer",className:"site-footer"}),r]);e.exports={PaywallConductor:g(u(n,"PaywallConductor")),withScrollingState:c}},60471:e=>{e.exports={list:[{conditions:{name:"chunked-article-content","payment.form":""},properties:{shouldTruncate:!0}},{conditions:{name:"chunked-gallery-content","payment.form":""},properties:{shouldTruncate:!0}}],names:["chunked-article-content","chunked-gallery-content"]}},78561:e=>{e.exports={defaults:{isVisible:!1},list:[{conditions:{name:"incognito-modal","payment.form":"sample","user.isAuthenticated":!1,"browser.incognitoMode":!0},properties:{position:"incognito-modal-call-to-action"}},{conditions:{name:"chunked-article-content","payment.form":""},properties:{shouldTruncate:!0}},{conditions:{name:"chunked-article-content","payment.form":"sample","user.isAuthenticated":!1,"browser.incognitoMode":!0},properties:{shouldTruncate:!0}},{conditions:{name:"chunked-gallery-content","payment.form":""},properties:{shouldTruncate:!0}},{conditions:{name:"chunked-gallery-content","payment.form":"sample","user.isAuthenticated":!1,"browser.incognitoMode":!0},properties:{shouldTruncate:!0}}],names:["incognito-modal","chunked-article-content","chunked-gallery-content"]}},9599:(e,t,o)=>{const i=o(60471),n=o(78561);e.exports={alpha:i,beta:n}},45102:(e,t,o)=>{const i=o(40860),n=o(55378),a=o(87612),r=o(58156);e.exports={execute:function(e,t){const o=a(e.list,(function(e){return i(e.conditions,((e,o,i)=>e&&r(t,i)===o),!0)})),s=n(o,"properties");return Object.assign({},e.defaults,t,...s)}}},17468:(e,t,o)=>{const i=o(96540),n=o(5556),{googleAnalytics:a}=o(90090),r=o(31170);e.exports=e=>{const t=e.displayName||e.name||"Component";class o extends i.Component{constructor(){super(...arguments),this.render=()=>i.createElement(e,{...this.props})}componentDidUpdate(){this.emit()}emitIncognitoDetectionEvent(){(this.props.browser||{}).incognitoMode&&a.emitUniqueGoogleTrackingEvent("privacy-mode-true")}emitSparrowInViewPaywallTrackingEvent(){const{cnt:e,max:t,name:o,position:i}=function(e){const{name:t,position:o}=e,i=e.payment||{};let n,a;return i.form&&({max:a,cnt:n}=i[i.form]||{}),{cnt:n,max:a,name:t,position:o}}(this.props),n=t&&e&&t-e,a=i||o,s={...e&&{dim2:e},...n&&{dim3:n},...a&&{dim4:a}};r.emitUniqueSparrowTrackingEvent("paywall","in-view",s)}emit(){const{isVisible:e}=this.props;e&&(this.emitSparrowInViewPaywallTrackingEvent(),this.emitIncognitoDetectionEvent())}}return o.propTypes={browser:n.shape({incognitoMode:n.bool}),isVisible:n.bool,name:n.string,payment:n.shape({sample:n.shape({cnt:n.number,max:n.number})}),position:n.string},o.displayName=`withAnalytics(${t})`,o}},87006:(e,t,o)=>{const i=o(96540),{buildMarkName:n,buildMeasureName:a,perfMark:r,perfMeasure:s}=o(56822);e.exports=e=>{const t=e.displayName||e.name||"Component",o=t,l="initialize-start",d="initialize-end";class c extends i.Component{constructor(t){super(t),this.render=()=>i.createElement(e,{...this.props}),r(n(o,l))}componentDidMount(){r(n(o,d)),s(a(o,l,d))}}return c.displayName=`withLifecycleTiming(${t})`,c}},97211:(e,t,o)=>{const i=o(96540),n=o(20249),a=o(31170),r=e=>{let t=e.target.id||e.target.className||e.target.tagName;e.target.innerText&&(t+=`-${e.target.innerText}`),t=n(t),a.trackSparrowEvent("paywall","click",{dim7:t})};e.exports={withPaywallSparrowClickTracking:e=>{const t=e.displayName||e.name||"Component",o=t=>i.createElement("div",{onClick:r,role:"none"},i.createElement(e,{...t}));return o.displayName=`withPaywallSparrowClickTracking(${t})`,o},logSparrowClick:r}},49670:(e,t,o)=>{const i=o(7350),n=o(96540),a=o(2404);e.exports=(e,t="scrolling")=>{const o=e.displayName||e.name;class r extends n.Component{constructor(){super(),this.setScrollState=e=>{const{scrollTop:t}=e.target.scrollingElement,o=function(e,t){const o=e-t;return o<0?"up":o>0?"down":""}(t,this.state.scrollTop),i=o&&o!==this.state.direction;this.setState({scrollTop:t}),i&&this.setState({direction:o})},this.render=()=>{const o={[t]:{direction:this.state.direction}};return n.createElement(e,{...this.props,...o})},this.state={scrollTop:0},this.throttledSetScrollState=i(this.setScrollState,150)}componentDidMount(){window.addEventListener("scroll",this.throttledSetScrollState)}shouldComponentUpdate(e,t){return!a(this.props,e)||this.state.direction!==t.direction}componentWillUnmount(){window.removeEventListener("scroll",this.throttledSetScrollState)}}return r.displayName=`withScrollingState(${o})`,r}},27797:(e,t,o)=>{const i=o(5556),n=o(96540),{useContext:a,useEffect:r}=n,{useIntl:s}=o(3442),{trackComponent:l}=o(92716),{useContentLang:d}=o(76573),{ConsentContext:c}=o(85438),m=o(70920),p=o(83561),{PinterestContainer:u,PinterestLink:g}=o(26428),h=o(50134).A,b=({attributes:e,className:t,url:o})=>{n.useEffect((()=>{l("PinterestEmbed")}),[]);const i=a(c),[b,y]=m(),{formatMessage:f}=s(),w=d(),C=i.targeting&&y;return r((()=>{C&&(()=>{if(document.getElementById("pinterest-embed"))window.PinUtils&&window.PinUtils.build();else{const e=document.createElement("script");e.id="pinterest-embed",e.className="pinterest-embed",e.src="https://assets.pinterest.com/js/pinit.js",document.body.appendChild(e)}})()}),[C]),n.createElement(u,{...e,className:t,"aria-label":f(h.pinterestEmbedAriaLabelText),ref:b},C?n.createElement(g,{href:o,"data-pin-do":"embedPin","data-pin-width":"large","data-pin-lang":w.split("-")[0]},o):n.createElement(p,{hasConsent:i.targeting,url:o,consentBannerHeader:h.consentBannerHeader}))};b.propTypes={attributes:i.object,className:i.string,url:i.string.isRequired},b.displayName="PinterestEmbed",e.exports=b},61784:(e,t,o)=>{e.exports=o(27797)},26428:(e,t,o)=>{const i=o(75999).default,{BaseLink:n}=o(76955),{calculateSpacing:a}=o(26865),r=i.div.withConfig({displayName:"PinterestContainer"})`
  align-self: center;
  margin: ${a(5)} auto;
  text-align: center;
  justify-self: center;
`,s=i(n).withConfig({displayName:"PinterestLink"})`
  overflow-wrap: break-word;
`;s.defaultProps={colorSecondaryLinkToken:"colors.interactive.base.light",colorStaticLinkToken:"colors.interactive.base.light",hasUnderline:!0},e.exports={PinterestContainer:r,PinterestLink:s}},50134:(e,t,o)=>{const i=o(3442);t.A=(0,i.defineMessages)({pinterestEmbedAriaLabelText:{id:"PinterestEmbed.AriaLabelText",defaultMessage:"social media post",description:"ARIA label for the pinterest embed container on Pinterest Embed"},consentBannerHeader:{id:"PinterestEmbed.ConsentBannerHeader",defaultMessage:"Pinterest content",description:"Header for message banner"}})},76241:(e,t,o)=>{const i=o(5556),n=o(96540),{PullQuoteEmbedWrapper:a,PullquoteDecorativeBorder:r}=o(9865),{asConfiguredComponent:s}=o(12892),{trackComponent:l}=o(92716),d=({attributes:e,children:t,className:o,shouldEnableFullArticleInverted:i,variations:{isAggressive:s,isUnderlined:d,textAlign:c,hasBackgroundColor:m,hasLeftBorder:p},variationName:u})=>(n.useEffect((()=>{l("PullquoteEmbed",u)}),[u]),n.createElement(a,{...e,"aria-hidden":"true",textAlign:c,isAggressive:s,isUnderlined:d,hasLeftBorder:p,hasBackgroundColor:m,className:o,shouldEnableFullArticleInverted:i},p&&n.createElement(r,null),t));d.propTypes={attributes:i.object,children:i.oneOfType([i.arrayOf(i.node),i.node]).isRequired,className:i.string,shouldEnableFullArticleInverted:i.bool,variationName:i.string,variations:i.shape({hasBackgroundColor:i.bool,hasLeftBorder:i.bool,isAggressive:i.bool,isUnderlined:i.bool,textAlign:i.oneOf(["center","left"])})},d.defaultProps={variations:{hasLeftBorder:!0,isAggressive:!1,isUnderlined:!1,textAlign:"left",hasBackgroundColor:!1}},d.displayName="PullquoteEmbed",e.exports=s(d,"PullquoteEmbed")},40007:(e,t,o)=>{e.exports=o(5433)},9865:(e,t,o)=>{const{default:i,css:n}=o(75999),{calculateSpacing:a,getTypographyStyles:r,getColorStyles:s,getColorToken:l}=o(26865),d=i.div.withConfig({displayName:"PullQuoteDecorativeBorder-sc"})`
  grid-area: pullquote-border;
  border-width: 0 0 0 4px;
  border-style: solid;
  content: ' ';
  ${({theme:e})=>s(e,"border-color","colors.consumption.body.standard.display-signature")};
`,c=i.div.withConfig({displayName:"PullQuoteEmbedContent-sc"})`
  grid-area: pullquote-content;
  ${({theme:e})=>r(e,"typography.definitions.consumptionEditorial.display-small")};
  margin: 0 auto;
  width: 100%;

  p {
    margin-block-start: ${a(2)};
    margin-block-end: ${a(2)};
    margin: 0;
    ${({theme:e})=>s(e,"color","colors.consumption.body.standard.body")};
  }
`,m=i.div.withConfig({displayName:"PullQuoteEmbedCredit-sc"})`
  grid-area: pullquote-credit;
  ${({theme:e})=>r(e,"typography.definitions.globalEditorial.accreditation-core")};
  margin-top: ${a(3)};
  width: 100%;
  ${({theme:e})=>s(e,"color","colors.consumption.body.standard.body")};

  &::before {
    margin-right: ${a(1)};
    content: '—';
  }
`,p=n`
  ${c},
  ${c} > p {
    text-decoration: underline;
    ${({theme:e})=>s(e,"text-decoration-color","colors.consumption.body.standard.display-signature")};
  }
`,u=i.aside.withConfig({displayName:"PullQuoteEmbedWrapper-sc"})`
  display: grid;
  grid-template-areas:
    'pullquote-border pullquote-content .'
    'pullquote-border pullquote-credit .';
  grid-template-columns: auto 1fr auto;
  margin-block-start: ${a(5)};
  margin-block-end: ${a(5)};
  column-gap: ${a(3)};

  ${({hasBackgroundColor:e,hasLeftBorder:t})=>e?n`
        background-color: ${l("colors.background.brand")};
        padding-top: ${a(5)};
        padding-right: ${a(2)};
        padding-bottom: ${a(5)};
        padding-left: ${a(t?5:2)};
      `:""}

  ${({theme:e})=>s(e,"color","colors.consumption.body.standard.display-texture")};

  text-align: ${e=>e.textAlign};
  ${({textAlign:e})=>"center"===e?n`
          text-align: center;

          ${m} {
            ${({theme:e})=>r(e,"typography.definitions.consumptionEditorial.citation")};
            display: inline-block;
            width: 100%;
            text-decoration: none;

            &::before {
              display: none;
            }
          }
        `:""}

  ${({isUnderlined:e})=>e&&p};

  ${({shouldEnableFullArticleInverted:e,theme:t})=>e&&`\n  ${c} p {\n  color: ${l(t,"colors.consumption.body.inverted.body")};\n}\n\n  ${m} {\n  color: ${l(t,"colors.consumption.body.inverted.body")};\n}\n`}
`;e.exports={PullquoteDecorativeBorder:d,PullQuoteEmbedContent:c,PullQuoteEmbedCredit:m,PullQuoteEmbedWrapper:u}},5433:(e,t,o)=>{const{asVariation:i}=o(81372),n=o(76241);n.Center=i(n,"Center",{hasLeftBorder:!1,isAggressive:!1,hasBackgroundColor:!1,isUnderlined:!1,textAlign:"center"}),n.Deemphasized=i(n,"Deemphasized",{hasLeftBorder:!1,isAggressive:!1,hasBackgroundColor:!1,isUnderlined:!1,textAlign:"left"}),n.CenterUnderline=i(n,"CenterUnderline",{hasLeftBorder:!1,isAggressive:!1,hasBackgroundColor:!1,isUnderlined:!0,textAlign:"center"}),n.Aggressive=i(n,"Aggressive",{hasLeftBorder:!0,isAggressive:!0,isUnderlined:!1,hasBackgroundColor:!0,textAlign:"left"}),e.exports=n},6605:(e,t,o)=>{const i=o(32485),n=o(5556),a=o(96540),{trackComponent:r}=o(92716),s=o(48141);class l extends a.PureComponent{componentDidMount(){r("ReCaptcha");const{recaptchaCallback:e,recaptchaSiteKey:t,recaptchaSize:o,widgetId:i}=this.props;t&&s.injectV2RecaptchaScript().then((()=>{s.generateRecaptchaWidget(i,{sitekey:t,size:o,callback:e})})).catch((()=>{console.warn("Error: adding ReCAPTCHA in componentDidMount failed")}))}render(){const{className:e,widgetId:t}=this.props;return a.createElement("div",{className:i("re-captcha",e),id:t})}}l.defaultProps={recaptchaSize:"invisible"},l.propTypes={className:n.string,recaptchaCallback:n.func,recaptchaSiteKey:n.string.isRequired,recaptchaSize:n.oneOf(["invisible","normal","compact"]),widgetId:n.string.isRequired},e.exports=l},48141:(e,t,o)=>{const{waitForElm:i}=o(79815);e.exports={centerAlignRecaptchaChallenge:function(){i('[src^="https://www.google.com/recaptcha/api2/bframe"]').then((e=>{if(e){const t=e.parentNode.style;t.position="fixed",t.left="50%",t.top="50%",t.right="auto",t.transform="translate(-50%, -50%)"}}))},executeV2Recaptcha:function(){if(!window.grecaptcha)return;const{grecaptcha:e}=window;e.getResponse()&&e.reset(),window.grecaptcha.execute()},generateRecaptchaWidget:function(e,{sitekey:t,callback:o,size:i}={}){const n=window.grecaptcha||!1;n&&n.ready((()=>{n.render(e,{sitekey:t,size:i,callback:o})}))},injectV2RecaptchaScript:function(){if(!document.getElementById("recaptcha-api")){const e=document.createElement("script");return e.id="recaptcha-api",e.src="https://www.google.com/recaptcha/api.js?render=explicit",e.async=!0,e.defer=!0,document.body.appendChild(e),new Promise(((t,o)=>{e.addEventListener("load",(()=>{t()})),e.addEventListener("error",(()=>{o()}))}))}return Promise.resolve()}}},59376:(e,t,o)=>{e.exports=o(6605)},37134:(e,t,o)=>{const i=o(5556),n=o(96540),a=o(24277),r=o(94337),{trackComponent:s}=o(92716),{googleAnalytics:l,componentTracking:d}=o(90090),{SavingsUnitedCouponsWrapper:c,SavingsUnitedCouponsSectionTitle:m,SavingsUnitedCouponsGrid:p,SavingsUnitedCouponsGridItems:u,SavingsUnitedCouponsContent:g,SavingsUnitedCouponsAnchorText:h,SavingsUnitedCouponsOfferDek:b,CouponResponsiveImage:y,CouponGrid:f,CouponLogo:w}=o(28363),C=({items:e,shouldEnableBundleComponentAnalytics:t,trackingNamespace:o})=>e.map(((e,i)=>{const a=d.addDataSectionTitleAttribute(t,o,i);return n.createElement(u,{"aria-label":e.anchor_text,href:e.url,name:e.name,key:i,title:e.anchor_text,onClick:()=>{return t=e.url,o=e.name,n=i+1,void l.emitGoogleTrackingEvent("SavingsUnitedCoupon-click",{"coupon.url":t,"coupon.name":o,"coupon.position":n});var t,o,n},...a},n.createElement(y,{href:e.url,name:e.anchor_text},n.createElement(w,{alt:e.logo,src:e.logo})),n.createElement(g,null,n.createElement(h,{dangerouslySetInnerHTML:{__html:e.anchor_text}}),n.createElement(r,{lines:2},n.createElement(b,{dangerouslySetInnerHTML:{__html:e.best_offer_text},"data-testid":"CouponItemDek"}))))})),v=({dividerColor:e,heading:t,items:o,sectionTitleVariation:i,shouldDisplaySectionTitle:r,isTitleLink:l,linkToCoupon:d,shouldEnableBundleComponentAnalytics:u,trackingNamespace:g})=>{n.useEffect((()=>{s("SavingsUnitedCoupons")}),[]);const h=l?d:t;return n.createElement(c,null,n.createElement(f,null,r&&n.createElement(m,{as:a[i],dangerousHed:h,dividerColor:e}),o.length>=1&&n.createElement(p,null,n.createElement(C,{items:o,shouldEnableBundleComponentAnalytics:u,trackingNamespace:g}))))};v.propTypes={dividerColor:i.string,heading:i.string,isTitleLink:i.bool,items:i.array,linkToCoupon:i.string,sectionTitleVariation:i.oneOf(["LineAboveLineBelowTextCenter"]),shouldDisplaySectionTitle:i.bool,shouldEnableBundleComponentAnalytics:i.bool,trackingNamespace:i.string},v.defaultProps={heading:"Top Discounts",isTitleLink:!1,sectionTitleVariation:"LineAboveLineBelowTextCenter",shouldDisplaySectionTitle:!1},v.displayName="SavingsUnitedCoupons",e.exports=v},65153:(e,t,o)=>{const{asConfiguredComponent:i}=o(12892),n=o(37134);e.exports=i(n,"SavingsUnitedCoupons")},28363:(e,t,o)=>{const{default:i,css:n}=o(75999),{cssVariablesGrid:a,applyCustomDividerColor:r}=o(1123),{BREAKPOINTS:s}=o(96472),{calculateSpacing:l,getColorToken:d,getTypographyStyles:c,minScreen:m,maxScreen:p}=o(26865),u=i.div.withConfig({displayName:"SavingsUnitedCouponsWrapper"})`
  ${a()}
  display: grid;
  column-gap: var(--grid-gap);
  margin: 0 auto;
  margin-bottom: ${l(3)};
  padding-right: var(--grid-margin);
  padding-left: var(--grid-margin);
  width: 100%;
  max-width: 1600px;
  row-gap: var(--grid-gap);
`,g=i.div.withConfig({displayName:"CouponGrid"})`
  grid-column: 1 / -1;
`,h=i.div.withConfig({displayName:"CouponResponsiveImage"})`
  display: flex;
  justify-content: center;
  padding: ${l(3)};
  width: 100%;
  text-align: center;
  ${p(`calc(${s.lg} - 1px)`)} {
    padding: ${l(1)};
  }
  ${m(s.lg)} {
    background-color: ${d("colors.consumption.body.special.bg-card")};
    height: ${l(16)};
  }
`,b=i.div.withConfig({displayName:"SavingsUnitedCouponsGrid"})`
  display: grid;
  ${a()}
  ${p(`calc(${s.lg} - 1px)`)} {
    --grid-gap: ${l(1)};
  }
  row-gap: var(--grid-gap);
  column-gap: var(--grid-gap);
  ${m(s.lg)} {
    grid-template-columns: repeat(6, 2fr);
  }
  ${({theme:e})=>c(e,"typography.definitions.discovery.hed-bulletin-primary")}
`,y=i.div.withConfig({displayName:"SavingsUnitedCouponsSectionTitle"})`
  ${({dividerColor:e})=>e&&n`
      ${r(e)};
    `}
  margin-bottom: ${l(4)};
  ${p(`calc(${s.lg} - 1px)`)} {
    margin-bottom: ${l(2)};
  }
`,f=i.a.withConfig({displayName:"SavingsUnitedCouponsGridItems"})`
  display: grid;
  grid-template-rows: ${l(17)} auto;
  text-decoration: none;
  ${p(`calc(${s.lg} - 1px)`)} {
    grid-template-columns: ${l(14)} auto;
    grid-template-rows: ${l(10)} auto;

    &:not(:last-child) {
      border-bottom: 2px solid
        ${d("colors.discovery.body.white.divider")};
    }
  }
  ${p(`calc(${s.md} - 1px)`)} {
    grid-template-columns: ${l(12)} auto;
    grid-template-rows: ${l(12)} auto;
  }
`,w=i.div.withConfig({displayName:"SavingsUnitedCouponsContent"})`
  ${p(`calc(${s.lg} - 1px)`)} {
    margin-top: auto;
    margin-bottom: auto;
  }
`,C=i.span.withConfig({displayName:"SavingsUnitedCouponsAnchorText"})`
  ${({theme:e})=>c(e,"typography.definitions.globalEditorial.context-primary")}
  color: ${d("colors.discovery.body.white.description")};
`,v=i.p.withConfig({displayName:"SavingsUnitedCouponsOfferDek"})`
  margin-top: ${l(1)};
  cursor: pointer;
  color: ${d("colors.discovery.body.white.heading")};
  ${p(`calc(${s.lg} - 1px)`)} {
    margin-bottom: 0;
  }
  ${m(s.lg)} {
    display: box;
    overflow: hidden;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
  }
`,$=i.img.withConfig({displayName:"CouponLogo"})``;e.exports={SavingsUnitedCouponsSectionTitle:y,SavingsUnitedCouponsGrid:b,SavingsUnitedCouponsWrapper:u,SavingsUnitedCouponsGridItems:f,SavingsUnitedCouponsContent:w,SavingsUnitedCouponsAnchorText:C,SavingsUnitedCouponsOfferDek:v,CouponResponsiveImage:h,CouponGrid:g,CouponLogo:$}},24409:(e,t,o)=>{const i=o(32485),n=o(5556),a=o(96540),{trackComponent:r}=o(92716),s=({className:e,children:t,hasDropcap:o})=>(a.useEffect((()=>{r("SectionEmbed")}),[]),a.createElement("section",{className:i("section-embed",{"section-embed--with-dropcap":o},e)},t));s.propTypes={children:n.node.isRequired,className:n.string,hasDropcap:n.bool},e.exports=s},96505:(e,t,o)=>{e.exports=o(24409)},39362:(e,t,o)=>{const i=o(5556),n=o(96540),{useInView:a}=o(78391),{asConfiguredComponent:r}=o(12892),{googleAnalytics:s}=o(90090),l=o(52540),d=o(73275),{RelatedListSummaryItem:c,RelatedListItem:m}=o(5662),p=e=>()=>{s.emitGoogleTrackingEvent("recirc-related_inline-click",{"gtm.elementUrl":e})},u=e=>{const[t,o]=a({rootMargin:"500px"}),[i,r]=n.useState(!1);n.useEffect((()=>{o&&!i&&(s.emitUniqueGoogleTrackingEvent("recirc-most_popular-impression"),r(!0))}),[o,i]);const{bylineVariation:l,contributors:d,dangerousHed:u,image:g,rubric:h,shouldLinkByline:b,url:y}=e;return n.createElement(m,{ref:t,"data-testid":"SidebarArticleRelatedListItem"},n.createElement(c,{bylineVariation:l,clickHandler:p(y),contentType:"article",contributors:d,dangerousHed:u,hasRule:!1,hedTag:"div",image:g,maxHedLines:3,rubric:h,shouldLinkByline:b,url:y}))};u.propTypes={bylineVariation:i.string,contributors:i.shape(l.propTypes.contributors),dangerousHed:i.string,image:i.shape(d.propTypes),rubric:i.shape({url:i.string,name:i.string}),shouldLinkByline:i.bool,url:i.string},u.displayName="SidebarArticle",e.exports=r(u,"SidebarArticle")},38785:(e,t,o)=>{const i=o(32485),n=o(5556),a=o(96540),{asConfiguredComponent:r}=o(12892),{Sidebar:s}=o(37022),{trackComponent:l}=o(92716),d=({attributes:e,children:t,className:o,hasBorderBottom:n})=>{a.useEffect((()=>{l("SidebarEmbed")}),[]);const r=i(o);return a.createElement(s,{as:"aside",...e,className:r,"data-testid":"SidebarEmbed",hasBorderBottom:n},t)};d.propTypes={attributes:n.object,children:n.oneOfType([n.arrayOf(n.node),n.node]).isRequired,className:n.string,hasBorderBottom:n.bool},d.displayName="SidebarEmbed",e.exports=r(d,"SidebarEmbed")},36382:(e,t,o)=>{const i=o(75999).default,{calculateSpacing:n,getColorToken:a,getDecoration:r}=o(26865),{BaseText:s}=o(76955),l=i(s).withConfig({displayName:"SidebarHeading"})`
  margin: 0;
  border-width: ${({theme:e})=>r(e,"dividerWidth")} 0;
  border-style: solid;
  border-color: ${({theme:e})=>a(e,"colors.consumption.body.standard.display-texture")};
  padding: ${n(2)} 0;
`;l.defaultProps={"aria-level":"2",role:"heading",typeIdentity:"typography.definitions.discovery.subhed-section-tertiary"},l.displayName="SidebarHeading",e.exports=l},37022:(e,t,o)=>{const i=o(75999).default,{calculateSpacing:n,getColorToken:a,getDecoration:r}=o(26865),{BREAKPOINTS:s}=o(96472),{BlockquoteEmbedWrapper:l}=o(35103),{ContributorEmbedWrapper:d}=o(16507),c=i.div.withConfig({displayName:"Sidebar"})`
  border-bottom: 1px solid
    ${({theme:e})=>a(e,"colors.consumption.body.standard.divider")};

  ${({hasBorderBottom:e,theme:t})=>e&&`\n    border-bottom: ${r(t,"sectionOrnamentWidth")} solid  ${a(t,"colors.consumption.body.standard.display-texture")};\n  `}

  > :first-child:not([aria-level='2']) {
    border-width: ${({theme:e})=>r(e,"sectionOrnamentWidth")}
      0 0;
    border-style: solid;
    border-color: ${({theme:e})=>a(e,"colors.consumption.body.standard.display-texture")};
    padding-top: ${n(2)};
  }

  > .asset-embed:first-child {
    border-top: none;
    padding-top: 0;
  }

  > :last-child {
    border-bottom: none;

    > :last-child {
      border-bottom: none;
    }
  }

  .product-embed,
  .gallery-embed {
    margin: 0;
  }

  @media (min-width: ${s.lg}) {
    div.external-link-embed.external-link-embed--inline {
      float: none;
    }
  }

  span.pullquote-embed__content {
    display: block;
  }

  ${d}:last-child,
  div.external-link-embed.external-link-embed--inline:last-child,
  span.pullquote-embed__content:last-child,
  ${l}:last-child,
    ${l}
    + p:last-child {
    padding-bottom: ${n(2)};
  }

  @media (min-width: ${s.md}) {
    && {
      p:first-of-type:not(:first-child) {
        margin-top: revert;
      }
    }
  }
`;e.exports={Sidebar:c}},78489:(e,t,o)=>{const{useContext:i,useEffect:n}=o(96540),{ConsentContext:a}=o(85438);function r(){const e=window.sparrowQueue||[];for(this.push=function(e){e()},window.sparrowQueue=this;e.length;)e.shift()()}const s=(e,t,o)=>{if(!document.getElementById(t)){let i=!1;const n=document.createElement("script");n.id=t,n.type="text/javascript",n.onload=n.onreadystatechange=function(){i&&this.readyState&&"complete"!==this.readState||(i=!0,o&&o())},n.src=e,document.body.appendChild(n)}};e.exports=()=>{const e=document.body?.innerText?.indexOf("pixel.condenastdigital")<0&&window.location.search.indexOf("no_sparrow")<0,t=i(a);return n((()=>{if(e&&t.targeting){const{brandSlug:e}=window?.dataLayer?.[0].content||{},{env:t}=window?.dataLayer?.[0].site||{};s(`https://pixel.condenastdigital.com/config/v2/${t}/${e}.config.js`,"sparrow-config",(()=>{s("https://pixel.condenastdigital.com/sparrow.min.js","sparrow-pixel",(()=>{window.SparrowConfigV2&&(window.sparrow=new window.Sparrow(window.SparrowConfigV2),new r)}))}))}}),[e,t.targeting]),null}},59258:(e,t,o)=>{e.exports=o(78489)},20337:(e,t,o)=>{const i=o(96540),n=o(5556),{googleAnalytics:a}=o(90090),{ConsentContext:r}=o(85438),{TaboolaWidgetWrapper:s,TaboolaWidgetContent:l}=o(98393),{trackComponent:d}=o(92716),c=({className:e,taboola:t})=>{i.useEffect((()=>{d("TaboolaWidget")}),[]);const{widgetScriptTextContentMode:o,widgetScriptTextContentContainer:n,widgetScriptTextContentPlacement:c}=t,[m,p]=i.useState(!1),u=i.useContext(r);return i.useEffect((()=>{!m&&u.targeting&&(a.emitUniqueGoogleTrackingEvent("taboola-impression",{}),(()=>{const e="taboola-widget__script";if(!document.getElementById(e)){const t=document.createElement("script");if(t.id=e,t.textContent=`window._taboola = window._taboola || [];\n        _taboola.push({\n          mode: '${o||"thumbnails-a"}',\n          container: '${n||"taboola-below-article-thumbnails---f"}',\n          placement: '${c||"Below Article Thumbnails - F"}',\n          target_type: 'mix'\n        });`,document.body.appendChild(t),window.dataLayer){const e=window.location?.href;window.dataLayer.push({event:"taboola-pageload",url:e})}}})(),p(!0))}),[m,u.targeting]),i.createElement(s,{className:e,onClick:e=>{const t=e.target.parentNode.dataset.uri?e.target.parentNode.href:e.target.parentNode.parentNode.href;window.dataLayer&&window.dataLayer.push({event:"taboola-interaction",type:"ad_click",adUrl:t})},"data-testid":"TaboolaWidgetWrapper"},i.createElement(l,{className:"TABOOLA",id:n||"taboola-below-article-thumbnails---f","data-testid":"TaboolaWidgetContent"}))};c.propTypes={className:n.string,taboola:n.shape({publisherId:n.string,widgetScriptTextContentMode:n.string,widgetScriptTextContentContainer:n.string,widgetScriptTextContentPlacement:n.string})},e.exports=c},59351:(e,t,o)=>{e.exports=o(20337)},98393:(e,t,o)=>{const{default:i}=o(75999),{calculateSpacing:n}=o(26865),a=i.div.withConfig({displayName:"TaboolaWidgetWrapper"})`
  position: relative;
  margin-top: ${n(3)}; /* 1  */
  margin-bottom: ${n(5)};
  width: 100%;
`,r=i.div.withConfig({displayName:"TaboolaWidgetContent"})``;e.exports={TaboolaWidgetWrapper:a,TaboolaWidgetContent:r}},63845:(e,t,o)=>{const i=o(96540),{useContext:n,useEffect:a,useMemo:r}=i,s=o(5556),{trackComponent:l}=o(92716),d=o(70920),{ConsentContext:c}=o(85438),m=o(83561),p=o(61631).A,{ThreadsEmbedBlockquote:u,ThreadsEmbedContainer:g}=o(6381);let h=0;const b=({attributes:e,className:t,url:o})=>{i.useEffect((()=>{l("ThreadsEmbed")}),[]);const s=n(c),[b,y]=d(),f=s.targeting&&y,w=r((()=>{const e=o.split("/");return`threads-${e[e.length-1]}-${h++}`}),[o]);return a((()=>{f&&(()=>{if(document.getElementById("threads-embed"))window?.instgrm?.Embeds?.process();else{const e=document.createElement("script");e.id="threads-embed",e.src="https://www.threads.net/embed.js",document.body.appendChild(e)}})()}),[f]),i.createElement(g,{className:t,ref:b},f?i.createElement(u,{...e,className:"text-post-media","data-text-post-permalink":o,"data-text-post-version":"0",id:w},i.createElement(m,{hasConsent:s.targeting,url:o,consentBannerHeader:p.consentBannerHeader})):i.createElement(m,{hasConsent:s.targeting,url:o,consentBannerHeader:p.consentBannerHeader}))};b.propTypes={attributes:s.object,className:s.string,url:s.string.isRequired},b.displayName="ThreadsEmbed",e.exports=b},6381:(e,t,o)=>{const i=o(75999).default,{calculateSpacing:n}=o(26865),a=i.div.withConfig({displayName:"ThreadsEmbedContainer"})`
  align-self: center;
  margin: ${n(5)} auto;
  text-align: center;
  justify-self: center;
`,r=i.blockquote.withConfig({displayName:"ThreadsEmbedBlockquote"})`
  width: 100%;
  min-width: 270px;
  max-width: 540px;
`;e.exports={ThreadsEmbedBlockquote:r,ThreadsEmbedContainer:a}},61631:(e,t,o)=>{const i=o(3442);t.A=(0,i.defineMessages)({consentBannerHeader:{id:"ThreadsEmbed.ConsentBannerHeader",defaultMessage:"Threads content",description:"Header for message banner"}})},21735:(e,t,o)=>{const i=o(96540),{useContext:n,useEffect:a,useRef:r,useState:s}=i,l=o(5556),d=o(45777).A,{trackComponent:c}=o(92716),m=o(70920),{ConsentContext:p}=o(85438),u=o(83561),{isIOSDevice:g}=o(72362),h=o(37978).A,{TiktokEmbedContainer:b,TiktokEmbedBlockQuote:y}=o(58120),f=({attributes:e,className:t,tiktokUrl:o})=>{i.useEffect((()=>{c("TiktokEmbed")}),[]);const l=r(),f=n(p),[w,C]=m(),v=(e=>new URL(e).pathname.split("/").filter((e=>e.length>0)).pop())(o),[$]=s(g()),k=f.targeting&&C,x=e=>{let t=e.target;t?.addEventListener("load",(()=>{setTimeout((()=>{t=e.target,t.style.minHeight=`${t.offsetHeight+1}px`}),1e3)}))};return a((()=>{const e=l.current;return $&&e.addEventListener("DOMNodeInserted",(e=>x(e))),k&&(()=>{if(!document.getElementById("tiktok-embed")){const e=document.createElement("script");e.id="tiktok-embed",e.src="https://www.tiktok.com/embed.js",document.body.appendChild(e)}})(),()=>{$&&e.removeEventListener("DOMNodeInserted",(e=>x(e)))}}),[$,l,k]),i.createElement(b,{className:t,ref:d(l,w)},k?i.createElement(y,{...e,className:"tiktok-embed","data-video-id":v,cite:o},i.createElement("section",null)):i.createElement(u,{hasConsent:f.targeting,url:o,consentBannerHeader:h.consentBannerHeader}))};f.propTypes={attributes:l.object,className:l.string,tiktokUrl:l.string.isRequired},f.displayName="TiktokEmbed",e.exports=f},79244:(e,t,o)=>{e.exports=o(21735)},58120:(e,t,o)=>{const i=o(75999).default,{maxScreen:n,calculateSpacing:a}=o(26865),{BREAKPOINTS:r}=o(96472),s=i.div.withConfig({displayName:"TiktokEmbedContainer"})`
  align-self: center;
  margin: ${a(5)} auto;
  text-align: center;
  justify-self: center;
`,l=i.blockquote.withConfig({displayName:"TiktokEmbedBlockQuote"})`
  width: 100%;
  min-width: 325px;

  /*
    these styles are supplied by oEmbed endpoint
    https://developers.tiktok.com/doc/embed-videos
  */
  max-width: 605px;

  ${n(0,r.md)} {
    /* prevents iframe being cutoff on mobile */
    iframe {
      min-height: 850px;
    }
  }
`;e.exports={TiktokEmbedContainer:s,TiktokEmbedBlockQuote:l}},37978:(e,t,o)=>{const i=o(3442);t.A=(0,i.defineMessages)({consentBannerHeader:{id:"TiktokEmbed.ConsentBannerHeader",defaultMessage:"TikTok content ",description:"Header for message banner"}})},17385:(e,t,o)=>{const i=o(5556),n=o(96540),{ToggleButton:a,ToggleSlider:r}=o(29479),{trackComponent:s}=o(92716),l=({children:e,describedBy:t,id:o,isChecked:i,isDisabled:l,isSuccess:d,onChange:c,isControlled:m})=>{n.useEffect((()=>{s("ToggleSwitch")}),[]);const[p,u]=n.useState(i);return n.useEffect((()=>{u(i)}),[i]),n.createElement(a,{type:"button",role:"switch",id:o,"aria-checked":p,disabled:l,"data-success":d,onClick:()=>{const e=!p;if(m||u(e),c){const t=new CustomEvent("change",{detail:{checked:e}});c(t)}},"aria-describedby":t},e,n.createElement(r,null))};l.defaultProps={isChecked:!1,isControlled:!1,isDisabled:!1,isSuccess:!1},l.propTypes={children:i.node,describedBy:i.string,id:i.string,isChecked:i.bool,isControlled:i.bool,isDisabled:i.bool,isSuccess:i.bool,onChange:i.func},l.displayName="ToggleSwitch",e.exports=l},85253:(e,t,o)=>{e.exports=o(17385)},29479:(e,t,o)=>{const{default:i}=o(75999),{getColorToken:n}=o(26865),a=i.span.withConfig({displayName:"ToggleSlider"})`
  position: relative;
  transform: translateX(0);
  opacity: 1;
  margin: 0;
  border: 1px solid ${n("colors.interactive.base.white")};
  border-radius: 50%;
  background: ${n("colors.interactive.base.white")};
  width: 21px;
  height: 21px;
`,r=i.button.withConfig({displayName:"ToggleButton"})`
  display: flex;
  position: relative;
  align-items: center;
  border: none;
  border-radius: 15.5px;
  cursor: pointer;
  padding: 2.5px;
  width: 51px;
  height: 27px;

  svg {
    position: absolute;
    left: 0;
    align-self: center;
    width: 27px;
    height: 18px;
    fill: ${n("colors.interactive.base.white")};
  }

  &[aria-checked='false'] {
    background: ${n("colors.interactive.base.dark")};

    svg {
      opacity: 0;
    }
  }

  &[aria-checked='true'] {
    transition: all 0.2s ease-in-out;
    background: ${n("colors.interactive.base.brand-primary")};

    svg {
      opacity: 1;
    }

    ${a} {
      transform: translateX(24px);
      transition: all 0.2s ease-in-out;
    }
  }

  &[aria-checked='true'][data-success='true'] {
    transition: all 0.4s ease-in-out;
    width: 27px;
    transition-delay: 0.2s;

    svg {
      transition: 0.4s ease-in-out;
      width: 100%;
      height: 22px;
      transition-property: all;
      transition-delay: 0.2s;
    }

    ${a} {
      animation: fadeIn 0.1s forwards linear;
      animation-delay: 0.2s;
    }
  }

  @keyframes fadeIn {
    0% {
      opacity: 1;
    }

    100% {
      opacity: 0;
    }
  }
`;e.exports={ToggleButton:r,ToggleSlider:a}},36657:(e,t,o)=>{const i=o(5556),n=o(96540),{useIntl:a}=o(3442),{useContext:r,useEffect:s}=n,{useContentLang:l}=o(76573),{ConsentContext:d}=o(85438),c=o(70920),m=o(83561),{trackComponent:p}=o(92716),{TwitterEmbedContainer:u,TwitterEmbedBlockquote:g,TwitterEmbedLink:h}=o(91307),b=o(509).A,y=({attributes:e,className:t,url:o,shouldHideMedia:i,shouldHideThread:y})=>{n.useEffect((()=>{p("TwitterEmbed")}),[]);const f=r(d),[w,C]=c(),{formatMessage:v}=a(),$=l(),k=f.targeting&&C;return s((()=>{k&&(()=>{if(document.getElementById("twitter-embed"))window?.twttr?.widgets?.load();else{const e=document.createElement("script");e.id="twitter-embed",e.className="twitter-embed",e.src="https://platform.twitter.com/widgets.js",document.body.appendChild(e)}})()}),[k]),n.createElement(u,{"aria-label":v(b.twitterEmbedMessage),className:t,ref:w},k?n.createElement(g,{...e,...(()=>{const e={"data-lang":"zh-Hant-TW"===$?"zh-tw":$,"data-url":o,"data-type":"twitter"};return i&&(e["data-cards"]="hidden"),y&&(e["data-conversation"]="none"),e})(),className:"twitter-tweet"},n.createElement(h,{href:o},o)):n.createElement(m,{hasConsent:f.targeting,url:o,consentBannerHeader:b.consentBannerHeader}))};y.propTypes={attributes:i.object,className:i.string,shouldHideMedia:i.bool,shouldHideThread:i.bool,url:i.string.isRequired},e.exports=y},97089:(e,t,o)=>{e.exports=o(36657)},91307:(e,t,o)=>{const i=o(75999).default,{calculateSpacing:n}=o(26865),a=i.div.withConfig({displayName:"TwitterEmbedContainer"})`
  margin: ${n(5)} auto;

  .twitter-tweet {
    margin-right: auto;
    margin-left: auto;
  }
`,r=i.blockquote.withConfig({displayName:"TwitterEmbedBlockquote"})``,s=i.a.withConfig({displayName:"TwitterEmbedLink"})`
  overflow-wrap: break-word;
`;e.exports={TwitterEmbedContainer:a,TwitterEmbedBlockquote:r,TwitterEmbedLink:s}},509:(e,t,o)=>{const i=o(3442);t.A=(0,i.defineMessages)({twitterEmbedMessage:{id:"TwitterEmbed.EmbedContainer",defaultMessage:"social media post",description:"ARIA label for XEmbedContainer"},consentBannerHeader:{id:"TwitterEmbed.ConsentBannerHeader",defaultMessage:"X content",description:"Header for message banner"}})},36466:(e,t,o)=>{const{useContext:i,useEffect:n,useRef:a,useState:r}=o(96540),{ConsentContext:s}=o(85438),{getCookie:l}=o(56892),d=o(22445);e.exports=()=>{const e=a(!1),t=i(s),[o,c]=r("");return n((()=>{const e=window.setInterval((()=>{const t=l("CN_xid");t&&(c(t),window.clearInterval(e))}),100)}),[]),n((()=>{if(!e.current&&t.performance&&o){const t=encodeURIComponent(window?.document?.referrer),o=encodeURIComponent(window?.location?.href);d(`/user-context?referrer=${t}&verso=true&location=${o}`,document?.body,{async:!0}),e.current=!0}}),[t.performance,o,e]),null}},68787:(e,t,o)=>{e.exports=o(36466)},40437:(e,t,o)=>{const i=o(75999).default,{BaseText:n}=o(18730),a=i.div.withConfig({displayName:"UtilityBodyTextContainer"})``,r=i(n).withConfig({displayName:"UtilityBodyTextContent"})`
  text-align: ${({contentAlign:e})=>e};

  a {
    color: inherit;
  }
`;r.defaultProps={as:"div",colorToken:"colors.discovery.body.white.description",typeIdentity:"typography.definitions.utility.assistive-text"},e.exports={UtilityBodyTextContainer:a,UtilityBodyTextContent:r}},22698:(e,t,o)=>{const i=o(32485),n=o(5556),a=o(96540),{UtilitySelectionControlLabelWrapper:r,UtilitySelectionControlNativeCheckbox:s,UtilitySelectionControlNativeRadio:l,UtilitySelectionControlStyledRadio:d,UtilitySelectionControlStyledCheckbox:c,UtilitySelectionControlLabelTrailingIcon:m,UtilitySelectionControlLabel:p,UtilitySelectionControlAssistiveText:u}=o(20404),{trackComponent:g}=o(92716),h=({ariaDescribedBy:e,assistiveText:t,className:o,descriptor:n,formName:h,index:b,inputAttributes:y,inputRef:f,invalidElements:w,isChecked:C,isDefaultChecked:v,isDisabled:$,isRequired:k,label:x,name:E,onChangeHandler:S,TrailingIcon:T,value:N,variations:I,variationName:B})=>{a.useEffect((()=>{g("Utility",B)}),[B]);const P=`${h}-utility-selection-control-${E}-${b}`,{inputType:L,theme:A}=I,H="inverted"===A,M={...y,"aria-describedby":w&&w.has(P)?w.get(P):e,"data-descriptor":n,checked:C,defaultChecked:v,disabled:$,id:P,name:E,onChange:S,ref:f,required:k,type:L,value:N,inputType:L,isInverted:H};return a.createElement(r,{className:i("utility-selection-control",o),isDisabled:$,inputType:L,htmlFor:P},"checkbox"===L&&a.createElement(a.Fragment,null,a.createElement(s,{...M}),a.createElement(c,{inputType:L,isInverted:H})),"radio"===L&&a.createElement(a.Fragment,null,a.createElement(l,{...M}),a.createElement(d,{inputType:L,isInverted:H})),x&&(T?a.createElement(m,{isDisabled:$,isInverted:H},a.createElement(p,{className:"utility-selection-control__label",dangerouslySetInnerHTML:{__html:x},isDisabled:$,isInverted:H}),a.createElement(T,{className:"utility-selection-control__trailing-icon"})):a.createElement(p,{className:"utility-selection-control__label",dangerouslySetInnerHTML:{__html:x},isDisabled:$,isInverted:H})),t&&a.createElement(u,{dangerouslySetInnerHTML:{__html:t},isDisabled:$,isInverted:H}))};h.propTypes={ariaDescribedBy:n.string,assistiveText:n.string,className:n.string,descriptor:n.string,formName:n.string.isRequired,index:n.number.isRequired,inputAttributes:n.object,inputRef:n.func,invalidElements:n.instanceOf(Map),isChecked:n.bool,isDefaultChecked:n.bool,isDisabled:n.bool,isRequired:n.bool,label:n.string,name:n.string.isRequired,onChangeHandler:n.func,TrailingIcon:n.func,value:n.string.isRequired,variationName:n.string,variations:n.shape({inputType:n.oneOf(["checkbox","radio"]),theme:n.oneOf(["inverted","standard"])})},h.defaultProps={variations:{inputType:"checkbox",theme:"standard"}},e.exports=h},67685:(e,t,o)=>{e.exports=o(97635)},20404:(e,t,o)=>{const{default:i,css:n}=o(75999),{calculateSpacing:a,getTypographyStyles:r,getColorStyles:s}=o(26865),{BaseText:l}=o(18730),{INTERACTIVE:{timingButtonDefault:d}}=o(96472),c="20px",m="15px",p=({selectionControlBackgroundColor:e,selectionControlBorderColor:t,selectionControlSize:o})=>n`
    transition-property: background, border;
    transition-duration: ${d};
    transition-timing-function: ease-in;
    position: relative;
    border-width: 1px;
    border-style: solid;
    ${({theme:e})=>s(e,"border-color",t)};
    ${({theme:t})=>s(t,"background-color",e)};
    width: ${o};
    height: ${o};
    pointer-events: none;

    &::before {
      display: block;
      position: absolute;
      top: 50%;
      left: 50%;
      transition-property: background, border;
      transition-duration: ${d};
      transition-timing-function: ease-in;
      opacity: 0;
      content: '';
    }
  `,u=({checkboxIconBorderWidth:e,checkboxIconColor:t})=>n`
    transform: translate(-50%, -60%) rotate(45deg);
    border-width: 0 ${e} ${e} 0;
    border-style: solid;
    ${({theme:e})=>s(e,"border-color",t)};
    width: 25%;
    height: 75%;
  `,g=({radioIconColor:e,theme:t})=>`\n    border-radius: 100%;\n    transform: translate(-50%, -50%);\n    border-radius: 100%;\n    ${s(t,"background-color",e)};\n    width: 50%;\n    height: 50%;\n  `,h=i.div.withConfig({displayName:"UtilitySelectionControlStyledCheckbox"})`
  ${p({selectionControlBackgroundColor:"colors.interactive.base.white",selectionControlBorderColor:"colors.interactive.base.black",selectionControlSize:c})}

  &::before {
    ${u({checkboxIconBorderWidth:"2px",checkboxIconColor:"colors.interactive.base.white"})}
  }

  ${({isInverted:e})=>e&&n`
      ${p({selectionControlBackgroundColor:"colors.interactive.base.black",selectionControlBorderColor:"colors.interactive.base.white",selectionControlSize:c})}

      &::before {
        ${u({checkboxIconBorderWidth:"2px",checkboxIconColor:"colors.interactive.base.black"})}
      }
    `}
`,b=i.div.withConfig({displayName:"UtilitySelectionControlStyledRadio"})`
  ${p({selectionControlBackgroundColor:"colors.interactive.base.white",selectionControlBorderColor:"colors.interactive.base.black",selectionControlSize:c})}

  border-radius: 100%;

  &::before {
    ${({theme:e})=>g({radioIconColor:"colors.interactive.base.black",theme:e})}
  }

  ${({isInverted:e,theme:t})=>e&&n`
      ${p({selectionControlBackgroundColor:"colors.interactive.base.black",selectionControlBorderColor:"colors.interactive.base.white",selectionControlSize:c})}

      &::before {
        ${g({radioIconColor:"colors.interactive.base.white",theme:t})}
      }
    `}
`,y=({selectionControlBackgroundColor:e,theme:t})=>`\n    &:checked,\n    &:active {\n      + ${b}::before {\n        opacity: 1;\n      }\n      + ${h} {\n        &::before {\n          opacity: 1;\n        }\n        ${s(t,"border-color",e)};\n        ${s(t,"background-color",e)}\n        ;\n      }\n    }\n\n    &:disabled {\n      + ${b},\n        + ${h} {\n          ${s(t,"border-color","colors.interactive.base.light")};\n      }\n    }\n\n    &:disabled:checked {\n      + ${h} {\n        ${s(t,"background-color","colors.interactive.base.light")};\n      }\n\n      + ${b}::before {\n        ${s(t,"background-color","colors.interactive.base.light")};\n      }\n    }\n  `,f=i(l).withConfig({displayName:"UtilitySelectionControlAssistiveText"})`
  transition-property: color, stroke;
  transition-duration: ${d};
  transition-timing-function: ease-in;
  ${({theme:e,typeToken:t})=>r(e,t)}
  grid-column-start: 2;
  align-self: center;
  ${({theme:e,colorToken:t})=>s(e,"color",t)};

  ${({isDisabled:e,theme:t})=>e&&`\n      ${s(t,"color","colors.interactive.base.dark")};\n    `}

  ${({isInverted:e,theme:t})=>e&&`\n      ${s(t,"color","colors.interactive.base.light")};\n    `}
`;f.defaultProps={as:"span",colorToken:"colors.interactive.base.dark",typeToken:"typography.definitions.utility.assistive-text"};const w=i(l).withConfig({displayName:"UtilitySelectionControlLabel"})`
  transition-property: color, stroke;
  transition-duration: ${d};
  transition-timing-function: ease-in;
  ${({theme:e,typeToken:t})=>r(e,t)}
  display: block;
  ${({theme:e,colorToken:t})=>s(e,"color",t)};

  ${({isDisabled:e,theme:t})=>e&&`\n      ${s(t,"color","colors.interactive.base.dark")};\n    `}

  ${({isInverted:e,theme:t})=>e&&`\n      ${s(t,"color","colors.interactive.base.white")};\n    `}

  ${({isInverted:e,isDisabled:t,theme:o})=>e&&t&&`\n      ${s(o,"color","colors.interactive.base.light")};\n    `}
`;w.defaultProps={as:"span",colorToken:"colors.interactive.base.black",typeToken:"typography.definitions.utility.label"};const C=i.div.withConfig({displayName:"UtilitySelectionControlLabelTrailingIcon"})`
  ${w} {
    display: inline-block;
  }

  .utility-selection-control__trailing-icon {
    transition-property: color, stroke;
    transition-duration: ${d};
    transition-timing-function: ease-in;
    margin-left: ${a(2)};
    width: ${m};
    height: ${m};
  }

  .utility-selection-control__trailing-icon-path {
    ${({theme:e})=>s(e,"stroke","colors.interactive.base.black")};

    ${({isDisabled:e,theme:t})=>e&&`\n        ${s(t,"stroke","colors.interactive.base.dark")};\n      `}

    ${({isInverted:e,theme:t})=>e&&`\n        ${s(t,"stroke","colors.interactive.base.white")};\n      `}

    ${({isInverted:e,isDisabled:t,theme:o})=>e&&t&&`\n        ${s(o,"stroke","colors.interactive.base.light")};\n      `}
  }
`,v=({theme:e,isInverted:t})=>n`
    ${y({selectionControlBackgroundColor:"colors.interactive.base.black",theme:e})}
    ${t&&y({selectionControlBackgroundColor:"colors.interactive.base.white",theme:e})}
  `,$=i.input.withConfig({displayName:"UtilitySelectionControlNativeRadio"})`
  ${({theme:e,isInverted:t})=>v({theme:e,isInverted:t})}
`,k=i.input.withConfig({displayName:"UtilitySelectionControlNativeCheckbox"})`
  ${({theme:e,isInverted:t})=>v({theme:e,isInverted:t})}
`,x=i.label.withConfig({displayName:"UtilitySelectionControlLabelWrapper"})`
  display: grid;
  position: relative;
  grid-column-gap: ${a(2)};
  grid-template-columns: ${c} auto;
  grid-row-gap: ${a(.5)};

  &:hover {
    ${h} {
      ${({theme:e})=>s(e,"border-color","colors.interactive.base.brand-primary")};
    }
    ${k}:checked + ${h} {
      ${({theme:e})=>s(e,"background-color","colors.interactive.base.brand-primary")};
    }
  }

  ${({isDisabled:e})=>e&&"\n      cursor: default;\n      pointer-events: none;\n    "};
`;e.exports={UtilitySelectionControlLabel:w,UtilitySelectionControlLabelWrapper:x,UtilitySelectionControlStyledCheckbox:h,UtilitySelectionControlStyledRadio:b,UtilitySelectionControlAssistiveText:f,UtilitySelectionControlNativeCheckbox:k,UtilitySelectionControlNativeRadio:$,UtilitySelectionControlLabelTrailingIcon:C}},97635:(e,t,o)=>{const{asVariation:i}=o(81372),n=o(63050),a=o(22698),r=n(a);a.Checkbox=i(r,"Checkbox",{inputType:"checkbox",theme:"standard"}),a.InvertedCheckbox=i(r,"InvertedCheckbox",{inputType:"checkbox",theme:"inverted"}),a.Radio=i(r,"Radio",{inputType:"radio",theme:"standard"}),a.InvertedRadio=i(r,"InvertedRadio",{inputType:"radio",theme:"inverted"}),e.exports=a},64090:(e,t,o)=>{const i=o(32485),n=o(5556),a=o(96540),{useIntl:r}=o(3442),s=o(34365).A,{UtilityValidationDescriptionWrapper:l,UtilityValidationDescriptionHeading:d,UtilityValidationDescriptionErrors:c,UtilityValidationDescriptionError:m}=o(69195),{trackComponent:p}=o(92716),u=({className:e,errors:t,shouldHideErrorText:o})=>{a.useEffect((()=>{p("UtilityValidationDescription")}),[]);const{formatMessage:n}=r();return a.createElement(l,{"aria-live":"assertive",className:i("utility-validation-description",e),"data-testid":"UtilityValidationDescription"},a.createElement(d,{className:"utility-validation-description__heading"},n(s.heading)),a.createElement(c,{className:"utility-validation-description__errors"},t.map((({id:e,messages:t,text:i})=>a.createElement(m,{id:e,key:e||i,tabIndex:"-1"},!o&&a.createElement(a.Fragment,null,a.createElement("span",{dangerouslySetInnerHTML:{__html:i}})," "),t&&`${t.join(", ")}.`)))))};u.defaultProps={shouldHideErrorText:!1},u.propTypes={className:n.string,errors:n.arrayOf(n.shape({id:n.string,messages:n.arrayOf(n.string),text:n.string.isRequired})).isRequired,shouldHideErrorText:n.bool},e.exports=u},17249:(e,t,o)=>{e.exports=o(64090)},69195:(e,t,o)=>{const i=o(75999).default,{BaseText:n}=o(76955),{hideVisually:a}=o(52813),{calculateSpacing:r,getColorStyles:s,getTypographyStyles:l}=o(26865),d=i.div.withConfig({displayName:"UtilityValidationDescriptionWrapper"})`
  margin-bottom: ${r(2)};
  background: none;
  padding: ${r(2)};
  text-align: center;
  ${({theme:e})=>s(e,"color","colors.interactive.feedback.invalid-primary")}
  p {
    &:first-of-type {
      margin-top: 0;
    }

    &:last-of-type {
      margin-bottom: 0;
    }
  }

  &.utility-validation-description--background-disabled {
    background: none;
  }
`,c=i(n).withConfig({displayName:"UtilityValidationDescriptionHeading"})`
  ${a}
`;c.defaultProps={as:"h2"};const m=i.ul.withConfig({displayName:"UtilityValidationDescriptionErrors"})`
  margin: 0;
  padding: 0;
  list-style: none;
`,p=i(n).withConfig({displayName:"UtilityValidationDescriptionError"})`
  ${({theme:e,typeIdentity:t})=>l(e,t)}

  &::first-letter {
    text-transform: capitalize;
  }

  a {
    ${({theme:e,colorToken:t})=>s(e,"color",t)}
  }
`;p.defaultProps={as:"li",colorToken:"colors.interactive.feedback.invalid-primary",typeIdentity:"typography.definitions.utility.assistive-text"},e.exports={UtilityValidationDescriptionWrapper:d,UtilityValidationDescriptionHeading:c,UtilityValidationDescriptionErrors:m,UtilityValidationDescriptionError:p}},34365:(e,t,o)=>{const i=o(3442);t.A=(0,i.defineMessages)({heading:{id:"UtilityValidationDescription.Heading",defaultMessage:"Errors",description:"UtilityValidationDescription component heading text"}})},25203:(e,t,o)=>{const i=o(62193),{encodeAffiliateParams:n,decodeAffiliateParams:a}=o(75555),r=/^(https?:)?\/\/([a-zA-Z0-9]+\.)?cna\.st\/(p|affiliate-link)\//;e.exports={encodeAffiliateLink:(e,t)=>{try{const o=r.exec(e);if(Object.assign(t,{channel:"verso"}),!i(t)&&o?.length){const i=e.replace(o[0],"").replace(/\?.*$/,""),a=n(i,t),r=new URLSearchParams(e.split("?")[1]);r.delete("cid");const s=r.toString()?`?${r.toString()}`:"";return`${o[0]}${a}${s}`}}catch(e){console.error("Failed to encode affiliate link",e)}return e},decodeAffiliateLink:e=>{try{const t=r.exec(e);if(t?.length){const o=e.replace(t[0],"").replace(/\?.*$/,"");return a(o).offerUrl}}catch(e){console.error("Failed to decode affiliate link",e)}return e}}},42515:(e,t,o)=>{const i=o(56892),n="CN_xid";e.exports={set:e=>{i.createCookie(n,e,{expirationInMs:15552e5})},get:()=>i.getCookie(n)}},49250:(e,t,o)=>{const i=o(31601),n=(a=i.init,(e,...t)=>e?a(...t):null);var a;e.exports={initializeInfinityId:n}},31601:(e,t,o)=>{const i=o(46497),n=o(42515),a=o(73732);e.exports={init:async()=>{try{const e=n.get();if(e)return e;const t=await i.getId();return i.setRefreshId(),n.set(t),a.link(t),t}catch(e){return console.error("xid failed to initialize",e),null}}}},73732:e=>{e.exports={link:e=>{(e=>{try{window.permutive&&window.permutive.identify&&window.permutive.identify([{id:e,tag:"xid"}])}catch(e){console.error("Error linking xid to permutive",e)}})(e),(e=>{window.SparrowCache=window.SparrowCache||{},window.SparrowCache.xid=e})(e)}}},46497:(e,t,o)=>{const{fetchWithTimeout:i}=o(57743);e.exports={getId:async()=>{const e=await i(`//infinityid.condenastdigital.com/?rand=${Date.now()}`,{credentials:"include",mode:"no-cors",headers:{Accept:"text/plain"}},2e3);return await e.text()},setRefreshId:async()=>{try{const e=i("/infinityid",{credentials:"include",mode:"no-cors",headers:{Accept:"text/plain"}},2e3);return await e.text()}catch(e){return null}}}},94177:(e,t,o)=>{const i=o(55364),n=o(88835),a="image/upload",r=new RegExp(`^\\/(\\w+)\\/${a}\\/([^\\/]+)\\/?(\\w*)\\/(\\w{2,})_([^.]+)\\.(\\w+)$`),s=["input","secret","options","version","brandKey","slug","format"];t.parse=function(e){if(!e||"string"!=typeof e)return{error:"Invalid CNE Image URL"};const t={_url:n.parse(e)},o=r.exec(t._url.pathname);return!o||o.length<2?{error:"Invalid CNE Image URL"}:(s.reduce(((e,t,i)=>(e[t]=o[i],e)),t),t.options=function(e){return e&&"string"==typeof e?e.split(",").reduce(((e,t)=>{const o=t.split("_");return e[o.shift()]=o.join("_"),e}),{}):{}}(t.options),t)},t.compose=function(e,t){if(!e||"object"!=typeof e)return console.log("Unable to compose CNE image url. Missing required data",e),"";if(!e._url||"object"!=typeof e._url)return console.log("Unable to compose CNE image url. Missing required url data",e),"";const o=function(e){return Object.keys(e).map((t=>{let o=t;return e[t]&&(o+="_"+e[t]),o})).join(",")}(i({},e.options,t)),r=`${e.brandKey}_${e.slug}.${e.format}`;return e._url.pathname=[e.secret,a,o,e.version,r].join("/"),e._url.protocol="https:",n.format(e._url)},t.modify=function(e,o){if(!o)return e;const i=t.parse(e);return t.compose(i,o)}},81478:(e,t,o)=>{Object.defineProperty(t,"__esModule",{value:!0});const i=o(94177);t.default=function(e,t){return Object.keys(e).reduce(((o,n)=>(o[n]={width:e[n].w,height:e[n].h,url:i.modify(t,e[n])},o)),{})}},72362:e=>{e.exports={isIOSDevice:function(){const e=/(iPhone|iPad|iPod)/i;try{return e.test(window.navigator.userAgent)}catch(e){return!1}},isDesktopBrowser:function(){try{return!/(tablet|ipad|playbook|silk)|(android(?!.*mobi))/i.test(window.navigator.userAgent)&&!/Mobile|iP(hone|od)|Android|BlackBerry|IEMobile|Kindle|Silk-Accelerated|(hpw|web)OS|Opera M(obi|ini)/.test(window.navigator.userAgent)}catch(e){return!1}}}},22445:e=>{e.exports=function(e,t,o,i){if(!e||!t)return null;const n=window.document.createElement("script");return n.src=e,o&&Object.keys(o).forEach((e=>{n[e]=o[e]})),t.appendChild(n),i&&(n.onload=()=>i()),n}},51009:(e,t,o)=>{const i=o(5556),n=o(96540),a=o(2404),r=o(51114),s=o(67120),l=o(99933),d=o(62839),c=o(12990),m=o(96303),p=o(64930),u=o(4819),g=o(78942),h=o(92561),b=o(87608),y=o(45888),f=o(55990),w=o(90346),C=o(34943),v=o(85617),$=o(37202),k=o(75966),x=o(37954),E=o(31830),S=o(22816),T=o(11518),N=o(38973),I=o(39122),B=o(61784),P=o(75871),L=o(51125),A=o(40007),{PullQuoteEmbedContent:H,PullQuoteEmbedCredit:M}=o(9865),R=o(66268),D=o(96505),_=o(97089),O=o(39362),F=o(38785),W=o(36382),U=o(82077),G=o(96921),V=o(17637),j=o(10881),z=o(63845),q=()=>null,K={"callout:inline-ad":q,"callout:inline-recirc":q,"callout:inset-image-left":x},Y=n.memo((({markup:e})=>n.createElement("div",{className:"interactive-override-container interactive-override-container--body",dangerouslySetInnerHTML:{__html:e}})),(function(e,t){return a(e,t)}));Y.propTypes={markup:i.string},Y.displayName="InteractiveOverrideEmbed";const J={...K,article:g,bodyInteractiveOverride:Y,pullquoteContent:H,pullquoteCredit:M,"callout:anchor":r,"callout:dropcap":e=>e.children,"callout:intro":x,"callout:feature-xsmall":x,"callout:feature-small":x,"callout:feature-medium":x,"callout:feature-large":v,"callout:footnote":$,"callout:group-2":E,"callout:group-3":E,"callout:group-4":E,"callout:inset-left":x,"callout:portrait-justified":x,"callout:inset-right":x,"callout:pullquote":A,"callout:sidebar":F,"callout:slideshow":k,"callout:button-group":d,bizzabo:l,cartoon:s,clip:s,cneaudio:u,cneembed:p,cneeventregistration:c,cneinterlude:m,contributor:h,crossword:b,curatedlist:G,event:y,externallink:f,facebook:w,firework:C,gallery:k,iframe:S,image:s,interactive:I,instagram:T,justwatch:N,livestory:f,mastodon:j,nativearticle:g,nativegallery:k,pinterest:B,product:P,unifiedProductCard:L,contentreference:P,recipe:g,review:R,section:D,"sidebar:article":O,"sidebar:heading":W,shoppableImage:U,threads:z,twitter:_,venue:P,video:S,clipVideo:V};e.exports=function(e={}){const{props:t,type:o}=e;if(t&&(t.contentType=o),t&&t.shouldConsiderArticleEmbedForGallery&&"gallery"===o)return{type:J.article,props:t};if(t&&t.isUpcEnabled&&["contentreference","product"].includes(o)){const e={...t,id:t.productId,brand:{name:t.productBrand},offers:t.multipleOffers};return{type:J.unifiedProductCard,props:{...t,offers:t.multipleOffers,brand:t.productBrand,type:"embed",layout:"ProductEmbed",data_item:{...e}}}}return{type:J[o],props:t}}},74804:(e,t,o)=>{Object.defineProperty(t,"__esModule",{value:!0}),t.processSidebarHeadings=t.processTiktok=t.processCeros=t.processInternalLink=t.processLinks=void 0;const i=o(41506),n=o(39832),a=o(52818),r=o(79244),s=o(36382);t.processLinks=function(e){const{isExternal:t,...o}=e;return{type:t?n:"a",props:o}},t.processInternalLink=function({props:e}){return{type:i,props:e}},t.processCeros=function(e={}){let t=1,o=1,i=1,n=1;try{t=parseInt(e.width,10),o=parseInt(e.height,10),i=parseInt(e.mobilewidth,10),n=parseInt(e.mobileheight,10)}catch(t){console.error("Failed to process ceros embed",e)}return{type:a,props:{width:t,height:o,mobileWidth:i,mobileHeight:n,url:e.url}}},t.processTiktok=function(e={}){return{type:r,props:{tiktokUrl:e.url}}},t.processSidebarHeadings=function(e={}){return"sidebar:heading"===e.type?{type:s,props:e.props}:e}},58506:(e,t,o)=>{const i=o(73396),n=o(56892);e.exports={initializeFingerPrint:async e=>{let t={FP_visitorID:n.getCookie("FP_visitorID")||"",FP_incognito:n.getCookie("FP_incognito")||""};const o="US"===n.getCookie("CN_geo_country_code"),a=!n.getCookie("FP_visitorID")||n.getCookie("FP_visitorID").includes("ERROR"),r=i.load({apiKey:`${e.publicKey}`});if(o&&a)try{const o=await r,i=await o.get({linkedId:n.getCookie("CN_xid"),extendedResult:"true"});document.cookie=n.createCookie("FP_visitorID",i.visitorId,{path:"/",expirationInMs:e.cookieExpire}),document.cookie=n.createCookie("FP_incognito",i.incognito.toString(),{path:"/",expirationInMs:e.cookieExpire}),t={FP_visitorID:i.visitorId,FP_incognito:i.incognito.toString()}}catch(o){let a="";const r=null;switch(o.message){case i.ERROR_NETWORK_CONNECTION:a="ERROR_NETWORK_CONNECTION";break;case i.ERROR_NETWORK_ABORT:a="ERROR_NETWORK_ABORT";break;case i.ERROR_API_KEY_MISSING:a="ERROR_API_KEY_MISSING";break;case i.ERROR_API_KEY_INVALID:a="ERROR_API_KEY_INVALID";break;case i.ERROR_API_KEY_EXPIRED:a="ERROR_API_KEY_EXPIRED";break;case i.ERROR_GENERAL_SERVER_FAILURE:a="ERROR_GENERAL_SERVER_FAILURE";break;case i.ERROR_CLIENT_TIMEOUT:a="ERROR_CLIENT_TIMEOUT";break;case i.ERROR_SERVER_TIMEOUT:a="ERROR_SERVER_TIMEOUT";break;case i.ERROR_RATE_LIMIT:a="ERROR_RATE_LIMIT";break;default:a="ERROR"}document.cookie=n.createCookie("FP_visitorID",a,{path:"/",expirationInMs:e.cookieExpire}),t={FP_visitorID:a,FP_incognito:r}}return t}}},70920:(e,t,o)=>{const{useEffect:i,useState:n}=o(96540),{useInView:a}=o(78391),{useHasScrolled:r}=o(52064);e.exports=function(e=!0){const t=r(),[o,s]=n(!e),{ref:l,entry:d}=a({root:function(){try{return window.self!==window.top}catch(e){return!0}}()?document:null,rootMargin:`${window.innerHeight}px`,triggerOnce:!0,skip:o}),{rootMarginIsInViewport:c,componentIsInViewport:m}=function(e){if(!e||!e.boundingClientRect||!e.rootBounds)return{};const t=window.innerHeight,o=e.boundingClientRect.top;return{rootMarginIsInViewport:o+e.rootBounds.top<t,componentIsInViewport:o<t}}(d);return i((()=>{o||(m||t&&c)&&s(!0)}),[t,m,c,o]),[l,o]}},68089:(e,t)=>{Object.defineProperty(t,"__esModule",{value:!0}),t.getOverrideBehaviour=void 0,t.getOverrideBehaviour=e=>e?.markup&&e?.behavior},29727:(e,t,o)=>{const{fetchWithTimeout:i}=o(57743);e.exports={getNewsletterSubscriptions:async e=>{const{xClientID:t,provider:o,parseJson:n=!0,newsletterIds:a,amgUUID:r,sailthruId:s}=e;try{const e=await i("/api/fetchConsent",{body:JSON.stringify({amgUUID:r,sailthruId:s}),headers:{"Content-Type":"application/json","x-client":t},method:"POST"},5e3),{error:l,fetchConsent:d}=await e.json();if(l)throw l;const{success:c,user:m}=d.userDetail;if(!c){if("sailthru"===o){const e={status:200,newsletterSubscriptions:{data:[]}};return n?e:{json:()=>e}}throw new Error(424)}const p=m.email,u=m.consents.reduce(((e,{urn:t,status:o})=>{const i=t.split(":"),n=i.pop();return"newsletter"===i.pop().toLowerCase()&&a.includes(n)&&e.push({type:"newsletter-subscriptions",id:n,attributes:{email:p,newsletterId:Number(n),status:o?"SUBSCRIBED":"UNSUBSCRIBED"}}),e}),[]),g=m.consents.reduce(((e,{urn:t,status:o})=>{const i=t.split(":"),n=i.pop();return"marketing"===i.pop().toLowerCase()&&(e[n]=o),e}),{}),h={status:e.status,newsletterSubscriptions:{data:u},marketingConsents:g};return n?h:{json:()=>h}}catch(e){const t=e.status||400;throw new Error(`${t} - Error encountered retrieving newsletter subscriptions: ${e.message}`)}}}},88511:(e,t)=>{Object.defineProperty(t,"__esModule",{value:!0}),t.createValidationErrorMessage=t.trackUpdatedPrefs=void 0,t.trackUpdatedPrefs=({newNewsletterStatus:e,targetNewsletter:t,updatedPrefs:o})=>{const i=[];let n=!1;if(0!==o.length&&o.forEach((e=>{const{newsletterId:o}=e;o!==t?i.push(e):n=!0})),!n){const o=e?"SUBSCRIBED":"UNSUBSCRIBED";i.push({newsletterId:t,status:o})}return i},t.createValidationErrorMessage=(e=[])=>{let t="";if(!e)return t;for(const o of e){const e=`${o.text.toLowerCase().charAt(0).toUpperCase()}${o.text.slice(1)}`;let i=o?.messages&&o.messages[0]||"";i=`${i.toLowerCase().charAt(0).toUpperCase()}${i.slice(1)}`,t+=0===i.length?`${e}`:`${i}`}return t.trim()}},26430:(e,t,o)=>{const{getNewsletterSubscriptions:i}=o(29727),{saveNewsletterSubscriptions:n}=o(89054),a=o(88511);e.exports={getNewsletterSubscriptions:i,saveNewsletterSubscriptions:n,...a}},89054:(e,t,o)=>{const{fetchWithTimeout:i}=o(57743);e.exports={saveNewsletterSubscriptions:async e=>{const{amgUUID:t,sailthruId:o,payload:{email:n,subscriptions:a,marketingConsents:r=[],sourceCode:s,formName:l=""},xClientID:d}=e,c={source:s,formname:l,client:d},m=(new Date).toISOString(),p={amgUUID:t,sailthruId:o,email:n,isLoggedIn:!!t,variables:{consents:[...a.map((({newsletterId:e,status:t})=>({id:e,status:"subscribed"===t.toLowerCase(),type:"newsletter",timestamp:m}))),...Object.entries(r).filter((([e,t])=>null!==t&&e)).map((([e,t])=>({id:e,status:t,type:"marketing",timestamp:m})))]},metadata:c};try{const e=await i("/api/savePreference",{body:JSON.stringify(p),headers:{"Content-Type":"application/json","x-client":d},method:"POST"},5e3);return await e.json()}catch(e){const t=e.status||400;throw new Error(`${t} - Error encountered saving newsletter subscriptions: ${e.message}`)}}}},12782:(e,t,o)=>{const{getRecommendationsEndpoint:i}=o(94877);e.exports=function(e,t){const o=`${i(t)}?${e}`;return fetch(o).then((e=>e.json())).then((e=>e.data)).catch((e=>{console.warn(`Fetching of Recommendations API fails: ${e}`)}))}},86399:(e,t,o)=>{const{stringify:i}=o(47186),n=o(58156),a=o(12782),r=o(85366),{getCookie:s}=o(56892),{basicMarkdownToHtml:l}=o(55866),d=o(31170);e.exports=function(e,t,o,c={},m={},p=!1){const{applicationID:u,categories:g,contentTypes:h,excludeCategories:b,language:y,numberOfDays:f,pageSize:w,renditions:C,strategy:v,variationName:$}=e,{content:k,page:x}=n(window,"dataLayer[0]")||{},E={applicationID:u,brand:k&&k.brandSlug,url:x&&x.canonical,...g?{"filter[category]":g}:{},...b?{"exclude[category]":b}:{},...f?{"filter[numberOfDays]":f}:{},...v?{"filter[strategy]":v.toUpperCase()}:{},...y?{"filter[language]":y}:{},"page[size]":w};if(!E.applicationID||!E.brand||!E.url)return Promise.resolve([]);if(t){const e=s("CN_xid");e&&(E.xid=e)}const S=i(E),T=h&&h.toUpperCase().split(","),N=h?T.reduce(((e,t)=>`${e}&filter%5BcontentType%5D=${t}`),S):S,{useRecommendationsLatest:I}=c;return a(N,I).then((e=>e&&e.length?e.map((e=>{const t={...e,title:l(e.title),dek:l(e.dek),variationName:$,signageConfig:m};return r()(t,C,o,c,e.channels,p)})):(d.emitUniqueSparrowTrackingEvent("variations_recommendation","failed-fallback",{_v:w,dim1:`${u}_${v}`,dim2:E,dim3:v,dim6:$}),[])))}},55866:e=>{e.exports={namesToAuthors:(e,t,o)=>{let i;return i=e&&e.length?[{name:e.reduce(((t,o,i)=>t+(e.length>2&&i>0?", ":"")+(1===i&&2===e.length?" ":"")+(i===e.length-1&&e.length>1?"and ":"")+o),"")}]:t&&o&&t.includes("video")?[{name:o}]:[],i},convertToCNErenditions:(e,t)=>{const o=/(\d+):(\d+)/i,i={};if(!e)return i;const n=(e,t)=>{const i={},n=e.aspectRatio.match(o);if(!n)return i;const a=parseInt(n[1],10),r=parseInt(n[2],10);return a&&r&&(i.h="width"===t?Math.floor(e.width*r/a):e.height,i.w="height"===t?Math.floor(e.height*a/r):e.width),i};return Object.keys(e).forEach((o=>{i[o]={},e[o].height&&e[o].width?(i[o].h=e[o].height,i[o].w=e[o].width):e[o].height&&e[o].aspectRatio?i[o]=n(e[o],"height"):e[o].width&&e[o].aspectRatio?i[o]=n(e[o],"width"):e[o].aspectRatio&&t&&(i[o].w=e[o].customWidth,i[o]=n({...e[o],width:t},"width"))})),i},basicMarkdownToHtml:(e,t=!0)=>{if(!e)return"";const o=e.replace(/\\([+!]){1}/gim,"$1").replace(/^\\/,"").replace(/\*\*(.*)\*\*/gim,"<strong>$1</strong>").replace(/_(.*)_/gim,"<em>$1</em>").replace(/\*(.*)\*/gim,"<em>$1</em>").replace(/~~(.*)~~/gim,"<del>$1</del>").replace(/~(.*)~/gim,"<sub>$1</sub>").replace(/\^(.*)\^/gim,"<sup>$1</sup>").trim();return t?`<p>${o}</p>`:o},categoryToFunctionalTags:(e=[])=>e.map((e=>({slug:e.split("/")[2]})))}},85366:(e,t,o)=>{const i=o(58156),n=o(44383),a=o(90128),r=o(25888),{mapSourcesToSegmentedSources:s}=o(52009),{convertToCNErenditions:l,categoryToFunctionalTags:d}=o(55866),{default:c}=o(81478),{convertRubric:m}=o(14920),{namesToAuthors:p}=o(55866),{getRubricRepresentation:u}=o(33186),{getSignage:g}=o(60595),{default:h}=o(97906),{addTrailingSlashToUrl:b}=o(44860);e.exports=function(e=(e=>e),t=null){return(o,y,f,w="recircList",C={},v=[])=>{const{awards:$,authors:k,brand:x,copilotID:E,categories:S=[],dek:T,image_url:N,ledeImageURL:I,section:B,title:P,url:L,variationName:A,signageConfig:H={}}=o,{shouldUsePromoImageInRecommendations:M,shouldExtractRecircRubricFromCategories:R}=C,D=o.contentType?o.contentType.toLowerCase():o.metadata.contentType.toLowerCase(),_=!M&&I?I:N,O=("video"===D||"cnevideo"===D)&&_?.includes("image/upload"),F=i(y,A?`${w}.${A}`:w),W=O?l(F):F;let U;if(_&&W){const e=O?c(W,_):function(e,t){return Object.keys(e).reduce(((o,i)=>{const a=n(e[i],["aspectRatio","height","width"]),s=h(a.width).map((o=>`${r.modify(t,{...e[i],width:o})} ${o}w`)).join(", ");return o[i]={...a,url:r.modify(t,e[i]),srcset:s},o}),{})}(W,_.replace(",h_85",""));U={altText:i(o,"thumbnailImage.altText",""),segmentedSources:s(e),sources:e}}let G={};if(R){const{name:e,url:t}=u({channels:v,featureFlags:C})||{};G={name:e,url:t}}const V=Array.isArray(S)?S.filter((e=>e.indexOf("functional-tags")>-1)):[],j=d(V),{signageBy:z,signageMapper:q}=H;let K;"FunctionalTags"===z&&(K=j);const Y=g(z,q,K);return{awards:$,brand:x,contributors:{author:{items:p(k,D,a(x))}},contentType:D,copilotID:E,dangerousHed:e.call(t,P),dangerousDek:e.call(t,T),image:U,rubric:m(D,{name:G.name||B,...G.url&&{url:G.url}}),signage:Y,url:f?b(L):L}}}},96918:(e,t,o)=>{const i=o(10604),n=["/account/request-password-reset","/account/reset-password","/account/sign-in","/account/sign-up"];function a(e){let t=!1;return n.forEach((o=>{e.indexOf(o)>=0&&(t=!0)})),t}function r(e=""){try{decodeURIComponent(e)}catch(e){return!1}if(e.startsWith("/"))return!0;try{const t=/\w+.\w+$/,o=window.location.hostname,i=new URL(e),[n]=t.exec(o)||[];if(new RegExp(n).exec(i.hostname))return!0}catch(e){return!1}return!1}t.detour=function({defaultRedirectURL:e="/",overridingRedirectUrl:t=""}){let{redirectURL:o=""}=i(window.location.search);o=r(o)?o:"";let{redirectURL:n}=function(e){try{decodeURIComponent(e)}catch(e){return{}}return e&&"string"==typeof e&&e.length?e.substr(e.lastIndexOf("?")+1).split("&").reduce(((e,t)=>{const[o,i]=t.split("=");return i&&(e[decodeURIComponent(o)]=decodeURIComponent(i)),e}),{}):{}}(`${document.referrer}`);n=r(n)?n:"";let s=a(document.referrer)||!r(document.referrer)?"":document.referrer;s=s||n;const l=a(e)||!r(e)?"/":e,d=(r(t)?t:"")||o||s||l;window.location.assign(d)}},89143:(e,t,o)=>{const i=o(96918),{isInternalRedirect:n,getRedirectSource:a}=o(15466),r=o(46186);e.exports={defaultRedirect:i,isInternalRedirect:n,getRedirectSource:a,isRedirectedInternallyForFirstTime:r}},15466:(e,t,o)=>{const{parseQueryParams:i}=o(12311);e.exports={isInternalRedirect:()=>{const e=i(window.location.search);return e.utm_source&&"internal"===e.utm_medium||!1},getRedirectSource:()=>i(window.location.search).utm_source}},46186:(e,t,o)=>{const{isInternalRedirect:i,getRedirectSource:n}=o(15466);e.exports=()=>{if(!i())return!1;const e=`redirectedForFirstTimeFrom-${n()}`;return!(!window.localStorage||window.localStorage.getItem(e)||(window.localStorage.setItem(e,!0),0))}},759:(e,t,o)=>{const i=o(67198);e.exports=i},67198:e=>{e.exports={scrollToAnchor:(e,t="smooth",o=-48)=>{if(e)try{let i;try{i=document.querySelector(e)}catch(t){i=document.getElementById(e.substr(1))}if(i){const e=document.querySelector(".site-navigation"),n=e?e.offsetHeight:0;setTimeout((()=>{window.scrollTo({top:window.pageYOffset+o+i.getBoundingClientRect().top-n,behavior:t})}),1),i.focus()}}catch(e){}}}},74139:(e,t,o)=>{Object.defineProperty(t,"__esModule",{value:!0}),t.addExistingBookmarksToACollection=void 0;const i=o(58156),{federatedGraphqlService:n}=o(5736),{UserAuthenticationClient:a}=o(20656),r=o(53788).default,{oidcCookies:s}=r,{formatGraphQLErrors:l}=o(56022),{updateCollectionMutation:d}=o(50643);t.addExistingBookmarksToACollection=async({copilotIds:e,federatedGraphqlUrl:t,organizationId:o,updateCollectionId:r})=>{const c=e.map((e=>({copilotId:e}))),m=await(async({addBookmarkIds:e,addCopilotDetails:t,collectionName:o,federatedGraphqlEndpoint:r,meta:c,organizationId:m,removeBookmarkIds:p,removeCopilotIds:u,updateCollectionId:g})=>{const h={addBookmarkIds:e,addCopilotDetails:t,collectionName:o,meta:c,organizationId:m,removeBookmarkIds:p,removeCopilotIds:u,updateCollectionId:g},b=e=>{const t=i(e,"response.errors",[]);throw new Error(`GraphQL could not resolve updateCollectionMutation for error ${l(t)}`)};try{const e=a.getCookieValue(s.id);return await n({federatedGraphqlEndpoint:r,accessToken:e,query:d,variables:h,errorHandler:b})}catch(e){throw new Error(`updateCollection fails with error: ${e}`)}})({addCopilotDetails:c,updateCollectionId:r,federatedGraphqlEndpoint:t,organizationId:o});return m}},35267:(e,t,o)=>{const i=o(32485),n=o(5556),a=o(96540),{trackComponent:r}=o(92716),s=o(73275),{AssetEmbedWrapper:l,AssetEmbedResponsiveAsset:d,AssetEmbedCaption:c,AssetEmbedAssetContainer:m}=o(41108),p=({attributes:e,className:t,dangerousCaption:o,dangerousCredit:n,image:s,variations:p,variationName:u})=>{if(a.useEffect((()=>{r("AssetEmbed",u)}),[u]),!s)return null;const g=o||n;return a.createElement(l,{...e,isAlignedLeft:"left"===p?.contentAlign,isAlignedRight:"right"===p?.contentAlign,className:i("asset-embed",t)},a.createElement(m,{className:"asset-embed__asset-container"},a.createElement(d,{...s,className:"asset-embed__responsive-asset",isLazy:!0})),g&&a.createElement(c,{dangerousCaptionText:o,dangerousCredit:n,className:"asset-embed__caption"}))};p.propTypes={attributes:n.object,className:n.string,dangerousCaption:n.string,dangerousCredit:n.string,image:n.shape(s.propTypes),variationName:n.string,variations:n.shape({contentAlign:n.oneOf(["left","right"])})},p.displayName="AssetEmbed",e.exports=p},67120:(e,t,o)=>{e.exports=o(82068)},41108:(e,t,o)=>{const i=o(75999).default,{calculateSpacing:n,getColorStyles:a}=o(26865),{BREAKPOINTS:r}=o(96472),s=o(73275),l=o(14760),{CaptionText:d}=o(38860),c=i.figure.withConfig({displayName:"AssetEmbedWrapper"})`
  ${({isAlignedLeft:e,isAlignedRight:t})=>(e||t)&&`\n      margin: ${n(4)} 0;\n      width: 100%;\n\n      @media (min-width: ${r.md}) {\n          margin-top: 0;\n          width: 37.5%;\n      }\n    `}

  ${({isAlignedLeft:e})=>e&&`\n      float: left;\n      margin-right: ${n(2)};\n    `}

  ${({isAlignedRight:e})=>e&&`\n      float: right;\n      margin-left: ${n(2)};\n    `}
`,m=i(s).withConfig({displayName:"AssetEmbedResponsiveAsset"})`
  picture {
    width: 100%;
    height: auto;
  }
`,p=i(l).withConfig({displayName:"AssetEmbedCaption"})`
  ${d} {
    ${({theme:e})=>a(e,"color","colors.consumption.body.standard.body")};
  }
`,u=i.div.withConfig({displayName:"AssetEmbedAssetContainer"})``;e.exports={AssetEmbedWrapper:c,AssetEmbedResponsiveAsset:m,AssetEmbedCaption:p,AssetEmbedAssetContainer:u}},82068:(e,t,o)=>{const{asVariation:i}=o(81372),n=o(35267);n.LeftAlign=i(n,"LeftAlign",{contentAlign:"left"}),n.RightAlign=i(n,"RightAlign",{contentAlign:"right"}),e.exports=n},56342:(e,t,o)=>{const i=o(5556),n=o(96540),{ButtonCalloutWrapper:a}=o(65881),r=o(73730),{trackComponent:s}=o(92716),l=({className:e,children:t,onClickHandler:o})=>{n.useEffect((()=>{s("ButtonGroupCallout")}),[]);const i=n.Children.map(t,(({props:e},t)=>{const i=e.children?.props;return n.createElement(r.Primary,{btnStyle:"outlined",key:t,inputKind:"link",label:i?.children,...i,onClickHandler:o})}));return n.createElement(a,{className:e,"data-testid":"ButtonCalloutWrapper"},i)};l.defaultProps={},l.propTypes={children:i.node.isRequired,className:i.string,onClickHandler:i.func},l.displayName="ButtonGroupCallout",e.exports=l},62839:(e,t,o)=>{const i=o(68339),n=o(56342);e.exports=i(n)},65881:(e,t,o)=>{const i=o(75999).default,{calculateSpacing:n}=o(26865),a=i.div.withConfig({displayName:"ButtonCalloutWrapper"})`
  display: flex;
  flex-wrap: wrap;
  align-items: end;
  justify-content: flex-start;
  margin: ${n(2)} 0 ${n(4.5)};
  gap: ${n(2)};
`;e.exports={ButtonCalloutWrapper:a}},68339:(e,t,o)=>{const i=o(5556),n=o(96540);e.exports=e=>{const t=({...t})=>n.createElement(e,{...t,onClickHandler:()=>{t.onClickHandler&&t.onClickHandler(),window.dataLayer&&window.dataLayer.push({event:"in-body-button-click"})}});return t.propTypes={onClickHandler:i.func},t}},62484:function(e,t,o){const i=o(5556),n=o(96540),{trackComponent:a}=o(92716),{CneAudioEmbedFigure:r}=o(56317),s=({scriptUrl:e,skin:t,target:o})=>{n.useEffect((()=>{a("CNEAudioEmbed")}),[]);let i=(e=>{try{const t=new URL(e),[,,o,i]=t.pathname.split("/");return{audioHostname:t.hostname,audioType:o,audioId:i}}catch{return{}}})(e);return i={...i,skin:t,target:o},n.useEffect((()=>{if(document.getElementById(`cneaudio-embed-${i.target}`))return;const e=document.createElement("script");e.id=`cneaudio-embed-${i.target}`,e.src=`https://${i.audioHostname}/script/${i.audioType}/${i.audioId}?skin=${i.skin}&target=${i.target}`,e.defer=!0,this.container.insertBefore(e,this.container.firstChild)})),n.createElement(r,null,n.createElement("div",{ref:e=>{this.container=e}},n.createElement("div",{id:i.target})))};s.defaultProps={scriptUrl:"",skin:"",target:""},s.propTypes={scriptUrl:i.string,skin:i.string,target:i.string},s.displayName="CNEAudioEmbed",e.exports=s},4819:(e,t,o)=>{const{asConfiguredComponent:i}=o(12892),n=o(62484);e.exports=i(n,"CNEAudioEmbed")},56317:(e,t,o)=>{const i=o(75999).default.figure.withConfig({displayName:"CneAudioEmbedFigure"})`
  margin: 0;
`;e.exports={CneAudioEmbedFigure:i}},259:(e,t,o)=>{const i=o(5556),n=o(96540),{useContext:a,useEffect:r,useState:s,useRef:l}=n,{connectDomain:d}=o(57744),c=d("user"),{ConsentContext:m}=o(85438),p=o(70920),u=o(83561),g=o(41357).A,{trackComponent:h}=o(92716),{CNEEventRegistrationEmbedWrapper:b,CNEEventRegistrationEmbedContainer:y,CNEEventRegistrationEmbedContent:f}=o(32443),w=({className:e,offsetHeight:t,title:o,url:i,user:d})=>{r((()=>{h("CNEEventRegistrationEmbed")}),[]);const c=new URL(i),w=c.searchParams.get("loggedout"),C=c.searchParams.get("loggedin"),v=c.searchParams.get("privacy"),$=c.origin+c.pathname+(w||""),k=c.origin+c.pathname+(C||""),[x,E]=s($),S=!!C,{isAuthenticated:T}=d,N=a(m),[I,B]=p(),P=(N.targeting||"false"===v)&&B,L=l(),A=l(),H=({source:e,origin:o,data:i})=>{const{type:n,height:a}=i;let r;A.current&&L.current&&L.current.src.startsWith(o)&&L.current.contentWindow===e&&("string"==typeof i&&-1!==i.indexOf("apym")?r=i.replace("apym",""):"embed-size"===n&&(r=a),r&&(L.current.style.height=`${Number(r)+t}px`))};return r((()=>(window.addEventListener("message",H),()=>{window.removeEventListener("message",H)}))),r((()=>{T?S&&E(k):E($)}),[T,S,k,$]),n.createElement(b,{"data-testid":"CNEEventRegistrationEmbedWrapper",className:e,ref:I},n.createElement(y,{ref:A},P?n.createElement(f,{title:o,src:x,ref:L,scrolling:"no"}):n.createElement(u,{hasConsent:N.targeting,url:x,consentBannerHeader:g.consentBannerHeader})))};w.propTypes={className:i.string,offsetHeight:i.number,title:i.string,url:i.string.isRequired,user:i.object},w.defaultProps={offsetHeight:0,title:"CNE Event Registration Embed"},w.displayName="CNEEventRegistrationEmbed",e.exports=c(w)},12990:(e,t,o)=>{const{asConfiguredComponent:i}=o(12892),n=o(259);e.exports=i(n,"CNEEventRegistrationEmbed")},32443:(e,t,o)=>{const i=o(75999).default,{calculateSpacing:n}=o(26865),a=i.figure.withConfig({displayName:"CNEEventRegistrationEmbedWrapper"})`
  margin: ${n(5,"px")} auto;
  height: 100%;
  text-align: center;
`,r=i.div.withConfig({displayName:"CNEEventRegistrationEmbedContainer"})`
  width: 100%;
  height: 100%;
`,s=i.iframe.withConfig({displayName:"CNEEventRegistrationEmbedContent"})`
  border: 0;
  width: 100%;
  max-width: 100%;
  height: 100%;
`;e.exports={CNEEventRegistrationEmbedWrapper:a,CNEEventRegistrationEmbedContainer:r,CNEEventRegistrationEmbedContent:s}},41357:(e,t,o)=>{const i=o(3442);t.A=(0,i.defineMessages)({consentBannerHeader:{id:"IframeEmbed.ConsentBannerHeader",defaultMessage:"Content",description:"Header for message banner"}})},37512:(e,t,o)=>{const i=o(5556),n=o(96540),{connect:a}=o(67851),r=o(50433),s=o(59098),{shouldExcludeInterlude:l,extractLedeContentType:d}=o(24394),c=o(70978),m=o(22445),p=o(99906),{Container:u}=o(13489),{trackComponent:g}=o(92716);let h=0;class b extends n.Component{constructor(e){super(e),this.onVideoChange=e=>{this.setState({video:e})},this.onVideoLoad=()=>{this.setState({loading:!1})},this.registerTracker=e=>{this.setState({tracker:e})},this.attemptInterludeActivation=()=>{if(this.props.isRailEligible){const e=(()=>{const e=`(min-width: ${p.maxThresholds.lg}px)`;return window.matchMedia(e).matches})();if(e&&!this.props.isRightRail||!e&&this.props.isRightRail)return}this.callbackName=this.props.playerBase.match("test")?"CNE_TEST_CALLBACK":`CNE_onReady_${Date.now()}${h++}`,window[this.callbackName]=({headerText:e,scriptSrc:t,video:o},i)=>{i?this.setState({disabled:!0}):this.setState({disabled:!1,headerText:e,scriptSrc:t,video:o})},this.script=m(this.getInterludeSrc(),document.head,{async:!0})},this.state={disabled:!0,headerText:"",scriptSrc:"",video:{},loading:!0,tracker:()=>{}}}componentDidMount(){g("CNEInterludeEmbed",this.props.variationName),this.attemptInterludeActivation()}componentDidUpdate(e){e.isRailEligible&&!this.props.isRailEligible&&this.attemptInterludeActivation()}componentWillUnmount(){this.script&&document.head.removeChild(this.script),this.callbackName&&delete window[this.callbackName]}getInterludeSrc(){const{ledeContentType:e,hasExcludedEmbed:t}=this.props,o="cneembed"===e||"cnevideo"===e,i={verso:!0,onReady:this.callbackName,hasExcludedEmbed:l({hasExcludedEmbedInHeader:o,hasExcludedEmbedInBody:t}),embeddedVideos:this.props.embeddedVideos.join(","),rightRail:this.props.isRightRail};return this.props.interludeOverrideId?i.interludeOverrideId=this.props.interludeOverrideId:this.props.relatedVideo?.related?.cneId&&(i.interludeOverrideId=this.props.relatedVideo.related.cneId),c(`${this.props.playerBase}/interlude/${this.props.brand}.js`,i)}render(){return n.createElement(u,{applyMarginForInterlude:this.props.shouldApplyMarginForInterlude},this.state.disabled?null:n.createElement(r,{brandName:this.props.humanName,isRightRail:this.props.isRightRail,brand:this.props.brand,headerText:this.state.headerText,isTitleLeftAligned:this.props.isTitleLeftAligned,isTitleBelowVideo:this.props.isTitleBelowVideo,isTitleLinkDisabled:this.props.isTitleLinkDisabled,shouldOverrideHeaderText_variation:this.props.shouldOverrideHeaderTextForInterludeId?!!this.props.interludeOverrideId:!!this.props.relatedVideo?.related?.cneId,isLoading:this.state.loading,video:this.state.video,tracker:this.state.tracker,shouldUseInterludeHeaderForRightRail:this.props.shouldUseInterludeHeaderForRightRail},n.createElement(s,{shouldAutoplay:!0,shouldMute:!1,scriptUrl:this.state.scriptSrc,onVideoChange:this.onVideoChange,registerTracker:this.registerTracker,isRightRail:this.props.isRightRail,isTitleLeftAligned:this.props.isTitleLeftAligned,isTitleBelowVideo:this.props.isTitleBelowVideo,onVideoLoad:this.onVideoLoad,isStickyType:!!this.props.variation,variationName:{stickyVariation:this.props.variation},shouldSkipAdPrefetch_variation:this.props.shouldSkipAdPrefetch_variation,shouldSkipAdPrebid_variation:this.props.shouldSkipAdPrebid_variation,positionInstance:this.props.positionInstance})))}}b.propTypes={brand:i.string,embeddedVideos:i.arrayOf(i.string),hasExcludedEmbed:i.bool,humanName:i.string,interludeOverrideId:i.string,isRailEligible:i.bool,isRightRail:i.bool,isTitleBelowVideo:i.bool,isTitleLeftAligned:i.bool,isTitleLinkDisabled:i.bool,ledeContentType:i.string,playerBase:i.string,positionInstance:i.number,relatedVideo:i.object,shouldApplyMarginForInterlude:i.bool,shouldOverrideHeaderTextForInterludeId:i.bool,shouldSkipAdPrebid_variation:i.bool,shouldSkipAdPrefetch_variation:i.bool,shouldUseInterludeHeaderForRightRail:i.bool,variation:i.string,variationName:i.string},b.defaultProps={brand:"",embeddedVideos:[],hasExcludedEmbed:!1,humanName:"",isRailEligible:!1,isRightRail:!1,isTitleBelowVideo:!1,isTitleLeftAligned:!1,playerBase:"https://player.cnevids.com",positionInstance:0,shouldOverrideHeaderTextForInterludeId:!1,shouldSkipAdPrebid_variation:!1,shouldSkipAdPrefetch_variation:!1,shouldUseInterludeHeaderForRightRail:!1},b.displayName="CNEInterludeEmbed",e.exports=a((e=>({ledeContentType:d(e)})))(b)},50433:(e,t,o)=>{const i=o(5556),n=o(96540),{useIntl:a}=o(3442),r=o(78011).A,{VideoFigure:s,InterludeHeader:l,InterludeTitle:d,InterludeRightRailTitle:c,InterludeTitleLink:m}=o(13489),p=({children:e,headerText:t,isLoading:o,isTitleBelowVideo:i,isTitleLeftAligned:p,isRightRail:u,isTitleLinkDisabled:g,tracker:h,shouldOverrideHeaderText_variation:b,shouldUseInterludeHeaderForRightRail:y,video:f})=>{const w=a(),C=e=>()=>{e("Interlude Verso Title Click","Player Event")},v=({tracker:e,video:t,isTitleLeftAligned:o,isTitleBelowVideo:i,isRightRail:a})=>{const r=a?n.createElement(c,{isTitleLeftAligned:o,isTitleBelowVideo:i},t.title_text_override||t.title):n.createElement(d,{isTitleLeftAligned:o},t.title_text_override||t.title);return t.live_metadata||g?r:n.createElement(m,{rel:"noopener noreferrer",target:"_blank","aria-label":"Opens in a new window",href:t.title_url_override||t.url,onClick:C(e)},r)},$=o?null:n.createElement(n.Fragment,null,n.createElement(l,{isRightRail:u,isTitleLeftAligned:p,isTitleBelowVideo:i},((e,o,i)=>e&&!i?o?w.formatMessage(r.headerTextRelatedOverride):w.formatMessage(r.headerText):o?w.formatMessage(r.headerTextRelatedOverride):t)(u,b,y)),!u&&!i&&v({tracker:h,video:f,isTitleLeftAligned:p,isTitleBelowVideo:i,isRightRail:u})),k=o||!u&&!i?null:v({tracker:h,video:f,isTitleLeftAligned:p,isTitleBelowVideo:i,isRightRail:u});return n.createElement(s,{isRightRail:u,"data-testid":"cne-interlude-container"+(u?"-right-rail":""),isTitleLeftAligned:p,isTitleBelowVideo:i},$,e,k)};p.propTypes={children:i.node,headerText:i.string,isLoading:i.bool,isRightRail:i.bool,isTitleBelowVideo:i.bool,isTitleLeftAligned:i.bool,isTitleLinkDisabled:i.bool,shouldOverrideHeaderText_variation:i.bool,shouldUseInterludeHeaderForRightRail:i.bool,tracker:i.func,video:i.shape({title:i.string,url:i.string,live_metadata:i.object,title_text_override:i.string,title_url_override:i.string})},p.defaultProps={isTitleBelowVideo:!1,isTitleLeftAligned:!1,shouldOverrideHeaderText_variation:!1,shouldUseInterludeHeaderForRightRail:!1,video:{}},e.exports=p},96303:(e,t,o)=>{const{asConfiguredComponent:i}=o(12892),n=o(37512);e.exports=i(n,"CNEInterludeEmbed")},13489:(e,t,o)=>{const i=o(75999).default,{BREAKPOINTS:n}=o(96472),{BaseText:a,BaseLink:r}=o(76955),{calculateSpacing:s,getColorStyles:l}=o(26865),d=i.figure.withConfig({displayName:"VideoFigure"})`
  clear: both;
  margin: ${s(2)} 0;
  ${({isTitleLeftAligned:e})=>`text-align: ${e?"left":"center"};`}
  border-width: 1px 0;
  border-style: solid;
  ${({theme:e})=>l(e,"border-color","colors.consumption.body.standard.divider")};
  padding: ${s(2)} 0 0;

  ${({isRightRail:e,theme:t,isTitleBelowVideo:o})=>e&&`\n    margin: ${s(4)} 0;\n    width: 300px;\n    border-width: 2px 0;\n    ${l(t,"border-top-color","colors.discovery.body.white.heading")};\n    ${l(t,"border-bottom-color","colors.discovery.body.white.heading")};\n    padding: ${o?"0;":`0 0 ${s(1)} 0;`}\n\n    @media (min-width: ${n.xl}) {\n      width: 370px;\n    }\n\n    iframe {\n      height: auto;\n    }\n  `}

  ${({isRightRail:e})=>!e&&`\n    @media (max-width: ${n.md}) {\n      background-color: #000000;\n      border-top-color: #000000;\n      border-bottom-color: #000000;\n      margin-right: calc(-1 * var(--grid-margin));\n      margin-left: calc(-1 * var(--grid-margin));\n    }\n  `}
`,c=i.div.withConfig({displayName:"Container"})`
  @media print {
    display: none;
  }

  &:first-child {
    > figure.${d.styledComponentId} {
      ${({applyMarginForInterlude:e})=>`\n      margin-top: ${e?"2.5rem;":"0;"} \n    `}
    }
  }
`,m=i(r).withConfig({displayName:"InterludeTitleLink"})`
  display: block;
  @media (max-width: ${n.md}) {
    padding: 0 ${s(3)};
  }
`;m.defaultProps={colorToken:"colors.discovery.body.white.heading",displayName:"InterludeTitleLink"};const p=i(a).withConfig({displayName:"InterludeHeader"})`
  margin: 0 0 ${s(1)} 0;
  @media (max-width: ${n.md}) {
    padding: 0 ${s(3)};
  }
  text-transform: uppercase;
  font-style: normal;
  ${({isRightRail:e,theme:t,isTitleLeftAligned:o})=>e?`\n    ${l(t,"color","colors.consumption.lead.standard.context-tertiary")};\n    margin: ${o?`${s(2)} 0`:`${s(2)}`};\n  `:`\n      ${l(t,"color","colors.consumption.lead.standard.context-tertiary")};\n    &::after {\n      display: block;\n      ${l(t,"background-color","colors.consumption.body.standard.divider")};\n      width: 50px;\n      height: 1px;\n      content: '';\n    }\n  `}
  ${({isTitleLeftAligned:e})=>`\n    &::after {\n      margin: ${s(1)} ${e?"0 0;":"auto 0 auto;"}\n    }`}

  ${({isRightRail:e,theme:t})=>!e&&`\n      @media (max-width: ${n.md}) {\n        ${l(t,"color","colors.consumption.lead.inverted.accreditation")};\n        &::after {\n          width: 100%;\n          ${l(t,"background-color","colors.foundation.menu.dividers")};  \n        }\n      }\n  `}
`;p.defaultProps={colorToken:"colors.discovery.body.white.heading",displayName:"InterludeHeader",isTitleBelowVideo:!1,isTitleLeftAligned:!1,typeIdentity:"typography.definitions.globalEditorial.context-primary"};const u=i(a).withConfig({displayName:"InterludeTitle"})`
  ${({isTitleLeftAligned:e,theme:t})=>`${l(t,"color","colors.consumption.lead.standard.context-tertiary")};    \n        ${e?`margin: 0 0 ${s(2)};`:`margin: 0 ${s(2)} ${s(2)};`}\n      `}

  ${({isRightRail:e,theme:t})=>!e&&`\n        @media (max-width: ${n.md}) {\n          ${l(t,"color","colors.consumption.lead.inverted.context-tertiary")};\n        }\n    `}
`;u.defaultProps={displayName:"InterludeTitle",typeIdentity:"typography.definitions.consumptionEditorial.subhed-aux-secondary"};const g=i(a).withConfig({displayName:"InterludeRightRailTitle"})`
  margin: ${s(2)};
  ${({isTitleLeftAligned:e})=>`\n    padding: 0 ${s(2)} ${e?"0 0":""};\n    ${e?"margin-left: 0":""}\n  `}
`;g.defaultProps={displayName:"InterludeRightRailTitle",typeIdentity:"typography.definitions.discovery.hed-bulletin-primary"},e.exports={Container:c,VideoFigure:d,InterludeTitleLink:m,InterludeHeader:p,InterludeTitle:u,InterludeRightRailTitle:g}},78011:(e,t,o)=>{const i=o(3442);t.A=(0,i.defineMessages)({headerText:{id:"VideoWrapper.headerText",defaultMessage:"WATCH",description:"VideoWrapper component header text"},headerTextRelatedOverride:{id:"VideoWrapper.headerTextRelatedOverride",defaultMessage:"Featured Video",description:"VideoWrapper component header text with related video override"},moreLink:{id:"VideoWrapper.moreLink",defaultMessage:"More {brandName} Videos",description:'VideoWrapper component "more" link'}})},24394:(e,t)=>{Object.defineProperty(t,"__esModule",{value:!0}),t.shouldExcludeInterlude=t.extractLedeContentType=void 0,t.extractLedeContentType=(e={})=>{const t=e[e["head.pageType"]];return t?.headerProps?.lede?.metadata?.contentType||t?.header?.lede?.contentType},t.shouldExcludeInterlude=({hasExcludedEmbedInBody:e,hasExcludedEmbedInHeader:t}={})=>[t,e].some((e=>e))},7105:(e,t,o)=>{const i=o(5556),n=o(96540),{useEffect:a,useState:r}=o(96540),{useIntl:s}=o(3442),{connect:l}=o(67851),{trackComponent:d}=o(92716),{BREAKPOINTS:c}=o(96472),m=o(43393).A,p=o(91180),{getCollections:u}=o(40416),{CollectionsDrawerBookmarkItem:g,CollectionsDrawerCollectionItem:h,CollectionsDrawerList:b,CollectionsDrawerListHeading:y,CollectionsDrawerWrapper:f}=o(42775),{addExistingBookmarksToACollection:w}=o(74139),C=({bookmarkedItem:e,copilotID:t,federatedGraphqlUrl:o,isOpen:i,onClose:l,organizationId:C})=>{a((()=>{d("CollectionsDrawer")}),[]);const{formatMessage:v}=s();let $=!1;$=window.matchMedia(`(min-width: ${c.md})`).matches;const[k,x]=r([]);a((()=>{(async()=>{try{const e=await u();x(e)}catch(e){console.error("Please try again after some time.",e)}})()}),[]);const E=({event:e,collectionId:i})=>{e.preventDefault(),w({organizationId:C,federatedGraphqlUrl:o,updateCollectionId:i,copilotIds:[t]}),l()};return n.createElement(f,{as:$?p.Right:p.Bottom,isDesktop:$,isOpen:i,onClose:l,showCloseButton:!0},n.createElement(g,{dangerousHed:v(m.bookmarkSavedText),hasBorder:!1,hasRule:!1,image:e,shouldVerticallyAlignHed:!0,hasWrapperButtonRole:!1,url:""}),n.createElement(y,null,v(m.collectionsListHeading)),n.createElement(b,null,k.map((({collectionId:t,collectionName:o,totalBookmarkCount:i,coverImage:a})=>n.createElement(h,{dangerousHed:o,hasBorder:!1,hasRule:!1,image:a||e,key:t,metadataSecondaryMessage:v(m.bookmarkCountType,{count:i}),shouldVerticallyAlignHed:!0,alternateClickHandlerStrategy:e=>{E({event:e,collectionId:t})},clickHandlerHed:e=>{E({event:e,collectionId:t})},url:"",emptyBoard:!a})))))};C.propTypes={bookmarkedItem:i.object.isRequired,copilotID:i.string.isRequired,federatedGraphqlUrl:i.string.isRequired,isOpen:i.bool.isRequired,onClose:i.func.isRequired,organizationId:i.string.isRequired};const v=e=>e.coreDataLayer.site.orgId,$=e=>e.userPlatform.federatedGraphqlUrl;e.exports=l((e=>({organizationId:v(e),federatedGraphqlUrl:$(e)})))(C)},40416:(e,t)=>{Object.defineProperty(t,"__esModule",{value:!0}),t.getCollections=void 0,t.getCollections=async()=>{const e=await fetch("/account/saved/images?format=json");if(!e.ok)throw new Error(`Failed to fetch: ${e.status}`);const{savedBoards:t}=await e.json();return t.map((({boardId:e,boardName:t,coverImage:o,totalBookmarkCount:i})=>({collectionId:e,collectionName:t,totalBookmarkCount:i,coverImage:o})))}},51285:(e,t,o)=>{e.exports=o(7105)},42775:(e,t,o)=>{const i=o(75999).default,{BaseText:n}=o(76955),{calculateSpacing:a,getColorToken:r,getTypographyStyles:s}=o(26865),l=o(91180),d=o(74992),{SummaryItemHedBase:c}=o(36211),{SummaryItemAssetContainer:m}=o(68116),p=i(d.SideBySideThirds).withConfig({displayName:"CollectionsDrawerBookmarkItem"})`
  margin: ${a(2)};
  pointer-events: none;

  ${c} {
    ${({theme:e})=>s(e,"typography.definitions.utility.assistive-text")};
  }
`,u=i(n).withConfig({displayName:"CollectionsDrawerListHeading"})`
  display: flex;
  justify-content: center;
  border-top: 1px solid ${r("colors.discovery.body.white.divider")};
  padding: ${a(2)};

  ${({theme:e})=>s(e,"typography.definitions.foundation.title-secondary")};
`,g=i.ul.withConfig({displayName:"CollectionsDrawerList"})`
  padding: 0;
  list-style: none;
`,h=i(d.SideBySideThirds).withConfig({displayName:"CollectionsDrawerCollectionItem"})`
  margin: ${a(2)};

  ${m} {
    ${({emptyBoard:e})=>e&&"mask-image: linear-gradient(45deg,transparent,white);"}
  }

  ${c} {
    ${({theme:e})=>s(e,"typography.definitions.discovery.hed-bulletin-primary")};
  }
`,b=i(l).withConfig({displayName:"CollectionsDrawerWrapper"})`
  &&& {
    padding-top: 0;
    height: ${({isDesktop:e})=>e?"100vh":"65vh"};
    overflow-y: scroll;
  }
`;e.exports={CollectionsDrawerBookmarkItem:p,CollectionsDrawerCollectionItem:h,CollectionsDrawerList:g,CollectionsDrawerListHeading:u,CollectionsDrawerWrapper:b}},43393:(e,t,o)=>{const i=o(3442);t.A=(0,i.defineMessages)({bookmarkCountType:{id:"CollectionsDrawer.bookmarkCountType",defaultMessage:"{count, plural, one {# image} other {# images}}",description:"The bookmark count for a collection"},bookmarkSavedText:{id:"CollectionsDrawer.bookmarkSavedText",defaultMessage:"Image saved",description:"Bookmark saved alert text"},collectionsListHeading:{id:"CollectionsDrawer.collectionsListHeading",defaultMessage:"Choose A Board",description:"Collections drawer list heading"}})},69712:(e,t,o)=>{const i=o(32485),n=o(5556),a=o(96540),{useIntl:r}=o(3442),s=o(33412).A,l=o(21093),d=o(73275),c=o(52540),{trackComponent:m}=o(92716),{ContentCardEmbedWrapper:p,ContentCardEmbedImage:u,ContentCardEmbedInfo:g,ContentCardEmbedRubric:h,ContentCardEmbedRubricLink:b,ContentCardEmbedHed:y,ContentCardEmbedHedLink:f,ContentCardEmbedDek:w,ContentCardEmbedCta:C,ContentCardEmbedImageLink:v}=o(8914),$={article:s.articleButtonCta,recipe:s.recipeButtonCta},k=({artistName:e,aspectRatioOverride:t,buttonTextContent:o,buttonTextMap:n,className:s,contentType:k,contributors:x,dangerousDek:E,dangerousHed:S,image:T,isClickableImage:N,rating:I,rubric:B,showButton:P,showByline:L,hasBorder:A,hasAlternateStyling:H,hasWhiteBg:M,showSideBySide:R,shouldEnableGlobalStyling:D,showDek:_,showImage:O,showRubric:F,target:W,url:U,variations:G,variationName:V})=>{a.useEffect((()=>{m("ContentCardEmbed",V)}),[V]);const{formatMessage:j}=r(),z=$[k]||$.article,q=o||n[k]||j(z),K=I>0,Y=R&&"side-by-side"===G.layout,J="stacked"===G.layout;return a.createElement(p,{hasWhiteBg:M,className:i("content-card-embed",`content-card-embed--${G.layout}`,s),hasBorder:A,isSideBySide:Y,isStacked:J,"data-testid":"ContentCardEmbedWrapper"},O&&T&&(()=>{const e=U&&N?v:u,o={className:"content-card-embed__image",isSideBySide:Y,isClickableImage:N,"data-testid":"ContentCardEmbedImage"};return U&&N&&(o.href=U,o.target="_blank"),t&&(T.aspectRatioOverride=t),a.createElement(e,{...o},a.createElement(d,{...T}))})(),a.createElement(g,null,F&&B&&a.createElement(h,{className:"content-card-embed__rubric","data-testid":"ContentCardEmbedRubric",hasAlternateStyling:H},"string"==typeof B.url?a.createElement(b,{href:B.url,"data-testid":"ContentCardEmbedRubricLink"},B.name):B.name),a.createElement(y,{className:"content-card-embed__hed",isSideBySide:Y,"data-testid":"ContentCardEmbedHed"},a.createElement(f,{className:"content-card-embed__hed-link",isSideBySide:Y,hasAlternateStyling:H,href:U,dangerouslySetInnerHTML:{__html:S},"data-testid":"ContentCardEmbedHedLink",shouldEnableGlobalStyling:D})),K&&a.createElement(l,{averageRatingCount:I}),_&&E&&J&&a.createElement(w,{dangerouslySetInnerHTML:{__html:E},"data-testid":"ContentCardEmbedDek"}),L&&x&&a.createElement(c,{contributors:x,contentAlign:"left"}),e&&a.createElement("div",{className:"content-card-embed__artist"},e),P&&a.createElement(C,{target:W,ariaLabel:q,href:U,label:q,inputKind:"link",isStacked:J,"data-testid":"ContentCardEmbedCta"})))};k.propTypes={artistName:n.string,aspectRatioOverride:n.string,buttonTextContent:n.string,buttonTextMap:n.object,className:n.string,contentType:n.string,contributors:n.shape(c.propTypes.contributors),dangerousDek:n.string,dangerousHed:n.string,hasAlternateStyling:n.bool,hasBorder:n.bool,hasWhiteBg:n.bool,image:n.shape(d.propTypes),isClickableImage:n.bool,rating:n.number,rubric:n.shape({url:n.string,name:n.string}),shouldEnableGlobalStyling:n.bool,showButton:n.bool,showByline:n.bool,showDek:n.bool,showImage:n.bool,showRubric:n.bool,showSideBySide:n.bool,target:n.string,url:n.string,variationName:n.string,variations:n.shape({layout:n.oneOf(["stacked","side-by-side"]).isRequired})},k.defaultProps={artistName:"",aspectRatioOverride:"",buttonTextContent:"",buttonTextMap:{},hasAlternateStyling:!1,hasBorder:!1,hasWhiteBg:!1,isClickableImage:!1,shouldEnableGlobalStyling:!1,showButton:!0,showByline:!1,showDek:!0,showImage:!0,showRubric:!1,showSideBySide:!0,variations:{layout:"stacked"}},k.displayName="ContentCardEmbed",e.exports=k},78942:(e,t,o)=>{const{asConfiguredComponent:i}=o(12892),n=o(90854);e.exports=i(n,"ContentCardEmbed")},8914:(e,t,o)=>{const{default:i,css:n}=o(75999),{BaseLink:a,BaseText:r}=o(76955),s=o(73730),{styledProperty:l,getColorStyles:d,getTypographyStyles:c,calculateSpacing:m,minScreen:p,getColorToken:u,getLinkStyles:g}=o(26865),{BREAKPOINTS:h}=o(96472),b=n`
  margin-bottom: ${m(2)};
  ${l("isSideBySide",!0,`\n    ${p(h.md)}{\n      margin-bottom: 0;\n    }\n  `)}
`,y={bottomSpacing:m(2)},f=i.div.withConfig({displayName:"ContentCardEmbedWrapper"})`
  /* Side By Side */
  ${l("isSideBySide",!0,n`
      ${({theme:e,hasBorder:t,hasWhiteBg:o})=>d(e,"background-color",t||o?"colors.interactive.base.white":"colors.consumption.body.standard.bg-card")};
      padding: ${m(3)};

      ${p(h.md)} {
        display: grid;
        grid-column-gap: ${m(5)};
        grid-template-columns: 1fr 2fr;
      }
    `)}

  /* Stacked */
  ${l("isStacked",!0,`\n    margin-bottom: ${m(4)};\n  `)}

  ${({hasBorder:e})=>!0===e&&n`
      border: 1px solid ${u("colors.interactive.base.light")};
    `}
`,w=i.div.withConfig({displayName:"ContentCardEmbedImage"})`
  ${b}
`;w.defaultProps=y;const C=i(a).withConfig({displayName:"ContentCardEmbedImageLink"})`
  ${b}
`;C.defaultProps=y;const v=i.div.withConfig({displayName:"ContentCardEmbedInfo"})``,$=i.div.withConfig({displayName:"ContentCardEmbedRubric"})`
  ${c("typography.definitions.globalEditorial.context-primary")}
  padding-bottom: ${m(1)};
  color: ${u("colors.consumption.lead.standard.context-signature")};
`,k=i(a).withConfig({displayName:"ContentCardEmbedRubricLink"})`
  ${c("typography.definitions.globalEditorial.context-primary")}

  &:visited {
    text-decoration: underline;
  }
`;k.defaultProps={colorToken:"colors.consumption.body.standard.display-signature"};const x=i(r).withConfig({displayName:"ContentCardEmbedHed"})`
  ${f} & {
    margin-top: 0;
    margin-bottom: ${m(2)};

    ${l("isSideBySide",!0,n`
        ${c("typography.definitions.discovery.hed-core-primary")}
      `)}
  }
`;x.defaultProps={as:"div",colorToken:"colors.consumption.body.standard.subhed",typeIdentity:"typography.definitions.consumptionEditorial.subhed-aux-primary"};const E=i(a).withConfig({displayName:"ContentCardEmbedHedLink"})`
  ${f} ${x} & {
    :link {
      text-decoration: none;
    }

    :hover,
    :focus,
    :visited {
      text-decoration: underline;
    }

    ${l("isSideBySide",!0,n`
        ${c("typography.definitions.discovery.hed-core-primary")}
      `)}

    ${l("hasAlternateStyling",!0,n`
        ${({theme:e,shouldEnableGlobalStyling:t})=>g(e,"colors.consumption.body.standard.subhed","colors.consumption.body.standard.subhed",t?"global":"default")};
      `)}
  }
`;E.defaultProps={colorSecondaryLinkToken:"colors.consumption.body.standard.subhed",colorStaticLinkToken:"colors.consumption.body.standard.subhed",colorToken:"colors.consumption.body.standard.subhed",typeIdentity:"typography.definitions.consumptionEditorial.subhed-aux-primary"};const S=i.div.withConfig({displayName:"ContentCardEmbedDek"})`
  ${c("typography.definitions.consumptionEditorial.description-embed")}
  ${({theme:e})=>d(e,"color","colors.consumption.body.standard.body")};
  margin-bottom: ${m(2)};
`,T=i(s.Utility).withConfig({displayName:"ContentCardEmbedCta"})`
  margin-top: ${m(2)};
  text-align: center;

  ${l("isStacked",!0,"\n    width: auto;\n  ")}
`;e.exports={ContentCardEmbedWrapper:f,ContentCardEmbedImage:w,ContentCardEmbedImageLink:C,ContentCardEmbedInfo:v,ContentCardEmbedRubric:$,ContentCardEmbedRubricLink:k,ContentCardEmbedHed:x,ContentCardEmbedHedLink:E,ContentCardEmbedDek:S,ContentCardEmbedCta:T}},33412:(e,t,o)=>{const i=o(3442);t.A=(0,i.defineMessages)({articleButtonCta:{id:"ContentCardEmbed.articleButtonCta",defaultMessage:"View Story",description:"Call to action for article embeds",isConfigurable:!0},recipeButtonCta:{id:"ContentCardEmbed.recipeButtonCta",defaultMessage:"View Recipe",description:"Call to action for recipe embeds",isConfigurable:!0}})},90854:(e,t,o)=>{const{asVariation:i}=o(81372),n=o(69712),a=o(55990);n.Stacked=i(n,"Stacked",{layout:"stacked"}),n.SideBySide=i(n,"SideBySide",{layout:"side-by-side"}),n.ExternalLink=i(a,"ExternalLink",{layout:"inline"},{isExternal:!1}),n.ExternalLinkLarge=i(a,"ExternalLinkLarge",{layout:"large"},{isExternal:!1}),e.exports=n},16890:(e,t,o)=>{const i=o(5556),n=o(96540),{useIntl:a}=o(3442),r=o(49339).A,{googleAnalytics:s}=o(90090),l=o(73730),d=o(48286),{trackComponent:c}=o(92716),{ContentPromoEmbedWrapper:m,ContentPromoEmbedResponsiveAsset:p,ContentPromoEmbedTextContainerWrapper:u,ContentPromoEmbedTextWrapper:g,ContentPromoEmbedHedWrapper:h,ContentPromoEmbedItemsCount:b,ContentPromoEmbedBylines:y,ContentPromoEmbedCtaWrapper:f}=o(63665),w=({analyticsEvent:e,btnStyle:t,buttonVariation:o,contentType:i,contributors:w,dangerousHed:C,defaultButtonText:v,galleryButtonText:$,hasMobilePadding:k,itemType:x,maxHedLines:E,slides:S,target:T,tout:N,url:I})=>{n.useEffect((()=>{c("ContentPromoEmbed")}),[]);const{formatMessage:B}=a(),P=l[o],L="gallery"===i?$||B(r.galleryButtonText):v||B(r.defaultButtonText);return n.createElement(m,{"data-testid":"contentPromoEmbedWrapper",target:T,hasMobilePadding:k,href:I,onClick:()=>{e&&s.emitGoogleTrackingEvent(e,{"gtm.elementUrl":I})}},n.createElement(p,{"data-testid":"contentPromoEmbedResponsiveAsset",altText:N.altText,contentType:N.contentType,segmentedSources:N.segmentedSources,sources:N.sources}),n.createElement(u,{className:"content-promo-embed__text-container grid grid-margins"},n.createElement(g,null,C&&n.createElement(d,{lines:E},n.createElement(h,{dangerouslySetInnerHTML:{__html:C}})),"gallery"===i&&!!S?.length&&n.createElement(b,{count:S.length,itemType:x}),w&&n.createElement(y,{"data-testid":"contentPromoEmbedByline",bylineVariation:"Inverted",contributors:w,shouldLink:!1}),n.createElement(f,null,n.createElement(P,{inputKind:"text",label:L,btnStyle:t})))))};w.displayName="ContentPromoEmbed",w.defaultProps={btnStyle:"filled",buttonVariation:"UtilityInverted",hasMobilePadding:!1,itemType:"slide",maxHedLines:3};const C=i.shape({height:i.number,width:i.number,url:i.string.isRequired});w.propTypes={analyticsEvent:i.string,btnStyle:i.string,buttonVariation:i.string,contentType:i.string,contributors:i.object,dangerousHed:i.string,defaultButtonText:i.string,galleryButtonText:i.string,hasMobilePadding:i.bool,itemType:i.string,maxHedLines:i.number,slides:i.array,target:i.string,tout:i.shape({altText:i.string,contentType:i.string,segmentedSources:i.shape({sm:i.arrayOf(C),lg:i.arrayOf(C)}),sources:i.object}).isRequired,url:i.string.isRequired},e.exports=w},86447:(e,t,o)=>{const{asConfiguredComponent:i}=o(12892),n=o(16890);e.exports=i(n,"ContentPromoEmbed")},63665:(e,t,o)=>{const{default:i,css:n}=o(75999),a=o(52540),r=o(78372),s=o(73275),{ResponsiveClipPlayPauseButton:l}=o(91783),{ItemsCountIcon:d,ItemsCountContent:c}=o(8544),{universalGridCore:m}=o(89085),{applyGridSpacing:p}=o(1123),{BaseLink:u,BaseText:g}=o(76955),{calculateSpacing:h,getColorStyles:b,getTypographyStyles:y}=o(26865),{BREAKPOINTS:f}=o(96472),w=i(l).withConfig({displayName:"ContentPromoEmbedResponsiveClip"})`
  z-index: 10;
  border-width: 1px;
  border-style: solid;
  ${({theme:e})=>b(e,"border-color","colors.interactive.base.white")};
  background-color: transparent;
`,C=i(s).withConfig({displayName:"ContentPromoEmbedResponsiveAsset"})`
  &::after {
    position: absolute;
    bottom: 0;
    left: 0;
    transition: opacity 0.3s;
    opacity: 1;
    background: linear-gradient(to top, #000, transparent 65%);
    width: 100%;
    height: 100%;
    content: '';
  }

  picture,
  img {
    width: 100%;
  }
`,v=i(u).withConfig({displayName:"ContentPromoEmbedWrapper"})`
  display: block;
  position: relative;

  &:hover {
    ${C}::after {
      opacity: 0.7;
    }
  }

  @media (min-width: ${f.md}) {
    margin-bottom: ${h(2)};
  }
  ${({hasMobilePadding:e})=>e&&n`
        @media (min-width: ${f.sm}) {
          margin-bottom: ${h(2)};
        }
      `}

  ${w}
`,$=i.div.withConfig({displayName:"ContentPromoEmbedTextContainerWrapper"})`
  &.grid {
    ${m()}
  }

  &.grid.grid-margins {
    ${p("padding")}
  }
  position: absolute;
  bottom: ${h(4)};
  left: 0;
  align-items: flex-end;
  width: 100%;
  height: auto;

  @media (min-width: ${f.md}) {
    bottom: ${h(6)};
  }
`,k=i.div.withConfig({displayName:"ContentPromoEmbedTextWrapper"})`
  display: flex;
  grid-column: 1 / -1;
  flex-direction: column;
  align-items: center;
  justify-content: flex-end;
  width: 100%;
  height: auto;

  @media (min-width: ${f.md}) {
    grid-column: 3 / span 8;
  }
`,x=i(g).withConfig({displayName:"ContentPromoEmbedHedWrapper"})`
  && {
    margin: 0;

    text-align: center;
    ${({theme:e})=>b(e,"color","colors.interactive.base.white")};
  }
`;x.defaultProps={as:"div",typeIdentity:"typography.definitions.discovery.hed-core-primary"};const E=i(a).withConfig({displayName:"ContentPromoEmbedBylines"})`
  margin-top: ${h(1)};
`,S=i(r).withConfig({displayName:"ContentPromoEmbedItemsCount"})`
  display: flex;
  align-items: center;
  justify-content: center;
  margin-top: ${h(1)};
  height: 35px;
  & + ${E} {
    margin-top: 0;
  }

  ${d} {
    margin-right: 0;
    height: auto;
  }

  .icon-gallery {
    width: 35px;
    height: 35px;

    path {
      ${({theme:e})=>b(e,"fill","colors.interactive.base.white")};
    }
  }

  ${c} {
    ${({theme:e})=>y(e,"typography.definitions.globalEditorial.accreditation-core")}
    ${({theme:e})=>b(e,"color","colors.interactive.base.white")};

    &:hover {
      text-decoration: none;
      ${({theme:e})=>b(e,"color","colors.interactive.base.white")};
    }
  }
`;S.defaultProps={colorToken:"colors.interactive.base.white",typeIdentity:"typography.definitions.globalEditorial.accreditation-core"};const T=i.div.withConfig({displayName:"ContentPromoEmbedCtaWrapper"})`
  margin-top: ${h(3)};
`;e.exports={ContentPromoEmbedWrapper:v,ContentPromoEmbedResponsiveAsset:C,ContentPromoEmbedTextContainerWrapper:$,ContentPromoEmbedTextWrapper:k,ContentPromoEmbedItemsCount:S,ContentPromoEmbedBylines:E,ContentPromoEmbedHedWrapper:x,ContentPromoEmbedCtaWrapper:T}},49339:(e,t,o)=>{const i=o(3442);t.A=(0,i.defineMessages)({defaultButtonText:{id:"ContentPromoEmbed.DefaultButtonText",defaultMessage:"Read More",description:"ContentPromoEmbed component default button text",isConfigurable:!0},galleryButtonText:{id:"ContentPromoEmbed.GalleryButtonText",defaultMessage:"View Slideshow",description:"ContentPromoEmbed component gallery button text",isConfigurable:!0}})},10807:(e,t,o)=>{const i=o(5556),n=o(32485),a=o(96540),{useState:r}=o(96540),{useIntl:s}=o(3442),{googleAnalytics:l}=o(90090),d=o(60549).A,c=o(84050),m=o(87241),{ContentsListWrapper:p,ContentWrapper:u,ContentsListHeading:g,ContentListHed:h,ContentsListRubric:b,ContentsListItems:y,ContentsListDek:f,ButtonUtility:w}=o(97091),C=e=>{l.emitGoogleTrackingEvent(e)},v=({className:e,items:t,contentsListTitle:o,onClickHandler:i,theme:l})=>{const[v,$]=r(!1),k="featured"===l;window.dataLayer&&window.dataLayer.push({event:"table-of-content-events"});const x=t&&t.map((e=>{const{rubric:t,dangerousHed:o,dangerousDek:n,id:r,url:s}=e;return a.createElement(u,{"data-testid":"ContentWrapper",visible:v,key:r,href:s,isFeatured:k,onClick:()=>{var e;e=o,i&&i(),C(`table-of-contents-${e}`)}},t&&a.createElement(b,{"data-testid":"ContentsListRubric",isFeatured:k},t),o&&a.createElement(h,{"data-testid":"ContentListHed",isFeatured:k,dangerouslySetInnerHTML:{__html:o}}),n&&a.createElement(f,{"data-testid":"ContentsListDek",isFeatured:k,dangerouslySetInnerHTML:{__html:n}}))})),{formatMessage:E}=s(),S=o||E(d.contentsListTitle);return Array.isArray(t)&&t.length?a.createElement(p,{"data-testid":"ContentsListWrapper"},a.createElement(g,{"data-testid":"ContentsListHeading",isFeatured:k,visible:v,onClick:()=>{$(!v),C(v?"table-of-contents-collapse":"table-of-contents-expanded")}},S,a.createElement(w,{role:"button",ButtonIcon:v?m:c,isIconButton:!0,label:"ExpandCollapseIcon"})),a.createElement(y,{visible:v,className:n({"contents-list-items--is-not-visible":!v},{"contents-list-items--is-visible":v},e)},x)):null};v.displayName="ContentsList",v.defaultProps={contentsListTitle:"Table of contents",items:[]},v.propTypes={className:i.string,contentsListTitle:i.string,items:i.arrayOf(i.shape({rubric:i.string.isRequired,dangerousHed:i.string.isRequired,dangerousDek:i.string})),onClickHandler:i.func,theme:i.string},e.exports=v},96921:(e,t,o)=>{const{asConfiguredComponent:i}=o(12892),n=o(10807);e.exports=i(n,"ContentsList")},97091:(e,t,o)=>{const{default:i}=o(75999),{BREAKPOINTS:n}=o(96472),{getTypographyStyles:a,calculateSpacing:r,getColorToken:s,maxScreen:l,minScreen:d}=o(26865),c=o(73730),{ButtonIcon:m}=o(18974),p=i.div.withConfig({displayName:"ContentsListWrapper"})`
  margin: auto;
  margin-bottom: ${r(4)};
  width: 100%;
  ${l(n.md)} {
    margin-bottom: ${r(4)};
    border-bottom: 1px solid
      ${s("colors.discovery.body.white.divider")};
  }

  a:not(.button):link,
  a:not(.button):visited {
    text-decoration: none;

    &:focus {
      text-decoration: underline;
    }
  }
`,u=i.a.withConfig({displayName:"ContentsWrapper"})`
  display: inline-block;
  transition: opacity 0.3s linear, all 0.3s linear;
  visibility: ${e=>e.visible?"visible":"hidden"};
  opacity: ${e=>e.visible?1:0};
  border-bottom: 1px solid;
  cursor: pointer;
  width: 100%;
  text-decoration: none;
  ${l(n.md)} {
    &:last-child {
      border: none;
      padding-bottom: ${r(4)};
    }
  }
  ${({isFeatured:e,theme:t})=>e&&`\n      border-bottom: 1px solid ${s(t,"colors.discovery.body.white.divider")};;\n    `};
`,g=i.div.withConfig({displayName:"ContentsListItems"})`
  transform: scaleY(0);
  transform-origin: top;
  transition: transform 0.5s ease;

  &.contents-list-items--is-visible {
    transform: scaleY(1);
    overflow: hidden;
  }

  &.contents-list-items--is-not-visible {
    && {
      max-height: 0;
    }
  }
`,h=i.div.withConfig({displayName:"ContentsListHeading"})`
  ${({theme:e})=>a(e,"typography.definitions.consumptionEditorial.subhed-aux-secondary")};
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid;
  cursor: pointer;
  padding: ${r(1.5)} 0;

  ${l(n.md)} {
    margin: 0;
    border-bottom: 0 solid;
    padding: ${r(1.5)} 0;
    ${e=>e.visible&&`padding-bottom: ${r(4)};\n      `};
  }
  ${e=>e.visible&&`border-bottom: ${r(0)}; \n     padding-bottom: ${r(4)};\n    `};

  user-select: none;
  ${({isFeatured:e,theme:t})=>e&&` \n      border-bottom: 1px solid\n      ${s(t,"colors.discovery.body.white.divider")};\n      text-transform: uppercase;\n      line-height: 22px;\n      letter-spacing: 1.8px;\n      font-size: 12px;\n      font-weight: 600;\n    `};
`,b=i.div.withConfig({displayName:"ContentsListRubric"})`
  ${({theme:e})=>a(e,"typography.definitions.globalEditorial.context-primary")};
  margin-top: ${r(2)};
  margin-bottom: ${r(.5)};

  ${({isFeatured:e})=>e&&"\n      font-weight: 600;\n      letter-spacing: 1.8px;\n    "};
`,y=i.div.withConfig({displayName:"ContentsListHed"})`
  ${({theme:e})=>a(e,"typography.definitions.discovery.hed-core-primary")};
  margin-bottom: ${r(.5)};

  ${({isFeatured:e,theme:t})=>e&&`\n      ${a(t,"typography.definitions.discovery.page-hed-section")}\n      line-height: ${r(4)};\n      letter-spacing: 0;\n      font-size: 22px;\n      font-weight: 300;\n      ${d(n.md)} {\n        line-height: ${r(4)};\n        font-size: 22px;\n      }\n    `};
`,f=i.div.withConfig({displayName:"ContentsListDek"})`
  ${({theme:e})=>a(e,"typography.definitions.consumptionEditorial.subhed-aux-secondary")};
  margin-bottom: ${r(2)};

  ${e=>e&&"\n      line-height: 18px;\n      font-size: 14px;\n      font-weight: 550;\n    "};
`,w=i(c.Utility).withConfig({displayName:"ButtonUtility"})`
  ${({theme:e})=>s(e,"colors.interactive.base.black")};
  margin-right: 8px;
  border: 0;
  background-color: transparent;
  cursor: pointer;
  padding: 0;
  width: 16px;
  min-width: 16px;
  height: 2px;

  ${m} {
    transform: scale(0.5);
    stroke: black;
    stroke-width: 2;
  }

  &:hover,
  &:focus {
    border-width: 0;
    background-color: transparent;
  }
`;e.exports={ContentsListWrapper:p,ContentWrapper:u,ContentsListItems:g,ContentsListHeading:h,ContentsListRubric:b,ContentListHed:y,ContentsListDek:f,ButtonUtility:w}},60549:(e,t,o)=>{const i=o(3442);t.A=(0,i.defineMessages)({contentsListTitle:{id:"ContentsList.contentsListTitle",defaultMessage:"Table of Contents",description:"Heading for contents list",isConfigurable:!0}})},24539:(e,t,o)=>{const i=o(5556),n=o(96540),a=o(73275),{trackComponent:r}=o(92716),{ContributorEmbedWrapper:s,ContributorEmbedResponsiveAsset:l,ContributorEmbedName:d,ContributorEmbedSocialLine:c,ContributorEmbedTitle:m,ContributorEmbedSocialIcons:p}=o(16507),u=({dangerousBio:e,name:t,photo:o,socialMedia:i,title:a})=>{if(n.useEffect((()=>{r("ContributorEmbed")}),[]),!e)return null;const u={links:i};return n.createElement(s,null,o&&n.createElement(l,{...o}),n.createElement(d,null,t),n.createElement(c,null,a&&n.createElement(m,null,a),i&&n.createElement(p,{...u})),n.createElement("div",{dangerouslySetInnerHTML:{__html:e}}))};u.propTypes={dangerousBio:i.string,name:i.string,photo:i.shape(a.propTypes),socialMedia:i.arrayOf(i.shape({label:i.string,network:i.string})),title:i.string},e.exports=u},92561:(e,t,o)=>{e.exports=o(24539)},16507:(e,t,o)=>{const{default:i}=o(75999),{BaseText:n}=o(76955),{calculateSpacing:a,getTypographyStyles:r}=o(26865),{roundImageBase:s}=o(52027),{BREAKPOINTS:l}=o(96472),d=o(73275),c=o(35676),{SocialIconExternalLink:m,SocialIconsListItem:p,SocialIconsList:u}=o(51e3),{ResponsiveImageContainer:g}=o(7228),h=i.div.withConfig({displayName:"ContributorEmbedWrapper"})``,b=i(d).withConfig({displayName:"ContributorEmbedResponsiveAsset"})`
  display: block;
  max-width: 70px;

  @media (min-width: ${l.lg}) {
    max-width: 80px;
  }

  ${g} {
    ${s("100%","70px","70px")}
  }

  @media (min-width: ${l.lg}) {
    ${g} {
      ${s("100%","80px","80px")}
    }
  }
`,y=i.h3.withConfig({displayName:"ContributorEmbedName"})`
  && {
    margin: ${a(2)} 0 ${a(1)};
    padding: 0;
    ${({theme:e})=>r(e,"typography.definitions.discovery.subhed-section-tertiary")}
  }
`,f=i.div.withConfig({displayName:"ContributorEmbedSocialLine"})`
  display: flex;
  align-items: center;
  justify-content: flex-start;
  margin-bottom: ${a(1)};

  &:empty {
    display: none; /* 1 */
  }
`,w=i(n).withConfig({displayName:"ContributorEmbedTitle"})``;w.defaultProps={colorToken:"colors.consumption.body.standard.body-deemphasized",typeIdentity:"typography.definitions.globalEditorial.context-tertiary"};const C=i(c.Standard).withConfig({displayName:"ContributorEmbedSocialIcons"})`
  ${w} + & {
    margin-left: ${a(2)};
  }

  ${m} {
    width: ${a(4)};
    height: ${a(4)};
  }

  ${p} {
    margin: 0;
    padding: 0;
  }

  ${u} {
    margin: 0;
  }
`;e.exports={ContributorEmbedWrapper:h,ContributorEmbedResponsiveAsset:b,ContributorEmbedName:y,ContributorEmbedSocialLine:f,ContributorEmbedTitle:w,ContributorEmbedSocialIcons:C}},13314:(e,t,o)=>{const i=o(32485),n=o(96540),a=o(5556),{useIntl:r}=o(3442),{connector:s}=o(57744),{ContributorsWrapper:l,ContributorsStaff:d}=o(63750),c=o(65920),m=o(46704).A,{trackComponent:p}=o(92716),u=({brandName:e,className:t,contributors:o,maxContributors:a,dividerColor:s,shouldHideBottomLine:u})=>{n.useEffect((()=>{p("Contributors")}),[]);const{formatMessage:g}=r();return o&&o.length?n.createElement(l,{className:i("contributors",t),dividerColor:s,shouldHideBottomLine:u,"data-testid":"Contributors"},o.length>a?n.createElement(d,null,g(m.authorPreamble,{brandName:e})):o.map(((e,t)=>n.createElement(c,{...e,key:t,dividerColor:s})))):null};u.propTypes={brandName:a.string,className:a.string,contributors:a.arrayOf(a.shape(c.propTypes)),dividerColor:a.string,maxContributors:a.number,shouldHideBottomLine:a.bool},u.defaultProps={maxContributors:2,shouldHideBottomLine:!1},u.displayName="Contributors",e.exports=s(u,{keysToPluck:["brandName"]})},1802:(e,t,o)=>{const{asConfiguredComponent:i}=o(12892),n=o(13314);e.exports=i(n,"Contributors")},63750:(e,t,o)=>{const i=o(75999).default,{getTypographyStyles:n,getColorStyles:a,calculateSpacing:r}=o(26865),{applyCustomDividerColor:s}=o(1123),l=i.div.withConfig({displayName:"ContributorsWrapper"})`
  ${({theme:e})=>n(e,"typography.definitions.consumptionEditorial.description-embed")}
  border-width: 1px 0;
  border-style: solid;
  ${({dividerColor:e,theme:t})=>e?`${s(e)};`:`${a(t,"border-color","colors.consumption.body.standard.divider")};`}

  &:empty {
    border: none;
  }

  ${({shouldHideBottomLine:e})=>e&&"border-bottom: none;"}
`,d=i.div.withConfig({displayName:"ContributorsStaff"})`
  padding: ${r(4)} 0;
`;e.exports={ContributorsWrapper:l,ContributorsStaff:d}},46704:(e,t,o)=>{const i=o(3442);t.A=(0,i.defineMessages)({authorPreamble:{id:"Contributors.AuthorPreamble",defaultMessage:"Written by {brandName} Staff",description:"Contributors component author preamble"}})},32276:(e,t,o)=>{const i=o(5556),n=o(96540),{useIntl:a}=o(3442),r=o(22509),{connectDomain:s}=o(57744),l=s("user"),{sizesFullName:d}=o(99906),{trackComponent:c}=o(92716),{CrosswordEmbedWrapper:m,CrosswordEmbedInfoWrapper:p,CrosswordEmbedInvisibleDivWrapper:u,CrosswordEmbedContentIframe:g}=o(72892),h=o(78966).A,b=({className:e,signInMessage:t,title:o,url:i,user:s})=>{n.useEffect((()=>{c("CrosswordEmbed")}),[]);const{formatMessage:l}=a(),b=n.useRef(),[y,f]=n.useState(null),{large:w}=d,[C,v]=n.useState(i),$=t||l(h.signInMessage,{portal:"New&nbspYorker",emTag:e=>`<em>${e.join("")}</em>`}),[k,x]=n.useState(!0),{isAuthenticated:E}=s;n.useEffect((()=>{E&&x(!1)}),[E]),n.useEffect((()=>{const e=e=>{if((/(http(s?)):\/\/cdn3.amuselabs.com/.test(e.origin)||i.startsWith(e.origin))&&"string"==typeof e.data){const t=JSON.parse(e.data),{frameHeight:o,playId:i,gridOffset:n}=t;if(i){const e=`${window.location.protocol}//${window.location.host}${window.location.pathname}?playId=${i}`;window.history.replaceState({path:e},window.title,e)}o&&(b.current.style.height=`${o}px`),void 0!==n&&window.scrollTo(0,b.current.getBoundingClientRect().top+window.pageYOffset-70)}},t=window.location.search.substr(1).split("&").find((e=>e.startsWith("playId"))),o=t&&t.split("=")[1];return f(i),s.amguuid&&(f(`${i}&uid=${s.amguuid}`),v(`${i}&uid=${s.amguuid}`)),o&&(f(`${i}&playId=${o}`),v(`${i}&playId=${o}`)),window.addEventListener("message",e),()=>{window.removeEventListener("message",e)}}),[i,s]);const S=n.useCallback((()=>{r.doDisplayModal({closeButtonCallback:()=>{x(!1)},dangerousDek:$,redirectURL:document.location.href,type:"crosswords",analyticsType:"crossword"})}),[$]);return n.createElement(m,{"data-testid":"CrosswordEmbedWrapper",breakpoint:w,className:e},n.createElement(p,{dangerouslySetInnerHTML:{__html:`<iframe id="crossword" title="Blank iframe" src="about:blank" data-src="${C}"></iframe>`},"data-testid":"CrosswordEmbedInfoWrapper"}),k&&n.createElement(u,{"data-testid":"CrosswordEmbedInvisibleDivWrapper","aria-hidden":"true",onClick:S,onKeyPress:S}),n.createElement(g,{"data-testid":"CrosswordEmbedContentIframe",breakpoint:w,ref:b,title:o||l(h.title),src:y}))};b.propTypes={className:i.string,signInMessage:i.string,title:i.string,url:i.string.isRequired,user:i.object},b.displayName="CrosswordEmbed",e.exports=l(b)},87608:(e,t,o)=>{e.exports=o(32276)},72892:(e,t,o)=>{const i=o(75999).default,{maxThresholds:n}=o(99906),a=i.div.withConfig({displayName:"CrosswordEmbedWrapper"})`
  transform: translateX(-50%);
  margin-left: 50%;
  width: 100vw;
  -webkit-overflow-scrolling: touch;

  @media (min-width: ${({breakpoint:e})=>n[e]}px) {
    transform: none;
    margin-left: 0;
    width: 100%;
  }
`,r=i.div.withConfig({displayName:"CrosswordEmbedInfoWrapper"})`
  display: none;
`,s=i.div.withConfig({displayName:"CrosswordEmbedInvisibleDivWrapper"})`
  position: absolute;
  left: 0;
  opacity: 0;
  width: 100%;
  height: 100vh;
`,l=i.iframe.withConfig({displayName:"CrosswordEmbedContentIframe"})`
  border: none;
  width: 100%;
  height: 520px;
  overflow: hidden;

  @media (min-width: ${({breakpoint:e})=>n[e]}px) {
    height: 730px;
  }

  @media print {
    display: inline;
  }
`;a.displayName="CrosswordEmbedWrapper",r.displayName="CrosswordEmbedInfoWrapper",s.displayName="CrosswordEmbedInvisibleDivWrapper",l.displayName="CrosswordEmbedContentIframe",e.exports={CrosswordEmbedWrapper:a,CrosswordEmbedInfoWrapper:r,CrosswordEmbedInvisibleDivWrapper:s,CrosswordEmbedContentIframe:l}},78966:(e,t,o)=>{const i=o(3442);t.A=(0,i.defineMessages)({title:{id:"CrosswordEmbed.Title",defaultMessage:"Embedded Crossword",description:"Title for crossword embed",isConfigurable:!0},signInMessage:{id:"CrosswordEmbed.SignInMessage",defaultMessage:"To save your progress, sign in to your <emTag>{portal}</emTag> account.",description:"Sign in message",isConfigurable:!0}})},73723:(e,t,o)=>{const i=o(5556),n=o(96540),{useState:a,useEffect:r,useCallback:s}=o(96540),{useIntl:l}=o(3442),d=o(73275),c=o(30616),{getformatedDate:m,isOutdated:p,calculateTime:u}=o(29228),g=o(72422).A,h=o(73725).A,{componentTracking:b}=o(90090),{trackComponent:y}=o(92716),f=o(43892),w=o(42170),{EventBannerWrapper:C,EventBannerGrid:v,EventBannerDek:$,Logo:k,EventBannerLogoWrapper:x,EventBannerLogoContainer:E,EventBannerCloseButton:S}=o(23211),T=({bannerExpiryTimeStamp:e,bannerStartTimeStamp:t,className:o,eventBannerTags:i,eventTimeStamp:d,logo:T,logoBaseUrl:N,pageTags:I,timeZone:B,timeFormat:P,hasHiddenEventTimestamp:L,hasLowerCaseText:A,showButtonAndLogoOnTimeUp:H,shouldEnableBundleComponentAnalytics:M,shouldShowCloseButton:R,shouldHideCloseButtonDuringEvent:D,timeUpMessage:_,sponsorLogo:O,sponsorBaseUrl:F,notifyButton:W,trackingNamespace:U,url:G,timeUpUrl:V,locale:j})=>{n.useEffect((()=>{y("EventBanner")}),[]);const{formatMessage:z}=l(),[q,K]=a(),[Y,J]=a(),[X,Q]=a(!1),[Z,ee]=a("00"),[te,oe]=a("00"),[ie,ne]=a("00"),[ae,re]=a("00"),se=s((e=>{if(e>0){J(!1);const{days:t,hours:o,mins:i,secs:n}=u(e);ee(t),oe(o),ne(i),re(n)}else J(!0);return{days:Z,hours:te,minutes:ie,seconds:ae}}),[Z,te,ie,ae]);r((()=>{const{duration:e,time:t}=m(d,j,B,P);K(t);const o=setTimeout((()=>{se(e)}),1e3);return()=>clearTimeout(o)}),[d,j,P,B,se,q]);const le=Y&&V?V:G,de=(!Y||!D)&&R,ce=e=>e&&M?b.addDataSectionTitleAttribute(M,e):{},me=ce(U);return!e||void 0===Y||X||i?.length&&!I.split("|").some((e=>i.includes(e)))||p(t,e)?null:n.createElement(C,null,n.createElement(S,{ButtonIcon:c,onClickHandler:()=>{Q(!0)},role:"button",label:z(h.closeBanner),"aria-expanded":c,shouldEnableBundleComponentAnalytics:M,trackingNamespace:`${U} close`,shouldShowCloseButton:de,isIconButton:!0}),n.createElement(v,{className:o,isEventHappening:Y,showButtonAndLogoOnTimeUp:H},n.createElement(E,{...me},n.createElement(x,{isNotClickable:!N?.length,href:N,isEventHappening:Y,showButtonAndLogoOnTimeUp:H,onClick:()=>{return e={action:U,label:""},void(window.dataLayer&&e&&window.dataLayer.push({event:e.action,eventCategory:"click tracking",eventAction:e.action,eventLabel:e.label}));var e}},n.createElement(k,{...T})),!Y&&!L&&n.createElement($,null,q)),Y?n.createElement(f,{getTrackingAttributes:ce,hasLowerCaseText:A,isEventHappening:Y,showButtonAndLogoOnTimeUp:H,timeUpMessage:_,trackingNamespace:U,urlData:le}):n.createElement(g,{eventDate:d,hasLowerCaseText:A,days:Z,hours:te,minutes:ie,seconds:ae}),n.createElement(n.Fragment,null,n.createElement(w,{formatMessage:z,getTrackingAttributes:ce,hasLowerCaseText:A,hasHiddenEventTimestamp:L,isEventHappening:Y,notifyButton:W,showButtonAndLogoOnTimeUp:H,shouldEnableBundleComponentAnalytics:M,sponsorLogo:O,sponsorBaseUrl:F,trackingNamespace:U,urlData:le}))))};T.defaultProps={eventBannerTags:[],hasHiddenEventTimestamp:!1,hasLowerCaseText:!0,logoBaseUrl:"/",shouldHideCloseButtonDuringEvent:!1,shouldShowCloseButton:!1,showButtonAndLogoOnTimeUp:!1},T.propTypes={bannerExpiryTimeStamp:i.number.isRequired,bannerStartTimeStamp:i.number,className:i.string,eventBannerTags:i.array,eventTimeStamp:i.number.isRequired,hasHiddenEventTimestamp:i.bool,hasLowerCaseText:i.bool,locale:i.string.isRequired,logo:i.shape(d.propTypes).isRequired,logoBaseUrl:i.string,notifyButton:i.shape({href:i.string,label:i.string}),pageTags:i.string,shouldEnableBundleComponentAnalytics:i.bool,shouldHideCloseButtonDuringEvent:i.bool,shouldShowCloseButton:i.bool,showButtonAndLogoOnTimeUp:i.bool,sponsorBaseUrl:i.string,sponsorLogo:i.shape(d.propTypes),timeFormat:i.string,timeUpMessage:i.string.isRequired,timeUpUrl:i.object,timeZone:i.string.isRequired,trackingNamespace:i.string,url:i.object.isRequired},T.displayName="EventBanner",e.exports=T},72422:(e,t,o)=>{const i=o(5556),n=o(96540),{useIntl:a}=o(3442),r=o(73725).A,{TimerContainer:s,TimerColon:l,UnitContainer:d,TimerValueContainer:c,EventCountdownTime:m}=o(23211),p=({eventDate:e,hasLowerCaseText:t,days:o,hours:i,minutes:p,seconds:u})=>{const{formatMessage:g}=a();return e?n.createElement(m,null,n.createElement(s,null,n.createElement(c,null,n.createElement("span",{className:"notranslate"},o)),n.createElement(d,{hasLowerCaseText:t},g(r.eventDays))),n.createElement(l,null,n.createElement("span",{className:"notranslate"},":")),n.createElement(s,null,n.createElement(c,null,n.createElement("span",{className:"notranslate"},i)),n.createElement(d,{hasLowerCaseText:t},g(r.eventHours))),n.createElement(l,null,n.createElement("span",{className:"notranslate"},":")),n.createElement(s,null,n.createElement(c,null,n.createElement("span",{className:"notranslate"},p)),n.createElement(d,{hasLowerCaseText:t},g(r.eventMinutes))),n.createElement(l,null,n.createElement("span",{className:"notranslate"},":")),n.createElement(s,null,n.createElement(c,null,n.createElement("span",{className:"notranslate"},u)),n.createElement(d,{hasLowerCaseText:t},g(r.eventSeconds)))):null};p.propTypes={days:i.string,eventDate:i.number.isRequired,hasLowerCaseText:i.bool,hours:i.string,minutes:i.string,seconds:i.string},t.A=p},8999:(e,t,o)=>{const i=o(5556),n=o(96540),{EventBannerNotifyButton:a}=o(23211),r=({isEventHappening:e,notifyButton:t,onClickHandler:o,showButtonAndLogoOnTimeUp:i,shouldEnableBundleComponentAnalytics:r,trackingNamespace:s})=>e&&!i?null:n.createElement(a,{shouldEnableBundleComponentAnalytics:r,trackingNamespace:`${s} Notify`,inputKind:"link",btnStyle:"filled",target:"_blank","aria-label":"Opens in a new window",isEventHappening:e,showButtonAndLogoOnTimeUp:i,...t,onClickHandler:o});r.propTypes={isEventHappening:i.bool,notifyButton:i.shape({href:i.string,label:i.string}),onClickHandler:i.func,shouldEnableBundleComponentAnalytics:i.bool,showButtonAndLogoOnTimeUp:i.bool,trackingNamespace:i.string},r.displayName="NotifyCTA",e.exports=r},43892:(e,t,o)=>{const i=o(5556),n=o(96540),{PostTimerWrapper:a,PostTimerMessage:r,EventLink:s}=o(23211),l=({getTrackingAttributes:e,hasLowerCaseText:t,isEventHappening:o,showButtonAndLogoOnTimeUp:i,timeUpMessage:l,trackingNamespace:d,urlData:c})=>{const m=e(`${d} post Timer Message`);return n.createElement(a,{isEventHappening:o,showButtonAndLogoOnTimeUp:i},n.createElement(r,{dangerouslySetInnerHTML:{__html:l},isEventHappening:o,showButtonAndLogoOnTimeUp:i}),n.createElement(s,{hasLowerCaseText:t,href:c.href,...m,isEventHappening:o},c.text))};l.propTypes={getTrackingAttributes:i.func,hasLowerCaseText:i.bool,isEventHappening:i.bool,showButtonAndLogoOnTimeUp:i.bool,timeUpMessage:i.string,trackingNamespace:i.string,urlData:i.object,watchLiveOnLabel:i.func},l.displayName="PostCountdownComponent",e.exports=l},78907:(e,t,o)=>{const i=o(5556),n=o(96540),a=o(86157),r=o(73725).A,{EventSponsoredLogoWrapper:s,Logo:l}=o(23211),d=({sponsorLogo:e,sponsorBaseUrl:t,formatMessage:o})=>{if(!e)return null;const i={};return t&&(i.href=t,i.as="a"),n.createElement(n.Fragment,null,o(r.sponsorPreamble),n.createElement(s,{...i},n.createElement(l,{...e})))};d.propTypes={formatMessage:i.func,sponsorBaseUrl:i.string,sponsorLogo:i.shape(a.propTypes)},d.displayName="SponsorLogo",e.exports=d},42170:(e,t,o)=>{const i=o(5556),n=o(96540),a=o(8999),r=o(78907),{EventLink:s,EventSponsor:l}=o(23211),d=({formatMessage:e,getTrackingAttributes:t,hasLowerCaseText:o,hasHiddenEventTimestamp:i,isEventHappening:d,notifyButton:c,showButtonAndLogoOnTimeUp:m,shouldEnableBundleComponentAnalytics:p,sponsorLogo:u,sponsorBaseUrl:g,trackingNamespace:h,urlData:b})=>{const y=t(`${h} Sponsored`),f=e=>{window.dataLayer&&e&&window.dataLayer.push({event:e.action,eventCategory:"click tracking",eventAction:e.action,eventLabel:e.label})};return n.createElement(l,{isEventHappening:d,showButtonAndLogoOnTimeUp:m},(!d||d&&m)&&c?n.createElement(a,{isEventHappening:d,notifyButton:c,showButtonAndLogoOnTimeUp:m,shouldEnableBundleComponentAnalytics:p,trackingNamespace:h,onClickHandler:()=>{f({action:`${h} Notify`,label:"Notify Me"})}}):n.createElement(r,{sponsorLogo:u,sponsorBaseUrl:g,formatMessage:e}),(!d&&!i||d&&!m)&&n.createElement(s,{hasLowerCaseText:o,href:b.href,...y,showButtonAndLogoOnTimeUp:m,isEventHappening:d,onClick:()=>f({action:`${h} Sponsored`,label:b.text})},b.text))};d.propTypes={formatMessage:i.func,getTrackingAttributes:i.func,hasHiddenEventTimestamp:i.bool,hasLowerCaseText:i.bool,isEventHappening:i.bool,notifyButton:i.shape({href:i.string,label:i.string}),shouldEnableBundleComponentAnalytics:i.bool,showButtonAndLogoOnTimeUp:i.bool,sponsorBaseUrl:i.string,sponsorLogo:i.object,trackingNamespace:i.string,urlData:i.object,watchLiveOnLabel:i.func},d.displayName="SponsoredComponent",e.exports=d},36897:(e,t,o)=>{const{asConfiguredComponent:i}=o(12892),n=o(73723);e.exports=i(n,"EventBanner")},23211:(e,t,o)=>{const i=o(75999).default,n=o(86659),{GridItem:a}=o(40653),{BaseText:r,BaseWrap:s}=o(76955),l=o(73275),d=o(73730),{getColorStyles:c,calculateSpacing:m,getTypographyStyles:p,getColorToken:u}=o(26865),{BREAKPOINTS:g}=o(96472),h=i(d.Primary).withConfig({displayName:"EventBannerNotifyButton"})`
  margin: 0 auto ${m(2)};
  border: 0.125rem solid;
  ${({theme:e})=>u(e,"colors.interactive.base.white")};
  ${({isEventHappening:e,showButtonAndLogoOnTimeUp:t})=>e&&t&&"margin: auto;"};
  max-width: 185px;
  max-height: 3rem;
  text-transform: uppercase;
  @media (max-width: ${g.md}) {
    margin-bottom: ${({isEventHappening:e,showButtonAndLogoOnTimeUp:t})=>e&&t?"margin-bottom: 0;":`${m(1)};`};
    width: 100%;
  }

  &&:hover,
  &&:active {
    border-color: ${({theme:e})=>u(e,"colors.interactive.base.white")};
  }
`;h.defaultProps={colorToken:"colors.interactive.base.white",typeIdentity:"typography.definitions.utility.button-core"};const b=i.div.withConfig({displayName:"EventBannerWrapper"})`
  ${({theme:e})=>c(e,"background-color","colors.consumption.lead.inverted.background")};
`,y=i(l).withConfig({displayName:"Logo"})`
  margin: 0 auto;
  height: ${m(5)};

  picture {
    margin: 0;
    height: 100%;

    img {
      width: 156px;
      height: 40px;
    }
  }
`,f=i.div.withConfig({displayName:"EventBannerLogoContainer"})`
  display: flex;
  flex-direction: column;
  align-items: center;
`,w=i.a.withConfig({displayName:"EventBannerLogoWrapper"})`
  margin-bottom: ${m(2)};
  padding: 0;
  width: 9.75rem;
  height: 3rem;
  ${({isEventHappening:e})=>!e&&`\n    display: flex;\n    align-items: center;\n    @media (max-width: ${g.md}) {\n      margin-bottom: ${m(1)};\n    }\n  `}
  @media (min-width: ${g.md}) {
    ${({isEventHappening:e})=>e&&"\n      margin-bottom: 0;   \n      display: block;\n      align-self: center;\n    "}

    ${({isEventHappening:e,showButtonAndLogoOnTimeUp:t})=>e&&t&&`width:${m(28)};`}
  }
  ${({isNotClickable:e})=>e&&"cursor: auto"}
`,C=i(n.NoMargins).withConfig({displayName:"EventCountdownTime"})`
  && {
    @media (max-width: ${g.lg}) {
      grid-template-columns: repeat(3, 3.45rem 1.5rem) 3.45rem;
    }
    @media (max-width: ${g.md}) {
      grid-template-columns: repeat(3, 2fr 1rem) 2fr;
    }
    @media (max-width: ${g.sm}) {
      grid-template-columns: repeat(3, 3.5rem 1rem) 3.5rem;
    }
    grid-template-columns: repeat(3, 2fr 2rem) 2fr;
    align-items: center;
    text-align: center;
    --grid-gap: 0;
  }
  ${a} {
    height: 100%;
  }
  ${({theme:e})=>p(e,"typography.definitions.consumptionEditorial.display-medium")}
  ${({theme:e})=>c(e,"color","colors.consumption.lead.standard.context-texture")};
`,v=i(r).withConfig({displayName:"EventLink"})`
  && {
    ${({hasLowerCaseText:e})=>!e&&"text-transform: uppercase;"}
    line-height: 1rem;
  }
  align-self: center;
  text-decoration: none;
`;v.defaultProps={as:"a",colorToken:"colors.consumption.lead.inverted.context-tertiary",typeIdentity:"typography.definitions.globalEditorial.context-secondary"};const $=i(r).withConfig({displayName:"PostTimerMessage"})`
  text-align: start;
  ${({isEventHappening:e,showButtonAndLogoOnTimeUp:t})=>e&&t&&"display: block;"};
  ${({isEventHappening:e,showButtonAndLogoOnTimeUp:t})=>e&&!t&&"display: none;"};

  @media (min-width: ${g.md}) {
    text-align: center;

    && {
      ${({isEventHappening:e})=>e&&"display: block;"};
    }
  }

  && {
    ${({theme:e})=>c(e,"color","colors.consumption.lead.inverted.heading")};
    ${({theme:e})=>p(e,"typography.definitions.discovery.hed-bulletin-primary")}
  }
`,k=i.div.withConfig({displayName:"PostTimerWrapper"})`
  ${v} {
    display: ${({isEventHappening:e})=>e?"inline":"none"};
    ${({isEventHappening:e})=>e?`padding-top:${m(.5)}`:""};
  }

  @media (min-width: ${g.md}) {
    ${v} {
      display: none;
    }
  }
  ${v} {
    ${({showButtonAndLogoOnTimeUp:e,isEventHappening:t})=>e&&t?"display:none":""}
  }
`,x=i(n.ThreeUp).withConfig({displayName:"EventBannerGrid"})`
  && {
    row-gap: 0;
    padding-top: ${m(2)};
    padding-bottom: ${m(2)};

    @media (min-width: ${g.md}) {
      padding: 1.5rem 1rem 1.25rem;
    }
  }
  > ${a}:first-child {
    grid-column: 1 / span 4;
    margin-bottom: ${m(2)};
    text-align: center;
    justify-self: center;
  }
  ${({isEventHappening:e})=>!e&&`\n      ${C}{\n        justify-content: center;\n        padding-bottom: ${m(2)};\n        @media (min-width: ${g.md}) {\n          padding: 0;\n        }\n      }\n      ${f}{\n        ${y}{\n          display: flex;\n          width:100%;\n          max-width: 11.5rem;\n          height: 48px;\n        }\n      }\n    `}
  ${({isEventHappening:e})=>e&&`\n    && {\n      padding: ${m(1)} ${m(3)};\n      @media (min-width: ${g.md}) {\n        padding: ${m(1)} 0;\n      }\n    }\n    ${y}{\n      max-width: 9.75rem;\n      height: 100%;\n      display: flex;\n    }\n    @media (max-width: ${g.md}) {\n      ${y}{\n        margin:0;\n      }\n      ${w}{\n        padding:0;\n        margin-bottom: 0;\n      }\n      ${k}{\n        padding: ${m(1.5)} 0;\n      }\n      &&{\n        gap: 0;\n        column-gap: var(--grid-gap);\n      }\n      > ${a}:first-child {\n        grid-column: 1 / span 2;\n        text-align: center;\n        align-self: center;\n        margin-bottom: 0;\n        justify-self: flex-start;\n      }\n      > ${a}:nth-child(2) {\n        grid-column: 3 / span 2;\n        align-self: center;\n\n      }\n      ${a}{\n        grid-column: auto;\n      }\n      ${f}{\n        display: block;\n      }\n    }\n    ${a}:nth-child(3){\n      align-self: center;\n    }\n  `}

  ${({isEventHappening:e,showButtonAndLogoOnTimeUp:t})=>e&&t&&`\n    @media (max-width: ${g.md}) {\n      && {\n       padding-right: ${m(3)};\n      }\n      ${f}{\n        display: none;\n      }\n      > ${a}:first-child {\n        display: none;\n      }\n      > ${a}:nth-child(2) {\n        grid-column: 1 / span 2;\n        align-self: center;\n      }\n      > ${a}:nth-child(3) {\n        grid-column: 3 / span 2;\n        align-self: center;\n      }\n    }\n   `}
  @media (min-width: ${g.md}) {
    > ${a}:first-child {
      grid-column: 1 / span 3;
      justify-self: center;
      align-self: center;
      margin: 0;
    }
    > ${a}:nth-child(2) {
      grid-column: 5 / span 4;
      align-self: center;
    }
    > ${a}:last-child {
      grid-column: 10 / span 3;
    }

    ${({isEventHappening:e})=>e?`\n      padding: ${m(1)} 0;\n    `:`\n      padding: ${m(3)} 0 ${m(2.5)} 0;\n    `}
  }
`,E=i(s).withConfig({displayName:"EventSponsor"})`
  display: flex;
  flex: 1;
  flex-direction: column;
  justify-content: center;
  height: auto;
  text-align: center;

  ${({theme:e})=>p(e,"typography.definitions.globalEditorial.syndication")};

  ${({isEventHappening:e})=>e?`\n    align-self: center;\n    padding: ${m(1.5)} 0;\n  `:`\n  @media (min-width: ${g.md}) {\n    padding-top: 0;   \n    height: 100%;\n  } \n  `};

  ${({isEventHappening:e,showButtonAndLogoOnTimeUp:t})=>e&&t&&"padding: 0;"};

  @media (max-width: ${g.md}) {
    display: ${({isEventHappening:e,showButtonAndLogoOnTimeUp:t})=>e&&!t?"none":"flex"};
  }

  @media (min-width: ${g.md}) {
    ${({isEventHappening:e,showButtonAndLogoOnTimeUp:t})=>e&&!t&&"display:flex;"};

    ${v} {
      display: ${({isEventHappening:e,showButtonAndLogoOnTimeUp:t})=>e&&t?"none":"flex"};
      align-self: center;
      justify-content: center;
    }
  }
  ${({theme:e})=>c(e,"color","colors.consumption.lead.inverted.syndication")};

  ${y} {
    margin: 0 auto;
    width: 100%;
    max-width: 10.313rem;
  }
`,S=i(r).withConfig({displayName:"EventBannerDek"})`
  vertical-align: middle;
  @media (min-width: ${g.md}) {
    margin-right: unset;
  }
`;S.defaultProps={as:"span",colorToken:"colors.consumption.lead.inverted.context-tertiary",typeIdentity:"typography.definitions.globalEditorial.context-secondary"};const T=i(s).withConfig({displayName:"TimerContainer"})`
  ${({theme:e})=>p(e,"typography.definitions.consumptionEditorial.display-small")}
  color: ${({theme:e})=>c(e,"color","colors.consumption.lead.standard.context-texture")};
`,N=i(s).withConfig({displayName:"UnitContainer"})`
  ${({theme:e})=>c(e,"color","colors.consumption.lead.inverted.link")};
  ${({theme:e})=>p(e,"typography.definitions.globalEditorial.context-tertiary")}
  padding-top: ${m(1)};
  text-align: center;
  text-transform: ${({hasLowerCaseText:e})=>e?"capitalise;":"uppercase;"};
  line-height: 1rem;
  @media (min-width: ${g.md}) {
    padding-top: ${m(2)};
  }
`,I=i(r).withConfig({displayName:"TimerValueContainer"})`
  @media (min-width: ${g.md}) {
    display: flex;
    align-items: center;
    justify-content: center;
    height: 3rem;
    text-align: center;
  }
`;I.defaultProps={as:"div",colorToken:"colors.interactive.base.white",typeIdentity:"typography.definitions.globalEditorial.numerical-large"};const B=i(s).withConfig({displayName:"TimerColon"})`
  line-height: 1.5rem;
  ${({theme:e})=>c(e,"color","colors.interactive.base.white")};
  ${({theme:e})=>p(e,"typography.definitions.globalEditorial.numerical-large")}

  @media (min-width: ${g.md}) {
    position: relative;
    top: 0.2rem;
  }
`,P=i(d.Utility).withConfig({displayName:"EventBannerCloseButton"})`
  position: absolute;
  right: 0;
  margin: ${m(2)} ${m(2)} 0 ${m(2)};
  border-width: 0;
  width: 0;
  min-width: 0;
  height: 0;

  ${({shouldShowCloseButton:e})=>!e&&"display: none"};
  @media (min-width: ${g.md}) {
    margin: ${m(2)} ${m(2)} 0
      ${m(2)};
  }

  &:hover,
  &:active {
    border-width: 0;
    ${({theme:e})=>c(e,"border-color","colors.consumption.lead.inverted.background")};
    ${({theme:e})=>c(e,"background-color","colors.consumption.lead.inverted.background")};
  }

  svg path {
    fill: white;
  }
`,L=i(r).withConfig({displayName:"EventSponsoredLogoWrapper"})`
  margin: 0 auto;
  padding: ${m(1)} 0 ${m(2)} 0;
  @media (min-width: ${g.md}) {
    padding: ${m(1)} 0;
  }
`,A=i(n.WithMargins).withConfig({displayName:"EventDetails"})`
  && {
    grid-template-columns: 1fr;
    gap: 0;
    line-height: ${m(1)};
    @media (min-width: ${g.md}) {
      grid-template-columns: repeat(1, 1fr);
      padding: 0;
    }
    @media (max-width: ${g.md}) {
      padding-right: 0;
      padding-left: 0;
    }
  }
  ${({theme:e})=>c(e,"color","colors.consumption.lead.inverted.context-tertiary")};

  ${a}:nth-of-type(2) {
    display: block;
  }
  ${v} {
    display: block;
    width: 100%;
    text-align: center;
  }

  @media (min-width: ${g.md}) {
    ${a}:nth-of-type(2) {
      display: none;
    }
  }
  margin: ${m(2)} 0;
`;e.exports={EventBannerWrapper:b,EventBannerGrid:x,EventCountdownTime:C,EventLink:v,EventBannerDek:S,EventSponsor:E,TimerContainer:T,TimerColon:B,UnitContainer:N,TimerValueContainer:I,PostTimerMessage:$,EventBannerCloseButton:P,Logo:y,EventBannerLogoWrapper:w,EventSponsoredLogoWrapper:L,EventDetails:A,EventBannerLogoContainer:f,PostTimerWrapper:k,EventBannerNotifyButton:h}},73725:(e,t,o)=>{const i=o(3442);t.A=(0,i.defineMessages)({watchLiveOn:{id:"EventBanner.WatchLiveOn",defaultMessage:"Watch live on",description:"url where user can watch an event live"},liveOn:{id:"EventBanner.LiveOn",defaultMessage:"Live on",description:"Live event"},sponsorPreamble:{id:"EventBanner.SponsorPreamble",defaultMessage:"Countdown Presented By",description:"Event banner component sponsor preamble"},eventDays:{id:"EventBanner.eventDays",defaultMessage:"Days",description:"Event banner component days"},eventHours:{id:"EventBanner.eventHours",defaultMessage:"Hours",description:"Event banner component hours"},eventMinutes:{id:"EventBanner.eventMinutes",defaultMessage:"Minutes",description:"Event banner component minutes"},eventSeconds:{id:"EventBanner.eventSeconds",defaultMessage:"Seconds",description:"Event banner component seconds"},closeBanner:{id:"EventBanner.CloseBanner",defaultMessage:"Close Banner",description:"Close event banner"}})},29228:(e,t,o)=>{Object.defineProperty(t,"__esModule",{value:!0}),t.isOutdated=t.calculateTime=t.getformatedDate=t.isInFuture=t.getDuration=void 0;const i=o(84743),n=o(52037);t.getDuration=e=>new Date(e)-new Date,t.isInFuture=e=>new Date(e).valueOf()>(new Date).valueOf(),t.getformatedDate=(e,o="en-US",n="America/New_York",a="MMMM DD [at] hh:mmA z")=>{const r=((e="")=>""===e?new Date:new Date(e))(e),s=(0,t.getDuration)(e);let l="";return n&&o&&r&&(l=i.tz(e,n).locale(o).format(a)),{duration:s,time:l}};const a=e=>n(e,2,"0");t.calculateTime=e=>{let t=Math.floor(e/1e3%60),o=Math.floor(e/6e4%60),i=Math.floor(e/36e5%24),n=Math.floor(e/864e5);return i=a(i),o=a(o),t=a(t),n=a(n),{days:n,hours:i,mins:o,secs:t}},t.isOutdated=(e,t)=>{const o=(new Date).valueOf();return!!(t&&new Date(t).valueOf()<o||e&&new Date(e).valueOf()>o)}},37807:(e,t,o)=>{const i=o(5556),n=o(96540),{EventEmbedWrapper:a}=o(73956),{trackComponent:r}=o(92716),s=o(12398),l=({className:e,event:t})=>(n.useEffect((()=>{r("EventEmbed")}),[]),n.createElement(a,{className:e},n.createElement(s,{...t})));l.propTypes={className:i.string,event:i.shape(s.PropTypes).isRequired},e.exports=l},45888:(e,t,o)=>{e.exports=o(37807)},73956:(e,t,o)=>{const i=o(75999).default,{calculateSpacing:n,getColorStyles:a}=o(26865),{EventWrapper:r,EventDetails:s,EventTitle:l}=o(20162),d=i.div.withConfig({displayName:"EventEmbedWrapper"})`
  ${r} {
    border-top: 0;

    border-width: 0 0 1px;
    border-style: solid;
    ${({theme:e})=>a(e,"border-color","colors.discovery.body.light.border")};

    padding: ${n(2)} 0;
  }

  ${s} {
    grid-column: 1/-1;
  }

  ${l} {
    margin-bottom: ${n(2)};
  }
`;e.exports={EventEmbedWrapper:d}},86418:(e,t,o)=>{const i=o(5556),n=o(96540),{useIntl:a}=o(3442),{useInView:r}=o(78391),s=o(52540),l=o(39832),d=o(34187),c=o(98188),{trackComponent:m}=o(92716),{googleAnalytics:p}=o(90090),{handleCommercePromotionBanner:u}=o(14307),g=o(43608),h="promotion-click",b="promotion-impression",y="PLPPromotion",f="ArticleToPLP",w=({id:e,url:t,position:o,dangerousHed:i})=>{window.dataLayer.push({ecommerce:null}),window.dataLayer.push({event:h,ecommerce:{promoClick:{promotions:[{id:y,name:f,creative:t,position:o}]}}}),u({type:"click",event:h,id:e,name:f,title:i,url:t,position:o})},{ExternalLinkEmbedArrowIcon:C,ExternalLinkEmbedResponsiveImage:v,ExternalLinkEmbedBylines:$,ExternalLinkEmbedWrapper:k,ExternalLinkEmbedText:x,ExternalLinkEmbedHed:E,ExternalLinkEmbedDek:S,ExternalLinkEmbedRubric:T,ExternalLinkEmbedButton:N,ExternalLinkEmbedButtonWrapper:I}=o(64010),B=({className:e,contributors:t,dangerousDek:o,dangerousHed:i,hasArrowIcon:s,image:d,isExternal:h,isFullWidth:B,rubric:P,showByline:L,textColumnSize:A,url:H,variations:{layout:M},variationName:R,isLiveStory:D,source:_,position:O,id:F})=>{n.useEffect((()=>{m("ExternalLinkEmbed",R)}),[]);const[W,U]=r({threshold:.5,trackVisibility:!0,delay:100,triggerOnce:!0});U&&"inlineWithButton"===M&&((({url:e,position:t})=>{p.emitUniqueGoogleTrackingEvent("",{event:b,ecommerce:{promoView:{promotions:[{id:y,name:f,creative:e,position:t}]}}})})({url:H,position:O}),u({type:"impression",event:b,id:F,name:f,title:i,url:H,position:O}));const G=a(),V=h?l:"a",j=g,z=L&&t,q=(({hasByline:e,url:t,contributors:o,dangerousHed:i,dangerousDek:a,LinkComponent:r,hasArrowIcon:s,rubric:l,textColumnSize:d,layout:m,intl:p,isLiveStory:u,source:g,position:h,id:b})=>n.createElement(x,{textColumnSize:u?"medium":d,layout:m},"inline"===m&&l&&n.createElement(T,null,"string"==typeof l?p.formatMessage(c.rubric):l.name),n.createElement(r,{attributes:{"aria-label":i},className:"external-link-embed__hed-link button",href:t,onClick:()=>"inlineWithButton"===m&&w({id:b,url:t,position:h,dangerousHed:i})},n.createElement(E,{hasMeta:a||e,layout:m,dangerouslySetInnerHTML:{__html:i},isLiveStory:u})),a&&n.createElement(S,{hasMeta:a||e,layout:m,dangerouslySetInnerHTML:{__html:a}}),s&&n.createElement(C,null),e&&n.createElement($,{contributors:o,contentAlign:"left"}),"inlineWithButton"===m&&g&&n.createElement(I,null,n.createElement(N,{btnStyle:"outlined",label:g,href:t,inputKind:"link",onClickHandler:()=>"inlineWithButton"===m&&w({id:b,url:t,position:h,dangerousHed:i}),target:"_blank"}))))({hasByline:z,url:H,contributors:t,dangerousHed:i,dangerousDek:o,LinkComponent:V,hasArrowIcon:s,rubric:P,textColumnSize:A,layout:M,intl:G,isLiveStory:D,source:_,position:O,id:F});return n.createElement(k,{layout:M,hasMeta:o||z,isFullWidth:B,className:e,"data-testid":`external-link-embed--${M}`,isLiveStory:D,ref:W},"inline"===M&&q,"inlineWithButton"===M&&q,d?.sources&&n.createElement(V,{attributes:{"aria-label":i},className:"external-link-embed__image-link",href:H,onClick:()=>"inlineWithButton"===M&&w({id:F,url:H,position:O,dangerousHed:i})},n.createElement(v,{altText:d.altText,sources:d.sources,as:j,layout:M})),"large"===M&&q)};B.displayName="ExternalLinkEmbed",B.propTypes={className:i.string,contributors:i.shape(s.propTypes.contributors),dangerousDek:i.string,dangerousHed:i.string.isRequired,hasArrowIcon:i.bool,id:i.string,image:i.object,isExternal:i.bool,isFullWidth:i.bool,isLiveStory:i.bool,position:i.number,rubric:i.oneOfType([i.shape(d.propTypes),i.string]),showByline:i.bool,source:i.string,textColumnSize:i.oneOf(["medium","large"]),url:i.string.isRequired,variationName:i.string,variations:i.shape({layout:i.string})},B.defaultProps={hasArrowIcon:!0,isExternal:!0,isFullWidth:!1,isLiveStory:!1,showByline:!1,textColumnSize:"medium",variations:{layout:"inline"}},e.exports=B},55990:(e,t,o)=>{const{asConfiguredComponent:i}=o(12892),n=o(18206);e.exports=i(n,"ExternalLinkEmbed")},64010:(e,t,o)=>{const i=o(75999).default,n=o(73730),a=o(42361),r=o(52540),{calculateSpacing:s,getColorStyles:l,getColorToken:d,getTypographyStyles:c}=o(26865),{BaseText:m}=o(76955),{BREAKPOINTS:p}=o(96472),u=i.div.withConfig({displayName:"ExternalLinkEmbedWrapper"})`
  display: grid;
  width: 100%;

  ${({layout:e})=>"inlineWithButton"!==e&&"\n    border-width: 1px 0;\n    border-style: solid;\n   "}

  ${({layout:e})=>"inlineWithButton"===e&&`\n      .external-link-embed__image-link {\n        @media (min-width: ${p.md}) {\n          margin-left: ${s(2)};\n          width: ${s(27)};\n        }\n        margin-left: ${s(1)};\n        width: ${s(16)};\n      }\n   `}

  ${({theme:e})=>l(e,"border-color","colors.consumption.body.standard.divider")};

  ${({layout:e,isFullWidth:t})=>"inline"===e||"inlineWithButton"===e?`\n    grid-gap: ${s(3)};\n    grid-template-columns: repeat(3, 1fr);\n    margin: ${s(4)} 0;\n    padding: ${s(2)} 0;\n\n    .external-link-embed__image-link {\n      align-self: center;\n      justify-self: end;\n    }\n\n    ${t&&"\n      float: none;\n      margin-left: 0;\n      width: 100%;\n    "}\n  `:""}

  ${({layout:e,theme:t})=>"large"===e?`\n    grid-template-columns: repeat(8, 1fr);\n    grid-row-gap: ${s(2)};\n    margin: ${s(4)} 0;\n    padding: ${s(2)} 0;\n\n    .external-link-embed__image-link {\n      grid-column: 2 / span 6;\n      ${l(t,"background-color","colors.discovery.body.light.background")};\n    }\n  `:""}
`,g=i("div").withConfig({displayName:"ExternalLinkEmbedResponsiveImage"})`
  ${({layout:e})=>"inline"===e&&"\n      min-width: 75px;\n\n      img {\n        width: 75px;\n        object-fit: cover;\n      }\n    "}
  ${({layout:e})=>"inlineWithButton"===e&&"\n      img {\n        object-fit: contain;\n      }\n    "}
`,h=i.div.withConfig({displayName:"ExternalLinkEmbedText"})`
  position: relative;

  ${({layout:e,textColumnSize:t})=>"large"===e?"\n    grid-column: 2 / span 6;\n  ":`\n    align-self: center;\n    width: 100%;\n    line-height: 1;\n\n    ${"medium"===t?"\n      grid-column: 1 / 3;\n    ":"\n      grid-column: 1 / 4;\n    "}\n  `}

  a:link,
  a:visited {
    text-decoration: none;
    ${({theme:e})=>l(e,"color","colors.consumption.body.standard.subhed")};
  }

  a:active,
  a:focus,
  a:hover {
    text-decoration: underline;
    ${({theme:e})=>l(e,"color","colors.consumption.body.standard.subhed")};
  }
`,b=i(r).withConfig({displayName:"ExternalLinkEmbedBylines"})``,y=i(m).withConfig({displayName:"ExternalLinkEmbedHed"})`
  display: inline;

  ${({isLiveStory:e})=>e&&"\n    font-weight: unset;\n    "}

  ${({hasMeta:e})=>e?`\n    display: block;\n    margin: 0 0 ${s(1)};\n  `:""}

  ${({theme:e,layout:t})=>"inlineWithButton"===t&&`\n      @media(min-width: ${p.md}){\n        ${c(e,"typography.definitions.discovery.hed-feature")}\n      }\n    `};
`;y.defaultProps={as:"span",colorToken:"colors.consumption.body.standard.subhed",typeIdentity:"typography.definitions.discovery.hed-bulletin-primary"};const f=i(m).withConfig({displayName:"ExternalLinkEmbedDek"})`
  ${({layout:e})=>"large"===e||"inline"===e?"\n    margin: 0;\n  ":""}

  ${({hasMeta:e})=>e?"display: inline;":""}
`;f.defaultProps={as:"p",colorToken:"colors.consumption.body.standard.subhed",typeIdentity:"typography.definitions.discovery.description-core"};const w=i(m).withConfig({displayName:"ExternalLinkEmbedRubric"})``;w.defaultProps={as:"div",bottomSpacing:2,colorToken:"colors.consumption.body.standard.display-signature",typeIdentity:"typography.definitions.globalEditorial.context-primary"};const C=i(a).withConfig({displayName:"ExternalLinkEmbedArrowIcon"})`
  position: absolute;
  bottom: 0;
  margin-left: 1px;
  width: 20px;
  height: 20px;

  path {
    ${({theme:e})=>l(e,"fill","colors.discovery.body.white.accent")};
    stroke: ${d("colors.discovery.body.white.accent")};
    stroke-width: 2px;
    transform: scale(0.6);
  }
`,v=i(n).withConfig({displayName:"ExternalLinkEmbedButton"})`
  margin-top: ${s(3)};
  border: 2px solid ${d("colors.interactive.base.black")};

  @media (min-width: ${p.md}) {
    margin-top: ${s(2)};
  }

  ${({theme:e})=>`\n      ${c(e,"typography.definitions.utility.button-utility")}};\n    `};
`,$=i.div.withConfig({displayName:"ExternalLinkEmbedButtonWrapper"})`
  a:link,
  a:visited {
    text-decoration: none;
    ${({theme:e})=>`\n          \n            ${l(e,"color","colors.interactive.base.black")};\n        `};
  }

  a:active,
  a:focus,
  a:hover {
    text-decoration: none;
    ${({theme:e})=>`\n          ${l(e,"background-color","colors.interactive.base.black")}\n          \n            ${l(e,"color","colors.interactive.base.white")};\n          \n        `};
  }
`;e.exports={ExternalLinkEmbedArrowIcon:C,ExternalLinkEmbedResponsiveImage:g,ExternalLinkEmbedBylines:b,ExternalLinkEmbedWrapper:u,ExternalLinkEmbedText:h,ExternalLinkEmbedHed:y,ExternalLinkEmbedDek:f,ExternalLinkEmbedRubric:w,ExternalLinkEmbedButton:v,ExternalLinkEmbedButtonWrapper:$}},98188:(e,t,o)=>{const{defineMessages:i}=o(3442);e.exports=i({rubric:{id:"ExternalLinkEmbed.Rubric",defaultMessage:"Read More",description:"External Link Embed Rubric default text"}})},18206:(e,t,o)=>{const{asVariation:i}=o(81372),n=o(86418);n.Inline=i(n,"Inline",{layout:"inline"}),n.Large=i(n,"Large",{layout:"large"}),n.InlineWithButton=i(n,"InlineWithButton",{layout:"inlineWithButton"}),e.exports=n},84214:(e,t,o)=>{const i=o(5556),n=o(96540),{trackComponent:a}=o(92716),{CalloutFeatureLargeContentPromoEmbed:r,CalloutFeatureLargeWrapper:s}=o(77819),l=({children:e,name:t})=>(n.useEffect((()=>{a("FeatureLargeCallout")}),[]),n.createElement(s,{"data-testid":"feature-large-callout",calloutFeatureLargeNested:2===e.length},n.Children.map(e,(e=>"gallery"===e.props.contentType?n.createElement(r,{...e.props}):"embedSize"in e.props&&"feature-large"===t?(e=>n.cloneElement(e,{embedSize:t}))(e):e))));l.propTypes={children:i.node.isRequired,className:i.string,name:i.string},e.exports=l},85617:(e,t,o)=>{e.exports=o(84214)},77819:(e,t,o)=>{const i=o(75999).default,{calculateSpacing:n,getColorStyles:a,getTypographyStyles:r,minScreen:s,maxScreen:l,styledProperty:d}=o(26865),{applyGridSpacing:c}=o(1123),{BREAKPOINTS:m}=o(96472),{CaptionWrapper:p,CaptionText:u,CaptionCredit:g}=o(38860),h=o(86447),{AssetEmbedWrapper:b}=o(41108),{MixedMediaCarouselButtonWrapper:y}=o(31243),f=i.div.withConfig({displayName:"CalloutFeatureLargeWrapper"})`
  margin: 0;

  &&& {
    ${b} {
      margin: 0 auto ${n(5)} auto;
    }
  }
  ${p} {
    margin: ${n(1,"px")} 0 0;
  }

  .body__grid-container & {
    ${p} {
      margin-right: ${n(3)};
      margin-left: ${n(3)};

      ${s(m.md)} {
        margin-right: ${n(1)};
        margin-left: ${n(1)};
      }
    }

    ${y} {
      margin-right: ${n(3)};
    }

    figure:only-of-type ${p} {
      ${c("margin")};
      display: grid;
      grid-gap: 0 ${n(3)};
      grid-template-columns: repeat(12, 1fr);
      max-width: ${m.xxl};

      ${l(m.md)} {
        margin-right: ${n(3)};
        margin-left: ${n(3)};
      }

      ${u},
      ${g} {
        grid-column: 1 / -1;

        ${s(m.md)} {
          grid-column: 2 / -2;
        }
      }
    }
  }

  .asset-embed__responsive-asset {
    width: 100%;
  }

  .responsive-cartoon {
    &::before {
      display: inline-block;
      grid-column: 1/-1;
      border-width: 0 0 1px;
      border-style: solid;
      height: 0;
      content: '';

      ${({theme:e})=>a(e,"border-color","colors.consumption.body.standard.divider")};
    }

    &::after {
      ${({theme:e})=>a(e,"border-color","colors.consumption.body.standard.divider")};

      display: inline-block;
      grid-column: 1/-1;
      border-width: 1px 0 0;
      border-style: solid;
      height: 0;
      content: '';
    }
  }

  .responsive-cartoon__caption {
    ${r("typography.definitions.globalEditorial.context-secondary")}
    margin-top: 0;
  }

  ${d("calloutFeatureLargeNested",!0,`\n    display: flex;\n    flex-direction: column;\n    margin-bottom: ${n(1,"px")};\n\n    @media (min-width: ${m.md}) {\n      flex-direction: row;\n      margin: 0;\n\n      .asset-embed {\n        margin: 0;\n        padding: 0 0 0 ${n(1)};\n        width: 50%;\n\n        &:first-child {\n          padding: 0 ${n(1)} 0 0;\n        }\n      }\n    }\n  `)}
`,w=i(h).withConfig({displayName:"CalloutFeatureLargeContentPromoEmbed"})``;e.exports={CalloutFeatureLargeContentPromoEmbed:w,CalloutFeatureLargeWrapper:f}},45548:(e,t,o)=>{const i=o(96540);e.exports=i.createContext()},88974:(e,t,o)=>{const i=o(32485),n=o(58156),a=o(5556),{injectIntl:r}=o(3442),s=o(96540),l=o(14871),d=o(45548),c=o(17249),m=o(98259).A,{trackComponent:p}=o(92716);class u extends s.Component{constructor(e){super(e),this.onFocusHandler=()=>{this.props.onFocusHandler&&this.props.onFocusHandler()},this.onSubmitHandler=e=>{e.preventDefault();const{onInvalidFormHandler:t,onSubmitAttemptHandler:o,onSubmitHandler:i}=this.props;o&&o();const n=this.validateForm();n.length?t&&t(n):i&&i(e)},this.formRef=e=>{this.form=e},this.form=null,this.state={invalidElements:new Map,formValidationErrors:[]}}componentDidMount(){p("FormWithValidation")}validateForm(){let e=!1;const{customInvalidityMessages:t,intl:o}=this.props,i=new Map,a=[];for(let r=0;r<this.form.elements.length;r++){const s=this.form.elements[r];if(s.validity.valid)continue;e||(s.focus(),e=!0);const l=`${s.id}-validation-description`;i.set(s.id,l);const d={badInput:o.formatMessage(m.badInput),customError:o.formatMessage(m.customError),patternMismatch:o.formatMessage(m.patternMismatch),rangeOverflow:o.formatMessage(m.rangeOverflow),rangeUnderflow:o.formatMessage(m.rangeUnderflow),stepMismatch:o.formatMessage(m.stepMismatch),tooLong:o.formatMessage(m.tooLong),tooShort:o.formatMessage(m.tooShort),typeMismatch:o.formatMessage(m.typeMismatch),valueMissing:o.formatMessage(m.valueMissing)},c=Object.keys(d).reduce(((e,o)=>{if(s.validity[o]){const i=n(t,`${s.name}.${o}`)||d[o];e.push(i)}return e}),[]);if(c.length){const e=s.dataset&&s.dataset.descriptor;a.push({id:l,elementId:s.id,text:e||o.formatMessage(m.invalidValueMessage,{field:s.name}),messages:e?null:c})}}return this.setState({formValidationErrors:a,invalidElements:i}),a}render(){const{children:e,className:t,errors:o,name:n,validationClassName:a,shouldHideValidationErrorText:r}=this.props,m=this.state.formValidationErrors.concat(o),p=function(e){const t=new Map;return e.forEach((e=>{e.elementId&&t.set(e.elementId,e.id)})),t}(o);return this.state.invalidElements.forEach(((e,t)=>{p.set(t,e)})),s.createElement("form",{className:i("form-with-validation",t),id:n,name:n,noValidate:!0,onFocus:this.onFocusHandler,onSubmit:this.onSubmitHandler,ref:this.formRef,method:"POST"},m.length>0&&s.createElement(c,{shouldHideErrorText:r,className:a,errors:m}),s.createElement(l.Provider,{value:p},s.createElement(d.Provider,{value:m},e)))}}u.propTypes={children:a.node,className:a.string,customInvalidityMessages:a.object,errors:a.arrayOf(a.shape({id:a.string,elementId:a.string,messages:a.arrayOf(a.string),text:a.string.isRequired})),intl:a.object,name:a.string,onFocusHandler:a.func,onInvalidFormHandler:a.func,onSubmitAttemptHandler:a.func,onSubmitHandler:a.func,shouldHideValidationErrorText:a.bool,validationClassName:a.string},u.defaultProps={customInvalidityMessages:{},errors:[]},e.exports=r(u)},72983:(e,t,o)=>{e.exports=o(88974)},98259:(e,t,o)=>{const i=o(3442);t.A=(0,i.defineMessages)({badInput:{id:"FormWithValidation.BadInput",defaultMessage:"Bad input",description:"form validation message on bad input"},customError:{id:"FormWithValidation.CustomError",defaultMessage:"Custom error",description:"form validation message on Custom error"},patternMismatch:{id:"FormWithValidation.PatternMismatch",defaultMessage:"Pattern mismatch",description:"form validation message on pattern mismatch"},rangeOverflow:{id:"FormWithValidation.RangeOverflow",defaultMessage:"Range overflow",description:"form validation message on range overflow"},rangeUnderflow:{id:"FormWithValidation.RangeUnderflow",defaultMessage:"Range underflow",description:"form validation message on range underflow"},stepMismatch:{id:"FormWithValidation.StepMismatch",defaultMessage:"Step mismatch",description:"form validation message on step mismatch"},tooLong:{id:"FormWithValidation.TooLong",defaultMessage:"Too long",description:"form validation message on too long"},tooShort:{id:"FormWithValidation.TooShort",defaultMessage:"Too short",description:"form validation message on too short"},typeMismatch:{id:"FormWithValidation.TypeMismatch",defaultMessage:"Type mismatch",description:"form validation message on type mismatch"},valueMissing:{id:"FormWithValidation.ValueMissing",defaultMessage:"This field cannot be empty",description:"form validation message on value missing"},invalidValueMessage:{id:"FormWithValidation.InvalidValueMessage",defaultMessage:"{field} is invalid.",description:"Mesage indicating invalid value"}})},47811:(e,t,o)=>{const i=o(38221),n=o(32485),a=o(5556),r=o(96540),s=o(86447),l=o(93726).ItemCenterNoCaption,d=o(83193),c=o(78873),{trackComponent:m}=o(92716),p=o(31850),{PaymentGateway:u}=o(92807),{googleAnalytics:g}=o(90090),{GalleryEmbedWrapper:h,GalleryEmbedHr:b,GalleryEmbedSwipe:y,GalleryEmbedTitle:f,GalleryEmbedSlideList:w,GalleryEmbedSlideListItem:C,GalleryEmbedListWrapper:v}=o(56082),$=o(38337);class k extends r.Component{constructor(e,t){super(e,t),this.getRef=e=>{this.componentBounds=e},this.handleResize=()=>{this.measureComponent()},this.measureComponent=()=>{const e=this.componentBounds?this.componentBounds.getBoundingClientRect().width:null;this.setState({width:e})},this.emitTrackingEvent=e=>{const{slides:t}=this.props,o=t[e],{dangerousHed:i,filename:n}=o,a={"gallery-item-number":`image-${e+1===this.galleryLength?"end":e+1}`,"gallery-item-name":i?(r=i,r.replace(/<[^>]*>/g,"")):"","gallery-item-file":n||"","gallery-length":this.galleryLength};var r;g.emitGoogleTrackingEvent("embedded-gallery-view",a)},this.handleSlideChange=e=>{const{slideIndex:t}=this.state,{shouldCycleSlides:o}=this.props;let i=t+e;if(o)i=((e,t)=>{let o=e;return e>=t.length?o=0:e<0&&(o=t.length-1),o})(i,this.slidesAndAds);else if(i<0||i>this.slidesAndAds.length-1)return;const n=this.slidesAndAds[i].isAd,a=i-this.slidesAndAds.slice(0,i).reduce(((e,t)=>t.isAd?e+1:e),0);this.setState({isAdSlide:n,slideIndex:i,slideIndexForDisplay:a}),n?g.emitGoogleTrackingEvent("gallery-ad-view",{}):this.emitTrackingEvent(a)},this.handleForward=()=>this.handleSlideChange(1),this.handleBack=()=>this.handleSlideChange(-1);const{slides:o,midGalleryAdCadence:i,midGalleryAdsLimit:n,showAds:a,showNoAdsFromParent:r}=this.props;this.slidesAndAds=((e,t,o,i,n)=>!n&&i&&t&&o?e.reduce(((e,i,n)=>(e.push(i),(e=>e%t==0&&e<=t*o)(n+1)&&e.push({isAd:!0}),e)),[]):e)(o,i,n,a,r),this.galleryLength=o.length,this.state={slideIndex:0,slideIndexForDisplay:0,isClient:!1,width:null}}componentDidMount(){m("GalleryEmbed",this.props.variationName),this.setState({isClient:!0}),this.measureComponent(),window.addEventListener("resize",i(this.handleResize,20))}render(){const{children:e,className:t,contentType:o,dangerousHed:i,display:a,showHed:m,slides:g,isLazy:k,isListicleLayout:x,shouldCycleSlides:E,variations:S}=this.props,{isClient:T,width:N,slideIndex:I,slideIndexForDisplay:B,isAdSlide:P}=this.state;let L;const A="callout:slideshow"===o;if(e&&(L=e.map((e=>e.props))),"promo"===(a||S?.display)&&!A)return r.createElement(s,{...this.props});const H=T?this.slidesAndAds:g.slice(0,3),M=g.length,R=H[I]&&!P,D={transform:`translate(${I*N*-1}px, 0)`};return r.createElement(h,{isListicleLayout:x,ref:this.getRef,className:n("gallery-embed",t)},r.createElement(b,{className:"gallery-embed__hr",isListicleLayout:x,hasMixedMediaSlides:A}),m&&i&&r.createElement(f,{dangerouslySetInnerHTML:{__html:i}}),x?r.createElement(v,{chunk:g,getRef:this.getRef,isListicleLayout:x}):r.createElement(r.Fragment,null,A?r.createElement($,{slides:L,totalGalleryItems:M}):r.createElement(r.Fragment,null,r.createElement(y,{noHed:!m,onSwipeRight:this.handleBack,onSwipeLeft:this.handleForward},r.createElement(w,{isListicleLayout:x,style:D},H.map(((e,t)=>r.createElement(C,{key:e.id||t,isListicleLayout:x},e.isAd?r.createElement(u,{group:"ads"},r.createElement(p,{position:"mid-gallery"})):r.createElement(l,{...e,isLazy:k})))))),r.createElement(d,{slideIndex:B,slideCount:M,onBack:this.handleBack,onForward:this.handleForward,isAdSlide:P,shouldCycleSlides:E}))),R&&r.createElement(r.Fragment,null,r.createElement(c,{...H[this.state.slideIndex]}),r.createElement(b,{className:"gallery-embed__hr",isListicleLayout:x,hasMixedMediaSlides:A})))}}k.propTypes={children:a.node,className:a.string,contentType:a.string,dangerousHed:a.string,display:a.string,isLazy:a.bool,isListicleLayout:a.bool,midGalleryAdCadence:a.number,midGalleryAdsLimit:a.number,shouldCycleSlides:a.bool,showAds:a.bool,showHed:a.bool,showNoAdsFromParent:a.bool,slides:a.array,variationName:a.string,variations:a.shape({display:a.string})},k.defaultProps={isLazy:!1,isListicleLayout:!1,midGalleryAdCadence:0,midGalleryAdsLimit:1/0,shouldCycleSlides:!1,showAds:!0,showHed:!1,showNoAdsFromParent:!1,slides:[],variations:{display:"slideshow"}},k.displayName="GalleryEmbed",e.exports=k},78873:(e,t,o)=>{const i=o(5556),n=o(96540),{useIntl:a}=o(3442),{googleAnalytics:r}=o(90090),{getCTAText:s}=o(38759),{asConfiguredComponent:l}=o(12892),{GalleryEmbedCredit:d,GalleryEmbedSlideTitle:c,GalleryEmbedCaptionButton:m,GalleryEmbedCaptionWrapper:p,GalleryEmbedCaptionMetaOneWrapper:u,GalleryEmbedCaptionMetaOne:g,GalleryEmbedCaptionSellerName:h,GalleryEmbedCaptionDetail:b,GalleryEmbedCaptionPrice:y,GalleryEmbedCaptionReducedPrice:f,GalleryEmbedCaptionSlideBody:w}=o(56082),{jsonmlToReact:C}=o(21159),v=({className:e,ctaAnalyticsName:t,ctaHref:o,cta:i,contentType:l,dangerousCredit:v,dangerousDek:$,dangerousDetail:k,dangerousHed:x,dangerousMetaOne:E,price:S,reducedPrice:T,sellerName:N})=>{const{formatMessage:I}=a(),B=s(i,l,I),P=t?()=>{r.emitUniqueGoogleTrackingEvent(`${t}-embed`,{})}:()=>{};return n.createElement(p,{className:e},v&&n.createElement(d,{dangerouslySetInnerHTML:{__html:v}}),x&&n.createElement(c,{dangerouslySetInnerHTML:{__html:x}}),$&&("string"==typeof(L=$)?n.createElement(w,{dangerouslySetInnerHTML:{__html:L}}):n.createElement(w,null,C.convert($))),(E||S)&&n.createElement(u,null,E&&n.createElement(g,{dangerouslySetInnerHTML:{__html:E}}),S&&n.createElement(y,null,T?n.createElement("del",null,S):n.createElement("span",null,S)),T&&n.createElement(f,null,T)),k&&n.createElement(b,{dangerouslySetInnerHTML:{__html:k}}),N&&n.createElement(h,{dangerouslySetInnerHTML:{__html:N}}),B&&o&&n.createElement(m,{href:o,inputKind:"link","aria-label":"Opens in a new window",label:B,onClickHandler:P,rel:"nofollow noopener noreferrer",target:"_blank"}));var L};v.propTypes={className:i.string,contentType:i.string,cta:i.shape({article:i.string,product:i.string,recipe:i.string,review:i.string}),ctaAnalyticsName:i.string,ctaHref:i.string,dangerousCredit:i.string,dangerousDek:i.oneOfType([i.string,i.array]),dangerousDetail:i.string,dangerousHed:i.string,dangerousMetaOne:i.string,price:i.string,reducedPrice:i.string,sellerName:i.string},v.displayName="GalleryEmbedCaption",e.exports=l(v,"GalleryEmbedCaption")},83193:(e,t,o)=>{const i=o(5556),n=o(96540),{useIntl:a}=o(3442),r=o(82116).A,{GalleryEmbedControlsStyles:s,GalleryEmbedControlsAdTitle:l,GalleryEmbedControlsCounter:d,GalleryEmbedControlsCounterIndex:c,GalleryEmbedControlsCounterCount:m,GalleryEmbedControlsController:p,GalleryEmbedControlsButton:u}=o(56082),g=o(13175),h=({className:e,onBack:t,onForward:o,slideCount:i,slideIndex:h,isAdSlide:b,shouldCycleSlides:y})=>{const{formatMessage:f}=a(),w=!y&&0===h,C=!y&&h+1===i&&!b;return n.createElement(s,{className:e},b?n.createElement(l,null,f(r.adSlideText)):n.createElement(d,null,n.createElement(c,null,`${h+1} `),n.createElement(m,null,`/ ${i}`)),n.createElement(p,{role:"presentation",onKeyDown:e=>{const i={ArrowLeft:t,ArrowRight:o};i[e.key]&&i[e.key]()}},n.createElement(u,{ariaLabel:f(r.backArrowButtonAriaLabel),isBackArrow:!0,onClickHandler:t,label:"",inputKind:"button",isIconButton:!0,isDisabled:w,isDisabledStyle:w,ButtonIcon:g}),n.createElement(u,{ariaLabel:f(r.forwardArrowButtonAriaLabel),onClickHandler:o,label:"",inputKind:"button",isIconButton:!0,isDisabled:C,isDisabledStyle:C,ButtonIcon:g})))};h.propTypes={className:i.string,isAdSlide:i.bool,onBack:i.func.isRequired,onForward:i.func.isRequired,shouldCycleSlides:i.bool,slideCount:i.number,slideIndex:i.number},e.exports=h},75966:(e,t,o)=>{const{asConfiguredComponent:i}=o(12892),n=o(11046);e.exports=i(n,"GalleryEmbed")},56082:(e,t,o)=>{const i=o(75999).default,{BaseText:n}=o(76955),{calculateSpacing:a,getColorStyles:r,styledProperty:s,getTypographyStyles:l}=o(26865),d=o(39767),c=o(70497),m=o(73730),{GallerySlideFigure:p,GallerySlideWrapper:u,GallerySlideResponsiveAsset:g}=o(55082),{ContentHeaderLeadAsset:h}=o(5239),{ResponsiveImageContainer:b}=o(7228),y="0.4s",f=(e=!1)=>`\n  display: flex;\n  position: relative;\n  flex-direction: row;\n  flex-wrap: nowrap;\n  transition: transform ${y} ease-in-out;\n  margin: 0;\n  padding: 0;\n  width: 100%;\n  min-width: 0;\n  height: 100%;\n  min-height: 0;\n  list-style: none;\n\n  ${e?"display: block;":""}\n`,w=i.ul.withConfig({displayName:"GalleryEmbedSlideList"})`
  && {
    ${({isListicleLayout:e})=>f(e)}
  }
`,C=i.li.withConfig({displayName:"GalleryEmbedSlideListItem"})`
  && {
    display: flex;
    flex: 0 0 auto;
    align-items: center;
    justify-content: center;
    margin: 0 auto;
    padding: 0;
    width: 100%;
    min-width: 0;
    min-height: 0;

    ${s("isListicleLayout",!0,"\n      display: block;\n    ")}
  }
`,v=i.hr.withConfig({displayName:"GalleryEmbedHr"})`
  && {
    display: block;
    margin: 0;
    border: 0;
    padding: 0;
    height: 1px;

    ${({isListicleLayout:e,hasMixedMediaSlides:t})=>e||t&&"\n      display: none;\n    "}
  }
`,$=i(d).withConfig({displayName:"GalleryEmbedSwipe"})`
  && {
    display: block;
    ${({theme:e})=>r(e,"background-color","colors.consumption.body.standard.bg-photo")};

    ${s("noHed",!0,`\n      margin-top: ${a(5)};\n    `)}
  }
`,k=i.div.withConfig({displayName:"GalleryEmbedWrapper"})`
  position: relative;
  margin: 0 0 ${a(4)};
  overflow: hidden;

  /* Grid gap override */
  ${u} ${p} {
    grid-gap: 0;
  }

  ${h} & {
    margin: 0;
  }

  &:first-child {
    ${v}:first-child {
      display: none;
    }

    ${$} {
      margin-top: 0;
    }
  }

  ${({isListicleLayout:e})=>e&&`\n    .gallery__slides__slide {\n      margin-bottom: ${a(4)};\n    }\n    ${p} {\n      display: block;\n      grid-template-columns: inherit;\n    }\n    ${b} {\n      margin: 0 auto;\n    }\n  `}

  ${u}
  ${g}
    .responsive-image__image {
    width: auto;
    min-width: 0;
    min-height: 0;
    /* This is an arbitrary height
     so that the gallery doesn't
     take up too much vertical space  */
    max-height: 550px;
  }
`,x=i(n).withConfig({displayName:"GalleryEmbedCredit"})`
  /* This is to override .body a:not(.button):link, .body a:not(.button):visited  */
  && {
    a {
      color: inherit;
    }
  }
`;x.defaultProps={as:"div",colorToken:"colors.consumption.body.standard.body-deemphasized",topSpacing:"3",typeIdentity:"typography.definitions.globalEditorial.context-tertiary"};const E=i(n).withConfig({displayName:"GalleryEmbedSlideTitle"})``;E.defaultProps={as:"div",colorToken:"colors.consumption.body.standard.subhed",topSpacing:2,typeIdentity:"typography.definitions.consumptionEditorial.subhed-aux-primary"};const S=i.h2.withConfig({displayName:"GalleryEmbedTitle"})`
  &&& {
    ${l("typography.definitions.consumptionEditorial.subhed-aux-primary")}
    ${({theme:e})=>r(e,"color","colors.consumption.body.standard.subhed")};

    margin: 0;
    padding: ${a(2)} 0;
  }
`,T=i(n).withConfig({displayName:"GalleryEmbedCaptionSlideBody"})``;T.defaultProps={as:"div",colorToken:"colors.consumption.body.standard.body",topSpacing:2,typeIdentity:"typography.definitions.consumptionEditorial.description-embed"};const N=i(c).withConfig({displayName:"GalleryEmbedListWrapper"})`
  ${({isListicleLayout:e})=>f(e)}
`,I=i(m.Utility).withConfig({displayName:"GalleryEmbedCaptionButton"})`
  margin-top: ${a(3)};
`,B=i.figcaption.withConfig({displayName:"GalleryEmbedCaptionWrapper"})`
  margin-bottom: ${a(4)};
`,P=i(n).withConfig({displayName:"GalleryEmbedCaptionMetaOneWrapper"})`
  line-height: 0;
`;P.defaultProps={as:"div",colorToken:"colors.consumption.body.standard.subhed",topSpacing:3};const L=i(n).withConfig({displayName:"GalleryEmbedCaptionMetaOne"})``;L.defaultProps={as:"span",colorToken:"colors.consumption.body.standard.subhed",typeIdentity:"typography.definitions.globalEditorial.numerical-small"};const A=i(n).withConfig({displayName:"GalleryEmbedCaptionSellerName"})`
  display: block;
`;A.defaultProps={as:"span",colorToken:"colors.consumption.body.standard.subhed",topSpacing:2,typeIdentity:"typography.definitions.globalEditorial.context-secondary"};const H=i(n).withConfig({displayName:"GalleryEmbedCaptionDetail"})``;H.defaultProps={as:"div",colorToken:"colors.consumption.body.standard.accent",topSpacing:2,typeIdentity:"typography.definitions.globalEditorial.context-secondary"};const M=i(n).withConfig({displayName:"GalleryEmbedCaptionPrice"})``;M.defaultProps={as:"span",colorToken:"colors.consumption.body.standard.body-deemphasized",typeIdentity:"typography.definitions.globalEditorial.numerical-small"};const R=i(n).withConfig({displayName:"GalleryEmbedCaptionReducedPrice"})`
  margin-left: ${a(1)};
`;R.defaultProps={as:"span",colorToken:"colors.consumption.body.standard.accent",typeIdentity:"typography.definitions.globalEditorial.numerical-small"};const D="32px",_=i.div.withConfig({displayName:"GalleryEmbedControlsStyles"})`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: ${a(3)} 0 0;
  width: 100%;
  line-height: 0;
`,O=i(n).withConfig({displayName:"GalleryEmbedControlsAdTitle"})``;O.defaultProps={as:"div",typeIdentity:"typography.definitions.globalEditorial.numerical-small"};const F=i(n).withConfig({displayName:"GalleryEmbedControlsCounter"})`
  display: inline-block;
`;F.defaultProps={as:"span",typeIdentity:"typography.definitions.globalEditorial.numerical-small"};const W=i(n).withConfig({displayName:"GalleryEmbedControlsCounterIndex"})``;W.defaultProps={as:"span",colorToken:"colors.consumption.body.standard.subhed",typeIdentity:"typography.definitions.globalEditorial.numerical-small"};const U=i(n).withConfig({displayName:"GalleryEmbedControlsCounterCount"})``;U.defaultProps={as:"span",colorToken:"colors.consumption.body.standard.body-deemphasized",typeIdentity:"typography.definitions.globalEditorial.numerical-small"};const G=i.div.withConfig({displayName:"GalleryEmbedControlsController"})`
  display: inline-block;
`,V=i(m.Utility).withConfig({displayName:"GalleryEmbedControlsButton"})`
  display: inline-block;
  /* This +10 is to offset the lag that happens when transitioning a svg fill-color  */
  transition: transform ${y+10} ease-in-out;
  border: 1px solid;
  ${({theme:e})=>r(e,"border-color","colors.interactive.base.black")};
  background-color: transparent;
  cursor: pointer;
  padding: 0;
  width: ${D};
  min-width: ${D};
  height: ${D};

  && {
    &:focus,
    &:hover,
    &:active {
      border-width: 1px;
      background-color: transparent;
    }

    ${({isDisabled:e})=>e&&`\n      opacity: 0.8;\n      border: 1px solid;\n      ${({theme:e})=>r(e,"border-color","colors.interactive.base.light")};\n      pointer-events: none;\n\n      svg {\n        ${({theme:e})=>r(e,"fill","colors.interactive.base.light")};\n      }\n    `}
  }

  &:focus,
  &:hover {
    border: 1px solid;
    background-color: none;

    ${({theme:e})=>r(e,"border-color","colors.interactive.base.brand-primary")};

    svg {
      ${({theme:e})=>r(e,"fill","colors.interactive.base.brand-primary")};
    }
  }

  &&:active,
  &&:focus,
  &&:hover {
    background-color: none;
  }

  &&:disabled {
    opacity: 0.8;
    border-width: 1px;
    background-color: transparent;

    svg {
      ${({theme:e})=>r(e,"fill","colors.interactive.base.light")};
    }
  }

  svg {
    position: relative;
    right: -1px; /* Small offset from icon's center */
    transition: fill ${y} ease-in-out;
    height: 20px;
    ${({theme:e})=>r(e,"fill","colors.interactive.base.black")};
  }

  ${({isBackArrow:e})=>e?"transform: rotate(180deg)":`margin-left: ${a(2)}`}
`;e.exports={GalleryEmbedWrapper:k,GalleryEmbedHr:v,GalleryEmbedSwipe:$,GalleryEmbedCredit:x,GalleryEmbedTitle:S,GalleryEmbedSlideList:w,GalleryEmbedSlideListItem:C,GalleryEmbedListWrapper:N,GalleryEmbedCaptionButton:I,GalleryEmbedCaptionWrapper:B,GalleryEmbedCaptionMetaOneWrapper:P,GalleryEmbedCaptionMetaOne:L,GalleryEmbedCaptionSellerName:A,GalleryEmbedCaptionDetail:H,GalleryEmbedCaptionPrice:M,GalleryEmbedCaptionReducedPrice:R,GalleryEmbedCaptionSlideBody:T,GalleryEmbedControlsStyles:_,GalleryEmbedControlsAdTitle:O,GalleryEmbedControlsCounter:F,GalleryEmbedControlsCounterIndex:W,GalleryEmbedControlsCounterCount:U,GalleryEmbedControlsController:G,GalleryEmbedControlsButton:V,GalleryEmbedSlideTitle:E}},82116:(e,t,o)=>{const i=o(3442);t.A=(0,i.defineMessages)({adSlideText:{id:"GalleryEmbedControls.AdSlideText",defaultMessage:"Advertisement",description:"GalleryEmbed component Ad slide text"},backArrowButtonAriaLabel:{id:"GalleryEmbedControls.BackArrowButtonAriaLabel",defaultMessage:"gallery-back",description:"GalleryEmbed component Back Arrow Button Aria Label"},forwardArrowButtonAriaLabel:{id:"GalleryEmbedControls.ForwardArrowButtonAriaLabel",defaultMessage:"gallery-forward",description:"GalleryEmbed component Forward Arrow Button Aria Label"}})},11046:(e,t,o)=>{const{asVariation:i}=o(81372),n=o(47811),a=o(38337);n.ContentPromo=i(n,"ContentPromo",{display:"promo"}),n.MixedMediaCarousel=i(a,"MixedMediaCarousel",{}),e.exports=n},96637:(e,t,o)=>{const i=o(5556),n=o(96540),{useIntl:a}=o(3442),{getImageOrientation:r}=o(38759),s=o(39832),l=o(73275),d=o(18059),c=o(20460).A,{googleAnalytics:m}=o(90090),{GallerySlideWrapper:p,GallerySlideFigure:u,GallerySlideAssetWrapper:g,GallerySlideAssetContainer:h,GallerySlideAssetContainerInner:b,GallerySlideCaptionHed:y,GallerySlideCaptionDek:f,GallerySlideRankingContainerWrapper:w,GallerySlideRankingContainerRank:C,GallerySlideRankingContainerScore:v,GallerySlideResponsiveAsset:$}=o(55082),k=({contentType:e,dangerousHed:t,hedHref:o,image:i,isLazy:l,locationInfo:k,offers:x,order:E,overallRating:S})=>{const{formatMessage:T}=a(),N=JSON.stringify({pattern:"AwardsListSlide"}),I=i&&{...i},B=`#${E+1}`,{city:P,country:L}=k,A=I&&r(I),H=o?n.createElement(s,{href:o,dangerouslySetInnerHTML:{__html:t}}):n.createElement("span",{dangerouslySetInnerHTML:{__html:t}});return n.createElement(p,{"data-event-boundary":"click","data-in-view":N,"data-event-click":N,shouldOrderedGallery:!1,contentAlign:"left",awardList:!0,hasBackground:!1},n.createElement(u,null,S&&n.createElement(w,null,n.createElement(C,null,n.createElement("h2",null,"Ranking"),n.createElement("div",null,B)),n.createElement(v,null,n.createElement("h2",null,"Score"),n.createElement("div",null,S))),t&&n.createElement(y,null,H),P&&L&&n.createElement(f,null,`${P}, ${L}`),I&&n.createElement(g,{orientation:A,contentType:e},n.createElement(h,null,n.createElement(b,null,n.createElement($,{...I,isLazy:l})))),x?.length?n.createElement(d,{buttonVariation:"Primary",btnStyle:"filled",className:"gallery-slide__aside-offers",dataAttrs:{"data-component-position":"awards-list-slide"},defaultCTAText:T(c.productOfferCTAText),offers:x.slice(0,1),onClickHandler:()=>{m.emitGoogleTrackingEvent("awards-list-slide-button-click")},showCount:1,showOffersSeller:!0,venueSellerPreviewText:T(c.venueSellerPreviewText)}):null))};k.propTypes={contentType:i.string.isRequired,dangerousHed:i.string,hedHref:i.string,image:i.shape(l.propTypes),isLazy:i.bool,locationInfo:i.shape({city:i.string,country:i.string}),offers:i.array,order:i.number,overallRating:i.number},k.displayName="AwardsListSlide",e.exports=k},25939:(e,t,o)=>{const i=o(5556),n=o(96540),a=o(38221),r=o(32485),{useIntl:s}=o(3442),l=o(73275),d=o(35676),{getImageOrientation:c,getCTAText:m}=o(38759),p=o(39832),{ProductEmbedImageLink:u}=o(53985),g=o(14473),{trackComponent:h}=o(92716),{productImpressionTracking:b,formatGtmData:y}=o(60162),f=o(79822),w=o(51285),{GallerySlideWrapper:C,GallerySlideFigure:v,GallerySlideAssetWrapper:$,GallerySlideAssetContainer:k,GallerySlideAssetContainerInner:x,GallerySlideSocialIcons:E,GallerySlideResponsiveAsset:S,GallerySlideCaptionWrapper:T}=o(55082),N=({bookmarkMeta:e,brand:t,buttonVariation:o,btnStyle:i,className:l,contentType:d,ctaAnalyticsName:N,ctaHref:I,cta:B,ctaRel:P,id:L,ctaAtRetailerName:A,dangerousCredit:H,dangerousDetail:M,dangerousHed:R,dangerousMetaOne:D,dangerousMetaTwo:_,dangerousPostCTA:O,data_item:F,index:W,dangerousPreHeaderTwo:U,dek:G,dropShipSellers:V,hasPhotoBookmark:j,functionalTags:z,hidePriceComponentWhenNoPrice:q,itemSocialSharesProps:K,image:Y,hasSlideHedIcon:J,hasVoting:X,hedHref:Q,isHedClickable:Z,hasPriceSection:ee,hasGallerySlideBackground:te,hasGallerySlideTextPadding:oe,isLazy:ie,name:ne,offers:ae,promotionHed:re,productId:se,promotionText:le,preHeaderOne:de,shouldLimitLongPortraits:ce,showOrderedGallery:me,showMultipleBuyButtons:pe,showPriceOnButton:ue,showOfferUrl:ge,showSellerNameBelowButton:he,socialIconsProps:be,variationDisplayName:ye,showSlideCount:fe,variations:we,showLocalisedOffers:Ce,variationName:ve,showClampedProductDescription:$e})=>{n.useEffect((()=>{h("GallerySlide",ve)}),[ve]);const[ke,xe]=n.useState(!1),Ee="product"===d||"commerce-product"===d||"hotel"===d,{formatMessage:Se}=s(),Te=m(B,d,Se),Ne=JSON.stringify({pattern:"GallerySlide",variation:ye}),Ie=!!z&&z.some((e=>"_isSponsored"===e.name)),{contentAlign:Be,hasBackground:Pe,hasCaption:Le,isOrdered:Ae,shouldBrandNameBelowHed:He,hasMultipleLines:Me,hasCaptionMargin:Re}=we,De=Ae||me&&!!de.length,_e=Y&&{...Y},Oe=_e&&c(_e),Fe="recipe"===d,We="product"===d?{"data-buy-button":!0}:{},Ue=H||Y&&Y.credit||"",Ge=e=>{if(ae&&ae.length>0)return e?ae[0].offerUrl:ae[0].purchaseUri};let Ve=!0;V?.length>0&&(Ve=V?.some((e=>!Ge(ge)?.toLowerCase().includes(e))));const je={dangerousHed:R,brand:{name:t},id:se||L,index:F?.index||W,contentType:d,offers:ae,component:"gallery_slide_component",hotelLink:Q},ze=(e,t)=>{y(window,{...je},e,"ProductEmbed",t,R)};n.useEffect((()=>{const e=()=>b("ProductEmbed",document.getElementsByClassName("product-embed")),t=a(e,1e3);return"product"===d&&(window.addEventListener("load",e),window.addEventListener("scroll",t)),()=>{"product"===d&&(window.removeEventListener("load",e),window.removeEventListener("scroll",t))}}),[d]);const qe=$e&&["commerce-product","product"].includes(d),Ke={bookmarkMeta:e,brand:t,buttonVariation:o,btnStyle:i,className:l,contentType:d,ctaAnalyticsName:N,ctaHref:I,ctaRel:P,ctaText:Te,ctaAtRetailerName:A,dangerousCredit:Ue,dangerousDetail:M,dangerousHed:R,dangerousMetaOne:D,dangerousMetaTwo:_,dangerousPostCTA:O,dangerousPreHeaderTwo:U,dataAttrs:We,dek:G,dropShipSellers:V,hasPhotoBookmark:j,hasGallerySlideBackground:te,hasSlideHedIcon:J,hasVoting:X,hedHref:Q,hidePriceComponentWhenNoPrice:q,itemSocialSharesProps:K,isCtaInternal:Fe,isExternalProduct:Ve,hasPriceSection:ee,isHedClickable:Z,name:ne,offers:ae,preHeaderOne:de,productId:se,promotionHed:re,promotionText:le,showMultipleBuyButtons:pe,showPriceOnButton:ue,showOfferUrl:ge,showSellerNameBelowButton:he,showClampedProductDescription:qe,variations:{showSlideCount:fe,...we,isOrdered:De,shouldBrandNameBelowHed:He||me}};return n.createElement(C,{className:Ee?r("product-embed",l):l,"data-event-boundary":"click","data-in-view":Ne,"data-event-click":Ne,hasBackground:Pe,hasCaptionMargin:Re,hasMultipleLines:Me,hasVoting:X,shouldOrderedGallery:De,contentAlign:Be,showMultipleBuyButtons:pe,orientation:Oe,image:Y,shouldLimitLongPortraits:ce,isSponsored:Ie,hasGallerySlideBackground:te,"data-item":JSON.stringify(je),"data-testid":"GallerySlideWrapper"},n.createElement(v,null,_e&&n.createElement($,{orientation:Oe,contentType:d},n.createElement(k,null,n.createElement(x,null,"product"===d&&ae&&ae.length>0?n.createElement(u,{as:p,hasGallerySlideBackground:te,href:Ge(ge),target:Ve?"_blank":"_self",rel:"sponsored noopener",attributes:{tabIndex:-1,"aria-hidden":!0,"data-offer-retailer":ae[0].sellerName,"data-offer-url":ae[0].offerUrl},onClick:Ee?e=>ze(e):()=>{}},n.createElement(S,{className:r("GallerySlideResponsiveAsset",l),..._e,isLazy:ie,onClick:Ee?e=>ze(e):()=>{}})):"cnevideo"===d?n.createElement(S,{className:r("GallerySlideResponsiveAsset",l),..._e,isLazy:ie,shouldAutoplay:!1,shouldPlayContinuously:!1}):n.createElement(S,{className:r("GallerySlideResponsiveAsset",l),..._e,isLazy:ie}),be&&be.links.length>0&&n.createElement(E,{...be})))),Le&&n.createElement(T,{hasMultipleLines:Me,productId:se,hasCaptionMargin:Re,...Ke,ctaAtRetailerName:A,showLocalisedOffers:Ce,as:g,hasGallerySlideTextPadding:oe,hasGallerySlideBackground:te,productData:je,hasHotelOrProductType:Ee}),j&&n.createElement(n.Fragment,null,n.createElement(f,{copilotID:L,handleChooseBoard:()=>xe(!0),image:Y}),ke&&n.createElement(w,{copilotID:L,bookmarkedItem:Y,isOpen:!0,onClose:()=>xe(!1)}))))};N.propTypes={bookmarkMeta:i.shape({slug:i.string,title:i.string}),brand:i.string,btnStyle:i.oneOf(["filled","outlined","text"]),buttonVariation:i.string,className:i.string,contentType:i.string.isRequired,cta:i.shape({article:i.string,product:i.string,recipe:i.string,review:i.string}),ctaAnalyticsName:i.string,ctaAtRetailerName:i.string,ctaHref:i.string,ctaRel:i.string,dangerousCredit:i.string.isRequired,dangerousDetail:i.string,dangerousHed:i.string,dangerousMetaOne:i.string,dangerousMetaTwo:i.string,dangerousPostCTA:i.string,dangerousPreHeaderTwo:i.string,data_item:i.object,dek:i.array,dropShipSellers:i.array,functionalTags:i.arrayOf(i.shape({name:i.string})),hasGallerySlideBackground:i.bool,hasGallerySlideTextPadding:i.bool,hasPhotoBookmark:i.bool,hasPriceSection:i.bool,hasSlideHedIcon:i.bool,hasVoting:i.bool,hedHref:i.string,hidePriceComponentWhenNoPrice:i.bool,id:i.string,image:i.shape(l.propTypes),index:i.number,isHedClickable:i.bool,isLazy:i.bool,itemSocialSharesProps:i.shape({showBookmark:i.bool,links:i.array}),name:i.string,offers:i.array,preHeaderOne:i.string,price:i.string,productId:i.string,promotionHed:i.string,promotionText:i.string,reducedPrice:i.string,shouldLimitLongPortraits:i.bool,showClampedProductDescription:i.bool,showLocalisedOffers:i.bool,showMultipleBuyButtons:i.bool,showOfferUrl:i.bool,showOrderedGallery:i.bool,showPriceOnButton:i.bool,showSellerNameBelowButton:i.bool,showSlideCount:i.bool,socialIconsProps:i.shape(d.propTypes),variationDisplayName:i.string,variationName:i.string,variations:i.shape({contentAlign:i.oneOf(["center","left"]).isRequired,hasBackground:i.bool,hasCaption:i.bool,hasCaptionMargin:i.bool,hasMultipleLines:i.bool,isOrdered:i.bool,shouldBrandNameBelowHed:i.bool,shouldDekBelowOffer:i.bool})},N.defaultProps={functionalTags:[],hasPhotoBookmark:!1,hasSlideHedIcon:!1,hidePriceComponentWhenNoPrice:!1,shouldLimitLongPortraits:!0,showClampedProductDescription:!1,showSlideCount:!0,variations:{contentAlign:"left",hasBackground:!0,hasCaption:!0,isOrdered:!1,shouldBrandNameBelowHed:!1,shouldDekBelowOffer:!1,hasMultipleLines:!1}},N.displayName="GallerySlide",e.exports=N},14473:(e,t,o)=>{const i=o(5556),n=o(96540),{useState:a}=o(96540),{connector:r}=o(57744),s=o(39832),l=o(69571),d=o(18059),{googleAnalytics:c}=o(90090),{shouldRenderDek:m,jsonmlToReact:p}=o(38759),u=o(77554),g=o(35676),{useNativeShare:h}=o(90072),{formatGtmData:b}=o(60162),y=o(87091),{handleAffiliateLinkClick:f}=o(14307),{BookmarkWrapper:w,GallerySlideCaptionCtaBlock:C,GallerySlideCaptionMetaOneContainer:v,GallerySlideCaptionMetaOne:$,GallerySlideCaptionPromotionText:k,GallerySlideCaptionPostCta:x,GallerySlideCaptionMetaTwo:E,GallerySlideCaptionButton:S,GallerySlideCaptionHed:T,GallerySlideCaptionHedText:N,GallerySlideFigCaptionWrapper:I,GallerySlideFigCaption:B,GallerySlideCaptionCreditWrapper:P,GallerySlideCaptionPreHeaderOneWrapper:L,GallerySlideCaptionPreHeaderOne:A,GallerySlideCaptionPreHeaderTwo:H,GallerySlideCaptionPromotionHed:M,GallerySlideCaptionDekContainer:R,GallerySlideCaptionDetail:D,GallerySlideCaptionDek:_,GallerySlideCaptionOffers:O,GallerySlideCaptionBrandAndName:F,GallerySlideNativeShareContainer:W,GallerySlideSocialShareIcon:U,GallerySlideCaptionClampedDek:G}=o(55082),V=({ctaHref:e,ctaRel:t,ctaText:o,dataAttrs:i,dangerousMetaOne:a,dangerousMetaTwo:r,dangerousPostCTA:s,isCtaInternal:l,onClickHandler:d,promotionText:c})=>n.createElement(C,null,a&&n.createElement(v,null,a&&n.createElement($,{dangerouslySetInnerHTML:{__html:a}})),c&&n.createElement(k,{dangerouslySetInnerHTML:{__html:c}}),r&&n.createElement(E,{dangerouslySetInnerHTML:{__html:r}}),o&&e&&n.createElement(S,{"aria-label":"Opens in a new window",dataAttrs:i,href:e,inputKind:"link",label:o,onClickHandler:d,rel:l?"noopener noreferrer":t,target:"_blank"}),s&&n.createElement(x,{dangerouslySetInnerHTML:{__html:s}}));V.propTypes={ctaHref:i.string,ctaRel:i.string,ctaText:i.string,dangerousMetaOne:i.string,dangerousMetaTwo:i.string,dangerousPostCTA:i.string,dataAttrs:i.object,isCtaInternal:i.bool,onClickHandler:i.func,promotionText:i.string},V.defaultProps={ctaRel:"nofollow noopener noreferrer"};const j=({ctaHref:e,dangerousHed:t,hasGallerySlideBackground:o,isClickable:i,hasIcon:a,productId:r,hasHotelOrProductType:d,gtmClickHandler:c})=>{if(!t)return null;const m=n.createElement(T,{hasGallerySlideBackground:o,id:(e=>{if(e)return e})(r)},n.createElement(N,{hasGallerySlideBackground:o,dangerouslySetInnerHTML:{__html:t}}),a&&n.createElement(l,null));return i&&e?n.createElement(s,{href:e,onClick:d?e=>c(e):()=>{}},m):m};j.propTypes={ctaHref:i.string,dangerousHed:i.string,gtmClickHandler:i.func,hasGallerySlideBackground:i.bool,hasHotelOrProductType:i.bool,hasIcon:i.bool,isClickable:i.bool,productId:i.string};const z=(e,t)=>{if(e&&e.links){const t=Object.keys(e.links).find((t=>"twitter"===e.links[t].network));if(void 0!==t)return new URL(decodeURIComponent(e.links[t].url)).searchParams.get("url")}return t},q=({bookmarkMeta:e,brand:t,buttonVariation:o,btnStyle:i,className:r,contentType:s,ctaAnalyticsName:l,ctaHref:C,ctaRel:v,ctaText:$,ctaAtRetailerName:k,dangerousCredit:x,dangerousDetail:E,dangerousHed:S,dangerousMetaOne:T,dangerousMetaTwo:N,dataAttrs:q,dek:K,dropShipSellers:Y,hasPhotoBookmark:J,featureFlags:X,itemSocialSharesProps:Q,hasSlideHedIcon:Z,hasMultipleLines:ee,hasGallerySlideBackground:te,hasGallerySlideTextPadding:oe,hasVoting:ie,hedHref:ne,hidePriceComponentWhenNoPrice:ae,isCtaInternal:re,isHedClickable:se,hasPriceSection:le,offers:de,productData:ce,promotionHed:me,promotionText:pe,showMultipleBuyButtons:ue,showPriceOnButton:ge,showSellerNameBelowButton:he,dangerousPostCTA:be,dangerousPreHeaderTwo:ye,socialTitle:fe,socialDescription:we,productId:Ce,preHeaderOne:ve,variations:$e,showOfferUrl:ke,name:xe,showLocalisedOffers:Ee,hasHotelOrProductType:Se,showClampedProductDescription:Te})=>{const Ne=ue?4:1,{contentAlign:Ie,isOrdered:Be,shouldBrandNameBelowHed:Pe,shouldDekBelowOffer:Le,showSlideCount:Ae}=$e,[He,Me]=a(!1),[Re,De]=a(!1),{hasNativeShareButton:_e,hasSlideSharingIcon:Oe,enableBookmarking:Fe}=X,{showNativeShareButton:We,pageUrl:Ue}=h(_e),Ge={url:z(Q,Ue),title:fe,text:we},Ve=(e,t)=>{b(window,{...ce},e,"ProductEmbed",t,S)},je=!ie,ze=()=>n.createElement(_,{isClampingEnabled:Te,showLess:Re},p.convert(K)),qe=()=>{const e=Re?"close":"open";return n.createElement(G,{linesInExtraLargeDesktop:3,isCollapsible:!0,showLess:Re,offset:2,onTextClick:()=>{De(!Re),b(window,{...ce},ce.index,"ProductEmbed",null,"",e,"galler_slide")},showClampedProductDescription:Te},ze())},Ke=[t,xe].filter(Boolean).join(" "),Ye=l?(e,t,o,i)=>{c.emitGoogleTrackingEvent(l),Se&&Ve(t,i),f("click",{type:"buy-button-click",label:e,position:t,link:o,component:"affiliate_button_link"})}:(e,t)=>{Se&&Ve(e,t)};return n.createElement(I,{className:r,contentAlign:Ie,shouldOrderedGallery:Be,hasGallerySlideBackground:te},n.createElement(B,null,J&&Fe&&n.createElement(w,null,n.createElement(y,{copilotID:ce.id,bookmarkMeta:e})),x&&n.createElement(P,{dangerouslySetInnerHTML:{__html:x}}),Ae&&ve&&n.createElement(L,{hasGallerySlideTextPadding:oe},n.createElement(A,{"data-testid":"GallerySlideCaptionPreHeaderOne"},ve)),Oe&&n.createElement(W,null,n.createElement(u,{shareData:Ge,showOnlyIcon:!0,parentCallBack:e=>{Me(e)}}),Q&&He&&!We&&n.createElement(U,{"data-testid":"GallerySlideSocialShareIcon"},n.createElement(g.Circular,{...Q}))),ye&&n.createElement(H,{dangerouslySetInnerHTML:{__html:ye}}),me&&n.createElement(M,{dangerouslySetInnerHTML:{__html:me}}),!Pe&&Ke&&n.createElement(F,null,p.convert(Ke)),n.createElement(j,{isClickable:se,dangerousHed:S,ctaHref:ne||C,hasIcon:Z,productId:Ce,hasGallerySlideBackground:te,hasHotelOrProductType:Se,gtmClickHandler:Ve}),Pe&&Ke&&n.createElement(F,null,p.convert(Ke)),n.createElement(R,{"data-testid":"GallerySlideCaptionDekContainer"},E&&n.createElement(D,{dangerouslySetInnerHTML:{__html:E}}),!Le&&m(K)&&(Te?qe():ze()),je&&n.createElement(O,{hasGallerySlideBackground:te},de&&n.createElement(d,{buttonVariation:o,btnStyle:i,contentType:s,dataAttrs:q,defaultCTAText:$,ctaAtRetailerName:k,isCtaInternal:re,hasPriceSection:le,hasMultipleLines:ee,offers:de,onClickHandler:Ye,hidePriceComponentWhenNoPrice:ae,productId:Ce,showCount:Ne,showLocalisedOffers:Ee,showPriceOnButton:ge,showOfferUrl:ke,showSellerNameBelowButton:he,dropShipSellers:Y,hasGallerySlideBackground:te}),"product"!==s&&n.createElement(V,{ctaText:$,ctaRel:v,ctaHref:C,dataAttrs:q,isCtaInternal:re,dangerousPostCTA:be,dangerousMetaOne:T,dangerousMetaTwo:N,onClickHandler:Ye,promotionText:pe})),Le&&m(K)&&qe())))};q.propTypes={bookmarkMeta:i.shape({slug:i.string,title:i.string}),brand:i.string,btnStyle:i.oneOf(["filled","outlined","text"]),buttonVariation:i.string,className:i.string,contentType:i.string.isRequired,ctaAnalyticsName:i.string,ctaAtRetailerName:i.string,ctaHref:i.string,ctaRel:i.string,ctaText:i.string,dangerousCredit:i.string.isRequired,dangerousDetail:i.string,dangerousHed:i.string,dangerousMetaOne:i.string,dangerousMetaTwo:i.string,dangerousPostCTA:i.string,dangerousPreHeaderTwo:i.string,dataAttrs:i.object,dek:i.array,dropShipSellers:i.array,featureFlags:i.object,hasGallerySlideBackground:i.bool,hasGallerySlideTextPadding:i.bool,hasHotelOrProductType:i.bool,hasMultipleLines:i.bool,hasPhotoBookmark:i.bool,hasPriceSection:i.bool,hasSlideHedIcon:i.bool,hasVoting:i.bool,hedHref:i.string,hidePriceComponentWhenNoPrice:i.bool,isCtaInternal:i.bool,isExternalProduct:i.bool,isHedClickable:i.bool,itemSocialSharesProps:i.shape({showBookmark:i.bool,links:i.array}),name:i.string,offers:i.array,preHeaderOne:i.string.isRequired,productData:i.object,productId:i.string,promotionHed:i.string,promotionText:i.string,showClampedProductDescription:i.bool,showLocalisedOffers:i.bool,showMultipleBuyButtons:i.bool,showOfferUrl:i.bool,showPriceOnButton:i.bool,showSellerNameBelowButton:i.bool,socialDescription:i.string,socialTitle:i.string,variations:i.shape({contentAlign:i.oneOf(["center","left"]).isRequired,hasBackground:i.bool,isOrdered:i.bool,shouldBrandNameBelowHed:i.bool,shouldDekBelowOffer:i.bool,showSlideCount:i.bool})},q.displayName="GallerySlideCaption",e.exports=r(q,{keysToPluck:["featureFlags"]})},30723:(e,t,o)=>{const i=o(5556),n=o(96540),{jsonmlToReact:a,getImageOrientation:r,shouldRenderDek:s}=o(38759),l=o(73275),{GallerySlideCaptionHed:d,GallerySlideCaptionHedText:c,GallerySlideCaptionDek:m,GallerySlideCaptionCreditWrapper:p,GallerySlideWrapper:u,GallerySlideFigure:g,GallerySlideAssetWrapper:h,GallerySlideAssetContainer:b,GallerySlideAssetContainerInner:y,GallerySlideResponsiveAsset:f}=o(55082),w=({contentType:e,dangerousCredit:t,dangerousHed:o,dek:i,image:l,isLazy:w,variationDisplayName:C})=>{const v=JSON.stringify({pattern:"GallerySlideHorizontal",variation:C}),$=l&&{...l},k=$&&r($);return n.createElement(u,{"data-event-boundary":"click","data-in-view":v,"data-event-click":v,hasBackground:!1,shouldOrderedGallery:!1,contentAlign:"left",orientation:"horizontal",image:l,isHorizontal:!0,"data-testid":"GallerySlideWrapper"},n.createElement(g,null,o&&n.createElement(d,null,n.createElement(c,{dangerouslySetInnerHTML:{__html:o}})),s(i)&&n.createElement(m,null,a.convert(i)),$&&n.createElement(h,{orientation:k,contentType:e},n.createElement(b,null,n.createElement(y,null,n.createElement(f,{...$,isLazy:w}),t&&n.createElement(p,{dangerouslySetInnerHTML:{__html:t}}))))))};w.propTypes={contentType:i.string.isRequired,dangerousCredit:i.string.isRequired,dangerousHed:i.string,dek:i.array,image:i.shape(l.propTypes),isLazy:i.bool,variationDisplayName:i.string},w.displayName="GallerySlideHorizontal",e.exports=w},38759:(e,t,o)=>{Object.defineProperty(t,"__esModule",{value:!0}),t.getCTAText=t.getImageOrientation=t.shouldRenderDek=t.jsonmlToReact=void 0;const{default:i}=o(1165),n=o(62839),a=o(20460).A,r=o(39832),s={"callout:button-group":n};t.jsonmlToReact=new i({a:function(e){const{isExternal:t,...o}=e;return{type:t?r:"a",props:o}},"inline-embed":e=>({type:s[e.type],props:e.props})}),t.shouldRenderDek=e=>Array.isArray(e)&&!!e.length,t.getImageOrientation=function(e){let t;return e&&e.segmentedSources?[t]=e.segmentedSources.sm:e&&e.sources&&([t]=Object.values(e.sources)),t&&t.height>t.width?"portrait":"landscape"};const l={article:a.articleCta,product:a.productCta,recipe:a.recipeCta,review:a.reviewCta,venue:a.venueCta,"commerce-product":a.productCta},d=["activity","bar","hotel","restaurant","ship","shop","skiresort","spa","venue"];t.getCTAText=(e,t,o)=>e?.[t]||((e,t)=>{const o=d.includes(e)?l.venue:l[e];return o&&t(o)})(t,o)},63510:(e,t,o)=>{const{asConfiguredComponent:i}=o(12892),n=o(93726);e.exports=i(n,"GallerySlide")},55082:(e,t,o)=>{const{default:i,css:n}=o(75999),{BaseText:a}=o(76955),r=o(73730),{calculateSpacing:s,minScreen:l,getColorStyles:d,getTypographyStyles:c,getLinkStyles:m,maxScreen:p}=o(26865),u=o(48286),{ButtonWrapper:g,ButtonLabel:h,ButtonIconWrapper:b}=o(18974),{BREAKPOINTS:y}=o(96472),f=o(35676),w=o(73275),{ProductOfferListWrapper:C}=o(94037),{ResponsiveImageContainer:v}=o(7228),$=o(87091),k=i.div.withConfig({displayName:"GallerySlideCaptionCtaBlock"})``,x=i.div.withConfig({displayName:"GallerySlideCaptionMetaOneContainer"})`
  ${({theme:e})=>c(e,"typography.definitions.globalEditorial.numerical-small")};
  margin-top: ${s(3)};
  ${({theme:e})=>d(e,"color","colors.consumption.body.standard.subhed")};
`,E=i.div.withConfig({displayName:"GallerySlideCaptionMetaOne"})`
  ${({theme:e})=>c(e,"typography.definitions.globalEditorial.numerical-small")};
  display: inline;
  margin-right: ${s(.5)};
  ${({theme:e})=>d(e,"color","colors.consumption.body.standard.subhed")};
`,S=i.span.withConfig({displayName:"GallerySlideCaptionPromotionText"})`
    &::before {
      content: '\00a0';
    }
`,T=i.div.withConfig({displayName:"GallerySlideCaptionPostCta"})`
  ${({theme:e})=>c(e,"typography.definitions.utility.assistive-text")};
  margin-top: ${s(2)};
  ${({theme:e})=>d(e,"color","colors.consumption.body.standard.body")};
`,N=i.div.withConfig({displayName:"GallerySlideCaptionMetaTwo"})`
  ${({theme:e})=>c(e,"typography.definitions.globalEditorial.context-secondary")};
  margin-top: ${s(1)};
  ${({theme:e})=>d(e,"color","colors.consumption.body.standard.subhed")};
`,I=i(r.Utility).withConfig({displayName:"GallerySlideCaptionButton"})`
  margin-top: ${s(4)};

  .slide-venue & {
    margin-top: 0;
  }
`,B=i.div.withConfig({displayName:"GallerySlideRankingContainerScore"})``,P=i.div.withConfig({displayName:"GallerySlideRankingContainerRank"})``,L=i.div.withConfig({displayName:"GallerySlideRankingContainerWrapper"})``,A=i.span.withConfig({displayName:"GallerySlideCaptionHedText"})``;A.defaultProps={colorToken:"colors.consumption.body.standard.subhed",typeIdentity:"typography.definitions.consumptionEditorial.subhed-aux-primary"};const H=i(a).withConfig({displayName:"GallerySlideCaptionHed"})`
  margin-top: ${s(1.5)};
  margin-bottom: 0;

  .slide-venue & {
    margin-top: ${s(1)};

    .icon {
      transition: transform 0.2s;
      vertical-align: bottom;
    }
  }

  .slide-venue .external-link:hover &,
  .slide-venue .external-link:focus & {
    ${({theme:e})=>d(e,"color","colors.consumption.body.standard.link-hover")};

    .icon {
      transform: translateX(${s(1)});

      path {
        ${({theme:e})=>d(e,"fill","colors.consumption.body.standard.link-hover")};
      }
    }
  }
  ${({theme:e,hasGallerySlideBackground:t})=>t&&`${c(e,"typography.definitions.consumptionEditorial.subhed-aux-secondary")};`}
`;H.defaultProps={as:"h2",colorToken:"colors.consumption.body.standard.subhed",typeIdentity:"typography.definitions.consumptionEditorial.subhed-aux-primary"};const M=i.div.withConfig({displayName:"GallerySlideCaptionBrandAndName"})`
  ${({theme:e})=>c(e,"typography.definitions.consumptionEditorial.subhed-aux-secondary")};
  margin-top: ${s(1)};
  ${({theme:e})=>d(e,"color","colors.consumption.body.standard.body-deemphasized")};

  &:first-child {
    margin-top: ${s(3)};
  }
`,R=i.div.withConfig({displayName:"GallerySlideCaptionOffers"})`
  ${({hasGallerySlideBackground:e})=>e&&`margin-left: -${s(2)};\n     margin-right: -${s(2)};\n  `}
  margin-top: ${s(2)};
  ${p(y.md)} {
    ${({hasGallerySlideBackground:e})=>e&&`margin-top: ${s(3)};`}
  }
`,D=i.div.withConfig({displayName:"GallerySlideCaptionDek"})`
  &,
  & h1,
  & h2 {
    ${({theme:e})=>c(e,"typography.definitions.consumptionEditorial.description-embed")};
    margin-top: ${s(2)};
    ${({hasGallerySlideBackground:e})=>e&&`${l(y.md)}{\n        margin-top: ${s(3)};\n       }`}
    ${({theme:e})=>d(e,"color","colors.consumption.body.standard.body")};

    a:not(.button) {
      ${({theme:e})=>m(e,"colors.consumption.body.standard.link","colors.consumption.body.standard.link-hover")};
    }
  }
  ${({isClampingEnabled:e})=>e?"\n          ul {\n          li:last-child {\n            margin-bottom: 1rem;\n          }\n        }":""}

  ${({showLess:e,isClampingEnabled:t})=>t&&`\n    ${e?"overflow: hidden;":"\n  display: -webkit-box;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  -webkit-box-orient: vertical;\n  -webkit-line-clamp: 3;\n  "}\n`}

  .slide-venue & {
    ${({theme:e})=>c(e,"typography.definitions.consumptionEditorial.body-core")}
    margin-top: ${s(2)};
  }
`,_=i.div.withConfig({displayName:"GallerySlideCaptionDekContainer"})``,O=i.div.withConfig({displayName:"GallerySlideCaptionDetail"})`
  ${({theme:e})=>c(e,"typography.definitions.globalEditorial.context-title")};
  margin-top: ${s(2)};
  ${({theme:e})=>d(e,"color","colors.consumption.body.standard.body-deemphasized")};

  .slide-venue & {
    ${({theme:e})=>c(e,"typography.definitions.globalEditorial.context-primary")};
    ${({theme:e})=>d(e,"color","colors.consumption.body.standard.body-deemphasized")};
  }
`,F=i.span.withConfig({displayName:"GallerySlideCaptionPreHeaderOne"})``,W=i.div.withConfig({displayName:"GallerySlideCaptionPreHeaderOneWrapper"})`
  padding-top: ${s(2)};

  ${({hasGallerySlideTextPadding:e})=>e&&`\n    ${l(y.md)} {\n      padding-top: ${s(1.5)};\n    }`}

  ${({theme:e})=>c(e,"typography.definitions.globalEditorial.numerical-small")};
  ${({theme:e})=>d(e,"color","colors.consumption.body.standard.body-deemphasized")};
`,U=i.div.withConfig({displayName:"GallerySlideCaptionPreHeaderTwo"})`
  ${({theme:e})=>c(e,"typography.definitions.globalEditorial.context-title")};
  margin-top: ${s(3)};
  ${({theme:e})=>d(e,"color","colors.consumption.body.standard.body-deemphasized")};

  .slide-venue & {
    ${({theme:e})=>c(e,"typography.definitions.globalEditorial.context-primary")};
    margin-top: ${s(4)};
  }
`,G=i.div.withConfig({displayName:"GallerySlideCaptionPromotionHed"})``,V=i.div.withConfig({displayName:"GallerySlideCaptionCreditWrapper"})`
  ${({theme:e})=>c(e,"typography.definitions.globalEditorial.context-tertiary")};
  padding-top: ${s(1)};
  ${({theme:e})=>d(e,"color","colors.consumption.body.standard.body-deemphasized")};
`,j=i.div.withConfig({displayName:"GallerySlideFigCaption"})`
  display: block;
  margin: 0;

  a {
    &:not(.button) {
      text-decoration: none;
      ${({theme:e})=>d(e,"color","colors.consumption.body.standard.link")};

      &:hover,
      &:focus {
        text-decoration: underline;
        ${({theme:e})=>d(e,"color","colors.consumption.body.standard.link-hover")};
      }
    }
  }
`,z=i.div.withConfig({displayName:"BookmarkWrapper"})`
  float: right;
  line-height: 0;
  ${$} {
    svg {
      .icon-loader-fill {
        ${d("fill","colors.interactive.base.white")}
      }

      .icon-loader-stroke {
        ${d("stroke","colors.interactive.base.white")}
      }
    }
  }
`,q=i.div.withConfig({displayName:"GallerySlideCaptionWrapper"})`
  ${l(y.md)} {
    grid-column: 1 / -1;
  }
`,K=i(w).withConfig({displayName:"GallerySlideResponsiveAsset"})`
  & {
    ${v} {
      display: block;
      width: 100%;
    }
  }

  & .responsive-image {
    display: block;
  }
`,Y=i(f.Overlay).withConfig({displayName:"GallerySlideSocialIcons"})``,J=i.div.withConfig({displayName:"GallerySlideAssetContainerInner"})`
  position: relative;
`,X=i(J).withConfig({displayName:"GallerySlideNativeShareContainer"})`
  bottom: 20px;
  float: right;

  svg {
    cursor: pointer;
  }
`,Q=i.div.withConfig({displayName:"GallerySlideSocialShareIcon"})`
  position: absolute;
  right: 5px;
  bottom: 35px;
  width: max-content;
`,Z=i.div.withConfig({displayName:"GallerySlideAssetContainer"})``,ee=i.div.withConfig({displayName:"GallerySlideAssetWrapper"})`
  display: block;

  picture {
    width: 100%;
  }

  ${({orientation:e})=>"landscape"===e&&n`
      ${l(y.md)} {
        grid-column: 1 / -1;
      }
    `}

  ${({contentType:e})=>"clip"===e&&n`
      margin: 0;
    `}
`,te=i.figure.withConfig({displayName:"GallerySlideFigure"})`
  width: 100%;

  ${l(y.md)} {
    display: grid;
    grid-template-columns: repeat(6, 1fr);
    column-gap: ${s(3)};
  }
`,oe=e=>e&&n`
    & {
      ${W} {
        ${({theme:e})=>c(e,"typography.definitions.globalEditorial.numerical-large")}
        ${({theme:e})=>d(e,"color","colors.consumption.body.standard.subhed")};
      }

      ${H} {
        margin-top: ${s(1.5)};
      }
    }
  `,ie=(e,t)=>e&&"left"===t&&n`
    & {
      & {
        ${l(y.md)} {
          ${W} {
            margin-top: ${s(2)};
            margin-right: ${s(3)};
          }

          ${U} {
            margin-top: ${s(3)};
          }
        }
      }
    }
  `,ne=i.div.withConfig({displayName:"GallerySlideWrapper"})`
  & {
    margin-bottom: ${s(5)};
  }
  ${({hasGallerySlideBackground:e})=>e&&n`
      ${({theme:e})=>d(e,"background-color","colors.background.light")};

      && {
        margin-bottom: ${s(8)};
        ${p(y.md)} {
          margin-bottom: ${s(6)};
        }
      }
    `}
  ${({hasBackground:e})=>e&&n`
      ${({theme:e})=>d(e,"background-color","colors.consumption.body.standard.bg-card")};

      margin: 0 ${s(3)} ${s(2)};
      padding-bottom: ${s(6)};

      ${l(y.md)} {
        margin: 0 0 ${s(12)};
      }

      + .gallery-slide__cm-container {
        margin: ${s(12)} 0;
      }

      ${te} {
        margin: 0;
      }

      ${q} {
        ${l(y.md)} {
          grid-column: 1 / -1;
        }
      }

      ${j} {
        margin-right: ${s(2)};
        margin-left: ${s(2)};

        ${l(y.md)} {
          margin-right: ${s(6)};
          margin-left: ${s(6)};
        }
      }
    `}
  ${({hasBackground:e,contentAlign:t})=>!e&&"left"===t&&n`
      & {
        ${Z} {
          justify-content: flex-start;
        }
      }
    `}
    ${({hasBackground:e})=>!e&&n`
      & {
        ${te} {
          margin: 0;
        }

        ${q} {
          ${({hasGallerySlideBackground:e})=>!e&&"margin: 0 22px;"}
          ${l(y.lg)} {
            margin: 0;
          }
          ${p(y.md)} {
            ${({hasCaptionMargin:e})=>!e&&"margin: 0;"}
          }
        }
      }
    `}

  ${({hasBackground:e,orientation:t})=>e&&"landscape"===t&&n`
      ${ee} {
        width: 100%;
        height: 100%;
      }
    `}
    ${({hasBackground:e,orientation:t})=>!e&&"portrait"===t&&n`
      & ${ee} {
        display: block;

        ${Z} {
          display: block;
          justify-content: center;

          ${v} {
            width: auto;
          }
        }

        ${l(y.md)} {
          grid-column: 1 / -1;
        }
      }
    `}

    ${({hasBackground:e,orientation:t})=>e&&"portrait"===t&&n`
      & ${ee} {
        position: relative;
        grid-column: 1 / -1;
        padding-bottom: 100%;
        height: 0;

        ${J} {
          height: 100%;
        }

        ${Z} {
          position: absolute;
          top: 0;
          right: 0;
          bottom: 0;
          left: 0;
          ${({theme:e})=>d(e,"background-color","colors.consumption.body.standard.bg-card")};
        }

        ${({theme:e})=>d(e,"background-color","colors.consumption.body.standard.bg-photo")};

        &::before {
          display: block;
          padding-top: 100%;
          width: 100%;
          content: '';
        }

        ${v} {
          margin: auto;
          max-width: 100%;
          max-height: 100%;
        }
      }
    `}

    ${({hasBackground:e,orientation:t,image:o})=>e&&"portrait"===t&&o&&n`
      & ${ee} {
        ${K} {
          display: block;
          padding-bottom: 0;
          width: 100%;
          height: 100%;
          text-align: center;

          img${v} {
            display: inline-block;
            width: auto;
            max-width: 100%;
            height: 100%;
          }
        }
      }
    `}
    
    ${({hasBackground:e,orientation:t,contentAlign:o})=>!e&&"left"===o&&"portrait"===t&&n`
      ${ee} {
        justify-content: flex-start;
      }
    `}

  ${({shouldOrderedGallery:e})=>oe(e)}
  ${({shouldOrderedGallery:e,contentAlign:t})=>ie(e,t)}
    
  ${({showMultipleBuyButtons:e})=>e&&n`
      & {
        .product-offer__cta-block .product-offer__buy-button {
          width: 100%;

          ${l(y.md)} {
            width: 50%;
          }
        }

        .product-offer__buy-button-side {
          width: 100%;
        }
      }
    `}


    ${({awardList:e})=>e&&n`
      & {
        display: flex;
        margin-bottom: 0;
      }

      ${te} {
        display: grid;
        grid-template-rows: auto auto;
        column-gap: ${s(3)};
        border-top: 1px solid;
        ${({theme:e})=>d(e,"border-color","colors.consumption.body.standard.divider")};
        padding: ${s(2)} 0;

        ${l(y.sm)} {
          grid-template-columns: 3fr 3fr;
        }

        ${l(y.md)} {
          grid-template-columns: repeat(6, 1fr);
        }

        ${ee} {
          grid-column: 1/4;
          grid-row: 1/5;
          order: 0;

          ${l(y.sm)} {
            grid-column: 1/1;
            grid-row: 1/1;
            margin-bottom: ${s(2)};
          }

          ${l(y.md)} {
            grid-column: 1/4;
            grid-row: 1/5;
            margin-bottom: 0;
          }
        }

        ${L} {
          display: flex;
          grid-column: 4/-1;
          grid-row: 1/1;
          margin-bottom: ${s(2)};

          div {
            ${({theme:e})=>c(e,"typography.definitions.globalEditorial.numerical-large")}
          }

          ${l(y.sm)} {
            grid-column: 2/3;
            grid-row: 1/1;
            align-items: center;
          }

          ${l(y.md)} {
            grid-column: 4/-1;
            grid-row: 1/1;
          }
        }

        ${P} {
          border-right: 1px solid;
          ${({theme:e})=>d(e,"border-color","colors.consumption.body.standard.divider")};
          padding-right: ${s(2)};

          h2 {
            ${({theme:e})=>c(e,"typography.definitions.globalEditorial.context-secondary")}
          }
        }

        ${B} {
          padding-left: ${s(2)};

          h2 {
            ${({theme:e})=>c(e,"typography.definitions.globalEditorial.context-secondary")}
          }
        }

        ${H} {
          grid-column: 4/-1;
          grid-row: 2/2;
          margin-top: 0;

          a {
            ${({theme:e})=>m(e,"colors.consumption.body.standard.link","colors.consumption.body.standard.link-hover","navigation")};
          }

          ${l(y.sm)} {
            grid-column: 1/3;
          }

          ${l(y.md)} {
            grid-column: 4/-1;
            grid-row: 2/2;
          }
        }

        ${D} {
          grid-column: 4/-1;
          margin: 0;
          ${({theme:e})=>d(e,"color","colors.consumption.body.standard.body-deemphasized")};

          ${l(y.sm)} {
            grid-column: 1/3;
          }

          ${l(y.md)} {
            grid-column: 4/-1;
          }
        }

        ${D} p {
          grid-column: 4/6;
          grid-row: 3/3;
          margin-top: 0;
        }

        ${C} {
          grid-column: 4/6;
          width: 160px;

          ${p(y.md)} {
            grid-column: 1/-1;
            width: 100%;
          }

          .product-offer__buy-button {
            margin-top: ${s(2)};

            ${p(y.md)} {
              width: 100%;
            }
          }
        }
      }
    `}

    
    ${({isHorizontal:e})=>e&&n`
      ${te} {
        display: grid;

        ${H} {
          margin-top: 0;
          margin-bottom: 0.2em;
        }

        ${D} p {
          margin-top: 0;
        }

        ${l(y.sm)} {
          ${ee} {
            grid-column: 1/-1;
            order: 0;
          }

          ${H} {
            grid-column: 1/-1;
            order: 0;
          }

          ${D} {
            grid-column: 1/-1;
            order: 1;
          }
        }

        ${l(y.lg)} {
          grid-template-rows: auto 1fr;

          ${ee} {
            grid-column: 4/-1;
            grid-row: 1/-1;
            order: 0;
          }

          ${H} {
            grid-column: 1/4;
            grid-row: 1/1;
            order: 0;
          }

          ${D} {
            grid-column: 1/4;
            grid-row: 2/-1;
            order: 0;
          }
        }
      }
    `}

    ${({hasVoting:e})=>e&&n`
      & {
        margin-bottom: 0;
      }

      ${D} {
        p {
          margin-bottom: 0;
        }
      }
    `}
`,ae=i.figcaption.withConfig({displayName:"GallerySlideFigCaptionWrapper"})`
  ${({shouldOrderedGallery:e})=>oe(e)}
  ${({shouldOrderedGallery:e,contentAlign:t})=>ie(e,t)}
  ${({hasGallerySlideBackground:e})=>e&&`padding: 0 ${s(2)};`}
  ${({contentAlign:e})=>"left"===e&&n`
      text-align: left;
      ${V} {
        text-align: left;
      }
    `}

  ${({contentAlign:e})=>"center"===e&&n`
      text-align: center;
      ${V} {
        text-align: center;
      }
    `}
`,re=i(u).withConfig({displayName:"GallerySlideCaptionClampedDek"})`
  && {
    ${g} {
      transform-origin: center;
      ${({showLess:e})=>e?`margin: -${s(1)} 0 ${s(2)} 0;`:`margin: ${s(1)} 0 ${s(2)} 0;`}
      padding: 0;
      min-width: auto;
      height: 24px;
    }
    ${h} {
      padding: 0;
      width: 100%;
      text-align: left;
      ${c("typography.definitions.utility.button-bulletin")};
      ${({theme:e})=>`  ${d(e,"color","colors.interactive.base.black")};`};
    }
  }
  ${b} {
    svg {
      width: 24px;
      height: 24px;
    }
    padding: 0;
  }
`;e.exports={BookmarkWrapper:z,GallerySlideWrapper:ne,GallerySlideFigure:te,GallerySlideAssetWrapper:ee,GallerySlideAssetContainer:Z,GallerySlideAssetContainerInner:J,GallerySlideSocialIcons:Y,GallerySlideResponsiveAsset:K,GallerySlideCaptionWrapper:q,GallerySlideFigCaptionWrapper:ae,GallerySlideFigCaption:j,GallerySlideCaptionCreditWrapper:V,GallerySlideCaptionPreHeaderOneWrapper:W,GallerySlideCaptionPreHeaderOne:F,GallerySlideCaptionPreHeaderTwo:U,GallerySlideCaptionPromotionHed:G,GallerySlideCaptionDekContainer:_,GallerySlideCaptionDetail:O,GallerySlideCaptionDek:D,GallerySlideCaptionOffers:R,GallerySlideCaptionBrandAndName:M,GallerySlideCaptionHed:H,GallerySlideCaptionHedText:A,GallerySlideRankingContainerWrapper:L,GallerySlideRankingContainerRank:P,GallerySlideRankingContainerScore:B,GallerySlideCaptionCtaBlock:k,GallerySlideCaptionMetaOneContainer:x,GallerySlideCaptionMetaOne:E,GallerySlideCaptionPromotionText:S,GallerySlideCaptionMetaTwo:N,GallerySlideCaptionButton:I,GallerySlideCaptionPostCta:T,GallerySlideNativeShareContainer:X,GallerySlideSocialShareIcon:Q,GallerySlideCaptionClampedDek:re}},20460:(e,t,o)=>{const i=o(3442);t.A=(0,i.defineMessages)({articleCta:{id:"GallerySlide.ArticleCta",defaultMessage:"View Story",description:"GallerySlide component article text",isConfigurable:!0},productCta:{id:"GallerySlide.ProductCta",defaultMessage:"Shop Now",description:"GallerySlide component product text",isConfigurable:!0},recipeCta:{id:"GallerySlide.RecipeCta",defaultMessage:"View Recipe",description:"GallerySlide component recipe text",isConfigurable:!0},reviewCta:{id:"GallerySlide.ReviewCta",defaultMessage:"Read More",description:"GallerySlide component review text",isConfigurable:!0},venueCta:{id:"GallerySlide.VenueCta",defaultMessage:"Book Now",description:"GallerySlide component venue text",isConfigurable:!0},venueSellerPreviewText:{id:"GallerySlide.VenueSellerPreviewText",defaultMessage:"Powered By:",description:"Seller preview"},productOfferCTAText:{id:"GallerySlide.DefaultCTAText",defaultMessage:"Book Now",description:"Cta text for product offer list"}})},93726:(e,t,o)=>{const{asVariation:i}=o(81372),n=o(25939),a=o(30723);n.CardLeft=i(n,"CardLeft",{contentAlign:"left",hasBackground:!0,hasCaption:!0,hasCaptionMargin:!0,isOrdered:!1}),n.CardCenter=i(n,"CardCenter",{contentAlign:"center",hasBackground:!0,hasCaption:!0,hasCaptionMargin:!0,isOrdered:!1}),n.CardOrderedLeft=i(n,"CardOrderedLeft",{contentAlign:"left",hasBackground:!0,hasCaption:!0,hasCaptionMargin:!0,isOrdered:!0}),n.CardOrderedCenter=i(n,"CardOrderedCenter",{contentAlign:"center",hasBackground:!0,hasCaption:!0,hasCaptionMargin:!0,isOrdered:!0}),n.ItemCenter=i(n,"ItemCenter",{contentAlign:"center",hasBackground:!1,hasCaption:!0,isOrdered:!1,hasCaptionMargin:!1}),n.ItemCenterNoCaption=i(n,"ItemCenterNoCaption",{contentAlign:"center",hasBackground:!1,hasCaption:!1,hasCaptionMargin:!1,isOrdered:!1}),n.ItemLeft=i(n,"ItemLeft",{contentAlign:"left",hasBackground:!1,hasCaption:!0,isOrdered:!1,hasCaptionMargin:!1}),n.ItemLeftMultipleLine=i(n,"ItemLeftMultipleLine",{contentAlign:"left",hasBackground:!1,hasCaption:!0,hasCaptionMargin:!1,isOrdered:!1,hasMultipleLines:!0}),n.ItemLeftCaptionAbove=i(n,"ItemLeftCaptionAbove",{contentAlign:"left",hasBackground:!1,hasCaption:!0,hasCaptionMargin:!1,isOrdered:!1,shouldBrandNameBelowHed:!0}),n.ItemLeftCaptionAboveMultipleButtons=i(n,"ItemLeftCaptionAboveMultipleButtons",{contentAlign:"left",hasBackground:!1,hasCaption:!0,hasCaptionMargin:!1,isOrdered:!1,shouldBrandNameBelowHed:!0},{buttonVariation:"Primary",btnStyle:"outlined",showMultipleBuyButtons:!0,showPriceOnButton:!0,showSlideCount:!0}),n.CardLeftWithCaptionAboveMultipleButtons=i(n,"CardLeftWithCaptionAboveMultipleButtons",{contentAlign:"left",hasBackground:!0,hasCaption:!0,hasCaptionMargin:!0,isOrdered:!1},{buttonVariation:"Primary",btnStyle:"outlined",showMultipleBuyButtons:!0,showPriceOnButton:!0,showSlideCount:!0}),n.CardCenterWithCaptionAboveMultipleButtons=i(n,"CardCenterWithCaptionAboveMultipleButtons",{contentAlign:"center",hasBackground:!0,hasCaption:!0,hasCaptionMargin:!0,isOrdered:!1},{buttonVariation:"Primary",btnStyle:"outlined",showMultipleBuyButtons:!0,showPriceOnButton:!0,showSlideCount:!0}),n.ItemLeftCaptionAboveMultipleButtonsWithPrice=i(n,"ItemLeftCaptionAboveMultipleButtonsWithPrice",{contentAlign:"left",hasBackground:!0,hasCaption:!0,hasCaptionMargin:!1,isOrdered:!1,shouldBrandNameBelowHed:!1,shouldDekBelowOffer:!0},{buttonVariation:"Utility",showMultipleBuyButtons:!0,showPriceOnButton:!0,hasPriceSection:!0,showSellerNameBelowButton:!0}),n.ItemOrderedCenter=i(n,"ItemOrderedCenter",{contentAlign:"center",hasBackground:!1,hasCaption:!0,hasCaptionMargin:!1,isOrdered:!0}),n.ItemOrderedLeft=i(n,"ItemOrderedLeft",{contentAlign:"left",hasBackground:!1,hasCaption:!0,hasCaptionMargin:!1,isOrdered:!0}),n.NoCaption=i(n,"NoCaption",{contentAlign:"left",hasBackground:!1,hasCaption:!1,hasCaptionMargin:!0,isOrdered:!0}),n.SplitScreenImageRight=i(a,"SplitScreenImageRight",{}),n.ItemLeftCaptionAboveMultipleButtonsWithDekBelowOffer=i(n,"ItemLeftCaptionAboveMultipleButtonsWithDekBelowOffer",{contentAlign:"left",hasBackground:!1,hasCaption:!0,hasCaptionMargin:!1,isOrdered:!1,shouldBrandNameBelowHed:!0,shouldDekBelowOffer:!0},{buttonVariation:"Primary",btnStyle:"outlined",showMultipleBuyButtons:!0,showPriceOnButton:!0,showSlideCount:!0}),e.exports=n},84009:(e,t,o)=>{const i=o(32485),n=o(5556),a=o(96540),r=o(97200),s=o(58156),l=o(86659),{GroupCalloutWrapper:d,GroupCalloutTitle:c}=o(68426),{trackComponent:m}=o(92716),p={};p[1]=l.EvenAny,p[2]=l.EvenTwo,p[3]=l.EvenThree,p[4]=l.EvenFour;const u=({className:e,children:t,childTypes:o,hasThreeColumnsOnMobile:n,heading:l,isUpcEnabled:u,isXSmallGroup2:g,name:h,variations:b,showDangerousDek:y,variationName:f})=>{a.useEffect((()=>{m("GroupCallout",f)}),[f]);const w=o.some((e=>"instagram"===e)),C=o.some((e=>"product"===e)),v=o.some((e=>"article"===e)),$=o.some((e=>"image"===e));let k,x;const E=/^h[1-6]$/,S=a.Children.toArray(t).find((e=>{const{type:t}=e;return"string"==typeof t&&E.test(t)}));x=a.Children.toArray(t).filter((e=>!E.test(e.type)));let T="div";const N=b.childCountPerRow??a.Children.count(t);let I=!1;C&&(I=!0,T=N>=4?p[4]:p[N]);const B=i("callout callout--group",`callout--${h}`,e);v&&(k="article",x=a.Children.map(x,(e=>a.cloneElement(e,{...e.props,showButton:!1,showByline:!0,showRubric:!0,variations:{layout:"side-by-side"}}))));const{hasRowGap:P,showSingleCol:L}=b,A=k?l[k]:null,H=S?S.props.children:A;return a.createElement(d,{as:T,className:B,containsInstagram:w,containsProducts:C,containsArticles:v,hasGridMargins:I,hasRowGap:P,hasThreeColumnsOnMobile:n,isUpcEnabled:u,isFullBleed:!C&&b.fullBleed,isXSmallGroup2:g,"data-testid":"GroupCalloutWrapper",showSingleCol:L,showDangerousDek:y},H&&a.createElement(c,{"data-testid":"GroupCalloutTitle"},H),a.Children.map(x,((e,t)=>{const o=$?`callout--group-item-${s(e,"props.image.id")}`:r("callout--group-item-");return a.cloneElement(e,{index:t,key:o,className:`callout--group-item callout--group-item-${t+1}`})})))};u.defaultProps={childTypes:[],hasThreeColumnsOnMobile:!1,heading:{},isXSmallGroup2:!1,showDangerousDek:!1,variations:{isEven:!1,fullBleed:!1}},u.propTypes={children:n.node.isRequired,childTypes:n.array,className:n.string,hasThreeColumnsOnMobile:n.bool,heading:n.object,isUpcEnabled:n.bool,isXSmallGroup2:n.bool,name:n.string,showDangerousDek:n.bool,variationName:n.string,variations:n.shape({isEven:n.bool,fullBleed:n.bool,childCountPerRow:n.number,hasRowGap:n.bool,showSingleCol:n.bool})},u.displayName="GroupCallout",e.exports=u},31830:(e,t,o)=>{const{asConfiguredComponent:i}=o(12892),n=o(9566);e.exports=i(n,"GroupCallout")},68426:(e,t,o)=>{const{default:i,css:n}=o(75999),{BaseText:a}=o(76955),{calculateSpacing:r,minScreen:s,styledProperty:l,minMaxScreen:d,getColorStyles:c,getTypographyStyles:m,maxScreen:p}=o(26865),{BREAKPOINTS:u}=o(96472),{ProductEmbedHed:g,ProductEmbedDek:h}=o(53985),b=i.div.withConfig({displayName:"GroupCalloutWrapper"})`
  /* NOTE: Specificity required because of containsArticles */
  && {
    display: grid;
    grid-column-gap: ${({isUpcEnabled:e})=>e?r(2):"20px"};
    grid-row-gap: ${({hasRowGap:e})=>e?"1rem":0};
    margin: 0;
    width: 100%;

    @media (max-width: ${u.md}) {
      grid-column-gap: ${({isUpcEnabled:e})=>e?r(1):"20px"};
    }
  }

  &.grid-even.grid-items-2 {
    ${p(u.md)} {
      grid-template-columns: ${({showSingleCol:e})=>e?"1fr":""};
    }
  }

  .responsive-cartoon {
    &::before {
      ${({theme:e})=>c(e,"border-color","colors.consumption.body.standard.divider")};

      display: inline-block;
      grid-column: 1/-1;
      border-width: 0 0 1px;
      border-style: solid;
      height: 0;
      content: '';
    }

    &::after {
      ${({theme:e})=>c(e,"border-color","colors.consumption.body.standard.divider")};
      display: inline-block;
      grid-column: 1/-1;
      border-width: 1px 0 0;
      border-style: solid;
      height: 0;
      content: '';
    }
  }

  .responsive-cartoon__caption {
    ${m("typography.definitions.globalEditorial.context-secondary")}
    margin-top: 0;
  }

  ${({hasGridMargins:e})=>e?`\n      && {\n        margin-bottom: ${r(3)};\n        margin-top: ${r(3)};\n\n        ${s(u.md)} {\n          margin-bottom: ${r(6)};\n          margin-top: ${r(6)};\n        }\n      }\n      `:""}

  ${({isUpcEnabled:e})=>e?"\n      && {\n        margin-bottom: 0;\n        margin-top: 0;\n      }\n      ":""}


  &.callout--group-2,
  &.callout--group-3,
  &.callout--group-4 {
    ${g} {
      ${m("typography.definitions.consumptionEditorial.subhed-aux-secondary")}
    }
  }

  &.callout--group-2 {
    ${l("containsInstagram",!0,"grid-template-columns: repeat(auto-fit, minmax(326px, 1fr));")}
  }

  ${l("containsProducts",!0,"margin-bottom: unset;")}
  .product-embed.product-embed--image-top {
    ${e=>!e&&`${h} {\n        display: none;\n      }`};
  }

  .product-embed.product-embed--no-bottom-padding {
    ${s(u.md)} {
      grid-column: unset;
    }
  }

  .callout--group-item {
    margin: 0;

    &.product-embed {
      height: 100%;
    }
  }

  p {
    margin: 0;
  }

  ${s(u.md)} {
    &.callout--group-2 {
      grid-template-columns: repeat(2, 1fr);
      ${l("isXSmallGroup2",!0,"margin: 0 auto; width: 50%;")}
    }

    &.callout--group-3 {
      grid-template-columns: repeat(3, 1fr);
    }

    &.callout--group-4 {
      grid-template-columns: repeat(4, 1fr);
    }
  }

  ${({hasThreeColumnsOnMobile:e})=>e?`\n        ${p(u.md)} {\n          &.callout--group-3 {\n            grid-template-columns: repeat(3, 1fr);\n          }\n        `:""}

  ${l("isFullBleed",!0,`\n    ${d(u.md,u.xl)} {\n      position: relative;\n      left: 50%;\n      grid-gap: unset;\n      margin-left: -50vw;\n      width: 100vw;\n\n      .caption {\n        margin-right: ${r(1)};\n        margin-left: ${r(1)};\n      }\n    }\n  `)}

  figure.callout--group-item {
    margin: 0;
  }

  ${l("containsArticles",!0,n`
      margin-top: ${r(4)};
      padding-top: ${r(2)};

      ${s(u.md)} {
        margin-top: ${r(1)};
      }

      &.callout--inset-left,
      &.callout--inset-right {
        border-width: 2px 0 0;
        border-style: solid;
        ${({theme:e})=>c(e,"border-color","colors.consumption.body.standard.display-texture")};

        .content-card-embed--side-by-side {
          display: grid;
          grid-column-gap: ${r(3)};
          grid-template-columns: 75px auto;
        }

        .content-card-embed__image {
          margin-bottom: 0;
        }

        .content-card-embed__hed {
          ${m("typography.definitions.discovery.hed-bulletin-primary")}
          margin-bottom: ${r(1)};
        }

        .content-card-embed__hed-link {
          &:link,
          &:visited {
            text-decoration: none;
            ${({theme:e})=>c(e,"color","colors.consumption.body.standard.subhed")};
          }

          &:active,
          &:focus,
          &:hover {
            text-decoration: underline;
            ${({theme:e})=>c(e,"color","colors.consumption.body.standard.subhed")};
          }
        }

        .content-card-embed__byline-authors {
          text-align: left;
        }

        .content-card-embed__rubric {
          ${m("typography.definitions.globalEditorial.context-primary")}
          ${({theme:e})=>c(e,"color","colors.consumption.body.standard.display-signature")};
        }

        .content-card-embed {
          background-color: transparent;
          padding: ${r(2)} 0 0;

          &:not(:last-child) {
            border-width: 1px;
            border-style: solid;
            ${({theme:e})=>c(e,"border-color","colors.consumption.body.standard.divider")};
            padding-bottom: ${r(2)};
          }
        }
      }
    `)}
`,y=i(a).withConfig({displayName:"GroupCalloutTitle"})`
  border-width: 0 0 2px;
  border-style: solid;
  padding: 0 0 ${r(2)};
`;y.defaultProps={as:"h2",colorToken:"colors.consumption.body.standard.display-texture",typeIdentity:"typography.definitions.discovery.subhed-section-tertiary"},e.exports={GroupCalloutWrapper:b,GroupCalloutTitle:y}},9566:(e,t,o)=>{const{asVariation:i}=o(81372),n=o(84009);n.Default=i(n,"Default",{isEven:!1,fullBleed:!1}),n.Even=i(n,"Even",{isEven:!0,fullBleed:!1}),n.FullBleed=i(n,"FullBleed",{isEven:!1,fullBleed:!0}),n.OnlyTwo=i(n,"OnlyTwo",{isEven:!0,fullBleed:!1,childCountPerRow:2,hasRowGap:!0,showSingleCol:!0},{name:"group-2"}),e.exports=n},77509:(e,t,o)=>{const i=o(32485),n=o(5556),a=o(96540),{useState:r,useEffect:s,useContext:l}=a,{useIntl:d}=o(3442),{ConsentContext:c}=o(85438),m=o(73730),p=o(12046),u=o(83561),g=o(43657),{getConsentLevel:h,getSandboxAttributes:b,getUrlDomain:y,isSameDomain:f}=o(35833),w=o(87566).A,C=o(152),{trackComponent:v}=o(92716),{IframeEmbedWrapper:$,IframeEmbedContainer:k,IframeEmbedAspectRatioWrapper:x,IframeAudioTagWrapper:E,IframeDangerousDek:S,IframeAudioIconBox:T}=o(34980),N=({attributes:e,audioTagIconTitle:t,audioTagIncludeUrls:o,dangerousDek:n,className:N,dangerousCaption:I,sandbox:B,shouldAllowFullScreen:P,shouldApplyAspectRatio:L,title:A,url:H,height:M,mobileHeight:R,width:D,options:_,hasOptions:O,variations:F,shouldValidateAudmPlayer:W,variationName:U})=>{a.useEffect((()=>{v("IframeEmbed",U)}),[U]);const G=l(c),{formatMessage:V}=d(),j=y(H),z=L||f(j,"youtube.com")||f(j,"youtube-nocookie.com")||f(j,"youtu.be")||f(j,"wirewax.com"),q=P||f(j,"wirewax.com"),K=f(j,"redditmedia.com");s((()=>{K&&(()=>{if(!document.getElementById("reddit-embed")){const e=document.createElement("script");e.id="reddit-embed",e.className="reddit-embed",e.src="https://embed.reddit.com/widgets.js",document.body.appendChild(e)}})()}),[K]);const Y=M||"300px",J=D||void 0,X=b(H,B),Q=h(H),Z=!1===Q||G[Q],ee=F?.hasAudioTag&&H.includes("audm.")&&W,[te,oe]=r(!ee);return s((()=>{const e=e=>{const{origin:t,data:o}=e;if(t.includes("audm.")){const{context:e,event:t}=JSON.parse(o);"player.js"===e&&"ready"===t&&oe(!0)}};return ee&&window.addEventListener("message",e),()=>{window.removeEventListener("message",e)}}),[ee]),a.createElement($,{...e,"data-testid":"IframeEmbed",className:i("iframe-embed",N),hasOptions:O,contentAlign:F.contentAlign},a.createElement(k,{"data-testid":"IframeEmbedContainer"},Z?a.createElement(a.Fragment,null,F?.hasAudioTag&&o.some((e=>H.includes(e)))&&te&&a.createElement(E,null,a.createElement(T,null,a.createElement(g,{headphoneIconTitle:t})),a.createElement(S,{dangerouslySetInnerHTML:{__html:n||V(w.dangerousDek)}})),a.createElement(x,{applyAspectRatio:z},K?a.createElement("div",{className:"lazyload"},a.createElement("blockquote",{className:"reddit-embed-bq"},a.createElement("a",{className:"reddit",href:H},A||V(w.title)))):a.createElement(C,{"data-testid":"IframeEmbedContent",height:Y,mobileHeight:R,width:J,sandboxAttributes:X,title:A||V(w.title),src:H,shouldAllowFullScreen:q}))):a.createElement(u,{consentBannerHeader:w.consentBannerHeader,hasConsent:Z,url:H}),I&&a.createElement(p,{dangerousCaptionText:I,captionAlign:F.captionAlign}),_&&_.reduce(((e,{name:t,url:o})=>{if(t&&o){const i=()=>window.open(o,"_blank");e.push(a.createElement(m,{ariaLabel:V(w.ariaLabel,{name:t}),key:t,label:t,onClickHandler:i,role:"link"}))}return e}),[])))};N.propTypes={attributes:n.object,audioTagIconTitle:n.string,audioTagIncludeUrls:n.arrayOf(n.string),className:n.string,dangerousCaption:n.string,dangerousDek:n.string,hasOptions:n.bool,height:n.string,isLazyLoaded:n.bool,mobileHeight:n.string,options:n.arrayOf(n.shape({name:n.string.isRequired,url:n.string.isRequired})),sandbox:n.string,shouldAllowFullScreen:n.bool,shouldApplyAspectRatio:n.bool,shouldValidateAudmPlayer:n.bool,title:n.string,url:n.string.isRequired,variationName:n.string,variations:n.shape({contentAlign:n.oneOf(["center","left","right"]),captionAlign:n.oneOf(["center","left","right"]),hasAudioTag:n.bool}),width:n.string},N.defaultProps={audioTagIncludeUrls:[],hasOptions:!1,height:"766",isLazyLoaded:!0,mobileHeight:"",sandbox:"allow-scripts",shouldAllowFullScreen:!1,shouldApplyAspectRatio:!1,shouldValidateAudmPlayer:!1,variations:{contentAlign:"center",hasAudioTag:!1},width:"766"},N.displayName="IframeEmbed",e.exports=N},152:(e,t,o)=>{const i=o(96540),n=o(5556);o(86879);const{IframeEmbedContent:a}=o(34980),r=({sandboxAttributes:e,shouldAllowFullScreen:t,src:o,title:n,height:r,mobileHeight:s,width:l})=>i.createElement(a,{className:"IframeEmbedContent",height:r,mobileHeight:s,width:l,sandbox:e,title:n,src:o,allowFullScreen:t,allow:"autoplay *; encrypted-media *; clipboard-write; autoplay; fullscreen; picture-in-picture"});r.propTypes={height:n.string,mobileHeight:n.string,sandboxAttributes:n.string,shouldAllowFullScreen:n.bool,src:n.string.isRequired,title:n.string,width:n.string},r.displayName="IframeEmbedContent",e.exports=r},62997:e=>{const t=new Set(["strictlyNecessary","performance","functional","targeting","socialMedia"]);e.exports={consentLevels:t,contentDomains:{"airfoil-assets.condenastdigital.com":{sandbox:["allow-same-origin","allow-popups","allow-popups-to-escape-sandbox"]},"assets.pinterest.com":{sandbox:["allow-scripts","allow-popups"]},"audm.herokuapp.com":{consent:!1,sandbox:["allow-same-origin","allow-popups"]},"bandcamp.com":{sandbox:["allow-same-origin","allow-popups"]},"bizzabo.com":{sandbox:["allow-same-origin","allow-popups"]},"blingby.com":{sandbox:["allow-same-origin"]},"codepen.io":{sandbox:["allow-same-origin"]},"conde-nast.msgfocus.com":{sandbox:["allow-forms","allow-same-origin","allow-popups"]},"condenast.jotform.com":{sandbox:["allow-forms","allow-popups","allow-top-navigation"]},"dailymotion.com":{sandbox:["allow-same-origin"]},"datawrapper.dwcdn.net":{sandbox:["allow-same-origin"]},"docs.google.com":{sandbox:["allow-forms"]},"documentcloud.org":{sandbox:["allow-popups"]},"elevenlabs.io":{sandbox:["allow-same-origin"]},"embed.music.apple.com":{sandbox:["allow-scripts","allow-forms","allow-popups","allow-same-origin","allow-storage-access-by-user-activation","allow-top-navigation-by-user-activation"]},"embed.podcasts.apple.com":{sandbox:["allow-scripts","allow-forms","allow-popups","allow-same-origin","allow-storage-access-by-user-activation","allow-top-navigation-by-user-activation"]},"embed.ted.com":{sandbox:["allow-scripts","allow-same-origin"]},"eventbrite.it":{sandbox:["allow-scripts","allow-same-origin"]},"eventbrite.com":{sandbox:["allow-scripts","allow-same-origin"]},"facebook.com":{sandbox:["allow-same-origin"]},"flourish.studio":{sandbox:["allow-same-origin"]},"form.jotform.com":{sandbox:["allow-forms"]},"fw.tv":{sandbox:["allow-same-origin"]},"giphy.com":{sandbox:["allow-same-origin"]},"google.com":{sandbox:["allow-popups"]},"iheart.com":{sandbox:["allow-same-origin"]},"infogram.com":{sandbox:["allow-same-origin"]},"interactives.ap.org":{sandbox:["allow-same-origin","allow-scripts"]},"interactive.vanityfair.com":{sandbox:["allow-scripts","allow-same-origin"]},"interactive-stag.vanityfair.com":{sandbox:["allow-scripts","allow-same-origin"]},"knotch-cdn.com":{sandbox:["allow-same-origin","allow-popups","allow-popups-to-escape-sandbox"]},"labs.vogue.es":{sandbox:["allow-same-origin","allow-popups","allow-popups-to-escape-sandbox","allow-forms","allow-top-navigation"]},"link.gq-magazin.de":{sandbox:["allow-forms"]},"link.gqmagazine.fr":{sandbox:["allow-modals","allow-forms","allow-popups","allow-same-origin"]},"link.admagazine.fr":{sandbox:["allow-modals","allow-forms","allow-popups","allow-same-origin"]},"link.vanityfair.fr":{sandbox:["allow-modals","allow-forms"]},"link.vogue.fr":{sandbox:["allow-forms"]},"link.vogue.it":{sandbox:["allow-forms"]},"livescale.tv":{sandbox:["allow-same-origin"]},"media.mtvnservices.com":{sandbox:["allow-same-origin"]},"megaphone.fm":{sandbox:["allow-popups","allow-same-origin"]},"mixcloud.com":{sandbox:["allow-same-origin"]},"newyorker.com":{sandbox:["allow-same-origin"]},"platform.livex.tv":{sandbox:["allow-scripts","allow-same-origin"]},"player.spokenlayer.net":{sandbox:["allow-same-origin"]},"player.vimeo.com":{sandbox:["allow-same-origin"]},"redditmedia.com":{sandbox:["allow-same-origin","allow-popups"]},"sber-zvuk.com":{sandbox:["allow-same-origin","allow-storage-access-by-user-activation"]},"sdqk.me":{sandbox:["allow-same-origin","allow-popups"]},"sketchfab.com":{sandbox:["allow-same-origin"]},"soundcloud.com":{sandbox:["allow-same-origin"]},"spreaker.com":{sandbox:["allow-same-origin"]},"st.avsplow.com":{sandbox:["allow-scripts","allow-same-origin"]},"static.condenast.ru":{sandbox:["allow-popups","allow-same-origin"]},"curiosity.condenast.ru":{sandbox:["allow-scripts","allow-same-origin"]},"curiosity.admagazine.ru":{sandbox:["allow-scripts","allow-same-origin"]},"surveygizmo.com":{sandbox:["allow-same-origin"]},"sutori.com":{sandbox:["allow-same-origin"]},"tableau.com":{sandbox:["allow-same-origin"]},"tiktok.com":{sandbox:["allow-same-origin"]},"top-fwz1.mail.ru":{sandbox:["allow-same-origin"]},"tp.media":{sandbox:["allow-popups"]},"travelpayouts.com":{sandbox:["allow-scripts","allow-popups","allow-forms","allow-same-origin"]},"trinket.io":{sandbox:["allow-same-origin"]},"typeform.com":{sandbox:["allow-same-origin"]},"twitch.tv":{sandbox:["allow-popups","allow-same-origin"]},"twitter.com":{sandbox:["allow-same-origin"]},"vero.co":{sandbox:["allow-popups","allow-same-origin"]},"vevo.com":{sandbox:["allow-same-origin"]},"vk.com":{sandbox:["allow-popups","allow-same-origin","allow-storage-access-by-user-activation"]},"voguebusiness.com":{sandbox:["allow-same-origin"]},"wikimedia.org":{sandbox:["allow-same-origin"]},"wnyc.org":{consent:!1,sandbox:["allow-same-origin","allow-scripts"]},"woobox.com":{sandbox:["allow-scripts","allow-forms"]},"yandex.ru":{sandbox:["allow-same-origin"]},"youtu.be":{sandbox:["allow-popups","allow-same-origin"]},"youtube.com":{sandbox:["allow-popups","allow-same-origin"]},"youtube-nocookie.com":{sandbox:["allow-popups","allow-same-origin"]},"zoom.us":{sandbox:["allow-same-origin"]},"condenast.formstack.com":{sandbox:["allow-scripts","allow-forms"]}},defaultConsentLevel:"targeting",noSandboxDomains:["spotify.com","wirewax.com"]}},22816:(e,t,o)=>{const{asConfiguredComponent:i}=o(12892),n=o(91172);e.exports=i(n,"IframeEmbed")},34980:(e,t,o)=>{const{css:i,default:n}=o(75999),{BaseWrap:a}=o(76955),{calculateSpacing:r,getColorStyles:s,clearFix:l,getTypographyStyles:d}=o(26865),{CaptionWrapper:c}=o(38860),{ButtonWrapper:m}=o(18974),{BREAKPOINTS:p}=o(96472),u=n.div.withConfig({displayName:"IframeEmbedContainer"})`
  display: inline-block;
  width: 100%;
  text-align: center;
  ${c} {
    ${({theme:e})=>d(e,"typography.definitions.globalEditorial.context-secondary")}
    ${({theme:e})=>s(e,"color","colors.consumption.body.standard.body")};
    ${({captionAlign:e})=>e&&`\n    margin-top: ${r(1)};\n    text-align: ${e};\n  `}
  }
`,g=n.iframe.withConfig({displayName:"IframeEmbedContent"})`
  border: 0;
  width: 100%;
  max-width: 100%;
  @media (max-width: ${p.md}) {
    ${({mobileHeight:e})=>e&&`height: ${e};`}
  }
`,h=n.div.withConfig({displayName:"IframeEmbedAspectRatioWrapper"})`
  ${({applyAspectRatio:e})=>e&&"\n    position: relative;\n    padding-bottom: 56.25%;\n    width: 100%;\n    height: 0;\n\n    /*\n      We have to use a className because Styled Components\n      seems to break and change the className for these\n      components on a re-render.\n    */\n    .IframeEmbedContent {\n      position: absolute;\n      top: 0;\n      left: 0;\n      height: 100%;\n    }\n  "};
`,b=i`
  ${l()}

  ${u} {
    text-align: right;
  }

  /*
    We have to use a className because Styled Components
    seems to break and change the className for these
    components on a re-render.
  */
  .IframeEmbedContent {
    display: block;
  }

  ${c} {
    float: left;
    margin-top: ${r(3,"px")};
    ${({contentAlign:e})=>`\n      margin-top: ${r(1,"px")};\n      text-align: ${e};\n    `}
  }

  ${m} {
    margin-top: ${r(1,"px")};
    margin-left: ${r(.5,"px")};
  }
`,y=n.figure.withConfig({displayName:"IframeEmbedWrapper-sc"})`
  margin: 0 auto;

  ${({contentAlign:e})=>`text-align: ${e||"center"}`}
  ${({hasOptions:e})=>e&&b}
`,f=n.div.withConfig({displayName:"IframeAudioTagWrapper"})`
  display: flex;
  align-items: center;
  justify-content: start;
  margin-bottom: ${r(1,"px")};
`,w=n(a).withConfig({displayName:"IframeDangerousDek"})`
  ${({theme:e})=>d(e,"typography.definitions.utility.label")}
  ${({theme:e})=>s(e,"color","colors.foundation.collapsed-menu.utility-link.default")};
  margin: 0;
  margin-left: ${r(1,"px")};
  text-align: left;
`,C=n.div.withConfig({displayName:"IframeAudioIconBox"})`
  ${({theme:e})=>s(e,"background-color","colors.discovery.body.brand.accreditation")};
  ${({theme:e})=>s(e,"border-color","colors.discovery.body.black.border")};

  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid;
  width: 24px;
  height: 24px;

  svg {
    align-self: center;
    width: 12px;
    height: 12px;

    path {
      ${({theme:e})=>s(e,"fill","colors.interactive.base.white")};
    }
  }
`;e.exports={IframeEmbedWrapper:y,IframeEmbedContainer:u,IframeEmbedAspectRatioWrapper:h,IframeEmbedContent:g,IframeAudioTagWrapper:f,IframeDangerousDek:w,IframeAudioIconBox:C}},87566:(e,t,o)=>{const i=o(3442);t.A=(0,i.defineMessages)({title:{id:"IframeEmbed.Title",defaultMessage:"Embedded Frame",description:"Title for iframe",isConfigurable:!0},dangerousDek:{id:"IframeEmbed.DangerousDek",defaultMessage:"Listen to this story",description:"Text of the audio tag",isConfigurable:!0},ariaLabel:{id:"IframeEmbed.AriaLabel",defaultMessage:"Click button to go to: {name}",description:"Aria label for button",isConfigurable:!0},consentBannerHeader:{id:"IframeEmbed.ConsentBannerHeader",defaultMessage:"Content",description:"Header for message banner"}})},35833:(e,t,o)=>{const{consentLevels:i,contentDomains:n,defaultConsentLevel:a,noSandboxDomains:r}=o(62997);function s(e){try{return new URL(e).hostname.toLowerCase()}catch(e){return""}}function l(e,t){return e===t||e.endsWith(`.${t}`)}function d(e){return Object.keys(n).find((t=>l(e,t)))}function c(e,t){return!1!==t&&("function"==typeof t?c(e,t(e)):i.has(t)?t:a)}e.exports={getConsentLevel:function(e){const t=d(s(e));return t?c(e,n[t].consent):a},getContentDomainsKey:d,getSandboxAttributes:function(e,t){const o=s(e);if(r.some((e=>l(o,e))))return;let i=[];"string"==typeof t&&(i=i.concat(t.split(/[\s,]+/g)));const a=d(o);return a&&Array.isArray(n[a].sandbox)&&(i=i.concat(n[a].sandbox)),Array.from(new Set(i)).join(" ")},getUrlDomain:s,isSameDomain:l,resolveConsentLevelValue:c}},91172:(e,t,o)=>{const{asVariation:i}=o(81372),n=o(77509);n.CenterAlign=i(n,"CenterAlign",{contentAlign:"center"},{hasOptions:!0}),n.LeftAlign=i(n,"LeftAlign",{contentAlign:"left"},{hasOptions:!0}),n.RightAlign=i(n,"RightAlign",{contentAlign:"right"},{hasOptions:!0}),n.CaptionLeftAlign=i(n,"CaptionLeftAlign",{captionAlign:"left",contentAlign:"left"},{hasOptions:!0}),n.WithAudioTag=i(n,"WithAudioTag",{hasAudioTag:!0},{hasOptions:!0}),e.exports=n},47863:(e,t,o)=>{const i=o(5556),n=o(96540),{useIntl:a}=o(3442),r=o(88835),s=o(92601).A,{trackComponent:l}=o(92716),{JustWatchEmbedWrapper:d,JustWatchEmbedWidgetWrapper:c,JustWatchEmbedLogoLink:m,JustWatchEmbedLogoText:p}=o(27839),u=({apiKey:e,className:t,url:o})=>{n.useEffect((()=>{l("JustWatchEmbed")}),[]);const{formatMessage:i}=a(),{hostname:u,pathname:g}=r.parse(o);return"www.justwatch.com"!==u?null:n.createElement(d,{"data-testid":"JustWatchEmbedWrapper",className:t},n.createElement(c,{"data-jw-widget":!0,"data-append-iframe":!0,"data-api-key":e,"data-url-path":g,"data-scale":.8,suppressHydrationWarning:!0,dangerouslySetInnerHTML:{__html:""}}),n.createElement(m,{target:"_blank","aria-label":"Opens in a new window",rel:"noopener noreferrer",href:"https://www.justwatch.com"},i(s.poweredBy),n.createElement(p,null,"JustWatch")))};u.propTypes={apiKey:i.string,className:i.string,url:i.string.isRequired},e.exports=u},38973:(e,t,o)=>{e.exports=o(47863)},27839:(e,t,o)=>{const i=o(75999).default,{BaseLink:n}=o(76955),{calculateSpacing:a}=o(26865),r=i.div.withConfig({displayName:"JustWatchEmbedWrapper"})`
  margin: ${a(5,"px")} 0;
`,s=i.div.withConfig({displayName:"JustWatchEmbedWidgetWrapper"})``,l=i(n).withConfig({displayName:"JustWatchEmbedLogoLink"})`
  color: #000000;
  font-family: sans-serif;
  font-size: 11px;
`,d=i.span.withConfig({displayName:"JustWatchEmbedLogoText"})`
  display: inline-block;
  margin-left: 3px;
  background: url('https://widget.justwatch.com/assets/JW_logo_black_10px.svg');
  width: 66px;
  height: 10px;
  overflow: hidden;
  text-indent: -3000px;
`;e.exports={JustWatchEmbedWrapper:r,JustWatchEmbedWidgetWrapper:s,JustWatchEmbedLogoLink:l,JustWatchEmbedLogoText:d}},92601:(e,t,o)=>{const i=o(3442);t.A=(0,i.defineMessages)({poweredBy:{id:"JustWatchEmbed.PoweredBy",defaultMessage:"Powered by",description:"Text for sponser name prefix"}})},22901:(e,t,o)=>{const i=o(32485),n=o(5556),a=o(96540),{default:r}=o(1165),{trackComponent:s}=o(92716),{trackNavigationEvent:l}=o(14307),{LinkStackWrapper:d,LinkStackHeader:c,LinkStackContent:m,LinkStackBullet:p,LinkStackDek:u,LinkStackFooter:g,LinkStackList:h}=o(15539),{emitGoogleTrackingEvent:b,emitUniqueGoogleTrackingEvent:y}=o(37402),{useViewportObserver:f}=o(55030),w=o(86157),{processLinks:C,processInternalLink:v}=o(74804),$=o(51009),{asConfiguredComponent:k}=o(12892),x=new r({a:C,"inline-embed":$,"internal-link":v}),E=({body:e,className:t,dangerousDek:o,dangerousHed:n,hasDividerAbove:r,hasDividerBelow:w,hasBulletBottomSpacing:C,hasExtraDividerBelowSpacing:v,hasMarginSpacing:$,image:k,imageAlign:E,isSecondaryHed:S,items:T,textItems:N,publishInfo:I,dividerColor:B,shouldOverrideLSFMarginBottom:P,shouldOverrideMarginBottom:L,uri:A})=>{a.useEffect((()=>{s("LinkStack")}),[]);const H=(e,t,o)=>{if("click"===e)return[{content_title:o,content_url:t}];const i=[];return N.forEach((e=>{const t=e.content.match(/\[(.*?)\]\((.*?)\)/),o=t?t[2]:null;i.push({content_title:e.content.replace(/<[^>]*>/g,""),content_url:o})})),i},M=(e,t,o)=>{const i={type:e,label:n.replace(/<[^>]*>/g,""),subject:"link_stack",subject_id:A,subject_version:I.version.toString(),items:H(e,t,o)||[null],placement:"content_footer",total_index:N?.length};l(i)};return f(".linkstack",void 0,(e=>{e&&(y("link-stack-impression",{linkStackId:A,linkStackVersion:I?.version}),M("impression"))})),T?.length?a.createElement(d,{className:i("linkstack",t),onClick:e=>{const{target:t}=e,o=t.closest(".link-stack--link-item")??t.closest(".link-stack--footer");"A"===t.tagName&&o&&(b("link-stack-click",{linkStackId:A,linkStackVersion:I?.version,clickURL:e.target.getAttribute("href")}),M("click",e.target.getAttribute("href"),e.target.innerText))},"data-testid":"LinkStack"},a.createElement(c,{className:"link-stack--heading",dangerousHed:n,image:k,imageAlign:E,isSecondaryHed:S,hasDividerAbove:r,hasDividerBelow:w,hasExtraDividerBelowSpacing:v,dividerColor:B,"data-testid":"LinkStackHed"}),a.createElement(m,{hasMarginSpacing:$},o&&a.createElement(u,{className:"link-stack--description",dangerouslySetInnerHTML:{__html:o}}),a.createElement(h,{shouldOverrideMarginBottom:L},T?.map(((e,t)=>a.createElement(p,{className:"link-stack--link-item",key:t,"data-testid":"LinkStackBullet",hasBulletBottomSpacing:C},x.convert(e))))),e&&a.createElement(g,{shouldOverrideLSFMarginBottom:P,className:"link-stack--footer"},x.convert(e)))):null};E.propTypes={body:n.array,className:n.string,dangerousDek:n.string,dangerousHed:n.string.isRequired,dividerColor:n.string,hasBulletBottomSpacing:n.bool,hasDividerAbove:n.bool,hasDividerBelow:n.bool,hasExtraDividerBelowSpacing:n.bool,hasMarginSpacing:n.bool,image:n.shape(w.propTypes),imageAlign:n.oneOf(["left","right"]),isSecondaryHed:n.bool,items:n.arrayOf(n.array).isRequired,publishInfo:n.shape({version:n.number}).isRequired,shouldOverrideLSFMarginBottom:n.bool,shouldOverrideMarginBottom:n.bool,textItems:n.arrayOf(n.object),uri:n.string},E.defaultProps={hasBulletBottomSpacing:!0,hasDividerAbove:!0,hasDividerBelow:!0,hasExtraDividerBelowSpacing:!1,hasMarginSpacing:!1,imageAlign:"left",isSecondaryHed:!1,shouldOverrideLSFMarginBottom:!1,shouldOverrideMarginBottom:!1},E.displayName="LinkStack",e.exports=k(E,"LinkStack")},63401:(e,t,o)=>{e.exports=o(22901)},15539:(e,t,o)=>{const{default:i,css:n}=o(75999),{calculateSpacing:a,getColorStyles:r,getTypographyStyles:s,getLinkStyles:l}=o(26865),{INTERACTIVE:d}=o(96472),c=o(35864),m=o(73275),{SectionTitleImageWrapper:p,SectionTitleHed:u}=o(33500),{applyCustomBorderTopColor:g}=o(1123),h=i.div.withConfig({displayName:"LinkStackWrapper"})`
  padding-bottom: ${a(4)};

  .small {
    font-variant: small-caps;
    text-transform: lowercase;
    font-style: normal;
  }
`,b=i(c).withConfig({displayName:"LinkStackHeader"})`
  display: flex;
  flex-direction: row-reverse;
  justify-content: flex-end;

  ${u} {
    ${({hasExtraDividerBelowSpacing:e})=>e?`\n         padding: ${a(0)};\n        `:`\n         padding: ${a(1)} 0;`};

    ${({theme:e,isSecondaryHed:t})=>s(e,t?"typography.definitions.consumptionEditorial.subhed-break-secondary":"typography.definitions.consumptionEditorial.subhed-break-primary")}
  }
  ${({dividerColor:e})=>e&&n`
      ${g(e)};
    `}
  ${p} {
    padding-right: ${a(1)};
  }

  ${m} img {
    width: auto;
    height: ${a(6)};
    overflow: hidden;
  }

  ${({hasExtraDividerBelowSpacing:e})=>e?`\n         padding-top: ${a(5)};\n         margin: 0;\n        `:`padding: ${a(0)};\n         margin-top: ${a(2)};\n         margin-bottom: ${a(2)};\n      `};

  ${({imageAlign:e})=>"right"===e?`\n    flex-direction: row;\n    justify-content: space-between;\n    ${p} {\n      padding-right: 0;\n    }\n    `:""};
`,y=i.div.withConfig({displayName:"LinkStackContent"})`
  ${({theme:e})=>s(e,"typography.definitions.consumptionEditorial.body-core")};
  ${({theme:e})=>r(e,"color","colors.consumption.body.standard.body")};

  ul {
    padding-left: ${a(2)};
  }

  a {
    transition: color ${d.timingLinkDefault} ease;
    ${({theme:e})=>l(e,"colors.consumption.body.standard.link","colors.consumption.body.standard.link-hover")}
  }

  ${({hasMarginSpacing:e})=>e&&`\n    margin: ${a(2)} 0 0 ${a(4)};\n  `}
`,f=i.ul.withConfig({displayName:"LinkStackList"})`
  ${({shouldOverrideMarginBottom:e})=>e&&`margin-bottom: ${a(1)};`}
`,w=i.div.withConfig({displayName:"LinkStackDek"})``,C=i.div.withConfig({displayName:"LinkStackFooter"})`
  margin-bottom: ${a(2)};

  ${({shouldOverrideLSFMarginBottom:e})=>e&&`margin-bottom: ${a(1)};`}
`,v=i.li.withConfig({displayName:"LinkStackBullet"})`
  ${({hasBulletBottomSpacing:e})=>e&&` margin-bottom: ${a(2)};`}

  p {
    margin: 0;
  }
`;e.exports={LinkStackWrapper:h,LinkStackHeader:b,LinkStackContent:y,LinkStackBullet:v,LinkStackDek:w,LinkStackFooter:C,LinkStackList:f}},6099:(e,t,o)=>{const i=o(5556),n=o(96540),{useState:a,useEffect:r}=o(96540),{BREAKPOINTS:s}=o(96472),{CNEVideoEmbedWrapper:l}=o(69763),d=({scriptUrl:e,width:t,shouldPause:o,shouldGoFullScreenOnPlay:i,hidePosterTitle:d})=>{const c=window.matchMedia(`(max-width: ${s.md})`),[m,p]=a(c?.matches||!1),[u,g]=a(o);return r((()=>{c.matches!==m&&p(c.matches),u!==o&&g((e=>!e));const e=()=>{p(c.matches),g(o)};return c.addEventListener("change",e),()=>c.removeEventListener("change",e)}),[m,c,u,o]),n.createElement(l,{width:t,scriptUrl:e,shouldAutoplay:!m,additionalEmbedParams:{hidePosterTitle:d||m,hasAnimatedThumb:!0},shouldMute:!m,shouldGoFullScreenOnPlay:i?m:i,shouldPause:u})};d.propTypes={hidePosterTitle:i.bool,scriptUrl:i.string.isRequired,shouldGoFullScreenOnPlay:i.bool,shouldPause:i.bool,width:i.string},d.defaultProps={shouldGoFullScreenOnPlay:!1,shouldPause:!1,width:"100%"},e.exports=d},56153:(e,t,o)=>{e.exports=o(6099)},69763:(e,t,o)=>{const i=(0,o(75999).default)(o(64930)).withConfig({displayName:"CNEVideoEmbedWrapper"})`
  ${({width:e})=>`width: ${e};`}
`;e.exports={CNEVideoEmbedWrapper:i}},87091:(e,t,o)=>{const i=o(96540),{useEffect:n,useState:a}=o(96540),{connect:r}=o(67851),s=o(5556),{useIntl:l}=o(3442),d=o(77463).default,c=o(12311),m=o(97316),{photoBookmarkDispatchActions:p}=o(86902),{BookmarkNew:u}=o(97504),{PhotoBookmarkButton:g,PhotoBookmarkWrapper:h}=o(62389),b=null,y=({copilotID:e,bookmarkMeta:t={},isInverted:o,isSaved:r=null,onBookmarkToggle:s,organizationID:p,setBookmarkedPhotoId:y,setShowPhotoBookmarkMessageBanner:f,signInHed:w,signInHedSpanTag:C,signInMessage:v,isAuthenticated:$,federatedGraphqlUrl:k})=>{const x=l(),[E,S]=a(r),[T,N]=a(!1),I={setBookmarkedPhotoId:y,setShowPhotoBookmarkMessageBanner:f,organizationID:p,copilotID:e,signInHed:w,signInHedSpanTag:C,signInMessage:v,isAuthenticated:$,federatedGraphqlUrl:k,bookmarkMeta:t},{toggleBookmark:B,checkIsBookmarked:P,PHOTO_BOOKMARK_ACTION_NAME:L}=m(I);if(n((()=>{if($){if(window.location.search){const o=function({copilotID:e,meta:t}){const o=c.parseQueryParams(window.location.search);if(o?.photoId===e&&o?.action===L){const o=async function({copilotID:e,meta:t}){const{isSuccessful:o=!1}=await B({copilotID:e,isSaved:!1,meta:t})||{};return N(!1),o&&S(!0),o}({copilotID:e,meta:t});return window.history.replaceState({},document.title,document.location.pathname+document.location.hash),o}return!1}({copilotID:e,meta:t});if(o)return}r===b&&async function(e){const t=await P(e);S(t)}(e)}else S(!1)}),[$,e]),E===b)return null;const A=x.formatMessage(E?d.photoBookmarkSavedIconTitle:d.photoBookmarkSaveIconTitle),H=E?"fill":"outline",M=T?null:()=>i.createElement(u,{title:A,className:`icon-bookmark-${H}`});return i.createElement(h,{isInverted:o},i.createElement(g,{btnStyle:"text",ButtonIcon:M,isDisabled:T,isIconButton:!0,label:T?"Loading":A,loadingSpinnerColor:o?"white":"black",onClickHandler:async o=>{N(!0);const{isSuccessful:i=!1}=await B({event:o,copilotID:e,isSaved:E,meta:t})||{};if(N(!1),i){const e=!E;S(e),s&&s({isBookmarked:e})}},shouldShowLoadingState:!0,size:"small"}))};y.propTypes={bookmarkMeta:s.shape({slug:s.string,brandName:s.string,seasonName:s.string,title:s.string}),copilotID:s.string,federatedGraphqlUrl:s.string,isAuthenticated:s.bool,isInverted:s.bool,isSaved:s.oneOf([b,!0,!1]),onBookmarkToggle:s.func,organizationID:s.string,setBookmarkedPhotoId:s.func,setShowPhotoBookmarkMessageBanner:s.func,signInHed:s.string,signInHedSpanTag:s.string,signInMessage:s.string},e.exports=r((e=>{const{coreDataLayer:{site:{orgId:t}},user:{isAuthenticated:o},userPlatform:{federatedGraphqlUrl:i}}=e;return{organizationID:t,isAuthenticated:o,federatedGraphqlUrl:i}}),(e=>{const{setBookmarkedPhotoId:t,setShowPhotoBookmarkMessageBanner:o}=p(e);return{setBookmarkedPhotoId:t,setShowPhotoBookmarkMessageBanner:o}}))(y,"PhotoBookmark")},97316:(e,t,o)=>{const{useIntl:i}=o(3442),n=o(5556),{default:a}=o(77463),r=o(22509),{proxyCreateBookmark:s,proxyRemoveBookmark:l,isPhotoBookmarked:d}=o(94459),{trackBookmarkOperation:c}=o(36647),m="Photo",p="addPhotoBookmark",u=({setBookmarkedPhotoId:e,setShowPhotoBookmarkMessageBanner:t,organizationID:o,signInHed:n,signInHedSpanTag:u,signInMessage:g,isAuthenticated:h=!1,federatedGraphqlUrl:b,bookmarkMeta:y})=>{const{formatMessage:f}=i();return{toggleBookmark:async({event:i,copilotID:d,meta:w,isSaved:C})=>(t({showBanner:!1}),h?C?(async(t,o)=>{t&&t.preventDefault();let i=!1;try{return 204===(await l({copilotId:o,federatedGraphqlUrl:b})).status?(i=!0,c({type:"unsave",label:"Unsave Image",copilotID:o,bookmarkMeta:y,CONTENT_TYPE:m}),e(),{isSuccessful:i}):{isSuccessful:i}}catch(e){return c({type:"error",label:"Unsave Image",copilotID:o,error:"Failed unsaving an Image",bookmarkMeta:y,CONTENT_TYPE:m}),console.error(e),{isSuccessful:i}}})(i,d):(async(t,i,n)=>{t&&t.preventDefault();let a=!1;try{const{statusCode:t,data:{id:r}={}}=await s({copilotID:i,contentType:m,federatedGraphqlUrl:b,organizationID:o,meta:{...n,source:"web"}});return(201===t&&r||409===t)&&(c({type:"save",label:"Save Image",copilotID:i,bookmarkMeta:y,CONTENT_TYPE:m}),a=!0,e({copilotID:i})),{isSuccessful:a}}catch(e){return c({type:"error",label:"Save Image",copilotID:i,error:"Failed saving an Image",bookmarkMeta:y,CONTENT_TYPE:m}),console.error(e),{isSuccessful:a}}})(i,d,w):(async(e,t)=>{e&&e.preventDefault();const{pathname:o,search:i,hash:s}=window.location,l=`action=${p}&photoId=${t}`,d=i?`${o}${i}&${l}${s}`:`${o}?${l}${s}`;r.doDisplayModal({authSource:"sign-in-modal",source:"VERSO_BOOKMARKING",dangerousHed:n||f(a.photoBookmarkSignInHed),dangerousHedSpanTag:u||f(a.photoBookmarkSignInHedSpanTag),dangerousDek:g||f(a.photoBookmarkSignInMessage),redirectURL:d,type:"default",analyticsType:"saved images"})})(i,d)),checkIsBookmarked:async e=>{if(e)try{return await d({copilotID:e,federatedGraphqlUrl:b,organizationID:o})}catch(e){return console.error(e),!1}return!1},PHOTO_BOOKMARK_ACTION_NAME:p}};u.propTypes={federatedGraphqlUrl:n.string,isAuthenticated:n.bool,organizationID:n.string,setBookmarkedPhotoId:n.func,setShowPhotoBookmarkMessageBanner:n.func,signInHed:n.string,signInHedSpanTag:n.string,signInMessage:n.string},e.exports=u},79822:(e,t,o)=>{const i=o(5556),n=o(96540),{useEffect:a}=o(96540),{connect:r}=o(67851),{useIntl:s}=o(3442),l=o(77463).default,{PhotoBookmarkMessageBannerWrapper:d,SaveBookmarkAlertButton:c,SaveBookmarkAlertLabel:m,SaveBookmarkAlertLink:p,SaveBookmarkAlertContent:u}=o(62389),g=o(86157),{photoBookmarkDispatchActions:h}=o(86902),b=({handleChooseBoard:e,setBookmarkedPhotoId:t,lastSavedPhotoId:o,isMoodboardingEnabled:i,image:r,copilotID:h,saveBookmarkMessage:b,saveBookmarkLinkLabel:y})=>{const{formatMessage:f}=s(),w=o&&o===h;return a((()=>{let e;return w&&(e=setTimeout((()=>{t()}),5e3)),()=>{e&&clearTimeout(e)}}),[w,t]),w?n.createElement(d,null,n.createElement(u,null,n.createElement(g,{...r}),n.createElement(m,{htmlFor:"message-banner"},b||f(l.SaveBookmarkAlertText)),i?n.createElement(c,{label:"Choose A Board",onClickHandler:e}):n.createElement(p,{href:"/account/saved/images"},y||f(l.SaveBookmarkAlertLink)))):null};b.propTypes={copilotID:i.string.isRequired,handleChooseBoard:i.func,image:i.object.isRequired,isMoodboardingEnabled:i.bool,lastSavedPhotoId:i.string,saveBookmarkLinkLabel:i.string,saveBookmarkMessage:i.string,setBookmarkedPhotoId:i.func},b.displayName="PhotoBookmarkSaveAlert",e.exports=r((e=>{const{lastSavedPhotoId:t,featureFlags:{isMoodboardingEnabled:o}}=e;return{isMoodboardingEnabled:o,lastSavedPhotoId:t}}),(e=>{const{setBookmarkedPhotoId:t}=h(e);return{setBookmarkedPhotoId:t}}))(b)},86902:(e,t)=>{Object.defineProperty(t,"__esModule",{value:!0}),t.photoBookmarkDispatchActions=t.photoBookmarkDispatchActionsKeys=void 0,t.photoBookmarkDispatchActionsKeys={LAST_SAVED_PHOTO_ID:"lastSavedPhotoId",SHOW_MESSAGE_BANNER:"showPhotoBookmarkMessageBanner"},t.photoBookmarkDispatchActions=e=>({setBookmarkedPhotoId:({copilotID:o}={})=>{e({type:"SET_KEY",key:t.photoBookmarkDispatchActionsKeys.LAST_SAVED_PHOTO_ID,value:o})},setShowPhotoBookmarkMessageBanner:({showBanner:o})=>{e({type:"SET_KEY",key:t.photoBookmarkDispatchActionsKeys.SHOW_MESSAGE_BANNER,value:o})}})},62389:(e,t,o)=>{const{default:i}=o(75999),{BREAKPOINTS:n}=o(96472),a=o(62282),{BaseLink:r,BaseText:s}=o(76955),{getColorStyles:l,getColorToken:d,calculateSpacing:c,getZIndex:m}=o(26865),{ResponsiveImageContainer:p,ResponsiveImagePicture:u}=o(7228),{SpanWrapper:g}=o(18117),h=o(88456),{ButtonIconWrapper:b}=o(18974),{MessageBannerCloseButton:y}=o(8070),f=i.div.withConfig({displayName:"PhotoBookmarkWrapper"})`
  ${b} {
    line-height: 0;

    .icon-bookmark-outline path {
      ${({isInverted:e})=>l("stroke",e?"colors.interactive.base.white":"colors.interactive.base.black")}
    }

    .icon-bookmark-fill path {
      ${({isInverted:e})=>l("stroke",e?"colors.interactive.base.white":"colors.interactive.base.black")}
      ${({isInverted:e})=>l("fill",e?"colors.interactive.base.white":"colors.interactive.base.black")}
    }
  }
`,w=i(h.Utility).withConfig({displayName:"PhotoBookmarkButton"})`
  cursor: pointer;
`,C=i(a).withConfig({displayName:"PhotoBookmarkMessageBannerWrapper"})`
  --wide-banner: calc(100vw - ${c(3)});
  position: fixed;
  bottom: ${c(8)};
  left: 50%;
  transform: translateX(-50%);
  z-index: ${m("persistentAsideLayer")+1};
  border: 1px solid ${d("colors.interactive.base.border")};
  padding: ${c(2)} ${c(1)};

  ${l("background","colors.interactive.base.black")};

  width: var(--wide-banner);
  @media (min-width: ${n.md}) {
    width: max-content;
  }

  ${y} {
    align-self: center;
    margin: 0 0 0 ${c(1)};

    .icon-close path {
      ${l("fill","colors.interactive.base.deemphasized")};
    }
  }
`,v=i.div.withConfig({displayName:"SaveBookmarkAlertContent"})`
  display: flex;
  align-items: center;
  height: ${c(5)};

  @media (min-width: ${n.md}) {
    min-width: 50vw;
  }
  @media (min-width: ${n.lg}) {
    min-width: 30vw;
  }

  ${g},
  ${u}, ${p} {
    height: 100%;
  }
`,$=i(s).withConfig({displayName:"SaveBookmarkAlertLabel"})`
  flex: 2;
  margin-left: ${c(2)};
`;$.defaultProps={colorToken:"colors.interactive.base.white",typeIdentity:"typography.definitions.utility.assistive-text"};const k=i(r).withConfig({displayName:"SaveBookmarkAlertLink"})`
  /* This should be possible using baseLink's props colorStaticLinkToken, hasUnderline/linkStyle
  but due to the way styles are added in MessageBannerContent they are being overridden */
  &&:link,
  &&:visited {
    text-decoration: none;
    ${l("color","colors.interactive.base.white")};
  }
`;k.defaultProps={colorToken:"colors.interactive.base.white",typeIdentity:"typography.definitions.foundation.link-primary"};const x=i.div.withConfig({displayName:"PhotoMessageBannerContent"})`
  display: flex;
  align-items: center;
`,E=i.div.withConfig({displayName:"PhotoMessageBannerIcon"})`
  margin-right: ${c(1)};
  min-width: fit-content;

  path {
    ${l("stroke","colors.interactive.base.white")};
  }
`,S=i(s).withConfig({displayName:"PhotoBookmarkMessageBannerMessage"})``;S.defaultProps={colorToken:"colors.interactive.base.white",typeIdentity:"typography.definitions.utility.assistive-text"};const T=i(h.Utility).withConfig({displayName:"SaveBookmarkAlertButton"})`
  background-color: transparent;
  color: white;
`;e.exports={PhotoBookmarkButton:w,PhotoBookmarkButtonWithBackgroundStyles:({theme:e})=>`\n  border: 1px solid ${d(e,"colors.interactive.base.border")};\n  border-radius: ${c(1)};\n  width: ${c(5)};\n  height: ${c(5)};\n  ${l(e,"background-color","colors.interactive.base.black")};\n`,PhotoBookmarkWrapper:f,PhotoBookmarkMessageBannerWrapper:C,SaveBookmarkAlertButton:T,SaveBookmarkAlertContent:v,SaveBookmarkAlertLabel:$,SaveBookmarkAlertLink:k,PhotoMessageBannerContent:x,PhotoMessageBannerIcon:E,PhotoBookmarkMessageBannerMessage:S}},36647:(e,t,o)=>{const{trackSaveEvent:i,buildSaveImageContext:n}=o(14307);t.trackBookmarkOperation=({type:e,label:t,copilotID:o,error:a,bookmarkMeta:r})=>{const s={type:e,label:t,subject:r?.title?"photo_streetstyle":"photo_runway",error:a,items:[{content_id:o,content_type:"Photo"}]},l=n({subject:"account_saved_images",isFromBookmark:!0,isDefault:!0});i(s,l)}},77463:(e,t,o)=>{Object.defineProperty(t,"__esModule",{value:!0});const i=o(3442);t.default=(0,i.defineMessages)({photoBookmarkSignInHed:{id:"PhotoBookmark.SignInHed",defaultMessage:"Save images",description:"Bookmark sign in hed"},photoBookmarkSignInHedSpanTag:{id:"PhotoBookmark.SignInHedSpanTag",defaultMessage:"to your Vogue account",description:"Bookmark sign in hed span tag"},photoBookmarkSignInMessage:{id:"PhotoBookmark.SignInMessage",defaultMessage:"Sign in to save runway and street style images, then easily revisit them on any device.",description:"Bookmark sign in message"},photoBookmarkSaveIconTitle:{id:"PhotoBookmark.SaveIconTitle",defaultMessage:"Save Image",description:"Save bookmark icon title"},photoBookmarkSavedIconTitle:{id:"PhotoBookmark.SavedIconTitle",defaultMessage:"Image saved",description:"Saved bookmark icon title"},SaveBookmarkAlertText:{id:"PhotoBookmark.SaveBookmarkAlertText",defaultMessage:"Image saved",description:"View all saved images alert"},SaveBookmarkAlertLink:{id:"PhotoBookmark.SaveBookmarkAlertLink",defaultMessage:"VIEW ALL",description:"View all saved images link"}})},37230:(e,t,o)=>{const i=o(5556),n=o(96540),{useIntl:a}=o(3442),{useInView:r}=o(78391),s=o(32485),{buildThresholdArray:l}=o(26695),d=o(73275),{getFinalPrice:c,getFinalOffer:m}=o(50398),{mapSourcesToSegmentedSources:p}=o(52009),{trackComponent:u}=o(92716),{encodeAffiliateLink:g}=o(25203),{PLPProductCardWrapper:h,PLPProductCardObject:b,PLPProductCardHeader:y,PLPProductCardImage:f,PLPProductCardBody:w,PLPProductCardOffer:C,PLPProductCardBrandName:v,PLPProductCardName:$,PLPProductCardLink:k,PLPVariantInfoWrapper:x,PLPVariantInfo:E}=o(58533),S=({contentType:e,dangerousHed:t,url:o,hasAtRetailerNameLowerCase:i,hasImageGrid:S,hasProductPriceColor:T,shouldUseProductPriceSecondary:N,hasProductNewPriceColor:I,hasUnderlineHed:B,hasProductWhiteBackground:P,isProductCardName:L,isProductCardRetailerName:A,shouldCheckProductInView:H,hasMarginTopAuto:M,hasPLPBrandNameContextTitle:R,hasPLPCardNameDescriptionCore:D,image:_,isLazy:O,hasImpressionTracking:F,data_item:W,brand:U,offers:G,showOfferUrl:V,onClick:j,contentId:z,layoutName:q,layout:K,dropShipSellers:Y,isDropshipProduct:J,className:X,isProductWithVariants:Q,expVariationName:Z,priceFormatting:ee})=>{n.useEffect((()=>{u("PLPProductCard")}),[]);const te=G?G[0]:{},{price:oe,comparisonPrice:ie,sellerName:ne,shortUrl:ae,purchaseUri:re}=te,se="commerce-product"!==e||ae?ae:re,{formatMessage:le}=a();let de=!0;if(J&&Y?.length){const e=new URL(re);de=Y?.some((t=>!e.hostname?.toLowerCase().includes(t)))}const ce=de?z:W.id||W.variantKey,me=`cid=${ce}`;let pe;pe=V?re:ce?g(se,{origin:ce}):se,pe=pe.indexOf("?")>0?`${pe}&${me}`:de?`${pe}?${me}`:`${pe}#${me}`;const ue=c(oe,T,I,ie,{USD:"$",EUR:"€",GBP:"£",INR:"₹",JPY:"¥",TWD:"NT$",PHP:"₱",PLN:"zł",KRW:"₩",UAH:"₴",VND:"₫",MXN:"Mex$"}[te.currency||"USD"],N,ee),ge=m(ue,ne,T,le,de,Y,J,A,i,pe),{label:he,component:be}=ge;let ye,fe="_self";de&&(fe="_blank",ye="noreferrer noopener sponsored");const we={"data-buy-button":!0,"data-offer-retailer":ne||"","data-offer-url":o||"","aria-label":t||"",href:pe||o||"",title:t||"",rel:ye,target:fe,hasUnderline:B},Ce={...W,expVariationName:Z,layout:K};delete Ce.image,delete Ce.imageLabels,delete Ce.source;const ve={"data-item":JSON.stringify(Ce)};let $e=null;_&&_.sources&&pe?$e=n.createElement("a",{href:pe,target:fe,rel:ye,tabIndex:"-1"},n.createElement(d,{..._,isLazy:O})):_&&_.sources&&($e=n.createElement(d,{..._,isLazy:O}));const[ke,,xe]=r({threshold:l()}),[Ee,Se]=n.useState(!1);n.useEffect((()=>{xe&&xe.intersectionRatio&&(xe.intersectionRatio<.95?Se(!0):Se(!1))}),[xe]);const Te=[];F&&(Te.push("impressionTracking"),q&&q.length&&Te.push(q));const Ne=e=>{let t=100;if(e?.includes(":")){const o=e.split(":").map(Number),i=o[1]/o[0]*100;isFinite(i)&&(t=i)}return t};return n.createElement(h,{className:s([X,Te]),hasImageGrid:S,hasProductPriceColor:T,inView:Ee,shouldCheckProductInView:H,isProductCardName:L,onClick:()=>j(),ref:ke,...ve},n.createElement(b,null,n.createElement(y,null,n.createElement(f,{hasProductWhiteBackground:P,hasImageGrid:S,paddingTop:(e=>{const t=(e=>{const t={};if(e){const{segmentedSources:o,sources:i={}}=e,n=o??p(i);t.sm=n.sm[0]?.aspectRatio,t.lg=n.lg[0]?.aspectRatio}return t})(e);return{sm:Ne(t?.sm),lg:Ne(t?.lg)}})(_)},$e),Q?n.createElement(x,{...we},n.createElement(E,null,"more options")):null),n.createElement(w,{hasImageGrid:S,isProductCardName:L},U&&U.name?n.createElement(v,{isProductCardName:L,hasPLPBrandNameContextTitle:R},U.name):null,t?n.createElement(k,{...we},n.createElement($,{isProductCardName:L,isDropshipProduct:J,isAffiliateProduct:de,hasPLPCardNameDescriptionCore:D,dangerouslySetInnerHTML:{__html:t}})):null,he&&be&&we.href?n.createElement(C,{hasProductPriceColor:T,hasMarginTopAuto:M},be):null)))};S.propTypes={brand:i.object,className:i.string,contentId:i.string,contentType:i.string,dangerousHed:i.string,data_item:i.object,dropShipSellers:i.arrayOf(i.string),expVariationName:i.string,hasAtRetailerNameLowerCase:i.bool,hasImageGrid:i.bool,hasImpressionTracking:i.bool,hasMarginTopAuto:i.bool,hasPLPBrandNameContextTitle:i.bool,hasPLPCardNameDescriptionCore:i.bool,hasProductNewPriceColor:i.bool,hasProductPriceColor:i.bool,hasProductWhiteBackground:i.bool,hasToggleGridColor:i.bool,hasUnderlineHed:i.bool,image:i.shape(d.propTypes),isDropshipProduct:i.bool,isLazy:i.bool,isProductCardName:i.bool,isProductCardRetailerName:i.bool,isProductWithVariants:i.bool,layout:i.string,layoutName:i.string,offers:i.array,onClick:i.func,priceFormatting:i.shape({fractionDigits:i.number,shouldFormatDecimalSeparator:i.bool}),shouldCheckProductInView:i.bool,shouldUseProductPriceSecondary:i.bool,showNewProductCardDesign:i.bool,showOfferUrl:i.bool,sourceName:i.string,url:i.string},S.defaultProps={data_item:{},hasAtRetailerNameLowerCase:!1,hasImpressionTracking:!1,hasMarginTopAuto:!1,hasPLPBrandNameContextTitle:!1,hasPLPCardNameDescriptionCore:!1,hasProductWhiteBackground:!1,isProductCardRetailerName:!1,isProductWithVariants:!1,onClick:()=>"",shouldUseProductPriceSecondary:!1},S.displayName="PLPProductCard",e.exports=S},50398:(e,t,o)=>{const i=o(96540),n=o(20199).A,{PLPProductCardPrice:a,PLPProductCardRetailerName:r,PLPProductCardSalePrice:s,PLPArrow:l}=o(58533),d=e=>!/^\d/.test(e),c=e=>"€"===e?"de":"en",m=(e,t,o)=>{if(!e||d(e)||(e=>Number.isInteger(e))(e))return e;const i=o?.fractionDigits||0;let n=e,a="en";return o?.shouldFormatDecimalSeparator&&t&&(a=c(t)),n=new Intl.NumberFormat(a,{useGrouping:!1,minimumFractionDigits:i}).format(n),n},p=e=>e.replace(/&#{0,1}[a-z0-9]+;/gi,"").replace(/(<([^>]+)>)/gi,"");e.exports={getFinalPrice:(e,t,o,n,r,l,c)=>{if(!e)return{label:null,component:null};let p=e,u=n;return c&&(p=m(e,r,c),u=m(n,r,c)),{label:n||e,component:n?i.createElement(i.Fragment,null,i.createElement(s,{hasProductPriceColor:t,shouldUseProductPriceSecondary:l},e&&!d(e)?r:"",p)," ",i.createElement(a,{hasProductPriceColor:t,hasProductNewPriceColor:o,shouldUseProductPriceSecondary:l},e&&!d(n)?r:"",u)):i.createElement(a,{hasProductPriceColor:t,shouldUseProductPriceSecondary:l},e&&!d(e)?r:"",p)}},getFinalOffer:(e,t,o,a,s,d,c,m,u,g)=>{const h=t?n.atRetailerNameComponentText:n.shopNowComponentText,b=u?(e=>{if(e){const t=e.split(" ");return`${t[0].toLowerCase()} ${t.splice(1).join(" ").toUpperCase()}`}return e})(a(h,{sellerNameText:t})):a(h,{sellerNameText:t}),y=a(n.atRetailerNameLabel,{finalPriceLabel:e.label,sellerNameText:t}),f=a(n.buyAt,{sellerNameText:t}),w=function(e,t,o,n,a,s,d){return e?i.createElement(r,{hasProductPriceColor:a,isDropshipProduct:e,isAffiliateProduct:t,isProductCardRetailerName:s},t?i.createElement(i.Fragment,null,i.createElement("a",{href:d,"aria-label":"Opens in a new window",target:"_blank",rel:"noreferrer noopener sponsored"},i.createElement("span",null,p(n)),i.createElement("span",{className:"plpicons"},i.createElement(l,{"aria-hidden":!0})))):i.createElement(i.Fragment,null,i.createElement("a",{href:d,target:"_self",rel:"noreferrer"},i.createElement("span",null,"Shop on ",o?o?.[0]:"")))):i.createElement(r,{hasProductPriceColor:a,isProductCardRetailerName:s}," ",p(n))}(c,s,d,b,o,m,g);return{label:e.label?y:f,component:e?.component?i.createElement(i.Fragment,null,e.component,w):i.createElement(r,{hasProductPriceColor:o,isProductCardRetailerName:m},f)}},getLocaleByCurrency:c,formatPrice:m}},67611:(e,t,o)=>{const i=o(37230);e.exports=i},58533:(e,t,o)=>{const i=o(75999).default,{BREAKPOINTS:n}=o(96472),a=o(4262),r=o(10934),{BaseLink:s,BaseText:l}=o(76955),{calculateSpacing:d,getColorStyles:c,getTypographyStyles:m,getColorToken:p,minScreen:u,isInverted:g}=o(26865),h=i(l).withConfig({displayName:"PLPProductCardSalePrice"})`
  text-decoration: line-through;
  ${({theme:e})=>`  ${c(e,"color",g(e)?"colors.consumption.body.inverted.body":"colors.consumption.body.standard.subhed")};\n  `};
  ${({hasProductPriceColor:e,theme:t})=>e&&`\n${m(t,"typography.definitions.globalEditorial.numerical-small")};\n`}

  ${({shouldUseProductPriceSecondary:e,theme:t})=>e&&`\n    ${m(t,"typography.definitions.globalEditorial.context-secondary")};\n  `}
`;h.defaultProps={as:"span",colorToken:"colors.consumption.body.standard.link",typeIdentity:"typography.definitions.utility.button-utility"};const b=i(l).withConfig({displayName:"PLPProductCardRetailerName"})`
  a {
    text-decoration: none;

    .plpicons {
      position: relative;
      margin-left: 2px;
    }
  }
  ${({isDropshipProduct:e,isAffiliateProduct:t})=>(e||t)&&"display: flex; \nline-height: 1.5em;"}

  ${({hasProductPriceColor:e,theme:t})=>e&&`\n  ${c(t,"color",g(t)?"colors.consumption.body.inverted.body":"colors.consumption.body.standard.body-deemphasized")};\n  `}

  ${({isProductCardRetailerName:e,theme:t})=>e&&`${m(t,"typography.definitions.globalEditorial.context-secondary")};\n    ${c(t,"color",g(t)?"colors.consumption.body.inverted.body":"colors.interactive.base.black")};\n  `};
`;b.defaultProps={as:"span",colorToken:"colors.consumption.body.standard.link",typeIdentity:"typography.definitions.globalEditorial.numerical-small"};const y=i(a).withConfig({displayName:"plpArrowIcon"})`
  ${({theme:e})=>`\n  transform: rotate(-45deg) scale(0.75);\n  position: relative;\n  top: 3px;\n  fill: ${p(e,g(e)?"colors.consumption.body.inverted.body":"colors.consumption.body.standard.body-deemphasized")};\n  stroke: ${p(e,g(e)?"colors.consumption.body.inverted.body":"colors.consumption.body.standard.body-deemphasized")};\n  stroke-width: 1.2px;\n`}
`,f=i(r).withConfig({displayName:"plpShoppingIcon"})`
  ${({theme:e})=>`\n  width: 18px;\n  height: 18px;\n  fill: ${p(e,g(e)?"colors.consumption.body.inverted.body":"colors.consumption.body.standard.body-deemphasized")};\n`}
`,w=i(l).withConfig({displayName:"PLPProductCardPrice"})`
  ${({theme:e})=>`  ${c(e,"color",g(e)?"colors.consumption.body.inverted.body":"colors.consumption.body.standard.subhed")};\n  `};
  ${({hasProductPriceColor:e,theme:t})=>e&&`\n  ${m(t,"typography.definitions.globalEditorial.numerical-small")};\n  `}
  ${({shouldUseProductPriceSecondary:e,theme:t})=>e&&`\n  ${m(t,"typography.definitions.globalEditorial.context-secondary")};\n  `}
  ${({hasProductNewPriceColor:e,theme:t})=>!e&&g(t)?`${c(t,"color","colors.consumption.body.inverted.body")}`:e?`${c(t,"color","colors.consumption.body.standard.accent")}`:""}
`;w.defaultProps={as:"span",colorToken:"colors.consumption.body.standard.link",typeIdentity:"typography.definitions.utility.button-utility"};const C=i(l).withConfig({displayName:"PLPProductCardOffer"})`
  /*  stylelint-disable value-no-vendor-prefix */
  display: box;
  margin-top: ${({hasMarginTopAuto:e})=>e?"auto":`${d(.5)}`};
  overflow: hidden;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
`;C.defaultProps={colorToken:"colors.consumption.body.standard.link",typeIdentity:"typography.definitions.utility.button-utility"};const v=i(s).withConfig({displayName:"PLPProductCardLink"})`
  min-height: 4em;
  max-height: 5em;
  ${u(n.md)} {
    min-height: 3.5em;
  }
`;v.defaultProps={colorToken:"colors.consumption.body.standard.link",hasUnderline:!0,typeIdentity:"typography.definitions.utility.button-utility"};const $=i(l).withConfig({displayName:"PLPProductCardBrandName"})`
  ${({isProductCardName:e,theme:t})=>e&&`${m(t,"typography.definitions.globalEditorial.context-primary")};\n    ${c(t,"color",g(t)?"colors.consumption.body.inverted.body":"colors.interactive.base.black")};\n    `}

  ${({hasPLPBrandNameContextTitle:e,theme:t})=>e&&`${m(t,"typography.definitions.globalEditorial.context-title")};\n    text-transform: uppercase;\n    `}
  display: -webkit-box;
  margin-top: ${d(.5)};
  overflow: hidden;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
`;$.defaultProps={colorToken:"colors.consumption.body.standard.subhed",typeIdentity:"typography.definitions.consumptionEditorial.subhed-aux-secondary"};const k=i(l).withConfig({displayName:"PLPProductCardName"})`
  ${({isProductCardName:e,theme:t})=>e&&`${m(t,"typography.definitions.globalEditorial.context-secondary")};\n    ${c(t,"color",g(t)?"colors.consumption.body.inverted.body":"colors.interactive.base.black")};\n  `};

  ${({hasPLPCardNameDescriptionCore:e,theme:t})=>e&&`${m(t,"typography.definitions.discovery.description-core")};\n`};
  display: -webkit-box;
  margin-top: ${d(.5)};
  overflow: hidden;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
`;k.defaultProps={colorToken:"colors.consumption.body.standard.subhed",typeIdentity:"typography.definitions.consumptionEditorial.subhed-aux-secondary"};const x=i.div.withConfig({displayName:"PLPProductCardBody"})`
  display: flex;
  flex: 1 0 auto;
  flex-direction: column;
  ${({hasImageGrid:e})=>`${!e&&`padding: 0 ${d(1)} ${d(1.5)};`};\n    ${e&&`padding-top:${d(1.5)};\n     min-height:100px;\n    `}`}
  text-align: left;
`,E=i.div.withConfig({displayName:"PLPProductCardImage"})`
  &::before {
    display: block;
    ${({theme:e})=>c(e,"background-color","colors.consumption.body.standard.bg-card")};
    padding-top: ${({paddingTop:e})=>e&&e.sm?`${e.sm}%`:"100%"};
    ${u(n.md)} {
      padding-top: ${({paddingTop:e})=>e&&e.lg?`${e.lg}%`:"100%"};
    }
    content: '';
  }
  position: relative;
  width: 100%;
  overflow: hidden;

  picture,
  img {
    position: absolute;
    top: 0;
    right: 0;
    bottom: 0;
    left: 0;
    margin: auto;
    background-color: ${({hasProductWhiteBackground:e,theme:t})=>e?`${p(t,"colors.background.white")}`:`${p(t,"colors.consumption.body.standard.bg-card")}`};
    max-width: 100%;
    ${({hasImageGrid:e})=>!e&&"object-fit: cover;"}
  }
`,S=i.div.withConfig({displayName:"PLPProductCardHeader"})`
  position: relative;
`,T=i.div.withConfig({displayName:"PLPProductCardObject"})`
  display: flex;
  flex-direction: column;
  border: 1px solid;
  border-color: transparent;
  height: 100%;
`,N=i.div.withConfig({displayName:"PLPProductCardWrapper"})`
  margin: 0;
  height: 100%;

  ${({shouldCheckProductInView:e,inView:t})=>e&&t&&"opacity: 0.4;"}

  &:hover {
    cursor: pointer;
    ${$},${k} {
      ${({isProductCardName:e,theme:t})=>e&&!g(t)&&`${c(t,"color","colors.consumption.body.standard.link-hover")};`}
    }
    ${k} {
      ${({isProductCardName:e})=>e&&"text-decoration-line:underline;"}
    }
  }
`,I=i(s).withConfig({displayName:"PLPVariantInfoWrapper"})`
  position: absolute;
  bottom: 6px;
  left: 6px;
  border: 1px solid;
  padding: ${d(.5)} ${d(1)};

  &:hover {
    text-decoration: none;
  }
  ${({theme:e})=>c(e,"background-color","colors.background.white")};
  ${({theme:e})=>c(e,"border-color","colors.background.light")};
`,B=i(l).withConfig({displayName:"PLPVariantInfo"})`
  text-decoration: none;
  ${m("typography.definitions.globalEditorial.context-secondary")}
  ${({theme:e})=>`  ${c(e,"color","colors.consumption.body.standard.subhed")};\n  `};
`;e.exports={PLPProductCardWrapper:N,PLPProductCardObject:T,PLPProductCardHeader:S,PLPProductCardImage:E,PLPProductCardBody:x,PLPProductCardBrandName:$,PLPProductCardOffer:C,PLPProductCardName:k,PLPProductCardLink:v,PLPProductCardPrice:w,PLPProductCardRetailerName:b,PLPProductCardSalePrice:h,PLPArrow:y,PLPVariantInfoWrapper:I,PLPVariantInfo:B,PLPShopping:f}},20199:(e,t,o)=>{const i=o(3442);t.A=(0,i.defineMessages)({atRetailerNameComponentText:{id:"PLPProductCard.AtRetailerNameComponentText",defaultMessage:"Shop at {sellerNameText}",description:"PLPProductCard component At RetailerName text"},shopNowComponentText:{id:"PLPProductCard.ShopNowComponentText",defaultMessage:"Shop Now",description:"PLPProductCard component At RetailerName text without RetailerName"},atRetailerNameLabel:{id:"PLPProductCard.AtRetailerNameLabel",defaultMessage:"$ {finalPriceLabel} At {sellerNameText}",description:"PLPProductCard component At RetailerName text with price"},buyAt:{id:"PLPProductCard.BuyAt",defaultMessage:"Buy At {sellerNameText}",description:"PLPProductCard component Buy At RetailerName text"}})},87475:(e,t,o)=>{const i=o(32485),n=o(5556),a=o(38221),r=o(96540),{useIntl:s}=o(3442),l=o(20811).A,{googleAnalytics:d}=o(90090),{useViewportObserver:c}=o(55030),{Disclaimer:m}=o(74307),p=o(39832),u=o(73275),g=o(18059),h=o(37537),{trackComponent:b}=o(92716),{formatGtmData:y,productImpressionTracking:f}=o(60162),{handleAffiliateLinkClick:w}=o(14307),{componentTracking:C}=o(90090),{ProductEmbedContent:v,ProductEmbedCTA:$,ProductEmbedImageLink:k,ProductEmbedWrapper:x,ProductEmbedImage:E,ProductEmbedImageCreditWrapper:S,ProductEmbedDek:T,ProductEmbedClampedDescription:N}=o(53985),I=e=>{const{className:t,contentType:o,ctaHref:n,ctaText:I,ctaAtRetailerName:B,dangerousCredit:P,dangerousDek:L,dangerousHed:A,embedSize:H,internalLink:M,isEmbedSizeEnabled:R,offerRetailer:D,offerUrl:_,image:O,isSponsored:F,isFirstProduct:W,hasProductEmbedPadding:U,hasProductEmbedHedTextCentreAlign:G,hasGalleryProductEmbedPadding:V,hedTag:j,multipleOffers:z,productBrand:q,productId:K,id:Y,productOfferVariation:J,shouldHaveAlternateHedSpacing:X,shouldHaveModerateWrapperPadding:Q,shouldShowBrandName:Z,shouldShowBrandInProductName:ee,showAffiliateDisclaimerOnFirstProduct:te,showOfferUrl:oe,showPriceOnButton:ie,variations:ne,dropShipSellers:ae,showLocalisedOffers:re,isLazy:se,variationName:le,shouldEnableBundleComponentAnalytics:de,index:ce,showClampedProductDescription:me}=e;r.useEffect((()=>{b("ProductEmbed",le)}),[le]);const[pe,ue]=r.useState(!1),{formatMessage:ge}=s(),he=((e,t,o)=>"venue"===e?o(l.venueCtaText):t||o(l.defaultCtaText))(o,I,ge);let be=!0;ae?.length>0&&(be=ae?.some((e=>!_?.toLowerCase().includes(e))));const{imageAlign:ye,marginDek:fe,contentAlign:we,buttonAlign:Ce,hasTopMargin:ve,contentPosition:$e,shouldDekBelowOffer:ke,hasMultipleLines:xe}=ne,Ee={tabIndex:-1,"aria-hidden":!0,"data-offer-retailer":D,"data-offer-url":_},Se={dangerousHed:A,brand:{name:q},id:K||Y,index:ce,contentType:o,offers:z,component:"product_embed",hotelLink:M};r.useEffect((()=>{window.addEventListener("load",(()=>f("ProductEmbed",document.getElementsByClassName("product-embed")))),window.addEventListener("scroll",a((()=>{f("ProductEmbed",document.getElementsByClassName("product-embed"))}),1e3))}),[]);const Te=(e,t)=>{y(window,{...Se},e,"ProductEmbed",t,A)};c(".product-embed",void 0,(e=>{e&&d.emitUniqueGoogleTrackingEvent("productembeds")}));const Ne=!(!R||!H),Ie=ge(l.defaultTextPreamble),Be={dangerousHed:q&&ee?`${q} ${A}`:A,dangerousDek:L,embedSize:H,marginDek:fe,productBrand:q,productId:K,shouldShowBrandName:Z,shouldDekBelowOffer:ke},Pe=e=>r.createElement(T,{className:"product-embed__dek",marginDek:fe,dangerouslySetInnerHTML:{__html:e},showClampedProductDescription:me,showLess:pe}),Le=e=>{const t=pe?"close":"open";return r.createElement(N,{linesInExtraLargeDesktop:3,isCollapsible:!0,showLess:pe,offset:2,onTextClick:()=>{ue(!pe),y(window,{...Se},Se.index,"ProductEmbed",null,"",t,"product_embed")}},Pe(e))};let Ae={};return de&&(Ae=C.addDataSectionTitleAttribute(de,"product carousel item",ce)),r.createElement(r.Fragment,null,te&&W&&r.createElement(m,{"data-testid":"ProductEmbedDisclaimer"}),r.createElement(x,{...Ae,"data-testid":"ProductEmbedWrapper",className:i("product-embed",{[`product-embed--image-${ye}`]:ye&&O&&!Ne},{"product-embed--no-bottom-padding":ne.noBottomPadding},t),imageAlign:ye&&O&&!Ne?ye:null,marginDek:!Ne&&fe?fe:null,hasTopMargin:ve,isSponsored:F,embedSize:H,noImage:!O&&Ne,noBottomPadding:ne.noBottomPadding,noRightLeftPadding:ne.noRightLeftPadding,hasSidePadding:ne.hasSidePadding,shouldHaveAlternateHedSpacing:X,shouldHaveModerateWrapperPadding:Q,shouldShowBrandName:Z,useEmbedSize:Ne,hasProductEmbedPadding:U,"data-item":JSON.stringify(Se),hasGalleryProductEmbedPadding:V},O&&(M?r.createElement(k,{href:M},r.createElement(E,{isLazy:se,as:u,...O,onClick:e=>Te(e)})):r.createElement(k,{as:p,href:oe?_:n,target:be?"_blank":"_self",rel:"sponsored noopener",attributes:Ee,onClick:e=>Te(e)},r.createElement(E,{isLazy:se,as:u,...O}),P&&r.createElement(S,{dangerouslySetInnerHTML:{__html:P}}))),r.createElement(v,{className:"product-embed__content",contentAlign:we,contentPosition:$e},r.createElement(h,{...Be,hasBottomMargin:ne.hasBottomMargin,hedTag:j,hasProductEmbedHedTextCentreAlign:G,showLess:pe,getClampedDescription:me?Le:Pe}),he&&n&&r.createElement($,{as:g,marginDek:fe,buttonAlign:Ce,noDek:!L&&ie,className:"product-embed__cta",defaultCTAText:he,ctaAtRetailerName:B,defaultTextForEmbedSize:Ne?Ie:null,hasMultipleLines:xe,embedSize:H,offers:z,onClickHandler:(e,t,o,i)=>{const n={"click text":H?`${H}_${t+1}_${e}`:`default_${t+1}_${e}`};d.emitGoogleTrackingEvent("buy-button-click",n),w("click",{type:"buy-button-click",label:e,position:t,link:o,component:"affiliate_button_link"}),Te(t,i)},productId:K,showCount:4,showOfferUrl:oe,showPriceOnButton:ie,productOfferVariation:J,dropShipSellers:ae,showLocalisedOffers:re,hasProductEmbedPadding:U,hasGalleryProductEmbedPadding:V}),ke&&L&&A&&"feature-small"!==H&&(me?Le(L):Pe(L)))))};I.propTypes={className:n.string,contentType:n.string,ctaAtRetailerName:n.string,ctaHref:n.string,ctaText:n.string,dangerousCredit:n.string,dangerousDek:n.string,dangerousHed:n.string,dropShipSellers:n.array,embedSize:n.string,hasGalleryProductEmbedPadding:n.bool,hasProductEmbedHedTextCentreAlign:n.bool,hasProductEmbedPadding:n.bool,hedTag:n.string,id:n.string,image:n.shape(u.propTypes),index:n.number,internalLink:n.string,isEmbedSizeEnabled:n.bool,isFirstProduct:n.bool,isLazy:n.bool,isSponsored:n.bool,multipleOffers:n.array,offerRetailer:n.string,offerUrl:n.string,productBrand:n.string,productId:n.string,productOfferVariation:n.string,shouldEnableBundleComponentAnalytics:n.bool,shouldHaveAlternateHedSpacing:n.bool,shouldHaveModerateWrapperPadding:n.bool,shouldShowBrandInProductName:n.bool,shouldShowBrandName:n.bool,showAffiliateDisclaimerOnFirstProduct:n.bool,showClampedProductDescription:n.bool,showLocalisedOffers:n.bool,showOfferUrl:n.bool,showPriceOnButton:n.bool,variationName:n.string,variations:n.shape({buttonAlign:n.oneOf(["left","right","center"]),contentAlign:n.oneOf(["start","end","center","space-between"]),contentPosition:n.oneOf(["start","end","center","top","bottom"]),imageAlign:n.oneOf(["left","top","center"]).isRequired,marginDek:n.oneOf(["top","bottom"]),noBottomPadding:n.bool.isRequired,hasMultipleLines:n.bool,hasBottomMargin:n.bool,hasSidePadding:n.bool,hasTopMargin:n.bool,noRightLeftPadding:n.bool,shouldDekBelowOffer:n.bool})},I.defaultProps={hasGalleryProductEmbedPadding:!1,hasProductEmbedPadding:!1,hedTag:"div",isEmbedSizeEnabled:!1,isLazy:!1,shouldEnableBundleComponentAnalytics:!1,shouldHaveAlternateHedSpacing:!1,shouldHaveModerateWrapperPadding:!1,shouldShowBrandInProductName:!1,shouldShowBrandName:!1,showClampedProductDescription:!1,variations:{imageAlign:"left",noBottomPadding:!1,hasSidePadding:!1,hasTopMargin:!0,shouldDekBelowOffer:!1,hasMultipleLines:!1,hasBottomMargin:!1}},I.displayName="ProductEmbed",e.exports=I},37537:(e,t,o)=>{const i=o(5556),n=o(96540),{ProductEmbedHed:a,ProductEmbedBrandName:r,ProductEmbedHedWrapper:s}=o(53985),l=({dangerousHed:e,dangerousDek:t,embedSize:o,hedTag:i,hasProductEmbedHedTextCentreAlign:l,productBrand:d,productId:c,shouldShowBrandName:m,shouldDekBelowOffer:p,hasBottomMargin:u,getClampedDescription:g})=>n.createElement(n.Fragment,null,n.createElement(s,{hasBottomMargin:u,hasProductEmbedHedTextCentreAlign:l},m&&d&&n.createElement(r,{dangerouslySetInnerHTML:{__html:d}}),e?n.createElement(a,{as:i,id:(e=>{if(e)return e})(c),dangerouslySetInnerHTML:{__html:e}}):n.createElement(a,{dangerouslySetInnerHTML:{__html:t}}),!p&&t&&e&&"feature-small"!==o&&g(t)));l.propTypes={dangerousDek:i.string,dangerousHed:i.string,embedSize:i.string,getClampedDescription:i.func,hasBottomMargin:i.bool,hasProductEmbedHedTextCentreAlign:i.bool,hedTag:i.string,productBrand:i.string,productId:i.string,shouldDekBelowOffer:i.bool,shouldShowBrandName:i.bool},e.exports=l},75871:(e,t,o)=>{const{asConfiguredComponent:i}=o(12892),n=o(19057);e.exports=i(n,"ProductEmbed")},53985:(e,t,o)=>{const{default:i,css:n}=o(75999),{calculateSpacing:a,getColorStyles:r,getTypographyStyles:s,minScreen:l,maxScreen:d,minMaxScreen:c,styledProperty:m}=o(26865),p=o(48286),{BaseText:u,BaseWrap:g,BaseLink:h}=o(76955),{BREAKPOINTS:b}=o(96472),{BodyWrapper:y}=o(29912),{ProductOfferCtaBlock:f}=o(61366),{ButtonWrapper:w,ButtonLabel:C,ButtonIconWrapper:v}=o(18974),$=e=>"feature-medium"===e,k=e=>"feature-small"===e||"feature-large"===e,x=e=>"feature-small"===e||"feature-medium"===e,E=e=>"feature-medium"===e||"feature-large"===e,S=i.div.withConfig({displayName:"ProductEmbedCTA"})`
  grid-column: 1/-1;
  grid-row: 2/3;
  margin-top: ${a(2)};

  .button--text-inside {
    padding: ${a(2)} 0.5rem;
  }
  ${({hasGalleryProductEmbedPadding:e})=>e&&` ${d(b.md)}{\n    ${f} > a {\n    padding: ${a(1)} 0;}\n    } \n  }`}
  ${({hasProductEmbedPadding:e,hasGalleryProductEmbedPadding:t})=>(e||t)&&`${f}{\n    ${C}{\n       padding:${a(1)} ${a(2)} 0;\n       margin-bottom: ${a(1)};\n    }\n  }`}
  ${({buttonAlign:e})=>"right"===e&&"position: relative;"}

  ${l(b.md)} {
    position: relative;
    grid-column: 2/3;
    max-width: ${a(46)};
  }

  & a {
    &:focus,
    &:link,
    &:visited,
    &:hover {
      text-decoration: none;
    }

    transition-timing-function: ease-in;
    transition-property: color, background, border;
  }
`,T=i(h).withConfig({displayName:"ProductEmbedImageLink"})`
  grid-area: product-image;
  grid-column: 1/2;
  grid-row: 1/2;
  ${({hasGallerySlideBackground:e})=>!e&&`padding-left: ${a(2)};`}

  &&&& {
    text-decoration: none;
  }
  ${l(b.md)} {
    grid-row: 1/-1;
    padding-left: 0;
  }
`,N=i.div.withConfig({displayName:"ProductEmbedImage"})``,I=i.div.withConfig({displayName:"ProductEmbedContent"})`
  grid-area: product-content;
  grid-column: 2/3;
  grid-row: 1/2;
  padding-right: ${a(2)};

  ${({contentAlign:e})=>"space-between"===e&&n`
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      height: 100%;
    `}

  ${({contentAlign:e,contentPosition:t})=>"center"===e&&"start"===t&&n`
    display: flex;
    flex-direction: column;
    justify-content: center;
  `}

  ${l(b.md)} {
    padding-right: 0;
  }
`,B=n`
  ${s("typography.definitions.consumptionEditorial.subhed-aux-secondary")}
  margin: 0;
  ${({theme:e})=>r(e,"color","colors.consumption.body.standard.subhed")};
`,P=i(u).withConfig({displayName:"ProductEmbedHed"})`
  ${B}
  ${y} & {
    ${B}
  }
`;P.defaultProps={as:"h2"};const L=i(u).withConfig({displayName:"ProductEmbedDek"})`
  ${s("typography.definitions.consumptionEditorial.description-embed")}
  margin-top: ${a(1)};
  ${({theme:e})=>r(e,"color","colors.consumption.body.standard.body")};
  ${l(b.md)} {
    margin-top: ${a(2)};
  }
  ${({showLess:e,showClampedProductDescription:t})=>t&&`\n    ${e?"overflow: hidden;":"\n  display: -webkit-box;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  -webkit-box-orient: vertical;\n  -webkit-line-clamp: 3;\n  "}\n`}
`;L.defaultProps={as:"div"};const A=n`
  && {
    grid-template-columns: repeat(2, 1fr);
    padding-right: 0;
    padding-left: 0;

    ${l(b.md)} {
      grid-template-columns:
        minmax(${a(20)}, 30%)
        1fr;
    }
  }
`,H=n`
  && {
    margin-bottom: ${a(3)};

    .product-offer__buy-button {
      max-width: ${a(33)};
    }

    ${l(b.md)} {
      padding-right: 0;
      padding-left: 0;
    }

    ${c(0,b.md)} {
      .product-offer__cta-block a {
        padding: ${a(2)} ${a(.5)};
      }

      .product-offer__buy-button .button__label {
        padding: 0;
      }
    }
  }
`,M=n`
  && {
    display: flex;
    flex-direction: column;
    margin-bottom: ${a(3)};
    padding: 0;

    .product-offer__buy-button {
      max-width: ${a(33)};
    }
  }
`,R=n`
  &.callout--group-item {
    && {
      grid-column: 1/-1;

      ${l(b.md)} {
        grid-column-gap: ${a(2)};
        grid-template-columns:
          minmax(${a(10)}, 40%)
          1fr;
        grid-row-gap: ${a(2)};
        margin-bottom: ${a(5)};
        padding: ${a(2)} 0 ${a(8)};

        ${T} {
          padding-left: ${a(2)};
        }

        ${I} {
          padding-right: ${a(2)};
        }
        ${S} {
          position: absolute;
          grid-column: 1/-1;
          max-width: none;
        }
      }
    }
  }
`,D=n`
  && {
    display: flex;
    flex-direction: column;
    margin-bottom: ${a(5)};
    padding-bottom: ${a(6)};
    ${({hasGalleryProductEmbedPadding:e})=>e&&`\n       &&&{\n       margin-bottom: ${a(8)};\n        ${d(b.md)}{\n          margin-bottom: ${a(6)};\n        }}\n       `}
    ${T} {
      ${({hasProductEmbedPadding:e})=>e?` padding: 0 ${a(1)};`:`padding: 0 ${a(2)};`}
      ${({hasGalleryProductEmbedPadding:e})=>e&&" padding: 0;"}
    }

    ${I} {
      padding-left: ${a(2)};
    }

    ${P} {
      ${({shouldHaveAlternateHedSpacing:e})=>e?`margin: ${a(.6)} 0 ${a(2)};`:`margin: ${a(1)} 0 0;`}
      ${({hasProductEmbedPadding:e})=>e&&`margin:${a(1)} 0;`}
      ${({hasGalleryProductEmbedPadding:e})=>e&&`margin:${a(2)} 0;`}
    }
    ${({marginDek:e,imageAlign:t})=>"bottom"===e&&"top"===t&&"padding-bottom: 0;"}

    ${L} {
      margin: ${a(2)} 0 0;
      ${({hasProductEmbedPadding:e,hasGalleryProductEmbedPadding:t})=>(e||t)&&`margin-bottom:${a(2)};`}
      ${({marginDek:e})=>"bottom"===e&&`\n        position: relative;\n        margin: ${a(2)} 0 ${a(2)};\n      `}
    }

    ${S} {
      ${({hasTopMargin:e})=>e?"margin-top: 1rem;":"margin: 0;"}
      ${({marginDek:e})=>e&&"position: relative;"}
      ${({noDek:e})=>e&&`margin-top: ${a(2)};`}
    }

    ${l(b.md)} {
      margin-bottom: ${a(7)};
      padding-bottom: ${a(5)};

      ${T} {
        padding: 0;
      }

      ${I} {
        padding: 0;
      }

      ${P} {
        ${({shouldShowBrandName:e})=>e?`margin: ${a(1)} 0 0;`:`margin: ${a(2)} 0 ${a(2)};`}
        ${({hasProductEmbedPadding:e})=>e&&`margin:${a(1)} 0;`}
        ${({hasGalleryProductEmbedPadding:e})=>e&&`margin:${a(2)} 0;`}
      }
      ${L} {
        margin: 0 0 ${a(2)};
      }
    }
  }

  &.callout--group-item {
    ${l(b.md)} {
      height: calc(100% - ${a(7)});
    }
  }
`,_=n`
  .grid--item & {
    &.callout--group-item {
      &.callout--group-item-1 {
        max-width: 960px;
      }

      &.callout--group-item-1,
      &.callout--group-item-2 {
        ${I} {
          ${m("contentAlign","center",n`
              display: flex;
              flex-direction: column;
              align-items: center;
              justify-content: center;
              text-align: center;
            `)}
        }
        ${c(b.sm,b.md)} {
          display: block;
          padding: 16px 1rem 4rem;
          max-width: 100%;

          ${T} {
            padding-left: 0;
          }
        }
      }
    }
  }
`,O=i(u).withConfig({displayName:"ProductEmbedImageCreditWrapper"})`
  padding-top: ${a(1)};
  padding-bottom: ${a(2)};
`;O.defaultProps={as:"p",colorToken:"colors.consumption.body.standard.body-deemphasized",typeIdentity:"typography.definitions.globalEditorial.accreditation-core"};const F=i(g).withConfig({displayName:"ProductEmbedWrapper"})`
  display: grid;
  position: relative;
  grid-column-gap: ${a(2)};
  grid-column: 1/-1;
  grid-template-areas: 'product-image product-content';
  grid-template-columns:
    minmax(${a(10)}, 40%)
    1fr;
  grid-row-gap: ${a(2)};
  ${({theme:e})=>r(e,"background-color","colors.consumption.body.standard.bg-card")};
  padding: ${a(2)} 0;
  ${({hasProductEmbedPadding:e})=>e&&`padding: ${a(1)} 0;`}
  ${({hasGalleryProductEmbedPadding:e})=>e&&"padding:0;"}
  ${l(b.md)} {
    grid-column-gap: ${a(4)};
    grid-column: 1 / span 8;
    grid-template-areas: 'product-image product-content';
    grid-template-columns:
      minmax(auto, ${a(30)})
      1fr;
    grid-template-rows: auto;
    grid-row-gap: 0;
    margin-bottom: ${a(7)};
    ${({shouldHaveModerateWrapperPadding:e})=>e?`padding: ${a(2)};`:`padding: ${a(5)} ${a(4)};`}
    ${({hasGalleryProductEmbedPadding:e})=>e&&"padding:0;"}
  }

  /* image align styles */
  ${m("imageAlign","top",D)}

  ${m("imageAlign","center",_)}

  ${m("imageAlign","left",R)}

  /* no-image styles */
  ${m("noImage",!0,n`
      display: flex;
    `)}
  ${({useEmbedSize:e,embedSize:t})=>e&&t&&n`
      ${T} {
        padding: 0;
        ${$(t)&&"margin: auto 0;"}
        ${k(t)&&`${l(b.md)} {\n            padding: 0;\n         }`}
      }

      ${I} {
        padding-left: 0;
        ${x(t)&&"margin: auto 0;"}
        ${E(t)&&"padding-right: 0;"}
        ${k(t)&&`${l(b.md)} {\n             padding-left: 0;\n         }`}
      }

      ${P} {
        ${(e=>s($(e)?"typography.definitions.discovery.subhed-section-tertiary":"typography.definitions.consumptionEditorial.subhed-aux-primary"))(t)}
        ${({theme:e})=>r(e,"color","colors.interactive.base.black")};
        ${x(t)&&"margin-top: 0;\n             line-height: 1.125em;"}
        ${k(t)&&`${l(b.md)} {\n              margin-top: 0;\n            }`}
      }

      ${L} {
        ${E(t)&&n`
          ${s("typography.definitions.consumptionEditorial.body-core")} margin-top: ${a(1)};
          ${({theme:e})=>r(e,"color","colors.consumption.body.standard.body")};
        `}
      }

      ${S} {
        ${E(t)&&`margin-top: ${a(2)};`}
        ${(e=>"feature-large"===e)(t)&&`${l(b.md)} {\n            position: relative;\n            margin-top: ${a(2)};\n           max-width: ${a(43)};\n          }`}
      }

      /* image size styles */
      ${(e=>{switch(e){case"feature-small":return A;case"feature-medium":return H;case"feature-large":return M;default:return null}})(t)}
    `}

    ${({noRightLeftPadding:e})=>e&&n`
      && {
        padding: 0;

        &:not(:nth-child(1)) {
          margin-top: 1rem;
        }

        ${T} {
          padding: 0;
        }

        ${I} {
          padding: 0;
        }

        ${O} {
          padding-bottom: 0;
        }
      }
    `}

    ${({noBottomPadding:e,hasSidePadding:t,shouldHaveModerateWrapperPadding:o,hasGalleryProductEmbedPadding:i})=>(e||t)&&((e,t,o,i)=>n`
    && {
      & {
        padding-bottom: 0;
      }
      ${e&&"text-align: center;\n      "}
      ${l(b.md)} {
        grid-column: 3 / span 4;
        text-align: left;
      }

      ${I} {
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        height: 100%;
      }

      ${S} {
        position: relative;
        ${e&&`\n          margin-right: ${a(-2)};\n          margin-left: ${a(-2)};\n          ${l(b.md)} {\n            margin-right: ${a(-4)};\n            margin-left: ${a(-4)};\n          }\n        `}
        ${o&&` \n          ${l(b.md)} {\n            margin-right: ${a(-2)};\n            margin-left: ${a(-2)};\n          }\n        `}
        ${i&&` \n            ${l(b.md)} {\n              margin-right: 0;\n              margin-left: 0;\n            }\n          `}
        width: unset;
        min-width: unset;
        max-width: unset;

        ${t&&`\n            & a {\n              &:active,\n              &:focus {\n                ${({theme:e})=>r(e,"background-color","colors.interactive.base.brand-primary")};\n                ${({theme:e})=>r(e,"border-color","colors.interactive.base.brand-primary")};\n              }\n            }\n        `}
      }
    }

    ${y} > .body__inner-container > && {
      ${l(b.md)} {
        margin-right: auto;
        margin-left: auto;
        width: 50%;
      }
    }
  `)(e,t,o,i)}
`;F.defaultProps={bottomSpacing:5};const W=i.div.withConfig({displayName:"ProductEmbedBrandName"})`
  margin-top: ${a(1)};
  text-align: left;
  ${({theme:e})=>s(e,"typography.definitions.globalEditorial.context-secondary")};
  text-transform: uppercase;
  ${({theme:e})=>r(e,"color","colors.consumption.body.standard.body-deemphasized")};
`,U=i.div.withConfig({displayName:"ProductEmbedHedWrapper"})`
  ${({hasBottomMargin:e})=>e?`\n      ${d(b.md)} {\n          margin-bottom: ${a(2)};\n      }`:" "}
  ${({hasProductEmbedHedTextCentreAlign:e})=>e&&`\n  text-align:center;\n  &{\n  margin-bottom: ${a(0)};\n  }`}
`,G=i(p).withConfig({displayName:"ProductEmbedClampedDescription"})`
  && {
    ${w} {
      ${({showLess:e})=>e?`margin: -${a(1)} 0 ${a(2)} 0;`:`margin: ${a(1)} 0 ${a(2)} 0;`}
      padding: 0;
      min-width: auto;
      height: 24px;
    }
    ${C} {
      padding: 0;
      width: 100%;
      text-align: left;
      ${s("typography.definitions.utility.button-bulletin")};
      ${({theme:e})=>`  ${r(e,"color","colors.interactive.base.black")};`};
    }
  }
  ${v} {
    svg {
      width: 24px;
      height: 24px;
    }
    padding: 0;
  }
`;e.exports={ProductEmbedContent:I,ProductEmbedCTA:S,ProductEmbedDek:L,ProductEmbedHed:P,ProductEmbedImageLink:T,ProductEmbedWrapper:F,ProductEmbedImage:N,ProductEmbedImageCreditWrapper:O,ProductEmbedBrandName:W,ProductEmbedHedWrapper:U,ProductEmbedClampedDescription:G}},20811:(e,t,o)=>{const i=o(3442);t.A=(0,i.defineMessages)({priceWithNoSellerPreamble:{id:"ProductEmbed.PriceWithNoSellerPreamble",defaultMessage:"Buy for {price}",description:"ProductEmbed component price text without seller name preamble"},priceWithSellerPreamble:{id:"ProductEmbed.PriceWithSellerPreamble",defaultMessage:"{price} at {sellerName}",description:"ProductEmbed component price text with seller name preamble"},defaultTextPreamble:{id:"ProductEmbed.DefaultTextPreamble",defaultMessage:"Learn More",description:"ProductEmbed component default text for price button"},defaultCtaText:{id:"ProductEmbed.DefaultCtaText",defaultMessage:"Buy It",description:"ProductEmbed component default CTA text",isConfigurable:!0},venueCtaText:{id:"ProductEmbed.VenueCtaText",defaultMessage:"Book Now",description:"ProductEmbed component CTA text for venue content type"}})},19057:(e,t,o)=>{const{asVariation:i}=o(81372),n=o(87475);n.ImageLeft=i(n,"ImageLeft",{imageAlign:"left",noBottomPadding:!1}),n.ImageTop=i(n,"ImageTop",{imageAlign:"top",noBottomPadding:!1}),n.ImageTopNoBottomPadding=i(n,"ImageTopNoBottomPadding",{imageAlign:"top",noBottomPadding:!0,hasBottomMargin:!0}),n.ImageTopDekwithMargin=i(n,"ImageTopDekwithMargin",{imageAlign:"top",noBottomPadding:!1,marginDek:"bottom"}),n.ImageTopNoBottomPaddingContentAlign=i(n,"ImageTopNoBottomPaddingContentAlign",{imageAlign:"top",noBottomPadding:!0,contentAlign:"end",hasBottomMargin:!0}),n.ImageTopNoBottomPaddingContentAlignWithMultiLine=i(n,"ImageTopNoBottomPaddingContentAlignWithMultiLine",{imageAlign:"top",noBottomPadding:!0,contentAlign:"end",hasMultipleLines:!0,hasBottomMargin:!0}),n.ImageLeftButtonAlignRight=i(n,"ImageLeftButtonAlignRight",{imageAlign:"left",noBottomPadding:!1,buttonAlign:"right"}),n.ImageLeftWithButtonAndTextCentered=i(n,"ImageLeftWithButtonAndTextCentered",{imageAlign:"center",noBottomPadding:!1,contentAlign:"center"}),n.ImageLeftWithButtonAndTextVerticallyCentered=i(n,"ImageLeftWithButtonAndTextVerticallyCentered",{imageAlign:"center",noBottomPadding:!1,contentAlign:"center",contentPosition:"start"}),n.ItemLeftCaptionAboveMultipleButtonsWithPrice=i(n,"ItemLeftCaptionAboveMultipleButtonsWithPrice",{imageAlign:"top",noBottomPadding:!1,hasSidePadding:!0,hasTopMargin:!0,shouldDekBelowOffer:!0},{shouldShowBrandName:!0,shouldShowBrandInProductName:!1,showPriceOnButton:!0,productOfferVariation:"ButtonWithPriceSection"}),n.ImageTopDekwithMarginNoRightLeftPadding=i(n,"ImageTopDekwithMarginNoRightLeftPadding",{imageAlign:"top",noBottomPadding:!1,marginDek:"bottom",noRightLeftPadding:!0}),n.ImageTopButtonAlignmentForSideBySideProduct=i(n,"ImageTopButtonAlignmentForSideBySideProduct",{imageAlign:"top",noBottomPadding:!1,contentAlign:"space-between"}),e.exports=n},75217:(e,t,o)=>{const i=o(5556),n=o(96540),{trackComponent:a}=o(92716),{PymInteractiveIframeEmbedWrapper:r,PymInteractiveIframeEmbedContainer:s,PymInteractiveIframEmbedContent:l,PymInteractiveIframEmbedCaption:d}=o(60430),c=({className:e,caption:t,offsetHeight:o,title:i,url:c})=>{n.useEffect((()=>{a("PymInteractiveIframeEmbed")}),[]);const m=n.useRef(),p=n.useRef(),u=({source:e,origin:t,data:i})=>{const{type:n,height:a}=i;let r;p.current&&m.current&&m.current.src.startsWith(t)&&m.current.contentWindow===e&&("string"==typeof i&&-1!==i.indexOf("apym")?r=i.replace("apym",""):"embed-size"===n&&(r=a),r&&(p.current.style.height=`${Number(r)+o}px`))};return n.useEffect((()=>(window.addEventListener("message",u),()=>{window.removeEventListener("message",u)}))),n.createElement(r,{"data-testid":"PymInteractiveIframeEmbedWrapper",className:e,ref:p},n.createElement(s,null,n.createElement(l,{title:i,src:c,ref:m,scrolling:"no"}),t&&n.createElement(d,{dangerousCaptionText:t})))};c.propTypes={caption:i.string,className:i.string,offsetHeight:i.number,title:i.string,url:i.string.isRequired},c.defaultProps={offsetHeight:0,title:"Interactive Iframe Embed"},c.displayName="PymInteractiveIframeEmbed",e.exports=c},39122:(e,t,o)=>{const{asConfiguredComponent:i}=o(12892),n=o(75217);e.exports=i(n,"PymInteractiveIframeEmbed")},60430:(e,t,o)=>{const i=o(75999).default,n=o(14760),{calculateSpacing:a,getTypographyStyles:r,getColorStyles:s}=o(26865),l=i.figure.withConfig({displayName:"PymInteractiveIframeEmbedWrapper"})`
  margin: ${a(5,"px")} auto;
  height: 100%;
  text-align: center;
`,d=i.div.withConfig({displayName:"PymInteractiveIframeEmbedContainer"})`
  width: 100%;
  height: 100%;
`,c=i.iframe.withConfig({displayName:"PymInteractiveIframEmbedContent"})`
  border: 0;
  width: 100%;
  max-width: 100%;
  height: 100%;
`,m=i(n).withConfig({displayName:"PymInteractiveIframEmbedCaption"})`
  ${({theme:e,typeIdentity:t})=>r(e,t)}
  ${({theme:e,colorToken:t})=>s(e,"color",t)};
`;m.defaultProps={colorToken:"colors.consumption.body.standard.body",typeIdentity:"typography.definitions.globalEditorial.context-secondary"},e.exports={PymInteractiveIframeEmbedWrapper:l,PymInteractiveIframeEmbedContainer:d,PymInteractiveIframEmbedContent:c,PymInteractiveIframEmbedCaption:m}},1825:(e,t,o)=>{const i=o(5556),n=o(96540),a=o(52540),r=o(73275),{trackComponent:s}=o(92716),{ReviewEmbedContentCard:l,ReviewEmbedWrapper:d,ReviewEmbedHr:c}=o(88920),m=({artistName:e,buttonTextContent:t,contributors:o,className:i,dangerousDek:a,dangerousHed:r,hasWhiteBg:m,image:p,showArtist:u,showButton:g,showByline:h,showHr:b,showSideBySide:y,url:f})=>(n.useEffect((()=>{s("ReviewEmbed")}),[]),n.createElement(d,{className:i},b&&n.createElement(c,null),n.createElement(l,{artistName:u?e:"",buttonTextContent:t,contributors:o,dangerousDek:a,dangerousHed:r,image:p,url:f,showButton:g,showByline:h,hasWhiteBg:m,showSideBySide:y}),b&&n.createElement(c,null)));m.propTypes={artistName:i.string,buttonTextContent:i.string,className:i.string,contributors:i.shape(a.propTypes.contributors),dangerousDek:i.string,dangerousHed:i.string,hasWhiteBg:i.bool,image:i.shape(r.propTypes),showArtist:i.bool,showButton:i.bool,showByline:i.bool,showHr:i.bool,showSideBySide:i.bool,url:i.string},m.defaultProps={artistName:"",buttonTextContent:"",hasWhiteBg:!1,showArtist:!1,showButton:!1,showByline:!0,showHr:!0,showSideBySide:!0},e.exports=m},66268:(e,t,o)=>{e.exports=o(1825)},88920:(e,t,o)=>{const i=o(75999).default,{BREAKPOINTS:n}=o(96472),{calculateSpacing:a}=o(26865),r=o(78942),s=i.div.withConfig({displayName:"ReviewEmbedWrapper"})`
  @media (min-width: ${n.md}) {
    margin: ${a(5)} 0;
  }
`,l=i(r).withConfig({displayName:"ReviewEmbedContentCard"})`
  margin: ${a(5)} 0 ${a(4)};
`,d=i.hr.withConfig({displayName:"ReviewEmbedHr"})`
  display: block;
  border: 0;
  padding: 0;
  height: 1px;
`;e.exports={ReviewEmbedContentCard:l,ReviewEmbedWrapper:s,ReviewEmbedHr:d}},93246:(e,t,o)=>{const i=o(5556),n=o(96540),a=o(32485),{SelectionControlListWrapper:r,SelectionControlListLegend:s}=o(18619),{trackComponent:l}=o(92716),d=({children:e,className:t,dangerousLegend:o,hasChildStyling:i,variations:d,variationName:c})=>{n.useEffect((()=>{l("SelectionControlList",c)}),[c]);const m="inverted"===d.theme;return n.createElement(r,{role:"radiogroup",className:t,isInverted:m,"data-testid":"SelectionControlListWrapper"},n.createElement(s,{className:"selection-control-list__legend--hidden","data-testid":"SelectionControlListLegend",dangerouslySetInnerHTML:{__html:o}}),n.Children.map(e,(e=>{const{className:t}=e.props;return n.cloneElement(e,{className:a(t,{"selection-control-list__item":i})})})))};d.propTypes={children:i.node,className:i.string,dangerousLegend:i.string.isRequired,hasChildStyling:i.bool,variationName:i.string,variations:i.shape({theme:i.oneOf(["standard","inverted"])})},d.defaultProps={hasChildStyling:!0,variations:{theme:"standard"}},e.exports=d},10673:(e,t,o)=>{e.exports=o(77887)},18619:(e,t,o)=>{const i=o(75999).default,{getColorStyles:n,calculateSpacing:a}=o(26865),{hideVisually:r}=o(52813),{BREAKPOINTS:s}=o(96472),{UtilitySelectionControlLabelWrapper:l}=o(20404),{DiscoverySelectionControlLabelWrapper:d}=o(69741),c=i.fieldset.withConfig({displayName:"SelectionControlListWrapper-sc"})`
  ${({theme:e,isInverted:t})=>t&&n(e,"background","colors.interactive.base.black")};

  .selection-control-list__item {
    &${l} {
      padding: ${a(2)} 0 ${a(1)};
    }
    &${d} {
      border-bottom: 1px solid;
      ${({theme:e})=>n(e,"border-color","colors.discovery.body.white.divider")};
      padding: ${a(4)} 0;
    }

    &:first-of-type {
      padding-top: 0;
    }
    @media (min-width: ${s.sm}) {
      &:last-of-type {
        border: 0;
        padding-bottom: 0;
      }
    }
  }
`,m=i.legend.withConfig({displayName:"SelectionControlListLegend"})`
  ${r()}
`;e.exports={SelectionControlListWrapper:c,SelectionControlListLegend:m}},77887:(e,t,o)=>{const{asVariation:i}=o(81372),n=o(93246);n.Inverted=i(n,"Inverted",{theme:"inverted"}),e.exports=n},36291:(e,t,o)=>{const i=o(5556),n=o(96540),a=o(32485),{useIntl:r}=o(3442),{connector:s}=o(57744),l=o(73275),d=o(83164).A,{default:c}=o(13659),{googleAnalytics:m}=o(90090),{trackComponent:p}=o(92716),{SeriesNavigationAsset:u,SeriesNavigationItemContainer:g,SeriesNavigationDek:h,SeriesNavigationHeadingContainer:b,SeriesNavigationHed:y,SeriesNavigationItemDek:f,SeriesNavigationItemHed:w,SeriesNavigationItemNowReading:C,SeriesNavigationList:v,SeriesNavigationListItem:$,SeriesNavigationResponsiveAssetComingSoonText:k,SeriesNavigationResponsiveAssetContainer:x,SeriesNavigationTextContainer:E,SeriesNavigationWrapper:S,UnpublishedResponsiveAssetContainer:T}=o(54362),N="Coming soon",I="Now reading",B={[N]:d.comingSoonText,[I]:d.nowReadingText},P=({comingSoonText:e,nowReadingText:t,links:o})=>{const{formatMessage:i}=r(),s=a("grid");return o.length?n.createElement(v,{className:s},o.map(((o,a)=>{const r=a,{dek:s,hed:d,image:p,isCurrent:h,isExternal:b,isPublished:y,url:v}=o,S=!y&&!b,N=p&&(p.segmentedSources||p.sources);return n.createElement($,{key:r,onClick:()=>(e=>{c(e,window.location.hostname)?window.open(e,"_blank"):window.location=e})(v)},n.createElement(g,null,N&&n.createElement(u,{isComingSoon:S},n.createElement(x,{isComingSoon:S},S?n.createElement(n.Fragment,null,n.createElement(k,null,i(B[e])),n.createElement(T,null,n.createElement(l,{...p,isLazy:!0}))):n.createElement(l,{...p,isLazy:!0}))),n.createElement(E,null,d&&(S?n.createElement(w,{isComingSoon:S,dangerouslySetInnerHTML:{__html:d}}):n.createElement(w,null,n.createElement("a",{href:v,dangerouslySetInnerHTML:{__html:d},onClick:()=>{return e=d,void m.emitGoogleTrackingEvent("seriesnavigation",{title:e});var e}}))),!h&&s&&n.createElement(f,{isComingSoon:S,dangerouslySetInnerHTML:{__html:s}}),h&&n.createElement(C,{isCurrent:h,dangerouslySetInnerHTML:{__html:i(B[t])}}))))}))):null};P.propTypes={comingSoonText:i.string,links:i.arrayOf(i.shape({dek:i.string,hed:i.string,isExternal:i.bool,url:i.string})),nowReadingText:i.string},P.defaultProps={links:[]};const L=({className:e,comingSoonText:t,nowReadingText:o,dividerColor:i,pageBackgroundTheme:r,seriesData:s})=>{if(n.useEffect((()=>{p("SeriesNavigation")}),[]),!s)return null;const{hed:l,dek:d,links:c}=s,m={comingSoonText:t,hed:l,dek:d,links:c,nowReadingText:o},u=a("grid",e);return n.createElement(S,{className:u,pageBackgroundTheme:r,dividerColor:i},n.createElement(b,null,l&&n.createElement(y,{dangerouslySetInnerHTML:{__html:l}}),d&&n.createElement(h,{dangerouslySetInnerHTML:{__html:d}})),n.createElement(P,{...m}))};L.displayName="SeriesNavigation",L.propTypes={className:i.string,comingSoonText:i.string,dividerColor:i.string,nowReadingText:i.string,pageBackgroundTheme:i.string,seriesData:i.shape({hed:i.string,dek:i.string,image:i.object,links:i.arrayOf(i.shape({hed:i.string,dek:i.string,image:i.object,isCurrent:i.bool,isExternal:i.bool,isPublished:i.bool,promoHed:i.string,url:i.string}))})},L.defaultProps={comingSoonText:N,nowReadingText:I,seriesData:null},e.exports=s(L,{keysToPluck:["seriesData"]})},78118:(e,t,o)=>{const{asConfiguredComponent:i}=o(12892),n=o(36291);e.exports=i(n,"SeriesNavigation")},54362:(e,t,o)=>{const i=o(75999).default,{applyGridSpacing:n,cssVariablesGrid:a,applyCustomDividerColor:r}=o(1123),{BaseText:s}=o(76955),{calculateSpacing:l,getTypographyStyles:d,getColorStyles:c}=o(26865),{BREAKPOINTS:m}=o(96472),{universalGridCore:p}=o(89085),{applyCustomBackgroundColor:u}=o(1123),g=i.div.withConfig({displayName:"SeriesNavigationAsset"})`
  ${({isComingSoon:e})=>e?"background: black;":""}
`,h=i.div.withConfig({displayName:"SeriesNavigationItemContainer"})`
  @media (max-width: ${m.md}) {
    width: ${l(22)};
  }
`,b=i.div.withConfig({displayName:"SeriesNavigationDek"})`
  ${({theme:e})=>d(e,"typography.definitions.discovery.description-page")};
`,y=i.div.withConfig({displayName:"SeriesNavigationHeadingContainer"})`
  grid-column: 1/-1;
  padding-top: ${l(2)};
`,f=i.p.withConfig({displayName:"SeriesNavigationHed"})`
  ${({theme:e})=>d(e,"typography.definitions.discovery.hed-core-primary")};

  margin-top: 0;
  margin-bottom: ${l(.25)};
`,w=i(s).withConfig({displayName:"SeriesNavigationItemDek"})`
  ${({theme:e})=>d(e,"typography.definitions.globalEditorial.context-secondary")};
  ${({isComingSoon:e})=>e?"opacity: 43%":""}
`;w.defaultProps={isComingSoon:!1};const C=i(s).withConfig({displayName:"SeriesNavigationItemHed"})`
  ${({isComingSoon:e})=>e?"opacity: 43%;":""};

  a {
    text-decoration: none;
    color: inherit;

    &:hover {
      text-decoration: underline;
    }
  }
`;C.defaultProps={as:"p",bottomSpacing:.6875,isComingSoon:!1,topSpacing:1,typeIdentity:"typography.definitions.discovery.hed-bulletin-primary"};const v=i(s).withConfig({displayName:"SeriesNavigationItemNowReading"})`
  ${({theme:e})=>d(e,"typography.definitions.globalEditorial.context-secondary")};

  ${({theme:e})=>c(e,"color","colors.interactive.feedback.invalid-primary")};
`,$=i.ul.withConfig({displayName:"SeriesNavigationList"})`
  grid-column: 1/-1;
  margin: 0;
  padding: 0 0 0.5rem 0;
  height: 100%;
  list-style: none;

  &.grid {
    ${p()}
  }
  @media (max-width: ${m.md}) {
    &.grid {
      display: flex;
      flex-wrap: nowrap;
      align-items: flex-start;
      padding: 0 0 1rem 0;
      width: 100%;
      overflow-x: scroll;
    }
  }
`,k=i.li.withConfig({displayName:"SeriesNavigationListItem"})`
  display: inline-block;
  grid-column: span 3;
  cursor: pointer;

  @media (max-width: ${m.md}) {
    &:last-child {
      padding-right: ${l(3)};
    }
  }

  @media (min-width: ${m.lg}) {
    grid-column: span 2;
  }
`,x=i.div.withConfig({displayName:"SeriesNavigationResponsiveAssetContainer"})`
  position: relative;
`,E=i(s).withConfig({displayName:"SeriesNavigationResponsiveAssetComingSoonText"})`
  position: absolute;
  top: ${l(1)};
  left: ${l(1.25)};
  z-index: 1;
`;E.defaultProps={as:"span",colorToken:"colors.background.adContainer.special",typeIdentity:"typography.definitions.discovery.subhed-section-secondary"};const S=i.div.withConfig({displayName:"SeriesNavigationWrapper"})`
  ${a()}
  ${n("padding")};

  grid-template-rows: auto auto;
  border-bottom: 1px solid;
  padding-bottom: ${l(1)};
  width: 100%;

  ${({dividerColor:e,theme:t})=>e?`${r(e)};`:`${c(t,"border-color","colors.consumption.body.standard.divider")};`}

  ${({pageBackgroundTheme:e,theme:t})=>e?`${u(e)};`:`${c(t,"background","colors.foundation.menu-bg.collapsed")};`}
  &.grid {
    ${p()}
  }
`,T=i.div.withConfig({displayName:"SeriesNavigationTextContainer"})`
  margin-top: ${l(2)};
`,N=i.div.withConfig({displayName:"UnpublishedResponsiveAssetContainer"})`
  opacity: 43%;
`;e.exports={SeriesNavigationAsset:g,SeriesNavigationItemContainer:h,SeriesNavigationDek:b,SeriesNavigationHeadingContainer:y,SeriesNavigationHed:f,SeriesNavigationItemDek:w,SeriesNavigationItemHed:C,SeriesNavigationItemNowReading:v,SeriesNavigationList:$,SeriesNavigationListItem:k,SeriesNavigationResponsiveAssetComingSoonText:E,SeriesNavigationResponsiveAssetContainer:x,SeriesNavigationTextContainer:T,SeriesNavigationWrapper:S,UnpublishedResponsiveAssetContainer:N}},83164:(e,t,o)=>{const i=o(3442);t.A=(0,i.defineMessages)({comingSoonText:{id:"ComingSoon.SeriesNavigation",defaultMessage:"COMING SOON",description:"ChannelFilter component Coming Soon text"},nowReadingText:{id:"NowReading.SeriesNavigation",defaultMessage:"Now Reading",description:"SeriesNavigation component Now Reading text"}})},91440:(e,t,o)=>{const i=o(5556),n=o(96540),{useIntl:a}=o(3442),r=o(38221),s=o(73275),l=o(10934),d=o(30830),c=o(67611),{calculateSpacing:m}=o(26865),{trackComponent:p}=o(92716),{ShoppableAssetEmbedIconWrapper:u,ShoppableAssetEmbedIcon:g,ShoppableAssetEmbedIconHoverText:h,ShoppableAssetEmbedAssetContainer:b,ShoppableAssetEmbedDrawer:y}=o(22879),{AssetEmbedWrapper:f,AssetEmbedResponsiveAsset:w,AssetEmbedCaption:C}=o(41108),v=o(58009).A,{BREAKPOINTS:$}=o(96472),k=({attributes:e,className:t,dangerousCaption:o,dangerousCredit:i,image:s,shoppableItems:k=[],variations:x,variationName:E})=>{n.useEffect((()=>{p("ShoppableAssetEmbed",E)}),[E]);const{formatMessage:S}=a(),[T,N]=n.useState(!1),[I,B]=n.useState(!1),[P,L]=n.useState(!1);n.useEffect((()=>{const e=()=>{const e=`(max-width: ${$.md})`,t=window.matchMedia(e).matches;t&&!P&&L(!0),!t&&P&&L(!1)},t=r(e,300);return e(),window.addEventListener("resize",t),()=>window.removeEventListener("resize",t)}),[P]);const A=P?2:7;if(!s)return null;const H=o||i,M=()=>{T&&B(!I)},R={spacing:{sm:m(1),md:m(1),lg:m(1)},width:{sm:`calc(45% - ${m(1.5)})`,md:`calc(47% - ${m(1.5)})`,lg:`calc(14% - ${m(2)})`}};return n.createElement(f,{...e,isAlignedLeft:"left"===x?.contentAlign,isAlignedRight:"right"===x?.contentAlign,className:t},n.createElement(b,{onClick:M},n.createElement(w,{...s,isLazy:!0,onAssetLoaded:()=>N(!0)}),n.createElement(u,{showIcon:T},n.createElement(g,null,n.createElement(l,null)),n.createElement(h,null,S(v.shoppingIconHoverText)))),n.createElement(y,{isOpen:I,onClose:M,showCloseButton:!0},n.createElement(d,{hasControls:k.length>A,controlPlacement:"space-between",controlPosition:"center",hasPadding:!0,hideHeaderBorder:!0,title:S(v.shoppingIconHoverText)},k.map(((e,t)=>n.createElement(d.CarouselItem,{...R,key:t},n.createElement(c,{...e,isProductCardName:!0,hasUnderlineHed:!1})))))),H&&n.createElement(C,{dangerousCaptionText:o,dangerousCredit:i}))};k.propTypes={attributes:i.object,className:i.string,dangerousCaption:i.string,dangerousCredit:i.string,image:i.shape(s.propTypes),shoppableItems:i.array,variationName:i.string,variations:i.shape({contentAlign:i.oneOf(["left","right"])})},k.displayName="ShoppableAssetEmbed",e.exports=k},82077:(e,t,o)=>{e.exports=o(96091)},22879:(e,t,o)=>{const i=o(75999).default,{calculateSpacing:n,getColorToken:a}=o(26865),{BREAKPOINTS:r}=o(96472),{BaseText:s,BaseWrap:l}=o(76955),d=o(98653),c=i.div.withConfig({displayName:"ShoppableAssetEmbedIconWrapper"})`
  display: none;
  position: absolute;
  bottom: ${n(2)};
  left: ${n(2)};
  transition: max-width 0.32s ease;
  border: ${n(.2)} solid
    ${({theme:e})=>a(e,"colors.consumption.lead.standard.divider")};
  border-radius: ${n(6)};
  background-color: ${({theme:e})=>a(e,"colors.background.white")};
  min-width: ${n(5)};
  max-width: 0%;
  height: ${n(5)};
  overflow: hidden;
  white-space: nowrap;
  ${({showIcon:e})=>e&&"display: block"};

  @media (min-width: ${r.md}) {
    bottom: ${n(3)};
    left: ${n(3)};
  }
`,m=i("span").withConfig({displayName:"ShoppableAssetEmbedIcon"})`
  svg {
    position: absolute;
    bottom: ${n(.6)};
    left: ${n(.28)};
  }
`,p=i(s).withConfig({displayName:"ShoppableAssetEmbedIconHoverText"})`
  transition: max-width 0.32s ease;
  padding-right: ${n(2.6)};
  padding-left: ${n(5.8)};
  max-width: 0;
`;p.defaultProps={as:"span",colorToken:"colors.consumption.body.special.link",typeIdentity:"typography.definitions.utility.button-utility"};const u=i(l).withConfig({displayName:"ShoppableAssetEmbedContainer"})`
  display: inline-block;
  position: relative;

  &:hover {
    cursor: pointer;
    @media (min-width: ${r.md}) {
      ${p},
      ${c} {
        max-width: 100%;
      }
    }
  }
`,g=i(d.Bottom).withConfig({displayName:"ShoppableAssetEmbedContainer"})`
  && {
    padding: 0 ${n(8)};
    @media (max-width: ${r.md}) {
      padding: 0 ${n(3)};
    }
  }
`;e.exports={ShoppableAssetEmbedIconWrapper:c,ShoppableAssetEmbedIcon:m,ShoppableAssetEmbedIconHoverText:p,ShoppableAssetEmbedAssetContainer:u,ShoppableAssetEmbedDrawer:g}},58009:(e,t,o)=>{const i=o(3442);t.A=(0,i.defineMessages)({shoppingIconHoverText:{id:"ShoppableAssetEmbed.shoppingIconHoverText",defaultMessage:"Shop the look",description:"ShoppableAssetEmbed component shopping icon on hover text"}})},96091:(e,t,o)=>{const{asVariation:i}=o(81372),n=o(91440);n.LeftAlign=i(n,"LeftAlign",{contentAlign:"left"}),n.RightAlign=i(n,"RightAlign",{contentAlign:"right"}),e.exports=n},43709:(e,t,o)=>{e.exports=o(7035)},7035:(e,t,o)=>{const{asVariation:i}=o(81372),n=o(87339);n.Inverted=i(n,"Inverted",{},{isInverted:!0,viewAllButtonVariation:"UtilityInverted",btnStyle:"outlined"}),n.ButtonPrimaryOutlined=i(n,"ButtonPrimaryOutlined",{},{viewAllButtonVariation:"Primary",btnStyle:"outlined"}),n.ButtonPrimaryOutlinedCompact=i(n,"ButtonPrimaryOutlinedCompact",{},{viewAllButtonVariation:"Primary",btnStyle:"outlined",hasModerateSpacing:!1}),e.exports=n},64236:(e,t,o)=>{const i=o(5556),n=o(96540),{useIntl:a}=o(3442),r=o(71681).A,{SummaryItemFeaturedWrapper:s,FeaturedTitle:l,FeaturedLink:d}=o(56503),{trackComponent:c}=o(92716),m=o(74992),{componentTracking:p}=o(90090),u=({hasRubricBelowHed:e,header:t,hedTag:o,linkLabel:i,ctaUrl:u,isHiddenOnMobile:g,shouldEnableBundleComponentAnalytics:h,shouldHideFeaturedDek:b,shouldHoldImageSpace:y,summaryItemProps:f,summaryItemVariation:w,trackingNamespace:C})=>{n.useEffect((()=>{c("SummaryItemFeatured")}),[]);const{url:v,rubric:$}=!!f&&f,k=m[w],{formatMessage:x}=a(),E=p.addDataSectionTitleAttribute(h,C?.summaryItem),S=p.addDataSectionTitleAttribute(h,C?.featureLink);return n.createElement(s,{isHiddenOnMobile:g,"data-testid":"SummaryItemFeatured"},n.createElement(l,{as:o,dangerouslySetInnerHTML:{__html:t||x(r.featuredTitle)}}),n.createElement(k,{...f,rubric:$,shouldHideDangerousDek:b,analyticsDataAttribute:E,hedTag:"div",shouldHideMetadataSecondary:!0,shouldHidePublishDate:!0,shouldHoldImageSpace:y,hasRubricBelowHed:e}),i&&n.createElement(d,{...S},n.createElement("a",{href:u||v,dangerouslySetInnerHTML:{__html:i}})))};u.propTypes={analyticsDataAttribute:i.object,ctaUrl:i.string,hasRubricBelowHed:i.bool,header:i.string,hedTag:i.oneOf(["h2","h3","div"]),isHiddenOnMobile:i.bool,linkLabel:i.string,shouldEnableBundleComponentAnalytics:i.bool,shouldHideFeaturedDek:i.bool,shouldHoldImageSpace:i.bool,summaryItemProps:i.shape(m.propTypes).isRequired,summaryItemVariation:i.string,trackingNamespace:i.object},u.defaultProps={hasRubricBelowHed:!1,hedTag:"h2",shouldHideFeaturedDek:!1,summaryItemVariation:"TextBelowCenter"},u.displayName="SummaryItemFeatured",e.exports=u},29237:(e,t,o)=>{const{asConfiguredComponent:i}=o(12892),n=o(64236);e.exports=i(n,"SummaryItemFeatured")},56503:(e,t,o)=>{const i=o(75999).default,{BREAKPOINTS:n}=o(96472),{getTypographyStyles:a,getColorStyles:r,calculateSpacing:s}=o(26865),l=i.div.withConfig({displayName:"SummaryItemFeaturedWrapper"})`
  :not(:last-child) {
    margin-bottom: ${s(4)};
    border-bottom: 1px solid;
    ${({theme:e})=>r(e,"border-color","colors.discovery.body.white.border")};
    padding-bottom: ${s(5)};
  }

  ${({isHiddenOnMobile:e})=>e&&`\n    @media (max-width: calc(${n.lg} - 1px)) {\n      display: none;\n    }\n  `};

  .summary-item {
    display: grid;
    border-bottom: none;
    padding: 0;
  }

  .summary-item__content {
    order: 1;
    padding: ${s(2)} 0;
  }

  .summary-item__content .summary-item__hed {
    ${({theme:e})=>a(e,"typography.definitions.globalEditorial.context-primary")};

    margin-bottom: ${s(.5)};
  }

  .summary-item__content .summary-item__dek {
    ${({theme:e})=>a(e,"typography.definitions.globalEditorial.context-primary")};

    margin-bottom: 0;
    ${({theme:e})=>r(e,"color","colors.discovery.body.white.context-signature")};
  }

  .summary-item__asset-container {
    order: 2;
    margin: auto;
    max-width: 67%;

    span {
      box-shadow: 0 0 24px 0 rgba(45, 45, 45, 0.16);
    }
  }
`,d=i.h2.withConfig({displayName:"FeaturedTitle"})`
  ${({theme:e})=>a(e,"typography.definitions.discovery.subhed-section-collection")};

  margin: 0;
  border-bottom: 1px solid;
  ${({theme:e})=>r(e,"border-color","colors.discovery.body.white.border")};

  padding-bottom: ${s(1)};

  .small {
    font-variant: small-caps;
    text-transform: lowercase;
    font-style: normal;
  }
`,c=i.div.withConfig({displayName:"FeaturedLink"})`
  ${({theme:e})=>a(e,"typography.definitions.foundation.link-primary")};

  padding: ${s(2)} 0;
  text-align: center;

  a {
    text-decoration: none;
    ${({theme:e})=>r(e,"color","colors.interactive.base.brand-primary")};
  }

  a:hover {
    ${({theme:e})=>r(e,"color","colors.interactive.base.dark")};
  }
`;e.exports={SummaryItemFeaturedWrapper:l,FeaturedTitle:d,FeaturedLink:c}},71681:(e,t,o)=>{const i=o(3442);t.A=(0,i.defineMessages)({featuredTitle:{id:"SummaryItemFeatured.FeaturedTitle",defaultMessage:"Featured",description:"SummaryItemFeatured component featured title"}})},28150:(e,t,o)=>{const i=o(5556),n=o(96540),{ToutText:a,ToutHed:r,ToutWrapper:s,ToutDek:l,ToutButton:d}=o(15956),c=({btnStyle:e,rubric:t,dek:o,source:i,target:c,url:m})=>{const p=i||"Explore Now";return n.createElement(s,null,n.createElement(a,null,t&&n.createElement(r,{"data-testid":"ToutHed",dangerouslySetInnerHTML:{__html:t}}),o&&n.createElement(l,{"data-testid":"ToutDek",dangerouslySetInnerHTML:{__html:o}})),m&&n.createElement(d,{btnStyle:e,href:m,label:p,target:c,inputKind:"link"}))};c.propTypes={btnStyle:i.string,dek:i.string,rubric:i.string,source:i.string,target:i.string,url:i.string},c.defaultProps={btnStyle:"filled"},c.displayName="Tout",e.exports=c},20464:(e,t,o)=>{e.exports=o(28150)},15956:(e,t,o)=>{const i=o(75999).default,{BaseText:n}=o(76955),{BREAKPOINTS:a}=o(96472),{getTypographyStyles:r,calculateSpacing:s,getColorStyles:l,maxScreen:d}=o(26865),{maxThresholds:c}=o(99906),m=o(73730),p=i.section.withConfig({displayName:"ToutWrapper"})`
  ${`\n  display: flex;\n  flex-direction: row;\n  align-items: center;\n  justify-content: space-between;\n\n  @media (min-width: ${a.md}) {\n    flex-direction: row;\n  }\n`}

  margin-top: ${s(4)};
`,u=i.span.withConfig({displayName:"ToutText"})`
  ${`\ndisplay: flex;\nflex-direction: column;\nalign-items: start;\njustify-content: space-between;\n  @media (min-width: ${a.md}) {\n    flex-direction: column;\n  }\n`}
  ${({theme:e})=>r(e,"typography.definitions.foundation.link-primary")}
  margin-right: ${s(3)};
`,g=i(n).withConfig({displayName:"ToutHed"})`
  padding-top: ${s(2)};
  ${({theme:e})=>r(e,"typography.definitions.globalEditorial.context-primary")};
  ${({theme:e})=>l(e,"color","colors.discovery.body.white.context-tertiary")};
  @media (min-width: ${a.md}) {
    padding-top: ${s(2)};
  }
`,h=i.div.withConfig({displayName:"ToutDek"})`
  margin-top: ${s(1)};
  ${({theme:e})=>r(e,"typography.definitions.discovery.description-core")};
  ${({theme:e})=>l(e,"color","colors.discovery.body.white.context-tertiary")};
  @media (min-width: ${a.md}) {
    margin-top: ${s(1)};
  }

  p {
    margin-top: 0;
  }
`,b=i(m).withConfig({displayName:"ToutButton"})`
  margin-top: ${s(2)};
  margin-bottom: ${s(2)};
  ${d(`${c.md}px`)} {
    width: 100%;
  }
`;e.exports={ToutHed:g,ToutDek:h,ToutText:u,ToutWrapper:p,ToutButton:b}},66678:(e,t,o)=>{const i=o(5556),n=o(96540),{useState:a}=o(96540),r=o(62193),s=o(32485),l=o(38221),d=o(73275),{shouldRenderDek:c,jsonmlToReact:m}=o(38759),p=o(58893),u=o(43901),{productImpressionTracking:g,formatGtmData:h}=o(60162),{handleAffiliateLinkClick:b}=o(14307),{getXidAndAmguuid:y}=o(5344),{UnifiedProductCardWrapper:f,UnifiedProductCardObject:w,UnifiedProductCardHeader:C,UnifiedProductCardImageWrapper:v,UnifiedProductCardBody:$,UnifiedProductCardBrandName:k,UnifiedProductCardName:x,UnifiedProductCardNameWrapper:E,UnifiedProductCardDescription:S,UnifiedProductCardSlideNumber:T,UnifiedProductCardClampedDescription:N,UnifiedProductCardSuperlative:I}=o(22039),B=({image:e,brand:t,dangerousHed:o,hasAffiliateLinkDisabled:i,offers:d,dangerousDek:B,url:P,type:L,preHeaderOne:A,totalCount:H,showMultipleOffers:M,index:R,isLazy:D,aspectRatio:_,isDropshipProduct:O,dropShipSellers:F,hasImpressionTracking:W,layoutName:U,sourceName:G,data_item:V,contentId:j,showLocalisedOffers:z,showOfferUrl:q,layout:K,dek:Y,hasDiffMinHeight:J,hasProductHeight:X,hasProductNameHeight:Q,showOfferButton:Z,diffMinHeightValue:ee,showProductNameAsH3:te,showClampedProductDescription:oe,isCttEnabled:ie,shouldUseOutlinedButton:ne,shouldUseBlackButton:ae,showSuperlativeText:re,name:se})=>{const le=!!H;let de="p";de=te?"h3":H?"h2":"p";const[ce,me]=a(!1);let pe="";const ue={isDropshipProduct:O,dropShipSellers:F,sourceName:G,data_item:V,contentId:j,showOfferUrl:q||i,layout:K},ge=new Map([["GridFourColumns","plp_grid"],["ContentCarousel","carousel"]]);"object"!=typeof t||r(t)?"string"==typeof t&&(pe=t):pe=t.name;const he="undefined"!==V.index?V.index:R,be={...V,id:V.id||V.productId,index:he,brand:{name:pe},component:ge.get(K)||"unified_product_card"};delete be.image,delete be.imageLabels,delete be.source,delete be.multipleOffers;const ye={"data-item":JSON.stringify(be)},fe=K||be.layout,[we,Ce]=n.useState({}),ve={image:e,isLazy:D,offers:d,url:P,dropShipData:ue,type:L,xidAndAmguuid:we},$e={dangerousHed:o,type:L,offers:d,url:P,showMultipleOffers:M,showOfferButton:Z,dropShipData:ue,productId:be.id,gtmTrackOnClick:e=>h(window,be,be.index,fe,e),onClickHandler:(e,t,o)=>{b("click",{type:"buy-button-click",label:e,position:t,link:o,component:"affiliate_button_link"})},xidAndAmguuid:we,isCttEnabled:ie,shouldUseOutlinedButton:ne,shouldUseBlackButton:ae},ke=e=>Y?.length>0&&c(Y)?n.createElement(S,{shouldHideDescriptionMargin:!!e,isCttEnabled:ie,showLess:ce,showClampedProductDescription:oe},m.convert(Y)):!Y?.length>0&&B?n.createElement(S,{showMultipleOffers:M,shouldHideDescriptionMargin:!!e,dangerouslySetInnerHTML:{__html:B},showLess:ce,isCttEnabled:ie,showClampedProductDescription:oe}):null,xe=[];W&&(xe.push("impressionTracking"),U&&U.length&&xe.push(U)),n.useEffect((()=>{window.addEventListener("load",(()=>g("ProductEmbed",document.getElementsByClassName("product-embed")))),window.addEventListener("scroll",l((()=>{g("ProductEmbed",document.getElementsByClassName("product-embed"))}),1e3));const e=y();Ce(e)}),[]);const Ee=!!re&&le;return n.createElement(f,{type:L,className:s({"product-embed":"embed"===L},[xe]),...ye,isSlide:le},n.createElement(w,null,n.createElement(C,null,Ee&&o&&n.createElement(I,{dangerouslySetInnerHTML:{__html:o}}),n.createElement(v,{aspectRatio:""===_?[3,4]:_,onClick:e=>h(window,be,be.index,fe,e),shouldRenderSuperlativeText:Ee},n.createElement(u,{...ve})))),n.createElement($,null,H?n.createElement(T,{isCttEnabled:ie},A):null,n.createElement(k,{hasProductHeight:X,isCttEnabled:ie,totalCount:H,className:"upc-brandName",dangerouslySetInnerHTML:{__html:pe}}),(o||se)&&n.createElement(E,{hasDiffMinHeight:J,diffMinHeightValue:ee,isCttEnabled:ie},n.createElement(x,{hasProductHeight:X,hasProductNameHeight:Q,isCttEnabled:ie,id:`upc_${be.id}`,as:"embed"===L?de:"p",type:L,dangerouslySetInnerHTML:{__html:Ee?se:o||se}})),d?.length>0?n.createElement(p,{...$e,showLocalisedOffers:z}):null,"card"!==L&&(oe?(e=>{const t=ce?"close":"open";return n.createElement(N,{lines:3,linesInExtraLargeDesktop:3,isCollapsible:!0,showLess:ce,offset:2,onTextClick:()=>{me(!ce),h(window,be,be.index,fe,null,"",t,"unified_product_card")}},ke(e))})(H):ke(H))))};B.propTypes={aspectRatio:i.arrayOf(i.number),brand:i.oneOfType([i.object,i.string]),contentId:i.string,dangerousDek:i.string,dangerousHed:i.string,data_item:i.object,dek:i.arrayOf(i.string),diffMinHeightValue:i.number,dropShipSellers:i.arrayOf(i.string),hasAffiliateLinkDisabled:i.bool,hasDiffMinHeight:i.bool,hasImpressionTracking:i.bool,hasProductHeight:i.bool,hasProductNameHeight:i.bool,image:i.shape(d.propTypes),index:i.number,isCttEnabled:i.bool,isDropshipProduct:i.bool,isLazy:i.bool,layout:i.string,layoutName:i.string,name:i.string,offers:i.arrayOf(i.object),preHeaderOne:i.string,shouldUseBlackButton:i.bool,shouldUseOutlinedButton:i.bool,showClampedProductDescription:i.bool,showLocalisedOffers:i.bool,showMultipleOffers:i.bool,showOfferButton:i.bool,showOfferUrl:i.bool,showProductNameAsH3:i.bool,showSuperlativeText:i.bool,sourceName:i.string,totalCount:i.number,type:i.oneOf(["card","embed"]),url:i.string},B.defaultProps={aspectRatio:[3,4],data_item:{},hasDiffMinHeight:!1,hasProductHeight:!1,hasProductNameHeight:!1,isCttEnabled:!1,isLazy:!1,preHeaderOne:null,showClampedProductDescription:!1,showLocalisedOffers:!1,showMultipleOffers:!1,showOfferButton:!1,showOfferUrl:!1,showProductNameAsH3:!1,showSuperlativeText:!1,totalCount:null,type:"card",url:""},B.displayName="UnifiedProductCard",e.exports=B},43901:(e,t,o)=>{const i=o(96540),n=o(5556),a=o(62193),r=o(73275),{validateAndTransformOffers:s,getAffiliateData:l}=o(5344),{UnifiedProductEmbedImageLink:d}=o(22039),c=({image:e,isLazy:t,offers:o,url:n,dropShipData:c,type:m,xidAndAmguuid:p})=>{const u={...s(n,o)[0],...p},g=l({dropShipData:c,offer:u,type:m}),h={href:g.offerUrl,target:g.target,rel:g.rel,tabIndex:"-1"};return e&&e.altText||(h["aria-hidden"]="true"),!a(e)&&i.createElement(d,{...h},i.createElement(r,{...e,isLazy:t}))};c.propTypes={dropShipData:n.object,image:n.shape(r.propTypes),isLazy:n.bool,offers:n.arrayOf(n.object),type:n.oneOf(["card","embed"]),url:n.string,xidAndAmguuid:n.object},c.defaultProps={type:"card"},e.exports=c},58893:(e,t,o)=>{const i=o(96540),n=o(5556),{useRef:a,useEffect:r,useState:s}=o(96540),{useIntl:l}=o(3442),d=o(36314),c=o(1889).A,{getProductLocalisedOffers:m,countryCurrencyMapping:p}=o(86180),{currencySymbols:u,validateAndTransformOffers:g,getAffiliateData:h,isEllipsisActive:b,getValueWithCurrency:y}=o(5344),{UnifiedProductCardPrice:f,UnifiedProductCardSalePrice:w,UnifiedProductCardOffer:C,UnifiedProductCardPriceWrapper:v,UnifiedProductCardRetailerName:$,UnifiedArrow:k,UnifiedProductCardOfferWrapper:x}=o(22039),E="US",S=(e,t,o,n,a,r,s,l,c,m=!1)=>{const p=h({dropShipData:t,offer:e});let u=e.price?`${e.price}`:null,g=null;return e.comparisonPrice?m?g=`${e.comparisonPrice}`:(u=`${e.comparisonPrice}`,g=`${e.price}`):e.reducedPrice&&(g=`${e.reducedPrice}`),i.createElement(d.ButtonWithSellerBelowPrice,{ctaHref:p.offerUrl,offerUrl:e.offerUrl,price:u,productId:a,reducedPrice:g,sellerName:e.sellerName,showSellerNameBelowPrice:!0,key:r,position:r,isExternalProduct:p.isAffiliateProduct,isCtaInternal:!p.isAffiliateProduct,gtmTrackOnClick:o,onClickHandler:n,isCttEnabled:s,shouldUseOutlinedButton:l,shouldUseBlackButton:c})},T=({currency:e,price:t,comparisonPrice:o,isCttEnabled:n})=>o?i.createElement(i.Fragment,null,i.createElement(w,{isCttEnabled:n},u[e],t)," ",i.createElement(f,{isCttEnabled:n},u[e],o)):i.createElement(f,{isCttEnabled:n},u[e],t);T.propTypes={comparisonPrice:n.number,currency:n.string,isCttEnabled:n.bool,price:n.number};const N=({dangerousHed:e,type:t,offers:o,url:n,showLocalisedOffers:d,showMultipleOffers:u,dropShipData:f,gtmTrackOnClick:w,onClickHandler:N,productId:I,showOfferButton:B,xidAndAmguuid:P,isCttEnabled:L,shouldUseOutlinedButton:A,shouldUseBlackButton:H})=>{const{formatMessage:M}=l(),R=d?o?.filter((e=>e.countryCode&&""!==e.countryCode?e.countryCode===E:e.currency===p[E])):o,[D,_]=s(g(n,R)),O=a(null),[F,W]=s(!1);if(r((()=>(d&&_(g(n,m(E,o))),()=>{})),[d,n,o]),r((()=>{const e=O.current;"card"===t&&W(b(e))}),[t]),"card"===t){const{currency:o,price:n,comparisonPrice:a,sellerName:r}=D[0],s=D[0],l=h({dropShipData:f,offer:s,type:t}),d={"data-buy-button":!0,"data-offer-retailer":r||"","data-offer-url":s.purchaseUri||"","aria-label":e||"",href:l.offerUrl,target:l.target,rel:l.rel};if(B){let e=null,t=null;return a&&(e=y(o,a)),t=y(o,n),i.createElement(x,{onClick:e=>w(e)},S({...s,price:t,comparisonPrice:e,...P},f,w,N,I,0,L,B))}return i.createElement(C,{onClick:e=>w(e)},i.createElement(v,{isCttEnabled:L},n&&i.createElement("a",{...d},T({currency:o,price:n,comparisonPrice:a,isCttEnabled:L}))),i.createElement($,{className:"upcRetailerNameWrapper",sellerNameHasEllipsis:F,isCttEnabled:L},i.createElement("a",{...d},i.createElement("span",{className:"upcRetailerNameBlock"},i.createElement("span",{className:"upcRetailerName",ref:O},r||M(c.defaultOfferCtaText))),i.createElement("span",{className:"upcicons"},i.createElement(k,{"aria-hidden":!0})))))}if("embed"===t&&u){const e=D.map(((e,t)=>{const o={...e,...P};return S(o,f,w,N,I,t,L,A,H)}));return i.createElement(x,{onClick:e=>w(e)},e)}return i.createElement(x,null,S(D[0],f,w,N,I,0,L,A,H))};N.propTypes={dangerousHed:n.string,dropShipData:n.object,gtmTrackOnClick:n.func,isCttEnabled:n.bool,offers:n.arrayOf(n.object),onClickHandler:n.func,productId:n.string,shouldUseBlackButton:n.bool,shouldUseOutlinedButton:n.bool,showLocalisedOffers:n.bool,showMultipleOffers:n.bool,showOfferButton:n.bool,type:n.oneOf(["card","embed"]),url:n.string,xidAndAmguuid:n.object},e.exports=N},5344:(e,t,o)=>{const i=o(62193),{encodeAffiliateLink:n}=o(25203),{getCookie:a}=o(56892),r={USD:"$",EUR:"€",GBP:"£",INR:"₹",JPY:"¥",TWD:"NT$",PHP:"₱",PLN:"zł",KRW:"₩",UAH:"₴",VND:"₫",MXN:"Mex$"};e.exports={validateAndTransformOffers:(e,t=[])=>{const o=[],i={comparisonPrice:null,currency:"USD",price:null,purchaseUri:e,sellerName:"",shortUrl:""};return t.length>0?t.forEach((t=>{const i={comparisonPrice:"comparisonPrice"in t?t.comparisonPrice:null,currency:"currency"in t?t.currency:"USD",price:"price"in t?t.price:null,purchaseUri:"purchaseUri"in t&&t.purchaseUri.length>0?t.purchaseUri:e,sellerName:"sellerName"in t?t.sellerName:"",shortUrl:"shortUrl"in t?t.shortUrl:""};return"offerUrl"in t&&(i.shortUrl=i.purchaseUri,i.purchaseUri=t.offerUrl),o.push({...t,...i})})):o.push(i),o},currencySymbols:r,getAffiliateData:({dropShipData:e,offer:t,type:o="embed"})=>{const{isDropshipProduct:a,dropShipSellers:r,data_item:s,contentId:l,showOfferUrl:d}=e;let c=!0,m="_blank",p="noreferrer noopener sponsored";"Dropship"===t?.offerType?c=!1:a&&r?.length&&(c=r?.some((e=>!t.purchaseUri?.toLowerCase().includes(e))));const u=c?l:s.id||s.variantKey,g=`cid=${u}`;let h=d?t.purchaseUri:t.shortUrl;const b={};return u&&!d&&(b.origin=u),h?.indexOf("cna.st")>0&&(t.xid&&(b.xid=t.xid),t.amguuid&&(b.amguuid=t.amguuid)),i(b)||d||(h=n(h,b)),h=h?.indexOf("?")>0?`${h}&${g}`:c?`${h}?${g}`:`${h}#${g}`,"embed"===o&&(h=d?t.purchaseUri:t.shortUrl,h?.indexOf("cna.st")>0&&!d&&!i(b)&&(h=n(h,b))),c||(m="_self",p="noopener"),{offerUrl:h,target:m,rel:p,isAffiliateProduct:c}},isEllipsisActive:e=>e?.offsetWidth<e?.scrollWidth,getValueWithCurrency:(e,t)=>`${r[e]}${t}`,getXidAndAmguuid:()=>{const e=a("CN_xid"),t=a("amg_user_partner"),o={};if(window&&window.OnetrustActiveGroups){const i=window.OnetrustActiveGroups?.split(",").includes("C0004");i&&e&&(o.xid=e),i&&t&&(o.amguuid=t)}return o}}},51125:(e,t,o)=>{const{asConfiguredComponent:i}=o(12892),n=o(11763);e.exports=i(n,"UnifiedProductCard")},22039:(e,t,o)=>{const{default:i}=o(75999),{BREAKPOINTS:n}=o(96472),a=o(4262),r=o(48286),{BaseText:s,BaseLink:l}=o(76955),{calculateSpacing:d,getColorStyles:c,getTypographyStyles:m,getColorToken:p,minScreen:u,isInverted:g,minMaxScreen:h,maxScreen:b}=o(26865),{BodyWrapper:y}=o(29912),{ButtonWrapper:f,ButtonLabel:w,ButtonIconWrapper:C}=o(18974),v=i(s).withConfig({displayName:"UnifiedProductCardSalePrice"})`
  text-decoration: line-through;
  ${({theme:e})=>`  ${c(e,"color",g(e)?"colors.consumption.body.inverted.body":"colors.consumption.body.standard.subhed")};\n  `};

  ${({isCttEnabled:e})=>e&&m("typography.definitions.commerce.call-to-action")}
`;v.defaultProps={as:"span",colorToken:"colors.consumption.body.standard.link",typeIdentity:"typography.definitions.utility.button-utility"};const $=i(s).withConfig({displayName:"UnifiedProductCardRetailerName"})`
  display: flex;
  flex-direction: row;
  align-items: flex-end;
  padding: 0;
  width: 100%;
  line-height: revert;

  a {
    display: flex;
    gap: ${({sellerNameHasEllipsis:e})=>e?"0":d(.5)};
    width: 100%;
  }

  .upcRetailerNameBlock {
    display: grid;
  }

  .upcRetailerName {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .upcicons {
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.5s ease-in;
    margin: auto;
    margin-left: 0;
    border-radius: 100px;
    background: ${({theme:e})=>`${p(e,"colors.interactive.base.highlight")}`};
    width: 1rem;
    height: 1rem;
    text-align: center;
    aspect-ratio: 1/1;
  }

  ${({isCttEnabled:e})=>e&&m("typography.definitions.commerce.call-to-action")}
`;$.defaultProps={as:"span",colorToken:"colors.interactive.base.black",typeIdentity:"typography.definitions.utility.button-core"};const k=i(a).withConfig({displayName:"UnifiedArrowIcon"})`
  transform: rotate(-45deg);
  width: 8.45px;
  height: 8.49px;
  stroke: ${p("colors.interactive.base.black")};
  stroke-width: 1.2px;
`,x=i(s).withConfig({displayName:"UnifiedProductCardPrice"})`
  ${({theme:e})=>`  ${c(e,"color",g(e)?"colors.consumption.body.inverted.body":"colors.consumption.body.standard.subhed")};\n  `};

  ${({isCttEnabled:e})=>e&&m("typography.definitions.commerce.call-to-action")}
`;x.defaultProps={as:"span",colorToken:"colors.consumption.body.standard.link",typeIdentity:"typography.definitions.utility.button-utility"};const E=i(s).withConfig({displayName:"UnifiedProductCardOffer"})`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  padding: 0;

  .upcRetailerNameWrapper > a {
    transition: text-decoration 1s ease;
    text-decoration: underline solid transparent;
    text-underline-offset: 2px;
  }

  ${h(0,n.md)} {
    .upcRetailerNameWrapper > a {
      text-decoration: underline;
    }

    .upcicons {
      position: relative;
      transform: translate(0, -2px);
    }
  }

  &:hover {
    .upcicons {
      transform: translate(2px, -2px);
    }

    .upcRetailerNameWrapper > a {
      text-decoration: underline;
    }
  }
`;E.defaultProps={as:"div"};const S=i(s).withConfig({displayName:"UnifiedProductCardPriceWrapper"})`
  display: flex;
  flex-direction: row;
  align-items: center;
  cursor: pointer;
  padding: 0;
  width: 100%;
  min-height: ${d(2)};

  overflow: hidden;
  gap: ${d(.5)};

  a {
    text-decoration: none;
  }

  ${({isCttEnabled:e})=>e&&m("typography.definitions.commerce.call-to-action")}
`;S.defaultProps={as:"div",colorToken:"colors.interactive.base.black",typeIdentity:"typography.definitions.utility.button-core"};const T=i(s).withConfig({displayName:"UnifiedProductCardNameWrapper"})`
  display: flex;
  padding: ${d(.5)} 0 ${d(1)} 0;

  h2 {
    font-weight: bold;
  }

  h3 {
    ${m("typography.definitions.globalEditorial.context-secondary")}
  }

  ${({isCttEnabled:e})=>e&&m("typography.definitions.commerce.product-title")}
`;T.defaultProps={as:"div",colorToken:"colors.consumption.body.standard.link",typeIdentity:"typography.definitions.utility.button-utility"};const N=i(s).withConfig({displayName:"UnifiedProductCardBrandName"})`
  ${({totalCount:e})=>!e&&`\n      margin-top: ${d(1)} !important;\n  `}

  padding: ${d(1)} 0 0 0;
  width: 100%;
  height: ${d(3)};
  min-height: ${d(2)};
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  ${({hasProductHeight:e})=>e&&`\n    line-height: ${d(2)};\n  `}

  ${({isCttEnabled:e})=>e&&m("typography.definitions.commerce.brand-name")}
`;N.defaultProps={colorToken:"colors.interactive.base.black",typeIdentity:"typography.definitions.globalEditorial.context-primary"};const I=i(s).withConfig({displayName:"UnifiedProductCardName"})`
  /* stylelint-disable-next-line value-no-vendor-prefix */
  display: -webkit-box;
  height: 2lh;
  overflow: hidden;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;

  && {
    ${({isCttEnabled:e})=>e&&m("typography.definitions.commerce.product-title")}
    margin:0;
  }
`;I.defaultProps={colorToken:"colors.interactive.base.black",typeIdentity:"typography.definitions.globalEditorial.context-secondary"};const B=i(r).withConfig({displayName:"UnifiedProductCardClampedDescription"})`
  && {
    ${f} {
      transform-origin: center;
      margin: ${d(1)} 0 0;
      padding: 0;
      min-width: auto;
      height: 24px;
    }
    ${w} {
      padding: 0;
      width: 100%;
      text-align: left;
      ${m("typography.definitions.utility.button-bulletin")};
      ${({theme:e})=>`  ${c(e,"color","colors.interactive.base.black")};`};
    }
  }
  ${C} {
    svg {
      width: 24px;
      height: 24px;
    }
    padding: 0;
  }
`,P=i(s).withConfig({displayName:"UnifiedProductCardDescription"})`
  &&& {
    margin-top: 1rem;
  }
  padding: 0;
  width: 100%;

  p {
    margin-block-start: ${d(2)};
    margin-block-end: ${d(2)};
  }

  p:last-of-type {
    margin-block-start: ${d(2)};
    margin-block-end: 0;
  }

  p:first-of-type {
    margin-block-start: 0;
    margin-block-end: ${d(2)};
  }

  p:first-of-type:last-of-type {
    margin-block-start: 0;
    margin-block-end: 0;
  }

  ${({showLess:e,showClampedProductDescription:t})=>t&&`\n    ${e?"overflow: hidden;":"\n  display: -webkit-box;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  -webkit-box-orient: vertical;\n  -webkit-line-clamp: 3;\n  "}\n`}

  ${({isCttEnabled:e})=>e&&m("typography.definitions.commerce.product-description")}
`;P.defaultProps={as:"div",colorToken:"colors.consumption.body.standard.body",typeIdentity:"typography.definitions.consumptionEditorial.description-embed"};const L=i.div.withConfig({displayName:"UnifiedProductCardBody"})`
  display: grid;
  width: 100%;
  text-align: left;
`,A=i.div.withConfig({displayName:"UnifiedProductCardImageWrapper"})`
  display: grid;

  &::before {
    display: inline-block;
    ${({theme:e})=>c(e,"background-color","colors.consumption.body.standard.bg-card")};
    padding-top: ${({aspectRatio:e})=>e[1]/e[0]*100}%;
    ${u(n.md)} {
      padding-top: ${({aspectRatio:e})=>e[1]/e[0]*100}%;
    }
    content: '';
  }
  position: relative;
  width: 100%;
  overflow: hidden;

  picture,
  img {
    position: absolute;
    top: 0;
    right: 0;
    bottom: 0;
    left: 0;
    margin: auto;
    background-color: ${({theme:e})=>`${p(e,"colors.consumption.body.standard.bg-card")}`};
    max-width: 100%;
    height: 100%;
    object-fit: contain;
  }

  ${({shouldRenderSuperlativeText:e})=>e&&`\n        margin-top: ${d(1.25)};\n    `}
`,H=i.div.withConfig({displayName:"UnifiedProductCardHeader"})`
  position: relative;
`,M=i.div.withConfig({displayName:"UnifiedProductCardObject"})`
  display: flex;
  flex-direction: column;
  border: 1px solid;
  border-color: transparent;
`,R=i.div.withConfig({displayName:"UnifiedProductCardWrapper"})`
  position: relative;
  margin: 0;

  ${({type:e,isSlide:t})=>"embed"===e&&`\n      margin: 0 auto ${d(6)};\n      max-width: ${d(t?48:70)};\n      ${t&&b(n.md)} {\n        max-width: ${d(40)};\n      }\n      ${y} > .body__inner-container > && {\n        ${u(n.md)} {\n          margin-right: auto;\n          margin-left: auto;\n        }\n      }\n  `}
`,D=i.span.withConfig({displayName:"UnifiedProductCardSlideNumber"})`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  margin-top: 16px;
  ${({isCttEnabled:e})=>m(e?"typography.definitions.commerce.label":"typography.definitions.globalEditorial.numerical-small")}
  ${({theme:e})=>`  ${c(e,"color","colors.consumption.body.standard.body-deemphasized")};\n  `};
`,_=i.div.withConfig({displayName:"UnifiedProductCardOfferWrapper"})`
  padding: 0;

  .product-offer__cta-block {
    display: grid;
  }

  div:last-of-type {
    margin-bottom: 0;
  }
`,O=i(l).withConfig({displayName:"UnifiedProductEmbedImageLink"})`
  grid-area: product-image;
  grid-column: 1/2;
  grid-row: 1/2;
  ${({hasGallerySlideBackground:e})=>!e&&`padding-left: ${d(2)};`}

  &&&& {
    text-decoration: none;
  }
  ${u(n.md)} {
    grid-row: 1/-1;
    padding-left: 0;
  }
`,F=i(s).withConfig({displayName:"UnifiedProductCardSuperlative"})`
  max-height: 3lh;
  overflow: hidden;
`;F.defaultProps={as:"h2",colorToken:"colors.interactive.base.black",typeIdentity:"typography.definitions.consumptionEditorial.subhed-break-primary"},e.exports={UnifiedProductCardWrapper:R,UnifiedProductCardObject:M,UnifiedProductCardHeader:H,UnifiedProductCardImageWrapper:A,UnifiedProductCardBody:L,UnifiedProductCardBrandName:N,UnifiedProductCardOffer:E,UnifiedProductCardName:I,UnifiedProductCardNameWrapper:T,UnifiedProductCardPrice:x,UnifiedProductCardRetailerName:$,UnifiedProductCardSalePrice:v,UnifiedArrow:k,UnifiedProductCardDescription:P,UnifiedProductCardClampedDescription:B,UnifiedProductCardPriceWrapper:S,UnifiedProductCardSlideNumber:D,UnifiedProductCardOfferWrapper:_,UnifiedProductEmbedImageLink:O,UnifiedProductCardSuperlative:F}},1889:(e,t,o)=>{const i=o(3442);t.A=(0,i.defineMessages)({defaultOfferCtaText:{id:"UnifiedProductCard.DefaultOfferCtaText",defaultMessage:"Shop Now",description:"UPC default CTA text for Card variation"}})},11763:(e,t,o)=>{const{asVariation:i}=o(81372),n=o(66678);n.Card=i(n,"Card",{type:"card"}),n.Embed=i(n,"Embed",{type:"embed"}),e.exports=n},29076:(e,t,o)=>{const i=o(5556),n=o(96540),a=o(73730),{VotingWrapper:r,VotingPrompt:s,VotingButtons:l}=o(61333),{trackComponent:d}=o(92716),c=({answers:e,onVoteCast:t,prompt:o,hasVoted:i,votedMessage:c})=>(n.useEffect((()=>{d("Voting")}),[]),e.length?n.createElement(r,{"data-testid":"voting"},i?n.createElement(s,{"data-testid":"response"},c):n.createElement(s,{"data-testid":"prompt"},o),n.createElement(l,null,e.map((e=>{const o=e.selected?"filled":"outlined";return n.createElement(a.Utility,{key:e.text,type:"button",btnStyle:o,"data-testid":"answer",onClickHandler:()=>{!e.selected&&t({value:e.value})},selected:e.selected,label:e.text})})))):null);c.defaultProps={answers:[],hasVoted:!1},c.propTypes={answers:i.array,hasVoted:i.bool,onVoteCast:i.func,prompt:i.string,votedMessage:i.string},e.exports=c},14155:(e,t,o)=>{e.exports=o(29076)},61333:(e,t,o)=>{const i=o(75999).default,{BaseText:n}=o(76955),{calculateSpacing:a}=o(26865),r=i.div.withConfig({displayName:"VotingWrapper"})`
  margin-bottom: ${a(2)};
`,s=i(n).withConfig({displayName:"VotingPrompt"})`
  margin-top: ${a(2)};
  margin-bottom: ${a(2)};
`;s.defaultProps={colorToken:"colors.interactive.base.black",typeIdentity:"typography.definitions.utility.button-utility"};const l=i.div.withConfig({displayName:"VotingButtons"})`
  display: flex;

  > * {
    width: 50%;
    max-width: 165px;

    &:first-child {
      margin-right: ${a(1)};
    }

    &:last-child {
      margin-left: ${a(1)};
    }
  }
`;e.exports={VotingButtons:l,VotingPrompt:s,VotingWrapper:r}},16751:(e,t,o)=>{const i=o(5556),n=o(96540),{trackComponent:a}=o(92716),{InterstitialWrapper:r}=o(97607),s=({children:e})=>(n.useEffect((()=>{a("Interstitial")}),[]),n.createElement(r,null,e));s.propTypes={children:i.node},e.exports=s},2245:(e,t,o)=>{e.exports=o(16751)},97607:(e,t,o)=>{const i=o(75999).default,{ZINDEX_MAP:n}=o(96472),a=i.div.withConfig({displayName:"InterstitialWrapper"})`
  position: fixed;
  z-index: ${n.interstitialLayer};
`;e.exports={InterstitialWrapper:a}},47350:(e,t,o)=>{const i=o(5556),n=o(96540),{PersistentBottomWrapper:a}=o(31006),{trackComponent:r}=o(92716),s=({children:e})=>(n.useEffect((()=>{r("PersistentBottom")}),[]),n.createElement(a,{className:"persistent-bottom","data-journey-hook":"persistent-bottom"},e));s.propTypes={children:i.node},e.exports=s},23074:(e,t,o)=>{e.exports=o(47350)},31006:(e,t,o)=>{const i=o(75999).default,{ZINDEX_MAP:n}=o(96472),a=i.div.withConfig({displayName:"PersistentBottomWrapper"})`
  position: fixed;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: ${n.persistentBottomLayer};

  @media print {
    display: none;
  }
`;e.exports={PersistentBottomWrapper:a}},85207:(e,t,o)=>{const i=o(58156),n=o(96540),{DEFAULT_LOCALE:a}=o(18106),r=o(86399),{mapChannelName:s}=o(39104),l=n.createContext();e.exports={withRecircContextProvider:e=>{let t=!1,o=!1;return d=>{const[c,m]=n.useState([]),[p,u]=n.useState([]),g=i(d,"featureFlags")||{},h=i(d,"useTrailingSlash",!1),b=i(d,"channelMap")||{},y=i(d,"lang",a),f=i(d,"featureFlags.personalizeRecircMostPopular",!1),w=i(d,"featureFlags.personalizeRecircInlineRecirc",!1),C={RecircMostPopular:{items:c,onViewportIntersection:async e=>{if(0===c.length&&!t){t=!0,e.language=y;const o=await r(e,f,"mostPopular",g,{},e.useTrailingSlash);m(o.map((e=>({...e,rubric:s(e.rubric,b)})))),t=!1}}},InlineRecirc:{items:p,onViewportIntersection:async e=>{if(0===p.length&&!o){o=!0,e.language=y;const t=await r(e,w,"inlineRecirc",g,{},h);u(t.map((e=>({...e,rubric:s(e.rubric,b)})))),o=!1}}}};return n.createElement(l.Provider,{value:C},n.createElement(e,{...d}))}},withRecircContextConsumer:e=>t=>n.createElement(l.Consumer,null,(o=>{let a,r;return e.displayName.includes("RecircMostPopular")&&({items:a=[],onViewportIntersection:r=(()=>{})}=i(o,"RecircMostPopular",{})),e.displayName.includes("InlineRecirc")&&({items:a=[],onViewportIntersection:r=(()=>{})}=i(o,"InlineRecirc",{})),n.createElement(e,{...t,items:a,onIntersectionViewportCallback:r})})),RecircContext:l}},1329:(e,t,o)=>{const i=o(5556),n=o(96540),{trackComponent:a}=o(92716);class r extends n.Component{static getStartTouchX(e){return e.clientX||e.touches[0].clientX}static getStartTouchY(e){return e.clientY||e.touches[0].clientY}static getChangedTouchesX(e){return e.clientX||e.changedTouches[0].clientX}static getChangedTouchesY(e){return e.clientY||e.changedTouches[0].clientY}constructor(e,t){super(e,t),this.getSwipeFunction=(e,t)=>{const{delta:o}=this.props,i=e-this.state.x,n=t-this.state.y;return Math.abs(i)>=o?i>o?this.props.onSwipeRight:this.props.onSwipeLeft:Math.abs(n)>=o&&(n>o?this.props.onSwipeUp:this.props.onSwipeDown)},this.handlePreventDefault=e=>{this.props.shouldPreventDefaultEvent&&e.preventDefault()},this.handleTouchStart=e=>{this.handlePreventDefault(e),this.setState({x:r.getStartTouchX(e),y:r.getStartTouchY(e),isPolling:!0})},this.handleTouchMove=e=>{if(!this.state.isPolling)return;this.handlePreventDefault(e);const t=r.getChangedTouchesX(e),o=r.getChangedTouchesY(e),i=this.getSwipeFunction(t,o);i&&(i(!0),this.setState({isPolling:!1}))},this.handleTouchEnd=e=>{this.handlePreventDefault(e),this.setState({x:0,y:0,isPolling:!1})},this.state={x:0,y:0,isPolling:!1}}componentDidMount(){a("Swipe")}render(){const{children:e,className:t}=this.props,o={className:t,style:{touchAction:"none"},onTouchStart:this.handleTouchStart,onTouchMove:this.handleTouchMove,onTouchEnd:this.handleTouchEnd};return n.createElement("span",{...o},e)}}r.propTypes={children:i.node,className:i.string,delta:i.number,onSwipeDown:i.func,onSwipeLeft:i.func,onSwipeRight:i.func,onSwipeUp:i.func,shouldPreventDefaultEvent:i.bool},r.defaultProps={delta:10,shouldPreventDefaultEvent:!1},e.exports=r},39767:(e,t,o)=>{e.exports=o(1329)},47821:(e,t,o)=>{const i=o(32485),n=o(5556),a=o(96540),{StickyHeroAd:r}=o(19607),{connector:s}=o(57744),l=o(2245),d=o(62282),{PaymentGateway:c}=o(92807),{PaywallConductor:m}=o(46944),p=o(71284),u=o(86281),g=o(23043),h=o(39868),{ParselyScript:b}=o(66366),{AdmiralScript:y}=o(5252),f=o(59258),w=o(57389),C=o(1241),v=o(68787),$=o(51810),k=o(97438),x=o(23074),E=o(66657),S=o(98928),T=o(2820),{scrollToAnchor:N}=o(759),I=o(10980),B=o(61127),{HasScrolledProvider:P}=o(52064),{ContentLangProvider:L}=o(76573),{LOCALES:A,DEFAULT_LANG:H}=o(18106),{FullBarrier:M,RegistrationGate:R,Ticker:D}=o(12501),_=o(73275),O=o(36897),{getOverrideBehaviour:F}=o(68089),{disableAnonymousTracking:W,trackNavigationEvent:U,initializeSnowplowTracker:G,setContextAfterLoad:V,trackClickEvent:j,findNearestAnchor:z,trackAffiliateLinks:q}=o(14307),{isRedirectedInternallyForFirstTime:K}=o(89143),{trackComponent:Y}=o(92716),J=o(82873),{BasePageWrapper:X,BasePageMainContent:Q,BasePageNavigationBackgroundFiller:Z,BasePageSkipLink:ee,BasePageSiteFooterRow:te,BasePageMainFooterFiller:oe,BasePageAd:ie,BasePageSiteFooterRowGrid:ne}=o(4081),{Footer:ae}=o(12501),{initializeFingerPrint:re}=o(58506);class se extends a.Component{constructor(e){super(e),this.onOneTrustGroupsUpdated=e=>{const t=Array.isArray(e?.detail)?e?.detail:[],o=["C0004"],i=!!t.some((e=>o.includes(e)));W(i)},this.handleScrollLeft=e=>()=>{e.scrollBy({left:-300,behavior:"smooth"})},this.handleScrollRight=e=>()=>{e.scrollBy({left:300,behavior:"smooth"})},this.handleTableScroll=(e,t,o)=>()=>{t.disabled=!1,o.disabled=!1;const i=e.scrollLeft>0||0===e.scrollLeft,n=e.scrollWidth-e.clientWidth===e.scrollLeft,a=0===e.scrollLeft;e.classList.toggle("has-shadow",i),n?(o.disabled=!0,e.classList.remove("has-shadow")):a&&(t.disabled=!0)},this.callSnowplowEvent=e=>{U({type:"scroll",placement:"vertical",index:e})},this.handleScrollTo=()=>{const{deepLinkImageId:e}=this.props;if(e){const t=document.getElementById(e);t&&setTimeout((()=>{t.scrollIntoView({behavior:"smooth",block:"center",inline:"center"})}),1)}else N(window.location.hash)},this.handleScroll=this.handleScroll.bind(this),this.is25PercentLogged=!1,this.is50PercentLogged=!1,this.is75PercentLogged=!1,this.is100PercentLogged=!1,this.scrollableTableContainers=[],this.scrollLeftButtonRefs=[],this.scrollRightButtonRefs=[],this.scrollArrowsContainers=[],this.state={isRedirectedInternally:!1}}componentDidMount(){if(Y("BasePage"),window.addEventListener("scroll",this.handleScroll),this.props.fingerprint){const{enabled:e}=this.props.fingerprint;e&&re(this.props.fingerprint)}if(this.props.featureFlags.showRedirectMsg&&this.props.redirectMsg&&K()&&this.setState({isRedirectedInternally:!0}),window.addEventListener("load",this.handleScrollTo),this.props.snowplow){const{snowplow:e,coreDataLayer:t,user:o}=this.props,{collectorURL:i,slug:n,enableSnowplow:a,appInfoObj:r}=e;if(a){const e=window.document.getElementsByTagName("a");for(let t=0;t<e.length;t++)e[t].addEventListener("click",(e=>{const t=z(e.target);t&&j(t)}));const a=[t,o],s=["C0004"],l=!!(window.OnetrustActiveGroups?.split(",")||[]).some((e=>s.includes(e)));G(i,n,a,l,r),window.onload=()=>{V()},window.addEventListener("OneTrustGroupsUpdated",this.onOneTrustGroupsUpdated),q()}}this.initializeScrollableTableContainers()}componentWillUnmount(){window.removeEventListener("load",this.handleScrollTo),window.removeEventListener("OneTrustGroupsUpdated",this.onOneTrustGroupsUpdated),window.removeEventListener("scroll",this.handleScroll),this.handleRemovingTableScrollListeners()}initializeScrollableTableContainers(){this.scrollableTableContainers=document.querySelectorAll(".scrollable-table-container"),this.scrollableTableContainers.forEach(((e,t)=>{const o=document.createElement("div"),i=document.createElement("button"),n=document.createElement("button"),a=e.scrollWidth>e.clientWidth;this.scrollLeftButtonRefs[t]=i,this.scrollRightButtonRefs[t]=n,this.scrollArrowsContainers[t]=o,a?(e.classList.add("has-shadow"),o.classList.add("scroll-arrows"),i.classList.add("chevron","left"),n.classList.add("chevron","right"),i.disabled=!0,o.appendChild(i),o.appendChild(n),e.parentElement.insertAdjacentElement("afterend",o),i.addEventListener("click",this.handleScrollLeft(e)),n.addEventListener("click",this.handleScrollRight(e)),e.addEventListener("scroll",this.handleTableScroll(e,i,n))):e.classList.remove("has-shadow")}))}handleRemovingTableScrollListeners(){this.scrollableTableContainers.forEach(((e,t)=>{const o=this.scrollLeftButtonRefs[t],i=this.scrollRightButtonRefs[t],n=this.scrollArrowsContainers[t];o.removeEventListener("click",this.handleScrollLeft(e)),i.removeEventListener("click",this.handleScrollRight(e)),e.removeEventListener("scroll",this.handleTableScroll(e,o,i)),n&&n.remove()}))}handleScroll(){const e=window&&window.document&&window.document.documentElement.scrollHeight,t=(window&&window.pageYOffset)/(e-(window&&window.innerHeight))*100;t>=25&&!this.is25PercentLogged&&(this.callSnowplowEvent(25),this.is25PercentLogged=!0),t>=50&&!this.is50PercentLogged&&(this.callSnowplowEvent(50),this.is50PercentLogged=!0),t>=75&&!this.is75PercentLogged&&(this.callSnowplowEvent(75),this.is75PercentLogged=!0),t>=100&&!this.is100PercentLogged&&(this.callSnowplowEvent(100),this.is100PercentLogged=!0)}render(){const{attributes:e,additionalNavigation:t,children:o,className:n,componentConfig:s,coreDataLayer:N,featureFlags:A,fullPageTheme:H,globalMessage:_,hasBaseAds:W,hasContentHeaderLogo:U,hasEventBannerHidden:G,hasInvertedHeadertheme:V,hasFooterAd:j,hasFooterAdsMargins:z,hasFooterMargins:q,hasTopStory:K,hideFooter:Y,hideHeader:re,interactiveOverride:se,isHeroAdVisible:le,lang:de,parsely:ce,admiral:me,redirectMsg:pe,showContentFooterWithHeaderOverride:ue,showNavWithHeaderOverride:ge,theme:he,shouldPrioritizeSeriesPagination:be,seriesData:ye,snowplow:fe,linkBannerData:we,shouldDisplayEventBanner:Ce,shouldBeStickyVideo:ve,showBackgroundGradientColor:$e,shouldEnableFullArticleInverted:ke,hidePaddingTop:xe,mainRef:Ee,hasLinkbannerCrossSlideAnimation:Se,shouldScrollToTopStory:Te,hasExtraMarginForHeader:Ne}=this.props,{isRedirectedInternally:Ie}=this.state,{bannerType:Be}=we,Pe="visual-link-banner"===Be,Le=Pe&&!U,{publicKey:Ae,shouldRenderParsely:He=!0}=ce||{},Me=N?.content?.tags||"",Re="header"===F(se),De="all"===F(se),{fourd:_e}=this.props,Oe=_e?_e.enableFourdUser:null;if(De)return a.createElement(a.Fragment,null,Ae&&He&&a.createElement(b,{apiKey:Ae}),a.createElement("div",{className:"interactive-override-container interactive-override-container--all",dangerouslySetInnerHTML:{__html:se.markup}}),!A.shouldNotLoadSparrow&&a.createElement(f,null),fe?.enableSnowplow&&a.createElement(C,null),a.createElement(h,{featureFlags:A}),Oe&&a.createElement(w,null));const Fe=(ge||!Re)&&!re,We=be&&ye&&we.links.length>0,Ue=s?.ConnectedNavigation?.settings?.navPattern||"",Ge=!We&&s?.[Ue]?.variation||"",Ve=z?6:0,je=V?"inverted":(({fullPageTheme:e,theme:t})=>"standard"!==e?e:t)({fullPageTheme:H,theme:he}),ze={fullPageTheme:H,theme:je},qe="main-content",Ke=a.createElement(X,{...e,className:i("page",`page-theme-${je}`,{"page-hero-ad-hidden":!le},{"page-prioritize-series-pagination":We},n),hasContentHeaderLogo:U,isNavigationHidden:!Fe,shouldBeStickyVideo:ve,hidePaddingTop:xe,showScrolledLinkBannerSpacing:Se,isVisualLinkBanner:Pe,hasExtraMarginForHeader:Ne},Ie&&a.createElement(d,{contentAlign:"center",isFixed:!0,delayDuration:1e4},a.createElement("p",null,pe)),A.showGlobalMessage&&_&&a.createElement(d,{contentAlign:"center",delayDuration:_.delayDuration},a.createElement("p",null,_.text)),Ae&&He&&a.createElement(b,{apiKey:Ae}),me.enabled&&a.createElement(y,{bundle:me.bundle}),a.createElement(T.Provider,{value:ze},a.createElement(Z,{isNavigationHidden:!Fe,palette:je}),W&&a.createElement(c,{group:"ads"},a.createElement(ie,{position:"out-of-page"}),a.createElement(ie,{position:"outstream"}),a.createElement(ie,{position:"overlay"})),a.createElement(ee,{href:Te?"#topstory-content":`#${qe}`,"data-testid":"BasePageSkipLink"},"Skip to main content"),a.createElement(l,null,a.createElement(c,{group:"paywall"},a.createElement(k,{className:"paywall-modal--paywall",position:"paywall-modal-full-barrier"}),a.createElement(m,{name:"incognito-modal",component:k,className:"paywall-modal--incognito"})),a.createElement(M,null)),Fe&&a.createElement(I,{hasContentHeaderLogo:U,shouldEnableFullArticleInverted:ke,hasLinkbannerCrossSlideAnimation:Se}),Le&&a.createElement(J,{hasDivider:Pe}),t,a.createElement(x,null,a.createElement(R,null),a.createElement(c,{group:"paywall"},a.createElement($,null)),a.createElement(u,null),a.createElement(g,null),A.hasRiser&&a.createElement(p,{position:"cm-riser"})),W&&le&&!Re&&a.createElement(r,{navVariation:Ge,shouldHoldSpace:!0,isVisualLinkBanner:Le}),a.createElement(Q,{id:qe,tabIndex:"-1",isInverted:"inverted"===H,className:"page__main-content",hasTopStory:K,showBackgroundGradientColor:$e,ref:Ee},!K&&a.createElement(D,null),Ce&&!G&&a.createElement(O,{"data-testid":"EventBanner",className:"page__event_banner",pageTags:Me}),Re?a.createElement(a.Fragment,null,a.createElement("div",{className:"interactive-override-container interactive-override-container--header",dangerouslySetInnerHTML:{__html:se.markup}}),ue&&(e=>{let t=e;return Array.isArray(e)?(t=e.find((({type:e})=>e&&"I18nProvider"===e.displayName)),t.props.children.find((e=>e&&"ArticlePageContentFooterGrid"===e.type?.displayName?a.createElement(B,{...e.props}):null))):e&&e.props?e:null})(o)):o),a.createElement(oe,{className:"page__main-footer-filler"}),W&&j&&a.createElement(E,{topSpacing:Ve},a.createElement(ae,null),a.createElement(c,{group:"consumer-marketing"},a.createElement(p,{position:"cm-footer"}))),((e,t,o)=>e?null:a.createElement(te,{hasMargins:t,noFooterMargin:"inverted"===o},a.createElement(ne,null,a.createElement(S,null))))(Y,q,H)),!A.shouldNotLoadSparrow&&a.createElement(f,null),a.createElement(h,{featureFlags:A}),Oe&&a.createElement(w,null),A.enableUserContext&&a.createElement(v,null),fe?.enableSnowplow&&a.createElement(C,null));return a.createElement(P,null,a.createElement(L,{lang:de},Ke))}}se.propTypes={additionalNavigation:n.node,admiral:n.shape({enabled:n.bool,bundle:n.string}),attributes:n.object,children:n.node.isRequired,className:n.string,componentConfig:n.shape({ConnectedNavigation:n.shape({settings:n.shape({navPattern:n.string})})}),coreDataLayer:n.shape({content:n.shape({tags:n.string,contentType:n.string})}),deepLinkImageId:n.string,eventBannerTags:n.array,featureFlags:n.shape({hasRiser:n.bool,shouldNotLoadSparrow:n.bool,showRedirectMsg:n.bool,showGlobalMessage:n.bool,enableInfinityId:n.bool,enableUserContext:n.bool}),fingerprint:n.object,fourd:n.shape({enableFourdUser:n.bool}),fullPageTheme:n.oneOf(["standard","inverted"]),globalMessage:n.shape({text:n.string.isRequired,delayDuration:n.number}),hasBaseAds:n.bool,hasContentHeaderLogo:n.bool,hasEventBannerHidden:n.bool,hasExtraMarginForHeader:n.bool,hasFooterAd:n.bool,hasFooterAdsMargins:n.bool,hasFooterMargins:n.bool,hasInvertedHeadertheme:n.bool,hasLinkbannerCrossSlideAnimation:n.bool,hasTopStory:n.bool,hideFooter:n.bool,hideHeader:n.bool,hidePaddingTop:n.bool,interactiveOverride:n.shape({markup:n.string,behavior:n.string}),isHeroAdVisible:n.bool,lang:n.oneOf(A),linkBannerData:n.shape({bannerType:n.string,hed:n.hed,dek:n.dek,image:n.shape(_.propTypes),links:n.arrayOf(n.shape({url:n.string,text:n.string,isExternal:n.bool})),tracking:n.shape(J.propTypes.tracking)}),mainRef:n.object,parsely:n.shape({publicKey:n.string,shouldRenderParsely:n.bool}),redirectMsg:n.string,seriesData:n.shape({hed:n.string,dek:n.string,image:n.object,links:n.arrayOf(n.shape({hed:n.string,dek:n.string,image:n.object,isPublished:n.bool,promoHed:n.string,url:n.string}))}),shouldBeStickyVideo:n.bool,shouldDisplayEventBanner:n.bool,shouldEnableFullArticleInverted:n.bool,shouldPrioritizeSeriesPagination:n.bool,shouldScrollToTopStory:n.bool,showBackgroundGradientColor:n.bool,showContentFooterWithHeaderOverride:n.bool,showNavWithHeaderOverride:n.bool,snowplow:n.shape({collectorURL:n.string,enableSnowplow:n.bool,slug:n.string,appInfoObj:n.object}),theme:n.oneOf(["standard","inverted","special"]),user:n.object},se.defaultProps={additionalNavigation:null,admiral:{enabled:!1,bundle:""},fullPageTheme:"standard",globalMessage:null,hasBaseAds:!1,hasExtraMarginForHeader:!1,hasFooterAd:!0,hasFooterAdsMargins:!1,hasFooterMargins:!0,hasInvertedHeadertheme:!1,hasLinkbannerCrossSlideAnimation:!1,hasTopStory:!1,hideFooter:!1,hideHeader:!1,hidePaddingTop:!1,isHeroAdVisible:!0,lang:H,mainRef:null,shouldBeStickyVideo:!1,shouldDisplayEventBanner:!1,shouldPrioritizeSeriesPagination:!1,showBackgroundGradientColor:!1,showContentFooterWithHeaderOverride:!1,showNavWithHeaderOverride:!0,theme:"standard"},se.displayName="BasePage",e.exports=s(se,{keysToPluck:["redirectMsg","componentConfig","coreDataLayer","deepLinkImageId","featureFlags","hasTopStory","parsely","admiral","seriesData","linkBannerData","globalMessage","snowplow","fourd","user","fingerprint"]})},68955:(e,t,o)=>{const i=o(5556),n=o(96540),{useState:a}=o(96540),{useInView:r}=o(78391),{asConfiguredComponent:s}=o(12892),{googleAnalytics:l}=o(90090),{withRecircContextConsumer:d}=o(85207),c=d(o(71436)),m=o(71284),{PaymentGateway:p}=o(92807),u=o(19607),g=o(63510),h=o(96637),b=o(96303),y=o(19146),f=o(51125),{trackNavigationEvent:w}=o(14307),C={"award-list":h},v=({className:e,getRef:t,hasCM:o,hasPhotoBookmark:i,showOfferUrl:s,interlude:d,hasInContentAd:h,hasVoting:v,hasVotingAlternatePrompts:$,slideFormat:k,isLazy:x,item:E,shouldUpdateUrl:S})=>{const T=E&&"product"===E.contentType?`${E.id}`:"",[N,I]=r({threshold:.5}),[B,P]=a(!1),L=E.isUpcEnabled&&["commerce-product","product"].includes(E.contentType)?f:C[k]||g;if(!B&&I){P(!0);const e={"gallery-item-number":`image-${E.order+1}`,"gallery-item-name":E.dangerousHed||"","gallery-length":E.totalCount};(e=>{const t={type:"impression",subject:"gallery_image",index:e.order,total_index:e.totalCount,label:e.dangerousHed||"",placement:"vertical"};w(t)})(E),l.emitGoogleTrackingEvent("vertical-gallery-view",e)}if(S){const e=new URLSearchParams(window.location.search),t=window.location.pathname,o=window.location.hash,i=()=>{const i=e.toString();window.history.replaceState({},"",`${t}${i&&`?${i}`}${o}`)};I?(e.set("image",E.id),i()):e.get("image")===E.id&&(e.delete("image"),i())}const A={...E,layout:"ProductEmbed"};return n.createElement("li",{ref:e=>t(e,E.order),className:e,id:E.id},n.createElement("div",{ref:N},n.createElement(L,{...E,showOfferUrl:s,isLazy:!E.isUpcEnabled&&x,hasPhotoBookmark:i,hasVoting:v,productId:T,data_item:A,hasImpressionTracking:!0}),v&&n.createElement(y,{imageId:E.id,hasVotingAlternatePrompts:$}),o&&n.createElement(p,{group:"consumer-marketing"},n.createElement("div",{className:"gallery-slide__cm-container"},n.createElement(m,{position:"gallery-slide",secondPosition:"in-content"}))),h&&n.createElement(p,{group:"ads"},n.createElement(u,{position:"in-content",shouldDisplayLabel:!0,instance:0})),d.include&&n.createElement("div",null,n.createElement(b,{...d})),E.recirc&&E.recirc.include&&n.createElement(c,{reelId:E.recirc.reelId})))};v.defaultProps={shouldUpdateUrl:!1},v.propTypes={className:i.string,getRef:i.func,hasCM:i.bool,hasInContentAd:i.bool,hasPhotoBookmark:i.bool,hasVoting:i.bool,hasVotingAlternatePrompts:i.bool,interlude:i.shape({...b.propTypes,include:i.bool}),isLazy:i.bool,isNative:i.bool,item:i.shape(g.propTypes).isRequired,shouldUpdateUrl:i.bool,showOfferUrl:i.bool,slideFormat:i.string},v.displayName="GalleryItem",e.exports=s(v,"GalleryItem")},42434:(e,t,o)=>{const i=o(96540),{useInView:n}=o(78391),a=o(5556),r=o(38221),{buildThresholdArray:s}=o(26695),l=o(67611),d=o(86659),{imageTransformToPlpCardImage:c}=o(34120),{formatGtmData:m,productImpressionTracking:p}=o(60162),u=({hasImageGrid:e,hasProductPriceColor:t,hasProductNewPriceColor:o,isProductCardName:a,chunk:u,dropShipSellers:g})=>{const h="GalleryShopView",[b,,y]=n({threshold:s()}),[f,w]=i.useState(!1);return i.useEffect((()=>{!f&&y&&y.intersectionRatio&&window.dataLayer&&(w(!0),setTimeout((()=>{p(h,document.getElementsByClassName("impressionTracking"))}),1e3)),window.addEventListener("scroll",r((()=>p(h,document.getElementsByClassName("impressionTracking"))),1e3))}),[h,y,f]),i.createElement("div",{ref:b},u&&i.createElement(d.EvenTwo,null,u.map(((n,r)=>{const s={name:n?.brand||""};let d=[];if(n.offers&&n.offers.length)for(const e in n.offers)d=[{purchaseUri:n?.offers[e]?.offerUrl||"",price:n?.offers[e]?.price||"",currency:n?.offers[e]?.currency||"",shortUrl:n?.offers[e]?.purchaseUri||"",sellerName:n?.offers[e]?.sellerName||"",comparisonPrice:n?.offers[e]?.reducedPrice||""}];else d=[{purchaseUri:"",price:"",currency:"",shortUrl:"",sellerName:"",comparisonPrice:""}];const p=c(n);let u="";n&&n.dangerousHed&&(u=n.dangerousHed.replace(/&#{0,1}[a-z0-9]+;/gi,"").replace(/(<([^>]+)>)/gi,""));const b={...n,dangerousHed:u};return i.createElement(l,{hasImageGrid:e,hasProductPriceColor:t,hasProductNewPriceColor:o,isProductCardName:a,dangerousHed:u,image:p,offers:d,contentId:n.id,brand:s,item:n,key:n.id||r,isDropshipProduct:!0,dropShipSellers:g,data_item:b,layout:h,hasImpressionTracking:!0,onClick:e=>m(window,b,r,h,e)})}))))};u.propTypes={chunk:a.array.isRequired,dropShipSellers:a.arrayOf(a.string),hasImageGrid:a.bool,hasProductNewPriceColor:a.bool,hasProductPriceColor:a.bool,isProductCardName:a.bool},u.displayName="GalleryShopViewPage",e.exports=u},15564:(e,t,o)=>{const i=o(96540);e.exports=i.createContext()},19146:(e,t,o)=>{const i=o(5556),n=o(96540),a=o(7350),{asConfiguredComponent:r}=o(12892),s=o(14155),l=o(15564),{GalleryVotingSlideWrapper:d}=o(64763),c=({hasBottomDivider:e,hasVotingAlternatePrompts:t,imageId:o,shouldShowPercentVotedMessage:i,votingProps:r={}})=>r.answers?n.createElement(l.Consumer,null,(({votes:l=[],onVoteCast:c,allVotes:m=[]})=>{const p=l.find((e=>e.imageId===o)),u=m.find((e=>e.imageId===o)),g=!!p;let{votedMessage:h}=r;const{percentVotedMessage:b}=r;if(g&&i&&u){const e=u.tallyResults.find((e=>!0===e.result)),t=u.tallyResults.reduce(((e,t)=>e+t.count),0);if(e?.percentage&&t>5){const t=`${Math.round(e.percentage)}%`;h=b.replace("{percent}",`${t}`)}}const y=r.answers.map((e=>({...e,selected:!!g&&e.value===p.result}))),f=t?r.promptAlt:r.prompt;return n.createElement(d,{hasBottomDivider:e},n.createElement(s,{...r,answers:y,hasVoted:g,onVoteCast:a((({value:e})=>c({value:e,imageId:o})),500),votedMessage:h,prompt:f}))})):null;c.propTypes={hasBottomDivider:i.bool,hasVotingAlternatePrompts:i.bool,imageId:i.string,shouldShowPercentVotedMessage:i.bool,votingProps:i.object},c.displayName="GalleryVotingSlide",e.exports=r(c,"GalleryVotingSlide")},70497:(e,t,o)=>{const i=o(32485),n=o(5556),a=o(96540),{connect:r}=o(67851),s=o(96303),l=o(19607),{PaymentGateway:d}=o(92807),{useOnAdFilled:c}=o(1184),m=o(68955),p=o(42434),u=new Set(["ItemOrderedLeft","ItemOrderedCenter","CardOrderedLeft","CardOrderedCenter"]),g=o(72159),h=({chunk:e,className:t,isReadViewShopViewEnabled:o,dropShipSellers:n,getRef:r,hasInContentAd:s,hasPhotoBookmark:h,hasVoting:b,hasVotingAlternatePrompts:y,inContentAdItemIndex:f,index:w,isSponsoredProductSlotProp:C,sponsorProductIndex:v,interlude:$={},hasProduct:k,newslettersInline:x,nodeIndexForNewsletterPosition:E,slideFormat:S,shouldLoadOnScroll:T,shouldShowCM:N,showOfferUrl:I,slideVariation:B,shopTypeView:P,isFinalChunkSet:L,newsletterPosition:A})=>{const H=u.has(B)?"ol":"ul",[,M,R]=c(),D={newsletterType:"slim-newsletter",newsletters:x};return a.createElement(H,{className:t},o&&k&&"shop"===P?a.createElement(p,{hasImageGrid:!0,hasProductPriceColor:!0,hasProductNewPriceColor:!0,isProductCardName:!0,chunk:e,dropShipSellers:n}):a.createElement(a.Fragment,null,e.map(((t,o)=>{let n=!1;o===v&&C&&(n=!0);const c=o===E&&x?.length>=1,p=T?!T:!(0===w&&0===o),u=o===e.length-1;return a.createElement(a.Fragment,{key:t.id||o},x&&c&&a.createElement(g,{...D}),a.createElement(m,{getRef:r,hasCM:N&&0===o,showOfferUrl:I,hasInContentAd:s&&o===f,hasPhotoBookmark:h,hasVoting:b,hasVotingAlternatePrompts:y,interlude:{...$,include:$.include&&u},slideFormat:S,item:t,isLazy:p,className:i("gallery__slides__slide",{"gallery__slides__slide--rca":"award-list"===S})}),n&&a.createElement("li",{className:i("gallery__slides__slide",M)},a.createElement(d,{group:"ads"},a.createElement(l,{position:"sponsor-product",className:i("gallery-slide"),onFilled:R}))))})),"end-of-list"===A&&L&&x&&a.createElement(g,{...D})))};h.propTypes={chunk:n.array.isRequired,className:n.string,dropShipSellers:n.arrayOf(n.string),getRef:n.func,hasInContentAd:n.bool,hasPhotoBookmark:n.bool,hasProduct:n.bool,hasVoting:n.bool,hasVotingAlternatePrompts:n.bool,inContentAdItemIndex:n.number,index:n.number,interlude:n.shape({...s.propTypes,include:n.bool}),isFinalChunkSet:n.bool,isReadViewShopViewEnabled:n.bool,isSponsoredProductSlotProp:n.bool,newsletterPosition:n.oneOf(["end-of-list"]),newslettersInline:n.array,nodeIndexForNewsletterPosition:n.number,shopTypeView:n.string,shouldLoadOnScroll:n.bool,shouldShowCM:n.bool,showOfferUrl:n.bool,slideFormat:n.string,slideVariation:n.string.isRequired,sponsorProductIndex:n.number},h.defaultProps={getRef:()=>{},isReadViewShopViewEnabled:!1,shouldLoadOnScroll:!1};const b=r((function(e){return{slideVariation:e.componentConfig?.GallerySlide?.variation}}))(h);e.exports=b},21159:(e,t,o)=>{Object.defineProperty(t,"__esModule",{value:!0}),t.jsonmlToReact=void 0;const{default:i}=o(1165),n=o(62839),a=o(39832),r={"callout:button-group":n};t.jsonmlToReact=new i({a:function(e){const{isExternal:t,...o}=e;return{type:t?a:"a",props:o}},"inline-embed":e=>({type:r[e.type],props:e.props})})},34120:(e,t)=>{Object.defineProperty(t,"__esModule",{value:!0}),t.imageTransformToPlpCardImage=void 0,t.imageTransformToPlpCardImage=e=>({altText:e?.image?.altText,sources:{sm:e?.image?.segmentedSources?.sm?{aspectRatio:"1:1",width:e?.image?.segmentedSources.sm[(e?.image?.segmentedSources?.sm?.length??0)-1].width,url:e?.image?.segmentedSources.sm[(e?.image?.segmentedSources?.sm?.length??0)-1].url,srcset:e?.image?.segmentedSources.sm.map((e=>`${e.url} ${e.width}w`)).join(", ")}:{},lg:e?.image?.segmentedSources?.lg?{aspectRatio:"1:1",width:e?.image?.segmentedSources.lg[(e?.image?.segmentedSources?.lg?.length??0)-1].width,url:e?.image?.segmentedSources.lg[(e?.image?.segmentedSources?.lg?.length??0)-1].url,srcset:e?.image?.segmentedSources.lg.map((e=>`${e.url} ${e.width}w`)).join(", ")}:{}}})},64763:(e,t,o)=>{const{default:i}=o(75999),{BREAKPOINTS:n}=o(96472),{calculateSpacing:a,minScreen:r,getColorToken:s}=o(26865),l=i.div.withConfig({displayName:"GalleryVotingSlideWrapper"})`
  ${({hasBottomDivider:e,theme:t})=>e&&`\n    border-bottom: 1px solid ${s(t,"colors.consumption.body.standard.divider")};;\n  `};
  margin: 0 0 ${a(5)};
  ${r(n.lg)} {
    margin: 0 0 ${a(5)};
  }
`;e.exports={GalleryVotingSlideWrapper:l}},79815:(e,t)=>{Object.defineProperty(t,"__esModule",{value:!0}),t.waitForElm=void 0,t.waitForElm=e=>new Promise((t=>{if(document.querySelector(e))return void t(document.querySelector(e));const o=new MutationObserver((()=>{document.querySelector(e)&&(t(document.querySelector(e)),o.disconnect())}));o.observe(document.body,{childList:!0,subtree:!0})}))},52009:(e,t,o)=>{Object.defineProperty(t,"__esModule",{value:!0}),t.mapSourcesToSegmentedSources=void 0;const i=o(82692);t.mapSourcesToSegmentedSources=function(e){return{sm:[(0,i.getFirstTruthyValue)([e.md,e.sm],null)],lg:[(0,i.getFirstTruthyValue)([e.xxl,e.xl,e.lg],null)]}}},94877:e=>{e.exports={getRecommendationsEndpoint:(e=!1)=>e?"https://recs-api.conde.digital/v4":"https://api.condenast.io/v1/recommendations"}},14920:function(e,t,o){var i=this&&this.__importDefault||function(e){return e&&e.__esModule?e:{default:e}};Object.defineProperty(t,"__esModule",{value:!0}),t.convertRubric=void 0;const n=i(o(14792)),a=i(o(58156)),r=o(14515),s=new Map([["ACTIVE_FITNESS","Active Fitness"],["BEACH","Beach"],["CINEMA","Cinema"],["COMEDY","Comedy"],["CONCERT","Concert"],["GALLERY","Gallery"],["FARM","Farm"],["LANDMARK","Landmark"],["MINDFULNESS","Mindfulness"],["MOUNTAIN","Mountain"],["MUSEUM","Museum"],["NATIONAL_PARK","National Park"],["PARK_GARDEN","Parks & Gardens"],["SPA","Spa"],["SPORTS","Sports"],["THEATER","Theater"],["TOUR","Tour"],["WELLNESS","Wellness"],["RETREAT","Retreat"],["YOGA","Yoga"]]),l=new Map([["FoodHall","Food Hall"],["CocktailBar","Cocktail Bar"],["CommonBar","Bar"],["CoffeeTeaBar","Coffee/Tea Bar"],["DepartmentStore","Department Store"],["SpecialtyShop","Specialty"],["StreetFood","Street Food"],["RooftopBar","Rooftop Bar"],["HotelBar","Hotel Bar"],["DiveBar","Dive Bar"],["JuiceBar","Juice Bar"],["SportsBar","Sports Bar"]]);t.convertRubric=function(e,t,o,i){if(t)return t;if(r.venueTypes.includes(e))switch(e){case"restaurant":case"bar":case"shop":case"spa":return{name:l.get(o?.subtype)||o?.subtype};case"activity":return{name:s.get(o?.secondaryType)||"activity"};default:return}return"review"===e&&!t&&o?.genre?.length?(0,a.default)(i,"appConfig.channel.features.useMultipleGenre",!1)?o.genre:{name:o?.genre[0].name,url:o?.genre[0].url}:"contributor"!==e||t?e&&e.includes("video")?{name:"Video"}:void 0:{name:(o?.contextualDek||o?.channelName||"").replace(/\w+/g,n.default)}}},97906:(e,t)=>{Object.defineProperty(t,"__esModule",{value:!0}),t.default=function(e){const t=[120,240,320,640,960,1280,1600,1920,2240,2580].filter((t=>t<=e));return 0===t.length&&e&&t.push(e),t}},60595:(e,t)=>{function o(e,t){const o=e?.filter((e=>t[e.slug]))[0]?.slug;return o?t[o]:null}Object.defineProperty(t,"__esModule",{value:!0}),t.getSignage=t.getSignageFromFunctionalTags=void 0,t.getSignageFromFunctionalTags=o,t.getSignage=function(e="",t={},i=[]){return"FunctionalTags"===e?o(i,t):null}},44860:function(e,t,o){var i=this&&this.__importDefault||function(e){return e&&e.__esModule?e:{default:e}};Object.defineProperty(t,"__esModule",{value:!0}),t.addTrailingSlashToUrl=t.shouldUseTrailingSlash=void 0;const n=i(o(58156));t.shouldUseTrailingSlash=e=>(0,n.default)(e,"appConfig.tenant.seo.useTrailingSlash",!1),t.addTrailingSlashToUrl=(e="")=>e.includes("#")&&!e.includes("/#")?e.replace("#","/#"):e.includes("#")||e.endsWith("/")?e:`${e}/`}}]);