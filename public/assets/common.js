// FR0M CREATE 共通スクリプト：ヘッダー・フッター・カーソル・表示アニメ・ペンギン・動画プレイヤー
(()=>{
const page=document.body.dataset.page||'';

// ===== ヘッダー =====
const NAV=[['index.html#service','Service'],['works.html','Works'],['event.html','Event'],['about.html','About'],['contact.html','Contact ↗']];
document.body.insertAdjacentHTML('afterbegin',`
<div class="cur" id="cur"></div>
<header>
  <div class="wrap hd">
    <a href="index.html" class="logo">FR0M CREATE</a>
    <nav>${NAV.map(([h,t])=>`<a href="${h}"${page&&h.startsWith(page)?' aria-current="page"':''}><span data-t="${t}">${t}</span></a>`).join('')}</nav>
  </div>
</header>`);

// ===== フッター（お問い合わせ導線） =====
const ft=document.getElementById('site-footer');
if(ft){
  ft.outerHTML=`
<section id="contact" class="contact">
  <div class="wrap">
    ${page==='contact'?'':`<a href="contact.html" class="big hov" id="big">Let's<br>Create.</a>
    <div class="row">
      <p>映像も、SNSも、イベントも、営業も<br>お気軽にご相談ください。</p>
      <a class="cta hov" href="contact.html">お問い合わせ <i>→</i></a>
    </div>`}
    <div class="foot">
      <span>© 2026 FR0M CREATE Inc.</span>
      <nav>
        <a href="video.html">映像制作</a><a href="sns.html">SNS運用</a><a href="event.html">イベント</a><a href="sales.html">営業代行</a>
        <a href="works.html">実績</a><a href="flow-price.html">流れ・料金</a><a href="faq.html">FAQ</a><a href="about.html">会社情報</a>
        <a href="privacy.html">プライバシーポリシー</a><a href="legal.html">特定商取引法に基づく表記</a>
      </nav>
    </div>
  </div>
</section>`;
}

// ===== 動画プレイヤー =====
document.body.insertAdjacentHTML('beforeend',`<div class="modal" id="modal" aria-hidden="true"><button class="mclose hov" id="mclose" aria-label="閉じる">×</button><div class="mbox" id="mbox"></div></div>`);
const modal=document.getElementById('modal'),mbox=document.getElementById('mbox');
window.openVideo=(id,vertical)=>{
  if(location.protocol==='file:'){window.open('https://www.youtube.com/watch?v='+id,'_blank');return} // 手元で確認するときはYouTubeで開く
  mbox.classList.toggle('vert',!!vertical);
  mbox.innerHTML=`<iframe src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0" allow="autoplay; encrypted-media; fullscreen" allowfullscreen></iframe>`;
  modal.classList.add('on');
};
const closeV=()=>{modal.classList.remove('on');mbox.innerHTML=''};
document.getElementById('mclose').onclick=closeV;
modal.addEventListener('click',e=>{if(e.target===modal)closeV()});
addEventListener('keydown',e=>{if(e.key==='Escape')closeV()});
document.addEventListener('click',e=>{
  const c=e.target.closest('[data-yt]');if(c&&c.dataset.yt){openVideo(c.dataset.yt,c.dataset.v==='1');return}
  const v=e.target.closest('[data-vm]');if(!v)return;
  if(location.protocol==='file:'){window.open('https://vimeo.com/'+v.dataset.vm,'_blank');return}
  mbox.classList.remove('vert');mbox.innerHTML=`<iframe src="https://player.vimeo.com/video/${v.dataset.vm}?autoplay=1" allow="autoplay; fullscreen" allowfullscreen></iframe>`;modal.classList.add('on');
});

// YouTubeのサムネイルが無い（120×90の仮画像）ときは、次の画質に切り替える
window.ytThumbCheck=(img,err)=>{
  if(!err&&img.naturalWidth>120)return;
  const fb=(img.dataset.fb||'').split(',').filter(Boolean);if(!fb.length)return;
  img.dataset.fb=fb.slice(1).join(',');img.src=`https://i.ytimg.com/vi/${img.dataset.ytThumb}/${fb[0]}.jpg`;
};
// 作品カードを作る（WORKS配列 → カード）
window.workCard=(w,i)=>{
  const no=String(i+1).padStart(2,'0');
  let media;
  // 高画質のサムネイルを使う（縦型は縦長の画像、横型は1280×720）。無い動画は自動で低い画質に切り替え
  if(w.yt) media=`<img src="https://i.ytimg.com/vi/${w.yt}/${w.v?'oardefault':'maxresdefault'}.jpg" data-yt-thumb="${w.yt}" data-fb="${w.v?'maxresdefault,':''}hq720,sddefault,hqdefault" alt="" loading="lazy" onload="ytThumbCheck(this)" onerror="ytThumbCheck(this,1)"><span class="play"></span>`;
  else if(w.vm) media=`<img src="${w.img}" alt="" loading="lazy"><span class="play"></span>`;
  else if(w.big) media=`<strong class="bignum">${w.big}<small>${/万/.test(w.big)?'フォロワー':'運用'}</small></strong>`;
  else media=`<em>COMING SOON</em>`;
  const tag=w.url?'a':'div';
  return `<${tag} class="card hov" ${w.url?`href="${w.url}" target="_blank" rel="noopener"`:''} ${w.yt?`data-yt="${w.yt}" data-v="${w.v?1:0}"`:''}${w.vm?`data-vm="${w.vm}"`:''} data-c="${w.f||''}"><div class="th" style="--g:${w.g||'#222'}">${media}<b>${no}</b></div><div class="meta"><h3>${w.title}</h3><span class="cat">${w.cat||''}</span></div></${tag}>`;
};

// ===== カーソル =====
const cur=document.getElementById('cur');
addEventListener('mousemove',e=>{cur.style.left=e.clientX+'px';cur.style.top=e.clientY+'px'});
document.addEventListener('mouseover',e=>cur.classList.toggle('big',!!e.target.closest('.hov,a,button,summary,input,select,textarea')));

// ===== 表示アニメ・数字のカウント =====
const io=new IntersectionObserver(es=>es.forEach(e=>{
  if(!e.isIntersecting)return;
  e.target.classList.add('in');
  e.target.querySelectorAll('.count').forEach(c=>{const to=+c.dataset.to,t0=performance.now();const st=t=>{const p=Math.min((t-t0)/1600,1);c.textContent=Math.round(to*(1-Math.pow(1-p,3))).toLocaleString();if(p<1)requestAnimationFrame(st)};requestAnimationFrame(st)});
  io.unobserve(e.target);
}),{threshold:.12});
window.observeReveal=root=>(root||document).querySelectorAll('.rv:not(.in)').forEach(el=>io.observe(el));
observeReveal();

// お問い合わせの大きな文字：マウスに合わせてグラデーション
const big=document.getElementById('big');
if(big)big.addEventListener('mousemove',e=>{const r=big.getBoundingClientRect();big.style.setProperty('--mx',(e.clientX-r.left)+'px');big.style.setProperty('--my',(e.clientY-r.top)+'px')});

// ===== ペンギン =====
const base=document.querySelector('script[src$="common.js"]').getAttribute('src').replace('assets/common.js','');
document.body.insertAdjacentHTML('beforeend',`<div class="peng" id="peng" aria-hidden="true"><div class="bub" id="bub"></div><div class="pbody" id="pbody"><img src="${base}images/penguin.png" alt="" class="hov" id="pimg"></div><div class="pshadow"></div></div>`);
const el=document.getElementById('peng'),body=document.getElementById('pbody'),img=document.getElementById('pimg'),bub=document.getElementById('bub');
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const W=()=>el.offsetWidth||110;
const bounds=()=>({x0:16,x1:innerWidth-W()-16,y0:110,y1:innerHeight-W()*1.15-16});
const rnd=(a,b)=>a+Math.random()*(b-a);
const lines=['理想を、現実に！','なにつくる？','映像もSNSもまかせて','CANVAS、来てね','ぺん。','相談まってるよ！','イベントやろう！'];
const mouse={x:innerWidth/2,y:innerHeight/2};
addEventListener('mousemove',e=>{mouse.x=e.clientX;mouse.y=e.clientY});
const P={x:0,y:-160,vy:0,tx:0,ty:0,dir:-1,mode:'wait',until:0,speed:90};
const setMode=m=>{P.mode=m;el.className='peng '+(['walk','slide','fall','idle'].includes(m)?m:'')};
let bubT;
const say=(t,ms=2200)=>{bub.textContent=t;bub.classList.add('on');clearTimeout(bubT);bubT=setTimeout(()=>bub.classList.remove('on'),ms)};
const trick=(name,ms)=>{setMode('trick');el.className='peng '+name;P.until=performance.now()+ms};
const goTo=(x,y,mode='walk')=>{const b=bounds();P.tx=Math.min(Math.max(x,b.x0),b.x1);P.ty=Math.min(Math.max(y,b.y0),b.y1);P.speed=mode==='slide'?340:rnd(70,110);setMode(mode)};
function next(){
  const b=bounds(),r=Math.random();
  if(r<.45)goTo(rnd(b.x0,b.x1),rnd(b.y0,b.y1));
  else if(r<.6)goTo(mouse.x-W()/2,mouse.y-W()/2);             // 寄ってくる
  else if(r<.75)goTo(P.x<innerWidth/2?b.x1:b.x0,P.y,'slide');   // おなかで滑る
  else if(r<.85)trick('hop',650);
  else if(r<.93)trick('spin',1000);
  else{say(lines[Math.floor(Math.random()*lines.length)]);setMode('idle');P.until=performance.now()+2400}
}
if(reduce){const b=bounds();el.style.transform=`translate(${b.x1}px,${b.y1}px)`;return}
const firstVisit=!sessionStorage.getItem('peng');sessionStorage.setItem('peng','1');
setTimeout(()=>{const b=bounds();P.x=b.x0+(b.x1-b.x0)*.75;P.y=-160;setMode('fall');P.ty=b.y0+(b.y1-b.y0)*.7},document.querySelector('.loader')?2600:500);
let last=performance.now();
function loop(t){
  const dt=Math.min((t-last)/1000,.05);last=t;
  if(P.mode==='fall'){
    P.vy+=2200*dt;P.y+=P.vy*dt;
    if(P.y>=P.ty){P.y=P.ty;P.vy=0;trick('hop',650);if(firstVisit)setTimeout(()=>say('こんにちは！'),300)}
  }else if(P.mode==='walk'||P.mode==='slide'){
    const dx=P.tx-P.x,dy=P.ty-P.y,d=Math.hypot(dx,dy);
    if(Math.abs(dx)>2)P.dir=dx>0?1:-1;
    if(d<4){setMode('idle');P.until=t+rnd(1200,3500)}
    else{const s=Math.min(P.speed*dt,d);P.x+=dx/d*s;P.y+=dy/d*s}
  }else if((P.mode==='idle'||P.mode==='trick')&&t>P.until)next();
  const b=bounds();P.x=Math.min(Math.max(P.x,b.x0),Math.max(b.x1,b.x0));
  if(P.mode!=='fall'&&P.mode!=='wait')P.y=Math.min(Math.max(P.y,b.y0),Math.max(b.y1,b.y0));
  el.style.transform=`translate(${P.x}px,${P.y}px)`;
  body.style.transform=`scaleX(${P.dir})`;
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
img.addEventListener('click',()=>{if(P.mode==='fall')return;trick('spin',1000);say(lines[Math.floor(Math.random()*lines.length)])});
let ly=scrollY,lastHop=0;
addEventListener('scroll',()=>{const v=Math.abs(scrollY-ly);ly=scrollY;const n=performance.now();if(v>120&&n-lastHop>1500&&P.mode!=='fall'){lastHop=n;trick('hop',650)}},{passive:true});
const cta=document.querySelector('#contact .cta');
if(cta)new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting&&P.mode!=='fall'){const c=cta.getBoundingClientRect();goTo(c.left-W()-20,c.top-W()*.3);setTimeout(()=>say('相談まってるよ！',3000),600)}}),{threshold:.4}).observe(document.getElementById('contact'));
})();
