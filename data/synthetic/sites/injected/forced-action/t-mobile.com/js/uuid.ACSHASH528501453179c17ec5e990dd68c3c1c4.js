window.phoenix&&(window.phoenix.buildInfo||(window.phoenix.buildInfo=[]),-1===window.phoenix.buildInfo.findIndex((n=>"Phoenix-platform"===n.MFE))&&window.phoenix.buildInfo.push({MFE:"Phoenix-platform",VERSION:"7f58fc3",LASTCOMMITDATETIME:"2024-06-21T20:25:18+00:00"}))
/*!
 * 
 *         ============= BUILD INFO =============
 *         MFE: Phoenix-platform
 *         chunkName: vendor-clientlibs/uuid/uuid
 *         VERSION: 7f58fc3
 *         BRANCH: HEAD
 *         COMMITHASH: 7f58fc3d866f8834af5e279b71fe4c3d0f26d485
 *         LASTCOMMITDATETIME: 2024-06-21T20:25:18+00:00
 *         ============= If you're reading this, why not come work with us? https://www.t-mobile.com/careers =============
 */,function(){"use strict";var n={randomUUID:"undefined"!=typeof crypto&&crypto.randomUUID&&crypto.randomUUID.bind(crypto)};let o;const t=new Uint8Array(16);function r(){if(!o&&(o="undefined"!=typeof crypto&&crypto.getRandomValues&&crypto.getRandomValues.bind(crypto),!o))throw new Error("crypto.getRandomValues() not supported. See https://github.com/uuidjs/uuid#getrandomvalues-not-supported");return o(t)}const i=[];for(let n=0;n<256;++n)i.push((n+256).toString(16).slice(1));function e(n,o=0){return i[n[o+0]]+i[n[o+1]]+i[n[o+2]]+i[n[o+3]]+"-"+i[n[o+4]]+i[n[o+5]]+"-"+i[n[o+6]]+i[n[o+7]]+"-"+i[n[o+8]]+i[n[o+9]]+"-"+i[n[o+10]]+i[n[o+11]]+i[n[o+12]]+i[n[o+13]]+i[n[o+14]]+i[n[o+15]]}var d=function(o,t,i){if(n.randomUUID&&!t&&!o)return n.randomUUID();const d=(o=o||{}).random||(o.rng||r)();if(d[6]=15&d[6]|64,d[8]=63&d[8]|128,t){i=i||0;for(let n=0;n<16;++n)t[i+n]=d[n];return t}return e(d)};window.uuid=window.uuid||{},window.uuid.v4=d}();