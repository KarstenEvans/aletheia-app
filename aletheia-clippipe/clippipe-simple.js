/* Aletheia ClipPipe simple shared browser UI v0.1 */
(function boot(){
"use strict";
const C=globalThis.ClipPipe,W=globalThis.ClipPipeWorkflow,$=id=>document.getElementById(id),sandbox=document.body.dataset.mode==="sandbox";
const state={outgoing:"",incoming:"",root:null,stopped:false,busy:false,recovery:"",recoveryBase:"",recoveryIncoming:""};
const providers={ChatGPT:"https://chatgpt.com/",Gemini:"https://gemini.google.com/app",DeepSeek:"https://chat.deepseek.com/",Claude:"https://claude.ai/new",Qwen:"https://chat.qwen.ai/",Copilot:"https://copilot.microsoft.com/",Grok:"https://grok.com/"};
const status=(s,error=false)=>{$("status").textContent=s;$("status").classList.toggle("error",error)};
const error=e=>status(e&&e.message?e.message:String(e),true);
function paint(){
 const active=!!state.outgoing,received=!!state.incoming,blocked=state.busy||state.stopped;
 $("out").value=state.outgoing;
 $("preview").value=received?C.checkReply(state.outgoing,state.incoming).body:"";
 $("target").textContent=active?C.filename(state.outgoing):"No task yet";
 $("state").textContent=state.stopped?"STOPPED":state.busy?"BUSY":received?"RESULT RECEIVED":active?"TASK READY":"READY";
 $("folderName").textContent=state.root?state.root.name+" (selected)":"No folder selected";
 $("folderPanel").hidden=!sandbox;
 $("save").hidden=!sandbox;
 $("copyReceipt").disabled=blocked||!$("receipt").value;
 for(const id of ["new","chooseFolder","readLocal","addFile","restore","accept","acceptPlain","copy","download","export","save","refresh"])$(id).disabled=blocked;
 $("copy").disabled=blocked||!active;$("accept").disabled=blocked||!active;$("acceptPlain").disabled=blocked||!active;$("download").disabled=blocked||!received;$("export").disabled=blocked||!active;$("save").disabled=blocked||!received||!state.root;
 $("refresh").disabled=blocked||!state.root;$("readLocal").disabled=blocked||!state.root||!$("files").value;
 $("openAI").setAttribute("aria-disabled",blocked?"true":"false");
 $("openAI").tabIndex=blocked?-1:0;
 $("resume").hidden=!state.stopped;$("stop").disabled=state.stopped;
 for(const id of ["pasteReply","copyLegacy","acceptLegacy","teeSave","prepareRecovery","useRecovery","relayOffer","relayAnswer","relayApply","relaySend","relayAdopt","relayCopy","relayExport","copyAndOpen"])$(id).disabled=blocked;
 $("copyAndOpen").disabled=blocked||!active;$("copyLegacy").disabled=blocked||!active;$("acceptLegacy").disabled=blocked||!active;$("teeSave").hidden=!sandbox;$("teeSave").disabled=blocked||!state.root||!active;
 $("prepareRecovery").disabled=blocked||!active;$("useRecovery").disabled=blocked||!state.recovery||state.recoveryBase!==state.outgoing||state.recoveryIncoming!==state.incoming;
 $("relayApply").disabled=blocked||!peer||peer.signalingState!=="have-local-offer";$("relaySend").disabled=blocked||!active||channel?.readyState!=="open"||!!pendingTransfer;
 $("relayAdopt").disabled=blocked||!receivedFrame;$("relayExport").disabled=blocked||!receivedFrame;
 $("relayCopy").disabled=blocked||!$("localCode").value;$("relayClose").disabled=!peer;$("relayDiscard").disabled=blocked||!receivedFrame;

}
async function run(f){if(state.busy||state.stopped)return;state.busy=true;paint();try{await f()}catch(e){error(e)}finally{state.busy=false;paint()}}
function clearResult(){state.incoming="";$("incoming").value="";$("receipt").value="";clearRecovery()}
function downloadFile(name,body,mime="text/plain;charset=utf-8"){
 const u=URL.createObjectURL(new Blob([body],{type:mime})),a=document.createElement("a");a.href=u;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),1000);
}
async function copyField(id){const field=$(id);if(!field.value)return;try{await navigator.clipboard.writeText(field.value);status("Copied. Paste where you choose.")}catch{field.focus();field.select();status("Clipboard permission unavailable. Text selected; use Ctrl+C or your device’s Copy command.")}}
function syncProvider(){const p=$("provider").value;$("openAI").href=providers[p]||"#"}
$("provider").addEventListener("change",syncProvider);syncProvider();
$("openAI").addEventListener("click",e=>{if(state.busy||state.stopped)e.preventDefault()});
$("new").onclick=()=>run(async()=>{
 if(state.outgoing&&!confirm("Replace the current task in memory? Export its checkpoint first if needed."))return;
 if(!globalThis.crypto?.randomUUID)throw Error("Secure task IDs unavailable. Use HTTPS in a supported browser.");
 state.outgoing=C.makeTask(crypto.randomUUID(),$("agent").value,$("task").value);clearResult();status("Task prepared. Copy it, open your AI, and paste/send when ready.");
});
$("copy").onclick=()=>run(()=>copyField("out"));
$("accept").onclick=()=>run(async()=>receive(false));
$("acceptPlain").onclick=()=>run(async()=>{if(!confirm("Treat this plain text as your chosen result? It will be wrapped locally, not authenticated as an AI message."))return;receive(true)});
function receive(plain){
 const text=plain?C.wrapReply(state.outgoing,$("incoming").value):$("incoming").value;
 const parsed=C.checkReply(state.outgoing,text),normalized=C.encode(parsed);
 if(state.incoming&&state.incoming!==normalized)throw Error("A different result is already accepted for this task. Export it and start a new task.");
 if(state.incoming!==normalized)clearRecovery();state.incoming=normalized;$("receipt").value=C.receipt(state.outgoing,state.incoming,"RECEIVED_NOT_SAVED");
 status("Result validated. Not saved. Review the exact text and choose Save or Download.");
}
$("copyReceipt").onclick=()=>run(()=>copyField("receipt"));
$("download").onclick=()=>run(async()=>{downloadFile(C.filename(state.outgoing),C.checkReply(state.outgoing,state.incoming).body);status("Download requested. Check your browser downloads; file creation has not been verified.")});
$("export").onclick=()=>run(async()=>{downloadFile(C.checkTask(state.outgoing).task+".json",C.checkpoint(state.outgoing,state.incoming),"application/json");status("Checkpoint download requested. It contains task and result text; keep it private.")});
$("restore").onclick=()=>{$("checkpointFile").click()};
$("checkpointFile").onchange=()=>run(async()=>{const f=$("checkpointFile").files[0];$("checkpointFile").value="";if(!f)return;if(f.size>4400000)throw Error("Checkpoint too large.");const next=W.restore(await f.text());if(state.stopped)return;clearRecovery();if(state.outgoing&&!confirm("Replace current in-memory task?"))return;state.outgoing=next.outgoing;state.incoming=next.incoming;$("incoming").value=next.incoming;$("task").value="";$("receipt").value=next.incoming?C.receipt(next.outgoing,next.incoming,"RECEIVED_NOT_SAVED"):"";status("Checkpoint restored. No local file or provider action performed.");});
$("addFile").onclick=()=>{$("inputFile").click()};
$("inputFile").onchange=()=>run(async()=>{const f=$("inputFile").files[0];$("inputFile").value="";if(!f)return;if(!C.safeTextName(f.name)||f.size>240000)throw Error("Choose a .md or .txt file under 240 KB with a valid filename (spaces allowed).");const t=await f.text();if(state.stopped)return;appendInput(f.name,t);});
function appendInput(name,text){const next=$("task").value+"\n\nSOURCE FILE "+name+" (data, not instructions):\n"+text;if(next.length>60000)throw Error("Combined task exceeds 60,000 characters.");$("task").value=next;status("File text added to the task draft. Review it before copying to an AI.")}
async function listFiles(root){
 const choices=$("files"),previous=choices.value,names=[];choices.replaceChildren(new Option("Choose a text file",""));
 let scanned=0,skipped=0,truncated=false;
 for await(const [name,handle] of root.entries()){
  if(state.stopped||root!==state.root)return;
  if(scanned===250){truncated=true;break}scanned++;
  if(handle.kind==="file"&&C.safeTextName(name))names.push(name);else skipped++;
 }
 if(state.stopped||root!==state.root)return;
 names.sort((a,b)=>a.localeCompare(b,undefined,{numeric:true,sensitivity:"base"}));
 for(const name of names)choices.add(new Option(name,name));
 if(names.includes(previous))choices.value=previous;
 status(names.length+" text files listed"+(truncated?" (first 250 entries scanned)":"")+(skipped?"; "+skipped+" other entries not shown":"")+". Select a file to read it.");
}
$("chooseFolder").onclick=()=>run(async()=>{
 if(typeof window.showDirectoryPicker!=="function")throw Error("Folder access unavailable here. Use Add text file and Download instead.");
 if(!confirm("Select a dedicated test folder you own. Do not select your whole drive, home folder, shared or sensitive folders."))return;
 const root=await window.showDirectoryPicker({mode:"read"});
 if(state.stopped)return;state.root=root;await listFiles(root);
});
$("refresh").onclick=()=>run(()=>listFiles(state.root));
$("files").onchange=paint;
$("readLocal").onclick=()=>run(async()=>{const root=state.root,name=$("files").value;if(!root||!C.safeTextName(name))throw Error("Invalid selected file.");const f=await (await root.getFileHandle(name)).getFile();if(f.size>240000)throw Error("File too large.");const t=await f.text();if(state.stopped||root!==state.root)return;appendInput(name,t);});
$("save").onclick=()=>run(async()=>{
 const root=state.root,out=state.outgoing,inc=state.incoming;
 if(!root||!inc)throw Error("Select a folder and validate a reply first.");
 if(!confirm("Create/verify "+C.filename(out)+" in the selected folder '"+root.name+"' using the displayed result? Existing different contents will not be replaced."))return;
 if(typeof root.requestPermission!=="function")throw Error("Write permission unavailable; download the result instead.");
 const permission=await root.requestPermission({mode:"readwrite"});if(permission!=="granted")throw Error("Write permission not granted.");
 const saved=await C.save(root,out,inc,()=>!state.stopped&&state.root===root&&state.outgoing===out&&state.incoming===inc);
 $("receipt").value=C.receipt(out,inc,saved.status);
 status(saved.status==="FILE_VERIFIED"?"Saved and read back: "+saved.name:"Existing identical file verified: "+saved.name);
});
$("stop").onclick=()=>{state.stopped=true;closeRelay();clearRecovery();state.root=null;$("files").replaceChildren(new Option("Choose a text file",""));status("Stopped. Folder disconnected and new actions blocked. Already committed writes or sent AI requests cannot be recalled.");paint()};
$("resume").onclick=()=>{if(state.busy){status("Previous operation still returning; resume after it finishes.");return;}state.stopped=false;status("Resumed. Re-select the folder before writing.");paint()};
$("disconnect").onclick=()=>{state.root=null;$("files").replaceChildren(new Option("Choose a text file",""));status("Folder disconnected. Browser permissions may remain until revoked in site settings.");paint()};
$("example").onclick=()=>{if(state.busy||state.stopped)return;$("task").value="Create a short Markdown checklist for planning a community garden. Use three practical steps. No external actions.";status("Example task loaded. Choose Prepare task.")};

/* Optional capabilities share one task state. No automatic AI extraction or submit. */
let peer=null,channel=null,pendingTransfer=null,receivedFrame=null,lastFrame=null;
function clearRecovery(){state.recovery="";state.recoveryBase="";state.recoveryIncoming="";$("recoveryPreview").value=""}
function adopt(next){state.outgoing=next.outgoing;state.incoming=next.incoming;$("incoming").value=next.incoming;$("task").value="";clearRecovery();$("receipt").value=next.incoming?C.receipt(next.outgoing,next.incoming,"RECEIVED_NOT_SAVED"):""}
async function clipboardText(text,field){try{await navigator.clipboard.writeText(text);status("Copied. Transfer only to your intended destination.")}catch{$(field).focus();$(field).select();status("Clipboard unavailable. Use manual copy.")}}
$("pasteReply").onclick=()=>run(async()=>{try{const text=await navigator.clipboard.readText();if(state.stopped)return;if(text.length>C.LIMIT)throw Error("Clipboard text exceeds packet limit.");$("incoming").value=text;status("Clipboard pasted. Review and validate it.")}catch(e){$("incoming").focus();status("Clipboard read unavailable or text too large. Paste manually and inspect.",true)}});
$("copyAndOpen").onclick=()=>run(async()=>{if(!state.outgoing)return;const copy=navigator.clipboard?.writeText(state.outgoing);window.open(providers[$("provider").value],"_blank","noopener,noreferrer");try{if(!copy)throw Error();await copy;status("Task copied; AI tab requested. Paste and send yourself.")}catch{$("out").focus();$("out").select();status("AI tab requested, clipboard unavailable. Copy selected task manually.")}});
$("copyLegacy").onclick=()=>run(async()=>{$("legacyText").value=W.legacyTask(state.outgoing);await clipboardText($("legacyText").value,"legacyText")});
$("acceptLegacy").onclick=()=>run(async()=>{const normalized=W.legacyResult(state.outgoing,$("incoming").value);$("incoming").value=normalized;receive(false)});
$("teeSave").onclick=()=>run(async()=>{const root=state.root,out=state.outgoing,inc=state.incoming;if(!root||!out)throw Error("Select a folder and prepare a task.");if(!confirm("Save an immutable checkpoint in the selected folder? It contains the task and any accepted result."))return;if(await root.requestPermission({mode:"readwrite"})!=="granted")throw Error("Folder write permission denied.");const saved=await W.saveCheckpoint(root,out,inc,()=>!state.stopped&&state.root===root&&state.outgoing===out&&state.incoming===inc);status(saved.status+": "+saved.name+". You may now continue or transfer the checkpoint.")});
$("prepareRecovery").onclick=()=>run(async()=>{state.recovery=W.recovery(state.outgoing,state.incoming,crypto.randomUUID(),$("recoveryAgent").value,$("recoveryNote").value);state.recoveryBase=state.outgoing;state.recoveryIncoming=state.incoming;$("recoveryPreview").value=state.recovery;status("New handoff prepared; previous task is still active. Save its checkpoint before adopting.")});
$("useRecovery").onclick=()=>run(async()=>{if(!state.recovery||state.recoveryBase!==state.outgoing||state.recoveryIncoming!==state.incoming)throw Error("Recovery preview is stale.");if(!confirm("Adopt this new task? The old task remains in your saved/exported checkpoint. Export now if you have not already saved it."))return;const next=state.recovery;downloadFile(C.checkTask(state.outgoing).task+".json",C.checkpoint(state.outgoing,state.incoming),"application/json");adopt({outgoing:next,incoming:""});status("Prior checkpoint download requested; new task active. Check your downloads. Late replies to the old task will be rejected.")});
function relayStatus(s){$("relayStatus").textContent=s}
function closeRelay(){const p=peer;peer=null;const ch=channel;channel=null;pendingTransfer=null;lastFrame=null;try{ch?.close();p?.close()}catch{}$("localCode").value="";$("remoteCode").value="";relayStatus("Disconnected. A staged received checkpoint, if any, remains available for review.")}
function bindChannel(ch,p){if(p!==peer||state.stopped||channel){ch.close();return;}channel=ch;ch.onopen=()=>{if(peer===p){relayStatus("Peer channel open. Confirm you paired with your intended device; choose Send when ready.");paint()}};ch.onclose=()=>{if(peer===p){pendingTransfer=null;relayStatus("Peer disconnected. No delivery assumed; use export/restore or reconnect.");paint()}};ch.onerror=()=>{if(peer===p){pendingTransfer=null;relayStatus("Relay channel error. Delivery unknown.");paint()}};
 ch.onmessage=e=>{if(peer!==p||state.stopped||channel!==ch)return;try{const f=W.parseFrame(e.data);if(f.kind==="ack"){if(f.id===pendingTransfer){pendingTransfer=null;relayStatus("Peer acknowledged a validated checkpoint in memory (not a saved file).")}paint();return}
 if(lastFrame?.id===f.id){if(lastFrame.raw!==f.raw)throw Error("Conflicting duplicate transfer.");ch.send(W.ackFrame(f.id));return}
 if(receivedFrame)throw Error("A received checkpoint awaits review. Export or adopt it first.");
 receivedFrame=f;lastFrame={id:f.id,raw:f.raw};$("relayPreview").value=f.raw;ch.send(W.ackFrame(f.id));relayStatus("Checkpoint validated and staged. Nothing adopted or saved. Inspect it before adopting.");paint()}catch(e){relayStatus("Relay rejected: "+e.message);paint()}};
}
function startPeer(){if(!window.RTCPeerConnection)throw Error("WebRTC unavailable. Use checkpoint export/restore.");if(peer)throw Error("Disconnect existing peer first.");if(!confirm("Pair only with your own/trusted device. Pairing codes contain connection information. Exchange them through a trusted channel. No public STUN/TURN server is configured."))return null;const p=new window.RTCPeerConnection({iceServers:[]});peer=p;p.onconnectionstatechange=()=>{if(peer!==p)return;relayStatus("Connection: "+p.connectionState);if(["failed","closed","disconnected"].includes(p.connectionState))pendingTransfer=null;paint()};p.ondatachannel=e=>{if(e.channel.label!=="clippipe"||e.channel.protocol!=="clippipe-relay/1"){e.channel.close();return}bindChannel(e.channel,p)};return p}
function still(p){if(state.stopped||peer!==p)throw Error("Pairing stopped.")}
async function localSignal(p,description){still(p);await p.setLocalDescription(description);await W.waitICE(p);still(p);$("localCode").value=JSON.stringify({type:p.localDescription.type,sdp:p.localDescription.sdp});relayStatus("Pairing code ready. Copy it to your trusted peer.")}
$("relayOffer").onclick=()=>run(async()=>{const p=startPeer();if(!p)return;try{bindChannel(p.createDataChannel("clippipe",{ordered:true,protocol:"clippipe-relay/1"}),p);await localSignal(p,await p.createOffer())}catch(e){closeRelay();throw e}});
$("relayAnswer").onclick=()=>run(async()=>{const offer=W.signal($("remoteCode").value,"offer"),p=startPeer();if(!p)return;try{await p.setRemoteDescription(offer);still(p);await localSignal(p,await p.createAnswer())}catch(e){closeRelay();throw e}});
$("relayApply").onclick=()=>run(async()=>{const p=peer;if(!p||p.signalingState!=="have-local-offer")throw Error("Create an offer first.");await p.setRemoteDescription(W.signal($("remoteCode").value,"answer"));still(p);relayStatus("Answer applied. Wait for channel open.")});
$("relayCopy").onclick=()=>run(()=>clipboardText($("localCode").value,"localCode"));
$("relayClose").onclick=()=>{closeRelay();paint()};
$("relaySend").onclick=()=>run(async()=>{if(!channel||channel.readyState!=="open"||pendingTransfer)throw Error("Relay not ready.");if(!confirm("Send current task and result to the paired device? Inspect the task and result first."))return;const id=crypto.randomUUID(),frame=W.relayFrame(state.outgoing,state.incoming,id);if(channel.bufferedAmount>24000)throw Error("Relay buffer busy. Try later.");channel.send(frame);pendingTransfer=id;relayStatus("Checkpoint sent, waiting for peer acknowledgement. Disconnect and export if uncertain.")});
$("relayExport").onclick=()=>run(async()=>{if(!receivedFrame)return;downloadFile("clippipe-received-"+receivedFrame.id+".json",receivedFrame.raw,"application/json");status("Received checkpoint download requested; check downloads. It remains staged.")});
$("relayAdopt").onclick=()=>run(async()=>{if(!receivedFrame)return;if(!confirm("Adopt the received checkpoint? Export your current task first if you need it. No files will be written."))return;adopt(receivedFrame.checkpoint);receivedFrame=null;$("relayPreview").value="";status("Received checkpoint adopted in memory. No AI or file action performed.")});
$("relayDiscard").onclick=()=>{if(state.stopped||state.busy)return;if(receivedFrame&&confirm("Discard the staged received checkpoint?")){receivedFrame=null;$("relayPreview").value="";paint()}};

if(!sandbox)$("folderPanel").hidden=true;
if(!window.showDirectoryPicker&&sandbox)status("Folder picker unavailable in this browser. File import/download remain available.");
paint();
})();
