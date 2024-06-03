(()=>{var e,t,o,a={56141:(e,t,o)=>{const a=o(5556),i=o(96540),r=o(84446),{trackComponent:n}=o(92716),l=({dangerousDek:e,dangerousHed:t,items:o,dangerousCategoryTitle:a,shouldEnableBundleComponentAnalytics:l})=>{i.useEffect((()=>{n("BestStories")}),[]);const s=o.slice(0,3),d=o.slice(3,8);return i.createElement(r,{dangerousHed:t,dangerousDek:e,dangerousCategoryTitle:a,items:o,shouldEnableBundleComponentAnalytics:l,sumCollageFourItems:s,sumListItems:d})};l.propTypes={dangerousCategoryTitle:a.string,dangerousDek:a.string,dangerousHed:a.string,items:a.array,shouldEnableBundleComponentAnalytics:a.bool},l.defaultProps={dangerousCategoryTitle:"Most Recent",dangerousDek:"",dangerousHed:"Todays's Pick",items:[],shouldEnableBundleComponentAnalytics:!1},l.displayName="BestStories",e.exports=l},31498:(e,t,o)=>{const{asConfiguredComponent:a}=o(12892),i=o(56141);e.exports=a(i,"BestStories")},59331:(e,t,o)=>{const a=o(5556),i=o(96540),{Wrapper:r}=o(62077),{BundleBodyClamp:n,BundleBodyContainer:l}=o(62077),{trackComponent:s}=o(92716),d=({body:e,isCollapsible:t,numberOfLinesToClamp:o,shouldOverrideSpacing:a,shouldOverrideTypeToken:d})=>(i.useEffect((()=>{s("BundleBody")}),[]),i.createElement(r,null,t?i.createElement(n,{isCollapsible:t,lines:o,className:"body__container"},i.createElement(l,{body:e,className:"article__body",shouldOverrideTypeToken:d,shouldOverrideSpacing:a})):i.createElement(l,{body:e,className:"body__container article__body",shouldOverrideTypeToken:d,shouldOverrideSpacing:a})));d.defaultProps={isCollapsible:!1,numberOfLinesToClamp:2,shouldOverrideSpacing:!1,shouldOverrideTypeToken:!1},d.propTypes={body:a.array.isRequired,isCollapsible:a.bool,numberOfLinesToClamp:a.number,shouldOverrideSpacing:a.bool,shouldOverrideTypeToken:a.bool},d.displayName="BundleBody",e.exports=d},16339:(e,t,o)=>{const{asConfiguredComponent:a}=o(12892),i=o(59331);e.exports=a(i,"BundleBody")},97727:(e,t,o)=>{const a=o(32485),i=o(96540),r=o(5556),{injectIntl:n}=o(3442),{connect:l}=o(67851),s=o(64930),d=o(35864),{TEASER_VARIATIONS:m}=o(21221),{trackComponent:c}=o(92716),{Dek:u,Hed:p,Wrapper:g,Container:h,ContainerWithMargins:y,Content:b}=o(79130),f=e=>{const t=e?.toString().split("|")||[],o=Object.keys(m);return!!t.find((e=>o.includes(e)))},C=({dangerousDek:e,dangerousHed:t,functionalTags:o,hasBottomMargin:r,hasGridWithMargins:n,hasTopMargin:l,isSpecialTheme:m,items:C,shouldHaveTeaser:S,shouldUseBundleData:$,shouldHideCNEVideoDek:w})=>{i.useEffect((()=>{c("CNEVideo")}),[]);const k=!f(o);return C?.map(((c,C)=>{const{scriptUrl:v,hed:T,dek:x,animationClip:I,categories:B,isLive:E,title:D}=c||{},H=$&&e,N=(({hasGridWithMargins:e})=>{let t=h;return e&&(t=y),t})({hasGridWithMargins:n});return i.createElement(N,{key:C,className:a({"verso-bundle-cne-embed--grid-with-margins":n}),hasTeaser:f(o)},i.createElement(g,{hasBottomMargin:r,hasTopMargin:l,isSpecialTheme:m},t&&i.createElement(d,{dangerousHed:t,dangerousDek:e,hasDividerAbove:!0,hasDividerBelow:!0,textAlign:"center","data-testid":"section-title"}),v&&i.createElement(s,{animationClip:I,categories:B,isLive:E,scriptUrl:v,shouldHaveTeaser:S,title:D}),!w&&k&&(T||x||H)&&i.createElement(b,null,H?i.createElement(u,{dangerouslySetInnerHTML:{__html:e}}):i.createElement(i.Fragment,null,T&&i.createElement(p,{className:"hed"},T),x&&i.createElement(u,{className:"dek"},x)))))}))};C.propTypes={dangerousDek:r.string,dangerousHed:r.string,functionalTags:r.string,hasBottomMoargin:r.bool,hasGridWithMargins:r.bool,hasTopMoargin:r.bool,isSpecialTheme:r.bool,items:r.array,shouldHaveTeaser:r.bool,shouldHideCNEVideoDek:r.bool,shouldUseBundleData:r.bool},C.defaultProps={hasBottomMoargin:!1,hasGridWithMargins:!1,hasTopMoargin:!1,isSpecialTheme:!1,items:[],shouldHaveTeaser:!1,shouldHideCNEVideoDek:!1,shouldUseBundleData:!1},C.displayName="CNEVideo",e.exports=l((e=>{const{functionalTags:t}=e.coreDataLayer?.content||{};return{functionalTags:t}}))(n(C))},86630:(e,t,o)=>{e.exports=o(97727)},79130:(e,t,o)=>{const{default:a,css:i}=o(75999),{BREAKPOINTS:r}=o(96472),{applyGridSpacing:n,cssVariablesGrid:l}=o(1123),{calculateSpacing:s,getTypographyStyles:d,getColorStyles:m}=o(26865),{SectionTitleRoot:c,SectionTitleHed:u}=o(33500),p=a.div.withConfig({displayName:"Container"})`
  figure {
    max-width: 75%;
  }
`,g=a.div.withConfig({displayName:"ContainerWithMargins"})`
  ${l()}
  ${n("padding")}

  figure {
    max-width: 100%;
  }
  @media (min-width: ${r.xxl}) {
    margin: 0 auto;
    max-width: ${s(200)};
    ${({hasTeaser:e})=>e&&"max-width: inherit;"}
  }
`,h=a.div.withConfig({displayName:"Dek"})`
  ${({theme:e})=>d(e,"typography.definitions.consumptionEditorial.body-core")};

  align-items: center;
  margin: auto 25%;
  text-align: center;

  a {
    ${({theme:e})=>m(e,"color","colors.interactive.base.black")};
  }

  @media (max-width: ${r.md}) {
    margin: auto 0;
  }
`,y=a.div.withConfig({displayName:"Hed"})`
  ${({theme:e})=>d(e,"typography.definitions.consumptionEditorial.hed-standard")};

  align-items: center;
  margin: auto 25% ${s(4)};
  text-align: center;

  @media (max-width: ${r.md}) {
    margin: auto 0 ${s(4)};
  }
`,b=i`
  margin-top: 3.5rem;
`,f=i`
  margin-bottom: 3.5rem;
`,C=a.div.withConfig({displayName:"Wrapper"})`
  ${({hasTopMargin:e})=>e&&b}
  ${({hasBottomMargin:e})=>e&&f}

  figure {
    margin-bottom: ${s(6)};

    @media (max-width: ${r.md}) {
      margin-bottom: ${s(3)};
    }
  }

  ${c} {
    ${({isSpecialTheme:e,theme:t})=>e&&`\n      ${m(t,"background-color","colors.consumption.lead.special.background")};\n      `}

    ${u} {
      ${({isSpecialTheme:e,theme:t})=>e&&`${m(t,"color","colors.background.white")};`}
    }
  }
`,S=a.div.withConfig({displayName:"Content"})`
  display: flex;
  flex-direction: column;
  align-items: center;

  @media (max-width: ${r.md}) {
    .hed {
      margin: auto 5% 20px;
    }

    .dek {
      margin: auto 5%;
    }
  }
`;h.displayName="Dek",y.displayName="Hed",e.exports={Dek:h,Hed:y,Wrapper:C,Content:S,Container:p,ContainerWithMargins:g}},12177:(e,t,o)=>{const a=o(96540),i=o(5556),{useIntl:r}=o(3442),n=o(68535).A,{AllFiction:l,AllFictionDesktop:s,AllFictionMobile:d,AllFictionFooter:m,AllFictionViewMore:c}=o(73618),u=o(91706),{Circle:p}=o(62930),g=(e,t,o=1)=>o*e>=t,h=({dangerousHed:e,hasBorderOnMobileAndTabletOnly:t,hasBorderOnMobileOnly:o,hasItemsRule:i,hideIssueDate:h,hideRubricItemSummary:y,sectionTitleVariation:b,shouldHideContributors:f,shouldHidePublishDate:C,mobileSummaryItemVariation:S,mobileSummaryItemVerticalAlign:$,items:w,paginatedContainerPosition:k,pageNumber:v,pageSize:T,totalResults:x,showViewMoreButton:I})=>{const B=r(),E=(e=>2===e.length?u.TwoColumns:e.length%4==0?u.FourColumns:u.ThreeColumns)(w),[D,H]=a.useState(w),[N,P]=a.useState(""),[M,L]=a.useState(!1),[F,A]=a.useState({currentPage:v,itemsCount:w.length,isLastPage:g(T,x,v)});if(a.useEffect((()=>{P(window.location.href.split(/[?#]/)[0])}),[]),x<2)return null;const{isLastPage:R,currentPage:_}=F,V={dangerousHed:e,hasBorderOnMobileAndTabletOnly:t,hasItemsRule:i,hideIssueDate:h,hideRubricItemSummary:y,sectionTitleVariation:b,shouldHideContributors:f,shouldHidePublishDate:C,hasBorderOnMobileOnly:o,items:D};return a.createElement(l,null,a.createElement(s,{as:E,...V}),a.createElement(d,{as:E,...V,summaryItemVariation:S,sideBySideVerticalAlign:$}),I&&!R&&a.createElement(m,null,a.createElement(c,{href:!M&&`${N}?page=${_+1}`,onClick:!M&&(e=>{e.preventDefault();const{currentPage:t}=F,o=t+1,a=`${window.location.href.split(/[?#]/)[0]}?page=${o}&container=${k}&format=json`;return L(!0),fetch(a).then((e=>e.json())).then((({bundle:e})=>{const{items:t,totalResults:a}=e.containers[0],i=D.concat(t);H(i),A({currentPage:o,itemsCount:i.length,isLastPage:g(T,a,o)}),L(!1)})).catch((e=>{L(!1),console.warn(e)}))}),title:B.formatMessage(n.viewMoreText)},B.formatMessage(n.viewMoreText),M&&a.createElement(p,{height:"20px",width:"20px",margin:"0"}))))};h.propTypes={dangerousHed:i.string.isRequired,hasBorderOnMobileAndTabletOnly:i.bool,hasBorderOnMobileOnly:i.bool,hasItemsRule:i.bool,hideIssueDate:i.bool,hideRubricItemSummary:i.bool,items:i.arrayOf(i.shape({categories:i.shape({tags:i.array}),dangerousDek:i.string,dangerousHed:i.string,image:i.object,url:i.string})).isRequired,mobileSummaryItemVariation:i.string,mobileSummaryItemVerticalAlign:i.oneOf(["top","center"]),pageNumber:i.number,pageSize:i.number.isRequired,paginatedContainerPosition:i.number,sectionTitleVariation:i.string,shouldHideContributors:i.bool,shouldHidePublishDate:i.bool,showViewMoreButton:i.bool,totalResults:i.number.isRequired},h.defaultProps={hasBorderOnMobileAndTabletOnly:!0,hasBorderOnMobileOnly:!1,hasItemsRule:!1,hideIssueDate:!1,hideRubricItemSummary:!0,mobileSummaryItemVariation:"SideBySideDense",mobileSummaryItemVerticalAlign:"center",pageNumber:1,sectionTitleVariation:"LineAboveLineBelowTextCenter",showViewMoreButton:!1},e.exports=h},18814:(e,t,o)=>{const{asConfiguredComponent:a}=o(12892),{asThemedComponent:i}=o(20223),r=o(12177);e.exports=i(a(r,"ContributorAllFiction"))},73618:(e,t,o)=>{const{default:a}=o(75999),{calculateSpacing:i,getColorToken:r,minScreen:n,maxScreen:l,getTypographyStyles:s}=o(26865),{BREAKPOINTS:d}=o(96472),{maxThresholds:m}=o(99906),{SummaryItemContent:c,SummaryItemWrapper:u}=o(68116),{SectionTitleRoot:p}=o(33500),{SummaryCollectionGridSummaryItem:g,SummaryCollectionGridItems:h}=o(4534),y=a.div.withConfig({displayName:"AllFictionFooter"})`
  display: flex;
  justify-content: center;
  margin-top: ${i(4)};
`,b=a.a.withConfig({displayName:"AllFictionViewMore"})`
  ${s("typography.definitions.foundation.link-primary")}

  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid ${r("colors.discovery.body.white.accent")};
  min-width: ${i(20)};
  height: ${i(6)};
  text-decoration: none;
  ${({theme:e})=>e&&`\n      background: ${r(e,"colors.discovery.lead.secondary.background")};\n      color: ${r(e,"colors.interactive.base.black")};\n  `}

  :hover {
    ${({theme:e})=>e&&`\n      background: ${r(e,"colors.interactive.base.black")};\n      color: ${r(e,"colors.interactive.base.white")};\n  `}
  }
`,f=a.div.withConfig({displayName:"AllFictionDesktop"})``,C=a.div.withConfig({displayName:"AllFictionMobile"})`
  ${h} {
    ${u}:last-child {
      border-bottom: none;
    }
  }
`,S=a.section.withConfig({displayName:"ContributorAllFiction"})`
  ${({theme:e})=>e&&`background: ${r(e,"colors.discovery.lead.secondary.background")}; }`}
  padding-top: ${i(4)};

  ${p} {
    margin-bottom: ${i(1)};
    border-top: 1px solid ${r("colors.discovery.body.white.accent")};
    border-bottom: 1px solid
      ${r("colors.discovery.body.white.accent")};

    ${n(`${m.lg+1}px`)} {
      margin-bottom: ${i(4)};
    }
  }

  ${c} {
    margin-bottom: 0;
  }

  ${f} {
    ${l(`${m.lg}px`)} {
      display: none;
    }
  }

  ${C} {
    ${n(`${m.lg+1}px`)} {
      display: none;
    }
    ${l(`${m.lg}px`)} {
      display: block;
    }
  }

  ${g} {
    &:not(.summary-item--layout-placement-side-by-side-mobile-only) {
      .summary-item__hed {
        ${n(d.md)} {
          ${({theme:e})=>s(e,"typography.definitions.discovery.hed-core-secondary")};
        }
      }
    }
  }
`;e.exports={AllFiction:S,AllFictionDesktop:f,AllFictionMobile:C,AllFictionFooter:y,AllFictionViewMore:b}},68535:(e,t,o)=>{const a=o(3442);t.A=(0,a.defineMessages)({viewMoreText:{id:"FeaturedContributorAllFiction.ViewMore",defaultMessage:"View more",description:"View more all fiction in featured contributor page"}})},48206:(e,t,o)=>{const a=o(96540),i=o(5556),{useIntl:r}=o(3442),n=o(91706),{ContributorCollection:l,ContributorCollectionDesktop:s,ContributorCollectionMobile:d,ContributorCollectionViewMore:m,ContributorCollectionFooter:c}=o(81627),u=o(37261).A,{Circle:p}=o(62930),g=(e,t,o=1)=>o*e>=t,h=({dangerousHed:e,hasBorderOnMobileAndTabletOnly:t,hasBorderOnMobileOnly:o,hasItemsRule:i,hideAuthorByline:h,hideIssueDate:y,hideRuleFromMobile:b,items:f,sectionTitleVariation:C,shouldHideDangerousDekMobileOnly:S,shouldHidePublishDate:$,shouldShowAllContentWhenDense:w,showViewMoreButton:k,summaryItemVariationForMobile:v,paginatedContainerPosition:T,pageNumber:x,limit:I,totalResults:B})=>{const E=r(),D=(e=>2===e.length?n.TwoColumns:e.length%4==0?n.FourColumns:n.ThreeColumns)(f),[H,N]=a.useState(f),[P,M]=a.useState(""),[L,F]=a.useState(!1),[A,R]=a.useState({currentPage:x,isLastPage:g(I,B,x)});a.useEffect((()=>{M(window.location.href.split(/[?#]/)[0])}),[]);const{isLastPage:_,currentPage:V}=A;return a.createElement(l,null,a.createElement(s,{as:D,dangerousHed:e,hasBorderOnMobileAndTabletOnly:t,hasBorderOnMobileOnly:o,hasItemsRule:i,hideAuthorByline:h,hideIssueDate:y,items:H,sectionTitleVariation:C,shouldHidePublishDate:$}),a.createElement(d,{as:D,dangerousHed:e,hasBorderOnMobileAndTabletOnly:t,hasBorderOnMobileOnly:o,hasItemsRule:i,hideAuthorByline:h,hideIssueDate:y,hideRuleFromMobile:b,items:H,sectionTitleVariation:C,shouldHideDangerousDekMobileOnly:S,shouldHidePublishDate:$,shouldShowAllContentWhenDense:w,summaryItemVariation:v}),k&&!_&&a.createElement(c,null,a.createElement(m,{href:!L&&`${P}?page=${V+1}`,onClick:!L&&(e=>{e.preventDefault();const{currentPage:t}=A,o=t+1,a=`${window.location.href.split(/[?#]/)[0]}?page=${o}&container=${T}&format=json`;return F(!0),fetch(a).then((e=>e.json())).then((({bundle:e})=>{const{items:t,totalResults:o}=e.containers[0];return N(H.concat(t)),o})).then((e=>{R({currentPage:o,isLastPage:g(I,e,o)}),F(!1)})).catch((e=>{F(!1),console.warn(e)}))}),title:E.formatMessage(u.viewMoreText)},E.formatMessage(u.viewMoreText),L&&a.createElement(p,{height:"20px",width:"20px",margin:"0"}))))};h.propTypes={dangerousHed:i.string.isRequired,hasBorderOnMobileAndTabletOnly:i.bool,hasBorderOnMobileOnly:i.bool,hasItemsRule:i.bool,hideAuthorByline:i.bool,hideIssueDate:i.bool,hideRuleFromMobile:i.bool,items:i.arrayOf(i.shape({categories:i.shape({tags:i.array}),dangerousDek:i.string,dangerousHed:i.string,image:i.object,url:i.string})).isRequired,limit:i.number.isRequired,pageNumber:i.number,paginatedContainerPosition:i.number,sectionTitleVariation:i.string,shouldHideDangerousDekMobileOnly:i.bool,shouldHidePublishDate:i.bool,shouldShowAllContentWhenDense:i.bool,showViewMoreButton:i.bool,summaryItemVariationForMobile:i.string,totalResults:i.number.isRequired},h.defaultProps={hasBorderOnMobileOnly:!1,hasItemsRule:!1,hideAuthorByline:!1,hideIssueDate:!1,pageNumber:1,sectionTitleVariation:"LineAboveLineBelowTextCenter",summaryItemVariationForMobile:"SideBySideDense"},e.exports=h},63505:(e,t,o)=>{const{asConfiguredComponent:a}=o(12892),{asThemedComponent:i}=o(20223),r=o(48206);e.exports=i(a(r,"ContributorCollectionItems"))},81627:(e,t,o)=>{const{default:a}=o(75999),{maxScreen:i,minScreen:r,calculateSpacing:n,getColorToken:l,getTypographyStyles:s}=o(26865),{BREAKPOINTS:d}=o(96472),{maxThresholds:m}=o(99906),{SectionTitleRoot:c}=o(33500),{SummaryCollectionGridSummaryItem:u,SummaryCollectionGridItems:p}=o(4534),{SummaryItemAssetContainer:g,SummaryItemWrapper:h}=o(68116),{SummaryItemBaseByline:y}=o(277),b=a.div.withConfig({displayName:"ContributorContributorCollectionDesktop"})`
  ${y} {
    ${({hideAuthorByline:e})=>e&&"display: none"}
  }
`,f=a.div.withConfig({displayName:"ContributorContributorCollectionMobile"})`
  ${g} {
    width: ${n(12.5)};
  }
  ${h} {
    grid-template-columns: auto auto ${n(12.5)};
  }

  ${p} {
    grid-template-columns: none;

    ${h}:last-child {
      border-bottom: none;
    }
  }
`,C=a.div.withConfig({displayName:"ContributorCollectionFooter"})`
  display: flex;
  justify-content: center;
  margin-top: ${n(2)};
  padding-bottom: ${n(8)};
`,S=a.a.withConfig({displayName:"ContributorCollectionViewMore"})`
  ${s("typography.definitions.foundation.link-primary")}
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid ${l("colors.discovery.body.white.accent")};
  min-width: ${n(20)};
  height: ${n(6)};
  text-decoration: none;
  ${({theme:e})=>e&&`\n        background: ${l(e,"colors.discovery.lead.secondary.background")};\n        color: ${l(e,"colors.interactive.base.black")};\n    `}
  :hover {
    ${({theme:e})=>e&&`\n        background: ${l(e,"colors.interactive.base.black")};\n        color: ${l(e,"colors.interactive.base.white")};\n    `}
  }
`,$=a.section.withConfig({displayName:"ContributorCollection"})`
  padding-top: ${n(5)};
  ${({theme:e})=>e&&`background: ${l(e,"colors.discovery.lead.secondary.background")};\n      }`}

  ${c} {
    margin-bottom: ${n(1)};
    border-top: 1px solid ${l("colors.discovery.body.white.accent")};
    border-bottom: 1px solid
      ${l("colors.discovery.body.white.accent")};

    ${r(d.lg)} {
      margin-bottom: ${n(4)};
    }
  }
  ${b} {
    ${i(`${m.lg}px`)} {
      display: none;
    }
  }

  ${f} {
    ${r(d.lg)} {
      display: none;
    }
  }

  ${u} {
    &:not(.summary-item--layout-placement-side-by-side-mobile-only) {
      .summary-item__hed {
        ${r(d.md)} {
          ${({theme:e})=>s(e,"typography.definitions.discovery.hed-core-secondary")};
        }
      }
    }
  }
`;e.exports={ContributorCollection:$,ContributorCollectionDesktop:b,ContributorCollectionMobile:f,ContributorCollectionFooter:C,ContributorCollectionViewMore:S}},37261:(e,t,o)=>{const a=o(3442);t.A=(0,a.defineMessages)({viewMoreText:{id:"FeaturedContributor.ViewMore",defaultMessage:"View more",description:"View more about author in author hub"}})},50417:(e,t,o)=>{const{asConfiguredComponent:a}=o(12892),{asThemedComponent:i}=o(20223),r=o(25855);e.exports=i(a(r,"ContributorHeader"))},14690:(e,t,o)=>{const a=o(96540),{useRef:i,useEffect:r}=o(96540),n=o(5556),l=o(32485),s=o(88055),{useIntl:d}=o(3442),m=o(62193),c=o(52089),u=o(89895).A,p=o(30616),g=o(708),h=o(13175),y=o(10673),b=o(22698),f=o(79499),{Circle:C}=o(62930),{trackSearchFilterEvent:S}=o(14307),{useOutsideClick:$}=o(87098),{convertStringAsSlug:w}=o(67506),{FilterComponentWrapper:k,RemoveFilter:v,FilterDrawerText:T,FilterDrawerSelectionCounter:x,FilterMobileDrawerHeader:I,FilterMobileDrawerTitle:B,FilterMobileDrawer:E,FilterSortMobileDrawerWrapper:D,FilterMobileWrapper:H,FilterMobileButton:N,FilterMobileAccordianData:P,FilterAccordionContainer:M,FilterAccordionItemContainer:L,FilterAccordionLabelContainer:F,FilterAccordionItemContainerLabel:A,FilterAccordionItemContainerContent:R,FilterAccordionItemContainerButton:_,FilterMobileActionWrapper:V,FilterMobileDrawerAccordionWrapper:W,FilterMobileApplyActionButton:O,FilterMobileCancelActionButton:U,SortSelectionControlWrapper:G,FilterCategoryList:j,FilterCategoryItem:z,Category:q,CategoryContainer:K,FilterCategoryWrapper:J,StyledChevron:Q,FilterSelectionMenuWrapper:X,FilterMenuWrapper:Y,FilterMenuItemWrapper:Z,FilterMenuTypeDeselect:ee,FilterMenuGridWrapper:te,FilterMenuContent:oe,FilterMenuCloseIcon:ae,FilterSelectionControlWrapper:ie,FilterMenuListWrapper:re,FilterTotalItemWrapper:ne,FilterTotalItemWrapperMobile:le,RadioCheckboxSelectionControl:se,SortContainer:de,SortWrapper:me,SortMobileContainer:ce,SortMobileButton:ue,SortMobileDrawer:pe}=o(13157),ge="filtering",he=["Type"],ye=({className:e,filterSortData:t,hasBottomBorder:o,isMobileView:ye,hasUpdateUrl:be,hideChannelNavigation:fe,isCentered:Ce,isContentLoading:Se,showTotalItems:$e,theme:we,totalItems:ke,trackingEvent:ve,updateParentDataHandler:Te,sendFilterOpenStatus:xe})=>{const[Ie,Be]=a.useState(null),[Ee,De]=a.useState(null),[He,Ne]=a.useState(t.sortData),[Pe,Me]=a.useState(t.filterData),[Le,Fe]=a.useState(!1),Ae=i(null),Re=i(null);$(Re,(()=>Fe(!1)));const[_e,Ve]=a.useState({});$(Ae,(()=>{ye||(Me(Pe.map((e=>({...e,isActive:!1})))),xe&&xe(!1))}));const[We,Oe]=a.useState({}),{formatMessage:Ue}=d(),[Ge,je]=a.useState(!1),[ze,qe]=a.useState(!1),[Ke,Je]=a.useState(""),Qe=(e=null)=>{let o;if(o=e?s(e):s(t.sortData).find((e=>e.default)),!o)return{label:Ue(u.sortBy)};let a=o.label;return o.label.includes(":")&&(a=o.label.split(":")[1].trim()),o.label=`${Ue(u.sortBy)}: ${a}`,o},Xe=(e,t)=>{{const o=t!==ge||m(Ie)?`Sort By ${e.selectedFilter.label}`:Ie.label;window.dataLayer.push({event:ve,interactionType:"Filtering/Sorting",nameOfSelection:`${t}_${o}`,valueOfFilter:e.selectedFilter.label,eventValue:""})}};r((()=>{Me(t.filterData);const{pathname:e}=window.location;Je(e)}),[t.filterData]);const Ye=(e,t)=>{let o=e.value;return he.includes(t)&&(o=`${w(e.label)}`),o},Ze=(e,t={})=>{const o=[],a=[];return e.forEach((e=>{const t=e.children.map((t=>t.isSelected&&Ye(t,e.label))).filter((e=>e));if(m(t)||"path"!==e.paramType){if(!m(t)){const a=`${Ye(e,e.label)}=${t.join("+")}`;o.push(a)}}else{const e=`/${t.join()}`;a.push(e)}})),{filterParams:o.join("&"),pathParams:a.join("/"),sortParams:t.value}},et=({filterData:e=[],sortData:t,filterSelectionPriority:o={}})=>{const{filterParams:a,pathParams:i,sortParams:r}=Ze(e,t),{pathname:n,origin:l}=window.location,s=!m(i)&&n!==i;if(s){const e=`${l}${i}`;return window.history.replaceState(null,null,e),void Te({pathChanged:s})}let d=`${l}${n}`;const c=[];a&&c.push(a),r&&c.push(`sort=${r}`),c.length&&(d=`${d}?${c.join("&")}`),window.history.replaceState(null,null,d),Te({pathChanged:s,filterData:e,activeFilter:Ie,filterSelectionPriority:o})},tt=e=>{e.preventDefault(),Me(Pe.map((e=>({...e,isActive:!1})))),xe&&xe(!1)},ot=e=>{""!==e.target.name&&(tt(e),Fe(!Le))},at=e=>{const t={..._e},o=e.children.filter((({isSelected:e})=>e));if(t[e.value]&&0===o.length){const o=t[e.value];delete t[e.value];let a=o;for(const e in t)t[e]>o&&(a=o>t[e]?o:t[e],t[e]-=1);t.lastActionTabPriority=a}else{delete t.activeTab,delete t.lastActionTabPriority;const o=Object.keys(t).length;t[e.value]||(t[e.value]=0===o?1:o+1),t.lastActionTabPriority=t[e.value]}return t.activeTab=e.value,t},it=(e,t)=>{const o=s(Pe).find((t=>t.value===e));if(o&&"single"===o.selectionType){const e=o.children.find((e=>e.isSelected));if(e)return`${o.label.split(":")[0]}: ${e.label}`}return t>0?`${o.label} (${t})`:o.label},rt=a.createElement(c,{min:"xl"},(e=>e&&a.createElement(ae,{"aria-label":Ue(u.filterCloseButtonLabel),ButtonIcon:p,isIconButton:!0,label:Ue(u.filterCloseButtonLabel),onClickHandler:e=>tt(e)}))),nt=e=>0===e.children.filter((e=>e.isSelected)).length,lt=e=>{const t=s(Pe),o=t.findIndex((t=>t.value===e.value));e.children=e.children.map((e=>(e.isSelected&&(e.isSelected=!e.isSelected),e))),e.counter=0,t[o]=e,Me(t);const a=at(e);Ve(a),be&&et({filterData:t,sortData:We,filterSelectionPriority:a})},st=e=>{const{children:t,selectionType:o,value:i}=e,r="multiple"===o?se.Checkbox:se.Radio,n="multiple"===o,l=nt(e);return a.createElement(a.Fragment,null,ye&&n&&a.createElement(ee,{inputKind:"button",isDisabled:l,label:Ue(u.deseletActionLabel),isMobileView:ye,onClickHandler:()=>l?{}:lt(e),className:"un-select-filter-button"}),a.createElement(y,{dangerousLegend:i,className:"filter-selection-list",items:t},t.map(((e,t)=>{const o=Boolean(e.isSelected),l=((e,t,o)=>{const a=s(Pe),i=a.findIndex((t=>t.value===e)),r=a[i],n=r.children[t];n.isSelected=!0,r.children[t]=n,a[i]=r;const{filterParams:l}=Ze(a,We);let d=o?Ke:`/${n.value}`;return l&&(d+=`?${l}`),d})(i,t,n);return a.createElement("a",{href:l},a.createElement(ie,{as:r,...e,className:"filter-item",value:e.value,formName:i,key:`${e.label}.${e.value}`,index:t,isChecked:o,isDisabled:!1,onChangeHandler:()=>((e,t)=>{const o=s(Pe),a=o.findIndex((t=>t.value===e)),i=o[a],r=i.children[t];let n=!1;if("multiple"===i.selectionType)n=!r.isSelected,r.isSelected=!r.isSelected,i.children[t]=r;else{i.children=i.children.map(((e,o)=>({...e,isSelected:o===t})));const e=i.label.split(":")[0];i.label=`${e}: ${r.label}`,n=!0}o[a]=i;const l=at(i);Ve(l),Be(i),Me(o);const d=o.map((e=>{const t="multiple"===e.selectionType?e.children.filter((e=>e.isSelected)).length:0;return{...e,counter:t}}));n&&Xe({category:i,selectedFilter:r},ge);let m="deselect";r.isSelected&&(m="select"),((e,t,o)=>{const a={type:e,subject:"filter",criteria:{filter:[{name:t.label,label:o.label.toLowerCase()}]},platform:"verso"};S(a)})(m,i,r),Me(d),be&&et({filterData:o,sortData:We,filterSelectionPriority:l})})(i,t)}))}))))},dt=()=>{const e=!Ge;je(e),Me(Pe.map((e=>({...e,isActive:!1})))),xe&&xe(e)},mt=e=>{e&&et({filterData:Pe,sortData:e}),qe(!ze)},ct=(e=0)=>(s(Pe).forEach((t=>{"multiple"===t.selectionType&&(e+=t.counter)})),e),ut=()=>{const e=ct();return a.createElement(I,null,a.createElement(B,null,a.createElement(T,null,Ge?`${Ue(u.filterBy)}`:`${Ue(u.sortBy)}`),Ge&&e>0&&a.createElement(x,null,"(",e,")")),a.createElement(v,null,a.createElement(p,{onClick:()=>Ge?dt():mt(Ee)})))},pt=({id:e,label:t,value:o,counter:i})=>{const r=Pe[e];return a.createElement(M,null,a.createElement(L,{onClick:()=>(e=>{const t=Pe.map(((t,o)=>({...t,isActive:o===e&&!t.isActive}))),o=t.find((e=>e.isActive));Be(o),Me(t)})(e)},a.createElement(F,null,t?a.createElement(A,{dangerouslySetInnerHTML:{__html:it(o,i)}}):null),a.createElement(_,{isActive:r.isActive,ButtonIcon:g,role:"button",isIconButton:!0,label:"FilterAccordionItemContainerButton",width:"0.5rem",height:"0.5rem"})),a.createElement(R,{activeCategory:Ie,id:e,isActive:r.isActive},st(r)))};pt.propTypes={counter:n.number,id:n.number,label:n.string,value:n.string};const gt=t.sortData&&!m(t.sortData),ht=gt?Qe():{},yt=gt?((e=null)=>{let o;return o=e?s(e):s(t.sortData).find((e=>e.default)),o})():{},bt=()=>a.createElement(C,{fillColor:"#fff",margin:"0px",height:"40px",width:"40px"}),ft=()=>a.createElement(V,null,a.createElement(O,{inputKind:"button",label:Ge?Se?`${Ue(u.contentLoadingLabel)}`:`${Ue(u.showItems,{totalItems:ke})}`:`${Ue(u.applyActionLabel)}`,onClickHandler:()=>Ge?dt():mt(Ee),ButtonIcon:Se&&bt,iconPosition:"before",hasEnableIcon:!0}),a.createElement(U,{inputKind:"button",label:Ue(u.cancelActionLabel),onClickHandler:()=>Ge?(()=>{const e=s(Pe);e.map((e=>("multiple"===e.selectionType&&(e.children=e.children.map((e=>({...e,isSelected:!1})))),e))),Me(e),be&&et({filterData:e,sortData:Ee||yt}),je(!Ge),Me(Pe.map((e=>({...e,isActive:!1}))))})():qe(!ze)}));return a.createElement(k,{ref:Ae},a.createElement(J,{"data-testid":"FilterComponent",hasBottomBorder:o,isCentered:Ce,className:e,id:"filter-wrapper"},a.createElement(a.Fragment,null,ye?a.createElement(H,null,a.createElement(N,{inputKind:"button",label:ct()>0?`${Ue(u.filterBy)} (${ct()})`:Ue(u.filterBy),ButtonIcon:h,iconPosition:"after",hasEnableIcon:!0,onClickHandler:()=>je(!Ge)}),a.createElement(E,{isOpen:Ge,className:"drawer--filter-mobile",onClose:()=>{},hideChannelNavigation:fe},Ge&&a.createElement(D,null,ut(),a.createElement(W,null,a.createElement(P,null,Pe.map((({label:e,value:t,counter:o},i)=>a.createElement(pt,{id:i,label:e,value:t,counter:o})))),ft())))):a.createElement(j,{id:"filter-category"},Pe.map((({value:e,isActive:t,counter:o},i)=>a.createElement(z,{key:`${e}-${i}`,isActive:t,onClick:t=>((e,t)=>{t.preventDefault();const o=Pe.map((t=>({...t,isActive:!t.isActive&&t.value===e}))),a=o.find((e=>e.isActive));Be(a),xe&&xe(a&&!0),Me(o)})(e,t)},a.createElement(K,null,a.createElement(q,{tabIndex:"0",role:"link",isActive:t,as:"a"},a.createElement("span",{dangerouslySetInnerHTML:{__html:it(e,o)}}))),a.createElement(Q,{isactive:String(t)}))))),ye&&$e&&a.createElement(le,null,ke," ",Ue(u.items)),gt&&a.createElement(me,{ref:Re},ye?a.createElement(ce,null,a.createElement(ue,{inputKind:"button",label:Ee?Ee.label:yt.label,ButtonIcon:h,iconPosition:"after",hasEnableIcon:!0,onClickHandler:()=>qe(!ze)}),a.createElement(pe,{isOpen:ze,className:"drawer--filter-mobile",onClose:()=>{},hideChannelNavigation:fe},ze&&a.createElement(D,null,ut(),a.createElement(G,{selectionType:"single"},a.createElement(y,{dangerousLegend:`${Ue(u.sortBy)}`},He.map(((e,t)=>{const o=e.default;return a.createElement(ie,{as:b.Radio,label:e.label,value:e.value,formName:e.value,key:`${e.label}.${e.value}`,index:t,isChecked:o,isDisabled:!1,onChangeHandler:()=>(e=>{const t=He.map(((t,o)=>({...t,default:o===e}))),o=t.find((e=>e.default));De(o),Ne(t)})(t)})})))),ft()))):a.createElement(de,{className:l({"is-sort-menu-open":Le,"is-sort-menu-closed":!Le}),onClick:e=>ot(e),onTouchStart:e=>ot(e),totalItems:ke},a.createElement(f,{defaultValue:ht,selectedValue:m(We)?ht:We,isDropdownMenuOpen:Le,options:t.sortData,onInputChange:e=>{Oe(Qe(e)),m(e)||(Xe({selectedFilter:e},"Sorting"),et({filterData:Pe,sortData:e}));const t={type:"select",subject:"sort",criteria:{sort:e.label},platform:"verso",no_of_results_returned:ke};S(t)},shouldHideSelectedOptions:!0}),$e&&a.createElement(ne,null,ke," ",Ue(u.items)))))),!ye&&Pe.map((e=>a.createElement(X,{isActive:e.isActive},a.createElement(Y,{theme:we},a.createElement(te,null,a.createElement(oe,null,a.createElement(re,{showTotalItems:$e},st(e)),rt))),a.createElement(Z,null,"multiple"===e.selectionType&&a.createElement(ee,{inputKind:"button",isDisabled:nt(e),label:Ue(u.deseletActionLabel),onClickHandler:()=>nt(e)?{}:lt(e)}))))))};ye.propTypes={className:n.string,filterSortData:n.object,hasBottomBorder:n.bool,hasUpdateUrl:n.bool,hideChannelNavigation:n.bool,isCentered:n.bool,isContentLoading:n.bool,isMobileView:n.bool,sendFilterOpenStatus:n.func,showTotalItems:n.bool,theme:n.oneOf(["standard","inverted"]),totalItems:n.number,trackingEvent:n.string,updateParentDataHandler:n.func},ye.defaultProps={filterSortData:{},hasUpdateUrl:!0,hideChannelNavigation:!0,theme:"standard",totalItems:0,trackingEvent:"plpFilterInteraction"},ye.displayName="FilterComponent",e.exports=ye},78043:(e,t,o)=>{e.exports=o(18493)},13157:(e,t,o)=>{const{default:a}=o(75999),{calculateSpacing:i,getColorStyles:r,getColorToken:n,getTypographyStyles:l,maxScreen:s,minScreen:d}=o(26865),{BaseLink:m,BaseWrap:c}=o(76955),{BREAKPOINTS:u}=o(96472),{resolveMenuKey:p,isInverted:g}=o(70698),{Chevron:h}=o(97504),y=o(86659),{GridItem:b}=o(40653),f=o(98653),C=o(73730),{BaseText:S}=o(18730),$=o(67685),{UtilitySelectionControlLabel:w}=o(20404),{DropdownSelect:k}=o(58293),v="0.2s",T=a.div.withConfig({displayName:"FilterComponentWrapper"})``,x=a.div.withConfig({displayName:"FilterCategoryWrapper"})`
  display: flex;
  position: relative;
  justify-content: space-between;
  width: fill-available;
  ${({isCentered:e})=>e&&"justify-content: center;"}
  ${({hasBorders:e,theme:t})=>e&&`\n    border-width: 1px 0;\n    border-style: solid;\n    ${r(t,"border-color","colors.foundation.menu.dividers")};\n  `}
  ${({hasBottomBorder:e,theme:t})=>e&&`border-bottom: 1px solid;\n    ${r(t,"border-color","colors.foundation.menu.dividers")};\n  `}

  ${({hasGradient:e,fadeWidth:t,theme:o,hasAnchorLinkList:a})=>e&&`&::after {\n      position: ${a?"unset":"absolute"};\n      top: 1px;\n      right: 0;\n      bottom: 1px;\n      background: linear-gradient(90deg, rgba(${n(o,p(o,"colors.foundation.menu-bg.collapsed"),{rgbOnly:!0})}, 0) 0%, rgba(${n(o,p(o,"colors.foundation.menu-bg.collapsed"),{rgbOnly:!0})}, 1) 75%);\n     \n      width: ${i(3)} ;\n      content: '';\n      pointer-events: none;\n      ${"lg"===t&&`\n       width: ${i(9)} ;\n       opacity: 0.9;\n       @media (max-width: ${u.md}) {\n         right: -1px;\n       }\n       `}\n    }`}
`,I=a.ul.withConfig({displayName:"FilterCategoryList"})`
  display: inline-flex;
  margin: 0;
  padding: 0;
  padding-right: var(--grid-margin);
`,B=a(m).withConfig({displayName:"Category"})`
  text-decoration: none;
  line-height: 1;

  &:focus {
    text-decoration: none;
    ${({theme:e,isActive:t})=>`${r(e,"color",p(e,t?"colors.foundation.collapsed-menu.nav-link.hover":"colors.foundation.collapsed-menu.nav-link.default"))};`}
  }
`;B.defaultProps={colorToken:"colors.interactive.base.black",linkStyle:"navigation",typeToken:"typography.definitions.utility.input-core"};const E=a.div.withConfig({displayName:"CategoryContainer"})`
  display: inline-flex;
`,D=a(h).withConfig({displayName:"ScrollingNavigationChevron"})`
  fill: ${n("colors.foundation.collapsed-menu.nav-link.default")};
  transform: rotate(90deg);
  width: ${i(2)};
  height: ${i(2)};

  ${({theme:e,isactive:t})=>"true"===t&&`transform: rotate(270deg);\n      ${r(e,"fill",p(e,"colors.foundation.collapsed-menu.nav-link.hover"))};`}
`;w.defaultProps={as:"span",colorToken:"colors.interactive.base.black",typeToken:"typography.definitions.utility.input-core"};const H=a($).withConfig({displayName:"RadioCheckboxSelectionControl"})`
  ${w}
  &.filter-item {
    span {
      padding-top: 2px;
    }
  }
`,N=a.li.withConfig({displayName:"FilterCategoryItem"})`
  display: flex;
  position: relative;
  flex-shrink: 0;
  align-items: center;
  transition: all 500ms ease;
  cursor: pointer;
  height: 48px;
  text-transform: none;

  ${({theme:e,isActive:t})=>t&&`\n    &::before {\n      ${r(e,"background-color",p(e,g(e)?"colors.consumption.lead.inverted.background":"colors.foundation.collapsed-menu.nav-link.hover"))};\n      bottom: 0;\n      content: '';\n      height: 2px;\n      position: absolute;\n      width: 100%;\n    }\n  `};

  & + & {
    margin-left: ${i(2)};
  }

  &:first-child {
    margin-left: 0;
  }
`,P=a.div.withConfig({displayName:"FilterSelectionMenuWrapper"})`
  ${({isActive:e})=>"display: "+(e?"block":"none")};
  ${({theme:e})=>r(e,"background-color",g(e)?"colors.consumption.lead.inverted.background":"colors.foundation.menu-bg.collapsed")};

  position: relative;
  z-index: 9;
  width: 100%;
  height: auto;
`,M=a.div.withConfig({displayName:"FilterMenuWrapper"})`
  width: 100%;
  height: 100%;
  ${s(u.sm)} {
    padding: 0 ${i(2)};
  }
`,L=a(y.WithMargins).withConfig({displayName:"FilterMenuGridWrapper"})`
  && {
    width: 100%;
    max-width: inherit;

    ${s(`calc(${u.xxl} - 1px)`)} {
      padding: 0 ${i(0)};
    }
    ${d(u.xxl)} {
      padding: 0 ${i(0)};
    }
  }
  height: 100%;
  overflow-y: scroll;
  box-sizing: content-box;

  scrollbar-width: none;

  &::-webkit-scrollbar {
    width: 0;
    height: 0;
  }

  ${b} {
    grid-column: 1 / -1;
    margin-top: ${i(2)};
  }
`,F=a.div.withConfig({displayName:"FilterMenuContent"})`
  ${d(u.lg)} {
    display: flex;
    width: 100%;
  }
`,A=a(C.Utility).withConfig({displayName:"MegaMenuCloseIconWrapper"})`
  position: relative;
  margin-left: auto;
  padding: 0;
  height: ${i(4)};

  &,
  &:active,
  &:hover,
  &:focus {
    border: 0;
    background-color: transparent;
  }

  svg {
    ${({theme:e})=>r(e,"fill",g(e)?"colors.background.white":"colors.foundation.collapsed-menu.nav-link.default")};
  }
`,R=a("div").withConfig({displayName:"FilterSelectionControlWrapper"})`
  && {
    grid-column-gap: ${i(1)};
  }

  span {
    display: box;
    overflow: hidden;
    text-overflow: ellipsis;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
  }
`,_=a("div").withConfig({displayName:"FilterMenuListWrapper"})`
  margin: 1rem 0;
  overflow-y: scroll;
  ${({showTotalItems:e})=>`margin: 1rem 0rem ${i(e?2:4)};`}
  width: 100%;

  .filter-selection-list {
    display: grid;
    grid-auto-flow: row;
    grid-template-columns: repeat(5, 1fr);
    grid-template-rows: repeat(10, 1fr);
    column-gap: ${i(4)};
    height: ${i(16)};
    row-gap: ${i(1.5)};
    justify-items: start;
  }

  && {
    .filter-item {
      padding: 0;

      &:hover {
        cursor: pointer;
      }
    }

    .selection-control-list__item {
      text-decoration: none;
    }
  }
`,V=a.div.withConfig({displayName:"FilterMenuItemWrapper"})`
  display: inline-flex;
  width: 100%;
`,W=a(C.Utility).withConfig({displayName:"FilterMenuTypeDeselect"})`
  padding: 0;
  ${({isDisabled:e})=>e?"color:#636363;":"color: black;"}
  ${({isMobileView:e})=>e?`\n      margin-bottom: ${i(3)};\n    `:"\n      width: 70px;\n      min-width : 0;\n    margin-top: -4px;\n    "}

  &&&,
  &:focus,
  &:hover {
    border: 0;
    background-color: transparent;
    height: 24px;
    text-align: left;
    text-decoration: underline;
    ${({theme:e,typeToken:t})=>l(e,t)};
    ${({isDisabled:e,theme:t})=>e?`color:${r(t,"color","colors.interactive.base.deemphasized")};\n           opacity: 80%;\n          `:"color: black;"}
  }
`;W.defaultProps={typeToken:"typography.definitions.utility.input-core"};const O=a(S).withConfig({displayName:"FilterTotalItemWrapper"})`
  margin: ${i(2)};
  border-left: 1px solid ${n("colors.interactive.base.black")};
  padding: 0 ${i(4)};
  width: 100%;
  height: 17px;
  ${({theme:e})=>l(e,"typography.definitions.globalEditorial.tags")};
  ${({theme:e,colorToken:t})=>r(e,"color",t)};
`;O.defaultProps={as:"span",colorToken:"colors.interactive.base.black",typeToken:"typography.definitions.utility.input-core"};const U=a(c).withConfig({displayName:"SortContainer"})`
  display: flex;

  .dropdown__control--menu-is-open {
    .dropdown__icon > svg {
      transform: rotate(180deg);
    }
  }

  .dropdown__value-container {
    height: 47px;
  }

  &.is-sort-menu-closed {
    .dropdown__value-container {
      border: none;
    }

    .dropdown__control--is-focused {
      border: none;
      box-shadow: none;
    }
  }

  &.is-sort-menu-open {
    .dropdown__value-container {
      border-width: 1px;
      border-style: solid;
      border-color: ${n("colors.interactive.base.black")};
    }
  }

  ${k} {
    min-width: ${i(12)};

    .dropdown__control {
      display: flex;
      justify-content: flex-start;

      .dropdown__single-value {
        ${({theme:e})=>l(e,"typography.definitions.utility.input-core")};
        color: ${n("colors.interactive.base.black")};
      }

      .dropdown__value-container {
        padding: 1rem 1.9rem 1rem 0.5rem;
      }

      .dropdown__control--menu-is-open {
        .dropdown__value-container {
          border-width: 1px;
          border-style: solid;
          border-color: ${n("colors.interactive.base.black")};
        }
      }
    }

    .dropdown__menu-list {
      .dropdown__option {
        border-width: 1px;
        border-color: ${n("colors.interactive.base.black")};

        &:last-of-type {
          border-bottom: 1px solid
            ${n("colors.interactive.base.black")};
          border-top-width: none;
          border-top-style: none;
        }
      }
    }
  }

  @media (max-width: ${u.md}) {
    left: -${i(2)};
  }
`,G=a(c).withConfig({displayName:"SortWrapper"})`
  position: relative;
  z-index: 1;

  @media (max-width: ${u.md}) {
    margin: 0;
  }
`,j=a.div.withConfig({displayName:"FilterMobileWrapper"})``,z=a.div.withConfig({displayName:"FilterTotalItemWrapperMobile"})`
  padding: ${i(2)};
  ${({theme:e})=>l(e,"typography.definitions.globalEditorial.tags")};
  ${({theme:e,colorToken:t})=>r(e,"color",t)};
`,q=a(C.Utility).withConfig({displayName:"FilterMobileButton"})`
  &,
  &:focus,
  &:hover {
    border: 0;
    background-color: transparent;
    color: black;
  }
  padding: 0;
  ${({theme:e})=>l(e,"typography.definitions.utility.input-core")};

  svg {
    transform: rotate(90deg);
    width: ${i(1.25)};
    height: ${i(1.25)};
  }
`,K=a(f).withConfig({displayName:"FilterMobileDrawer"})`
  overflow-y: auto;
  position: relative;
`,J=a(c).withConfig({displayName:"FilterSortMobileDrawerWrapper"})``,Q=a.div.withConfig({displayName:"RemoveFilter"})`
  display: flex;
  cursor: pointer;

  svg {
    position: absolute;
    right: 1rem;
    width: ${i(4)};
    height: ${i(4)};

    path {
      fill: ${n("colors.interactive.base.black")};
    }
  }
`,X=a.div.withConfig({displayName:"FilterMobileDrawerHeaderWrapper"})``,Y=a(c).withConfig({displayName:"FilterMobileDrawerHeader"})`
  display: inline-flex;
  position: relative;
  background: rgb(248, 248, 248);
  padding: ${i(3)};
  width: fill-available;
`,Z=a(c).withConfig({displayName:"FilterMobileDrawerTitle"})`
  display: inline-flex;
`,ee=a(c).withConfig({displayName:"FilterDrawerText"})`
  ${({theme:e})=>l(e,"typography.definitions.consumptionEditorial.subhed-aux-secondary")};

  ${({theme:e})=>r(e,"color","colors.interactive.base.black")};
`,te=a.div.withConfig({displayName:"FilterDrawerSelectionCounter"})`
  position: relative;
  margin-left: 0.2rem;
  ${({theme:e})=>l(e,"typography.definitions.consumptionEditorial.subhed-aux-secondary")};
`,oe=a(c).withConfig({displayName:"FilterMobileAccordianData"})`
  position: absolute;
  top: 80px;
  bottom: 160px;
  width: 100%;
  overflow-y: auto;
  overflow-x: auto;
  -ms-overflow-style: none;
  scrollbar-width: none;
  scroll-behavior: smooth;

  &::-webkit-scrollbar {
    display: none;
  }
`,ae=a.div.withConfig({displayName:"FilterAccordionContainer"})`
  border-bottom: 1px solid;
  ${({theme:e})=>r(e,"border-bottom-color","colors.discovery.body.white.divider")};

  svg {
    float: right;
    transform-origin: center;
    transition: all ${v} ease-in-out;
    width: ${i(1.25)};
    height: ${i(1.25)};
  }
  overflow: hidden;
`,ie=a.label.withConfig({displayName:"FilterAccordionItemContainerLabel"})`
  ${l("typography.definitions.consumptionEditorial.subhed-aux-secondary")};
  ${({theme:e})=>r(e,"color","colors.background.black")};
`;ie.defaultProps={typeIdentity:"typography.definitions.consumptionEditorial.subhed-aux-primary"};const re=a.div.withConfig({displayName:"FilterAccordionLabelContainer"})`
  display: inline-flex;
`,ne=a(S).withConfig({displayName:"FilterAccordionItemContainerContent"})`
  margin: 0 ${i(3)};

  .selection-control-list__item {
    text-decoration: none;
  }
  ${({isActive:e})=>e?`\n      overflow: hidden;\n      transition: ${v} linear;\n      padding-bottom: ${i(2)};\n     `:`\n     max-height: 0px;\n     transition: all ${v};\n     `}

  ${({theme:e})=>r(e,"color","colors.consumption.lead.standard.description")};

  && {
    .un-select-filter-button {
      margin-bottom: 0;
    }
  }
  ${R} {
    padding: ${i(2)} 0 ${i(1)};
  }
`,le=a.div.withConfig({displayName:"FilterAccordionItemContainer"})`
  margin: ${i(3)};
`,se=a(C.Utility).withConfig({displayName:"FilterAccordionItemContainerButton"})`
  fill: #615f66;
  float: right;
  transition: all 0.2s ease;
  padding: ${i(1)} ${i(.5)};

  &,
  &:focus,
  &:hover {
    border: 0;
    background-color: transparent;
  }
  ${({isActive:e})=>e&&"transform: rotate(180deg);"}
`,de=a(c).withConfig({displayName:"FilterMobileActionWrapper"})`
  position: absolute;
  bottom: 0;
  padding: ${i(3)};
  width: 100%;
  ${({theme:e})=>`\n  background: ${n(e,"colors.background.light")};`};
`,me=a.div.withConfig({displayName:"FilterMobileDrawerAccordionWrapper"})``,ce=a(C.Primary).withConfig({displayName:"FilterMobileApplyActionButton"})`
  margin-bottom: ${i(2)};
  width: 100%;
`,ue=a(C.Secondary).withConfig({displayName:"FilterMobileCancelActionButton"})`
  width: 100%;
  ${({theme:e})=>`\n  background: ${n(e,"colors.background.light")};`}
`,pe=a.div.withConfig({displayName:"SortMobileContainer"})``,ge=a(C.Utility).withConfig({displayName:"SortMobileButton"})`
  &,
  &:focus,
  &:hover {
    border: 0;
    background-color: transparent;
    color: black;
  }
  padding: 0;
  ${({theme:e})=>l(e,"typography.definitions.utility.input-core")};

  svg {
    transform: rotate(90deg);
    width: ${i(1.25)};
    height: ${i(1.25)};
  }
`,he=a(f).withConfig({displayName:"FilterMobileDrawer"})`
  overflow-y: auto;
`,ye=a.div.withConfig({displayName:"SortSelectionControlWrapper"})`
  position: absolute;
  top: 80px;
  bottom: 160px;
  margin: 1.5rem 1.5rem 0;
  width: 100%;
`;e.exports={FilterComponentWrapper:T,RemoveFilter:Q,FilterDrawerText:ee,FilterDrawerSelectionCounter:te,FilterMobileDrawerHeaderWrapper:X,FilterMobileDrawerHeader:Y,FilterMobileDrawerTitle:Z,FilterSortMobileDrawerWrapper:J,FilterMobileDrawer:K,FilterMobileWrapper:j,FilterMobileButton:q,FilterMobileAccordianData:oe,FilterAccordionContainer:ae,FilterAccordionItemContainer:le,FilterAccordionItemContainerLabel:ie,FilterAccordionLabelContainer:re,FilterAccordionItemContainerContent:ne,FilterAccordionItemContainerButton:se,FilterMobileApplyActionButton:ce,FilterMobileCancelActionButton:ue,FilterMobileActionWrapper:de,FilterMobileDrawerAccordionWrapper:me,SortSelectionControlWrapper:ye,FilterCategoryList:I,FilterCategoryItem:N,Category:B,CategoryContainer:E,FilterCategoryWrapper:x,StyledChevron:D,FilterSelectionMenuWrapper:P,FilterMenuWrapper:M,FilterMenuItemWrapper:V,FilterMenuTypeDeselect:W,FilterMenuGridWrapper:L,FilterMenuContent:F,FilterMenuCloseIcon:A,FilterSelectionControlWrapper:R,FilterMenuListWrapper:_,FilterTotalItemWrapper:O,FilterTotalItemWrapperMobile:z,RadioCheckboxSelectionControl:H,SortContainer:U,SortWrapper:G,SortMobileContainer:pe,SortMobileButton:ge,SortMobileDrawer:he}},89895:(e,t,o)=>{const a=o(3442);t.A=(0,a.defineMessages)({filterCloseButtonLabel:{id:"FilterComponent.FilterMenuCloseButton",defaultMessage:"Close Filter Menu",description:"ARIA label for the close button on filter Menu",isConfigurable:!0},items:{id:"FilterComponent.Items",defaultMessage:"Items",description:"Suffix text to append to the total count"},sortBy:{id:"FilterComponent.SortBy",defaultMessage:"Sort by",description:"Filter component sort by text for sorting result"},filterBy:{id:"FilterComponent.FilterBy",defaultMessage:"Filter by",description:"Filter component filter by text for sorting result"},showItems:{id:"FilterComponent.ShowItems",defaultMessage:"Show {totalItems} Results",description:"ShowItems string for filter component"},applyActionLabel:{id:"FilterComponent.FilterApplyActionButton",defaultMessage:"Apply",description:"Filter component apply text for sorting result"},cancelActionLabel:{id:"FilterComponent.FilterCancelActionButton",defaultMessage:"Cancel",description:"Filter component cancel text for sorting result"},deseletActionLabel:{id:"FilterComponent.FilterDeselectActionButton",defaultMessage:"Unselect all",description:"Filter component deselect text for filter result"},contentLoadingLabel:{id:"FilterComponent.ContentLoadingLabel",defaultMessage:"Updating",description:"Filter Component label while content loading"}})},18493:(e,t,o)=>{const a=o(14690);e.exports=a},67998:(e,t,o)=>{const a=o(96540),i=o(5556),{number:r,func:n}=o(5556),{asConfiguredComponent:l}=o(12892),{connector:s}=o(57744),{trackComponent:d}=o(92716),{FilterRow:m}=o(33776),c=o(69131),u=({contentModel:e,filterableBundleFilters:t})=>{if(a.useEffect((()=>{d("FilteredContentControls")}),[]),!e||!t)return null;const o=t?.map((e=>e.option_name||""))?.filter((e=>""!==e));return a.createElement(m,null,a.createElement(c,{filterModel:e.filterModel,categoryNames:o}))};u.propTypes={contentModel:i.shape({totalCount:i.oneOfType([r,n]).isRequired,filterModel:i.object.isRequired}),filterableBundleFilters:i.array},u.displayName="FilteredContentControls",e.exports=s(l(u,"FilteredContentControls"),{})},92724:(e,t,o)=>{const a=o(67998);e.exports=a},33776:(e,t,o)=>{Object.defineProperty(t,"__esModule",{value:!0}),t.FilterSelectWrapper=t.FilterRow=void 0;const{default:a}=o(75999),{ZINDEX_MAP:i,BREAKPOINTS:r}=o(96472),{maxScreen:n,calculateSpacing:l}=o(26865),s=o(86659),d=o(66657);t.FilterRow=a(d).withConfig({displayName:"FilterRow"})``,t.FilterSelectWrapper=a(s.WithMargins).withConfig({displayName:"FilterSelectWrapper"})`
  && {
    position: relative;

    grid-template-columns: repeat(4, minmax(200px, 1fr));
    z-index: ${i.dropdown};

    ${n(r.lg)} {
      grid-template-columns: repeat(3, minmax(200px, 1fr));
    }

    ${n(r.md)} {
      grid-template-columns: 1fr;
    }
  }

  .dropdown__menu {
    .dropdown__menu-list {
      height: auto;
      max-height: ${l(52)};
    }
  }
`},69131:(e,t,o)=>{const a=o(96540),i=o(5556),{MultipleSelect:r}=o(79499),{FilterSelectWrapper:n}=o(33776),l=o(83345),s=({categoryLabel:e,categoryID:t,filterModel:o})=>{const[i,n]=a.useState([]);if(!o)return null;const s=(o.options[t].map((e=>({label:e.label,value:e.attrib})))||[]).sort(((e,t)=>e.label.localeCompare(t.label)));return s.length>0?a.createElement(r,{key:t,onInputChange:t=>{const a=t.map((e=>e.label)),i=o.active.filterWith,r=o.options[e].map((e=>e.label)),s=l({selectedCategoryFilters:a,categoryFilterOptions:r,activeFilters:i});o.active={filterWith:s},n(t)},options:s,placeholderText:`${e} ${i.length>0?`(${i.length})`:""}`,selectedValue:i,shouldControlShowValue:!1,shouldCloseMenuOnSelect:!1,shouldRenderOptionWithCheckbox:!0,isInline:!1,configWidth:"100",isDisabled:!1,hasEnableGreyout:!0}):null};s.propTypes={categoryID:i.string,categoryLabel:i.string,filterModel:i.object};const d=({categoryNames:e,filterModel:t})=>t?a.createElement(n,null,e?.map((e=>a.createElement(s,{key:e,categoryID:e,categoryLabel:e,filterModel:t})))):null;d.propTypes={categoryNames:i.arrayOf(i.string),filterModel:i.object},e.exports=d},83345:e=>{e.exports=function({selectedCategoryFilters:e,categoryFilterOptions:t,activeFilters:o}){const a=[...o];return e.forEach((e=>{!o.includes(e)&&t.includes(e)&&a.push(e)})),a.map((o=>t.includes(o)?e.includes(o)?o:null:o)).filter((e=>null!==e))}},36319:(e,t,o)=>{const a=o(5556),i=o(96540),{connector:r}=o(57744),{trackComponent:n}=o(92716),{transformItems:l,setupFilter:s}=o(1976),d=o(92724),m=o(1148),c=o(48982),u=({chunkSize:e,filterableBundleContent:t,filterableBundleFilters:o,sort:a})=>{i.useEffect((()=>{n("FilteredContent")}),[]);const r=l(t,o),u=m({sort:a,filter:s({filterableBundleFilters:o}),initial:{items:r,totalCount:r?.length||0,chunkSize:e,pageNum:1}});return i.createElement(i.Fragment,null,i.createElement(d,{contentModel:u,filterableBundleFilters:o}),i.createElement(c,{contentModel:u}))};u.propTypes={chunkSize:a.number,filterableBundleContent:a.array.isRequired,filterableBundleFilters:a.array,sort:a.object},u.defaultProps={chunkSize:24,sort:{type:"SimpleSortModel",setup:{active:{sortBy:"lastName"},options:{sortFields:["fullName","lastName","createdAt"]}}}},u.displayName="FilteredContent",e.exports=r(u,{keysToPluck:["filterableBundleFilters","filterableBundleContent"]})},21047:(e,t,o)=>{const{asConfiguredComponent:a}=o(12892),i=o(36319);e.exports=a(i,"FilteredContent")},56473:(e,t,o)=>{Object.defineProperty(t,"__esModule",{value:!0}),t.TotalCountWrapper=t.TotalCount=t.PaginationRowContent=t.PaginationRowWrapper=t.PaginationLabel=void 0;const a=o(76955),i=o(51908),r=o(75999).default,{calculateSpacing:n,getTypographyStyles:l,getColorStyles:s}=o(26865),{BREAKPOINTS:d}=o(96472),{BaseText:m}=o(76955),c=o(86659),{GridItem:u}=o(40653);t.PaginationLabel=i.PageSummary,t.PaginationRowWrapper=a.BaseWrap,t.PaginationRowContent=i.PaginationContent,t.TotalCount=r(m).withConfig({displayName:"TotalCount"})`
  display: block;
  padding: ${n(2)};
  width: 100%;
  text-align: right;
  @media (max-width: ${d.md}) {
    text-align: center;
  }
  ${({theme:e})=>l(e,"typography.definitions.globalEditorial.tags")};
  ${({theme:e,colorToken:t})=>s(e,"color",t)};
`,t.TotalCount.defaultProps={as:"div",colorToken:"colors.interactive.base.black",typeToken:"typography.definitions.utility.input-core"},t.TotalCountWrapper=r(c.WithMargins).withConfig({displayName:"TotalCountWrapper"})`
  ${({theme:e})=>s(e,"border-top-color","colors.consumption.body.standard.divider")};

  ${u} {
    grid-column: 1 / -1;
    margin-top: ${n(2)};
    border-top: 1px solid;
  }
`},61169:(e,t,o)=>{const a=o(5556),i=o(96540),{useIntl:r}=o(3442),n=o(31226),l=o(46035).A,{PaginationLabel:s,PaginationRowWrapper:d,PaginationRowContent:m}=o(56473),{PaginationButtonWrapper:c}=o(51908),u=({contentModel:e})=>{const{formatMessage:t}=r(),{isPreviousButtonDisabled:o,isNextButtonDisabled:a,previousButtonType:u,nextButtonType:p,NextButtonComponent:g,PreviousButtonComponent:h}=(e=>{const t=e.pageNum<=1,o=e.pageNum>=e.lastPage;return{isPreviousButtonDisabled:t,isNextButtonDisabled:o,previousButtonType:t?"text":"filled",nextButtonType:o?"text":"filled",NextButtonComponent:o?n.Utility:n.Primary,PreviousButtonComponent:t?n.Utility:n.Primary}})(e),y=()=>{window.scroll({top:100,behavior:"smooth"})};return i.createElement(d,null,i.createElement(m,null,i.createElement(c,{isDisabled:o},i.createElement(h,{btnStyle:u,inputKind:"button",isLinkDisabled:o,label:t(l.previousPage),onClickHandler:t=>{t.preventDefault(),e.pageNum=Math.max(1,e.pageNum-1),y()}})),i.createElement(s,null,`${e.pageNum} of ${e.lastPage}`),i.createElement(c,{isDisabled:a},i.createElement(g,{btnStyle:p,inputKind:"button",isLinkDisabled:a,label:t(l.nextPage),onClickHandler:t=>{t.preventDefault(),e.pageNum=Math.min(e.pageNum+1,e.lastPage),y()}}))))};u.propTypes={contentModel:a.shape({lastPage:a.oneOfType([a.number,a.func]),pageNum:a.oneOfType([a.number,a.func])})},u.displayName="Pagination",e.exports=u},48982:(e,t,o)=>{const a=o(5556),i=o(96540),{useReactiveVar:r}=o(87619),{useIntl:n}=o(3442),{shouldRefreshContentVar:l}=o(91261),s=o(3771),d=o(84311),{PaginationModalWrapper:m}=o(53799),c=o(61169),u=o(46035).A,{TotalCountWrapper:p,TotalCount:g}=o(56473),h=({contentModel:e})=>{const[t,o]=i.useState(null),a=i.useCallback((async()=>{try{if(e){const{data:t,error:a}=await e.query();if(a)throw new Error(a);t?.items&&Array.isArray(t.items)&&o(t.items.map((e=>e.content||null)).filter((e=>null!==e)))}}catch(e){console.error("ERROR refreshing content",e)}}),[e,o]),{formatMessage:h}=n(),y=r(l);return i.useEffect((()=>{!0===y&&a().then((()=>l(!1)))}),[y,a]),Array.isArray(t)?i.createElement(i.Fragment,null,i.createElement(p,null,i.createElement(g,null,e.totalCount||0," ",h(u.totalCount))),i.createElement(s,{key:"reactive-content",dataJourneyHook:"row-content"},i.createElement(d,{items:t}),i.createElement(m,null,i.createElement(c,{contentModel:e})))):null};h.propTypes={contentModel:a.oneOfType([a.object,a.func])},h.displayName="ReactiveContentWrapper",e.exports=h},46035:(e,t,o)=>{const a=o(3442);t.A=(0,a.defineMessages)({totalCount:{id:"FilterComponent.TotalCount",defaultMessage:"Results",description:"Suffix text to append to the total count"},nextPage:{id:"ContentPageControlRow.NextPage",defaultMessage:"Next",description:"The button label"},previousPage:{id:"ContentPageControlRow.PreviousPage",defaultMessage:"Previous",description:"The button label"}})},1976:(e,t)=>{function o(e,t){return t?Object.values(e).flat().filter((e=>{const o=e.hierarchy.join("/");return t.some((e=>{const t=e?.hierarchy;return t===o.substring(0,t?.length)}))})).map((e=>e.name)):[]}Object.defineProperty(t,"__esModule",{value:!0}),t.transformItems=t.setupFilter=t.getFilterAttributes=void 0,t.getFilterAttributes=o,t.setupFilter=function({filterableBundleFilters:e=[]}){const t={};return e.forEach((e=>{t[e.option_name]=e.filter_params.map((({name:e,slug:t})=>({label:e,attrib:t})))})),{type:"FlatFilterModel",setup:{active:{filterWith:[]},options:t}}},t.transformItems=function(e,t){const a=e?.map((e=>{const a=e.id||e.copilotID,i=e.dangerousHed||"",r=i.split(" "),n=r[r.length-1]||"",{categories:l}=e,s=t?.map((e=>e.query)),d=o(l,s);return a?{id:a,fullName:i,lastName:n,createdAt:e.createdAt||"",attr:[...d],content:e}:null}));return a?.filter((e=>null!==e))}},91261:(e,t,o)=>{const{makeVar:a}=o(87619),i=a(!1);e.exports={shouldRefreshContentVar:i}},1148:(e,t,o)=>{const a=o(96540),{createContentModel:i}=o(85151),{shouldRefreshContentVar:r}=o(91261);e.exports=({sort:e,filter:t,sourceFunction:o,initial:n})=>a.useRef(i({sort:e,filter:t,sourceFunction:o,refreshCallback:()=>r(!0),initial:n})).current},22095:(e,t,o)=>{const a=o(5556),i=o(96540),{trackComponent:r}=o(92716),n=o(30583),l=o(34083),{fetchWithTimeout:s}=o(57743),d=({dangerousDek:e,dangerousHed:t,id:o,index:a,template:d,sectionName:m})=>{const[c,u]=i.useState(!0),[p,g]=i.useState([]);return i.useEffect((()=>{r("ForYou")}),[]),i.useEffect((()=>{s("/api/discovery-experimental",{method:"GET",headers:{"Content-Type":"application/json"}},5e3).then((e=>e.json())).then((({discoveryContent:e})=>{if("success"!==e.status||!e.items.length)throw new Error("Invalid responses");g(e.items),u(!1)})).catch((e=>console.error(e)))}),[]),c?i.createElement(l,null):i.createElement(n,{dangerousDek:e,dangerousHed:t,id:o,index:a,items:p,template:d,sectionName:m})};d.propTypes={dangerousDek:a.string,dangerousHed:a.string,id:a.string,index:a.number.isRequired,sectionName:a.string.isRequired,template:a.string},e.exports=d},41953:(e,t,o)=>{const a=o(22095),{asConfiguredComponent:i}=o(12892);e.exports=i(a,"ForYou")},70811:(e,t,o)=>{const a=o(96540),i=o(5556),{trackComponent:r}=o(92716),{SkeletonLoaderWrapper:n,SkeletonHeaderWrapper:l,SkeletonContentWrapper:s,SkeletonItemWrapper:d}=o(92749),m=o(90340).default,c=({itemsCount:e})=>(a.useEffect((()=>{r("SkeletonLoader")}),[]),a.createElement(n,null,a.createElement(l,null,a.createElement(m,null),a.createElement(m,null)),a.createElement(s,null,Array(e).fill().map(((t,o)=>a.createElement(d,{itemsCount:e,key:o},a.createElement(m,null),a.createElement(m,null),a.createElement(m,null),a.createElement(m,null),a.createElement(m,null),a.createElement(m,null),a.createElement(m,null),a.createElement(m,null)))))));c.propTypes={itemsCount:i.number},c.defaultProps={itemsCount:4},e.exports=c},34083:(e,t,o)=>{e.exports=o(70811)},92749:(e,t,o)=>{const a=o(75999).default,{calculateSpacing:i,minScreen:r,maxScreen:n,getColorToken:l}=o(26865),{BREAKPOINTS:s}=o(96472),{SkeletonScreenWrapper:d}=o(65344),m=a.div.withConfig({displayName:"SkeletonLoaderWrapper"})`
  margin: auto;
  margin-bottom: ${i(3.2)};
  padding: 0 ${i(8)};
  max-width: ${s.xxl};
  ${n(s.xl)} {
    padding: 0 ${i(6)};
  }
  ${n(s.md)} {
    padding: 0 ${i(3)};
  }
`,c=a.div.withConfig({displayName:"SkeletonHeaderWrapper"})`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: ${i(2)} 0 ${i(6)};
  width: 100%;
  gap: ${i(2)};
  ${n(s.lg)} {
    padding: ${i(2)} 0 ${i(5)};
  }

  ${d}:first-child {
    transform: none;
    width: ${i(40.31)};
    height: ${i(4)};
  }
  ${d}:last-child {
    transform: none;
    width: ${i(18.54)};
    height: ${i(3.5)};
  }
`,u=a.div.withConfig({displayName:"SkeletonItemWrapper"})`
  ${({itemsCount:e})=>e&&`grid-column: span calc(12/${e})`};
  position: relative;
  ${n(s.lg)} {
    display: grid;
    grid-template-areas:
      'rubric rubric rubric rubric rubric rubric asset'
      'hed hed hed hed hed hed asset'
      'dek dek dek dek dek dek asset'
      'dek1 dek1 dek1 dek1 dek1 dek1 asset'
      'dek2 dek2 dek2 dek2 dek2 dek2 asset'
      'bylines bylines bylines bylines bylines bylines asset'
      'pubdate pubdate pubdate pubdate pubdate pubdate asset';
    grid-template-columns: repeat(7, 1fr);
    padding: ${i(2)} 0;
    gap: ${i(1)};

    ${d}:first-child {
      grid-area: asset;
      transform: none;
      height: auto;
    }

    ${d}:nth-child(2) {
      grid-area: rubric;
      transform: none;
      width: ${i(18)};
      height: ${i(2)};
    }

    ${d}:nth-child(3) {
      grid-area: hed;
      transform: none;
      width: ${i(53)};
      height: ${i(3.5)};
    }

    ${d}:nth-child(4) {
      grid-area: dek;
      transform: none;
      width: 100%;
      height: ${i(3)};
    }

    ${d}:nth-child(5) {
      grid-area: dek1;
      transform: none;
      width: ${i(38)};
      max-width: 100%;
      height: ${i(3)};
    }

    ${d}:nth-child(6) {
      display: none;
      grid-area: dek2;
      transform: none;
      width: ${i(30)};
      height: ${i(3)};
    }

    ${d}:nth-child(7) {
      grid-area: bylines;
      transform: none;
      width: ${i(15)};
      height: ${i(2.1)};
    }

    ${d}:nth-child(8) {
      grid-area: pubdate;
      transform: none;
      width: ${i(9)};
      height: ${i(1.75)};
    }

    &::after {
      display: block;
      position: absolute;
      bottom: 0;
      background-color: ${l("colors.interactive.base.light")};
      width: 100%;
      height: 1px;
      content: '';
    }
  }

  ${n(s.md)} {
    grid-template-areas:
      'rubric rubric rubric rubric rubric rubric .'
      'hed hed hed hed hed hed hed'
      'dek dek dek dek dek dek asset'
      'dek1 dek1 dek1 dek1 dek1 dek1 asset'
      'dek2 dek2 dek2 dek2 dek2 dek2 asset'
      'bylines bylines bylines bylines bylines bylines asset'
      'pubdate pubdate pubdate pubdate pubdate pubdate asset';
    ${d}:first-child {
      aspect-ratio: 1/1;
    }
  }

  ${r(s.lg)} {
    display: flex;
    flex-direction: column;
    gap: ${i(1)};

    hr {
      display: none;
    }

    ${d}:first-child {
      transform: none;
      height: auto;
      aspect-ratio: 1/1;
    }

    ${d}:nth-child(2) {
      transform: none;
      width: ${i(20)};
      height: ${i(2)};
    }

    ${d}:nth-child(3) {
      transform: none;
      width: ${i(26)};
      height: ${i(3.5)};
    }

    ${d}:nth-child(4) {
      transform: none;
      width: 100%;
      height: ${i(3)};
    }

    ${d}:nth-child(5) {
      transform: none;
      width: ${i(38)};
      max-width: 100%;
      height: ${i(3)};
    }

    ${d}:nth-child(6) {
      transform: none;
      width: ${i(30)};
      height: ${i(3)};
    }

    ${d}:nth-child(7) {
      transform: none;
      width: ${i(15)};
      height: ${i(2.1)};
    }

    ${d}:nth-child(8) {
      transform: none;
      width: ${i(9)};
      height: ${i(1.75)};
    }
  }
`,p=a.div.withConfig({displayName:"SkeletonContentWrapper"})`
  ${r(s.lg)} {
    display: grid;
    grid-template-columns: repeat(12, 1fr);
    gap: ${i(4)};
  }

  ${u}:last-child {
    &::after {
      height: 0;
    }
    ${n(s.lg)} {
      padding: ${i(2)} 0 0 0;
    }
  }
`;e.exports={SkeletonLoaderWrapper:m,SkeletonHeaderWrapper:c,SkeletonContentWrapper:p,SkeletonItemWrapper:u}},58272:(e,t,o)=>{const a=o(5556),i=o(96540),r=o(73275),{FullBleedBannerWrapper:n,GridWrapper:l,SectionTitleWrapper:s,SectionDekWrapper:d,FullBleedTextWrapper:m}=o(93971),c=e=>{const{dek:t,fullBleedVisualAsset:o,hed:a,isLazy:c}=e;return i.createElement(n,null,i.createElement(l,null,i.createElement(m,null,a&&i.createElement(s,{as:"h2",dangerouslySetInnerHTML:{__html:a}}),t&&i.createElement(d,{as:"p",dangerouslySetInnerHTML:{__html:t}})),o&&i.createElement(r,{...o,isLazy:c})))};c.propTypes={dek:a.string,fullBleedVisualAsset:a.object,hed:a.string,isLazy:a.bool},c.displayName="FullBleedBanner",e.exports=c},99017:(e,t,o)=>{const{asConfiguredComponent:a}=o(12892),{asThemedComponent:i}=o(20223),r=o(75703);e.exports=i(a(r,"FullBleedBanner"))},93971:(e,t,o)=>{const a=o(75999).default,{BaseText:i}=o(76955),{SpanWrapper:r}=o(18117),{calculateSpacing:n}=o(26865),l=a.div.withConfig({displayName:"FullBleedBannerWrapper"})`
  margin-bottom: ${n(3.2)};
`,s=a.div.withConfig({displayName:"FullBleedTextWrapper"})``,d=a(i).withConfig({displayName:"SectionTitleWrapper"})``;d.defaultProps={colorToken:"colors.interactive.base.white",typeIdentity:"typography.definitions.discovery.hed-feature"};const m=a(i).withConfig({displayName:"SectionDekWrapper"})``;m.defaultProps={colorToken:"colors.consumption.body.inverted.body",typeIdentity:"typography.definitions.globalEditorial.context-primary"};const c=a.div.withConfig({displayName:"GridWrapper"})`
  display: grid;

  position: relative;
  grid-template: 'box';
  z-index: 0;
  /* Grid properties */
  width: 100%;
  overflow: hidden;

  > *,
  &::before {
    grid-area: box;
  }

  ${s} {
    place-self: center;
  }

  ${d} {
    text-align: center;
  }

  ${m} {
    text-align: center;
  }

  /* semi-transparent layer to darken image */
  &::before {
    position: relative;
    opacity: 0.4;
    z-index: -1;
    background: black;
    content: '';
  }

  ${r} {
    img {
      position: relative;
      z-index: -2;
      height: auto;
      /* object-fit and aspect-ratio in use for a consistent aspect ratio pattern for the image */
      object-fit: cover;
      aspect-ratio: 3 / 2; /* @TODO: dynamicize this in order for a brand to set which ratio they prefer */
      inline-size: 100%;
      max-height: 424px; /* @TODO: max-height value should be configurable on a per brand basis */
    }
  }
`;e.exports={FullBleedBannerWrapper:l,GridWrapper:c,SectionTitleWrapper:d,SectionDekWrapper:m,FullBleedTextWrapper:s}},75703:(e,t,o)=>{const{asVariation:a}=o(81372),i=o(58272);i.Default=a(i,"Default",{}),e.exports=i},8479:(e,t,o)=>{const a=o(96540),i=o(5556),r=o(16339),n=o(56167),{HomepageHeader:l,HomePageDisclaimerWrapper:s,HomePageDisclaimer:d}=o(94631),{trackComponent:m}=o(92716),c=e=>{a.useEffect((()=>{m("HeaderGroup")}),[]);const{bundle:{dangerousBundleDek:t,bundleTitle:o,lede:i,bundleBody:c,hideAffiliateDisclaimer:u,headerChipLinks:p,shouldEnableSubNavigation:g,shouldEnableLede:h,hasDefaultAffiliateDisclaimer:y},navigation:{subchannelLinks:b}}=e;return a.createElement(a.Fragment,null,a.createElement(l,{dangerousHed:o,subHed:t,lede:i,toggleChipsWithLink:p,shouldEnableSubNavigation:g,shouldEnableLede:h,type:"header"}),Boolean(c)&&a.createElement(r,{body:c}),y&&!u&&a.createElement(s,null,a.createElement(d,null)),b?.length>0&&a.createElement(n,{links:b,hasBorders:!0,isCentered:!0,isSlim:!0}))};c.propTypes={bundle:i.object,navigation:i.shape({subchannelLinks:i.arrayOf(i.object)})},e.exports=c},86559:(e,t,o)=>{const{asConfiguredComponent:a}=o(12892),i=o(8479);e.exports=a(i,"HeaderGroup")},60404:(e,t,o)=>{const a=o(5556),i=o(96540),r=o(74992),n=o(35864),{componentTracking:l}=o(90090),{trackComponent:s}=o(92716),{HorizontalListContainer:d,HorizontalListGrid:m,HorizontalListItem:c,HorizontalListTitle:u,HorizontalListWrapper:p}=o(1189),g=({dangerousHed:e,hasDividerAbove:t,hasTopMobilePadding:o,hasTopSpacing:a,hasVerticalRule:g,hideRubricItemSummary:h,items:y,sectionTitleVariation:b,sectionTitleTypeToken:f,shouldEnableDekStyling:C,shouldHideBylines:S,shouldEnableBundleComponentAnalytics:$,shouldThumbnailAlignTop:w,summaryItemVariation:k})=>{i.useEffect((()=>{s("HorizontalList")}),[]);const v=n[b]||n,T=r[k]||r;return y&&y.length>0?i.createElement(p,{"data-testid":"HorizontalListWrapper",hasTopSpacing:a},i.createElement(d,{hasDividerAbove:t},e&&i.createElement(u,{as:v,dangerousHed:e,sectionTitleTypeToken:f}),i.createElement(m,{"data-testid":"HorizontalListGrid"},y.map(((t,a)=>{const r=l.addDataSectionTitleAttribute($,e,a);return i.createElement(c,{as:T,key:t.copilotID,hedTag:"h3",analyticsDataAttribute:r,...t,hasRule:!1,hasTopMobilePadding:o,hideRubricItemSummary:h,hasVerticalRule:g&&a>0,shouldEnableDekStyling:C,shouldHideBylines:S,shouldThumbnailAlignTop:w})}))))):null};g.propTypes={dangerousHed:a.string,hasDividerAbove:a.bool,hasTopMobilePadding:a.bool,hasTopSpacing:a.bool,hasVerticalRule:a.bool,hideRubricItemSummary:a.bool,items:a.array,sectionTitleTypeToken:a.oneOf(["subhed-section-primary","subhed-section-collection"]),sectionTitleVariation:a.string,shouldEnableBundleComponentAnalytics:a.bool,shouldEnableDekStyling:a.bool,shouldHideBylines:a.bool,shouldThumbnailAlignTop:a.bool,summaryItemVariation:a.string},g.defaultProps={dangerousHed:"",hasDividerAbove:!1,hasTopMobilePadding:!1,hasTopSpacing:!1,hasVerticalRule:!0,hideRubricItemSummary:!1,items:[],sectionTitleTypeToken:"subhed-section-primary",sectionTitleVariation:"LineAboveLineBelowTextCenter",shouldEnableBundleComponentAnalytics:!1,shouldEnableDekStyling:!0,shouldHideBylines:!1,shouldThumbnailAlignTop:!1,summaryItemVariation:"SideBySideThirds"},g.displayName="HorizontalList",e.exports=g},82363:(e,t,o)=>{const{asConfiguredComponent:a}=o(12892);e.exports=a(o(60404),"HorizontalList")},1189:(e,t,o)=>{const a=o(75999).default,{BREAKPOINTS:i}=o(96472),{maxThresholds:r}=o(99906),{calculateSpacing:n,getColorToken:l,getDecoration:s,getTypographyStyles:d,minScreen:m}=o(26865),c=o(86659),{GridItem:u}=o(40653),{SectionTitleHed:p}=o(33500),g=a(c.EvenFourMobileUp).withConfig({displayName:"HorizontalListGrid"})`
  &&& {
    grid-row-gap: 0;

    /* the grids are designed around 'max-widths', so the tablet grid kicks in at 769, but we actually want 768 */
    @media (min-width: ${i.md}) {
      grid-template-columns: repeat(12, 1fr);
    }

    @media (min-width: ${i.md}) and (max-width: ${r.lg}px) {
      position: relative;
      grid-column-gap: ${n(4)};
      grid-template-columns: repeat(12, 1fr);

      /* crosshairs y axis */
      &::after {
        position: absolute;
        left: 50%;
        background: ${({theme:e})=>l(e,"colors.discovery.body.white.divider")};
        width: 1px;
        height: 100%;
        content: '';
      }
    }

    > ${u} {
      @media (max-width: ${r.lg}px) {
        padding-top: ${n(2)};
      }

      @media (min-width: ${i.lg}) {
        /* grids dont turn over until xxl so had to override */
        grid-column: auto / span 3;
      }

      /* crosshairs x axis */
      :nth-child(1),
      :nth-child(2) {
        @media (min-width: ${i.md}) and (max-width: ${r.lg}px) {
          position: relative;

          &::before {
            position: absolute;
            bottom: 0;
            background: ${({theme:e})=>l(e,"colors.discovery.body.white.divider")};
            width: 100%;
            height: 1px;
            content: '';
          }
        }
      }

      :nth-last-child(1) {
        > div {
          @media (max-width: ${r.md}px) {
            border-bottom: none;
          }
        }
      }

      @media (min-width: ${i.md}) and (max-width: ${r.lg}px) {
        grid-column: auto / span 6;
      }
    }
  }
`,h=a.div.withConfig({displayName:"HorizontalListItem"})`
  &&& {
    border-color: ${({theme:e})=>l(e,"colors.discovery.body.white.divider")};

    @media (max-width: ${r.md}px) {
      border-bottom-width: 1px;
      border-bottom-style: solid;
      padding: 0;
      ${({hasTopMobilePadding:e})=>e&&"padding-top: 1rem; padding-bottom: 2rem"}
    }

    @media (min-width: ${i.md}) and (max-width: ${r.lg}px) {
      border: none;
    }

    @media (max-width: ${r.lg}px) {
      grid-column-gap: ${n(0)};
      align-items: center;
      padding-bottom: 0;
      ${({hasTopMobilePadding:e})=>e&&"padding-top: 1rem; padding-bottom: 2rem"}
    }

    @media (min-width: ${i.lg}) {
      grid-column-gap: ${n(2)};
      border: none;
      padding-top: ${n(2)};
      height: 100%;

      &::before {
        top: ${n(2)};
        left: calc(var(--grid-gap) / -2);
        height: calc(100% - 1rem);
      }
    }

    .summary-item__hed-link,
    .summary-item__hed-link:link,
    .summary-item__hed-link:visited {
      .summary-item__hed {
        margin-bottom: ${n(1)};
        ${({theme:e})=>d(e,"typography.definitions.discovery.subhed-section-tertiary")};
        color: ${({theme:e})=>l(e,"colors.discovery.lead.primary.hed")};
      }
    }

    .summary-item__asset-container {
      @media (max-width: ${r.lg}px) {
        margin: ${n(2)} ${n(2)}
          ${n(2)} 0;
        ${({shouldThumbnailAlignTop:e})=>e&&"align-self: baseline; margin-top: 0;"}
      }
    }

    .summary-item__asset-container {
      width: ${n(8)};
    }

    &.summary-item--text-align-center {
      .summary-item__asset-container {
        margin: 0 auto;
      }
    }

    &.summary-item--layout-placement-side-by-side {
      grid-column-gap: ${n(2)};
      align-items: normal;

      &.summary-item--layout-proportions-33-66 {
        grid-template-columns: ${n(8)} 1fr 1fr;
      }

      &.summary-item--layout-proportions-66-33 {
        grid-template-columns: 1fr 1fr ${n(8)};
      }

      .summary-item__content {
        padding-top: 0;
      }
    }

    .summary-item__content {
      padding: ${n(2)} 0 ${n(2)};

      @media (max-width: ${r.lg}px) {
        margin-bottom: 0;
      }
    }

    .summary-item__dek {
      margin: 0;
      /* allows short deks to occupy same space as wrapped deks */
      min-height: 30px;
      ${({theme:e,shouldEnableDekStyling:t})=>t&&d(e,"typography.definitions.globalEditorial.context-tertiary")};
      ${({theme:e,shouldEnableDekStyling:t})=>t&&`color: ${l(e,"colors.discovery.body.white.context-tertiary")}`};
    }
  }
`,y=a.div.withConfig({displayName:"HorizontalListTitle"})`
  margin-bottom: ${n(3)};

  ${p} {
    color: ${({theme:e})=>l(e,"colors.discovery.lead.primary.hed")};
    ${({theme:e,sectionTitleTypeToken:t})=>d(e,`typography.definitions.discovery.${t}`)};
  }
`,b=a(c.WithMargins).withConfig({displayName:"HorizontalListWrapper"})`
  grid-row-gap: ${n(0)};

  && {
    ${({hasTopSpacing:e})=>e?`\n          ${m(i.md)} {\n            margin-top: ${n(4)};\n          }\n        `:""}
  }

  > ${u} {
    grid-column: 1 / span 4;

    @media (min-width: ${i.md}) {
      grid-column: 1 / span 12;
    }
  }
`,f=a.div.withConfig({displayName:"HorizontalListContainer"})`
  --divider-width: ${({theme:e})=>s(e,"dividerWidth")};

  ${({hasDividerAbove:e,theme:t})=>e?`\n    border-top: var(--divider-width) solid ${l(t,"colors.discovery.body.white.divider")};\n    margin-top: ${n(3)};\n\n    ${m(i.md)} {\n      padding-top: ${n(3)};\n    }\n  `:""}
`;e.exports={HorizontalListContainer:f,HorizontalListGrid:g,HorizontalListItem:h,HorizontalListTitle:y,HorizontalListWrapper:b}},99786:(e,t,o)=>{const a=o(5556),i=o(96540),r=o(22816),{trackComponent:n}=o(92716),{LiveStreamEmbedWrapper:l,LiveStreamHed:s}=o(34039),d=({livestreamUrl:e,dangerousHed:t})=>(i.useEffect((()=>{n("LiveStreamEmbed")}),[]),i.createElement(l,null,t&&i.createElement(s,{dangerousHed:t}),i.createElement(r,{url:e,shouldAllowFullScreen:!0,shouldApplyAspectRatio:!0,sandbox:"allow-scripts allow-same-origin",height:"100%",width:"100%",isLazyLoaded:!1})));d.propTypes={dangerousHed:a.string,livestreamUrl:a.string.isRequired},e.exports=d},5333:(e,t,o)=>{e.exports=o(99786)},34039:(e,t,o)=>{const a=o(75999).default,i=o(35864),{calculateSpacing:r}=o(26865),n=a.div.withConfig({displayName:"LiveStreamEmbedWrapper"})`
  margin: 0 auto;
  padding: 0 1.5rem;
  max-width: 720px;
`;n.displayName="LiveStreamEmbedWrapper";const l=a(i.TextCenter).withConfig({displayName:"LiveStreamHed"})`
  margin-bottom: ${r(2)};
  padding-top: ${r(6)};
`;l.displayName="LiveStreamHed",e.exports={LiveStreamEmbedWrapper:n,LiveStreamHed:l}},40938:(e,t,o)=>{const a=o(5556),i=o(96540),{generateId:r}=o(54318),{MultiPackageRow:n}=o(89656),l=e=>{if(!e.children)return null;const{hed:t,dangerousHed:o,container:a,copilotId:l}=e.children.props||{};let s;return t?s=r(e.children.props,"hed"):o?s=r(e.children.props,"dangerousHed"):a?.hed?s=r(e.children.props.container,"hed"):a?.dangerousHed?s=r(e.children.props.container,"dangerousHed"):l?s=l:a?.copilotId&&(s=a.copilotId),i.createElement(n,{...e,id:s},e.children)};l.propTypes={children:a.node},l.displayName="MultiPackageRow",e.exports=l},3771:(e,t,o)=>{const{asConfiguredComponent:a}=o(12892),i=o(40938);e.exports=a(i,"MultiPackageRow")},97737:(e,t,o)=>{const a=o(96540),i=o(5556),r=o(32485),{useIntl:n}=o(3442),l=o(19607),s=o(31498),d=o(42594),{trackComponent:m}=o(92716),{trackingProducts:c}=o(79133),u=o(86630),p=o(42630),g=o(577),h=o(71284),{PaymentGateway:y}=o(92807),b=o(48985),f=o(67020),C=o(59505),{LinkBanner:S}=o(82873),{NavigationList:$}=o(2505),w=o(5333),k=o(82363),v=o(30637),T=o(35727),x=o(29412),I=o(13478),B=o(35862),E=o(10931),D=o(91706),H=o(84311),N=o(77504),P=o(82597),M=o(78250),L=o(29693).A,F=o(43709),A=o(13113),R=o(22651),_=o(69031),V=o(46793),W=o(10220),O=o(29794),U=o(72775),G=o(31828),j=o(50417),z=o(41096),q=o(18814),K=o(3670),J=o(63505),Q=o(99017),X=o(3771),Y=o(90111),{PodcastDetailPageSummaryRiver:Z}=o(52643),ee=o(40133).A,{Ticker:te}=o(12501),{findComponentOptions:oe,ProductListingItems:ae}=o(71724),{CMUnitWrapper:ie,DiscoveryQuoteRow:re,EventsListWrapper:ne,MultiPackageContainer:le,MultiPackageReadMore:se,NewsFeedWrapper:de,NewsletterWrapper:me,PromoBoxWrapper:ce,SubTopicDiscoveryWrapper:ue,TickerWrapper:pe,MultipackageNoItemsBlock:ge,MultiPackageBodyWrapperGrid:he,SectionJumpLinksWrapper:ye,UtilityButton:be}=o(89656),fe="row-content",Ce=o(48887),Se=o(86659),$e=o(49350),we=o(18853),ke=o(91323),{minThresholds:ve}=o(99906),Te=o(30583),{RIVER_LAYOUTS:xe}=o(94776),Ie=o(75883),Be=o(41953),Ee=o(87963),De=o(3990),{trackNewsletterEvent:He}=o(14307),Ne=()=>()=>a.createElement(y,{group:"ads"},a.createElement(l,{position:"rail"}));function Pe(e,{shouldUseGridForEmbed:t,shouldUseJumpLinksSectionStyleForEmbed:o,shouldShowAdsInMultiPackageBody:i}){const r=t?Se.NarrowContentWithWideAdRail:he;if(i)return a.createElement(Ce,{FullBleedContentWrapper:r,GeneralContentWrapper:r,RailContent:Ne(),jsonml:e.body});const n=a.createElement(Y,{copilotId:e.copilotId,body:e.body,dangerousHed:e.dangerousHed,dangerousDek:e.dangerousDek});return o?a.createElement(ye,{className:"verso-section-jump-links-wrapper"},n):n}function Me(e){return!!e?.items?.length}function Le(e,t,o,i,n={},m={}){const{buttonVariation:c,btnStyle:Y,collageComponentTemplates:ae,associatedComponentRules:le,gridVariationForEmbed:he,hasCarouselSliderPagination:ye,hasControls:Ce,hasDiscoveryPullQuoteUnderline:Se,hasNavigationButtonVariation:Ne,hasCarouselSliderPaginationForArticle:Fe,hasPlpFilterableContainerBackgroundColor:Ae,hasPlpFilterableContainerLightBackgroundColor:Re,hasRelatedContainerBackgroundColor:_e,hasVersoFeaturesIncreasedVerticalPadding:Ve,hasVersoFeaturesIncreasedVerticalPaddingTop:We,hasNoBottomMargin:Oe,hasNoTopBottomMarginOnMobile:Ue,hasMarginBottomMultiPackageRow:Ge,hasMarginTopMultiPackageRow:je,hasMediumMargin:ze,hasReducedMargin:qe,hasStickyLinkBanner:Ke,hasTickerSpecialTheme:Je,hasTopAndBottomBorderQuote:Qe,hasNoBackgroundColor:Xe,hasNoStickyNavigationBanner:Ye,ProductListingCarouselContainersData:Ze,lightBgLinkBannerLayout:et,lowestHierarchy:tt,includeSummaryCollageEight:ot,isEmbedWrapperFullBleed:at,shouldEnableBundleComponentAnalytics:it,shouldHideAds:rt,shouldHideNewsletter:nt,shouldCheckProductInView:lt,shouldUseConstrainedParagraph:st,shouldUseJumpLinksSectionStyleForEmbed:dt,shouldUseThreeColumnsForContributors:mt,shouldUseFourColumnsForContributors:ct,shouldUseGridForEmbed:ut,shouldShowAdsInMultiPackageBody:pt,shouldUseGridWrapperForEmbed:gt,shouldShowPaginatedButtonAtEnd:ht,shouldShowSummaryGridButton:yt,hideCuratedShowsList:bt,showPriceForProduct:ft,expVariationName:Ct,formatMessage:St,nativeTrendingPosition:$t,summaryCollageOneVariation:wt}=m,kt=P[wt];let vt="";if(le){const t=oe(e,le);vt=t?.behavior??vt}const Tt=!oe(e,ae)&&n.featureFlags.preferCollectionGrid,xt=n.featureFlags.hasNewsletterWithoutWrapper;it&&(e.shouldEnableBundleComponentAnalytics=it);const It=e=>(Ze&&Ze[0])===e,{newsletterId:Bt,dangerousHed:Et="",frequencyBadge:Dt=""}=n.newsletter||{},Ht=(e,t)=>{if(!e)return;t();const o={type:"impression",newsletter_id:String(Bt),newsletter_title:Et,cadence:Dt,subject:"verso-hp-midpage"};He(o)},Nt=({container:e,summaryCollageVariation:t})=>Me(e)?a.createElement(X,{dataJourneyHook:fe,key:i,hasNoBottomMargin:!0,hasNoTopMargin:!!o.hasVersoFeaturesReducedMargin,hasMarginBottomMultiPackageRow:Ge,hasMarginTopMultiPackageRow:je,hasNoTopBottomMarginOnMobile:Ue},a.createElement(V,{container:e,hasIncreasedVerticalPadding:Ve,hasIncreasedVerticalPaddingTop:We,hasMinimalVerticalSpacing:o.hasVersoFeaturesReducedMargin,lowestHierarchy:n.bundle.isDestinationBundle?tt:"",shouldPreferCollectionGrid:Tt,shouldUseAdInCollectionGrid:n.featureFlags.shouldUseAdInCollectionGrid,isDestinationBundle:n.bundle.isDestinationBundle,summaryCollageVariation:t,hasNoTopBottomMarginOnMobile:Ue,hasReducedMargin:qe,shouldUseCustomMargin:o.shouldUseCustomMargin})):null;switch(e.template){case"verso-features":case"verso-native-five-feature":case"verso-native-three-feature":case"verso-search-features":case"verso-article-and-curated-search":case"verso-features-with-recs-override":case"verso-multi-package-feature":return Nt({container:e});case"spotlight-article":return a.createElement(X,{key:i,dataJourneyHook:fe,hasReducedMargin:qe},a.createElement(A,{...e}));case"spotlight-contributor":return a.createElement(X,{key:i,dataJourneyHook:fe,hasReducedMargin:qe,hasRightAndLeftMargin:!0},a.createElement(A.ContributorSummarySpotlight,{...e}));case"spotlight-story":return a.createElement(X,{key:i,dataJourneyHook:fe,hasReducedMargin:qe,hasRightAndLeftMargin:!0},a.createElement(A.StorySummarySpotlight,{...e}));case"verso-native-featured-item":return a.createElement(X,{key:i,dataJourneyHook:fe,hasReducedMargin:qe},a.createElement(kt,{...e,hasPaddingOnContent:!0,customNativeBackgroundColor:"colors.background.adContainer.special"}));case"verso-audio-article":return a.createElement(X,{key:i,className:r("collection-grid-row"),hasReducedMargin:qe},a.createElement(D.FourColumnsWithIcon,{...e}));case"verso-features-rows":return Nt({container:e,summaryCollageVariation:"RowsWithDekAndItemsBelow"});case"verso-promobox":case"solo-promo":return a.createElement(X,{key:i,dataJourneyHook:fe,hasMarginTopMultiPackageRow:je},a.createElement(ce,null,a.createElement(T,{isInvertedTheme:t,...e,isInverted:n.bundle.isInvertedTheme})));case"verso-homepage-event-list":return e.eventItems&&a.createElement(X,{key:i,dataJourneyHook:fe},a.createElement(ne,null,a.createElement(f,{events:[e.eventItems]})));case"verso-homepage-tabbable-event-list":return e.eventItems&&a.createElement(X,{key:i,dataJourneyHook:fe},a.createElement(ne,null,a.createElement(f.SortByMonth,{events:e.eventItems,links:e.links,marquee:e.marquee,shouldUseTabs:e.shouldUseTabs,title:""})));case"verso-homepage-event":return e.eventItems&&a.createElement(X,{key:i,dataJourneyHook:fe},a.createElement(ne,null,a.createElement(f.SortByMonth,{events:[e.eventItems]})));case"verso-pullquote":return a.createElement(X,{key:i,dataJourneyHook:fe,hasNoTopBottomMarginOnMobile:Ue},a.createElement(re,{hasTopAndBottomBorderQuote:Qe},a.createElement(b,{...e,hasUnderline:Se})));case"verso-spotlight-contributor":return a.createElement(X,{key:i,dataJourneyHook:fe,hasReducedMargin:qe},a.createElement(z,{...e}));case"verso-summary-spotlight":return a.createElement(X,{key:i,dataJourneyHook:fe},a.createElement(R,{...e}));case"verso-native":return rt?null:a.createElement(X,{dataJourneyHook:fe,className:"homepage__native-ad",hasReducedMargin:qe,hasMediumMargin:ze,hasNoTopBottomMarginOnMobile:Ue,isNativeAd:!0,key:i},a.createElement(y,{group:"ads"},a.createElement(l,{position:"promo"})));case"verso-cne-video":case"verso-cne-search-video":{const{dangerousDek:t,dangerousHed:o,isSpecialTheme:r,items:n,shouldUseBundleData:l,hasBottomMargin:s,hasGridWithMargins:d,hasTopMargin:m,shouldHideCNEVideoDek:c}=e;return a.createElement(X,{className:"verso-bundle-cne-embed",key:i,dataJourneyHook:fe,hasMediumMargin:ze,hasMarginTopMultiPackageRow:je,hasNoBottomMargin:r&&Oe,hasNoTopBottomMarginOnMobile:Ue},a.createElement(u,{dangerousHed:o,dangerousDek:t,isSpecialTheme:r,items:n,shouldUseBundleData:l,shouldHideCNEVideoDek:c,shouldHaveTeaser:!0,hasBottomMargin:s,hasGridWithMargins:d,hasTopMargin:m}))}case"verso-native-cne-video":{if(!Me(e))return null;const{dangerousHed:t,items:o}=e;return a.createElement(X,{className:"verso-bundle-cne-embed",key:i,dataJourneyHook:fe},a.createElement(u,{dangerousHed:t,items:o}))}case"verso-related":case"verso-related-list-curation":return a.createElement(X,{dataJourneyHook:fe,key:i,className:r({"homepage__related-row":_e,"summary-collection-row":!0}),hasMarginBottomMultiPackageRow:Ge,hasMarginTopMultiPackageRow:je,hasNoBottomMargin:Oe,hasMediumMargin:ze},a.createElement(B,{...e,hasBackgroundColor:_e,nativeTrendingPosition:$t,shouldTrackSnowplowRecircEvent:!0}));case"verso-searchable-summary-collection":{const{dangerousHed:t}=e;return a.createElement(X,{className:"verso-searchable-summary-collection"},a.createElement(x,{dangerousHed:t}))}case"verso-summary-collection-row":return a.createElement(X,{className:"verso-summary-collection-row summary-collection-row",key:i,dataJourneyHook:fe,hasMarginTopMultiPackageRow:je},a.createElement(B,{isInvertedTheme:t,...e}));case"verso-summary-grid-compact":return Me(e)?a.createElement(X,{className:"verso-summary-grid-compact",key:i,dataJourneyHook:fe,hasNoBottomMargin:Oe},a.createElement(ne,null,a.createElement(E,{...e,hasButton:yt,showPrice:ft}))):null;case"verso-news-feed":return a.createElement(X,{key:i,className:"news-feed-row",dataJourneyHook:fe},a.createElement(de,null,a.createElement(d,{...e})));case"verso-river":case"verso-river-list":{const{bundle:{containers:r,homepagePromoUnitOrder:l=[],isPodcastBundle:s}}=n,d=l.map(((e,a)=>Le(r.find((t=>e===t.template))||{template:e},t,o,a,n))).filter(Boolean),{dangerousHed:m="",noChannelItems:u=!1,searchUrl:p="",hasRule:g=!0}=e,h=new URLSearchParams(p);return e.searchQuery=h.get("q"),a.createElement("div",{key:i},u&&(h.get("q")||h.get("hierarchy"))&&a.createElement(X,{dataJourneyHook:fe,hasMediumMargin:ze,hasReducedMargin:qe,hasNoTopMargin:!!o.hasNoTopMargin,hasNoBottomMargin:!!o.hasNoBottomMargin,hasMarginTopMultiPackageRow:je},a.createElement(ge,{className:"no-items",hasRule:g},a.createElement("h3",null,St(L.noStories)),a.createElement("div",null,a.createElement("p",null,St(L.exploreInstead))))),a.createElement(X,{dataJourneyHook:fe,hasMediumMargin:ze,hasReducedMargin:qe,hasNoTopMargin:!!o.hasNoTopMargin,hasNoBottomMargin:!!o.hasNoBottomMargin,hasNoTopBottomMarginOnMobile:Ue,hasMarginTopMultiPackageRow:je},s?a.createElement(Z,{...e,shouldShowRiverHed:!0,summaryItemHedTag:"h3",hasLineAboveBelowInTitle:!0,hasLineAboveBelowTitleHead:!0,hasExtraTitlePadding:!0,dangerousHed:m||n.relatedArticleHed||St(ee.relatedArticleHed),chunkSize:3,summaryItemVariation:"SideBySideDesktopOnly",shouldHidePublishDate:!1,hasRail:!1,hasRule:u?!u:g}):a.createElement(H,{...e,summaryItemHedTag:"h3",promoUnits:d,recircRiver:(Pt=m,Pt.replace(/<[^>]*>/g,"")),hasRule:u?!u:g})),!ht&&function(e,t,o,i={}){return xe[i?.layout]?.isPaginated&&a.createElement(se,{key:"paginated","data-test-id":"read-more-button-between"},a.createElement(v,{currentPage:e.bundle.paginatedPage,totalResults:i.totalResults,limit:i.limit,buttonVariation:t,btnStyle:o,filter:i.filter,searchQuery:i.searchQuery,shouldEnableBundleComponentAnalytics:i.shouldEnableBundleComponentAnalytics}))}(n,c,Y,e))}case"summary-carousel":{if(!Me(e))return null;const{items:t,dangerousHed:o,dangerousDek:r}=e;return a.createElement(X,{key:i,dataJourneyHook:fe,hasNoBottomMargin:Oe,hasNoTopBottomMarginOnMobile:Ue},a.createElement(F,{items:t,dangerousHed:o,dangerousDek:r,shouldEnableBundleComponentAnalytics:it,hasNoTopBottomMarginOnMobile:Ue,href:"/video",inputKind:"link"}))}case"verso-native-one-river":return Me(e)?a.createElement(X,{key:i,dataJourneyHook:fe},a.createElement(H,{isMidContentAdsDisabled:n.bundle.isMidContentAdsDisabled,...e,shouldShowRiverHed:!0,hasLineAboveBelowTitleHead:!0,hasRule:!1,hasNoTopBottomMarginOnMobile:Ue})):null;case"newsletter":case"newsletter-subscribe":return nt?null:xt?a.createElement(De,{onIntersectionViewport:Ht,observerOptions:{rootMargin:"0px"},className:"multipackage-newsletter-viewport",key:i},a.createElement(g,{...n.newsletter,sourceCode:"verso-hp-midpage",position:`container-newsletter-${i}`})):a.createElement(X,{className:"homepage__newsletter-row",key:i,dataJourneyHook:fe},a.createElement(me,null,a.createElement(De,{onIntersectionViewport:Ht,observerOptions:{rootMargin:"0px"},className:"multipackage-newsletter-viewport"},a.createElement(g,{...n.newsletter,sourceCode:"verso-hp-midpage"}))));case"verso-ticker":return a.createElement("div",{key:i,className:r("ticker-view",{"ticker-view--has-special-theme":Je}),"data-journey-hook":[0,2].includes(i)?null:fe},a.createElement(pe,null,a.createElement(h,{position:"cm-ticker"})),!n.featureFlags.hideTicker&&function(e,t,o={},i={}){const{hasNoBottomMargin:r,hasReducedMargin:n,tickerMarginTopType:l,hasVersoFeaturesReducedMargin:s,hasMediumMargin:d}=i;return e>0?a.createElement(X,{key:e,hasReducedMargin:n,hasNoTopMargin:!!s,hasNoBottomMargin:!!r,hasMediumMargin:d},a.createElement(pe,{isInvertedTheme:t},a.createElement(M,{marginTopType:l,...o,index:e,isInvertedTheme:t}))):a.createElement(pe,{key:e,isInvertedTheme:t},a.createElement(M,{marginTopType:l,hasMinimalBottomMargin:n,index:e,...o,isInvertedTheme:t}))}(i,n.bundle.isInvertedTheme,e,o));case"verso-link-banner":{let t=Ke;return"VisualCarousel"===e.layout&&(t=!1),e.hasContent&&a.createElement(X,{key:i,dataJourneyHook:fe,hasMediumMargin:ze,hasNoBottomMargin:Oe,hasStickyLinkBanner:t,hasLightBgForLinkBanner:et===e.layout},a.createElement(S,{...e}))}case"verso-navigation-list":return e.hasContent&&a.createElement(X,{key:i,dataJourneyHook:fe,hasMediumMargin:ze,hasNoBottomMargin:Oe,hasStickyLinkBanner:("NavigationListAnchored"===e.layout||"NavigationListTextOverlayOnImage"===e.layout)&&!Ye,hasLightBgForLinkBanner:et===e.layout},a.createElement($,{...e,isInvertedTheme:t,shouldTrackSnowplowEvent:!0}));case"verso-image-slide-show":return e.hasContent?a.createElement(X,{dataJourneyHook:fe,key:i,hasMediumMargin:ze,hasMarginTopMultiPackageRow:je},a.createElement(C,{...e.imageSlideShowData})):null;case"list":return a.createElement(X,{key:i,dataJourneyHook:fe},a.createElement(H,{...e}));case"verso-native-list":return Me(e)?a.createElement(X,{key:i,dataJourneyHook:fe},a.createElement(H,{...e,summaryItemVariationList:["SideBySideCenterImageLeft","SideBySideCenterImageRight"],summaryItemClassName:"summary-item--discovery-hed-consumption-dek"})):null;case"verso-featured-item":return a.createElement(X,{dataJourneyHook:fe,className:"verso-featured-item-row",key:i,hasReducedMargin:qe,hasNoTopMargin:!!o.hasVersoFeaturesReducedMargin,hasNoBottomMargin:Oe,hasNoTopBottomMarginOnMobile:Ue},a.createElement(kt,{...e,hasNoTopBottomMarginOnMobile:Ue}));case"verso-section-jump-links":return a.createElement(X,{key:i,className:"verso-embed-row verso-section-jump-links-row",dataJourneyHook:fe},Pe(e,{shouldUseGridForEmbed:ut,shouldUseConstrainedParagraph:st,shouldUseJumpLinksSectionStyleForEmbed:dt,shouldUseGridWrapperForEmbed:gt,gridVariationForEmbed:he}));case"verso-collection-grid":case"verso-native-two-river":return Me(e)?a.createElement(X,{key:i,className:"collection-grid-row",dataJourneyHook:fe,hasNoBottomMargin:!!o.hasNoBottomMargin,hasNoTopBottomMarginOnMobile:Ue},a.createElement(D,{...e})):null;case"verso-contributors":return a.createElement(X,{key:i,className:r("collection-grid-row",vt),hasReducedMargin:qe,hasNoBottomMargin:Oe,hasNoTopBottomMarginOnMobile:Ue},function(e,t,o){return t?a.createElement(D.ContributorsInThreeColumnsWithButton,{...e}):o?a.createElement(D.ContributorsInFourColumns,{...e}):a.createElement(D.Contributors,{...e})}(e,mt,ct));case"verso-issue-feature":return a.createElement(X,{dataJourneyHook:fe,key:i,className:r("verso-issue-feature-row",{[vt]:ot}),hasReducedMargin:qe,hasNoTopBottomMarginOnMobile:Ue},a.createElement(O,{...e}));case"verso-cm-unit":return a.createElement(X,{key:i,className:"cm-unit-row",dataJourneyHook:fe},a.createElement(ie,null,a.createElement(h,{position:"homepage-mid-content"})));case"verso-cta-link":return e.hasLink?"hasMultiPackageRowWrapper"===e.layout?a.createElement(X,{key:i,alignItem:"center",dataJourneyHook:fe},a.createElement(be,{...e,btnStyle:"outlined"})):a.createElement(be,{...e,btnStyle:"outlined"}):null;case"verso-curated-shows":case"verso-tags-list":return Me(e)?a.createElement(X,{key:i,className:"curated-shows-row",dataJourneyHook:fe},a.createElement(_,{...e,hideCuratedShowsList:bt})):null;case"verso-native-product":{if(!Me(e))return null;const{items:t,dangerousHed:o}=e;return a.createElement(X,{className:"product__list",key:i,dataJourneyHook:fe},a.createElement(U,{items:t,dangerousHed:o,isSponsoredAffiliateLinksEnabled:n.bundle.isSponsoredAffiliateLinksEnabled}))}case"verso-native-product-carousel":{if(!Me(e))return null;const{items:t,dangerousHed:o}=e;return a.createElement(X,{className:"product__carousel",key:i,dataJourneyHook:fe},a.createElement(G,{items:t,dangerousHed:o,isSponsoredAffiliateLinksEnabled:n.bundle.isSponsoredAffiliateLinksEnabled,hasNoTopBottomMarginOnMobile:Ue,isFirstProductListingContainer:It(e)&&!n.bundle.hasDefaultAffiliateDisclaimer,affiliateDisclaimer:n.bundle.affiliateDisclaimer,hideAffiliateDisclaimer:n.bundle.hideAffiliateDisclaimer}))}case"verso-live-stream":return a.createElement(X,{key:i,dataJourneyHook:fe},a.createElement(w,{...e}));case"verso-topics-list":return a.createElement(X,{key:i,hasReducedMargin:qe,dataJourneyHook:fe},a.createElement(k,{...e}));case"verso-fifty-fifty":case"verso-search-fifty-fifty":return a.createElement(X,{dataJourneyHook:fe,className:"homepage__fifty-fifty-row",key:i,hasNoTopMargin:!!o.hasVersoFeaturesReducedMargin,hasNoBottomMargin:!!o.hasNoBottomMargin},a.createElement(N,{...e,Ad:l}));case"verso-mid-content-ad":return rt?null:a.createElement("div",{"data-journey-hook":fe,key:i,className:r("ad-container",{"ad-container-reduced-margin":qe})},a.createElement(y,{group:"ads"},a.createElement(l,{position:"mid-content",shouldHoldSpace:!0,shouldDisplayLabel:!0})));case"verso-embed":return a.createElement(X,{key:i,className:"verso-embed-row",dataJourneyHook:fe,hasMediumMargin:ze,isInvertedTheme:t,hasMarginTopMultiPackageRow:je},Pe(e,{shouldUseGridForEmbed:ut,shouldUseConstrainedParagraph:st,shouldShowAdsInMultiPackageBody:pt,shouldUseGridWrapperForEmbed:gt,gridVariationForEmbed:he,isEmbedWrapperFullBleed:at}));case"verso-subtopic-discovery":case"verso-subtopics":return Me(e)?a.createElement(X,{key:i,className:"verso-subtopic-discovery-row",hasMarginBottomMultiPackageRow:Ge,hasMarginTopMultiPackageRow:je,dataJourneyHook:fe},a.createElement(ue,null,a.createElement(I,{...e}))):null;case"verso-popin":return a.createElement("div",{id:e.variation,"data-journey-hook":fe});case"verso-filterable-summary-list":return a.createElement(X,{key:i,dataJourneyHook:fe,className:r({"homepage__plp-filterable-row":Ae&&!e?.isGrid}),hasNoTopMargin:!!o.hasNoTopMargin,hasNoBottomMargin:!!o.hasNoBottomMargin,hasIncreasedVerticalPadding:!0},a.createElement(W,{...e,hasCarouselSliderPagination:ye,isFirstProductListingContainer:It(e)&&!n.bundle.hasDefaultAffiliateDisclaimer,affiliateDisclaimer:n.bundle.affiliateDisclaimer,hideAffiliateDisclaimer:n.bundle.hideAffiliateDisclaimer}));case"verso-article-filterable-feature":return a.createElement(X,{key:i,dataJourneyHook:fe},a.createElement(W,{...e,hasCarouselSliderPagination:Fe}));case"verso-plp-multisearch-filterable-feature":case"verso-plp-filterable-feature":return a.createElement(X,{key:i,dataJourneyHook:fe,className:r({"homepage__plp-filterable-row":Ae&&!e?.isGrid}),hasPlpFilterableContainerLightBackgroundColor:Re,hasNoTopMargin:!!o.hasNoTopMargin,hasNoBottomMargin:!!o.hasNoBottomMargin,hasMediumMargin:ze,hasIncreasedVerticalPadding:!0},a.createElement(W,{...e,hasControls:Ce,hasCarouselSliderPagination:ye,hasNavigationButtonVariation:Ne,shouldCheckProductInView:lt,expVariationName:Ct,isFirstProductListingContainer:It(e)&&!n.bundle.hasDefaultAffiliateDisclaimer,affiliateDisclaimer:n.bundle.affiliateDisclaimer,hideAffiliateDisclaimer:n.bundle.hideAffiliateDisclaimer}));case"verso-plp-curated-visual":return a.createElement(X,{key:i,hasNoBottomMargin:Oe},a.createElement($e,{...e,isFirstProductListingContainer:It(e)&&!n.bundle.hasDefaultAffiliateDisclaimer,hideAffiliateDisclaimer:n.bundle.hideAffiliateDisclaimer}));case"verso-plp-manual-curated":case"verso-plp-search-curated":return a.createElement(X,{key:i,hasPlpFilterableContainerLightBackgroundColor:!Xe&&"ContentCarousel"===e.templateLayout},a.createElement(we,{...e,hasCarouselSliderPagination:ye,isFirstProductListingContainer:It(e)&&!n.bundle.hasDefaultAffiliateDisclaimer,affiliateDisclaimer:n.bundle.affiliateDisclaimer,hideAffiliateDisclaimer:n.bundle.hideAffiliateDisclaimer}));case"verso-pim-collection":return a.createElement(X,{className:"verso-pim-collection-row",key:i},a.createElement(ke,{container:e,pimCollectionBundleLinks:n.bundle.pimCollectionBundleLinks,isMobileView:n.bundle.isMobileView,shouldHideFilterComponent:n.bundle.pimCollectionHiddenFilter,isFirstProductListingContainer:It(e)&&!n.bundle.hasDefaultAffiliateDisclaimer,affiliateDisclaimer:n.bundle.affiliateDisclaimer,hideAffiliateDisclaimer:n.bundle.hideAffiliateDisclaimer}));case"verso-full-bleed-banner":return a.createElement(X,{key:i,hasNoBottomMargin:Oe},a.createElement(Q,{...e}));case"verso-best-stories-package":case"verso-hero-curated-feature":return Me(e)?a.createElement(X,{key:i,hasMarginBottomMultiPackageRow:Ge,hasMarginTopMultiPackageRow:je,className:"verso-best-stories-package"},a.createElement(s,{...e})):null;case"verso-in-page-marketing-newsletter":return e.isPositionBottom?null:a.createElement(X,{className:"verso-in-page-marketing-newsletter-row",key:i},a.createElement(De,{onIntersectionViewport:Ht,observerOptions:{rootMargin:"0px"},className:"multipackage-newsletter-viewport"},a.createElement(g,{...e,sourceCode:"verso-hp-midpage",position:`container-newsletter-${i}`,key:i,newsletterType:"impact-newsletter"})));case"verso-celebrated-entrypoint":return e.asset?a.createElement(X,{key:i,dataJourneyHook:fe},a.createElement(p,{...e})):null;case"featured-contributor":return a.createElement(X,{key:i,hasNoBottomMargin:!0},a.createElement(j,{...e}),a.createElement(N,{...e,summaryItemStickTopThreshold:ve.xl}));case"all-fictions":return a.createElement(q,{...e,key:i,pageSize:e.limit,pageNumber:n.bundle.paginatedPage});case"podcast-articles":return a.createElement(K,{...e,key:i});case"articles-about-author":case"more-by-author":return a.createElement(J,{...e,key:i,pageNumber:n.bundle.paginatedPage});case"verso-flat-package":case"verso-focus-package":case"verso-puzzles-games-package":return a.createElement(X,{key:i},a.createElement(Te,{index:i,...e}));case"verso-top-story-package":return a.createElement(a.Fragment,null,a.createElement(Ie,{key:i,index:i,...e}),a.createElement(te,null));case"verso-for-you-package":return a.createElement(X,{key:i},a.createElement(Be,{index:i,...e}));case"trending-curated":case"trending-collection":return a.createElement(X,{key:i},a.createElement(D.ThreeColumns,{shouldHideDangerousDek:!0,shouldHideContributors:!0,hasItemsRule:!1,...e}));case"verso-category-feature-container":return a.createElement(X,{key:i},a.createElement(D.FourColumns,{shouldHideDangerousDek:!1,shouldHideDangerousHedOfSummaryItem:!0,shouldUseArrowIconInSummaryItemDek:!0,isCategoryFeatureContainer:!0,...e}));case"cartoons":return a.createElement(X,{key:i},a.createElement(Ee,{...e,carouselPlacedIn:"bundle"}));default:return null}var Pt}const Fe=({associatedComponentRules:e,bundleProps:t,isInvertedTheme:o,buttonVariation:i,btnStyle:l,collageComponentTemplates:s,hasDiscoveryPullQuoteUnderline:d,containers:u,gridVariationForEmbed:p,hasCarouselSliderPagination:h,hasCarouselSliderPaginationForArticle:y,shouldPushProductIds:b,hasControls:f,shouldUseCustomMargin:C,hasNoBackgroundColor:S,hasNoStickyNavigationBanner:$,lightBgLinkBannerLayout:w,hasNavigationButtonVariation:k,hasNoBottomMargin:T,hasNoTopBottomMarginOnMobile:x,hasNoTopMargin:I,hasPlpFilterableContainerBackgroundColor:B,hasPlpFilterableContainerLightBackgroundColor:E,hasRelatedContainerBackgroundColor:D,hasTickerSpecialTheme:H,hasTopAndBottomBorderQuote:N,hasVersoFeaturesReducedMargin:P,hasVersoFeaturesIncreasedVerticalPadding:M,hasVersoFeaturesIncreasedVerticalPaddingTop:L,hasMarginBottomMultiPackageRow:F,hasMarginTopMultiPackageRow:A,hasEvenSpacingMultiPackageRow:R,hasMediumMargin:_,hasReducedMargin:V,hasStickyLinkBanner:W,isMidContentAdsDisabled:O,isEmbedWrapperFullBleed:U,multiPackageCustomClassName:G,newsletterType:j,shouldAddHjIgnoreAttribute:z,shouldEnableBundleComponentAnalytics:q,shouldHideAds:K,shouldHideNewsletter:J,shouldUseConstrainedParagraph:Q,shouldUseJumpLinksSectionStyleForEmbed:Y,shouldUseGridForEmbed:Z,shouldUseGridWrapperForEmbed:ee,shouldUseThreeColumnsForContributors:te,shouldUseFourColumnsForContributors:ie,lowestHierarchy:re,shouldCheckProductInView:ne,shouldShowAdsInMultiPackageBody:de,shouldShowPaginatedButtonAtEnd:me,shouldShowSummaryGridButton:ce,hideCuratedShowsList:ue,showPriceForProduct:pe,expVariationName:ge,nativeTrendingPosition:he,summaryCollageOneVariation:ye})=>{a.useEffect((()=>{m("MultiPackages")}),[]),a.useEffect((()=>{t.bundle&&t.bundle.containers&&t.bundle.containers.length&&b&&c(t.bundle.containers[0].items)}),[t,b]);const be={hasVersoFeaturesReducedMargin:P,hasReducedMargin:V,hasMediumMargin:_,hasNoBottomMargin:T,hasNoTopMargin:I,shouldUseCustomMargin:C},fe=u.some((e=>oe(e,s)&&8===e.items.length)),Ce=ae(u),{formatMessage:Se}=n(),$e={buttonVariation:i,btnStyle:l,collageComponentTemplates:s,hasDiscoveryPullQuoteUnderline:d,associatedComponentRules:e,gridVariationForEmbed:p,hasCarouselSliderPagination:h,hasControls:f,lightBgLinkBannerLayout:w,hasNavigationButtonVariation:k,hasCarouselSliderPaginationForArticle:y,hasNoTopBottomMarginOnMobile:x,hasPlpFilterableContainerBackgroundColor:B,hasPlpFilterableContainerLightBackgroundColor:E,hasRelatedContainerBackgroundColor:D,hasTopAndBottomBorderQuote:N,hasVersoFeaturesIncreasedVerticalPadding:M,hasVersoFeaturesIncreasedVerticalPaddingTop:L,hasNoBackgroundColor:S,hasNoStickyNavigationBanner:$,hasNoBottomMargin:T,hasMarginBottomMultiPackageRow:F,hasMarginTopMultiPackageRow:A,hasMediumMargin:_,hasReducedMargin:V,hasStickyLinkBanner:W,hasTickerSpecialTheme:H,includeSummaryCollageEight:fe,isEmbedWrapperFullBleed:U,isMidContentAdsDisabled:O,ProductListingCarouselContainersData:Ce,shouldCheckProductInView:ne,shouldEnableBundleComponentAnalytics:q,shouldHideAds:K,shouldHideNewsletter:J,shouldUseConstrainedParagraph:Q,shouldUseGridForEmbed:Z,shouldUseJumpLinksSectionStyleForEmbed:Y,shouldUseGridWrapperForEmbed:ee,shouldUseThreeColumnsForContributors:te,shouldUseFourColumnsForContributors:ie,lowestHierarchy:re,shouldShowAdsInMultiPackageBody:de,shouldShowPaginatedButtonAtEnd:me,shouldShowSummaryGridButton:ce,hideCuratedShowsList:ue,showPriceForProduct:pe,expVariationName:ge,formatMessage:Se,nativeTrendingPosition:he,summaryCollageOneVariation:ye},we=u.find((({layout:e})=>xe[e]?.isPaginated)),ke=u.find((({template:e,isPositionBottom:t})=>"verso-in-page-marketing-newsletter"===e&&t)),ve=u.some((e=>"verso-plp-filterable-feature"===e.template&&e.isGrid));return a.createElement(le,{customClass:G,className:"multi-packages"+(G?` ${G}`:""),hasNoTopBottomMarginOnMobile:x,hasMarginBottomMultiPackageRow:F,hasMarginTopMultiPackageRow:A,hasEvenSpacingMultiPackageRow:R,showFooterAdPadding:ve,"data-hj-ignore-attributes":z?"":null},u.map(((e,a)=>Le(e,o,be,a,t,$e))),we&&me&&a.createElement(se,{key:"paginated","data-test-id":"read-more-button-end"},a.createElement(v,{currentPage:t.bundle.paginatedPage,totalResults:we.totalResults,limit:we.limit,btnStyle:l,buttonVariation:i,filter:we.filter,searchQuery:we.searchQuery,shouldEnableBundleComponentAnalytics:we.shouldEnableBundleComponentAnalytics})),ke&&a.createElement(X,{className:r("verso-in-page-marketing-newsletter-row",{"newletter-container-layout":!0}),hasNoBottomMargin:!!be.hasNoBottomMargin},a.createElement(g,{...ke,sourceCode:"verso-hp-midpage",position:"container-newsletter",newsletterType:j})))};Fe.defaultProps={gridVariationForEmbed:"NarrowContentWithWideAdRail",hasCarouselSliderPaginationForArticle:!1,hasEvenSpacingMultiPackageRow:!1,hasMarginBottomMultiPackageRow:!1,hasMarginTopMultiPackageRow:!0,hasMediumMargin:!1,hasNoBackgroundColor:!1,hasNoBottomMargin:!1,hasNoStickyNavigationBanner:!1,hasNoTopBottomMarginOnMobile:!1,hasNoTopMargin:!1,hasPlpFilterableContainerBackgroundColor:!1,hasPlpFilterableContainerLightBackgroundColor:!1,hasReducedMargin:!1,hasRelatedContainerBackgroundColor:!0,hasTickerSpecialTheme:!1,hasTopAndBottomBorderQuote:!1,hasVersoFeaturesIncreasedVerticalPadding:!1,hasVersoFeaturesIncreasedVerticalPaddingTop:!1,hasVersoFeaturesReducedMargin:!1,hideCuratedShowsList:!1,isEmbedWrapperFullBleed:!1,isInvertedTheme:!1,isMidContentAdsDisabled:!1,newsletterType:"impact-newsletter",shouldHideAds:!1,shouldHideNewsletter:!1,shouldPushProductIds:!1,shouldShowAdsInMultiPackageBody:!1,shouldShowPaginatedButtonAtEnd:!0,shouldShowSummaryGridButton:!0,shouldUseConstrainedParagraph:!1,shouldUseFourColumnsForContributors:!1,shouldUseGridForEmbed:!0,shouldUseGridWrapperForEmbed:!1,shouldUseJumpLinksSectionStyleForEmbed:!1,shouldUseThreeColumnsForContributors:!1,showPriceForProduct:!1,summaryCollageOneVariation:"SingleFeature",tickerMarginTopType:"small"},Fe.propTypes={associatedComponentRules:i.arrayOf(i.object),btnStyle:i.oneOf(["filled","outlined","text"]),bundleProps:i.object,buttonVariation:i.string,collageComponentTemplates:i.arrayOf(i.object),containers:i.array,expVariationName:i.string,gridVariationForEmbed:i.string,hasCarouselSliderPagination:i.bool,hasCarouselSliderPaginationForArticle:i.bool,hasControls:i.bool,hasDiscoveryPullQuoteUnderline:i.bool,hasEvenSpacingMultiPackageRow:i.bool,hasMarginBottomMultiPackageRow:i.bool,hasMarginTopMultiPackageRow:i.bool,hasMediumMargin:i.bool,hasNavigationButtonVariation:i.bool,hasNoBackgroundColor:i.bool,hasNoBottomMargin:i.bool,hasNoStickyNavigationBanner:i.bool,hasNoTopBottomMarginOnMobile:i.bool,hasNoTopMargin:i.bool,hasPlpFilterableContainerBackgroundColor:i.bool,hasPlpFilterableContainerLightBackgroundColor:i.bool,hasReducedMargin:i.bool,hasRelatedContainerBackgroundColor:i.bool,hasStickyLinkBanner:i.bool,hasTickerSpecialTheme:i.bool,hasTopAndBottomBorderQuote:i.bool,hasVersoFeaturesIncreasedVerticalPadding:i.bool,hasVersoFeaturesIncreasedVerticalPaddingTop:i.bool,hasVersoFeaturesReducedMargin:i.bool,hideCuratedShowsList:i.bool,isEmbedWrapperFullBleed:i.bool,isInvertedTheme:i.bool,isMidContentAdsDisabled:i.bool,lightBgLinkBannerLayout:i.string,lowestHierarchy:i.string,multiPackageCustomClassName:i.string,nativeTrendingPosition:i.number,newsletterType:i.string,shouldAddHjIgnoreAttribute:i.bool,shouldCheckProductInView:i.bool,shouldEnableBundleComponentAnalytics:i.bool,shouldHideAds:i.bool,shouldHideNewsletter:i.bool,shouldPushProductIds:i.bool,shouldShowAdsInMultiPackageBody:i.bool,shouldShowPaginatedButtonAtEnd:i.bool,shouldShowSummaryGridButton:i.bool,shouldUseConstrainedParagraph:i.bool,shouldUseCustomMargin:i.bool,shouldUseFourColumnsForContributors:i.bool,shouldUseGridForEmbed:i.bool,shouldUseGridWrapperForEmbed:i.bool,shouldUseJumpLinksSectionStyleForEmbed:i.bool,shouldUseThreeColumnsForContributors:i.bool,showPriceForProduct:i.bool,summaryCollageOneVariation:i.string,tickerMarginTopType:i.oneOf(["small","none","large"])},Fe.displayName="MultiPackages",e.exports=Fe},8193:(e,t,o)=>{const{asConfiguredComponent:a}=o(12892),i=o(97737);e.exports=a(i,"MultiPackages")},29693:(e,t,o)=>{const a=o(3442);t.A=(0,a.defineMessages)({noStories:{id:"Multipackages.NoStories",defaultMessage:"No stories found for your search",description:"No stories label"},exploreInstead:{id:"Multipackages.ExploreInstead",defaultMessage:"Explore these instead",description:"Explore instead label"}})},71724:e=>{const t=e=>e.some((e=>"product"===e.contentType||"commerce-product"===e.contentType));e.exports={findComponentOptions:function(e,t=[]){return Array.isArray(t)?t.find((t=>e.template===t.template)):null},ProductListingItems:e=>{const o=[];return e.map((e=>("verso-plp-manual-curated"!==e.template&&"verso-plp-search-curated"!==e.template&&"verso-filterable-summary-list"!==e.template&&"verso-pim-collection"!==e.template&&"verso-plp-curated-visual"!==e.template&&"verso-plp-filterable-feature"!==e.template&&"verso-native-product-carousel"!==e.template||(e?.groups?.length>0?(e=>{const o=[];return e.forEach((e=>{e?.items?.length>0?o.push(t(e.items)):o.push(!1)})),o.some(Boolean)})(e?.groups)&&o.push(e):e?.productList?.length>0?t(e.productList)&&o.push(e):e?.items?.length>0&&t(e.items)&&o.push(e)),o))),o}}},28987:(e,t,o)=>{const a=o(5556),i=o(96540),{useIntl:r}=o(3442),n=o(35508),l=o(54790),s=o(35864),d=o(97368).A,{trackComponent:m}=o(92716),{NewsFeedWrapper:c,NewsFeedSectionTitle:u,NewsFeedContentTabs:p,NewsFeedContentNavigation:g}=o(18014),h=({className:e,dangerousHed:t,defaultTab:o,feed:a,links:l,sectionTitleVariation:h,shouldUseTabs:y})=>{i.useEffect((()=>{m("NewsFeed")}),[]);const b=r(),f=s[h],C=a.map((e=>e.map(((e,t)=>i.createElement(n,{...e,key:t}))))),S=y?i.createElement(p,{buttonLabel:b.formatMessage(d.loadMoreNewsPreamble),defaultTab:o,tabContent:C,tabLabels:l}):i.createElement(i.Fragment,null,i.createElement(g,{attributes:{"aria-label":"Secondary",tabIndex:0},hasBorder:!0,justify:"center",links:l}),C);return i.createElement(c,{className:e,"data-testid":"NewsFeedWrapper"},t&&i.createElement(u,{as:f,dangerousHed:t,"data-testid":"NewsFeedSectionTitle",hedTag:"h2"}),S)};h.propTypes={className:a.string,dangerousHed:a.string,defaultTab:a.number,feed:a.arrayOf(a.arrayOf(a.shape(n.propTypes))).isRequired,links:a.arrayOf(a.shape(l.propTypes.links)).isRequired,sectionTitleVariation:a.string,shouldUseTabs:a.bool},h.defaultProps={sectionTitleVariation:"TextCenter",shouldUseTabs:!1},e.exports=h},42594:(e,t,o)=>{e.exports=o(28987)},18014:(e,t,o)=>{const a=o(75999).default,{BREAKPOINTS:i}=o(96472),{calculateSpacing:r}=o(26865),n=o(81318),l=o(54790),s=a.div.withConfig({displayName:"NewsFeedWrapper"})`
  @media (min-width: ${i.md}) {
    display: grid;
    grid-template-columns: repeat(12, 1fr);
  }
`,d=a.div.withConfig({displayName:"NewsFeedSectionTitle"})`
  grid-column: 1 / span 12;
  margin-bottom: ${r(2)};
`,m=a(n).withConfig({displayName:"NewsFeedContentTabs"})``,c=a(l.Section).withConfig({displayName:"NewsFeedContentNavigation"})``;e.exports={NewsFeedWrapper:s,NewsFeedSectionTitle:d,NewsFeedContentTabs:m,NewsFeedContentNavigation:c}},97368:(e,t,o)=>{const a=o(3442);t.A=(0,a.defineMessages)({loadMoreNewsPreamble:{id:"NewsFeed.LoadMoreNewsPreamble",defaultMessage:"Show More News",description:"News feed component button label preamble"}})},34213:(e,t,o)=>{const a=o(5556),i=o(96540),{useIntl:r}=o(3442),n=o(83849).A,{trackNavigationEvent:l}=o(14307),s=o(73730),{trackComponent:d}=o(92716),m=({buttonVariation:e,btnStyle:t,currentPage:o,filter:a,limit:m,totalResults:c,searchQuery:u,shouldEnableBundleComponentAnalytics:p})=>{i.useEffect((()=>{d("PaginationRow")}),[]);const{formatMessage:g}=r();if(o*m>=c)return null;const h=s[e];let y=a?`?filter=${a}&page=${o+1}`:`?page=${o+1}`;return y+=u?`&q=${u}`:"",i.createElement("div",null,i.createElement(h,{inputKind:"link",href:y,btnStyle:t,label:g(n.nextPage),shouldEnableBundleComponentAnalytics:p,onClickHandler:e=>{const t={type:"click",label:e.target.innerText,subject:"pagination",placement:"bottom"};l(t)}}))};m.propTypes={btnStyle:a.string,buttonVariation:a.string,currentPage:a.number.isRequired,filter:a.string,limit:a.number.isRequired,searchQuery:a.string,shouldEnableBundleComponentAnalytics:a.bool,totalResults:a.number.isRequired},m.defaultProps={buttonVariation:"Primary"},e.exports=m},30637:(e,t,o)=>{const a=o(34213);e.exports=a},83849:(e,t,o)=>{const a=o(3442);t.A=(0,a.defineMessages)({nextPage:{id:"PaginationRow.NextPage",defaultMessage:"Next Page",description:"The button label"}})},45698:(e,t,o)=>{const a=o(5556),i=o(96540),{ExpertCardWrapper:r,Title:n,ButtonsWrapper:l,UtilityButton:s,SubHed:d}=o(78554),m=({title:e,subHed:t,links:o=[],shouldUseHedInExpertCard:a,hasNoHeroProductVisualImage:m})=>e||0!==o.length?i.createElement(r,{hasNoHeroProductVisualImage:m},e&&i.createElement(n,{shouldUseHedInExpertCard:a,as:a?"h2":"p"},e),t&&i.createElement(d,null,t),i.createElement(l,null,o.map(((e,t)=>i.createElement(s,{key:`btn-${t}`,btnStyle:"outlined",inputKind:"link",label:e.label,href:e.href,target:e.target}))))):null;m.propTypes={hasNoHeroProductVisualImage:a.bool,links:a.array,shouldUseHedInExpertCard:a.bool,subHed:a.string,title:a.string},e.exports=m},19505:(e,t,o)=>{const a=o(5556),i=o(96540),r=o(38221),n=o(37230),l=o(30830),s=o(74992),d=o(31933),{ProductCardCarouselWrapper:m}=o(78554),c=o(51125),{formatGtmData:u,productImpressionTracking:p}=o(60162),g=({cardLayout:e,productList:t,carouselViewProps:o,hasBorder:a,hasUnderlineHed:g,productProps:h,layoutName:y,isLazy:b,shouldAppendReadMoreLinkForDek:f,summaryItemVariation:C,isUpcEnabled:S,isContentCenter:$,isPlpCurated:w,shouldNavigateToNewTab:k,hideDesktopPagination:v,hideRubricLink:T})=>{const x="ContentCarousel",{dangerousHed:I,pos:B}=o;i.useEffect((()=>{window.addEventListener("scroll",r((()=>p(x,document.getElementsByClassName("impressionTracking"))),1e3)),window.addEventListener("load",(()=>p(x,document.getElementsByClassName("impressionTracking"))))}),[x]);const E={spacing:"10px",width:{sm:"calc(50% - 10px)",lg:"calc(32% - 20px)"}};return i.createElement(m,{hasPadding:o?.hasPadding},i.createElement(l,{...o,hideDesktopPagination:v},t.map(((t,o)=>i.createElement(l.CarouselItem,{key:`carouselItem-${o}`,carouselTitle:I,carouselItemIndex:o,carouselItemName:t?.dangerousHed,pos:B,...E,isUpcEnabled:S},((t,o)=>{const{contentType:r}=t||"",l={...t,index:o,layout:"VisualCarousel"};let m=e,p=s[C];switch("article"!==r&&"gallery"!==r&&"externallink"!==r||(m="summary-item-card"),S&&["contentreference","product"].includes(r)&&(m="unified-product-card"),t.showAssetOnly||t.showLinkedAsset?p=d:$&&"externallink"===r&&(p=s.TextBelowCenter),m){case"summary-item-card":return i.createElement(p,{...t,key:`${t.dangerousHed}-${o}`,...h,hasUnderlineHed:g,isLazy:b,shouldAppendReadMoreLinkForDek:f,hasBorder:a,showShopNowButton:"externallink"===r,buttonSize:"default",shouldUseSmallHed:"externallink"===r,isPlpCurated:w,shouldNavigateToNewTab:k,layout:x,index:o,hideRubricLink:T});case"unified-product-card":return i.createElement(c,{...t,key:`${t.dangerousHed}-${o}`,data_item:l,isLazy:b,hasImpressionTracking:!0,layoutName:y,layout:x});default:return i.createElement(n,{...t,isLazy:b,key:`${t.dangerousHed}-${o}`,...h,hasImpressionTracking:!0,data_item:t,onClick:e=>u(window,t,o,x,e,y),layoutName:y,layout:x})}})(t,o))))))};g.propTypes={cardLayout:a.oneOf(["summary-item-card","plp-product-card"]),carouselViewProps:a.object,hasBorder:a.bool,hasUnderlineHed:a.bool,hideDesktopPagination:a.bool,hideRubricLink:a.bool,isContentCenter:a.bool,isLazy:a.bool,isPlpCurated:a.bool,isUpcEnabled:a.bool,layoutName:a.string,productList:a.array,productProps:a.object,shouldAppendReadMoreLinkForDek:a.bool,shouldNavigateToNewTab:a.bool,summaryItemVariation:a.string},g.defaultProps={hasBorder:!1,hasUnderlineHed:!0,shouldAppendReadMoreLinkForDek:!0,summaryItemVariation:"TextBelowLeft"},e.exports=g},24357:(e,t,o)=>{const a=o(5556),i=o(96540),r=o(97200),n=o(35864),l=o(45698),s=o(19505),d=o(73275),m=o(49235),{Disclaimer:c}=o(74307),{ProductVisualWrapper:u,GridWrapper:p,SectionTitleWrapper:g}=o(78554),h=e=>{const{hed:t,productVisualAsset:o,sectionTitleVariation:a="LineAboveLineBelowTextCenter",expertCardContent:h,productList:y=[],carouselViewProps:b={hasControls:!0,hasPadding:!0,controlPosition:"center",hasPagination:!0,paginationStyle:"slider",hasCustomSlider:!0,hasImageCenteredButton:!0,controlPlacement:"space-between",shouldHideControlsOnDisable:!0,hasImpressionTracking:!0},productProps:f={isDropshipProduct:!0,isProductCardName:!0,hasUnderlineHed:!1,hasImageGrid:!0,hasProductPriceColor:!0},shouldUseHedInExpertCard:C=!0,theme:S,isLazy:$,variations:{layout:w},isFirstProductListingContainer:k,hideAffiliateDisclaimer:v,affiliateDisclaimer:T,summaryItemVariation:x,shouldAppendReadMoreLinkForDek:I,isUpcEnabled:B,isContentCenter:E,isPlpCurated:D,shouldNavigateToNewTab:H,hideDesktopPagination:N,hideRubricLink:P}=e,M=t?t.replace(/[^a-zA-Z]+/gi,"-").toLowerCase():"";let L=t,F={};var A,R;C&&t&&(L=void 0,A=t,R=h?.title,F={title:A,subHed:R});const[_]=i.useState(parseInt(r(),10));b.dangerousHed=M,b.pos=_;const V=n[a];return i.createElement(m,{palette:S},i.createElement(u,{hasNoHeroProductVisualImage:!o,isFirstProductListingContainer:k&&!v},k&&i.createElement(c.TextCenterNoTopRule,{isEnabled:!v,hasDisclaimerBottomMargin:!o,disclaimerHtml:T}),L&&i.createElement(g,null,i.createElement(V,{dangerousHed:L})),i.createElement(p,null,h&&i.createElement(l,{...h,...F,hasNoHeroProductVisualImage:!o,shouldUseHedInExpertCard:C}),o&&i.createElement(d,{...o,isLazy:$}),y.length>0&&i.createElement(s,{cardLayout:w,productList:y,carouselViewProps:b,productProps:f,layoutName:M,isLazy:$,summaryItemVariation:x,shouldAppendReadMoreLinkForDek:I,isUpcEnabled:B,isContentCenter:E,isPlpCurated:D,shouldNavigateToNewTab:H,hideDesktopPagination:N,hideRubricLink:P}))))};h.propTypes={affiliateDisclaimer:a.string,carouselViewProps:a.object,expertCardContent:a.object,hed:a.string,hideAffiliateDisclaimer:a.bool,hideDesktopPagination:a.bool,hideRubricLink:a.bool,isContentCenter:a.bool,isFirstProductListingContainer:a.bool,isLazy:a.bool,isPlpCurated:a.bool,isUpcEnabled:a.bool,productList:a.array,productProps:a.object,productVisualAsset:a.object,sectionTitleVariation:a.string,shouldAppendReadMoreLinkForDek:a.bool,shouldNavigateToNewTab:a.bool,shouldUseHedInExpertCard:a.bool,summaryItemVariation:a.string,theme:a.oneOf(["standard","inverted"]),variations:a.shape({layout:a.oneOf(["summary-item-card","plp-product-card"])})},h.defaultProps={theme:"standard",variations:{layout:"plp-product-card"}},e.exports=h},49350:(e,t,o)=>{const{asConfiguredComponent:a}=o(12892),{asThemedComponent:i}=o(20223),r=o(77806);e.exports=i(a(r,"ProductVisual"))},78554:(e,t,o)=>{const{default:a}=o(75999),{calculateSpacing:i,getTypographyStyles:r,minScreen:n,maxScreen:l,getColorStyles:s,isInverted:d}=o(26865),{BaseText:m}=o(76955),{CarouselWrapper:c,CarouselListItem:u,CurrentSlideIndicatorWrapper:p}=o(44802),g=o(86659),h=o(73730),{SpanWrapper:y}=o(18117),{BREAKPOINTS:b}=o(96472),f=a.div.withConfig({displayName:"ProductVisualWrapper"})`
  ${({hasNoHeroProductVisualImage:e,isFirstProductListingContainer:t})=>e&&`\n    ${n(b.md)} {\n    margin-top: ${i(t?4:15)};\n  }`}
`,C=a(g.MarginsOnly).withConfig({displayName:"SectionTitleWrapper"})`
  padding-bottom: ${i(2)};
`,S=a.div.withConfig({displayName:"ExpertCardWrapper"})`
  grid-column: 1 / span 4;
  margin: ${i(2)} ${i(3)};
  ${({hasNoHeroProductVisualImage:e})=>e&&`\n    margin: 0;\n    text-align: center;\n    ${l(b.md)} {\n      margin-bottom : ${i(8)};\n    }\n  `}
  ${n(b.md)} {
    grid-column: 1 / span 3;
    grid-row: 2;
    margin: ${i(3)} 0 ${i(5)}
      ${i(6)};
  }
`,$=a(m).withConfig({displayName:"Title"})`
  ${({shouldUseHedInExpertCard:e})=>r(e?"typography.definitions.discovery.hed-core-secondary":"typography.definitions.discovery.hed-feature")}

  margin-bottom: ${i(2)};
  ${({theme:e})=>d(e)&&`\n  ${s(e,"color","colors.consumption.lead.inverted.heading")};\n  `}
`,w=a(m).withConfig({displayName:"DisclaimerText"})`
  margin-bottom: ${i(2)};
  ${r("typography.definitions.globalEditorial.context-secondary")};
  ${({theme:e})=>d(e)&&`\n  ${s(e,"color","colors.consumption.lead.inverted.description")};\n  `}
`,k=a(m).withConfig({displayName:"SubHed"})`
  ${r("typography.definitions.discovery.description-page")};
  margin: ${i(2)} 0 ${i(3)} 0;
  ${({theme:e})=>d(e)&&`\n  ${s(e,"color","colors.consumption.lead.inverted.description")};\n  `}
`,v=a.div.withConfig({displayName:"ButtonsWrapper"})``,T=a(h.Utility).withConfig({displayName:"UtilityButton"})`
  margin: 0 ${i(1.5)} ${i(2)} 0;
  ${n(b.md)} {
    margin: 0 ${i(1.5)} ${i(1.5)} 0;
  }
`,x=a.div.withConfig({displayName:"ProductCardCarouselWrapper"})`
  grid-column: 1 / span 4;
  margin: ${i(-5)} 0 ${i(4)} 0;
  overflow-x: clip;

  ${n(b.md)} {
    grid-column: 4 / -1;
    grid-row: 2;
    margin-top: ${i(-13)};
    margin-left: ${i(3)};
  }

  ${c} {
    margin-top: ${i(-3)};

    ${u}:first-child {
      box-sizing: content-box;
      ${({hasPadding:e})=>e?`padding-left: ${i(3)};\n            ${n(b.md)}\n            {  \n              padding-left: 0;\n            }`:"padding-left: 0;"}
    }
    ${u}:last-child {
      box-sizing: content-box;
      ${({hasPadding:e})=>e?`padding-right: ${i(3)};\n            ${n(b.md)}\n            {  \n              padding-right: ${i(6)};\n            }`:"padding-right: 0;"}
    }
  }

  ${p} {
    ${({hasPadding:e})=>e?`${n(b.md)}\n            {  \n              margin-left: 0;\n              margin-right: ${i(6)};\n            }`:null}
  }
`,I=a.div.withConfig({displayName:"GridWrapper"})`
  display: grid;
  grid-gap: 0;
  grid-template-columns: repeat(4, 1fr);
  margin: 0 0 ${i(4)} 0;
  width: 100%;
  row-gap: 0;
  ${y} {
    grid-column: 1 / span 4;

    img {
      width: 100vw;
    }
  }
  ${n(b.md)} {
    grid-template-columns: repeat(12, 1fr);
    margin: 0 0 ${i(5)} 0;
    ${y} {
      grid-column: 1 / span 12;
      grid-row: 1;

      img {
        width: 100vw;
      }
    }
  }
`;e.exports={ProductVisualWrapper:f,SectionTitleWrapper:C,GridWrapper:I,ExpertCardWrapper:S,Title:$,ButtonsWrapper:v,UtilityButton:T,ProductCardCarouselWrapper:x,SubHed:k,DisclaimerText:w}},77806:(e,t,o)=>{const{asVariation:a}=o(81372),i=o(24357);i.PLPProductCard=a(i,"PLPProductCard",{layout:"plp-product-card"}),i.SummaryItemCard=a(i,"SummaryItemCard",{layout:"summary-item-card"}),e.exports=i},90367:function(e,t,o){const a=o(5556),i=o(96540),{useState:r}=o(96540),{useIntl:n}=o(3442),l=o(71792),s=o(10958),d=o(90506),{HomepageSearchInput:m,HomePageSearchFormGrid:c}=o(68327),{trackComponent:u}=o(92716),p=({url:e})=>{i.useEffect((()=>{u("SearchFilter")}),[]);const{formatMessage:t}=n();let o=new URLSearchParams(e);const[a,p]=r(o.get("q")?o.get("q"):"");return i.createElement(l,{hideDividers:!0},i.createElement("form",{action:"",method:"GET",ref:e=>{this.formRef=e},"data-testid":"SearchForm"},i.createElement(c,null,i.createElement(m,{defaultValue:a,formName:"search",type:"search",name:"q",label:t(s.searchInputAriaLabel),hasAttachedButton:!0,hideButtonInMobile:!0,hideLabel:!0,buttonInputKind:"submit",buttonLabel:t(s.searchButtonLabel),placeholder:"Search",shouldUseUppercase:!1,LeadingIcon:({className:e})=>i.createElement("div",{className:e},i.createElement(d,null)),onClickHandler:e=>{e.stopPropagation(),e.preventDefault();const t=this.formRef[0].value;(t||o.get("q")&&!t)&&(e=>{o=new URLSearchParams(window.location.search),p(e),o.delete("q"),o.delete("page"),"channels/artificial-intelligence"===o.get("filter")&&o.delete("filter");let t=o.toString();t?t+="&":t="?",t+=e?`q=${e}`:"",t+=o.get("filter")?"":"&filter=channels/artificial-intelligence",window.location.search=t})(t)}}))))};p.propTypes={url:a.string},p.defaultProps={url:""},e.exports=p},54821:(e,t,o)=>{const{asConfiguredComponent:a}=o(12892),i=o(90367);e.exports=a(i,"SearchFilter")},68327:(e,t,o)=>{const a=o(75999).default,{calculateSpacing:i,minScreen:r,minMaxScreen:n,maxScreen:l}=o(26865),{BREAKPOINTS:s}=o(96472),d=o(89662),m=o(60434),c=o(86659),{GridItem:u}=o(40653),p=a(d).withConfig({displayName:"HomepageSearchInput"})`
  ${r(s.md)} {
    margin: ${i(1.25)} 0 0;
  }

  ${m} {
    appearance: none;
  }

  input {
    border-color: #fff;
    width: 100%;
  }

  button,
  button:hover,
  button:focus {
    border: 1px solid white;
  }
`,g=a(c.WithMargins).withConfig({displayName:"HomePageSearchFormGrid"})`
  > ${u}:first-child {
    grid-column: 1 / span 5;

    ${l(s.lg)} {
      grid-column: 1 / span 5;
    }
  }
  > ${u}:last-child {
    grid-column: 1 / span 4;

    ${n(s.md,s.xl)} {
      grid-column: 1 / span 5;
    }
  }
`;e.exports={HomepageSearchInput:p,HomePageSearchFormGrid:g}},50488:(e,t,o)=>{const a=o(32485),i=o(5556),r=o(96540),{useState:n}=o(96540),{useIntl:l}=o(3442),s=o(58156),d=o(38221),{getLocationArray:m,getInputLocations:c}=o(68136),u=o(32272),p=o(91706),{asConfiguredComponent:g}=o(12892),{CategoryFilterFormWrapper:h,CategoryFilterDropdown:y,SearchableSummaryCollectionClickout:b,SearchableSummaryCollectionLoader:f,SearchableSummaryCollectionWrapper:C,SearchableSummaryCollectionSearchContainer:S}=o(960),{BaseWrap:$}=o(76955),w=o(86659),k=o(21826).A,v=o(90506),T=()=>r.createElement("span",{className:"category-filter__dropdown__icon"},r.createElement(v,null)),x=({handleOnSubmit:e,isGridLayout:t})=>{const{formatMessage:o}=l(),a=t?w.WithMargins:$,i=d(c,300);return r.createElement(h,{name:"search",type:"search"},r.createElement(a,null,r.createElement(y,{assistiveLabel:"",DropdownIcon:T,isClearable:!0,isAsyncSelect:!0,loadOptions:i,options:[],onInputChange:t=>{e(t)},isMenuOpen:!1,placeholderText:o(k.asyncDropdownPlaceholder)})))};x.propTypes={handleOnSubmit:i.func,isGridLayout:i.bool},x.defaultProps={isGridLayout:!0};const I=({className:e,clickoutPath:t,dangerousHed:o,searchSettings:i,shouldAppendReadMoreLinkForDek:d})=>{const[c,g]=n(!1),[h,y]=n([]),[$,w]=n(!0),[v,T]=n({}),{formatMessage:I}=l(),B=e=>{y(e),w(!1)},{locationName:E,locationHierarchy:D}=v,H=o||I(k.searchContainerHed),N=s(h,"venue.items",[]).length>=1,P=c&&!N&&!$;return r.createElement(C,{className:a("searchable-summary-collection-wrapper",e)},r.createElement(S,null,r.createElement("h2",null,H),r.createElement(x,{handleOnSubmit:e=>{e&&(w(!0),y([]),g(!0),m(e,i,B),T((e=>{const t=e.split("/");return{locationName:t.pop(-1),locationHierarchy:t.slice(1).join("/")}})(e.value)))}}),P&&r.createElement("span",null,I(k.noResultsMessage))),c&&r.createElement(r.Fragment,null,$&&r.createElement(f,null,r.createElement(u,null)),N&&r.createElement(r.Fragment,null,r.createElement(p.FourColumns,{summaryItemVariation:"TextBelowImageLeftHasRuleWithDek",sectionTitleVariation:"WrappedComponent",shouldAppendReadMoreLinkForDek:d,...h.venue,items:h.venue.items.slice(0,4)}),r.createElement(b,{inputKind:"link",href:`${t}${E}?hierarchy=${D}`,label:I(k.clickoutButtonLabel,{location:E})}))))};I.propTypes={className:i.string,clickoutPath:i.string,dangerousHed:i.string,searchSettings:i.shape({apiEndpoint:i.string,contentType:i.string}),shouldAppendReadMoreLinkForDek:i.bool},I.defaultProps={searchSettings:{apiEndpoint:"venues",contentType:"hotel"},shouldAppendReadMoreLinkForDek:!1},I.displayName="SearchableSummaryCollection",e.exports=g(I,"SearchableSummaryCollection")},68136:(e,t,o)=>{Object.defineProperty(t,"__esModule",{value:!0}),t.getLocationArray=t.getInputLocations=void 0;const{fetchWithTimeout:a}=o(57743);t.getInputLocations=(e,t)=>{e?.length>2?a(`/api/locations/${e}`,{headers:{"Content-Type":"application/json"},method:"GET"},5e3).then((e=>e.json())).then((o=>{const a=o.locations.map((t=>({...t,inputValue:e})));return t(a)})).catch((()=>t([]))):t([])},t.getLocationArray=(e,t,o)=>{const{apiEndpoint:i,contentType:r}=t,n=`hierarchy=${e.value}&contentType=${r}`;a(`/api/${i}?${n}`,{headers:{"Content-Type":"application/json"},method:"GET"},5e3).then((e=>e.json())).then((e=>o(e))).catch((e=>(console.warn(`Fetching of Category Filter API '/api/venues' fails: ${e}`),o([]))))}},29412:(e,t,o)=>{e.exports=o(6136)},960:(e,t,o)=>{const a=o(75999).default,{BREAKPOINTS:i}=o(96472),{applyGridSpacing:r}=o(1123),{calculateSpacing:n,minScreen:l,getColorStyles:s,getColorToken:d,getTypographyStyles:m}=o(26865),c=o(73730),u=o(79499),{GridItem:p}=o(40653),g=a.div.withConfig({displayName:"SearchableSummaryCollectionWrapper"})`
  display: grid;
  grid-template-columns: 1fr;
  margin-bottom: ${n(2)};
  background-color: ${d("colors.discovery.body.light.background")};

  .summary-collection-grid--four-columns {
    ${l(i.md)} {
      grid-column: span 3;
    }
  }
`,h=a("div").withConfig({displayName:"SearchableSummaryCollectionLoader"})`
  display: flex;
  align-items: center;
  justify-content: center;

  svg {
    width: 50px;
  }
`,y=a("div").withConfig({displayName:"SearchableSummaryCollectionSearchContainer"})`
  display: grid;
  grid-template-rows: repeat(3, 1fr);
  align-items: center;
  margin: ${n(2)} ${n(8)};
  ${r("padding")};

  h2 {
    ${m("typography.definitions.discovery.subhed-section-primary")}
    margin: ${n(2)} 0;
    text-align: center;
    color: ${s("colors.discovery.body.light.accreditation")};
  }

  ${p} {
    grid-column: span 12;
  }

  span {
    ${m("typography.definitions.discovery.description-core")}
    text-transform: capitalize;
    color: ${s("colors.discovery.body.light.accreditation")};
    justify-self: center;
  }
`,b=a(u.Searchable).withConfig({displayName:"CategoryFilterAsyncDropdown"})`
  grid-column: 2/9;
`,f=a("div").withConfig({displayName:"SearchWrapper"})`
  display: grid;
  grid-column-gap: ${n(2)};
  grid-template-columns: 30% 15%;
  justify-content: center;

  input {
    height: ${n(6)};
  }
`,C=a(c.Primary).withConfig({displayName:"SearchableSummaryCollectionClickout"})`
  grid-area: 3 / 1;
  margin: ${n(4)};

  ${l(i.lg)} {
    justify-self: center;
    max-width: 30%;
  }
`,S=a.form.withConfig({displayName:"CategoryFilterFormWrapper"})`
  .grid {
    align-items: center;
    justify-content: center;
  }

  ${p}:first-of-type {
    ${l(i.md)} {
      grid-column: 3/11;
    }
  }

  ${p} {
    grid-column: 1 / -1;

    ${l(i.md)} {
      grid-column: span 2;
    }
  }

  .category-filter__dropdown__icon {
    margin-top: ${n(.5)};
  }
`;e.exports={CategoryFilterFormWrapper:S,CategoryFilterDropdown:b,SearchableSummaryCollectionClickout:C,SearchableSummaryCollectionLoader:h,SearchableSummaryCollectionWrapper:g,SearchableSummaryCollectionSearchContainer:y,SearchWrapper:f}},21826:(e,t,o)=>{const a=o(3442);t.A=(0,a.defineMessages)({asyncDropdownPlaceholder:{id:"SearchableSummaryCollection.AsyncDropdownPlaceholder",defaultMessage:"Search by city or destination",description:"Placeholder for async dropdown"},searchContainerHed:{id:"SearchableSummaryCollection.SearchContainerHed",defaultMessage:"Where do you want to go?",description:"Hed for search container message"},submitButtonLabel:{id:"SearchableSummaryCollection.SubmitButtonLabel",defaultMessage:"Search",description:"Label for submit button"},noMatchesFoundLabel:{id:"SearchableSummaryCollection.NoMatchesFoundLabel",defaultMessage:"No matches found",description:"Label for dropdown when no matches are found"},noResultsMessage:{id:"SearchableSummaryCollection.NoResultsMessage",defaultMessage:"Sorry, there are no results for your search - please try another location",description:"Message to display when no results are found for location"},clickoutButtonLabel:{id:"SearchableSummaryCollection.ClickoutButtonLabel",defaultMessage:"View all {location} hotels",description:"Label for clickout button when matches are found"}})},6136:(e,t,o)=>{const a=o(50488);e.exports=a},16871:(e,t,o)=>{const a=o(5556),i=o(96540),r=o(32485),{SmartComponentWrapper:n}=o(31257),{trackComponent:l}=o(92716),s=o(20555),{PresetProvider:d}=o(6009),{connector:m}=o(57744),c=({id:e,className:t,themeExtensions:o={},...a})=>(i.useEffect((()=>{l("SmartComponent")}),[]),i.createElement(n,{className:r("smart-component",t)},i.createElement(d,{id:e,themeExtensions:o},i.createElement(s,{...a}))));c.propTypes={className:a.string,dangerousHed:a.string,id:a.string,themeExtensions:a.shape({componentStylePools:a.objectOf(a.objectOf(a.func))})},c.displayName="SmartComponent",e.exports=m(c,{keysToPluck:["bundle"]})},30583:(e,t,o)=>{e.exports=o(16871)},62923:(e,t,o)=>{const a=o(96540),i=o(5556),{SmartItem:r,SmartContainerWrapper:n,SmartContainerHeader:l,SmartContainerHeaderImage:s,SmartContainerHeaderHed:d,SmartContainerHeaderDek:m,SmartContainerContent:c,SmartContainerFooter:u,SmartContainerAd:p}=o(81278),g=o(73275),h=o(64587),y=o(87797),{useCarouselDots:b}=o(94060),{useTrackingAnalytics:f}=o(82489),C=({bundle:e,dangerousDek:t,dangerousHed:o,header:i,image:C,items:S,itemType:$,layout:w,styleSettings:k,itemLayouts:v,itemStyleSettings:T,index:x,template:I,sectionName:B,showHeader:E,showItemDivider:D})=>{const{imageSize:H,imagePosition:N,isContributor:P,softRule:M}=i||{},L=`smart-container__content-${x}`,{clickHandler:F}=f({selector:`.${L}`,index:x,template:I,sectionName:B,bundle:e,items:S}),{handleScroll:A,carouselDots:R,selectedDot:_,ref:V}=b({itemsLength:S.length,listen:w.includes("carousel")}),W="string"==typeof $?h[$]:$;return a.createElement(n,{layout:w,styleSettings:k,itemLength:S.length,className:"smart-container__wrapper",onClick:F,showItemDivider:D},E&&a.createElement(l,{className:"smart-container__header",softRule:M},C&&a.createElement(s,{className:"smart-container__header__image",as:g,isLazy:!0,...C,imageAttributes:{"aria-hidden":!0},imageSize:H,imagePosition:N,isContributor:P}),a.createElement(d,{className:"smart-container__header__hed",dangerouslySetInnerHTML:{__html:o}}),t&&a.createElement(m,{className:"smart-container__header__dek",dangerouslySetInnerHTML:{__html:t}})),a.createElement(c,{className:L,onScroll:A,ref:V},S.map(((e,t)=>{const o=v[t]??v.default,i=T[t]??T.default;return a.createElement(r,{as:W,className:"smart-item",key:t,...e,layout:o,styleSettings:i})})),"river"===w[2]&&a.createElement(p,{className:"smart-container__ad"},a.createElement("h3",null,"It is a ad section"),a.createElement("img",{src:S[0].image.sources.sm.url,alt:"ad"}))),a.createElement(u,{className:"smart-container__footer",as:y,dotLength:R,selectedDotIndex:_,onDotClick:()=>null}))};C.propTypes={bundle:i.shape({containers:i.array}).isRequired,dangerousDek:i.string,dangerousHed:i.string,header:i.shape({imageSize:i.oneOf(["icon","banner"]),imagePosition:i.oneOf(["above","below"]),isContributor:i.bool,softRule:i.bool}),image:i.shape(g.propTypes),index:i.number.isRequired,itemLayouts:i.objectOf(i.oneOfType([i.arrayOf(i.oneOf(["dense","side-by-side","stack"])),i.arrayOf(i.oneOf(["overlay","side-by-side","stack"]))])),items:i.arrayOf(i.object).isRequired,itemStyleSettings:i.objectOf(i.arrayOf(i.shape({inset:i.bool,textAlign:i.oneOf(["start","center","end"]),image:i.shape({inset:i.bool,showBackgroundColor:i.bool,showOutline:i.bool,shape:i.oneOf(["default","circle","curved"])})}))),itemType:i.oneOfType([i.string,i.elementType]),layout:i.arrayOf(i.oneOf(["grid","river","carousel"])),sectionName:i.string.isRequired,showHeader:i.bool,showItemDivider:i.bool,styleSettings:i.arrayOf(i.shape({fullBleed:i.bool})),template:i.string.isRequired},C.defaultProps={itemLayouts:{},itemStyleSettings:{default:[]},itemType:"StoryUnit",layout:["river","river","grid"],showHeader:!0,showItemDivider:!0,styleSettings:[]},C.displayName="SmartContainer",e.exports=C},45005:e=>{e.exports={calculateSpan:function(e){switch(e){case 1:return 12;case 2:return 6;default:return e%3==0&&e<=9?4:3}}}},20555:(e,t,o)=>{const{asConfiguredComponent:a}=o(12892),i=a(o(62923),"SmartContainer");e.exports=i},81278:(e,t,o)=>{const{default:a}=o(75999),{BaseWrap:i}=o(76955),{injectStyles:r}=o(37338),{BREAKPOINTS:n}=o(96472),{applyGridSpacing:l,cssVariablesGrid:s}=o(1123),{SmartContainerHeader:d,SmartContainerHeaderImage:m,SmartContainerHeaderHed:c,SmartContainerHeaderDek:u,SmartContainerContent:p,SmartContainerFooter:g,SmartContainerAd:h,SmartItem:y}=o(48666),b=o(62142),f=a(i).withConfig({displayName:"SmartContainerWrapper"})`
  margin: 0 auto;
  ${s()};
  ${l("padding")}
  width: 100%;
  max-width: ${n.xxl};
  ${({layout:e,styleSettings:t})=>r("layout",{layout:e,styleSettings:t},b)}

  .small {
    font-variant: small-caps;
    text-transform: lowercase;
    font-style: normal;
  }

  h3 {
    .small {
      font-synthesis-small-caps: none;
    }
  }
`;e.exports={SmartContainerWrapper:f,SmartContainerHeader:d,SmartContainerHeaderImage:m,SmartContainerHeaderHed:c,SmartContainerHeaderDek:u,SmartContainerContent:p,SmartContainerFooter:g,SmartContainerAd:h,SmartItem:y}},48666:(e,t,o)=>{const{default:a,css:i}=o(75999),{getColorToken:r,getDecoration:n,getColorStyles:l,calculateSpacing:s,minScreen:d,minMaxScreen:m,maxScreen:c}=o(26865),{BaseWrap:u,BaseText:p}=o(76955),{minThresholds:g,maxThresholds:h}=o(99906),{ResponsiveImageContainer:y}=o(7228),b=i`
  max-width: 48px;
  height: 48px;
`,f=i`
  max-width: 300px;
  height: auto;
`,C=a(u).withConfig({displayName:"SmartContainerHeader"})`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${s(1)};
  border-top: ${({theme:e})=>n(e,"dividerWidth")} solid;
  padding-top: ${s(2)};
  padding-bottom: ${s(6)};
  ${c(`${h.md}px`)} {
    padding-bottom: ${s(4)};
  }
  ${d(`${g.lg}px`)} {
    gap: ${s(2)};
  }

  ${({softRule:e,theme:t})=>l(t,"border-top-color",e?"colors.discovery.body.white.border":"colors.discovery.body.white.divider")};
`,S=a.div.withConfig({displayName:"SmartContainerHeaderImage"})`
  ${({imageSize:e})=>i`
    img {
      ${"icon"===e?b:f}
    }
  `}

  ${({imagePosition:e})=>"below"===e?i`
          order: 3;
          padding-bottom: 0;
        `:i`
          &:not(picture) {
            ${m(0,`${h.md}px`)} {
              padding-bottom: ${s(1)};
            }
          }
        `}

  ${({isContributor:e,theme:t})=>e?i`
          ${y} {
            border-radius: 50%;
            background: ${r(t,"colors.discovery.lead.secondary.background")};
          }
        `:""};
`,$=a(p).withConfig({displayName:"SmartContainerHeaderHed"})``;$.defaultProps={as:"h2",colorToken:"colors.discovery.body.white.heading",textAlign:"center",typeIdentity:"typography.definitions.discovery.subhed-section-primary"};const w=a(p).withConfig({displayName:"SmartContainerHeaderDek"})``;w.defaultProps={colorToken:"colors.discovery.body.white.heading",textAlign:"center",typeIdentity:"typography.definitions.discovery.description-page"};const k=a(u).withConfig({displayName:"SmartContainerContent"})``,v=a(u).withConfig({displayName:"SmartContainerFooter"})`
  display: none;
`,T=a(u).withConfig({displayName:"SmartContainerAd"})`
  display: none;
`,x=a.div.withConfig({displayName:"SmartItem"})`
  position: relative;
`;e.exports={SmartContainerHeader:C,SmartContainerHeaderImage:S,SmartContainerHeaderHed:$,SmartContainerHeaderDek:w,SmartContainerContent:k,SmartContainerFooter:v,SmartContainerAd:T,SmartItem:x}},62142:(e,t,o)=>{const{css:a}=o(75999),{minScreen:i,minMaxScreen:r,calculateSpacing:n,getColorToken:l,maxScreen:s}=o(26865),{minThresholds:d,maxThresholds:m}=o(99906),{SmartContainerContent:c,SmartContainerFooter:u,SmartContainerAd:p,SmartItem:g}=o(48666),{calculateSpan:h}=o(45005),{SmartItemAssetContainer:y}=o(78465),{applyGridSpacing:b}=o(1123),f=a`
  ${y}:not(picture) {
    overflow: visible;

    &::after {
      display: block;
      position: absolute;
      top: 0;
      right: calc(-1 * var(--grid-gap) / 2);
      background-color: ${l("colors.discovery.body.white.border")};
      width: 1px;
      height: 100%;
      content: '';
    }
  }
`,C=({styleSettings:e})=>a`
  ${e.fullBleed&&a`
    ${b("padding",!0)};
    max-width: none;
  `}
`,S=(e,t={})=>a`
  --smart-container-layout: 'grid';
  ${C({styleSettings:t})}
  ${c} {
    display: grid;
    grid-template-columns: repeat(4, 1fr);

    ${i(`${d.xl}px`)} {
      grid-template-columns: repeat(12, 1fr);
    }
    gap: var(--grid-gap);
  }
  ${g} {
    width: auto;
    ${({itemLength:e,showItemDivider:t})=>{const o=h(e);let r;return r=4===o?"3n":3===o?"4n":`${e}n`,a`
        grid-column: span ${o};
        ${i(`${d.xl}px`)} {
          &:not(:nth-child(${r}), :last-child) {
            ${t&&f}
          }
        }
      `}}
  }
`,$=(e,t={})=>a`
  --smart-container-layout: 'carousel';
  --grid-gap: ${n(4)};

  ${C({styleSettings:t})}
  ${c} {
    display: flex;
    ${s(`${m.xxl}px`)} {
      margin-right: calc(-1 * var(--grid-margin));
      margin-left: calc(-1 * var(--grid-margin));
      padding-right: var(--grid-margin);
      padding-left: var(--grid-margin);
    }
    padding-bottom: ${n(3)};
    overflow-x: auto;
    scroll-snap-type: x mandatory;
    gap: var(--grid-gap);
  }

  ${g} {
    flex-shrink: 0;
    align-self: stretch;
    scroll-snap-align: center;

    ${({showItemDivider:e})=>e&&a`
        &:not(:last-child) {
          ${f}
        }
      `}
  }

  ${u} {
    display: flex;
  }

  ${r(0,`${m.md}px`)} {
    ${g} {
      width: 70%;
    }
  }
  ${r(`${d.lg}px`,`${m.lg}px`)} {
    ${g} {
      width: 38%;
    }
  }
  ${i(`${d.xl}px`)} {
    ${g} {
      width: calc(24% - ${n(4)});
    }
  }
`,w={grid:S,carousel:(e,t)=>a`
    ${({itemLength:e})=>e>4?$(0,t):a`
        ${r(0,`${m.lg}px`)} {
          ${$(0,t)}
        }
        ${i(`${d.xl}px`)} {
          ${S(0,t)}
        }
      `}
  `,river:(e,t={})=>a`
  --smart-container-layout: 'river';
  --margin: ${n(1)};
  --padding: ${n(2)};
  ${C({styleSettings:t})}
  ${c} {
    ${g}.story-unit {
      border-bottom: 1px solid
        ${l("colors.discovery.body.white.border")};
      padding: var(--padding) 0;

      &:first-child {
        padding-top: 0;
      }

      &:last-child {
        border-bottom: none;
        padding-bottom: 0;
      }
    }
  }

  ${i(`${d.xl}px`)} {
    ${c} {
      display: grid;
      grid-template-columns: repeat(12, 1fr);
      ${p} {
        display: inline-block;
        grid-column: 9/13;
        grid-row: 1 / span 4;
        margin: var(--margin);
        padding: var(--padding);
      }
      ${g} {
        grid-column: span 8;
      }
    }
  }
`};e.exports=w},96872:e=>{function t(e,t){const o=e.filter((e=>"verso-mid-content-ad"!==e.template));return`${o.indexOf(e[t])+1}/${o.length}`}e.exports={getPackagePosition:t,transformItems:e=>e.map((e=>({content_id:e.copilotID,content_title:e.dangerousHed,content_type:e.contentType,content_url:e.url}))),createEventData:(e,o,a,i,r,n,l,s)=>({type:e,label:o,subject:a,items:i,placement:t(r.containers,n),index:l||n,total_index:s,subject_id:`${r.containers[n].id}`})}},94060:(e,t,o)=>{Object.defineProperty(t,"__esModule",{value:!0}),t.useCarouselDots=void 0;const a=o(96540),i=()=>null;t.useCarouselDots=({itemsLength:e,listen:t=!1})=>{const[o,r]=a.useState(1),[n,l]=a.useState(0);return{ref:function(e,{observe:t}){const o=a.useRef(null);return a.useEffect((()=>{const a=o?.current;if(!a||!t)return i;const r=new ResizeObserver((t=>{e(a,t[0])}));return r.observe(a),()=>r.disconnect()}),[t,e,o]),o}(((t,o)=>{const{scrollWidth:a,clientWidth:i}=o.target,n=a/e,l=Math.round(i/n),s=Math.round(e/l);r(s)}),{observe:t}),handleScroll:t?e=>{const{scrollWidth:t,scrollLeft:a}=e.target,i=t/o,r=Math.round(a/i);l(r)}:i,selectedDot:n,carouselDots:o}}},82489:(e,t,o)=>{Object.defineProperty(t,"__esModule",{value:!0}),t.useTrackingAnalytics=void 0;const a=o(96540),{emitGoogleTrackingEvent:i,emitUniqueGoogleTrackingEvent:r}=o(37402),{useViewportObserver:n}=o(55030),{createEventData:l,transformItems:s,getPackagePosition:d}=o(96872),{PresetContext:m}=o(6009),{trackNavigationEvent:c}=o(14307);t.useTrackingAnalytics=({selector:e,index:t,template:o,sectionName:u,bundle:p,items:g})=>{const h=a.useContext(m),{containers:y}=p,b=a.useRef(""),f=a.useMemo((()=>({preset_type:h.presetName||"none",package_type:o,section_name:u,package_position:d(y,t)})),[y,h.presetName,u,t,o]);return n(e,void 0,((e,a)=>{if(e){r("package-impression",f);const e=s(g),i=l("impression",u,o,e,p,t,b.current,g.length);c(i),a()}})),{clickHandler:a.useCallback((e=>{const{target:a}=e,r=a.closest(".smart-item"),n=a.closest(".smart-item--tout");let d;b.current=g.findIndex((e=>e.dangerousHed===a.textContent));const m=s([g[b.current]]);n&&(d=a.getAttribute("href"));const h=l("click",u,o,m,p,t,b.current,g.length);if(r){const e=r.querySelector(".smart-item__hed-link");i("package-interaction",{...f,url:d||e?.href,title:e?.innerText})}c(h)}),[f,u,o,g,p,t])}}},52386:(e,t,o)=>{const a=o(96540),i=o(5556),{SmartItemAssetContainer:r}=o(78465),n=o(86157),{SummaryItemImageIcon:l,SummaryItemFloatingIcon:s}=o(14207),{getIconComponent:d}=o(77e3),m=o(77818);function c({styleSettings:e,className:t,isContributor:o,insetType:i,isLazy:c,signalType:u,actionBarConfig:p,shouldHideIcon:g,variationsProp:h,contentType:y,...b}){const f=d(y,h?.layoutPlacement),C=h?.hasAudioTag;return a.createElement(r,{className:t,styleSettings:e,isContributor:o,insetType:i},a.createElement(n,{shouldHoldImageSpace:!0,isLazy:c,signalType:u,actionBarConfig:p,...b}),f&&!g&&a.createElement(l,{className:"summary-item__icon-button",ButtonIcon:f,inputKind:"text",isIconButton:!0,label:"icon"}),C&&a.createElement(s,{className:"summary-item__icon-floating"},a.createElement(m,null)))}c.propTypes={...n.propTypes,actionBarConfig:i.object,className:i.string,contentType:i.string,insetType:i.string,isContributor:i.bool,isLazy:i.bool,shouldHideIcon:i.bool,signalType:i.string,styleSettings:i.arrayOf(i.shape({inset:i.bool,showBackgroundColor:i.bool,showOutline:i.bool,shape:i.oneOf(["default","circle","curved"])})),variationsProp:i.object},c.defaultProps={isLazy:!0},c.displayName="SmartItemAsset",e.exports=c},34574:(e,t,o)=>{const a=o(52386);e.exports=a},93039:(e,t,o)=>{const a=o(96540),i=o(5556),r=o(32485),n=o(34187),{CardUnitWrapper:l,CardUnitHeader:s,SmartItemHed:d,SmartItemDek:m,SmartItemCTA:c}=o(86734),u=o(34574),p=o(86157),g=({cardColor:e,className:t,layout:o,dangerousDek:i,dangerousHed:n,image:p,rubric:g,url:h,styleSettings:y})=>{const b=y.map((e=>e.image));return a.createElement(l,{className:r("smart-item",t),layout:o,styleSettings:y,cardColor:e,..."clip"===p?.contentType&&{onClick:()=>{window.location=h}}},a.createElement(s,null,a.createElement(d,{className:"smart-item__hed",dangerouslySetInnerHTML:{__html:n}}),a.createElement(m,{className:"smart-item__dek",dangerouslySetInnerHTML:{__html:i}})),a.createElement(u,{className:"smart-item__asset-container",...p,styleSettings:b}),g&&a.createElement(c,{className:"smart-item__CTA",href:h,dangerouslySetInnerHTML:{__html:g?.name},image:p}))};g.propTypes={cardColor:i.string,className:i.string,dangerousDek:i.string,dangerousHed:i.string.isRequired,image:i.shape(p.propTypes),layout:i.arrayOf(i.oneOf(["side-by-side","stack"])),rubric:i.shape(n.propTypes),styleSettings:i.arrayOf(i.shape({})),url:i.string.isRequired},g.defaultProps={cardColor:"#F6F6F6",layout:["side-by-side","side-by-side","stack"],styleSettings:[]},g.displayName="SmartItem",e.exports=g},12059:(e,t,o)=>{const{asConfiguredComponent:a}=o(12892),i=o(93039);e.exports=a(i,"SmartItem")},86734:(e,t,o)=>{const{default:a}=o(75999),{BaseWrap:i}=o(76955),{injectStyles:r}=o(37338),{SmartItemHed:n,SmartItemDek:l,SmartItemCTA:s}=o(88154),{CardUnitHeader:d}=o(28313),{calculateSpacing:m}=o(26865),c=o(97678),u=a(i).withConfig({displayName:"CardUnitWrapper"})`
  border-radius: ${m(2)};
  cursor: pointer;
  padding: ${m(3)};

  ${({cardColor:e})=>e&&`background: ${e};`}

  ${({layout:e,styleSettings:t})=>r("layout",{layout:e,styleSettings:t},c)};
`;e.exports={CardUnitWrapper:u,CardUnitHeader:d,SmartItemHed:n,SmartItemDek:l,SmartItemCTA:s}},28313:(e,t,o)=>{const{default:a}=o(75999),i=a.div.withConfig({displayName:"CardUnitHeader"})``;e.exports={CardUnitHeader:i}},97678:(e,t,o)=>{const{css:a}=o(75999),{SmartItemAssetContainer:i}=o(78465),{SmartItemCTA:r,SmartItemDek:n}=o(88154),{CardUnitHeader:l}=o(28313),{calculateSpacing:s,minMaxScreen:d,maxScreen:m,minScreen:c}=o(26865),{minThresholds:u,maxThresholds:p}=o(99906),g={"side-by-side":e=>a`
    --smart-item-layout: 'side-by-side';
    display: grid;
    grid-column-gap: ${s(2)};
    grid-template-rows: auto;
    margin-bottom: ${s(2)};
    width: 100%;
    height: min-content;
    ${m(`${u.lg}px`)} {
      padding: ${s(2)};
    }
    ${d(`${u.lg}px`,`${p.lg}px`)} {
      padding-right: ${s(2)};
      padding-left: ${s(2)};
      min-height: ${s(12)};
    }

    ${l} {
      grid-column: 1;
      ${n} {
        padding-top: ${s(1)};
      }
    }

    ${i} {
      grid-column: 2;
      grid-row: 1 / final;
      margin-top: 0;
      margin-left: auto;
      ${m(`${u.lg}px`)} {
        width: ${s(14)};
        max-height: ${s(10)};
      }
      ${d(`${u.lg}px`,`${p.lg}px`)} {
        width: ${s(20)};
        max-height: ${s(15)};
      }
    }
    ${r} {
      grid-column: 1;
      margin-top: ${s(2)};
      ${c(`${u.lg}px`)} {
        margin-top: auto;
      }
    }
  `,stack:()=>a`
    --smart-item-layout: 'stack';
    display: flex;
    grid-column: span 3;
    flex-direction: column;
    padding: ${s(2)};

    & > * {
      text-align: center;
    }
    ${i} {
      margin-top: auto;
      max-height: 40%;
    }

    ${r} {
      margin-top: 24%;
    }
    ${n} {
      margin-top: ${s(1)};
    }
    ${m(`${p.md}px`)} {
      min-width: ${s(31.25)};
      min-height: ${s(42.5)};
    }
    ${c(`${u.lg}px`)} {
      padding: ${s(3)};
    }
    ${m(`${p.lg}px`)} {
      aspect-ratio: 3 / 4;
    }
    ${c(`${u.xl}px`)} {
      min-height: ${s(40)};
      ${i} {
        margin-bottom: ${s(2)};
      }
      ${r} {
        margin-top: 10%;
      }
    }
    ${c(`${u.xxl}px`)} {
      aspect-ratio: 3 / 4;
      padding: ${s(3)};
      ${i} {
        max-height: ${s(16)};
      }
      ${r} {
        margin-top: 10%;
      }
    }
    ${c(`${u.xxxl}px`)} {
      ${i} {
        max-height: 45%;
      }
      ${r} {
        margin-top: 20%;
      }
      padding: ${s(4)};
    }
  `};e.exports=g},35423:(e,t,o)=>{const a=o(96540),i=o(5556),r=o(32485),n=o(34187),l=o(52540),{FocusUnitWrapper:s,FocusUnitActionBarWrapper:d,TextContainer:m,TextWrapper:c,SmartItemHed:u,SmartItemHedLink:p,SmartItemDek:g,SmartItemRubric:h,SmartItemBylines:y,SmartItemPublishedDate:b}=o(5228),f=o(34574),C=o(86157),{PresetContext:S}=o(6009),{AdditionalContentWrapper:$}=o(42667),w=o(72014),{getVariationNames:k}=o(81372),v={audio:{defaultLabel:"audioPrimaryLabel",defaultIcon:'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"> <path d="M12 1.5C6.2 1.5 1.5 6.2 1.5 12V17C1.5 20 4 22.5 7 22.5H7.5V20.9C8.4 20.7 9 19.9 9 19V15C9 14.1 8.4 13.3 7.5 13.1V11.5H7C5.1 11.5 3.5 12.4 2.5 13.8V12C2.5 6.8 6.8 2.5 12 2.5C17.2 2.5 21.5 6.8 21.5 12V13.8C20.5 12.4 18.9 11.5 17 11.5H16.5V13.1C15.6 13.3 15 14.1 15 15V19C15 19.9 15.6 20.7 16.5 20.9V22.5H17C20 22.5 22.5 20 22.5 17V12C22.5 6.2 17.8 1.5 12 1.5ZM6.5 12.5V21.5C4.3 21.3 2.5 19.3 2.5 17C2.5 14.7 4.3 12.8 6.5 12.5ZM17.5 21.5V12.5C19.7 12.7 21.5 14.7 21.5 17C21.5 19.3 19.7 21.2 17.5 21.5Z" fill="black"/> </svg>'}},T=({additionalContent:e,className:t,layout:o,contributors:i,dangerousDek:C,dangerousHed:k,date:T,image:x,rubric:I,insetType:B,url:E,styleSettings:D,maxContributors:H,maxContributorsNames:N,textPosition:P,rubricVariation:M,shouldLinkBylines:L,signalType:F})=>{const A=D.map((e=>e?.image)),{presetCategory:R}=a.useContext(S),_=n[M];return a.createElement(s,{layout:o,styleSettings:D,className:r("smart-item",t),image:x,presetCategory:R,textPosition:P,..."clip"===x?.contentType&&{onClick:()=>{window.location=E}},additionalContent:e,contributors:i,date:T,signalType:F},x&&a.createElement(f,{className:"smart-item__asset-container",...x,styleSettings:A,insetType:B,shouldYieldControlOfVideoPlayPause:!0}),a.createElement(m,null,a.createElement(c,null,I&&a.createElement(h,{className:"smart-item__rubric",as:_,...I}),a.createElement(p,{className:"smart-item__hed-link",href:E,image:x},a.createElement(u,{className:"smart-item__hed",dangerouslySetInnerHTML:{__html:k}})),C&&a.createElement(g,{className:"smart-item__dek",dangerouslySetInnerHTML:{__html:C}}),i&&a.createElement(y,{className:"smart-item__contributor",as:l,contributors:i,maxContributors:H,maxContributorsNames:N,shouldLink:L}),T&&a.createElement(b,{className:"smart-item__published-date"},T),F&&a.createElement(d,null,a.createElement(w,{actionButtons:[F],actionBarConfig:v,isInteractive:!1})))),e&&a.createElement($,null,e))};T.propTypes={additionalContent:i.element,className:i.string,contributors:i.shape(l.propTypes.contributors),dangerousDek:i.string,dangerousHed:i.string.isRequired,date:i.string,image:i.shape(C.propTypes),insetType:i.oneOf(["focus","default"]),layout:i.arrayOf(i.oneOf(["stack","side-by-side","overlay"])),maxContributors:i.number,maxContributorsNames:i.number,rubric:i.shape(n.propTypes),rubricVariation:i.oneOf(k(n)),shouldLinkBylines:i.bool,signalType:i.string,styleSettings:i.arrayOf(i.shape({image:i.shape({inset:i.bool}),textAlign:i.oneOf(["start","center","end","left","right"])})),textPosition:i.oneOf(["start","center","end"]),url:i.string.isRequired},T.defaultProps={additionalContent:null,insetType:"focus",layout:["stack","side-by-side","side-by-side"],rubricVariation:"ItemAsText",shouldLinkBylines:!1,styleSettings:[]},T.displayName="FocusUnit",e.exports=T},43193:(e,t,o)=>{const{asConfiguredComponent:a}=o(12892),i=o(35423);e.exports=a(i,"SmartItem")},5228:(e,t,o)=>{const{default:a,css:i}=o(75999),{BaseWrap:r}=o(76955),{injectStyles:n}=o(37338),{SmartItemRubric:l,SmartItemHedLink:s,SmartItemPublishedDate:d}=o(88154),{TextContainer:m,TextWrapper:c,FocusUnitBylines:u,FocusUnitDek:p,FocusUnitHed:g}=o(42667),{ActionBarWrapper:h,ActionBarButtonText:y,ActionBarButton:b}=o(11586),f=o(79888),{getTypographyStyles:C,minScreen:S,calculateSpacing:$,getColorStyles:w}=o(26865),{minThresholds:k}=o(99906),v=i`
  --smart-item-asset-h-inset: ${$(3)};
  --smart-item-asset-v-inset: ${$(3)};
  ${S(`${k.lg}px`)} {
    --smart-item-asset-h-inset: ${$(2)};
  }
  ${S(`${k.xl}px`)} {
    --smart-item-asset-h-inset: ${$(6)};
    --smart-item-asset-v-inset: ${$(4)};
  }
`,T=a(r).withConfig({displayName:"FocusUnitWrapper"})`
  ${v}
  ${({layout:e,styleSettings:t})=>n("layout",{layout:e,styleSettings:t},f)};

  ${({theme:e})=>"standard"!==e.palette&&"background: rgba(0,0,0);"}

  ${g} {
    ${({presetCategory:e})=>C("TEXT_ONLY"===e?"typography.definitions.discovery.hed-break-out":"typography.definitions.discovery.hed-feature")};
  }

  ${({signalType:e})=>e&&`\n      ${S(`${k.lg}px`)} {\n        ${m} {\n          padding-top: ${$(8)};\n        }\n      }\n    `}

  &:hover {
    cursor: pointer;
  }
`,x=e=>"transparent"===e||"inverted"===e?"black":"white",I=a.div.withConfig({displayName:"FocusUnitActionBarWrapper"})`
  display: flex;
  justify-content: center;

  ${h} {
    background: transparent;
    height: ${$(6)};

    ${b} {
      border: none;
      background: none;
      text-decoration: none;
    }

    ${y} {
      ${C("typography.definitions.globalEditorial.context-title")};
    }

    ${({theme:e})=>`\n        ${w(e,"border-color",`colors.discovery.body.${x(e.palette)}.border`)};\n\n        ${y} {\n          ${w(e,"color",`colors.discovery.body.${x(e.palette)}.accent`)};\n        }\n    \n        svg {\n          path {\n            ${w(e,"fill",`colors.discovery.body.${x(e.palette)}.accent`)};\n          }\n        }\n        \n      `}
  }
`;e.exports={FocusUnitWrapper:T,FocusUnitActionBarWrapper:I,SmartItemBylines:u,SmartItemHedLink:s,SmartItemHed:g,SmartItemDek:p,SmartItemRubric:l,SmartItemPublishedDate:d,TextContainer:m,TextWrapper:c}},79888:(e,t,o)=>{const{css:a}=o(75999),{calculateSpacing:i,minMaxScreen:r,minScreen:n}=o(26865),{SmartItemAssetContainer:l}=o(78465),{TextContainer:s,TextWrapper:d,FocusUnitBylines:m,FocusUnitPublishedDate:c,AdditionalContentWrapper:u}=o(42667),{minThresholds:p,maxThresholds:g}=o(99906),{applyStyleExtensions:h}=o(37338),y=h("SmartItem"),b=a`
  ${({additionalContent:e})=>e?a`
          --aspect-ratio-box-max-height: ${i(100)};
        `:a`
          --aspect-ratio-box-max-height: ${i(75)};
          ${r(`${p.lg}px`,`${g.xl}px`)} {
            --aspect-ratio-box-max-height: ${i(65.25)};
          }
          ${n(`${p.xxl}px`)} {
            --aspect-ratio-box-max-height: ${i(81)};
          }
        `}
  min-height: var(--aspect-ratio-box-max-height);
`,f=a`
  /*
   Targets sibling of each direct child
  */
  ${d} {
    > * + * {
      margin-top: ${i(2)};
    }

    ${m} + ${c} {
      margin-top: ${i(1)};
    }
  }
`,C={"side-by-side":(e,t={})=>a`
    --smart-item-layout: 'side-by-side';
    display: flex;
    width: 100%;
    ${b};

    ${l} {
      flex-basis: ${t.image?.inset?"calc(50% - var(--smart-item-asset-h-inset))":"50%"};

      .responsive-asset {
        img {
          object-fit: ${t.image?.inset?"contain":"cover"};
          ${!t.image?.inset&&a`
            height: auto;
            min-height: 100%;
          `}
        }
      }
    }

    ${({textPosition:e})=>e&&a`
        flex-direction: ${"start"===e&&"row-reverse"};
      `}

    ${s} {
      display: flex;
      flex-basis: 50%;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: ${i(3)};
      ${f}

      & > * {
        max-width: ${i(62.5)};
      }

      ${n(`${p.xl}px`)} {
        padding-right: ${i(6)};
        padding-left: ${i(6)};
      }
    }
    ${a`
  ${({additionalContent:e})=>e&&a`
      display: grid;
      ${({textPosition:e})=>"end"===e?a`
              grid-template-areas:
                'image content'
                'image additionalContent';
            `:a`
              grid-template-areas:
                'content image'
                'additionalContent image';
            `};
      grid-template-columns: 1fr 1fr;
      grid-template-rows: 1fr min-content;
      ${l} {
        grid-area: image;
      }
      ${u} {
        grid-area: additionalContent;
      }
      ${s} {
        grid-area: content;
      }
    `}
`};
    ${y("side-by-side",t,e)};
  `,stack:(e,t={})=>a`
    --smart-item-layout: 'stack';
    display: flex;
    flex-direction: column-reverse;
    ${s} {
      margin: ${i(6)} ${i(3)};
      ${f}
    }
    ${l} {
      margin-top: 0;
    }
    ${a`
  ${({additionalContent:e})=>e&&`\n    ${u}{\n      order:2;\n    }\n `}
`};
    ${y("stack",t,e)};
  `,overlay:(e,t={})=>a`
    --smart-item-layout: 'overlay';
    display: grid;
    position: relative;
    grid-template-areas: 'content';
    grid-template-columns: 1fr;
    justify-content: ${"left"===t?.textAlign||"right"===t?.textAlign?t?.textAlign:"center"};

    ${b};

    ${s} {
      display: flex;
      grid-area: content;
      flex-direction: column;
      justify-content: ${"left"===t?.textAlign||"right"===t?.textAlign?"center":t?.textAlign};
      z-index: 1;
      margin: auto;
      padding: ${i(6)} ${i(3)}
        ${i(4)} ${i(3)};
      width: 100%;
      height: 100%;
      ${f}
    }
    ${l} {
      position: unset;
      grid-area: content;

      .responsive-asset {
        img {
          object-fit: cover;
          width: 100%;
        }
      }

      &::after {
        ${(({textAlign:e})=>a`
    position: absolute;
    top: 0;
    right: 0;
    bottom: 0;
    left: 0;
    background: ${({additionalContent:t})=>((e,t)=>{let o="",a="rgba(0, 0, 0, .85) 0, transparent 100%";switch(e){case"start":o="to bottom",a=t?"rgba(0, 0, 0, .85) 0, transparent 65%, rgba(0, 0, 0, .85) 100%":a;break;case"left":o="to right";break;case"right":o="to left";break;default:o="to top"}return`linear-gradient(${o}, ${a})`})(e,t)};
    content: '';
    pointer-events: none;
  `)({textAlign:t?.textAlign})}
      }
    }

    ${n(`${p.lg}px`)} {
      ${s} {
        padding: ${i(4)} 0; /* Existing styles. Once text align goes live, we can remove this padding. */
        max-width: ${i(62)};

        ${["left","right"].includes(t?.textAlign)&&`padding: ${i(3)} ${i(6)};`}
        ${"start"===t?.textAlign&&`padding-top: ${i(12)};`};
      }

      ${u} {
        max-width: ${i(62)};
      }
    }

    ${r(`${p.lg}px`,`${g.lg}px`)} {
      ${s} {
        ${["left","right"].includes(t?.textAlign)&&`padding: ${i(3)};`}
      }
    }

    ${a`
  ${({additionalContent:e})=>e&&`\n    grid-template-areas: "content" \n                         "additionalContent";\n    grid-template-rows: 1fr min-content;\n    ${l}{\n      grid-area: content-start/content-start/additionalContent-end/additionalContent-end;\n    }\n    ${u}{\n      margin:auto;\n      grid-area: additionalContent;\n      z-index:1;\n    }\n \n `}
`};

    ${n(`${p.xl}px`)} {
      ${d} {
        margin-right: auto;
        margin-left: auto;
        max-width: ${i(62.5)};
      }

      ${s}, ${u} {
        margin: unset;
        padding-right: ${i(6)};
        padding-left: ${i(6)};
        width: 50%;
        max-width: 50%;
      }

      ${()=>"left"===t?.textAlign?`\n            ${s}, ${u} {\n              margin-right: auto;\n            }\n          `:"right"===t?.textAlign?`\n            ${s}, ${u} {\n              margin-left: auto;\n            }\n          `:`\n          ${s} , ${u} {\n            margin: auto;\n          }\n        `};
    }

    ${y("overlay",t,e)};
  `};e.exports=C},75989:(e,t,o)=>{const a=o(96540),i=o(5556),r=o(32485),n=o(34187),l=o(52540),{StoryUnitWrapper:s,SmartItemHed:d,SmartItemHedLink:m,SmartItemDek:c,SmartItemRubric:u,SmartItemBylines:p,SmartItemPublishedDate:g}=o(63993),h=o(34574),y=o(86157),{getVariationNames:b}=o(81372),f={audio:{defaultLabel:"audioPrimaryLabel",defaultIcon:'<svg width="14" height="14" viewBox="0 0 21.5 21.5" xmlns="http://www.w3.org/2000/svg"><title>Listen</title><defs><style>.cls-1{fill:#231f20;stroke:#231f20;stroke-miterlimit:10;stroke-width:0.5px;}</style></defs><g id="icons"><path class="cls-1" d="M39.75,29.5A10.51,10.51,0,0,0,29.25,40v5a5.51,5.51,0,0,0,5.5,5.5h.5V48.93A2,2,0,0,0,36.75,47V43a2,2,0,0,0-1.5-1.93V39.5h-.5a5.49,5.49,0,0,0-4.5,2.35V40a9.5,9.5,0,0,1,19,0v1.85a5.49,5.49,0,0,0-4.5-2.35h-.5v1.57A2,2,0,0,0,42.75,43v4a2,2,0,0,0,1.5,1.93V50.5h.5a5.51,5.51,0,0,0,5.5-5.5V40A10.51,10.51,0,0,0,39.75,29.5Zm-5.5,11v8.94a4.5,4.5,0,0,1,0-8.94Zm11,8.94V40.53a4.5,4.5,0,0,1,0,8.94Z" transform="translate(-29 -29.25)"/></g></svg>'}},C=({className:e,layout:t,contributors:o,dangerousDek:i,dangerousHed:y,date:b,image:C,rubric:S,url:$,styleSettings:w,bylinesPosition:k,isContributor:v,maxContributors:T,maxContributorsNames:x,rubricVariation:I,shouldLinkBylines:B,signalType:E,shouldHideIcon:D,variationsProp:H,contentType:N})=>{const P=w.map((e=>e.image)),M=function({rubric:e,image:t,dangerousDek:o,contributors:a,bylinesPosition:i,date:r}){let n=0;const l=[];return e?.name&&(l.push("rubric"),n++),t&&o?l.push("hed","image","dek"):t&&!o?(n++,l.push("image","hed")):l.push("hed"),a&&"top"===i?l.splice(n,0,"bylines"):a&&l.push("bylines"),r&&l.push("date"),l}({rubric:S,image:C,dangerousDek:i,contributors:o,bylinesPosition:k,date:b}),L=n[I];return a.createElement(s,{layout:t,hasRubric:Boolean(S?.name),hasDek:Boolean(i),hasBylines:Boolean(o),bylinesPosition:k,isContributor:v,styleSettings:w,className:r("smart-item","story-unit",e),..."clip"===C?.contentType&&{onClick:()=>{window.location=$}},image:C},M.map((e=>{switch(e){case"hed":return a.createElement(m,{className:"smart-item__hed-link",href:$,key:"hedWrapper",image:C},a.createElement(d,{className:"smart-item__hed",dangerouslySetInnerHTML:{__html:y}}));case"dek":return a.createElement(c,{key:"dek",className:"smart-item__dek",dangerouslySetInnerHTML:{__html:i}});case"rubric":return a.createElement(u,{key:"rubric",className:"smart-item__rubric",as:L,...S});case"image":return a.createElement(h,{key:"asset",className:"smart-item__asset-container",...C,styleSettings:P,isContributor:v,shouldYieldControlOfVideoPlayPause:!0,signalType:E,actionBarConfig:f,shouldHideIcon:D,variationsProp:H,contentType:N});case"bylines":return a.createElement(p,{key:"bylines",className:"smart-item__contributor",as:l,contributors:o,maxContributors:T,maxContributorsNames:x,bylinesPosition:k,shouldLink:B});case"date":return a.createElement(g,{key:"date",className:"smart-item__published-date"},b);default:return null}})))};C.propTypes={bylinesPosition:i.oneOf(["top","bottom"]),className:i.string,contentType:i.string,contributors:i.shape(l.propTypes.contributors),dangerousDek:i.string,dangerousHed:i.string.isRequired,date:i.string,image:i.shape(y.propTypes),isContributor:i.bool,layout:i.arrayOf(i.oneOf(["dense","side-by-side","stack"])),maxContributors:i.number,maxContributorsNames:i.number,rubric:i.shape(n.propTypes),rubricVariation:i.oneOf(b(n)),shouldHideIcon:i.bool,shouldLinkBylines:i.bool,signalType:i.string,styleSettings:i.arrayOf(i.shape({inset:i.bool,textAlign:i.oneOf(["start","center","end"]),image:i.shape({inset:i.bool,showOutline:i.bool})})),url:i.string.isRequired,variationsProp:i.object},C.defaultProps={isContributor:!1,layout:["dense","side-by-side","stack"],rubricVariation:"ItemAsText",shouldLinkBylines:!1,styleSettings:[]},C.displayName="SmartItem",e.exports=C},99366:(e,t,o)=>{const{asConfiguredComponent:a}=o(12892),i=o(75989);e.exports=a(i,"SmartItem")},64587:(e,t,o)=>{const a=o(99366),i=o(43193),r=o(12059);e.exports={StoryUnit:a,FocusUnit:i,CardUnit:r}},31257:(e,t,o)=>{const a=o(75999).default.div.withConfig({displayName:"SmartComponentWrapper"})``;e.exports={SmartComponentWrapper:a}},78141:(e,t,o)=>{const a=o(96540),i=o(5556),{useIntl:r}=o(3442),n=o(56165).A,{SelectedStoriesList:l,SelectedStoriesSectionTitle:s,SelectedStoriesGrid:d}=o(52058),m=o(24277),c=({items:e,sectionTitleVariation:t,selectedStoriesHeadline:o,selectedStoriesImageWidth:i,shouldUseDekForselectedStoriesHeadline:c,summaryItemVariation:u,shouldHideSelectedStoriesByline:p,shouldHideSelectedStoriesHeadline:g,shouldHideDangerousDek:h,shouldShowStackedRatingsCard:y,stackedRatingsCardProps:b,snowplowEvent:f,trackingNamespace:C,isImageOnRight:S,actionBarConfig:$})=>{const w=r();return e.length?a.createElement(d,{selectedStoriesImageWidth:i,isImageOnRight:S},!g&&a.createElement(s,{as:m[t],className:"SelectedStoriesSectionTitle",dangerousHed:c?o:w.formatMessage(n.selectedStoriesHeading),hasDividerBelow:!0}),a.createElement(l,{snowplowEvent:{...f,placement:"right-rail"},items:e,shouldHideFinalBorder:!0,shouldHideSponsoredAd:!0,hasMarginSpacing:!0,hideRubricItemSummary:!0,hasUnderlineHed:!1,shouldShowStackedRatingsCard:y,...b,shouldHideBylines:p,shouldHideDangerousDek:h,summaryItemVariation:u,trackingNamespace:C,shouldEnableBundleComponentAnalytics:!0,actionBarConfig:$})):null};c.propTypes={actionBarConfig:i.object,isImageOnRight:i.bool,items:i.arrayOf(i.shape({categories:i.shape({tags:i.array}),contributors:i.shape({author:i.shape({items:i.arrayOf(i.shape({dangerousBio:i.string,dangerousTitle:i.string,name:i.string,socialMedia:i.array,url:i.string}))})}),dangerousDek:i.string,dangerousHed:i.string,image:i.object,signalType:i.string,url:i.string})).isRequired,sectionTitleVariation:i.string,selectedStoriesHeadline:i.string,selectedStoriesImageWidth:i.number,shouldHideDangerousDek:i.bool,shouldHideSelectedStoriesByline:i.bool,shouldHideSelectedStoriesHeadline:i.bool,shouldShowStackedRatingsCard:i.bool,shouldUseDekForselectedStoriesHeadline:i.bool,snowplowEvent:i.object,stackedRatingsCardProps:i.object,summaryItemVariation:i.string,trackingNamespace:i.string.isRequired},c.defaultProps={sectionTitleVariation:"TextCenter",shouldHideDangerousDek:!1,shouldHideSelectedStoriesByline:!1,shouldHideSelectedStoriesHeadline:!1,shouldShowStackedRatingsCard:!1,shouldUseDekForselectedStoriesHeadline:!1,summaryItemVariation:"TextBelowDesktopOnlyThirds"},c.displayName="LargeDeviceSelectedStories",e.exports=c},59269:(e,t,o)=>{const a=o(96540),i=o(5556),{useIntl:r}=o(3442),n=o(30830),l=o(74992),s=o(56165).A,{calculateSpacing:d}=o(26865),{componentTracking:m}=o(90090),{SelectedStoriesSectionTitle:c,SelectedStoriesCarousel:u,SelectedStory:p}=o(52058),g=o(24277),h=o(68712),y=({items:e,isDotClickable:t,sectionTitleVariation:o,selectedStoriesHeadline:i,shouldShowStackedRatingsCard:y,shouldUseDekForselectedStoriesHeadline:b,stackedRatingsCardProps:f,summaryItemVariation:C,shouldHideSelectedStoriesHeadline:S,shouldHideDangerousDek:$,snowplowEvent:w,trackingNamespace:k,actionBarConfig:v})=>{const T=r();if(!e.length)return null;const x=l[C];return a.createElement(u,null,!S&&a.createElement(c,{as:g[o],className:"SelectedStoriesSectionTitle",dangerousHed:b?i:T.formatMessage(s.selectedStoriesHeading),hasDividerBelow:!1}),a.createElement(n,{hasControls:!1,hasPagination:!0,className:"selected-stories-carousel",isDotClickable:t},e.map(((t,o)=>a.createElement(n.CarouselItem,{width:"auto",spacing:d(1.5),key:t.copilotID,"data-testid":"SelectedStoriesSummaryList"},a.createElement(p,{...t.image,...t,...f,analyticsDataAttribute:m.addDataSectionTitleAttribute(!0,k,o),snowplowEvent:w&&{...w,items:[{content_title:t.dangerousHed,content_url:t.url}],index:o,total_index:e.length,placement:"right-rail"},hideRubricItemSummary:!0,shouldHideBylines:!0,shouldHideDangerousDek:$,hasUnderlineHed:!1,hasBorder:!1,as:y?h:x,actionBarConfig:v}))))))};y.propTypes={actionBarConfig:i.object,isDotClickable:i.bool,items:i.arrayOf(i.shape({categories:i.shape({tags:i.array}),contributors:i.shape({author:i.shape({items:i.arrayOf(i.shape({dangerousBio:i.string,dangerousTitle:i.string,name:i.string,socialMedia:i.array,url:i.string}))})}),dangerousDek:i.string,dangerousHed:i.string,image:i.object,signalType:i.string,url:i.string})).isRequired,sectionTitleVariation:i.string,selectedStoriesHeadline:i.string,shouldHideDangerousDek:i.bool,shouldHideSelectedStoriesHeadline:i.bool,shouldShowStackedRatingsCard:i.bool,shouldUseDekForselectedStoriesHeadline:i.bool,snowplowEvent:i.object,stackedRatingsCardProps:i.object,summaryItemVariation:i.string,trackingNamespace:i.string.isRequired},y.defaultProps={isDotClickable:!1,sectionTitleVariation:"TextCenter",shouldHideDangerousDek:!1,shouldHideSelectedStoriesHeadline:!1,shouldShowStackedRatingsCard:!1,shouldUseDekForselectedStoriesHeadline:!1,summaryItemVariation:"TextBelowLeft"},y.displayName="SmallDeviceSelectedStories",e.exports=y},52058:(e,t,o)=>{Object.defineProperty(t,"__esModule",{value:!0}),t.SelectedStoriesCarousel=t.SelectedStory=t.SelectedStoriesGrid=t.SelectedStoriesSectionTitle=t.SelectedStoriesList=void 0;const a=o(1817),{default:i}=o(75999),{calculateSpacing:r,getTypographyStyles:n,maxScreen:l,minScreen:s}=o(26865),{maxThresholds:d}=o(99906),{BREAKPOINTS:m}=o(96472),c=o(35864),u=o(22539),{SummaryItemWrapper:p}=o(63637),{SummaryItemContent:g,SummaryItemDek:h}=o(68116),{SummaryItemHedBase:y}=o(36211),b=i(u).withConfig({displayName:"SelectedStoriesList"})``;t.SelectedStoriesList=b;const f=i.section.withConfig({displayName:"SelectedStoriesGrid"})`
  ${l(`${d.md}px`)} {
    display: none;
  }
  ${b} {
    padding: 0;

    ${p} {
      display: grid;
      grid-template-areas: ${({isImageOnRight:e})=>e?"content image":"image content"};
      grid-template-columns: ${({isImageOnRight:e,selectedStoriesImageWidth:t})=>e?`auto ${r(t||7.5)}`:`${r(t||7.5)} auto`};
      gap: ${r(4)};
      margin-bottom: ${r(2)};
      padding-bottom: ${r(2)};

      :last-of-type {
        margin-bottom: 0;
        border-bottom: 0;
        padding-bottom: 0;
      }
    }

    ${g} {
      padding-top: 0;

      ${y} {
        ${n("typography.definitions.discovery.hed-core-secondary")};
      }

      ${h} {
        margin: 0;
      }
    }
  }
`;t.SelectedStoriesGrid=f;const C=i(c).withConfig({displayName:"SelectedStoriesSectionTitle"})`
  ${s(m.md)} {
    margin-top: ${r(5)};
    border-bottom-width: 1px;
  }

  ${s(m.md)} {
    margin-top: ${r(4)};
  }

  h2 {
    ${({theme:e})=>n(e,"typography.definitions.discovery.subhed-section-secondary")};
    justify-self: center;
  }

  ${l(m.md)} {
    margin-bottom: ${r(1)};
  }

  ${s(m.md)} {
    margin-bottom: ${r(2)};
  }
`;t.SelectedStoriesSectionTitle=C;const S=i.section.withConfig({displayName:"SelectedStory"})`
  text-align: left;

  .summary-item__content {
    padding-bottom: 0;
  }
`;t.SelectedStory=S;const $=i.section.withConfig({displayName:"SelectedStoriesCarousel"})`
  .selected-stories-carousel {
    margin-top: ${r(1)};
    margin-bottom: ${r(5)};

    .summary-item {
      width: ${r(23.75)};
    }

    ${a.StackedRatingsCardWrapper} {
      width: ${r(23.75)};
    }
  }
  ${s(m.md)} {
    display: none;
  }
`;t.SelectedStoriesCarousel=$},98904:(e,t,o)=>{Object.defineProperty(t,"__esModule",{value:!0});const a=o(3442);t.default=(0,a.defineMessages)({profileLinkLabel:{id:"StackedNavigation.ProfileLinkLabel",defaultMessage:"My Profile",description:"Label for the profile link",isConfigurable:!0},navigationMenuButtonLabel:{id:"StackedNavigation.MenuButton",defaultMessage:"Open Navigation Menu",description:"Label for the menu button"},primaryLinksLabel:{id:"StackedNavigation.PrimaryLinksLabel",defaultMessage:"Primary",description:"ARIA label for the primary links"},utilityLinksLabel:{id:"StackedNavigation.UtilityLinksLabel",defaultMessage:"Utility",description:"ARIA label for utility links"},openSearchMenuLabel:{id:"StackedNavigation.OpenSearchMenuLabel",defaultMessage:"Open Search Menu",description:"ARIA label open search menu button"},searchLabel:{id:"StackedNavigation.SearchLabel",defaultMessage:"Search",description:"ARIA label for search link"},subscribeLabel:{id:"StackedNavigation.SubscribeLabel",defaultMessage:"Subscribe",description:"Text for the subscribe link"},drawerLabel:{id:"StackedNavigation.DrawerLabel",defaultMessage:"Navigation and Sign Up Menu",description:"ARIA label for the drawer modal"},bookmarkAlertLabel:{id:"StackedNavigation.BookmarkAlertLabel",defaultMessage:"Find anything you save across the site in your account",description:"Bookmark alert label before the link"},savedStoriesLabel:{id:"StackedNavigation.SavedStoriesLabel",defaultMessage:"",description:"Label for the link in bookmark alert"},primaryNavigationLabel:{id:"SiteHeader.ScrollingNavigation",defaultMessage:"Primary",description:"ARIA label for the whole primary navigation"}})},12503:(e,t,o)=>{const a=o(5556),i=o(96540),r=o(73275),n=o(34187),{PaymentGateway:l}=o(92807),s=o(28433),{componentTracking:d}=o(90090),{trackComponent:m}=o(92716),{SubtopicDiscoveryTitle:c,SubtopicDiscoveryFirstHed:u,SubtopicDiscoveryHedContainer:p,SubtopicDiscoveryImage:g,SubtopicDiscoveryItemContainer:h,SubtopicDiscoverySubsequentHed:y,SubtopicDiscoveryAdRail:b,SubtopicDiscoveryGridContent:f,SubtopicDiscoveryAdRailContainer:C,SubtopicDiscoverySummaryItem:S}=o(87546),$=({subItems:e,subItemsLengthLimit:t})=>{if(!e||!e.length)return[];const[o,...a]=e,{image:i}=o||{},{contentType:r}=i||{};return r?[o,...a.slice(0,t)]:$({subItems:a,subItemsLengthLimit:t})},w=({item:e,subItemsLengthLimit:t,firstHedIdx:o,shouldEnableBundleComponentAnalytics:a,trackingNamespace:l,shouldUseSummaryItem:s})=>{const m=d.addDataSectionTitleAttribute(a,`${l?.SubtopicDiscoveryItemHed} ${o+1} hero`),{dangerousCategoryTitle:c,parsedSubItems:b=[]}=e||{},f=$({subItems:b,subItemsLengthLimit:t});if(!f.length)return null;const[C,...w]=f,{artist:k,dangerousHed:v,genre:T,image:x,url:I}=C||{},{altText:B}=x||"";return i.createElement(h,null,i.createElement(p,null,i.createElement(n.DiscoveryCard,{name:c.label,url:c.link}),s?i.createElement(S,{...C,shouldHidePublishDate:!1,rubric:T,subHed:k,url:`/${I}/`}):i.createElement(i.Fragment,null,i.createElement(g,{href:`/${I}`,"aria-label":B,className:"SubtopicDiscoveryImage",...m},i.createElement(r,{...x,isLazy:!0})),i.createElement(u,{href:`/${I}`,"aria-label":v,className:"SubtopicDiscoveryFirstHed",...m},i.createElement("h2",{dangerouslySetInnerHTML:{__html:v}})))),!s&&(w||[]).map(((e,t)=>{const{dangerousHed:r,url:n}=e||{},s=d.addDataSectionTitleAttribute(a,`${l?.SubtopicDiscoveryItemHed} ${o+1} secondary`,t);return i.createElement(p,{key:t},i.createElement(y,{href:`/${n}`,"aria-label":r,className:"SubtopicDiscoverySubsequentHed",...s},i.createElement("h2",{dangerouslySetInnerHTML:{__html:r}})))})))};w.propTypes={firstHedIdx:a.number,item:a.shape({dangerousCategoryTitle:a.shape({label:a.string,link:a.string}),parsedSubItems:a.arrayOf(a.shape({dangerousHed:a.string,image:a.object,url:a.string}))}),shouldEnableBundleComponentAnalytics:a.bool,shouldUseSummaryItem:a.bool,subItemsLengthLimit:a.number,trackingNamespace:a.object},w.defaultProps={shouldUseSummaryItem:!1};const k=({items:e,subItemsLengthLimit:t,shouldEnableBundleComponentAnalytics:o,trackingNamespace:a,shouldUseSummaryItem:r})=>e.map(((e,n)=>i.createElement(w,{key:n,item:e,subItemsLengthLimit:t,firstHedIdx:n,shouldEnableBundleComponentAnalytics:o,trackingNamespace:a,shouldUseSummaryItem:r}))),v=({dangerousDek:e,dangerousHed:t,items:o,shouldShowContainerTitle:a,subItemsLengthLimit:r,showAdRightRail:n,shouldEnableBundleComponentAnalytics:d,shouldUseSummaryItem:u,trackingNamespace:p})=>(i.useEffect((()=>{m("SubtopicDiscovery")}),[]),i.createElement(i.Fragment,null,t&&a&&i.createElement(c,{dangerousDek:e,dangerousHed:t,hedTag:"h2"}),i.createElement(f,{shouldUseSummaryItem:u},i.createElement(k,{items:o,subItemsLengthLimit:r,shouldEnableBundleComponentAnalytics:d,shouldUseSummaryItem:u,trackingNamespace:p})),n&&i.createElement(C,{className:"grid-layout__aside"},i.createElement(s,null,i.createElement(l,{group:"ads"},i.createElement(b,{position:"rail"}))))));v.propTypes={dangerousDek:a.string,dangerousHed:a.string,items:a.array,shouldEnableBundleComponentAnalytics:a.bool,shouldShowContainerTitle:a.bool,shouldUseSummaryItem:a.bool,showAdRightRail:a.bool,subItemsLengthLimit:a.number,trackingNamespace:a.object},v.defaultProps={dangerousDek:"",dangerousHed:"",items:[],shouldShowContainerTitle:!1,shouldUseSummaryItem:!1,showAdRightRail:!1,subItemsLengthLimit:2},v.displayName="SubtopicDiscovery",e.exports=v},13478:(e,t,o)=>{const{asConfiguredComponent:a}=o(12892),i=o(12503);e.exports=a(i,"SubtopicDiscovery")},87546:(e,t,o)=>{const a=o(75999).default,{calculateSpacing:i,getColorToken:r,getTypographyStyles:n,minScreen:l,minMaxScreen:s}=o(26865),{BaseText:d}=o(76955),m=o(35864),c=o(19607),{BREAKPOINTS:u}=o(96472),{applyGridSpacing:p}=o(1123),{universalGridCore:g}=o(89085),h=o(74992),{SummaryItemHedBase:y}=o(36211),b=a(m.LineAboveLineBelowTextCenter).withConfig({displayName:"Title"})`
  grid-column: 1/-1;
  grid-row: 1;
  margin-bottom: ${i(4)};
`,f=a(d).withConfig({displayName:"SubtopicDiscoveryFirstHed"})`
  text-decoration: none;
  line-height: 114%;

  & h2 {
    ${({theme:e})=>n(e,"typography.definitions.discovery.hed-bulletin-primary")}

    color: ${({theme:e})=>`${r(e,"colors.discovery.body.white.heading")};`}
  }
`;f.defaultProps={as:"a"};const C=a.div.withConfig({displayName:"SubtopicDiscoveryHedContainer"})`
  border-bottom: ${i(.125,"px")} solid
    ${r("colors.consumption.body.standard.divider")};

  &:last-child {
    border-bottom: none;
  }

  & .rubric--discovery {
    background-color: ${({theme:e})=>`${r(e,"colors.foundation.footer.bg")};`};
  }
`,S=a(d).withConfig({displayName:"SubtopicDiscoveryImage"})`
  display: block;
  position: relative;
  margin-bottom: ${i(2)};
`;S.defaultProps={as:"a"};const $=a.div.withConfig({displayName:"SubtopicDiscoveryItemContainer"})`
  grid-column: span 4;
  ${l(u.md)} {
    grid-column: span 3;
  }
`,w=a(d).withConfig({displayName:"SubtopicDiscoverySubsequentHed"})`
  text-decoration: none;
  line-height: 106%;

  & h2 {
    ${({theme:e})=>n(e,"typography.definitions.discovery.hed-bulletin-primary")}

    color: ${({theme:e})=>`${r(e,"colors.discovery.body.white.heading")};`}
  }
`;w.defaultProps={as:"a"};const k=a(c).withConfig({displayName:"SubtopicDiscoveryAdRail"})``,v=a.div.withConfig({displayName:"SubtopicDiscoveryAdRailContainer"})`
  display: block;
`,T=a.div.withConfig({displayName:"SubtopicDiscoveryGridContent"})`
  display: grid;
  grid-column: span 12;
  grid-template-columns: repeat(4, 1fr);
  ${s(u.sm,u.md)} {
    grid-row-gap: ${i(4)};
  }
  ${l(u.md)} {
    grid-template-columns: repeat(9, 1fr);
    column-gap: var(--grid-gap);
    row-gap: var(--grid-gap);
  }
  ${l(u.lg)} {
    grid-column: ${({shouldUseSummaryItem:e})=>e?"span 12":"span 11"};
  }
`,x=a("div").withConfig({displayName:"SubtopicDiscoveryGrid"})`
  ${g()};
  ${p("padding")};
`,I=a(h).withConfig({displayName:"SubtopicDiscoverySummaryItem"})`
  ${y} {
    ${({theme:e})=>n(e,"typography.definitions.discovery.hed-core-secondary")}
  }
`;e.exports={SubtopicDiscoveryTitle:b,SubtopicDiscoveryFirstHed:f,SubtopicDiscoveryHedContainer:C,SubtopicDiscoveryImage:S,SubtopicDiscoveryItemContainer:$,SubtopicDiscoverySubsequentHed:w,SubtopicDiscoveryAdRail:k,SubtopicDiscoveryGridContent:T,SubtopicDiscoveryAdRailContainer:v,SubtopicDiscoveryGrid:x,SubtopicDiscoverySummaryItem:I}},44357:(e,t,o)=>{const a=o(96540),i=o(5556),r=o(30830),n=o(91706),l=o(74992),{Podcasts:s,PodcastsSectionTitleWrapper:d,PodcastsSectionTitle:m,CarouselWrapper:c,PodcastsList:u}=o(7773),{calculateSpacing:p}=o(26865),g=({dangerousHed:e,hasDividerAbove:t,hasDividerBelow:o,hasBorder:i,hasItemsRule:g,hideIssueDate:h,items:y,minItemsRequired:b,shouldHidePublishDate:f,textAlign:C})=>b&&y?.length<b?null:a.createElement(s,{itemCount:y.length},a.createElement(d,null,a.createElement(m,{dangerousHed:e,hasDividerAbove:t,hasDividerBelow:o,textAlign:C})),3===y.length&&a.createElement(u,{as:n.ThreeColumns,hasItemsRule:g,hideIssueDate:h,items:y,shouldHidePublishDate:f}),a.createElement(c,null,a.createElement(r,{hasControls:!1,hasPagination:!0},y.map(((e,t)=>a.createElement(r.CarouselItem,{width:p(40),spacing:p(2),key:e.copilotID,"data-testid":"PodcastsList"},a.createElement(l,{key:t,...e,hasBorder:i,shouldHidePublishDate:f,hasRule:g,hideIssueDate:h})))))));g.propTypes={dangerousHed:i.string.isRequired,hasBorder:i.bool,hasDividerAbove:i.bool,hasDividerBelow:i.bool,hasItemsRule:i.bool,hideIssueDate:i.bool,items:i.arrayOf(i.shape({categories:i.shape({tags:i.array}),dangerousDek:i.string,dangerousHed:i.string,image:i.object,url:i.string})).isRequired,minItemsRequired:i.number,shouldHidePublishDate:i.bool,textAlign:i.string},g.defaultProps={hasBorder:!1,hasDividerAbove:!0,hasDividerBelow:!0,hasItemsRule:!1,hideIssueDate:!1,minItemsRequired:0,shouldHidePublishDate:!1,textAlign:"center"},e.exports=g},3670:(e,t,o)=>{const{asConfiguredComponent:a}=o(12892),{asThemedComponent:i}=o(20223),r=o(44357);e.exports=i(a(r,"SummaryAudioCollection"))},7773:(e,t,o)=>{const{default:a,css:i}=o(75999),r=o(35864),{SummaryItemDek:n}=o(68116),{SummaryItemBaseByline:l}=o(277),s=o(86659),{GridItem:d}=o(40653),{calculateSpacing:m,getColorToken:c,maxScreen:u,minScreen:p}=o(26865),{applyGridSpacing:g}=o(1123),{BREAKPOINTS:h}=o(96472),{maxThresholds:y}=o(99906),b=a(s).withConfig({displayName:"PodcastsSectionTitleWrapper"})`
  ${g("padding")}

  ${d} {
    grid-column: 1/-1;
  }
`,f=a(r).withConfig({displayName:"SummaryAudioCollectionTitle"})`
  grid-column: 1/-1;
  border-top: 1px solid ${c("colors.discovery.body.white.accent")};
  border-bottom: 1px solid
    ${c("colors.discovery.body.white.accent")};
`,C=a.div.withConfig({displayName:"PodcastsList"})`
  padding-top: ${m(4)};
`,S=a(s.NoMargins).withConfig({displayName:"CarouselWrapper"})`
  ${g("padding")}

  ${d} {
    grid-column: 1/-1;
    width: 100%;
  }
`,$=a.section.withConfig({displayName:"SummaryAudioCollection"})`
  padding-top: ${m(5)};

  ${({theme:e})=>e&&`background: ${c(e,"colors.discovery.lead.secondary.background")};\n      }`}

  ${C} {
    ${n}, ${l} {
      display: none;
    }
    ${u(`${y.md}px`)} {
      display: none;
    }
  }

  ${S} {
    ${n}, ${l} {
      display: none;
    }

    ${({itemCount:e})=>3===e&&i`
        ${p(h.md)} {
          display: none;
        }
      `}
  }
`;e.exports={Podcasts:$,PodcastsSectionTitleWrapper:b,PodcastsSectionTitle:f,CarouselWrapper:S,PodcastsList:C}},57598:(e,t,o)=>{const a=o(32485),i=o(5556),r=o(96540),n=o(35864),l=o(22539),s=o(74992),d=o(99366),{SummaryCollageEightTitle:m,SummaryCollageEightGrid:c,SummaryCollageEightTopTitle:u,SummaryCollageEightGridItemCollageFour:p,SummaryCollageEightGridItemList:g,SummaryCollageEightGridItemTitle:h,SummaryCollageEightSummaryCollageFour:y,SummaryCollageEightSummaryList:b,SummaryCollageEightRelatedRowMobileOnlyReorderTo3:f,SummaryCollageEightGridItemCollageFourTitle:C}=o(55954),{trackComponent:S}=o(92716),$=o(99906),w=({className:e,curatedSearchHed:t,dangerousCategoryTitle:o,dangerousDek:i,dangerousHed:l,hasBackground:s,hasRoundedBorder:w,hasUnderlineHed:k,hideBottomBorders:v,hideRubricItemSummary:T,hideSummaryListDeks:x,hideVerticalBorders:I,isPartiallyCurated:B,isTitleFullWidth:E,items:D,recircRiver:H,rightColumnFeature:N,sectionTitleVariation:P,shouldEnableBundleComponentAnalytics:M,shouldHideBylines:L,shouldHideDangerousDek:F,shouldHidePublishDate:A,shouldShowRecipeBadge:R,shouldShowStackedRatingsCard:_,shouldUseDekAsHed:V,sumCollageFourItems:W,sumListItems:O,summaryListHed:U,summaryListSummaryItemVariation:G,summaryItemVariation:j,summarySectionTitleVariation:z,trackingNamespace:q,variations:K,variationName:J})=>{const[Q,X]=r.useState(!1);r.useEffect((()=>{S("SummaryCollageEight",J)}),[J]),r.useEffect((()=>{const e=()=>{(()=>{const e=`(max-width: ${$.minThresholds.lg}px)`;return window.matchMedia(e).matches})()?X(!0):X(!1)};return e(),window.addEventListener("resize",e),()=>{window.removeEventListener("resize",e)}}),[]);const Y=n[P],Z=V?i:l,ee=F?"":i,te=!!Z,oe=U||t,{shouldUseDenseMobileVariation:ae}=K,ie={type:"click",label:l,subject:"summary_collage_eight"},re=()=>r.createElement(h,{isPartiallyCurated:B,isTitleFullWidth:E},r.createElement(m,{as:Y,dangerousHed:(B||E)&&o?o:Z,isTitleFullWidth:E,dangerousDek:ee}));let ne={};N&&(ne={hasFeatured:!0,summaryItemFeatured:N});const le=(()=>{const e=(B||E)&&W?W:D.slice(0,4);return Q&&ae?e.slice(0,1):e})();return r.createElement(c,{className:a("summary-collage-eight",{"summary-collage--without-vertical-borders":I},e),isPartiallyCurated:B,hasBackground:s},E&&r.createElement(u,{as:n.LineBelowTextCenter,dangerousHed:Z,dangerousDek:ee}),te&&!E&&re(),r.createElement(p,{isPartiallyCurated:B,isTitleFullWidth:E,shouldUseDenseMobileVariation:ae},B&&!E&&r.createElement(C,{as:Y,dangerousHed:Z,dangerousDek:ee}),r.createElement(y,{items:le,hasBorder:!v,placement:"secondary",hasUnderHeroItem:!0,hideLastFewSummaryImages:!1,hideSummaryListDeks:x,hideVerticalBorders:I,isPartiallyCurated:B,recircRiver:H,shouldEnableBundleComponentAnalytics:M,snowplowEvent:{...ie,total_index:8},shouldHideBylines:L,trackingNamespace:q?.main,underHeroItemVariation:j,hasRoundedBorder:w,shouldShowRecipeBadge:R,isTitleFullWidth:E,shouldShowStackedRatingsCard:_,shouldUseDenseMobileVariation:ae}),Q&&ae&&D.slice(1,3).map(((e,t)=>r.createElement(d,{key:t,contributors:!L&&e.contributors,image:e.image,dangerousHed:e.dangerousHed,dangerousDek:!F&&e.dangerousDek,date:!A&&e.date,rubric:e.rubric,url:e.url,contentType:e.contentType,shouldHideIcon:!1})))),r.createElement(g,{hasHed:te,isPartiallyCurated:B,isTitleFullWidth:E},te&&E&&re(),r.createElement(b,{...ne,hasHed:te,dangerousHed:oe,hasUnderlineHed:k,hideBottomBorders:v,hideRubricItemSummary:T,shouldEnableBundleComponentAnalytics:M,shouldHideDangerousDek:!0,shouldHidePublishDate:A,shouldHoldImageSpace:!1,snowplowEvent:{...ie,total_index:8},items:(B||E)&&O?O:D.slice(4),placement:"right_rail",isPartiallyCurated:B,sectionTitleVariation:z,summaryItemVariation:G||j,recircRiver:H,shouldHideBylines:L,shouldShowStackedRatingsCard:_,trackingNamespace:q?.rightRail,hasRoundedBorder:w,shouldUseDenseMobileVariation:Q&&ae})),r.createElement(f,null))};w.propTypes={className:i.string,curatedSearchHed:i.string,dangerousCategoryTitle:i.string,dangerousDek:i.string,dangerousHed:i.string,hasBackground:i.bool,hasRoundedBorder:i.bool,hasUnderlineHed:i.bool,hideBottomBorders:i.bool,hideRubricItemSummary:i.bool,hideSummaryListDeks:i.bool,hideVerticalBorders:i.bool,isPartiallyCurated:i.bool,isTitleFullWidth:i.bool,items:i.arrayOf(i.shape(s.propTypes)),recircRiver:i.string,rightColumnFeature:i.shape({ctaUrl:i.string,header:i.string,ctaTextLabel:i.string,itemIndex:i.number,hideOnMobile:i.bool}),sectionTitleVariation:i.string,shouldEnableBundleComponentAnalytics:i.bool,shouldHideBylines:i.bool,shouldHideDangerousDek:i.bool,shouldHidePublishDate:i.bool,shouldShowRecipeBadge:i.bool,shouldShowStackedRatingsCard:i.bool,shouldUseDekAsHed:i.bool,sumCollageFourItems:i.object,sumListItems:i.object,summaryItemVariation:l.propTypes.summaryItemVariation,summaryListHed:i.string,summaryListSummaryItemVariation:i.string,summarySectionTitleVariation:i.string,trackingNamespace:i.object,variationName:i.string,variations:i.shape({shouldUseDenseMobileVariation:i.bool})},w.defaultProps={hideBottomBorders:!1,hideRubricItemSummary:!1,hideSummaryListDeks:!1,hideVerticalBorders:!1,isPartiallyCurated:!1,items:[],sectionTitleVariation:"TextLeft",shouldHideBylines:!1,shouldHideDangerousDek:!0,shouldHidePublishDate:!0,shouldShowStackedRatingsCard:!1,shouldUseDekAsHed:!1,summaryItemVariation:"SideBySideThirdsImageRight",summaryListSummaryItemVariation:null,summarySectionTitleVariation:"TextLeft",variations:{shouldUseDenseMobileVariation:!1}},w.displayName="SummaryCollageEight",e.exports=w},84446:(e,t,o)=>{const{asConfiguredComponent:a}=o(12892);e.exports=a(o(15014),"SummaryCollageEight")},55954:(e,t,o)=>{const{default:a,createGlobalStyle:i,css:r}=o(75999),{BREAKPOINTS:n}=o(96472),{applyGridSpacing:l,cssVariablesGrid:s}=o(1123),{cssVariablesCollage:d}=o(89085),{calculateSpacing:m,getColorToken:c,getTypographyStyles:u,minScreen:p,maxScreen:g,minMaxScreen:h}=o(26865),{SectionTitleHed:y}=o(33500),{VersoIssueFeatureMagazineIssueDate:b,VersoIssueFeatureMagazineIssueName:f}=o(72542),C=o(199),S=o(22539),{SummaryCollageFourUnderMainItem:$,SummaryCollageFourSummaryListItem:w,SummaryCollageFourMainItem:k,SummaryCollageFourWrapper:v}=o(99337),{StackedRatingsCardWrapper:T,ImageWrapper:x,ContentWrapper:I,Hed:B}=o(1817),{StoryUnitWrapper:E}=o(63993),{SmartItemDek:D,SmartItemHed:H}=o(88154),N=r`
  ${I} {
    ${({shouldShowStackedRatingsCard:e})=>e&&"padding-left:0"}
  }
`,P=a.div.withConfig({displayName:"SummaryCollageEightTitle"})`
  ${y} {
    ${u("typography.definitions.discovery.subhed-section-collection")}
    ${g(n.md)} {
      justify-self: ${({isTitleFullWidth:e})=>e&&"center"};
    }
  }
`,M=a.div.withConfig({displayName:"SummaryCollageEightTitle"})`
  ${y} {
    ${u("typography.definitions.discovery.subhed-section-collection")}
    margin-bottom: ${m(3)};
  }
`,L=a.section.withConfig({displayName:"SummaryCollageEightGrid"})`
  ${s()}

  display: grid;
  gap: 0 var(--grid-gap);
  grid-template-columns: repeat(4, 1fr);
  ${l("padding")}
  margin: 0 auto;
  max-width: ${m(200)};

  ${p(n.md)} {
    grid-template-columns: repeat(12, 1fr);
  }

  ${p(n.lg)} {
    grid-template-rows: minmax(${m(4)}, auto) repeat(2, 1fr);
  }
  ${({isPartiallyCurated:e})=>e&&`\n    padding-top: ${m(3)};\n  \n    ${p(n.lg)} {\n      padding-top: ${m(4)};\n      grid-template-rows: minmax(${m(5)}, auto) repeat(1, 1fr);\n    }\n\n    ${p(n.xl)} {\n      padding-top: ${m(5)};\n    }\n  `}
  ${d()};

  .summary-item--has-border {
    &:last-child {
      @media (min-width: 0) and (max-width: calc(${n.lg} - 1px)) {
        margin-bottom: 0;
        border-bottom: 0;
      }
    }
  }

  ${({hasBackground:e})=>e&&r`
      background-color: ${c("colors.discovery.body.light.background")};
    `}
`,F=a.div.withConfig({displayName:"SummaryCollageEightTopTitle"})`
  grid-column: 1 / -1;
  margin-top: ${m(6)};
  margin-bottom: ${m(4)};
  border-bottom-color: ${c("colors.discovery.body.white.accent")};
  padding-bottom: ${m(2)};
  ${p(n.lg)} {
    margin-top: ${m(4)};
  }
`,A=a.div.withConfig({displayName:"SummaryCollageEightGridItemTitle"})`
  grid-column: 1 / -1;
  align-self: flex-end;
  order: 2;
  border-bottom: 1px solid
    ${c("colors.discovery.body.white.border")};
  padding-bottom: ${m(1)};

  ${p(n.lg)} {
    grid-column: 10 / span 3;
    grid-row: ${({isTitleFullWidth:e})=>e?"2 / span 2":"1 / span 1"};
    margin-left: calc(var(--border-offset) * -1);
    border-top: none;
    border-bottom: none;
    border-left: ${({isTitleFullWidth:e})=>e?"none;":`1px solid\n      ${c("colors.discovery.body.white.border")};`};
    padding-left: var(--border-offset);
    width: calc(100% + var(--border-offset));
  }
  ${({isPartiallyCurated:e})=>e&&`\n  border-bottom: none;\n  ${h(n.md,`calc(${n.lg} - 1px)`)} {\n    grid-row: 2 / span 1;\n    grid-column: 1 / span 12;\n  }\n`}
`,R=a.div.withConfig({displayName:"SummaryCollageEightGridItemCollageFour"})`
  grid-column: 1 / -1;
  order: 1;

  ${p(n.lg)} {
    grid-column-gap: var(--grid-gap);
    grid-column: 1 / span 9;
    grid-row: ${({isTitleFullWidth:e})=>e?"2 / span 4":"1 / span 3"};
    grid-row-gap: ${m(2)};
  }
  ${({isPartiallyCurated:e})=>e&&`\n  ${h(n.md,`calc(${n.lg} - 1px)`)} {\n    grid-column-gap: var(--grid-gap);\n    grid-column: 1 / span 12;\n    grid-row-gap: ${m(2)};\n    grid-row: 1 / span 1;\n    grid-template-rows: repeat(2, 0.75fr);\n  }\n  `}

  ${({shouldUseDenseMobileVariation:e,theme:t})=>e&&`\n    ${v} {\n      ${g(n.md)} {\n        border-bottom: 1px solid\n          ${c(t,"colors.discovery.body.white.border")};\n      }\n    }\n    ${E} {\n      ${g(n.md)} {\n        border-bottom: 1px solid\n          ${c(t,"colors.discovery.body.white.border")};\n        padding: ${m(2)} 0;\n        ${D} {\n          margin: ${m(2)} 0;\n        }\n        ${H} {\n          margin-bottom: 0.5rem;\n          ${u("typography.definitions.discovery.hed-core-secondary")};\n        }\n      }\n    }\n    }`}
`,_=a.div.withConfig({displayName:"SummaryCollageEightGridItemList"})`
  grid-column: 1 / -1;
  order: ${({hasHed:e})=>e?3:2};
  margin: 0;
  border-top: none;
  padding: 0;

  ${T} {
    display: grid;
    border-top: 1px solid ${c("colors.discovery.body.white.border")};
    ${x} {
      display: grid;
      grid-area: image;
      align-items: center;
    }
    ${I} {
      grid-area: content;
      padding-top: 0;
      padding-bottom: 0;
    }
  }

  ${p(n.lg)} {
    grid-column: 10 / span 3;
    grid-row: ${({hasHed:e})=>e?"2 / span 2":"1 / span 3"};
    margin-left: calc(var(--border-offset) * -1);
    border-left: ${({isTitleFullWidth:e})=>e?"none;":`1px solid\n    ${c("colors.discovery.body.white.border")};`};
    padding-right: 0;
    padding-left: var(--border-offset);
    width: calc(100% + var(--border-offset));
  }

  ${({isPartiallyCurated:e})=>e&&`\n    ${h(n.md,`calc(${n.lg} - 1px)`)} {\n      border-left: none;\n      grid-column: 1 / span 12;\n      grid-row: 3 / span 1;\n    }\n  `}
`,V=r`
  ${k} {
    position: unset;
    margin-bottom: 0;
    border-bottom: none;
    ${({shouldShowStackedRatingsCard:e})=>e&&`padding-bottom: ${m(6)};`}

    ${B} {
      ${({shouldShowStackedRatingsCard:e})=>e&&u("typography.definitions.discovery.hed-feature")}
    }
    ${N}

    ${p(n.lg)} {
      grid-column: 4 / -1;
    }
    ${({isPartiallyCurated:e})=>e&&`\n    ${h(n.md,`calc(${n.lg} - 1px)`)} {\n      grid-column: 4 / -1;\n    }\n    `}
    @media (min-width: 0) and (max-width: calc(${n.lg} - 1px)) {
      padding-bottom: ${m(1)};
    }

    @media (min-width: 0) and (max-width: calc(${n.md} - 1px)) {
      padding-bottom: ${m(2)};
    }

    .summary-item__dek {
      display: block;
    }

    .summary-item__content {
      margin-bottom: 0;
      padding-bottom: 0;
    }

    .summary-item__image-link {
      padding-right: 0;

      @media (min-width: 0) and (max-width: calc(${n.lg} - 1px)) {
        margin-right: -${m(3)};
        margin-left: -${m(3)};
        ${({isPartiallyCurated:e})=>e&&`\n        margin-right: ${m(0)};\n        margin-left: ${m(0)};\n      `}
      }
    }
  }
  ${$} {
    border-bottom: none;
    ${p(n.lg)} {
      grid-column: 4 / -1;
    }

    @media (min-width: 0) and (max-width: calc(${n.lg} - 1px)) {
      display: ${({isTitleFullWidth:e})=>e?"none":"block"};
    }

    .summary-item__dek {
      display: block;
    }

    .summary-item__content {
      ${p(n.lg)} {
        margin-top: ${m(2)};
      }

      @media (min-width: 0) and (max-width: calc(${n.lg} - 1px)) {
        padding: ${m(2)} 0 ${m(4)};
      }
      @media (min-width: 0) and (max-width: calc(${n.lg} - 1px)) {
        padding-bottom: ${m(2)};
      }
      ${({isPartiallyCurated:e})=>e&&"\n        padding-top: none;\n      "}
    }

    .summary-item__content.summary-item__content--no-rubric {
      ${({isPartiallyCurated:e})=>e&&"\n        padding-top: none;\n      "}
    }

    .summary-item__image-link {
      ${p(n.lg)} {
        margin-top: ${m(2)};
      }
    }
    ${({isPartiallyCurated:e,isTitleFullWidth:t})=>(e||t)&&r`
        border-top: none;
      `}
  }

  ${w} {
    .summary-item:last-child {
      @media (min-width: 0) and (max-width: calc(${n.lg} - 1px)) {
        padding-bottom: ${m(1)};
      }
      @media (min-width: 0) and (max-width: calc(${n.md} - 1px)) {
        padding-bottom: ${m(2)};
      }
    }

    .summary-item {
      @media (min-width: 0) and (max-width: calc(${n.lg} - 1px)) {
        border-bottom: 0;
      }
    }

    ${T}:first-child {
      ${({shouldShowStackedRatingsCard:e})=>e&&`\n        border-bottom: 1px solid;\n        padding-bottom:0;\n      margin-bottom: ${m(2)};`}
      border-bottom-color:  ${c("colors.discovery.body.white.border")};
    }

    ${p(n.lg)} {
      grid-column: 1 / span 3;
      grid-row-start: 1;
      margin: 0 calc(var(--border-offset) * -1) 0 0;
      border-right: ${({isTitleFullWidth:e})=>e?"none;":`1px solid\n      ${c("colors.discovery.body.white.border")};`};
      border-left: none;
      padding-right: var(--border-offset);
      padding-left: 0;
    }

    ${({isPartiallyCurated:e})=>e&&`\n   ${p(n.md)} {\n     grid-column: 1 / span 3;\n     grid-row-start: 1;\n     margin: 0 calc(var(--border-offset) * -1) 0 0;\n     border-right: none;\n     border-left: none;\n     padding-right: var(--border-offset);\n     padding-left: 0;\n   }         \n   `}
    @media (min-width: 0) and (max-width: calc(${n.lg} - 1px)) {
      margin-bottom: ${m(2)};
    }

    @media (min-width: 0) and (max-width: calc(${n.lg} - 1px)) {
      margin-bottom: 0;
    }

    .summary-item__hed {
      /* TOFIX: Lots of overrides happening here, this reassigns the default token for .summary-item__hed */
      ${u("typography.definitions.discovery.hed-core-primary")}
    }

    /* If the flag to use StackedRatingsCard is enabled, update the type token of the StackedRatingsCard Hed.*/
    ${B} {
      ${({shouldShowStackedRatingsCard:e})=>e&&u("typography.definitions.discovery.hed-core-secondary")}
    }

    ${N}

    .summary-item__dek {
      display: block;
    }

    .summary-item--has-border {
      margin-bottom: 0;
    }

    .summary-item__content {
      padding-bottom: 0;
    }
  }
`,W=a(C).withConfig({displayName:"SummaryCollageEightSummaryCollageFour"})`
  && {
    grid-template-columns: repeat(4, 1fr);
    padding-top: 0;
    padding-right: 0;
    padding-left: 0;
    height: 100%;

    .summary-item,
    .summary-item--has-border {
      @media (min-width: 0) and (max-width: calc(${n.lg} - 1px)) {
        border-bottom: 0;
      }
    }

    .summary-list--collection-list {
      @media (min-width: 0) and (max-width: calc(${n.lg} - 1px)) {
        border-top: 0;
      }
    }

    ${p(n.lg)} {
      grid-template-columns: repeat(9, 1fr);
      grid-template-rows: minmax(${m(5)}, auto) 1fr;
    }

    ${({isPartiallyCurated:e})=>e&&`\n            ${h(n.md,`calc(${n.lg} - 1px)`)} {\n              grid-template-columns: repeat(9, 1fr);\n              grid-template-rows: minmax(${m(5)}, auto) 1fr;\n            }\n          `}

    &.summary-collage-four {
      ${V}
    }

    ${({shouldUseDenseMobileVariation:e})=>e&&`\n    && {\n      ${g(n.md)} {\n        height: auto;\n        ${$}{\n          display: none;\n        }\n        ${w}{\n          display: none;\n        }\n      }\n    }\n    `}
  }
`,O=a(S.Collection).withConfig({displayName:"SummaryCollageEightSummaryList"})`
  &&& {
    margin: 0;
    border-top: none;
    padding: 0;

    * {
      bottom: auto;
      ${({shouldShowStackedRatingsCard:e})=>!e&&"width: auto;"}
    }

    video {
      width: 100%;
    }

    .summary-list__item {
      grid-template-areas: 'content image';
      grid-template-columns: 1fr 75px;

      padding-top: ${m(2)};
      padding-bottom: ${m(2)};

      &:first-of-type {
        ${p(n.lg)} {
          border-top: 1px solid
            ${c("colors.discovery.body.white.border")};
          padding-top: ${m(2.5)};
        }
        ${({shouldUseDenseMobileVariation:e})=>e&&`\n          ${g(n.md)} {\n            padding-top: 0;\n          }\n        `}
      }

      &:last-of-type {
        ${p(n.lg)} {
          border-bottom: none;
        }
      }

      &.summary-item--has-border {
        margin-bottom: 0;
      }

      &.summary-item--layout-placement-side-by-side {
        grid-column-gap: var(--grid-gap);
      }

      .summary-item__image-link {
        align-self: start;
        max-width: 75px;
        height: auto;
      }

      .summary-item__hed {
        ${u("typography.definitions.discovery.hed-bulletin-primary")}
        margin-bottom: ${m(1)};
      }

      ${B} {
        ${({shouldShowStackedRatingsCard:e})=>e&&u("typography.definitions.discovery.hed-bulletin-primary")}
      }
    }
    ${N}
    ${({shouldUseDenseMobileVariation:e,theme:t})=>e&&`\n      && {\n      .summary-list__items {\n        ${g(n.md)} {\n          display: flex;\n          flex-direction: row;\n          overflow-x: auto;\n          padding: ${m(3)} 0;\n        }\n      }\n      .summary-list__item {\n        ${g(n.md)} {\n          min-width: 75vw;\n          margin: 0;\n          margin-right: ${m(2)};\n          border: none;\n          border-right: 1px solid ${c(t,"colors.discovery.body.white.border")};\n          padding: 0;\n          padding-right: ${m(2)};\n\n          &:last-of-type {\n            margin-right: 0;\n            padding-right: 0;\n            border-right: none;\n          }\n        }\n      }}`}
    ${({isPartiallyCurated:e})=>e&&`\n    .summary-list__item {\n      grid-template-columns: 1fr;\n\n      padding-top: ${m(2)};\n      padding-bottom: ${m(2)};\n\n      .summary-item__content.summary-item__content--no-rubric {\n        padding-top: 0px;\n      }\n\n      &:first-of-type {\n        border-top: none;\n        padding-top: ${m(2.5)};\n        ${h("0px",n.md)} {\n          padding-top: ${m(1)};\n        }\n      }\n\n      &:last-of-type {\n        ${p(n.lg)} {\n          border-bottom: none;\n        }\n      }\n\n      &:nth-child(4) {\n        ${h(n.md,n.lg)} {\n          border-bottom: none;\n        }\n      }\n\n      &.summary-item--has-border {\n        margin-bottom: 0;\n      }\n\n      &.summary-item--layout-placement-side-by-side {\n        grid-column-gap: var(--grid-gap);\n      }\n\n      .summary-item__image-link {\n        ${h("0px",`calc(${n.lg} - 1px)`)}{\n          display: none;\n        }\n        align-self: start;\n        max-width: 75px;\n        height: auto;\n      }\n\n      .summary-item__hed {\n        ${u("typography.definitions.discovery.hed-bulletin-primary")}\n        margin-bottom: ${m(1)};\n      }\n    }\n\n    ${h("768px",`calc(${n.lg} - 1px)`)} {\n      .summary-list__items {\n        display: grid;\n        grid-template-columns: repeat(2, 1fr);\n        column-gap: ${m(2)};\n      }\n    }\n  `}

    ${({isPartiallyCurated:e})=>!e&&`.summary-list__items > div:nth-last-of-type(2) {\n        margin-bottom: ${m(2)};\n        @media (min-width: 0px) and (max-width: calc(${n.lg} - 1px)) {\n          margin-bottom: 0;\n          padding-bottom: 0;\n        }\n    }`}

   ${({shouldShowStackedRatingsCard:e})=>e&&".summary-list__items > div:nth-last-of-type(2) {\n        margin-bottom: 0;\n      }"} 

    .summary-list__item--before-hidden {
      border-bottom: none;
    }

    .summary-item--bundle {
      .summary-item__hed {
        margin-bottom: 0;
      }

      .summary-item__dek {
        margin-top: ${m(.5)};
      }
    }

    ${({hasHed:e})=>!e&&`&& {\n    .summary-list__item {\n      &:first-of-type {\n       ${p(n.lg)} {\n          border-top: none;\n          padding-top: 0;\n        }\n      }\n    }\n      }`}
  }

  img {
    ${({hasRoundedBorder:e})=>e&&`\n      border-radius: ${m(1)};\n    `}
  }
`,U=i`
  .summary-collage-eight-related-row--mobile-only-reorder-to-3 {
    @media (min-width: 0) and (max-width: calc(${n.lg} - 1px)) {
      && {
        order: 2;
        margin-top: ${m(2)};
      }
    }

    ${b} {
      margin-bottom: 0;
    }

    ${f} {
      margin-top: ${m(.5)};
    }
  }
`;e.exports={SummaryCollageEightTitle:P,SummaryCollageEightGrid:L,SummaryCollageEightTopTitle:F,SummaryCollageEightGridItemCollageFour:R,SummaryCollageEightGridItemList:_,SummaryCollageEightGridItemTitle:A,SummaryCollageEightSummaryList:O,SummaryCollageEightSummaryCollageFour:W,SummaryCollageEightRelatedRowMobileOnlyReorderTo3:U,SummaryCollageEightGridItemCollageFourTitle:M}},15014:(e,t,o)=>{const{asVariation:a}=o(81372),i=o(57598);i.DenseMobile=a(i,"DenseMobile",{shouldUseDenseMobileVariation:!0}),e.exports=i},22195:(e,t,o)=>{const a=o(5556),i=o(96540),r=o(74992),n=o(35864),{SummaryCollageTwoColumnWrapper:l,SummaryCollageOneColumnWrapper:s,GridWithMargins:d,SummaryCollageFiftyFiftyTitleWrapper:m,Wrapper:c,StickyColumn:u,FeaturedSummaryItem:p,ShowMoreButtonWrapper:g}=o(42404),{TitleWrapper:h}=o(22482),{useColumnsComponent:y}=o(22394),b=o(36474),{sizes:f}=o(99906),{BaseWrap:C}=o(76955),{componentTracking:S}=o(90090),{useResizeObserver:$}=o(55030),{RESOLUTION_MAP:w}=o(2097),k=o(88456),v=({Ad:e,breakpoint:t,columnItemLimit:o,columnItemType:a,columnSummaryItemVariation:r,customButtonText:f,dangerousHed:v,dangerousDek:T,featuredItemHedTag:x,featuredSummaryItemVariation:I,hasBackground:B,hasBorder:E,hasCollapsedAd:D,hasPadding:H,hasPaddingTop:N,hasFeaturedItemMorePadding:P,hasFetauredItemStickyColumnPadding:M,hasLimitedHeightStickyColumn:L,hasRule:F,hasWrapperPadding:A,hideIssueDate:R,hideRubricItemSummary:_,hideSourceTagName:V,hasShowMoreButtonBottomMargin:W,hasRuleColumnItem:O,items:U,layout:G,mobileColumnItemType:j,mobileColumnSummaryItemVariation:z,mobImageAlignment:q,mosaicPosition:K,hasDekPaddingBottom:J,sectionTitleVariation:Q,shouldHideDekOnMobileView:X,shouldHideItemCount:Y,shouldEnableBundleComponentAnalytics:Z,shouldHidePublishDate:ee,showOneColumnReverse:te,hasShowMoreButton:oe,showMoreBtnStyle:ae,showMoreButtonURL:ie,showMoreButtonVariation:re,stickyPosition:ne,summaryItemStickTopThreshold:le,summaryItemVariation:se,trackingNamespace:de})=>{const[me,ce]=i.useState(w.NONE),[ue,pe]=i.useState(!1),[ge,he]=i.useState(0),ye=i.useRef(null),be=k[re],[fe,Ce]=y(me,ce),Se=i.useCallback((()=>()=>{if(window){const e=window.matchMedia(`(min-width: ${le}px)`);return Boolean(e?.matches)}return!1}),[le]),[$e,we]=i.useState(!1);if($((()=>le&&pe(Se()))),i.useEffect((()=>{le&&pe(Se())}),[le,pe,Se]),i.useEffect((()=>{if(!ye.current)return;const e=ye.current.querySelector(".summary-item__content");if(e){if("function"==typeof ResizeObserver){const t=new ResizeObserver((()=>{he(e?.offsetHeight||0)}));return t.observe(e),()=>{t.disconnect()}}he(e?.offsetHeight||0)}}),[ye]),i.useEffect((()=>{const e=()=>{window.innerWidth<1024?we(!0):we(!1)};return e(),window.addEventListener("resize",e),()=>window.removeEventListener("resize",e)})),!((e=[])=>e.length>=4&&e.length<=7)(U))return null;const ke=n[Q],[ve,...Te]=U,xe=de?.hero||v,Ie=de?.aside||v,Be=S.addDataSectionTitleAttribute(Z,xe,de?.hero?"":0),Ee="one-column"===G?s:l,De="one-column"===G?d:c,He=ue?"two-column":G,Ne=ue?"top":ne,Pe={columnItemLimit:o,columnItemType:a,columnSummaryItemVariation:r,hasRule:O,layout:G,items:Te,shouldEnableBundleComponentAnalytics:Z,trackingNamespace:Ie,breakpoint:t,hasBackground:B,hasCollapsedAd:D,hideIssueDate:R,isLastElement:!0,hasDekPaddingBottom:J,shouldHoldImageSpace:!0,shouldHidePublishDate:ee,hideRubricItemSummary:_,hideSourceTagName:V};return $e&&(Pe.columnItemType=j||a,Pe.columnSummaryItemVariation=z||r,Pe.shouldHideDekOnMobileView=X,Pe.imageAlignment=q,Pe.isLastElement=!1),ve&&x&&(ve.hedTag=x),i.createElement(Ee,{hasBackground:B,hasPaddingTop:N,hasWrapperPadding:A,showOneColumnReverse:te,breakpoint:t},v&&("one-column"===G?i.createElement(m,null,i.createElement(h,{hasPadding:H,as:ke,dangerousHed:v,dangerousDek:T})):i.createElement(h,{hasPadding:H,as:ke,dangerousHed:v,dangerousDek:T})),i.createElement(De,{hasDangerousHed:Boolean(v),layout:He,stickyPosition:Ne,breakpoint:t,isSummaryItemStickTopScreen:ue},i.createElement(u,{ref:ye,layout:He,stickyPosition:Ne,hasPadding:M,hasLimitedHeightStickyColumn:L,isSummaryItemStickTopScreen:ue,summaryItemContentHeight:ge},i.createElement(p,{...ve,className:"summary-collage-fifty-fifty-item-0",hasBorderOnMobileAndTabletOnly:!0,analyticsDataAttribute:Be,featuredSummaryItemVariation:I,hasBorder:E,hasMorePadding:P,hasRule:F,hideIssueDate:R,hideRubricItemSummary:_,hideSourceTagName:V,shouldHideItemCount:Y,shouldHidePublishDate:ee,shouldHoldImageSpace:!0,shouldUseMediumBreakpoint:!0,shouldHandleOverlayForLongHed:!0})),i.createElement(C,null,"one-column"===G?i.createElement(i.Fragment,null,i.createElement(b,{...Pe})):i.createElement(i.Fragment,null,i.createElement(fe,{layout:G,items:Te,shouldEnableBundleComponentAnalytics:Z,trackingNamespace:Ie,variation:se,breakpoint:t,Ad:e,mosaicPosition:K,hasCollapsedAd:D,...Ce})))),oe&&i.createElement(g,{hasShowMoreButtonBottomMargin:W},i.createElement(be,{btnStyle:ae,label:f,ariaLabel:f,href:ie,inputKind:"link"})))};v.propTypes={Ad:a.func,breakpoint:a.oneOf(f),columnItemLimit:a.number,columnItemType:a.string,columnSummaryItemVariation:a.string,customButtonText:a.string,dangerousDek:a.string,dangerousHed:a.string,featuredItemHedTag:a.oneOf(["h2","h3"]),featuredSummaryItemVariation:a.string,hasBackground:a.bool,hasBorder:a.bool,hasCollapsedAd:a.bool,hasDekPaddingBottom:a.bool,hasFeaturedItemMorePadding:a.bool,hasFetauredItemStickyColumnPadding:a.bool,hasLimitedHeightStickyColumn:a.bool,hasPadding:a.bool,hasPaddingTop:a.bool,hasRule:a.bool,hasRuleColumnItem:a.bool,hasShowMoreButton:a.bool,hasShowMoreButtonBottomMargin:a.bool,hasWrapperPadding:a.bool,hideIssueDate:a.bool,hideRubricItemSummary:a.bool,hideSourceTagName:a.bool,items:a.arrayOf(a.shape(r.propTypes)).isRequired,layout:a.oneOf(["one-column","two-column"]),mobileColumnItemType:a.string,mobileColumnSummaryItemVariation:a.string,mobImageAlignment:a.oneOf(["top","default","bottom"]),mosaicPosition:a.object,sectionTitleVariation:a.string,shouldEnableBundleComponentAnalytics:a.bool,shouldHideDekOnMobileView:a.bool,shouldHideItemCount:a.bool,shouldHidePublishDate:a.bool,showMoreBtnStyle:a.oneOf(["filled","outlined","text"]),showMoreButtonURL:a.string,showMoreButtonVariation:a.oneOf(["Primary","Utility","UtilityInverted"]),showOneColumnReverse:a.bool,stickyPosition:a.oneOf(["top","bottom"]),summaryItemStickTopThreshold:a.number,summaryItemVariation:a.string,trackingNamespace:a.object},v.defaultProps={breakpoint:"lg",columnItemLimit:3,columnItemType:"RatingsCard",columnSummaryItemVariation:"SideBySideThirdsImageRight",customButtonText:"See More",featuredSummaryItemVariation:"OverlayCenterLimitedHeight",hasBackground:!1,hasBorder:!1,hasDekPaddingBottom:!0,hasFetauredItemStickyColumnPadding:!1,hasLimitedHeightStickyColumn:!1,hasPaddingTop:!0,hasRule:!1,hasRuleColumnItem:!1,hasShowMoreButton:!1,hasShowMoreButtonBottomMargin:!0,hasWrapperPadding:!0,hideIssueDate:!0,hideRubricItemSummary:!1,layout:"two-column",mobImageAlignment:"default",mosaicPosition:{},sectionTitleVariation:"LineAboveLineBelowTextCenter",shouldEnableBundleComponentAnalytics:!1,shouldHideDekOnMobileView:!1,shouldHideItemCount:!1,shouldHidePublishDate:!0,showMoreBtnStyle:"outlined",showMoreButtonURL:"",showMoreButtonVariation:"Utility",showOneColumnReverse:!1,stickyPosition:"top",summaryItemVariation:"TextBelowDesktopOnlyThirds"},v.displayName="SummaryCollageFiftyFifty",e.exports=v},2097:(e,t)=>{Object.defineProperty(t,"__esModule",{value:!0}),t.RESOLUTION_MAP=void 0,t.RESOLUTION_MAP={LARGE:"large",SMALL:"small",MEDIUM:"medium",X_SMALL:"x-small",X_LARGE:"x-large",NONE:"none"}},22394:(e,t,o)=>{Object.defineProperty(t,"__esModule",{value:!0}),t.useColumnsComponent=void 0;const a=o(96540),{RESOLUTION_MAP:i}=o(2097),r=o(21370),n=o(6272),l={[i.LARGE]:n,[i.MEDIUM]:r,[i.SMALL]:r,[i.X_SMALL]:r,[i.X_LARGE]:n,[i.NONE]:()=>null},s={[i.LARGE]:{isLastElement:!0},[i.MEDIUM]:{isLastElement:!1},[i.SMALL]:{isLastElement:!1},[i.X_SMALL]:{isLastElement:!1},[i.X_LARGE]:{isLastElement:!0},[i.NONE]:{}};t.useColumnsComponent=(e,t)=>{const o=a.useMemo((()=>l[e]),[e]),r=a.useMemo((()=>s[e]),[e]);return a.useEffect((()=>{const e=()=>{window.innerWidth>=1024?t(i.LARGE):window.innerWidth<1024&&window.innerWidth>=768?t(i.MEDIUM):t(i.SMALL)};return e(),window.addEventListener("resize",e),()=>window.removeEventListener("resize",e)}),[t]),[o,r]}},77504:(e,t,o)=>{const{asConfiguredComponent:a}=o(12892),i=o(22195);e.exports=a(i,"SummaryCollageFiftyFifty")},36474:(e,t,o)=>{const a=o(5556),i=o(96540),{Container:r,Column:n,SecondaryColumnWrapper:l,OneColumnWrapper:s}=o(42404),d=o(53743),{componentTracking:m}=o(90090),c=o(74992),u=({breakpoint:e,columnItemLimit:t,columnItemType:o,columnSummaryItemVariation:a,hasRule:u,hideIssueDate:p,items:g,isLastElement:h,hasDekPaddingBottom:y,hideRubricItemSummary:b,hideSourceTagName:f,trackingNamespace:C,shouldEnableBundleComponentAnalytics:S,shouldHideDekOnMobileView:$,shouldHidePublishDate:w,imageAlignment:k})=>{const v=g.slice(0,t),T="SummaryItem"===o?c[a]:d,x={leftColumn:[]};return v.forEach(((e,o)=>{const a=o+2,r=m.addDataSectionTitleAttribute(S,C,o,!1);x.leftColumn.push(i.createElement(s,{key:o,"data-slot":`${o+2}`},i.createElement(T,{...e,analyticsDataAttribute:r,key:`one-column-vertical-element-${o+1}`,className:`summary-collage-fifty-fifty-item-${o+1}`,hasBorder:!(o+1===t),hasRule:u,hideIssueDate:p,position:a,hedTag:"h3",hasDekPaddingBottom:y,shouldHoldImageSpace:!0,shouldHideDekOnMobileView:$,shouldHidePublishDate:w,imageAlignment:k,hideRubricItemSummary:b,hideSourceTagName:f})))})),i.createElement(r,{breakpoint:e,isLastElement:h},i.createElement(l,null,Object.values(x).map(((e,t)=>i.createElement(n,{key:`one-columns-vertical-column-${t+1}`},[...e])))))};u.displayName="OneColumn",u.propTypes={breakpoint:a.string,columnItemLimit:a.number,columnItemType:a.string,columnSummaryItemVariation:a.string,hasDekPaddingBottom:a.bool,hasRule:a.bool,hideIssueDate:a.bool,hideRubricItemSummary:a.bool,hideSourceTagName:a.bool,imageAlignment:a.string,isLastElement:a.bool,items:a.array,shouldEnableBundleComponentAnalytics:a.bool,shouldHideDekOnMobileView:a.bool,shouldHidePublishDate:a.bool,trackingNamespace:a.string,variation:a.string},e.exports=u},21370:(e,t,o)=>{const a=o(58156),i=o(5556),r=o(96540),{PaymentGateway:n}=o(92807),{AdWrapper:l,Container:s,Column:d,SecondaryColumnWrapper:m}=o(42404),{connector:c}=o(57744),u=o(74992),{useOnAdFilled:p}=o(1184),{componentTracking:g}=o(90090),{TwoColumnsWithHorizontalAdMosaicWrapper:h}=o(50904),y=({Ad:e,breakpoint:t,adPosition:o,componentConfig:i,hasCollapsedAd:c,items:y,shouldEnableBundleComponentAnalytics:b,trackingNamespace:f,variation:C,mosaicPosition:S})=>{const{horizontalPosition:$}=S||{},w=u[C],k={leftColumn:[],rightColumn:[]},v={leftColumn:[],rightColumn:[]},[T,,x]=p("mid-content-ad"),[I,,B]=p("moasic-ad"),E=a(i,"SummaryItem.settings.hasBorderOnMobileAndTabletOnly",!1),D=r.createElement(h,{hasMobileOnlyBorder:E,key:`two-columns-vertical-native-ad-${y.length+1}`},r.createElement(l,{isHidden:!I},r.createElement(n,{group:"ads"},r.createElement(e,{position:"mosaic",onFilled:B}))));let H=$;return $>y.length&&(H=y.length),y.forEach(((e,t)=>{const o=g.addDataSectionTitleAttribute(b,f,t);((e,t,o)=>{o%2==0?t.leftColumn.push(e):t.rightColumn.push(e)})(r.createElement(w,{...e,analyticsDataAttribute:o,key:`two-columns-horizontal-element-${t+1}`,className:`summary-collage-fifty-fifty-item-${t+1}`,hedTag:"h3"}),t<4?k:v,t),(e=>{if(e===H-1){const t=e<4?k:v;let o;o=e<4?H%2==0?t.rightColumn:t.leftColumn:H%2==0?t.leftColumn:t.rightColumn,o.push(D)}})(t)})),r.createElement(s,{breakpoint:t},r.createElement(m,null,Object.values(k).map(((e,t)=>r.createElement(d,{key:`two-columns-horizontal-first-column-${t+1}`},[...e])))),r.createElement(l,{isHidden:c??!T},r.createElement(n,{group:"ads"},r.createElement(e,{position:o||"mid-content",onFilled:x,shouldDisplayLabel:!0}))),(N=v,Object.values(N).some((e=>e?.length))&&r.createElement(m,{hasTopSpacing:!0},Object.values(v).map(((e,t)=>r.createElement(d,{key:`two-columns-horizontal-second-column-${t+1}`},[...e]))))));var N};y.displayName="TwoColumnsWithHorizontalAd",y.propTypes={Ad:i.func,adPosition:i.string,breakpoint:i.string,componentConfig:i.object,hasCollapsedAd:i.bool,items:i.array,mosaicPosition:i.object,shouldEnableBundleComponentAnalytics:i.bool,trackingNamespace:i.string,variation:i.string},e.exports=c(y,{keysToPluck:["componentConfig"]})},6272:(e,t,o)=>{const a=o(5556),i=o(96540),{AdWrapper:r,Container:n,Column:l,SecondaryColumnWrapper:s}=o(42404),{PaymentGateway:d}=o(92807),m=o(74992),{useOnAdFilled:c}=o(1184),{componentTracking:u}=o(90090),p=({Ad:e,breakpoint:t,hasCollapsedAd:o,items:a,isLastElement:p,trackingNamespace:g,shouldEnableBundleComponentAnalytics:h,variation:y,mosaicPosition:b})=>{const{verticalPosition:f}=b||{},C=m[y],[S,,$]=c("rail-ad"),[w,,k]=c("moasic-ad"),v={leftColumn:[],rightColumn:[]};let T=f;return f&&f>a.length&&(T=a.length),a.forEach(((t,a)=>{const n=a+2,l=u.addDataSectionTitleAttribute(h,g,a);let s=[];const m=v.leftColumn.length;let c=v.rightColumn.length;var p;n>3&&o&&(c-=1),s=m<=c?v.leftColumn:v.rightColumn,s.push(i.createElement(C,{...t,analyticsDataAttribute:l,key:`two-columns-vertical-element-${a+1}`,className:`summary-collage-fifty-fifty-item-${a+1}`,position:n,hedTag:"h3"})),3===n&&v.rightColumn.push(i.createElement(r,{isHidden:o??!S,key:`two-columns-vertical-rail-ad-${a+1}`},i.createElement(d,{group:"ads"},i.createElement(e,{position:"rail",onFilled:$})))),T&&a===T-1&&s.push((p=a+1,i.createElement(r,{isHidden:o??!w,key:`two-columns-vertical-native-ad-${p}`},i.createElement(d,{group:"ads"},i.createElement(e,{position:"mosaic",onFilled:k})))))})),i.createElement(n,{breakpoint:t,isLastElement:p},i.createElement(s,null,Object.values(v).map(((e,t)=>i.createElement(l,{key:`two-columns-vertical-column-${t+1}`},[...e])))))};p.displayName="TwoColumnsWithVerticalAd",p.propTypes={Ad:a.func,breakpoint:a.string,hasCollapsedAd:a.bool,hasTagLabel:a.bool,isLastElement:a.bool,items:a.array,mosaicPosition:a.object,shouldEnableBundleComponentAnalytics:a.bool,trackingNamespace:a.string,variation:a.string},e.exports=p},50904:(e,t,o)=>{const a=o(75999).default,{calculateSpacing:i}=o(26865),{applyMobileOnlyBorder:r}=o(6528),n=a.div.withConfig({displayName:"TwoColumnsWithHorizontalAdMosaicWrapper"})`
  margin-bottom: ${i(2)};
  ${r}
`;e.exports={TwoColumnsWithHorizontalAdMosaicWrapper:n}},42404:(e,t,o)=>{const a=o(96540),{default:i,css:r}=o(75999),{maxThresholds:n,minThresholds:l}=o(99906),{BREAKPOINTS:s}=o(96472),{maxScreen:d,minScreen:m,calculateSpacing:c,getTypographyStyles:u,getColorToken:p}=o(26865),{applyGridSpacing:g,cssVariablesGrid:h}=o(1123),{GridItem:y}=o(40653),b=o(86659),f=o(74992),C=o(94258),{OverlaySummaryItemHed:S,OverlaySummaryItemResponsiveAsset:$,OverlaySummaryItemWrapper:w}=o(3265),{ContentWrapper:k,SideBySideRatingsCardWrapper:v}=o(78897),{SectionTitleRoot:T}=o(33500),{ClampContent:x}=o(68370),{SummaryItemWrapper:I,SummaryItemContent:B,SummaryItemDek:E}=o(68116),{SummaryItemImageLink:D}=o(14207),{SummaryItemHedBase:H}=o(36211),{ResponsiveImagePicture:N}=o(7228),P=i(b.WithMargins).withConfig({displayName:"SummaryCollageTwoColumnWrapper"})`
  padding: ${c(8)} 0;

  && {
    grid-row-gap: 0;
  }

  > ${y} {
    grid-column: 1/-1;
  }

  .summary-item.summary-item {
    margin-bottom: ${c(2)};
  }

  @media (max-width: ${l.lg}px) {
    .summary-item__content.summary-item__content {
      padding-bottom: 0;
    }
  }
  ${({hasPaddingTop:e})=>e?"":"padding-top: 0"}
`,M=i.div.withConfig({displayName:"OneColumnWrapper"})`
  margin-bottom: ${c(4)};

  @media (min-width: ${l.xl}px) {
    width: 100%;
  }
`,L=i.span.withConfig({displayName:"Title"})`
  margin-bottom: ${c(2)};
`,F=i.div.withConfig({displayName:"StickyColumn"})`
  width: 100%;
  @media (max-width: ${n.lg}px) {
    position: relative;
  }

  ${({stickyPosition:e="top",layout:t="two-column",hasLimitedHeightStickyColumn:o=!1,isSummaryItemStickTopScreen:a=!1})=>"one-column"!==t&&"top"===e&&r`
      @media (min-width: ${l.xl}px) {
        display: flex;
        position: sticky;
        max-height: 100vh;
        @media (max-height: 850px) {
          ${o&&"max-height: 100%;"}
        }
        margin-bottom: auto;
        top: ${a?c(8):0};
      }
    `}

  ${({layout:e=""})=>"one-column"!==e&&`\n    @media (max-width: ${n.lg}px) {\n      width: 100vw;\n      left: 50%;\n      right: 50%;\n      margin-left: -50vw;\n      margin-right: -50vw;\n    }\n  `}

  ${({layout:e="",hasPadding:t})=>"two-column"===e&&t&&`\n    @media (max-width: ${n.lg}px) {\n      padding-left: ${c(3)};\n      padding-right: ${c(3)};\n    }\n  `}

  ${w} {
    width: 100%;
  }
  ${I} {
    width: 100%;
  }
  ${$} {
    height: auto;
  }

  ${({isSummaryItemStickTopScreen:e,summaryItemContentHeight:t})=>e&&r`
      ${D} {
        margin-right: auto;
        margin-left: auto;
        width: fit-content;
        ${N} {
          img {
            object-fit: contain;
            max-height: calc(
              100vh - ${c(8)} - ${t}px -
                ${c(2)}
            );
          }
        }
      }
      ${B} {
        padding-top: ${c(4)};
        ${H} {
          margin-bottom: ${c(1)};
        }
      }
    `}
`,A=i.div.withConfig({displayName:"SummaryCollageOneColumnWrapper"})`
  ${({hasWrapperPadding:e})=>e?`\n      padding: ${c(4)} 0;\n\n      ${m(s.md)} {\n        padding: ${c(8)} 0;\n      }\n    `:"padding: 0;"}

  ${({hasBackground:e})=>e&&r`
      background-color: ${p("colors.discovery.body.light.background")};
    `}

  ${({showOneColumnReverse:e,breakpoint:t})=>e&&r`
      padding: 0;
      ${T} {
        border-top: 1px solid
          ${p("colors.discovery.body.white.accent")};
        border-bottom: 1px solid
          ${p("colors.discovery.body.white.accent")};
      }
      ${v} {
        flex-direction: row-reverse;
      }
      ${k} {
        flex-grow: 1;
        padding-right: ${c(4)};
        padding-left: 0;
        ${x} {
          -webkit-line-clamp: unset;
        }
      }

      ${M} {
        margin-bottom: ${c(2)};
        border-bottom: 1px solid
          ${p("colors.discovery.body.white.border")};
        padding-bottom: ${c(2)};

        &:last-child {
          border-bottom: 0;
        }
        ${d(`${n[t]}px`)} {
          margin-top: ${c(1)};
        }
      }

      ${F} {
        ${I} {
          ${d(`${n[t]}px`)} {
            border-bottom: 1px solid
              ${p("colors.discovery.body.white.border")};
            padding-bottom: ${c(3)};
          }
        }
      }

      ${I} {
        ${B} {
          padding-bottom: 0;
        }

        ${d(`${n[t]}px`)} {
          border: none;
          padding-bottom: 0;

          ${E} {
            text-align: left;
          }
        }
      }

      ${L} {
        border-top-color: ${p("colors.discovery.body.white.accent")};
        border-bottom-color: ${p("colors.discovery.body.white.accent")};
        ${d(`${n.lg}px`)} {
          margin-bottom: ${c(3)};
        }
      }
    `}
`,R=i(b.EvenAny).withConfig({displayName:"Wrapper"})`
  && {
    grid-auto-flow: row;

    @media (min-width: ${l.xl}px) {
      grid-auto-flow: column;
      grid-template-columns: minmax(0, 1fr) 50%;
    }
  }
`,_=i(b.WithMargins).withConfig({displayName:"GridWithMargins"})`
  grid-column: 1/-1;

  ${({stickyPosition:e,layout:t,isSummaryItemStickTopScreen:o})=>"one-column"===t&&"bottom"===e&&r`
      @media (min-width: ${l.xl}px) and (orientation: portrait) {
        & > div:nth-child(1) {
          display: flex;
          position: sticky;
          top: 0;
          margin-bottom: auto;
        }
      }
      @media (min-width: ${l.xl}px) and (orientation: landscape) {
        & > div:nth-child(1) {
          display: flex;
          position: sticky;
          @media (max-height: 1099px) {
            bottom: 0;
            margin-top: auto;
          }
          @media (min-height: 1100px) {
            top: ${o?c(8):0};
            margin-bottom: auto;
          }
        }
      }
    `}

  ${({hasDangerousHed:e})=>e&&"&& {\n      margin-top: var(--grid-gap);\n    }\n  "};

  ${({breakpoint:e})=>`&&& {\n      grid-auto-flow: row;\n  \n      @media (max-width: ${n[e]}px) {\n        grid-template-columns: 1fr;\n      }\n  \n      @media (min-width: ${n[e]+1}px) {\n        grid-auto-flow: column;\n        grid-template-columns: minmax(0, 1fr) 50%;\n      }\n    }\n  `}
`,V=i.div.withConfig({displayName:"SummaryCollageFiftyFiftyTitleWrapper"})`
  ${h()}
  margin: 0 auto;
  ${g("padding")}
  max-width: ${s.xxl};
`,W=i(b.EvenAny).withConfig({displayName:"SecondaryColumnWrapper"})`
  width: 100%;

  && {
    ${({hasTopSpacing:e})=>e&&`\n      margin-top: ${c(4)};\n  `}
  }

  > ${y} {
    grid-gap: ${c(2)};
    grid-auto-flow: row;
  }

  @media (min-width: ${l.lg}px) {
    width: 80%;
  }

  @media (min-width: ${l.xl}px) {
    width: 100%;
  }
`,O=i.div.withConfig({displayName:"Column"})`
  margin-bottom: auto;
`,U=i(O).withConfig({displayName:"Container"})`
  display: none;

  ${({isLastElement:e,breakpoint:t})=>!e&&`\n    @media (max-width: ${n[t]}px) {\n      display: block;\n    }\n\n    @media (max-width: ${n.md}px) {\n      ${W} {\n        row-gap: 0;\n      }\n    }\n  `}

  ${({isLastElement:e,breakpoint:t})=>e&&`\n    @media (min-width: ${n[t]+1}px) {\n      display: block;\n    }\n  `}
`,G=i.div.withConfig({displayName:"AdWrapper"})`
  max-width: 100%;

  @media (min-width: ${l.xl}px) {
    margin-bottom: ${c(5)};
  }

  ${({isHidden:e})=>e&&"\n    height: 0;\n    padding: 0;\n    margin: 0;\n    visibility: hidden;\n  "}
`;O.displayName="Column";const j=i((({featuredSummaryItemVariation:e,contentType:t,...o})=>{const i={recipe:C,review:f[e],article:f[e],gallery:f[e]}[t]||f[e];return a.createElement(i,{...o,contentType:t})})).withConfig({displayName:"FeaturedSummaryItem"})`
  ${S} {
    ${u("typography.definitions.discovery.hed-break-out")}
  }

  ${({hasMorePadding:e})=>e&&`\n  @media (min-width: ${s.lg}) {\n    padding: 0 ${c(5)};\n  }\n\n  @media (min-width: ${s.xl}) {\n    padding: 0 ${c(10)};\n  }\n  \n  @media (min-width: ${s.xxl}) {\n    padding: 0 ${c(15)};\n  }\n  `};
`,z=i.div.withConfig({displayName:"ShowMoreButtonWrapper"})`
  display: grid;
  max-width: fit-content;
  place-items: center;
  ${({hasShowMoreButtonBottomMargin:e})=>(e=>{const t=e?8:0;return`\n    margin: ${c(4)} auto ${c(t)};\n    @media (min-width: ${s.lg}) {\n      margin: ${c(3)} auto ${c(t)};\n    }\n  `})(e)}
`;e.exports={SummaryCollageTwoColumnWrapper:P,SummaryCollageOneColumnWrapper:A,Wrapper:R,GridWithMargins:_,SummaryCollageFiftyFiftyTitleWrapper:V,Title:L,StickyColumn:F,SecondaryColumnWrapper:W,OneColumnWrapper:M,Column:O,Container:U,AdWrapper:G,FeaturedSummaryItem:j,ShowMoreButtonWrapper:z}},23310:(e,t,o)=>{const a=o(32485),i=o(5556),r=o(96540),{useEffect:n,useState:l}=o(96540),s=o(7350),{componentTracking:d}=o(90090),m=o(35864),c=o(74992),u=o(73730),p=o(42361),{trackComponent:g}=o(92716),{SummaryCollageFiveBGWrapper:h,SummaryCollageFiveFooterWrapper:y,SummaryCollageFiveSectionTitle:b,SummaryCollageFiveItem:f,SummaryCollageFiveWrapper:C}=o(71053),{asConfiguredComponent:S}=o(12892),$=o(68712),w=o(75989),k=({className:e,dangerousDek:t,dangerousHed:o,featuredFooter:i,hasBylineBeforeDek:S,hideRubricItemSummary:k,hideVerticalBorders:v,hasLightBackground:T,hasMinimalSummaryItem:x,hasSectionTitleDekColor:I,hasTopPadding:B,items:E,recircRiver:D,sectionTitleVariation:H,shouldAlignDekAtBottom:N,shouldHideBylines:P,shouldHideMetadataSecondary:M,shouldMakePrimaryCardSticky:L,shouldEnableBundleComponentAnalytics:F,shouldShowDek:A,shouldShowStackedRatingsCard:R,shouldTitleHasTopSpacing:_,shouldUseFeaturedFooter:V,shouldUseAlternativeStyle:W,summaryItemRubricVariation:O,summaryItemVariation:U,trackingNamespace:G,variations:j,variationName:z})=>{const[q,K]=l(0),J=()=>{const e=document.querySelector(".site-navigation");let t=0;e&&({offsetHeight:t}=e),K(t/8)};if(n((()=>{g("SummaryCollageFive",z)}),[z]),n((()=>{if(L){const e=s(J,150);return window.addEventListener("scroll",e),()=>{window.removeEventListener("scroll",e)}}})),E.length<5)return null;const{shouldDisplayItemsBelow:Q,shouldShowSubHed:X,shouldEnableDenseMobile:Y}=j||{},Z=x?{shouldHideBylines:!0,hideRubricItemSummary:!0,shouldHidePublishDate:!0,shouldHideMetadataSecondary:!0,shouldHideIcon:!0,shouldHideDangerousDek:!0,hasUnderlineHed:!1,hasTighterVerticalSpacing:!0}:{},ee=m[H]||m,te=E.slice(0,5),oe=o;let ae=0,ie={};return R&&(ie={hasIcon:!0,hasRoundedBorder:!1,hasRubric:!0,maxDekLines:0,maxHedLines:0}),r.createElement(h,{hasLightBackground:T},r.createElement(C,{className:a("summary-collage-five",e),dangerousHed:o,hasMinimalSummaryItem:x,hasTopPadding:B,hideVerticalBorders:v,shouldDisplayItemsBelow:Q,shouldUseAlternativeStyle:W,shouldHideBottomMargin:!0},r.createElement(b,{as:ee,dangerousHed:o,hedTag:"h2",className:"summary-collage-five__title",dangerousSubHed:X&&t?t:void 0,dangerousDek:A&&t?t:void 0,hasSectionTitleDekColor:I,hasTopSpacing:_,shouldUseAlternativeStyle:W}),te.filter((e=>e.image)).map(((e,t)=>{const o=c[Q?0===t?"SideBySideTwoThirdsImageLeft":"SideBySideThirdsImageRightHedOnly":U],a=R?$:o,i=d.addDataSectionTitleAttribute(F,0===t?G?.center:G?.aside,t>0?ae++:void 0),n=Z?.shouldHidePublishDate;return r.createElement(f,{as:(!Y||0===t)&&a,...e,...ie,DangerousHedProp:oe,key:t,hasMinimalSummaryItem:x,isSticky:L&&0===t,analyticsDataAttribute:i,hasBylineBeforeDek:S,headerHeight:q,hedTag:"h3",hideRubricItemSummary:k,shouldDisplayItemsBelow:Q,summaryItemPosition:t+1,recircRiver:D,rubricVariation:O,shouldEnableDenseMobile:Y,index:t,shouldAlignDekAtBottom:N,shouldHideBylines:P,shouldHideMetadataSecondary:M,shouldUseAlternativeStyle:W,...Z},Y&&t>0&&r.createElement(w,{key:t,contributors:!P&&e.contributors,image:e.image,dangerousHed:e.dangerousHed,dangerousDek:e.dangerousDek,date:n&&e.date,rubric:e.rubric,url:e.url,rubricVariation:"DiscoveryItem",contentType:e.contentType,shouldHideIcon:Z?.shouldHideIcon,variationsProp:o?.variationsProp}))})),V&&i&&i.link&&i.label&&r.createElement(y,null,r.createElement(u.Utility,{btnStyle:"text",href:i.link,inputKind:"link",label:i.label,ButtonIcon:p,hasEnableIcon:!0}))))};k.propTypes={className:i.string,dangerousDek:i.string,dangerousHed:i.string,featuredFooter:i.shape({link:i.string,label:i.string}),hasBylineBeforeDek:i.bool,hasLightBackground:i.bool,hasMinimalSummaryItem:i.bool,hasSectionTitleDekColor:i.bool,hasTopPadding:i.bool,hideRubricItemSummary:i.bool,hideVerticalBorders:i.bool,items:i.arrayOf(i.shape(c.propTypes)).isRequired,recircRiver:i.string,sectionTitleVariation:i.string,shouldAlignDekAtBottom:i.bool,shouldEnableBundleComponentAnalytics:i.bool,shouldHideBylines:i.bool,shouldHideMetadataSecondary:i.bool,shouldMakePrimaryCardSticky:i.bool,shouldShowDek:i.bool,shouldShowStackedRatingsCard:i.bool,shouldTitleHasTopSpacing:i.bool,shouldUseAlternativeStyle:i.bool,shouldUseFeaturedFooter:i.bool,summaryItemRubricVariation:i.string,summaryItemVariation:i.string,trackingNamespace:i.object,variationName:i.string,variations:i.shape({shouldDisplayItemsBelow:i.bool,shouldShowSubHed:i.bool,shouldEnableDenseMobile:i.bool})},k.defaultProps={dangerousDek:"",hasBylineBeforeDek:!1,hasLightBackground:!1,hasMinimalSummaryItem:!1,hasSectionTitleDekColor:!1,hasTopPadding:!1,hideRubricItemSummary:!1,hideVerticalBorders:!1,sectionTitleVariation:"LineAboveLineBelowTextCenter",shouldAlignDekAtBottom:!1,shouldHideBylines:!1,shouldHideMetadataSecondary:!1,shouldMakePrimaryCardSticky:!1,shouldShowDek:!1,shouldShowStackedRatingsCard:!1,shouldUseAlternativeStyle:!1,summaryItemVariation:"TextBelowLeft",variations:{shouldDisplayItemsBelow:!1,shouldShowSubHed:!1,shouldEnableDenseMobile:!1}},k.displayName="SummaryCollageFive",e.exports=S(k,"SummaryCollageFive")},7939:(e,t,o)=>{e.exports=o(75397)},71053:(e,t,o)=>{const{default:a,css:i}=o(75999),{calculateSpacing:r,getColorToken:n,getTypographyStyles:l,getLinkStyles:s,minMaxScreen:d,minScreen:m,maxScreen:c}=o(26865),{minThresholds:u,maxThresholds:p}=o(99906),{cssVariablesCollage:g,universalGridCore:h}=o(89085),{BREAKPOINTS:y}=o(96472),{ButtonIconWrapper:b,ButtonLabel:f}=o(18974),{cssVariablesGrid:C,applyGridSpacing:S}=o(1123),{ResponsiveClipWrapper:$}=o(91783),{SpanWrapper:w}=o(18117),{ResponsiveImageContainer:k}=o(7228),{RubricWrapper:v}=o(6613),{ContentWrapper:T,StackedRatingsCardWrapper:x}=o(1817),{applyGridMixin:I}=o(6528),{SummaryItemHedBase:B}=o(36211),{SummaryItemWrapper:E,SummaryItemStickyWrapper:D}=o(68116),{SmartItemRubric:H,SmartItemDek:N,SmartItemHed:P}=o(88154),{StoryUnitWrapper:M}=o(63993),{SmartItemAssetContainer:L}=o(78465),F=a.div.withConfig({displayName:"SummaryCollageFiveFooterWrapper"})`
  display: flex;
  grid-column: 1 / -1;
  align-items: center;
  justify-content: flex-end;

  a {
    ${({theme:e})=>s(e,"colors.consumption.lead.standard.link")};
    ${b} {
      padding-left: ${r(.3)};

      .icon-arrow {
        transform: scale(0.6);
        width: 18px;
      }
    }
  }
  ${f} {
    ${({theme:e})=>l(e,"typography.definitions.foundation.link-secondary")};
  }
`,A=a.span.withConfig({displayName:"SummaryCollageFiveSectionTitle"})`
  grid-column: 1/-1;
  grid-row: 1;
  ${({shouldUseAlternativeStyle:e})=>e?`margin-bottom: ${r(0)};`:` margin-bottom: ${r(2)};\n    @media (min-width: ${y.md}) {\n      margin-bottom: ${r(1)};\n    }\n    @media (min-width: ${y.lg}) {\n      margin-bottom: ${r(0)};\n    }`}
`,R=`\n  &&& {\n    ${m(y.md)} {\n      padding-right: ${r(3)};\n      padding-left: ${r(3)};\n\n      .summary-item__content.summary-item__content--minimal {\n        padding-top: ${r(4)};\n      }\n\n      .summary-item__image {\n        padding-right: ${r(2)};\n        padding-left: ${r(2)};\n      }\n    }\n\n    @media (min-width: ${u.md+1}px) {\n      padding-right: ${r(1)};\n      padding-left: ${r(1)};\n\n      .summary-item__image {\n        padding: 0;\n      }\n    }\n\n    ${m(y.lg)} {\n      padding-right: ${r(3)};\n      padding-left: ${r(3)};\n\n      .summary-item__image {\n        padding: 0;\n      }\n    }\n  }\n`,_=i`
  .summary-item__hed {
    ${m(y.md)} {
      ${l("typography.definitions.discovery.hed-core-secondary")};
    }
  }
`,V=i`
  && {
    border-top: 1px solid ${n("colors.discovery.body.white.border")};
    padding-top: ${r(4)};
  }
`,W=i`
  .summary-item__hed {
    margin-bottom: 0.5rem;
  }
  ${d(0,`${p.md}px`)} {
    &&& {
      grid-column: 1 / span 12;
      grid-row: auto;
      grid-template-areas: 'content content content image';
      grid-template-columns: repeat(4, 1fr);

      &.summary-item--has-border-sides {
        && {
          border-right-style: none;
        }
      }
    }
    margin: 0;
    border-bottom: 1px solid
      ${n("colors.discovery.body.white.divider")};
    ${({shouldUseAlternativeStyle:e})=>e?"":"padding: 0 0 16px 0;"}
  }
`,O=i`
  &&& {
    grid-column: 1 / -1;
    grid-row: 2 / span 1;
    margin-right: 0;
    margin-left: 0;
    border-right: none;
    border-bottom: 1px solid
      ${n("colors.discovery.body.white.divider")};
    border-left: none;
    padding-right: 0;
    padding-bottom: 24px;
    padding-left: 0;
  }

  ${d(0,`${p.md}px`)} {
    padding-bottom: 16px;
  }

  ${m(y.md)} {
    margin-top: -8px;
  }

  &&& {
    .summary-item__hed {
      ${l("typography.definitions.discovery.hed-break-out")};
    }
  }

  .summary-item__dek {
    ${l("typography.definitions.discovery.description-core")};

    ${d(y.lg,`${p.xl}px`)} {
      max-height: 5rem;
      overflow: scroll;
      text-align: left;
      text-overflow: ellipsis;
    }
  }

  .summary-item__content {
    .rubric.summary-item__rubric {
      margin-bottom: 16px;
      ${d(y.md,`${p.lg}px`)} {
        margin-bottom: ${r(1)};
      }
    }
  }

  ${d(y.md,`${p.lg}px`)} {
    &.summary-item--layout-proportions-66-33.summary-item--layout-position-image-left {
      ${`\n  ${C()}\n    \n  display: grid;\n  grid-column-gap: ${r(2)};\n  grid-template-areas: 'image content';\n  grid-template-columns: repeat(2, 1fr);\n  align-items: center;\n\n  &.summary-item--layout-position-image-right {\n    grid-template-areas: 'content image';\n  }\n\n  &.summary-item--videodekposition {\n    ${m(`${p.md}px`)} {\n      border-bottom: 0;\n    }\n\n    .summary-item__image-link {\n      max-width: 100%;\n    }\n  }\n\n  &.summary-item--videodekposition:first-of-type {\n    ${c(y.md)} {\n      display: block;\n    }\n  }\n\n  .summary-item__asset-container--align-top {\n    align-self: start;\n  }\n\n  .summary-item__asset-container {\n    grid-area: image;\n  }\n\n  .summary-item__content {\n    grid-area: content;\n    padding-top: 0;\n  }\n\n  &.summary-item--videodekposition:first-of-type\n    > .summary-item__content--margintop {\n    padding-top: 0;\n    ${m(y.md)} {\n      margin-top: calculate-spacing(2);\n    }\n  }\n`};
      grid-template-columns: 1fr;
      align-items: start;

      .summary-item__asset-container,
      .summary-item__content {
        grid-column: 1 / -1;
        grid-row: auto;
      }

      .summary-item__asset-container {
        padding-bottom: 24px;
      }

      .summary-item__content.summary-item__content--bottom-dek {
        .summary-item__byline-date-icon--pre-dek {
          margin: 8px 0 14px 0;
        }
      }
    }
  }

  ${d(0,`${p.md}px`)} {
    &&& {
      grid-column: 1 / span 12;
      grid-row: auto;
      border-bottom: 1px solid
        ${n("colors.discovery.body.white.divider")};

      &.summary-item--has-border-sides {
        border-right-style: none;
      }
    }
    margin: 0;
    padding: 0 0 10px 0;

    &.summary-item--layout-proportions-66-33.summary-item--layout-position-image-left {
      ${I()}
      grid-template-columns: 1fr;
      align-items: start;

      .summary-item__asset-container,
      .summary-item__content {
        grid-column: 1 / -1;
        grid-row: auto;

        .rubric {
          &.summary-item__rubric {
            margin-bottom: 8px;
          }
        }
      }

      .summary-item__asset-container {
        padding-bottom: 16px;
      }
    }
  }
`,U=i`
  && {
    grid-column: 1 / 4;
    grid-row: 3 / span 1;
    padding-right: 16px;
  }

  &.summary-item--has-border-sides {
    border-right: none;
  }

  ${W}

  ${d(y.md,`${p.lg}px`)} {
    &&& {
      grid-column: 1 / 7;
      grid-row: 3 / span 1;
      border-bottom: 1px solid
        ${n("colors.discovery.body.white.divider")};
      padding-right: 12px;
    }

    padding-bottom: 24px;

    &.summary-item--has-border-sides {
      && {
        border-right-style: none;
      }
    }

    &::after {
      position: absolute;
      top: 0%;
      right: 0;
      border-right: 1px solid
        ${n("colors.discovery.body.white.divider")};
      height: 80%;
      content: '';
    }
  }
  ${d("1025px",`calc(${y.xl} - 1px)`)} {
    .summary-item__content--bottom-dek {
      margin-right: ${r(-4)};
      width: 100%;
    }
  }
`,G=i`
  &&& {
    grid-column: 4 / 7;
  }
  margin-left: calc(-1 * var(--grid-gap));
  padding-right: 16px;
  padding-left: 16px;

  ${d(y.md,`${p.lg}px`)} {
    &.summary-item--has-border-sides {
      && {
        border-right-style: none;
      }
    }

    &&& {
      grid-column: 7 / -1;
      grid-row: 3 / span 1;
      border-bottom: 1px solid
        ${n("colors.discovery.body.white.divider")};
      padding-right: 0;
      padding-left: 12px;
    }
    padding-bottom: 16px;
  }

  ${W}
  ${d("1025px",`calc(${y.xl} - 1px)`)} {
    .summary-item__content--bottom-dek {
      margin-right: ${r(-2)};
    }
  }
`,j=i`
  && {
    grid-column: 7 / 10;
    grid-row: 3 / span 1;
    padding-right: 16px;
  }
  margin-left: -16px;
  ${d(y.md,`${p.lg}px`)} {
    &&& {
      grid-column: 1 / 7;
      grid-row: 4 / span 1;
      margin-left: 0;
      padding-right: 12px;
      padding-bottom: 0;
    }
  }
  ${d(0,`${p.md}px`)} {
    margin-left: 0;
  }

  ${W}
  ${d("1025px",`calc(${y.xl} - 1px)`)} {
    .summary-item__content--bottom-dek {
      margin-right: ${r(-2)};
    }
  }
`,z=i`
  && {
    grid-column: 10 / -1;
    padding-left: 16px;
  }
  margin-left: calc(-1 * var(--grid-gap));

  ${d(y.md,`${p.lg}px`)} {
    grid-row: 4 / span 1;
    padding-bottom: 0;

    && {
      grid-column: 7/-1;
    }
    padding-left: 12px;
  }

  ${d(0,`${p.md}px`)} {
    &&& {
      border-bottom: none;
    }
  }
  ${d("1025px",`calc(${y.xl} - 1px)`)} {
    .summary-item__content--bottom-dek {
      margin-right: ${r(-1)};
    }
  }
  ${W}
  &.summary-item--has-border-sides {
    && {
      border-right-style: none;
    }
  }
`,q=a.div.withConfig({displayName:"SummaryCollageFiveItem"})`
  grid-column: 1 / -1; //1

  .summary-item__image,
  ${k} {
    width: 100%;
  }

  ${$} {
    margin-bottom: 0;
  }

  ${({shouldEnableDenseMobile:e})=>e&&`\n      .aspect-ratio--overlay-container {\n        ${c(y.md)} {\n          top: auto;\n          height: fit-content;\n        }\n      }\n    `}

  /* Remove bottom border from all devices except mobile */
  && {
    ${m(y.md)} {
      border-bottom: none;
    }
  }

  && ${H} {
    ${c(y.md)} {
      color: ${n("colors.consumption.lead.standard.context-signature")};
    }
  }

  && ${N} {
    ${c(y.md)} {
      margin: ${r(2)} 0;
    }
  }

  && ${P} {
    ${c(y.md)} {
      margin-bottom: 0.5rem;
      ${l("typography.definitions.discovery.hed-core-secondary")};

      &::after {
        display: block;
        margin-top: ${r(1)};
        margin-bottom: ${r(2)};
        width: 5rem;
        content: '';
      }
    }
  }

  &&& ${M} {
    ${c(y.md)} {
      border-bottom: 1px solid
        ${n("colors.discovery.body.white.border")};
      padding: ${r(2)} 0;
    }
    ${m(y.md)} {
      display: flex;
      flex-direction: column;
      text-align: center;
      gap: 1rem;
    }
  }

  &&& ${L} {
    order: -2;
  }

  ${({shouldDisplayItemsBelow:e,summaryItemPosition:t})=>e&&i`
      &.summary-item--layout-placement-side-by-side {
        align-items: start;
      }

      &.summary-item--layout-position-image-right.summary-item--layout-proportions-33-66 {
        .summary-item__content {
          &.summary-item__content--no-rubric {
            padding-top: 0;
          }
        }
      }

      &.summary-item {
        ${$} {
          margin-bottom: 0;
        }
      }
      ${(e=>{switch(e){case 1:return O;case 2:return U;case 3:return G;case 4:return j;case 5:return z;default:return""}})(t)};
    `}

  /* 1. css-grid: spans 6 columns starting 3 columns in (desktop/tablet)
     2. css-grid: spans 2 rows starting from the first row (desktop/tablet)
     3. override featured summary-item typography token for this composition */
  ${({DangerousHedProp:e,hasMinimalSummaryItem:t,shouldDisplayItemsBelow:o,summaryItemPosition:a})=>{switch(a){case 1:return i`
          ${(e=>i`
  ${m(y.md)} {
    grid-column: 4 / span 6;
    margin-right: calc(var(--border-offset) * -1);
    margin-left: calc(var(--border-offset) * -1);
    border-right: 1px solid
      ${n("colors.discovery.body.white.border")};
    border-left: 1px solid
      ${n("colors.discovery.body.white.border")};
    padding-right: var(--border-offset);
    padding-left: var(--border-offset);

    &.summary-item--card {
      margin-right: 0;
      margin-left: 0;
      border: 0;
      padding: 0;
    }
  }

  &.summary-item:not(.summary-item--card) {
    .summary-item__content {
      padding-bottom: 0;
    }
  }

  .summary-item__content.summary-item__content--bottom-dek {
    position: relative;
    height: 100%;

    .summary-item__metadata-secondary-without-mobile-margin {
      margin-bottom: ${r(4)};
    }

    .summary-item__byline-date-icon--pre-dek {
      margin: 8px 0 14px 0;
    }
  }

  ${w}.summary-item__image {
    ${d(0,y.md)} {
      width: auto;
    }
  }

  ${e&&R}

  .summary-item__hed {
    ${l("typography.definitions.discovery.hed-break-out")};

    ${m(y.md)} {
      ${l("typography.definitions.discovery.hed-feature")};
    }
  }

  .summary-item__dek {
    @media (max-width: ${y.md}) {
      ${l("typography.definitions.discovery.description-feature")};
    }
  }

  &.summary-item--card {
    ${d(0,y.md)} {
      margin-right: ${r(-3)};
      margin-left: ${r(-3)};
    }

    .summary-item__content {
      ${m(y.lg)} {
        padding-top: ${r(4)};
      }
    }
  }

  &.summary-item {
    ${m(y.md)} {
      margin-bottom: 0;
    }
  }
`)(t)};
          ${e?"grid-row: 2 / span 2;":"grid-row: 1 / span 2;"}
        `;case 2:return i`
          ${_}
          ${m(y.md)} {
            position: relative; /* 2 */
            grid-column: 1 / span 3; /* 1 */
            grid-row: 2; /* 1 */
            ${!e&&"grid-row: 1;"}
            &.summary-item--card {
              margin-bottom: 0;
            }
          }
          ${t&&V}
        `;case 3:return i`
          ${_}
          &.summary-item {
            ${m(y.md)} {
              margin-bottom: 0;
            }
          }
          ${m(y.md)} {
            grid-column: 1 / span 3;
          }
        `;case 4:return i`
          ${_}
          ${m(y.md)} {
            position: relative; /* 2 */
            grid-column: 10 / span 3; /* 1 */
            grid-row: 2; /* 1 */
            ${!e&&"grid-row: 1;"}
            &.summary-item--card {
              margin-bottom: 0;
            }
          }
          ${t&&V}
        `;case 5:return i`
          ${_}
          &.summary-item {
            ${m(y.md)} {
              margin-bottom: 0;
            }
          }
          ${m(y.md)} {
            grid-column: 10 / span 3; /* 1 */
          }
          ${d(0,y.md)} {
            && {
              margin-bottom: 0;
              padding-bottom: 0;
            }
          }
        `;default:return""}}}

  ${({headerHeight:e})=>e&&`\n    ${D} {\n      top: ${r(e)};\n    }\n  `}
`,K=`\n&& {\n  .summary-item__rubric {\n    margin-bottom: ${r(2)};\n  }\n\n  .summary-item__hed {\n    margin-bottom: ${r(2)};\n  }\n\n  .summary-item--card {\n    .summary-item__content {\n      padding-top: ${r(2)};\n    }\n  }\n\n\n  ${m(y.lg)} {\n    .summary-item__rubric {\n      margin-bottom: ${r(2)};\n    }\n\n    .summary-item__hed {\n      margin-bottom: ${r(2)};\n\n      &.summary-item__hed--no-margin-bottom {\n        margin-bottom: 0;\n      }\n    }\n  }\n}\n`,J=`\n  ${m(y.lg)} {\n        .summary-item__dek {\n          margin-bottom: ${r(1)};\n        }\n\n        .summary-item__metadata-primary {\n          margin-bottom: ${r(1)};\n        }\n\n        .summary-item__metadata-secondary {\n          margin-bottom: ${r(2)};\n        }\n      }\n  }\n`,Q=a("div").withConfig({displayName:"SummaryCollageFiveWrapper"})`
  ${g()};
  ${h()};
  ${S("padding")};

  ${d(0,y.md)} {
    ${A} {
      grid-column: 1 / span 12;
    }
  }

  ${()=>`\n  ${x} {\n    ${T} {\n      padding: ${r(2)} 0 0;\n    }\n\n    ${v} {\n      margin-bottom: ${r(1)};\n    }\n  }\n`};

  ${({hasTopPadding:e})=>e&&`padding-top: ${r(4)}`};

  ${d(0,`${p.md}px`)} {
    &&& {
      column-gap: 0;
    }
  }
  ${({shouldUseAlternativeStyle:e})=>e?`padding-bottom: ${r(5)};\n\n    ${m(y.lg)} {\n      row-gap: ${r(3)};\n    }\n  \n    ${d(`${p.md}px`,`${p.lg}px`)} {\n      row-gap: ${r(2)};\n    }\n  \n    ${c(y.md)} {\n      grid-gap: 0;\n    } `:` ${m(y.md)} {\n      padding-bottom: ${r(5)};`}

  ${({hasMinimalSummaryItem:e})=>e&&` ${m(y.lg)} {\n      padding-bottom: ${r(2)};\n    }`}

  ${({hideVerticalBorders:e})=>e&&" .summary-item {\n      margin-right: 0;\n      margin-left: 0;\n      border-right: 0;\n      border-left: 0;\n      padding: 0;\n    }"}

    ${({dangerousHed:e})=>e?` ${q}:not(:nth-child(2)) {\n            ${J}\n      };`:`${K}{\n          ${q}:not(:first-child) {\n              ${J}\n          }\n        };`}
        
    ${({shouldUseAlternativeStyle:e})=>e?`${B} {\n            margin: ${r(2)} 0;\n          }\n          ${E} {\n            padding-bottom: ${r(2)};\n            ${c(y.md)} {\n              padding: ${r(2)} 0;\n            }\n          }\n        \n      & > div[data-section-title='summary collage 5/hero'] {\n            ${c(y.md)} {\n              margin-top: ${r(3)};\n            }\n        \n            ${d(`${p.md}px`,`${p.lg}px`)} {\n              margin-top: ${r(1)};\n            }\n        \n            ${m(y.lg)} {\n              margin-top: 0;\n            }\n          }`:""}
`,X=a.div.withConfig({displayName:"SummaryCollageFiveBGWrapper"})`
  ${({hasLightBackground:e,theme:t})=>e&&`\n      background: ${n(t,"colors.discovery.body.light.background")};\n    `}
`;e.exports={SummaryCollageFiveBGWrapper:X,SummaryCollageFiveFooterWrapper:F,SummaryCollageFiveSectionTitle:A,SummaryCollageFiveItem:q,SummaryCollageFiveWrapper:Q}},75397:(e,t,o)=>{const{asVariation:a}=o(81372),i=o(23310);i.RowsWithDekAndItemsBelow=a(i,"RowsWithDekAndItemsBelow",{shouldDisplayItemsBelow:!0,shouldShowSubHed:!0},{}),i.DenseMobile=a(i,"DenseMobile",{shouldEnableDenseMobile:!0},{}),e.exports=i},41034:(e,t,o)=>{const a=o(32485),i=o(5556),r=o(96540),{useEffect:n,useState:l}=o(96540),s=o(88055),d=o(7350),m=o(22539),c=o(74992),{componentTracking:u}=o(90090),{trackComponent:p}=o(92716),{SummaryCollageFourUnderMainItem:g,SummaryCollageMainItemBadge:h,SummaryCollageFourMainItem:y,SummaryCollageFourSummaryListItem:b,SummaryCollageFourSubMainItem:f,SummaryCollageFourSubMainItem2:C,SummaryCollageFourWrapper:S}=o(99337),$=o(68712),w=({className:e,dangerousHed:t,shouldEnableSubItems:o,hasBordersForFirstAndLastItem:i,hasRoundedBorder:w,hasTitleBorder:k,hasUnderHeroItem:v,hideBottomBorders:T,hideRubricItemSummary:x,hideLastFewSummaryImages:I,hideSummaryListDeks:B,hideSummaryMainItemDeks:E,hideVerticalBorders:D,isMainSummaryItemSticky:H,items:N,placement:P,recircRiver:M,shouldEnableBundleComponentAnalytics:L,shouldHideBylines:F,shouldHidePublishDate:A,shouldShowRecipeBadge:R,shouldUseHedCoreSecondaryToken:_,sectionTitleVariation:V,shouldShowStackedRatingsCard:W,snowplowEvent:O,summaryItemVariation:U,trackingNamespace:G,hasCoverCollage:j,underHeroItemVariation:z,isTitleFullWidth:q})=>{r.useEffect((()=>{p("SummaryCollageFour")}),[]);const[K,J]=l(0),Q=()=>{let e=document.querySelector(".site-navigation").offsetHeight;e/=8,J(e)};n((()=>{if(H){const e=d(Q,150);return window.addEventListener("scroll",e),()=>{window.removeEventListener("scroll",e)}}}));const X=s(N),Y=I?X.map(((e,t)=>(t>1&&e.image&&!j&&(e.image=null),j&&0===t&&(e.rubricVariation="Inverted",e.shouldHideEventDate=!1,e.metadataPrimary=""),e))):X,Z="recipe"===Y[0].contentType,ee=v?3:void 0,te=u.addDataSectionTitleAttribute(L,G?.hero||t),oe=u.addDataSectionTitleAttribute(L,G?.under||t),ae=j?c.OverlayCenter:c[U];let ie={};return W&&(ie={hasRubric:!0,ratingMethod:"starRating",sectionTitle:t}),r.createElement(S,{className:a("summary-collage-four",e,{"summary-collage--without-vertical-borders":D}),hasTitleBorder:k,hasCoverCollage:j},r.createElement(y,{...Y[0],hasCoverCollage:j,as:W?$:ae,analyticsDataAttribute:te,className:"summary-collage-four__main-item",headerHeight:K,hideRubricItemSummary:x,isMainSummaryItemSticky:H,recircRiver:M,shouldHideBylines:F,shouldHideDangerousDek:E,shouldHidePublishDate:A,hasBordersForFirstAndLastItem:i,snowplowEvent:{...O,total_index:8},placement:"hero",...ie,hasRoundedBorder:w,isTitleFullWidth:q}),R&&Z&&r.createElement(h,{award:{badgeUrl:"/verso/static/epicurious/assets/icons/featuredRecipeBadge.svg"},hasStaticPositionedAward:!0}),!o&&r.createElement(b,{className:"summary-collage-four__summary-list-item",hasUnderHeroItem:v,hasBordersForFirstAndLastItem:i,hideBottomBorders:T,hideVerticalBorders:D,as:m.Collection,dangerousHed:t,shouldEnableBundleComponentAnalytics:L,sectionTitle:t,placement:P,snowplowEvent:O,shouldHideDangerousDek:B,items:Y.slice(1,ee),sectionTitleVariation:V,summaryItemVariation:U,shouldHideBylines:F,shouldHidePublishDate:A,trackingNamespace:G?.aside,recircRiver:M,hasCoverCollage:j,hasRoundedBorder:w,shouldUseHedCoreSecondaryToken:_,shouldShowStackedRatingsCard:W}),o&&r.createElement(r.Fragment,null,r.createElement(f,{...Y[1],hasCoverCollage:j,as:W?$:ae,analyticsDataAttribute:te,hideRubricItemSummary:x,recircRiver:M,snowplowEvent:{...O,total_index:8},shouldHideBylines:F,shouldHideDangerousDek:E,shouldHidePublishDate:A,...ie}),r.createElement(C,{...Y[2],hasCoverCollage:j,as:W?$:ae,analyticsDataAttribute:te,hideRubricItemSummary:x,recircRiver:M,shouldHideBylines:F,shouldHideDangerousDek:E,shouldHidePublishDate:A,...ie})),v&&r.createElement(g,{...Y[3],hasCoverCollage:j,as:W?$:c[z],analyticsDataAttribute:oe,className:"summary-collage-four__under-main-item",hideRubricItemSummary:x,recircRiver:M,shouldHideBylines:F,shouldHideDangerousDek:E,shouldHidePublishDate:A,...ie}))};w.propTypes={className:i.string,dangerousHed:i.string,hasBordersForFirstAndLastItem:i.bool,hasCoverCollage:i.bool,hasRoundedBorder:i.bool,hasTitleBorder:i.bool,hasUnderHeroItem:i.bool,hideBottomBorders:i.bool,hideLastFewSummaryImages:i.bool,hideRubricItemSummary:i.bool,hideSummaryListDeks:i.bool,hideSummaryMainItemDeks:i.bool,hideVerticalBorders:i.bool,isMainSummaryItemSticky:i.bool,isTitleFullWidth:i.bool,items:i.arrayOf(i.shape(c.propTypes)).isRequired,placement:i.string,recircRiver:i.string,sectionTitleVariation:i.string,shouldEnableBundleComponentAnalytics:i.bool,shouldEnableSubItems:i.bool,shouldHideBylines:i.bool,shouldHidePublishDate:i.bool,shouldShowRecipeBadge:i.bool,shouldShowStackedRatingsCard:i.bool,shouldUseHedCoreSecondaryToken:i.bool,snowplowEvent:i.object,summaryItemVariation:i.string,trackingNamespace:i.object,underHeroItemVariation:i.string},w.defaultProps={hasBordersForFirstAndLastItem:!1,hasTitleBorder:!0,hasUnderHeroItem:!1,hideBottomBorders:!1,hideLastFewSummaryImages:!0,hideRubricItemSummary:!1,hideSummaryListDeks:!0,hideSummaryMainItemDeks:!1,hideVerticalBorders:!1,isMainSummaryItemSticky:!1,sectionTitleVariation:"TextLeft",shouldEnableSubItems:!1,shouldHideBylines:!1,shouldHidePublishDate:!0,shouldShowStackedRatingsCard:!1,shouldUseHedCoreSecondaryToken:!1,summaryItemVariation:"TextBelowLeft",underHeroItemVariation:"TextBelowLeft"},e.exports=w},199:(e,t,o)=>{const{asConfiguredComponent:a}=o(12892),i=o(41034);i.displayName="SummaryCollageFour",e.exports=a(i,"SummaryCollageFour")},99337:(e,t,o)=>{const{css:a,default:i}=o(75999),{calculateSpacing:r,getColorToken:n,minScreen:l,minMaxScreen:s,getTypographyStyles:d,getColorStyles:m}=o(26865),{applyGridSpacing:c}=o(1123),{cssVariablesCollage:u,universalGridCore:p}=o(89085),{SectionTitleHed:g}=o(33500),{SummaryListTitle:h}=o(63637),y=o(71501),{BadgeImage:b}=o(34447),{BREAKPOINTS:f}=o(96472),{OverlaySummaryItemHed:C,OverlaySummaryItemDate:S,OverlaySummaryItemContent:$}=o(3265),{SummaryItemContent:w}=o(68116),k=i.div.withConfig({displayName:"SummaryCollageFourMainItem"})`
  && {
    grid-column: 1 / -1;
    ${({isTitleFullWidth:e})=>e&&a`
        grid-row: 1 / span 3;
      `};
    margin-bottom: ${r(5)};
    border-bottom: 0;
    ${({hasCoverCollage:e})=>e&&`\n      height: ${r(90)};\n      margin-bottom: ${r(4)};\n      .rubric{\n        background-color: transparent;\n        padding: unset;\n      }\n      ${l(f.md)} {\n        margin-bottom: ${r(6)};\n      }\n    `};

    ${C} {
      ${({theme:e})=>d(e,"typography.definitions.discovery.hed-feature")};
      ${({theme:e})=>m(e,"color","colors.discovery.body.black.heading")};
      margin-top: ${r(.5)};
      margin-bottom: 0;
    }

    ${S} {
      margin-top: ${r(.75)};
    }

    ${$} {
      padding: 0 0 ${r(9)} 0;
    }

    img {
      object-fit: cover;
      object-position: top;
      ${({hasRoundedBorder:e})=>e&&"\n      border-radius:10px;\n    "}
    }

    ${l(f.lg)} {
      grid-column: ${({hasCoverCollage:e})=>e?"1 / span 12":"1 / span 8"};
      padding-right: 0;

      .summary-item__image-link,
      .summary-item__inline-video,
      .summary-item__content {
        padding-right: 0;
      }
    }

    ${({isMainSummaryItemSticky:e})=>e&&`\n      ${l(f.lg)} {\n        position: sticky;\n        margin-bottom: auto;\n      }\n    `};

    ${({headerHeight:e})=>e&&`\n      ${l(f.lg)} {\n        top: ${r(e)};\n      }\n    `};

    ${({hasBordersForFirstAndLastItem:e})=>e&&a`
        border-bottom: 1px solid
          ${n("colors.discovery.body.white.border")};
        ${l(f.sm)} {
          ${w} {
            margin-bottom: ${r(2)};
            padding-bottom: ${r(0)};
          }
          margin-bottom: ${r(2)};
          padding-bottom: ${r(0)};
        }
        ${l(f.md)} {
          ${w} {
            margin-bottom: ${r(2)};
            padding-bottom: ${r(0)};
          }
          margin-bottom: ${r(1)};
        }
        ${l(f.lg)} {
          ${w} {
            padding-bottom: ${r(0)};
          }
          margin-bottom: auto;
        }
      `}
  }

  .summary-item__hed {
    ${d("typography.definitions.discovery.hed-break-out")};

    ${l(f.md)} {
      ${d("typography.definitions.discovery.hed-feature")};
    }
  }

  .summary-item__dek {
    ${d("typography.definitions.discovery.description-feature")};
  }
`,v=i(k).withConfig({displayName:"SummaryCollageFourSubMainItem"})``,T=i(y).withConfig({displayName:"SummaryCollageMainItemBadge"})`
  grid-column: 1 / 2;
  grid-row: 1 / 2;
  z-index: 1;
  margin-top: ${r(2)};
  margin-left: ${r(1)};
  width: 100%;
  ${l(f.lg)} {
    grid-column: 4 / 5;
    grid-row: 1 / 2;
  }
  ${b} {
    @media (max-width: ${f.md}) {
      width: 72px;
      height: 100%;
    }
  }
`,x=i(k).withConfig({displayName:"SummaryCollageFourSubMainItem2"})``,I=i.div.withConfig({displayName:"SummaryCollageFourSummaryListItem"})`
  && {
    grid-column: 1 / -1;
    margin: ${({hasCoverCollage:e})=>e?"0 auto":"0"};
    border-top: unset;
    padding: 0;

    .summary-item {
      margin: 0 0 ${r(2)};
      ${({hasCoverCollage:e})=>!e&&a`
          padding: ${r(2)} 0;
        `}
      ${({hideBottomBorders:e})=>!e&&a`
          border-bottom: 1px solid
            ${n("colors.discovery.body.white.border")};
        `}
        ${l(f.lg)} {
        position: relative;
        margin-bottom: 0;
        overflow: hidden;
      }

      &:first-child {
        padding-top: 0;
      }

      &:last-child {
        border-bottom: none;

        ${s(0,f.md)} {
          margin-bottom: 0;
          padding-bottom: 0;
        }

        ${s(0,f.lg)} {
          &::after {
            display: none;
          }
        }
      }

      .summary-item__hed {
        ${({shouldUseHedCoreSecondaryToken:e})=>d(e?"typography.definitions.discovery.hed-core-secondary":"typography.definitions.discovery.hed-bulletin-primary")}
      }

      ${({hasCoverCollage:e})=>!e&&"\n        .summary-item__hed-link {\n          &::after {\n            display: none;\n          }\n        }  \n      "}

      .summary-item__metadata-primary,
      .summary-item__metadata-secondary {
        display: none;
      }
    }
  }

  ${({hasCoverCollage:e})=>!e&&`\n      && {\n        ${l(f.lg)} {\n          grid-column: 9 / -1;\n          margin-left: calc(var(--border-offset) * -1);\n          border-left: 1px solid\n            ${n("colors.discovery.body.white.border")};\n          padding-left: var(--border-offset);\n          width: calc(100% + var(--border-offset));\n        }\n      `}
  ${({hasCoverCollage:e})=>e&&`\n        &&{\n          ${c("padding")}\n          border-top: unset;\n          .summary-item {\n            margin: unset;\n            ${s(0,f.md)} {\n              margin-bottom: ${r(4)};\n              padding-bottom: ${r(2)};\n            }\n            &:last-child {\n              border-bottom: unset;\n              padding-bottom: ${r(5)};\n              ${l(f.md)} {\n                padding-bottom: ${r(2)};\n              }\n            }\n          }\n          ${l(f.md)} {\n              .summary-list__items{\n                display: grid;\n                grid-template-columns: repeat(12,1fr);\n                column-gap: var(--grid-gap);\n                row-gap: var(--grid-gap);\n        \n                .summary-list__item {\n                  &:nth-of-type(1){\n                    grid-column:1 / span 4;\n                  }\n                  &:nth-of-type(2){\n                    grid-column:5 / span 4;\n                  }\n                  &:nth-of-type(3){\n                    grid-column:9 / span 4;\n                  }\n                }\n              }\n            }\n          }  \n        }\n    `}

  ${({hideVerticalBorders:e})=>e&&"&&& {\n      border-left: 0;\n      padding-left: 0;\n      }"}

  ${({hasUnderHeroItem:e})=>e&&"grid-row-end: span 2;"}

  ${({hasBordersForFirstAndLastItem:e})=>e&&a`
      .summary-item:last-child {
        border-bottom: 1px solid
          ${n("colors.discovery.body.white.border")};
        ${l(f.sm)} {
          ${w} {
            padding-bottom: ${r(0)};
          }
          margin-bottom: ${r(0)};
          padding-bottom: ${r(2)};
        }
        ${l(f.md)} {
          ${w} {
            margin-bottom: ${r(2)};
            padding-bottom: ${r(0)};
          }
          padding-bottom: ${r(0)};
        }
        ${l(f.lg)} {
          margin-bottom: ${r(0)};
        }
      }
    `}
    img {
    ${({hasRoundedBorder:e})=>e&&"\n        border-radius:10px;\n      "}
  }
`,B=i.div.withConfig({displayName:"SummaryCollageFourUnderMainItem"})`
  grid-column: 1 / -1;

  ${l(f.lg)} {
    grid-column: ${({hasCoverCollage:e})=>e?"1 / span 12":"1 / span 8"};
    border-top: 1px solid ${n("colors.discovery.body.white.border")};
    border-bottom: none;
  }

  .summary-item__asset-container {
    ${l(f.lg)} {
      margin-top: ${r(1)};
    }
  }
`,E=i.div.withConfig({displayName:"SummaryCollageFourWrapper"})`
  ${p()}
  ${u()}
  ${({hasCoverCollage:e})=>!e&&c("padding")}

  ${({hasCoverCollage:e})=>e&&"\n    display: unset;\n    row-gap:unset;\n  "}

  ${h} {
    margin-bottom: 0;
  }

  ${g} {
    padding-left: 0;
  }

  ${({hasTitleBorder:e})=>e&&a`
      ${h} {
        border-top: 1px solid
          ${n("colors.discovery.body.white.divider")};
        border-bottom: 1px solid
          ${n("colors.discovery.body.white.border")};
      }
    `}
`;e.exports={SummaryCollageFourMainItem:k,SummaryCollageMainItemBadge:T,SummaryCollageFourSubMainItem:v,SummaryCollageFourSubMainItem2:x,SummaryCollageFourSummaryListItem:I,SummaryCollageFourUnderMainItem:B,SummaryCollageFourWrapper:E}},69646:(e,t,o)=>{const a=o(32485),i=o(5556),r=o(96540),{useState:n,useEffect:l}=o(96540),s=o(35864),d=o(22539),m=o(74992),c=o(28433),{PaymentGateway:u}=o(92807),{SummaryCollageNineTitle:p,SummaryCollageNineTitleWrapper:g,SummaryCollageNineSummaryCollageFour:h,SummaryCollageNineSummaryList:y,SummaryCollageNineGrid:b,SummaryCollageNineGridItemList:f,SummaryCollageNineGridItemListButtonWrapper:C,SummaryCollageNineAdRailContainer:S,SummaryCollageNineAdRail:$,SummaryCollageNineSummaryCarousel:w,SummaryCollageNineSummaryListItems:k}=o(92365),v=o(99906),{trackComponent:T}=o(92716),x=o(88456),I=({className:e,curatedSearchHed:t,dangerousDek:o,dangerousHed:i,shouldEnableChannelFeatures:m,featuredDangerousHed:I,featuredFooter:B,hasUnderlineHed:E,hideBottomBorders:D,hideRubricItemSummary:H,hideVerticalBorders:N,hideBottomBordersforMainFour:P,listItemsLimit:M,isCenterAlignedWithTopDividerOnly:L,items:F,primarySummaryItemVariation:A,rightColumnFeature:R,recircRiver:_,sectionTitleVariation:V,shouldUseFeaturedTitleAndFooter:W,shouldEnableBundleComponentAnalytics:O,shouldHideBylines:U,shouldHideBylinesInSummaryList:G,shouldHideDangerousDek:j,shouldHideDangerousDekInFeaturedItems:z,shouldHideDangerousDekInSummaryList:q,shouldLimitListItemsOnMobile:K,shouldUseDekAsHed:J,showTopBorderInSummaryTitle:Q,summaryListSummaryItemVariation:X,summaryListHed:Y,summaryItemVariation:Z,summarySectionTitleVariation:ee,trackingNamespace:te,showSummaryCarousel:oe})=>{const[ae,ie]=r.useState(!0);r.useEffect((()=>{T("SummaryCollageNine")}),[]);const re=s[V],ne=J?o:W&&I||i,le=j?"":o,se=Y||t,de=!!ne,[me,ce]=n(5);let ue={};return R&&(ue={hasFeatured:!0,summaryItemFeatured:R}),l((()=>{K&&window.innerWidth<v.minThresholds.xl&&ce(M)}),[M,K]),r.createElement(b,{className:a("summary-collage-nine",{"summary-collage--without-vertical-borders":N},e),enableChannelFeatures:m},ne&&r.createElement(g,{showTopBorderInSummaryTitle:Q,enableChannelFeatures:m},r.createElement(p,{as:re,dangerousHed:ne,dangerousDek:le,enableChannelFeatures:m})),r.createElement(h,{shouldEnableBundleComponentAnalytics:O,items:F.slice(0,4),hasBorder:!D,hideBottomBorders:P,hasUnderHeroItem:!0,hideLastFewSummaryImages:!1,hideSummaryListDeks:z,hideSummaryMainItemDeks:z,hideVerticalBorders:N,recircRiver:_,enableChannelFeatures:m,shouldHideBylines:U,summaryItemVariation:A,trackingNamespace:te?.main,underHeroItemVariation:Z,shouldEnableSubItems:m}),m&&r.createElement(r.Fragment,null,r.createElement(k,{hideVerticalBorders:!0,as:d.Collection,shouldEnableBundleComponentAnalytics:O,hasSectionTitlePrimary:!1,shouldHideDangerousDek:!0,items:F.slice(0,4),summaryItemVariation:"TextBelowLeft",shouldHideBylines:U,shouldHidePublishDate:!0,trackingNamespace:te?.aside,recircRiver:_,hasUnderlineHed:!1,rubricVariation:"DiscoveryItem"}),oe&&r.createElement(w,{items:F.slice(4,4+me),summaryItemVariation:"SideBySideDenseNoAsset",shouldEnableChannelFeatures:m,shouldShowViewAllButton:!1,shouldHideBylines:!0,shouldHideDangerousDek:!0,shouldHidePublishDate:!0,hasCarouselControls:!1,shouldHideCarouselFooter:!0,isSummaryHeadingSecondary:!0,shouldShowAllContentWhenDense:!0,hasModerateSpacing:!1})),r.createElement(f,{hasHed:de,isCenterAlignedWithTopDividerOnly:L,enableChannelFeatures:m,showSummaryCarousel:oe},r.createElement(y,{...ue,displayHed:ne,dangerousHed:se,enableChannelFeatures:m,footerWithLink:W?B:{},hasUnderlineHed:E,hideBottomBorders:D,hideRubricItemSummary:H,shouldEnableBundleComponentAnalytics:O,shouldHideDangerousDek:q,shouldHidePublishDate:!0,shouldHoldImageSpace:!1,items:F.slice(4,4+me),sectionTitleVariation:ee,summaryItemVariation:X||Z,recircRiver:_,shouldHideBylines:U||G,trackingNamespace:te?.rightRail}),r.createElement(C,null,K&&r.createElement(x.Primary,{className:"button--show-list",onClickHandler:()=>{ce(ae?5:M),ie(!ae)},label:ae?"Show More":"Show Less",inputKind:"button"}))),m&&r.createElement(S,{className:"grid-layout__aside"},r.createElement(c,null,r.createElement(u,{group:"ads"},r.createElement($,{position:"rail"})))))};I.propTypes={className:i.string,curatedSearchHed:i.string,dangerousDek:i.string,dangerousHed:i.string,featuredDangerousHed:i.string,featuredFooter:i.shape({link:i.string,label:i.string}),hasUnderlineHed:i.bool,hideBottomBorders:i.bool,hideBottomBordersforMainFour:i.bool,hideRubricItemSummary:i.bool,hideVerticalBorders:i.bool,isCenterAlignedWithTopDividerOnly:i.bool,items:i.arrayOf(i.shape(m.propTypes)),listItemsLimit:i.number,primarySummaryItemVariation:d.propTypes.summaryItemVariation,recircRiver:i.string,rightColumnFeature:i.shape({ctaUrl:i.string,header:i.string,ctaTextLabel:i.string,itemIndex:i.number,hideOnMobile:i.bool}),sectionTitleVariation:i.string,shouldEnableBundleComponentAnalytics:i.bool,shouldEnableChannelFeatures:i.bool,shouldHideBylines:i.bool,shouldHideBylinesInSummaryList:i.bool,shouldHideDangerousDek:i.bool,shouldHideDangerousDekInFeaturedItems:i.bool,shouldHideDangerousDekInSummaryList:i.bool,shouldLimitListItemsOnMobile:i.bool,shouldUseDekAsHed:i.bool,shouldUseFeaturedTitleAndFooter:i.bool,showSummaryCarousel:i.bool,showTopBorderInSummaryTitle:i.bool,summaryItemVariation:d.propTypes.summaryItemVariation,summaryListHed:i.string,summaryListSummaryItemVariation:i.string,summarySectionTitleVariation:i.string,trackingNamespace:i.object},I.defaultProps={hideBottomBorders:!1,hideRubricItemSummary:!1,hideVerticalBorders:!1,items:[],listItemsLimit:5,primarySummaryItemVariation:"TextBelowLeft",sectionTitleVariation:"TextLeft",shouldEnableChannelFeatures:!1,shouldHideBylines:!1,shouldHideDangerousDek:!0,shouldHideDangerousDekInFeaturedItems:!1,shouldHideDangerousDekInSummaryList:!0,shouldLimitListItemsOnMobile:!1,shouldUseDekAsHed:!1,shouldUseFeaturedTitleAndFooter:!1,showSummaryCarousel:!0,showTopBorderInSummaryTitle:!1,summaryItemVariation:"SideBySideThirdsImageRight",summaryListSummaryItemVariation:null,summarySectionTitleVariation:"TextLeft"},I.displayName="SummaryCollageNine",e.exports=I},74563:(e,t,o)=>{const{asConfiguredComponent:a}=o(12892),i=o(69646);i.displayName="SummaryCollageNine",e.exports=a(i,"SummaryCollageNine")},92365:(e,t,o)=>{const{css:a,default:i}=o(75999),{BREAKPOINTS:r}=o(96472),{calculateSpacing:n,getColorToken:l,getTypographyStyles:s,minScreen:d,maxScreen:m,minMaxScreen:c}=o(26865),{applyGridSpacing:u,cssVariablesGrid:p}=o(1123),{cssVariablesCollage:g}=o(89085),{GridWrapper:h,GridItem:y}=o(40653),{SectionTitleHed:b,SectionTitleDek:f}=o(33500),C=o(199),S=o(22539),$=o(43709),{SummaryCollageFourUnderMainItem:w,SummaryCollageFourSummaryListItem:k,SummaryCollageFourMainItem:v,SummaryCollageFourSubMainItem:T,SummaryCollageFourSubMainItem2:x}=o(99337),{SummaryItemFeaturedWrapper:I,FeaturedTitle:B,FeaturedLink:E}=o(56503),{SummaryItemDek:D,SummaryItemHedLink:H,SummaryItemWrapper:N,SummaryItemContent:P,SummaryItemAssetContainer:M}=o(68116),{SummaryItemHedBase:L}=o(36211),{RubricWrapper:F}=o(6613),A=o(19607),R=i.div.withConfig({displayName:"SummaryCollageNineTitle"})`
  ${b} {
    ${s("typography.definitions.discovery.subhed-section-collection")}
  }
  ${({enableChannelFeatures:e})=>e&&`\n  ${f} {\n    margin-bottom: ${n(2)};\n  }\n  `}
`,_=i.div.withConfig({displayName:"SummaryCollageNineTitleWrapper"})`
  grid-column: 1 / -1;
  align-self: flex-end;
  order: 2;

  border-bottom: 1px solid
    ${l("colors.discovery.body.white.border")};
  padding-bottom: ${n(1)};

  ${d(r.lg)} {
    grid-column: 10 / span 3;
    grid-row: 1 / span 1;
    margin-left: calc(var(--border-offset) * -1);
    border-top: none;
    border-bottom: none;
    border-left: 1px solid
      ${l("colors.discovery.body.white.border")};
    padding-left: var(--border-offset);
    width: calc(100% + var(--border-offset));
  }

  ${({showTopBorderInSummaryTitle:e})=>{e&&a`
        border-top: 1px solid
          ${l("colors.discovery.body.white.border")};

        ${d(r.lg)} {
          position: relative;

          &::before {
            position: absolute;
            top: 0;
            left: var(--border-offset);
            background-color: ${l("colors.discovery.body.white.border")};
            width: calc(100% - var(--border-offset));
            height: 1px;
            content: '';
          }
        }
      `}}
`,V=i(C).withConfig({displayName:"SummaryCollageNineSummaryCollageFour"})`
  grid-column: 1 / -1;
  ${({enableChannelFeatures:e})=>e&&`\n  @media (min-width: 0) and (max-width: calc(${r.lg} - 1px)) {\n    display: none;\n  }`};

  &&& {
    grid-template-columns: repeat(4, 1fr);
    order: 1;
    padding-top: 0;
    padding-right: 0;
    padding-left: 0;

    .summary-item,
    .summary-item--has-border {
      @media (min-width: 0) and (max-width: calc(${r.lg} - 1px)) {
        border-bottom: 0;
      }
    }

    .summary-list--collection-list {
      @media (min-width: 0) and (max-width: calc(${r.lg} - 1px)) {
        border-top: 0;
      }
    }

    ${({enableChannelFeatures:e,theme:t})=>e&&`\n      ${H} {\n        &::after {\ndisplay: none;\n        }\n      }\n        ${d(r.lg)} {\n          grid-row: 2;\n        }\n        ${v} {\n          ${d(r.lg)} {\n            grid-column: 4 / span 3;\n            grid-row: 1;\n          }\n          @media (min-width: 0) and (max-width: calc(${r.lg} - 1px)) {\n            grid-column: 5 / span 4;\n            grid-row: 1;\n          }\n          @media (min-width: ${r.md}) and (max-width: calc(${r.lg} - 1px)) {\n            border-bottom: 1px solid ${l(t,"colors.discovery.body.white.border")};\n          }\n        }\n        ${T} {\n          ${d(r.lg)} {\n            grid-column: 1 / span 3;\n            grid-row: 1;\n          }\n          @media (min-width: 0) and (max-width: calc(${r.lg} - 1px)) {\n            grid-column: 1 / span 4;\n            grid-row: 1;\n          }\n          @media (min-width: ${r.md}) and (max-width: calc(${r.lg} - 1px)) {\n            border-bottom: 1px solid ${l(t,"colors.discovery.body.white.border")};\n          }\n        }\n        ${x} {\n          ${d(r.lg)} {\n            grid-column: 1 / span 3;\n            grid-row: 2;\n          }\n          @media (min-width: 0) and (max-width: calc(${r.lg} - 1px)) {\n            grid-column: 1 / span 4;\n            grid-row: 2;\n          }\n          @media (min-width: ${r.md}) and (max-width: calc(${r.lg} - 1px)) {\n            border-bottom: 1px solid ${l(t,"colors.discovery.body.white.border")};\n          }\n        }\n        ${w} {  \n          ${d(r.lg)} {\n            border-top: none;\n            grid-column: 4 / span 3;\n            grid-row: 2;\n          }\n          @media (min-width: 0) and (max-width: calc(${r.lg} - 1px)) {\n            grid-column: 5 / span 4;\n            grid-row: 2;\n          }\n          @media (min-width: ${r.md}) and (max-width: calc(${r.lg} - 1px)) {\n            border-bottom: 1px solid ${l(t,"colors.discovery.body.white.border")};\n          }\n        }\n        @media (min-width: 0) and (max-width: calc(${r.lg} - 1px)) {\ngrid-column: 1 / span 8;\ngrid-row: 2;\ngrid-template-columns: repeat(8, 1fr);\n        }\n        `}

    ${d(r.lg)} {
      grid-column-gap: var(--grid-gap);
      grid-column: 1 / span 9;
      ${({enableChannelFeatures:e})=>!e&&"\n      grid-row: 1 / span 3; "}
      grid-template-columns: repeat(9, 1fr);
      grid-template-rows: minmax(${n(5)}, auto) 1fr;
      grid-row-gap: ${n(2)};
    }
    ${v} {
      position: unset;
      margin-bottom: 0;
      border-bottom: none;

      ${({enableChannelFeatures:e})=>!e&&`\n      ${d(r.lg)} {\n        grid-column: 4 / -1;\n      }`}

      @media (min-width: 0) and (max-width: calc(${r.lg} - 1px)) {
        padding-bottom: ${n(1)};
      }

      @media (min-width: 0) and (max-width: calc(${r.md} - 1px)) {
        padding-bottom: ${n(2)};
      }

      .summary-item__dek {
        display: block;
      }

      .summary-item__content {
        margin-bottom: 0;
        padding-bottom: 0;
      }

      .summary-item__image-link {
        padding-right: 0;

        @media (min-width: 0) and (max-width: calc(${r.lg} - 1px)) {
        }
      }

      .summary-item__byline {
        @media (min-width: 0) and (max-width: calc(${r.lg} - 1px)) {
          margin-bottom: 0;
        }
      }
    }

    ${w} {
      border-bottom: none;
      @media (min-width: 0) and (max-width: calc(${r.lg})) {
        ${({enableChannelFeatures:e,theme:t})=>e&&`display: block; \n    @media (min-width: ${r.md}) and (max-width: calc(${r.lg} - 1px)) {\n      border-bottom: 1px solid ${l(t,"colors.discovery.body.white.border")};\n  }`}
      }
      ${({enableChannelFeatures:e})=>!e&&`\n        ${d(r.lg)} {\n          grid-column: 4 / -1;\n        }`}

      @media (min-width: 0) and (max-width: calc(${r.lg} - 1px)) {
        display: block;
      }

      .summary-item__dek {
        display: block;
      }

      .summary-item__content {
        ${d(r.lg)} {
          ${({enableChannelFeatures:e})=>e?`margin-top: 0;\n    padding: ${n(2)} 0 ${n(4)};`:`margin-top: ${n(2)};`}
        }

        @media (min-width: 0) and (max-width: calc(${r.lg} - 1px)) {
          padding: ${n(2)} 0 ${n(4)};
        }

        @media (min-width: 0) and (max-width: calc(${r.lg} - 1px)) {
          padding-bottom: ${n(2)};
        }
      }

      .summary-item__image-link {
        ${d(r.lg)} {
          ${({enableChannelFeatures:e})=>e?"margin-top: 0;":`margin-top: ${n(2)};`}
        }
        @media (min-width: 0) and (max-width: calc(${r.lg})) {
          ${({enableChannelFeatures:e})=>e&&" max-width: 100%;"}
        }
      }
    }

    ${k} {
      .summary-item:last-child {
        @media (min-width: 0) and (max-width: calc(${r.lg} - 1px)) {
          padding-bottom: ${n(1)};
        }

        @media (min-width: 0) and (max-width: calc(${r.md} - 1px)) {
          padding-bottom: ${n(2)};
        }
      }
      ${d(r.lg)} {
        grid-column: 1 / span 3;
        grid-row-start: 1;
        margin: 0 calc(var(--border-offset) * -1) 0 0;
        border-right: 1px solid
          ${l("colors.discovery.body.white.border")};
        border-left: none;
        padding-right: var(--border-offset);
        padding-left: 0;
      }

      @media (min-width: 0) and (max-width: calc(${r.lg} - 1px)) {
        margin-bottom: ${n(2)};
      }

      @media (min-width: 0) and (max-width: calc(${r.lg} - 1px)) {
        margin-bottom: 0;
      }

      .summary-item__hed {
        /* TOFIX: Lots of overrides happening here, this reassigns the default token for .summary-item__hed */
        ${s("typography.definitions.discovery.hed-core-primary")}
      }

      .summary-item__dek {
        display: block;
      }

      .summary-item--has-border {
        margin-bottom: 0;
      }

      .summary-item__content {
        padding-bottom: 0;
      }

      .summary-item--has-rule .summary-item__hed-link::after {
        display: block;
      }
    }
  }
`,W=i(S.Collection).withConfig({displayName:"SummaryCollageNineSummaryList"})`
  ${N} {
    ${({enableChannelFeatures:e})=>e&&`\n   ${F} {\n   display: block;\n   grid-row: 1;\n   }\n ${P} {\n  grid-row: 2;\n}`}
  }

  &&& {
    order: 3;
    margin: 0;
    border-top: none;
    padding: 0;

    ${d(r.lg)} {
      grid-column: 10 / span 3;
      grid-row: 2 / span 2;
      margin-left: calc(var(--border-offset) * -1);
      border-left: 1px solid
        ${l("colors.discovery.body.white.border")};
      padding-right: 0;
      padding-left: var(--border-offset);
      width: calc(100% + var(--border-offset));
      height: 100%;
    }

    /* reset width of child elements */
    &: {
      width: auto;
    }

    .summary-list__item {
      grid-template-areas: 'content image';
      grid-template-columns: 1fr 75px;
      padding-top: ${n(2)};
      padding-bottom: ${n(2)};

      &:first-of-type {
        ${d(r.lg)} {
          border-top: 1px solid
            ${l("colors.discovery.body.white.border")};
          padding-top: ${n(2.5)};
        }
      }

      &:last-of-type {
        ${d(r.lg)} {
          border-bottom: none;
        }

        @media (min-width: 0) and (max-width: calc(${r.lg} - 1px)) {
          padding-bottom: 0;
        }
      }

      &.summary-item--has-border {
        margin-bottom: 0;
      }

      &.summary-item--layout-placement-side-by-side {
        grid-column-gap: var(--grid-gap);
      }

      .summary-item__image-link {
        align-self: start;
        max-width: 75px;
        height: auto;
      }

      .summary-item__hed {
        ${s("typography.definitions.discovery.hed-bulletin-primary")}
        margin-bottom: ${n(1)};
      }
    }
    ${({displayHed:e})=>!e&&` && {\n        order: 2;\n\n        ${d(r.lg)} {\n          grid-row: 1 / span 3;\n        }\n    \n        .summary-list__item {\n          &:first-of-type {\n            ${d(r.lg)} {\n              border-top: none;\n              padding-top: 0;\n            }\n          }\n        }\n      }\n    `}
  }
`,O=i.div.withConfig({displayName:"SummaryCollageNineGridItemList"})`
  ${({isCenterAlignedWithTopDividerOnly:e,theme:t})=>e&&`${h}{\n      ${y} {\n        .summary-list__items {\n          ${I} {\n            ${H} {\n              ${L} {\n                text-transform: capitalize;\n                line-height: 1.45em;\n                ${s(t,"typography.definitions.discovery.hed-core-secondary")};\n                color: ${l("colors.discovery.body.white.heading")};\n                padding-top: 0;\n              }\n            }\n\n            ${D} {\n              ${s(t,"typography.definitions.discovery.description-core")};\n              padding-bottom: 8px;\n              text-transform: none;\n              color: ${l(t,"colors.discovery.body.white.description")};\n            }\n\n            ${B} {\n              color:\n              ${l(t,"colors.consumption.lead.standard.context-signature")};\n              ${s(t,"typography.definitions.globalEditorial.context-primary")};\n              text-align: center;\n              padding-top: 20px;\n              border-bottom: none;\n              padding-bottom: 0;\n              border-top: 1px solid;\n              border-top-color: ${l(t,"colors.discovery.body.white.border")};;\n            }\n\n            ${E} {\n              padding-top:24px;\n              padding-bottom: 24px;\n              color: ${l(t,"colors.discovery.body.white.description")};\n            }\n          }\n        }\n      }\n    }`}

  grid-column: 1 / -1;
  order: ${({hasHed:e})=>e?3:2};

  ${({enableChannelFeatures:e,theme:t})=>e&&`\n  @media (min-width: 0) and (max-width: calc(${r.lg} - 1px)) {\n    grid-column: 1 / span 12;\n    padding-top: 32px;\n}\n${N} {\n  border-bottom: 1px solid ${l(t,"colors.discovery.body.white.border")};\n}\n${M} {\n  display: none;\n}\n  `}

  ${({enableChannelFeatures:e,showSummaryCarousel:t})=>e&&t&&`\n    @media (min-width: 0) and (max-width: calc(${r.md} - 1px)) {\n      display: none;\n    }\n  `}

  ${d(r.lg)} {
    ${({enableChannelFeatures:e})=>e?"grid-column: 7 / span 2;":"grid-column: 10 / span 3;"}
    grid-row: ${({hasHed:e})=>e?"2 / span 2":"1 / span 3"};
  }

  .summary-list__item--before-hidden {
    border-bottom: none;
  }
`,U=i.div.withConfig({displayName:"SummaryCollageNineAdRailContainer"})`
  display: block;
  grid-column: 10 / span 3;
  @media (min-width: 0) and (max-width: calc(${r.lg} - 1px)) {
    display: none;
  }
`,G=i(A).withConfig({displayName:"SummaryCollageNineAdRail"})``,j=i.div.withConfig({displayName:"SummaryCollageNineGridItemListButtonWrapper"})`
  display: flex;
  align-items: center;
  justify-content: center;

  ${d(r.lg)} {
    display: none;
  }

  .button--show-list {
    margin-top: ${n(4)};
  }
`,z=i.div.withConfig({displayName:"SummaryCollageNineSummaryListItems"})`
  &&&&& {
    ${d(r.lg)} {
      display: none;
    }
  }

  && {
    grid-column: 1 / span 12;
    grid-row: 2;
    margin: 0;
    border-top: none;
    padding: 0;

    .summary-item {
      margin: 0 0 ${n(2)};
      padding: ${n(2.5)} 0;
      ${d(r.lg)} {
        position: relative;
        margin-bottom: 0;
        overflow: hidden;
      }

      &:first-child {
        ${d(r.lg)} {
          padding-top: 0;
        }
        ${m(r.md)} {
          padding-top: ${n(2.5)};
        }
      }

      &:last-child {
        ${c(0,r.md)} {
          margin-bottom: 0;
          padding-bottom: 0;
        }

        ${c(0,r.lg)} {
          &::after {
            display: none;
          }
        }
      }

      .summary-item__hed {
        ${s("typography.definitions.discovery.hed-core-primary")}
        color:  ${l("colors.discovery.body.white.heading")};
      }

      .summary-item__metadata-primary,
      .summary-item__metadata-secondary {
        display: none;
      }
    }
  }

  && {
    ${d(r.lg)} {
      grid-column: 9 / -1;
      margin-left: calc(var(--border-offset) * -1);
      padding-left: var(--border-offset);
      width: calc(100% + var(--border-offset));
    }
    ${({hideVerticalBorders:e})=>e&&"&&& {\n    border-left: 0;\n    padding-left: 0;\n    }"}

    ${({hasUnderHeroItem:e})=>e&&"grid-row-end: span 3;"}

.summary-item:last-child {
      @media (min-width: 0) and (max-width: calc(${r.lg} - 1px)) {
        border-bottom: 1px solid
          ${l("colors.discovery.body.white.border")};
        padding-bottom: ${n(2.5)};
      }
    }
    ${d(r.lg)} {
      grid-column: 1 / span 3;
      grid-row-start: 1;
      margin: 0 calc(var(--border-offset) * -1) 0 0;
      padding-right: var(--border-offset);
      padding-left: 0;
    }

    @media (min-width: 0) and (max-width: calc(${r.lg} - 1px)) {
      margin-bottom: ${n(2)};
    }

    @media (min-width: 0) and (max-width: calc(${r.lg} - 1px)) {
      margin-bottom: 0;
    }

    .summary-item__hed {
      /* TOFIX: Lots of overrides happening here, this reassigns the default token for .summary-item__hed */
      ${s("typography.definitions.discovery.hed-core-primary")}
    }

    .summary-item__dek {
      display: block;
    }

    .summary-item--has-border {
      margin-bottom: 0;
    }

    .summary-item__content {
      padding-bottom: 0;
    }

    .summary-item--has-rule .summary-item__hed-link::after {
      display: block;
    }
  }
`,q=i.div.withConfig({displayName:"SummaryCollageNineGrid"})`
  ${p()}
  ${g()}
    ${u("padding")}
  
    display: grid;
  grid-template-columns: repeat(4, 1fr);
  column-gap: var(--grid-gap);
  margin: 0 auto;
  width: 100%;
  max-width: ${r.xxl};
  row-gap: 0;

  ${d(r.md)} {
    grid-template-columns: repeat(12, 1fr);
  }

  ${({enableChannelFeatures:e,theme:t})=>e&&`\n  ${_} {\n      grid-column: 1 / span 12;\n      border-left: none;\n      border-bottom: none;\n      padding-bottom: 0;\n  }\n    ${V} {\n    ${L} {\n        ${s(t,"typography.definitions.discovery.hed-core-primary")}\n    }\n  }\n  \n    ${O} {\n      ${h} {\n        border-left: none;\n        ${N} {\n        &:first-of-type {\n          border-top: none;\n          padding-top: 0;\n        }\n        }\n      }\n      ${L} { \n        ${s(t,"typography.definitions.discovery.hed-core-secondary")}\n    } }\n  \n    `}

  ${d(r.lg)} {
    ${({enableChannelFeatures:e})=>e?" grid-template-rows: auto;":` grid-template-rows: minmax(${n(4)}, auto) repeat(2, 1fr);`}
  }

  .summary-item--has-border {
    &:last-child {
      @media (min-width: 0) and (max-width: calc(${r.lg} - 1px)) {
        margin-bottom: 0;
        border-bottom: 0;
      }
    }
  }
`,K=i($).withConfig({displayName:"SummaryCollageNineSummaryCarousel"})``;e.exports={SummaryCollageNineTitle:R,SummaryCollageNineTitleWrapper:_,SummaryCollageNineSummaryCollageFour:V,SummaryCollageNineSummaryList:W,SummaryCollageNineGrid:q,SummaryCollageNineGridItemList:O,SummaryCollageNineGridItemListButtonWrapper:j,SummaryCollageNineAdRailContainer:U,SummaryCollageNineAdRail:G,SummaryCollageNineSummaryCarousel:K,SummaryCollageNineSummaryListItems:z}},97718:(e,t,o)=>{const a=o(32485),i=o(5556),r=o(96540),{asConfiguredComponent:n}=o(12892),l=o(35864),s=o(74992),{componentTracking:d}=o(90090),m=o(97857),{trackComponent:c}=o(92716),{withCustomTheme:u}=o(15236),{SummaryCollageOneTitle:p,SummaryCollageOneCtaLink:g,SummaryCollageOneGridWithMargin:h,SummaryCollageOneIsFullBleed:y,SummaryCollageOneItemComponent:b,SummaryCollageOneAnchorLink:f,SummaryCollageOneCtaIcon:C,SummaryCollageOneAside:S,SummaryCollageOneDangerousDek:$,SectionTitleLinkHTML:w}=o(52679),k=o(49989),v=o(28433),{PaymentGateway:T}=o(92807),x=o(19607),I=({analyticsDataAttribute:e,ctaLink:t={},showCtaIcon:o=!1,dangerousDek:a,showCartoonLink:i})=>{if(i&&a)return r.createElement($,{"data-testid":"SummaryCollageOneDangerousDek"},r.createElement(w,{dangerouslySetInnerHTML:{__html:a}}));const{label:n,html:l,url:s,icon:d}=t;return l||n&&s?r.createElement(g,{...e,showCtaIcon:o},o&&d&&r.createElement(C,{icon:d}),l?r.createElement("span",{dangerouslySetInnerHTML:{__html:l}}):r.createElement(f,{"data-testid":"SummaryCollageOneAnchorLink",href:s,dangerouslySetInnerHTML:{__html:n},showCtaIcon:o})):null};I.propTypes={analyticsDataAttribute:i.object,ctaLink:i.shape({html:i.string,label:i.string,url:i.string}),dangerousDek:i.string,showCartoonLink:i.bool,showCtaIcon:i.bool};const B=({className:e,ctaLink:t,customizedBackgroundColorToken:o,customizedBylineColorToken:i,customizedPublishDateColorToken:n,customizedSectionDekColorToken:u,customizedSectionDekTypeToken:g,customizedSectionTitleColorToken:f,customNativeBackgroundColor:C,dangerousDek:$,dangerousHed:w,hasFullWidthImage:B,hasListInDek:E,hasNoBottomPaddingContent:D,hasRoundedCorners:H,hasPaddingOnContent:N,hasUnderlineHed:P,hideRubricItemSummary:M,items:L,isBorderContextSignature:F,recircRiver:A,sectionTitleVariation:R,shouldDisplayDangerousDek:_,shouldEmbedFeaturedVideo:V,shouldEnableBundleComponentAnalytics:W,shouldHideBylines:O,shouldHideDangerousDek:U,shouldHideDangerousHed:G,shouldHidePublishDate:j,shouldHideTitle:z,shouldUseHedFeatureToken:q,showAdRail:K,showCartoonLink:J,summaryItemRubricVariation:Q,summaryItemVariation:X,trackingNamespace:Y,variations:{isFullBleedDarkBackground:Z,isSingleFeature:ee,hasEnhancedDailyCartoon:te,isHeroFeature:oe},variationName:ae})=>{r.useEffect((()=>{c("SummaryCollageOne",ae)}),[ae]);const ie=s[X],re=l[R];let ne={},le={};const se=V&&L[0]?.image?.scriptUrl;ee&&(ne={hedTag:"h2"},te?ne.link={}:$&&!_&&(ne.link={html:$}),le={shouldHoldImageSpace:!1});const de=d.addDataSectionTitleAttribute(W,Y?.item||w),me=d.addDataSectionTitleAttribute(W,Y?.featuredLink||w),ce=r.createElement(h,{"data-testid":"SummaryCollageOneSingleFeature",className:a("summary-collage-one",e),isHeroFeature:oe,isSingleFeature:ee,hasFullWidthImage:B,isFullBleedDarkBackground:Z,hasEnhancedDailyCartoon:te,showCartoonLink:J,shouldUseHedFeatureToken:q,customizedBackgroundColorToken:o,customizedSectionDekTypeToken:g,customizedSectionDekColorToken:u,customNativeBackgroundColor:C,hasRoundedCorners:H,hasPaddingOnContent:N},!z&&w&&r.createElement(p,{isSingleFeature:ee,customizedSectionTitleColorToken:f},r.createElement(re,{...ne,dangerousHed:w,isBorderContextSignature:F})),r.createElement(k,{dangerousDek:$,shouldDisplayDangerousDek:_}),se?r.createElement(b,{as:m,analyticsDataAttribute:de,isFeatured:!0,item:L[0],key:L[0].copilotID,scriptUrl:L[0].image.scriptUrl}):r.createElement(b,{...L[0],analyticsDataAttribute:de,as:ie,hasNoBottomPaddingContent:D,hasUnderlineHed:P,hedTag:"h3",hideRubricItemSummary:M,shouldPlayInline:!0,recircRiver:A,rubricVariation:Q,hasListInDek:E,shouldHideBylines:O,shouldHideDangerousDek:U,shouldHideDangerousHed:G,shouldHidePublishDate:j,customizedBylineColorToken:i,customizedPublishDateColorToken:n,responsiveCartoonVariation:te&&"WithNoSocialIcons",hasWrapperButtonRole:!te,...le,hasEnhancedDailyCartoon:te}),K&&r.createElement(S,null,r.createElement(v,null,r.createElement(T,{group:"ads"},r.createElement(x,{position:"rail"})))),ee&&r.createElement(I,{ctaLink:t,analyticsDataAttribute:me,showCtaIcon:te,dangerousDek:$,showCartoonLink:J}));return Z?r.createElement(y,{isFullBleedDarkBackground:Z},ce):ce};B.propTypes={className:i.string,ctaLink:i.shape({html:i.string,label:i.string,url:i.string,icon:i.string}),customizedBackgroundColorToken:i.string,customizedBylineColorToken:i.string,customizedPublishDateColorToken:i.string,customizedSectionDekColorToken:i.string,customizedSectionDekTypeToken:i.string,customizedSectionTitleColorToken:i.string,customNativeBackgroundColor:i.string,dangerousDek:i.string,dangerousHed:i.string,hasEnhancedDailyCartoon:i.bool,hasFullWidthImage:i.bool,hasListInDek:i.bool,hasNoBottomPaddingContent:i.bool,hasPaddingOnContent:i.bool,hasRoundedCorners:i.bool,hasUnderlineHed:i.bool,hideRubricItemSummary:i.bool,isBorderContextSignature:i.bool,items:i.arrayOf(i.shape(s.propTypes)).isRequired,recircRiver:i.string,sectionTitleVariation:i.string,shouldDisplayDangerousDek:i.bool,shouldEmbedFeaturedVideo:i.bool,shouldEnableBundleComponentAnalytics:i.bool,shouldHideBylines:i.bool,shouldHideDangerousDek:i.bool,shouldHideDangerousHed:i.bool,shouldHidePublishDate:i.bool,shouldHideTitle:i.bool,shouldUseHedFeatureToken:i.bool,showAdRail:i.bool,showCartoonLink:i.bool,summaryItemRubricVariation:i.string,summaryItemVariation:i.oneOf(["TextBelowLeft","TextBelowCenter","TextBelowLeftCard","TextBelowCenterCard","ImageRatio43","ImageRatio169","ImageRatio11","CircularImage","TextBelowDesktopOnly","TextBelowDesktopOnlyImageRight","TextBelowDesktopOnlyThirds","TextBelowDesktopOnlyThirdsImageRight","TextBelowDesktopOnlyThirdsImageRightThumbnail","SideBySide","SideBySideImageRight","SideBySideThirds","SideBySideThirdsImageRight","SideBySideDarkBackgroundRight","SideBySideDesktopOnly","SideBySideDesktopOnlyImageRight","SideBySideDesktopOnlyThirds","SideBySideDesktopOnlyThirdsImageRight"]),trackingNamespace:i.object,variationName:i.string,variations:i.shape({isFullBleedDarkBackground:i.bool,isSingleFeature:i.bool,hasEnhancedDailyCartoon:i.bool,isHeroFeature:i.bool})},B.defaultProps={hasEnhancedDailyCartoon:!1,hasListInDek:!1,hasNoBottomPaddingContent:!1,hasRoundedCorners:!1,hideRubricItemSummary:!1,isBorderContextSignature:!1,sectionTitleVariation:"LineAboveLineBelowTextCenter",shouldEmbedFeaturedVideo:!1,shouldHideBylines:!1,shouldHideDangerousDek:!1,shouldHideDangerousHed:!1,shouldHidePublishDate:!1,shouldHideTitle:!1,showCartoonLink:!1,summaryItemVariation:"TextBelowLeft",variations:{}},B.displayName="SummaryCollageOne",e.exports=n(u(B),"SummaryCollageOne")},82597:(e,t,o)=>{e.exports=o(33507)},33507:(e,t,o)=>{const{asVariation:a}=o(81372),i=o(97718);i.SingleFeature=a(i,"SingleFeature",{isSingleFeature:!0},{sectionTitleVariation:"LineAboveLineBelowTextLeft",shouldHideDangerousDek:!0,shouldHideDangerousHed:!0}),i.FullBleedDarkBackground=a(i,"FullBleedDarkBackground",{isFullBleedDarkBackground:!0},{shouldHideDangerousDek:!1,shouldHideDangerousHed:!1,shouldHideTitle:!0}),i.FullBleedDarkBackgroundWithTitle=a(i,"FullBleedDarkBackgroundWithTitle",{isFullBleedDarkBackground:!0},{shouldHideDangerousDek:!1,shouldHideDangerousHed:!1,shouldHideTitle:!1}),i.DailyCartoon=a(i,"DailyCartoon",{isSingleFeature:!0,hasEnhancedDailyCartoon:!0},{sectionTitleVariation:"SoftDivider",shouldHideDangerousDek:!0,shouldHideDangerousHed:!0,showAdRail:!0,showCartoonLink:!0}),i.HeroFeature=a(i,"HeroFeature",{isHeroFeature:!0},{shouldHideDangerousDek:!1,shouldHideDangerousHed:!1,shouldHideTitle:!0,summaryItemRubricVariation:"DiscoveryItem",summaryItemVariation:"SideBySideCenterImageLeft",shouldUseHedFeatureToken:!0}),e.exports=i},6602:(e,t,o)=>{const a=o(5556),i=o(96540),r=o(35864),n=o(66341),l=o(22539),s=o(74992),{SectionTitle:d,SummaryCollageSevenSummaryList:m,SummaryCollageSevenWrapper:c,SummaryCollageSevenIsFullBleed:u}=o(78044),{trackComponent:p}=o(92716),g=({curatedSearchHed:e,dangerousHed:t,hasSectionTitleHedFeature:o,hasTopSpacing:a,hideBottomBorders:l,hideRubricItemSummary:s,hideTitleTopSpacing:g,hideVerticalBorders:h,items:y,isSpecial:b,isFullBleedSpecialBackground:f,sectionTitleVariation:C,imageAlignment:S,shouldHideBylines:$,shouldHideSpaceAtTop:w,shouldRemoveSummaryItemBorder:k,summaryItemVariation:v,summarySectionTitleVariation:T,recircRiver:x})=>{i.useEffect((()=>{p("SummaryCollageSeven")}),[]);const I=r[C],B=i.createElement(c,{"data-testid":"SummaryCollageSevenWrapper",dangerousHed:!t,hideVerticalBorders:h,hasTopSpacing:a,hasSectionTitleHedFeature:o,isSpecial:b},t&&i.createElement(d,{as:I,dangerousHed:t,hideTitleTopSpacing:g,isSpecial:b}),i.createElement(n,{items:y.slice(0,3),hideRubricItemSummary:s,hasBorder:!l,hideVerticalBorders:h,recircRiver:x,shouldHideBylines:$,shouldHideSpaceAtTop:w,isSpecial:b}),i.createElement(m,{hideRubricItemSummary:s,dangerousHed:e,shouldHideDangerousDek:!0,shouldHidePublishDate:!0,items:y.slice(3),sectionTitleVariation:T,summaryItemVariation:v,recircRiver:x,shouldHideBylines:$,hideBottomBorders:l,imageAlignment:S,isSpecial:b,shouldRemoveSummaryItemBorder:k}));return f?i.createElement(u,{isFullBleedSpecialBackground:f},B):B};g.propTypes={curatedSearchHed:a.string,dangerousHed:a.string,hasSectionTitleHedFeature:a.bool,hasTopSpacing:a.bool,hideBottomBorders:a.bool,hideRubricItemSummary:a.bool,hideTitleTopSpacing:a.bool,hideVerticalBorders:a.bool,imageAlignment:a.oneOf(["top","default","bottom"]),isFullBleedSpecialBackground:a.bool,isSpecial:a.bool,items:a.arrayOf(a.shape(s.propTypes)).isRequired,recircRiver:a.string,sectionTitleVariation:a.string,shouldHideBylines:a.bool,shouldHideSpaceAtTop:a.bool,shouldRemoveSummaryItemBorder:a.bool,summaryItemVariation:l.propTypes.summaryItemVariation,summarySectionTitleVariation:a.string},g.defaultProps={hasSectionTitleHedFeature:!1,hasTopSpacing:!1,hideBottomBorders:!1,hideRubricItemSummary:!1,hideTitleTopSpacing:!1,hideVerticalBorders:!1,imageAlignment:"default",isFullBleedSpecialBackground:!1,isSpecial:!1,sectionTitleVariation:"LineAboveLineBelowTextCenter",shouldHideBylines:!1,shouldHideSpaceAtTop:!1,shouldRemoveSummaryItemBorder:!1,summaryItemVariation:"NoAssetTextCenter",summarySectionTitleVariation:"TextCenter"},g.displayName="SummaryCollageSeven",e.exports=g},99544:(e,t,o)=>{const{asConfiguredComponent:a}=o(12892),i=o(6602);e.exports=a(i,"SummaryCollageSeven")},78044:(e,t,o)=>{const{css:a,default:i}=o(75999),{calculateSpacing:r,getColorToken:n,getTypographyStyles:l,getColorStyles:s,minScreen:d,minMaxScreen:m}=o(26865),{BREAKPOINTS:c}=o(96472),{cssVariablesCollage:u}=o(89085),p=o(86659),{SectionTitleHed:g}=o(33500),{SummaryCollageThreeItemWrapper:h,SummaryCollageThreeWrapper:y}=o(85095),b=o(22539),{SummaryListTitle:f}=o(63637),{RubricWrapper:C}=o(6613),{GridItem:S}=o(40653),$=i(p.WithMargins).withConfig({displayName:"SummaryCollageSevenWrapper"})`
  ${u()};

  && {
    ${({hasTopSpacing:e})=>e?`\n          ${d(c.md)} {\n            margin-top: ${r(4)};\n          }\n        `:""}

    ${({isSpecial:e})=>e?`\n        padding-top: ${r(6)};\n        padding-bottom: ${r(6)};\n        `:""}
  }

  && {
    row-gap: 0;
  }

  > ${S} {
    ${({dangerousHed:e})=>!e&&"\n      &:first-child{\n        grid-column: 1/-1;\n        grid-row: 1;\n      }"}
  }
  > ${S} {
    grid-column: 1 / -1;
    ${d(c.lg)} {
      grid-column: span 9;
    }
    ${y} {
      > ${S}:first-child {
        ${d(c.lg)} {
          grid-column: 4 / -1;
          grid-row: 1 / span 2;
        }
      }
      > ${S}:not(:first-child) {
        ${d(c.lg)} {
          grid-column: 1 / span 3;
        }
      }
    }
  }
  > ${S}:last-child {
    grid-column: 1 / -1;
    ${d(c.lg)} {
      grid-column: 10 / span 3;
    }
  }
  ${f} {
    margin-bottom: ${r(2)};
  }

  ${f} ${g} {
    ${({hasSectionTitleHedFeature:e})=>a`
        ${l(e?"typography.definitions.discovery.hed-feature":"typography.definitions.discovery.subhed-section-tertiary")}
        padding: 0
      `}
  }

  ${a`
  ${y} {
    padding: 0;

    ${d(c.lg)} {
      grid-template-columns: repeat(9, 1fr);
      grid-template-rows: max-content;
    }

    .summary-item__metadata-secondary {
      margin-bottom: ${r(2)};
    }

    > ${S}:first-child {
      ${h} {
        ${d(c.lg)} {
          margin-left: calc(var(--border-offset) * -1);
          border-left: 1px solid
            ${n("colors.discovery.body.white.border")};
          padding-left: var(--border-offset);
        }

        .summary-item__hed {
          ${l("typography.definitions.discovery.hed-break-out")};
          ${d(c.md)} {
            ${l("typography.definitions.discovery.hed-feature")};
          }
        }

        .summary-item__dek {
          ${l("typography.definitions.discovery.description-feature")};
        }
      }
    }

    > ${S}:not(:first-child) {
      ${h} {
        .summary-item__hed {
          margin-bottom: ${r(2)};
          ${d(c.md)} {
            ${l("typography.definitions.discovery.hed-core-secondary")};
            margin-bottom: ${r(2)};
          }
        }
      }
    }
  }
`};

  ${y} {
    ${({hideVerticalBorders:e})=>e&&a`
        > ${S}:first-child {
          ${h} {
            margin-left: 0;
            border-left: 0;
            padding-left: 0;
          }
        }
      `}
  }
`,w=i.span.withConfig({displayName:"SectionTitle"})`
  ${({hideTitleTopSpacing:e})=>e?"":`\n      margin-top: ${r(2)};\n    `}
  margin-bottom: ${r(4)};

  ${m(0,c.md)} {
    margin-bottom: ${r(3)};
  }

  ${g} {
    ${({isSpecial:e,theme:t})=>e&&`${s(t,"color","colors.background.white")};`}
  }
`,k=i.div.withConfig({displayName:"SummaryCollageFourIsFullBleed"})`
  ${({isFullBleedSpecialBackground:e})=>e&&a`
      background-color: ${n("colors.consumption.lead.special.background")};
      max-width: 100%;
    `}
`,v=i(b.Collection).withConfig({displayName:"SummaryCollageSevenSummaryList"})`
  && {
    border-top: 0;
    padding: 0;

    ${d(c.lg)} {
      .summary-item--layout-proportions-33-66 {
        grid-gap: ${r(2)};
      }
    }
  }

  ${C}.summary-item__rubric {
    margin-bottom: ${r(1)};

    ${m(0,c.md)} {
      margin-bottom: ${r(2)};
    }
  }

  .summary-list__item:last-child {
    margin-bottom: 0;
    border-bottom: 0;
    padding-bottom: 0;
  }

  .summary-item__byline {
    margin-bottom: 0;
  }

  .summary-item__hed {
    ${l("typography.definitions.discovery.hed-bulletin-primary")}
  }

  && {
    .summary-item__hed-link::after {
      display: none;
    }
  }

  .summary-item__image-link {
    align-self: center;
  }

  .summary-item--layout-placement-side-by-side {
    .summary-item__hed {
      ${l("typography.definitions.discovery.hed-bulletin-primary")}

      margin-bottom: ${r(2)};

      ${m(0,c.md)} {
        ${l("typography.definitions.discovery.hed-bulletin-primary")}
      }
    }
  }
`;e.exports={SectionTitle:w,SummaryCollageSevenSummaryList:v,SummaryCollageSevenWrapper:$,SummaryCollageSevenIsFullBleed:k}},56969:(e,t,o)=>{const a=o(5556),i=o(96540),r=o(22539),n=o(74992),{SummaryCollageSixSummaryList:l,SummaryCollageSixWrapper:s}=o(21215),{trackComponent:d}=o(92716),m=({className:e,dangerousHed:t,dangerousDek:o,desktopFeatureColSpan:a,hasDividerAboveHed:r,hasDividerBelowHed:n,hasSectionTitlePrimary:m,hasTitleBorder:c,hasTwoColumnLayout:u,hideBottomBorders:p,hideRubricItemSummary:g,hideVerticalBorders:h,items:y,sectionTitleVariation:b,shouldEnableBundleComponentAnalytics:f,shouldHideBylines:C,shouldCondenseRightCells:S,summaryItemVariation:$,summaryListSummaryItemVariation:w,recircRiver:k,shouldHidePublishDate:v,hasBorder:T,shouldAlignDekInCenter:x,trackingNamespace:I})=>{i.useEffect((()=>{d("SummaryCollageSix")}),[]);const B=y.map(((e,t)=>(!u&&0!==t&&e.image&&(e.image=null),u&&(e.shouldHidePublishDate=v,e.hasBorder=T),e)));return i.createElement(s,{className:e,hasTwoColumnLayout:u,hasTitleBorder:c,hideBottomBorders:p,hideVerticalBorders:h,shouldCondenseRightCells:S,summaryCollageColSpan:a,hasDividerBelowHed:n},i.createElement(l,{shouldAlignDekInCenter:x,hasTwoColumnLayout:u,dangerousHed:t,dangerousDek:o,hideRubricItemSummary:g,items:B,sectionTitleVariation:b,summaryItemVariation:w||$,recircRiver:k,shouldEnableBundleComponentAnalytics:f,shouldHideBylines:C,hasSectionTitlePrimary:m,hasDividerAboveHed:r,hasDividerBelowHed:n,trackingNamespace:I}))};m.propTypes={className:a.string,dangerousDek:a.string,dangerousHed:a.string,desktopFeatureColSpan:a.string,hasBorder:a.bool,hasDividerAboveHed:a.bool,hasDividerBelowHed:a.bool,hasSectionTitlePrimary:a.bool,hasTitleBorder:a.bool,hasTwoColumnLayout:a.bool,hideBottomBorders:a.bool,hideRubricItemSummary:a.bool,hideVerticalBorders:a.bool,items:a.arrayOf(a.shape(n.propTypes)).isRequired,recircRiver:a.string,sectionTitleVariation:a.string,shouldAlignDekInCenter:a.bool,shouldCondenseRightCells:a.bool,shouldEnableBundleComponentAnalytics:a.bool,shouldHideBylines:a.bool,shouldHidePublishDate:a.bool,summaryItemVariation:r.propTypes.summaryItemVariation,summaryListSummaryItemVariation:a.string,trackingNamespace:a.string},m.defaultProps={hasBorder:!0,hasDividerAboveHed:!0,hasDividerBelowHed:!0,hasTitleBorder:!0,hasTwoColumnLayout:!1,hideBottomBorders:!1,hideRubricItemSummary:!1,hideVerticalBorders:!1,sectionTitleVariation:"TextLeft",shouldAlignDekInCenter:!1,shouldCondenseRightCells:!1,shouldHideBylines:!1,shouldHidePublishDate:!0,summaryItemVariation:"TextBelowLeft",summaryListSummaryItemVariation:null},e.exports=m},92125:(e,t,o)=>{const{asConfiguredComponent:a}=o(12892),i=o(56969);i.displayName="SummaryCollageSix",e.exports=a(i,"SummaryCollageSix")},21215:(e,t,o)=>{const{css:a,default:i}=o(75999),{calculateSpacing:r,getColorToken:n,minMaxScreen:l,minScreen:s,getTypographyStyles:d}=o(26865),{BREAKPOINTS:m}=o(96472),{cssVariablesCollage:c,universalGridCore:u}=o(89085),{RubricWrapper:p}=o(6613),{SectionTitleHed:g}=o(33500),{SummaryListTitle:h}=o(63637),y=o(22539),b=i.div.withConfig({displayName:"SummaryCollageSixWrapper"})`
  ${h} {
    margin-bottom: ${r(2)};
  }

  ${l(0,m.md)} {
    ${({hasTwoColumnLayout:e})=>e&&`\n        margin: 0 ${r(3)};\n        .summary-list--collection-list {\n          padding: 0;\n        }\n      `}
  }

  ${({hasTitleBorder:e})=>e&&a`
      ${h} {
        border-bottom: ${({hasDividerBelowHed:e})=>e&&`1px solid ${n("colors.discovery.body.white.border")}`};
        border-top: ${({hasDividerAboveHed:e})=>e&&`1px solid ${n("colors.discovery.body.white.divider")}`};
        margin-bottom: ${r(4)};
      }

      ${g} {
        padding-left: 0;
      }
    `}

  ${({hideVerticalBorders:e,hasTwoColumnLayout:t})=>e&&!t&&a`
      &&& {
        .summary-item:first-child {
          margin-right: 0;
          border-right: 0;
          padding-right: 0;
        }
      }
    `}
  
  .summary-list__items {
    ${c()}
    ${u(!1)}
  }

  .summary-item {
    grid-column: 1 / -1;
    margin-bottom: ${r(5)};

    ${({hideBottomBorders:e})=>!e&&a`
        border-bottom: 1px solid
          ${n("colors.discovery.body.white.border")};
      `}

    padding-bottom: ${r(5)};

    ${s(m.lg)} {
      border-bottom: 0;
      padding-bottom: 0;
    }
  }

  .summary-item:first-child {
    ${({hasTwoColumnLayout:e})=>e&&`\n        ${s(m.md)} {\n          grid-column: 1 / span 6;\n        }\n    `}
    ${({hasTwoColumnLayout:e})=>!e&&a`
        ${s(m.lg)} {
          grid-column: 1 / span 8;
          grid-row: ${({shouldCondenseRightCells:e})=>e?"1 / span 6":"1 / span 5"};
          margin-right: calc(var(--border-offset) * -1);
          border-right: 1px solid
            ${n("colors.discovery.body.white.border")};
          border-bottom: 0;
          padding-right: var(--border-offset);
          ${({summaryCollageColSpan:e})=>"use6"===e&&"grid-column: 1 / span 6;"};
        }
      `}
  ${({hasTwoColumnLayout:e})=>!e&&a`
        ${p}.summary-item__rubric {
          margin-right: auto;
          margin-left: auto;
        }
        .summary-item__hed {
          ${d("typography.definitions.discovery.hed-break-out")};

          ${s(m.md)} {
            ${d("typography.definitions.discovery.hed-feature")};
          }
        }
      `}
   .summary-item__dek {
      ${d("typography.definitions.discovery.description-feature")};
    }
  }

  ${({hasTwoColumnLayout:e})=>!e&&a`
      .summary-item__hed-link::after {
        margin-right: auto;
        margin-left: auto;
      }

      .summary-item:not(:first-child) {
        ${s(m.lg)} {
          grid-column: 9 / span 4;
          margin-bottom: 0;
          border-bottom: 1px solid
            ${n("colors.discovery.body.white.border")};
          padding: 0 0 ${r(4)} 0;

          ${({summaryCollageColSpan:e})=>"use6"===e&&"grid-column: 7 / span 6;"};
        }

        .summary-item__hed {
          ${d("typography.definitions.discovery.hed-bulletin-primary")}
        }

        .summary-item__hed-link {
          &::after {
            display: none;
          }
        }

        .summary-item__hed {
          ${d("typography.definitions.discovery.hed-bulletin-secondary")}
        }

        .summary-item__dek,
        .summary-item__metadata-primary,
        .summary-item__metadata-secondary {
          display: none;
        }
      }
    `}
  ${({hasTwoColumnLayout:e,theme:t})=>e&&a`
      ${h} {
        margin-bottom: ${r(4)};
        padding: 0;
        padding-top: 0;
        padding-bottom: 0;

        * {
          ${d(t,"typography.definitions.discovery.subhed-section-secondary")};
        }
      }

      .summary-item {
        border-bottom: unset;

        .summary-item__content {
          flex: 5;
        }
      }
      ${l(0,m.md)} {
        .summary-item {
          &:nth-of-type(n + 3) {
            display: flex;
            column-gap: 1rem;

            .summary-item__asset-container {
              flex: 1;
              align-self: center;
            }
          }
        }
      }
      ${s(m.md)} {
        .summary-item {
          &:nth-of-type(2) {
            grid-column: 7 / span 6;
          }

          &:nth-of-type(n + 3) {
            grid-column: span 3;
            grid-row: 2;
          }
        }
      }
    `}

  .summary-item:last-child {
    border-bottom: none;
    padding-bottom: 0;
  }
`,f=i(y.Collection).withConfig({displayName:"SummaryCollageSixSummaryList"})`
  ${p}.summary-item__rubric {
    margin-bottom: ${r(1)};
  }

  &&& {
    .summary-item__hed {
      margin-bottom: ${r(2)};
    }
  }

  .summary-item__publish-date {
    margin-bottom: ${r(3)};
  }

  .summary-list__items {
    .summary-list__item {
      .summary-item__hed {
        ${({hasTwoColumnLayout:e})=>e&&d("typography.definitions.discovery.hed-core-secondary")}
      }
      ${l(0,m.md)} {
        margin-bottom: ${({hasTwoColumnLayout:e})=>e?r(4):0};
      }
      padding-bottom: ${({hasTwoColumnLayout:e})=>e?"unset":0};
    }

    .summary-item:first-child {
      margin-bottom: ${({hasTwoColumnLayout:e})=>e?r(4):0};
    }
  }
`;e.exports={SummaryCollageSixSummaryList:f,SummaryCollageSixWrapper:b}},92534:(e,t,o)=>{const a=o(5556),i=o(96540),{useIntl:r}=o(3442),n=o(7313).A,{componentTracking:l}=o(90090),s=o(73730),d=o(35864),m=o(74992),c=o(22539),u=o(97857),{trackComponent:p}=o(92716),g=o(99366),{SummaryCollageThreeBGWrapper:h,SummaryCollageThreeButtonWrapper:y,SummaryCollageThreeTitle:b,SummaryCollageThreeDek:f,SummaryCollageThreeWrapper:C,SummaryCollageThreeItemWrapper:S}=o(85095),{getVariationNames:$}=o(81372),w=o(49235),k=({buttonUrl:e,customTextForSeeMoreButton:t,dangerousHed:o,dangerousDek:a,desktopFeatureColSpan:c,desktopFeatureColSpanForVideo:$,hasBorder:k,hasExtraPadding:v,hasExtraBottomPadding:T,hasExtraTopPadding:x,hasIncreasedTitleSpacing:I,hasMinimalSummaryItem:B,hasModerateBottomMarginOnDek:E,hasNoBottomPadding:D,hasNoMarginBottonOnLastItem:H,hasNoMarginBottomLastItemHed:N,hasOtherTitleSpacing:P,hasTopSpacing:M,hideRubricItemSummary:L,hideVerticalBorders:F,isPrimaryItemFullBleed:A,items:R,isDenseSummaryCollageThree:_,isSpecial:V,recircRiver:W,sectionTitleVariation:O,shouldDisplayDangerousDek:U,shouldEmbedFeaturedVideo:G,shouldEnableBundleComponentAnalytics:j,shouldHideBylines:z,shouldHideDangerousDek:q,shouldHideDangerousDekFirstChild:K,shouldHidePublishDate:J,shouldHideSpaceAtTop:Q,shouldUseDiscoveryTypeToken:X,shouldShowSeeMoreButton:Y,shouldUseAlternativeStyle:Z,showMoreButtonVariation:ee,summaryItemRubricVariation:te,summaryItemVariation:oe,theme:ae,variations:ie,variationName:re})=>{i.useEffect((()=>{p("SummaryCollageThree",re)}),[re]);const{formatMessage:ne}=r(),{shouldUseDenseMobileVariation:le}=ie,se=B?{shouldHideBylines:!0,hideRubricItemSummary:!0,shouldHidePublishDate:!0,shouldHideMetadataSecondary:!0,shouldHideIcon:!0,shouldHideDangerousDek:!0,hasUnderlineHed:!1,hasTighterVerticalSpacing:!0}:{},de=U&&a,me=s[ee],ce=d[O],ue=m[oe],pe="SummaryCollageThreeItem",ge=R.every((e=>"cnevideo"===e.contentType))?$:c;return i.createElement(w,{palette:ae},i.createElement(h,null,i.createElement(C,{summaryCollageColSpan:ge,dangerousHed:o,hasDangerousDek:de,hasExtraPadding:v,hasExtraBottomPadding:T,hasExtraTopPadding:x,hasMinimalSummaryItem:B,hasNoBottomPadding:D,hideVerticalBorders:F,hasTopSpacing:M&&!Q,isDenseSummaryCollageThree:_,shouldShowSeeMoreButton:Y,shouldUseAlternativeStyle:Z,hasModerateBottomMarginOnDek:E,hasNoMarginBottomLastItemHed:N,hasNoMarginBottonOnLastItem:H},o&&i.createElement(b,{as:ce,dangerousHed:o,hasIncreasedTitleSpacing:I,hasOtherTitleSpacing:P,shouldUseAlternativeStyle:Z}),de&&i.createElement(f,{dangerouslySetInnerHTML:{__html:a},shouldUseDiscoveryTypeToken:X}),R.map(((e,t)=>{const a=G&&e?.image?.scriptUrl,r=l.addDataSectionTitleAttribute(j,o,t),n=0===t?K:q;return a?i.createElement(S,{as:u,"data-testid":pe,analyticsDataAttribute:r,hasBorder:k,isFeatured:0===t,item:e,key:e.copilotID,scriptUrl:e.image.scriptUrl,isDenseSummaryCollageThree:_,shouldUseAlternativeStyle:Z}):i.createElement(S,{as:(!le||0===t)&&ue,"data-testid":pe,...e,analyticsDataAttribute:r,hasExtraPadding:v,hideRubricItemSummary:L,shouldHideDangerousDek:n,key:t,hedTag:"h3",recircRiver:W,rubricVariation:te,shouldHideBylines:z,...se,isPrimaryItemFullBleed:A,index:t,hasMinimalSummaryItem:B,isSpecial:V,shouldUseAlternativeStyle:Z,shouldHidePublishDate:J,shouldUseDenseMobileVariation:le},le&&t>0&&i.createElement(g,{key:t,contributors:e.contributors,image:e.image,dangerousHed:e.dangerousHed,dangerousDek:!q&&e.dangerousDek,date:!J&&e.date,rubric:e.rubric,url:e.url}))})),Y&&i.createElement(y,null,i.createElement(me,{btnStyle:"outlined",label:t||ne(n.seeMore),ariaLabel:t||ne(n.seeMore),href:e,inputKind:"link",isSpecial:V})))))},v=$(s);k.propTypes={buttonUrl:a.string,className:a.string,customTextForSeeMoreButton:a.string,dangerousDek:a.string,dangerousHed:a.string,desktopFeatureColSpan:a.oneOf(["use8","use9"]),desktopFeatureColSpanForVideo:a.oneOf(["use8","use9"]),hasBorder:a.bool,hasExtraBottomPadding:a.bool,hasExtraPadding:a.bool,hasExtraTopPadding:a.bool,hasIncreasedTitleSpacing:a.bool,hasMinimalSummaryItem:a.bool,hasModerateBottomMarginOnDek:a.bool,hasNoBottomPadding:a.bool,hasNoMarginBottomLastItemHed:a.bool,hasNoMarginBottonOnLastItem:a.bool,hasOtherTitleSpacing:a.bool,hasTopSpacing:a.bool,hideRubricItemSummary:a.bool,hideVerticalBorders:a.bool,isDenseSummaryCollageThree:a.bool,isPrimaryItemFullBleed:a.bool,isSpecial:a.bool,items:a.arrayOf(a.shape(m.propTypes)).isRequired,recircRiver:a.string,sectionTitleVariation:a.string,shouldDisplayDangerousDek:a.bool,shouldEmbedFeaturedVideo:a.bool,shouldEnableBundleComponentAnalytics:a.bool,shouldHideBylines:a.bool,shouldHideDangerousDek:a.bool,shouldHideDangerousDekFirstChild:a.bool,shouldHidePublishDate:a.bool,shouldHideSpaceAtTop:a.bool,shouldShowSeeMoreButton:a.bool,shouldUseAlternativeStyle:a.bool,shouldUseDiscoveryTypeToken:a.bool,showMoreButtonVariation:a.oneOf(v),summaryItemRubricVariation:a.string,summaryItemVariation:c.propTypes.summaryItemVariation,theme:a.oneOf(["standard","inverted","special"]),variationName:a.string,variations:a.shape({shouldUseDenseMobileVariation:a.bool})},k.defaultProps={buttonUrl:"",desktopFeatureColSpan:"use8",desktopFeatureColSpanForVideo:"use8",hasBorder:!0,hasExtraBottomPadding:!1,hasExtraPadding:!1,hasExtraTopPadding:!1,hasIncreasedTitleSpacing:!1,hasMinimalSummaryItem:!1,hasModerateBottomMarginOnDek:!1,hasNoBottomPadding:!1,hasNoMarginBottomLastItemHed:!1,hasNoMarginBottonOnLastItem:!1,hasOtherTitleSpacing:!1,hasTopSpacing:!1,hideVerticalBorders:!1,isPrimaryItemFullBleed:!1,isSpecial:!1,sectionTitleVariation:"LineAboveLineBelowTextCenter",shouldEmbedFeaturedVideo:!1,shouldHideBylines:!1,shouldHideDangerousDek:!1,shouldHideDangerousDekFirstChild:!1,shouldHidePublishDate:!0,shouldHideSpaceAtTop:!1,shouldShowSeeMoreButton:!1,shouldUseAlternativeStyle:!1,shouldUseDiscoveryTypeToken:!1,showMoreButtonVariation:"UtilityInverted",summaryItemVariation:"TextBelowLeft",theme:"standard",variations:{shouldUseDenseMobileVariation:!1}},k.displayName="SummaryCollageThree",e.exports=k},66341:(e,t,o)=>{const{asConfiguredComponent:a}=o(12892);e.exports=a(o(38755),"SummaryCollageThree")},7313:(e,t,o)=>{const a=o(3442);t.A=(0,a.defineMessages)({seeMore:{id:"SummaryCollageThree.seeMore",defaultMessage:"See More Videos",description:"label text for see more button"}})},38755:(e,t,o)=>{const{asVariation:a}=o(81372),i=o(92534);i.DenseMobile=a(i,"DenseMobile",{shouldUseDenseMobileVariation:!0}),e.exports=i},73370:(e,t,o)=>{const a=o(5556),i=o(96540),{useState:r,useEffect:n}=o(96540),l=o(88055),s=o(22539),d=o(74992),{getPropsForSummaryItemFeatured:m}=(o(29237),o(6518)),{componentTracking:c}=o(90090),{SummaryCollageTweleveSummaryListItem:u,SummaryCollageTweleveWrapper:p,SummaryCollageTweleveMainItem:g,SummaryCollageTweleveUnderMainItem:h,SummaryCollageTweleveSummaryList:y,SummaryCollageTweleveGrid:b,SummaryCollageTweleveGridItemList:f,SummaryCollageTweleveGridItemListButtonWrapper:C,SummaryCollageTweleveSummaryCarouselWrapper:S,SummaryCollageTweleveSummaryCarousel:$}=o(73593),w=o(99906),{trackComponent:k}=o(92716),v=o(88456),T=({curatedSearchHed:e,dangerousDek:t,dangerousHed:o,featuredDangerousHed:a,featuredFooter:S,hasUnderlineHed:$,hideRubricItemSummary:T,listItemsLimit:x,isCenterAlignedWithTopDividerOnly:I,items:B,rightColumnFeature:E,recircRiver:D,sectionTitleVariation:H,shouldUseFeaturedTitleAndFooter:N,shouldEnableBundleComponentAnalytics:P,shouldHideBylines:M,shouldHideDangerousDekInSummaryList:L,shouldLimitListItemsOnMobile:F,shouldUseDekAsHed:A,summaryListSummaryItemVariation:R,summaryListHed:_,summaryItemRubricVariation:V,summaryItemVariation:W,summarySectionTitleVariation:O,trackingNamespace:U})=>{const[G,j]=i.useState(!0);i.useEffect((()=>{k("SummaryCollageTweleve")}),[]);const z=A?t:N&&a||o,q=_||e,K=!!z,[J,Q]=r(6);let X={};E&&(X={hasFeatured:!0,summaryItemFeatured:E}),n((()=>{F&&window.innerWidth<w.minThresholds.xl&&Q(x)}),[x,F]);const Y=l(B),Z=c.addDataSectionTitleAttribute(P,U?.hero||o),ee=c.addDataSectionTitleAttribute(P,U?.under||o),te=Y.slice(4,6),oe=Y.slice(11,12)[0],ae={clickHandler:{},hasUnderlineHed:!1,hideRubricItemSummary:T,recircRiver:D},{featuredProps:ie}=m({item:oe,index:5,sharedSummaryItemProps:ae,...X,shouldHoldImageSpace:!0});return i.createElement(b,null,i.createElement(p,null,i.createElement(g,{...Y[0],as:d.TextBelowLeft,analyticsDataAttribute:Z,hideRubricItemSummary:!1,recircRiver:D,shouldHideBylines:M,shouldHideDangerousDek:!1,shouldHidePublishDate:!0,hasUnderlineHed:!1}),i.createElement(u,{hasUnderHeroItem:!0,hideVerticalBorders:!0,as:s.Collection,dangerousHed:o,shouldEnableBundleComponentAnalytics:P,shouldHideDangerousDek:!0,items:Y.slice(1,4),sectionTitleVariation:H,summaryItemVariation:W,shouldHideBylines:M,shouldHidePublishDate:!0,trackingNamespace:U?.aside,recircRiver:D,hasUnderlineHed:!1,rubricVariation:V}),te.map(((e,t)=>i.createElement(h,{key:`underHereItem-${t}`,...e,as:d.SideBySideThirdsImageRight,analyticsDataAttribute:ee,hideRubricItemSummary:!1,recircRiver:D,shouldHideBylines:M,shouldHidePublishDate:!0,hasUnderlineHed:!1})))),i.createElement(f,{hasHed:K,isCenterAlignedWithTopDividerOnly:I},i.createElement(y,{...X,displayHed:z,dangerousHed:q,footerWithLink:N?S:{},hasUnderlineHed:$,hideRubricItemSummary:!1,shouldEnableBundleComponentAnalytics:P,shouldHideDangerousDek:L,shouldHidePublishDate:!0,shouldHoldImageSpace:!1,items:B.slice(6,6+J),sectionTitleVariation:O,summaryItemVariation:R||W,recircRiver:D,shouldHideBylines:!0,trackingNamespace:U?.rightRail}),!1,i.createElement(C,null,F&&i.createElement(v.Primary,{className:"button--show-list",onClickHandler:()=>{Q(G?6:x),j(!G)},label:G?"Show More":"Show Less",inputKind:"button"}))))};T.propTypes={className:a.string,curatedSearchHed:a.string,dangerousDek:a.string,dangerousHed:a.string,featuredDangerousHed:a.string,featuredFooter:a.shape({link:a.string,label:a.string}),hasUnderlineHed:a.bool,hideRubricItemSummary:a.bool,hideVerticalBorders:a.bool,isCenterAlignedWithTopDividerOnly:a.bool,items:a.arrayOf(a.shape(d.propTypes)),listItemsLimit:a.number,recircRiver:a.string,rightColumnFeature:a.shape({ctaUrl:a.string,header:a.string,ctaTextLabel:a.string,itemIndex:a.number,hideOnMobile:a.bool,overrideFeaturedLinks:a.bool}),sectionTitleVariation:a.string,shouldEnableBundleComponentAnalytics:a.bool,shouldHideBylines:a.bool,shouldHideDangerousDek:a.bool,shouldHideDangerousDekInFeaturedItems:a.bool,shouldHideDangerousDekInSummaryList:a.bool,shouldLimitListItemsOnMobile:a.bool,shouldUseDekAsHed:a.bool,shouldUseFeaturedTitleAndFooter:a.bool,summaryItemRubricVariation:a.string,summaryItemVariation:s.propTypes.summaryItemVariation,summaryListHed:a.string,summaryListSummaryItemVariation:a.string,summarySectionTitleVariation:a.string,trackingNamespace:a.object},T.defaultProps={hideRubricItemSummary:!1,hideVerticalBorders:!1,items:[],listItemsLimit:6,sectionTitleVariation:"TextLeft",shouldHideBylines:!1,shouldHideDangerousDek:!0,shouldHideDangerousDekInFeaturedItems:!1,shouldHideDangerousDekInSummaryList:!0,shouldLimitListItemsOnMobile:!1,shouldUseDekAsHed:!1,shouldUseFeaturedTitleAndFooter:!1,summaryItemVariation:"SideBySideThirdsImageRight",summaryListSummaryItemVariation:null,summarySectionTitleVariation:"TextLeft"},T.displayName="SummaryCollageTweleve",e.exports=T},99383:(e,t,o)=>{const{asConfiguredComponent:a}=o(12892),i=o(73370);e.exports=a(i,"SummaryCollageTweleve")},73593:(e,t,o)=>{const{default:a}=o(75999),{calculateSpacing:i,getColorToken:r,minScreen:n,minMaxScreen:l,maxScreen:s,getTypographyStyles:d}=o(26865),{applyGridSpacing:m,cssVariablesGrid:c}=o(1123),{GridWrapper:u,GridItem:p}=o(40653),{cssVariablesCollage:g,universalGridCore:h}=o(89085),{RubricWrapper:y}=o(6613),{SectionTitleHed:b}=o(33500),{SummaryListTitle:f}=o(63637),C=o(43709),{CarouselSectionTitle:S,SummaryCarouselRow:$}=o(34751),w=o(22539),{SummaryItemHedBase:k}=o(36211),{BREAKPOINTS:v}=o(96472),{SummaryItemFeaturedWrapper:T,FeaturedTitle:x,FeaturedLink:I}=o(56503),{SummaryItemDek:B,SummaryItemHedLink:E,SummaryItemContent:D,SummaryItemWrapper:H,SummaryItemAssetContainer:N}=o(68116),P=a.div.withConfig({displayName:"SummaryCollageTweleveWrapper"})`
  ${h()}
  ${g()}
  ${m("padding")}
  ${f} {
    margin-bottom: 0;
  }

  ${b} {
    padding-left: 0;
  }
  grid-column: 1 / -1;

  &&& {
    grid-template-columns: repeat(4, 1fr);
    grid-row-gap: ${i(0)};
    order: 1;
    padding-top: 0;
    padding-right: 0;
    padding-left: 0;
    ${n(v.lg)} {
      grid-column-gap: var(--grid-gap);
      grid-column: 1 / span 9;
      grid-row: 1 / span 3;
      grid-template-columns: repeat(9, 1fr);
      grid-template-rows:
        minmax(${i(5)}, auto) minmax(
          ${i(5)},
          auto
        )
        1fr;
      grid-row-gap: ${i(0)};
    }
  }
  ${s(v.md)} {
    .summary-item:first-child {
      padding-bottom: ${i(2.5)};
    }
  }

  .summary-item:last-child {
    align-self: start;
    border-bottom: 1px solid
      ${r("colors.discovery.body.white.border")};
    padding-bottom: ${i(2.5)};
  }

  .summary-item__content {
    padding-top: ${i(2.5)};
  }
  ${u} {
    border-top: none;
  }
`,M=a.div.withConfig({displayName:"SummaryCollageTweleveMainItem"})`
  && {
    grid-column: 1 / -1;
    ${n(v.lg)} {
      grid-column: 4 / 10;
      border-bottom: 0;
      padding-bottom: ${i(3)};
    }

    img {
      object-fit: cover;
      object-position: top;
    }
  }

  .summary-item__hed {
    ${d("typography.definitions.discovery.hed-feature")};
    color: ${r("colors.discovery.body.white.heading")};
  }
  ${n(v.lg)} {
    grid-column: 4 / -1;
  }

  .summary-item__dek {
    display: block;
    ${d("typography.definitions.discovery.description-core")};
    color: ${r("colors.discovery.body.white.description")};
  }

  .summary-item__content {
    padding-bottom: 0;
  }

  .summary-item__image-link {
    padding-right: 0;

    @media (min-width: 0) and (max-width: calc(${v.lg} - 1px)) {
      margin-right: -${i(3)};
      margin-left: -${i(3)};
    }
  }

  .summary-item__byline {
    margin-bottom: 0;
  }
  ${y}.summary-item__rubric {
    margin-bottom: ${i(2)};
    @media (min-width: 0) and (max-width: calc(${v.lg} - 1px)) {
      margin-bottom: ${i(1.5)};
    }
    color: ${r("colors.discovery.body.white.context-signature")};
  }

  .summary-item:first-child {
    padding-bottom: ${i(2.5)};
  }
`,L=a.div.withConfig({displayName:"SummaryCollageTweleveSummaryListItem"})`
  && {
    grid-column: 1 / -1;
    margin: 0;
    padding: 0;

    .summary-item {
      margin: 0 0 ${i(2)};
      padding: ${i(2.5)} 0;
      ${n(v.lg)} {
        position: relative;
        margin-bottom: 0;
        overflow: hidden;
      }

      &:first-child {
        ${n(v.lg)} {
          padding-top: 0;
        }
        ${s(v.md)} {
          padding-top: ${i(2.5)};
        }
      }

      &:last-child {
        ${l(0,v.md)} {
          margin-bottom: 0;
          padding-bottom: 0;
        }

        ${l(0,v.lg)} {
          &::after {
            display: none;
          }
        }
      }

      .summary-item__hed {
        ${d("typography.definitions.discovery.hed-core-primary")}
        color:  ${r("colors.discovery.body.white.heading")};
      }

      .summary-item__metadata-primary,
      .summary-item__metadata-secondary {
        display: none;
      }
    }
  }

  && {
    ${n(v.lg)} {
      grid-column: 9 / -1;
      margin-left: calc(var(--border-offset) * -1);
      padding-left: var(--border-offset);
      width: calc(100% + var(--border-offset));
    }
    ${({hideVerticalBorders:e})=>e&&"&&& {\n    border-left: 0;\n    padding-left: 0;\n    }"}

    ${({hasUnderHeroItem:e})=>e&&"grid-row-end: span 3;"}

.summary-item:last-child {
      @media (min-width: 0) and (max-width: calc(${v.lg} - 1px)) {
        border-bottom: none;
        padding-bottom: ${i(1)};
      }

      @media (min-width: 0) and (max-width: calc(${v.md} - 1px)) {
        padding-bottom: ${i(2)};
      }
    }
    ${n(v.lg)} {
      grid-column: 1 / span 3;
      grid-row-start: 1;
      margin: 0 calc(var(--border-offset) * -1) 0 0;
      padding-right: var(--border-offset);
      padding-left: 0;
    }

    @media (min-width: 0) and (max-width: calc(${v.lg} - 1px)) {
      margin-bottom: ${i(2)};
    }

    @media (min-width: 0) and (max-width: calc(${v.lg} - 1px)) {
      margin-bottom: 0;
    }

    .summary-item__hed {
      /* TOFIX: Lots of overrides happening here, this reassigns the default token for .summary-item__hed */
      ${d("typography.definitions.discovery.hed-core-primary")}
    }

    .summary-item__dek {
      display: block;
    }

    .summary-item--has-border {
      margin-bottom: 0;
    }

    .summary-item__content {
      padding-bottom: 0;
    }

    .summary-item--has-rule .summary-item__hed-link::after {
      display: block;
    }
  }
`,F=a.div.withConfig({displayName:"SummaryCollageTweleveUnderMainItem"})`
  grid-column: 1 / -1;
  border-top: 1px solid ${r("colors.discovery.body.white.border")};
  border-bottom: none;
  ${n(v.lg)} {
    grid-column: 4 / -1;
  }

  &.summary-item {
    .summary-item__hed {
      margin-bottom: ${i(1)};
      ${d("typography.definitions.discovery.hed-core-secondary")};
      color: ${r("colors.discovery.body.white.heading")};
    }

    &:first-of-type {
      padding-bottom: ${i(2.5)};
    }
  }

  .summary-item__dek {
    display: block;
  }

  .summary-item__asset-container {
    display: grid;
    align-self: baseline;
    padding-top: ${i(2.5)};
  }
  ${D} {
    padding-bottom: 0;
  }
`,A=a(w.Collection).withConfig({displayName:"SummaryCollageTweleveSummaryList"})`
  &&& {
    order: 3;
    margin: 0;
    border-top: none;
    padding: 0;

    ${n(v.lg)} {
      grid-column: 10 / span 3;
      grid-row: 2 / span 2;
      margin-left: calc(var(--border-offset) * -1);
      padding-right: 0;
      padding-left: var(--border-offset);
      width: calc(100% + var(--border-offset));
      height: 100%;
    }

    /* reset width of child elements */
    &: {
      width: auto;
    }
    ${f} {
      padding-top: 0;
      padding-bottom: 0;
      @media (min-width: 0) and (max-width: calc(${v.lg} - 1px)) {
        margin-top: ${i(3)};
        margin-bottom: ${i(3)};
        padding-top: ${i(.5)};
        padding-bottom: ${i(.5)};
      }
    }

    .summary-list__item {
      grid-template-areas: 'content image';
      grid-template-columns: 1fr 75px;
      padding-top: ${i(2.5)};
      padding-bottom: ${i(2.5)};

      ${N} {
        display: none;
      }

      &:first-of-type {
        ${n(v.lg)} {
          border-top: 1px solid
            ${r("colors.discovery.body.white.border")};
          padding-top: 0;
        }
      }

      &:last-of-type {
        @media (min-width: 0) and (max-width: calc(${v.lg} - 1px)) {
          border-bottom: none;
          padding-bottom: 0;
        }
      }

      &.summary-item--has-border {
        margin-bottom: 0;
      }

      &.summary-item--layout-placement-side-by-side {
        grid-column-gap: var(--grid-gap);
      }

      .summary-item__image-link {
        align-self: start;
        max-width: 75px;
        height: auto;
      }

      .summary-item__hed {
        margin-bottom: 0;
      }
    }
    ${({displayHed:e})=>!e&&` && {\n        order: 2;\n\n        ${n(v.lg)} {\n          grid-row: 1 / span 3;\n        }\n    \n        .summary-list__item {\n          &:first-of-type {\n              border-top: none;\n          }\n        }\n      }\n    `}
  }
`,R=a.div.withConfig({displayName:"SummaryCollageTweleveGridItemList"})`
  ${({isCenterAlignedWithTopDividerOnly:e,theme:t})=>e&&`${u}{\n      ${p} {\n        .summary-list__items {\n          ${T} {\n            border-bottom: 1px solid ${r(t,"colors.discovery.body.white.border")};\n            ${E} {\n              ${k} {\n                text-transform: capitalize;\n                line-height: 1.45em;\n                ${d(t,"typography.definitions.discovery.hed-core-secondary")};\n                color: ${r("colors.discovery.body.white.heading")};\n                padding-top: 0;\n              }\n            }\n\n            ${B} {\n              ${d(t,"typography.definitions.discovery.description-core")};\n              padding-bottom: 8px;\n              text-transform: none;\n              color: ${r(t,"colors.discovery.body.white.description")};\n            }\n\n            ${x} {\n              color:\n              ${r(t,"colors.consumption.lead.standard.context-signature")};\n              ${d(t,"typography.definitions.globalEditorial.context-primary")};\n              text-align: center;\n              padding-top: 20px;\n              border-bottom: none;\n              padding-bottom: 0;\n            }\n\n            ${I} {\n              padding-top:24px;\n              padding-bottom: 24px;\n              color: ${r(t,"colors.discovery.body.white.description")};\n            }\n            .summary-item__rubric{\n              display:none;\n            }\n          }\n        }\n      }\n    }`}

  grid-column: 1 / -1;
  order: ${({hasHed:e})=>e?3:2};

  ${n(v.lg)} {
    grid-column: 10 / span 3;
    grid-row: ${({hasHed:e})=>e?"2 / span 2":"1 / span 3"};
  }

  .summary-list__item--before-hidden {
    border-bottom: none;
  }
  ${E} {
    ${k} {
      ${d("typography.definitions.discovery.hed-bulletin-primary")};
      color: ${r("colors.discovery.body.white.heading")};
    }
  }
`,_=a.div.withConfig({displayName:"SummaryCollageTweleveGridItemListButtonWrapper"})`
  display: flex;
  align-items: center;
  justify-content: center;

  ${n(v.lg)} {
    display: none;
  }

  .button--show-list {
    margin-top: ${i(4)};
  }
`,V=a.div.withConfig({displayName:"SummaryCollageTweleveSummaryCarouselWrapper"})`
  ${({theme:e})=>`${T} {\n    border-bottom: 1px solid ${r(e,"colors.discovery.body.white.border")};\n  ${E} {\n    ${k} {\n      text-transform: capitalize;\n      line-height: 1.45em;\n      ${d(e,"typography.definitions.discovery.hed-core-secondary")};\n      color: ${r("colors.discovery.body.white.heading")};\n      padding-top: 0;\n    }\n  }\n  ${B} {\n    ${d(e,"typography.definitions.discovery.description-core")};\n    padding-bottom: 8px;\n    text-transform: none;\n    color: ${r(e,"colors.discovery.body.white.description")};\n  }\n  ${x} {\n    color:\n    ${r(e,"colors.consumption.lead.standard.context-signature")};\n    ${d(e,"typography.definitions.globalEditorial.context-primary")};\n    text-align: center;\n    padding-top: 20px;\n    border-bottom: none;\n    padding-bottom: 0;\n    border-top: 1px solid;\n    border-top-color: ${r(e,"colors.discovery.body.white.border")};\n  }\n  ${I} {\n    padding-top:24px;\n    padding-bottom: 24px;\n    color: ${r(e,"colors.discovery.body.white.description")};\n  }\n  .summary-item__asset-container{\n    margin-left: 57px;\n    margin-right: 57px;\n  }\n  ${n(v.md)} {\n    display: none;\n  }\n  ${y}.summary-item__rubric {\n    display: block;\n  }\n  ${H}{\n    grid-template-rows: auto;\n    ${D}{\n      grid-row: 1;\n    }\n    ${N}{\n      grid-row: 2;\n      max-width: 100%;\n    }\n  }\n}`}
  ${n(v.md)} {
    display: none;
  }
  ${y}.summary-item__rubric {
    display: block;
  }
  ${H} {
    grid-template-rows: auto;
    ${y} {
      grid-row: 1;
    }
    ${D} {
      grid-row: 2;
    }
  }

  .summary-item__rubric {
    display: none;
  }
  ${S} {
    margin: ${i(4)} 0 0 auto;
    padding-top: 0;
    padding-bottom: 0;
  }
  ${$} {
    padding-right: 0;
    padding-left: 0;
  }
`,W=a(C).withConfig({displayName:"SummaryCollageTweleveSummaryCarousel"})``,O=a.div.withConfig({displayName:"SummaryCollageTweleveGrid"})`
  ${c()}
  ${g()}
  ${m("padding")}

  display: grid;
  grid-template-columns: repeat(4, 1fr);
  column-gap: var(--grid-gap);
  margin: 0 auto;
  width: 100%;
  max-width: ${v.xxl};
  row-gap: 0;

  ${n(v.md)} {
    grid-template-columns: repeat(12, 1fr);
  }

  ${n(v.lg)} {
    grid-template-rows: minmax(${i(4)}, auto) repeat(2, 1fr);
  }

  ${E} {
    ${k} {
      margin-bottom: ${i(1)};
    }
  }
  ${M} {
    ${E} {
      ${k} {
        margin-bottom: ${i(1)};
        @media (min-width: 0) and (max-width: calc(${v.lg} - 1px)) {
          margin-bottom: ${i(.5)};
        }
      }
    }
    ${B} {
      ${d("typography.definitions.discovery.description-feature")};
      margin-bottom: ${i(2)};
      @media (min-width: 0) and (max-width: calc(${v.lg} - 1px)) {
        margin-bottom: ${i(1)};
      }
    }
  }
  ${F} {
    padding-bottom: ${i(2.5)};
  }
`;e.exports={SummaryCollageTweleveMainItem:M,SummaryCollageTweleveSummaryListItem:L,SummaryCollageTweleveUnderMainItem:F,SummaryCollageTweleveWrapper:P,SummaryCollageTweleveSummaryList:A,SummaryCollageTweleveGrid:O,SummaryCollageTweleveGridItemList:R,SummaryCollageTweleveGridItemListButtonWrapper:_,SummaryCollageTweleveSummaryCarouselWrapper:V,SummaryCollageTweleveSummaryCarousel:W}},59966:(e,t,o)=>{const a=o(96540),i=o(5556),{renderToStaticMarkup:r}=o(65848),{useIntl:n}=o(3442),l=o(56165).A,s=o(88122),d=o(78141),m=o(59269),c=o(24277),{RenderRatings:u}=o(27234),{SpotlightMainFeatureGrid:p,SpotlightMainFeatureHeader:g,SpotlightRatingWrapper:h,SpotlightMainFeatureByline:y,SpotlightMainFeatureContent:b,SpotlightMainFeatureCover:f,SpotlightMainFeatureCoverImage:C,SpotlightMainFeatureCoverImageWrapper:S,SpotlightMainFeatureCredit:$,SpotlightMainFeatureLink:w,SpotlightMainFeatureBottomWrapper:k}=o(48665),{componentTracking:v}=o(90090),{trackNavigationEvent:T}=o(14307),{SpotlightSectionTitle:x,SpotlightDangerousBottomDek:I}=o(23555),B="Author Spotlight/Story",E=({bookmarkId:e,contentType:t,contributors:o,copilotID:i,customizedContinueReadingText:E,dangerousDek:D,dangerousHed:H,hasBookmark:N,hasCustomPadding:P,hasMarginTopOnMobile:M,hasRating:L,hasSpecialStyleForFeatureLink:F,hasRoundedCorners:A,hedTag:R,image:_,iconBookmarkOnClickHandler:V,isDotClickable:W,isImageOnRight:O,rating:U,related:G,reviewsCount:j,rubric:z,sectionTitleDangerousHed:q,showSectionTitleInsideContent:K,sectionTitleVariation:J,selectedStories:Q,selectedStoriesHeadline:X,selectedStoriesImageWidth:Y,shouldUseDekForselectedStoriesHeadline:Z,shouldHideDangerousDek:ee,shouldHaveLargerFeaturedImage:te,shouldHideSelectedStoriesHeadline:oe,shouldHideFeatureItemHeader:ae,shouldHideFeatureItemByline:ie,shouldHideSelectedStoriesByline:re,shouldHideFeatureItemCaption:ne,shouldLazyLoadCoverImage:le,shouldUseDropCap:se=!1,hasAdditionalDropcapStyling:de,shouldShowDangerousBottomDek:me,shouldShowSelectedStoriesBelowInMobile:ce,shouldShowStackedRatingsCard:ue,stackedRatingsCardProps:pe,snowplowEvent:ge,summaryItemVariation:he,summaryItemVariationWithNoAssest:ye,template:be,url:fe,showItemsAsList:Ce,signalType:Se,actionBarConfig:$e,shouldHideCustmizeText:we})=>{const ke=n(),ve="spotlight-story"===be?`Story Spotlight/${z.name}`:`Author Spotlight/${H}`,Te=(e=!1)=>{const t=v.addDataSectionTitleAttribute(!0,ve,0);return e&&(t["data-section-title"]=`${t["data-section-title"]}-image`),{...t,href:fe}},xe={dangerousHed:q,className:"SpotlightSectionTitle"},Ie={...ge&&ge,subject:"summary_spotlight",type:"click"};return a.createElement(p,null,a.createElement(f,null,K&&a.createElement(x,{as:c[J],shouldUseDekForselectedStoriesHeadline:Z,showSectionTitleInsideContent:K,...xe,template:be}),!ae&&a.createElement(g,{"data-testid":"SpotlightMainFeatureHeader",as:R,dangerouslySetInnerHTML:{__html:r(a.createElement("a",{...Te()},H))},onClick:()=>T({...Ie,placement:"hero",items:[{content_title:H,content_url:window&&window.location.origin+fe,content_id:i,content_type:t}]}),template:be}),!ce&&a.createElement(m,{snowplowEvent:Ie,items:Q,shouldHideSelectedStoriesHeadline:oe,sectionTitleVariation:J,selectedStoriesHeadline:X,shouldUseDekForselectedStoriesHeadline:Z,shouldHideDangerousDek:ee,isDotClickable:W,trackingNamespace:B,actionBarConfig:$e}),a.createElement(h,{hasCustomPadding:P},a.createElement(S,{...Te(!0),tabIndex:"-1",onClick:()=>T({...Ie,placement:"hero",items:[{content_title:H,content_url:window&&window.location.origin+fe,content_id:i,content_type:t}]})},a.createElement(C,{"data-testid":"SpotlightCoverImage",template:be,shouldHaveLargerFeaturedImage:te,isLazy:le,..._,hasRoundedCorners:A,signalType:Se,actionBarConfig:$e})),L&&u(U,pe.ratingMethod,j,N,e,V)),!ie&&a.createElement(y,{"data-testid":"SpotlightAuthorName",contributors:o,template:be}),!ne&&a.createElement($,{"data-testid":"SpotlightMainFeatureCredit",dangerousCaptionText:"spotlight-contributor"===be?"":_.caption,dangerousCredit:_.credit,template:be})),a.createElement(a.Fragment,null,a.createElement(b,{"data-testid":"SpotlightMainFeatureContent",dangerouslySetInnerHTML:{__html:D+("spotlight-contributor"===be||we?"":r(a.createElement(w,{tabIndex:"-1",...Te(),dangerouslySetInnerHTML:{__html:E||ke.formatMessage(l.continueReadingText)}})))},shouldUseDropCap:se,hasAdditionalDropcapStyling:de,hasMarginTopOnMobile:M,template:be,hasSpecialStyleForFeatureLink:F,hasCustomPadding:P}),a.createElement(d,{snowplowEvent:Ie,items:Q,sectionTitleVariation:J,selectedStoriesHeadline:X,shouldUseDekForselectedStoriesHeadline:Z,stackedRatingsCardProps:pe,shouldShowStackedRatingsCard:ue,shouldHideSelectedStoriesByline:re,shouldHideSelectedStoriesHeadline:oe,shouldHideDangerousDek:ee,summaryItemVariation:O?he:void 0,trackingNamespace:B,isImageOnRight:O,selectedStoriesImageWidth:Y,actionBarConfig:$e}),ce&&a.createElement(m,{snowplowEvent:Ie,items:Q,shouldHideSelectedStoriesHeadline:oe,stackedRatingsCardProps:pe,shouldShowStackedRatingsCard:ue,sectionTitleVariation:J,selectedStoriesHeadline:X,shouldUseDekForselectedStoriesHeadline:Z,shouldHideDangerousDek:ee,isDotClickable:W,trackingNamespace:B}),a.createElement(k,null,a.createElement(s,{items:G,...me&&X&&{shouldShowDangerousBottomDek:me},summaryItemVariation:he,summaryItemVariationWithNoAssest:ye,template:be,trackingNamespace:ve,showItemsAsList:Ce,actionBarConfig:$e}),me&&X&&a.createElement(I,{dangerouslySetInnerHTML:{__html:X},hasEnhancedTopSpacing:me}))))};E.propTypes={actionBarConfig:i.object,bookmarkId:i.string,contentType:i.string,contributors:i.shape({author:i.shape({items:i.arrayOf(i.shape({dangerousBio:i.string,dangerousTitle:i.string,name:i.string,socialMedia:i.array,url:i.string}))})}).isRequired,copilotID:i.string,customizedContinueReadingText:i.string,dangerousDek:i.string.isRequired,dangerousHed:i.string.isRequired,hasAdditionalDropcapStyling:i.bool,hasBookmark:i.bool,hasCustomPadding:i.bool,hasMarginTopOnMobile:i.bool,hasRating:i.bool,hasRoundedCorners:i.bool,hasSpecialStyleForFeatureLink:i.bool,hedTag:i.string,iconBookmarkOnClickHandler:i.func,image:i.object.isRequired,isDotClickable:i.bool,isImageOnRight:i.bool,rating:i.number,related:i.arrayOf(i.shape({dangerousBio:i.string,dangerousTitle:i.string,name:i.string,socialMedia:i.array,url:i.string})),reviewsCount:i.number,rubric:i.shape({name:i.string}),sectionTitleDangerousHed:i.string,sectionTitleVariation:i.string,selectedStories:i.arrayOf(i.shape({dangerousBio:i.string,dangerousTitle:i.string,name:i.string,socialMedia:i.array,url:i.string})),selectedStoriesHeadline:i.string,selectedStoriesImageWidth:i.number,shouldHaveLargerFeaturedImage:i.bool,shouldHideCustmizeText:i.bool,shouldHideDangerousDek:i.bool,shouldHideFeatureItemByline:i.bool,shouldHideFeatureItemCaption:i.bool,shouldHideFeatureItemHeader:i.bool,shouldHideSelectedStoriesByline:i.bool,shouldHideSelectedStoriesHeadline:i.bool,shouldLazyLoadCoverImage:i.bool,shouldShowDangerousBottomDek:i.bool,shouldShowSelectedStoriesBelowInMobile:i.bool,shouldShowStackedRatingsCard:i.bool,shouldUseDekForselectedStoriesHeadline:i.bool,shouldUseDropCap:i.bool,showItemsAsList:i.bool,showSectionTitleInsideContent:i.bool,signalType:i.string,snowplowEvent:i.object,stackedRatingsCardProps:i.object,summaryItemVariation:i.string,summaryItemVariationWithNoAssest:i.string,template:i.oneOf(["spotlight-story","spotlight-contributor","spotlight-article"]),url:i.string.isRequired},E.defaultProps={hasAdditionalDropcapStyling:!1,hasMarginTopOnMobile:!1,hasRating:!1,hasSpecialStyleForFeatureLink:!1,isDotClickable:!1,isImageOnRight:!1,related:[],sectionTitleVariation:"TextCenter",selectedStories:[],shouldHaveLargerFeaturedImage:!1,shouldHideFeatureItemByline:!1,shouldHideFeatureItemCaption:!1,shouldHideFeatureItemHeader:!1,shouldHideSelectedStoriesByline:!1,shouldHideSelectedStoriesHeadline:!1,shouldLazyLoadCoverImage:!1,shouldShowSelectedStoriesBelowInMobile:!1,shouldShowStackedRatingsCard:!1,shouldUseDekForselectedStoriesHeadline:!1,shouldUseDropCap:!1},e.exports=E},48665:function(e,t,o){var a=this&&this.__importDefault||function(e){return e&&e.__esModule?e:{default:e}};Object.defineProperty(t,"__esModule",{value:!0}),t.SpotlightMainFeatureBottomWrapper=t.SpotlightMainFeatureLink=t.SpotlightMainFeatureContent=t.SpotlightMainFeatureCredit=t.SpotlightMainFeatureByline=t.SpotlightMainFeatureCoverImageWrapper=t.SpotlightMainFeatureCoverImage=t.SpotlightRatingWrapper=t.SpotlightMainFeatureCover=t.SpotlightMainFeatureHeader=t.SpotlightMainFeatureGrid=void 0;const i=a(o(86659)),r=o(40653),{default:n,css:l}=o(75999),{calculateSpacing:s,getColorStyles:d,getTypographyStyles:m,minMaxScreen:c,minScreen:u,maxScreen:p}=o(26865),{BREAKPOINTS:g}=o(96472),{maxThresholds:h}=o(99906),y=o(86157),{ResponsiveImageContainer:b}=o(7228),f=o(52540),C=o(14760),{BaseLink:S}=o(76955),{MetaData:$}=o(1817),w=n(i.default.NoMarginsTwoUp).withConfig({displayName:"SummarySpotlightGrid"})`
  /* up to md screens, we should not render a grid  */
  ${p(`${h.lg}px`)} {
    && {
      display: unset;
    }
  }

  > ${r.GridItem} {
    :nth-of-type(1) {
      text-align: center;
    }

    :nth-of-type(2) {
      display: flex;
      flex-direction: column;
      justify-content: space-between;

      ${u(g.xxl)} {
        grid-column: span 5;
      }
    }
  }
`;t.SpotlightMainFeatureGrid=w;const k=n.h2.withConfig({displayName:"SpotlightMainFeatureHeader"})`
  margin: 0 auto;
  padding-bottom: ${s(3)};
  text-align: center;
  text-transform: uppercase;

  ${({template:e})=>"spotlight-contributor"===e&&l`
      ${u(g.md)} {
        padding-bottom: ${s(6)};
      }
    `}

  ${({theme:e})=>l`
      ${m(e,"typography.definitions.discovery.hed-feature")}
      ${d(e,"color","colors.discovery.body.light.heading")};
    `};

  ${u(g.lg)} {
    max-width: 80%;
  }

  a {
    text-decoration: none;
    color: inherit;

    &:hover {
      text-decoration: underline;
    }
  }
`;t.SpotlightMainFeatureHeader=k;const v=n.div.withConfig({displayName:"SpotlightMainFeatureCover"})``;t.SpotlightMainFeatureCover=v;const T=n.div.withConfig({displayName:"SpotlightRatingWrapper"})`
  display: flex;
  flex-flow: column;
  justify-content: center;

  ${$} {
    display: flex;
    margin: auto;
    padding-top: 16px;
    width: 64%;
    ${c(g.sm,`${h.md}px`)} {
      margin: 0;
    }

    ${c(g.md,`${h.lg}px`)} {
      margin-bottom: ${s(6)};
    }
  }
`;t.SpotlightRatingWrapper=T;const x=n.a.withConfig({displayName:"SpotlightMainFeatureCoverImageWrapper"})`
  display: flex;
  flex-direction: column;
  align-items: center;
`;t.SpotlightMainFeatureCoverImageWrapper=x;const I=n(y).withConfig({displayName:"SpotlightMainFeatureCoverImage"})`
  display: inline-block;

  ${u(g.md)} {
    ${({shouldHaveLargerFeaturedImage:e})=>e?"max-width: 80%;":"max-width: 70%;"}
  }

  ${u(g.lg)} {
    ${b} {
      object-fit: cover;

      ${({template:e})=>"spotlight-story"===e&&l`
          max-height: 70vh;
        `}
    }
  }

  ${({template:e})=>"spotlight-contributor"===e&&l`
      ${u(g.md)} {
        max-width: ${s(50)};
      }
      ${p(`${h.md}px`)} {
        display: none;
      }
    `};

  img {
    ${({hasRoundedCorners:e})=>e&&l`
        border-radius: ${s(2)};
      `}
  }
`;t.SpotlightMainFeatureCoverImage=I;const B=n(C).withConfig({displayName:"SpotlightMainFeatureCredit"})`
  grid-area: dek;
  padding: 0 5%;
  text-align: center;

  ${p(`${h.lg}px`)} {
    margin-bottom: ${s(3)};
  }
  ${({theme:e})=>l`
      ${d(e,"color","colors.discovery.body.light.heading")};
    `};

  ${u(g.md)} {
    padding: 0 20%;

    ${({template:e})=>"spotlight-contributor"===e&&l`
        padding: 0;
      `}
  }

  ${({template:e})=>"spotlight-contributor"===e&&l`
      margin-top: ${s(6)};
      margin-bottom: 0;

      ${u(g.lg)} {
        margin-top: ${s(5)};
      }

      ${p(`${h.md}px`)} {
        display: none;
      }

      ${c(g.md,`${h.lg}px`)} {
        margin: ${s(6)} 0;
      }
    `};
`;t.SpotlightMainFeatureCredit=B;const E=n(f).withConfig({displayName:"SpotlightMainFeatureByline"})`
  margin-top: ${s(3)};
  margin-bottom: ${s(.8)};
  padding: 0;

  ${({template:e})=>"spotlight-contributor"===e&&l`
      display: none;
    `};

  span,
  a {
    ${m("typography.definitions.foundation.title-primary")};
  }

  span {
    text-transform: uppercase;

    ${({theme:e})=>l`
        ${d(e,"color","colors.discovery.body.light.heading")};
      `};
  }
`;t.SpotlightMainFeatureByline=E;const D=n(S).withConfig({displayName:"SpotlightMainFeatureLink"})``;t.SpotlightMainFeatureLink=D;const H=n.div.withConfig({displayName:"SpotlightMainFeatureContent"})`
  ${({theme:e})=>l`
      ${m(e,"typography.definitions.consumptionEditorial.body-core")}
      ${d(e,"color","colors.discovery.body.light.description")};
    `};
  ${c(g.md,`${h.xl}px`)} {
    ${({hasCustomPadding:e})=>e&&`padding-bottom: ${s(6)};`}
  }

  ${({template:e,shouldUseDropCap:t})=>t&&"spotlight-contributor"!==e&&l`
      &::first-letter {
        ${({theme:e})=>m(e,"typography.definitions.consumptionEditorial.display-large")};

        /* These values were hard-coded to work with the tny-fiction BI. If your brand has
           a requirement for the dropcap, there may be some custom styling needed. */
        margin-bottom: ${s(-2)};
        float: left;
        padding: 9px 4px 0 0px;

        ${({hasAdditionalDropcapStyling:e})=>e&&` padding: ${s(2)} ${s(2)} ${s(2)} 0;`}
      }
    `}

  /* We declare the styles here because SpotlightMainFeatureLink is wrapped
     in renderToStaticMarkup. styled-components sets a component's styles
     in the DOM after mounting, a phase that won't happen if we render
     this component to static HTML during the production build. */
  ${D} {
    ${({theme:e})=>d(e,"color","colors.interactive.base.brand-primary")};

    ${({hasSpecialStyleForFeatureLink:e,theme:t})=>e&&l`
        ${d(t,"color","colors.consumption.body.standard.link")};
        ${m(t,"typography.definitions.foundation.link-primary")}
      `}

    display: block;
    margin: ${s(3)} 0 0 0;
    width: 100%;
    height: auto;
    text-align: center;
    text-decoration: none;
    text-underline-offset: 5px; /* this was agreed in VQA and is not one of our theme values */
    white-space: nowrap;

    ${u(g.md)} {
      display: inline-block;
      margin: 0 0 0 ${s(1)};
      width: auto;
      text-align: unset;
    }
  }

  ${D}:hover {
    text-decoration: underline;
  }

  ${({hasMarginTopOnMobile:e})=>e&&l`
      ${p(`${h.md}px`)} {
        margin-top: ${s(3)};
      }
    `}

  a {
    ${({theme:e})=>l`
        ${d(e,"color","colors.discovery.body.light.description")};
      `};
  }
`;t.SpotlightMainFeatureContent=H;const N=n.div.withConfig({displayName:"SpotlightMainFeatureBottomWrapper"})``;t.SpotlightMainFeatureBottomWrapper=N},88122:(e,t,o)=>{const a=o(96540),i=o(5556),r=o(74992),{SpotlightRelatedItems:n,SpotlightRelatedItem:l}=o(96499),s=o(86659),{googleAnalytics:d,componentTracking:m}=o(90090),c=({items:e,shouldShowDangerousBottomDek:t,summaryItemVariation:o,summaryItemVariationWithNoAssest:i,template:c,trackingNamespace:u,showItemsAsList:p,actionBarConfig:g})=>{if(!e.length)return null;const h=1===e.length,y="spotlight-contributor"===c?r[i]:r[o],b="spotlight-contributor"===c?"Author Spotlight/Recirc":u;return a.createElement(n,{single:h,"data-testid":"SpotlightRelatedItems",template:c,...t&&{hideSummaryItemBottomSpacing:!0},showItemsAsList:p},a.createElement(s.NoMarginsTwoUp,null,e.map(((e,t)=>a.createElement(l,{key:t,...e.image,...e,analyticsDataAttribute:m.addDataSectionTitleAttribute(!0,b,"spotlight-contributor"===c?t:t+1),dangerousDek:`<a href="${e.url}">${e.dangerousHed}</a>`,alternateClickHandlerStrategy:t=>((e,t)=>{const o=e.nativeEvent;d.emitGoogleTrackingEvent(c,{hitType:"event",eventCategory:"click tracking",eventAction:{"data-section-title":b}}),o.target.parentElement.classList.contains("rubric__link")||(o.preventDefault(),o.metaKey?window.open(t.url,"_blank"):window.location=t.url)})(t,e),shouldHideDangerousHed:!0,shouldHideBylines:!0,hasBorder:!1,sideBySideVerticalAlign:"top","data-testid":"SpotlightRelatedItem",shouldShowAllContentWhenDense:!0,as:y,actionBarConfig:g})))))};c.propTypes={actionBarConfig:i.object,items:i.arrayOf(i.shape({categories:i.shape({tags:i.array}),contributors:i.shape({author:i.shape({items:i.arrayOf(i.shape({dangerousBio:i.string,dangerousTitle:i.string,name:i.string,socialMedia:i.array,url:i.string}))})}),dangerousDek:i.string,dangerousHed:i.string,image:i.object,url:i.string})).isRequired,shouldShowDangerousBottomDek:i.bool,showItemsAsList:i.bool,summaryItemVariation:i.string,summaryItemVariationWithNoAssest:i.string,template:i.oneOf(["spotlight-story","spotlight-contributor","spotlight-article"]).isRequired,trackingNamespace:i.string.isRequired},c.defaultProps={summaryItemVariation:"SideBySideDense",summaryItemVariationWithNoAssest:"TextBelowDesktopOnlyNoAsset"},e.exports=c},96499:(e,t,o)=>{Object.defineProperty(t,"__esModule",{value:!0}),t.SpotlightRelatedItem=t.SpotlightRelatedItems=void 0;const{default:a,css:i}=o(75999),{calculateSpacing:r,getColorStyles:n,maxScreen:l,minScreen:s}=o(26865),{BREAKPOINTS:d}=o(96472),{maxThresholds:m}=o(99906),{GridWrapper:c}=o(40653),{SummaryItemAssetContainer:u,SummaryItemContent:p,SummaryItemWrapper:g,SummaryItemDek:h}=o(68116),y=a.div.withConfig({displayName:"SpotlightRelatedItems",hasBorder:!1})`
  margin-top: ${r(3)};

  ${({template:e})=>"spotlight-contributor"===e&&i`
      margin-top: ${r(5)};
    `}

  ${s(d.md)} {
    margin-top: ${r(2)};
  }

  a {
    text-decoration: none;
  }

  ${({single:e})=>e&&i`
      ${s(d.md)} {
        align-self: unset;
      }
      ${c} {
        display: unset;
      }

      ${u} {
        display: none;
      }
    `}

  ${l(`${m.md}px`)} {
    ${g} {
      grid-gap: ${r(1)};
      grid-template-columns: none;
    }
  }

  .summary-item {
    border-top-width: 1px;
    border-top-style: solid;
    padding-top: ${r(2)};

    ${h} {
      margin-bottom: 0;

      &:hover {
        text-decoration: underline;
      }
    }

    ${({theme:e})=>n(e,"border-color","colors.discovery.body.white.border")};
  }

  ${({hideSummaryItemBottomSpacing:e})=>e&&i`
      ${u} {
        margin-bottom: 0;
      }
      ${p} {
        padding-bottom: 0;
      }
    `}

  ${({showItemsAsList:e})=>e&&`\n      ${c} {\n        grid-template-columns: repeat(1, 1fr);\n        grid-template-rows: repeat(2, auto);\n        grid-column-gap: 0;\n      }\n    `}
`;t.SpotlightRelatedItems=y;const b=a.div.withConfig({displayName:"SpotlightRelatedItem"})`
  ${u} {
    width: ${r(8)};
  }

  a {
    text-decoration: none;
  }
`;t.SpotlightRelatedItem=b},75437:(e,t,o)=>{const a=o(5556),i=o(96540),{asConfiguredComponent:r}=o(12892),n=o(59966),{SpotlightDangerousBottomDek:l,SpotlightSummaryContainer:s,SpotlightSummaryInnerContainer:d,SpotlightSummarySingleColumn:m,SpotlightSectionTitle:c,SpotlightSummaryGrid:u}=o(23555),{trackComponent:p}=o(92716),g=o(24277),{withCustomTheme:h}=o(15236),y=({customizedContinueReadingText:e,dangerousHed:t,dangerousDek:o,hasCustomPadding:a,hasMarginTopOnMobile:r,hasRating:h,hasRoundedCorners:y,hasSpecialStyleForFeatureLink:b,hedTag:f,items:C,isDotClickable:S,isImageOnRight:$,isSpecialTheme:w,sectionTitleVariation:k,selectedStories:v,selectedStoriesImageWidth:T,shouldUseDekForselectedStoriesHeadline:x,shouldHaveBackgroundWhite:I,shouldHideDangerousDek:B,shouldHaveLargerFeaturedImage:E,shouldHideSelectedStoriesHeadline:D,shouldHideFeatureItemHeader:H,shouldHideFeatureItemCaption:N,shouldHideFeatureItemByline:P,shouldHideSelectedStoriesByline:M,shouldLazyLoadCoverImage:L,shouldUseLightColorBackground:F,shouldUseMainContentDropCap:A,hasAdditionalDropcapStyling:R,shouldShowDangerousBottomDek:_,shouldShowSelectedStoriesBelowInMobile:V,shouldShowStackedRatingsCard:W,shouldStackHedAndDek:O,shouldUseLargeIconSize:U,stackedRatingsCardRatingMethod:G,summaryItemVariation:j,summaryItemVariationWithNoAssest:z,template:q,showItemsAsList:K,shouldHideCustmizeText:J,actionBarConfig:Q,variations:{showSectionTitleInsideContent:X}})=>{i.useEffect((()=>{p("SummarySpotlight")}),[]);let Y={};W&&(Y={shouldUseLargeIconSize:U,hasIcon:!0,hasRubric:!0,ratingMethod:G});const Z=C[0],ee={dangerousDek:x?"":o,dangerousHed:t,hasDividerBelow:!0,className:"SpotlightSectionTitle"};return i.createElement(s,{"data-testid":"SpotlightSummaryContainer",shouldHaveBackgroundWhite:I,shouldUseLightColorBackground:F,isSpecialTheme:w},i.createElement(d,null,i.createElement(m,null,!X&&i.createElement(c,{"data-testid":"SpotlightOuterSectionTitle",as:g[k],shouldUseDekForselectedStoriesHeadline:x,shouldStackHedAndDek:O,...ee,template:q}),i.createElement(u,null,i.createElement(n,{...Z,customizedContinueReadingText:e,sectionTitleVariation:k,showSectionTitleInsideContent:X,...X&&{sectionTitleDangerousHed:t},...t&&{snowplowEvent:{label:t}},selectedStoriesHeadline:o,selectedStoriesImageWidth:T,hasMarginTopOnMobile:r,related:C.slice(1),selectedStories:v,isDotClickable:S,isImageOnRight:$,hedTag:f,shouldHideFeatureItemHeader:H,shouldUseDropCap:A,hasAdditionalDropcapStyling:R,shouldHideSelectedStoriesHeadline:D,stackedRatingsCardProps:Y,shouldUseDekForselectedStoriesHeadline:x,shouldShowDangerousBottomDek:_,shouldShowSelectedStoriesBelowInMobile:V,hasRating:h,shouldShowStackedRatingsCard:W,shouldHaveLargerFeaturedImage:E,shouldHideFeatureItemCaption:N,shouldHideDangerousDek:B,shouldHideFeatureItemByline:P,shouldHideSelectedStoriesByline:M,summaryItemVariation:j,summaryItemVariationWithNoAssest:z,template:q,hasSpecialStyleForFeatureLink:b,showItemsAsList:K,shouldLazyLoadCoverImage:L,hasRoundedCorners:y,shouldHideCustmizeText:J,hasCustomPadding:a,actionBarConfig:Q})),!_&&"spotlight-contributor"===q&&i.createElement(l,{"data-testid":"SpotlightMobileDangerousDek",dangerouslySetInnerHTML:{__html:o},hideOnTabletDesktop:!0}))))};y.propTypes={actionBarConfig:a.object,customizedContinueReadingText:a.string,dangerousDek:a.string.isRequired,dangerousHed:a.string.isRequired,hasAdditionalDropcapStyling:a.bool,hasCustomPadding:a.bool,hasMarginTopOnMobile:a.bool,hasRating:a.bool,hasRoundedCorners:a.bool,hasSpecialStyleForFeatureLink:a.bool,hedTag:a.string,isDotClickable:a.bool,isImageOnRight:a.bool,isSpecialTheme:a.bool,items:a.arrayOf(a.shape({categories:a.shape({tags:a.array}),contributors:a.shape({author:a.shape({items:a.arrayOf(a.shape({dangerousBio:a.string,dangerousTitle:a.string,name:a.string,socialMedia:a.array,url:a.string}))})}),dangerousDek:a.string,dangerousHed:a.string,contentType:a.string,copilotID:a.string,image:a.object,url:a.string})).isRequired,sectionTitleVariation:a.string,selectedStories:a.arrayOf(a.shape({categories:a.shape({tags:a.array}),contributors:a.shape({author:a.shape({items:a.arrayOf(a.shape({dangerousBio:a.string,dangerousTitle:a.string,name:a.string,socialMedia:a.array,url:a.string}))})}),dangerousDek:a.string,dangerousHed:a.string,id:a.string,image:a.object,url:a.string})),selectedStoriesImageWidth:a.number,shouldHaveBackgroundWhite:a.bool,shouldHaveLargerFeaturedImage:a.bool,shouldHideCustmizeText:a.bool,shouldHideDangerousDek:a.bool,shouldHideFeatureItemByline:a.bool,shouldHideFeatureItemCaption:a.bool,shouldHideFeatureItemHeader:a.bool,shouldHideSelectedStoriesByline:a.bool,shouldHideSelectedStoriesHeadline:a.bool,shouldLazyLoadCoverImage:a.bool,shouldShowDangerousBottomDek:a.bool,shouldShowSelectedStoriesBelowInMobile:a.bool,shouldShowStackedRatingsCard:a.bool,shouldStackHedAndDek:a.bool,shouldUseDekForselectedStoriesHeadline:a.bool,shouldUseLargeIconSize:a.bool,shouldUseLightColorBackground:a.bool,shouldUseMainContentDropCap:a.bool,showItemsAsList:a.bool,stackedRatingsCardRatingMethod:a.string,summaryItemVariation:a.string,summaryItemVariationWithNoAssest:a.string,template:a.oneOf(["spotlight-story","spotlight-contributor","spotlight-article"]).isRequired,variations:a.shape({showSectionTitleInsideContent:a.bool})},y.defaultProps={hasAdditionalDropcapStyling:!1,hasMarginTopOnMobile:!1,hasSpecialStyleForFeatureLink:!1,isDotClickable:!1,isImageOnRight:!1,isSpecialTheme:!1,sectionTitleVariation:"TextLeftWithLineBelowTitle",shouldHaveBackgroundWhite:!1,shouldHaveLargerFeaturedImage:!1,shouldHideDangerousDek:!1,shouldHideFeatureItemByline:!1,shouldHideFeatureItemCaption:!1,shouldHideFeatureItemHeader:!1,shouldHideSelectedStoriesByline:!1,shouldHideSelectedStoriesHeadline:!1,shouldLazyLoadCoverImage:!1,shouldShowDangerousBottomDek:!1,shouldShowSelectedStoriesBelowInMobile:!1,shouldShowStackedRatingsCard:!1,shouldStackHedAndDek:!1,shouldUseDekForselectedStoriesHeadline:!1,shouldUseLargeIconSize:!1,shouldUseLightColorBackground:!1,variations:{}},y.displayName="SummarySpotlight",e.exports=r(h(y),"SummarySpotlight")},13113:(e,t,o)=>{const a=o(4788);e.exports=a},23555:(e,t,o)=>{Object.defineProperty(t,"__esModule",{value:!0}),t.SpotlightSummaryGrid=t.SpotlightSectionTitle=t.SpotlightSummarySingleColumn=t.SpotlightSummaryInnerContainer=t.SpotlightSummaryContainer=t.SpotlightDangerousBottomDek=t.SpotlightMainFeatureHeader=void 0;const a=o(1123),{default:i,css:r}=o(75999),{calculateSpacing:n,getColorStyles:l,getColorToken:s,getTypographyStyles:d,getLinkStyles:m,minScreen:c,maxScreen:u}=o(26865),{BREAKPOINTS:p}=o(96472),{maxThresholds:g}=o(99906),h=o(35864),{SectionTitleDek:y,SectionTitleHed:b}=o(33500),{BaseText:f}=o(18730),{SpotlightMainFeature:C}=o(48665),{SpotlightRelatedItems:S}=o(96499),{ActionBarWrapper:$,ActionBarButton:w}=o(11586),k=i.section.withConfig({displayName:"SpotlightSummaryContainer"})`
  padding: ${n(3)};

  ${({shouldHaveBackgroundWhite:e,shouldUseLightColorBackground:t,isSpecialTheme:o,theme:a})=>e?`${l(a,"background-color","colors.background.white")};`:o?`${l(a,"background-color","colors.consumption.lead.special.background")};`:t?`${l(a,"background-color","colors.discovery.body.light.background")};`:`${l(a,"background-color","colors.background.light")};`}

  ${c(p.md)} {
    padding-top: ${n(6)};
    padding-bottom: ${n(6)};
  }

  ${(0,a.cssVariablesGrid)()}
  ${(0,a.applyGridSpacing)("padding")}

  ${C}, ${S} {
    ${$} {
      position: absolute;
      right: ${n(.5)};
      bottom: ${n(.5)};
      background: transparent;
      height: ${n(3)};
      ${w} {
        border: none;
        background: none;
        text-decoration: none;
      }
      ${({theme:e})=>`\n          ${l(e,"border-color","colors.discovery.body.black.border")};\n      \n          svg {\n            path {\n              ${l(e,"fill","colors.discovery.body.white.accent")};\n            }\n          }\n          \n        `}
    }
  }
`;t.SpotlightSummaryContainer=k;const v=i.div.withConfig({displayName:"SpotlightSummaryInnerContainer"})`
  margin: 0 auto;
  max-width: calc(${p.xxl} - (2 * ${n(8)}));
`;t.SpotlightSummaryInnerContainer=v;const T=i.div.withConfig({displayName:"SpotlightSummarySingleColumn"})`
  .summary-item {
    width: 100%;
  }
`;t.SpotlightSummarySingleColumn=T;const x=i(h).withConfig({displayName:"SpotlightHeader"})`
  ${({shouldUseDekForselectedStoriesHeadline:e,showSectionTitleInsideContent:t,shouldStackHedAndDek:o})=>!e&&!t&&!o&&r`
      display: flex;
      justify-content: space-between;
    `}

  ${({template:e})=>"spotlight-contributor"===e&&r`
      ${u(`${g.md}px`)} {
        display: block;
        ${b} {
          width: 100%;
          text-align: center;
        }
      }
    `}
  margin-bottom: ${n(3)};
  border-bottom: ${n(.125)} solid
    ${s("colors.discovery.body.white.accent")};
  padding-bottom: ${n(2)};

  ${c(p.md)} {
    margin-bottom: ${n(4)};
  }

  ${y} {
    margin-top: 0;
    padding-top: 0;
    text-underline-offset: 3px; /* this was agreed in VQA and is not one of our theme values  */
    ${({theme:e})=>m(e,"colors.foundation.collapsed-menu.utility-link.default","colors.foundation.collapsed-menu.utility-link.hover","navigation")}
    ${({theme:e})=>d(e,"typography.definitions.foundation.link-primary")};

    a {
      text-decoration: none;
      transition-duration: unset;

      &:hover {
        text-decoration: underline;
      }
    }

    ${({template:e})=>"spotlight-contributor"===e&&r`
        ${u(`${g.md}px`)} {
          display: none;
        }
      `}

    ${({shouldStackHedAndDek:e})=>e&&r`
        padding-top: ${n(1.5,"px")};
      `}
  }

  ${({showSectionTitleInsideContent:e})=>e&&r`
      margin-bottom: ${n(1,"px")};
      border-bottom: none;
      padding-bottom: 0;
      ${c(p.md)} {
        margin-bottom: ${n(1,"px")};
      }
      ${b} {
        ${d("typography.definitions.discovery.subhed-section-tertiary")}
      }
    `}
`;t.SpotlightSectionTitle=x;const I=i(f).withConfig({displayName:"SpotlightDangerousBottomDek"})`
  margin-top: ${({hasEnhancedTopSpacing:e})=>n(e?2:3)};
  text-align: center;
  ${c(p.lg)} {
    text-align: left;
  }
  ${({hideOnTabletDesktop:e})=>e&&r`
      ${c(p.md)} {
        display: none;
      }
    `}
  ${({theme:e})=>d(e,"typography.definitions.foundation.link-primary")};

  a {
    text-decoration: none;
  }
`;t.SpotlightDangerousBottomDek=I;const B=i.section.withConfig({displayName:"SpotlightSummaryGrid"})`
  display: grid;
  ${(0,a.cssVariablesGrid)()}
  grid-template-areas:
  'stories'
  'body';
  grid-template-columns: 100%;

  ${c(p.md)} {
    grid-template-areas: 'body';
  }
`;t.SpotlightSummaryGrid=B;const E=i.h2.withConfig({displayName:"SpotlightMainFeatureHeader"})`
  margin: 0 auto;
  padding-bottom: ${n(3)};
  text-align: center;
  text-transform: uppercase;

  ${({theme:e})=>r`
      ${d(e,"typography.definitions.discovery.hed-feature")}
      ${l(e,"color","colors.discovery.body.brand.heading")};
    `};

  ${c(p.lg)} {
    max-width: 80%;
  }
`;t.SpotlightMainFeatureHeader=E},56165:(e,t,o)=>{const a=o(3442);t.A=(0,a.defineMessages)({continueReadingText:{id:"SummarySpotlight.ContinueReading",defaultMessage:"Continue reading »",description:"Continue reading Summary Spotlight article."},selectedStoriesHeading:{id:"SummarySpotlight.SelectedStories",defaultMessage:"Selected Stories",description:"Title of the selected stories section"}})},4788:(e,t,o)=>{const{asVariation:a}=o(81372),i=o(75437);i.StorySummarySpotlight=a(i,"StorySummarySpotlight",{showSectionTitleInsideContent:!0},{sectionTitleVariation:"TextCenter",shouldShowDangerousBottomDek:!0,shouldLazyLoadCoverImage:!0,showItemsAsList:!1}),i.ContributorSummarySpotlight=a(i,"ContributorSummarySpotlight",{showSectionTitleInsideContent:!0},{sectionTitleVariation:"TextCenter",shouldShowDangerousBottomDek:!0,shouldLazyLoadCoverImage:!0}),e.exports=i},32887:(e,t,o)=>{const a=o(5556),i=o(96540),{useIntl:r}=o(3442),n=o(7350),{connector:l}=o(57744),{trackComponent:s}=o(92716),d=o(10980),m=o(54790),{useViewportObserver:c}=o(55030),u=o(26890),{calculateSpacing:p}=o(26865),{StickyHeroAd:g}=o(19607),{default:h}=o(98904),y=o(30583),b=o(77207).A,{TopStoryHeader:f,TopStoryHeroAdWrapper:C,TopStoryComponent:S,TopStoryPrimaryLinks:$,TopStoryWrapper:w,ToutsContainer:k,ToutsHeader:v,ToutsBody:T,stylePool:x,GlobalStyles:I}=o(26805),{StackedNavigationNavigationPrimaryLink:B}=o(77630),E=({content:e})=>{const t=r();return e?i.createElement(k,{className:"smart-item--tout"},i.createElement(v,{dangerouslySetInnerHTML:{__html:t.formatMessage(b.toutHead)}}),i.createElement(T,{dangerouslySetInnerHTML:{__html:e}})):null};E.propTypes={content:a.string.isRequired};const D=({additionalContent:e,index:t,items:o,navigation:a,layoutConfigs:l,...m})=>{i.useEffect((()=>{s("TopStory")}),[]);const{formatMessage:b}=r(),k=i.useRef(),[v,T]=i.useState(!1),[D,H]=i.useState(!1),[N,P]=i.useState(0),[M,L]=i.useState(!1),[F,A]=i.useState(!1),[R,_]=i.useState(!1),[V,W]=i.useState(0),[O,U]=i.useState(!1),G=o.map((t=>({...t,additionalContent:e&&i.createElement(E,{content:e}),image:t.image&&{...t.image,isLazy:!1}})));c(".top-story__crown-ad",void 0,(e=>{T(!e)})),c(".top_story-component",{rootSelector:null,rootMargin:`-${p(9,"px")}`,threshold:0},(e=>{H(!e)}));const j=i.useCallback((e=>{if(e){const e=k.current?.getBoundingClientRect();P(e?.top||0)}L(e)}),[]);c(".top_story-component",{rootSelector:null,rootMargin:`${p(62.5,"px")}`,threshold:0},(e=>{A(!e)}));const z=i.useCallback((()=>{const e=window.pageYOffset;u.shouldUpdateScroll(R,e,V,"delta")&&(_(e-V>0),W(e))}),[R,V]);i.useEffect((()=>{const e=n(z,150);return window.addEventListener("scroll",e),()=>window.removeEventListener("scroll",e)}),[z]);const q=l[m.id]?.palette||"",K=D?"standard":q;return i.createElement(i.Fragment,null,i.createElement(C,{className:"top-story__crown-ad",addPaddingToCrownAd:O},i.createElement(g,{shouldHoldSpace:!1,onFilled:e=>{e&&U(!0)}})),i.createElement(f,{ref:k,headerIsFixed:v,navIsFixed:D,headerTheme:K,isDrawerOpen:M,"data-testid":"top-story__header"},i.createElement(d,{headerTheme:K,onDrawerStateChange:j})),i.createElement(w,{navIsFixed:D,headerIsFixed:v,headerTheme:K,palette:q,shouldCollapseNavbar:R&&F,"data-testid":"top-story__wrapper"},i.createElement($,{"data-testid":"StackedNavigationSectionPrimaryLinks"},i.createElement(B,{attributes:{"aria-label":b(h.primaryLinksLabel)},links:a.primaryLinks,shouldAllowNavItemHide:!0})),i.createElement(S,{id:"topstory-content"},i.createElement(y,{...m,index:t,className:"top_story-component",items:G,themeExtensions:{componentStylePools:{SmartItem:x}}})),i.createElement(I,{drawerTop:N})))};D.propTypes={additionalContent:a.string,index:a.number,items:a.array.isRequired,layoutConfigs:a.object,navigation:a.shape({primaryLinks:m.propTypes.links})},e.exports=l(D,{keysToPluck:["bundle","layoutConfigs","navigation"]})},75883:(e,t,o)=>{e.exports=o(32887)},77207:(e,t,o)=>{const a=o(3442);t.A=(0,a.defineMessages)({toutHead:{id:"TopStory.toutHead",defaultMessage:"<i>Also today . . .</i>",description:"Tout header for top story"}})},68345:(e,t,o)=>{const a=o(32485),i=o(96540),{useCallback:r,useState:n,useEffect:l,useRef:s}=o(96540),{useIntl:d}=o(3442),m=o(38221),c=o(62193),u=o(33031),p=o(7350),g=o(5556),h=o(83673),y=o(94409),b=o(26890),f=o(66657),C=o(18853),{BackdropWrapper:S,VersoCommerceCollectionCuratedWrapper:$,VersoPlpCuratedWrapper:w,PaginationModalWrapper:k,FilterRow:v,FilterWrapper:T,FilterComponentGrid:x,FilterComponentWrapper:I,FilterHr:B,LoaderWrapper:E}=o(13349),D=o(78043),H=o(49312),N=o(30951).A,{mapTypeCategoryAndValue:P,queryParamsForPagination:M}=o(67506),L=["sort","page","format","branch"],F=({container:e,pimCollectionBundleLinks:t,isMobileView:o,shouldHideFilterComponent:g,isFirstProductListingContainer:F,affiliateDisclaimer:A,hideAffiliateDisclaimer:R})=>{const{formatMessage:_}=d(),V=e=>{const t=e.filter(Boolean);return t.length?t.map((e=>N[e.label]?{...e,label:_(N[e.label])}:e)):[]},[W,O]=n(e),[U,G]=n({}),[j,z]=n(!0),[q,K]=n(!1),J=s(null),Q=s(null),[X,Y]=n(0),[Z,ee]=n([]),te=t&&t.length&&{label:"StorefrontBundle",value:"storefront",selectionType:"single",paramType:"path",counter:0,children:u(t,"label")},[oe,ae]=n(!1),[ie,re]=n(0),[ne,le]=n({...e.pimFilterSortPaginationData,filterData:V([te,...e.pimFilterSortPaginationData.filterData]),sortData:V(e.pimFilterSortPaginationData.sortData),optionsSelected:!1});0===Z.length&&ee(V([te,...e.pimFilterSortPaginationData.filterData]));const se=(e,t=[])=>t.length?e.map((e=>t.includes(e.value)?{...e,isSelected:!0}:e)):e,de=(e,t=[])=>t.length&&"multiple"===e.selectionType&&t?.length||0;l((()=>{const e=J.current?.getBoundingClientRect(),t=document.getElementById("app-root"),{bottom:o}=y(t);Y(o-e.bottom)}),[]),l((()=>{const e=()=>{const{offsetTop:e}=Q.current;if(window&&window.document){const t=window.document.querySelector('header[class*="StackedNavigationHeader-"]:first-of-type');e<=0?setTimeout((()=>{t.classList?.remove("stacked-navigation--hidden-shadow")}),100):setTimeout((()=>{t.classList?.add("stacked-navigation--hidden-shadow")}),100)}};return window.addEventListener("scroll",e),()=>{window.removeEventListener("scroll",e)}}),[]),l((()=>{if(!ne.optionsSelected){const{pathname:e,search:t}=window.location,o=e.split("/");o.splice(0,1);const a=o.join("/"),{sort:i="",queryString:r}=M(t);G({query:"",sort:i});const n=((e,t,o,a)=>{const i=c(a)?"":a.replace("?",""),{filterData:r,sortData:n}=e,l=new Map;return t.length&&l.set("storefront",[t]),i.length&&i.split("&").forEach((e=>{const[t,o]=e.split("="),a=decodeURIComponent(o).replace(/ /g,"+");if("type"===t&&r.length){const e=P({key:t,value:a.split("+")},r);e.key&&e.value&&l.set(e.key,e.value)}else L.includes(t)||l.set(t,a.split("+"))})),{filterData:r.map((e=>({...e,counter:de(e,l.get(e.value)),children:se(e.children,l.get(e.value))}))),sortData:c(o)?n:n.map((e=>({...e,default:e.value===o})))}})(ne,a,i,r);le((e=>({...e,...n,optionsSelected:!0}))),z(!1)}}),[ne]);const me=(e,t)=>t.findIndex((t=>t.value===e.value)),ce=m((({activeFilter:e,filterData:t,filterSelectionPriority:o})=>{const{pathname:a,search:i,origin:r}=window.location;z(!0);const n=c(i)?"?format=json":`${i}&format=json`,l=`${r}${a}${i}`;window.history.replaceState(null,"",l),fetch(`${a}${n}`).then((e=>e.json())).then((({bundle:a})=>{const r=a.containers.find((e=>"verso-pim-collection"===e.template)),{sort:n=""}=M(i);G({query:"",sort:n}),O(r);const{filterData:l}=r.pimFilterSortPaginationData;let s=t.map((e=>{const t=o[e.value]||10,a=o.lastActionTabPriority||!1;return 1===t?Z.find((t=>t.value===e.value)):a&&t<=a?e:l.find((t=>t.value===e.value))}));s=h(s);const d=l.map((e=>s.find((t=>t.value===e.value))||e));if(!c(e)){const o=me(e,t),a=me(e,d),i=me(e,d),r=t[o];r.children=d[a]?.children||[],i>-1&&d.splice(i,1,r)}le({...r.pimFilterSortPaginationData,filterData:V([te,...d]),sortData:ne.sortData,optionsSelected:!1}),z(!1);const m=window.document&&window.document.querySelector('div.verso-plp-curated-wrapper div[class*="UnifiedProductCardWrapper-"]:first-of-type');m&&setTimeout((()=>{m.scrollIntoView({behavior:"smooth",block:"end"})}),1)})).catch((e=>{console.warn(e),z(!1)}))}),1e3),ue=r((()=>{const e=window.pageYOffset;b.shouldUpdateScroll(oe,e,ie,"delta")&&(ae(e-ie>0),re(e))}),[oe,ie]);return l((()=>{const e=p(ue,150);return window.addEventListener("scroll",e),()=>{window.removeEventListener("scroll",e)}}),[ue]),i.createElement($,{ref:J},!g&&i.createElement(I,{isScrolled:oe,isMobileView:o,ref:Q},i.createElement(v,null,i.createElement(B,{isMobileView:o}),i.createElement(x,null,i.createElement(T,{isMobileView:o},i.createElement(D,{theme:"standard",filterSortData:ne,isMobileView:o,totalItems:ne.pagination.totalResults,showTotalItems:!0,isCentered:!1,hasBorders:!1,updateParentDataHandler:({pathChanged:e,filterData:t,activeFilter:o=null,filterSelectionPriority:a={}})=>{e&&window.location.reload(),ce({filterData:t,activeFilter:o,filterSelectionPriority:a})},className:"",isContentLoading:j,sendFilterOpenStatus:e=>{o?e||setTimeout((()=>{window&&window.scrollTo(0,0)}),1):K(e)}}))))),i.createElement(f,null,!o&&q&&i.createElement(S,{heightDiff:X},j&&i.createElement(E,null))),i.createElement(f,null,i.createElement(w,{className:a("verso-plp-curated-wrapper")},i.createElement(C,{...W,isFirstProductListingContainer:F,hideAffiliateDisclaimer:R,affiliateDisclaimer:A}))),i.createElement(f,null,i.createElement(k,null,ne.pagination&&i.createElement(H,{...U,...ne.pagination,additionalParams:["status","type","color","brand"]}))))};F.propTypes={affiliateDisclaimer:g.string,container:g.object,hideAffiliateDisclaimer:g.bool,isFirstProductListingContainer:g.bool,isMobileView:g.bool,pimCollectionBundleLinks:g.array,shouldHideFilterComponent:g.bool},e.exports=F},91323:(e,t,o)=>{const{asConfiguredComponent:a}=o(12892),i=o(68345);e.exports=a(i,"VersoCommerceCollectionCurated")},13349:(e,t,o)=>{const{default:a,css:i,keyframes:r}=o(75999),{calculateSpacing:n,getColorToken:l,minMaxScreen:s,getTypographyStyles:d,getColorStyles:m}=o(26865),{BaseWrap:c,BaseText:u}=o(76955),{BREAKPOINTS:p}=o(96472),g=o(86659),h=o(66657),y=o(62930),{GridItem:b}=o(40653),f=r`
  0% {
    top: ${n(8)};
  }

  100% {
    top: ${n(20)};
  }
`,C=r`
  0% {
    top: ${n(20)};
  }

  100% {
    top: ${n(8)};
  }
`,S=a.div.withConfig({displayName:"VersoCommerceCollectionCuratedWrapper"})`
  ${({hasPaddingTop:e})=>e&&`padding-top: ${n(4)}`}
  position: relative;
  height: 100%;
`,$=a.div.withConfig({displayName:"PaginationModalWrapper"})`
  display: flex;
  justify-content: center;
  padding-top: ${n(8)};
`,w=a(c).withConfig({displayName:"VersoPlpCuratedWrapper"})``,k=a(c).withConfig({displayName:"FilterWrapper"})`
  ${e=>e&&`\n  && {\n    padding-right: ${n(2)};\n    padding-left: ${n(2)};\n  }\n  `}
  padding-right: ${n(4)};
  padding-left: ${n(4)};
  ${s(0,p.md)} {
    padding-right: ${n(3)};
    padding-left: ${n(3)};
  }
`,v=a(g.NoMargins).withConfig({displayName:"FilterComponentGrid"})`
  > ${b} {
    grid-column: 1 / 9;

    @media (min-width: ${p.md}) {
      grid-column: 1 / -1;
    }
  }
`,T=a(h).withConfig({displayName:"FilterRow"})``,x=a.hr.withConfig({displayName:"FilterHr"})`
  && {
    display: block;
    position: relative;
    top: ${({isMobileView:e})=>e?` ${n(6)};`:` ${n(6.1)};`};
    margin: 0;
    border: 0;
    border-bottom: 1px solid ${l("colors.foundation.menu.dividers")};
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    padding: 0;
    height: 0;
  }
`,I=a.div.withConfig({displayName:"FilterComponentWrapper"})`
  position: sticky;

  top: ${({isMobileView:e})=>e&&` ${n(6.8)};`};
  z-index: ${({isMobileView:e})=>e?11:399};
  background: rgba(255, 255, 255, 1);
  width: 100%;
  ${({isScrolled:e,isMobileView:t})=>t?"":i`
        ${e?i`
              animation: ${C} 0.2s
                cubic-bezier(0, 0.59, 0.32, 1) both;
            `:i`
              animation: ${f} 0.8s
                cubic-bezier(0, 0.59, 0.32, 1) both;
            `}
      `}
`,B=a(u).withConfig({displayName:"FilterTotalItemWrapper"})`
  display: flex;
  justify-content: center;
  padding: ${n(3)} 0 ${n(3)} 0;
  ${({theme:e,typeToken:t})=>d(e,t)}
  ${({theme:e,colorToken:t})=>m(e,"color",t)};
`,E=a.div.withConfig({displayName:"BackdropWrapper"})`
  position: absolute;
  transition: background-color 750ms;
  opacity: 1;
  z-index: 9;
  background-color: rgba(
    ${l("colors.background.black",{rgbOnly:!0})},
    0.4
  );
  padding-top: ${n(50)};
  width: 100%;
  height: ${({heightDiff:e})=>e?`calc( 100% + ${e}px )`:"100%"};
  text-align: center;
  ${({heightDiff:e})=>e?`height: calc(100% + ${e}px);`:"height: 100%;"}
`,D=a(y.Circle).withConfig({displayName:"LoaderWrapper"})`
  position: fixed;
  top: 50%;
  left: 46%;
`;B.defaultProps={as:"span",colorToken:"colors.interactive.base.black",typeToken:"typography.definitions.globalEditorial.tags"},e.exports={VersoCommerceCollectionCuratedWrapper:S,VersoPlpCuratedWrapper:w,PaginationModalWrapper:$,FilterRow:T,FilterWrapper:k,FilterComponentGrid:v,FilterTotalItemWrapper:B,BackdropWrapper:E,LoaderWrapper:D,FilterComponentWrapper:I,FilterHr:x}},30951:(e,t,o)=>{const a=o(3442);t.A=(0,a.defineMessages)({Category:{id:"VersoCommerceCollectionCurated.FilterBy.Category",defaultMessage:"Type",description:"Text for diplaying filter type label Type"},Brand:{id:"VersoCommerceCollectionCurated.FilterBy.Brand",defaultMessage:"Designer",description:"Text for diplaying filter type label Brand"},Size:{id:"VersoCommerceCollectionCurated.FilterBy.Size",defaultMessage:"Size",description:"Text for diplaying filter type label Size"},StorefrontBundle:{id:"VersoCommerceCollectionCurated.FilterBy.StorefrontBundle",defaultMessage:"Category",description:"Text for diplaying filter type label StorefrontBundle"},Color:{id:"VersoCommerceCollectionCurated.FilterBy.Color",defaultMessage:"Color",description:"Text for diplaying filter type label Color"},Type:{id:"VersoCommerceCollectionCurated.FilterBy.Type",defaultMessage:"Type",description:"Text for diplaying filter type label Type"},Popular:{id:"VersoCommerceCollectionCurated.SortBy.Popular",defaultMessage:"Most Wanted",description:"Text for diplaying sort by option label Popular"},Featured:{id:"VersoCommerceCollectionCurated.SortBy.Featured",defaultMessage:"Featured",description:"Text for diplaying sort by option label Featured"},items:{id:"VersoCommerceCollectionCurated.Items",defaultMessage:"Items",description:"Suffix text to append to the total count"},"Most Recent":{id:"VersoCommerceCollectionCurated.SortBy.MostRecent",defaultMessage:"New Arrivals",description:"Text for diplaying sort by option label Most Recent"},"Lowest Price":{id:"VersoCommerceCollectionCurated.SortBy.LowestPrice",defaultMessage:"Lowest Price",description:"Text for diplaying sort by option label Lowest Price"},"Highest Price":{id:"VersoCommerceCollectionCurated.SortBy.HighestPrice",defaultMessage:"Highest Price",description:"Text for diplaying sort by option label Highest Price"}})},27469:(e,t,o)=>{const a=o(32485),i=o(96540),r=o(97200),n=o(5556),{useIntl:l}=o(3442),s=o(79859),{CarouselRow:d,FeaturesRow:m,CarouselViewAll:c}=o(20659),{trackComponent:u}=o(92716),p=o(83253).A,g=o(73730),h=o(30830),y=o(74992),b=o(84446),f=o(7939),C=o(199),S=o(74563),$=o(99383),w=o(82597),k=o(99544),v=o(92125),T=o(66341),x=o(91706),I=o(35862),{venueTypes:B}=o(14515),{trackNavigationEvent:E}=o(14307),{componentTracking:D}=o(90090),H={};H[1]=w,H[3]=T,H[4]=C,H[5]=f,H[6]=v,H[7]=k,H[8]=b,H[9]=S,H[12]=$;const N={};N[2]=x.TwoColumns,N[4]=x.FourColumns,N[6]=x.FourColumns,N[8]=x.FourColumns;const P={Carousel:h,CollageOne:w,CollageThree:T,CollageFour:C,CollageFive:f,CollageFiveRowsWithDekAndItemsBelow:f.RowsWithDekAndItemsBelow,CollageSix:v,CollageSeven:k,CollageEight:b,CollageNine:S,CollageTweleve:$,GridTwoColumns:x.TwoColumns,GridTwoColumnsWithAd:x.TwoColumnsWithAdSection,GridThreeColumns:x.ThreeColumns,GridFourColumns:x.FourColumns,SummaryCollectionRow:I},M=({backgroundColor:e,carouselControlTheme:t,carouselContentAlign:o,carouselSummaryItemVariation:n,carouselItemProps:b,contentTypesForViewAll:f,container:C,controlButtonIcon:S,enableComponentsWithBackgroundColor:$,hasBorderOnMobileAndTabletOnly:w,hasBottomBorderOnLargeScreen:k,hasBottomBorderLargeMargin:v,hasCarouselButtonIncreasedMarginBottom:T,hasCarouselDekMarginBottom:I,hasCarouselTopMargin:M,hasCarouselSectionTitle:L,hasControls:F,hasCustomSlider:A,shouldUseCustomMargin:R,hasCustomTypeToken:_,hasDividerAboveCarouselSectionTitle:V,hasDividerBelowCarouselSectionTitle:W,hasDecreasedSectionTitleMargin:O,hasFullBleedChevrons:U,hasFullBleedCarouselWithPaddingWrapperOnMobile:G,hasHeaderBorderTop:j,hasImageCenteredButton:z,hasIncreasedFooterMargin:q,hasIncreasedPaddingTop:K,hasIncreasedVerticalPadding:J,hasIncreasedVerticalPaddingTop:Q,hasMarginOnDesktop:X,hasMinimalVerticalSpacing:Y=!1,hasMobileControls:Z,hasModerateSpacing:ee,hasNoCarouselBottomSpacing:te,hasNoHorizontalScrollCarousel:oe,hasNormalCaseStrapline:ae,hasNoTopBottomMarginOnMobile:ie,hasReducedBottomMargin:re,hasReducedMargin:ne,hasThinBorder:le,hasUnderlineHed:se,hideDangerousDek:de,hideDesktopPagination:me,hideHeaderBorder:ce,hideRubricItemSummary:ue,hideStrapline:pe,isCarouselFullBleed:ge,isCarouselFullBleedRight:he,isCarouselBodyFullBleedRight:ye,isDestinationBundle:be,lowestHierarchy:fe,paginationStyle:Ce,shouldHideBylines:Se,shouldHideCarouselBylines:$e,shouldDisableCarouselTitleLetterSpacing:we,shouldOverrideTypeToken:ke,shouldPreferCollectionGrid:ve,shouldShowCarouselItemsViewed:Te,shouldTreatTabletLikeMobile:xe,shouldUseAdInCollectionGrid:Ie,shouldUseMediumBreakpoint:Be,summaryCollageVariation:Ee,summaryItemVariation:De})=>{i.useEffect((()=>{u("VersoFeatures")}),[]);const{formatMessage:He}=l(),Ne=C&&C.layout,Pe=(({items:e=[]},t,o,a,i)=>{if(a&&P[a])return P[a];const r=e.length;return o&&0!==r&&r%3==0?x.ThreeColumnsWithAdSection:t?N[r]||H[r]||r&&H[9]||null:H[r]?.[i]||H[r]||N[r]||r&&H[9]||null})(C,ve,Ie,Ne,Ee),[Me]=i.useState((()=>Pe&&Pe.CarouselItem?parseInt(r(),10):0));if(!Pe)return null;const{curatedSearchHed:Le="",shouldHideVideoDek:Fe,dangerousDek:Ae,dangerousHed:Re,items:_e,shouldEnableBundleComponentAnalytics:Ve,viewAllButton:We}=C,Oe=y[n],Ue=L?"":Re,Ge=_e.some((e=>e.offers)),je=e=>s(f,e.contentType);if(Pe&&Pe.CarouselItem)return i.createElement(d,{backgroundColor:e,className:a("product__carousel",{"product__carousel--has-increased-padding":e,"product__carousel--has-moderate-padding":ee,"product__carousel--has-full-bleed":ge,"product__carousel--has-full-bleed-right":he,"product__carousel--body-has-full-bleed-right":ye}),hasOffersLink:Ge,hasCarouselTopMargin:M,shouldOverrideTypeToken:ke,hasFullBleedCarouselWithPaddingWrapperOnMobile:G,hasMarginOnDesktop:X,shouldDisableCarouselTitleLetterSpacing:we},i.createElement(h,{pos:Me,contentAlign:o,controlPosition:"center",controlPlacement:"space-between",controlButtonIcon:S,className:a({"carousel--has-moderate-spacing":ee||te}),dangerousHed:Re,hasCarouselTopMargin:M,hasCarouselDekMarginBottom:I,hasCustomTypeToken:_,hasDecreasedSectionTitleMargin:O,hasHeaderBorderTop:j,hasIncreasedFooterMargin:q,hasModerateSpacing:ee,hasNoHorizontalScrollCarousel:oe,hasPagination:!0,paginationStyle:Ce,hideHeaderBorder:ce,hasCarouselSectionTitle:L,hasDividerAboveCarouselSectionTitle:V,hasDividerBelowCarouselSectionTitle:W,hasControls:F,hasMobileControls:Z,hasImageCenteredButton:z,hasCustomSlider:A,strapline:Ae,title:Ue,hideDesktopPagination:me,hideStrapline:pe,hasThinBorder:le,hasNormalCaseStrapline:ae,shouldShowCarouselItemsViewed:Te,hasFullBleedChevrons:U,carouselControlTheme:t},_e.map(((e,t)=>{const o=D.addDataSectionTitleAttribute(Ve,Re,t);return i.createElement(h.CarouselItem,{...b,key:`product-bundle-${t}`,carouselTitle:C.dangerousHed,carouselItemIndex:t,carouselItemName:e.dangerousHed,pos:Me},i.createElement(Oe,{...e,analyticsDataAttribute:o,hasBorder:!1,hasBorderOnMobileAndTabletOnly:!1,hasRule:!0,hasUnderlineHed:se,clickHandlerHed:()=>((e,t,o,a,i)=>{E({type:"click",label:e,subject:"carousel",items:[{content_title:a.dangerousHed.replace(/<[^>]*>/g,""),content_type:a.contentType,content_url:window&&window.location.origin+a.url,content_id:a.id}],placement:"mid-content",index:o-1,total_index:i}),window.dataLayer&&window.dataLayer.push({event:"carousel-click","carousel-name":e,"carousel-position":t,"carousel-click-position":o,"carousel-click-text":a.dangerousHed})})(C.dangerousHed,Me,t+1,e,_e.length),hedTag:"h3",hideRubricItemSummary:(!be||!B.includes(e.contentType))&&ue,isLazy:t>4,shouldHideBylines:$e,shouldHideDangerousDek:de,shouldHideIcon:!1,shouldHideMetadataSecondary:!1,shouldAppendReadMoreLinkForDek:je(e)}))}))),We&&We.shouldShowViewAllButton&&i.createElement(c,{hasCarouselButtonIncreasedMarginBottom:T},i.createElement(g,{href:We.viewAllSlug||"/",target:"_self",inputKind:"link",key:"carousel-footer-view-all-button",dataAttrs:{"data-test-id":"carousel-footer-view-all-button"},label:`${He(p.viewAllButton)} ${fe} ${We.viewAllContentType}`})));const ze=$.length>0&&$.includes(Ne)?e:null,qe=$.length>0&&$.includes(Ne);return i.createElement(m,{className:a("verso-features",{"verso-features--has-increased-padding":J,"verso-features--has-increased-padding-top":K}),hasMinimalVerticalSpacing:Y,hasReducedBottomMargin:re,hasReducedMargin:ne,hasIncreasedVerticalPaddingTop:Q,hasNoTopBottomMarginOnMobile:ie,backgroundColor:ze,shouldUseCustomMargin:R},i.createElement(Pe,{...C,hideRubricItemSummary:ue,recircRiver:(Ke=Le,Ke.replace(/<[^>]*>/g,"")),shouldHideBylines:Se,summaryItemVariation:De,hasBottomBorderOnLargeScreen:k,hasBottomBorderLargeMargin:v,hasBorderOnMobileAndTabletOnly:w,shouldTreatTabletLikeMobile:xe,shouldUseMediumBreakpoint:Be,shouldHideVideoDek:Fe,isInverted:qe}));var Ke};M.defaultProps={backgroundColor:null,carouselControlTheme:"",carouselItemProps:{width:{sm:"85%",lg:"40%",xl:"28%",xxl:"28%"},spacing:{sm:"9px",md:"12px",lg:"16px",xl:"16px",xxl:"20px"}},carouselSummaryItemVariation:"TextBelowLeft",controlButtonIcon:"ChevronIcon",enableComponentsWithBackgroundColor:[],hasCarouselButtonIncreasedMarginBottom:!1,hasControls:!0,hasCustomSlider:!0,hasCustomTypeToken:!1,hasDecreasedSectionTitleMargin:!1,hasDividerAboveCarouselSectionTitle:!0,hasDividerBelowCarouselSectionTitle:!0,hasFullBleedCarouselWithPaddingWrapperOnMobile:!1,hasFullBleedChevrons:!1,hasHeaderBorderTop:!1,hasImageCenteredButton:!0,hasIncreasedFooterMargin:!1,hasIncreasedPaddingTop:!1,hasIncreasedVerticalPadding:!1,hasIncreasedVerticalPaddingTop:!1,hasMarginOnDesktop:!1,hasMobileControls:!0,hasModerateSpacing:!1,hasNoCarouselBottomSpacing:!1,hasNoHorizontalScrollCarousel:!1,hasNoTopBottomMarginOnMobile:!1,hasNormalCaseStrapline:!1,hasThinBorder:!1,hasUnderlineHed:!0,hideDangerousDek:!1,hideDesktopPagination:!1,hideHeaderBorder:!0,isCarouselBodyFullBleedRight:!1,isCarouselFullBleed:!1,isCarouselFullBleedRight:!1,shouldHideCarouselBylines:!0,shouldOverrideTypeToken:!1,shouldShowCarouselItemsViewed:!1},M.propTypes={backgroundColor:n.oneOf([null,"light","dark","brand","black","white"]),carouselContentAlign:n.oneOf(["left","center"]),carouselControlTheme:n.string,carouselItemProps:n.object,carouselSummaryItemVariation:n.string,container:n.object,contentTypesForViewAll:n.array,controlButtonIcon:n.oneOf(["ChevronIcon","ArrowIcon"]),enableComponentsWithBackgroundColor:n.array,hasBorderOnMobileAndTabletOnly:n.bool,hasBottomBorderLargeMargin:n.bool,hasBottomBorderOnLargeScreen:n.bool,hasCarouselButtonIncreasedMarginBottom:n.bool,hasCarouselDekMarginBottom:n.bool,hasCarouselSectionTitle:n.bool,hasCarouselTopMargin:n.bool,hasControls:n.bool,hasCustomSlider:n.bool,hasCustomTypeToken:n.bool,hasDecreasedSectionTitleMargin:n.bool,hasDividerAboveCarouselSectionTitle:n.bool,hasDividerBelowCarouselSectionTitle:n.bool,hasFullBleedCarouselWithPaddingWrapperOnMobile:n.bool,hasFullBleedChevrons:n.bool,hasHeaderBorderTop:n.bool,hasImageCenteredButton:n.bool,hasIncreasedFooterMargin:n.bool,hasIncreasedPaddingTop:n.bool,hasIncreasedVerticalPadding:n.bool,hasIncreasedVerticalPaddingTop:n.bool,hasMarginOnDesktop:n.bool,hasMinimalVerticalSpacing:n.bool,hasMobileControls:n.bool,hasModerateSpacing:n.bool,hasNoCarouselBottomSpacing:n.bool,hasNoHorizontalScrollCarousel:n.bool,hasNormalCaseStrapline:n.bool,hasNoTopBottomMarginOnMobile:n.bool,hasReducedBottomMargin:n.bool,hasReducedMargin:n.bool,hasThinBorder:n.bool,hasUnderlineHed:n.bool,hideDangerousDek:n.bool,hideDesktopPagination:n.bool,hideHeaderBorder:n.bool,hideRubricItemSummary:n.bool,hideStrapline:n.bool,isCarouselBodyFullBleedRight:n.bool,isCarouselFullBleed:n.bool,isCarouselFullBleedRight:n.bool,isDestinationBundle:n.bool,lowestHierarchy:n.string,paginationStyle:n.oneOf(["bullet","slider"]),shouldDisableCarouselTitleLetterSpacing:n.bool,shouldHideBylines:n.bool,shouldHideCarouselBylines:n.bool,shouldOverrideTypeToken:n.bool,shouldPreferCollectionGrid:n.bool,shouldShowCarouselItemsViewed:n.bool,shouldTreatTabletLikeMobile:n.bool,shouldUseAdInCollectionGrid:n.bool,shouldUseCustomMargin:n.bool,shouldUseMediumBreakpoint:n.bool,summaryCollageVariation:n.string,summaryItemVariation:n.string,viewAllButton:n.shape({shouldShowViewAllButton:n.bool,viewAllContentType:n.string,viewAllSlug:n.string})},M.displayName="VersoFeatures",e.exports=M},46793:(e,t,o)=>{const{asConfiguredComponent:a}=o(12892),i=o(27469);e.exports=a(i,"VersoFeatures")},83253:(e,t,o)=>{const a=o(3442);t.A=(0,a.defineMessages)({viewAllButton:{id:"VersoFeatures.viewAllButton",defaultMessage:"View All",description:"Aria label text for verso feature view all button"}})},26134:(e,t,o)=>{const a=o(96540),i=o(5556),{useIntl:r}=o(3442),n=o(73275),l=o(35864),{componentTracking:s}=o(90090),{asConfiguredComponent:d}=o(12892),m=o(77816).A,c=o(73730),{VersoIssueFeatureHed:u,VersoIssueFeatureDek:p,VersoIssueFeatureWrapper:g,VersoIssueFeatureSectionTitle:h,VersoIssueFeatureMain:y,VersoIssueFeatureDekContainer:b,VersoIssueFeatureTocWrap:f,VersoIssueFeatureToc:C,VersoIssueFeatureMagazineContainer:S,VersoIssueFeatureMagazineIssueDate:$,VersoIssueFeatureMagazineIssueName:w,VersoIssueFeatureMagazineIssueImage:k,VersoIssueFeatureMagazineLink:v,VersoIssueFeatureMagazineIssueCaption:T}=o(72542),{trackComponent:x}=o(92716),{getVariationNames:I}=o(81372),B=({btnStyle:e,buttonVariation:t,dangerousDek:o,dangerousHed:i,hideItemHed:d,hideSectionTitle:I,hideSourceDek:B,hideSourceHed:E,issueFeatureLabel:D,items:H,sectionTitleVariation:N="LineAboveLineBelowTextLeft",shouldEnableBundleComponentAnalytics:P,shouldEnableImageAccessibility:M,shouldUseButtonAsLink:L,shouldUseMagazineLinkFromBundleItem:F,shouldUseDescriptionPrimary:A,showImageCaption:R,trackingNamespace:_,variations:{contentAlign:V,isFullBleed:W,isDarkBackground:O,layoutPosition:U}})=>{a.useEffect((()=>{x("VersoIssueFeature")}),[]);const{formatMessage:G}=r(),j=H[0];if(!j)return null;const z=s.addDataSectionTitleAttribute(P,_?.toc),q=s.addDataSectionTitleAttribute(P,_?.issueCover),K=s.addDataSectionTitleAttribute(P,_?.inlineLinks),J=s.addDataSectionTitleAttribute(P,_?.inlineHedLinks),Q=F?j.url:"/magazine",X=M?{tabIndex:-1,"aria-hidden":!0}:{},Y=l[N]||l,Z=c[t],ee=D||G(m.issueFeatureLabel);return a.createElement(g,{dataTestId:"VersoIssueFeatureWrapper"},!I&&a.createElement(h,{as:Y,dangerousHed:i,hasDividerAbove:!0,hasDividerBelow:!0,hedTag:"h2",link:{html:o}}),a.createElement(y,{className:"verso-issue-feature__main",layoutPosition:U,isDarkBackground:O},a.createElement(b,{"data-testid":"VersoIssueFeatureDekContainer",contentAlign:V},!d&&a.createElement(u,{"data-testid":"VersoIssueFeatureHed",...J,dangerouslySetInnerHTML:{__html:j.dangerousHed}}),a.createElement(p,{"data-testid":"VersoIssueFeatureDek",...K,dangerouslySetInnerHTML:{__html:j.dangerousDek},shouldUseDescriptionPrimary:A}),a.createElement(f,{"data-testid":"VersoIssueFeatureTocWrap",...z,contentAlign:V},L?a.createElement(Z,{"data-testid":"VersoIssueFeatureButtonComponent",btnStyle:e,label:ee,ariaLabel:ee,href:Q,inputKind:"link"}):a.createElement(C,{"data-testid":"VersoIssueFeatureToc",href:Q},ee))),a.createElement(S,{"data-testid":"VersoIssueFeatureMagazineContainer"},!E&&a.createElement($,{className:"verso-issue-feature__magazine-issue-date","data-testid":"VersoIssueFeatureMagazineIssueDate",dangerouslySetInnerHTML:{__html:j.dangerousHed}}),!B&&j.source?.dek&&a.createElement(w,{className:"verso-issue-feature__magazine-issue-name","data-testid":"VersoIssueFeatureMagazineIssueName"},j.source.dek),j.image&&a.createElement(k,{"data-testid":"VersoIssueFeatureMagazineIssueImage",...q,isFullBleed:W},a.createElement(v,{href:Q,"data-testid":"VersoIssueFeatureMagazineLink",...X},a.createElement(n,{...j.image}))),R&&j?.image?.caption&&a.createElement(T,{"data-testid":"VersoIssueFeatureMagazineIssueCaption"},j.image.caption))))},E=I(c);B.propTypes={btnStyle:i.oneOf(["filled","outlined","text"]),buttonVariation:i.oneOf(E),dangerousDek:i.string,dangerousHed:i.string.isRequired,hideItemHed:i.bool,hideSectionTitle:i.bool,hideSourceDek:i.bool,hideSourceHed:i.bool,issueFeatureLabel:i.string,items:i.arrayOf(i.shape()).isRequired,sectionTitleVariation:i.string,shouldEnableBundleComponentAnalytics:i.bool,shouldEnableImageAccessibility:i.bool,shouldUseButtonAsLink:i.bool,shouldUseDescriptionPrimary:i.bool,shouldUseMagazineLinkFromBundleItem:i.bool,showImageCaption:i.bool,trackingNamespace:i.object,variations:i.shape({contentAlign:i.oneOf(["center","right","left"]),isDarkBackground:i.bool,isFullBleed:i.bool,layoutPosition:i.oneOf(["image-left","image-right"])})},B.defaultProps={btnStyle:"text",buttonVariation:"Primary",hideItemHed:!0,hideSectionTitle:!1,hideSourceDek:!1,hideSourceHed:!1,sectionTitleVariation:"LineAboveLineBelowTextLeft",shouldEnableImageAccessibility:!1,shouldUseButtonAsLink:!1,shouldUseDescriptionPrimary:!0,shouldUseMagazineLinkFromBundleItem:!1,showImageCaption:!0,variations:{contentAlign:"left",isDarkBackground:!1,isFullBleed:!1,layoutPosition:"image-right"}},B.displayName="VersoIssueFeature",e.exports=d(B,"VersoIssueFeature")},29794:(e,t,o)=>{e.exports=o(17965)},72542:(e,t,o)=>{const{default:a,css:i}=o(75999),{GridItem:r}=o(40653),n=o(86659),{BREAKPOINTS:l}=o(96472),{BaseLink:s,BaseText:d}=o(76955),{ResponsiveImageContainer:m}=o(7228),{calculateSpacing:c,getColorToken:u,minScreen:p,getTypographyStyles:g}=o(26865),h=a(d).withConfig({displayName:"VersoIssueFeatureDek"})`
  margin-top: 0;
  margin-bottom: ${c(6)};

  ${p(l.md)} {
    order: 2;
    margin-top: ${c(2)};
    margin-bottom: ${c(2)};
  }

  a {
    color: ${u("colors.discovery.lead.secondary.description")};
  }
  ${({shouldUseDescriptionPrimary:e})=>!e&&g("typography.definitions.discovery.description-core")};

  .small {
    font-variant: small-caps;
    text-transform: lowercase;
    font-style: normal;
  }
`;h.defaultProps={colorToken:"colors.discovery.lead.secondary.description",typeIdentity:"typography.definitions.discovery.description-feature"};const y=a(d).withConfig({displayName:"VersoIssueFeatureHed"})`
  margin-top: ${c(6)};
  ${p(l.md)} {
    margin-top: ${c(2)};
  }
`;y.defaultProps={colorToken:"colors.discovery.lead.primary.hed",typeIdentity:"typography.definitions.discovery.hed-core-primary"};const b=a(n.WithMargins).withConfig({displayName:"VersoIssueFeatureWrapper"})`
  > ${r} {
    grid-column: 1/-1;
  }
`,f=a.span.withConfig({displayName:"VersoIssueFeatureSectionTitle"})``,C=i`
  background-color: ${u("colors.discovery.body.dark.background")};
`,S=a(n.TwoUpFullBleedNoGap).withConfig({displayName:"VersoIssueFeatureMain"})`
  && {
    align-items: center;
    column-gap: ${c(4)};
  }

  > ${r}:first-child {
    order: 2;
  }

  > ${r} + ${r} {
    order: 1;
  }

  ${p(l.md)} {
    > ${r}:first-child {
      order: ${({layoutPosition:e})=>"image-left"===e?2:1};
    }

    > ${r} + ${r} {
      order: ${({layoutPosition:e})=>"image-left"===e?1:2};
    }
  }

  ${({isDarkBackground:e})=>e&&C}
`,$=a.div.withConfig({displayName:"VersoIssueFeatureDekContainer"})`
  text-align: center;
  ${p(l.md)} {
    ${({contentAlign:e})=>`text-align: ${e};`}
  }
`,w=a.div.withConfig({displayName:"VersoIssueFeatureTocWrap"})`
  margin-bottom: ${c(6)};
  text-align: center;
  ${p(l.md)} {
    margin-bottom: 0;
    ${({contentAlign:e})=>`text-align: ${e};`}
  }
`,k=a(s).withConfig({displayName:"VersoIssueFeatureToc"})``;k.defaultProps={as:"a",colorSecondaryLinkToken:"colors.interactive.base.dark",colorStaticLinkToken:"colors.interactive.base.brand-primary",colorToken:"colors.interactive.base.brand-primary",typeToken:"typography.definitions.foundation.link-primary"};const v=a.div.withConfig({displayName:"VersoIssueFeatureMagazineContainer"})`
  padding-top: ${c(4)};
  text-align: center;
  ${p(l.md)} {
    padding-top: 0;
  }
`,T=a(d).withConfig({displayName:"VersoIssueFeatureMagazineIssueDate"})``;T.defaultProps={as:"div",bottomSpacing:.5,typeIdentity:"typography.definitions.globalEditorial.context-primary"};const x=a(d).withConfig({displayName:"VersoIssueFeatureMagazineIssueName"})``;x.defaultProps={colorToken:"colors.discovery.body.white.context-signature",typeIdentity:"typography.definitions.globalEditorial.context-primary"};const I=a.div.withConfig({displayName:"VersoIssueFeatureMagazineIssueImage"})`
  margin: auto;
  ${({isFullBleed:e})=>e?`\n       ${m} {\n          width: 100%;\n        }\n      `:`\n      max-width: 154px;\n      ${p(l.md)} {\n          max-width: 244px;\n      }\n      span {\n        box-shadow: 0 0 24px 0 rgba(45, 45, 45, 0.16);\n      }\n      padding: ${c(2)} 0;\n    `}
`,B=a(s).withConfig({displayName:"VersoIssueFeatureMagazineLink"})``,E=a(d).withConfig({displayName:"VersoIssueFeatureMagazineIssueCaption"})``;E.defaultProps={bottomSpacing:2,colorToken:"colors.interactive.base.dark",typeIdentity:"typography.definitions.globalEditorial.context-secondary"},e.exports={VersoIssueFeatureDek:h,VersoIssueFeatureHed:y,VersoIssueFeatureWrapper:b,VersoIssueFeatureSectionTitle:f,VersoIssueFeatureMain:S,VersoIssueFeatureDekContainer:$,VersoIssueFeatureTocWrap:w,VersoIssueFeatureToc:k,VersoIssueFeatureMagazineContainer:v,VersoIssueFeatureMagazineIssueDate:T,VersoIssueFeatureMagazineIssueName:x,VersoIssueFeatureMagazineIssueImage:I,VersoIssueFeatureMagazineLink:B,VersoIssueFeatureMagazineIssueCaption:E}},77816:(e,t,o)=>{const a=o(3442);t.A=(0,a.defineMessages)({issueFeatureLabel:{id:"VersoIssueFeature.IssueFeatureLabel",defaultMessage:"Table of Contents »",description:"Label for magazine link"}})},17965:(e,t,o)=>{const{asVariation:a}=o(81372),i=o(26134);i.TextCenterImageLeftDark=a(i,"TextCenterImageLeftFullBleed",{contentAlign:"center",isDarkBackground:!0,layoutPosition:"image-left"},{}),i.TextCenterImageLeftFullBleed=a(i,"TextCenterImageLeftFullBleed",{contentAlign:"center",isFullBleed:!0,layoutPosition:"image-left"},{}),i.TextCenterImageLeftFullBleedDark=a(i,"TextCenterImageLeftFullBleedDark",{contentAlign:"center",isDarkBackground:!0,isFullBleed:!0,layoutPosition:"image-left"},{}),e.exports=i},63395:(e,t,o)=>{const a=o(96540),i=o(5556),r=o(97200),n=o(30830),l=o(75871),s=o(51125),{Disclaimer:d}=o(74307),{Title:m,VersoNativeProductCarouselWrapper:c}=o(97840),{trackComponent:u}=o(92716),p={width:{sm:"calc(45% - 12px)",lg:"calc(28% - 12px)"},spacing:{sm:"0px",lg:"12px"}},g=({dangerousHed:e,hasNoHorizontalScrollCarousel:t,hasMargin:o,isFirstProductListingContainer:i,hideAffiliateDisclaimer:g,affiliateDisclaimer:h,items:y=[]})=>{const[b]=a.useState(parseInt(r(),10));a.useEffect((()=>{u("VersoNativeProductCarousel")}),[]);const f=y.length>0&&!g&&i;return a.createElement(c,{hasMargin:o},e&&a.createElement(m,{dangerousHed:e}),a.createElement(d.TextCenterNoTopRule,{isEnabled:f,disclaimerHtml:h}),y.length&&a.createElement(n,{className:"product__carousel__bundle",controlPosition:"center",controlPlacement:"space-between",hasNoHorizontalScrollCarousel:t,hasPagination:!0,dangerousHed:e,pos:b,isUpcEnabled:y[0].isUpcEnabled},y.map(((t,o)=>{const i={...t,id:t.productId,offers:t.multipleOffers,layout:"ProductEmbed",index:o};return a.createElement(n.CarouselItem,{...p,key:`product-bundle-${o}`,carouselTitle:e,carouselItemIndex:o,carouselItemName:t.dangerousHed,pos:b},t.isUpcEnabled?a.createElement(s,{type:"embed",brand:t.productBrand,offers:t.multipleOffers,index:o,...t,className:"product__carousel__card",isLazy:!0,hedTag:"h3",data_item:i,hasImpressionTracking:!0,layout:"ContentCarousel"}):a.createElement(l,{index:o,...t,className:"product__carousel__card",isLazy:!0,hedTag:"h3",layout:"ContentCarousel"}))}))))};g.propTypes={affiliateDisclaimer:i.string,dangerousHed:i.string.isRequired,hasMargin:i.bool,hasNoHorizontalScrollCarousel:i.bool,hideAffiliateDisclaimer:i.bool,isFirstProductListingContainer:i.bool,items:i.array.isRequired},g.defaultProps={hasMargin:!1,hasNoHorizontalScrollCarousel:!0,hideAffiliateDisclaimer:!1,isFirstProductListingContainer:!1},g.displayName="VersoNativeProductCarousel",e.exports=g},31828:(e,t,o)=>{const{asConfiguredComponent:a}=o(12892),i=o(63395);e.exports=a(i,"VersoNativeProductCarousel")},97840:(e,t,o)=>{const a=o(75999).default,{calculateSpacing:i}=o(26865),{applyGridSpacing:r,cssVariablesGrid:n}=o(1123),l=a(o(35864).LineAboveLineBelowTextCenter).withConfig({displayName:"Title"})`
  margin-bottom: ${i(4)};
`,s=a.div.withConfig({displayName:"VersoNativeProductCarouselWrapper"})`
  ${n}
  ${({hasMargin:e})=>e&&r("padding")}
`;e.exports={Title:l,VersoNativeProductCarouselWrapper:s}},31300:(e,t,o)=>{const a=o(96540),i=o(5556),r=o(31830),n=o(19057),{Disclaimer:l}=o(74307),{VersoNativeProductTitle:s}=o(41526),{trackComponent:d}=o(92716),m=({dangerousHed:e,isSponsoredAffiliateLinksEnabled:t,items:o=[]})=>{a.useEffect((()=>{d("VersoNativeProduct")}),[]);const i=o.length>=3,m=o.length<=2;return a.createElement(a.Fragment,null,e&&a.createElement(s,{dangerousHed:e}),a.createElement(l.TextCenterNoTopRule,{isEnabled:t}),i&&a.createElement(r,{childTypes:["product"]},o.map(((e,t)=>a.createElement(n.ImageTop,{...e,key:`native-product-embed-top-${t}`})))),m&&a.createElement(r,{childTypes:["product"]},o.map(((e,t)=>a.createElement(n.ImageLeftWithButtonAndTextCentered,{...e,key:`native-product-embed-left-${t}`})))))};m.propTypes={dangerousHed:i.string.isRequired,isSponsoredAffiliateLinksEnabled:i.bool,items:i.array.isRequired},m.displayName="VersoNativeProduct",e.exports=m},72775:(e,t,o)=>{const{asConfiguredComponent:a}=o(12892),i=o(31300);e.exports=a(i,"VersoNativeProduct")},41526:(e,t,o)=>{const{default:a}=o(75999),{calculateSpacing:i}=o(26865),r=a(o(35864).LineAboveLineBelowTextCenter).withConfig({displayName:"VersoNativeProductTitle"})`
  margin-bottom: ${i(4)};
`;e.exports={VersoNativeProductTitle:r}},39812:(e,t,o)=>{const a=o(5556),i=o(96540),r=o(49350),n=o(10220),{VersoPlpCuratedWrapper:l}=o(20519),s=e=>{const{hed:t,dek:o,groups:a,gridConfig:s,hasAffiliateLinkDisabled:d,hasCarouselSliderPagination:m,templateLayout:c,isGrid:u,isSeriesNavigation:p,productVisualAsset:g,expertCardContent:h,productList:y=[],shouldAppendReadMoreLinkForDek:b,showShopNowButton:f,summaryItemVariation:C,isUpcEnabled:S,paginationStyle:$,shouldUseSmallHed:w,isPlpCurated:k,isContentCenter:v,shouldNavigateToNewTab:T,hasPadding:x,hasCustomSlider:I,hideDesktopPagination:B,hasBorder:E,affiliateDisclaimer:D,isFirstProductListingContainer:H,hideAffiliateDisclaimer:N,hideRubricLink:P}=e;return"VisualCarousel"===c?i.createElement(l,null,i.createElement(r,{hed:t,productList:y,productVisualAsset:g,expertCardContent:h,summaryItemVariation:C,shouldAppendReadMoreLinkForDek:b,showShopNowButton:f,isUpcEnabled:S,isContentCenter:v,isPlpCurated:k,shouldNavigateToNewTab:T,hideDesktopPagination:B,affiliateDisclaimer:D,isFirstProductListingContainer:H,hasAffiliateLinkDisabled:d,hideAffiliateDisclaimer:N,hideRubricLink:P})):i.createElement(l,null,i.createElement(n,{dangerousHed:t,dangerousDek:o,groups:a,gridConfig:s,isGrid:u,layout:c,hasCarouselSliderPagination:m,summaryItemVariation:C,shouldAppendReadMoreLinkForDek:b,showShopNowButton:f,isUpcEnabled:S,shouldUseSmallHed:w,isContentCenter:!p&&v,isPlpCurated:k,shouldNavigateToNewTab:T,paginationStyle:$,hasPadding:x,hasCustomSlider:I,hideDesktopPagination:B,hasBorder:E,isFirstProductListingContainer:H,affiliateDisclaimer:D,hasAffiliateLinkDisabled:d,isSeriesNavigation:p,hasBorderBottom:p,hideAffiliateDisclaimer:N,hideRubricLink:P}))};s.propTypes={affiliateDisclaimer:a.string,dek:a.string,expertCardContent:a.object,gridConfig:a.object,groups:a.array,hasAffiliateLinkDisabled:a.bool,hasBorder:a.bool,hasCarouselSliderPagination:a.bool,hasCustomSlider:a.bool,hasPadding:a.bool,hed:a.string,hideAffiliateDisclaimer:a.bool,hideDesktopPagination:a.bool,hideRubricLink:a.bool,isContentCenter:a.bool,isFirstProductListingContainer:a.bool,isGrid:a.bool,isPlpCurated:a.bool,isSeriesNavigation:a.bool,isUpcEnabled:a.bool,paginationStyle:a.string,productList:a.array,productVisualAsset:a.object,shouldAppendReadMoreLinkForDek:a.bool,shouldNavigateToNewTab:a.bool,shouldUseSmallHed:a.bool,showShopNowButton:a.bool,summaryItemVariation:a.string,templateLayout:a.string},e.exports=s},18853:(e,t,o)=>{const{asConfiguredComponent:a}=o(12892),i=o(39812);e.exports=a(i,"VersoPlpCurated")},20519:(e,t,o)=>{const{default:a}=o(75999),{calculateSpacing:i}=o(26865),r=a.div.withConfig({displayName:"VersoPlpCuratedWrapper"})`
  ${({hasPaddingTop:e})=>e&&`padding-top: ${i(4)}`}
`;e.exports={VersoPlpCuratedWrapper:r}},91424:(e,t,o)=>{const a=o(32485),i=o(5556),r=o(96540),{trackComponent:n}=o(92716),{encodeImageURI:l}=o(96165),{LinkBanner:s}=o(82873),d=o(18463),m=o(73275),c=o(35864),{VersoSummarySpotlightByline:u,VersoSummarySpotlightContainer:p,VersoSummarySpotlightContentDivider:g,VersoSummarySpotlightLeadItem:h,VersoSummarySpotlightLeadItemContainer:y,VersoSummarySpotlightLeadItemWrapper:b,VersoSummarySpotlightSecondaryItems:f,VersoSummarySpotlightSecondaryItemsWrapper:C,VersoSummarySpotlightSectionTitle:S,VersoSummarySpotlightWrapper:$}=o(78021),w=({image:e,className:t,contributor:o,dangerousDek:i,dangerousHed:m,rubric:w,secondaryItems:k,sectionHed:v,url:T})=>{r.useEffect((()=>{n("VersoSummarySpotlight")}),[]);const x={links:k,bannerType:"visual-link-banner"},I=e.segmentedSources?{sm:Object.values(e.segmentedSources.sm).pop(),lg:Object.values(e.segmentedSources.lg).pop()}:"",B={smUrl:l(I.sm.url),lgUrl:l(I.lg.url)};return r.createElement($,{className:a("verso-summary-spotlight",t)},r.createElement(b,{imageSources:B},r.createElement(p,null,r.createElement(y,null,v&&r.createElement(S,null,r.createElement(c,{dangerousHed:v,hasDividerAbove:!0,hasDividerBelow:!1,textAlign:"left","data-testid":"section-title"})),r.createElement(h,null,r.createElement(d,{contentAlign:"left",dangerousHed:m,dangerousDek:i,rubric:w,shouldLeftAlignContent:!0,url:T,hasLeftMargin:!1,rubricVariation:"Item",shouldDisplayDangerousDekOverlay:!0}),o?.items&&r.createElement(u,{...o}))),r.createElement(g,null))),r.createElement(C,null,r.createElement(p,null,r.createElement(f,null,r.createElement(s,{linkBannerData:x})))))};w.propTypes={className:i.string,contributor:i.object,dangerousDek:i.string.isRequired,dangerousHed:i.string.isRequired,image:i.shape(m.propTypes).isRequired,rubric:i.object,secondaryItems:i.array,sectionHed:i.string,url:i.string.isRequired},w.displayName="VersoSummarySpotlight",e.exports=w},22651:(e,t,o)=>{const a=o(91424),{asConfiguredComponent:i}=o(12892);e.exports=i(a,"VersoSummarySpotlight")},78021:(e,t,o)=>{const{default:a}=o(75999),{BREAKPOINTS:i}=o(96472),r="1279px",{applyGridSpacing:n,cssVariablesGrid:l}=o(1123),{calculateSpacing:s,getColorStyles:d,getColorToken:m,getTypographyStyles:c,maxScreen:u,minScreen:p}=o(26865),{OverlaySummaryItemBylines:g,OverlaySummaryItemContent:h,OverlaySummaryItemDek:y,OverlaySummaryItemHed:b}=o(3265),f=o(70366),{BylineLink:C,BylinePreamble:S}=o(74423),$=o(74479),{GridItem:w}=o(40653),{SectionTitleHed:k,SectionTitleRoot:v}=o(33500),{RubricName:T}=o(6613),{LinkBannerWrapper:x}=o(89635),{ImageWrapper:I,LeftScrollButton:B,LinkBannerRubric:E,NavLink:D,NavList:H,NavListItem:N,NavListItemContent:P,NavListWrapper:M,RightScrollButton:L,VisualTextWrap:F}=o(79424),A=a.section.withConfig({displayName:"VersoSummarySpotlightWrapper"})``,R=a.div.withConfig({displayName:"VersoSummarySpotlightContainer"})`
  margin: 0 auto;
  max-width: calc(${i.xxl} - (2 * ${s(8)}));
`,_=a.div.withConfig({displayName:"VersoSummarySpotlightSecondaryItemsWrapper"})`
  background: ${m("colors.consumption.lead.inverted.background")};
  padding-bottom: ${s(5)};
  ${l()}
  ${n("padding")}
`,V=a.div.withConfig({displayName:"VersoSummarySpotlightLeadItemWrapper"})`
  position: relative;
  background-position: top;
  background-size: cover;
  padding: ${s(3)};

  ${p(i.md)} {
    padding-top: ${s(5)};
    padding-bottom: ${s(5)};
  }
  ${l()}
  ${n("padding")}

    && {
    ${p(i.sm)} {
      padding-top: ${s(2.5)};
      padding-bottom: ${s(5)};
      ${({imageSources:e})=>e.smUrl?`\n                    background-image: linear-gradient(180deg, rgba(0, 0, 0, 0) 0%, #000000 100%), url(${e.smUrl});\n                `:""}
      aspect-ratio: 9/16;
    }
    ${p(i.md)}, ${p(i.lg)}, ${p(i.xl)} {
      padding-top: ${s(5)};
      ${({imageSources:e})=>e.lgUrl?`\n                background-image: linear-gradient(180deg, rgba(0, 0, 0, 0) 0%, #000000 100%), url(${e.lgUrl});\n                `:""}
      aspect-ratio: 6/4;
    }
  }
`,W=a($).withConfig({displayName:"VersoSummarySpotlightLeadItemContainer"})`
  ${w} {
    :nth-of-type(1) {
      ${p(i.sm)} {
        grid-column: 1 / span 4;
      }
      ${p(i.md)} {
        grid-column: 1 / span 12;
      }
    }

    :nth-of-type(2) {
      ${p(i.sm)} {
        position: absolute;
        right: ${s(3)};
        bottom: ${s(10)};
        left: ${s(3)};
        grid-column: 1 / span 4;
      }
      ${p(i.md)} {
        display: grid;
        position: absolute;
        right: ${s(6)};
        bottom: ${s(10)};
        left: ${s(6)};
        grid-gap: inherit;
        grid-column: 1 / span 6;
        grid-template-columns: inherit;
      }
      ${p(i.xl)} {
        right: ${s(8)};
        left: ${s(8)};
      }
      ${p(i.xxl)} {
        right: ${s(20)};
        left: ${s(20)};
      }
    }
  }
`,O=a.span.withConfig({displayName:"VersoSummarySpotlightContentDivider"})`
  display: grid;
  grid-column: 1 /-1;
  margin-top: ${s(5)};
  border-bottom-width: 1px;
  border-bottom-style: solid;
  border-bottom-color: ${m("colors.discovery.body.black.divider")};

  ${p(i.sm)} {
    position: absolute;
    right: ${s(3)};
    bottom: ${s(5)};
    left: ${s(3)};
  }
  ${p(i.md)} {
    display: grid;
    position: absolute;
    right: ${s(6)};
    bottom: ${s(5)};
    left: ${s(6)};
    grid-gap: inherit;
    grid-template-columns: inherit;
  }
  ${p(i.xl)} {
    right: ${s(8)};
    left: ${s(8)};
  }
  ${p(i.xxl)} {
    right: ${s(20)};
    left: ${s(20)};
  }
`,U=a.div.withConfig({displayName:"VersoSummarySpotlightSectionTitle"})`
  grid-column: 1 / span 12;
  ${k} {
    color: ${m("colors.discovery.body.black.heading")};
  }
  ${v} {
    ${({theme:e})=>d(e,"border-color","colors.discovery.body.black.divider")}
  }
`,G=a.div.withConfig({displayName:"VersoSummarySpotlightLeadItem"})`
  grid-column: 1 / span 6;
  text-decoration: none;

  ${b} {
    margin: 0;
    ${c("typography.definitions.discovery.hed-feature")};
    color: ${m("colors.discovery.body.black.heading")};

    &:hover,
    &:focus {
      text-decoration: underline;
    }
  }

  ${y} {
    margin-top: 0;
    ${c("typography.definitions.discovery.description-feature")};
    color: ${m("colors.discovery.body.black.description")};
  }

  && {
    ${h} {
      padding: 0 0 0 0;
    }
  }

  ${T} {
    ${c("typography.definitions.globalEditorial.context-primary")};
    color: ${m("colors.discovery.body.black.context-signature")};
  }

  ${b} {
    margin-top: ${s(2)};
    margin-bottom: ${s(1)};
    ${p(i.sm)} {
      margin-bottom: ${s(.5)};
    }
  }
  ${g} {
    margin: 0;
  }
`,j=a(f).withConfig({displayName:"VersoSummarySpotlightByline"})`
  ${S},
  ${C} {
    ${c("typography.definitions.globalEditorial.accreditation-core")};
    color: ${m("colors.discovery.body.black.accreditation")};
  }
  margin-top: ${s(2)};
`,z=a.div.withConfig({displayName:"VersoSummarySpotlightSecondaryItems"})`
  ${x} {
    position: unset;
    transform: none;
    transition: none;
    opacity: unset;
    border: none;
    background: ${m("colors.consumption.lead.inverted.background")};
  }
  ${E} {
    margin-bottom: ${s(1)};
    ${c("typography.definitions.globalEditorial.context-primary")};
    color: ${m("colors.discovery.body.black.context-signature")};
  }

  && {
    ${D} {
      ${c("typography.definitions.discovery.hed-core-secondary")};
      text-overflow: none;
      color: ${m("colors.discovery.body.black.heading")};
    }
    ${H} {
      grid-template-columns: auto;
      grid-template-rows: auto;
      padding-right: 0;
      padding-left: 0;

      ${p(i.md)} {
        max-width: 100%;
        overflow-x: hidden;
      }
    }
    ${N} {
      :nth-of-type(1) {
        grid-column: 1 / span 3;
      }

      :nth-of-type(2) {
        grid-column: 4 / span 3;
      }

      :nth-of-type(3) {
        grid-column: 7 / span 3;
      }

      :nth-of-type(4) {
        grid-column: 10 / span 3;
      }

      display: initial;

      :nth-of-type(1),
      :nth-of-type(2) {
        ${u(r)} {
          grid-row: 1;
        }
      }

      :nth-of-type(3),
      :nth-of-type(4) {
        ${u(r)} {
          grid-row: 2;
        }
      }

      :nth-of-type(1),
      :nth-of-type(3) {
        ${u(r)} {
          grid-column: 1 / span 6;
        }
      }

      :nth-of-type(2),
      :nth-of-type(4) {
        ${u(r)} {
          grid-column: 7 / span 6;
        }
      }

      :nth-of-type(1),
      :nth-of-type(2),
      :nth-of-type(3),
      :nth-of-type(4) {
        ${u("767px")} {
          grid-area: auto / 1 / auto / span 12;
        }
      }
    }

    ${P} {
      display: grid;
      grid-gap: 1rem;
      grid-template-columns: 3fr auto;
      align-items: start;

      *:first-child {
        order: 1;
      }

      ${u(r)} {
        border-bottom-width: 1px;
        border-bottom-style: solid;
        border-bottom-color: ${m("colors.discovery.body.black.divider")};
        padding-bottom: ${s(1)};
      }
    }
    ${M} {
      height: auto;
      ${B}, ${L} {
        display: none;
      }
    }
    ${I} {
      margin-right: 0;
      width: ${s(12.5)};
    }
  }
  ${F} {
    order: 0;
    margin-right: 0;
    width: unset;
    overflow: unset;
    text-decoration: none;
    text-overflow: unset;
    -webkit-line-clamp: unset;

    span {
      &:hover,
      &:focus {
        text-decoration: underline;
      }
    }
  }
`;e.exports={VersoSummarySpotlightByline:j,VersoSummarySpotlightContainer:R,VersoSummarySpotlightContentDivider:O,VersoSummarySpotlightLeadItem:G,VersoSummarySpotlightLeadItemContainer:W,VersoSummarySpotlightLeadItemWrapper:V,VersoSummarySpotlightSecondaryItems:z,VersoSummarySpotlightSecondaryItemsWrapper:_,VersoSummarySpotlightSectionTitle:U,VersoSummarySpotlightWrapper:A}},65134:(e,t,o)=>{const a=o(5556),i=o(96540),{DiscoveryPullQuoteContainer:r,DiscoveryPullQuoteRubric:n,DiscoveryPullQuoteHead:l,DiscoveryPullQuoteHeadDiv:s,DiscoveryPullQuoteHeadLink:d,DiscoveryPullQuoteDek:m,DiscoveryPullQuoteSource:c,DiscoveryPullQuoteSourceLink:u}=o(12611),{trackComponent:p}=o(92716),g=({className:e,dangerousDek:t,dangerousHed:o,rubric:a,source:g,url:h,hasUnderline:y})=>(i.useEffect((()=>{p("DiscoveryPullQuote")}),[]),i.createElement(r,{className:e},a&&i.createElement(n,{dangerouslySetInnerHTML:{__html:a}}),i.createElement(l,null,y?i.createElement(d,{href:h,dangerouslySetInnerHTML:{__html:o}}):i.createElement(s,{href:h,dangerouslySetInnerHTML:{__html:o}})),t&&i.createElement(m,{dangerouslySetInnerHTML:{__html:t}}),g&&i.createElement(c,null,i.createElement(u,{href:h,dangerouslySetInnerHTML:{__html:g}}))));g.propTypes={className:a.string,dangerousDek:a.string,dangerousHed:a.string.isRequired,hasUnderline:a.bool,rubric:a.string,source:a.string,url:a.string.isRequired},g.defaultProps={hasUnderline:!0},g.displayName="DiscoveryPullQuote",e.exports=g},48985:(e,t,o)=>{e.exports=o(65134)},12611:(e,t,o)=>{const a=o(75999).default,{BaseLink:i}=o(76955),{BREAKPOINTS:r}=o(96472),{calculateSpacing:n,getColorStyles:l,getTypographyStyles:s}=o(26865),d=a.div.withConfig({displayName:"DiscoveryPullQuoteContainer"})`
  ${({theme:e})=>l(e,"background-color","colors.discovery.body.white.background")};

  padding: ${n(6)} ${n(2)};

  @media (min-width: ${r.md}) {
    padding: ${n(7)} ${n(2)};
  }

  text-align: center;
`,m=a.div.withConfig({displayName:"DiscoveryPullQuoteRubric"})`
  ${({theme:e})=>s(e,"typography.definitions.globalEditorial.context-primary")};
  ${({theme:e})=>l(e,"color","colors.consumption.lead.standard.context-signature")};
`,c=a.div.withConfig({displayName:"DiscoveryPullQuoteHead"})`
  margin-top: ${n(2)};
`,u=a(i).withConfig({displayName:"DiscoveryPullQuoteHeadLink"})``;u.defaultProps={colorStaticLinkToken:"colors.consumption.body.standard.subhed",typeToken:"typography.definitions.consumptionEditorial.display-medium"};const p=a(i).withConfig({displayName:"DiscoveryPullQuoteHeadLink"})``;p.defaultProps={colorStaticLinkToken:"colors.consumption.body.standard.subhed",hasUnderline:!1,typeToken:"typography.definitions.consumptionEditorial.display-medium"};const g=a.div.withConfig({displayName:"DiscoveryPullQuoteDek"})`
  ${({theme:e})=>s(e,"typography.definitions.consumptionEditorial.description-feature")};
  ${({theme:e})=>l(e,"color","colors.consumption.body.standard.body")};
  margin-top: ${n(4)};
  @media (min-width: ${r.md}) {
    margin-top: ${n(5)};
  }
`,h=a.div.withConfig({displayName:"DiscoveryPullQuoteSource"})`
  margin-top: ${n(5)};
  @media (min-width: ${r.md}) {
    margin-top: ${n(6)};
  }
`,y=a(i).withConfig({displayName:"DiscoveryPullQuoteSourceLink"})``;y.defaultProps={colorStaticLinkToken:"colors.consumption.body.standard.subhed",typeToken:"typography.definitions.globalEditorial.context-title"},e.exports={DiscoveryPullQuoteContainer:d,DiscoveryPullQuoteRubric:m,DiscoveryPullQuoteHead:c,DiscoveryPullQuoteHeadDiv:p,DiscoveryPullQuoteHeadLink:u,DiscoveryPullQuoteDek:g,DiscoveryPullQuoteSource:h,DiscoveryPullQuoteSourceLink:y}},79499:(e,t,o)=>{e.exports=o(29421)},29421:(e,t,o)=>{const{asVariation:a}=o(81372),i=o(11446);i.MultipleSelect=a(i,"Multiple Select",{isMultiSelect:!0,isSearchable:!1}),i.MultipleSelectSearchable=a(i,"Multiple Select Searchable",{isMultiSelect:!0,isSearchable:!0}),i.MultipleSelectSearchableWithMenuControls=a(i,"Multiple Select Searchable with Menu Controls",{isMultiSelect:!0,isSearchable:!0},{hasMenuControls:!0}),i.Searchable=a(i,"Searchable",{isSearchable:!0}),i.Static=a(i,"Static",{isSearchable:!1}),e.exports=i},95348:(e,t,o)=>{const a=o(32485),i=o(5556),r=o(96540),{trackComponent:n}=o(92716),l=o(54790),{TabsButtonPrimary:s,TabsPanel:d,TabsWrapper:m,TabsContentWrapper:c}=o(66042);function u({buttonLabel:e,className:t,defaultTab:o,hasBorder:i,marquee:u,shouldHandleTabOnLoad:p,shouldUseRoleForLabelWrapper:g,shouldUseTabRoleForNavigation:h,showButton:y,tabContent:b,tabContentTextAlignment:f,tabLabelAlignment:C,tabLabels:S,tabLabelActiveClassName:$,tabLabelInactiveClassName:w,isPreventDefault:k}){r.useEffect((()=>{n("Tabs")}),[]);const[v,T]=r.useState(o),x=S&&S[o]?S[o]:"",[I,B]=r.useState(x.url);r.useEffect((()=>{if(p&&window.location.hash){const e=S.findIndex((e=>!!e.url&&e.url.substring(e.url.indexOf("#"))===window.location.hash));if(e>=0&&e<S.length){const t=S[e];T(e),B(t.url||"")}}}),[p,S]);const E=S.map(((e,t)=>({className:v===t?$:w,attributes:{tabIndex:0,role:"tab","aria-selected":v===t},parentAttributes:g?{role:"presentation"}:{},text:e.text,url:e&&e.url?e.url:"",onClick:o=>{k&&o.preventDefault(),T(t),B(e&&e.url?e.url:""),"function"==typeof e.onClick&&e.onClick()},disableClickTracking:e?.disableClickTracking||!1}))),D=h?{}:{role:"tablist"};return r.createElement(m,{className:a("tabs-component",t),alignLeft:"left"===f,...D},u,r.createElement(l.Section,{attributes:{"aria-label":"Secondary",tabIndex:-1},links:E,hasBorder:i,justify:C,listAttributes:h?{role:"tablist"}:{}}),r.createElement(c,null,b.map(((e,t)=>t+1>S.length?(console.warn("Tabs: TabContent has more items than TabLabels, should be the same, Not building out extra tab content"),null):r.createElement(d,{isActive:v===t,key:t,role:"tabpanel",tabIndex:0},e))),I&&y&&r.createElement(s,{href:I,inputKind:"link",label:e})))}u.defaultProps={buttonLabel:"View All",defaultTab:0,hasBorder:!0,isPreventDefault:!0,shouldHandleTabOnLoad:!1,shouldUseRoleForLabelWrapper:!1,shouldUseTabRoleForNavigation:!1,showButton:!0,tabContentTextAlignment:"center",tabLabelActiveClassName:"tab-link tab-link--active",tabLabelAlignment:"center",tabLabelInactiveClassName:"tab-link"},u.propTypes={buttonLabel:i.string,className:i.string,defaultTab:i.number,hasBorder:i.bool,isPreventDefault:i.bool,marquee:i.element,shouldHandleTabOnLoad:i.bool,shouldUseRoleForLabelWrapper:i.bool,shouldUseTabRoleForNavigation:i.bool,showButton:i.bool,tabContent:i.array.isRequired,tabContentTextAlignment:i.oneOf(["center","left"]),tabLabelActiveClassName:i.string,tabLabelAlignment:i.oneOf(["center","left"]),tabLabelInactiveClassName:i.string,tabLabels:i.arrayOf(i.shape({onClick:i.function,text:i.oneOfType([i.string,i.object]),url:i.string,disableClickTracking:i.bool})).isRequired},e.exports=u},81318:(e,t,o)=>{e.exports=o(95348)},79133:(e,t)=>{function o(e){const t=e.split("/");""===t[0]&&t.shift(),""===t[t.length-1]&&t.pop();const o=t[t.length-1];let a;return a=["article","gallery","series","membership"].includes(t[0])?`${t[0]}-${o}`:"special"===t[0]?`rich-${o}`:`post-${o}`,a}Object.defineProperty(t,"__esModule",{value:!0}),t.trackingProducts=void 0,t.trackingProducts=function(e){const t=[];for(let a=0;a<3;a++)e&&e[a]&&t.push(o(e[a].url));window.dataLayer&&window.location.href.search("/video")<0&&window.dataLayer.push({CriteoProductIDList:t})}},84122:function(e,t,o){var a=this&&this.__importDefault||function(e){return e&&e.__esModule?e:{default:e}};Object.defineProperty(t,"__esModule",{value:!0}),t.withCustomTheme=void 0;const i=a(o(5556)),r=o(96540),{ThemeProvider:n}=o(75999);t.withCustomTheme=function(e){const t=t=>{const{componentBI:o}=t,{displayName:a}=e;if(!o||!a)return r.createElement(e,{...t});const i=o[a]||null;return i?r.createElement(n,{"data-testid":"ComponentBIProvider",theme:i},r.createElement(e,{...t})):r.createElement(e,{...t})};return t.propTypes={componentBI:i.default.object},t}},15236:(e,t,o)=>{const a=o(84122);e.exports=a},72550:e=>{e.exports={default:({index:e})=>e,disable:()=>null,end:({length:e})=>e-1}},15316:(e,t,o)=>{const a=o(72550),i=o(85480),r=o(17130),n="default",l={index:0},s=()=>{};e.exports={getInterludePosition:(e,t,o)=>{const{strategy:{enabled:a,method:i=n,options:r=l}={}}=e,d=t[i]||s;return a&&d({length:o,...r})},galleryStrategies:a,recipeStrategies:i,reviewStrategies:r}},85480:e=>{e.exports={default:()=>"default",disable:()=>null,start:()=>"start"}},17130:e=>{e.exports={default:({index:e})=>e,disable:()=>null,end:({length:e})=>e-1}},76492:(e,t,o)=>{const a=o(32485),i=o(5556),r=o(96540),n=o(73275),l=o(51330),{CelebratedEntrypointButton:s,CelebratedEntrypointContent:d,CelebratedEntrypointColumn:m,CelebratedEntrypointRow:c,CelebratedEntrypointText:u,CelebratedEntrypointTitle:p,CelebratedEntrypointResponsiveAsset:g,CelebratedEntrypointSponsor:h,CelebratedEntrypointWrapper:y}=o(61443),b=o(46997),f=({alignContent:e,asset:t,borders:o,className:i,ctaButtonvariations:n,ctaCode:f,dangerousButtonText:C,dangerousText:S,dangerousTitle:$,hasDekDescriptionTextStyle:w,hasBackground:k,isFullBleed:v,hasDeemphasizedColorStyle:T,hasHedLowerCaseText:x,hasTextAlignLeft:I,hedTextStyle:B,href:E,isDiscovery:D,isLiveStory:H,liveIndicatorHeight:N,rubric:P,shouldDisplayRubric:M,shouldDisplaySponsorName:L,shouldEnableAnimation:F,shouldHighlightDekText:A,shouldUseCutomColorLiveIndicator:R,sponsorByline:_,sponsorName:V,variations:W})=>{if(!(t&&C&&$&&S))return null;const O={label:C,inputKind:"link",target:"_self",rel:"noopener noreferrer",href:f?`${E}${f}`:`${E}?itm_content=homepage&itm_campaign=${$.toLowerCase().replace(/\s+/g,"-")}-homepage-module`,variations:{typeStyle:n}},U=A?S.replace("<strong>",'<strong style="color: white; font-weight: 500;">'):S;return r.createElement(y,{className:a("celebrated-entrypoint",i),isFullBleed:v},r.createElement(c,{isFullBleed:v,alignContent:e,borders:o,color:W.color},r.createElement(m,{color:W.color},r.createElement(g,{...t})),r.createElement(m,{color:W.color,className:"celebrated-entrypoint-column",shouldReducePadding:!0},r.createElement(d,{hasTextAlignLeft:I},H?r.createElement(b,{hasBackground:k,isDiscovery:D,shouldEnableAnimation:F,liveIndicatorHeight:N,shouldUseCutomColorLiveIndicator:R}):M&&P?["dark","black"].includes(W.color)?r.createElement(l.Inverted,{name:P}):r.createElement(l,{name:P}):null,r.createElement(p,{dangerouslySetInnerHTML:{__html:$},color:W.color,hedTextStyle:B,isLiveStory:H,hasHedLowerCaseText:x}),r.createElement(u,{dangerouslySetInnerHTML:{__html:U},color:W.color,hasDekDescriptionTextStyle:w,hasDeemphasizedColorStyle:T}),O.label?r.createElement(s,{...O}):null,L&&_&&V?r.createElement(h,{color:W.color},`${_}  ${V}`):null))))};f.propTypes={alignContent:i.oneOf(["right","left"]),asset:i.shape(n.propTypes).isRequired,borders:i.oneOf(["on","off","bottom-only","top-only"]),className:i.string,ctaButtonvariations:i.oneOf(["primary","secondary","utility","utility-inverted","utility-pair-inverted","inverted-text","utility-pair-secondary"]),ctaCode:i.string,dangerousButtonText:i.string.isRequired,dangerousText:i.string.isRequired,dangerousTitle:i.string.isRequired,hasBackground:i.bool,hasDeemphasizedColorStyle:i.bool,hasDekDescriptionTextStyle:i.bool,hasHedLowerCaseText:i.bool,hasTextAlignLeft:i.bool,hedTextStyle:i.oneOf(["hedStyle","subHedStyle"]),href:i.string.isRequired,isDiscovery:i.bool,isFullBleed:i.bool,isLiveStory:i.bool,liveIndicatorHeight:i.string,rubric:i.string,shouldDisplayRubric:i.bool,shouldDisplaySponsorName:i.bool,shouldEnableAnimation:i.bool,shouldHighlightDekText:i.bool,shouldUseCutomColorLiveIndicator:i.bool,sponsorByline:i.string,sponsorName:i.string,variations:i.shape({color:i.oneOf(["black","brand","dark","light","white"])})},f.defaultProps={alignContent:"right",borders:"off",ctaButtonvariations:"primary",hasDeemphasizedColorStyle:!1,hasDekDescriptionTextStyle:!1,hasHedLowerCaseText:!0,hasTextAlignLeft:!1,hedTextStyle:"hedStyle",isFullBleed:!1,isLiveStory:!1,shouldDisplayRubric:!0,shouldDisplaySponsorName:!1,shouldHighlightDekText:!1,sponsorByline:"Sponsored By",variations:{color:"black"}},f.displayName="CelebratedEntryPoint",e.exports=f},42630:(e,t,o)=>{const{asConfiguredComponent:a}=o(12892);e.exports=a(o(50439),"CelebratedEntryPoint")},61443:(e,t,o)=>{const{default:a}=o(75999),{BaseText:i}=o(76955),{calculateSpacing:r,getColorStyles:n,getTypographyStyles:l}=o(26865),{BREAKPOINTS:s}=o(96472),{applyGridSpacing:d,cssVariablesGrid:m}=o(1123),c=o(88456),u=o(73275),p=(e,t)=>`colors.discovery.body.${e}.${t}`,g=a.div.withConfig({displayName:"CelebratedEntrypointWrapper"})`
  ${({isFullBleed:e})=>e?"\n      --grid-margin: 0;\n      max-width: fix-content;\n    ":`\n      ${m()}\n      ${d("padding")}\n    \n      margin: 0 auto;\n      width: 100%;\n      max-width: ${s.xxl};\n     \n    `}
`,h=a.div.withConfig({displayName:"CelebratedEntrypointRow"})`
  display: flex;
  flex-direction: ${({alignContent:e})=>"right"===e?"row":"row-reverse"};
  padding-top: ${r(2.5,"px")};
  padding-bottom: ${r(2.5,"px")};
  width: 100%;
  height: 100%;

  ${({isFullBleed:e})=>e?`\n        margin-bottom: ${r(5,"px")};\n        margin-top: ${r(5,"px")};\n        @media (max-width: ${s.md}) {\n            margin-bottom: ${r(2.5,"px")};\n            margin-top: ${r(2.5,"px")};\n        }\n    `:`\n        margin-bottom: ${r(0,"px")};\n        margin-top: ${r(0,"px")};\n    `}

  ${({theme:e,borders:t,color:o})=>t?`\n        border-bottom: ${"on"===t||"bottom-only"===t?"1px solid":""}; \n        border-top: ${"on"===t||"top-only"===t?"1px solid":""};\n        ${n(e,"border-color",p(o,"border"))} \n    `:""}

    &::after {
    display: table;
    clear: both;
    content: '';
  }

  @media only screen and (max-width: ${s.lg}) {
    flex-direction: ${({alignContent:e})=>"right"===e?"column":"column-reverse"};
  }
`,y=a.div.withConfig({displayName:"CelebratedEntrypointColumn"})`
  display: flex;
  align-items: center;
  justify-content: center;
  float: left;
  width: 50%;
  height: auto;

  &.celebrated-entrypoint-column {
    padding: ${r(2.5,"px")} ${r(5,"px")};
    @media (max-width: ${s.md}) {
      padding-top: ${r(5,"px")};
      padding-bottom: ${r(5,"px")};
      width: 100%;
      height: 100%;
    }
  }

  &&.celebrated-entrypoint-column {
    @media (max-width: ${s.md}) {
      ${({shouldReducePadding:e})=>e&&`\n          padding: ${r(2.5,"px")};`}
    }
  }

  @media only screen and (max-width: ${s.lg}) {
    width: 100%;
    height: 100%;
  }

  ${({theme:e,color:t})=>t?`\n        ${n(e,"background-color",p(t,"background"))} \n    `:""}
`,b=a.div.withConfig({displayName:"CelebratedEntrypointContent"})`
  ${({hasTextAlignLeft:e})=>e?"\n       text-align: left; \n      ":"text-align: center;"}
  && {
    @media (max-width: ${s.md}) {
      text-align: center;
    }
  }
`,f=a(i).withConfig({displayName:"CelebratedEntrypointText"})`
  margin-top: ${r(1,"px")};
  margin-bottom: ${r(3,"px")};
  ${({color:e,theme:t})=>e?`\n        ${l(t,"typography.definitions.discovery.description-core")}\n        ${n(t,"color",p(e,"description"))};\n    `:""}
  && {
    ${({hasDekDescriptionTextStyle:e,theme:t})=>e&&`\n        ${l(t,"typography.definitions.consumptionEditorial.description-core")}\n    `}

    ${({hasDeemphasizedColorStyle:e,theme:t})=>e&&`\n        ${n(t,"color","colors.consumption.body.inverted.body-deemphasized")}\n    `}
  }
`,C=a(i).withConfig({displayName:"CelebratedEntrypointTitle"})`
  margin-top: ${({isLiveStory:e})=>r(e?3:2,"px")};
  margin-bottom: ${r(0,"px")};
  ${({color:e,theme:t})=>e?`\n        ${n(t,"color",p(e,"heading"))};\n    `:""}

  ${({hedTextStyle:e,theme:t})=>"hedStyle"===e?`\n        ${l(t,"typography.definitions.discovery.hed-core-primary")}\n    `:`\n        ${l(t,"typography.definitions.discovery.subhed-section-primary")}\n    `}
    && {
    ${({hasHedLowerCaseText:e})=>!e&&"text-transform: uppercase;"}
  }
`,S=a(c).withConfig({displayName:"CelebratedEntrypointButton"})`
  margin-bottom: ${r(3,"px")};
`,$=a.div.withConfig({displayName:"CelebratedEntrypointSponsor"})`
  ${({color:e,theme:t})=>e?`\n        ${l(t,"typography.definitions.globalEditorial.syndication")};\n        ${n(t,"color",p(e,"syndication"))};\n    `:""}
`,w=a(u).withConfig({displayName:"CelebratedEntrypointResponsiveAsset"})`
  max-width: 100%;
  height: auto;
  object-fit: cover;
`;e.exports={CelebratedEntrypointWrapper:g,CelebratedEntrypointContent:b,CelebratedEntrypointColumn:y,CelebratedEntrypointRow:h,CelebratedEntrypointText:f,CelebratedEntrypointTitle:C,CelebratedEntrypointResponsiveAsset:w,CelebratedEntrypointSponsor:$,CelebratedEntrypointButton:S}},50439:(e,t,o)=>{const{asVariation:a}=o(81372),i=o(76492);i.Default=a(i,"Black",{color:"black"}),i.Brand=a(i,"Brand",{color:"brand"}),i.Dark=a(i,"Dark",{color:"dark"}),i.Light=a(i,"Light",{color:"light"}),i.White=a(i,"White",{color:"white"}),e.exports=i},73362:(e,t,o)=>{const a=o(5556),i=o(96540),{trackComponent:r}=o(92716),{CollageVideoItemInlineVideoItem:n,CollageVideoItemResponsiveAsset:l,CollageVideoItemWrapper:s,CollageVideoItemRubric:d,CollageVideoItemHed:m,CollageVideoItemHeadingLink:c}=o(1483),u=({analyticsDataAttribute:e,className:t,hasNoUnderline:o,hedTag:a,isFeatured:u,item:p={},nonFeaturedItemConfig:g,scriptUrl:h,shouldAutoplay:y,isDenseSummaryCollageThree:b})=>{if(i.useEffect((()=>{r("CollageVideoItem")}),[]),!h)return null;const{dangerousHed:f}=p,C=i.createElement(m,{dangerouslySetInnerHTML:{__html:f},as:a}),S=u?i.createElement(l,{...p,shouldAutoplay:y,scriptUrl:h,hasNoUnderline:o}):i.createElement(n,{...p,scriptUrl:h,...g,hedTag:a,isDenseSummaryCollageThree:b,hasNoUnderline:o});return i.createElement(s,{className:t,...e,isDenseSummaryCollageThree:b},S,b&&u&&i.createElement(d,{name:p.rubric.name}),b&&u&&i.createElement(c,{href:p.url},C))};u.propTypes={analyticsDataAttribute:a.object,className:a.string,hasNoUnderline:a.bool,hedTag:a.string,isDenseSummaryCollageThree:a.bool,isFeatured:a.bool,item:a.object.isRequired,nonFeaturedItemConfig:a.shape({playIconStyle:a.oneOf(["dark","white","cne"]),shouldHideIcon:a.bool,shouldPlayInline:a.bool}),scriptUrl:a.string.isRequired,shouldAutoplay:a.bool},u.defaultProps={analyticsDataAttribute:{},hasNoUnderline:!1,hedTag:"h2",isFeatured:!1,nonFeaturedItemConfig:{shouldHideIcon:!1,shouldPlayInline:!1},shouldAutoplay:!1},u.displayName="CollageVideoItem",e.exports=u},97857:(e,t,o)=>{const{asConfiguredComponent:a}=o(12892),i=o(73362);e.exports=a(i,"CollageVideoItem")},1483:(e,t,o)=>{const a=o(75999).default,{BaseLink:i,BaseText:r}=o(76955),{BREAKPOINTS:n}=o(96472),{calculateSpacing:l,getTypographyStyles:s,getColorStyles:d}=o(26865),m=o(73275),c=o(29697),{InlineVideoItemHeadingLink:u}=o(41803),{GridItem:p}=o(40653),g=o(34187),{SummaryCollageThreeItemWrapper:h}=o(85095),y=a(m).withConfig({displayName:"CollageVideoItemResponsiveAsset"})`
  ${u} {
    ${({hasNoUnderline:e})=>e&&"\n  &:link {\n    text-decoration: none;\n  }\n  &:hover {\n    text-decoration: underline;\n  }\n  "}
  }

  @media (max-width: ${n.lg}) {
    margin-bottom: ${l(2)};
  }
`,b=a(g).withConfig({displayName:"CollageVideoItemRubric"})`
  display: block;
  margin-top: ${l(2)};
  margin-bottom: ${l(1)};
  ${({theme:e})=>d(e,"color","colors.discovery.body.white.context-signature")};
`,f=a(c).withConfig({displayName:"CollageVideoItemInlineVideoItem"})`
  ${u} {
    ${({hasNoUnderline:e})=>e&&"\n    &:link {\n      text-decoration: none;\n    }\n    &:hover {\n      text-decoration: underline;\n    }\n    "}
  }

  &.inline-video-item {
    padding-bottom: 0;
    @media (min-width: ${n.lg}) {
      border-width: 1px;
      border-bottom-style: solid;
    }
  }

  h2,
  h3 {
    ${({theme:e,isDenseSummaryCollageThree:t})=>s(e,t?"typography.definitions.discovery.hed-core-primary":"typography.definitions.discovery.hed-bulletin-primary")};
    @media (max-width: ${n.lg}) {
      margin-bottom: ${l(2)};
    }
    @media (min-width: ${n.lg}) {
    }
  }
`,C=a(r).withConfig({displayName:"CollageVideoItemHed"})`
  ${s("typography.definitions.discovery.hed-core-primary")}
  ${({theme:e})=>d(e,"color","colors.discovery.body.white.heading")};
  @media (min-width: ${n.md}) {
    margin-bottom: ${l(3)};
  }
`;C.defaultProps={bottomSpacing:2,topSpacing:0};const S=a(i).withConfig({displayName:"CollageVideoItemHeadingLink"})``;S.defaultProps={colorStaticLinkToken:"colors.discovery.body.white.heading",getLinkStyles:"global"};const $=a("div").withConfig({displayName:"CollageVideoItemWrapper"})`
  && {
    @media (min-width: ${n.lg}) {
      ${p}:nth-child(4) &${h} {
        padding-top: 0;
      }
    }
  }
  ${b} {
    @media (min-width: ${n.lg}) {
      display: none;
    }
  }
  ${C} {
    @media (min-width: ${n.lg}) {
      display: none;
    }
    @media (max-width: ${n.md}) {
      display: block;
    }
  }
`;e.exports={CollageVideoItemInlineVideoItem:f,CollageVideoItemResponsiveAsset:y,CollageVideoItemWrapper:$,CollageVideoItemRubric:b,CollageVideoItemHed:C,CollageVideoItemHeadingLink:S}},5823:(e,t,o)=>{const a=o(32485),i=o(5556),r=o(96540),{useIntl:n}=o(3442),l=o(40442).A,s=o(12398),d=o(10281),m=o(81318),{trackComponent:c}=o(92716),{EventsListWrapper:u,EventsListContainer:p,EventsListItem:g,EventsListItems:h,EventsListMonth:y,EventsListTitle:b}=o(66472),f=({className:e,events:t,links:o,marquee:i,shouldUseTabs:f,title:C,variations:S,variationName:$})=>{r.useEffect((()=>{c("EventsList",$)}),[$]);let w={};const{formatMessage:k}=n(),v=t.map(((e,t)=>(S.sortByMonth&&(w=function(e){return e.sort(((e,t)=>new Date(e.startDate)-new Date(t.startDate))).reduce(((e,t)=>{const o=t.startDate?new Date(t.startDate).toLocaleString("en-US",{month:"long"}):"";return e[o]?e[o].push(t):e[o]=[t],e}),{})}(e)),r.createElement(p,{key:t},S.sortByMonth&&e.length>0?r.createElement(r.Fragment,null,Object.keys(w).map(((e,t)=>r.createElement(y,{key:t,className:"events-list__month"},r.createElement(b,null,e),r.createElement(h,null,r.createElement(g,{key:t},w[e].map(((e,t)=>r.createElement(s,{...e,key:t,showVenue:!0}))))))))):r.createElement(r.Fragment,null,r.createElement(b,null,C||k(l.title)),e.length>0&&r.createElement(h,null,e.map(((e,t)=>r.createElement(g,{key:t},r.createElement(s,{...e,showVenue:!0})))))))))),T=i&&i.items?r.createElement(d,{...i,heading:""}):null,x=f?r.createElement(m,{marquee:T,showButton:!1,tabContent:v,tabLabels:o}):r.createElement(r.Fragment,null,v);return r.createElement(u,{className:a("events-list",e),isSortByMonth:S.sortByMonth},x)};f.propTypes={className:i.string,events:i.arrayOf(i.arrayOf(i.object)).isRequired,links:i.arrayOf(i.object),marquee:i.object,shouldUseTabs:i.bool,title:i.string,variationName:i.string,variations:i.shape({sortByMonth:i.bool.isRequired})},f.defaultProps={shouldUseTabs:!1,variations:{sortByMonth:!1}},e.exports=f},67020:(e,t,o)=>{e.exports=o(39008)},40442:(e,t,o)=>{const a=o(3442);t.A=(0,a.defineMessages)({title:{id:"EventsList.Title",defaultMessage:"Featured Events",description:"EventsList component title"}})},39008:(e,t,o)=>{const{asVariation:a}=o(81372),i=o(5823);i.SortByMonth=a(i,"SortByMonth",{sortByMonth:!0}),e.exports=i},47082:(e,t,o)=>{const a=o(5556),i=o(96540),r=o(68642),n=o(86157),{trackComponent:l}=o(92716),s=o(34187),{FeatureRatingsCardWrapper:d,ImageWrapper:m,Image:c,Label:u,Link:p,ContentWrapper:g,Content:h,Body:y,Hed:b,Dek:f,MetaData:C,Rating:S,SourceTagNameWrapper:$}=o(19118),w=({analyticsDataAttribute:e,dangerousHed:t,dangerousDek:o,hedTag:a,hideRubricItemSummary:n,hideSourceTagName:w,image:k,imageLabels:v,rating:T,reviewsCount:x,rubric:I,shouldHoldImageSpace:B,sourceTagName:E,url:D})=>{i.useEffect((()=>{l("FeatureRatingsCard")}),[]);const H=k&&k.showImageWithoutLink,N=i.createElement(i.Fragment,null,i.createElement(c,{...k,shouldHoldImageSpace:B}),v&&v.length?v.map(((e,t)=>i.createElement(u,{key:t.toString()},e))):null);return D&&t?i.createElement(d,{...e},k&&i.createElement(m,{onClick:()=>{H&&(window.location=D)}},H?N:i.createElement(p,{href:D},N)),i.createElement(g,null,i.createElement(h,null,i.createElement(y,null,!n&&I&&i.createElement(s,{name:I.name}),!w&&E&&i.createElement($,null," ",`| From ${E}`),i.createElement(p,{href:D},i.createElement(b,{as:a,dangerouslySetInnerHTML:{__html:t}})),i.createElement(f,{dangerouslySetInnerHTML:{__html:o}}))),T&&x?i.createElement(C,null,i.createElement(r,null),i.createElement(S,null,T," (",x,")")):null)):null};w.propTypes={analyticsDataAttribute:a.object,dangerousDek:a.string,dangerousHed:a.string.isRequired,hedTag:a.string,hideRubricItemSummary:a.bool,hideSourceTagName:a.bool,image:a.shape(n.propTypes),imageLabels:a.arrayOf(a.string),rating:a.number,reviewsCount:a.number,rubric:a.shape(s.propTypes),shouldHoldImageSpace:a.bool,sourceTagName:a.string,url:a.string.isRequired},w.defaultProps={hedTag:"h3",hideRubricItemSummary:!1,shouldHoldImageSpace:!0},e.exports=w},94258:(e,t,o)=>{e.exports=o(47082)},19118:(e,t,o)=>{const a=o(75999).default,{BREAKPOINTS:i}=o(96472),{BaseText:r,BaseLink:n}=o(76955),{minScreen:l,calculateSpacing:s,getColorStyles:d,getDecoration:m}=o(26865),c=o(86157),u=a.div.withConfig({displayName:"FeatureRatingsCardWrapper"})``,p=a(n).withConfig({displayName:"Link"})``;p.defaultProps={colorToken:"colors.discovery.body.white.heading",linkStyle:"global"};const g=a.div.withConfig({displayName:"ImageWrapper"})`
  position: relative;
`,h=a(c).withConfig({displayName:"Image"})`
  img {
    border-radius: ${({theme:e})=>m(e,"cardRadiusMd")};

    ${l(i.md)} {
      border-radius: ${({theme:e})=>m(e,"cardRadiusLg")};
    }
  }
  cursor: pointer;
`,y=a(r).withConfig({displayName:"Label"})`
  position: absolute;
  top: ${s(1)};
  left: ${s(1)};
  margin: 0 ${s(1)} 0 0;
  border-radius: ${s(3)};
  padding: ${s(.5)} ${s(1)};

  ${({theme:e})=>d(e,"background","colors.discovery.body.brand.background")};

  ${l(i.md)} {
    top: ${s(2)};
    left: ${s(2)};
    padding: ${s(1)} ${s(2)};
  }
`;y.defaultProps={as:"div",colorToken:"colors.discovery.body.brand.heading",typeIdentity:"typography.definitions.globalEditorial.tags"};const b=a.div.withConfig({displayName:"ContentWrapper"})`
  border-radius: ${({theme:e})=>m(e,"cardRadiusMd")};
  padding: ${s(2)} ${s(1)} ${s(1)};

  ${l(i.md)} {
    border-radius: ${({theme:e})=>m(e,"cardRadiusLg")};
    padding: ${s(2)} ${s(1)}
      ${s(1)};
  }

  ${l(i.lg)} {
    padding: ${s(3)} ${s(1)}
      ${s(1)};
  }
`,f=a.div.withConfig({displayName:"Content"})`
  padding: 0 0 ${s(2)};
`,C=a.div.withConfig({displayName:"Body"})``,S=a(r).withConfig({displayName:"Hed"})`
  margin: 0 0 ${s(1)};

  ${l(i.md)} {
    margin: 0 0 ${s(2)};
  }
`;S.defaultProps={as:"h3",colorToken:"colors.discovery.body.white.heading",typeIdentity:"typography.definitions.discovery.hed-feature"};const $=a(r).withConfig({displayName:"Dek"})``;$.defaultProps={as:"div",colorToken:"colors.discovery.body.white.description",typeIdentity:"typography.definitions.discovery.description-core"};const w=a.div.withConfig({displayName:"MetaData"})`
  display: flex;
  flex-direction: row;
  align-items: center;
  height: ${s(4)};
`,k=a(r).withConfig({displayName:"Rating"})`
  margin: 0 ${s(1)};
`;k.defaultProps={as:"div",colorToken:"colors.discovery.body.white.accreditation",typeIdentity:"typography.definitions.globalEditorial.numerical-small"};const v=a(r).withConfig({displayName:"SourceTagNameWrapper"})`
  display: inline-block;
`;v.defaultProps={as:"div",colorToken:"colors.consumption.lead.standard.heading",typeIdentity:"typography.definitions.globalEditorial.context-primary"},e.exports={FeatureRatingsCardWrapper:u,Link:p,ImageWrapper:g,Image:h,Label:y,ContentWrapper:b,Content:f,Body:C,Hed:S,Dek:$,MetaData:w,Rating:k,SourceTagNameWrapper:v}},83077:(e,t,o)=>{const a=o(5556),i=o(96540),{trackComponent:r}=o(92716),{FeedItemWrapper:n,FeedItemTime:l,FeedItemContent:s,FeedItemLink:d,FeedItemHead:m,FeedItemDek:c}=o(53712),u=({className:e,dangerousDek:t,dangerousHed:o,href:a,publishDate:u})=>(i.useEffect((()=>{r("FeedItem")}),[]),i.createElement(n,{className:e},i.createElement(l,null,u),i.createElement(s,null,i.createElement(d,{href:a},i.createElement(m,{dangerouslySetInnerHTML:{__html:o}})),i.createElement(c,{dangerouslySetInnerHTML:{__html:t}}))));u.propTypes={className:a.string,dangerousDek:a.string.isRequired,dangerousHed:a.string.isRequired,href:a.string.isRequired,publishDate:a.string.isRequired},u.displayName="FeedItem",e.exports=u},35508:(e,t,o)=>{e.exports=o(83077)},53712:(e,t,o)=>{const a=o(75999).default,{BaseLink:i,BaseText:r}=o(76955),{getColorStyles:n,calculateSpacing:l,getTypographyStyles:s}=o(26865),{BREAKPOINTS:d}=o(96472),m=a.div.withConfig({displayName:"FeedItemWrapper"})`
  border-width: 0 0 1px;
  border-style: solid;
  ${({theme:e})=>n(e,"border-color","colors.discovery.body.white.divider")};
  padding-top: ${l(2)};
  padding-bottom: ${l(2)};
  text-align: left;

  @media (min-width: ${d.md}) {
    display: grid;
    grid-column: 1 / span 12;
    grid-template-columns: repeat(12, 1fr);
  }

  &:first-of-type {
    border: 1px 0 0;
    border-style: solid;
    ${({theme:e})=>n(e,"border-color","colors.discovery.body.white.divider")};
  }
`,c=a.time.withConfig({displayName:"FeedItemTime"})`
  ${({theme:e})=>s(e,"typography.definitions.globalEditorial.context-tertiary")};
  display: block;
  margin-bottom: ${l(2)};
  ${({theme:e})=>n(e,"color","colors.discovery.body.white.context-tertiary")};

  @media (min-width: ${d.md}) {
    grid-column: 1;
    margin-top: ${l(.5)};
  }
`,u=a.div.withConfig({displayName:"FeedItemContent"})`
  @media (min-width: ${d.md}) {
    grid-column: 2 / span 8;
    margin-top: ${l(.5)};
  }
`,p=a(i).withConfig({displayName:"FeedItemLink"})`
  margin-top: 0;
  margin-bottom: ${l(2)};
  text-decoration: none;

  &:hover,
  &:focus {
    text-decoration: underline;
  }
`;p.defaultProps={colorToken:"colors.discovery.body.white.heading",typeToken:"typography.definitions.discovery.hed-bulletin-primary"};const g=a(r).withConfig({displayName:"FeedItemHead"})`
  margin-top: 0;
  margin-bottom: ${l(2)};
  text-decoration: none;

  &:hover,
  &:focus {
    text-decoration: underline;
  }
`;g.defaultProps={as:"h2",colorToken:"colors.discovery.body.white.heading",typeIdentity:"typography.definitions.discovery.hed-bulletin-primary"};const h=a.div.withConfig({displayName:"FeedItemDek"})`
  ${({theme:e})=>s(e,"typography.definitions.discovery.description-core")};
  ${({theme:e})=>n(e,"color","colors.discovery.body.white.description")};
`;e.exports={FeedItemWrapper:m,FeedItemTime:c,FeedItemContent:u,FeedItemLink:p,FeedItemHead:g,FeedItemDek:h}},59505:(e,t,o)=>{const{asConfiguredComponent:a}=o(12892),i=o(17639);e.exports=a(i,"ImageSlideShow")},17639:(e,t,o)=>{const a=o(5556),i=o(96540),{useState:r,useEffect:n,useRef:l}=i,{injectIntl:s}=o(3442),d=o(38221),m=o(7350),c=o(65956).A,u=o(73730),{BREAKPOINTS:p}=o(96472),g=o(73275),h=o(10368),{ImageSlideShowWrapper:y,ImageSlideShowHeader:b,ImageSlideShowFooter:f,ImageSlideShowTitle:C,ImageSlideShowCarousel:S,ImageSlideShowCarouselList:$,ImageSlideShowCarouselItem:w,ImageSlideShowCarouselArrow:k,ImageSlideShowSlideMobileText:v,ImageSlideShowSlideText:T,ImageSlideShowSlideCaption:x,ImageSlideShowSlideCredit:I,ImageSlideShowSlideImage:B,ImageSlideShowLastSlide:E,ImageSlideShowLastSlideLink:D,ImageSlideShowLastSlideHed:H,ImageSlideShowLastSlideDek:N,ImageSlideShowCTA:P,ImageSlideShowCarouselButton:M}=o(92178);let L=null;const F=({dek:e,endSlideDek:t,endSlideHed:o,galleryLink:a,galleryLinkLabel:s,hasMarginTop:F,hasTitleDividerAbove:A,hasTitleDividerAboveDek:R,hasTitleDividerBelow:_,hed:V,hideLastSlide:W,intl:O,maxAllowedSlides:U,slideItems:G,trackingNamespace:j})=>{const[z,q]=r(0),[K,J]=r(0),[Q,X]=r(!1),Y=l(null),Z=l(null),[ee,te]=r(!0),[oe,ae]=r(!1),ie=e=>{window.dataLayer&&e&&window.dataLayer.push({event:e})},{forwardButton:re,backwardButton:ne,lastSlideButton:le,swipe:se,viewMoreCTA:de}=j,me=`(min-width: ${p.md})`;G.length=G.length<=U?G.length:U;const ce=G.length+(W?0:1),[ue,pe]=r(!1),[ge,he]=r(!1);n((()=>{Y.current&&(Y.current.style.opacity=1);const e=()=>{if(Z.current){const e=[...Z.current.children].map((e=>e.offsetLeft));J(e);const t=[...Y.current.querySelectorAll("[class^=ImageSlideShowSlideImage]")];let o=0;t.forEach((e=>{e.style.minHeight=0})),t.forEach((e=>{o<e.offsetHeight&&(o=e.offsetHeight)})),t.forEach((e=>{e.style.minHeight=`${o}px`})),[...Y.current.querySelectorAll("button")].forEach((e=>{e.style.opacity=1,e.style.top=o/2-22+"px"}))}const e=window.matchMedia(me).matches;X(e),e&&(G<4||U<4)&&ae(!0)},t=d(e,200);return window.addEventListener("resize",t),setTimeout(e,1e3),()=>{window.removeEventListener("resize",t),clearTimeout(e)}}),[Y,U,me,G]);const ye=G.filter((e=>{const{width:t,height:o}=e.image.sources.sm;return t/o>=1})).length===G.length,be=()=>{const e=1+(Q&&!ye?3:1);if(z<ce-e){const t=z+1;q(t),t>0&&ee&&te(!1),t===ce-e&&ae(!0),Q&&Z.current.scrollTo({left:K[t],behavior:"smooth"}),ie(re)}},fe=()=>{if(z>0){const e=z-1;q(e),0!==e||ee||te(!0),Q&&Z.current.scrollTo({left:K[e],behavior:"smooth"}),oe&&ae(!1),ie(ne)}},Ce=Q?0:24,Se=m((()=>{!ge&&Q||(L=setTimeout((()=>{if(clearTimeout(L),Z.current&&K){const e=Z.current.scrollLeft+Ce,t=K.reduce(((t,o)=>Math.abs(o-e)<Math.abs(t-e)?o:t)),o=K.indexOf(t);q(o),o>0&&ee&&te(!1),0!==o||ee||te(!0);const a=ye?2:Q?4:1;o===ce-a&&z===ce-a&&ae(!0),o<ce-a&&ae(!1),Q||ie(se)}pe(!1)}),1e3),ue||pe(!0))}),3e3,{trailing:!1});return i.createElement(y,{hasMarginTop:F},i.createElement(b,null,i.createElement(C,{dangerousHed:V,dangerousDek:e,hasDividerAbove:A,hasDividerAboveDek:R,hasDividerBelow:_,textAlign:"center","data-testid":"section-title"})),i.createElement(S,{ref:Y,tabIndex:"0",onKeyDown:e=>{39===e.keyCode?be():37===e.keyCode&&fe()}},i.createElement(M,{"data-testid":"ImageSlideShowPrevButton",direction:"prev",isInactive:ee,onClick:()=>fe(),type:"button"},i.createElement(k,{type:"prev"})),i.createElement(M,{"data-testid":"ImageSlideShowNextButton",direction:"next",isInactive:oe,onClick:()=>be(),type:"button"},i.createElement(k,{type:"next"})),i.createElement($,{onScroll:()=>{Se()},onMouseOver:()=>he(!0),onMouseOut:()=>he(!1),ref:Z,style:{transform:"translateX(0)"}},G.map(((e,t)=>{if(!e.image)return null;const{caption:o,credit:a}=e;return i.createElement(w,{key:`slide-${t}`,isLandscape:ye,style:{position:"relative"}},i.createElement(B,{key:`slide-${t}`},i.createElement(g,{...e.image})),(a||o)&&i.createElement(T,null,a&&i.createElement(I,{dangerouslySetInnerHTML:{__html:a}}),o&&i.createElement(x,{dangerouslySetInnerHTML:{__html:o}})))})),!W&&i.createElement(w,{isLandscape:ye},i.createElement(D,{href:a,onClick:()=>ie(le)},i.createElement(B,null,i.createElement(E,null,i.createElement(H,null,o),i.createElement(N,null,t||O.formatMessage(c.lastSlideCTA))))))),i.createElement(v,null,i.createElement(h,{caption:G[z]?.caption,credit:G[z]?.credit}))),i.createElement(f,null,a&&i.createElement(P,{"data-testid":"ImageSlideShowCTA"},i.createElement(u.Utility,{btnStyle:"outlined",href:a,inputKind:"link",label:s||O.formatMessage(c.galleryLink),onClickHandler:()=>{ie(de)},target:"_self"}))))};F.propTypes={dek:a.string,endSlideDek:a.string,endSlideHed:a.string,galleryLink:a.string,galleryLinkLabel:a.string,hasMarginTop:a.bool,hasTitleDividerAbove:a.bool,hasTitleDividerAboveDek:a.bool,hasTitleDividerBelow:a.bool,hed:a.string,hideLastSlide:a.bool,intl:a.object,maxAllowedSlides:a.number,slideItems:a.array,trackingNamespace:a.object},F.defaultProps={maxAllowedSlides:10,trackingNamespace:{backwardButton:"ImageSlideShow Control Backward",forwardButton:"ImageSlideShow Control Forward",lastSlideButton:"ImageSlideShow gallery link",swipe:"ImageSlideShow carousel swipe",viewMoreCTA:"ImageSlideShow View All Button"}},e.exports=s(F)},10368:(e,t,o)=>{const a=o(96540),{useEffect:i,useRef:r,useState:n}=a,l=o(5556),{ContentUpdatorWrapper:s,ImageSlideShowSlideCaption:d,ImageSlideShowSlideCredit:m}=o(92178),c=({caption:e,credit:t})=>{const[o,l]=n(1),[c,u]=n(""),[p,g]=n(""),h=r(null);return i((()=>(h.current||e===c&&t===p||(l(0),h.current=setTimeout((()=>{l(1),u(e),g(t),h.current=null}),300)),()=>{clearTimeout(h.current),h.current=null})),[e,c,t,p]),a.createElement(s,{style:{opacity:o}},a.createElement(m,{dangerouslySetInnerHTML:{__html:p}}),a.createElement(d,{dangerouslySetInnerHTML:{__html:c}}))};c.propTypes={caption:l.string,credit:l.string},e.exports=c},92178:(e,t,o)=>{const a=o(75999).default,{calculateSpacing:i,getColorToken:r,getTypographyStyles:n}=o(26865),{BREAKPOINTS:l}=o(96472),{applyGridSpacing:s,cssVariablesGrid:d}=o(1123),m=o(35864),c=o(83045),u=a.div.withConfig({displayName:"ImageSlideShowWrapper"})`
  ${d()}
  ${({hasMarginTop:e})=>e&&`margin-top: ${i(4)};`}
`,p=a.div.withConfig({displayName:"ImageSlideShowHeader"})`
  ${s("padding")}
`,g=a.div.withConfig({displayName:"ImageSlideShowFooter"})`
  ${s("padding")}
`,h=a(m).withConfig({displayName:"ImageSlideShowTitle"})``,y=a.div.withConfig({displayName:"ImageSlideShowCarousel"})`
  position: relative;
  transition: opacity 0.3s ease-in;
  opacity: 0;
  margin: ${i(4)} 0;
  overflow: hidden;

  @media (min-width: ${l.md}) {
    ${d()}
    ${s("margin")}
    overflow: visible;
  }
`,b=a.ul.withConfig({displayName:"ImageSlideShowCarouselList"})`
  display: flex;
  position: relative;
  transition: transform 0.3s cubic-bezier(0.34, 0.83, 1.06, 0.65);
  margin: 0;
  padding: 0;
  padding-right: ${i(4)};

  padding-left: ${i(1.5)};
  list-style: none;
  -webkit-overflow-scrolling: touch;
  overflow-x: auto;
  overflow-y: hidden;
  scroll-snap-type: x mandatory;

  &::-webkit-scrollbar {
    display: none;
  }

  @media (min-width: ${l.md}) {
    padding: 0;
    ${d()}
  }
`,f=a.li.withConfig({displayName:"ImageSlideShowCarouselItem"})`
  display: flex;
  position: relative;
  flex-grow: 1;
  flex-shrink: 0;
  flex-wrap: wrap;
  align-items: center;
  align-self: stretch;
  margin-left: ${i(1.5)};
  width: 100%;
  max-width: calc(100% - ${i(4.5)});
  max-height: 100%;
  scroll-snap-align: center;

  &:last-child,
  &:last-of-type {
    margin-right: ${i(3)};
  }

  @media (min-width: ${l.md}) {
    align-content: start;
    margin: 0 1.35%;
    width: inherit;
    max-width: 100%;
    scroll-snap-align: start;

    ${({isLandscape:e})=>"width: "+(e?"48.6%":"23%")};

    &:first-child {
      margin-left: 0;
    }

    &:last-child {
      margin-right: 0;
    }
  }
`,C=a.button.withConfig({displayName:"ImageSlideShowCarouselButton"})`
  display: none;
  position: absolute;
  top: calc(50% - 22px);
  transition: opacity 0.3s ease-in;
  opacity: 0;
  background: none;
  ${({direction:e})=>"prev"===e?"left: -44px":"right: -44px"};
  fill: ${({isInactive:e})=>r(e?"colors.interactive.base.light":"colors.interactive.base.black")};
  pointer-events: ${({isInactive:e})=>e?"none":"auto"};

  @media (min-width: ${l.md}) {
    display: block;
  }
`,S=a(c).withConfig({displayName:"ImageSlideShowCarouselArrow"})`
  ${({type:e})=>`transform: scale(${"prev"===e?"-0.85":"0.85"})`};
`,$=a.div.withConfig({displayName:"ImageSlideShowCarouselSwipe"})``,w=a.div.withConfig({displayName:"ImageSlideShowSlide"})``,k=a.div.withConfig({displayName:"ImageSlideShowSlideImage"})`
  display: flex;
  position: relative;
  align-items: center;
  background-color: ${r("colors.consumption.body.inverted.bg-photo")};
  width: 100%;
`,v=a.div.withConfig({displayName:"ImageSlideShowSlideMobileText"})`
  width: 100%;

  @media (min-width: ${l.md}) {
    display: none;
  }
`,T=a.div.withConfig({displayName:"ContentUpdatorWrapper"})`
  transition: opacity 0.3s linear;
  min-height: 50px;
`,x=a.div.withConfig({displayName:"ImageSlideShowSlideText"})`
  display: none;
  width: 100%;

  @media (min-width: ${l.md}) {
    display: block;
  }
`,I=a.p.withConfig({displayName:"ImageSlideShowSlideCredit"})`
  margin: ${i(1.5)} 0 0;
  width: 100%;
  text-align: center;
  color: ${r("colors.consumption.body.standard.body-deemphasized")};

  ${({theme:e})=>n(e,"typography.definitions.globalEditorial.accreditation-core")}
`,B=a.p.withConfig({displayName:"ImageSlideShowSlideCaption"})`
  margin: ${i(.5)} 0 0;
  width: 100%;
  text-align: center;
  color: ${r("colors.discovery.body.light.description")};

  ${({theme:e})=>n(e,"typography.definitions.consumptionEditorial.description-core")}
`,E=a.div.withConfig({displayName:"ImageSlideShowLastSlide"})`
  display: flex;
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  flex-wrap: wrap;
  background-color: ${r("colors.consumption.body.inverted.bg-photo")};
  padding: 0 ${i(2)};
`,D=a.h3.withConfig({displayName:"ImageSlideShowLastSlideHed"})`
  align-self: end;
  margin-top: 0;
  width: 100%;
  text-align: center;
  color: ${r("colors.consumption.lead.inverted.heading")};
  ${({theme:e})=>n(e,"typography.definitions.discovery.hed-feature")}
`,H=a.p.withConfig({displayName:"ImageSlideShowLastSlideDek"})`
  align-self: end;
  width: 100%;
  text-align: center;
  color: ${r("colors.consumption.lead.inverted.description")};
  ${({theme:e})=>n(e,"typography.definitions.globalEditorial.context-secondary")}
`,N=a.a.withConfig({displayName:"ImageSlideShowLastSlideLink"})`
  width: 100%;
  text-decoration: none;

  &:hover,
  &:focus {
    p {
      text-decoration: underline;
    }
  }

  & > div {
    display: flex;
    flex-wrap: wrap;
    width: 100%;

    @media (min-width: ${l.lg}) {
      padding-bottom: ${i(4)};
    }
  }
`,P=a.div.withConfig({displayName:"ImageSlideShowCTA"})`
  margin-bottom: ${i(5)};
  text-align: center;
`;e.exports={ImageSlideShowWrapper:u,ImageSlideShowHeader:p,ImageSlideShowFooter:g,ImageSlideShowTitle:h,ImageSlideShowCarousel:y,ImageSlideShowCarouselList:b,ImageSlideShowCarouselItem:f,ImageSlideShowCarouselButton:C,ImageSlideShowCarouselArrow:S,ImageSlideShowCarouselSwipe:$,ImageSlideShowSlide:w,ImageSlideShowSlideImage:k,ImageSlideShowSlideMobileText:v,ContentUpdatorWrapper:T,ImageSlideShowSlideText:x,ImageSlideShowSlideCaption:B,ImageSlideShowSlideCredit:I,ImageSlideShowLastSlide:E,ImageSlideShowLastSlideLink:N,ImageSlideShowLastSlideHed:D,ImageSlideShowLastSlideDek:H,ImageSlideShowCTA:P}},65956:(e,t,o)=>{const a=o(3442);t.A=(0,a.defineMessages)({galleryLink:{id:"ImageSlideShow.galleryLink",defaultMessage:"See the gallery",description:"CTA to gallery"},lastSlideCTA:{id:"ImageSlideShow.lastSlideCTA",defaultMessage:"Explore the gallery",description:"Last slide overlay call to action"}})},84759:(e,t,o)=>{const a=o(7350),i=o(5556),r=o(96540),{connector:n}=o(57744),l=o(49235),{trackComponent:s}=o(92716),d=o(89580),m=o(37748),{NavigationListWrapper:c}=o(65843),{googleAnalytics:u}=o(90090),{trackNavigationEvent:p}=o(14307),{getComponentPosition:g,isBannerIntoView:h}=o(95788),y=(e,t,o)=>{u.emitUniqueGoogleTrackingEvent("navigation-list-impression",{componentPosition:e,layout:t,hed:o})},b=({className:e,hasAnchorLinkListDivider:t,hasBackgroundColorWhite:o,hasBorder:i,hasSquareChevronSlider:n,hasHeaderBorder:m,hasUnderline:b,hideBackgroundColor:f,isInvertedTheme:C,shouldTrackSnowplowEvent:S,hasRoundedCornerCards:$,navigationListData:w,palette:k,shouldCenterAlignContent:v,shouldDisplayDangerousDek:T,shouldEnableBundleComponentAnalytics:x,shouldIncreaseCardSizeOnDesktop:I,layout:B,theme:E,trackingNamespace:D})=>{r.useEffect((()=>{s("NavigationList",B)}),[B]);const{hed:H,dek:N,links:P}=w,M=r.useRef(),[L,F]=r.useState(!1);if(r.useEffect((()=>{const e=a((()=>{const e=M.current?.getBoundingClientRect().top;F(e<=0)}),50);return window.addEventListener("scroll",e),()=>{window.removeEventListener("scroll",e)}}),[B]),r.useEffect((()=>{const e=g(M),t=a((()=>{h(M)&&(y(e,B,H),window.removeEventListener("scroll",t,!1))}),100);if(!h(M))return window.addEventListener("scroll",t,!1),function(){window.removeEventListener("scroll",t,!1)};y(e,B,H)}),[B,H]),!P.length)return null;const A={dek:N,hasAnchorLinkList:"NavigationListAnchored"===B||"NavigationListTextOverlayOnImage"===B,hasAnchorLinkListDivider:t,hasSquareChevronSlider:n,hasUnderline:b,hed:H,isBannerPositionTop:L,isFeatured:"featured"===E,hasRoundedCornerCards:$,hasHeaderBorder:m,layout:B,links:P.map(((e,t)=>({...e,isExternal:!1,onClick:()=>((e,t,o,a,i,r,n)=>{u.emitGoogleTrackingEvent("navigation-list-click",{"gtm.elementUrl":e,layout:t,text:o}),r&&p({type:"click",label:a,subject:"carousel_navigation_list",items:[{content_title:o,content_url:e}],placement:"mid-content",index:i,total_index:n})})(e.url,B,e.text,H,t,S,P.length)}))),shouldCenterAlignContent:v||P.length>=1&&P.length<=10,shouldDisplayDangerousDek:T,shouldEnableBundleComponentAnalytics:x,shouldIncreaseCardSizeOnDesktop:I,trackingNamespace:D};return r.createElement(l,{palette:C?"inverted":k},r.createElement(c,{ref:M,"data-testid":"NavigationList",hasBackgroundColorWhite:o,hasBorder:i,hideBackgroundColor:f,hasHeaderBorder:m,isBannerPositionTop:L,isSubNavigation:A.isSubNavigation,className:e,layout:A.layout},r.createElement(d,{...A})))};b.displayName="NavigationList",b.propTypes={className:i.string,hasAnchorLinkListDivider:i.bool,hasBackgroundColorWhite:i.bool,hasBorder:i.bool,hasHeaderBorder:i.bool,hasRoundedCornerCards:i.bool,hasSquareChevronSlider:i.bool,hasUnderline:i.bool,hideBackgroundColor:i.bool,isBannerPositionTop:i.bool,isCentered:i.bool,isInvertedTheme:i.bool,layout:i.oneOf(["NavigationListSubnavigation","NavigationListAnchored","NavigationListTextOverlayOnImage"]),navigationListData:m.propTypes.linkBannerData,palette:i.oneOf(["standard","inverted"]),shouldCenterAlignContent:i.bool,shouldDisplayDangerousDek:i.bool,shouldEnableBundleComponentAnalytics:i.bool,shouldIncreaseCardSizeOnDesktop:i.bool,shouldTrackSnowplowEvent:i.bool,theme:i.string,trackingNamespace:i.string},b.defaultProps={hasAnchorLinkListDivider:!1,hasBackgroundColorWhite:!1,hasBorder:!1,hasRoundedCornerCards:!1,hasSquareChevronSlider:!1,hasUnderline:!1,hideBackgroundColor:!1,isCentered:!0,isInvertedTheme:!1,layout:"NavigationListAnchored",navigationListData:{hed:"",dek:"",links:[]},palette:"standard",shouldCenterAlignContent:!1,shouldDisplayDangerousDek:!1,shouldIncreaseCardSizeOnDesktop:!1};const f=n(b,{keysToPluck:["navigationListData"]});e.exports={NavigationList:b,connectedNavigationList:f}},2505:(e,t,o)=>{const{asConfiguredComponent:a}=o(12892),{NavigationList:i,connectedNavigationList:r}=o(84759);e.exports=a(r,"NavigationList"),e.exports.NavigationList=a(i,"NavigationList")},65843:(e,t,o)=>{Object.defineProperty(t,"__esModule",{value:!0}),t.NavigationListWrapper=t.DESKTOP_HEIGHT=t.MOBILE_HEIGHT=void 0;const{default:a}=o(75999),{getColorStyles:i}=o(26865),{isInverted:r}=o(70698),{BREAKPOINTS:n}=o(96472);t.MOBILE_HEIGHT=60,t.DESKTOP_HEIGHT=60,t.NavigationListWrapper=a.section.withConfig({displayName:"NavigationListWrapper"})`
  position: relative;
  ${({isBannerPositionTop:e})=>e&&"box-shadow: rgb(0 0 0 / 10%) 0px 1px 6px;"}
  ${({hasBorder:e,theme:t})=>e&&`\n    border-top: 1px solid;\n    border-bottom: 1px solid;\n    ${i(t,"border-color",r(t)?"colors.discovery.body.dark.divider":"colors.discovery.body.light.divider")};\n  `}
  ${({hideBackgroundColor:e})=>e&&"\n    &&&{\n      background-color: transparent;\n      box-shadow: transparent 0px 1px 6px;\n    }"}

  ${({theme:e,layout:t,hasBackgroundColorWhite:o})=>{let a;return a=r(e)?"colors.discovery.body.dark.background":"NavigationListSubnavigation"===t||o?"colors.background.white":"colors.discovery.body.light.background",i(e,"background",a)}};

  ${({layout:e})=>"NavigationListSubnavigation"===e&&`\n      display: flex;\n      flex-direction: column;\n      align-items: flex-start;\n      padding: 20px 24px;\n        \n      @media (min-width: ${n.md}) {\n        padding: 0px 64px 20px;\n      }\n  `}
`},89580:(e,t,o)=>{const a=o(96540),i=o(5556),{NavigationListLinkList:r}=o(71853),n=({hasGradient:e,hasSquareChevronSlider:t,hasUnderline:o,hasAnchorLinkList:i,hasAnchorLinkListDivider:n,hasHeaderBorder:l,hed:s,dek:d,isCentered:m,hasRoundedCornerCards:c,layout:u,links:p,shouldCenterAlignContent:g,shouldDisplayDangerousDek:h,shouldEnableBundleComponentAnalytics:y,shouldIncreaseCardSizeOnDesktop:b})=>{const f={text:"NavigationListSubnavigation"===u?s:null};return a.createElement(r,{hed:s,dek:d,hasGradient:e,hasSquareChevronSlider:t,hasUnderline:o,hasAnchorLinkList:i,hasAnchorLinkListDivider:n,hasHeaderBorder:l,isCentered:m,hasRoundedCornerCards:c,layout:u,links:p,primaryLink:f.text&&f,shouldCenterAlignContent:g,shouldDisplayDangerousDek:h,shouldEnableBundleComponentAnalytics:y,shouldIncreaseCardSizeOnDesktop:b})};n.propTypes={dek:i.string,hasAnchorLinkList:i.bool,hasAnchorLinkListDivider:i.bool,hasGradient:i.bool,hasHeaderBorder:i.bool,hasRoundedCornerCards:i.bool,hasSquareChevronSlider:i.bool,hasUnderline:i.bool,hed:i.string,isCentered:i.bool,layout:i.string,links:i.arrayOf(i.shape({url:i.string,text:i.string,isExternal:i.bool,onClick:i.func})),shouldCenterAlignContent:i.bool,shouldDisplayDangerousDek:i.bool,shouldEnableBundleComponentAnalytics:i.bool,shouldIncreaseCardSizeOnDesktop:i.bool},n.defaultProps={hasAnchorLinkListDivider:!1,hasGradient:!1,hasRoundedCornerCards:!1,hasSquareChevronSlider:!1,hasUnderline:!1,isCentered:!1,shouldDisplayDangerousDek:!1,shouldIncreaseCardSizeOnDesktop:!1},e.exports=n},71853:(e,t,o)=>{Object.defineProperty(t,"__esModule",{value:!0}),t.NavigationListLinkList=t.DESKTOP_HEIGHT=t.MOBILE_HEIGHT=void 0;const a=o(26865),{default:i,css:r}=o(75999),{calculateSpacing:n,getColorStyles:l,getTypographyStyles:s}=o(26865),{BREAKPOINTS:d}=o(96472),{isInverted:m}=o(70698),c=o(14212),{ButtonWrapper:u}=o(18974),{NavListWrapper:p,NavList:g,NavListItem:h,NavPrimaryItem:y,NavLink:b,VisualTextWrap:f}=o(79424),{ResponsiveImageContainer:C,ResponsiveImagePicture:S}=o(7228),{SpanWrapper:$}=o(18117),{CarouselHeader:w,CarouselTitle:k,CarouselList:v,CarouselWrapper:T}=o(44802),{SummaryDekDefault:x}=o(95015);t.MOBILE_HEIGHT=60,t.DESKTOP_HEIGHT=60,t.NavigationListLinkList=i(c).withConfig({displayName:"NavigationListLinkList"})`
  ${w} {
    padding-bottom: 0;
  }

  ${k} {
    ${({hasAnchorLinkListDivider:e})=>s(e?"typography.definitions.discovery.subhed-section-primary":"typography.definitions.discovery.hed-core-primary")};
    ${({theme:e})=>l(e,"color",m(e)?"colors.discovery.body.dark.description":"colors.discovery.body.light.description")};

    ${({theme:e,hasAnchorLinkListDivider:t})=>t&&l(e,"color","colors.discovery.body.light.heading")};
  }

  ${x} {
    ${s("typography.definitions.discovery.description-page")};
    margin-top: ${n(2)};
    margin-bottom: ${n(2)};
    padding-bottom: ${n(3)};
  }

  ${h} {
    height: ${t.MOBILE_HEIGHT-1}px;

    @media (min-width: ${d.md}) {
      height: ${t.DESKTOP_HEIGHT-1}px;
    }
  }

  ${b} {
    ${({hasUnderline:e})=>e&&"&:link {\n          text-decoration: underline;\n        }\n        "}

    &:link,
    &:visited {
      ${({theme:e})=>l(e,"color",m(e)?"colors.discovery.body.dark.description":"colors.discovery.body.light.description")};
    }
  }

  ${f} {
    ${s("typography.definitions.discovery.hed-bulletin-secondary")};
  }

  ${({hasCarouselControls:e})=>e&&"&& {\n        height: 100%\n      }"}
  ${y} {
    ${b} {
      ${({theme:e})=>s(e,"typography.definitions.globalEditorial.context-primary")};
    }
  }

  ${b} {
    display: block;
  }

  ${u} {
    ${({hasSquareChevronSlider:e})=>e&&" border-radius: unset;\n    "}
  }

  ${h} {
    ${({hasRoundedCornerCards:e})=>e?`\n    ${C}, ${S}, ${$}::after {\n      border-radius: 10px;\n    }\n    `:`${C}, ${S}, ${$}::after {\n      border-radius: 0px;\n    }\n    `}

    ${S} {
      ${({shouldIncreaseCardSizeOnDesktop:e})=>e?`\n        @media (min-width: ${d.xl}) {\n          width: 150px;\n          height: 200px;\n        }\n        img {\n          @media (min-width: ${d.xl}) {\n            width: 150px;\n            height: 200px;\n          }\n        }`:""}
    }
  }

  ${({layout:e,theme:t})=>"NavigationListSubnavigation"===e?r`
        ${p} {
          display: flex;
          flex-direction: column;
          align-items: center;
          border-top: 1px solid;
          border-bottom: 1px solid;
          border-color: ${(0,a.getColorToken)(t,"colors.interactive.base.black")};
          padding: 20px 0 calc(20px - 0.75rem) 0;
          gap: calc(20px - 0.75rem);
          width: 100%;
          overflow-x: inherit;

          @media (min-width: ${d.md}) {
            padding: 20px 0 calc(20px - 1rem) 0;
            gap: calc(20px - 1rem);
          }
        }

        ${y} {
          margin: 0;

          ${b} {
            ${l(t,"color","colors.discovery.body.white.context-signature")};
            ${s(t,"typography.definitions.globalEditorial.context-title")};
          }
        }

        ${g} {
          flex-wrap: wrap;
          justify-content: center;
          white-space: normal;
          --grid-margin: 0;
        }

        ${h} {
          flex-shrink: inherit;
          height: auto;
          text-transform: uppercase;
        }
      `:"NavigationListTextOverlayOnImage"===e?r`
        ${f} {
          position: absolute;
          bottom: ${n(.5)};
          padding-right: ${n(1)};
          padding-left: ${n(1)};
          ${b} {
            ${l(t,"color","colors.interactive.base.white")};
          }
        }

        ${$}::after {
          position: absolute;
          top: 0;
          left: 0;
          background: linear-gradient(0deg, black, transparent 70%);
          width: 100%;
          height: 100%;
          content: '';
        }

        ${h} {
          &:hover::before,
          &:focus-visible::before {
            ${l(t,"background-color","colors.discovery.body.white.background")};
            right: ${n(1)};
            left: ${n(1)};
            z-index: 1;
            margin-top: ${n(1)};
            margin-bottom: ${n(1)};
            width: auto;

            @media (max-width: ${d.md}) {
              margin-bottom: 6px;
            }
          }
        }
        ${v} {
          padding: 0 ${n(8)} 0 ${n(8)};
          @media (max-width: ${d.md}) {
            padding: 0 ${n(3)} 0 ${n(3)};
          }
        }
        ${T} {
          padding-top: ${n(2.5)};
          padding-bottom: ${n(2.5)};
        }
      `:""}
`},34611:(e,t,o)=>{const a=o(32485),i=o(5556),r=o(96540),{trackComponent:n}=o(92716),l=o(86659),s=o(73275),d=o(73730),{PromoBoxButtonContainer:m,PromoBoxButtonPrimary:c,PromoBoxButtonSecondary:u,PromoBoxCallout:p,PromoBoxCalloutContent:g,PromoBoxContent:h,PromoBoxText:y,PromoBoxTitle:b,PromoBoxResponsiveAsset:f,PromoBoxWrapper:C}=o(75697),{componentTracking:S,googleAnalytics:$}=o(90090),{useViewportObserver:w}=o(55030),k=({asset:e,secondaryButtonVariation:t,className:o,contentTextAlign:i,dangerousButtonText:s,dangerousSecondaryButtonText:k,dangerousText:v,dangerousTitle:T,hasFullWidthForAsset:x,hasRoundedEdges:I,hasTopLine:B,hasFullGridWidth:E,href:D,shouldLinkWrapper:H,primaryButtonStyle:N,secondaryHref:P,secondaryButtonPosition:M,showSecondaryButton:L,shouldEnableBackgroundImgForMobile:F,shouldEnableBundleComponentAnalytics:A,shouldFetchBITokens:R,trackingNamespace:_,isInverted:V,isInvertedTheme:W,variations:{showCard:O,fullBleed:U,contentAlign:G},variationName:j})=>{r.useEffect((()=>{n("PromoBox",j)}),[j]),w(".promo-box",void 0,(e=>{e&&$.emitUniqueGoogleTrackingEvent("promobox-impression",{href:D})}));const z={inputKind:L?"link":"text",btnStyle:N,isCardVariation:O,label:s,secondaryButtonPosition:M,href:D},q={...z,btnStyle:"outlined",label:k,href:L&&P},K=O?l.NoMargins:l.WithMargins,J=O&&!U?l.WithMargins:"div",Q=S.addDataSectionTitleAttribute(A,_?.primary||s),X=S.addDataSectionTitleAttribute(A,_?.secondary||k);return r.createElement(C,{"data-testid":"promo-box",href:P?void 0:`${D}`,className:a("promo-box",o),contentAlign:G,isCardVariation:O,hasTopLine:B,hasFullGridWidth:E,as:H&&D?"a":"div",hasFullWidthForAsset:x,shouldFetchBITokens:R},e&&r.createElement(f,{...e,contentAlign:G,isCardVariation:O,hasFullWidthForAsset:x,hasRoundedEdges:I,shouldEnableBackgroundImgForMobile:F}),r.createElement(h,{as:J,isCardVariation:O,fullBleed:U},r.createElement(p,{className:"promo-box__callout",isCardVariation:O,isInverted:V,contentAlign:G,fullBleed:U},T&&r.createElement(g,{as:K,isCardVariation:O},r.createElement(b,{contentAlign:G,isCardVariation:O,dangerouslySetInnerHTML:{__html:T},isInvertedTheme:W,isInverted:V})),v&&r.createElement(g,{as:K,isCardVariation:O},r.createElement(y,{className:"promo-box__text",contentTextAlign:i,contentAlign:G,isCardVariation:O,dangerouslySetInnerHTML:{__html:v},isInvertedTheme:W,isInverted:V})),r.createElement(m,{secondaryButtonPosition:M},z.label&&r.createElement(c,{...z,...Q,isInverted:V}),L&&q.label&&r.createElement(u,{...q,...X,as:d[t]})))))};k.propTypes={asset:i.shape(s.propTypes),className:i.string,contentTextAlign:i.oneOf(["left","right","center"]),dangerousButtonText:i.string,dangerousSecondaryButtonText:i.string,dangerousText:i.string,dangerousTitle:i.string,hasFullGridWidth:i.bool,hasFullWidthForAsset:i.bool,hasRoundedEdges:i.bool,hasTopLine:i.bool,href:i.string.isRequired,isInverted:i.bool,isInvertedTheme:i.bool,primaryButtonStyle:i.oneOf(["filled","outlined","text"]),secondaryButtonPosition:i.string,secondaryButtonVariation:i.string,secondaryHref:i.string,shouldEnableBackgroundImgForMobile:i.bool,shouldEnableBundleComponentAnalytics:i.bool,shouldFetchBITokens:i.bool,shouldLinkWrapper:i.bool,showSecondaryButton:i.bool,trackingNamespace:i.object,variationName:i.string,variations:i.shape({contentAlign:i.oneOf(["below"]),showCard:i.bool,fullBleed:i.bool})},k.defaultProps={contentTextAlign:"center",hasFullGridWidth:!1,hasFullWidthForAsset:!1,hasRoundedEdges:!1,hasTopLine:!0,isInverted:!1,isInvertedTheme:!1,shouldEnableBackgroundImgForMobile:!1,shouldFetchBITokens:!1,shouldLinkWrapper:!0,showSecondaryButton:!1,variations:{showCard:!0}},k.displayName="PromoBox",e.exports=k},35727:(e,t,o)=>{const{asConfiguredComponent:a}=o(12892);e.exports=a(o(35393),"PromoBox")},75697:(e,t,o)=>{const{default:a}=o(75999),{BaseText:i,BaseWrap:r}=o(76955),{getColorStyles:n,calculateSpacing:l,getTypographyStyles:s,getColorToken:d,getDecoration:m}=o(26865),{applyGridSpacing:c}=o(1123),{BREAKPOINTS:u}=o(96472),{GridItem:p}=o(40653),g=o(73275),h=o(73730),y=a(r).withConfig({displayName:"PromoBoxWrapper"})`
  display: flex;
  position: relative;
  align-items: center;
  justify-content: center;
  text-align: center;
  text-decoration: none;

  ${({theme:e,hasTopLine:t,shouldFetchBITokens:o=!0})=>t?`\n        border-top: ${o?m(e,"dividerWidth"):"1px"} solid;\n        ${n(e,"border-color",o?"colors.discovery.body.white.border":"colors.discovery.body.white.divider")};\n        padding-top: ${l(6)};\n      `:""}

  ${({isCardVariation:e})=>e?`\n      display: grid;\n      position: relative;\n      grid-template-columns: repeat(12, 1fr);\n\n      @media (min-width: ${u.md}) {\n        ${c("margin",!0)}\n      }\n  `:""}

      ${({hasFullGridWidth:e})=>e&&`@media (min-width: ${u.md}) {\n      margin-left: 0;\n      margin-right: 0;\n    }`}
    
  ${({contentAlign:e})=>"below"===e?"\n    flex-wrap: wrap;\n  ":""}

  ${({hasFullWidthForAsset:e})=>e&&`\n    &:focus-visible {\n      outline-offset: ${l(.5)};\n    }\n  `}
`,b=a(g).withConfig({displayName:"PromoBoxResponsiveAsset"})`
  width: 100%;

  ${({isCardVariation:e})=>e?`\n    grid-column: 1/-1;\n    grid-row: 1;\n    z-index: 1;\n\n    &.responsive-asset {\n      display: none;\n    }\n    @media (min-width: ${u.md}) {\n      &.responsive-asset {\n        display: block;\n      }\n    }\n  `:""}

  ${({contentAlign:e})=>"below"===e?"\n   &::after {\n     display: none;\n   }\n  ":""}

  ${({hasFullWidthForAsset:e})=>e&&"\n  .responsive-image__image {\n    width: 100%;\n  }\n"}

  ${({hasRoundedEdges:e})=>e&&`\n    &.responsive-asset {\n      border-radius: ${l(1)};\n    }\n    @media (max-width: ${u.md}) {\n      &.responsive-asset {\n        border-radius: ${l(1)};\n      }\n    } \n  `}

  ${({shouldEnableBackgroundImgForMobile:e})=>e&&`\n    @media (max-width: ${u.md}) {\n      &.responsive-asset {\n        display: block;\n      }\n    } \n  `}
`,f=a.div.withConfig({displayName:"PromoBoxCallout"})`
  position: relative;
  text-decoration: none;

  ${({theme:e,isCardVariation:t})=>t?`\n    display: flex;\n    flex-direction: column;\n    align-items: center;\n    justify-content: center;\n    ${n(e,"background-color","colors.discovery.body.brand.background")};\n    padding: ${l(2)} ${l(2)};\n    text-align: center;\n    text-decoration: none;\n\n    @media (min-width: ${u.md}) {\n      padding: ${l(6)} ${l(7)};\n    }\n   \n  `:""}

  ${({contentAlign:e})=>"below"===e?`\n    margin-top: ${l(1)};\n\n    @media (min-width: ${u.md}) {\n      margin-top: ${l(5)};\n    }\n  `:""}

  ${({isInverted:e,theme:t})=>e&&`${n(t,"background-color","colors.discovery.body.black.background")}`}
`,C=a(i).withConfig({displayName:"PromoBoxText"})`
  margin-top: ${l(1)};

  ${({contentAlign:e,theme:t})=>"below"===e?`\n    ${s(t,"typography.definitions.discovery.description-core")}\n    ${n(t,"color","colors.discovery.body.white.description")};\n    margin-top: ${l(2)};\n  `:""}

  @media (min-width: ${u.md}) {
    margin-top: ${l(2)};
  }

  ${({isCardVariation:e,theme:t})=>e?`\n    ${s(t,"typography.definitions.discovery.description-core")}\n    ${n(t,"color","colors.discovery.body.brand.description")};\n    margin-top: ${l(2)};\n\n    @media (min-width: ${u.md}) {\n      margin-top: ${l(3)}\n    }\n  `:""}

  ${({isInvertedTheme:e,theme:t})=>e?`color: ${d(t,"colors.background.white")}}`:""}

  ${({isInverted:e,theme:t})=>e&&`color: ${d(t,"colors.background.white")};`}

  ${({contentTextAlign:e})=>`text-align: ${e}`};
`;C.defaultProps={as:"div",colorToken:"colors.discovery.body.black.description",typeIdentity:"typography.definitions.globalEditorial.context-primary"};const S=a(i).withConfig({displayName:"PromoBoxTitle"})`
  margin-top: ${l(2)};
  text-align: center;

  ${({contentAlign:e,theme:t})=>"below"===e?`\n    margin-top: 0;\n    ${n(t,"color","colors.discovery.body.white.heading")};\n  `:""}

  @media (min-width: ${u.md}) {
    ${({theme:e})=>s(e,"typography.definitions.discovery.hed-break-out")}
  }

  ${({isCardVariation:e,theme:t})=>e?`\n      ${s(t,"typography.definitions.discovery.hed-core-primary")}\n      ${n(t,"color","colors.discovery.body.brand.heading")};\n      margin-top: 0;\n      width: 100%;\n\n      @media (min-width: ${u.md}) {\n        ${s(t,"typography.definitions.discovery.hed-feature")}\n        width: 100%;\n      }\n\n      @media (min-width: ${u.lg}) {\n        ${s(t,"typography.definitions.discovery.hed-break-out")}\n      }\n  `:""}
  ${({isInvertedTheme:e,theme:t})=>e?`color: ${d(t,"colors.background.white")}}`:""}

  ${({isInverted:e,theme:t})=>e&&`color: ${d(t,"colors.background.white")};`}
`;S.defaultProps={as:"span",colorToken:"colors.discovery.body.black.heading",typeIdentity:"typography.definitions.discovery.hed-core-primary"};const $=a(r).withConfig({displayName:"PromoBoxButtonContainer"})`
  display: flex;
  flex-direction: ${({secondaryButtonPosition:e})=>"inverted"===e?"column-reverse":"column"};
  align-items: center;
  justify-content: center;
`,w=a(h.Primary).withConfig({displayName:"PromoBoxButtonPrimary"})`
  margin-top: ${({isCardVariation:e})=>l(e?2:1)};

  @media (min-width: ${u.md}) {
    margin-top: ${({isCardVariation:e,secondaryButtonPosition:t})=>{l("inverted"===t?2:e?4:5)}};
  }

  ${({isInverted:e,theme:t})=>e&&`background-color: ${d(t,"colors.background.black")};\n    color: ${d(t,"colors.background.white")};\n    \n    &:hover {\n      background-color: ${d(t,"colors.background.white")};\n      color: ${d(t,"colors.background.black")};\n    }\n    `}
`,k=a.button.withConfig({displayName:"PromoBoxButtonSecondary"})`
  margin-top: ${({isCardVariation:e})=>l(e?2:1)};

  @media (min-width: ${u.md}) {
    margin-top: ${({isCardVariation:e,secondaryButtonPosition:t})=>{l("inverted"!==t?2:e?4:5)}};
  }
`,v=a.div.withConfig({displayName:"PromoBoxContent"})`
  ${({isCardVariation:e})=>e?`\n        && {\n          grid-column: 1/-1;\n          grid-row: 1;\n          z-index: 2;\n        }\n\n        ${p} {\n          grid-column: 1/-1;\n        }\n\n        @media (min-width: ${u.md}) {\n          ${p} {\n            grid-column: 3/11;\n          }\n        }\n      `:""}
`,T=a.div.withConfig({displayName:"PromoBoxCalloutContent"})`
  ${p} {
    grid-column: span 4;

    @media (min-width: ${u.md}) {
      grid-column: 3 / span 8;
    }
  }

  ${({isCardVariation:e})=>e?`\n        @media (min-width: ${u.md}) {\n          ${p} {\n            grid-column: span 12;\n          }\n        }\n      `:""}
`;e.exports={PromoBoxCallout:f,PromoBoxCalloutContent:T,PromoBoxText:C,PromoBoxTitle:S,PromoBoxButtonContainer:$,PromoBoxButtonPrimary:w,PromoBoxButtonSecondary:k,PromoBoxWrapper:y,PromoBoxResponsiveAsset:b,PromoBoxContent:v}},35393:(e,t,o)=>{const{asVariation:a}=o(81372),i=o(34611);i.TextBelow=a(i,"TextBelow",{contentAlign:"below",showCard:!1}),i.FullBleed=a(i,"FullBleed",{contentAlign:"below",fullBleed:!0,showCard:!0},{shouldLinkWrapper:!1}),e.exports=i},99788:(e,t,o)=>{const a=o(5556),i=o(96540),r=o(68642),{sizesFullName:n}=o(99906),l=o(48286),s=o(86157),{trackComponent:d}=o(92716),{SummaryItemFloatingIcon:m,SummaryItemImageIcon:c}=o(14207),u=o(77818),p=o(96774),g=o(34187),{SideBySideRatingsCardWrapper:h,ImageWrapper:y,Image:b,Label:f,Link:C,ContentWrapper:S,Content:$,Body:w,Hed:k,Dek:v,MetaData:T,Rating:x,SideBySideRatingsCardDate:I,SourceTagNameWrapper:B}=o(78897),E=({analyticsDataAttribute:e,contentType:t,dangerousHed:o,dangerousDek:a,date:s,hedTag:E,image:D,imageLabels:H,isAudioArticle:N,issueDate:P,rating:M,hasDekPaddingBottom:L,hideIssueDate:F,hideRubricItemSummary:A,hideSourceTagName:R,reviewsCount:_,rubric:V,shouldHideDekOnMobileView:W,shouldHidePublishDate:O,shouldHoldImageSpace:U,sourceTagName:G,url:j})=>{if(i.useEffect((()=>{d("SideBySideRatingsCard")}),[]),!j||!o)return null;const{medium:z}=n,q=W,K=D&&D.showImageWithoutLink,J=i.createElement(i.Fragment,null,i.createElement(b,{...D,shouldHoldImageSpace:U}),H&&H.length?H.map(((e,t)=>i.createElement(f,{key:t.toString()},e))):null);return i.createElement(h,{...e},D&&i.createElement(y,{onClick:()=>{K&&(window.location=j)}},K?J:i.createElement(C,{href:j},J),N&&i.createElement(m,null,i.createElement(u,null)),"gallery"===t&&i.createElement(c,{ButtonIcon:()=>i.createElement(p,null),inputKind:"text",isIconButton:!0,label:"icon",position:"left"})),i.createElement(S,null,i.createElement($,{removePaddingOnMobileView:q,hasDekPaddingBottom:L},i.createElement(w,null,!A&&V&&i.createElement(g,{name:V.name}),!R&&G&&i.createElement(B,null," ",`| From ${G}`),i.createElement(C,{href:j},i.createElement(k,{as:E,dangerouslySetInnerHTML:{__html:o}})),i.createElement(l,{lines:2,breakpoint:z},i.createElement(v,{dangerouslySetInnerHTML:{__html:a},shouldHideDekOnMobileView:W})),((e,t,o,a)=>{let r="";return!o&&a?r=a:!e&&t&&(r=t),r&&i.createElement(I,{dangerouslySetInnerHTML:{__html:r}})})(O,s,F,P))),M&&_?i.createElement(T,null,i.createElement(r,null),i.createElement(x,null,M," (",_,")")):null))};E.propTypes={analyticsDataAttribute:a.object,contentType:a.string,dangerousDek:a.string,dangerousHed:a.string.isRequired,date:a.string,hasDekPaddingBottom:a.bool,hedTag:a.string,hideIssueDate:a.bool,hideRubricItemSummary:a.bool,hideSourceTagName:a.bool,image:a.shape(s.propTypes),imageLabels:a.arrayOf(a.string),isAudioArticle:a.bool,issueDate:a.string,rating:a.number,reviewsCount:a.number,rubric:a.shape(g.propTypes),shouldHideDekOnMobileView:a.bool,shouldHidePublishDate:a.bool,shouldHoldImageSpace:a.bool,sourceTagName:a.string,url:a.string.isRequired},E.defaultProps={hasDekPaddingBottom:!0,hedTag:"h3",hideIssueDate:!0,hideRubricItemSummary:!1,isAudioArticle:!1,shouldHideDekOnMobileView:!1,shouldHidePublishDate:!0,shouldHoldImageSpace:!0},e.exports=E},53743:(e,t,o)=>{e.exports=o(99788)},78897:(e,t,o)=>{const{default:a}=o(75999),{BREAKPOINTS:i}=o(96472),{BaseText:r,BaseLink:n}=o(76955),{minScreen:l,calculateSpacing:s,getColorStyles:d,getDecoration:m}=o(26865),c=o(86157),u=a.div.withConfig({displayName:"SideBySideRatingsCardWrapper"})`
  display: flex;
  flex-direction: row;
`,p=a(n).withConfig({displayName:"Link"})``;p.defaultProps={colorToken:"colors.discovery.body.white.heading",linkStyle:"global"};const g=a.div.withConfig({displayName:"ImageWrapper"})`
  position: relative;
  width: 40%;

  ${l(i.md)} {
    width: 50%;
  }
`,h=a(c).withConfig({displayName:"Image"})`
  img {
    border-radius: ${({theme:e})=>m(e,"cardRadiusSm")};

    ${l(i.md)} {
      border-radius: ${({theme:e})=>m(e,"cardRadiusMd")};
    }

    ${l(i.lg)} {
      border-radius: ${({theme:e})=>m(e,"cardRadiusLg")};
    }
  }

  cursor: pointer;
`,y=a(r).withConfig({displayName:"Label"})`
  position: absolute;
  top: ${s(1)};
  left: ${s(1)};
  margin: 0 ${s(.5)} 0 0;
  border-radius: ${s(3)};
  padding: ${s(.5)} ${s(1)};

  ${({theme:e})=>d(e,"background","colors.discovery.body.brand.background")};

  ${l(i.md)} {
    margin: 0 ${s(1)} 0 0;
  }

  ${l(i.lg)} {
    top: ${s(2)};
    left: ${s(2)};
    padding: ${s(1)} ${s(2)};
  }
`;y.defaultProps={as:"div",colorToken:"colors.discovery.body.brand.heading",typeIdentity:"typography.definitions.globalEditorial.tags"};const b=a.div.withConfig({displayName:"ContentWrapper"})`
  border-radius: ${({theme:e})=>m(e,"cardRadiusSm")};
  padding: 0 0 0 ${s(2)};
  width: 60%;

  ${l(i.md)} {
    border-radius: ${({theme:e})=>m(e,"cardRadiusMd")};
    padding: 0 0 0 ${s(3)};
    width: 50%;
  }

  ${l(i.lg)} {
    border-radius: ${({theme:e})=>m(e,"cardRadiusLg")};
    padding: 0 0 0 ${s(4)};
  }
`,f=a.div.withConfig({displayName:"Content"})`
  ${({hasDekPaddingBottom:e,removePaddingOnMobileView:t})=>e?t?`\n        ${l(i.md)} {\n          padding: 0 0 ${s(2)};\n        }\n      `:`padding: 0 0 ${s(2)};`:"padding-bottom: 0;"}
`,C=a.div.withConfig({displayName:"Body"})``,S=a(r).withConfig({displayName:"Hed"})`
  margin: 0 0 ${s(1)};
`;S.defaultProps={as:"h3",colorToken:"colors.discovery.body.white.heading",typeIdentity:"typography.definitions.discovery.hed-core-secondary"};const $=a(r).withConfig({displayName:"Dek"})`
  ${({shouldHideDekOnMobileView:e})=>e&&`\n   display: none;\n   \n    ${l(i.md)} {\n      display: block;\n    }\n  `}
`;$.defaultProps={as:"div",colorToken:"colors.discovery.body.white.description",typeIdentity:"typography.definitions.discovery.description-core"};const w=a.div.withConfig({displayName:"MetaData"})`
  display: flex;
  flex-direction: row;
  align-items: center;
  height: ${s(4)};
`,k=a(r).withConfig({displayName:"Rating"})`
  margin: 0 ${s(1)};
`;k.defaultProps={as:"div",colorToken:"colors.discovery.body.white.accreditation",typeIdentity:"typography.definitions.globalEditorial.numerical-small"};const v=a(r).withConfig({displayName:"SideBySideRatingsSideBySideRatingsCardDate"})`
  display: block;
  align-self: center;
  margin-top: ${s(1)};
`;v.defaultProps={as:"time",colorToken:"colors.discovery.body.white.context-tertiary",typeIdentity:"typography.definitions.globalEditorial.context-tertiary"};const T=a(r).withConfig({displayName:"SourceTagNameWrapper"})`
  display: inline-block;
`;T.defaultProps={as:"div",colorToken:"colors.consumption.lead.standard.heading",typeIdentity:"typography.definitions.globalEditorial.context-primary"},e.exports={SideBySideRatingsCardWrapper:u,Link:p,ImageWrapper:g,Image:h,Label:y,ContentWrapper:b,Content:f,Body:C,Hed:S,Dek:$,MetaData:w,Rating:k,SideBySideRatingsCardDate:v,SourceTagNameWrapper:T}},75019:(e,t,o)=>{const a=o(5556),i=o(96540),{trackComponent:r}=o(92716),{asConfiguredComponent:n}=o(12892),l=o(35864),{EmbedWrapper:s,EmbedWrapperHed:d,EmbedWrapperDek:m,EmbedBody:c,GridWrapper:u}=o(99585),p=({body:e,copilotId:t,dangerousDek:o,dangerousHed:a,gridVariationForEmbed:n,isEmbedWrapperFullBleed:p,sectionTitleVariation:g,shouldUseConstrainedParagraph:h,shouldUseGridForEmbed:y,shouldUseGridWrapperForEmbed:b})=>{i.useEffect((()=>{r("VersoEmbed")}),[]);const f=l[g],C=u[n],S=i.createElement(c,{constrainPagragraph:h,body:e,className:"verso-embed-container",shouldDisableMaxWidth:!0}),$=i.createElement(i.Fragment,null,a&&i.createElement(d,{as:f,dangerousHed:a}),o&&i.createElement(m,{dangerouslySetInnerHTML:{__html:o}}));return i.createElement(i.Fragment,null,b&&i.createElement(C,null,i.createElement(i.Fragment,null,$,S)),y&&i.createElement(s,{copilotId:t,isEmbedWrapperFullBleed:p},$,S),!y&&!b&&i.createElement(i.Fragment,null,$,S))};p.propTypes={body:a.array,copilotId:a.string,dangerousDek:a.string,dangerousHed:a.string,gridVariationForEmbed:a.string,isEmbedWrapperFullBleed:a.bool,sectionTitleVariation:a.string,shouldUseConstrainedParagraph:a.bool,shouldUseGridForEmbed:a.bool,shouldUseGridWrapperForEmbed:a.bool},p.defaultProps={gridVariationForEmbed:"NarrowContentWithWideAdRail",isEmbedWrapperFullBleed:!1,sectionTitleVariation:"LineAboveLineBelowTextCenter",shouldUseGridForEmbed:!0,shouldUseGridWrapperForEmbed:!1},p.displayName="VersoEmbed",e.exports=n(p,"VersoEmbed")},90111:(e,t,o)=>{e.exports=o(75019)},61077:(e,t,o)=>{const a=o(96540),i=o(5556),{connector:r}=o(57744),n=o(32933),l=o(86149),s=o(56093),d={commerceEvents:o(96118),packageBundle:l,directoryBundle:l,destinationBundle:s,podcastBundle:o(60057),versoUniversalBundle:o(25536),magazineBundle:o(20403),versoFilterableBundle:o(32315)},{trackComponent:m}=o(92716),c=e=>{a.useEffect((()=>{m("BundlePage")}),[]);const{bundle:{namespace:t}}=e,o=d[t];return o&&"function"==typeof o?a.createElement(o,null):a.createElement(n,null)};c.propTypes={bundle:i.shape({namespace:i.string}).isRequired},e.exports=r(c,{keysToPluck:["bundle"]})},26836:(e,t,o)=>{e.exports=o(61077)},62377:(e,t,o)=>{const a=o(5556),i=o(96540),{connector:r}=o(57744),n=o(14935),l=o(8193),s=o(16339),d=o(30154),{PaymentGateway:m}=o(92807),c=o(66657),u=o(19607),{CommerceEventsPageWrapper:p,CommerceEventsHeader:g,CommerceEventsPageDisclaimer:h,CommerceEventsRCAPageDisclaimer:y}=o(70346),b=e=>{const{attributes:t,bundle:{affiliateDisclaimer:o,bundleBody:a,containers:r,dangerousBundleDek:b,isInvertedTheme:f,bundleTitle:C,hasDefaultAffiliateDisclaimer:S,hideAffiliateDisclaimer:$,lede:w,rcaDisclaimer:k},showBackgroundGradientColor:v,className:T,fullPageTheme:x="standard",shouldUseBundleHeader:I,shouldUseCommerceEventsHeader:B,showBookmark:E,spacingAboveAd:D}=e;return i.createElement(p,{...t,fullPageTheme:f?"inverted":x,className:T,showBackgroundGradientColor:v,hasBaseAds:!0,isInverted:f},E&&i.createElement(n,{analyticsType:"commerce-events-bundle"}),S&&!$&&i.createElement(h,{isInverted:f,disclaimerHtml:o}),B&&i.createElement(i.Fragment,null,i.createElement(g,{contentAlign:"center",isInverted:f},i.createElement("h1",null,C)),w&&i.createElement(d,{lede:w})),I&&i.createElement(d,{dangerousDek:b,hed:C,lede:w}),k&&i.createElement(y,{isInverted:f,disclaimerHtml:k}),a&&i.createElement(s,{body:a}),i.createElement(l,{containers:r,bundleProps:e,isInvertedTheme:f,hasStickyLinkBanner:!0}),i.createElement(m,{group:"ads"},i.createElement(c,{bottomSpacing:7,topSpacing:D},i.createElement(u,{position:"footer",shouldHoldSpace:!0}))))};b.propTypes={attributes:a.object,bundle:a.shape({affiliateDisclaimer:a.string,containers:a.arrayOf(a.object),dangerousBundleDek:a.string,hideAffiliateDisclaimer:a.bool,isInvertedTheme:a.bool,bundleBody:a.array,bundleTitle:a.string,lede:a.object,rcaDisclaimer:a.string,hasDefaultAffiliateDisclaimer:a.bool}).isRequired,className:a.string,featureFlags:a.object,fullPageTheme:a.oneOf(["standard","inverted"]),shouldUseBundleHeader:a.bool,shouldUseCommerceEventsHeader:a.bool,showBackgroundGradientColor:a.bool,showBookmark:a.bool,spacingAboveAd:a.number},b.defaultProps={shouldUseBundleHeader:!1,shouldUseCommerceEventsHeader:!0,showBookmark:!1},b.displayName="CommerceEventsBundlePage",e.exports=r(b,{keysToPluck:["bundle","featureFlags"]})},96118:(e,t,o)=>{const{asConfiguredComponent:a}=o(12892),i=o(62377);e.exports=a(i,"CommerceEventsBundlePage")},70346:(e,t,o)=>{const{default:a}=o(75999),{calculateSpacing:i,getColorStyles:r,getColorToken:n,getTypographyStyles:l,minScreen:s}=o(26865),{getPattern:d}=o(30),{BREAKPOINTS:m}=o(96472),c=o(30543),{asConfiguredComponent:u}=o(12892),{Disclaimer:p}=o(74307),g=o(62282),{MultiPackageContainer:h}=o(89656),{FireworkEmbedContainer:y}=o(1633),{SectionTitleHed:b}=o(33500),f=a(c).withConfig({displayName:"CommerceEventsPageWrapper"})`
  ${({showBackgroundGradientColor:e,theme:t})=>e&&d(t,"page-background")};

  ${({showBackgroundGradientColor:e})=>e&&"\n      position: static;\n  "};

  ${({shouldHidePadding:e})=>!e&&`\n      padding-top: ${i(8)};\n      @media (min-width: ${m.lg}) {\n        padding-top: ${i(21)}\n      }\n  `};

  ${h} {
    display: flex;
    flex-flow: row wrap;
    align-items: stretch;
    justify-content: center;

    > * {
      width: 100%;
    }

    ${y} {
      ${b} {
        ${({isInverted:e,theme:t})=>e?`color: ${n(t,"colors.background.brand")};\n              ${l(t,"typography.definitions.discovery.page-hed-section")} `:""}
      }
    }
  }
  ${({hasBackground:e,theme:t})=>e&&t&&d(t,"page-background")}
  .promo-box {
    border-top: none;
  }
`,C=a(g).withConfig({displayName:"CommerceEventsHeader"})`
  ${({isInverted:e,theme:t})=>e&&`\n    background: ${n(t,"colors.background.black")};\n    border-color: ${n(t,"colors.background.black")};\n    `}

  h1 {
    ${({theme:e})=>l(e,"typography.definitions.utility.assistive-text")}
    ${({isInverted:e,theme:t})=>e&&`\n      color: ${n(t,"colors.consumption.body.inverted.accent")};                \n    `}
  }
`,S=a(u(p.TextCenterNoTopRule,"Disclaimer")).withConfig({displayName:"CommerceEventsPageDisclaimer"})`
  grid-column: 1 / -1;
  justify-content: center;
  font-style: italic;
  ${({isInverted:e,theme:t})=>e&&`background: ${n(t,"colors.consumption.lead.inverted.background")};`}
  p {
    padding: 0 ${i(2)};
    line-height: 1.125rem;
    ${({isInverted:e,theme:t})=>e&&`color: ${n(t,"colors.consumption.lead.inverted.link")};`}
    ${l("typography.definitions.globalEditorial.context-secondary")};
  }

  ${s(m.md)} {
    grid-column: 3 / span 8;
  }
`,$=a(S).withConfig({displayName:"CommerceEventsRCAPageDisclaimer"})`
  ${({theme:e})=>`${r(e,"background","colors.discovery.body.light.background")};\n  `}

  p {
    ${l("typography.definitions.consumptionEditorial.citation")};
    font-style: italic;
  }
`;e.exports={CommerceEventsPageWrapper:f,CommerceEventsHeader:C,CommerceEventsPageDisclaimer:S,CommerceEventsRCAPageDisclaimer:$}},38922:(e,t,o)=>{const a=o(32485),i=o(96540),r=o(5556),{connector:n}=o(57744),l=o(30543),{DestinationBundleBodyWrapper:s}=o(41247),d=o(8193),m=o(6538),c=o(16339),u=o(30154),p=o(19607),{PaymentGateway:g}=o(92807),h=o(14935),{trackComponent:y}=o(92716),b=e=>{i.useEffect((()=>{y("DestinationBundlePage")}),[]);const{attributes:t,bundle:{bundleBody:o,bundleTitle:r,containers:n,hierarchy:b,headerPosition:f,isDestinationBundle:C,lede:S,shouldEnableBodyReadMore:$},className:w,headerType:k,shouldDecorateHeader:v,shouldOverrideTypeToken:T,showBookmark:x,showHeaderOnTop:I}=e,B=b?b[b.length-1].name:"";return i.createElement(l,{...t,className:a("destination-bundle-page",w),hasBaseAds:!0},x&&i.createElement(h,{analyticsType:"destination-bundle"}),b&&i.createElement(m,{hierarchy:b}),i.createElement(u,{headerPosition:f,headerType:k,hed:r,isDestinationBundle:C,lede:S,shouldDecorateHeader:v,shouldOverrideTypeToken:T,showHeaderOnTop:I}),i.createElement(s,{shouldOverrideTypeToken:T},o&&i.createElement(c,{body:o,isCollapsible:$})),i.createElement(d,{containers:n,bundleProps:e,lowestHierarchy:B}),i.createElement(g,{group:"ads"},i.createElement(p,{position:"footer",shouldHoldSpace:!0})))};b.propTypes={attributes:r.object,bundle:r.object,className:r.string,featureFlags:r.object,headerType:r.string,shouldDecorateHeader:r.bool,shouldOverrideTypeToken:r.bool,showBookmark:r.bool,showHeaderOnTop:r.bool},b.defaultProps={headerType:"full-bleed-header",shouldDecorateHeader:!0,shouldOverrideTypeToken:!1,showBookmark:!1,showHeaderOnTop:!1},b.displayName="DestinationBundlePage",e.exports=n(b,{keysToPluck:["bundle","featureFlags"]})},56093:(e,t,o)=>{const a=o(38922),{asConfiguredComponent:i}=o(12892);e.exports=i(a,"DestinationBundlePage")},41247:(e,t,o)=>{const a=o(75999).default,{calculateSpacing:i,getTypographyStyles:r,getColorToken:n}=o(26865),{BREAKPOINTS:l}=o(96472),{BundleBodyContainer:s}=o(62077),d=a.div.withConfig({displayName:"DestinationBundleBodyWrapper"})`
  background-color: ${({theme:e})=>n(e,"colors.background.light")};
  padding-bottom: ${i(4)};

  .article__body {
    margin-bottom: 0;
  }

  .aricle__body div > p {
    margin-bottom: 0;
  }

  ${s} {
    color: ${({theme:e})=>n(e,"colors.consumption.body.standard.body")};
    ${({theme:e,shouldOverrideTypeToken:t})=>r(e,t?"typography.definitions.consumptionEditorial.subhed-aux-secondary":"typography.definitions.consumptionEditorial.description-core")}
  }

  ${s}

  p:first-child {
    margin-bottom: 0;
    padding-top: ${i(4)};

    @media (min-width: ${l.md}) {
      padding-top: ${i(5)};
    }
  }

  .button__icon-container {
    padding-left: ${i(.6)};
  }

  .button__label {
    ${({theme:e})=>r(e,"typography.definitions.utility.button-bulletin")};
  }
`;e.exports={DestinationBundleBodyWrapper:d}},15470:(e,t,o)=>{const a=o(96540),i=o(5556),{connector:r}=o(57744),n=o(21047),l=o(86559),s=o(19607),{PaymentGateway:d}=o(92807),{FilterableBundlePageWrapper:m}=o(26693),{trackComponent:c}=o(92716),u=o(8193),p=e=>{a.useEffect((()=>{c("FilterableBundlePage")}),[]);const{attributes:t,bundle:o,bundle:{containers:i},navigation:r,className:p}=e;return a.createElement(m,{...t,className:p,hasBaseAds:!0},a.createElement(l,{bundle:o,navigation:r}),a.createElement(n,null),a.createElement(u,{containers:i,bundleProps:e,hasStickyLinkBanner:!0}),a.createElement(d,{group:"ads"},a.createElement(s,{position:"footer",shouldHoldSpace:!0})))};p.propTypes={attributes:i.object,bundle:i.object,className:i.string,featureFlags:i.object,navigation:i.shape({subchannelLinks:i.arrayOf(i.object)})},e.exports=r(p,{keysToPluck:["bundle","featureFlags","navigation"]})},32315:(e,t,o)=>{const{asConfiguredComponent:a}=o(12892),i=o(15470);e.exports=a(i,"FilterableBundlePage")},26693:(e,t,o)=>{const a=o(75999).default,i=o(30543),{MultiPackageContainer:r}=o(89656),{getPattern:n}=o(30),{createMultipackageContainerStyles:l}=o(89085),s=a(i).withConfig({displayName:"FilterableBundlePageWrapper"})`
  ${({theme:e})=>n(e,"page-background")};
  ${l(r)}
`;e.exports={FilterableBundlePageWrapper:s}},48887:(e,t,o)=>{const a=o(2404),i=o(5556),r=o(96540),{default:n}=o(1165),l=o(96303),{shouldRenderNothing:s}=o(29670),{connectDomain:d}=o(57744),m=d("payment"),c=d("featureFlags"),u=o(66657),p=o(28433),{getInterludePosition:g,reviewStrategies:h}=o(15316),y=o(19607),b=o(57885),{PaymentGateway:f}=o(92807),C=o(36382),S=o(51009),$=o(39832),{HomepageChannelBody:w,HomepageSummaryListAside:k}=o(94631),v=new n({a:function(e){const{isExternal:t,...o}=e;return{type:t?$:"a",props:o}},h2:function(e={}){return"sidebar:heading"===e.type?{type:C,props:e.props}:e},"inline-embed":S,blockquote:({props:e})=>({type:b,props:e})});function T(e){const t=e[0],o=e[1]||{},a="inline-embed"===t&&"callout:feature-large"===o.type,i="inline-embed"===t&&"callout:feature-medium"===o.type;return a||i||"ad"===t}function x(e,t){return`${e}-${t}`}class I{constructor({GeneralContentWrapper:e=(()=>null),FullBleedContentWrapper:t=(()=>null),RailContent:o=(()=>null),payment:a,featureFlags:i,interlude:r,shouldUsePaddingTopForHomePageBody:n}){this.interludeProps=r,this.interludePosition=r?.strategy&&g(r,h),this.GeneralContentWrapper=e,this.FullBleedContentWrapper=t,this.shouldUsePaddingTopForHomePageBody=n,this.RailContent=o,this.chunkCount=0,this.shouldRenderMidContent=!s("ads",a,i)}closeSmallGroup(e,t,o){let a=t;if(e.length>0){++this.chunkCount;const i=this.GeneralContentWrapper;a=[...t,r.createElement(i,{shouldUsePaddingTopForHomePageBody:this.shouldUsePaddingTopForHomePageBody,key:x("small-group",o)},r.createElement(w,{className:"body__container article__body",shouldEnableDataJourneyHook:!1},v.convert(["div",{className:"body__inner-container"},...e])),r.createElement(k,null,r.createElement(p,null,this.RailContent(this.chunkCount))))]}return a}wrapInFullSizeContainer(e,t,o){const a=this.FullBleedContentWrapper;return[...t,r.createElement(a,{key:x("full",o)},r.createElement(w,{className:"channel--body body__container",shouldEnableDataJourneyHook:!1},v.convert(e)))]}visit(e){const t=function(e){return function(e){return Array.isArray(e)&&"string"==typeof e[0]}(e)&&e[1]&&"object"==typeof e[1]&&!Array.isArray(e[1])?e.slice(2):e.slice(1)}(e);let o=[],a=[];return this.isSingleChunk=!t.some((e=>"ad"===e[0])),this.finalAdSet=!1,t.forEach(((e,t)=>{const[i]=e;if("ad"===i?this.shouldRenderMidContent&&(o=this.closeSmallGroup(a,o,t),a=[],o=[...o,r.createElement(u,{className:"full-bleed-ad row-mid-content-ad",key:x("ad",t)},r.createElement(f,{group:"ads"},r.createElement(y,{position:"mid-content",shouldDisplayLabel:!0,shouldHoldSpace:!0})))]):T(e)?(o=this.closeSmallGroup(a,o,t),a=[],o=this.wrapInFullSizeContainer(e,o,t)):a=[...a,e],this.interludePosition===t)if(T(e)||"ad"===i)o=[...o,r.createElement(l,{...this.interludeProps,isRightRail:!1})];else{const e=(({brand:e,interludeOverrideId:t,playerBase:o,isRailEligible:a,isTitleLinkDisabled:i})=>["inline-embed",{type:"cneinterlude",props:{brand:e,interludeOverrideId:t,playerBase:o,isRailEligible:a,isRightRail:!1,isTitleLinkDisabled:i}}])({...this.interludeProps,isRightRail:!1});a=[...a,e]}})),o=this.closeSmallGroup(a,o,"final"),this.finalAdSet=!0,o}}const B=({FullBleedContentWrapper:e,GeneralContentWrapper:t,RailContent:o,jsonml:a,payment:i,featureFlags:r,interlude:n,shouldUsePaddingTopForHomePageBody:l})=>new I({FullBleedContentWrapper:e,GeneralContentWrapper:t,RailContent:o,jsonml:a,payment:i,featureFlags:r,interlude:n,shouldUsePaddingTopForHomePageBody:l}).visit(a);B.propTypes={className:i.string,featureFlags:i.object,FullBleedContentWrapper:i.oneOfType([i.func,i.object]),GeneralContentWrapper:i.oneOfType([i.func,i.object]),interlude:i.object,jsonml:i.array.isRequired,payment:i.object,RailContent:i.func},e.exports=r.memo(m(c(B)),a),e.exports.Chunks=B},55853:(e,t,o)=>{const a=o(32485),i=o(5556),r=o(96540),n=o(61127),l=o(19607),s=o(71656),{connector:d}=o(57744),m=o(66657),{PaymentGateway:c}=o(92807),u=o(6538),p=o(8193),g=o(9396),h=o(86659),y=o(31411),b=o(54821),f=o(48887),C=o(69389),S=o(56167),{trackComponent:$}=o(92716),{HomepageWrapper:w,HomepageHiddenContent:k,HomepageHeader:v,HomepageSubHeader:T,HomepageBodyWrapperGrid:x,HomePageGridNarrowContentWithWideAdRail:I,HomePageDisclaimerWrapper:B,HomePageDisclaimer:E,HomePageDisclaimerBorder:D,HomepageBundleBody:H,HomepageSectionTitle:N,BreadcrumbTrailComponent:P}=o(94631),M=o(30154),L=o(16339),F=e=>{r.useEffect((()=>{$("HomePage")}),[]);const{attributes:t,bundle:{bundleBody:o,contributors:i,dangerousBundleDek:d,bundleTitle:F,containers:A,hideAffiliateDisclaimer:R,hasDefaultAffiliateDisclaimer:_,hierarchy:V,homepagePromoUnitOrder:W=[],isSubChannel:O,paginatedPage:U,publishDate:G,sponsoredContentHeaderProps:j,shouldEnableSubNavigation:z,shouldUseContentHeader:q,showDisclaimer:K,isSponsored:J,lede:Q,seoHiddenHeader:X,showBreadCrumb:Y,hasGridFourColumnsLayout:Z,headerChipLinks:ee,footerChipLinks:te,dangerousMoreBeautyText:oe,affiliateDisclaimer:ae},backgroundColorSettingForNewsletter:ie,channelItems:{list:re=null,searchUrl:ne=""}={},channelFilter:le=null,channelItemsTotal:se=null,className:de,isPaddingRequired:me,dispatch:ce,featureFlags:{hideHomepageHeader:ue,excludedParams:pe,showBundleBodyOnChannels:ge,shouldRemoveBackgroundColor:he},hasBackground:ye=!1,hasFullBleedBackground:be=!1,hasReducedMargin:fe=!1,headerIcon:Ce=null,tickerMarginTopType:Se="small",hideErrorTextPadding:$e=!1,hasVersoFeaturesReducedMargin:we=!1,isNewsletterDisclaimerCenterAligned:ke=!1,shouldHideSidePadding:ve=!1,fullPageTheme:Te="standard",navigation:{subchannelLinks:xe,hasChannelNavigation:Ie},shouldCenterBundleBodyContent:Be,shouldHidePadding:Ee,shouldHidePaddingBottom:De=!1,shouldShowChannelFilter:He=!1,shouldShowFooterAdPadding:Ne=!1,shouldUseSectionTitle:Pe=!1,showBundleBody:Me=!1,showSearchFilter:Le=!1,hasDisclaimerBackground:Fe=!0,hasDisclaimerBorderBottom:Ae=!1,showSubChannelHed:Re=!1,spacingAboveAd:_e,shouldUseBundleHeader:Ve=!1,shouldOverrideColorToken:We=!1,hasTopStory:Oe=!1,hasEvenSpacing:Ue=!1,shouldHideAds:Ge=!1}=e;let je=de;je=me&&je?je.replace("ad--mid-content","ad--mid-content-with-padding"):de;const ze=A.filter((e=>W.indexOf(e.template)<0)),qe=ze.find((e=>"verso-river"===e.template)),[Ke,Je]=r.useState([]),Qe=A.some((({template:e})=>"verso-pim-collection"===e)),Xe=!Qe;r.useEffect((()=>{if(Qe){const e=window?.location?.pathname,t=e.replace("/","").split("/"),o=t.shift(),a=[],i=t.map(((e,t)=>(a.push(e),{name:e.replaceAll("-"," "),slug:0===t?`/${o}`:`/${o}/${a.join("/")}`}))).splice(1);Je(i)}}),[Qe]);const Ye=h.NarrowContentWithWideAdRail;if(qe&&(re&&re.length?qe.items=re:qe.noChannelItems=!0,ne&&(qe.searchUrl=ne),se&&(qe.totalResults=se),le&&(qe.filter=le)),pe&&"undefined"!=typeof URLSearchParams){const e=new URLSearchParams(window.location.search);pe.forEach((t=>e.delete(t)));const t=""!==e.toString()?`${window.location.pathname}?${e.toString()}`:window.location.pathname;window.history.replaceState({},document.title,t)}const Ze=F||d;ce({type:"SET_KEY",key:"isHomepage",value:!0});const et=Be?x:I;return r.createElement(w,{...t,className:a("homepage",je),additionalNavigation:Ie?r.createElement(s,null):null,fullPageTheme:Te,hasBackground:ye,hasFullBleedBackground:be,hasBaseAds:Xe,hideHeader:Ie||Oe,hideErrorTextPadding:$e,isNewsletterDisclaimerCenterAligned:ke,shouldHideSidePadding:ve,shouldHidePadding:Ee||Oe,shouldOverrideColorToken:We,backgroundColorSettingForNewsletter:ie,shouldHidePaddingBottom:De,shouldShowFooterAdPadding:Ne,isHeroAdVisible:!Oe,hasEvenSpacing:Ue,shouldHideAds:Ge,shouldScrollToTopStory:Oe},Ke&&Qe&&r.createElement(P,{className:"plp-storefornt_breadcrumb",hierarchy:Ke,shouldRemoveBackgroundColor:!0,shouldUseContentHeaderColorForLink:!1,hasMinimalVerticalSpacing:!0,separatorIcon:{name:"Chevron",type:"thin"}}),J&&r.createElement(y,{...j,className:"light-theme"}),V&&V.length>1&&Y&&r.createElement(u,{hierarchy:V,shouldRemoveBackgroundColor:he,shouldUseContentHeaderColorForLink:q}),X&&r.createElement(k,null,X),!ue&&Ze&&!q&&(Ve&&!Q||!Ve)&&r.createElement(v,{dangerousHed:F,subHed:Re&&O?null:d,lede:Q,toggleChipsWithLink:ee,shouldEnableSubNavigation:z,type:"header"}),!ue&&Ze&&q&&!Ve&&r.createElement(C,{contributors:i,dangerousHed:F,dangerousDek:d,publishDate:G,showBreadCrumb:Y}),Ve&&Ze&&!q&&Q&&r.createElement(M,{contributors:i,dangerousDek:d,hed:F,lede:Q}),Pe&&Ze&&!q&&!Ve&&r.createElement(N,{dangerousHed:F,dangerousDek:d,image:Ce,hasDividerAbove:!1,isFeatured:!0,shouldUseAlternateHedColor:!0}),Me&&o&&r.createElement(H,null,r.createElement(L,{body:o})),_&&!R&&r.createElement(B,{hasGridFourColumnsLayout:Z,hasDisclaimerBackground:Fe},r.createElement(E,{disclaimerHtml:ae}),Ae&&r.createElement(D,null)),ge&&1===U&&o&&r.createElement(f,{FullBleedContentWrapper:et,GeneralContentWrapper:et,shouldUsePaddingTopForHomePageBody:q,RailContent:()=>r.createElement(c,{group:"ads"},r.createElement(l,{position:"rail"})),jsonml:o}),xe?.length>0&&r.createElement(S,{links:xe,hasBorders:!0,isCentered:!0,isSlim:!0}),O&&Re&&!ue&&Ze&&!q&&r.createElement(T,{showSubChannelHed:Re,dangerousHed:F,subHed:d,lede:Q,toggleChipsWithLink:ee,"data-testid":"HomepageSubHeader",type:"header"}),Le&&r.createElement(b,{url:ne}),He&&r.createElement(g.Inverted,{storyCount:se||0}),r.createElement(p,{containers:ze,bundleProps:e,hasVersoFeaturesReducedMargin:we,tickerMarginTopType:Se,hasReducedMargin:fe,hasEvenSpacingMultiPackageRow:Ue}),te&&te.length>0&&r.createElement(v,{dangerousHed:oe,hasMinimalVerticalPadding:!0,toggleChipsWithLink:te,className:"footer-toggle-chip-links",type:"footer",hedTag:"h2"}),K&&r.createElement(n,{ContentWrapper:Ye}),!Ge&&r.createElement(c,{group:"ads"},r.createElement(m,{bottomSpacing:7,topSpacing:_e},r.createElement(l,{position:"footer",shouldHoldSpace:!0}))))};F.propTypes={attributes:i.object,backgroundColorSettingForNewsletter:i.string,bundle:i.shape({affiliateDisclaimer:i.string,bundleBody:i.array,bundleTitle:i.string,containers:i.arrayOf(i.object),contributors:i.object,dangerousBundleDek:i.string,hideAffiliateDisclaimer:i.bool,hierarchy:i.array,homepagePromoUnitOrder:i.arrayOf(i.string),paginatedPage:i.number,seoHiddenHeader:i.string,showBreadCrumb:i.bool,showDisclaimer:i.bool,shouldEnableSubNavigation:i.bool,shouldUseContentHeader:i.bool,sponsoredContentHeaderProps:i.object,isSubChannel:i.bool,isSponsored:i.bool,lede:i.object,hasGridFourColumnsLayout:i.bool,headerChipLinks:i.array,footerChipLinks:i.array,dangerousMoreBeautyText:i.string,publishDate:i.string,hasTopStory:i.bool,hasDefaultAffiliateDisclaimer:i.bool}).isRequired,bundleTitle:i.string,channelFilter:i.string,channelItems:i.shape({list:i.array,searchUrl:i.string}),channelItemsTotal:i.number,className:i.string,dangerousBundleDek:i.string,dispatch:i.func,featureFlags:i.object,fullPageTheme:i.oneOf(["standard","inverted"]),hasBackground:i.bool,hasDisclaimerBackground:i.bool,hasDisclaimerBorderBottom:i.bool,hasEvenSpacing:i.bool,hasFullBleedBackground:i.bool,hasReducedMargin:i.bool,hasTopStory:i.bool,hasVersoFeaturesReducedMargin:i.bool,headerIcon:i.object,hideErrorTextPadding:i.bool,isNewsletterDisclaimerCenterAligned:i.bool,isPaddingRequired:i.bool,lede:i.object,navigation:i.shape({subchannelLinks:i.arrayOf(i.object),hasChannelNavigation:i.bool}).isRequired,newsletter:i.object,shouldCenterBundleBodyContent:i.bool,shouldHideAds:i.bool,shouldHidePadding:i.bool,shouldHidePaddingBottom:i.bool,shouldHideSidePadding:i.bool,shouldOverrideColorToken:i.bool,shouldShowChannelFilter:i.bool,shouldShowFooterAdPadding:i.bool,shouldUseBundleHeader:i.bool,shouldUseSectionTitle:i.bool,showBundleBody:i.bool,showSearchFilter:i.bool,showSubChannelHed:i.bool,spacingAboveAd:i.number,tickerMarginTopType:i.oneOf(["small","none","large"])},F.displayName="HomePage",e.exports=d(F,{keysToPluck:["bundle","channelFilter","channelItems","channelItemsTotal","featureFlags","navigation","newsletter","hasTopStory"]})},32933:(e,t,o)=>{const{asConfiguredComponent:a}=o(12892),i=o(55853);e.exports=a(i,"HomePage")},20574:(e,t,o)=>{const a=o(96540),i=o(5556),{useIntl:r}=o(3442),{connector:n}=o(57744),l=o(8193),s=o(16339),d=o(30154),{MagazineBundlePageWrapper:m,ButtonContainer:c,MultiPackageGrid:u,MultiPackageGridWithoutSideRail:p}=o(67133),{trackComponent:g}=o(92716),h=o(86659),y=o(73730),{PaymentGateway:b}=o(92807),f=o(19607),C=o(28433),S=o(87887).A,$=e=>{a.useEffect((()=>{g("MagazineBundlePage")}),[]);const{attributes:t,bundle:{containers:o=[],bundleTitle:i,dangerousBundleDek:n,bundleBody:$,relatedBundles:w={}},shouldHideSideRail:k,className:v}=e,{prevBundle:T,nextBundle:x}=w,I=T?.uri||x?.uri,{formatMessage:B}=r(),[E,...D]=o,H="verso-ticker"===E?.template,N=H?[{},...D]:o;return a.createElement(m,{...t,className:v},a.createElement(d,{dangerousDek:i,hed:B(S.magazineHeading),subHed:n}),$&&a.createElement(s,{body:$}),I&&a.createElement(c,{"data-testid":"nav_button_container"},a.createElement(y,{inputKind:"link",btnStyle:T?.uri?"filled":"text",label:B(S.previousButton),href:T?.uri&&`/${T?.uri}`,isLinkDisabled:!T?.uri}),a.createElement(y,{inputKind:"link",btnStyle:x?.uri?"filled":"text",label:B(S.nextButton),href:x?.uri&&`/${x?.uri}`,isLinkDisabled:!x?.uri})),H&&a.createElement(l,{containers:[E],bundleProps:e}),k?a.createElement(p,{as:h.ContentWithAdRail},a.createElement(l,{containers:N,bundleProps:e})):a.createElement(u,{as:h.ContentWithAdRail},a.createElement(l,{containers:N,bundleProps:e}),a.createElement(C,null,a.createElement("aside",null,a.createElement(b,{group:"ads"},a.createElement(f,{position:"rail",shouldHoldSpace:!0}))))),a.createElement(b,{group:"ads"},a.createElement(f,{position:"footer",shouldHoldSpace:!0})))};$.propTypes={attributes:i.object,bundle:i.object,className:i.string,featureFlags:i.object,shouldHideSideRail:i.bool},$.defaultProps={shouldHideSideRail:!1},e.exports=n($,{keysToPluck:["bundle","featureFlags"]})},20403:(e,t,o)=>{const{asConfiguredComponent:a}=o(12892),i=o(20574);e.exports=a(i,"MagazineBundlePage")},67133:(e,t,o)=>{const{default:a,css:i}=o(75999),r=o(30543),{BodyWrapper:n}=o(29912),{AssetEmbedWrapper:l}=o(41108),{SummaryListWrapper:s}=o(63637),{BREAKPOINTS:d}=o(96472),{getTypographyStyles:m,getColorStyles:c,calculateSpacing:u,minScreen:p,maxScreen:g}=o(26865),{BundleHeaderDekText:h,BundleHeaderHed:y}=o(71750),{CaptionWrapper:b,CaptionText:f}=o(38860),{PromoBoxButtonPrimary:C}=o(75697),{maxThresholds:S}=o(99906),{PromoBoxWrapper:$}=o(89656),{SummaryRiverWrapper:w}=o(15641),{ResponsiveCartoonCTA:k,ResponsiveCartoonCredit:v}=o(77527),T=a(r).withConfig({displayName:"MagazineBundlePageWrapper"})`
  ${n} {
    ${l} {
      margin-bottom: ${u(1)};
      padding-top: ${u(2)};
      max-width: 380px;
    }

    & div {
      text-align: center;

      &:first-child {
        margin-top: 0;
        padding-top: 0;
      }
    }

    a,
    a:not(.button) {
      &:link,
      &:visited {
        text-decoration: none;
      }

      &:hover {
        text-decoration: underline;
        text-underline-offset: 3px;
      }
    }

    a {
      display: inline-block;
    }
  }
  ${s} {
    .summary-item--layout-placement-side-by-side {
      .summary-item__hed {
        @media (min-width: ${d.md}) {
          ${m("typography.definitions.discovery.hed-core-primary")}
        }
      }
    }
  }

  ${s},${w} {
    --grid-margin: 0;
  }

  ${b} {
    ${m("typography.definitions.foundation.link-primary")};
    margin-top: 0;
    padding: ${u(2)} 0;
    text-align: center;

    > span {
      ${c("color","colors.interactive.base.black")};
      text-decoration: none;
    }
    ${f} {
      margin-right: 0;
    }
  }

  ${k} {
    margin-top: ${u(3)};
  }

  ${v} {
    margin-bottom: 0;
  }

  ${h} {
    ${m("typography.definitions.discovery.subhed-section-collection")};
  }

  ${y} {
    margin: ${u(5)} 0;
  }

  ${C} {
    ${c("color","colors.interactive.base.black")};
  }

  ${$} {
    ${g(`${S.lg}px`)} {
      --grid-margin: 0;
    }

    a:hover {
      text-decoration: underline;
      text-underline-offset: 3px;
    }
  }
`,x=a.div.withConfig({displayName:"ButtonContainer"})`
  display: flex;
  justify-content: center;
  gap: ${u(1)};

  a {
    &[aria-disabled='true'] {
      ${({theme:e})=>i`
    cursor: default;
    pointer-events: none;

    ${c(e,"background","colors.interactive.base.light")};
    ${c(e,"border-color","colors.interactive.base.light")};
    ${c(e,"color","colors.interactive.base.white")};
  `}
    }
    min-width: ${u(10)};
    ${p(d.md)} {
      min-width: ${u(20)};
    }
  }
`,I=a.div.withConfig({displayName:"MultiPackageGrid"})`
  ${p(d.lg)} {
    & > .grid-layout__content {
      grid-column: span 7;
    }
  }
`,B=a.div.withConfig({displayName:"MultiPackageGrid"})`
  ${p(d.lg)} {
    & > .grid-layout__content {
      grid-column: span 12;
    }
  }
`;e.exports={ButtonContainer:x,MultiPackageGrid:I,MagazineBundlePageWrapper:T,MultiPackageGridWithoutSideRail:B}},87887:(e,t,o)=>{const a=o(3442);t.A=(0,a.defineMessages)({magazineHeading:{id:"MagazineBundlePage.magazineHeading",defaultMessage:"The Magazine",description:"Heading for magazine bundle page",isConfigurable:!0},nextButton:{id:"MagazineBundlePage.nextButton",defaultMessage:"Next",description:"Text for next button in magazine bundle page",isConfigurable:!0},previousButton:{id:"MagazineBundlePage.previousButton",defaultMessage:"Previous",description:"Text for previous button in magazine bundle page",isConfigurable:!0}})},41398:(e,t,o)=>{const a=o(96540),i=o(5556),{connector:r}=o(57744),n=o(8193),l=o(16339),s=o(30154),d=o(71656),m=o(19607),{PaymentGateway:c}=o(92807),{PackageBundlePageWrapper:u,PackageBundlePageSubchannelNavigation:p}=o(56839),{trackComponent:g}=o(92716),h=e=>{a.useEffect((()=>{g("PackageBundlePage")}),[]);const{attributes:t,bundle:{containers:o,dangerousBundleDek:i,directoryCategories:r,bundleTitle:h,lede:y,bundleBody:b,isDirectoryBundle:f,hideDirectoryAd:C},navigation:{hasChannelNavigation:S,subchannelLinks:$},className:w}=e;return a.createElement(u,{...t,additionalNavigation:S?a.createElement(d,null):null,className:w,hasBaseAds:!0},a.createElement(s,{dangerousDek:i,hed:h,lede:y,isDirectoryBundle:f,directoryCategories:r}),$?.length>0&&a.createElement(p,{links:$,hasBorders:!0,isCentered:!0,isSlim:!0}),f&&!C&&a.createElement(c,{group:"ads"},a.createElement(m,{position:"mid-content",shouldHoldSpace:!0,shouldDisplayLabel:!0})),b&&a.createElement(l,{body:b}),a.createElement(n,{containers:o,bundleProps:e,hasStickyLinkBanner:!0}),a.createElement(c,{group:"ads"},a.createElement(m,{position:"footer",shouldHoldSpace:!0})))};h.propTypes={attributes:i.object,bundle:i.object,className:i.string,featureFlags:i.object,navigation:i.shape({hasChannelNavigation:i.bool,subchannelLinks:i.arrayOf(i.object)})},e.exports=r(h,{keysToPluck:["bundle","featureFlags","newsletter","navigation"]})},86149:(e,t,o)=>{e.exports=o(41398)},56839:(e,t,o)=>{const a=o(75999).default,{BREAKPOINTS:i}=o(96472),{calculateSpacing:r,minScreen:n}=o(26865),{SummaryCollectionGridSectionTitle:l}=o(4534),s=o(30543),d=o(56167),{getPattern:m}=o(30),{RubricLink:c}=o(6613),{maxThresholds:u}=o(99906),{NewsletterSubscribeFormWrapper:p}=o(69817),g=a(s).withConfig({displayName:"PackageBundlePageWrapper"})`
  ${l} {
    margin-top: ${r(2)};
  }

  ${n(i.md)} {
    ${l} {
      margin-top: 0;
    }
  }
  ${({theme:e})=>m(e,"page-background")}

  ${p} {
    grid-column: -1 / 1;
    margin-top: ${r(5)};
    margin-bottom: ${r(5)};

    ${n(i.lg)} {
      grid-column: 3 / span 8;
    }
  }

  .package-bundle-page__collection-grid-item {
    @media (max-width: ${u.md}px) {
      .summary-item__image-link {
        margin-bottom: auto;
      }
    }

    .summary-item__content {
      @media (max-width: ${u.md}px) {
        margin-bottom: auto;
        line-height: 0;

        .summary-item__dek {
          display: none;
        }
      }

      ${n(i.md)} {
        .summary-item__rubric {
          padding-top: ${r(2)};
        }
      }

      ${c} {
        &:link,
        &:visited {
          text-decoration: none;
        }

        &:active,
        &:focus,
        &:hover {
          text-decoration: underline;
        }
      }

      .summary-item__hed {
        margin-bottom: 0;
      }

      .summary-item__byline-date-icon {
        margin-top: ${r(1)};
      }
    }
  }
`,h=a(d).withConfig({displayName:"PackageBundlePageSubchannelNavigation"})`
  margin-bottom: ${r(2)};

  li {
    margin-bottom: 0;
  }
`;e.exports={PackageBundlePageWrapper:g,PackageBundlePageSubchannelNavigation:h}},2790:(e,t,o)=>{const a=o(96540),{useIntl:i}=o(3442),r=o(5556),{default:n}=o(1165),{connector:l}=o(57744),s=o(19607),{PaymentGateway:d}=o(92807),m=o(66657),{trackComponent:c}=o(92716),u=o(8193),p=o(39416),g=o(57885),h=o(51009),{processLinks:y,processSidebarHeadings:b}=o(74804),f=o(40133).A,{PodcastDetailPageWrapper:C,PodcastDetailBodyWrapperGrid:S,PodcastDetailChannelBody:$,PodcastRecircContextualHeader:w,PodcastDetailPageRecircItem:k,PodcastDetailPageGrid:v,PodcastDetailPageRecircWrapper:T,DekWrapper:x,PodcastDetailContentHeader:I,DekClamp:B,Dek:E}=o(52643),D=new n({a:y,h2:b,"inline-embed":h,blockquote:({props:e})=>({type:g,props:e})}),H=e=>{a.useEffect((()=>{c("PodcastDetailedPage")}),[]);const{formatMessage:t}=i(),{attributes:o,bundle:{id:r,bundleBody:n,dangerousBundleDek:l,bundleTitle:g,containers:h,bundleRubric:y,lede:b,paginatedPage:H,podcastPagePrimaryCta:N,podcastPagePrimaryCtaLabel:P,podcastContentHeaderTheme:M},fullPageTheme:L="standard",contentHeaderVariation:F,spacingAboveAd:A}=e;let R,_,V={};h.forEach((e=>{"verso-features"===e.template?_=e:"verso-river"===e.template?R=e:"verso-podcast-recirc"===e.template&&(V=e)}));const W=V.items&&V.items.length?V.items[0]:"",O=p[F]||p,U=a.createElement(E,{dangerouslySetInnerHTML:{__html:l}});return a.createElement(C,{...o,fullPageTheme:L,hasBaseAds:!0,hasFooterAd:!1,podcastContentHeaderTheme:M},1===H&&a.createElement(a.Fragment,null,a.createElement(I,{as:O,lede:b,rubric:y,dangerousHed:g,podcastPagePrimaryCta:N,podcastPagePrimaryCtaLabel:P,externalLinks:_?.items,theme:M,publishDate:""}),a.createElement(x,null,a.createElement(B,{lines:4,isCollapsible:!0,breakpoint:"xxxl"},U)),n&&a.createElement(S,{key:`podcast-detail${r}`},a.createElement($,{className:"body__container article__body"},D.convert([...n]))),a.createElement(d,{group:"ads"},a.createElement(m,{bottomSpacing:7,topSpacing:A},a.createElement(s,{position:"mid-content",shouldDisplayLabel:!0,shouldHoldSpace:!0}))),W&&a.createElement(v,null,a.createElement(T,null,a.createElement(w,null,t(f.contextualHeader)),a.createElement(k,{dangerousDek:W.dangerousDek,dangerousHed:W.dangerousHed,rubric:W.rubric,image:W.image,hasBorder:!1,url:W.url,contextualHeader:t(f.contextualHeader)})))),R&&R.items.length>0&&a.createElement(a.Fragment,null,a.createElement(v,null,a.createElement(u,{containers:[R],bundleProps:e,hasVersoFeaturesReducedMargin:!1,hasReducedMargin:!1}))),a.createElement(d,{group:"ads"},a.createElement(m,{bottomSpacing:7,topSpacing:7},a.createElement(s,{position:"footer",shouldHoldSpace:!0}))))};H.propTypes={attributes:r.object,bundle:r.shape({id:r.string,bundleBody:r.array,bundleTitle:r.string,bundleRubric:r.object,containers:r.arrayOf(r.object),dangerousBundleDek:r.string,lede:r.object,paginatedPage:r.number,podcastPagePrimaryCta:r.string,podcastPagePrimaryCtaLabel:r.string,podcastContentHeaderTheme:r.string}).isRequired,contentHeaderVariation:r.string,fullPageTheme:r.oneOf(["standard","inverted"]),spacingAboveAd:r.number,theme:r.string},H.defaultProps={contentHeaderVariation:"PodcastContentHeader",theme:"standard"},e.exports=l(H,{keysToPluck:["bundle","featureFlags"]})},60057:(e,t,o)=>{const{asConfiguredComponent:a}=o(12892),i=o(2790);e.exports=a(i,"PodcastDetailedPage")},52643:(e,t,o)=>{const{default:a,css:i}=o(75999),{calculateSpacing:r,minScreen:n,maxScreen:l,getColorToken:s,getTypographyStyles:d}=o(26865),m=o(22652),{getPattern:c}=o(30),{BREAKPOINTS:u}=o(96472),{BasePageMainContent:p}=o(4081),g=o(48286),h=o(30543),{BaseText:y}=o(18730),{maxThresholds:b}=o(99906),f=o(84311),C=o(74992),{SummaryListWrapper:S}=o(63637),{SummaryRiverSection:$,SummaryRiverTitleWrapper:w}=o(15641),{SummaryItemHedLink:k,SummaryItemAssetContainer:v,SummaryItemContent:T,SummaryItemContextualHeader:x,SummaryItemRubric:I}=o(68116),{SummaryItemImageLink:B}=o(14207),{SummaryItemCTAPodcastWrapper:E}=o(30854),{SummaryItemHedBase:D}=o(36211),{universalGridCore:H}=o(89085),{applyGridSpacing:N}=o(1123),P=o(86659),{GridItem:M}=o(40653),{ContentHeaderAccreditation:L}=o(80607),{PodcastContentHeaderDivider:F}=o(88317),{RubricName:A}=o(6613),R=a(m).withConfig({displayName:"PodcastDetailChannelBody"})`
  grid-column: 1/-1;
  margin-bottom: 1rem;

  ${n(u.md)} {
    grid-column: 3 / span 8;
  }
`,_=a("div").withConfig({displayName:"PodcastDetailContentHeader"})``,V=a("div").withConfig({displayName:"PodcastDetailBodyWrapperGrid"})`
  ${H()}
  ${N("padding")}
    padding-bottom: ${r(2)};
`,W=a("div").withConfig({displayName:"DekWrapper"})`
  ${H()}
  ${N("padding")}
  padding-top:${r(5)};

  > * {
    grid-column: 1 / -1;
    margin-top: ${r(2)};
    margin-bottom: ${r(2)};
  }

  a,
  a:not(.button):link {
    color: ${s("colors.consumption.body.standard.link")};
  }

  a:not(.button):hover {
    color: ${s("colors.consumption.lead.standard.link-hover")};
  }
`,O=a(g).withConfig({displayName:"DekClamp"})`
  ${({breakpoint:e})=>e&&i`
      ${n(u[e])} {
        button {
          display: none;
        }
      }
      @media (min-width: ${u.lg}) {
        grid-column: 3 / span 8;
      }
      text-align: center;
      ${l(`${b.md}px`)} {
        width: 100%;
      }
    `}
`,U=a("div").withConfig({displayName:"Dek"})``,G=a(h).withConfig({displayName:"PodcastDetailPageWrapper"})`
  ${({podcastContentHeaderTheme:e})=>"inverted"===e&&i`
      ${L} {
        padding-top: ${r(1.5)};
      }
      ${F} {
        display: none;
      }
    `}
  ${({theme:e})=>c(e,"main-background")}
  .ad__slot--hero .cns-ads-stage {
    ${({shouldHidePaddingBottom:e})=>!e&&"padding-bottom: 0;"}
  }
  ${p} {
    &::before {
      display: block;
      ${({shouldHidePadding:e})=>!e&&`height: ${r(1,"px")};`}
      content: '';
    }
  }

  .ad-container.ad-container-reduced-margin {
    .ad--mid-content {
      @media (min-width: ${u.md}) {
        margin-bottom: ${r(2)};
        padding: 0 0 0 0;
      }
    }
  }

  .ad-container {
    .ad--mid-content {
      @media (min-width: ${u.md}) {
        margin-bottom: ${r(2)};
        padding: 0 0 0 0;
      }
    }
  }

  .ad-container.ad-container-reduced-margin {
    .ad--mid-content-with-padding {
      @media (min-width: ${u.md}) {
        padding: 0 0 ${r(2)} 0;
      }
    }
  }

  .cns-ads-slot-type-footer {
    padding: 0;
  }
  ${({hasBackground:e,theme:t})=>e&&t&&c(t,"page-background")}
`,j=a("div").withConfig({displayName:"PodcastDetailPageRecircWrapper"})`
  --grid-margin: ${r(6)};
  padding-top: calc(1 * var(--grid-margin));
  padding-right: calc(1 * var(--grid-margin));
  padding-left: calc(1 * var(--grid-margin));

  ${E} {
    @media (max-width: calc(${u.md} - 1px)) {
      display: grid;
    }

    a {
      max-width: ${r(25)};
      @media (max-width: calc(${u.md} - 1px)) {
        grid-column: 3/5;
        max-width: ${r(22.5)};
      }
    }
  }

  ${v} {
    align-self: baseline;
    max-width: 100%;
    @media (max-width: calc(${u.md} - 1px)) {
      display: grid;
    }
  }

  ${B} {
    @media (max-width: calc(${u.md} - 1px)) {
      grid-column: 3/5;
      width: ${r(19.375)};
      height: ${r(19.375)};
    }
  }

  ${T} {
    padding: 0;
    @media (max-width: calc(${u.md} - 1px)) {
      text-align: center;
    }

    ${A} {
      color: ${s("colors.discovery.body.white.context-signature")};
      ${({theme:e})=>d(e,"typography.definitions.globalEditorial.context-primary")};
    }
  }
  ${x} {
    @media (max-width: calc(${u.md} - 1px)) {
      display: none;
    }
  }
  ${I} {
    @media (max-width: calc(${u.md} - 1px)) {
      margin-bottom: ${r(.5)};
      padding-top: ${r(2.5)};
      max-width: 100%;
    }
  }
`,z=a(C.PodcastRecirc).withConfig({displayName:"PodcastDetailPageRecircItem"})`
  ${k} {
    &::after {
      border-bottom: 0;
    }
  }
  > ${M} {
    grid-column: 1 / -1;
    @media (min-width: ${u.lg}) {
      grid-column: 3 / span 8;
    }
  }
`,q=a(f).withConfig({displayName:"PodcastDetailPageSummaryRiver"})`
  .grid {
    row-gap: 0.25rem;
  }
  ${n(u.lg)} {
    .grid {
      row-gap: 0.75rem;
    }
    ${$}:first-child ${S}::before {
      grid-column: 1/-5;
    }
    && ${S} {
      .grid-layout__content {
        grid-column: 1/-4;
      }
    }
    ${S} {
      grid-template-columns: repeat(12, 1fr);

      .summary-item--layout-placement-side-by-side-desktop-only {
        grid-template-columns: repeat(9, 1fr);

        .summary-item__content {
          grid-column: 4/-1;
        }

        .summary-item__asset-container {
          grid-column: 1/-7;
          align-self: baseline;
        }
      }
    }
    ${k} {
      ${D} {
        ${({theme:e})=>d(e,"typography.definitions.discovery.hed-core-primary")};
      }
    }
    ${w} {
      ${N("padding")};
      margin-bottom: 0;
      padding: ${r(8)} ${r(6)}
        ${r(8)} ${r(6)};
    }
  }
`,K=a(P.NoMargins).withConfig({displayName:"PodcastDetailPageGrid"})`
  > ${M} {
    grid-column: 1 / -1;
    @media (min-width: ${u.lg}) {
      grid-column: 3 / span 8;
    }
    @media (max-width: ${u.lg}) {
      margin-top: ${r(4)};
    }
  }
`,J=a(y).withConfig({displayName:"PodcastRecircContextualHeader"})`
  padding-bottom: ${r(2.5)};
  text-align: center;
  @media (min-width: ${u.md}) {
    display: none;
  }
`;J.defaultProps={as:"div",colorToken:"colors.discovery.body.white.description",typeIdentity:"typography.definitions.globalEditorial.context-primary"},e.exports={PodcastDetailPageWrapper:G,PodcastDetailBodyWrapperGrid:V,PodcastDetailChannelBody:R,PodcastDetailContentHeader:_,PodcastRecircContextualHeader:J,PodcastDetailPageRecircWrapper:j,PodcastDetailPageSummaryRiver:q,PodcastDetailPageRecircItem:z,PodcastDetailPageGrid:K,DekWrapper:W,Dek:U,DekClamp:O}},53799:(e,t,o)=>{const a=o(75999).default,{calculateSpacing:i,getColorToken:r,getTypographyStyles:n,minScreen:l,minMaxScreen:s}=o(26865),d=o(95291),m=o(86659),{BREAKPOINTS:c}=o(96472),{asConfiguredComponent:u}=o(12892),{Disclaimer:p}=o(74307),g=a.section.withConfig({displayName:"Wrapper"})`
  ${({hasPadding:e})=>e?`padding: ${i(4)} 0 ${i(4)};`:""}
`,h=a.section.withConfig({displayName:"ItemsInfo"})`
  ${({theme:e})=>n(e,"typography.definitions.globalEditorial.tags")};

  display: flex;
  justify-content: center;
  padding: ${i(1)};
`,y=a(m.EvenFour).withConfig({displayName:"AutomatedPLPGrid"})`
  &.grid-even.grid-items-4 {
    ${l(c.md)} {
      grid-template-columns: repeat(4, 1fr);
    }
  }

  &.grid-even {
    padding-right: ${i(4)};
    padding-left: ${i(4)};
    ${s(0,c.md)} {
      padding-right: ${i(3)};
      padding-left: ${i(3)};
    }
  }

  &.grid {
    row-gap: ${i(6)};
  }
`,b=a(d).withConfig({displayName:"ProductsShopHeader"})`
  color: ${({theme:e})=>r(e,"colors.discovery.body.white.heading")};

  ${({theme:e})=>n(e,"typography.definitions.discovery.page-hed-section")}
`,f=a.div.withConfig({displayName:"PaginationModalWrapper"})`
  display: flex;
  justify-content: center;
  padding-top: ${i(8)};
`,C=a(u(p.TextCenterNoTopRule,"Disclaimer")).withConfig({displayName:"ProductShopPageDisclaimer"})`
  p {
    ${n("typography.definitions.globalEditorial.context-secondary")};
  }
`;e.exports={Wrapper:g,ItemsInfo:h,ProductsShopHeader:b,AutomatedPLPGrid:y,PaginationModalWrapper:f,ProductShopPageDisclaimer:C}},906:(e,t,o)=>{const a=o(96540),i=o(5556),{connector:r}=o(57744),n=o(8193),l=o(19607),{PaymentGateway:s}=o(92807),{UniversalBundlePageWrapper:d}=o(33284),{componentsMapper:m}=o(21090),{trackComponent:c}=o(92716),u=e=>{a.useEffect((()=>{c("UniversalBundlePage")}),[]);const{attributes:t,bundle:o,bundle:{containers:i},navigation:r,className:u,universalLayout:p,componentConfig:g}=e,h=(m[p]||m.default).header,y=g?.BundleHeader?.settings?.isInverted||!1;return a.createElement(d,{...t,className:u,hasBaseAds:!0},(b=h)&&"function"==typeof b&&a.createElement(h,{bundle:o,navigation:r,isInverted:y}),a.createElement(n,{containers:i,bundleProps:e,hasStickyLinkBanner:!0}),a.createElement(s,{group:"ads"},a.createElement(l,{position:"footer",shouldHoldSpace:!0})));var b};u.propTypes={attributes:i.object,bundle:i.object,className:i.string,componentConfig:i.object,featureFlags:i.object,navigation:i.shape({subchannelLinks:i.arrayOf(i.object)}),universalLayout:i.string},u.defaultProps={universalLayout:"default"},e.exports=r(u,{keysToPluck:["bundle","featureFlags","newsletter","navigation","universalLayout","componentConfig"]})},21090:function(e,t,o){var a=this&&this.__importDefault||function(e){return e&&e.__esModule?e:{default:e}};Object.defineProperty(t,"__esModule",{value:!0}),t.componentsMapper=void 0;const i=a(o(86559)),r=o(37867);t.componentsMapper={default:{header:i.default},"tentpole-events":{header:r}}},25536:(e,t,o)=>{const{asConfiguredComponent:a}=o(12892),i=o(906);e.exports=a(i,"UniversalBundlePage")},33284:(e,t,o)=>{const a=o(75999).default,i=o(30543),{MultiPackageContainer:r}=o(89656),{getPattern:n}=o(30),{createMultipackageContainerStyles:l}=o(89085),s=a(i).withConfig({displayName:"UniversalBundlePageWrapper"})`
  ${({theme:e})=>n(e,"page-background")};
  ${l(r)}
`;e.exports={UniversalBundlePageWrapper:s}},37867:(e,t,o)=>{const a=o(5556),i=o(96540),r=o(16339),{HomePageDisclaimerWrapper:n,HomePageDisclaimer:l}=o(94631),{trackComponent:s}=o(92716),{TentpoleHeaderHed:d,TentpoleHeaderGrid:m,TentpoleHeaderGridCol:c,TentpoleHeaderSection:u,TentpoleHeaderDekText:p,TentpoleHeaderWrapper:g}=o(3509),h=e=>{const{bundle:{bundleBody:t,dangerousBundleDek:o,bundleTitle:a,showDisclaimer:h,hasDefaultAffiliateDisclaimer:y,hideAffiliateDisclaimer:b,lede:f},isInverted:C}=e;return i.useEffect((()=>{s("TentpoleHeader")}),[]),i.createElement(g,null,f&&i.createElement(u,{lede:f,captionWidth:"fullbleed",hideLedeCaption:!0}),i.createElement(m,{isInverted:C},i.createElement(c,null,a&&i.createElement(d,{dangerouslySetInnerHTML:{__html:a},isInverted:C}),o&&i.createElement(p,{dangerouslySetInnerHTML:{__html:o},isInverted:C}),y&&!b&&h&&i.createElement(n,null,i.createElement(l,null)))),t&&i.createElement(r,{body:t}))};h.propTypes={bundle:a.object,isInverted:a.bool},h.defaultProps={isInverted:!1},h.displayName="TentpoleHeader",e.exports=h},3509:(e,t,o)=>{const{default:a}=o(75999),{calculateSpacing:i,minScreen:r,getColorToken:n}=o(26865),{BREAKPOINTS:l}=o(96472),{applyGridSpacing:s,cssVariablesGrid:d}=o(1123),{BaseText:m}=o(76955),c=o(92027),u=a.div.withConfig({displayName:"TentpoleHeaderWrapper"})`
  margin-bottom: ${i(4)};
`,p=a.header.withConfig({displayName:"TentpoleHeaderGrid"})`
  ${d()}

  display: grid;
  grid-column: 1;
  grid-row: 1;
  grid-template-columns: repeat(4, 1fr);
  ${r(l.lg)} {
    grid-template-columns: repeat(12, 1fr);
  }
  column-gap: var(--grid-gap);
  z-index: 1;
  width: 100%;
  row-gap: var(--grid-gap);
  ${s("padding")};

  ${({isInverted:e,theme:t})=>e&&`\n      background: ${n(t,"colors.consumption.lead.inverted.background")};\n    `}
`,g=a.div.withConfig({displayName:"TentpoleHeaderGridCol"})`
  grid-column: 1 / -1;
  text-align: center;
  ${r(l.lg)} {
    grid-column: 4 / -4;
  }
`,h=a(c).withConfig({displayName:"TentpoleHeaderSection"})``,y=a(m).withConfig({displayName:"TentpoleHeaderHed"})`
  margin-top: ${i(4)};
  margin-bottom: ${i(4)};

  ${({isInverted:e,theme:t})=>e&&`\n      color: ${n(t,"colors.consumption.lead.inverted.heading")} !important;\n    `}
`;y.defaultProps={as:"h1",colorToken:"colors.consumption.body.standard.body",typeIdentity:"typography.definitions.discovery.page-hed-section"};const b=a(m).withConfig({displayName:"TentpoleHeaderDekText"})`
  margin-bottom: ${i(1)};
  ${({isInverted:e,theme:t})=>e&&`\n      color: ${n(t,"colors.consumption.lead.inverted.heading")};\n      margin-bottom: ${i(4)};\n    `}
`;b.defaultProps={colorToken:"colors.consumption.body.standard.body",typeIdentity:"typography.definitions.discovery.description-page"},e.exports={TentpoleHeaderWrapper:u,TentpoleHeaderHed:y,TentpoleHeaderGrid:p,TentpoleHeaderGridCol:g,TentpoleHeaderSection:h,TentpoleHeaderDekText:b}},67506:(e,t,o)=>{Object.defineProperty(t,"__esModule",{value:!0}),t.isValidCategory=t.checkFilterApplied=t.flatCategoryList=t.checkAndMapFilterParamValue=t.mapTypeCategoryAndValue=t.convertStringAsSlug=t.queryParamsForPagination=t.convertQueryParamToApiParam=t.extractCommerceProductKeyfromIdentifier=t.isCommerceProduct=void 0;const a=["Type"],i=["type","color","brand"],r=["type","color","brand","sort"],{parseQueryParams:n}=o(12311);t.isCommerceProduct=e=>!(!e.metadata||"contentreference"!==e.metadata.contentType||"commerce-tools"!==e.provider),t.extractCommerceProductKeyfromIdentifier=e=>{const[t,...o]=e.identifier.split(":");return o.join(":")},t.convertQueryParamToApiParam=e=>{if(!e)return"";const t=e.split("&"),o=[];return t.forEach((e=>{const[t,a]=e.split("=");if(i.includes(t)){const e=decodeURIComponent(a),i=e.replace(/ /g,"+").split("+");("type"!==t||"type"===t&&"PIM PLP"!==e)&&o.push(`${t}::${i.join()}`)}})),o.join("|")},t.queryParamsForPagination=e=>{if(!e)return"";const t=e.replace("?","").split("&"),o=[];let a="",r="";return t.forEach((e=>{const[t,n]=e.split("=");if(i.includes(t)){const e=decodeURIComponent(n).replace(/ /g,"+");o.push(`${t}=${e}`)}else"sort"===t?a=decodeURIComponent(n):"page"===t&&(r=n)})),{queryString:o.join("&"),sort:a,page:r}},t.convertStringAsSlug=e=>e.toLowerCase().replace(/[^\w ]+/g,"").replace(/ +/g,"-"),t.mapTypeCategoryAndValue=({key:e,value:o},a)=>{const i=a.find((t=>t.label.toLowerCase()===e.toLowerCase())),r=i&&i.children.filter((e=>o.includes((0,t.convertStringAsSlug)(e.label)))).map((e=>e.value));return{key:i?.value||e,value:r}},t.checkAndMapFilterParamValue=(e,o,r="")=>{const n=e.replace("?","").split("&"),l=[];return n.forEach((e=>{const[n,s]=e.split("="),d=(s?decodeURIComponent(s).replace(/ /g,"+"):"").split("+"),m=a.map((e=>e.toLowerCase()));if(d&&n&&m.includes(n.toLowerCase())){if("type"===r){const e=o.filter((e=>d.includes((0,t.convertStringAsSlug)(e.label)))).map((e=>e.value));e.length&&l.push(`categoryId::${e.join()}`)}}else n&&i.includes(n)&&l.push(`${n}::${d.join()}`)})),l.join("|")},t.flatCategoryList=e=>{let o=[];return e.map((e=>(e.children&&e.children.length&&(o=[...o,...e.children]),e))).concat(o.length?(0,t.flatCategoryList)(o):o)},t.checkFilterApplied=e=>{if(!e)return!1;const t=n(e);return r.find((e=>e in t))},t.isValidCategory=(e,t,o)=>!(t.key.startsWith("gpc-")||o&&o.id===e||t.id!==e)},37515:function(e,t,o){var a=this&&this.__importDefault||function(e){return e&&e.__esModule?e:{default:e}};Object.defineProperty(t,"__esModule",{value:!0});const i=a(o(26836));(0,a(o(41782)).default)(i.default)}},i={};function r(e){var t=i[e];if(void 0!==t)return t.exports;var o=i[e]={id:e,loaded:!1,exports:{}};return a[e].call(o.exports,o,o.exports,r),o.loaded=!0,o.exports}r.m=a,e=[],r.O=(t,o,a,i)=>{if(!o){var n=1/0;for(m=0;m<e.length;m++){for(var[o,a,i]=e[m],l=!0,s=0;s<o.length;s++)(!1&i||n>=i)&&Object.keys(r.O).every((e=>r.O[e](o[s])))?o.splice(s--,1):(l=!1,i<n&&(n=i));if(l){e.splice(m--,1);var d=a();void 0!==d&&(t=d)}}return t}i=i||0;for(var m=e.length;m>0&&e[m-1][2]>i;m--)e[m]=e[m-1];e[m]=[o,a,i]},r.n=e=>{var t=e&&e.__esModule?()=>e.default:()=>e;return r.d(t,{a:t}),t},o=Object.getPrototypeOf?e=>Object.getPrototypeOf(e):e=>e.__proto__,r.t=function(e,a){if(1&a&&(e=this(e)),8&a)return e;if("object"==typeof e&&e){if(4&a&&e.__esModule)return e;if(16&a&&"function"==typeof e.then)return e}var i=Object.create(null);r.r(i);var n={};t=t||[null,o({}),o([]),o(o)];for(var l=2&a&&e;"object"==typeof l&&!~t.indexOf(l);l=o(l))Object.getOwnPropertyNames(l).forEach((t=>n[t]=()=>e[t]));return n.default=()=>e,r.d(i,n),i},r.d=(e,t)=>{for(var o in t)r.o(t,o)&&!r.o(e,o)&&Object.defineProperty(e,o,{enumerable:!0,get:t[o]})},r.g=function(){if("object"==typeof globalThis)return globalThis;try{return this||new Function("return this")()}catch(e){if("object"==typeof window)return window}}(),r.o=(e,t)=>Object.prototype.hasOwnProperty.call(e,t),r.r=e=>{"undefined"!=typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(e,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(e,"__esModule",{value:!0})},r.nmd=e=>(e.paths=[],e.children||(e.children=[]),e),(()=>{var e={5025:0};r.O.j=t=>0===e[t];var t=(t,o)=>{var a,i,[n,l,s]=o,d=0;if(n.some((t=>0!==e[t]))){for(a in l)r.o(l,a)&&(r.m[a]=l[a]);if(s)var m=s(r)}for(t&&t(o);d<n.length;d++)i=n[d],r.o(e,i)&&e[i]&&e[i][0](),e[i]=0;return r.O(m)},o=globalThis.webpackChunkverso=globalThis.webpackChunkverso||[];o.forEach(t.bind(null,0)),o.push=t.bind(null,o.push.bind(o))})(),r.nc=void 0;var n=r.O(void 0,[6572,3215,2751,9975,9593,1630,2905,3998,1656,8961,1446,6549,4311,4695,1084,1804,5998,4057,220,8916,3757,154,9031,8613],(()=>r(37515)));n=r.O(n)})();