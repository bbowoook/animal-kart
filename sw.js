// 빌드할 때 C의 버전이 내용에 맞춰 바뀐다. 게임 전체를 저장해 두고 인터넷 없이 연다.
// 새 버전은 뒤에서 받아 두고, 게임을 다음에 열 때 나온다.
const C='animalkart-930e376fc2b3',F=['./','manifest.webmanifest','icon-192.png','icon-512.png','icon-mask.png','icon-180.png'];
addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('animalkart-')&&n!==C).map(n=>caches.delete(n)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
 e.respondWith(caches.open(C).then(c=>c.match(e.request.mode==='navigate'?'./':e.request)).then(r=>r||fetch(e.request)))});
