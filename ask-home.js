/* The front page of Ask: credits, the four ways to ask, the two free ones, and what they have asked for.
   AskHome.mount(view, X) draws it; AskHome.unmount() takes every trace of it away before another screen shows.
   It never talks to the database. ask.html hands it the real numbers and does the sending (see renderHub). */
window.AskHome=(function(){
  var PAGE=`      <section class="asks">

        <article class="ask question" data-cost="500" data-cta="Ask">
          <div class="art">
            <div class="pic" data-art="question"><img src="/ask-art/question.webp" alt=""></div>
            <div class="ah-price"><b>500</b><span>credits</span></div>
          </div>
          <div class="about">
            <h2 class="name">A private question</h2>
            <button class="i" type="button" aria-expanded="false" aria-controls="info-question" aria-label="About: A private question"><svg class="q" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><circle cx="10" cy="10" r="8.1"/><path d="M10 9.2v4.6M10 6.3v.01"/></svg><svg class="x" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><path d="M5 5l10 10M15 5L5 15"/></svg></button>
          </div>
          <div class="info" id="info-question"><p>Ask Matt anything you like, and he'll reply as soon as possible.</p><p class="when">Typically responds in 12–24 hours</p></div>
          <div class="base"></div>
        </article>

        <article class="ask feedback" data-cost="1000" data-cta="Send">
          <div class="art">
            <div class="pic" data-art="feedback"><img src="/ask-art/feedback.webp" alt=""></div>
            <div class="ah-price"><b>1,000</b><span>credits</span></div>
          </div>
          <div class="about">
            <h2 class="name">Feedback on a recording</h2>
            <button class="i" type="button" aria-expanded="false" aria-controls="info-feedback" aria-label="About: Feedback on a recording"><svg class="q" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><circle cx="10" cy="10" r="8.1"/><path d="M10 9.2v4.6M10 6.3v.01"/></svg><svg class="x" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><path d="M5 5l10 10M15 5L5 15"/></svg></button>
          </div>
          <div class="info" id="info-feedback"><p>Send a video of your playing, with or without the sheet music. Matt marks up the score and gives you timestamped pointers.</p><p class="when">Typically responds in 24–48 hours</p></div>
          <div class="base"></div>
        </article>

        <article class="ask plan" data-cost="3000" data-cta="Get a plan">
          <div class="art">
            <div class="pic" data-art="plan"><img src="/ask-art/plan.webp" alt=""></div>
            <div class="ah-price"><b>3,000</b><span>credits</span></div>
          </div>
          <div class="about">
            <h2 class="name">A direction plan</h2>
            <button class="i" type="button" aria-expanded="false" aria-controls="info-plan" aria-label="About: A direction plan"><svg class="q" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><circle cx="10" cy="10" r="8.1"/><path d="M10 9.2v4.6M10 6.3v.01"/></svg><svg class="x" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><path d="M5 5l10 10M15 5L5 15"/></svg></button>
          </div>
          <div class="info" id="info-plan"><p>Matt looks at all your practice and progress in The Practice Room, plus anything you tell him, and gives you a plan to follow.</p><p class="when">Typically ready in 24–72 hours</p></div>
          <div class="base"></div>
        </article>

        <article class="ask lesson" data-cost="18000" data-cta="Book">
          <div class="art">
            <div class="pic" data-art="lesson"><img src="/ask-art/lesson.webp" alt=""></div>
            <div class="ah-price"><b>18,000</b><span>credits</span></div>
          </div>
          <div class="about">
            <h2 class="name">A 1:1 lesson with Matt</h2>
            <button class="i" type="button" aria-expanded="false" aria-controls="info-lesson" aria-label="About: A 1:1 lesson with Matt"><svg class="q" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><circle cx="10" cy="10" r="8.1"/><path d="M10 9.2v4.6M10 6.3v.01"/></svg><svg class="x" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><path d="M5 5l10 10M15 5L5 15"/></svg></button>
          </div>
          <div class="info" id="info-lesson"><p>A private 30-minute lesson live on Zoom with Matt.</p></div>
          <div class="base"></div>
        </article>

      </section>

      <section class="asks free" aria-label="Free">
        <article class="ask free find" data-cost="0" data-cta="Search">
          <div class="art"><div class="pic" data-art="find" aria-hidden="true"><div class="scene tall" data-k="tall"><img src="/ask-art/search-tall.webp" alt="" style="width:100%;height:100%"><div class="on3d v"></div><div class="on3d q"><span></span><i></i></div></div><div class="scene wide" data-k="wide"><img src="/ask-art/search.webp" alt="" style="width:100%;height:100%"><div class="on3d v"></div><div class="on3d q"><span></span><i></i></div></div><div class="said"></div></div><div class="ah-price"><b>Free</b></div></div>
          <div class="about"><h2 class="name">An answer Matt’s already given</h2><button class="i" type="button" aria-expanded="false" aria-controls="info-find" aria-label="About: An answer Matt’s already given"><svg class="q" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><circle cx="10" cy="10" r="8.1"/><path d="M10 9.2v4.6M10 6.3v.01"/></svg><svg class="x" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><path d="M5 5l10 10M15 5L5 15"/></svg></button></div>
          <div class="info" id="info-find"><p>Ask in your own words, and find the videos, clinics and articles where Matt has already answered it.</p></div>
          <div class="base"></div>
        </article>

        <article class="ask free community" data-cost="0" data-cta="Post">
          <div class="art"><div class="pic" data-art="community" aria-hidden="true"><img class="four" src="/ask-art/community.webp" alt=""><div class="scene wide"><img src="/ask-art/community-wide.webp" alt="" style="width:100%;height:100%"></div></div><div class="ah-price"><b>Free</b></div></div>
          <div class="about"><h2 class="name">A community question</h2><button class="i" type="button" aria-expanded="false" aria-controls="info-community" aria-label="About: A community question"><svg class="q" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><circle cx="10" cy="10" r="8.1"/><path d="M10 9.2v4.6M10 6.3v.01"/></svg><svg class="x" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><path d="M5 5l10 10M15 5L5 15"/></svg></button></div>
          <div class="info" id="info-community"><p>Anyone in the community can answer, including Matt.</p></div>
          <div class="base"></div>
        </article>
      </section>`;

  /* ── search: everyday words and misspellings put right before the search is asked ── */
var STOP=/^(a|an|and|the|i|im|ive|my|me|we|you|your|it|its|is|are|am|was|be|been|do|does|did|dont|cant|wont|how|what|when|where|which|who|why|should|could|would|can|will|to|of|in|on|at|for|with|from|by|as|or|if|so|but|not|no|this|that|these|those|there|then|than|get|got|have|has|had|just|really|very|much|more|some|any|all|up|out|about|after|before|into|use|using|make|help|need|want|know|way|best|good|piano|play|playing|played|plays|pianist|music|musical|piece|pieces|song|songs|keep|keeps|always|sound|sounds|sounding|better|like|think|feel|thing|things|go|going|minutes|ten|time|matt|please|right|properly|press|pressing|stop|stopping|getting|gets)$/;
var SYN={hurts:'pain tension',hurt:'pain tension',sore:'pain tension',ache:'pain tension',aches:'pain tension',blurry:'pedal muddy messy',blurred:'pedal muddy messy',mushy:'pedal muddy messy',muddy:'pedal messy',sightread:'sight reading',stiff:'tension',tight:'tension',nervous:'nerves anxiety',nerves:'anxiety',stagefright:'anxiety',robotic:'expression dynamics phrasing',mechanical:'expression dynamics phrasing',lifeless:'expression dynamics phrasing',peddle:'pedal',petal:'pedal',cords:'chords',bored:'motivation',stuck:'plateau',mistake:'mistake',wrong:'mistake',memorize:'memorise',memory:'memorise',remember:'memorise',pinky:'finger',faster:'fast speed',quick:'fast speed',coordination:'hands'};
function stem(w){ return w.length<4?w:w.replace(/(isation|ization)$/,'is').replace(/(ingly|edly|ings|ing|ied|ies|ers|er|ed|es|s|ly|e)$/,'').replace(/([bdgklmnprt])\1$/,'$1'); }
function toks(s){ return (s.toLowerCase().replace(/[’']/g,'').match(/[a-z]+/g)||[]).map(function(w){ return w.length<6?w:w.replace(/^practis/,'practic').replace(/iz(e|ed|es|er|ing|ation)$/,'is$1').replace(/our(s|ed|ing|ful)?$/,'or$1'); }); } /* British and American spellings are the same word */
/* a misspelt word becomes the nearest word he actually uses */
function gap(a,b,max){ var m=a.length,n=b.length,P=[],i,j; if(Math.abs(m-n)>max) return 9; for(i=0;i<=m;i++){ P[i]=[i]; for(j=1;j<=n;j++) P[i][j]=i?Math.min(P[i-1][j]+1,P[i][j-1]+1,P[i-1][j-1]+(a[i-1]===b[j-1]?0:1),i>1&&j>1&&a[i-1]===b[j-2]&&a[i-2]===b[j-1]?P[i-2][j-2]+1:9):j; } return P[m][n]; }
function bones(w){ return w[0]+w.slice(1).replace(/[aeiouyh]/g,'').replace(/(.)\1+/g,'$1'); }
function near(D,w,least){ var max=w.length<6?1:2, best=null, top=99, B=bones(w); D.words.forEach(function(n,x){ if(n<least||x.length<4||x[0]!==w[0]) return; var d=gap(w,x,max); if(d>max||d===2&&(w.length<8?bones(x)!==B:gap(bones(x),B,1)>1)) return; var s=d*4-Math.log(n)-(bones(x)===B?3:0); if(s<top){ top=s; best=x; } }); return best; }
function mend(D,w,typing){ D.mended=D.mended||{}; var key=w+(typing?'~':''); if(D.mended[key]) return D.mended[key]; var o=[w], k, a, b;
  function known(x,n){ return (D.words.get(x)||0)>=n; }
  if(w.length>3&&!SYN[w]&&!D.df[stem(w)]&&!(typing&&(w.length<5||D.list.some(function(x){ return x.indexOf(w)===0; })))){ var hit=null;
    for(k=4;k<=w.length-4&&!hit;k++){ a=w.slice(0,k); b=w.slice(k); if(known(a,5)&&known(b,5)) hit=[a,b]; }
    if(!hit&&(a=near(D,w,3))) hit=[a];
    for(k=4;k<=w.length-5&&!hit;k++){ a=w.slice(0,k); if(known(a,8)&&(b=near(D,w.slice(k),8))) hit=[a,b]; }
    if(hit) o=hit; }
  return D.mended[key]=o; }
function prep(d){ var D={words:new Map(),list:Object.keys(d),df:{}}; D.list.forEach(function(w){ D.words.set(w,d[w]); D.df[stem(w)]=1; }); return D; }
/* the same word spelt the British and the American way */
function both(w){ var o=[w], add=function(x){ if(x!==w&&o.indexOf(x)<0) o.push(x); }; add(w.replace(/^practis/,'practic')); add(w.replace(/^practic(e|es|ed|ing)$/,'practis$1')); if(w.length>5){ add(w.replace(/iz(e|ed|es|er|ing|ation)$/,'is$1')); add(w.replace(/is(e|ed|es|er|ing|ation)$/,'iz$1')); add(w.replace(/([^o])our(s|ed|ing|ful)?$/,'$1or$2')); } return o; }
/* The search itself wants every word to match and returns whatever mentions them most. So the filler comes out first, and it is asked once for all the words together and once for each on its own (and for other words for the same thing).
   What comes back is then put in order here: a rarer word counts for more, a word in the title most of all, and something that answers only part of the question drops down or out.
   ask(q) runs one search. tall is the set of posts whose video is upright. */
async function hunt(q,whole,D,ask,tall){
  var raw=(q.toLowerCase().replace(/[’']/g,'').match(/[a-z]+/g)||[]), last=raw[raw.length-1], fixed=[], out=[], w=[];
  raw.forEach(function(x){ if(x.length<3||STOP.test(x)) return; var m=D?mend(D,x,!whole&&x===last):[x]; if(m[0]!==x) fixed.push(m.join(' ')); m.forEach(function(y){ if(!STOP.test(y)&&w.indexOf(y)<0) w.push(y); }); });
  out.fixed=fixed; out.q=w.join(' '); if(!w.length) return out;
  function rare(x){ return Math.log(1+149.5/(((D&&D.words.get(x))||0)+.5)); }
  var G=w.slice(0,5).map(function(x){ var same=both(x), other=(SYN[x]||'').split(' ').filter(Boolean).slice(0,3); return {same:same,other:other,v:Math.max.apply(null,same.concat(other).map(rare)),st:same.map(stem),ot:other.map(stem)}; }), all=G.reduce(function(a,g){ return a+g.v; },0);
  var jobs=[], add=function(s,on,k){ if(!jobs.some(function(j){ return j.s===s; })) jobs.push({s:s,on:on,k:k}); }, every=G.map(function(g,i){ return i; });
  add(G.map(function(g){ return g.same[0]; }).join(' '),every,1);
  if(G.length>1) G.forEach(function(g,i){ if(g.same[1]) add(G.map(function(h,j){ return j===i?h.same[1]:h.same[0]; }).join(' '),every,1); });
  G.forEach(function(g,i){ g.same.forEach(function(s){ add(s,[i],1); }); g.other.forEach(function(s){ add(s,[i],.8); }); });
  var got=await Promise.all(jobs.slice(0,10).map(function(j){ return ask(j.s); })), seen={};
  got.forEach(function(rows,n){ var j=jobs[n], top=rows.reduce(function(a,r){ return Math.max(a,r.rank||0); },0)||1; rows.forEach(function(r){ var h=seen[r.corpus_id]; if(!h){ h=hitOf(r,tall); if(!h) return; seen[r.corpus_id]=h; h.b=G.map(function(){ return 0; }); h.best=0; }
    var f=j.k*(.45+.55*Math.sqrt((r.rank||0)/top)); j.on.forEach(function(i){ h.b[i]=Math.max(h.b[i],f); }); var fit=f*j.on.length; if(fit>h.best){ h.best=fit; h.snip=String(r.snippet||''); h.at=r.start_seconds==null||r.start_seconds<20?0:+r.start_seconds; } }); });
  var L=Object.keys(seen).map(function(k){ var h=seen[k], T=toks(h.d.t).map(stem), has=function(s){ return T.indexOf(s)>-1; }, s=0, cov=0;
    G.forEach(function(g,i){ var t=g.st.some(has)?1:g.ot.some(has)?.8:0; if(t||h.b[i]) cov+=g.v; s+=g.v*(h.b[i]+2.4*t); });
    h.cov=cov/all; h.s=s*h.cov*(h.d.away?.4:1)*(/pedal point/i.test(h.d.t)&&!/point/i.test(q)?.35:1); return h; }).sort(function(a,b){ return b.s-a.s; }), good=L.filter(function(h){ return h.cov>.66; });
  if(good.length) L=good; else L=whole?L.filter(function(h){ return h.cov>.34&&h.cov>=L[0].cov*.8; }):[]; /* nothing answers most of it: show what answers part */
  L.filter(function(h){ return h.s>L[0].s*.3; }).forEach(function(h){ out.push(h); });
  return out; }
function hitOf(r,tall){ var d={id:r.corpus_id,t:(r.title||'').replace(/^Live Practice Clinic:?\s*/i,'')||r.title,n:+r.duration_s||0,yt:r.youtube_id||'',mux:r.mux_pid||''}, u=r.url||'', m;
  if(r.source_type==='mmt'){ m=u.match(/monday-music-tips\/([^\/?#]+)/); if(!m) return null; d.k='a'; d.slug=m[1]; d.from='Monday Music Tips'; d.href='/theory/sheets/view.html?mmt='+m[1]; }
  else if(r.source_type==='theory_sheet'){ m=u.match(/[?&](?:sheet|slug)=([^&#]+)/); if(!m) return null; d.k='a'; d.slug=m[1]; d.from='Piano Practice Daily'; d.away=true; d.href='/theory/sheets/view.html?slug='+m[1]; }
  else if(r.source_type==='clinic'&&r.clinic_id&&r.mux_pid){ d.k='c'; d.href='/learn.html?clinic='+r.clinic_id; }
  else if((r.source_type==='video'||r.source_type==='muxvideo')&&(d.yt||d.mux)&&r.app_post_id){ d.k='v'; d.href='/learn.html?post='+r.app_post_id; d.tall=tall.has(r.app_post_id); }
  else return null;
  if(d.yt){ d.pic='https://i.ytimg.com/vi/'+d.yt+(d.tall?'/oardefault.jpg':'/maxresdefault.jpg'); d.pic2='https://i.ytimg.com/vi/'+d.yt+'/mqdefault.jpg'; } else if(d.mux) d.pic='https://image.mux.com/'+d.mux+'/thumbnail.webp?width=960&height=540&fit_mode=smartcrop&time='+(d.k==='c'?25:8);
  return {d:d,i:r.corpus_id,snip:String(r.snippet||''),at:r.start_seconds==null||r.start_seconds<20?0:+r.start_seconds}; }


  /* every visit is its own copy, so nothing still running from the last one can touch this one */
  function make(view,X){
  var dead=false, ends=[], NOW=0, addCredits=null, refund=function(){}, KINDS=['question','feedback','plan','lesson'], calm=matchMedia('(prefers-reduced-motion:reduce)'), layer=document.createElement('div');
  function on(what,type,fn){ what.addEventListener(type,fn); ends.push(function(){ what.removeEventListener(type,fn); }); }
  function watch(o){ ends.push(function(){ o.disconnect(); }); return o; }
  function keep(){ X.seen(NOW); }
  layer.className='ah-layer'; document.body.appendChild(layer); view.innerHTML=PAGE;

  /* The pictures act out what you get. Each piece is the original artwork, clipped to one part and
     laid over a version with that part removed, so when full the picture is exactly the original.
     It loops while on screen: fill in, hold, clear, start again. */
  function front(){
    var W=1448, H=1086, OUT='cubic-bezier(.16,1,.3,1)';
    var calm=matchMedia('(prefers-reduced-motion:reduce)');
    /* box: x0,y0,x1,y1 in artwork pixels. at/for: ms. */
    /* loop: ms per cycle. clear: when it starts to empty. Lengths differ so the cards never march in step. */
    var LOOP={ question:{loop:7700,clear:6600,lead:900}, feedback:{loop:9300,clear:7900,lead:2700}, plan:{loop:10700,clear:9000,lead:4600}, lesson:{loop:9900,clear:8300,lead:6300} };
    var ART={
      question:[
        {box:[262,748,354,852],kind:'type',n:0},{box:[354,748,448,852],kind:'type',n:1},{box:[448,748,545,852],kind:'type',n:2},
        {box:[338,192,1156,331],kind:'write',at:1150,dur:520},
        {box:[338,331,1156,455],kind:'write',at:1550,dur:470},
        {box:[338,455,1156,588],kind:'write',at:1920,dur:420}],
      feedback:[
        {box:[226,778,366,834],kind:'write',at:350,dur:1900,from:246,ease:'linear'},
        {box:[334,772,398,838],kind:'slide',at:350,dur:1900,dx:-120,dy:3,round:1},
        {box:[812,178,1060,552],kind:'pop',at:900,dur:560},
        {box:[788,611,1330,742],kind:'write',at:1080,dur:560},
        {box:[1078,174,1334,552],kind:'pop',at:1750,dur:560},
        {box:[788,742,1330,900],kind:'write',at:1930,dur:560}],
      plan:[],
      /* the call connects: Matt, LIVE, then you join. Whoever is talking pulses gently; the mic picks up Matt. */
      lesson:[
        {box:[248,284,664,680],kind:'pop',at:350,dur:600,org:[452,480],src:'/ask-art/lesson-matt.webp'},
        {box:[190,155,580,425],kind:'pop',at:800,dur:560,org:[347,227],src:'/ask-art/lesson-live.webp'}, /* badge with a see-through shadow */
        {box:[362,295,553,481],kind:'pop',at:350,dur:600,org:[452,480],own:[457,388],k:.06,late:1,round:1,beats:[1900,2300,2700,5900,6300]},
        {box:[238,202,290,253],kind:'pop',at:800,dur:560,org:[347,227],own:[264,227],k:.3,round:1,beats:[1700,2700,3700,4700,5700,6700,7700]},
        {box:[822,284,1222,672],kind:'pop',at:1250,dur:600,org:[1021,478]},
        {box:[929,294,1117,477],kind:'pop',at:1250,dur:600,org:[1021,478],own:[1023,385],k:.06,late:1,round:1,beats:[3700,4100,4500,4900]},
        {box:[236,734,460,960],kind:'beat',round:1,beats:[1900,2300,2700,5900,6300],up:'scale(1.06)'}]
    };
    [[312,548],[568,810],[830,1075],[1095,1332]].forEach(function(x,c){
      [[380,475],[517,612],[657,751],[796,892]].forEach(function(y,row){
        ART.plan.push({box:[x[0],y[0],x[1],y[1]],kind:'write',at:300+c*430+row*90,dur:480});
      });
    });
    function pc(v,t){ return (v/t*100).toFixed(3)+'%'; }
    function clip(b,right,round){ return 'inset('+pc(b[1],H)+' '+pc(W-right,W)+' '+pc(H-b[3],H)+' '+pc(b[0],W)+(round?' round 50%':'')+')'; }

    /* small repeated movements while the picture is being held */
    function beats(f,p,rest,o){
      (p.beats||[]).forEach(function(t){
        var up=Object.assign({},rest,{transform:p.up});
        if(p.own) up.transform='translate('+pc((p.org[0]-p.own[0])*p.k,W)+','+pc((p.org[1]-p.own[1])*p.k,H)+') scale('+(1+p.k)+')'; /* swell about its own centre */
        f.push(o(t,rest,'ease-out'),o(t+160,up,'ease-in-out'),o(t+380,rest));
      });
    }

    function build(pic){
      if(pic.closest('.ask').classList.contains('locked')) return null; /* locked cards stay still */
      var k=pic.dataset.art, parts=ART[k]; if(!parts) return null;
      var base=pic.querySelector('img'), src=base.src, plate=new Image(), runs=[], ready=false;
      plate.onload=function(){
        parts.forEach(function(p){
          var el=new Image(); el.src=p.src||src; el.alt=''; p.el=el;
          el.style.clipPath=clip(p.box,p.box[2],p.round);
          var g=p.org||[(p.box[0]+p.box[2])/2,(p.box[1]+p.box[3])/2];
          el.style.transformOrigin=pc(g[0],W)+' '+pc(g[1],H);
          pic.appendChild(el);
        });
        Promise.all(parts.map(function(p){ return p.el.decode().catch(function(){}); })).then(function(){ return plate.decode().catch(function(){}); }).then(function(){ base.src=plate.src; ready=true; pic.closest('.ask')._sync(); });
      };
      plate.src='/ask-art/'+k+'-plate.webp';
      function start(){
        var L=LOOP[k], T=L.loop, last=Math.max.apply(0,parts.map(function(p){ return p.at||0; }));
        runs=parts.map(function(p){
          var full=clip(p.box,p.box[2],p.round), f, o=function(ms,st,e){ return Object.assign({offset:ms/T,easing:e||'linear'},st); };
          if(p.kind==='type'){
            var up={transform:'translateY(-1.9%)'}, no={transform:'none'}, d=p.n*130; f=[o(0,no)];
            [60,560].forEach(function(t){ f.push(o(t+d,no,'ease-out'),o(t+d+150,up,'ease-in'),o(t+d+320,no)); });
            f.push(o(T,no));
          } else if(p.kind==='beat'){
            var flat={transform:'none'}; f=[o(0,flat)]; beats(f,p,flat,o); f.push(o(T,flat));
          } else if(p.late){
            /* a talking head: only there while its owner is fully on screen, so the two fade as one */
            var off={transform:'none',opacity:0}, on={transform:'none',opacity:1}, up1=p.at+p.dur, dn=L.clear+(last-p.at)*.45;
            f=[o(0,off),o(up1,off),o(up1+1,on)]; beats(f,p,on,o); f.push(o(dn-1,on),o(dn,off),o(T,off));
          } else {
            var a={}, z={};
            if(p.kind==='write'){ a.clipPath=clip(p.box,p.from||p.box[0],p.round); z.clipPath=full; }
            if(p.kind==='pop'){ a={transform:'scale(.72)',opacity:0}; z={transform:'none',opacity:1}; }
            if(p.kind==='slide'){ a.transform='translate('+pc(p.dx,W)+','+pc(p.dy,H)+')'; z.transform='none'; }
            /* clears in reverse order, quicker than it filled */
            var c=L.clear+(p.ease?0:(last-p.at)*.45), q=p.ease?900:380;
            f=[o(0,a),o(p.at,a,p.ease||OUT),o(p.at+p.dur,z)]; beats(f,p,z,o);
            f.push(o(c,z,p.ease?'ease-in-out':'cubic-bezier(.6,0,.8,.3)'),o(c+q,a),o(T,a));
          }
          var an=p.el.animate(f,{duration:T,iterations:Infinity});
          an.currentTime=L.clear-L.lead; /* opens on the finished picture; cards clear one after another */
          return an;
        });
      }
      /* runs only while on screen, with no description open over it */
      return function sync(){
        var go=ready && !calm.matches && pic._seen && !pic.closest('.ask').classList.contains('open');
        if(calm.matches){ runs.forEach(function(a){ a.cancel(); }); runs=[]; return; }
        if(go && !runs.length) start();
        runs.forEach(function(a){ go ? a.play() : a.pause(); });
      };
    }

    /* balance now, and the balance the last time they were here */
    NOW=X.balance; var WAS=Math.min(NOW,X.last==null?NOW:X.last);

    var fmt=function(n){ return n.toLocaleString('en-GB'); };
    function makeReady(c){
      var was=c.classList.contains('locked'); c.classList.remove('saving','gained','locked'); c.classList.add('ready');
      var b=document.createElement('button'); b.type='button'; b.className='base';
      b.setAttribute('aria-label',c.dataset.cta+': '+c.querySelector('.name').textContent+', '+(+c.dataset.cost?fmt(+c.dataset.cost)+' credits':'free'));
      b.innerHTML='<span class="on"><i>'+c.dataset.cta+'</i></span>'; b.querySelector('i').style.fontStyle='normal';
      c.querySelector('.base').replaceWith(b);
      if(was){ c._sync=build(c.querySelector('.pic')); if(c._sync) io.observe(c.querySelector('.pic')); } /* it starts moving once it is theirs */
    }
    function makeSaving(c){
      c.classList.add('saving','locked'); c.style.setProperty('--have',Math.min(100,NOW/c.dataset.cost*100)+'%');
      var l='<i class="left"></i><i class="gain" aria-hidden="true"></i>';
      c.querySelector('.base').innerHTML='<span>'+l+'</span><span class="on" aria-hidden="true">'+l+'</span>';
    }
    [].slice.call(view.querySelectorAll('.ask')).forEach(function(c){
      var cost=+c.dataset.cost; (NOW>=cost && (WAS>=cost || calm.matches)) ? makeReady(c) : makeSaving(c);
    });

    /* Your credits. */
    (function(){
      var today=X.today, el=document.createElement('div'), top=document.createElement('div'); el.className='purse'; top.className='top';
      el.innerHTML='<div class="tile"><b>'+fmt(NOW)+'</b><span>credits</span></div><i class="ah-coin" aria-hidden="true"></i><button class="peek" type="button" aria-haspopup="dialog" aria-label="'+fmt(NOW)+' credits. See what you have earned"></button>';
      top.append(el);
      top.insertAdjacentHTML('beforeend','<div class="added'+(today?'':' none')+'"><span><b>+'+fmt(today)+'</b> today</span></div>');
      top.insertAdjacentHTML('beforeend','<button class="xout" type="button" aria-label="Back to the dashboard"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg></button>');
      view.querySelector('.asks').before(top);
      var btn=el.querySelector('.tile'), num=btn.querySelector('b'), coin=el.querySelector('.ah-coin');
      /* What you've earned: earned so far minus spent = the balance. */
      (function(){
        var week=X.week, names=X.days, sum=week.reduce(function(a,b){ return a+b; },0);
        var spent=X.spent, all=NOW+spent, hours=Math.floor(X.minutes/60), v=document.createElement('div'); v.className='vault'; v.setAttribute('role','dialog'); v.setAttribute('aria-modal','true'); v.setAttribute('aria-label','What you have earned');
        var word=X.minutes||sum?'earned':'to start'; /* the 1,000 everyone begins with is a gift until their first practice */
        /* the total always fits the flat of the coin, inside the rim: a comma is about .42 of a digit */
        function fit(s){ var c=(s.match(/,/g)||[]).length; return Math.min(.3,1.03/(s.length-c+c*.42)).toFixed(3); }
        v.innerHTML='<div class="v-bg"></div><button class="v-x" type="button" aria-label="Close"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg></button><div class="v-in"><div class="v-top"><p class="v-fact"><b>'+fmt(hours||X.minutes)+'</b>'+(hours||!X.minutes?hours===1?'hour':'hours':X.minutes===1?'minute':'minutes')+' <br>practiced</p><div class="v-coin"><i></i><div class="v-num" style="--s:'+fit(fmt(all))+'">'+[['n-cast',0],['',1],['',2],['',3],['',4],['',5],['',6],['',7],['n-edge',8],['n-lid',8.6],['n-lid n-word',2.6]].map(function(l){ return '<p class="'+l[0]+'" style="--l:'+l[1]+'"'+(l[0].indexOf('n-lid')===0?'':' aria-hidden="true"')+'><b>'+fmt(all)+'</b><span>'+word+'</span></p>'; }).join('')+'</div></div><p class="v-fact"><b>'+fmt(spent)+'</b>credits <br>spent</p></div>'
          +'<div class="v-week"><h3><b>'+fmt(sum)+'</b> in the last 7 days</h3><ol class="piles">'+week.map(function(n,d){ var c=n?Math.max(1,Math.round(n/10)):0, h='';
            for(var k=0;k<c;k++) h+='<i style="--k:'+k+';--d:'+d+';--v:'+((k*2+d)%3)+';--x:'+(((k*7+d*5)%5)-2)*.6+'px"></i>';
            return '<li class="'+(d===6?'now ':'')+(n?'':'none')+'"><div class="pile'+(n?' full':'')+'" aria-hidden="true">'+h+'</div><b>'+n+'</b><span>'+names[d]+'</span></li>'; }).join('')
          +'</ol><p class="v-how">Every minute you practice earns a credit, up to 90 a day.</p></div></div>';
        layer.appendChild(v); refund=function(n){ spent=Math.max(0,spent-n); v.querySelector('.v-fact:last-child b').textContent=fmt(spent); };
        var wrap=v.querySelector('.v-coin'), big=wrap.querySelector('i'), num=v.querySelector('.v-num'), small=coin, x=v.querySelector('.v-x'), peek=el.querySelector('.peek'), run=0, at=0, REST=38;
        /* frame n is the coin turned 5n-19 degrees. The keys face us at 0, the total at 36; the number is turned by exactly the same amount, so it sits on the metal. */
        function face(n){ at=n; var f=((Math.round(n)%72)+72)%72; big.style.backgroundPosition=(f%9)/8*100+'% '+Math.floor(f/9)/7*100+'%'; num.style.transform='rotateX(10deg) rotateZ(-6deg) rotateY('+(5*f-19-180)+'deg)'; wrap.classList.remove('still'); }
        function settle(){ face(REST); wrap.classList.add('still'); }
        function go(b,ms,ease,id,then){ var a=at, t0=performance.now(); requestAnimationFrame(function f(t){ if(dead||id!==run) return; var k=Math.min(1,Math.max(0,(t-t0)/ms)); face(a+(b-a)*ease(k)); k<1?requestAnimationFrame(f):then&&then(); }); }
        function out(k){ return 1-Math.pow(1-k,3); } function both(k){ return (1-Math.cos(Math.PI*k))/2; }
        function idle(id){ setTimeout(function(){ if(!dead&&id===run) go(REST+72,1700,both,id,function(){ settle(); idle(id); }); },5000); } /* one full turn now and then, always back to the total */
        function away(){ var a=small.getBoundingClientRect(), b=big.getBoundingClientRect(); return 'translate('+(a.left+a.width/2-b.left-b.width/2)+'px,'+(a.top+a.height/2-b.top-b.height/2)+'px) scale('+a.width/b.width+')'; }
        function open(){ if(v.classList.contains('on')) return; var id=++run; v.scrollTop=0; v.classList.add('on'); hold(); document.documentElement.style.overflow='hidden'; x.focus({preventScroll:true});
          if(calm.matches){ settle(); v.classList.add('in'); small.style.visibility='hidden'; return; }
          face(0); wrap.getAnimations().forEach(function(m){ m.cancel(); }); wrap.animate([{transform:away()},{transform:'none'}],{duration:900,easing:'cubic-bezier(.2,.8,.2,1)'}); small.style.visibility='hidden'; v.offsetWidth; v.classList.add('in'); go(REST,1150,out,id,function(){ settle(); idle(id); }); }
        function shut(){ if(!v.classList.contains('in')) return; var id=++run; v.classList.remove('in');
          function land(){ if(id!==run) return; small.style.visibility=''; v.classList.remove('on'); document.documentElement.style.overflow=''; wrap.getAnimations().forEach(function(m){ m.cancel(); }); peek.focus({preventScroll:true}); if(!calm.matches) rest(); }
          if(calm.matches) return land();
          go(at>72?144:72,640,both,id); wrap.animate([{transform:'none'},{transform:away()}],{duration:680,easing:'cubic-bezier(.5,0,.2,1)',fill:'forwards'}).onfinish=land; }
        peek.addEventListener('click',open); top.querySelector('.added').addEventListener('click',open); x.addEventListener('click',shut);
        v.addEventListener('click',function(e){ if(!e.target.closest('.v-x,.v-coin,.pile')) shut(); }); v.addEventListener('keydown',function(e){ if(e.key==='Escape') shut(); if(e.key==='Tab'){ e.preventDefault(); x.focus(); } });
      })();
      /* the coin: 72 pictures of one full turn, keys at 0, clef at 36 */
      var held=0; function hold(){ held++; coin.style.backgroundPosition='0 0'; }
      function turn(a,b,ms,then){ var t0=performance.now(), h=held; requestAnimationFrame(function f(t){ if(dead||h!==held) return;
        var k=Math.min(1,Math.max(0,(t-t0)/ms)), e=(1-Math.cos(Math.PI*k))/2; coin.style.backgroundPosition=(Math.round(a+(b-a)*e)%72)/71*100+'% 0';
        if(k<1) requestAnimationFrame(f); else then(); }); }
      function rest(){ if(dead) return; var h=held; setTimeout(function(){ if(h===held) turn(0,36,950,function(){ setTimeout(function(){ if(h===held) turn(36,72,950,rest); },1300); }); },4000); }
      if(!calm.matches && !(NOW>WAS)) rest();
      /* counts up from the last visit as the bars below fill */
      if(NOW>WAS && !calm.matches) document.fonts.ready.then(function(){
        btn.style.minWidth=btn.offsetWidth+'px'; num.textContent=fmt(WAS);
        setTimeout(function(){ var t0=performance.now(); turn(0,72,1500,rest);
          (function step(t){
          var k=Math.min(1,Math.max(0,(t-t0)/1300)); num.textContent=fmt(Math.round(WAS+(NOW-WAS)*(1-Math.pow(1-k,3)))); if(k<1) requestAnimationFrame(step);
        })(t0); },1100);
      });
    })();

    var cards=[].slice.call(view.querySelectorAll('.ask'));
    function show(card,on){
      cards.forEach(function(o){
        var is=on && o===card; o.classList.toggle('open',is);
        o.querySelector('.i').setAttribute('aria-expanded',is); if(o._sync) o._sync();
      });
    }
    cards.forEach(function(c){
      c._sync=build(c.querySelector('.pic'));
      c.querySelector('.i').addEventListener('click',function(){ show(c,!c.classList.contains('open')); });
      c.querySelector('.info').addEventListener('click',function(){ show(c,false); });
    });
    on(document,'click',function(e){ if(!e.target.closest('.ask.open')&&!e.target.closest('.i')) show(null,false); });
    /* A card still being saved for: tapping anywhere on it explains what it is. */
    cards.forEach(function(c){ c.addEventListener('click',function(e){
      if(c.classList.contains('saving') && !e.target.closest('.i,.info')) show(c,true);
      if(c.classList.contains('ready') && e.target.closest('.base')){ var k=KINDS.filter(function(k){ return c.classList.contains(k); })[0]; if(k) X.start(k); }
    }); });

    /* Credits earned since the last visit. Every bar starts where they left it and fills once.
       Only ONE says how much: the card they have just reached, otherwise the one they are closest to. */
    addCredits=function(n){ NOW+=n; keep(); savers.forEach(function(c){ c._more(); }); return fmt(NOW); };
    var savers=cards.filter(function(c){ return c.classList.contains('saving'); });
    var teller=savers.filter(function(c){ return NOW>=+c.dataset.cost; }).pop() || savers[0];
    savers.forEach(function(c){
      var cost=+c.dataset.cost, gain=NOW-WAS, bar=c.querySelector('.base'), left=c.querySelectorAll('.left');
      var say=function(n){ left.forEach(function(l){ l.textContent=fmt(Math.max(0,cost-n))+' credits to go'; l.style.justifySelf='center'; }); };
      /* if the gold stops a hair short of the words, ease them clear of its edge */
      function settle(){
        if(!bar.isConnected) return;
        c.style.setProperty('--nudge','0px');
        var gap=left[0].getBoundingClientRect().left-bar.getBoundingClientRect().left-bar.offsetWidth*NOW/cost;
        if(gap>=0 && gap<9) c.style.setProperty('--nudge',(9-gap).toFixed(1)+'px');
      }
      c._more=function(){ if(!c.classList.contains('saving')) return; if(NOW>=cost){ c.classList.add('just'); makeReady(c); return; } c.style.setProperty('--have',NOW/cost*100+'%'); say(NOW); settle(); };
      say(NOW); document.fonts.ready.then(settle); on(window,'resize',settle);
      if(gain<=0 || calm.matches) return;
      c.querySelectorAll('.gain').forEach(function(g){ g.textContent='+'+fmt(gain)+' since your last visit'; });
      bar.style.transition='none'; bar.style.setProperty('--fill',WAS/cost*100+'%'); say(WAS);
      new IntersectionObserver(function(es,ob){
        if(!es[0].isIntersecting) return; ob.disconnect();
        setTimeout(function(){ bar.style.transition=''; bar.style.removeProperty('--fill'); if(c===teller) c.classList.add('gained'); },1100);
        setTimeout(function(){
          if(!c.classList.contains('saving')) return;
          if(NOW>=cost){ c.classList.add('just'); makeReady(c); return; }
          say(NOW); c.classList.remove('gained'); settle();
        }, c===teller ? 4300 : 2000);
      },{threshold:.9,rootMargin:'0px 0px -96px 0px'}).observe(bar); /* clear of the phone's bottom menu */
    });
    on(document,'keydown',function(e){ if(e.key==='Escape') show(null,false); });
    var io=new IntersectionObserver(function(es){ es.forEach(function(e){
      e.target._seen=e.isIntersecting; e.target.closest('.ask')._sync();
    }); },{threshold:.25});
    cards.forEach(function(c){ if(c._sync) io.observe(c.querySelector('.pic')); });
    on(calm,'change',function(){ cards.forEach(function(c){ if(c._sync) c._sync(); }); });
    view.querySelector('.xout').addEventListener('click',X.leave);
  }

  function find(){
    /* the picture on the page: his own words, checked against each source */
    var A=[
      {q:'When do I press the pedal?',w:5,s:'The general rule for when you are supposed to use the pedal is when the chords change.',k:4},
      {q:'Why is my left hand weaker?',w:3,s:'The difference between your hands is actually influenced much more by your practice.',k:2},
      {q:'Why do I keep messing up?',w:7,s:'It\u2019s not actually the mistake itself that\u2019s the problem, but it\u2019s the overall skill.',k:3}];
    var EG=['When do I press the pedal?','Why is my left hand weaker?','How do I get faster?','How do I read music better?'];
    var COST=X.cost.question, card0=view.querySelector('.ask.find'), D=null;
    function esc(s){ return s.replace(/[&<>"]/g,function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }
    var IC={v:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4.6c0-.8.9-1.300 1.600-.9l11.400 7.400c.6.400.6 1.400 0 1.800L8.600 20.300c-.7.400-1.600-.1-1.600-.9z"/></svg>',a:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M6.500 2.500h11a2 2 0 0 1 2 2v15a2 2 0 0 1-2 2h-11a2 2 0 0 1-2-2v-15a2 2 0 0 1 2-2ZM8 7v2h8V7H8Zm0 4v2h8v-2H8Zm0 4v2h5v-2H8Z"/></svg>',c:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.400" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="2.600" fill="currentColor" stroke="none"/><path d="M7.400 7.400a6.500 6.500 0 0 0 0 9.200M16.600 7.400a6.500 6.500 0 0 1 0 9.200M4.400 4.400a10.700 10.700 0 0 0 0 15.200M19.600 4.400a10.700 10.700 0 0 1 0 15.200"/></svg>'};
    var v=document.createElement('div'); v.className='finder'; v.setAttribute('role','dialog'); v.setAttribute('aria-modal','true'); v.setAttribute('aria-label','Search, free');
    v.innerHTML='<div class="f-bg"></div><button class="f-x" type="button" aria-label="Close"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg></button><div class="f-in"><label class="seek"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" aria-hidden="true"><circle cx="10.500" cy="10.500" r="6.500"/><path d="m20 20-4.600-4.600"/></svg><input type="text" maxlength="160" autocomplete="off" enterkeyhint="search" aria-label="Ask in your own words"></label>'
      +'<div class="f-body"><section class="f-found" aria-live="polite"><h2 class="f-h"></h2><div class="f-list"></div><button class="f-more" type="button" hidden></button></section><section class="f-help" hidden><h2 class="f-h"></h2><div class="f-cards"></div></section></div></div><div class="over"></div>';
    layer.appendChild(v);
    /* taken fresh each time it opens, so a card that has just unlocked is unlocked here too */
    function ways(){ v.querySelector('.f-cards').innerHTML=''; [['.asks .ask.community','<img src="/ask-art/community-say.webp" alt=""><div class="words"></div>'],['.asks .ask.question','<img src="/ask-art/question-plate.webp" alt=""><img class="dots" src="/ask-art/question.webp" alt=""><div class="words"></div>']].forEach(function(x){
      var c=view.querySelector(x[0]).cloneNode(true), f=c.querySelector('.flag'), i=c.querySelector('.i'), n=c.querySelector('.info'); if(f) f.remove(); c.classList.remove('open'); c.querySelector('.pic').innerHTML=x[1]; n.id+='-found'; i.setAttribute('aria-controls',n.id);
      function info(on){ c.classList.toggle('open',on); i.setAttribute('aria-expanded',on); } i.addEventListener('click',function(){ info(!c.classList.contains('open')); }); n.addEventListener('click',function(){ info(false); }); c.classList.remove('just'); v.querySelector('.f-cards').appendChild(c); }); }
    var $=function(s){ return v.querySelector(s); }, inp=$('input'), box=$('label.seek'), found=$('.f-found'), head=$('.f-found .f-h'), list=$('.f-list'), more=$('.f-more'), help=$('.f-help'), helpH=$('.f-help .f-h'), FIRST=6;
    function clock(s){ return Math.floor(s/60)+':'+('0'+Math.floor(s%60)).slice(-2); }
    /* the same cover Learn draws for an article: one of eight colours, chosen by its address */
    var MMT=[['#7a6a4e','#2a241d','#161310'],['#5f6a80','#232a33','#11151b'],['#734f73','#2b1f2e','#160f17'],['#4d7767','#1d2a26','#0e1613'],['#7c4d51','#2e1d1f','#170d0e'],['#585481','#222033','#11101c'],['#6e664a','#29271c','#14130d'],['#4c7276','#1c2a2c','#0d1416']];
    function cover(s){ var h=0; for(var i=0;i<s.length;i++) h=(h*31+s.charCodeAt(i))>>>0; var c=MMT[h%8]; return 'radial-gradient(115% 105% at 50% 2%, '+c[0]+' 0%, '+c[1]+' 44%, '+c[2]+' 100%)'; }
    function kind(d,at){ return d.k==='v'?'Video'+(at?', opens at '+clock(at):d.n?', '+Math.max(1,Math.round(d.n/60))+' min':''):d.k==='c'?'Live clinic':'Article'; }
    /* the passage the search sent back, starting at the part that matched, with that part marked */
    function passage(r){ var S=r.snip.match(/[^.!?\u2026]+[.!?\u2026]*\s*/g)||[r.snip], n=S.findIndex(function(s){ return s.indexOf('\u00ab')>-1; }); if(n<0) n=0; var t=S.slice(n).map(function(s,i){ s=esc(s.replace(/[\u00ab\u00bb]/g,'')); return i?s:'<b>'+s.trim()+'</b> '; }).join(''); return /^<b>[a-z]/.test(t)?t.replace('<b>','<b>\u2026'):t; }
    function pic(d){ return d.pic?'<img src="'+esc(d.pic)+'" alt=""'+(d.tall?' class="tall"':'')+(d.pic2?' data-next="'+esc(d.pic2)+'"':'')+'>':''; }
    function tile(r,n){ var d=r.d; return '<a class="hit" style="--n:'+n+'" href="'+esc(d.href)+'"><span class="face">'+(d.k==='a'?'<span class="page">'+passage(r)+'</span><span class="leaf" style="background:'+cover(d.slug||d.id)+'">'+(d.from||'')+'</span>':pic(d))+'</span><span class="t">'+esc(d.t)+'</span><span class="k">'+kind(d,r.at)+'</span></a>'; }
    function count(R){ var n={v:0,a:0,c:0}; R.forEach(function(r){ n[r.d.k]++; }); var o=[]; [['v','video'],['a','article'],['c','clinic']].forEach(function(x){ if(n[x[0]]) o.push(n[x[0]]+' '+x[1]+(n[x[0]]>1?'s':'')); }); return o.length>1?o.slice(0,-1).join(', ')+' and '+o[o.length-1]:o[0]; }
    var last='', all=false, hits=[], done=0, state='';
    function waiting(){ state='wait'; last=''; found.style.display=''; v.classList.remove('lone'); head.classList.add('ask-here'); head.textContent='Ask a question, and the videos, articles and clinics that answer it will show here.'; list.className='f-list'; list.innerHTML=['v','a','c'].map(function(k){ return '<div class="hole">'+IC[k]+'</div>'; }).join(''); more.hidden=true; help.hidden=true; }
    function paint(q){ var key=all+hits.fixed.join()+hits.map(function(r){ return r.d.id+r.i; }).join(); if(key===last) return; last=key; state='hits'; v.classList.remove('lone'); head.classList.remove('ask-here'); head.textContent=count(hits)+(hits.fixed.length&&hits.q===hits.fixed.join(' ')?' on '+hits.q:''); var few=all?hits:hits.slice(0,FIRST);
      var was={}; [].forEach.call(list.querySelectorAll('.hit'),function(n){ was[n.dataset.id]=1; }); list.className='f-list new'; list.innerHTML=few.map(function(r,n){ return tile(r,n); }).join(''); [].forEach.call(list.children,function(n,k){ n.dataset.id=few[k].d.id; if(was[few[k].d.id]) n.style.animation='none'; }); more.hidden=few.length===hits.length; more.textContent='Show all '+hits.length; }
    function say(q){ var n=q.length, s=n<16?8.6:n<32?7.2:n<56?5.9:n<90?4.9:n<130?4.1:3.7; [].forEach.call(v.querySelectorAll('.f-cards .ask'),function(w){ w.style.setProperty('--ws',s); w.querySelector('.words').textContent=q.charAt(0).toUpperCase()+q.slice(1); }); }
    /* content shows as they type; the two ways to ask wait until they've stopped. Each look has a number, so a slow old answer can never replace a newer one */
    var look=0, soon=0;
    function typed(){ clearTimeout(done); clearTimeout(soon); look++; all=false; var q=inp.value.trim(); if(q.length<3){ hits=[]; return waiting(); } if(off()) return lost(); var g=where(q); if(g){ hits=[]; return guide(g); } if(state==='go'||state==='lost') waiting(); soon=setTimeout(function(){ seek(q,/\s$/.test(inp.value)).then(function(R){ if(!R) return; if(hits.length) paint(q); else if(state!=='wait') waiting(); if(!help.hidden) offer(q); }); },180); if(!help.hidden) say(q); done=setTimeout(finish,1100); }
    function seek(q,whole){ var me=++look; return X.portrait().then(function(tall){ return hunt(q,whole,D,X.search,tall); }).then(function(R){ if(dead||me!==look) return null; hits=R; return R; },function(){ if(!dead&&me===look) lost(true); return null; }); }
    function offer(q){ say(q); helpH.textContent=hits.length?'Still want to ask it?':'No results. You can still ask Matt or the community.'; v.classList.toggle('lone',!hits.length); }
    function finish(){ clearTimeout(done); clearTimeout(soon); var q=inp.value.trim(); if(q.length<3||state==='go'||state==='lost') return; seek(q,true).then(function(R){ if(!R) return; if(hits.length) paint(q); /* they've stopped, so the last word is whole */ offer(q); if(help.hidden){ help.hidden=false; help.classList.remove('go-in'); help.offsetWidth; help.classList.add('go-in'); } }); }
    more.addEventListener('click',function(){ if(state==='lost'){ typed(); return; } all=true; paint(inp.value.trim()); });
    /* no connection is never "nothing found", and never offers to charge for it */
    function off(){ return navigator.onLine===false; }
    function lost(down){ last=''; state='lost'; help.hidden=true; found.style.display=''; v.classList.remove('lone'); head.classList.remove('ask-here'); head.textContent=(down?'Search isn\u2019t working right now.':'You\u2019re offline.')+' Your question is still here.'; list.className='f-list'; list.innerHTML=''; more.hidden=false; more.textContent='Try again'; }
    on(window,'online',function(){ if(state==='lost') typed(); });
    /* questions about their account, and where each one is sorted out */
    var GO={bill:['Membership and billing','Change it, cancel it, see payments','/billing.html','<rect x="3" y="5.500" width="18" height="13" rx="2.500"/><path d="M3 10h18M7 14.500h4"/>'],me:['Your profile','Name, photo and details','/profile.html','<circle cx="12" cy="8" r="4"/><path d="M4.500 20.500c.8-4 3.800-6 7.500-6s6.700 2 7.500 6"/>'],fix:['Help','Signing in, codes, anything not working','/support.html','<circle cx="12" cy="12" r="9"/><path d="M9.500 9.500a2.600 2.600 0 1 1 3.700 2.400c-.8.400-1.200.9-1.200 1.800M12 17h.01"/>'],book:['One-to-one lessons','Prices and times','/clinic-booking.html','<rect x="3.500" y="5" width="17" height="15.500" rx="2.500"/><path d="M3.500 10h17M8 2.800V6.500M16 2.800V6.500"/>'],chat:['Message Matt','For anything else','/chat.html','<path d="M4.500 4.500h15a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H11l-5 4v-4H4.500a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2Z"/>']};
    function where(s){ s=s.toLowerCase().replace(/[\u2019']/g,'');
      if(/\b(member ?ship|subscri(be|bed|ption|ptions)|unsubscribe|billing|invoices?|receipts?|refund(ed)?|direct debit|payment|bank card|free trial|been charged)\b|\bcancel\w*\b.*\b(account|renewal|practice room)\b|^(how (do|can) i |i want to |can i )?cancel\W*$/.test(s)) return ['membership','bill'];
      if(/\b(cost|price|prices|how much|book|booking)\b.*\blessons?\b|\blessons?\b.*\b(cost|price|prices)\b/.test(s)) return ['lessons','book'];
      if(/\b(password|verification code|log(ging)? ?(in|out)|sign(ing)? (in|out))\b(?! (the|a|an|my|this|music))|\b(delete|close) my account\b|\b(the|this) (app|website)\b|\bvideos? (wont|dont|not|isnt|doesnt) (play|load|work)/.test(s)) return ['the app','fix'];
      if(/\bmy (profile|account|email|email address|photo|username)\b/.test(s)) return ['your account','me'];
      return null; }
    function guide(g){ var key='go'+g[1]; help.hidden=true; v.classList.remove('lone'); if(last===key) return; last=key; state='go'; found.style.display=''; head.classList.remove('ask-here'); head.textContent='You can sort that out here.'; more.hidden=true; list.className='f-list new';
      list.innerHTML=[g[1],'chat'].map(function(k,n){ var x=GO[k]; return '<a class="hit go '+k+'" style="--n:'+n+'" href="'+x[2]+'"><span class="face"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.800" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+x[3]+'</svg></span><span class="t">'+x[0]+'</span><span class="k">'+x[1]+'</span></a>'; }).join(''); }
    /* a result opens over the list, at the part that answers them; going back finds the list just as it was */
    var over=$('.over'), from=null, BACK='<div class="o-top"><button class="o-back" type="button"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m14.500 5-7 7 7 7"/></svg>Your results</button></div>';
    function lift(html,cls,by){ from=by; over.className='over '+cls; over.innerHTML=BACK+html; over.scrollTop=0; over.offsetWidth; over.classList.add('in'); $('.f-in').inert=true; $('.f-x').inert=true; over.querySelector('.o-back').addEventListener('click',drop); }
    function drop(){ if(!over.classList.contains('in')) return false; over.classList.remove('in'); $('.f-in').inert=false; $('.f-x').inert=false; var f=over.querySelector('iframe,mux-player'); if(f) f.remove(); /* stops the sound at once */ look2++; if(from) from.focus({preventScroll:true}); from=null; return true; }
    var look2=0;
    function film(d,at){ return d.yt?'<iframe title="'+esc(d.t)+'" allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowfullscreen src="https://www.youtube.com/embed/'+encodeURIComponent(d.yt)+'?autoplay=1&playsinline=1&rel=0&start='+Math.floor(at)+'"></iframe>':d.mux?'<mux-player playback-id="'+esc(d.mux)+'" metadata-video-title="'+esc(d.t)+'" accent-color="#0a7f7f" autoplay'+(at?' start-time="'+Math.floor(at)+'"':'')+'></mux-player>':''; }
    /* his own page, with only what a page needs kept, and the line that answers them marked */
    function body(html,snip){ var box=new DOMParser().parseFromString(html||'','text/html').body; [].forEach.call(box.querySelectorAll('script,style,iframe,object,embed,form,link,meta,noscript'),function(n){ n.remove(); });
      [].forEach.call(box.querySelectorAll('*'),function(n){ [].slice.call(n.attributes).forEach(function(a){ if(!/^(href|src|alt)$/.test(a.name)||/^\s*(javascript|data):/i.test(a.value)&&a.name==='href') n.removeAttribute(a.name); }); if(n.tagName==='A'){ n.target='_blank'; n.rel='noopener'; } });
      [].forEach.call(box.querySelectorAll('p,h1,h2,h3,h4,li,blockquote'),function(n){ if(!n.textContent.trim()&&!n.querySelector('img')) n.remove(); });
      var plain=function(s){ return s.toLowerCase().replace(/[^a-z0-9]+/g,' ').trim(); }, S=(snip.match(/[^.!?\u2026]+[.!?\u2026]*\s*/g)||[snip]), one=S.filter(function(s){ return s.indexOf('\u00ab')>-1; })[0]||S[0], want=plain(one.replace(/[\u00ab\u00bb]/g,''));
      if(want.length>7){ var best=null; [].forEach.call(box.querySelectorAll('p,li'),function(n){ if(best||n.querySelector('p,li')) return; var t=plain(n.textContent); if(t.indexOf(want)>-1||t.length>24&&want.indexOf(t)>-1) best=n; });
        if(best){ var done=false; [].slice.call(best.childNodes).forEach(function(c){ if(done||c.nodeType!==3) return; var bits=c.nodeValue.match(/[^.!?\u2026]+[.!?\u2026]*\s*/g)||[]; for(var i=0;i<bits.length;i++){ var b=plain(bits[i]); if(b.length>7&&(b.indexOf(want)>-1||want.indexOf(b)>-1)){ var m=document.createElement('mark'); m.textContent=bits[i].trim(); c.before(document.createTextNode(bits.slice(0,i).join('')),m,document.createTextNode(' '+bits.slice(i+1).join(''))); c.remove(); done=true; return; } } });
          if(!done){ var w=document.createElement('mark'); while(best.firstChild) w.appendChild(best.firstChild); best.appendChild(w); } } }
      return box.innerHTML; }
    function see(r,by){ var d=r.d; if(d.k==='a'){ var me=++look2, top='<div class="o-in"><div class="eb">Monday Music Tips</div><h2>'+esc(d.t)+'</h2>';
        lift(top+'</div>','paper',by); me=look2;
        X.article(d.slug).then(function(a){ if(dead||me!==look2||!over.classList.contains('in')) return; var at=over.querySelector('.o-in'), n=Math.max(1,Math.round((a.body_html||'').replace(/<[^>]*>/g,' ').split(/\s+/).length/200));
          at.innerHTML='<div class="eb">Monday Music Tips</div><h2>'+esc(a.title||d.t)+'</h2><div class="by">'+n+' min read</div><div class="art-b">'+body(a.body_html,r.snip)+'</div>';
          var m=over.querySelector('mark'); if(m) over.scrollTop=Math.max(0,m.getBoundingClientRect().top-over.getBoundingClientRect().top-over.clientHeight*.3); },function(){ if(dead||me!==look2) return; over.querySelector('.o-in').insertAdjacentHTML('beforeend','<p class="art-w">This article didn\u2019t load. Go back and try it again.</p>'); }); }
      else { lift('<div class="o-in"><div class="o-vid">'+pic(d)+film(d,r.at)+'</div><h2>'+esc(d.t)+'</h2>'+(r.at?'<div class="o-at"><span>Started at '+clock(r.at)+', where Matt talks about this.</span><button type="button">Play from the start</button></div>':'')+'</div>','',by);
        var b=over.querySelector('.o-at button'); if(b) b.addEventListener('click',function(){ over.querySelector('iframe,mux-player').outerHTML=film(d,0); b.parentNode.remove(); }); }
      over.querySelector('.o-back').focus({preventScroll:true}); }
    /* covers: YouTube answers with a tiny grey picture when it has no large one, so fall to the next size */
    v.addEventListener('load',function(e){ var i=e.target; if(i.tagName==='IMG'&&i.dataset.next&&i.naturalWidth<=120){ i.src=i.dataset.next; delete i.dataset.next; } },true);
    v.addEventListener('error',function(e){ var i=e.target; if(i.tagName==='IMG'&&i.dataset.next){ i.src=i.dataset.next; delete i.dataset.next; } },true);
    function keepSearch(){ try{ sessionStorage.setItem('ask_find',JSON.stringify({q:inp.value,all:all,y:v.scrollTop})); }catch(e){} }
    list.addEventListener('click',function(e){ var h=e.target.closest('.hit'); if(!h||e.metaKey||e.ctrlKey||e.shiftKey) return; if(h.classList.contains('go')) return keepSearch(); var n=[].indexOf.call(list.children,h), r=hits[n]; if(!r) return; if(r.d.away) return keepSearch(); e.preventDefault(); see(r,h); });
    /* Post or Ask: their question is already written, ready to add to */
    function pen(free,s,at){ var t=at.querySelector('textarea'), b=at.querySelector('.ah-send'), was=b.textContent; t.value=s; t.focus({preventScroll:true}); t.setSelectionRange(s.length,s.length);
      b.addEventListener('click',function(){ var q=t.value.trim(); if(q.length<3){ t.focus(); return; } b.disabled=true; if(free) b.textContent='Posting\u2026'; (free?X.post(q):X.ask(q)).then(function(ok){ if(!ok&&!dead){ b.disabled=false; b.textContent=was; } }); }); }
    function sheet(free){ return '<div class="o-in pen'+(free?' free':'')+'"><div class="cost">'+(free?'<b>Free</b>':'<b>'+COST+'</b> credits')+'</div><textarea maxlength="4000" aria-label="Your question"></textarea><button class="ah-send" type="button">'+(free?'Post to the community':'Ask Matt')+'</button></div>'; }
    function write(free,by){ var s=inp.value.trim(); s=s.charAt(0).toUpperCase()+s.slice(1); lift(sheet(free),'',by); pen(free,s,over); }
    $('.f-cards').addEventListener('click',function(e){ var b=e.target.closest('.base'), c=b&&b.closest('.ask'); if(!c||c.classList.contains('open')) return; var free=c.classList.contains('community'); if(free||NOW>=COST){ e.preventDefault(); write(free,b); } });
    /* straight from the community card on the page: the same writing screen, over the page, with the cross */
    var solo=document.createElement('div'); solo.className='over solo'; solo.setAttribute('role','dialog'); solo.setAttribute('aria-modal','true'); solo.setAttribute('aria-label','Ask the community'); layer.appendChild(solo);
    function soloShut(){ solo.classList.remove('in'); document.documentElement.style.overflow=''; var b=view.querySelector('.asks .ask.community .base'); if(b) b.focus({preventScroll:true}); }
    view.querySelector('.asks .ask.community').addEventListener('click',function(e){ if(!e.target.closest('.base')) return; solo.innerHTML=v.querySelector('.f-x').outerHTML+sheet(true); solo.querySelector('.f-x').addEventListener('click',soloShut); solo.offsetWidth; solo.classList.add('in'); document.documentElement.style.overflow='hidden'; pen(true,'',solo); });
    solo.addEventListener('keydown',function(e){ if(e.key==='Escape') soloShut(); });
    /* the empty box shows the kind of thing to type, one everyday question after another */
    var eg=0, tick=0; function hint(){ clearTimeout(tick); var s=EG[eg%EG.length], n=0; if(calm.matches){ inp.placeholder=s; return; } (function f(){ inp.placeholder=s.slice(0,n); if(n++<s.length) tick=setTimeout(f,42); else tick=setTimeout(function(){ eg++; hint(); },2200); })(); }
    /* opening and closing never wait for the animation: it only decorates, so a tap always works */
    var fly=null, gone=0;
    function path(){ var a=barRect(); if(!a) return null; var b=box.getBoundingClientRect(); return [{left:(a.left-b.left)+'px',top:(a.top-b.top)+'px',width:a.width+'px',height:a.height+'px'},{left:'0px',top:'0px',width:b.width+'px',height:b.height+'px'}]; }
    function move(back){ if(fly){ fly.cancel(); fly=null; } if(calm.matches) return; var k=path(); if(k) fly=box.animate(back?k.reverse():k,back?{duration:360,easing:'cubic-bezier(.5,0,.2,1)',fill:'forwards'}:{duration:460,easing:'cubic-bezier(.2,.8,.2,1)'}); }
    function open(){ clearTimeout(gone); if(v.classList.contains('in')) return; ways(); words(); inp.value=''; typed(); v.scrollTop=0; v.classList.add('on'); document.documentElement.style.overflow='hidden'; move(false); v.offsetWidth; v.classList.add('in'); inp.focus({preventScroll:true}); hint(); }
    function shut(){ if(!v.classList.contains('in')) return; drop(); clearTimeout(tick); clearTimeout(done); clearTimeout(soon); look++; v.scrollTop=0; v.classList.remove('in'); document.documentElement.style.overflow=''; var b=card0.querySelector('.base'); b.focus&&b.focus({preventScroll:true}); /* straight away, so it can never take the cursor back later */ move(true); gone=setTimeout(function(){ v.classList.remove('on'); if(fly){ fly.cancel(); fly=null; } },calm.matches?0:360); }
    card0.addEventListener('click',function(e){ if(!e.target.closest('.i,.info')) open(); }); $('.f-x').addEventListener('click',shut);
    v.addEventListener('keydown',function(e){ if(e.key==='Escape'&&!X.asking()&&!drop()) shut(); }); inp.addEventListener('input',typed); inp.addEventListener('keydown',function(e){ if(e.key==='Enter'){ e.preventDefault(); finish(); if(matchMedia('(pointer:coarse)').matches) inp.blur(); } });
    /* the words he actually uses, so a misspelt one can be put right */
    function words(){ if(D||words.on) return; words.on=true; fetch('/ask-words.json?v=1').then(function(r){ return r.json(); }).then(function(d){ D=prep(d); },function(){ words.on=false; }); }

    /* ── the picture acts it out: a question types itself, he appears, and what he says comes up word by word ── */
    var MARK={wide:{"bar": [[0.12219, 0.17273], [0.53029, 0.15411], [0.53155, 0.35585], [0.12408, 0.37746]], "screen": [[0.60511, 0.22335], [0.97119, 0.24443], [0.96495, 0.80027], [0.60046, 0.76907]]},tall:{"bar": [[0.19663, 0.09876], [0.91624, 0.08808], [0.91726, 0.22078], [0.19961, 0.23281]], "screen": [[0.10529, 0.30663], [0.90058, 0.31493], [0.89207, 0.79162], [0.10448, 0.77798]]}};
    function lay(el,c,W,H,w,h){ /* put a flat box exactly onto a face of the 3D artwork */
      var P=c.map(function(p){ return [p[0]*W,p[1]*H]; }), x0=P[0][0],y0=P[0][1],x1=P[1][0],y1=P[1][1],x2=P[2][0],y2=P[2][1],x3=P[3][0],y3=P[3][1];
      var dx1=x1-x2,dx2=x3-x2,dx3=x0-x1+x2-x3,dy1=y1-y2,dy2=y3-y2,dy3=y0-y1+y2-y3,d=dx1*dy2-dx2*dy1,g=(dx3*dy2-dx2*dy3)/d,k=(dx1*dy3-dx3*dy1)/d;
      el.style.width=w+'px'; el.style.height=h+'px'; el.style.transform='matrix3d('+[(x1-x0+g*x1)/w,(y1-y0+g*y1)/w,0,g/w,(x3-x0+k*x3)/h,(y3-y0+k*y3)/h,0,k/h,0,0,1,0,x0,y0,0,1].join(',')+')'; }
    var scenes=[].slice.call(card0.querySelectorAll('.scene')), said=card0.querySelector('.said');
    var WALL=['QrijYLUPVLc','=Why Rhythm is Harder to Learn Than Notes','n7DJHOvjWA0','=The Truth About Your \u201cWeaker\u201d Hand at the Piano','chords','4mnnPn42D7k','=When and How to Memorise Music','J-tJ1h8oaVw','Rxdph6Ka3hM'], OUT=[4,0,8,2,6,1,3,7,5];
    scenes.forEach(function(s){ s.querySelector('.v').innerHTML=WALL.map(function(x,n){ var at='style="--x:'+(2+n%3*32.67)+'%;--y:'+(2+Math.floor(n/3)*32.67)+'%"'; return x[0]==='='?'<div class="leafed" '+at+'><b>'+esc(x.slice(1))+'</b><u></u><u></u><u></u></div>':'<img src="/ask-art/find/'+x+'.webp" alt="" '+at+'>'; }).join(''); });
    said.innerHTML=A.map(function(a){ return '<p>'+a.s.split(' ').map(function(x,i,all){ return '<span'+(i>=all.length-a.k?' class="key"':'')+'>'+esc(x)+'</span>'; }).join(' ')+'</p>'; }).join('');
    function fitAll(){ scenes.forEach(function(s){ var W=s.clientWidth, H=s.clientHeight, m=MARK[s.dataset.k]; if(!W) return; ['bar','screen'].forEach(function(n){ var c=m[n], w=Math.hypot((c[1][0]-c[0][0])*W,(c[1][1]-c[0][1])*H), h=Math.hypot((c[3][0]-c[0][0])*W,(c[3][1]-c[0][1])*H), el=s.querySelector(n==='bar'?'.q':'.v'); lay(el,c,W,H,w,h); if(n==='bar') el.style.fontSize=Math.min(h*.56,w/17.5)+'px'; }); }); }
    function barRect(){ var s=scenes.filter(function(s){ return s.clientWidth; })[0]; if(!s) return null; var r=s.getBoundingClientRect(), c=MARK[s.dataset.k].bar, W=r.width, H=r.height, tall=s.dataset.k==='tall'; var l=r.left+W*(tall?.05:.031), t=r.top+H*(c[1][1]-.03), rt=r.left+W*(tall?.945:.55), b=r.top+H*(c[3][1]+.03); return {left:l,top:t,width:rt-l,height:b-t}; }
    watch(new ResizeObserver(fitAll)).observe(card0); fitAll();
    var turn=0, run=0, live=false, timer=0;
    function put(q){ scenes.forEach(function(s){ s.querySelector('.q span').textContent=q; }); }
    /* n: which answer (or -1 for none yet); part: how much of the question is in, so how many have been ruled out */
    function show(n,part){ var win=n<0?-1:A[n].w; scenes.forEach(function(s){ [].forEach.call(s.querySelector('.v').children,function(t,k){ t.classList.toggle('up',k===win); if(part===undefined&&n<0) t.classList.remove('off'); }); }); said.classList.toggle('wait',n<0); }
    function rule(n,part){ var out=OUT.filter(function(k){ return k!==A[n].w; }), c=Math.min(out.length,Math.floor(out.length*part/.88)); scenes.forEach(function(s){ var t=s.querySelector('.v').children; for(var k=0;k<c;k++) t[out[k]].classList.add('off'); }); }
    function wordsOf(n){ [].forEach.call(said.children,function(x,k){ x.classList.toggle('up',k===n); [].forEach.call(x.children,function(w){ w.classList.remove('up'); }); }); return n<0?[]:said.children[n].children; }
    function wait(ms){ return new Promise(function(r){ timer=setTimeout(r,ms); }); }
    async function play(){ if(live) return; live=true; var me=++run; while(live&&me===run){ var a=A[turn%A.length], k; show(-1); wordsOf(-1); put(''); await wait(750); for(k=1;k<=a.q.length&&live&&me===run;k++){ put(a.q.slice(0,k)); rule(turn%A.length,k/a.q.length); await wait(k===a.q.length?520:38+(k*7%5)*9); } if(!live||me!==run) break; show(turn%A.length); var w=wordsOf(turn%A.length); await wait(620); for(k=0;k<w.length;k++){ w[k].classList.add('up'); await wait(120); } await wait(3400); if(!live||me!==run) break; turn++; } }
    function still(){ put(A[0].q); show(0); [].forEach.call(wordsOf(0),function(x){ x.classList.add('up'); }); }
    ends.push(function(){ live=false; run++; clearTimeout(timer); clearTimeout(tick); clearTimeout(done); clearTimeout(soon); clearTimeout(gone); look++; });
    if(calm.matches) still(); else watch(new IntersectionObserver(function(e){ if(e[0].isIntersecting) play(); else live=false; },{threshold:.35})).observe(card0);
    /* came back from somewhere the search sent them: put it back as it was */
    if(X.back){ try{ var kept=JSON.parse(sessionStorage.getItem('ask_find')||'null'); sessionStorage.removeItem('ask_find'); if(kept&&kept.q){ open(); inp.value=kept.q; clearTimeout(done); clearTimeout(soon); var g0=where(kept.q); if(g0) guide(g0); else seek(kept.q,true).then(function(R){ if(!R) return; all=kept.all; if(hits.length) paint(kept.q); offer(kept.q); help.hidden=false; v.scrollTop=kept.y||0; }); } }catch(e){} } else { try{ sessionStorage.removeItem('ask_find'); }catch(e){} }
  }


  function asked(){
var KIND={question:'Private question',feedback:'Feedback on a recording',plan:'Direction plan',lesson:'1:1 lesson with Matt'}, COST=X.cost;
var ALL=X.requests.slice(), wrap=view, top0=wrap.querySelector('.top'), s=document.createElement('section'), sw, mv=document.createElement('div'), lim=12, words='', out, MINE=!X.owner, HEAD=MINE?'Your requests':'Requests';
var ic=function(d){ return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+d+'</svg>'; };
s.className='inv'; s.setAttribute('role','tabpanel'); s.setAttribute('aria-label',HEAD); mv.className='mineview'; mv.setAttribute('role','dialog'); mv.setAttribute('aria-modal','true'); mv.setAttribute('aria-label',HEAD); mv.innerHTML='<button class="f-x" type="button" aria-label="Close" style="opacity:1">'+ic('<path d="M18 6 6 18"/><path d="m6 6 12 12"/>')+'</button><div><h1>'+HEAD+'</h1></div>'; mv.lastChild.appendChild(s); layer.appendChild(mv);
var wide=matchMedia('(min-width:1025px), (min-width:769px) and (orientation:landscape)');
function side(m){ mv.classList.toggle('in',m); document.documentElement.style.overflow=m?'hidden':''; (m?mv.firstChild:sw).focus({preventScroll:true}); } mv.firstChild.onclick=function(){ side(false); }; mv.addEventListener('keydown',function(e){ if(e.key==='Escape') side(false); });
function pic(k){ return '<span class="th" style="background-image:url(/ask-art/'+k+'.webp)"></span>'; }
function row(r){ var li=document.createElement('li'), w=r[1]==='wait'&&r[7]; li.className='r '+r[0]+' '+r[1]; li.innerHTML=pic(r[0])+'<div class="tx"><p class="t"></p>'+(MINE?(KIND[r[0]]===r[2]?'':'<p class="k">'+KIND[r[0]]+'</p>'):'<p class="k who"><b></b>'+(KIND[r[0]]===r[2]?'':'<span>'+KIND[r[0]]+'</span>')+'</p>')+'</div><p class="st"><b class="'+(r[1]==='read'?'was':'on')+'">'+r[3]+'</b>'+(r[0]==='lesson'?r[4]:r[4].replace(/(, .+)$/,'<i>$1</i>'))+'</p><button type="button">'+(w?'Cancel':r[1]==='book'?'Change':r[1]==='join'?'Join':'Open')+'</button>'; li.querySelector('.t').textContent=r[2]; if(!MINE) li.querySelector('.who b').textContent=r[9]; var b=li.querySelector('button'); b.setAttribute('aria-label',b.textContent+': '+r[2]+(MINE?'':', from '+r[9])); if(r[0]==='lesson'&&r[1]==='read') b.remove(); else { li.classList.add('opens'); li.addEventListener('click',function(e){ if(li.classList.contains('ask')||w&&e.target.closest('button')) return; X.open(r[6]); }); }
 var busy=false; if(w) b.onclick=function(e){ if(e) e.stopPropagation(); li.className='r ask '+r[0]; busy=false; li.innerHTML=pic(r[0])+'<div class="tx"><p class="t">Cancel this and get your '+r[8].toLocaleString('en-GB')+' credits back?</p></div><button type="button">Cancel it</button><button type="button">Keep it</button>'; var c=li.querySelectorAll('button'); c[1].focus(); c[1].onclick=function(e){ e.stopPropagation(); draw(); }; c[0].onclick=function(e){ e.stopPropagation(); if(busy) return; busy=true; X.cancel(r[6]).then(function(bal){ if(dead) return; if(bal===false){ busy=false; draw(); return; } var g=X.gone(r[6]), j; ALL.splice(ALL.indexOf(r),1); if(g){ j=ALL.findIndex(function(y){ return y[1]==='read'&&y.at<=g.at; }); ALL.splice(j<0?ALL.length:j,0,g); } draw(); refund(r[8]); view.querySelector('.tile b').textContent=addCredits((bal==null?NOW+r[8]:bal)-NOW); }); }; }; return li; }
function list(){ var L=ALL.filter(function(r){ return (r[2]+' '+KIND[r[0]]+' '+(r[9]||'')).toLowerCase().indexOf(words)>-1; }), many=ALL.length>8, g='', u; out.innerHTML=''; if(!L.length){ out.innerHTML='<p class="nil">'+(MINE?'Nothing you\u2019ve asked has those words in it.':'No requests have those words in them.')+'</p>'; return; } L.slice(0,words?999:Math.max(lim,ALL.filter(function(r){ return r[1]!=='read'; }).length)).forEach(function(r){ if(!u||(many&&r[5]!==g)){ if(many){ var h=document.createElement('h2'); h.textContent=g=r[5]; out.appendChild(h); } u=document.createElement('ul'); out.appendChild(u); } u.appendChild(row(r)); });
 if(!words&&L.length>Math.max(lim,ALL.filter(function(r){ return r[1]!=='read'; }).length)){ var b=document.createElement('button'); b.className='all'; b.type='button'; b.textContent='Show more'; b.onclick=function(){ lim=out.querySelectorAll('li').length+12; list(); }; out.appendChild(b); } }
function draw(){
 s.className='inv'+(ALL.length&&ALL.length<4?' few':''); s.innerHTML=''; if(!ALL.length){ s.innerHTML='<div class="noreq"><div aria-hidden="true">'+['question','feedback','plan'].map(function(k){ return '<span style="background-image:url(/ask-art/'+k+'.webp)"></span>'; }).join('')+'</div><b>You haven\u2019t asked for anything yet</b><p>When you do, it\u2019ll show up here.</p><button type="button">See what you can ask for</button></div>'; s.querySelector('button').onclick=function(){ side(false); }; return; }
 if(ALL.length>8){ s.innerHTML='<div class="find-r">'+ic('<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>')+'<input type="search" placeholder="Find a request" aria-label="Find a request" autocomplete="off"></div>'; var f=s.querySelector('input'); f.value=words; f.oninput=function(){ words=f.value.trim().toLowerCase(); list(); }; } out=document.createElement('div'); out.className='out'; s.appendChild(out); list(); }
var last=document.createElement('section'); last.className='inv last'; last.setAttribute('aria-label',HEAD); wrap.appendChild(last);
function panel(){ last.innerHTML='<h2>'+HEAD+'</h2>'; if(!ALL.length){ last.insertAdjacentHTML('beforeend','<div class="slot"><span class="four4"><img src="/ask-art/question.webp" alt=""><img src="/ask-art/feedback.webp" alt=""><img src="/ask-art/plan.webp" alt=""><img src="/ask-art/lesson.webp" alt=""></span><div>'+(MINE?'<b>You haven\u2019t asked for anything yet</b><p>When you do, it\u2019ll show up here.</p>':'<b>No requests yet</b><p>When a member asks for something, it\u2019ll show up here.</p>')+'</div></div>'); return; } var u=document.createElement('ul'); var show=Math.min(6,Math.max(3,ALL.filter(function(r){ return r[1]!=='read'; }).length)); /* everything new and pending, up to six; past that the full list takes over */ ALL.slice(0,show).forEach(function(r){ u.appendChild(row(r)); }); last.appendChild(u); if(ALL.length>show){ var b=document.createElement('button'); b.className='all'; b.type='button'; b.textContent='Show all '+ALL.length; b.onclick=function(){ sw=b; side(true); }; last.appendChild(b); } }
var qk=document.createElement('button'), added=top0.querySelector('.added'), xout=top0.querySelector('.xout'); qk.type='button'; added.after(qk);
function quick(){ var c=function(k){ return ALL.filter(function(r){ return r[1]===k; }).length; }, k=c('new')?'new':c('wait')?'wait':'read', n=c(k); qk.hidden=!ALL.length; qk.className='qk q-'+k; qk.innerHTML=ic('<path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.450 5.110 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.450-6.890A2 2 0 0 0 16.760 4H7.240a2 2 0 0 0-1.790 1.110z"/>')+'<span>'+(k==='read'?HEAD:!MINE?'<b>'+n+'</b> waiting':k==='new'&&n===1&&ALL.some(function(r){ return r[1]==='new'&&r[0]==='plan'; })?'Plan ready':'<b>'+n+'</b>'+(k==='new'?' new repl'+(n>1?'ies':'y'):' pending'))+'</span><i aria-hidden="true">'+(n>99?'99+':n)+'</i>'; qk.onclick=function(){ go('li.'+k); }; snug(); }
/* a big balance on a small phone: the line takes its small size (the one small phones already use) */
function snug(){ top0.classList.remove('tight','bare'); if(wide.matches||qk.hidden) return; var room=function(){ return qk.getBoundingClientRect().left-added.getBoundingClientRect().right; }; if(room()<20) top0.classList.add('tight'); if(room()<12) top0.classList.add('bare'); } on(window,'resize',snug); if(document.fonts) document.fonts.ready.then(snug); watch(new ResizeObserver(function(){ requestAnimationFrame(snug); })).observe(top0.querySelector('.tile b'));
sw=qk;
function go(sel){ var L=last.querySelectorAll(sel); if(!L.length&&ALL.length){ sw=qk; side(true); L=mv.querySelectorAll(sel); if(L[0]) L[0].scrollIntoView({block:'center'}); [].forEach.call(L,function(li){ li.classList.add('hit'); }); return; } last.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth',block:last.offsetHeight>innerHeight-40?'start':'center'}); [].forEach.call(L,function(li){ li.classList.remove('hit'); void li.offsetWidth; li.classList.add('hit'); }); var f=L[0]&&L[0].querySelector('button'); if(f) f.focus({preventScroll:true}); }
var draw0=draw; draw=function(){ draw0(); panel(); quick(); };
if(X.failed){ panel=function(){ last.innerHTML='<h2>'+HEAD+'</h2><p class="nil">'+HEAD+' didn\u2019t load.</p><button class="all" type="button">Try again</button>'; last.querySelector('button').onclick=X.again; }; }
draw();
  }


  /* the shadows the cards and rows throw onto the background */
  function shadows(){ var m=document.querySelector('#app-main'), t=document.createElement('div'); t.className='thrown'; t.setAttribute('aria-hidden','true'); m.style.isolation='isolate'; m.insertBefore(t,m.firstChild); ends.push(function(){ t.remove(); m.style.isolation=''; });
function lay(){ var o=t.getBoundingClientRect(); t.innerHTML=[].slice.call(document.querySelectorAll('.asks .ask,.inv.last li,.inv.last .all,.inv.last .slot')).filter(function(e){ return e.getClientRects().length; }).map(function(e){ var r=e.getBoundingClientRect(); return '<i style="left:'+(r.left-o.left+1)+'px;top:'+(r.top-o.top+1)+'px;width:'+(r.width-2)+'px;height:'+(r.height-2)+'px"></i>'; }).join(''); }
watch(new ResizeObserver(lay)).observe(m); on(window,'load',lay); on(window,'resize',lay); var l=view.querySelector('.inv.last'); if(l) watch(new MutationObserver(lay)).observe(l,{childList:true,subtree:true}); lay(); }

  front(); find();
  asked();
  shadows(); keep();
  return function(){ dead=true; ends.forEach(function(f){ try{ f(); }catch(e){} }); layer.remove(); view.innerHTML=''; document.documentElement.style.overflow=''; };
  }
  var gone=null;
  function unmount(){ if(gone){ gone(); gone=null; } }
  return { mount:function(view,X){ unmount(); gone=make(view,X); }, unmount:unmount, hunt:hunt, prep:prep };
})();
