/* Recovered ClipBridge concept, hardened text-only UI. */
(function bridge(){
"use strict";
const $=x=>document.getElementById(x),W=globalThis.ClipPipeWorkflow,MAX=240000;
let busy=false,stopped=false;
const say=(m)=>{$("status").textContent=m};
function paint(){for(const id of ["paste","copy","open","save","download","clear"])$(id).disabled=busy||stopped;$("stop").disabled=stopped;$("resume").hidden=!stopped}
async function run(fn){if(busy||stopped)return;busy=true;paint();try{await fn()}catch(e){say(e.name==="AbortError"?"Cancelled.":"Not completed: "+e.message)}finally{busy=false;paint()}}
function data(){const name=W.bridgeName($("filename").value),body=$("content").value;if(!body||W.bytes(body)>MAX)throw Error("Enter text no larger than 240 KB UTF-8.");return {name,body}}
$("paste").onclick=()=>run(async()=>{try{const t=await navigator.clipboard.readText();if(stopped)return;if(W.bytes(t)>MAX)throw Error("Clipboard too large.");$("content").value=t;say("Pasted locally. Review before saving.")}catch(e){$("content").focus();say("Clipboard unavailable or too large. Paste manually and inspect.")}});
$("copy").onclick=()=>run(async()=>{const {body}=data();try{await navigator.clipboard.writeText(body);say("Copied. No external transmission by ClipBridge.")}catch{$("content").focus();$("content").select();say("Clipboard unavailable. Text selected for manual copying.")}});
$("open").onclick=()=>{if(!busy&&!stopped)$("file").click()};
$("file").onchange=()=>run(async()=>{const f=$("file").files[0];$("file").value="";if(!f)return;W.bridgeName(f.name);if(f.size>MAX)throw Error("Text file exceeds 240 KB.");const t=await f.text();if(stopped)return;$("filename").value=f.name;$("content").value=t;say("File loaded locally, not executed.")});
function download(name,body){const u=URL.createObjectURL(new Blob([body],{type:"text/plain;charset=utf-8"})),a=document.createElement("a");a.href=u;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),1000)}
$("download").onclick=()=>run(async()=>{const {name,body}=data();download(name,body);say("Download requested. Check your browser downloads.")});
$("save").onclick=()=>run(async()=>{const {name,body}=data();if(typeof window.showSaveFilePicker!=="function"){download(name,body);say("Save picker unavailable. Download requested instead.");return}const h=await window.showSaveFilePicker({suggestedName:name,types:[{description:"Plain text or Markdown",accept:{"text/plain":[".md",".txt"]}}],excludeAcceptAllOption:true});if(stopped)return;W.bridgeName(h.name);if(!confirm("Write the reviewed text to '"+h.name+"' in the location you selected? If it exists, this explicitly replaces its contents. Use a new test file if unsure."))return;const w=await h.createWritable({mode:"exclusive",keepExistingData:false});try{if(stopped)throw Error("Stopped.");await w.write(body);if(stopped)throw Error("Stopped before commit.");await w.close()}catch(e){try{await w.abort()}catch{}throw e}const f=await h.getFile();if(f.size>MAX||await f.text()!==body)throw Error("Readback mismatch; inspect file.");say("Written and read back: "+h.name)});
$("clear").onclick=()=>{if(!busy&&!stopped&&confirm("Clear unsaved text from this page?")){$("content").value="";say("Text cleared. Downloaded files and provider chat history unchanged.")}};
$("stop").onclick=()=>{stopped=true;say("Stopped. A committed write or requested download cannot be recalled.");paint()};
$("resume").onclick=()=>{if(!busy){stopped=false;say("Resumed.");paint()}};
paint()
})();
