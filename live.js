// Talks to Supabase. Same methods as demo.js, so the pages don't know the difference.
{
const {url,key}=window.HK_CONFIG||{},K='hk-login';let s=null;
const put=v=>{s=v&&{at:v.access_token,rt:v.refresh_token,ex:Date.now()+(v.expires_in-60)*1000,id:v.user?.id||s?.id};try{s?localStorage.setItem(K,JSON.stringify(s)):localStorage.removeItem(K)}catch(e){}};
const err=(c,m)=>{const e=new Error(m||'try_again');e.status=c;return e};
async function http(path,o={},auth=true){let r;const h={apikey:key,...o.headers};if(!(o.body instanceof Blob))h['Content-Type']='application/json';if(auth){await fresh();if(s)h.Authorization='Bearer '+s.at}
 try{r=await fetch(url+path,{...o,headers:h})}catch(e){throw err(0,'offline')}
 const t=await r.text();let b=null;try{b=t?JSON.parse(t):null}catch(e){}if(r.ok)return b;
 if(auth&&r.status===401){put(null);throw err(401,'login')}
 const m=b?.message||b?.msg||'';throw err(r.status,/violates check|invalid input|out of range|violates not-null/.test(m)?'check_form':m)}
let going=null;function fresh(){if(!s||Date.now()<s.ex)return;return going??=http('/auth/v1/token?grant_type=refresh_token',{method:'POST',body:JSON.stringify({refresh_token:s.rt})},false).then(put,e=>{if(e.status>=400&&e.status<500)put(null);else throw e}).finally(()=>going=null)}
window.HKLive={demo:false,
 start(){try{s=JSON.parse(localStorage.getItem(K))}catch(e){}return!!s},
 call:(fn,a={})=>http('/rest/v1/rpc/'+fn,{method:'POST',body:JSON.stringify(a)}),
 async signup(a){await http('/functions/v1/account',{method:'POST',body:JSON.stringify({action:'signup',...a})},false);await this.login(a)},
 async login(a){try{put(await http('/auth/v1/token?grant_type=password',{method:'POST',body:JSON.stringify({email:a.phone+'@phone.hirekerala.in',password:a.password})},false))}catch(e){throw e.status===400?err(400,'wrong_login'):e}},
 async logout(){try{await http('/auth/v1/logout',{method:'POST'})}catch(e){}put(null)},
 async upload(f){const p=s.id+'/'+Date.now()+'-'+f.name.replace(/[^\w.-]/g,'_').slice(-60);await http('/storage/v1/object/certificates/'+p,{method:'POST',headers:{'Content-Type':f.type},body:f});return p},
 async fileUrl(p){const r=await http('/storage/v1/object/sign/certificates/'+p.split('/').map(encodeURIComponent).join('/'),{method:'POST',body:'{"expiresIn":300}'});return url+'/storage/v1'+r.signedURL},
 reset:a=>http('/functions/v1/account',{method:'POST',body:JSON.stringify({action:'reset',...a})})};
}
