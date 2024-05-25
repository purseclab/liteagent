(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[37],{14510:function(e,t,n){(window.__NEXT_P=window.__NEXT_P||[]).push(["/[locale]/[[...slug]]",function(){return n(30834)}])},19025:function(e,t,n){"use strict";n.d(t,{w:function(){return Z}});var i=n(85893),o=n(67294),a=n(11163),r=n(14812),s=n(75198),l=n.n(s),d=n(964),c=n(27105),g=n(93275),m=n(86271),p=n(23015),u=n(19215),h=n(77760),f=n(80569),x=n(49533),b=n(30758),C=n(41017);let y=d.ZP.div.withConfig({componentId:"sc-cfe71e9f-0"})(["a,button{font-size:0.78rem;}"]),v=(0,d.ZP)(C.zx).withConfig({componentId:"sc-cfe71e9f-1"})(["height:2.5rem;width:100%;max-width:none;",""],g.Dp.md`
    width: auto;
    display: inline-flex;
  `),j=(0,d.ZP)(C.zx).withConfig({componentId:"sc-cfe71e9f-2"})(["margin-top:",";height:2.5rem;width:100%;max-width:none;",""],c.W0.spacing3,g.Dp.md`
    display: inline-flex;
    margin: 0 0 0 ${c.W0.spacing4};
    width: auto;
  `),w=e=>{let{applyText:t,applyPath:n,clearText:o,clearPath:a,onClear:s,onApply:l}=e,{t:d}=(0,r.$G)(),c=t??d("Apply"),g=o??d("Clear");return(0,i.jsxs)(y,{children:[(0,i.jsx)(v,{"data-testid":"apply",href:n,onClick:l,state:{preserveScrollPosition:!0},role:"button",children:c}),g&&s&&(0,i.jsx)(j,{"data-testid":"clear",buttonType:C.qh.SECONDARY,onClick:s,href:a,state:{preserveScrollPosition:!0},role:"button",children:g})]})},P=d.ZP.div.withConfig({componentId:"sc-8e002a42-0"})(["display:block;position:relative;margin-bottom:",";",""],c.W0.spacing3,g.Dp.md`
    flex-grow: 1;
    box-sizing: content-box;
    margin: 0 ${c.W0.spacing4} 0 0;
  `),k=d.ZP.select.withConfig({componentId:"sc-8e002a42-1"})(["width:100%;border-radius:0;border:1px solid ",";padding:0 "," 0 ",";font:inherit;color:",";height:100%;appearance:none;background-color:",";"],c.O9.nocturn,c.W0.spacing8,c.W0.spacing2,c.O9.nocturn,c.O9.white),$=(0,d.ZP)(x.JO).withConfig({componentId:"sc-8e002a42-2"})(["position:absolute;top:50%;transform:translateY(-50%);right:",";pointer-events:none;"],c.W0.spacing2),I=e=>{let{filter:t,value:n,onChange:o}=e;return(0,i.jsxs)(P,{children:[(0,i.jsx)(k,{name:t.name,value:n,onChange:o,"aria-label":t.name,children:t.optionsWithTranslatedLabels?t.optionsWithTranslatedLabels.map(e=>(0,i.jsx)("option",{value:e.value,children:e.label},e.value)):t.options.map(e=>(0,i.jsx)("option",{value:e,children:e},e))}),(0,i.jsx)($,{icon:x.Qy.angleDown,fill:c.O9.lake,decorative:!0})]})};var S=n(20416),T=n(59910);let W=d.ZP.div.withConfig({componentId:"sc-17dea731-0"})([""]),B=d.ZP.div.withConfig({componentId:"sc-17dea731-1"})(["",";"],e=>(0,d.iv)(["background-color:",";"],c.O9[e.colorTheme.backgroundColor])),E=d.ZP.button.withConfig({componentId:"sc-17dea731-2"})(["padding:",";width:100%;background-color:transparent;background-repeat:no-repeat;border:none;cursor:pointer;overflow:hidden;text-align:left;font:inherit;"," ",""],c.W0.spacing4,e=>(0,h._T)(e.colorTheme)&&(0,d.iv)(["color:",";"],c.O9.white),g.Dp.md`
    display:none;
  `),A=(0,d.ZP)(x.JO).withConfig({componentId:"sc-17dea731-3"})(["position:absolute;top:",";right:",";pointer-events:none;"],c.W0.spacing5,c.W0.spacing4),L=(0,d.ZP)(u.Ej).withConfig({componentId:"sc-17dea731-4"})(["padding:",";",";"," ",""],c.W0.spacing3,c.W0.spacing8,e=>e.hideOnMobile&&g.to.md`
      display: none;
    `,g.to.md`
    padding: ${c.W0.spacing6} ${c.W0.spacing4};
    width: 100%;
    max-width: none;
  `),H=(0,d.ZP)(l()).withConfig({componentId:"sc-17dea731-5"})(["",""],e=>!e.disabled&&`div{
      z-index: 5000;
    }
    .sticky {
      left: 0;
      right: 0;
      width: auto !important;
      box-shadow: 0 5px 18px 3px rgb(0 0 0 / 10%)
    }`),O=d.ZP.div.withConfig({componentId:"sc-17dea731-6"})(["display:block;",""],g.Dp.md`
    display: flex;
  `),R=d.ZP.div.withConfig({componentId:"sc-17dea731-7"})(["display:block;",""],g.Dp.md`
    display: flex;
    flex: 1;
  `),Z=e=>{let{filters:t,buttons:n,disabled:s=!1}=e,{locale:l,localizedSlugs:d}=(0,o.useContext)(S.z1),g=(0,h.gh)("backgroundTertiary"),C=(0,o.useRef)(null),[y,v]=(0,o.useState)(0),[j,P]=(0,o.useState)(!1),[k,$]=(0,o.useState)(s),[Z,F]=(0,o.useState)(!1),[D,M]=(0,o.useState)({}),N=(0,a.useRouter)(),G=(0,T.XW)(l,d[l]),U=N.asPath.split(G)[1],q=(0,o.useMemo)(()=>t.map(e=>e.name),[t]),z=(0,o.useRef)(q.map(e=>N.query[e])),{t:_}=(0,r.$G)(),V=_("filter updated");(0,o.useEffect)(()=>{let e=q.map(e=>N.query[e]);e.every((e,t)=>e===z.current[t])||(0,m.E)(V),z.current=e},[N.query,q,V]),(0,o.useEffect)(()=>{var e;v((null===(e=document.querySelector(`#${f.WZ}`))||void 0===e?void 0:e.getBoundingClientRect().bottom)||0)},[]),(0,o.useEffect)(()=>{$(s)},[s]);let Y=t.reduce((e,t)=>({...e,[t.name]:t.options[0]}),{}),Q=q.reduce((e,t)=>{let n=(0,p.Ph)(U,t);return{...e,[t]:n}},{}),J=(0,i.jsx)(w,{...n,onClear:()=>{M(Y),F(!1)},onApply:()=>F(!1),applyPath:(()=>{let e=(0,p.vl)(U),t=(0,p.Vb)(e,D);return t=(0,p.Gw)(t,[b.y]),(0,p.e4)(G,t)})(),clearPath:G}),X=(0,i.jsxs)(O,{children:[(0,i.jsx)(R,{children:t.map(e=>{let t=Y[e.name];return D.hasOwnProperty(e.name)?t=D[e.name]:Q.hasOwnProperty(e.name)&&(t=Q[e.name]),(0,i.jsx)(I,{filter:e,value:t,onChange:t=>{M({...D,[e.name]:t.target.value})}},e.name)})}),j?(0,i.jsx)(h.HW.Provider,{value:g,children:J}):J]});return(0,i.jsx)(H,{topOffset:-y,stickyStyle:{top:y},onFixedToggle:e=>P(e),disabled:k,children:j?(0,i.jsxs)(B,{ref:C,colorTheme:g,children:[(0,i.jsxs)(E,{colorTheme:g,onClick:()=>{F(!Z)},children:[_("Filter"),(0,i.jsx)(A,{icon:Z?x.Qy.angleUp:x.Qy.angleDown,fill:c.O9.white})]}),(0,i.jsx)(L,{hideOnMobile:!Z,children:X})]}):(0,i.jsx)(u.Ej,{children:(0,i.jsx)(W,{ref:C,children:X})})})}},41603:function(e,t,n){"use strict";n.d(t,{w:function(){return i.w}});var i=n(19025)},30758:function(e,t,n){"use strict";n.d(t,{t:function(){return w},y:function(){return j}});var i=n(85893),o=n(67294),a=n(11163),r=n(14812),s=n(964),l=n(27105),d=n(93275),c=n(23015),g=n(19215),m=n(76433),p=n(49533);let u=s.ZP.div.withConfig({componentId:"sc-c69c7285-0"})(["position:relative;overflow-y:hidden;height:2rem;max-width:100%;color:",";text-align:center;"],l.O9.nocturn),h=s.ZP.div.withConfig({componentId:"sc-c69c7285-1"})(["position:relative;display:inline-block;overflow:auto;white-space:nowrap;height:3rem;max-width:250px;",""],d.Dp.sm`
    display: inline;
  `),f=(0,s.ZP)(g.rU).withConfig({componentId:"sc-c69c7285-2"})(["display:inline-block;vertical-align:top;color:",";"],l.O9.nocturn),x=s.ZP.span.withConfig({componentId:"sc-c69c7285-3"})(["color:",";"],l.O9.nocturn50),b=s.ZP.div.withConfig({componentId:"sc-c69c7285-4"})(["display:inline-block;padding:0.25rem 0.4rem;min-width:40px;background-color:",";border-top:1px solid ",";border-bottom:1px solid ",";font-weight:700;text-align:center;line-height:1.25rem;transition:",";"," "," "," "," "," "," "," &:hover{background-color:",";}"],l.O9.white,l.O9.nocturn50,l.O9.nocturn50,l.oQ.defaultTransitionDuration,e=>void 0!==e.distanceFromCurrent&&e.distanceFromCurrent<0&&`
      border-left: 1px solid ${l.O9.nocturn50};
    `,e=>void 0!==e.distanceFromCurrent&&e.distanceFromCurrent>0&&`
      border-right: 1px solid ${l.O9.nocturn50};
    `,e=>0===e.distanceFromCurrent&&`
      border: 1px solid ${l.O9.nocturn};
      cursor: default;
    `,e=>e.first&&`
      border-radius: 4px 0 0 4px;
    `,e=>e.last&&`
      border-radius: 0 4px 4px 0;
    `,e=>e.ellipses&&`
      cursor: default;
    `,e=>!e.ellipses&&0!==e.distanceFromCurrent&&`
      text-decoration: underline;

      &:hover {
        border: 1px solid ${l.O9.lake};
        color: ${l.O9.lake};
      }
    `,l.O9.nocturn15),C=(0,s.ZP)(b).withConfig({componentId:"sc-c69c7285-5"})(["border-left:1px solid ",";border-right:1px solid ",";",""],l.O9.nocturn50,l.O9.nocturn50,d.Dp.sm`
    border-right: none;
  `),y=(0,s.ZP)(b).withConfig({componentId:"sc-c69c7285-6"})(["border-right:1px solid ",";border-left:1px solid ",";",""],l.O9.nocturn50,l.O9.nocturn50,d.Dp.sm`
    border-left: none;
  `),v=(0,s.ZP)(p.JO).withConfig({componentId:"sc-c69c7285-7"})(["padding-top:0.25rem;"]),j="page",w=e=>{let{numPages:t}=e,[n,s]=(0,o.useState)(0),d=(0,a.useRouter)(),g=d.asPath.split("?")[0],w=d.asPath.split("?")[1],P=(0,c.vl)(w||""),{t:k}=(0,r.$G)(),$=(0,c.e4)(g,(0,c.Vb)(P,{[j]:(n-1).toString()})),I=(0,c.e4)(g,(0,c.Vb)(P,{[j]:(n+1).toString()}));(0,o.useEffect)(()=>{s((0,c.RP)(d.query.page))},[d.query]);let S=e=>{let o=e===n,a=(0,c.e4)(g,(0,c.Vb)(P,{[j]:e.toString()})),r=o?k("page {{pageNumber}}",{pageNumber:e}):k("go to page {{pageNumber}}",{pageNumber:e});return(0,i.jsx)(f,{to:a,...o&&{"aria-current":"page"},tabIndex:0,"aria-label":r,children:(0,i.jsxs)(b,{first:1===e&&o,last:e===t&&o,distanceFromCurrent:e-n,children:[(0,i.jsx)("span",{"aria-hidden":!0,children:e}),(0,i.jsx)(m.T,{children:r})]})},e)},T=e=>(0,i.jsx)(x,{children:(0,i.jsx)(b,{distanceFromCurrent:e,ellipses:!0,children:"..."})},`ellipses${e}`),W=[...Array(t).keys()].map(e=>e+1),B=W.map(e=>S(e));if(t>10){let e=n-3,i=n+2;B=n>=1&&n<=5?[...W.slice(0,i).map(e=>S(e)),T(3),S(t)]:n>t-5?[S(1),T(-3),...W.slice(e,t).map(e=>S(e))]:[S(1),T(-3),...W.slice(e,i).map(e=>S(e)),T(3),S(t)]}return t>1?(0,i.jsxs)(u,{"data-testid":"pagination",children:[n>1&&(0,i.jsx)(f,{to:$,"aria-label":k("previous page"),children:(0,i.jsx)(C,{first:!0,children:(0,i.jsx)(v,{icon:p.Qy.angleLeft,fill:l.O9.lake})})}),(0,i.jsx)(h,{children:B}),n<t&&(0,i.jsx)(f,{to:I,"aria-label":k("next page"),children:(0,i.jsx)(y,{last:!0,children:(0,i.jsx)(v,{icon:p.Qy.angleRight,fill:l.O9.lake})})})]}):null}},81010:function(e,t,n){"use strict";n.d(t,{t:function(){return i.t}});var i=n(30758)},36959:function(e,t,n){"use strict";n.r(t),n.d(t,{default:function(){return $}});var i=n(85893),o=n(67294),a=n(11163),r=n(14812),s=n(964),l=n(88903),d=n(81010),c=n(91920),g=n(77760),m=n(27105),p=n(55489),u=n(7304),h=n(93275),f=n(60611),x=n(65872),b=n(23015);let C=s.ZP.div.withConfig({componentId:"sc-bbbf080f-0"})(["display:flex;flex-direction:column;max-width:45rem;"]),y=s.ZP.div.withConfig({componentId:"sc-bbbf080f-1"})(["margin:"," 0 "," 0;text-transform:uppercase;font-weight:700;color:",";"],m.W0.spacing1,m.W0.spacing1,m.O9.spruce),v=s.ZP.h2.withConfig({componentId:"sc-bbbf080f-2"})(["margin:"," 0 "," 0;"],m.W0.spacing1,m.W0.spacing1),j=s.ZP.div.withConfig({componentId:"sc-bbbf080f-3"})(["color:",";padding:7px;margin-top:",";border-radius:5px;display:flex;align-items:center;text-transform:capitalize;width:fit-content;"," ",""],m.O9.nocturn,m.W0.spacing10,h.Dp.md`
    margin-top: ${m.W0.spacing4};
    margin-bottom: ${m.W0.spacing2};
  `,e=>{let{category:t}=e;switch(t){case"Improved":return`background-color: ${m.O9.cedar};`;case"New":return`background-color: ${m.O9.mint};`;default:return`
        background-color: ${m.O9.lake};
        color: ${m.O9.white};
      `}}),w=(0,s.ZP)(c.$).withConfig({componentId:"sc-bbbf080f-4"})(["display:grid;place-items:center;"]),P=s.ZP.div.withConfig({componentId:"sc-bbbf080f-5"})(["margin-top:",";font-size:1.8rem;font-weight:700;"],m.W0.spacing12),k=s.ZP.div.withConfig({componentId:"sc-bbbf080f-6"})(["text-wrap:pretty;"]);function $(e){let{pageContext:t}=e,{t:n}=(0,r.$G)(),{changelogs:s,totalChangelogs:m,locale:h,preview:$}=t,I=[],S="",[T,W]=(0,o.useState)(s),B=Math.ceil(m/f.I),E=(0,o.useRef)(null),A=(0,a.useRouter)(),L=(0,b.RP)(A.query.page),{getChangelogCategoryText:H}=function(){let{t:e}=(0,r.$G)(),t={New:e("New"),Improved:e("Improved"),Fixed:e("Fixed")};return{getChangelogCategoryText:e=>e in t?t[e]:e}}(),{getApplicationCategoryText:O}=function(){let{t:e}=(0,r.$G)(),t={"Hootsuite Mobile App":e("Hootsuite Mobile App"),"Hootsuite Dashboard":e("Hootsuite Dashboard"),"Hootsuite Insights":e("Hootsuite Insights"),"Hootsuite Amplify":e("Hootsuite Amplify"),"Hootsuite App Directory":e("Hootsuite App Directory"),"AdEspresso by Hootsuite":e("AdEspresso by Hootsuite"),"Hootsuite Academy":e("Hootsuite Academy"),"Hootsuite Social Ads":e("Hootsuite Social Ads"),"Hootsuite Advanced Analytics":e("Hootsuite Advanced Analytics")};return{getApplicationCategoryText:e=>e in t?t[e]:e}}();return(0,o.useEffect)(()=>{(async e=>{let{changelogs:t}=await (0,x.R)({locale:h,preview:$},e-1);W(t)})(L)},[L,h,$]),(0,u.qQ)(E,L>1),T.forEach(e=>{let t=e.date,n=null;if(t!==S){if(e.date){let t=new Date(e.date);n=(0,i.jsx)(P,{children:t.toLocaleDateString("en-US",{year:"numeric",month:"long",day:"numeric"})})}S=e.date}I.push((0,i.jsxs)("div",{children:[n,(0,i.jsxs)(C,{children:[(0,i.jsx)(j,{category:e.changelogcategory,children:H(e.changelogcategory)}),(0,i.jsxs)(k,{children:[(0,i.jsx)(y,{children:O(e.applicationcategory)}),(0,i.jsx)(v,{children:e.name}),(0,i.jsx)(p.H,{content:e.body})]})]})]},`${e.name}-${e.date}`))}),(0,i.jsxs)("div",{children:[(0,i.jsx)(c.$,{colorTheme:(0,g.gh)("backgroundSecondary"),children:(0,i.jsx)(l.VM,{alignment:l.v2.CENTER,headingText:n("Product Updates"),bodyRichText:n("New features, fixes, and other improvements to help you get the most out of Hootsuite"),backgroundColor:"backgroundSecondary"})}),(0,i.jsx)("div",{ref:E,children:(0,i.jsx)(w,{colorTheme:(0,g.gh)("white"),children:I})}),(0,i.jsx)(w,{colorTheme:(0,g.gh)("white"),padding:"bottom",children:(0,i.jsx)(d.t,{numPages:B})})]})}},60611:function(e,t,n){"use strict";n.d(t,{I:function(){return i}});let i=50},65872:function(e,t,n){"use strict";n.d(t,{R:function(){return d}});var i=n(83481),o=n(60611),a=n(16557),r=n(80290);let s=i.P`
  ${a.i}
  ${r.P}
  fragment Changelog on Changelog {
    name
    date
    changelogcategory
    applicationcategory
    body {
      json
      links {
        entries {
          block {
            ...ComponentEmbed
            ...ImageAsset
          }
        }
      }
    }
  }
`,l=i.P`
  ${s}

  query ChangelogIndex(
    $limit: Int
    $skip: Int
    $locale: String
    $preview: Boolean
  ) {
    changelogCollection(
      limit: $limit
      skip: $skip
      order: date_DESC
      locale: $locale
      preview: $preview
    ) {
      total
      items {
        ...Changelog
      }
    }
  }
`,d=async(e,t)=>{var n,a;let{locale:r,preview:s}=e,{data:d}=await (0,i.I)({query:l,variables:{locale:r,preview:s,...void 0!==t&&{limit:o.I,skip:t*o.I}}});return{changelogs:(null==d?void 0:null===(n=d.changelogCollection)||void 0===n?void 0:n.items.reduce((e,t)=>((null==t?void 0:t.__typename)==="Changelog"&&e.push({name:t.name||"",date:t.date||"",applicationcategory:t.applicationcategory||"",changelogcategory:t.changelogcategory||"",body:t.body}),e),[]))||[],total:(null==d?void 0:null===(a=d.changelogCollection)||void 0===a?void 0:a.total)||0}}},71710:function(e,t,n){"use strict";n.r(t),n.d(t,{default:function(){return M}});var i=n(85893),o=n(67294),a=n(11163),r=n(14812),s=n(964),l=n(41603),d=n(68111),c=n(88903),g=n(27105),m=n(93275);let p=s.ZP.ul.withConfig({componentId:"sc-1df9e84d-0"})(["margin:0;padding:0;"," ",""],e=>{let{tabAlignment:t}=e;return"left"===t&&`
      display: inline-flex;
    `},m.Dp.md`
      display: flex;
    `),u=s.ZP.li.withConfig({componentId:"sc-1df9e84d-1"})([""," display:inline-block;text-align:center;flex:1;position:relative;background-color:",";margin-right:5px;&:last-of-type{margin-right:0;}"],m.to.md`
    width: 100%;
  `,g.O9.white),h=s.ZP.button.withConfig({componentId:"sc-1df9e84d-2"})(["display:flex;height:100%;width:100%;border:none;font-size:1rem;line-height:1.6;font-family:inherit;padding:",";justify-content:center;font-weight:700;",""],g.W0.spacing3,e=>{let{active:t}=e;return(0,s.iv)(["text-decoration:",";text-underline-offset:",";color:",";background-color:",";&:hover:not(:active),&:hover:not(:focus){background:",";cursor:",";}&:active,&:focus{background:",";}"],t&&`underline ${g.O9.jade} solid 2px`,t&&"5px",t?g.O9.nocturn:g.O9.lake,t?g.O9.white:g.O9.jade30,t?g.O9.white:g.O9.mint,t?"default":"pointer",g.O9.white)}),f=e=>{let{tabLabels:t=[],activeTabIndex:n=0,onChange:o,tabAlignment:a="full",...r}=e;return(0,i.jsx)(p,{role:"tablist",tabAlignment:a,...r,children:t.map((e,t)=>(0,i.jsx)(u,{role:"presentation",children:(0,i.jsx)(h,{role:"tab","data-ga-track-id":e.gaTrackingId,onClick:()=>o(t),active:n===t,"aria-selected":n===t,"aria-controls":e.controls,id:e.id,children:e.label})},t))})},x=e=>{let{id:t,children:n,value:o,index:a,labelledby:r,...s}=e;return(0,i.jsx)("div",{id:t,role:"tabpanel",hidden:o!==a,"aria-labelledby":r,...s,children:o===a&&(0,i.jsx)("div",{children:n})})};var b=n(77760),C=n(91920);let y=s.ZP.div.withConfig({componentId:"sc-115e97e2-0"})([""]),v=e=>{let{tabs:t,onChangeCallback:n,tabAlignment:a="full",...r}=e,[s,l]=(0,o.useState)(0),d=(0,o.useId)(),c=(0,o.useId)();return(0,i.jsxs)(y,{children:[(0,i.jsx)(C.$,{colorTheme:r.headerTheme||(0,b.gh)("backgroundSecondary"),padding:"none",children:(0,i.jsx)(f,{tabLabels:t.map((e,t)=>({label:e.label,gaTrackingId:e.gaTrackingId,id:`${d}-${t}`,controls:`${c}-${t}`})),activeTabIndex:s,onChange:e=>{l(e),n&&n()},tabAlignment:a})}),(0,i.jsx)(C.$,{colorTheme:r.bodyTheme||(0,b.gh)("offsetSecondary"),padding:"bottom",children:t.map((e,t)=>(0,i.jsx)(x,{value:s,index:t,id:`${c}-${t}`,labelledby:`${d}-${t}`,children:e.content},t))})]})};var j=n(76433),w=n(41017),P=n(19215);let k=s.ZP.div.withConfig({componentId:"sc-c7ede60c-0"})(["width:100%;background-color:",";color:",";&:hover h4{color:",";}",""],g.O9.white,g.O9.nocturn,g.O9.lake,m.Dp.md`
    display: flex;
  `),$=s.ZP.div.withConfig({componentId:"sc-c7ede60c-1"})(["display:flex;align-items:center;justify-content:center;border:1px solid ",";padding:",";width:auto;flex-shrink:0;font-size:1.5rem;font-weight:",";",""],g.O9.nocturn,g.W0.spacing3,g.cp.fontWeight.bold,m.Dp.md`
    width: 150px;
    justify-content: start;
  `),I=s.ZP.div.withConfig({componentId:"sc-c7ede60c-2"})(["border:1px solid ",";display:flex;flex-direction:column;flex-grow:1;align-items:flex-start;padding:"," ",";",""],g.O9.nocturn,g.W0.spacing6,g.W0.spacing6,m.Dp.md`
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
    padding: ${g.W0.spacing9} ${g.W0.spacing8};
  `),S=(0,s.ZP)(d.H4).attrs({forwardedAs:"p"}).withConfig({componentId:"sc-c7ede60c-3"})([""]),T=(0,s.ZP)(P.rU).withConfig({componentId:"sc-c7ede60c-4"})(["display:flex;text-decoration:none;flex-direction:column;justify-content:flex-start;& ","{margin:0 0 ",";}",""],S,g.W0.spacing1,m.Dp.md`
    padding-right: ${g.W0.spacing5};
  `),W=s.ZP.div.withConfig({componentId:"sc-c7ede60c-5"})(["display:flex;justify-content:center;padding-top:",";flex-shrink:0;",""],g.W0.spacing5,m.Dp.md`
    padding-top: 0;
  `),B=s.ZP.div.withConfig({componentId:"sc-c7ede60c-6"})(["font-size:1.25rem;"]),E=s.ZP.div.withConfig({componentId:"sc-c7ede60c-7"})(["font-size:1rem;"]),A=s.ZP.div.withConfig({componentId:"sc-c7ede60c-8"})(["padding-top:",";font-size:1rem;"],g.W0.spacing1);var L=e=>{let{slug:t,title:n,type:o,location:a,startDate:s,endDate:l,subtitle:d,description:c,mapsLocation:g,externalEventLink:m,isWebinar:p=!1,locale:u}=e,{t:h}=(0,r.$G)(),f=m||t,x=m?"_blank":"",b=e=>Intl.DateTimeFormat(u,{month:"short",day:"numeric"}).format(new Date(e)),C=l&&!((e,t)=>{let n=new Date(e),i=new Date(t);return n.getDay()===i.getDay()&&n.getMonth()===i.getMonth()&&n.getFullYear()===i.getFullYear()})(s,l);return(0,i.jsxs)(k,{children:[s&&(0,i.jsxs)($,{children:[b(s),C&&` - ${b(l)}`]}),(0,i.jsxs)(I,{children:[(0,i.jsxs)(T,{to:f,target:x,children:[(0,i.jsx)(S,{children:n}),(0,i.jsxs)(B,{children:[o||null," ",a?` - ${a}`:null," ",g?` - ${g}`:null]}),(0,i.jsx)(E,{children:d}),(0,i.jsx)(A,{children:c})]}),(0,i.jsx)(W,{children:(0,i.jsx)(w.zx,{href:f,buttonType:w.qh.OUTLINE,target:x,children:h(p?"View this Webinar":"View this Event")})})]})]})};let H=s.ZP.div.withConfig({componentId:"sc-635bd598-0"})(["margin-bottom:",";"],g.W0.spacing8),O=(0,s.ZP)(d.H2).withConfig({componentId:"sc-635bd598-1"})(["text-transform:capitalize;"]);var R=e=>{let{events:t,locale:n,reverseOrder:o}=e,a=[...t].sort((e,t)=>new Date(t.startDate).valueOf()-new Date(e.startDate).valueOf());o&&a.reverse();let r=[];return a.forEach(e=>{let t=new Intl.DateTimeFormat(n,{year:"numeric"}).format(new Date(e.startDate)),i=r.find(e=>e.name===t);if(void 0===i){r.push({name:t,events:[e]});return}i.events.push(e)}),(0,i.jsx)("div",{children:r.map((e,t)=>(0,i.jsxs)("div",{children:[(0,i.jsx)(O,{children:e.name}),e.events.map((e,t)=>(0,i.jsx)(H,{children:(0,i.jsx)(L,{locale:n,slug:e.slug,title:e.title,type:e.type,location:e.location,startDate:e.startDate,endDate:e.endDate,subtitle:e.subtitle,description:e.description,mapsLocation:e.mapsLocation,externalEventLink:e.externalEventLink,isWebinar:e.isWebinar})},`calendar-upcoming-item-${t}`))]},t))})},Z=n(57152);let F=s.ZP.div.withConfig({componentId:"sc-852c77f6-0"})([""]),D=s.ZP.div.withConfig({componentId:"sc-852c77f6-1"})(["padding:"," 0 ",";"],g.W0.spacing4,g.W0.spacing15);function M(e){var t;let{pageContext:n}=e,{t:o}=(0,r.$G)(),s=(0,a.useRouter)(),g=s.query,m=`/${null===(t=g.slug)||void 0===t?void 0:t[0]}`,p={[Z.wn]:g[Z.wn]||Z.ZY,[Z.Xr]:g[Z.Xr]||Z.x5},{events:u,locale:h}=n,f=e=>{let t=!0;return p[Z.wn]!==Z.ZY&&(t=p[Z.wn]===e.location),t&&p[Z.Xr]!==Z.x5&&(t=p[Z.Xr]===e.type),t},x=new Date,b=u.filter(e=>new Date(e.startDate)>=x),C=u.filter(e=>new Date(e.startDate)<x),y=b.reduce((e,t)=>""!==t.location&&-1===e.indexOf(t.location)?[...e,t.location]:e,[Z.ZY]),w=b.reduce((e,t)=>""!==t.type&&-1===e.indexOf(t.type)?[...e,t.type]:e,[Z.x5]),P=C.reduce((e,t)=>t.location&&-1===e.indexOf(t.location)?[...e,t.location]:e,[Z.ZY]),k=C.reduce((e,t)=>t.type&&-1===e.indexOf(t.type)?[...e,t.type]:e,[Z.x5]),$=b.filter(e=>f(e)),I=C.filter(e=>f(e));return(0,i.jsxs)(F,{children:[(0,i.jsx)(c.VM,{preheader:o("EVENTS"),headingText:o("Events and Recordings"),bodyRichText:(0,i.jsx)("p",{children:o("Get details on upcoming events so you can attend in person or online, and find video recordings of past events.")})}),(0,i.jsx)(v,{onChangeCallback:()=>{s.push(m,m,{scroll:!1,shallow:!0})},tabs:[{label:o("Upcoming events"),content:(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(D,{children:(0,i.jsx)(l.w,{filters:[{name:Z.wn,options:y},{name:Z.Xr,options:w}],buttons:{clearText:""}})}),$.length>0?(0,i.jsx)(R,{reverseOrder:!0,events:$,locale:h}):(0,i.jsx)(d.u,{children:o("No upcoming events at this time. Check back later!")})]})},{label:o("Past event recordings"),content:(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(D,{children:(0,i.jsx)(l.w,{filters:[{name:Z.wn,options:P},{name:Z.Xr,options:k}],buttons:{clearText:""}})}),(0,i.jsx)(j.T,{children:(0,i.jsx)("h2",{children:o("Events")})}),I.length>0?(0,i.jsx)(R,{events:I,locale:h}):(0,i.jsx)(d.u,{children:o("No past event recordings available at this time. Check back later!")})]})}]})]})}},57152:function(e,t,n){"use strict";n.d(t,{IV:function(){return i},Xr:function(){return r},ZY:function(){return a},wn:function(){return s},x5:function(){return o}});let i=12,o="All Types",a="All Locations",r="type",s="location"},63494:function(e,t,n){"use strict";n.r(t),n.d(t,{default:function(){return B}});var i=n(85893),o=n(67294),a=n(32924),r=n(11163),s=n(14812),l=n(964),d=n(41017),c=n(18583),g=n(52376),m=n(19025),p=n(68111),u=n(88903),h=n(81853),f=n(68551),x=n(81010),b=n(27220),C=n(91920),y=n(65556),v=n(77760),j=n(7304),w=n(20472),P=n(51515),k=n(86271);let $=l.ZP.div.withConfig({componentId:"sc-3c0558e-0"})(["display:flex;flex-direction:column;align-items:center;"]),I=l.ZP.p.withConfig({componentId:"sc-3c0558e-1"})(["font-size:1.25rem;"]),S=(0,l.ZP)(b.Hn).withConfig({componentId:"sc-3c0558e-2"})(["img{min-height:0;object-fit:contain;width:auto;}"]),T=(0,l.ZP)(C.$).withConfig({componentId:"sc-3c0558e-3"})(["text-align:center;"]),W=e=>{let{pressReleases:t,locale:n}=e,{t:o}=(0,s.$G)();if(0===t.length){let e=o("Sorry, there are no results matching your criteria."),t=o("Try again, or clear your filters.");return(0,k.E)(e),(0,i.jsxs)(C.$,{padding:"top",children:[(0,i.jsx)(p.H2,{children:e}),(0,i.jsx)(I,{children:t})]})}let r=o("Continue reading");return(0,i.jsx)(c.C,{numCols:2,children:t.map(e=>{var t,s;let l=e.date?new Date(e.date).toLocaleDateString(n,{year:"numeric",month:"long",day:"numeric"}):"";return(0,i.jsx)(S,{heading:e.title,bodyText:(0,a.a)(e.description).slice(0,200),breadcrumb:l,textAlignment:b.BG.Left,media:{type:"image",data:{src:(null===(t=e.customImage)||void 0===t?void 0:t.src)||"/images/hootsuite-logo.svg",alt:(null===(s=e.customImage)||void 0===s?void 0:s.alt)||"Hootsuite",width:313,height:42}},link:e.slug,linkAttributes:{"aria-label":o(`Link to ${e.title}`)},ctaLabel:r,ellipsedBodyText:!0},e.title)})})};function B(e){let{pageContext:t}=e,{paginatedIds:n,pressReleases:a,totalPressReleases:l,startingYearFilter:k,locale:S,preview:B}=t,{t:E}=(0,s.$G)(),A=(0,r.useRouter)().query,L={label:E("All Dates")},H={label:E("All Types")},[O,R]=(0,o.useState)(n),[Z,F]=(0,o.useState)(a),[D,M]=(0,o.useState)(Math.ceil(l/w.I)),[N,G]=(0,o.useState)(!1),U=(0,o.useRef)(null),q=A.Year||L.label,z="",_="";q!==L.label?(z=q,_=(parseInt(q)+1).toString()):(z=L.label,_=L.label);let V=A.Type||H.label,Y=parseInt(A.page)||1;(0,j.qQ)(U,Y>1),(0,o.useEffect)(()=>{let e={[E("Featured Coverage")]:"Featured Coverage",[E("Press Release")]:"Press Release"};if(z===L.label&&_===L.label&&V===H.label){R(n),M(Math.ceil(l/w.I));return}(async(e,t,n)=>{let{chunks:i,total:o}=await (0,P.cz)({locale:S,preview:B},{...e!==L.label&&{gteDate:e},...t!==L.label&&{lteDate:t},...n!==H.label&&{type:n}});R(i),M(Math.ceil(o/w.I))})(z,_,e[V])},[n,l,z,_,V,L.label,H.label,S,B,E]),(0,o.useEffect)(()=>{(async e=>{F(await (0,P.tD)({locale:S,preview:B},O[e-1]))})(Y)},[Y,O,S,B]);let Q=()=>{let e=document.getElementById("noFilter");e&&G(e.getBoundingClientRect().bottom<=90)};(0,o.useEffect)(()=>{Q(),window.addEventListener("scroll",Q)},[]);let J=new Date().getFullYear(),X=[...Array(J-new Date(k).getFullYear()+1).keys()].map(e=>(J-e).toString());return X.unshift(L.label),(0,i.jsxs)("div",{children:[(0,i.jsx)(C.$,{colorTheme:(0,v.gh)("backgroundSecondary"),children:(0,i.jsx)(u.VM,{media:{type:"image",data:{src:"/images/newsroom/newsroom-hero.png",alt:"woman taking a picture using a camera with headphones around her neck",height:600}},alignment:u.v2.LEFT,preheader:E("NEWSROOM"),headingText:E("When we’re not spreading the news, we’re making it"),ctas:[{buttonType:d.qh.PRIMARY,label:E("Subscribe for updates"),dataTarget:"#sub4updates"}],backgroundColor:"backgroundSecondary"})}),(0,i.jsx)("div",{id:"noFilter",ref:U,children:(0,i.jsxs)(C.$,{colorTheme:(0,v.gh)("white"),padding:"top",children:[(0,i.jsx)($,{children:(0,i.jsx)(p.H2,{children:E("Hootsuite in the news")})}),(0,i.jsx)(m.w,{disabled:N,filters:[{name:"Type",options:[H.label,E("Featured Coverage"),E("Press Release")]},{name:"Year",options:X}],buttons:{clearText:E("Clear")}}),(0,i.jsx)(W,{pressReleases:Z,locale:S}),(0,i.jsx)(T,{colorTheme:(0,v.gh)("white"),padding:"bottom",children:(0,i.jsx)(x.t,{numPages:D})})]})}),(0,i.jsx)(C.$,{colorTheme:(0,v.gh)("backgroundPrimary"),padding:"none",children:(0,i.jsxs)(c.C,{numCols:2,children:[(0,i.jsx)(b.Hn,{heading:E("We have amazing customers"),bodyText:E("We have 4,000+ enterprise customers worldwide."),textAlignment:b.BG.Left,media:{type:"image",data:{src:"/images/newsroom/amazing-customers.jpg",alt:"",width:630,height:313}}}),(0,i.jsx)(b.Hn,{heading:E("We are socially responsible"),bodyText:E("Our social impact strategy focuses on positively impacting our employees, customers, neighbourhoods, communities, and our environment for the long term."),textAlignment:b.BG.Left,media:{type:"image",data:{src:"/images/newsroom/socially-responsible.jpg",alt:"",width:630,height:313}}}),(0,i.jsx)(b.Hn,{heading:E("We’re the leader in social media management"),bodyText:E("We’re trusted by more than 18 million customers and employees at more than 80% of the Fortune 1000."),textAlignment:b.BG.Left,media:{type:"image",data:{src:"/images/newsroom/leader-social-media.jpg",alt:"",width:630,height:313}}}),(0,i.jsx)(b.Hn,{heading:E("We connect with the tools you use every day"),bodyText:E("With more than 150 technology partners and integrated applications, our collaborative ecosystem helps boost the adoption and integration of social media across your organization."),textAlignment:b.BG.Left,media:{type:"image",data:{src:"/images/newsroom/connect-tools.jpg",alt:"",width:630,height:313}}})]})}),(0,i.jsx)(C.$,{colorTheme:(0,v.gh)("offsetPrimary"),children:(0,i.jsxs)($,{children:[(0,i.jsx)(p.H2,{children:E("Brand Assets and Logos")}),(0,i.jsx)(I,{children:E("Visit our media portal for brand guidelines, logos, photography, and other brand assets.")}),(0,i.jsx)(d.zx,{href:"https://hootsuite.widencollective.com/portals/bafpk5oo/MediaKitAssets",children:E("View Brand Assets")})]})}),(0,i.jsxs)(C.$,{colorTheme:(0,v.gh)("backgroundPrimary"),children:[(0,i.jsxs)($,{children:[(0,i.jsx)(p.H2,{children:E("Loved by our customers, partners, and employees")}),(0,i.jsx)(I,{children:E("Here’s a few awards we’ve picked up in the last few years:")})]}),(0,i.jsxs)(c.C,{numCols:4,children:[(0,i.jsx)(g.TT,{body:`"${E("Hootsuite leads the pack with its seller focus and scale.")}"`,media:{type:"image",data:{src:"https://images.ctfassets.net/ta4ffdi8h2om/HFibmUK3H53YjjdEYpfYL/10bf47cd37aea5c85cb32f8d6a352e0e/forrester-wave.png",alt:E("Hootsuite awarded the Forrester New Wave Leader 2019 award in the Sales Social Engagement Tools category"),height:200,width:200}},roundImage:!1,imageBorder:!1}),(0,i.jsx)(g.TT,{body:E("Leader in the categories of:\nBrand Advocacy, Employee Advocacy, Social Media Suites, Social Media Management, Social Media Monitoring, Social Media Analytics"),media:{type:"image",data:{src:"https://images.ctfassets.net/ta4ffdi8h2om/VvtKbi055sg5m1RkbJylo/fbd832a9d005f28e33fc43caf5c2a6b0/g2crowd.png",alt:E("Badge commemorating Hootsuites ranking in multiple G2 categories"),height:200,width:200}},roundImage:!1,imageBorder:!1}),(0,i.jsx)(g.TT,{body:E("Hootsuite was ranked #3 of the top 25 companies to work for in Canada."),media:{type:"image",data:{src:"https://images.ctfassets.net/ta4ffdi8h2om/7HEooEtVMEe2Cfuymar5My/d3f789b46121b1ac8103b7a126ed25ac/linkedin_191211_163705.png",alt:E("Badge commemorating Hootsuite being ranked in LinkedIn's 2018 Top Companies"),height:200,width:200}},roundImage:!1,imageBorder:!1}),(0,i.jsx)(g.TT,{body:`"${E("The social data and insights that Hootsuite delivers are powerful, and help our joint customers achieve competitive advantage.")}"`,media:{type:"image",data:{src:"https://images.ctfassets.net/ta4ffdi8h2om/4kYh0BJPkQh82s0lWsTW8w/de33e7c580743f30aa0d6d412d2186b4/adobe.png",alt:E("Badge commemorating Hootsuite being awarded Adobe Experience Cloud Exchange Partner of the Year"),height:200,width:200}},roundImage:!1,imageBorder:!1})]})]}),(0,i.jsx)(h.u,{id:"sub4updates",size:f.G.MEDIUM,heading:E("Subscribe for updates"),children:(0,i.jsx)(y.r,{marketoFormIds:["4043"],successMessage:E("Thank you for subscribing! You will receive a confirmation email shortly."),submitButtonLabel:E("Submit")})})]})}},20472:function(e,t,n){"use strict";n.d(t,{I:function(){return i}});let i=6},51515:function(e,t,n){"use strict";n.d(t,{Zj:function(){return h},cz:function(){return p},tD:function(){return u}});var i=n(83481),o=n(59910);function a(e){return Object.entries({"en-US":"enUs","en-HK":"enHk","en-SG":"enSg","en-GB":"enGb","fr-FR":"frFr","de-DE":"deDe","it-IT":"itIt","pt-BR":"ptBr","es-ES":"esEs"}).reduce((t,n)=>{let[i,o]=n;if(e[o]){let n=`${o}Slug`;t[i]=e[n]||""}return"PageCampaign"===e.__typename&&(t[i]=`/lp${t[i]}`),t},{})}var r=n(20472),s=n(44004),l=n(80290);let d=i.P`
  ${s.lX}
  ${l.P}

  fragment PagePressReleaseWithPage on PagePressRelease {
    sys {
      id
    }
    title
    description {
      json
    }
    date
    type
    customImage {
      ...ImageAsset
    }
    linkedFrom(allowedLocales: ["en-US", $locale]) {
      pageCollection(limit: 1) {
        items {
          ...AllPagesPage
        }
      }
    }
  }
`,c=i.P`
  ${d}

  query PagePressReleasesWithPages(
    $skip: Int!
    $limit: Int!
    $locale: String
    $ids: [String]
    $gteDate: DateTime
    $lteDate: DateTime
    $type: String
  ) {
    pagePressReleaseCollection(
      skip: $skip
      limit: $limit
      locale: $locale
      where: {
        sys: { id_in: $ids }
        date_gte: $gteDate
        date_lte: $lteDate
        type: $type
      }
      order: date_DESC
    ) {
      items {
        ...PagePressReleaseWithPage
      }
    }
  }
`,g=i.P`
  fragment StartingYearFilter on PagePressRelease {
    date
  }
`,m=i.P`
  ${g}

  query StartingYearFilter {
    pagePressReleaseCollection(order: date_ASC, limit: 1) {
      items {
        ...StartingYearFilter
      }
    }
  }
`,p=async(e,t)=>{let{locale:n,preview:o}=e,s=0,l=!0,d=[];for(;l;){var g;let e=20*s,{data:a}=await (0,i.I)({query:c,variables:{locale:n,preview:o,skip:e,limit:20,...(null==t?void 0:t.gteDate)&&{gteDate:new Date(t.gteDate).toISOString()},...(null==t?void 0:t.lteDate)&&{lteDate:new Date(t.lteDate).toISOString()},...(null==t?void 0:t.type)&&{type:t.type}}});(null==a?void 0:null===(g=a.pagePressReleaseCollection)||void 0===g?void 0:g.items)&&a.pagePressReleaseCollection.items.length>0?(d=[...d,...a.pagePressReleaseCollection.items],s+=1):l=!1}let m=d.filter(e=>{var t,i,o,r,s;return null!==(i=e.linkedFrom)&&void 0!==i&&null!==(t=i.pageCollection)&&void 0!==t&&!!t.items&&e.linkedFrom.pageCollection.items.length>0&&!!((null==(o=e.linkedFrom.pageCollection.items[0])?void 0:null===(r=o.page)||void 0===r?void 0:r.__typename)&&(null===(s=o.slug)||void 0===s?void 0:s.startsWith("/")))&&!!a(o)[n]}).map(e=>e.sys.id);return{total:m.length,chunks:function(e,t){let n=[];for(;e.length>0;){let i=e.splice(0,t);n.push(i)}return n}(m,r.I)}},u=async(e,t)=>{var n;let{locale:s,preview:l}=e;if(!t.length)return[];let{data:d}=await (0,i.I)({query:c,variables:{locale:s,preview:l,skip:0,limit:r.I,ids:t}});return((null==d?void 0:null===(n=d.pagePressReleaseCollection)||void 0===n?void 0:n.items)??[]).map(e=>{var t,n,i,r,l,d;let c=a(null===(n=e.linkedFrom)||void 0===n?void 0:null===(t=n.pageCollection)||void 0===t?void 0:t.items[0])[s],g=(0,o.XW)(s,c);return{title:e.title||"",type:e.type||"",description:(null===(i=e.description)||void 0===i?void 0:i.json)||{},date:e.date,slug:g,customImage:{src:(null===(l=e.customImage)||void 0===l?void 0:null===(r=l.image)||void 0===r?void 0:r.url)||"",alt:(null===(d=e.customImage)||void 0===d?void 0:d.altText)||""}}})},h=async()=>{var e,t;let{data:n}=await (0,i.I)({query:m});return{startingYearFilter:(null==n?void 0:null===(t=n.pagePressReleaseCollection)||void 0===t?void 0:null===(e=t.items[0])||void 0===e?void 0:e.date)||null}}},3823:function(e,t,n){"use strict";n.r(t),n.d(t,{default:function(){return T}});var i=n(85893),o=n(67294),a=n(32924),r=n(11163),s=n(14812),l=n(964),d=n(18583),c=n(15848),g=n(41603),m=n(68111),p=n(88903),u=n(81010),h=n(27220),f=n(91920),x=n(19215),b=n(76433),C=n(77760),y=n(27105),v=n(7304),j=n(59910),w=n(50924),P=n(41891),k=n(23015);let $=l.ZP.div.withConfig({componentId:"sc-563fed1b-0"})(["padding:"," 0;"],y.W0.spacing4),I=l.ZP.div.withConfig({componentId:"sc-563fed1b-1"})(["text-align:center;padding:"," 0;color:",";"],y.W0.spacing8,y.O9.nocturn),S=l.ZP.div.withConfig({componentId:"sc-563fed1b-2"})(["padding:"," 0;text-align:center;"],y.W0.spacing12);function T(e){let{pageContext:t}=e,{t:n}=(0,s.$G)(),{resources:l,locale:y}=t,{resources:T,totalPages:W}=(0,P.YS)(l),B=(0,r.useRouter)(),E=(0,k.RP)(B.query.page),A=(0,o.useRef)(null);(0,v.qQ)(A,E>1);let L=(0,P.D7)(),H=(0,P.x4)();return(0,i.jsxs)("div",{children:[(0,i.jsx)(f.$,{colorTheme:(0,C.gh)("backgroundSecondary"),children:(0,i.jsx)(p.VM,{backgroundColor:"backgroundSecondary",preheader:n("Resource Library"),headingText:n("Social media is in our DNA"),bodyRichText:n("Explore hundreds of free resources to help you succeed in social.")})}),(0,i.jsx)(b.T,{children:(0,i.jsx)("h2",{children:n("Resources")})}),(0,i.jsx)($,{children:(0,i.jsx)(g.w,{filters:[{name:w.J,options:w.aA,optionsWithTranslatedLabels:L},{name:w.Lh,options:w.Db,optionsWithTranslatedLabels:H}],buttons:{clearText:n("Clear")}})}),(0,i.jsxs)(x.Ej,{ref:A,children:[T.length>0?(0,i.jsx)(d.C,{backgroundColor:"backgroundPrimary",numCols:c.oe.threeCol,children:T.map((e,t)=>{var i;let r=e.slug?{link:(0,j.XW)(y,e.slug)}:{},s=L.find(t=>t.value===e.category);return(0,o.createElement)(h.Hn,{"data-testid":"resourceCard",...r,key:`${t}-${e.title}`,breadcrumb:"Not Categorized"!==e.category?null==s?void 0:s.label:"",media:{type:"image",data:{...e.image,src:(null===(i=e.image)||void 0===i?void 0:i.src)||"/images/resources/resource-fallback.png",alt:"",width:418,height:260}},heading:e.title,bodyText:e.description?e.description:(0,a.a)(e.details),linkAttributes:{"aria-label":n(`Link to read ${e.title}`)}})})}):(0,i.jsxs)(I,{children:[(0,i.jsx)(m.H3,{children:n("Sorry, there are no results found")}),(0,i.jsx)("p",{children:n("Try again, or reset your filters.")})]}),(0,i.jsx)(S,{children:(0,i.jsx)(u.t,{numPages:W})})]})]})}},50924:function(e,t,n){"use strict";n.d(t,{Db:function(){return s},IV:function(){return i},Ij:function(){return a},J:function(){return l},Lh:function(){return d},aA:function(){return r},m2:function(){return o}});let i=12,o="All Categories",a="All Industries",r=[o,"Research & Trends","Strategy & Tactics","Case Studies","Toolkits","Products & Services"],s=[a,"Agency","Financial Services","Government","Health Care","Higher Education","Hospitality & Tourism","Media & Entertainment","Non-Profit","Retail & CPG","Sports","Technology","Real Estate"],l="category",d="industry"},41891:function(e,t,n){"use strict";n.d(t,{D7:function(){return d},YS:function(){return l},x4:function(){return c}});var i=n(11163),o=n(14812),a=n(30758),r=n(50924);let s=e=>Math.ceil(e/r.IV);function l(e){var t,n;let o=(0,i.useRouter)(),l=Number(o.query[a.y])||1,d=(null===(t=o.query[r.J])||void 0===t?void 0:t.toString())||r.m2;return function(e){let t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:r.Ij,n=arguments.length>2&&void 0!==arguments[2]?arguments[2]:r.m2,i=arguments.length>3&&void 0!==arguments[3]?arguments[3]:1,o=e.filter(e=>{let i=!0;return n!==r.m2&&(i=e.category===n),t!==r.Ij&&(i=i&&e.industry===t),i}),a=i*r.IV-r.IV,l=i*r.IV;return{resources:o.slice(a,l),totalPages:s(o.length)}}(e,(null===(n=o.query[r.Lh])||void 0===n?void 0:n.toString())||r.Ij,d,l)}function d(){let{t:e}=(0,o.$G)();return[{label:e("All Categories"),value:"All Categories"},{label:e("Research & Trends"),value:"Research & Trends"},{label:e("Strategy & Tactics"),value:"Strategy & Tactics"},{label:e("Case Studies"),value:"Case Studies"},{label:e("Toolkits"),value:"Toolkits"},{label:e("Products & Services"),value:"Products & Services"}]}function c(){let{t:e}=(0,o.$G)();return[{label:e("All Industries"),value:"All Industries"},{label:e("Agency"),value:"Agency"},{label:e("Financial Services"),value:"Financial Services"},{label:e("Government"),value:"Government"},{label:e("Health Care"),value:"Health Care"},{label:e("Higher Education"),value:"Higher Education"},{label:e("Hospitality & Tourism"),value:"Hospitality & Tourism"},{label:e("Media & Entertainment"),value:"Media & Entertainment"},{label:e("Non-Profit"),value:"Non-Profit"},{label:e("Retail & CPG"),value:"Retail & CPG"},{label:e("Sports"),value:"Sports"},{label:e("Technology"),value:"Technology"},{label:e("Real Estate"),value:"Real Estate"}]}},26736:function(e,t,n){"use strict";n.r(t),n.d(t,{default:function(){return H}});var i=n(85893),o=n(14812),a=n(964),r=n(41017),s=n(29765),l=n(91920),d=n(27105),c=n(93275),g=n(68111),m=n(92780),p=n(55738),u=n(33362);let h=a.ZP.ul.withConfig({componentId:"sc-b9fbb0cc-0"})(["list-style:none;padding:0;margin:0;"]),f=a.ZP.li.withConfig({componentId:"sc-b9fbb0cc-1"})(["&:not(:last-child){padding-bottom:",";margin-bottom:",";border-bottom:1px solid ",";}"],d.W0.spacing6,d.W0.spacing6,d.O9.nocturn25),x=a.ZP.div.withConfig({componentId:"sc-b9fbb0cc-2"})(["display:flex;flex-direction:column;gap:",";"],d.W0.spacing2_5),b=(0,a.ZP)(g.H3).withConfig({componentId:"sc-b9fbb0cc-3"})(["margin:0 0 ",";"],d.W0.spacing2),C=(0,a.ZP)(r.zx).attrs({buttonType:r.qh.TEXT}).withConfig({componentId:"sc-b9fbb0cc-4"})(["a,button{font-weight:",";color:",";justify-content:start;}"],d.cp.fontWeight.bold,d.O9.lake),y=e=>{let{webinars:t,locale:n}=e,{t:a}=(0,o.$G)();return(0,i.jsx)(h,{children:t.map((e,t)=>(0,i.jsx)(f,{children:(0,i.jsxs)(x,{children:[e.newCategories&&(0,i.jsx)(m.I,{category:e.newCategories}),(0,i.jsx)(b,{as:"h2",children:e.name}),e.landingPageDescription&&(0,i.jsx)(p.P,{children:e.landingPageDescription}),(0,i.jsx)(u.M,{date:e.date,locale:n,isLiveWebinar:!!e.isLiveWebinar}),(0,i.jsx)("div",{children:e.isLiveWebinar?(0,i.jsx)(C,{href:e.slug,children:a("Register now")}):(0,i.jsx)(C,{href:e.slug,children:a("Watch now")})})]})},t))})};var v=n(75611),j=n(11163),w=n(41603),P=n(81010),k=n(96181),$=n(1154),I=n(16808);let S=(0,a.ZP)(l.$).withConfig({componentId:"sc-7948f235-0"})(["padding-bottom:",";"],d.W0.spacing13),T=(0,a.ZP)(g.H2).withConfig({componentId:"sc-7948f235-1"})(["text-align:center;margin:"," 0;"],d.W0.spacing4),W=a.ZP.ul.withConfig({componentId:"sc-7948f235-2"})(["list-style:none;padding:0;margin:"," 0;display:grid;grid-template-columns:1fr;gap:",";"," ",""],d.W0.spacing8,d.W0.spacing5,c.Dp.md`
    grid-template-columns: repeat(2, 1fr);
    `,c.Dp.xl`
    grid-template-columns: repeat(3, 1fr);
  `),B=a.ZP.output.withConfig({componentId:"sc-7948f235-3"})(["display:block;text-align:center;margin:"," 0;"],d.W0.spacing12),E=e=>{let{webinars:t=[]}=e,{t:n}=(0,o.$G)(),{ALL_CATEGORIES:a,CATEGORIES:r,CATEGORIES_WITH_TRANSLATED_LABELS:s}=(0,I.V)(),{ALL_INDUSTRIES:l,INDUSTRIES:d,INDUSTRIES_WITH_TRANSLATED_LABELS:c}=(0,I.m)(),m=(0,j.useRouter)(),u=m.query[$.J]??a,h=m.query[$.Lh]??l,f=Number(m.query.page??1),x=t.filter(e=>{let t=!0;if(u!==a&&(t=e.newCategories===u),h!==l){var n;t=t&&!!(null===(n=e.industries)||void 0===n?void 0:n.includes(h))}return t}),b=Math.ceil(x.length/15),C=x.slice(15*(f-1),15*f);return(0,i.jsxs)(S,{padding:"none",id:$.uB,children:[(0,i.jsx)(T,{children:(0,i.jsx)("span",{children:n("Browse all our webinars")})}),(0,i.jsx)(k.mF,{backgroundColor:"white",mediaAlignment:"center",children:(0,i.jsx)(w.w,{filters:[{name:$.J,options:r,optionsWithTranslatedLabels:s},{name:$.Lh,options:d,optionsWithTranslatedLabels:c}],buttons:{clearText:n("Clear")}})}),C.length>0&&(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(W,{children:C.map((e,t)=>(0,i.jsx)("li",{children:(0,i.jsx)(p.j,{webinar:e})},t))}),(0,i.jsx)(P.t,{numPages:b})]}),0===C.length&&(0,i.jsxs)(B,{children:[(0,i.jsx)(g.H3,{children:n("Sorry, there are no results found")}),(0,i.jsx)("p",{children:n("Try again, or reset your filters.")})]})]})},A=a.ZP.div.withConfig({componentId:"sc-def52da1-0"})(["display:flex;gap:"," ",";padding:"," 0;& > *{flex:1;}",""],d.W0.spacing10,d.W0.spacing14,d.W0.spacing12,c.to.lg`
    flex-direction: column;
  `),L=(0,a.ZP)(s.Pt).withConfig({componentId:"sc-def52da1-1"})(["padding:"," 0;h2{font-family:",";}"],d.W0.spacing8,d.cp.font.primary);function H(e){let{pageContext:t}=e,{t:n}=(0,o.$G)(),{featuredWebinars:a,locale:d,allWebinars:c}=t;return(0,i.jsxs)("div",{children:[(0,i.jsx)(l.$,{padding:"none",children:(null==a?void 0:a.length)&&(0,i.jsxs)(A,{children:[(0,i.jsx)(v.Y,{webinar:a[0],slug:a[0].slug,locale:d}),a.length>1&&(0,i.jsx)(y,{webinars:a.slice(1),locale:d})]})}),(0,i.jsx)(E,{webinars:c}),(0,i.jsx)(L,{mediaAlignment:s.H1.RIGHT,padding:"none",backgroundColor:"spruce",heading:n("Elevate your social media strategy now with Hootsuite"),ctaComponents:[(0,i.jsx)(r.zx,{buttonType:r.qh.PRIMARY,href:"/select-plan",children:n("Start your free trial")},1)],media:{type:"image",data:{src:"/images/webinar-cta.webp",alt:"",width:650,height:350}}})]})}},92780:function(e,t,n){"use strict";n.d(t,{I:function(){return m}});var i=n(85893),o=n(11163),a=n(14812),r=n(964),s=n(19215),l=n(76433),d=n(27105),c=n(1154);let g=(0,r.ZP)(s.rU).withConfig({componentId:"sc-f76b71c5-0"})(["font-size:0.875rem;color:",";font-weight:",";text-decoration:none;&:hover{text-decoration:underline;}"],d.O9.spruce,d.cp.fontWeight.bold),m=e=>{let{category:t,...n}=e,r=(0,o.useRouter)(),{t:s}=(0,a.$G)(),d=new URLSearchParams(r.asPath.split("?")[1]);d.set(c.J,t||"");let m=`${r.asPath.split("?")[0]}?${d.toString()}#${c.uB}`;return(0,i.jsxs)(g,{to:m,...n,children:[(0,i.jsx)(l.T,{children:s("Category:")}),t]})}},55738:function(e,t,n){"use strict";n.d(t,{P:function(){return f},j:function(){return y}});var i=n(85893),o=n(14812),a=n(964),r=n(68111),s=n(56249),l=n(19215),d=n(96181),c=n(27105),g=n(36311);let m=e=>{var t;let n=e.thumbnailImage||e.image,i=(null==n?void 0:null===(t=n.image)||void 0===t?void 0:t.url)?`${n.image.url}`:"/images/placeholders/webinar-card.png";return{...(0,g.N)(n),alt:"",src:i,width:471,height:200}};var p=n(92780),u=n(16808);let h=(0,a.ZP)(r.H3).withConfig({componentId:"sc-813bd17f-0"})(["margin:0;"]),f=(0,a.ZP)(r.u).withConfig({componentId:"sc-813bd17f-1"})(["font-weight:",";"],c.cp.fontWeight.normal),x=(0,a.ZP)(l.rU).withConfig({componentId:"sc-813bd17f-2"})(["color:",";&:hover,&:focus{color:",";}"],c.O9.lake,c.O9.spruce),b=(0,a.ZP)(l.rU).withConfig({componentId:"sc-813bd17f-3"})(["text-decoration:none;&:hover,&:active,&:focus{color:",";text-decoration:underline;}"],c.O9.spruce),C=(0,a.ZP)(s.p).withConfig({componentId:"sc-813bd17f-4"})(["&&{object-fit:cover;}"]);function y(e){let{webinar:t}=e,{t:n}=(0,o.$G)(),{CATEGORY_MAP:a}=(0,u.V)();return(0,i.jsxs)(d.mF,{backgroundColor:"white",mediaAlignment:"left",children:[(0,i.jsx)(b,{to:t.slug,"aria-hidden":!0,tabIndex:-1,children:(0,i.jsx)(C,{type:"image",data:m(t)})}),t.newCategories&&(0,i.jsx)(p.I,{category:t.newCategories in a?a[t.newCategories]:t.newCategories}),(0,i.jsx)(b,{to:t.slug,children:(0,i.jsx)(h,{children:t.name})}),t.landingPageDescription&&(0,i.jsx)(f,{children:t.landingPageDescription}),(0,i.jsx)(x,{to:t.slug,"aria-hidden":!0,tabIndex:-1,children:(0,i.jsx)("strong",{children:n(t.isLiveWebinar?"Register Now":"Watch on Demand")})})]})}},75611:function(e,t,n){"use strict";n.d(t,{Y:function(){return E}});var i=n(85893),o=n(14812),a=n(964),r=n(92780),s=n(67294),l=n(88821),d=n(81853),c=n(68551);let g=e=>{let{button:t,vidyardId:n}=e,a=(0,s.useId)(),{t:r}=(0,o.$G)();return(0,i.jsxs)("div",{children:[t({modalId:a}),(0,i.jsx)(d.u,{heading:r("Watch Webinar"),id:a,size:c.G.LARGE,children:(0,i.jsx)(l.s,{code:n})})]})};var m=n(41017),p=n(27105);let u=(0,a.ZP)(m.zx).withConfig({componentId:"sc-76809429-0"})(["button,a{padding:"," ",";font-size:0.78rem;}"],p.W0.spacing2_5,p.W0.spacing4),h=e=>{let{slug:t,vidyardId:n,showVideoOverlayButton:a,...r}=e,{t:s}=(0,o.$G)();return a&&n?(0,i.jsx)(g,{vidyardId:n,button:e=>{let{modalId:t}=e;return(0,i.jsx)(u,{buttonType:m.qh.PRIMARY,"data-target":`#${t}`,...r,children:s("Watch webinar")})}}):t?(0,i.jsx)(u,{buttonType:m.qh.PRIMARY,href:t,...r,children:s("Register Now")}):null};var f=n(33362),x=n(68111),b=n(56249),C=n(76433),y=n(46515),v=n(36311),j=n(59910),w=n(93275);let P=a.ZP.div.withConfig({componentId:"sc-89d30dd5-0"})(["display:flex;flex-direction:column;gap:",";color:",";align-items:start;",""],p.W0.spacing4,p.O9.nocturn,e=>{let{isHorizontalLayout:t}=e;return t&&w.Dp.lg`
      flex-direction: row;
      column-gap: ${p.W0.spacing12};
      align-items: center;
    `}),k=a.ZP.div.withConfig({componentId:"sc-89d30dd5-1"})(["display:flex;flex-direction:column;gap:",";align-items:start;"],p.W0.spacing4),$=(0,a.ZP)(x.H1).withConfig({componentId:"sc-89d30dd5-2"})(["margin:0;"]),I=a.ZP.div.withConfig({componentId:"sc-89d30dd5-3"})(["position:relative;flex-shrink:0;width:100%;",""],e=>{let{isHorizontalLayout:t}=e;return t&&w.Dp.lg`
      width: 50%;
    `}),S=(0,a.ZP)(b.p).withConfig({componentId:"sc-89d30dd5-4"})(["&&{width:100%;max-height:",";object-fit:cover;img{width:100%;}}"],e=>{let{isHorizontalLayout:t}=e;return t?"434px":"296px"}),T=a.ZP.button.withConfig({componentId:"sc-89d30dd5-5"})(["position:absolute;border:none;padding:0;inset:0;background:transparent;cursor:pointer;display:grid;place-items:center;"]),W=a.ZP.div.withConfig({componentId:"sc-89d30dd5-6"})(["display:grid;place-items:center;background:#ececec;height:90px;width:90px;border-radius:50%;pointer-events:none;img{pointer-events:none;}"]),B=e=>e?{width:557,height:434}:{width:553,height:296},E=e=>{let{t}=(0,o.$G)(),{webinar:n,slug:a,videoOverlayButton:s=!1,locale:l=j.ZW,cta:d}=e,c=!!d;return(0,i.jsxs)(P,{isHorizontalLayout:c,children:[(0,i.jsxs)(I,{isHorizontalLayout:c,children:[(0,i.jsx)(S,{isHorizontalLayout:c,type:"image",data:{...(0,v.N)(n.image),...B(c)}}),s&&n.vidyardEmbedId&&(0,i.jsx)(g,{vidyardId:n.vidyardEmbedId,button:e=>{let{modalId:n}=e;return(0,i.jsx)(T,{"data-target":`#${n}`,"data-testid":"videoOverlayButton",children:(0,i.jsxs)(W,{children:[(0,i.jsx)("img",{src:"/images/play-button.svg",alt:""}),(0,i.jsx)(C.T,{children:t("Watch webinar")})]})})}})]}),(0,i.jsxs)(k,{children:[n.newCategories&&(0,i.jsx)(r.I,{category:n.newCategories}),(0,i.jsx)(f.M,{date:n.date,locale:l,isLiveWebinar:!!n.isLiveWebinar,isHighlighted:!0}),(0,i.jsx)($,{children:n.name}),n.landingPageDescription&&(0,i.jsx)("div",{children:n.landingPageDescription}),d?(0,i.jsx)(y.z,{...d}):(0,i.jsx)(h,{vidyardId:n.vidyardEmbedId,showVideoOverlayButton:s,slug:a,"data-testid":"webinarHeroCta"})]})]})}},33362:function(e,t,n){"use strict";n.d(t,{M:function(){return u}});var i=n(85893),o=n(14812),a=n(964),r=n(27105),s=n(93275),l=n(65879);let d=a.ZP.div.withConfig({componentId:"sc-cd445732-0"})(["font-weight:",";line-height:1.5;letter-spacing:2.5%;color:",";font-size:1rem;display:flex;",";",""],r.cp.fontWeight.bold,r.O9.nocturn,e=>{let{isHighlighted:t}=e;return t&&`
    font-size: 0.875rem;
    color: ${r.O9.white};
    border: 1px solid ${r.O9.spruce};
  `},s.to.lg`
    flex-direction: column;
  `),c=a.ZP.div.withConfig({componentId:"sc-cd445732-1"})(["font-weight:",";padding:"," ",";background-color:",";",""],r.cp.fontWeight.bold,r.W0.spacing2,r.W0.spacing4,r.O9.spruce,s.to.lg`
    width: 100%;
  `),g=a.ZP.div.withConfig({componentId:"sc-cd445732-2"})(["letter-spacing:0;font-weight:",";background-color:",";display:inline-block;color:",";padding:"," ",";"],r.cp.fontWeight.normal,r.O9.white,r.O9.nocturn,r.W0.spacing2,r.W0.spacing4),m=a.ZP.span.withConfig({componentId:"sc-cd445732-3"})(["display:inline;font-weight:",";color:",";"],r.cp.fontWeight.normal,r.O9.nocturn),p=a.ZP.span.withConfig({componentId:"sc-cd445732-4"})(["margin:0 ",";"],r.W0.spacing1),u=e=>{let{date:t,locale:n,isLiveWebinar:a,isHighlighted:r}=e,{t:s}=(0,o.$G)(),{date:u,time:h}=(0,l.T)(t,n),f=s(a?"Upcoming live":"On-demand");return(0,i.jsx)(d,{isHighlighted:r,children:r?(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(c,{children:f}),a&&(0,i.jsxs)(g,{children:[u," ",h]})]}):(0,i.jsxs)("div",{children:[f," ",a&&(0,i.jsxs)(m,{children:[(0,i.jsx)(p,{children:"|"})," ",u," ",h]})]})})}},16808:function(e,t,n){"use strict";n.d(t,{V:function(){return o},m:function(){return a}});var i=n(14812);function o(){let{t:e}=(0,i.$G)(),t={"All Categories":e("All Categories"),"Time Saving Strategies & Tips":e("Time Saving Strategies & Tips"),"How to Prove the Value of Social ROI":e("How to Prove the Value of Social ROI"),"Brand Protection Best Practices":e("Brand Protection Best Practices"),"How to Hootsuite: Product Demos":e("How to Hootsuite: Product Demos"),"Social Media Essentials":e("Social Media Essentials")},n=Object.values(t),o=Object.entries(t).map(e=>{let[t,n]=e;return{value:t,label:n}});return{ALL_CATEGORIES:"All Categories",CATEGORY_MAP:t,CATEGORIES:n,CATEGORIES_WITH_TRANSLATED_LABELS:o}}function a(){let{t:e}=(0,i.$G)(),t="All Industries",n={[t]:e("All Industries"),Agency:e("Agency"),"Financial Services":e("Financial Services"),Government:e("Government"),"Health Care":e("Health Care"),"Higher Education":e("Higher Education"),"Hospitality & Tourism":e("Hospitality & Tourism"),"Media & Entertainment":e("Media & Entertainment"),"Non-Profit":e("Non-Profit"),"Retail & CPG":e("Retail & CPG"),Sports:e("Sports"),Technology:e("Technology")},o=Object.values(n),a=Object.entries(n).map(e=>{let[t,n]=e;return{value:t,label:n}});return{ALL_INDUSTRIES:t,INDUSTRY_MAP:n,INDUSTRIES:o,INDUSTRIES_WITH_TRANSLATED_LABELS:a}}},1154:function(e,t,n){"use strict";n.d(t,{J:function(){return i},Lh:function(){return o},uB:function(){return a}});let i="category",o="industry",a="webinarList"},44004:function(e,t,n){"use strict";n.d(t,{lX:function(){return g}});var i=n(83947),o=n(80290),a=n(97391),r=n(83481);let s=r.P`
  fragment Seo on Seo {
    seoTitle
    description
    image {
      image {
        url
      }
    }
    noIndex
    noFollow
    twitterCard
    twitterTitle
    twitterDescription
    twitterUrl
    twitterSite
    ogTitle
    ogUrl
    ogDescription
    ogSiteName
    ogLocale
    canonical
    structuredData
  }
`,l=r.P`
  fragment NewsletterForm on NewsletterForm {
    sys {
      id
    }
    marketoId
    marketoSubmitText
    marketoButtonText
    salesforceId
    headingText
    subheadingText
  }
`,d=r.P`
  fragment CompoundOfferCard on CompoundOfferCard {
    sys {
      id
    }
    planCode
    couponCode
    discountText
    description
    topLeftText
    topRightText
    primaryCta {
      ...ComponentButton
    }
    secondaryCta {
      ...ComponentButton
    }
  }
`,c=r.P`
  ${i.s}
  ${d}
  fragment SceneOfferDrawer on SceneOfferDrawer {
    sys {
      id
    }
    title
    disclaimer
    cardsCollection(limit: 4) {
      items {
        ...CompoundOfferCard
      }
    }
  }
`,g=r.P`
  ${s}
  ${a.A}
  ${c}
  ${l}
  fragment AllPagesPage on Page {
    sys {
      id
    }
    slug
    enUsSlug: slug(locale: "en-US")
    enHkSlug: slug(locale: "en-HK")
    enSgSlug: slug(locale: "en-SG")
    enGbSlug: slug(locale: "en-GB")
    frFrSlug: slug(locale: "fr-FR")
    deDeSlug: slug(locale: "de-DE")
    itItSlug: slug(locale: "it-IT")
    ptBrSlug: slug(locale: "pt-BR")
    esEsSlug: slug(locale: "es-ES")
    enUs
    enHk
    enSg
    enGb
    frFr
    deDe
    itIt
    ptBr
    esEs
    customNav {
      sys {
        id
      }
    }
    seo {
      ...Seo
    }
    page {
      ... on Entry {
        sys {
          id
          publishedAt
        }
      }
    }
    hideFooter
    redirect {
      ...Link
    }
    date
    offerDrawer {
      ...SceneOfferDrawer
    }
    footerForm {
      ...NewsletterForm
    }
  }
`;r.P`
  ${g}
  query AllPages($skip: Int!, $limit: Int!, $locale: String!) {
    pageCollection(skip: $skip, limit: $limit, locale: $locale) {
      total
      items {
        ...AllPagesPage
      }
    }
  }
`,r.P`
  ${g}
  query PageBySlug($slug: String!, $locale: String, $preview: Boolean) {
    pageCollection(
      limit: 1
      locale: $locale
      where: { slug: $slug }
      preview: $preview
    ) {
      items {
        ...AllPagesPage
      }
    }
  }
`;let m=r.P`
  ${a.A}
  ${i.s}
  ${o.P}
  fragment PageCampaign on PageCampaign {
    sys {
      id
    }
    slug
    page {
      ... on Entry {
        sys {
          id
        }
      }
    }
    enUsSlug: slug(locale: "en-US")
    frFrSlug: slug(locale: "fr-FR")
    deDeSlug: slug(locale: "de-DE")
    itItSlug: slug(locale: "it-IT")
    ptBrSlug: slug(locale: "pt-BR")
    esEsSlug: slug(locale: "es-ES")
    enUs
    frFr
    deDe
    itIt
    ptBr
    esEs
    redirect {
      ...Link
    }
    navCta {
      ...ComponentButton
    }
    shareImage {
      ...ImageAsset
    }
    pageTitle
  }
`;r.P`
  ${m}
  query PageCampaign($slug: String!, $locale: String, $preview: Boolean) {
    pageCampaignCollection(
      limit: 1
      locale: $locale
      where: { slug: $slug }
      preview: $preview
    ) {
      items {
        ...PageCampaign
      }
    }
  }
`},30834:function(e,t,n){"use strict";n.r(t),n.d(t,{__N_SSG:function(){return iW},default:function(){return iB}});var i,o,a=n(85893),r=n(67294),s=n(83481);let l=s.P`
  fragment FeatureFlagFragment on FeatureFlag {
    key
    value
  }
`;s.P`
  ${l}

  query FeatureFlag($preview: Boolean) {
    featureFlagCollection(limit: 10, preview: $preview) {
      items {
        ...FeatureFlagFragment
      }
    }
  }
`,n(37029);var d=n(97391);n(64969);let c=s.P`
  ${d.A}
  fragment NavigationLink on NavigationLink {
    sys {
      id
    }
    label
    icon {
      title
      description
      url
      height
      width
    }
    description
    tag
    link {
      ...Link
    }
  }
`,g=s.P`
  ${d.A}
  fragment NavigationFooterSection on NavigationFooterSection {
    link {
      ...Link
    }
    label
    displayOn
    stackWithNext
    navigationLinksCollection(limit: 20) {
      items {
        ...NavigationLink
      }
    }
  }
`;s.P`
  ${c}
  ${g}
  query FooterNavigation($locale: String!, $preview: Boolean) {
    navigationFooterSectionCollection(
      limit: 20
      order: weight_ASC
      locale: $locale
      preview: $preview
    ) {
      items {
        ...NavigationFooterSection
      }
    }
  }
`;let m=s.P`
  fragment PageSingle on PageSingle {
    type
  }
`;s.P`
  query PageSingleSlug {
    pageSingleCollection {
      items {
        type
        linkedFrom {
          pageCollection(limit: 1) {
            items {
              slug
            }
          }
        }
      }
    }
  }
`;var p=n(83947);let u=s.P`
  ${p.s}
  fragment CompoundCta on CompoundCta {
    sys {
      id
    }
    defaultButton {
      ...ComponentButton
    }
    loggedInButton {
      ...ComponentButton
    }
  }
`;var h=n(80290);let f=s.P`
  ${d.A}
  ${h.P}
  fragment NavItem on NavItem {
    label
    icon {
      ...ImageAsset
    }
    badgeText
    link {
      ...Link
    }
  }
`,x=s.P`
  ${d.A}
  fragment NavDetailedItem on NavDetailedItem {
    label
    description
    industry
    link {
      ...Link
    }
  }
`,b=s.P`
  fragment NavSecondaryDropdown on NavSecondaryDropdown {
    label
    link {
      ...Link
    }
    itemsCollection {
      items {
        ...NavItem
      }
    }
  }
`,C=s.P`
  ${d.A}
  ${f}
  ${x}
  ${b}
  fragment NavMenu on NavMenu {
    label
    link {
      ...Link
    }
    numberOfColumns
    itemsCollection {
      items {
        ...NavItem
        ...NavDetailedItem
      }
    }
    secondaryDropdown {
      ...NavSecondaryDropdown
    }
  }
`,y=s.P`
  ${C}
  ${u}
  fragment Nav on Nav {
    isLogoClickable
    backgroundColor
    itemsCollection {
      items {
        ...NavMenu
      }
    }
    customCtasCollection {
      items {
        ...CompoundCta
      }
    }
    staticLogoImage {
      url
    }
    logoAnimation {
      url
    }
  }
`;s.P`
  ${y}
  query GlobalNav($locale: String!, $preview: Boolean) {
    defaultNavCollection(limit: 1, locale: $locale, preview: $preview) {
      items {
        nav {
          ...Nav
        }
      }
    }
  }
`,s.P`
  ${y}
  query CustomNav($id: String!, $locale: String!, $preview: Boolean) {
    nav(id: $id, locale: $locale, preview: $preview) {
      ...Nav
    }
  }
`,n(44004);var v=n(29605);s.P`
  ${v.$}
  fragment BlogResource on BlogResource {
    sys {
      id
    }
    title
    blogResourceTitle
    marketoForm {
      ...MarketoForm
    }
  }
`;var j=n(85581);let w=s.P`
  ${h.P}
  ${p.s}
  ${j.d}
  fragment ComponentCard on ComponentCard {
    sys {
      id
    }
    header
    richtextSubheader {
      json
    }
    body
    media {
      ...Media
    }
    backgroundColor
    roundedImage
    ctasCollection(limit: 2) {
      items {
        ...ComponentButton
      }
    }
    condensedPadding
    contentAlignment
  }
`,P=s.P`
  ${p.s}
  ${j.d}
  fragment ComponentDetailCard on ComponentDetailCard {
    sys {
      id
    }
    media {
      ...Media
    }
    isRoundedImage
    imageSize
    padding
    backgroundColor
    bodyRichText {
      json
      links {
        entries {
          block {
            ...ComponentButton
          }
        }
      }
    }
  }
`;var k=n(16557);let $=s.P`
  fragment ComponentPlanButton on ComponentPlanButton {
    sys {
      id
    }
    signUpCtaButton {
      ...ComponentButton
    }
    downgradeCtaButton {
      ...ComponentButton
    }
    upgradeCtaButton {
      ...ComponentButton
    }
  }
`;var I=n(70197),S=n(2072);let T=s.P`
  fragment PlanCardFeature on PlanCardFeature {
    title
    description
    isUnavailable
    size
    color
    showIcon
  }
`,W=s.P`
  ${$}
  fragment Plan on Plan {
    sys {
      id
    }
    name
    planCode
    planButtons {
      ...ComponentPlanButton
    }
    labelText
    labelColor
    labelBackground
  }
`,B=s.P`
  ${p.s}
  ${T}
  ${I.n}
  ${S.Y}
  ${d.A}
  ${W}
  ${h.P}
  fragment PlanCard on PlanCard {
    sys {
      id
    }
    name
    subHeading {
      ...ComponentPlainTextBlock
    }
    plan {
      ...Plan
    }
    price {
      ...ComponentPrice
    }
    everythingPlus {
      json
    }
    featuresCollection(limit: 30) {
      items {
        ...PlanCardFeature
      }
    }
    learnMore {
      ...Link
    }
    buyNowCta {
      ...ComponentButton
    }
    image {
      ...ImageAsset
    }
    hideIfNotCurrentPlan
    type
  }
`,E=s.P`
  ${d.A}
  ${j.d}
  ${p.s}

  fragment ComponentPolaroid on ComponentPolaroid {
    sys {
      id
    }
    header
    preheader
    bodyText
    link {
      ...Link
    }
    meta
    footer
    labelText
    labelBackgroundColor
    backgroundColor
    overlayText
    overlayColor
    textAlignment
    fullWidthImage
    media {
      ...Media
    }
    ctasCollection(limit: 2) {
      items {
        ...ComponentButton
      }
    }
  }
`,A=s.P`
  fragment ComponentStatCard on ComponentStatCard {
    sys {
      id
    }
    stat
    body
    alignment
    statColor
  }
`,L=s.P`
  ${h.P}
  ${p.s}
  fragment ComponentTestimonial on ComponentTestimonial {
    sys {
      id
    }
    quote
    company
    logo {
      ...ImageAsset
    }
    avatar {
      ...ImageAsset
    }
    profileName
    position
    ctasCollection(limit: 2) {
      items {
        ...ComponentButton
      }
    }
    backgroundColor
    padding
    fontSize
  }
`,H=s.P`
  ${E}
  ${w}
  ${P}
  ${L}
  ${B}
  ${S.K}
  ${A}
  ${k.i}
  fragment ComponentCardList on ComponentCardList {
    sys {
      id
    }
    header
    subheader
    footer
    numCols
    backgroundColor
    padding
    alignment
    cardsCollection(limit: 12) {
      items {
        ...ComponentCard
        ...ComponentPolaroid
        ...ComponentDetailCard
        ...ComponentTestimonial
        ...PlanCard
        ...ComponentTextBlock
        ...ComponentStatCard
        ...ComponentEmbed
      }
    }
    isCarouselOnMobile
    gap
    smallerCardWidth
  }
`,O=s.P`
  ${p.s}
  fragment ComponentChecklist on ComponentChecklist {
    sys {
      id
    }
    listType
    listItemsCollection(limit: 10) {
      items {
        title
        description
        cta {
          ...ComponentButton
        }
      }
    }
    display
    iconColor
    padding
    backgroundColor
    listItemBackground
  }
`,R=s.P`
  ${S.K}
  fragment ComponentCollapsible on ComponentCollapsible {
    sys {
      id
    }
    component {
      ...ComponentTextBlock
    }
    backgroundColor
    expandLabel
    collapseLabel
    height
  }
`;s.P`
  ${p.s}
  fragment ComponentCtaBanner on ComponentCtaBanner {
    sys {
      id
    }
    bodyRichText {
      json
    }
    padding
    backgroundColor
    ctasCollection(limit: 2) {
      items {
        ...ComponentButton
      }
    }
  }
`,s.P`
  fragment ComponentCustomHtml on ComponentCustomHtml {
    sys {
      id
    }
    html
    script
  }
`,s.P`
  ${v.$}
  ${h.P}
  ${O}
  ${L}
  fragment ComponentDemoRequest on ComponentDemoRequest {
    sys {
      id
    }
    heading
    subHeading
    logosCollection {
      items {
        ...ImageAsset
      }
    }
    form {
      ...MarketoForm
    }
    experimentForm {
      ...MarketoForm
    }
    detailsHeading
    details {
      json
      links {
        entries {
          block {
            ...ComponentChecklist
          }
        }
      }
    }
    testimonial {
      ...ComponentTestimonial
    }
  }
`,s.P`
  fragment ComponentDriftChilipiper on ComponentDriftChilipiper {
    sys {
      id
    }
    router
    domain
  }
`;let Z=s.P`
  ${p.s}
  fragment CompoundTextInputWithButton on CompoundTextInputWithButton {
    sys {
      id
    }
    action
    inputLabel
    inputPlaceholder
    button {
      ...ComponentButton
    }
    hideField
  }
`,F=s.P`
  fragment CompoundTimer on CompoundTimer {
    sys {
      id
    }
    type
    datetime
    duration
  }
`;s.P`
  ${h.P}
  ${p.s}
  ${I.n}
  ${j.d}
  ${u}
  ${F}
  ${Z}

  fragment ComponentHero on ComponentHero {
    sys {
      id
    }
    preheader
    header
    subheader
    subheaderRichtext {
      json
      links {
        entries {
          inline {
            ...ComponentPrice
          }
          block {
            ...ComponentPrice
          }
        }
      }
    }
    endNotes
    backgroundColor
    featuredMedia {
      ...Media
    }
    logo {
      ...ImageAsset
    }
    imageAlign
    ctasCollection(limit: 4) {
      items {
        ...ComponentButton
        ...CompoundCta
        ...CompoundTimer
        ...CompoundTextInputWithButton
      }
    }
  }
`,s.P`
  ${h.P}
  fragment ComponentLogoBanner on ComponentLogoBanner {
    sys {
      id
    }
    header
    headerFontWeight
    backgroundColor
    logosCollection(limit: 20) {
      items {
        ...ImageAsset
      }
    }
    padding
    numberOfColumns
    titleAlignment
  }
`;let D=s.P`
  ${h.P}
  fragment ComponentLogoGrid on ComponentLogoGrid {
    sys {
      id
    }
    logosCollection(limit: 9) {
      items {
        ...ImageAsset
      }
    }
    padding
    backgroundColor
  }
`;var M=n(61187);let N=s.P`
  ${O}
  ${k.i}
  ${j.d}
  ${d.A}
  ${u}
  fragment ComponentMediaBlock on ComponentMediaBlock {
    sys {
      id
    }
    preheader
    header
    backgroundColor
    padding
    linkTo {
      ...Link
    }
    bodyRichText {
      json
      links {
        entries {
          block {
            ...ComponentChecklist
          }
        }
      }
    }
    mediaAsset {
      ...Media
    }
    fullWidthImage
    mediaAlign
    animated: animation
    ctasCollection(limit: 4) {
      items {
        ...ComponentButton
        ...CompoundCta
      }
    }
    boxShadowing
    logo {
      ...ImageAsset
    }
    mediaFirstOnMobile
  }
`,G=s.P`
  ${p.s}
  ${$}
  ${W}
  fragment PlanComparisonTable on PlanComparisonTable {
    sys {
      id
    }
    tableTitle
    plansCollection {
      items {
        ...Plan
      }
    }
    featuresCollection(limit: 20) {
      items {
        displayName
        featuresCollection(limit: 25) {
          items {
            title
            description
            tooltipText
            professionalPlan
            team3s: team3S
            businessPlan
            enterprise
          }
        }
      }
    }
    hideIfNotCurrentPlanCollection(limit: 5) {
      items {
        planCode
      }
    }
    showOwly
    collapsible
  }
`;s.P`
  fragment ReviewWidget on ReviewWidget {
    sys {
      id
    }
    trustRadiusId
    showHeader
  }
`;let U=s.P`
  ${h.P}
  ${p.s}
  ${I.n}
  fragment AccordionItem on AccordionItem {
    sys {
      id
    }
    title
    description {
      json
      links {
        entries {
          inline {
            ...ComponentPrice
          }
          block {
            ...ComponentPrice
          }
        }
      }
    }
    image {
      ...ImageAsset
    }
    cta {
      ...ComponentButton
    }
    defaultOpen
  }
`,q=s.P`
  ${U}
  ${p.s}
  fragment ComponentAccordionBlock on ComponentAccordionBlock {
    sys {
      id
    }
    title
    subtitle
    accordionItemsCollection(limit: 40) {
      items {
        ...AccordionItem
      }
    }
    ctasCollection(limit: 2) {
      items {
        ...ComponentButton
      }
    }
    backgroundColor
    mediaAlign
  }
`;var z=n(8353);let _=s.P`
  ${O}
  ${p.s}
  fragment ComponentSimpleSteps on ComponentSimpleSteps {
    sys {
      id
    }
    heading
    list {
      ...ComponentChecklist
    }
    cta {
      ...ComponentButton
    }
  }
`;s.P`
  ${q}
  ${H}
  ${D}
  ${N}
  ${S.K}
  ${p.s}
  ${O}
  ${_}
  ${z.j}
  ${j.d}
  fragment ComponentRow on ComponentRow {
    sys {
      id
    }
    columnOneCollection(limit: 5) {
      items {
        ...ComponentAccordionBlock
        ...ComponentMediaBlock
        ...ComponentTextBlock
        ...ComponentCardList
        ...ComponentLogoGrid
        ...ComponentButton
        ...ComponentChecklist
        ...ComponentSimpleSteps
        ...ComponentShare
        ...Media
      }
    }
    columnOneBackgroundColor
    columnTwoCollection(limit: 5) {
      items {
        ...ComponentAccordionBlock
        ...ComponentMediaBlock
        ...ComponentTextBlock
        ...ComponentCardList
        ...ComponentLogoGrid
        ...ComponentButton
        ...ComponentChecklist
        ...ComponentSimpleSteps
        ...ComponentShare
        ...Media
      }
    }
    columnTwoBackgroundColor
    columnOrder
    backgroundColor
    contentAlignment
    hasGap
    padding
  }
`,s.P`
  ${B}
  fragment ComponentSelectPlan on ComponentSelectPlan {
    sys {
      id
    }
    planCardsCollection {
      items {
        ...PlanCard
      }
    }
    preSelectedCard {
      sys {
        id
      }
    }
    backgroundColor
    padding
  }
`;let V=s.P`
  ${h.P}
  fragment SocialMediaFeedData on SocialMediaFeedData {
    sys {
      id
    }
    image {
      ...ImageAsset
    }
    caption
    socialMediaType
    createdAt
    feedLink
    handle
    avatar {
      ...ImageAsset
    }
  }
`;s.P`
  ${V}
  fragment SceneSocialMediaFeed on SceneSocialMediaFeed {
    sys {
      id
    }
    socialMediaFeedDataItemsCollection {
      items {
        ...SocialMediaFeedData
      }
    }
    numberOfColumns
  }
`;let Y=s.P`
  ${j.d}
  fragment Stack on Stack {
    sys {
      id
    }
    backgroundType
    backgroundColor
    backgroundMedia {
      ...Media
    }
  }
`;s.P`
  ${Y}
  ${j.d}
  ${H}
  ${M.o}
  ${S.K}
  fragment ComponentStacksBlock on ComponentStacksBlock {
    sys {
      id
    }
    underlayStack {
      ...Stack
    }
    backgroundStack {
      ...Stack
    }
    stackContent {
      ...ComponentCardList
      ...Media
      ...ComponentTextBlock
    }
    orientation
    lottie {
      ...ComponentLottieAnimation
    }
  }
`,s.P`
  ${d.A}

  fragment ComponentSubNav on ComponentSubNav {
    sys {
      id
    }
    alignment
    isSticky
    backgroundColor
    itemsCollection {
      items {
        ... on NavigationLink {
          label
          link {
            ...Link
          }
        }
      }
    }
  }
`;let Q=s.P`
  ${p.s}
  ${j.d}
  fragment BasicTextBlock on BasicTextBlock {
    sys {
      id
    }
    textAlignment
    bodyRichText {
      json
      links {
        entries {
          inline {
            ...Media
            ...ComponentButton
          }
          block {
            ...Media
          }
        }
      }
    }
  }
`;var J=n(22923);s.P`
  ${p.s}
  ${J.s}
  fragment ComponentContentGenerator on ComponentContentGenerator {
    sys {
      id
    }
    header
    description
    input1Label
    input1Placeholder
    input2Label
    input2Placeholder
    input3Label
    input3Placeholder
    dropdown1Label
    dropdown1Choices
    dropdown2Label
    dropdown2Choices
    dropdown3Label
    dropdown3Choices
    optionalInputs
    backgroundColor
    buttonLabel
    primaryCtaButton {
      ...ComponentButton
    }
    ctaButton {
      ...ComponentButton
    }
    loadingMessage
    modal {
      ...ComponentModal
    }
    gaTrackingId
  }
`;let X=s.P`
  ${p.s}
  ${h.P}
  fragment CompoundStatCard on CompoundStatCard {
    sys {
      id
    }
    stat
    body
    citation {
      ...ComponentButton
    }
    backgroundColor
    logo {
      ...ImageAsset
    }
  }
`,K=s.P`
  ${X}
  fragment CompoundContentList on CompoundContentList {
    sys {
      id
    }
    columns
    contentCollection {
      items {
        ...CompoundStatCard
      }
    }
    backgroundColor
  }
`,ee=s.P`
  ${j.d}
  fragment CompoundQuote on CompoundQuote {
    sys {
      id
    }
    quote
    company
    logo {
      ...Media
    }
    avatar {
      ...Media
    }
    profileName
    jobTitle
  }
`,et=s.P`
  ${p.s}
  fragment StaticTool on StaticTool {
    sys {
      id
    }
    type
    cta {
      ...ComponentButton
    }
    backgroundColor
  }
`,en=s.P`
  fragment Spacer on Spacer {
    sys {
      id
    }
    backgroundColor
  }
`,ei=s.P`
  ${p.s}
  ${j.d}
  ${v.$}
  ${Q}
  ${en}
  fragment FunctionalStickyContent on FunctionalStickyContent {
    sys {
      id
    }
    contentCollection(limit: 10) {
      items {
        ...ComponentButton
        ...Media
        ...MarketoForm
        ...BasicTextBlock
        ...Spacer
      }
    }
  }
`,eo=s.P`
  ${j.d}
  ${p.s}
  ${Q}
  ${w}
  ${E}
  fragment CellComponents on Entry {
    ...Media
    ...ComponentButton
    ...ComponentCard
    ...BasicTextBlock
    ...ComponentPolaroid
  }
`,ea=s.P`
  ${eo}
  fragment HorizontalCell on HorizontalCell {
    sys {
      id
    }
    contentCollection {
      items {
        ...CellComponents
      }
    }
    backgroundColor
  }
`,er=s.P`
  ${eo}
  fragment VerticalCell on VerticalCell {
    sys {
      id
    }
    contentCollection {
      items {
        ...CellComponents
      }
    }
    backgroundColor
    mediaAlignment
  }
`;s.P`
  ${er}
  ${ea}
  ${j.d}
  ${Q}
  ${en}
  ${ei}
  fragment Columns on Columns {
    sys {
      id
    }
    contentCollection {
      items {
        ...Media
        ...BasicTextBlock
        ...VerticalCell
        ...HorizontalCell
        ...Spacer
        ...FunctionalStickyContent
      }
    }
    numberOfColumns
    backgroundColor
  }
`,s.P`
  fragment ComponentCompetitorAnalysis on ComponentCompetitorAnalysis {
    sys {
      id
    }
    firstColumnHeader
    firstColumnList
    secondColumnHeader
    secondColumnList
    backgroundColor
  }
`;let es=s.P`
  ${p.s}
  ${F}
  fragment CompoundBodyContent on CompoundBodyContent {
    sys {
      id
    }
    heading
    body1 {
      json
    }
    list
    body2 {
      json
    }
    ctasCollection(limit: 2) {
      items {
        ...ComponentButton
        ...CompoundTimer
      }
    }
    backgroundColor
  }
`,el=s.P`
  ${es}
  ${j.d}
  fragment CompoundCard on CompoundCard {
    sys {
      id
    }
    bodyContent {
      ...CompoundBodyContent
    }
    media {
      ...Media
    }
    alignment
    backgroundColor
  }
`,ed=s.P`
  ${d.A}
  ${p.s}
  fragment CompoundPlanCard on CompoundPlanCard {
    sys {
      id
    }
    name
    planCode
    pricingInterval
    ctaButton {
      ...ComponentButton
    }
    offerButton {
      ...ComponentButton
    }
    largeFeatures
    everythingPlus
    smallFeatures
    learnMoreLinkRef {
      ...Link
    }
    featuredLabel
  }
`,ec=s.P`
  ${j.d}
  ${ee}
  ${es}
  ${ed}
  ${el}
  ${Q}
  ${et}
  ${K}
  ${v.$}

  fragment SceneContentBlock on SceneContentBlock {
    sys {
      id
    }
    contentCollection {
      items {
        ...CompoundBodyContent
        ...CompoundQuote
        ...CompoundPlanCard
        ...CompoundCard
        ...BasicTextBlock
        ...StaticTool
        ...CompoundContentList
        ...MarketoForm
      }
    }
    media {
      ...Media
    }
    mediaAlignment
    backgroundColor
  }
`;s.P`
  ${X}
  ${ed}
  ${el}
  ${ee}
  ${ei}
  ${et}
  ${K}
  fragment SceneContentList on SceneContentList {
    sys {
      id
    }
    numberOfColumns
    cardsCollection {
      items {
        ...CompoundStatCard
        ...CompoundPlanCard
        ...CompoundCard
        ...CompoundQuote
        ...FunctionalStickyContent
        ...StaticTool
        ...CompoundContentList
      }
    }
    backgroundColor
  }
`,s.P`
  ${j.d}
  ${p.s}
  ${Z}
  ${F}
  fragment SceneHero on SceneHero {
    sys {
      id
    }
    header
    body {
      json
    }
    media {
      ...Media
    }
    mobileMedia {
      ...Media
    }
    ctasCollection(limit: 2) {
      items {
        ...ComponentButton
        ...CompoundTextInputWithButton
        ...CompoundTimer
      }
    }
    backgroundColor
    mediaAlignment
  }
`;var eg=n(59910);p.s,k.i,M.o,v.$,z.j,S.K,s.P`
  query PageCustom(
    $id: String!
    $locale: String!
    $skip: Int
    $limit: Int
    $preview: Boolean
  ) {
    pageCustom(id: $id, locale: $locale, preview: $preview) {
      componentsCollection(skip: $skip, limit: $limit) {
        total
        items {
          ... on Entry {
            sys {
              id
            }
          }
        }
      }
    }
  }
`;var em=n(65745);let ep=s.P`
  ${h.P}
  fragment Person on Person {
    firstName
    lastName
    jobTitle
    company
    facebookLink
    twitterLink
    linkedinLink
    socialLinkText
    bio {
      json
    }
    image {
      ...ImageAsset
    }
  }
`,eu=s.P`
  ${v.$}
  ${ep}
  ${h.P}

  fragment Event on Event {
    title
    subtitle
    description
    details {
      json
      links {
        entries {
          block {
            ...ImageAsset
          }
        }
      }
    }
    marketo: marketoForm {
      ...MarketoForm
    }
    startDate
    endDate
    type
    location
    googleMaps
    mapsLocation
    authorsCollection {
      items {
        ...Person
      }
    }
  }
`,eh=s.P`
  ${eu}

  fragment PageEvent on PageEvent {
    event {
      ...Event
    }
  }
`;s.P`
  ${eh}
  query PageEvent($id: String!, $locale: String, $preview: Boolean) {
    pageEvent(id: $id, locale: $locale, preview: $preview) {
      ...PageEvent
    }
  }
`;var ef=n(74129),ex=n(86437),eb=n(14812),eC=n(964),ey=n(18583),ev=n(15214),ej=n(52376),ew=n(68111),eP=n(88903),ek=n(49533),e$=n(81853),eI=n(91920),eS=n(85558),eT=n(65556),eW=n(19215),eB=n(77760),eE=n(11188),eA=n(27105),eL=n(93275),eH=n(41017),eO=n(96181);let eR="MarketoFormAside-request-demo",eZ=eC.ZP.p.withConfig({componentId:"sc-1e1a027b-0"})(["letter-spacing:0.08em;font-weight:",";text-transform:uppercase;"],eA.cp.fontWeight.bold),eF=e=>{let{type:t,locale:n,thankYouBody:i}=e,{t:o}=(0,eb.$G)(),r={"fr-FR":{formId:"3302",campaignId:"701a0000002UhU7"},"de-DE":{formId:"3885",campaignId:"701a0000002UhUN"},"es-ES":{formId:"3898",campaignId:"701a0000002UhUb"},"pt-BR":{formId:"4508",campaignId:"701a0000002UhUW"},"it-IT":{formId:"9615",campaignId:"701a0000002VVOX"}}[n]||{formId:"15143",campaignId:"701a0000002UhTx"},s=o("event"===t?"Thank you for registering for the recording":"Thank you for registering for the webinar");return(0,a.jsx)(eO.oe,{backgroundColor:"nocturn",columns:"1",children:(0,a.jsxs)("div",{children:[(0,a.jsx)(eZ,{children:s}),i||(0,a.jsxs)("p",{children:[s,","," ",o("you will receive an email with a personalized link shortly.")]}),(0,a.jsx)("hr",{}),(0,a.jsx)(ew.H2,{children:o("Ready to take the next step toward becoming a social business?")}),(0,a.jsx)("p",{children:o("Request a demo now and see how Hootsuite Enterprise can help you drive business-wide results from your social outreach.")}),(0,a.jsx)(eH.zx,{"data-target":`#${eR}`,children:o("Request a Demo")}),(0,a.jsx)(e$.u,{heading:o("Request a Demo"),id:eR,children:(0,a.jsx)(eT.r,{marketoFormIds:[r.formId],staticCampaignId:r.campaignId,successMessage:(0,a.jsxs)("div",{children:[(0,a.jsx)(ew.H3,{children:o("Demo Request Received")}),(0,a.jsx)("p",{children:o("Thanks for your interest in Hootsuite Enterprise. An Enterprise Development Representative will be in touch shortly to schedule your interactive demo.")})]})})})]})})},eD=eC.ZP.div.withConfig({componentId:"sc-3d850813-0"})(["display:grid;grid-gap:"," ",";grid-template-rows:auto;grid-template-columns:1fr;",""],eA.W0.spacing6,eA.W0.spacing5,eL.Dp.md`
    order: 1;
    grid-template-columns: 65% 1fr;
  `),eM=eC.ZP.div.withConfig({componentId:"sc-3d850813-1"})(["padding:"," "," "," 0;order:2;",""],eA.W0.spacing8,eA.W0.spacing8,eA.W0.spacing8,eL.Dp.md`
    order: 1;
  `),eN=eC.ZP.div.withConfig({componentId:"sc-3d850813-2"})(["order:1;"," ",""],e=>{let{hideForm:t}=e;return t&&(0,eC.iv)(["display:none;"])},eL.Dp.md`
    order: 2;
  `),eG=eC.ZP.div.withConfig({componentId:"sc-3d850813-3"})(["background-color:",";position:relative;box-shadow:",";",""],eA.O9.white,eA.q.shadow20,e=>{let{moveFormDown:t}=e;return(0,eC.iv)(["",""],eL.Dp.md`
      margin-top: ${t?"-3.75rem":"3.3rem"};
    `)}),eU=eC.ZP.div.withConfig({componentId:"sc-3d850813-4"})(["background-color:",";color:",";text-align:center;padding:"," ",";*{margin:0;font-size:1.5rem;}"],eA.O9.spruce,eA.O9.white,eA.W0.spacing3,eA.W0.spacing6),eq=eC.ZP.div.withConfig({componentId:"sc-3d850813-5"})(["padding-bottom:0;button[type='submit']{width:100%;}"]),ez=e=>{let{body:t,formHeaderText:n,marketo:i,locale:o,type:s,thankYouBody:l,moveFormDown:d=!0,...c}=e,[g,m]=(0,r.useState)(!1);return(0,a.jsxs)(a.Fragment,{children:[g&&(0,a.jsx)(eF,{type:s,locale:o,thankYouBody:l}),(0,a.jsx)(eW.Ej,{...c,children:(0,a.jsxs)(eD,{children:[(0,a.jsx)(eM,{children:t}),(0,a.jsx)(eN,{hideForm:g,children:(0,a.jsxs)(eG,{moveFormDown:d,children:[(0,a.jsx)(eU,{children:(0,a.jsx)(ew.H3,{children:n})}),(0,a.jsx)(eq,{children:(0,a.jsx)(eE.T,{...i,onSuccess:function(){var e;null===(e=i.onSuccess)||void 0===e||e.call(i),("webinar-on-demand"===s||"event"===s||"webinar-live"===s)&&m(!0)}})})]})})]})})]})};var e_=n(75821),eV=n(55489),eY=n(24645);let eQ="demoRequestModal",eJ=(0,eC.ZP)(eW.Ej).withConfig({componentId:"sc-a3002feb-0"})(["padding:"," 0;"],eA.W0.spacing8),eX=eC.ZP.div.withConfig({componentId:"sc-a3002feb-1"})(["font-size:1.25rem;"]),eK=eC.ZP.div.withConfig({componentId:"sc-a3002feb-2"})(["font-size:1.25rem;"]),e0=eC.ZP.div.withConfig({componentId:"sc-a3002feb-3"})(["font-size:1.25rem;"]),e1=(0,eC.ZP)(ek.JO).withConfig({componentId:"sc-a3002feb-4"})(["margin-right:",";vertical-align:bottom;"],eA.W0.spacing2),e2=(0,eC.ZP)(eW.Ej).withConfig({componentId:"sc-a3002feb-5"})(["border-top:1px solid ",";border-bottom:1px solid ",";padding-top:",";padding-bottom:",";"],eA.O9.nocturn50,eA.O9.nocturn50,eA.W0.spacing3,eA.W0.spacing3),e5=(0,eC.ZP)(eW.Ej).withConfig({componentId:"sc-a3002feb-6"})(["border-top:1px solid ",";border-bottom:1px solid ",";margin-top:",";margin-bottom:",";padding-top:",";padding-bottom:",";"],eA.O9.nocturn50,eA.O9.nocturn50,eA.W0.spacing8,eA.W0.spacing8,eA.W0.spacing8,eA.W0.spacing8),e3={renderNode:{[ex.INLINES.HYPERLINK]:function(e,t){return(0,a.jsx)("a",{href:e.data.uri,target:"_blank",rel:"noreferrer",children:t})}}},e8=s.P`
  fragment HelpTopic on HelpTopic {
    title
    description
    url
  }
`;s.P`
  ${e8}
  query PageHelp($preview: Boolean, $locale: String!) {
    pageHelpCollection(preview: $preview, locale: $locale) {
      items {
        helpTopicsCollection {
          items {
            ...HelpTopic
          }
        }
      }
    }
  }
`;var e4=n(25675),e9=n.n(e4),e7=n(4298),e6=n.n(e7),te=n(43825),tt=n(27220),tn=n(76433),ti=n(64521),to=n(24219),ta=n(5152),tr=n.n(ta);let ts={RESOURCES:"Resources",CHANGELOG:"Changelog",EVENTS:"Events",PRESS_RELEASES:"Press Releases",WEBINARS:"Webinars"};ts.RESOURCES,tr()(()=>Promise.resolve().then(n.bind(n,3823)),{loadableGenerated:{webpack:()=>[3823]}}),ts.CHANGELOG,tr()(()=>Promise.resolve().then(n.bind(n,36959)),{loadableGenerated:{webpack:()=>[36959]}}),ts.EVENTS,tr()(()=>Promise.resolve().then(n.bind(n,71710)),{loadableGenerated:{webpack:()=>[71710]}}),ts.PRESS_RELEASES,tr()(()=>Promise.resolve().then(n.bind(n,63494)),{loadableGenerated:{webpack:()=>[63494]}}),ts.WEBINARS,tr()(()=>Promise.resolve().then(n.bind(n,26736)),{loadableGenerated:{webpack:()=>[26736]}});var tl=n(23279),td=n.n(tl),tc=n(49377),tg=n(86271);function tm(){let e=navigator.language.toLocaleLowerCase();return e.startsWith("pt")?"pt-br":e.startsWith("en")?"en-us":e}let tp=eC.ZP.div.withConfig({componentId:"sc-5499ff2e-0"})(["display:flex;justify-content:start;padding-bottom:",";"],eA.W0.spacing4),tu=eC.ZP.div.withConfig({componentId:"sc-5499ff2e-1"})(["max-width:44rem;width:100%;svg{position:absolute;width:1rem;margin-top:",";margin-right:",";margin-left:",";}form{width:100%;}"],eA.W0.spacing4,eA.W0.spacing2,eA.W0.spacing2),th=eC.ZP.input.withConfig({componentId:"sc-5499ff2e-2"})(["max-width:44rem;width:100%;border:1px solid ",";font-size:1.2rem;padding-top:",";padding-bottom:",";padding-left:",";min-height:3.1rem;border-bottom:4px solid transparent;transition:border-bottom 0.13s ease-out;font-family:inherit;&::placeholder{color:",";width:100%;}&:focus{outline:none;border-bottom:4px solid ",";}&::-webkit-search-cancel-button,&::-webkit-search-decoration{appearance:none;}"],eA.O9.nocturn,eA.W0.spacing2,eA.W0.spacing2,eA.W0.spacing8,eA.O9.nocturn,eA.O9.jade),tf=(0,eC.vJ)([".st-default-autocomplete > .st-autocomplete-results .st-ui-result .st-ui-type-heading{font-family:",";color:"," !important;em{background-color:"," !important;}}"],eA.cp.font.primary,eA.O9.lake,eA.O9.tea),tx=td()(tg.E,500),tb=e=>{let{placeholder:t,searchURL:n=`https://help.hootsuite.com/hc/${tm()}/search?`,swiftypeOn:i=!1}=e;(0,r.useEffect)(()=>{if(!0===i&&("en-us"===tm()||"en"===tm())){let e=document.createElement("script");return e.id="swiftypeScript",e.async=!0,e.type="text/javascript",e.text=`(function(w,d,t,u,n,s,e){w['SwiftypeObject']=n;w[n]=w[n]||function(){
        (w[n].q=w[n].q||[]).push(arguments);};s=d.createElement(t);
        e=d.getElementsByTagName(t)[0];s.async=1;s.src=u;s.id='stScript';e.parentNode.insertBefore(s,e);
        })(window,document,'script','//s.swiftypecdn.com/install/v2/st.js','_st');
    
        _st('install','XPi1CNU3b8jp3p6z-3g6','2.0.0');`,document.body.appendChild(e),()=>{var t;delete window._st,document.body.removeChild(e),null===(t=document.getElementById("stScript"))||void 0===t||t.remove(),document.querySelectorAll(".st-injected-content-generated").forEach(e=>e.remove())}}},[i]);let[o,s]=(0,r.useState)(!1),[l,d]=(0,r.useState)(!1),[c,g]=(0,r.useState)(!1),m=(0,r.useId)(),p=(0,r.useId)(),u=(0,r.useId)(),h=(0,r.useId)(),{t:f}=(0,eb.$G)(),x=(0,r.useCallback)(e=>{0===e?tx(f("No results available")):tx(f("{{number}} search results available. Keyboard users, use up and down arrows to review and enter to select. Touch device users, explore by touch or with swipe gestures.",{number:e}))},[f]);return(0,r.useEffect)(()=>{let e=new MutationObserver(()=>{document.querySelector(".st-default-autocomplete")&&(s(!0),e.disconnect())});return e.observe(document.body,{childList:!0}),()=>e.disconnect()},[]),(0,r.useEffect)(()=>{if(!o)return;let e=document.querySelector(".st-default-autocomplete");if(!e)return;let t=new MutationObserver(t=>{d("none"!==e.style.display);let n=document.querySelector(".st-query-present");if(n){let e=n.children.length;n.id=m,n.role="listbox";let i=e=>e.classList.contains("st-keyboard-active-item");t.forEach(t=>{if("childList"===t.type&&x(e),t.target===n&&n.querySelectorAll("a").forEach((t,n)=>{t.setAttribute("role","option"),t.setAttribute("tabindex","-1"),t.setAttribute("aria-posinset",`${n+1}`),t.setAttribute("aria-setsize",e.toString())}),"A"===t.target.nodeName){let e=t.target,n=i(e);n?e.setAttribute("id",h):e.removeAttribute("id"),e.setAttribute("aria-selected",n?"true":"false")}}),g(Array.from(n.querySelectorAll("a")).some(i))}});return t.observe(e,{attributes:!0,childList:!0,subtree:!0,attributeFilter:["class"]}),()=>{t.disconnect()}},[o,m,h,x]),(0,a.jsxs)(tp,{children:[(0,a.jsx)(tf,{}),(0,a.jsxs)(tu,{children:[(0,a.jsx)(tc.r,{"aria-hidden":"true"}),(0,a.jsxs)("form",{action:n,method:"get",children:[(0,a.jsx)(tn.T,{children:(0,a.jsx)("label",{id:u,htmlFor:p,children:f("hootsuite help search bar")})}),(0,a.jsx)(th,{placeholder:t,name:"query",id:p,type:"search",className:"st-hs-search-input",autoComplete:"off",role:"combobox","aria-autocomplete":"list","aria-expanded":l,"aria-owns":m,"aria-controls":m,"aria-labelledby":u,"aria-activedescendant":c?h:void 0})]})]})]})};var tC=n(23416),ty=n(67773),tv=n(97293);let tj=(0,eC.ZP)(ew.H1).attrs({forwardedAs:"h3"}).withConfig({componentId:"sc-4fd4bc00-0"})(["text-align:center;"]),tw=eC.ZP.div.withConfig({componentId:"sc-4fd4bc00-1"})(["a{font-weight:",";color:",";}align-items:center;padding-bottom:",";display:flex;gap:",";"],eA.cp.fontWeight.bold,eA.O9.spring,eA.W0.spacing8,eA.W0.spacing1),tP=eC.ZP.div.withConfig({componentId:"sc-4fd4bc00-2"})(["display:flex;flex-direction:row;justify-content:space-evenly;img{width:2rem;height:2rem;margin-top:",";}div{display:flex;flex-direction:column;margin-left:",";font-size:1.2rem;max-width:80%;}"],eA.W0.spacing4,eA.W0.spacing5),tk=eC.ZP.div.withConfig({componentId:"sc-4fd4bc00-3"})(["text-align:center;a{color:white;}"]),t$=eC.ZP.div.withConfig({componentId:"sc-4fd4bc00-4"})(["display:flex;flex-direction:row;justify-content:space-around;margin-top:",";a{display:flex;flex-direction:column;align-items:center;font-size:1.2rem;text-decoration:none;svg{margin-bottom:",";fill:white;}}a:hover{text-decoration:underline;text-decoration-thickness:2px;}div{","}"],eA.W0.spacing12,eA.W0.spacing2,eL.to.md`
      font-size: ${eA.cp.fontSize.small};
    `),tI=(0,eC.ZP)(ey.C).withConfig({componentId:"sc-4fd4bc00-5"})(["div{padding-top:0;}"]),tS=(0,eC.ZP)(tt.Hn).withConfig({componentId:"sc-4fd4bc00-6"})(["div{h4{font-size:1.3rem;}}"]),tT=eC.ZP.ol.withConfig({componentId:"sc-4fd4bc00-7"})(["padding-inline-start:20px;li{padding-left:",";}"],eA.W0.spacing1),tW=eC.ZP.ul.withConfig({componentId:"sc-4fd4bc00-8"})(["list-style-type:none;padding-inline-start:0;li:not(:last-child){margin-bottom:",";}"],eA.W0.spacing4);s.P`
  ${B}
  ${G}
  query CreatePlansPage($id: String!, $locale: String, $preview: Boolean) {
    pagePlans(id: $id, locale: $locale, preview: $preview) {
      heading
      paywallHeadingsCollection(limit: 30) {
        items {
          heading
          description {
            json
          }
          paywallQuery
        }
      }
      action
      planCardsCollection(limit: 10) {
        items {
          ...PlanCard
        }
      }
      planComparisonTable {
        ...PlanComparisonTable
      }
      linkedFrom {
        pageCollection(limit: 1) {
          items {
            sys {
              id
            }
            slug
          }
        }
      }
    }
  }
`,s.P`
  query PlansPageComponents($id: String!, $locale: String, $preview: Boolean) {
    pagePlans(id: $id, locale: $locale, preview: $preview) {
      componentsCollection {
        items {
          ... on Entry {
            sys {
              id
            }
          }
        }
      }
    }
  }
`,s.P`
  query PlansPageSlugs($locale: String!) {
    pagePlansCollection {
      items {
        action
        linkedFrom {
          pageCollection {
            items {
              slug(locale: $locale)
            }
          }
        }
      }
    }
  }
`;var tB=n(28097);let tE=s.P`
  ${j.d}
  fragment PagePressRelease on PagePressRelease {
    description {
      json
      links {
        entries {
          block {
            ...Media
          }
          inline {
            ...Media
          }
        }
      }
    }
    title
    type
    date
    aboutUs {
      json
    }
    contactUs {
      json
    }
  }
`;s.P`
  ${tE}
  query PagePressRelease($id: String!, $locale: String!, $preview: Boolean) {
    pagePressRelease(id: $id, locale: $locale, preview: $preview) {
      ...PagePressRelease
    }
  }
`;let tA=eC.ZP.div.withConfig({componentId:"sc-c6d4658b-0"})(["border-top:1px solid ",";border-bottom:1px solid ",";margin-top:",";margin-bottom:",";padding-top:",";padding-bottom:",";"],eA.O9.nocturn50,eA.O9.nocturn50,eA.W0.spacing4,eA.W0.spacing8,eA.W0.spacing2,eA.W0.spacing1),tL=eC.ZP.div.withConfig({componentId:"sc-c6d4658b-1"})(["font-size:1.25rem;"]),tH=(0,eC.ZP)(ew.H5).attrs({forwardedAs:"h1"}).withConfig({componentId:"sc-c6d4658b-2"})([""]);var tO=n(95229),tR=n(72510);let tZ=null;async function tF(){let{preview:e}=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};return e||"/preview"===window.location.pathname?(0,tR.N)().then(e=>(0,tO.createClient)({space:"ta4ffdi8h2om",accessToken:"WX74dtSUUTmjnBrgw3tgp40nxHjD0Z40LGhRVJGSf4c",environment:e,host:"preview.contentful.com"})):(null==tZ&&(tZ=(0,tR.N)().then(e=>(0,tO.createClient)({space:"ta4ffdi8h2om",accessToken:"gEjXEbA3F-TJ-8rO_NWmrnYIVWhy0YaE9F65gKa82-c",environment:e}))),tZ)}async function tD(e,t){let{locale:n,preview:i}=t,o=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{},a=await tF({preview:i}),r=`fields.${n.replace("-","_")}`,{items:s}=await a.getEntries({content_type:"page",select:["sys.id"],[r]:!0,"fields.page.sys.contentType.sys.id":e,...o}),l=s.map(e=>e.sys.id),{items:d}=await a.withoutUnresolvableLinks.getEntries({content_type:"page",locale:n,include:o.include??2,"sys.id[in]":l,order:o.order,limit:o.limit??100});return d}let tM=s.P`
  ${p.s}
  ${d.A}
  ${L}
  ${A}
  ${j.d}
  ${d.A}
  fragment CaseStudyTemplateItem on CaseStudyTemplate {
    sys {
      id
    }

    indexPageTitle
    indexPageImage {
      ...Media
    }

    heroLogo {
      title
      description
      url
    }
    heroTitle
    heroIntroCopy {
      json
      links {
        entries {
          inline {
            ...Media
          }
          block {
            ...Media
          }
        }
      }
    }
    heroCtasCollection(limit: 2) {
      items {
        ...ComponentButton
      }
    }
    heroImage {
      ...Media
    }

    spotlightMediaTitle
    spotlightMedia {
      ...Media
    }

    statsTitle
    statsCardsCollection(limit: 3) {
      items {
        ...ComponentStatCard
      }
    }
    statsCtasCollection(limit: 2) {
      items {
        ...ComponentButton
      }
    }

    intro1Title
    intro1Body {
      json
      links {
        entries {
          inline {
            ...Media
          }
          block {
            ...Media
          }
        }
      }
    }
    intro2Title
    intro2Body {
      json
      links {
        entries {
          inline {
            ...Media
          }
          block {
            ...Media
          }
        }
      }
    }

    introMedia {
      ...Media
    }

    stickySectionHeading
    productsUsed

    paragraph1Title
    paragraph1Body {
      json
      links {
        entries {
          inline {
            ...Media
          }
          block {
            ...Media
          }
        }
      }
    }
    paragraph2Title
    paragraph2Body {
      json
      links {
        entries {
          inline {
            ...Media
          }
          block {
            ...Media
          }
        }
      }
    }
    paragraph3Title
    paragraph3Body {
      json
      links {
        entries {
          inline {
            ...Media
          }
          block {
            ...Media
          }
        }
      }
    }

    stickyMediaTitle
    stickyMediaBody {
      json
      links {
        entries {
          inline {
            ...Media
          }
          block {
            ...Media
          }
        }
      }
    }
    stickyMediaImage {
      ...Media
    }
    stickyMediaCtasCollection(limit: 2) {
      items {
        ...ComponentButton
      }
    }

    whatsNextTitle
    whatsNextBody {
      json
      links {
        entries {
          inline {
            ...Media
          }
          block {
            ...Media
          }
        }
      }
    }

    testimonial {
      ...ComponentTestimonial
    }

    paragraph4Title
    paragraph4Body {
      json
      links {
        entries {
          inline {
            ...Media
          }
          block {
            ...Media
          }
        }
      }
    }

    relatedCaseStudiesTitle
    relatedCaseStudiesCollection {
      items {
        slug
        page {
          ... on PageResource {
            resource {
              ... on CaseStudyTemplate {
                name
                indexPageImage {
                  ...Media
                }
                indexPageTitle
                industry
              }
            }
          }
        }
      }
    }

    category
    industry
  }
`,tN=s.P`
  ${O}
  ${v.$}

  ${ec}
  fragment Resource on Resource {
    title
    description
    bodyTitle
    details {
      json
      links {
        entries {
          block {
            ...ComponentChecklist
          }
        }
      }
    }
    image {
      ...ImageAsset
    }
    heroImage {
      ...ImageAsset
    }
    category
    industry
    marketo: marketoForm {
      ...MarketoForm
    }
    marketoFormHeader
    sys {
      id
    }
    learningsList

    footerContentBlock {
      ...SceneContentBlock
    }
  }
`,tG=s.P`
  ${tN}
  ${tM}

  fragment PageResource on PageResource {
    resource {
      ...Resource
      ...CaseStudyTemplateItem
    }
    template
    componentsCollection(limit: 20) {
      items {
        ... on Entry {
          sys {
            id
          }
        }
      }
    }
  }
`;s.P`
  ${tG}
  query PageResource($id: String!, $locale: String!, $preview: Boolean) {
    pageResource(id: $id, locale: $locale, preview: $preview) {
      ...PageResource
    }
  }
`;var tU=n(52495),tq=n(42768),tz=n(41152),t_=n(59484),tV=n(34130),tY=n(35564),tQ=n(41891),tJ=n(56249),tX=n(7304);let tK=(0,eC.ZP)(eI.$).withConfig({componentId:"sc-dd844c22-0"})(["text-align:center;"]),t0=eC.ZP.div.withConfig({componentId:"sc-dd844c22-1"})([""," width:100%;border:2px solid ",";padding:"," "," ",";"],eL.Dp.lg`
  min-height: 180px;
  max-width: 500px;
  `,eA.O9.nocturn,eA.W0.spacing8,eA.W0.spacing12,eA.W0.spacing2),t1=(0,eC.ZP)(ew.H4).attrs({forwardedAs:"h3"}).withConfig({componentId:"sc-dd844c22-2"})(["",""],eL.Dp.lg`
  min-height: 150px;
  `),t2=eC.ZP.div.withConfig({componentId:"sc-dd844c22-3"})(["margin:",";"," display:flex;justify-content:center;align-items:center;"],eA.W0.spacing6,eL.Dp.lg`
    height: 180px;
  `),t5=(0,eC.ZP)(tJ.p).withConfig({componentId:"sc-dd844c22-4"})(["object-fit:contain;max-height:180px;max-width:260px;padding-bottom:",";"],eA.W0.spacing4),t3=(0,eC.ZP)(eH.zx).withConfig({componentId:"sc-dd844c22-5"})(["width:100%;padding-bottom:",";"],eA.W0.spacing4),t8=e=>{let{relatedCaseStudiesTitle:t,relatedCaseStudiesCollection:n,pageContext:i}=e,{t:o}=(0,eb.$G)(),r=(0,tX.bU)();return(0,a.jsxs)(tK,{padding:"default",children:[(0,a.jsx)(ew.H2,{children:t}),(0,a.jsx)(ey.C,{numCols:3,alignment:"left",children:n.items.map((e,t)=>{var n,i;if((null==e?void 0:null===(n=e.page)||void 0===n?void 0:n.__typename)==="PageResource"&&(null===(i=e.page.resource)||void 0===i?void 0:i.__typename)==="CaseStudyTemplate"&&e.page.resource.indexPageImage&&e.page.resource.indexPageTitle){let n=e.page.resource,i=(0,tY.c)(n.indexPageImage);return(0,a.jsxs)(t0,{children:[(0,a.jsx)(t2,{children:i&&(0,a.jsx)(t5,{...i})}),n.indexPageTitle&&(0,a.jsx)(t1,{alignment:"left",children:n.indexPageTitle}),(0,a.jsx)(t3,{buttonType:eH.qh.PRIMARY,href:(0,eg.XW)(r,e.slug),children:o("Read the full story")}),n.industry&&(0,a.jsxs)(ne,{children:[(0,a.jsx)(ek.JO,{icon:ek.Qy.paperclip,size:ek.Uy.xs,fill:"transparent"}),(0,a.jsx)("div",{children:n.industry})]})]},t)}})}),(0,a.jsx)(eH.zx,{buttonType:eH.qh.TEXT,href:i.singlePageUrls[ts.RESOURCES],children:o("View all case studies")})]})},t4={Enterprise:"/plans/enterprise","Hootsuite Enterprise":"/plans/enterprise",Business:"/plans/business","Hootsuite Business":"/plans/business",Team:"/plans/team","Hootsuite Team":"/plans/team",Professional:"/plans/professional","Hootsuite Professional":"/plans/professional",Impact:"/products/impact",Insights:"/products/insights","Hootsuite Insights Powered by Brandwatch":"/products/insights",Amplify:"/products/amplify","Hootsuite Amplify":"/products/amplify",Sparkcentral:"/products/sparkcentral","Sparkcentral by Hootsuite":"/products/sparkcentral","Hootsuite Advertising":"/platform/advertising","Hootsuite Analytics":"/platform/analytics",Talkwalker:"https://apps.hootsuite.com/apps/talkwalker",TINT:"https://apps.hootsuite.com/apps/tint",Brandwatch:"/pages/brandwatch",Proofpoint:"https://help.hootsuite.com/hc/en-us/articles/1260804249450-Add-publishing-security-with-Proofpoint",Adobe:"https://apps.hootsuite.com/categories/adobe",Infomedia:"https://infomedia.org/hootsuite/",AWS:"/partners/aws","Inbox Management":"/platform/engagement","Advanced Analytics":"/products/advanced-analytics",UpContent:"https://apps.hootsuite.com/apps/upcontent",Brolly:"https://apps.hootsuite.com/apps/brolly"};var t9=n(23991);let t7=(0,eC.ZP)(eI.$).withConfig({componentId:"sc-5ebc4839-0"})(["text-align:center;"]),t6=eC.ZP.div.withConfig({componentId:"sc-5ebc4839-1"})(["",""],e=>{let{alignment:t}=e;return`
    ${t===tz.v.CENTER&&"justify-content: center;"}
    ${t===tz.v.RIGHT&&"justify-content: right;"}
    ${t===tz.v.LEFT&&"text-align: left;"}
  `}),ne=eC.ZP.div.withConfig({componentId:"sc-5ebc4839-2"})(["font-size:",";font-weight:",";display:flex;align-items:center;padding-bottom:",";& div{top:1px;padding-left:",";}"],eA.cp.fontSize.normal,eA.cp.fontWeight.bold,eA.W0.spacing6,eA.W0.spacing1),nt=(0,eC.ZP)(ew.H4).attrs({forwardedAs:"h3"}).withConfig({componentId:"sc-5ebc4839-3"})([""]),nn=(0,eC.ZP)(eW.rU).withConfig({componentId:"sc-5ebc4839-4"})(["border:solid 1px;border-radius:",";padding:",";margin:"," 0;text-decoration:none;display:flex;align-items:center;",""],eA.W0.spacing2,eA.W0.spacing2,eA.W0.spacing2,eL.to.lg`
    margin: ${eA.W0.spacing2} 0;
  `),ni=eC.ZP.div.withConfig({componentId:"sc-5ebc4839-5"})(["margin-left:",";vertical-align:middle;"],eA.W0.spacing4),no=eC.ZP.div.withConfig({componentId:"sc-5ebc4839-6"})(["display:inline;top:1px;",""],eL.to.md`
    display:none;
  `),na=(0,eC.ZP)(ej.TT).withConfig({componentId:"sc-5ebc4839-7"})(["",""],eL.to.lg`
    margin-bottom:${eA.W0.spacing6};
`),nr=(0,eC.ZP)(ek.JO).withConfig({componentId:"sc-5ebc4839-8"})(["margin-right:auto;margin-left:",";vertical-align:middle;"],eA.W0.spacing3),ns=eC.ZP.div.withConfig({componentId:"sc-5ebc4839-9"})(["margin-left:auto;"]),nl=e=>{let{title:t,body:n,title2:i,body2:o,media:r}=e;return r?(0,a.jsxs)(tU.X,{contentAlignment:tq.g1.start,gap:!0,padding:"default",children:[(0,a.jsxs)(tU.s,{order:2,children:[(0,a.jsx)(t_.a,{padding:"none",title:(0,a.jsx)(ew.H2,{children:t}),textBlockBody:(0,a.jsx)(eV.H,{content:n})}),i&&(0,a.jsx)(t_.a,{padding:"none",title:(0,a.jsx)(ew.H3,{children:i}),textBlockBody:(0,a.jsx)(eV.H,{content:o})})]}),(0,a.jsx)(tU.s,{order:1,children:(0,a.jsx)(tY.p,{...r})})]}):(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(t_.a,{padding:"none",title:(0,a.jsx)(ew.H2,{children:t}),textBlockBody:(0,a.jsx)(eV.H,{content:n})}),i&&(0,a.jsx)(t_.a,{padding:"none",title:(0,a.jsx)(ew.H2,{children:i}),textBlockBody:(0,a.jsx)(eV.H,{content:o})})]})},nd=e=>{let{title:t,body:n,image:i,ctas:o}=e,{t:r}=(0,eb.$G)(),s=r("Put social media to work in every corner of your business"),l=r("Trusted by 22+ million users in 175+ countries for managing social media."),d=(0,a.jsx)(eH.zx,{href:"/request-demo",children:r("Request a demo")},0);return(0,a.jsx)(na,{heading:t??s,body:n?(0,a.jsx)(eV.H,{content:n}):(0,a.jsx)("p",{children:l}),media:i?(0,tY.c)(i):{type:"image",data:{alt:"",src:"https://images.ctfassets.net/ta4ffdi8h2om/0q9PaYTVPQxJKsq0TSWBD/93883fa13ea7466aaee18c9119104f61/image_10.png?h=250",height:250,width:315}},ctaComponents:(null==o?void 0:o.length)>0?(0,e_.W)(o):[d],backgroundColor:"tea",roundImage:!1,contentAlignment:"left"})};function nc(e){var t;let{pageContext:n}=e,{heroLogo:i,heroTitle:o,heroIntroCopy:s,heroCtasCollection:l,heroImage:d,spotlightMediaTitle:c,spotlightMedia:g,statsTitle:m,statsCtasCollection:p,statsCardsCollection:u,intro1Title:h,intro1Body:f,intro2Title:x,intro2Body:b,introMedia:C,stickySectionHeading:y,productsUsed:v,paragraph1Title:j,paragraph1Body:w,paragraph2Title:P,paragraph2Body:k,paragraph3Title:$,paragraph3Body:I,stickyMediaImage:S,stickyMediaTitle:T,stickyMediaBody:W,stickyMediaCtasCollection:B,whatsNextTitle:E,whatsNextBody:A,testimonial:L,paragraph4Title:H,paragraph4Body:O,relatedCaseStudiesTitle:R,relatedCaseStudiesCollection:Z,industry:F}=n,{t:D}=(0,eb.$G)(),{locale:M}=n,N=(0,tQ.x4)(),G=null==v?void 0:v.map(e=>{let t=(0,eg.XW)(M,t4[e]);return(0,a.jsxs)(nn,{to:t,"aria-label":D("View details of the {{product}} product",{product:e}),children:[(0,a.jsx)(ek.JO,{icon:ek.Qy.owlyFace,size:ek.Uy.lg,decorative:!0}),(0,a.jsx)(ni,{children:e}),(0,a.jsxs)(ns,{children:[(0,a.jsx)(no,{children:D("View Details")}),(0,a.jsx)(nr,{icon:ek.Qy.angleRight})]})]},e)});return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(eP.VM,{backgroundColor:"tea",headingText:(0,a.jsxs)("div",{children:[F&&(0,a.jsxs)(ne,{children:[(0,a.jsx)(ek.JO,{icon:ek.Qy.paperclip,size:ek.Uy.xs,fill:"transparent"}),(0,a.jsx)("div",{children:null===(t=N.find(e=>e.value===F))||void 0===t?void 0:t.label})]}),o]}),logoUrl:null==i?void 0:i.url,logoAlt:null==i?void 0:i.title,bodyRichText:(0,a.jsx)(eV.H,{content:s}),media:(0,tY.c)(d),ctaComponents:(0,e_.W)(null==l?void 0:l.items)}),g&&(0,a.jsxs)(t7,{padding:"top",children:[c&&(0,a.jsx)(t_.a,{padding:"none",title:(0,a.jsx)(ew.H2,{children:c})}),(0,a.jsx)(tY.p,{...g})]}),(0,a.jsxs)(eI.$,{padding:"default",children:[m&&(0,a.jsx)(ew.H2,{alignment:"center",children:m}),u?(0,a.jsx)(ey.C,{padding:"none",backgroundColor:"white",footer:(0,e_.W)(null==p?void 0:p.items),numCols:u.items.length,children:u.items.map(e=>(0,r.createElement)(t9.R,{...e,key:null==e?void 0:e.sys.id,stat:(null==e?void 0:e.stat)??"",body:(null==e?void 0:e.body)??""}))}):null]}),(0,a.jsx)(nl,{title:h,body:f,title2:x,body2:b,media:C}),(0,a.jsxs)(tU.X,{contentAlignment:tq.g1.start,gap:!0,padding:"default",children:[(0,a.jsxs)(tU.s,{order:2,children:[(0,a.jsx)(t6,{alignment:tz.v.LEFT,children:(0,a.jsx)(ew.H2,{children:y||D("Let's do this")})}),v&&(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(t6,{alignment:tz.v.LEFT,children:(0,a.jsx)(nt,{children:D("Products used in this study")})}),G]}),(0,a.jsx)("br",{}),j&&(0,a.jsx)(t_.a,{padding:"none",title:(0,a.jsx)(ew.H4,{children:j}),textBlockBody:(0,a.jsx)(eV.H,{content:w})}),P&&(0,a.jsx)(t_.a,{padding:"none",title:(0,a.jsx)(ew.H4,{children:P}),textBlockBody:(0,a.jsx)(eV.H,{content:k})}),$&&(0,a.jsx)(t_.a,{padding:"none",title:(0,a.jsx)(ew.H4,{children:$}),textBlockBody:(0,a.jsx)(eV.H,{content:I})}),H&&(0,a.jsx)(t_.a,{padding:"none",title:(0,a.jsx)(ew.H4,{children:H}),textBlockBody:(0,a.jsx)(eV.H,{content:O})}),(0,a.jsx)(t_.a,{padding:"none",title:(0,a.jsx)(ew.H2,{children:E??D("What's next")}),textBlockBody:(0,a.jsx)(eV.H,{content:A})})]}),(0,a.jsx)(tU.s,{sticky:!0,order:1,children:(0,a.jsx)(nd,{title:T,body:W,image:S,ctas:null==B?void 0:B.items})})]}),L&&(0,a.jsx)(tV.g,{...L}),(null==Z?void 0:Z.items.length)>0&&R&&(0,a.jsx)(t8,{relatedCaseStudiesTitle:R,relatedCaseStudiesCollection:Z,pageContext:n})]})}let ng=tr()(async()=>{let{Carousel:e}=await Promise.all([n.e(166),n.e(377)]).then(n.bind(n,44496));return e},{loadableGenerated:{webpack:()=>[44496]}});var nm=n(83315),np=n(36311),nu=n(7631),nh=n(80922);let nf="870px";eC.ZP.p.withConfig({componentId:"sc-a1e71e5f-0"})(["font-size:1.25rem;font-weight:",";"],eA.cp.fontWeight.normal);let nx=eC.ZP.div.withConfig({componentId:"sc-a1e71e5f-1"})(["padding:",";"],eA.W0.spacing4);(0,eC.ZP)(ew.H3).withConfig({componentId:"sc-a1e71e5f-2"})([""]),eC.ZP.div.withConfig({componentId:"sc-a1e71e5f-3"})(["margin:"," 0;"],eA.W0.spacing4);let nb=eC.ZP.div.withConfig({componentId:"sc-a1e71e5f-4"})(["background-color:",";padding-top:",";color:",";h2{color:",";}","{color:",";position:absolute;top:-3rem;font-size:0.8125rem;","}&& button.mktoButton[type='submit']{color:",";background-color:",";&:hover{background-color:",";}}div.mktoFormRow div.mktoFieldDescriptor.mktoFormCol,div.mktoFormRow div.mktoFormCol{padding-left:0;}div.mktoFieldWrap,div.mktoFieldWrap.mktoRequiredField{flex-direction:column;align-items:start;}div.mktoButtonRow span.mktoButtonWrap{justify-content:start;button{margin-left:0;width:200px;}}div.mktoError::before{transform:scale(1);}div.mktoError{div.mktoErrorMsg{top:5px;}}div.mktoCheckboxList{label{color:",";}}div.mktoHtmlText{color:",";a{color:",";&:hover{color:",";}}}div label.mktoLabel{position:relative;color:"," !important;left:0;text-align:left;width:fit-content !important;}"," "," ",""],eA.O9.lake,eA.W0.spacing14,eA.O9.white,eA.O9.white,nh.VX,eA.O9.spring,eL.to.lg`
      position: relative;
      top: 0;
      text-align: left
    `,eA.O9.nocturn,eA.O9.spring,eA.O9.mint,eA.O9.white,eA.O9.white,eA.O9.spring,eA.O9.tea,eA.O9.white,eL.Dp.lg`
    min-height: ${(0,eL.hO)("650px")};
    padding-left: 3rem;
    padding-right: 3rem;
    margin-top: ${eA.W0.spacing4};
    margin-bottom: ${eA.W0.spacing14};
    margin-right: 50px;
    position: relative;
    z-index: 1;
    max-width: ${nf};
  `,eL.to.lg`
    padding-top: ${eA.W0.spacing8};
  `,eL.to.sm`
    padding-left: 1rem;
    padding-right: 1rem;
  `);(0,eC.ZP)(nu.g).withConfig({componentId:"sc-a1e71e5f-5"})(["background:",";color:",";div,p{font-size:",";font-weight:",";margin-left:0;::before,::after{display:none;}line-height:26px;}footer{div{margin:0;}cite{font-size:",";color:",";margin:0;}span{font-size:",";color:",";font-weight:",";margin:0;}}"],eA.O9.white,eA.O9.nocturn,(0,eL.hO)("16px"),eA.cp.fontWeight.bold,(0,eL.hO)("16px"),eA.O9.nocturn,(0,eL.hO)("16px"),eA.O9.spruce,eA.cp.fontWeight.normal),eC.ZP.div.withConfig({componentId:"sc-a1e71e5f-6"})(["background-color:",";",""],eA.O9.white,eL.Dp.lg`
    display: flex;
    flex-direction: row;
    align-items: start;
  `),eC.ZP.div.withConfig({componentId:"sc-a1e71e5f-7"})(["flex:0 0 50%;",""],e=>{let{rightAlign:t}=e;return t&&(0,eC.iv)(["",""],eL.Dp.lg`
      display: flex;
      justify-content: flex-end;
    `)}),eC.ZP.div.withConfig({componentId:"sc-a1e71e5f-8"})(["padding:",";max-width:",";height:100%;"," ",""],eA.W0.spacing12,nf,eL.Dp.xl` padding: ${eA.W0.spacing20}; `,eL.Dp.xxl` padding: ${eA.W0.spacing24}; `);var nC=n(29765);let ny=eC.ZP.div.withConfig({componentId:"sc-f58f2aa1-0"})(["font-size:1rem;font-weight:",";margin:"," 0;text-transform:uppercase;letter-spacing:0.1rem;& a{text-decoration:none;color:",";:hover{text-decoration:underline;}}"],eA.cp.fontWeight.bold,eA.W0.spacing4,eA.O9.spruce),nv=eC.ZP.span.withConfig({componentId:"sc-f58f2aa1-1"})(["padding:0 ",";"],eA.W0.spacing2),nj=eC.ZP.div.withConfig({componentId:"sc-f58f2aa1-2"})(["a{text-decoration:none;:hover{text-decoration:underline;}}"]),nw=eC.ZP.div.withConfig({componentId:"sc-f58f2aa1-3"})(["padding-bottom:",";"],eA.W0.spacing2),nP=(0,eC.ZP)(ew.H2).withConfig({componentId:"sc-f58f2aa1-4"})(["margin-bottom:",";"],eA.W0.spacing6),nk=eC.ZP.div.withConfig({componentId:"sc-f58f2aa1-5"})(["margin-bottom:",";"],eA.W0.spacing10),n$=eC.ZP.div.withConfig({componentId:"sc-f58f2aa1-6"})([""]),nI=eC.ZP.div.withConfig({componentId:"sc-f58f2aa1-7"})(["margin-top:",";margin-bottom:",";padding-top:",";"],eA.W0.spacing8,eA.W0.spacing8,eA.W0.spacing8),nS=eC.ZP.div.withConfig({componentId:"sc-f58f2aa1-8"})(["padding:"," 0;text-align:center;"],eA.W0.spacing8),nT=eC.ZP.div.withConfig({componentId:"sc-f58f2aa1-9"})(["margin-bottom:",";"],eA.W0.spacing10),nW=(0,eC.ZP)(ew.H3).attrs(()=>({as:"h2"})).withConfig({componentId:"sc-f58f2aa1-10"})([""]),nB=e=>{var t;let{pageContext:n}=e,{t:i}=(0,eb.$G)(),o=n.singlePageUrls[ts.RESOURCES]?`${n.singlePageUrls[ts.RESOURCES]}`:"",r=o?(0,a.jsxs)(nj,{children:[(0,a.jsx)(eW.rU,{to:o,children:i("Resource Library")}),(0,a.jsx)(nv,{children:(0,a.jsx)(ek.JO,{icon:ek.Qy.angleRight,fill:eA.O9.nocturn50,size:ek.Uy.xxxs})}),n.item.category?(0,a.jsx)(eW.rU,{to:`${o}?category=${encodeURIComponent(n.item.category)}`,children:n.item.category}):(0,a.jsx)(eW.rU,{to:o,children:i("All Categories")})]}):null,s=(0,a.jsxs)(n$,{children:[(0,a.jsx)(nP,{children:n.item.bodyTitle}),(0,a.jsx)(nk,{children:(0,a.jsx)(eV.H,{content:n.item.details})}),n.item.learningsList&&(0,a.jsx)(nm.k,{items:n.item.learningsList})]});return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsxs)(tq.X2,{contentAlignment:tq.g1.start,gap:!0,padding:"default",children:[(0,a.jsxs)(tU.s,{children:[n.item.heroImage&&(0,a.jsx)(tJ.p,{type:"image",data:{...(0,np.N)(n.item.heroImage),width:580,height:340},mediaAlignment:nC.H1.LEFT}),(0,a.jsx)(ny,{children:r}),(0,a.jsx)(ew.H1,{children:n.item.title}),(0,a.jsx)(nT,{children:n.item.description}),(0,a.jsx)(nw,{children:s}),(0,a.jsx)(nI,{children:(0,a.jsx)(eS.q,{header:i("Share this resource"),title:n.item.name,link:`${eY.o6}/${n.slug}`,socialNetworks:["LinkedIn","Facebook","Twitter"]})})]}),n.item.marketo&&(0,a.jsx)(tU.s,{children:(0,a.jsx)(nb,{children:(0,a.jsxs)(nx,{children:[(0,a.jsx)(nW,{children:n.item.marketoFormHeader}),(0,a.jsx)(eE.T,{...n.item.marketo})]})})})]}),(0,a.jsx)(nS,{children:(0,a.jsx)(ng,{heading:i("Related Resources"),slidesToShow:3,slides:n.relatedResources.map((e,t)=>{var i,o;return(0,a.jsx)(tt.Hn,{breadcrumb:"Not Categorized"!==e.category?e.category:"",heading:e.title,bodyText:e.description,media:{type:"image",data:{src:(null===(i=e.image)||void 0===i?void 0:i.src)||"/images/resources/resource-fallback.png",alt:(null===(o=e.image)||void 0===o?void 0:o.alt)||"owly asset not found",height:200,width:200}},link:(0,eg.XW)(n.locale,e.slug)},t)})})}),n.item.footerContentBlock&&(0,a.jsx)(tv.c,{backgroundColor:n.item.footerContentBlock.backgroundColor,content:(0,em.R)(null===(t=n.item.footerContentBlock.contentCollection)||void 0===t?void 0:t.items),media:(0,tY.c)(n.item.footerContentBlock.media)})]})};(i=o||(o={})).DEFAULT="Default",i.CUSTOM="Custom",i.TEMPLATE_CASE_STUDY="Template: Case Study \uD83D\uDCDA";let nE=s.P`
  ${h.P}
  fragment WebinarCardFragment on Webinar {
    sys {
      id
    }
    name
    featured
    date
    categories
    industries
    isLiveWebinar
    landingPageDescription
    newCategories
    image {
      ...ImageAsset
    }
    thumbnailImage {
      ...ImageAsset
    }
    authorsCollection(limit: 1) {
      items {
        firstName
        lastName
        jobTitle
        company
        image {
          ...ImageAsset
        }
      }
    }
  }
`,nA=s.P`
  query WebinarIds(
    $preview: Boolean
    $categories: [String]
    $industries: [String]
    $dateGreaterThan: DateTime
  ) {
    webinarCollection(
      where: {
        categories_contains_all: $categories
        industries_contains_all: $industries
        date_gte: $dateGreaterThan
        hideOnLanding_not: true
      }
      preview: $preview
    ) {
      items {
        sys {
          id
        }
      }
    }
  }
`,nL=s.P`
  ${nE}
  query WebinarByIds(
    $locale: String!
    $ids: [String!]!
    $order: [WebinarOrder]
    $preview: Boolean
    $limit: Int
  ) {
    webinarCollection(
      locale: $locale
      where: { sys: { id_in: $ids }, hideOnLanding_not: true }
      order: $order
      preview: $preview
      limit: $limit
    ) {
      items {
        ...WebinarCardFragment
      }
    }
  }
`;async function nH(e,t){var n;let{locale:i,preview:o}=t,a=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{},r=await tD("pageWebinar",{locale:i,preview:o},{limit:a.limit,"fields.page.fields.webinar.sys.id[in]":e.join(","),select:"fields.page,fields.slug"}),l=r.reduce((e,t)=>(e[t.fields.page.fields.webinar.sys.id]=t.fields.slug,e),{}),{data:d}=await (0,s.I)({query:nL,variables:{preview:o,locale:i,ids:r.map(e=>e.fields.page.fields.webinar.sys.id),order:a.order,limit:a.limit}});return null==d?void 0:null===(n=d.webinarCollection)||void 0===n?void 0:n.items.map(e=>({...e,slug:(0,eg.XW)(i,l[null==e?void 0:e.sys.id])}))}n(65872),n(23015),n(57152),n(51515),s.P`
  ${m}
  query PageSingle($id: String!, $locale: String!, $preview: Boolean) {
    pageSingle(id: $id, locale: $locale, preview: $preview) {
      ...PageSingle
    }
  }
`,ts.RESOURCES,ts.CHANGELOG,ts.EVENTS,ts.PRESS_RELEASES,ts.WEBINARS;var nO=n(26736),nR=n(36959),nZ=n(71710),nF=n(63494),nD=n(3823);let nM={[ts.RESOURCES]:nD.default,[ts.CHANGELOG]:nR.default,[ts.EVENTS]:nZ.default,[ts.PRESS_RELEASES]:nF.default,[ts.WEBINARS]:nO.default},nN=e=>nM[e];var nG=n(46515),nU=n(51325),nq=n(13591),nz=n(65984),n_=n(43933),nV=n(70596),nY=n(58455),nQ=n(86827);let nJ=(0,eC.ZP)(eI.$).withConfig({componentId:"sc-e5412826-0"})(["text-align:center;"]),nX=eC.ZP.div.withConfig({componentId:"sc-e5412826-1"})(["display:grid;gap:",";grid-template-columns:1fr 1fr;","{a,button{max-width:none;}}"],eA.W0.spacing6,eH.qO),nK=(0,eC.ZP)(ew.H3).withConfig({componentId:"sc-e5412826-2"})(["font-weight:",";"],eA.cp.fontWeight.normal);s.P`
  query PageWebinarCategory($id: String!, $locale: String!, $preview: Boolean) {
    pageWebinarCategory(id: $id, locale: $locale, preview: $preview) {
      category
    }
  }
`,s.P`
  query PageWebinarIndustry($id: String!, $locale: String!, $preview: Boolean) {
    pageWebinarIndustry(id: $id, locale: $locale, preview: $preview) {
      industry
    }
  }
`;var n0=n(55738),n1=n(75611);let n2=eC.ZP.div.withConfig({componentId:"sc-5887fd3b-0"})([""]),n5=(0,eC.ZP)(eW.Ej).withConfig({componentId:"sc-5887fd3b-1"})(["display:flex;margin-top:",";padding:0 ",";color:",";a{text-decoration:none;color:",";}"],eA.W0.spacing4,eA.W0.spacing6,eA.O9.nocturn,eA.O9.nocturn),n3=(0,eC.ZP)(ew.H6).withConfig({componentId:"sc-5887fd3b-2"})(["border-bottom:1px solid ",";"],eA.O9.nocturn),n8=eC.ZP.span.withConfig({componentId:"sc-5887fd3b-3"})(["padding:0 ",";"],eA.W0.spacing3);function n4(e){let{pageContext:t}=e,{t:n}=(0,eb.$G)(),{currentFilter:i,singlePageUrls:o,upcomingWebinar:r,webinars:s}=t,l=o[ts.WEBINARS]?`${t.singlePageUrls[ts.WEBINARS]}`:"";return(0,a.jsxs)(n2,{children:[r&&(0,a.jsx)(n1.Y,{webinarsPageSlug:l,webinar:r}),(0,a.jsx)(eI.$,{colorTheme:(0,eB.gh)("backgroundPrimary"),padding:"none",children:(0,a.jsxs)(n5,{children:[(0,a.jsx)(eW.rU,{to:l,children:(0,a.jsx)(ew.H6,{children:n("ALL WEBINARS")})}),(0,a.jsx)(n8,{children:(0,a.jsx)(ek.JO,{icon:ek.Qy.angleRight,fill:eA.O9.nocturn,size:ek.Uy.xxxs})}),(0,a.jsx)("span",{children:(0,a.jsx)(n3,{children:i.toUpperCase()})})]})}),(0,a.jsx)(ey.C,{backgroundColor:"backgroundPrimary",numCols:3,children:null==s?void 0:s.map((e,t)=>(0,a.jsx)(n0.j,{webinar:e},t))})]})}let n9=s.P`
  ${h.P}
  fragment Person on Person {
    firstName
    lastName
    jobTitle
    company
    facebookLink
    twitterLink
    linkedinLink
    socialLinkText
    bio {
      json
    }
    image {
      ...ImageAsset
    }
  }
`,n7=s.P`
  ${n9}
  ${h.P}
  ${v.$}
  ${R}
  ${p.s}
  fragment Webinar on Webinar {
    name
    description {
      json
    }
    image {
      ...ImageAsset
    }
    thumbnailImage {
      ...ImageAsset
    }
    featured
    date
    categories
    registrationLink
    industries
    isLiveWebinar
    learningsList
    newCategories
    landingPageDescription
    liveMarketoForm {
      ...MarketoForm
    }
    onDemandMarketoForm {
      ...MarketoForm
    }
    authorsCollection(limit: 10) {
      items {
        ...Person
      }
    }
    viewingType
    vidyardEmbedId
    transcript {
      ...ComponentCollapsible
    }
    cta {
      ...ComponentButton
    }
  }
`,n6=s.P`
  ${n7}
  fragment PageWebinar on PageWebinar {
    webinar {
      ...Webinar
    }
  }
`;s.P`
  ${n6}
  query PageWebinar($id: String!, $locale: String!, $preview: Boolean) {
    pageWebinar(id: $id, locale: $locale, preview: $preview) {
      ...PageWebinar
    }
  }
`;var ie=n(11163),it=n(47412),ii=n(88821),io=n(68551),ia=n(65879);let ir=(0,eC.ZP)(tJ.p).withConfig({componentId:"sc-2359d9fc-0"})(["border-radius:50%;"]),is=eC.ZP.div.withConfig({componentId:"sc-2359d9fc-1"})(["text-align:center;"]),il=eC.ZP.div.withConfig({componentId:"sc-2359d9fc-2"})(["font-size:1.25rem;margin-bottom:",";",""],eA.W0.spacing2,eL.Dp.lg`
    font-size: 1.75rem;
  `),id=eC.ZP.div.withConfig({componentId:"sc-2359d9fc-3"})(["margin-bottom:",";"],eA.W0.spacing2),ic=eC.ZP.a.withConfig({componentId:"sc-2359d9fc-4"})(["display:inline-block;margin-right:",";svg{transition:",";}&:hover,&:focus{fill:",";}"],eA.W0.spacing2,eA.oQ.defaultTransitionDuration,eA.O9.jade),ig=e=>{let{type:t,link:n,name:i}=e,{t:o}=(0,eb.$G)(),r={facebook:o("link to {{name}}'s Facebook page",{name:i}),twitter:o("link to {{name}}'s Twitter page",{name:i}),linkedin:o("link to {{name}}'s LinkedIn page",{name:i})}[t];return(0,a.jsx)(ic,{"aria-label":r,href:n,target:"_blank",rel:"noreferrer",children:(0,a.jsx)(ek.JO,{icon:t,size:ek.Uy.sm})})},im=e=>{let{author:t,name:n}=e;return(0,a.jsxs)(a.Fragment,{children:[(null==t?void 0:t.facebookLink)&&(0,a.jsx)(ig,{type:ek.Qy.facebook,link:t.facebookLink,name:n}),(null==t?void 0:t.twitterLink)&&(0,a.jsx)(ig,{type:ek.Qy.twitter,link:t.twitterLink,name:n}),(null==t?void 0:t.linkedinLink)&&(0,a.jsx)(ig,{type:ek.Qy.linkedin,link:t.linkedinLink,name:n})]})},ip=e=>{let{author:t}=e;return(null==t?void 0:t.jobTitle)&&t.company?(0,a.jsxs)(a.Fragment,{children:[t.jobTitle,", ",(0,a.jsx)("br",{}),t.company]}):(null==t?void 0:t.jobTitle)?(0,a.jsx)(a.Fragment,{children:t.jobTitle}):null},iu=e=>{let{author:t}=e,n=`${null==t?void 0:t.firstName} ${null==t?void 0:t.lastName}`;return(0,a.jsxs)(eO.mF,{mediaAlignment:"center",backgroundColor:"nocturn5",children:[(0,a.jsx)(ir,{type:"image",data:(0,np.N)(null==t?void 0:t.image),height:120,width:120}),(0,a.jsxs)(is,{children:[(0,a.jsx)(il,{children:(0,a.jsx)("strong",{children:n})}),(0,a.jsx)(id,{children:(0,a.jsx)(ip,{author:t})}),(0,a.jsx)(im,{author:t,name:n})]})]})},ih=(0,eC.ZP)(it.ST).withConfig({componentId:"sc-8d68446-0"})(["margin:0;padding:",";"," "," div{padding:0;}"],eA.W0.spacing6,eL.Dp.lg`
    padding: ${eA.W0.spacing12};
  `,eL.Dp.xxl`
    padding: ${eA.W0.spacing18};
  `),ix=e=>{let{children:t,bgColor:n}=e,i=r.Children.toArray(t).length;return(0,a.jsx)(eO.oe,{columns:Math.min(i,4).toString(),backgroundColor:n,children:t})},ib=e=>{let{webinar:t}=e,n=(0,tX.bU)(),{t:i}=(0,eb.$G)(),o=(0,r.useId)(),s=t.isLiveWebinar?"webinar-live":"webinar-on-demand",l=t.viewingType,d=t.vidyardEmbedId,c=null;return"Vidyard-Embed"===l&&d&&(c=(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(eH.zx,{"data-target":`#${o}`,children:i("Watch Webinar")}),(0,a.jsx)(eO.LZ,{backgroundColor:"nocturn"}),(0,a.jsx)(e$.u,{heading:i("Watch Webinar"),id:o,size:io.G.LARGE,children:(0,a.jsx)(ii.s,{code:d})})]})),(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(eF,{locale:n,type:s,thankYouBody:c}),(0,a.jsx)(eO.LZ,{backgroundColor:"nocturn"})]})},iC=e=>{let{webinar:t}=e,[n,i]=(0,r.useState)(!1),{t:o}=(0,eb.$G)(),s=t.isLiveWebinar?t.liveMarketoForm:t.onDemandMarketoForm;return(0,a.jsx)(ih,{"data-testid":"marketo-form",children:n?(0,a.jsx)(ib,{webinar:t}):(0,a.jsx)(a.Fragment,{children:(0,a.jsx)(eE.T,{...s,onSuccess:function(){try{var e;null===(e=s.onSuccess)||void 0===e||e.call(s)}catch(e){console.error(e)}i(!0)},heading:o("Please complete the form to register")})})})},iy=e=>{var t;let{webinar:n,locale:i}=e,{t:o}=(0,eb.$G)(),{date:r}=(0,ia.T)(n.date,i);return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(tC.H,{textAlignment:"left",textBlockBody:(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(ew.H2,{children:o("Details")}),n.date&&(0,a.jsx)("p",{children:(0,a.jsx)("strong",{children:r})}),(0,ef.h)(null===(t=n.description)||void 0===t?void 0:t.json)]})}),(0,a.jsx)(eO.LZ,{backgroundColor:"white"})]})},iv=e=>{let{webinar:t}=e;return t.learningsList?(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(tC.H,{textAlignment:"left",textBlockBody:(0,a.jsx)(a.Fragment,{children:t.learningsList.length>0&&(0,a.jsx)(a.Fragment,{children:(0,a.jsx)(nm.k,{items:t.learningsList})})})}),(0,a.jsx)(eO.LZ,{backgroundColor:"white"})]}):null},ij=e=>{let{webinar:t}=e,n=(0,ie.useRouter)(),{t:i}=(0,eb.$G)();return(0,a.jsx)(tC.H,{textAlignment:"left",textBlockBody:(0,a.jsx)(eS.q,{header:i("Share this webinar"),title:t.name,link:`${eY.o6}${n.asPath}`,socialNetworks:["LinkedIn","Facebook","Twitter"]})})},iw=e=>{let{webinar:t}=e,{t:n}=(0,eb.$G)();if(!t.transcript)return null;let i={...t.transcript.component,padding:"none"};return(0,a.jsx)(tC.H,{textAlignment:"left",textBlockBody:(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(ew.H2,{children:n("Transcript")}),(0,a.jsx)(nq.z,{...t.transcript,component:i}),(0,a.jsx)(eO.LZ,{backgroundColor:"white"})]})})},iP=e=>{var t,n,i;let{webinar:o}=e,{t:r}=(0,eb.$G)();if((null===(t=o.authorsCollection)||void 0===t?void 0:t.items.length)===0)return null;let s=r((null===(n=o.authorsCollection)||void 0===n?void 0:n.items.length)>1?"Speakers":"Speaker");return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(eO.LZ,{backgroundColor:"nocturn5"}),(0,a.jsx)(eO.oe,{backgroundColor:"nocturn5",columns:"1",children:(0,a.jsx)(tC.H,{textAlignment:"center",textBlockBody:(0,a.jsx)(ew.H2,{children:s})})}),(0,a.jsx)(ix,{bgColor:"nocturn5",children:null===(i=o.authorsCollection)||void 0===i?void 0:i.items.map((e,t)=>(0,a.jsx)(iu,{author:e},t))}),(0,a.jsx)(eO.LZ,{backgroundColor:"nocturn5"})]})},ik=e=>{let{relatedWebinars:t}=e,{t:n}=(0,eb.$G)(),i=t.slice(0,3);return 0===i.length?null:(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(eO.LZ,{backgroundColor:"white"}),(0,a.jsx)(eO.oe,{backgroundColor:"white",columns:"1",children:(0,a.jsx)(tC.H,{textAlignment:"center",textBlockBody:(0,a.jsx)(a.Fragment,{children:(0,a.jsx)(ew.H2,{children:n("Related resources")})})})}),(0,a.jsx)(ix,{bgColor:"white",children:i.map((e,t)=>(0,a.jsx)(n0.j,{webinar:e},t))}),(0,a.jsx)(eO.LZ,{backgroundColor:"white"})]})},i$=eC.ZP.div.withConfig({componentId:"sc-8d68446-1"})(["color:",";"],eA.O9.white),iI=()=>{let{t:e}=(0,eb.$G)();return(0,a.jsxs)(eO.oe,{backgroundColor:"spruce",columns:"2",children:[(0,a.jsxs)(i$,{children:[(0,a.jsx)(eO.LZ,{backgroundColor:"spruce"}),(0,a.jsx)(ew.H2,{children:e("Interested in learning more with Hootsuite?")}),(0,a.jsx)(eH.zx,{href:"/request-demo","aria-label":e("link to the request a demo page"),children:e("Request a demo")})]}),(0,a.jsxs)("div",{children:[(0,a.jsx)(eO.LZ,{backgroundColor:"spruce"}),(0,a.jsx)(e9(),{src:"/images/webinar-cta.webp",alt:"",height:250,width:418}),(0,a.jsx)(eO.LZ,{backgroundColor:"spruce"})]})]})},iS={PageCustom:function(e){let{pageContext:{components:t}}=e;return(0,a.jsx)(a.Fragment,{children:(0,em.R)(t)})},PageEvent:function(e){var t,n;let{pageContext:i}=e,{t:o}=(0,eb.$G)(),r=new Date(i.item.startDate),s=new Date(i.item.endDate),l={year:"numeric",month:"long",day:"numeric"},d=(0,a.jsxs)("div",{children:[(0,a.jsx)(ew.H2,{children:o("Details")}),(0,a.jsxs)(e2,{children:[i.item.startDate&&(0,a.jsxs)(eK,{children:[(0,a.jsx)(e1,{icon:ek.bZ.detailsClock,size:ek.Uy.sm}),r.toLocaleDateString(i.locale,l)," -"," ",r.toLocaleTimeString(i.locale,{hour:"2-digit",minute:"2-digit"})," ",i.item.endDate&&(0,a.jsxs)(a.Fragment,{children:[o("to")," ",s.toLocaleDateString(i.locale,l)," -"," ",s.toLocaleTimeString(i.locale,{hour:"2-digit",minute:"2-digit",timeZoneName:"short"})," "]})]}),i.item.mapsLocation&&(0,a.jsxs)(e0,{children:[(0,a.jsx)(e1,{icon:ek.Qy.mapmarker,size:ek.Uy.sm}),i.item.googleMaps?(0,a.jsx)("a",{href:i.item.googleMaps,target:"_blank",rel:"noreferrer",children:i.item.mapsLocation}):i.item.mapsLocation,i.item.location?` - ${i.item.location}`:null]})]}),(0,a.jsx)(eX,{children:(0,ef.h)(null===(t=i.item.details)||void 0===t?void 0:t.json,e3)})]});return(0,a.jsxs)("div",{children:[(0,a.jsx)(eI.$,{colorTheme:(0,eB.gh)("backgroundSecondary"),children:(0,a.jsx)(eP.VM,{preheader:o("Events"),headingText:i.item.title,backgroundColor:"backgroundSecondary"})}),i.item.marketo?(0,a.jsx)(ez,{type:"event",body:d,locale:i.locale,formHeaderText:o("Please complete the form to watch"),marketo:i.item.marketo}):(0,a.jsx)(eJ,{children:d}),(0,a.jsx)(ey.C,{numCols:3,backgroundColor:"backgroundPrimary",children:(null===(n=i.item.authorsCollection)||void 0===n?void 0:n.items.map((e,t)=>{var n,i,o;return(0,a.jsx)(ej.TT,{heading:(null==e?void 0:e.firstName)+" "+(null==e?void 0:e.lastName),subheader:(null==e?void 0:e.jobTitle)+", "+(null==e?void 0:e.company),body:(0,a.jsx)(eV.H,{content:null==e?void 0:e.bio}),media:{type:"image",data:{src:null==e?void 0:null===(i=e.image)||void 0===i?void 0:null===(n=i.image)||void 0===n?void 0:n.url,alt:(null==e?void 0:null===(o=e.image)||void 0===o?void 0:o.altText)||""}},ctas:(0,e_.O)(e)},t)}))||[]}),(0,a.jsx)(e5,{children:(0,a.jsx)(eS.q,{title:i.item.title||"",link:`${eY.o6}${i.slug}`,socialNetworks:["Twitter","Facebook","LinkedIn"]})}),(0,a.jsx)(ev.c,{body:o("Interested in learning more?"),backgroundColor:"offsetQuaternary",ctas:[{label:o("Request a Demo"),dataTarget:`#${eQ}`}]}),(0,a.jsx)(e$.u,{id:eQ,heading:"Request a Demo",children:(0,a.jsx)(eT.r,{marketoFormIds:["15143"]})})]})},PagePlans:tB.Z,PagePressRelease:function(e){let{pageContext:t}=e,{item:n}=t,{t:i}=(0,eb.$G)();return(0,a.jsxs)("div",{children:[(0,a.jsxs)(eI.$,{colorTheme:(0,eB.gh)("white"),children:[(0,a.jsx)(tH,{children:i("PRESS RELEASES")}),(0,a.jsx)(ew.H2,{children:n.title}),(0,a.jsx)(tA,{children:(0,a.jsx)(eS.q,{header:"",title:"",link:`${eY.o6}${t.slug}`,socialNetworks:["LinkedIn","Facebook","Twitter"],size:ek.Uy.sm})}),(0,a.jsx)(tL,{children:(0,a.jsx)(eV.H,{content:n.description})}),(0,a.jsx)(tA,{children:(0,a.jsx)(eS.q,{header:"",title:"",link:`${eY.o6}${t.slug}`,socialNetworks:["LinkedIn","Facebook","Twitter"],size:ek.Uy.sm})})]}),(0,a.jsx)(eI.$,{colorTheme:(0,eB.gh)("offsetPrimary"),children:n.aboutUs?(0,a.jsx)(tL,{children:(0,ef.h)(n.aboutUs.json)}):(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(ew.H3,{children:i("About Hootsuite")}),(0,a.jsx)(tL,{children:i("Hootsuite is a leading global provider")})]})}),(0,a.jsx)(eI.$,{colorTheme:(0,eB.gh)("offsetPrimary"),padding:"bottom",children:n.contactUs?(0,a.jsx)(tL,{children:(0,ef.h)(n.contactUs.json)}):(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(ew.H4,{children:i("Contact")}),(0,a.jsx)(tL,{children:i("Hootsuite Media Team")}),(0,a.jsx)(eW.rU,{to:"mailto:media@hootsuite.com",children:"media@hootsuite.com"})]})})]})},PageResource:function(e){let{pageContext:t}=e;switch(t.template){case o.TEMPLATE_CASE_STUDY:return(0,a.jsx)(nc,{pageContext:t});case o.CUSTOM:return(0,a.jsx)("div",{children:(0,em.R)(t.components)});case o.DEFAULT:default:return(0,a.jsx)(nB,{pageContext:t})}},PageSingle:function(e){let{pageSingleType:t}=e.pageContext,n=nN(t);return(0,a.jsx)(n,{...e})},PageWebinar:function(e){let{pageContext:t}=e,{item:n,locale:i,relatedWebinars:o}=t,r=!!n.cta;return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(eO.LZ,{backgroundColor:"white"}),(0,a.jsxs)(eO.oe,{backgroundColor:"white",columns:r?"1":"2",children:[(0,a.jsxs)(eO.mF,{backgroundColor:"white",mediaAlignment:"left",children:[(0,a.jsx)(n1.Y,{webinar:n,slug:n.registrationLink,locale:i,cta:n.cta}),(0,a.jsx)(eO.LZ,{backgroundColor:"white"}),(0,a.jsx)(iy,{webinar:n,locale:i}),(0,a.jsx)(iv,{webinar:n}),(0,a.jsx)(ij,{webinar:n}),(0,a.jsx)(eO.LZ,{backgroundColor:"white"})]}),!r&&(0,a.jsx)(eO.mF,{backgroundColor:"white",mediaAlignment:"left",children:(0,a.jsx)(iC,{webinar:n})})]}),(0,a.jsx)(eO.LZ,{backgroundColor:"white"}),(0,a.jsx)(iw,{webinar:n}),(0,a.jsx)(iP,{webinar:n}),(0,a.jsx)(ik,{relatedWebinars:o}),(0,a.jsx)(iI,{})]})},PageWebinarCategory:n4,PageWebinarIndustry:n4,PageHelp:function(e){var t,n;let{pageContext:i}=e,o=null===(n=i.helpTopics.pageHelpCollection)||void 0===n?void 0:null===(t=n.items[0])||void 0===t?void 0:t.helpTopicsCollection,{t:s}=(0,eb.$G)(),l=(0,to.nN)(),[d,c]=(0,r.useState)(!1),g="PROFESSIONAL_PLAN"===l||"TEAM3S"===l||"BUSINESS_PLAN"===l||"ENTERPRISE"===l,m=i.locale?i.locale.split("-")[0]:"en";return(0,r.useEffect)(()=>{(0,ti.j)()&&g&&c(!0)},[g]),(0,a.jsxs)("div",{children:[g&&(0,a.jsx)(e6(),{id:"ze-snippet",src:"https://static.zdassets.com/ekr/snippet.js?key=6f12c912-96d1-4887-bc3d-c6a87641b2d1"}),(0,a.jsxs)(eI.$,{colorTheme:(0,eB.gh)("backgroundSecondary"),padding:"none",children:[(0,a.jsx)(eP.VM,{headingText:s("Hootsuite Help Center"),bodyRichText:s("Search our help articles for answers or browse the resources below"),alignment:eP.v2.CENTER,backgroundColor:"backgroundSecondary"}),(0,a.jsx)(tb,{placeholder:s("What can we help you with?"),swiftypeOn:!0}),(0,a.jsxs)(tw,{children:[(0,a.jsx)("p",{children:s("or")}),(0,a.jsx)(eH.zx,{buttonType:eH.qh.TEXT,href:"#contact-us",children:s("contact us")})]})]}),(0,a.jsx)(tn.T,{children:(0,a.jsx)("h2",{children:s("Help articles")})}),(0,a.jsx)(eI.$,{colorTheme:(0,eB.gh)("backgroundPrimary"),padding:"none",children:(0,a.jsx)(ey.C,{numCols:3,children:null==o?void 0:o.items.map((e,t)=>(0,a.jsx)(tS,{heading:null==e?void 0:e.title,bodyText:null==e?void 0:e.description,link:null==e?void 0:e.url,linkAttributes:{"aria-label":s(`Link to ${null==e?void 0:e.title}`)}},t))})}),(0,a.jsx)(eI.$,{id:"contact-us",padding:"none",children:(0,a.jsx)(tC.H,{textAlignment:"center",textBlockBody:(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(ew.H2,{children:s("Need someone to help you?")}),(0,a.jsx)("p",{children:s("Need help? Give us a shout. Be sure to include the email address associated with your Hootsuite account and a description of your issue. We also welcome new feature suggestions and crowd-pleasing guacamole recipes.")})]})},1)}),(0,a.jsx)(tv.c,{backgroundColor:"white",media:{type:"image",data:{src:"https://images.ctfassets.net/ta4ffdi8h2om/71n0K4Y72hzM87QgF2Ug9F/20381afd6f8778aae4bcebfd85253847/owly_1.svg",alt:"owly on the go",width:475,height:316}},content:[(0,a.jsx)(ty.O,{heading:s("Get in touch with customer support:"),body1:(0,a.jsxs)(tT,{children:[(0,a.jsx)("li",{children:s("Message us from your Hootsuite dashboard; or ")}),(0,a.jsx)("li",{children:s("Email your account rep for support with your Enterprise plan; or\xa0")}),(0,a.jsx)("li",{children:(0,a.jsx)("a",{href:`https://help.hootsuite.com/hc/${m}/requests/new`,children:s("If all else fails, submit a help request here.")})})]}),backgroundColor:"white"},2)]}),(0,a.jsx)(tv.c,{backgroundColor:"nocturn5",mediaAlignment:"right",media:{type:"image",data:{src:"https://images.ctfassets.net/ta4ffdi8h2om/3F3p4uzEIAbLASJDfB3ZKt/4e275f16f944d7ddf7df2f364994094e/Help_Page_Asset_4.svg",alt:"help page graphic - owly",width:590,height:455}},content:[(0,a.jsx)(ty.O,{heading:s("Operational hours"),backgroundColor:"nocturn5",body1:(0,a.jsxs)(tW,{children:[(0,a.jsxs)("li",{children:[(0,a.jsxs)("strong",{children:[" ",s("Monday to Friday 9:00 am - 5:00 pm")]}),(0,a.jsx)("br",{}),s("PST GMT-8, CST GMT-6, EST GMT-5, EET GMT+2, CET GMT+1")]}),(0,a.jsxs)("li",{children:[(0,a.jsx)("strong",{children:s("Monday to Friday 9:00 am - 1:00 pm, 3:00 pm - 5:00 pm")}),(0,a.jsx)("br",{}),s("SGT GMT +8")]}),(0,a.jsxs)("li",{children:[(0,a.jsxs)("strong",{children:[" ",s("Monday to Friday 9:00 am - 4:00 pm")]}),(0,a.jsx)("br",{}),s("AEDT GMT + 11")]}),(0,a.jsxs)("li",{children:[(0,a.jsx)("strong",{children:s("Monday to Friday 9:00 am - 5:00 pm ")}),(0,a.jsx)("br",{}),s("NZDT GMT +12")]}),(0,a.jsxs)("li",{children:[(0,a.jsx)("strong",{children:s("Languages Supported:")})," ",(0,a.jsx)("br",{}),s("English, French (email) and Spanish (email)")]})]})},3)]}),(0,a.jsxs)(eI.$,{colorTheme:(0,eB.gh)("backgroundPrimary"),children:[(0,a.jsx)(ew.H3,{children:s("Other resources")}),(0,a.jsxs)(tI,{numCols:3,children:[(0,a.jsxs)(tP,{children:[(0,a.jsx)(e9(),{src:"/images/resources/resources-academy.png",alt:"",height:32,width:32}),(0,a.jsxs)("div",{children:[(0,a.jsx)("strong",{children:(0,a.jsx)(eW.rU,{to:eY.ay,target:"_blank",rel:"noreferrer",children:s("Hootsuite Academy")})}),s("Master Hootsuite with free online courses.")]})]}),(0,a.jsxs)(tP,{children:[(0,a.jsx)(e9(),{src:"/images/resources/resources-blog.png",alt:"",height:32,width:32}),(0,a.jsxs)("div",{children:[(0,a.jsx)("strong",{children:(0,a.jsx)(eW.rU,{to:eY.Ql,target:"_blank",rel:"noreferrer","aria-label":s("Link to blog for social media tips, strategy, and advice."),children:s("Blog")})}),s("Social media tips, strategy, and advice.")]})]}),(0,a.jsxs)(tP,{children:[(0,a.jsx)(e9(),{src:"/images/resources/resources-library.png",alt:"",height:32,width:32}),(0,a.jsxs)("div",{children:[(0,a.jsx)("strong",{children:(0,a.jsx)(eW.rU,{to:i.singlePageUrls[ts.RESOURCES],children:s("Resource library")})}),s("Hundreds of free resources to help you succeed in social.")]})]}),(0,a.jsxs)(tP,{children:[(0,a.jsx)(e9(),{src:"/images/resources/resources-webinars.png",alt:"",height:32,width:32}),(0,a.jsxs)("div",{children:[(0,a.jsx)("strong",{children:(0,a.jsx)(eW.rU,{to:i.singlePageUrls[ts.WEBINARS],children:s("Webinars")})}),s("Learn from industry experts on a wide range of social topics.")]})]}),(0,a.jsxs)(tP,{children:[(0,a.jsx)(e9(),{src:"/images/resources/resources-whats-new.png",alt:"",height:32,width:32}),(0,a.jsxs)("div",{children:[(0,a.jsx)("strong",{children:(0,a.jsx)(eW.rU,{to:i.singlePageUrls[ts.CHANGELOG],children:s("What’s new")})}),s("New features, fixes, and other improvements to Hootsuite.")]})]}),(0,a.jsxs)(tP,{children:[(0,a.jsx)(e9(),{src:"/images/resources/resources-classroom.png",alt:"",height:32,width:32}),(0,a.jsxs)("div",{children:[(0,a.jsx)("strong",{children:(0,a.jsx)(eW.rU,{to:"/social-media-bootcamp",children:s("Social media bootcamp")})}),s("Learn the fundamentals of social media marketing.")]})]})]})]}),(0,a.jsx)(eI.$,{colorTheme:(0,eB.gh)("backgroundSecondary"),children:(0,a.jsxs)(tk,{children:[(0,a.jsx)(tj,{children:s("Get help on social")}),(0,a.jsxs)(t$,{children:[(0,a.jsxs)(eW.rU,{to:"https://twitter.com/Hootsuite_Help","aria-label":s("Contact us on Twitter"),children:[(0,a.jsx)(ek.JO,{icon:ek.Qy.twitter,size:ek.Uy.md,decorative:!0}),(0,a.jsx)("div",{children:"@Hootsuite_Help"})]}),(0,a.jsxs)(eW.rU,{to:"https://facebook.com/Hootsuite","aria-label":s("Contact us on Facebook"),children:[(0,a.jsx)(ek.JO,{icon:ek.Qy.facebook,size:ek.Uy.md,decorative:!0}),(0,a.jsx)("div",{children:"/Hootsuite"})]}),(0,a.jsxs)(eW.rU,{to:"/security","aria-label":s("Check out our security page"),children:[(0,a.jsx)(ek.JO,{icon:ek.Qy.lock,size:ek.Uy.md,decorative:!0}),(0,a.jsx)("div",{children:s("Security")})]}),(0,a.jsxs)(eW.rU,{to:"http://status.hootsuite.com/","aria-label":s("Check system status"),children:[(0,a.jsx)(ek.JO,{icon:ek.Qy.signal,size:ek.Uy.md,decorative:!0}),(0,a.jsx)("div",{children:s("System Status")})]})]})]})}),d&&(0,a.jsxs)(eI.$,{"data-testid":"helpPageSupport",colorTheme:(0,eB.gh)("tea"),children:[(0,a.jsx)(tj,{children:s("Still can’t find what you’re looking for?")}),(0,a.jsx)(te.h,{ctas:[{buttonType:eH.qh.OUTLINE,href:"http://help.hootsuite.com/requests",label:s("Check existing ticket")},{buttonType:eH.qh.OUTLINE,href:"http://help.hootsuite.com/hc/requests/new",label:s("Submit a support ticket")}]})]})]})},TemplateVsSeries:function(e){let{pageContext:t}=e,{hero:n,cardList:i,textBlockTable:o,subheadingTextBlock:r,rowCollection:s,cta:l,testimonial:d,faq:c,otherVsSeriesHeader:g,otherVsSeriesSubHeader:m,otherVsSeriesCtas:p,ctaBanner:u}=t;return(0,a.jsxs)(a.Fragment,{children:[n&&(0,a.jsx)(n_.V,{...n}),i&&(0,a.jsx)(nU.C,{...i}),o&&(0,a.jsx)(nq.z,{...o}),r&&(0,a.jsx)(nJ,{padding:"none",children:(0,a.jsx)(nY.a,{...r,padding:"none"})}),null==s?void 0:s.map((e,t)=>e&&(0,a.jsx)(nV.P,{...e},t)),l&&(0,a.jsx)(nJ,{children:(0,a.jsx)(nG.z,{...l})}),d&&(0,a.jsx)(tV.g,{...d}),c&&(0,a.jsx)(nQ.U,{...c}),g&&p&&(0,a.jsxs)(nJ,{padding:"bottom",children:[(0,a.jsx)(ew.H2,{children:g}),m&&(0,a.jsx)(nK,{children:m}),(0,a.jsx)(nX,{children:p.map((e,t)=>e&&(0,a.jsx)(nG.z,{...e},t))})]}),u&&(0,a.jsx)(nz.c,{...u})]})}},iT=e=>iS[e];var iW=!0;function iB(e){let{pageContext:t,pageType:n}=e;if(!n)return null;let i=iT(n);return(0,a.jsx)(i,{pageContext:t})}},86271:function(e,t,n){"use strict";n.d(t,{E:function(){return r}});var i=n(85893),o=n(20745),a=n(76433);function r(e){let t=(0,i.jsx)(a.T,{children:e}),n=document.createElement("output");n.setAttribute("aria-live","polite"),(0,o.createRoot)(n).render(t),document.body.append(n),setTimeout(()=>{n.remove()},5e3)}},65879:function(e,t,n){"use strict";n.d(t,{T:function(){return r}});let i={year:"numeric",month:"long",day:"numeric"},o={hour:"2-digit",minute:"2-digit"},a={...o,timeZoneName:"short"};function r(e,t){let n=!(arguments.length>2)||void 0===arguments[2]||arguments[2],r=new Date(e);return{date:r.toLocaleDateString(t,i),time:r.toLocaleTimeString(t,n?a:o)}}}},function(e){e.O(0,[321,412,774,888,179],function(){return e(e.s=14510)}),_N_E=e.O()}]);