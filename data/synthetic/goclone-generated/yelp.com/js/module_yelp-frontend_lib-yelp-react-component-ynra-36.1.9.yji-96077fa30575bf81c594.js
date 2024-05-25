"use strict";(globalThis.__LOADABLE_LOADED_CHUNKS__=globalThis.__LOADABLE_LOADED_CHUNKS__||[]).push([[5051],{884517:(e,s,i)=>{i.d(s,{Z:()=>H,w:()=>R});var n=i(804361),r=i(182145),t=(i(87363),i(979186)),o=i(614526),a=i(682642),l=i(230789),d=i(752720),u=i(739536),c=i(269703),g=i(469526),p=i(625198),h=i.n(p),m=i(998429),f=i(104359),b=i(193217),k=i(89923),v=i(618639),x=i(541833),w=i(556276),Z=i(112062),y=i(201988),C=i(725780),_=i(580701),E=i(398973),B=i(509888),T=i(229526);const A=r.ZP`
    fragment YnraCardFields on ReviewSuggestion {
        suggestedBusiness {
            encid
            name
            alias
            reviewCount
            primaryPhoto {
                encid
                photoUrl {
                    url(size: SQUARE_LARGE)
                }
            }
            reviewDraftForLoggedInUser {
                encid
                rating
            }
            categoryGroups {
                isPLAH
            }
        }
        uuid
        displayedMessages {
            htmlMessage
            icon {
                url
            }
        }
        businessPhotos {
            encid
            photoUrl {
                url(size: SQUARE_90)
            }
        }
    }
`,D=r.ZP`
    fragment YnraCardRootFields on Query {
        csrfTokenBlockSuggestion: csrfToken(scope: "/block_review_suggestion")
        csrfTokenImpressions: csrfToken(scope: "/review_suggestions/suggestion_impression/1.0.0")
    }
`,R=(e,s)=>{const{suggestedBusiness:i,uuid:n,displayedMessages:r,businessPhotos:t}=e;h()(i&&n,"Fields should be defined for YNRA suggestion");const{encid:o,name:a,alias:l,reviewCount:d,primaryPhoto:u,reviewDraftForLoggedInUser:c,categoryGroups:g}=i;h()(g,"Business should have defined categoryGroups"),h()(null!==d,"Business should have a defined review count");const{isPLAH:p}=g,m=(t??[]).map((e=>e?.photoUrl?.url)).filter(Boolean),{csrfTokenBlockSuggestion:b,csrfTokenImpressions:k}=s;return h()(b&&k,"Csrf tokens should be defined for YNRA"),{businessEncid:o,businessName:a,businessAlias:l,reviewCount:d,initialRating:c?c.rating:null,photoUrl:u?.photoUrl?.url??void 0,uuid:n,displayedMessages:r.map((({htmlMessage:e,icon:s})=>({htmlMessage:e,iconUrl:s?.url??null}))),userUploadedPhotosUrls:m,showQuestionEntrypoint:Boolean(p)&&!(0,f.xE)(o),blockSuggestionCsrfToken:b,impressionCsrfToken:k}};var U={name:"xdvdnl",styles:"margin-top:auto"},L={name:"8k3ukw",styles:"min-width:0;flex:1;display:flex;flex-direction:column;justify-content:flex-start"},S={name:"nl1qpq",styles:"height:60px;width:60px"},M={name:"1bjrbtb",styles:"flex:0 0 auto;vertical-align:middle;width:200px"};const P=({businessEncid:e,businessName:s,businessAlias:i,reviewCount:r,initialRating:p,photoUrl:f,uuid:A,displayedMessages:D,reviewOrigin:R,blockSuggestionCsrfToken:P,impressionCsrfToken:H,onDismiss:N,userUploadedPhotosUrls:O=[],showQuestionEntrypoint:$=!1,onReminderClick:I,hasDarkBackground:F=!1})=>{const G=(0,g.CH)(),Q=(0,o.ZP)({clickCallback:(s,i)=>{(0,o.Gc)((0,m.O)({businessEncid:e,rating:p,uuid:A,reviewOrigin:R}),i)},shouldHandleEvent:e=>!(e.target instanceof HTMLInputElement||e.target instanceof HTMLAnchorElement||e.target instanceof HTMLSpanElement)}),z=(0,y.HM)({uuid:A,impressionCsrfToken:H});let Y;return Y=p?(0,T.tZ)(E.Z,{reviewCount:r,initialRating:p,displayedMessages:D,hasDarkBackground:F}):$?(0,T.tZ)(b.Z,{businessEncid:e,reviewOrigin:R,hasDarkBackground:F,textStyles:(0,Z.f)((0,l.LV)(x.I.core.body2TextRegular))}):(0,T.tZ)(B.Z,{businessEncid:e,uuid:A,reviewOrigin:R,reviewCount:r,displayedMessages:D,hasDarkBackground:F}),(0,T.BX)(t.Z,{css:[(0,u.css)("display:flex;flex-direction:row;border-radius:",(0,d.r$)(.5),"px;cursor:pointer;height:100%;min-height:200px;background-color:",x.J.core.grayscaleWhite.get({alpha:F?.15:1}),";position:relative;box-sizing:border-box;",""),(0,Z.f)((0,u.css)("min-height:initial;padding:",(0,d.r$)(2),"px;","")),"",""],tagRef:z,bordered:!F,borderColor:x.J.core.grayscaleSilverDark,textAlign:"left","data-testid":"ynra-card",...Q,children:[(0,T.tZ)(t.Z,{css:[M,(0,Z.f)(S),"",""],children:(0,T.tZ)("img",{src:f||w,alt:(0,c.ag)("Photo of %{businessName}",{businessName:s}).toString(),css:[(0,u.css)("border-top-left-radius:",(0,d.r$)(.5),"px;border-bottom-left-radius:",(0,d.r$)(.5),"px;object-fit:cover;width:calc(100% + 2px);height:calc(100% + 2px);margin-left:-1px;margin-top:-1px;",""),(0,Z.f)((0,u.css)("border-radius:",(0,d.r$)(.5),"px;","")),"",""]})}),(0,T.BX)(t.Z,{marginBottom:1,paddingLeft:2,paddingRight:1,css:L,children:[(0,T.tZ)(_.Z,{businessName:s,businessAlias:i,hasDarkBackground:F}),(0,T.tZ)(t.Z,{marginBottom:I?2:0,children:Y}),!I&&O&&O.length>0&&(0,T.tZ)(k.Z,{css:[(0,u.css)("margin-top:",(0,d.r$)(2),"px;",""),(0,Z.f)((0,u.css)("margin-top:",(0,d.r$)(1),"px;","")),"",""],children:O.map((e=>(0,T.tZ)(v.Z,{gutter:1,children:(0,T.tZ)("img",{alt:"",width:60,height:60,src:e,css:[(0,u.css)("width:60px;height:60px;border-radius:",(0,d.r$)(.5),"px;margin-right:10px;",""),"",""]})},e)))}),Boolean(I)&&(0,T.tZ)(t.Z,{css:U,children:(0,T.tZ)(a.Z,{type:"link",size:"small",onClick:i=>{h()(I,"This event handler won’t be called unless onReminderClick is supplied"),i.preventDefault(),G.logEvent(["contributions","review_solicitation_reminder","0.1"],{business_id_encid:e}),I({businessName:s}),N&&N()},children:(0,T.tZ)(n.cC,{id:(0,c.ag)("Remind me to review later",{}).toString(),message:(0,c.ag)("Remind me to review later",{}).toString()})})})]}),P&&N&&(0,T.tZ)(C.Z,{businessEncid:e,blockSuggestionCsrfToken:P,onDismiss:N})]})};P.fragments={query:A,root:D};const H=P}}]);
//# sourceMappingURL=https://js-sourcemaps.yelpcorp.com/assets/public/module_yelp-frontend_lib-yelp-react-component-ynra-36.1.9.yji-96077fa30575bf81c594.js.map