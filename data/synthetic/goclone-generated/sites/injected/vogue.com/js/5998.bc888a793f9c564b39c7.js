(globalThis.webpackChunkverso=globalThis.webpackChunkverso||[]).push([[5998],{19876:(e,i,t)=>{const a=t(96540),o=t(62193),l=t(5556),r=t(32485),{useIntl:n}=t(3442),{calculateSpacing:s}=t(26865),{getSlots:d}=t(72416),c=t(15343),g=t(99244),m=t(35864),{Disclaimer:p}=t(74307),u=t(30830),{trackComponent:h}=t(92716),{componentTracking:C,googleAnalytics:b}=t(90090),{CarouselWrapper:y,ChipWrapper:$,EditorCard:f,EditorDescription:S,EditorDetails:T,EditorName:E,EditorResponsiveAsset:k,EditorsPicksCarousel:w,EditorTitle:D,FilterableSummaryListDynamicGridItemLayout:v,FilterableSummaryListGrid:x,FilterableSummaryListWrapper:N,FilterableSummaryListGridFullBleed:P,TitleWrapper:A,TitleToggleChipListWrapper:B}=t(22482),{ArticleGalleryCarouselBtnWrapper:L,ArticleGalleryCarouselButton:G}=t(34751),I=t(20996).A,M={spacing:{sm:s(1.5),xl:s(2)},width:{sm:"60%",lg:"27%",xl:`calc(24% - ${s(1.5)})`,xxl:`calc(21% - ${s(1.5)})`}},F=({affiliateDisclaimer:e,buttonConfig:i,children:t,className:l,carouselControlTheme:s,controlButtonIcon:F,controlPlacement:H,controlPosition:U,dangerousDek:W,dangerousHed:O,defaultToggleChipTitle:R,editor:z,hasBorderBottom:V,hasGridBottomPadding:j,hasCarouselSliderPagination:q,hasControls:K,hasCustomMargin:_,hasCustomSlider:J,hasImpressionTracking:Q,hasModerateSpacingOnCarousel:X,hasModerateSpacingOnMobile:Y,hasNavigationButtonVariation:Z,hasNoHorizontalScrollCarousel:ee,paginationStyle:ie,hasPadding:te,hasPagination:ae,hasProductDisclaimerAlternativeStyle:oe,hasTitleMarginTop:le,hasTitleNoMargin:re,hasToggleGridColor:ne,hasHigherHorizontalPadding:se,sectionTitleVariation:de,selectedToggleChipTitle:ce,shouldAppendFilterInUrl:ge,shouldChipsRedirectOnClick:me,shouldEnableSnowplowTracking:pe,shouldDisplaySingleSlot:ue,shouldHideMarginOnCarousel:he,shouldHideMarginUnderDek:Ce,shouldNotDisplayAllLabel:be,shouldEnableBundleComponentAnalytics:ye,shouldShowDangerousDek:$e,shouldUseInteractiveBrandColor:fe,isFirstProductListingContainer:Se,shouldUseAlternativeTitleStyle:Te,hasCarouselControl:Ee,toggleChipRole:ke,trackingNamespace:we,isDotClickable:De,layout:ve,pos:xe,gridConfig:Ne,groups:Pe,isEditorsPicksCarousel:Ae,hideAffiliateDisclaimer:Be,isPlpCurated:Le,hideDesktopPagination:Ge,isUpcEnabled:Ie,isSeriesNavigation:Me})=>{a.useEffect((()=>{h("FilterableSummaryList")}),[]);const{formatMessage:Fe}=n(),{slots:He,urlData:Ue}=d(t),We=Object.keys(He),[Oe,Re]=a.useState(We),[ze,Ve]=a.useState(Oe[0]),[je,qe]=a.useState(R),Ke=O||W,_e=we?.toggle||O,Je=we?.card||O;if(0===Oe.length)return null;const Qe=Oe.length>1||ue,Xe=i.hasCtaLink?Fe(I.atArticleGalleryCarouselBtnTextWithCtaLink,{categoryName:i.name}):Fe(I.atArticleGalleryCarouselBtnText,{categoryName:i.name}),{isDynamicGridItemLayout:Ye,shouldDisplayDenseGrid:Ze}=Ne||{},ei=()=>a.Children.map(He[ze].props.children,((e,i)=>{const{isTextExternalLink:t,gridItemColSpan:o}=e.props,l=C.addDataSectionTitleAttribute(ye,`${Je}/${ze}/`,i,!1),n=a.cloneElement(e,{analyticsDataAttribute:l});return a.createElement("div",{className:r({"text-external-link":t,"two-col-external-link":t&&2===o,"one-col-external-link":t&&2!==o})},n)})),ii=()=>a.createElement(y,null,a.createElement(p.TextCenterNoTopRule,{isEnabled:!Be&&Ee&&Se,hasHigherHorizontalPadding:se,hasProductDisclaimerAlternativeStyle:oe,disclaimerHtml:e}),a.createElement(u,{hideDesktopPagination:Ge,hasControls:K,hasNavigationButtonVariation:Z,hasPagination:ae,controlButtonIcon:Z?"ArrowIcon":F,shouldHideMarginOnCarousel:he,hasModerateSpacingOnCarousel:X,controlPlacement:H,controlPosition:U,isDotClickable:De,shouldTrackSnowplowEvent:pe,hasPadding:te,hasNoHorizontalScrollCarousel:ee,hasImpressionTracking:Q,paginationStyle:q&&"slider"===ie?ie:"bullet",isPlpCurated:Le,hasCustomSlider:q&&J,dangerousHed:Ke,pos:xe,carouselControlTheme:s,isSeriesNavigation:Me},a.Children.map(He[ze].props.children,((e,i)=>{const t=C.addDataSectionTitleAttribute(ye,`${Je}/${ze}/`,i,!1),o=a.cloneElement(e,{analyticsDataAttribute:t}),l=`${Ke}/${ze}`;return a.createElement(u.CarouselItem,{...ye,...M,key:`${ze}-${i}`,carouselTitle:l,carouselItemIndex:i,carouselItemName:e.props.dangerousHed,pos:xe,isUpcEnabled:Ie,isSeriesNavigation:Me},o)}))),i.showButton&&i.url&&a.createElement(L,null,a.createElement("div",{className:"more-products"},a.createElement(G,{className:"article-gallery__more-button",label:Xe,btnStyle:"outlined",ariaLabel:Xe,href:i.hasCtaLink?i.url:`/products/shop${i.url}`,inputKind:"link"}))));return a.useEffect((()=>{{const e=decodeURIComponent(window?.location?.hash),i=Oe.findIndex((i=>`#${i.toLowerCase()}`===e.toLowerCase()));Ve(Oe[i>=0?i:0])}}),[Oe]),a.createElement(N,{className:l,hasToggleGridColor:ne,hasPadding:te,hasBorderBottom:V,isSeriesNavigation:Me},a.createElement(B,{hasDangerousDek:$e&&W,hasCustomMargin:_,shouldUseAlternativeTitleStyle:Te,shouldUseInteractiveBrandColor:fe},Ke&&a.createElement(A,{className:"section-title",hasPadding:te,hasTitleMarginTop:le,as:m[de],dangerousHed:O,dangerousDek:W,hasTitleNoMargin:re,affiliateDisclaimer:e,shouldHideMarginUnderDek:Ce,hasHigherHorizontalPadding:se,hasProductDisclaimerAlternativeStyle:oe}),"GridFourColumns"===ve&&a.createElement(p.TextCenterNoTopRule,{isEnabled:!Be&&Se,disclaimerHtml:e}),Qe&&a.createElement($,{className:"clip-list",hasToggleGridColor:ne,hasPadding:te,hasModerateSpacingOnMobile:Y},a.createElement(g,{contentAlign:"center",layout:"nowrap",hasToggleGridColor:ne,label:je},Oe.map(((e,i)=>{const t=C.addDataSectionTitleAttribute(ye,`${_e}/${e}`),o=function(e){return Pe?.find((i=>i?.label===e))?.items?.length}(e),l=e===ze;return be&&"All"===e?null:a.createElement(c,{index:i,analyticsDataAttribute:t,key:e,isChecked:l,hasToggleGridColor:ne,onChange:i=>((e,i)=>{var t;Ve(i),ue&&(e.detail.checked?(Re([i]),ce&&qe(ce)):(Ve(We[0]),Re(We),qe(R))),t=i,b.emitUniqueGoogleTrackingEvent("toggle-click",{clickText:t,clickType:"body"})})(i,e),isAnchorUrl:ge,redirectUrl:Ue[i],shouldUrlRedirect:me,shouldDisplaySingleChip:ue,shouldTrackSnowplowEvent:pe,role:ke,totalCount:o,sectionTitle:O},e)}))))),Ae&&!o(z)?a.createElement(w,null,a.createElement(f,null,z.editorPhoto&&a.createElement(k,{...z.editorPhoto}),a.createElement(T,null,a.createElement(E,null,z.name),a.createElement(D,null,z.title)),a.createElement(S,null,z.editorNote)),ii()):function(){switch(ve){case"GridFourColumns":return Ye?a.createElement(v,{shouldDisplayDenseGrid:Ze,hasGridBottomPadding:j,isUpcEnabled:Ie},ei()):a.createElement(x,{isUpcEnabled:Ie},ei());case"FullBleed":return a.createElement("div",null,ei());case"FullBleedSideBySideContent":return a.createElement(P,null,ei());default:return ii()}}())};F.propTypes={affiliateDisclaimer:l.string,buttonConfig:l.object,carouselControlTheme:l.string,children:l.node.isRequired,className:l.string,controlButtonIcon:l.oneOf(["ChevronIcon","ArrowIcon"]),controlPlacement:l.oneOf(["right","space-between"]),controlPosition:l.oneOf(["top","bottom","center"]),dangerousDek:l.string,dangerousHed:l.string,defaultToggleChipTitle:l.string,editor:l.object,gridConfig:l.object,groups:l.array,hasBorderBottom:l.bool,hasCarouselControl:l.bool,hasCarouselSliderPagination:l.bool,hasControls:l.bool,hasCustomMargin:l.bool,hasCustomSlider:l.bool,hasGridBottomPadding:l.bool,hasHigherHorizontalPadding:l.bool,hasImpressionTracking:l.bool,hasModerateSpacingOnCarousel:l.bool,hasModerateSpacingOnMobile:l.bool,hasNavigationButtonVariation:l.bool,hasNoHorizontalScrollCarousel:l.bool,hasPadding:l.bool,hasPagination:l.bool,hasProductDisclaimerAlternativeStyle:l.bool,hasTitleMarginTop:l.bool,hasTitleNoMargin:l.bool,hasToggleGridColor:l.bool,hideAffiliateDisclaimer:l.bool,hideDesktopPagination:l.bool,isDotClickable:l.bool,isEditorsPicksCarousel:l.bool,isFirstProductListingContainer:l.bool,isPimCollectionContainer:l.bool,isPlpCurated:l.bool,isSeriesNavigation:l.bool,isUpcEnabled:l.bool,layout:l.string,paginationStyle:l.string,pos:l.number,sectionTitleVariation:l.string,selectedToggleChipTitle:l.string,shouldAppendFilterInUrl:l.bool,shouldChipsRedirectOnClick:l.bool,shouldDisplaySingleSlot:l.bool,shouldEnableBundleComponentAnalytics:l.bool,shouldEnableSnowplowTracking:l.bool,shouldHideMarginOnCarousel:l.bool,shouldHideMarginUnderDek:l.bool,shouldNotDisplayAllLabel:l.bool,shouldShowDangerousDek:l.bool,shouldUseAlternativeTitleStyle:l.bool,shouldUseInteractiveBrandColor:l.bool,toggleChipRole:l.string,trackingNamespace:l.shape({toggle:l.string,card:l.string})},F.displayName="FilterableSummaryList",F.defaultProps={buttonConfig:{name:"",showButton:!1,url:""},carouselControlTheme:"",controlButtonIcon:"ChevronIcon",controlPlacement:"space-between",controlPosition:"center",hasCarouselControl:!1,hasControls:!0,hasCustomMargin:!1,hasHigherHorizontalPadding:!1,hasImpressionTracking:!1,hasNoHorizontalScrollCarousel:!1,hasPagination:!0,hasTitleMarginTop:!1,hideAffiliateDisclaimer:!1,isDotClickable:!1,isEditorsPicksCarousel:!1,isFirstProductListingContainer:!1,shouldAppendFilterInUrl:!0,shouldChipsRedirectOnClick:!1,shouldDisplaySingleSlot:!1,shouldEnableBundleComponentAnalytics:!1,shouldNotDisplayAllLabel:!1,shouldUseAlternativeTitleStyle:!1,shouldUseInteractiveBrandColor:!1},F.displayName="FilterableSummaryList",e.exports=F},15998:(e,i,t)=>{const{asConfiguredComponent:a}=t(12892),o=t(19876);e.exports=a(o,"FilterableSummaryList")},22482:(e,i,t)=>{const{css:a,default:o}=t(75999),{calculateSpacing:l,minScreen:r,maxScreen:n,minMaxScreen:s,getColorToken:d,getTypographyStyles:c,getColorStyles:g}=t(26865),{SectionTitleDivider:m}=t(33500),{CarouselControlButton:p,CarouselList:u,CarouselWrapper:h}=t(44802),C=t(86659),{BREAKPOINTS:b}=t(96472),y=t(86157),{ToggleButton:$}=t(18161),{SummaryItemContent:f}=t(68116),{SummaryItemHedBase:S}=t(36211),T=o(C.EvenFour).withConfig({displayName:"FilterableSummaryListGrid"})`
  &.grid-even.grid-items-4 {
    ${r(b.md)} {
      grid-template-columns: repeat(4, minmax(0, 1fr));
    }
  }

  &&& {
    .grid--item:has(.text-external-link) {
      display: grid;
      align-items: center;
    }
    ${({isUpcEnabled:e})=>e&&`\n      ${s(0,b.md)} {\n        grid-template-columns: repeat(2, minmax(0, 1fr));\n        \n          padding-right: ${l(2)};\n          padding-left: ${l(2)};\n          column-gap: ${l(1)};\n        \n      }\n      \n        padding-right: ${l(3)};\n        padding-left: ${l(3)};\n        column-gap: ${l(2)};\n      \n    `}
  }

  &.grid-even {
    ${s(0,b.md)} {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      padding-right: ${l(3)};
      padding-left: ${l(3)};
    }
    padding-right: ${l(4)};
    padding-left: ${l(4)};
  }

  &.grid {
    row-gap: ${l(6)};
  }
`,E=o(C.EvenFour).withConfig({displayName:"FilterableSummaryListGridFullBleed"})`
  &.grid-even.grid-items-4 {
    ${s(0,b.md)} {
      grid-template-columns: repeat(1, minmax(0, 1fr));
      padding-top: ${l(3)};
      padding-right: ${l(1)};
      padding-left: ${l(1)};
    }
    grid-template-columns: repeat(1, minmax(0, 1fr));
    padding: ${l(3)};
    padding-left: 0;
    row-gap: ${l(4)};
  }
`,k=o(C.DynamicGridItemLayout).withConfig({displayName:"FilterableSummaryListDynamicGridItemLayout"})`
  &.grid-even.grid-items-4 {
    ${r(b.md)} {
      grid-template-columns: repeat(4, minmax(0, 1fr));
    }
  }

  &&& {
    .grid--item:has(.text-external-link) {
      display: grid;
      align-items: center;
    }

    ${n(b.md)} {
      .two-col-external-link,
      .one-col-external-link {
        padding-right: ${l(1)};
        padding-left: ${l(1)};
      }
    }
    ${r(b.lg)} {
      .two-col-external-link {
        padding-right: ${l(6)};
        padding-left: ${l(6)};
      }

      .one-col-external-link {
        padding-right: ${l(2)};
        padding-left: ${l(2)};
      }
    }
    ${({isUpcEnabled:e})=>e&&`\n      ${s(0,b.md)} {\n        grid-template-columns: repeat(2, minmax(0, 1fr));\n        \n          padding-right: ${l(2)};\n          padding-left: ${l(2)};\n          column-gap: ${l(1)};\n        \n      }\n      \n        padding-right: ${l(3)};\n        padding-left: ${l(3)};\n        column-gap: ${l(2)};\n      \n    `}
  }

  &.grid-even {
    ${s(0,b.md)} {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      padding-right: ${l(3)};
      padding-left: ${l(3)};
    }
    padding-right: ${l(4)};
    padding-left: ${l(4)};
  }

  &.grid {
    row-gap: ${l(6)};
    ${({shouldDisplayDenseGrid:e=!0})=>!e&&"grid-auto-flow:row;"}

    ${({hasGridBottomPadding:e=!1})=>e&&`padding-bottom:${l(8)};`}
  }
`,w=o.section.withConfig({displayName:"FilterableSummaryListWrapper"})`
  ${({theme:e,hasBorderBottom:i})=>i&&`border-bottom: 1px solid ${d(e,"colors.consumption.lead.standard.divider")};`}

  ${({hasPadding:e,hasToggleGridColor:i,isSeriesNavigation:t})=>e&&!i&&`padding: ${t?`${l(4)} 0 0`:`${l(4)} 0 ${l(4)}`};`}
`,D=o.div.withConfig({displayName:"TitleToggleChipListWrapper"})`
  ${m} {
    ${({hasDangerousDek:e,hasCustomMargin:i})=>!e&&i?`margin-bottom: ${l(0)};`:`margin-bottom: ${l(5)};`}
  }
  ${({shouldUseAlternativeTitleStyle:e})=>e&&a`
      .section-title {
        margin: 0;
        border-top: none;
        padding-top: 0;

        @media (max-width: ${b.md}) {
          h2 {
            text-align: center;
          }
        }
      }

      @media (max-width: ${b.md}) {
        .list-wrapper {
          overflow-y: hidden;
          overflow-x: scroll;

          &::-webkit-scrollbar {
            display: none;
          }
        }
      }

      @media (min-width: ${b.md}) {
        ${g("border-color","colors.consumption.lead.standard.context-signature")};

        display: flex;
        align-items: center;
        border-top: 2px solid;
        gap: 2rem;

        .clip-list {
          margin: 0;

          .list-wrapper {
            padding: 0;
            gap: ${l(3)};

            button {
              border-radius: 0;
              background: none;
              padding: 0.2rem 0;
              font-size: 13px;
              font-weight: bold;

              &[aria-checked='false'] {
                ${g("color","colors.interactive.base.border")};
              }

              &[aria-checked='true'] {
                ${g("color","colors.interactive.base.black")};
                border-bottom: 1px solid;
              }

              &:hover,
              &:focus {
                box-shadow: none;
              }
            }
          }
        }
      }
    `}

  ${$} {
    ${({shouldUseInteractiveBrandColor:e})=>e?a`
            &[aria-checked='false'] {
              background-color: rgba(
                ${d("colors.interactive.base.brand-secondary",{rgbOnly:!0})},
                0.2
              );
            }
          `:`&[aria-checked='false'] {\n          ${g("color","colors.interactive.base.black")}\n      }`}
  }
`,v=o.div.withConfig({displayName:"TitleWrapper"})`
  ${({hasTitleMarginTop:e})=>{const i=l(4);return`margin: ${e?i:"0"} 0 ${i} 0;`}}

  ${({shouldHideMarginUnderDek:e})=>e&&"margin-bottom: 0;"};
  ${({hasPadding:e})=>e&&`padding-left: ${l(3)};\n    padding-right:  ${l(3)};\n   `}
  ${({hasTitleNoMargin:e})=>e&&"margin: 0;"}
`,x=o.div.withConfig({displayName:"ChipWrapper"})`
  ${({hasToggleGridColor:e})=>e?`padding-bottom: ${l(4)};`:`margin: ${l(4)} 0 0 0;`}
  ${n(b.md)} {
    ${({hasModerateSpacingOnMobile:e})=>e&&`margin: ${l(2)} 0 0 0;`}
  }
`,N=o.div.withConfig({displayName:"CarouselWrapper"})`
  ${p} {
    margin-top: 1rem;

    &:disabled {
      display: none;
    }
  }

  ${u} {
    ${n(b.md)} {
      scroll-padding: ${l(3)};
    }
  }

  ${f} {
    ${S} {
      @media (max-width: ${b.md}) {
        ${({theme:e})=>c(e,"typography.definitions.discovery.hed-core-secondary")};
      }
    }
  }
`,P=o.section.withConfig({displayName:"EditorsPicksCarousel"})`
  display: grid;
  grid-template-columns: 100%;
  margin-top: ${l(4)};
  overflow-x: hidden;
  @media (min-width: ${b.lg}) {
    grid-column-gap: ${l(4)};
    grid-template-columns: calc(20% - ${l(4)}) 80%;
    ${h} {
      margin-top: 0;
    }
  }
  ${u} {
    margin: 0;
  }
`,A=o.div.withConfig({displayName:"EditorCard"})`
  display: grid;
  grid-template-columns: auto 1fr;
  align-items: center;
  @media (min-width: ${b.lg}) {
    grid-template-columns: 1fr;
    grid-template-rows: repeat(3, max-content);
    margin: ${l(4)} 0;
  }
`,B=o(y).withConfig({displayName:"EditorResponsiveAsset"})`
  border-radius: 50%;
  width: 80px;
  height: 80px;
`,L=o.div.withConfig({displayName:"EditorDetails"})`
  margin-left: ${l(1)};
  @media (min-width: ${b.lg}) {
    grid-column: 1;
    margin: ${l(1)} 0 0;
  }
`,G=o.div.withConfig({displayName:"EditorName"})`
  ${({theme:e})=>c(e,"typography.definitions.consumptionEditorial.subhed-aux-secondary")};
`,I=o.div.withConfig({displayName:"EditorTitle"})`
  ${({theme:e})=>c(e,"typography.definitions.globalEditorial.accreditation-feature")};
`,M=o.div.withConfig({displayName:"EditorDescription"})`
  grid-column: 1 / span 2;
  margin-top: ${l(1.5)};
  ${({theme:e})=>c(e,"typography.definitions.consumptionEditorial.description-embed")}
  @media (min-width: ${b.lg}) {
    margin-top: ${l(2.5)};
  }
`;e.exports={CarouselWrapper:N,ChipWrapper:x,EditorCard:A,EditorDescription:M,EditorDetails:L,EditorName:G,EditorResponsiveAsset:B,EditorsPicksCarousel:P,EditorTitle:I,FilterableSummaryListDynamicGridItemLayout:k,FilterableSummaryListGrid:T,FilterableSummaryListWrapper:w,FilterableSummaryListGridFullBleed:E,TitleWrapper:v,TitleToggleChipListWrapper:D}},20996:(e,i,t)=>{const a=t(3442);i.A=(0,a.defineMessages)({atArticleGalleryCarouselBtnText:{id:"FilterableSummaryList.AtArticleGalleryCarouselBtnText",defaultMessage:"VIEW ALL {categoryName}",description:"Article and Gallery carousel button text"},atArticleGalleryCarouselBtnTextWithCtaLink:{id:"FilterableSummaryList.AtArticleGalleryCarouselBtnTextWithCtaLink",defaultMessage:"{categoryName}",description:"Article and Gallery carousel button text for cta link"}})},15595:(e,i,t)=>{const a=t(96540),o=t(5556),{trackComponent:l}=t(92716),r=({children:e,name:i})=>{if(a.useEffect((()=>{l("Slot")}),[]),!i)throw new Error("A slot must contain a name!");return e};r.propTypes={children:o.node.isRequired,name:o.string.isRequired},e.exports={Slot:r,getSlots:(e,i=[])=>{const t=new Set(i),o={};let l;const n=[];return a.Children.forEach(e,(e=>{l=e.props.name,n.push(e.props.url),e.type===r&&l&&(0===t.size||t.has(l))&&(o[l]=e)})),{slots:o,urlData:n}}}},72416:(e,i,t)=>{e.exports=t(15595)}}]);