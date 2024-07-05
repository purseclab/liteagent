window.phoenix&&(window.phoenix.buildInfo||(window.phoenix.buildInfo=[]),-1===window.phoenix.buildInfo.findIndex((i=>"Phoenix-experience"===i.MFE))&&window.phoenix.buildInfo.push({MFE:"Phoenix-experience",VERSION:"2cd3525",LASTCOMMITDATETIME:"2024-06-21T15:51:12+00:00"}))
/*!
 * 
 *         ============= BUILD INFO =============
 *         MFE: Phoenix-experience
 *         chunkName: component-clientlibs/snackbar.v1/snackbar
 *         VERSION: 2cd3525
 *         BRANCH: HEAD
 *         COMMITHASH: 2cd352592f4492a74a75be384dc603898e740c1e
 *         LASTCOMMITDATETIME: 2024-06-21T15:51:12+00:00
 *         ============= If you're reading this, why not come work with us? https://www.t-mobile.com/careers =============
 */,function(){"use strict";!function(){const i="(min-width: 1024px)";window.Alpine.data("snackbar",(function(){return{snackbars:[],snackbarID:0,isDesktop:!1,init(){window.phoenix?.experience?.utils?.registerMediaQuerySensor?.({max:i,action:i=>this.isDesktop=i}),window.phoenix?.bus?.subscribe("SNACKBAR","SHOW",(i=>{i&&this.showSnackbar?.(i)}))},constructAnimationCssClass(){return this.isDesktop?"tdds-snackbar--animate-down":"tdds-snackbar--animate-up"},setClassContainer(){return`tdds-snackbar tdds-snackbar--visible ${this.constructAnimationCssClass?.()??""}`},hideSnackbar(i){const s=this.snackbars.findIndex((s=>s.id===i));s>-1&&this.snackbars.splice(s,1)},showSnackbar(i){const s={id:this.snackbarID,type:i.payload?.type??"default",isDismissible:i.payload?.isDismissible??!1,isInverse:i.payload?.isInverse??!1,content:i.payload?.content??""};this.snackbars.push(s),s.isDismissible||setTimeout((()=>{this.hideSnackbar?.(s.id)}),6e3),this.snackbarID++}}}))}()}();