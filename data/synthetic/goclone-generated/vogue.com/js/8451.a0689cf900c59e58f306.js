(globalThis.webpackChunkverso=globalThis.webpackChunkverso||[]).push([[8451],{77990:(e,o,n)=>{const t=n(45697),r=n(67294),d=n(75346),{trackComponent:i}=n(40199),{BundleHeaderHed:a,BundleHeaderWrapper:l,BundleHeaderSection:s,BundleHeaderHedDekGrid:u,BundleHeaderHedDekBlock:c,BundleHeaderDekText:h,SectionHeaderStyle:p,BundleHeaderFullBleedContainer:m,BundleHeaderFullBleedHedText:g,ButtonGroupWrapper:y,BundleHeaderBylines:B,BundleHeaderSubHed:$}=n(80957),b=n(34042),H=({contributors:e,dangerousDek:o,directoryCategories:n,hasTopMargin:t,hasMarginBottom:b,headerType:H,hed:w,subHed:k,hideLedeCaption:f,shouldApplyDarkBackground:v,isDestinationBundle:T,isDirectoryBundle:D,isFullBleedForXXXL:x,isInverted:C,lede:O,headerPosition:E,overlayType:S,shouldAddBottomSpacing:I,shouldDecorateHeader:F,shouldHighlightDekText:L,shouldOverrideBundleHeaderDekText:X,shouldOverrideDirectoryBundle:M,shouldOverrideTypeToken:N,showByline:_,showHeaderOnBottom:A,showHeaderOnTop:P})=>{r.useEffect((()=>{i("BundleHeader")}),[]);const W=r.createElement(u,{isDestinationBundle:T,isDirectoryBundle:D,headerPosition:E,isInverted:C},r.createElement(c,{showByline:_,showHeaderOnBottom:A,showHeaderOnTop:P,isInverted:C},w&&function(e,o,n,t,d,i){switch(e){case"bundle-header":return r.createElement(a,{shouldDecorateHeader:d,shouldOverrideTypeToken:i,dangerouslySetInnerHTML:{__html:o}});case"section-header":return r.createElement(p,{dangerousHed:o});case"full-bleed-header":return r.createElement(m,null,r.createElement(g,{isDestinationBundle:n,isDirectoryBundle:t,dangerouslySetInnerHTML:{__html:`${o}`}}));default:return null}}(H,w,T,D,F,N),k&&r.createElement($,{dangerouslySetInnerHTML:{__html:k}}),o&&r.createElement(h,{isDestinationBundle:T,isDirectoryBundle:D,dangerouslySetInnerHTML:{__html:L?o.replace("<strong>",'<strong style="color: white; font-weight: 500;">'):o},shouldOverrideBundleHeaderDekText:X,showByline:_,showHeaderOnBottom:A,showHeaderOnTop:P,isInverted:C,shouldAddBottomSpacing:I,shouldOverrideDirectoryBundle:M}),D&&r.createElement(y,null,r.createElement(d,null,n.map(((e,o)=>r.createElement("p",{key:o},r.createElement("a",{href:e.href,rel:"nofollow noreferrer"},e.text)))))),_&&e?r.createElement(B,{contributors:e,isCompact:!1}):null));return r.createElement(r.Fragment,null,P&&!A&&W,r.createElement(l,{"data-testid":"BundleHeader",overlayType:S,isDestinationBundle:T,isDirectoryBundle:D,isFullBleedForXXXL:x,isInverted:C,hasMarginBottom:b},O&&r.createElement(s,{overlayType:S,lede:O,captionWidth:"fullbleed",hasTopMargin:t,hideLedeCaption:f,shouldApplyDarkBackground:v}),!P&&!A&&W),!P&&A&&W)};H.propTypes={contributors:t.shape(b.propTypes.contributors),dangerousDek:t.string,directoryCategories:t.array,hasMarginBottom:t.bool,hasTopMargin:t.bool,headerPosition:t.oneOf(["center","top"]),headerType:t.oneOf(["bundle-header","full-bleed-header","section-header"]),hed:t.string,hideLedeCaption:t.bool,isDestinationBundle:t.bool,isDirectoryBundle:t.bool,isFullBleedForXXXL:t.bool,isInverted:t.bool,lede:t.object,overlayType:t.oneOf(["none","gradient","solid"]),shouldAddBottomSpacing:t.bool,shouldApplyDarkBackground:t.bool,shouldDecorateHeader:t.bool,shouldHighlightDekText:t.bool,shouldOverrideBundleHeaderDekText:t.bool,shouldOverrideDirectoryBundle:t.bool,shouldOverrideTypeToken:t.bool,showByline:t.bool,showHeaderOnBottom:t.bool,showHeaderOnTop:t.bool,subHed:t.string},H.defaultProps={hasMarginBottom:!1,hasTopMargin:!1,headerPosition:"top",headerType:"bundle-header",hideLedeCaption:!1,isFullBleedForXXXL:!1,isInverted:!1,overlayType:"none",shouldAddBottomSpacing:!1,shouldDecorateHeader:!0,shouldHighlightDekText:!1,shouldOverrideBundleHeaderDekText:!1,shouldOverrideDirectoryBundle:!1,shouldOverrideTypeToken:!1,showByline:!1,showHeaderOnBottom:!1,showHeaderOnTop:!1},H.displayName="BundleHeader",e.exports=H},88451:(e,o,n)=>{const{asConfiguredComponent:t}=n(36380),r=n(77990);e.exports=t(r,"BundleHeader")},80957:(e,o,n)=>{const{default:t,css:r}=n(51117),{calculateSpacing:d,getColorToken:i,getTypographyStyles:a,minScreen:l,getColorStyles:s}=n(79720),{applyGridSpacing:u,cssVariablesGrid:c}=n(62470),{BaseText:h}=n(74327),{BREAKPOINTS:p}=n(85326),m=n(32554),g=n(17272),y=n(34042),{ResponsiveImageContainer:B}=n(7230),{ContentHeaderLeadAssetCaption:$,ContentHeaderLeadContentFullWidth:b,ContentHeaderLeadContentCaptionCredit:H,ContentHeaderResponsiveAsset:w,ContentHeaderLeadAsset:k}=n(6845),{ButtonCalloutWrapper:f}=n(86580),v=t.header.withConfig({displayName:"BundleHeaderWrapper"})`
  display: grid;
  grid-template-columns: 1fr;
  grid-template-rows: 1fr;

  ${({hasMarginBottom:e})=>e&&`\n    margin-bottom: ${d(6)};\n  `}

  ${({isDestinationBundle:e,theme:o})=>e&&r`
      background: ${i(o,"colors.background.light")};
    `}

  ${({overlayType:e,isDirectoryBundle:o,isFullBleedForXXXL:n})=>"none"!==e&&!o&&!n&&`\n      ${k} {\n        @media (min-width: ${p.xxl}) {\n          width: ${p.xxl};\n          margin: 0 auto;\n        }\n      }\n    `}

  ${b} {
    grid-column: inherit;

    ${({isDestinationBundle:e,theme:o})=>e&&r`
        background: ${i(o,"colors.background.light")};

        ${H} {
          @media (min-width: ${p.xxl}) {
            padding-left: 0;
            padding-right: 0;
          }
        }
        ${$} {
          grid-column: 1/-1;
        }
      `}

    ${H} {
      margin-top: ${d(2)};

      @media (min-width: ${p.md}) {
        margin-top: ${d(2)};
      }

      ${$} {
        ${({isInverted:e,theme:o})=>e&&`\n              background: ${i(o,"colors.background.black")};\n            `}

        .caption__credit {
          ${({isInverted:e,theme:o})=>e&&`\n              color: ${i(o,"colors.consumption.lead.inverted.description")};\n            `}
        }
      }
    }
  }
`,T=t(m).withConfig({displayName:"BundleHeaderSection"})`
  grid-column: 1;
  grid-row: 1;
  background: ${({theme:e})=>i(e,"colors.background.light")};

  ${({shouldApplyDarkBackground:e,theme:o})=>e&&`\n      background: ${i(o,"colors.consumption.lead.inverted.background")};\n    `}

  ${({hasTopMargin:e})=>e&&`\n    ${l(p.lg)} {\n      margin-top: -8%;\n    }\n  `}
    
  ${({overlayType:e})=>"gradient"===e?r`
        &:after {
          background: linear-gradient(to top, rgb(0, 0, 0) 0, transparent 65%);
          content: '';
          height: 100%;
          left: 0;
          position: absolute;
          top: 0;
          width: 100%;
        }
      `:"solid"===e?r`
        &:after {
          background-color: rgba(
            ${i("colors.interactive.base.black",{rgbOnly:!0})},
            0.35
          );
          content: '';
          height: 100%;
          left: 0;
          position: absolute;
          top: 0;
          width: 100%;
        }
      `:""}

  .lead-asset__content__photo,
  ${w} ${B} {
    ${l(p.md)} {
      max-height: none;
    }
  }

  ${w},
  ${B} {
    width: 100%;
  }
`,D=t.div.withConfig({displayName:"BundleHeaderHedDekGrid"})`
  ${c()}

  display: grid;
  grid-column: 1;
  grid-row: 1;
  grid-template-columns: repeat(4, 1fr);
  column-gap: var(--grid-gap);
  z-index: 1;
  width: 100%;
  row-gap: var(--grid-gap);
  ${({isInverted:e,theme:o})=>e&&`\n      background: ${i(o,"colors.consumption.lead.inverted.background")};\n    `}

  ${u("padding")}
  ${({headerPosition:e})=>"center"===e?"place-items: center center;":"place-items: start center;"}

  ${l(p.md)} {
    grid-template-columns: repeat(12, 1fr);
  }
`,x=t.div.withConfig({displayName:"BundleHeaderHedDekBlock"})`
  grid-column: 1 / -1;
  text-align: center;
  @media (min-width: ${p.lg}) {
    ${({isDirectoryBundle:e})=>e?"grid-column: 4 / 10":"grid-column: 1 / -1;"}
    ${({showHeaderOnTop:e,showHeaderOnBottom:o})=>(e||o)&&"\n        grid-column: 3 / -3;\n      "}
  }
`,C=t(g).withConfig({displayName:"SectionHeaderStyle"})`
  margin-top: ${d(5)};
  margin-bottom: ${d(2)};

  color: ${({theme:e})=>i(e,"colors.discovery.body.white.heading")};

  ${({isInverted:e,theme:o})=>e&&`\n    color: ${i(o,"colors.discovery.body.white.heading")};\n      `}

  @media (min-width: ${p.xl}) {
    margin-top: ${d(8)};
    margin-bottom: ${d(4)};
  }
`,O=t(h).withConfig({displayName:"BundleHeaderHed"})`
  margin-top: ${d(5)};
  margin-bottom: ${d(2)};
  ${({theme:e,shouldDecorateHeader:o})=>o?`text-decoration: underline; text-decoration-color: ${i(e,"colors.discovery.lead.primary.accent")};`:"text-decoration: none"};
  ${({theme:e,shouldOverrideTypeToken:o})=>a(e,o?"typography.definitions.consumptionEditorial.hed-standard":"typography.definitions.consumptionEditorial.display-small")};

  @media (min-width: ${p.xl}) {
    margin-top: ${d(8)};
    margin-bottom: ${d(4)};
    ${({theme:e,shouldOverrideTypeToken:o})=>a(e,o?"typography.definitions.consumptionEditorial.hed-standard":"typography.definitions.discovery.hed-break-out")};
  }
`;O.defaultProps={as:"h1",colorToken:"colors.consumption.body.standard.body",typeIdentity:"typography.definitions.consumptionEditorial.body-core"};const E=t(h).withConfig({displayName:"BundleHeaderDekText"})`
  ${({isDestinationBundle:e,shouldOverrideDirectoryBundle:o,theme:n})=>a(n,e||o?"typography.definitions.consumptionEditorial.description-core":"typography.definitions.consumptionEditorial.subhed-aux-secondary")};
  ${({shouldOverrideDirectoryBundle:e,isDirectoryBundle:o,theme:n})=>!e&&a(n,o?"typography.definitions.consumptionEditorial.subhed-break-secondary":"typography.definitions.consumptionEditorial.subhed-aux-secondary")};

  margin-top: 0;
  color: ${({isDestinationBundle:e,theme:o})=>i(o,e?"colors.discovery.body.black.description":"colors.discovery.body.white.description")};

  ${({shouldOverrideDirectoryBundle:e,theme:o})=>e&&`\n        ${s(o,"color","colors.consumption.body.inverted.body-deemphasized")}\n    `}

  ${({isDirectoryBundle:e,theme:o})=>e?r`
          margin-bottom: ${d(4)};
          color: ${i(o,"colors.discovery.body.white.context-texture")};
          @media (max-width: ${p.lg}) {
            font-size: ${d(2)};
          }
        `:""};

  ${({showByline:e,showHeaderOnTop:o})=>!e&&o&&`\n        margin-bottom: ${d(5)};\n\n        @media (min-width: ${p.lg}) {\n          margin-bottom: ${d(6)};\n        }\n      `}

  ${({shouldOverrideBundleHeaderDekText:e})=>e&&`\n    @media (min-width: ${p.xl}) {\n      text-align: justify;\n      font-size: ${d(3.3,"px")};\n      margin-bottom: ${d(8,"px")};\n    }\n\n    @media (max-width: ${p.xl}) {\n      text-align: left;\n      font-size: ${d(2.75,"px")};\n      margin: ${d(6,"px")} 0 ${d(8,"px")} 0;\n    }\n  `}

  ${({shouldAddBottomSpacing:e})=>e&&`\n        margin-bottom: ${d(5)};\n\n        @media (min-width: ${p.lg}) {\n          margin-bottom: ${d(6)};\n        }\n    `}
`,S=t.div.withConfig({displayName:"BundleHeaderFullBleedContainer"})`
  display: grid;
  grid-column: -1 / 1;
  align-items: center;
  text-align: center;
  @media (min-width: ${p.lg}) {
    grid-column: 4 / 10;
  }
`,I=t(h).withConfig({displayName:"BundleHeaderFullBleedHedText"})`
  margin-bottom: ${d(1)};
  font-size: 2em;
  font-weight: bold;
  ${({isDestinationBundle:e,theme:o})=>!0===e?r`
          margin-bottom: 0;
          ${a(o,"typography.definitions.discovery.page-hed-section")};
        `:""}
  ${({isDirectoryBundle:e,theme:o})=>e?r`
          margin-bottom: ${d(2)};
          ${a(o,"typography.definitions.discovery.page-hed-subsection")};
          @media (max-width: ${p.lg}) {
            font-size: ${d(4)};
          }
        `:""}
`;I.defaultProps={as:"h1",colorToken:"colors.discovery.body.white.background",typeIdentity:"typography.definitions.consumptionEditorial.body-core"};const F=t.div.withConfig({displayName:"ButtonGroupWrapper"})`
  a {
    margin-right: ${d(2.5)};
    border: none;
    @media (max-width: ${p.lg}) {
      margin-right: 0;
      width: 100%;
    }
  }

  a:hover {
    border: none;
  }
  ${f} {
    justify-content: center;
    @media (max-width: ${p.lg}) {
      margin: ${d(2)} 0 ${d(.5)};
    }
  }
`,L=t(y).withConfig({displayName:"BundleHeaderBylines"})`
  margin-top: ${d(2)};
  margin-bottom: ${d(5)};

  @media (min-width: ${p.xl}) {
    margin-top: ${d(4)};
    margin-bottom: ${d(6)};
  }
`;L.defaultProps={colorToken:"colors.consumption.lead.standard.accreditation",typeIdentity:"typography.definitions.globalEditorial.accreditation-core"};const X=t(h).withConfig({displayName:"BundleHeaderSubHed"})`
  margin-bottom: ${d(2)};
`;X.defaultProps={colorToken:"colors.discovery.body.white.heading",typeIdentity:"typography.definitions.discovery.subhed-section-primary"},e.exports={BundleHeaderHed:O,BundleHeaderWrapper:v,BundleHeaderSection:T,BundleHeaderHedDekGrid:D,BundleHeaderHedDekBlock:x,BundleHeaderDekText:E,SectionHeaderStyle:C,BundleHeaderFullBleedContainer:S,BundleHeaderFullBleedHedText:I,ButtonGroupWrapper:F,BundleHeaderBylines:L,BundleHeaderSubHed:X}}}]);