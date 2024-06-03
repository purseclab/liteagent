(globalThis.webpackChunkverso=globalThis.webpackChunkverso||[]).push([[1446],{73812:(e,o,n)=>{const t=n(5556),i=n(96540),{useIntl:a}=n(3442),{components:l}=n(46005),{default:r}=n(5943),{ControlsWrapper:s,ApplyButton:d,ClearAllButton:p}=n(89051),c=e=>{const{formatMessage:o}=a();return i.createElement(l.Menu,{...e},e.children,i.createElement(s,{onTouchEnd:e=>{e.stopPropagation()}},i.createElement(p,{onClick:e.selectProps.handleReset},e.clearAllButtonLabel||o(r.clearAllButtonLabel)),i.createElement(d,{onClick:e.selectProps.handleApply},e.applyButtonLabel||o(r.applyButtonLabel))))};c.propTypes={applyButtonLabel:t.string,children:t.node,clearAllButtonLabel:t.string,selectProps:t.shape({handleApply:t.func,handleReset:t.func})},e.exports=c},89051:(e,o,n)=>{const{default:t}=n(75999),{getTypographyStyles:i,getColorToken:a,calculateSpacing:l}=n(26865),r=t.div.withConfig({displayName:"ControlsWrapper"})`
  display: flex;
  justify-content: space-between;
  border: solid 1px #ccc;
  border-top: none;
`,s=t.button.withConfig({displayName:"ApplyButton"})`
  margin: 1rem;
  background: #000;
  padding: ${l(1.25)};
  width: ${l(8)};
  color: ${a("colors.interactive.base.white")};
  ${({theme:e})=>i(e,"typography.definitions.utility.button-core")};

  &,
  &:focus,
  &:hover {
    text-decoration: none;
  }
`,d=t.button.withConfig({displayName:"ClearAllButton"})`
  margin: 1rem;
  background: transparent;
  color: ${a("colors.interactive.base.black")};
  ${({theme:e})=>i(e,"typography.definitions.foundation.link-secondary")};

  &,
  &:focus,
  &:hover {
    text-decoration: none;
  }
`;e.exports={ControlsWrapper:r,ApplyButton:s,ClearAllButton:d}},11446:(e,o,n)=>{const t=n(32485),i=n(5556),a=n(96540),{useState:l}=n(96540),{components:r}=n(46005),s=n(708),{SearchResultOption:d}=n(66510),p=n(67685),c=n(73812),{AsyncDropdownSelect:u,DropdownWrapper:h,DropdownName:b,DropdownSelect:g}=n(58293),{trackComponent:m}=n(92716),w=({innerProps:e})=>a.createElement("span",{...e,className:"dropdown__icon"},a.createElement(s,null));w.propTypes={innerProps:i.any};const y=(e,o,n)=>e&&Object.keys(e).length>0||!n?void 0:o,f=()=>({}),_=()=>{},v=e=>{const{data:o,isSelected:n,label:t,options:i,value:l}=e;return a.createElement("div",null,a.createElement(r.Option,{...e},a.createElement(p.Checkbox,{formName:"option-with-checkbox",index:i.map(((e,n)=>e===o?n:0)).filter(Number.isFinite)[0],isChecked:n,label:t,name:l,onChangeHandler:_,value:l})))};v.propTypes={data:i.shape({label:i.string,value:i.string}),isSelected:i.bool,label:i.string,options:i.array,value:i.string.isRequired};const $=({assistiveLabel:e,className:o,selectedValue:n,defaultValue:i,dropdownInputName:r,hasEnableGreyout:s,hasNoPadding:p,hideBackgroundColor:_,instanceId:$,inputAttributes:C,isAsyncSelect:k,isDisabled:x,isDropdownMenuOpen:S,isInline:O,loadOptions:M,noOptionsMessage:N,onInputChange:A,onKeyUp:E,configWidth:T,options:D,variations:{isMultiSelect:I,isSearchable:B},hasMenuControls:R,placeholderText:P,shouldCloseMenuOnSelect:W,shouldControlShowValue:L,shouldHideSelectedOptions:V,shouldRenderOptionWithCheckbox:F,shouldShowPlaceholderText:j,DropdownIcon:q,isClearable:G,isMenuOpen:H,variationName:z,onFilterApplyCallback:K,onFilterResetCallback:U,onMenuCloseCallback:Y})=>{const[J,Q]=l(!1),[X,Z]=l("");a.useEffect((()=>{Q(S)}),[S]);const ee={...C,...n?{value:n}:{},className:"dropdown__field",classNamePrefix:"dropdown",components:{...R&&D&&{Menu:c},DropdownIndicator:q||w,...F&&{Option:v},...k&&{Option:d}},closeMenuOnSelect:W,controlShouldRenderValue:L,defaultValue:i,hasEnableGreyout:s,hideSelectedOptions:V,instanceId:$,isClearable:G,blurInputOnSelect:!1,isDisabled:x,isSearchable:B,isAsyncSelect:k,isMenuOpen:H,isMulti:I,menuIsOpen:J,...R&&{onMenuOpen:()=>Q(!0),onMenuClose:()=>{Q(!1),Y&&Y()},handleApply:()=>{Q(!1),K&&K(n)},handleReset:()=>{const e=n.filter((e=>!D.includes(e)));U&&U(e)}},name:r,noOptionsMessage:()=>(e=>`${e}`)(N),onChange:A,...R?{onInputChange:(e,o)=>{"input-change"===o.action&&e!==X&&Z(e)},inputValue:X}:{onInputChange:E},options:D,placeholder:y(i,P,j),styles:{input:f},hideBackgroundColor:_,isInline:O};return a.useEffect((()=>{m("Dropdown",z)}),[z]),a.createElement(h,{className:t("dropdown",o,B?"dropdown--async":"dropdown--static"),isInline:O,isDisabled:x,configWidth:T},e&&a.createElement(b,{className:"dropdown__assistive-label",hasNoPadding:p,configWidth:T},e),k?a.createElement(u,{...ee,loadOptions:M}):a.createElement(g,{configWidth:T,...ee}))};$.propTypes={assistiveLabel:i.string,className:i.string,configWidth:i.string,defaultValue:i.shape({label:i.string.isRequired,value:i.string}),DropdownIcon:i.func,dropdownInputName:i.string,hasEnableGreyout:i.bool,hasMenuControls:i.bool,hasMultipleValues:i.bool,hasNoPadding:i.bool,hideBackgroundColor:i.bool,inputAttributes:i.object,instanceId:i.string,isAsyncSelect:i.bool,isClearable:i.bool,isDisabled:i.bool,isDropdownMenuOpen:i.bool,isInline:i.bool,isMenuOpen:i.bool,loadOptions:i.func,noOptionsMessage:i.string,onFilterApplyCallback:i.func,onFilterResetCallback:i.func,onInputChange:i.func,onKeyUp:i.func,onMenuCloseCallback:i.func,options:i.arrayOf(i.shape({label:i.string.isRequired,value:i.string})).isRequired,placeholderText:i.string,selectedValue:i.oneOfType([i.shape({label:i.string.isRequired,value:i.string}),i.arrayOf(i.shape({label:i.string.isRequired,value:i.string}))]),shouldCloseMenuOnSelect:i.bool,shouldControlShowValue:i.bool,shouldHideSelectedOptions:i.bool,shouldRenderOptionWithCheckbox:i.bool,shouldShowPlaceholderText:i.bool,value:i.string,variationName:i.string,variations:i.shape({isMultiSelect:i.bool,isSearchable:i.bool})},$.defaultProps={hasEnableGreyout:!1,hasMenuControls:!1,hasMultipleValues:!1,hideBackgroundColor:!1,isClearable:!1,noOptionsMessage:"No options",shouldCloseMenuOnSelect:!0,shouldControlShowValue:!0,shouldHideSelectedOptions:!1,shouldRenderOptionWithCheckbox:!1,shouldShowPlaceholderText:!0,variations:{isMultiSelect:!1,isSearchable:!1}},$.DropdownIndicator=w,e.exports=$},66510:(e,o,n)=>{Object.defineProperty(o,"__esModule",{value:!0}),o.SearchResultOption=void 0;const t=n(5556),i=n(96540),{components:a}=n(46005);o.SearchResultOption=e=>{const{data:o,label:n}=e,{inputValue:t}=o;return i.createElement(i.Fragment,null,i.createElement(a.Option,{...e},(l=n,r=t,i.createElement("span",null,l.split(new RegExp(`(${r})`,"i")).map(((e,o)=>e.toLowerCase()===r.toLowerCase()?i.createElement("b",{key:o},e):e))))));var l,r},o.SearchResultOption.propTypes={data:t.shape({value:t.string,label:t.string,inputValue:t.string}),label:t.string}},58293:(e,o,n)=>{const{default:t,css:i}=n(75999),a=n(46005).default,l=n(38943).A,{calculateSpacing:r,getColorStyles:s,getTypographyStyles:d,getInputFieldStyles:p,getColorToken:c}=n(26865),{INTERACTIVE:{timingButtonDefault:u},BREAKPOINTS:h}=n(96472),{BaseText:b}=n(18730),g=t.label.withConfig({displayName:"DropdownWrapper"})`
  display: block;
  position: relative;
  ${({configWidth:e})=>e?`width: ${e}%;`:""}
  ${({isDisabled:e})=>e?"cursor: default;\n        pointer-events: none;":""}

  ${({isInline:e})=>e?`display: flex;\n      justify-content: space-between;\n      margin-bottom: 0;\n      width: 100%;\n      @media (min-width: ${h.md}) {\n        align-items: center;\n        width: max-content;\n      }\n      .dropdown__assistive-label {\n        margin-right: ${r(1)};\n        padding-bottom: 0;\n      }\n      `:""}
`,m=t(b).withConfig({displayName:"DropdownName"})`
  ${({theme:e,typeToken:o})=>d(e,o)};
  display: block;
  ${({hasNoPadding:e})=>!e&&`padding-bottom: ${r(1)};`}
  ${({theme:e,colorToken:o})=>s(e,"color",o)};
`;m.defaultProps={as:"span",colorToken:"colors.interactive.base.black",typeToken:"typography.definitions.utility.label"};const w=i`
  .dropdown__value-container {
    ${({theme:e})=>p(e,"active","border")}
    ${({theme:e})=>p(e,"active","background")}
  }

  .dropdown__placeholder,
  .dropdown__single-value {
    ${({theme:e})=>p(e,"active","text")}
  }

  .dropdown__icon {
    svg {
      ${({theme:e})=>p(e,"active","icon")}
    }
  }
`,y=i`
  min-width: ${r(21)};

  .dropdown--disabled {
    cursor: default;
    pointer-events: none;
  }

  .dropdown__assistive-label {
    ${({theme:e})=>d(e,"typography.definitions.utility.label")};
    display: block;
    padding-bottom: ${r(1)};
    ${({theme:e})=>s(e,"color","colors.interactive.base.black")};
  }

  .dropdown__control {
    position: relative;
    align-items: initial;
    border: none;
    border-radius: 0;
    padding: 0;
    width: 100%;
    overflow: hidden;
    text-align: left;
  }

  ${({hideBackgroundColor:e})=>e?"\n    .dropdown__control,\n    .dropdown__value-container {\n      background-color: unset;\n    }":""}

  .dropdown__control--is-focused {
    ${w}
  }

  .dropdown__control--menu-is-open {
    box-shadow: none;
  }

  .dropdown__control--is-disabled {
    .dropdown__value-container {
      ${({theme:e})=>p(e,"disabled","border")}
      ${({hasEnableGreyout:e,theme:o})=>e?"opacity:0.5":p(o,"disabled","background")}
    }

    .dropdown__placeholder,
    .dropdown__single-value {
      ${({theme:e})=>p(e,"disabled","text")}
    }

    .dropdown__icon {
      svg {
        ${({theme:e})=>p(e,"disabled","icon")}
      }
    }
  }

  .dropdown__value-container {
    ${({theme:e})=>p(e,"normal","border")}
    ${({theme:e})=>p(e,"normal","background")}
    ${({theme:e})=>d(e,"typography.definitions.utility.input-core")};
    display: flex;
    align-items: center;
    transition-property: background, border;
    transition-duration: ${u};
    transition-timing-function: ease-in;
    box-shadow: none;
    padding: ${r(2)} ${r(6)}
      ${r(2)} ${r(1)};
    height: 50px;
    overflow: hidden;

    /* styles the searchable dropdown's input when typing  */
    > .css-0:first-child {
      ${({theme:e})=>p(e,"active","text")}
      display: inline-block;
      position: relative;
      top: initial;
      transform: none;
      margin: 0;
      width: 100%;
      max-width: 100%;
    }
  }

  .dropdown__value-container--has-value {
    ${({theme:e})=>p(e,"valid","border")}
    ${({theme:e})=>p(e,"valid","background")}

    .dropdown__icon {
      svg {
        ${({theme:e})=>p(e,"valid","icon")}
      }
    }

    .dropdown__input-container {
      position: absolute;
    }
  }

  /* prevent long searchable input string from running into icon container
    overrides react-select auto-generated width of input field  */
  .dropdown__input {
    input {
      && {
        padding-right: ${r(6)};
      }
    }
  }

  .dropdown__placeholder {
    position: absolute;
  }

  .dropdown__placeholder,
  .dropdown__single-value {
    ${({theme:e})=>p(e,"normal","text")}
    ${({theme:e})=>d(e,"typography.definitions.utility.input-core")};
    display: inline-block;
    top: initial;
    transform: none;
    transition: color ${u} ease-in;
    margin: 0;
    max-width: initial;

    .dropdown__value-container--has-value & {
      ${({theme:e})=>p(e,"valid","text")}
    }
  }

  .dropdown__indicators {
    position: absolute;
    top: 0;
    right: 0;
    bottom: 0;
  }

  .dropdown__indicator-separator {
    width: 0;
  }

  .dropdown__icon {
    top: 50%;
    margin-right: ${r(2)};

    svg {
      ${({theme:e})=>p(e,"normal","icon")}
      width: 10px;
      height: 10px;
      stroke: black;
      stroke-width: 3px;
    }
  }

  .dropdown__menu {
    animation: dropdown-menu-fade-in ${u} ease;
    margin: 0;
    border: 0;
    border-radius: 0;
    box-shadow: none;
    width: 100%;
  }

  @keyframes dropdown-menu-fade-in {
    0% {
      opacity: 0;
    }

    100% {
      opacity: 1;
    }
  }

  .dropdown__menu-list {
    ${({theme:e})=>p(e,"normal","border")}
    border-top: none;
    border-right: none;
    border-left: none;
    padding: 0;
    max-height: ${r(20)};
  }

  .dropdown__menu-notice,
  .dropdown__option {
    ${({theme:e})=>p(e,"normal","border")}
    ${({theme:e})=>d(e,"typography.definitions.utility.input-core")};
    position: relative;
    border-top: none;
    background-color: transparent;
    padding: ${r(1)} ${r(2)};
    min-height: ${r(5)};
    text-align: left;
    text-decoration: none;
    line-height: unset;
    ${({theme:e})=>s(e,"color","colors.interactive.base.black")};
    transition-duration: ${u};
    transition-property: color, background;
    transition-timing-function: ease-in;

    &::before {
      ${({theme:e})=>p(e,"normal","background")}
    }

    /* remove last list option border to avoid double border with bottom of menu list  */
    &:last-of-type {
      border-bottom: 0;
    }

    &:active,
    &:focus,
    &:hover {
      /* override color provided by react-select */
      background-color: transparent;
    }

    &:not(.dropdown__option--is-selected):not(
        .dropdown__menu-notice--no-options
      ) {
      &:active::after,
      &:focus::after,
      &:hover::after {
        position: absolute;
        top: 0;
        left: 0;
        opacity: 0.4;
        z-index: -1;
        ${({theme:e})=>s(e,"background-color","colors.interactive.base.light")};
        width: 100%;
        height: 100%;
        content: '';
      }
    }
  }

  .css-d7l1ni-option {
    /* stylelint-disable declaration-no-important */
    background-color: ${c("colors.interactive.base.hover")} !important;
    /* stylelint-enable declaration-no-important */
  }

  :not(.dropdown__option--is-selected) {
    &.dropdown__option--is-focused::after {
      position: absolute;
      top: 0;
      left: 0;
      opacity: 0.4;
      z-index: -1;
      ${({theme:e})=>s(e,"background-color","colors.interactive.base.light")};
      width: 100%;
      height: 100%;
      content: '';
    }
  }

  .dropdown__option--is-selected::after {
    position: absolute;
    top: 0;
    left: 0;
    opacity: 1;
    z-index: -1;
    ${({theme:e})=>s(e,"background-color","colors.interactive.base.light")};
    width: 100%;
    height: 100%;
    content: '';
  }
`,f=t(a).withConfig({displayName:"DropdownSelect"})`
  ${y}

  ${({configWidth:e})=>e?"width: 100%;":""}
`,_=t(l).withConfig({displayName:"AsyncDropdownSelect"})`
  ${y}
  .dropdown__value-container {
    font-weight: bold;
  }
`;e.exports={AsyncDropdownSelect:_,DropdownWrapper:g,DropdownName:m,DropdownSelect:f}},5943:(e,o,n)=>{Object.defineProperty(o,"__esModule",{value:!0});const t=n(3442);o.default=(0,t.defineMessages)({applyButtonLabel:{id:"CustomMenuButtons.Apply",defaultMessage:"APPLY",description:"Label for apply button on custom menu buttons for dropdown"},clearAllButtonLabel:{id:"CustomMenuButtons.ClearAll",defaultMessage:"Clear all",description:"Label for clear all button on custom menu buttons for dropdown"}})}}]);