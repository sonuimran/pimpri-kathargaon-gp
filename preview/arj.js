/* Online arj (service applications). Loads after pubprog.js (reuses its .ppm styles and citizen session). */
(function(){
"use strict";
var API="https://script.google.com/macros/s/AKfycbxgMrgxHVwLzjJ0wW1-YTFb328pkko9c-9a_onk-sKAsDMP8ClTlKzbGmmrxdE1WCrJGA/exec";
var $=function(id){return document.getElementById(id)};
var esc=function(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})};
var call=function(o){return fetch(API,{method:"POST",headers:{"Content-Type":"text/plain"},body:JSON.stringify(o)}).then(function(r){return r.json()}).catch(function(){return {ok:false,err:"net"}})};
var DG="०१२३४५६७८९",dgt=function(n){return String(n).replace(/\d/g,function(d){return DG[d]})};
var CT=function(){return sessionStorage.getItem("kgc")||""},CN=function(){return sessionStorage.getItem("kgcn")||""};
var TK=function(){return sessionStorage.getItem("kgt")||""};
var ST={pending:["प्रलंबित","#b26a00","#fff3dc"],approved:["मंजूर","#0b7f6e","#dcf5ef"],rejected:["नामंजूर","#b3261e","#fde4e1"]};
var ERR={bad_mobile:"मोबाईल नंबर बरोबर लिहा (१० अंक).",name_required:"नाव लिहा.",bad_pin:"PIN ४ ते ६ अंकी असावा.",mobile_exists:"हा मोबाईल आधीच नोंदलेला आहे. लॉगिन करा.",no_user:"हा मोबाईल नोंदलेला नाही. आधी नोंदणी करा.",locked:"खूप चुकीचे प्रयत्न. थोड्या वेळाने करा.",auth:"सत्र संपले. पुन्हा लॉगिन करा.",service_required:"सेवा निवडा.",dup_pending:"या सेवेसाठी तुमचा अर्ज आधीच प्रलंबित आहे.",too_many:"अर्जांची मर्यादा संपली.",remark_required:"नामंजूर करताना कारण लिहिणे आवश्यक आहे.",already_decided:"याचा निर्णय आधीच झाला आहे.",net:"नेटवर्क समस्या. पुन्हा प्रयत्न करा."};
var em=function(e){return ERR[e]||"काहीतरी चुकले. पुन्हा प्रयत्न करा."};
var css=".ajb{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin:0 0 12px;padding:12px 14px;border-radius:16px;background:linear-gradient(90deg,#0b7f6e14,#2a2a7214);border:1.5px solid #0b7f6e33}"+
".ajb b{flex:1;min-width:160px;font-size:14px;color:#1b1a4f}.ajb button{border:0;border-radius:12px;padding:10px 14px;font:700 13.5px inherit;font-family:inherit;cursor:pointer;background:linear-gradient(90deg,#0b7f6e,#0ea58c);color:#fff}.ajb button.o{background:#fff;color:#2a2a72;border:1.5px solid #d6d2ee}"+
".ajgo{display:inline-block;margin-top:6px;border:0;border-radius:10px;padding:7px 12px;font:700 12.5px inherit;font-family:inherit;cursor:pointer;background:linear-gradient(90deg,#0b7f6e,#0ea58c);color:#fff;white-space:nowrap}"+
".ajofab{display:flex;align-items:center;gap:10px;width:100%;margin:12px 0 4px;padding:13px 14px;border:0;border-radius:16px;background:linear-gradient(90deg,#0b7f6e,#0ea58c);color:#fff;font:700 15px inherit;font-family:inherit;cursor:pointer;box-shadow:0 6px 16px #0b7f6e50}.ajofab em{margin-left:auto;font-style:normal;background:#fff;color:#0b7f6e;border-radius:99px;padding:2px 10px;font-size:13px}";
function mk(id){var m=$(id);if(m)return m;m=document.createElement("div");m.id=id;m.className="ppm";m.hidden=true;m.innerHTML='<div class="bx"></div>';m.addEventListener("click",function(e){if(e.target===m)close(m)});document.body.appendChild(m);return m}
function open(m,h){m.firstChild.innerHTML='<button class="x" type="button" data-x aria-label="बंद करा">\u2715</button>'+h;m.hidden=false;document.body.style.overflow="hidden";m.firstChild.scrollTop=0}
function close(m){m.hidden=true;if(!document.querySelector(".ppm:not([hidden])"))document.body.style.overflow=""}
function say(m,t,ok){var s=m.querySelector(".msg");if(s){s.textContent=t||"";s.style.color=ok?"#0b7f6e":"#b3261e"}}
function shrink(file){return new Promise(function(ok,no){var fr=new FileReader();fr.onload=function(){var im=new Image();im.onload=function(){var mx=340,k=Math.min(1,mx/Math.max(im.width,im.height)),c=document.createElement("canvas");c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);c.getContext("2d").drawImage(im,0,0,c.width,c.height);var q=.75,d=c.toDataURL("image/jpeg",q);while(d.length>43000&&q>.25){q-=.08;d=c.toDataURL("image/jpeg",q)}d.length>44000?no():ok(d)};im.onerror=no;im.src=fr.result};fr.onerror=no;fr.readAsDataURL(file)})}
function dt(s){try{var d=new Date(s);return dgt(d.getDate())+"/"+dgt(d.getMonth()+1)+"/"+dgt(d.getFullYear())}catch(e){return ""}}
var SVC="",DOCS=[];

/* ---------- citizen side ---------- */
function decorate(){
 var t=$("sv-nagrik");if(!t||t.dataset.aj)return;var tb=t.querySelector("table.svt");if(!tb)return;t.dataset.aj="1";
 var bar=document.createElement("div");bar.className="ajb";bar.innerHTML='<b>\u{1F4DD} दाखल्यांसाठी ऑनलाइन अर्ज करा आणि स्थिती पाहा</b><button type="button" class="o" id="aj-my">माझे अर्ज</button>';
 t.insertBefore(bar,t.firstChild);
 [].forEach.call(tb.querySelectorAll("tbody tr"),function(tr){var c=tr.querySelector('td[data-l="सेवा"]');if(!c)return;var nm=c.textContent.trim();var b=document.createElement("button");b.type="button";b.className="ajgo";b.dataset.aj=nm;b.textContent="ऑनलाइन अर्ज करा";c.appendChild(document.createElement("br"));c.appendChild(b)})}
document.addEventListener("click",function(e){var g=e.target.closest&&e.target.closest("[data-aj]");if(g&&g.className==="ajgo"){SVC=g.dataset.aj;citizen(false);return}if(e.target.closest&&e.target.closest("#aj-my")){SVC="";citizen(true)}});
function citizen(my){var m=mk("aj-c");if(!CT())return authView(m,"in",my);my?myView(m):formView(m)}
function authView(m,tab,my){var reg=tab==="reg";
 open(m,'<h4>नागरिक लॉगिन</h4><div class="hint">ऑनलाइन अर्ज करण्यासाठी मोबाईल नंबर आणि PIN. कार्यक्रम जोडण्यासाठी केलेलेच लॉगिन चालते.</div><div class="tb"><button type="button" data-t="in" class="'+(reg?"":"on")+'">लॉगिन</button><button type="button" data-t="reg" class="'+(reg?"on":"")+'">नवीन नोंदणी</button></div>'+
 '<form id="aj-af" autocomplete="off">'+(reg?'<label>तुमचे नाव</label><input id="aa-n" maxlength="60" required>':'')+'<label>मोबाईल नंबर</label><input id="aa-m" inputmode="numeric" maxlength="10" required><label>PIN (४ ते ६ अंक)</label><input id="aa-p" type="password" inputmode="numeric" maxlength="6" required><div class="msg" role="alert"></div><button class="bt" type="submit">'+(reg?"नोंदणी करा":"लॉगिन")+'</button></form><div class="hint" style="margin-top:10px">तुमचा मोबाईल नंबर कोणालाही दिसत नाही.</div>');
 m.querySelector(".tb").onclick=function(e){var t=e.target.dataset.t;if(t)authView(m,t,my)};
 $("aj-af").onsubmit=function(e){e.preventDefault();var b=m.querySelector(".bt");b.disabled=true;say(m,"");
  var o={op:reg?"creg":"clogin",mobile:$("aa-m").value.trim(),pin:$("aa-p").value};if(reg)o.name=$("aa-n").value.trim();
  call(o).then(function(r){b.disabled=false;if(!r.ok){say(m,r.err==="bad_pin"&&!reg?"PIN चुकीचा."+(r.left!=null?" उरलेले प्रयत्न: "+dgt(r.left):""):em(r.err));return}
   sessionStorage.setItem("kgc",r.ctoken);sessionStorage.setItem("kgcn",r.name||"");my?myView(m):formView(m)})}}
function formView(m){DOCS=[];
 open(m,'<h4>ऑनलाइन अर्ज</h4><div class="hint">नमस्कार'+(CN()?", "+esc(CN()):"")+'. अर्ज ग्रामपंचायत अधिकारी तपासतील. निर्णय "माझे अर्ज" मध्ये दिसेल.</div>'+
 '<form id="aj-f"><label>सेवा / दाखला</label><input id="af-s" maxlength="80" value="'+esc(SVC)+'" required><label>अर्जदाराचे नाव</label><input id="af-n" maxlength="60" value="'+esc(CN())+'" required><label>पत्ता / वॉर्ड (ऐच्छिक)</label><input id="af-a" maxlength="120"><label>माहिती (उदा. ज्यांच्यासाठी दाखला हवा त्यांचे नाव, कारण)</label><textarea id="af-d" maxlength="800"></textarea><label>कागदपत्रांचे फोटो (ऐच्छिक, जास्तीत जास्त ३)</label><input id="af-f" type="file" accept="image/*" multiple><div class="ph" id="af-p"></div><div class="msg" role="alert"></div><button class="bt" type="submit">अर्ज सादर करा</button></form>'+
 '<button class="bt o" type="button" id="aj-my2">माझे अर्ज आणि स्थिती</button>');
 var prev=function(){$("af-p").innerHTML=DOCS.map(function(p,i){return '<span><img src="'+esc(p)+'" alt=""><button type="button" data-rm="'+i+'" aria-label="काढा">\u2715</button></span>'}).join("")};
 $("af-p").onclick=function(e){var r=e.target.dataset.rm;if(r!=null){DOCS.splice(+r,1);prev()}};
 $("af-f").onchange=async function(e){var fs=[].slice.call(e.target.files);for(var i=0;i<fs.length;i++){if(DOCS.length>=3){say(m,"जास्तीत जास्त ३ फोटो.");break}try{DOCS.push(await shrink(fs[i]))}catch(x){say(m,"एक फोटो लहान करता आला नाही.")}}e.target.value="";prev()};
 $("aj-f").onsubmit=function(e){e.preventDefault();var b=m.querySelector(".bt");b.disabled=true;say(m,"");
  call({op:"carj",ctoken:CT(),service:$("af-s").value.trim(),name:$("af-n").value.trim(),details:$("af-d").value.trim(),address:$("af-a").value.trim(),docs:DOCS}).then(function(r){b.disabled=false;if(!r.ok){if(r.err==="auth"){sessionStorage.removeItem("kgc");authView(m,"in",false);say(m,em("auth"));return}say(m,em(r.err));return}DOCS=[];myView(m,true)})};
 $("aj-my2").onclick=function(){myView(m)}}
function myView(m,sent){
 open(m,'<h4>माझे अर्ज</h4><div class="msg"></div><div id="aj-ml"><div class="hint">लोड होत आहे…</div></div><button class="bt o" type="button" id="aj-new">\uFF0B नवीन अर्ज</button><button class="bt o" type="button" id="aj-out" style="margin-top:8px">बाहेर पडा</button>');
 if(sent)say(m,"अर्ज सादर झाला. ग्रामपंचायत तपासेल.",1);
 $("aj-new").onclick=function(){SVC="";formView(m)};
 $("aj-out").onclick=function(){call({op:"clogout",ctoken:CT()});sessionStorage.removeItem("kgc");sessionStorage.removeItem("kgcn");close(m)};
 call({op:"carjmy",ctoken:CT()}).then(function(r){if(!r.ok){if(r.err==="auth"){sessionStorage.removeItem("kgc");authView(m,"in",true);return}$("aj-ml").innerHTML='<div class="hint">'+em(r.err)+'</div>';return}
  $("aj-ml").innerHTML=r.arj.length?r.arj.map(function(p){var s=ST[p.status]||ST.pending;return '<div class="row nc" style="flex-direction:column;align-items:stretch"><div style="display:flex;gap:8px;align-items:center"><b style="flex:1">'+esc(p.service)+'</b><span class="chip" style="color:'+s[1]+';background:'+s[2]+'">'+s[0]+'</span></div><small>सादर: '+dt(p.createdAt)+'</small>'+(p.status==="rejected"&&p.remark?'<div class="rm">कारण: '+esc(p.remark)+'</div>':'')+(p.status==="approved"&&p.remark?'<div class="rm" style="background:#dcf5ef;color:#0b6154">ग्रामपंचायत: '+esc(p.remark)+'</div>':'')+'</div>'}).join(""):'<div class="hint">अजून काहीही सादर केलेले नाही.</div>'})}

/* ---------- officer side ---------- */
var LIST=[],ROLE="";
function officerBtn(){var pan=$("a-panel");if(!pan||pan.hidden||!TK())return;if($("ajofab"))return;var d=$("a-dash");if(!d)return;var b=document.createElement("button");b.type="button";b.id="ajofab";b.className="ajofab";b.innerHTML='<span>\u{1F4DD}</span><span>ऑनलाइन अर्ज</span><em id="ajcnt">…</em>';d.parentNode.insertBefore(b,d);b.onclick=officer;count()}
function count(){call({op:"alist",token:TK()}).then(function(r){var e=$("ajcnt");if(!e)return;e.textContent=r.ok?dgt(r.arj.filter(function(p){return p.status==="pending"}).length)+" प्रलंबित":"\u2014"})}
setInterval(function(){officerBtn();var p=$("a-panel");if((!p||p.hidden||!TK())&&$("ajofab"))$("ajofab").remove()},700);
function officer(){var m=mk("aj-o");open(m,'<h4>ऑनलाइन अर्ज</h4><div class="hint">नागरिकांनी केलेले अर्ज. निर्णय (मंजूर / नामंजूर) ग्रामपंचायत अधिकारी घेतात. सरपंच फक्त पाहू शकतात.</div><div id="ao-l"><div class="hint">लोड होत आहे…</div></div>');
 call({op:"alist",token:TK()}).then(function(r){if(!r.ok){$("ao-l").innerHTML='<div class="hint">'+em(r.err)+'</div>';return}LIST=r.arj;ROLE=r.role;
  $("ao-l").innerHTML=LIST.length?LIST.map(function(p,i){var s=ST[p.status]||ST.pending;return '<div class="row" data-ao="'+i+'" style="flex-direction:column;align-items:stretch"><div style="display:flex;gap:8px;align-items:center"><b style="flex:1">'+esc(p.service)+'</b><span class="chip" style="color:'+s[1]+';background:'+s[2]+'">'+s[0]+'</span></div><small>\u{1F464} '+esc(p.name)+' \u00b7 '+dt(p.createdAt)+'</small></div>'}).join(""):'<div class="hint">अजून कोणताही अर्ज आलेला नाही.</div>'});
 m.onclick=function(e){if(e.target===m){close(m);return}var r=e.target.closest("[data-ao]");if(r)detail(m,LIST[+r.dataset.ao])}}
function detail(m,p){open(m,'<h4>'+esc(p.service)+'</h4><div class="hint">लोड होत आहे…</div>');
 call({op:"aget",token:TK(),id:p.id}).then(function(r){if(!r.ok){open(m,'<h4>'+esc(p.service)+'</h4><div class="hint">'+em(r.err)+'</div><button class="bt o" type="button" id="ao-bk">\u2190 मागे</button>');$("ao-bk").onclick=officer;return}
  var g=r.arj,s=ST[g.status]||ST.pending,canDec=g.status==="pending"&&r.role!=="sarpanch";
  var h='<h4>'+esc(g.service)+'</h4><div class="hint">\u{1F464} '+esc(g.name)+' \u00b7 '+dt(g.createdAt)+' \u00b7 <span class="chip" style="color:'+s[1]+';background:'+s[2]+'">'+s[0]+'</span></div>';
  h+='<div class="row nc" style="flex-direction:column;align-items:stretch"><small>मोबाईल</small><b>'+(g.mobile?'<a href="tel:'+esc(g.mobile)+'" style="color:#2a2a72">'+esc(g.mobile)+'</a>':'\u2014')+'</b><small style="margin-top:8px">पत्ता / वॉर्ड</small><b>'+esc(g.address||'\u2014')+'</b></div>';h+='<p class="d">'+esc(g.details||"(माहिती दिलेली नाही)")+'</p>';
  if(g.docs&&g.docs.length)h+='<label>कागदपत्रे</label>'+g.docs.map(function(x){return '<img class="big" src="'+esc(x)+'" alt="">'}).join("");
  if(g.remark)h+='<div class="rm">'+(g.status==="rejected"?"नामंजुरीचे कारण: ":"शेरा: ")+esc(g.remark)+'</div>';
  if(canDec)h+='<label>शेरा (मंजुरीला ऐच्छिक, नामंजुरीला आवश्यक)</label><textarea id="ao-r" maxlength="300" style="min-height:60px"></textarea><div class="msg" role="alert"></div><button class="bt g" type="button" id="ao-ok">\u2713 मंजूर करा</button><button class="bt r" type="button" id="ao-no">\u2717 नामंजूर करा</button>';
  else h+='<div class="msg"></div>';
  h+='<button class="bt o" type="button" id="ao-bk" style="margin-top:8px">\u2190 मागे</button>';open(m,h);
  $("ao-bk").onclick=officer;
  var dec=function(a){var rm=$("ao-r").value.trim();if(a==="rejected"&&!rm){say(m,em("remark_required"));return}if(!confirm(a==="approved"?"हा अर्ज मंजूर करायचा?":"हा अर्ज नामंजूर करायचा?"))return;
   call({op:"adecide",token:TK(),id:g.id,action:a,remark:rm}).then(function(x){if(!x.ok){say(m,em(x.err));return}officer();count()})};
  if(canDec){$("ao-ok").onclick=function(){dec("approved")};$("ao-no").onclick=function(){dec("rejected")}}})}

var st=document.createElement("style");st.textContent=css;document.head.appendChild(st);
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",decorate);else decorate();
setTimeout(decorate,800);
})();
