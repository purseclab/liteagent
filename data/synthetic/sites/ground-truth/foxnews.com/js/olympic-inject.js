/*! updated; 07-29-2024 03:33 PM **/
!function(){const isHomepage=!!document.querySelector(".fn.homepage"),mobileParent=document.querySelector(".thumbs-2-7"),mobileTarget=document.querySelector(".article.story-2");let componentDataset=null;function initialize(){var ROOT=document.getElementById("olympicMedalsScript");if(ROOT){const year=ROOT.getAttribute("data-year");if(year){ROOT.parentElement.classList.add("medal-parent");var hasIframe=document.getElementById("medals"+year+"Iframe");const baseUrl="https://interactives.ap.org/olympics-medal-tracker-fox/";componentDataset=ROOT.dataset,!function({root,hasIframe,minHeight,year,baseUrl}){hasIframe=hasIframe||function({root,minHeight,year,baseUrl}){var iframe=document.createElement("iframe"),src=baseUrl+"?intcmp=imedalcounter"+year,src=(iframe.src=src,iframe.id="medals"+year+"Iframe",iframe.className="ap-embed medal-iframe",iframe.setAttribute("height",minHeight),iframe.setAttribute("style","overflow: hidden; border: none;"),iframe.setAttribute("scrolling","no"),iframe.setAttribute("marginheight","0"),iframe.setAttribute("allowfullscreen","allowfullscreen"),isHomepage?wrapLink({component:iframe,href:componentDataset?.target}):iframe),year=(root.parentElement.appendChild(src),document.createElement("script"));return year.src=baseUrl+"resize-client.js",year.type="text/javascript",year.defer=!0,document.head.appendChild(year),iframe}({root:root,minHeight:minHeight,year:year,baseUrl:baseUrl});(function(minHeight,year){var styles=document.createElement("style");styles.id="medals"+year+"Styles",styles.textContent=buildStyles(minHeight),document.head.appendChild(styles)})(minHeight,year),function(target,year){window.addEventListener("message",function(payload){var newHeight,payload=payload.data,type=payload.type;"updateHeight"===type&&target&&(newHeight=payload.data,function(height,year){var styles=document.getElementById("medals"+year+"Styles");styles.textContent=buildStyles(height)}(target.height=newHeight,year)),-1<["updateHeight","setBlockInteraction","setAllowedLinks","loadingComplete"].indexOf(type)&&log("postMessage:",payload)})}(hasIframe,year),isHomepage&&function({component}){var existingMobileComponent=mobileParent.querySelector(".medal-wrapper");existingMobileComponent&&existingMobileComponent.remove();existingMobileComponent=wrapLink({component:component,href:componentDataset?.target,context:"mobile"});mobileParent.insertBefore(existingMobileComponent,mobileTarget)}({component:hasIframe.cloneNode(!0),parent:mobileParent,target:mobileTarget})}({root:ROOT,hasIframe:hasIframe,minHeight:620,year:year,baseUrl:baseUrl}),window.addEventListener("storage",function(event){var src;"apps_isDarkMode"===event.key&&(event=document.getElementById("medals"+year+"Iframe"),src=baseUrl+"?intcmp=imedalcounter"+year,event.src=src)})}else log("Year attribute is missing")}else log('Script element with id "olympicMedalsScript" not found')}function log(){var args=["%c MedalInjector ->","border-left:2px solid lightblue;"].concat([].slice.call(arguments));-1<window.location.search.indexOf("_log=1")&&window.console.log.apply(this,args)}function buildStyles(height){return`
            .fn.homepage .medal-wrapper {
                padding: 0;
            }
            .category-olympics .medal-parent {
                margin-bottom: 12px;
            }
            .medal-iframe {
                display: block;
                margin: auto auto;
                border: 0;
                height: ${height}px; overflow: hidden;
                grid-area: 1 / 1;
            }
            .medal-wrapper {
                position: relative;
                display:grid;
                justify-content: center;
                width: 100%;
            }
            .medal-wrapper.mobile {
                display: grid;
                margin: 16px 0;
            }
            .medal-link {
                display: block;
                grid-area: 1 / 1;
                z-index: 1;
            }
            @media screen and (min-width: 768px) {
                .medal-wrapper.mobile {
                    display: none;
                }
            }
        `}function wrapLink({component,context=""}){var medalWrapper=document.createElement("div"),context=(medalWrapper.className="medal-wrapper "+context,document.createElement("a")),url=(context.className="medal-link",context.href=componentDataset?.target,componentDataset?.target),el=context;try{var hashVal=new URL(url).hash.replace(/\#&_intcmp=/gi,"");if(!hashVal)throw new Error('missing "_intcmp" hash');el.dataset.omtrIntcmp=hashVal}catch(e){log(e.message)}return medalWrapper.appendChild(component),medalWrapper.appendChild(context),medalWrapper}window?.FNC?.core?._readyListener&&"function"==typeof window.FNC.core._readyListener.attach?window.FNC.core._readyListener.attach(initialize):"loading"===document.readyState?document.addEventListener("DOMContentLoaded",initialize):initialize()}();