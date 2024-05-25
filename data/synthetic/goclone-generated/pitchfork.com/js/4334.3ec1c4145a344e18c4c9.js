(globalThis.webpackChunkverso=globalThis.webpackChunkverso||[]).push([[4334],{32554:(e,o,t)=>{const n=t(94184),i=t(45697),a=t(67294),{useIntl:d}=t(5917),r=t(87962),{storyVideoPosition:l}=t(26544),s=t(83647),h=t(84076),c=t(98288),p=t(13134),{transformLegacySources:g}=t(8998),m=t(19206).Z,{ContentHeaderLeadAsset:u,ContentHeaderResponsiveAsset:b,ContentHeaderLeadAssetContent:C,ContentHeaderLeadAssetCaption:S,ContentHeaderLeadAssetContentMedia:H,ContentHeaderLedeLightboxButton:v,ContentHeaderLeadRailAnchor:y,ContentHeaderLeadContentFullWidth:w,ContentHeaderLeadContentCaptionCredit:L,ContentHeaderLeadAssetAwards:$}=t(6845),{useState:T,Fragment:f}=a,A="portrait",E=({awards:e,className:o,captionWidth:t,containerTheme:i,lede:c,mediaWidth:E,shouldRenderRailAnchor:I,showFullWidthLeadImage:k,socialIcons:x,hasLightboxButton:P,hasStaticPositionedAward:W,hasInvertedLedeBackground:B,hideLedeCaption:D,shouldAlignCenterWhenNoCaption:N})=>{const[R,M]=T((e=>{const o=e?.masterAspectRatio?.split(":");return e?.restrictCropping&&2===o?.length&&Number(o[0])/Number(o[1])<=1?A:"landscape"})(c)),{formatMessage:_}=d(),U=({width:e,height:o})=>{e/o<=1&&M(A)},O=g(c),F="cnevideo"===c.modelName,V="gallery"===c.modelName,G="clip"===c.modelName;let j=null;F&&c.cneVideoOverrides&&Object.keys(c.cneVideoOverrides).length&&(j={...c.cneVideoOverrides});const q=!D&&(c.caption&&c.caption.trim()||c.credit&&c.credit.trim()),z=N&&(!c.caption||""===c.caption),K=a.createElement(S,{dangerousCaptionText:c.caption,dangerousCredit:c.credit,mediaWidth:E,isLedeTextCenterForMobile:z}),Z=j?{shouldAutoplay:Boolean(!j.disableAutoplay),shouldMute:Boolean(j.muted),shouldPlayContinuously:Boolean(j.continuousPlay),isStickyType:Boolean(j.sticky),shouldDisableAds:Boolean(j.disableAds),shouldLoopVideo:Boolean(j.loopVideo)}:{shouldAutoplay:!0};return a.createElement(f,null,a.createElement(u,{className:n("lead-asset",o),mediaWidth:E,containerTheme:i,ledeContentType:c.contentType,ledeAssetOrientation:R,hasInvertedLedeBackground:B,"data-testid":"ContentHeaderLeadAsset"},a.createElement(C,null,a.createElement(H,{ledeContentType:c.contentType,showFullWidthLeadImage:k,mediaWidth:E,className:`lead-asset__content__${c.contentType}`},!F&&!V&&!G&&a.createElement(f,null,e&&!W&&a.createElement($,{awards:e,hasStaticPositionedAward:W}),a.createElement(b,{...O,onAssetLoaded:U,shouldRestrictCropping:c?.restrictCropping,masterAspectRatio:c?.masterAspectRatio,shouldHoldImageSpace:!0,mediaWidth:E,"data-testid":"assetMedia"})),F&&c.scriptEmbedUrl&&a.createElement(r,{...Z,animationClip:c.animationClip,categories:c.categories,isLive:c.isLive,scriptUrl:c.scriptEmbedUrl,shouldHaveTeaser:!0,title:c.title,videoEmbedPosition:l}),V&&a.createElement(s,{...c,showNoAdsFromParent:!0}),x&&a.createElement(p.Overlay,{links:x.links}),G&&a.createElement(b,{...O,onAssetLoaded:U,shouldRestrictCropping:c?.restrictCropping,masterAspectRatio:c?.masterAspectRatio,shouldHoldImageSpace:!0,mediaWidth:E,"data-testid":"assetMedia"}),P&&a.createElement(v,{onClickHandler:()=>{document.querySelector(".responsive-image--expandable").click()},ButtonIcon:()=>a.createElement(h,null),hasEnableIcon:!0,btnStyle:"text",iconPosition:"before",inputKind:"button",isStaticText:!0,label:_(m.showAllPhotos),shouldRenderCaption:q}),q&&"fullbleed"!==t&&K,e&&W&&a.createElement($,{awards:e,hasStaticPositionedAward:W}))),I&&a.createElement(y,{"data-testid":"ContentHeaderLeadRailAnchor"})),q&&"fullbleed"===t&&a.createElement(w,null,a.createElement(L,null,K)))};E.propTypes={awards:i.array,captionWidth:i.oneOf(["standard","fullbleed"]),className:i.string,containerTheme:i.oneOf(["standard","inverted","special"]),hasInvertedLedeBackground:i.bool,hasLightboxButton:i.bool,hasStaticPositionedAward:i.bool,hideLedeCaption:i.bool,lede:i.oneOfType([i.shape(c.propTypes),i.shape(r.propTypes)]).isRequired,mediaWidth:i.oneOf(["small","smallrule","grid","fullbleed"]),shouldAlignCenterWhenNoCaption:i.bool,shouldRenderRailAnchor:i.bool,showFullWidthLeadImage:i.bool,socialIcons:i.shape(p.propTypes)},E.defaultProps={captionWidth:"standard",hasStaticPositionedAward:!1,hideLedeCaption:!1,shouldAlignCenterWhenNoCaption:!1},e.exports=E,e.exports.transformLegacySources=g},19206:(e,o,t)=>{const n=t(5917);o.Z=(0,n.defineMessages)({showAllPhotos:{id:"ContentHeader.ShowAllPhotos",defaultMessage:"Show all Photos",description:"Call to action to view entire photo gallery"},readReviews:{id:"ContentHeader.ReadReviews",defaultMessage:"Read Reviews",description:"Call to action to read reviews"}})},24334:(e,o,t)=>{const n=t(94184),i=t(45697),a=t(67294),d=t(67924),r=t(41334),{googleAnalytics:l}=t(28601),{trackComponent:s}=t(40199),{SectionHeaderWrapper:h,SectionHeaderContainer:c,SectionHeaderHed:p,SectionHeaderSubhed:g,SectionHeaderSubhedClamp:m,SectionHeaderGrid:u,SectionHeaderLedeSection:b,SectionHeaderHedDivider:C,ChipWrapper:S}=t(8610),H="above",v="below",y=({chipLengthToCenterAlignInMobile:e,hasNoHorizontalScroll:o,hidePaddingBottom:t,className:i,contentAlign:y,customTitle:w,dangerousHed:L,fullPageTheme:$,dividerLength:T,hasBackgroundLightColor:f,hasInvertedDivider:A,hasInvertedTheme:E,hasMinimalVerticalPadding:I,hasSectionContainerWidth:k,hedTag:x,subHed:P,subHedMaxLines:W,subHedPosition:B,lede:D,ledeLogoBaseUrl:N,mobileDividerLength:R,shouldCenterAlignChipsInMobile:M,shouldEnableLede:_,shouldEnableSubNavigation:U,shouldHideBottomSpacing:O,shouldHideTopSpacing:F,shouldInvertDangerousDek:V,shouldIncreaseBottomSpacingDivider:G,shouldUseCollectionHeaderFont:j,shouldUseLedeAsLogo:q,shouldUseCustomTitle:z,showDivider:K,showSmallerSubHed:Z,showSubChannelHed:J,showTwolineSubHed:Q,variations:X,toggleChipsWithLink:Y,toggleChipRole:ee,type:oe})=>{a.useEffect((()=>{s("SectionHeader")}),[]);const{showSubHedToggleChips:te}=X,ne=W>0,ie=Y?.length===e;let ae=P?a.createElement(g,{hasSectionContainerWidth:k,className:"section-header__subhed","data-testid":"SectionHeaderSubhed",dangerouslySetInnerHTML:{__html:P},contentAlign:y,showSmallerSubHed:Z,showtwolineSubHed:Q,fullPageTheme:$,shouldInvertDangerousDek:V}):null;ae&&ne&&(ae=a.createElement(m,{lines:W,linesInExtraLargeDesktop:W,isCollapsible:!0},ae));const[de,re]=a.useState(Y);return a.useEffect((()=>{{const e=window?.location?.pathname;re(e)}}),[Y]),a.createElement(h,{className:n("section-header",i,{"inverted-section-header":E}),shouldEnableLede:_,fullPageTheme:$,hasBackgroundLightColor:f,shouldHideTopSpacing:F,shouldHideBottomSpacing:O},_&&D&&a.createElement("a",{href:N,"aria-label":"Lede Logo"},a.createElement(b,{lede:D,captionWidth:"standard",shouldUseLedeAsLogo:q,hideLedeCaption:!0})),(!q||!D)&&a.createElement(u,{contentAlign:y,hasSectionContainerWidth:k},a.createElement(c,{className:n("section-header__container",I&&"section-header__container--minimal-padding"),contentAlign:y,hasSectionContainerWidth:k,shouldHideTopSpacing:F,hidePaddingBottom:t},B===H&&ae,B===H&&K&&a.createElement(C,{contentAlign:y,subHedPosition:B,dividerLength:T,mobileDividerLength:R,hasInvertedDivider:A,shouldIncreaseBottomSpacingDivider:G,shouldHideTopSpacing:F}),a.createElement(p,{className:"section-header__hed","data-testid":"SectionHeaderHed",dangerouslySetInnerHTML:{__html:J?L:z&&w?w:L},fullPageTheme:$,as:x,showSubChannelHed:J,shouldUseCollectionHeaderFont:j}),B===v&&K&&a.createElement(C,{contentAlign:y,subHedPosition:B,dividerLength:T,mobileDividerLength:R,hasInvertedDivider:A,shouldIncreaseBottomSpacingDivider:G,shouldHideTopSpacing:F}),B===v&&ae,U&&te&&Y&&Y.length>0&&a.createElement(S,{hasSectionContainerWidth:k,shouldCenterAlignChipsInMobile:ie&&M},a.createElement(r,{contentAlign:"center",layout:"nowrap",hasNoHorizontalScroll:o},Y.map((e=>a.createElement(d,{analyticsDataAttribute:{},key:e.label,isChecked:e.url===de,onChange:()=>{return o=e.label,t=oe,void l.emitUniqueGoogleTrackingEvent("toggle-click",{clickText:o,clickType:t});var o,t},redirectUrl:e.url,role:ee},e.label))))))))};y.propTypes={chipLengthToCenterAlignInMobile:i.number,className:i.string,contentAlign:i.oneOf(["center","left"]),customTitle:i.string,dangerousHed:i.string.isRequired,dividerLength:i.number,fullPageTheme:i.oneOf(["inverted","standard"]),hasBackgroundLightColor:i.bool,hasInvertedDivider:i.bool,hasInvertedTheme:i.bool,hasMinimalVerticalPadding:i.bool,hasNoHorizontalScroll:i.bool,hasSectionContainerWidth:i.bool,hedTag:i.string,hidePaddingBottom:i.bool,lede:i.object,ledeLogoBaseUrl:i.string,mobileDividerLength:i.number,shouldCenterAlignChipsInMobile:i.bool,shouldEnableLede:i.bool,shouldEnableSubNavigation:i.bool,shouldHideBottomSpacing:i.bool,shouldHideTopSpacing:i.bool,shouldIncreaseBottomSpacingDivider:i.bool,shouldInvertDangerousDek:i.bool,shouldUseCollectionHeaderFont:i.bool,shouldUseCustomTitle:i.bool,shouldUseLedeAsLogo:i.bool,showDivider:i.bool,showSmallerSubHed:i.bool,showSubChannelHed:i.bool,showTwolineSubHed:i.bool,subHed:i.string,subHedMaxLines:i.number,subHedPosition:i.oneOf([v,H]),toggleChipRole:i.string,toggleChipsWithLink:i.array,type:i.string,variations:i.shape({showSubHedToggleChips:i.bool})},y.defaultProps={contentAlign:"center",dividerLength:12.5,fullPageTheme:"standard",hasBackgroundLightColor:!1,hasInvertedDivider:!1,hasInvertedTheme:!1,hasMinimalVerticalPadding:!1,hasNoHorizontalScroll:!0,hedTag:"h1",hidePaddingBottom:!1,ledeLogoBaseUrl:"",mobileDividerLength:12.5,shouldCenterAlignChipsInMobile:!1,shouldEnableLede:!1,shouldEnableSubNavigation:!0,shouldHideBottomSpacing:!1,shouldHideTopSpacing:!1,shouldIncreaseBottomSpacingDivider:!1,shouldInvertDangerousDek:!1,shouldUseCustomTitle:!1,shouldUseLedeAsLogo:!1,showDivider:!1,showSmallerSubHed:!1,showSubChannelHed:!1,subHedMaxLines:0,subHedPosition:v,toggleChipRole:"switch",variations:{showSubHedToggleChips:!1}},e.exports=y},8610:(e,o,t)=>{const{default:n}=t(51117),i=t(22068),{GridItem:a}=t(14134),d=t(48655),{BREAKPOINTS:r}=t(85326),{BaseText:l}=t(74327),{ListWrapper:s}=t(10719),h=t(32554),{calculateSpacing:c,getColorStyles:p,getColorToken:g,getTypographyStyles:m}=t(79720),{applyGridSpacing:u}=t(62470),{ResponsiveImageContainer:b}=t(7230),{ContentHeaderLeadContentFullWidth:C,ContentHeaderResponsiveAsset:S}=t(6845),H=n.header.withConfig({displayName:"SectionHeaderWrapper"})`
  && {
    ${({shouldHideTopSpacing:e})=>e&&"\n        margin-top: 0px;\n    "}
    ${({shouldHideBottomSpacing:e})=>e&&"\n        margin-bottom: 0px;\n    "}
  }

  ${u("padding")}

  display: grid;
  padding-bottom: ${c(5)};
  ${({theme:e,hasBackgroundLightColor:o})=>p(e,"background-color",o?"colors.background.light":"colors.discovery.lead.primary.background")};

  ${({shouldEnableLede:e})=>e&&`\n      grid-template-columns: 1fr;\n      ${C} {\n        grid-column: inherit;\n      }\n    `}

  ${({fullPageTheme:e,theme:o})=>"inverted"===e?`${p(o,"background","colors.consumption.lead.inverted.background")}`:""}
      ${({hasSectionColor:e,theme:o})=>e&&`${p(o,"background","colors.background.light")}`}
`,v=n.div.withConfig({displayName:"SectionHeaderContainer"})`
  ${({hasSectionContainerWidth:e})=>!e&&" max-width: 850px;"}
  padding: ${c(4)} 0;
  ${({hasSectionColor:e})=>e&&`padding: ${c(5)} 0 ${c(4)};`}
  text-align: ${({contentAlign:e})=>e};

  &.section-header__container--minimal-padding {
    padding: ${c(5)} 0 0;
  }

  @media (min-width: ${r.md}) {
    padding: ${c(5)} 0;
    ${({hasSectionColor:e})=>e&&`padding: ${c(5)} 0 ${c(4)};`}
  }

  && {
    ${({shouldHideTopSpacing:e})=>e&&"\n          padding-top: 0px;\n      "}
    ${({hidePaddingBottom:e})=>e&&"\n          padding-bottom: 0px;\n      "}
  }
`,y=n(h).withConfig({displayName:"SectionHeaderLedeSection"})`
  grid-column: 1;
  grid-row: 1;
  ${({theme:e})=>p(e,"background","colors.background.white")};

  ${({shouldUseLedeAsLogo:e})=>e&&"\n      .lead-asset__content {\n        padding: 32px 0;\n      }\n    "}

  .lead-asset__content__photo,
  ${b} {
    max-height: none;
  }

  ${S},
  ${b} {
    ${({shouldUseLedeAsLogo:e})=>e?`\n    width: 21em;\n    text-align: center;\n    margin: 0 auto;\n\n    @media (max-width: ${r.md}) {\n      width: 16em;\n    }\n    `:"\n    width: 100%;\n    "}
  }
`,w=n.span.withConfig({displayName:"SectionHeaderHedDivider"})`
  @media (min-width: ${r.md}) {
    margin-top: ${c(4)};
    margin-bottom: ${c(2)};
  }
  display: block;
  grid-column: 1 / -1;
  margin-top: ${c(2)};
  margin-right: auto;
  margin-bottom: ${({subHedPosition:e})=>"above"===e?c(2):0};
  margin-left: ${({contentAlign:e})=>"center"===e?"auto":0};
  border-bottom-width: ${c(.25,"px")};
  border-bottom-style: solid;
  border-bottom-color: ${g("colors.consumption.lead.standard.accent")};
  width: ${c(12.5,"px")};

  && {
    ${({hasInvertedDivider:e,dividerLength:o,mobileDividerLength:t})=>e&&`border-bottom-width: ${c(1.5,"px")};\n       border-bottom-style: solid;\n       border-bottom-color: white;\n       \n       @media (min-width: ${r.md}) {\n          width: ${c(o,"px")};\n        }\n\n       @media (max-width: ${r.md}) {\n          width: ${c(t,"px")};\n        }`}
    ${({shouldHideTopSpacing:e})=>e&&"\n          margin-top: 0px;\n      "}

    ${({shouldIncreaseBottomSpacingDivider:e})=>e&&"\n          margin-bottom: 48px;\n      "}
  }
`,L=n(l).withConfig({displayName:"SectionHeaderHed"})`
  ${({fullPageTheme:e,theme:o})=>p(o,"color","inverted"===e?"colors.consumption.lead.inverted.heading":"colors.discovery.lead.primary.hed")};

  ${({hasSectionColor:e,theme:o,showSubChannelHed:t})=>t?`\n        ${m(o,"typography.definitions.discovery.subhed-section-secondary")}\n      `:e?`\n        ${m(o,"typography.definitions.discovery.subhed-section-primary")}\n      `:""}
  ${({shouldUseCollectionHeaderFont:e,theme:o})=>e&&`\n  ${m(o,"typography.definitions.discovery.page-hed-subsection")}\n  `}
`;L.defaultProps={as:"h1",bottomSpacing:0,topSpacing:0,typeIdentity:"typography.definitions.discovery.page-hed-section"};const $=n(l).withConfig({displayName:"SectionHeaderSubhed"})`
  padding: ${({contentAlign:e})=>"center"===e?`${c(2)}  ${c(3)} 0 ${c(3)}`:`${c(2)}  ${c(3)} 0 0`};
  ${({hasSectionColor:e,showSmallerSubHed:o})=>(e||o)&&m("typography.definitions.consumptionEditorial.description-core")}
  ${({showtwolineSubHed:e})=>e&&m("typography.definitions.consumptionEditorial.display-medium")}
  @media (max-width: ${r.md}) {
    ${({hasSectionContainerWidth:e})=>e&&`\n     margin-left:${c(3)};\n     margin-right:${c(3)};\n     `}
  }
  ${({fullPageTheme:e,shouldInvertDangerousDek:o,theme:t})=>"inverted"===e&&o?`${p(t,"color","colors.consumption.lead.inverted.description")}`:""}
`;$.defaultProps={colorToken:"colors.discovery.lead.primary.description",typeIdentity:"typography.definitions.discovery.description-page"};const T=n(i).withConfig({displayName:"SectionHeaderSubhedClamp"})``,f=n(d.WithMargins).withConfig({displayName:"SectionHeaderGrid"})`
  ${a} {
    grid-column-end: -1;
    grid-column-start: 1;
    justify-self: ${({hasSectionContainerWidth:e,contentAlign:o})=>e?"auto":`${o}`};
  }
  @media (max-width: ${r.md}) {
    ${({hasSectionContainerWidth:e})=>e&&"&.grid {\n    --grid-margin: 0;\n  }"}
  }
`,A=n.div.withConfig({displayName:"ChipWrapper"})`
  margin: ${c(2)} 0 0 0;

  .list-item-wrapper:first-child {
    margin-left: initial;
  }

  .list-item-wrapper:last-child {
    margin-right: unset;
  }

  ${s} {
    a {
      padding-top: 0.7rem;
      padding-bottom: 0.7rem;
    }
    @media (min-width: ${r.md}) {
      flex-wrap: wrap;
      overflow-x: none;
      justify-content: center;
      padding: ${c(1)} ${c(3)};

      .list-item-wrapper {
        margin-bottom: ${c(1)};
      }
    }
    @media (max-width: ${r.md}) {
      ${({hasSectionContainerWidth:e})=>e?`\n        padding-left:${c(3)};\n        padding-right:${c(3)};\n        `:"width: 350px;\n            padding-left: 0;"}
      ${({shouldCenterAlignChipsInMobile:e})=>e&&"justify-content: center"};
      padding-top: 0.7rem;
      padding-bottom: 0.7rem;
    }
  }
`;e.exports={SectionHeaderWrapper:H,SectionHeaderContainer:v,SectionHeaderHed:L,SectionHeaderHedDivider:w,SectionHeaderSubhed:$,SectionHeaderSubhedClamp:T,SectionHeaderGrid:f,SectionHeaderLedeSection:y,ChipWrapper:A}}}]);