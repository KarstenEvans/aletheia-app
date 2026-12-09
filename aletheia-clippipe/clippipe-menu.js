/* Shared ClipPipe top-right menu behavior; native details keyboard interaction. */
(function menu(){
"use strict";
const d=document.getElementById("appMenu");if(!d)return;
const summary=d.querySelector("summary");
document.addEventListener("click",e=>{if(d.open&&!d.contains(e.target))d.open=false});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&d.open){e.preventDefault();d.open=false;summary.focus()}});
d.addEventListener("click",e=>{const a=e.target.closest?.("a");if(!a)return;d.open=false;if(a.getAttribute("href")==="#advanced"){const panel=document.getElementById("advanced");if(panel)panel.open=true;}});
})();
