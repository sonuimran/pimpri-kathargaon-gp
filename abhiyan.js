(function(){
/* पिंप्री काथरगाव GP अपडेट: future local updates go here. Each: {t:"title",d:"date text",x:"details"} */
var LOCAL=[];
var GR="https://cmsprardd.maharashtra.gov.in/Upload/PDF/ABHIYAN-2-0-2026-27_GR-11_10_2026.pdf";
var SITE="https://cmsprardd.maharashtra.gov.in/Site/3421/About-us";
var P=[["काय आहे?","ग्रामपंचायतींना सुशासन, स्वच्छता, जलसमृद्धी, उपजीविका व लोकसहभागात उत्तम काम करण्यासाठी प्रोत्साहन देणारे शासनाचे अभियान. उत्तम काम करणाऱ्या ग्रामपंचायतींना पुरस्कार मिळतात."],
["या वर्षी (२०२६-२७)","शासन निर्णय ११ ऑक्टोबर २०२६ पासून ३१ मार्च २०२७ पर्यंत. ग्रामपंचायतींचे लोकसंख्येनुसार ३ गट: ०-२०००, २००१-५०००, ५००० पेक्षा जास्त. प्रत्येक गटात स्वतंत्र मूल्यमापन."],
["गुण: १०० पैकी","८ घटकांवर प्रश्नावली: सुशासन १५.५, स्वनिधी व लोकवर्गणी १०.५, जल-स्वच्छता-हरित गाव २२.५, रोजगार हमी व योजना अभिसरण ६, गावपातळीवरील संस्था १५, उपजीविका व सामाजिक न्याय २०, लोकसहभाग व श्रमदान ५.५, नाविन्यपूर्ण उपक्रम ५."],
["आमच्या ग्रामपंचायतीसाठी महत्त्वाचे","ग्रामपंचायत संकेतस्थळ दरमहा अद्ययावत (जमा-खर्च, अनुदान, कामे, योजना), नमुना १ ते ३३ नोंदवह्या अद्ययावत, घरपट्टी-पाणीपट्टी वसुली QR/ऑनलाइन प्रणालीने."]];
var css='#abh{margin:0}#abh .ah{background:linear-gradient(135deg,#fff7e6,#e6fbf6);border-radius:22px;padding:16px;box-shadow:0 5px 16px #2a2a7218;border-left:6px solid var(--te,#0ea58c)}#abh .ah h3{margin:0 0 4px;font-size:18px;color:var(--in,#2a2a72)}#abh .ah p{margin:6px 0;font-size:14px;line-height:1.55;color:#2d2b55}#abh .ah b{color:#9a4b00}#abh .ls{margin-top:14px}#abh .lc{background:#fff;border-radius:18px;padding:14px;box-shadow:0 5px 16px #2a2a7218;border-top:5px solid var(--sa,#ff8a00);margin-bottom:10px}#abh .lc b{display:block;color:var(--in,#2a2a72)}#abh .lc small{color:#625f80}#abh .lc p{margin:6px 0 0;font-size:14px}#abh .em{background:#fff;border:2px dashed #ffb300;border-radius:18px;padding:14px;font-size:14px;color:#625f80}#abh .src{font-size:12px;color:#625f80;margin-top:10px}#abh .src a{color:#2a2a72;text-decoration:underline}';
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function build(){var up=document.getElementById("upakram");if(!up||document.getElementById("abh"))return;
var st=document.createElement("style");st.textContent=css;document.head.appendChild(st);
var s=document.createElement("div");s.className="sec";s.id="abh";
var h='<div class="sec-h"><span class="bar"></span><h2>मुख्यमंत्री समृद्ध पंचायत राज अभियान</h2></div><p class="sec-sub">आपल्या ग्रामपंचायतीचे अपडेट आणि अभियानाची थोडक्यात माहिती.</p>';
h+='<div class="ls"><h3 style="margin:0 2px 8px;font-size:17px;color:#2a2a72">पिंप्री काथरगाव GP अपडेट</h3>';
if(LOCAL.length){LOCAL.forEach(function(u){h+='<div class="lc"><b>'+esc(u.t)+'</b><small>'+esc(u.d||"")+'</small><p>'+esc(u.x||"")+'</p></div>'})}
else h+='<div class="em">आपल्या ग्रामपंचायतीचे अभियानातील अपडेट लवकरच येथे दिसतील.</div>';
h+='</div><div class="ah" style="margin-top:14px"><h3>अभियानाची थोडक्यात माहिती</h3>';
P.forEach(function(p){h+='<p><b>'+esc(p[0])+':</b> '+esc(p[1])+'</p>'});
h+='<div class="src">स्रोत: <a href="'+GR+'" target="_blank" rel="noopener noreferrer">शासन निर्णय ११.१०.२०२६</a> · <a href="'+SITE+'" target="_blank" rel="noopener noreferrer">अधिकृत संकेतस्थळ</a>. पुरस्कार रकमा व मूल्यमापन पद्धत शासन स्वतंत्रपणे कळवेल.</div></div>';
s.innerHTML=h;up.parentNode.insertBefore(s,up.nextSibling)}
build();
})();
