/* Đồng bộ tiến độ học qua Google (Firebase Auth + Firestore).
   Chỉ chạy khi firebase-config.js có cấu hình. Dữ liệu: users/{uid}/kv/{key} = {v: chuỗi JSON, t: thời điểm}. */
(function(){
  const P='a1v.', TS='a1v.__ts', SDK=window.__FB_SDK||'https://www.gstatic.com/firebasejs/10.12.2/';
  const cfg=window.FIREBASE_CONFIG;
  const lang=()=>{try{return JSON.parse(localStorage.getItem(P+'set')||'{}').lang==='en'?'en':'vi'}catch(e){return 'vi'}};
  const tx=(vi,en)=>lang()==='en'?en:vi;
  const getTs=()=>{try{return JSON.parse(localStorage.getItem(TS)||'{}')}catch(e){return {}}};
  const setTs=o=>{try{localStorage.setItem(TS,JSON.stringify(o))}catch(e){}};
  const dirty=new Set();let fb=null,user=null,timer=null,busy=false;
  // gọi từ store.set của trang
  window.__syncMark=function(k){if(k.startsWith('__'))return;const t=getTs();t[k]=Date.now();setTs(t);dirty.add(k);if(user){clearTimeout(timer);timer=setTimeout(push,2500)}};
  if(!cfg||!cfg.apiKey)return;
  // nút trên thanh đầu trang
  const btn=document.createElement('button');btn.id='syncbtn';btn.type='button';btn.className='syncbtn';
  const st=document.createElement('style');st.textContent='.syncbtn{display:inline-flex;align-items:center;gap:6px;max-width:220px;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}.syncbtn img{width:20px;height:20px;border-radius:50%}.syncpop{position:fixed;z-index:9999;right:12px;top:64px;background:var(--paper,#fff);color:var(--ink,#111);border:1px solid var(--line,#ccc);border-radius:14px;padding:14px;box-shadow:0 8px 30px rgba(0,0,0,.2);max-width:300px;font-size:15px}.syncpop button{margin-top:10px}';
  document.head.appendChild(st);
  function place(){const s=document.querySelector('.top .sets');if(s&&!s.contains(btn))s.appendChild(btn)}
  function label(state){
    if(!user){btn.textContent='☁️ '+tx('Đăng nhập Google','Sign in with Google');btn.title=tx('Đăng nhập để lưu tiến độ trên mọi thiết bị','Sign in to save progress on all devices');return}
    btn.innerHTML='';if(user.photoURL){const i=document.createElement('img');i.src=user.photoURL;i.alt='';i.referrerPolicy='no-referrer';btn.appendChild(i)}
    btn.appendChild(document.createTextNode(state==='busy'?'⏳ '+tx('Đang đồng bộ…','Syncing…'):state==='err'?'⚠️ '+tx('Lỗi đồng bộ','Sync error'):'☁️ '+tx('Đã đồng bộ','Synced')));
    btn.title=user.email||''}
  function popup(){const old=document.querySelector('.syncpop');if(old){old.remove();return}
    const d=document.createElement('div');d.className='syncpop';
    const p=document.createElement('p');p.style.margin='0';p.textContent=tx('Đang đăng nhập: ','Signed in: ')+(user.displayName||'')+' ('+(user.email||'')+')';
    const p2=document.createElement('p');p2.style.margin='8px 0 0';p2.style.opacity='.75';p2.textContent=tx('Từ đã học, điểm luyện tập và cài đặt được lưu tự động lên tài khoản này.','Learned words, practice scores and settings are saved to this account automatically.');
    const b1=document.createElement('button');b1.className='btn';b1.textContent='🔄 '+tx('Đồng bộ ngay','Sync now');b1.onclick=()=>{d.remove();pull(true)};
    const b2=document.createElement('button');b2.className='btn';b2.style.marginLeft='6px';b2.textContent=tx('Đăng xuất','Sign out');b2.onclick=async()=>{d.remove();await push();await fb.auth.signOut(fb.a)};
    d.append(p,p2,b1,b2);document.body.appendChild(d);setTimeout(()=>document.addEventListener('click',function h(e){if(!d.contains(e.target)&&e.target!==btn){d.remove();document.removeEventListener('click',h)}}),0)}
  btn.addEventListener('click',async()=>{if(!fb)return;if(user){popup();return}
    const prov=new fb.auth.GoogleAuthProvider();
    try{await fb.auth.signInWithPopup(fb.a,prov)}catch(e){if(e&&(e.code==='auth/popup-blocked'||e.code==='auth/operation-not-supported-in-this-environment'))fb.auth.signInWithRedirect(fb.a,prov);else if(e&&e.code!=='auth/popup-closed-by-user'&&e.code!=='auth/cancelled-popup-request')alert(tx('Không đăng nhập được: ','Sign-in failed: ')+(e.code||e.message))}});
  // gộp dữ liệu đặc biệt
  function merge(k,local,remote){
    try{const a=JSON.parse(local),b=JSON.parse(remote);
      if(k==='gSc'&&a&&b&&typeof a==='object'){const o={...b};for(const x in a)o[x]=Math.max(a[x]??0,b[x]??0);return JSON.stringify(o)}
      if(k==='known'&&Array.isArray(a)&&Array.isArray(b))return JSON.stringify([...new Set([...b,...a])]);
    }catch(e){}return null}
  async function pull(manual){
    if(!user||busy)return;busy=true;label('busy');
    try{
      const {getDocs,collection,doc,setDoc}=fb.fs;const snap=await getDocs(collection(fb.db,'users',user.uid,'kv'));
      const ts=getTs();let changed=false;const remote={};
      snap.forEach(d=>{remote[d.id]=d.data()});
      for(const k in remote){const r=remote[k];if(typeof r.v!=='string')continue;const lv=localStorage.getItem(P+k);
        if(lv===r.v){ts[k]=Math.max(ts[k]||0,r.t||0);continue}
        const m=lv!=null?merge(k,lv,r.v):null;
        if(m!=null){if(m!==lv){localStorage.setItem(P+k,m);changed=true}ts[k]=Date.now();if(m!==r.v)dirty.add(k);continue}
        if(lv==null||(r.t||0)>(ts[k]||0)){localStorage.setItem(P+k,r.v);ts[k]=r.t||Date.now();changed=true}
        else dirty.add(k)}
      for(let i=0;i<localStorage.length;i++){const kk=localStorage.key(i);if(kk&&kk.startsWith(P)&&kk!==TS){const k=kk.slice(P.length);if(!(k in remote))dirty.add(k)}}
      setTs(ts);busy=false;await push();
      if(changed){sessionStorage.setItem('a1v.synced','1');location.reload();return}
      label('ok')}
    catch(e){busy=false;console.warn('sync pull',e);label('err')}}
  async function push(){
    if(!user||!dirty.size||busy)return;busy=true;label('busy');
    const {doc,setDoc}=fb.fs;const ts=getTs();const keys=[...dirty];dirty.clear();
    try{for(const k of keys){const v=localStorage.getItem(P+k);if(v==null)continue;if(v.length>900000)continue;await setDoc(doc(fb.db,'users',user.uid,'kv',k),{v,t:ts[k]||Date.now()})}busy=false;label('ok')}
    catch(e){keys.forEach(k=>dirty.add(k));busy=false;console.warn('sync push',e);label('err')}}
  window.addEventListener('pagehide',()=>{if(user&&dirty.size)push()});
  document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden'&&user&&dirty.size)push();if(document.visibilityState==='visible'&&user)pull(false)});
  // tải Firebase
  Promise.all([import(SDK+'firebase-app.js'),import(SDK+'firebase-auth.js'),import(SDK+'firebase-firestore.js')]).then(([app,auth,fs])=>{
    const a0=app.initializeApp(cfg);fb={auth,fs,a:auth.getAuth(a0),db:fs.getFirestore(a0)};
    if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',place);else place();label();
    auth.getRedirectResult(fb.a).catch(()=>{});
    auth.onAuthStateChanged(fb.a,u=>{user=u;label();if(u)pull(false)});
  }).catch(e=>{console.warn('Firebase không tải được',e)});
})();
