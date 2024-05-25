(globalThis.webpackChunkverso=globalThis.webpackChunkverso||[]).push([[6128],{94005:(e,o,n)=>{const t=n(45697),i=n(67294),{useIntl:a}=n(5917),{components:l}=n(23157),{default:r}=n(65341),{ControlsWrapper:s,ApplyButton:d,ClearAllButton:p}=n(3060),c=e=>{const{formatMessage:o}=a();return i.createElement(l.Menu,{...e},e.children,i.createElement(s,null,i.createElement(p,{onClick:e.selectProps.handleReset},e.clearAllButtonLabel||o(r.clearAllButtonLabel)),i.createElement(d,{onClick:e.selectProps.handleApply},e.applyButtonLabel||o(r.applyButtonLabel))))};c.propTypes={applyButtonLabel:t.string,children:t.node,clearAllButtonLabel:t.string,selectProps:t.shape({handleApply:t.func,handleReset:t.func})},e.exports=c},3060:(e,o,n)=>{const{default:t}=n(51117),{getTypographyStyles:i,getColorToken:a,calculateSpacing:l}=n(79720),r=t.div.withConfig({displayName:"ControlsWrapper"})`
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
`,d=t.button.withConfig({displayName:"ClearAllButton"})`
  margin: 1rem;
  background: transparent;
  color: ${a("colors.interactive.base.black")};
  ${({theme:e})=>i(e,"typography.definitions.foundation.link-secondary")};
`;e.exports={ControlsWrapper:r,ApplyButton:s,ClearAllButton:d}},86128:(e,o,n)=>{const t=n(94184),i=n(45697),a=n(67294),{components:l}=n(23157),r=n(79e3),{SearchResultOption:s}=n(4836),d=n(61143),p=n(94005),{AsyncDropdownSelect:c,DropdownWrapper:u,DropdownName:h,DropdownSelect:b}=n(78079),{trackComponent:g}=n(40199),m=({innerProps:e})=>a.createElement("span",{...e,className:"dropdown__icon"},a.createElement(r,null));m.propTypes={innerProps:i.any};const w=(e,o,n)=>e&&Object.keys(e).length>0||!n?void 0:o,y=()=>({}),f=()=>{},_=e=>{const{data:o,isSelected:n,label:t,options:i,value:r}=e;return a.createElement("div",null,a.createElement(l.Option,{...e},a.createElement(d.Checkbox,{formName:"option-with-checkbox",index:i.map(((e,n)=>e===o?n:0)).filter(Number.isFinite)[0],isChecked:n,label:t,name:r,onChangeHandler:f,value:r})))};_.propTypes={data:i.shape({label:i.string,value:i.string}),isSelected:i.bool,label:i.string,options:i.array,value:i.string.isRequired};const v=({assistiveLabel:e,className:o,selectedValue:n,defaultValue:i,dropdownInputName:l,hasEnableGreyout:r,hasNoPadding:d,hideBackgroundColor:f,instanceId:v,inputAttributes:$,isAsyncSelect:C,isDisabled:k,isDropdownMenuOpen:S,isInline:x,loadOptions:O,noOptionsMessage:M,onInputChange:N,configWidth:A,options:E,variations:{isMultiSelect:D,isSearchable:T},hasMenuControls:B,placeholderText:I,shouldCloseMenuOnSelect:R,shouldControlShowValue:P,shouldHideSelectedOptions:W,shouldRenderOptionWithCheckbox:L,shouldShowPlaceholderText:V,DropdownIcon:F,isClearable:j,isMenuOpen:q,onKeyUp:G,variationName:H,onFilterApplyCallback:z,onFilterResetCallback:K,onMenuCloseCallback:U})=>{const[Y,Z]=a.useState(!1);a.useEffect((()=>{Z(S)}),[S]);const J={...$,...n?{value:n}:{},className:"dropdown__field",classNamePrefix:"dropdown",components:{...B&&E&&{Menu:p},DropdownIndicator:F||m,...L&&{Option:_},...C&&{Option:s}},closeMenuOnSelect:R,controlShouldRenderValue:P,defaultValue:i,hasEnableGreyout:r,hideSelectedOptions:W,instanceId:v,isClearable:j,isDisabled:k,isSearchable:T,isAsyncSelect:C,isMenuOpen:q,isMulti:D,menuIsOpen:Y,...B&&{onMenuOpen:()=>Z(!0),onMenuClose:()=>{Z(!1),U&&U()},handleApply:()=>{Z(!1),z&&z(n)},handleReset:()=>{const e=n.filter((e=>!E.includes(e)));K&&K(e)}},name:l,noOptionsMessage:()=>(e=>`${e}`)(M),onChange:N,onInputChange:G,options:E,placeholder:w(i,I,V),styles:{input:y},hideBackgroundColor:f,isInline:x};return a.useEffect((()=>{g("Dropdown",H)}),[H]),a.createElement(u,{className:t("dropdown",o,T?"dropdown--async":"dropdown--static"),isInline:x,isDisabled:k,configWidth:A},e&&a.createElement(h,{className:"dropdown__assistive-label",hasNoPadding:d,configWidth:A},e),C?a.createElement(c,{...J,loadOptions:O}):a.createElement(b,{configWidth:A,...J}))};v.propTypes={assistiveLabel:i.string,className:i.string,configWidth:i.string,defaultValue:i.shape({label:i.string.isRequired,value:i.string}),DropdownIcon:i.func,dropdownInputName:i.string,hasEnableGreyout:i.bool,hasMenuControls:i.bool,hasMultipleValues:i.bool,hasNoPadding:i.bool,hideBackgroundColor:i.bool,inputAttributes:i.object,instanceId:i.string,isAsyncSelect:i.bool,isClearable:i.bool,isDisabled:i.bool,isDropdownMenuOpen:i.bool,isInline:i.bool,isMenuOpen:i.bool,loadOptions:i.func,noOptionsMessage:i.string,onFilterApplyCallback:i.func,onFilterResetCallback:i.func,onInputChange:i.func,onKeyUp:i.func,onMenuCloseCallback:i.func,options:i.arrayOf(i.shape({label:i.string.isRequired,value:i.string})).isRequired,placeholderText:i.string,selectedValue:i.oneOfType([i.shape({label:i.string.isRequired,value:i.string}),i.arrayOf(i.shape({label:i.string.isRequired,value:i.string}))]),shouldCloseMenuOnSelect:i.bool,shouldControlShowValue:i.bool,shouldHideSelectedOptions:i.bool,shouldRenderOptionWithCheckbox:i.bool,shouldShowPlaceholderText:i.bool,value:i.string,variationName:i.string,variations:i.shape({isMultiSelect:i.bool,isSearchable:i.bool})},v.defaultProps={hasEnableGreyout:!1,hasMenuControls:!1,hasMultipleValues:!1,hideBackgroundColor:!1,isClearable:!1,noOptionsMessage:"No options",shouldCloseMenuOnSelect:!0,shouldControlShowValue:!0,shouldHideSelectedOptions:!1,shouldRenderOptionWithCheckbox:!1,shouldShowPlaceholderText:!0,variations:{isMultiSelect:!1,isSearchable:!1}},v.DropdownIndicator=m,e.exports=v},4836:(e,o,n)=>{Object.defineProperty(o,"__esModule",{value:!0}),o.SearchResultOption=void 0;const t=n(45697),i=n(67294),{components:a}=n(23157);o.SearchResultOption=e=>{const{data:o,label:n}=e,{inputValue:t}=o;return i.createElement(i.Fragment,null,i.createElement(a.Option,{...e},(l=n,r=t,i.createElement("span",null,l.split(new RegExp(`(${r})`,"i")).map(((e,o)=>e.toLowerCase()===r.toLowerCase()?i.createElement("b",{key:o},e):e))))));var l,r},o.SearchResultOption.propTypes={data:t.shape({value:t.string,label:t.string,inputValue:t.string}),label:t.string}},78079:(e,o,n)=>{const{default:t,css:i}=n(51117),a=n(23157).default,l=n(59410).Z,{calculateSpacing:r,getColorStyles:s,getTypographyStyles:d,getInputFieldStyles:p,getColorToken:c}=n(79720),{INTERACTIVE:{timingButtonDefault:u},BREAKPOINTS:h}=n(85326),{BaseText:b}=n(73049),g=t.label.withConfig({displayName:"DropdownWrapper"})`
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
`;e.exports={AsyncDropdownSelect:_,DropdownWrapper:g,DropdownName:m,DropdownSelect:f}},65341:(e,o,n)=>{Object.defineProperty(o,"__esModule",{value:!0});const t=n(5917);o.default=(0,t.defineMessages)({applyButtonLabel:{id:"CustomMenuButtons.Apply",defaultMessage:"APPLY",description:"Label for apply button on custom menu buttons for dropdown"},clearAllButtonLabel:{id:"CustomMenuButtons.ClearAll",defaultMessage:"Clear all",description:"Label for clear all button on custom menu buttons for dropdown"}})}}]);