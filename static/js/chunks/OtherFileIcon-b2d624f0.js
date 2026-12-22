import{E as e,ac as a,e as s}from"../main-11e0003a.js";import{l as i,a as t,e as r,$ as o,d as l,n as p,H as c}from"./framework-e697ea4c.js";
/**
 * @license lucide-vue-next v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const h=e("file-archive",[["path",{d:"M13.659 22H18a2 2 0 0 0 2-2V8a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 14 2H6a2 2 0 0 0-2 2v11.5",key:"4pqfef"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5",key:"wfsgrz"}],["path",{d:"M8 12v-1",key:"1ej8lb"}],["path",{d:"M8 18v-2",key:"qcmpov"}],["path",{d:"M8 7V6",key:"1nbb54"}],["circle",{cx:"8",cy:"20",r:"2",key:"ckkr5m"}]]),n=e("file-type-corner",[["path",{d:"M12 22h6a2 2 0 0 0 2-2V8a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 14 2H6a2 2 0 0 0-2 2v6",key:"15usau"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5",key:"wfsgrz"}],["path",{d:"M3 16v-1.5a.5.5 0 0 1 .5-.5h7a.5.5 0 0 1 .5.5V16",key:"s1gz5"}],["path",{d:"M6 22h2",key:"194x9m"}],["path",{d:"M7 14v8",key:"11ixej"}]]),d=s(i({__name:"OtherFileIcon",props:{fileName:{},size:{default:20}},setup(e){const s=e,i=(()=>{var e;const a=String(s.fileName||"").trim(),i=null==(e=a.split(".").pop())?void 0:e.toLowerCase();return i&&i!==a?i:""})(),d="zip"===i?"archive":["doc","docx"].includes(i)?"word":"text";return(s,i)=>(t(),r("span",{class:p(["other-file-icon",`other-file-icon--${o(d)}`]),style:c({"--other-file-icon-size":`${e.size}px`})},["archive"===o(d)?(t(),l(o(h),{key:0,size:e.size},null,8,["size"])):"word"===o(d)?(t(),l(o(n),{key:1,size:e.size},null,8,["size"])):(t(),l(o(a),{key:2,size:e.size},null,8,["size"]))],6))}}),[["__scopeId","data-v-63be6fe6"]]);
/**
 * @license lucide-vue-next v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */export{d as O};
