"use strict";(globalThis.__LOADABLE_LOADED_CHUNKS__=globalThis.__LOADABLE_LOADED_CHUNKS__||[]).push([[98286],{233910:(e,t,o)=>{o.d(t,{Z:()=>i});o(87363);var s=o(657633),n=o(739536);function r(){return r=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var o=arguments[t];for(var s in o)Object.prototype.hasOwnProperty.call(o,s)&&(e[s]=o[s])}return e},r.apply(this,arguments)}const i=function(e){return(0,n.jsx)(s.Z,r({svg:'<svg width="16" height="16" class="icon_svg"><path d="M14.5 1h-3.974a.5.5 0 0 0-.353.854l1.47 1.469L8.254 6.71a.75.75 0 1 0 1.06 1.06l3.388-3.386 1.444 1.443A.5.5 0 0 0 15 5.474V1.5a.5.5 0 0 0-.5-.5Z"/><path d="M14 14.75H2a.75.75 0 0 1-.75-.75V2A.75.75 0 0 1 2 1.25h3.824a.75.75 0 0 1 0 1.5H2.75v10.5h10.5v-3.133a.75.75 0 1 1 1.5 0V14a.75.75 0 0 1-.75.75Z"/></svg>',name:"16x16_external_link_v2",v2:!0},e))}},451087:(e,t,o)=>{o.d(t,{N:()=>l,Z:()=>u});var s=o(549650),n=o(9566),r=o(893221),i=o(470743),a=o(368433),c=o(33042),d=o(269703);const l={SHORT:"short",LONG:"long"},u=(e,t=l.LONG)=>{const o="short"===t,u=new Date(e),m=new Date(Date.now()),h=(0,c.Z)(m,u);if(h>5)return o?(0,d.ag)("More than 5 yrs ago"):(0,d.ag)("More than 5 years ago");if(h>=1&&h<=5)return o?(0,d.nc)("%{numYearsAgo} yr ago","%{numYearsAgo} yrs ago",{numYearsAgo:h,smart_count:h}):(0,d.nc)("%{numYearsAgo} year ago","%{numYearsAgo} years ago",{numYearsAgo:h,smart_count:h});const g=(0,i.Z)(m,u),p=(0,s.Z)(m,u);if(p>=30)return o?(0,d.nc)("%{numMonthsAgo} mo ago","%{numMonthsAgo} mos ago",{numMonthsAgo:g,smart_count:g}):(0,d.nc)("%{numMonthsAgo} month ago","%{numMonthsAgo} months ago",{numMonthsAgo:g,smart_count:g});if(p>=7){const e=(0,a.Z)(m,u);return o?(0,d.nc)("%{numWeeksAgo} wk ago","%{numWeeksAgo} wks ago",{numWeeksAgo:e,smart_count:e}):(0,d.nc)("%{numWeeksAgo} week ago","%{numWeeksAgo} weeks ago",{numWeeksAgo:e,smart_count:e})}const v=(0,n.Z)(m,u);if(v>=24)return o?(0,d.ag)("%{numDaysAgo} d ago",{numDaysAgo:p,smart_count:p}):(0,d.nc)("%{numDaysAgo} day ago","%{numDaysAgo} days ago",{numDaysAgo:p,smart_count:p});if(v>=1)return o?(0,d.nc)("%{numHoursAgo} hr ago","%{numHoursAgo} hrs ago",{numHoursAgo:v,smart_count:v}):(0,d.nc)("%{numHoursAgo} hour ago","%{numHoursAgo} hours ago",{numHoursAgo:v,smart_count:v});const y=(0,r.Z)(m,u);return y<1?o?(0,d.ag)("Now"):(0,d.ag)("Just now"):o?(0,d.nc)("%{numMinutesAgo} min ago","%{numMinutesAgo} mins ago",{numMinutesAgo:y,smart_count:y}):(0,d.nc)("%{numMinutesAgo} minute ago","%{numMinutesAgo} minutes ago",{numMinutesAgo:y,smart_count:y})}},357569:(e,t,o)=>{o.d(t,{S:()=>_,Z:()=>P});var s=o(804361),n=o(182145),r=o(87363),i=o(652924),a=o(287822),c=o(361475),d=o(455082),l=o(88472),u=o(269703),m=o(979186),h=o(682642),g=o(68850),p=o(541833),v=o(863402),y=o(63749),Z=o(290494),b=o(532401),f=o(674813),w=o(229526);const I=n.ZP`
    ${i.Z.fragments.query}
    ${a.Z.fragments.query}
    ${b.ZP.fragments.activityFeedGroup}
    ${b.ZP.fragments.user}

    fragment BookmarkFeedItemFields on ActivityFeedBookmarkGroup {
        ...ActivityItemHeaderActivityFeedGroupFields
        items {
            business {
                encid
                primaryPhoto {
                    encid
                    photoUrl {
                        cardPhotoUrl: url(size: LARGE)
                    }
                }
                ...BusinessPassportSlimFields
                ...BusinessPassportCardFields
            }
            user {
                ...ActivityItemHeaderUserFields
            }
        }
    }
`,_=e=>{const{items:t}=e;return{bookmarks:t.map((({business:e})=>({businessEncid:e.encid,businessPhotoUrl:e.primaryPhoto?.photoUrl?.cardPhotoUrl,businessPassportSlimProps:(0,c.p)(e),businessPassportCardProps:(0,d.y)(e)}))),userEncid:t[0].user.encid,activityItemHeaderProps:(0,b.wW)(e,t[0].user,{numItems:t.length})}};var k={name:"1im0r96",styles:"overflow-y:scroll"};const C=({bookmarks:e,userEncid:t,activityItemHeaderProps:o})=>{const[n,c]=(0,r.useState)(!1),{logEvent:d}=(0,f.Yv)(),b={feed_item_type:"bookmark",user_id:t},I=e=>{d(f.o8.ACTIVITY_BUSINESS_CLICKED,{...b,business_id:e})},_=1===e.length?e[0]:null;return(0,w.tZ)(Z.Z,{activityItemHeader:o,onHeaderUserClick:()=>{d(f.o8.ACTIVITY_USER_CLICKED,b)},photo:_?{src:_.businessPhotoUrl??v,link:`/biz/${_.businessEncid}`,alt:(0,u.ag)("Photo of %{businessName}",{businessName:_.businessPassportCardProps.name})}:null,showStickyBorder:!0,stickyFooter:e.length>4&&(0,w.tZ)(m.Z,{paddingTop:1.5,paddingBottom:1.5,children:(0,w.tZ)(h.Z,{type:"link",onClick:()=>{c((e=>!e))},children:(0,w.tZ)(g.Text,{color:"inherit",style:p.I.core.body2TextSemibold,children:n?(0,w.tZ)(s.cC,{id:(0,u.ag)("Show less",{}).toString(),message:(0,u.ag)("Show less",{}).toString()}):(0,w.tZ)(s.cC,{id:(0,u.ag)("Show all %{0} bookmarks",{0:e.length}).toString(),message:(0,u.ag)("Show all %{0} bookmarks",{0:e.length}).toString()})})})}),children:_?(0,w.tZ)(y.Z,{href:`/biz/${_.businessEncid}`,onClick:()=>I(_.businessEncid),children:(0,w.tZ)(a.Z,{..._.businessPassportCardProps,showBorder:!1,showCategoryLinks:!1,showPhoto:!1})}):(0,w.tZ)(l.Z,{type:"block",spacing:2,css:k,children:e.slice(0,n?e.length:4).map((({businessEncid:e,businessPassportSlimProps:t})=>(0,w.tZ)(y.Z,{href:`/biz/${e}`,onClick:()=>I(e),children:(0,w.tZ)(i.Z,{...t})},e)))})})};C.fragments={query:I};const P=C},35639:(e,t,o)=>{o.d(t,{Z:()=>s});const s=o(357569).Z},63772:(e,t,o)=>{o.d(t,{I:()=>R,Z:()=>$});var s=o(804361),n=o(182145),r=o(87363),i=o(739536),a=o(269703),c=o(979186),d=o(287822),l=o(455082),u=o(682642),m=o(752720),h=o(625198),g=o.n(h),p=o(68850),v=o(541833),y=o(548388),Z=o(336466),b=o(661635),f=o(416765),w=o(858842),I=o(229526);const _=({mediaDetailProps:e,currentPhotoPosition:t,totalPhotoCount:o,onNext:s,onPrevious:n,onClose:i,locale:c})=>{const[d,l]=(0,r.useState)(!1);return(0,f.W)({onClose:i,onRightKeydown:s,onLeftKeydown:n,suppressKeyEvents:d}),(0,I.tZ)(w.Z,{onClose:i,children:(0,I.tZ)(b.Z,{locale:c,...e,positionInList:(0,a.ag)("%{number} of %{total}",{number:t,total:o}),onNext:s,onPrevious:n,onNestedModalOpen:()=>l(!0),onNestedModalClose:()=>l(!1)})})};var k=o(395203),C=o(63749),P=o(290494),A=o(532401),F=o(90553),T=o(278209);var S={name:"1atqv4y",styles:"border-top:none!important"},U={name:"13cd41x",styles:"border-bottom-left-radius:0px!important;border-bottom-right-radius:0px!important"},x={name:"15fcrsh",styles:"border-radius:0px!important"};const E=({single:e=!1,encid:t,src:o,link:s,alt:n,reactionsFields:r,currentUserOwnsPhotos:a,enableReactionsList:d,onPhotoClick:l,locale:u,isLoggedIn:m,enableGoogleFedCM:h})=>{let g,p;return g=e?"160px":"110px",p=e?{h:a?1.5:0,v:a?1:.5}:{h:a?1.5:.5,v:a?1:.5},(0,I.BX)(c.Z,{children:[(0,I.tZ)(F.default,{src:o,link:s,stretchToFill:!0,onClickHandler:e=>{e.preventDefault(),l()},altText:n,css:[(0,i.css)("height:",g,";",""),e&&x,!e&&U,"",""]}),r&&(0,I.tZ)(c.Z,{paddingTop:p.v,paddingLeft:p.h,paddingRight:p.h,paddingBottom:p.v,bordered:!e,borderRadius:"regular",css:S,children:(0,I.tZ)(y.q,{contentEncid:t,contentType:T.zv.BUSINESS_PHOTO,sourceFlow:T.pf.ACTIVITY_FEED,reactionsFields:r,currentUserOwnsContent:!!d&&a,enableGoogleFedCM:h,userAuthorizationProps:m?void 0:{locale:u}},`reactions-feed-photo-${t}`)})]})};var L=o(674813);const N=n.ZP`
    ${d.Z.fragments.query}
    ${y.q.fragments.query}
    ${Z.Z.fragments.businessPhoto}

    ${A.ZP.fragments.activityFeedGroup}
    ${A.ZP.fragments.user}
    ${A.ZP.fragments.business}

    fragment BusinessPhotoFeedItemFields on ActivityFeedBusinessPhotoGroup {
        ...ActivityItemHeaderActivityFeedGroupFields
        items {
            businessPhoto {
                ...MediaDetailBusinessPhotoFields
                encid
                photoUrl {
                    url(size: LARGE)
                }
                business {
                    ...BusinessPassportCardFields
                    ...ActivityItemHeaderBusinessFields
                    encid
                    alias
                }
                uploadingUser {
                    ...ActivityItemHeaderUserFields
                    encid
                    isLoggedInUser
                }
                availableReactionsContainer(sourceFlow: $reactionsSourceFlow, platform: WWW) {
                    ...ContentReactionsFields
                }
            }
        }
    }
`,B=n.ZP`
    ${Z.Z.fragments.root}
    fragment BusinessPhotoFeedItemRootFields on Query {
        ...MediaDetailRootFields
    }
`,R=(e,t)=>{const{items:o}=e,s=o[0]?.businessPhoto;g()(s,"Should have at least one business photo in activity group");const{business:n,uploadingUser:r}=s;return g()(n,"Business photo should have defined business"),{businessPhotos:o.map((({businessPhoto:e})=>{const{encid:o,photoUrl:s,availableReactionsContainer:i}=e;return g()(o&&s&&s.url,"Business photo should have defined photoUrl"),{encid:o,src:s.url,link:r?`/biz_photos/${n.alias}?userid=${r.encid}`:`/biz_photos/${n.alias}?select=${o}`,reactionsFields:i,mediaDetailProps:(0,b.J)(e,t)}})),businessEncid:n.encid,businessPassportCardProps:(0,l.y)(n),userEncid:r?.encid??null,activityItemHeaderProps:r?(0,A.wW)(e,r,{numItems:o.length}):(0,A.qR)(e,n,{numItems:o.length}),currentUserOwnsPhotos:r?.isLoggedInUser??!1}},H=({businessPhotos:e,businessEncid:t,businessPassportCardProps:o,userEncid:n,activityItemHeaderProps:l,currentUserOwnsPhotos:h,locale:g,enableReactionsList:y=!1,enableGoogleFedCM:Z=!1})=>{const[b,f]=(0,r.useState)(!1),[w,A]=(0,r.useState)(null),{isUserLoggedIn:F}=(0,k.Ii)(),{logEvent:T}=(0,L.Yv)(),S={feed_item_type:"biz_photo",business_id:t,user_id:n},U=e=>{T(L.o8.ACTIVITY_PHOTO_CLICKED,{...S,photo_id:e}),A(e)},x=e.findIndex((({encid:e})=>e===w)),N=x<e.length-1,B=x>0,R=1===e.length?e[0]:null,H=e.reduce(((e,t)=>({...e,[t.encid]:t.mediaDetailProps})),{}),$=w?H[w]:null;return(0,I.BX)(P.Z,{activityItemHeader:l,onHeaderUserClick:()=>{T(L.o8.ACTIVITY_USER_CLICKED,S)},stickyFooter:e.length>2&&(0,I.tZ)(c.Z,{paddingTop:1.5,paddingBottom:1.5,children:(0,I.tZ)(u.Z,{type:"link",onClick:()=>{b||T(L.o8.ACTIVITY_SHOW_ALL_PHOTOS_CLICKED,S),f((e=>!e))},children:(0,I.tZ)(p.Text,{color:"inherit",style:v.I.core.body2TextSemibold,children:b?(0,I.tZ)(s.cC,{id:(0,a.ag)("Show less",{}).toString(),message:(0,a.ag)("Show less",{}).toString()}):(0,I.tZ)(s.cC,{id:(0,a.ag)("Show all %{0} photos",{0:e.length}).toString(),message:(0,a.ag)("Show all %{0} photos",{0:e.length}).toString()})})})}),children:[$&&(0,I.tZ)(_,{mediaDetailProps:$,currentPhotoPosition:x+1,totalPhotoCount:e.length,onNext:N?()=>{A(e[x+1].encid)}:void 0,onPrevious:B?()=>{A(e[x-1].encid)}:void 0,onClose:()=>{A(null)},locale:g}),(0,I.tZ)(c.Z,{marginBottom:1.5,children:(0,I.tZ)(C.Z,{href:`/biz/${t}`,onClick:()=>{T(L.o8.ACTIVITY_BUSINESS_CLICKED,S)},children:(0,I.tZ)(d.Z,{...o,showBorder:!1,showCategoryLinks:!1,showPhoto:!1})})}),R?(0,I.tZ)(c.Z,{children:(0,I.tZ)(E,{single:!0,encid:R.encid,src:R.src,link:R.link,alt:(0,a.ag)("Photo of %{businessName}",{businessName:o.name}),reactionsFields:R.reactionsFields,currentUserOwnsPhotos:h,enableReactionsList:y,onPhotoClick:()=>U(R.encid),isLoggedIn:F,locale:g,enableGoogleFedCM:Z})}):(0,I.tZ)(c.Z,{css:(0,i.css)("display:grid;grid-template-columns:1fr 1fr;gap:",(0,m.r$)(1.5),"px;",""),children:e.slice(0,b?e.length:2).map((e=>(0,I.tZ)(E,{encid:e.encid,src:e.src,link:e.link,alt:(0,a.ag)("Photo of %{businessName}",{businessName:o.name}),reactionsFields:e.reactionsFields,currentUserOwnsPhotos:h,enableReactionsList:y,onPhotoClick:()=>U(e.encid),isLoggedIn:F,locale:g,enableGoogleFedCM:Z},e.encid)))})]})};H.fragments={query:N,root:B};const $=H},875306:(e,t,o)=>{o.d(t,{Z:()=>s});const s=o(63772).Z},826877:(e,t,o)=>{o.d(t,{Z:()=>_,u:()=>w});var s=o(182145),n=(o(87363),o(541833)),r=o(287822),i=o(689101),a=o(455082),c=o(68850),d=o(625198),l=o.n(d),u=o(269703),m=o(863402),h=o(548388),g=o(278209),p=o(63749),v=o(290494),y=o(532401),Z=o(674813),b=o(229526);const f=s.ZP`
    ${r.Z.fragments.query}
    ${r.Z.fragments.location}
    ${y.ZP.fragments.activityFeedGroup}
    ${y.ZP.fragments.user}
    ${h.q.fragments.query}

    fragment CheckInFeedItemFields on ActivityFeedCheckInGroup {
        ...ActivityItemHeaderActivityFeedGroupFields
        items {
            checkIn {
                encid
                business {
                    ...BusinessPassportCardFields
                    encid
                    primaryPhoto {
                        encid
                        photoUrl {
                            cardPhotoUrl: url(size: LARGE)
                        }
                    }
                    location {
                        ...BusinessPassportLocationFields
                    }
                }
                user {
                    ...ActivityItemHeaderUserFields
                    encid
                    isLoggedInUser
                }
                availableReactionsContainer(sourceFlow: $reactionsSourceFlow, platform: WWW) {
                    ...ContentReactionsFields
                }
            }
        }
    }
`,w=e=>{const{items:t}=e,o=t[0]?.checkIn;l()(o,"Should have a single check in in activity group");const{encid:s,user:n,business:r,availableReactionsContainer:c}=o;return l()(r.location,"Business has location"),{checkInEncid:s,businessEncid:r.encid,businessPhotoUrl:r.primaryPhoto?.photoUrl?.cardPhotoUrl,businessLocation:(0,i.wl)(r.location),businessCardProps:(0,a.y)(r),userEncid:n.encid,activityItemHeaderProps:(0,y.wW)(e,n,{numItems:1}),reactionsFields:c,currentUserOwnsCheckIn:n.isLoggedInUser??!1}},I=({checkInEncid:e,businessEncid:t,businessPhotoUrl:o,businessLocation:s,businessCardProps:i,userEncid:a,activityItemHeaderProps:d,reactionsFields:l,currentUserOwnsCheckIn:y,enableReactionsList:f=!1,enableGoogleFedCM:w=!1})=>{const{logEvent:I}=(0,Z.Yv)(),_={feed_item_type:"check_in",business_id:t,user_id:a,check_in_id:e},k=`/biz/${t}`;return(0,b.BX)(v.Z,{activityItemHeader:d,onHeaderUserClick:()=>{I(Z.o8.ACTIVITY_USER_CLICKED,_)},photo:{src:o??m,link:k,alt:(0,u.ag)("Photo of %{businessName}",{businessName:i.name})},stickyFooter:l&&(0,b.tZ)(h.q,{contentEncid:e,contentType:g.zv.CHECK_IN,sourceFlow:g.pf.ACTIVITY_FEED,reactionsFields:l,currentUserOwnsContent:!!f&&y,enableGoogleFedCM:w}),children:[(0,b.tZ)(p.Z,{href:k,onClick:()=>{I(Z.o8.ACTIVITY_BUSINESS_CLICKED,_)},children:(0,b.tZ)(r.Z,{...i,showBorder:!1,showCategoryLinks:!1,showPhoto:!1})}),(0,b.tZ)(c.Text,{size:"small",color:n.J.core.grayscaleBlackLight,children:s})]})};I.fragments={query:f};const _=I},820469:(e,t,o)=>{o.d(t,{Z:()=>s});const s=o(826877).Z},238229:(e,t,o)=>{o.d(t,{Z:()=>F,g:()=>P});var s=o(182145),n=o(87363),r=o(979186),i=o(473838),a=o(68850),c=o(269703),d=o(625198),l=o.n(d),u=o(682642),m=o(739536),h=o(229526);var g={name:"jxp7i0",styles:"word-wrap:break-word;word-break:break-word!important;overflow-wrap:break-word!important;display:-webkit-box;-webkit-box-orient:vertical;overflow:hidden"};const p=({text:e,clampLines:t,showMoreLabel:o,showLessLabel:s="",onToggle:i=null})=>{const c=`expander-link-content-${n.useId()}`,[d,l]=n.useState(!1),[p,v]=n.useState(!1),y=n.useRef(null),Z=n.useCallback((()=>{d||v(Boolean(y.current&&y.current.scrollHeight>y.current.clientHeight))}),[d]);n.useEffect((()=>(Z(),window.addEventListener("resize",Z),()=>{window.removeEventListener("resize",Z)})),[Z]);const b=n.useCallback((e=>{e.preventDefault(),e.currentTarget.blur(),l((e=>{const t=!e;return i&&i(t),t}))}),[i,l]),f=p&&(!d||d&&s);return(0,h.BX)(r.Z,{children:[(0,h.tZ)(r.Z,{aria:{role:"region","aria-live":"polite",id:c},children:(0,h.tZ)(a.Text,{tagRef:y,css:[g,!d&&(0,m.css)("-webkit-line-clamp:",t,";",""),"",""],children:e})}),f&&(0,h.tZ)(u.Z,{onClick:b,aria:{"aria-expanded":d,"aria-controls":c},type:"link",children:(0,h.tZ)(a.Text,{color:"inherit",weight:"semibold",children:d?s:o})})]})};var v=o(541833),y=o(863402),Z=o(548388),b=o(278209),f=o(395203),w=o(290494),I=o(532401),_=o(63749),k=o(674813);const C=s.ZP`
    ${I.ZP.fragments.activityFeedGroup}
    ${I.ZP.fragments.user}
    ${Z.q.fragments.query}

    fragment ReviewFeedItemFields on ActivityFeedReviewGroup {
        ...ActivityItemHeaderActivityFeedGroupFields
        items {
            review {
                encid
                rating
                text {
                    full
                }
                business {
                    encid
                    alias
                    name
                    primaryPhoto {
                        encid
                        photoUrl {
                            cardPhotoUrl: url(size: LARGE)
                        }
                    }
                }
                author {
                    ...ActivityItemHeaderUserFields
                    encid
                    isLoggedInUser
                }
                availableReactionsContainer(sourceFlow: $reactionsSourceFlow, platform: WWW) {
                    ...ContentReactionsFields
                }
            }
        }
    }
`,P=e=>{const{items:t}=e,o=t[0]?.review;l()(o,"Should have a single review in activity group");const{encid:s,rating:n,text:r,author:i,business:a,availableReactionsContainer:c}=o;return l()(a&&r&&r.full,"Review should have a defined fields"),{reviewEncid:s,reviewRating:n,reviewText:r.full,authorEncid:i.encid,businessEncid:a.encid,businessAlias:a.alias,businessName:a.name,businessPhotoUrl:a.primaryPhoto?.photoUrl?.cardPhotoUrl,currentUserOwnsReview:i.isLoggedInUser??!1,reactionsFields:c,activityItemHeaderProps:(0,I.wW)(e,i,{numItems:1})}},A=({reviewEncid:e,reviewRating:t,reviewText:o,authorEncid:s,businessEncid:n,businessAlias:d,businessName:l,businessPhotoUrl:u,currentUserOwnsReview:m,reactionsFields:g,activityItemHeaderProps:I,locale:C,enableGoogleFedCM:P=!1})=>{const{isUserLoggedIn:A}=(0,f.Ii)(),{logEvent:F}=(0,k.Yv)(),T={feed_item_type:"review",business_id:n,user_id:s,review_id:e},S=`/biz/${d}?hrid=${e}`;return(0,h.BX)(w.Z,{activityItemHeader:I,onHeaderUserClick:()=>{F(k.o8.ACTIVITY_USER_CLICKED,T)},photo:{src:u??y,link:S,alt:(0,c.ag)("Photo of %{businessName}",{businessName:l})},stickyFooter:g&&(0,h.tZ)(Z.q,{contentEncid:e,contentType:b.zv.REVIEW,sourceFlow:b.pf.ACTIVITY_FEED,reactionsFields:g,currentUserOwnsContent:m,enableGoogleFedCM:P,userAuthorizationProps:A?void 0:{locale:C}}),showStickyBorder:!m,children:[(0,h.tZ)(_.Z,{href:S,onClick:()=>{F(k.o8.ACTIVITY_BUSINESS_CLICKED,T)},children:(0,h.tZ)(a.Link,{role:"link",href:S,color:"inherit",children:(0,h.tZ)(a.Text,{style:v.I.core.body1DisplayBold,truncated:!0,children:l})})}),(0,h.tZ)(r.Z,{paddingTop:.5,paddingBottom:1,children:(0,h.tZ)(i.Z,{rating:t,size:"small"})}),(0,h.tZ)(r.Z,{children:(0,h.tZ)(p,{showMoreLabel:(0,c.ag)("Read more"),showLessLabel:(0,c.ag)("Show less"),clampLines:2,onToggle:e=>{e&&F(k.o8.ACTIVITY_CONTINUE_READING_CLICKED,T)},text:o})})]})};A.fragments={query:C};const F=A},596137:(e,t,o)=>{o.d(t,{Z:()=>s});const s=o(238229).Z},532401:(e,t,o)=>{o.d(t,{qR:()=>_,wW:()=>I,ZP:()=>A});var s=o(182145),n=o(87363),r=o.n(n),i=o(89923),a=o(618639),c=o(866976),d=o(269703),l=o(451087);var u=o(68850),m=o(541833),h=o(625198),g=o.n(h),p=o(63749),v=o(229526);const y=s.ZP`
    fragment ActivityItemHeaderActivityFeedGroupFields on ActivityFeedGroup {
        __typename
        occurredAt {
            utcDateTime
        }
    }
`,Z=s.ZP`
    fragment ActivityItemHeaderUserFields on User {
        encid
        displayName
        isLoggedInUser
        profilePhoto {
            encid
            photoUrl {
                userSrc: url(size: SQUARE_60)
                userSrcSet2x: url(size: SQUARE_120)
            }
        }
    }
`,b=s.ZP`
    fragment ActivityItemHeaderBusinessFields on Business {
        encid
        name
        alias
        primaryPhoto {
            encid
            photoUrl {
                businessAvatarSrc: url(size: SQUARE_60)
                businessAvatarSrcSet2x: url(size: SQUARE_120)
            }
        }
    }
`,f=({activityType:e,isLoggedInUser:t,displayName:o,numItems:s})=>{if("ActivityFeedBookmarkGroup"===e)return t?(0,d.nc)("You added a bookmark","You added %{smart_count} bookmarks",{smart_count:s}):(0,d.nc)("%{displayName} added a bookmark","%{displayName} added %{smart_count} bookmarks",{smart_count:s,displayName:o});if("ActivityFeedCheckInGroup"===e)return t?(0,d.nc)("You checked in","You checked in %{smart_count} times",{smart_count:s}):(0,d.nc)("%{displayName} checked in","%{displayName} checked in %{smart_count} times",{smart_count:s,displayName:o});if("ActivityFeedBusinessPhotoGroup"===e)return t?(0,d.nc)("You added a photo","You added %{smart_count} photos",{smart_count:s}):(0,d.nc)("%{displayName} added a photo","%{displayName} added %{smart_count} photos",{smart_count:s,displayName:o});if("ActivityFeedReviewGroup"===e)return t?(0,d.nc)("You wrote a review","You wrote %{smart_count} reviews",{smart_count:s}):(0,d.nc)("%{displayName} wrote a review","%{displayName} wrote %{smart_count} reviews",{smart_count:s,displayName:o});if("ActivityFeedProfilePhotoGroup"===e)return t?(0,d.nc)("You added a profile photo","You added %{smart_count} profile photos",{smart_count:s}):(0,d.nc)("%{displayName} added a profile photo","%{displayName} added %{smart_count} profile photos",{smart_count:s,displayName:o});if("ActivityFeedFriendRequestAcceptedGroup"===e)return t?(0,d.nc)("You have a new friend","You have %{smart_count} new friends",{smart_count:s}):(0,d.nc)("%{displayName} has a new friend","%{displayName} has %{smart_count} new friends",{smart_count:s,displayName:o});throw new Error(`Unsupported activity feed type: ${e}`)},w=({activityType:e,name:t,numItems:o})=>{if("ActivityFeedBusinessPhotoGroup"===e)return(0,d.nc)("%{businessName} added a photo","%{businessName} added %{smart_count} photos",{smart_count:o,businessName:t});throw new Error(`Unsupported activity feed type: ${e}`)},I=(e,t,{numItems:o})=>{const{occurredAt:s,__typename:n}=e,{encid:r,displayName:i,isLoggedInUser:a,profilePhoto:c}=t;return g()(s&&s.utcDateTime,"Feed item should have defined time"),{occurredAt:s.utcDateTime,activityText:f({activityType:n,isLoggedInUser:a,displayName:i,numItems:o}),passportUrl:`/user_details?userid=${r}`,avatarName:i,avatarSrc:c?.photoUrl?.userSrc??void 0,avatarSrc2x:c?.photoUrl?.userSrcSet2x??void 0}},_=(e,t,{numItems:o})=>{const{occurredAt:s,__typename:n}=e,{name:r,alias:i,primaryPhoto:a}=t;return g()(s&&s.utcDateTime,"Feed item should have defined time"),{occurredAt:s.utcDateTime,activityText:w({activityType:n,name:r,numItems:o}),passportUrl:`/biz/${i}`,avatarName:r,avatarSrc:a?.photoUrl?.businessAvatarSrc??void 0,avatarSrc2x:a?.photoUrl?.businessAvatarSrcSet2x??void 0}};var k={name:"g65o95",styles:"text-decoration:none"},C={name:"g65o95",styles:"text-decoration:none"};const P=({activityText:e,occurredAt:t,passportUrl:o,avatarName:s,avatarSrc:n,avatarSrc2x:h,onUserClick:g})=>{const y=((e,t)=>{const[o,s]=r().useState("");return r().useEffect((()=>{s((0,l.Z)(e,t))}),[e,t]),o})(t,l.N.LONG);return(0,v.tZ)(p.Z,{href:o,onClick:g,children:(0,v.BX)(i.Z,{gutter:1,children:[(0,v.tZ)(a.Z,{children:(0,v.tZ)("a",{href:o,children:(0,v.tZ)(c.Z,{src:n,srcSet:n&&h?`${n} 1x, ${h} 2x`:void 0,size:"medium",altText:(0,d.ag)("Photo of %{user}",{user:s})})})}),(0,v.BX)(a.Z,{grow:1,children:[(0,v.tZ)(u.Text,{css:C,style:m.I.core.body2TextSemibold,children:e}),(0,v.tZ)(u.Text,{css:k,color:m.J.core.grayscaleBlackLight,style:m.I.core.body3TextRegular,children:y})]})]})})};P.fragments={activityFeedGroup:y,user:Z,business:b};const A=P},290494:(e,t,o)=>{o.d(t,{Z:()=>u});o(87363);var s=o(89923),n=o(618639),r=o(979186),i=o(90553),a=o(532401),c=o(229526);var d={name:"2crlqk",styles:"height:150px;width:100%;border-radius:0px!important"},l={name:"1jyfj8l",styles:"min-height:400px;max-height:560px;box-sizing:border-box"};const u=({activityItemHeader:e,photo:t,children:o,showStickyBorder:u=!1,stickyFooter:m,onHeaderUserClick:h})=>(0,c.BX)(s.Z,{direction:"column",bordered:!0,borderRadius:"regular",css:l,children:[(0,c.BX)(n.Z,{paddingTop:2,paddingLeft:2,paddingRight:2,children:[(0,c.tZ)(a.ZP,{...e,onUserClick:h}),(0,c.tZ)(r.Z,{paddingTop:2,borderBottom:!0})]}),t&&(0,c.tZ)(n.Z,{children:(0,c.tZ)(i.default,{css:d,src:t.src,link:t.link,altText:t.alt,stretchToFill:!0})}),(0,c.tZ)(n.Z,{grow:1,paddingTop:2,paddingLeft:2,paddingRight:2,paddingBottom:m&&!u?0:2,overflow:"scrolly",children:o}),m&&(0,c.tZ)(n.Z,{paddingLeft:2,paddingRight:2,children:(0,c.tZ)(r.Z,{paddingTop:1,paddingBottom:1,borderTop:u,children:m})})]})},63749:(e,t,o)=>{o.d(t,{Z:()=>r});o(87363);var s=o(979186),n=o(229526);const r=({children:e,href:t,onClick:o})=>(0,n.tZ)(s.Z,{onClick:e=>{e.preventDefault(),e.target.closest("a,img")&&(o(),window.location.assign(t))},children:e})},336393:(e,t,o)=>{o.d(t,{Z:()=>d});o(87363);var s=o(541833),n=o(979186),r=o(269703),i=o(68850),a=o(671310),c=o(229526);const d=({bizSiteUrl:e="",textAlign:t="right",iconSize:o="regular",addPlurality:d=!1,showAdTooltip:l=!0,textSize:u=null,hovercardText:m="",handleAdTooltipHover:h})=>(0,c.BX)(n.Z,{textAlign:t,children:[(0,c.tZ)(n.Z,{display:"inline",marginRight:l?.5:0,children:(0,c.tZ)(i.Text,{inline:!0,weight:"semibold",color:s.J.core.grayscaleBlackLight,size:u,children:(0,r.ag)("Sponsored")})}),l&&(0,c.tZ)(a.Z,{bizSiteUrl:e,addPlurality:d,iconSize:o,iconColor:"black-light",hovercardText:m,handleAdTooltipHover:h})]})},84686:(e,t,o)=>{o.d(t,{Z:()=>s});const s=o(336393).Z},260888:(e,t,o)=>{o.d(t,{f:()=>s});o(87363),o(3884);const s="ABP"},933998:(e,t,o)=>{o.d(t,{JT:()=>r,VM:()=>n});var s=o(269703);function n(e,t){return e?`<span itemprop="reviewCount">${t}</span>`:`${t}`}function r(e,t){return e?(0,s.nc)('<span itemprop="reviewCount">%{smart_count}</span> recommended review','<span itemprop="reviewCount">%{smart_count}</span> recommended reviews',{smart_count:t}):(0,s.nc)("%{smart_count} recommended review","%{smart_count} recommended reviews",{smart_count:t})}},336466:(e,t,o)=>{o.d(t,{Z:()=>s});const s=o(661635).Z},858842:(e,t,o)=>{o.d(t,{Z:()=>Z});var s=o(87363),n=o(739536),r=o(752720),i=o(833050),a=o(504433),c=o(269703),d=o(979186),l=o(377418),u=o.n(l),m=o(445316),h=o(541833),g=o(682642),p=o(371732),v=o(229526);var y={name:"va9a6",styles:"html{overflow:hidden;body{overflow:hidden;overflow-y:scroll;}}"};const Z=({children:e,onClose:t})=>{const o=s.useCallback((e=>{e.target===e.currentTarget&&t()}),[t]);return(0,v.BX)(u(),{focusTrapOptions:{escapeDeactivates:!1},css:(0,n.css)("position:fixed;top:0;right:0;bottom:0;left:0;display:flex;flex-direction:column;background:rgba(0, 0, 0, 0.75);padding-top:",(0,r.r$)(p.q3),"px;padding-bottom:",(0,r.r$)(p.q3),"px;padding-left:",(0,r.r$)(p.dg),"px;padding-right:",(0,r.r$)(p.dg),"px;z-index:",(0,i.Z)(a.dX),";",""),onClick:o,"data-testid":"backdrop",children:[(0,v.tZ)(n.Global,{styles:y}),(0,v.tZ)(d.Z,{css:(0,n.css)("flex-grow:0;margin-left:auto;padding-right:",(0,r.r$)(p.ZT),"px;padding-bottom:",(0,r.r$)(p.ZT),"px;",""),children:(0,v.tZ)(g.Z,{onClick:t,icon:m.Z,iconDirection:"right",text:(0,c.ag)("Close"),type:"link",css:(0,n.css)("color:",h.J.core.grayscaleWhite.get(),";&:hover{color:",h.J.core.grayscaleWhite.get(),";}",""),"data-testid":"close-button"})}),(0,v.tZ)(d.Z,{css:(0,n.css)("width:100%;background-color:white;border-radius:",(0,r.r$)(p.ZT),"px;overflow:auto;flex-grow:1;display:flex;flex-direction:column;position:relative;",""),children:e})]})}},371732:(e,t,o)=>{o.d(t,{Kp:()=>c,ZT:()=>r,dg:()=>s,q3:()=>n,qd:()=>a,tI:()=>i,ti:()=>d});const s=3,n=3,r=1,i=4,a=4,c=1.5,d=4}}]);
//# sourceMappingURL=https://js-sourcemaps.yelpcorp.com/assets/public/module_yelp-frontend_shared-5f5db1b2cc6d135e0dc11e08ca8c8540d776a3b3.yji-aa644dbae8be60db1e26.js.map