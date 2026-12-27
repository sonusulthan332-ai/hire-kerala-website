// Talks to Supabase. Same methods as demo.js, so the pages don't know the difference.
{
const {url,key,google:gid}=window.HK_CONFIG||{},DESK=!!window.HK_DESK,K=DESK?'hk-desk':'hk-login',box=DESK?sessionStorage:localStorage;let s=null; // the office login is forgotten when its tab closes
const put=v=>{s=v&&{at:v.access_token,rt:v.refresh_token,ex:Date.now()+(v.expires_in-60)*1000,id:v.user?.id||s?.id,g:v.user?!!v.user.app_metadata?.google:s?.g,n:v.user?.user_metadata?.full_name||s?.n||''};try{s?box.setItem(K,JSON.stringify(s)):box.removeItem(K)}catch(e){}};
const err=(c,m)=>{const e=new Error(m||'try_again');e.status=c;return e};
async function http(path,o={},auth=true){let r;const h={apikey:key,...o.headers};if(!(o.body instanceof Blob))h['Content-Type']='application/json';if(auth){await fresh();if(s)h.Authorization='Bearer '+s.at}
 const go=()=>fetch(url+path,{...o,headers:h,signal:AbortSignal.timeout(o.body instanceof Blob?90000:20000)}),safe=/my_data|find_workers|search_people/.test(path);
 try{r=await go();if(safe&&r.status>=500)throw 0}catch(e){if(!safe)throw err(0,'offline');await new Promise(k=>setTimeout(k,800+Math.random()*1200));try{r=await go()}catch(e){throw err(0,'offline')}} // reading is tried twice; saving never is, so nothing is done double
 const t=await r.text();let b=null;try{b=t?JSON.parse(t):null}catch(e){}if(r.ok)return b;
 if(auth&&r.status===401){put(null);throw err(401,'login')}
 const m=b?.message||b?.msg||'';throw err(r.status,/violates check|invalid input|out of range|violates not-null/.test(m)?'check_form':m)}
let going=null;function fresh(){if(!s||Date.now()<s.ex)return;return going??=http('/auth/v1/token?grant_type=refresh_token',{method:'POST',body:JSON.stringify({refresh_token:s.rt})},false).then(put,e=>{if(e.status>=400&&e.status<500)put(null);else throw e}).finally(()=>going=null)}
window.HKLive={demo:false,
 start(){try{s=JSON.parse(box.getItem(K))}catch(e){}return!!s},
 call:(fn,a={})=>http('/rest/v1/rpc/'+fn,{method:'POST',body:JSON.stringify(a)}),
 async signup(a){await http('/functions/v1/account',{method:'POST',body:JSON.stringify({action:'signup',...a})},false);await this.login(a)},
 async login(a){try{put(await http('/auth/v1/token?grant_type=password',{method:'POST',body:JSON.stringify({email:a.email||a.phone+'@phone.hirekerala.in',password:a.password})},false))}catch(e){throw e.status===400?err(400,DESK?'wrong_email':'wrong_login'):e}},
 // Google sign-in with no secret key anywhere. The random number below never leaves this tab, so a copied link or token is useless.
 async google(){if(!gid)throw err(0,'google_soon');const rnd=()=>[...crypto.getRandomValues(new Uint8Array(24))].map(x=>x.toString(16).padStart(2,'0')).join(''),n=rnd(),st=rnd(),h=[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(n)))].map(x=>x.toString(16).padStart(2,'0')).join('');sessionStorage.setItem('hk-g',st+'.'+n);
  location.href='https://accounts.google.com/o/oauth2/v2/auth?'+new URLSearchParams({client_id:gid,redirect_uri:location.origin+location.pathname,response_type:'id_token',scope:'openid email profile',nonce:h,state:st,prompt:'select_account'})},
 async back(){const h=location.hash;if(!/[#&](id_token|error)=/.test(h))return false;const q=new URLSearchParams(h.slice(1)),[st,n]=(sessionStorage.getItem('hk-g')||'').split('.');history.replaceState(null,'',location.pathname+'#login');sessionStorage.removeItem('hk-g');const t=q.get('id_token');if(!t||!n||q.get('state')!==st)throw err(0,'google_no');
  try{put(await http('/functions/v1/account',{method:'POST',body:JSON.stringify({action:'google',token:t,nonce:n})},false))}catch(e){throw['blocked','too_many','offline'].includes(e.message)?e:err(e.status,'google_no')}return true},
 setup:a=>http('/functions/v1/account',{method:'POST',body:JSON.stringify({action:'claim',...a})},false),
 name:()=>s?.n||'',viaGoogle:()=>!!s?.g,
 finish:a=>http('/functions/v1/account',{method:'POST',body:JSON.stringify({action:'finish',...a})}),
 async remove(){await http('/functions/v1/account',{method:'POST',body:JSON.stringify({action:'delete'})});put(null)},
 async password(a){await this.login({phone:a.phone,password:a.old});await http('/auth/v1/user',{method:'PUT',body:JSON.stringify({password:a.password})});try{await http('/auth/v1/logout?scope=others',{method:'POST'})}catch(e){}},
 async logout(){try{await http('/auth/v1/logout',{method:'POST'})}catch(e){}put(null)},
 async upload(f){const p=s.id+'/'+Date.now()+'-'+f.name.replace(/[^\w.-]/g,'_').slice(-60);await http('/storage/v1/object/certificates/'+p,{method:'POST',headers:{'Content-Type':f.type},body:f});return p},
 async fileUrl(p){const r=await http('/storage/v1/object/sign/certificates/'+p.split('/').map(encodeURIComponent).join('/'),{method:'POST',body:'{"expiresIn":300}'});return url+'/storage/v1'+r.signedURL},
 async mfa(){const f=(await http('/auth/v1/user')).factors||[],ok=f.find(x=>x.status==='verified'&&x.factor_type==='totp');if(ok)return{id:ok.id};for(const x of f)await http('/auth/v1/factors/'+x.id,{method:'DELETE'});const n=await http('/auth/v1/factors',{method:'POST',body:JSON.stringify({factor_type:'totp',friendly_name:'Hire Kerala office'})});return{id:n.id,secret:n.totp.secret,qr:n.totp.qr_code}},
 async code(id,code){const c=await http(`/auth/v1/factors/${id}/challenge`,{method:'POST',body:'{}'});try{put(await http(`/auth/v1/factors/${id}/verify`,{method:'POST',body:JSON.stringify({challenge_id:c.id,code})}))}catch(e){throw e.message==='offline'||e.message==='login'?e:err(e.status,'wrong_code')}},
 reset:a=>http('/functions/v1/account',{method:'POST',body:JSON.stringify({action:'reset',...a})})};
}
