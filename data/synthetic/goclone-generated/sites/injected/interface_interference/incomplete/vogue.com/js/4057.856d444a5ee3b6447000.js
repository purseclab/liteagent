(globalThis.webpackChunkverso=globalThis.webpackChunkverso||[]).push([[4057],{69389:(e,n,t)=>{const{asConfiguredComponent:i}=t(12892),{asThemedComponent:o}=t(20223),r=t(39416);e.exports=o(i(r,"ContentHeader"))},19636:(e,n,t)=>{const i=t(5556),o=t(96540),{connect:r}=t(67851),{useIntl:a}=t(3442),s=t(90739).A,d=t(15822).default,l=t(30616),p=t(73275),{googleAnalytics:c}=t(90090),{asConfiguredComponent:g}=t(12892),{doCloseModal:y}=t(22509),{trackComponent:u}=t(92716),{SignInModalBaseWrapper:b,SignInModalCloseButton:h,SignInModalButtons:m,SignInModalDek:f,SignInModalHed:S,SignInModalEmail:B,SignInModalSignInSection:C,SignInModalSpotIllustration:v,SignInModalSignInLink:x,SignInModalHedSpanTag:M}=t(20761),I=({analyticsType:e,authSource:n,brandIdentityAssets:t,className:i,closeButtonCallback:r,dangerousDek:g,dangerousHed:I,dangerousHedSpanTag:P,hasLargeMargins:A,hasRoundedCornersButtons:w,isVisible:k,redirectURL:H,source:$,type:_})=>{o.useEffect((()=>{u("SignInModal")}),[]);const L=n=>c.emitGoogleTrackingEvent(n,{signInModalType:e});k&&L("signin-modal-impression");let T=`${d.oidcAuth}?redirectURL=${encodeURIComponent(H)}&skipAccountLink=true&authSource=${n}`;$&&(T=`${T}&source=${$}`);const N=t.signInModalAsset[_]||t.signInModalAsset.default,{formatMessage:E}=a();return o.createElement(b,{className:i,hasLargeMargins:A,closeTimeoutMS:400,isOpen:k},o.createElement(h,{isIconButton:!0,ariaLabel:E(s.closeButtonAriaLabel),label:E(s.closeButtonLabel),onClickHandler:()=>{y(),L("signin-modal-close"),r&&r()},role:"button",ButtonIcon:l}),o.createElement(S,null,I||E(s.hed),o.createElement(M,null,P||E(s.hedSpanTag))),o.createElement(v,null,o.createElement(p,{...N})),o.createElement(f,{dangerouslySetInnerHTML:{__html:g}}),o.createElement(m,{hasRoundedCornersButtons:w},o.createElement(B,{label:E(s.oidcSignUpButtonLabel),href:T,inputKind:"link",rel:"link",iconPosition:"before",onClickHandler:()=>L("signin-modal-oidc-sign-in-click"),"data-testid":"SignInModalEmail"})),o.createElement(C,null,E(s.oidcSignInText)," ",o.createElement(x,{href:T,onClick:()=>L("signin-modal-oidc-sign-in-click")},E(s.oidcSignInLinkText)),"voting"===_&&o.createElement("div",null,"  »")))};I.displayName="SignInModal",I.defaultProps={authSource:"sign-in-modal",hasLargeMargins:!1,redirectURL:"/",type:"default"},I.propTypes={analyticsType:i.string.isRequired,authSource:i.string,brandIdentityAssets:i.shape({signInModalAsset:i.shape({default:i.object,crosswords:i.object,voting:i.object})}).isRequired,className:i.string,closeButtonCallback:i.func,dangerousDek:i.string,dangerousHed:i.string,dangerousHedSpanTag:i.string,hasLargeMargins:i.bool,hasRoundedCornersButtons:i.bool,isVisible:i.bool,redirectURL:i.string,source:i.string,type:i.oneOf(["default","crosswords","voting"])};const P=g(I,"SignInModal");e.exports=r((e=>{const{signInModalConfig:n,brandIdentityAssets:t}=e;return{brandIdentityAssets:t,...n}}))(P)},14935:(e,n,t)=>{e.exports=t(19636)},20761:(e,n,t)=>{const i=t(96540),o=t(20312),r=t(5556),{default:a,css:s}=t(75999),{BaseText:d,BaseLink:l}=t(76955),{calculateSpacing:p}=t(26865),{BREAKPOINTS:c,ZINDEX_MAP:g}=t(96472),y=t(73730),{getColorToken:u,getTypographyStyles:b}=t(26865),{ResponsiveImagePicture:h}=t(7228),{ButtonWrapper:m}=t(18974),f=a(d).withConfig({displayName:"SignInModalHed"})`
  text-align: center;
`;f.defaultProps={as:"div",colorToken:"colors.discover.body.white.heading",topSpacing:1,typeIdentity:"typography.definitions.consumptionEditorial.display-small"};const S=a.span.withConfig({displayName:"SignInModalHedSpanTag"})`
  display: block;
`,B=a.p.withConfig({displayName:"SignInModalDek"})`
  ${b("typography.definitions.consumptionEditorial.body-core")}
  text-align: center;
  color: ${u("colors.discover.body.white.description")};
  @media (max-width: ${c.md}) {
    margin-bottom: ${p(3)};
  }
`,C=a(d).withConfig({displayName:"SignInModalSpotIllustration"})`
  margin: ${p(1.5)} auto;
  text-align: center;

  ${h} {
    width: 200px;
    height: 170px;
  }
`;C.defaultProps={as:"div",typeIdentity:"typography.definitions.consumptionEditorial.body-core"};const v=a(y.Primary).withConfig({displayName:"SignInModalButtonPrimary"})`
  margin-bottom: ${p(1)};
  width: 100%;
`,x=a(y.Primary).withConfig({displayName:"SignInModalButtonPrimaryOutlined"})`
  width: 100%;
`,M=a(y.Utility).withConfig({displayName:"SignInModalCloseButton"})`
  position: absolute;
  top: ${p(1)};
  right: ${p(1)};
  padding: 0;
  fill: ${u("colors.discovery.body.light.context-tertiary")};

  &,
  &:focus,
  &:hover {
    border: 0;
    background-color: transparent;
  }
`,I=a(y.Utility).withConfig({displayName:"SignInModalEmail"})`
  margin-top: 0;
  padding: 0;
`,P=a.div.withConfig({displayName:"SignInModalButtons"})`
  display: flex;
  justify-content: center;
  margin: auto;
  padding-bottom: ${p(2)};
  width: 100%;

  ${I} {
    padding: 0;
    width: 100%;
  }

  ${({hasRoundedCornersButtons:e})=>e&&`\n    ${m} {\n      border-radius: 4px;\n    }\n  `}
`,A=s`
  &&& {
    padding: ${p(8)} ${p(5)};
    min-height: ${p(62)};
  }
  ${C} {
    margin: ${p(1.5)} auto;

    ${h} {
      width: 175px;
      height: 175px;
    }
  }

  ${B} {
    margin-bottom: ${p(2)};
  }

  ${P} {
    margin-bottom: ${p(4)};

    @media (max-width: ${c.md}) {
      padding-bottom: 0;
    }
  }
`;function w({className:e,...n}){const t=`${e}__content`,r=`${e}__overlay`;return i.createElement(o,{portalClassName:e,className:t,overlayClassName:r,...n})}w.propTypes={className:r.string};const k=a(w).withConfig({displayName:"SignInModalBaseWrapper"})`
  &__overlay {
    position: fixed;
    top: 0;
    right: 0;
    bottom: 0;
    left: 0;
    z-index: ${g.interstitialLayer};

    background-color: rgba(
      ${u("colors.background.black",{rgbOnly:!0})},
      0
    );

    &.ReactModal__Overlay--after-open {
      transition: background-color 750ms;
      opacity: 1;
      background-color: rgba(
        ${u("colors.background.black",{rgbOnly:!0})},
        0.4
      );
    }

    &.ReactModal__Overlay--after-close {
      transition: background-color 750ms;
      background-color: rgba(
        ${u("colors.background.black",{rgbOnly:!0})},
        0
      );
    }
  }

  &__content {
    position: relative;
    top: 50%;
    left: 50%;
    transform: translateY(-50%) translateX(-50%);
    background-color: ${u("colors.background.white")};
    padding: ${p(5)};
    width: ${p(60)};
    max-height: calc(100% - ${p(1,"px")});
    overflow-y: auto;

    @media (max-width: ${c.md}) {
      transform: translateY(-50%)
        translateX(calc(-50% - ${p(2,"px")}));

      margin: 0 ${p(2,"px")};
      padding: ${p(4)} ${p(5)}
        ${p(4)} ${p(5)};
      width: auto;
      min-width: ${p(38)};
      max-width: ${p(60)};
    }

    ${v}
    ${x}
    ${({hasLargeMargins:e})=>!0===e&&A}
  }
`,H=a(d).withConfig({displayName:"SignInModalSignInSection"})`
  display: flex;
  justify-content: center;
  width: 100%;
`;H.defaultProps={as:"div",colorToken:"colors.discovery.body.light.context-tertiary",typeIdentity:"typography.definitions.utility.assistive-text"};const $=a(l).withConfig({displayName:"SignInModalSignInLink"})`
  && {
    z-index: ${g.interstitialLayer};
    margin-left: 5px;
    text-decoration: underline;
  }
`;$.defaultProps={colorToken:"colors.interactive.base.black",typeToken:"typography.definitions.utility.assistive-text"},e.exports={SignInModalBaseWrapper:k,SignInModalCloseButton:M,SignInModalButtons:P,SignInModalDek:B,SignInModalEmail:I,SignInModalHed:f,SignInModalSignInSection:H,SignInModalSignInLink:$,SignInModalSpotIllustration:C,SignInModalHedSpanTag:S}},90739:(e,n,t)=>{const i=t(3442);n.A=(0,i.defineMessages)({oidcSignUpButtonLabel:{id:"SignInModal.OidcSignUpButtonLabel",defaultMessage:"Create account",description:"SignInModal component OIDC SignUp button label"},closeButtonLabel:{id:"SignInModal.CloseButtonLabel",defaultMessage:"Close Sign In Modal",description:"SignInModal component close button label"},closeButtonAriaLabel:{id:"SignInModal.CloseButtonAriaLabel",defaultMessage:"Close Sign In Modal",description:"SignInModal component close button aria label"},hed:{id:"SignInModal.Hed",defaultMessage:"Save stories ",description:"SignInModal component hed text",isConfigurable:!0},hedSpanTag:{id:"SignInModal.HedSpanTag",defaultMessage:"with an account",description:"SignInModal component hed spanTag text",isConfigurable:!0},oidcSignInText:{id:"SignInModal.OidcSignInText",defaultMessage:"Already have an account?",description:"SignInModal component OIDC SignIn Text"},oidcSignInLinkText:{id:"SignInModal.OidcSignInLinkText",defaultMessage:"Sign in",description:"SignInModal component OIDC SignIn Link Text"}})},98918:(e,n,t)=>{const i=t(32485),o=t(5556),r=t(96540),{useIntl:a}=t(3442),s=t(13487).A,{trackComponent:d}=t(92716),{SponsoredContentHeaderWrapper:l,SponsoredContentHeaderExternalLink:p,SponsoredContentHeaderInfoBox:c,SponsoredContentHeaderBylineText:g,SponsoredContentHeaderResponsiveAsset:y,SponsoredContentHeaderSponsorName:u}=t(67101),{getBylineText:b,getLogoRatio:h,getSponsoredHeaderDisplayOptions:m,getValidBylineOption:f}=t(62574),S=({brandName:e,bylineOption:n,bylineVariant:t,campaignUrl:o,className:S,sponsorLogo:B,sponsorName:C})=>{r.useEffect((()=>{d("SponsoredContentHeader")}),[]);const v=a(),x=f(n),{isBrandedLegacy:M,shouldDisplayLogo:I}=m({bylineOption:x,bylineVariant:t,hasLogo:!!B}),P=b({intl:v,bylineOption:x,brandName:e,sponsorName:C}),A=h({sponsorLogo:B});return r.createElement(l,{isBrandedLegacy:M,className:i(S,x.replace("_","-")),"data-testid":"SponsoredContentHeaderWrapper"},r.createElement(p,{additionalRelVals:["sponsored"],href:o||void 0,attributes:{"aria-label":v.formatMessage(s.sponsoredLinkCTA,{sponsorName:C})}},r.createElement(c,{isBrandedLegacy:M},r.createElement(g,{isBrandedLegacy:M,"data-testid":"SponsoredContentHeaderBylineText"},P),I?r.createElement(y,{altText:B.altText,constrainLogoByWidth:A>1,isBrandedLegacy:M,sources:B.sources}):r.createElement(u,{isBrandedLegacy:M},C))))};S.propTypes={brandName:o.string.isRequired,bylineOption:o.string.isRequired,bylineVariant:o.string.isRequired,campaignUrl:o.string.isRequired,className:o.string,sponsorLogo:o.any,sponsorName:o.string.isRequired},S.displayName="SponsoredContentHeader",e.exports=S},31411:(e,n,t)=>{const{asConfiguredComponent:i}=t(12892);e.exports=i(t(98918),"SponsoredContentHeader")},67101:(e,n,t)=>{const i=t(75999).default,{BaseText:o}=t(76955),{calculateSpacing:r,getColorStyles:a,getTypographyStyles:s}=t(26865),d=t(86157),l=t(39832),p=i.div.withConfig({displayName:"SponsoredContentHeaderWrapper"})`
  display: flex;
  justify-content: center;
  ${({theme:e})=>a(e,"background-color","colors.discovery.body.light.background")};
  padding: ${r(2)};
  width: 100%;
  min-height: 80px;

  ${({isBrandedLegacy:e})=>e?`\n    grid-column: 1 / -1;\n    padding: unset;\n    height: 60px;\n    min-height: unset;\n\n    &.light-theme {\n      ${({theme:e})=>a(e,"background-color","colors.background.light")}\n    }\n  `:""}
`,c=i(l).withConfig({displayName:"SponsoredContentHeaderExternalLink"})`
  text-decoration: none;
`,g=i.div.withConfig({displayName:"SponsoredContentHeaderInfoBox"})`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100%;

  ${({isBrandedLegacy:e})=>e?"& { flex-direction: unset; }":""}
`,y=i(o).withConfig({displayName:"SponsoredContentHeaderBylineText"})`
  ${({theme:e,isBrandedLegacy:n})=>n?`\n      ${s(e,"typography.definitions.globalEditorial.context-primary")};\n      display: flex;\n      flex-direction: row;\n      align-items: center;\n      justify-content: flex-end;\n      padding-right: ${r(2)};\n      height: 100%;\n\n      &.light-theme {\n        ${a(e,"color","colors.discovery.body.light.heading")}\n      }\n    }\n  `:""}
`;y.defaultProps={as:"div",colorToken:"colors.consumption.lead.standard.syndication",typeIdentity:"typography.definitions.globalEditorial.syndication"};const u=i(d).withConfig({displayName:"SponsoredContentHeaderResponsiveAsset"})`
  &.responsive-asset {
    display: flex;
    align-items: center;
    margin-top: ${r(1)};
    overflow: visible;

    ${({theme:e,isBrandedLegacy:n})=>n?`\n      justify-content: flex-start;\n      margin-top: unset;\n      padding-left: ${r(2)};\n      border-left: 1px solid;\n      ${a(e,"border-color","colors.discovery.body.light.divider")};\n    `:""}
  }

  &.responsive-image {
    height: 60px;

    img {
      height: 100%;
    }

    ${({constrainLogoByWidth:e})=>e?"{\n      width: 60px;\n      height: unset;\n\n      img {\n        height: unset;\n      }\n    }":""}
  }
`,b=i(o).withConfig({displayName:"SponsoredContentHeaderSponsorName"})`
  display: flex;
  align-items: center;
  margin-top: ${r(.5)};

  ${({isBrandedLegacy:e,theme:n})=>e?`\n    justify-content: flex-start;\n    margin-top: unset;\n    padding-left: ${r(.5)};\n\n    &.light-theme {\n      ${a(n,"color","colors.discovery.body.light.syndication")};\n    }\n  `:""}
`;b.defaultProps={as:"div",colorToken:"colors.consumption.lead.standard.syndication",typeIdentity:"typography.definitions.consumptionEditorial.description-feature"},e.exports={SponsoredContentHeaderWrapper:p,SponsoredContentHeaderExternalLink:c,SponsoredContentHeaderInfoBox:g,SponsoredContentHeaderBylineText:y,SponsoredContentHeaderResponsiveAsset:u,SponsoredContentHeaderSponsorName:b}},13487:(e,n,t)=>{const i=t(3442);n.A=(0,i.defineMessages)({bylineBrandXAdvertiser:{id:"SponsoredContentHeader.BylineBrandXAdvertiser",defaultMessage:"{brandName} X",description:"Byline text when it's a brand and an advertiser"},bylineBrandPresentsAdvertiser:{id:"SponsoredContentHeader.BylineBrandPresentsAdvertiser",defaultMessage:"{brandName} Presents",description:"Byline text when it's a brand presenting an advertiser"},bylineBrandedContent:{id:"SponsoredContentHeader.BylineBrandedContent",defaultMessage:"Branded Content By",description:"Byline text for branded content"},bylineCreated:{id:"SponsoredContentHeader.BylineCreated",defaultMessage:"Created By {brandName} For",description:"Byline text for created by brand"},bylinePaidPost:{id:"SponsoredContentHeader.BylinePaidPost",defaultMessage:"PAID POST",description:"Byline text for a paid post"},bylinePaidPostByAdvertiser:{id:"SponsoredContentHeader.BylinePaidPostByAdvertiser",defaultMessage:"Paid Post by {sponsorName}, Brought to you By Business Reporter",description:"Byline text by advertiser for a paid post"},bylineProduced:{id:"SponsoredContentHeader.BylineProduced",defaultMessage:"Produced By",description:"Byline text for produced by"},bylineProducedByAdvertiser:{id:"SponsoredContentHeader.BylineProducedByAdvertiser",defaultMessage:"Produced By",description:"Byline text for produced by advertiser"},bylinePublishedByAdvertiser:{id:"SponsoredContentHeader.BylinePublishedByAdvertiser",defaultMessage:"Published By",description:"Byline text for published by advertiser"},bylinePresentedByAdvertiser:{id:"SponsoredContentHeader.BylinePresentedByAdvertiser",defaultMessage:"Presented By",description:"Byline text for presented by advertiser"},bylineProducedByBrand:{id:"SponsoredContentHeader.BylineProducedByBrand",defaultMessage:"Produced By {brandName} With",description:"Byline text for produced by brand"},bylineSponsored:{id:"SponsoredContentHeader.BylineSponsored",defaultMessage:"Sponsored content",description:"Byline text for sponsored content"},bylineSponsoredContent:{id:"SponsoredContentHeader.BylineSponsoredContent",defaultMessage:"Sponsored Content By",description:"Byline text for sponsored content with a sponsor name"},bylineTogetherWith:{id:"SponsoredContentHeader.BylineTogetherWith",defaultMessage:"Together with",description:"Byline text for together with"},bylineInCollaboration:{id:"SponsoredContentHeader.BylineInCollaboration",defaultMessage:"In Collaboration With",description:"Byline text for in collaboration with"},bylineSponsoredBy:{id:"SponsoredContentHeader.BylineSponsoredBy",defaultMessage:"Sponsored By",description:"Byline text for sponsored by"},bylineInPartnership:{id:"SponsoredContentHeader.BylineInPartnership",defaultMessage:"In Partnership With",description:"Byline text for in partnership with"},bylineAdvertising:{id:"SponsoredContentHeader.BylineAdvertising",defaultMessage:"Advertising",description:"Byline text for advertising"},bylinePromotedByAdvertiser:{id:"SponsoredContentHeader.BylinePromotedByAdvertiser",defaultMessage:"Promoted by",description:"Byline text for promoted by advertiser"},bylinePromotion:{id:"SponsoredContentHeader.BylinePromotion",defaultMessage:"Promotion",description:"Byline text for promotion"},bylineAdvertisementFeatureWith:{id:"SponsoredContentHeader.BylineAdvertisementFeatureWith",defaultMessage:"Advertisement Feature With",description:"Byline text for advertisement feature with"},bylineOriginalContentBy:{id:"SponsoredContentHeader.BylineOriginalContentBy",defaultMessage:"Original Content By",description:"Byline text for Original Content By"},sponsoredLinkCTA:{id:"SponsoredContentHeader.SponsoredLinkCTA",defaultMessage:"Click to go to {sponsorName}'s website",description:"Call to action for sponsored link"},bylineAdvertisementByAdvertiser:{id:"SponsoredContentHeader.bylineAdvertisementByAdvertiser",defaultMessage:"Advertisement By",description:"Byline text for advertisement by advertiser"},bylineAd:{id:"SponsoredContentHeader.bylineAd",defaultMessage:"Ad",description:"Byline text for ad"},bylineSponsoredByAdvertiser:{id:"SponsoredContentHeader.bylineSponsoredByAdvertiser",defaultMessage:"Sponsored By",description:"Byline text for sponsored by advertiser"},bylineInPartnershipWithAdvertiser:{id:"SponsoredContentHeader.bylineInPartnershipWithAdvertiser",defaultMessage:"In Partnership With",description:"Byline text for in partnership with advertiser"},bylinePaidPartnershipWithAdvertiser:{id:"SponsoredContentHeader.bylinePaidPartnershipWithAdvertiser",defaultMessage:"Paid Partnership With",description:"Byline text for paid partnership with advertiser"},bylineAffiliatePartner:{id:"SponsoredContentHeader.bylineAffiliatePartner",defaultMessage:"Affiliate Partner",description:"Byline text for affiliate partner"},bylinePaidPromotionByAdvertiser:{id:"SponsoredContentHeader.bylinePaidPromotionByAdvertiser",defaultMessage:"Paid Promotion By",description:"Byline text for paid promotion by advertiser"},bylineSpecialFeature:{id:"SponsoredContentHeader.bylineSpecialFeature",defaultMessage:"Special Feature",description:"Byline text for special feature"}})},62574:(e,n,t)=>{const i=t(13487).A,o="produced_by_advertiser",r={brand_x_advertiser:i.bylineBrandXAdvertiser,brand_presents_advertiser:i.bylineBrandPresentsAdvertiser,branded_content:i.bylineBrandedContent,created:i.bylineCreated,original_content_by:i.bylineOriginalContentBy,paid_post:i.bylinePaidPost,paid_post_by_advertiser_brought_to_you_by_business_reporter:i.bylinePaidPostByAdvertiser,produced:i.bylineProduced,produced_by_advertiser:i.bylineProducedByAdvertiser,presented_by_advertiser:i.bylinePresentedByAdvertiser,produced_by_brand:i.bylineProducedByBrand,sponsored:i.bylineSponsored,sponsored_content:i.bylineSponsoredContent,together_with:i.bylineTogetherWith,in_collaboration:i.bylineInCollaboration,sponsored_by:i.bylineSponsoredBy,in_partnership:i.bylineInPartnership,advertisement_feature_with:i.bylineAdvertisementFeatureWith,advertisement_by_advertiser:i.bylineAdvertisementByAdvertiser,ad:i.bylineAd,sponsored_by_advertiser:i.bylineSponsoredByAdvertiser,in_partnership_with_advertiser:i.bylineInPartnershipWithAdvertiser,paid_partnership_with_advertiser:i.bylinePaidPartnershipWithAdvertiser,affiliate_partner:i.bylineAffiliatePartner,paid_promotion_by_advertiser:i.bylinePaidPromotionByAdvertiser,special_feature:i.bylineSpecialFeature,advertising:i.bylineAdvertising,promoted_by_advertiser:i.bylinePromotedByAdvertiser,published_by_advertiser:i.bylinePublishedByAdvertiser,promotion:i.bylinePromotion};function a(e){return Object.prototype.hasOwnProperty.call(r,e)?e:o}e.exports={BYLINE_TEMPLATES:r,getBylineText:function({intl:e,bylineOption:n=o,brandName:t,sponsorName:i}){return e.formatMessage(r[n],{brandName:t,sponsorName:i})},getLogoRatio:function({sponsorLogo:e}){return(e?.sources?.sm?.height||0)/(e?.sources?.sm?.width||1)},getSponsoredHeaderDisplayOptions:function({bylineOption:e,bylineVariant:n,hasLogo:t}){const i=a(e),o="sponsored"===i||"produced"===i;return{isBrandedLegacy:o,shouldDisplayLogo:t&&("logo"===n||o)}},getValidBylineOption:a}},15822:(e,n)=>{Object.defineProperty(n,"__esModule",{value:!0}),n.proxyApiRoutes=void 0,n.default=Object.freeze({oidcAuth:"/auth/initiate",oidcAuthSessionEnd:"/auth/session/end",oidcAccountSignOut:"/auth/end",oidcExchange:"/auth/exchange",oidcForgotPassword:"/auth/forgot",oidcLanding:"/auth/complete",oidcMagicLink:"/auth/request-link",oidcRefresh:"/auth/refresh",oidcRefreshRedirect:"/auth/refresh-redirect",oauth:{jwks:"/.well-known/jwks",oidcConfig:"/.well-known/openid-configuration",authorizationGrant:"/api/utility/oauth/authorization",tokenExchange:"/api/utility/oauth/token"}}),n.proxyApiRoutes=Object.freeze({authenticate:"/v2/authenticate",googleAuthenticate:"/v2/sso/google",marketingPermissions:"/v2/marketing-permissions",newsletterSubscriptions:"/v2/newsletter-subscriptions",requestPasswordReset:"/v2/reset-password-token",resetPassword:"/v2/users/reset-password",requestSignInHelp:"/v2/magic-link/send",sailthruNewsletterSubscriptions:"/v2/newsletter/sailthru",swgAuthenticate:"/v2/swg/authenticate",swgSubscribe:"/v2/swg/subscription",userDetails:"/v2/users",userLookup:"/v2/users/lookup"})}}]);