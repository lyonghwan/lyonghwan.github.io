const SHELL='voca-shell-787be63cd64d',AUDIO={"tts300": "voca-audio-c7c841d07d8f", "tts900": "voca-audio-5254752479cb", "tts1500": "voca-audio-9b974a187156", "tts": "voca-audio-c716800577ae", "tts2": "voca-audio-aee695222a98", "tts3900": "voca-audio-7f2a2d3030f4", "tts4800": "voca-audio-71e239764259"},FONT='voca-font';
const FILES=['./','app.enc','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png','icons/apple-touch-icon.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(SHELL).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('voca-')&&![SHELL,FONT,...Object.values(AUDIO)].includes(n)).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
async function first(name,req,key){const c=await caches.open(name),hit=await c.match(key||req);if(hit)return hit;
  const r=await fetch(req);if(r.ok||r.type==='opaque')await c.put(key||req,r.clone()).catch(()=>{});return r}
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))return e.respondWith(first(FONT,q));
  if(u.origin!==location.origin)return;
  if(q.mode==='navigate')return e.respondWith(first(SHELL,q,'./'));
  const d=u.pathname.split('/').at(-2);e.respondWith(first(AUDIO[d]||SHELL,q,u.pathname))});
