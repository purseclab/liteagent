(globalThis.webpackChunkverso=globalThis.webpackChunkverso||[]).push([[443],{71266:(e,o,t)=>{const i=t(94184),a=t(45697),n=t(67294),r=t(44031),l=t(32168),{PaymentGateway:s}=t(28576),{componentTracking:d,googleAnalytics:m}=t(28601),{useOnAdFilled:c}=t(84540),{asConfiguredComponent:h}=t(36380),{trackComponent:g}=t(40199),{useViewportObserver:p}=t(47041),{trackNavigationEvent:u,extractStrategyFromURL:y}=t(68612),{SummaryCollectionRowWrapper:S,SummaryCollectionRowSectionTitle:b,SummaryCollectionRowSectionTitleWrapper:T,SummaryCollectionRowItems:k,SummaryCollectionRowItem:I,SummaryCollectionRowAd:B}=t(2651),v=({actionBarConfig:e,className:o,dangerousHed:t,dangerousSubHed:a,hasBackgroundColor:r,hasNoBottomSpacingInMobile:h,hasBorderItem:v,hasExtraRubricSpace:w,hasLessBottomSpace:$,hasNoDividerWidth:C,hasSummaryItemAssetSpacing:R,hasTighterBylineSpacing:f,hideRubricItemSummary:x,imageAlignment:H,shouldTrackSnowplowRecircEvent:D,itemHedTag:N,items:A,isInvertedTheme:E,nativeTrendingPosition:P,sectionTitleVariation:W,shouldShowSectionTitle:L,shouldHideDangerousDek:_,shouldHideDangerousHed:O,shouldHideSponsoredContent:F,shouldEnableBundleComponentAnalytics:M,shouldHaveIncreasedHorizontalPadding:V,shouldRemoveLastItemBorder:G,shouldShowAllContentWhenDense:U,summaryItemRubricVariation:j,summaryItemVariation:q,titleHedTag:z,trackingNamespace:K,template:J,variations:{columnAmount:Q,hasFullWidth:X},variationName:Y})=>{n.useEffect((()=>{g("SummaryCollectionRow",Y)}),[Y]);const Z=N||(t?"h3":"h2"),[ee,,oe]=c("trending-ad"),te=A.map((e=>e.dangerousHed)).join("|"),ie=e=>e.replace(/<\/?[^>]+(>|$)/g,"");p(".summary-collection-row",void 0,(e=>{e&&m.emitUniqueGoogleTrackingEvent("summary-collection-row-impressions",{"summary-collection-row-titles":te,"summary-collection-row-template":J})}));return n.createElement(S,{className:i(o,{"summary-collection-row--four-columns":4===Q}),"data-testid":"SummaryCollectionRowWrapper",isInvertedTheme:E,hasBackgroundColor:r,shouldHaveIncreasedHorizontalPadding:V},t&&L&&n.createElement(T,null,n.createElement(b,{as:l[W],dangerousHed:t,dangerousSubHed:a,"data-testid":"SummaryCollectionRowSectionTitle",hedTag:z,hasNoDividerWidth:C})),n.createElement(k,{dataTestId:"SummaryCollectionRowItems",showTrendingAd:!F&&ee,columnAmount:Q,hasFullWidth:X,hasNoBottomSpacingInMobile:h,shouldRemoveLastItemBorder:G},A.map(((o,t)=>{const i=!F&&t===P-1,a=d.addDataSectionTitleAttribute(M,K?.item,t);return n.createElement(n.Fragment,{key:t},i&&n.createElement(s,{group:"ads"},n.createElement(B,{"data-testid":"SummaryCollectionRowAd",position:"trending",isBorderSpaceDisabled:!v,onFilled:oe})),n.createElement(I,{...o,analyticsDataAttribute:a,variation:q,hasBorder:v,recircPlacement:D&&"verso-hp-trending",hedTag:Z,isRecircListItem:D,key:t,recircId:t+1,rubricVariation:j,"data-testid":"SummaryCollectionRowItem",shouldHideDangerousDek:_,shouldHideDangerousHed:O,hasTighterBylineSpacing:f,hasLessBottomSpace:$,hasExtraRubricSpace:w,hasSummaryItemAssetSpacing:R,hideRubricItemSummary:x,shouldShowAllContentWhenDense:U,imageAlignment:H,isInvertedTheme:E,sectionTemplate:J,clickHandlerHed:()=>{return e=t+1,i=o.dangerousHed,a=o.copilotID,n=o.contentType,r=o.url,m.emitGoogleTrackingEvent("summary-collection-row-clicks",{"summary-collection-row-click-position":e,"summary-collection-row-click-title":i,"summary-collection-row-template":J}),void(D&&((e,o,t,i,a,n)=>{const r={type:"click",label:ie(t),subject:"recirc_unit",items:[{content_title:ie(t),content_id:i,content_type:a,content_url:n}],strategy:y(n),placement:"verso-hp-trending",index:o,total_index:A.length};u(r)})(0,e-1,i,a,n,r));var e,i,a,n,r},actionBarConfig:e}))}))))};v.propTypes={actionBarConfig:a.object,className:a.string,dangerousHed:a.string,dangerousSubHed:a.string,hasBackgroundColor:a.bool,hasBorderItem:a.bool,hasExtraRubricSpace:a.bool,hasLessBottomSpace:a.bool,hasNoBottomSpacingInMobile:a.bool,hasNoDividerWidth:a.bool,hasSummaryItemAssetSpacing:a.bool,hasTighterBylineSpacing:a.bool,hideRubricItemSummary:a.bool,imageAlignment:a.oneOf(["top","default","bottom"]),isInvertedTheme:a.bool,itemHedTag:a.string,items:a.arrayOf(a.shape(r.propTypes)).isRequired,nativeTrendingPosition:a.number,sectionTitleVariation:a.string,shouldEnableBundleComponentAnalytics:a.bool,shouldHaveIncreasedHorizontalPadding:a.bool,shouldHideDangerousDek:a.bool,shouldHideDangerousHed:a.bool,shouldHideSponsoredContent:a.bool,shouldRemoveLastItemBorder:a.bool,shouldShowAllContentWhenDense:a.bool,shouldShowSectionTitle:a.bool,shouldTrackSnowplowRecircEvent:a.bool,summaryItemRubricVariation:a.string,summaryItemVariation:a.oneOf(["TextBelowLeft","TextBelowCenter","TextBelowLeftCard","TextBelowCenterCard","ImageRatio43","ImageRatio169","ImageRatio11","CircularImage","TextBelowDesktopOnly","TextBelowDesktopOnlyImageRight","TextBelowDesktopOnlyThirds","TextBelowDesktopOnlyThirdsImageRight","TextBelowDesktopOnlyThirdsImageRightThumbnail","SideBySide","SideBySideImageRight","SideBySideThirds","SideBySideThirdsImageRight","SideBySideDesktopOnly","SideBySideDesktopOnlyImageRight","SideBySideDesktopOnlyThirds","SideBySideDesktopOnlyThirdsImageRight","SideBySideCenterDesktopOnlyThirdsCircularImage","SideBySideDesktopOnlyThirdsCircularImage","NoAssetTextCenter"]),template:a.string,titleHedTag:a.string,trackingNamespace:a.object,variationName:a.string,variations:a.shape({columnAmount:a.number,hasFullWidth:a.bool})},v.defaultProps={hasBackgroundColor:!0,hasBorderItem:!0,hasExtraRubricSpace:!1,hasLessBottomSpace:!1,hasNoBottomSpacingInMobile:!1,hasNoDividerWidth:!1,hasSummaryItemAssetSpacing:!1,hasTighterBylineSpacing:!1,imageAlignment:"default",isInvertedTheme:!1,nativeTrendingPosition:3,sectionTitleVariation:"LineAboveLineBelowTextCenter",shouldHideDangerousDek:!0,shouldHideDangerousHed:!1,shouldHideSponsoredContent:!1,shouldRemoveLastItemBorder:!1,shouldShowAllContentWhenDense:!1,shouldShowSectionTitle:!0,summaryItemVariation:"SideBySideThirds",titleHedTag:"h2",variations:{}},v.displayName="SummaryCollectionRow",e.exports=h(v,"SummaryCollectionRow")},75324:(e,o,t)=>{e.exports=t(3101)},2651:(e,o,t)=>{const i=t(67294),{css:a,default:n}=t(51117),r=t(46647),{BylineWrapper:l,BylinePreamble:s,BylineName:d,BylineLink:m}=t(72369),{SectionTitleHed:c}=t(80577),h=t(44031),{SummaryItemWrapper:g}=t(88269),{GridItem:p}=t(14134),u=t(48655),{maxThresholds:y}=t(28657),{ActionBarWrapper:S,ActionBarButton:b}=t(74655),{calculateSpacing:T,getColorToken:k,getTypographyStyles:I,minScreen:B,styledProperty:v,maxScreen:w,getColorStyles:$}=t(79720),{applyGridSpacing:C,cssVariablesGrid:R}=t(62470),{BREAKPOINTS:f}=t(85326),x=n.div.withConfig({displayName:"SummaryCollectionRowWrapper"})`
  background-color: ${({hasBackgroundColor:e,isInvertedTheme:o})=>e?k(!o&&e?"colors.discovery.body.light.background":"colors.interactive.base.black"):"transparent"};

  ${B(f.lg)} {
    ${({shouldHaveIncreasedHorizontalPadding:e})=>e?`padding: 0 ${T(8)}`:""};
  }

  ${g} {
    ${S} {
      position: absolute;
      right: ${T(.5)};
      bottom: ${T(.5)};
      background: transparent;
      height: ${T(3)};

      ${b} {
        border: none;
        background: none;
        text-decoration: none;
      }

      ${({theme:e})=>`\n          ${$(e,"border-color","colors.discovery.body.black.border")};\n      \n          svg {\n            path {\n              ${$(e,"fill","colors.discovery.body.white.accent")};\n            }\n          }\n          \n        `}
    }
  }
`,H=n.div.withConfig({displayName:"SummaryCollectionRowSectionTitleWrapper"})`
  ${R()}
  margin: 0 auto;
  ${C("padding")}
  max-width: ${f.xxl};
`,D=n.div.withConfig({displayName:"SummaryCollectionRowSectionTitle"})`
  ${c} {
    ${I("typography.definitions.discovery.subhed-section-collection")};
  }
`,N=`\n  &:last-child {\n    padding-bottom: 0;\n    \n    ${B(f.md)}{\n      padding-bottom: ${T(2)};\n    }\n  }\n`,A=n((({columnAmount:e,variation:o,shouldHideDangerousDek:t,shouldHideDangerousHed:a,hasExtraRubricSpace:n,hasLessBottomSpace:r,hasTighterBylineSpacing:l,...s})=>{const d=h[o];return i.createElement(d,{...s})})).withConfig({displayName:"SummaryCollectionRowItem"})`
  ${x} & {
    align-items: start;
    padding-bottom: ${T(2)};
    ${B(f.md)} {
      border-bottom: 0;
    }

    .summary-item__rubric {
      ${({isInvertedTheme:e})=>I(e?"typography.definitions.discovery.subhed-section-tertiary":"typography.definitions.globalEditorial.context-primary")};
      display: block;
      color: ${k("colors.discovery.body.light.context-signature")};

      ${B(f.md)} {
        margin-bottom: ${({hasExtraRubricSpace:e})=>T(e?1:.5)};
      }

      > * {
        ${({isInvertedTheme:e,theme:o})=>e&&`color:${k(o,"colors.discovery.body.white.background")}`};
      }
    }

    .summary-item__hed-link {
      display: ${({shouldHideDangerousHed:e})=>e?"none":"block"};

      &::after {
        display: none;
      }
      color: ${({isInvertedTheme:e})=>`${k(e?"colors.discovery.body.white.description":"colors.discovery.body.light.heading")}`};
    }

    .summary-item__hed {
      ${({isInvertedTheme:e})=>I(e?"typography.definitions.globalEditorial.context-tertiary":"typography.definitions.discovery.hed-bulletin-primary")};
      margin-bottom: 0;
    }

    .summary-item__hed:hover {
      ${({isInvertedTheme:e,theme:o})=>e&&`color: ${k(o,"colors.consumption.lead.inverted.link-hover")}`};
    }

    .summary-item__dek {
      ${I("typography.definitions.discovery.description-page")}
      display: ${({shouldHideDangerousDek:e})=>e?"none":"block"};
      margin: ${T(2)} 0 ${T(1)};
      color: ${k("colors.discovery.body.white.description")};
    }

    .summary-item__content {
      ${({hasLessBottomSpace:e})=>e?`padding-bottom: ${T(0)}`:""}
      ${({isInvertedTheme:e})=>e?`padding-bottom: ${T(2)};\n            padding-top: ${T(3)}`:""};
    }

    .summary-item__byline {
      margin-top: ${({hasTighterBylineSpacing:e})=>T(e?1:2)};

      ${l},
      ${s},
      ${d},
      ${m} {
        ${I("typography.definitions.globalEditorial.accreditation-core")};
        color: ${k("colors.discovery.body.light.accreditation")};
      }

      ${m}:link {
        color: ${k("colors.discovery.body.light.accreditation")};
      }
    }

    .summary-item__metadata-secondary {
      margin: ${T(2)} 0 0 0;
    }

    ${v("hasBorder",!1,N)};
  }
`,E=n(r).withConfig({displayName:"SummaryCollectionRowAd"})`
  padding-bottom: ${T(2)};

  ${B(f.md)} {
    border-bottom: 0;
  }
  ${v("isBorderSpaceDisabled",!0,N)};
`,P=n(u.ThreeUp).withConfig({displayName:"SummaryCollectionRowItems"})`
  .ad--trending {
    display: ${({showTrendingAd:e})=>e?"block":"none"};
  }

  ${v("showTrendingAd",!0,a`
      ${p}:last-of-type ${A} {
        display: none;
      }
    `)}

  padding-top: ${T(2)};
  padding-bottom: ${T(5)};

  ${w(`${y.md}px`)} {
    ${({hasNoBottomSpacingInMobile:e})=>e&&"padding-bottom: 0;"};
  }

  ${p} {
    grid-column: 1 / -1;
    /* crosshairs x axis */
    :nth-child(n) {
      @media (min-width: ${f.md}) and (max-width: ${y.lg}px) {
        position: relative;

        &::before {
          position: absolute;
          bottom: 0;
          background: ${({theme:e})=>k(e,"colors.discovery.body.white.border")};
          width: 100%;
          height: 1px;
          content: '';
        }
      }
    }

    ${({shouldRemoveLastItemBorder:e})=>e&&a`
        &:last-child ${g} {
          ${w(`${y.md}px`)} {
            border-bottom: none;
            padding-bottom: 0;
          }
        }
      `};
  }

  @media only screen and (min-width: ${y.md}px) and (max-width: ${y.lg}px) {
    padding-bottom: 0;
    ${p} {
      ${({columnAmount:e,hasFullWidth:o})=>1===e||o?"grid-column: 1 / -1":"grid-column: "+(4===e?"span 6":"span 4")}
    }
  }

  ${B(f.lg)} {
    padding-bottom: 0;

    ${p} {
      ${({columnAmount:e,hasFullWidth:o})=>1===e||o?"grid-column: 1 / -1":"grid-column: "+(4===e?"span 3":"span 4")}
    }
  }
`;e.exports={SummaryCollectionRowWrapper:x,SummaryCollectionRowSectionTitle:D,SummaryCollectionRowSectionTitleWrapper:H,SummaryCollectionRowItems:P,SummaryCollectionRowItem:A,SummaryCollectionRowAd:E}},3101:(e,o,t)=>{const{asVariation:i}=t(95545),a=t(71266);a.FourColumnsTighterBylineSpaceWithDek=i(a,"FourColumnsTighterBylineSpaceWithDek",{columnAmount:4},{shouldHideDangerousDek:!1,hasTighterBylineSpacing:!0,hasLessBottomSpace:!0,hasExtraRubricSpace:!0}),a.OneColumnWithFullWidth=i(a,"OneColumnWithFullWidth",{columnAmount:1,hasFullWidth:!0},{shouldHideDangerousDek:!1,hasTighterBylineSpacing:!0,hasLessBottomSpace:!0,hasExtraRubricSpace:!0}),e.exports=a},15995:(e,o,t)=>{const i=t(94184),a=t(45697),n=t(67294),{trackComponent:r}=t(40199),l=t(7279),s=t(98288),{TickerImage:d,TickerText:m,TickerHed:c,TickerLink:h,TickerWrapper:g,TickerLinkWrapper:p}=t(31828),{componentTracking:u}=t(28601),y=({btnStyle:e,buttonVariation:o,className:t,fullPageTheme:a,hasBorders:s,marginTopType:y,hasMinimalBottomMargin:S,hasSolidBorders:b,hasRoundedImage:T,hideTopBorder:k,image:I,imageMinWidth:B,index:v,isLink:w,isInvertedTheme:$,isSpecialTheme:C,typeTokenSet:R,link:f,shouldEnableBundleComponentAnalytics:x,target:H,trackingNamespace:D,text:N,variations:A,variationName:E})=>{n.useEffect((()=>{r("Ticker",E)}),[E]);const P=l[o],{imagePosition:W,layoutPlacement:L}=A,_=f?.text?.length>0,O=u.addDataSectionTitleAttribute(x,D||"ticker position",v),F=I?.segmentedSources.sm[0].width,M=I?.segmentedSources.sm[0].height;let V=!1,G=!1,U=L,j=W;F&&M&&"dense"!==L?M>F||M===F?(U="side-by-side",j="left"):G=!0:V=!0;const q=$||"inverted"===a,z=(K=d,function(e){return n.createElement(p,{href:f.href},n.createElement(K,{...e}))});var K;return n.createElement(g,{...O,className:i("ticker-wrapper",t),hasBorders:s,hideTopBorder:k,marginTopType:y,hasMinimalBottomMargin:S,isInverted:q,isSpecialTheme:C,hasSolidBorders:b,layoutPlacement:U,applyStyleForNoImage:V,applyStyleForLandscapeImg:G},I&&I.segmentedSources&&n.createElement(z,{...I,className:"ticker__image",marginTopType:y,hasRoundedImage:T,imagePosition:j,imageMinWidth:B,layoutPlacement:U,shouldHoldImageSpace:!0,applyStyleForNoImage:V}),n.createElement(m,{layoutPlacement:U,applyStyleForNoImage:V,applyStyleForLandscapeImg:G},N&&n.createElement(c,{"data-testid":"TickerText",dangerouslySetInnerHTML:{__html:N},isLink:w,isInverted:q,layoutPlacement:U,typeTokenSet:R,applyStyleForNoImage:V,applyStyleForLandscapeImg:G}),w&&_&&n.createElement(h,{className:"ticker__link",dangerouslySetInnerHTML:{__html:f.text},href:f.href,isInverted:q,layoutPlacement:U,typeTokenSet:R,applyStyleForNoImage:V,applyStyleForLandscapeImg:G}),!w&&_&&n.createElement(P,{btnStyle:e,href:f.href,inputKind:"link",label:f.text,target:H,isInverted:q,shouldEnableBundleComponentAnalytics:x,typeTokenSet:R,applyStyleForNoImage:V})))};y.propTypes={btnStyle:a.string,buttonVariation:a.string,className:a.string,fullPageTheme:a.oneOf(["standard","inverted"]),hasBorders:a.bool,hasMinimalBottomMargin:a.bool,hasRoundedImage:a.bool,hasSolidBorders:a.bool,hideTopBorder:a.bool,image:a.shape(s.propTypes),imageMinWidth:a.oneOf([48,56,64,72]),index:a.number,isInvertedTheme:a.bool,isLink:a.bool,isSpecialTheme:a.bool,link:a.shape({href:a.string,text:a.string}).isRequired,marginTopType:a.oneOf(["small","none","large"]),shouldEnableBundleComponentAnalytics:a.bool,target:a.string,text:a.string.isRequired,trackingNamespace:a.object,typeTokenSet:a.oneOf(["default","utility"]),variationName:a.string,variations:a.shape({imagePosition:a.oneOf(["left","right"]),layoutPlacement:a.oneOf(["side-by-side","text-below-mobile-only","dense"])})},y.defaultProps={btnStyle:"filled",buttonVariation:"Utility",fullPageTheme:"standard",hasBorders:!0,hasMinimalBottomMargin:!1,hasSolidBorders:!1,hideTopBorder:!1,imageMinWidth:72,isInvertedTheme:!1,isLink:!1,isSpecialTheme:!1,marginTopType:"small",variations:{imagePosition:"left",layoutPlacement:"text-below-mobile-only"}},y.displayName="Ticker",e.exports=y},81543:(e,o,t)=>{const{asConfiguredComponent:i}=t(36380),{asThemedComponent:a}=t(3517);e.exports=a(i(t(56606),"Ticker"))},56606:(e,o,t)=>{const{asVariation:i}=t(95545),a=t(15995);a.ImageLeft=i(a,"ImageLeft",{imagePosition:"left",layoutPlacement:"text-below-mobile-only"}),a.ImageRight=i(a,"ImageRight",{imagePosition:"right",layoutPlacement:"text-below-mobile-only"}),a.SideBySide=i(a,"SideBySide",{imagePosition:"left",layoutPlacement:"side-by-side"}),a.Utility=i(a,"Utility",{imagePosition:"left",layoutPlacement:"dense"},{typeTokenSet:"utility",hasBorders:!1,hasRoundedImage:!0,imageMinWidth:48,isLink:!0}),e.exports=a}}]);