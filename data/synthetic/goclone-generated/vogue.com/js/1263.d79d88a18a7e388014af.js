(globalThis.webpackChunkverso=globalThis.webpackChunkverso||[]).push([[1263],{11752:(e,r,i)=>{const t=i(45697),a=i(67294),n=i(17843),l=i(48655),{getSeparatorIconComponent:o}=i(73067),{BreadcrumbTrailWrapper:s,BreadcrumbTrailScrollContainer:c,BreadcrumbTrailItem:d}=i(96033),{trackComponent:p}=i(40199),u=({hierarchy:e,shouldRemoveBackgroundColor:r,theme:i,shouldUseContentHeaderColorForLink:t,separatorIcon:u,hasMinimalVerticalSpacing:g,className:m})=>(a.useEffect((()=>{p("BreadcrumbTrail")}),[]),a.createElement(n,{palette:i},a.createElement(s,{"data-testid":"BreadcrumbTrail",shouldRemoveBackgroundColor:r,hasMinimalVerticalSpacing:g,className:m},e&&e.length>0&&a.createElement(l.WithMargins,null,a.createElement(c,null,e.map(((e,r)=>{const{name:i,slug:n}=e||{};return a.createElement(d,{key:r,shouldUseContentHeaderColorForLink:t},n?a.createElement("a",{className:"breadCrumbLink",href:n},i):a.createElement("span",null,i),o(u))})))))));u.displayName="BreadcrumbTrail",u.defaultProps={hasMinimalVerticalSpacing:!1,separatorIcon:{name:"Chevron",type:"standard"},shouldRemoveBackgroundColor:!1,theme:"standard"},u.propTypes={className:t.string,hasMinimalVerticalSpacing:t.bool,hierarchy:t.array.isRequired,separatorIcon:t.shape({name:t.string,type:t.oneOf(["standard","thin","thinner"])}),shouldRemoveBackgroundColor:t.bool,shouldUseContentHeaderColorForLink:t.bool,theme:t.string},e.exports=u},32803:(e,r,i)=>{const{asConfiguredComponent:t}=i(36380),a=i(11752);e.exports=t(a,"BreadcrumbTrail")},96033:(e,r,i)=>{const{default:t}=i(51117),{BaseText:a}=i(74327),{calculateSpacing:n,getLinkStyles:l,getColorStyles:o}=i(79720),{BREAKPOINTS:s}=i(85326),{isInverted:c}=i(37332),d=t.div.withConfig({displayName:"BreadcrumbTrailWrapper"})`
  ${({theme:e,shouldRemoveBackgroundColor:r})=>{const i=c(e)?"colors.background.black":"colors.background.light";return r?"background-color: transparent;":`${o(e,"background-color",i)};`}};

  ${({hasMinimalVerticalSpacing:e})=>e?"padding: 0px, 0px":`padding-top: ${n(2.4)};\n      padding-bottom: ${n(2.4)};`}
  width: 100%;

  @media (max-width: ${s.md}) {
    overflow-y: hidden;
    overflow-x: scroll;

    &::-webkit-scrollbar {
      display: none;
    }
  }
`,p=t.div.withConfig({displayName:"BreadcrumbTrailScrollContainer"})`
  display: flex;
  width: max-content;
`,u=t(a).withConfig({displayName:"BreadcrumbTrailItem"})`
  display: inline-flex;
  flex-direction: row;
  align-items: center;

  ${({theme:e})=>c(e)&&`\n      ${o(e,"color","colors.consumption.lead.inverted.link")};`}

  a:active,
  a:link {
    text-decoration: none;
  }

  a:hover,
  a:focus {
    text-decoration: underline;
  }

  .icon {
    margin: 0 ${n(.2)};

    path {
      ${({theme:e})=>c(e)&&`\n          ${o(e,"fill","colors.consumption.lead.inverted.link")};\n        `}
    }
  }

  &:last-of-type {
    a {
      ${({theme:e,shouldUseContentHeaderColorForLink:r})=>{const i=c(e)?l(e,"colors.consumption.lead.inverted.link",null):l(e,"colors.discovery.lead.secondary.link",null);return r?l(e,"colors.consumption.lead.standard.context-signature",null):i}}

      &:active,
      &:link {
        text-decoration: none;
      }

      &:hover,
      &:focus {
        text-decoration: underline;
      }
    }

    span {
      ${({theme:e})=>o(e,"color","colors.discovery.lead.secondary.link")};
    }

    .icon {
      display: none;
    }
  }
`;u.defaultProps={typeIdentity:"typography.definitions.globalEditorial.tags"},e.exports={BreadcrumbTrailWrapper:d,BreadcrumbTrailScrollContainer:p,BreadcrumbTrailItem:u}},73067:(e,r,i)=>{const t=i(67294),{getIconComponent:a}=i(30579);e.exports={getSeparatorIconComponent:e=>{const{name:r,type:i}=e,n=a(r,i)||a("Chevron","standard");return t.createElement(n,{width:"1rem",height:"1rem"})}}},30579:(e,r,i)=>{const t={standard:i(18322),thin:i(23693),thinner:i(69598)};e.exports={getIconComponent:(e,r="standard")=>{if(!e)return null;return t[r][e]||null}}},78046:(e,r,i)=>{const t=i(67294),a=i(94184),n=i(45697),{connect:l}=i(59800),{useIntl:o}=i(5917),s=i(52257).Z,c=i(98288),d=i(92170),{getVariationNames:p}=i(95545),u=i(22247),{PaymentGateway:g}=i(28576),{maxThresholds:m}=i(28657),{useResizeObserver:y}=i(26447),{useAnalytics:h,analyticsTextConstant:f}=i(25008),{GalleryCarouselContainer:$,GalleryCarouselHeader:w,GalleryCarouselTitle:x,GalleryCarouselTitleText:b,GalleryCarouselHeaderRecirc:C,GalleryCarouselNextWrapper:R,GalleryCarouselPrevWrapper:G,GalleryCarouselNavigation:v,GalleryCarouselCountWrapper:T,GalleryCarouselCount:S,GalleryCarouselContent:E,GalleryCarouselSlider:I,GalleryCarouselSliderWrapper:k,GalleryCarouselSectionTitle:M}=i(47326),{MidRecirc:N,EndRecirc:A,NewsletterRecirc:P}=i(60739),_=i(32168),O=({carouselPlacedIn:e,dangerousNavigationIcon:r,isModalOpen:i,items:n,responsiveCartoonVariation:l,shouldDisableImageClick:d,shouldHoldImageSpace:p,shouldImageLazyLoad:O,shouldUseMediumBreakpoint:B,shouldUseModalStyle:H,showHeadRecirc:W,showPublishedDate:L,title:D,titleLinkURL:V,user:q,variations:{fullBleedSlide:U,mobileSlider:j,useSectionTitle:z}})=>{const{formatMessage:F}=o(),[K,X]=t.useState(0),[Z,J]=t.useState(0),[Q,Y]=t.useState(0),[ee,re]=t.useState(!1),[ie,te]=t.useState(!1),[ae,ne]=t.useState(!1),le=()=>{if(window){const e=window.matchMedia(`(max-width: ${m.lg}px)`);return Boolean(e?.matches)}return!1};y((()=>te(le())));const oe=t.useRef(),[se,ce]=t.useState({action:new Array(2).fill(!1),slide:new Array(2).fill(null)}),de=n.length-1,pe=Q===de,ue=n.length>0&&n[de].hasEndRecirc&&n[de].recircGalleries[0]&&Boolean(n[de].recircGalleries[0].url)&&Boolean(n[de].recircGalleries[0].dangerousHed),ge=W&&ue&&!pe,me=ge?n[de].recircGalleries[0]:{},ye={carouselPlacedIn:e,currentSlideIndex:Q,getIsSmallDevice:le,hasHeadRecirc:ge,headRecircGallery:me,isModalOpen:i,slides:n,titleRef:oe},{triggerCartoonInteraction:he,triggerMobileRecircImpression:fe,triggerNewsletterInteraction:$e,triggerRecircInteraction:we}=h(ye);t.useEffect((()=>te(le())),[]),t.useEffect((()=>{const e={action:new Array(2).fill(!1),slide:new Array(2).fill(null)},r=Q+1,i=Q-1;i>=0&&(e.action[0]=!0,n[i].hidePreview||(e.slide[0]=i)),r<n.length&&(e.action[1]=!0,n[r].hidePreview||(e.slide[1]=r)),ce(e)}),[Q,n]),t.useEffect((()=>{if(!H){const e=document.querySelector('[class^="StackedNavigationTop"]');X(e?.offsetHeight||0)}}),[H]),t.useEffect((()=>{q?.isAuthenticated&&Boolean(q?.email)&&!ae&&ne(!0)}),[q?.isAuthenticated,q?.email,ae]);const xe=e=>{e>=0&&e<n.length&&(re(!0),J(e),he(e))};if(!(Array.isArray(n)&&n.length>0))return null;const be=V?{href:V,target:"_blank"}:{as:"span"};return t.createElement($,{shouldUseModalStyle:H,headerHeight:K,key:ae},!z&&t.createElement(w,{shouldUseModalStyle:H},t.createElement(x,{ref:oe},t.createElement(b,{...be,dangerouslySetInnerHTML:{__html:D}})),ge&&t.createElement(C,{onClick:e=>((e,r)=>{e.preventDefault(),we(f.headRecirc,r),window.open(r.url,"_blank","noopener,noreferrer")})(e,me),href:me.url,dangerouslySetInnerHTML:{__html:`${F(s.nextGallery)}: ${me.source.hed} »`}})),z&&t.createElement(M,{as:_,dangerousHed:D}),t.createElement(k,null,t.createElement(I,{isEndGalleryRecircCardOnMobile:!H,mobileSlider:j},t.createElement(G,{isHidden:!se.action[0],mobileSlider:j},t.createElement(v,{"aria-hidden":!se.action[0],"aria-label":F(s.previous),dangerouslySetInnerHTML:{__html:r},onClick:()=>xe(Q-1),isRotated:!0})),t.createElement(R,{isHidden:!se.action[1],mobileSlider:j},t.createElement(v,{"aria-hidden":!se.action[1],"aria-label":F(s.next),dangerouslySetInnerHTML:{__html:r},onClick:()=>xe(Q+1)})),t.createElement(T,null,t.createElement(S,null,`${Q+1}/${n.length}`)),n.map(((r,i)=>t.createElement(E,{key:i,"data-testid":`GalleryCarouselContent__slide_${i+1}`,className:a(r.className,{"fade-in":!ee&&i===Q,"fade-out":ee&&i===Q,"fade-in-sequence":!ee&&se.slide.includes(i),"fade-out-sequence":ee&&se.slide.includes(i),"has-end-recirc":Boolean(r?.hasEndRecirc),"is-mid-recirc-slide":Boolean(r?.isMidRecirc),"is-ad-slide":Boolean(r?.isAd),"is-newsletter-slide":Boolean(r?.isNewsletter),"is-content-slide":Boolean(r?.isContent),"is-xl-recirc-slide":Boolean(r?.isXLGalleryRecirc),"current-slide":i===Q},!U&&{"prev-slide":i===se.slide[0],"next-slide":i===se.slide[1],"last-slide":i===de}),onAnimationEnd:()=>(e=>{ee&&e===Q&&(Y(Z),re(!1))})(i),"aria-hidden":i!==Q,fullBleedSlide:U,mobileSlider:j},r?.isNewsletter&&t.createElement(P,{index:i,isSmallDevice:ie,newsletter:r.newsletter,onInteractionAnalytics:$e,onMobileImpressionAnalytics:fe,user:q}),r?.isAd&&t.createElement(g,{group:"ads"},t.createElement(u,{position:"mid-gallery"})),r?.isMidRecirc&&t.createElement(N,{index:i,isSmallDevice:ie,recircGalleries:r.recircGalleries,onInteractionAnalytics:we,onMobileImpressionAnalytics:fe}),["cartoon","photo"].includes(r?.contentType||"")&&t.createElement(c,{key:r.id,...r.image||r,isLazy:O,responsiveCartoonVariation:l,shouldDisableImageClick:d,shouldHoldImageSpace:p,shouldUseMediumBreakpoint:B,showPublishedDate:L,analyticsData:{cartoonPlacement:e,cartoonPosition:i+1,totalNumberOfCartoons:n.length,galleryTitle:oe.current?.innerText||"",isSmallDevice:ie}}),r?.hasEndRecirc&&t.createElement(A,{index:i,isSmallDevice:ie,recircGalleries:r.recircGalleries,onInteractionAnalytics:we,onMobileImpressionAnalytics:fe,shouldUseModalStyle:H})))))))};O.propTypes={carouselPlacedIn:n.oneOf(["gallery","modal","bundle"]),dangerousNavigationIcon:n.string,isModalOpen:n.bool,items:n.array.isRequired,responsiveCartoonVariation:n.oneOf(p(d)),shouldDisableImageClick:n.bool,shouldHoldImageSpace:n.bool,shouldImageLazyLoad:n.bool,shouldUseMediumBreakpoint:n.bool,shouldUseModalStyle:n.bool,showHeadRecirc:n.bool,showPublishedDate:n.bool,title:n.string,titleLinkURL:n.string,user:n.shape({isAuthenticated:n.bool.isRequired,email:n.string}),variations:n.shape({fullBleedSlide:n.boolean,mobileSlider:n.boolean,useSectionTitle:n.boolean})},O.defaultProps={carouselPlacedIn:"modal",dangerousNavigationIcon:'<svg focusable="false" viewBox="0 0 32 32" width="32" height="32" xmlns="http://www.w3.org/2000/svg" > <path d="M22.33 15.5l-6.924-6.925.707-.707L24.245 16l-8.132 8.132-.707-.707 6.925-6.925H8v-1z" fillRule="nonzero"/> </svg>',responsiveCartoonVariation:"SliderCartoon",shouldDisableImageClick:!0,shouldHoldImageSpace:!1,shouldImageLazyLoad:!0,shouldUseMediumBreakpoint:!0,shouldUseModalStyle:!1,showHeadRecirc:!0,showPublishedDate:!1,title:"",titleLinkURL:"",variations:{fullBleedSlide:!1,useSectionTitle:!1,mobileSlider:!1}},e.exports=l((e=>({isModalOpen:e.isModalOpen||!1,user:e.user})))(O)},60739:(e,r,i)=>{const t=i(67294),a=i(45697),n=i(11482),{EndOfPageRecirc:l}=n,o=i(43625),s=i(92727),{analyticsTextConstant:c}=i(25008),{GalleryCarouselNewsletterWrapper:d,GalleryCarouselMidRecircWrapper:p,GalleryCarouselEndRecircWrapper:u}=i(47326),g=(e,r,i)=>e?{as:s,onIntersectionViewport:r,analyticsData:i}:{},m=({index:e,isSmallDevice:r,isTextFieldAlwaysStacked:i,newsletter:a,newsletterType:n,onInteractionAnalytics:l,onMobileImpressionAnalytics:s,user:p})=>{const u=g(r,s,{index:e,placement:c.newsletter,newsletter:a});return t.createElement(d,{...u},t.createElement(o,{newsletterType:n,isTextFieldAlwaysStacked:i,enableSlimUnitToggle:Boolean(p?.isAuthenticated&&p?.email),userEmail:p?.email,...a||{},onSuccessHandler:()=>l(a),patternType:"utility"}))};m.propTypes={index:a.number.isRequired,isSmallDevice:a.bool,isTextFieldAlwaysStacked:a.bool,newsletter:a.object.isRequired,newsletterType:a.string,onInteractionAnalytics:a.func,onMobileImpressionAnalytics:a.func,user:a.shape({isAuthenticated:a.bool.isRequired,email:a.string})},m.defaultProps={isSmallDevice:!1,isTextFieldAlwaysStacked:!0,newsletterType:"slim-newsletter",onInteractionAnalytics:()=>{},onMobileImpressionAnalytics:()=>{}};const y=({index:e,isSmallDevice:r,recircGalleries:i,onInteractionAnalytics:a,onMobileImpressionAnalytics:l})=>{const o=g(r,l,{index:e,placement:c.midRecirc,recircGalleries:i});return t.createElement(p,{...o},t.createElement(n,{items:i,recircInteractionAnalytics:r=>a(c.midRecirc,r,e)}))};y.propTypes={index:a.number.isRequired,isSmallDevice:a.bool,onInteractionAnalytics:a.func,onMobileImpressionAnalytics:a.func,recircGalleries:a.array.isRequired},y.defaultProps={isSmallDevice:!1,onInteractionAnalytics:()=>{},onMobileImpressionAnalytics:()=>{}};const h=({index:e,isSmallDevice:r,recircGalleries:i,onInteractionAnalytics:a,onMobileImpressionAnalytics:n,shouldUseModalStyle:o})=>{const s=g(r,n,{index:e,placement:c.endRecirc,recircGalleries:i});return t.createElement(u,{...s},t.createElement(l,{items:i,showCropViewOnMobile:o,recircInteractionAnalytics:r=>a(c.endRecirc,r,e)}))};h.propTypes={index:a.number.isRequired,isSmallDevice:a.bool,onInteractionAnalytics:a.func,onMobileImpressionAnalytics:a.func,recircGalleries:a.array.isRequired,shouldUseModalStyle:a.bool},h.defaultProps={isSmallDevice:!1,onInteractionAnalytics:()=>{},onMobileImpressionAnalytics:()=>{},shouldUseModalStyle:!1},e.exports={MidRecirc:y,EndRecirc:h,NewsletterRecirc:m}},7891:(e,r,i)=>{const{asConfiguredComponent:t}=i(36380),a=i(59101);e.exports=t(a,"GalleryCarousel")},47326:(e,r,i)=>{const{default:t,css:a,keyframes:n}=i(51117),{minScreen:l,maxScreen:o,calculateSpacing:s,getColorStyles:c}=i(79720),{maxThresholds:d,minThresholds:p}=i(28657),{BaseText:u,BaseWrap:g,BaseInput:m,BaseLink:y}=i(74327),{ResponsiveImageContainer:h,ResponsiveImagePicture:f}=i(7230),{SpanWrapper:$}=i(89676),{ResponsiveCartoonWrapper:w,ResponsiveCartoonCredit:x,ResponsiveCartoonCaption:b,ResponsiveCartoonCTAWrapper:C}=i(94007),{GalleryRecircGridWrapper:R,GalleryRecircViewGalleryCTA:G}=i(21123),{AdWrapper:v}=i(66562),{NewsletterSlimLoggedInWrapper:T,NewsletterSlimLoggedInDisclaimer:S}=i(25505),{NewsletterSubscribeFormWrapper:E,NewsletterSubscribeFormDisclaimer:I}=i(42793),{BREAKPOINTS:k}=i(85326),M=n`
  from {
    opacity: 0;
  }

  to {
    opacity: 1;
  }
`,N=n`
  from {
    opacity: 1;
  }

  to {
    opacity: 0;
  }
`,A=n`
  from {
    opacity: 0;
  }

  to {
    opacity: .2;
  }
`,P=n`
  from {
    opacity: .2;
  }

  to {
    opacity: 0;
  }
`,_=t(g).withConfig({displayName:"GalleryCarouselContainer"})`
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100%;

  ${({shouldUseModalStyle:e,headerHeight:r})=>!e&&a`
      ${l(`${d.lg+1}px`)} {
        margin-top: ${s(2)};
        min-height: calc(100vh - ${r}px);
      }
    `}
`,O=t(g).withConfig({displayName:"GalleryCarouselHeader"})`
  display: flex;
  position: relative;
  align-items: center;
  justify-content: center;
  margin: 0;
  padding: ${s(2.5)} 0;
  text-align: center;

  ${o(`${d.lg}px`)} {
    ${({shouldUseModalStyle:e})=>e?a`
            margin-bottom: ${s(3)};
            padding: 0;
            min-height: ${s(10)};
          `:a`
            padding: ${s(5)} 0;
          `}
  }
`,B=t.div.withConfig({displayName:"GalleryCarouselSectionTitle"})`
  margin-bottom: ${s(2)};
`,H=t(u).withConfig({displayName:"GalleryCarouselTitle"})`
  span {
    cursor: unset;

    :hover {
      text-decoration: none;
    }
  }
  ${o(`${d.lg}px`)} {
    width: ${s(24.75)};
  }
`;H.defaultProps={as:"h1",typeIdentity:"typography.definitions.globalEditorial.context-primary"};const W=t(y).withConfig({displayName:"GalleryCarouselTitleText"})``;W.defaultProps={as:"a",hasUnderline:!1,typeIdentity:"typography.definitions.globalEditorial.context-primary"};const L=t(u).withConfig({displayName:"GalleryCarouselHeaderRecirc"})`
  position: absolute;
  right: ${s(8)};
  text-decoration: none;

  :hover {
    text-decoration: underline;
    ${({theme:e})=>c(e,"color","colors.interactive.base.dark")};
  }

  ${o(`${d.lg}px`)} {
    display: none;
  }
`;L.defaultProps={as:"a",colorToken:"colors.interactive.base.brand-primary",typeIdentity:"typography.definitions.foundation.link-primary"};const D=a`
  display: flex;
  grid-row: 1;
  align-self: flex-start;
  height: ${s(64)};

  ${({isHidden:e})=>e&&a`
      visibility: hidden;
    `}

  ${({mobileSlider:e})=>!e&&a`
      ${o(`${d.lg}px`)} {
        display: none;
      }
    `}
`,V=t(g).withConfig({displayName:"GalleryCarouselNextWrapper"})`
  ${D};
  grid-column: 11/12;
  justify-content: start;
`,q=t(g).withConfig({displayName:"GalleryCarouselPrevWrapper"})`
  ${D};
  grid-column: 2/3;
  justify-content: end;
`,U=t.button.withConfig({displayName:"GalleryCarouselNavigation"})`
  display: flex;
  align-items: center;
  justify-content: center;
  transform: translateX(0);
  transition: transform 0.3s ease;
  background: transparent;
  min-width: ${s(7.5)};

  svg {
    path {
      ${c("fill","colors.interactive.base.black")};
    }
  }

  @media (hover: hover) and (pointer: fine) {
    &:hover {
      transform: translateX(${s(1)});
    }
  }

  ${({isRotated:e})=>e&&a`
      svg {
        transform: rotate(180deg);
      }

      @media (hover: hover) and (pointer: fine) {
        &:hover {
          transform: translateX(${s(-1)});
        }
      }
    `}
`,j=t(g).withConfig({displayName:"GalleryCarouselCountWrapper"})`
  display: flex;
  grid-column: 10;
  grid-row: 1;
  align-items: center;
  justify-content: center;
  border: 1px solid;
  border-radius: ${s(10)};
  width: ${s(6)};
  height: ${s(4)};
  ${({theme:e})=>c(e,"border-color","colors.interactive.base.light")};

  ${o(`${d.lg}px`)} {
    display: none;
  }
`,z=t(u).withConfig({displayName:"GalleryCarouselCount"})`
  text-align: center;
  line-break: normal;
`;z.defaultProps={as:"p",colorToken:"colors.interactive.base.dark",typeIdentity:"typography.definitions.globalEditorial.numerical-small"};const F=t.div.withConfig({displayName:"GalleryCarouselContent"})`
  display: none;
  position: relative;
  flex-direction: row;
  align-items: start;
  justify-content: center;
  cursor: auto;
  width: 100%;
  min-height: ${s(64)};

  ${v} {
    margin: auto;
  }

  ${w} {
    border: none;
    padding: 0;
    justify-items: unset;
    max-width: ${s(70)};

    .responsive-cartoon__caption,
    .responsive-cartoon__credit {
      overflow: hidden;
    }

    ${f} {
      cursor: zoom-in;
      text-align: center;
    }

    ${h} {
      width: auto;
      max-width: 100%;
      height: auto;
      max-height: ${s(40.5)};
    }

    ${f}, ${b}, ${x} {
      cursor: auto;
      max-width: unset;
    }
  }

  ${o(`${d.lg}px`)} {
    ${({mobileSlider:e})=>!e&&a`
        display: flex;
        flex-direction: column;
        align-items: center;
        min-height: ${s(31.25)};

        ${w} {
          ${h} {
            width: ${s(40.5)};
            height: auto;
            max-height: none;
          }
        }
      `}
  }
`,K=a`
  display: flex;
  grid-row: 1;
  align-items: center;
  overflow: hidden;

  ${w} {
    ${f} {
      height: 100%;
    }
  }

  ${$} {
    position: absolute;
    min-width: ${s(100)};
  }

  ${C} {
    display: none;
  }
`,X=t(g).withConfig({displayName:"GalleryCarouselSlider"})`
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  margin: 0 auto;
  cursor: auto;
  width: 100%;
  max-width: none;
  gap: 0;

  ${({mobileSlider:e})=>{const r=a`
      height: ${s(64)};

      .fade-in {
        animation: ${M} ease-in-out 300ms forwards;
      }

      .fade-out {
        animation: ${N} ease-in-out 300ms forwards;
      }

      .fade-in-sequence {
        animation: ${A} ease-in-out 300ms forwards;
      }

      .fade-out-sequence {
        animation: ${P} ease-in-out 300ms forwards;
      }

      .current-slide {
        display: flex;
        grid-column: 4/10;
        grid-row: 1;

        ${$} {
          align-self: center;
        }
      }

      .prev-slide {
        ${K};
        grid-column: 1/2;

        ${w} {
          margin-right: 0;
          ${f} {
            text-align: right;
          }
        }

        ${$} {
          right: 0;
        }
      }

      .next-slide {
        ${K};
        grid-column: 12/-1;

        ${w} {
          margin-left: 0;
          ${f} {
            text-align: left;
          }
        }

        ${$} {
          left: 0;
        }
      }

      .has-end-recirc {
        ${R} {
          display: none;
        }
      }

      .has-end-recirc.current-slide {
        position: unset;

        ${R} {
          display: grid;
          position: relative;
          right: 0;
          padding-top: ${s(7)};
          width: auto;
        }
      }
    `,i=a`
      display: flex;
      flex-direction: column;
      align-items: center;
      margin: 0;
      padding: 0 ${s(3)};
      gap: 0;

      ${F} {
        border-bottom: 1px solid;
        padding-top: ${s(7)};
        padding-bottom: ${s(7)};

        ${({theme:e})=>c(e,"border-color","colors.interactive.base.light")};

        ${w} {
          border: none;
          padding: 0;
        }
      }

      .last-slide {
        border-bottom: none;
      }

      .has-end-recirc {
        padding-bottom: 0;

        ${G} {
          grid-column: 1 / 8;
          grid-row: 1;
          text-align: center;
        }

        ${({isEndGalleryRecircCardOnMobile:e})=>e&&`\n        ${R} {\n          padding-top: ${s(2)};\n          padding-bottom: ${s(7)};\n        }\n      `}
      }

      .is-newsletter-slide {
        min-height: auto;
      }
    `;return e?a`
        ${r};
        height: auto;
        ${o(`${d.lg}px`)} {
          ${V}, ${q} {
            flex-direction: column;
            justify-content: end;
            z-index: 1;
            height: 100%;

            button {
              padding: 0;
            }
          }
          grid-template-rows: min-content auto;
          grid-row-gap: ${s(1)};
          ${V}, ${q}, .current-slide {
            grid-row: 2;
          }
          ${j} {
            display: flex;
            grid-column: 12;
            justify-self: end;
          }

          ${V} {
            grid-column: -2/-1;

            button {
              justify-content: end;
            }
          }
          ${q} {
            grid-column: 1/2;

            button {
              justify-content: start;
            }
          }

          .current-slide {
            grid-column: 1/-1;
          }
        }
        ${w} {
          ${b}, ${x} {
            padding-bottom: 0;
          }
          ${x} {
            padding-top: ${s(1)};
          }
        }
      `:a`
      ${l(`${p.xl}px`)} {
        ${r}
      }

      ${o(`${d.lg}px`)} {
        ${i}
      }
    `}}
`,Z=t(g).withConfig({displayName:"GalleryCarouselSliderWrapper"})`
  display: flex;
  flex-grow: 1;
  align-items: center;
  justify-content: center;
`,J=t(g).withConfig({displayName:"GalleryCarouselNewsletterWrapper"})`
  margin: auto;
  width: 100%;
  max-width: ${s(40.875)};

  ${T}, ${E} {
    margin: 0;
  }

  ${T} {
    ${S} p {
      margin-bottom: 0;
    }
  }

  ${E} {
    ${m} {
      padding: ${s(1)} ${s(1.5)};
    }

    ${I} p {
      margin-bottom: 0;
    }
  }

  ${o(`${d.lg}px`)} {
    max-width: unset;
  }
`;J.defaultProps={as:"div"};const Q=t.div.withConfig({displayName:"GalleryCarouselMidRecircWrapper"})`
  ${o(`${d.lg}px`)} {
    width: 100%;
  }

  margin: auto;
`;Q.defaultProps={as:"div"};const Y=t.div.withConfig({displayName:"GalleryCarouselEndRecircWrapper"})`
  ${l(k.lg)} {
    position: absolute;
    right: 0;
  }

  ${o(`${d.lg}px`)} {
    padding-top: ${s(5)};
    width: 100%;
  }
`;Y.defaultProps={as:"div"},e.exports={GalleryCarouselContainer:_,GalleryCarouselEndRecircWrapper:Y,GalleryCarouselHeader:O,GalleryCarouselTitle:H,GalleryCarouselTitleText:W,GalleryCarouselHeaderRecirc:L,GalleryCarouselNextWrapper:V,GalleryCarouselPrevWrapper:q,GalleryCarouselNavigation:U,GalleryCarouselCountWrapper:j,GalleryCarouselCount:z,GalleryCarouselContent:F,GalleryCarouselSlider:X,GalleryCarouselSliderWrapper:Z,GalleryCarouselNewsletterWrapper:J,GalleryCarouselMidRecircWrapper:Q,GalleryCarouselSectionTitle:B}},52257:(e,r,i)=>{const t=i(5917);r.Z=(0,t.defineMessages)({next:{id:"GalleryCarousel.Next",defaultMessage:"Next",description:"Next icon title"},previous:{id:"GalleryCarousel.Previous",defaultMessage:"Previous",description:"Previous icon title"},nextGallery:{id:"GalleryCarousel.NextGallery",defaultMessage:"Next gallery",description:"Next gallery link prefix"}})},25008:(e,r,i)=>{const t=i(67294),a=i(78718),n=i(45697),{googleAnalytics:l}=i(28601),o={newsletter:"newsletter",headRecirc:"toprightlink",midRecirc:"mid content",endRecirc:"end content",backToArticle:"back to article"},s=({carouselPlacedIn:e,currentSlideIndex:r,getIsSmallDevice:i,hasHeadRecirc:n,headRecircGallery:s,isModalOpen:c,slides:d,titleRef:p})=>{const[u,g]=t.useReducer(((e,r)=>Array.isArray(r)?(r.forEach((r=>e.add(r))),e):e.add(r)),new Set),m=(e=null)=>`${(e??r)+1}/${d.length}`,y=(i=[])=>{const t={cartoon_placement:e,gallery_title:p?.current?.innerText||"",cartoon_id:d[r]?.id||"",cartoon_numbering:m()};return a(t,i)},h=(e,r=[],i={})=>{l.emitGoogleTrackingEvent(e,{...y(r),...i})},f=(e,r=[],i=null)=>{h("cartoon-impression-recirculation",["cartoon_placement","gallery_title"],{content_recirculation_placement:e,cartoon_numbering:m(i),gallery_id:r.map((e=>e.id)).join(" | ")})},$=(e,r=null)=>{h("cartoon-impression-newsletter",["cartoon_placement","gallery_title"],{cartoon_newsletter_id:e?.newsletterId,cartoon_numbering:m(r)})};return t.useEffect((()=>{n&&f(o.headRecirc,[s])}),[]),t.useEffect((()=>{c||"modal"!==e||h("cartoon-interaction",["cartoon_placement","gallery_title","cartoon_id"],{cartoon_interaction:o.backToArticle})}),[c]),t.useEffect((()=>{const e=i(),{recircGalleries:t,newsletter:a}=d[r],n=Boolean(d[r]?.isMidRecirc),l=Boolean(d[r]?.hasEndRecirc),s=Boolean(d[r]?.isNewsletter),c=Boolean(d[r]?.isContent),p=u.has(r),m=[];e||(p||(n&&(m.push(r),f(o.midRecirc,t)),s&&(m.push(r),$(a)),c&&(m.push(r),h("cartoon-impression",["cartoon_placement","gallery_title","cartoon_id","cartoon_numbering"]))),l&&!u.has(o.endRecirc)&&(m.push(o.endRecirc),f(o.endRecirc,t)),m.length&&g(m))}),[r]),{extractAnalyticsData:y,triggerCartoonInteraction:e=>{h("cartoon-interaction",["cartoon_placement","gallery_title","cartoon_id"],{cartoon_interaction:e>r?"next":"previous"})},triggerMobileRecircImpression:(e,i,t={})=>{const a=[o.midRecirc,o.endRecirc,o.newsletter],n=u.has(r),{index:l=null,recircGalleries:s,placement:c,newsletter:d}=t;e&&!n&&a.includes(c)&&(c===o.newsletter?(g(l),$(d,l)):c===o.midRecirc?(g(l),f(o.midRecirc,s,l)):(g(o.endRecirc),f(c,s,l)),i())},triggerNewsletterInteraction:e=>{h("cartoon-interaction-newsletter",["cartoon_placement","gallery_title","cartoon_id"],{content_newsletter_placement:o.midRecirc,content_newsletter_title:e?.dangerousHed||""})},triggerRecircInteraction:(e,r={},i=null)=>{h("cartoon-interaction-recirculation",["cartoon_placement","gallery_title","cartoon_id"],{content_recirculation_placement:e,content_recirculation_title:r?.dangerousHed||"",cartoon_numbering:m(i)})}}};s.propTypes={carouselPlacedIn:n.oneOf(["gallery","modal"]).isRequired,currentSlideIndex:n.number.isRequired,getIsSmallDevice:n.func.isRequired,hasHeadRecirc:n.bool.isRequired,headRecircData:n.object.isRequired,isModalOpen:n.bool.isRequired,slides:n.array.isRequired,titleRef:n.oneOfType([n.func,n.shape({current:n.any})]).isRequired},e.exports={useAnalytics:s,analyticsTextConstant:o}},59101:(e,r,i)=>{const{asVariation:t}=i(95545),a=i(78046);a.MagazineCartoons=t(a,"magazineCartoons",{fullBleedSlide:!0,mobileSlider:!0,useSectionTitle:!0},{shouldUseModalStyle:!0}),e.exports=a},62171:(e,r,i)=>{const t=i(45697),a=i(67294),{useIntl:n}=i(5917),l=i(63030),{GalleryRecircGridWrapper:o,GalleryRecircContentWrapper:s,GalleryRecircContent:c,GalleryMidRecircHeading:d,GalleryRecircTitle:p,GalleryRecircImage:u,GalleryEndRecircHeading:g,GalleryRecircTextWrapper:m,GalleryRecircViewGalleryCTA:y}=i(21123),h=i(93788).Z,f=({isEndOfPageRecirc:e,items:r,showCropViewOnMobile:i,recircInteractionAnalytics:t})=>{const{formatMessage:l}=n();if(!r.length)return null;const f=l(e?h.viewNextGalleryCTAText:h.viewGalleryCTAText);return a.createElement(o,{isEndOfPageRecirc:e},!e&&a.createElement(d,null,l(h.midGalleryRecircHeading)),r.map(((r,n)=>a.createElement(s,{isEndOfPageRecirc:e,key:r.id||n},a.createElement(c,{href:r.url,isEndOfPageRecirc:e,showCropViewOnMobile:i,"data-testid":"GalleryRecircContent",onClick:e=>((e,r)=>{e.preventDefault(),t&&t(r),window.open(r.url,"_blank","noopener,noreferrer")})(e,r)},a.createElement(m,{isEndOfPageRecirc:e},e&&a.createElement(g,{"data-testid":"GalleryEndRecircHeading"},l(h.keepOnLaughingText)),a.createElement(p,{"data-testid":"GalleryRecircTitle",isEndOfPageRecirc:e,dangerouslySetInnerHTML:{__html:r.source.hed}}),a.createElement(y,{"data-testid":"GalleryRecircViewGalleryCTA",dangerouslySetInnerHTML:{__html:f}})),a.createElement(u,{isEndOfPageRecirc:e,"data-testid":"GalleryRecircImage",...r.items[0]}),e&&a.createElement(g,{"data-testid":"GalleryEndRecircHeading"},l(h.keepOnLaughingText)))))))};f.propTypes={isEndOfPageRecirc:t.bool,items:t.arrayOf(t.shape({dangerousHed:t.string,url:t.string,items:t.arrayOf(t.shape({altText:t.string,dangerousCaption:t.string,dangerousCredit:t.string,isDesktopPortrait:t.bool,segmentedSources:l.propTypes.segmentedSources,sources:l.propTypes.sources,links:t.arrayOf(t.shape({behavior:t.string,label:t.string.isRequired,url:t.string,network:t.string})),tagCloud:t.shape({tags:t.arrayOf(t.shape({tag:t.string.isRequired,url:t.string})),sectionHeader:t.string})}))}).isRequired).isRequired,recircInteractionAnalytics:t.func,showCropViewOnMobile:t.bool},f.defaultProps={isEndOfPageRecirc:!1,showCropViewOnMobile:!1},f.displayName="GalleryRecircCards",e.exports=f},11482:(e,r,i)=>{e.exports=i(38224)},21123:(e,r,i)=>{Object.defineProperty(r,"__esModule",{value:!0}),r.GalleryRecircViewGalleryCTA=r.GalleryRecircTextWrapper=r.GalleryRecircTitle=r.GalleryRecircImage=r.GalleryEndRecircHeading=r.GalleryMidRecircHeading=r.GalleryRecircGridWrapper=r.GalleryRecircContent=r.GalleryRecircContentWrapper=void 0;const{css:t,default:a}=i(51117),n=i(63030),{calculateSpacing:l,getColorToken:o,minMaxScreen:s,maxScreen:c,minScreen:d}=i(79720),{maxThresholds:p}=i(28657),{BaseWrap:u,BaseText:g}=i(74327),{BREAKPOINTS:m}=i(85326),y=a.div.withConfig({displayName:"GalleryRecircGridWrapper"})`
  display: grid;
  grid-template-rows: repeat(3, auto);
  grid-row-gap: ${l(2)};
  margin: auto;
  max-width: ${l(54)};
  height: auto;

  ${c(`${p.lg}px`)} {
    max-width: unset;
  }

  ${({isEndOfPageRecirc:e})=>e&&t`
      grid-template-rows: repeat(1, 1fr);
      grid-row-gap: 0;
      justify-content: end;
      max-width: unset;

      ${c(`${p.lg}px`)} {
        grid-template-columns: repeat(1, 1fr);
      }
    `}
`;r.GalleryRecircGridWrapper=y;const h=a.div.withConfig({displayName:"GalleryRecircContentWrapper"})`
  ${({isEndOfPageRecirc:e})=>e&&t`
      display: flex;
      justify-self: center;

      ${c(`${p.lg}px`)} {
        width: 100%;
      }

      ${d(`${p.lg+1}px`)} {
        transition: width 0.3s ease;
        border: 1px solid
          ${o("colors.consumption.body.standard.divider")};
        border-right: none;
        border-radius: ${l(2)};
        border-top-right-radius: 0;
        border-bottom-right-radius: 0;
        width: ${l(29)};

        &:hover {
          width: ${l(33)};
        }
      }
    `}
`;r.GalleryRecircContentWrapper=h;const f=a(g).withConfig({displayName:"GalleryRecircTitle"})`
  padding-right: ${l(2)};

  ${({isEndOfPageRecirc:e})=>e&&t`
      margin-bottom: ${l(1)};

      ${c(`${p.lg}px`)} {
        grid-column: 1/8;
        grid-row: 2;
        padding-right: 0;
        text-align: center;
      }
    `}
`;r.GalleryRecircTitle=f,f.defaultProps={as:"h3",colorToken:"colors.consumption.body.standard.subhed",typeIdentity:"typography.definitions.globalEditorial.context-primary"};const $=a(g).withConfig({displayName:"GalleryRecircViewGalleryCTA"})`
  :hover {
    text-decoration: underline;
  }
`;r.GalleryRecircViewGalleryCTA=$,$.defaultProps={as:"span",colorToken:"colors.interactive.base.brand-primary",typeIdentity:"typography.definitions.foundation.link-primary"};const w=a(u).withConfig({displayName:"GalleryRecircTextWrapper"})`
  display: grid;
  grid-column: 1/9;
  grid-row: 1/-1;
  flex-direction: column;
  align-items: start;
  gap: ${l(1)};

  ${({isEndOfPageRecirc:e})=>e&&t`
      gap: 0;
      display: flex;
      grid-column: 1/-1;
      grid-row: 3;
      justify-content: center;

      ${c(`${p.lg}px`)} {
        grid-column: 1/8;
        grid-row: 2;
        align-items: center;
      }

      ${s(m.md,`${p.lg}px`)} {
        align-items: start;
        width: 100%;
      }
    `}
`;r.GalleryRecircTextWrapper=w;const x=a(n).withConfig({displayName:"GalleryRecircImage"})`
  display: grid;
  grid-column: 9/-1;
  grid-row: 1/3;
  justify-content: flex-end;
  margin: auto;

  img {
    max-width: ${l(15.5)};
    overflow: hidden;

    ${c(`${p.lg}px`)} {
      max-width: ${l(11.25)};
    }
  }

  ${({isEndOfPageRecirc:e})=>e&&t`
      grid-column: 1/-1;
      grid-row: 2;
      justify-content: start;
      margin-bottom: ${l(2)};

      img {
        max-width: ${l(21)};
      }

      ${c(`${p.lg}px`)} {
        display: grid;
        grid-column: 8/-1;
        grid-row: 1/-1;
        justify-content: end;
        margin: auto;
        margin-left: ${l(1)};
        overflow: hidden;
        justify-items: center;

        img {
          max-width: ${l(15.5)};
        }
      }
    `}
`;r.GalleryRecircImage=x;const b=a(g).withConfig({displayName:"GalleryEndRecircHeading"})`
  grid-column: 1/-1;
  grid-row: 1;
  padding-bottom: ${l(2)};

  ${c(`${p.lg}px`)} {
    padding-bottom: ${l(1)};
  }

  ${s(m.md,`${p.lg}px`)} {
    width: 100%;
  }
`;r.GalleryEndRecircHeading=b,b.defaultProps={as:"h4",colorToken:"colors.consumption.body.standard.display-texture",typeIdentity:"typography.definitions.globalEditorial.context-secondary"};const C=a(g).withConfig({displayName:"GalleryMidRecircHeading"})`
  grid-column: 1/-1;
  grid-row: 1;
  text-align: center;

  ${c(`${p.lg}px`)} {
    padding: 0 ${l(6)};
  }
`;r.GalleryMidRecircHeading=C,C.defaultProps={as:"h4",colorToken:"colors.consumption.body.standard.display-texture",typeIdentity:"typography.definitions.globalEditorial.context-secondary"};const R=`\n  ${d(`${p.lg+1}px`)} {\n    border: none;\n\n    & > ${w} > ${b} {\n      display: none;\n    }\n  }\n`,G=t`
  ${c(`${p.lg}px`)} {
    grid-template-rows: repeat(3, auto);
    padding-right: ${l(2)};
    padding-left: ${l(2)};
    width: 100%;
    max-width: 100%;
    justify-items: center;

    & > ${b} {
      display: none;
    }

    ${({showCropViewOnMobile:e})=>!e&&"\n        grid-template-rows: repeat(3, auto);\n      "};

    ${({showCropViewOnMobile:e})=>e&&t`
        border-right: 1px solid
          ${o("colors.consumption.body.standard.divider")};
        border-bottom: none;
        border-top-right-radius: ${l(2)};
        border-bottom-left-radius: 0;
        border-bottom-right-radius: 0;
      `}
  }
`,v=t`
  grid-gap: 0;
  grid-template-rows: repeat(4, auto);
  padding: ${l(3)} ${l(4)};
  max-width: ${l(29)};
  height: auto;

  ${R}

  ${G}
`,T=a(u).withConfig({displayName:"GalleryRecircContent"})`
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  grid-template-rows: repeat(2, 1fr);
  grid-row-gap: ${l(1)};
  align-items: center;
  border: 1px solid ${o("colors.consumption.body.standard.divider")};
  border-radius: ${l(2)};
  cursor: pointer;
  padding: ${l(2)} ${l(3)};
  text-decoration: none;

  ${({isEndOfPageRecirc:e})=>e&&v}
`;r.GalleryRecircContent=T,T.defaultProps={as:"a"}},93788:(e,r,i)=>{const t=i(5917);r.Z=(0,t.defineMessages)({viewGalleryCTAText:{id:"GalleryRecircCards.ViewGalleryCTAText",defaultMessage:"View gallery »",description:"View gallery button text in End Of Page Recirculation."},viewNextGalleryCTAText:{id:"GalleryRecircCards.viewNextGalleryCTAText",defaultMessage:"View next gallery »",description:"View next gallery button text in End Of Page Recirculation."},keepOnLaughingText:{id:"GalleryRecircCards.keepOnLaughingText",defaultMessage:"Keep on laughing",description:"Keep on laughing text in End Of Page Recirculation."},midGalleryRecircHeading:{id:"GalleryRecircCards.midGalleryRecircHeading",defaultMessage:"Want more laughs? Try another cartoon gallery.",description:"Want more laughs? Try another cartoon gallery text for mid gallery recirc"}})},38224:(e,r,i)=>{const{asVariation:t}=i(95545),a=i(62171);a.EndOfPageRecirc=t(a,"EndOfPageRecirc",{},{isEndOfPageRecirc:!0}),e.exports=a}}]);