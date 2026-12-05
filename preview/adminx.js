/* Sangram admin + forgot-password (OTP) add-on. Loads after admin.js. */
(function(){
var API="https://script.google.com/macros/s/AKfycbxgMrgxHVwLzjJ0wW1-YTFb328pkko9c-9a_onk-sKAsDMP8ClTlKzbGmmrxdE1WCrJGA/exec";
function $(i){return document.getElementById(i)}
function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function call(o){return fetch(API,{method:"POST",headers:{"Content-Type":"text/plain"},body:JSON.stringify(o)}).then(function(r){return r.json()}).catch(function(){return{ok:false,err:"net"}})}
function msg(t,ok){var m=$("am");if(m){m.textContent=t||"";m.style.color=ok?"#0b7f6e":"#b3261e"}}
var RL={sarpanch:"सरपंच",gpo:"ग्रामपंचायत अधिकारी",admin:"संग्राम अ‍ॅडमिन"};

/* ---- 1. forgot password (OTP) + hidden admin login, on the login view ---- */
function injectLogin(){
  var f=$("a-login"); if(!f||$("a-forgot"))return;
  var row=document.createElement("div");
  row.style.cssText="display:flex;justify-content:space-between;margin-top:10px;font-size:13px";
  row.innerHTML='<a href="javascript:void 0" id="fx-forgot" style="color:var(--in,#2a2a72);font-weight:700">पासवर्ड विसरलात?</a>'
    +'<a href="javascript:void 0" id="fx-admin" style="color:#9a97b0">संग्राम अ‍ॅडमिन</a>';
  f.appendChild(row);
  var card=document.createElement("form");
  card.id="a-forgot";card.className="card";card.hidden=true;
  card.innerHTML='<b>पासवर्ड रीसेट (OTP)</b>'
   +'<label class="fl">भूमिका<select id="fx-role"><option value="sarpanch">सरपंच</option><option value="gpo">ग्रामपंचायत अधिकारी</option></select></label>'
   +'<div id="fx-step1"><button class="ab p" type="submit">OTP मिळवा (SMS)</button></div>'
   +'<div id="fx-step2" hidden>'
   +'<label class="fl">६ अंकी OTP<input id="fx-otp" inputmode="numeric" maxlength="6" autocomplete="one-time-code"></label>'
   +'<label class="fl">नवीन पासवर्ड (किमान ८ अक्षरे)<input id="fx-pw" type="password" autocomplete="new-password"></label>'
   +'<label class="fl">पुन्हा टाका<input id="fx-pw2" type="password" autocomplete="new-password"></label>'
   +'<button class="ab p" type="submit">पासवर्ड बदला</button></div>'
   +'<a href="javascript:void 0" id="fx-back" style="display:inline-block;margin-top:8px;font-size:13px;color:var(--in,#2a2a72)">← लॉगिनवर परत</a>';
  f.parentNode.insertBefore(card,f.nextSibling);
  $("fx-forgot").onclick=function(){card.hidden=false;f.hidden=true;msg("")};
  $("fx-back").onclick=function(ev){ev.preventDefault();card.hidden=true;f.hidden=false;msg("")};
  $("fx-admin").onclick=function(){
    var s=$("l-role");
    if(s&&!s.querySelector('option[value="admin"]')){var o=document.createElement("option");o.value="admin";o.textContent="संग्राम अ‍ॅडमिन";s.appendChild(o)}
    if(s)s.value="admin";msg("संग्राम अ‍ॅडमिन म्हणून लॉगिन करा.",1);
  };
  card.onsubmit=async function(ev){
    ev.preventDefault();msg("");
    var role=$("fx-role").value;
    if($("fx-step1").hidden===false){
      msg("OTP पाठवत आहे…",1);
      var r=await call({op:"forgot",role:role});
      if(!r.ok){msg(r.err==="no_mobile"?"या भूमिकेवर मोबाईल नोंदलेला नाही. अ‍ॅडमिनकडून रीसेट करवा.":r.err==="wait"?"थोडा वेळ थांबा, OTP आधीच पाठवला आहे.":("चूक: "+r.err));return}
      $("fx-step1").hidden=true;$("fx-step2").hidden=false;
      msg("OTP "+r.mobile+" या नंबरवर SMS ने पाठवला (१० मिनिटे वैध).",1);
    }else{
      var otp=$("fx-otp").value.trim(),a=$("fx-pw").value,b=$("fx-pw2").value;
      if(a!==b){msg("दोन्ही पासवर्ड जुळत नाहीत.");return}
      if(a.length<8){msg("पासवर्ड किमान ८ अक्षरांचा हवा.");return}
      var r2=await call({op:"resetpw",role:role,otp:otp,password:a});
      if(!r2.ok){msg(r2.err==="bad_otp"?"OTP चुकीचा किंवा कालबाह्य. पुन्हा OTP मिळवा.":r2.err==="weak_password"?"पासवर्ड किमान ८ अक्षरांचा हवा.":("चूक: "+r2.err));return}
      card.hidden=true;f.hidden=false;$("fx-step1").hidden=false;$("fx-step2").hidden=true;
      msg("पासवर्ड बदलला. आता नवीन पासवर्डने लॉगिन करा.",1);
    }
  };
}

/* ---- 2. admin panel: dashboard banner + overlay ---- */
var ADMON=false,TOK="";
function token(){return sessionStorage.getItem("kgt")||""}
async function isAdmin(){
  var t=token();if(!t)return false;
  var r=await call({op:"whoami",token:t});
  if(r.ok&&r.role==="admin"){TOK=t;return true}
  return false;
}
function openOverlay(){
  if($("ax-ov")){$("ax-ov").hidden=false;renderUsers($("ax-body"));return}
  var ov=document.createElement("div");ov.id="ax-ov";
  ov.style.cssText="position:fixed;inset:0;background:#f3f1fb;z-index:9999;overflow-y:auto;padding:14px";
  ov.innerHTML='<div style="max-width:560px;margin:0 auto"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px"><h2 style="margin:0;font-size:20px;color:var(--in,#2a2a72)">संग्राम अ‍ॅडमिन</h2><button id="ax-x" type="button" class="ab" style="padding:8px 14px">✕ बंद</button></div><div id="ax-body"></div></div>';
  document.body.appendChild(ov);
  ov.querySelector("#ax-x").onclick=function(){ov.hidden=true};
  renderUsers($("ax-body"));
}
function ensureBanner(){
  var dash=$("a-dash");if(!dash||dash.hidden)return;
  if($("ax-banner"))return;
  var b=document.createElement("button");
  b.id="ax-banner";b.type="button";
  b.style.cssText="width:100%;margin:0 0 12px;padding:14px;border:0;border-radius:18px;background:linear-gradient(135deg,#2a2a72,#0ea58c);color:#fff;font-size:15px;font-weight:700;text-align:left;box-shadow:0 5px 16px #2a2a7233";
  b.innerHTML='⚙ संग्राम अ‍ॅडमिन — खाती, पासवर्ड रीसेट व नोंदी <span style="float:right">उघडा →</span>';
  b.onclick=openOverlay;
  dash.insertBefore(b,dash.firstChild);
}
function activate(){ADMON=true;ensureBanner()}
async function renderUsers(box){
  box.innerHTML='<p style="color:#6b6885">\u0916\u093e\u0924\u0940 \u0906\u0923\u0924 \u0906\u0939\u0947\u2026</p>';
  var r=await call({op:"adminusers",token:TOK});
  if(!r.ok){box.innerHTML='<p style="color:#b3261e">err: '+esc(r.err)+'</p>';return}
  var h="";
  r.users.forEach(function(u){
    if(u.role==="admin")return;
    h+='<div class="card ax-uc" data-role="'+esc(u.role)+'" style="margin-bottom:12px">'
      +'<b>'+esc(RL[u.role]||u.role)+'</b>'
      +'<label class="fl">\u0928\u093e\u0935<input class="ax-name" value="'+esc(u.name)+'"></label>'
      +'<label class="fl">\u092e\u094b\u092c\u093e\u0907\u0932 (OTP \u0938\u093e\u0920\u0940)<input class="ax-mob" inputmode="numeric" maxlength="10" value="'+esc(u.mobile)+'"></label>'
      +'<button class="ab p ax-save" type="button">\u0928\u093e\u0935/\u092e\u094b\u092c\u093e\u0907\u0932 \u091c\u0924\u0928 \u0915\u0930\u093e</button>'
      +'<hr style="border:0;border-top:1px dashed #d9d6ea;margin:12px 0">'
      +'<label class="fl">\u0928\u0935\u0940\u0928 \u092a\u093e\u0938\u0935\u0930\u094d\u0921 (\u0915\u093f\u092e\u093e\u0928 \u096e \u0905\u0915\u094d\u0937\u0930\u0947)<input class="ax-pw" type="password" autocomplete="new-password"></label>'
      +'<button class="ab ax-rst" type="button">\u092a\u093e\u0938\u0935\u0930\u094d\u0921 \u0930\u0940\u0938\u0947\u091f \u0915\u0930\u093e</button>'
      +'<div class="ax-msg" style="margin-top:6px;font-size:13px"></div>'
      +'</div>';
  });
  h+='<div class="card"><b>\u0928\u094b\u0902\u0926\u0940 (audit log)</b><div class="ax-log" style="max-height:260px;overflow-y:auto;font-size:13px;margin-top:6px;color:#555">\u2026</div></div>';
  box.innerHTML=h;
  box.querySelectorAll(".ax-save").forEach(function(btn){
    btn.onclick=async function(){
      var c=btn.closest(".ax-uc"),m=c.querySelector(".ax-msg");
      m.textContent="\u091c\u0924\u0928 \u0915\u0930\u0924 \u0906\u0939\u0947\u2026";m.style.color="#6b6885";
      var rr=await call({op:"adminsetinfo",token:TOK,role:c.dataset.role,name:c.querySelector(".ax-name").value.trim(),mobile:c.querySelector(".ax-mob").value.trim()});
      m.textContent=rr.ok?"\u091c\u0924\u0928 \u091d\u093e\u0932\u0947.":(rr.err==="bad_mobile"?"\u092e\u094b\u092c\u093e\u0907\u0932 \u0928\u0902\u092c\u0930 \u092c\u0930\u094b\u092c\u0930 \u0928\u093e\u0939\u0940 (\u0967\u0966 \u0905\u0902\u0915\u0940)":"err: "+rr.err);
      m.style.color=rr.ok?"#0b7f6e":"#b3261e";
      if(rr.ok)loadLog(box);
    };
  });
  box.querySelectorAll(".ax-rst").forEach(function(btn){
    btn.onclick=async function(){
      var c=btn.closest(".ax-uc"),m=c.querySelector(".ax-msg"),pw=c.querySelector(".ax-pw").value;
      if(pw.length<8){m.textContent="\u092a\u093e\u0938\u0935\u0930\u094d\u0921 \u0915\u093f\u092e\u093e\u0928 \u096e \u0905\u0915\u094d\u0937\u0930\u093e\u0902\u091a\u093e \u0939\u0935\u093e.";m.style.color="#b3261e";return}
      m.textContent="\u0930\u0940\u0938\u0947\u091f \u0915\u0930\u0924 \u0906\u0939\u0947\u2026";m.style.color="#6b6885";
      var rr=await call({op:"adminsetpw",token:TOK,role:c.dataset.role,password:pw});
      m.textContent=rr.ok?"\u092a\u093e\u0938\u0935\u0930\u094d\u0921 \u0930\u0940\u0938\u0947\u091f \u091d\u093e\u0932\u093e.":"err: "+rr.err;
      m.style.color=rr.ok?"#0b7f6e":"#b3261e";
      if(rr.ok){c.querySelector(".ax-pw").value="";loadLog(box)}
    };
  });
  loadLog(box);
}
async function loadLog(box){
  var el=box.querySelector(".ax-log");if(!el)return;
  var lg=await call({op:"auditlog",token:TOK});
  if(lg.ok){el.innerHTML=lg.log.length?lg.log.map(function(x){return '<div style="padding:3px 0;border-bottom:1px solid #ece9f6">'+esc(String(x.ts).replace("T"," ").slice(0,16))+" \u00b7 "+esc(x.who)+" \u00b7 "+esc(x.what)+"</div>"}).join(""):"\u0928\u094b\u0902\u0926\u0940 \u0928\u093e\u0939\u0940\u0924."}
  else el.textContent="err: "+lg.err;
}
setInterval(function(){
  injectLogin();
  var p=$("a-panel");
  if(p&&!p.hidden&&token()&&!ADMON){isAdmin().then(function(y){if(y)activate()})}
  if(ADMON){
    var hi=$("a-hi");if(hi&&hi.textContent.indexOf("अ‍ॅडमिन")<0)hi.textContent="संग्राम अ‍ॅडमिन";
    var who=$("a-who");if(who&&who.textContent.indexOf("अ‍ॅडमिन")<0)who.textContent="संग्राम अ‍ॅडमिन · Sonu Imran";
    ensureBanner();
  }
},1200);
})();
