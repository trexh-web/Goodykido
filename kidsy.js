(function(){
"use strict";
var B="https://www.youtube-nocookie.com",list=[],n=0,playing=false,ready=false,busy=false,errors=0,dur=0,wheelAt=0,timer,start=null,dy=0;
var MS=window.matchMedia("(prefers-reduced-motion: reduce)").matches?0:260;
[B,"https://i.ytimg.com","https://www.google.com"].forEach(function(u){var k=document.createElement("link");k.rel="preconnect";k.href=u;document.head.appendChild(k)});
var css=document.createElement("style");
css.textContent="body.gk-shorts *{animation-play-state:paused!important}.ks-abs{position:absolute;left:0;top:0;width:100%;height:100%;border:0}img.ks-abs{object-fit:cover;background:#000}.ks-btn{position:absolute;width:48px;height:48px;border-radius:50%;border:0;background:#fff;color:#1E293B;font-size:22px;font-weight:900}.ks-btn:active{transform:scale(.92)}";
document.head.appendChild(css);
var o=document.createElement("div");
o.setAttribute("data-user-content","");
o.style.cssText="display:none;position:fixed;top:0;right:0;bottom:0;left:0;z-index:55;background:#000;align-items:center;justify-content:center;direction:ltr";
o.innerHTML='<div style="position:relative;overflow:hidden;height:100%;width:100%;max-width:56.25vh"><div class="ks-abs ks-stage" style="will-change:transform"><iframe class="ks-abs" title="Kidsy" tabindex="-1" sandbox="allow-scripts allow-same-origin" allow="autoplay; encrypted-media" referrerpolicy="strict-origin-when-cross-origin"></iframe><img class="ks-abs ks-poster" alt=""><img class="ks-abs ks-peek" alt=""></div><div class="ks-abs k-shield" style="touch-action:none"></div><div class="k-title" dir="auto" style="position:absolute;bottom:16px;left:12px;right:72px;color:#fff;font-weight:900;text-shadow:0 1px 4px #000;pointer-events:none"></div></div><button type="button" class="ks-btn k-close" aria-label="Close" style="top:12px;left:12px">✕</button><button type="button" class="ks-btn k-up" aria-label="Previous" style="right:12px;bottom:76px">▲</button><button type="button" class="ks-btn k-down" aria-label="Next" style="right:12px;bottom:16px">▼</button>';
document.body.appendChild(o);
function q(s){return o.querySelector(s)}
var frame=q("iframe"),stage=q(".ks-stage"),poster=q(".ks-poster"),peek=q(".ks-peek"),shield=q(".k-shield");
function send(m){frame.contentWindow&&frame.contentWindow.postMessage(JSON.stringify(m),B)}
function cmd(f,a){send({event:"command",func:f,args:a||[],id:2,channel:"widget"})}
function item(i){return list[(i+list.length)%list.length]}
function thumb(v){return "https://i.ytimg.com/vi/"+encodeURIComponent(v.youtubeId)+"/hqdefault.jpg"}
function move(y,smooth){stage.style.transition=smooth?"transform "+MS+"ms cubic-bezier(.2,.8,.2,1)":"none";stage.style.transform="translate3d(0,"+y+",0)"}
function cover(on){poster.style.transition=on?"none":"opacity .2s";poster.style.opacity=on?1:0}
function setPeek(d){var src=thumb(item(n+d));if(peek.getAttribute("src")!==src)peek.src=src;peek.style.top=d*100+"%"}
function play(i){
n=(i+list.length)%list.length;var v=list[n],id=v.youtubeId;
poster.src=thumb(v);cover(true);q(".k-title").textContent=v.title;playing=false;dur=0;
clearTimeout(timer);timer=setTimeout(function(){cover(false)},5000);
if(ready)cmd("loadVideoById",[id]);
else frame.src=B+"/embed/"+encodeURIComponent(id)+"?autoplay=1&controls=0&playsinline=1&rel=0&fs=0&disablekb=1&iv_load_policy=3&enablejsapi=1";
[1,-1].forEach(function(d){new Image().src=thumb(item(n+d))});
}
function go(d){
if(busy||!list.length)return;busy=true;
setPeek(d);cmd("pauseVideo");move(-d*100+"%",true);
setTimeout(function(){busy=false;if(o.style.display==="none")return;poster.src=peek.src;cover(true);move("0px",false);play(n+d)},MS);
}
function open(){
list=videos.filter(function(v){
if(!(v.dur>0&&v.dur<120)||isBlocked(v))return false;
if(userProfile&&userProfile.mode==="custom"&&userProfile.allowedCats&&!userProfile.allowedCats[v.category])return false;
return showAllLanguages||!v.lang||v.lang===uiLang;
}).sort(function(){return Math.random()-.5});
if(!list.length)return showToast("لا توجد مقاطع قصيرة بعد");
o.style.display="flex";document.body.style.overflow="hidden";document.body.classList.add("gk-shorts");
errors=0;busy=false;move("0px",false);play(0);
}
function close(){
o.style.display="none";clearTimeout(timer);ready=false;frame.src="about:blank";
document.body.style.overflow="";document.body.classList.remove("gk-shorts");
}
frame.addEventListener("load",function(){send({event:"listening",id:2,channel:"widget"});cmd("addEventListener",["onError"])});
window.addEventListener("message",function(m){
if(m.source!==frame.contentWindow||typeof m.data!="string"||o.style.display==="none")return;
var e;try{e=JSON.parse(m.data)}catch(x){return}
ready=true;
if(e.event==="onError"){if(++errors<=3)play(n+1);return}
var info=e.info,s=e.event==="onStateChange"?info:info&&info.playerState;
if(s===1){playing=true;errors=0;clearTimeout(timer);cover(false)}
if(s===2)playing=false;
if(info&&info.duration)dur=info.duration;
if(s===0||dur>1&&info&&info.currentTime>dur-.3){cmd("seekTo",[0,true]);cmd("playVideo")}
});
shield.addEventListener("pointerdown",function(e){if(busy)return;start={y:e.clientY,t:Date.now()};dy=0;shield.setPointerCapture(e.pointerId)});
shield.addEventListener("pointermove",function(e){if(!start)return;dy=e.clientY-start.y;if(Math.abs(dy)<8)return;setPeek(dy<0?1:-1);move(dy+"px",false)});
shield.addEventListener("pointerup",function(){
if(!start)return;var fast=Math.abs(dy)>30&&Date.now()-start.t<250;start=null;
if(fast||Math.abs(dy)>shield.clientHeight*.2)go(dy<0?1:-1);
else if(Math.abs(dy)<8){cmd(playing?"pauseVideo":"playVideo");playing=!playing}
else move("0px",true);
});
shield.addEventListener("pointercancel",function(){start=null;move("0px",true)});
o.addEventListener("wheel",function(e){e.preventDefault();if(Math.abs(e.deltaY)>10){if(Date.now()-wheelAt>400)go(e.deltaY>0?1:-1);wheelAt=Date.now()}},{passive:false});
document.addEventListener("keydown",function(e){
if(o.style.display==="none")return;
if(e.key==="ArrowDown"||e.key==="ArrowUp"){e.preventDefault();go(e.key==="ArrowDown"?1:-1)}
if(e.key==="Escape")close();
});
document.addEventListener("visibilitychange",function(){if(document.hidden&&o.style.display!=="none")cmd("pauseVideo")});
q(".k-close").onclick=close;q(".k-up").onclick=function(){go(-1)};q(".k-down").onclick=function(){go(1)};
var b=document.createElement("button");b.type="button";b.setAttribute("data-user-content","");
b.className="cartoon-btn shrink-0 px-5 py-2.5 rounded-2xl font-black text-base flex items-center gap-2 bg-white text-inkDark";
b.textContent="⚡ Kidsy";b.onclick=open;
var all=document.getElementById("cat-all");all.parentNode.insertBefore(b,all.nextSibling);
})();