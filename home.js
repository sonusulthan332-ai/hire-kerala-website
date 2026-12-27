{
// ---------- redrawn vector logo ----------
function logo(txt='#fff',cls=''){return `<svg class="${cls}" viewBox="40 60 1480 680" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="lgR" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff3a35"/><stop offset=".55" stop-color="#ee1c25"/><stop offset="1" stop-color="#d9101b"/></linearGradient></defs>
<g class="lh" fill="url(#lgR)"><path d="M120 72H252L226 271H569L613 341L538 399H208L180 601H47Z"/><path d="M411 72H542L520 230H389Z"/><path d="M358 440H490L468 601H336Z"/></g>
<g fill="${txt}"><g class="ll"><ellipse cx="732" cy="141" rx="81" ry="70.5"/><path d="M664 239H801V601H664Z"/></g>
<path class="ll" d="M847 239H983V303C1016 266 1052 241 1086 239H1100V385H1080C1008 386 984 398 983 440V601H847Z"/>
<path class="ll" fill-rule="evenodd" d="M1497 439H1271C1271 468 1284 488 1308 488C1325 488 1336 477 1346 467H1488C1466 541 1398 596 1315 596C1213 596 1133 515 1133 414S1213 232 1315 232C1418 232 1497 312 1497 414ZM1274 381H1357C1357 357 1340 342 1316 342S1274 357 1274 381Z"/>
<g class="lk"><path d="M57 636H80L75 673L130 636H164L96 681L159 730H122L73 691L68 730H45Z"/><path d="M336 636H433L431 652H357L355 672H397L395 688H352L349 713H424L422 730H322Z"/>
<path fill-rule="evenodd" d="M606 636H690C704 636 709 643 707 655L704 676C702 689 695 696 681 696H672L704 730H670L637 696H621L617 730H594ZM626 652L623 681H676C681 681 683 679 684 675L686 660C687 654 685 652 680 652Z"/>
<path fill-rule="evenodd" d="M920 636H944L983 730H957L947 707H902L884 730H858ZM929 657L907 691H942Z"/><path d="M1159 636H1182L1172 713H1242L1240 730H1146Z"/>
<path fill-rule="evenodd" d="M1450 636H1474L1512 730H1487L1477 707H1432L1414 730H1387ZM1459 657L1437 691H1472Z"/></g></g></svg>`}
// ---------- illustrated workers ----------
let _id=0;
function person(o){const i='p'+(_id++);const s=Object.assign({sk:['#d9a273','#b87a4c','#8f5532'],hair:'#17110f',sh:['#2b3b55','#16202f'],bg:['#f7c9a0','#e4683a'],beard:0,mou:0,f:0,helm:0,vest:0,gl:0,curl:0,grey:0,noBg:0},o);
const hr=s.grey?'#8d8884':s.hair,hl=s.grey?'#c4bfba':'#4a3730';
return `<svg viewBox="0 0 200 200" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg"><defs>
<radialGradient id="${i}s" cx=".4" cy=".34" r=".75"><stop offset="0" stop-color="${s.sk[0]}"/><stop offset=".6" stop-color="${s.sk[1]}"/><stop offset="1" stop-color="${s.sk[2]}"/></radialGradient>
<linearGradient id="${i}n" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${s.sk[2]}"/><stop offset="1" stop-color="${s.sk[1]}"/></linearGradient>
<linearGradient id="${i}c" x1=".1" y1="0" x2=".9" y2="1"><stop offset="0" stop-color="${s.sh[0]}"/><stop offset="1" stop-color="${s.sh[1]}"/></linearGradient>
<linearGradient id="${i}h" x1=".2" y1="0" x2=".7" y2="1"><stop offset="0" stop-color="${hl}"/><stop offset=".5" stop-color="${hr}"/><stop offset="1" stop-color="${s.grey?'#6c6763':'#0b0807'}"/></linearGradient>
<radialGradient id="${i}b" cx=".35" cy=".25" r="1"><stop offset="0" stop-color="${s.bg[0]}"/><stop offset="1" stop-color="${s.bg[1]}"/></radialGradient>
<linearGradient id="${i}y" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${s.helm==2?'#fff':'#ffd84a'}"/><stop offset="1" stop-color="${s.helm==2?'#c9ccd4':'#e58a00'}"/></linearGradient>
<filter id="${i}f" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="3.2"/></filter><clipPath id="${i}k"><path d="M62 84C62 52 78 38 100 38S138 52 138 84C138 118 122 144 100 144S62 118 62 84Z"/></clipPath></defs>
${s.noBg?'':`<rect width="200" height="200" fill="url(#${i}b)"/>`}
<g class="body">${s.f?`<path d="M54 92C50 46 74 24 102 24S152 48 147 94C146 122 156 140 150 158C120 168 78 168 50 158C46 138 56 120 54 92Z" fill="url(#${i}h)"/>`:''}
<path d="M82 128H118V166C108 176 92 176 82 166Z" fill="url(#${i}n)"/>
<path d="M14 212C16 172 44 160 80 152C90 166 110 166 120 152C156 160 184 172 186 212Z" fill="url(#${i}c)"/>
<path d="M80 151C74 156 76 170 84 176L100 166L116 176C124 170 126 156 120 151C110 164 90 164 80 151Z" fill="${s.sh[0]}" stroke="rgba(0,0,0,.22)" stroke-width="1"/>
${s.vest?`<path d="M42 164L66 156L82 212H34Z" fill="#ff6a13"/><path d="M158 164L134 156L118 212H166Z" fill="#f2560a"/><path d="M50 161L58 158.500L72 212H62ZM150 161L142 158.500L128 212H138Z" fill="#ffe9b0"/>`:''}</g>
<g class="head"><ellipse cx="62" cy="94" rx="7" ry="12" fill="${s.sk[1]}"/><ellipse cx="138" cy="94" rx="7" ry="12" fill="${s.sk[2]}"/>
<path d="M62 84C62 52 78 38 100 38S138 52 138 84C138 118 122 144 100 144S62 118 62 84Z" fill="url(#${i}s)"/>
<g clip-path="url(#${i}k)"><ellipse cx="142" cy="104" rx="20" ry="46" fill="${s.sk[2]}" opacity=".55" filter="url(#${i}f)"/><ellipse cx="80" cy="106" rx="11" ry="8" fill="#ff7a5a" opacity=".2" filter="url(#${i}f)"/><ellipse cx="120" cy="106" rx="11" ry="8" fill="#ff7a5a" opacity=".18" filter="url(#${i}f)"/>
${s.beard?`<path d="M58 96C66 116 76 116 84 112C94 108 106 108 116 112C124 116 134 116 142 96V150H58Z" fill="${hr}" opacity="${s.beard}" filter="url(#${i}f)"/>`:''}</g>
<g class="eyes"><ellipse cx="83" cy="90" rx="7.200" ry="5" fill="#fffdf8"/><ellipse cx="117" cy="90" rx="7.200" ry="5" fill="#fffdf8"/><circle cx="83.500" cy="90" r="4" fill="#2a1710"/><circle cx="117.500" cy="90" r="4" fill="#2a1710"/><circle cx="85" cy="88.500" r="1.200" fill="#fff"/><circle cx="119" cy="88.500" r="1.200" fill="#fff"/><path d="M75 88.500Q83 82 91 88.500M109 88.500Q117 82 125 88.500" stroke="#1a0f0b" stroke-width="${s.f?2.600:1.800}" fill="none" stroke-linecap="round"/></g>
<path class="brow" d="M73 79Q82 73.500 92 77.500M108 77.500Q118 73.500 127 79" stroke="${hr}" stroke-width="${s.f?3:4.400}" fill="none" stroke-linecap="round"/>
<path d="M101 90Q104 102 106.500 106Q101 111 94.500 107.500" stroke="${s.sk[2]}" stroke-width="2.400" fill="none" stroke-linecap="round" opacity=".85"/><ellipse cx="98" cy="101" rx="3" ry="6" fill="#fff" opacity=".12"/>
<g class="mouth"><path class="mo" d="M85 120Q100 125 115 120Q110 133 100 133T85 120Z" fill="#6d1f1c"/><path d="M88 121Q100 125 112 121L109.500 125.500Q100 128.500 90.500 125.500Z" fill="#fff"/><path d="M85 120Q100 124.500 115 120" stroke="${s.f?'#a83a36':s.sk[2]}" stroke-width="1.800" fill="none" stroke-linecap="round"/></g>
${s.mou?`<path d="M80 118C84 110 94 110.500 100 113.500C106 110.500 116 110 120 118C112 118.500 106 118 100 116.500C94 118 88 118.500 80 118Z" fill="${hr}"/>`:''}
${s.gl?`<g fill="rgba(255,255,255,.12)" stroke="#1d1a1a" stroke-width="2.600"><rect x="71" y="81" width="24" height="18" rx="7"/><rect x="105" y="81" width="24" height="18" rx="7"/><path d="M95 88Q100 85 105 88M71 87L62 85M129 87L138 85" fill="none"/></g>`:''}
${s.f?`<path d="M60 92C58 54 76 34 104 34C130 34 142 54 140 92C134 78 124 66 112 58C98 70 74 72 60 92Z" fill="url(#${i}h)"/>`:s.curl?`<g fill="url(#${i}h)">${[[66,62,13],[74,48,14],[88,38,15],[104,35,15],[119,40,14],[131,51,13],[136,65,11],[96,50,14],[112,51,12],[80,58,11]].map(c=>`<circle cx="${c[0]}" cy="${c[1]}" r="${c[2]}"/>`).join('')}</g>`:`<path d="M60 88C54 52 74 28 104 29C132 30 146 52 140 88C137 78 134 70 130 64C112 66 92 60 82 54C74 62 66 72 60 88Z" fill="url(#${i}h)"/><path d="M80 44Q98 33 120 41" stroke="#fff" stroke-width="3" opacity=".13" fill="none" stroke-linecap="round"/>`}
${s.helm?`<path d="M56 66C56 34 76 18 100 18S144 34 144 66Z" fill="url(#${i}y)"/><path d="M91 20Q100 14 109 20L111 60H89Z" fill="#fff" opacity=".28"/><path d="M50 64Q100 52 150 64Q153 70 148 72Q100 62 52 72Q47 70 50 64Z" fill="url(#${i}y)" stroke="rgba(120,60,0,.35)" stroke-width="1"/><path d="M58 74Q100 65 142 74L140 80Q100 70 60 80Z" fill="#000" opacity=".16"/>`:''}
</g></svg>`}
const S1=['#dda679','#bd8052','#95593a'],S2=['#c58a5c','#a0683f','#744526'],S3=['#b3764a','#8b5531','#61381f'],S4=['#e6b48a','#c98f63','#a06a45'];
const PEOPLE=[
 {n:'Anand K',tr:'Electrician',o:{sk:S1,mou:1,vest:1,bg:['#ffe2c4','#f08a4a']}},
 {n:'Divya S',tr:'Painter',o:{sk:S4,f:1,sh:['#d8323a','#8e1219'],bg:['#fff3e6','#f4b88c']}},
 {n:'Rafeeq A',tr:'Driver',o:{sk:S2,beard:.8,mou:1,sh:['#4f7a62','#26443a'],bg:['#d6e6dc','#6f9b86']}},
 {n:'Vishnu P',tr:'Site helper',o:{sk:S2,curl:1,sh:['#77787f','#3c3d44'],bg:['#ffb59a','#b8432c']}},
 {n:'Joseph T',tr:'Mason',o:{sk:S1,grey:1,mou:1,sh:['#8fb5dc','#4a74a6'],bg:['#ffffff','#cfd6df']}},
 {n:'Lakshmi R',tr:'Cook',o:{sk:S3,f:1,sh:['#f0a52e','#b86a06'],bg:['#ffe9d2','#e2704a']}},
 {n:'Midhun K',tr:'Loader',o:{sk:S4,gl:1,sh:['#2f4d86','#172a4f'],bg:['#fdfdfd','#d9dde6']}},
 {n:'Suresh B',tr:'Plumber',o:{sk:S3,mou:1,helm:1,sh:['#39404f','#1b2029'],bg:['#cfe3f2','#6c9dc4']}},
 {n:'Shaji M',tr:'Carpenter',o:{sk:S2,helm:2,beard:.55,vest:1,sh:['#444','#222'],bg:['#f9d9b8','#c77440']}}];
PEOPLE[20]={n:'Reena J',tr:'Babysitter',o:{sk:S1,f:1,sh:['#5aa9a0','#2c6f69'],bg:['#fdf0dc','#f3b06d']}};PEOPLE[21]={n:'Saji V',tr:'Elder carer',o:{sk:S3,mou:1,sh:['#f4f1ec','#b9c6cf'],bg:['#dcebe6','#7fb0a4']}};

const $=i=>document.getElementById(i),all=s=>[...document.querySelectorAll(s)],TICK='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
const face=k=>`<div class="f">${person(PEOPLE[k].o)}</div>`;
document.querySelector('.lo').innerHTML=logo('#1b0f0d');$('fl').innerHTML=logo('#1b0f0d');
all('.tk li,.yes li').forEach(li=>{const s=document.createElement('span');s.textContent=li.textContent;if(li.dataset.ml){s.dataset.ml=li.dataset.ml;delete li.dataset.ml}li.innerHTML=TICK;li.append(s)});
$('row').innerHTML=[0,1,2,3,4,5,6,7,8].map(face).join('');
const F1=(a,b,c,d)=>`<p><span data-ml="${c}">${a}</span><i${d?` data-ml="${d}"`:''}>${b}</i></p>`,PR=(k,d,on)=>`<div class="pp${on?' s':''}">${face(k)}<div>${PEOPLE[k].n}<small data-ml="${d.replace(' km away',' കി.മീ. അകലെ')}">${d}</small></div><em data-ml="${on?'തിരഞ്ഞെടുത്തു':'തിരഞ്ഞെടുക്കൂ'}">${on?'Chosen':'Choose'}</em></div>`;
$('view').innerHTML=`<div class="sc on"><div><h4 data-ml="നിങ്ങളുടെ ആവശ്യം">Your requirement</h4><div class="fd">${F1('Work','Electrician','പണി','ഇലക്ട്രീഷ്യൻ')+F1('People','4','എത്ര പേർ')+F1('Place','Kakkanad','സ്ഥലം','കാക്കനാട്')+F1('Daily wage','₹1,100','ദിവസക്കൂലി')}</div><div class="fk" data-ml="പോസ്റ്റ് ചെയ്യൂ">Post</div></div></div><div class="sc"><div><h4 data-ml="അടുത്തുള്ള ഇലക്ട്രീഷ്യന്മാർ">Electricians near you</h4>${PR(0,'3 km away',1)+PR(2,'4 km away',1)+PR(6,'6 km away',0)}</div></div><div class="sc"><div><div class="pf">${face(0)}<div><b>Anand K</b><small data-ml="ഇലക്ട്രീഷ്യൻ, എറണാകുളം">Electrician, Ernakulam</small></div></div>${[['Kerala Police verification','കേരള പോലീസ് വെരിഫിക്കേഷൻ'],['Aadhaar check','ആധാർ പരിശോധന'],['Free to start tomorrow','നാളെ മുതൽ വരാം']].map(t=>`<div class="ck"><span data-ml="${t[1]}">${t[0]}</span>${TICK}</div>`).join('')}</div></div>`;
let cur=0,auto=true;const go=n=>{cur=n;[...$('view').children].forEach((e,i)=>e.classList.toggle('on',i===n));all('#steps button').forEach((b,i)=>b.setAttribute('aria-pressed',i===n))};all('#steps button').forEach((b,i)=>b.onclick=()=>{auto=false;go(i)});
$('day').innerHTML=[[0,'8:02'],[1,'8:04'],[4,'7:58'],[7,'8:00']].map(([k,t])=>`<li>${face(k)}<div>${PEOPLE[k].n}<small data-ml="${{Electrician:'ഇലക്ട്രീഷ്യൻ',Painter:'പെയിന്റർ',Mason:'മേസ്തിരി',Plumber:'പ്ലംബർ'}[PEOPLE[k].tr]||PEOPLE[k].tr}">${PEOPLE[k].tr}</small></div><em data-ml="${t}-ന് വന്നു">In ${t}</em></li>`).join('');
$('b1').innerHTML=`<div class="nt"><small data-ml="നാളെ, രാവിലെ 8:00">Tomorrow, 8:00 am</small><b data-ml="4 പേർ വരുന്നുണ്ട്">4 people are coming</b><div class="ring">${[0,2,6,7].map(face).join('')}</div></div>`;$('b2').innerHTML='<div class="nt"><small data-ml="പുതിയ ജോലി, 3 കി.മീ. അകലെ">New job, 3 km away</small><b data-ml="ഇലക്ട്രീഷ്യൻ, ദിവസം ₹1,100">Electrician, ₹1,100 a day</b><u data-ml="സമ്മതം">Accept</u></div>';
const Q=[['അഡ്വ. അനൂപ് ജേക്കബ്','എം.എൽ.എ.','തൊഴിലാളിയുടെ ജോലി പശ്ചാത്തലത്തിൽ ഇനി ആശങ്ക വേണ്ട.'],['ഷാജി മാധവൻ','ബ്ലോക്ക് പഞ്ചായത്ത് പ്രസിഡൻ്റ്','നാട്ടിലെ ജോലിയ്ക്ക് നാട്ടുകാരനെ പോലെ വിശ്വസിക്കാം – HireKerala നൽകുന്നത് ആ സുരക്ഷാ ഉറപ്പ്.'],['ബിനി ഷാജി','വികസന സ്റ്റാൻഡിംഗ് കമ്മിറ്റി ചെയർപേഴ്സൺ','വിദേശമക്കൾക്ക് ഇനി ആശ്വാസം - നാട്ടിലെ വീട്ടുജോലികൾക്കായി Hire Kerala'],['അഡ്വ. പി വി സുനിൽ','അഭിഭാഷകൻ','സേവനം ആവശ്യമുള്ളവർക്കും തൊഴിലാളികൾക്കും ഉപകാരപ്പെടുന്ന ഒരു പുതിയ സംവിധാനമാണ് HireKerala.'],['മറിയാമ്മ ബെന്നി','പ്രസിഡൻ്റ്','Hire Kerala യിലെ തൊഴിലാളികൾ സുരക്ഷയുടെയും വിശ്വാസത്തിന്റെയും മറ്റൊരു പേര്!'],['പി. എ തങ്കച്ചൻ','എക്സിക്യൂട്ടീവ് ഡയറക്ടർ, സയൻസ് സെൻ്റർ','വിരൽത്തുമ്പിൽ തന്നെ വൈവിധ്യമാർന്ന തൊഴിലാളികൾ'],['രാജേഷ് കെ എ','ഡിസ്ട്രിക്ട് ഇൻഡസ്ട്രീസ് സെൻ്റർ, മുളന്തുരുത്തി','മറുനാടൻ തൊഴിലാളികളെ വിശ്വാസത്തോടെ വീട്ടിലെത്തിക്കുന്നതിന് - Hire Kerala'],['രതീഷ് കെ ദിവാകരൻ','ക്ഷേമകാര്യ സ്റ്റാൻഡിംഗ് കമ്മിറ്റി ചെയർമാൻ','HireKerala കൊണ്ടോരുങ്ങിയ മാറ്റം - തൊഴിലാളികളെ എത്തിക്കാൻ യാത്ര ചെലവും ബുദ്ധിമുട്ടും ഇനി ചരിത്രം'],['ഉല്ലാസ്','അധ്യാപകൻ','മാറുന്ന കാലത്തിൻ്റെ വിശ്വാസമാർഗം - Hire Kerala']];
$('qs').innerHTML=Q.map(([n,r,q])=>`<figure><blockquote>${q}</blockquote><figcaption>${n}<small>${r}</small></figcaption></figure>`).join('');
const step=d=>$('qs').scrollBy({left:d*(document.querySelector('.qs figure').offsetWidth+16),behavior:'smooth'});$('pv').onclick=()=>step(-1);$('nx').onclick=()=>step(1);$('qs').onkeydown=e=>{const d={ArrowLeft:-1,ArrowRight:1}[e.key];if(d){e.preventDefault();step(d)}};
// ---- picker ----
const T=[[0,'Electrician','ഇലക്ട്രീഷ്യൻ'],[7,'Plumber','പ്ലംബർ'],[4,'Mason','മേസ്തിരി'],[1,'Painter','പെയിന്റർ'],[8,'Carpenter','ആശാരി'],[2,'Driver','ഡ്രൈവർ'],[5,'Cook','കുക്ക്'],[6,'Loader','ലോഡിംഗ്'],[3,'Helper','സഹായി'],[20,'Babysitter','ബേബി സിറ്റർ'],[21,'Elder carer','വയോജന സഹായി']];
const D=[['Thiruvananthapuram','തിരുവനന്തപുരം'],['Kollam','കൊല്ലം'],['Pathanamthitta','പത്തനംതിട്ട'],['Alappuzha','ആലപ്പുഴ'],['Kottayam','കോട്ടയം'],['Idukki','ഇടുക്കി'],['Ernakulam','എറണാകുളം'],['Thrissur','തൃശ്ശൂർ'],['Palakkad','പാലക്കാട്'],['Malappuram','മലപ്പുറം'],['Kozhikode','കോഴിക്കോട്'],['Wayanad','വയനാട്'],['Kannur','കണ്ണൂർ'],['Kasaragod','കാസർഗോഡ്']];
const s={job:false,t:0,n:4,d:6,ml:false};let sv=null;try{sv=localStorage.getItem('hk-lang')}catch(e){}s.ml=sv==='ml';
const h=self.claude?.hot;if(h?.data&&typeof h.data==='object')Object.assign(s,h.data);
$('tr').innerHTML=T.map((t,i)=>`<button type="button" data-i="${i}">${face(t[0])}<span></span></button>`).join('')+'<a href="#contact"><i>+</i><span data-ml="വേറെ ആൾ">Someone else</span></a>';$('dm').innerHTML=window.HKArea.PIN;
const L=all('[data-ml]').map(e=>[e,e.textContent,e.dataset.ml]);
function draw(){const m=s.ml,j=s.job,k=m?2:1,t=T[s.t],one=s.n===1;document.documentElement.lang=m?'ml':'en';
 L.forEach(([e,a,b])=>e.textContent=m?b:a);$('lang').textContent=m?'English':'മലയാളം';$('lang').lang=m?'en':'ml';
 $('h1').textContent=j?(m?'ജോലിയാണോ തേടുന്നത്?\nനാട്ടിൽ തന്നെ ഉണ്ട്.':"Looking for work?\nIt's right here."):(m?'പണിക്കാരെ കിട്ടാനില്ലേ?\nഇനി എല്ലാം എളുപ്പം!':"Can't find workers?\nNow it's easy.");
 $('hl').textContent=j?(m?'നിങ്ങൾക്ക് പറ്റിയ ജോലി കണ്ടെത്താൻ ഞങ്ങൾ കൂടെയുണ്ട്.':'Good jobs near home, with the daily rate shown before you say yes.'):(m?'വീട്ടിലേക്കോ സൈറ്റിലേക്കോ ബിസിനസിലേക്കോ, ഏത് പണിക്കും ആളുണ്ട്.':'Skilled and unskilled workers for your home, site or business, anywhere in Kerala.');
 $('q').textContent=j?(m?'എന്ത് പണി അറിയാം?':'What work do you do?'):(m?'ആരെയാ വേണ്ടത്?':'Who do you need?');
 $('mh').ariaPressed=String(!j);$('mj').ariaPressed=String(j);$('two').className=j?'two one':'two';$('n').textContent=s.n;
 all('#tr button').forEach((b,i)=>{b.ariaPressed=String(i===s.t);b.lastChild.textContent=T[i][k]});$('dist').placeholder=m?'കാക്കനാട്':'Kakkanad';
 $('go').textContent=j?(m?`${s.p?.n||D[s.d][1]}: ജോലി കണ്ടെത്തൂ`:`Find ${t[1].toLowerCase()} jobs near ${s.p?.n||D[s.d][0]}`):(m?`${s.n} ${t[2]}, ഫ്രീയായി കണ്ടെത്തൂ`:`Find ${s.n} ${t[1].toLowerCase()}${one?'':'s'} free`);
 $('go').href=j?'#join-work':'#join-hire';}
const set=o=>{Object.assign(s,o);draw();try{h?.snapshot(()=>s)}catch(e){}};
$('mh').onclick=()=>set({job:false});$('mj').onclick=()=>set({job:true});$('mi').onclick=()=>set({n:Math.max(1,s.n-1)});$('pl').onclick=()=>set({n:Math.min(99,s.n+1)});
$('tr').onclick=e=>{const b=e.target.closest('button');if(b)set({t:+b.dataset.i})};$('lang').onclick=()=>{set({ml:!s.ml});try{localStorage.setItem('hk-lang',s.ml?'ml':'en')}catch(e){}};
const menu=o=>{$('nav').classList.toggle('o',o);$('mb').setAttribute('aria-expanded',o)};$('mb').onclick=()=>menu(!$('nav').classList.contains('o'));$('menu').onclick=()=>menu(false);addEventListener('keydown',e=>{if(e.key==='Escape'&&$('nav').classList.contains('o')){menu(false);$('mb').focus()}});
let pk=null;$('go').addEventListener('click',()=>{pk={t:s.t,n:s.n,d:s.d,p:s.p,text:$('dist').value.trim()}});
window.HKHome={person,PEOPLE,logo,T,D,TICK,ml:()=>s.ml,setMl:v=>{set({ml:v});try{localStorage.setItem('hk-lang',v?'ml':'en')}catch(e){}},pick:v=>{if(v===null)pk=null;return pk},user:p=>{const a=document.querySelector('#menu a[href="#login"]');if(p&&a){a.href='#'+p;const l=L.find(x=>x[0]===a);l[1]='My page';l[2]='എന്റെ പേജ്';draw()}}};
let tm;window.HKArea.bind($('dist'),{pick:p=>set(p?{p,d:p.d}:{p:null}),say:t=>{const o=$('to');o.textContent=t;clearTimeout(tm);tm=setTimeout(()=>o.textContent='',4500)}});
draw();
// ---- the video's colour field, bent to run from night to page ----
const ST=[[0,'fff8f3'],[.3,'fff2e8'],[.48,'ffdcc2'],[.62,'ffb98c'],[.73,'ff9a66'],[.82,'ffb98f'],[.91,'ffe6d5'],[1,'fff8f3']].map(([p,c])=>[p,[0,2,4].map(i=>parseInt(c.slice(i,i+2),16))]);
const LUT=new Float32Array(513*3);for(let i=0;i<=512;i++){const x=i/512;let j=0;while(j<ST.length-2&&x>ST[j+1][0])j++;const[a,b]=[ST[j],ST[j+1]],u=(x-a[0])/(b[0]-a[0]);for(let c=0;c<3;c++)LUT[i*3+c]=a[1][c]+(b[1][c]-a[1][c])*u}
const W=128,H=160,F=[[$('c1'),.56,1],[$('c2'),.46,-1],[$('c3'),.5,2]].map(([c,e,d])=>{c.width=W;c.height=H;const x=c.getContext('2d');return{c,e,d,x,im:x.createImageData(W,H),on:true}});
const N=new Float32Array(W*H).map(()=>Math.random()),A=new Float32Array(W);
function paint(f,t){const o=f.im.data;for(let x=0;x<W;x++){const u=(x/W-.5)*1.8;A[x]=.055*Math.sin(u*3.1+t)+.035*Math.sin(u*5.3-t*1.35+1.7)+.018*Math.sin(u*8.7+t*.8)+.05*u}
 for(let y=0,i=0,n=0;y<H;y++){const st=f.d===2,v=f.d>0?y/(H-1):1-y/(H-1),edge=Math.min(1,(1-v)*7);for(let x=0;x<W;x++,i+=4,n++){let q=st?(v*.74+x/W*.66-.6+A[x]*1.5)*.95:(v-f.e+A[x]*edge)/(1-f.e);if(st&&q>.8)q=.8;q=q<0?0:q>1?1:q;const k=(q*512|0)*3,g=N[n];o[i]=LUT[k]+g;o[i+1]=LUT[k+1]+g;o[i+2]=LUT[k+2]+g;o[i+3]=255}}f.x.putImageData(f.im,0,0)}
F.forEach(f=>paint(f,1));const still=matchMedia('(prefers-reduced-motion:reduce)');setInterval(()=>{if(auto&&!still.matches&&F[2].on&&!document.hidden&&!$('stage').matches(':hover,:focus-within'))go((cur+1)%3)},4600);const seen=new IntersectionObserver(es=>es.forEach(e=>{F.find(f=>f.c===e.target).on=e.isIntersecting}));F.forEach(f=>seen.observe(f.c));
let last=0;const loop=t=>{if(t-last>30&&!still.matches){last=t;F.forEach(f=>f.on&&paint(f,1+t/1400))}requestAnimationFrame(loop)};requestAnimationFrame(loop);
}