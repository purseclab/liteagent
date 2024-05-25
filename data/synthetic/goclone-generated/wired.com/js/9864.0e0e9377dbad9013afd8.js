(globalThis.webpackChunkverso=globalThis.webpackChunkverso||[]).push([[9864],{42813:(e,i,t)=>{const o=t(94184),n=t(45697),a=t(67294),{default:r}=t(45698),{trackComponent:d}=t(40199),{processLinks:s,processCeros:l,processTiktok:m,processSidebarHeadings:p}=t(54436),g=t(86982),c=t(85086),{BodyWrapper:$}=t(81717),h=new r({a:s,blockquote:({props:e})=>({type:g,props:e}),ceros:l,h2:p,tiktok:m,"inline-embed":c}),y=({body:e,className:i,children:t,shouldDisableMaxWidth:n,shouldEnableDataJourneyHook:r=!0,shouldEnableFullArticleInverted:s})=>{a.useEffect((()=>{d("Body")}),[]);const l={className:o("body",i),shouldDisableMaxWidth:n,shouldEnableFullArticleInverted:s};return r&&(l["data-journey-hook"]="client-content"),a.createElement($,{...l,"data-testid":"BodyWrapper"},t||h.convert(e))};y.propTypes={body:n.array,children:n.node,className:n.string,shouldDisableMaxWidth:n.bool,shouldEnableDataJourneyHook:n.bool,shouldEnableFullArticleInverted:n.bool},y.defaultProps={body:["div"],shouldDisableMaxWidth:!1},e.exports=y},94753:(e,i,t)=>{e.exports=t(42813)},42041:(e,i,t)=>{const{default:o,css:n}=t(51117),{BREAKPOINTS:a,ZINDEX_MAP:r}=t(85326),{applyGridSpacing:d,cssVariablesGrid:s}=t(62470),{calculateSpacing:l,minScreen:m,maxScreen:p,minMaxScreen:g,getColorToken:c,getTypographyStyles:$}=t(79720),h=t(7279),{universalGridCore:y}=t(61774),u=t(4131),{RowWrapper:b}=t(21920),f=t(48655),{GridItem:x}=t(14134),{SummaryRiverSection:v}=t(3183),{SummaryCollageOneGridWithMargin:k}=t(83695),{SectionTitleHed:w}=t(80577),{EmbedBody:C}=t(97893),{FeaturesRow:S}=t(43154),{TickerWrapper:T}=t(31828),{TopStoryWrapper:N}=t(50597),I=`\n  ${s()}\n  ${d("padding")}\n\n  margin: 0 auto;\n  width: 100%;\n  max-width: ${a.xxl};\n`,B=o(u).withConfig({displayName:"MultiPackageBaseRow"})`
  &:first-child,
  & ~ & {
    ${({hasMarginTopMultiPackageRow:e})=>e?"":"margin-top: 0;"}
  }

  ${({alignItem:e})=>e&&`\n    && {\n      text-align: ${e};\n    }\n  `}

  ${({hasRightAndLeftMargin:e})=>e?`\n        ${m(a.md)} {\n          padding: ${l(0)} ${l(8)};\n        }`:""}

  inline-embed[name='align-right'] {
    text-align: right;
  }

  inline-embed[name='align-center'] {
    text-align: center;
  }
`,_=o(h.Utility).withConfig({displayName:"MultiPackageRow"})`
  &&& {
    align-items: center;
    width: auto;
  }
`,P=o(B).withConfig({displayName:"MultiPackageRow"})`
  ${({hasNoTopMargin:e})=>e?"":`margin-top: ${l(7)};`}

  ${({hasLightBgForLinkBanner:e,hasPlpFilterableContainerLightBackgroundColor:i,theme:t,isInvertedTheme:o})=>e||i?`background-color: ${c(t,"colors.discovery.body.light.background")};`:o?`background-color: ${c(t,"colors.consumption.lead.inverted.background")};`:""}

  ${({hasMediumMargin:e,hasNoBottomMargin:i,hasReducedMargin:t,isNativeAd:o})=>e?`margin-bottom: ${l(4)};`:i||o&&t?"margin-bottom: 0;":t?`margin-bottom: ${l(2)};`:`margin-bottom: ${l(7)};`}

  ${({hasMarginBottomMultiPackageRow:e})=>e?`\n          ${m(a.lg)} {\n            margin-bottom: ${l(5)};\n          }\n          ${g(a.md,a.lg)} {\n            margin-bottom: ${l(4)};\n          }\n          ${g(0,a.md)} {\n            margin-bottom: ${l(3)};\n          }`:""}

  ${({hasNoTopBottomMarginOnMobile:e})=>e?`  ${g(0,a.md)} {\n            margin-top: 0;\n            margin-bottom: 0;\n          }`:""}

  ${({hasStickyLinkBanner:e})=>e?`\n        position: sticky;\n        top: 0px;\n        z-index: ${r.stickyLayer};\n      `:""}

  /* TODO: this should be a configuration for a layout
     Specificity is required due to star selector in homepage  */
  ${m(a.lg)} {
    ${b}.homepage__half-column-row + && {
      width: 50%;
      max-width: 800px;
      ${w} {
        ${$("typography.definitions.discovery.subhed-section-secondary")};
      }
    }
    .homepage__half-column-row + && > ${k} {
      padding-left: var(--grid-gap);
    }
    ${v} {
      margin: 0 auto;
      max-width: 1600px;
    }
  }
`,M=o(f.WithMargins).withConfig({displayName:"DiscoveryQuoteRow"})`
  ${({hasTopAndBottomBorderQuote:e,theme:i})=>e?`\n    border-top:1px solid ${c(i,"colors.discovery.body.white.divider")};\n\n    border-bottom:1px solid ${c(i,"colors.discovery.body.white.divider")};`:""}

  ${x} {
    grid-column: 1/-1;

    ${m(a.md)} {
      grid-column: 3/11;
    }
  }
`,W=n`
  &.puzzles-games-landing-page {
    .ticker-wrapper {
      margin-bottom: 0;
    }

    .ticker-view > div:nth-child(2) {
      margin-top: ${l(4)};
    }

    .summary-collage-six-puzzles-games .summary-item:first-child h3 {
      ${$("typography.definitions.discovery.description-core")};
      font-size: ${l(4)};
    }

    .verso-features {
      margin-bottom: ${l(4)};
    }

    > div:nth-child(3)
      .summary-collage-six-puzzles-games
      .summary-list--collection-list {
      ${p(a.lg)} {
        padding-top: 0;
      }
    }

    .summary-river-puzzles-games {
      h2 {
        font-size: 24px;
      }

      & > section {
        .summary-item:last-child {
          border-bottom: 0;
        }

        > div {
          margin-bottom: ${l(2)};

          > div:first-child {
            margin-bottom: 0;
          }
        }
      }

      .summary-item {
        padding-top: ${l(2)};
      }
    }

    .summary-item--is-dense .summary-item__asset-container {
      ${g(0,a.xl)} {
        display: block;
      }

      ${m(a.xl)} {
        float: none;
        margin-left: 0;
      }
    }

    .summary-list--collection-list {
      ${g(0,a.lg)} {
        border-top: 0;
        padding-top: 0;
      }
    }

    .summary-list__items .summary-item:not(:first-child) {
      margin-bottom: 0;
      padding-bottom: ${l(2)};
    }

    .summary-list__items .summary-item:first-child {
      ${g(0,a.lg)} {
        padding-bottom: ${l(2)};
      }

      ${m(a.lg)} {
        padding-bottom: 0;
      }
    }

    .summary-collage-six-puzzles-games .summary-item h3 {
      ${$("typography.definitions.discovery.hed-core-secondary")};
    }

    .summary-collage-six-puzzles-games h2,
    .summary-collection-grid h2 {
      ${$("typography.definitions.discovery.subhed-section-primary")};
    }

    .verso-embed-row inline-embed h1 {
      margin: 0;
      font-size: ${l(5.5)};
    }

    .verso-embed-row {
      margin: ${l(4)} 0;
    }

    ${C} {
      max-width: initial;
    }

    .verso-features h2 {
      font-size: 24px;
    }

    .summary-collage-six-puzzles-games h2 {
      font-size: 20px;
    }

    .summary-item__dek > a {
      ${$("typography.definitions.foundation.link-primary")};
      display: block;
      padding-top: ${l(2.5)};
      text-decoration: none;
      color: ${c("colors.interactive.base.brand-primary")};
    }

    .summary-item__dek > a:hover {
      text-decoration: underline;
    }
  }
`,E=o.div.withConfig({displayName:"MultiPackageContainer"})`
  ${({showFooterAdPadding:e})=>e&&`padding-bottom: ${l(10,"px")};`}

  ${({customClass:e})=>e&&"puzzles-games-landing-page"===e&&W}
  ${({hasMarginBottomMultiPackageRow:e})=>e?"\n            .verso-features {\n              && {\n                margin-bottom: 0;\n              }\n            }\n          ":""}

  ${({hasEvenSpacingMultiPackageRow:e})=>e&&n`
      > ${P}, > .ad-container {
        margin-top: ${l(6)};
        margin-bottom: 0;
        ${m(a.md)} {
          margin-top: ${l(7)};
          margin-bottom: 0;
        }

        :last-child {
          margin-bottom: ${l(6)};
          ${m(a.md)} {
            margin-bottom: ${l(7)};
          }
        }
      }

      > ${P} {
        :first-child {
          margin-top: 0;
        }

        :empty {
          margin-top: 0;
          margin-bottom: 0;
        }
        > ${S} {
          margin-bottom: 0;
        }
      }

      > ${N} + .journey-unit__container,
      > .ticker-view {
        + * {
          margin-top: 0;
        }
        > ${b}, ${T} {
          margin-top: 0;
          margin-bottom: 0;
        }
      }
    `}
`,L=o.div.withConfig({displayName:"SectionJumpLinksWrapper"})`
  ${({theme:e})=>(e=>`\n    background: ${c(e,"colors.consumption.body.inverted.display-texture")};\n    ${m(a.md)} {\n      width: ${a.md};\n      padding: ${l(3)} ${l(9)} ${l(5)} ${l(9)};\n    }\n    padding: ${l(2)} ${l(5)} ${l(3.5)} ${l(5)};\n    margin: auto;\n    div {\n      div {\n        h1 {\n          text-align: center;\n        }\n        div {\n          a {\n            font-family: Konnect, helvetica, sans-serif;\n            font-style: normal;\n            line-height: ${l(2.4,"rem")};\n            font-size: ${l(2)};\n            &:not(.button):link,\n            &:not(.button):visited {\n              color: rgb(0, 0, 0);\n            }\n          }\n          display: grid;\n          ${m(a.md)} {\n            grid-template-columns: 1fr 1fr 1fr;\n            grid-row-gap: ${l(1.5)};\n          }\n          grid-template-columns: 1fr 1fr;\n          grid-row-gap: ${l(1)};\n        }\n      }\n    }\n  }\n  `)(e)}
`,z=o(P).withConfig({displayName:"MultiPackageReadMore"})`
  display: flex;
  justify-content: center;
`,D=o.div.withConfig({displayName:"PromoBoxWrapper"})`
  ${I}
`,R=o.div.withConfig({displayName:"EventsListWrapper"})`
  ${s()}

  margin: 0 auto;
  width: 100%;
  max-width: ${a.xxl};

  ${m(a.lg)} {
    padding-right: var(--grid-margin);
    padding-left: var(--grid-margin);
  }
`,F=o.div.withConfig({displayName:"PromoBoxWrapper"})`
  ${I}
`,O=o.div.withConfig({displayName:"NewsletterWrapper"})`
  ${I}

  padding-top: ${l(6)};
  padding-bottom: ${l(6)};

  ${m(a.md)} {
    padding-top: ${l(9)};
    padding-bottom: ${l(9)};
  }
`,A=o.div.withConfig({displayName:"CMUnitWrapper"})`
  ${I}

  ${m(a.lg)} {
    padding-right: var(--grid-margin);
    padding-left: var(--grid-margin);
  }
`,H=o.div.withConfig({displayName:"SubTopicDiscoveryWrapper"})`
  ${y(!0)}
  ${d("padding")}

  margin: 0 auto;
  width: 100%;
  max-width: ${a.xxl};

  ${m(a.lg)} {
    padding-right: var(--grid-margin);
    padding-left: var(--grid-margin);
  }
`,U=o.div.withConfig({displayName:"TickerWrapper"})`
  ${({isInvertedTheme:e})=>e?`\n        ${s()}\n        ${d("padding",!0)}`:`${I}`}
`,G=o("div").withConfig({displayName:"MultipackageNoItemsBlock"})`
  ${s()}
  ${d("padding")}
  margin: 0 auto;
  margin-bottom: ${l(4)};
  width: 100%;
  max-width: ${a.xxl};
  color: white;
  font-family: 'LabGrotesque';
  ${({hasRule:e,theme:i})=>e?`\n        &::before {\n          border-top: 1px solid ${c(i,"colors.discovery.body.white.divider")};\n          content: '';\n          grid-column: 1/-1;\n          margin-bottom: ${l(4)};\n          display: block;\n        }\n      `:""}

  h3 {
    margin: 0 auto;
    width: fit-content;
    ${$("typography.definitions.consumptionEditorial.subhed-break-secondary")}
  }

  p {
    font-family: Proxima Nova;
    font-size: 12px;
  }
`,j=o.div.withConfig({displayName:"MultiPackageBodyWrapperGrid"})`
  ${y()}
  ${d("padding")}
`;e.exports={CMUnitWrapper:A,DiscoveryQuoteRow:M,EventsListWrapper:R,MultiPackageContainer:E,MultiPackageRow:P,MultiPackageReadMore:z,NewsFeedWrapper:F,NewsletterWrapper:O,PromoBoxWrapper:D,SubTopicDiscoveryWrapper:H,TickerWrapper:U,MultipackageNoItemsBlock:G,MultiPackageBodyWrapperGrid:j,SectionJumpLinksWrapper:L,UtilityButton:_}},51901:(e,i,t)=>{const{default:o}=t(51117),{BaseWrap:n}=t(74327),{injectStyles:a}=t(99315),r=t(32605),{contributorIconStyles:d}=t(91657),{ActionBarWrapper:s}=t(74655),{calculateSpacing:l}=t(79720),{ResponsiveCartoonCaption:m,ResponsiveCartoonCredit:p}=t(94007),g=o(n).withConfig({displayName:"SmartItemAssetContainer"})`
  ${({styleSettings:e})=>e&&a("styleSettings",{styleSettings:e},r)}

  ${s} {
    position: absolute;
    right: ${l(.75)};
    bottom: ${l(.75)};
    z-index: 1;

    ${({isContributor:e})=>e&&`\n     right: ${l(-.75)};\n     bottom: 0; \n     &::before {\n      border-radius: 50%;\n     }\n    `}
  }

  .responsive-asset {
    ${({isContributor:e})=>e&&d};
  }

  .responsive-asset,
  .responsive-clip {
    height: 100%;
  }

  .responsive-clip {
    display: block;
  }

  .responsive-cartoon {
    height: 100%;
    ${m}, ${p} {
      display: none;
    }
  }
`;e.exports={SmartItemAssetContainer:g}},91657:(e,i,t)=>{const{css:o}=t(51117),{getColorStyles:n,calculateSpacing:a}=t(79720),{AspectRatioContainer:r}=t(71711),d=o`
  width: ${a(8)};
  height: ${a(8)};
`,s=o`
  width: ${a(14)};
  height: ${a(10.5)};
`,l=o`
  ${d}
  overflow: visible;

  ${r} {
    position: relative;
  }

  .aspect-ratio--overlay-container {
    overflow: visible;
  }

  img {
    ${({theme:e})=>n(e,"background-color","colors.discovery.lead.secondary.background")};
    border-radius: 50%;
    overflow: hidden;
    vertical-align: top;
  }
`;e.exports={iconDimensions:d,denseDimensions:s,contributorIconStyles:l}},32605:(e,i,t)=>{const{css:o}=t(51117),{getColorToken:n}=t(79720);e.exports=(e,i={})=>o`
  position: relative;
  text-align: center;

  picture {
    height: 100%;
  }

  img {
    border: ${({theme:e})=>i.showOutline?`1px solid ${n(e,"colors.discovery.body.white.border")}`:"none"};
    height: 100%;
  }

  ${({insetType:e})=>i.inset&&(({insetType:e})=>"focus"===e?o`
        margin: var(--smart-item-asset-v-inset) var(--smart-item-asset-h-inset);
      `:o`
        padding: 0 var(--smart-item-asset-h-inset);
      `)({insetType:e})}
`},83797:(e,i,t)=>{const{default:o}=t(51117),{SmartItemBylines:n,SmartItemDek:a,SmartItemHed:r,SmartItemPublishedDate:d,SmartItemRubric:s,SmartItemHedLink:l,BoldAsByline:m}=t(90191),p=o.div.withConfig({displayName:"TextContainer"})`
  text-align: center;
`,g=o.div.withConfig({displayName:"TextWrapper"})``,c=o(n).withConfig({displayName:"FocusUnitBylines"})``;c.defaultProps={typeIdentity:"typography.definitions.globalEditorial.accreditation-feature"};const $=o(a).withConfig({displayName:"FocusUnitDek"})``;$.defaultProps={typeIdentity:"typography.definitions.discovery.description-feature"};const h=o(r).withConfig({displayName:"FocusUnitHed"})``,y=o.div.withConfig({displayName:"AdditionalContentWrapper"})`
  position: relative;
  z-index: 1;

  ul {
    & > li {
      ${m}
    }
  }
`;e.exports={AdditionalContentWrapper:y,TextContainer:p,TextWrapper:g,FocusUnitHed:h,FocusUnitDek:$,FocusUnitBylines:c,FocusUnitRubric:s,FocusUnitHedLink:l,FocusUnitPublishedDate:d}},90191:(e,i,t)=>{const{default:o,css:n}=t(51117),{BaseText:a,BaseLink:r}=t(74327),{BylinePreamble:d,BylineLink:s,BylineName:l}=t(72369),{getColorStyles:m,getTypographyStyles:p,minScreen:g}=t(79720),{ZINDEX_MAP:c}=t(85326),{minThresholds:$}=t(28657),h=n`
  ${({invertedColorToken:e,theme:i})=>["inverted","transparent"].includes(i.palette)&&e&&m("color",e)};
`,y=n`
  & > b,
  & > strong {
    font-size: inherit; /* inherits parent font size and sets 1em to refer parent font size */
    ${g(`${$.lg}px`)} {
      font-size: inherit; /* inherits parent font size and sets 1em to refer parent font size */
    }
  }

  & > b,
  & > strong {
    ${p("typography.definitions.globalEditorial.accreditation-feature")};
    font-size: calc(1em - 1px); /* subtracts 1px from parent font size */
    font-weight: inherit;
    ${g(`${$.lg}px`)} {
      font-size: calc(1em - 1px);
    }
  }
`,u=o(a).withConfig({displayName:"SmartItemBaseText"})`
  ${({colorToken:e})=>m("color",e)};
  ${({typeIdentity:e})=>p(e)};
  ${h};
`,b=o(u).withConfig({displayName:"SmartItemHed"})`
  position: relative;
  z-index: ${c.content};

  &:hover {
    text-decoration: underline;
  }
`;b.defaultProps={as:"h3",colorToken:"colors.discovery.body.white.heading",invertedColorToken:"colors.discovery.body.black.heading",typeIdentity:"typography.definitions.discovery.hed-core-primary"};const f=o(u).withConfig({displayName:"SmartItemDek"})`
  ${y}
`;f.defaultProps={colorToken:"colors.discovery.body.white.description",invertedColorToken:"colors.discovery.body.black.description",typeIdentity:"typography.definitions.discovery.description-core"};const x=o(u).withConfig({displayName:"SmartItemRubric"})``;x.defaultProps={colorToken:"colors.discovery.body.white.context-signature",invertedColorToken:"colors.discovery.body.black.context-signature",typeIdentity:"typography.definitions.globalEditorial.context-primary"};const v=o(u).withConfig({displayName:"SmartItemBylines"})`
  p,
  ${d}, ${s}, ${l} {
    margin: 0;
    text-align: inherit;
    ${({colorToken:e})=>m("color",e)};
    ${({typeIdentity:e})=>p(e)};
    ${h};
  }
`;v.defaultProps={colorToken:"colors.discovery.body.white.accreditation",invertedColorToken:"colors.discovery.body.black.accreditation",typeIdentity:"typography.definitions.globalEditorial.accreditation-core"};const k=o(u).withConfig({displayName:"SmartItemPublishedDate"})``;k.defaultProps={colorToken:"colors.discovery.body.white.context-tertiary",invertedColorToken:"colors.discovery.body.black.context-tertiary",typeIdentity:"typography.definitions.globalEditorial.context-tertiary"};const w=o(u).withConfig({displayName:"SmartItemHedLink"})`
  display: block;
  text-decoration: none;

  &:hover {
    text-decoration: none;
  }

  ${({image:e})=>(!e||"clip"!==e?.contentType)&&n`
        &::after {
          position: absolute;
          z-index: 1;
          content: '';
          inset: 0;
        }
      `}
`;w.defaultProps={as:"a",colorToken:"colors.discovery.body.white.heading",invertedColorToken:"colors.discovery.body.black.heading"};const C=o(r).withConfig({displayName:"SmartItemCTA"})`
  &::after {
    content: ' »';
  }

  ${({image:e})=>(!e||"clip"!==e?.contentType)&&n`
        &::before {
          position: absolute;
          content: '';
          inset: 0;
        }
      `}
`;C.defaultProps={as:"a",colorToken:"colors.interactive.base.black",hasUnderline:!1,typeIdentity:"typography.definitions.utility.button-utility"},e.exports={SmartItemBylines:v,SmartItemHedLink:w,SmartItemHed:b,SmartItemDek:f,SmartItemRubric:x,SmartItemPublishedDate:k,SmartItemBaseText:u,SmartItemCTA:C,BoldAsByline:y}},99315:(e,i,t)=>{const{css:o}=t(51117),{minScreen:n,minMaxScreen:a}=t(79720),{minThresholds:r,maxThresholds:d}=t(28657),s=new Map([["layout",({layout:e,styleSettings:i=[]},t)=>{const[s,l,m]=e,[p,g,c]=i;if(s&&!l&&!m)return t[s]("mobile",p);const $=o`
    ${a(0,`${d.md}px`)} {
      ${t[s]("mobile",p)}
    }
  `,h=o`
    ${a(`${r.lg}px`,`${d.lg}px`)} {
      ${t[l]("tablet",g)}
    }
  `,y=o`
    ${n(`${r.xl}px`)} {
      ${t[m]("desktop",c)}
    }
  `,u=o`
    ${a(0,`${d.lg}px`)} {
      ${t[s]("mobile",p)}
    }
  `,b=o`
    ${n(`${r.lg}px`)} {
      ${t[l]("tablet",g)}
    }
  `;return s!==l||g?l!==m||c?o`
    ${$}
    ${h}
    ${y}
  `:o`
      ${$}
      ${b}
    `:o`
      ${u}
      ${y}
    `}],["styleSettings",({styleSettings:e=[]},i)=>{const[t,s,l]=e;if(t&&!s&&!l)return i("mobile",t);const m=o`
    ${a(0,`${d.md}px`)} {
      ${i("mobile",t)}
    }
  `,p=o`
    ${a(`${r.lg}px`,`${d.lg}px`)} {
      ${i("tablet",s)}
    }
  `,g=o`
    ${n(`${r.xl}px`)} {
      ${i("desktop",l)}
    }
  `,c=o`
    ${n(`${r.lg}px`)} {
      ${i("tablet",s)}
    }
  `,$=o`
    ${a(0,`${d.lg}px`)} {
      ${i("mobile",t)}
    }
  `;return t&&s&&!l?o`
      ${m}
      ${c}
    `:t&&l&&!s?o`
      ${$}
      ${g}
    `:o`
    ${m}
    ${p}
    ${g}
  `}]]);e.exports={injectStyles:function(e,i,t){return s.get(e)(i,t)},applyStyleExtensions:e=>(i,t,n)=>({theme:a})=>{const{componentStylePools:r}=a;return r&&r[e]?r[e].slice().reverse().map((e=>{if(e[i])return e[i](n,t)})).filter(Boolean).reduce(((e,i)=>o`
            ${e}
            ${i}
          `),""):""}}},83695:(e,i,t)=>{const{default:o,css:n}=t(51117),{SectionTitleLinkHTML:a,SectionTitleLinkWrapper:r}=t(80577),{BREAKPOINTS:d}=t(85326),{maxThresholds:s}=t(28657),{applyGridSpacing:l,cssVariablesGrid:m}=t(62470),{RubricLink:p}=t(7320),{SectionTitleRoot:g,SectionTitleHed:c}=t(80577),{calculateSpacing:$,maxScreen:h,minScreen:y,minMaxScreen:u,getTypographyStyles:b,getColorToken:f,getColorStyles:x}=t(79720),{BaseLink:v}=t(74327),{SocialIconsList:k}=t(96860),{SpanWrapper:w}=t(89676),{ResponsiveCartoonCaption:C}=t(94007),{StickyBoxWrapper:S}=t(29659),{SummaryItemBylinePublishDate:T}=t(44621),{BylinePreamble:N,BylineName:I}=t(72369),{SummaryItemWrapper:B}=t(88269),{SummaryDekDefault:_}=t(96567),P=o.div.withConfig({displayName:"SummaryCollageOneAside"})`
  display: none;
  grid-row: 1 / -1;
  justify-self: end;

  ${S} {
    top: ${$(10)};
  }

  ${u(d.md,`${s.lg}px`)} {
    display: block;
    grid-column: 7 / -1;
  }

  ${y(d.lg)} {
    display: block;
    grid-column: 9 / -1;
  }
`,M=o.div.withConfig({displayName:"SummaryCollageOneTitle"})`
  grid-column: 1 / -1;

  ${g} {
    > h2 {
      color: ${({customizedSectionTitleColorToken:e})=>e&&f(e)};
    }
  }
  ${({isSingleFeature:e})=>!e&&`\n      margin-bottom: ${$(2)};\n\n      ${y(d.md)} {\n        margin-bottom: ${$(1)};\n      }\n\n      ${y(d.lg)} {\n        margin-bottom: ${$(0)};\n      }\n    `}
`,W=o.div.withConfig({displayName:"SummaryCollageOneCtaIcon"})`
  border-radius: ${$(1)};
  background-color: ${({theme:e})=>f(e,"colors.discovery.lead.secondary.background")};
  background-image: ${({icon:e})=>`url('${e}')`};
  width: ${$(6)};
  height: ${$(6)};

  ${y(d.lg)} {
    margin-right: ${$(2)};
  }

  ${h(`${s.lg}px`)} {
    margin-bottom: ${$(2)};
  }
`,E=o(v).withConfig({displayName:"SummaryCollageOneAnchorLink"})`
  ${b("typography.definitions.foundation.link-primary")}
  display: inline-block;
  margin-bottom: ${$(2)};
  vertical-align: top;

  ${y(d.lg)} {
    margin-bottom: ${({showCtaIcon:e})=>e?0:$(4)};
  }
`,L=o.div.withConfig({displayName:"SummaryCollageOneCtaLink"})`
  grid-column: 1 / -1;
  text-align: center;

  span {
    display: block;
    width: 100%;
    text-align: center;
  }

  ${({showCtaIcon:e})=>e&&`\n      display: flex;\n      flex-direction: column;\n      align-items: center;\n      justify-content: center;\n      \n      ${y(d.lg)} {\n        flex-direction: row;\n      }\n    `}
`;E.defaultProps={colorSecondaryLinkToken:"colors.interactive.base.dark",colorStaticLinkToken:"colors.interactive.base.brand-primary",linkStyle:"global"};const z=n`
  ${m()}
  ${l("padding")}

  display: grid;
  grid-template-columns: repeat(4, 1fr);
  column-gap: var(--grid-gap);
  margin: 0 auto;
  width: 100%;
  max-width: ${d.xxl};
  row-gap: var(--grid-gap);

  .summary-item--layout-placement-text-below {
    &.summary-item--text-align-left,
    &.summary-item--text-align-center {
      .summary-item__hed {
        ${b("typography.definitions.discovery.hed-break-out")};
      }

      .summary-item__dek {
        ${b("typography.definitions.discovery.description-feature")};
      }
    }
  }

  ${({theme:e,shouldUseHedFeatureToken:i})=>i&&`\n      .summary-item .summary-item__hed {\n        ${b(e,"typography.definitions.discovery.hed-feature")};\n      }\n    `};

  .summary-item__hed-link {
    &::after {
      border-bottom: 1px solid
        ${f("colors.discovery.body.white.accent")};
    }
  }

  .summary-item__content:empty {
    display: none;
  }

  ${k} {
    justify-content: center;
  }

  ${y(d.md)} {
    grid-template-columns: repeat(12, 1fr);
  }
`,D=o.div.withConfig({displayName:"SummaryCollageOneItemComponent"})`
  grid-column: 1 / -1;

  &&& {
    border-bottom: 0;

    .summary-item__content {
      margin: 0;
      @media (min-width: 0) and (max-width: ${d.lg}) {
        margin: 0;
      }
      ${({customizedBylineColorToken:e})=>e&&n`
          ${I}, ${N} {
            color: ${f(e)};
          }
        `}
      ${({customizedPublishDateColorToken:e})=>e&&n`
          ${T} {
            color: ${f(e)};
          }
        `}
    }
    @media (min-width: 0) and (max-width: ${d.md}) {
      padding-bottom: 0;
    }

    ${({hasEnhancedDailyCartoon:e})=>e&&`\n        ${y(d.md)} {\n          padding-bottom: 0;\n        }\n      `};
  }
`,R=n`
  &&& {
    grid-gap: ${$(4)};
    grid-template-rows: auto 1fr auto;
    height: 100%;
  }

  ${D} {
    display: grid;
    align-items: center;
  }

  ${w}.summary-item__image {
    .summary-item__image {
      display: grid;
      justify-items: center;
      ${({hasEnhancedDailyCartoon:e})=>e&&`\n          ${y(d.lg)} {\n            gap: 0;\n            .responsive-cartoon__image-link {\n              margin-bottom: ${$(3)};\n            }\n\n            ${C} {\n              margin-bottom: ${$(1)};\n            }\n          }\n        `}

      picture {
        max-width: ${$(37.5)};

        ${y(d.lg)} {
          max-width: ${({hasEnhancedDailyCartoon:e})=>$(e?62.5:50)};
        }

        ${h(`${s.md}px`)} {
          max-width: ${({hasEnhancedDailyCartoon:e})=>$(e?68.75:50)};
        }
      }
    }

    .responsive-cartoon__caption {
      margin-top: 0;
      ${y(d.lg)} {
        margin-top: ${({hasEnhancedDailyCartoon:e})=>e?0:$(2)};
        width: 85%;
      }
    }
  }
`,F=n`
  ${u(0,d.lg)} {
    .summary-item__asset-container {
      ${l("margin",!0)};
    }
  }
`,O=n`
  &&& {
    grid-template-rows: unset;
    background-color: ${f("colors.discovery.body.dark.background")};
    max-width: ${d.xxl};

    ${u(d.sm,d.md)} {
      column-gap: ${$(9)};
      margin: ${$(0)};
      padding: ${$(0)};
    }
    ${y(d.md)} {
      column-gap: ${$(3)};
      margin: ${$(0)};
      padding: ${$(5)} ${$(3)};
    }
    ${y(d.lg)} {
      margin: ${$(0)};
      padding: ${$(7)} ${$(6)};
    }
    ${y(d.xl)} {
      column-gap: 2rem;
      margin: ${$(0)};
      padding: ${$(10)} ${$(8)};
    }
    ${y(d.xxl)} {
      column-gap: 2rem;
      margin: auto;
      padding: ${$(10)} ${$(8)};
    }
  }
  ${p} {
    color: ${f("colors.discovery.body.dark.context-signature")};
  }

  .summary-item__rubric {
    color: ${f("colors.discovery.body.dark.context-signature")};
  }

  .summary-item__dek {
    color: ${f("colors.discovery.body.dark.description")};
  }

  .summary-item__hed--hed-core-primary {
    ${b("typography.definitions.discovery.hed-core-primary")}
    color: ${f("colors.discovery.body.dark.heading")};
  }

  .summary-item__hed {
    color: ${f("colors.discovery.body.dark.heading")};
  }

  .summary-item--dark-background-right {
    ${y(d.md)} {
      grid-column: 2 / -2;
      margin: ${$(0)} ${$(-3)};
    }
    ${y(d.lg)} {
      grid-column: 2 / -2;
      margin: ${$(0)} ${$(-3)};
      padding: ${$(0)};
    }
    ${y(d.xl)} {
      grid-column: 2 / -2;
      margin: ${$(0)} ${$(-4)};
      padding: ${$(0)};
    }
    ${y(d.xxl)} {
      grid-column: 2 / -2;
      margin: ${$(0)};
      padding: ${$(0)};
    }

    .summary-item__asset-container {
      ${y(d.md)} {
        margin-left: ${$(-3)};
      }
      ${y(d.xl)} {
        margin-left: ${$(0)};
      }
    }
  }

  .summary-item__content {
    margin: ${$(0)};
    ${y(d.md)} {
      padding-right: ${$(3)};
    }
    ${y(d.lg)} {
      padding-right: ${$(5)};
    }
    ${y(d.xl)} {
      padding-right: ${$(3)};
    }
    ${y(d.xxl)} {
      padding-right: ${$(6)};
    }
  }
`,A=o.div.withConfig({displayName:"SummaryCollageOneGridWithMargin"})`
  ${z}
  ${({isSingleFeature:e})=>e&&R}

  ${({hasFullWidthImage:e})=>e&&F}
  
  ${({isFullBleedDarkBackground:e})=>e&&O}

  background-color: ${({customNativeBackgroundColor:e})=>e?f(e):""};

  ${({hasPaddingOnContent:e})=>e&&n`
      ${B} {
        padding-bottom: 0;
      }
    `}

  padding-top: ${({hasPaddingOnContent:e})=>e?"16px":0};

  padding-bottom: ${({hasPaddingOnContent:e})=>e?"16px":0};

  ${({hasEnhancedDailyCartoon:e,theme:i})=>e&&n`
      ${u(d.md,`${s.lg}px`)} {
        ${M}, ${D}, ${L} {
          grid-column: 1 / 7;
        }
      }

      ${h(`${s.lg}px`)} {
        &&& {
          gap: ${$(3)};
        }
      }

      ${y(d.lg)} {
        &&& {
          grid-row-gap: 0;
        }

        ${L} {
          margin-top: ${$(4)};
        }

        ${M}, ${D}, ${L} {
          grid-column: 1 / 9;
        }
      }

      ${g} {
        display: flex;
        justify-content: center;
        margin-bottom: ${$(3)};

        ${c} {
          ${b(i,"typography.definitions.discovery.subhed-section-primary")};
        }
      }
    `}

  ${({showCartoonLink:e})=>e&&n`
      ${h(`${s.lg}px`)} {
        &&& {
          grid-row-gap: 0;
        }
      }
    `}
      ${_} {
    color: ${({customizedSectionDekColorToken:e})=>e&&f(e)};
    ${({customizedSectionDekTypeToken:e})=>e&&b(e)};
  }

  ${({customizedBackgroundColorToken:e,hasRoundedCorners:i})=>(e||i)&&n`
      ${B} {
        border-radius: ${({hasRoundedCorners:e})=>e?"20px":""};
        background-color: ${({customizedBackgroundColorToken:e})=>e?f(e):""};
        padding-bottom: 0;

        .aspect-ratio--overlay-container {
          img {
            border-radius: 0;
          }
          ${y(d.sm)} {
            border-top-left-radius: ${({hasRoundedCorners:e})=>e?"20px":""};
            border-top-right-radius: ${({hasRoundedCorners:e})=>e?"20px":""};
          }
          ${y(d.md)} {
            border-top-left-radius: ${({hasRoundedCorners:e})=>e?"20px":""};
            border-top-right-radius: ${({hasRoundedCorners:e})=>e?"0px":""};
            border-bottom-left-radius: ${({hasRoundedCorners:e})=>e?"20px":""};
          }
        }
      }

      .summary-item__content {
        ${h(d.md)} {
          padding-top: ${$(4)};
          padding-right: ${$(3)};
          padding-bottom: ${$(7)};
          padding-left: ${$(3)};
        }
      }
    `}
`,H=o.div.withConfig({displayName:"SummaryCollageOneIsFullBleed"})`
  ${({isFullBleedDarkBackground:e})=>e&&n`
      background-color: ${f("colors.discovery.body.dark.background")};
      max-width: 100%;
    `}
`,U=o(r).withConfig({displayName:"SummaryCollageOneDangerousDek"})`
  display: flex;
  justify-content: center;
  margin-top: ${$(4)};
  padding-left: 0;
  ${({theme:e})=>x(e,"color","colors.interactive.base.black")};

  ${h(`${s.md}px`)} {
    grid-column: 1 / -1;
  }

  ${u(d.md,`${s.lg}px`)} {
    grid-column: 1 / 7;
  }

  ${y(d.lg)} {
    grid-column: 1 / 9;
  }
`;e.exports={SummaryCollageOneTitle:M,SummaryCollageOneCtaLink:L,SummaryCollageOneGridWithMargin:A,SummaryCollageOneIsFullBleed:H,SummaryCollageOneItemComponent:D,SummaryCollageOneAnchorLink:E,SummaryCollageOneCtaIcon:W,SummaryCollageOneAside:P,SectionTitleLinkHTML:a,SummaryCollageOneDangerousDek:U}},50597:(e,i,t)=>{const{default:o,css:n,createGlobalStyle:a}=t(51117),{SmartItemBaseText:r}=t(90191),{StackedNavigationHeader:d,StackedNavigationTop:s,StackedNavigationGrid:l,StackedNavigationSectionLogoSize:m,StackedNavigationSectionPrimaryLinks:p,StackedNavigationBottom:g,StackedNavigationSectionUtilityLinksLogin:c}=t(61416),{StandardNavigationDropdown:$}=t(87649),{PersistentTopWrapper:h}=t(87634),{NavigationInternalLink:y,NavigationExternalLink:u}=t(18797),{ResponsiveImageContainer:b}=t(7230),{TextContainer:f}=t(83797),{DrawerModalWrapper:x}=t(4328),{SmartItemAssetContainer:v}=t(51901),{StickyHeroAdWrapper:k}=t(66562),{maxThresholds:w,minThresholds:C}=t(28657),{calculateSpacing:S,getColorStyles:T,getColorToken:N,minScreen:I,maxScreen:B}=t(79720),{BREAKPOINTS:_,ZINDEX_MAP:P}=t(85326),M=n`
  --top-story-header-height: ${S(7)};
  ${I(_.lg)} {
    --top-story-header-height: ${S(9)};
    --top-story-header-height-fixed: ${S(8)};
    --top-story-nav-bar-height: ${S(6)};
  }
`,W=o(r).withConfig({displayName:"ToutsHeader"})``;W.defaultProps={as:"div",colorToken:"colors.discovery.body.white.description",invertedColorToken:"colors.discovery.body.black.description",typeIdentity:"typography.definitions.discovery.description-core"};const E=o(r).withConfig({displayName:"ToutsBody"})`
  & > ul {
    display: grid;
    grid-template-columns: 1fr;
    margin: 0;
    padding: 0;
    list-style: none;
    gap: ${S(1)};
  }
`;E.defaultProps={as:"div",colorToken:"colors.discovery.body.white.description",invertedColorToken:"colors.discovery.body.black.description",typeIdentity:"typography.definitions.discovery.description-core"};const L=o(r).withConfig({displayName:"ToutsContainer"})`
  text-align: center;
  ${B(`${w.md}px`)} {
    padding: ${S(3)};
  }
  ${I(`${C.lg}px`)} {
    margin-top: ${S(3)};
    padding-top: 0;
    padding-bottom: ${S(3)};
  }

  ${W} {
    margin-bottom: ${S(1)};
  }
`;L.defaultProps={as:"div",colorToken:"colors.discovery.body.white.description",invertedColorToken:"colors.discovery.body.black.description",typeIdentity:"typography.definitions.discovery.description-feature"};const z=n`
  height: auto;
  min-height: unset;
  ${I(`${C.lg}px`)} {
    min-height: ${S(68)};
  }
  ${I(`${C.xl}px`)} {
    min-height: ${S(75)};
    ${({theme:e})=>"transparent"!==e.palette?n`
            height: calc(
              100vh -
                (
                  var(--top-story-header-height) +
                    var(--top-story-nav-bar-height, 0px)
                )
            );
          `:n`
            height: calc(100vh - var(--top-story-nav-bar-height, 0px));
          `};
  }
  ${B(`${w.md}px`)} {
    ${f} {
      min-height: 167vw;
    }
  }
`,D={overlay:(e,i={})=>n`
    --top-story-layout: 'overlay';
    ${z}
    ${f} {
      padding-top: ${S(13)};
    }

    ${B(`${w.md}px`)} {
      justify-content: stretch;
      ${f} {
        padding-bottom: ${S(3)};
      }
      ${v} {
        position: relative;
        grid-area: content;
      }
    }

    ${I(`${C.lg}px`)} {
      ${f} {
        padding-bottom: ${({additionalContent:e})=>e?0:S(3)};
      }
    }

    ${I(`${C.xl}px`)} {
      ${f} {
        padding-bottom: ${({additionalContent:e})=>S(e?3:6)};
      }

      ${"start"===i?.textAlign&&`\n          && ${f} {\n            padding-top: ${S(21)};\n          }\n        `}

      ${({additionalContent:e})=>"start"===i?.textAlign?`\n            && ${v} {\n              &::after {\n                background: ${e?"linear-gradient(to bottom, rgba(0, 0, 0, .95) 0, transparent 65%, rgba(0, 0, 0, .85) 100%);":"linear-gradient(to bottom, rgba(0, 0, 0, .95) 0, transparent 100%);"};\n              }\n            }\n          `:""}
    }
    ${f} {
      ${({presetCategory:e,additionalContent:i})=>"TEXT_ONLY"===e&&!i&&n`
          padding-bottom: 0;
        `}
    }
  `,stack:(e,i={})=>n`
    --top-story-layout: 'stack';
    ${i?.image?.inset&&n`
      ${L} {
        padding-top: 0;
      }
    `}
  `,"side-by-side":(e,i={})=>n`
      --top-story-layout: 'side-by-side';
      ${I(`${C.lg}px`)} {
        ${i?.image?.inset&&n`
          --smart-item-asset-h-inset: ${S(3)};
          --smart-item-asset-v-inset: ${S(3)};
        `}

        ${f} {
          ${({additionalContent:e})=>e&&n`
              padding-bottom: 0;
            `};
        }
        ${L} {
          padding-right: ${S(3)};
          padding-left: ${S(3)};
        }
      }
      ${I(`${C.xl}px`)} {
        ${L} {
          padding-right: ${S(6)};
          padding-left: ${S(6)};
        }
      }
      ${f}, ${L} {
        margin: 0 auto;
      }
      ${z}
    `},R=o.div.withConfig({displayName:"TopStoryHeroAdWrapper"})`
  grid-area: ad;

  ${({addPaddingToCrownAd:e})=>e&&`\n    ${k} {\n      padding: ${S(1)} 0;\n\n      ${I(_.md)} {\n        padding: ${S(2)} 0;\n      }\n    }\n    `}
`,F=o.div.withConfig({displayName:"TopStoryHeader"})`
  ${M};

  position: ${({headerIsFixed:e})=>e?"fixed":"sticky"};
  top: 0;
  left: 0;
  grid-area: header;
  z-index: ${P.persistentTopLayer+1};
  width: 100%;

  ${I(_.lg)} {
    ${s} {
      padding: ${S(2)} 0;
      height: ${({navIsFixed:e})=>e?"var(--top-story-header-height-fixed)":"var(--top-story-header-height)"};
    }

    ${m} ${b} {
      transition: width 0.3s cubic-bezier(0, 0.59, 0.32, 1);
      width: ${({navIsFixed:e})=>S(e?16:21.626)};
      height: ${({navIsFixed:e})=>e&&S(3.75)};
    }

    &&& {
      ${l} {
        height: ${({navIsFixed:e})=>e?"var(--top-story-header-height-fixed)":"var(--top-story-header-height)"};
      }
    }
  }

  ${h} {
    position: relative;
    max-height: var(--top-story-header-height);
  }

  ${d} {
    box-shadow: none;

    ${({isDrawerOpen:e})=>e&&n`
        & {
          transition: none;
        }
      `}

    ${B(`${w.lg}px`)} {
      ${g} {
        transition: none;
      }
    }
  }

  ${({headerTheme:e})=>"transparent"===e&&n`
      background-image: linear-gradient(rgba(0, 0, 0, 0.5), transparent);
    `}

  && ${d} {
    border-bottom: none;

    ${s}, ${g} {
      border-bottom: ${({navIsFixed:e,theme:i})=>e?`\n          1px solid;\n          ${T(i,"border-bottom-color","colors.foundation.menu.dividers")};\n        `:"none"};
    }

    ${c} {
      ${$} {
        box-shadow: none;
      }
      ${$}::before {
        content: none;
      }
    }
  }
`,O=o.div.withConfig({displayName:"TopStoryComponent"})`
  grid-area: content;
`,A=o(p).withConfig({displayName:"TopStoryPrimaryLinks"})`
  grid-area: navigation;
`,H=o.div.withConfig({displayName:"TopStoryWrapper"})`
  ${M};

  ${({headerIsFixed:e,palette:i})=>e?`margin-top: ${"transparent"===i?0:"var(--top-story-header-height)"};`:`margin-top: ${"transparent"===i?"calc(-1 * var(--top-story-header-height))":0};`}

  display: grid;
  grid-template-areas:
    'content'
    'navigation';
  grid-template-rows: repeat(12, auto);

  ${({navIsFixed:e})=>e&&n`
      margin-bottom: var(--top-story-nav-bar-height, 0px);
    `}

  ${({palette:e,theme:i})=>"standard"===e&&n`
      ${O} {
        ${B(`${w.lg}px`)} {
          border-bottom: 1px solid;
          ${T(i,"border-bottom-color","colors.interactive.base.border")};
        }
      }
    `}

  && {
    ${A} {
      display: none;
      grid-row: -1;
      align-items: center;
      transition: height 0.3s cubic-bezier(0, 0.59, 0.32, 1);
      z-index: ${P.persistentBottomLayer};
      border-bottom: 1px solid;
      height: var(--top-story-nav-bar-height);
      overflow: hidden;

      ${({theme:e})=>T(e,"border-bottom-color","colors.foundation.menu.dividers")};

      ${({theme:e})=>T(e,"background-color","colors.foundation.menu-bg.collapsed")};

      ${({theme:e,palette:i,navIsFixed:t})=>"standard"===i&&!t&&`\n          border-top: 1px solid;\n          ${T(e,"border-top-color","colors.foundation.menu.dividers")};\n        `}

      ${({navIsFixed:e})=>e&&n`
          position: fixed;
          left: 0;
          top: var(--top-story-header-height-fixed);
          width: 100%;
        `}

      ${y}, ${u} {
        ${({theme:e})=>T(e,"color","colors.foundation.collapsed-menu.nav-link.default")};
      }

      ${({shouldCollapseNavbar:e})=>e&&n`
          border-bottom: none;
          height: 0;
        `}
    }

    ${I(_.lg)} {
      ${A} {
        display: flex;
      }
    }
  }

  overflow: hidden;
`,U=a`
  ${x} {
    .drawer__overlay {
      &.drawer__overlay--opening {
        transition: none;
      }

      &.drawer__overlay--closing {
        transition: none;
      }

      &.drawer__overlay--opening.drawer--overlay-color-white {
        background-color: rgba(
          ${N("colors.interactive.base.white",{rgbOnly:!0})},
          1
        );
      }
    }

    .drawer--megamenu-topstory {
      padding-top: ${({drawerTop:e})=>n`calc(${e}px + ${S(6)})`};
    }
  }
`;e.exports={TopStoryHeader:F,TopStoryHeroAdWrapper:R,TopStoryComponent:O,TopStoryPrimaryLinks:A,TopStoryWrapper:H,ToutsContainer:L,ToutsHeader:W,ToutsBody:E,stylePool:D,GlobalStyles:U}},43154:(e,i,t)=>{const{default:o,css:n}=t(51117),{calculateSpacing:a,minScreen:r,getColorToken:d,getTypographyStyles:s,maxScreen:l,minMaxScreen:m}=t(79720),{BREAKPOINTS:p}=t(85326),g=t(4131),{CarouselControlButton:c,CarouselFooter:$,CarouselList:h,CarouselListItem:y,CarouselTitle:u,CarouselWrapper:b,CurrentSlideIndicatorWrapper:f,CarouselSectionTitle:x}=t(95764),v=o.div.withConfig({displayName:"CarouselViewAll"})`
  display: flex;
  align-items: center;
  justify-content: center;
  margin: ${a(2)} 0;
  width: 100%;

  ${({hasCarouselButtonIncreasedMarginBottom:e})=>e&&`\n      margin-bottom: ${a(6)};\n    `}
`,k=()=>n`
    ${m(0,`calc(${p.md} - 1px)`)} {
      padding-right: ${a(3)};
    }

    ${m(p.md,`calc(${p.xl} - 1px)`)} {
      padding-right: ${a(6)};
    }

    ${m(p.xl,p.xxl)} {
      padding-right: ${a(8)};
    }
  `,w=o(g).withConfig({displayName:"CarouselRow"})`
  margin: 0 auto;

  &.product__carousel--has-increased-padding {
    padding-top: ${a(5)};
    padding-bottom: ${a(5)};
  }

  &.product__carousel--has-moderate-padding {
    padding-top: ${a(5)};
    padding-bottom: ${a(5)};

    @media (min-width: ${p.md}) {
      padding-top: ${a(5)};
    }

    @media (min-width: ${p.xl}) {
      padding-top: ${a(7)};
      padding-bottom: ${a(7)};
    }
  }

  &.product__carousel--has-full-bleed {
    ${b} {
      padding-right: 0;
      padding-left: 0;
      max-width: 100%;
    }
    ${h} {
      margin: 0;
    }
  }

  &.product__carousel--has-full-bleed-right {
    ${b} {
      ${l(p.xxl)} {
        padding-right: 0;
      }
    }

    ${$} {
      ${k()};
    }
  }

  &.product__carousel--body-has-full-bleed-right {
    ${b} {
      ${l(p.xxl)} {
        padding-right: 0;
        ${x},${f} {
          margin-right: 4rem;
        }
        ${f} {
          margin-top: 2rem;
        }
      }
      ${l(p.xl)} {
        ${x},${f} {
          margin-right: 3rem;
        }
      }
      ${l(p.md)} {
        ${x},${f} {
          margin-right: 1.5rem;
        }
      }
    }
    ${$} {
      ${k()};
    }
  }

  ${u} {
    ${({theme:e})=>s(e,"typography.definitions.discovery.subhed-section-primary")};

    ${({shouldDisableCarouselTitleLetterSpacing:e})=>e&&"\n      letter-spacing: normal;\n      "}
    color: ${({theme:e})=>d(e,"colors.discovery.body.light.heading")};
  }

  ${b} {
    margin: 0 auto;
    margin-bottom: ${a(4)};
    padding-right: ${a(3)};
    padding-left: ${a(3)};
    ${({hasFullBleedCarouselWithPaddingWrapperOnMobile:e})=>e&&` @media (max-width: ${p.md}) {\n        padding: 0;\n      }\n    `}
    max-width: ${p.lg};
    ${({hasCarouselTopMargin:e})=>e&&`margin: ${a(4)} auto;`}

    @media (min-width: ${p.md}) {
      padding-right: ${a(6)};
      padding-left: ${a(6)};
      max-width: ${p.lg};
    }

    @media (min-width: ${p.lg}) {
      padding-right: ${a(6)};
      padding-left: ${a(6)};
      max-width: ${p.xl};
    }

    @media (min-width: ${p.xl}) {
      padding-right: ${a(8)};
      padding-left: ${a(8)};
      max-width: ${p.xxl};
    }

    @media (min-width: ${p.xxl}) {
      padding-bottom: ${a(5)};
    }

    &.carousel--has-moderate-spacing {
      @media (min-width: ${p.xxl}) {
        padding-bottom: 0;
      }

      ${h} {
        margin-top: ${a(4)};
        @media (min-width: ${p.xl}) {
          margin-top: ${a(5)};
        }
      }
    }
  }

  ${h} {
    margin-top: ${a(2)};
    background: none;
    overflow-x: auto;
  }

  ${c} {
    &:disabled {
      display: none;
    }
  }

  ${y} {
    ${({hasMarginOnDesktop:e})=>e&&"\n    margin: 0 32px 0 0;\n    &:first-of-type {\n      margin-left: -1px;\n    }\n    &:last-of-type {\n      margin-right: 0;\n    }\n  "}
    ${({hasFullBleedCarouselWithPaddingWrapperOnMobile:e})=>e&&"\n    @media (max-width: 760px) {\n      margin: 0;\n      padding-left: 12px;\n    \n      &:last-of-type {\n        padding-right: 24px; \n        width: 96%;\n      }\n      &:first-of-type {\n        padding-left: 24px; \n        width: 92%;\n      }\n    }\n  "}
    .summary-item__rubric {
      ${({theme:e})=>s(e,"typography.definitions.globalEditorial.context-primary")};

      color: ${({theme:e})=>d(e,"colors.discovery.body.light.context-signature")};
    }
  }

  .summary-item__content {
    padding-bottom: ${a(2)};
    width: auto;

    @media (min-width: ${p.xxl}) {
      padding-bottom: ${a(4)};
    }
  }

  .summary-item--bundle {
    .summary-item__content {
      width: auto;
    }

    .summary-item__hed {
      margin-top: 0;
      margin-bottom: ${a(1)};
    }
  }

  .summary-item {
    .summary-item__hed {
      width: auto;
      ${({shouldOverrideTypeToken:e,theme:i})=>s(i,e?"typography.definitions.discovery.hed-core-secondary":"typography.definitions.discovery.hed-core-primary")};

      color: ${({theme:e})=>d(e,"colors.discovery.body.light.heading")};
    }
  }

  .summary-item__hed-link::after {
    ${({theme:e})=>`\n        border-bottom: 1px solid ${d(e,"colors.discovery.body.light.accent")};\n      )};\n      `}

    .summary-item__dek {
      ${({shouldOverrideTypeToken:e,theme:i})=>s(i,e?"typography.definitions.discovery.description-core":"typography.definitions.discovery.description-feature")};

      color: ${({theme:e})=>d(e,"colors.discovery.body.light.description")};
    }
  }
`,C=o(g).withConfig({displayName:"FeaturesRow"})`
  ${({hasMinimalVerticalSpacing:e,hasReducedBottomMargin:i,hasReducedMargin:t,hasIncreasedVerticalPaddingTop:o,hasNoTopBottomMarginOnMobile:n,shouldUseCustomMargin:d})=>o?`margin-top: ${a(5)};`:e?`margin-bottom: ${a(2)};`:t?"margin-bottom: 0;":i?`margin-bottom: ${a(3)};`:n?`\n          ${r(p.sm)} {\n            margin-top: 0;\n            margin-bottom: 0;\n          }`:d?`margin-bottom: ${a(5)};`:`margin-bottom: ${a(7)};`}

  &.verso-features--has-increased-padding {
    padding-top: ${a(6)};
    padding-bottom: ${a(6)};

    @media (min-width: ${p.md}) {
      padding-top: ${a(8)};
      padding-bottom: ${a(8)};
    }

    @media (min-width: ${p.xl}) {
      padding-top: ${a(10)};
      padding-bottom: ${a(10)};
    }
  }

  &.verso-features--has-increased-padding-top {
    padding-top: ${a(8)};
  }
`;e.exports={CarouselRow:w,FeaturesRow:C,CarouselViewAll:v}},14694:(e,i,t)=>{const o=t(45697),n=t(67294),a=t(94184),{BlockquoteEmbedWrapper:r,BlockquoteEmbedContent:d,BlockquoteEmbedFooter:s,BlockquoteEmbedCite:l}=t(45470),{trackComponent:m}=t(40199),p=({attributes:e,children:i,citeUrl:t,className:o,dangerousAttribution:p,hasParagraphMargin:g,hasSmallMargins:c,hasTopBorder:$,shouldUseBodyColor:h})=>(n.useEffect((()=>{m("BlockquoteEmbed")}),[]),n.createElement(r,{...e,cite:t,hasTopBorder:$,hasSmallMargins:c,className:a(o,"blockquote-embed")},n.createElement(d,{hasParagraphMargin:g,shouldUseBodyColor:h,className:"blockquote-embed__content"},i),p&&n.createElement(s,null,n.createElement(l,{dangerouslySetInnerHTML:{__html:p}}))));p.propTypes={attributes:o.object,children:o.oneOfType([o.arrayOf(o.node),o.node]).isRequired,citeUrl:o.string,className:o.string,dangerousAttribution:o.string,hasParagraphMargin:o.bool,hasSmallMargins:o.bool,hasTopBorder:o.bool,shouldUseBodyColor:o.bool},p.defaultProps={hasSmallMargins:!1,hasTopBorder:!0,shouldUseBodyColor:!1},p.displayName="BlockquoteEmbed",e.exports=p},86982:(e,i,t)=>{const{asConfiguredComponent:o}=t(36380),n=t(14694);e.exports=o(n,"BlockquoteEmbed")},31828:(e,i,t)=>{const o=t(51117).default,n=t(98288),{BaseText:a,BaseLink:r}=t(74327),{BREAKPOINTS:d}=t(85326),{ButtonWrapper:s}=t(41909),{getTypographyStyles:l,calculateSpacing:m,getColorStyles:p}=t(79720),g=o.section.withConfig({displayName:"TickerWrapper"})`
  ${"\n  display: flex;\n  align-items: center;\n  justify-content: center;\n"}
  ${({layoutPlacement:e})=>"text-below-mobile-only"===e&&`\n      flex-direction: column;\n      @media (min-width: ${d.md}) {\n        flex-direction: row;\n      }`}

  ${({applyStyleForLandscapeImg:e})=>e&&`\n      @media (max-width: ${d.md}) {\n        flex-direction: column;\n      }\n      `}
  ${({hasBorders:e,isInverted:i,theme:t})=>e&&`\n      border-width: 1px 0;\n      border-style: solid;\n      ${p(t,"border-color","colors.discovery.body.white.divider")};\n    `}

  ${({hasSolidBorders:e,theme:i})=>e&&`border-width: 4px 0px;\n    border-style: solid;\n    ${p(i,"border-color","colors.interactive.base.black")};`}

  ${({isInverted:e,theme:i})=>e&&`\n      ${p(i,"background","colors.consumption.lead.inverted.heading-background")};\n    `}

  padding: ${m(2)} 0;

  @media (min-width: ${d.md}) {
    padding: ${m(1)} 0;
  }

  min-height: 88px;

  ${({marginTopType:e})=>"small"===e?`margin-top: ${m(1)};`:"large"===e?`margin-top: ${m(4)};`:"none"===e?"margin-top: 0;":""}

  ${({hasMinimalBottomMargin:e})=>e&&`margin-bottom: ${m(2)};`}

  ${({hideTopBorder:e})=>e&&"\n  border-top: 0px\n"}

  ${({isSpecialTheme:e,theme:i})=>e&&`\n    ${p(i,"background","colors.consumption.body.special.bg-photo")};\n  `}
`,c=o.span.withConfig({displayName:"TickerText"})`
  ${"\n  display: flex;\n  align-items: center;\n  justify-content: center;\n"}
  flex-direction: column;
  align-items: flex-start;
  ${({applyStyleForLandscapeImg:e})=>e&&`\n    @media (max-width: ${d.md}){\n      align-items: center;\n      gap: 0;\n    };`}
  @media (min-width: ${d.md}) {
    flex-direction: row;
    gap: 5px;
    align-items: center;
  }

  ${({layoutPlacement:e})=>"side-by-side"===e?`\n      margin-left: ${m(3)};\n      gap: ${m(1)};\n      @media (min-width: ${d.md}) {\n        margin-left: 0;\n      }\n    `:"dense"===e?"\n      display: block;\n    ":""}

  ${({applyStyleForLandscapeImg:e})=>e&&`\n    @media (max-width: ${d.md}) {\n      &{\n        ${s}{\n          margin-top: ${m(2)};\n        }\n      }\n    }\n  `}
  ${({theme:e})=>l(e,"typography.definitions.foundation.link-primary")}
      ${({applyStyleForNoImage:e})=>e&&`\n          @media (max-width: ${d.md}) {\n            & {\n              ${s} {\n                margin: 0 auto;\n              }\n            }\n          }\n        `}
`,$=o(n).withConfig({displayName:"TickerImage"})`
  position: relative;
  cursor: pointer;
  height: auto;

  ${({imagePosition:e})=>"right"===e&&`\n    order: 2;\n    margin-top: ${m(2)};\n\n    @media (min-width: ${d.md}) {\n      margin-top: 0;\n      margin-left: ${m(2)};\n    }\n  `};

  ${({imagePosition:e,layoutPlacement:i})=>"left"===e&&"dense"===i&&`\n    margin-right: ${m(2)};\n    `};

  ${({imagePosition:e})=>"left"===e&&`\n  @media (min-width: ${d.md}) {\n    margin-right: ${m(2)};\n  }\n  `};

  ${({hasRoundedImage:e})=>e&&`\n    border-radius: ${m(1)}\n  `};

  ${({imageMinWidth:e})=>e&&`\n      min-width: ${e}px;\n    `}
`,h=o(a).withConfig({displayName:"TickerHed"})`
  ${({layoutPlacement:e})=>"text-below-mobile-only"===e&&`\n      text-align: center;\n      margin: ${m(2)} 0 ${m(2)} 0;\n      @media (min-width: ${d.md}) {\n        margin: 0 ${m(2)} 0 ${m(2)};\n      }\n      `}

  ${({isLink:e,layoutPlacement:i})=>e&&"dense"===i?`margin-right: ${m(.5)}`:e?"":`\n      @media (min-width: ${d.md}) {\n        margin-right: ${m(2)};\n      }\n    `};
  ${({isInverted:e,theme:i})=>p(i,"color",e?"colors.consumption.lead.inverted.heading":"colors.consumption.lead.standard.heading")};

  ${({isLink:e,layoutPlacement:i})=>e&&"dense"!==i&&`\n    padding-bottom: 0;\n    @media (min-width: ${d.md}) {\n      padding-right: 0;\n    }\n  `}

  ${({typeTokenSet:e,theme:i})=>"utility"===e?l(i,"typography.definitions.utility.body"):""};
  @media (max-width: ${d.md}) {
    ${({applyStyleForLandscapeImg:e})=>e&&`margin-top: ${m(2)};`}
    ${({applyStyleForNoImage:e})=>e&&"margin-top: 0;"}
  }
`;h.defaultProps={as:"span",colorToken:"colors.discovery.body.white.heading",typeIdentity:"typography.definitions.discovery.description-feature"};const y=o(r).withConfig({displayName:"TickerLinkWrapper"})``,u=o(r).withConfig({displayName:"TickerLink"})`
  ${({typeTokenSet:e,theme:i})=>l(i,"utility"===e?"typography.definitions.utility.button-utility":"typography.definitions.discovery.description-feature")}

  &:visited,
  &:link {
    ${({isInverted:e,theme:i})=>p(i,"color",e?"colors.interactive.base.white":"colors.interactive.base.brand-primary")};
  }

  &:hover {
    ${({isInverted:e,theme:i})=>p(i,"color",e?"colors.interactive.base.brand-primary":"colors.interactive.base.dark")};
  }

  &:focus {
    ${({isInverted:e,theme:i})=>p(i,"color",e?"colors.interactive.base.brand-primary":"colors.interactive.base.dark")};
  }
  @media (max-width: ${d.md}) {
    ${({applyStyleForNoImage:e})=>e&&"margin: 0 auto;"}
  }
`;e.exports={TickerHed:h,TickerText:c,TickerImage:$,TickerWrapper:g,TickerLink:u,TickerLinkWrapper:y}},97893:(e,i,t)=>{const{default:o,css:n}=t(51117),{BREAKPOINTS:a}=t(85326),{applyGridSpacing:r,cssVariablesGrid:d}=t(62470),{calculateSpacing:s,minScreen:l,getColorToken:m,getTypographyStyles:p,firstLetterDropCap:g}=t(79720),{BaseText:c}=t(74327),$=t(48655),h=t(94753),y=`\n  ${d()}\n  ${r("padding")}\n\n  margin: 0 auto;\n  width: 100%;\n  max-width: ${a.xxl};\n`,u=o.div.withConfig({displayName:"EmbedWrapper"})`
  ${y}

  ${({isEmbedWrapperFullBleed:e})=>e&&n`
      padding-right: 0;
      padding-left: 0;
      max-width: 100%;
    `}
`,b=o.div.withConfig({displayName:"EmbedWrapperHed"})`
  margin-bottom: ${s(2)};
`,f=o(c).withConfig({displayName:"EmbedWrapperDek"})`
  margin: 0 auto ${s(2)};
  padding-right: ${s(1)};
  padding-left: ${s(1)};
  max-width: ${s(75)};
  text-align: center;
  ${p("typography.definitions.consumptionEditorial.description-core")}
`,x=o($).withConfig({displayName:"GridWrapper"})`
  ${y}
`,v=o(h).withConfig({displayName:"EmbedBody"})`
  p.has-dropcap {
    margin-top: ${s(4,"px")};

    &::first-letter {
      ${g};
    }

    &.has-dropcap__lead-standard-heading {
      &::first-letter {
        padding: 0.1em 0.05em 0 0;
        color: ${m("colors.consumption.lead.standard.heading")};
      }
    }
  }
  ${({constrainPagragraph:e})=>e&&`\n      inline-embed{\n        display: block;\n        p {\n          display:inline-block;\n          max-width: ${s(40.875)};\n          ${l(a.lg)} {\n            max-width: ${s(91.5)};\n          }\n        }\n      }\n    `}
`;e.exports={EmbedWrapper:u,EmbedWrapperHed:b,EmbedWrapperDek:f,EmbedBody:v,GridWrapper:x}},7595:(e,i,t)=>{const o=t(18721),n=t(27361),a=e=>{const i=n(e,"gradient-style"),t=n(e,"color-stops");let o=n(e,"angle");"radial"===i&&(o=null);const a=((e,i,t=null)=>null===t?`${e}-gradient(${i})`:`${e}-gradient(${t}, ${i})`)(i,t,o);return`background: ${a}; position: sticky;`},r=e=>{const i=n(e,"url"),t=n(e,"repeat"),o=n(e,"color"),a=n(e,"attachment"),r=n(e,"size");return((e,i="no-repeat",t="center",o="cover",n="scroll",a="transparent")=>{let r,d="";if(null!==e&&(r=e),d=`background-image:${r};\n      background-attachment:${n};\n      background-color:${a};\n      background-repeat:${i};\n      background-position:${t};`,"string"==typeof o)d+=`background-size:${o};`;else{const e=[];o.forEach((i=>{e.push(i)})),d+=`background-size:${o.toString()};`}return d})(i,t,n(e,"position"),r,a,o)};e.exports={getPattern:(e,i)=>{let t;if(!e||0===Object.keys(e).length||!i)return"background: none;";if(o(e,"container-styles")){const l=e["container-styles"];if(!l[i])return"background: none;";t=l[i];const m=o(t,"pattern")?t.pattern:null;if(m&&m.length){let e="";return m.length>=2?(m.forEach(((i,t)=>{let d=t;if(o(i,"gradient"))e+=a(n(i,"gradient"));else if(o(i,"image")){let t="";n(i,"image").size&&(t=n(i,"url")),t.size?e+=`'url(${t})'`:d=m.length,r(n(i,"image"))}else if(o(i,"solid")){const t=n(i,"solid");t&&(e+=n(t,"color"))}d!==m.length-1&&(e+=",")})),e.toString()):(d=m[0],o(d,"gradient")?a(n(d,"gradient")):o(d,"image")?r(n(d,"image")):o(d,"solid")?(s=n(d,"solid"),`background-color:${n(s,"color")};`):"background: none;")}}var d,s;return"background: none;"}}}}]);