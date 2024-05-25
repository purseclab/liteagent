(globalThis.webpackChunkverso=globalThis.webpackChunkverso||[]).push([[5366],{23780:(e,t,i)=>{const o=i(67294),{useIntl:n}=i(5917),a=i(45697),r=i(84885),s=i(88752),l=i(98288),d=i(44287),c=i(13134),p=i(19688),h=i(19206).Z,g=i(16295),u=i(28910),{ContentHeaderByline:m,ContentHeaderAccreditationSocialIcons:b,ContentHeaderContributorImage:y,ContentHeaderNativeShareButton:S,ContentHeaderBylineContent:C,ContentHeaderDekRewards:v,ContentHeaderAccreditation:w,ContentHeaderDek:f,ContentHeaderSignageLabel:T,SummaryPremiereWrapper:B}=i(19658),x=({venueAwards:e})=>o.createElement(o.Fragment,null,e&&o.createElement(v,{dangerouslySetInnerHTML:{__html:e}}));x.propTypes={venueAwards:a.string};const D=({bylinesBlock:e,contributorImage:t,dangerousDek:i,dividerType:a,shouldRemoveBylineTopMargin:l,hasContributorImageBackground:c,hasDesktopTitleBlockDivider:v,hasLede:D,hasStickySocialIcons:I,hideByLine:k,hideDangerousDek:E,hideSocialIconsOnMobile:R,hideSocialIcons:L,hideTopRating:A,isBusinessContentHeader:H,isMiddleImage:P,isSponsoredContent:M,showSponsorBlock:$,signage:N,sponsorByline:W,sponsoredContentHeaderProps:O,isLiveStoryType:V,metadataVideo:F,publishDateBlock:_,publishDatePosition:j,rating:U,reviewRating:G,shouldShowAuthorsInTitleBlock:K,showContributorImage:Y,socialIconsToHide:Z,socialMedia:q,socialTitle:z,socialDescription:X,pageUrl:J,shouldDisplayPremiereDate:Q,shouldDisplaySignageInline:ee,showNativeShareButton:te,venueAwards:ie,theme:oe})=>{const{rating:ne,count:ae}=U||{},re=x({venueAwards:ie}),se={showDek:!E&&i&&!P,showVenueAwards:ie,showByline:!K&&!M&&!k,showNativeShareButton:te,socialMedia:q},{isLive:le,premiereGap:de,premiereDate:ce}=F,{formatMessage:pe}=n();return o.createElement(w,{className:"content-header__accreditation",shouldShowAuthorsInTitleBlock:K,isBusinessContentHeader:H,hasLede:D,rowWithBottomBorder:v&&("both"===a||"bottom"===a),visibilityInfo:se,"data-testid":"ContentHeaderAccreditation"},se.showDek&&o.createElement(f,{dangerouslySetInnerHTML:{__html:i},as:"div"}),ee&&N&&o.createElement(T,null,N),Q&&ce&&!le&&o.createElement(B,null,o.createElement(u,{premiereDate:ce,premiereGap:de,containerTheme:oe,hideTimeStampIcon:!0})),V&&$&&o.createElement(g,{sponsorByline:W,sponsoredContentHeaderProps:{...O},theme:oe}),re,G&&!A&&o.createElement(s,{rating:G}),se.showByline&&o.createElement(m,{isLiveStoryType:V,sponsorName:O?.sponsorName,showSponsorBlock:$,shouldRemoveBylineTopMargin:l},Y&&t&&o.createElement(y,{...t,sizes:H?"100%":"66px",hasContributorImageBackground:c,isBusinessContentHeader:H}),o.createElement(C,null,e,"bottom"===j&&_)),te?o.createElement(S,null,o.createElement(p,{shareData:{url:J,title:z,text:X}})):q&&!L&&o.createElement(b,{...q,className:"content-header__social-share",hideSocialIconsOnMobile:R,hasStickySocialIcons:I,socialIconsToHide:Z}),!!ne&&!!ae&&o.createElement(d,{averageRatingCount:Math.round(10*ne)/10,hasBorderTop:!0,link:{label:pe(h.readReviews),onClick:e=>{e.preventDefault();const t=document.getElementById("reviews"),{top:i}=r(t);window.scrollTo(0,i-56)},url:"#reviews"},totalRatingCount:ae}))};D.propTypes={bylinesBlock:a.node,contributorImage:a.shape(l.propTypes),dangerousDek:a.string,dividerType:a.string,hasContributorImageBackground:a.bool,hasDesktopTitleBlockDivider:a.bool,hasLede:a.bool,hasStickySocialIcons:a.bool,hideByLine:a.bool,hideDangerousDek:a.bool,hideSocialIcons:a.bool,hideSocialIconsOnMobile:a.bool,hideTopRating:a.bool,isBusinessContentHeader:a.bool,isLiveStoryType:a.bool,isMiddleImage:a.bool,isSponsoredContent:a.bool,metadataVideo:a.shape({isLive:a.bool,premiereDate:a.string,premiereGap:a.number,series:a.string,videoLength:a.number}),pageUrl:a.string,publishDateBlock:a.node,publishDatePosition:a.string,rating:a.shape(d.propTypes),reviewRating:a.number,shouldDisplayPremiereDate:a.bool,shouldDisplaySignageInline:a.bool,shouldRemoveBylineTopMargin:a.bool,shouldShowAuthorsInTitleBlock:a.bool,showContributorImage:a.bool,showNativeShareButton:a.bool,showSponsorBlock:a.bool,signage:a.string,socialDescription:a.string,socialIconsToHide:a.array,socialMedia:a.shape(c.propTypes),socialTitle:a.string,sponsorByline:a.string,sponsoredContentHeaderProps:a.shape({campaignUrl:a.string,sponsorLogo:a.shape(l.propTypes),sponsorName:a.string}),theme:a.oneOf(["standard","inverted","special"]),venueAwards:a.string},D.defaultProps={hideByLine:!1,hideDangerousDek:!1,hideSocialIcons:!1,isLiveStoryType:!1,metadataVideo:{},shouldDisplayPremiereDate:!1,showSponsorBlock:!1,socialIconsToHide:[],theme:"standard"},e.exports=D},79816:(e,t,i)=>{const o=i(45697),n=i(67294),{CategoriesWrapper:a,CategoriesTitle:r,CategoriesItemList:s,CategoriesItem:l,CategoriesLink:d}=i(21218),c=({title:e,tags:t})=>n.createElement(a,null,n.createElement(r,null,e),n.createElement(s,null,t.map((e=>n.createElement(l,{key:e.name},n.createElement(d,{href:e.slug},e.name))))));c.propTypes={tags:o.array,title:o.string},c.defaultProps={tags:[]},c.displayName="Categories",e.exports=c},21218:(e,t,i)=>{const{default:o}=i(51117),{BaseText:n,BaseLink:a}=i(74327),{calculateSpacing:r,getColorToken:s,getLinkStyles:l}=i(79720),d=o.div.withConfig({displayName:"CategoriesWrapper"})`
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  margin-top: ${r(.5)};
`,c=o(n).withConfig({displayName:"CategoriesTitle"})`
  margin-right: ${r(1)};
`;c.defaultProps={as:"div",colorToken:"colors.consumption.lead.standard.accreditation",typeIdentity:"typography.definitions.globalEditorial.accreditation-feature"};const p=o.ul.withConfig({displayName:"CategoriesItemList"})`
  margin: 0;
  padding: 0;
  line-height: 1;
`,h=o.li.withConfig({displayName:"CategoriesItem"})`
  display: inline-block;

  &:not(:last-child) {
    &::after {
      margin: 0 ${r(1)};
      color: ${({theme:e})=>s(e,"colors.consumption.lead.standard.divider")};
      content: '|';
    }
  }
`,g=o(a).withConfig({displayName:"CategoriesLink"})`
  ${({theme:e})=>l(e,"colors.consumption.lead.standard.link",null,"global")};
`;g.defaultProps={typeToken:"typography.definitions.globalEditorial.accreditation-core"},e.exports={CategoriesWrapper:d,CategoriesTitle:c,CategoriesItemList:p,CategoriesItem:h,CategoriesLink:g}},86772:(e,t,i)=>{const o=i(94184),n=i(45697),a=i(67294),r=i(65552),{withLightbox:s}=i(92267),l=i(60637),{trackComponent:d}=i(40199),c=i(13134),p=i(36895),h=i(34042),g=i(47109),u=i(93839),m=i(44287),b=i(98288),y=i(49359),S=i(32554),C=i(23780),{useNativeShare:v}=i(8998),{getThemedBylineVariation:w}=i(41317),{ContentHeaderSocialIcons:f}=i(17897),{ContentHeaderWrapper:T,ContentHeaderOffersData:B,ContentHeaderLeadOverride:x,ContentHeaderAccreditationBottom:D,ContentHeaderContainer:I,ContentHeaderPublishDate:k,ContentHeaderLeadAssetWrapper:E,ContentHeaderBylines:R,ContentHeaderPersistentAside:L,PodcastContentHeaderDivider:A,ContentHeaderHedAccreditationWrapper:H}=i(32279),{ContentHeaderDek:P}=i(19658),{getOverrideBehaviour:M}=i(66528),{storyVideoPosition:$}=i(26544),N=({additionalPhotos:e,authorsTitleBlockPosition:t,awards:i,business:n,bylineVariation:r,captionStyle:l,captionWidth:c,className:p,contentHeaderCategories:h,contentSponsorNames:g,contributorImage:m,contributors:b,ctaText:N,dangerousDek:W,dangerousHed:O,dividerType:V,showFullHeaderViewInMobile:F,externalLinks:_,hasDesktopTitleBlockDivider:j,hasLedeLightboxButton:U,hasLightbox:G,hasSlideshow:K,hasStaticPositionedAward:Y,hasStickyBoxIndexPosition:Z,hasStickySocialIcons:q,hideAdaptationByline:z,hideByLine:X,hideContributors:J,hideDangerousDek:Q,hideRubric:ee,hideSocialIcons:te,hideSocialIconsOnMobile:ie,hideTopDisclaimerOnMobile:oe,hideTopRating:ne,hidePublishDate:ae,interactiveOverride:re,isBusinessContentHeader:se,isLiveStoryType:le,isImagePositionBottomInSmallScreen:de,isStoryLive:ce,issueDate:pe,issueLink:he,lede:ge,ledeSocialIcons:ue,modifiedDate:me,offers:be,persistentAsideAlign:ye,price:Se,publishDate:Ce,rating:ve,reviewRating:we,rubric:fe,rubricVariation:Te,itemsCount:Be,hasContributorImageBackground:xe,metadataVideo:De,showContentDivider:Ie,showContributorImage:ke,showContributorImageOnMobile:Ee,showSponsorBlock:Re,showHeaderButton:Le,signage:Ae,hideIssueDate:He,hideIssueDatePipeSeparator:Pe,hideLede:Me,hideLedeCaption:$e,hasDisabledCloseOnClickForLightbox:Ne,hasNarrowHeader:We,podcastPagePrimaryCta:Oe,podcastPagePrimaryCtaLabel:Ve,shouldDisplayPremiereDate:Fe,shouldDisplaySignageInline:_e,shouldShortenHeadline:je,showFullWidthLeadImage:Ue,showIssueCopyByDate:Ge,showTextOverlayDek:Ke,slideShowVariation:Ye,socialIconsToHide:Ze,socialMedia:qe,socialTitle:ze,socialDescription:Xe,stickySocialAnchorBottom:Je,stickySocialAnchorTop:Qe,theme:et,sponsoredContentHeaderProps:tt,sponsorByline:it,variations:{assetPosition:ot,copyWidth:nt,contentAlign:at,contentPosition:rt,contentStyle:st,hasAccreditationExtraSpacing:lt,hasAccreditationSocialBottomMargin:dt,hasAccreditationSocialTopMargin:ct,shouldRemoveBylineTopMargin:pt,hasDekBottomMargin:ht,hasExtraSpaceBetweenSeparator:gt=!1,hasLedeLightbox:ut,hasNoRowPadding:mt,hasPublishDateBottomPadding:bt,hasInlinePublishDate:yt,hasReducedTitleTopMargin:St,hasTitleWrapperTopSpacing:Ct,shouldRemoveContentHedWrapperTopSpacing:vt,hasXsNavSpacing:wt,hideAccreditationBottomSpacing:ft,ledeAlign:Tt,leadRailAnchor:Bt,mediaWidth:xt,publishDatePosition:Dt="bottom",reducedSpacings:It=!1,hasDivider:kt,showPodcastButton:Et,shouldUseSmallLede:Rt,shouldReduceAccreditationPadding:Lt,hasDateExtraTopSpacing:At},hasNativeShareButton:Ht,shouldEnableNativeShareOnDesktop:Pt,showBreadCrumb:Mt,venueAwards:$t,hasInvertedCaption:Nt,hasInvertedLedeBackground:Wt,variationName:Ot,isFullBleedVideo:Vt,cneVideoEmbedProps:{additionalEmbedParams:Ft,dangerousCaption:_t,isStickyType:jt,scriptUrl:Ut,shouldAutoplay:Gt,shouldHaveTeaser:Kt,shouldMute:Yt,variationsVideo:Zt,variationVideoName:qt},shouldAlignCenterWhenNoCaption:zt})=>{a.useEffect((()=>{d("ContentHeader",Ot)}),[Ot]);const Xt="middle"===ot,Jt=(e=>e&&1===Object.keys(e).length&&e.author&&1===e.author.items.length)(b)&&yt,Qt="storyimage"===M(re),ei=w({bylineVariation:r,theme:et}),ti=a.createElement(y,{authorsPosition:t,business:n,bylineVariation:ei,contentHeaderCategories:h,contentSponsorNames:g,contributors:b,dangerousHed:O,dividerType:V,externalLinks:_,hasContentDivider:Ie,hasDesktopTitleBlockDivider:j,hasDivider:kt,hasNoRowPadding:mt,hasExtraSpaceBetweenSeparator:gt,hideAdaptationByline:z,hideIssueDate:He,hideIssueDatePipeSeparator:Pe,hideRubric:ee,hidePublishDate:ae,isBusinessContentHeader:se,isLiveStoryType:le,isStoryLive:ce,issueDate:pe,issueLink:he,itemsCount:Be,metadataVideo:De,modifiedDate:me,podcastPagePrimaryCta:Oe,podcastPagePrimaryCtaLabel:Ve,price:Se,publishDate:Ce,publishDatePosition:Dt,rubric:fe,rubricVariation:Te,showIssueCopyByDate:Ge,showPodcastButton:Et,theme:et});let ii=S;G&&ut&&(ii=e?s(S,e,K,Ye,Ne):s(S,[ge]));const{showNativeShareButton:oi,pageUrl:ni}=v(Ht,Pt),ai="hidden"!==t,ri=b&&Object.keys(b).length>1,si=b&&!J&&a.createElement(R,{contributors:b,bylineVariation:ei,isCompact:!1,inlinePublishDate:Jt}),li=me&&{datetime:me},di=!ae&&a.createElement(k,{inlinePublishDate:Jt,"data-testid":"ContentHeaderPublishDate",mediaWidth:xt,contentAlign:at,...F&&{hasDateExtraTopSpacing:At,hasPublishDateBottomPadding:bt&&(!qe||te||ie)},...li},Ce),ci=a.createElement(a.Fragment,null,a.createElement(C,{bylinesBlock:si,contributorImage:m,dangerousDek:W,hideDangerousDek:Q,dividerType:V,hasContributorImageBackground:xe,hasDesktopTitleBlockDivider:j,hasLede:!!ge,hideTopRating:ne,hasStickySocialIcons:q,hideByLine:X,hideSocialIcons:te,hideSocialIconsOnMobile:ie,isBusinessContentHeader:se,isMiddleImage:Xt,isSponsoredContent:g.length>0,isLiveStoryType:le,isStoryLive:ce,metadataVideo:De,publishDateBlock:di,publishDatePosition:Dt,rating:ve,reviewRating:we,shouldDisplayPremiereDate:Fe,shouldDisplaySignageInline:_e,shouldShowAuthorsInTitleBlock:ai,showContributorImage:ke,showSponsorBlock:Re,signage:Ae,socialIconsToHide:Ze,socialMedia:qe,socialTitle:ze,socialDescription:Xe,sponsorByline:it,sponsoredContentHeaderProps:tt,pageUrl:ni,showNativeShareButton:oi,venueAwards:$t,mediaWidth:xt,contentAlign:at,contentPosition:rt,theme:et,shouldRemoveBylineTopMargin:F&&pt}),a.createElement(B,{ctaText:N,hideTopDisclaimerOnMobile:oe,offers:be,showHeaderButton:Le,buttonPosition:"content-header"})),pi=zt&&!ge?.caption;return a.createElement(T,{className:o("content-header",{[p]:p}),isLiveStoryType:le,publishDatePosition:Dt,hasXsNavSpacing:wt,contentAlign:at,assetPosition:ot,shouldShowAuthorsInTitleBlock:ai,captionStyle:l,copyWidth:nt,mediaWidth:xt,contentStyle:st,contentPosition:rt,isBusinessContentHeader:se,isLedeOverride:Qt,shouldShortenHeadline:je,reducedSpacings:It,hasInvertedCaption:Nt,containerTheme:et,shouldBylineContentStacked:ri,hasExtraSpaceBetweenSeparator:gt,hasLede:!!ge,hasNarrowHeader:We,showBreadCrumb:Mt,showTextOverlayDek:Ke,...F&&{hasAccreditationExtraSpacing:lt,hasAccreditationSocialTopMargin:ct,hasAccreditationSocialBottomMargin:dt,hasDekBottomMargin:ht,hideAccreditationBottomSpacing:ft,hasLeadAssetTopSpacing:!bt&&(Q||!W||!Xt),hasTitleWrapperTopSpacing:Ct,shouldRemoveContentHedWrapperTopSpacing:vt,hasReducedTitleTopMargin:St,shouldReduceAccreditationPadding:Lt},isLedeTextCenterForMobile:pi,showContributorImageOnMobile:Ee,isImagePositionBottomInSmallScreen:de},a.createElement(I,{containerTheme:et,mediaWidth:xt,showFullWidthLeadImage:Ue,contentStyle:st,contentPosition:rt,isFullBleedVideo:Vt,"data-testid":"ContentHeaderContainer"},!Q&&W&&Xt&&a.createElement(D,null,a.createElement(P,{dangerouslySetInnerHTML:{__html:W},assetPosition:ot,mediaWidth:xt,"data-testid":"ContentHeaderDek"})),kt&&a.createElement(A,null),a.createElement(H,{isBusinessContentHeader:se},O&&ti,ci),Qt?a.createElement(x,{contentPosition:rt,dangerouslySetInnerHTML:{__html:re.markup}}):!Vt&&!Me&&ge&&a.createElement(E,{awards:i,hasLightboxButton:U,hasStaticPositionedAward:Y,hideLedeCaption:$e,hasDisabledCloseOnClickForLightbox:Ne,lede:ge,captionWidth:c,shouldRenderRailAnchor:Bt,shouldUseSmallLede:Rt,socialIcons:ue,mediaWidth:xt,containerTheme:et,hasInvertedLedeBackground:Wt,ledeAlign:Tt,showFullWidthLeadImage:Ue,hasLeadAssetTopSpacing:F&&!bt&&(Q||!W||!Xt),isBusinessContentHeader:se,shouldAlignCenterWhenNoCaption:zt,as:ii,className:o({[`lead-asset--width-${xt}`]:xt})}),Vt&&a.createElement(u,{dangerousCaption:_t,scriptUrl:Ut,shouldAutoplay:Gt,shouldMute:Yt,shouldHaveTeaser:Kt,additionalEmbedParams:Ft,isStickyType:jt,videoEmbedPosition:$,variationName:qt,variations:Zt})),!oi&&q&&qe&&a.createElement(L,{attributes:{shouldFadeOnMove:!0},align:ye,anchorBottom:Je,anchorTop:Qe,hasStickyBoxIndexPosition:Z,fullWidthSelector:".container--full, .full-bleed-ad, .callout--feature-large"},a.createElement(f,{...qe,className:"social-icons--share"})))};N.propTypes={additionalPhotos:n.array,authorsTitleBlockPosition:n.oneOf(["above","below","hidden"]),awards:n.array,business:n.shape({address:n.object,phone:n.string,email:n.string,socialMedia:n.array}),bylineVariation:n.string,captionStyle:n.oneOf(["default","span-content-well"]),captionWidth:n.oneOf(["standard","fullbleed"]),className:n.string,cneVideoEmbedProps:n.shape({additionalEmbedParams:n.object,dangerousCaption:n.string,isStickyType:n.bool,scriptUrl:n.string,shouldAutoplay:n.bool,shouldHaveTeaser:n.bool,shouldMute:n.bool,variationsVideo:n.object,variationVideoName:n.object}),contentHeaderCategories:n.shape({title:n.string,tags:n.array}),contentSponsorNames:n.array,contributorImage:n.shape(b.propTypes),contributors:n.shape(h.propTypes.contributors),ctaText:n.string,dangerousDek:n.string,dangerousHed:n.string,dividerType:n.oneOf(["both","bottom","top"]),externalLinks:n.array,hasContributorImageBackground:n.bool,hasDesktopTitleBlockDivider:n.bool,hasDisabledCloseOnClickForLightbox:n.bool,hasInvertedCaption:n.bool,hasInvertedLedeBackground:n.bool,hasLedeLightboxButton:n.bool,hasLightbox:n.bool,hasNarrowHeader:n.bool,hasNativeShareButton:n.bool,hasSlideshow:n.bool,hasStaticPositionedAward:n.bool,hasStickyBoxIndexPosition:n.bool,hasStickySocialIcons:n.bool,hideAdaptationByline:n.bool,hideByLine:n.bool,hideContributors:n.bool,hideDangerousDek:n.bool,hideIssueDate:n.bool,hideIssueDatePipeSeparator:n.bool,hideLede:n.bool,hideLedeCaption:n.bool,hidePublishDate:n.bool,hideRubric:n.bool,hideSocialIcons:n.bool,hideSocialIconsOnMobile:n.bool,hideTopDisclaimerOnMobile:n.bool,hideTopRating:n.bool,interactiveOverride:n.shape({markup:n.string,behavior:n.string}),isBusinessContentHeader:n.bool,isFullBleedVideo:n.bool,isImagePositionBottomInSmallScreen:n.bool,isLiveStoryType:n.bool,isStoryLive:n.bool,issueDate:n.string,issueLink:n.string,itemsCount:n.shape(l.propTypes),lede:n.oneOfType([n.shape(b.propTypes),n.shape(g.propTypes),n.shape(u.propTypes)]),ledeSocialIcons:n.shape(c.propTypes),metadataVideo:n.shape({isLive:n.bool,premiereDate:n.string,premiereGap:n.number,series:n.string,videoLength:n.number}),modifiedDate:n.string,offers:n.array,persistentAsideAlign:n.oneOf(["left","left-lead-asset"]),podcastPagePrimaryCta:n.string,podcastPagePrimaryCtaLabel:n.string,price:n.string,publishDate:n.string.isRequired,rating:n.shape(m.propTypes),reviewRating:n.number,rubric:n.shape(p.propTypes),rubricVariation:n.string,shouldAlignCenterWhenNoCaption:n.bool,shouldDisplayPremiereDate:n.bool,shouldDisplaySignageInline:n.bool,shouldEnableNativeShareOnDesktop:n.bool,shouldShortenHeadline:n.bool,showBreadCrumb:n.bool,showContentDivider:n.bool,showContributorImage:n.bool,showContributorImageOnMobile:n.bool,showFullHeaderViewInMobile:n.bool,showFullWidthLeadImage:n.bool,showHeaderButton:n.bool,showIssueCopyByDate:n.bool,showSponsorBlock:n.bool,showTextOverlayDek:n.bool,signage:n.string,slideShowVariation:n.string,socialDescription:n.string,socialIconsToHide:n.array,socialMedia:n.shape(c.propTypes),socialTitle:n.string,sponsorByline:n.string,sponsoredContentHeaderProps:n.shape({campaignUrl:n.string,sponsorLogo:n.shape(b.propTypes),sponsorName:n.string}),stickySocialAnchorBottom:r.propTypes.anchorBottom,stickySocialAnchorTop:r.propTypes.anchorTop,theme:n.oneOf(["standard","inverted","special","live"]),variationName:n.string,variations:n.shape({assetPosition:n.oneOf(["bottom","middle"]),contentAlign:n.oneOf(["center","left"]),contentPosition:n.oneOf(["above","below","start","end"]),contentStyle:n.oneOf(["card","dense-card","item"]),copyWidth:n.oneOf(["grid","fullbleed"]),hasDivider:n.bool,hasAccreditationExtraSpacing:n.bool,hasAccreditationSocialBottomMargin:n.bool,hasAccreditationSocialTopMargin:n.bool,hasTitleWrapperTopSpacing:n.bool,shouldReduceAccreditationPadding:n.bool,shouldRemoveBylineTopMargin:n.bool,hasDateExtraTopSpacing:n.bool,hasDekBottomMargin:n.bool,hasExtraSpaceBetweenSeparator:n.bool,hasInlinePublishDate:n.bool,hasLedeLightbox:n.bool,hasNoRowPadding:n.bool,hasPublishDateBottomPadding:n.bool,hasReducedTitleTopMargin:n.bool,hasXsNavSpacing:n.bool,hideAccreditationBottomSpacing:n.bool,leadRailAnchor:n.bool,ledeAlign:n.oneOf(["default","center"]),mediaWidth:n.oneOf(["small","smallrule","grid","fullbleed"]),publishDatePosition:n.oneOf(["top","bottom"]),reducedSpacings:n.bool,shouldRemoveContentHedWrapperTopSpacing:n.bool,shouldUseSmallLede:n.bool,showPodcastButton:n.bool}),venueAwards:n.string},N.defaultProps={authorsTitleBlockPosition:"hidden",business:{address:{},phone:"",email:"",socialMedia:[],link:""},captionStyle:"default",captionWidth:"standard",cneVideoEmbedProps:{additionalEmbedParams:{},dangerousCaption:"",isStickyType:!1,scriptUrl:"",shouldAutoplay:!0,shouldHaveTeaser:!0,shouldMute:!0,variationsVideo:{},variationVideoName:{}},contentSponsorNames:[],dividerType:"both",externalLinks:[],hasContributorImageBackground:!1,hasDesktopTitleBlockDivider:!1,hasInvertedCaption:!1,hasInvertedLedeBackground:!0,hasLightbox:!1,hasNarrowHeader:!1,hasNativeShareButton:!1,hasSlideshow:!1,hasStaticPositionedAward:!1,hasStickySocialIcons:!0,hideAdaptationByline:!1,hideByLine:!1,hideContributors:!1,hideDangerousDek:!1,hideIssueDatePipeSeparator:!1,hideLede:!1,hideLedeCaption:!1,hidePublishDate:!1,hideRubric:!1,hideSocialIcons:!1,hideSocialIconsOnMobile:!1,isFullBleedVideo:!1,isLiveStoryType:!1,isStoryLive:!1,metadataVideo:{},persistentAsideAlign:"left",shouldAlignCenterWhenNoCaption:!1,shouldDisplayPremiereDate:!1,shouldDisplaySignageInline:!1,shouldEnableNativeShareOnDesktop:!1,shouldShortenHeadline:!1,showContentDivider:!1,showContributorImage:!0,showContributorImageOnMobile:!0,showFullHeaderViewInMobile:!1,showFullWidthLeadImage:!1,showIssueCopyByDate:!1,showSponsorBlock:!1,showTextOverlayDek:!1,socialIconsToHide:[],stickySocialAnchorBottom:{selector:".page",edge:"bottom"},stickySocialAnchorTop:{selector:"[data-testid='ContentHeaderContainer']",edge:"bottom"},theme:"standard",variations:{assetPosition:"bottom",contentAlign:"center",contentPosition:"above",hasDivider:!1,hasExtraSpaceBetweenSeparator:!1,hasInlinePublishDate:!1,hasLedeLightbox:!1,hasNoRowPadding:!1,hasXsNavSpacing:!1,leadRailAnchor:!1,ledeAlign:"default",publishDatePosition:"bottom",reducedSpacings:!1,shouldUseSmallLede:!1,showPodcastButton:!1}},N.displayName="ContentHeader",e.exports=N},18715:(e,t,i)=>{const o=i(67294),n=i(45697),a=i(98288),r=i(47109),s=i(93839),{transformLegacySources:l}=i(8998),{Image:d}=i(15344),{storyVideoPosition:c}=i(26544),p=({lede:e})=>{if(!e||0===Object.keys(e).length)return null;const t="cnevideo"===e.modelName,i="gallery"===e.modelName,n=l(e);return o.createElement(d,null,!t&&!i&&o.createElement(a,{...n}),t&&e.scriptEmbedUrl&&o.createElement(s,{shouldAutoplay:!0,scriptUrl:e.scriptEmbedUrl,videoEmbedPosition:c}),i&&o.createElement(r,{...e,showNoAdsFromParent:!0}))};p.defaultProps={lede:null},p.propTypes={lede:n.oneOfType([n.shape(a.propTypes),n.shape(r.propTypes),n.shape(s.propTypes)])},p.displayName="ImageBlock",e.exports=p},99938:(e,t,i)=>{const o=i(67294),n=i(45697),a=i(31954),r=i(36895),s=i(19688),l=i(34042),d=i(98288),c=i(47109),p=i(93839),h=i(13134),g=i(40284),u=i(18715),m=i(33843),{useNativeShare:b}=i(8998),{TextOverlayLogo:y,TextOverlayLogoLink:S,TextOverlayLogoImage:C,TextOverlayWrapper:v,ImageWrapper:w,Content:f,ContentAlign:T,Hed:B,DekWrapper:x,Dek:D,Figure:I,ContentDivider:k,ContributorImage:E,Accreditation:R,PublishDate:L,DekAndCaption:A,ContentGrid:H}=i(15344),P=i(74656),M=i(16295),$=({background:e,bylineVariation:t,className:i,contentAlign:n,contentHeaderCategories:c,contributorImage:p,contributors:$,dangerousDek:N,dangerousHed:W,hasNativeShareButton:O,hideContributors:V,hideDangerousDek:F,hideLedeCaption:_,hidePublishDate:j,hideShareButtons:U,hideRubric:G,showEnhancedPublishDate:K,isLiveStoryType:Y,isStoryLive:Z,lede:q,ledeCaption:z,logoImage:X,logoBaseUrl:J,modifiedDate:Q,numberOfLinesToClamp:ee,preambles:te,publishDate:ie,rubric:oe,shouldUseCustomPreambles:ne,shouldUseCutomColorLiveIndicator:ae,showContentDivider:re,showContributorImage:se,showLogo:le,showTextOverlayDek:de,isDekInverted:ce,showSponsorBlock:pe,socialDescription:he,socialMedia:ge,socialTitle:ue,sponsoredContentHeaderProps:me,sponsorByline:be,theme:ye,isReducedBottomMargin:Se,isStandardCaption:Ce,isRubricInverted:ve,hasDekMarginReduced:we,shouldLimitContentWidth:fe})=>{const{showNativeShareButton:Te,pageUrl:Be}=b(O),xe="inverted"===ye,De=q&&!_&&(q.caption&&q.caption.trim()||q.credit&&q.credit.trim()||z),Ie=Q&&{datetime:Q};return o.createElement(v,{className:i,"data-testid":"ContentHeader",isRubricInverted:ve},o.createElement(w,{background:e,contentAlign:n,shouldLimitContentWidth:fe},o.createElement(u,{lede:q}),le&&X?o.createElement(y,null,o.createElement(S,{href:J},o.createElement(C,{...X}))):null,o.createElement(H,{contentAlign:n,isReducedBottomMargin:Se},o.createElement(f,null,!G&&(Y&&Z?o.createElement(T,{contentAlign:n},o.createElement(m,{hasBackground:!0,isDiscovery:!1,shouldEnableAnimation:!0,shouldUseCutomColorLiveIndicator:ae})):oe?o.createElement(T,{contentAlign:n,"data-testid":"ContentHeaderRubric"},o.createElement(r.Inverted,{...oe})):null),o.createElement(T,{contentAlign:n},o.createElement(g,{...c})),o.createElement(B,{dangerouslySetInnerHTML:{__html:W},"data-testid":"ContentHeaderHed",contentAlign:n}),!F&&N&&de&&o.createElement(D,{dangerouslySetInnerHTML:{__html:N},contentAlign:n,"data-testid":"ContentHeaderDek",isInverted:ce||xe,hasDekMarginReduced:we}),re&&o.createElement(k,{contentAlign:n}),Y&&pe?o.createElement(M,{sponsorByline:be,sponsoredContentHeaderProps:{...me}}):null,se&&p&&o.createElement(E,{contentAlign:n},o.createElement(d,{...p})),o.createElement(R,{contentAlign:n},$&&!V&&o.createElement(l,{contributors:$,bylineVariation:t,contentAlign:n,isCompact:!1,shouldUseCustomPreambles:ne,preambles:te}),!j&&o.createElement(L,{"data-testid":"ContentHeaderPublishDate",contentAlign:n,showEnhancedPublishDate:K,...Ie},ie)),!U&&(Te?o.createElement(T,{contentAlign:n,bottomSpacing:4},o.createElement(s,{hasDarkBackground:!0,shareData:{url:Be,title:ue,text:he},theme:"inverted"})):ge&&o.createElement(T,{contentAlign:n,bottomSpacing:4},o.createElement(h.Footer,{...ge})))))),(De||N&&!F)&&o.createElement(A,{isStandardCaption:Ce},De&&o.createElement(I,{contentAlign:n},o.createElement(a,{dangerousCaptionText:q.caption,dangerousCredit:Y?q.credit||z:q.credit,topSpacing:0})),!F&&N&&!de&&o.createElement(x,null,o.createElement(P,{isCollapsible:!0,lines:ee},o.createElement(D,{dangerouslySetInnerHTML:{__html:N},contentAlign:n,"data-testid":"ContentHeaderDek",isInverted:xe})))))};$.defaultProps={background:"gradient",bylineVariation:"Inverted",className:"",contentAlign:"center",hasDekMarginReduced:!1,hideContributors:!1,hideDangerousDek:!1,hideLedeCaption:!1,isDekInverted:!1,isLiveStoryType:!1,isReducedBottomMargin:!1,isRubricInverted:!1,isStandardCaption:!1,isStoryLive:!1,logoBaseUrl:"/",numberOfLinesToClamp:2,shouldLimitContentWidth:!1,shouldUseCutomColorLiveIndicator:!1,showContentDivider:!1,showContributorImage:!0,showEnhancedPublishDate:!1,showSponsorBlock:!1,showTextOverlayDek:!1},$.propTypes={background:n.oneOf(["gradient","solid"]),bylineVariation:n.string,className:n.string,contentAlign:n.oneOf(["center","left"]),contentHeaderCategories:n.shape({title:n.string,tags:n.array}),contributorImage:n.shape(d.propTypes),contributors:n.shape(l.propTypes.contributors),dangerousDek:n.string,dangerousHed:n.string,hasDekMarginReduced:n.bool,hasNativeShareButton:n.bool,hideContributors:n.bool,hideDangerousDek:n.bool,hideLedeCaption:n.bool,hidePublishDate:n.bool,hideRubric:n.bool,hideShareButtons:n.bool,isDekInverted:n.bool,isLiveStoryType:n.bool,isReducedBottomMargin:n.bool,isRubricInverted:n.bool,isStandardCaption:n.bool,isStoryLive:n.bool,lede:n.oneOfType([n.shape(d.propTypes),n.shape(c.propTypes),n.shape(p.propTypes)]),ledeCaption:n.string,logoBaseUrl:n.string,logoImage:n.shape(d.propTypes),modifiedDate:n.string,numberOfLinesToClamp:n.number,preambles:n.object,publishDate:n.string,rubric:n.shape(r.propTypes),shouldLimitContentWidth:n.bool,shouldUseCustomPreambles:n.bool,shouldUseCutomColorLiveIndicator:n.bool,showContentDivider:n.bool,showContributorImage:n.bool,showEnhancedPublishDate:n.bool,showLogo:n.bool,showSponsorBlock:n.bool,showTextOverlayDek:n.bool,socialDescription:n.string,socialMedia:n.shape(h.propTypes),socialTitle:n.string,sponsorByline:n.string,sponsoredContentHeaderProps:n.shape({campaignUrl:n.string,sponsorLogo:n.shape(d.propTypes),sponsorName:n.string}),theme:n.oneOf(["standard","inverted","special"])},$.displayName="TextOverlay",e.exports=$},13319:(e,t,i)=>{const o=i(99938);e.exports=o},15344:(e,t,i)=>{const{default:o,css:n}=i(51117),{getColorToken:a,getTypographyStyles:r,calculateSpacing:s,minMaxScreen:l,minScreen:d,maxScreen:c,getColorStyles:p}=i(79720),{maxThresholds:h}=i(28657),{SocialIconsList:g}=i(96860),{BREAKPOINTS:u}=i(85326),{BaseText:m,BaseLink:b}=i(74327),{SITE_HEADER_TOP_HEIGHT:y,SITE_HEADER_TOP_STICKY_HEIGHT_MD:S,SITE_HEADER_TOP_STICKY_HEIGHT_LG:C}=i(76267),v=i(48655),{GridItem:w}=i(14134),{universalGridCore:f}=i(61774),{applyGridSpacing:T}=i(62470),B=i(98288),{CaptionText:x}=i(5481),{RubricName:D,RubricLink:I}=i(7320),{cssVariablesGrid:k}=i(62470),E=o.header.withConfig({displayName:"TextOverlayWrapper"})`
  .responsive-clip {
    height: 100%;
  }
  overflow: hidden;

  ${({isRubricInverted:e,theme:t})=>e&&n`
      ${I}, ${D} {
        ${p(t,"color","colors.consumption.lead.inverted.context-signature")}
      }
    `}
`,R=o.div.withConfig({displayName:"Accreditation"})`
  ${({contentAlign:e})=>"center"===e?`margin: ${s(2)} auto`:`margin: ${s(2)} 0`}
`,L=o.time.withConfig({displayName:"PublishDate"}).attrs((({datetime:e})=>({dateTime:e})))`
  ${({theme:e,showEnhancedPublishDate:t})=>r(e,t?"typography.definitions.globalEditorial.context-tertiary":"typography.definitions.globalEditorial.accreditation-core")}
  display: block;
  margin: ${s(1)} 0 ${s(4)};
  text-align: ${({contentAlign:e})=>e};
  color: ${({theme:e})=>a(e,"colors.consumption.lead.inverted.context-tertiary")};
`,A=o(v.WithMargins).withConfig({displayName:"ContentGrid"})`
  > ${w} {
    grid-column: 1 / span 4;
    margin-bottom: 4.5rem;
    @media (min-width: ${u.md}) {
      grid-column: ${({contentAlign:e})=>"left"===e?"1 / span 10":"2 / span 10"};
    }
  }

  ${({isReducedBottomMargin:e})=>e&&`\n    > ${w} {\n      margin-bottom: ${s(4)};\n\n      ${R}, ${L} {\n        margin-bottom: 0;\n      }\n\n      ${d(u.lg)} {\n        margin-bottom: ${s(8)};\n      }\n    }\n    `}
`,H=o.div.withConfig({displayName:"ImageWrapper"})`
  display: flex;
  position: relative;
  align-items: flex-end;
  justify-content: ${({contentAlign:e})=>e};

  @media (orientation: landscape) {
    display: grid;
    min-height: 400px;
  }

  @media (max-width: ${u.md}) {
    display: grid;
    min-height: 667px;
  }

  @media (min-width: ${u.md}) {
    display: grid;
    height: calc(
      100vh - ${y} - ${S}
    );
  }

  @media (min-width: ${u.lg}) {
    display: grid;
    height: calc(
      100vh - ${y} - ${C}
    );
  }

  @media (min-width: ${u.xl}) {
    display: grid;
    min-height: 720px;
  }

  ${({shouldLimitContentWidth:e})=>e&&`\n      ${k()}\n      ${d(u.lg)} {\n        grid-template-columns: repeat(12, 1fr);\n        gap: var(--grid-gap);\n      }\n\n      ${A} {\n        ${d(u.lg)} {\n          padding: 0;\n        }\n\n        ${l(u.lg,`${h.xl}px`)} {\n          grid-column: 3 / span 8;\n        }\n\n        ${d(u.xl)} {\n          grid-column: 4 / span 6;\n        }\n      }\n    `}

  &::after {
    position: absolute;
    top: 0;
    right: 0;
    bottom: 0;
    left: 0;
    background: ${({background:e})=>"gradient"===e?"linear-gradient(to top, rgb(0, 0, 0) 0, transparent 65%)":"rgba(0, 0, 0, 0.65)"};
    content: '';
    pointer-events: none;
  }
`,P=o.div.withConfig({displayName:"Image"})`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  overflow: hidden;

  .responsive-asset {
    &::before {
      display: block;
      width: 100%;
      content: '';
    }
  }

  > *,
  picture,
  .responsive-asset picture, /* set to override the css specifity set on this component  */
  img {
    object-fit: cover;
    object-position: top;
    width: 100%;
    height: 100%;
  }

  picture {
    position: absolute;
    top: 0;
    left: 0;
    height: 100%;
  }
`,M=o.div.withConfig({displayName:"ContentAlign"})`
  display: flex;
  flex-wrap: wrap;
  justify-content: ${({contentAlign:e})=>e};
  width: 100%;

  > .social-icons--footer {
    ${g} {
      @media (min-width: ${u.md}) {
        position: relative; /* for bookmark onboarding alert placement */
      }
    }
  }

  ${({socialIconsToHide:e})=>e&&`\n      ${c(u.lg)} {\n        ${(e=>e.map((e=>`\n        .social-icons__list-item--${e} {\n          display: none;\n        }\n    `)).join("\n"))(e)}\n      }\n    `}

  ${({bottomSpacing:e})=>e&&`margin-bottom: ${s(e)};`}
`,$=o.div.withConfig({displayName:"Content"})`
  position: relative;
  z-index: 2;
`,N=o(m).withConfig({displayName:"Hed"})`
  text-align: ${({contentAlign:e})=>e};
`;N.defaultProps={as:"h1",colorToken:"colors.consumption.lead.inverted.heading",topSpacing:2,typeIdentity:"typography.definitions.consumptionEditorial.hed-standard"};const W=o(m).withConfig({displayName:"Figure"})`
  grid-column: 1 / span 4;
  text-align: ${({contentAlign:e})=>e};

  @media (min-width: ${u.md}) {
    grid-column: 1 / span 12;
  }
`;W.defaultProps={as:"figure",colorToken:"colors.consumption.lead.standard.description",topSpacing:2,typeIdentity:"typography.definitions.consumptionEditorial.description-embed"};const O=o("div").withConfig({displayName:"DekAndCaption"})`
  padding-top: ${s(1,"px")};
  ${f()}
  ${T("padding")}

  ${({isStandardCaption:e,theme:t})=>e&&`\n      ${W} {\n        text-align: left;\n        margin-top: 0;\n\n        ${d(u.lg)} {\n          grid-column: 2 / -2;\n        }\n      }\n      ${x} {\n        ${p(t,"color","colors.consumption.lead.standard.description")};\n      }\n    `}
`,V=o.div.withConfig({displayName:"DekWrapper"})`
  grid-column: 1 / span 4;
  text-align: ${({contentAlign:e})=>e};

  @media (min-width: ${u.md}) {
    grid-column: 3 / span 8;
  }
`,F=o(m).withConfig({displayName:"Dek"})`
  text-align: ${({contentAlign:e})=>e};

  ${({isInverted:e,theme:t})=>e&&`\n    color: ${a(t,"colors.consumption.lead.inverted.description")};\n  `}

  ${({hasDekMarginReduced:e})=>e&&`\n      margin: ${s(2)} 0 0 0;\n    `}
`;F.defaultProps={as:"p",bottomSpacing:4,colorToken:"colors.consumption.lead.standard.description",topSpacing:3,typeIdentity:"typography.definitions.consumptionEditorial.description-core"};const _=o.span.withConfig({displayName:"ContentDivider"})`
  display: block;
  margin-top: ${s(4)};
  border-bottom-width: 2px;
  border-bottom-style: solid;
  border-bottom-color: ${({theme:e})=>a(e,"colors.consumption.lead.standard.accent")};
  width: 100px;
  ${({contentAlign:e})=>"center"===e&&`margin: ${s(4)} auto 0`}
`,j=o.div.withConfig({displayName:"ContributorImage"})`
  display: block;
  margin-top: ${s(4)};
  border-radius: 50%;
  min-width: 60px;
  max-width: 66px;
  min-height: 60px;
  max-height: 66px;
  overflow: hidden;
  ${({contentAlign:e})=>"center"===e&&`margin: ${s(4)} auto 0`}
`,U=o(B).withConfig({displayName:"TextOverlayLogoImage"})`
  grid-column: 1 / span 4;

  img {
    max-width: 100%;
    height: 100px;
    vertical-align: bottom;
  }
`,G=o(b).withConfig({displayName:"TextOverlayLogoLink"})`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: ${s(2)};

  @media (max-width: ${u.md}) {
    padding-right: calc(1 * ${s(3)});
    padding-left: calc(1 * ${s(3)});
  }
`,K=o.div.withConfig({displayName:"TextOverlayLogo"})`
  margin: auto;
  margin-top: 1.5rem;
`;e.exports={TextOverlayLogo:K,TextOverlayLogoLink:G,TextOverlayLogoImage:U,TextOverlayWrapper:E,ImageWrapper:H,Image:P,ContentAlign:M,Content:$,Hed:N,DekAndCaption:O,DekWrapper:V,Dek:F,Figure:W,ContentDivider:_,ContributorImage:j,Accreditation:R,PublishDate:L,ContentGrid:A}},84327:(e,t,i)=>{const o=i(67294),n=i(45697),{AddressBlockWrapper:a,HeaderContactInformation:r,HeaderSocialInformation:s,HeaderAddressDetails:l}=i(30414),d=i(50100),c=i(77904),{isIOSDevice:p}=i(39037),h=({address:e,email:t,phone:i,socialMedia:n,link:h})=>{if(!e&&!i&&!t)return null;const{street:g,city:u,state:m,postalCode:b,country:y}=e,S=[];[g,u,m,b,y].forEach((e=>{e&&S.push(e)}));let C=h.replace(/^(https?:|)\/\//,"");return C=C.includes("www.")?C:`www.${C}`,o.createElement(a,null,e&&o.createElement(l,{"data-testid":"HeaderAddressDetails",href:"",onClick:e=>(e=>{e.preventDefault(),S?.length>0&&(p()?window.open(`maps://maps.apple.com/maps?q=${S}`):window.open(`https://maps.google.com?q=${S}`))})(e)},o.createElement("div",{className:"StreetAndCity"},g&&o.createElement("span",{"data-testid":"HeaderAddressStreet"},g),u&&o.createElement("span",{"data-testid":"HeaderAddressCity"},S[0]!==u&&", ",u,S[0]!==m&&", ")),o.createElement("div",{className:"StatePostalAndCountry"},m&&o.createElement("span",{"data-testid":"HeaderAddressState"},m),b&&o.createElement("span",{"data-testid":"HeaderAddressPostalCode"},S[0]!==b&&", ",b),y&&o.createElement("span",{"data-testid":"HeaderAddressCountry"},S[0]!==y&&", ",y))),o.createElement(r,null,i&&o.createElement("div",null,o.createElement("a",{"data-testid":"HeaderAddressPhone",href:`tel:${i}`,"aria-label":"Opens in a new window",rel:"nofollow noopener noreferrer",target:"_blank"},i)),h&&o.createElement("a",{"data-testid":"HeaderAddressWebUrl",href:h,"aria-label":"Opens in a new window",rel:"nofollow noopener noreferrer",target:"_blank"},C)),o.createElement(s,null,t&&o.createElement("a",{"data-testid":"HeaderAddressEmail",href:`mailto:${t}`,"aria-label":"Opens in a new window",rel:"nofollow noopener noreferrer",target:"_blank"},o.createElement(d,null)),n?.length>0&&o.createElement("a",{"data-testid":"HeaderAddressInstagram",href:n[0].handle,"aria-label":"Opens in a new window",rel:"nofollow noopener noreferrer",target:"_blank"},o.createElement(c,null))))};h.propTypes={address:n.object,email:n.string,link:n.string,phone:n.string,socialMedia:n.array},e.exports=h},40284:(e,t,i)=>{const o=i(45697),n=i(67294),a=i(79816),r=({hasCategoryEyebrow:e,tags:t,title:i})=>e&&t?.length>0?n.createElement(a,{title:i,tags:t}):null;r.propTypes={hasCategoryEyebrow:o.bool,tags:o.array,title:o.string},e.exports=r},41825:(e,t,i)=>{const o=i(45697),n=i(67294),{ContentHeaderRubricIssueDate:a}=i(81398),r=({hideIssueDate:e,hideIssueDatePipeSeparator:t,issueDate:i,issueLink:o,showIssueCopyByDate:r})=>e||!i?null:n.createElement(a,{name:`${i}${r?" Issue":""}`,url:o,hideIssueDatePipeSeparator:t});r.propTypes={hideIssueDate:o.bool,hideIssueDatePipeSeparator:o.bool,issueDate:o.string,issueLink:o.string,showIssueCopyByDate:o.bool},e.exports=r},16295:(e,t,i)=>{const o=i(45697),n=i(67294),{SponsorContentContainer:a,SponsorImage:r,SponsoredContent:s,SponsoredContentCampaignLink:l}=i(85606),d=i(98288),c=({sponsorByline:e,sponsoredContentHeaderProps:t,theme:i})=>{const{sponsorLogo:o,sponsorName:d,campaignUrl:c}=t;if(!d||!e)return null;const p=`${e} ${d}`;return n.createElement(a,null,n.createElement(l,{additionalRelVals:["sponsored"],href:c},n.createElement(r,{...o}),n.createElement(s,{containerTheme:i},p)))};c.propTypes={sponsorByline:o.string,sponsoredContentHeaderProps:o.shape({campaignUrl:o.string,sponsorLogo:o.shape(d.propTypes),sponsorName:o.string}),theme:o.oneOf(["standard","inverted","special"])},c.defaultProps={theme:"inverted"},e.exports=c},85606:(e,t,i)=>{const{default:o}=i(51117),{BREAKPOINTS:n}=i(85326),{calculateSpacing:a,getColorToken:r,getTypographyStyles:s}=i(79720),l=i(98288),{SpanWrapper:d}=i(89676),c=i(56851),p=o.div.withConfig({displayName:"SponsorContentContainer"})`
  margin-top: ${a(3)};
  text-align: center;
  ${d} {
    display: inline-flex;
    margin-top: 0;
    margin-bottom: 0;
    width: 66px;
  }
`,h=o(l).withConfig({displayName:"SponsorImage"})`
  margin-right: auto;
  margin-left: auto;

  img {
    border: 1px solid;
    border-radius: 50%;
    ${({containerTheme:e,theme:t})=>((e,t)=>"inverted"===e||"special"===e?`\n      border-color: ${r(t,"colors.consumption.lead.inverted.divider")};\n    `:`\n    border-color: ${r(t,"colors.consumption.lead.standard.divider")};\n  `)(e,t)}
    width: 64px;
    height: 64px;
  }
`,g=o.div.withConfig({displayName:"SponsoredContent"})`
  ${({theme:e})=>s(e,"typography.definitions.globalEditorial.syndication")}

  display: block;
  margin: ${a(2,"px")} 0 ${a(2,"px")};
  ${({containerTheme:e,theme:t})=>((e,t)=>"inverted"===e||"special"===e?`\n      color: ${r(t,"colors.consumption.lead.inverted.syndication")};\n    `:`\n    color: ${r(t,"colors.consumption.lead.standard.syndication")};\n  `)(e,t)}

  @media (min-width: 0) and (max-width: ${n.md}) {
    margin: ${a(1.5,"px")} 0 ${a(1.5,"px")};
  }
`,u=o(c).withConfig({displayName:"SponsoredContentCampaignLink"})`
  text-decoration: none;
`;e.exports={SponsorContentContainer:p,SponsorImage:h,SponsoredContent:g,SponsoredContentCampaignLink:u}},36517:(e,t,i)=>{const o=i(45697),n=i(67294),{ContentHeaderTitleBlockPublishDate:a}=i(30414),r=({hasExtraSpaceBetweenSeparator:e,hidePublishDate:t,publishDate:i,modifiedDate:o})=>{if(t||!i)return null;const r=o&&{datetime:o};return n.createElement(a,{hasExtraSpaceBetweenSeparator:e,"data-testid":"ContentHeaderPublishDate",...r},i)};r.propTypes={hasExtraSpaceBetweenSeparator:o.bool,hidePublishDate:o.bool,modifiedDate:o.string,publishDate:o.string},e.exports=r},37939:(e,t,i)=>{const o=i(45697),n=i(67294),a=i(33843),r=i(36895),s=i(68224),l=i(41825),d=i(36517),{ContentHeaderSponsorName:c,ContentHeaderRubricBlock:p,ContentHeaderRubricDateBlock:h,ContentHeaderRubricPrice:g,ContentHeaderRubricContainer:u,ContentHeaderLiveIndicator:m}=i(81398),b=({authorsPosition:e,bylineVariation:t,contributors:i,hasExtraSpaceBetweenSeparator:o,hideAdaptationByline:b,hideIssueDate:y,hideIssueDatePipeSeparator:S,hidePublishDate:C,hideRubric:v,isLiveStoryType:w,isStoryLive:f,issueDate:T,issueLink:B,modifiedDate:x,price:D,publishDate:I,publishDatePosition:k,rubric:E,rubricVariation:R,showIssueCopyByDate:L,sponsorName:A})=>{const H=r[R]||r,P=!y&&T&&E,M=("above"===e||"top"===k)&&!A;return w&&f?n.createElement(m,null,n.createElement(a,{hasBackground:!0,isDiscovery:!1,shouldEnableAnimation:!0})):!(E||T||i)||v?null:(E||T||i)&&n.createElement(p,{hasIssueDateAndRubricBlock:P,"data-testid":"ContentHeaderRubric"},"above"===e&&n.createElement(s,{bylineVariation:t,contributors:i,hideAdaptationByline:b}),n.createElement(h,{"data-testid":"ContentHeaderRubricDateBlock"},E&&n.createElement(u,{...E,isVerticalAlign:"above"===e||"top"===k||P,as:H}),D&&n.createElement(g,null,"/ ",D),A&&n.createElement(c,{hasExtraSpaceBetweenSeparator:o,items:[{name:A}]}),M&&n.createElement(d,{hasExtraSpaceBetweenSeparator:o,hidePublishDate:C,modifiedDate:x,publishDate:I})),n.createElement(l,{hideIssueDate:y,hideIssueDatePipeSeparator:S,issueDate:T,issueLink:B,showIssueCopyByDate:L}))};b.propTypes={authorsPosition:o.string,bylineVariation:o.string,contributors:o.object,hasExtraSpaceBetweenSeparator:o.bool,hasNoRowPadding:o.bool,hideAdaptationByline:o.bool,hideIssueDate:o.bool,hideIssueDatePipeSeparator:o.bool,hidePublishDate:o.bool,hideRubric:o.bool,isLiveStoryType:o.bool,isStoryLive:o.bool,issueDate:o.string,issueLink:o.string,modifiedDate:o.string,price:o.string,publishDate:o.string,publishDatePosition:o.string,rubric:o.shape(r.propTypes),rubricVariation:o.string,showIssueCopyByDate:o.bool,sponsorName:o.string},b.defaultProps={hideAdaptationByline:!1,isLiveStoryType:!1,isStoryLive:!1},e.exports=b},49359:(e,t,i)=>{const o=i(45697),n=i(67294),{useIntl:a}=i(5917),{asConfiguredComponent:r}=i(36380),s=i(60637),l=i(36895),d=i(68224),c=i(36517),p=i(37939),h=i(40284),g=i(84327),u=i(33843),{ContentHeaderContentDivider:m,ContentHeaderLowerBylineDateBlock:b,ContentHeaderItemCount:y,ContentHeaderHed:S,ContentHeaderTitleBlockWrapper:C,PodcastButtonWrapper:v,PodcastButton:w,PodcastLink:f}=i(30414),T=i(83074).Z,B=e=>e.length>0?e[0]:null,x=({authorsPosition:e,business:t,bylineVariation:i,contentHeaderCategories:o,contentSponsorNames:r,contributors:s,dangerousHed:l,dividerType:x,externalLinks:D,hasContentDivider:I,hasDesktopTitleBlockDivider:k,hasExtraSpaceBetweenSeparator:E,hideIssueDate:R,hideIssueDatePipeSeparator:L,hasNoRowPadding:A,hideAdaptationByline:H,hidePublishDate:P,hideRubric:M,isBusinessContentHeader:$,isLiveStoryType:N,isStoryLive:W,issueDate:O,issueLink:V,itemsCount:F,metadataVideo:_,modifiedDate:j,price:U,podcastPagePrimaryCta:G,podcastPagePrimaryCtaLabel:K,publishDate:Y,publishDatePosition:Z,rubric:q,rubricVariation:z,shouldDisplayLiveIndicator:X,showIssueCopyByDate:J,showItemCount:Q,showPodcastButton:ee,theme:te})=>{const ie=I&&"above"!==e,oe="inverted"===te,ne=oe?"outlined":"filled",ae=k&&("both"===x||"top"===x),{formatMessage:re}=a();return n.createElement(C,{rowWithTopBorder:ae,isBusinessContentHeader:$,"data-testid":"ContentHeaderTitleBlockWrapper"},_.isLive&&X&&n.createElement(u,null),n.createElement(p,{authorsPosition:e,bylineVariation:i,contributors:s,hasExtraSpaceBetweenSeparator:E,hasNoRowPadding:A,hideIssueDate:R,hideIssueDatePipeSeparator:L,hideAdaptationByline:H,hidePublishDate:P,hideRubric:M,isLiveStoryType:N,isStoryLive:W,issueDate:O,issueLink:V,modifiedDate:j,price:U,publishDate:Y,publishDatePosition:Z,rubric:q,rubricVariation:z,showIssueCopyByDate:J,sponsorName:B(r),theme:te}),n.createElement(h,{...o}),n.createElement(S,{dangerouslySetInnerHTML:{__html:l},"data-testid":"ContentHeaderHed"}),"below"===e&&n.createElement(b,null,n.createElement(d,{bylineVariation:i,contributors:s}),n.createElement(c,{hasExtraSpaceBetweenSeparator:E,hidePublishDate:P,modifiedDate:j,publishDate:Y})),Q&&F&&n.createElement(y,{...F}),ie&&n.createElement(m,null),$&&n.createElement(g,{address:t?.address,phone:t?.phone,email:t?.email,socialMedia:t?.socialMedia,link:t?.url}),ee&&G&&n.createElement(v,null,n.createElement(w,{btnStyle:ne,href:G,label:K||re(T.primaryCTALabel),target:"blank",inputKind:"link"}),D.length>0&&n.createElement(f,{isInverted:oe,href:D[0].url,target:"blank"},"Or, choose where to Listen")))};x.propTypes={authorsPosition:o.oneOf(["above","below","hidden"]),business:o.shape({address:o.object,phone:o.string,email:o.string,socialMedia:o.array,url:o.string}),bylineVariation:o.string,contentHeaderCategories:o.shape({title:o.string,tags:o.array,hasCategoryEyebrow:o.boolean}),contentSponsorNames:o.array,contributors:o.object,dangerousHed:o.string.isRequired,dividerType:o.string,externalLinks:o.array,hasContentDivider:o.bool,hasDesktopTitleBlockDivider:o.bool,hasDivider:o.bool,hasExtraSpaceBetweenSeparator:o.bool,hasNoRowPadding:o.bool,hideAdaptationByline:o.bool,hideIssueDate:o.bool,hideIssueDatePipeSeparator:o.bool,hidePublishDate:o.bool,hideRubric:o.bool,isBusinessContentHeader:o.bool,isLiveStoryType:o.bool,isStoryLive:o.bool,issueDate:o.string,issueLink:o.string,itemsCount:o.shape(s.propTypes),metadataVideo:o.shape({isLive:o.bool,premiereDate:o.string,series:o.string,videoLength:o.number}),modifiedDate:o.string,podcastPagePrimaryCta:o.string,podcastPagePrimaryCtaLabel:o.string,price:o.string,publishDate:o.string,publishDatePosition:o.oneOf(["top","bottom"]),rubric:o.shape(l.propTypes),rubricVariation:o.string,shouldDisplayLiveIndicator:o.bool,showIssueCopyByDate:o.bool,showItemCount:o.bool,showPodcastButton:o.bool,theme:o.oneOf(["standard","inverted","special"])},x.defaultProps={authorsPosition:"hidden",contentHeaderCategories:{hasCategoryEyebrow:!1},contentSponsorNames:[],dividerType:"both",hasDesktopTitleBlockDivider:!1,hasExtraSpaceBetweenSeparator:!1,hasNoRowPadding:!1,hideAdaptationByline:!1,hideIssueDate:!0,hideIssueDatePipeSeparator:!1,hidePublishDate:!1,hideRubric:!1,isBusinessContentHeader:!1,metadataVideo:{},publishDatePosition:"bottom",shouldDisplayLiveIndicator:!1,showIssueCopyByDate:!1,showItemCount:!1,showPodcastButton:!1,theme:"standard"},x.displayName="TitleBlock",e.exports=r(x,"TitleBlock"),e.exports.TitleBlock=x},68224:(e,t,i)=>{const o=i(45697),n=i(67294),{ContentHeaderBylines:a}=i(32279),r=({bylineVariation:e,contributors:t,hideAdaptationByline:i})=>t&&0!==Object.keys(t).length?n.createElement(a,{contributors:t,bylineVariation:e,isCompact:!1,hideAdaptationByline:i}):null;r.propTypes={bylineVariation:o.string,contributors:o.object,hideAdaptationByline:o.bool},e.exports=r},36125:(e,t,i)=>{const{asVariation:o}=i(95545),n=i(86772),a=i(13319),r=i(72149),s=i(57122);n.TextAboveCenterGridWidth=o(n,"TextAboveCenterGridWidth",{contentAlign:"center",contentPosition:"above"}),n.TextAboveCenterGridWidthTopCardSmall=o(n,"TextAboveCenterGridWidthTopCardSmall",{contentAlign:"center",contentPosition:"above",contentStyle:"card",copyWidth:"fullbleed",leadRailAnchor:!0,mediaWidth:"small"}),n.TextAboveCenterFullBleed=o(n,"TextAboveCenterFullBleed",{contentAlign:"center",contentPosition:"above",mediaWidth:"fullbleed"}),n.TextAboveCenterFullBleedNoContributor=o(n,"TextAboveCenterFullBleedNoContributor",{contentAlign:"center",contentPosition:"above",mediaWidth:"fullbleed",shouldRemoveBylineTopMargin:!0,hasDekBottomMargin:!0,hasAccreditationSocialTopMargin:!0,shouldReduceAccreditationPadding:!0},{hasDesktopTitleBlockDivider:!1,captionStyle:"span-content-well",captionWidth:"fullbleed",showContributorImage:!1}),n.TextAboveCenterFullBleedTop=o(n,"TextAboveCenterFullBleedTop",{contentAlign:"center",contentPosition:"above",copyWidth:"fullbleed"}),n.TextAboveCenterFullBleedGridWidthCard=o(n,"TextAboveCenterFullBleedGridWidthCard",{contentAlign:"center",contentPosition:"above",contentStyle:"card",copyWidth:"fullbleed"}),n.TextAboveCenterFullBleedCard=o(n,"TextAboveCenterFullBleedCard",{contentAlign:"center",contentPosition:"above",contentStyle:"card",mediaWidth:"fullbleed",copyWidth:"fullbleed"}),n.TextAboveLeftSmall=o(n,"TextAboveLeftSmall",{contentAlign:"left",contentPosition:"above",leadRailAnchor:!0,mediaWidth:"small"}),n.TextAboveLeftSmallWithRule=o(n,"TextAboveLeftSmallWithRule",{contentAlign:"left",contentPosition:"above",hasLedeLightbox:!0,leadRailAnchor:!0,mediaWidth:"smallrule",hasInlinePublishDate:!0,hasNoRowPadding:!0,hasXsNavSpacing:!0,hasTitleWrapperTopSpacing:!0,hasAccreditationSocialTopMargin:!0,shouldRemoveContentHedWrapperTopSpacing:!0,hasReducedTitleTopMargin:!0,hasAccreditationExtraSpacing:!0,shouldRemoveBylineTopMargin:!0,hasDateExtraTopSpacing:!0},{stickySocialAnchorTop:{selector:"[data-testid='ContentHeaderAccreditation']",edge:"bottom"}}),n.TextAboveCenterSmallWithRule=o(n,"TextAboveCenterSmallWithRule",{contentAlign:"center",contentPosition:"above",leadRailAnchor:!0,ledeAlign:"center",mediaWidth:"smallrule",hasInlinePublishDate:!0,hasNoRowPadding:!0,hasXsNavSpacing:!0,shouldRemoveBylineTopMargin:!0,hasAccreditationExtraSpacing:!0,hasAccreditationSocialTopMargin:!0,hasTitleWrapperTopSpacing:!0,shouldRemoveContentHedWrapperTopSpacing:!0,hasReducedTitleTopMargin:!0},{stickySocialAnchorTop:{selector:"[data-testid='ContentHeaderAccreditation']",edge:"bottom"}}),n.InlineImage=o(n,"InlineImage",{contentAlign:"center",contentPosition:"above",leadRailAnchor:!0,ledeAlign:"center",mediaWidth:"smallrule",hasInlinePublishDate:!0,hasNoRowPadding:!0,hasXsNavSpacing:!0,shouldRemoveBylineTopMargin:!0,hasAccreditationSocialTopMargin:!0,shouldRemoveContentHedWrapperTopSpacing:!0,hasReducedTitleTopMargin:!0,hasTitleWrapperTopSpacing:!0,hasAccreditationExtraSpacing:!0},{dividerType:"bottom",hideLede:!0,showContributorImage:!1,stickySocialAnchorTop:{selector:"[data-testid='ContentHeaderAccreditation']",edge:"bottom"}}),n.TextAboveLeftFullBleed=o(n,"TextAboveLeftFullBleed",{contentAlign:"left",contentPosition:"above",copyWidth:"grid",hasLedeLightbox:!0,mediaWidth:"fullbleed"}),n.TextAboveLeftGridWidth=o(n,"TextAboveLeftGridWidth",{contentAlign:"left",contentPosition:"above",mediaWidth:"grid"}),n.TextAboveLeftGridWidthCard=o(n,"TextAboveLeftGridWidthCard",{contentAlign:"left",contentPosition:"above",contentStyle:"card",mediaWidth:"grid"}),n.TextAboveLeftNoImg=o(n,"TextAboveLeftNoImg",{contentAlign:"left",contentPosition:"above"},{className:"content-header--no-lede",lede:null}),n.TextBelowCenterGridWidth=o(n,"TextBelowCenterGridWidth",{contentAlign:"center",contentPosition:"below"}),n.TextBelowCenterFullBleed=o(n,"TextBelowCenterFullBleed",{contentAlign:"center",contentPosition:"below",mediaWidth:"fullbleed"}),n.TextBelowCenterFullBleedNoContributor=o(n,"TextBelowCenterFullBleedNoContributor",{contentAlign:"center",contentPosition:"below",mediaWidth:"fullbleed",shouldRemoveBylineTopMargin:!0,hasDekBottomMargin:!0,hasAccreditationSocialTopMargin:!0,hasAccreditationSocialBottomMargin:!0,hasPublishDateBottomPadding:!0,hideAccreditationBottomSpacing:!0,shouldReduceAccreditationPadding:!0},{hasDesktopTitleBlockDivider:!1,captionStyle:"span-content-well",captionWidth:"fullbleed",showContributorImage:!1}),n.TextBelowLeftGridWidth=o(n,"TextBelowLeftGridWidth",{contentAlign:"left",contentPosition:"below"}),n.TextBelowLeftGridWidthCard=o(n,"TextBelowLeftGridWidthCard",{contentAlign:"left",contentPosition:"below",contentStyle:"card"}),n.TextBelowLeftFullBleed=o(n,"TextBelowLeftFullBleed",{contentAlign:"left",contentPosition:"below",mediaWidth:"fullbleed"}),n.TextOverlay=o(a,"TextOverlayContentHeader",{}),n.TextOverlayWithLogo=o(a,"TextOverlayContentHeaderWithLogo",{isFeatured:!0}),n.TextOverlayCenterFullBleedGradient=o(a,"TextOverlayCenterFullBleedGradient",{contentAlign:"center",background:"gradient"}),n.SplitScreenImgLeft=o(n,"SplitScreenImgLeft",{contentAlign:"left",contentPosition:"end"}),n.SplitScreenImgRight=o(n,"SplitScreenImgRight",{contentAlign:"left",contentPosition:"start"}),n.SplitScreenImgRightContentCenter=o(n,"SplitScreenImgRightContentCenter",{contentAlign:"center",contentPosition:"start",contentStyle:"card",mediaWidth:"grid"}),n.AssetMiddleCenterBig=o(n,"AssetMiddleCenterBig",{assetPosition:"middle",contentAlign:"center",contentPosition:"above",mediaWidth:"small"}),n.AssetMiddleCenterFullBleed=o(n,"AssetMiddleCenterFullBleed",{assetPosition:"middle",contentAlign:"center",contentPosition:"above",mediaWidth:"grid"}),n.SubjectFocus=o(n,"SubjectFocus",{assetPosition:"bottom",contentAlign:"left",contentPosition:"above",hasExtraSpaceBetweenSeparator:!0,leadRailAnchor:!0,mediaWidth:"small",publishDatePosition:"top",reducedSpacings:!0},{showContributorImage:!1}),n.SplitScreenImageRightFullBleed=o(r,"SplitScreenImageRightFullBleed",{},{isTextRight:!1,showContributorImage:!1,shouldRemoveBylineTopMargin:!0,hasSplitScreenSocialShareReduceTopSpacing:!0}),n.SplitScreenImageRightInset=o(r,"SplitScreenImageRightInset",{},{hasSplitScreenSocialShareReduceTopSpacing:!0,shouldRemoveBylineTopMargin:!0,isInset:!0,isTextRight:!1,showContributorImage:!1,hideHeaderDividerInMobile:!0,hasImageBottomSpacing:!1}),n.SplitScreenImageLeftFullBleed=o(r,"SplitScreenImageLeftFullBleed",{},{shouldRemoveBylineTopMargin:!0,hasSplitScreenSocialShareReduceTopSpacing:!0,isTextRight:!0,showContributorImage:!1}),n.SplitScreenImageLeftInset=o(r,"SplitScreenImageLeftInset",{},{isInset:!0,isTextRight:!0,showContributorImage:!1,hasSplitScreenSocialShareReduceTopSpacing:!0,shouldRemoveBylineTopMargin:!0,hideHeaderDividerInMobile:!0}),n.BusinessContentHeader=o(n,"BusinessContentHeader",{contentAlign:"center",contentPosition:"below",mediaWidth:"fullbleed",showContentDivider:!0,hideRubric:!0}),n.PodcastContentHeader=o(n,"PodcastContentHeader",{contentAlign:"center",contentPosition:"below",shouldUseSmallLede:!0,showPodcastButton:!0,hasDivider:!0},{hideLedeCaption:!0}),n.TextAboveCenterFullBleedVideo=o(n,"ContentHeaderFullBleedVideo",{contentAlign:"center",contentPosition:"above",mediaWidth:"fullbleed",isFullBleedVideo:!0}),n.SplitScreenWithMultiReviewContent=o(s,"SplitScreenWithMultiReviewContent",{}),e.exports=n},60459:(e,t,i)=>{const o=i(94184),n=i(45697),a=i(67294),r=i(36895),s=i(34042),l=i(65552),d=i(90227),c=i(28891),{formatInfoSliceItems:p}=i(11850),h=i(32574),g=i(10387),{SplitScreenContentHeaderPersistentAside:u}=i(41903),{SplitScreenContentHeaderSocialIcons:m}=i(38215),b=i(13134),{trackComponent:y}=i(40199),{MultiReviewContentHeaderArtist:S,MultiReviewContentHeaderByline:C,MultiReviewContentHeaderCaption:v,MultiReviewContentHeaderDek:w,MultiReviewContentHeaderHed:f,MultiReviewContentHeaderInfoSlice:T,MultiReviewContentHeaderForMusicReview:B,MultiReviewContentHeaderRubric:x,MultiReviewContentHeaderTitleBlock:D,MultiReviewContentHeaderWrapper:I,MultiReviewContentHeaderScoreBox:k,MultiReviewContentHeaderLeadWrapper:E,MultiReviewContentHeaderArtistLink:R,MultiReviewContentHeaderGrid:L,MultiReviewContentHeaderLede:A,MultiReviewContentHeaderSlideController:H,MultiReviewContentHeaderSlideControlButton:P,MultiReviewContentHeaderHedSpanSlashes:M,ImageCaptionTextCounter:$,ImageCaptionText:N,MultiReviewContentHeaderReleaseYear:W,ImageAlbumText:O}=i(63836),{useState:V}=a,F=({artistDetails:e,className:t,contributors:i,dangerousDek:n,itemsReviewed:s,infoSliceFields:l,rubric:b,rubricVariation:F,socialMedia:_,stickySocialAnchorBottom:j,stickySocialAnchorTop:U,persistentAsideAlign:G})=>{a.useEffect((()=>{y("MultiReviewContentHeader")}));const K=r[F]||r,[Y,Z]=V(0),q=s?.length,z=s[0]?.releaseYear;q>1&&delete l.label;const X=p(l);return a.createElement(I,{className:o("content-header",{[t]:t})},a.createElement(B,null,a.createElement(D,null,b&&a.createElement(x,{as:K,...b}),a.createElement(f,null,(e=>e?.map(((t,i)=>{const o=e.length-1;return a.createElement("span",{key:i},t?.dangerousHed,i<o&&a.createElement(M,null," / "))})))(s)),e&&a.createElement(R,{href:"/".concat(e?.uri)},a.createElement(S,{dangerouslySetInnerHTML:{__html:e?.name},lengthOfItems:q})),1===q&&z&&a.createElement(W,{"data-testid":"MultiReviewContentHeaderReleaseYear"},z)),(e=>{const t=e?.length;if(!Array.isArray(e)||t<=0)return null;const i=()=>{Z(Y===t-1?0:Y+1)},o=()=>{Z(0===Y?t-1:Y-1)},n=e=>{const t={ArrowLeft:o,ArrowRight:i};t[e.key]&&t[e.key]()};return a.createElement("div",null,e?.map(((e,r)=>{const{dangerousHed:s,publisher:l,releaseYear:c,musicRating:p}=e,u=0===r,m=r+1===t;return r===Y&&a.createElement(E,{key:r},a.createElement(A,{sources:e?.image?.sources,altText:e?.image?.altText}),a.createElement(k,{isBestNewMusic:p?.isBestNewMusic,isBestNewReissue:p?.isBestNewReissue},a.createElement(d,{rating:p?.score,isBestNewMusic:p?.isBestNewMusic,isBestNewReissue:p?.isBestNewReissue})),t>1&&a.createElement(a.Fragment,null,a.createElement(v,null,a.createElement($,null,r+1," of ",t,a.createElement(N,null,a.createElement(O,null,s),a.createElement(g,null),l,a.createElement(g,null),c))),a.createElement(H,{role:"presentation",onKeyDown:n,isBestNewMusic:p?.isBestNewMusic,isBestNewReissue:p?.isBestNewReissue},a.createElement(P,{ariaLabel:"prevSlide",isBackArrow:!0,onClickHandler:o,label:"",inputKind:"button",isIconButton:!0,isDisabled:u,isDisabledStyle:u,ButtonIcon:h}),a.createElement(P,{ariaLabel:"nextSlide",onClickHandler:i,label:"",inputKind:"button",isIconButton:!0,isDisabled:m,isDisabledStyle:m,ButtonIcon:h}))))})))})(s)),i&&a.createElement(C,{contributors:i,bylineVariation:"Item",lengthOfItems:q}),X.length>0&&a.createElement(L,null,a.createElement(T,null,a.createElement(c,{items:X}))),n&&a.createElement(L,null,a.createElement(w,{dangerouslySetInnerHTML:{__html:n}})),_&&a.createElement(u,{align:G,attributes:{shouldFadeOnMove:!0},anchorBottom:j,anchorTop:U,fullWidthSelector:".container--full, .full-bleed-ad, .callout--feature-large"},a.createElement(m,{..._,bookmarkTrackingType:"sticky",className:"social-icons--share"})))};F.propTypes={artistDetails:n.object,className:n.string,contributors:n.shape(s.propTypes.contributors),dangerousDek:n.string,infoSliceFields:n.object,itemsReviewed:n.array,persistentAsideAlign:n.oneOf(["left","left-lead-asset"]),rubric:n.shape(r.propTypes),rubricVariation:n.string,socialMedia:n.shape(b.propTypes),stickySocialAnchorBottom:l.propTypes.anchorBottom,stickySocialAnchorTop:l.propTypes.anchorTop},F.defaultProps={persistentAsideAlign:"left",stickySocialAnchorBottom:{selector:".page",edge:"bottom"},stickySocialAnchorTop:{selector:"[data-testid='MultiReviewContentHeaderWrapper']",edge:"bottom"}},F.displayName="MultiReviewContentHeader",e.exports=F},57122:(e,t,i)=>{e.exports=i(60459)},63836:(e,t,i)=>{const{default:o,css:n}=i(51117),{BaseText:a,BaseLink:r}=i(74327),{BREAKPOINTS:s}=i(85326),{calculateSpacing:l,getColorToken:d,getTypographyStyles:c,minScreen:p,getColorStyles:h}=i(79720),g=i(34042),u=i(48655),m=i(99956),{RubricLink:b}=i(7320),{ResponsiveClipWrapper:y}=i(499),{ResponsiveImageContainer:S}=i(7230),{GridItem:C}=i(14134),{InfoSliceList:v}=i(93892),w=i(7279),{BestNewMusicText:f,ScoreCircle:T,ScoreBoxWrapper:B}=i(92545),{BylineLink:x}=i(72369),D="0.4s",I="32px",k=o(a).withConfig({displayName:"MultiReviewContentHeaderHed"})`
  margin: 0;
  padding: ${l(4)} 0;
  font-style: italic;
  ${p(s.sm)} {
    padding: ${l(2)} 0;
  }
  ${({theme:e})=>h(e,"color","colors.consumption.lead.standard.heading")}
`;k.defaultProps={as:"h1",typeIdentity:"typography.definitions.consumptionEditorial.hed-standard"};const E=o("span").withConfig({displayName:"MultiReviewContentHeaderHedSpanSlashes"})`
  ${({theme:e})=>h(e,"color","colors.consumption.body.standard.divider")}
`,R=o(a).withConfig({displayName:"MultiReviewContentHeaderArtist"})`
  margin: 0;

  ${({lengthOfItems:e})=>e&&"{font-size : 28px;}"}

  ${({theme:e})=>h(e,"color","colors.consumption.lead.standard.description")}
`;R.defaultProps={as:"div",typeIdentity:"typography.definitions.consumptionEditorial.description-core"};const L=o(r).withConfig({displayName:"MultiReviewContentHeaderArtistLink"})`
  display: inline-block;
  margin-top: ${l(2)};
  margin-bottom: ${l(2)};
  vertical-align: middle;

  &:link {
    text-decoration: none;
  }
`,A=o(a).withConfig({displayName:"MultiReviewContentHeaderDek"})`
  padding-top: ${l(1)};
  padding-bottom: ${l(3)};
  text-align: center;
`;A.defaultProps={as:"div",typeIdentity:"typography.definitions.consumptionEditorial.description-core"};const H=o.div.withConfig({displayName:"MultiReviewContentHeaderInfoSlice"})`
  align-items: center;
  padding-top: ${l(0)};

  ${v} {
    justify-content: center;
    border-width: 0;
  }
`,P=o.div.withConfig({displayName:"MultiReviewContentHeaderTitleBlock"})`
  ${`\n  padding-right: ${l(3)};\n  padding-left: ${l(3)};\n\n  ${p(s.xl)} {\n    padding-right: 0;\n    padding-left: 0;\n  }\n  ${p(s.md)} {\n    padding-right: 0;\n  }\n`};

  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  text-align: center;

  > * {
    max-width: 500px;
  }
`,M=o.div.withConfig({displayName:"MultiReviewContentHeaderLeadWrapper"})`
  display: grid;
  grid-template-columns: repeat(12, 2fr);
  align-items: left;
  justify-content: center;
  text-align: center;

  ${y} {
    display: block;
  }
`,$=o.div.withConfig({displayName:"MultiReviewContentHeaderScoreBox"})`
  grid-column: 8 / span 5;
  align-self: center;
  ${p(s.sm)} {
    margin-bottom: 0;
    padding-left: ${l(2.5)};
    ${T} {
      margin-right: 3px;
      margin-bottom: 0;
      margin-left: 3px;
      width: 111px;
      height: 111px;
    }
    ${B} {
      width: max-content;
    }
  }
  ${p(s.md)} {
    margin-bottom: ${l(0)};
    padding-left: ${l(2.5)};
  }
  ${p(s.lg)} {
    margin-bottom: ${l(0)};
    padding-left: ${l(4)};
    ${T} {
      width: 134px;
      height: 134px;
    }
  }

  ${T} {
    margin-bottom: 0;
  }

  ${f} {
    width: auto;
    height: 26px;
  }

  ${({isBestNewMusic:e,isBestNewReissue:t})=>(e||t)&&n`
      ${B} {
        svg {
          margin-bottom: 0;
          margin-left: ${l(0)};
        }
      }
      ${T} {
        margin-top: 16px;
        margin-bottom: ${l(2)};
        padding-bottom: 0;
      }
      ${p(s.sm)} {
        ${T} {
          margin-top: 12px;
          margin-bottom: 12px;
        }
      }
    `}
`,N=o(g).withConfig({displayName:"MultiReviewContentHeaderByline"})`
  padding-bottom: ${l(1)};

  ${c("typography.definitions.globalEditorial.accreditation-feature")}

  ${x} {
    ${({lengthOfItems:e})=>e>1&&n`
        ${c("typography.definitions.globalEditorial.accreditation-core")}
      `}
  }
`,W=o.div.withConfig({displayName:"MultiReviewContentHeaderCaption"})`
  display: flex;
  grid-column: 1 / span 7;
  margin: 0;
  margin-bottom: ${l(4)};
  padding-top: ${l(1)};
  text-align: left;

  svg {
    width: ${l(2.5)};
    height: ${l(2.5)};
    vertical-align: bottom;
  }

  ${p(s.xxl)} {
    grid-column: 3 / span 5;
  }

  ${p(s.xl)} {
    grid-column: 2 / span 6;
  }
`,O=o.div.withConfig({displayName:"MultiReviewContentHeaderRubric"})`
  &:only-child {
    margin-right: 0;
  }

  display: inline-flex;
  margin: ${l(4)} ${l(.5)} 0
    ${l(.5)};

  ${({theme:e})=>c(e,"typography.definitions.globalEditorial.context-primary")}

  ${p(s.md)} {
    margin: 0 ${l(2)} 0 0;
  }

  ${b} {
    vertical-align: baseline;
  }
`,V=o(m).withConfig({displayName:"MultiReviewContentHeaderLede"})`
  grid-column: 1 / span 7;

  ${p(s.xxl)} {
    grid-column: 3 / span 5;
  }

  ${p(s.xl)} {
    grid-column: 2 / span 6;
  }

  .responsive-image {
    width: 100%;
    height: 100%;
  }

  ${S} {
    width: 100%;
    height: auto;
    object-fit: cover;
  }
`,F=o(u.EvenAny).withConfig({displayName:"MultiReviewContentHeaderForMusicReview"})`
  border-bottom: 1px solid
    ${d("colors.consumption.lead.standard.divider")};

  &.grid-even-any {
    ${p(s.sm)} {
      ${C} {
        :nth-of-type(2) {
          margin-top: ${l(2)};
          margin-right: ${l(3)};
          margin-left: ${l(3)};
        }
      }
      ${V} {
        ${S} {
          object-fit: contain;
        }
      }
    }
    ${p(s.lg)} {
      ${C} {
        :nth-of-type(2) {
          margin-right: 0;
        }
      }
    }

    ${p(s.md)} {
      ${C} {
        :nth-of-type(2) {
          margin-top: ${l(4)};
          margin-left: 0;
        }
      }
      grid-template-columns: 50% auto;
    }

    ${p("980px")} {
      grid-template-columns: 50% auto;
    }
  }
`,_=o(u.WithMargins).withConfig({displayName:"MultiReviewContentHeaderGrid"})`
  > ${C} {
    grid-column: 1 / -1;
    ${p(s.md)} {
      grid-column: 2 / -2;
    }
  }
`,j=o.header.withConfig({displayName:"MultiReviewContentHeaderWrapper"})``,U=o.div.withConfig({displayName:"MultiReviewContentHeaderSlideController"})`
  display: inline-block;
  grid-column: 8 / span 3;
  margin-bottom: ${l(4)};
  margin-left: auto;
  padding-top: ${l(1)};
  text-align: center;

  ${p(s.sm)} {
    grid-column: 10 / span 3;
  }

  ${p(s.lg)} {
    grid-column: 9 / span 3;
  }

  ${p(s.xl)} {
    grid-column: 8 / span 3;
  }

  ${p(s.xxl)} {
    margin-right: ${l(3)};
    padding-top: ${l(0)};
  }
`,G=o(w.Utility).withConfig({displayName:"MultiReviewContentHeaderSlideControlButton"})`
  display: inline-block;
  /* This +10 is to offset the lag that happens when transitioning a svg fill-color  */
  transition: transform ${D+10} ease-in-out;
  border: 1px solid;
  ${({theme:e})=>h(e,"border-color","colors.interactive.base.black")};
  background-color: transparent;
  cursor: pointer;
  padding: 0;
  width: ${I};
  min-width: ${I};
  height: ${I};

  &.button--utility + &.button--utility {
    margin-top: 0;
  }

  && {
    &:focus,
    &:hover,
    &:active {
      border-width: 1px;
      background-color: transparent;
    }

    ${({isDisabled:e})=>e&&`\n      opacity: 0.8;\n      ${({theme:e})=>h(e,"border-color","colors.interactive.base.light")};\n      pointer-events: none;\n\n      svg {\n        ${({theme:e})=>h(e,"fill","colors.interactive.base.light")};\n      }\n    `}
  }

  &:focus,
  &:hover {
    border: 1px solid;
    background-color: none;

    ${({theme:e})=>h(e,"border-color","colors.interactive.base.brand-primary")};

    svg {
      ${({theme:e})=>h(e,"fill","colors.interactive.base.brand-primary")};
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
      ${({theme:e})=>h(e,"fill","colors.interactive.base.light")};
    }
  }

  svg {
    position: relative;
    right: -1px; /* Small offset from icon's center */
    transform: scale(0.6);
    transition: fill ${D} ease-in-out;

    height: ${l(3)};
    ${({theme:e})=>h(e,"fill","colors.interactive.base.black")};
  }

  ${({isBackArrow:e})=>e?"transform: rotate(180deg) scale(0.6);":`margin-left: ${l(2)}`}
`,K=o(a).withConfig({displayName:"ImageCaptionTextCounter"})`
  ${({theme:e})=>c(e,"typography.definitions.globalEditorial.accreditation-core")}

  ${({theme:e})=>h(e,"color","colors.consumption.lead.standard.context-signature")}
`,Y=o("span").withConfig({displayName:"ImageCaptionText"})`
  padding-left: 5px;
  ${({theme:e})=>c(e,"typography.definitions.globalEditorial.accreditation-core")}

  ${({theme:e})=>h(e,"color","colors.consumption.lead.standard.context-tertiary")}
`,Z=o("span").withConfig({displayName:"ImageAlbumText"})`
  font-style: italic;
`,q=o.time.withConfig({displayName:"MultiReviewContentHeaderReleaseYear"})`
  ${c("typography.definitions.globalEditorial.context-tertiary")};
`;e.exports={MultiReviewContentHeaderArtist:R,MultiReviewContentHeaderByline:N,MultiReviewContentHeaderCaption:W,MultiReviewContentHeaderDek:A,MultiReviewContentHeaderHed:k,MultiReviewContentHeaderInfoSlice:H,MultiReviewContentHeaderForMusicReview:F,MultiReviewContentHeaderRubric:O,MultiReviewContentHeaderTitleBlock:P,MultiReviewContentHeaderWrapper:j,MultiReviewContentHeaderScoreBox:$,MultiReviewContentHeaderLeadWrapper:M,MultiReviewContentHeaderArtistLink:L,MultiReviewContentHeaderGrid:_,MultiReviewContentHeaderLede:V,MultiReviewContentHeaderSlideController:U,MultiReviewContentHeaderSlideControlButton:G,MultiReviewContentHeaderHedSpanSlashes:E,ImageCaptionTextCounter:K,ImageCaptionText:Y,MultiReviewContentHeaderReleaseYear:q,ImageAlbumText:Z}},17930:(e,t,i)=>{const o=i(45697),n=i(94184),a=i(67294),{useIntl:r}=i(5917),s=i(77333),l=i(7279),d=i(6046),{trackComponent:c}=i(40199),p=i(30970).Z,{ReviewRatingDataLabel:h,ReviewRatingDataWrapper:g,ReviewRatingDataValue:u,ReviewRatingDataExplainer:m,ReviewRatingDataExplainerModal:b,ReviewRatingDataExplainerModalList:y,ReviewRatingDataExplainerModalListRating:S,ReviewRatingDataExplainerModalListDescribe:C}=i(73703),v=({className:e,rating:t,ratingList:i})=>{a.useEffect((()=>{c("ReviewRatingData")}),[]);const o=r(),[v,w]=a.useState(!0),f=()=>{w(!v)},T=a.createElement(b,{className:"review-rating-data__rating-explainer-modal"},i.map(((e,t)=>a.createElement(y,{key:e},a.createElement(S,{as:"span"},t+1),a.createElement(C,{as:"span"},e)))));return a.createElement(g,{className:n("review-rating-data",e)},a.createElement(h,{className:"review-rating-data__label"},o.formatMessage(p.dataLabel)),a.createElement(u,null,t,"/10"),a.createElement(m,null,a.createElement(l.Utility,{isIconButton:!0,ButtonIcon:s,className:"review-rating-data__info-button",label:o.formatMessage(p.buttonLabel),onClickHandler:f,role:"button"}),!v&&a.createElement(d,{className:"alert__tooltip",arrowPosition:52,gaIdentifier:"review-rating-explainer",isVisible:!0,isTooltip:!0,onClose:f,shouldUseArrow:!0},T)))};v.propTypes={className:o.string,rating:o.number,ratingList:o.array},v.defaultProps={rating:0,ratingList:[]},v.displayName="ReviewRatingData",e.exports=v},88752:(e,t,i)=>{const{asConfiguredComponent:o}=i(36380),n=i(17930);e.exports=o(n,"ReviewRatingData")},73703:(e,t,i)=>{const o=i(51117).default,{BaseText:n}=i(74327),{calculateSpacing:a,getTypographyStyles:r,getColorToken:s}=i(79720),l=o.div.withConfig({displayName:"ReviewRatingDataWrapper"})`
  display: flex;
  position: relative;
  flex-direction: row;
  align-items: center;
  margin-top: ${a(2)};
  width: 100%;
`,d=o(n).withConfig({displayName:"ReviewRatingDataLabel"})`
  margin-right: ${a(1)};
`;d.defaultProps={as:"span",typeIdentity:"typography.definitions.consumptionEditorial.subhed-aux-primary"};const c=o(n).withConfig({displayName:"ReviewRatingDataValue"})`
  ${({theme:e})=>r(e,"typography.definitions.consumptionEditorial.subhed-aux-primary")}
  color: ${({theme:e})=>s(e,"colors.consumption.body.standard.subhed")};
`,p=o.div.withConfig({displayName:"ReviewRatingDataExplainer"})`
  margin-left: ${a(.5)};

  .review-rating-data__info-button,
  .review-ratingdata__close-button {
    margin: 0;
    border: 0;
    background-color: ${({theme:e})=>s(e,"colors.interactive.base.white")};
    fill: ${({theme:e})=>s(e,"colors.consumption.body.standard.accent")};
    padding: 0;

    &:hover,
    &:focus {
      border: 0;
      background: none;
    }
  }

  .icon {
    padding-right: 5px;
    width: 24px;
    height: 24px;
  }

  .review-rating-data__info-button {
    .button__icon-container,
    .icon {
      padding-right: 0;
      width: 18px;
      height: 18px;
    }
  }

  .icon.icon-close {
    width: 35px;
    height: 35px;
  }
`,h=o.div.withConfig({displayName:"ReviewRatingDataExplainerModal"})`
  padding: ${a(2)} 0 ${a(2)}
    ${a(2)};
`,g=o.div.withConfig({displayName:"ReviewRatingDataExplainerModalList"})`
  display: flex;
  letter-spacing: 0;
`,u=o.span.withConfig({displayName:"ReviewRatingDataExplainerModalListRating"})`
  flex: 1;
  ${({theme:e})=>r(e,"typography.definitions.consumptionEditorial.citation")}
  font-weight: bold;
`,m=o.span.withConfig({displayName:"ReviewRatingDataExplainerModalListDescribe"})`
  flex: 9;
  ${({theme:e})=>r(e,"typography.definitions.consumptionEditorial.citation")}
`;e.exports={ReviewRatingDataLabel:d,ReviewRatingDataWrapper:l,ReviewRatingDataValue:c,ReviewRatingDataExplainer:p,ReviewRatingDataExplainerModal:h,ReviewRatingDataExplainerModalList:g,ReviewRatingDataExplainerModalListRating:u,ReviewRatingDataExplainerModalListDescribe:m}},30970:(e,t,i)=>{const o=i(5917);t.Z=(0,o.defineMessages)({dataLabel:{id:"ReviewRatingData.DataLabel",defaultMessage:"Rating:",description:"Label for rating"},buttonLabel:{id:"ReviewRatingData.ButtonLabel",defaultMessage:"Open rating explainer",description:"Label for rating explainer button"}})},98810:(e,t,i)=>{const o=i(67294),n=i(45697),a=i(93839),{SplitScreenContentHeaderLede:r,SplitScreenContentHeaderLedeBlock:s}=i(41903),l=({captionCredit:e,className:t,isCNEVideo:i,lede:n,socialMedia:l})=>{if(!n)return null;if(i){if(!n.scriptEmbedUrl)return null;let e=null;"cnevideo"===n.modelName&&n.cneVideoOverrides&&Object.keys(n.cneVideoOverrides).length&&(e={...n.cneVideoOverrides});const i=e?{shouldAutoplay:Boolean(!e.disableAutoplay),shouldMute:Boolean(e.muted),shouldPlayContinuously:Boolean(e.continuousPlay),isStickyType:Boolean(e.sticky),shouldDisableAds:Boolean(e.disableAds),shouldLoopVideo:Boolean(e.loopVideo)}:{shouldAutoplay:!0};return o.createElement(s,{"data-testid":"ContentHeaderLeadAsset",className:t},o.createElement(a,{hasMargins:!1,...i,scriptUrl:n.scriptEmbedUrl}))}return o.createElement(s,{"data-testid":"ContentHeaderLeadAsset",className:t},o.createElement(r,{...n}),e,l)};l.propTypes={captionCredit:n.object,className:n.string,isCNEVideo:n.bool,lede:n.object,socialMedia:n.object},e.exports=l},68660:(e,t,i)=>{const o=i(94184),n=i(45697),a=i(67294),{useIntl:r}=i(5917),s=i(23493),l=i(3650).Z,{mapSourcesToSegmentedSources:d}=i(28679),c=i(98810),p=i(98288),h=i(36895),g=i(28891),u=i(90227),m=i(34042),b=i(65552),y=i(13134),S=i(44287),C=i(84885),{formatInfoSliceItems:v}=i(11850),w=i(19688),{useNativeShare:f}=i(8998),{getThemedBylineVariation:T}=i(41317),{getOverrideBehaviour:B}=i(66528),{trackComponent:x}=i(40199),{BookmarkIcon:D}=i(47649),{SplitScreenContentHeaderArtist:I,SplitScreenContentHeaderArtistSlash:k,SplitScreenContentHeaderArtistWrapper:E,SplitScreenContentHeaderByline:R,SplitScreenContentHeaderCaption:L,SplitScreenContentHeaderContributorImage:A,SplitScreenContentHeaderDek:H,SplitScreenContentHeaderDekDown:P,SplitScreenContentHeaderDivider:M,SplitScreenContentHeaderHed:$,SplitScreenContentHeaderMain:N,SplitScreenContentHeaderInfoSlice:W,SplitScreenContentHeaderForMusicReview:O,SplitScreenContentHeaderNativeShareButton:V,SplitScreenContentHeaderPublishDate:F,SplitScreenContentHeaderRating:_,SplitScreenContentHeaderRubric:j,SplitScreenContentHeaderRubricIssueDate:U,SplitScreenContentHeaderSignageRubric:G,SplitScreenContentHeaderSocialShare:K,SplitScreenContentHeaderTitleBlock:Y,SplitScreenContentHeaderWrapper:Z,SplitScreenContentHeaderScoreBox:q,SplitScreenContentHeaderLeadWrapper:z,SplitScreenContentHeaderArtistLink:X,SplitScreenContentHeaderGrid:J,SplitScreenContentHeaderPersistentAside:Q,SplitScreenContentHeaderReleaseYear:ee,SplitScreenContentHeaderLeadOverride:te,SplitScreenContentHeaderOffersCTA:ie}=i(41903),{SplitScreenContentHeaderSocialIcons:oe}=i(38215),{doHideBookmark:ne,doDisplayBookmark:ae}=i(49214),{BREAKPOINTS:re}=i(85326),se=({contributors:e,contributorsPosition:t,hasInvertedBylineLink:i,hideContributors:o,hideIssueDate:n,hidePublishDate:r,issueDate:s,issueDatePostfix:l,issueLink:d,publishDate:c,publishDatePosition:p,rubric:g,rubricVariation:u,hideRubric:m,themedBylineVariation:b})=>{const y=h[u]||h,S=h.Item,C=e&&0!==Object.keys(e).length;return a.createElement("div",{"data-testid":"ContentHeaderRubric"},C&&!o&&"top"===t&&a.createElement(R,{contributors:e,bylineVariation:b,isCompact:!1,contributorsPosition:t,hasInvertedBylineLink:i}),g&&!m&&a.createElement(j,{as:y,...g}),!n&&s&&a.createElement(U,{as:S,name:l?`${s}${l}`:s,url:d}),!r&&c&&"top"===p&&a.createElement(F,{"data-testid":"ContentHeaderPublishDate"},c))};se.propTypes={contributors:n.object,contributorsPosition:n.oneOf(["top","bottom"]),hasInvertedBylineLink:n.bool,hideContributors:n.bool,hideIssueDate:n.bool,hidePublishDate:n.bool,hideRubric:n.bool,issueDate:n.string,issueDatePostfix:n.string,issueLink:n.string,publishDate:n.string,publishDatePosition:n.oneOf(["top","bottom"]),rubric:n.shape(h.propTypes),rubricVariation:n.string,themedBylineVariation:n.string};const le=({signage:e,shouldDisplaySignage:t})=>e&&t?a.createElement("div",{"data-testid":"ContentHeaderRubricSignage"},a.createElement(G,{name:e})):null;le.propTypes={shouldDisplaySignage:n.bool,signage:n.string};const de=(e,t,i,o,n,r,s,l)=>n&&a.createElement(K,{...n,hasSocialShare:!0,hasStickySocialIcons:e,hideSocialIcons:t,hideSocialIconsOnMobile:i,socialIconsToHide:o,socialMediaPositionInMobile:r,...l&&{hasSplitScreenSocialShareReduceTopSpacing:s}}),ce=(e,t)=>(t?.caption||t?.credit)&&!e&&a.createElement(J,null,a.createElement(L,{dangerousCaptionText:t.caption,dangerousCredit:t.credit})),{useRef:pe,useEffect:he}=a,ge=({artists:e,brandSlug:t,captionPosition:i,className:n,contentAlign:p,contributorImage:h,dangerousHed:m,dangerousDek:b,shouldRemoveBylineTopMargin:y,hasContributorImageBackground:S,showFullHeaderViewInMobile:L,hasInvertedBylineLink:j,hasMargin:U,hasSplitScreenSocialShareReduceTopSpacing:G,hasStickySocialIcons:K,hasNativeShareButton:ge,hideContributorTitle:ue,hideContributors:me,hideDangerousDek:be,hideHeaderDividerInMobile:ye,hasImageBottomSpacing:Se,hideIssueDate:Ce,hidePublishDate:ve,hideRubric:we,socialIconsToHide:fe,hideSocialIcons:Te,hideSocialIconsOnMobile:Be,hideCaption:xe,imageAlignment:De,infoSliceFields:Ie,interactiveOverride:ke,isInset:Ee,isMusicReview:Re,isTextRight:Le,isTrackReview:Ae,issueDate:He,issueDatePostfix:Pe,issueLink:Me,isRatingClickable:$e,isSplitScreenArtistLarge:Ne,rubric:We,rubricVariation:Oe,contributors:Ve,contributorsPosition:Fe,bylineVariation:_e,persistentAsideAlign:je,publishDate:Ue,publishDatePosition:Ge,lede:Ke,ledeContentAlign:Ye,modifiedDate:Ze,musicRating:qe,offers:ze,offersCTA:Xe,shouldEnableNativeShareOnDesktop:Je,shouldFitToViewport:Qe,showBookmarked:et,shouldHeaderFitToViewport:tt,showContentDivider:it,showContributorImage:ot,showHeaderDivider:nt,socialDescription:at,socialMedia:rt,socialMediaPositionInMobile:st,socialTitle:lt,stickySocialAnchorBottom:dt,stickySocialAnchorTop:ct,theme:pt,rating:ht,signage:gt,shouldDisplaySignage:ut,showReviewLink:mt,textAlign:bt,shouldAlignCenterWhenNoCaption:yt})=>{const[St,Ct]=a.useState("100vw");a.useEffect((()=>{if(x("SplitScreenContentHeader"),Ee){const e=`(min-width: ${re.md})`;if(window.matchMedia(e).matches){const e=window.visualViewport?.width;e&&Ct(`${e}px`)}}}),[Ee]);const vt="CTA-firework"===B(ke),wt=T({bylineVariation:_e,theme:pt}),{showNativeShareButton:ft,pageUrl:Tt}=f(ge,Je),{score:Bt,isBestNewMusic:xt,isBestNewReissue:Dt}=qe,It=v(Ie),kt=Ie?.releaseYear,Et=(e=>{if(!e)return;const t={...e};return new Set(["photo","cartoon"]).has(e.contentType)&&!e.segmentedSources&&e.sources&&(t.segmentedSources=d(e.sources)),t})(Ke),Rt="cnevideo"===Ke?.modelName,Lt=!Ke||Rt,{rating:At,count:Ht}=ht||{},Pt=Re?O:N,{formatMessage:Mt}=r(),$t={},Nt=pe();"belowImage"===i&&($t.captionCredit=ce(xe,Ke)),"inLeadWrapperBelowImg"===st&&($t.socialMedia=de(K,Te,Be,fe,rt,st,L));const Wt=()=>{(e=>{const t=e.current&&e.current.offsetTop,i=window.pageYOffset;return Math.abs(i)>Math.abs(t)})(Nt)?ae():ne()};he((()=>{const e=s(Wt,100);return window.addEventListener("scroll",e,{passive:!0}),()=>{window.removeEventListener("scroll",e)}}));const Ot=Ze&&{datetime:Ze},Vt=Ee&&Et?.segmentedSources?.lg[0]?.aspectRatio,Ft=Vt&&-1!==(_t=Vt).indexOf(":")?_t.split(":"):null;var _t;const jt=yt&&(!Ke?.caption||""===Ke?.caption);return a.createElement(Z,{className:o("content-header",{[n]:n}),contentHeaderTheme:pt,isFullWidth:Lt,isTextRight:Le,isInset:Ee,imageAlignment:De,ledeContentAlign:Ye,shouldFitToViewport:!Qe,isMusicReview:Re,"data-testid":"SplitScreenContentHeaderWrapper",showHeaderDivider:nt,socialMediaPositionInMobile:st,hideSocialIconsOnMobile:Be,hideSocialIcons:Te,shouldHeaderFitToViewport:tt,captionPosition:i,hidePublishDate:ve,mediaContentType:Et?.contentType||"",hasInvertedBylineLink:j,hasMargin:U,imgAspectRatioForDesktop:Ft,viewportWidth:St,hasLedeTextAlignCenterForMobile:jt,hasPublishDateBottomPadding:L&&(!rt||Te||Be),...L&&{hasImageBottomSpacing:Se,hideHeaderDividerInMobile:ye}},a.createElement(Pt,{shouldFitToViewport:!Qe},a.createElement(Y,{contentAlign:p,textAlign:bt},a.createElement(le,{signage:gt,shouldDisplaySignage:ut}),a.createElement(se,{contributors:Ve,contributorsPosition:Fe,rubric:We,rubricVariation:Oe,hideContributors:me,hideIssueDate:Ce,hidePublishDate:ve,issueDate:He,issueDatePostfix:Pe,issueLink:Me,publishDate:Ue,publishDatePosition:Ge,hideRubric:we,hasInvertedBylineLink:j,themedBylineVariation:wt,shouldRemoveBylineTopMargin:y}),a.createElement($,{dangerouslySetInnerHTML:{__html:m},"data-testid":"ContentHeaderHed",isMusicReview:Re}),vt&&a.createElement(te,{dangerouslySetInnerHTML:{__html:ke.markup}}),it&&a.createElement(M,{ledeContentAlign:Ye,hasLedeTextAlignCenterForMobile:jt}),e&&Re?a.createElement(E,{isMusicReview:Re},0===e.length&&a.createElement(I,{isSplitScreenArtistLarge:Ne},Mt(l.variousArtists)),e.map(((t,i)=>a.createElement(a.Fragment,{key:i},a.createElement(X,{key:i,href:"/".concat(t.uri)},a.createElement(I,{dangerouslySetInnerHTML:{__html:t.name},isSplitScreenArtistLarge:Ne})),!(i===e.length-1)&&a.createElement(k,{dangerouslySetInnerHTML:{__html:" / "},isSplitScreenArtistLarge:Ne}))))):!be&&b&&a.createElement(H,{dangerouslySetInnerHTML:{__html:b}}),ot&&h&&a.createElement(A,{...h,sizes:"66px",hasContributorImageBackground:S}),Ve&&!me&&"bottom"===Fe&&a.createElement(R,{contributors:Ve,bylineVariation:wt,isCompact:!1,hasInvertedBylineLink:j,...L&&{shouldRemoveBylineTopMargin:y}}),!ve&&"bottom"===Ge&&a.createElement(F,{"data-testid":"ContentHeaderPublishDate",hasPublishDateBottomPadding:L&&(!rt||Te||Be),...Ot},Ue),(Re||Ae)&&kt&&a.createElement(ee,{"data-testid":"SplitScreenContentHeaderReleaseYear"},kt),et&&a.createElement("div",{ref:Nt},a.createElement(D,{bookmarkTrackingType:"header",link:{label:"Save story",url:"#",network:"bookmark",behavior:"bookmark"},theme:"standard",type:"thin",isUrlBookmark:!0,isBookmarkButton:!0})),!!At&&!!Ht&&a.createElement(_,{averageRatingCount:Math.round(10*At)/10,brandSlug:t,hasBorderTop:!0,showReviewLink:mt,link:{label:Mt(l.ratingLinkLabel),onClick:e=>{e.preventDefault();const t=document.getElementById("reviews"),{top:i}=C(t);t?.focus(),window.scrollTo(0,i-56)},url:"#reviews"},totalRatingCount:Ht,isRatingClickable:$e}),ze?.length&&a.createElement(ie,{hideTopDisclaimerOnMobile:!0,showHeaderButton:!0,ctaText:Xe,offers:ze}),ft?a.createElement(V,null,a.createElement(w,{shareData:{url:Tt,title:lt,text:at}})):de(K,Te,Be,fe,rt,st,G,L)),a.createElement(z,{isMusicReview:Re},a.createElement(c,{lede:Et,isCNEVideo:Rt,...$t}),Re&&a.createElement(q,null,a.createElement(u,{rating:Bt,isBestNewMusic:xt,isBestNewReissue:Dt,isTrackReview:Ae})))),"belowHeader"===i&&ce(xe,Ke),Ve&&me&&a.createElement(R,{contributors:Ve,bylineVariation:ue?"Item":_e,isCompact:!1,isMusicReview:Re}),It.length>0&&a.createElement(J,null,a.createElement(W,null,a.createElement(g,{items:It,isMusicReview:Re}))),!be&&Re&&b&&a.createElement(J,null,a.createElement(P,{dangerouslySetInnerHTML:{__html:b}})),!ft&&K&&rt&&a.createElement(Q,{align:je,attributes:{shouldFadeOnMove:!0},anchorBottom:dt,anchorTop:ct,fullWidthSelector:".container--full, .full-bleed-ad, .callout--feature-large"},a.createElement(oe,{...rt,bookmarkTrackingType:"sticky",className:"social-icons--share"})))};ge.propTypes={artists:n.array,brandSlug:n.string,bylineVariation:n.string,captionPosition:n.oneOf(["belowHeader","belowImage"]),className:n.string,contentAlign:n.oneOf(["center","left"]),contributorImage:n.shape(p.propTypes),contributors:n.shape(m.propTypes.contributors),contributorsPosition:n.oneOf(["top","bottom"]),dangerousDek:n.string,dangerousHed:n.string.isRequired,hasContributorImageBackground:n.bool,hasImageBottomSpacing:n.bool,hasInvertedBylineLink:n.bool,hasMargin:n.bool,hasNativeShareButton:n.bool,hasSplitScreenSocialShareReduceTopSpacing:n.bool,hasStickySocialIcons:n.bool,hideCaption:n.bool,hideContributors:n.bool,hideContributorTitle:n.bool,hideDangerousDek:n.bool,hideHeaderDividerInMobile:n.bool,hideIssueDate:n.bool,hidePublishDate:n.bool,hideRubric:n.bool,hideSocialIcons:n.bool,hideSocialIconsOnMobile:n.bool,imageAlignment:n.oneOf(["center","top","left","right","bottom"]),infoSliceFields:n.object,interactiveOverride:n.shape({markup:n.string,behavior:n.string}),isInset:n.bool,isMusicReview:n.bool,isRatingClickable:n.bool,isSplitScreenArtistLarge:n.bool,issueDate:n.string,issueDatePostfix:n.string,issueLink:n.string,isTextRight:n.bool,isTrackReview:n.bool,lede:n.oneOfType([n.shape(p.propTypes)]),ledeContentAlign:n.oneOf(["left","center"]),modifiedDate:n.string,musicRating:n.object,offers:n.array,offersCTA:n.string,persistentAsideAlign:n.oneOf(["left","left-lead-asset"]),publishDate:n.string.isRequired,publishDatePosition:n.oneOf(["top","bottom"]),rating:n.shape(S.propTypes),rubric:n.shape(h.propTypes),rubricVariation:n.string,shouldAlignCenterWhenNoCaption:n.bool,shouldDisplaySignage:n.bool,shouldEnableNativeShareOnDesktop:n.bool,shouldFitToViewport:n.bool,shouldHeaderFitToViewport:n.bool,shouldRemoveBylineTopMargin:n.bool,showBookmarked:n.bool,showContentDivider:n.bool,showContributorImage:n.bool,showFullHeaderViewInMobile:n.bool,showHeaderDivider:n.bool,showReviewLink:n.bool,signage:n.string,socialDescription:n.string,socialIconsToHide:n.array,socialMedia:n.shape(y.propTypes),socialMediaPositionInMobile:n.oneOf(["inLeadWrapperBelowImg","inTitleBlock"]),socialTitle:n.string,stickySocialAnchorBottom:b.propTypes.anchorBottom,stickySocialAnchorTop:b.propTypes.anchorTop,textAlign:n.oneOf(["left","center"]),theme:n.oneOf(["standard","inverted","special"])},ge.defaultProps={brandSlug:"",captionPosition:"belowHeader",contentAlign:"center",contributorsPosition:"bottom",hasContributorImageBackground:!1,hasInvertedBylineLink:!1,hasMargin:!1,hasStickySocialIcons:!0,hideCaption:!1,hideContributorTitle:!1,hideContributors:!1,hideDangerousDek:!1,hidePublishDate:!1,hideRubric:!1,hideSocialIcons:!1,hideSocialIconsOnMobile:!1,imageAlignment:"center",isInset:!1,isTextRight:!1,issueDatePostfix:" Issue",ledeContentAlign:"left",musicRating:{score:null},persistentAsideAlign:"left",publishDatePosition:"bottom",shouldAlignCenterWhenNoCaption:!1,shouldEnableNativeShareOnDesktop:!1,shouldFitToViewport:!0,shouldHeaderFitToViewport:!1,showBookmarked:!1,showContentDivider:!1,showContributorImage:!0,showFullHeaderViewInMobile:!1,showHeaderDivider:!0,showReviewLink:!0,socialIconsToHide:[],socialMediaPositionInMobile:"inTitleBlock",stickySocialAnchorBottom:{selector:".page",edge:"bottom"},stickySocialAnchorTop:{selector:"[data-testid='SplitScreenContentHeaderWrapper']",edge:"bottom"},textAlign:"center",theme:"standard"},ge.displayName="SplitScreenContentHeader",e.exports=ge},72149:(e,t,i)=>{e.exports=i(68660)},3650:(e,t,i)=>{const o=i(5917);t.Z=(0,o.defineMessages)({ratingLinkLabel:{id:"SplitScreenContentHeader.RatingLinkLabel",defaultMessage:"Read Reviews",description:"SplitScreenContentHeader component Rating Link Label"},variousArtists:{id:"SplitScreenContentHeader.VariousArtists",defaultMessage:"Various Artists",description:"SplitScreenContentHeader component various artists text"}})},11850:e=>{const t={genre:"Genre:",label:"Label:",reviewDate:"Reviewed:"};e.exports={formatInfoSliceItems:e=>{if(!e)return[];const i=[];return Object.keys(e).forEach((o=>{e[o]&&e[o].length&&t[o]&&i.push({key:t[o],value:e[o]})})),i}}},5999:(e,t,i)=>{const o=i(45697),n=i(67294),{InfoSliceValue:a,InfoSliceKey:r,InfoSliceItem:s,InfoSliceListItem:l,InfoSliceList:d,InfoSliceWrapper:c}=i(93892),{trackComponent:p}=i(40199),h=({className:e,items:t,isMusicReview:i})=>(n.useEffect((()=>{p("InfoSlice")}),[]),t&&0!==t.length?n.createElement(c,{className:e},n.createElement(d,{isMusicReview:i},t.map((e=>{const{key:t,value:i}=e;return t&&i?n.createElement(l,{key:t.toString().toLowerCase()},n.createElement(s,null,n.createElement(r,null,t),n.createElement(a,null,i))):null})))):null);h.propTypes={className:o.string,isMusicReview:o.bool,items:o.arrayOf(o.shape({key:o.string,value:o.string}))},h.defaultProps={isMusicReview:!1},e.exports=h},28891:(e,t,i)=>{e.exports=i(5999)},93892:(e,t,i)=>{const o=i(51117).default,{calculateSpacing:n,getColorStyles:a}=i(79720),{BaseText:r}=i(74327),{BREAKPOINTS:s}=i(85326),{maxThresholds:l}=i(28657),d=o(r).withConfig({displayName:"InfoSliceValue"})`
  display: table-cell;
  vertical-align: top;
`;d.defaultProps={colorToken:"colors.consumption.body.standard.body",typeIdentity:"typography.definitions.globalEditorial.numerical-small"};const c=o(r).withConfig({displayName:"InfoSliceKey"})`
  display: table-cell;
  padding-right: ${n(1)};
  vertical-align: top;
`;c.defaultProps={colorToken:"colors.consumption.body.standard.subhed",typeIdentity:"typography.definitions.globalEditorial.context-title"};const p=o.div.withConfig({displayName:"InfoSliceItem"})`
  display: table;
  align-items: center;
  padding: ${n(.5)} 0;
`,h=o.li.withConfig({displayName:"InfoSliceListItem"})`
  @media (max-width: ${l.md}px) {
    margin: 0 auto;
  }
  @media (min-width: ${s.md}) {
    margin-right: ${n(3)};

    :last-child {
      margin-right: ${n(0)};
    }
  }
`,g=o.ul.withConfig({displayName:"InfoSliceList"})`
  display: flex;
  flex-direction: column;
  margin: 0;
  border-width: 2px 0 0;
  border-style: solid;
  ${({theme:e})=>a(e,"border-color","colors.consumption.body.standard.divider")};
  padding: ${n(1.5)} 0;
  list-style: none;

  @media (min-width: ${s.md}) {
    flex-direction: row;
    flex-wrap: wrap;
    align-items: center;
    ${({isMusicReview:e})=>e&&"\n    justify-content: center;\n    border-width: 0 0 0;"}
  }
  ${({isMusicReview:e})=>e&&"\n  justify-content: center;\n  border-width: 0 0 0;"}
`,u=o.div.withConfig({displayName:"InfoSliceWrapper"})``;e.exports={InfoSliceValue:d,InfoSliceKey:c,InfoSliceItem:p,InfoSliceListItem:h,InfoSliceList:g,InfoSliceWrapper:u}},80786:(e,t,i)=>{Object.defineProperty(t,"__esModule",{value:!0}),t.BestNewMusicArrows=void 0;const o=i(67294),n=i(45697),{SvgWrapper:a,SvgStyle:r}=i(92545);t.BestNewMusicArrows=e=>o.createElement(a,{theme:e.theme,isBestBoth:e.isBestBoth,isBest:e.isBest},o.createElement(r,{x:"0px",y:"0px",viewBox:"0 0 80 40"},o.createElement("g",null,o.createElement("polyline",{points:"25.4,14.7 33.9,14.7 33.9,39.8 46.3,39.8 46.3,14.7 54.8,14.7 40.1,0 25.4,14.7   "}),o.createElement("polyline",{points:"50.6,40 80,40 65.2,25.4 50.6,40    "}),o.createElement("polyline",{points:"0,40 29.4,40 14.7,25.4 0,40    "})))),t.BestNewMusicArrows.propTypes={isBest:n.bool,isBestBoth:n.bool,theme:n.string}},98792:(e,t,i)=>{const o=i(67294),{useIntl:n}=i(5917),a=i(45697),{BestNewMusicArrows:r}=i(80786),s=i(86865).Z,l=i(17843),{trackComponent:d}=i(40199),{BestNewMusicText:c,Rating:p,ScoreBoxWrapper:h,ScoreCircle:g}=i(92545),u=({rating:e,isBestNewMusic:t,isBestNewReissue:i,palette:a,isTrackReview:u})=>{o.useEffect((()=>{d("ScoreBox")}),[]);const{formatMessage:m}=n(),b=u&&t;if(u&&!t)return null;const y=e<10?Number(e).toFixed(1):e,S=t||i,C=t&&i;return o.createElement(l,{palette:a},o.createElement(h,null,S&&o.createElement(r,{isBestBoth:C,isBest:S}),!b&&o.createElement(g,{isBest:S,isBestBoth:C},o.createElement(p,{isBest:S,isBestBoth:C},y)),S&&o.createElement(c,{isBestBoth:C,isBest:S},!b&&t&&o.createElement("div",null," ",m(s.BestNewMusic)," "),!b&&i&&o.createElement("div",null," ",m(s.BestNewReissue)),b&&o.createElement("div",null," ",m(s.BestNewTrack)))))};u.propTypes={isBestNewMusic:a.bool,isBestNewReissue:a.bool,isTrackReview:a.bool,palette:a.oneOf(["standard","inverted"]),rating:a.number},u.defaultProps={isBestNewMusic:!1,isBestNewReissue:!1,palette:"standard"},e.exports=u},90227:(e,t,i)=>{e.exports=i(98792)},92545:(e,t,i)=>{const{default:o}=i(51117),{BaseText:n}=i(74327),{calculateSpacing:a,getColorToken:r,getTypographyStyles:s}=i(79720),l=o.div.withConfig({displayName:"ScoreBoxWrapper"})`
  position: relative;
  width: 130px;
`,d=o.div.withConfig({displayName:"ScoreCircle"})`
  position: relative;
  margin-bottom: ${a(2)};
  border: 7px solid
    ${({isBest:e})=>e?({theme:e})=>"inverted"===e.palette?r("colors.consumption.lead.inverted.accent"):r("colors.consumption.lead.standard.accent"):r("colors.consumption.lead.standard.context-signature")};
  border-radius: 50%;
  padding-bottom: ${a(2)};
  width: 134px;
  height: 134px;
  text-align: center;
  color: ${({isBest:e})=>e?({theme:e})=>"inverted"===e.palette?r("colors.consumption.lead.inverted.accent"):r("colors.consumption.lead.standard.accent"):r("colors.consumption.lead.standard.context-signature")};
`,c=o(n).withConfig({displayName:"Rating"})`
  display: block;
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 100%;
  color: ${({isBest:e})=>e?({theme:e})=>"inverted"===e.palette?r("colors.consumption.lead.inverted.accent"):r("colors.consumption.lead.standard.accent"):r("colors.consumption.lead.standard.context-signature")};
  ${s("typography.definitions.globalEditorial.numerical-large")};
`,p=o(n).withConfig({displayName:"BestNewMusicText"})`
  ${s("typography.definitions.globalEditorial.context-primary")};
  width: 134px;
  text-align: center;
  color: ${({isBest:e})=>e?({theme:e})=>"inverted"===e.palette?r("colors.consumption.lead.inverted.accent"):r("colors.consumption.lead.standard.accent"):r("colors.consumption.lead.standard.context-signature")};
`,h=o.svg.withConfig({displayName:"SvgStyle"})`
  margin-bottom: ${a(2,"px")};
  margin-left: ${a(3,"px")};
  width: 86px;
  height: 26px;
`,g=o.div.withConfig({displayName:"SvgWrapper"})`
  svg {
    fill: ${({isBest:e})=>e?({theme:e})=>"inverted"===e.palette?r("colors.consumption.lead.inverted.accent"):r("colors.consumption.lead.standard.accent"):r("colors.consumption.lead.standard.context-signature")};
  }
  line-height: 0em;
`;e.exports={BestNewMusicText:p,Rating:c,ScoreBoxWrapper:l,ScoreCircle:d,SvgStyle:h,SvgWrapper:g}},86865:(e,t,i)=>{const o=i(5917);t.Z=(0,o.defineMessages)({BestNewMusic:{id:"ScoreBox.BestNewMusic",defaultMessage:"Best New Music",description:"Best New Music"},BestNewReissue:{id:"ScoreBox.BestNewReissue",defaultMessage:"Best New Reissue",description:"Best New Reissue"},BestNewTrack:{id:"ScoreBox.BestNewTrack",defaultMessage:"Best New Track",description:"Best New Track"}})},28604:(e,t,i)=>{const o=i(67294),n=i(83253),a=i(94184),{createGlobalStyle:r}=i(51117),s=i(74691),l=i(23279),d=i(30998),c=i(59704),p=i(58509),{useIntl:h}=i(5917),g=i(51889).Z,u=i(99815),m=i(70302),b=i(81768),{trackComponent:y}=i(40199),{LightboxCloseButtonIcon:S,LightboxSwipe:C,LightboxWrapper:v,LightboxSlidesWrapper:w}=i(988),{getColorToken:f,getZIndex:T}=i(79720);let B;const x=r`
  .lightbox {
    height: 100vh;
  }

  .body__lightbox--open {
    overflow: hidden;
  }

  .lightbox__overlay {
    position: fixed;
    top: 0;
    left: 0;
    transition: opacity 0.2s;
    opacity: 0;
    z-index: ${T("hyperstitialLayer")};
    background-color: ${({theme:e})=>f(e,"colors.consumption.lead.standard.background")};

    &.lightbox__overlay--open {
      opacity: 1;

      &.lightbox__overlay--closing {
        opacity: 0;
      }
    }
  }

  .listicle-variation {
    overflow-y: scroll;
  }
`;e.exports={withLightbox:(e,t,i,r,f=!1,T="Default")=>D=>{const[I,k]=o.useState(-1),{formatMessage:E}=h(),R=e=>i&&k(s(I+e,0,t.length-1)),L=I>-1,A=e=>{var t;"swipeClose"!==e&&("IMG"===(t=e.target).tagName||"SPAN"===t.tagName)||k(void 0)},H={transform:`translate(${"listicle"===r?"0":-100*I/t.length}%)`},P=()=>{B&&(B.style.height=`${window.innerHeight}px`)};o.useEffect((()=>{y("LightBox",T)})),o.useEffect((()=>{const e=l(P,50);return window.addEventListener("resize",e),()=>{window.removeEventListener("resize",e)}})),o.useEffect((()=>{!L&&B&&p.enableBodyScroll(B)}),[L]);const M=(e,t)=>f?{}:t.reduce(((t,i)=>({...t,[i]:t=>A(e||t)})),{});return o.createElement(v,null,o.createElement(u.Provider,{value:{expandHandler:e=>k(d(t,{id:e})),isInSlides:e=>c(t,{id:e})}},o.createElement(e,{...D})),o.createElement(n,{className:a("lightbox "+(r?`${r}-variation`:"")),overlayClassName:{base:a("lightbox__overlay"),afterOpen:"lightbox__overlay--open",beforeClose:"lightbox__overlay--closing"},bodyOpenClassName:"body__lightbox--open",isOpen:L,onAfterOpen:()=>{p.disableBodyScroll(B),P()},onRequestClose:()=>{k(void 0)},contentRef:e=>{e&&(B=e)},closeTimeoutMS:200,contentLabel:E(g.contentLabel)},o.createElement(S,{ButtonIcon:b,isIconButton:!0,className:r?`${r}-variation-close`:"",dataAttrs:{"data-action":"close"},label:E(g.closeButtonIconLabel),onClickHandler:A,role:"button",ariaLabel:E(g.closeButtonIconLabel)}),o.createElement(C,{...M("swipeClose",["onSwipeDown","onSwipeUp"]),onSwipeRight:()=>R(-1),onSwipeLeft:()=>R(1),shouldPreventDefaultEvent:!0},o.createElement(w,{className:r?`${r}-variation-slide-wrapper`:"",style:H,...M("",["onMouseDown","onTouchEnd"])},t.map((e=>o.createElement(m,{...e,className:r?`${r}-variation-slide`:"",key:e.id}))))),o.createElement(x,null)))}}},70302:(e,t,i)=>{const o=i(45697),n=i(67294),a=i(31954),r=i(98288),s=i(63030),{LightboxSlideWrapper:l,LightboxSlideTopSpacer:d,LightboxSlideImageCaptionOuter:c,LightboxSlideCaptionContainer:p}=i(988),h=({caption:e,className:t,credit:i,dangerousCredit:o,dangerousCaption:s,...h})=>{const[g,u]=n.useState("landscape");return n.createElement(l,{className:t,screenOrientation:g},n.createElement(d,null),n.createElement(c,null,n.createElement(r,{...h,contentType:"photo",onAssetLoaded:({width:e,height:t})=>{e<t?u("portrait"):e>t?u("landscape"):e===t&&u("square")}}),n.createElement(p,null,n.createElement(a,{dangerousCaptionText:e||s,dangerousCredit:i||o,hasLinebreak:"portrait"===g}))))};h.propTypes={...s.propTypes,caption:o.string,credit:o.string,dangerousCaption:o.string,dangerousCredit:o.string},e.exports=h},92267:(e,t,i)=>{e.exports=i(28604)},988:(e,t,i)=>{const o=i(51117).default,n=i(7279),{CaptionWrapper:a,CaptionText:r}=i(5481),{calculateSpacing:s,getColorToken:l,getLinkStyles:d}=i(79720),c=i(89058),{BREAKPOINTS:p}=i(85326),{ResponsiveImageContainer:h}=i(7230),g=o.div.withConfig({displayName:"LightboxWrapper"})`
  grid-column-start: main;
`,u=o(c).withConfig({displayName:"LightboxSwipe"})`
  display: flex;
  width: 100%;
  height: 100%;
`,m=o(n.Utility).withConfig({displayName:"LightboxCloseButtonIcon"})`
  position: fixed;
  top: ${s(.5)};
  right: ${s(.5)};
  z-index: 1;
  cursor: pointer;
  padding: 8px;
  line-height: 0;

  &.listicle-variation-close {
    top: 1px;
  }

  &,
  &:hover {
    border: 1px solid
      ${({theme:e})=>l(e,"colors.interactive.base.white")};
    background-color: ${({theme:e})=>l(e,"colors.interactive.base.white")};
  }

  &:focus {
    border: 1px solid
      ${({theme:e})=>l(e,"colors.interactive.base.brand-primary")};
    background-color: ${({theme:e})=>l(e,"colors.interactive.base.white")};
  }

  .icon {
    fill: ${({theme:e})=>l(e,"colors.interactive.base.dark")};
  }

  .icon:hover {
    fill: ${({theme:e})=>l(e,"colors.interactive.base.brand-primary")};
    border: 1px solid
      ${({theme:e})=>l(e,"colors.interactive.base.white")};
  }

  @media (min-width: ${p.md}) {
    top: ${s(2)};
    right: ${s(2)};
  }
`,b=o.div.withConfig({displayName:"LightboxSlidesWrapper"})`
  display: flex;
  flex-direction: row;
  flex-wrap: nowrap;
  transition: transform 0.4s ease-in-out;
  height: 100%;

  &.listicle-variation-slide-wrapper {
    display: block;
  }
`,y=o.div.withConfig({displayName:"LightboxSlideTopSpacer"})``,S=o.div.withConfig({displayName:"LightboxSlideImageCaptionOuter"})``,C=o.div.withConfig({displayName:"LightboxSlideCaptionContainer"})``,v=o.div.withConfig({displayName:"LightboxSlideWrapper"})`
  background-color: ${({theme:e})=>l(e,"colors.consumption.lead.standard.background")};
  width: 100vw;

  &.listicle-variation-slide {
    background-color: ${({theme:e})=>l(e,"colors.interactive.base.white")};
    padding: ${s(3)} ${s(9)};

    ${a} {
      margin-bottom: 0;
      background-color: ${({theme:e})=>l(e,"colors.interactive.base.white")};
    }
  }

  ${a} {
    background-color: ${({theme:e})=>l(e,"colors.consumption.lead.standard.background")};
    text-align: initial;

    ${r} {
      ${({theme:e})=>d(e,"colors.consumption.lead.standard.description",null)}

      &:hover {
        text-decoration: none;
      }
    }
  }

  ${({screenOrientation:e})=>"landscape"===e||"portrait"===e||"square"===e?`\n    display: flex;\n    flex-direction: column;\n    justify-content: space-between;\n    height: auto;\n\n    ${S} {\n      display: contents;\n    }\n\n    .responsive-image {\n      display: flex;\n      flex-direction: column;\n\n      ${h} {\n        max-height: 85vh;\n        object-fit: contain;\n      }\n    }\n\n    ${C} {\n      display: flex;\n      flex-direction: column;\n      justify-content: flex-end;\n    }\n\n    ${a} {\n      margin: ${s(2)} ${s(2)} ${s(5)};\n    }\n\n    @media (min-width: ${p.md}) {\n      display: flex;\n      align-items: center;\n      justify-content: center;\n      padding: ${s(4)};\n      height: initial;\n\n      ${y} {\n        display: none;\n      }\n\n      ${S} {\n        display: block;\n      }\n\n      .responsive-asset {\n        display: table-cell;\n      }\n\n      ${C} {\n        display: table-caption;\n        caption-side: bottom;\n      }\n\n      ${a} {\n        margin: 0;\n        margin-top: ${s(1)};\n      }\n    }\n\n    ${"portrait"===e?`\n      @media (min-width: ${p.lg}) {\n        display: flex;\n        flex-direction: row;\n        height: 100%;\n\n        ${y} {\n          display: none;\n        }\n\n        ${S} {\n          display: contents;\n        }\n\n        .responsive-asset {\n          display: flex;\n          height: 100%;\n\n          .responsive-image {\n            height: 100%;\n\n            ${h} {\n              height: 100%;\n              max-height: initial;\n            }\n          }\n        }\n\n        ${C} {\n          display: flex;\n          flex-direction: column;\n          align-self: flex-end;\n        }\n\n        ${a} {\n          margin: 0;\n          margin-bottom: ${s(6)};\n          margin-left: ${s(2)};\n          max-width: 180px;\n        }\n      }\n    `:""}\n  `:""}
`;e.exports={LightboxSwipe:u,LightboxCloseButtonIcon:m,LightboxSlideImageCaptionOuter:S,LightboxSlideCaptionContainer:C,LightboxWrapper:g,LightboxSlideTopSpacer:y,LightboxSlidesWrapper:b,LightboxSlideWrapper:v}},51889:(e,t,i)=>{const o=i(5917);t.Z=(0,o.defineMessages)({contentLabel:{id:"Lightbox.ContentLabel",defaultMessage:"Photo Gallery",description:"Lightbox component content label"},closeButtonIconLabel:{id:"Lightbox.CloseButtonIconLabel",defaultMessage:"Close Lightbox",description:"Lightbox component close button icon label"}})},20886:(e,t,i)=>{const{asConfiguredComponent:o}=i(36380),n=i(45495);e.exports=o(n,"BasePage")},83074:(e,t,i)=>{const o=i(5917);t.Z=(0,o.defineMessages)({relatedArticleHed:{id:"PodcastDetailedPage.relatedArticleHed",defaultMessage:"Related Articles",description:"Default section hed text for PodcastDetailedPage page summary river"},contextualHeader:{id:"PodcastDetailedPage.contextualHeader",defaultMessage:"You Might Like This",description:"Contextual Header for podcast recirc unit"},primaryCTALabel:{id:"PodcastDetailedPage.primaryCTALabel",defaultMessage:"Start Listening Now",description:"Default CTA text for Start Listening Now button"}})},84885:e=>{e.exports=e=>{if(!window)return{};const{bottom:t,left:i,right:o,top:n}=e.getBoundingClientRect(),a=e.currentStyle||window.getComputedStyle(e);return{bottom:t+parseFloat(a.marginBottom),left:i-parseFloat(a.marginLeft),right:o+parseFloat(a.marginRight),top:n-parseFloat(a.marginTop)}}}}]);