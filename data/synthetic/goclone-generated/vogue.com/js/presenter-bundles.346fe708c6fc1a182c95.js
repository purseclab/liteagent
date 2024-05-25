(()=>{var e,t,o,a={32715:(e,t,o)=>{const a=o(45697),i=o(67294),r=o(59215),{trackComponent:n}=o(40199),s=({dangerousDek:e,dangerousHed:t,items:o,dangerousCategoryTitle:a,shouldEnableBundleComponentAnalytics:s})=>{i.useEffect((()=>{n("BestStories")}),[]);const l=o.slice(0,3),d=o.slice(3,8);return i.createElement(r,{dangerousHed:t,dangerousDek:e,dangerousCategoryTitle:a,items:o,shouldEnableBundleComponentAnalytics:s,sumCollageFourItems:l,sumListItems:d})};s.propTypes={dangerousCategoryTitle:a.string,dangerousDek:a.string,dangerousHed:a.string,items:a.array,shouldEnableBundleComponentAnalytics:a.bool},s.defaultProps={dangerousCategoryTitle:"Most Recent",dangerousDek:"",dangerousHed:"Todays's Pick",items:[],shouldEnableBundleComponentAnalytics:!1},s.displayName="BestStories",e.exports=s},96306:(e,t,o)=>{const{asConfiguredComponent:a}=o(36380),i=o(32715);e.exports=a(i,"BestStories")},45856:(e,t,o)=>{const a=o(45697),i=o(67294),{Wrapper:r}=o(34240),{BundleBodyClamp:n,BundleBodyContainer:s}=o(34240),{trackComponent:l}=o(40199),d=({body:e,isCollapsible:t,numberOfLinesToClamp:o,shouldOverrideSpacing:a,shouldOverrideTypeToken:d})=>(i.useEffect((()=>{l("BundleBody")}),[]),i.createElement(r,null,t?i.createElement(n,{isCollapsible:t,lines:o,className:"body__container"},i.createElement(s,{body:e,className:"article__body",shouldOverrideTypeToken:d,shouldOverrideSpacing:a})):i.createElement(s,{body:e,className:"body__container article__body",shouldOverrideTypeToken:d,shouldOverrideSpacing:a})));d.defaultProps={isCollapsible:!1,numberOfLinesToClamp:2,shouldOverrideSpacing:!1,shouldOverrideTypeToken:!1},d.propTypes={body:a.array.isRequired,isCollapsible:a.bool,numberOfLinesToClamp:a.number,shouldOverrideSpacing:a.bool,shouldOverrideTypeToken:a.bool},d.displayName="BundleBody",e.exports=d},54617:(e,t,o)=>{const{asConfiguredComponent:a}=o(36380),i=o(45856);e.exports=a(i,"BundleBody")},70897:(e,t,o)=>{const a=o(94184),i=o(67294),r=o(45697),{injectIntl:n}=o(5917),{connect:s}=o(59800),l=o(87962),d=o(32168),{TEASER_VARIATIONS:m}=o(96014),{trackComponent:c}=o(40199),{Dek:u,Hed:p,Wrapper:g,Container:h,ContainerWithMargins:y,Content:b}=o(28765),f=e=>{const t=e?.toString().split("|")||[],o=Object.keys(m);return!!t.find((e=>o.includes(e)))},w=({dangerousDek:e,dangerousHed:t,functionalTags:o,hasBottomMargin:r,hasGridWithMargins:n,hasTopMargin:s,isSpecialTheme:m,items:w,shouldHaveTeaser:S,shouldUseBundleData:C,shouldHideCNEVideoDek:$})=>{i.useEffect((()=>{c("CNEVideo")}),[]);const k=!f(o);return w?.map(((c,w)=>{const{scriptUrl:v,hed:T,dek:x,animationClip:I,categories:B,isLive:E,title:_}=c||{},D=C&&e,H=(({hasGridWithMargins:e})=>{let t=h;return e&&(t=y),t})({hasGridWithMargins:n});return i.createElement(H,{key:w,className:a({"verso-bundle-cne-embed--grid-with-margins":n}),hasTeaser:f(o)},i.createElement(g,{hasBottomMargin:r,hasTopMargin:s,isSpecialTheme:m},t&&i.createElement(d,{dangerousHed:t,dangerousDek:e,hasDividerAbove:!0,hasDividerBelow:!0,textAlign:"center","data-testid":"section-title"}),v&&i.createElement(l,{animationClip:I,categories:B,isLive:E,scriptUrl:v,shouldHaveTeaser:S,title:_}),!$&&k&&(T||x||D)&&i.createElement(b,null,D?i.createElement(u,{dangerouslySetInnerHTML:{__html:e}}):i.createElement(i.Fragment,null,T&&i.createElement(p,{className:"hed"},T),x&&i.createElement(u,{className:"dek"},x)))))}))};w.propTypes={dangerousDek:r.string,dangerousHed:r.string,functionalTags:r.string,hasBottomMoargin:r.bool,hasGridWithMargins:r.bool,hasTopMoargin:r.bool,isSpecialTheme:r.bool,items:r.array,shouldHaveTeaser:r.bool,shouldHideCNEVideoDek:r.bool,shouldUseBundleData:r.bool},w.defaultProps={hasBottomMoargin:!1,hasGridWithMargins:!1,hasTopMoargin:!1,isSpecialTheme:!1,items:[],shouldHaveTeaser:!1,shouldHideCNEVideoDek:!1,shouldUseBundleData:!1},w.displayName="CNEVideo",e.exports=s((e=>{const{functionalTags:t}=e.coreDataLayer?.content||{};return{functionalTags:t}}))(n(w))},20589:(e,t,o)=>{e.exports=o(70897)},28765:(e,t,o)=>{const{default:a,css:i}=o(51117),{BREAKPOINTS:r}=o(85326),{applyGridSpacing:n,cssVariablesGrid:s}=o(62470),{calculateSpacing:l,getTypographyStyles:d,getColorStyles:m}=o(79720),{SectionTitleRoot:c,SectionTitleHed:u}=o(80577),p=a.div.withConfig({displayName:"Container"})`
  figure {
    max-width: 75%;
  }
`,g=a.div.withConfig({displayName:"ContainerWithMargins"})`
  ${s()}
  ${n("padding")}

  figure {
    max-width: 100%;
  }
  @media (min-width: ${r.xxl}) {
    margin: 0 auto;
    max-width: ${l(200)};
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
  margin: auto 25% ${l(4)};
  text-align: center;

  @media (max-width: ${r.md}) {
    margin: auto 0 ${l(4)};
  }
`,b=i`
  margin-top: 3.5rem;
`,f=i`
  margin-bottom: 3.5rem;
`,w=a.div.withConfig({displayName:"Wrapper"})`
  ${({hasTopMargin:e})=>e&&b}
  ${({hasBottomMargin:e})=>e&&f}

  figure {
    margin-bottom: ${l(6)};

    @media (max-width: ${r.md}) {
      margin-bottom: ${l(3)};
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
`;h.displayName="Dek",y.displayName="Hed",e.exports={Dek:h,Hed:y,Wrapper:w,Content:S,Container:p,ContainerWithMargins:g}},21383:(e,t,o)=>{const a=o(67294),i=o(45697),{useIntl:r}=o(5917),n=o(63396).Z,{AllFiction:s,AllFictionDesktop:l,AllFictionMobile:d,AllFictionFooter:m,AllFictionViewMore:c}=o(27555),u=o(86667),{Circle:p}=o(26895),g=(e,t,o=1)=>o*e>=t,h=({dangerousHed:e,hasBorderOnMobileAndTabletOnly:t,hasBorderOnMobileOnly:o,hasItemsRule:i,hideIssueDate:h,hideRubricItemSummary:y,sectionTitleVariation:b,shouldHideContributors:f,shouldHidePublishDate:w,mobileSummaryItemVariation:S,mobileSummaryItemVerticalAlign:C,items:$,paginatedContainerPosition:k,pageNumber:v,pageSize:T,totalResults:x,showViewMoreButton:I})=>{const B=r(),E=(e=>2===e.length?u.TwoColumns:e.length%4==0?u.FourColumns:u.ThreeColumns)($),[_,D]=a.useState($),[H,N]=a.useState(""),[P,M]=a.useState(!1),[F,L]=a.useState({currentPage:v,itemsCount:$.length,isLastPage:g(T,x,v)});if(a.useEffect((()=>{N(window.location.href.split(/[?#]/)[0])}),[]),x<2)return null;const{isLastPage:A,currentPage:R}=F,V={dangerousHed:e,hasBorderOnMobileAndTabletOnly:t,hasItemsRule:i,hideIssueDate:h,hideRubricItemSummary:y,sectionTitleVariation:b,shouldHideContributors:f,shouldHidePublishDate:w,hasBorderOnMobileOnly:o,items:_};return a.createElement(s,null,a.createElement(l,{as:E,...V}),a.createElement(d,{as:E,...V,summaryItemVariation:S,sideBySideVerticalAlign:C}),I&&!A&&a.createElement(m,null,a.createElement(c,{href:!P&&`${H}?page=${R+1}`,onClick:!P&&(e=>{e.preventDefault();const{currentPage:t}=F,o=t+1,a=`${window.location.href.split(/[?#]/)[0]}?page=${o}&container=${k}&format=json`;return M(!0),fetch(a).then((e=>e.json())).then((({bundle:e})=>{const{items:t,totalResults:a}=e.containers[0],i=_.concat(t);D(i),L({currentPage:o,itemsCount:i.length,isLastPage:g(T,a,o)}),M(!1)})).catch((e=>{M(!1),console.warn(e)}))}),title:B.formatMessage(n.viewMoreText)},B.formatMessage(n.viewMoreText),P&&a.createElement(p,{height:"20px",width:"20px",margin:"0"}))))};h.propTypes={dangerousHed:i.string.isRequired,hasBorderOnMobileAndTabletOnly:i.bool,hasBorderOnMobileOnly:i.bool,hasItemsRule:i.bool,hideIssueDate:i.bool,hideRubricItemSummary:i.bool,items:i.arrayOf(i.shape({categories:i.shape({tags:i.array}),dangerousDek:i.string,dangerousHed:i.string,image:i.object,url:i.string})).isRequired,mobileSummaryItemVariation:i.string,mobileSummaryItemVerticalAlign:i.oneOf(["top","center"]),pageNumber:i.number,pageSize:i.number.isRequired,paginatedContainerPosition:i.number,sectionTitleVariation:i.string,shouldHideContributors:i.bool,shouldHidePublishDate:i.bool,showViewMoreButton:i.bool,totalResults:i.number.isRequired},h.defaultProps={hasBorderOnMobileAndTabletOnly:!0,hasBorderOnMobileOnly:!1,hasItemsRule:!1,hideIssueDate:!1,hideRubricItemSummary:!0,mobileSummaryItemVariation:"SideBySideDense",mobileSummaryItemVerticalAlign:"center",pageNumber:1,sectionTitleVariation:"LineAboveLineBelowTextCenter",showViewMoreButton:!1},e.exports=h},63386:(e,t,o)=>{const{asConfiguredComponent:a}=o(36380),{asThemedComponent:i}=o(3517),r=o(21383);e.exports=i(a(r,"ContributorAllFiction"))},27555:(e,t,o)=>{const{default:a}=o(51117),{calculateSpacing:i,getColorToken:r,minScreen:n,maxScreen:s,getTypographyStyles:l}=o(79720),{BREAKPOINTS:d}=o(85326),{maxThresholds:m}=o(28657),{SummaryItemContent:c,SummaryItemWrapper:u}=o(88269),{SectionTitleRoot:p}=o(80577),{SummaryCollectionGridSummaryItem:g,SummaryCollectionGridItems:h}=o(84105),y=a.div.withConfig({displayName:"AllFictionFooter"})`
  display: flex;
  justify-content: center;
  margin-top: ${i(4)};
`,b=a.a.withConfig({displayName:"AllFictionViewMore"})`
  ${l("typography.definitions.foundation.link-primary")}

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
`,f=a.div.withConfig({displayName:"AllFictionDesktop"})``,w=a.div.withConfig({displayName:"AllFictionMobile"})`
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
    ${s(`${m.lg}px`)} {
      display: none;
    }
  }

  ${w} {
    ${n(`${m.lg+1}px`)} {
      display: none;
    }
    ${s(`${m.lg}px`)} {
      display: block;
    }
  }

  ${g} {
    &:not(.summary-item--layout-placement-side-by-side-mobile-only) {
      .summary-item__hed {
        ${n(d.md)} {
          ${({theme:e})=>l(e,"typography.definitions.discovery.hed-core-secondary")};
        }
      }
    }
  }
`;e.exports={AllFiction:S,AllFictionDesktop:f,AllFictionMobile:w,AllFictionFooter:y,AllFictionViewMore:b}},63396:(e,t,o)=>{const a=o(5917);t.Z=(0,a.defineMessages)({viewMoreText:{id:"FeaturedContributorAllFiction.ViewMore",defaultMessage:"View more",description:"View more all fiction in featured contributor page"}})},18875:(e,t,o)=>{const a=o(67294),i=o(45697),{useIntl:r}=o(5917),n=o(86667),{ContributorCollection:s,ContributorCollectionDesktop:l,ContributorCollectionMobile:d,ContributorCollectionViewMore:m,ContributorCollectionFooter:c}=o(30227),u=o(32242).Z,{Circle:p}=o(26895),g=(e,t,o=1)=>o*e>=t,h=({dangerousHed:e,hasBorderOnMobileAndTabletOnly:t,hasBorderOnMobileOnly:o,hasItemsRule:i,hideAuthorByline:h,hideIssueDate:y,hideRuleFromMobile:b,items:f,sectionTitleVariation:w,shouldHideDangerousDekMobileOnly:S,shouldHidePublishDate:C,shouldShowAllContentWhenDense:$,showViewMoreButton:k,summaryItemVariationForMobile:v,paginatedContainerPosition:T,pageNumber:x,limit:I,totalResults:B})=>{const E=r(),_=(e=>2===e.length?n.TwoColumns:e.length%4==0?n.FourColumns:n.ThreeColumns)(f),[D,H]=a.useState(f),[N,P]=a.useState(""),[M,F]=a.useState(!1),[L,A]=a.useState({currentPage:x,isLastPage:g(I,B,x)});a.useEffect((()=>{P(window.location.href.split(/[?#]/)[0])}),[]);const{isLastPage:R,currentPage:V}=L;return a.createElement(s,null,a.createElement(l,{as:_,dangerousHed:e,hasBorderOnMobileAndTabletOnly:t,hasBorderOnMobileOnly:o,hasItemsRule:i,hideAuthorByline:h,hideIssueDate:y,items:D,sectionTitleVariation:w,shouldHidePublishDate:C}),a.createElement(d,{as:_,dangerousHed:e,hasBorderOnMobileAndTabletOnly:t,hasBorderOnMobileOnly:o,hasItemsRule:i,hideAuthorByline:h,hideIssueDate:y,hideRuleFromMobile:b,items:D,sectionTitleVariation:w,shouldHideDangerousDekMobileOnly:S,shouldHidePublishDate:C,shouldShowAllContentWhenDense:$,summaryItemVariation:v}),k&&!R&&a.createElement(c,null,a.createElement(m,{href:!M&&`${N}?page=${V+1}`,onClick:!M&&(e=>{e.preventDefault();const{currentPage:t}=L,o=t+1,a=`${window.location.href.split(/[?#]/)[0]}?page=${o}&container=${T}&format=json`;return F(!0),fetch(a).then((e=>e.json())).then((({bundle:e})=>{const{items:t,totalResults:o}=e.containers[0];return H(D.concat(t)),o})).then((e=>{A({currentPage:o,isLastPage:g(I,e,o)}),F(!1)})).catch((e=>{F(!1),console.warn(e)}))}),title:E.formatMessage(u.viewMoreText)},E.formatMessage(u.viewMoreText),M&&a.createElement(p,{height:"20px",width:"20px",margin:"0"}))))};h.propTypes={dangerousHed:i.string.isRequired,hasBorderOnMobileAndTabletOnly:i.bool,hasBorderOnMobileOnly:i.bool,hasItemsRule:i.bool,hideAuthorByline:i.bool,hideIssueDate:i.bool,hideRuleFromMobile:i.bool,items:i.arrayOf(i.shape({categories:i.shape({tags:i.array}),dangerousDek:i.string,dangerousHed:i.string,image:i.object,url:i.string})).isRequired,limit:i.number.isRequired,pageNumber:i.number,paginatedContainerPosition:i.number,sectionTitleVariation:i.string,shouldHideDangerousDekMobileOnly:i.bool,shouldHidePublishDate:i.bool,shouldShowAllContentWhenDense:i.bool,showViewMoreButton:i.bool,summaryItemVariationForMobile:i.string,totalResults:i.number.isRequired},h.defaultProps={hasBorderOnMobileOnly:!1,hasItemsRule:!1,hideAuthorByline:!1,hideIssueDate:!1,pageNumber:1,sectionTitleVariation:"LineAboveLineBelowTextCenter",summaryItemVariationForMobile:"SideBySideDense"},e.exports=h},60486:(e,t,o)=>{const{asConfiguredComponent:a}=o(36380),{asThemedComponent:i}=o(3517),r=o(18875);e.exports=i(a(r,"ContributorCollectionItems"))},30227:(e,t,o)=>{const{default:a}=o(51117),{maxScreen:i,minScreen:r,calculateSpacing:n,getColorToken:s,getTypographyStyles:l}=o(79720),{BREAKPOINTS:d}=o(85326),{maxThresholds:m}=o(28657),{SectionTitleRoot:c}=o(80577),{SummaryCollectionGridSummaryItem:u,SummaryCollectionGridItems:p}=o(84105),{SummaryItemAssetContainer:g,SummaryItemWrapper:h}=o(88269),{SummaryItemBaseByline:y}=o(44621),b=a.div.withConfig({displayName:"ContributorContributorCollectionDesktop"})`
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
`,w=a.div.withConfig({displayName:"ContributorCollectionFooter"})`
  display: flex;
  justify-content: center;
  margin-top: ${n(2)};
  padding-bottom: ${n(8)};
`,S=a.a.withConfig({displayName:"ContributorCollectionViewMore"})`
  ${l("typography.definitions.foundation.link-primary")}
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid ${s("colors.discovery.body.white.accent")};
  min-width: ${n(20)};
  height: ${n(6)};
  text-decoration: none;
  ${({theme:e})=>e&&`\n        background: ${s(e,"colors.discovery.lead.secondary.background")};\n        color: ${s(e,"colors.interactive.base.black")};\n    `}
  :hover {
    ${({theme:e})=>e&&`\n        background: ${s(e,"colors.interactive.base.black")};\n        color: ${s(e,"colors.interactive.base.white")};\n    `}
  }
`,C=a.section.withConfig({displayName:"ContributorCollection"})`
  padding-top: ${n(5)};
  ${({theme:e})=>e&&`background: ${s(e,"colors.discovery.lead.secondary.background")};\n      }`}

  ${c} {
    margin-bottom: ${n(1)};
    border-top: 1px solid ${s("colors.discovery.body.white.accent")};
    border-bottom: 1px solid
      ${s("colors.discovery.body.white.accent")};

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
          ${({theme:e})=>l(e,"typography.definitions.discovery.hed-core-secondary")};
        }
      }
    }
  }
`;e.exports={ContributorCollection:C,ContributorCollectionDesktop:b,ContributorCollectionMobile:f,ContributorCollectionFooter:w,ContributorCollectionViewMore:S}},32242:(e,t,o)=>{const a=o(5917);t.Z=(0,a.defineMessages)({viewMoreText:{id:"FeaturedContributor.ViewMore",defaultMessage:"View more",description:"View more about author in author hub"}})},85003:(e,t,o)=>{const{asConfiguredComponent:a}=o(36380),{asThemedComponent:i}=o(3517),r=o(57703);e.exports=i(a(r,"ContributorHeader"))},93225:(e,t,o)=>{const a=o(67294),{useRef:i,useEffect:r}=o(67294),n=o(45697),s=o(94184),l=o(50361),{useIntl:d}=o(5917),m=o(41609),c=o(39597),u=o(27847).Z,p=o(81768),g=o(79e3),h=o(55738),y=o(70380),b=o(13501),f=o(80640),{Circle:w}=o(26895),{trackSearchFilterEvent:S}=o(68612),{useOutsideClick:C}=o(19287),{convertStringAsSlug:$}=o(8638),{FilterComponentWrapper:k,RemoveFilter:v,FilterDrawerText:T,FilterDrawerSelectionCounter:x,FilterMobileDrawerHeader:I,FilterMobileDrawerTitle:B,FilterMobileDrawer:E,FilterSortMobileDrawerWrapper:_,FilterMobileWrapper:D,FilterMobileButton:H,FilterMobileAccordianData:N,FilterAccordionContainer:P,FilterAccordionItemContainer:M,FilterAccordionLabelContainer:F,FilterAccordionItemContainerLabel:L,FilterAccordionItemContainerContent:A,FilterAccordionItemContainerButton:R,FilterMobileActionWrapper:V,FilterMobileDrawerAccordionWrapper:W,FilterMobileApplyActionButton:O,FilterMobileCancelActionButton:j,SortSelectionControlWrapper:U,FilterCategoryList:G,FilterCategoryItem:z,Category:q,CategoryContainer:K,FilterCategoryWrapper:J,StyledChevron:Z,FilterSelectionMenuWrapper:Q,FilterMenuWrapper:Y,FilterMenuItemWrapper:X,FilterMenuTypeDeselect:ee,FilterMenuGridWrapper:te,FilterMenuContent:oe,FilterMenuCloseIcon:ae,FilterSelectionControlWrapper:ie,FilterMenuListWrapper:re,FilterTotalItemWrapper:ne,FilterTotalItemWrapperMobile:se,RadioCheckboxSelectionControl:le,SortContainer:de,SortWrapper:me,SortMobileContainer:ce,SortMobileButton:ue,SortMobileDrawer:pe}=o(88471),ge="filtering",he=["Type"],ye=({className:e,filterSortData:t,hasBottomBorder:o,isMobileView:ye,hasUpdateUrl:be,hideChannelNavigation:fe,isCentered:we,isContentLoading:Se,showTotalItems:Ce,theme:$e,totalItems:ke,trackingEvent:ve,updateParentDataHandler:Te,sendFilterOpenStatus:xe})=>{const[Ie,Be]=a.useState(null),[Ee,_e]=a.useState(null),[De,He]=a.useState(t.sortData),[Ne,Pe]=a.useState(t.filterData),[Me,Fe]=a.useState(!1),Le=i(null),Ae=i(null);C(Ae,(()=>Fe(!1)));const[Re,Ve]=a.useState({});C(Le,(()=>{ye||(Pe(Ne.map((e=>({...e,isActive:!1})))),xe&&xe(!1))}));const[We,Oe]=a.useState({}),{formatMessage:je}=d(),[Ue,Ge]=a.useState(!1),[ze,qe]=a.useState(!1),[Ke,Je]=a.useState(""),Ze=(e=null)=>{let o;if(o=e?l(e):l(t.sortData).find((e=>e.default)),!o)return{label:je(u.sortBy)};let a=o.label;return o.label.includes(":")&&(a=o.label.split(":")[1].trim()),o.label=`${je(u.sortBy)}: ${a}`,o},Qe=(e,t)=>{{const o=t!==ge||m(Ie)?`Sort By ${e.selectedFilter.label}`:Ie.label;window.dataLayer.push({event:ve,interactionType:"Filtering/Sorting",nameOfSelection:`${t}_${o}`,valueOfFilter:e.selectedFilter.label,eventValue:""})}};r((()=>{Pe(t.filterData);const{pathname:e}=window.location;Je(e)}),[t.filterData]);const Ye=(e,t)=>{let o=e.value;return he.includes(t)&&(o=`${$(e.label)}`),o},Xe=(e,t={})=>{const o=[],a=[];return e.forEach((e=>{const t=e.children.map((t=>t.isSelected&&Ye(t,e.label))).filter((e=>e));if(m(t)||"path"!==e.paramType){if(!m(t)){const a=`${Ye(e,e.label)}=${t.join("+")}`;o.push(a)}}else{const e=`/${t.join()}`;a.push(e)}})),{filterParams:o.join("&"),pathParams:a.join("/"),sortParams:t.value}},et=({filterData:e=[],sortData:t,filterSelectionPriority:o={}})=>{const{filterParams:a,pathParams:i,sortParams:r}=Xe(e,t),{pathname:n,origin:s}=window.location,l=!m(i)&&n!==i;if(l){const e=`${s}${i}`;return window.history.replaceState(null,null,e),void Te({pathChanged:l})}let d=`${s}${n}`;const c=[];a&&c.push(a),r&&c.push(`sort=${r}`),c.length&&(d=`${d}?${c.join("&")}`),window.history.replaceState(null,null,d),Te({pathChanged:l,filterData:e,activeFilter:Ie,filterSelectionPriority:o})},tt=e=>{e.preventDefault(),Pe(Ne.map((e=>({...e,isActive:!1})))),xe&&xe(!1)},ot=e=>{""!==e.target.name&&(tt(e),Fe(!Me))},at=e=>{const t={...Re},o=e.children.filter((({isSelected:e})=>e));if(t[e.value]&&0===o.length){const o=t[e.value];delete t[e.value];let a=o;for(const e in t)t[e]>o&&(a=o>t[e]?o:t[e],t[e]-=1);t.lastActionTabPriority=a}else{delete t.activeTab,delete t.lastActionTabPriority;const o=Object.keys(t).length;t[e.value]||(t[e.value]=0===o?1:o+1),t.lastActionTabPriority=t[e.value]}return t.activeTab=e.value,t},it=(e,t)=>{const o=l(Ne).find((t=>t.value===e));if(o&&"single"===o.selectionType){const e=o.children.find((e=>e.isSelected));if(e)return`${o.label.split(":")[0]}: ${e.label}`}return t>0?`${o.label} (${t})`:o.label},rt=a.createElement(c,{min:"xl"},(e=>e&&a.createElement(ae,{"aria-label":je(u.filterCloseButtonLabel),ButtonIcon:p,isIconButton:!0,label:je(u.filterCloseButtonLabel),onClickHandler:e=>tt(e)}))),nt=e=>0===e.children.filter((e=>e.isSelected)).length,st=e=>{const t=l(Ne),o=t.findIndex((t=>t.value===e.value));e.children=e.children.map((e=>(e.isSelected&&(e.isSelected=!e.isSelected),e))),e.counter=0,t[o]=e,Pe(t);const a=at(e);Ve(a),be&&et({filterData:t,sortData:We,filterSelectionPriority:a})},lt=e=>{const{children:t,selectionType:o,value:i}=e,r="multiple"===o?le.Checkbox:le.Radio,n="multiple"===o,s=nt(e);return a.createElement(a.Fragment,null,ye&&n&&a.createElement(ee,{inputKind:"button",isDisabled:s,label:je(u.deseletActionLabel),isMobileView:ye,onClickHandler:()=>s?{}:st(e),className:"un-select-filter-button"}),a.createElement(y,{dangerousLegend:i,className:"filter-selection-list",items:t},t.map(((e,t)=>{const o=Boolean(e.isSelected),s=((e,t,o)=>{const a=l(Ne),i=a.findIndex((t=>t.value===e)),r=a[i],n=r.children[t];n.isSelected=!0,r.children[t]=n,a[i]=r;const{filterParams:s}=Xe(a,We);let d=o?Ke:`/${n.value}`;return s&&(d+=`?${s}`),d})(i,t,n);return a.createElement("a",{href:s},a.createElement(ie,{as:r,...e,className:"filter-item",value:e.value,formName:i,key:`${e.label}.${e.value}`,index:t,isChecked:o,isDisabled:!1,onChangeHandler:()=>((e,t)=>{const o=l(Ne),a=o.findIndex((t=>t.value===e)),i=o[a],r=i.children[t];let n=!1;if("multiple"===i.selectionType)n=!r.isSelected,r.isSelected=!r.isSelected,i.children[t]=r;else{i.children=i.children.map(((e,o)=>({...e,isSelected:o===t})));const e=i.label.split(":")[0];i.label=`${e}: ${r.label}`,n=!0}o[a]=i;const s=at(i);Ve(s),Be(i),Pe(o);const d=o.map((e=>{const t="multiple"===e.selectionType?e.children.filter((e=>e.isSelected)).length:0;return{...e,counter:t}}));n&&Qe({category:i,selectedFilter:r},ge);let m="deselect";r.isSelected&&(m="select"),((e,t,o)=>{const a={type:e,subject:"filter",criteria:{filter:[{name:t.label,label:o.label.toLowerCase()}]},platform:"verso"};S(a)})(m,i,r),Pe(d),be&&et({filterData:o,sortData:We,filterSelectionPriority:s})})(i,t)}))}))))},dt=()=>{const e=!Ue;Ge(e),Pe(Ne.map((e=>({...e,isActive:!1})))),xe&&xe(e)},mt=e=>{e&&et({filterData:Ne,sortData:e}),qe(!ze)},ct=(e=0)=>(l(Ne).forEach((t=>{"multiple"===t.selectionType&&(e+=t.counter)})),e),ut=()=>{const e=ct();return a.createElement(I,null,a.createElement(B,null,a.createElement(T,null,Ue?`${je(u.filterBy)}`:`${je(u.sortBy)}`),Ue&&e>0&&a.createElement(x,null,"(",e,")")),a.createElement(v,null,a.createElement(p,{onClick:()=>Ue?dt():mt(Ee)})))},pt=({id:e,label:t,value:o,counter:i})=>{const r=Ne[e];return a.createElement(P,null,a.createElement(M,{onClick:()=>(e=>{const t=Ne.map(((t,o)=>({...t,isActive:o===e&&!t.isActive}))),o=t.find((e=>e.isActive));Be(o),Pe(t)})(e)},a.createElement(F,null,t?a.createElement(L,{dangerouslySetInnerHTML:{__html:it(o,i)}}):null),a.createElement(R,{isActive:r.isActive,ButtonIcon:g,role:"button",isIconButton:!0,label:"FilterAccordionItemContainerButton",width:"0.5rem",height:"0.5rem"})),a.createElement(A,{activeCategory:Ie,id:e,isActive:r.isActive},lt(r)))};pt.propTypes={counter:n.number,id:n.number,label:n.string,value:n.string};const gt=t.sortData&&!m(t.sortData),ht=gt?Ze():{},yt=gt?((e=null)=>{let o;return o=e?l(e):l(t.sortData).find((e=>e.default)),o})():{},bt=()=>a.createElement(w,{fillColor:"#fff",margin:"0px",height:"40px",width:"40px"}),ft=()=>a.createElement(V,null,a.createElement(O,{inputKind:"button",label:Ue?Se?`${je(u.contentLoadingLabel)}`:`${je(u.showItems,{totalItems:ke})}`:`${je(u.applyActionLabel)}`,onClickHandler:()=>Ue?dt():mt(Ee),ButtonIcon:Se&&bt,iconPosition:"before",hasEnableIcon:!0}),a.createElement(j,{inputKind:"button",label:je(u.cancelActionLabel),onClickHandler:()=>Ue?(()=>{const e=l(Ne);e.map((e=>("multiple"===e.selectionType&&(e.children=e.children.map((e=>({...e,isSelected:!1})))),e))),Pe(e),be&&et({filterData:e,sortData:Ee||yt}),Ge(!Ue),Pe(Ne.map((e=>({...e,isActive:!1}))))})():qe(!ze)}));return a.createElement(k,{ref:Le},a.createElement(J,{"data-testid":"FilterComponent",hasBottomBorder:o,isCentered:we,className:e,id:"filter-wrapper"},a.createElement(a.Fragment,null,ye?a.createElement(D,null,a.createElement(H,{inputKind:"button",label:ct()>0?`${je(u.filterBy)} (${ct()})`:je(u.filterBy),ButtonIcon:h,iconPosition:"after",hasEnableIcon:!0,onClickHandler:()=>Ge(!Ue)}),a.createElement(E,{isOpen:Ue,className:"drawer--filter-mobile",onClose:()=>{},hideChannelNavigation:fe},Ue&&a.createElement(_,null,ut(),a.createElement(W,null,a.createElement(N,null,Ne.map((({label:e,value:t,counter:o},i)=>a.createElement(pt,{id:i,label:e,value:t,counter:o})))),ft())))):a.createElement(G,{id:"filter-category"},Ne.map((({value:e,isActive:t,counter:o},i)=>a.createElement(z,{key:`${e}-${i}`,isActive:t,onClick:t=>((e,t)=>{t.preventDefault();const o=Ne.map((t=>({...t,isActive:!t.isActive&&t.value===e}))),a=o.find((e=>e.isActive));Be(a),xe&&xe(a&&!0),Pe(o)})(e,t)},a.createElement(K,null,a.createElement(q,{tabIndex:"0",role:"link",isActive:t,as:"a"},a.createElement("span",{dangerouslySetInnerHTML:{__html:it(e,o)}}))),a.createElement(Z,{isactive:String(t)}))))),ye&&Ce&&a.createElement(se,null,ke," ",je(u.items)),gt&&a.createElement(me,{ref:Ae},ye?a.createElement(ce,null,a.createElement(ue,{inputKind:"button",label:Ee?Ee.label:yt.label,ButtonIcon:h,iconPosition:"after",hasEnableIcon:!0,onClickHandler:()=>qe(!ze)}),a.createElement(pe,{isOpen:ze,className:"drawer--filter-mobile",onClose:()=>{},hideChannelNavigation:fe},ze&&a.createElement(_,null,ut(),a.createElement(U,{selectionType:"single"},a.createElement(y,{dangerousLegend:`${je(u.sortBy)}`},De.map(((e,t)=>{const o=e.default;return a.createElement(ie,{as:b.Radio,label:e.label,value:e.value,formName:e.value,key:`${e.label}.${e.value}`,index:t,isChecked:o,isDisabled:!1,onChangeHandler:()=>(e=>{const t=De.map(((t,o)=>({...t,default:o===e}))),o=t.find((e=>e.default));_e(o),He(t)})(t)})})))),ft()))):a.createElement(de,{className:s({"is-sort-menu-open":Me,"is-sort-menu-closed":!Me}),onClick:e=>ot(e),onTouchStart:e=>ot(e),totalItems:ke},a.createElement(f,{defaultValue:ht,selectedValue:m(We)?ht:We,isDropdownMenuOpen:Me,options:t.sortData,onInputChange:e=>{Oe(Ze(e)),m(e)||(Qe({selectedFilter:e},"Sorting"),et({filterData:Ne,sortData:e}));const t={type:"select",subject:"sort",criteria:{sort:e.label},platform:"verso",no_of_results_returned:ke};S(t)},shouldHideSelectedOptions:!0}),Ce&&a.createElement(ne,null,ke," ",je(u.items)))))),!ye&&Ne.map((e=>a.createElement(Q,{isActive:e.isActive},a.createElement(Y,{theme:$e},a.createElement(te,null,a.createElement(oe,null,a.createElement(re,{showTotalItems:Ce},lt(e)),rt))),a.createElement(X,null,"multiple"===e.selectionType&&a.createElement(ee,{inputKind:"button",isDisabled:nt(e),label:je(u.deseletActionLabel),onClickHandler:()=>nt(e)?{}:st(e)}))))))};ye.propTypes={className:n.string,filterSortData:n.object,hasBottomBorder:n.bool,hasUpdateUrl:n.bool,hideChannelNavigation:n.bool,isCentered:n.bool,isContentLoading:n.bool,isMobileView:n.bool,sendFilterOpenStatus:n.func,showTotalItems:n.bool,theme:n.oneOf(["standard","inverted"]),totalItems:n.number,trackingEvent:n.string,updateParentDataHandler:n.func},ye.defaultProps={filterSortData:{},hasUpdateUrl:!0,hideChannelNavigation:!0,theme:"standard",totalItems:0,trackingEvent:"plpFilterInteraction"},ye.displayName="FilterComponent",e.exports=ye},79778:(e,t,o)=>{e.exports=o(63556)},88471:(e,t,o)=>{const{default:a}=o(51117),{calculateSpacing:i,getColorStyles:r,getColorToken:n,getTypographyStyles:s,maxScreen:l,minScreen:d}=o(79720),{BaseLink:m,BaseWrap:c}=o(74327),{BREAKPOINTS:u}=o(85326),{resolveMenuKey:p,isInverted:g}=o(37332),{Chevron:h}=o(18322),y=o(48655),{GridItem:b}=o(14134),f=o(38167),w=o(7279),{BaseText:S}=o(73049),C=o(61143),{UtilitySelectionControlLabel:$}=o(29765),{DropdownSelect:k}=o(78079),v="0.2s",T=a.div.withConfig({displayName:"FilterComponentWrapper"})``,x=a.div.withConfig({displayName:"FilterCategoryWrapper"})`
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
`,_=a(h).withConfig({displayName:"ScrollingNavigationChevron"})`
  fill: ${n("colors.foundation.collapsed-menu.nav-link.default")};
  transform: rotate(90deg);
  width: ${i(2)};
  height: ${i(2)};

  ${({theme:e,isactive:t})=>"true"===t&&`transform: rotate(270deg);\n      ${r(e,"fill",p(e,"colors.foundation.collapsed-menu.nav-link.hover"))};`}
`;$.defaultProps={as:"span",colorToken:"colors.interactive.base.black",typeToken:"typography.definitions.utility.input-core"};const D=a(C).withConfig({displayName:"RadioCheckboxSelectionControl"})`
  ${$}
  &.filter-item {
    span {
      padding-top: 2px;
    }
  }
`,H=a.li.withConfig({displayName:"FilterCategoryItem"})`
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
`,N=a.div.withConfig({displayName:"FilterSelectionMenuWrapper"})`
  ${({isActive:e})=>"display: "+(e?"block":"none")};
  ${({theme:e})=>r(e,"background-color",g(e)?"colors.consumption.lead.inverted.background":"colors.foundation.menu-bg.collapsed")};

  position: relative;
  z-index: 9;
  width: 100%;
  height: auto;
`,P=a.div.withConfig({displayName:"FilterMenuWrapper"})`
  width: 100%;
  height: 100%;
  ${l(u.sm)} {
    padding: 0 ${i(2)};
  }
`,M=a(y.WithMargins).withConfig({displayName:"FilterMenuGridWrapper"})`
  && {
    width: 100%;
    max-width: inherit;

    ${l(`calc(${u.xxl} - 1px)`)} {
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
`,L=a(w.Utility).withConfig({displayName:"MegaMenuCloseIconWrapper"})`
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
`,A=a("div").withConfig({displayName:"FilterSelectionControlWrapper"})`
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
`,R=a("div").withConfig({displayName:"FilterMenuListWrapper"})`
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
`,W=a(w.Utility).withConfig({displayName:"FilterMenuTypeDeselect"})`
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
    ${({theme:e,typeToken:t})=>s(e,t)};
    ${({isDisabled:e,theme:t})=>e?`color:${r(t,"color","colors.interactive.base.deemphasized")};\n           opacity: 80%;\n          `:"color: black;"}
  }
`;W.defaultProps={typeToken:"typography.definitions.utility.input-core"};const O=a(S).withConfig({displayName:"FilterTotalItemWrapper"})`
  margin: ${i(2)};
  border-left: 1px solid ${n("colors.interactive.base.black")};
  padding: 0 ${i(4)};
  width: 100%;
  height: 17px;
  ${({theme:e})=>s(e,"typography.definitions.globalEditorial.tags")};
  ${({theme:e,colorToken:t})=>r(e,"color",t)};
`;O.defaultProps={as:"span",colorToken:"colors.interactive.base.black",typeToken:"typography.definitions.utility.input-core"};const j=a(c).withConfig({displayName:"SortContainer"})`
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
        ${({theme:e})=>s(e,"typography.definitions.utility.input-core")};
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
`,U=a(c).withConfig({displayName:"SortWrapper"})`
  position: relative;
  z-index: 1;

  @media (max-width: ${u.md}) {
    margin: 0;
  }
`,G=a.div.withConfig({displayName:"FilterMobileWrapper"})``,z=a.div.withConfig({displayName:"FilterTotalItemWrapperMobile"})`
  padding: ${i(2)};
  ${({theme:e})=>s(e,"typography.definitions.globalEditorial.tags")};
  ${({theme:e,colorToken:t})=>r(e,"color",t)};
`,q=a(w.Utility).withConfig({displayName:"FilterMobileButton"})`
  &,
  &:focus,
  &:hover {
    border: 0;
    background-color: transparent;
    color: black;
  }
  padding: 0;
  ${({theme:e})=>s(e,"typography.definitions.utility.input-core")};

  svg {
    transform: rotate(90deg);
    width: ${i(1.25)};
    height: ${i(1.25)};
  }
`,K=a(f).withConfig({displayName:"FilterMobileDrawer"})`
  overflow-y: auto;
  position: relative;
`,J=a(c).withConfig({displayName:"FilterSortMobileDrawerWrapper"})``,Z=a.div.withConfig({displayName:"RemoveFilter"})`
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
`,Q=a.div.withConfig({displayName:"FilterMobileDrawerHeaderWrapper"})``,Y=a(c).withConfig({displayName:"FilterMobileDrawerHeader"})`
  display: inline-flex;
  position: relative;
  background: rgb(248, 248, 248);
  padding: ${i(3)};
  width: fill-available;
`,X=a(c).withConfig({displayName:"FilterMobileDrawerTitle"})`
  display: inline-flex;
`,ee=a(c).withConfig({displayName:"FilterDrawerText"})`
  ${({theme:e})=>s(e,"typography.definitions.consumptionEditorial.subhed-aux-secondary")};

  ${({theme:e})=>r(e,"color","colors.interactive.base.black")};
`,te=a.div.withConfig({displayName:"FilterDrawerSelectionCounter"})`
  position: relative;
  margin-left: 0.2rem;
  ${({theme:e})=>s(e,"typography.definitions.consumptionEditorial.subhed-aux-secondary")};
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
  ${s("typography.definitions.consumptionEditorial.subhed-aux-secondary")};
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
  ${A} {
    padding: ${i(2)} 0 ${i(1)};
  }
`,se=a.div.withConfig({displayName:"FilterAccordionItemContainer"})`
  margin: ${i(3)};
`,le=a(w.Utility).withConfig({displayName:"FilterAccordionItemContainerButton"})`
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
`,me=a.div.withConfig({displayName:"FilterMobileDrawerAccordionWrapper"})``,ce=a(w.Primary).withConfig({displayName:"FilterMobileApplyActionButton"})`
  margin-bottom: ${i(2)};
  width: 100%;
`,ue=a(w.Secondary).withConfig({displayName:"FilterMobileCancelActionButton"})`
  width: 100%;
  ${({theme:e})=>`\n  background: ${n(e,"colors.background.light")};`}
`,pe=a.div.withConfig({displayName:"SortMobileContainer"})``,ge=a(w.Utility).withConfig({displayName:"SortMobileButton"})`
  &,
  &:focus,
  &:hover {
    border: 0;
    background-color: transparent;
    color: black;
  }
  padding: 0;
  ${({theme:e})=>s(e,"typography.definitions.utility.input-core")};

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
`;e.exports={FilterComponentWrapper:T,RemoveFilter:Z,FilterDrawerText:ee,FilterDrawerSelectionCounter:te,FilterMobileDrawerHeaderWrapper:Q,FilterMobileDrawerHeader:Y,FilterMobileDrawerTitle:X,FilterSortMobileDrawerWrapper:J,FilterMobileDrawer:K,FilterMobileWrapper:G,FilterMobileButton:q,FilterMobileAccordianData:oe,FilterAccordionContainer:ae,FilterAccordionItemContainer:se,FilterAccordionItemContainerLabel:ie,FilterAccordionLabelContainer:re,FilterAccordionItemContainerContent:ne,FilterAccordionItemContainerButton:le,FilterMobileApplyActionButton:ce,FilterMobileCancelActionButton:ue,FilterMobileActionWrapper:de,FilterMobileDrawerAccordionWrapper:me,SortSelectionControlWrapper:ye,FilterCategoryList:I,FilterCategoryItem:H,Category:B,CategoryContainer:E,FilterCategoryWrapper:x,StyledChevron:_,FilterSelectionMenuWrapper:N,FilterMenuWrapper:P,FilterMenuItemWrapper:V,FilterMenuTypeDeselect:W,FilterMenuGridWrapper:M,FilterMenuContent:F,FilterMenuCloseIcon:L,FilterSelectionControlWrapper:A,FilterMenuListWrapper:R,FilterTotalItemWrapper:O,FilterTotalItemWrapperMobile:z,RadioCheckboxSelectionControl:D,SortContainer:j,SortWrapper:U,SortMobileContainer:pe,SortMobileButton:ge,SortMobileDrawer:he}},27847:(e,t,o)=>{const a=o(5917);t.Z=(0,a.defineMessages)({filterCloseButtonLabel:{id:"FilterComponent.FilterMenuCloseButton",defaultMessage:"Close Filter Menu",description:"ARIA label for the close button on filter Menu",isConfigurable:!0},items:{id:"FilterComponent.Items",defaultMessage:"Items",description:"Suffix text to append to the total count"},sortBy:{id:"FilterComponent.SortBy",defaultMessage:"Sort by",description:"Filter component sort by text for sorting result"},filterBy:{id:"FilterComponent.FilterBy",defaultMessage:"Filter by",description:"Filter component filter by text for sorting result"},showItems:{id:"FilterComponent.ShowItems",defaultMessage:"Show {totalItems} Results",description:"ShowItems string for filter component"},applyActionLabel:{id:"FilterComponent.FilterApplyActionButton",defaultMessage:"Apply",description:"Filter component apply text for sorting result"},cancelActionLabel:{id:"FilterComponent.FilterCancelActionButton",defaultMessage:"Cancel",description:"Filter component cancel text for sorting result"},deseletActionLabel:{id:"FilterComponent.FilterDeselectActionButton",defaultMessage:"Unselect all",description:"Filter component deselect text for filter result"},contentLoadingLabel:{id:"FilterComponent.ContentLoadingLabel",defaultMessage:"Updating",description:"Filter Component label while content loading"}})},63556:(e,t,o)=>{const a=o(93225);e.exports=a},82345:(e,t,o)=>{const a=o(67294),i=o(45697),{number:r,func:n}=o(45697),{asConfiguredComponent:s}=o(36380),{connector:l}=o(92078),{trackComponent:d}=o(40199),{FilterRow:m}=o(5425),c=o(88079),u=({contentModel:e,filterableBundleFilters:t})=>{if(a.useEffect((()=>{d("FilteredContentControls")}),[]),!e||!t)return null;const o=t?.map((e=>e.option_name||""))?.filter((e=>""!==e));return a.createElement(m,null,a.createElement(c,{filterModel:e.filterModel,categoryNames:o}))};u.propTypes={contentModel:i.shape({totalCount:i.oneOfType([r,n]).isRequired,filterModel:i.object.isRequired}),filterableBundleFilters:i.array},u.displayName="FilteredContentControls",e.exports=l(s(u,"FilteredContentControls"),{})},23659:(e,t,o)=>{const a=o(82345);e.exports=a},5425:(e,t,o)=>{Object.defineProperty(t,"__esModule",{value:!0}),t.FilterSelectWrapper=t.FilterRow=void 0;const{default:a}=o(51117),{ZINDEX_MAP:i,BREAKPOINTS:r}=o(85326),{maxScreen:n,calculateSpacing:s}=o(79720),l=o(48655),d=o(4131);t.FilterRow=a(d).withConfig({displayName:"FilterRow"})``,t.FilterSelectWrapper=a(l.WithMargins).withConfig({displayName:"FilterSelectWrapper"})`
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
      max-height: ${s(52)};
    }
  }
`},88079:(e,t,o)=>{const a=o(67294),i=o(45697),{MultipleSelect:r}=o(80640),{FilterSelectWrapper:n}=o(5425),s=o(26755),l=({categoryLabel:e,categoryID:t,filterModel:o})=>{const[i,n]=a.useState([]);if(!o)return null;const l=(o.options[t].map((e=>({label:e.label,value:e.attrib})))||[]).sort(((e,t)=>e.label.localeCompare(t.label)));return l.length>0?a.createElement(r,{key:t,onInputChange:t=>{const a=t.map((e=>e.label)),i=o.active.filterWith,r=o.options[e].map((e=>e.label)),l=s({selectedCategoryFilters:a,categoryFilterOptions:r,activeFilters:i});o.active={filterWith:l},n(t)},options:l,placeholderText:`${e} ${i.length>0?`(${i.length})`:""}`,selectedValue:i,shouldControlShowValue:!1,shouldCloseMenuOnSelect:!1,shouldRenderOptionWithCheckbox:!0,isInline:!1,configWidth:"100",isDisabled:!1,hasEnableGreyout:!0}):null};l.propTypes={categoryID:i.string,categoryLabel:i.string,filterModel:i.object};const d=({categoryNames:e,filterModel:t})=>t?a.createElement(n,null,e?.map((e=>a.createElement(l,{key:e,categoryID:e,categoryLabel:e,filterModel:t})))):null;d.propTypes={categoryNames:i.arrayOf(i.string),filterModel:i.object},e.exports=d},26755:e=>{e.exports=function({selectedCategoryFilters:e,categoryFilterOptions:t,activeFilters:o}){const a=[...o];return e.forEach((e=>{!o.includes(e)&&t.includes(e)&&a.push(e)})),a.map((o=>t.includes(o)?e.includes(o)?o:null:o)).filter((e=>null!==e))}},44378:(e,t,o)=>{const a=o(45697),i=o(67294),{connector:r}=o(92078),{trackComponent:n}=o(40199),{transformItems:s,setupFilter:l}=o(62837),d=o(23659),m=o(53222),c=o(1791),u=({chunkSize:e,filterableBundleContent:t,filterableBundleFilters:o,sort:a})=>{i.useEffect((()=>{n("FilteredContent")}),[]);const r=s(t,o),u=m({sort:a,filter:l({filterableBundleFilters:o}),initial:{items:r,totalCount:r?.length||0,chunkSize:e,pageNum:1}});return i.createElement(i.Fragment,null,i.createElement(d,{contentModel:u,filterableBundleFilters:o}),i.createElement(c,{contentModel:u}))};u.propTypes={chunkSize:a.number,filterableBundleContent:a.array.isRequired,filterableBundleFilters:a.array,sort:a.object},u.defaultProps={chunkSize:24,sort:{type:"SimpleSortModel",setup:{active:{sortBy:"lastName"},options:{sortFields:["fullName","lastName","createdAt"]}}}},u.displayName="FilteredContent",e.exports=r(u,{keysToPluck:["filterableBundleFilters","filterableBundleContent"]})},59124:(e,t,o)=>{const{asConfiguredComponent:a}=o(36380),i=o(44378);e.exports=a(i,"FilteredContent")},99042:(e,t,o)=>{Object.defineProperty(t,"__esModule",{value:!0}),t.TotalCountWrapper=t.TotalCount=t.PaginationRowContent=t.PaginationRowWrapper=t.PaginationLabel=void 0;const a=o(74327),i=o(40574),r=o(51117).default,{calculateSpacing:n,getTypographyStyles:s,getColorStyles:l}=o(79720),{BREAKPOINTS:d}=o(85326),{BaseText:m}=o(74327),c=o(48655),{GridItem:u}=o(14134);t.PaginationLabel=i.PageSummary,t.PaginationRowWrapper=a.BaseWrap,t.PaginationRowContent=i.PaginationContent,t.TotalCount=r(m).withConfig({displayName:"TotalCount"})`
  display: block;
  margin: ${n(2)};
  padding: 0 ${n(4)};
  width: 100%;
  text-align: right;
  @media (max-width: ${d.md}) {
    text-align: center;
  }
  ${({theme:e})=>s(e,"typography.definitions.globalEditorial.tags")};
  ${({theme:e,colorToken:t})=>l(e,"color",t)};
`,t.TotalCount.defaultProps={as:"div",colorToken:"colors.interactive.base.black",typeToken:"typography.definitions.utility.input-core"},t.TotalCountWrapper=r(c.WithMargins).withConfig({displayName:"TotalCountWrapper"})`
  ${({theme:e})=>l(e,"border-top-color","colors.consumption.body.standard.divider")};

  ${u} {
    grid-column: 1 / -1;
    margin-top: ${n(2)};
    border-top: 1px solid;
  }
`},42189:(e,t,o)=>{const a=o(45697),i=o(67294),{useIntl:r}=o(5917),n=o(59111),s=o(69113).Z,{PaginationLabel:l,PaginationRowWrapper:d,PaginationRowContent:m}=o(99042),{PaginationButtonWrapper:c}=o(40574),u=({contentModel:e})=>{const{formatMessage:t}=r(),{isPreviousButtonDisabled:o,isNextButtonDisabled:a,previousButtonType:u,nextButtonType:p,NextButtonComponent:g,PreviousButtonComponent:h}=(e=>{const t=e.pageNum<=1,o=e.pageNum>=e.lastPage;return{isPreviousButtonDisabled:t,isNextButtonDisabled:o,previousButtonType:t?"text":"filled",nextButtonType:o?"text":"filled",NextButtonComponent:o?n.Utility:n.Primary,PreviousButtonComponent:t?n.Utility:n.Primary}})(e),y=()=>{window.scroll({top:100,behavior:"smooth"})};return i.createElement(d,null,i.createElement(m,null,i.createElement(c,{isDisabled:o},i.createElement(h,{btnStyle:u,inputKind:"button",isLinkDisabled:o,label:t(s.previousPage),onClickHandler:t=>{t.preventDefault(),e.pageNum=Math.max(1,e.pageNum-1),y()}})),i.createElement(l,null,`${e.pageNum} of ${e.lastPage}`),i.createElement(c,{isDisabled:a},i.createElement(g,{btnStyle:p,inputKind:"button",isLinkDisabled:a,label:t(s.nextPage),onClickHandler:t=>{t.preventDefault(),e.pageNum=Math.min(e.pageNum+1,e.lastPage),y()}}))))};u.propTypes={contentModel:a.shape({lastPage:a.oneOfType([a.number,a.func]),pageNum:a.oneOfType([a.number,a.func])})},u.displayName="Pagination",e.exports=u},1791:(e,t,o)=>{const a=o(45697),i=o(67294),{useReactiveVar:r}=o(98100),{useIntl:n}=o(5917),{shouldRefreshContentVar:s}=o(30640),l=o(86753),d=o(94806),{PaginationModalWrapper:m}=o(57073),c=o(42189),u=o(69113).Z,{TotalCountWrapper:p,TotalCount:g}=o(99042),h=({contentModel:e})=>{const[t,o]=i.useState(null),a=i.useCallback((async()=>{try{if(e){const{data:t,error:a}=await e.query();if(a)throw new Error(a);t?.items&&Array.isArray(t.items)&&o(t.items.map((e=>e.content||null)).filter((e=>null!==e)))}}catch(e){console.error("ERROR refreshing content",e)}}),[e,o]),{formatMessage:h}=n(),y=r(s);return i.useEffect((()=>{!0===y&&a().then((()=>s(!1)))}),[y,a]),Array.isArray(t)?i.createElement(i.Fragment,null,i.createElement(p,null,i.createElement(g,null,e.totalCount||0," ",h(u.totalCount))),i.createElement(l,{key:"reactive-content",dataJourneyHook:"row-content"},i.createElement(d,{items:t}),i.createElement(m,null,i.createElement(c,{contentModel:e})))):null};h.propTypes={contentModel:a.oneOfType([a.object,a.func])},h.displayName="ReactiveContentWrapper",e.exports=h},69113:(e,t,o)=>{const a=o(5917);t.Z=(0,a.defineMessages)({totalCount:{id:"FilterComponent.TotalCount",defaultMessage:"Results",description:"Suffix text to append to the total count"},nextPage:{id:"ContentPageControlRow.NextPage",defaultMessage:"Next",description:"The button label"},previousPage:{id:"ContentPageControlRow.PreviousPage",defaultMessage:"Previous",description:"The button label"}})},62837:(e,t)=>{function o(e,t){return t?Object.values(e).flat().filter((e=>{const o=e.hierarchy.join("/");return t.some((e=>{const t=e?.hierarchy;return t===o.substring(0,t?.length)}))})).map((e=>e.name)):[]}Object.defineProperty(t,"__esModule",{value:!0}),t.transformItems=t.setupFilter=t.getFilterAttributes=void 0,t.getFilterAttributes=o,t.setupFilter=function({filterableBundleFilters:e=[]}){const t={};return e.forEach((e=>{t[e.option_name]=e.filter_params.map((({name:e,slug:t})=>({label:e,attrib:t})))})),{type:"FlatFilterModel",setup:{active:{filterWith:[]},options:t}}},t.transformItems=function(e,t){const a=e?.map((e=>{const a=e.id||e.copilotID,i=e.dangerousHed||"",r=i.split(" "),n=r[r.length-1]||"",{categories:s}=e,l=t?.map((e=>e.query)),d=o(s,l);return a?{id:a,fullName:i,lastName:n,createdAt:e.createdAt||"",attr:[...d],content:e}:null}));return a?.filter((e=>null!==e))}},30640:(e,t,o)=>{const{makeVar:a}=o(98100),i=a(!1);e.exports={shouldRefreshContentVar:i}},53222:(e,t,o)=>{const a=o(67294),{createContentModel:i}=o(52911),{shouldRefreshContentVar:r}=o(30640);e.exports=({sort:e,filter:t,sourceFunction:o,initial:n})=>a.useRef(i({sort:e,filter:t,sourceFunction:o,refreshCallback:()=>r(!0),initial:n})).current},8983:(e,t,o)=>{const a=o(45697),i=o(67294),{trackComponent:r}=o(40199),n=o(77343),s=o(58210),l=({dangerousDek:e,dangerousHed:t,id:o,index:a,template:l,sectionName:d})=>(i.useEffect((()=>{r("ForYou")}),[]),i.createElement(n,{dangerousDek:e,dangerousHed:t,id:o,index:a,items:s.items,template:l,sectionName:d}));l.propTypes={dangerousDek:a.string,dangerousHed:a.string,id:a.string,index:a.number.isRequired,sectionName:a.string.isRequired,template:a.string},l.defaultProps={},e.exports=l},58210:e=>{e.exports={id:"642f1018d44ab4c03b59345c",template:"verso-for-you-package",dangerousHed:"Tailored To You",dangerousDek:"Based on your reading history.",items:[{id:"66180bcbe92d922bd034f9db",contributors:{author:{items:[{dangerousBio:'<a href="/contributors/michael-schulman">Michael Schulman</a>, a staff writer, has contributed to <em>The New Yorker</em> since 2006, writing primarily about arts and culture. His Profile subjects have included the comedian <a href="https://www.newyorker.com/magazine/2018/07/02/bo-burnhams-age-of-anxiety">Bo Burnham</a>, the talk-show host <a href="https://www.newyorker.com/magazine/2021/05/24/wendy-williams-dishes-the-dirt">Wendy Williams</a>, and the actors <a href="https://www.newyorker.com/magazine/2019/10/28/adam-driver-the-original-man">Adam Driver</a>, <a href="https://www.newyorker.com/magazine/2022/05/09/how-elisabeth-moss-became-the-dark-lady-of-the-small-screen">Elisabeth Moss</a>, and <a href="https://www.newyorker.com/magazine/2021/12/13/on-succession-jeremy-strong-doesnt-get-the-joke">Jeremy Strong</a>. He has written more than a hundred... <a href="/contributors/michael-schulman">Read more</a>',dangerousTitle:'<a href="/contributors/michael-schulman">Michael Schulman</a>, a staff writer, has contributed to The New Yorker since 2006. His most recent book is “<a href="https://www.amazon.com/Oscar-Wars-History-Hollywood-Sweat/dp/0062859013/ref=tmm_hrd_swatch_0?_encoding=UTF8&amp;qid=&amp;sr=">Oscar Wars: A History of Hollywood in Gold, Sweat, and Tears</a>.”',name:"Michael Schulman",photo:{altText:"",sources:{sm:{aspectRatio:"1:1",width:240,url:"https://stag-media.newyorker.com/photos/59095b2b6552fa0be682d8c7/1:1/w_240,c_limit/schulman.png",srcset:"https://stag-media.newyorker.com/photos/59095b2b6552fa0be682d8c7/1:1/w_120,c_limit/schulman.png 120w, https://stag-media.newyorker.com/photos/59095b2b6552fa0be682d8c7/1:1/w_240,c_limit/schulman.png 240w"},md:{aspectRatio:"1:1",width:768,url:"https://stag-media.newyorker.com/photos/59095b2b6552fa0be682d8c7/1:1/w_768,c_limit/schulman.png",srcset:"https://stag-media.newyorker.com/photos/59095b2b6552fa0be682d8c7/1:1/w_120,c_limit/schulman.png 120w, https://stag-media.newyorker.com/photos/59095b2b6552fa0be682d8c7/1:1/w_240,c_limit/schulman.png 240w, https://stag-media.newyorker.com/photos/59095b2b6552fa0be682d8c7/1:1/w_320,c_limit/schulman.png 320w, https://stag-media.newyorker.com/photos/59095b2b6552fa0be682d8c7/1:1/w_640,c_limit/schulman.png 640w"},lg:{aspectRatio:"1:1",width:1024,url:"https://stag-media.newyorker.com/photos/59095b2b6552fa0be682d8c7/1:1/w_1024,c_limit/schulman.png",srcset:"https://stag-media.newyorker.com/photos/59095b2b6552fa0be682d8c7/1:1/w_120,c_limit/schulman.png 120w, https://stag-media.newyorker.com/photos/59095b2b6552fa0be682d8c7/1:1/w_240,c_limit/schulman.png 240w, https://stag-media.newyorker.com/photos/59095b2b6552fa0be682d8c7/1:1/w_320,c_limit/schulman.png 320w, https://stag-media.newyorker.com/photos/59095b2b6552fa0be682d8c7/1:1/w_640,c_limit/schulman.png 640w, https://stag-media.newyorker.com/photos/59095b2b6552fa0be682d8c7/1:1/w_960,c_limit/schulman.png 960w"},xl:{aspectRatio:"1:1",width:1280,url:"https://stag-media.newyorker.com/photos/59095b2b6552fa0be682d8c7/1:1/w_1280,c_limit/schulman.png",srcset:"https://stag-media.newyorker.com/photos/59095b2b6552fa0be682d8c7/1:1/w_120,c_limit/schulman.png 120w, https://stag-media.newyorker.com/photos/59095b2b6552fa0be682d8c7/1:1/w_240,c_limit/schulman.png 240w, https://stag-media.newyorker.com/photos/59095b2b6552fa0be682d8c7/1:1/w_320,c_limit/schulman.png 320w, https://stag-media.newyorker.com/photos/59095b2b6552fa0be682d8c7/1:1/w_640,c_limit/schulman.png 640w, https://stag-media.newyorker.com/photos/59095b2b6552fa0be682d8c7/1:1/w_960,c_limit/schulman.png 960w, https://stag-media.newyorker.com/photos/59095b2b6552fa0be682d8c7/1:1/w_1280,c_limit/schulman.png 1280w"},xxl:{aspectRatio:"1:1",width:1600,url:"https://stag-media.newyorker.com/photos/59095b2b6552fa0be682d8c7/1:1/w_1600,c_limit/schulman.png",srcset:"https://stag-media.newyorker.com/photos/59095b2b6552fa0be682d8c7/1:1/w_120,c_limit/schulman.png 120w, https://stag-media.newyorker.com/photos/59095b2b6552fa0be682d8c7/1:1/w_240,c_limit/schulman.png 240w, https://stag-media.newyorker.com/photos/59095b2b6552fa0be682d8c7/1:1/w_320,c_limit/schulman.png 320w, https://stag-media.newyorker.com/photos/59095b2b6552fa0be682d8c7/1:1/w_640,c_limit/schulman.png 640w, https://stag-media.newyorker.com/photos/59095b2b6552fa0be682d8c7/1:1/w_960,c_limit/schulman.png 960w, https://stag-media.newyorker.com/photos/59095b2b6552fa0be682d8c7/1:1/w_1280,c_limit/schulman.png 1280w, https://stag-media.newyorker.com/photos/59095b2b6552fa0be682d8c7/1:1/w_1600,c_limit/schulman.png 1600w"}},segmentedSources:{sm:[{aspectRatio:"1:1",width:768,url:"https://stag-media.newyorker.com/photos/59095b2b6552fa0be682d8c7/1:1/w_768,c_limit/schulman.png",srcset:"https://stag-media.newyorker.com/photos/59095b2b6552fa0be682d8c7/1:1/w_120,c_limit/schulman.png 120w, https://stag-media.newyorker.com/photos/59095b2b6552fa0be682d8c7/1:1/w_240,c_limit/schulman.png 240w, https://stag-media.newyorker.com/photos/59095b2b6552fa0be682d8c7/1:1/w_320,c_limit/schulman.png 320w, https://stag-media.newyorker.com/photos/59095b2b6552fa0be682d8c7/1:1/w_640,c_limit/schulman.png 640w"}],lg:[{aspectRatio:"1:1",width:1600,url:"https://stag-media.newyorker.com/photos/59095b2b6552fa0be682d8c7/1:1/w_1600,c_limit/schulman.png",srcset:"https://stag-media.newyorker.com/photos/59095b2b6552fa0be682d8c7/1:1/w_120,c_limit/schulman.png 120w, https://stag-media.newyorker.com/photos/59095b2b6552fa0be682d8c7/1:1/w_240,c_limit/schulman.png 240w, https://stag-media.newyorker.com/photos/59095b2b6552fa0be682d8c7/1:1/w_320,c_limit/schulman.png 320w, https://stag-media.newyorker.com/photos/59095b2b6552fa0be682d8c7/1:1/w_640,c_limit/schulman.png 640w, https://stag-media.newyorker.com/photos/59095b2b6552fa0be682d8c7/1:1/w_960,c_limit/schulman.png 960w, https://stag-media.newyorker.com/photos/59095b2b6552fa0be682d8c7/1:1/w_1280,c_limit/schulman.png 1280w, https://stag-media.newyorker.com/photos/59095b2b6552fa0be682d8c7/1:1/w_1600,c_limit/schulman.png 1600w"}]}},socialMedia:[{handle:"MJSchulman",network:"twitter",label:"Follow Michael Schulman on X"}],url:"/contributors/michael-schulman"}]}},contentType:"article",copilotID:"66180bcbe92d922bd034f9db",contentId:"661d9ee96b61c4bc07d9d299",dangerousHed:"Christopher Durang’s Stage Directions for Life",dangerousDek:"The Tony-winning playwright’s dark, antic satires were many people’s gateway to theatre. I was one of those people.",date:"April 15, 2024",pubDate:"2024-04-15T10:00:00.000Z",issueDate:"",image:{altText:"Late playwright Christopher Durang sitting in a theatre auditorium. Durang wears khaki pants a blue buttonup shirt and a...",caption:"",contentType:"photo",credit:"Photograph by Robert Wright / Redux",id:"66180bd95644dd27cf389c4c",sources:{sm:{aspectRatio:"1:1",width:240,url:"https://stag-media.newyorker.com/photos/66180bd95644dd27cf389c4c/1:1/w_240,c_limit/Schulman-Durang-Postscript-1.jpg",srcset:"https://stag-media.newyorker.com/photos/66180bd95644dd27cf389c4c/1:1/w_120,c_limit/Schulman-Durang-Postscript-1.jpg 120w, https://stag-media.newyorker.com/photos/66180bd95644dd27cf389c4c/1:1/w_240,c_limit/Schulman-Durang-Postscript-1.jpg 240w"},md:{aspectRatio:"1:1",width:768,url:"https://stag-media.newyorker.com/photos/66180bd95644dd27cf389c4c/1:1/w_768,c_limit/Schulman-Durang-Postscript-1.jpg",srcset:"https://stag-media.newyorker.com/photos/66180bd95644dd27cf389c4c/1:1/w_120,c_limit/Schulman-Durang-Postscript-1.jpg 120w, https://stag-media.newyorker.com/photos/66180bd95644dd27cf389c4c/1:1/w_240,c_limit/Schulman-Durang-Postscript-1.jpg 240w, https://stag-media.newyorker.com/photos/66180bd95644dd27cf389c4c/1:1/w_320,c_limit/Schulman-Durang-Postscript-1.jpg 320w, https://stag-media.newyorker.com/photos/66180bd95644dd27cf389c4c/1:1/w_640,c_limit/Schulman-Durang-Postscript-1.jpg 640w"},lg:{aspectRatio:"1:1",width:1024,url:"https://stag-media.newyorker.com/photos/66180bd95644dd27cf389c4c/1:1/w_1024,c_limit/Schulman-Durang-Postscript-1.jpg",srcset:"https://stag-media.newyorker.com/photos/66180bd95644dd27cf389c4c/1:1/w_120,c_limit/Schulman-Durang-Postscript-1.jpg 120w, https://stag-media.newyorker.com/photos/66180bd95644dd27cf389c4c/1:1/w_240,c_limit/Schulman-Durang-Postscript-1.jpg 240w, https://stag-media.newyorker.com/photos/66180bd95644dd27cf389c4c/1:1/w_320,c_limit/Schulman-Durang-Postscript-1.jpg 320w, https://stag-media.newyorker.com/photos/66180bd95644dd27cf389c4c/1:1/w_640,c_limit/Schulman-Durang-Postscript-1.jpg 640w, https://stag-media.newyorker.com/photos/66180bd95644dd27cf389c4c/1:1/w_960,c_limit/Schulman-Durang-Postscript-1.jpg 960w"},xl:{aspectRatio:"1:1",width:1280,url:"https://stag-media.newyorker.com/photos/66180bd95644dd27cf389c4c/1:1/w_1280,c_limit/Schulman-Durang-Postscript-1.jpg",srcset:"https://stag-media.newyorker.com/photos/66180bd95644dd27cf389c4c/1:1/w_120,c_limit/Schulman-Durang-Postscript-1.jpg 120w, https://stag-media.newyorker.com/photos/66180bd95644dd27cf389c4c/1:1/w_240,c_limit/Schulman-Durang-Postscript-1.jpg 240w, https://stag-media.newyorker.com/photos/66180bd95644dd27cf389c4c/1:1/w_320,c_limit/Schulman-Durang-Postscript-1.jpg 320w, https://stag-media.newyorker.com/photos/66180bd95644dd27cf389c4c/1:1/w_640,c_limit/Schulman-Durang-Postscript-1.jpg 640w, https://stag-media.newyorker.com/photos/66180bd95644dd27cf389c4c/1:1/w_960,c_limit/Schulman-Durang-Postscript-1.jpg 960w, https://stag-media.newyorker.com/photos/66180bd95644dd27cf389c4c/1:1/w_1280,c_limit/Schulman-Durang-Postscript-1.jpg 1280w"},xxl:{aspectRatio:"1:1",width:1600,url:"https://stag-media.newyorker.com/photos/66180bd95644dd27cf389c4c/1:1/w_1600,c_limit/Schulman-Durang-Postscript-1.jpg",srcset:"https://stag-media.newyorker.com/photos/66180bd95644dd27cf389c4c/1:1/w_120,c_limit/Schulman-Durang-Postscript-1.jpg 120w, https://stag-media.newyorker.com/photos/66180bd95644dd27cf389c4c/1:1/w_240,c_limit/Schulman-Durang-Postscript-1.jpg 240w, https://stag-media.newyorker.com/photos/66180bd95644dd27cf389c4c/1:1/w_320,c_limit/Schulman-Durang-Postscript-1.jpg 320w, https://stag-media.newyorker.com/photos/66180bd95644dd27cf389c4c/1:1/w_640,c_limit/Schulman-Durang-Postscript-1.jpg 640w, https://stag-media.newyorker.com/photos/66180bd95644dd27cf389c4c/1:1/w_960,c_limit/Schulman-Durang-Postscript-1.jpg 960w, https://stag-media.newyorker.com/photos/66180bd95644dd27cf389c4c/1:1/w_1280,c_limit/Schulman-Durang-Postscript-1.jpg 1280w, https://stag-media.newyorker.com/photos/66180bd95644dd27cf389c4c/1:1/w_1600,c_limit/Schulman-Durang-Postscript-1.jpg 1600w"}},masterAspectRatio:"2560:1919",segmentedSources:{sm:[{aspectRatio:"1:1",width:768,url:"https://stag-media.newyorker.com/photos/66180bd95644dd27cf389c4c/1:1/w_768,c_limit/Schulman-Durang-Postscript-1.jpg",srcset:"https://stag-media.newyorker.com/photos/66180bd95644dd27cf389c4c/1:1/w_120,c_limit/Schulman-Durang-Postscript-1.jpg 120w, https://stag-media.newyorker.com/photos/66180bd95644dd27cf389c4c/1:1/w_240,c_limit/Schulman-Durang-Postscript-1.jpg 240w, https://stag-media.newyorker.com/photos/66180bd95644dd27cf389c4c/1:1/w_320,c_limit/Schulman-Durang-Postscript-1.jpg 320w, https://stag-media.newyorker.com/photos/66180bd95644dd27cf389c4c/1:1/w_640,c_limit/Schulman-Durang-Postscript-1.jpg 640w"}],lg:[{aspectRatio:"1:1",width:1600,url:"https://stag-media.newyorker.com/photos/66180bd95644dd27cf389c4c/1:1/w_1600,c_limit/Schulman-Durang-Postscript-1.jpg",srcset:"https://stag-media.newyorker.com/photos/66180bd95644dd27cf389c4c/1:1/w_120,c_limit/Schulman-Durang-Postscript-1.jpg 120w, https://stag-media.newyorker.com/photos/66180bd95644dd27cf389c4c/1:1/w_240,c_limit/Schulman-Durang-Postscript-1.jpg 240w, https://stag-media.newyorker.com/photos/66180bd95644dd27cf389c4c/1:1/w_320,c_limit/Schulman-Durang-Postscript-1.jpg 320w, https://stag-media.newyorker.com/photos/66180bd95644dd27cf389c4c/1:1/w_640,c_limit/Schulman-Durang-Postscript-1.jpg 640w, https://stag-media.newyorker.com/photos/66180bd95644dd27cf389c4c/1:1/w_960,c_limit/Schulman-Durang-Postscript-1.jpg 960w, https://stag-media.newyorker.com/photos/66180bd95644dd27cf389c4c/1:1/w_1280,c_limit/Schulman-Durang-Postscript-1.jpg 1280w, https://stag-media.newyorker.com/photos/66180bd95644dd27cf389c4c/1:1/w_1600,c_limit/Schulman-Durang-Postscript-1.jpg 1600w"}]}},imageLabels:[],isSponsored:!1,rubric:{name:"Postscript",url:"/culture/postscript"},signage:null,hasNoFollowOnSyndicated:!1,source:{hed:"Christopher Durang’s Stage Directions for Life",dek:"The Tony-winning playwright’s dark, antic satires were many people’s gateway to theatre. I was one of those people."},showAssetOnly:!1,showLinkedAsset:!1,url:"/culture/postscript/christopher-durangs-stage-directions-for-life",functionalTags:[]},{id:"661544abb8a1e0e7d9401f0f",contributors:{author:{items:[{dangerousBio:'<a href="/contributors/justin-chang">Justin Chang</a> is a film critic at <em>The New Yorker</em>. He also reviews movies for NPR’s “Fresh Air.” Previously, he was the film critic at the Los Angeles <em>Times</em> and chief film critic at <em>Variety</em>. His book “<a href="https://www.amazon.com/FilmCraft-Editing-Justin-Chang/dp/0240818644">FilmCraft: Editing</a>” was published in 2011. Chang serves as chair of the National... <a href="/contributors/justin-chang">Read more</a>',dangerousTitle:'<a href="/contributors/justin-chang">Justin Chang</a> is a film critic at The New Yorker.',name:"Justin Chang",photo:{altText:"",sources:{sm:{aspectRatio:"1:1",width:240,url:"https://stag-media.newyorker.com/photos/65a6d356c84a90f018b40c2f/1:1/w_240,c_limit/justin_chang.png",srcset:"https://stag-media.newyorker.com/photos/65a6d356c84a90f018b40c2f/1:1/w_120,c_limit/justin_chang.png 120w, https://stag-media.newyorker.com/photos/65a6d356c84a90f018b40c2f/1:1/w_240,c_limit/justin_chang.png 240w"},md:{aspectRatio:"1:1",width:768,url:"https://stag-media.newyorker.com/photos/65a6d356c84a90f018b40c2f/1:1/w_768,c_limit/justin_chang.png",srcset:"https://stag-media.newyorker.com/photos/65a6d356c84a90f018b40c2f/1:1/w_120,c_limit/justin_chang.png 120w, https://stag-media.newyorker.com/photos/65a6d356c84a90f018b40c2f/1:1/w_240,c_limit/justin_chang.png 240w, https://stag-media.newyorker.com/photos/65a6d356c84a90f018b40c2f/1:1/w_320,c_limit/justin_chang.png 320w, https://stag-media.newyorker.com/photos/65a6d356c84a90f018b40c2f/1:1/w_640,c_limit/justin_chang.png 640w"},lg:{aspectRatio:"1:1",width:1024,url:"https://stag-media.newyorker.com/photos/65a6d356c84a90f018b40c2f/1:1/w_1024,c_limit/justin_chang.png",srcset:"https://stag-media.newyorker.com/photos/65a6d356c84a90f018b40c2f/1:1/w_120,c_limit/justin_chang.png 120w, https://stag-media.newyorker.com/photos/65a6d356c84a90f018b40c2f/1:1/w_240,c_limit/justin_chang.png 240w, https://stag-media.newyorker.com/photos/65a6d356c84a90f018b40c2f/1:1/w_320,c_limit/justin_chang.png 320w, https://stag-media.newyorker.com/photos/65a6d356c84a90f018b40c2f/1:1/w_640,c_limit/justin_chang.png 640w, https://stag-media.newyorker.com/photos/65a6d356c84a90f018b40c2f/1:1/w_960,c_limit/justin_chang.png 960w"},xl:{aspectRatio:"1:1",width:1280,url:"https://stag-media.newyorker.com/photos/65a6d356c84a90f018b40c2f/1:1/w_1280,c_limit/justin_chang.png",srcset:"https://stag-media.newyorker.com/photos/65a6d356c84a90f018b40c2f/1:1/w_120,c_limit/justin_chang.png 120w, https://stag-media.newyorker.com/photos/65a6d356c84a90f018b40c2f/1:1/w_240,c_limit/justin_chang.png 240w, https://stag-media.newyorker.com/photos/65a6d356c84a90f018b40c2f/1:1/w_320,c_limit/justin_chang.png 320w, https://stag-media.newyorker.com/photos/65a6d356c84a90f018b40c2f/1:1/w_640,c_limit/justin_chang.png 640w, https://stag-media.newyorker.com/photos/65a6d356c84a90f018b40c2f/1:1/w_960,c_limit/justin_chang.png 960w, https://stag-media.newyorker.com/photos/65a6d356c84a90f018b40c2f/1:1/w_1280,c_limit/justin_chang.png 1280w"},xxl:{aspectRatio:"1:1",width:1600,url:"https://stag-media.newyorker.com/photos/65a6d356c84a90f018b40c2f/1:1/w_1600,c_limit/justin_chang.png",srcset:"https://stag-media.newyorker.com/photos/65a6d356c84a90f018b40c2f/1:1/w_120,c_limit/justin_chang.png 120w, https://stag-media.newyorker.com/photos/65a6d356c84a90f018b40c2f/1:1/w_240,c_limit/justin_chang.png 240w, https://stag-media.newyorker.com/photos/65a6d356c84a90f018b40c2f/1:1/w_320,c_limit/justin_chang.png 320w, https://stag-media.newyorker.com/photos/65a6d356c84a90f018b40c2f/1:1/w_640,c_limit/justin_chang.png 640w, https://stag-media.newyorker.com/photos/65a6d356c84a90f018b40c2f/1:1/w_960,c_limit/justin_chang.png 960w, https://stag-media.newyorker.com/photos/65a6d356c84a90f018b40c2f/1:1/w_1280,c_limit/justin_chang.png 1280w, https://stag-media.newyorker.com/photos/65a6d356c84a90f018b40c2f/1:1/w_1600,c_limit/justin_chang.png 1600w"}},segmentedSources:{sm:[{aspectRatio:"1:1",width:768,url:"https://stag-media.newyorker.com/photos/65a6d356c84a90f018b40c2f/1:1/w_768,c_limit/justin_chang.png",srcset:"https://stag-media.newyorker.com/photos/65a6d356c84a90f018b40c2f/1:1/w_120,c_limit/justin_chang.png 120w, https://stag-media.newyorker.com/photos/65a6d356c84a90f018b40c2f/1:1/w_240,c_limit/justin_chang.png 240w, https://stag-media.newyorker.com/photos/65a6d356c84a90f018b40c2f/1:1/w_320,c_limit/justin_chang.png 320w, https://stag-media.newyorker.com/photos/65a6d356c84a90f018b40c2f/1:1/w_640,c_limit/justin_chang.png 640w"}],lg:[{aspectRatio:"1:1",width:1600,url:"https://stag-media.newyorker.com/photos/65a6d356c84a90f018b40c2f/1:1/w_1600,c_limit/justin_chang.png",srcset:"https://stag-media.newyorker.com/photos/65a6d356c84a90f018b40c2f/1:1/w_120,c_limit/justin_chang.png 120w, https://stag-media.newyorker.com/photos/65a6d356c84a90f018b40c2f/1:1/w_240,c_limit/justin_chang.png 240w, https://stag-media.newyorker.com/photos/65a6d356c84a90f018b40c2f/1:1/w_320,c_limit/justin_chang.png 320w, https://stag-media.newyorker.com/photos/65a6d356c84a90f018b40c2f/1:1/w_640,c_limit/justin_chang.png 640w, https://stag-media.newyorker.com/photos/65a6d356c84a90f018b40c2f/1:1/w_960,c_limit/justin_chang.png 960w, https://stag-media.newyorker.com/photos/65a6d356c84a90f018b40c2f/1:1/w_1280,c_limit/justin_chang.png 1280w, https://stag-media.newyorker.com/photos/65a6d356c84a90f018b40c2f/1:1/w_1600,c_limit/justin_chang.png 1600w"}]}},socialMedia:[],url:"/contributors/justin-chang"}]}},contentType:"article",copilotID:"661544abb8a1e0e7d9401f0f",contentId:"661d9ee96b61c4bc07d9d299",dangerousHed:"“Civil War” Presents a Striking but Muddled State of Disunion",dangerousDek:"Kirsten Dunst plays a war photographer in the trenches of Alex Garland’s speculative dystopian thriller.",date:"April 12, 2024",pubDate:"2024-04-12T10:00:00.000Z",issueDate:"April 22 & 29, 2024",image:{altText:"A woman with a camera with the White House a big fire and soldiers in background",caption:"Kirsten Dunst stars in Alex Garland’s dystopian film.",contentType:"photo",credit:"Illustration by Clay Rodery",id:"6614459db25a03df666d9fad",sources:{sm:{aspectRatio:"1:1",width:240,url:"https://stag-media.newyorker.com/photos/6614459db25a03df666d9fad/1:1/w_240,c_limit/r44134.jpg",srcset:"https://stag-media.newyorker.com/photos/6614459db25a03df666d9fad/1:1/w_120,c_limit/r44134.jpg 120w, https://stag-media.newyorker.com/photos/6614459db25a03df666d9fad/1:1/w_240,c_limit/r44134.jpg 240w"},md:{aspectRatio:"1:1",width:768,url:"https://stag-media.newyorker.com/photos/6614459db25a03df666d9fad/1:1/w_768,c_limit/r44134.jpg",srcset:"https://stag-media.newyorker.com/photos/6614459db25a03df666d9fad/1:1/w_120,c_limit/r44134.jpg 120w, https://stag-media.newyorker.com/photos/6614459db25a03df666d9fad/1:1/w_240,c_limit/r44134.jpg 240w, https://stag-media.newyorker.com/photos/6614459db25a03df666d9fad/1:1/w_320,c_limit/r44134.jpg 320w, https://stag-media.newyorker.com/photos/6614459db25a03df666d9fad/1:1/w_640,c_limit/r44134.jpg 640w"},lg:{aspectRatio:"1:1",width:1024,url:"https://stag-media.newyorker.com/photos/6614459db25a03df666d9fad/1:1/w_1024,c_limit/r44134.jpg",srcset:"https://stag-media.newyorker.com/photos/6614459db25a03df666d9fad/1:1/w_120,c_limit/r44134.jpg 120w, https://stag-media.newyorker.com/photos/6614459db25a03df666d9fad/1:1/w_240,c_limit/r44134.jpg 240w, https://stag-media.newyorker.com/photos/6614459db25a03df666d9fad/1:1/w_320,c_limit/r44134.jpg 320w, https://stag-media.newyorker.com/photos/6614459db25a03df666d9fad/1:1/w_640,c_limit/r44134.jpg 640w, https://stag-media.newyorker.com/photos/6614459db25a03df666d9fad/1:1/w_960,c_limit/r44134.jpg 960w"},xl:{aspectRatio:"1:1",width:1280,url:"https://stag-media.newyorker.com/photos/6614459db25a03df666d9fad/1:1/w_1280,c_limit/r44134.jpg",srcset:"https://stag-media.newyorker.com/photos/6614459db25a03df666d9fad/1:1/w_120,c_limit/r44134.jpg 120w, https://stag-media.newyorker.com/photos/6614459db25a03df666d9fad/1:1/w_240,c_limit/r44134.jpg 240w, https://stag-media.newyorker.com/photos/6614459db25a03df666d9fad/1:1/w_320,c_limit/r44134.jpg 320w, https://stag-media.newyorker.com/photos/6614459db25a03df666d9fad/1:1/w_640,c_limit/r44134.jpg 640w, https://stag-media.newyorker.com/photos/6614459db25a03df666d9fad/1:1/w_960,c_limit/r44134.jpg 960w, https://stag-media.newyorker.com/photos/6614459db25a03df666d9fad/1:1/w_1280,c_limit/r44134.jpg 1280w"},xxl:{aspectRatio:"1:1",width:1600,url:"https://stag-media.newyorker.com/photos/6614459db25a03df666d9fad/1:1/w_1600,c_limit/r44134.jpg",srcset:"https://stag-media.newyorker.com/photos/6614459db25a03df666d9fad/1:1/w_120,c_limit/r44134.jpg 120w, https://stag-media.newyorker.com/photos/6614459db25a03df666d9fad/1:1/w_240,c_limit/r44134.jpg 240w, https://stag-media.newyorker.com/photos/6614459db25a03df666d9fad/1:1/w_320,c_limit/r44134.jpg 320w, https://stag-media.newyorker.com/photos/6614459db25a03df666d9fad/1:1/w_640,c_limit/r44134.jpg 640w, https://stag-media.newyorker.com/photos/6614459db25a03df666d9fad/1:1/w_960,c_limit/r44134.jpg 960w, https://stag-media.newyorker.com/photos/6614459db25a03df666d9fad/1:1/w_1280,c_limit/r44134.jpg 1280w, https://stag-media.newyorker.com/photos/6614459db25a03df666d9fad/1:1/w_1600,c_limit/r44134.jpg 1600w"}},masterAspectRatio:"2550:1643",segmentedSources:{sm:[{aspectRatio:"1:1",width:768,url:"https://stag-media.newyorker.com/photos/6614459db25a03df666d9fad/1:1/w_768,c_limit/r44134.jpg",srcset:"https://stag-media.newyorker.com/photos/6614459db25a03df666d9fad/1:1/w_120,c_limit/r44134.jpg 120w, https://stag-media.newyorker.com/photos/6614459db25a03df666d9fad/1:1/w_240,c_limit/r44134.jpg 240w, https://stag-media.newyorker.com/photos/6614459db25a03df666d9fad/1:1/w_320,c_limit/r44134.jpg 320w, https://stag-media.newyorker.com/photos/6614459db25a03df666d9fad/1:1/w_640,c_limit/r44134.jpg 640w"}],lg:[{aspectRatio:"1:1",width:1600,url:"https://stag-media.newyorker.com/photos/6614459db25a03df666d9fad/1:1/w_1600,c_limit/r44134.jpg",srcset:"https://stag-media.newyorker.com/photos/6614459db25a03df666d9fad/1:1/w_120,c_limit/r44134.jpg 120w, https://stag-media.newyorker.com/photos/6614459db25a03df666d9fad/1:1/w_240,c_limit/r44134.jpg 240w, https://stag-media.newyorker.com/photos/6614459db25a03df666d9fad/1:1/w_320,c_limit/r44134.jpg 320w, https://stag-media.newyorker.com/photos/6614459db25a03df666d9fad/1:1/w_640,c_limit/r44134.jpg 640w, https://stag-media.newyorker.com/photos/6614459db25a03df666d9fad/1:1/w_960,c_limit/r44134.jpg 960w, https://stag-media.newyorker.com/photos/6614459db25a03df666d9fad/1:1/w_1280,c_limit/r44134.jpg 1280w, https://stag-media.newyorker.com/photos/6614459db25a03df666d9fad/1:1/w_1600,c_limit/r44134.jpg 1600w"}]}},imageLabels:[],isSponsored:!1,rubric:{name:"The Current Cinema",url:"/magazine/the-current-cinema"},signage:null,hasNoFollowOnSyndicated:!1,source:{hed:"“Civil War” Presents a Striking but Muddled State of Disunion",dek:"Kirsten Dunst plays a war photographer in the trenches of Alex Garland’s speculative dystopian thriller."},showAssetOnly:!1,showLinkedAsset:!1,url:"/magazine/2024/04/22/civil-war-movie-review",functionalTags:[]},{id:"661544858cad32cd6c651a1f",contributors:{author:{items:[{dangerousBio:'<a href="/contributors/amanda-petrusich">Amanda Petrusich</a> is a staff writer at <em>The New Yorker</em> and the author of three books. She is the recipient of a Guggenheim Fellowship in nonfiction and has been nominated for a Grammy Award. Her criticism and features have appeared in the New York <em>Times</em>, the <em>Oxford American</em>, <em>Spin</em>, Pitchfork,... <a href="/contributors/amanda-petrusich">Read more</a>',dangerousTitle:'<a href="/contributors/amanda-petrusich">Amanda Petrusich</a> is a staff writer at <em>The New Yorker</em> and the author of “<a href="https://www.amazon.com/Not-Sell-Any-Price-Obsessive/dp/145166706X">Do Not Sell at Any Price: The Wild, Obsessive Hunt for the World’s Rarest 78rpm Records</a>.”',name:"Amanda Petrusich",photo:{altText:"",sources:{sm:{aspectRatio:"1:1",width:240,url:"https://stag-media.newyorker.com/photos/59097b8bebe912338a378689/1:1/w_240,c_limit/petrusich-amanda.png",srcset:"https://stag-media.newyorker.com/photos/59097b8bebe912338a378689/1:1/w_120,c_limit/petrusich-amanda.png 120w, https://stag-media.newyorker.com/photos/59097b8bebe912338a378689/1:1/w_240,c_limit/petrusich-amanda.png 240w"},md:{aspectRatio:"1:1",width:768,url:"https://stag-media.newyorker.com/photos/59097b8bebe912338a378689/1:1/w_768,c_limit/petrusich-amanda.png",srcset:"https://stag-media.newyorker.com/photos/59097b8bebe912338a378689/1:1/w_120,c_limit/petrusich-amanda.png 120w, https://stag-media.newyorker.com/photos/59097b8bebe912338a378689/1:1/w_240,c_limit/petrusich-amanda.png 240w, https://stag-media.newyorker.com/photos/59097b8bebe912338a378689/1:1/w_320,c_limit/petrusich-amanda.png 320w, https://stag-media.newyorker.com/photos/59097b8bebe912338a378689/1:1/w_640,c_limit/petrusich-amanda.png 640w"},lg:{aspectRatio:"1:1",width:1024,url:"https://stag-media.newyorker.com/photos/59097b8bebe912338a378689/1:1/w_1024,c_limit/petrusich-amanda.png",srcset:"https://stag-media.newyorker.com/photos/59097b8bebe912338a378689/1:1/w_120,c_limit/petrusich-amanda.png 120w, https://stag-media.newyorker.com/photos/59097b8bebe912338a378689/1:1/w_240,c_limit/petrusich-amanda.png 240w, https://stag-media.newyorker.com/photos/59097b8bebe912338a378689/1:1/w_320,c_limit/petrusich-amanda.png 320w, https://stag-media.newyorker.com/photos/59097b8bebe912338a378689/1:1/w_640,c_limit/petrusich-amanda.png 640w, https://stag-media.newyorker.com/photos/59097b8bebe912338a378689/1:1/w_960,c_limit/petrusich-amanda.png 960w"},xl:{aspectRatio:"1:1",width:1280,url:"https://stag-media.newyorker.com/photos/59097b8bebe912338a378689/1:1/w_1280,c_limit/petrusich-amanda.png",srcset:"https://stag-media.newyorker.com/photos/59097b8bebe912338a378689/1:1/w_120,c_limit/petrusich-amanda.png 120w, https://stag-media.newyorker.com/photos/59097b8bebe912338a378689/1:1/w_240,c_limit/petrusich-amanda.png 240w, https://stag-media.newyorker.com/photos/59097b8bebe912338a378689/1:1/w_320,c_limit/petrusich-amanda.png 320w, https://stag-media.newyorker.com/photos/59097b8bebe912338a378689/1:1/w_640,c_limit/petrusich-amanda.png 640w, https://stag-media.newyorker.com/photos/59097b8bebe912338a378689/1:1/w_960,c_limit/petrusich-amanda.png 960w, https://stag-media.newyorker.com/photos/59097b8bebe912338a378689/1:1/w_1280,c_limit/petrusich-amanda.png 1280w"},xxl:{aspectRatio:"1:1",width:1600,url:"https://stag-media.newyorker.com/photos/59097b8bebe912338a378689/1:1/w_1600,c_limit/petrusich-amanda.png",srcset:"https://stag-media.newyorker.com/photos/59097b8bebe912338a378689/1:1/w_120,c_limit/petrusich-amanda.png 120w, https://stag-media.newyorker.com/photos/59097b8bebe912338a378689/1:1/w_240,c_limit/petrusich-amanda.png 240w, https://stag-media.newyorker.com/photos/59097b8bebe912338a378689/1:1/w_320,c_limit/petrusich-amanda.png 320w, https://stag-media.newyorker.com/photos/59097b8bebe912338a378689/1:1/w_640,c_limit/petrusich-amanda.png 640w, https://stag-media.newyorker.com/photos/59097b8bebe912338a378689/1:1/w_960,c_limit/petrusich-amanda.png 960w, https://stag-media.newyorker.com/photos/59097b8bebe912338a378689/1:1/w_1280,c_limit/petrusich-amanda.png 1280w, https://stag-media.newyorker.com/photos/59097b8bebe912338a378689/1:1/w_1600,c_limit/petrusich-amanda.png 1600w"}},segmentedSources:{sm:[{aspectRatio:"1:1",width:768,url:"https://stag-media.newyorker.com/photos/59097b8bebe912338a378689/1:1/w_768,c_limit/petrusich-amanda.png",srcset:"https://stag-media.newyorker.com/photos/59097b8bebe912338a378689/1:1/w_120,c_limit/petrusich-amanda.png 120w, https://stag-media.newyorker.com/photos/59097b8bebe912338a378689/1:1/w_240,c_limit/petrusich-amanda.png 240w, https://stag-media.newyorker.com/photos/59097b8bebe912338a378689/1:1/w_320,c_limit/petrusich-amanda.png 320w, https://stag-media.newyorker.com/photos/59097b8bebe912338a378689/1:1/w_640,c_limit/petrusich-amanda.png 640w"}],lg:[{aspectRatio:"1:1",width:1600,url:"https://stag-media.newyorker.com/photos/59097b8bebe912338a378689/1:1/w_1600,c_limit/petrusich-amanda.png",srcset:"https://stag-media.newyorker.com/photos/59097b8bebe912338a378689/1:1/w_120,c_limit/petrusich-amanda.png 120w, https://stag-media.newyorker.com/photos/59097b8bebe912338a378689/1:1/w_240,c_limit/petrusich-amanda.png 240w, https://stag-media.newyorker.com/photos/59097b8bebe912338a378689/1:1/w_320,c_limit/petrusich-amanda.png 320w, https://stag-media.newyorker.com/photos/59097b8bebe912338a378689/1:1/w_640,c_limit/petrusich-amanda.png 640w, https://stag-media.newyorker.com/photos/59097b8bebe912338a378689/1:1/w_960,c_limit/petrusich-amanda.png 960w, https://stag-media.newyorker.com/photos/59097b8bebe912338a378689/1:1/w_1280,c_limit/petrusich-amanda.png 1280w, https://stag-media.newyorker.com/photos/59097b8bebe912338a378689/1:1/w_1600,c_limit/petrusich-amanda.png 1600w"}]}},socialMedia:[],url:"/contributors/amanda-petrusich"}]}},contentType:"article",copilotID:"661544858cad32cd6c651a1f",contentId:"661d9ee96b61c4bc07d9d299",dangerousHed:"Olivia Rodrigo’s Relatable Superstardom on the Guts Tour",dangerousDek:"The pop star appears to revel in pleasure&#8212;even when she knows that whatever it is she’s thirsting after will probably get her into trouble.",date:"April 15, 2024",pubDate:"2024-04-15T10:00:00.000Z",issueDate:"April 22 & 29, 2024",image:{altText:"A side portrait of Olivia Rodrigo with a heart pierced with gold glitter swords behind her. There is checkered...",caption:"Who among us has not muttered, “Fuck it, it’s fine,” and run directly toward the wrong person, as Rodrigo gleefully recounts doing?",contentType:"photo",credit:"Illustration by K. Wroten",id:"661585f7adefcf7226d23bb0",sources:{sm:{aspectRatio:"1:1",width:240,url:"https://stag-media.newyorker.com/photos/661585f7adefcf7226d23bb0/1:1/w_240,c_limit/r44131.jpg",srcset:"https://stag-media.newyorker.com/photos/661585f7adefcf7226d23bb0/1:1/w_120,c_limit/r44131.jpg 120w, https://stag-media.newyorker.com/photos/661585f7adefcf7226d23bb0/1:1/w_240,c_limit/r44131.jpg 240w"},md:{aspectRatio:"1:1",width:768,url:"https://stag-media.newyorker.com/photos/661585f7adefcf7226d23bb0/1:1/w_768,c_limit/r44131.jpg",srcset:"https://stag-media.newyorker.com/photos/661585f7adefcf7226d23bb0/1:1/w_120,c_limit/r44131.jpg 120w, https://stag-media.newyorker.com/photos/661585f7adefcf7226d23bb0/1:1/w_240,c_limit/r44131.jpg 240w, https://stag-media.newyorker.com/photos/661585f7adefcf7226d23bb0/1:1/w_320,c_limit/r44131.jpg 320w, https://stag-media.newyorker.com/photos/661585f7adefcf7226d23bb0/1:1/w_640,c_limit/r44131.jpg 640w"},lg:{aspectRatio:"1:1",width:1024,url:"https://stag-media.newyorker.com/photos/661585f7adefcf7226d23bb0/1:1/w_1024,c_limit/r44131.jpg",srcset:"https://stag-media.newyorker.com/photos/661585f7adefcf7226d23bb0/1:1/w_120,c_limit/r44131.jpg 120w, https://stag-media.newyorker.com/photos/661585f7adefcf7226d23bb0/1:1/w_240,c_limit/r44131.jpg 240w, https://stag-media.newyorker.com/photos/661585f7adefcf7226d23bb0/1:1/w_320,c_limit/r44131.jpg 320w, https://stag-media.newyorker.com/photos/661585f7adefcf7226d23bb0/1:1/w_640,c_limit/r44131.jpg 640w, https://stag-media.newyorker.com/photos/661585f7adefcf7226d23bb0/1:1/w_960,c_limit/r44131.jpg 960w"},xl:{aspectRatio:"1:1",width:1280,url:"https://stag-media.newyorker.com/photos/661585f7adefcf7226d23bb0/1:1/w_1280,c_limit/r44131.jpg",srcset:"https://stag-media.newyorker.com/photos/661585f7adefcf7226d23bb0/1:1/w_120,c_limit/r44131.jpg 120w, https://stag-media.newyorker.com/photos/661585f7adefcf7226d23bb0/1:1/w_240,c_limit/r44131.jpg 240w, https://stag-media.newyorker.com/photos/661585f7adefcf7226d23bb0/1:1/w_320,c_limit/r44131.jpg 320w, https://stag-media.newyorker.com/photos/661585f7adefcf7226d23bb0/1:1/w_640,c_limit/r44131.jpg 640w, https://stag-media.newyorker.com/photos/661585f7adefcf7226d23bb0/1:1/w_960,c_limit/r44131.jpg 960w, https://stag-media.newyorker.com/photos/661585f7adefcf7226d23bb0/1:1/w_1280,c_limit/r44131.jpg 1280w"},xxl:{aspectRatio:"1:1",width:1600,url:"https://stag-media.newyorker.com/photos/661585f7adefcf7226d23bb0/1:1/w_1600,c_limit/r44131.jpg",srcset:"https://stag-media.newyorker.com/photos/661585f7adefcf7226d23bb0/1:1/w_120,c_limit/r44131.jpg 120w, https://stag-media.newyorker.com/photos/661585f7adefcf7226d23bb0/1:1/w_240,c_limit/r44131.jpg 240w, https://stag-media.newyorker.com/photos/661585f7adefcf7226d23bb0/1:1/w_320,c_limit/r44131.jpg 320w, https://stag-media.newyorker.com/photos/661585f7adefcf7226d23bb0/1:1/w_640,c_limit/r44131.jpg 640w, https://stag-media.newyorker.com/photos/661585f7adefcf7226d23bb0/1:1/w_960,c_limit/r44131.jpg 960w, https://stag-media.newyorker.com/photos/661585f7adefcf7226d23bb0/1:1/w_1280,c_limit/r44131.jpg 1280w, https://stag-media.newyorker.com/photos/661585f7adefcf7226d23bb0/1:1/w_1600,c_limit/r44131.jpg 1600w"}},masterAspectRatio:"1500:1920",segmentedSources:{sm:[{aspectRatio:"1:1",width:768,url:"https://stag-media.newyorker.com/photos/661585f7adefcf7226d23bb0/1:1/w_768,c_limit/r44131.jpg",srcset:"https://stag-media.newyorker.com/photos/661585f7adefcf7226d23bb0/1:1/w_120,c_limit/r44131.jpg 120w, https://stag-media.newyorker.com/photos/661585f7adefcf7226d23bb0/1:1/w_240,c_limit/r44131.jpg 240w, https://stag-media.newyorker.com/photos/661585f7adefcf7226d23bb0/1:1/w_320,c_limit/r44131.jpg 320w, https://stag-media.newyorker.com/photos/661585f7adefcf7226d23bb0/1:1/w_640,c_limit/r44131.jpg 640w"}],lg:[{aspectRatio:"1:1",width:1600,url:"https://stag-media.newyorker.com/photos/661585f7adefcf7226d23bb0/1:1/w_1600,c_limit/r44131.jpg",srcset:"https://stag-media.newyorker.com/photos/661585f7adefcf7226d23bb0/1:1/w_120,c_limit/r44131.jpg 120w, https://stag-media.newyorker.com/photos/661585f7adefcf7226d23bb0/1:1/w_240,c_limit/r44131.jpg 240w, https://stag-media.newyorker.com/photos/661585f7adefcf7226d23bb0/1:1/w_320,c_limit/r44131.jpg 320w, https://stag-media.newyorker.com/photos/661585f7adefcf7226d23bb0/1:1/w_640,c_limit/r44131.jpg 640w, https://stag-media.newyorker.com/photos/661585f7adefcf7226d23bb0/1:1/w_960,c_limit/r44131.jpg 960w, https://stag-media.newyorker.com/photos/661585f7adefcf7226d23bb0/1:1/w_1280,c_limit/r44131.jpg 1280w, https://stag-media.newyorker.com/photos/661585f7adefcf7226d23bb0/1:1/w_1600,c_limit/r44131.jpg 1600w"}]}},imageLabels:[],isSponsored:!1,rubric:{name:"Pop Music",url:"/magazine/pop-music"},signage:null,hasNoFollowOnSyndicated:!1,source:{hed:"Olivia Rodrigo’s Relatable Superstardom on the Guts Tour",dek:"The pop star appears to revel in pleasure—even when she knows that whatever it is she’s thirsting after will probably get her into trouble."},showAssetOnly:!1,showLinkedAsset:!1,url:"/magazine/2024/04/22/guts-tour-olivia-rodrigo-music-review",functionalTags:[]},{id:"65242b07b4c72cac9903c5ee",contributors:{author:{items:[{dangerousBio:'<a href="/contributors/louis-menand">Louis Menand</a> has contributed to <em>The New Yorker</em> since 1991, and has been a staff writer since 2001. His book “<a href="https://www.amazon.com/dp/0374528497/?ots=1&amp;slotNum=0&amp;imprToken=30bf99ac-9e29-7000-98c&amp;tag=thneyo0f-20">The Metaphysical Club</a>” was awarded the 2002 Pulitzer Prize for history and the Francis Parkman Prize from the Society of American Historians. His book “[The Free World: Art and Thought... <a href="/contributors/louis-menand">Read more</a>',dangerousTitle:'<a href="/contributors/louis-menand">Louis Menand</a> is a staff writer at The New Yorker. His most recent book is “<a href="https://www.amazon.com/Free-World-Art-Thought-Cold/dp/0374158452">The Free World: Art and Thought in the Cold War</a>.”',name:"Louis Menand",photo:{altText:"",sources:{sm:{aspectRatio:"1:1",width:240,url:"https://stag-media.newyorker.com/photos/5948725b55a93b3a4cb247ce/1:1/w_240,c_limit/menand-louis.png",srcset:"https://stag-media.newyorker.com/photos/5948725b55a93b3a4cb247ce/1:1/w_120,c_limit/menand-louis.png 120w, https://stag-media.newyorker.com/photos/5948725b55a93b3a4cb247ce/1:1/w_240,c_limit/menand-louis.png 240w"},md:{aspectRatio:"1:1",width:768,url:"https://stag-media.newyorker.com/photos/5948725b55a93b3a4cb247ce/1:1/w_768,c_limit/menand-louis.png",srcset:"https://stag-media.newyorker.com/photos/5948725b55a93b3a4cb247ce/1:1/w_120,c_limit/menand-louis.png 120w, https://stag-media.newyorker.com/photos/5948725b55a93b3a4cb247ce/1:1/w_240,c_limit/menand-louis.png 240w, https://stag-media.newyorker.com/photos/5948725b55a93b3a4cb247ce/1:1/w_320,c_limit/menand-louis.png 320w, https://stag-media.newyorker.com/photos/5948725b55a93b3a4cb247ce/1:1/w_640,c_limit/menand-louis.png 640w"},lg:{aspectRatio:"1:1",width:1024,url:"https://stag-media.newyorker.com/photos/5948725b55a93b3a4cb247ce/1:1/w_1024,c_limit/menand-louis.png",srcset:"https://stag-media.newyorker.com/photos/5948725b55a93b3a4cb247ce/1:1/w_120,c_limit/menand-louis.png 120w, https://stag-media.newyorker.com/photos/5948725b55a93b3a4cb247ce/1:1/w_240,c_limit/menand-louis.png 240w, https://stag-media.newyorker.com/photos/5948725b55a93b3a4cb247ce/1:1/w_320,c_limit/menand-louis.png 320w, https://stag-media.newyorker.com/photos/5948725b55a93b3a4cb247ce/1:1/w_640,c_limit/menand-louis.png 640w, https://stag-media.newyorker.com/photos/5948725b55a93b3a4cb247ce/1:1/w_960,c_limit/menand-louis.png 960w"},xl:{aspectRatio:"1:1",width:1280,url:"https://stag-media.newyorker.com/photos/5948725b55a93b3a4cb247ce/1:1/w_1280,c_limit/menand-louis.png",srcset:"https://stag-media.newyorker.com/photos/5948725b55a93b3a4cb247ce/1:1/w_120,c_limit/menand-louis.png 120w, https://stag-media.newyorker.com/photos/5948725b55a93b3a4cb247ce/1:1/w_240,c_limit/menand-louis.png 240w, https://stag-media.newyorker.com/photos/5948725b55a93b3a4cb247ce/1:1/w_320,c_limit/menand-louis.png 320w, https://stag-media.newyorker.com/photos/5948725b55a93b3a4cb247ce/1:1/w_640,c_limit/menand-louis.png 640w, https://stag-media.newyorker.com/photos/5948725b55a93b3a4cb247ce/1:1/w_960,c_limit/menand-louis.png 960w, https://stag-media.newyorker.com/photos/5948725b55a93b3a4cb247ce/1:1/w_1280,c_limit/menand-louis.png 1280w"},xxl:{aspectRatio:"1:1",width:1600,url:"https://stag-media.newyorker.com/photos/5948725b55a93b3a4cb247ce/1:1/w_1600,c_limit/menand-louis.png",srcset:"https://stag-media.newyorker.com/photos/5948725b55a93b3a4cb247ce/1:1/w_120,c_limit/menand-louis.png 120w, https://stag-media.newyorker.com/photos/5948725b55a93b3a4cb247ce/1:1/w_240,c_limit/menand-louis.png 240w, https://stag-media.newyorker.com/photos/5948725b55a93b3a4cb247ce/1:1/w_320,c_limit/menand-louis.png 320w, https://stag-media.newyorker.com/photos/5948725b55a93b3a4cb247ce/1:1/w_640,c_limit/menand-louis.png 640w, https://stag-media.newyorker.com/photos/5948725b55a93b3a4cb247ce/1:1/w_960,c_limit/menand-louis.png 960w, https://stag-media.newyorker.com/photos/5948725b55a93b3a4cb247ce/1:1/w_1280,c_limit/menand-louis.png 1280w, https://stag-media.newyorker.com/photos/5948725b55a93b3a4cb247ce/1:1/w_1600,c_limit/menand-louis.png 1600w"}},segmentedSources:{sm:[{aspectRatio:"1:1",width:768,url:"https://stag-media.newyorker.com/photos/5948725b55a93b3a4cb247ce/1:1/w_768,c_limit/menand-louis.png",srcset:"https://stag-media.newyorker.com/photos/5948725b55a93b3a4cb247ce/1:1/w_120,c_limit/menand-louis.png 120w, https://stag-media.newyorker.com/photos/5948725b55a93b3a4cb247ce/1:1/w_240,c_limit/menand-louis.png 240w, https://stag-media.newyorker.com/photos/5948725b55a93b3a4cb247ce/1:1/w_320,c_limit/menand-louis.png 320w, https://stag-media.newyorker.com/photos/5948725b55a93b3a4cb247ce/1:1/w_640,c_limit/menand-louis.png 640w"}],lg:[{aspectRatio:"1:1",width:1600,url:"https://stag-media.newyorker.com/photos/5948725b55a93b3a4cb247ce/1:1/w_1600,c_limit/menand-louis.png",srcset:"https://stag-media.newyorker.com/photos/5948725b55a93b3a4cb247ce/1:1/w_120,c_limit/menand-louis.png 120w, https://stag-media.newyorker.com/photos/5948725b55a93b3a4cb247ce/1:1/w_240,c_limit/menand-louis.png 240w, https://stag-media.newyorker.com/photos/5948725b55a93b3a4cb247ce/1:1/w_320,c_limit/menand-louis.png 320w, https://stag-media.newyorker.com/photos/5948725b55a93b3a4cb247ce/1:1/w_640,c_limit/menand-louis.png 640w, https://stag-media.newyorker.com/photos/5948725b55a93b3a4cb247ce/1:1/w_960,c_limit/menand-louis.png 960w, https://stag-media.newyorker.com/photos/5948725b55a93b3a4cb247ce/1:1/w_1280,c_limit/menand-louis.png 1280w, https://stag-media.newyorker.com/photos/5948725b55a93b3a4cb247ce/1:1/w_1600,c_limit/menand-louis.png 1600w"}]}},socialMedia:[],url:"/contributors/louis-menand"}]}},contentType:"article",copilotID:"65242b07b4c72cac9903c5ee",contentId:"661d9ee96b61c4bc07d9d299",dangerousHed:"When Preachers Were Rock Stars",dangerousDek:"A classic <em>New Yorker</em> account of the Henry Ward Beecher adultery trial recalls a time in America that seems both incomprehensible and familiar.",date:"April 14, 2024",pubDate:"2024-04-14T10:00:00.000Z",issueDate:"",image:{altText:"Black and white photograph of Henry Ward Beecher sitting down in a suit",caption:"",contentType:"photo",credit:"Photograph by Mathew Brady / Alamy",id:"652d6c3f97b08b2a82692228",sources:{sm:{aspectRatio:"1:1",width:240,url:"https://stag-media.newyorker.com/photos/652d6c3f97b08b2a82692228/1:1/w_240,c_limit/Menand-Henry-Ward-Beecher.jpg",srcset:"https://stag-media.newyorker.com/photos/652d6c3f97b08b2a82692228/1:1/w_120,c_limit/Menand-Henry-Ward-Beecher.jpg 120w, https://stag-media.newyorker.com/photos/652d6c3f97b08b2a82692228/1:1/w_240,c_limit/Menand-Henry-Ward-Beecher.jpg 240w"},md:{aspectRatio:"1:1",width:768,url:"https://stag-media.newyorker.com/photos/652d6c3f97b08b2a82692228/1:1/w_768,c_limit/Menand-Henry-Ward-Beecher.jpg",srcset:"https://stag-media.newyorker.com/photos/652d6c3f97b08b2a82692228/1:1/w_120,c_limit/Menand-Henry-Ward-Beecher.jpg 120w, https://stag-media.newyorker.com/photos/652d6c3f97b08b2a82692228/1:1/w_240,c_limit/Menand-Henry-Ward-Beecher.jpg 240w, https://stag-media.newyorker.com/photos/652d6c3f97b08b2a82692228/1:1/w_320,c_limit/Menand-Henry-Ward-Beecher.jpg 320w, https://stag-media.newyorker.com/photos/652d6c3f97b08b2a82692228/1:1/w_640,c_limit/Menand-Henry-Ward-Beecher.jpg 640w"},lg:{aspectRatio:"1:1",width:1024,url:"https://stag-media.newyorker.com/photos/652d6c3f97b08b2a82692228/1:1/w_1024,c_limit/Menand-Henry-Ward-Beecher.jpg",srcset:"https://stag-media.newyorker.com/photos/652d6c3f97b08b2a82692228/1:1/w_120,c_limit/Menand-Henry-Ward-Beecher.jpg 120w, https://stag-media.newyorker.com/photos/652d6c3f97b08b2a82692228/1:1/w_240,c_limit/Menand-Henry-Ward-Beecher.jpg 240w, https://stag-media.newyorker.com/photos/652d6c3f97b08b2a82692228/1:1/w_320,c_limit/Menand-Henry-Ward-Beecher.jpg 320w, https://stag-media.newyorker.com/photos/652d6c3f97b08b2a82692228/1:1/w_640,c_limit/Menand-Henry-Ward-Beecher.jpg 640w, https://stag-media.newyorker.com/photos/652d6c3f97b08b2a82692228/1:1/w_960,c_limit/Menand-Henry-Ward-Beecher.jpg 960w"},xl:{aspectRatio:"1:1",width:1280,url:"https://stag-media.newyorker.com/photos/652d6c3f97b08b2a82692228/1:1/w_1280,c_limit/Menand-Henry-Ward-Beecher.jpg",srcset:"https://stag-media.newyorker.com/photos/652d6c3f97b08b2a82692228/1:1/w_120,c_limit/Menand-Henry-Ward-Beecher.jpg 120w, https://stag-media.newyorker.com/photos/652d6c3f97b08b2a82692228/1:1/w_240,c_limit/Menand-Henry-Ward-Beecher.jpg 240w, https://stag-media.newyorker.com/photos/652d6c3f97b08b2a82692228/1:1/w_320,c_limit/Menand-Henry-Ward-Beecher.jpg 320w, https://stag-media.newyorker.com/photos/652d6c3f97b08b2a82692228/1:1/w_640,c_limit/Menand-Henry-Ward-Beecher.jpg 640w, https://stag-media.newyorker.com/photos/652d6c3f97b08b2a82692228/1:1/w_960,c_limit/Menand-Henry-Ward-Beecher.jpg 960w, https://stag-media.newyorker.com/photos/652d6c3f97b08b2a82692228/1:1/w_1280,c_limit/Menand-Henry-Ward-Beecher.jpg 1280w"},xxl:{aspectRatio:"1:1",width:1600,url:"https://stag-media.newyorker.com/photos/652d6c3f97b08b2a82692228/1:1/w_1600,c_limit/Menand-Henry-Ward-Beecher.jpg",srcset:"https://stag-media.newyorker.com/photos/652d6c3f97b08b2a82692228/1:1/w_120,c_limit/Menand-Henry-Ward-Beecher.jpg 120w, https://stag-media.newyorker.com/photos/652d6c3f97b08b2a82692228/1:1/w_240,c_limit/Menand-Henry-Ward-Beecher.jpg 240w, https://stag-media.newyorker.com/photos/652d6c3f97b08b2a82692228/1:1/w_320,c_limit/Menand-Henry-Ward-Beecher.jpg 320w, https://stag-media.newyorker.com/photos/652d6c3f97b08b2a82692228/1:1/w_640,c_limit/Menand-Henry-Ward-Beecher.jpg 640w, https://stag-media.newyorker.com/photos/652d6c3f97b08b2a82692228/1:1/w_960,c_limit/Menand-Henry-Ward-Beecher.jpg 960w, https://stag-media.newyorker.com/photos/652d6c3f97b08b2a82692228/1:1/w_1280,c_limit/Menand-Henry-Ward-Beecher.jpg 1280w, https://stag-media.newyorker.com/photos/652d6c3f97b08b2a82692228/1:1/w_1600,c_limit/Menand-Henry-Ward-Beecher.jpg 1600w"}},masterAspectRatio:"1718:2560",segmentedSources:{sm:[{aspectRatio:"1:1",width:768,url:"https://stag-media.newyorker.com/photos/652d6c3f97b08b2a82692228/1:1/w_768,c_limit/Menand-Henry-Ward-Beecher.jpg",srcset:"https://stag-media.newyorker.com/photos/652d6c3f97b08b2a82692228/1:1/w_120,c_limit/Menand-Henry-Ward-Beecher.jpg 120w, https://stag-media.newyorker.com/photos/652d6c3f97b08b2a82692228/1:1/w_240,c_limit/Menand-Henry-Ward-Beecher.jpg 240w, https://stag-media.newyorker.com/photos/652d6c3f97b08b2a82692228/1:1/w_320,c_limit/Menand-Henry-Ward-Beecher.jpg 320w, https://stag-media.newyorker.com/photos/652d6c3f97b08b2a82692228/1:1/w_640,c_limit/Menand-Henry-Ward-Beecher.jpg 640w"}],lg:[{aspectRatio:"1:1",width:1600,url:"https://stag-media.newyorker.com/photos/652d6c3f97b08b2a82692228/1:1/w_1600,c_limit/Menand-Henry-Ward-Beecher.jpg",srcset:"https://stag-media.newyorker.com/photos/652d6c3f97b08b2a82692228/1:1/w_120,c_limit/Menand-Henry-Ward-Beecher.jpg 120w, https://stag-media.newyorker.com/photos/652d6c3f97b08b2a82692228/1:1/w_240,c_limit/Menand-Henry-Ward-Beecher.jpg 240w, https://stag-media.newyorker.com/photos/652d6c3f97b08b2a82692228/1:1/w_320,c_limit/Menand-Henry-Ward-Beecher.jpg 320w, https://stag-media.newyorker.com/photos/652d6c3f97b08b2a82692228/1:1/w_640,c_limit/Menand-Henry-Ward-Beecher.jpg 640w, https://stag-media.newyorker.com/photos/652d6c3f97b08b2a82692228/1:1/w_960,c_limit/Menand-Henry-Ward-Beecher.jpg 960w, https://stag-media.newyorker.com/photos/652d6c3f97b08b2a82692228/1:1/w_1280,c_limit/Menand-Henry-Ward-Beecher.jpg 1280w, https://stag-media.newyorker.com/photos/652d6c3f97b08b2a82692228/1:1/w_1600,c_limit/Menand-Henry-Ward-Beecher.jpg 1600w"}]}},imageLabels:[],isSponsored:!1,rubric:{name:"Page-Turner",url:"/books/page-turner"},signage:null,hasNoFollowOnSyndicated:!1,source:{hed:"When Preachers Were Rock Stars",dek:"A classic *New Yorker* account of the Henry Ward Beecher adultery trial recalls a time in America that seems both incomprehensible and familiar."},showAssetOnly:!1,showLinkedAsset:!1,url:"/books/page-turner/when-preachers-were-rock-stars-henry-ward-beecher",functionalTags:["sensitivecontent"]}],index:1,sectionName:"container section"}},79115:(e,t,o)=>{const a=o(8983),{asConfiguredComponent:i}=o(36380);e.exports=i(a,"ForYou")},18798:(e,t,o)=>{const a=o(45697),i=o(67294),r=o(98288),{FullBleedBannerWrapper:n,GridWrapper:s,SectionTitleWrapper:l,SectionDekWrapper:d,FullBleedTextWrapper:m}=o(15104),c=e=>{const{dek:t,fullBleedVisualAsset:o,hed:a,isLazy:c}=e;return i.createElement(n,null,i.createElement(s,null,i.createElement(m,null,a&&i.createElement(l,{as:"h2",dangerouslySetInnerHTML:{__html:a}}),t&&i.createElement(d,{as:"p",dangerouslySetInnerHTML:{__html:t}})),o&&i.createElement(r,{...o,isLazy:c})))};c.propTypes={dek:a.string,fullBleedVisualAsset:a.object,hed:a.string,isLazy:a.bool},c.displayName="FullBleedBanner",e.exports=c},49956:(e,t,o)=>{const{asConfiguredComponent:a}=o(36380),{asThemedComponent:i}=o(3517),r=o(74804);e.exports=i(a(r,"FullBleedBanner"))},15104:(e,t,o)=>{const a=o(51117).default,{BaseText:i}=o(74327),{SpanWrapper:r}=o(89676),{calculateSpacing:n}=o(79720),s=a.div.withConfig({displayName:"FullBleedBannerWrapper"})`
  margin-bottom: ${n(3.2)};
`,l=a.div.withConfig({displayName:"FullBleedTextWrapper"})``,d=a(i).withConfig({displayName:"SectionTitleWrapper"})``;d.defaultProps={colorToken:"colors.interactive.base.white",typeIdentity:"typography.definitions.discovery.hed-feature"};const m=a(i).withConfig({displayName:"SectionDekWrapper"})``;m.defaultProps={colorToken:"colors.consumption.body.inverted.body",typeIdentity:"typography.definitions.globalEditorial.context-primary"};const c=a.div.withConfig({displayName:"GridWrapper"})`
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

  ${l} {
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
`;e.exports={FullBleedBannerWrapper:s,GridWrapper:c,SectionTitleWrapper:d,SectionDekWrapper:m,FullBleedTextWrapper:l}},74804:(e,t,o)=>{const{asVariation:a}=o(95545),i=o(18798);i.Default=a(i,"Default",{}),e.exports=i},74570:(e,t,o)=>{const a=o(67294),i=o(45697),r=o(54617),n=o(26291),{HomepageHeader:s,HomePageDisclaimerWrapper:l,HomePageDisclaimer:d}=o(47909),{trackComponent:m}=o(40199),c=e=>{a.useEffect((()=>{m("HeaderGroup")}),[]);const{bundle:{dangerousBundleDek:t,bundleTitle:o,lede:i,bundleBody:c,hideAffiliateDisclaimer:u,headerChipLinks:p,shouldEnableSubNavigation:g,shouldEnableLede:h,hasDefaultAffiliateDisclaimer:y},navigation:{subchannelLinks:b}}=e;return a.createElement(a.Fragment,null,a.createElement(s,{dangerousHed:o,subHed:t,lede:i,toggleChipsWithLink:p,shouldEnableSubNavigation:g,shouldEnableLede:h,type:"header"}),Boolean(c)&&a.createElement(r,{body:c}),y&&!u&&a.createElement(l,null,a.createElement(d,null)),b?.length>0&&a.createElement(n,{links:b,hasBorders:!0,isCentered:!0,isSlim:!0}))};c.propTypes={bundle:i.object,navigation:i.shape({subchannelLinks:i.arrayOf(i.object)})},e.exports=c},88363:(e,t,o)=>{const{asConfiguredComponent:a}=o(36380),i=o(74570);e.exports=a(i,"HeaderGroup")},51014:(e,t,o)=>{const a=o(45697),i=o(67294),r=o(44031),n=o(32168),{componentTracking:s}=o(28601),{trackComponent:l}=o(40199),{HorizontalListContainer:d,HorizontalListGrid:m,HorizontalListItem:c,HorizontalListTitle:u,HorizontalListWrapper:p}=o(88150),g=({dangerousHed:e,hasDividerAbove:t,hasTopMobilePadding:o,hasTopSpacing:a,hasVerticalRule:g,hideRubricItemSummary:h,items:y,sectionTitleVariation:b,sectionTitleTypeToken:f,shouldEnableDekStyling:w,shouldHideBylines:S,shouldEnableBundleComponentAnalytics:C,shouldThumbnailAlignTop:$,summaryItemVariation:k})=>{i.useEffect((()=>{l("HorizontalList")}),[]);const v=n[b]||n,T=r[k]||r;return y&&y.length>0?i.createElement(p,{"data-testid":"HorizontalListWrapper",hasTopSpacing:a},i.createElement(d,{hasDividerAbove:t},e&&i.createElement(u,{as:v,dangerousHed:e,sectionTitleTypeToken:f}),i.createElement(m,{"data-testid":"HorizontalListGrid"},y.map(((t,a)=>{const r=s.addDataSectionTitleAttribute(C,e,a);return i.createElement(c,{as:T,key:t.copilotID,hedTag:"h3",analyticsDataAttribute:r,...t,hasRule:!1,hasTopMobilePadding:o,hideRubricItemSummary:h,hasVerticalRule:g&&a>0,shouldEnableDekStyling:w,shouldHideBylines:S,shouldThumbnailAlignTop:$})}))))):null};g.propTypes={dangerousHed:a.string,hasDividerAbove:a.bool,hasTopMobilePadding:a.bool,hasTopSpacing:a.bool,hasVerticalRule:a.bool,hideRubricItemSummary:a.bool,items:a.array,sectionTitleTypeToken:a.oneOf(["subhed-section-primary","subhed-section-collection"]),sectionTitleVariation:a.string,shouldEnableBundleComponentAnalytics:a.bool,shouldEnableDekStyling:a.bool,shouldHideBylines:a.bool,shouldThumbnailAlignTop:a.bool,summaryItemVariation:a.string},g.defaultProps={dangerousHed:"",hasDividerAbove:!1,hasTopMobilePadding:!1,hasTopSpacing:!1,hasVerticalRule:!0,hideRubricItemSummary:!1,items:[],sectionTitleTypeToken:"subhed-section-primary",sectionTitleVariation:"LineAboveLineBelowTextCenter",shouldEnableBundleComponentAnalytics:!1,shouldEnableDekStyling:!0,shouldHideBylines:!1,shouldThumbnailAlignTop:!1,summaryItemVariation:"SideBySideThirds"},g.displayName="HorizontalList",e.exports=g},30388:(e,t,o)=>{const{asConfiguredComponent:a}=o(36380);e.exports=a(o(51014),"HorizontalList")},88150:(e,t,o)=>{const a=o(51117).default,{BREAKPOINTS:i}=o(85326),{maxThresholds:r}=o(28657),{calculateSpacing:n,getColorToken:s,getDecoration:l,getTypographyStyles:d,minScreen:m}=o(79720),c=o(48655),{GridItem:u}=o(14134),{SectionTitleHed:p}=o(80577),g=a(c.EvenFourMobileUp).withConfig({displayName:"HorizontalListGrid"})`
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
        background: ${({theme:e})=>s(e,"colors.discovery.body.white.divider")};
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
            background: ${({theme:e})=>s(e,"colors.discovery.body.white.divider")};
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
    border-color: ${({theme:e})=>s(e,"colors.discovery.body.white.divider")};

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
        color: ${({theme:e})=>s(e,"colors.discovery.lead.primary.hed")};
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
      ${({theme:e,shouldEnableDekStyling:t})=>t&&`color: ${s(e,"colors.discovery.body.white.context-tertiary")}`};
    }
  }
`,y=a.div.withConfig({displayName:"HorizontalListTitle"})`
  margin-bottom: ${n(3)};

  ${p} {
    color: ${({theme:e})=>s(e,"colors.discovery.lead.primary.hed")};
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
  --divider-width: ${({theme:e})=>l(e,"dividerWidth")};

  ${({hasDividerAbove:e,theme:t})=>e?`\n    border-top: var(--divider-width) solid ${s(t,"colors.discovery.body.white.divider")};\n    margin-top: ${n(3)};\n\n    ${m(i.md)} {\n      padding-top: ${n(3)};\n    }\n  `:""}
`;e.exports={HorizontalListContainer:f,HorizontalListGrid:g,HorizontalListItem:h,HorizontalListTitle:y,HorizontalListWrapper:b}},24301:(e,t,o)=>{const a=o(45697),i=o(67294),r=o(95761),{trackComponent:n}=o(40199),{LiveStreamEmbedWrapper:s,LiveStreamHed:l}=o(44697),d=({livestreamUrl:e,dangerousHed:t})=>(i.useEffect((()=>{n("LiveStreamEmbed")}),[]),i.createElement(s,null,t&&i.createElement(l,{dangerousHed:t}),i.createElement(r,{url:e,shouldAllowFullScreen:!0,shouldApplyAspectRatio:!0,sandbox:"allow-scripts allow-same-origin",height:"100%",width:"100%",isLazyLoaded:!1})));d.propTypes={dangerousHed:a.string,livestreamUrl:a.string.isRequired},e.exports=d},49689:(e,t,o)=>{e.exports=o(24301)},44697:(e,t,o)=>{const a=o(51117).default,i=o(32168),{calculateSpacing:r}=o(79720),n=a.div.withConfig({displayName:"LiveStreamEmbedWrapper"})`
  margin: 0 auto;
  padding: 0 1.5rem;
  max-width: 720px;
`;n.displayName="LiveStreamEmbedWrapper";const s=a(i.TextCenter).withConfig({displayName:"LiveStreamHed"})`
  margin-bottom: ${r(2)};
  padding-top: ${r(6)};
`;s.displayName="LiveStreamHed",e.exports={LiveStreamEmbedWrapper:n,LiveStreamHed:s}},77858:(e,t,o)=>{const a=o(45697),i=o(67294),{generateId:r}=o(47857),{MultiPackageRow:n}=o(42041),s=e=>{if(!e.children)return null;const{hed:t,dangerousHed:o,container:a,copilotId:s}=e.children.props||{};let l;return t?l=r(e.children.props,"hed"):o?l=r(e.children.props,"dangerousHed"):a?.hed?l=r(e.children.props.container,"hed"):a?.dangerousHed?l=r(e.children.props.container,"dangerousHed"):s?l=s:a?.copilotId&&(l=a.copilotId),i.createElement(n,{...e,id:l},e.children)};s.propTypes={children:a.node},s.displayName="MultiPackageRow",e.exports=s},86753:(e,t,o)=>{const{asConfiguredComponent:a}=o(36380),i=o(77858);e.exports=a(i,"MultiPackageRow")},31162:(e,t,o)=>{const a=o(67294),i=o(45697),r=o(94184),{useIntl:n}=o(5917),s=o(46647),l=o(96306),d=o(35559),{trackComponent:m}=o(40199),{trackingProducts:c}=o(96469),u=o(20589),p=o(81132),g=o(43625),h=o(90204),{PaymentGateway:y}=o(28576),b=o(86596),f=o(74637),w=o(81073),{LinkBanner:S}=o(51837),{NavigationList:C}=o(93210),$=o(49689),k=o(30388),v=o(30279),T=o(98797),x=o(28265),I=o(86345),B=o(75324),E=o(17366),_=o(86667),D=o(94806),H=o(53167),N=o(2863),P=o(81543),M=o(15935).Z,F=o(33946),L=o(46714),A=o(70787),R=o(65135),V=o(611),W=o(50037),O=o(9039),j=o(12731),U=o(93052),G=o(85003),z=o(78740),q=o(63386),K=o(73015),J=o(60486),Z=o(49956),Q=o(86753),Y=o(46098),{PodcastDetailPageSummaryRiver:X}=o(91547),ee=o(83074).Z,{Ticker:te}=o(58980),{findComponentOptions:oe,ProductListingItems:ae}=o(17974),{CMUnitWrapper:ie,DiscoveryQuoteRow:re,EventsListWrapper:ne,MultiPackageContainer:se,MultiPackageReadMore:le,NewsFeedWrapper:de,NewsletterWrapper:me,PromoBoxWrapper:ce,SubTopicDiscoveryWrapper:ue,TickerWrapper:pe,MultipackageNoItemsBlock:ge,MultiPackageBodyWrapperGrid:he,SectionJumpLinksWrapper:ye,UtilityButton:be}=o(42041),fe="row-content",we=o(20835),Se=o(48655),Ce=o(44682),$e=o(86320),ke=o(3973),{minThresholds:ve}=o(28657),Te=o(77343),{RIVER_LAYOUTS:xe}=o(57842),Ie=o(88408),Be=o(79115),Ee=o(7891),_e=o(92727),{trackNewsletterEvent:De}=o(68612),He=()=>()=>a.createElement(y,{group:"ads"},a.createElement(s,{position:"rail"}));function Ne(e,{shouldUseGridForEmbed:t,shouldUseJumpLinksSectionStyleForEmbed:o,shouldShowAdsInMultiPackageBody:i}){const r=t?Se.NarrowContentWithWideAdRail:he;if(i)return a.createElement(we,{FullBleedContentWrapper:r,GeneralContentWrapper:r,RailContent:He(),jsonml:e.body});const n=a.createElement(Y,{copilotId:e.copilotId,body:e.body,dangerousHed:e.dangerousHed,dangerousDek:e.dangerousDek});return o?a.createElement(ye,{className:"verso-section-jump-links-wrapper"},n):n}function Pe(e){return!!e?.items?.length}function Me(e,t,o,i,n={},m={}){const{buttonVariation:c,btnStyle:Y,collageComponentTemplates:ae,associatedComponentRules:se,gridVariationForEmbed:he,hasCarouselSliderPagination:ye,hasControls:we,hasDiscoveryPullQuoteUnderline:Se,hasNavigationButtonVariation:He,hasCarouselSliderPaginationForArticle:Fe,hasPlpFilterableContainerBackgroundColor:Le,hasPlpFilterableContainerLightBackgroundColor:Ae,hasRelatedContainerBackgroundColor:Re,hasVersoFeaturesIncreasedVerticalPadding:Ve,hasVersoFeaturesIncreasedVerticalPaddingTop:We,hasNoBottomMargin:Oe,hasNoTopBottomMarginOnMobile:je,hasMarginBottomMultiPackageRow:Ue,hasMarginTopMultiPackageRow:Ge,hasMediumMargin:ze,hasReducedMargin:qe,hasStickyLinkBanner:Ke,hasTickerSpecialTheme:Je,hasTopAndBottomBorderQuote:Ze,hasNoBackgroundColor:Qe,hasNoStickyNavigationBanner:Ye,ProductListingCarouselContainersData:Xe,lightBgLinkBannerLayout:et,lowestHierarchy:tt,includeSummaryCollageEight:ot,isEmbedWrapperFullBleed:at,shouldEnableBundleComponentAnalytics:it,shouldHideAds:rt,shouldHideNewsletter:nt,shouldCheckProductInView:st,shouldUseConstrainedParagraph:lt,shouldUseJumpLinksSectionStyleForEmbed:dt,shouldUseThreeColumnsForContributors:mt,shouldUseFourColumnsForContributors:ct,shouldUseGridForEmbed:ut,shouldShowAdsInMultiPackageBody:pt,shouldUseGridWrapperForEmbed:gt,shouldShowPaginatedButtonAtEnd:ht,shouldShowSummaryGridButton:yt,hideCuratedShowsList:bt,showPriceForProduct:ft,expVariationName:wt,formatMessage:St,nativeTrendingPosition:Ct,summaryCollageOneVariation:$t}=m,kt=N[$t];let vt="";if(se){const t=oe(e,se);vt=t?.behavior??vt}const Tt=!oe(e,ae)&&n.featureFlags.preferCollectionGrid,xt=n.featureFlags.hasNewsletterWithoutWrapper;it&&(e.shouldEnableBundleComponentAnalytics=it);const It=e=>(Xe&&Xe[0])===e,{newsletterId:Bt,dangerousHed:Et="",frequencyBadge:_t=""}=n.newsletter||{},Dt=(e,t)=>{if(!e)return;t();const o={type:"impression",newsletter_id:String(Bt),newsletter_title:Et,cadence:_t,subject:"verso-hp-midpage"};De(o)},Ht=({container:e,summaryCollageVariation:t})=>Pe(e)?a.createElement(Q,{dataJourneyHook:fe,key:i,hasNoBottomMargin:!0,hasNoTopMargin:!!o.hasVersoFeaturesReducedMargin,hasMarginBottomMultiPackageRow:Ue,hasMarginTopMultiPackageRow:Ge,hasNoTopBottomMarginOnMobile:je},a.createElement(V,{container:e,hasIncreasedVerticalPadding:Ve,hasIncreasedVerticalPaddingTop:We,hasMinimalVerticalSpacing:o.hasVersoFeaturesReducedMargin,lowestHierarchy:n.bundle.isDestinationBundle?tt:"",shouldPreferCollectionGrid:Tt,shouldUseAdInCollectionGrid:n.featureFlags.shouldUseAdInCollectionGrid,isDestinationBundle:n.bundle.isDestinationBundle,summaryCollageVariation:t,hasNoTopBottomMarginOnMobile:je,hasReducedMargin:qe,shouldUseCustomMargin:o.shouldUseCustomMargin})):null;switch(e.template){case"verso-features":case"verso-native-five-feature":case"verso-native-three-feature":case"verso-search-features":case"verso-article-and-curated-search":case"verso-features-with-recs-override":case"verso-multi-package-feature":return Ht({container:e});case"spotlight-article":return a.createElement(Q,{key:i,dataJourneyHook:fe,hasReducedMargin:qe},a.createElement(L,{...e}));case"spotlight-contributor":return a.createElement(Q,{key:i,dataJourneyHook:fe,hasReducedMargin:qe,hasRightAndLeftMargin:!0},a.createElement(L.ContributorSummarySpotlight,{...e}));case"spotlight-story":return a.createElement(Q,{key:i,dataJourneyHook:fe,hasReducedMargin:qe,hasRightAndLeftMargin:!0},a.createElement(L.StorySummarySpotlight,{...e}));case"verso-native-featured-item":return a.createElement(Q,{key:i,dataJourneyHook:fe,hasReducedMargin:qe},a.createElement(kt,{...e,hasPaddingOnContent:!0,customNativeBackgroundColor:"colors.background.adContainer.special"}));case"verso-audio-article":return a.createElement(Q,{key:i,className:r("collection-grid-row"),hasReducedMargin:qe},a.createElement(_.FourColumnsWithIcon,{...e}));case"verso-features-rows":return Ht({container:e,summaryCollageVariation:"RowsWithDekAndItemsBelow"});case"verso-promobox":case"solo-promo":return a.createElement(Q,{key:i,dataJourneyHook:fe,hasMarginTopMultiPackageRow:Ge},a.createElement(ce,null,a.createElement(T,{isInvertedTheme:t,...e,isInverted:n.bundle.isInvertedTheme})));case"verso-homepage-event-list":return e.eventItems&&a.createElement(Q,{key:i,dataJourneyHook:fe},a.createElement(ne,null,a.createElement(f,{events:[e.eventItems]})));case"verso-homepage-tabbable-event-list":return e.eventItems&&a.createElement(Q,{key:i,dataJourneyHook:fe},a.createElement(ne,null,a.createElement(f.SortByMonth,{events:e.eventItems,links:e.links,marquee:e.marquee,shouldUseTabs:e.shouldUseTabs,title:""})));case"verso-homepage-event":return e.eventItems&&a.createElement(Q,{key:i,dataJourneyHook:fe},a.createElement(ne,null,a.createElement(f.SortByMonth,{events:[e.eventItems]})));case"verso-pullquote":return a.createElement(Q,{key:i,dataJourneyHook:fe,hasNoTopBottomMarginOnMobile:je},a.createElement(re,{hasTopAndBottomBorderQuote:Ze},a.createElement(b,{...e,hasUnderline:Se})));case"verso-spotlight-contributor":return a.createElement(Q,{key:i,dataJourneyHook:fe,hasReducedMargin:qe},a.createElement(z,{...e}));case"verso-summary-spotlight":return a.createElement(Q,{key:i,dataJourneyHook:fe},a.createElement(A,{...e}));case"verso-native":return rt?null:a.createElement(Q,{dataJourneyHook:fe,className:"homepage__native-ad",hasReducedMargin:qe,hasMediumMargin:ze,hasNoTopBottomMarginOnMobile:je,isNativeAd:!0,key:i},a.createElement(y,{group:"ads"},a.createElement(s,{position:"promo"})));case"verso-cne-video":case"verso-cne-search-video":{const{dangerousDek:t,dangerousHed:o,isSpecialTheme:r,items:n,shouldUseBundleData:s,hasBottomMargin:l,hasGridWithMargins:d,hasTopMargin:m,shouldHideCNEVideoDek:c}=e;return a.createElement(Q,{className:"verso-bundle-cne-embed",key:i,dataJourneyHook:fe,hasMediumMargin:ze,hasMarginTopMultiPackageRow:Ge,hasNoBottomMargin:r&&Oe,hasNoTopBottomMarginOnMobile:je},a.createElement(u,{dangerousHed:o,dangerousDek:t,isSpecialTheme:r,items:n,shouldUseBundleData:s,shouldHideCNEVideoDek:c,shouldHaveTeaser:!0,hasBottomMargin:l,hasGridWithMargins:d,hasTopMargin:m}))}case"verso-native-cne-video":{if(!Pe(e))return null;const{dangerousHed:t,items:o}=e;return a.createElement(Q,{className:"verso-bundle-cne-embed",key:i,dataJourneyHook:fe},a.createElement(u,{dangerousHed:t,items:o}))}case"verso-related":case"verso-related-list-curation":return a.createElement(Q,{dataJourneyHook:fe,key:i,className:r({"homepage__related-row":Re,"summary-collection-row":!0}),hasMarginBottomMultiPackageRow:Ue,hasMarginTopMultiPackageRow:Ge,hasNoBottomMargin:Oe,hasMediumMargin:ze},a.createElement(B,{...e,hasBackgroundColor:Re,nativeTrendingPosition:Ct,shouldTrackSnowplowRecircEvent:!0}));case"verso-searchable-summary-collection":{const{dangerousHed:t}=e;return a.createElement(Q,{className:"verso-searchable-summary-collection"},a.createElement(x,{dangerousHed:t}))}case"verso-summary-collection-row":return a.createElement(Q,{className:"verso-summary-collection-row summary-collection-row",key:i,dataJourneyHook:fe,hasMarginTopMultiPackageRow:Ge},a.createElement(B,{isInvertedTheme:t,...e}));case"verso-summary-grid-compact":return Pe(e)?a.createElement(Q,{className:"verso-summary-grid-compact",key:i,dataJourneyHook:fe,hasNoBottomMargin:Oe},a.createElement(ne,null,a.createElement(E,{...e,hasButton:yt,showPrice:ft}))):null;case"verso-news-feed":return a.createElement(Q,{key:i,className:"news-feed-row",dataJourneyHook:fe},a.createElement(de,null,a.createElement(d,{...e})));case"verso-river":case"verso-river-list":{const{bundle:{containers:r,homepagePromoUnitOrder:s=[],isPodcastBundle:l}}=n,d=s.map(((e,a)=>Me(r.find((t=>e===t.template))||{template:e},t,o,a,n))).filter(Boolean),{dangerousHed:m="",noChannelItems:u=!1,searchUrl:p="",hasRule:g=!0}=e,h=new URLSearchParams(p);return e.searchQuery=h.get("q"),a.createElement("div",{key:i},u&&(h.get("q")||h.get("hierarchy"))&&a.createElement(Q,{dataJourneyHook:fe,hasMediumMargin:ze,hasReducedMargin:qe,hasNoTopMargin:!!o.hasNoTopMargin,hasNoBottomMargin:!!o.hasNoBottomMargin,hasMarginTopMultiPackageRow:Ge},a.createElement(ge,{className:"no-items",hasRule:g},a.createElement("h3",null,St(M.noStories)),a.createElement("div",null,a.createElement("p",null,St(M.exploreInstead))))),a.createElement(Q,{dataJourneyHook:fe,hasMediumMargin:ze,hasReducedMargin:qe,hasNoTopMargin:!!o.hasNoTopMargin,hasNoBottomMargin:!!o.hasNoBottomMargin,hasNoTopBottomMarginOnMobile:je,hasMarginTopMultiPackageRow:Ge},l?a.createElement(X,{...e,shouldShowRiverHed:!0,summaryItemHedTag:"h3",hasLineAboveBelowInTitle:!0,hasLineAboveBelowTitleHead:!0,hasExtraTitlePadding:!0,dangerousHed:m||n.relatedArticleHed||St(ee.relatedArticleHed),chunkSize:3,summaryItemVariation:"SideBySideDesktopOnly",shouldHidePublishDate:!1,hasRail:!1,hasRule:u?!u:g}):a.createElement(D,{...e,summaryItemHedTag:"h3",promoUnits:d,recircRiver:(Nt=m,Nt.replace(/<[^>]*>/g,"")),hasRule:u?!u:g})),!ht&&function(e,t,o,i={}){return xe[i?.layout]?.isPaginated&&a.createElement(le,{key:"paginated","data-test-id":"read-more-button-between"},a.createElement(v,{currentPage:e.bundle.paginatedPage,totalResults:i.totalResults,limit:i.limit,buttonVariation:t,btnStyle:o,filter:i.filter,searchQuery:i.searchQuery,shouldEnableBundleComponentAnalytics:i.shouldEnableBundleComponentAnalytics}))}(n,c,Y,e))}case"summary-carousel":{if(!Pe(e))return null;const{items:t,dangerousHed:o,dangerousDek:r}=e;return a.createElement(Q,{key:i,dataJourneyHook:fe,hasNoBottomMargin:Oe,hasNoTopBottomMarginOnMobile:je},a.createElement(F,{items:t,dangerousHed:o,dangerousDek:r,shouldEnableBundleComponentAnalytics:it,hasNoTopBottomMarginOnMobile:je,href:"/video",inputKind:"link"}))}case"verso-native-one-river":return Pe(e)?a.createElement(Q,{key:i,dataJourneyHook:fe},a.createElement(D,{isMidContentAdsDisabled:n.bundle.isMidContentAdsDisabled,...e,shouldShowRiverHed:!0,hasLineAboveBelowTitleHead:!0,hasRule:!1,hasNoTopBottomMarginOnMobile:je})):null;case"newsletter":case"newsletter-subscribe":return nt?null:xt?a.createElement(_e,{onIntersectionViewport:Dt,observerOptions:{rootMargin:"0px"},className:"multipackage-newsletter-viewport",key:i},a.createElement(g,{...n.newsletter,sourceCode:"verso-hp-midpage",position:`container-newsletter-${i}`})):a.createElement(Q,{className:"homepage__newsletter-row",key:i,dataJourneyHook:fe},a.createElement(me,null,a.createElement(_e,{onIntersectionViewport:Dt,observerOptions:{rootMargin:"0px"},className:"multipackage-newsletter-viewport"},a.createElement(g,{...n.newsletter,sourceCode:"verso-hp-midpage"}))));case"verso-ticker":return a.createElement("div",{key:i,className:r("ticker-view",{"ticker-view--has-special-theme":Je}),"data-journey-hook":[0,2].includes(i)?null:fe},a.createElement(pe,null,a.createElement(h,{position:"cm-ticker"})),!n.featureFlags.hideTicker&&function(e,t,o={},i={}){const{hasNoBottomMargin:r,hasReducedMargin:n,tickerMarginTopType:s,hasVersoFeaturesReducedMargin:l,hasMediumMargin:d}=i;return e>0?a.createElement(Q,{key:e,hasReducedMargin:n,hasNoTopMargin:!!l,hasNoBottomMargin:!!r,hasMediumMargin:d},a.createElement(pe,{isInvertedTheme:t},a.createElement(P,{marginTopType:s,...o,index:e,isInvertedTheme:t}))):a.createElement(pe,{key:e,isInvertedTheme:t},a.createElement(P,{marginTopType:s,hasMinimalBottomMargin:n,index:e,...o,isInvertedTheme:t}))}(i,n.bundle.isInvertedTheme,e,o));case"verso-link-banner":{let t=Ke;return"VisualCarousel"===e.layout&&(t=!1),e.hasContent&&a.createElement(Q,{key:i,dataJourneyHook:fe,hasMediumMargin:ze,hasNoBottomMargin:Oe,hasStickyLinkBanner:t,hasLightBgForLinkBanner:et===e.layout},a.createElement(S,{...e}))}case"verso-navigation-list":return e.hasContent&&a.createElement(Q,{key:i,dataJourneyHook:fe,hasMediumMargin:ze,hasNoBottomMargin:Oe,hasStickyLinkBanner:("NavigationListAnchored"===e.layout||"NavigationListTextOverlayOnImage"===e.layout)&&!Ye,hasLightBgForLinkBanner:et===e.layout},a.createElement(C,{...e,isInvertedTheme:t,shouldTrackSnowplowEvent:!0}));case"verso-image-slide-show":return e.hasContent?a.createElement(Q,{dataJourneyHook:fe,key:i,hasMediumMargin:ze,hasMarginTopMultiPackageRow:Ge},a.createElement(w,{...e.imageSlideShowData})):null;case"list":return a.createElement(Q,{key:i,dataJourneyHook:fe},a.createElement(D,{...e}));case"verso-native-list":return Pe(e)?a.createElement(Q,{key:i,dataJourneyHook:fe},a.createElement(D,{...e,summaryItemVariationList:["SideBySideCenterImageLeft","SideBySideCenterImageRight"],summaryItemClassName:"summary-item--discovery-hed-consumption-dek"})):null;case"verso-featured-item":return a.createElement(Q,{dataJourneyHook:fe,className:"verso-featured-item-row",key:i,hasReducedMargin:qe,hasNoTopMargin:!!o.hasVersoFeaturesReducedMargin,hasNoBottomMargin:Oe,hasNoTopBottomMarginOnMobile:je},a.createElement(kt,{...e,hasNoTopBottomMarginOnMobile:je}));case"verso-section-jump-links":return a.createElement(Q,{key:i,className:"verso-embed-row verso-section-jump-links-row",dataJourneyHook:fe},Ne(e,{shouldUseGridForEmbed:ut,shouldUseConstrainedParagraph:lt,shouldUseJumpLinksSectionStyleForEmbed:dt,shouldUseGridWrapperForEmbed:gt,gridVariationForEmbed:he}));case"verso-collection-grid":case"verso-native-two-river":return Pe(e)?a.createElement(Q,{key:i,className:"collection-grid-row",dataJourneyHook:fe,hasNoBottomMargin:!!o.hasNoBottomMargin,hasNoTopBottomMarginOnMobile:je},a.createElement(_,{...e})):null;case"verso-contributors":return a.createElement(Q,{key:i,className:r("collection-grid-row",vt),hasReducedMargin:qe,hasNoBottomMargin:Oe,hasNoTopBottomMarginOnMobile:je},function(e,t,o){return t?a.createElement(_.ContributorsInThreeColumnsWithButton,{...e}):o?a.createElement(_.ContributorsInFourColumns,{...e}):a.createElement(_.Contributors,{...e})}(e,mt,ct));case"verso-issue-feature":return a.createElement(Q,{dataJourneyHook:fe,key:i,className:r("verso-issue-feature-row",{[vt]:ot}),hasReducedMargin:qe,hasNoTopBottomMarginOnMobile:je},a.createElement(O,{...e}));case"verso-cm-unit":return a.createElement(Q,{key:i,className:"cm-unit-row",dataJourneyHook:fe},a.createElement(ie,null,a.createElement(h,{position:"homepage-mid-content"})));case"verso-cta-link":return e.hasLink?"hasMultiPackageRowWrapper"===e.layout?a.createElement(Q,{key:i,alignItem:"center",dataJourneyHook:fe},a.createElement(be,{...e,btnStyle:"outlined"})):a.createElement(be,{...e,btnStyle:"outlined"}):null;case"verso-curated-shows":case"verso-tags-list":return Pe(e)?a.createElement(Q,{key:i,className:"curated-shows-row",dataJourneyHook:fe},a.createElement(R,{...e,hideCuratedShowsList:bt})):null;case"verso-native-product":{if(!Pe(e))return null;const{items:t,dangerousHed:o}=e;return a.createElement(Q,{className:"product__list",key:i,dataJourneyHook:fe},a.createElement(j,{items:t,dangerousHed:o,isSponsoredAffiliateLinksEnabled:n.bundle.isSponsoredAffiliateLinksEnabled}))}case"verso-native-product-carousel":{if(!Pe(e))return null;const{items:t,dangerousHed:o}=e;return a.createElement(Q,{className:"product__carousel",key:i,dataJourneyHook:fe},a.createElement(U,{items:t,dangerousHed:o,isSponsoredAffiliateLinksEnabled:n.bundle.isSponsoredAffiliateLinksEnabled,hasNoTopBottomMarginOnMobile:je,isFirstProductListingContainer:It(e)&&!n.bundle.hasDefaultAffiliateDisclaimer,affiliateDisclaimer:n.bundle.affiliateDisclaimer,hideAffiliateDisclaimer:n.bundle.hideAffiliateDisclaimer}))}case"verso-live-stream":return a.createElement(Q,{key:i,dataJourneyHook:fe},a.createElement($,{...e}));case"verso-topics-list":return a.createElement(Q,{key:i,hasReducedMargin:qe,dataJourneyHook:fe},a.createElement(k,{...e}));case"verso-fifty-fifty":case"verso-search-fifty-fifty":return a.createElement(Q,{dataJourneyHook:fe,className:"homepage__fifty-fifty-row",key:i,hasNoTopMargin:!!o.hasVersoFeaturesReducedMargin,hasNoBottomMargin:!!o.hasNoBottomMargin},a.createElement(H,{...e,Ad:s}));case"verso-mid-content-ad":return rt?null:a.createElement("div",{"data-journey-hook":fe,key:i,className:r("ad-container",{"ad-container-reduced-margin":qe})},a.createElement(y,{group:"ads"},a.createElement(s,{position:"mid-content",shouldHoldSpace:!0,shouldDisplayLabel:!0})));case"verso-embed":return a.createElement(Q,{key:i,className:"verso-embed-row",dataJourneyHook:fe,hasMediumMargin:ze,isInvertedTheme:t,hasMarginTopMultiPackageRow:Ge},Ne(e,{shouldUseGridForEmbed:ut,shouldUseConstrainedParagraph:lt,shouldShowAdsInMultiPackageBody:pt,shouldUseGridWrapperForEmbed:gt,gridVariationForEmbed:he,isEmbedWrapperFullBleed:at}));case"verso-subtopic-discovery":case"verso-subtopics":return Pe(e)?a.createElement(Q,{key:i,className:"verso-subtopic-discovery-row",hasMarginBottomMultiPackageRow:Ue,hasMarginTopMultiPackageRow:Ge,dataJourneyHook:fe},a.createElement(ue,null,a.createElement(I,{...e}))):null;case"verso-popin":return a.createElement("div",{id:e.variation,"data-journey-hook":fe});case"verso-filterable-summary-list":return a.createElement(Q,{key:i,dataJourneyHook:fe,className:r({"homepage__plp-filterable-row":Le&&!e?.isGrid}),hasNoTopMargin:!!o.hasNoTopMargin,hasNoBottomMargin:!!o.hasNoBottomMargin,hasIncreasedVerticalPadding:!0},a.createElement(W,{...e,hasCarouselSliderPagination:ye,isFirstProductListingContainer:It(e)&&!n.bundle.hasDefaultAffiliateDisclaimer,affiliateDisclaimer:n.bundle.affiliateDisclaimer,hideAffiliateDisclaimer:n.bundle.hideAffiliateDisclaimer}));case"verso-article-filterable-feature":return a.createElement(Q,{key:i,dataJourneyHook:fe},a.createElement(W,{...e,hasCarouselSliderPagination:Fe}));case"verso-plp-multisearch-filterable-feature":case"verso-plp-filterable-feature":return a.createElement(Q,{key:i,dataJourneyHook:fe,className:r({"homepage__plp-filterable-row":Le&&!e?.isGrid}),hasPlpFilterableContainerLightBackgroundColor:Ae,hasNoTopMargin:!!o.hasNoTopMargin,hasNoBottomMargin:!!o.hasNoBottomMargin,hasMediumMargin:ze,hasIncreasedVerticalPadding:!0},a.createElement(W,{...e,hasControls:we,hasCarouselSliderPagination:ye,hasNavigationButtonVariation:He,shouldCheckProductInView:st,expVariationName:wt,isFirstProductListingContainer:It(e)&&!n.bundle.hasDefaultAffiliateDisclaimer,affiliateDisclaimer:n.bundle.affiliateDisclaimer,hideAffiliateDisclaimer:n.bundle.hideAffiliateDisclaimer}));case"verso-plp-curated-visual":return a.createElement(Q,{key:i,hasNoBottomMargin:Oe},a.createElement(Ce,{...e,isFirstProductListingContainer:It(e)&&!n.bundle.hasDefaultAffiliateDisclaimer,hideAffiliateDisclaimer:n.bundle.hideAffiliateDisclaimer}));case"verso-plp-manual-curated":case"verso-plp-search-curated":return a.createElement(Q,{key:i,hasPlpFilterableContainerLightBackgroundColor:!Qe&&"ContentCarousel"===e.templateLayout},a.createElement($e,{...e,hasCarouselSliderPagination:ye,isFirstProductListingContainer:It(e)&&!n.bundle.hasDefaultAffiliateDisclaimer,affiliateDisclaimer:n.bundle.affiliateDisclaimer,hideAffiliateDisclaimer:n.bundle.hideAffiliateDisclaimer}));case"verso-pim-collection":return a.createElement(Q,{className:"verso-pim-collection-row",key:i},a.createElement(ke,{container:e,pimCollectionBundleLinks:n.bundle.pimCollectionBundleLinks,isMobileView:n.bundle.isMobileView,shouldHideFilterComponent:n.bundle.pimCollectionHiddenFilter,isFirstProductListingContainer:It(e)&&!n.bundle.hasDefaultAffiliateDisclaimer,affiliateDisclaimer:n.bundle.affiliateDisclaimer,hideAffiliateDisclaimer:n.bundle.hideAffiliateDisclaimer}));case"verso-full-bleed-banner":return a.createElement(Q,{key:i,hasNoBottomMargin:Oe},a.createElement(Z,{...e}));case"verso-best-stories-package":case"verso-hero-curated-feature":return Pe(e)?a.createElement(Q,{key:i,hasMarginBottomMultiPackageRow:Ue,hasMarginTopMultiPackageRow:Ge,className:"verso-best-stories-package"},a.createElement(l,{...e})):null;case"verso-in-page-marketing-newsletter":return e.isPositionBottom?null:a.createElement(Q,{className:"verso-in-page-marketing-newsletter-row",key:i},a.createElement(_e,{onIntersectionViewport:Dt,observerOptions:{rootMargin:"0px"},className:"multipackage-newsletter-viewport"},a.createElement(g,{...e,sourceCode:"verso-hp-midpage",position:`container-newsletter-${i}`,key:i,newsletterType:"impact-newsletter"})));case"verso-celebrated-entrypoint":return e.asset?a.createElement(Q,{key:i,dataJourneyHook:fe},a.createElement(p,{...e})):null;case"featured-contributor":return a.createElement(Q,{key:i,hasNoBottomMargin:!0},a.createElement(G,{...e}),a.createElement(H,{...e,summaryItemStickTopThreshold:ve.xl}));case"all-fictions":return a.createElement(q,{...e,key:i,pageSize:e.limit,pageNumber:n.bundle.paginatedPage});case"podcast-articles":return a.createElement(K,{...e,key:i});case"articles-about-author":case"more-by-author":return a.createElement(J,{...e,key:i,pageNumber:n.bundle.paginatedPage});case"verso-flat-package":case"verso-focus-package":case"verso-puzzles-games-package":return a.createElement(Q,{key:i},a.createElement(Te,{index:i,...e}));case"verso-top-story-package":return a.createElement(a.Fragment,null,a.createElement(Ie,{key:i,index:i,...e}),a.createElement(te,null));case"verso-for-you-package":return a.createElement(Q,{key:i},a.createElement(Be,{index:i,...e}));case"trending-curated":case"trending-collection":return a.createElement(Q,{key:i},a.createElement(_.ThreeColumns,{shouldHideDangerousDek:!0,shouldHideContributors:!0,hasItemsRule:!1,...e}));case"verso-category-feature-container":return a.createElement(Q,{key:i},a.createElement(_.FourColumns,{shouldHideDangerousDek:!1,shouldHideDangerousHedOfSummaryItem:!0,shouldUseArrowIconInSummaryItemDek:!0,isCategoryFeatureContainer:!0,...e}));case"cartoons":return a.createElement(Q,{key:i},a.createElement(Ee,{...e,carouselPlacedIn:"bundle"}));default:return null}var Nt}const Fe=({associatedComponentRules:e,bundleProps:t,isInvertedTheme:o,buttonVariation:i,btnStyle:s,collageComponentTemplates:l,hasDiscoveryPullQuoteUnderline:d,containers:u,gridVariationForEmbed:p,hasCarouselSliderPagination:h,hasCarouselSliderPaginationForArticle:y,shouldPushProductIds:b,hasControls:f,shouldUseCustomMargin:w,hasNoBackgroundColor:S,hasNoStickyNavigationBanner:C,lightBgLinkBannerLayout:$,hasNavigationButtonVariation:k,hasNoBottomMargin:T,hasNoTopBottomMarginOnMobile:x,hasNoTopMargin:I,hasPlpFilterableContainerBackgroundColor:B,hasPlpFilterableContainerLightBackgroundColor:E,hasRelatedContainerBackgroundColor:_,hasTickerSpecialTheme:D,hasTopAndBottomBorderQuote:H,hasVersoFeaturesReducedMargin:N,hasVersoFeaturesIncreasedVerticalPadding:P,hasVersoFeaturesIncreasedVerticalPaddingTop:M,hasMarginBottomMultiPackageRow:F,hasMarginTopMultiPackageRow:L,hasEvenSpacingMultiPackageRow:A,hasMediumMargin:R,hasReducedMargin:V,hasStickyLinkBanner:W,isMidContentAdsDisabled:O,isEmbedWrapperFullBleed:j,multiPackageCustomClassName:U,newsletterType:G,shouldAddHjIgnoreAttribute:z,shouldEnableBundleComponentAnalytics:q,shouldHideAds:K,shouldHideNewsletter:J,shouldUseConstrainedParagraph:Z,shouldUseJumpLinksSectionStyleForEmbed:Y,shouldUseGridForEmbed:X,shouldUseGridWrapperForEmbed:ee,shouldUseThreeColumnsForContributors:te,shouldUseFourColumnsForContributors:ie,lowestHierarchy:re,shouldCheckProductInView:ne,shouldShowAdsInMultiPackageBody:de,shouldShowPaginatedButtonAtEnd:me,shouldShowSummaryGridButton:ce,hideCuratedShowsList:ue,showPriceForProduct:pe,expVariationName:ge,nativeTrendingPosition:he,summaryCollageOneVariation:ye})=>{a.useEffect((()=>{m("MultiPackages")}),[]),a.useEffect((()=>{t.bundle&&t.bundle.containers&&t.bundle.containers.length&&b&&c(t.bundle.containers[0].items)}),[t,b]);const be={hasVersoFeaturesReducedMargin:N,hasReducedMargin:V,hasMediumMargin:R,hasNoBottomMargin:T,hasNoTopMargin:I,shouldUseCustomMargin:w},fe=u.some((e=>oe(e,l)&&8===e.items.length)),we=ae(u),{formatMessage:Se}=n(),Ce={buttonVariation:i,btnStyle:s,collageComponentTemplates:l,hasDiscoveryPullQuoteUnderline:d,associatedComponentRules:e,gridVariationForEmbed:p,hasCarouselSliderPagination:h,hasControls:f,lightBgLinkBannerLayout:$,hasNavigationButtonVariation:k,hasCarouselSliderPaginationForArticle:y,hasNoTopBottomMarginOnMobile:x,hasPlpFilterableContainerBackgroundColor:B,hasPlpFilterableContainerLightBackgroundColor:E,hasRelatedContainerBackgroundColor:_,hasTopAndBottomBorderQuote:H,hasVersoFeaturesIncreasedVerticalPadding:P,hasVersoFeaturesIncreasedVerticalPaddingTop:M,hasNoBackgroundColor:S,hasNoStickyNavigationBanner:C,hasNoBottomMargin:T,hasMarginBottomMultiPackageRow:F,hasMarginTopMultiPackageRow:L,hasMediumMargin:R,hasReducedMargin:V,hasStickyLinkBanner:W,hasTickerSpecialTheme:D,includeSummaryCollageEight:fe,isEmbedWrapperFullBleed:j,isMidContentAdsDisabled:O,ProductListingCarouselContainersData:we,shouldCheckProductInView:ne,shouldEnableBundleComponentAnalytics:q,shouldHideAds:K,shouldHideNewsletter:J,shouldUseConstrainedParagraph:Z,shouldUseGridForEmbed:X,shouldUseJumpLinksSectionStyleForEmbed:Y,shouldUseGridWrapperForEmbed:ee,shouldUseThreeColumnsForContributors:te,shouldUseFourColumnsForContributors:ie,lowestHierarchy:re,shouldShowAdsInMultiPackageBody:de,shouldShowPaginatedButtonAtEnd:me,shouldShowSummaryGridButton:ce,hideCuratedShowsList:ue,showPriceForProduct:pe,expVariationName:ge,formatMessage:Se,nativeTrendingPosition:he,summaryCollageOneVariation:ye},$e=u.find((({layout:e})=>xe[e]?.isPaginated)),ke=u.find((({template:e,isPositionBottom:t})=>"verso-in-page-marketing-newsletter"===e&&t)),ve=u.some((e=>"verso-plp-filterable-feature"===e.template&&e.isGrid));return a.createElement(se,{customClass:U,className:"multi-packages"+(U?` ${U}`:""),hasNoTopBottomMarginOnMobile:x,hasMarginBottomMultiPackageRow:F,hasMarginTopMultiPackageRow:L,hasEvenSpacingMultiPackageRow:A,showFooterAdPadding:ve,"data-hj-ignore-attributes":z?"":null},u.map(((e,a)=>Me(e,o,be,a,t,Ce))),$e&&me&&a.createElement(le,{key:"paginated","data-test-id":"read-more-button-end"},a.createElement(v,{currentPage:t.bundle.paginatedPage,totalResults:$e.totalResults,limit:$e.limit,btnStyle:s,buttonVariation:i,filter:$e.filter,searchQuery:$e.searchQuery,shouldEnableBundleComponentAnalytics:$e.shouldEnableBundleComponentAnalytics})),ke&&a.createElement(Q,{className:r("verso-in-page-marketing-newsletter-row",{"newletter-container-layout":!0}),hasNoBottomMargin:!!be.hasNoBottomMargin},a.createElement(g,{...ke,sourceCode:"verso-hp-midpage",position:"container-newsletter",newsletterType:G})))};Fe.defaultProps={gridVariationForEmbed:"NarrowContentWithWideAdRail",hasCarouselSliderPaginationForArticle:!1,hasEvenSpacingMultiPackageRow:!1,hasMarginBottomMultiPackageRow:!1,hasMarginTopMultiPackageRow:!0,hasMediumMargin:!1,hasNoBackgroundColor:!1,hasNoBottomMargin:!1,hasNoStickyNavigationBanner:!1,hasNoTopBottomMarginOnMobile:!1,hasNoTopMargin:!1,hasPlpFilterableContainerBackgroundColor:!1,hasPlpFilterableContainerLightBackgroundColor:!1,hasReducedMargin:!1,hasRelatedContainerBackgroundColor:!0,hasTickerSpecialTheme:!1,hasTopAndBottomBorderQuote:!1,hasVersoFeaturesIncreasedVerticalPadding:!1,hasVersoFeaturesIncreasedVerticalPaddingTop:!1,hasVersoFeaturesReducedMargin:!1,hideCuratedShowsList:!1,isEmbedWrapperFullBleed:!1,isInvertedTheme:!1,isMidContentAdsDisabled:!1,newsletterType:"impact-newsletter",shouldHideAds:!1,shouldHideNewsletter:!1,shouldPushProductIds:!1,shouldShowAdsInMultiPackageBody:!1,shouldShowPaginatedButtonAtEnd:!0,shouldShowSummaryGridButton:!0,shouldUseConstrainedParagraph:!1,shouldUseFourColumnsForContributors:!1,shouldUseGridForEmbed:!0,shouldUseGridWrapperForEmbed:!1,shouldUseJumpLinksSectionStyleForEmbed:!1,shouldUseThreeColumnsForContributors:!1,showPriceForProduct:!1,summaryCollageOneVariation:"SingleFeature",tickerMarginTopType:"small"},Fe.propTypes={associatedComponentRules:i.arrayOf(i.object),btnStyle:i.oneOf(["filled","outlined","text"]),bundleProps:i.object,buttonVariation:i.string,collageComponentTemplates:i.arrayOf(i.object),containers:i.array,expVariationName:i.string,gridVariationForEmbed:i.string,hasCarouselSliderPagination:i.bool,hasCarouselSliderPaginationForArticle:i.bool,hasControls:i.bool,hasDiscoveryPullQuoteUnderline:i.bool,hasEvenSpacingMultiPackageRow:i.bool,hasMarginBottomMultiPackageRow:i.bool,hasMarginTopMultiPackageRow:i.bool,hasMediumMargin:i.bool,hasNavigationButtonVariation:i.bool,hasNoBackgroundColor:i.bool,hasNoBottomMargin:i.bool,hasNoStickyNavigationBanner:i.bool,hasNoTopBottomMarginOnMobile:i.bool,hasNoTopMargin:i.bool,hasPlpFilterableContainerBackgroundColor:i.bool,hasPlpFilterableContainerLightBackgroundColor:i.bool,hasReducedMargin:i.bool,hasRelatedContainerBackgroundColor:i.bool,hasStickyLinkBanner:i.bool,hasTickerSpecialTheme:i.bool,hasTopAndBottomBorderQuote:i.bool,hasVersoFeaturesIncreasedVerticalPadding:i.bool,hasVersoFeaturesIncreasedVerticalPaddingTop:i.bool,hasVersoFeaturesReducedMargin:i.bool,hideCuratedShowsList:i.bool,isEmbedWrapperFullBleed:i.bool,isInvertedTheme:i.bool,isMidContentAdsDisabled:i.bool,lightBgLinkBannerLayout:i.string,lowestHierarchy:i.string,multiPackageCustomClassName:i.string,nativeTrendingPosition:i.number,newsletterType:i.string,shouldAddHjIgnoreAttribute:i.bool,shouldCheckProductInView:i.bool,shouldEnableBundleComponentAnalytics:i.bool,shouldHideAds:i.bool,shouldHideNewsletter:i.bool,shouldPushProductIds:i.bool,shouldShowAdsInMultiPackageBody:i.bool,shouldShowPaginatedButtonAtEnd:i.bool,shouldShowSummaryGridButton:i.bool,shouldUseConstrainedParagraph:i.bool,shouldUseCustomMargin:i.bool,shouldUseFourColumnsForContributors:i.bool,shouldUseGridForEmbed:i.bool,shouldUseGridWrapperForEmbed:i.bool,shouldUseJumpLinksSectionStyleForEmbed:i.bool,shouldUseThreeColumnsForContributors:i.bool,showPriceForProduct:i.bool,summaryCollageOneVariation:i.string,tickerMarginTopType:i.oneOf(["small","none","large"])},Fe.displayName="MultiPackages",e.exports=Fe},8921:(e,t,o)=>{const{asConfiguredComponent:a}=o(36380),i=o(31162);e.exports=a(i,"MultiPackages")},15935:(e,t,o)=>{const a=o(5917);t.Z=(0,a.defineMessages)({noStories:{id:"Multipackages.NoStories",defaultMessage:"No stories found for your search",description:"No stories label"},exploreInstead:{id:"Multipackages.ExploreInstead",defaultMessage:"Explore these instead",description:"Explore instead label"}})},17974:e=>{const t=e=>e.some((e=>"product"===e.contentType||"commerce-product"===e.contentType));e.exports={findComponentOptions:function(e,t=[]){return Array.isArray(t)?t.find((t=>e.template===t.template)):null},ProductListingItems:e=>{const o=[];return e.map((e=>("verso-plp-manual-curated"!==e.template&&"verso-plp-search-curated"!==e.template&&"verso-filterable-summary-list"!==e.template&&"verso-pim-collection"!==e.template&&"verso-plp-curated-visual"!==e.template&&"verso-plp-filterable-feature"!==e.template&&"verso-native-product-carousel"!==e.template||(e?.groups?.length>0?(e=>{const o=[];return e.forEach((e=>{e?.items?.length>0?o.push(t(e.items)):o.push(!1)})),o.some(Boolean)})(e?.groups)&&o.push(e):e?.productList?.length>0?t(e.productList)&&o.push(e):e?.items?.length>0&&t(e.items)&&o.push(e)),o))),o}}},64404:(e,t,o)=>{const a=o(45697),i=o(67294),{useIntl:r}=o(5917),n=o(71017),s=o(55399),l=o(32168),d=o(44241).Z,{trackComponent:m}=o(40199),{NewsFeedWrapper:c,NewsFeedSectionTitle:u,NewsFeedContentTabs:p,NewsFeedContentNavigation:g}=o(94618),h=({className:e,dangerousHed:t,defaultTab:o,feed:a,links:s,sectionTitleVariation:h,shouldUseTabs:y})=>{i.useEffect((()=>{m("NewsFeed")}),[]);const b=r(),f=l[h],w=a.map((e=>e.map(((e,t)=>i.createElement(n,{...e,key:t}))))),S=y?i.createElement(p,{buttonLabel:b.formatMessage(d.loadMoreNewsPreamble),defaultTab:o,tabContent:w,tabLabels:s}):i.createElement(i.Fragment,null,i.createElement(g,{attributes:{"aria-label":"Secondary",tabIndex:0},hasBorder:!0,justify:"center",links:s}),w);return i.createElement(c,{className:e,"data-testid":"NewsFeedWrapper"},t&&i.createElement(u,{as:f,dangerousHed:t,"data-testid":"NewsFeedSectionTitle",hedTag:"h2"}),S)};h.propTypes={className:a.string,dangerousHed:a.string,defaultTab:a.number,feed:a.arrayOf(a.arrayOf(a.shape(n.propTypes))).isRequired,links:a.arrayOf(a.shape(s.propTypes.links)).isRequired,sectionTitleVariation:a.string,shouldUseTabs:a.bool},h.defaultProps={sectionTitleVariation:"TextCenter",shouldUseTabs:!1},e.exports=h},35559:(e,t,o)=>{e.exports=o(64404)},94618:(e,t,o)=>{const a=o(51117).default,{BREAKPOINTS:i}=o(85326),{calculateSpacing:r}=o(79720),n=o(44260),s=o(55399),l=a.div.withConfig({displayName:"NewsFeedWrapper"})`
  @media (min-width: ${i.md}) {
    display: grid;
    grid-template-columns: repeat(12, 1fr);
  }
`,d=a.div.withConfig({displayName:"NewsFeedSectionTitle"})`
  grid-column: 1 / span 12;
  margin-bottom: ${r(2)};
`,m=a(n).withConfig({displayName:"NewsFeedContentTabs"})``,c=a(s.Section).withConfig({displayName:"NewsFeedContentNavigation"})``;e.exports={NewsFeedWrapper:l,NewsFeedSectionTitle:d,NewsFeedContentTabs:m,NewsFeedContentNavigation:c}},44241:(e,t,o)=>{const a=o(5917);t.Z=(0,a.defineMessages)({loadMoreNewsPreamble:{id:"NewsFeed.LoadMoreNewsPreamble",defaultMessage:"Show More News",description:"News feed component button label preamble"}})},93417:(e,t,o)=>{const a=o(45697),i=o(67294),{useIntl:r}=o(5917),n=o(67721).Z,{trackNavigationEvent:s}=o(68612),l=o(7279),{trackComponent:d}=o(40199),m=({buttonVariation:e,btnStyle:t,currentPage:o,filter:a,limit:m,totalResults:c,searchQuery:u,shouldEnableBundleComponentAnalytics:p})=>{i.useEffect((()=>{d("PaginationRow")}),[]);const{formatMessage:g}=r();if(o*m>=c)return null;const h=l[e];let y=a?`?filter=${a}&page=${o+1}`:`?page=${o+1}`;return y+=u?`&q=${u}`:"",i.createElement("div",null,i.createElement(h,{inputKind:"link",href:y,btnStyle:t,label:g(n.nextPage),shouldEnableBundleComponentAnalytics:p,onClickHandler:e=>{const t={type:"click",label:e.target.innerText,subject:"pagination",placement:"bottom"};s(t)}}))};m.propTypes={btnStyle:a.string,buttonVariation:a.string,currentPage:a.number.isRequired,filter:a.string,limit:a.number.isRequired,searchQuery:a.string,shouldEnableBundleComponentAnalytics:a.bool,totalResults:a.number.isRequired},m.defaultProps={buttonVariation:"Primary"},e.exports=m},30279:(e,t,o)=>{const a=o(93417);e.exports=a},67721:(e,t,o)=>{const a=o(5917);t.Z=(0,a.defineMessages)({nextPage:{id:"PaginationRow.NextPage",defaultMessage:"Next Page",description:"The button label"}})},95145:(e,t,o)=>{const a=o(45697),i=o(67294),{ExpertCardWrapper:r,Title:n,ButtonsWrapper:s,UtilityButton:l,SubHed:d}=o(39546),m=({title:e,subHed:t,links:o=[],shouldUseHedInExpertCard:a,hasNoHeroProductVisualImage:m})=>e||0!==o.length?i.createElement(r,{hasNoHeroProductVisualImage:m},e&&i.createElement(n,{shouldUseHedInExpertCard:a,as:a?"h2":"p"},e),t&&i.createElement(d,null,t),i.createElement(s,null,o.map(((e,t)=>i.createElement(l,{key:`btn-${t}`,btnStyle:"outlined",inputKind:"link",label:e.label,href:e.href,target:e.target}))))):null;m.propTypes={hasNoHeroProductVisualImage:a.bool,links:a.array,shouldUseHedInExpertCard:a.bool,subHed:a.string,title:a.string},e.exports=m},2436:(e,t,o)=>{const a=o(45697),i=o(67294),r=o(23279),n=o(86857),s=o(85650),l=o(44031),d=o(16126),{ProductCardCarouselWrapper:m}=o(39546),c=o(37732),{formatGtmData:u,productImpressionTracking:p}=o(12190),g=({cardLayout:e,productList:t,carouselViewProps:o,hasBorder:a,hasUnderlineHed:g,productProps:h,layoutName:y,isLazy:b,shouldAppendReadMoreLinkForDek:f,summaryItemVariation:w,isUpcEnabled:S,isContentCenter:C,isPlpCurated:$,shouldNavigateToNewTab:k,hideDesktopPagination:v,hideRubricLink:T})=>{const x="ContentCarousel",{dangerousHed:I,pos:B}=o;i.useEffect((()=>{window.addEventListener("scroll",r((()=>p(x,document.getElementsByClassName("impressionTracking"))),1e3)),window.addEventListener("load",(()=>p(x,document.getElementsByClassName("impressionTracking"))))}),[x]);const E={spacing:"10px",width:{sm:"calc(50% - 10px)",lg:"calc(32% - 20px)"}};return i.createElement(m,{hasPadding:o?.hasPadding},i.createElement(s,{...o,hideDesktopPagination:v},t.map(((t,o)=>i.createElement(s.CarouselItem,{key:`carouselItem-${o}`,carouselTitle:I,carouselItemIndex:o,carouselItemName:t?.dangerousHed,pos:B,...E,isUpcEnabled:S},((t,o)=>{const{contentType:r}=t||"",s={...t,index:o,layout:"VisualCarousel"};let m=e,p=l[w];switch("article"!==r&&"gallery"!==r&&"externallink"!==r||(m="summary-item-card"),S&&["contentreference","product"].includes(r)&&(m="unified-product-card"),t.showAssetOnly||t.showLinkedAsset?p=d:C&&"externallink"===r&&(p=l.TextBelowCenter),m){case"summary-item-card":return i.createElement(p,{...t,key:`${t.dangerousHed}-${o}`,...h,hasUnderlineHed:g,isLazy:b,shouldAppendReadMoreLinkForDek:f,hasBorder:a,showShopNowButton:"externallink"===r,buttonSize:"default",shouldUseSmallHed:"externallink"===r,isPlpCurated:$,shouldNavigateToNewTab:k,layout:x,index:o,hideRubricLink:T});case"unified-product-card":return i.createElement(c,{...t,key:`${t.dangerousHed}-${o}`,data_item:s,isLazy:b,hasImpressionTracking:!0,layoutName:y,layout:x});default:return i.createElement(n,{...t,isLazy:b,key:`${t.dangerousHed}-${o}`,...h,hasImpressionTracking:!0,data_item:t,onClick:e=>u(window,t,o,x,e,y),layoutName:y,layout:x})}})(t,o))))))};g.propTypes={cardLayout:a.oneOf(["summary-item-card","plp-product-card"]),carouselViewProps:a.object,hasBorder:a.bool,hasUnderlineHed:a.bool,hideDesktopPagination:a.bool,hideRubricLink:a.bool,isContentCenter:a.bool,isLazy:a.bool,isPlpCurated:a.bool,isUpcEnabled:a.bool,layoutName:a.string,productList:a.array,productProps:a.object,shouldAppendReadMoreLinkForDek:a.bool,shouldNavigateToNewTab:a.bool,summaryItemVariation:a.string},g.defaultProps={hasBorder:!1,hasUnderlineHed:!0,shouldAppendReadMoreLinkForDek:!0,summaryItemVariation:"TextBelowLeft"},e.exports=g},3607:(e,t,o)=>{const a=o(45697),i=o(67294),r=o(73955),n=o(32168),s=o(95145),l=o(2436),d=o(98288),m=o(17843),{Disclaimer:c}=o(5626),{ProductVisualWrapper:u,GridWrapper:p,SectionTitleWrapper:g}=o(39546),h=e=>{const{hed:t,productVisualAsset:o,sectionTitleVariation:a="LineAboveLineBelowTextCenter",expertCardContent:h,productList:y=[],carouselViewProps:b={hasControls:!0,hasPadding:!0,controlPosition:"center",hasPagination:!0,paginationStyle:"slider",hasCustomSlider:!0,hasImageCenteredButton:!0,controlPlacement:"space-between",shouldHideControlsOnDisable:!0,hasImpressionTracking:!0},productProps:f={isDropshipProduct:!0,isProductCardName:!0,hasUnderlineHed:!1,hasImageGrid:!0,hasProductPriceColor:!0},shouldUseHedInExpertCard:w=!0,theme:S,isLazy:C,variations:{layout:$},isFirstProductListingContainer:k,hideAffiliateDisclaimer:v,affiliateDisclaimer:T,summaryItemVariation:x,shouldAppendReadMoreLinkForDek:I,isUpcEnabled:B,isContentCenter:E,isPlpCurated:_,shouldNavigateToNewTab:D,hideDesktopPagination:H,hideRubricLink:N}=e,P=t?t.replace(/[^a-zA-Z]+/gi,"-").toLowerCase():"";let M=t,F={};var L,A;w&&t&&(M=void 0,L=t,A=h?.title,F={title:L,subHed:A});const[R]=i.useState(parseInt(r(),10));b.dangerousHed=P,b.pos=R;const V=n[a];return i.createElement(m,{palette:S},i.createElement(u,{hasNoHeroProductVisualImage:!o,isFirstProductListingContainer:k&&!v},k&&i.createElement(c.TextCenterNoTopRule,{isEnabled:!v,hasDisclaimerBottomMargin:!o,disclaimerHtml:T}),M&&i.createElement(g,null,i.createElement(V,{dangerousHed:M})),i.createElement(p,null,h&&i.createElement(s,{...h,...F,hasNoHeroProductVisualImage:!o,shouldUseHedInExpertCard:w}),o&&i.createElement(d,{...o,isLazy:C}),y.length>0&&i.createElement(l,{cardLayout:$,productList:y,carouselViewProps:b,productProps:f,layoutName:P,isLazy:C,summaryItemVariation:x,shouldAppendReadMoreLinkForDek:I,isUpcEnabled:B,isContentCenter:E,isPlpCurated:_,shouldNavigateToNewTab:D,hideDesktopPagination:H,hideRubricLink:N}))))};h.propTypes={affiliateDisclaimer:a.string,carouselViewProps:a.object,expertCardContent:a.object,hed:a.string,hideAffiliateDisclaimer:a.bool,hideDesktopPagination:a.bool,hideRubricLink:a.bool,isContentCenter:a.bool,isFirstProductListingContainer:a.bool,isLazy:a.bool,isPlpCurated:a.bool,isUpcEnabled:a.bool,productList:a.array,productProps:a.object,productVisualAsset:a.object,sectionTitleVariation:a.string,shouldAppendReadMoreLinkForDek:a.bool,shouldNavigateToNewTab:a.bool,shouldUseHedInExpertCard:a.bool,summaryItemVariation:a.string,theme:a.oneOf(["standard","inverted"]),variations:a.shape({layout:a.oneOf(["summary-item-card","plp-product-card"])})},h.defaultProps={theme:"standard",variations:{layout:"plp-product-card"}},e.exports=h},44682:(e,t,o)=>{const{asConfiguredComponent:a}=o(36380),{asThemedComponent:i}=o(3517),r=o(82256);e.exports=i(a(r,"ProductVisual"))},39546:(e,t,o)=>{const{default:a}=o(51117),{calculateSpacing:i,getTypographyStyles:r,minScreen:n,maxScreen:s,getColorStyles:l,isInverted:d}=o(79720),{BaseText:m}=o(74327),{CarouselWrapper:c,CarouselListItem:u,CurrentSlideIndicatorWrapper:p}=o(95764),g=o(48655),h=o(7279),{SpanWrapper:y}=o(89676),{BREAKPOINTS:b}=o(85326),f=a.div.withConfig({displayName:"ProductVisualWrapper"})`
  ${({hasNoHeroProductVisualImage:e,isFirstProductListingContainer:t})=>e&&`\n    ${n(b.md)} {\n    margin-top: ${i(t?4:15)};\n  }`}
`,w=a(g.MarginsOnly).withConfig({displayName:"SectionTitleWrapper"})`
  padding-bottom: ${i(2)};
`,S=a.div.withConfig({displayName:"ExpertCardWrapper"})`
  grid-column: 1 / span 4;
  margin: ${i(2)} ${i(3)};
  ${({hasNoHeroProductVisualImage:e})=>e&&`\n    margin: 0;\n    text-align: center;\n    ${s(b.md)} {\n      margin-bottom : ${i(8)};\n    }\n  `}
  ${n(b.md)} {
    grid-column: 1 / span 3;
    grid-row: 2;
    margin: ${i(3)} 0 ${i(5)}
      ${i(6)};
  }
`,C=a(m).withConfig({displayName:"Title"})`
  ${({shouldUseHedInExpertCard:e})=>r(e?"typography.definitions.discovery.hed-core-secondary":"typography.definitions.discovery.hed-feature")}

  margin-bottom: ${i(2)};
  ${({theme:e})=>d(e)&&`\n  ${l(e,"color","colors.consumption.lead.inverted.heading")};\n  `}
`,$=a(m).withConfig({displayName:"DisclaimerText"})`
  margin-bottom: ${i(2)};
  ${r("typography.definitions.globalEditorial.context-secondary")};
  ${({theme:e})=>d(e)&&`\n  ${l(e,"color","colors.consumption.lead.inverted.description")};\n  `}
`,k=a(m).withConfig({displayName:"SubHed"})`
  ${r("typography.definitions.discovery.description-page")};
  margin: ${i(2)} 0 ${i(3)} 0;
  ${({theme:e})=>d(e)&&`\n  ${l(e,"color","colors.consumption.lead.inverted.description")};\n  `}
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
`;e.exports={ProductVisualWrapper:f,SectionTitleWrapper:w,GridWrapper:I,ExpertCardWrapper:S,Title:C,ButtonsWrapper:v,UtilityButton:T,ProductCardCarouselWrapper:x,SubHed:k,DisclaimerText:$}},82256:(e,t,o)=>{const{asVariation:a}=o(95545),i=o(3607);i.PLPProductCard=a(i,"PLPProductCard",{layout:"plp-product-card"}),i.SummaryItemCard=a(i,"SummaryItemCard",{layout:"summary-item-card"}),e.exports=i},35719:function(e,t,o){const a=o(45697),i=o(67294),{useState:r}=o(67294),{useIntl:n}=o(5917),s=o(3265),l=o(84528),d=o(83066),{HomepageSearchInput:m,HomePageSearchFormGrid:c}=o(29822),{trackComponent:u}=o(40199),p=({url:e})=>{i.useEffect((()=>{u("SearchFilter")}),[]);const{formatMessage:t}=n();let o=new URLSearchParams(e);const[a,p]=r(o.get("q")?o.get("q"):"");return i.createElement(s,{hideDividers:!0},i.createElement("form",{action:"",method:"GET",ref:e=>{this.formRef=e},"data-testid":"SearchForm"},i.createElement(c,null,i.createElement(m,{defaultValue:a,formName:"search",type:"search",name:"q",label:t(l.searchInputAriaLabel),hasAttachedButton:!0,hideButtonInMobile:!0,hideLabel:!0,buttonInputKind:"submit",buttonLabel:t(l.searchButtonLabel),placeholder:"Search",shouldUseUppercase:!1,LeadingIcon:({className:e})=>i.createElement("div",{className:e},i.createElement(d,null)),onClickHandler:e=>{e.stopPropagation(),e.preventDefault();const t=this.formRef[0].value;(t||o.get("q")&&!t)&&(e=>{o=new URLSearchParams(window.location.search),p(e),o.delete("q"),o.delete("page"),"channels/artificial-intelligence"===o.get("filter")&&o.delete("filter");let t=o.toString();t?t+="&":t="?",t+=e?`q=${e}`:"",t+=o.get("filter")?"":"&filter=channels/artificial-intelligence",window.location.search=t})(t)}}))))};p.propTypes={url:a.string},p.defaultProps={url:""},e.exports=p},85622:(e,t,o)=>{const{asConfiguredComponent:a}=o(36380),i=o(35719);e.exports=a(i,"SearchFilter")},29822:(e,t,o)=>{const a=o(51117).default,{calculateSpacing:i,minScreen:r,minMaxScreen:n,maxScreen:s}=o(79720),{BREAKPOINTS:l}=o(85326),d=o(24894),m=o(2638),c=o(48655),{GridItem:u}=o(14134),p=a(d).withConfig({displayName:"HomepageSearchInput"})`
  ${r(l.md)} {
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

    ${s(l.lg)} {
      grid-column: 1 / span 5;
    }
  }
  > ${u}:last-child {
    grid-column: 1 / span 4;

    ${n(l.md,l.xl)} {
      grid-column: 1 / span 5;
    }
  }
`;e.exports={HomepageSearchInput:p,HomePageSearchFormGrid:g}},83151:(e,t,o)=>{const a=o(94184),i=o(45697),r=o(67294),{useState:n}=o(67294),{useIntl:s}=o(5917),l=o(27361),d=o(23279),{getLocationArray:m,getInputLocations:c}=o(31145),u=o(20578),p=o(86667),{asConfiguredComponent:g}=o(36380),{CategoryFilterFormWrapper:h,CategoryFilterDropdown:y,SearchableSummaryCollectionClickout:b,SearchableSummaryCollectionLoader:f,SearchableSummaryCollectionWrapper:w,SearchableSummaryCollectionSearchContainer:S}=o(94970),{BaseWrap:C}=o(74327),$=o(48655),k=o(16419).Z,v=o(83066),T=()=>r.createElement("span",{className:"category-filter__dropdown__icon"},r.createElement(v,null)),x=({handleOnSubmit:e,isGridLayout:t})=>{const{formatMessage:o}=s(),a=t?$.WithMargins:C,i=d(c,300);return r.createElement(h,{name:"search",type:"search"},r.createElement(a,null,r.createElement(y,{assistiveLabel:"",DropdownIcon:T,isClearable:!0,isAsyncSelect:!0,loadOptions:i,options:[],onInputChange:t=>{e(t)},isMenuOpen:!1,placeholderText:o(k.asyncDropdownPlaceholder)})))};x.propTypes={handleOnSubmit:i.func,isGridLayout:i.bool},x.defaultProps={isGridLayout:!0};const I=({className:e,clickoutPath:t,dangerousHed:o,searchSettings:i,shouldAppendReadMoreLinkForDek:d})=>{const[c,g]=n(!1),[h,y]=n([]),[C,$]=n(!0),[v,T]=n({}),{formatMessage:I}=s(),B=e=>{y(e),$(!1)},{locationName:E,locationHierarchy:_}=v,D=o||I(k.searchContainerHed),H=l(h,"venue.items",[]).length>=1,N=c&&!H&&!C;return r.createElement(w,{className:a("searchable-summary-collection-wrapper",e)},r.createElement(S,null,r.createElement("h2",null,D),r.createElement(x,{handleOnSubmit:e=>{e&&($(!0),y([]),g(!0),m(e,i,B),T((e=>{const t=e.split("/");return{locationName:t.pop(-1),locationHierarchy:t.slice(1).join("/")}})(e.value)))}}),N&&r.createElement("span",null,I(k.noResultsMessage))),c&&r.createElement(r.Fragment,null,C&&r.createElement(f,null,r.createElement(u,null)),H&&r.createElement(r.Fragment,null,r.createElement(p.FourColumns,{summaryItemVariation:"TextBelowImageLeftHasRuleWithDek",sectionTitleVariation:"WrappedComponent",shouldAppendReadMoreLinkForDek:d,...h.venue,items:h.venue.items.slice(0,4)}),r.createElement(b,{inputKind:"link",href:`${t}${E}?hierarchy=${_}`,label:I(k.clickoutButtonLabel,{location:E})}))))};I.propTypes={className:i.string,clickoutPath:i.string,dangerousHed:i.string,searchSettings:i.shape({apiEndpoint:i.string,contentType:i.string}),shouldAppendReadMoreLinkForDek:i.bool},I.defaultProps={searchSettings:{apiEndpoint:"venues",contentType:"hotel"},shouldAppendReadMoreLinkForDek:!1},I.displayName="SearchableSummaryCollection",e.exports=g(I,"SearchableSummaryCollection")},31145:(e,t,o)=>{Object.defineProperty(t,"__esModule",{value:!0}),t.getLocationArray=t.getInputLocations=void 0;const{fetchWithTimeout:a}=o(84317);t.getInputLocations=(e,t)=>{e?.length>2?a(`/api/locations/${e}`,{headers:{"Content-Type":"application/json"},method:"GET"},5e3).then((e=>e.json())).then((o=>{const a=o.locations.map((t=>({...t,inputValue:e})));return t(a)})).catch((()=>t([]))):t([])},t.getLocationArray=(e,t,o)=>{const{apiEndpoint:i,contentType:r}=t,n=`hierarchy=${e.value}&contentType=${r}`;a(`/api/${i}?${n}`,{headers:{"Content-Type":"application/json"},method:"GET"},5e3).then((e=>e.json())).then((e=>o(e))).catch((e=>(console.warn(`Fetching of Category Filter API '/api/venues' fails: ${e}`),o([]))))}},28265:(e,t,o)=>{e.exports=o(96215)},94970:(e,t,o)=>{const a=o(51117).default,{BREAKPOINTS:i}=o(85326),{applyGridSpacing:r}=o(62470),{calculateSpacing:n,minScreen:s,getColorStyles:l,getColorToken:d,getTypographyStyles:m}=o(79720),c=o(7279),u=o(80640),{GridItem:p}=o(14134),g=a.div.withConfig({displayName:"SearchableSummaryCollectionWrapper"})`
  display: grid;
  grid-template-columns: 1fr;
  margin-bottom: ${n(2)};
  background-color: ${d("colors.discovery.body.light.background")};

  .summary-collection-grid--four-columns {
    ${s(i.md)} {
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
    color: ${l("colors.discovery.body.light.accreditation")};
  }

  ${p} {
    grid-column: span 12;
  }

  span {
    ${m("typography.definitions.discovery.description-core")}
    text-transform: capitalize;
    color: ${l("colors.discovery.body.light.accreditation")};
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
`,w=a(c.Primary).withConfig({displayName:"SearchableSummaryCollectionClickout"})`
  grid-area: 3 / 1;
  margin: ${n(4)};

  ${s(i.lg)} {
    justify-self: center;
    max-width: 30%;
  }
`,S=a.form.withConfig({displayName:"CategoryFilterFormWrapper"})`
  .grid {
    align-items: center;
    justify-content: center;
  }

  ${p}:first-of-type {
    ${s(i.md)} {
      grid-column: 3/11;
    }
  }

  ${p} {
    grid-column: 1 / -1;

    ${s(i.md)} {
      grid-column: span 2;
    }
  }

  .category-filter__dropdown__icon {
    margin-top: ${n(.5)};
  }
`;e.exports={CategoryFilterFormWrapper:S,CategoryFilterDropdown:b,SearchableSummaryCollectionClickout:w,SearchableSummaryCollectionLoader:h,SearchableSummaryCollectionWrapper:g,SearchableSummaryCollectionSearchContainer:y,SearchWrapper:f}},16419:(e,t,o)=>{const a=o(5917);t.Z=(0,a.defineMessages)({asyncDropdownPlaceholder:{id:"SearchableSummaryCollection.AsyncDropdownPlaceholder",defaultMessage:"Search by city or destination",description:"Placeholder for async dropdown"},searchContainerHed:{id:"SearchableSummaryCollection.SearchContainerHed",defaultMessage:"Where do you want to go?",description:"Hed for search container message"},submitButtonLabel:{id:"SearchableSummaryCollection.SubmitButtonLabel",defaultMessage:"Search",description:"Label for submit button"},noMatchesFoundLabel:{id:"SearchableSummaryCollection.NoMatchesFoundLabel",defaultMessage:"No matches found",description:"Label for dropdown when no matches are found"},noResultsMessage:{id:"SearchableSummaryCollection.NoResultsMessage",defaultMessage:"Sorry, there are no results for your search - please try another location",description:"Message to display when no results are found for location"},clickoutButtonLabel:{id:"SearchableSummaryCollection.ClickoutButtonLabel",defaultMessage:"View all {location} hotels",description:"Label for clickout button when matches are found"}})},96215:(e,t,o)=>{const a=o(83151);e.exports=a},36646:(e,t,o)=>{const a=o(45697),i=o(67294),r=o(94184),{SmartComponentWrapper:n}=o(43846),{trackComponent:s}=o(40199),l=o(25267),{PresetProvider:d}=o(76191),{connector:m}=o(92078),c=({id:e,className:t,themeExtensions:o={},...a})=>(i.useEffect((()=>{s("SmartComponent")}),[]),i.createElement(n,{className:r("smart-component",t)},i.createElement(d,{id:e,themeExtensions:o},i.createElement(l,{...a}))));c.propTypes={className:a.string,dangerousHed:a.string,id:a.string,themeExtensions:a.shape({componentStylePools:a.objectOf(a.objectOf(a.func))})},c.displayName="SmartComponent",e.exports=m(c,{keysToPluck:["bundle"]})},77343:(e,t,o)=>{e.exports=o(36646)},66686:(e,t,o)=>{const a=o(67294),i=o(45697),{SmartItem:r,SmartContainerWrapper:n,SmartContainerHeader:s,SmartContainerHeaderImage:l,SmartContainerHeaderHed:d,SmartContainerHeaderDek:m,SmartContainerContent:c,SmartContainerFooter:u,SmartContainerAd:p}=o(54752),g=o(98288),h=o(92607),y=o(15143),{useCarouselDots:b}=o(97641),{useTrackingAnalytics:f}=o(15382),w=({bundle:e,dangerousDek:t,dangerousHed:o,header:i,image:w,items:S,itemType:C,layout:$,styleSettings:k,itemLayouts:v,itemStyleSettings:T,index:x,template:I,sectionName:B,showHeader:E,showItemDivider:_})=>{const{imageSize:D,imagePosition:H,isContributor:N,softRule:P}=i||{},M=`smart-container__content-${x}`,{clickHandler:F}=f({selector:`.${M}`,index:x,template:I,sectionName:B,containers:e.containers}),{handleScroll:L,carouselDots:A,selectedDot:R,ref:V}=b({itemsLength:S.length,listen:$.includes("carousel")}),W="string"==typeof C?h[C]:C;return a.createElement(n,{layout:$,styleSettings:k,itemLength:S.length,className:"smart-container__wrapper",onClick:F,showItemDivider:_},E&&a.createElement(s,{className:"smart-container__header",softRule:P},w&&a.createElement(l,{className:"smart-container__header__image",as:g,isLazy:!0,...w,imageAttributes:{"aria-hidden":!0},imageSize:D,imagePosition:H,isContributor:N}),a.createElement(d,{className:"smart-container__header__hed",dangerouslySetInnerHTML:{__html:o}}),t&&a.createElement(m,{className:"smart-container__header__dek",dangerouslySetInnerHTML:{__html:t}})),a.createElement(c,{className:M,onScroll:L,ref:V},S.map(((e,t)=>{const o=v[t]??v.default,i=T[t]??T.default;return a.createElement(r,{as:W,className:"smart-item",key:t,...e,layout:o,styleSettings:i})})),"river"===$[2]&&a.createElement(p,{className:"smart-container__ad"},a.createElement("h3",null,"It is a ad section"),a.createElement("img",{src:S[0].image.sources.sm.url,alt:"ad"}))),a.createElement(u,{className:"smart-container__footer",as:y,dotLength:A,selectedDotIndex:R,onDotClick:()=>null}))};w.propTypes={bundle:i.shape({containers:i.array}).isRequired,dangerousDek:i.string,dangerousHed:i.string,header:i.shape({imageSize:i.oneOf(["icon","banner"]),imagePosition:i.oneOf(["above","below"]),isContributor:i.bool,softRule:i.bool}),image:i.shape(g.propTypes),index:i.number.isRequired,itemLayouts:i.objectOf(i.oneOfType([i.arrayOf(i.oneOf(["dense","side-by-side","stack"])),i.arrayOf(i.oneOf(["overlay","side-by-side","stack"]))])),items:i.arrayOf(i.object).isRequired,itemStyleSettings:i.objectOf(i.arrayOf(i.shape({inset:i.bool,textAlign:i.oneOf(["start","center","end"]),image:i.shape({inset:i.bool,showBackgroundColor:i.bool,showOutline:i.bool,shape:i.oneOf(["default","circle","curved"])})}))),itemType:i.oneOfType([i.string,i.elementType]),layout:i.arrayOf(i.oneOf(["grid","river","carousel"])),sectionName:i.string.isRequired,showHeader:i.bool,showItemDivider:i.bool,styleSettings:i.arrayOf(i.shape({fullBleed:i.bool})),template:i.string.isRequired},w.defaultProps={itemLayouts:{},itemStyleSettings:{default:[]},itemType:"StoryUnit",layout:["river","river","grid"],showHeader:!0,showItemDivider:!0,styleSettings:[]},w.displayName="SmartContainer",e.exports=w},67335:e=>{e.exports={calculateSpan:function(e){switch(e){case 1:return 12;case 2:return 6;default:return e%3==0&&e<=9?4:3}}}},25267:(e,t,o)=>{const{asConfiguredComponent:a}=o(36380),i=a(o(66686),"SmartContainer");e.exports=i},54752:(e,t,o)=>{const{default:a}=o(51117),{BaseWrap:i}=o(74327),{injectStyles:r}=o(99315),{BREAKPOINTS:n}=o(85326),{applyGridSpacing:s,cssVariablesGrid:l}=o(62470),{SmartContainerHeader:d,SmartContainerHeaderImage:m,SmartContainerHeaderHed:c,SmartContainerHeaderDek:u,SmartContainerContent:p,SmartContainerFooter:g,SmartContainerAd:h,SmartItem:y}=o(59357),b=o(89584),f=a(i).withConfig({displayName:"SmartContainerWrapper"})`
  margin: 0 auto;
  ${l()};
  ${s("padding")}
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
`;e.exports={SmartContainerWrapper:f,SmartContainerHeader:d,SmartContainerHeaderImage:m,SmartContainerHeaderHed:c,SmartContainerHeaderDek:u,SmartContainerContent:p,SmartContainerFooter:g,SmartContainerAd:h,SmartItem:y}},59357:(e,t,o)=>{const{default:a,css:i}=o(51117),{getColorToken:r,getDecoration:n,getColorStyles:s,calculateSpacing:l,minScreen:d,minMaxScreen:m,maxScreen:c}=o(79720),{BaseWrap:u,BaseText:p}=o(74327),{minThresholds:g,maxThresholds:h}=o(28657),{ResponsiveImageContainer:y}=o(7230),b=i`
  max-width: 48px;
  height: 48px;
`,f=i`
  max-width: 300px;
  height: auto;
`,w=a(u).withConfig({displayName:"SmartContainerHeader"})`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${l(1)};
  border-top: ${({theme:e})=>n(e,"dividerWidth")} solid;
  padding-top: ${l(2)};
  padding-bottom: ${l(6)};
  ${c(`${h.md}px`)} {
    padding-bottom: ${l(4)};
  }
  ${d(`${g.lg}px`)} {
    gap: ${l(2)};
  }

  ${({softRule:e,theme:t})=>s(t,"border-top-color",e?"colors.discovery.body.white.border":"colors.discovery.body.white.divider")};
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
              padding-bottom: ${l(1)};
            }
          }
        `}

  ${({isContributor:e,theme:t})=>e?i`
          ${y} {
            border-radius: 50%;
            background: ${r(t,"colors.discovery.lead.secondary.background")};
          }
        `:""};
`,C=a(p).withConfig({displayName:"SmartContainerHeaderHed"})``;C.defaultProps={as:"h2",colorToken:"colors.discovery.body.white.heading",textAlign:"center",typeIdentity:"typography.definitions.discovery.subhed-section-primary"};const $=a(p).withConfig({displayName:"SmartContainerHeaderDek"})``;$.defaultProps={colorToken:"colors.discovery.body.white.heading",textAlign:"center",typeIdentity:"typography.definitions.discovery.description-page"};const k=a(u).withConfig({displayName:"SmartContainerContent"})``,v=a(u).withConfig({displayName:"SmartContainerFooter"})`
  display: none;
`,T=a(u).withConfig({displayName:"SmartContainerAd"})`
  display: none;
`,x=a.div.withConfig({displayName:"SmartItem"})`
  position: relative;
`;e.exports={SmartContainerHeader:w,SmartContainerHeaderImage:S,SmartContainerHeaderHed:C,SmartContainerHeaderDek:$,SmartContainerContent:k,SmartContainerFooter:v,SmartContainerAd:T,SmartItem:x}},89584:(e,t,o)=>{const{css:a}=o(51117),{minScreen:i,minMaxScreen:r,calculateSpacing:n,getColorToken:s,maxScreen:l}=o(79720),{minThresholds:d,maxThresholds:m}=o(28657),{SmartContainerContent:c,SmartContainerFooter:u,SmartContainerAd:p,SmartItem:g}=o(59357),{calculateSpan:h}=o(67335),{SmartItemAssetContainer:y}=o(51901),{applyGridSpacing:b}=o(62470),f=a`
  ${y}:not(picture) {
    overflow: visible;

    &::after {
      display: block;
      position: absolute;
      top: 0;
      right: calc(-1 * var(--grid-gap) / 2);
      background-color: ${s("colors.discovery.body.white.border")};
      width: 1px;
      height: 100%;
      content: '';
    }
  }
`,w=({styleSettings:e})=>a`
  ${e.fullBleed&&a`
    ${b("padding",!0)};
    max-width: none;
  `}
`,S=(e,t={})=>a`
  --smart-container-layout: 'grid';
  ${w({styleSettings:t})}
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
`,C=(e,t={})=>a`
  --smart-container-layout: 'carousel';
  --grid-gap: ${n(4)};

  ${w({styleSettings:t})}
  ${c} {
    display: flex;
    ${l(`${m.xxl}px`)} {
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
`,$={grid:S,carousel:(e,t)=>a`
    ${({itemLength:e})=>e>4?C(0,t):a`
        ${r(0,`${m.lg}px`)} {
          ${C(0,t)}
        }
        ${i(`${d.xl}px`)} {
          ${S(0,t)}
        }
      `}
  `,river:(e,t={})=>a`
  --smart-container-layout: 'river';
  --margin: ${n(1)};
  --padding: ${n(2)};
  ${w({styleSettings:t})}
  ${c} {
    ${g}.story-unit {
      border-bottom: 1px solid
        ${s("colors.discovery.body.white.border")};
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
`};e.exports=$},97641:(e,t,o)=>{Object.defineProperty(t,"__esModule",{value:!0}),t.useCarouselDots=void 0;const a=o(67294),i=()=>null;t.useCarouselDots=({itemsLength:e,listen:t=!1})=>{const[o,r]=a.useState(1),[n,s]=a.useState(0);return{ref:function(e,{observe:t}){const o=a.useRef(null);return a.useEffect((()=>{const a=o?.current;if(!a||!t)return i;const r=new ResizeObserver((t=>{e(a,t[0])}));return r.observe(a),()=>r.disconnect()}),[t,e,o]),o}(((t,o)=>{const{scrollWidth:a,clientWidth:i}=o.target,n=a/e,s=Math.round(i/n),l=Math.round(e/s);r(l)}),{observe:t}),handleScroll:t?e=>{const{scrollWidth:t,scrollLeft:a}=e.target,i=t/o,r=Math.round(a/i);s(r)}:i,selectedDot:n,carouselDots:o}}},15382:(e,t,o)=>{Object.defineProperty(t,"__esModule",{value:!0}),t.useTrackingAnalytics=void 0;const a=o(67294),{emitGoogleTrackingEvent:i,emitUniqueGoogleTrackingEvent:r}=o(48349),{useViewportObserver:n}=o(47041),{PresetContext:s}=o(76191);function l(e,t){const o=e.filter((e=>"verso-mid-content-ad"!==e.template));return`${o.indexOf(e[t])+1}/${o.length}`}t.useTrackingAnalytics=({selector:e,index:t,template:o,sectionName:d,containers:m})=>{const c=a.useContext(s),u=a.useMemo((()=>({preset_type:c.presetName||"none",package_type:o,section_name:d,package_position:l(m,t)})),[m,c.presetName,d,t,o]);return n(e,void 0,((e,t)=>{e&&(r("package-impression",u),t())})),{clickHandler:a.useCallback((e=>{const{target:t}=e,o=t.closest(".smart-item");let a;if(t.closest(".smart-item--tout")&&(a=t.getAttribute("href")),o){const e=o.querySelector(".smart-item__hed-link");i("package-interaction",{...u,url:a||e?.href,title:e?.innerText})}}),[u])}}},53317:(e,t,o)=>{const a=o(67294),i=o(45697),{SmartItemAssetContainer:r}=o(51901),n=o(99956);function s({styleSettings:e,className:t,isContributor:o,insetType:i,isLazy:s,signalType:l,actionBarConfig:d,...m}){return a.createElement(r,{className:t,styleSettings:e,isContributor:o,insetType:i},a.createElement(n,{shouldHoldImageSpace:!0,isLazy:s,signalType:l,actionBarConfig:d,...m}))}s.propTypes={...n.propTypes,actionBarConfig:i.object,className:i.string,insetType:i.string,isContributor:i.bool,isLazy:i.bool,signalType:i.string,styleSettings:i.arrayOf(i.shape({inset:i.bool,showBackgroundColor:i.bool,showOutline:i.bool,shape:i.oneOf(["default","circle","curved"])}))},s.defaultProps={isLazy:!0},s.displayName="SmartItemAsset",e.exports=s},12540:(e,t,o)=>{const a=o(53317);e.exports=a},57712:(e,t,o)=>{const a=o(67294),i=o(45697),r=o(94184),n=o(36895),{CardUnitWrapper:s,CardUnitHeader:l,SmartItemHed:d,SmartItemDek:m,SmartItemCTA:c}=o(35018),u=o(12540),p=o(99956),g=({cardColor:e,className:t,layout:o,dangerousDek:i,dangerousHed:n,image:p,rubric:g,url:h,styleSettings:y})=>{const b=y.map((e=>e.image));return a.createElement(s,{className:r("smart-item",t),layout:o,styleSettings:y,cardColor:e,..."clip"===p?.contentType&&{onClick:()=>{window.location=h}}},a.createElement(l,null,a.createElement(d,{className:"smart-item__hed",dangerouslySetInnerHTML:{__html:n}}),a.createElement(m,{className:"smart-item__dek",dangerouslySetInnerHTML:{__html:i}})),a.createElement(u,{className:"smart-item__asset-container",...p,styleSettings:b}),g&&a.createElement(c,{className:"smart-item__CTA",href:h,dangerouslySetInnerHTML:{__html:g?.name},image:p}))};g.propTypes={cardColor:i.string,className:i.string,dangerousDek:i.string,dangerousHed:i.string.isRequired,image:i.shape(p.propTypes),layout:i.arrayOf(i.oneOf(["side-by-side","stack"])),rubric:i.shape(n.propTypes),styleSettings:i.arrayOf(i.shape({})),url:i.string.isRequired},g.defaultProps={cardColor:"#F6F6F6",layout:["side-by-side","side-by-side","stack"],styleSettings:[]},g.displayName="SmartItem",e.exports=g},51111:(e,t,o)=>{const{asConfiguredComponent:a}=o(36380),i=o(57712);e.exports=a(i,"SmartItem")},35018:(e,t,o)=>{const{default:a}=o(51117),{BaseWrap:i}=o(74327),{injectStyles:r}=o(99315),{SmartItemHed:n,SmartItemDek:s,SmartItemCTA:l}=o(90191),{CardUnitHeader:d}=o(72898),{calculateSpacing:m}=o(79720),c=o(98961),u=a(i).withConfig({displayName:"CardUnitWrapper"})`
  border-radius: ${m(2)};
  cursor: pointer;
  padding: ${m(3)};

  ${({cardColor:e})=>e&&`background: ${e};`}

  ${({layout:e,styleSettings:t})=>r("layout",{layout:e,styleSettings:t},c)};
`;e.exports={CardUnitWrapper:u,CardUnitHeader:d,SmartItemHed:n,SmartItemDek:s,SmartItemCTA:l}},72898:(e,t,o)=>{const{default:a}=o(51117),i=a.div.withConfig({displayName:"CardUnitHeader"})``;e.exports={CardUnitHeader:i}},98961:(e,t,o)=>{const{css:a}=o(51117),{SmartItemAssetContainer:i}=o(51901),{SmartItemCTA:r,SmartItemDek:n}=o(90191),{CardUnitHeader:s}=o(72898),{calculateSpacing:l,minMaxScreen:d,maxScreen:m,minScreen:c}=o(79720),{minThresholds:u,maxThresholds:p}=o(28657),g={"side-by-side":e=>a`
    --smart-item-layout: 'side-by-side';
    display: grid;
    grid-column-gap: ${l(2)};
    grid-template-rows: auto;
    margin-bottom: ${l(2)};
    width: 100%;
    height: min-content;
    ${m(`${u.lg}px`)} {
      padding: ${l(2)};
    }
    ${d(`${u.lg}px`,`${p.lg}px`)} {
      padding-right: ${l(2)};
      padding-left: ${l(2)};
      min-height: ${l(12)};
    }

    ${s} {
      grid-column: 1;
      ${n} {
        padding-top: ${l(1)};
      }
    }

    ${i} {
      grid-column: 2;
      grid-row: 1 / final;
      margin-top: 0;
      margin-left: auto;
      ${m(`${u.lg}px`)} {
        width: ${l(14)};
        max-height: ${l(10)};
      }
      ${d(`${u.lg}px`,`${p.lg}px`)} {
        width: ${l(20)};
        max-height: ${l(15)};
      }
    }
    ${r} {
      grid-column: 1;
      margin-top: ${l(2)};
      ${c(`${u.lg}px`)} {
        margin-top: auto;
      }
    }
  `,stack:()=>a`
    --smart-item-layout: 'stack';
    display: flex;
    grid-column: span 3;
    flex-direction: column;
    padding: ${l(2)};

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
      margin-top: ${l(1)};
    }
    ${m(`${p.md}px`)} {
      min-width: ${l(31.25)};
      min-height: ${l(42.5)};
    }
    ${c(`${u.lg}px`)} {
      padding: ${l(3)};
    }
    ${m(`${p.lg}px`)} {
      aspect-ratio: 3 / 4;
    }
    ${c(`${u.xl}px`)} {
      min-height: ${l(40)};
      ${i} {
        margin-bottom: ${l(2)};
      }
      ${r} {
        margin-top: 10%;
      }
    }
    ${c(`${u.xxl}px`)} {
      aspect-ratio: 3 / 4;
      padding: ${l(3)};
      ${i} {
        max-height: ${l(16)};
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
      padding: ${l(4)};
    }
  `};e.exports=g},47845:(e,t,o)=>{const a=o(67294),i=o(45697),r=o(94184),n=o(36895),s=o(34042),{FocusUnitWrapper:l,FocusUnitActionBarWrapper:d,TextContainer:m,TextWrapper:c,SmartItemHed:u,SmartItemHedLink:p,SmartItemDek:g,SmartItemRubric:h,SmartItemBylines:y,SmartItemPublishedDate:b}=o(96143),f=o(12540),w=o(99956),{PresetContext:S}=o(76191),{AdditionalContentWrapper:C}=o(83797),$=o(59185),{getVariationNames:k}=o(95545),v={audio:{defaultLabel:"audioPrimaryLabel",defaultIcon:'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"> <path d="M12 1.5C6.2 1.5 1.5 6.2 1.5 12V17C1.5 20 4 22.5 7 22.5H7.5V20.9C8.4 20.7 9 19.9 9 19V15C9 14.1 8.4 13.3 7.5 13.1V11.5H7C5.1 11.5 3.5 12.4 2.5 13.8V12C2.5 6.8 6.8 2.5 12 2.5C17.2 2.5 21.5 6.8 21.5 12V13.8C20.5 12.4 18.9 11.5 17 11.5H16.5V13.1C15.6 13.3 15 14.1 15 15V19C15 19.9 15.6 20.7 16.5 20.9V22.5H17C20 22.5 22.5 20 22.5 17V12C22.5 6.2 17.8 1.5 12 1.5ZM6.5 12.5V21.5C4.3 21.3 2.5 19.3 2.5 17C2.5 14.7 4.3 12.8 6.5 12.5ZM17.5 21.5V12.5C19.7 12.7 21.5 14.7 21.5 17C21.5 19.3 19.7 21.2 17.5 21.5Z" fill="black"/> </svg>'}},T=({additionalContent:e,className:t,layout:o,contributors:i,dangerousDek:w,dangerousHed:k,date:T,image:x,rubric:I,insetType:B,url:E,styleSettings:_,maxContributors:D,maxContributorsNames:H,textPosition:N,rubricVariation:P,shouldLinkBylines:M,signalType:F})=>{const L=_.map((e=>e?.image)),{presetCategory:A}=a.useContext(S),R=n[P];return a.createElement(l,{layout:o,styleSettings:_,className:r("smart-item",t),image:x,presetCategory:A,textPosition:N,..."clip"===x?.contentType&&{onClick:()=>{window.location=E}},additionalContent:e,contributors:i,date:T,signalType:F},x&&a.createElement(f,{className:"smart-item__asset-container",...x,styleSettings:L,insetType:B,shouldYieldControlOfVideoPlayPause:!0}),a.createElement(m,null,a.createElement(c,null,I&&a.createElement(h,{className:"smart-item__rubric",as:R,...I}),a.createElement(p,{className:"smart-item__hed-link",href:E,image:x},a.createElement(u,{className:"smart-item__hed",dangerouslySetInnerHTML:{__html:k}})),w&&a.createElement(g,{className:"smart-item__dek",dangerouslySetInnerHTML:{__html:w}}),i&&a.createElement(y,{className:"smart-item__contributor",as:s,contributors:i,maxContributors:D,maxContributorsNames:H,shouldLink:M}),T&&a.createElement(b,{className:"smart-item__published-date"},T),F&&a.createElement(d,null,a.createElement($,{actionButtons:[F],actionBarConfig:v,isInteractive:!1})))),e&&a.createElement(C,null,e))};T.propTypes={additionalContent:i.element,className:i.string,contributors:i.shape(s.propTypes.contributors),dangerousDek:i.string,dangerousHed:i.string.isRequired,date:i.string,image:i.shape(w.propTypes),insetType:i.oneOf(["focus","default"]),layout:i.arrayOf(i.oneOf(["stack","side-by-side","overlay"])),maxContributors:i.number,maxContributorsNames:i.number,rubric:i.shape(n.propTypes),rubricVariation:i.oneOf(k(n)),shouldLinkBylines:i.bool,signalType:i.string,styleSettings:i.arrayOf(i.shape({image:i.shape({inset:i.bool}),textAlign:i.oneOf(["start","center","end","left","right"])})),textPosition:i.oneOf(["start","center","end"]),url:i.string.isRequired},T.defaultProps={additionalContent:null,insetType:"focus",layout:["stack","side-by-side","side-by-side"],rubricVariation:"ItemAsText",shouldLinkBylines:!1,styleSettings:[]},T.displayName="FocusUnit",e.exports=T},47873:(e,t,o)=>{const{asConfiguredComponent:a}=o(36380),i=o(47845);e.exports=a(i,"SmartItem")},96143:(e,t,o)=>{const{default:a,css:i}=o(51117),{BaseWrap:r}=o(74327),{injectStyles:n}=o(99315),{SmartItemRubric:s,SmartItemHedLink:l,SmartItemPublishedDate:d}=o(90191),{TextContainer:m,TextWrapper:c,FocusUnitBylines:u,FocusUnitDek:p,FocusUnitHed:g}=o(83797),{ActionBarWrapper:h,ActionBarButtonText:y,ActionBarButton:b}=o(74655),f=o(20700),{getTypographyStyles:w,minScreen:S,calculateSpacing:C,getColorStyles:$}=o(79720),{minThresholds:k}=o(28657),v=i`
  --smart-item-asset-h-inset: ${C(3)};
  --smart-item-asset-v-inset: ${C(3)};
  ${S(`${k.lg}px`)} {
    --smart-item-asset-h-inset: ${C(2)};
  }
  ${S(`${k.xl}px`)} {
    --smart-item-asset-h-inset: ${C(6)};
    --smart-item-asset-v-inset: ${C(4)};
  }
`,T=a(r).withConfig({displayName:"FocusUnitWrapper"})`
  ${v}
  ${({layout:e,styleSettings:t})=>n("layout",{layout:e,styleSettings:t},f)};

  ${({theme:e})=>"standard"!==e.palette&&"background: rgba(0,0,0);"}

  ${g} {
    ${({presetCategory:e})=>w("TEXT_ONLY"===e?"typography.definitions.discovery.hed-break-out":"typography.definitions.discovery.hed-feature")};
  }

  ${({signalType:e})=>e&&`\n      ${S(`${k.lg}px`)} {\n        ${m} {\n          padding-top: ${C(8)};\n        }\n      }\n    `}

  &:hover {
    cursor: pointer;
  }
`,x=e=>"transparent"===e||"inverted"===e?"black":"white",I=a.div.withConfig({displayName:"FocusUnitActionBarWrapper"})`
  display: flex;
  justify-content: center;

  ${h} {
    background: transparent;
    height: ${C(6)};

    ${b} {
      border: none;
      background: none;
      text-decoration: none;
    }

    ${y} {
      ${w("typography.definitions.globalEditorial.context-title")};
    }

    ${({theme:e})=>`\n        ${$(e,"border-color",`colors.discovery.body.${x(e.palette)}.border`)};\n\n        ${y} {\n          ${$(e,"color",`colors.discovery.body.${x(e.palette)}.accent`)};\n        }\n    \n        svg {\n          path {\n            ${$(e,"fill",`colors.discovery.body.${x(e.palette)}.accent`)};\n          }\n        }\n        \n      `}
  }
`;e.exports={FocusUnitWrapper:T,FocusUnitActionBarWrapper:I,SmartItemBylines:u,SmartItemHedLink:l,SmartItemHed:g,SmartItemDek:p,SmartItemRubric:s,SmartItemPublishedDate:d,TextContainer:m,TextWrapper:c}},20700:(e,t,o)=>{const{css:a}=o(51117),{calculateSpacing:i,minMaxScreen:r,minScreen:n}=o(79720),{SmartItemAssetContainer:s}=o(51901),{TextContainer:l,TextWrapper:d,FocusUnitBylines:m,FocusUnitPublishedDate:c,AdditionalContentWrapper:u}=o(83797),{minThresholds:p,maxThresholds:g}=o(28657),{applyStyleExtensions:h}=o(99315),y=h("SmartItem"),b=a`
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
`,w={"side-by-side":(e,t={})=>a`
    --smart-item-layout: 'side-by-side';
    display: flex;
    width: 100%;
    ${b};

    ${s} {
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

    ${l} {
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
      ${s} {
        grid-area: image;
      }
      ${u} {
        grid-area: additionalContent;
      }
      ${l} {
        grid-area: content;
      }
    `}
`};
    ${y("side-by-side",t,e)};
  `,stack:(e,t={})=>a`
    --smart-item-layout: 'stack';
    display: flex;
    flex-direction: column-reverse;
    ${l} {
      margin: ${i(6)} ${i(3)};
      ${f}
    }
    ${s} {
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

    ${l} {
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
    ${s} {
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
      ${l} {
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
      ${l} {
        ${["left","right"].includes(t?.textAlign)&&`padding: ${i(3)};`}
      }
    }

    ${a`
  ${({additionalContent:e})=>e&&`\n    grid-template-areas: "content" \n                         "additionalContent";\n    grid-template-rows: 1fr min-content;\n    ${s}{\n      grid-area: content-start/content-start/additionalContent-end/additionalContent-end;\n    }\n    ${u}{\n      margin:auto;\n      grid-area: additionalContent;\n      z-index:1;\n    }\n \n `}
`};

    ${n(`${p.xl}px`)} {
      ${d} {
        margin-right: auto;
        margin-left: auto;
        max-width: ${i(62.5)};
      }

      ${l}, ${u} {
        margin: unset;
        padding-right: ${i(6)};
        padding-left: ${i(6)};
        width: 50%;
        max-width: 50%;
      }

      ${()=>"left"===t?.textAlign?`\n            ${l}, ${u} {\n              margin-right: auto;\n            }\n          `:"right"===t?.textAlign?`\n            ${l}, ${u} {\n              margin-left: auto;\n            }\n          `:`\n          ${l} , ${u} {\n            margin: auto;\n          }\n        `};
    }

    ${y("overlay",t,e)};
  `};e.exports=w},31776:(e,t,o)=>{const a=o(67294),i=o(45697),r=o(94184),n=o(36895),s=o(34042),{StoryUnitWrapper:l,SmartItemHed:d,SmartItemHedLink:m,SmartItemDek:c,SmartItemRubric:u,SmartItemBylines:p,SmartItemPublishedDate:g}=o(58341),h=o(12540),y=o(99956),{getVariationNames:b}=o(95545),f={audio:{defaultLabel:"audioPrimaryLabel",defaultIcon:'<svg width="14" height="14" viewBox="0 0 21.5 21.5" xmlns="http://www.w3.org/2000/svg"><title>Listen</title><defs><style>.cls-1{fill:#231f20;stroke:#231f20;stroke-miterlimit:10;stroke-width:0.5px;}</style></defs><g id="icons"><path class="cls-1" d="M39.75,29.5A10.51,10.51,0,0,0,29.25,40v5a5.51,5.51,0,0,0,5.5,5.5h.5V48.93A2,2,0,0,0,36.75,47V43a2,2,0,0,0-1.5-1.93V39.5h-.5a5.49,5.49,0,0,0-4.5,2.35V40a9.5,9.5,0,0,1,19,0v1.85a5.49,5.49,0,0,0-4.5-2.35h-.5v1.57A2,2,0,0,0,42.75,43v4a2,2,0,0,0,1.5,1.93V50.5h.5a5.51,5.51,0,0,0,5.5-5.5V40A10.51,10.51,0,0,0,39.75,29.5Zm-5.5,11v8.94a4.5,4.5,0,0,1,0-8.94Zm11,8.94V40.53a4.5,4.5,0,0,1,0,8.94Z" transform="translate(-29 -29.25)"/></g></svg>'}},w=({className:e,layout:t,contributors:o,dangerousDek:i,dangerousHed:y,date:b,image:w,rubric:S,url:C,styleSettings:$,bylinesPosition:k,isContributor:v,maxContributors:T,maxContributorsNames:x,rubricVariation:I,shouldLinkBylines:B,signalType:E})=>{const _=$.map((e=>e.image)),D=function({rubric:e,image:t,dangerousDek:o,contributors:a,bylinesPosition:i,date:r}){let n=0;const s=[];return e?.name&&(s.push("rubric"),n++),t&&o?s.push("hed","image","dek"):t&&!o?(n++,s.push("image","hed")):s.push("hed"),a&&"top"===i?s.splice(n,0,"bylines"):a&&s.push("bylines"),r&&s.push("date"),s}({rubric:S,image:w,dangerousDek:i,contributors:o,bylinesPosition:k,date:b}),H=n[I];return a.createElement(l,{layout:t,hasRubric:Boolean(S?.name),hasDek:Boolean(i),hasBylines:Boolean(o),bylinesPosition:k,isContributor:v,styleSettings:$,className:r("smart-item","story-unit",e),..."clip"===w?.contentType&&{onClick:()=>{window.location=C}},image:w},D.map((e=>{switch(e){case"hed":return a.createElement(m,{className:"smart-item__hed-link",href:C,key:"hedWrapper",image:w},a.createElement(d,{className:"smart-item__hed",dangerouslySetInnerHTML:{__html:y}}));case"dek":return a.createElement(c,{key:"dek",className:"smart-item__dek",dangerouslySetInnerHTML:{__html:i}});case"rubric":return a.createElement(u,{key:"rubric",className:"smart-item__rubric",as:H,...S});case"image":return a.createElement(h,{key:"asset",className:"smart-item__asset-container",...w,styleSettings:_,isContributor:v,shouldYieldControlOfVideoPlayPause:!0,signalType:E,actionBarConfig:f});case"bylines":return a.createElement(p,{key:"bylines",className:"smart-item__contributor",as:s,contributors:o,maxContributors:T,maxContributorsNames:x,bylinesPosition:k,shouldLink:B});case"date":return a.createElement(g,{key:"date",className:"smart-item__published-date"},b);default:return null}})))};w.propTypes={bylinesPosition:i.oneOf(["top","bottom"]),className:i.string,contributors:i.shape(s.propTypes.contributors),dangerousDek:i.string,dangerousHed:i.string.isRequired,date:i.string,image:i.shape(y.propTypes),isContributor:i.bool,layout:i.arrayOf(i.oneOf(["dense","side-by-side","stack"])),maxContributors:i.number,maxContributorsNames:i.number,rubric:i.shape(n.propTypes),rubricVariation:i.oneOf(b(n)),shouldLinkBylines:i.bool,signalType:i.string,styleSettings:i.arrayOf(i.shape({inset:i.bool,textAlign:i.oneOf(["start","center","end"]),image:i.shape({inset:i.bool,showOutline:i.bool})})),url:i.string.isRequired},w.defaultProps={isContributor:!1,layout:["dense","side-by-side","stack"],rubricVariation:"ItemAsText",shouldLinkBylines:!1,styleSettings:[]},w.displayName="SmartItem",e.exports=w},57086:(e,t,o)=>{const{asConfiguredComponent:a}=o(36380),i=o(31776);e.exports=a(i,"SmartItem")},92607:(e,t,o)=>{const a=o(57086),i=o(47873),r=o(51111);e.exports={StoryUnit:a,FocusUnit:i,CardUnit:r}},43846:(e,t,o)=>{const a=o(51117).default.div.withConfig({displayName:"SmartComponentWrapper"})``;e.exports={SmartComponentWrapper:a}},93984:(e,t,o)=>{const a=o(67294),i=o(45697),{useIntl:r}=o(5917),n=o(70420).Z,{SelectedStoriesList:s,SelectedStoriesSectionTitle:l,SelectedStoriesGrid:d}=o(5418),m=o(57028),c=({items:e,sectionTitleVariation:t,selectedStoriesHeadline:o,selectedStoriesImageWidth:i,shouldUseDekForselectedStoriesHeadline:c,summaryItemVariation:u,shouldHideSelectedStoriesByline:p,shouldHideSelectedStoriesHeadline:g,shouldHideDangerousDek:h,shouldShowStackedRatingsCard:y,stackedRatingsCardProps:b,snowplowEvent:f,trackingNamespace:w,isImageOnRight:S,actionBarConfig:C})=>{const $=r();return e.length?a.createElement(d,{selectedStoriesImageWidth:i,isImageOnRight:S},!g&&a.createElement(l,{as:m[t],className:"SelectedStoriesSectionTitle",dangerousHed:c?o:$.formatMessage(n.selectedStoriesHeading),hasDividerBelow:!0}),a.createElement(s,{snowplowEvent:{...f,placement:"right-rail"},items:e,shouldHideFinalBorder:!0,shouldHideSponsoredAd:!0,hasMarginSpacing:!0,hideRubricItemSummary:!0,hasUnderlineHed:!1,shouldShowStackedRatingsCard:y,...b,shouldHideBylines:p,shouldHideDangerousDek:h,summaryItemVariation:u,trackingNamespace:w,shouldEnableBundleComponentAnalytics:!0,actionBarConfig:C})):null};c.propTypes={actionBarConfig:i.object,isImageOnRight:i.bool,items:i.arrayOf(i.shape({categories:i.shape({tags:i.array}),contributors:i.shape({author:i.shape({items:i.arrayOf(i.shape({dangerousBio:i.string,dangerousTitle:i.string,name:i.string,socialMedia:i.array,url:i.string}))})}),dangerousDek:i.string,dangerousHed:i.string,image:i.object,signalType:i.string,url:i.string})).isRequired,sectionTitleVariation:i.string,selectedStoriesHeadline:i.string,selectedStoriesImageWidth:i.number,shouldHideDangerousDek:i.bool,shouldHideSelectedStoriesByline:i.bool,shouldHideSelectedStoriesHeadline:i.bool,shouldShowStackedRatingsCard:i.bool,shouldUseDekForselectedStoriesHeadline:i.bool,snowplowEvent:i.object,stackedRatingsCardProps:i.object,summaryItemVariation:i.string,trackingNamespace:i.string.isRequired},c.defaultProps={sectionTitleVariation:"TextCenter",shouldHideDangerousDek:!1,shouldHideSelectedStoriesByline:!1,shouldHideSelectedStoriesHeadline:!1,shouldShowStackedRatingsCard:!1,shouldUseDekForselectedStoriesHeadline:!1,summaryItemVariation:"TextBelowDesktopOnlyThirds"},c.displayName="LargeDeviceSelectedStories",e.exports=c},77083:(e,t,o)=>{const a=o(67294),i=o(45697),{useIntl:r}=o(5917),n=o(85650),s=o(44031),l=o(70420).Z,{calculateSpacing:d}=o(79720),{componentTracking:m}=o(28601),{SelectedStoriesSectionTitle:c,SelectedStoriesCarousel:u,SelectedStory:p}=o(5418),g=o(57028),h=o(26215),y=({items:e,isDotClickable:t,sectionTitleVariation:o,selectedStoriesHeadline:i,shouldShowStackedRatingsCard:y,shouldUseDekForselectedStoriesHeadline:b,stackedRatingsCardProps:f,summaryItemVariation:w,shouldHideSelectedStoriesHeadline:S,shouldHideDangerousDek:C,snowplowEvent:$,trackingNamespace:k,actionBarConfig:v})=>{const T=r();if(!e.length)return null;const x=s[w];return a.createElement(u,null,!S&&a.createElement(c,{as:g[o],className:"SelectedStoriesSectionTitle",dangerousHed:b?i:T.formatMessage(l.selectedStoriesHeading),hasDividerBelow:!1}),a.createElement(n,{hasControls:!1,hasPagination:!0,className:"selected-stories-carousel",isDotClickable:t},e.map(((t,o)=>a.createElement(n.CarouselItem,{width:"auto",spacing:d(1.5),key:t.copilotID,"data-testid":"SelectedStoriesSummaryList"},a.createElement(p,{...t.image,...t,...f,analyticsDataAttribute:m.addDataSectionTitleAttribute(!0,k,o),snowplowEvent:$&&{...$,items:[{content_title:t.dangerousHed,content_url:t.url}],index:o,total_index:e.length,placement:"right-rail"},hideRubricItemSummary:!0,shouldHideBylines:!0,shouldHideDangerousDek:C,hasUnderlineHed:!1,hasBorder:!1,as:y?h:x,actionBarConfig:v}))))))};y.propTypes={actionBarConfig:i.object,isDotClickable:i.bool,items:i.arrayOf(i.shape({categories:i.shape({tags:i.array}),contributors:i.shape({author:i.shape({items:i.arrayOf(i.shape({dangerousBio:i.string,dangerousTitle:i.string,name:i.string,socialMedia:i.array,url:i.string}))})}),dangerousDek:i.string,dangerousHed:i.string,image:i.object,signalType:i.string,url:i.string})).isRequired,sectionTitleVariation:i.string,selectedStoriesHeadline:i.string,shouldHideDangerousDek:i.bool,shouldHideSelectedStoriesHeadline:i.bool,shouldShowStackedRatingsCard:i.bool,shouldUseDekForselectedStoriesHeadline:i.bool,snowplowEvent:i.object,stackedRatingsCardProps:i.object,summaryItemVariation:i.string,trackingNamespace:i.string.isRequired},y.defaultProps={isDotClickable:!1,sectionTitleVariation:"TextCenter",shouldHideDangerousDek:!1,shouldHideSelectedStoriesHeadline:!1,shouldShowStackedRatingsCard:!1,shouldUseDekForselectedStoriesHeadline:!1,summaryItemVariation:"TextBelowLeft"},y.displayName="SmallDeviceSelectedStories",e.exports=y},5418:(e,t,o)=>{Object.defineProperty(t,"__esModule",{value:!0}),t.SelectedStoriesCarousel=t.SelectedStory=t.SelectedStoriesGrid=t.SelectedStoriesSectionTitle=t.SelectedStoriesList=void 0;const a=o(92729),{default:i}=o(51117),{calculateSpacing:r,getTypographyStyles:n,maxScreen:s,minScreen:l}=o(79720),{maxThresholds:d}=o(28657),{BREAKPOINTS:m}=o(85326),c=o(32168),u=o(32246),{SummaryItemWrapper:p}=o(41849),{SummaryItemContent:g,SummaryItemDek:h}=o(88269),{SummaryItemHedBase:y}=o(27853),b=i(u).withConfig({displayName:"SelectedStoriesList"})``;t.SelectedStoriesList=b;const f=i.section.withConfig({displayName:"SelectedStoriesGrid"})`
  ${s(`${d.md}px`)} {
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
`;t.SelectedStoriesGrid=f;const w=i(c).withConfig({displayName:"SelectedStoriesSectionTitle"})`
  ${l(m.md)} {
    margin-top: ${r(5)};
    border-bottom-width: 1px;
  }

  ${l(m.md)} {
    margin-top: ${r(4)};
  }

  h2 {
    ${({theme:e})=>n(e,"typography.definitions.discovery.subhed-section-secondary")};
    justify-self: center;
  }

  ${s(m.md)} {
    margin-bottom: ${r(1)};
  }

  ${l(m.md)} {
    margin-bottom: ${r(2)};
  }
`;t.SelectedStoriesSectionTitle=w;const S=i.section.withConfig({displayName:"SelectedStory"})`
  text-align: left;

  .summary-item__content {
    padding-bottom: 0;
  }
`;t.SelectedStory=S;const C=i.section.withConfig({displayName:"SelectedStoriesCarousel"})`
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
  ${l(m.md)} {
    display: none;
  }
`;t.SelectedStoriesCarousel=C},94027:(e,t,o)=>{Object.defineProperty(t,"__esModule",{value:!0});const a=o(5917);t.default=(0,a.defineMessages)({profileLinkLabel:{id:"StackedNavigation.ProfileLinkLabel",defaultMessage:"My Profile",description:"Label for the profile link",isConfigurable:!0},navigationMenuButtonLabel:{id:"StackedNavigation.MenuButton",defaultMessage:"Open Navigation Menu",description:"Label for the menu button"},primaryLinksLabel:{id:"StackedNavigation.PrimaryLinksLabel",defaultMessage:"Primary",description:"ARIA label for the primary links"},utilityLinksLabel:{id:"StackedNavigation.UtilityLinksLabel",defaultMessage:"Utility",description:"ARIA label for utility links"},openSearchMenuLabel:{id:"StackedNavigation.OpenSearchMenuLabel",defaultMessage:"Open Search Menu",description:"ARIA label open search menu button"},searchLabel:{id:"StackedNavigation.SearchLabel",defaultMessage:"Search",description:"ARIA label for search link"},subscribeLabel:{id:"StackedNavigation.SubscribeLabel",defaultMessage:"Subscribe",description:"Text for the subscribe link"},drawerLabel:{id:"StackedNavigation.DrawerLabel",defaultMessage:"Navigation and Sign Up Menu",description:"ARIA label for the drawer modal"},bookmarkAlertLabel:{id:"StackedNavigation.BookmarkAlertLabel",defaultMessage:"Find anything you save across the site in your account",description:"Bookmark alert label before the link"},savedStoriesLabel:{id:"StackedNavigation.SavedStoriesLabel",defaultMessage:"",description:"Label for the link in bookmark alert"},primaryNavigationLabel:{id:"SiteHeader.ScrollingNavigation",defaultMessage:"Primary",description:"ARIA label for the whole primary navigation"}})},10710:(e,t,o)=>{const a=o(45697),i=o(67294),r=o(98288),n=o(36895),{PaymentGateway:s}=o(28576),l=o(7046),{componentTracking:d}=o(28601),{trackComponent:m}=o(40199),{SubtopicDiscoveryTitle:c,SubtopicDiscoveryFirstHed:u,SubtopicDiscoveryHedContainer:p,SubtopicDiscoveryImage:g,SubtopicDiscoveryItemContainer:h,SubtopicDiscoverySubsequentHed:y,SubtopicDiscoveryAdRail:b,SubtopicDiscoveryGridContent:f,SubtopicDiscoveryAdRailContainer:w,SubtopicDiscoverySummaryItem:S}=o(61653),C=({subItems:e,subItemsLengthLimit:t})=>{if(!e||!e.length)return[];const[o,...a]=e,{image:i}=o||{},{contentType:r}=i||{};return r?[o,...a.slice(0,t)]:C({subItems:a,subItemsLengthLimit:t})},$=({item:e,subItemsLengthLimit:t,firstHedIdx:o,shouldEnableBundleComponentAnalytics:a,trackingNamespace:s,shouldUseSummaryItem:l})=>{const m=d.addDataSectionTitleAttribute(a,`${s?.SubtopicDiscoveryItemHed} ${o+1} hero`),{dangerousCategoryTitle:c,parsedSubItems:b=[]}=e||{},f=C({subItems:b,subItemsLengthLimit:t});if(!f.length)return null;const[w,...$]=f,{artist:k,dangerousHed:v,genre:T,image:x,url:I}=w||{},{altText:B}=x||"";return i.createElement(h,null,i.createElement(p,null,i.createElement(n.DiscoveryCard,{name:c.label,url:c.link}),l?i.createElement(S,{...w,shouldHidePublishDate:!1,rubric:T,subHed:k,url:`/${I}/`}):i.createElement(i.Fragment,null,i.createElement(g,{href:`/${I}`,"aria-label":B,className:"SubtopicDiscoveryImage",...m},i.createElement(r,{...x,isLazy:!0})),i.createElement(u,{href:`/${I}`,"aria-label":v,className:"SubtopicDiscoveryFirstHed",...m},i.createElement("h2",{dangerouslySetInnerHTML:{__html:v}})))),!l&&($||[]).map(((e,t)=>{const{dangerousHed:r,url:n}=e||{},l=d.addDataSectionTitleAttribute(a,`${s?.SubtopicDiscoveryItemHed} ${o+1} secondary`,t);return i.createElement(p,{key:t},i.createElement(y,{href:`/${n}`,"aria-label":r,className:"SubtopicDiscoverySubsequentHed",...l},i.createElement("h2",{dangerouslySetInnerHTML:{__html:r}})))})))};$.propTypes={firstHedIdx:a.number,item:a.shape({dangerousCategoryTitle:a.shape({label:a.string,link:a.string}),parsedSubItems:a.arrayOf(a.shape({dangerousHed:a.string,image:a.object,url:a.string}))}),shouldEnableBundleComponentAnalytics:a.bool,shouldUseSummaryItem:a.bool,subItemsLengthLimit:a.number,trackingNamespace:a.object},$.defaultProps={shouldUseSummaryItem:!1};const k=({items:e,subItemsLengthLimit:t,shouldEnableBundleComponentAnalytics:o,trackingNamespace:a,shouldUseSummaryItem:r})=>e.map(((e,n)=>i.createElement($,{key:n,item:e,subItemsLengthLimit:t,firstHedIdx:n,shouldEnableBundleComponentAnalytics:o,trackingNamespace:a,shouldUseSummaryItem:r}))),v=({dangerousDek:e,dangerousHed:t,items:o,shouldShowContainerTitle:a,subItemsLengthLimit:r,showAdRightRail:n,shouldEnableBundleComponentAnalytics:d,shouldUseSummaryItem:u,trackingNamespace:p})=>(i.useEffect((()=>{m("SubtopicDiscovery")}),[]),i.createElement(i.Fragment,null,t&&a&&i.createElement(c,{dangerousDek:e,dangerousHed:t,hedTag:"h2"}),i.createElement(f,{shouldUseSummaryItem:u},i.createElement(k,{items:o,subItemsLengthLimit:r,shouldEnableBundleComponentAnalytics:d,shouldUseSummaryItem:u,trackingNamespace:p})),n&&i.createElement(w,{className:"grid-layout__aside"},i.createElement(l,null,i.createElement(s,{group:"ads"},i.createElement(b,{position:"rail"}))))));v.propTypes={dangerousDek:a.string,dangerousHed:a.string,items:a.array,shouldEnableBundleComponentAnalytics:a.bool,shouldShowContainerTitle:a.bool,shouldUseSummaryItem:a.bool,showAdRightRail:a.bool,subItemsLengthLimit:a.number,trackingNamespace:a.object},v.defaultProps={dangerousDek:"",dangerousHed:"",items:[],shouldShowContainerTitle:!1,shouldUseSummaryItem:!1,showAdRightRail:!1,subItemsLengthLimit:2},v.displayName="SubtopicDiscovery",e.exports=v},86345:(e,t,o)=>{const{asConfiguredComponent:a}=o(36380),i=o(10710);e.exports=a(i,"SubtopicDiscovery")},61653:(e,t,o)=>{const a=o(51117).default,{calculateSpacing:i,getColorToken:r,getTypographyStyles:n,minScreen:s,minMaxScreen:l}=o(79720),{BaseText:d}=o(74327),m=o(32168),c=o(46647),{BREAKPOINTS:u}=o(85326),{applyGridSpacing:p}=o(62470),{universalGridCore:g}=o(61774),h=o(44031),{SummaryItemHedBase:y}=o(27853),b=a(m.LineAboveLineBelowTextCenter).withConfig({displayName:"Title"})`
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
`;f.defaultProps={as:"a"};const w=a.div.withConfig({displayName:"SubtopicDiscoveryHedContainer"})`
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
`;S.defaultProps={as:"a"};const C=a.div.withConfig({displayName:"SubtopicDiscoveryItemContainer"})`
  grid-column: span 4;
  ${s(u.md)} {
    grid-column: span 3;
  }
`,$=a(d).withConfig({displayName:"SubtopicDiscoverySubsequentHed"})`
  text-decoration: none;
  line-height: 106%;

  & h2 {
    ${({theme:e})=>n(e,"typography.definitions.discovery.hed-bulletin-primary")}

    color: ${({theme:e})=>`${r(e,"colors.discovery.body.white.heading")};`}
  }
`;$.defaultProps={as:"a"};const k=a(c).withConfig({displayName:"SubtopicDiscoveryAdRail"})``,v=a.div.withConfig({displayName:"SubtopicDiscoveryAdRailContainer"})`
  display: block;
`,T=a.div.withConfig({displayName:"SubtopicDiscoveryGridContent"})`
  display: grid;
  grid-column: span 12;
  grid-template-columns: repeat(4, 1fr);
  ${l(u.sm,u.md)} {
    grid-row-gap: ${i(4)};
  }
  ${s(u.md)} {
    grid-template-columns: repeat(9, 1fr);
    column-gap: var(--grid-gap);
    row-gap: var(--grid-gap);
  }
  ${s(u.lg)} {
    grid-column: ${({shouldUseSummaryItem:e})=>e?"span 12":"span 11"};
  }
`,x=a("div").withConfig({displayName:"SubtopicDiscoveryGrid"})`
  ${g()};
  ${p("padding")};
`,I=a(h).withConfig({displayName:"SubtopicDiscoverySummaryItem"})`
  ${y} {
    ${({theme:e})=>n(e,"typography.definitions.discovery.hed-core-secondary")}
  }
`;e.exports={SubtopicDiscoveryTitle:b,SubtopicDiscoveryFirstHed:f,SubtopicDiscoveryHedContainer:w,SubtopicDiscoveryImage:S,SubtopicDiscoveryItemContainer:C,SubtopicDiscoverySubsequentHed:$,SubtopicDiscoveryAdRail:k,SubtopicDiscoveryGridContent:T,SubtopicDiscoveryAdRailContainer:v,SubtopicDiscoveryGrid:x,SubtopicDiscoverySummaryItem:I}},11748:(e,t,o)=>{const a=o(67294),i=o(45697),r=o(85650),n=o(86667),s=o(44031),{Podcasts:l,PodcastsSectionTitleWrapper:d,PodcastsSectionTitle:m,CarouselWrapper:c,PodcastsList:u}=o(12912),{calculateSpacing:p}=o(79720),g=({dangerousHed:e,hasDividerAbove:t,hasDividerBelow:o,hasBorder:i,hasItemsRule:g,hideIssueDate:h,items:y,minItemsRequired:b,shouldHidePublishDate:f,textAlign:w})=>b&&y?.length<b?null:a.createElement(l,{itemCount:y.length},a.createElement(d,null,a.createElement(m,{dangerousHed:e,hasDividerAbove:t,hasDividerBelow:o,textAlign:w})),3===y.length&&a.createElement(u,{as:n.ThreeColumns,hasItemsRule:g,hideIssueDate:h,items:y,shouldHidePublishDate:f}),a.createElement(c,null,a.createElement(r,{hasControls:!1,hasPagination:!0},y.map(((e,t)=>a.createElement(r.CarouselItem,{width:p(40),spacing:p(2),key:e.copilotID,"data-testid":"PodcastsList"},a.createElement(s,{key:t,...e,hasBorder:i,shouldHidePublishDate:f,hasRule:g,hideIssueDate:h})))))));g.propTypes={dangerousHed:i.string.isRequired,hasBorder:i.bool,hasDividerAbove:i.bool,hasDividerBelow:i.bool,hasItemsRule:i.bool,hideIssueDate:i.bool,items:i.arrayOf(i.shape({categories:i.shape({tags:i.array}),dangerousDek:i.string,dangerousHed:i.string,image:i.object,url:i.string})).isRequired,minItemsRequired:i.number,shouldHidePublishDate:i.bool,textAlign:i.string},g.defaultProps={hasBorder:!1,hasDividerAbove:!0,hasDividerBelow:!0,hasItemsRule:!1,hideIssueDate:!1,minItemsRequired:0,shouldHidePublishDate:!1,textAlign:"center"},e.exports=g},73015:(e,t,o)=>{const{asConfiguredComponent:a}=o(36380),{asThemedComponent:i}=o(3517),r=o(11748);e.exports=i(a(r,"SummaryAudioCollection"))},12912:(e,t,o)=>{const{default:a,css:i}=o(51117),r=o(32168),{SummaryItemDek:n}=o(88269),{SummaryItemBaseByline:s}=o(44621),l=o(48655),{GridItem:d}=o(14134),{calculateSpacing:m,getColorToken:c,maxScreen:u,minScreen:p}=o(79720),{applyGridSpacing:g}=o(62470),{BREAKPOINTS:h}=o(85326),{maxThresholds:y}=o(28657),b=a(l).withConfig({displayName:"PodcastsSectionTitleWrapper"})`
  ${g("padding")}

  ${d} {
    grid-column: 1/-1;
  }
`,f=a(r).withConfig({displayName:"SummaryAudioCollectionTitle"})`
  grid-column: 1/-1;
  border-top: 1px solid ${c("colors.discovery.body.white.accent")};
  border-bottom: 1px solid
    ${c("colors.discovery.body.white.accent")};
`,w=a.div.withConfig({displayName:"PodcastsList"})`
  padding-top: ${m(4)};
`,S=a(l.NoMargins).withConfig({displayName:"CarouselWrapper"})`
  ${g("padding")}

  ${d} {
    grid-column: 1/-1;
    width: 100%;
  }
`,C=a.section.withConfig({displayName:"SummaryAudioCollection"})`
  padding-top: ${m(5)};

  ${({theme:e})=>e&&`background: ${c(e,"colors.discovery.lead.secondary.background")};\n      }`}

  ${w} {
    ${n}, ${s} {
      display: none;
    }
    ${u(`${y.md}px`)} {
      display: none;
    }
  }

  ${S} {
    ${n}, ${s} {
      display: none;
    }

    ${({itemCount:e})=>3===e&&i`
        ${p(h.md)} {
          display: none;
        }
      `}
  }
`;e.exports={Podcasts:C,PodcastsSectionTitleWrapper:b,PodcastsSectionTitle:f,CarouselWrapper:S,PodcastsList:w}},58199:(e,t,o)=>{const a=o(94184),i=o(45697),r=o(67294),n=o(32168),s=o(32246),l=o(44031),{SummaryCollageEightTitle:d,SummaryCollageEightGrid:m,SummaryCollageEightTopTitle:c,SummaryCollageEightGridItemCollageFour:u,SummaryCollageEightGridItemList:p,SummaryCollageEightGridItemTitle:g,SummaryCollageEightSummaryCollageFour:h,SummaryCollageEightSummaryList:y,SummaryCollageEightRelatedRowMobileOnlyReorderTo3:b,SummaryCollageEightGridItemCollageFourTitle:f}=o(92912),{trackComponent:w}=o(40199),S=({className:e,curatedSearchHed:t,dangerousCategoryTitle:o,dangerousDek:i,dangerousHed:s,hasBackground:l,hasRoundedBorder:S,hasUnderlineHed:C,hideBottomBorders:$,hideRubricItemSummary:k,hideSummaryListDeks:v,hideVerticalBorders:T,isPartiallyCurated:x,isTitleFullWidth:I,items:B,recircRiver:E,rightColumnFeature:_,sectionTitleVariation:D,shouldEnableBundleComponentAnalytics:H,shouldHideBylines:N,shouldHideDangerousDek:P,shouldHidePublishDate:M,shouldShowRecipeBadge:F,shouldShowStackedRatingsCard:L,shouldUseDekAsHed:A,sumCollageFourItems:R,sumListItems:V,summaryListHed:W,summaryListSummaryItemVariation:O,summaryItemVariation:j,summarySectionTitleVariation:U,trackingNamespace:G})=>{r.useEffect((()=>{w("SummaryCollageEight")}),[]);const z=n[D],q=A?i:s,K=P?"":i,J=!!q,Z=W||t,Q={type:"click",label:s,subject:"summary_collage_eight"},Y=()=>r.createElement(g,{isPartiallyCurated:x,isTitleFullWidth:I},r.createElement(d,{as:z,dangerousHed:(x||I)&&o?o:q,isTitleFullWidth:I,dangerousDek:K}));let X={};return _&&(X={hasFeatured:!0,summaryItemFeatured:_}),r.createElement(m,{className:a("summary-collage-eight",{"summary-collage--without-vertical-borders":T},e),isPartiallyCurated:x,hasBackground:l},I&&r.createElement(c,{as:n.LineBelowTextCenter,dangerousHed:q,dangerousDek:K}),J&&!I&&Y(),r.createElement(u,{isPartiallyCurated:x,isTitleFullWidth:I},x&&!I&&r.createElement(f,{as:z,dangerousHed:q,dangerousDek:K}),r.createElement(h,{items:(x||I)&&R?R:B.slice(0,4),hasBorder:!$,placement:"secondary",hasUnderHeroItem:!0,hideLastFewSummaryImages:!1,hideSummaryListDeks:v,hideVerticalBorders:T,isPartiallyCurated:x,recircRiver:E,shouldEnableBundleComponentAnalytics:H,snowplowEvent:{...Q,total_index:8},shouldHideBylines:N,trackingNamespace:G?.main,underHeroItemVariation:j,hasRoundedBorder:S,shouldShowRecipeBadge:F,isTitleFullWidth:I,shouldShowStackedRatingsCard:L})),r.createElement(p,{hasHed:J,isPartiallyCurated:x,isTitleFullWidth:I},J&&I&&Y(),r.createElement(y,{...X,hasHed:J,dangerousHed:Z,hasUnderlineHed:C,hideBottomBorders:$,hideRubricItemSummary:k,shouldEnableBundleComponentAnalytics:H,shouldHideDangerousDek:!0,shouldHidePublishDate:M,shouldHoldImageSpace:!1,snowplowEvent:{...Q,total_index:8},items:(x||I)&&V?V:B.slice(4),placement:"right_rail",isPartiallyCurated:x,sectionTitleVariation:U,summaryItemVariation:O||j,recircRiver:E,shouldHideBylines:N,shouldShowStackedRatingsCard:L,trackingNamespace:G?.rightRail,hasRoundedBorder:S})),r.createElement(b,null))};S.propTypes={className:i.string,curatedSearchHed:i.string,dangerousCategoryTitle:i.string,dangerousDek:i.string,dangerousHed:i.string,hasBackground:i.bool,hasRoundedBorder:i.bool,hasUnderlineHed:i.bool,hideBottomBorders:i.bool,hideRubricItemSummary:i.bool,hideSummaryListDeks:i.bool,hideVerticalBorders:i.bool,isPartiallyCurated:i.bool,isTitleFullWidth:i.bool,items:i.arrayOf(i.shape(l.propTypes)),recircRiver:i.string,rightColumnFeature:i.shape({ctaUrl:i.string,header:i.string,ctaTextLabel:i.string,itemIndex:i.number,hideOnMobile:i.bool}),sectionTitleVariation:i.string,shouldEnableBundleComponentAnalytics:i.bool,shouldHideBylines:i.bool,shouldHideDangerousDek:i.bool,shouldHidePublishDate:i.bool,shouldShowRecipeBadge:i.bool,shouldShowStackedRatingsCard:i.bool,shouldUseDekAsHed:i.bool,sumCollageFourItems:i.object,sumListItems:i.object,summaryItemVariation:s.propTypes.summaryItemVariation,summaryListHed:i.string,summaryListSummaryItemVariation:i.string,summarySectionTitleVariation:i.string,trackingNamespace:i.object},S.defaultProps={hideBottomBorders:!1,hideRubricItemSummary:!1,hideSummaryListDeks:!1,hideVerticalBorders:!1,isPartiallyCurated:!1,items:[],sectionTitleVariation:"TextLeft",shouldHideBylines:!1,shouldHideDangerousDek:!0,shouldHidePublishDate:!0,shouldShowStackedRatingsCard:!1,shouldUseDekAsHed:!1,summaryItemVariation:"SideBySideThirdsImageRight",summaryListSummaryItemVariation:null,summarySectionTitleVariation:"TextLeft"},S.displayName="SummaryCollageEight",e.exports=S},59215:(e,t,o)=>{const{asConfiguredComponent:a}=o(36380),i=o(58199);e.exports=a(i,"SummaryCollageEight")},92912:(e,t,o)=>{const{default:a,createGlobalStyle:i,css:r}=o(51117),{BREAKPOINTS:n}=o(85326),{applyGridSpacing:s,cssVariablesGrid:l}=o(62470),{cssVariablesCollage:d}=o(61774),{calculateSpacing:m,getColorToken:c,getTypographyStyles:u,minScreen:p,maxScreen:g,minMaxScreen:h}=o(79720),{SectionTitleHed:y}=o(80577),{VersoIssueFeatureMagazineIssueDate:b,VersoIssueFeatureMagazineIssueName:f}=o(29697),w=o(23982),S=o(32246),{SummaryCollageFourUnderMainItem:C,SummaryCollageFourSummaryListItem:$,SummaryCollageFourMainItem:k}=o(52340),{StackedRatingsCardWrapper:v,ImageWrapper:T,ContentWrapper:x,Hed:I}=o(92729),B=r`
  ${x} {
    ${({shouldShowStackedRatingsCard:e})=>e&&"padding-left:0"}
  }
`,E=a.div.withConfig({displayName:"SummaryCollageEightTitle"})`
  ${y} {
    ${u("typography.definitions.discovery.subhed-section-collection")}
    ${g(n.md)} {
      justify-self: ${({isTitleFullWidth:e})=>e&&"center"};
    }
  }
`,_=a.div.withConfig({displayName:"SummaryCollageEightTitle"})`
  ${y} {
    ${u("typography.definitions.discovery.subhed-section-collection")}
    margin-bottom: ${m(3)};
  }
`,D=a.section.withConfig({displayName:"SummaryCollageEightGrid"})`
  ${l()}

  display: grid;
  gap: 0 var(--grid-gap);
  grid-template-columns: repeat(4, 1fr);
  ${s("padding")}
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
`,H=a.div.withConfig({displayName:"SummaryCollageEightTopTitle"})`
  grid-column: 1 / -1;
  margin-top: ${m(6)};
  margin-bottom: ${m(4)};
  border-bottom-color: ${c("colors.discovery.body.white.accent")};
  padding-bottom: ${m(2)};
  ${p(n.lg)} {
    margin-top: ${m(4)};
  }
`,N=a.div.withConfig({displayName:"SummaryCollageEightGridItemTitle"})`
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
`,P=a.div.withConfig({displayName:"SummaryCollageEightGridItemCollageFour"})`
  grid-column: 1 / -1;
  order: 1;

  ${p(n.lg)} {
    grid-column-gap: var(--grid-gap);
    grid-column: 1 / span 9;
    grid-row: ${({isTitleFullWidth:e})=>e?"2 / span 4":"1 / span 3"};
    grid-row-gap: ${m(2)};
  }
  ${({isPartiallyCurated:e})=>e&&`\n  ${h(n.md,`calc(${n.lg} - 1px)`)} {\n    grid-column-gap: var(--grid-gap);\n    grid-column: 1 / span 12;\n    grid-row-gap: ${m(2)};\n    grid-row: 1 / span 1;\n    grid-template-rows: repeat(2, 0.75fr);\n  }\n  `}
`,M=a.div.withConfig({displayName:"SummaryCollageEightGridItemList"})`
  grid-column: 1 / -1;
  order: ${({hasHed:e})=>e?3:2};
  margin: 0;
  border-top: none;
  padding: 0;

  ${v} {
    display: grid;
    border-top: 1px solid ${c("colors.discovery.body.white.border")};
    ${T} {
      display: grid;
      grid-area: image;
      align-items: center;
    }
    ${x} {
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
`,F=r`
  ${k} {
    position: unset;
    margin-bottom: 0;
    border-bottom: none;
    ${({shouldShowStackedRatingsCard:e})=>e&&`padding-bottom: ${m(6)};`}

    ${I} {
      ${({shouldShowStackedRatingsCard:e})=>e&&u("typography.definitions.discovery.hed-feature")}
    }
    ${B}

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
  ${C} {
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

  ${$} {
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

    ${v}:first-child {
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
    ${I} {
      ${({shouldShowStackedRatingsCard:e})=>e&&u("typography.definitions.discovery.hed-core-secondary")}
    }

    ${B}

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
`,L=a(w).withConfig({displayName:"SummaryCollageEightSummaryCollageFour"})`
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
      ${F}
    }
  }
`,A=a(S.Collection).withConfig({displayName:"SummaryCollageEightSummaryList"})`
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

      ${I} {
        ${({shouldShowStackedRatingsCard:e})=>e&&u("typography.definitions.discovery.hed-bulletin-primary")}
      }
    }
    ${B}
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
`,R=i`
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
`;e.exports={SummaryCollageEightTitle:E,SummaryCollageEightGrid:D,SummaryCollageEightTopTitle:H,SummaryCollageEightGridItemCollageFour:P,SummaryCollageEightGridItemList:M,SummaryCollageEightGridItemTitle:N,SummaryCollageEightSummaryList:A,SummaryCollageEightSummaryCollageFour:L,SummaryCollageEightRelatedRowMobileOnlyReorderTo3:R,SummaryCollageEightGridItemCollageFourTitle:_}},1588:(e,t,o)=>{const a=o(45697),i=o(67294),r=o(44031),n=o(32168),{SummaryCollageTwoColumnWrapper:s,SummaryCollageOneColumnWrapper:l,GridWithMargins:d,SummaryCollageFiftyFiftyTitleWrapper:m,Wrapper:c,StickyColumn:u,FeaturedSummaryItem:p,ShowMoreButtonWrapper:g}=o(21257),{TitleWrapper:h}=o(78153),{useColumnsComponent:y}=o(14225),b=o(86449),{sizes:f}=o(28657),{BaseWrap:w}=o(74327),{componentTracking:S}=o(28601),{useResizeObserver:C}=o(47041),{RESOLUTION_MAP:$}=o(77832),k=o(38915),v=({Ad:e,breakpoint:t,columnItemLimit:o,columnItemType:a,columnSummaryItemVariation:r,customButtonText:f,dangerousHed:v,dangerousDek:T,featuredItemHedTag:x,featuredSummaryItemVariation:I,hasBackground:B,hasBorder:E,hasCollapsedAd:_,hasPadding:D,hasPaddingTop:H,hasFeaturedItemMorePadding:N,hasFetauredItemStickyColumnPadding:P,hasLimitedHeightStickyColumn:M,hasRule:F,hasWrapperPadding:L,hideIssueDate:A,hideRubricItemSummary:R,hideSourceTagName:V,hasShowMoreButtonBottomMargin:W,hasRuleColumnItem:O,items:j,layout:U,mobileColumnItemType:G,mobileColumnSummaryItemVariation:z,mobImageAlignment:q,mosaicPosition:K,hasDekPaddingBottom:J,sectionTitleVariation:Z,shouldHideDekOnMobileView:Q,shouldHideItemCount:Y,shouldEnableBundleComponentAnalytics:X,shouldHidePublishDate:ee,showOneColumnReverse:te,hasShowMoreButton:oe,showMoreBtnStyle:ae,showMoreButtonURL:ie,showMoreButtonVariation:re,stickyPosition:ne,summaryItemStickTopThreshold:se,summaryItemVariation:le,trackingNamespace:de})=>{const[me,ce]=i.useState($.NONE),[ue,pe]=i.useState(!1),[ge,he]=i.useState(0),ye=i.useRef(null),be=k[re],[fe,we]=y(me,ce),Se=i.useCallback((()=>()=>{if(window){const e=window.matchMedia(`(min-width: ${se}px)`);return Boolean(e?.matches)}return!1}),[se]),[Ce,$e]=i.useState(!1);if(C((()=>se&&pe(Se()))),i.useEffect((()=>{se&&pe(Se())}),[se,pe,Se]),i.useEffect((()=>{if(!ye.current)return;const e=ye.current.querySelector(".summary-item__content");if(e){if("function"==typeof ResizeObserver){const t=new ResizeObserver((()=>{he(e?.offsetHeight||0)}));return t.observe(e),()=>{t.disconnect()}}he(e?.offsetHeight||0)}}),[ye]),i.useEffect((()=>{const e=()=>{window.innerWidth<1024?$e(!0):$e(!1)};return e(),window.addEventListener("resize",e),()=>window.removeEventListener("resize",e)})),!((e=[])=>e.length>=4&&e.length<=7)(j))return null;const ke=n[Z],[ve,...Te]=j,xe=de?.hero||v,Ie=de?.aside||v,Be=S.addDataSectionTitleAttribute(X,xe,de?.hero?"":0),Ee="one-column"===U?l:s,_e="one-column"===U?d:c,De=ue?"two-column":U,He=ue?"top":ne,Ne={columnItemLimit:o,columnItemType:a,columnSummaryItemVariation:r,hasRule:O,layout:U,items:Te,shouldEnableBundleComponentAnalytics:X,trackingNamespace:Ie,breakpoint:t,hasBackground:B,hasCollapsedAd:_,hideIssueDate:A,isLastElement:!0,hasDekPaddingBottom:J,shouldHoldImageSpace:!0,shouldHidePublishDate:ee,hideRubricItemSummary:R,hideSourceTagName:V};return Ce&&(Ne.columnItemType=G||a,Ne.columnSummaryItemVariation=z||r,Ne.shouldHideDekOnMobileView=Q,Ne.imageAlignment=q,Ne.isLastElement=!1),ve&&x&&(ve.hedTag=x),i.createElement(Ee,{hasBackground:B,hasPaddingTop:H,hasWrapperPadding:L,showOneColumnReverse:te,breakpoint:t},v&&("one-column"===U?i.createElement(m,null,i.createElement(h,{hasPadding:D,as:ke,dangerousHed:v,dangerousDek:T})):i.createElement(h,{hasPadding:D,as:ke,dangerousHed:v,dangerousDek:T})),i.createElement(_e,{hasDangerousHed:Boolean(v),layout:De,stickyPosition:He,breakpoint:t,isSummaryItemStickTopScreen:ue},i.createElement(u,{ref:ye,layout:De,stickyPosition:He,hasPadding:P,hasLimitedHeightStickyColumn:M,isSummaryItemStickTopScreen:ue,summaryItemContentHeight:ge},i.createElement(p,{...ve,className:"summary-collage-fifty-fifty-item-0",hasBorderOnMobileAndTabletOnly:!0,analyticsDataAttribute:Be,featuredSummaryItemVariation:I,hasBorder:E,hasMorePadding:N,hasRule:F,hideIssueDate:A,hideRubricItemSummary:R,hideSourceTagName:V,shouldHideItemCount:Y,shouldHidePublishDate:ee,shouldHoldImageSpace:!0,shouldUseMediumBreakpoint:!0,shouldHandleOverlayForLongHed:!0})),i.createElement(w,null,"one-column"===U?i.createElement(i.Fragment,null,i.createElement(b,{...Ne})):i.createElement(i.Fragment,null,i.createElement(fe,{layout:U,items:Te,shouldEnableBundleComponentAnalytics:X,trackingNamespace:Ie,variation:le,breakpoint:t,Ad:e,mosaicPosition:K,hasCollapsedAd:_,...we})))),oe&&i.createElement(g,{hasShowMoreButtonBottomMargin:W},i.createElement(be,{btnStyle:ae,label:f,ariaLabel:f,href:ie,inputKind:"link"})))};v.propTypes={Ad:a.func,breakpoint:a.oneOf(f),columnItemLimit:a.number,columnItemType:a.string,columnSummaryItemVariation:a.string,customButtonText:a.string,dangerousDek:a.string,dangerousHed:a.string,featuredItemHedTag:a.oneOf(["h2","h3"]),featuredSummaryItemVariation:a.string,hasBackground:a.bool,hasBorder:a.bool,hasCollapsedAd:a.bool,hasDekPaddingBottom:a.bool,hasFeaturedItemMorePadding:a.bool,hasFetauredItemStickyColumnPadding:a.bool,hasLimitedHeightStickyColumn:a.bool,hasPadding:a.bool,hasPaddingTop:a.bool,hasRule:a.bool,hasRuleColumnItem:a.bool,hasShowMoreButton:a.bool,hasShowMoreButtonBottomMargin:a.bool,hasWrapperPadding:a.bool,hideIssueDate:a.bool,hideRubricItemSummary:a.bool,hideSourceTagName:a.bool,items:a.arrayOf(a.shape(r.propTypes)).isRequired,layout:a.oneOf(["one-column","two-column"]),mobileColumnItemType:a.string,mobileColumnSummaryItemVariation:a.string,mobImageAlignment:a.oneOf(["top","default","bottom"]),mosaicPosition:a.object,sectionTitleVariation:a.string,shouldEnableBundleComponentAnalytics:a.bool,shouldHideDekOnMobileView:a.bool,shouldHideItemCount:a.bool,shouldHidePublishDate:a.bool,showMoreBtnStyle:a.oneOf(["filled","outlined","text"]),showMoreButtonURL:a.string,showMoreButtonVariation:a.oneOf(["Primary","Utility","UtilityInverted"]),showOneColumnReverse:a.bool,stickyPosition:a.oneOf(["top","bottom"]),summaryItemStickTopThreshold:a.number,summaryItemVariation:a.string,trackingNamespace:a.object},v.defaultProps={breakpoint:"lg",columnItemLimit:3,columnItemType:"RatingsCard",columnSummaryItemVariation:"SideBySideThirdsImageRight",customButtonText:"See More",featuredSummaryItemVariation:"OverlayCenterLimitedHeight",hasBackground:!1,hasBorder:!1,hasDekPaddingBottom:!0,hasFetauredItemStickyColumnPadding:!1,hasLimitedHeightStickyColumn:!1,hasPaddingTop:!0,hasRule:!1,hasRuleColumnItem:!1,hasShowMoreButton:!1,hasShowMoreButtonBottomMargin:!0,hasWrapperPadding:!0,hideIssueDate:!0,hideRubricItemSummary:!1,layout:"two-column",mobImageAlignment:"default",mosaicPosition:{},sectionTitleVariation:"LineAboveLineBelowTextCenter",shouldEnableBundleComponentAnalytics:!1,shouldHideDekOnMobileView:!1,shouldHideItemCount:!1,shouldHidePublishDate:!0,showMoreBtnStyle:"outlined",showMoreButtonURL:"",showMoreButtonVariation:"Utility",showOneColumnReverse:!1,stickyPosition:"top",summaryItemVariation:"TextBelowDesktopOnlyThirds"},v.displayName="SummaryCollageFiftyFifty",e.exports=v},77832:(e,t)=>{Object.defineProperty(t,"__esModule",{value:!0}),t.RESOLUTION_MAP=void 0,t.RESOLUTION_MAP={LARGE:"large",SMALL:"small",MEDIUM:"medium",X_SMALL:"x-small",X_LARGE:"x-large",NONE:"none"}},14225:(e,t,o)=>{Object.defineProperty(t,"__esModule",{value:!0}),t.useColumnsComponent=void 0;const a=o(67294),{RESOLUTION_MAP:i}=o(77832),r=o(99426),n=o(74600),s={[i.LARGE]:n,[i.MEDIUM]:r,[i.SMALL]:r,[i.X_SMALL]:r,[i.X_LARGE]:n,[i.NONE]:()=>null},l={[i.LARGE]:{isLastElement:!0},[i.MEDIUM]:{isLastElement:!1},[i.SMALL]:{isLastElement:!1},[i.X_SMALL]:{isLastElement:!1},[i.X_LARGE]:{isLastElement:!0},[i.NONE]:{}};t.useColumnsComponent=(e,t)=>{const o=a.useMemo((()=>s[e]),[e]),r=a.useMemo((()=>l[e]),[e]);return a.useEffect((()=>{const e=()=>{window.innerWidth>=1024?t(i.LARGE):window.innerWidth<1024&&window.innerWidth>=768?t(i.MEDIUM):t(i.SMALL)};return e(),window.addEventListener("resize",e),()=>window.removeEventListener("resize",e)}),[t]),[o,r]}},53167:(e,t,o)=>{const{asConfiguredComponent:a}=o(36380),i=o(1588);e.exports=a(i,"SummaryCollageFiftyFifty")},86449:(e,t,o)=>{const a=o(45697),i=o(67294),{Container:r,Column:n,SecondaryColumnWrapper:s,OneColumnWrapper:l}=o(21257),d=o(17983),{componentTracking:m}=o(28601),c=o(44031),u=({breakpoint:e,columnItemLimit:t,columnItemType:o,columnSummaryItemVariation:a,hasRule:u,hideIssueDate:p,items:g,isLastElement:h,hasDekPaddingBottom:y,hideRubricItemSummary:b,hideSourceTagName:f,trackingNamespace:w,shouldEnableBundleComponentAnalytics:S,shouldHideDekOnMobileView:C,shouldHidePublishDate:$,imageAlignment:k})=>{const v=g.slice(0,t),T="SummaryItem"===o?c[a]:d,x={leftColumn:[]};return v.forEach(((e,o)=>{const a=o+2,r=m.addDataSectionTitleAttribute(S,w,o,!1);x.leftColumn.push(i.createElement(l,{key:o,"data-slot":`${o+2}`},i.createElement(T,{...e,analyticsDataAttribute:r,key:`one-column-vertical-element-${o+1}`,className:`summary-collage-fifty-fifty-item-${o+1}`,hasBorder:!(o+1===t),hasRule:u,hideIssueDate:p,position:a,hedTag:"h3",hasDekPaddingBottom:y,shouldHoldImageSpace:!0,shouldHideDekOnMobileView:C,shouldHidePublishDate:$,imageAlignment:k,hideRubricItemSummary:b,hideSourceTagName:f})))})),i.createElement(r,{breakpoint:e,isLastElement:h},i.createElement(s,null,Object.values(x).map(((e,t)=>i.createElement(n,{key:`one-columns-vertical-column-${t+1}`},[...e])))))};u.displayName="OneColumn",u.propTypes={breakpoint:a.string,columnItemLimit:a.number,columnItemType:a.string,columnSummaryItemVariation:a.string,hasDekPaddingBottom:a.bool,hasRule:a.bool,hideIssueDate:a.bool,hideRubricItemSummary:a.bool,hideSourceTagName:a.bool,imageAlignment:a.string,isLastElement:a.bool,items:a.array,shouldEnableBundleComponentAnalytics:a.bool,shouldHideDekOnMobileView:a.bool,shouldHidePublishDate:a.bool,trackingNamespace:a.string,variation:a.string},e.exports=u},99426:(e,t,o)=>{const a=o(27361),i=o(45697),r=o(67294),{PaymentGateway:n}=o(28576),{AdWrapper:s,Container:l,Column:d,SecondaryColumnWrapper:m}=o(21257),{connector:c}=o(92078),u=o(44031),{useOnAdFilled:p}=o(84540),{componentTracking:g}=o(28601),{TwoColumnsWithHorizontalAdMosaicWrapper:h}=o(29517),y=({Ad:e,breakpoint:t,adPosition:o,componentConfig:i,hasCollapsedAd:c,items:y,shouldEnableBundleComponentAnalytics:b,trackingNamespace:f,variation:w,mosaicPosition:S})=>{const{horizontalPosition:C}=S||{},$=u[w],k={leftColumn:[],rightColumn:[]},v={leftColumn:[],rightColumn:[]},[T,,x]=p("mid-content-ad"),[I,,B]=p("moasic-ad"),E=a(i,"SummaryItem.settings.hasBorderOnMobileAndTabletOnly",!1),_=r.createElement(h,{hasMobileOnlyBorder:E,key:`two-columns-vertical-native-ad-${y.length+1}`},r.createElement(s,{isHidden:!I},r.createElement(n,{group:"ads"},r.createElement(e,{position:"mosaic",onFilled:B}))));let D=C;return C>y.length&&(D=y.length),y.forEach(((e,t)=>{const o=g.addDataSectionTitleAttribute(b,f,t);((e,t,o)=>{o%2==0?t.leftColumn.push(e):t.rightColumn.push(e)})(r.createElement($,{...e,analyticsDataAttribute:o,key:`two-columns-horizontal-element-${t+1}`,className:`summary-collage-fifty-fifty-item-${t+1}`,hedTag:"h3"}),t<4?k:v,t),(e=>{if(e===D-1){const t=e<4?k:v;let o;o=e<4?D%2==0?t.rightColumn:t.leftColumn:D%2==0?t.leftColumn:t.rightColumn,o.push(_)}})(t)})),r.createElement(l,{breakpoint:t},r.createElement(m,null,Object.values(k).map(((e,t)=>r.createElement(d,{key:`two-columns-horizontal-first-column-${t+1}`},[...e])))),r.createElement(s,{isHidden:c??!T},r.createElement(n,{group:"ads"},r.createElement(e,{position:o||"mid-content",onFilled:x,shouldDisplayLabel:!0}))),(H=v,Object.values(H).some((e=>e?.length))&&r.createElement(m,{hasTopSpacing:!0},Object.values(v).map(((e,t)=>r.createElement(d,{key:`two-columns-horizontal-second-column-${t+1}`},[...e]))))));var H};y.displayName="TwoColumnsWithHorizontalAd",y.propTypes={Ad:i.func,adPosition:i.string,breakpoint:i.string,componentConfig:i.object,hasCollapsedAd:i.bool,items:i.array,mosaicPosition:i.object,shouldEnableBundleComponentAnalytics:i.bool,trackingNamespace:i.string,variation:i.string},e.exports=c(y,{keysToPluck:["componentConfig"]})},74600:(e,t,o)=>{const a=o(45697),i=o(67294),{AdWrapper:r,Container:n,Column:s,SecondaryColumnWrapper:l}=o(21257),{PaymentGateway:d}=o(28576),m=o(44031),{useOnAdFilled:c}=o(84540),{componentTracking:u}=o(28601),p=({Ad:e,breakpoint:t,hasCollapsedAd:o,items:a,isLastElement:p,trackingNamespace:g,shouldEnableBundleComponentAnalytics:h,variation:y,mosaicPosition:b})=>{const{verticalPosition:f}=b||{},w=m[y],[S,,C]=c("rail-ad"),[$,,k]=c("moasic-ad"),v={leftColumn:[],rightColumn:[]};let T=f;return f&&f>a.length&&(T=a.length),a.forEach(((t,a)=>{const n=a+2,s=u.addDataSectionTitleAttribute(h,g,a);let l=[];const m=v.leftColumn.length;let c=v.rightColumn.length;var p;n>3&&o&&(c-=1),l=m<=c?v.leftColumn:v.rightColumn,l.push(i.createElement(w,{...t,analyticsDataAttribute:s,key:`two-columns-vertical-element-${a+1}`,className:`summary-collage-fifty-fifty-item-${a+1}`,position:n,hedTag:"h3"})),3===n&&v.rightColumn.push(i.createElement(r,{isHidden:o??!S,key:`two-columns-vertical-rail-ad-${a+1}`},i.createElement(d,{group:"ads"},i.createElement(e,{position:"rail",onFilled:C})))),T&&a===T-1&&l.push((p=a+1,i.createElement(r,{isHidden:o??!$,key:`two-columns-vertical-native-ad-${p}`},i.createElement(d,{group:"ads"},i.createElement(e,{position:"mosaic",onFilled:k})))))})),i.createElement(n,{breakpoint:t,isLastElement:p},i.createElement(l,null,Object.values(v).map(((e,t)=>i.createElement(s,{key:`two-columns-vertical-column-${t+1}`},[...e])))))};p.displayName="TwoColumnsWithVerticalAd",p.propTypes={Ad:a.func,breakpoint:a.string,hasCollapsedAd:a.bool,hasTagLabel:a.bool,isLastElement:a.bool,items:a.array,mosaicPosition:a.object,shouldEnableBundleComponentAnalytics:a.bool,trackingNamespace:a.string,variation:a.string},e.exports=p},29517:(e,t,o)=>{const a=o(51117).default,{calculateSpacing:i}=o(79720),{applyMobileOnlyBorder:r}=o(34638),n=a.div.withConfig({displayName:"TwoColumnsWithHorizontalAdMosaicWrapper"})`
  margin-bottom: ${i(2)};
  ${r}
`;e.exports={TwoColumnsWithHorizontalAdMosaicWrapper:n}},21257:(e,t,o)=>{const a=o(67294),{default:i,css:r}=o(51117),{maxThresholds:n,minThresholds:s}=o(28657),{BREAKPOINTS:l}=o(85326),{maxScreen:d,minScreen:m,calculateSpacing:c,getTypographyStyles:u,getColorToken:p}=o(79720),{applyGridSpacing:g,cssVariablesGrid:h}=o(62470),{GridItem:y}=o(14134),b=o(48655),f=o(44031),w=o(68437),{OverlaySummaryItemHed:S,OverlaySummaryItemResponsiveAsset:C,OverlaySummaryItemWrapper:$}=o(12365),{ContentWrapper:k,SideBySideRatingsCardWrapper:v}=o(69741),{SectionTitleRoot:T}=o(80577),{ClampContent:x}=o(57632),{SummaryItemWrapper:I,SummaryItemContent:B,SummaryItemDek:E}=o(88269),{SummaryItemImageLink:_}=o(86726),{SummaryItemHedBase:D}=o(27853),{ResponsiveImagePicture:H}=o(7230),N=i(b.WithMargins).withConfig({displayName:"SummaryCollageTwoColumnWrapper"})`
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

  @media (max-width: ${s.lg}px) {
    .summary-item__content.summary-item__content {
      padding-bottom: 0;
    }
  }
  ${({hasPaddingTop:e})=>e?"":"padding-top: 0"}
`,P=i.div.withConfig({displayName:"OneColumnWrapper"})`
  margin-bottom: ${c(4)};

  @media (min-width: ${s.xl}px) {
    width: 100%;
  }
`,M=i.span.withConfig({displayName:"Title"})`
  margin-bottom: ${c(2)};
`,F=i.div.withConfig({displayName:"StickyColumn"})`
  width: 100%;
  @media (max-width: ${n.lg}px) {
    position: relative;
  }

  ${({stickyPosition:e="top",layout:t="two-column",hasLimitedHeightStickyColumn:o=!1,isSummaryItemStickTopScreen:a=!1})=>"one-column"!==t&&"top"===e&&r`
      @media (min-width: ${s.xl}px) {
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

  ${$} {
    width: 100%;
  }
  ${I} {
    width: 100%;
  }
  ${C} {
    height: auto;
  }

  ${({isSummaryItemStickTopScreen:e,summaryItemContentHeight:t})=>e&&r`
      ${_} {
        margin-right: auto;
        margin-left: auto;
        width: fit-content;
        ${H} {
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
        ${D} {
          margin-bottom: ${c(1)};
        }
      }
    `}
`,L=i.div.withConfig({displayName:"SummaryCollageOneColumnWrapper"})`
  ${({hasWrapperPadding:e})=>e?`\n      padding: ${c(4)} 0;\n\n      ${m(l.md)} {\n        padding: ${c(8)} 0;\n      }\n    `:"padding: 0;"}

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

      ${P} {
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

      ${M} {
        border-top-color: ${p("colors.discovery.body.white.accent")};
        border-bottom-color: ${p("colors.discovery.body.white.accent")};
        ${d(`${n.lg}px`)} {
          margin-bottom: ${c(3)};
        }
      }
    `}
`,A=i(b.EvenAny).withConfig({displayName:"Wrapper"})`
  && {
    grid-auto-flow: row;

    @media (min-width: ${s.xl}px) {
      grid-auto-flow: column;
      grid-template-columns: minmax(0, 1fr) 50%;
    }
  }
`,R=i(b.WithMargins).withConfig({displayName:"GridWithMargins"})`
  grid-column: 1/-1;

  ${({stickyPosition:e,layout:t,isSummaryItemStickTopScreen:o})=>"one-column"===t&&"bottom"===e&&r`
      @media (min-width: ${s.xl}px) and (orientation: portrait) {
        & > div:nth-child(1) {
          display: flex;
          position: sticky;
          top: 0;
          margin-bottom: auto;
        }
      }
      @media (min-width: ${s.xl}px) and (orientation: landscape) {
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
  max-width: ${l.xxl};
`,W=i(b.EvenAny).withConfig({displayName:"SecondaryColumnWrapper"})`
  width: 100%;

  && {
    ${({hasTopSpacing:e})=>e&&`\n      margin-top: ${c(4)};\n  `}
  }

  > ${y} {
    grid-gap: ${c(2)};
    grid-auto-flow: row;
  }

  @media (min-width: ${s.lg}px) {
    width: 80%;
  }

  @media (min-width: ${s.xl}px) {
    width: 100%;
  }
`,O=i.div.withConfig({displayName:"Column"})`
  margin-bottom: auto;
`,j=i(O).withConfig({displayName:"Container"})`
  display: none;

  ${({isLastElement:e,breakpoint:t})=>!e&&`\n    @media (max-width: ${n[t]}px) {\n      display: block;\n    }\n\n    @media (max-width: ${n.md}px) {\n      ${W} {\n        row-gap: 0;\n      }\n    }\n  `}

  ${({isLastElement:e,breakpoint:t})=>e&&`\n    @media (min-width: ${n[t]+1}px) {\n      display: block;\n    }\n  `}
`,U=i.div.withConfig({displayName:"AdWrapper"})`
  max-width: 100%;

  @media (min-width: ${s.xl}px) {
    margin-bottom: ${c(5)};
  }

  ${({isHidden:e})=>e&&"\n    height: 0;\n    padding: 0;\n    margin: 0;\n    visibility: hidden;\n  "}
`;O.displayName="Column";const G=i((({featuredSummaryItemVariation:e,contentType:t,...o})=>{const i={recipe:w,review:f[e],article:f[e],gallery:f[e]}[t]||f[e];return a.createElement(i,{...o,contentType:t})})).withConfig({displayName:"FeaturedSummaryItem"})`
  ${S} {
    ${u("typography.definitions.discovery.hed-break-out")}
  }

  ${({hasMorePadding:e})=>e&&`\n  @media (min-width: ${l.lg}) {\n    padding: 0 ${c(5)};\n  }\n\n  @media (min-width: ${l.xl}) {\n    padding: 0 ${c(10)};\n  }\n  \n  @media (min-width: ${l.xxl}) {\n    padding: 0 ${c(15)};\n  }\n  `};
`,z=i.div.withConfig({displayName:"ShowMoreButtonWrapper"})`
  display: grid;
  max-width: fit-content;
  place-items: center;
  ${({hasShowMoreButtonBottomMargin:e})=>(e=>{const t=e?8:0;return`\n    margin: ${c(4)} auto ${c(t)};\n    @media (min-width: ${l.lg}) {\n      margin: ${c(3)} auto ${c(t)};\n    }\n  `})(e)}
`;e.exports={SummaryCollageTwoColumnWrapper:N,SummaryCollageOneColumnWrapper:L,Wrapper:A,GridWithMargins:R,SummaryCollageFiftyFiftyTitleWrapper:V,Title:M,StickyColumn:F,SecondaryColumnWrapper:W,OneColumnWrapper:P,Column:O,Container:j,AdWrapper:U,FeaturedSummaryItem:G,ShowMoreButtonWrapper:z}},28716:(e,t,o)=>{const a=o(94184),i=o(45697),r=o(67294),{useEffect:n,useState:s}=o(67294),l=o(23493),{componentTracking:d}=o(28601),m=o(32168),c=o(44031),u=o(7279),p=o(32574),{trackComponent:g}=o(40199),{SummaryCollageFiveBGWrapper:h,SummaryCollageFiveFooterWrapper:y,SummaryCollageFiveSectionTitle:b,SummaryCollageFiveItem:f,SummaryCollageFiveWrapper:w}=o(24701),{asConfiguredComponent:S}=o(36380),C=o(26215),$=({className:e,dangerousDek:t,dangerousHed:o,featuredFooter:i,hasBylineBeforeDek:S,hideRubricItemSummary:$,hideVerticalBorders:k,hasLightBackground:v,hasMinimalSummaryItem:T,hasSectionTitleDekColor:x,hasTopPadding:I,items:B,recircRiver:E,sectionTitleVariation:_,shouldAlignDekAtBottom:D,shouldHideBylines:H,shouldHideMetadataSecondary:N,shouldMakePrimaryCardSticky:P,shouldEnableBundleComponentAnalytics:M,shouldShowDek:F,shouldShowStackedRatingsCard:L,shouldTitleHasTopSpacing:A,shouldUseFeaturedFooter:R,shouldUseAlternativeStyle:V,summaryItemRubricVariation:W,summaryItemVariation:O,trackingNamespace:j,variations:U,variationName:G})=>{const[z,q]=s(0),K=()=>{const e=document.querySelector(".site-navigation");let t=0;e&&({offsetHeight:t}=e),q(t/8)};if(n((()=>{g("SummaryCollageFive",G)}),[G]),n((()=>{if(P){const e=l(K,150);return window.addEventListener("scroll",e),()=>{window.removeEventListener("scroll",e)}}})),B.length<5)return null;const{shouldDisplayItemsBelow:J,shouldShowSubHed:Z}=U||{},Q=T?{shouldHideBylines:!0,hideRubricItemSummary:!0,shouldHidePublishDate:!0,shouldHideMetadataSecondary:!0,shouldHideIcon:!0,shouldHideDangerousDek:!0,hasUnderlineHed:!1,hasTighterVerticalSpacing:!0}:{},Y=m[_]||m,X=B.slice(0,5),ee=o;let te=0,oe={};return L&&(oe={hasIcon:!0,hasRoundedBorder:!1,hasRubric:!0,maxDekLines:0,maxHedLines:0}),r.createElement(h,{hasLightBackground:v},r.createElement(w,{className:a("summary-collage-five",e),dangerousHed:o,hasMinimalSummaryItem:T,hasTopPadding:I,hideVerticalBorders:k,shouldDisplayItemsBelow:J,shouldUseAlternativeStyle:V,shouldHideBottomMargin:!0},r.createElement(b,{as:Y,dangerousHed:o,hedTag:"h2",className:"summary-collage-five__title",dangerousSubHed:Z&&t?t:void 0,dangerousDek:F&&t?t:void 0,hasSectionTitleDekColor:x,hasTopSpacing:A,shouldUseAlternativeStyle:V}),X.filter((e=>e.image)).map(((e,t)=>{const o=c[J?0===t?"SideBySideTwoThirdsImageLeft":"SideBySideThirdsImageRightHedOnly":O],a=L?C:o,i=d.addDataSectionTitleAttribute(M,0===t?j?.center:j?.aside,t>0?te++:void 0);return r.createElement(f,{as:a,...e,...oe,DangerousHedProp:ee,key:t,hasMinimalSummaryItem:T,isSticky:P&&0===t,analyticsDataAttribute:i,hasBylineBeforeDek:S,headerHeight:z,hedTag:"h3",hideRubricItemSummary:$,shouldDisplayItemsBelow:J,summaryItemPosition:t+1,recircRiver:E,rubricVariation:W,shouldAlignDekAtBottom:D,shouldHideBylines:H,shouldHideMetadataSecondary:N,shouldUseAlternativeStyle:V,...Q})})),R&&i&&i.link&&i.label&&r.createElement(y,null,r.createElement(u.Utility,{btnStyle:"text",href:i.link,inputKind:"link",label:i.label,ButtonIcon:p,hasEnableIcon:!0}))))};$.propTypes={className:i.string,dangerousDek:i.string,dangerousHed:i.string,featuredFooter:i.shape({link:i.string,label:i.string}),hasBylineBeforeDek:i.bool,hasLightBackground:i.bool,hasMinimalSummaryItem:i.bool,hasSectionTitleDekColor:i.bool,hasTopPadding:i.bool,hideRubricItemSummary:i.bool,hideVerticalBorders:i.bool,items:i.arrayOf(i.shape(c.propTypes)).isRequired,recircRiver:i.string,sectionTitleVariation:i.string,shouldAlignDekAtBottom:i.bool,shouldEnableBundleComponentAnalytics:i.bool,shouldHideBylines:i.bool,shouldHideMetadataSecondary:i.bool,shouldMakePrimaryCardSticky:i.bool,shouldShowDek:i.bool,shouldShowStackedRatingsCard:i.bool,shouldTitleHasTopSpacing:i.bool,shouldUseAlternativeStyle:i.bool,shouldUseFeaturedFooter:i.bool,summaryItemRubricVariation:i.string,summaryItemVariation:i.string,trackingNamespace:i.object,variationName:i.string,variations:i.shape({shouldDisplayItemsBelow:i.bool,shouldShowSubHed:i.bool})},$.defaultProps={dangerousDek:"",hasBylineBeforeDek:!1,hasLightBackground:!1,hasMinimalSummaryItem:!1,hasSectionTitleDekColor:!1,hasTopPadding:!1,hideRubricItemSummary:!1,hideVerticalBorders:!1,sectionTitleVariation:"LineAboveLineBelowTextCenter",shouldAlignDekAtBottom:!1,shouldHideBylines:!1,shouldHideMetadataSecondary:!1,shouldMakePrimaryCardSticky:!1,shouldShowDek:!1,shouldShowStackedRatingsCard:!1,shouldUseAlternativeStyle:!1,summaryItemVariation:"TextBelowLeft",variations:{shouldDisplayItemsBelow:!1,shouldShowSubHed:!1}},$.displayName="SummaryCollageFive",e.exports=S($,"SummaryCollageFive")},47736:(e,t,o)=>{e.exports=o(50684)},24701:(e,t,o)=>{const{default:a,css:i}=o(51117),{calculateSpacing:r,getColorToken:n,getTypographyStyles:s,getLinkStyles:l,minMaxScreen:d,minScreen:m,maxScreen:c}=o(79720),{minThresholds:u,maxThresholds:p}=o(28657),{cssVariablesCollage:g,universalGridCore:h}=o(61774),{BREAKPOINTS:y}=o(85326),{ButtonIconWrapper:b,ButtonLabel:f}=o(41909),{cssVariablesGrid:w,applyGridSpacing:S}=o(62470),{ResponsiveClipWrapper:C}=o(499),{SpanWrapper:$}=o(89676),{ResponsiveImageContainer:k}=o(7230),{RubricWrapper:v}=o(7320),{ContentWrapper:T,StackedRatingsCardWrapper:x}=o(92729),{applyGridMixin:I}=o(34638),{SummaryItemHedBase:B}=o(27853),{SummaryItemWrapper:E,SummaryItemStickyWrapper:_}=o(88269),D=a.div.withConfig({displayName:"SummaryCollageFiveFooterWrapper"})`
  display: flex;
  grid-column: 1 / -1;
  align-items: center;
  justify-content: flex-end;

  a {
    ${({theme:e})=>l(e,"colors.consumption.lead.standard.link")};
    ${b} {
      padding-left: ${r(.3)};

      .icon-arrow {
        transform: scale(0.6);
        width: 18px;
      }
    }
  }
  ${f} {
    ${({theme:e})=>s(e,"typography.definitions.foundation.link-secondary")};
  }
`,H=a.span.withConfig({displayName:"SummaryCollageFiveSectionTitle"})`
  grid-column: 1/-1;
  grid-row: 1;
  ${({shouldUseAlternativeStyle:e})=>e?`margin-bottom: ${r(0)};`:` margin-bottom: ${r(2)};\n    @media (min-width: ${y.md}) {\n      margin-bottom: ${r(1)};\n    }\n    @media (min-width: ${y.lg}) {\n      margin-bottom: ${r(0)};\n    }`}
`,N=`\n  &&& {\n    ${m(y.md)} {\n      padding-right: ${r(3)};\n      padding-left: ${r(3)};\n\n      .summary-item__content.summary-item__content--minimal {\n        padding-top: ${r(4)};\n      }\n\n      .summary-item__image {\n        padding-right: ${r(2)};\n        padding-left: ${r(2)};\n      }\n    }\n\n    @media (min-width: ${u.md+1}px) {\n      padding-right: ${r(1)};\n      padding-left: ${r(1)};\n\n      .summary-item__image {\n        padding: 0;\n      }\n    }\n\n    ${m(y.lg)} {\n      padding-right: ${r(3)};\n      padding-left: ${r(3)};\n\n      .summary-item__image {\n        padding: 0;\n      }\n    }\n  }\n`,P=i`
  .summary-item__hed {
    ${m(y.md)} {
      ${s("typography.definitions.discovery.hed-core-secondary")};
    }
  }
`,M=i`
  && {
    border-top: 1px solid ${n("colors.discovery.body.white.border")};
    padding-top: ${r(4)};
  }
`,F=i`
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
`,L=i`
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
      ${s("typography.definitions.discovery.hed-break-out")};
    }
  }

  .summary-item__dek {
    ${s("typography.definitions.discovery.description-core")};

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
      ${`\n  ${w()}\n    \n  display: grid;\n  grid-column-gap: ${r(2)};\n  grid-template-areas: 'image content';\n  grid-template-columns: repeat(2, 1fr);\n  align-items: center;\n\n  &.summary-item--layout-position-image-right {\n    grid-template-areas: 'content image';\n  }\n\n  &.summary-item--videodekposition {\n    ${m(`${p.md}px`)} {\n      border-bottom: 0;\n    }\n\n    .summary-item__image-link {\n      max-width: 100%;\n    }\n  }\n\n  &.summary-item--videodekposition:first-of-type {\n    ${c(y.md)} {\n      display: block;\n    }\n  }\n\n  .summary-item__asset-container--align-top {\n    align-self: start;\n  }\n\n  .summary-item__asset-container {\n    grid-area: image;\n  }\n\n  .summary-item__content {\n    grid-area: content;\n    padding-top: 0;\n  }\n\n  &.summary-item--videodekposition:first-of-type\n    > .summary-item__content--margintop {\n    padding-top: 0;\n    ${m(y.md)} {\n      margin-top: calculate-spacing(2);\n    }\n  }\n`};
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
`,A=i`
  && {
    grid-column: 1 / 4;
    grid-row: 3 / span 1;
    padding-right: 16px;
  }

  &.summary-item--has-border-sides {
    border-right: none;
  }

  ${F}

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
`,R=i`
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

  ${F}
  ${d("1025px",`calc(${y.xl} - 1px)`)} {
    .summary-item__content--bottom-dek {
      margin-right: ${r(-2)};
    }
  }
`,V=i`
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

  ${F}
  ${d("1025px",`calc(${y.xl} - 1px)`)} {
    .summary-item__content--bottom-dek {
      margin-right: ${r(-2)};
    }
  }
`,W=i`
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
  ${F}
  &.summary-item--has-border-sides {
    && {
      border-right-style: none;
    }
  }
`,O=a.div.withConfig({displayName:"SummaryCollageFiveItem"})`
  grid-column: 1 / -1; //1

  .summary-item__image,
  ${k} {
    width: 100%;
  }

  ${C} {
    margin-bottom: 0;
  }

  /* Remove bottom border from all devices except mobile */
  && {
    ${m(y.md)} {
      border-bottom: none;
    }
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
        ${C} {
          margin-bottom: 0;
        }
      }
      ${(e=>{switch(e){case 1:return L;case 2:return A;case 3:return R;case 4:return V;case 5:return W;default:return""}})(t)};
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

  ${$}.summary-item__image {
    ${d(0,y.md)} {
      width: auto;
    }
  }

  ${e&&N}

  .summary-item__hed {
    ${s("typography.definitions.discovery.hed-break-out")};

    ${m(y.md)} {
      ${s("typography.definitions.discovery.hed-feature")};
    }
  }

  .summary-item__dek {
    @media (max-width: ${y.md}) {
      ${s("typography.definitions.discovery.description-feature")};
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
          ${P}
          ${m(y.md)} {
            position: relative; /* 2 */
            grid-column: 1 / span 3; /* 1 */
            grid-row: 2; /* 1 */
            ${!e&&"grid-row: 1;"}
            &.summary-item--card {
              margin-bottom: 0;
            }
          }
          ${t&&M}
        `;case 3:return i`
          ${P}
          &.summary-item {
            ${m(y.md)} {
              margin-bottom: 0;
            }
          }
          ${m(y.md)} {
            grid-column: 1 / span 3;
          }
        `;case 4:return i`
          ${P}
          ${m(y.md)} {
            position: relative; /* 2 */
            grid-column: 10 / span 3; /* 1 */
            grid-row: 2; /* 1 */
            ${!e&&"grid-row: 1;"}
            &.summary-item--card {
              margin-bottom: 0;
            }
          }
          ${t&&M}
        `;case 5:return i`
          ${P}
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

  ${({headerHeight:e})=>e&&`\n    ${_} {\n      top: ${r(e)};\n    }\n  `}
`,j=`\n&& {\n  .summary-item__rubric {\n    margin-bottom: ${r(2)};\n  }\n\n  .summary-item__hed {\n    margin-bottom: ${r(2)};\n  }\n\n  .summary-item--card {\n    .summary-item__content {\n      padding-top: ${r(2)};\n    }\n  }\n\n\n  ${m(y.lg)} {\n    .summary-item__rubric {\n      margin-bottom: ${r(2)};\n    }\n\n    .summary-item__hed {\n      margin-bottom: ${r(2)};\n\n      &.summary-item__hed--no-margin-bottom {\n        margin-bottom: 0;\n      }\n    }\n  }\n}\n`,U=`\n  ${m(y.lg)} {\n        .summary-item__dek {\n          margin-bottom: ${r(1)};\n        }\n\n        .summary-item__metadata-primary {\n          margin-bottom: ${r(1)};\n        }\n\n        .summary-item__metadata-secondary {\n          margin-bottom: ${r(2)};\n        }\n      }\n  }\n`,G=a("div").withConfig({displayName:"SummaryCollageFiveWrapper"})`
  ${g()};
  ${h()};
  ${S("padding")};

  ${d(0,y.md)} {
    ${H} {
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

    ${({dangerousHed:e})=>e?` ${O}:not(:nth-child(2)) {\n            ${U}\n      };`:`${j}{\n          ${O}:not(:first-child) {\n              ${U}\n          }\n        };`}
        
    ${({shouldUseAlternativeStyle:e})=>e?`${B} {\n            margin: ${r(2)} 0;\n          }\n          ${E} {\n            padding-bottom: ${r(2)};\n            ${c(y.md)} {\n              padding: ${r(2)} 0;\n            }\n          }\n        \n      & > div[data-section-title='summary collage 5/hero'] {\n            ${c(y.md)} {\n              margin-top: ${r(3)};\n            }\n        \n            ${d(`${p.md}px`,`${p.lg}px`)} {\n              margin-top: ${r(1)};\n            }\n        \n            ${m(y.lg)} {\n              margin-top: 0;\n            }\n          }`:""}
`,z=a.div.withConfig({displayName:"SummaryCollageFiveBGWrapper"})`
  ${({hasLightBackground:e,theme:t})=>e&&`\n      background: ${n(t,"colors.discovery.body.light.background")};\n    `}
`;e.exports={SummaryCollageFiveBGWrapper:z,SummaryCollageFiveFooterWrapper:D,SummaryCollageFiveSectionTitle:H,SummaryCollageFiveItem:O,SummaryCollageFiveWrapper:G}},50684:(e,t,o)=>{const{asVariation:a}=o(95545),i=o(28716);i.RowsWithDekAndItemsBelow=a(i,"RowsWithDekAndItemsBelow",{shouldDisplayItemsBelow:!0,shouldShowSubHed:!0},{}),e.exports=i},36066:(e,t,o)=>{const a=o(94184),i=o(45697),r=o(67294),{useEffect:n,useState:s}=o(67294),l=o(50361),d=o(23493),m=o(32246),c=o(44031),{componentTracking:u}=o(28601),{trackComponent:p}=o(40199),{SummaryCollageFourUnderMainItem:g,SummaryCollageMainItemBadge:h,SummaryCollageFourMainItem:y,SummaryCollageFourSummaryListItem:b,SummaryCollageFourSubMainItem:f,SummaryCollageFourSubMainItem2:w,SummaryCollageFourWrapper:S}=o(52340),C=o(26215),$=({className:e,dangerousHed:t,shouldEnableSubItems:o,hasBordersForFirstAndLastItem:i,hasRoundedBorder:$,hasTitleBorder:k,hasUnderHeroItem:v,hideBottomBorders:T,hideRubricItemSummary:x,hideLastFewSummaryImages:I,hideSummaryListDeks:B,hideSummaryMainItemDeks:E,hideVerticalBorders:_,isMainSummaryItemSticky:D,items:H,placement:N,recircRiver:P,shouldEnableBundleComponentAnalytics:M,shouldHideBylines:F,shouldHidePublishDate:L,shouldShowRecipeBadge:A,shouldUseHedCoreSecondaryToken:R,sectionTitleVariation:V,shouldShowStackedRatingsCard:W,snowplowEvent:O,summaryItemVariation:j,trackingNamespace:U,hasCoverCollage:G,underHeroItemVariation:z,isTitleFullWidth:q})=>{r.useEffect((()=>{p("SummaryCollageFour")}),[]);const[K,J]=s(0),Z=()=>{let e=document.querySelector(".site-navigation").offsetHeight;e/=8,J(e)};n((()=>{if(D){const e=d(Z,150);return window.addEventListener("scroll",e),()=>{window.removeEventListener("scroll",e)}}}));const Q=l(H),Y=I?Q.map(((e,t)=>(t>1&&e.image&&!G&&(e.image=null),G&&0===t&&(e.rubricVariation="Inverted",e.shouldHideEventDate=!1,e.metadataPrimary=""),e))):Q,X="recipe"===Y[0].contentType,ee=v?3:void 0,te=u.addDataSectionTitleAttribute(M,U?.hero||t),oe=u.addDataSectionTitleAttribute(M,U?.under||t),ae=G?c.OverlayCenter:c[j];let ie={};return W&&(ie={hasRubric:!0,ratingMethod:"starRating",sectionTitle:t}),r.createElement(S,{className:a("summary-collage-four",e,{"summary-collage--without-vertical-borders":_}),hasTitleBorder:k,hasCoverCollage:G},r.createElement(y,{...Y[0],hasCoverCollage:G,as:W?C:ae,analyticsDataAttribute:te,className:"summary-collage-four__main-item",headerHeight:K,hideRubricItemSummary:x,isMainSummaryItemSticky:D,recircRiver:P,shouldHideBylines:F,shouldHideDangerousDek:E,shouldHidePublishDate:L,hasBordersForFirstAndLastItem:i,snowplowEvent:{...O,total_index:8},placement:"hero",...ie,hasRoundedBorder:$,isTitleFullWidth:q}),A&&X&&r.createElement(h,{award:{badgeUrl:"/verso/static/epicurious/assets/icons/featuredRecipeBadge.svg"},hasStaticPositionedAward:!0}),!o&&r.createElement(b,{className:"summary-collage-four__summary-list-item",hasUnderHeroItem:v,hasBordersForFirstAndLastItem:i,hideBottomBorders:T,hideVerticalBorders:_,as:m.Collection,dangerousHed:t,shouldEnableBundleComponentAnalytics:M,sectionTitle:t,placement:N,snowplowEvent:O,shouldHideDangerousDek:B,items:Y.slice(1,ee),sectionTitleVariation:V,summaryItemVariation:j,shouldHideBylines:F,shouldHidePublishDate:L,trackingNamespace:U?.aside,recircRiver:P,hasCoverCollage:G,hasRoundedBorder:$,shouldUseHedCoreSecondaryToken:R,shouldShowStackedRatingsCard:W}),o&&r.createElement(r.Fragment,null,r.createElement(f,{...Y[1],hasCoverCollage:G,as:W?C:ae,analyticsDataAttribute:te,hideRubricItemSummary:x,recircRiver:P,snowplowEvent:{...O,total_index:8},shouldHideBylines:F,shouldHideDangerousDek:E,shouldHidePublishDate:L,...ie}),r.createElement(w,{...Y[2],hasCoverCollage:G,as:W?C:ae,analyticsDataAttribute:te,hideRubricItemSummary:x,recircRiver:P,shouldHideBylines:F,shouldHideDangerousDek:E,shouldHidePublishDate:L,...ie})),v&&r.createElement(g,{...Y[3],hasCoverCollage:G,as:W?C:c[z],analyticsDataAttribute:oe,className:"summary-collage-four__under-main-item",hideRubricItemSummary:x,recircRiver:P,shouldHideBylines:F,shouldHideDangerousDek:E,shouldHidePublishDate:L,...ie}))};$.propTypes={className:i.string,dangerousHed:i.string,hasBordersForFirstAndLastItem:i.bool,hasCoverCollage:i.bool,hasRoundedBorder:i.bool,hasTitleBorder:i.bool,hasUnderHeroItem:i.bool,hideBottomBorders:i.bool,hideLastFewSummaryImages:i.bool,hideRubricItemSummary:i.bool,hideSummaryListDeks:i.bool,hideSummaryMainItemDeks:i.bool,hideVerticalBorders:i.bool,isMainSummaryItemSticky:i.bool,isTitleFullWidth:i.bool,items:i.arrayOf(i.shape(c.propTypes)).isRequired,placement:i.string,recircRiver:i.string,sectionTitleVariation:i.string,shouldEnableBundleComponentAnalytics:i.bool,shouldEnableSubItems:i.bool,shouldHideBylines:i.bool,shouldHidePublishDate:i.bool,shouldShowRecipeBadge:i.bool,shouldShowStackedRatingsCard:i.bool,shouldUseHedCoreSecondaryToken:i.bool,snowplowEvent:i.object,summaryItemVariation:i.string,trackingNamespace:i.object,underHeroItemVariation:i.string},$.defaultProps={hasBordersForFirstAndLastItem:!1,hasTitleBorder:!0,hasUnderHeroItem:!1,hideBottomBorders:!1,hideLastFewSummaryImages:!0,hideRubricItemSummary:!1,hideSummaryListDeks:!0,hideSummaryMainItemDeks:!1,hideVerticalBorders:!1,isMainSummaryItemSticky:!1,sectionTitleVariation:"TextLeft",shouldEnableSubItems:!1,shouldHideBylines:!1,shouldHidePublishDate:!0,shouldShowStackedRatingsCard:!1,shouldUseHedCoreSecondaryToken:!1,summaryItemVariation:"TextBelowLeft",underHeroItemVariation:"TextBelowLeft"},e.exports=$},23982:(e,t,o)=>{const{asConfiguredComponent:a}=o(36380),i=o(36066);i.displayName="SummaryCollageFour",e.exports=a(i,"SummaryCollageFour")},52340:(e,t,o)=>{const{css:a,default:i}=o(51117),{calculateSpacing:r,getColorToken:n,minScreen:s,minMaxScreen:l,getTypographyStyles:d,getColorStyles:m}=o(79720),{applyGridSpacing:c}=o(62470),{cssVariablesCollage:u,universalGridCore:p}=o(61774),{SectionTitleHed:g}=o(80577),{SummaryListTitle:h}=o(41849),y=o(73699),{BadgeImage:b}=o(25143),{BREAKPOINTS:f}=o(85326),{OverlaySummaryItemHed:w,OverlaySummaryItemDate:S,OverlaySummaryItemContent:C}=o(12365),{SummaryItemContent:$}=o(88269),k=i.div.withConfig({displayName:"SummaryCollageFourMainItem"})`
  && {
    grid-column: 1 / -1;
    ${({isTitleFullWidth:e})=>e&&a`
        grid-row: 1 / span 3;
      `};
    margin-bottom: ${r(5)};
    border-bottom: 0;
    ${({hasCoverCollage:e})=>e&&`\n      height: ${r(90)};\n      margin-bottom: ${r(4)};\n      .rubric{\n        background-color: transparent;\n        padding: unset;\n      }\n      ${s(f.md)} {\n        margin-bottom: ${r(6)};\n      }\n    `};

    ${w} {
      ${({theme:e})=>d(e,"typography.definitions.discovery.hed-feature")};
      ${({theme:e})=>m(e,"color","colors.discovery.body.black.heading")};
      margin-top: ${r(.5)};
      margin-bottom: 0;
    }

    ${S} {
      margin-top: ${r(.75)};
    }

    ${C} {
      padding: 0 0 ${r(9)} 0;
    }

    img {
      object-fit: cover;
      object-position: top;
      ${({hasRoundedBorder:e})=>e&&"\n      border-radius:10px;\n    "}
    }

    ${s(f.lg)} {
      grid-column: ${({hasCoverCollage:e})=>e?"1 / span 12":"1 / span 8"};
      padding-right: 0;

      .summary-item__image-link,
      .summary-item__inline-video,
      .summary-item__content {
        padding-right: 0;
      }
    }

    ${({isMainSummaryItemSticky:e})=>e&&`\n      ${s(f.lg)} {\n        position: sticky;\n        margin-bottom: auto;\n      }\n    `};

    ${({headerHeight:e})=>e&&`\n      ${s(f.lg)} {\n        top: ${r(e)};\n      }\n    `};

    ${({hasBordersForFirstAndLastItem:e})=>e&&a`
        border-bottom: 1px solid
          ${n("colors.discovery.body.white.border")};
        ${s(f.sm)} {
          ${$} {
            margin-bottom: ${r(2)};
            padding-bottom: ${r(0)};
          }
          margin-bottom: ${r(2)};
          padding-bottom: ${r(0)};
        }
        ${s(f.md)} {
          ${$} {
            margin-bottom: ${r(2)};
            padding-bottom: ${r(0)};
          }
          margin-bottom: ${r(1)};
        }
        ${s(f.lg)} {
          ${$} {
            padding-bottom: ${r(0)};
          }
          margin-bottom: auto;
        }
      `}
  }

  .summary-item__hed {
    ${d("typography.definitions.discovery.hed-break-out")};

    ${s(f.md)} {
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
  ${s(f.lg)} {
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
        ${s(f.lg)} {
        position: relative;
        margin-bottom: 0;
        overflow: hidden;
      }

      &:first-child {
        padding-top: 0;
      }

      &:last-child {
        border-bottom: none;

        ${l(0,f.md)} {
          margin-bottom: 0;
          padding-bottom: 0;
        }

        ${l(0,f.lg)} {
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

  ${({hasCoverCollage:e})=>!e&&`\n      && {\n        ${s(f.lg)} {\n          grid-column: 9 / -1;\n          margin-left: calc(var(--border-offset) * -1);\n          border-left: 1px solid\n            ${n("colors.discovery.body.white.border")};\n          padding-left: var(--border-offset);\n          width: calc(100% + var(--border-offset));\n        }\n      `}
  ${({hasCoverCollage:e})=>e&&`\n        &&{\n          ${c("padding")}\n          border-top: unset;\n          .summary-item {\n            margin: unset;\n            ${l(0,f.md)} {\n              margin-bottom: ${r(4)};\n              padding-bottom: ${r(2)};\n            }\n            &:last-child {\n              border-bottom: unset;\n              padding-bottom: ${r(5)};\n              ${s(f.md)} {\n                padding-bottom: ${r(2)};\n              }\n            }\n          }\n          ${s(f.md)} {\n              .summary-list__items{\n                display: grid;\n                grid-template-columns: repeat(12,1fr);\n                column-gap: var(--grid-gap);\n                row-gap: var(--grid-gap);\n        \n                .summary-list__item {\n                  &:nth-of-type(1){\n                    grid-column:1 / span 4;\n                  }\n                  &:nth-of-type(2){\n                    grid-column:5 / span 4;\n                  }\n                  &:nth-of-type(3){\n                    grid-column:9 / span 4;\n                  }\n                }\n              }\n            }\n          }  \n        }\n    `}

  ${({hideVerticalBorders:e})=>e&&"&&& {\n      border-left: 0;\n      padding-left: 0;\n      }"}

  ${({hasUnderHeroItem:e})=>e&&"grid-row-end: span 2;"}

  ${({hasBordersForFirstAndLastItem:e})=>e&&a`
      .summary-item:last-child {
        border-bottom: 1px solid
          ${n("colors.discovery.body.white.border")};
        ${s(f.sm)} {
          ${$} {
            padding-bottom: ${r(0)};
          }
          margin-bottom: ${r(0)};
          padding-bottom: ${r(2)};
        }
        ${s(f.md)} {
          ${$} {
            margin-bottom: ${r(2)};
            padding-bottom: ${r(0)};
          }
          padding-bottom: ${r(0)};
        }
        ${s(f.lg)} {
          margin-bottom: ${r(0)};
        }
      }
    `}
    img {
    ${({hasRoundedBorder:e})=>e&&"\n        border-radius:10px;\n      "}
  }
`,B=i.div.withConfig({displayName:"SummaryCollageFourUnderMainItem"})`
  grid-column: 1 / -1;

  ${s(f.lg)} {
    grid-column: ${({hasCoverCollage:e})=>e?"1 / span 12":"1 / span 8"};
    border-top: 1px solid ${n("colors.discovery.body.white.border")};
    border-bottom: none;
  }

  .summary-item__asset-container {
    ${s(f.lg)} {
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
`;e.exports={SummaryCollageFourMainItem:k,SummaryCollageMainItemBadge:T,SummaryCollageFourSubMainItem:v,SummaryCollageFourSubMainItem2:x,SummaryCollageFourSummaryListItem:I,SummaryCollageFourUnderMainItem:B,SummaryCollageFourWrapper:E}},18553:(e,t,o)=>{const a=o(94184),i=o(45697),r=o(67294),{useState:n,useEffect:s}=o(67294),l=o(32168),d=o(32246),m=o(44031),c=o(7046),{PaymentGateway:u}=o(28576),{SummaryCollageNineTitle:p,SummaryCollageNineTitleWrapper:g,SummaryCollageNineSummaryCollageFour:h,SummaryCollageNineSummaryList:y,SummaryCollageNineGrid:b,SummaryCollageNineGridItemList:f,SummaryCollageNineGridItemListButtonWrapper:w,SummaryCollageNineAdRailContainer:S,SummaryCollageNineAdRail:C,SummaryCollageNineSummaryCarousel:$,SummaryCollageNineSummaryListItems:k}=o(94569),v=o(28657),{trackComponent:T}=o(40199),x=o(38915),I=({className:e,curatedSearchHed:t,dangerousDek:o,dangerousHed:i,shouldEnableChannelFeatures:m,featuredDangerousHed:I,featuredFooter:B,hasUnderlineHed:E,hideBottomBorders:_,hideRubricItemSummary:D,hideVerticalBorders:H,hideBottomBordersforMainFour:N,listItemsLimit:P,isCenterAlignedWithTopDividerOnly:M,items:F,primarySummaryItemVariation:L,rightColumnFeature:A,recircRiver:R,sectionTitleVariation:V,shouldUseFeaturedTitleAndFooter:W,shouldEnableBundleComponentAnalytics:O,shouldHideBylines:j,shouldHideBylinesInSummaryList:U,shouldHideDangerousDek:G,shouldHideDangerousDekInFeaturedItems:z,shouldHideDangerousDekInSummaryList:q,shouldLimitListItemsOnMobile:K,shouldUseDekAsHed:J,showTopBorderInSummaryTitle:Z,summaryListSummaryItemVariation:Q,summaryListHed:Y,summaryItemVariation:X,summarySectionTitleVariation:ee,trackingNamespace:te,showSummaryCarousel:oe})=>{const[ae,ie]=r.useState(!0);r.useEffect((()=>{T("SummaryCollageNine")}),[]);const re=l[V],ne=J?o:W&&I||i,se=G?"":o,le=Y||t,de=!!ne,[me,ce]=n(5);let ue={};return A&&(ue={hasFeatured:!0,summaryItemFeatured:A}),s((()=>{K&&window.innerWidth<v.minThresholds.xl&&ce(P)}),[P,K]),r.createElement(b,{className:a("summary-collage-nine",{"summary-collage--without-vertical-borders":H},e),enableChannelFeatures:m},ne&&r.createElement(g,{showTopBorderInSummaryTitle:Z,enableChannelFeatures:m},r.createElement(p,{as:re,dangerousHed:ne,dangerousDek:se,enableChannelFeatures:m})),r.createElement(h,{shouldEnableBundleComponentAnalytics:O,items:F.slice(0,4),hasBorder:!_,hideBottomBorders:N,hasUnderHeroItem:!0,hideLastFewSummaryImages:!1,hideSummaryListDeks:z,hideSummaryMainItemDeks:z,hideVerticalBorders:H,recircRiver:R,enableChannelFeatures:m,shouldHideBylines:j,summaryItemVariation:L,trackingNamespace:te?.main,underHeroItemVariation:X,shouldEnableSubItems:m}),m&&r.createElement(r.Fragment,null,r.createElement(k,{hideVerticalBorders:!0,as:d.Collection,shouldEnableBundleComponentAnalytics:O,hasSectionTitlePrimary:!1,shouldHideDangerousDek:!0,items:F.slice(0,4),summaryItemVariation:"TextBelowLeft",shouldHideBylines:j,shouldHidePublishDate:!0,trackingNamespace:te?.aside,recircRiver:R,hasUnderlineHed:!1,rubricVariation:"DiscoveryItem"}),oe&&r.createElement($,{items:F.slice(4,4+me),summaryItemVariation:"SideBySideDenseNoAsset",shouldEnableChannelFeatures:m,shouldShowViewAllButton:!1,shouldHideBylines:!0,shouldHideDangerousDek:!0,shouldHidePublishDate:!0,hasCarouselControls:!1,shouldHideCarouselFooter:!0,isSummaryHeadingSecondary:!0,shouldShowAllContentWhenDense:!0,hasModerateSpacing:!1})),r.createElement(f,{hasHed:de,isCenterAlignedWithTopDividerOnly:M,enableChannelFeatures:m,showSummaryCarousel:oe},r.createElement(y,{...ue,displayHed:ne,dangerousHed:le,enableChannelFeatures:m,footerWithLink:W?B:{},hasUnderlineHed:E,hideBottomBorders:_,hideRubricItemSummary:D,shouldEnableBundleComponentAnalytics:O,shouldHideDangerousDek:q,shouldHidePublishDate:!0,shouldHoldImageSpace:!1,items:F.slice(4,4+me),sectionTitleVariation:ee,summaryItemVariation:Q||X,recircRiver:R,shouldHideBylines:j||U,trackingNamespace:te?.rightRail}),r.createElement(w,null,K&&r.createElement(x.Primary,{className:"button--show-list",onClickHandler:()=>{ce(ae?5:P),ie(!ae)},label:ae?"Show More":"Show Less",inputKind:"button"}))),m&&r.createElement(S,{className:"grid-layout__aside"},r.createElement(c,null,r.createElement(u,{group:"ads"},r.createElement(C,{position:"rail"})))))};I.propTypes={className:i.string,curatedSearchHed:i.string,dangerousDek:i.string,dangerousHed:i.string,featuredDangerousHed:i.string,featuredFooter:i.shape({link:i.string,label:i.string}),hasUnderlineHed:i.bool,hideBottomBorders:i.bool,hideBottomBordersforMainFour:i.bool,hideRubricItemSummary:i.bool,hideVerticalBorders:i.bool,isCenterAlignedWithTopDividerOnly:i.bool,items:i.arrayOf(i.shape(m.propTypes)),listItemsLimit:i.number,primarySummaryItemVariation:d.propTypes.summaryItemVariation,recircRiver:i.string,rightColumnFeature:i.shape({ctaUrl:i.string,header:i.string,ctaTextLabel:i.string,itemIndex:i.number,hideOnMobile:i.bool}),sectionTitleVariation:i.string,shouldEnableBundleComponentAnalytics:i.bool,shouldEnableChannelFeatures:i.bool,shouldHideBylines:i.bool,shouldHideBylinesInSummaryList:i.bool,shouldHideDangerousDek:i.bool,shouldHideDangerousDekInFeaturedItems:i.bool,shouldHideDangerousDekInSummaryList:i.bool,shouldLimitListItemsOnMobile:i.bool,shouldUseDekAsHed:i.bool,shouldUseFeaturedTitleAndFooter:i.bool,showSummaryCarousel:i.bool,showTopBorderInSummaryTitle:i.bool,summaryItemVariation:d.propTypes.summaryItemVariation,summaryListHed:i.string,summaryListSummaryItemVariation:i.string,summarySectionTitleVariation:i.string,trackingNamespace:i.object},I.defaultProps={hideBottomBorders:!1,hideRubricItemSummary:!1,hideVerticalBorders:!1,items:[],listItemsLimit:5,primarySummaryItemVariation:"TextBelowLeft",sectionTitleVariation:"TextLeft",shouldEnableChannelFeatures:!1,shouldHideBylines:!1,shouldHideDangerousDek:!0,shouldHideDangerousDekInFeaturedItems:!1,shouldHideDangerousDekInSummaryList:!0,shouldLimitListItemsOnMobile:!1,shouldUseDekAsHed:!1,shouldUseFeaturedTitleAndFooter:!1,showSummaryCarousel:!0,showTopBorderInSummaryTitle:!1,summaryItemVariation:"SideBySideThirdsImageRight",summaryListSummaryItemVariation:null,summarySectionTitleVariation:"TextLeft"},I.displayName="SummaryCollageNine",e.exports=I},78058:(e,t,o)=>{const{asConfiguredComponent:a}=o(36380),i=o(18553);i.displayName="SummaryCollageNine",e.exports=a(i,"SummaryCollageNine")},94569:(e,t,o)=>{const{css:a,default:i}=o(51117),{BREAKPOINTS:r}=o(85326),{calculateSpacing:n,getColorToken:s,getTypographyStyles:l,minScreen:d,maxScreen:m,minMaxScreen:c}=o(79720),{applyGridSpacing:u,cssVariablesGrid:p}=o(62470),{cssVariablesCollage:g}=o(61774),{GridWrapper:h,GridItem:y}=o(14134),{SectionTitleHed:b,SectionTitleDek:f}=o(80577),w=o(23982),S=o(32246),C=o(33946),{SummaryCollageFourUnderMainItem:$,SummaryCollageFourSummaryListItem:k,SummaryCollageFourMainItem:v,SummaryCollageFourSubMainItem:T,SummaryCollageFourSubMainItem2:x}=o(52340),{SummaryItemFeaturedWrapper:I,FeaturedTitle:B,FeaturedLink:E}=o(94092),{SummaryItemDek:_,SummaryItemHedLink:D,SummaryItemWrapper:H,SummaryItemContent:N,SummaryItemAssetContainer:P}=o(88269),{SummaryItemHedBase:M}=o(27853),{RubricWrapper:F}=o(7320),L=o(46647),A=i.div.withConfig({displayName:"SummaryCollageNineTitle"})`
  ${b} {
    ${l("typography.definitions.discovery.subhed-section-collection")}
  }
  ${({enableChannelFeatures:e})=>e&&`\n  ${f} {\n    margin-bottom: ${n(2)};\n  }\n  `}
`,R=i.div.withConfig({displayName:"SummaryCollageNineTitleWrapper"})`
  grid-column: 1 / -1;
  align-self: flex-end;
  order: 2;

  border-bottom: 1px solid
    ${s("colors.discovery.body.white.border")};
  padding-bottom: ${n(1)};

  ${d(r.lg)} {
    grid-column: 10 / span 3;
    grid-row: 1 / span 1;
    margin-left: calc(var(--border-offset) * -1);
    border-top: none;
    border-bottom: none;
    border-left: 1px solid
      ${s("colors.discovery.body.white.border")};
    padding-left: var(--border-offset);
    width: calc(100% + var(--border-offset));
  }

  ${({showTopBorderInSummaryTitle:e})=>{e&&a`
        border-top: 1px solid
          ${s("colors.discovery.body.white.border")};

        ${d(r.lg)} {
          position: relative;

          &::before {
            position: absolute;
            top: 0;
            left: var(--border-offset);
            background-color: ${s("colors.discovery.body.white.border")};
            width: calc(100% - var(--border-offset));
            height: 1px;
            content: '';
          }
        }
      `}}
`,V=i(w).withConfig({displayName:"SummaryCollageNineSummaryCollageFour"})`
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

    ${({enableChannelFeatures:e,theme:t})=>e&&`\n      ${D} {\n        &::after {\ndisplay: none;\n        }\n      }\n        ${d(r.lg)} {\n          grid-row: 2;\n        }\n        ${v} {\n          ${d(r.lg)} {\n            grid-column: 4 / span 3;\n            grid-row: 1;\n          }\n          @media (min-width: 0) and (max-width: calc(${r.lg} - 1px)) {\n            grid-column: 5 / span 4;\n            grid-row: 1;\n          }\n          @media (min-width: ${r.md}) and (max-width: calc(${r.lg} - 1px)) {\n            border-bottom: 1px solid ${s(t,"colors.discovery.body.white.border")};\n          }\n        }\n        ${T} {\n          ${d(r.lg)} {\n            grid-column: 1 / span 3;\n            grid-row: 1;\n          }\n          @media (min-width: 0) and (max-width: calc(${r.lg} - 1px)) {\n            grid-column: 1 / span 4;\n            grid-row: 1;\n          }\n          @media (min-width: ${r.md}) and (max-width: calc(${r.lg} - 1px)) {\n            border-bottom: 1px solid ${s(t,"colors.discovery.body.white.border")};\n          }\n        }\n        ${x} {\n          ${d(r.lg)} {\n            grid-column: 1 / span 3;\n            grid-row: 2;\n          }\n          @media (min-width: 0) and (max-width: calc(${r.lg} - 1px)) {\n            grid-column: 1 / span 4;\n            grid-row: 2;\n          }\n          @media (min-width: ${r.md}) and (max-width: calc(${r.lg} - 1px)) {\n            border-bottom: 1px solid ${s(t,"colors.discovery.body.white.border")};\n          }\n        }\n        ${$} {  \n          ${d(r.lg)} {\n            border-top: none;\n            grid-column: 4 / span 3;\n            grid-row: 2;\n          }\n          @media (min-width: 0) and (max-width: calc(${r.lg} - 1px)) {\n            grid-column: 5 / span 4;\n            grid-row: 2;\n          }\n          @media (min-width: ${r.md}) and (max-width: calc(${r.lg} - 1px)) {\n            border-bottom: 1px solid ${s(t,"colors.discovery.body.white.border")};\n          }\n        }\n        @media (min-width: 0) and (max-width: calc(${r.lg} - 1px)) {\ngrid-column: 1 / span 8;\ngrid-row: 2;\ngrid-template-columns: repeat(8, 1fr);\n        }\n        `}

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

    ${$} {
      border-bottom: none;
      @media (min-width: 0) and (max-width: calc(${r.lg})) {
        ${({enableChannelFeatures:e,theme:t})=>e&&`display: block; \n    @media (min-width: ${r.md}) and (max-width: calc(${r.lg} - 1px)) {\n      border-bottom: 1px solid ${s(t,"colors.discovery.body.white.border")};\n  }`}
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
          ${s("colors.discovery.body.white.border")};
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
        ${l("typography.definitions.discovery.hed-core-primary")}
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
  ${H} {
    ${({enableChannelFeatures:e})=>e&&`\n   ${F} {\n   display: block;\n   grid-row: 1;\n   }\n ${N} {\n  grid-row: 2;\n}`}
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
        ${s("colors.discovery.body.white.border")};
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
            ${s("colors.discovery.body.white.border")};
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
        ${l("typography.definitions.discovery.hed-bulletin-primary")}
        margin-bottom: ${n(1)};
      }
    }
    ${({displayHed:e})=>!e&&` && {\n        order: 2;\n\n        ${d(r.lg)} {\n          grid-row: 1 / span 3;\n        }\n    \n        .summary-list__item {\n          &:first-of-type {\n            ${d(r.lg)} {\n              border-top: none;\n              padding-top: 0;\n            }\n          }\n        }\n      }\n    `}
  }
`,O=i.div.withConfig({displayName:"SummaryCollageNineGridItemList"})`
  ${({isCenterAlignedWithTopDividerOnly:e,theme:t})=>e&&`${h}{\n      ${y} {\n        .summary-list__items {\n          ${I} {\n            ${D} {\n              ${M} {\n                text-transform: capitalize;\n                line-height: 1.45em;\n                ${l(t,"typography.definitions.discovery.hed-core-secondary")};\n                color: ${s("colors.discovery.body.white.heading")};\n                padding-top: 0;\n              }\n            }\n\n            ${_} {\n              ${l(t,"typography.definitions.discovery.description-core")};\n              padding-bottom: 8px;\n              text-transform: none;\n              color: ${s(t,"colors.discovery.body.white.description")};\n            }\n\n            ${B} {\n              color:\n              ${s(t,"colors.consumption.lead.standard.context-signature")};\n              ${l(t,"typography.definitions.globalEditorial.context-primary")};\n              text-align: center;\n              padding-top: 20px;\n              border-bottom: none;\n              padding-bottom: 0;\n              border-top: 1px solid;\n              border-top-color: ${s(t,"colors.discovery.body.white.border")};;\n            }\n\n            ${E} {\n              padding-top:24px;\n              padding-bottom: 24px;\n              color: ${s(t,"colors.discovery.body.white.description")};\n            }\n          }\n        }\n      }\n    }`}

  grid-column: 1 / -1;
  order: ${({hasHed:e})=>e?3:2};

  ${({enableChannelFeatures:e,theme:t})=>e&&`\n  @media (min-width: 0) and (max-width: calc(${r.lg} - 1px)) {\n    grid-column: 1 / span 12;\n    padding-top: 32px;\n}\n${H} {\n  border-bottom: 1px solid ${s(t,"colors.discovery.body.white.border")};\n}\n${P} {\n  display: none;\n}\n  `}

  ${({enableChannelFeatures:e,showSummaryCarousel:t})=>e&&t&&`\n    @media (min-width: 0) and (max-width: calc(${r.md} - 1px)) {\n      display: none;\n    }\n  `}

  ${d(r.lg)} {
    ${({enableChannelFeatures:e})=>e?"grid-column: 7 / span 2;":"grid-column: 10 / span 3;"}
    grid-row: ${({hasHed:e})=>e?"2 / span 2":"1 / span 3"};
  }

  .summary-list__item--before-hidden {
    border-bottom: none;
  }
`,j=i.div.withConfig({displayName:"SummaryCollageNineAdRailContainer"})`
  display: block;
  grid-column: 10 / span 3;
  @media (min-width: 0) and (max-width: calc(${r.lg} - 1px)) {
    display: none;
  }
`,U=i(L).withConfig({displayName:"SummaryCollageNineAdRail"})``,G=i.div.withConfig({displayName:"SummaryCollageNineGridItemListButtonWrapper"})`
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
        ${l("typography.definitions.discovery.hed-core-primary")}
        color:  ${s("colors.discovery.body.white.heading")};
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
          ${s("colors.discovery.body.white.border")};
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
      ${l("typography.definitions.discovery.hed-core-primary")}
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

  ${({enableChannelFeatures:e,theme:t})=>e&&`\n  ${R} {\n      grid-column: 1 / span 12;\n      border-left: none;\n      border-bottom: none;\n      padding-bottom: 0;\n  }\n    ${V} {\n    ${M} {\n        ${l(t,"typography.definitions.discovery.hed-core-primary")}\n    }\n  }\n  \n    ${O} {\n      ${h} {\n        border-left: none;\n        ${H} {\n        &:first-of-type {\n          border-top: none;\n          padding-top: 0;\n        }\n        }\n      }\n      ${M} { \n        ${l(t,"typography.definitions.discovery.hed-core-secondary")}\n    } }\n  \n    `}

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
`,K=i(C).withConfig({displayName:"SummaryCollageNineSummaryCarousel"})``;e.exports={SummaryCollageNineTitle:A,SummaryCollageNineTitleWrapper:R,SummaryCollageNineSummaryCollageFour:V,SummaryCollageNineSummaryList:W,SummaryCollageNineGrid:q,SummaryCollageNineGridItemList:O,SummaryCollageNineGridItemListButtonWrapper:G,SummaryCollageNineAdRailContainer:j,SummaryCollageNineAdRail:U,SummaryCollageNineSummaryCarousel:K,SummaryCollageNineSummaryListItems:z}},74795:(e,t,o)=>{const a=o(94184),i=o(45697),r=o(67294),{asConfiguredComponent:n}=o(36380),s=o(32168),l=o(44031),{componentTracking:d}=o(28601),m=o(56662),{trackComponent:c}=o(40199),{SummaryCollageOneTitle:u,SummaryCollageOneCtaLink:p,SummaryCollageOneGridWithMargin:g,SummaryCollageOneIsFullBleed:h,SummaryCollageOneItemComponent:y,SummaryCollageOneAnchorLink:b,SummaryCollageOneCtaIcon:f,SummaryCollageOneAside:w,SummaryCollageOneDangerousDek:S,SectionTitleLinkHTML:C}=o(83695),$=o(72223),k=o(7046),{PaymentGateway:v}=o(28576),T=o(46647),x=({analyticsDataAttribute:e,ctaLink:t={},showCtaIcon:o=!1,dangerousDek:a,showCartoonLink:i})=>{if(i&&a)return r.createElement(S,{"data-testid":"SummaryCollageOneDangerousDek"},r.createElement(C,{dangerouslySetInnerHTML:{__html:a}}));const{label:n,html:s,url:l,icon:d}=t;return s||n&&l?r.createElement(p,{...e,showCtaIcon:o},o&&d&&r.createElement(f,{icon:d}),s?r.createElement("span",{dangerouslySetInnerHTML:{__html:s}}):r.createElement(b,{"data-testid":"SummaryCollageOneAnchorLink",href:l,dangerouslySetInnerHTML:{__html:n},showCtaIcon:o})):null};x.propTypes={analyticsDataAttribute:i.object,ctaLink:i.shape({html:i.string,label:i.string,url:i.string}),dangerousDek:i.string,showCartoonLink:i.bool,showCtaIcon:i.bool};const I=({className:e,ctaLink:t,customizedBackgroundColorToken:o,customizedBylineColorToken:i,customizedPublishDateColorToken:n,customizedSectionDekColorToken:p,customizedSectionDekTypeToken:b,customizedSectionTitleColorToken:f,customNativeBackgroundColor:S,dangerousDek:C,dangerousHed:I,hasFullWidthImage:B,hasListInDek:E,hasNoBottomPaddingContent:_,hasRoundedCorners:D,hasPaddingOnContent:H,hasUnderlineHed:N,hideRubricItemSummary:P,items:M,isBorderContextSignature:F,recircRiver:L,sectionTitleVariation:A,shouldDisplayDangerousDek:R,shouldEmbedFeaturedVideo:V,shouldEnableBundleComponentAnalytics:W,shouldHideBylines:O,shouldHideDangerousDek:j,shouldHideDangerousHed:U,shouldHidePublishDate:G,shouldHideTitle:z,shouldUseHedFeatureToken:q,showAdRail:K,showCartoonLink:J,summaryItemRubricVariation:Z,summaryItemVariation:Q,trackingNamespace:Y,variations:{isFullBleedDarkBackground:X,isSingleFeature:ee,hasEnhancedDailyCartoon:te,isHeroFeature:oe},variationName:ae})=>{r.useEffect((()=>{c("SummaryCollageOne",ae)}),[ae]);const ie=l[Q],re=s[A];let ne={},se={};const le=V&&M[0]?.image?.scriptUrl;ee&&(ne={hedTag:"h2"},te?ne.link={}:C&&!R&&(ne.link={html:C}),se={shouldHoldImageSpace:!1});const de=d.addDataSectionTitleAttribute(W,Y?.item||I),me=d.addDataSectionTitleAttribute(W,Y?.featuredLink||I),ce=r.createElement(g,{"data-testid":"SummaryCollageOneSingleFeature",className:a("summary-collage-one",e),isHeroFeature:oe,isSingleFeature:ee,hasFullWidthImage:B,isFullBleedDarkBackground:X,hasEnhancedDailyCartoon:te,showCartoonLink:J,shouldUseHedFeatureToken:q,customizedBackgroundColorToken:o,customizedSectionDekTypeToken:b,customizedSectionDekColorToken:p,customNativeBackgroundColor:S,hasRoundedCorners:D,hasPaddingOnContent:H},!z&&I&&r.createElement(u,{isSingleFeature:ee,customizedSectionTitleColorToken:f},r.createElement(re,{...ne,dangerousHed:I,isBorderContextSignature:F})),r.createElement($,{dangerousDek:C,shouldDisplayDangerousDek:R}),le?r.createElement(y,{as:m,analyticsDataAttribute:de,isFeatured:!0,item:M[0],key:M[0].copilotID,scriptUrl:M[0].image.scriptUrl}):r.createElement(y,{...M[0],analyticsDataAttribute:de,as:ie,hasNoBottomPaddingContent:_,hasUnderlineHed:N,hedTag:"h3",hideRubricItemSummary:P,shouldPlayInline:!0,recircRiver:L,rubricVariation:Z,hasListInDek:E,shouldHideBylines:O,shouldHideDangerousDek:j,shouldHideDangerousHed:U,shouldHidePublishDate:G,customizedBylineColorToken:i,customizedPublishDateColorToken:n,responsiveCartoonVariation:te&&"WithNoSocialIcons",hasWrapperButtonRole:!te,...se,hasEnhancedDailyCartoon:te}),K&&r.createElement(w,null,r.createElement(k,null,r.createElement(v,{group:"ads"},r.createElement(T,{position:"rail"})))),ee&&r.createElement(x,{ctaLink:t,analyticsDataAttribute:me,showCtaIcon:te,dangerousDek:C,showCartoonLink:J}));return X?r.createElement(h,{isFullBleedDarkBackground:X},ce):ce};I.propTypes={className:i.string,ctaLink:i.shape({html:i.string,label:i.string,url:i.string,icon:i.string}),customizedBackgroundColorToken:i.string,customizedBylineColorToken:i.string,customizedPublishDateColorToken:i.string,customizedSectionDekColorToken:i.string,customizedSectionDekTypeToken:i.string,customizedSectionTitleColorToken:i.string,customNativeBackgroundColor:i.string,dangerousDek:i.string,dangerousHed:i.string,hasEnhancedDailyCartoon:i.bool,hasFullWidthImage:i.bool,hasListInDek:i.bool,hasNoBottomPaddingContent:i.bool,hasPaddingOnContent:i.bool,hasRoundedCorners:i.bool,hasUnderlineHed:i.bool,hideRubricItemSummary:i.bool,isBorderContextSignature:i.bool,items:i.arrayOf(i.shape(l.propTypes)).isRequired,recircRiver:i.string,sectionTitleVariation:i.string,shouldDisplayDangerousDek:i.bool,shouldEmbedFeaturedVideo:i.bool,shouldEnableBundleComponentAnalytics:i.bool,shouldHideBylines:i.bool,shouldHideDangerousDek:i.bool,shouldHideDangerousHed:i.bool,shouldHidePublishDate:i.bool,shouldHideTitle:i.bool,shouldUseHedFeatureToken:i.bool,showAdRail:i.bool,showCartoonLink:i.bool,summaryItemRubricVariation:i.string,summaryItemVariation:i.oneOf(["TextBelowLeft","TextBelowCenter","TextBelowLeftCard","TextBelowCenterCard","ImageRatio43","ImageRatio169","ImageRatio11","CircularImage","TextBelowDesktopOnly","TextBelowDesktopOnlyImageRight","TextBelowDesktopOnlyThirds","TextBelowDesktopOnlyThirdsImageRight","TextBelowDesktopOnlyThirdsImageRightThumbnail","SideBySide","SideBySideImageRight","SideBySideThirds","SideBySideThirdsImageRight","SideBySideDarkBackgroundRight","SideBySideDesktopOnly","SideBySideDesktopOnlyImageRight","SideBySideDesktopOnlyThirds","SideBySideDesktopOnlyThirdsImageRight"]),trackingNamespace:i.object,variationName:i.string,variations:i.shape({isFullBleedDarkBackground:i.bool,isSingleFeature:i.bool,hasEnhancedDailyCartoon:i.bool,isHeroFeature:i.bool})},I.defaultProps={hasEnhancedDailyCartoon:!1,hasListInDek:!1,hasNoBottomPaddingContent:!1,hasRoundedCorners:!1,hideRubricItemSummary:!1,isBorderContextSignature:!1,sectionTitleVariation:"LineAboveLineBelowTextCenter",shouldEmbedFeaturedVideo:!1,shouldHideBylines:!1,shouldHideDangerousDek:!1,shouldHideDangerousHed:!1,shouldHidePublishDate:!1,shouldHideTitle:!1,showCartoonLink:!1,summaryItemVariation:"TextBelowLeft",variations:{}},I.displayName="SummaryCollageOne",e.exports=n(I,"SummaryCollageOne")},2863:(e,t,o)=>{e.exports=o(29938)},29938:(e,t,o)=>{const{asVariation:a}=o(95545),i=o(74795);i.SingleFeature=a(i,"SingleFeature",{isSingleFeature:!0},{sectionTitleVariation:"LineAboveLineBelowTextLeft",shouldHideDangerousDek:!0,shouldHideDangerousHed:!0}),i.FullBleedDarkBackground=a(i,"FullBleedDarkBackground",{isFullBleedDarkBackground:!0},{shouldHideDangerousDek:!1,shouldHideDangerousHed:!1,shouldHideTitle:!0}),i.FullBleedDarkBackgroundWithTitle=a(i,"FullBleedDarkBackgroundWithTitle",{isFullBleedDarkBackground:!0},{shouldHideDangerousDek:!1,shouldHideDangerousHed:!1,shouldHideTitle:!1}),i.DailyCartoon=a(i,"DailyCartoon",{isSingleFeature:!0,hasEnhancedDailyCartoon:!0},{sectionTitleVariation:"SoftDivider",shouldHideDangerousDek:!0,shouldHideDangerousHed:!0,showAdRail:!0,showCartoonLink:!0}),i.HeroFeature=a(i,"HeroFeature",{isHeroFeature:!0},{shouldHideDangerousDek:!1,shouldHideDangerousHed:!1,shouldHideTitle:!0,summaryItemRubricVariation:"DiscoveryItem",summaryItemVariation:"SideBySideCenterImageLeft",shouldUseHedFeatureToken:!0}),e.exports=i},75674:(e,t,o)=>{const a=o(45697),i=o(67294),r=o(32168),n=o(68017),s=o(32246),l=o(44031),{SectionTitle:d,SummaryCollageSevenSummaryList:m,SummaryCollageSevenWrapper:c,SummaryCollageSevenIsFullBleed:u}=o(75683),{trackComponent:p}=o(40199),g=({curatedSearchHed:e,dangerousHed:t,hasSectionTitleHedFeature:o,hasTopSpacing:a,hideBottomBorders:s,hideRubricItemSummary:l,hideTitleTopSpacing:g,hideVerticalBorders:h,items:y,isSpecial:b,isFullBleedSpecialBackground:f,sectionTitleVariation:w,imageAlignment:S,shouldHideBylines:C,shouldHideSpaceAtTop:$,shouldRemoveSummaryItemBorder:k,summaryItemVariation:v,summarySectionTitleVariation:T,recircRiver:x})=>{i.useEffect((()=>{p("SummaryCollageSeven")}),[]);const I=r[w],B=i.createElement(c,{"data-testid":"SummaryCollageSevenWrapper",dangerousHed:!t,hideVerticalBorders:h,hasTopSpacing:a,hasSectionTitleHedFeature:o,isSpecial:b},t&&i.createElement(d,{as:I,dangerousHed:t,hideTitleTopSpacing:g,isSpecial:b}),i.createElement(n,{items:y.slice(0,3),hideRubricItemSummary:l,hasBorder:!s,hideVerticalBorders:h,recircRiver:x,shouldHideBylines:C,shouldHideSpaceAtTop:$,isSpecial:b}),i.createElement(m,{hideRubricItemSummary:l,dangerousHed:e,shouldHideDangerousDek:!0,shouldHidePublishDate:!0,items:y.slice(3),sectionTitleVariation:T,summaryItemVariation:v,recircRiver:x,shouldHideBylines:C,hideBottomBorders:s,imageAlignment:S,isSpecial:b,shouldRemoveSummaryItemBorder:k}));return f?i.createElement(u,{isFullBleedSpecialBackground:f},B):B};g.propTypes={curatedSearchHed:a.string,dangerousHed:a.string,hasSectionTitleHedFeature:a.bool,hasTopSpacing:a.bool,hideBottomBorders:a.bool,hideRubricItemSummary:a.bool,hideTitleTopSpacing:a.bool,hideVerticalBorders:a.bool,imageAlignment:a.oneOf(["top","default","bottom"]),isFullBleedSpecialBackground:a.bool,isSpecial:a.bool,items:a.arrayOf(a.shape(l.propTypes)).isRequired,recircRiver:a.string,sectionTitleVariation:a.string,shouldHideBylines:a.bool,shouldHideSpaceAtTop:a.bool,shouldRemoveSummaryItemBorder:a.bool,summaryItemVariation:s.propTypes.summaryItemVariation,summarySectionTitleVariation:a.string},g.defaultProps={hasSectionTitleHedFeature:!1,hasTopSpacing:!1,hideBottomBorders:!1,hideRubricItemSummary:!1,hideTitleTopSpacing:!1,hideVerticalBorders:!1,imageAlignment:"default",isFullBleedSpecialBackground:!1,isSpecial:!1,sectionTitleVariation:"LineAboveLineBelowTextCenter",shouldHideBylines:!1,shouldHideSpaceAtTop:!1,shouldRemoveSummaryItemBorder:!1,summaryItemVariation:"NoAssetTextCenter",summarySectionTitleVariation:"TextCenter"},g.displayName="SummaryCollageSeven",e.exports=g},80272:(e,t,o)=>{const{asConfiguredComponent:a}=o(36380),i=o(75674);e.exports=a(i,"SummaryCollageSeven")},75683:(e,t,o)=>{const{css:a,default:i}=o(51117),{calculateSpacing:r,getColorToken:n,getTypographyStyles:s,getColorStyles:l,minScreen:d,minMaxScreen:m}=o(79720),{BREAKPOINTS:c}=o(85326),{cssVariablesCollage:u}=o(61774),p=o(48655),{SectionTitleHed:g}=o(80577),{SummaryCollageThreeItemWrapper:h,SummaryCollageThreeWrapper:y}=o(219),b=o(32246),{SummaryListTitle:f}=o(41849),{RubricWrapper:w}=o(7320),{GridItem:S}=o(14134),C=i(p.WithMargins).withConfig({displayName:"SummaryCollageSevenWrapper"})`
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
        ${s(e?"typography.definitions.discovery.hed-feature":"typography.definitions.discovery.subhed-section-tertiary")}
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
          ${s("typography.definitions.discovery.hed-break-out")};
          ${d(c.md)} {
            ${s("typography.definitions.discovery.hed-feature")};
          }
        }

        .summary-item__dek {
          ${s("typography.definitions.discovery.description-feature")};
        }
      }
    }

    > ${S}:not(:first-child) {
      ${h} {
        .summary-item__hed {
          margin-bottom: ${r(2)};
          ${d(c.md)} {
            ${s("typography.definitions.discovery.hed-core-secondary")};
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
`,$=i.span.withConfig({displayName:"SectionTitle"})`
  ${({hideTitleTopSpacing:e})=>e?"":`\n      margin-top: ${r(2)};\n    `}
  margin-bottom: ${r(4)};

  ${m(0,c.md)} {
    margin-bottom: ${r(3)};
  }

  ${g} {
    ${({isSpecial:e,theme:t})=>e&&`${l(t,"color","colors.background.white")};`}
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

  ${w}.summary-item__rubric {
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
    ${s("typography.definitions.discovery.hed-bulletin-primary")}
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
      ${s("typography.definitions.discovery.hed-bulletin-primary")}

      margin-bottom: ${r(2)};

      ${m(0,c.md)} {
        ${s("typography.definitions.discovery.hed-bulletin-primary")}
      }
    }
  }
`;e.exports={SectionTitle:$,SummaryCollageSevenSummaryList:v,SummaryCollageSevenWrapper:C,SummaryCollageSevenIsFullBleed:k}},78014:(e,t,o)=>{const a=o(45697),i=o(67294),r=o(32246),n=o(44031),{SummaryCollageSixSummaryList:s,SummaryCollageSixWrapper:l}=o(20202),{trackComponent:d}=o(40199),m=({className:e,dangerousHed:t,dangerousDek:o,desktopFeatureColSpan:a,hasDividerAboveHed:r,hasDividerBelowHed:n,hasSectionTitlePrimary:m,hasTitleBorder:c,hasTwoColumnLayout:u,hideBottomBorders:p,hideRubricItemSummary:g,hideVerticalBorders:h,items:y,sectionTitleVariation:b,shouldEnableBundleComponentAnalytics:f,shouldHideBylines:w,shouldCondenseRightCells:S,summaryItemVariation:C,summaryListSummaryItemVariation:$,recircRiver:k,shouldHidePublishDate:v,hasBorder:T,shouldAlignDekInCenter:x,trackingNamespace:I})=>{i.useEffect((()=>{d("SummaryCollageSix")}),[]);const B=y.map(((e,t)=>(!u&&0!==t&&e.image&&(e.image=null),u&&(e.shouldHidePublishDate=v,e.hasBorder=T),e)));return i.createElement(l,{className:e,hasTwoColumnLayout:u,hasTitleBorder:c,hideBottomBorders:p,hideVerticalBorders:h,shouldCondenseRightCells:S,summaryCollageColSpan:a,hasDividerBelowHed:n},i.createElement(s,{shouldAlignDekInCenter:x,hasTwoColumnLayout:u,dangerousHed:t,dangerousDek:o,hideRubricItemSummary:g,items:B,sectionTitleVariation:b,summaryItemVariation:$||C,recircRiver:k,shouldEnableBundleComponentAnalytics:f,shouldHideBylines:w,hasSectionTitlePrimary:m,hasDividerAboveHed:r,hasDividerBelowHed:n,trackingNamespace:I}))};m.propTypes={className:a.string,dangerousDek:a.string,dangerousHed:a.string,desktopFeatureColSpan:a.string,hasBorder:a.bool,hasDividerAboveHed:a.bool,hasDividerBelowHed:a.bool,hasSectionTitlePrimary:a.bool,hasTitleBorder:a.bool,hasTwoColumnLayout:a.bool,hideBottomBorders:a.bool,hideRubricItemSummary:a.bool,hideVerticalBorders:a.bool,items:a.arrayOf(a.shape(n.propTypes)).isRequired,recircRiver:a.string,sectionTitleVariation:a.string,shouldAlignDekInCenter:a.bool,shouldCondenseRightCells:a.bool,shouldEnableBundleComponentAnalytics:a.bool,shouldHideBylines:a.bool,shouldHidePublishDate:a.bool,summaryItemVariation:r.propTypes.summaryItemVariation,summaryListSummaryItemVariation:a.string,trackingNamespace:a.string},m.defaultProps={hasBorder:!0,hasDividerAboveHed:!0,hasDividerBelowHed:!0,hasTitleBorder:!0,hasTwoColumnLayout:!1,hideBottomBorders:!1,hideRubricItemSummary:!1,hideVerticalBorders:!1,sectionTitleVariation:"TextLeft",shouldAlignDekInCenter:!1,shouldCondenseRightCells:!1,shouldHideBylines:!1,shouldHidePublishDate:!0,summaryItemVariation:"TextBelowLeft",summaryListSummaryItemVariation:null},e.exports=m},61308:(e,t,o)=>{const{asConfiguredComponent:a}=o(36380),i=o(78014);i.displayName="SummaryCollageSix",e.exports=a(i,"SummaryCollageSix")},20202:(e,t,o)=>{const{css:a,default:i}=o(51117),{calculateSpacing:r,getColorToken:n,minMaxScreen:s,minScreen:l,getTypographyStyles:d}=o(79720),{BREAKPOINTS:m}=o(85326),{cssVariablesCollage:c,universalGridCore:u}=o(61774),{RubricWrapper:p}=o(7320),{SectionTitleHed:g}=o(80577),{SummaryListTitle:h}=o(41849),y=o(32246),b=i.div.withConfig({displayName:"SummaryCollageSixWrapper"})`
  ${h} {
    margin-bottom: ${r(2)};
  }

  ${s(0,m.md)} {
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

    ${l(m.lg)} {
      border-bottom: 0;
      padding-bottom: 0;
    }
  }

  .summary-item:first-child {
    ${({hasTwoColumnLayout:e})=>e&&`\n        ${l(m.md)} {\n          grid-column: 1 / span 6;\n        }\n    `}
    ${({hasTwoColumnLayout:e})=>!e&&a`
        ${l(m.lg)} {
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

          ${l(m.md)} {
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
        ${l(m.lg)} {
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
      ${s(0,m.md)} {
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
      ${l(m.md)} {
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
      ${s(0,m.md)} {
        margin-bottom: ${({hasTwoColumnLayout:e})=>e?r(4):0};
      }
      padding-bottom: ${({hasTwoColumnLayout:e})=>e?"unset":0};
    }

    .summary-item:first-child {
      margin-bottom: ${({hasTwoColumnLayout:e})=>e?r(4):0};
    }
  }
`;e.exports={SummaryCollageSixSummaryList:f,SummaryCollageSixWrapper:b}},12956:(e,t,o)=>{const a=o(45697),i=o(67294),{useIntl:r}=o(5917),n=o(28917).Z,{componentTracking:s}=o(28601),l=o(7279),d=o(32168),m=o(44031),c=o(32246),u=o(56662),{trackComponent:p}=o(40199),g=o(57086),{SummaryCollageThreeBGWrapper:h,SummaryCollageThreeButtonWrapper:y,SummaryCollageThreeTitle:b,SummaryCollageThreeDek:f,SummaryCollageThreeWrapper:w,SummaryCollageThreeItemWrapper:S}=o(219),{getVariationNames:C}=o(95545),$=o(17843),k=({buttonUrl:e,customTextForSeeMoreButton:t,dangerousHed:o,dangerousDek:a,desktopFeatureColSpan:c,desktopFeatureColSpanForVideo:C,hasBorder:k,hasExtraPadding:v,hasExtraBottomPadding:T,hasExtraTopPadding:x,hasIncreasedTitleSpacing:I,hasMinimalSummaryItem:B,hasModerateBottomMarginOnDek:E,hasNoBottomPadding:_,hasNoMarginBottonOnLastItem:D,hasNoMarginBottomLastItemHed:H,hasOtherTitleSpacing:N,hasTopSpacing:P,hideRubricItemSummary:M,hideVerticalBorders:F,isPrimaryItemFullBleed:L,items:A,isDenseSummaryCollageThree:R,isSpecial:V,recircRiver:W,sectionTitleVariation:O,shouldDisplayDangerousDek:j,shouldEmbedFeaturedVideo:U,shouldEnableBundleComponentAnalytics:G,shouldHideBylines:z,shouldHideDangerousDek:q,shouldHideDangerousDekFirstChild:K,shouldHidePublishDate:J,shouldHideSpaceAtTop:Z,shouldUseDiscoveryTypeToken:Q,shouldShowSeeMoreButton:Y,shouldUseAlternativeStyle:X,showMoreButtonVariation:ee,summaryItemRubricVariation:te,summaryItemVariation:oe,theme:ae,variations:ie,variationName:re})=>{i.useEffect((()=>{p("SummaryCollageThree",re)}),[re]);const{formatMessage:ne}=r(),{shouldUseSmartComponent:se}=ie,le=B?{shouldHideBylines:!0,hideRubricItemSummary:!0,shouldHidePublishDate:!0,shouldHideMetadataSecondary:!0,shouldHideIcon:!0,shouldHideDangerousDek:!0,hasUnderlineHed:!1,hasTighterVerticalSpacing:!0}:{},de=j&&a,me=l[ee],ce=d[O],ue=m[oe],pe="SummaryCollageThreeItem",ge=A.every((e=>"cnevideo"===e.contentType))?C:c;return i.createElement($,{palette:ae},i.createElement(h,null,i.createElement(w,{summaryCollageColSpan:ge,dangerousHed:o,hasDangerousDek:de,hasExtraPadding:v,hasExtraBottomPadding:T,hasExtraTopPadding:x,hasMinimalSummaryItem:B,hasNoBottomPadding:_,hideVerticalBorders:F,hasTopSpacing:P&&!Z,isDenseSummaryCollageThree:R,shouldShowSeeMoreButton:Y,shouldUseAlternativeStyle:X,hasModerateBottomMarginOnDek:E,hasNoMarginBottomLastItemHed:H,hasNoMarginBottonOnLastItem:D},o&&i.createElement(b,{as:ce,dangerousHed:o,hasIncreasedTitleSpacing:I,hasOtherTitleSpacing:N,shouldUseAlternativeStyle:X}),de&&i.createElement(f,{dangerouslySetInnerHTML:{__html:a},shouldUseDiscoveryTypeToken:Q}),A.map(((e,t)=>{const a=U&&e?.image?.scriptUrl,r=s.addDataSectionTitleAttribute(G,o,t),n=0===t?K:q;return a?i.createElement(S,{as:u,"data-testid":pe,analyticsDataAttribute:r,hasBorder:k,isFeatured:0===t,item:e,key:e.copilotID,scriptUrl:e.image.scriptUrl,isDenseSummaryCollageThree:R,shouldUseAlternativeStyle:X}):i.createElement(S,{as:(!se||0===t)&&ue,"data-testid":pe,...e,analyticsDataAttribute:r,hasExtraPadding:v,hideRubricItemSummary:M,shouldHideDangerousDek:n,key:t,hedTag:"h3",recircRiver:W,rubricVariation:te,shouldHideBylines:z,...le,isPrimaryItemFullBleed:L,index:t,hasMinimalSummaryItem:B,isSpecial:V,shouldUseAlternativeStyle:X,shouldHidePublishDate:J,shouldUseSmartComponent:se},se&&t>0&&i.createElement(g,{key:t,contributors:e.contributors,image:e.image,dangerousHed:e.dangerousHed,dangerousDek:!q&&e.dangerousDek,date:!J&&e.date,rubric:e.rubric,url:e.url}))})),Y&&i.createElement(y,null,i.createElement(me,{btnStyle:"outlined",label:t||ne(n.seeMore),ariaLabel:t||ne(n.seeMore),href:e,inputKind:"link",isSpecial:V})))))},v=C(l);k.propTypes={buttonUrl:a.string,className:a.string,customTextForSeeMoreButton:a.string,dangerousDek:a.string,dangerousHed:a.string,desktopFeatureColSpan:a.oneOf(["use8","use9"]),desktopFeatureColSpanForVideo:a.oneOf(["use8","use9"]),hasBorder:a.bool,hasExtraBottomPadding:a.bool,hasExtraPadding:a.bool,hasExtraTopPadding:a.bool,hasIncreasedTitleSpacing:a.bool,hasMinimalSummaryItem:a.bool,hasModerateBottomMarginOnDek:a.bool,hasNoBottomPadding:a.bool,hasNoMarginBottomLastItemHed:a.bool,hasNoMarginBottonOnLastItem:a.bool,hasOtherTitleSpacing:a.bool,hasTopSpacing:a.bool,hideRubricItemSummary:a.bool,hideVerticalBorders:a.bool,isDenseSummaryCollageThree:a.bool,isPrimaryItemFullBleed:a.bool,isSpecial:a.bool,items:a.arrayOf(a.shape(m.propTypes)).isRequired,recircRiver:a.string,sectionTitleVariation:a.string,shouldDisplayDangerousDek:a.bool,shouldEmbedFeaturedVideo:a.bool,shouldEnableBundleComponentAnalytics:a.bool,shouldHideBylines:a.bool,shouldHideDangerousDek:a.bool,shouldHideDangerousDekFirstChild:a.bool,shouldHidePublishDate:a.bool,shouldHideSpaceAtTop:a.bool,shouldShowSeeMoreButton:a.bool,shouldUseAlternativeStyle:a.bool,shouldUseDiscoveryTypeToken:a.bool,showMoreButtonVariation:a.oneOf(v),summaryItemRubricVariation:a.string,summaryItemVariation:c.propTypes.summaryItemVariation,theme:a.oneOf(["standard","inverted","special"]),variationName:a.string,variations:a.shape({shouldUseSmartComponent:a.bool})},k.defaultProps={buttonUrl:"",desktopFeatureColSpan:"use8",desktopFeatureColSpanForVideo:"use8",hasBorder:!0,hasExtraBottomPadding:!1,hasExtraPadding:!1,hasExtraTopPadding:!1,hasIncreasedTitleSpacing:!1,hasMinimalSummaryItem:!1,hasModerateBottomMarginOnDek:!1,hasNoBottomPadding:!1,hasNoMarginBottomLastItemHed:!1,hasNoMarginBottonOnLastItem:!1,hasOtherTitleSpacing:!1,hasTopSpacing:!1,hideVerticalBorders:!1,isPrimaryItemFullBleed:!1,isSpecial:!1,sectionTitleVariation:"LineAboveLineBelowTextCenter",shouldEmbedFeaturedVideo:!1,shouldHideBylines:!1,shouldHideDangerousDek:!1,shouldHideDangerousDekFirstChild:!1,shouldHidePublishDate:!0,shouldHideSpaceAtTop:!1,shouldShowSeeMoreButton:!1,shouldUseAlternativeStyle:!1,shouldUseDiscoveryTypeToken:!1,showMoreButtonVariation:"UtilityInverted",summaryItemVariation:"TextBelowLeft",theme:"standard",variations:{shouldUseSmartComponent:!1}},k.displayName="SummaryCollageThree",e.exports=k},68017:(e,t,o)=>{const{asConfiguredComponent:a}=o(36380);e.exports=a(o(83613),"SummaryCollageThree")},28917:(e,t,o)=>{const a=o(5917);t.Z=(0,a.defineMessages)({seeMore:{id:"SummaryCollageThree.seeMore",defaultMessage:"See More Videos",description:"label text for see more button"}})},83613:(e,t,o)=>{const{asVariation:a}=o(95545),i=o(12956);i.DenseMobile=a(i,"DenseMobile",{shouldUseSmartComponent:!0}),e.exports=i},73933:(e,t,o)=>{const a=o(45697),i=o(67294),{useState:r,useEffect:n}=o(67294),s=o(50361),l=o(32246),d=o(44031),{getPropsForSummaryItemFeatured:m}=(o(94154),o(80111)),{componentTracking:c}=o(28601),{SummaryCollageTweleveSummaryListItem:u,SummaryCollageTweleveWrapper:p,SummaryCollageTweleveMainItem:g,SummaryCollageTweleveUnderMainItem:h,SummaryCollageTweleveSummaryList:y,SummaryCollageTweleveGrid:b,SummaryCollageTweleveGridItemList:f,SummaryCollageTweleveGridItemListButtonWrapper:w,SummaryCollageTweleveSummaryCarouselWrapper:S,SummaryCollageTweleveSummaryCarousel:C}=o(37790),$=o(28657),{trackComponent:k}=o(40199),v=o(38915),T=({curatedSearchHed:e,dangerousDek:t,dangerousHed:o,featuredDangerousHed:a,featuredFooter:S,hasUnderlineHed:C,hideRubricItemSummary:T,listItemsLimit:x,isCenterAlignedWithTopDividerOnly:I,items:B,rightColumnFeature:E,recircRiver:_,sectionTitleVariation:D,shouldUseFeaturedTitleAndFooter:H,shouldEnableBundleComponentAnalytics:N,shouldHideBylines:P,shouldHideDangerousDekInSummaryList:M,shouldLimitListItemsOnMobile:F,shouldUseDekAsHed:L,summaryListSummaryItemVariation:A,summaryListHed:R,summaryItemRubricVariation:V,summaryItemVariation:W,summarySectionTitleVariation:O,trackingNamespace:j})=>{const[U,G]=i.useState(!0);i.useEffect((()=>{k("SummaryCollageTweleve")}),[]);const z=L?t:H&&a||o,q=R||e,K=!!z,[J,Z]=r(6);let Q={};E&&(Q={hasFeatured:!0,summaryItemFeatured:E}),n((()=>{F&&window.innerWidth<$.minThresholds.xl&&Z(x)}),[x,F]);const Y=s(B),X=c.addDataSectionTitleAttribute(N,j?.hero||o),ee=c.addDataSectionTitleAttribute(N,j?.under||o),te=Y.slice(4,6),oe=Y.slice(11,12)[0],ae={clickHandler:{},hasUnderlineHed:!1,hideRubricItemSummary:T,recircRiver:_},{featuredProps:ie}=m({item:oe,index:5,sharedSummaryItemProps:ae,...Q,shouldHoldImageSpace:!0});return i.createElement(b,null,i.createElement(p,null,i.createElement(g,{...Y[0],as:d.TextBelowLeft,analyticsDataAttribute:X,hideRubricItemSummary:!1,recircRiver:_,shouldHideBylines:P,shouldHideDangerousDek:!1,shouldHidePublishDate:!0,hasUnderlineHed:!1}),i.createElement(u,{hasUnderHeroItem:!0,hideVerticalBorders:!0,as:l.Collection,dangerousHed:o,shouldEnableBundleComponentAnalytics:N,shouldHideDangerousDek:!0,items:Y.slice(1,4),sectionTitleVariation:D,summaryItemVariation:W,shouldHideBylines:P,shouldHidePublishDate:!0,trackingNamespace:j?.aside,recircRiver:_,hasUnderlineHed:!1,rubricVariation:V}),te.map(((e,t)=>i.createElement(h,{key:`underHereItem-${t}`,...e,as:d.SideBySideThirdsImageRight,analyticsDataAttribute:ee,hideRubricItemSummary:!1,recircRiver:_,shouldHideBylines:P,shouldHidePublishDate:!0,hasUnderlineHed:!1})))),i.createElement(f,{hasHed:K,isCenterAlignedWithTopDividerOnly:I},i.createElement(y,{...Q,displayHed:z,dangerousHed:q,footerWithLink:H?S:{},hasUnderlineHed:C,hideRubricItemSummary:!1,shouldEnableBundleComponentAnalytics:N,shouldHideDangerousDek:M,shouldHidePublishDate:!0,shouldHoldImageSpace:!1,items:B.slice(6,6+J),sectionTitleVariation:O,summaryItemVariation:A||W,recircRiver:_,shouldHideBylines:!0,trackingNamespace:j?.rightRail}),!1,i.createElement(w,null,F&&i.createElement(v.Primary,{className:"button--show-list",onClickHandler:()=>{Z(U?6:x),G(!U)},label:U?"Show More":"Show Less",inputKind:"button"}))))};T.propTypes={className:a.string,curatedSearchHed:a.string,dangerousDek:a.string,dangerousHed:a.string,featuredDangerousHed:a.string,featuredFooter:a.shape({link:a.string,label:a.string}),hasUnderlineHed:a.bool,hideRubricItemSummary:a.bool,hideVerticalBorders:a.bool,isCenterAlignedWithTopDividerOnly:a.bool,items:a.arrayOf(a.shape(d.propTypes)),listItemsLimit:a.number,recircRiver:a.string,rightColumnFeature:a.shape({ctaUrl:a.string,header:a.string,ctaTextLabel:a.string,itemIndex:a.number,hideOnMobile:a.bool,overrideFeaturedLinks:a.bool}),sectionTitleVariation:a.string,shouldEnableBundleComponentAnalytics:a.bool,shouldHideBylines:a.bool,shouldHideDangerousDek:a.bool,shouldHideDangerousDekInFeaturedItems:a.bool,shouldHideDangerousDekInSummaryList:a.bool,shouldLimitListItemsOnMobile:a.bool,shouldUseDekAsHed:a.bool,shouldUseFeaturedTitleAndFooter:a.bool,summaryItemRubricVariation:a.string,summaryItemVariation:l.propTypes.summaryItemVariation,summaryListHed:a.string,summaryListSummaryItemVariation:a.string,summarySectionTitleVariation:a.string,trackingNamespace:a.object},T.defaultProps={hideRubricItemSummary:!1,hideVerticalBorders:!1,items:[],listItemsLimit:6,sectionTitleVariation:"TextLeft",shouldHideBylines:!1,shouldHideDangerousDek:!0,shouldHideDangerousDekInFeaturedItems:!1,shouldHideDangerousDekInSummaryList:!0,shouldLimitListItemsOnMobile:!1,shouldUseDekAsHed:!1,shouldUseFeaturedTitleAndFooter:!1,summaryItemVariation:"SideBySideThirdsImageRight",summaryListSummaryItemVariation:null,summarySectionTitleVariation:"TextLeft"},T.displayName="SummaryCollageTweleve",e.exports=T},97171:(e,t,o)=>{const{asConfiguredComponent:a}=o(36380),i=o(73933);e.exports=a(i,"SummaryCollageTweleve")},37790:(e,t,o)=>{const{default:a}=o(51117),{calculateSpacing:i,getColorToken:r,minScreen:n,minMaxScreen:s,maxScreen:l,getTypographyStyles:d}=o(79720),{applyGridSpacing:m,cssVariablesGrid:c}=o(62470),{GridWrapper:u,GridItem:p}=o(14134),{cssVariablesCollage:g,universalGridCore:h}=o(61774),{RubricWrapper:y}=o(7320),{SectionTitleHed:b}=o(80577),{SummaryListTitle:f}=o(41849),w=o(33946),{CarouselSectionTitle:S,SummaryCarouselRow:C}=o(28642),$=o(32246),{SummaryItemHedBase:k}=o(27853),{BREAKPOINTS:v}=o(85326),{SummaryItemFeaturedWrapper:T,FeaturedTitle:x,FeaturedLink:I}=o(94092),{SummaryItemDek:B,SummaryItemHedLink:E,SummaryItemContent:_,SummaryItemWrapper:D,SummaryItemAssetContainer:H}=o(88269),N=a.div.withConfig({displayName:"SummaryCollageTweleveWrapper"})`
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
  ${l(v.md)} {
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
`,P=a.div.withConfig({displayName:"SummaryCollageTweleveMainItem"})`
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
`,M=a.div.withConfig({displayName:"SummaryCollageTweleveSummaryListItem"})`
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
        ${l(v.md)} {
          padding-top: ${i(2.5)};
        }
      }

      &:last-child {
        ${s(0,v.md)} {
          margin-bottom: 0;
          padding-bottom: 0;
        }

        ${s(0,v.lg)} {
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
  ${_} {
    padding-bottom: 0;
  }
`,L=a($.Collection).withConfig({displayName:"SummaryCollageTweleveSummaryList"})`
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

      ${H} {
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
`,A=a.div.withConfig({displayName:"SummaryCollageTweleveGridItemList"})`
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
`,R=a.div.withConfig({displayName:"SummaryCollageTweleveGridItemListButtonWrapper"})`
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
  ${({theme:e})=>`${T} {\n    border-bottom: 1px solid ${r(e,"colors.discovery.body.white.border")};\n  ${E} {\n    ${k} {\n      text-transform: capitalize;\n      line-height: 1.45em;\n      ${d(e,"typography.definitions.discovery.hed-core-secondary")};\n      color: ${r("colors.discovery.body.white.heading")};\n      padding-top: 0;\n    }\n  }\n  ${B} {\n    ${d(e,"typography.definitions.discovery.description-core")};\n    padding-bottom: 8px;\n    text-transform: none;\n    color: ${r(e,"colors.discovery.body.white.description")};\n  }\n  ${x} {\n    color:\n    ${r(e,"colors.consumption.lead.standard.context-signature")};\n    ${d(e,"typography.definitions.globalEditorial.context-primary")};\n    text-align: center;\n    padding-top: 20px;\n    border-bottom: none;\n    padding-bottom: 0;\n    border-top: 1px solid;\n    border-top-color: ${r(e,"colors.discovery.body.white.border")};\n  }\n  ${I} {\n    padding-top:24px;\n    padding-bottom: 24px;\n    color: ${r(e,"colors.discovery.body.white.description")};\n  }\n  .summary-item__asset-container{\n    margin-left: 57px;\n    margin-right: 57px;\n  }\n  ${n(v.md)} {\n    display: none;\n  }\n  ${y}.summary-item__rubric {\n    display: block;\n  }\n  ${D}{\n    grid-template-rows: auto;\n    ${_}{\n      grid-row: 1;\n    }\n    ${H}{\n      grid-row: 2;\n      max-width: 100%;\n    }\n  }\n}`}
  ${n(v.md)} {
    display: none;
  }
  ${y}.summary-item__rubric {
    display: block;
  }
  ${D} {
    grid-template-rows: auto;
    ${y} {
      grid-row: 1;
    }
    ${_} {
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
  ${C} {
    padding-right: 0;
    padding-left: 0;
  }
`,W=a(w).withConfig({displayName:"SummaryCollageTweleveSummaryCarousel"})``,O=a.div.withConfig({displayName:"SummaryCollageTweleveGrid"})`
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
  ${P} {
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
`;e.exports={SummaryCollageTweleveMainItem:P,SummaryCollageTweleveSummaryListItem:M,SummaryCollageTweleveUnderMainItem:F,SummaryCollageTweleveWrapper:N,SummaryCollageTweleveSummaryList:L,SummaryCollageTweleveGrid:O,SummaryCollageTweleveGridItemList:A,SummaryCollageTweleveGridItemListButtonWrapper:R,SummaryCollageTweleveSummaryCarouselWrapper:V,SummaryCollageTweleveSummaryCarousel:W}},73416:(e,t,o)=>{const a=o(67294),i=o(45697),{renderToStaticMarkup:r}=o(97762),{useIntl:n}=o(5917),s=o(70420).Z,l=o(30182),d=o(93984),m=o(77083),c=o(57028),{RenderRatings:u}=o(86888),{SpotlightMainFeatureGrid:p,SpotlightMainFeatureHeader:g,SpotlightRatingWrapper:h,SpotlightMainFeatureByline:y,SpotlightMainFeatureContent:b,SpotlightMainFeatureCover:f,SpotlightMainFeatureCoverImage:w,SpotlightMainFeatureCoverImageWrapper:S,SpotlightMainFeatureCredit:C,SpotlightMainFeatureLink:$,SpotlightMainFeatureBottomWrapper:k}=o(79790),{componentTracking:v}=o(28601),{trackNavigationEvent:T}=o(68612),{SpotlightSectionTitle:x,SpotlightDangerousBottomDek:I}=o(25634),B="Author Spotlight/Story",E=({bookmarkId:e,contentType:t,contributors:o,copilotID:i,customizedContinueReadingText:E,dangerousDek:_,dangerousHed:D,hasBookmark:H,hasCustomPadding:N,hasMarginTopOnMobile:P,hasRating:M,hasSpecialStyleForFeatureLink:F,hasRoundedCorners:L,hedTag:A,image:R,iconBookmarkOnClickHandler:V,isDotClickable:W,isImageOnRight:O,rating:j,related:U,reviewsCount:G,rubric:z,sectionTitleDangerousHed:q,showSectionTitleInsideContent:K,sectionTitleVariation:J,selectedStories:Z,selectedStoriesHeadline:Q,selectedStoriesImageWidth:Y,shouldUseDekForselectedStoriesHeadline:X,shouldHideDangerousDek:ee,shouldHaveLargerFeaturedImage:te,shouldHideSelectedStoriesHeadline:oe,shouldHideFeatureItemHeader:ae,shouldHideFeatureItemByline:ie,shouldHideSelectedStoriesByline:re,shouldHideFeatureItemCaption:ne,shouldLazyLoadCoverImage:se,shouldUseDropCap:le=!1,hasAdditionalDropcapStyling:de,shouldShowDangerousBottomDek:me,shouldShowSelectedStoriesBelowInMobile:ce,shouldShowStackedRatingsCard:ue,stackedRatingsCardProps:pe,snowplowEvent:ge,summaryItemVariation:he,summaryItemVariationWithNoAssest:ye,template:be,url:fe,showItemsAsList:we,signalType:Se,actionBarConfig:Ce,shouldHideCustmizeText:$e})=>{const ke=n(),ve="spotlight-story"===be?`Story Spotlight/${z.name}`:`Author Spotlight/${D}`,Te=(e=!1)=>{const t=v.addDataSectionTitleAttribute(!0,ve,0);return e&&(t["data-section-title"]=`${t["data-section-title"]}-image`),{...t,href:fe}},xe={dangerousHed:q,className:"SpotlightSectionTitle"},Ie={...ge&&ge,subject:"summary_spotlight",type:"click"};return a.createElement(p,null,a.createElement(f,null,K&&a.createElement(x,{as:c[J],shouldUseDekForselectedStoriesHeadline:X,showSectionTitleInsideContent:K,...xe,template:be}),!ae&&a.createElement(g,{"data-testid":"SpotlightMainFeatureHeader",as:A,dangerouslySetInnerHTML:{__html:r(a.createElement("a",{...Te()},D))},onClick:()=>T({...Ie,placement:"hero",items:[{content_title:D,content_url:window&&window.location.origin+fe,content_id:i,content_type:t}]}),template:be}),!ce&&a.createElement(m,{snowplowEvent:Ie,items:Z,shouldHideSelectedStoriesHeadline:oe,sectionTitleVariation:J,selectedStoriesHeadline:Q,shouldUseDekForselectedStoriesHeadline:X,shouldHideDangerousDek:ee,isDotClickable:W,trackingNamespace:B,actionBarConfig:Ce}),a.createElement(h,{hasCustomPadding:N},a.createElement(S,{...Te(!0),tabIndex:"-1",onClick:()=>T({...Ie,placement:"hero",items:[{content_title:D,content_url:window&&window.location.origin+fe,content_id:i,content_type:t}]})},a.createElement(w,{"data-testid":"SpotlightCoverImage",template:be,shouldHaveLargerFeaturedImage:te,isLazy:se,...R,hasRoundedCorners:L,signalType:Se,actionBarConfig:Ce})),M&&u(j,pe.ratingMethod,G,H,e,V)),!ie&&a.createElement(y,{"data-testid":"SpotlightAuthorName",contributors:o,template:be}),!ne&&a.createElement(C,{"data-testid":"SpotlightMainFeatureCredit",dangerousCaptionText:"spotlight-contributor"===be?"":R.caption,dangerousCredit:R.credit,template:be})),a.createElement(a.Fragment,null,a.createElement(b,{"data-testid":"SpotlightMainFeatureContent",dangerouslySetInnerHTML:{__html:_+("spotlight-contributor"===be||$e?"":r(a.createElement($,{tabIndex:"-1",...Te(),dangerouslySetInnerHTML:{__html:E||ke.formatMessage(s.continueReadingText)}})))},shouldUseDropCap:le,hasAdditionalDropcapStyling:de,hasMarginTopOnMobile:P,template:be,hasSpecialStyleForFeatureLink:F,hasCustomPadding:N}),a.createElement(d,{snowplowEvent:Ie,items:Z,sectionTitleVariation:J,selectedStoriesHeadline:Q,shouldUseDekForselectedStoriesHeadline:X,stackedRatingsCardProps:pe,shouldShowStackedRatingsCard:ue,shouldHideSelectedStoriesByline:re,shouldHideSelectedStoriesHeadline:oe,shouldHideDangerousDek:ee,summaryItemVariation:O?he:void 0,trackingNamespace:B,isImageOnRight:O,selectedStoriesImageWidth:Y,actionBarConfig:Ce}),ce&&a.createElement(m,{snowplowEvent:Ie,items:Z,shouldHideSelectedStoriesHeadline:oe,stackedRatingsCardProps:pe,shouldShowStackedRatingsCard:ue,sectionTitleVariation:J,selectedStoriesHeadline:Q,shouldUseDekForselectedStoriesHeadline:X,shouldHideDangerousDek:ee,isDotClickable:W,trackingNamespace:B}),a.createElement(k,null,a.createElement(l,{items:U,...me&&Q&&{shouldShowDangerousBottomDek:me},summaryItemVariation:he,summaryItemVariationWithNoAssest:ye,template:be,trackingNamespace:ve,showItemsAsList:we,actionBarConfig:Ce}),me&&Q&&a.createElement(I,{dangerouslySetInnerHTML:{__html:Q},hasEnhancedTopSpacing:me}))))};E.propTypes={actionBarConfig:i.object,bookmarkId:i.string,contentType:i.string,contributors:i.shape({author:i.shape({items:i.arrayOf(i.shape({dangerousBio:i.string,dangerousTitle:i.string,name:i.string,socialMedia:i.array,url:i.string}))})}).isRequired,copilotID:i.string,customizedContinueReadingText:i.string,dangerousDek:i.string.isRequired,dangerousHed:i.string.isRequired,hasAdditionalDropcapStyling:i.bool,hasBookmark:i.bool,hasCustomPadding:i.bool,hasMarginTopOnMobile:i.bool,hasRating:i.bool,hasRoundedCorners:i.bool,hasSpecialStyleForFeatureLink:i.bool,hedTag:i.string,iconBookmarkOnClickHandler:i.func,image:i.object.isRequired,isDotClickable:i.bool,isImageOnRight:i.bool,rating:i.number,related:i.arrayOf(i.shape({dangerousBio:i.string,dangerousTitle:i.string,name:i.string,socialMedia:i.array,url:i.string})),reviewsCount:i.number,rubric:i.shape({name:i.string}),sectionTitleDangerousHed:i.string,sectionTitleVariation:i.string,selectedStories:i.arrayOf(i.shape({dangerousBio:i.string,dangerousTitle:i.string,name:i.string,socialMedia:i.array,url:i.string})),selectedStoriesHeadline:i.string,selectedStoriesImageWidth:i.number,shouldHaveLargerFeaturedImage:i.bool,shouldHideCustmizeText:i.bool,shouldHideDangerousDek:i.bool,shouldHideFeatureItemByline:i.bool,shouldHideFeatureItemCaption:i.bool,shouldHideFeatureItemHeader:i.bool,shouldHideSelectedStoriesByline:i.bool,shouldHideSelectedStoriesHeadline:i.bool,shouldLazyLoadCoverImage:i.bool,shouldShowDangerousBottomDek:i.bool,shouldShowSelectedStoriesBelowInMobile:i.bool,shouldShowStackedRatingsCard:i.bool,shouldUseDekForselectedStoriesHeadline:i.bool,shouldUseDropCap:i.bool,showItemsAsList:i.bool,showSectionTitleInsideContent:i.bool,signalType:i.string,snowplowEvent:i.object,stackedRatingsCardProps:i.object,summaryItemVariation:i.string,summaryItemVariationWithNoAssest:i.string,template:i.oneOf(["spotlight-story","spotlight-contributor","spotlight-article"]),url:i.string.isRequired},E.defaultProps={hasAdditionalDropcapStyling:!1,hasMarginTopOnMobile:!1,hasRating:!1,hasSpecialStyleForFeatureLink:!1,isDotClickable:!1,isImageOnRight:!1,related:[],sectionTitleVariation:"TextCenter",selectedStories:[],shouldHaveLargerFeaturedImage:!1,shouldHideFeatureItemByline:!1,shouldHideFeatureItemCaption:!1,shouldHideFeatureItemHeader:!1,shouldHideSelectedStoriesByline:!1,shouldHideSelectedStoriesHeadline:!1,shouldLazyLoadCoverImage:!1,shouldShowSelectedStoriesBelowInMobile:!1,shouldShowStackedRatingsCard:!1,shouldUseDekForselectedStoriesHeadline:!1,shouldUseDropCap:!1},e.exports=E},79790:function(e,t,o){var a=this&&this.__importDefault||function(e){return e&&e.__esModule?e:{default:e}};Object.defineProperty(t,"__esModule",{value:!0}),t.SpotlightMainFeatureBottomWrapper=t.SpotlightMainFeatureLink=t.SpotlightMainFeatureContent=t.SpotlightMainFeatureCredit=t.SpotlightMainFeatureByline=t.SpotlightMainFeatureCoverImageWrapper=t.SpotlightMainFeatureCoverImage=t.SpotlightRatingWrapper=t.SpotlightMainFeatureCover=t.SpotlightMainFeatureHeader=t.SpotlightMainFeatureGrid=void 0;const i=a(o(48655)),r=o(14134),{default:n,css:s}=o(51117),{calculateSpacing:l,getColorStyles:d,getTypographyStyles:m,minMaxScreen:c,minScreen:u,maxScreen:p}=o(79720),{BREAKPOINTS:g}=o(85326),{maxThresholds:h}=o(28657),y=o(99956),{ResponsiveImageContainer:b}=o(7230),f=o(34042),w=o(31954),{BaseLink:S}=o(74327),{MetaData:C}=o(92729),$=n(i.default.NoMarginsTwoUp).withConfig({displayName:"SummarySpotlightGrid"})`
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
`;t.SpotlightMainFeatureGrid=$;const k=n.h2.withConfig({displayName:"SpotlightMainFeatureHeader"})`
  margin: 0 auto;
  padding-bottom: ${l(3)};
  text-align: center;
  text-transform: uppercase;

  ${({template:e})=>"spotlight-contributor"===e&&s`
      ${u(g.md)} {
        padding-bottom: ${l(6)};
      }
    `}

  ${({theme:e})=>s`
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

  ${C} {
    display: flex;
    margin: auto;
    padding-top: 16px;
    width: 64%;
    ${c(g.sm,`${h.md}px`)} {
      margin: 0;
    }

    ${c(g.md,`${h.lg}px`)} {
      margin-bottom: ${l(6)};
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

      ${({template:e})=>"spotlight-story"===e&&s`
          max-height: 70vh;
        `}
    }
  }

  ${({template:e})=>"spotlight-contributor"===e&&s`
      ${u(g.md)} {
        max-width: ${l(50)};
      }
      ${p(`${h.md}px`)} {
        display: none;
      }
    `};

  img {
    ${({hasRoundedCorners:e})=>e&&s`
        border-radius: ${l(2)};
      `}
  }
`;t.SpotlightMainFeatureCoverImage=I;const B=n(w).withConfig({displayName:"SpotlightMainFeatureCredit"})`
  grid-area: dek;
  padding: 0 5%;
  text-align: center;

  ${p(`${h.lg}px`)} {
    margin-bottom: ${l(3)};
  }
  ${({theme:e})=>s`
      ${d(e,"color","colors.discovery.body.light.heading")};
    `};

  ${u(g.md)} {
    padding: 0 20%;

    ${({template:e})=>"spotlight-contributor"===e&&s`
        padding: 0;
      `}
  }

  ${({template:e})=>"spotlight-contributor"===e&&s`
      margin-top: ${l(6)};
      margin-bottom: 0;

      ${u(g.lg)} {
        margin-top: ${l(5)};
      }

      ${p(`${h.md}px`)} {
        display: none;
      }

      ${c(g.md,`${h.lg}px`)} {
        margin: ${l(6)} 0;
      }
    `};
`;t.SpotlightMainFeatureCredit=B;const E=n(f).withConfig({displayName:"SpotlightMainFeatureByline"})`
  margin-top: ${l(3)};
  margin-bottom: ${l(.8)};
  padding: 0;

  ${({template:e})=>"spotlight-contributor"===e&&s`
      display: none;
    `};

  span,
  a {
    ${m("typography.definitions.foundation.title-primary")};
  }

  span {
    text-transform: uppercase;

    ${({theme:e})=>s`
        ${d(e,"color","colors.discovery.body.light.heading")};
      `};
  }
`;t.SpotlightMainFeatureByline=E;const _=n(S).withConfig({displayName:"SpotlightMainFeatureLink"})``;t.SpotlightMainFeatureLink=_;const D=n.div.withConfig({displayName:"SpotlightMainFeatureContent"})`
  ${({theme:e})=>s`
      ${m(e,"typography.definitions.consumptionEditorial.body-core")}
      ${d(e,"color","colors.discovery.body.light.description")};
    `};
  ${c(g.md,`${h.xl}px`)} {
    ${({hasCustomPadding:e})=>e&&`padding-bottom: ${l(6)};`}
  }

  ${({template:e,shouldUseDropCap:t})=>t&&"spotlight-contributor"!==e&&s`
      &::first-letter {
        ${({theme:e})=>m(e,"typography.definitions.consumptionEditorial.display-large")};

        /* These values were hard-coded to work with the tny-fiction BI. If your brand has
           a requirement for the dropcap, there may be some custom styling needed. */
        margin-bottom: ${l(-2)};
        float: left;
        padding: 9px 4px 0 0px;

        ${({hasAdditionalDropcapStyling:e})=>e&&` padding: ${l(2)} ${l(2)} ${l(2)} 0;`}
      }
    `}

  /* We declare the styles here because SpotlightMainFeatureLink is wrapped
     in renderToStaticMarkup. styled-components sets a component's styles
     in the DOM after mounting, a phase that won't happen if we render
     this component to static HTML during the production build. */
  ${_} {
    ${({theme:e})=>d(e,"color","colors.interactive.base.brand-primary")};

    ${({hasSpecialStyleForFeatureLink:e,theme:t})=>e&&s`
        ${d(t,"color","colors.consumption.body.standard.link")};
        ${m(t,"typography.definitions.foundation.link-primary")}
      `}

    display: block;
    margin: ${l(3)} 0 0 0;
    width: 100%;
    height: auto;
    text-align: center;
    text-decoration: none;
    text-underline-offset: 5px; /* this was agreed in VQA and is not one of our theme values */
    white-space: nowrap;

    ${u(g.md)} {
      display: inline-block;
      margin: 0 0 0 ${l(1)};
      width: auto;
      text-align: unset;
    }
  }

  ${_}:hover {
    text-decoration: underline;
  }

  ${({hasMarginTopOnMobile:e})=>e&&s`
      ${p(`${h.md}px`)} {
        margin-top: ${l(3)};
      }
    `}

  a {
    ${({theme:e})=>s`
        ${d(e,"color","colors.discovery.body.light.description")};
      `};
  }
`;t.SpotlightMainFeatureContent=D;const H=n.div.withConfig({displayName:"SpotlightMainFeatureBottomWrapper"})``;t.SpotlightMainFeatureBottomWrapper=H},30182:(e,t,o)=>{const a=o(67294),i=o(45697),r=o(44031),{SpotlightRelatedItems:n,SpotlightRelatedItem:s}=o(45844),l=o(48655),{googleAnalytics:d,componentTracking:m}=o(28601),c=({items:e,shouldShowDangerousBottomDek:t,summaryItemVariation:o,summaryItemVariationWithNoAssest:i,template:c,trackingNamespace:u,showItemsAsList:p,actionBarConfig:g})=>{if(!e.length)return null;const h=1===e.length,y="spotlight-contributor"===c?r[i]:r[o],b="spotlight-contributor"===c?"Author Spotlight/Recirc":u;return a.createElement(n,{single:h,"data-testid":"SpotlightRelatedItems",template:c,...t&&{hideSummaryItemBottomSpacing:!0},showItemsAsList:p},a.createElement(l.NoMarginsTwoUp,null,e.map(((e,t)=>a.createElement(s,{key:t,...e.image,...e,analyticsDataAttribute:m.addDataSectionTitleAttribute(!0,b,"spotlight-contributor"===c?t:t+1),dangerousDek:`<a href="${e.url}">${e.dangerousHed}</a>`,alternateClickHandlerStrategy:t=>((e,t)=>{const o=e.nativeEvent;d.emitGoogleTrackingEvent(c,{hitType:"event",eventCategory:"click tracking",eventAction:{"data-section-title":b}}),o.target.parentElement.classList.contains("rubric__link")||(o.preventDefault(),o.metaKey?window.open(t.url,"_blank"):window.location=t.url)})(t,e),shouldHideDangerousHed:!0,shouldHideBylines:!0,hasBorder:!1,sideBySideVerticalAlign:"top","data-testid":"SpotlightRelatedItem",shouldShowAllContentWhenDense:!0,as:y,actionBarConfig:g})))))};c.propTypes={actionBarConfig:i.object,items:i.arrayOf(i.shape({categories:i.shape({tags:i.array}),contributors:i.shape({author:i.shape({items:i.arrayOf(i.shape({dangerousBio:i.string,dangerousTitle:i.string,name:i.string,socialMedia:i.array,url:i.string}))})}),dangerousDek:i.string,dangerousHed:i.string,image:i.object,url:i.string})).isRequired,shouldShowDangerousBottomDek:i.bool,showItemsAsList:i.bool,summaryItemVariation:i.string,summaryItemVariationWithNoAssest:i.string,template:i.oneOf(["spotlight-story","spotlight-contributor","spotlight-article"]).isRequired,trackingNamespace:i.string.isRequired},c.defaultProps={summaryItemVariation:"SideBySideDense",summaryItemVariationWithNoAssest:"TextBelowDesktopOnlyNoAsset"},e.exports=c},45844:(e,t,o)=>{Object.defineProperty(t,"__esModule",{value:!0}),t.SpotlightRelatedItem=t.SpotlightRelatedItems=void 0;const{default:a,css:i}=o(51117),{calculateSpacing:r,getColorStyles:n,maxScreen:s,minScreen:l}=o(79720),{BREAKPOINTS:d}=o(85326),{maxThresholds:m}=o(28657),{GridWrapper:c}=o(14134),{SummaryItemAssetContainer:u,SummaryItemContent:p,SummaryItemWrapper:g,SummaryItemDek:h}=o(88269),y=a.div.withConfig({displayName:"SpotlightRelatedItems",hasBorder:!1})`
  margin-top: ${r(3)};

  ${({template:e})=>"spotlight-contributor"===e&&i`
      margin-top: ${r(5)};
    `}

  ${l(d.md)} {
    margin-top: ${r(2)};
  }

  a {
    text-decoration: none;
  }

  ${({single:e})=>e&&i`
      ${l(d.md)} {
        align-self: unset;
      }
      ${c} {
        display: unset;
      }

      ${u} {
        display: none;
      }
    `}

  ${s(`${m.md}px`)} {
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
`;t.SpotlightRelatedItem=b},45395:(e,t,o)=>{const a=o(45697),i=o(67294),{asConfiguredComponent:r}=o(36380),n=o(73416),{SpotlightDangerousBottomDek:s,SpotlightSummaryContainer:l,SpotlightSummaryInnerContainer:d,SpotlightSummarySingleColumn:m,SpotlightSectionTitle:c,SpotlightSummaryGrid:u}=o(25634),{trackComponent:p}=o(40199),g=o(57028),{withCustomTheme:h}=o(36457),y=({customizedContinueReadingText:e,dangerousHed:t,dangerousDek:o,hasCustomPadding:a,hasMarginTopOnMobile:r,hasRating:h,hasRoundedCorners:y,hasSpecialStyleForFeatureLink:b,hedTag:f,items:w,isDotClickable:S,isImageOnRight:C,isSpecialTheme:$,sectionTitleVariation:k,selectedStories:v,selectedStoriesImageWidth:T,shouldUseDekForselectedStoriesHeadline:x,shouldHaveBackgroundWhite:I,shouldHideDangerousDek:B,shouldHaveLargerFeaturedImage:E,shouldHideSelectedStoriesHeadline:_,shouldHideFeatureItemHeader:D,shouldHideFeatureItemCaption:H,shouldHideFeatureItemByline:N,shouldHideSelectedStoriesByline:P,shouldLazyLoadCoverImage:M,shouldUseLightColorBackground:F,shouldUseMainContentDropCap:L,hasAdditionalDropcapStyling:A,shouldShowDangerousBottomDek:R,shouldShowSelectedStoriesBelowInMobile:V,shouldShowStackedRatingsCard:W,shouldStackHedAndDek:O,shouldUseLargeIconSize:j,stackedRatingsCardRatingMethod:U,summaryItemVariation:G,summaryItemVariationWithNoAssest:z,template:q,showItemsAsList:K,shouldHideCustmizeText:J,actionBarConfig:Z,variations:{showSectionTitleInsideContent:Q}})=>{i.useEffect((()=>{p("SummarySpotlight")}),[]);let Y={};W&&(Y={shouldUseLargeIconSize:j,hasIcon:!0,hasRubric:!0,ratingMethod:U});const X=w[0],ee={dangerousDek:x?"":o,dangerousHed:t,hasDividerBelow:!0,className:"SpotlightSectionTitle"};return i.createElement(l,{"data-testid":"SpotlightSummaryContainer",shouldHaveBackgroundWhite:I,shouldUseLightColorBackground:F,isSpecialTheme:$},i.createElement(d,null,i.createElement(m,null,!Q&&i.createElement(c,{"data-testid":"SpotlightOuterSectionTitle",as:g[k],shouldUseDekForselectedStoriesHeadline:x,shouldStackHedAndDek:O,...ee,template:q}),i.createElement(u,null,i.createElement(n,{...X,customizedContinueReadingText:e,sectionTitleVariation:k,showSectionTitleInsideContent:Q,...Q&&{sectionTitleDangerousHed:t},...t&&{snowplowEvent:{label:t}},selectedStoriesHeadline:o,selectedStoriesImageWidth:T,hasMarginTopOnMobile:r,related:w.slice(1),selectedStories:v,isDotClickable:S,isImageOnRight:C,hedTag:f,shouldHideFeatureItemHeader:D,shouldUseDropCap:L,hasAdditionalDropcapStyling:A,shouldHideSelectedStoriesHeadline:_,stackedRatingsCardProps:Y,shouldUseDekForselectedStoriesHeadline:x,shouldShowDangerousBottomDek:R,shouldShowSelectedStoriesBelowInMobile:V,hasRating:h,shouldShowStackedRatingsCard:W,shouldHaveLargerFeaturedImage:E,shouldHideFeatureItemCaption:H,shouldHideDangerousDek:B,shouldHideFeatureItemByline:N,shouldHideSelectedStoriesByline:P,summaryItemVariation:G,summaryItemVariationWithNoAssest:z,template:q,hasSpecialStyleForFeatureLink:b,showItemsAsList:K,shouldLazyLoadCoverImage:M,hasRoundedCorners:y,shouldHideCustmizeText:J,hasCustomPadding:a,actionBarConfig:Z})),!R&&"spotlight-contributor"===q&&i.createElement(s,{"data-testid":"SpotlightMobileDangerousDek",dangerouslySetInnerHTML:{__html:o},hideOnTabletDesktop:!0}))))};y.propTypes={actionBarConfig:a.object,customizedContinueReadingText:a.string,dangerousDek:a.string.isRequired,dangerousHed:a.string.isRequired,hasAdditionalDropcapStyling:a.bool,hasCustomPadding:a.bool,hasMarginTopOnMobile:a.bool,hasRating:a.bool,hasRoundedCorners:a.bool,hasSpecialStyleForFeatureLink:a.bool,hedTag:a.string,isDotClickable:a.bool,isImageOnRight:a.bool,isSpecialTheme:a.bool,items:a.arrayOf(a.shape({categories:a.shape({tags:a.array}),contributors:a.shape({author:a.shape({items:a.arrayOf(a.shape({dangerousBio:a.string,dangerousTitle:a.string,name:a.string,socialMedia:a.array,url:a.string}))})}),dangerousDek:a.string,dangerousHed:a.string,contentType:a.string,copilotID:a.string,image:a.object,url:a.string})).isRequired,sectionTitleVariation:a.string,selectedStories:a.arrayOf(a.shape({categories:a.shape({tags:a.array}),contributors:a.shape({author:a.shape({items:a.arrayOf(a.shape({dangerousBio:a.string,dangerousTitle:a.string,name:a.string,socialMedia:a.array,url:a.string}))})}),dangerousDek:a.string,dangerousHed:a.string,id:a.string,image:a.object,url:a.string})),selectedStoriesImageWidth:a.number,shouldHaveBackgroundWhite:a.bool,shouldHaveLargerFeaturedImage:a.bool,shouldHideCustmizeText:a.bool,shouldHideDangerousDek:a.bool,shouldHideFeatureItemByline:a.bool,shouldHideFeatureItemCaption:a.bool,shouldHideFeatureItemHeader:a.bool,shouldHideSelectedStoriesByline:a.bool,shouldHideSelectedStoriesHeadline:a.bool,shouldLazyLoadCoverImage:a.bool,shouldShowDangerousBottomDek:a.bool,shouldShowSelectedStoriesBelowInMobile:a.bool,shouldShowStackedRatingsCard:a.bool,shouldStackHedAndDek:a.bool,shouldUseDekForselectedStoriesHeadline:a.bool,shouldUseLargeIconSize:a.bool,shouldUseLightColorBackground:a.bool,shouldUseMainContentDropCap:a.bool,showItemsAsList:a.bool,stackedRatingsCardRatingMethod:a.string,summaryItemVariation:a.string,summaryItemVariationWithNoAssest:a.string,template:a.oneOf(["spotlight-story","spotlight-contributor","spotlight-article"]).isRequired,variations:a.shape({showSectionTitleInsideContent:a.bool})},y.defaultProps={hasAdditionalDropcapStyling:!1,hasMarginTopOnMobile:!1,hasSpecialStyleForFeatureLink:!1,isDotClickable:!1,isImageOnRight:!1,isSpecialTheme:!1,sectionTitleVariation:"TextLeftWithLineBelowTitle",shouldHaveBackgroundWhite:!1,shouldHaveLargerFeaturedImage:!1,shouldHideDangerousDek:!1,shouldHideFeatureItemByline:!1,shouldHideFeatureItemCaption:!1,shouldHideFeatureItemHeader:!1,shouldHideSelectedStoriesByline:!1,shouldHideSelectedStoriesHeadline:!1,shouldLazyLoadCoverImage:!1,shouldShowDangerousBottomDek:!1,shouldShowSelectedStoriesBelowInMobile:!1,shouldShowStackedRatingsCard:!1,shouldStackHedAndDek:!1,shouldUseDekForselectedStoriesHeadline:!1,shouldUseLargeIconSize:!1,shouldUseLightColorBackground:!1,variations:{}},y.displayName="SummarySpotlight",e.exports=r(h(y),"SummarySpotlight")},46714:(e,t,o)=>{const a=o(99147);e.exports=a},25634:(e,t,o)=>{Object.defineProperty(t,"__esModule",{value:!0}),t.SpotlightSummaryGrid=t.SpotlightSectionTitle=t.SpotlightSummarySingleColumn=t.SpotlightSummaryInnerContainer=t.SpotlightSummaryContainer=t.SpotlightDangerousBottomDek=t.SpotlightMainFeatureHeader=void 0;const a=o(62470),{default:i,css:r}=o(51117),{calculateSpacing:n,getColorStyles:s,getColorToken:l,getTypographyStyles:d,getLinkStyles:m,minScreen:c,maxScreen:u}=o(79720),{BREAKPOINTS:p}=o(85326),{maxThresholds:g}=o(28657),h=o(32168),{SectionTitleDek:y,SectionTitleHed:b}=o(80577),{BaseText:f}=o(73049),{SpotlightMainFeature:w}=o(79790),{SpotlightRelatedItems:S}=o(45844),{ActionBarWrapper:C,ActionBarButton:$}=o(74655),k=i.section.withConfig({displayName:"SpotlightSummaryContainer"})`
  padding: ${n(3)};

  ${({shouldHaveBackgroundWhite:e,shouldUseLightColorBackground:t,isSpecialTheme:o,theme:a})=>e?`${s(a,"background-color","colors.background.white")};`:o?`${s(a,"background-color","colors.consumption.lead.special.background")};`:t?`${s(a,"background-color","colors.discovery.body.light.background")};`:`${s(a,"background-color","colors.background.light")};`}

  ${c(p.md)} {
    padding-top: ${n(6)};
    padding-bottom: ${n(6)};
  }

  ${(0,a.cssVariablesGrid)()}
  ${(0,a.applyGridSpacing)("padding")}

  ${w}, ${S} {
    ${C} {
      position: absolute;
      right: ${n(.5)};
      bottom: ${n(.5)};
      background: transparent;
      height: ${n(3)};
      ${$} {
        border: none;
        background: none;
        text-decoration: none;
      }
      ${({theme:e})=>`\n          ${s(e,"border-color","colors.discovery.body.black.border")};\n      \n          svg {\n            path {\n              ${s(e,"fill","colors.discovery.body.white.accent")};\n            }\n          }\n          \n        `}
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
    ${l("colors.discovery.body.white.accent")};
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
      ${s(e,"color","colors.discovery.body.brand.heading")};
    `};

  ${c(p.lg)} {
    max-width: 80%;
  }
`;t.SpotlightMainFeatureHeader=E},70420:(e,t,o)=>{const a=o(5917);t.Z=(0,a.defineMessages)({continueReadingText:{id:"SummarySpotlight.ContinueReading",defaultMessage:"Continue reading »",description:"Continue reading Summary Spotlight article."},selectedStoriesHeading:{id:"SummarySpotlight.SelectedStories",defaultMessage:"Selected Stories",description:"Title of the selected stories section"}})},99147:(e,t,o)=>{const{asVariation:a}=o(95545),i=o(45395);i.StorySummarySpotlight=a(i,"StorySummarySpotlight",{showSectionTitleInsideContent:!0},{sectionTitleVariation:"TextCenter",shouldShowDangerousBottomDek:!0,shouldLazyLoadCoverImage:!0,showItemsAsList:!1}),i.ContributorSummarySpotlight=a(i,"ContributorSummarySpotlight",{showSectionTitleInsideContent:!0},{sectionTitleVariation:"TextCenter",shouldShowDangerousBottomDek:!0,shouldLazyLoadCoverImage:!0}),e.exports=i},75259:(e,t,o)=>{const a=o(45697),i=o(67294),{useIntl:r}=o(5917),n=o(23493),{connector:s}=o(92078),{trackComponent:l}=o(40199),d=o(68987),m=o(55399),{useViewportObserver:c}=o(47041),u=o(6058),{calculateSpacing:p}=o(79720),{StickyHeroAd:g}=o(46647),{default:h}=o(94027),y=o(77343),b=o(20210).Z,{TopStoryHeader:f,TopStoryHeroAdWrapper:w,TopStoryComponent:S,TopStoryPrimaryLinks:C,TopStoryWrapper:$,ToutsContainer:k,ToutsHeader:v,ToutsBody:T,stylePool:x,GlobalStyles:I}=o(50597),{StackedNavigationNavigationPrimaryLink:B}=o(61416),E=({content:e})=>{const t=r();return e?i.createElement(k,{className:"smart-item--tout"},i.createElement(v,{dangerouslySetInnerHTML:{__html:t.formatMessage(b.toutHead)}}),i.createElement(T,{dangerouslySetInnerHTML:{__html:e}})):null};E.propTypes={content:a.string.isRequired};const _=({additionalContent:e,index:t,items:o,navigation:a,layoutConfigs:s,...m})=>{i.useEffect((()=>{l("TopStory")}),[]);const{formatMessage:b}=r(),k=i.useRef(),[v,T]=i.useState(!1),[_,D]=i.useState(!1),[H,N]=i.useState(0),[P,M]=i.useState(!1),[F,L]=i.useState(!1),[A,R]=i.useState(!1),[V,W]=i.useState(0),[O,j]=i.useState(!1),U=o.map((t=>({...t,additionalContent:e&&i.createElement(E,{content:e}),image:t.image&&{...t.image,isLazy:!1}})));c(".top-story__crown-ad",void 0,(e=>{T(!e)})),c(".top_story-component",{rootSelector:null,rootMargin:`-${p(9,"px")}`,threshold:0},(e=>{D(!e)}));const G=i.useCallback((e=>{if(e){const e=k.current?.getBoundingClientRect();N(e?.top||0)}M(e)}),[]);c(".top_story-component",{rootSelector:null,rootMargin:`${p(62.5,"px")}`,threshold:0},(e=>{L(!e)}));const z=i.useCallback((()=>{const e=window.pageYOffset;u.shouldUpdateScroll(A,e,V,"delta")&&(R(e-V>0),W(e))}),[A,V]);i.useEffect((()=>{const e=n(z,150);return window.addEventListener("scroll",e),()=>window.removeEventListener("scroll",e)}),[z]);const q=s[m.id]?.palette||"",K=_?"standard":q;return i.createElement(i.Fragment,null,i.createElement(w,{className:"top-story__crown-ad",addPaddingToCrownAd:O},i.createElement(g,{shouldHoldSpace:!1,onFilled:e=>{e&&j(!0)}})),i.createElement(f,{ref:k,headerIsFixed:v,navIsFixed:_,headerTheme:K,isDrawerOpen:P,"data-testid":"top-story__header"},i.createElement(d,{headerTheme:K,onDrawerStateChange:G})),i.createElement($,{navIsFixed:_,headerIsFixed:v,headerTheme:K,palette:q,shouldCollapseNavbar:A&&F,"data-testid":"top-story__wrapper"},i.createElement(C,{"data-testid":"StackedNavigationSectionPrimaryLinks"},i.createElement(B,{attributes:{"aria-label":b(h.primaryLinksLabel)},links:a.primaryLinks,shouldAllowNavItemHide:!0})),i.createElement(S,{id:"topstory-content"},i.createElement(y,{...m,index:t,className:"top_story-component",items:U,themeExtensions:{componentStylePools:{SmartItem:x}}})),i.createElement(I,{drawerTop:H})))};_.propTypes={additionalContent:a.string,index:a.number,items:a.array.isRequired,layoutConfigs:a.object,navigation:a.shape({primaryLinks:m.propTypes.links})},e.exports=s(_,{keysToPluck:["bundle","layoutConfigs","navigation"]})},88408:(e,t,o)=>{e.exports=o(75259)},20210:(e,t,o)=>{const a=o(5917);t.Z=(0,a.defineMessages)({toutHead:{id:"TopStory.toutHead",defaultMessage:"<i>Also today . . .</i>",description:"Tout header for top story"}})},86977:(e,t,o)=>{const a=o(94184),i=o(67294),{useCallback:r,useState:n,useEffect:s,useRef:l}=o(67294),{useIntl:d}=o(5917),m=o(23279),c=o(41609),u=o(89734),p=o(23493),g=o(45697),h=o(39693),y=o(84885),b=o(6058),f=o(4131),w=o(86320),{BackdropWrapper:S,VersoCommerceCollectionCuratedWrapper:C,VersoPlpCuratedWrapper:$,PaginationModalWrapper:k,FilterRow:v,FilterWrapper:T,FilterComponentGrid:x,FilterComponentWrapper:I,FilterHr:B,LoaderWrapper:E}=o(2019),_=o(79778),D=o(44581),H=o(37099).Z,{mapTypeCategoryAndValue:N,queryParamsForPagination:P}=o(8638),M=["sort","page","format","branch"],F=({container:e,pimCollectionBundleLinks:t,isMobileView:o,shouldHideFilterComponent:g,isFirstProductListingContainer:F,affiliateDisclaimer:L,hideAffiliateDisclaimer:A})=>{const{formatMessage:R}=d(),V=e=>{const t=e.filter(Boolean);return t.length?t.map((e=>H[e.label]?{...e,label:R(H[e.label])}:e)):[]},[W,O]=n(e),[j,U]=n({}),[G,z]=n(!0),[q,K]=n(!1),J=l(null),Z=l(null),[Q,Y]=n(0),[X,ee]=n([]),te=t&&t.length&&{label:"StorefrontBundle",value:"storefront",selectionType:"single",paramType:"path",counter:0,children:u(t,"label")},[oe,ae]=n(!1),[ie,re]=n(0),[ne,se]=n({...e.pimFilterSortPaginationData,filterData:V([te,...e.pimFilterSortPaginationData.filterData]),sortData:V(e.pimFilterSortPaginationData.sortData),optionsSelected:!1});0===X.length&&ee(V([te,...e.pimFilterSortPaginationData.filterData]));const le=(e,t=[])=>t.length?e.map((e=>t.includes(e.value)?{...e,isSelected:!0}:e)):e,de=(e,t=[])=>t.length&&"multiple"===e.selectionType&&t?.length||0;s((()=>{const e=J.current?.getBoundingClientRect(),t=document.getElementById("app-root"),{bottom:o}=y(t);Y(o-e.bottom)}),[]),s((()=>{const e=()=>{const{offsetTop:e}=Z.current;if(window&&window.document){const t=window.document.querySelector('header[class*="StackedNavigationHeader-"]:first-of-type');e<=0?setTimeout((()=>{t.classList?.remove("stacked-navigation--hidden-shadow")}),100):setTimeout((()=>{t.classList?.add("stacked-navigation--hidden-shadow")}),100)}};return window.addEventListener("scroll",e),()=>{window.removeEventListener("scroll",e)}}),[]),s((()=>{if(!ne.optionsSelected){const{pathname:e,search:t}=window.location,o=e.split("/");o.splice(0,1);const a=o.join("/"),{sort:i="",queryString:r}=P(t);U({query:"",sort:i});const n=((e,t,o,a)=>{const i=c(a)?"":a.replace("?",""),{filterData:r,sortData:n}=e,s=new Map;return t.length&&s.set("storefront",[t]),i.length&&i.split("&").forEach((e=>{const[t,o]=e.split("="),a=decodeURIComponent(o).replace(/ /g,"+");if("type"===t&&r.length){const e=N({key:t,value:a.split("+")},r);e.key&&e.value&&s.set(e.key,e.value)}else M.includes(t)||s.set(t,a.split("+"))})),{filterData:r.map((e=>({...e,counter:de(e,s.get(e.value)),children:le(e.children,s.get(e.value))}))),sortData:c(o)?n:n.map((e=>({...e,default:e.value===o})))}})(ne,a,i,r);se((e=>({...e,...n,optionsSelected:!0}))),z(!1)}}),[ne]);const me=(e,t)=>t.findIndex((t=>t.value===e.value)),ce=m((({activeFilter:e,filterData:t,filterSelectionPriority:o})=>{const{pathname:a,search:i,origin:r}=window.location;z(!0);const n=c(i)?"?format=json":`${i}&format=json`,s=`${r}${a}${i}`;window.history.replaceState(null,"",s),fetch(`${a}${n}`).then((e=>e.json())).then((({bundle:a})=>{const r=a.containers.find((e=>"verso-pim-collection"===e.template)),{sort:n=""}=P(i);U({query:"",sort:n}),O(r);const{filterData:s}=r.pimFilterSortPaginationData;let l=t.map((e=>{const t=o[e.value]||10,a=o.lastActionTabPriority||!1;return 1===t?X.find((t=>t.value===e.value)):a&&t<=a?e:s.find((t=>t.value===e.value))}));l=h(l);const d=s.map((e=>l.find((t=>t.value===e.value))||e));if(!c(e)){const o=me(e,t),a=me(e,d),i=me(e,d),r=t[o];r.children=d[a]?.children||[],i>-1&&d.splice(i,1,r)}se({...r.pimFilterSortPaginationData,filterData:V([te,...d]),sortData:ne.sortData,optionsSelected:!1}),z(!1);const m=window.document&&window.document.querySelector('div.verso-plp-curated-wrapper div[class*="UnifiedProductCardWrapper-"]:first-of-type');m&&setTimeout((()=>{m.scrollIntoView({behavior:"smooth",block:"end"})}),1)})).catch((e=>{console.warn(e),z(!1)}))}),1e3),ue=r((()=>{const e=window.pageYOffset;b.shouldUpdateScroll(oe,e,ie,"delta")&&(ae(e-ie>0),re(e))}),[oe,ie]);return s((()=>{const e=p(ue,150);return window.addEventListener("scroll",e),()=>{window.removeEventListener("scroll",e)}}),[ue]),i.createElement(C,{ref:J},!g&&i.createElement(I,{isScrolled:oe,isMobileView:o,ref:Z},i.createElement(v,null,i.createElement(B,{isMobileView:o}),i.createElement(x,null,i.createElement(T,{isMobileView:o},i.createElement(_,{theme:"standard",filterSortData:ne,isMobileView:o,totalItems:ne.pagination.totalResults,showTotalItems:!0,isCentered:!1,hasBorders:!1,updateParentDataHandler:({pathChanged:e,filterData:t,activeFilter:o=null,filterSelectionPriority:a={}})=>{e&&window.location.reload(),ce({filterData:t,activeFilter:o,filterSelectionPriority:a})},className:"",isContentLoading:G,sendFilterOpenStatus:e=>{o?e||setTimeout((()=>{window&&window.scrollTo(0,0)}),1):K(e)}}))))),i.createElement(f,null,!o&&q&&i.createElement(S,{heightDiff:Q},G&&i.createElement(E,null))),i.createElement(f,null,i.createElement($,{className:a("verso-plp-curated-wrapper")},i.createElement(w,{...W,isFirstProductListingContainer:F,hideAffiliateDisclaimer:A,affiliateDisclaimer:L}))),i.createElement(f,null,i.createElement(k,null,ne.pagination&&i.createElement(D,{...j,...ne.pagination,additionalParams:["status","type","color","brand"]}))))};F.propTypes={affiliateDisclaimer:g.string,container:g.object,hideAffiliateDisclaimer:g.bool,isFirstProductListingContainer:g.bool,isMobileView:g.bool,pimCollectionBundleLinks:g.array,shouldHideFilterComponent:g.bool},e.exports=F},3973:(e,t,o)=>{const{asConfiguredComponent:a}=o(36380),i=o(86977);e.exports=a(i,"VersoCommerceCollectionCurated")},2019:(e,t,o)=>{const{default:a,css:i,keyframes:r}=o(51117),{calculateSpacing:n,getColorToken:s,minMaxScreen:l,getTypographyStyles:d,getColorStyles:m}=o(79720),{BaseWrap:c,BaseText:u}=o(74327),{BREAKPOINTS:p}=o(85326),g=o(48655),h=o(4131),y=o(26895),{GridItem:b}=o(14134),f=r`
  0% {
    top: ${n(8)};
  }

  100% {
    top: ${n(20)};
  }
`,w=r`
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
`,C=a.div.withConfig({displayName:"PaginationModalWrapper"})`
  display: flex;
  justify-content: center;
  padding-top: ${n(8)};
`,$=a(c).withConfig({displayName:"VersoPlpCuratedWrapper"})``,k=a(c).withConfig({displayName:"FilterWrapper"})`
  ${e=>e&&`\n  && {\n    padding-right: ${n(2)};\n    padding-left: ${n(2)};\n  }\n  `}
  padding-right: ${n(4)};
  padding-left: ${n(4)};
  ${l(0,p.md)} {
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
    border-bottom: 1px solid ${s("colors.foundation.menu.dividers")};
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
              animation: ${w} 0.2s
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
    ${s("colors.background.black",{rgbOnly:!0})},
    0.4
  );
  padding-top: ${n(50)};
  width: 100%;
  height: ${({heightDiff:e})=>e?`calc( 100% + ${e}px )`:"100%"};
  text-align: center;
  ${({heightDiff:e})=>e?`height: calc(100% + ${e}px);`:"height: 100%;"}
`,_=a(y.Circle).withConfig({displayName:"LoaderWrapper"})`
  position: fixed;
  top: 50%;
  left: 46%;
`;B.defaultProps={as:"span",colorToken:"colors.interactive.base.black",typeToken:"typography.definitions.globalEditorial.tags"},e.exports={VersoCommerceCollectionCuratedWrapper:S,VersoPlpCuratedWrapper:$,PaginationModalWrapper:C,FilterRow:T,FilterWrapper:k,FilterComponentGrid:v,FilterTotalItemWrapper:B,BackdropWrapper:E,LoaderWrapper:_,FilterComponentWrapper:I,FilterHr:x}},37099:(e,t,o)=>{const a=o(5917);t.Z=(0,a.defineMessages)({Category:{id:"VersoCommerceCollectionCurated.FilterBy.Category",defaultMessage:"Type",description:"Text for diplaying filter type label Type"},Brand:{id:"VersoCommerceCollectionCurated.FilterBy.Brand",defaultMessage:"Designer",description:"Text for diplaying filter type label Brand"},Size:{id:"VersoCommerceCollectionCurated.FilterBy.Size",defaultMessage:"Size",description:"Text for diplaying filter type label Size"},StorefrontBundle:{id:"VersoCommerceCollectionCurated.FilterBy.StorefrontBundle",defaultMessage:"Category",description:"Text for diplaying filter type label StorefrontBundle"},Color:{id:"VersoCommerceCollectionCurated.FilterBy.Color",defaultMessage:"Color",description:"Text for diplaying filter type label Color"},Type:{id:"VersoCommerceCollectionCurated.FilterBy.Type",defaultMessage:"Type",description:"Text for diplaying filter type label Type"},Popular:{id:"VersoCommerceCollectionCurated.SortBy.Popular",defaultMessage:"Most Wanted",description:"Text for diplaying sort by option label Popular"},Featured:{id:"VersoCommerceCollectionCurated.SortBy.Featured",defaultMessage:"Featured",description:"Text for diplaying sort by option label Featured"},items:{id:"VersoCommerceCollectionCurated.Items",defaultMessage:"Items",description:"Suffix text to append to the total count"},"Most Recent":{id:"VersoCommerceCollectionCurated.SortBy.MostRecent",defaultMessage:"New Arrivals",description:"Text for diplaying sort by option label Most Recent"},"Lowest Price":{id:"VersoCommerceCollectionCurated.SortBy.LowestPrice",defaultMessage:"Lowest Price",description:"Text for diplaying sort by option label Lowest Price"},"Highest Price":{id:"VersoCommerceCollectionCurated.SortBy.HighestPrice",defaultMessage:"Highest Price",description:"Text for diplaying sort by option label Highest Price"}})},71837:(e,t,o)=>{const a=o(94184),i=o(67294),r=o(73955),n=o(45697),{useIntl:s}=o(5917),l=o(64721),{CarouselRow:d,FeaturesRow:m,CarouselViewAll:c}=o(43154),{trackComponent:u}=o(40199),p=o(59771).Z,g=o(7279),h=o(85650),y=o(44031),b=o(59215),f=o(47736),w=o(23982),S=o(78058),C=o(97171),$=o(2863),k=o(80272),v=o(61308),T=o(68017),x=o(86667),I=o(75324),{venueTypes:B}=o(46796),{trackNavigationEvent:E}=o(68612),{componentTracking:_}=o(28601),D={};D[1]=$,D[3]=T,D[4]=w,D[5]=f,D[6]=v,D[7]=k,D[8]=b,D[9]=S,D[12]=C;const H={};H[2]=x.TwoColumns,H[4]=x.FourColumns,H[6]=x.FourColumns,H[8]=x.FourColumns;const N={Carousel:h,CollageOne:$,CollageThree:T,CollageFour:w,CollageFive:f,CollageFiveRowsWithDekAndItemsBelow:f.RowsWithDekAndItemsBelow,CollageSix:v,CollageSeven:k,CollageEight:b,CollageNine:S,CollageTweleve:C,GridTwoColumns:x.TwoColumns,GridTwoColumnsWithAd:x.TwoColumnsWithAdSection,GridThreeColumns:x.ThreeColumns,GridFourColumns:x.FourColumns,SummaryCollectionRow:I},P=({backgroundColor:e,carouselControlTheme:t,carouselContentAlign:o,carouselSummaryItemVariation:n,carouselItemProps:b,contentTypesForViewAll:f,container:w,controlButtonIcon:S,enableComponentsWithBackgroundColor:C,hasBorderOnMobileAndTabletOnly:$,hasBottomBorderOnLargeScreen:k,hasBottomBorderLargeMargin:v,hasCarouselButtonIncreasedMarginBottom:T,hasCarouselDekMarginBottom:I,hasCarouselTopMargin:P,hasCarouselSectionTitle:M,hasControls:F,hasCustomSlider:L,shouldUseCustomMargin:A,hasCustomTypeToken:R,hasDividerAboveCarouselSectionTitle:V,hasDividerBelowCarouselSectionTitle:W,hasDecreasedSectionTitleMargin:O,hasFullBleedChevrons:j,hasFullBleedCarouselWithPaddingWrapperOnMobile:U,hasHeaderBorderTop:G,hasImageCenteredButton:z,hasIncreasedFooterMargin:q,hasIncreasedPaddingTop:K,hasIncreasedVerticalPadding:J,hasIncreasedVerticalPaddingTop:Z,hasMarginOnDesktop:Q,hasMinimalVerticalSpacing:Y=!1,hasMobileControls:X,hasModerateSpacing:ee,hasNoCarouselBottomSpacing:te,hasNoHorizontalScrollCarousel:oe,hasNormalCaseStrapline:ae,hasNoTopBottomMarginOnMobile:ie,hasReducedBottomMargin:re,hasReducedMargin:ne,hasThinBorder:se,hasUnderlineHed:le,hideDangerousDek:de,hideDesktopPagination:me,hideHeaderBorder:ce,hideRubricItemSummary:ue,hideStrapline:pe,isCarouselFullBleed:ge,isCarouselFullBleedRight:he,isCarouselBodyFullBleedRight:ye,isDestinationBundle:be,lowestHierarchy:fe,paginationStyle:we,shouldHideBylines:Se,shouldHideCarouselBylines:Ce,shouldDisableCarouselTitleLetterSpacing:$e,shouldOverrideTypeToken:ke,shouldPreferCollectionGrid:ve,shouldShowCarouselItemsViewed:Te,shouldTreatTabletLikeMobile:xe,shouldUseAdInCollectionGrid:Ie,shouldUseMediumBreakpoint:Be,summaryCollageVariation:Ee,summaryItemVariation:_e})=>{i.useEffect((()=>{u("VersoFeatures")}),[]);const{formatMessage:De}=s(),He=w&&w.layout,Ne=(({items:e=[]},t,o,a,i)=>{if(a&&N[a])return N[a];const r=e.length;return o&&0!==r&&r%3==0?x.ThreeColumnsWithAdSection:t?H[r]||D[r]||r&&D[9]||null:D[r]?.[i]||D[r]||H[r]||r&&D[9]||null})(w,ve,Ie,He,Ee),[Pe]=i.useState((()=>Ne&&Ne.CarouselItem?parseInt(r(),10):0));if(!Ne)return null;const{curatedSearchHed:Me="",shouldHideVideoDek:Fe,dangerousDek:Le,dangerousHed:Ae,items:Re,shouldEnableBundleComponentAnalytics:Ve,viewAllButton:We}=w,Oe=y[n],je=M?"":Ae,Ue=Re.some((e=>e.offers)),Ge=e=>l(f,e.contentType);if(Ne&&Ne.CarouselItem)return i.createElement(d,{backgroundColor:e,className:a("product__carousel",{"product__carousel--has-increased-padding":e,"product__carousel--has-moderate-padding":ee,"product__carousel--has-full-bleed":ge,"product__carousel--has-full-bleed-right":he,"product__carousel--body-has-full-bleed-right":ye}),hasOffersLink:Ue,hasCarouselTopMargin:P,shouldOverrideTypeToken:ke,hasFullBleedCarouselWithPaddingWrapperOnMobile:U,hasMarginOnDesktop:Q,shouldDisableCarouselTitleLetterSpacing:$e},i.createElement(h,{pos:Pe,contentAlign:o,controlPosition:"center",controlPlacement:"space-between",controlButtonIcon:S,className:a({"carousel--has-moderate-spacing":ee||te}),dangerousHed:Ae,hasCarouselTopMargin:P,hasCarouselDekMarginBottom:I,hasCustomTypeToken:R,hasDecreasedSectionTitleMargin:O,hasHeaderBorderTop:G,hasIncreasedFooterMargin:q,hasModerateSpacing:ee,hasNoHorizontalScrollCarousel:oe,hasPagination:!0,paginationStyle:we,hideHeaderBorder:ce,hasCarouselSectionTitle:M,hasDividerAboveCarouselSectionTitle:V,hasDividerBelowCarouselSectionTitle:W,hasControls:F,hasMobileControls:X,hasImageCenteredButton:z,hasCustomSlider:L,strapline:Le,title:je,hideDesktopPagination:me,hideStrapline:pe,hasThinBorder:se,hasNormalCaseStrapline:ae,shouldShowCarouselItemsViewed:Te,hasFullBleedChevrons:j,carouselControlTheme:t},Re.map(((e,t)=>{const o=_.addDataSectionTitleAttribute(Ve,Ae,t);return i.createElement(h.CarouselItem,{...b,key:`product-bundle-${t}`,carouselTitle:w.dangerousHed,carouselItemIndex:t,carouselItemName:e.dangerousHed,pos:Pe},i.createElement(Oe,{...e,analyticsDataAttribute:o,hasBorder:!1,hasBorderOnMobileAndTabletOnly:!1,hasRule:!0,hasUnderlineHed:le,clickHandlerHed:()=>((e,t,o,a,i)=>{E({type:"click",label:e,subject:"carousel",items:[{content_title:a.dangerousHed.replace(/<[^>]*>/g,""),content_type:a.contentType,content_url:window&&window.location.origin+a.url,content_id:a.id}],placement:"mid-content",index:o-1,total_index:i}),window.dataLayer&&window.dataLayer.push({event:"carousel-click","carousel-name":e,"carousel-position":t,"carousel-click-position":o,"carousel-click-text":a.dangerousHed})})(w.dangerousHed,Pe,t+1,e,Re.length),hedTag:"h3",hideRubricItemSummary:(!be||!B.includes(e.contentType))&&ue,isLazy:t>4,shouldHideBylines:Ce,shouldHideDangerousDek:de,shouldHideIcon:!1,shouldHideMetadataSecondary:!1,shouldAppendReadMoreLinkForDek:Ge(e)}))}))),We&&We.shouldShowViewAllButton&&i.createElement(c,{hasCarouselButtonIncreasedMarginBottom:T},i.createElement(g,{href:We.viewAllSlug||"/",target:"_self",inputKind:"link",key:"carousel-footer-view-all-button",dataAttrs:{"data-test-id":"carousel-footer-view-all-button"},label:`${De(p.viewAllButton)} ${fe} ${We.viewAllContentType}`})));const ze=C.length>0&&C.includes(He)?e:null,qe=C.length>0&&C.includes(He);return i.createElement(m,{className:a("verso-features",{"verso-features--has-increased-padding":J,"verso-features--has-increased-padding-top":K}),hasMinimalVerticalSpacing:Y,hasReducedBottomMargin:re,hasReducedMargin:ne,hasIncreasedVerticalPaddingTop:Z,hasNoTopBottomMarginOnMobile:ie,backgroundColor:ze,shouldUseCustomMargin:A},i.createElement(Ne,{...w,hideRubricItemSummary:ue,recircRiver:(Ke=Me,Ke.replace(/<[^>]*>/g,"")),shouldHideBylines:Se,summaryItemVariation:_e,hasBottomBorderOnLargeScreen:k,hasBottomBorderLargeMargin:v,hasBorderOnMobileAndTabletOnly:$,shouldTreatTabletLikeMobile:xe,shouldUseMediumBreakpoint:Be,shouldHideVideoDek:Fe,isInverted:qe}));var Ke};P.defaultProps={backgroundColor:null,carouselControlTheme:"",carouselItemProps:{width:{sm:"85%",lg:"40%",xl:"28%",xxl:"28%"},spacing:{sm:"9px",md:"12px",lg:"16px",xl:"16px",xxl:"20px"}},carouselSummaryItemVariation:"TextBelowLeft",controlButtonIcon:"ChevronIcon",enableComponentsWithBackgroundColor:[],hasCarouselButtonIncreasedMarginBottom:!1,hasControls:!0,hasCustomSlider:!0,hasCustomTypeToken:!1,hasDecreasedSectionTitleMargin:!1,hasDividerAboveCarouselSectionTitle:!0,hasDividerBelowCarouselSectionTitle:!0,hasFullBleedCarouselWithPaddingWrapperOnMobile:!1,hasFullBleedChevrons:!1,hasHeaderBorderTop:!1,hasImageCenteredButton:!0,hasIncreasedFooterMargin:!1,hasIncreasedPaddingTop:!1,hasIncreasedVerticalPadding:!1,hasIncreasedVerticalPaddingTop:!1,hasMarginOnDesktop:!1,hasMobileControls:!0,hasModerateSpacing:!1,hasNoCarouselBottomSpacing:!1,hasNoHorizontalScrollCarousel:!1,hasNoTopBottomMarginOnMobile:!1,hasNormalCaseStrapline:!1,hasThinBorder:!1,hasUnderlineHed:!0,hideDangerousDek:!1,hideDesktopPagination:!1,hideHeaderBorder:!0,isCarouselBodyFullBleedRight:!1,isCarouselFullBleed:!1,isCarouselFullBleedRight:!1,shouldHideCarouselBylines:!0,shouldOverrideTypeToken:!1,shouldShowCarouselItemsViewed:!1},P.propTypes={backgroundColor:n.oneOf([null,"light","dark","brand","black","white"]),carouselContentAlign:n.oneOf(["left","center"]),carouselControlTheme:n.string,carouselItemProps:n.object,carouselSummaryItemVariation:n.string,container:n.object,contentTypesForViewAll:n.array,controlButtonIcon:n.oneOf(["ChevronIcon","ArrowIcon"]),enableComponentsWithBackgroundColor:n.array,hasBorderOnMobileAndTabletOnly:n.bool,hasBottomBorderLargeMargin:n.bool,hasBottomBorderOnLargeScreen:n.bool,hasCarouselButtonIncreasedMarginBottom:n.bool,hasCarouselDekMarginBottom:n.bool,hasCarouselSectionTitle:n.bool,hasCarouselTopMargin:n.bool,hasControls:n.bool,hasCustomSlider:n.bool,hasCustomTypeToken:n.bool,hasDecreasedSectionTitleMargin:n.bool,hasDividerAboveCarouselSectionTitle:n.bool,hasDividerBelowCarouselSectionTitle:n.bool,hasFullBleedCarouselWithPaddingWrapperOnMobile:n.bool,hasFullBleedChevrons:n.bool,hasHeaderBorderTop:n.bool,hasImageCenteredButton:n.bool,hasIncreasedFooterMargin:n.bool,hasIncreasedPaddingTop:n.bool,hasIncreasedVerticalPadding:n.bool,hasIncreasedVerticalPaddingTop:n.bool,hasMarginOnDesktop:n.bool,hasMinimalVerticalSpacing:n.bool,hasMobileControls:n.bool,hasModerateSpacing:n.bool,hasNoCarouselBottomSpacing:n.bool,hasNoHorizontalScrollCarousel:n.bool,hasNormalCaseStrapline:n.bool,hasNoTopBottomMarginOnMobile:n.bool,hasReducedBottomMargin:n.bool,hasReducedMargin:n.bool,hasThinBorder:n.bool,hasUnderlineHed:n.bool,hideDangerousDek:n.bool,hideDesktopPagination:n.bool,hideHeaderBorder:n.bool,hideRubricItemSummary:n.bool,hideStrapline:n.bool,isCarouselBodyFullBleedRight:n.bool,isCarouselFullBleed:n.bool,isCarouselFullBleedRight:n.bool,isDestinationBundle:n.bool,lowestHierarchy:n.string,paginationStyle:n.oneOf(["bullet","slider"]),shouldDisableCarouselTitleLetterSpacing:n.bool,shouldHideBylines:n.bool,shouldHideCarouselBylines:n.bool,shouldOverrideTypeToken:n.bool,shouldPreferCollectionGrid:n.bool,shouldShowCarouselItemsViewed:n.bool,shouldTreatTabletLikeMobile:n.bool,shouldUseAdInCollectionGrid:n.bool,shouldUseCustomMargin:n.bool,shouldUseMediumBreakpoint:n.bool,summaryCollageVariation:n.string,summaryItemVariation:n.string,viewAllButton:n.shape({shouldShowViewAllButton:n.bool,viewAllContentType:n.string,viewAllSlug:n.string})},P.displayName="VersoFeatures",e.exports=P},611:(e,t,o)=>{const{asConfiguredComponent:a}=o(36380),i=o(71837);e.exports=a(i,"VersoFeatures")},59771:(e,t,o)=>{const a=o(5917);t.Z=(0,a.defineMessages)({viewAllButton:{id:"VersoFeatures.viewAllButton",defaultMessage:"View All",description:"Aria label text for verso feature view all button"}})},37637:(e,t,o)=>{const a=o(67294),i=o(45697),{useIntl:r}=o(5917),n=o(98288),s=o(32168),{componentTracking:l}=o(28601),{asConfiguredComponent:d}=o(36380),m=o(94077).Z,c=o(7279),{VersoIssueFeatureHed:u,VersoIssueFeatureDek:p,VersoIssueFeatureWrapper:g,VersoIssueFeatureSectionTitle:h,VersoIssueFeatureMain:y,VersoIssueFeatureDekContainer:b,VersoIssueFeatureTocWrap:f,VersoIssueFeatureToc:w,VersoIssueFeatureMagazineContainer:S,VersoIssueFeatureMagazineIssueDate:C,VersoIssueFeatureMagazineIssueName:$,VersoIssueFeatureMagazineIssueImage:k,VersoIssueFeatureMagazineLink:v,VersoIssueFeatureMagazineIssueCaption:T}=o(29697),{trackComponent:x}=o(40199),{getVariationNames:I}=o(95545),B=({btnStyle:e,buttonVariation:t,dangerousDek:o,dangerousHed:i,hideItemHed:d,hideSectionTitle:I,hideSourceDek:B,hideSourceHed:E,issueFeatureLabel:_,items:D,sectionTitleVariation:H="LineAboveLineBelowTextLeft",shouldEnableBundleComponentAnalytics:N,shouldEnableImageAccessibility:P,shouldUseButtonAsLink:M,shouldUseMagazineLinkFromBundleItem:F,shouldUseDescriptionPrimary:L,showImageCaption:A,trackingNamespace:R,variations:{contentAlign:V,isFullBleed:W,isDarkBackground:O,layoutPosition:j}})=>{a.useEffect((()=>{x("VersoIssueFeature")}),[]);const{formatMessage:U}=r(),G=D[0];if(!G)return null;const z=l.addDataSectionTitleAttribute(N,R?.toc),q=l.addDataSectionTitleAttribute(N,R?.issueCover),K=l.addDataSectionTitleAttribute(N,R?.inlineLinks),J=l.addDataSectionTitleAttribute(N,R?.inlineHedLinks),Z=F?G.url:"/magazine",Q=P?{tabIndex:-1,"aria-hidden":!0}:{},Y=s[H]||s,X=c[t],ee=_||U(m.issueFeatureLabel);return a.createElement(g,{dataTestId:"VersoIssueFeatureWrapper"},!I&&a.createElement(h,{as:Y,dangerousHed:i,hasDividerAbove:!0,hasDividerBelow:!0,hedTag:"h2",link:{html:o}}),a.createElement(y,{className:"verso-issue-feature__main",layoutPosition:j,isDarkBackground:O},a.createElement(b,{"data-testid":"VersoIssueFeatureDekContainer",contentAlign:V},!d&&a.createElement(u,{"data-testid":"VersoIssueFeatureHed",...J,dangerouslySetInnerHTML:{__html:G.dangerousHed}}),a.createElement(p,{"data-testid":"VersoIssueFeatureDek",...K,dangerouslySetInnerHTML:{__html:G.dangerousDek},shouldUseDescriptionPrimary:L}),a.createElement(f,{"data-testid":"VersoIssueFeatureTocWrap",...z,contentAlign:V},M?a.createElement(X,{"data-testid":"VersoIssueFeatureButtonComponent",btnStyle:e,label:ee,ariaLabel:ee,href:Z,inputKind:"link"}):a.createElement(w,{"data-testid":"VersoIssueFeatureToc",href:Z},ee))),a.createElement(S,{"data-testid":"VersoIssueFeatureMagazineContainer"},!E&&a.createElement(C,{className:"verso-issue-feature__magazine-issue-date","data-testid":"VersoIssueFeatureMagazineIssueDate",dangerouslySetInnerHTML:{__html:G.dangerousHed}}),!B&&G.source?.dek&&a.createElement($,{className:"verso-issue-feature__magazine-issue-name","data-testid":"VersoIssueFeatureMagazineIssueName"},G.source.dek),G.image&&a.createElement(k,{"data-testid":"VersoIssueFeatureMagazineIssueImage",...q,isFullBleed:W},a.createElement(v,{href:Z,"data-testid":"VersoIssueFeatureMagazineLink",...Q},a.createElement(n,{...G.image}))),A&&G?.image?.caption&&a.createElement(T,{"data-testid":"VersoIssueFeatureMagazineIssueCaption"},G.image.caption))))},E=I(c);B.propTypes={btnStyle:i.oneOf(["filled","outlined","text"]),buttonVariation:i.oneOf(E),dangerousDek:i.string,dangerousHed:i.string.isRequired,hideItemHed:i.bool,hideSectionTitle:i.bool,hideSourceDek:i.bool,hideSourceHed:i.bool,issueFeatureLabel:i.string,items:i.arrayOf(i.shape()).isRequired,sectionTitleVariation:i.string,shouldEnableBundleComponentAnalytics:i.bool,shouldEnableImageAccessibility:i.bool,shouldUseButtonAsLink:i.bool,shouldUseDescriptionPrimary:i.bool,shouldUseMagazineLinkFromBundleItem:i.bool,showImageCaption:i.bool,trackingNamespace:i.object,variations:i.shape({contentAlign:i.oneOf(["center","right","left"]),isDarkBackground:i.bool,isFullBleed:i.bool,layoutPosition:i.oneOf(["image-left","image-right"])})},B.defaultProps={btnStyle:"text",buttonVariation:"Primary",hideItemHed:!0,hideSectionTitle:!1,hideSourceDek:!1,hideSourceHed:!1,sectionTitleVariation:"LineAboveLineBelowTextLeft",shouldEnableImageAccessibility:!1,shouldUseButtonAsLink:!1,shouldUseDescriptionPrimary:!0,shouldUseMagazineLinkFromBundleItem:!1,showImageCaption:!0,variations:{contentAlign:"left",isDarkBackground:!1,isFullBleed:!1,layoutPosition:"image-right"}},B.displayName="VersoIssueFeature",e.exports=d(B,"VersoIssueFeature")},9039:(e,t,o)=>{e.exports=o(25463)},29697:(e,t,o)=>{const{default:a,css:i}=o(51117),{GridItem:r}=o(14134),n=o(48655),{BREAKPOINTS:s}=o(85326),{BaseLink:l,BaseText:d}=o(74327),{ResponsiveImageContainer:m}=o(7230),{calculateSpacing:c,getColorToken:u,minScreen:p,getTypographyStyles:g}=o(79720),h=a(d).withConfig({displayName:"VersoIssueFeatureDek"})`
  margin-top: 0;
  margin-bottom: ${c(6)};

  ${p(s.md)} {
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
  ${p(s.md)} {
    margin-top: ${c(2)};
  }
`;y.defaultProps={colorToken:"colors.discovery.lead.primary.hed",typeIdentity:"typography.definitions.discovery.hed-core-primary"};const b=a(n.WithMargins).withConfig({displayName:"VersoIssueFeatureWrapper"})`
  > ${r} {
    grid-column: 1/-1;
  }
`,f=a.span.withConfig({displayName:"VersoIssueFeatureSectionTitle"})``,w=i`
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

  ${p(s.md)} {
    > ${r}:first-child {
      order: ${({layoutPosition:e})=>"image-left"===e?2:1};
    }

    > ${r} + ${r} {
      order: ${({layoutPosition:e})=>"image-left"===e?1:2};
    }
  }

  ${({isDarkBackground:e})=>e&&w}
`,C=a.div.withConfig({displayName:"VersoIssueFeatureDekContainer"})`
  text-align: center;
  ${p(s.md)} {
    ${({contentAlign:e})=>`text-align: ${e};`}
  }
`,$=a.div.withConfig({displayName:"VersoIssueFeatureTocWrap"})`
  margin-bottom: ${c(6)};
  text-align: center;
  ${p(s.md)} {
    margin-bottom: 0;
    ${({contentAlign:e})=>`text-align: ${e};`}
  }
`,k=a(l).withConfig({displayName:"VersoIssueFeatureToc"})``;k.defaultProps={as:"a",colorSecondaryLinkToken:"colors.interactive.base.dark",colorStaticLinkToken:"colors.interactive.base.brand-primary",colorToken:"colors.interactive.base.brand-primary",typeToken:"typography.definitions.foundation.link-primary"};const v=a.div.withConfig({displayName:"VersoIssueFeatureMagazineContainer"})`
  padding-top: ${c(4)};
  text-align: center;
  ${p(s.md)} {
    padding-top: 0;
  }
`,T=a(d).withConfig({displayName:"VersoIssueFeatureMagazineIssueDate"})``;T.defaultProps={as:"div",bottomSpacing:.5,typeIdentity:"typography.definitions.globalEditorial.context-primary"};const x=a(d).withConfig({displayName:"VersoIssueFeatureMagazineIssueName"})``;x.defaultProps={colorToken:"colors.discovery.body.white.context-signature",typeIdentity:"typography.definitions.globalEditorial.context-primary"};const I=a.div.withConfig({displayName:"VersoIssueFeatureMagazineIssueImage"})`
  margin: auto;
  ${({isFullBleed:e})=>e?`\n       ${m} {\n          width: 100%;\n        }\n      `:`\n      max-width: 154px;\n      ${p(s.md)} {\n          max-width: 244px;\n      }\n      span {\n        box-shadow: 0 0 24px 0 rgba(45, 45, 45, 0.16);\n      }\n      padding: ${c(2)} 0;\n    `}
`,B=a(l).withConfig({displayName:"VersoIssueFeatureMagazineLink"})``,E=a(d).withConfig({displayName:"VersoIssueFeatureMagazineIssueCaption"})``;E.defaultProps={bottomSpacing:2,colorToken:"colors.interactive.base.dark",typeIdentity:"typography.definitions.globalEditorial.context-secondary"},e.exports={VersoIssueFeatureDek:h,VersoIssueFeatureHed:y,VersoIssueFeatureWrapper:b,VersoIssueFeatureSectionTitle:f,VersoIssueFeatureMain:S,VersoIssueFeatureDekContainer:C,VersoIssueFeatureTocWrap:$,VersoIssueFeatureToc:k,VersoIssueFeatureMagazineContainer:v,VersoIssueFeatureMagazineIssueDate:T,VersoIssueFeatureMagazineIssueName:x,VersoIssueFeatureMagazineIssueImage:I,VersoIssueFeatureMagazineLink:B,VersoIssueFeatureMagazineIssueCaption:E}},94077:(e,t,o)=>{const a=o(5917);t.Z=(0,a.defineMessages)({issueFeatureLabel:{id:"VersoIssueFeature.IssueFeatureLabel",defaultMessage:"Table of Contents »",description:"Label for magazine link"}})},25463:(e,t,o)=>{const{asVariation:a}=o(95545),i=o(37637);i.TextCenterImageLeftDark=a(i,"TextCenterImageLeftFullBleed",{contentAlign:"center",isDarkBackground:!0,layoutPosition:"image-left"},{}),i.TextCenterImageLeftFullBleed=a(i,"TextCenterImageLeftFullBleed",{contentAlign:"center",isFullBleed:!0,layoutPosition:"image-left"},{}),i.TextCenterImageLeftFullBleedDark=a(i,"TextCenterImageLeftFullBleedDark",{contentAlign:"center",isDarkBackground:!0,isFullBleed:!0,layoutPosition:"image-left"},{}),e.exports=i},68843:(e,t,o)=>{const a=o(67294),i=o(45697),r=o(73955),n=o(85650),s=o(24394),l=o(37732),{Disclaimer:d}=o(5626),{Title:m,VersoNativeProductCarouselWrapper:c}=o(95397),{trackComponent:u}=o(40199),p={width:{sm:"calc(45% - 12px)",lg:"calc(28% - 12px)"},spacing:{sm:"0px",lg:"12px"}},g=({dangerousHed:e,hasNoHorizontalScrollCarousel:t,hasMargin:o,isFirstProductListingContainer:i,hideAffiliateDisclaimer:g,affiliateDisclaimer:h,items:y=[]})=>{const[b]=a.useState(parseInt(r(),10));a.useEffect((()=>{u("VersoNativeProductCarousel")}),[]);const f=y.length>0&&!g&&i;return a.createElement(c,{hasMargin:o},e&&a.createElement(m,{dangerousHed:e}),a.createElement(d.TextCenterNoTopRule,{isEnabled:f,disclaimerHtml:h}),y.length&&a.createElement(n,{className:"product__carousel__bundle",controlPosition:"center",controlPlacement:"space-between",hasNoHorizontalScrollCarousel:t,hasPagination:!0,dangerousHed:e,pos:b,isUpcEnabled:y[0].isUpcEnabled},y.map(((t,o)=>{const i={...t,id:t.productId,offers:t.multipleOffers,layout:"ProductEmbed",index:o};return a.createElement(n.CarouselItem,{...p,key:`product-bundle-${o}`,carouselTitle:e,carouselItemIndex:o,carouselItemName:t.dangerousHed,pos:b},t.isUpcEnabled?a.createElement(l,{type:"embed",brand:t.productBrand,offers:t.multipleOffers,index:o,...t,className:"product__carousel__card",isLazy:!0,hedTag:"h3",data_item:i,hasImpressionTracking:!0,layout:"ContentCarousel"}):a.createElement(s,{index:o,...t,className:"product__carousel__card",isLazy:!0,hedTag:"h3",layout:"ContentCarousel"}))}))))};g.propTypes={affiliateDisclaimer:i.string,dangerousHed:i.string.isRequired,hasMargin:i.bool,hasNoHorizontalScrollCarousel:i.bool,hideAffiliateDisclaimer:i.bool,isFirstProductListingContainer:i.bool,items:i.array.isRequired},g.defaultProps={hasMargin:!1,hasNoHorizontalScrollCarousel:!0,hideAffiliateDisclaimer:!1,isFirstProductListingContainer:!1},g.displayName="VersoNativeProductCarousel",e.exports=g},93052:(e,t,o)=>{const{asConfiguredComponent:a}=o(36380),i=o(68843);e.exports=a(i,"VersoNativeProductCarousel")},95397:(e,t,o)=>{const a=o(51117).default,{calculateSpacing:i}=o(79720),{applyGridSpacing:r,cssVariablesGrid:n}=o(62470),s=a(o(32168).LineAboveLineBelowTextCenter).withConfig({displayName:"Title"})`
  margin-bottom: ${i(4)};
`,l=a.div.withConfig({displayName:"VersoNativeProductCarouselWrapper"})`
  ${n}
  ${({hasMargin:e})=>e&&r("padding")}
`;e.exports={Title:s,VersoNativeProductCarouselWrapper:l}},53041:(e,t,o)=>{const a=o(67294),i=o(45697),r=o(75338),n=o(38047),{Disclaimer:s}=o(5626),{VersoNativeProductTitle:l}=o(77915),{trackComponent:d}=o(40199),m=({dangerousHed:e,isSponsoredAffiliateLinksEnabled:t,items:o=[]})=>{a.useEffect((()=>{d("VersoNativeProduct")}),[]);const i=o.length>=3,m=o.length<=2;return a.createElement(a.Fragment,null,e&&a.createElement(l,{dangerousHed:e}),a.createElement(s.TextCenterNoTopRule,{isEnabled:t}),i&&a.createElement(r,{childTypes:["product"]},o.map(((e,t)=>a.createElement(n.ImageTop,{...e,key:`native-product-embed-top-${t}`})))),m&&a.createElement(r,{childTypes:["product"]},o.map(((e,t)=>a.createElement(n.ImageLeftWithButtonAndTextCentered,{...e,key:`native-product-embed-left-${t}`})))))};m.propTypes={dangerousHed:i.string.isRequired,isSponsoredAffiliateLinksEnabled:i.bool,items:i.array.isRequired},m.displayName="VersoNativeProduct",e.exports=m},12731:(e,t,o)=>{const{asConfiguredComponent:a}=o(36380),i=o(53041);e.exports=a(i,"VersoNativeProduct")},77915:(e,t,o)=>{const{default:a}=o(51117),{calculateSpacing:i}=o(79720),r=a(o(32168).LineAboveLineBelowTextCenter).withConfig({displayName:"VersoNativeProductTitle"})`
  margin-bottom: ${i(4)};
`;e.exports={VersoNativeProductTitle:r}},59155:(e,t,o)=>{const a=o(45697),i=o(67294),r=o(44682),n=o(50037),{VersoPlpCuratedWrapper:s}=o(41844),l=e=>{const{hed:t,dek:o,groups:a,gridConfig:l,hasAffiliateLinkDisabled:d,hasCarouselSliderPagination:m,templateLayout:c,isGrid:u,isSeriesNavigation:p,productVisualAsset:g,expertCardContent:h,productList:y=[],shouldAppendReadMoreLinkForDek:b,showShopNowButton:f,summaryItemVariation:w,isUpcEnabled:S,paginationStyle:C,shouldUseSmallHed:$,isPlpCurated:k,isContentCenter:v,shouldNavigateToNewTab:T,hasPadding:x,hasCustomSlider:I,hideDesktopPagination:B,hasBorder:E,affiliateDisclaimer:_,isFirstProductListingContainer:D,hideAffiliateDisclaimer:H,hideRubricLink:N}=e;return"VisualCarousel"===c?i.createElement(s,null,i.createElement(r,{hed:t,productList:y,productVisualAsset:g,expertCardContent:h,summaryItemVariation:w,shouldAppendReadMoreLinkForDek:b,showShopNowButton:f,isUpcEnabled:S,isContentCenter:v,isPlpCurated:k,shouldNavigateToNewTab:T,hideDesktopPagination:B,affiliateDisclaimer:_,isFirstProductListingContainer:D,hasAffiliateLinkDisabled:d,hideAffiliateDisclaimer:H,hideRubricLink:N})):i.createElement(s,null,i.createElement(n,{dangerousHed:t,dangerousDek:o,groups:a,gridConfig:l,isGrid:u,layout:c,hasCarouselSliderPagination:m,summaryItemVariation:w,shouldAppendReadMoreLinkForDek:b,showShopNowButton:f,isUpcEnabled:S,shouldUseSmallHed:$,isContentCenter:!p&&v,isPlpCurated:k,shouldNavigateToNewTab:T,paginationStyle:C,hasPadding:x,hasCustomSlider:I,hideDesktopPagination:B,hasBorder:E,isFirstProductListingContainer:D,affiliateDisclaimer:_,hasAffiliateLinkDisabled:d,isSeriesNavigation:p,hasBorderBottom:p,hideAffiliateDisclaimer:H,hideRubricLink:N}))};l.propTypes={affiliateDisclaimer:a.string,dek:a.string,expertCardContent:a.object,gridConfig:a.object,groups:a.array,hasAffiliateLinkDisabled:a.bool,hasBorder:a.bool,hasCarouselSliderPagination:a.bool,hasCustomSlider:a.bool,hasPadding:a.bool,hed:a.string,hideAffiliateDisclaimer:a.bool,hideDesktopPagination:a.bool,hideRubricLink:a.bool,isContentCenter:a.bool,isFirstProductListingContainer:a.bool,isGrid:a.bool,isPlpCurated:a.bool,isSeriesNavigation:a.bool,isUpcEnabled:a.bool,paginationStyle:a.string,productList:a.array,productVisualAsset:a.object,shouldAppendReadMoreLinkForDek:a.bool,shouldNavigateToNewTab:a.bool,shouldUseSmallHed:a.bool,showShopNowButton:a.bool,summaryItemVariation:a.string,templateLayout:a.string},e.exports=l},86320:(e,t,o)=>{const{asConfiguredComponent:a}=o(36380),i=o(59155);e.exports=a(i,"VersoPlpCurated")},41844:(e,t,o)=>{const{default:a}=o(51117),{calculateSpacing:i}=o(79720),r=a.div.withConfig({displayName:"VersoPlpCuratedWrapper"})`
  ${({hasPaddingTop:e})=>e&&`padding-top: ${i(4)}`}
`;e.exports={VersoPlpCuratedWrapper:r}},96437:(e,t,o)=>{const a=o(94184),i=o(45697),r=o(67294),{trackComponent:n}=o(40199),{encodeImageURI:s}=o(83355),{LinkBanner:l}=o(51837),d=o(73346),m=o(98288),c=o(32168),{VersoSummarySpotlightByline:u,VersoSummarySpotlightContainer:p,VersoSummarySpotlightContentDivider:g,VersoSummarySpotlightLeadItem:h,VersoSummarySpotlightLeadItemContainer:y,VersoSummarySpotlightLeadItemWrapper:b,VersoSummarySpotlightSecondaryItems:f,VersoSummarySpotlightSecondaryItemsWrapper:w,VersoSummarySpotlightSectionTitle:S,VersoSummarySpotlightWrapper:C}=o(88425),$=({image:e,className:t,contributor:o,dangerousDek:i,dangerousHed:m,rubric:$,secondaryItems:k,sectionHed:v,url:T})=>{r.useEffect((()=>{n("VersoSummarySpotlight")}),[]);const x={links:k,bannerType:"visual-link-banner"},I=e.segmentedSources?{sm:Object.values(e.segmentedSources.sm).pop(),lg:Object.values(e.segmentedSources.lg).pop()}:"",B={smUrl:s(I.sm.url),lgUrl:s(I.lg.url)};return r.createElement(C,{className:a("verso-summary-spotlight",t)},r.createElement(b,{imageSources:B},r.createElement(p,null,r.createElement(y,null,v&&r.createElement(S,null,r.createElement(c,{dangerousHed:v,hasDividerAbove:!0,hasDividerBelow:!1,textAlign:"left","data-testid":"section-title"})),r.createElement(h,null,r.createElement(d,{contentAlign:"left",dangerousHed:m,dangerousDek:i,rubric:$,shouldLeftAlignContent:!0,url:T,hasLeftMargin:!1,rubricVariation:"Item",shouldDisplayDangerousDekOverlay:!0}),o?.items&&r.createElement(u,{...o}))),r.createElement(g,null))),r.createElement(w,null,r.createElement(p,null,r.createElement(f,null,r.createElement(l,{linkBannerData:x})))))};$.propTypes={className:i.string,contributor:i.object,dangerousDek:i.string.isRequired,dangerousHed:i.string.isRequired,image:i.shape(m.propTypes).isRequired,rubric:i.object,secondaryItems:i.array,sectionHed:i.string,url:i.string.isRequired},$.displayName="VersoSummarySpotlight",e.exports=$},70787:(e,t,o)=>{const a=o(96437),{asConfiguredComponent:i}=o(36380);e.exports=i(a,"VersoSummarySpotlight")},88425:(e,t,o)=>{const{default:a}=o(51117),{BREAKPOINTS:i}=o(85326),r="1279px",{applyGridSpacing:n,cssVariablesGrid:s}=o(62470),{calculateSpacing:l,getColorStyles:d,getColorToken:m,getTypographyStyles:c,maxScreen:u,minScreen:p}=o(79720),{OverlaySummaryItemBylines:g,OverlaySummaryItemContent:h,OverlaySummaryItemDek:y,OverlaySummaryItemHed:b}=o(12365),f=o(20450),{BylineLink:w,BylinePreamble:S}=o(72369),C=o(3805),{GridItem:$}=o(14134),{SectionTitleHed:k,SectionTitleRoot:v}=o(80577),{RubricName:T}=o(7320),{LinkBannerWrapper:x}=o(50054),{ImageWrapper:I,LeftScrollButton:B,LinkBannerRubric:E,NavLink:_,NavList:D,NavListItem:H,NavListItemContent:N,NavListWrapper:P,RightScrollButton:M,VisualTextWrap:F}=o(62920),L=a.section.withConfig({displayName:"VersoSummarySpotlightWrapper"})``,A=a.div.withConfig({displayName:"VersoSummarySpotlightContainer"})`
  margin: 0 auto;
  max-width: calc(${i.xxl} - (2 * ${l(8)}));
`,R=a.div.withConfig({displayName:"VersoSummarySpotlightSecondaryItemsWrapper"})`
  background: ${m("colors.consumption.lead.inverted.background")};
  padding-bottom: ${l(5)};
  ${s()}
  ${n("padding")}
`,V=a.div.withConfig({displayName:"VersoSummarySpotlightLeadItemWrapper"})`
  position: relative;
  background-position: top;
  background-size: cover;
  padding: ${l(3)};

  ${p(i.md)} {
    padding-top: ${l(5)};
    padding-bottom: ${l(5)};
  }
  ${s()}
  ${n("padding")}

    && {
    ${p(i.sm)} {
      padding-top: ${l(2.5)};
      padding-bottom: ${l(5)};
      ${({imageSources:e})=>e.smUrl?`\n                    background-image: linear-gradient(180deg, rgba(0, 0, 0, 0) 0%, #000000 100%), url(${e.smUrl});\n                `:""}
      aspect-ratio: 9/16;
    }
    ${p(i.md)}, ${p(i.lg)}, ${p(i.xl)} {
      padding-top: ${l(5)};
      ${({imageSources:e})=>e.lgUrl?`\n                background-image: linear-gradient(180deg, rgba(0, 0, 0, 0) 0%, #000000 100%), url(${e.lgUrl});\n                `:""}
      aspect-ratio: 6/4;
    }
  }
`,W=a(C).withConfig({displayName:"VersoSummarySpotlightLeadItemContainer"})`
  ${$} {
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
        right: ${l(3)};
        bottom: ${l(10)};
        left: ${l(3)};
        grid-column: 1 / span 4;
      }
      ${p(i.md)} {
        display: grid;
        position: absolute;
        right: ${l(6)};
        bottom: ${l(10)};
        left: ${l(6)};
        grid-gap: inherit;
        grid-column: 1 / span 6;
        grid-template-columns: inherit;
      }
      ${p(i.xl)} {
        right: ${l(8)};
        left: ${l(8)};
      }
      ${p(i.xxl)} {
        right: ${l(20)};
        left: ${l(20)};
      }
    }
  }
`,O=a.span.withConfig({displayName:"VersoSummarySpotlightContentDivider"})`
  display: grid;
  grid-column: 1 /-1;
  margin-top: ${l(5)};
  border-bottom-width: 1px;
  border-bottom-style: solid;
  border-bottom-color: ${m("colors.discovery.body.black.divider")};

  ${p(i.sm)} {
    position: absolute;
    right: ${l(3)};
    bottom: ${l(5)};
    left: ${l(3)};
  }
  ${p(i.md)} {
    display: grid;
    position: absolute;
    right: ${l(6)};
    bottom: ${l(5)};
    left: ${l(6)};
    grid-gap: inherit;
    grid-template-columns: inherit;
  }
  ${p(i.xl)} {
    right: ${l(8)};
    left: ${l(8)};
  }
  ${p(i.xxl)} {
    right: ${l(20)};
    left: ${l(20)};
  }
`,j=a.div.withConfig({displayName:"VersoSummarySpotlightSectionTitle"})`
  grid-column: 1 / span 12;
  ${k} {
    color: ${m("colors.discovery.body.black.heading")};
  }
  ${v} {
    ${({theme:e})=>d(e,"border-color","colors.discovery.body.black.divider")}
  }
`,U=a.div.withConfig({displayName:"VersoSummarySpotlightLeadItem"})`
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
    margin-top: ${l(2)};
    margin-bottom: ${l(1)};
    ${p(i.sm)} {
      margin-bottom: ${l(.5)};
    }
  }
  ${g} {
    margin: 0;
  }
`,G=a(f).withConfig({displayName:"VersoSummarySpotlightByline"})`
  ${S},
  ${w} {
    ${c("typography.definitions.globalEditorial.accreditation-core")};
    color: ${m("colors.discovery.body.black.accreditation")};
  }
  margin-top: ${l(2)};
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
    margin-bottom: ${l(1)};
    ${c("typography.definitions.globalEditorial.context-primary")};
    color: ${m("colors.discovery.body.black.context-signature")};
  }

  && {
    ${_} {
      ${c("typography.definitions.discovery.hed-core-secondary")};
      text-overflow: none;
      color: ${m("colors.discovery.body.black.heading")};
    }
    ${D} {
      grid-template-columns: auto;
      grid-template-rows: auto;
      padding-right: 0;
      padding-left: 0;

      ${p(i.md)} {
        max-width: 100%;
        overflow-x: hidden;
      }
    }
    ${H} {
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

    ${N} {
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
        padding-bottom: ${l(1)};
      }
    }
    ${P} {
      height: auto;
      ${B}, ${M} {
        display: none;
      }
    }
    ${I} {
      margin-right: 0;
      width: ${l(12.5)};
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
`;e.exports={VersoSummarySpotlightByline:G,VersoSummarySpotlightContainer:A,VersoSummarySpotlightContentDivider:O,VersoSummarySpotlightLeadItem:U,VersoSummarySpotlightLeadItemContainer:W,VersoSummarySpotlightLeadItemWrapper:V,VersoSummarySpotlightSecondaryItems:z,VersoSummarySpotlightSecondaryItemsWrapper:R,VersoSummarySpotlightSectionTitle:j,VersoSummarySpotlightWrapper:L}},10945:(e,t,o)=>{const a=o(45697),i=o(67294),{DiscoveryPullQuoteContainer:r,DiscoveryPullQuoteRubric:n,DiscoveryPullQuoteHead:s,DiscoveryPullQuoteHeadDiv:l,DiscoveryPullQuoteHeadLink:d,DiscoveryPullQuoteDek:m,DiscoveryPullQuoteSource:c,DiscoveryPullQuoteSourceLink:u}=o(90213),{trackComponent:p}=o(40199),g=({className:e,dangerousDek:t,dangerousHed:o,rubric:a,source:g,url:h,hasUnderline:y})=>(i.useEffect((()=>{p("DiscoveryPullQuote")}),[]),i.createElement(r,{className:e},a&&i.createElement(n,{dangerouslySetInnerHTML:{__html:a}}),i.createElement(s,null,y?i.createElement(d,{href:h,dangerouslySetInnerHTML:{__html:o}}):i.createElement(l,{href:h,dangerouslySetInnerHTML:{__html:o}})),t&&i.createElement(m,{dangerouslySetInnerHTML:{__html:t}}),g&&i.createElement(c,null,i.createElement(u,{href:h,dangerouslySetInnerHTML:{__html:g}}))));g.propTypes={className:a.string,dangerousDek:a.string,dangerousHed:a.string.isRequired,hasUnderline:a.bool,rubric:a.string,source:a.string,url:a.string.isRequired},g.defaultProps={hasUnderline:!0},g.displayName="DiscoveryPullQuote",e.exports=g},86596:(e,t,o)=>{e.exports=o(10945)},90213:(e,t,o)=>{const a=o(51117).default,{BaseLink:i}=o(74327),{BREAKPOINTS:r}=o(85326),{calculateSpacing:n,getColorStyles:s,getTypographyStyles:l}=o(79720),d=a.div.withConfig({displayName:"DiscoveryPullQuoteContainer"})`
  ${({theme:e})=>s(e,"background-color","colors.discovery.body.white.background")};

  padding: ${n(6)} ${n(2)};

  @media (min-width: ${r.md}) {
    padding: ${n(7)} ${n(2)};
  }

  text-align: center;
`,m=a.div.withConfig({displayName:"DiscoveryPullQuoteRubric"})`
  ${({theme:e})=>l(e,"typography.definitions.globalEditorial.context-primary")};
  ${({theme:e})=>s(e,"color","colors.consumption.lead.standard.context-signature")};
`,c=a.div.withConfig({displayName:"DiscoveryPullQuoteHead"})`
  margin-top: ${n(2)};
`,u=a(i).withConfig({displayName:"DiscoveryPullQuoteHeadLink"})``;u.defaultProps={colorStaticLinkToken:"colors.consumption.body.standard.subhed",typeToken:"typography.definitions.consumptionEditorial.display-medium"};const p=a(i).withConfig({displayName:"DiscoveryPullQuoteHeadLink"})``;p.defaultProps={colorStaticLinkToken:"colors.consumption.body.standard.subhed",hasUnderline:!1,typeToken:"typography.definitions.consumptionEditorial.display-medium"};const g=a.div.withConfig({displayName:"DiscoveryPullQuoteDek"})`
  ${({theme:e})=>l(e,"typography.definitions.consumptionEditorial.description-feature")};
  ${({theme:e})=>s(e,"color","colors.consumption.body.standard.body")};
  margin-top: ${n(4)};
  @media (min-width: ${r.md}) {
    margin-top: ${n(5)};
  }
`,h=a.div.withConfig({displayName:"DiscoveryPullQuoteSource"})`
  margin-top: ${n(5)};
  @media (min-width: ${r.md}) {
    margin-top: ${n(6)};
  }
`,y=a(i).withConfig({displayName:"DiscoveryPullQuoteSourceLink"})``;y.defaultProps={colorStaticLinkToken:"colors.consumption.body.standard.subhed",typeToken:"typography.definitions.globalEditorial.context-title"},e.exports={DiscoveryPullQuoteContainer:d,DiscoveryPullQuoteRubric:m,DiscoveryPullQuoteHead:c,DiscoveryPullQuoteHeadDiv:p,DiscoveryPullQuoteHeadLink:u,DiscoveryPullQuoteDek:g,DiscoveryPullQuoteSource:h,DiscoveryPullQuoteSourceLink:y}},80640:(e,t,o)=>{e.exports=o(72874)},72874:(e,t,o)=>{const{asVariation:a}=o(95545),i=o(86128);i.MultipleSelect=a(i,"Multiple Select",{isMultiSelect:!0,isSearchable:!1}),i.MultipleSelectSearchable=a(i,"Multiple Select Searchable",{isMultiSelect:!0,isSearchable:!0}),i.MultipleSelectSearchableWithMenuControls=a(i,"Multiple Select Searchable with Menu Controls",{isMultiSelect:!0,isSearchable:!0},{hasMenuControls:!0}),i.Searchable=a(i,"Searchable",{isSearchable:!0}),i.Static=a(i,"Static",{isSearchable:!1}),e.exports=i},59526:(e,t,o)=>{const a=o(94184),i=o(45697),r=o(67294),{trackComponent:n}=o(40199),s=o(55399),{TabsButtonPrimary:l,TabsPanel:d,TabsWrapper:m,TabsContentWrapper:c}=o(10258);function u({buttonLabel:e,className:t,defaultTab:o,hasBorder:i,marquee:u,shouldHandleTabOnLoad:p,shouldUseRoleForLabelWrapper:g,shouldUseTabRoleForNavigation:h,showButton:y,tabContent:b,tabContentTextAlignment:f,tabLabelAlignment:w,tabLabels:S,tabLabelActiveClassName:C,tabLabelInactiveClassName:$,isPreventDefault:k}){r.useEffect((()=>{n("Tabs")}),[]);const[v,T]=r.useState(o),x=S&&S[o]?S[o]:"",[I,B]=r.useState(x.url);r.useEffect((()=>{if(p&&window.location.hash){const e=S.findIndex((e=>!!e.url&&e.url.substring(e.url.indexOf("#"))===window.location.hash));if(e>=0&&e<S.length){const t=S[e];T(e),B(t.url||"")}}}),[p,S]);const E=S.map(((e,t)=>({className:v===t?C:$,attributes:{tabIndex:0,role:"tab","aria-selected":v===t},parentAttributes:g?{role:"presentation"}:{},text:e.text,url:e&&e.url?e.url:"",onClick:o=>{k&&o.preventDefault(),T(t),B(e&&e.url?e.url:""),"function"==typeof e.onClick&&e.onClick()}}))),_=h?{}:{role:"tablist"};return r.createElement(m,{className:a("tabs-component",t),alignLeft:"left"===f,..._},u,r.createElement(s.Section,{attributes:{"aria-label":"Secondary",tabIndex:-1},links:E,hasBorder:i,justify:w,listAttributes:h?{role:"tablist"}:{}}),r.createElement(c,null,b.map(((e,t)=>t+1>S.length?(console.warn("Tabs: TabContent has more items than TabLabels, should be the same, Not building out extra tab content"),null):r.createElement(d,{isActive:v===t,key:t,role:"tabpanel",tabIndex:0},e))),I&&y&&r.createElement(l,{href:I,inputKind:"link",label:e})))}u.defaultProps={buttonLabel:"View All",defaultTab:0,hasBorder:!0,isPreventDefault:!0,shouldHandleTabOnLoad:!1,shouldUseRoleForLabelWrapper:!1,shouldUseTabRoleForNavigation:!1,showButton:!0,tabContentTextAlignment:"center",tabLabelActiveClassName:"tab-link tab-link--active",tabLabelAlignment:"center",tabLabelInactiveClassName:"tab-link"},u.propTypes={buttonLabel:i.string,className:i.string,defaultTab:i.number,hasBorder:i.bool,isPreventDefault:i.bool,marquee:i.element,shouldHandleTabOnLoad:i.bool,shouldUseRoleForLabelWrapper:i.bool,shouldUseTabRoleForNavigation:i.bool,showButton:i.bool,tabContent:i.array.isRequired,tabContentTextAlignment:i.oneOf(["center","left"]),tabLabelActiveClassName:i.string,tabLabelAlignment:i.oneOf(["center","left"]),tabLabelInactiveClassName:i.string,tabLabels:i.arrayOf(i.shape({onClick:i.function,text:i.oneOfType([i.string,i.object]),url:i.string})).isRequired},e.exports=u},44260:(e,t,o)=>{e.exports=o(59526)},96469:(e,t)=>{function o(e){const t=e.split("/");""===t[0]&&t.shift(),""===t[t.length-1]&&t.pop();const o=t[t.length-1];let a;return a=["article","gallery","series","membership"].includes(t[0])?`${t[0]}-${o}`:"special"===t[0]?`rich-${o}`:`post-${o}`,a}Object.defineProperty(t,"__esModule",{value:!0}),t.trackingProducts=void 0,t.trackingProducts=function(e){const t=[];for(let a=0;a<3;a++)e&&e[a]&&t.push(o(e[a].url));window.dataLayer&&window.location.href.search("/video")<0&&window.dataLayer.push({CriteoProductIDList:t})}},96236:function(e,t,o){var a=this&&this.__importDefault||function(e){return e&&e.__esModule?e:{default:e}};Object.defineProperty(t,"__esModule",{value:!0}),t.withCustomTheme=void 0;const i=a(o(45697)),r=o(67294),{ThemeProvider:n}=o(51117);t.withCustomTheme=function(e){const t=t=>{const{componentBI:o}=t,{displayName:a}=e;if(!o||!a)return r.createElement(e,{...t});const i=o[a]||null;return i?r.createElement(n,{"data-testid":"ComponentBIProvider",theme:i},r.createElement(e,{...t})):r.createElement(e,{...t})};return t.propTypes={componentBI:i.default.object},t}},36457:(e,t,o)=>{const a=o(96236);e.exports=a},99721:e=>{e.exports={default:({index:e})=>e,disable:()=>null,end:({length:e})=>e-1}},7086:(e,t,o)=>{const a=o(99721),i=o(30131),r=o(82596),n="default",s={index:0},l=()=>{};e.exports={getInterludePosition:(e,t,o)=>{const{strategy:{enabled:a,method:i=n,options:r=s}={}}=e,d=t[i]||l;return a&&d({length:o,...r})},galleryStrategies:a,recipeStrategies:i,reviewStrategies:r}},30131:e=>{e.exports={default:()=>"default",disable:()=>null,start:()=>"start"}},82596:e=>{e.exports={default:({index:e})=>e,disable:()=>null,end:({length:e})=>e-1}},39578:(e,t,o)=>{const a=o(94184),i=o(45697),r=o(67294),n=o(98288),s=o(81145),{CelebratedEntrypointButton:l,CelebratedEntrypointContent:d,CelebratedEntrypointColumn:m,CelebratedEntrypointRow:c,CelebratedEntrypointText:u,CelebratedEntrypointTitle:p,CelebratedEntrypointResponsiveAsset:g,CelebratedEntrypointSponsor:h,CelebratedEntrypointWrapper:y}=o(34945),b=o(3326),f=({alignContent:e,asset:t,borders:o,className:i,ctaButtonvariations:n,ctaCode:f,dangerousButtonText:w,dangerousText:S,dangerousTitle:C,hasDekDescriptionTextStyle:$,hasBackground:k,isFullBleed:v,hasDeemphasizedColorStyle:T,hasHedLowerCaseText:x,hasTextAlignLeft:I,hedTextStyle:B,href:E,isDiscovery:_,isLiveStory:D,liveIndicatorHeight:H,rubric:N,shouldDisplayRubric:P,shouldDisplaySponsorName:M,shouldEnableAnimation:F,shouldHighlightDekText:L,shouldUseCutomColorLiveIndicator:A,sponsorByline:R,sponsorName:V,variations:W})=>{if(!(t&&w&&C&&S))return null;const O={label:w,inputKind:"link",target:"_self",rel:"noopener noreferrer",href:f?`${E}${f}`:`${E}?itm_content=homepage&itm_campaign=${C.toLowerCase().replace(/\s+/g,"-")}-homepage-module`,variations:{typeStyle:n}},j=L?S.replace("<strong>",'<strong style="color: white; font-weight: 500;">'):S;return r.createElement(y,{className:a("celebrated-entrypoint",i),isFullBleed:v},r.createElement(c,{isFullBleed:v,alignContent:e,borders:o,color:W.color},r.createElement(m,{color:W.color},r.createElement(g,{...t})),r.createElement(m,{color:W.color,className:"celebrated-entrypoint-column",shouldReducePadding:!0},r.createElement(d,{hasTextAlignLeft:I},D?r.createElement(b,{hasBackground:k,isDiscovery:_,shouldEnableAnimation:F,liveIndicatorHeight:H,shouldUseCutomColorLiveIndicator:A}):P&&N?["dark","black"].includes(W.color)?r.createElement(s.Inverted,{name:N}):r.createElement(s,{name:N}):null,r.createElement(p,{dangerouslySetInnerHTML:{__html:C},color:W.color,hedTextStyle:B,isLiveStory:D,hasHedLowerCaseText:x}),r.createElement(u,{dangerouslySetInnerHTML:{__html:j},color:W.color,hasDekDescriptionTextStyle:$,hasDeemphasizedColorStyle:T}),O.label?r.createElement(l,{...O}):null,M&&R&&V?r.createElement(h,{color:W.color},`${R}  ${V}`):null))))};f.propTypes={alignContent:i.oneOf(["right","left"]),asset:i.shape(n.propTypes).isRequired,borders:i.oneOf(["on","off","bottom-only","top-only"]),className:i.string,ctaButtonvariations:i.oneOf(["primary","secondary","utility","utility-inverted","utility-pair-inverted","inverted-text","utility-pair-secondary"]),ctaCode:i.string,dangerousButtonText:i.string.isRequired,dangerousText:i.string.isRequired,dangerousTitle:i.string.isRequired,hasBackground:i.bool,hasDeemphasizedColorStyle:i.bool,hasDekDescriptionTextStyle:i.bool,hasHedLowerCaseText:i.bool,hasTextAlignLeft:i.bool,hedTextStyle:i.oneOf(["hedStyle","subHedStyle"]),href:i.string.isRequired,isDiscovery:i.bool,isFullBleed:i.bool,isLiveStory:i.bool,liveIndicatorHeight:i.string,rubric:i.string,shouldDisplayRubric:i.bool,shouldDisplaySponsorName:i.bool,shouldEnableAnimation:i.bool,shouldHighlightDekText:i.bool,shouldUseCutomColorLiveIndicator:i.bool,sponsorByline:i.string,sponsorName:i.string,variations:i.shape({color:i.oneOf(["black","brand","dark","light","white"])})},f.defaultProps={alignContent:"right",borders:"off",ctaButtonvariations:"primary",hasDeemphasizedColorStyle:!1,hasDekDescriptionTextStyle:!1,hasHedLowerCaseText:!0,hasTextAlignLeft:!1,hedTextStyle:"hedStyle",isFullBleed:!1,isLiveStory:!1,shouldDisplayRubric:!0,shouldDisplaySponsorName:!1,shouldHighlightDekText:!1,sponsorByline:"Sponsored By",variations:{color:"black"}},f.displayName="CelebratedEntryPoint",e.exports=f},81132:(e,t,o)=>{const{asConfiguredComponent:a}=o(36380);e.exports=a(o(63603),"CelebratedEntryPoint")},34945:(e,t,o)=>{const{default:a}=o(51117),{BaseText:i}=o(74327),{calculateSpacing:r,getColorStyles:n,getTypographyStyles:s}=o(79720),{BREAKPOINTS:l}=o(85326),{applyGridSpacing:d,cssVariablesGrid:m}=o(62470),c=o(38915),u=o(98288),p=(e,t)=>`colors.discovery.body.${e}.${t}`,g=a.div.withConfig({displayName:"CelebratedEntrypointWrapper"})`
  ${({isFullBleed:e})=>e?"\n      --grid-margin: 0;\n      max-width: fix-content;\n    ":`\n      ${m()}\n      ${d("padding")}\n    \n      margin: 0 auto;\n      width: 100%;\n      max-width: ${l.xxl};\n     \n    `}
`,h=a.div.withConfig({displayName:"CelebratedEntrypointRow"})`
  display: flex;
  flex-direction: ${({alignContent:e})=>"right"===e?"row":"row-reverse"};
  padding-top: ${r(2.5,"px")};
  padding-bottom: ${r(2.5,"px")};
  width: 100%;
  height: 100%;

  ${({isFullBleed:e})=>e?`\n        margin-bottom: ${r(5,"px")};\n        margin-top: ${r(5,"px")};\n        @media (max-width: ${l.md}) {\n            margin-bottom: ${r(2.5,"px")};\n            margin-top: ${r(2.5,"px")};\n        }\n    `:`\n        margin-bottom: ${r(0,"px")};\n        margin-top: ${r(0,"px")};\n    `}

  ${({theme:e,borders:t,color:o})=>t?`\n        border-bottom: ${"on"===t||"bottom-only"===t?"1px solid":""}; \n        border-top: ${"on"===t||"top-only"===t?"1px solid":""};\n        ${n(e,"border-color",p(o,"border"))} \n    `:""}

    &::after {
    display: table;
    clear: both;
    content: '';
  }

  @media only screen and (max-width: ${l.lg}) {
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
    @media (max-width: ${l.md}) {
      padding-top: ${r(5,"px")};
      padding-bottom: ${r(5,"px")};
      width: 100%;
      height: 100%;
    }
  }

  &&.celebrated-entrypoint-column {
    @media (max-width: ${l.md}) {
      ${({shouldReducePadding:e})=>e&&`\n          padding: ${r(2.5,"px")};`}
    }
  }

  @media only screen and (max-width: ${l.lg}) {
    width: 100%;
    height: 100%;
  }

  ${({theme:e,color:t})=>t?`\n        ${n(e,"background-color",p(t,"background"))} \n    `:""}
`,b=a.div.withConfig({displayName:"CelebratedEntrypointContent"})`
  ${({hasTextAlignLeft:e})=>e?"\n       text-align: left; \n      ":"text-align: center;"}
  && {
    @media (max-width: ${l.md}) {
      text-align: center;
    }
  }
`,f=a(i).withConfig({displayName:"CelebratedEntrypointText"})`
  margin-top: ${r(1,"px")};
  margin-bottom: ${r(3,"px")};
  ${({color:e,theme:t})=>e?`\n        ${s(t,"typography.definitions.discovery.description-core")}\n        ${n(t,"color",p(e,"description"))};\n    `:""}
  && {
    ${({hasDekDescriptionTextStyle:e,theme:t})=>e&&`\n        ${s(t,"typography.definitions.consumptionEditorial.description-core")}\n    `}

    ${({hasDeemphasizedColorStyle:e,theme:t})=>e&&`\n        ${n(t,"color","colors.consumption.body.inverted.body-deemphasized")}\n    `}
  }
`,w=a(i).withConfig({displayName:"CelebratedEntrypointTitle"})`
  margin-top: ${({isLiveStory:e})=>r(e?3:2,"px")};
  margin-bottom: ${r(0,"px")};
  ${({color:e,theme:t})=>e?`\n        ${n(t,"color",p(e,"heading"))};\n    `:""}

  ${({hedTextStyle:e,theme:t})=>"hedStyle"===e?`\n        ${s(t,"typography.definitions.discovery.hed-core-primary")}\n    `:`\n        ${s(t,"typography.definitions.discovery.subhed-section-primary")}\n    `}
    && {
    ${({hasHedLowerCaseText:e})=>!e&&"text-transform: uppercase;"}
  }
`,S=a(c).withConfig({displayName:"CelebratedEntrypointButton"})`
  margin-bottom: ${r(3,"px")};
`,C=a.div.withConfig({displayName:"CelebratedEntrypointSponsor"})`
  ${({color:e,theme:t})=>e?`\n        ${s(t,"typography.definitions.globalEditorial.syndication")};\n        ${n(t,"color",p(e,"syndication"))};\n    `:""}
`,$=a(u).withConfig({displayName:"CelebratedEntrypointResponsiveAsset"})`
  max-width: 100%;
  height: auto;
  object-fit: cover;
`;e.exports={CelebratedEntrypointWrapper:g,CelebratedEntrypointContent:b,CelebratedEntrypointColumn:y,CelebratedEntrypointRow:h,CelebratedEntrypointText:f,CelebratedEntrypointTitle:w,CelebratedEntrypointResponsiveAsset:$,CelebratedEntrypointSponsor:C,CelebratedEntrypointButton:S}},63603:(e,t,o)=>{const{asVariation:a}=o(95545),i=o(39578);i.Default=a(i,"Black",{color:"black"}),i.Brand=a(i,"Brand",{color:"brand"}),i.Dark=a(i,"Dark",{color:"dark"}),i.Light=a(i,"Light",{color:"light"}),i.White=a(i,"White",{color:"white"}),e.exports=i},58442:(e,t,o)=>{const a=o(45697),i=o(67294),{trackComponent:r}=o(40199),{CollageVideoItemInlineVideoItem:n,CollageVideoItemResponsiveAsset:s,CollageVideoItemWrapper:l,CollageVideoItemRubric:d,CollageVideoItemHed:m,CollageVideoItemHeadingLink:c}=o(89997),u=({analyticsDataAttribute:e,className:t,hasNoUnderline:o,hedTag:a,isFeatured:u,item:p={},nonFeaturedItemConfig:g,scriptUrl:h,shouldAutoplay:y,isDenseSummaryCollageThree:b})=>{if(i.useEffect((()=>{r("CollageVideoItem")}),[]),!h)return null;const{dangerousHed:f}=p,w=i.createElement(m,{dangerouslySetInnerHTML:{__html:f},as:a}),S=u?i.createElement(s,{...p,shouldAutoplay:y,scriptUrl:h,hasNoUnderline:o}):i.createElement(n,{...p,scriptUrl:h,...g,hedTag:a,isDenseSummaryCollageThree:b,hasNoUnderline:o});return i.createElement(l,{className:t,...e,isDenseSummaryCollageThree:b},S,b&&u&&i.createElement(d,{name:p.rubric.name}),b&&u&&i.createElement(c,{href:p.url},w))};u.propTypes={analyticsDataAttribute:a.object,className:a.string,hasNoUnderline:a.bool,hedTag:a.string,isDenseSummaryCollageThree:a.bool,isFeatured:a.bool,item:a.object.isRequired,nonFeaturedItemConfig:a.shape({playIconStyle:a.oneOf(["dark","white","cne"]),shouldHideIcon:a.bool,shouldPlayInline:a.bool}),scriptUrl:a.string.isRequired,shouldAutoplay:a.bool},u.defaultProps={analyticsDataAttribute:{},hasNoUnderline:!1,hedTag:"h2",isFeatured:!1,nonFeaturedItemConfig:{shouldHideIcon:!1,shouldPlayInline:!1},shouldAutoplay:!1},u.displayName="CollageVideoItem",e.exports=u},56662:(e,t,o)=>{const{asConfiguredComponent:a}=o(36380),i=o(58442);e.exports=a(i,"CollageVideoItem")},89997:(e,t,o)=>{const a=o(51117).default,{BaseLink:i,BaseText:r}=o(74327),{BREAKPOINTS:n}=o(85326),{calculateSpacing:s,getTypographyStyles:l,getColorStyles:d}=o(79720),m=o(98288),c=o(87664),{InlineVideoItemHeadingLink:u}=o(75430),{GridItem:p}=o(14134),g=o(36895),{SummaryCollageThreeItemWrapper:h}=o(219),y=a(m).withConfig({displayName:"CollageVideoItemResponsiveAsset"})`
  ${u} {
    ${({hasNoUnderline:e})=>e&&"\n  &:link {\n    text-decoration: none;\n  }\n  &:hover {\n    text-decoration: underline;\n  }\n  "}
  }

  @media (max-width: ${n.lg}) {
    margin-bottom: ${s(2)};
  }
`,b=a(g).withConfig({displayName:"CollageVideoItemRubric"})`
  display: block;
  margin-top: ${s(2)};
  margin-bottom: ${s(1)};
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
    ${({theme:e,isDenseSummaryCollageThree:t})=>l(e,t?"typography.definitions.discovery.hed-core-primary":"typography.definitions.discovery.hed-bulletin-primary")};
    @media (max-width: ${n.lg}) {
      margin-bottom: ${s(2)};
    }
    @media (min-width: ${n.lg}) {
    }
  }
`,w=a(r).withConfig({displayName:"CollageVideoItemHed"})`
  ${l("typography.definitions.discovery.hed-core-primary")}
  ${({theme:e})=>d(e,"color","colors.discovery.body.white.heading")};
  @media (min-width: ${n.md}) {
    margin-bottom: ${s(3)};
  }
`;w.defaultProps={bottomSpacing:2,topSpacing:0};const S=a(i).withConfig({displayName:"CollageVideoItemHeadingLink"})``;S.defaultProps={colorStaticLinkToken:"colors.discovery.body.white.heading",getLinkStyles:"global"};const C=a("div").withConfig({displayName:"CollageVideoItemWrapper"})`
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
  ${w} {
    @media (min-width: ${n.lg}) {
      display: none;
    }
    @media (max-width: ${n.md}) {
      display: block;
    }
  }
`;e.exports={CollageVideoItemInlineVideoItem:f,CollageVideoItemResponsiveAsset:y,CollageVideoItemWrapper:C,CollageVideoItemRubric:b,CollageVideoItemHed:w,CollageVideoItemHeadingLink:S}},53287:(e,t,o)=>{const a=o(94184),i=o(45697),r=o(67294),{useIntl:n}=o(5917),s=o(88891).Z,l=o(86425),d=o(81411),m=o(44260),{trackComponent:c}=o(40199),{EventsListWrapper:u,EventsListContainer:p,EventsListItem:g,EventsListItems:h,EventsListMonth:y,EventsListTitle:b}=o(90323),f=({className:e,events:t,links:o,marquee:i,shouldUseTabs:f,title:w,variations:S,variationName:C})=>{r.useEffect((()=>{c("EventsList",C)}),[C]);let $={};const{formatMessage:k}=n(),v=t.map(((e,t)=>(S.sortByMonth&&($=function(e){return e.sort(((e,t)=>new Date(e.startDate)-new Date(t.startDate))).reduce(((e,t)=>{const o=t.startDate?new Date(t.startDate).toLocaleString("en-US",{month:"long"}):"";return e[o]?e[o].push(t):e[o]=[t],e}),{})}(e)),r.createElement(p,{key:t},S.sortByMonth&&e.length>0?r.createElement(r.Fragment,null,Object.keys($).map(((e,t)=>r.createElement(y,{key:t,className:"events-list__month"},r.createElement(b,null,e),r.createElement(h,null,r.createElement(g,{key:t},$[e].map(((e,t)=>r.createElement(l,{...e,key:t,showVenue:!0}))))))))):r.createElement(r.Fragment,null,r.createElement(b,null,w||k(s.title)),e.length>0&&r.createElement(h,null,e.map(((e,t)=>r.createElement(g,{key:t},r.createElement(l,{...e,showVenue:!0})))))))))),T=i&&i.items?r.createElement(d,{...i,heading:""}):null,x=f?r.createElement(m,{marquee:T,showButton:!1,tabContent:v,tabLabels:o}):r.createElement(r.Fragment,null,v);return r.createElement(u,{className:a("events-list",e),isSortByMonth:S.sortByMonth},x)};f.propTypes={className:i.string,events:i.arrayOf(i.arrayOf(i.object)).isRequired,links:i.arrayOf(i.object),marquee:i.object,shouldUseTabs:i.bool,title:i.string,variationName:i.string,variations:i.shape({sortByMonth:i.bool.isRequired})},f.defaultProps={shouldUseTabs:!1,variations:{sortByMonth:!1}},e.exports=f},74637:(e,t,o)=>{e.exports=o(23257)},88891:(e,t,o)=>{const a=o(5917);t.Z=(0,a.defineMessages)({title:{id:"EventsList.Title",defaultMessage:"Featured Events",description:"EventsList component title"}})},23257:(e,t,o)=>{const{asVariation:a}=o(95545),i=o(53287);i.SortByMonth=a(i,"SortByMonth",{sortByMonth:!0}),e.exports=i},66465:(e,t,o)=>{const a=o(45697),i=o(67294),r=o(84632),n=o(99956),{trackComponent:s}=o(40199),l=o(36895),{FeatureRatingsCardWrapper:d,ImageWrapper:m,Image:c,Label:u,Link:p,ContentWrapper:g,Content:h,Body:y,Hed:b,Dek:f,MetaData:w,Rating:S,SourceTagNameWrapper:C}=o(50810),$=({analyticsDataAttribute:e,dangerousHed:t,dangerousDek:o,hedTag:a,hideRubricItemSummary:n,hideSourceTagName:$,image:k,imageLabels:v,rating:T,reviewsCount:x,rubric:I,shouldHoldImageSpace:B,sourceTagName:E,url:_})=>{i.useEffect((()=>{s("FeatureRatingsCard")}),[]);const D=k&&k.showImageWithoutLink,H=i.createElement(i.Fragment,null,i.createElement(c,{...k,shouldHoldImageSpace:B}),v&&v.length?v.map(((e,t)=>i.createElement(u,{key:t.toString()},e))):null);return _&&t?i.createElement(d,{...e},k&&i.createElement(m,{onClick:()=>{D&&(window.location=_)}},D?H:i.createElement(p,{href:_},H)),i.createElement(g,null,i.createElement(h,null,i.createElement(y,null,!n&&I&&i.createElement(l,{name:I.name}),!$&&E&&i.createElement(C,null," ",`| From ${E}`),i.createElement(p,{href:_},i.createElement(b,{as:a,dangerouslySetInnerHTML:{__html:t}})),i.createElement(f,{dangerouslySetInnerHTML:{__html:o}}))),T&&x?i.createElement(w,null,i.createElement(r,null),i.createElement(S,null,T," (",x,")")):null)):null};$.propTypes={analyticsDataAttribute:a.object,dangerousDek:a.string,dangerousHed:a.string.isRequired,hedTag:a.string,hideRubricItemSummary:a.bool,hideSourceTagName:a.bool,image:a.shape(n.propTypes),imageLabels:a.arrayOf(a.string),rating:a.number,reviewsCount:a.number,rubric:a.shape(l.propTypes),shouldHoldImageSpace:a.bool,sourceTagName:a.string,url:a.string.isRequired},$.defaultProps={hedTag:"h3",hideRubricItemSummary:!1,shouldHoldImageSpace:!0},e.exports=$},68437:(e,t,o)=>{e.exports=o(66465)},50810:(e,t,o)=>{const a=o(51117).default,{BREAKPOINTS:i}=o(85326),{BaseText:r,BaseLink:n}=o(74327),{minScreen:s,calculateSpacing:l,getColorStyles:d,getDecoration:m}=o(79720),c=o(99956),u=a.div.withConfig({displayName:"FeatureRatingsCardWrapper"})``,p=a(n).withConfig({displayName:"Link"})``;p.defaultProps={colorToken:"colors.discovery.body.white.heading",linkStyle:"global"};const g=a.div.withConfig({displayName:"ImageWrapper"})`
  position: relative;
`,h=a(c).withConfig({displayName:"Image"})`
  img {
    border-radius: ${({theme:e})=>m(e,"cardRadiusMd")};

    ${s(i.md)} {
      border-radius: ${({theme:e})=>m(e,"cardRadiusLg")};
    }
  }
  cursor: pointer;
`,y=a(r).withConfig({displayName:"Label"})`
  position: absolute;
  top: ${l(1)};
  left: ${l(1)};
  margin: 0 ${l(1)} 0 0;
  border-radius: ${l(3)};
  padding: ${l(.5)} ${l(1)};

  ${({theme:e})=>d(e,"background","colors.discovery.body.brand.background")};

  ${s(i.md)} {
    top: ${l(2)};
    left: ${l(2)};
    padding: ${l(1)} ${l(2)};
  }
`;y.defaultProps={as:"div",colorToken:"colors.discovery.body.brand.heading",typeIdentity:"typography.definitions.globalEditorial.tags"};const b=a.div.withConfig({displayName:"ContentWrapper"})`
  border-radius: ${({theme:e})=>m(e,"cardRadiusMd")};
  padding: ${l(2)} ${l(1)} ${l(1)};

  ${s(i.md)} {
    border-radius: ${({theme:e})=>m(e,"cardRadiusLg")};
    padding: ${l(2)} ${l(1)}
      ${l(1)};
  }

  ${s(i.lg)} {
    padding: ${l(3)} ${l(1)}
      ${l(1)};
  }
`,f=a.div.withConfig({displayName:"Content"})`
  padding: 0 0 ${l(2)};
`,w=a.div.withConfig({displayName:"Body"})``,S=a(r).withConfig({displayName:"Hed"})`
  margin: 0 0 ${l(1)};

  ${s(i.md)} {
    margin: 0 0 ${l(2)};
  }
`;S.defaultProps={as:"h3",colorToken:"colors.discovery.body.white.heading",typeIdentity:"typography.definitions.discovery.hed-feature"};const C=a(r).withConfig({displayName:"Dek"})``;C.defaultProps={as:"div",colorToken:"colors.discovery.body.white.description",typeIdentity:"typography.definitions.discovery.description-core"};const $=a.div.withConfig({displayName:"MetaData"})`
  display: flex;
  flex-direction: row;
  align-items: center;
  height: ${l(4)};
`,k=a(r).withConfig({displayName:"Rating"})`
  margin: 0 ${l(1)};
`;k.defaultProps={as:"div",colorToken:"colors.discovery.body.white.accreditation",typeIdentity:"typography.definitions.globalEditorial.numerical-small"};const v=a(r).withConfig({displayName:"SourceTagNameWrapper"})`
  display: inline-block;
`;v.defaultProps={as:"div",colorToken:"colors.consumption.lead.standard.heading",typeIdentity:"typography.definitions.globalEditorial.context-primary"},e.exports={FeatureRatingsCardWrapper:u,Link:p,ImageWrapper:g,Image:h,Label:y,ContentWrapper:b,Content:f,Body:w,Hed:S,Dek:C,MetaData:$,Rating:k,SourceTagNameWrapper:v}},97113:(e,t,o)=>{const a=o(45697),i=o(67294),{trackComponent:r}=o(40199),{FeedItemWrapper:n,FeedItemTime:s,FeedItemContent:l,FeedItemLink:d,FeedItemHead:m,FeedItemDek:c}=o(10933),u=({className:e,dangerousDek:t,dangerousHed:o,href:a,publishDate:u})=>(i.useEffect((()=>{r("FeedItem")}),[]),i.createElement(n,{className:e},i.createElement(s,null,u),i.createElement(l,null,i.createElement(d,{href:a},i.createElement(m,{dangerouslySetInnerHTML:{__html:o}})),i.createElement(c,{dangerouslySetInnerHTML:{__html:t}}))));u.propTypes={className:a.string,dangerousDek:a.string.isRequired,dangerousHed:a.string.isRequired,href:a.string.isRequired,publishDate:a.string.isRequired},u.displayName="FeedItem",e.exports=u},71017:(e,t,o)=>{e.exports=o(97113)},10933:(e,t,o)=>{const a=o(51117).default,{BaseLink:i,BaseText:r}=o(74327),{getColorStyles:n,calculateSpacing:s,getTypographyStyles:l}=o(79720),{BREAKPOINTS:d}=o(85326),m=a.div.withConfig({displayName:"FeedItemWrapper"})`
  border-width: 0 0 1px;
  border-style: solid;
  ${({theme:e})=>n(e,"border-color","colors.discovery.body.white.divider")};
  padding-top: ${s(2)};
  padding-bottom: ${s(2)};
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
  ${({theme:e})=>l(e,"typography.definitions.globalEditorial.context-tertiary")};
  display: block;
  margin-bottom: ${s(2)};
  ${({theme:e})=>n(e,"color","colors.discovery.body.white.context-tertiary")};

  @media (min-width: ${d.md}) {
    grid-column: 1;
    margin-top: ${s(.5)};
  }
`,u=a.div.withConfig({displayName:"FeedItemContent"})`
  @media (min-width: ${d.md}) {
    grid-column: 2 / span 8;
    margin-top: ${s(.5)};
  }
`,p=a(i).withConfig({displayName:"FeedItemLink"})`
  margin-top: 0;
  margin-bottom: ${s(2)};
  text-decoration: none;

  &:hover,
  &:focus {
    text-decoration: underline;
  }
`;p.defaultProps={colorToken:"colors.discovery.body.white.heading",typeToken:"typography.definitions.discovery.hed-bulletin-primary"};const g=a(r).withConfig({displayName:"FeedItemHead"})`
  margin-top: 0;
  margin-bottom: ${s(2)};
  text-decoration: none;

  &:hover,
  &:focus {
    text-decoration: underline;
  }
`;g.defaultProps={as:"h2",colorToken:"colors.discovery.body.white.heading",typeIdentity:"typography.definitions.discovery.hed-bulletin-primary"};const h=a.div.withConfig({displayName:"FeedItemDek"})`
  ${({theme:e})=>l(e,"typography.definitions.discovery.description-core")};
  ${({theme:e})=>n(e,"color","colors.discovery.body.white.description")};
`;e.exports={FeedItemWrapper:m,FeedItemTime:c,FeedItemContent:u,FeedItemLink:p,FeedItemHead:g,FeedItemDek:h}},81073:(e,t,o)=>{const{asConfiguredComponent:a}=o(36380),i=o(94959);e.exports=a(i,"ImageSlideShow")},94959:(e,t,o)=>{const a=o(45697),i=o(67294),{useState:r,useEffect:n,useRef:s}=i,{injectIntl:l}=o(5917),d=o(23279),m=o(23493),c=o(17431).Z,u=o(7279),{BREAKPOINTS:p}=o(85326),g=o(98288),h=o(54831),{ImageSlideShowWrapper:y,ImageSlideShowHeader:b,ImageSlideShowFooter:f,ImageSlideShowTitle:w,ImageSlideShowCarousel:S,ImageSlideShowCarouselList:C,ImageSlideShowCarouselItem:$,ImageSlideShowCarouselArrow:k,ImageSlideShowSlideMobileText:v,ImageSlideShowSlideText:T,ImageSlideShowSlideCaption:x,ImageSlideShowSlideCredit:I,ImageSlideShowSlideImage:B,ImageSlideShowLastSlide:E,ImageSlideShowLastSlideLink:_,ImageSlideShowLastSlideHed:D,ImageSlideShowLastSlideDek:H,ImageSlideShowCTA:N,ImageSlideShowCarouselButton:P}=o(20215);let M=null;const F=({dek:e,endSlideDek:t,endSlideHed:o,galleryLink:a,galleryLinkLabel:l,hasMarginTop:F,hasTitleDividerAbove:L,hasTitleDividerAboveDek:A,hasTitleDividerBelow:R,hed:V,hideLastSlide:W,intl:O,maxAllowedSlides:j,slideItems:U,trackingNamespace:G})=>{const[z,q]=r(0),[K,J]=r(0),[Z,Q]=r(!1),Y=s(null),X=s(null),[ee,te]=r(!0),[oe,ae]=r(!1),ie=e=>{window.dataLayer&&e&&window.dataLayer.push({event:e})},{forwardButton:re,backwardButton:ne,lastSlideButton:se,swipe:le,viewMoreCTA:de}=G,me=`(min-width: ${p.md})`;U.length=U.length<=j?U.length:j;const ce=U.length+(W?0:1),[ue,pe]=r(!1),[ge,he]=r(!1);n((()=>{Y.current&&(Y.current.style.opacity=1);const e=()=>{if(X.current){const e=[...X.current.children].map((e=>e.offsetLeft));J(e);const t=[...Y.current.querySelectorAll("[class^=ImageSlideShowSlideImage]")];let o=0;t.forEach((e=>{e.style.minHeight=0})),t.forEach((e=>{o<e.offsetHeight&&(o=e.offsetHeight)})),t.forEach((e=>{e.style.minHeight=`${o}px`})),[...Y.current.querySelectorAll("button")].forEach((e=>{e.style.opacity=1,e.style.top=o/2-22+"px"}))}const e=window.matchMedia(me).matches;Q(e),e&&(U<4||j<4)&&ae(!0)},t=d(e,200);return window.addEventListener("resize",t),setTimeout(e,1e3),()=>{window.removeEventListener("resize",t),clearTimeout(e)}}),[Y,j,me,U]);const ye=U.filter((e=>{const{width:t,height:o}=e.image.sources.sm;return t/o>=1})).length===U.length,be=()=>{const e=1+(Z&&!ye?3:1);if(z<ce-e){const t=z+1;q(t),t>0&&ee&&te(!1),t===ce-e&&ae(!0),Z&&X.current.scrollTo({left:K[t],behavior:"smooth"}),ie(re)}},fe=()=>{if(z>0){const e=z-1;q(e),0!==e||ee||te(!0),Z&&X.current.scrollTo({left:K[e],behavior:"smooth"}),oe&&ae(!1),ie(ne)}},we=Z?0:24,Se=m((()=>{!ge&&Z||(M=setTimeout((()=>{if(clearTimeout(M),X.current&&K){const e=X.current.scrollLeft+we,t=K.reduce(((t,o)=>Math.abs(o-e)<Math.abs(t-e)?o:t)),o=K.indexOf(t);q(o),o>0&&ee&&te(!1),0!==o||ee||te(!0);const a=ye?2:Z?4:1;o===ce-a&&z===ce-a&&ae(!0),o<ce-a&&ae(!1),Z||ie(le)}pe(!1)}),1e3),ue||pe(!0))}),3e3,{trailing:!1});return i.createElement(y,{hasMarginTop:F},i.createElement(b,null,i.createElement(w,{dangerousHed:V,dangerousDek:e,hasDividerAbove:L,hasDividerAboveDek:A,hasDividerBelow:R,textAlign:"center","data-testid":"section-title"})),i.createElement(S,{ref:Y,tabIndex:"0",onKeyDown:e=>{39===e.keyCode?be():37===e.keyCode&&fe()}},i.createElement(P,{"data-testid":"ImageSlideShowPrevButton",direction:"prev",isInactive:ee,onClick:()=>fe(),type:"button"},i.createElement(k,{type:"prev"})),i.createElement(P,{"data-testid":"ImageSlideShowNextButton",direction:"next",isInactive:oe,onClick:()=>be(),type:"button"},i.createElement(k,{type:"next"})),i.createElement(C,{onScroll:()=>{Se()},onMouseOver:()=>he(!0),onMouseOut:()=>he(!1),ref:X,style:{transform:"translateX(0)"}},U.map(((e,t)=>{if(!e.image)return null;const{caption:o,credit:a}=e;return i.createElement($,{key:`slide-${t}`,isLandscape:ye,style:{position:"relative"}},i.createElement(B,{key:`slide-${t}`},i.createElement(g,{...e.image})),(a||o)&&i.createElement(T,null,a&&i.createElement(I,{dangerouslySetInnerHTML:{__html:a}}),o&&i.createElement(x,{dangerouslySetInnerHTML:{__html:o}})))})),!W&&i.createElement($,{isLandscape:ye},i.createElement(_,{href:a,onClick:()=>ie(se)},i.createElement(B,null,i.createElement(E,null,i.createElement(D,null,o),i.createElement(H,null,t||O.formatMessage(c.lastSlideCTA))))))),i.createElement(v,null,i.createElement(h,{caption:U[z]?.caption,credit:U[z]?.credit}))),i.createElement(f,null,a&&i.createElement(N,{"data-testid":"ImageSlideShowCTA"},i.createElement(u.Utility,{btnStyle:"outlined",href:a,inputKind:"link",label:l||O.formatMessage(c.galleryLink),onClickHandler:()=>{ie(de)},target:"_self"}))))};F.propTypes={dek:a.string,endSlideDek:a.string,endSlideHed:a.string,galleryLink:a.string,galleryLinkLabel:a.string,hasMarginTop:a.bool,hasTitleDividerAbove:a.bool,hasTitleDividerAboveDek:a.bool,hasTitleDividerBelow:a.bool,hed:a.string,hideLastSlide:a.bool,intl:a.object,maxAllowedSlides:a.number,slideItems:a.array,trackingNamespace:a.object},F.defaultProps={maxAllowedSlides:10,trackingNamespace:{backwardButton:"ImageSlideShow Control Backward",forwardButton:"ImageSlideShow Control Forward",lastSlideButton:"ImageSlideShow gallery link",swipe:"ImageSlideShow carousel swipe",viewMoreCTA:"ImageSlideShow View All Button"}},e.exports=l(F)},54831:(e,t,o)=>{const a=o(67294),{useEffect:i,useRef:r,useState:n}=a,s=o(45697),{ContentUpdatorWrapper:l,ImageSlideShowSlideCaption:d,ImageSlideShowSlideCredit:m}=o(20215),c=({caption:e,credit:t})=>{const[o,s]=n(1),[c,u]=n(""),[p,g]=n(""),h=r(null);return i((()=>(h.current||e===c&&t===p||(s(0),h.current=setTimeout((()=>{s(1),u(e),g(t),h.current=null}),300)),()=>{clearTimeout(h.current),h.current=null})),[e,c,t,p]),a.createElement(l,{style:{opacity:o}},a.createElement(m,{dangerouslySetInnerHTML:{__html:p}}),a.createElement(d,{dangerouslySetInnerHTML:{__html:c}}))};c.propTypes={caption:s.string,credit:s.string},e.exports=c},20215:(e,t,o)=>{const a=o(51117).default,{calculateSpacing:i,getColorToken:r,getTypographyStyles:n}=o(79720),{BREAKPOINTS:s}=o(85326),{applyGridSpacing:l,cssVariablesGrid:d}=o(62470),m=o(32168),c=o(57013),u=a.div.withConfig({displayName:"ImageSlideShowWrapper"})`
  ${d()}
  ${({hasMarginTop:e})=>e&&`margin-top: ${i(4)};`}
`,p=a.div.withConfig({displayName:"ImageSlideShowHeader"})`
  ${l("padding")}
`,g=a.div.withConfig({displayName:"ImageSlideShowFooter"})`
  ${l("padding")}
`,h=a(m).withConfig({displayName:"ImageSlideShowTitle"})``,y=a.div.withConfig({displayName:"ImageSlideShowCarousel"})`
  position: relative;
  transition: opacity 0.3s ease-in;
  opacity: 0;
  margin: ${i(4)} 0;
  overflow: hidden;

  @media (min-width: ${s.md}) {
    ${d()}
    ${l("margin")}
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

  @media (min-width: ${s.md}) {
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

  @media (min-width: ${s.md}) {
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
`,w=a.button.withConfig({displayName:"ImageSlideShowCarouselButton"})`
  display: none;
  position: absolute;
  top: calc(50% - 22px);
  transition: opacity 0.3s ease-in;
  opacity: 0;
  background: none;
  ${({direction:e})=>"prev"===e?"left: -44px":"right: -44px"};
  fill: ${({isInactive:e})=>r(e?"colors.interactive.base.light":"colors.interactive.base.black")};
  pointer-events: ${({isInactive:e})=>e?"none":"auto"};

  @media (min-width: ${s.md}) {
    display: block;
  }
`,S=a(c).withConfig({displayName:"ImageSlideShowCarouselArrow"})`
  ${({type:e})=>`transform: scale(${"prev"===e?"-0.85":"0.85"})`};
`,C=a.div.withConfig({displayName:"ImageSlideShowCarouselSwipe"})``,$=a.div.withConfig({displayName:"ImageSlideShowSlide"})``,k=a.div.withConfig({displayName:"ImageSlideShowSlideImage"})`
  display: flex;
  position: relative;
  align-items: center;
  background-color: ${r("colors.consumption.body.inverted.bg-photo")};
  width: 100%;
`,v=a.div.withConfig({displayName:"ImageSlideShowSlideMobileText"})`
  width: 100%;

  @media (min-width: ${s.md}) {
    display: none;
  }
`,T=a.div.withConfig({displayName:"ContentUpdatorWrapper"})`
  transition: opacity 0.3s linear;
  min-height: 50px;
`,x=a.div.withConfig({displayName:"ImageSlideShowSlideText"})`
  display: none;
  width: 100%;

  @media (min-width: ${s.md}) {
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
`,_=a.h3.withConfig({displayName:"ImageSlideShowLastSlideHed"})`
  align-self: end;
  margin-top: 0;
  width: 100%;
  text-align: center;
  color: ${r("colors.consumption.lead.inverted.heading")};
  ${({theme:e})=>n(e,"typography.definitions.discovery.hed-feature")}
`,D=a.p.withConfig({displayName:"ImageSlideShowLastSlideDek"})`
  align-self: end;
  width: 100%;
  text-align: center;
  color: ${r("colors.consumption.lead.inverted.description")};
  ${({theme:e})=>n(e,"typography.definitions.globalEditorial.context-secondary")}
`,H=a.a.withConfig({displayName:"ImageSlideShowLastSlideLink"})`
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

    @media (min-width: ${s.lg}) {
      padding-bottom: ${i(4)};
    }
  }
`,N=a.div.withConfig({displayName:"ImageSlideShowCTA"})`
  margin-bottom: ${i(5)};
  text-align: center;
`;e.exports={ImageSlideShowWrapper:u,ImageSlideShowHeader:p,ImageSlideShowFooter:g,ImageSlideShowTitle:h,ImageSlideShowCarousel:y,ImageSlideShowCarouselList:b,ImageSlideShowCarouselItem:f,ImageSlideShowCarouselButton:w,ImageSlideShowCarouselArrow:S,ImageSlideShowCarouselSwipe:C,ImageSlideShowSlide:$,ImageSlideShowSlideImage:k,ImageSlideShowSlideMobileText:v,ContentUpdatorWrapper:T,ImageSlideShowSlideText:x,ImageSlideShowSlideCaption:B,ImageSlideShowSlideCredit:I,ImageSlideShowLastSlide:E,ImageSlideShowLastSlideLink:H,ImageSlideShowLastSlideHed:_,ImageSlideShowLastSlideDek:D,ImageSlideShowCTA:N}},17431:(e,t,o)=>{const a=o(5917);t.Z=(0,a.defineMessages)({galleryLink:{id:"ImageSlideShow.galleryLink",defaultMessage:"See the gallery",description:"CTA to gallery"},lastSlideCTA:{id:"ImageSlideShow.lastSlideCTA",defaultMessage:"Explore the gallery",description:"Last slide overlay call to action"}})},30233:(e,t,o)=>{const a=o(23493),i=o(45697),r=o(67294),{connector:n}=o(92078),s=o(17843),{trackComponent:l}=o(40199),d=o(51378),m=o(31956),{NavigationListWrapper:c}=o(35433),{googleAnalytics:u}=o(28601),{trackNavigationEvent:p}=o(68612),{getComponentPosition:g,isBannerIntoView:h}=o(24149),y=(e,t,o)=>{u.emitUniqueGoogleTrackingEvent("navigation-list-impression",{componentPosition:e,layout:t,hed:o})},b=({className:e,hasAnchorLinkListDivider:t,hasBackgroundColorWhite:o,hasBorder:i,hasSquareChevronSlider:n,hasHeaderBorder:m,hasUnderline:b,hideBackgroundColor:f,isInvertedTheme:w,shouldTrackSnowplowEvent:S,hasRoundedCornerCards:C,navigationListData:$,palette:k,shouldCenterAlignContent:v,shouldDisplayDangerousDek:T,shouldEnableBundleComponentAnalytics:x,shouldIncreaseCardSizeOnDesktop:I,layout:B,theme:E,trackingNamespace:_})=>{r.useEffect((()=>{l("NavigationList",B)}),[B]);const{hed:D,dek:H,links:N}=$,P=r.useRef(),[M,F]=r.useState(!1);if(r.useEffect((()=>{const e=a((()=>{const e=P.current?.getBoundingClientRect().top;F(e<=0)}),50);return window.addEventListener("scroll",e),()=>{window.removeEventListener("scroll",e)}}),[B]),r.useEffect((()=>{const e=g(P),t=a((()=>{h(P)&&(y(e,B,D),window.removeEventListener("scroll",t,!1))}),100);if(!h(P))return window.addEventListener("scroll",t,!1),function(){window.removeEventListener("scroll",t,!1)};y(e,B,D)}),[B,D]),!N.length)return null;const L={dek:H,hasAnchorLinkList:"NavigationListAnchored"===B||"NavigationListTextOverlayOnImage"===B,hasAnchorLinkListDivider:t,hasSquareChevronSlider:n,hasUnderline:b,hed:D,isBannerPositionTop:M,isFeatured:"featured"===E,hasRoundedCornerCards:C,hasHeaderBorder:m,layout:B,links:N.map(((e,t)=>({...e,isExternal:!1,onClick:()=>((e,t,o,a,i,r,n)=>{u.emitGoogleTrackingEvent("navigation-list-click",{"gtm.elementUrl":e,layout:t,text:o}),r&&p({type:"click",label:a,subject:"carousel_navigation_list",items:[{content_title:o,content_url:e}],placement:"mid-content",index:i,total_index:n})})(e.url,B,e.text,D,t,S,N.length)}))),shouldCenterAlignContent:v||N.length>=1&&N.length<=10,shouldDisplayDangerousDek:T,shouldEnableBundleComponentAnalytics:x,shouldIncreaseCardSizeOnDesktop:I,trackingNamespace:_};return r.createElement(s,{palette:w?"inverted":k},r.createElement(c,{ref:P,"data-testid":"NavigationList",hasBackgroundColorWhite:o,hasBorder:i,hideBackgroundColor:f,hasHeaderBorder:m,isBannerPositionTop:M,isSubNavigation:L.isSubNavigation,className:e,layout:L.layout},r.createElement(d,{...L})))};b.displayName="NavigationList",b.propTypes={className:i.string,hasAnchorLinkListDivider:i.bool,hasBackgroundColorWhite:i.bool,hasBorder:i.bool,hasHeaderBorder:i.bool,hasRoundedCornerCards:i.bool,hasSquareChevronSlider:i.bool,hasUnderline:i.bool,hideBackgroundColor:i.bool,isBannerPositionTop:i.bool,isCentered:i.bool,isInvertedTheme:i.bool,layout:i.oneOf(["NavigationListSubnavigation","NavigationListAnchored","NavigationListTextOverlayOnImage"]),navigationListData:m.propTypes.linkBannerData,palette:i.oneOf(["standard","inverted"]),shouldCenterAlignContent:i.bool,shouldDisplayDangerousDek:i.bool,shouldEnableBundleComponentAnalytics:i.bool,shouldIncreaseCardSizeOnDesktop:i.bool,shouldTrackSnowplowEvent:i.bool,theme:i.string,trackingNamespace:i.string},b.defaultProps={hasAnchorLinkListDivider:!1,hasBackgroundColorWhite:!1,hasBorder:!1,hasRoundedCornerCards:!1,hasSquareChevronSlider:!1,hasUnderline:!1,hideBackgroundColor:!1,isCentered:!0,isInvertedTheme:!1,layout:"NavigationListAnchored",navigationListData:{hed:"",dek:"",links:[]},palette:"standard",shouldCenterAlignContent:!1,shouldDisplayDangerousDek:!1,shouldIncreaseCardSizeOnDesktop:!1};const f=n(b,{keysToPluck:["navigationListData"]});e.exports={NavigationList:b,connectedNavigationList:f}},93210:(e,t,o)=>{const{asConfiguredComponent:a}=o(36380),{NavigationList:i,connectedNavigationList:r}=o(30233);e.exports=a(r,"NavigationList"),e.exports.NavigationList=a(i,"NavigationList")},35433:(e,t,o)=>{Object.defineProperty(t,"__esModule",{value:!0}),t.NavigationListWrapper=t.DESKTOP_HEIGHT=t.MOBILE_HEIGHT=void 0;const{default:a}=o(51117),{getColorStyles:i}=o(79720),{isInverted:r}=o(37332),{BREAKPOINTS:n}=o(85326);t.MOBILE_HEIGHT=60,t.DESKTOP_HEIGHT=60,t.NavigationListWrapper=a.section.withConfig({displayName:"NavigationListWrapper"})`
  position: relative;
  ${({isBannerPositionTop:e})=>e&&"box-shadow: rgb(0 0 0 / 10%) 0px 1px 6px;"}
  ${({hasBorder:e,theme:t})=>e&&`\n    border-top: 1px solid;\n    border-bottom: 1px solid;\n    ${i(t,"border-color",r(t)?"colors.discovery.body.dark.divider":"colors.discovery.body.light.divider")};\n  `}
  ${({hideBackgroundColor:e})=>e&&"\n    &&&{\n      background-color: transparent;\n      box-shadow: transparent 0px 1px 6px;\n    }"}

  ${({theme:e,layout:t,hasBackgroundColorWhite:o})=>{let a;return a=r(e)?"colors.discovery.body.dark.background":"NavigationListSubnavigation"===t||o?"colors.background.white":"colors.discovery.body.light.background",i(e,"background",a)}};

  ${({layout:e})=>"NavigationListSubnavigation"===e&&`\n      display: flex;\n      flex-direction: column;\n      align-items: flex-start;\n      padding: 20px 24px;\n        \n      @media (min-width: ${n.md}) {\n        padding: 0px 64px 20px;\n      }\n  `}
`},51378:(e,t,o)=>{const a=o(67294),i=o(45697),{NavigationListLinkList:r}=o(95574),n=({hasGradient:e,hasSquareChevronSlider:t,hasUnderline:o,hasAnchorLinkList:i,hasAnchorLinkListDivider:n,hasHeaderBorder:s,hed:l,dek:d,isCentered:m,hasRoundedCornerCards:c,layout:u,links:p,shouldCenterAlignContent:g,shouldDisplayDangerousDek:h,shouldEnableBundleComponentAnalytics:y,shouldIncreaseCardSizeOnDesktop:b})=>{const f={text:"NavigationListSubnavigation"===u?l:null};return a.createElement(r,{hed:l,dek:d,hasGradient:e,hasSquareChevronSlider:t,hasUnderline:o,hasAnchorLinkList:i,hasAnchorLinkListDivider:n,hasHeaderBorder:s,isCentered:m,hasRoundedCornerCards:c,layout:u,links:p,primaryLink:f.text&&f,shouldCenterAlignContent:g,shouldDisplayDangerousDek:h,shouldEnableBundleComponentAnalytics:y,shouldIncreaseCardSizeOnDesktop:b})};n.propTypes={dek:i.string,hasAnchorLinkList:i.bool,hasAnchorLinkListDivider:i.bool,hasGradient:i.bool,hasHeaderBorder:i.bool,hasRoundedCornerCards:i.bool,hasSquareChevronSlider:i.bool,hasUnderline:i.bool,hed:i.string,isCentered:i.bool,layout:i.string,links:i.arrayOf(i.shape({url:i.string,text:i.string,isExternal:i.bool,onClick:i.func})),shouldCenterAlignContent:i.bool,shouldDisplayDangerousDek:i.bool,shouldEnableBundleComponentAnalytics:i.bool,shouldIncreaseCardSizeOnDesktop:i.bool},n.defaultProps={hasAnchorLinkListDivider:!1,hasGradient:!1,hasRoundedCornerCards:!1,hasSquareChevronSlider:!1,hasUnderline:!1,isCentered:!1,shouldDisplayDangerousDek:!1,shouldIncreaseCardSizeOnDesktop:!1},e.exports=n},95574:(e,t,o)=>{Object.defineProperty(t,"__esModule",{value:!0}),t.NavigationListLinkList=t.DESKTOP_HEIGHT=t.MOBILE_HEIGHT=void 0;const a=o(79720),{default:i,css:r}=o(51117),{calculateSpacing:n,getColorStyles:s,getTypographyStyles:l}=o(79720),{BREAKPOINTS:d}=o(85326),{isInverted:m}=o(37332),c=o(24445),{ButtonWrapper:u}=o(41909),{NavListWrapper:p,NavList:g,NavListItem:h,NavPrimaryItem:y,NavLink:b,VisualTextWrap:f}=o(62920),{ResponsiveImageContainer:w,ResponsiveImagePicture:S}=o(7230),{SpanWrapper:C}=o(89676),{CarouselHeader:$,CarouselTitle:k,CarouselList:v,CarouselWrapper:T}=o(95764),{SummaryDekDefault:x}=o(96567);t.MOBILE_HEIGHT=60,t.DESKTOP_HEIGHT=60,t.NavigationListLinkList=i(c).withConfig({displayName:"NavigationListLinkList"})`
  ${$} {
    padding-bottom: 0;
  }

  ${k} {
    ${({hasAnchorLinkListDivider:e})=>l(e?"typography.definitions.discovery.subhed-section-primary":"typography.definitions.discovery.hed-core-primary")};
    ${({theme:e})=>s(e,"color",m(e)?"colors.discovery.body.dark.description":"colors.discovery.body.light.description")};

    ${({theme:e,hasAnchorLinkListDivider:t})=>t&&s(e,"color","colors.discovery.body.light.heading")};
  }

  ${x} {
    ${l("typography.definitions.discovery.description-page")};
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
      ${({theme:e})=>s(e,"color",m(e)?"colors.discovery.body.dark.description":"colors.discovery.body.light.description")};
    }
  }

  ${f} {
    ${l("typography.definitions.discovery.hed-bulletin-secondary")};
  }

  ${({hasCarouselControls:e})=>e&&"&& {\n        height: 100%\n      }"}
  ${y} {
    ${b} {
      ${({theme:e})=>l(e,"typography.definitions.globalEditorial.context-primary")};
    }
  }

  ${b} {
    display: block;
  }

  ${u} {
    ${({hasSquareChevronSlider:e})=>e&&" border-radius: unset;\n    "}
  }

  ${h} {
    ${({hasRoundedCornerCards:e})=>e?`\n    ${w}, ${S}, ${C}::after {\n      border-radius: 10px;\n    }\n    `:`${w}, ${S}, ${C}::after {\n      border-radius: 0px;\n    }\n    `}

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
            ${s(t,"color","colors.discovery.body.white.context-signature")};
            ${l(t,"typography.definitions.globalEditorial.context-title")};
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
            ${s(t,"color","colors.interactive.base.white")};
          }
        }

        ${C}::after {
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
            ${s(t,"background-color","colors.discovery.body.white.background")};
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
`},51188:(e,t,o)=>{const a=o(94184),i=o(45697),r=o(67294),{trackComponent:n}=o(40199),s=o(48655),l=o(98288),d=o(7279),{PromoBoxButtonContainer:m,PromoBoxButtonPrimary:c,PromoBoxButtonSecondary:u,PromoBoxCallout:p,PromoBoxCalloutContent:g,PromoBoxContent:h,PromoBoxText:y,PromoBoxTitle:b,PromoBoxResponsiveAsset:f,PromoBoxWrapper:w}=o(38520),{componentTracking:S,googleAnalytics:C}=o(28601),{useViewportObserver:$}=o(47041),k=({asset:e,secondaryButtonVariation:t,className:o,contentTextAlign:i,dangerousButtonText:l,dangerousSecondaryButtonText:k,dangerousText:v,dangerousTitle:T,hasFullWidthForAsset:x,hasRoundedEdges:I,hasTopLine:B,hasFullGridWidth:E,href:_,shouldLinkWrapper:D,primaryButtonStyle:H,secondaryHref:N,secondaryButtonPosition:P,showSecondaryButton:M,shouldEnableBackgroundImgForMobile:F,shouldEnableBundleComponentAnalytics:L,shouldFetchBITokens:A,trackingNamespace:R,isInverted:V,isInvertedTheme:W,variations:{showCard:O,fullBleed:j,contentAlign:U},variationName:G})=>{r.useEffect((()=>{n("PromoBox",G)}),[G]),$(".promo-box",void 0,(e=>{e&&C.emitUniqueGoogleTrackingEvent("promobox-impression",{href:_})}));const z={inputKind:M?"link":"text",btnStyle:H,isCardVariation:O,label:l,secondaryButtonPosition:P,href:_},q={...z,btnStyle:"outlined",label:k,href:M&&N},K=O?s.NoMargins:s.WithMargins,J=O&&!j?s.WithMargins:"div",Z=S.addDataSectionTitleAttribute(L,R?.primary||l),Q=S.addDataSectionTitleAttribute(L,R?.secondary||k);return r.createElement(w,{"data-testid":"promo-box",href:N?void 0:`${_}`,className:a("promo-box",o),contentAlign:U,isCardVariation:O,hasTopLine:B,hasFullGridWidth:E,as:D&&_?"a":"div",hasFullWidthForAsset:x,shouldFetchBITokens:A},e&&r.createElement(f,{...e,contentAlign:U,isCardVariation:O,hasFullWidthForAsset:x,hasRoundedEdges:I,shouldEnableBackgroundImgForMobile:F}),r.createElement(h,{as:J,isCardVariation:O,fullBleed:j},r.createElement(p,{className:"promo-box__callout",isCardVariation:O,isInverted:V,contentAlign:U,fullBleed:j},T&&r.createElement(g,{as:K,isCardVariation:O},r.createElement(b,{contentAlign:U,isCardVariation:O,dangerouslySetInnerHTML:{__html:T},isInvertedTheme:W,isInverted:V})),v&&r.createElement(g,{as:K,isCardVariation:O},r.createElement(y,{className:"promo-box__text",contentTextAlign:i,contentAlign:U,isCardVariation:O,dangerouslySetInnerHTML:{__html:v},isInvertedTheme:W,isInverted:V})),r.createElement(m,{secondaryButtonPosition:P},z.label&&r.createElement(c,{...z,...Z,isInverted:V}),M&&q.label&&r.createElement(u,{...q,...Q,as:d[t]})))))};k.propTypes={asset:i.shape(l.propTypes),className:i.string,contentTextAlign:i.oneOf(["left","right","center"]),dangerousButtonText:i.string,dangerousSecondaryButtonText:i.string,dangerousText:i.string,dangerousTitle:i.string,hasFullGridWidth:i.bool,hasFullWidthForAsset:i.bool,hasRoundedEdges:i.bool,hasTopLine:i.bool,href:i.string.isRequired,isInverted:i.bool,isInvertedTheme:i.bool,primaryButtonStyle:i.oneOf(["filled","outlined","text"]),secondaryButtonPosition:i.string,secondaryButtonVariation:i.string,secondaryHref:i.string,shouldEnableBackgroundImgForMobile:i.bool,shouldEnableBundleComponentAnalytics:i.bool,shouldFetchBITokens:i.bool,shouldLinkWrapper:i.bool,showSecondaryButton:i.bool,trackingNamespace:i.object,variationName:i.string,variations:i.shape({contentAlign:i.oneOf(["below"]),showCard:i.bool,fullBleed:i.bool})},k.defaultProps={contentTextAlign:"center",hasFullGridWidth:!1,hasFullWidthForAsset:!1,hasRoundedEdges:!1,hasTopLine:!0,isInverted:!1,isInvertedTheme:!1,shouldEnableBackgroundImgForMobile:!1,shouldFetchBITokens:!1,shouldLinkWrapper:!0,showSecondaryButton:!1,variations:{showCard:!0}},k.displayName="PromoBox",e.exports=k},98797:(e,t,o)=>{const{asConfiguredComponent:a}=o(36380);e.exports=a(o(36873),"PromoBox")},38520:(e,t,o)=>{const{default:a}=o(51117),{BaseText:i,BaseWrap:r}=o(74327),{getColorStyles:n,calculateSpacing:s,getTypographyStyles:l,getColorToken:d,getDecoration:m}=o(79720),{applyGridSpacing:c}=o(62470),{BREAKPOINTS:u}=o(85326),{GridItem:p}=o(14134),g=o(98288),h=o(7279),y=a(r).withConfig({displayName:"PromoBoxWrapper"})`
  display: flex;
  position: relative;
  align-items: center;
  justify-content: center;
  text-align: center;
  text-decoration: none;

  ${({theme:e,hasTopLine:t,shouldFetchBITokens:o=!0})=>t?`\n        border-top: ${o?m(e,"dividerWidth"):"1px"} solid;\n        ${n(e,"border-color",o?"colors.discovery.body.white.border":"colors.discovery.body.white.divider")};\n        padding-top: ${s(6)};\n      `:""}

  ${({isCardVariation:e})=>e?`\n      display: grid;\n      position: relative;\n      grid-template-columns: repeat(12, 1fr);\n\n      @media (min-width: ${u.md}) {\n        ${c("margin",!0)}\n      }\n  `:""}

      ${({hasFullGridWidth:e})=>e&&`@media (min-width: ${u.md}) {\n      margin-left: 0;\n      margin-right: 0;\n    }`}
    
  ${({contentAlign:e})=>"below"===e?"\n    flex-wrap: wrap;\n  ":""}

  ${({hasFullWidthForAsset:e})=>e&&`\n    &:focus-visible {\n      outline-offset: ${s(.5)};\n    }\n  `}
`,b=a(g).withConfig({displayName:"PromoBoxResponsiveAsset"})`
  width: 100%;

  ${({isCardVariation:e})=>e?`\n    grid-column: 1/-1;\n    grid-row: 1;\n    z-index: 1;\n\n    &.responsive-asset {\n      display: none;\n    }\n    @media (min-width: ${u.md}) {\n      &.responsive-asset {\n        display: block;\n      }\n    }\n  `:""}

  ${({contentAlign:e})=>"below"===e?"\n   &::after {\n     display: none;\n   }\n  ":""}

  ${({hasFullWidthForAsset:e})=>e&&"\n  .responsive-image__image {\n    width: 100%;\n  }\n"}

  ${({hasRoundedEdges:e})=>e&&`\n    &.responsive-asset {\n      border-radius: ${s(1)};\n    }\n    @media (max-width: ${u.md}) {\n      &.responsive-asset {\n        border-radius: ${s(1)};\n      }\n    } \n  `}

  ${({shouldEnableBackgroundImgForMobile:e})=>e&&`\n    @media (max-width: ${u.md}) {\n      &.responsive-asset {\n        display: block;\n      }\n    } \n  `}
`,f=a.div.withConfig({displayName:"PromoBoxCallout"})`
  position: relative;
  text-decoration: none;

  ${({theme:e,isCardVariation:t})=>t?`\n    display: flex;\n    flex-direction: column;\n    align-items: center;\n    justify-content: center;\n    ${n(e,"background-color","colors.discovery.body.brand.background")};\n    padding: ${s(2)} ${s(2)};\n    text-align: center;\n    text-decoration: none;\n\n    @media (min-width: ${u.md}) {\n      padding: ${s(6)} ${s(7)};\n    }\n   \n  `:""}

  ${({contentAlign:e})=>"below"===e?`\n    margin-top: ${s(1)};\n\n    @media (min-width: ${u.md}) {\n      margin-top: ${s(5)};\n    }\n  `:""}

  ${({isInverted:e,theme:t})=>e&&`${n(t,"background-color","colors.discovery.body.black.background")}`}
`,w=a(i).withConfig({displayName:"PromoBoxText"})`
  margin-top: ${s(1)};

  ${({contentAlign:e,theme:t})=>"below"===e?`\n    ${l(t,"typography.definitions.discovery.description-core")}\n    ${n(t,"color","colors.discovery.body.white.description")};\n    margin-top: ${s(2)};\n  `:""}

  @media (min-width: ${u.md}) {
    margin-top: ${s(2)};
  }

  ${({isCardVariation:e,theme:t})=>e?`\n    ${l(t,"typography.definitions.discovery.description-core")}\n    ${n(t,"color","colors.discovery.body.brand.description")};\n    margin-top: ${s(2)};\n\n    @media (min-width: ${u.md}) {\n      margin-top: ${s(3)}\n    }\n  `:""}

  ${({isInvertedTheme:e,theme:t})=>e?`color: ${d(t,"colors.background.white")}}`:""}

  ${({isInverted:e,theme:t})=>e&&`color: ${d(t,"colors.background.white")};`}

  ${({contentTextAlign:e})=>`text-align: ${e}`};
`;w.defaultProps={as:"div",colorToken:"colors.discovery.body.black.description",typeIdentity:"typography.definitions.globalEditorial.context-primary"};const S=a(i).withConfig({displayName:"PromoBoxTitle"})`
  margin-top: ${s(2)};
  text-align: center;

  ${({contentAlign:e,theme:t})=>"below"===e?`\n    margin-top: 0;\n    ${n(t,"color","colors.discovery.body.white.heading")};\n  `:""}

  @media (min-width: ${u.md}) {
    ${({theme:e})=>l(e,"typography.definitions.discovery.hed-break-out")}
  }

  ${({isCardVariation:e,theme:t})=>e?`\n      ${l(t,"typography.definitions.discovery.hed-core-primary")}\n      ${n(t,"color","colors.discovery.body.brand.heading")};\n      margin-top: 0;\n      width: 100%;\n\n      @media (min-width: ${u.md}) {\n        ${l(t,"typography.definitions.discovery.hed-feature")}\n        width: 100%;\n      }\n\n      @media (min-width: ${u.lg}) {\n        ${l(t,"typography.definitions.discovery.hed-break-out")}\n      }\n  `:""}
  ${({isInvertedTheme:e,theme:t})=>e?`color: ${d(t,"colors.background.white")}}`:""}

  ${({isInverted:e,theme:t})=>e&&`color: ${d(t,"colors.background.white")};`}
`;S.defaultProps={as:"span",colorToken:"colors.discovery.body.black.heading",typeIdentity:"typography.definitions.discovery.hed-core-primary"};const C=a(r).withConfig({displayName:"PromoBoxButtonContainer"})`
  display: flex;
  flex-direction: ${({secondaryButtonPosition:e})=>"inverted"===e?"column-reverse":"column"};
  align-items: center;
  justify-content: center;
`,$=a(h.Primary).withConfig({displayName:"PromoBoxButtonPrimary"})`
  margin-top: ${({isCardVariation:e})=>s(e?2:1)};

  @media (min-width: ${u.md}) {
    margin-top: ${({isCardVariation:e,secondaryButtonPosition:t})=>{s("inverted"===t?2:e?4:5)}};
  }

  ${({isInverted:e,theme:t})=>e&&`background-color: ${d(t,"colors.background.black")};\n    color: ${d(t,"colors.background.white")};\n    \n    &:hover {\n      background-color: ${d(t,"colors.background.white")};\n      color: ${d(t,"colors.background.black")};\n    }\n    `}
`,k=a.button.withConfig({displayName:"PromoBoxButtonSecondary"})`
  margin-top: ${({isCardVariation:e})=>s(e?2:1)};

  @media (min-width: ${u.md}) {
    margin-top: ${({isCardVariation:e,secondaryButtonPosition:t})=>{s("inverted"!==t?2:e?4:5)}};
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
`;e.exports={PromoBoxCallout:f,PromoBoxCalloutContent:T,PromoBoxText:w,PromoBoxTitle:S,PromoBoxButtonContainer:C,PromoBoxButtonPrimary:$,PromoBoxButtonSecondary:k,PromoBoxWrapper:y,PromoBoxResponsiveAsset:b,PromoBoxContent:v}},36873:(e,t,o)=>{const{asVariation:a}=o(95545),i=o(51188);i.TextBelow=a(i,"TextBelow",{contentAlign:"below",showCard:!1}),i.FullBleed=a(i,"FullBleed",{contentAlign:"below",fullBleed:!0,showCard:!0},{shouldLinkWrapper:!1}),e.exports=i},53079:(e,t,o)=>{const a=o(45697),i=o(67294),r=o(84632),{sizesFullName:n}=o(28657),s=o(22068),l=o(99956),{trackComponent:d}=o(40199),{SummaryItemFloatingIcon:m,SummaryItemImageIcon:c}=o(86726),u=o(5337),p=o(10931),g=o(36895),{SideBySideRatingsCardWrapper:h,ImageWrapper:y,Image:b,Label:f,Link:w,ContentWrapper:S,Content:C,Body:$,Hed:k,Dek:v,MetaData:T,Rating:x,SideBySideRatingsCardDate:I,SourceTagNameWrapper:B}=o(69741),E=({analyticsDataAttribute:e,contentType:t,dangerousHed:o,dangerousDek:a,date:l,hedTag:E,image:_,imageLabels:D,isAudioArticle:H,issueDate:N,rating:P,hasDekPaddingBottom:M,hideIssueDate:F,hideRubricItemSummary:L,hideSourceTagName:A,reviewsCount:R,rubric:V,shouldHideDekOnMobileView:W,shouldHidePublishDate:O,shouldHoldImageSpace:j,sourceTagName:U,url:G})=>{if(i.useEffect((()=>{d("SideBySideRatingsCard")}),[]),!G||!o)return null;const{medium:z}=n,q=W,K=_&&_.showImageWithoutLink,J=i.createElement(i.Fragment,null,i.createElement(b,{..._,shouldHoldImageSpace:j}),D&&D.length?D.map(((e,t)=>i.createElement(f,{key:t.toString()},e))):null);return i.createElement(h,{...e},_&&i.createElement(y,{onClick:()=>{K&&(window.location=G)}},K?J:i.createElement(w,{href:G},J),H&&i.createElement(m,null,i.createElement(u,null)),"gallery"===t&&i.createElement(c,{ButtonIcon:()=>i.createElement(p,null),inputKind:"text",isIconButton:!0,label:"icon",position:"left"})),i.createElement(S,null,i.createElement(C,{removePaddingOnMobileView:q,hasDekPaddingBottom:M},i.createElement($,null,!L&&V&&i.createElement(g,{name:V.name}),!A&&U&&i.createElement(B,null," ",`| From ${U}`),i.createElement(w,{href:G},i.createElement(k,{as:E,dangerouslySetInnerHTML:{__html:o}})),i.createElement(s,{lines:2,breakpoint:z},i.createElement(v,{dangerouslySetInnerHTML:{__html:a},shouldHideDekOnMobileView:W})),((e,t,o,a)=>{let r="";return!o&&a?r=a:!e&&t&&(r=t),r&&i.createElement(I,{dangerouslySetInnerHTML:{__html:r}})})(O,l,F,N))),P&&R?i.createElement(T,null,i.createElement(r,null),i.createElement(x,null,P," (",R,")")):null))};E.propTypes={analyticsDataAttribute:a.object,contentType:a.string,dangerousDek:a.string,dangerousHed:a.string.isRequired,date:a.string,hasDekPaddingBottom:a.bool,hedTag:a.string,hideIssueDate:a.bool,hideRubricItemSummary:a.bool,hideSourceTagName:a.bool,image:a.shape(l.propTypes),imageLabels:a.arrayOf(a.string),isAudioArticle:a.bool,issueDate:a.string,rating:a.number,reviewsCount:a.number,rubric:a.shape(g.propTypes),shouldHideDekOnMobileView:a.bool,shouldHidePublishDate:a.bool,shouldHoldImageSpace:a.bool,sourceTagName:a.string,url:a.string.isRequired},E.defaultProps={hasDekPaddingBottom:!0,hedTag:"h3",hideIssueDate:!0,hideRubricItemSummary:!1,isAudioArticle:!1,shouldHideDekOnMobileView:!1,shouldHidePublishDate:!0,shouldHoldImageSpace:!0},e.exports=E},17983:(e,t,o)=>{e.exports=o(53079)},69741:(e,t,o)=>{const{default:a}=o(51117),{BREAKPOINTS:i}=o(85326),{BaseText:r,BaseLink:n}=o(74327),{minScreen:s,calculateSpacing:l,getColorStyles:d,getDecoration:m}=o(79720),c=o(99956),u=a.div.withConfig({displayName:"SideBySideRatingsCardWrapper"})`
  display: flex;
  flex-direction: row;
`,p=a(n).withConfig({displayName:"Link"})``;p.defaultProps={colorToken:"colors.discovery.body.white.heading",linkStyle:"global"};const g=a.div.withConfig({displayName:"ImageWrapper"})`
  position: relative;
  width: 40%;

  ${s(i.md)} {
    width: 50%;
  }
`,h=a(c).withConfig({displayName:"Image"})`
  img {
    border-radius: ${({theme:e})=>m(e,"cardRadiusSm")};

    ${s(i.md)} {
      border-radius: ${({theme:e})=>m(e,"cardRadiusMd")};
    }

    ${s(i.lg)} {
      border-radius: ${({theme:e})=>m(e,"cardRadiusLg")};
    }
  }

  cursor: pointer;
`,y=a(r).withConfig({displayName:"Label"})`
  position: absolute;
  top: ${l(1)};
  left: ${l(1)};
  margin: 0 ${l(.5)} 0 0;
  border-radius: ${l(3)};
  padding: ${l(.5)} ${l(1)};

  ${({theme:e})=>d(e,"background","colors.discovery.body.brand.background")};

  ${s(i.md)} {
    margin: 0 ${l(1)} 0 0;
  }

  ${s(i.lg)} {
    top: ${l(2)};
    left: ${l(2)};
    padding: ${l(1)} ${l(2)};
  }
`;y.defaultProps={as:"div",colorToken:"colors.discovery.body.brand.heading",typeIdentity:"typography.definitions.globalEditorial.tags"};const b=a.div.withConfig({displayName:"ContentWrapper"})`
  border-radius: ${({theme:e})=>m(e,"cardRadiusSm")};
  padding: 0 0 0 ${l(2)};
  width: 60%;

  ${s(i.md)} {
    border-radius: ${({theme:e})=>m(e,"cardRadiusMd")};
    padding: 0 0 0 ${l(3)};
    width: 50%;
  }

  ${s(i.lg)} {
    border-radius: ${({theme:e})=>m(e,"cardRadiusLg")};
    padding: 0 0 0 ${l(4)};
  }
`,f=a.div.withConfig({displayName:"Content"})`
  ${({hasDekPaddingBottom:e,removePaddingOnMobileView:t})=>e?t?`\n        ${s(i.md)} {\n          padding: 0 0 ${l(2)};\n        }\n      `:`padding: 0 0 ${l(2)};`:"padding-bottom: 0;"}
`,w=a.div.withConfig({displayName:"Body"})``,S=a(r).withConfig({displayName:"Hed"})`
  margin: 0 0 ${l(1)};
`;S.defaultProps={as:"h3",colorToken:"colors.discovery.body.white.heading",typeIdentity:"typography.definitions.discovery.hed-core-secondary"};const C=a(r).withConfig({displayName:"Dek"})`
  ${({shouldHideDekOnMobileView:e})=>e&&`\n   display: none;\n   \n    ${s(i.md)} {\n      display: block;\n    }\n  `}
`;C.defaultProps={as:"div",colorToken:"colors.discovery.body.white.description",typeIdentity:"typography.definitions.discovery.description-core"};const $=a.div.withConfig({displayName:"MetaData"})`
  display: flex;
  flex-direction: row;
  align-items: center;
  height: ${l(4)};
`,k=a(r).withConfig({displayName:"Rating"})`
  margin: 0 ${l(1)};
`;k.defaultProps={as:"div",colorToken:"colors.discovery.body.white.accreditation",typeIdentity:"typography.definitions.globalEditorial.numerical-small"};const v=a(r).withConfig({displayName:"SideBySideRatingsSideBySideRatingsCardDate"})`
  display: block;
  align-self: center;
  margin-top: ${l(1)};
`;v.defaultProps={as:"time",colorToken:"colors.discovery.body.white.context-tertiary",typeIdentity:"typography.definitions.globalEditorial.context-tertiary"};const T=a(r).withConfig({displayName:"SourceTagNameWrapper"})`
  display: inline-block;
`;T.defaultProps={as:"div",colorToken:"colors.consumption.lead.standard.heading",typeIdentity:"typography.definitions.globalEditorial.context-primary"},e.exports={SideBySideRatingsCardWrapper:u,Link:p,ImageWrapper:g,Image:h,Label:y,ContentWrapper:b,Content:f,Body:w,Hed:S,Dek:C,MetaData:$,Rating:k,SideBySideRatingsCardDate:v,SourceTagNameWrapper:T}},5947:(e,t,o)=>{const a=o(45697),i=o(67294),{trackComponent:r}=o(40199),{asConfiguredComponent:n}=o(36380),s=o(32168),{EmbedWrapper:l,EmbedWrapperHed:d,EmbedWrapperDek:m,EmbedBody:c,GridWrapper:u}=o(97893),p=({body:e,copilotId:t,dangerousDek:o,dangerousHed:a,gridVariationForEmbed:n,isEmbedWrapperFullBleed:p,sectionTitleVariation:g,shouldUseConstrainedParagraph:h,shouldUseGridForEmbed:y,shouldUseGridWrapperForEmbed:b})=>{i.useEffect((()=>{r("VersoEmbed")}),[]);const f=s[g],w=u[n],S=i.createElement(c,{constrainPagragraph:h,body:e,className:"verso-embed-container",shouldDisableMaxWidth:!0}),C=i.createElement(i.Fragment,null,a&&i.createElement(d,{as:f,dangerousHed:a}),o&&i.createElement(m,{dangerouslySetInnerHTML:{__html:o}}));return i.createElement(i.Fragment,null,b&&i.createElement(w,null,i.createElement(i.Fragment,null,C,S)),y&&i.createElement(l,{copilotId:t,isEmbedWrapperFullBleed:p},C,S),!y&&!b&&i.createElement(i.Fragment,null,C,S))};p.propTypes={body:a.array,copilotId:a.string,dangerousDek:a.string,dangerousHed:a.string,gridVariationForEmbed:a.string,isEmbedWrapperFullBleed:a.bool,sectionTitleVariation:a.string,shouldUseConstrainedParagraph:a.bool,shouldUseGridForEmbed:a.bool,shouldUseGridWrapperForEmbed:a.bool},p.defaultProps={gridVariationForEmbed:"NarrowContentWithWideAdRail",isEmbedWrapperFullBleed:!1,sectionTitleVariation:"LineAboveLineBelowTextCenter",shouldUseGridForEmbed:!0,shouldUseGridWrapperForEmbed:!1},p.displayName="VersoEmbed",e.exports=n(p,"VersoEmbed")},46098:(e,t,o)=>{e.exports=o(5947)},84291:(e,t,o)=>{const a=o(67294),i=o(45697),{connector:r}=o(92078),n=o(91902),s=o(93906),l=o(8902),d={commerceEvents:o(81845),packageBundle:s,directoryBundle:s,destinationBundle:l,podcastBundle:o(45953),versoUniversalBundle:o(22967),magazineBundle:o(4642),versoFilterableBundle:o(39826)},{trackComponent:m}=o(40199),c=e=>{a.useEffect((()=>{m("BundlePage")}),[]);const{bundle:{namespace:t}}=e,o=d[t];return o&&"function"==typeof o?a.createElement(o,null):a.createElement(n,null)};c.propTypes={bundle:i.shape({namespace:i.string}).isRequired},e.exports=r(c,{keysToPluck:["bundle"]})},17626:(e,t,o)=>{e.exports=o(84291)},40270:(e,t,o)=>{const a=o(45697),i=o(67294),{connector:r}=o(92078),n=o(9855),s=o(8921),l=o(54617),d=o(88451),{PaymentGateway:m}=o(28576),c=o(4131),u=o(46647),{CommerceEventsPageWrapper:p,CommerceEventsHeader:g,CommerceEventsPageDisclaimer:h,CommerceEventsRCAPageDisclaimer:y}=o(47576),b=e=>{const{attributes:t,bundle:{affiliateDisclaimer:o,bundleBody:a,containers:r,dangerousBundleDek:b,isInvertedTheme:f,bundleTitle:w,hasDefaultAffiliateDisclaimer:S,hideAffiliateDisclaimer:C,lede:$,rcaDisclaimer:k},showBackgroundGradientColor:v,className:T,fullPageTheme:x="standard",shouldUseBundleHeader:I,shouldUseCommerceEventsHeader:B,showBookmark:E,spacingAboveAd:_}=e;return i.createElement(p,{...t,fullPageTheme:f?"inverted":x,className:T,showBackgroundGradientColor:v,hasBaseAds:!0,isInverted:f},E&&i.createElement(n,{analyticsType:"commerce-events-bundle"}),S&&!C&&i.createElement(h,{isInverted:f,disclaimerHtml:o}),B&&i.createElement(i.Fragment,null,i.createElement(g,{contentAlign:"center",isInverted:f},i.createElement("h1",null,w)),$&&i.createElement(d,{lede:$})),I&&i.createElement(d,{dangerousDek:b,hed:w,lede:$}),k&&i.createElement(y,{isInverted:f,disclaimerHtml:k}),a&&i.createElement(l,{body:a}),i.createElement(s,{containers:r,bundleProps:e,isInvertedTheme:f,hasStickyLinkBanner:!0}),i.createElement(m,{group:"ads"},i.createElement(c,{bottomSpacing:7,topSpacing:_},i.createElement(u,{position:"footer",shouldHoldSpace:!0}))))};b.propTypes={attributes:a.object,bundle:a.shape({affiliateDisclaimer:a.string,containers:a.arrayOf(a.object),dangerousBundleDek:a.string,hideAffiliateDisclaimer:a.bool,isInvertedTheme:a.bool,bundleBody:a.array,bundleTitle:a.string,lede:a.object,rcaDisclaimer:a.string,hasDefaultAffiliateDisclaimer:a.bool}).isRequired,className:a.string,featureFlags:a.object,fullPageTheme:a.oneOf(["standard","inverted"]),shouldUseBundleHeader:a.bool,shouldUseCommerceEventsHeader:a.bool,showBackgroundGradientColor:a.bool,showBookmark:a.bool,spacingAboveAd:a.number},b.defaultProps={shouldUseBundleHeader:!1,shouldUseCommerceEventsHeader:!0,showBookmark:!1},b.displayName="CommerceEventsBundlePage",e.exports=r(b,{keysToPluck:["bundle","featureFlags"]})},81845:(e,t,o)=>{const{asConfiguredComponent:a}=o(36380),i=o(40270);e.exports=a(i,"CommerceEventsBundlePage")},47576:(e,t,o)=>{const{default:a}=o(51117),{calculateSpacing:i,getColorStyles:r,getColorToken:n,getTypographyStyles:s,minScreen:l}=o(79720),{getPattern:d}=o(7595),{BREAKPOINTS:m}=o(85326),c=o(20886),{asConfiguredComponent:u}=o(36380),{Disclaimer:p}=o(5626),g=o(69756),{MultiPackageContainer:h}=o(42041),{FireworkEmbedContainer:y}=o(33481),{SectionTitleHed:b}=o(80577),f=a(c).withConfig({displayName:"CommerceEventsPageWrapper"})`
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
        ${({isInverted:e,theme:t})=>e?`color: ${n(t,"colors.background.brand")};\n              ${s(t,"typography.definitions.discovery.page-hed-section")} `:""}
      }
    }
  }
  ${({hasBackground:e,theme:t})=>e&&t&&d(t,"page-background")}
  .promo-box {
    border-top: none;
  }
`,w=a(g).withConfig({displayName:"CommerceEventsHeader"})`
  ${({isInverted:e,theme:t})=>e&&`\n    background: ${n(t,"colors.background.black")};\n    border-color: ${n(t,"colors.background.black")};\n    `}

  h1 {
    ${({theme:e})=>s(e,"typography.definitions.utility.assistive-text")}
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
    ${s("typography.definitions.globalEditorial.context-secondary")};
  }

  ${l(m.md)} {
    grid-column: 3 / span 8;
  }
`,C=a(S).withConfig({displayName:"CommerceEventsRCAPageDisclaimer"})`
  ${({theme:e})=>`${r(e,"background","colors.discovery.body.light.background")};\n  `}

  p {
    ${s("typography.definitions.consumptionEditorial.citation")};
    font-style: italic;
  }
`;e.exports={CommerceEventsPageWrapper:f,CommerceEventsHeader:w,CommerceEventsPageDisclaimer:S,CommerceEventsRCAPageDisclaimer:C}},56542:(e,t,o)=>{const a=o(94184),i=o(67294),r=o(45697),{connector:n}=o(92078),s=o(20886),{DestinationBundleBodyWrapper:l}=o(48785),d=o(8921),m=o(32803),c=o(54617),u=o(88451),p=o(46647),{PaymentGateway:g}=o(28576),h=o(9855),{trackComponent:y}=o(40199),b=e=>{i.useEffect((()=>{y("DestinationBundlePage")}),[]);const{attributes:t,bundle:{bundleBody:o,bundleTitle:r,containers:n,hierarchy:b,headerPosition:f,isDestinationBundle:w,lede:S,shouldEnableBodyReadMore:C},className:$,headerType:k,shouldDecorateHeader:v,shouldOverrideTypeToken:T,showBookmark:x,showHeaderOnTop:I}=e,B=b?b[b.length-1].name:"";return i.createElement(s,{...t,className:a("destination-bundle-page",$),hasBaseAds:!0},x&&i.createElement(h,{analyticsType:"destination-bundle"}),b&&i.createElement(m,{hierarchy:b}),i.createElement(u,{headerPosition:f,headerType:k,hed:r,isDestinationBundle:w,lede:S,shouldDecorateHeader:v,shouldOverrideTypeToken:T,showHeaderOnTop:I}),i.createElement(l,{shouldOverrideTypeToken:T},o&&i.createElement(c,{body:o,isCollapsible:C})),i.createElement(d,{containers:n,bundleProps:e,lowestHierarchy:B}),i.createElement(g,{group:"ads"},i.createElement(p,{position:"footer",shouldHoldSpace:!0})))};b.propTypes={attributes:r.object,bundle:r.object,className:r.string,featureFlags:r.object,headerType:r.string,shouldDecorateHeader:r.bool,shouldOverrideTypeToken:r.bool,showBookmark:r.bool,showHeaderOnTop:r.bool},b.defaultProps={headerType:"full-bleed-header",shouldDecorateHeader:!0,shouldOverrideTypeToken:!1,showBookmark:!1,showHeaderOnTop:!1},b.displayName="DestinationBundlePage",e.exports=n(b,{keysToPluck:["bundle","featureFlags"]})},8902:(e,t,o)=>{const a=o(56542),{asConfiguredComponent:i}=o(36380);e.exports=i(a,"DestinationBundlePage")},48785:(e,t,o)=>{const a=o(51117).default,{calculateSpacing:i,getTypographyStyles:r,getColorToken:n}=o(79720),{BREAKPOINTS:s}=o(85326),{BundleBodyContainer:l}=o(34240),d=a.div.withConfig({displayName:"DestinationBundleBodyWrapper"})`
  background-color: ${({theme:e})=>n(e,"colors.background.light")};
  padding-bottom: ${i(4)};

  .article__body {
    margin-bottom: 0;
  }

  .aricle__body div > p {
    margin-bottom: 0;
  }

  ${l} {
    color: ${({theme:e})=>n(e,"colors.consumption.body.standard.body")};
    ${({theme:e,shouldOverrideTypeToken:t})=>r(e,t?"typography.definitions.consumptionEditorial.subhed-aux-secondary":"typography.definitions.consumptionEditorial.description-core")}
  }

  ${l}

  p:first-child {
    margin-bottom: 0;
    padding-top: ${i(4)};

    @media (min-width: ${s.md}) {
      padding-top: ${i(5)};
    }
  }

  .button__icon-container {
    padding-left: ${i(.6)};
  }

  .button__label {
    ${({theme:e})=>r(e,"typography.definitions.utility.button-bulletin")};
  }
`;e.exports={DestinationBundleBodyWrapper:d}},34962:(e,t,o)=>{const a=o(67294),i=o(45697),{connector:r}=o(92078),n=o(59124),s=o(88363),l=o(46647),{PaymentGateway:d}=o(28576),{FilterableBundlePageWrapper:m}=o(294),{trackComponent:c}=o(40199),u=o(8921),p=e=>{a.useEffect((()=>{c("FilterableBundlePage")}),[]);const{attributes:t,bundle:o,bundle:{containers:i},navigation:r,className:p}=e;return a.createElement(m,{...t,className:p,hasBaseAds:!0},a.createElement(s,{bundle:o,navigation:r}),a.createElement(n,null),a.createElement(u,{containers:i,bundleProps:e,hasStickyLinkBanner:!0}),a.createElement(d,{group:"ads"},a.createElement(l,{position:"footer",shouldHoldSpace:!0})))};p.propTypes={attributes:i.object,bundle:i.object,className:i.string,featureFlags:i.object,navigation:i.shape({subchannelLinks:i.arrayOf(i.object)})},e.exports=r(p,{keysToPluck:["bundle","featureFlags","navigation"]})},39826:(e,t,o)=>{const{asConfiguredComponent:a}=o(36380),i=o(34962);e.exports=a(i,"FilterableBundlePage")},294:(e,t,o)=>{const a=o(51117).default,i=o(20886),{MultiPackageContainer:r}=o(42041),{getPattern:n}=o(7595),{createMultipackageContainerStyles:s}=o(61774),l=a(i).withConfig({displayName:"FilterableBundlePageWrapper"})`
  ${({theme:e})=>n(e,"page-background")};
  ${s(r)}
`;e.exports={FilterableBundlePageWrapper:l}},20835:(e,t,o)=>{const a=o(18446),i=o(45697),r=o(67294),{default:n}=o(45698),s=o(6811),{shouldRenderNothing:l}=o(28052),{connectDomain:d}=o(92078),m=d("payment"),c=d("featureFlags"),u=o(4131),p=o(7046),{getInterludePosition:g,reviewStrategies:h}=o(7086),y=o(46647),b=o(86982),{PaymentGateway:f}=o(28576),w=o(58878),S=o(85086),C=o(56851),{HomepageChannelBody:$,HomepageSummaryListAside:k}=o(47909),v=new n({a:function(e){const{isExternal:t,...o}=e;return{type:t?C:"a",props:o}},h2:function(e={}){return"sidebar:heading"===e.type?{type:w,props:e.props}:e},"inline-embed":S,blockquote:({props:e})=>({type:b,props:e})});function T(e){const t=e[0],o=e[1]||{},a="inline-embed"===t&&"callout:feature-large"===o.type,i="inline-embed"===t&&"callout:feature-medium"===o.type;return a||i||"ad"===t}function x(e,t){return`${e}-${t}`}class I{constructor({GeneralContentWrapper:e=(()=>null),FullBleedContentWrapper:t=(()=>null),RailContent:o=(()=>null),payment:a,featureFlags:i,interlude:r,shouldUsePaddingTopForHomePageBody:n}){this.interludeProps=r,this.interludePosition=r?.strategy&&g(r,h),this.GeneralContentWrapper=e,this.FullBleedContentWrapper=t,this.shouldUsePaddingTopForHomePageBody=n,this.RailContent=o,this.chunkCount=0,this.shouldRenderMidContent=!l("ads",a,i)}closeSmallGroup(e,t,o){let a=t;if(e.length>0){++this.chunkCount;const i=this.GeneralContentWrapper;a=[...t,r.createElement(i,{shouldUsePaddingTopForHomePageBody:this.shouldUsePaddingTopForHomePageBody,key:x("small-group",o)},r.createElement($,{className:"body__container article__body",shouldEnableDataJourneyHook:!1},v.convert(["div",{className:"body__inner-container"},...e])),r.createElement(k,null,r.createElement(p,null,this.RailContent(this.chunkCount))))]}return a}wrapInFullSizeContainer(e,t,o){const a=this.FullBleedContentWrapper;return[...t,r.createElement(a,{key:x("full",o)},r.createElement($,{className:"channel--body body__container",shouldEnableDataJourneyHook:!1},v.convert(e)))]}visit(e){const t=function(e){return function(e){return Array.isArray(e)&&"string"==typeof e[0]}(e)&&e[1]&&"object"==typeof e[1]&&!Array.isArray(e[1])?e.slice(2):e.slice(1)}(e);let o=[],a=[];return this.isSingleChunk=!t.some((e=>"ad"===e[0])),this.finalAdSet=!1,t.forEach(((e,t)=>{const[i]=e;if("ad"===i?this.shouldRenderMidContent&&(o=this.closeSmallGroup(a,o,t),a=[],o=[...o,r.createElement(u,{className:"full-bleed-ad row-mid-content-ad",key:x("ad",t)},r.createElement(f,{group:"ads"},r.createElement(y,{position:"mid-content",shouldDisplayLabel:!0,shouldHoldSpace:!0})))]):T(e)?(o=this.closeSmallGroup(a,o,t),a=[],o=this.wrapInFullSizeContainer(e,o,t)):a=[...a,e],this.interludePosition===t)if(T(e)||"ad"===i)o=[...o,r.createElement(s,{...this.interludeProps,isRightRail:!1})];else{const e=(({brand:e,interludeOverrideId:t,playerBase:o,isRailEligible:a,isTitleLinkDisabled:i})=>["inline-embed",{type:"cneinterlude",props:{brand:e,interludeOverrideId:t,playerBase:o,isRailEligible:a,isRightRail:!1,isTitleLinkDisabled:i}}])({...this.interludeProps,isRightRail:!1});a=[...a,e]}})),o=this.closeSmallGroup(a,o,"final"),this.finalAdSet=!0,o}}const B=({FullBleedContentWrapper:e,GeneralContentWrapper:t,RailContent:o,jsonml:a,payment:i,featureFlags:r,interlude:n,shouldUsePaddingTopForHomePageBody:s})=>new I({FullBleedContentWrapper:e,GeneralContentWrapper:t,RailContent:o,jsonml:a,payment:i,featureFlags:r,interlude:n,shouldUsePaddingTopForHomePageBody:s}).visit(a);B.propTypes={className:i.string,featureFlags:i.object,FullBleedContentWrapper:i.oneOfType([i.func,i.object]),GeneralContentWrapper:i.oneOfType([i.func,i.object]),interlude:i.object,jsonml:i.array.isRequired,payment:i.object,RailContent:i.func},e.exports=r.memo(m(c(B)),a),e.exports.Chunks=B},50521:(e,t,o)=>{const a=o(94184),i=o(45697),r=o(67294),n=o(9370),s=o(46647),l=o(15565),{connector:d}=o(92078),m=o(4131),{PaymentGateway:c}=o(28576),u=o(32803),p=o(8921),g=o(33570),h=o(48655),y=o(61784),b=o(85622),f=o(20835),w=o(42820),S=o(26291),{trackComponent:C}=o(40199),{HomepageWrapper:$,HomepageHiddenContent:k,HomepageHeader:v,HomepageSubHeader:T,HomepageBodyWrapperGrid:x,HomePageGridNarrowContentWithWideAdRail:I,HomePageDisclaimerWrapper:B,HomePageDisclaimer:E,HomePageDisclaimerBorder:_,HomepageBundleBody:D,HomepageSectionTitle:H,BreadcrumbTrailComponent:N}=o(47909),P=o(88451),M=o(54617),F=e=>{r.useEffect((()=>{C("HomePage")}),[]);const{attributes:t,bundle:{bundleBody:o,contributors:i,dangerousBundleDek:d,bundleTitle:F,containers:L,hideAffiliateDisclaimer:A,hasDefaultAffiliateDisclaimer:R,hierarchy:V,homepagePromoUnitOrder:W=[],isSubChannel:O,paginatedPage:j,publishDate:U,sponsoredContentHeaderProps:G,shouldEnableSubNavigation:z,shouldUseContentHeader:q,showDisclaimer:K,isSponsored:J,lede:Z,seoHiddenHeader:Q,showBreadCrumb:Y,hasGridFourColumnsLayout:X,headerChipLinks:ee,footerChipLinks:te,dangerousMoreBeautyText:oe,affiliateDisclaimer:ae},backgroundColorSettingForNewsletter:ie,channelItems:{list:re=null,searchUrl:ne=""}={},channelFilter:se=null,channelItemsTotal:le=null,className:de,isPaddingRequired:me,dispatch:ce,featureFlags:{hideHomepageHeader:ue,excludedParams:pe,showBundleBodyOnChannels:ge,shouldRemoveBackgroundColor:he},hasBackground:ye=!1,hasFullBleedBackground:be=!1,hasReducedMargin:fe=!1,headerIcon:we=null,tickerMarginTopType:Se="small",hideErrorTextPadding:Ce=!1,hasVersoFeaturesReducedMargin:$e=!1,isNewsletterDisclaimerCenterAligned:ke=!1,shouldHideSidePadding:ve=!1,fullPageTheme:Te="standard",navigation:{subchannelLinks:xe,hasChannelNavigation:Ie},shouldCenterBundleBodyContent:Be,shouldHidePadding:Ee,shouldHidePaddingBottom:_e=!1,shouldShowChannelFilter:De=!1,shouldShowFooterAdPadding:He=!1,shouldUseSectionTitle:Ne=!1,showBundleBody:Pe=!1,showSearchFilter:Me=!1,hasDisclaimerBackground:Fe=!0,hasDisclaimerBorderBottom:Le=!1,showSubChannelHed:Ae=!1,spacingAboveAd:Re,shouldUseBundleHeader:Ve=!1,shouldOverrideColorToken:We=!1,hasTopStory:Oe=!1,hasEvenSpacing:je=!1,shouldHideAds:Ue=!1}=e;let Ge=de;Ge=me&&Ge?Ge.replace("ad--mid-content","ad--mid-content-with-padding"):de;const ze=L.filter((e=>W.indexOf(e.template)<0)),qe=ze.find((e=>"verso-river"===e.template)),[Ke,Je]=r.useState([]),Ze=L.some((({template:e})=>"verso-pim-collection"===e)),Qe=!Ze;r.useEffect((()=>{if(Ze){const e=window?.location?.pathname,t=e.replace("/","").split("/"),o=t.shift(),a=[],i=t.map(((e,t)=>(a.push(e),{name:e.replaceAll("-"," "),slug:0===t?`/${o}`:`/${o}/${a.join("/")}`}))).splice(1);Je(i)}}),[Ze]);const Ye=h.NarrowContentWithWideAdRail;if(qe&&(re&&re.length?qe.items=re:qe.noChannelItems=!0,ne&&(qe.searchUrl=ne),le&&(qe.totalResults=le),se&&(qe.filter=se)),pe&&"undefined"!=typeof URLSearchParams){const e=new URLSearchParams(window.location.search);pe.forEach((t=>e.delete(t)));const t=""!==e.toString()?`${window.location.pathname}?${e.toString()}`:window.location.pathname;window.history.replaceState({},document.title,t)}const Xe=F||d;ce({type:"SET_KEY",key:"isHomepage",value:!0});const et=Be?x:I;return r.createElement($,{...t,className:a("homepage",Ge),additionalNavigation:Ie?r.createElement(l,null):null,fullPageTheme:Te,hasBackground:ye,hasFullBleedBackground:be,hasBaseAds:Qe,hideHeader:Ie||Oe,hideErrorTextPadding:Ce,isNewsletterDisclaimerCenterAligned:ke,shouldHideSidePadding:ve,shouldHidePadding:Ee||Oe,shouldOverrideColorToken:We,backgroundColorSettingForNewsletter:ie,shouldHidePaddingBottom:_e,shouldShowFooterAdPadding:He,isHeroAdVisible:!Oe,hasEvenSpacing:je,shouldHideAds:Ue,shouldScrollToTopStory:Oe},Ke&&Ze&&r.createElement(N,{className:"plp-storefornt_breadcrumb",hierarchy:Ke,shouldRemoveBackgroundColor:!0,shouldUseContentHeaderColorForLink:!1,hasMinimalVerticalSpacing:!0,separatorIcon:{name:"Chevron",type:"thin"}}),J&&r.createElement(y,{...G,className:"light-theme"}),V&&V.length>1&&Y&&r.createElement(u,{hierarchy:V,shouldRemoveBackgroundColor:he,shouldUseContentHeaderColorForLink:q}),Q&&r.createElement(k,null,Q),!ue&&Xe&&!q&&(Ve&&!Z||!Ve)&&r.createElement(v,{dangerousHed:F,subHed:Ae&&O?null:d,lede:Z,toggleChipsWithLink:ee,shouldEnableSubNavigation:z,type:"header"}),!ue&&Xe&&q&&!Ve&&r.createElement(w,{contributors:i,dangerousHed:F,dangerousDek:d,publishDate:U,showBreadCrumb:Y}),Ve&&Xe&&!q&&Z&&r.createElement(P,{contributors:i,dangerousDek:d,hed:F,lede:Z}),Ne&&Xe&&!q&&!Ve&&r.createElement(H,{dangerousHed:F,dangerousDek:d,image:we,hasDividerAbove:!1,isFeatured:!0,shouldUseAlternateHedColor:!0}),Pe&&o&&r.createElement(D,null,r.createElement(M,{body:o})),R&&!A&&r.createElement(B,{hasGridFourColumnsLayout:X,hasDisclaimerBackground:Fe},r.createElement(E,{disclaimerHtml:ae}),Le&&r.createElement(_,null)),ge&&1===j&&o&&r.createElement(f,{FullBleedContentWrapper:et,GeneralContentWrapper:et,shouldUsePaddingTopForHomePageBody:q,RailContent:()=>r.createElement(c,{group:"ads"},r.createElement(s,{position:"rail"})),jsonml:o}),xe?.length>0&&r.createElement(S,{links:xe,hasBorders:!0,isCentered:!0,isSlim:!0}),O&&Ae&&!ue&&Xe&&!q&&r.createElement(T,{showSubChannelHed:Ae,dangerousHed:F,subHed:d,lede:Z,toggleChipsWithLink:ee,"data-testid":"HomepageSubHeader",type:"header"}),Me&&r.createElement(b,{url:ne}),De&&r.createElement(g.Inverted,{storyCount:le||0}),r.createElement(p,{containers:ze,bundleProps:e,hasVersoFeaturesReducedMargin:$e,tickerMarginTopType:Se,hasReducedMargin:fe,hasEvenSpacingMultiPackageRow:je}),te&&te.length>0&&r.createElement(v,{dangerousHed:oe,hasMinimalVerticalPadding:!0,toggleChipsWithLink:te,className:"footer-toggle-chip-links",type:"footer",hedTag:"h2"}),K&&r.createElement(n,{ContentWrapper:Ye}),!Ue&&r.createElement(c,{group:"ads"},r.createElement(m,{bottomSpacing:7,topSpacing:Re},r.createElement(s,{position:"footer",shouldHoldSpace:!0}))))};F.propTypes={attributes:i.object,backgroundColorSettingForNewsletter:i.string,bundle:i.shape({affiliateDisclaimer:i.string,bundleBody:i.array,bundleTitle:i.string,containers:i.arrayOf(i.object),contributors:i.object,dangerousBundleDek:i.string,hideAffiliateDisclaimer:i.bool,hierarchy:i.array,homepagePromoUnitOrder:i.arrayOf(i.string),paginatedPage:i.number,seoHiddenHeader:i.string,showBreadCrumb:i.bool,showDisclaimer:i.bool,shouldEnableSubNavigation:i.bool,shouldUseContentHeader:i.bool,sponsoredContentHeaderProps:i.object,isSubChannel:i.bool,isSponsored:i.bool,lede:i.object,hasGridFourColumnsLayout:i.bool,headerChipLinks:i.array,footerChipLinks:i.array,dangerousMoreBeautyText:i.string,publishDate:i.string,hasTopStory:i.bool,hasDefaultAffiliateDisclaimer:i.bool}).isRequired,bundleTitle:i.string,channelFilter:i.string,channelItems:i.shape({list:i.array,searchUrl:i.string}),channelItemsTotal:i.number,className:i.string,dangerousBundleDek:i.string,dispatch:i.func,featureFlags:i.object,fullPageTheme:i.oneOf(["standard","inverted"]),hasBackground:i.bool,hasDisclaimerBackground:i.bool,hasDisclaimerBorderBottom:i.bool,hasEvenSpacing:i.bool,hasFullBleedBackground:i.bool,hasReducedMargin:i.bool,hasTopStory:i.bool,hasVersoFeaturesReducedMargin:i.bool,headerIcon:i.object,hideErrorTextPadding:i.bool,isNewsletterDisclaimerCenterAligned:i.bool,isPaddingRequired:i.bool,lede:i.object,navigation:i.shape({subchannelLinks:i.arrayOf(i.object),hasChannelNavigation:i.bool}).isRequired,newsletter:i.object,shouldCenterBundleBodyContent:i.bool,shouldHideAds:i.bool,shouldHidePadding:i.bool,shouldHidePaddingBottom:i.bool,shouldHideSidePadding:i.bool,shouldOverrideColorToken:i.bool,shouldShowChannelFilter:i.bool,shouldShowFooterAdPadding:i.bool,shouldUseBundleHeader:i.bool,shouldUseSectionTitle:i.bool,showBundleBody:i.bool,showSearchFilter:i.bool,showSubChannelHed:i.bool,spacingAboveAd:i.number,tickerMarginTopType:i.oneOf(["small","none","large"])},F.displayName="HomePage",e.exports=d(F,{keysToPluck:["bundle","channelFilter","channelItems","channelItemsTotal","featureFlags","navigation","newsletter","hasTopStory"]})},91902:(e,t,o)=>{const{asConfiguredComponent:a}=o(36380),i=o(50521);e.exports=a(i,"HomePage")},56761:(e,t,o)=>{const a=o(67294),i=o(45697),{useIntl:r}=o(5917),{connector:n}=o(92078),s=o(8921),l=o(54617),d=o(88451),{MagazineBundlePageWrapper:m,ButtonContainer:c,MultiPackageGrid:u}=o(59592),{trackComponent:p}=o(40199),g=o(48655),h=o(7279),{PaymentGateway:y}=o(28576),b=o(46647),f=o(7046),w=o(57057).Z,S=e=>{a.useEffect((()=>{p("MagazineBundlePage")}),[]);const{attributes:t,bundle:{containers:o=[],bundleTitle:i,dangerousBundleDek:n,bundleBody:S,relatedBundles:C={}},className:$}=e,{prevBundle:k,nextBundle:v}=C,T=k?.uri||v?.uri,{formatMessage:x}=r(),[I,...B]=o,E="verso-ticker"===I?.template,_=E?[{},...B]:o;return a.createElement(m,{...t,className:$},a.createElement(d,{dangerousDek:i,hed:x(w.magazineHeading),subHed:n}),S&&a.createElement(l,{body:S}),T&&a.createElement(c,{"data-testid":"nav_button_container"},a.createElement(h,{inputKind:"link",btnStyle:k?.uri?"filled":"text",label:x(w.previousButton),href:k?.uri&&`/${k?.uri}`,isLinkDisabled:!k?.uri}),a.createElement(h,{inputKind:"link",btnStyle:v?.uri?"filled":"text",label:x(w.nextButton),href:v?.uri&&`/${v?.uri}`,isLinkDisabled:!v?.uri})),E&&a.createElement(s,{containers:[I],bundleProps:e}),a.createElement(u,{as:g.ContentWithAdRail},a.createElement(s,{containers:_,bundleProps:e}),a.createElement(f,null,a.createElement("aside",null,a.createElement(y,{group:"ads"},a.createElement(b,{position:"rail",shouldHoldSpace:!0}))))),a.createElement(y,{group:"ads"},a.createElement(b,{position:"footer",shouldHoldSpace:!0})))};S.propTypes={attributes:i.object,bundle:i.object,className:i.string,featureFlags:i.object},e.exports=n(S,{keysToPluck:["bundle","featureFlags"]})},4642:(e,t,o)=>{e.exports=o(56761)},59592:(e,t,o)=>{const{default:a,css:i}=o(51117),r=o(20886),{BodyWrapper:n}=o(81717),{AssetEmbedWrapper:s}=o(42158),{SummaryListWrapper:l}=o(41849),{BREAKPOINTS:d}=o(85326),{getTypographyStyles:m,getColorStyles:c,calculateSpacing:u,minScreen:p,maxScreen:g}=o(79720),{BundleHeaderDekText:h,BundleHeaderHed:y}=o(80957),{CaptionWrapper:b,CaptionText:f}=o(5481),{PromoBoxButtonPrimary:w}=o(38520),{maxThresholds:S}=o(28657),{PromoBoxWrapper:C}=o(42041),{SummaryRiverWrapper:$}=o(3183),{ResponsiveCartoonCTA:k,ResponsiveCartoonCredit:v}=o(94007),T=a(r).withConfig({displayName:"MagazineBundlePageWrapper"})`
  ${n} {
    ${s} {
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
  ${l} {
    .summary-item--layout-placement-side-by-side {
      .summary-item__hed {
        @media (min-width: ${d.md}) {
          ${m("typography.definitions.discovery.hed-core-primary")}
        }
      }
    }
  }

  ${l},${$} {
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

  ${w} {
    ${c("color","colors.interactive.base.black")};
  }

  ${C} {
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
`;e.exports={ButtonContainer:x,MultiPackageGrid:I,MagazineBundlePageWrapper:T}},57057:(e,t,o)=>{const a=o(5917);t.Z=(0,a.defineMessages)({magazineHeading:{id:"MagazineBundlePage.magazineHeading",defaultMessage:"The Magazine",description:"Heading for magazine bundle page",isConfigurable:!0},nextButton:{id:"MagazineBundlePage.nextButton",defaultMessage:"Next",description:"Text for next button in magazine bundle page",isConfigurable:!0},previousButton:{id:"MagazineBundlePage.previousButton",defaultMessage:"Previous",description:"Text for previous button in magazine bundle page",isConfigurable:!0}})},34565:(e,t,o)=>{const a=o(67294),i=o(45697),{connector:r}=o(92078),n=o(8921),s=o(54617),l=o(88451),d=o(15565),m=o(46647),{PaymentGateway:c}=o(28576),{PackageBundlePageWrapper:u,PackageBundlePageSubchannelNavigation:p}=o(64789),{trackComponent:g}=o(40199),h=e=>{a.useEffect((()=>{g("PackageBundlePage")}),[]);const{attributes:t,bundle:{containers:o,dangerousBundleDek:i,directoryCategories:r,bundleTitle:h,lede:y,bundleBody:b,isDirectoryBundle:f,hideDirectoryAd:w},navigation:{hasChannelNavigation:S,subchannelLinks:C},className:$}=e;return a.createElement(u,{...t,additionalNavigation:S?a.createElement(d,null):null,className:$,hasBaseAds:!0},a.createElement(l,{dangerousDek:i,hed:h,lede:y,isDirectoryBundle:f,directoryCategories:r}),C?.length>0&&a.createElement(p,{links:C,hasBorders:!0,isCentered:!0,isSlim:!0}),f&&!w&&a.createElement(c,{group:"ads"},a.createElement(m,{position:"mid-content",shouldHoldSpace:!0,shouldDisplayLabel:!0})),b&&a.createElement(s,{body:b}),a.createElement(n,{containers:o,bundleProps:e,hasStickyLinkBanner:!0}),a.createElement(c,{group:"ads"},a.createElement(m,{position:"footer",shouldHoldSpace:!0})))};h.propTypes={attributes:i.object,bundle:i.object,className:i.string,featureFlags:i.object,navigation:i.shape({hasChannelNavigation:i.bool,subchannelLinks:i.arrayOf(i.object)})},e.exports=r(h,{keysToPluck:["bundle","featureFlags","newsletter","navigation"]})},93906:(e,t,o)=>{e.exports=o(34565)},64789:(e,t,o)=>{const a=o(51117).default,{BREAKPOINTS:i}=o(85326),{calculateSpacing:r,minScreen:n}=o(79720),{SummaryCollectionGridSectionTitle:s}=o(84105),l=o(20886),d=o(26291),{getPattern:m}=o(7595),{RubricLink:c}=o(7320),{maxThresholds:u}=o(28657),{NewsletterSubscribeFormWrapper:p}=o(42793),g=a(l).withConfig({displayName:"PackageBundlePageWrapper"})`
  ${s} {
    margin-top: ${r(2)};
  }

  ${n(i.md)} {
    ${s} {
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
`;e.exports={PackageBundlePageWrapper:g,PackageBundlePageSubchannelNavigation:h}},97929:(e,t,o)=>{const a=o(67294),{useIntl:i}=o(5917),r=o(45697),{default:n}=o(45698),{connector:s}=o(92078),l=o(46647),{PaymentGateway:d}=o(28576),m=o(4131),{trackComponent:c}=o(40199),u=o(8921),p=o(36125),g=o(86982),h=o(85086),{processLinks:y,processSidebarHeadings:b}=o(54436),f=o(83074).Z,{PodcastDetailPageWrapper:w,PodcastDetailBodyWrapperGrid:S,PodcastDetailChannelBody:C,PodcastRecircContextualHeader:$,PodcastDetailPageRecircItem:k,PodcastDetailPageGrid:v,PodcastDetailPageRecircWrapper:T,DekWrapper:x,PodcastDetailContentHeader:I,DekClamp:B,Dek:E}=o(91547),_=new n({a:y,h2:b,"inline-embed":h,blockquote:({props:e})=>({type:g,props:e})}),D=e=>{a.useEffect((()=>{c("PodcastDetailedPage")}),[]);const{formatMessage:t}=i(),{attributes:o,bundle:{id:r,bundleBody:n,dangerousBundleDek:s,bundleTitle:g,containers:h,bundleRubric:y,lede:b,paginatedPage:D,podcastPagePrimaryCta:H,podcastPagePrimaryCtaLabel:N,podcastContentHeaderTheme:P},fullPageTheme:M="standard",contentHeaderVariation:F,spacingAboveAd:L}=e;let A,R,V={};h.forEach((e=>{"verso-features"===e.template?R=e:"verso-river"===e.template?A=e:"verso-podcast-recirc"===e.template&&(V=e)}));const W=V.items&&V.items.length?V.items[0]:"",O=p[F]||p,j=a.createElement(E,{dangerouslySetInnerHTML:{__html:s}});return a.createElement(w,{...o,fullPageTheme:M,hasBaseAds:!0,hasFooterAd:!1,podcastContentHeaderTheme:P},1===D&&a.createElement(a.Fragment,null,a.createElement(I,{as:O,lede:b,rubric:y,dangerousHed:g,podcastPagePrimaryCta:H,podcastPagePrimaryCtaLabel:N,externalLinks:R?.items,theme:P,publishDate:""}),a.createElement(x,null,a.createElement(B,{lines:4,isCollapsible:!0,breakpoint:"xxxl"},j)),n&&a.createElement(S,{key:`podcast-detail${r}`},a.createElement(C,{className:"body__container article__body"},_.convert([...n]))),a.createElement(d,{group:"ads"},a.createElement(m,{bottomSpacing:7,topSpacing:L},a.createElement(l,{position:"mid-content",shouldDisplayLabel:!0,shouldHoldSpace:!0}))),W&&a.createElement(v,null,a.createElement(T,null,a.createElement($,null,t(f.contextualHeader)),a.createElement(k,{dangerousDek:W.dangerousDek,dangerousHed:W.dangerousHed,rubric:W.rubric,image:W.image,hasBorder:!1,url:W.url,contextualHeader:t(f.contextualHeader)})))),A&&A.items.length>0&&a.createElement(a.Fragment,null,a.createElement(v,null,a.createElement(u,{containers:[A],bundleProps:e,hasVersoFeaturesReducedMargin:!1,hasReducedMargin:!1}))),a.createElement(d,{group:"ads"},a.createElement(m,{bottomSpacing:7,topSpacing:7},a.createElement(l,{position:"footer",shouldHoldSpace:!0}))))};D.propTypes={attributes:r.object,bundle:r.shape({id:r.string,bundleBody:r.array,bundleTitle:r.string,bundleRubric:r.object,containers:r.arrayOf(r.object),dangerousBundleDek:r.string,lede:r.object,paginatedPage:r.number,podcastPagePrimaryCta:r.string,podcastPagePrimaryCtaLabel:r.string,podcastContentHeaderTheme:r.string}).isRequired,contentHeaderVariation:r.string,fullPageTheme:r.oneOf(["standard","inverted"]),spacingAboveAd:r.number,theme:r.string},D.defaultProps={contentHeaderVariation:"PodcastContentHeader",theme:"standard"},e.exports=s(D,{keysToPluck:["bundle","featureFlags"]})},45953:(e,t,o)=>{const{asConfiguredComponent:a}=o(36380),i=o(97929);e.exports=a(i,"PodcastDetailedPage")},91547:(e,t,o)=>{const{default:a,css:i}=o(51117),{calculateSpacing:r,minScreen:n,maxScreen:s,getColorToken:l,getTypographyStyles:d}=o(79720),m=o(94753),{getPattern:c}=o(7595),{BREAKPOINTS:u}=o(85326),{BasePageMainContent:p}=o(90079),g=o(22068),h=o(20886),{BaseText:y}=o(73049),{maxThresholds:b}=o(28657),f=o(94806),w=o(44031),{SummaryListWrapper:S}=o(41849),{SummaryRiverSection:C,SummaryRiverTitleWrapper:$}=o(3183),{SummaryItemHedLink:k,SummaryItemAssetContainer:v,SummaryItemContent:T,SummaryItemContextualHeader:x,SummaryItemRubric:I}=o(88269),{SummaryItemImageLink:B}=o(86726),{SummaryItemCTAPodcastWrapper:E}=o(21739),{SummaryItemHedBase:_}=o(27853),{universalGridCore:D}=o(61774),{applyGridSpacing:H}=o(62470),N=o(48655),{GridItem:P}=o(14134),{ContentHeaderAccreditation:M}=o(19658),{PodcastContentHeaderDivider:F}=o(32279),{RubricName:L}=o(7320),A=a(m).withConfig({displayName:"PodcastDetailChannelBody"})`
  grid-column: 1/-1;
  margin-bottom: 1rem;

  ${n(u.md)} {
    grid-column: 3 / span 8;
  }
`,R=a("div").withConfig({displayName:"PodcastDetailContentHeader"})``,V=a("div").withConfig({displayName:"PodcastDetailBodyWrapperGrid"})`
  ${D()}
  ${H("padding")}
    padding-bottom: ${r(2)};
`,W=a("div").withConfig({displayName:"DekWrapper"})`
  ${D()}
  ${H("padding")}
  padding-top:${r(5)};

  > * {
    grid-column: 1 / -1;
    margin-top: ${r(2)};
    margin-bottom: ${r(2)};
  }

  a,
  a:not(.button):link {
    color: ${l("colors.consumption.body.standard.link")};
  }

  a:not(.button):hover {
    color: ${l("colors.consumption.lead.standard.link-hover")};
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
      ${s(`${b.md}px`)} {
        width: 100%;
      }
    `}
`,j=a("div").withConfig({displayName:"Dek"})``,U=a(h).withConfig({displayName:"PodcastDetailPageWrapper"})`
  ${({podcastContentHeaderTheme:e})=>"inverted"===e&&i`
      ${M} {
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
`,G=a("div").withConfig({displayName:"PodcastDetailPageRecircWrapper"})`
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

    ${L} {
      color: ${l("colors.discovery.body.white.context-signature")};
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
`,z=a(w.PodcastRecirc).withConfig({displayName:"PodcastDetailPageRecircItem"})`
  ${k} {
    &::after {
      border-bottom: 0;
    }
  }
  > ${P} {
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
    ${C}:first-child ${S}::before {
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
      ${_} {
        ${({theme:e})=>d(e,"typography.definitions.discovery.hed-core-primary")};
      }
    }
    ${$} {
      ${H("padding")};
      margin-bottom: 0;
      padding: ${r(8)} ${r(6)}
        ${r(8)} ${r(6)};
    }
  }
`,K=a(N.NoMargins).withConfig({displayName:"PodcastDetailPageGrid"})`
  > ${P} {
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
`;J.defaultProps={as:"div",colorToken:"colors.discovery.body.white.description",typeIdentity:"typography.definitions.globalEditorial.context-primary"},e.exports={PodcastDetailPageWrapper:U,PodcastDetailBodyWrapperGrid:V,PodcastDetailChannelBody:A,PodcastDetailContentHeader:R,PodcastRecircContextualHeader:J,PodcastDetailPageRecircWrapper:G,PodcastDetailPageSummaryRiver:q,PodcastDetailPageRecircItem:z,PodcastDetailPageGrid:K,DekWrapper:W,Dek:j,DekClamp:O}},57073:(e,t,o)=>{const a=o(51117).default,{calculateSpacing:i,getColorToken:r,getTypographyStyles:n,minScreen:s,minMaxScreen:l}=o(79720),d=o(17272),m=o(48655),{BREAKPOINTS:c}=o(85326),{asConfiguredComponent:u}=o(36380),{Disclaimer:p}=o(5626),g=a.section.withConfig({displayName:"Wrapper"})`
  ${({hasPadding:e})=>e?`padding: ${i(4)} 0 ${i(4)};`:""}
`,h=a.section.withConfig({displayName:"ItemsInfo"})`
  ${({theme:e})=>n(e,"typography.definitions.globalEditorial.tags")};

  display: flex;
  justify-content: center;
  padding: ${i(1)};
`,y=a(m.EvenFour).withConfig({displayName:"AutomatedPLPGrid"})`
  &.grid-even.grid-items-4 {
    ${s(c.md)} {
      grid-template-columns: repeat(4, 1fr);
    }
  }

  &.grid-even {
    padding-right: ${i(4)};
    padding-left: ${i(4)};
    ${l(0,c.md)} {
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
`,w=a(u(p.TextCenterNoTopRule,"Disclaimer")).withConfig({displayName:"ProductShopPageDisclaimer"})`
  p {
    ${n("typography.definitions.globalEditorial.context-secondary")};
  }
`;e.exports={Wrapper:g,ItemsInfo:h,ProductsShopHeader:b,AutomatedPLPGrid:y,PaginationModalWrapper:f,ProductShopPageDisclaimer:w}},55832:(e,t,o)=>{const a=o(67294),i=o(45697),{connector:r}=o(92078),n=o(8921),s=o(46647),{PaymentGateway:l}=o(28576),{UniversalBundlePageWrapper:d}=o(40415),{componentsMapper:m}=o(20466),{trackComponent:c}=o(40199),u=e=>{a.useEffect((()=>{c("UniversalBundlePage")}),[]);const{attributes:t,bundle:o,bundle:{containers:i},navigation:r,className:u,universalLayout:p,componentConfig:g}=e,h=(m[p]||m.default).header,y=g?.BundleHeader?.settings?.isInverted||!1;return a.createElement(d,{...t,className:u,hasBaseAds:!0},(b=h)&&"function"==typeof b&&a.createElement(h,{bundle:o,navigation:r,isInverted:y}),a.createElement(n,{containers:i,bundleProps:e,hasStickyLinkBanner:!0}),a.createElement(l,{group:"ads"},a.createElement(s,{position:"footer",shouldHoldSpace:!0})));var b};u.propTypes={attributes:i.object,bundle:i.object,className:i.string,componentConfig:i.object,featureFlags:i.object,navigation:i.shape({subchannelLinks:i.arrayOf(i.object)}),universalLayout:i.string},u.defaultProps={universalLayout:"default"},e.exports=r(u,{keysToPluck:["bundle","featureFlags","newsletter","navigation","universalLayout","componentConfig"]})},20466:function(e,t,o){var a=this&&this.__importDefault||function(e){return e&&e.__esModule?e:{default:e}};Object.defineProperty(t,"__esModule",{value:!0}),t.componentsMapper=void 0;const i=a(o(88363)),r=o(22986);t.componentsMapper={default:{header:i.default},"tentpole-events":{header:r}}},22967:(e,t,o)=>{const{asConfiguredComponent:a}=o(36380),i=o(55832);e.exports=a(i,"UniversalBundlePage")},40415:(e,t,o)=>{const a=o(51117).default,i=o(20886),{MultiPackageContainer:r}=o(42041),{getPattern:n}=o(7595),{createMultipackageContainerStyles:s}=o(61774),l=a(i).withConfig({displayName:"UniversalBundlePageWrapper"})`
  ${({theme:e})=>n(e,"page-background")};
  ${s(r)}
`;e.exports={UniversalBundlePageWrapper:l}},22986:(e,t,o)=>{const a=o(45697),i=o(67294),r=o(54617),{HomePageDisclaimerWrapper:n,HomePageDisclaimer:s}=o(47909),{trackComponent:l}=o(40199),{TentpoleHeaderHed:d,TentpoleHeaderGrid:m,TentpoleHeaderGridCol:c,TentpoleHeaderSection:u,TentpoleHeaderDekText:p,TentpoleHeaderWrapper:g}=o(15109),h=e=>{const{bundle:{bundleBody:t,dangerousBundleDek:o,bundleTitle:a,showDisclaimer:h,hasDefaultAffiliateDisclaimer:y,hideAffiliateDisclaimer:b,lede:f},isInverted:w}=e;return i.useEffect((()=>{l("TentpoleHeader")}),[]),i.createElement(g,null,f&&i.createElement(u,{lede:f,captionWidth:"fullbleed",hideLedeCaption:!0}),i.createElement(m,{isInverted:w},i.createElement(c,null,a&&i.createElement(d,{dangerouslySetInnerHTML:{__html:a},isInverted:w}),o&&i.createElement(p,{dangerouslySetInnerHTML:{__html:o},isInverted:w}),y&&!b&&h&&i.createElement(n,null,i.createElement(s,null)))),t&&i.createElement(r,{body:t}))};h.propTypes={bundle:a.object,isInverted:a.bool},h.defaultProps={isInverted:!1},h.displayName="TentpoleHeader",e.exports=h},15109:(e,t,o)=>{const{default:a}=o(51117),{calculateSpacing:i,minScreen:r,getColorToken:n}=o(79720),{BREAKPOINTS:s}=o(85326),{applyGridSpacing:l,cssVariablesGrid:d}=o(62470),{BaseText:m}=o(74327),c=o(32554),u=a.div.withConfig({displayName:"TentpoleHeaderWrapper"})`
  margin-bottom: ${i(4)};
`,p=a.header.withConfig({displayName:"TentpoleHeaderGrid"})`
  ${d()}

  display: grid;
  grid-column: 1;
  grid-row: 1;
  grid-template-columns: repeat(4, 1fr);
  ${r(s.lg)} {
    grid-template-columns: repeat(12, 1fr);
  }
  column-gap: var(--grid-gap);
  z-index: 1;
  width: 100%;
  row-gap: var(--grid-gap);
  ${l("padding")};

  ${({isInverted:e,theme:t})=>e&&`\n      background: ${n(t,"colors.consumption.lead.inverted.background")};\n    `}
`,g=a.div.withConfig({displayName:"TentpoleHeaderGridCol"})`
  grid-column: 1 / -1;
  text-align: center;
  ${r(s.lg)} {
    grid-column: 4 / -4;
  }
`,h=a(c).withConfig({displayName:"TentpoleHeaderSection"})``,y=a(m).withConfig({displayName:"TentpoleHeaderHed"})`
  margin-top: ${i(4)};
  margin-bottom: ${i(4)};

  ${({isInverted:e,theme:t})=>e&&`\n      color: ${n(t,"colors.consumption.lead.inverted.heading")} !important;\n    `}
`;y.defaultProps={as:"h1",colorToken:"colors.consumption.body.standard.body",typeIdentity:"typography.definitions.discovery.page-hed-section"};const b=a(m).withConfig({displayName:"TentpoleHeaderDekText"})`
  margin-bottom: ${i(1)};
  ${({isInverted:e,theme:t})=>e&&`\n      color: ${n(t,"colors.consumption.lead.inverted.heading")};\n      margin-bottom: ${i(4)};\n    `}
`;b.defaultProps={colorToken:"colors.consumption.body.standard.body",typeIdentity:"typography.definitions.discovery.description-page"},e.exports={TentpoleHeaderWrapper:u,TentpoleHeaderHed:y,TentpoleHeaderGrid:p,TentpoleHeaderGridCol:g,TentpoleHeaderSection:h,TentpoleHeaderDekText:b}},8638:(e,t,o)=>{Object.defineProperty(t,"__esModule",{value:!0}),t.isValidCategory=t.checkFilterApplied=t.flatCategoryList=t.checkAndMapFilterParamValue=t.mapTypeCategoryAndValue=t.convertStringAsSlug=t.queryParamsForPagination=t.convertQueryParamToApiParam=t.extractCommerceProductKeyfromIdentifier=t.isCommerceProduct=void 0;const a=["Type"],i=["type","color","brand"],r=["type","color","brand","sort"],{parseQueryParams:n}=o(57208);t.isCommerceProduct=e=>!(!e.metadata||"contentreference"!==e.metadata.contentType||"commerce-tools"!==e.provider),t.extractCommerceProductKeyfromIdentifier=e=>{const[t,...o]=e.identifier.split(":");return o.join(":")},t.convertQueryParamToApiParam=e=>{if(!e)return"";const t=e.split("&"),o=[];return t.forEach((e=>{const[t,a]=e.split("=");if(i.includes(t)){const e=decodeURIComponent(a),i=e.replace(/ /g,"+").split("+");("type"!==t||"type"===t&&"PIM PLP"!==e)&&o.push(`${t}::${i.join()}`)}})),o.join("|")},t.queryParamsForPagination=e=>{if(!e)return"";const t=e.replace("?","").split("&"),o=[];let a="",r="";return t.forEach((e=>{const[t,n]=e.split("=");if(i.includes(t)){const e=decodeURIComponent(n).replace(/ /g,"+");o.push(`${t}=${e}`)}else"sort"===t?a=decodeURIComponent(n):"page"===t&&(r=n)})),{queryString:o.join("&"),sort:a,page:r}},t.convertStringAsSlug=e=>e.toLowerCase().replace(/[^\w ]+/g,"").replace(/ +/g,"-"),t.mapTypeCategoryAndValue=({key:e,value:o},a)=>{const i=a.find((t=>t.label.toLowerCase()===e.toLowerCase())),r=i&&i.children.filter((e=>o.includes((0,t.convertStringAsSlug)(e.label)))).map((e=>e.value));return{key:i?.value||e,value:r}},t.checkAndMapFilterParamValue=(e,o,r="")=>{const n=e.replace("?","").split("&"),s=[];return n.forEach((e=>{const[n,l]=e.split("="),d=(l?decodeURIComponent(l).replace(/ /g,"+"):"").split("+"),m=a.map((e=>e.toLowerCase()));if(d&&n&&m.includes(n.toLowerCase())){if("type"===r){const e=o.filter((e=>d.includes((0,t.convertStringAsSlug)(e.label)))).map((e=>e.value));e.length&&s.push(`categoryId::${e.join()}`)}}else n&&i.includes(n)&&s.push(`${n}::${d.join()}`)})),s.join("|")},t.flatCategoryList=e=>{let o=[];return e.map((e=>(e.children&&e.children.length&&(o=[...o,...e.children]),e))).concat(o.length?(0,t.flatCategoryList)(o):o)},t.checkFilterApplied=e=>{if(!e)return!1;const t=n(e);return r.find((e=>e in t))},t.isValidCategory=(e,t,o)=>!(t.key.startsWith("gpc-")||o&&o.id===e||t.id!==e)},4848:function(e,t,o){var a=this&&this.__importDefault||function(e){return e&&e.__esModule?e:{default:e}};Object.defineProperty(t,"__esModule",{value:!0});const i=a(o(17626));(0,a(o(72010)).default)(i.default)}},i={};function r(e){var t=i[e];if(void 0!==t)return t.exports;var o=i[e]={id:e,loaded:!1,exports:{}};return a[e].call(o.exports,o,o.exports,r),o.loaded=!0,o.exports}r.m=a,e=[],r.O=(t,o,a,i)=>{if(!o){var n=1/0;for(m=0;m<e.length;m++){for(var[o,a,i]=e[m],s=!0,l=0;l<o.length;l++)(!1&i||n>=i)&&Object.keys(r.O).every((e=>r.O[e](o[l])))?o.splice(l--,1):(s=!1,i<n&&(n=i));if(s){e.splice(m--,1);var d=a();void 0!==d&&(t=d)}}return t}i=i||0;for(var m=e.length;m>0&&e[m-1][2]>i;m--)e[m]=e[m-1];e[m]=[o,a,i]},r.n=e=>{var t=e&&e.__esModule?()=>e.default:()=>e;return r.d(t,{a:t}),t},o=Object.getPrototypeOf?e=>Object.getPrototypeOf(e):e=>e.__proto__,r.t=function(e,a){if(1&a&&(e=this(e)),8&a)return e;if("object"==typeof e&&e){if(4&a&&e.__esModule)return e;if(16&a&&"function"==typeof e.then)return e}var i=Object.create(null);r.r(i);var n={};t=t||[null,o({}),o([]),o(o)];for(var s=2&a&&e;"object"==typeof s&&!~t.indexOf(s);s=o(s))Object.getOwnPropertyNames(s).forEach((t=>n[t]=()=>e[t]));return n.default=()=>e,r.d(i,n),i},r.d=(e,t)=>{for(var o in t)r.o(t,o)&&!r.o(e,o)&&Object.defineProperty(e,o,{enumerable:!0,get:t[o]})},r.g=function(){if("object"==typeof globalThis)return globalThis;try{return this||new Function("return this")()}catch(e){if("object"==typeof window)return window}}(),r.o=(e,t)=>Object.prototype.hasOwnProperty.call(e,t),r.r=e=>{"undefined"!=typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(e,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(e,"__esModule",{value:!0})},r.nmd=e=>(e.paths=[],e.children||(e.children=[]),e),(()=>{var e={2037:0};r.O.j=t=>0===e[t];var t=(t,o)=>{var a,i,[n,s,l]=o,d=0;if(n.some((t=>0!==e[t]))){for(a in s)r.o(s,a)&&(r.m[a]=s[a]);if(l)var m=l(r)}for(t&&t(o);d<n.length;d++)i=n[d],r.o(e,i)&&e[i]&&e[i][0](),e[i]=0;return r.O(m)},o=globalThis.webpackChunkverso=globalThis.webpackChunkverso||[];o.forEach(t.bind(null,0)),o.push=t.bind(null,o.push.bind(o))})(),r.nc=void 0;var n=r.O(void 0,[4124,6062,2409,8022,9946,2927,9495,5730,5565,4334,6128,5366,4806,9598,9864,2315,3528,4432,37,1263,6604,8451,5135,443],(()=>r(4848)));n=r.O(n)})();