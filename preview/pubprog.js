(function(){
"use strict";
var API="https://script.google.com/macros/s/AKfycbxgMrgxHVwLzjJ0wW1-YTFb328pkko9c-9a_onk-sKAsDMP8ClTlKzbGmmrxdE1WCrJGA/exec";
var $=function(id){return document.getElementById(id)};
var esc=function(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})};
var call=function(o){return fetch(API,{method:"POST",headers:{"Content-Type":"text/plain"},body:JSON.stringify(o)}).then(function(r){return r.json()})};
var DG="०१२३४५६७८९",dgt=function(n){return String(n).replace(/\d/g,function(d){return DG[d]})};
var CT=sessionStorage.getItem("kgc")||"",CN=sessionStorage.getItem("kgcn")||"",PUB=[];
var ST={pending:["प्रतीक्षेत","#b26a00","#fff3dc"],approved:["मंजूर","#0b7f6e","#dcf5ef"],rejected:["नाकारले","#b3261e","#fde4e1"]};
var ERR={bad_mobile:"मोबाईल नंबर बरोबर लिहा (१० अंक).",name_required:"नाव लिहा.",bad_pin:"PIN ४ ते ६ अंकी असावा.",mobile_exists:"हा मोबाईल आधीच नोंदलेला आहे. लॉगिन करा.",no_user:"हा मोबाईल नोंदलेला नाही. आधी नोंदणी करा.",locked:"खूप चुकीचे प्रयत्न. थोड्या वेळाने करा.",auth:"सत्र संपले. पुन्हा लॉगिन करा.",title_required:"विषय लिहा.",photo_required:"किमान १ फोटो जोडा.",too_many:"कार्यक्रमांची मर्यादा संपली.",remark_required:"नाकारताना शेरा लिहिणे आवश्यक आहे.",already_decided:"याचा निर्णय आधीच झाला आहे.",net:"नेटवर्क समस्या. पुन्हा प्रयत्न करा."};
var em=function(e){return ERR[e]||"काहीतरी चुकले. पुन्हा प्रयत्न करा."};
var css=
".ppb{margin:22px 0 6px}.ppb h3{font-size:19px;margin:0 2px 4px;color:var(--ind,#1b1a4f)}.ppb .sb2{font-size:12.5px;color:#625f80;margin:0 2px 12px}"+
".ppg{display:grid;grid-template-columns:1fr 1fr;gap:12px}@media(min-width:760px){.ppg{grid-template-columns:repeat(4,1fr)}}"+
".ppc{position:relative;border:0;padding:0;text-align:left;background:#fff;border-radius:18px;overflow:hidden;box-shadow:0 5px 16px #2a2a7222;cursor:pointer;font:inherit;color:#1d1b3a;display:flex;flex-direction:column;border-bottom:4px solid #ff8a00}"+
".ppc:nth-child(3n+2){border-bottom-color:#0ea58c}.ppc:nth-child(3n){border-bottom-color:#2a2a72}"+
".ppc img{width:100%;height:112px;object-fit:cover;display:block;background:#e9e6f6}.ppc .t{padding:9px 11px 3px;font-weight:700;font-size:13.5px;line-height:1.3}.ppc .w{padding:0 11px 10px;font-size:11.5px;color:#625f80}"+
".ppadd{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;margin-top:14px;padding:14px;border:0;border-radius:16px;background:linear-gradient(90deg,#ff8a00,#ffb300);color:#fff;font:700 15px inherit;font-family:inherit;box-shadow:0 6px 16px #ff8a0050;cursor:pointer}"+
".ppempty{background:#fff;border-radius:16px;padding:16px;font-size:13.5px;color:#625f80;box-shadow:0 3px 10px #2a2a7214}"+
".ppm{position:fixed;inset:0;z-index:9500;background:#0d0c2acc;display:flex;align-items:flex-end;justify-content:center}.ppm[hidden]{display:none}"+
".ppm .bx{background:#f7f5fd;color:#1d1b3a;width:100%;max-width:560px;max-height:92vh;overflow:auto;border-radius:24px 24px 0 0;padding:18px 16px 22px;position:relative;font-family:inherit;box-shadow:0 -10px 40px #0008}"+
"@media(min-width:700px){.ppm{align-items:center}.ppm .bx{border-radius:24px}}"+
".ppm h4{margin:0 30px 4px 0;font-size:19px;color:#1b1a4f}.ppm .x{position:absolute;right:12px;top:12px;width:34px;height:34px;border-radius:50%;border:0;background:#e9e6f6;font-size:18px;cursor:pointer;color:#1b1a4f}"+
".ppm label{display:block;font-size:12.5px;font-weight:700;margin:11px 2px 4px;color:#3c3a66}.ppm input,.ppm textarea{width:100%;box-sizing:border-box;border:1.5px solid #d6d2ee;border-radius:12px;padding:11px 12px;font:15px inherit;font-family:inherit;background:#fff;color:#1d1b3a}.ppm textarea{min-height:96px;resize:vertical}"+
".ppm .bt{display:block;width:100%;margin-top:14px;padding:13px;border:0;border-radius:14px;background:linear-gradient(90deg,#2a2a72,#4a3fb5);color:#fff;font:700 15px inherit;font-family:inherit;cursor:pointer}.ppm .bt.g{background:linear-gradient(90deg,#0b7f6e,#0ea58c)}.ppm .bt.r{background:linear-gradient(90deg,#b3261e,#e35d6a)}.ppm .bt.o{background:#fff;color:#2a2a72;border:1.5px solid #d6d2ee}.ppm .bt:disabled{opacity:.55}"+
".ppm .tb{display:flex;gap:6px;margin:10px 0 2px}.ppm .tb button{flex:1;padding:10px;border-radius:12px;border:1.5px solid #d6d2ee;background:#fff;font:700 13.5px inherit;font-family:inherit;color:#3c3a66;cursor:pointer}.ppm .tb button.on{background:#2a2a72;color:#fff;border-color:#2a2a72}"+
".ppm .msg{margin-top:10px;font-size:13px;font-weight:700;min-height:18px}.ppm .hint{font-size:12px;color:#625f80;margin:3px 2px}"+
".ppm .ph{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px}.ppm .ph span{position:relative;width:78px;height:78px;border-radius:12px;overflow:hidden;background:#e9e6f6}.ppm .ph img{width:100%;height:100%;object-fit:cover}.ppm .ph button{position:absolute;right:3px;top:3px;width:22px;height:22px;border-radius:50%;border:0;background:#000a;color:#fff;font-size:13px;cursor:pointer}"+
".ppm .ph.sel span{outline:3px solid transparent}.ppm .ph.sel span.on{outline-color:#0ea58c}.ppm .ph.sel span i{position:absolute;left:4px;top:4px;width:22px;height:22px;border-radius:50%;background:#fff;color:#0b7f6e;font-style:normal;font-weight:800;text-align:center;line-height:22px;font-size:14px;box-shadow:0 1px 4px #0006}.ppm .ph.sel span:not(.on) i{color:#bbb}"+
".ppm .row{background:#fff;border-radius:14px;padding:11px 12px;margin-top:9px;box-shadow:0 2px 8px #2a2a7214;display:flex;gap:10px;align-items:center;cursor:pointer}.ppm .row.nc{cursor:default}.ppm .row b{font-size:14px}.ppm .row small{display:block;color:#625f80;font-size:12px;margin-top:2px}"+
".ppm .chip{display:inline-block;font-size:11.5px;font-weight:700;padding:3px 9px;border-radius:99px;white-space:nowrap}.ppm .rm{margin-top:6px;font-size:12.5px;background:#fde4e1;color:#8a1c14;border-radius:10px;padding:7px 9px}"+
".ppm .big{width:100%;border-radius:14px;margin-top:8px;display:block}.ppm p.d{font-size:14px;line-height:1.55;white-space:pre-wrap}"+
".ppofab{display:flex;align-items:center;gap:10px;width:100%;margin:12px 0 4px;padding:13px 14px;border:0;border-radius:16px;background:linear-gradient(90deg,#d11766,#ff6b9d);color:#fff;font:700 15px inherit;font-family:inherit;cursor:pointer;box-shadow:0 6px 16px #d1176650}.ppofab em{margin-left:auto;font-style:normal;background:#fff;color:#d11766;border-radius:99px;padding:2px 10px;font-size:13px}";

function mk(id){var m=$(id);if(m)return m;m=document.createElement("div");m.id=id;m.className="ppm";m.hidden=true;m.innerHTML='<div class="bx"></div>';m.addEventListener("click",function(e){if(e.target===m)close(m)});document.body.appendChild(m);return m}
function open(m,h){m.firstChild.innerHTML='<button class="x" type="button" data-x aria-label="बंद करा">\u2715</button>'+h;m.hidden=false;document.body.style.overflow="hidden";m.firstChild.scrollTop=0}
function close(m){m.hidden=true;if(!document.querySelector(".ppm:not([hidden])"))document.body.style.overflow=""}
document.addEventListener("click",function(e){var x=e.target.closest&&e.target.closest("[data-x]");if(x)close(x.closest(".ppm"))});
function shrink(file){return new Promise(function(ok,no){var fr=new FileReader();fr.onload=function(){var im=new Image();im.onload=function(){var mx=340,k=Math.min(1,mx/Math.max(im.width,im.height)),c=document.createElement("canvas");c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);c.getContext("2d").drawImage(im,0,0,c.width,c.height);var q=.75,d=c.toDataURL("image/jpeg",q);while(d.length>43000&&q>.25){q-=.08;d=c.toDataURL("image/jpeg",q)}d.length>44000?no():ok(d)};im.onerror=no;im.src=fr.result};fr.onerror=no;fr.readAsDataURL(file)})}
function say(m,t,ok){var s=m.querySelector(".msg");if(s){s.textContent=t||"";s.style.color=ok?"#0b7f6e":"#b3261e"}}

/* ---------- public side ---------- */
function pubBlock(){var sec=$("upakram");if(!sec)return;var b=$("ppb");if(!b){b=document.createElement("div");b.id="ppb";b.className="ppb";sec.appendChild(b)}
 var h='<h3>\u{1F465} नागरिकांचे कार्यक्रम</h3><p class="sb2">गावातील नागरिकांनी केलेले कार्यक्रम. ग्रामपंचायतीने मंजूर केलेले फक्त येथे दिसतात.</p>';
 h+=PUB.length?'<div class="ppg">'+PUB.map(function(p,i){return '<button type="button" class="ppc" data-pp="'+i+'">'+(p.photos&&p.photos[0]?'<img loading="lazy" src="'+esc(p.photos[0])+'" alt="">':'')+'<span class="t">'+esc(p.title)+'</span><span class="w">\u{1F464} '+esc(p.name||"")+'</span></button>'}).join("")+'</div>':'<div class="ppempty">अजून कोणताही कार्यक्रम प्रकाशित झालेला नाही.</div>';
 h+='<button type="button" class="ppadd" id="ppadd">\uFF0B तुमचा कार्यक्रम जोडा</button>';
 b.innerHTML=h}
function viewPub(p){var m=mk("pp-v");open(m,'<h4>'+esc(p.title)+'</h4><div class="hint">\u{1F464} '+esc(p.name||"")+'</div>'+(p.photos||[]).map(function(x){return '<img class="big" src="'+esc(x)+'" alt="">'}).join("")+'<p class="d">'+esc(p.desc||"")+'</p>')}
function loadPub(){return fetch(API+"?pull=1").then(function(r){return r.json()}).then(function(j){PUB=(j&&j.ok&&j.data&&Array.isArray(j.data.programs))?j.data.programs:[];pubBlock()}).catch(function(){pubBlock()})}
document.addEventListener("click",function(e){var c=e.target.closest&&e.target.closest("[data-pp]");if(c){viewPub(PUB[+c.dataset.pp]);return}if(e.target.closest&&e.target.closest("#ppadd"))citizen()});

var PH=[];
function citizen(){var m=mk("pp-c");if(!CT)return authView(m,"in");formView(m)}
function authView(m,tab){var reg=tab==="reg";
 open(m,'<h4>नागरिक लॉगिन</h4><div class="hint">कार्यक्रम जोडण्यासाठी मोबाईल नंबर आणि PIN. कोणताही SMS किंवा शुल्क नाही.</div><div class="tb"><button type="button" data-t="in" class="'+(reg?"":"on")+'">लॉगिन</button><button type="button" data-t="reg" class="'+(reg?"on":"")+'">नवीन नोंदणी</button></div>'+
 '<form id="pp-af" autocomplete="off">'+(reg?'<label>तुमचे नाव</label><input id="pa-n" maxlength="60" required>':'')+'<label>मोबाईल नंबर</label><input id="pa-m" inputmode="numeric" maxlength="10" required><label>PIN (४ ते ६ अंक)</label><input id="pa-p" type="password" inputmode="numeric" maxlength="6" required><div class="msg" role="alert"></div><button class="bt" type="submit">'+(reg?"नोंदणी करा":"लॉगिन")+'</button></form><div class="hint" style="margin-top:10px">तुमचा मोबाईल नंबर कोणालाही दिसत नाही. फक्त नाव दिसते.</div>');
 m.querySelector(".tb").onclick=function(e){var t=e.target.dataset.t;if(t)authView(m,t)};
 $("pp-af").onsubmit=function(e){e.preventDefault();var b=m.querySelector(".bt");b.disabled=true;say(m,"");
  var o={op:reg?"creg":"clogin",mobile:$("pa-m").value.trim(),pin:$("pa-p").value};if(reg)o.name=$("pa-n").value.trim();
  call(o).catch(function(){return {err:"net"}}).then(function(r){b.disabled=false;if(!r.ok){say(m,r.err==="bad_pin"&&!reg?"PIN चुकीचा."+(r.left!=null?" उरलेले प्रयत्न: "+dgt(r.left):""):em(r.err));return}
   CT=r.ctoken;CN=r.name||"";sessionStorage.setItem("kgc",CT);sessionStorage.setItem("kgcn",CN);formView(m)})}}
function formView(m){PH=[];
 open(m,'<h4>नमस्कार'+(CN?", "+esc(CN):"")+' \u{1F44B}</h4><div class="hint">तुमचा कार्यक्रम जोडा. सरपंच आणि ग्रामपंचायत अधिकारी दोघे मंजूर करतील तेव्हाच तो दिसेल.</div>'+
 '<form id="pp-f"><label>विषय</label><input id="pf-t" maxlength="120" required><label>कार्यक्रमाची माहिती</label><textarea id="pf-d" maxlength="1000"></textarea><label>फोटो (१ ते ५)</label><input id="pf-f" type="file" accept="image/*" multiple><div class="ph" id="pf-p"></div><div class="msg" role="alert"></div><button class="bt" type="submit">सादर करा</button></form>'+
 '<button class="bt o" type="button" id="pp-my">माझे कार्यक्रम आणि स्थिती</button><button class="bt o" type="button" id="pp-out" style="margin-top:8px">बाहेर पडा</button>');
 var prev=function(){$("pf-p").innerHTML=PH.map(function(p,i){return '<span><img src="'+esc(p)+'" alt=""><button type="button" data-rm="'+i+'" aria-label="काढा">\u2715</button></span>'}).join("")};
 $("pf-p").onclick=function(e){var r=e.target.dataset.rm;if(r!=null){PH.splice(+r,1);prev()}};
 $("pf-f").onchange=async function(e){var fs=[].slice.call(e.target.files);for(var i=0;i<fs.length;i++){if(PH.length>=5){say(m,"जास्तीत जास्त ५ फोटो.");break}try{PH.push(await shrink(fs[i]))}catch(x){say(m,"एक फोटो लहान करता आला नाही. दुसरा निवडा.")}}e.target.value="";prev()};
 $("pp-f").onsubmit=function(e){e.preventDefault();if(!PH.length){say(m,em("photo_required"));return}var b=m.querySelector(".bt");b.disabled=true;say(m,"");
  call({op:"csubmit",ctoken:CT,title:$("pf-t").value.trim(),desc:$("pf-d").value.trim(),photos:PH}).catch(function(){return {err:"net"}}).then(function(r){b.disabled=false;if(!r.ok){if(r.err==="auth"){CT="";sessionStorage.removeItem("kgc");authView(m,"in");say(m,em("auth"));return}say(m,em(r.err));return}PH=[];myView(m,true)})};
 $("pp-my").onclick=function(){myView(m)};
 $("pp-out").onclick=function(){call({op:"clogout",ctoken:CT}).catch(function(){});CT="";CN="";sessionStorage.removeItem("kgc");sessionStorage.removeItem("kgcn");close(m)}}
function myView(m,justSent){
 open(m,'<h4>माझे कार्यक्रम</h4><div class="msg"></div><div id="pp-ml"><div class="hint">लोड होत आहे…</div></div><button class="bt o" type="button" id="pp-new">\uFF0B नवीन कार्यक्रम जोडा</button>');
 if(justSent)say(m,"सादर केले. मंजुरीची वाट पहा.",1);
 $("pp-new").onclick=function(){formView(m)};
 call({op:"cmy",ctoken:CT}).catch(function(){return {err:"net"}}).then(function(r){if(!r.ok){if(r.err==="auth"){CT="";sessionStorage.removeItem("kgc");authView(m,"in");return}$("pp-ml").innerHTML='<div class="hint">'+em(r.err)+'</div>';return}
  $("pp-ml").innerHTML=r.programs.length?r.programs.map(function(p){var s=ST[p.status]||ST.pending;return '<div class="row nc" style="flex-direction:column;align-items:stretch"><div style="display:flex;gap:8px;align-items:center"><b style="flex:1">'+esc(p.title)+'</b><span class="chip" style="color:'+s[1]+';background:'+s[2]+'">'+s[0]+'</span></div>'+(p.status==="rejected"&&p.remark?'<div class="rm">कारण: '+esc(p.remark)+'</div>':'')+'</div>'}).join(""):'<div class="hint">अजून काहीही सादर केलेले नाही.</div>'})}

/* ---------- officer side (sarpanch / ग्रामपंचायत अधिकारी) ---------- */
var TK=function(){return sessionStorage.getItem("kgt")||""},ROLE="",LIST=[];
function officerBtn(){var pan=$("a-panel");if(!pan||pan.hidden||!TK())return;if($("ppofab"))return;var d=$("a-dash");if(!d)return;var b=document.createElement("button");b.type="button";b.id="ppofab";b.className="ppofab";b.innerHTML='<span>\u{1F465}</span><span>नागरिक कार्यक्रम (मंजुरी)</span><em id="ppcnt">…</em>';d.parentNode.insertBefore(b,d);b.onclick=officer;refreshCount()}
function refreshCount(){call({op:"plist",token:TK()}).then(function(r){var e=$("ppcnt");if(!e)return;if(!r.ok){e.textContent="\u2014";return}e.textContent=dgt(r.programs.filter(function(p){return p.status==="pending"}).length)+" प्रतीक्षेत"}).catch(function(){})}
setInterval(function(){officerBtn();var p=$("a-panel");if((!p||p.hidden||!TK())&&$("ppofab"))$("ppofab").remove()},700);
function chip(a){return a==="approved"?'<span class="chip" style="color:#0b7f6e;background:#dcf5ef">\u2713 मंजूर</span>':a==="rejected"?'<span class="chip" style="color:#b3261e;background:#fde4e1">\u2717 नाकारले</span>':'<span class="chip" style="color:#8a8aa0;background:#ececf5">\u2014 बाकी</span>'}
function officer(){var m=mk("pp-o");open(m,'<h4>नागरिक कार्यक्रम</h4><div class="hint">मंजुरीसाठी सरपंच आणि ग्रामपंचायत अधिकारी दोघांची संमती लागते. एकाने नाकारले तरी तो नाकारला जातो.</div><div id="po-l"><div class="hint">लोड होत आहे…</div></div>');
 call({op:"whoami",token:TK()}).then(function(w){ROLE=w&&w.role||""}).catch(function(){});
 call({op:"plist",token:TK()}).catch(function(){return {err:"net"}}).then(function(r){if(!r.ok){$("po-l").innerHTML='<div class="hint">'+em(r.err)+'</div>';return}LIST=r.programs;
  $("po-l").innerHTML=LIST.length?LIST.map(function(p,i){var s=ST[p.status]||ST.pending;return '<div class="row" data-po="'+i+'" style="flex-direction:column;align-items:stretch"><div style="display:flex;gap:8px;align-items:center"><b style="flex:1">'+esc(p.title)+'</b><span class="chip" style="color:'+s[1]+';background:'+s[2]+'">'+s[0]+'</span></div><small>\u{1F464} '+esc(p.name||"")+'</small><div style="margin-top:6px;display:flex;gap:6px;flex-wrap:wrap;font-size:11.5px">सरपंच '+chip(p.sarpanchAct)+' अधिकारी '+chip(p.gpoAct)+'</div></div>'}).join(""):'<div class="hint">अजून कोणतेही कार्यक्रम आलेले नाहीत.</div>'});
 m.onclick=function(e){if(e.target===m){close(m);return}var r=e.target.closest("[data-po]");if(r)detail(m,LIST[+r.dataset.po])}}
function detail(m,p){open(m,'<h4>'+esc(p.title)+'</h4><div class="hint">\u{1F464} '+esc(p.name||"")+'</div><div class="hint">लोड होत आहे…</div>');
 call({op:"pget",token:TK(),id:p.id}).catch(function(){return {err:"net"}}).then(function(r){if(!r.ok){open(m,'<h4>'+esc(p.title)+'</h4><div class="hint">'+em(r.err)+'</div><button class="bt o" type="button" id="po-bk">\u2190 मागे</button>');$("po-bk").onclick=officer;return}
  var g=r.program,sel=String(g.publishIdx||"").split(",").filter(function(x){return x!==""}).map(Number);if(!sel.length)sel=g.photos.map(function(_,i){return i});
  var mine=ROLE==="sarpanch"?g.sarpanchAct:ROLE==="gpo"?g.gpoAct:"",pending=g.status==="pending",canDec=pending&&!mine,done=g.status==="approved";
  var h='<h4>'+esc(g.title)+'</h4><div class="hint">\u{1F464} '+esc(g.name||"")+' · सरपंच '+chip(g.sarpanchAct)+' अधिकारी '+chip(g.gpoAct)+'</div>';
  h+=(canDec||done)?'<label>शीर्षक</label><input id="po-t" maxlength="120" value="'+esc(g.title)+'"><label>माहिती</label><textarea id="po-d" maxlength="1000">'+esc(g.desc||"")+'</textarea>':'<p class="d">'+esc(g.desc||"")+'</p>';
  h+='<label>फोटो'+((canDec||done)?' (प्रकाशित करायचे ते निवडा)':'')+'</label><div class="ph sel" id="po-p">'+g.photos.map(function(x,i){return '<span data-i="'+i+'" class="'+(sel.indexOf(i)>=0?"on":"")+'"><img src="'+esc(x)+'" alt=""><i>\u2713</i></span>'}).join("")+'</div>';
  if(g.sarpanchRemark)h+='<div class="rm">सरपंच शेरा: '+esc(g.sarpanchRemark)+'</div>';if(g.gpoRemark)h+='<div class="rm">अधिकारी शेरा: '+esc(g.gpoRemark)+'</div>';
  if(canDec)h+='<label>नाकारण्याचे कारण (नाकारताना आवश्यक)</label><textarea id="po-r" maxlength="300" style="min-height:60px"></textarea><div class="msg" role="alert"></div><button class="bt g" type="button" id="po-ok">\u2713 मंजूर करा</button><button class="bt r" type="button" id="po-no">\u2717 नाकारा</button>';
  else if(pending&&mine)h+='<div class="msg" style="color:#0b7f6e">तुमचा निर्णय नोंदला आहे: '+(mine==="approved"?"मंजूर":"नाकारले")+'. दुसऱ्यांची वाट पाहत आहे.</div>';
  else h+='<div class="msg"></div>';
  if(done)h+='<button class="bt" type="button" id="po-sv">जतन करा (शीर्षक, माहिती, फोटो)</button>';
  if(done||g.status==="rejected")h+='<button class="bt r" type="button" id="po-del">हटवा</button>';
  h+='<button class="bt o" type="button" id="po-bk" style="margin-top:8px">\u2190 मागे</button>';open(m,h);
  var pick=function(){return [].slice.call(m.querySelectorAll("#po-p span.on")).map(function(s){return +s.dataset.i})};
  $("po-p").onclick=function(e){var s=e.target.closest("span");if(s&&(canDec||done))s.classList.toggle("on")};
  $("po-bk").onclick=officer;
  var dec=function(a){var rm=$("po-r").value.trim();if(a==="rejected"&&!rm){say(m,em("remark_required"));return}if(a==="approved"&&!pick().length){say(m,"किमान १ फोटो निवडा.");return}
   if(!confirm(a==="approved"?"हा कार्यक्रम मंजूर करायचा?":"हा कार्यक्रम नाकारायचा?"))return;say(m,"");
   var go=function(){return call({op:"pdecide",token:TK(),id:g.id,action:a,remark:rm,publishIdx:pick()})};
   (a==="approved"&&($("po-t").value.trim()!==g.title||$("po-d").value.trim()!==(g.desc||""))?call({op:"pedit",token:TK(),id:g.id,title:$("po-t").value.trim(),desc:$("po-d").value.trim()}).then(go):go()).catch(function(){return {err:"net"}}).then(function(x){if(!x.ok){say(m,em(x.err));return}loadPub();officer();refreshCount()})};
  if(canDec){$("po-ok").onclick=function(){dec("approved")};$("po-no").onclick=function(){dec("rejected")}}
  if(done){$("po-sv").onclick=function(){if(!pick().length){say(m,"किमान १ फोटो निवडा.");return}call({op:"pedit",token:TK(),id:g.id,title:$("po-t").value.trim(),desc:$("po-d").value.trim(),publishIdx:pick()}).catch(function(){return {err:"net"}}).then(function(x){say(m,x.ok?"जतन केले.":em(x.err),x.ok);if(x.ok)loadPub()})}}
  if($("po-del"))$("po-del").onclick=function(){if(!confirm("हा कार्यक्रम कायमचा हटवायचा?"))return;call({op:"pdel",token:TK(),id:g.id}).catch(function(){return {err:"net"}}).then(function(x){if(!x.ok){say(m,em(x.err));return}loadPub();officer();refreshCount()})}})}

var st=document.createElement("style");st.textContent=css;document.head.appendChild(st);
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",loadPub);else loadPub();
})();
