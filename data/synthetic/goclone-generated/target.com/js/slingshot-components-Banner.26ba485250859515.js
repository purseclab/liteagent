"use strict";(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[8025],{64022:function(e,t,r){r.d(t,{SC:function(){return l},ai:function(){return d},o_:function(){return s},vg:function(){return i}});var n=r(82759);let a=e=>null==e?void 0:e.replace("px",""),o="320px",i={xxs:"12",xs:"15",sm:"18.75",md:"23.4375",lg:"29.296875",xl:"36.62109375",xxl:"45.7763671875",xxxl:"57.220458984375"},l=(e,t)=>{let r=Number(a(e));return`${Number(t)/r*100}vw`},s=`
  @media (min-width: 0) {
    .storycard--headline {
      font-size: ${l(o,i.md)};
    }

    .storycard--detail {
      font-size: ${l(o,i.xs)};
    }
  }

  @media (min-width: ${n.breakpoints.md}) {
    .storycard--headline {
      font-size: ${l(n.breakpoints.md,i.lg)};
    }

    .storycard--detail {
      font-size: ${l(n.breakpoints.md,i.sm)};
    }
  }

  @media (min-width: ${n.breakpoints.lg}) {
    .storycard--headline {
      font-size: ${l(n.breakpoints.lg,i.lg)};
    }

    .storycard--detail {
      font-size: ${l(n.breakpoints.lg,i.sm)};
    }
  }

  @media (min-width: ${n.breakpoints.xl}) {
    .storycard--headline {
      font-size: ${+i.xl}px;
    }

    .storycard--detail {
      font-size: ${+i.md}px;
    }
  }
`,d=`
  @media (min-width: 0) {
    .storycard--headline {
      font-size: ${l(o,i.xxs)};
    }

    .storycard--detail {
      font-size: ${l(o,i.xxs)};
    }
  }

  @media (min-width: ${n.breakpoints.md}) {
    .storycard--headline {
      font-size: ${l(n.breakpoints.md,i.xs)};
    }

    .storycard--detail {
      font-size: ${l(n.breakpoints.md,i.xxs)};
    }
  }

  @media (min-width: ${n.breakpoints.lg}) {
    .storycard--headline {
      font-size: ${l(n.breakpoints.lg,i.xs)};
    }

    .storycard--detail {
      font-size: ${l(n.breakpoints.lg,i.xxs)};
    }
  }

  @media (min-width: ${n.breakpoints.xl}) {
    .storycard--headline {
      font-size: ${+i.sm}px;
    }

    .storycard--detail {
      font-size: ${+i.xs}px;
    }
  }
`},86748:function(e,t,r){r.r(t),r.d(t,{BANNER_TEST_ID:function(){return h},Banner:function(){return x}});var n=r(8307),a=r(85893),o=r(37753),i=r(19521),l=r(82759),s=r(64022);let d=e=>{let t=l.space.generic;switch(e){case"tiny":return t.x1;case"tight":return t.x3;case"standard":case"default":return t.x4;case"wide":return t.x5;case"jumbo":return t.x8;default:return"0"}},c=i.ZP.div.withConfig({displayName:"styles__BannerWrapper",componentId:"sc-184cqtp-0"})(["position:relative;z-index:0;display:block;overflow:hidden;max-width:1200px;margin:"," auto ",";line-height:1;border-bottom:1.5px solid white;background-color:",";",";border-radius:",";@media (max-width:","){margin-left:",";margin-right:",";}.banner--link{display:block;color:",";&:focus{outline-offset:-3px;}}.storycard--text{color:",";justify-content:center;text-align:center;padding:"," 0;}.storycard--headline{margin-bottom:",";padding-bottom:0;}"],e=>d(e.marginTop),e=>d(e.marginBottom),e=>{var t;return null!==(t=e.bgColor)&&void 0!==t?t:l.colors.palette.gray.darkest},s.o_,({corners_rounded:e})=>e?l.border.radius.x3:0,l.breakpoints.xl,({corners_rounded:e})=>e?l.space.generic.x4:"0",({corners_rounded:e})=>e?l.space.generic.x4:"0",e=>e.textColor,e=>e.textColor,l.space.generic.x3,l.space.generic.x1);var p=r(60423);let u=({children:e,links:t=[],linkType:r="none"})=>{var n;if("url"!==r||!(null!==(n=t[0])&&void 0!==n&&n.link_url))return(0,a.jsx)(a.Fragment,{children:e});let o=t[0];return(0,a.jsx)(p.F,{className:"banner--link","data-lnk":o.link_tag,"data-test":"banner-link",href:o.link_url,underline:"invert",children:e})};u.displayName="BannerLink";let g={gray:l.colors.palette.gray.medium,grayDark:l.colors.palette.gray.dark,grayDarkest:l.colors.palette.gray.darkest,grayLight:l.colors.palette.gray.light,grayLightest:l.colors.palette.gray.lightest,green:l.colors.palette.green.default,greenDark:l.colors.palette.green.dark,orange:l.colors.palette.orange.default,orangeDark:l.colors.palette.orange.dark,orangeLight:l.colors.palette.orange.light,blue:l.colors.palette.blue.default,red:l.colors.palette.red.default,redDark:l.colors.palette.red.dark,redDarkest:l.colors.interactive.primary.active,transparent:"transparent",white:l.colors.palette.white,yellow:l.colors.palette.yellow.default,darkRed:l.colors.palette.red.dark,black:l.colors.palette.gray.darkest},y={dark:l.colors.palette.gray.darkest,light:l.colors.palette.white},f=e=>e&&Object.keys(g).includes(e)?g[e]:e,b=(e,t)=>{var r;let{white:n,gray:a}=l.colors.palette;return e?null!==(r=y[e])&&void 0!==r?r:n:"white"===t?a.darkest:n};function m(e,t){var r=Object.keys(e);if(Object.getOwnPropertySymbols){var n=Object.getOwnPropertySymbols(e);t&&(n=n.filter(function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable})),r.push.apply(r,n)}return r}let h="@web/SlingshotComponents/Banner",x=({content:e})=>{let{background_color:t,margin_bottom:r,margin_top:i,text_color:l,links:s,link_type:d,headline:p,subhead:g,corners_rounded:y}=function(e){for(var t=1;t<arguments.length;t++){var r=null!=arguments[t]?arguments[t]:{};t%2?m(Object(r),!0).forEach(function(t){(0,n.Z)(e,t,r[t])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(r)):m(Object(r)).forEach(function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(r,t))})}return e}({},e);return(0,a.jsx)(c,{bgColor:f(t),corners_rounded:y,"data-test":h,marginBottom:r,marginTop:i,textColor:b(l,t),children:(0,a.jsx)(u,{links:s,linkType:d,children:(0,a.jsxs)("div",{className:"storycard--text",children:[p&&(0,o.K)(p,"h2","storycard--headline"),g&&(0,o.K)(g,"div","storycard--detail")]})})})};x.displayName="Banner"},37753:function(e,t,r){r.d(t,{K:function(){return i}});var n=r(8307),a=r(85893);function o(e,t){var r=Object.keys(e);if(Object.getOwnPropertySymbols){var n=Object.getOwnPropertySymbols(e);t&&(n=n.filter(function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable})),r.push.apply(r,n)}return r}let i=(e,t="div",r,i)=>(0,a.jsx)(t,function(e){for(var t=1;t<arguments.length;t++){var r=null!=arguments[t]?arguments[t]:{};t%2?o(Object(r),!0).forEach(function(t){(0,n.Z)(e,t,r[t])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(r)):o(Object(r)).forEach(function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(r,t))})}return e}({className:r,dangerouslySetInnerHTML:{__html:e}},i))}}]);