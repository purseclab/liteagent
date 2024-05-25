"use strict";(globalThis.__LOADABLE_LOADED_CHUNKS__=globalThis.__LOADABLE_LOADED_CHUNKS__||[]).push([[68517],{688633:(e,t,n)=>{n.d(t,{Z:()=>i});n(87363);var o=n(657633),a=n(739536);function r(){return r=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var o in n)Object.prototype.hasOwnProperty.call(n,o)&&(e[o]=n[o])}return e},r.apply(this,arguments)}const i=function(e){return(0,a.jsx)(o.Z,r({svg:'<svg width="24" height="24" class="icon_svg"><path d="M22.35 9.13A3 3 0 0 0 20 8h-3V4.28A3.28 3.28 0 0 0 13.72 1a2 2 0 0 0-1.9 1.37L9.28 10H2a1 1 0 0 0-1 1v11a1 1 0 0 0 1 1h13.25c.21 0 5.11-.08 6.7-7.12l1-4.21a3 3 0 0 0-.6-2.54ZM3 12h6v9H3v-9Zm18-.77-1 4.2C18.78 20.85 15.38 21 15.25 21H11v-9.84L13.72 3c.707 0 1.28.573 1.28 1.28V9a1 1 0 0 0 1 1h4a1 1 0 0 1 .78.38 1 1 0 0 1 .22.85Z"/></svg>',name:"24x24_like_v2",v2:!0},e))}},586804:(e,t,n)=>{n.d(t,{ZP:()=>u});var o=n(87363),a=n(739536);const r="3000px",i="rgba(0, 0, 0, 0.05)",s="rgba(255, 255, 255, 0.1)",l=e=>(0,a.css)("background-position:calc(var(--mousedown-x, 100px) - ",e," / 2) calc(var(--mousedown-y, 100px) - ",e," / 2);background-size:",e," ",e,";",""),c=a.keyframes`
0% {
    /* start with the background centered but zero-sized */
    ${l("0px")};
    background-image: radial-gradient(${i} 50%, transparent 50%);
    background-color: transparent;
}
85% {
    /* gradually animate to being the size we determined in the hook, perfectly covering
    the whole element with the ripple color */
    ${l(`var(--max-radius, ${r})`)};
    background-image: radial-gradient(${i} 50%, transparent 50%);
    background-color: transparent;
}

86% {
    /* we want to animate the ripple fading out, but background-image is not an animatable attribute
    get rid of the background image and replace it with a background color instead, which we
    can animate. since the ripple covered the entire element, the user won't notice a thing. */
    background-image: none;
    background-color: ${i};
}

100% {
    /* animate the background color to transparent to complete the effect */
    background-color: transparent;
}
`,d=a.keyframes`
0% {
    ${l("0px")};
    background-image: radial-gradient(${s} 50%, transparent 50%);
    background-color: transparent;
}

85% {
    ${l(`var(--max-radius, ${r})`)};
    background-image: radial-gradient(${s} 50%, transparent 50%);
    background-color: transparent;
}

86% {
    background-image: none;
    background-color: ${s};
}

100% {
    background-color: transparent;
}
`;function u(e,t=(()=>!0),n="dark"){const i="light"===n?d:c,[s,l]=(0,o.useState)(null),u=(0,o.useCallback)((n=>{if(e.current&&t(n)){const t=e.current,{left:o,top:a,width:r,height:i}=t.getBoundingClientRect(),s=n.clientX-o,c=n.clientY-a,d=Math.max(s,r-s),u=Math.max(c,i-c),g=2*Math.sqrt(d**2+u**2)*Math.sqrt(2);l({maxRadius:g,mousedownX:s,mousedownY:c})}}),[e,t]);return(0,o.useEffect)((()=>{const t=e.current;function n(e){e.animationName===i.name&&l(null)}return t?.addEventListener("animationend",n),()=>{t?.removeEventListener("animationend",n)}}),[e,i]),{onMouseDown:u,styles:[(0,a.css)("&:after{animation-name:",s?i:"none",";}",""),s&&(0,a.css)("--max-radius:",s.maxRadius,"px;--mousedown-x:",s.mousedownX,"px;--mousedown-y:",s.mousedownY,"px;position:relative;&:after{content:'';top:0;left:0;width:100%;height:100%;position:absolute;background-repeat:no-repeat;background-size:var(--max-radius, ",r,") var(--max-radius, ",r,");animation-duration:0.5s;}","")]}}},278209:(e,t,n)=>{n.d(t,{iw:()=>i,nj:()=>s,pf:()=>r,xH:()=>o,zv:()=>a});const o=Object.freeze({DISABLED:"DISABLED",SELECTED:"SELECTED",UNSELECTED:"UNSELECTED"}),a=Object.freeze({REVIEW:"REVIEW",BUSINESS_PHOTO:"BUSINESS_PHOTO",CHECK_IN:"CHECK_IN"}),r=Object.freeze({BIZ_PAGE_REVIEW_SECTION:"businessPageReviewSection",REVIEW_LIST_PAGE:"reviewListPage",PROFILE_OVERVIEW_REVIEWS:"profileOverviewReviews",ACTIVITY_FEED:"activityFeed",MEDIA_DETAIL:"mediaDetail"}),i=Object.freeze({WWW:"WWW",MSITE:"MSITE"});let s=function(e){return e.UNDERNEATH_BUTTON="UNDERNEATH_BUTTON",e.OUTSIDE_BUTTON_RIGHT="OUTSIDE_BUTTON_RIGHT",e}({})},716078:(e,t,n)=>{n.d(t,{ZP:()=>Ce});var o=n(182145),a=n(882189),r=n(87363),i=n.n(r),s=n(89923),l=n(618639),c=n(654647),d=n(219561),u=n(269703),g=n(625198),p=n.n(g),m=n(277599),h=n.n(m),T=n(832632),y=n.n(T),_=n(164925),C=n(594349),b=n(979186),x=n(492418),v=n(586804),E=n(739536),f=n(541833),R=n(583747),S=n(68850),w=n(675667),Z=n(171960),D=n(657633);function I(){return I=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var o in n)Object.prototype.hasOwnProperty.call(n,o)&&(e[o]=n[o])}return e},I.apply(this,arguments)}const A=function(e){return(0,E.jsx)(D.Z,I({svg:'<svg width="24" height="24" class="icon_svg"><path d="M22.35 9.13a3 3 0 0 1 .6 2.54l-1 4.21c-1.59 7.04-6.49 7.12-6.7 7.12H10a1 1 0 0 1-1-1V11a1.19 1.19 0 0 1 .05-.32l2.77-8.31A2 2 0 0 1 13.72 1 3.28 3.28 0 0 1 17 4.28V8h3a3 3 0 0 1 2.35 1.13ZM2 10h4a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H2a1 1 0 0 1-1-1V11a1 1 0 0 1 1-1Z"/></svg>',name:"24x24_like_filled_v2",v2:!0},e))};var F=n(688633);const L={svg_illustrations_24x24_helpful_bulb_v2:Z.ONK,svg_illustrations_24x24_helpful_bulb_filled_v2:Z.O4r,svg_illustrations_24x24_helpful_bulb_gray_v2:Z.BUB,svg_illustrations_16x16_helpful_bulb_filled_v2:Z.qt0,svg_illustrations_24x24_thanks_v2:Z.sZm,svg_illustrations_24x24_thanks_filled_v2:Z.fq9,svg_illustrations_24x24_thanks_gray_v2:Z.gVD,svg_illustrations_16x16_thanks_filled_v2:Z.HkM,svg_illustrations_24x24_love_this_v2:Z.LUR,svg_illustrations_24x24_love_this_filled_v2:Z.szV,svg_illustrations_24x24_love_this_gray_v2:Z.o2O,svg_illustrations_16x16_love_this_filled_v2:Z.k9N,svg_illustrations_24x24_oh_no_v2:Z.Wmu,svg_illustrations_24x24_oh_no_filled_v2:Z.A$x,svg_illustrations_24x24_oh_no_gray_v2:Z.qWv,svg_illustrations_16x16_oh_no_filled_v2:Z.lDm},$={"24x24_like_filled_v2":A,"24x24_like_v2":F.Z,"16x16_like_filled_v2":A,"16x16_like_v2":F.Z},k=e=>{const[,t=null]=e.match(/WithAlpha(\d+)/)??[],n=e.replace("core","").replace(/WithAlpha\d+/,""),o=`${n.charAt(0).toLowerCase()}${n.slice(1)}`;p()(o in f.J.core,`No token match for color ${o}`);return f.J.core[o].get({alpha:t?parseInt(t,10)/100:1})};var O=n(278209),N=n(229526);const H=o.ZP`
    fragment ContentReactionFormatFields on ContentReactionStateAssetFormat {
        assetLocator {
            __typename
            ... on ContentReactionBundledAssetLocator {
                assetName
            }
            ... on ContentReactionDynamicAssetLocator {
                assetUrl
            }
        }
        backgroundColor
        borderColor
        rippleColor
        textColor
    }
`,B=({assetLocator:e,backgroundColor:t,borderColor:n,rippleColor:o,textColor:a})=>{p()("ContentReactionBundledAssetLocator"===e.__typename,"Dynamic illustration assets not yet implemented");const r=(i=e.assetName,L[i]);var i;const s=(e=>$[e])(e.assetName);return p()(r||s,`No matching illustration or icon for asset: ${e.assetName}`),{illustrationAsset:r,iconAsset:s,backgroundColor:k(t),borderColor:k(n),rippleColor:k(o),textColor:k(a)}};var P={name:"cpa19b",styles:"visibility:hidden;height:0"},U={name:"my9kfw",styles:"border-width:1px"};const j=({isActive:e,isDisabled:t,baseCount:n,displayText:o,displayTextSingleCount:a,invertTextOrder:i,showCount:c,showZeroCount:d,showAsTooltip:u,textLayout:g,cornerRadius:m,currentFormat:h})=>{const{illustrationAsset:T,iconAsset:y,backgroundColor:_,borderColor:C,textColor:x}=h,Z=e?n+1:n,D=(0,r.useRef)(null),{onMouseDown:I,styles:A}=(0,v.ZP)(D,(()=>!t)),F="CIRCULAR"===m?"100%":"4px";p()(T||y,"Either illustration or icon should be defined");const L=g===O.nj.OUTSIDE_BUTTON_RIGHT,$=L?f.I.core.body2TextRegular:f.I.core.body3TextRegular,k=L?f.I.core.body2TextSemibold:f.I.core.body3TextSemibold,H=L?f.I.core.body2TextBold:f.I.core.body3TextBold,B=c&&(Z>0||d),j=o&&!u&&(Z>0||d&&!i)&&(0,N.tZ)(S.Text,{inline:!0,style:e?k:$,css:(0,E.css)("color:",x,";",""),children:1===Z&&a?a:o}),W=B&&(0,N.tZ)(S.Text,{inline:!0,style:H,css:(0,E.css)("color:",x,";",""),children:Z});return(0,N.BX)(s.Z,{direction:g===O.nj.OUTSIDE_BUTTON_RIGHT?"row":"column",alignItems:"center",gutter:.5,onMouseDown:I,css:!e&&!t&&(0,E.css)("&:hover{.reaction--button{background-color:",f.J.core.grayscaleGrayLight.get({alpha:.5}),";}}",""),children:[(0,N.tZ)(l.Z,{children:(0,N.tZ)(w.Z,{disabled:!u,tooltipText:o,tooltipDirection:"bottom",children:(0,N.BX)(b.Z,{tagRef:D,className:"reaction--button","data-testid":"reaction-button",css:[(0,E.css)("background-color:",_,";border-color:",C,"!important;border-style:solid;border-radius:",F,";height:40px;width:40px;display:flex;justify-content:center;align-items:center;&:after{border-radius:",F,";}",""),A,!t&&U,"",""],children:[T&&(0,N.tZ)(R.Q,{illustration:T}),y&&(0,N.tZ)(y,{noAlign:!0})]})})}),(0,N.tZ)(l.Z,{children:(0,N.BX)(s.Z,{direction:"column",children:[(0,N.tZ)(l.Z,{children:i?(0,N.BX)(N.HY,{children:[W," ",j]}):(0,N.BX)(N.HY,{children:[j," ",W]})}),(0,N.BX)(l.Z,{"aria-hidden":"true",css:[P,"",""],children:[o&&!u&&(0,N.tZ)(S.Text,{inline:!0,style:k,children:o})," ",c&&(0,N.tZ)(S.Text,{inline:!0,style:H,children:n+1})]})]})})]})},W=Object.assign(i().memo(j,y()),{fragments:{currentFormat:H}}),z=({currentCount:e,invertTextOrder:t,displayText:n,displayTextSingleCount:o,showCount:a})=>{const r=1===e?o??n:n;return r?t?`${e} ${r}`:a?`${r} ${(0,u.nc)("(%{smart_count} reaction)","(%{smart_count} reactions)",{smart_count:e}).toString()}`:r:(0,u.nc)("(%{smart_count} reaction)","(%{smart_count} reactions)",{smart_count:e}).toString()};const M=o.ZP`
    ${W.fragments.currentFormat}

    fragment ContentReactionFields on AvailableContentReaction {
        count
        reactionType
        displayText
        displayTextSingleCount
        invertTextOrder
        showCount
        showZeroCount
        showAsTooltip
        toggleState
        assetFormat {
            assetContentType
            textLayout
            cornerRadius
            selectedFormat {
                ...ContentReactionFormatFields
            }
            unselectedFormat {
                ...ContentReactionFormatFields
            }
            disabledFormat {
                ...ContentReactionFormatFields
            }
        }
    }
`,V=({count:e,toggleState:t,displayText:n,displayTextSingleCount:o,invertTextOrder:a,showCount:r,showZeroCount:i,showAsTooltip:s,assetFormat:l})=>{const{textLayout:c,cornerRadius:d,selectedFormat:u,unselectedFormat:g,disabledFormat:m}=l;return p()("UNDERNEATH_BUTTON"===c||"OUTSIDE_BUTTON_RIGHT"===c,"Alternate text layouts not yet implemented"),{count:e,initialToggleState:t,displayText:n,displayTextSingleCount:o,invertTextOrder:a,showCount:r,showZeroCount:i,showAsTooltip:s,textLayout:O.nj[c],cornerRadius:d,selectedFormat:B(u),unselectedFormat:B(g),disabledFormat:B(m)}};var X={name:"1r3j6ij",styles:"border-radius:4px;user-select:none;cursor:pointer;&[aria-disabled='true'],&:disabled{outline:none;cursor:not-allowed;}"};const q=({toggleState:e,onToggle:t,contentReaction:n})=>{const{count:o,initialToggleState:a,displayText:i,displayTextSingleCount:s,invertTextOrder:l,showCount:c,showZeroCount:d,showAsTooltip:u,textLayout:g,cornerRadius:p,selectedFormat:m,unselectedFormat:h,disabledFormat:T}=n;var y;y=[m,h,T],(0,r.useEffect)((()=>{y.forEach((e=>{e.illustrationAsset&&((new Image).src=e.illustrationAsset.src)}))}),[]);let _=m;e===O.xH.DISABLED?_=T:e===O.xH.UNSELECTED&&(_=h);const v=a===O.xH.SELECTED?o-1:o,E=e===O.xH.SELECTED?v+1:v;return(0,N.tZ)(b.Z,{onClick:t,role:"button","aria-label":z({currentCount:E,invertTextOrder:l,displayText:i,displayTextSingleCount:s,showCount:c}),"aria-pressed":e===O.xH.SELECTED,"aria-disabled":e===O.xH.DISABLED,tabIndex:e===O.xH.DISABLED?null:0,onKeyPress:e=>{Object.values(C.i).includes(e.key)&&(e.preventDefault(),t())},css:[X,(0,x.pY)(),"",""],children:(0,N.tZ)(W,{isActive:e===O.xH.SELECTED,isDisabled:e===O.xH.DISABLED,baseCount:a===O.xH.SELECTED?o-1:o,displayText:i,displayTextSingleCount:s,invertTextOrder:l,showCount:c,showZeroCount:d,showAsTooltip:u,textLayout:g,cornerRadius:p,currentFormat:_})})};q.fragments={query:M};const G=q;var Y=n(765956),K=n(34247),J=n(752720);const Q=o.ZP`
    ${W.fragments.currentFormat}

    fragment ContentReactionIconsFields on AvailableContentReactionsContainer {
        availableReactions {
            count
            reactionType
            displayText
            displayTextSingleCount
            assetFormat {
                assetContentType
                cornerRadius
                collapsedFormat {
                    ...ContentReactionFormatFields
                }
            }
        }
    }
`,ee=({availableReactions:e})=>({givenReactions:e.filter((({count:e})=>e>0)).sort((({count:e,count:t})=>e===t?0:e<t?-1:1)).map((({reactionType:e,displayText:t,displayTextSingleCount:n,assetFormat:{cornerRadius:o,collapsedFormat:a}})=>({reactionType:e,displayText:t,displayTextSingleCount:n,cornerRadius:o,collapsedFormat:B(a)})))}),te=({givenReactions:e})=>{return(0,N.tZ)(b.Z,{"aria-label":(t=e,t.map((({displayText:e,displayTextSingleCount:t})=>t??e)).join(", ")),children:e.map((({reactionType:t,cornerRadius:n,collapsedFormat:o},a)=>{const{illustrationAsset:r,iconAsset:i,backgroundColor:s,borderColor:l}=o;return(0,N.BX)(b.Z,{css:[(0,E.css)("background-color:",s,";border-color:",l,"!important;border-style:solid;border-radius:","CIRCULAR"===n?"100%":"4px",";height:24px;width:24px;justify-content:center;align-items:center;border-width:1px;display:inline-flex;margin-left:",(0,J.r$)(-.5),"px;z-index:",e.length-a,";position:relative;",""),"",""],children:[r&&(0,N.tZ)(R.Q,{illustration:r}),i&&(0,N.tZ)(i,{noAlign:!0})]},t)}))});var t};te.fragments={query:Q};const ne=te;var oe=n(677841),ae=n(88472),re=n(866976);const ie=o.ZP`
    ${ne.fragments.query}

    query GetContentReactionsListData(
        $contentEncid: String!
        $contentType: String!
        $platform: ContentReactionClientPlatform!
        $sourceFlow: String!
        $usersPerPage: Int!
        $after: String
    ) {
        availableReactionsContainers(
            contentEncids: [$contentEncid]
            contentType: $contentType
            platform: $platform
            sourceFlow: $sourceFlow
        ) {
            ...ContentReactionIconsFields
            usersWithReactions(first: $usersPerPage, after: $after) {
                edges {
                    node {
                        reactions {
                            encid
                            reactionType
                        }
                        user {
                            encid
                            displayName
                            profilePhoto {
                                encid
                                photoUrl {
                                    url(size: SQUARE_60)
                                }
                            }
                        }
                    }
                }
                pageInfo {
                    hasNextPage
                    endCursor
                }
            }
        }
    }
`;var se={name:"zl1inp",styles:"display:flex;justify-content:center"},le={name:"zl1inp",styles:"display:flex;justify-content:center"};const ce=({contentEncid:e,contentType:t,sourceFlow:n,platform:o})=>{const[i,c]=(0,r.useState)([]),[d,u]=(0,r.useState)(null),g=(0,r.useRef)(),m=(0,r.useCallback)((e=>{const t=e?.availableReactionsContainers?.[0].usersWithReactions?.edges;p()(t,"Users with reactions should be defined"),c((e=>[...e,...t.map((e=>(p()(e&&e.node,"User with reactions node should be defined"),e.node)))]))}),[]),{data:T,loading:y,error:_}=(0,a.aM)(ie,{variables:{contentEncid:e,contentType:t,platform:o,sourceFlow:n,usersPerPage:20,after:d},notifyOnNetworkStatusChange:!0,onCompleted:m}),C=T?.availableReactionsContainers[0],x=C?.usersWithReactions?.pageInfo;if((0,r.useEffect)((()=>{const e=g.current,t=new IntersectionObserver((e=>{e[0].isIntersecting&&x?.hasNextPage&&!y&&u(x.endCursor)}),{threshold:.1});return e&&t.observe(e),()=>{e&&t.unobserve(e)}}),[g,y,x]),_)throw h()(_);if(!T)return(0,N.tZ)(b.Z,{css:le,children:(0,N.tZ)(oe.Z,{size:"xlarge",isLoading:!0,color:"red-dark"})});p()(C,"Available reaction container should be defined"),p()(x,"Page info should be defined");const v=C.availableReactions.reduce(((e,t)=>({...e,[t.reactionType]:t})),{});return(0,N.BX)(ae.Z,{type:"block",bordered:!0,noFinalBorder:!0,children:[i.map((({reactions:e,user:t})=>{const n=e.map((({reactionType:e})=>v[e])),o=`/user_details?userid=${t.encid}`;return(0,N.BX)(s.Z,{gutter:2,alignItems:"center",children:[(0,N.tZ)(l.Z,{grow:1,children:(0,N.BX)("a",{href:o,css:(0,E.css)("text-decoration:none;display:flex;gap:",(0,J.r$)(2),"px;align-items:center;",""),children:[(0,N.tZ)(re.Z,{size:"medium",src:t.profilePhoto?.photoUrl?.url??void 0}),(0,N.tZ)(S.Text,{style:f.I.core.body1TextSemibold,children:t.displayName})]})}),(0,N.tZ)(l.Z,{children:(0,N.tZ)(ne,{...ee({__typename:"AvailableContentReactionsContainer",availableReactions:n})})})]},t.encid)})),x.hasNextPage&&(0,N.tZ)(b.Z,{tagRef:g,css:se,children:(0,N.tZ)(oe.Z,{size:"large",isLoading:!0,color:"red-dark"})})]})};const de=o.ZP`
    ${ne.fragments.query}

    fragment CollapsedContentReactionsFields on AvailableContentReactionsContainer {
        ...ContentReactionIconsFields
        availableReactions {
            count
        }
    }
`;var ue={name:"5x9xqi",styles:"border-radius:4px;user-select:none;cursor:pointer"};const ge=({contentEncid:e,contentType:t,sourceFlow:n,platform:o,reactionIconsProps:a,totalCount:i})=>{const[c,d]=(0,r.useState)(!1),g=()=>{d(!0)};return(0,N.BX)(N.HY,{children:[(0,N.BX)(s.Z,{display:"inline-flex",gutter:1,alignItems:"center",role:"button",onClick:g,"aria-label":(0,u.ag)("See %{totalCount} reactions",{totalCount:i}),tabIndex:0,onKeyPress:e=>{Object.values(C.i).includes(e.key)&&(e.preventDefault(),g())},css:[ue,(0,x.pY)(),"",""],children:[(0,N.tZ)(l.Z,{children:(0,N.tZ)(ne,{...a})}),(0,N.tZ)(l.Z,{children:(0,N.tZ)(S.Text,{color:f.J.core.grayscaleBlackLight,children:i})})]}),c&&(0,N.tZ)(Y.default,{size:"medium",title:(0,u.ag)("Reactions"),onClose:()=>{d(!1)},children:(0,N.tZ)(b.Z,{paddingTop:2,children:(0,N.tZ)(K.dv,{children:(0,N.tZ)(ce,{contentEncid:e,contentType:t,sourceFlow:n,platform:o})})})})]})};ge.fragments={query:de};const pe=ge,me=o.ZP`
    ${G.fragments.query}
    ${pe.fragments.query}

    fragment ContentReactionsFields on AvailableContentReactionsContainer {
        ...CollapsedContentReactionsFields
        availableReactions {
            ...ContentReactionFields
            count
            reactionType
            toggleState
        }
        containerFormat {
            alignment
            axis
        }
        isMutuallyExclusive
    }
`,he=o.ZP`
    mutation CreateContentReaction(
        $contentEncid: String!
        $contentType: String!
        $reactionType: String!
        $sourceFlow: String!
        $platform: ContentReactionClientPlatform!
    ) {
        createContentReaction(
            input: {
                contentEncid: $contentEncid
                contentType: $contentType
                reactionType: $reactionType
                sourceFlow: $sourceFlow
                platform: $platform
            }
        ) {
            ... on CreateContentReactionSuccess {
                timestamp {
                    utcDateTime
                }
            }
            ... on CreateContentReactionError {
                message
            }
        }
    }
`,Te=o.ZP`
    mutation DeleteContentReaction($contentEncid: String!, $contentType: String!, $reactionType: String!) {
        deleteContentReaction(
            input: { contentEncid: $contentEncid, contentType: $contentType, reactionType: $reactionType }
        ) {
            ... on DeleteContentReactionSuccess {
                timestamp {
                    utcDateTime
                }
            }
            ... on DeleteContentReactionError {
                message
            }
        }
    }
`,ye=e=>e===O.xH.DISABLED?O.xH.DISABLED:e===O.xH.SELECTED?O.xH.UNSELECTED:O.xH.SELECTED,_e=({contentEncid:e,contentType:t,sourceFlow:n,platform:o=O.iw.WWW,reactionsFields:i,currentUserOwnsContent:g=!1,userAuthorizationProps:m,enableGoogleFedCM:T=!1,syncedToggleStates:C,onSyncToggleStates:b,onDidToggleContentReaction:x})=>{const{availableReactions:v,containerFormat:E,isMutuallyExclusive:f}=i;p()("HORIZONTAL"===E.axis,"Alternate container axis not yet implemented");const R=v.reduce(((e,{reactionType:t,toggleState:n})=>({...e,[t]:C?.[t]??n})),{}),S=(0,_.Z)(C),[w,Z]=(0,r.useState)(R);(0,r.useEffect)((()=>{y()(S,C)||Z(R)}),[R,C,S]);const[D,I]=(0,r.useState)(!1),[A,F]=(0,r.useState)(null),L=()=>I(!1),$=e=>{const{[e]:t,...n}=w,o={...f?Object.fromEntries(Object.entries(n).map((([e,t])=>[e,t===O.xH.SELECTED?O.xH.UNSELECTED:t]))):n,[e]:ye(t)};b&&b(o),Z(o),x&&x(e)},[k]=(0,a.Db)(he,{onCompleted:({createContentReaction:n})=>{t===O.zv.REVIEW&&null==n&&window.location.assign(`/login?return_url=${encodeURIComponent(`${window.location.href}?hrid=${e}`)}`)}}),[H]=(0,a.Db)(Te),B=async a=>{let r;try{r=(await k({variables:{contentEncid:e,contentType:t,reactionType:a,sourceFlow:n,platform:o}})).data}catch(e){return void(0,d.TN)(h()(e),"ContentReactionsError",null,"warning")}const i=r?.createContentReaction;i&&"CreateContentReactionError"===i.__typename&&(0,d.TN)(new Error(i.message),"ContentReactionsError",null,"warning")},P=n=>{if(m)return F(n),void I(!0);const o=ye(w[n]);o===O.xH.SELECTED?B(n):o===O.xH.UNSELECTED&&(async n=>{let o;try{o=(await H({variables:{contentEncid:e,contentType:t,reactionType:n}})).data}catch(e){return void(0,d.TN)(h()(e),"ContentReactionsError",null,"warning")}const a=o?.deleteContentReaction;a&&"DeleteContentReactionError"===a.__typename&&(0,d.TN)(new Error(a.message),"ContentReactionsError",null,"warning")})(n),$(n)};let U="flex-start";if("CENTER"===E.alignment?U="space-evenly":"TRAILING"===E.alignment&&(U="flex-end"),g){return i.availableReactions.some((({count:e})=>e>0))?(0,N.tZ)(pe,{...(j=i,{reactionIconsProps:ee(j),totalCount:j.availableReactions.reduce(((e,{count:t})=>e+t),0)}),contentEncid:e,contentType:t,sourceFlow:n,platform:o}):null}var j;return(0,N.BX)(N.HY,{children:[D&&m&&(0,N.tZ)(c.Z,{initialScreen:"login",locale:m.locale,visible:!0,onAuth:async()=>{p()(A,"A reactionType must be selected"),L(),$(A),await B(A),m?.onSuccessfulLogin&&m.onSuccessfulLogin()},onClose:L,displayModal:!0,useGoogleApiV2:!0,isPasswordlessLogin:!0,isModernizedUI:!0,showAppleButton:!0,loginTitle:(0,u.ag)("Log in to Yelp"),signupTitle:(0,u.ag)("Sign up for Yelp"),enableFedCM:T}),(0,N.tZ)(s.Z,{gutter:4,gutterSm:2,justifyContent:U,children:v.map((e=>(0,N.tZ)(l.Z,{children:(0,N.tZ)(G,{toggleState:w[e.reactionType],onToggle:()=>P(e.reactionType),contentReaction:V(e)})},e.reactionType)))})]})},Ce=Object.assign(i().memo(_e,y()),{fragments:{query:me}})}}]);
//# sourceMappingURL=https://js-sourcemaps.yelpcorp.com/assets/public/module_yelp-frontend_shared-2c70abeacb744de2169499352815de6273da5980.yji-dce647d2f379b73f2ce1.js.map