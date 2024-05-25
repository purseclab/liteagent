"use strict";(globalThis.__LOADABLE_LOADED_CHUNKS__=globalThis.__LOADABLE_LOADED_CHUNKS__||[]).push([[96865],{217854:(e,i,t)=>{t.d(i,{v:()=>s});const s=e=>`${e.slice(0,2)}-${e.slice(-2).toUpperCase()}`},729917:(e,i,t)=>{t.d(i,{Z:()=>f});var s=t(87363),o=t.n(s),n=t(473550),r=t.n(n),a=t(979186),d=t(68850),l=t(84686),c=t(207927),u=t(89923),p=t(618639),h=t(541833),m=t(473838),g=t(689954),b=t(260888),y=t(229526);const f=({adUnitsContent:e,servletURI:i,loggingCSRF:t,uniqueRequestId:s,bizSiteUrl:n})=>(o().useEffect((()=>{const o=e.map((e=>({adSlot:e.adSlot,adPlacement:e.adPlacement,uniqueRequestId:s})));o.length>0&&i&&t&&(0,g.Z)({adsLoggingRecords:o,servletURI:i,loggingCSRF:t})}),[e,t,i,s]),(0,y.tZ)(a.Z,{className:r()(b.f),bordered:!0,padding:1,borderRadius:"regular",backgroundColor:h.J.core.grayscaleWhite,children:e.map((({businessInformation:e,snippet:i})=>(0,y.BX)(y.HY,{children:[(0,y.BX)(u.Z,{gutter:1,paddingBottom:e.shouldSuppressRating?1:.5,alignItems:"baseline",children:[(0,y.tZ)(p.Z,{grow:1,children:(0,y.tZ)(d.Text,{style:h.I.core.body2TextBold,children:(0,y.tZ)(d.Link,{href:e.bizUrl,size:"inherit",color:"inherit",children:e.name})})}),(0,y.tZ)(p.Z,{children:(0,y.tZ)(l.Z,{bizSiteUrl:n,textSize:"small",iconSize:"regular",showAdTooltip:!0,textAlign:"right"})})]}),!e.shouldSuppressRating&&(0,y.tZ)(a.Z,{paddingBottom:1,children:(0,y.tZ)(m.Z,{microformat:!0,rating:e.rating,size:"small",text:e.reviewCount?e.reviewCount:null})}),i&&(0,y.tZ)(a.Z,{overflow:"hidden",children:(0,y.tZ)(d.Text,{inline:!0,style:h.I.core.body3TextRegular,children:(0,y.tZ)(c.Z,{...i,boldUser:!1})})})]})))}))},661635:(e,i,t)=>{t.d(i,{Z:()=>_e,J:()=>Ve});var s=t(182145),o=t(87363),n=t(269703),r=t(729917),a=t(89923),d=t(618639),l=t(979186),c=t(541833),u=t(68850),p=t(652992),h=t(351539),m=t(395203),g=t(654647),b=t(625198),y=t.n(b),f=t(804361),Z=t(90627),w=t(352420),v=t(866976),B=t(548388),U=t(278209),x=t(472543),P=t(856048),C=t(217854),O=t(371732),k=t(229526);const T=s.ZP`
    fragment MediaDetailCaptionBusinessFields on Business {
        encid
        name
        alias
        primaryPhoto {
            encid
            photoUrl {
                url1x: url(size: XSMALL)
                url2x: url(size: SMALL)
            }
        }
    }
`,V=s.ZP`
    fragment MediaDetailCaptionUserFields on User {
        encid
        profilePhoto {
            photoUrl {
                url1x: url(size: SQUARE_XSMALL)
                url2x: url(size: SQUARE_SMALL)
            }
            encid
        }
        displayName
    }
`,D=s.ZP`
    ${B.q.fragments.query}
    ${T}
    ${V}

    fragment MediaDetailCaptionBusinessPhotoFields on BusinessPhoto {
        __typename
        encid
        photoBusiness: business {
            ...MediaDetailCaptionBusinessFields
        }
        uploadingUser {
            ...MediaDetailCaptionUserFields
        }
        caption
        createdAt {
            utcDateTime
        }
        availableReactionsContainer(sourceFlow: $reactionsSourceFlow, platform: WWW) {
            ...ContentReactionsFields
        }
    }
`,I=s.ZP`
    ${T}
    ${V}

    fragment MediaDetailCaptionBusinessVideoFields on BusinessVideo {
        __typename
        encid
        videoBusiness: business {
            ...MediaDetailCaptionBusinessFields
        }
        uploadingUser {
            ...MediaDetailCaptionUserFields
        }
        caption
        timeCreated {
            utcDateTime
        }
    }
`,M=s.ZP`
    ${T}

    fragment MediaDetailCaptionBusinessOwnerVideoFields on BusinessOwnerVideo {
        __typename
        encid
        thumbnailUrl
        videoUrl
        bizOwnerVideoBusiness: business {
            ...MediaDetailCaptionBusinessFields
        }
        timeCreated {
            utcDateTime
        }
    }
`,_=e=>({businessName:e.name,businessAlias:e.alias,businessPhotoUrl:e.primaryPhoto?.photoUrl?.url1x,businessPhotoUrl2x:e.primaryPhoto?.photoUrl?.url2x}),E=e=>e?{encid:e.encid,displayName:e.displayName,profilePhotoUrl:e.profilePhoto?.photoUrl?.url1x,profilePhotoUrl2x:e.profilePhoto?.photoUrl?.url2x}:null,F=e=>{const{__typename:i,encid:t}=e;if(y()(t,"MediaDetailCaption fragment should have defined encid"),"BusinessOwnerVideo"===i){const{timeCreated:i,bizOwnerVideoBusiness:s}=e;return y()(i&&i.utcDateTime,"BusinessOwnerVideo.timeCreated should be defined"),{mediaType:"businessOwnerVideo",encid:t,uploadingConsumerUser:null,caption:null,createdAtUtc:i.utcDateTime,reactionsFields:null,..._(s)}}if("BusinessVideo"===i){const{uploadingUser:i,caption:s,timeCreated:o,videoBusiness:n}=e;return y()(o&&o.utcDateTime,"BusinessVideo.timeCreated should be defined"),{mediaType:"video",encid:t,uploadingConsumerUser:E(i),caption:s,createdAtUtc:o.utcDateTime,reactionsFields:null,..._(n)}}{const{uploadingUser:i,caption:s,createdAt:o,photoBusiness:n,availableReactionsContainer:r}=e;return y()(o&&o.utcDateTime,"BusinessPhoto.createdAt should be defined"),y()(n,"BusinessPhoto.business should be defined"),{mediaType:"photo",encid:t,uploadingConsumerUser:E(i),caption:s,createdAtUtc:o.utcDateTime,reactionsFields:r,..._(n)}}};var A={name:"79p61s",styles:"line-height:14px"};const L=({mediaType:e,encid:i,uploadingConsumerUser:t,caption:s,createdAtUtc:o,businessName:r,businessAlias:a,businessPhotoUrl:d,businessPhotoUrl2x:p,reactionsFields:h,locale:g})=>{const{isUserLoggedIn:b}=(0,m.Ii)(),y=t?`/user_details?userid=${t.encid}`:`/biz/${a}`,T=t?t.profilePhotoUrl:d,V=t?t.profilePhotoUrl2x:p;return(0,k.BX)(k.HY,{children:[(0,k.tZ)(l.Z,{children:s&&(0,k.tZ)(u.Text,{style:c.I.core.body2TextRegular,children:s})}),(0,k.tZ)(l.Z,{paddingTop:O.Kp,paddingBottom:3,children:(0,k.BX)(Z.Z,{gutter:1,verticalAlign:"middle",children:[(0,k.tZ)(w.Z,{children:(0,k.tZ)(u.Link,{href:y,css:A,children:(0,k.tZ)(v.Z,{src:T??void 0,srcSet:V?`${V} 2x`:void 0})})}),(0,k.tZ)(w.Z,{fill:!0,children:(0,k.tZ)(u.Text,{style:c.I.core.body3TextSemibold,color:c.J.core.grayscaleBlackLight,inline:!0,children:(0,k.tZ)(f.cC,{id:(0,n.ag)("<0>%{0} </0>on %{1}",{0:t?t.displayName:r,1:x._l.formatAbsoluteDate(o,P.P.MEDIUM,(0,C.v)(g))}).toString(),message:(0,n.ag)("<0>%{0} </0>on %{1}",{0:t?t.displayName:r,1:x._l.formatAbsoluteDate(o,P.P.MEDIUM,(0,C.v)(g))}).toString(),components:{0:(0,k.tZ)(u.Link,{href:y,weightOverride:"bold",size:"inherit"})}})})})]})}),h&&"photo"===e&&(0,k.tZ)(B.q,{contentEncid:i,contentType:U.zv.BUSINESS_PHOTO,sourceFlow:U.pf.MEDIA_DETAIL,reactionsFields:h,userAuthorizationProps:b?void 0:{locale:g}},`reactions-media-detail-caption-${i}`)]})};L.fragments={businessPhoto:D,businessVideo:I,businessOwnerVideo:M};const R=L;var S=t(3884),N=t(414640),$=t(752720),z=t(858642),q=t(529977),K=t(739536);const X="previous",j="next";var H={name:"1wf8jf",styles:"right:0"},W={name:"1ode3cm",styles:"left:0"};const Y=({onClick:e,direction:i})=>{const t=(0,o.useMemo)((()=>[(0,K.css)("position:absolute;width:",(0,$.r$)(O.ti+2*O.tI),"px;height:100%;cursor:pointer;top:0;&:hover{>div{background-color:rgba(255, 255, 255, 0.9);}}&:focus{outline:none;>div{border:1px solid ",c.J.core.grayscaleWhite.get(),";}}",""),i===X?W:H]),[i]),s=(0,o.useMemo)((()=>[(0,K.css)("position:absolute;top:calc(50% - (",(0,$.r$)(O.ti),"px / 2));background-color:rgba(255, 255, 255, 0.5);width:",(0,$.r$)(O.ti),"px;height:",(0,$.r$)(O.ti),"px;line-height:",(0,$.r$)(O.ti),"px;text-align:center;border-radius:50%;cursor:pointer;transition:all 300ms;",""),i===X?(0,K.css)("left:",(0,$.r$)(O.tI),"px;",""):(0,K.css)("right:",(0,$.r$)(O.tI),"px;","")]),[i]),r={[X]:z.Z,[j]:q.Z}[i];return(0,k.tZ)(l.Z,{onClick:e,css:t,role:"button",tabIndex:"0",aria:{"aria-label":i===j?(0,n.ag)("Next photo"):(0,n.ag)("Previous photo")},children:(0,k.tZ)(l.Z,{css:s,children:(0,k.tZ)(r,{color:"black"})})})};const G=s.ZP`
    fragment MediaDetailViewerBusinessPhotoFields on BusinessPhoto {
        __typename
        encid
        viewerPhotoUrl: photoUrl {
            url: url(size: ORIGINAL)
        }
        width
        height
    }
`,J=s.ZP`
    fragment MediaDetailViewerBusinessVideoFields on BusinessVideo {
        __typename
        encid
        thumbnailUrl
        videoUrl
    }
`,Q=s.ZP`
    fragment MediaDetailViewerBusinessOwnerVideoFields on BusinessOwnerVideo {
        __typename
        encid
        thumbnailUrl
        videoUrl
    }
`,ee=e=>"BusinessOwnerVideo"===e.__typename?(y()(e.videoUrl,"BusinessOwnerVideo.videoUrl should be defined"),y()(e.thumbnailUrl,"BusinessOwnerVideo.thumbnailUrl should be defined"),{mediaType:"businessOwnerVideo",mediaUrl:e.videoUrl,videoThumbnailUrl:e.thumbnailUrl}):"BusinessVideo"===e.__typename?(y()(e.videoUrl,"BusinessVideo.videoUrl should be defined"),y()(e.thumbnailUrl,"BusinessVideo.thumbnailUrl should be defined"),{mediaType:"video",mediaUrl:e.videoUrl,videoThumbnailUrl:e.thumbnailUrl}):(y()(e.viewerPhotoUrl&&e.viewerPhotoUrl.url,"BusinessPhoto.viewerPhotoUrl should be defined"),y()(e.width&&e.height,"BusinessPhoto dimensions should be defined"),{mediaType:"photo",mediaUrl:e.viewerPhotoUrl?.url,photoWidth:e.width,photoHeight:e.height});var ie={name:"6nxfa5",styles:"height:100%;margin:auto;display:block;max-width:100%"},te={name:"i1xrwu",styles:"max-width:100%;max-height:100%;margin:0 auto;display:block;object-fit:contain"},se={name:"6oendz",styles:"width:100%;height:100%;object-fit:contain;position:absolute"},oe={name:"ewset6",styles:"height:100%;width:100%;position:absolute;box-sizing:border-box;display:flex;align-items:center"};const ne=({mediaType:e,mediaUrl:i,videoThumbnailUrl:t,photoWidth:s,photoHeight:n,onNext:r,onPrevious:a,children:d})=>{const c=new Image;c.src="photo"===e?i:"";const[u,p]=(0,o.useState)(c.complete);return c.complete||u||(c.onload=()=>p(!0)),(0,k.BX)(k.HY,{children:[(0,k.tZ)(l.Z,{css:oe,children:"photo"===e?(0,k.tZ)(k.HY,{children:u?(0,k.tZ)(S.Ei,{css:se,src:i,alt:""}):(0,k.tZ)(N.ZP,{backgroundColor:"#111",foregroundColor:"#222",viewBox:`0 0 ${s} ${n}`,css:te,children:(0,k.tZ)("rect",{x:"0",y:"0",width:"100%",height:"100%"})})}):(0,k.tZ)(S.nk,{css:ie,autoPlay:!0,controls:!0,controlsList:"nodownload",loop:!1,muted:!0,src:i,alt:"",poster:t??void 0})}),a&&(0,k.tZ)(Y,{onClick:a,direction:X}),r&&(0,k.tZ)(Y,{onClick:r,direction:j}),d]})};ne.fragments={businessPhoto:G,businessVideo:J,businessOwnerVideo:Q};const re=ne;var ae=t(833050),de=t(504433);var le={name:"1d3w5wq",styles:"width:100%"},ce={name:"23ylqt",styles:"min-height:400px;height:60vh"},ue={name:"12nqo8x",styles:"width:100%;max-height:100%;min-height:100%"};const pe=({media:e,caption:i,inline:t,stacked:s})=>(0,k.BX)(a.Z,{css:[ue,!t&&(0,K.css)("position:absolute;z-index:",(0,ae.Z)(de.CR),";",""),"",""],layoutStack:"medium",direction:s?"column":"row",wrap:"nowrap",gap:0,children:[(0,k.tZ)(d.Z,{grow:1,css:[(0,K.css)("background-color:",c.J.core.grayscaleBlackDark.get(),";position:relative;",""),s&&ce,"",""],children:e}),(0,k.tZ)(d.Z,{grow:0,paddingTop:O.qd,paddingBottom:O.qd,css:[(0,K.css)("background-color:",c.J.core.grayscaleWhite.get(),";padding-left:",(0,$.r$)(O.tI),"px;padding-right:",(0,$.r$)(O.tI),"px;width:380px;",""),(0,$.Kd)("medium",le),"",""],"data-testid":"caption-wrapper",children:i})]});var he=t(428121),me=t(472033),ge=t(119855),be=t(682642),ye=t(561060);var fe={name:"6uxiox",styles:"border:0"},Ze={name:"18wgrk7",styles:"border-radius:50%"},we={name:"4pt2un",styles:"border-radius:12px"},ve={name:"1k1iojc",styles:"background-color:rgba(0, 0, 0, 0.75)"};const Be=({icon:e,onClick:i,testId:t="",text:s,label:o})=>{const n=ve,r=o?{"aria-label":o}:{};return s?(0,k.tZ)(l.Z,{css:[n,we,"",""],children:(0,k.tZ)(be.Z,{icon:e,aria:r,type:"tertiary-dark",css:(0,K.css)("border:0;border-top-left-radius:12px;border-top-right-radius:12px;border-bottom-left-radius:12px;border-bottom-right-radius:12px;*{font-size:",c.I.core.body2DisplayMedium.size,"!important;font-weight:",c.I.core.body2DisplayMedium.weight,"!important;}",""),onClick:i,"data-testid":t,text:s})}):(0,k.tZ)(l.Z,{css:[n,Ze,"",""],children:(0,k.tZ)(ye.Z,{icon:e,aria:r,type:"tertiary-dark",css:fe,onClick:i,"data-testid":t})})};var Ue={name:"r7hikz",styles:"position:absolute;top:0;left:0;right:0"};const xe=({onBackToGrid:e,onShare:i,onFlag:t,hasOtherMediaItems:s})=>(0,k.tZ)(l.Z,{paddingTop:O.qd,paddingLeft:O.tI,paddingRight:O.tI,css:Ue,children:(0,k.BX)(a.Z,{direction:"row",nowrap:!0,gutter:O.Kp,children:[(0,k.tZ)(d.Z,{grow:0,children:s&&e&&(0,k.tZ)(Be,{icon:ge.Z,onClick:e,text:(0,n.ag)("Back to photos")})}),(0,k.tZ)(d.Z,{grow:1,children:(0,k.tZ)(l.Z,{})}),(0,k.tZ)(d.Z,{grow:0,children:(0,k.tZ)(Be,{icon:he.Z,onClick:i,label:(0,n.ag)("Share")})}),t&&(0,k.tZ)(d.Z,{grow:0,children:(0,k.tZ)(Be,{icon:me.Z,onClick:t,label:(0,n.ag)("Report")})})]})});const Pe=(0,o.memo)(r.Z),Ce=s.ZP`
    ${R.fragments.businessPhoto}
    ${re.fragments.businessPhoto}

    fragment MediaDetailBusinessPhotoFields on BusinessPhoto {
        __typename
        ...MediaDetailViewerBusinessPhotoFields
        ...MediaDetailCaptionBusinessPhotoFields
        encid
        photoBusiness: business {
            encid
            name
            alias
        }
        uploadingUser {
            encid
            isLoggedInUser
        }
    }
`,Oe=s.ZP`
    ${R.fragments.businessVideo}
    ${re.fragments.businessVideo}

    fragment MediaDetailBusinessVideoFields on BusinessVideo {
        __typename
        ...MediaDetailViewerBusinessVideoFields
        ...MediaDetailCaptionBusinessVideoFields
        encid
        # BusinessVideo.business is non-nullable, BusinessPhoto.business is nullable, so we
        # have to query them with field aliases otherwise gql complains.
        videoBusiness: business {
            encid
            name
            alias
        }
        uploadingUser {
            encid
            isLoggedInUser
        }
    }
`,ke=s.ZP`
    ${R.fragments.businessOwnerVideo}
    ${re.fragments.businessOwnerVideo}

    fragment MediaDetailBusinessOwnerVideoFields on BusinessOwnerVideo {
        __typename
        ...MediaDetailCaptionBusinessOwnerVideoFields
        ...MediaDetailViewerBusinessOwnerVideoFields
        encid
        bizOwnerVideoBusiness: business {
            encid
            name
            alias
        }
    }
`,Te=s.ZP`
    fragment MediaDetailRootFields on Query {
        photoFlagReasons: flagReasons(contentType: "business_photo") {
            code
            description
        }
        videoFlagReasons: flagReasons(contentType: "business_video") {
            code
            description
        }
    }
`,Ve=(e,i)=>{y()(e.encid,"MediaDetail encid should be defined"),y()(i.photoFlagReasons,"MediaDetail flag reasons should be defined"),y()(i.videoFlagReasons,"MediaDetail flag reasons should be defined");const t={captionProps:F(e),viewerProps:ee(e),mediaEncid:e.encid,photoFlagReasons:[...i.photoFlagReasons],videoFlagReasons:[...i.videoFlagReasons]};return"BusinessOwnerVideo"===e.__typename?{...t,mediaType:"businessOwnerVideo",businessName:e.bizOwnerVideoBusiness.name,businessAlias:e.bizOwnerVideoBusiness.alias,uploadedByLoggedInUser:!1}:"BusinessVideo"===e.__typename?{...t,mediaType:"video",businessName:e.videoBusiness.name,businessAlias:e.videoBusiness.alias,uploadedByLoggedInUser:e.uploadingUser?.isLoggedInUser??!1}:(y()(e.photoBusiness,"BusinessPhoto.business should be defined"),{...t,mediaType:"photo",businessName:e.photoBusiness.name,businessAlias:e.photoBusiness.alias,uploadedByLoggedInUser:e.uploadingUser?.isLoggedInUser??!1})};var De={name:"1d221bt",styles:"max-width:100%;min-width:200px"},Ie={name:"1mjhb6y",styles:"min-height:105px;height:100%"};const Me=({captionProps:e,viewerProps:i,businessName:t,businessAlias:s,mediaEncid:r,mediaType:b,photoFlagReasons:y,videoFlagReasons:f,uploadedByLoggedInUser:Z,locale:w,title:v,positionInList:B,stacked:U=!1,inline:x=!1,localAd:P,onPrevious:C,onNext:T,onBackToGrid:V,onNestedModalOpen:D,onNestedModalClose:I})=>{const{isUserLoggedIn:M}=(0,m.Ii)(),[_,E]=(0,o.useState)(!1),[F,A]=(0,o.useState)(!1),[L,S]=(0,o.useState)(!1),N=Boolean(T||C),$=!Z&&"businessOwnerVideo"!==b;return(0,k.BX)(k.HY,{children:[(0,k.tZ)(pe,{media:(0,k.tZ)(re,{...i,onNext:T,onPrevious:C,children:(0,k.tZ)(xe,{hasOtherMediaItems:N,onBackToGrid:V,onShare:()=>{E(!0),D&&D()},onFlag:$?()=>{D&&D(),M?A(!0):S(!0)}:void 0})}),caption:(0,k.BX)(a.Z,{direction:"column",wrap:"nowrap",gutter:O.Kp,css:Ie,children:[(0,k.BX)(d.Z,{grow:0,children:[(0,k.tZ)(l.Z,{paddingBottom:O.Kp,children:(0,k.tZ)(u.Heading,{level:4,children:v??(0,n.ag)("Photos for %{businessName}",{businessName:t})})}),B&&(0,k.tZ)(l.Z,{paddingBottom:O.Kp,borderBottom:!0,children:(0,k.tZ)(u.Text,{style:c.I.core.body2DisplayMedium,children:B})})]}),(0,k.tZ)(d.Z,{grow:1,children:(0,k.tZ)(R,{...e,locale:w})}),P?(0,k.tZ)(d.Z,{grow:0,css:De,children:(0,k.tZ)(Pe,{...P})}):null]}),inline:x,stacked:U}),F&&$&&(0,k.tZ)(p.Z,{flagReasons:"video"===b?f:y,onModalClose:()=>{A(!1),I&&I()},mediaId:r,mediaType:b}),_&&(0,k.tZ)(h.Z,{businessAlias:s,mediaId:r,mediaType:b,onModalClose:()=>{E(!1),I&&I()}}),L&&(0,k.tZ)(g.Z,{initialScreen:"login",locale:w,visible:!0,onAuth:()=>{S(!1),A(!0)},onClose:()=>{S(!1),I&&I()},displayModal:!0,useGoogleApiV2:!0,isPasswordlessLogin:!0,isModernizedUI:!0,showAppleButton:!0,loginTitle:(0,n.ag)("Log in to Yelp"),signupTitle:(0,n.ag)("Sign up for Yelp")})]})};Me.fragments={businessPhoto:Ce,businessVideo:Oe,businessOwnerVideo:ke,root:Te};const _e=Me},416765:(e,i,t)=>{t.d(i,{W:()=>o});var s=t(87363);const o=({suppressKeyEvents:e,suppressNavigationKeyEvents:i,onClose:t,onRightKeydown:o,onLeftKeydown:n,onEnterKeydown:r,onUpKeydown:a,onDownKeydown:d})=>{const l=(0,s.useCallback)((s=>{e||"INPUT"===document.activeElement?.tagName||("Escape"===s.key&&t&&t(),i||("ArrowRight"===s.key?o&&o():"ArrowLeft"===s.key?n&&n():"ArrowUp"===s.key?a&&a():"ArrowDown"===s.key?d&&d():"Enter"===s.key&&r&&r()))}),[t,d,r,n,o,a,e,i]);(0,s.useEffect)((()=>(document.addEventListener("keydown",l),()=>{document.removeEventListener("keydown",l)})),[l])}},414640:(e,i,t)=>{t.d(i,{ZP:()=>d});var s=t(87363),o=function(){return o=Object.assign||function(e){for(var i,t=1,s=arguments.length;t<s;t++)for(var o in i=arguments[t])Object.prototype.hasOwnProperty.call(i,o)&&(e[o]=i[o]);return e},o.apply(this,arguments)};var n=function(e){var i=e.animate,t=e.backgroundColor,n=e.backgroundOpacity,r=e.baseUrl,a=e.children,d=e.foregroundColor,l=e.foregroundOpacity,c=e.gradientRatio,u=e.uniqueKey,p=e.interval,h=e.rtl,m=e.speed,g=e.style,b=e.title,y=function(e,i){var t={};for(var s in e)Object.prototype.hasOwnProperty.call(e,s)&&i.indexOf(s)<0&&(t[s]=e[s]);if(null!=e&&"function"==typeof Object.getOwnPropertySymbols){var o=0;for(s=Object.getOwnPropertySymbols(e);o<s.length;o++)i.indexOf(s[o])<0&&Object.prototype.propertyIsEnumerable.call(e,s[o])&&(t[s[o]]=e[s[o]])}return t}(e,["animate","backgroundColor","backgroundOpacity","baseUrl","children","foregroundColor","foregroundOpacity","gradientRatio","uniqueKey","interval","rtl","speed","style","title"]),f=u||Math.random().toString(36).substring(6),Z=f+"-diff",w=f+"-animated-diff",v=f+"-aria",B=h?{transform:"scaleX(-1)"}:null,U="0; "+p+"; 1",x=m+"s";return(0,s.createElement)("svg",o({"aria-labelledby":v,role:"img",style:o(o({},g),B)},y),b?(0,s.createElement)("title",{id:v},b):null,(0,s.createElement)("rect",{role:"presentation",x:"0",y:"0",width:"100%",height:"100%",clipPath:"url("+r+"#"+Z+")",style:{fill:"url("+r+"#"+w+")"}}),(0,s.createElement)("defs",{role:"presentation"},(0,s.createElement)("clipPath",{id:Z},a),(0,s.createElement)("linearGradient",{id:w},(0,s.createElement)("stop",{offset:"0%",stopColor:t,stopOpacity:n},i&&(0,s.createElement)("animate",{attributeName:"offset",values:-c+"; "+-c+"; 1",keyTimes:U,dur:x,repeatCount:"indefinite"})),(0,s.createElement)("stop",{offset:"50%",stopColor:d,stopOpacity:l},i&&(0,s.createElement)("animate",{attributeName:"offset",values:-c/2+"; "+-c/2+"; "+(1+c/2),keyTimes:U,dur:x,repeatCount:"indefinite"})),(0,s.createElement)("stop",{offset:"100%",stopColor:t,stopOpacity:n},i&&(0,s.createElement)("animate",{attributeName:"offset",values:"0; 0; "+(1+c),keyTimes:U,dur:x,repeatCount:"indefinite"})))))};n.defaultProps={animate:!0,backgroundColor:"#f5f6f7",backgroundOpacity:1,baseUrl:"",foregroundColor:"#eee",foregroundOpacity:1,gradientRatio:2,id:null,interval:.25,rtl:!1,speed:1.2,style:{},title:"Loading..."};var r=function(e){return e.children?(0,s.createElement)(n,o({},e)):(0,s.createElement)(a,o({},e))},a=function(e){return(0,s.createElement)(r,o({viewBox:"0 0 476 124"},e),(0,s.createElement)("rect",{x:"48",y:"8",width:"88",height:"6",rx:"3"}),(0,s.createElement)("rect",{x:"48",y:"26",width:"52",height:"6",rx:"3"}),(0,s.createElement)("rect",{x:"0",y:"56",width:"410",height:"6",rx:"3"}),(0,s.createElement)("rect",{x:"0",y:"72",width:"380",height:"6",rx:"3"}),(0,s.createElement)("rect",{x:"0",y:"88",width:"178",height:"6",rx:"3"}),(0,s.createElement)("circle",{cx:"20",cy:"20",r:"20"}))};const d=r}}]);
//# sourceMappingURL=https://js-sourcemaps.yelpcorp.com/assets/public/module_yelp-frontend_shared-0b0fa787863025d67943adb031adfc6d7b97b407.yji-1baf992936ca134f6517.js.map