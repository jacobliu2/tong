const C='saetbyeol-1',B=new URL('./',self.location).href;
let K=null;const mem=new Map();
const db=()=>new Promise((r,j)=>{const q=indexedDB.open('saetbyeol',1);q.onupgradeneeded=()=>q.result.createObjectStore('k');q.onsuccess=()=>r(q.result);q.onerror=()=>j(q.error)});
async function key(){if(K)return K;const d=await db();K=await new Promise((r,j)=>{const q=d.transaction('k').objectStore('k').get('k');q.onsuccess=()=>r(q.result||null);q.onerror=()=>j(q.error)});d.close();return K}
async function drop(){K=null;mem.clear();const d=await db();await new Promise(r=>{const t=d.transaction('k','readwrite');t.objectStore('k').delete('k');t.oncomplete=r});d.close()}
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(['./','manifest.webmanifest','icon-192.png','icon-512.png'])).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
async function fresh(path,ms){const c=await caches.open(C);const a=new AbortController(),t=setTimeout(()=>a.abort(),ms);
 try{const r=await fetch(B+path,{cache:'no-store',signal:a.signal});if(!r.ok)throw 0;await c.put(B+path,r.clone());return r}catch(e){const r=await c.match(B+path);if(r)return r;throw e}finally{clearTimeout(t)}}
async function enc(n){const c=await caches.open(C),u=B+'d/'+n+'.bin';let r=await c.match(u);if(r)return r;r=await fetch(u);if(r.ok)await c.put(u,r.clone()).catch(()=>{});return r}
async function plain(n){if(mem.has(n))return mem.get(n);const k=await key();if(!k)throw 'lock';const r=await enc(n);if(!r.ok)throw r.status;const b=await r.arrayBuffer();
 const p=await crypto.subtle.decrypt({name:'AES-GCM',iv:b.slice(0,12)},k.key,b.slice(12));mem.set(n,p);if(mem.size>12)mem.delete(mem.keys().next().value);return p}
async function prune(v){const c=await caches.open(C);for(const q of await c.keys()){const m=q.url.startsWith(B+'d/')&&q.url.slice(B.length+2,-4);if(m&&!(m in v.files))await c.delete(q)}}
async function nav(e){const k=await key();if(k){const v=await(await fresh('v.json',4000)).json();
  if(v.kid===k.kid){const p=await plain(v.book);e.waitUntil(prune(v));return new Response(p,{headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'}})}
  await drop()}
 return fresh('',6000)}
const T={jpg:'image/jpeg',webp:'image/webp',png:'image/png',mp3:'audio/mpeg'};
async function media(req,f){const[n,x]=f.split('.');const p=await plain(n),h={'Content-Type':T[x],'Accept-Ranges':'bytes'},g=/bytes=(\d+)-(\d*)/.exec(req.headers.get('range')||'');
 if(!g)return new Response(p,{headers:h});const s=+g[1],l=p.byteLength,z=g[2]?Math.min(+g[2],l-1):l-1;if(s>=l)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+l}});
 h['Content-Range']='bytes '+s+'-'+z+'/'+l;h['Content-Length']=String(z-s+1);return new Response(p.slice(s,z+1),{status:206,headers:h})}
self.addEventListener('fetch',e=>{const q=e.request,u=q.url.split('#')[0].split('?')[0];if(q.method!=='GET')return;
 if(/^https:\/\/fonts\.(googleapis|gstatic)\.com\//.test(q.url)){e.respondWith(caches.open(C).then(async c=>{const r=await c.match(q.url);if(r)return r;const n=await fetch(q);c.put(q.url,n.clone()).catch(()=>{});return n}));return}
 if(!u.startsWith(B))return;const p=u.slice(B.length);
 if(q.mode==='navigate'&&(p===''||p==='index.html')){e.respondWith(nav(e).catch(()=>fresh('',6000)));return}
 if(p.startsWith('m/')){e.respondWith(media(q,p.slice(2)).catch(()=>new Response('',{status:503})));return}
 if(p.startsWith('d/')){e.respondWith(enc(p.slice(2,-4)));return}
 if(p==='v.json'){e.respondWith(fresh('v.json',4000));return}
 if(p==='manifest.webmanifest'||p.startsWith('icon-'))e.respondWith(caches.match(u).then(r=>r||fetch(q)));
});
self.addEventListener('message',e=>{if(e.data==='key'){K=null;mem.clear();e.ports[0]&&e.ports[0].postMessage(1)}});
