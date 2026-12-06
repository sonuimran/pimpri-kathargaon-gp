/* नमुना ९ सिंक — offline ERP → portal backup upload (GPO) + nagrik मागणी/बाकी view (public).
   PREVIEW only. Backend V13 ops: syncUpload (gpo/admin), syncStatus, maginiLookup (public). */
(function(){
"use strict";
var API="https://script.google.com/macros/s/AKfycbxgMrgxHVwLzjJ0wW1-YTFb328pkko9c-9a_onk-sKAsDMP8ClTlKzbGmmrxdE1WCrJGA/exec";
var $=function(id){return document.getElementById(id)};
var esc=function(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})};
var DG="०१२३४५६७८९",dev=function(n){return String(n).replace(/\d/g,function(d){return DG[d]})};
var call=function(o){return fetch(API,{method:"POST",headers:{"Content-Type":"text/plain"},body:JSON.stringify(o)}).then(function(r){return r.json()})};
var TK=function(){return sessionStorage.getItem("kgt")||""};
function role(){return call({op:"whoami",token:TK()}).then(function(r){return r&&r.role||""}).catch(function(){return""})}
function rs(n){n=Math.round(Number(n)||0);return "₹"+dev(String(n).replace(/\B(?=(\d{3})+(?!\d))/g,","))}
function maskName(s){ /* public view: नाव अंशतः मास्क — पहिले अक्षर + तारे */
 var w=String(s||"").trim().split(/\s+/).filter(Boolean);
 if(!w.length)return "—";
 return w.map(function(p){return p.length<=1?p+"***":p.charAt(0)+"***"}).join(" ");
}
var EM={auth:"सत्र संपले आहे. पुन्हा लॉगिन करा.",bad_format:"ही फाइल संग्राम sync फॉरमॅटमधली नाही (format v1 चाहिए).",wrong_gp:"ही फाइल या ग्रामपंचायतेची नाही.",too_many_records:"नोंदी खूप जास्त आहेत (५००० पर्यंत).",no_data:"अजून कोणताही बॅकअप अपलोड झाला नाही.",not_found:"या मालमत्ता क्रमांकाची नोंद सापडली नाही. क्रमांक तपासा.",no_required:"मालमत्ता क्रमांक लिहा."};
function em(e){return EM[e]||"काहीतरी चूक झाली ("+esc(e||"?")+"). पुन्हा प्रयत्न करा."}

/* ---------- nagrik public card (मागणी / बाकी view) ---------- */
function pubCard(){
 var sec=$("seva");if(!sec||$("n9pub"))return;
 var c=document.createElement("div");c.id="n9pub";c.className="card n9pub";
 c.innerHTML='<b>मालमत्ता कर — मागणी / बाकी तपासा</b>'
  +'<div class="hint">मालमत्ता क्रमांक लिहून तुमची एकूण मागणी, जमा आणि बाकी पहा. (माहिती ग्रामपंचायत कार्यालयाच्या नोंदींमधून)</div>'
  +'<div class="n9row"><input id="n9no" inputmode="numeric" maxlength="12" placeholder="मालमत्ता क्रमांक"><button class="bt" type="button" id="n9go">पहा</button></div>'
  +'<div id="n9out"></div>';
 var h=sec.querySelector(".sec-sub");if(h&&h.nextSibling)sec.insertBefore(c,h.nextSibling);else sec.appendChild(c);
 $("n9go").onclick=lookup;
 $("n9no").addEventListener("keydown",function(e){if(e.key==="Enter")lookup()});
}
function lookup(){
 var no=$("n9no").value.trim(),out=$("n9out");
 if(!no){out.innerHTML='<div class="hint">'+em("no_required")+'</div>';return}
 out.innerHTML='<div class="hint">तपासत आहे…</div>';
 call({op:"maginiLookup",malmatta_no:no}).then(function(r){
  if(!r.ok){out.innerHTML='<div class="hint">'+em(r.err)+'</div>';return}
  var brk=(r.breakdown||[]).map(function(b){return '<tr><td>'+esc(b.head)+'</td><td>'+rs(b.magil)+'</td><td>'+rs(b.chalu)+'</td></tr>'}).join("");
  var lp=r.last_payment?'<div class="hint" style="margin-top:6px">शेवटची जमा: '+esc(r.last_payment.date||"—")+' — '+rs(r.last_payment.amount)+'</div>':"";
  out.innerHTML='<div class="n9card">'
   +'<div class="n9h"><span>मालमत्ता क्र. <b>'+esc(r.malmatta_no)+'</b></span><span class="n9own">'+esc(maskName(r.owner))+'</span></div>'
   +'<table class="n9t"><tr><th>कर शीर्षक</th><th>मागील</th><th>चालू</th></tr>'+brk+'</table>'
   +'<div class="n9sum">'
   +'<div><small>एकूण मागणी</small><b>'+rs(r.nivval_dey)+'</b></div>'
   +'<div><small>एकूण जमा</small><b style="color:#1a7f37">'+rs(r.paid_total)+'</b></div>'
   +'<div><small>बाकी</small><b style="color:'+(Number(r.balance)>0?"#c0392b":"#1a7f37")+'">'+rs(r.balance)+'</b></div>'
   +'</div>'
   +(Number(r.dand)?'<div class="hint">यात मागील बाकीवर ५% दंड ('+rs(r.dand)+') समाविष्ट आहे.</div>':"")
   +lp
   +'<div class="hint" style="margin-top:6px">माहितीची तारीख: '+esc(String(r.updatedAt||"—").slice(0,10))+' · शंका असल्यास ग्रामपंचायत कार्यालयात संपर्क करा.</div>'
   +'</div>';
 }).catch(function(){out.innerHTML='<div class="hint">नेटवर्क चूक. पुन्हा प्रयत्न करा.</div>'});
}

/* ---------- GPO upload modal ---------- */
function gpoModal(){
 if($("n9m"))return;
 var m=document.createElement("div");m.id="n9m";m.className="ovl";
 m.innerHTML='<div class="bx"><h4>नमुना ९ — बॅकअप अपलोड</h4>'
  +'<div class="hint">ऑफलाइन सॉफ्टवेअरमधून एक्सपोर्ट केलेली sync फाइल (JSON) येथे अपलोड करा. नवीन अपलोड = नवीनतम माहिती (जुनी बदलली जाते).</div>'
  +'<div id="n9st" class="hint">स्थिती तपासत आहे…</div>'
  +'<input type="file" id="n9f" accept=".json,application/json" style="margin:10px 0">'
  +'<div id="n9sum"></div>'
  +'<div style="display:flex;gap:8px;margin-top:10px"><button class="bt" type="button" id="n9up" disabled>अपलोड करा</button><button class="bt o" type="button" id="n9x">✕ बंद करा</button></div></div>';
 document.body.appendChild(m);
 $("n9x").onclick=function(){m.remove()};
 var P=null;
 call({op:"syncStatus"}).then(function(r){
  $("n9st").textContent=(r.ok&&r.uploaded)?("शेवटचा अपलोड: "+String(r.uploadedAt||"—").slice(0,16).replace("T"," ")+" · नोंदी: "+dev(r.recordCount||0)+" · N7: "+dev(r.n7Count||0)):"अजून कोणताही अपलोड नाही.";
 }).catch(function(){$("n9st").textContent="स्थिती मिळाली नाही."});
 $("n9f").onchange=function(e){
  var f=e.target.files[0];P=null;$("n9up").disabled=true;
  if(!f)return;
  var rd=new FileReader();
  rd.onload=function(){
   var msg="",ok=false;
   try{
    var p=JSON.parse(rd.result);
    if(p.format!=="sangram-gp-sync"||p.version!==1)msg=em("bad_format");
    else if(p.gp_code!=="PCK")msg=em("wrong_gp");
    else if(!Array.isArray(p.records)||!p.records.length)msg="फाइलमध्ये एकही नोंद नाही.";
    else{ok=true;P=p;
     var n7=(p.n7_receipts||[]).length;
     $("n9sum").innerHTML='<div class="n9card"><div class="hint" style="margin:0">गाव: <b>'+esc(p.gaav||"—")+'</b> · नोंदी: <b>'+dev(p.records.length)+'</b> · N7 पावत्या: <b>'+dev(n7)+'</b> · एक्सपोर्ट: <b>'+esc(p.exported_at||"—")+'</b></div><div class="hint">अपलोड केल्यावर पोर्टलवर हीच नवीनतम माहिती दिसेल.</div></div>';
     $("n9up").disabled=false;
    }
   }catch(x){msg="फाइल वाचता आली नाही — बरोबर JSON फाइल निवडा."}
   if(!ok)$("n9sum").innerHTML='<div class="hint" style="color:#c0392b">'+msg+'</div>';
  };
  rd.readAsText(f);
 };
 $("n9up").onclick=function(){
  if(!P)return;var b=$("n9up");b.disabled=true;b.textContent="अपलोड होत आहे…";
  call({op:"syncUpload",token:TK(),payload:P}).then(function(r){
   b.textContent="अपलोड करा";
   if(!r.ok){b.disabled=false;$("n9sum").innerHTML='<div class="hint" style="color:#c0392b">'+em(r.err)+'</div>';return}
   $("n9sum").innerHTML='<div class="hint" style="color:#1a7f37;font-weight:700">अपलोड झाले ✓ नोंदी: '+dev(r.records)+' · N7: '+dev(r.n7)+'</div>';
   call({op:"syncStatus"}).then(function(s){if(s.ok&&s.uploaded)$("n9st").textContent="शेवटचा अपलोड: "+String(s.uploadedAt||"—").slice(0,16).replace("T"," ")+" · नोंदी: "+dev(s.recordCount||0)});
  }).catch(function(){b.disabled=false;b.textContent="अपलोड करा";$("n9sum").innerHTML='<div class="hint" style="color:#c0392b">नेटवर्क चूक. पुन्हा प्रयत्न करा.</div>'});
 };
}

/* ---------- GPO fab (mirrors dakhle fab) ---------- */
function fab(){
 var pan=$("a-panel");if(!pan||pan.hidden||!TK()){var x=$("n9fab");if(x)x.remove();return}
 if($("n9fab"))return;var d=$("a-dash");if(!d)return;
 role().then(function(r){if((r!=="gpo"&&r!=="admin")||$("n9fab"))return;var p2=$("a-panel");if(!p2||p2.hidden)return;
  var b=document.createElement("button");b.type="button";b.id="n9fab";b.className="dkhfab";
  b.innerHTML='<span>🔄</span><span>नमुना ९ बॅकअप अपलोड</span><em>फक्त अधिकारी</em>';
  d.parentNode.insertBefore(b,d);b.onclick=gpoModal})}
var UC='#n9m.ovl{position:fixed;inset:0;background:rgba(0,0,0,.55);z-index:9990;display:flex;align-items:center;justify-content:center;padding:16px}#n9m .bx{background:#fff;border-radius:18px;max-width:430px;width:100%;padding:18px;max-height:90vh;overflow:auto;font-family:inherit}#n9m h4{margin:0 0 6px;font-size:17px}'
+'.n9pub{margin-top:12px}.n9pub .n9row{display:flex;gap:8px;margin-top:8px}.n9pub input{flex:1;border:1.5px solid #d7dbe4;border-radius:12px;padding:10px 12px;font:inherit;font-size:15px}'
+'.n9card{border:1.5px solid #e3e6ee;border-radius:14px;padding:12px;margin-top:10px;background:#fbfbfd}'
+'.n9h{display:flex;justify-content:space-between;align-items:baseline;gap:8px;font-size:14px;margin-bottom:8px}.n9own{color:#666;font-size:13px}'
+'.n9t{width:100%;border-collapse:collapse;font-size:13.5px}.n9t th,.n9t td{padding:5px 4px;text-align:right;border-bottom:1px solid #eceef4}.n9t th:first-child,.n9t td:first-child{text-align:left}'
+'.n9sum{display:flex;gap:8px;margin-top:10px}.n9sum>div{flex:1;background:#fff;border:1px solid #e6e8f0;border-radius:12px;padding:8px 6px;text-align:center}.n9sum small{display:block;color:#777;font-size:11.5px}.n9sum b{font-size:16px}'
+'#n9m .hint{font-size:13px;color:#555;line-height:1.5;margin:6px 0}.n9pub .hint{font-size:13px;color:#666;margin-top:6px}';
var st=document.createElement("style");st.textContent=UC;document.head.appendChild(st);
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",pubCard);else pubCard();
setInterval(fab,900);
window.__n9={lookup:lookup,gpoModal:gpoModal,pubCard:pubCard};
})();
