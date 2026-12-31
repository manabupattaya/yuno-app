/* ゆのちゃんアプリ：オフライン用。版番号は index.html から ?v= で届くので、ここは編集不要 */
const PREFIX='yuno-app-',CACHE=PREFIX+(new URL(location).searchParams.get('v')||'0');
const FILES=['./','ouchi.html','tokei.html','moji.html','sodate.html','manifest.webmanifest','font-700.woff2','font-900.woff2','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith(PREFIX)&&n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  const saved=()=>caches.open(CACHE).then(c=>c.match(e.request,{ignoreSearch:true}).then(r=>r||(e.request.mode==='navigate'&&!/(ouchi|tokei|moji|sodate)\.html/.test(e.request.url)?c.match('./'):undefined)));
  // 画面は新しい版を優先し、つながらない・遅いときは保存済みを使う
  if(e.request.mode==='navigate'){
    const net=fetch(e.request,{cache:'no-cache'}).then(r=>{if(!r.ok)throw 0;return r});
    const slow=new Promise(r=>setTimeout(r,3000)).then(saved).then(r=>r||net);
    e.respondWith(Promise.race([net,slow]).catch(()=>saved().then(r=>r||Response.error())));
  }else e.respondWith(saved().then(r=>r||fetch(e.request)));
});
