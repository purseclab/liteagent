(globalThis.webpackChunkverso=globalThis.webpackChunkverso||[]).push([[6604],{34240:(e,t,i)=>{const{default:n}=i(51117),{BREAKPOINTS:a}=i(85326),{applyGridSpacing:o,cssVariablesGrid:r}=i(62470),{minScreen:d,calculateSpacing:s,getColorToken:l,getTypographyStyles:m,firstLetterDropCap:g}=i(79720),{maxThresholds:p}=i(28657),c=i(94753),h=i(22068),{AssetEmbedWrapper:u,AssetEmbedAssetContainer:$}=i(42158),y=n.div.withConfig({displayName:"Wrapper"})`
  ${r()}

  display: grid;
  grid-template-columns: repeat(4, 1fr);
  column-gap: var(--grid-gap);
  margin: 0 auto;
  width: 100%;
  max-width: ${a.xxl};
  row-gap: var(--grid-gap);
  ${o("padding")}

  ${d(a.md)} {
    grid-template-columns: repeat(12, 1fr);
  }
`,b=n(h).withConfig({displayName:"BundleBodyClamp"})`
  grid-column: 1/-1;

  ${d(a.md)} {
    grid-column: 3/11;
  }
`,f=n(c).withConfig({displayName:"BundleBodyContainer"})`
  grid-column: 1/-1;

  ${d(a.md)} {
    grid-column: 3/11;
  }

  ${({shouldOverrideTypeToken:e})=>m(e?"typography.definitions.consumptionEditorial.body-core":"typography.definitions.consumptionEditorial.subhed-aux-secondary")}

  @media (max-width: ${p.md}px) {
    ${({shouldOverrideTypeToken:e})=>m("typography.definitions.consumptionEditorial.body-core")};
  }

  p:first-child {
    padding-top: ${s(4)};
    @media (min-width: ${a.lg}) {
      padding-top: ${s(9)};
    }
  }

  p.has-dropcap {
    margin-top: ${s(4,"px")};

    &::first-letter {
      ${g};
    }

    &.has-dropcap__lead-standard-heading {
      &::first-letter {
        padding: 0.1em 0.05em 0 0;
        color: ${l("colors.consumption.lead.standard.heading")};
        @media (min-width: ${a.lg}) {
          font-size: 95px; /* Defined by design */
        }
      }
    }
  }
  ${({shouldOverrideSpacing:e})=>e&&`\n    h2,\n    h3,\n    h4,\n    h5 {\n      margin: ${s(5,"px")} 0;\n    }\n    `}

  ${u} {
    display: grid;
    grid-gap: 1.25rem;
    grid-template-columns: repeat(4, 1fr);

    @media (min-width: ${a.md}) {
      grid-template-columns: repeat(8, 1fr);
    }

    ${$} {
      grid-column: 2 / span 2;

      @media (min-width: ${a.md}) {
        grid-column: 3 / span 4;
      }
    }
  }
`;e.exports={Wrapper:y,BundleBodyClamp:b,BundleBodyContainer:f}},88574:(e,t,i)=>{const{css:n}=i(51117),{minThresholds:a}=i(28657),{calculateSpacing:o,minScreen:r}=i(79720),d=o(26),s=o(14),l=o(8);function m(e){const[t,i]=e.split(":");return Number(t)/Number(i)<=1?s:d}e.exports={getGridColumns:function({image:e,isContributor:t}){if(t)return n`
      grid-template-columns: auto ${l};
    `;const i=function(e){return e?[e.segmentedSources?.sm?.[0].aspectRatio,e.segmentedSources?.lg?.[0].aspectRatio].filter(Boolean):[]}(e);if(!i.length)return n`
      grid-template-columns: auto max-content;
    `;const[o,d]=i.map(m);return n`
    grid-template-columns: auto ${o};
    ${r(`${a.lg}px`)} {
      grid-template-columns: auto ${d};
    }
  `},LANDSCAPE_COLUMN_WIDTH:d,PORTRAIT_COLUMN_WIDTH:s,CONTRIBUTOR_COLUMN_WIDTH:l}},58341:(e,t,i)=>{const{default:n,css:a}=i(51117),{BaseWrap:o}=i(74327),{injectStyles:r}=i(99315),{SmartItemBylines:d,SmartItemHed:s,SmartItemHedLink:l,SmartItemDek:m,SmartItemRubric:g,SmartItemPublishedDate:p}=i(90191),{SmartItemAssetContainer:c}=i(51901),h=i(67751),{minScreen:u,calculateSpacing:$}=i(79720),{minThresholds:y}=i(28657),{BylinePreamble:b}=i(72369),{ResponsiveImagePicture:f}=i(7230),S=a`
  --smart-item-inset: 0;
  --smart-item-asset-h-inset: 0;
  --smart-item-asset-v-inset: 0;

  ${u(`${y.lg}px`)} {
    --smart-item-asset-h-inset: 0;
    --smart-item-inset: ${$(4)};
  }
`,w=n(o).withConfig({displayName:"SmartItemWrapper"})`
  ${S}
  cursor: pointer;
  text-decoration: none;
  ${({bylinesPosition:e})=>"top"===e&&a`
      order: -1;
      ${b} {
        display: none;
      }
    `}
  ${({layout:e,styleSettings:t})=>r("layout",{layout:e,styleSettings:t},h)}

  ${c} {
    ${f} {
      ${u(`${y.lg}px`)} {
        width: auto;
      }
    }
  }
`;w.defaultProps={as:"div"},e.exports={StoryUnitWrapper:w,SmartItemBylines:d,SmartItemHed:s,SmartItemHedLink:l,SmartItemDek:m,SmartItemRubric:g,SmartItemPublishedDate:p}},67751:(e,t,i)=>{const{css:n}=i(51117),{SmartItemHedLink:a,SmartItemDek:o,SmartItemRubric:r,SmartItemBylines:d,SmartItemPublishedDate:s}=i(90191),{calculateSpacing:l}=i(79720),{SmartItemAssetContainer:m}=i(51901),{iconDimensions:g,denseDimensions:p}=i(91657),{getGridColumns:c}=i(88574),h={"side-by-side":(e,t={})=>n`
    --smart-item-layout: 'side-by-side';
    display: grid;
    grid-column-gap: ${l(2)};
    ${c};
    grid-template-rows: auto;
    width: 100%;
    height: min-content;
    gap: ${l(1)};

    ${r}, ${a}, ${o}, ${d} ,${s} {
      grid-column: 1;
    }

    ${m} {
      --aspect-ratio-box-max-height: ${l(19.5)};
      grid-column: 2;
      grid-row: 1/6;
      margin-top: 0;
      max-height: var(--aspect-ratio-box-max-height);

      .responsive-asset,
      .responsive-cartoon {
        position: relative;
      }
    }

    ${t.textAlign&&n`
      text-align: ${t.textAlign};
    `}

    ${t.inset&&n`
      padding: var(--smart-item-inset);
    `}
  `,dense:()=>n`
    --smart-item-layout: 'dense';
    display: block;
    ${r} {
      display: block;
    }

    & > *:not(:first-child) {
      margin-top: ${l(.5)};
    }

    ${m} {
      float: right;

      margin-bottom: ${l(1)};
      margin-left: ${l(2)};
      ${({hasDek:e})=>e&&n`
          margin-top: ${l(1)};
        `}

      ${({isContributor:e})=>n`
          ${e?g:p}
        `}
      &+${d} {
        margin-top: 0;
      }
    }

    &::after {
      display: table;
      clear: both;
      content: '';
    }
  `,stack:(e,t={})=>n`
    --smart-item-layout: 'stack';
    gap: ${l(1)};

    ${t.inset&&n`
      & > * {
        padding-right: var(--smart-item-inset);
        padding-left: var(--smart-item-inset);
      }
    `}
    ${t.textAlign&&n`
      text-align: ${t.textAlign};
    `}

    display: flex;
    flex-direction: column;
    ${m} {
      ${t.image?.inset&&n`
        --aspect-ratio-box-max-height: ${l(33.375)};
        max-height: var(--aspect-ratio-box-max-height);
      `}
      order: -2;
      margin-bottom: ${l(1)};

      .responsive-asset,
      .responsive-cartoon {
        display: block;
        position: relative;
        margin: 0 auto;
      }
    }

    ${({isContributor:e})=>e&&n`
        position: relative;
        ${m} {
          position: unset;
        }
      `}
  `};e.exports=h},219:(e,t,i)=>{const{default:n,css:a}=i(51117),{BREAKPOINTS:o}=i(85326),{calculateSpacing:r,minScreen:d,maxScreen:s,minMaxScreen:l,getTypographyStyles:m,getColorStyles:g,getColorToken:p}=i(79720),{BaseText:c,BaseWrap:h}=i(74327),u=i(48655),{cssVariablesCollage:$}=i(61774),{maxThresholds:y}=i(28657),{GridItem:b}=i(14134),{SectionTitleHed:f}=i(80577),{InlineVideoItemHed:S}=i(75430),{RubricName:w}=i(7320),{SummaryItemHedLink:v,SummaryItemContent:C}=i(88269),{SummaryItemHedBase:x}=i(27853),{SmartItemRubric:T,SmartItemDek:k,SmartItemHed:_}=i(90191),{StoryUnitWrapper:P}=i(58341),{SummaryItemBylineWrapper:H}=i(44621),B=`\n  ${d(o.lg)} {\n    border-right: 0;\n    padding-right: 0;\n  }\n`,D=n.div.withConfig({displayName:"SummaryCollageThreeItemWrapper"})`
  ${({theme:e})=>"inverted"===e.palette?`\n          ${w} {\n            ${g(e,"color","colors.discovery.body.black.context-signature")};\n          }\n\n          ${v} {\n            &:hover,\n            &:focus,\n            &:active {\n              ${g(e,"color","colors.discovery.body.black.heading")};\n            }\n\n            ${x} {\n              ${g(e,"color","colors.discovery.body.black.heading")};\n            }\n          }\n        `:""}
  ${e=>a`
    height: 100%;
    ${l(0,o.lg)} {
      .inline-video-item {
        border-bottom: 0;
      }
    }
    ${e.isPrimaryItemFullBleed&&0===e.index&&`&{\n      .summary-item__image-link {\n        ${l(0,`${y.lg}px`)} {\n          margin-right: ${r(-3)};\n          margin-left: ${r(-3)};\n        }\n      }\n     \n    }`}

    ${!e.hasBorder&&"\n      border-bottom: 0;\n    "}
  `}
  ${({shouldUseAlternativeStyle:e})=>e?`\n  .summary-item__rubric {\n    margin: ${r(2)} 0;\n  }\n\n  .summary-item__hed-link {\n    margin-bottom: ${r(2)};\n  }\n\n  .summary-item__dek {\n    margin-bottom: ${r(2)};\n  }\n\n  .summary-item__content {\n    padding: 0;\n  }\n\n  .summary-item__byline-date-icon {\n    margin-bottom: ${r(2)};\n  }\n\n  ${s(o.lg)} {\n    .summary-item__byline-date-icon {\n      margin-bottom: ${r(4)};\n    }\n  }`:""};
`,N=(e,t,i,n=0,g=!1)=>a`
  &:nth-child(${n+1}) {
    ${d(o.lg)} {
      grid-column: 1 / span 8;
      grid-row: span 3;
      ${d(o.lg)} {
        margin-right: calc(var(--border-offset) * -1);
        ${t&&" margin-right: 0;"}
      }
    }
    ${D} {
      ${(e=>a`
  ${({theme:e})=>"inverted"===e.palette?a`
          ${d(o.lg)} {
            border-right: 1px solid
              ${p("colors.discovery.body.black.divider")};
          }
        `:a`
          ${d(o.lg)} {
            border-right: 1px solid
              ${p("colors.discovery.body.white.border")};
          }
        `}

  ${d(o.lg)} {
    border-bottom: 0;
    ${({shouldUseAlternativeStyle:e})=>e?`padding-right: ${r(2)}`:"padding-right: var(--border-offset)"};

    ${e&&" padding-right: 0;\n    "}
  }

  .summary-item__hed {
    ${m("typography.definitions.discovery.hed-break-out")}
  }

  .summary-item__dek {
    ${m("typography.definitions.discovery.description-feature")}
  }
`)(t)};
    }
  }

  &:nth-child(1n + ${n+2}) {
    ${d(o.lg)} {
      grid-column: 9 / span 4;
    }
    ${D} {
      ${(e=>a`
  ${d(o.lg)} {
    padding: 0 0 ${r(2)} 0;
    ${e&&`\n        padding-bottom: ${r(2.5)};\n      `}
    ${({shouldUseAlternativeStyle:e})=>e?"padding: 0":`padding: 0 0 ${r(2)} 0`};

    .summary-item__hed {
      margin-bottom: ${r(2)};
    }

    .summary-item__hed-link::after {
      margin-bottom: ${r(2)};
    }

    .summary-item__dek {
      ${({shouldUseAlternativeStyle:e})=>e?`margin-bottom: ${r(1)}`:`margin-bottom: ${r(2)}`};
    }

    .summary-item__metadata-primary {
      margin-bottom: ${r(1)};
    }

    .summary-item__metadata-secondary {
      margin-bottom: ${r(2)};
    }

    .summary-item__content {
      padding-bottom: 0;
    }
  }
`)(i)};
    }
  }

  &:nth-child(${n+3}) {
    ${D} {
      ${((e,t,i)=>a`
  ${l(0,o.lg)} {
    border-bottom: none;
    padding-bottom: 0;

    ${i&&`\n        ${S} {\n          margin-bottom: 0;\n        }\n      `}
  }

  ${d(o.md)} {
    padding-bottom: 0;

    .inline-video-item {
      border-bottom: none;
    }
  }
  ${s(o.md)} {
    ${t&&".inline-video-item {\n        border-bottom: 1px solid black;\n      }\n    "}
  }
  ${({shouldUseAlternativeStyle:e})=>e?`${l(o.md,o.lg)} {\n      .summary-item__byline-date-icon {\n        margin-bottom: 0;\n      }\n    }`:`${d(o.lg)} {\n      padding-top: ${r(4)};\n    }`};

  ${e&&"\n    padding-bottom: 0;\n  "}
`)(e,i,g)};
    }
  }
`,I=n.div.withConfig({displayName:"SummaryCollageThreeTitle"})`
  ${({theme:e})=>"inverted"===e.palette?`\n          ${f} {\n            ${g(e,"color","colors.discovery.body.black.heading")};\n          }\n        `:""}

  ${({shouldUseAlternativeStyle:e})=>e?"":`margin-bottom: ${r(2)};`};
  ${({hasIncreasedTitleSpacing:e,hasOtherTitleSpacing:t})=>t?`\n        margin-bottom: ${r(2)};\n        padding-top: ${r(6)};\n\n        ${d(o.lg)}{\n          margin-bottom: ${r(3)};\n          padding-top: ${r(5)};\n        }\n      `:e?`\n        margin-bottom: ${r(4)};\n        padding-top: ${r(4)};\n      `:""}
`,M=n(c).withConfig({displayName:"SummaryCollageThreeDek"})`
  ${({theme:e})=>"inverted"===e.palette?`\n          ${g(e,"color","colors.discovery.body.black.heading")};\n        `:""}

  padding-right: ${r(1)};
  padding-left: ${r(1)};
  max-width: 600px;
  text-align: center;
  ${m("typography.definitions.consumptionEditorial.description-core")}
  ${({shouldUseDiscoveryTypeToken:e,theme:t})=>e&&`${m(t,"typography.definitions.discovery.description-page")};`};
`,A=n(u.WithMargins).withConfig({displayName:"SummaryCollageThreeWrapper"})`
  ${({hasExtraTopPadding:e})=>e&&`padding-top: ${r(5)};`}

  && {
    ${({hasTopSpacing:e})=>e?`\n          ${d(o.md)} {\n            margin-top: ${r(4)};\n          }\n        `:""}
  }

  > ${b} {
    ${({dangerousHed:e})=>e&&"\n        &:first-child {\n          grid-column: 1/-1;\n          grid-row: 1;\n          margin-bottom: 0px;\n        }\n      "}

    ${({dangerousHed:e,hasDangerousDek:t})=>!e&&t&&`\n        &:first-child {\n          grid-column: 1/-1;\n          margin: 0 auto;\n          margin-bottom: ${r(2)};\n        }\n      `}
  }

  > ${b} {
    ${({hasDangerousDek:e,dangerousHed:t,hasModerateBottomMarginOnDek:i})=>e&&t&&`\n       &:nth-child(2){\n        grid-column: 1/-1;\n        margin: 0 auto;\n        margin-bottom: ${r(4)};\n        ${d(o.lg)} {\n          margin-bottom: ${r(6)};\n          ${i&&`margin-bottom: ${r(4)}`}\n        }\n       }\n     `}
  }

  > ${b} {
    grid-column: 1 / -1;
    ${({shouldUseAlternativeStyle:e})=>e?`\n    &:nth-child(3),\n    &:nth-child(4) {\n      ${d(o.lg)} {\n        ${D} {\n          margin-top: ${r(3)};\n        }\n      }\n    }`:`margin-bottom: ${r(2)}`};

    ${d(o.lg)} {
      margin-bottom: 0;
    }
    ${({hasNoMarginBottonOnLastItem:e})=>e&&a`
        &:last-child {
          ${s(o.lg)} {
            margin-bottom: 0;
          }
        }
      `}
  }

  && {
    ${$()}
    row-gap: 0;
  }

  ${T} {
    color: ${p("colors.consumption.lead.standard.context-signature")};
  }
  ${D} > ${P} {
    ${s(o.md)} {
      border-bottom: 1px solid
        ${p("colors.discovery.body.white.border")};
      padding: ${r(2)} 0;

      ${k} {
        margin: ${r(2)} 0;
      }
      ${_} {
        margin-bottom: 0.5rem;
        ${m("typography.definitions.discovery.hed-core-secondary")};
      }
      ${_}::after {
        display: block;
        margin-top: ${r(1)};
        margin-bottom: ${r(2)};
        border-bottom: 1px solid
          ${p("colors.consumption.lead.standard.context-signature")};
        width: 5rem;
        content: '';
      }
    }
  }
  ${D} > ${C} {
    ${s(o.md)} {
      padding: ${r(2)} 0 ${r(2)};

      ${H} {
        margin-bottom: 0;
      }
    }
  }
  ${D} {
    ${({shouldUseAlternativeStyle:e})=>e?`\n    ${({hasBorder:e})=>e&&`border-bottom: 1px solid\n    ${p("colors.discovery.body.white.border")};`}`:`\n    border-bottom: 1px solid\n      ${p("colors.discovery.body.white.border")};\n      `};

    ${({hasBorder:e})=>e&&`border-bottom: 1px solid\n      ${p("colors.discovery.body.white.border")};`}
    padding-bottom: 0;

    ${d(o.lg)} {
      border-bottom: 0;
    }
  }

  ${D} {
    .summary-item__hed {
      ${m("typography.definitions.discovery.hed-core-primary")};

      ${d(o.lg)} {
        ${m("typography.definitions.discovery.hed-core-secondary")};
      }
    }
  }

  .inline-video-item__image-link {
    margin-bottom: ${r(2)};
  }

  .inline-video-item__hed {
    ${({isDenseSummaryCollageThree:e})=>e?`\n            margin-bottom: ${r(2.5)};\n          `:`margin-bottom: ${r(2)}`}
  }

  ${({dangerousHed:e,hasDangerousDek:t,hasMinimalSummaryItem:i,hideVerticalBorders:n,isDenseSummaryCollageThree:o,hasNoMarginBottomLastItemHed:r})=>(e&&!t||t&&!e)&&a`
      > ${b} {
        ${N(i,n,o,1,r)}
      }
    `}

  ${({dangerousHed:e,hasDangerousDek:t,summaryCollageColSpan:i})=>(e&&!t||t&&!e)&&"use9"===i&&a`
      > ${b} {
        ${d(o.lg)} {
          &:nth-child(2) {
            grid-column: 1 / span 9;
          }

          &:nth-child(1n + 3) {
            grid-column: 10 / span 3;
          }
          &:nth-child(5) {
            grid-column: 1 / -1;
          }
        }
      }
    `}
    
    ${({dangerousHed:e,hasDangerousDek:t,hasMinimalSummaryItem:i,hideVerticalBorders:n,isDenseSummaryCollageThree:o})=>!e&&!t&&a`
      > ${b} {
        ${N(i,n,o,0)}
      }
    `}

${({dangerousHed:e,hasDangerousDek:t,summaryCollageColSpan:i})=>!e&&!t&&"use9"===i&&a`
      > ${b} {
        ${d(o.lg)} {
          &:nth-child(1) {
            grid-column: 1 / span 9;
          }

          &:nth-child(1n + 2) {
            grid-column: 10 / span 3;
          }
        }
      }
    `}

${({summaryCollageColSpan:e})=>"use4"===e&&a`
      > ${b} {
        ${d(o.lg)} {
          &:nth-child(1) {
            grid-column: 1 / span 12;
          }

          &:nth-child(2) {
            grid-column: 1 / span 4;

            ${D} {
              border: none;

              .summary-item__hed {
                ${m("typography.definitions.discovery.hed-core-primary")};
              }
            }
          }

          &:nth-child(3) {
            grid-column: 5 / span 4;
          }

          &:nth-child(4) {
            grid-column: 9 / span 4;

            ${D} {
              padding-top: 0;
            }
          }
        }

        ${s(o.lg)} {
          &:nth-child(2) {
            ${D} {
              .summary-item__hed {
                ${m("typography.definitions.discovery.hed-core-primary")};
              }
            }
          }
        }
      }
    `}

    ${({dangerousHed:e,hasDangerousDek:t,hasMinimalSummaryItem:i,hideVerticalBorders:n,isDenseSummaryCollageThree:o})=>e&&t&&a`
      > ${b} {
        ${N(i,n,o,2)}
      }
    `}

  > ${b} {
    ${({shouldShowSeeMoreButton:e})=>e&&`\n      &:last-child {\n        grid-column: 1 / -1;\n        margin: 0 auto;\n        ${s(`${y.md}px`)} {\n          padding-bottom: ${r(5)};\n        }\n\n        ${d(o.lg)} {\n          padding-top: ${r(4)};\n        }\n      }\n    `}
  }

  ${({dangerousHed:e,hasDangerousDek:t,summaryCollageColSpan:i})=>e&&t&&"use9"===i&&`\n      > ${b} {\n        ${d(o.lg)} {\n          &:nth-child(3) {\n            grid-column: 1 / span 9;\n          }\n\n          &:nth-child(1n + 4) {\n            grid-column: 10 / span 3;\n          }\n        }\n      }\n    `}

  ${({hasExtraBottomPadding:e})=>e?`\n          padding-bottom: ${r(5)};\n        `:""}
  
    ${({hasExtraPadding:e})=>e&&`\n    > ${b}{ \n        &:nth-child(1) {\n          ${D} {\n            ${d(o.lg)} {\n              padding-right: ${r(4)};\n            }\n          }\n        }\n\n        &:nth-child(2),\n        &:nth-child(3) {\n          ${D} {\n            ${({shouldUseAlternativeStyle:e})=>e?`\n            ${d(o.lg)} {\n              padding-left: ${r(2)};`:`padding-left: ${r(2)};`};\n            }\n          }\n        }\n      }\n    `}

    ${({dangerousHed:e,hasDangerousDek:t,hideVerticalBorders:i})=>!e&&!t&&i&&`\n        > ${b}{ \n            &:nth-child(1) {\n              ${d(o.lg)} {\n                margin-right: 0;\n              }\n              ${D} {\n                ${B}\n              }\n            }\n        }\n    `}

    ${({dangerousHed:e,hasDangerousDek:t,hideVerticalBorders:i})=>(e&&!t||t&&!e)&&i&&`\n      > ${b}{ \n          &:nth-child(2) {\n            ${d(o.lg)} {\n              margin-right: 0;\n            }\n            ${D} {\n              ${B}\n            }\n          }\n      }\n    `}

    ${({dangerousHed:e,hasDangerousDek:t,hasMinimalSummaryItem:i})=>!e&&!t&&i&&`\n      .summary-item__content.summary-item__content--minimal {\n        padding-bottom: ${r(2)};\n      }\n    `}

  ${d(o.md)} {
    padding-bottom: ${({isDenseSummaryCollageThree:e})=>e?`${r(2.5)}`:`${r(5)}`};
    ${({hasNoBottomPadding:e})=>e&&"padding-bottom: 0;"}
  }
`,W=n(h).withConfig({displayName:"SummaryCollageThreeBGWrapper"})`
  ${({theme:e})=>"inverted"===e.palette?`\n          ${g(e,"background","colors.discovery.body.black.background")};\n        `:""}
`,L=n(h).withConfig({displayName:"SummaryCollageThreeButtonWrapper"})``;e.exports={SummaryCollageThreeBGWrapper:W,SummaryCollageThreeButtonWrapper:L,SummaryCollageThreeTitle:I,SummaryCollageThreeDek:M,SummaryCollageThreeWrapper:A,SummaryCollageThreeItemWrapper:D}},10258:(e,t,i)=>{const n=i(51117).default,{calculateSpacing:a,getColorStyles:o}=i(79720),r=i(7279),d=n.div.withConfig({displayName:"TabsWrapper"})`
  grid-column: 1 / span 12;
  text-align: center;
  ${({alignLeft:e})=>e?"text-align: left;":""}

  .tab-link.tab-link--active {
    ${({theme:e})=>o(e,"color","colors.discovery.lead.primary.link-hover")};
  }
`,s=n.div.withConfig({displayName:"TabsContentWrapper"})``,l=n.div.withConfig({displayName:"TabsPanel"})`
  display: ${({isActive:e})=>e?"block":"none"};
`,m=n(r.Primary).withConfig({displayName:"TabsButtonPrimary"})`
  margin-top: ${a(5)};
`;e.exports={TabsButtonPrimary:m,TabsPanel:l,TabsWrapper:d,TabsContentWrapper:s}},90323:(e,t,i)=>{const n=i(51117).default,{BaseText:a}=i(74327),{calculateSpacing:o,getColorStyles:r}=i(79720),{BREAKPOINTS:d}=i(85326),{TabsContentWrapper:s}=i(10258),l=n.ul.withConfig({displayName:"EventsListItems"})`
  padding: 0;
  list-style-type: none;
`,m=n(a).withConfig({displayName:"EventsListItem"})``;m.defaultProps={as:"li"};const g=n(a).withConfig({displayName:"EventsListTitle"})`
  margin: 0 0 ${o(4)} 0;
  padding: 0;
  @media (min-width: ${d.md}) {
    margin: 0 0 ${o(4)} 0;
  }
`;g.defaultProps={as:"h1",colorToken:"colors.discovery.body.light.heading",typeIdentity:"typography.definitions.discovery.subhed-section-secondary"};const p=n.div.withConfig({displayName:"EventsListContainer"})``,c=n.div.withConfig({displayName:"EventsListMonth"})``,h=n.div.withConfig({displayName:"EventsListWrapper"})`
  ${({theme:e,isSortByMonth:t})=>r(e,"background-color",t?"colors.discovery.body.white.background":"colors.discovery.body.light.background")};

  padding: ${o(4)} ${o(2)};

  @media (min-width: ${d.md}) {
    padding: ${o(6)} ${o(3)};
  }

  ${s} {
    ${g} {
      margin-top: ${o(4)};
    }
    ${p} {
      text-align: left;
    }
  }

  ${({isSortByMonth:e})=>e&&`\n  ${c} {\n    margin: 0 0 ${o(6)} 0;\n\n    @media (min-width: ${d.md}) {\n      margin: 0 0 ${o(7)} 0;\n    }\n\n    &:last-of-type {\n      margin: 0;\n    }\n  }\n  ${g} {\n    margin: 0 0 ${o(2)} 0;\n  }\n`};
`;e.exports={EventsListWrapper:h,EventsListContainer:p,EventsListItem:m,EventsListItems:l,EventsListMonth:c,EventsListTitle:g}},66298:(e,t,i)=>{const n=i(94184),a=i(45697),o=i(67294),{UtilityBarWrapper:r}=i(81024),{trackComponent:d}=i(40199),s=({children:e,className:t,hideDividers:i,hasTopDivider:a,variations:s,variationName:l})=>{o.useEffect((()=>{d("UtilityBar",l)}),[l]);const{isMultiple:m}=s;return o.createElement(r,{className:n(t,"utility-bar"),"data-testid":"UtilityBar",hasTopDivider:a,hideDividers:i,isMultiple:m},e)};s.propTypes={children:a.shape([a.arrayOf(a.node),a.node]),className:a.string,hasTopDivider:a.bool,hideDividers:a.bool,variationName:a.string,variations:a.shape({isMultiple:a.bool})},s.defaultProps={hideDividers:!1,variations:{}},e.exports=s},3265:(e,t,i)=>{e.exports=i(56111)},81024:(e,t,i)=>{const{default:n}=i(51117),{getColorStyles:a,calculateSpacing:o,getTypographyStyles:r}=i(79720),{BREAKPOINTS:d}=i(85326),s=n.div.withConfig({displayName:"UtilityBarWrapper"})`
  ${({hasTopDivider:e})=>e?"border-top: 1px solid;":""};

  &:only-child {
    ${({theme:e})=>a(e,"border-color","colors.consumption.body.standard.divider")};
  }

  border-bottom: 1px solid;
  ${({theme:e})=>a(e,"border-color","colors.consumption.body.standard.divider")};
  padding-bottom: 0;

  @media (min-width: ${d.md}) {
    padding: ${o(1.875)} 0;
  }

  @media (min-width: 0) and (max-width: ${d.md}) {
    margin-bottom: ${o(2.5)};
  }

  .dropdown {
    display: flex;
    align-items: center;

    @media (min-width: 0) and (max-width: ${d.md}) {
      margin-bottom: ${o(3.75)};
    }

    .dropdown__assistive-label {
      ${r("typography.definitions.utility.label")};
      padding: 0 ${o(2)} 0 0;
    }

    .dropdown__field {
      @media (min-width: 0) and (max-width: ${d.sm}) {
        margin-left: auto;
        width: ${o(21)};
      }
    }
  }

  ${({isMultiple:e})=>e&&`\n      .dropdown + .dropdown {\n        padding: ${o(2)} 0 0;\n      }\n\n      @media (min-width: ${d.sm}) and (max-width: ${d.md}) {\n        .dropdown__field {\n          margin-left: auto;\n          width: ${o(21)};\n        }\n      }\n\n      @media (min-width: ${d.md}) {\n        display: flex;\n\n        .dropdown {\n          display: inline-flex;\n\n          + .dropdown {\n            padding: 0 0 0 ${o(7)};\n          }\n        }\n      }\n    `}

  ${({hideDividers:e})=>e&&"\n      border-top: none;\n      border-bottom: none;\n    "}
`;e.exports={UtilityBarWrapper:s}},56111:(e,t,i)=>{const{asVariation:n}=i(95545),a=i(66298);a.Multiple=n(a,"Multiple",{isMultiple:!0}),e.exports=a},47909:(e,t,i)=>{const{default:n,css:a}=i(51117),{calculateSpacing:o,minScreen:r,getLinkStyles:d,getTypographyStyles:s,getColorToken:l,getColorStyles:m}=i(79720),g=i(17272),p=i(94753),{getPattern:c}=i(7595),{INTERACTIVE:h}=i(85326),{BREAKPOINTS:u}=i(85326),{EventsListWrapper:$}=i(90323),{BasePageMainContent:y}=i(90079),{SectionHeaderSubhed:b}=i(8610),f=i(20886),{asConfiguredComponent:S}=i(36380),{Disclaimer:w}=i(5626),{SectionTitleHed:v}=i(80577),{BundleBodyContainer:C}=i(34240),{MultiPackageContainer:x,NewsletterWrapper:T}=i(42041),{SummaryCollectionGridDek:k}=i(84105),{SummaryCollageThreeWrapper:_,SummaryCollageThreeItemWrapper:P}=i(219),{NewsletterSubscribeFormWrapper:H,NewsletterSubscribeFormDek:B,NewsletterSubscribeFormDisclaimer:D,NewsletterSubscribeFormValidation:N,NewsletterSubscribeFormInputsWrapper:I,NewsletterSubscribeFormHedDekWrapper:M}=i(42793),{ProductEmbedWrapper:A,ProductEmbedContent:W,ProductEmbedHed:L,ProductEmbedCTA:R}=i(12810),{ProductOfferListWrapper:E}=i(92334),{ProductOfferCtaBlock:O,ProductOfferWrapper:U,ProductOfferPriceBlock:F}=i(49524),{UtilityValidationDescriptionWrapper:G}=i(79875),{ButtonLabel:V}=i(41909),{universalGridCore:j}=i(61774),{applyGridSpacing:K}=i(62470),z=i(48655),{RowWrapper:q}=i(21920),J=i(32168),{createMultipackageContainerStyles:Q}=i(61774),X=i(32803),{BreadcrumbTrailItem:Y}=i(96033),Z=n("h1").withConfig({displayName:"HomepageHiddenContent"})`
  display: none;
`,ee=n(g).withConfig({displayName:"HomepageHeader"})`
  .news-feed-row {
    /* If homepage header and news feed is first section bypass header styles */
    .navigation--section {
      margin-top: -${o(5)};
      border-top: 0;
    }
  }
`,te=n(g).withConfig({displayName:"HomepageHeader"})``,ie=n.div.withConfig({displayName:"HomePageDisclaimerWrapper"})`
  padding: 1rem;

  .disclaimer {
    padding: 0;
  }
  ${({hasGridFourColumnsLayout:e,hasDisclaimerBackground:t,theme:i})=>e&&a`
      ${t?m(i,"background-color","colors.background.light"):null};
      margin-top: ${o(-7)};
      padding-bottom: ${o(3)};
      ${r(u.md)} {
        margin-top: ${o(-5)};
      }
    `}
`,ne=n(S(w.TextCenterNoTopRule,"Disclaimer")).withConfig({displayName:"HomePageDisclaimer"})`
  grid-column: 1 / -1;
  justify-content: center;
  font-style: italic;

  p {
    ${l("colors.interactive.base.black")};
    ${s("typography.definitions.globalEditorial.context-secondary")};
    padding: 0;
    line-height: 1.125rem;
  }

  ${r(u.md)} {
    grid-column: 3 / span 8;
  }
`,ae=n.div.withConfig({displayName:"HomePageDisclaimerBorder"})`
  margin: ${o(4)} ${o(2)} ${o(1)};
  border-bottom: 1px solid
    ${l("colors.discovery.body.white.divider")};

  @media (min-width: 0) and (max-width: ${u.md}) {
    margin: ${o(4)} ${o(1)} ${o(1)};
  }
`,oe=n(p).withConfig({displayName:"HomepageChannelBody"})`
  grid-column: 1/-1;
  margin-bottom: 1rem;

  ${r(u.md)} {
    grid-column: 3/11;
  }
`,re=n("aside").withConfig({displayName:"HomepageSummaryListAside"})`
  height: 100%;
`,de=`\n  ul {\n    position: initial;\n    z-index: 2;\n    overflow-x: auto;\n    li {\n      @media (min-width: 0) and (max-width: ${u.md}) {\n        margin: 0 10px 0 10px;\n      }\n      .product__carousel__card {\n        margin-bottom: 0;\n        width: 100%;\n        height: 100%;\n        ${W} {\n          ${L} {\n            overflow: hidden;\n            ${E} > ${U} {\n              ${O} > a {\n                ${V} {\n                  ${s("typography.definitions.foundation.link-primary")};\n                }\n              }\n            }\n          }\n          ${R} {\n            margin-right: 0;\n            margin-left: 0;\n            ${r(u.md)} {\n              margin-right: 0;\n              margin-left: 0;\n            }\n          }\n        }\n      }\n    }\n    @media (min-width: 0) and (max-width: ${u.md}) {\n      li:first-of-type {\n        margin: 0 10px 0 0;\n      }\n      li:last-of-type {\n        margin: 0 0 0 10px;\n      }\n      li {\n        margin: 0 10px 0 10px;\n      }\n    }\n  }\n`,se=n(f).withConfig({displayName:"HomepageWrapper"})`
  ${({shouldHidePadding:e})=>!e&&`\n      padding-top: ${o(8)};\n      @media (min-width: ${u.lg}) {\n        padding-top: ${o(21)}\n      }\n  `};

  .homepage__half-column-row--with-border {
    ${r(u.lg)} {
      &:not(:last-of-type) {
        border-right: 1px solid
          ${l("colors.discovery.lead.secondary.divider")};
      }
      /* catch-all to prevent a right border from showing
         if two half columns sit beside each other */
      + .homepage__half-column-row--with-border {
        border-right: none;
      }
    }
  }

  .homepage__native-ad .ad--promo .ad__slot--promo {
    display: block;
  }

  .homepage__plp-filterable-row {
    background: ${l("colors.discovery.body.light.background")};
  }

  .homepage__newsletter-row {
    background: ${l("colors.discovery.body.light.background")};
    ${({hasFullBleedBackground:e,theme:t})=>!e&&`\n       background: none;\n       margin-top: ${o(8)};\n       ${T} {\n         background-color: ${l(t,"colors.consumption.body.special.bg-card")};\n          ${r(u.lg)} {\n            ${H} {\n              display: grid;\n              grid-template-columns: repeat(12, 1fr);\n              ${M} {\n                grid-column: 3 / span 8;\n              }\n              ${I} {\n                grid-column: 4 / span 6;\n              }\n            }\n          }\n         }\n     `};

    ${H} {
      ${I} {
        ${N} {
          ${G} {
            ${({hideErrorTextPadding:e})=>e&&" padding: 0;\n           "};
          }
          ${D} {
            ${({isNewsletterDisclaimerCenterAligned:e})=>e&&"\n               text-align: center;\n             "};
            ${({shouldOverrideColorToken:e,theme:t})=>e&&`\n               color: ${l(t,"colors.discovery.body.light.description")};\n               a {\n                 color: ${l(t,"colors.discovery.body.light.description")};\n               }\n             `};
          }
        }
      }
    }
  }

  .homepage__related-row {
    background-color: ${l("colors.discovery.body.light.background")};
  }

  .newletter-container-layout {
    display: grid;
    ${({theme:e,backgroundColorSettingForNewsletter:t})=>t?`background-color: ${l(e,`colors.discovery.body.${t}.background`)}`:`${l("colors.background.light")}`};

    .newsletter-subscribe-form {
      grid-column: 1 / span 6;
      margin: 0 auto;
    }
  }

  .homepage__half-column-row {
    &:not(:last-of-type) {
      ${r(u.lg)} {
        ${v} {
          ${s("typography.definitions.discovery.subhed-section-secondary")};
        }
        width: 50%;
        max-width: ${o(100,"px")};
      }

      > .grid {
        ${r(u.lg)} {
          padding-right: var(--grid-gap);
        }
      }
    }
  }

  ${$} {
    background: transparent;

    .recirc-list.recirc-list--text-overlay {
      margin-top: 0;
    }
  }

  ${({theme:e})=>c(e,"main-background")}
  .ad__slot--hero .cns-ads-stage {
    ${({shouldHidePaddingBottom:e})=>!e&&"padding-bottom: 0;"}
  }

  ${b},
  ${k} {
    a {
      ${({theme:e})=>d(e,"colors.consumption.body.standard.link","colors.consumption.body.standard.link-hover")};
      transition: color ${h.timingLinkDefault} ease;
    }
    text-align: center;
  }
  ${b} {
    padding-right: ${({shouldHideSidePadding:e})=>e?0:o(3)};
    padding-left: ${({shouldHideSidePadding:e})=>e?0:o(3)};
  }
  ${H} {
    grid-column: 1 / -1;

    ${r(u.md)} {
      grid-column: 3 / span 8;
    }

    ${r(u.lg)} {
      grid-column: 4 / span 6;
    }
  }

  .newsletter-subscribe-form__hed {
    margin-top: 0;
    margin-bottom: ${o(2)};
    ${({shouldOverrideColorToken:e})=>e&&`\n   color: ${l("colors.discovery.body.light.heading")};`};
    ${r(u.md)} {
      margin-bottom: ${o(2)};
    }
  }
  ${B} {
    margin-top: 0;
    margin-bottom: ${o(2)};
    ${({shouldOverrideColorToken:e,theme:t})=>e&&`\n   color: ${l(t,"colors.discovery.body.light.description")};\n    a {\n     color: ${l(t,"colors.discovery.body.light.description")};\n   }`};

    ${r(u.md)} {
      margin-bottom: ${o(4)};
    }
  }
  ${y} {
    &::before {
      display: block;
      ${({shouldHidePadding:e})=>!e&&`height: ${o(1,"px")};`}
      content: '';
    }

    .channelfilter-wrapper {
      grid-template-columns: 1fr;
    }
    ${x} {
      > .product__list {
        margin-right: ${o(7)};
        margin-left: ${o(7)};
        @media (min-width: 0) and (max-width: ${u.md}) {
          margin-right: ${o(3)};
          margin-left: ${o(3)};
        }

        .callout--group {
          margin: auto;
          > ${A} {
            ${W} > ${E} {
              ${U} > ${O} {
                a > ${V} {
                  ${s("typography.definitions.foundation.link-primary")};
                }
              }
            }
          }
        }
      }

      .cm-unit-row {
        margin-bottom: ${o(2)};

        ${({hasEvenSpacing:e})=>e&&a`
            margin-top: ${o(6)};
            margin-bottom: 0;
            ${r(u.md)} {
              margin-top: ${o(7)};
              margin-bottom: 0;
            }
          `}

        .consumer-marketing-unit {
          grid-column: 1 / -1;
          border-top: 1px solid
            ${l("colors.discovery.body.white.divider")};
          padding-top: ${o(2)};

          ${r(u.md)} {
            margin-top: ${o(2)};
          }
        }
      }

      > .product__carousel {
        max-width: 1600px;

        div {
          > button.carousel-control-button--back {
            box-shadow: 0 0 6px 1px rgba(0, 0, 0, 0.15);
          }

          > button.carousel-control-button--forward {
            box-shadow: 0 0 6px 0 rgba(0, 0, 0, 0.15);
          }
        }

        ${de}
      }

      > div > div[data-testid='SummaryRiverWrapper'] {
        section[data-testid='SummaryRiverSection'] .summary-item--bundle {
          grid-column-gap: var(--grid-gap);
          margin: 0;
        }
      }
    }

    ${({hasEvenSpacing:e})=>e&&a`
        ~ ${q}:not(:empty) {
          margin-top: ${o(6)};
          ${r(u.md)} {
            margin-top: ${o(7)};
          }
        }
      `}
  }

  .summary-item--bundle {
    .summary-item__content {
      @media (min-width: ${u.sm}) {
        width: auto;
      }
      @media (min-width: ${u.md}) {
        padding-right: 0;
        padding-left: 0;
      }

      @media (min-width: ${u.md}) {
        margin: 0;
      }
    }

    .summary-item__hed,
    .summary-item__byline {
      @media (min-width: ${u.md}) {
        margin: 0;
      }
    }
  }

  .summary-collage-five {
    .summary-item--bundle {
      @media (min-width: ${u.md}) {
        .summary-item__hed {
          margin-bottom: ${o(2)};
          width: unset;
        }

        .summary-item__hed--no-margin-bottom {
          margin-bottom: 0;
          width: unset;
        }
      }
    }
  }

  .summary-collection-grid--four-columns,
  .summary-collage-one,
  ${_} ${P}:first-child {
    .summary-item__image {
      display: block;

      &.responsive-asset {
        margin-right: 0;
        margin-left: 0;
      }

      @media (min-width: ${u.md}) {
        margin-right: 0;
        margin-left: 0;
      }
    }

    .responsive-clip {
      margin-right: 0;
      margin-left: 0;
    }
  }

  ${Q(x)}

  .ad-container.ad-container-reduced-margin {
    .ad--mid-content {
      @media (min-width: ${u.md}) {
        margin-bottom: ${o(2)};
        padding: 0 0 0 0;
      }
    }
  }

  .ad-container {
    .ad--mid-content {
      margin-bottom: ${o(2)};
      padding: 0 0 0 0;
    }
  }

  .ad-container.ad-container-reduced-margin {
    .ad--mid-content-with-padding {
      @media (min-width: ${u.md}) {
        padding: 0 0 ${o(2)} 0;
      }
    }
  }

  .ticker-view--has-special-theme {
    background-color: ${({theme:e})=>l(e,"colors.consumption.body.special.bg-photo")};
  }

  ${({shouldShowFooterAdPadding:e})=>!e&&".cns-ads-slot-type-footer {\n    padding: 0;\n  }"}

  ${W} {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    height: 100%;
  }
  ${F} {
    justify-content: left;
    margin-left: 0;
  }

  .footer-toggle-chip-links {
    padding-bottom: 30px;

    .section-header__container--minimal-padding {
      padding: ${o(2)} 0 0;
    }
  }

  ${({hasBackground:e,theme:t})=>e&&t&&c(t,"page-background")};

  .plp-storefornt_breadcrumb {
    ${Y} {
      text-transform: capitalize;

      &:last-of-type {
        a {
          ${({theme:e})=>m(e,"color","colors.interactive.base.black")};
        }
      }
    }
  }
`,le=n.div.withConfig({displayName:"HomepageBodyWrapperGrid"})`
  ${j()}
  ${K("padding")}
`,me=n(z.NarrowContentWithWideAdRail).withConfig({displayName:"HomePageGridNarrowContentWithWideAdRail"})`
  ${({shouldUsePaddingTopForHomePageBody:e})=>e&&`padding-top: ${o(4)};\n`}
`,ge=n.div.withConfig({displayName:"HomepageBundleBody"})`
  ${C} {
    margin-top: ${o(5)};
    margin-bottom: ${o(5)};

    @media (min-width: ${u.lg}) {
      margin-top: ${o(6)};
      margin-bottom: ${o(6)};
    }

    p:first-child {
      margin-top: 0;
      padding-top: 0;
      @media (min-width: ${u.lg}) {
        padding-top: 0;
      }
    }

    p:last-child {
      margin-bottom: 0;
    }
  }
`,pe=n(J.IconAbove).withConfig({displayName:"HomepageSectionTitle"})``,ce=n(X).withConfig({displayName:"BreadcrumbTrailComponent"})``;Y.defaultProps={colorToken:"colors.interactive.base.deemphasized",typeIdentity:"typography.definitions.utility.input-core"},e.exports={HomepageWrapper:se,HomepageHiddenContent:Z,HomepageHeader:ee,HomepageSubHeader:te,HomepageChannelBody:oe,HomepageSummaryListAside:re,HomepageBodyWrapperGrid:le,HomePageDisclaimerWrapper:ie,HomePageDisclaimer:ne,HomePageDisclaimerBorder:ae,HomePageGridNarrowContentWithWideAdRail:me,HomepageBundleBody:ge,HomepageSectionTitle:pe,BreadcrumbTrailComponent:ce}},84528:(e,t,i)=>{const{defineMessages:n}=i(5917);e.exports=n({noResultsHed:{id:"SearchPage.NoResultsHed",defaultMessage:"No stories found for your search",description:"Hed text when no results are found"},resultsHed:{id:"SearchPage.ResultsHed",defaultMessage:"Search stories from {brandName}",description:"Hed text when results are found"},resultswithWordHed:{id:"SearchPage.resultswithWordHed",defaultMessage:"Search results for ",description:"Hed text when results are found"},noResultsContentHed:{id:"SearchPage.noResultsContentHed",defaultMessage:"We didn't find any recipes, articles or videos for ",description:"SubHed text when no results are found"},noResultsCustomContentHed:{id:"SearchPage.noResultsCustomContentHed",defaultMessage:"We didn't find any results for",description:"SubHed alternate text when no results are found"},noResultsSubHed:{id:"SearchPage.noResultsSubHed",defaultMessage:"We didn't find any ",description:"SubHed text when no results are found"},searchInputAriaLabel:{id:"SearchPage.SearchInputAriaLabel",defaultMessage:"search",description:"ARIA label for the search box"},searchInputPlaceholder:{id:"SearchPage.SearchInputPlaceholder",defaultMessage:'Try "Racial justice"',description:"Placeholder text for the search box",isConfigurable:!0},searchButtonLabel:{id:"SearchPage.SearchButtonLabel",defaultMessage:"Search",description:"Label for the search button"},sortLabel:{id:"SearchPage.SortLabel",defaultMessage:"Sort by",description:"Label for the sort dropdown"},loadMoreButtonLabel:{id:"SearchPage.LoadMoreButtonLabel",defaultMessage:"More Stories",description:""},loadMoreLoadingLabel:{id:"SearchPage.LoadMoreLoadingLabel",defaultMessage:"Loading ...",description:""},clearAll:{id:"SearchPage.ClearAll",defaultMessage:"Clear All",description:"Text in SearchPage component to clear filters"},sortBy:{id:"SearchPage.SortBy",defaultMessage:"Sort By",description:"SearchPage component sort by text for sorting result"},noResultsFound:{id:"SearchPage.NoResultsFound",defaultMessage:"Sorry we can't display any results for those filtering options, please try again",description:"Message to be shown if no results are found when filtered."},filterResults:{id:"SearchPage.FilterResults",defaultMessage:"Filter Results",description:"SearchPage component filter results text"},loading:{id:"SearchPage.Loading",defaultMessage:"Loading ...",description:"SearchPage component loading text"},moreStories:{id:"SearchPage.MoreStories",defaultMessage:"More Stories",description:"SearchPage component more stories text"},showAllArtists:{id:"SearchPage.showAllArtists",defaultMessage:"SHOW ALL ARTISTS",description:"SearchPage component show all artist"},showAllAuthors:{id:"SearchPage.showAllAuthors",defaultMessage:"SHOW ALL AUTHORS",description:"SearchPage component show all author"},resultsHedForIssueDate:{id:"SearchPage.ResultsHedOnIssueDate",defaultMessage:" Search Results from {issueDate} issue",description:"Hed text when results are found for issueDate"},authorsTitle:{id:"SearchPage.AuthorTitle",defaultMessage:"{count, plural, one {Author} other {Authors} }",description:"Search Author titles with plurals"},reviewsTitle:{id:"SearchPage.ReviewTitle",defaultMessage:"{count, plural, one {Review} other {Reviews} }",description:"Search Review titles with plurals"},tracksTitle:{id:"SearchPage.TrackTitle",defaultMessage:"{count, plural, one {Track} other {Tracks} }",description:"Search track titles with plurals"},featuresTitle:{id:"SearchPage.FeatureTitle",defaultMessage:"{count, plural, one {Feature} other {Features} }",description:"Search feature titles with plurals"},videosTitle:{id:"SearchPage.VideoTitle",defaultMessage:"{count, plural, one {Video} other {Videos} }",description:"Search video titles with plurals"},artistsTitle:{id:"SearchPage.ArtistTitle",defaultMessage:"{count, plural, one {Artist} other {Artists} }",description:"Search artist titles with plurals"},newsTitle:{id:"SearchPage.NewsTitle",defaultMessage:"News",description:"Search news titles with plurals"},thepitchTitle:{id:"SearchPage.ThePitchTitle",defaultMessage:"The Pitch",description:"Search pitch titles with plurals"}})}}]);