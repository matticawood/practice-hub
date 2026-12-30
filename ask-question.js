/* The private question on the Ask page, from both chairs: the member's screens and Matt's.
   AskQuestion.mount(X) opens it over the page; AskQuestion.unmount() takes every trace of it away.
   This file never talks to the database: ask.html hands it what it shows and does the sending (see renderQuestion there).
   Uploads go through the app's own uploader (shared-comments.js), one key per attachment.
   AQSees  builds "What Matt sees" from a member's own log.   raw = { sessions, goals, coll, fail }
   AQPanel builds the practice panel Matt has beside the chat, from the same raw. */
(function(){
var AQSees=(function(){
 var TYPE={piece:'Pieces',book:'Books',technique:'Technique',theory:'Theory',sightreading:'Sight-reading',eartraining:'Ear training',improvisation:'Improvisation',other:'Practice'}, MON='January February March April May June July August September October November December'.split(' ');
 function str(x){ return String(x==null?'':x).replace(/[\u0000-\u001f\u007f\u200b\u2028\u2029]+/g,' ').replace(/\s+/g,' ').trim(); }
 function esc(x){ return str(x).replace(/[&<>"']/g,function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); }
 function arr(x){ return Array.isArray(x)?x.filter(Boolean):[]; }
 function num(x){ x=Number(x); return isFinite(x)&&x>0?Math.round(x):0; }
 function big(n){ return String(n).replace(/\B(?=(\d{3})+(?!\d))/g,','); }
 function time(m){ var h=Math.floor(m/60), r=m%60; return !m?'':h>=100||(h&&!r)?big(h)+'h':h?h+'h '+r+'m':r+'m'; }
 function day(d,now){ var p=/^(\d{4})-(\d\d)-(\d\d)/.exec(str(d)); return p&&MON[p[2]-1]?(+p[3])+' '+MON[p[2]-1]+(+p[1]!==now.getFullYear()?' '+p[1]:''):''; }
 function cut(t,n){ if(t.length<=n) return t; var s=Array.from(t.slice(0,n+1)); s.pop(); s=s.join(''); var k=s.lastIndexOf(' '); return (k>n*.6?s.slice(0,k):s).replace(/[\s,.;:!?\u2013\u2014-]+$/,'')+'\u2026'; }
 function key(t){ return str(t).toLowerCase().replace(/['\u2018\u2019"\u201c\u201d]/g,''); }
 function plain(t){ return str(t).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9\u0080-\uffff]+/g,' ').trim(); }
 /* the library and the log rarely spell a piece the same way: same opus and number plus a shared word, or the same title, is the same piece */
 function opus(t){ var m=/\b(?:op|bwv|kv?|d|hob|woo|l|s)\s+(?:posth\s+)?(\d+)(?:\s+no\s+(\d+))?/.exec(plain(t)); return m?m[1]+'/'+(m[2]||''):''; }
 function same(a,b){ var x=plain(a), y=plain(b); if(!x||!y) return false; if(x===y) return true; var o=opus(a), q=opus(b), w=y.split(' '); if(o&&q) return o===q&&x.split(' ').some(function(k){ return k.length>3&&!/^(major|minor|flat|sharp|posth)$/.test(k)&&w.indexOf(k)>=0; }); return !o!==!q&&plain(str(a).split(/ \u2014 | \(|, op/i)[0])===plain(str(b).split(/ \u2014 | \(|, op/i)[0]); }
 function title(l){ var a=l.split(' \u2014 '), z=a[a.length-1]; return a.length>1&&!/\d|movement|theme|section/i.test(z)?a.slice(0,-1).join(' \u2014 '):l; }
 function blank(l){ return !l||/^(quick log|technique|theory|piece|book|other|practice|sight-?reading|ear ?training|improvisation|untitled|article request:.*)$/i.test(l); }
 /* "Title — Composer" and "Book — Page 14" are one string in the log; long lists of scales get shortened */
 function name(it){ var l=str(it.label)||str(it.piece_label), t=str(it.item_type), p=str(it.piece_label); if(blank(l)) return p&&!blank(p)?p:'';
  if(t==='piece') l=title(p&&!blank(p)?p:l); else if(t==='book') l=l.replace(/ \u2014 (\S)/,function(m,c){ return ', '+c.toLowerCase(); });
  else if(t==='technique'||t==='theory'){ var L=l.split(/,\s+/); if(L.length>2) l=L.slice(0,2).join(', ')+' and '+(L.length-2)+' more'; }
  return cut(l,90); }
 function auto(s){ return /^app/.test(str(s.source))||/^(course lesson|piano practice daily): /i.test(str(s.notes)); }
 function kind(s){ var o=str(s.source), n=str(s.notes); return /lesson/.test(o)||/^course lesson: /i.test(n)?'L':/article/.test(o)||/^piano practice daily: /i.test(n)?'A':/game/.test(o)?'T':'O'; }
 function ctitle(c){ return str(c.title||(c.pieces&&c.pieces.title)||(c.user_pieces&&c.user_pieces.title)); }
 function words(t){ return /[\u3040-\u30ff\u3400-\u9fff\uac00-\ud7af\u0e00-\u0e7f]/.test(t)?Math.ceil(t.length/2):t.split(' ').filter(function(w){ return /[^\W_]|[^\x00-\x7f]/.test(w); }).length; }
 function list(L,max){ var a=L.slice(0,max), n=L.length-a.length; return n?a.join(', ')+' and '+big(n)+' more':a.length>1?a.slice(0,-1).join(', ')+' and '+a[a.length-1]:a.join(''); }
 function row(a,b){ return '<div class="se"><b dir="auto">'+esc(a)+'</b>'+(b?'<i>'+esc(b)+'</i>':'')+'</div>'; }
 function tile(h){ return '<div class="tl">'+h+'</div>'; }
 function foot(t){ return t?'<span class="ft" dir="auto">'+esc(t)+'</span>':''; }
 /* every box: a small line on top saying it is an example, then up to three things, then how many more there are */
 function eg(n,d){ return '<span class="eg">'+esc(n>0?'For example'+(d?', '+d:''):d||'So far')+'</span>'; }
 function more(n,one,many){ return n>0?foot('and '+big(n)+' more '+(n===1?one:many)):''; }
 function ex(h,n,one,many,d){ return tile(eg(n,d)+h+more(n,one,many)); }

 function notes(S,now){ var seen={}, C=[], all=0; S.forEach(function(s){ var its=arr(s.practice_items);
   its.map(function(i){ return [i.notes,name(i)||TYPE[i.item_type]||'']; }).concat([[s.notes,'']]).forEach(function(x){ var t=str(x[0]).replace(/https?:\/\/\S+/g,'').trim(), k=key(t); if(!t||/^(course lesson|piano practice daily): /i.test(t)||/^(notes?|test(ing)?|n\/?a|none|no|yes|ok(ay)?|more notes|nothing|[^\w\u0080-\uffff]+)$/i.test(t)) return; if(words(t)) all++; if(seen[k]) return; seen[k]=1; C.push({t:t,w:words(t),l:x[1],d:day(s.session_date,now)}); }); });
  C=C.filter(function(c){ return c.w; }); C=C.slice(0,60); var b=C.filter(function(c){ return c.w>=12; })[0]||C.filter(function(c){ return c.w>=5; })[0]||C[0]; return b?ex('<q dir="auto">'+esc(cut(b.t,230))+'</q>',all-1,'note','notes',b.d):''; }

 function session(S,now){ if(!S.length) return ''; var best=null, top=-1; S.slice(0,40).forEach(function(s){ var n=arr(s.practice_items).filter(function(i){ return name(i); }).length, v=Math.min(n,4)+Math.min(num(s.duration_minutes),20)/10; if(v>top){ top=v; best=s; } });
  var R=[], at={}; arr(best.practice_items).forEach(function(i){ var n=name(i)||(TYPE[i.item_type]||'Practice'), k=key(n); if(at[k]) at[k].m+=num(i.duration_minutes); else R.push(at[k]={n:n,m:num(i.duration_minutes)}); });
  var tot=num(best.duration_minutes), d=day(best.session_date,now); if(!R.length||R.length===1&&/^(Practice|Pieces)$/.test(R[0].n)) R=[{n:tot?'Practice':'A practice session',m:tot}]; if(R.length===1&&!R[0].m) R[0].m=tot;
  return ex(R.slice(0,3).map(function(r){ return row(r.n,time(r.m)); }).join(''),S.length-1,'session','sessions',d); }

 function pieces(S,L){ var own=[], at={}; S.forEach(function(s){ if(auto(s)) return; arr(s.practice_items).forEach(function(i){ if(i.item_type!=='piece'&&i.item_type!=='book') return; var n=title(str(i.piece_label)||str(i.label)); if(blank(n)) return; var k=plain(n)||key(n), o=at[k]; if(!o) own.push(o=at[k]={t:n,m:0,id:{}}); o.m+=num(i.duration_minutes); if(i.piece_id) o.id[i.piece_id]=1; if(i.user_piece_id) o.id['u'+i.user_piece_id]=1; }); });
  var used=[], P=L.map(function(c){ var m=0; own.forEach(function(o,k){ if(!used[k]&&((c.piece_id&&o.id[c.piece_id])||(c.user_piece_id&&o.id['u'+c.user_piece_id])||same(ctitle(c),o.t))){ used[k]=1; m+=o.m; } }); return {t:ctitle(c),m:m}; }), mine=P.length>0; if(!mine) P=own; if(!P.length) return '';
  P=P.map(function(p,i){ p.i=i; return p; }).sort(function(a,b){ return b.m-a.m||a.i-b.i; }); var mx=P[0].m;
  return ex(P.slice(0,3).map(function(p){ return '<div class="pr"><b dir="auto">'+esc(cut(p.t,90))+'</b><i>'+time(p.m)+'</i>'+(p.m?'<u style="width:'+Math.max(4,Math.round(p.m/mx*100))+'%"></u>':'')+'</div>'; }).join(''),P.length-3,'piece','pieces'); }

 /* lessons, articles and tools log themselves: never shown as practice the member wrote down */
 function inApp(A,now){ if(!A.length) return ''; var K={L:['Lesson','lessons'],A:['Article','articles'],T:['Tool','tools'],O:['In the app','other things']}, seen={}, left={}, R=[];
  A.forEach(function(s){ var k=kind(s); if(!seen[k]&&R.length<3){ seen[k]=1; var l=(str((arr(s.practice_items)[0]||{}).label)||str(s.notes).replace(/^[^:]{1,40}: /,'')).replace(/ \([^)]*\)$/,''); R.push(row(l?cut(l,90):K[k][0],l?K[k][0]:'')); } else left[k]=(left[k]||0)+1; });
  var n=A.length-R.length, w=['L','A','T','O'].filter(function(k){ return left[k]; }).map(function(k){ return K[k][1]; }), one={lessons:'lesson',articles:'article',tools:'go on the tools','other things':'thing'}[w[0]], many=w.length===1?(w[0]==='tools'?'goes on the tools':w[0]):'from '+list(w,4);
  return ex(R.join(''),n,one,many); }

 function goals(G,now){ var t=now.toISOString().slice(0,10); G=G.filter(function(g){ return !g.completed_at&&str(g.piece_label); }).sort(function(a,b){ var x=str(a.target_date), y=str(b.target_date); function r(d){ return !d?1:d>=t?0:2; } return r(x)-r(y)||(x<y?-1:x>y?1:0); }); if(!G.length) return '';
  return ex(G.slice(0,2).map(function(g){ var h=num(g.target_hours), d=g.goal_type==='hours'?'':day(g.target_date,now), H=h&&g.goal_type!=='deadline'?big(h)+(h===1?' hour':' hours'):''; var v=H&&d?H+(str(g.target_date).slice(0,10)<t?', due ':' by ')+d:H||(d?(str(g.target_date).slice(0,10)<t?'due '+d:'by '+d):''); return '<div class="sh"><b dir="auto">'+esc(cut(str(g.piece_label),90))+'</b>'+(v?'<span>'+esc(v.replace(/^./,function(c){ return c.toUpperCase(); }))+'</span>':'')+'</div>'; }).join(''),G.length-2,'goal','goals'); }

 /* always the same six boxes in the same order; an empty one says so. Nothing about the layout depends on the member. */
 function html(raw,now){ raw=raw||{}; now=now||new Date();
  var S=arr(raw.sessions).slice().sort(function(a,b){ return str(b.session_date).localeCompare(str(a.session_date))||(+b.id||0)-(+a.id||0); }), C=arr(raw.coll).filter(function(c){ return ctitle(c); }), L=C.filter(function(c){ return c.status==='learning'; }), D=C.filter(function(c){ return c.status==='completed'; }), O=S.filter(function(x){ return !auto(x); });
  var B=[['Every session you log',session(O,now),'No sessions yet','What you practiced, and for how long.'],['Everything you do in the app',inApp(S.filter(auto),now),'No lessons, articles or tools yet','The lessons, articles and tools you\u2019ve used.'],['Every note you write',notes(S,now),'No notes yet','Anything you write about your practice.'],
   ['Every piece you\u2019re learning',pieces(O,L),'No pieces yet','What you\u2019re working on, and the time you\u2019ve put in.'],['Every goal you set',goals(arr(raw.goals),now),'No goals yet','What you\u2019re aiming for, and by when.'],['Every piece you finish',D.length?ex(D.slice(0,3).map(function(c){ return row(cut(ctitle(c),90)); }).join(''),D.length-3,'piece','pieces'):'','None finished yet','The pieces you\u2019ve completed.']];
  var any=B.some(function(b){ return b[1]; }), ld=raw.fail?'Your log didn\u2019t load just now, but Matt can still open it. This is what he will be able to see.':any?'Matt can open your entire history within The Practice Room before he answers. Here\u2019s some of what he will be able to see.':'You haven\u2019t logged any practice yet, so Matt will only have your question to go on.';
  return '<div class="wms"><p class="ld">'+ld+'</p><div class="six">'+B.map(function(b){ return '<section><h2>'+b[0]+'</h2>'+(b[1]||tile('<span class="eg">'+(raw.fail?'Didn\u2019t load':b[2])+'</span><p class="no">'+b[3]+'</p>'))+'</section>'; }).join('')+'</div><p class="pv">Other members can\u2019t see your notes or goals unless you share them.</p></div>'; }
 return { html:html, h:{str:str,esc:esc,arr:arr,num:num,big:big,time:time,day:day,plain:plain,same:same,title:title,blank:blank,name:name,auto:auto,kind:kind,ctitle:ctitle} };
})();

/* model(raw,now) sorts it once, view(model,route) draws one step, name(model,route) is what the way back says */
var AQPanel=(function(){ var H=AQSees.h, esc=H.esc, str=H.str, arr=H.arr, num=H.num, big=H.big, time=H.time, MON='January February March April May June July August September October November December'.split(' ');
 var KIND={L:['Lesson','Lessons'],A:['Article','Articles'],T:['Tool','Tools'],O:['In the app','Other']}, TY={piece:'Pieces',book:'Books',technique:'Technique',theory:'Theory',sightreading:'Sight-reading',eartraining:'Ear training',improvisation:'Improvisation'};
 function model(raw,now){ raw=raw||{}; now=now||new Date(); var M={fail:!!raw.fail,now:now,S:[],P:[],N:[],A:[],G:[]}, ids={}, memo={};
  arr(raw.coll).forEach(function(c){ var t=H.ctitle(c); if(!t) return; var p={t:t,st:c.status==='completed'?'done':'learning',m:0,s:[]}; M.P.push(p); if(c.piece_id) ids[c.piece_id]=p; if(c.user_piece_id) ids['u'+c.user_piece_id]=p; });
  function piece(i){ if(i.item_type!=='piece'&&i.item_type!=='book') return null; var n=H.title(str(i.piece_label)||str(i.label)), p=(i.piece_id&&ids[i.piece_id])||(i.user_piece_id&&ids['u'+i.user_piece_id]); if(p) return p; if(H.blank(n)) return null; var k=H.plain(n)||n; if(!(k in memo)){ memo[k]=M.P.filter(function(x){ return H.same(x.t,n); })[0]; if(!memo[k]) M.P.push(memo[k]={t:n,st:'also',m:0,s:[]}); } return memo[k]; }
  var all=arr(raw.sessions).slice().sort(function(a,b){ return str(b.session_date).localeCompare(str(a.session_date))||(+b.id||0)-(+a.id||0); }), at={};
  all.forEach(function(s){ var d=str(s.session_date).slice(0,10);
   if(H.auto(s)){ var k=H.kind(s), l=(str((arr(s.practice_items)[0]||{}).label)||str(s.notes).replace(/^[^:]{1,40}: /,'')).replace(/ \([^)]*\)$/,'')||KIND[k][0], q=k+l.toLowerCase(); if(!at[q]) M.A.push(at[q]={n:l,k:k,x:[]}); at[q].x.push({d:d,m:num(s.duration_minutes)}); M.an=(M.an||0)+1; return; }
   var o={d:d,m:num(s.duration_minutes),note:str(s.notes),x:[]}, si=M.S.length; M.S.push(o); arr(s.practice_items).forEach(function(i){ var p=piece(i), n=p?p.t:H.name(i), it={n:n,ty:TY[i.item_type]||'',m:num(i.duration_minutes),note:str(i.notes),p:p}; o.x.push(it); if(p){ p.m+=it.m; if(p.s[p.s.length-1]!==si) p.s.push(si); } if(it.note) M.N.push({t:it.note,l:n,d:d,s:si}); });
   if(!o.m) o.m=o.x.reduce(function(a,b){ return a+b.m; },0); if(o.note) M.N.push({t:o.note,l:'',d:d,s:si}); });
  arr(raw.goals).forEach(function(g){ var t=str(g.piece_label); if(!t) return; var p=M.P.filter(function(x){ return H.same(x.t,t); })[0]; if(!p) M.P.push(p={t:t,st:'also',m:0,s:[]}); var G={p:p,t:t,h:g.goal_type==='deadline'?0:num(g.target_hours),d:g.goal_type==='hours'?'':str(g.target_date).slice(0,10),done:!!g.completed_at}; M.G.push(G); (p.g=p.g||[]).push(G); });
  var td=now.toISOString().slice(0,10); M.G.sort(function(a,b){ function r(g){ return g.done?3:!g.d?1:g.d>=td?0:2; } return r(a)-r(b)||(a.d<b.d?-1:a.d>b.d?1:0); });
  M.P.forEach(function(p,i){ p.i=i; }); var F={}; M.A.forEach(function(a,i){ var seen={}; a.x.forEach(function(x){ if(seen[x.d]) return; seen[x.d]=1; (F[x.d]=F[x.d]||[]).push(i); }); });
  M.D=F; M.F=M.S.map(function(o,i){ return {d:o.d,s:i,o:0}; }).concat(Object.keys(F).map(function(d){ return {d:d,a:F[d],o:1}; })).sort(function(x,y){ return x.d<y.d?1:x.d>y.d?-1:x.o-y.o||x.s-y.s; }); M.td=td; return M; }
 function day(M,d){ return H.day(d,M.now)||'No date'; }
 function names(o){ var a=[]; o.x.forEach(function(i){ var n=/ and \d+ more$/.test(i.n)&&i.ty||i.n||i.ty; if(n&&a.indexOf(n)<0) a.push(n); }); return a; }
 function short(o){ var a=names(o); return !a.length?'Practice':a.slice(0,3).join(', ')+(a.length>3?' and '+(a.length-3)+' more':''); }
 function b(r,h,c){ return '<button class="pb'+(c?' '+c:'')+'" data-pn="'+r+'">'+h+'</button>'; }
 function q(t){ return '<q dir="auto">'+esc(t)+'</q>'; }
 function line(a,z){ return '<span class="ph"><b dir="auto">'+esc(a)+'</b>'+(z?'<i>'+esc(z)+'</i>':'')+'</span>'; }
 function sm(t){ return t?'<small dir="auto">'+esc(t)+'</small>':''; }
 function goal(M,g){ var h=g.h?big(g.h)+(g.h===1?' hour':' hours'):'', d=g.d?H.day(g.d,M.now):'', late=g.d&&g.d<M.td&&!g.done; var v=h&&d?h+(late?', due ':' by ')+d:h||(d?(late?'Due ':'By ')+d:''); return g.done?(v?v+', done':'Done'):v; }
 function sess(M,i){ var o=M.S[i]; return b('s'+i,line(day(M,o.d),time(o.m))+sm(short(o))); }
 function months(M,L,d,f){ var last='', h=''; L.forEach(function(x){ var k=str(d(x)).slice(0,7), y=k.slice(0,4), n=MON[+k.slice(5,7)-1]; if(k!==last){ last=k; h+='<h3>'+(n?n+(+y!==M.now.getFullYear()?' '+y:''):'No date')+'</h3>'; } h+=f(x); }); return h; }
 function pcs(L,no){ var L2=late(L), mx=L2.reduce(function(z,p){ return Math.max(z,p.m); },0); return L2.map(function(p){ return b('p'+p.i,line(p.t,time(p.m))+(p.m&&!no?'<u style="width:'+Math.max(4,Math.round(p.m/mx*100))+'%"></u>':'')); }).join(''); }
 function by(M,s){ return M.P.filter(function(p){ return p.st===s; }); }
 /* the latest first: pieces by when they last practiced them, never-practiced ones after that */
 function late(L){ return L.slice().sort(function(a,c){ return (a.s.length?a.s[0]:1e9)-(c.s.length?c.s[0]:1e9)||a.i-c.i; }); }
 function feed(M,f){ if(f.a){ var N=f.a.map(function(i){ return M.A[i]; }), k=N[0].k, one=N.every(function(a){ return a.k===k; }), n=N.map(function(a){ return a.n; }); return b(N.length>1?'d'+f.d:'a'+f.a[0],sm(day(M,f.d))+line(n.slice(0,3).join(', ')+(n.length>3?' and '+(n.length-3)+' more':''),one?KIND[k][N.length>1?1:0]:'In the app')); }
  var o=M.S[f.s], t=o.note||(o.x.filter(function(x){ return x.note; })[0]||{}).note; return b('s'+f.s,sm(day(M,f.d))+line(short(o),time(o.m))+(t?q(t):''),'nt'); }
 function note(M,n){ return b('s'+n.s,sm(day(M,n.d)+(n.l?', '+n.l:''))+q(n.t),'nt'); }
 function gl(M,g){ return b('p'+g.p.i,line(g.t)+sm(goal(M,g))); }
 function ap(M,a){ return b('a'+M.A.indexOf(a),line(a.n,KIND[a.k][0])+sm((a.x.length>1?big(a.x.length)+' times, last on ':'')+day(M,a.x[0].d))); }
 function pc(p){ return b('p'+p.i,line(p.t,time(p.m))); }
 function more(r,t){ return '<button class="vm2" data-pn="'+r+'" aria-label="View more '+t+'">View more</button>'; }
 function sec(M,r,t,L,f,n){ return '<section><h3><span>'+t+'</span>'+(L.length?'<i>'+big(n||L.length)+'</i>':'')+'</h3>'+(L.length?L.slice(0,3).map(f).join('')+(L.length>3?more(r,t.toLowerCase()):''):'<div class="pb"><small>'+(M.fail?'Didn\u2019t load':'None yet')+'</small></div>')+'</section>'; }
 function home(M){ var L=late(by(M,'learning')).concat(late(by(M,'also')));
  return (M.F.length?'<h2 tabindex="-1">Most recent</h2>'+M.F.slice(0,6).map(function(f){ return feed(M,f); }).join('')+(M.F.length>6?more('recent','of what they\u2019ve done lately'):'')+'<h2>Everything</h2>':'')
   +sec(M,'sessions','Sessions',M.S.map(function(_,i){ return i; }),function(i){ return sess(M,i); })+sec(M,'app','In the app',M.A,function(a){ return ap(M,a); },M.an)+sec(M,'notes','Notes',M.N,function(n){ return note(M,n); })+sec(M,'learning','Learning',L,pc)+sec(M,'goals','Goals',M.G,function(g){ return gl(M,g); })+sec(M,'finished','Finished',late(by(M,'done')),pc); }
 function head(t,s){ return '<h2 tabindex="-1" dir="auto">'+esc(t)+'</h2>'+(s?'<p class="su">'+esc(s)+'</p>':''); }
 function cnt(n,a,c){ return big(n)+' '+(n===1?a:c); }
 function view(M,r){ if(r==='home') return home(M); var i=+r.slice(1);
  if(r==='sessions'){ var t=M.S.reduce(function(a,s){ return a+s.m; },0); return head('Sessions',cnt(M.S.length,'session','sessions')+(t?', '+time(t)+' in all':''))+months(M,M.S.map(function(_,k){ return k; }),function(k){ return M.S[k].d; },function(k){ return sess(M,k); }); }
  if(r==='recent') return head('Most recent')+months(M,M.F,function(f){ return f.d; },function(f){ return feed(M,f); });
  if(r==='notes') return head('Notes')+months(M,M.N,function(n){ return n.d; },function(n){ return note(M,n); });
  if(r==='learning'){ var L=by(M,'learning'), O=by(M,'also'); return head('Learning')+pcs(L)+(O.length?(L.length?'<h3>Logged, but not in their pieces</h3>':'')+pcs(O):''); }
  if(r==='finished') return head('Finished')+pcs(by(M,'done'),1);
  if(r==='goals') return head('Goals')+M.G.map(function(g){ return gl(M,g); }).join('');
  if(r==='app') return head('In the app')+['L','A','T','O'].map(function(k){ var L=M.A.filter(function(a){ return a.k===k; }); return L.length?'<h3>'+KIND[k][1]+'</h3>'+L.map(function(a){ return b('a'+M.A.indexOf(a),line(a.n,a.x.length>1?big(a.x.length)+' times':'')+sm((a.x.length>1?'Last on ':'')+day(M,a.x[0].d))); }).join(''):''; }).join('');
  if(r[0]==='d'){ var d=r.slice(1); return head(day(M,d),'In the app')+M.D[d].map(function(i){ var a=M.A[i], x=a.x.filter(function(y){ return y.d===d; }), t=x.reduce(function(z,y){ return z+y.m; },0); return b('a'+i,line(a.n,time(t))+sm(KIND[a.k][0]+(x.length>1?', '+x.length+' times':''))); }).join(''); }
  if(r[0]==='s'){ var o=M.S[i], none=!o.x.some(function(x){ return x.n; })&&!o.note; return head(day(M,o.d),o.m?time(o.m)+' in all':'')+o.x.map(function(x){ var n=x.n||x.ty||'Practice', h=line(n,time(x.m))+(x.note?q(x.note):''); return x.p?b('p'+x.p.i,h):'<div class="pb">'+h+'</div>'; }).join('')+(o.note?'<h3>Their note</h3><div class="pb">'+q(o.note)+'</div>':'')+(none?'<p class="su">They logged the time but not what they practiced.</p>':''); }
  if(r[0]==='p'){ var p=M.P[i], w=M.N.filter(function(n){ return p.s.indexOf(n.s)>=0&&n.l===p.t; }); return head(p.t,(p.st==='done'?'Finished':p.st==='learning'?'Learning':'Not in their pieces')+(p.m?', '+time(p.m)+' in all':''))+(p.g?'<h3>'+(p.g.length>1?'Goals':'Goal')+'</h3>'+p.g.map(function(g){ return '<div class="pb">'+line(goal(M,g)||'No date set')+'</div>'; }).join(''):'')+(w.length?'<h3>Notes</h3>'+w.map(function(n){ return b('s'+n.s,sm(day(M,n.d))+q(n.t),'nt'); }).join(''):'')+(p.s.length?'<h3>Sessions</h3>'+p.s.map(function(k){ var x=M.S[k].x.filter(function(y){ return y.p===p; }).reduce(function(a,y){ return a+y.m; },0); return b('s'+k,line(day(M,M.S[k].d),time(x))); }).join(''):'<p class="su">No practice logged on this yet.</p>'); }
  var a=M.A[i], T=a.x.reduce(function(z,x){ return z+x.m; },0); return head(a.n,KIND[a.k][0]+(T?', '+time(T)+' in all':''))+a.x.map(function(x){ return '<div class="pb">'+line(day(M,x.d),time(x.m))+'</div>'; }).join(''); }
 function name(M,r){ var i=+r.slice(1); return {home:'practice log',sessions:'sessions',notes:'notes',learning:'learning',finished:'finished',goals:'goals',app:'in the app',recent:'most recent'}[r]||(r[0]==='d'?day(M,r.slice(1)):r[0]==='s'?day(M,M.S[i].d):r[0]==='p'?M.P[i].t:M.A[i].n); }
 return { model:model, view:view, name:name }; })();

var AskQuestion=(function(){
 var MUX='https://cdn.jsdelivr.net/npm/@mux/mux-player@3.5.0/dist/mux-player.mjs', ALLOW='autoplay; encrypted-media; picture-in-picture; fullscreen', DAY2=1728e5, MAX=12, MATT='https://gyskfutmncprqxazgatv.supabase.co/storage/v1/object/public/avatars/4351a45dc2260683bd941403b7a87428.jpg';
 function esc(s){ return String(s==null?'':s).replace(/[&<>"]/g,function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }).replace(/\n/g,'<br>'); }
 function clock(s){ s=Math.max(0,Math.round(s||0)); return Math.floor(s/60)+':'+('0'+s%60).slice(-2); }
 function web(u){ u=String(u||'').trim(); return /^https?:\/\//i.test(u)||/^\/(?!\/)/.test(u)?u:''; }
 /* a web address in a message is a link; everything else in it is plain text */
 function words(t){ return String(t||'').split(/(https?:\/\/[^\s<>"]*[^\s<>".,;:!?)'\]])/i).map(function(x,i){ return i%2?'<a href="'+esc(x)+'" target="_blank" rel="noopener">'+esc(x)+'</a>':esc(x); }).join(''); }
 function svg(p,w){ return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="'+(w||2.2)+'" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+p+'</svg>'; }
 var CROSS='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>', PLAY='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 3.5v17l14-8.5z"/></svg>', STOP='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6 4h4.500v16H6zM13.500 4H18v16h-4.500z"/></svg>';
 function tool(l,at,p){ return '<button type="button" '+at+' aria-label="'+l+'" title="'+l+'">'+svg(p)+'</button>'; }
 var T2=tool('Add a photo','data-p="img"','<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/>')+tool('Attach a file','data-p="file"','<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/>');
 var ADD='<div class="add">'+T2+'</div>', OT='<div class="add">'+T2+tool('Add a video','data-p="vid"','<rect x="2" y="5" width="14" height="14" rx="2"/><path d="m16 10 6-3v10l-6-3"/>')+tool('Record a video','data-tool="video"','<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3.500" fill="currentColor"/>')+tool('Record your voice','data-tool="voice"','<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v4"/>')+tool('Add a link to a video','data-tool="link"','<path d="M10 13a5 5 0 0 0 7.500.500l3-3a5 5 0 0 0-7-7l-1.700 1.700M14 11a5 5 0 0 0-7.500-.500l-3 3a5 5 0 0 0 7 7l1.700-1.700"/>')+'</div>';
 var SEE='<button type="button" class="sees" data-go="sees">What Matt sees</button>', NEW='<button type="button" class="snd" data-go="fresh">Ask a new question</button>', PR='Private to you and Matt', WAIT='Matt typically responds in 12\u201324 hours', SND='<button type="button" class="go" data-sure="1">Send</button>';
 var DOCS={ m:'.pdf,.doc,.docx,.txt,.xml,.musicxml,.mxl,.mid,.midi', o:'.pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.txt,.csv,.zip,.xml,.musicxml,.mxl,.mp3,.wav,.aiff,.aif,.flac,.m4a,.ogg,.opus,.wma,.mid,.midi' };

 /* ---- attachments: what is stored in a message <-> what is drawn ---- */
 function yt(id,start,up){ return {type:'embed',name:'YouTube video',src:'https://www.youtube.com/embed/'+id+(start?'?start='+start:''),img:'https://i.ytimg.com/vi/'+id+'/mqdefault.jpg',w:up?9:16,h:up?16:9}; }
 function vm(id,h){ return {type:'embed',name:'Vimeo video',src:'https://player.vimeo.com/video/'+id+(h?'?h='+h:''),w:16,h:9}; }
 /* the start time and shape of a YouTube link, and the key of an unlisted Vimeo one, travel with its id: "ID?start=90&up=1" */
 function read1(a){ if(!a) return null; var u=web(a.url), n=String(a.name||''), k;
  if(a.type==='image') return u?{type:'image',url:u,name:n||'Photo',raw:a}:null;
  if(a.type==='mux') return /^[\w-]+$/.test(a.playbackId||'')?{type:'video',id:a.playbackId,name:n||'Video',w:+a.w||0,h:+a.h||0,len:+a.duration||0,raw:a}:null;
  if(a.type==='youtube'){ k=/^([\w-]{11})(?:\?(.*))?$/.exec(a.ytId||''); if(!k) return null; var q=new URLSearchParams(k[2]||''), y=yt(k[1],parseInt(q.get('start'),10)||0,q.get('up')); y.raw=a; return y; }
  if(a.type==='vimeo'){ k=/^(\d+)(?:\?h=([0-9a-f]+))?$/i.exec(a.vimeoId||''); if(!k) return null; var v=vm(k[1],k[2]); v.raw=a; return v; }
  if(a.type==='audio'){ k=/(\d+):(\d\d)$/.exec(n); return u?{type:'audio',url:u,name:'Voice note',len:+a.duration||(k?+k[1]*60+ +k[2]:0),raw:a}:null; }
  return u?{type:'file',url:u,name:n||'File',raw:a}:null; }
 function readAll(L){ return (Array.isArray(L)?L:[]).map(read1).filter(Boolean); }
 function parse(s){ s=String(s).trim(); var y=/(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:watch\?(?:[^#\s]*&)?v=|embed\/|v\/|shorts\/|live\/))([\w-]{11})(?![\w-])/i.exec(s), v=/vimeo\.com\/(?:video\/|channels\/[\w-]+\/|groups\/[\w-]+\/videos\/|manage\/videos\/)?(\d{5,})(?:\/([0-9a-f]{6,}))?/i.exec(s), t=/[?&#](?:t|start)=(?:(\d+)h)?(?:(\d+)m)?(\d+)?s?/i.exec(s), n=t?(+t[1]||0)*3600+(+t[2]||0)*60+(+t[3]||0):0, a;
  if(y){ var up=/shorts\//i.test(s), q=[n?'start='+n:'',up?'up=1':''].filter(Boolean).join('&'); a=yt(y[1],n,up); a.out={type:'youtube',ytId:y[1]+(q?'?'+q:''),url:'https://www.youtube.com/watch?v='+y[1]+(n?'&t='+n+'s':''),name:a.name}; return a; }
  if(v){ var h=v[2]||(/[?&]h=([0-9a-f]{6,})/i.exec(s)||[])[1]; a=vm(v[1],h); a.out={type:'vimeo',vimeoId:v[1]+(h?'?h='+h:''),url:'https://vimeo.com/'+v[1]+(h?'/'+h:''),name:a.name}; return a; } return null; }
 function films(L){ return (L||[]).filter(function(a){ return a.type==='embed'||a.type==='video'; }); }
 /* a video's shape and length come from its own playlist, so nothing jumps when it opens */
 var INFO={};
 function info(id){ return INFO[id]||(INFO[id]=fetch('https://stream.mux.com/'+id+'.m3u8').then(function(r){ if(!r.ok) throw 0; return r.text(); }).then(function(t){ var z=/RESOLUTION=(\d+)x(\d+)/.exec(t)||[], u=t.split('\n').filter(function(l){ return l.trim()&&l[0]!=='#'; })[0], d={w:+z[1]||0,h:+z[2]||0,len:0}; return fetch(new URL(u,'https://stream.mux.com/')).then(function(r){ return r.text(); }).then(function(x){ x.replace(/#EXTINF:([\d.]+)/g,function(_,n){ d.len+=+n; }); return d; },function(){ return d; }); }).catch(function(){ delete INFO[id]; return null; })); }

 function ago(t){ var d=new Date(t), s=(Date.now()-d)/6e4, n; if(isNaN(d)) return ''; if(s<1) return ' just now'; if(s<60){ n=Math.floor(s); return ' '+n+' minute'+(n===1?'':'s')+' ago'; } if(s<1440){ n=Math.floor(s/60); return ' '+n+' hour'+(n===1?'':'s')+' ago'; }
  var a=new Date(), days=Math.round((new Date(a.getFullYear(),a.getMonth(),a.getDate())-new Date(d.getFullYear(),d.getMonth(),d.getDate()))/864e5); return days===1?' yesterday':' '+d.getDate()+' '+d.toLocaleDateString('en-GB',{month:'long'})+(d.getFullYear()===a.getFullYear()?'':' '+d.getFullYear()); }
 function dims(u){ return new Promise(function(ok){ var v=document.createElement('video'); v.preload='metadata'; v.muted=true; setTimeout(function(){ ok({}); },4000); v.onloadedmetadata=function(){ ok({w:v.videoWidth,h:v.videoHeight,len:isFinite(v.duration)?v.duration:0}); }; v.onerror=function(){ ok({}); }; v.src=u; }); }
 function drawn(u){ return new Promise(function(ok){ var i=new Image(); i.onload=function(){ ok(true); }; i.onerror=function(){ ok(false); }; i.src=u; }); }
 function soon(p,ms){ return Promise.race([p,new Promise(function(r){ setTimeout(r,ms); })]); }
 /* the letters are the right ones from the first moment, rather than swapping a beat later */
 function type(){ return document.fonts?soon(Promise.all([500,600,700,800].map(function(w){ return document.fonts.load(w+' 17px Manrope'); })).catch(function(){}),1200):0; }
 function why(e,cam){ var n=e&&e.name, w=cam?'camera':'microphone'; return n==='NotFoundError'||n==='OverconstrainedError'?'There\u2019s no '+w+' connected. Plug one in, then try again.':n==='NotReadableError'?'Something else is using your '+w+'. Close it, then try again.':'Your browser is blocking the '+w+'. Allow it for this site, then try again.'; }
 function listen(c){ return navigator.mediaDevices&&navigator.mediaDevices.getUserMedia?navigator.mediaDevices.getUserMedia(c):Promise.reject({name:'NotAllowedError'}); }
 function best(L){ return window.MediaRecorder&&MediaRecorder.isTypeSupported&&L.filter(function(t){ return MediaRecorder.isTypeSupported(t); })[0]||''; }
 function recorder(s,L){ var t=best(L); return t?new MediaRecorder(s,{mimeType:t}):new MediaRecorder(s); }
 function named(b,n){ var t=(b.type||'').split(';')[0], x=/mp4/.test(t)?(/^audio/.test(t)?'m4a':'mp4'):/ogg/.test(t)?'ogg':/quicktime/.test(t)?'mov':'webm'; return new File([b],n+'-'+Date.now()+'.'+x,{type:t}); }
 /* a fresh recording doesn't know its own length until it has been read to the end */
 function whole(v){ v.addEventListener('loadedmetadata',function(){ if(v.duration!==Infinity) return; v.addEventListener('timeupdate',function(){ v.currentTime=0; },{once:true}); v.currentTime=1e7; },{once:true}); }

 /* ---- sheet music, photos and PDFs open on one screen that slides up over the page. The same one on both pages. Pull it down, press the cross or press outside to close ---- */
 function calm(){ return matchMedia('(prefers-reduced-motion:reduce)').matches; }
 function plain(s){ return String(s==null?'':s).replace(/[&<>"]/g,function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }
 /* a file kept in the app's own storage saves under its own name */
 function save(u,n){ return /^https:\/\/[^/]+\.supabase\.co\/storage\//.test(u)?u+(u.indexOf('?')<0?'?':'&')+'download='+encodeURIComponent(n):u; }
 /* a press zooms into the spot that was pressed, and back out */
 function zoom(n,i,v){ var a=i.getBoundingClientRect(), fx=(v.clientX-a.left)/a.width, fy=(v.clientY-a.top)/a.height; n.classList.toggle('big'); var b=i.getBoundingClientRect(); n.scrollLeft+=b.left+b.width*fx-v.clientX; n.scrollTop+=b.top+b.height*fy-v.clientY; if(i.animate&&!calm()) i.animate([{transformOrigin:fx*100+'% '+fy*100+'%',transform:'scale('+a.width/b.width+')'},{transformOrigin:fx*100+'% '+fy*100+'%',transform:'none'}],{duration:300,easing:'cubic-bezier(.22,.61,.36,1)'}); }
 /* a PDF, one page at a time */
 function pages(f,each){ return f.arrayBuffer().then(function(d){ return import('https://cdnjs.cloudflare.com/ajax/libs/pdf.js/4.0.379/pdf.min.mjs').then(function(j){ j.GlobalWorkerOptions.workerSrc='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/4.0.379/pdf.worker.min.mjs'; return j.getDocument({data:d}).promise; }); }).then(function(p){ var a=[], q=Promise.resolve(); for(var i=1;i<=p.numPages;i++) (function(i){ q=q.then(function(){ return p.getPage(i); }).then(function(g){ var u=g.getViewport({scale:1}), w=g.getViewport({scale:1640/u.width}), c=document.createElement('canvas'); c.width=w.width; c.height=w.height; return g.render({canvasContext:c.getContext('2d'),viewport:w}).promise.then(function(){ var o={img:c.toDataURL('image/jpeg',.88),name:'Page '+i}; c.width=c.height=0; a.push(o); if(each) each(o); }); }); })(i); return q.then(function(){ return a; }); }); }
 function sheets(A,m,X,tint){
  function paper(L){ return L.map(function(a){ return a.img?'<img src="'+plain(a.img)+'" alt="'+plain(a.name)+'">':'<div class="pg1">'+(a.url?'<a href="'+plain(save(a.url,a.name))+'" target="_blank" rel="noopener">'+plain(a.name)+'</a>':plain(a.name))+'</div>'; }).join(''); }
  function open(L,name,cls){ var e=document.createElement('div'), b=document.activeElement; e.className='su'+(cls?' '+cls:''); e.setAttribute('role','dialog'); e.setAttribute('aria-modal','true'); e.setAttribute('aria-label',name);
   e.innerHTML='<div class="up2"><div class="in2">'+paper(L)+'</div><div class="gr"></div><button type="button" class="x" aria-label="Close">'+svg('<path d="M18 6 6 18M6 6l12 12"/>')+'</button></div>';
   var u=e.firstChild, n=u.firstChild, shut=0; function bye(){ if(shut) return; shut=1; document.removeEventListener('keydown',esc8,true); e.classList.add('off'); m.inert=X.inert=false; tint(0); setTimeout(function(){ e.remove(); if(b&&b.isConnected) b.focus({preventScroll:true,focusVisible:false}); },calm()?0:290); }
   e.bye=bye; function esc8(v){ if(!e.isConnected){ document.removeEventListener('keydown',esc8,true); return; } if(v.key==='Escape'){ v.preventDefault(); v.stopPropagation(); bye(); } } document.addEventListener('keydown',esc8,true); e.onclick=function(v){ if(v.target===e||v.target.closest('.x')) bye(); else if(v.target.tagName==='IMG') zoom(n,v.target,v); };
   var y0,x0,dy,t0,on=0,go=0; u.addEventListener('touchstart',function(v){ on=v.touches.length===1&&!shut&&(n.scrollTop<=0||!!v.target.closest('.gr')); go=0; dy=0; y0=v.touches[0].clientY; x0=v.touches[0].clientX; t0=Date.now(); },{passive:true});
   u.addEventListener('touchmove',function(v){ if(!on) return; dy=v.touches[0].clientY-y0; var dx=v.touches[0].clientX-x0; if(!go){ if(Math.abs(dy)<6&&Math.abs(dx)<6) return; if(dy<=0||Math.abs(dx)>Math.abs(dy)){ on=0; return; } go=1; e.classList.add('drag'); } if(v.cancelable) v.preventDefault(); u.style.transition='none'; u.style.transform='translateY('+Math.max(0,dy)+'px)'; },{passive:false});
   function end(){ if(!on||!go){ on=0; return; } on=go=0; if(dy>innerHeight*.22||(Date.now()-t0<300&&dy>60)){ u.style.transition='transform .26s cubic-bezier(.4,0,.7,.35)'; u.style.transform='translateY(100%)'; bye(); } else { u.style.transition='transform .22s ease'; u.style.transform=''; } } u.addEventListener('touchend',end); u.addEventListener('touchcancel',end);
   A.appendChild(e); m.inert=X.inert=true; tint(1); e.querySelector('.x').focus({preventScroll:true,focusVisible:false}); return e; }
  /* an attached PDF, a page at a time as it loads, and it can still be saved */
  function read(u,name){ var e=open([{name:'Opening '+name}],name,'rd8'), n=e.querySelector('.in2'), k=0; e.querySelector('.up2').insertAdjacentHTML('beforeend','<div class="ft8"><a class="b8 w8" href="'+plain(save(u,name))+'" download="'+plain(name)+'"'+(/^blob:/.test(u)?'':' target="_blank" rel="noopener"')+'>Download</a></div>');
   fetch(u).then(function(q){ if(!q.ok) throw 0; return q.blob(); }).then(function(b){ return pages(b,function(p){ if(!e.isConnected) throw 0; if(!k++) n.innerHTML=''; n.insertAdjacentHTML('beforeend',paper([p])); }); }).catch(function(){ if(e.isConnected&&!k) n.innerHTML='<div class="pg1">This PDF didn\u2019t open here. You can still download it.</div>'; }); return e; }
  return { open:open, read:read, paper:paper, look:function(u,name){ return open([{img:u,name:name||'Photo'}],name||'Photo'); } }; }
 /* a second press in the same spot straight after the first is a double press, not a choice: it never lands on whatever has just appeared there */
 function once(A,skip){ var L={t:-1e9,x:0,y:0}; new MutationObserver(function(Q){ Q.forEach(function(q){ q.addedNodes.forEach(function(n){ n._o=performance.now(); }); }); }).observe(A,{childList:true}); A.addEventListener('click',function(e){ if(!e.detail||!e.target.closest('button,a,.su')||e.target.closest(skip)) return; var n=e.timeStamp, u=e.target.closest('.su,.lg9'); if(u&&performance.now()-u._o<420||n-L.t<420&&Math.abs(e.clientX-L.x)<26&&Math.abs(e.clientY-L.y)<26){ e.stopImmediatePropagation(); e.preventDefault(); return; } L={t:n,x:e.clientX,y:e.clientY}; },true); }

 /* ---- how things move, the same on both pages. A screen that opens over another slides up and back down; a change of state fades across; what is added opens out and what is taken away closes up ---- */
 function still(v,c){ var q=v.tagName==='VIDEO'?v:v.media&&v.media.nativeEl||v.media, d=document.createElement('canvas'); d.style.cssText='display:block;width:100%;height:100%;object-fit:contain'; try{ if(q&&q.videoWidth){ d.width=q.videoWidth; d.height=q.videoHeight; d.getContext('2d').drawImage(q,0,0); } }catch(x){} c.replaceWith(d); }
 function ghost(A,m,X,k){ if(calm()||!k||!A.animate) return; var old=document.querySelector('.gh9'); if(old) old.remove(); var V='mux-player,video,iframe', a=[].slice.call(m.querySelectorAll(V)), g=A.cloneNode(false), p=A.querySelector('.pg'), c=document.importNode(new DOMParser().parseFromString('<body>'+p.outerHTML.replace(/<(\/?)(mux-player|iframe|video|audio)\b/g,'<$1s'+'-g')+'</body>','text/html').body.firstChild,true), b=[].slice.call(c.querySelectorAll('s-g')).filter(function(e,i){ return !e.closest('.au'); });
  a.forEach(function(v,i){ if(b[i]) still(v,b[i]); }); g.classList.add('gh9'); g.inert=true; g.setAttribute('aria-hidden','true'); g.removeAttribute('role'); g.appendChild(c); if(!X.hidden) g.appendChild(X.cloneNode(true)); var ta=m.querySelectorAll('textarea'), tb=c.querySelectorAll('textarea'); [].forEach.call(ta,function(x,i){ if(tb[i]) tb[i].value=x.value; });
  A.parentNode.insertBefore(g,k==='up'?A:A.nextSibling); var q=['.pg','.bo','.scr','.tray','textarea']; q.forEach(function(z){ var x=A.querySelectorAll(z), y=g.querySelectorAll(z); [].forEach.call(x,function(e,i){ if(y[i]) y[i].scrollTop=e.scrollTop,y[i].scrollLeft=e.scrollLeft; }); });
  var end=function(){ g.remove(); }; var gb=getComputedStyle(g).backgroundColor; if(k==='up') Promise.resolve().then(function(){ var y=A.querySelector('.pg'), ab=getComputedStyle(A).backgroundColor; A.style.background='transparent'; y.style.background=ab; y.animate([{transform:'translateY(100%)'},{transform:'none'}],{duration:380,easing:'cubic-bezier(.22,.61,.36,1)'}); setTimeout(function(){ A.style.background=''; y.style.background=''; end(); },390); }); else if(k==='down'){ g.style.background='transparent'; c.style.background=gb; c.animate([{transform:'none'},{transform:'translateY(100%)'}],{duration:300,easing:'cubic-bezier(.4,0,.7,.35)',fill:'forwards'}); setTimeout(end,300); } else { g.animate([{opacity:1},{opacity:0}],{duration:260,easing:'ease',fill:'forwards'}); setTimeout(end,260); } }
 function fold(w,then){ if(!w||calm()) return then(); w.inert=true; var h=w.offsetHeight, g=getComputedStyle(w); w.animate([{height:h+'px',opacity:1,marginTop:g.marginTop,overflow:'hidden'},{height:0,opacity:0,marginTop:0,overflow:'hidden'}],{duration:220,easing:'cubic-bezier(.4,0,.7,.35)',fill:'forwards'}); setTimeout(then,220); }
 function unfold(w,then){ var h=w.offsetHeight; if(!calm()) w.animate([{height:0,opacity:0,marginTop:0,overflow:'hidden'},{height:h+'px',opacity:1,overflow:'hidden'}],{duration:300,easing:'cubic-bezier(.22,.61,.36,1)'}); if(then) setTimeout(then,calm()?0:310); }
 function rose(a){ if(a&&!calm()) a.animate([{transform:'translateY(40px)',opacity:0},{transform:'none',opacity:1}],{duration:420,easing:'cubic-bezier(.2,.8,.2,1)'}); }

 /* ---- sending a video up: one at a time, through the app's own uploader. It carries on if they close the chat, and is thrown away when it lands ---- */
 var line=Promise.resolve(), nth=0;
 function lift(a){ a.st='Waiting to upload'; a.bad=false; line=line.then(function(){ return a.gone?0:new Promise(function(done){ var real=window.alert, busy=false; a.st='Uploading'; a.tell();
   /* the uploader reports trouble with a browser popup; the attachment says so itself here */
   function hush(t){ if(/already in progress/i.test(t)){ busy=true; return; } if(/^Video upload failed/i.test(t)) return; return real.call(window,t); }
   function begin(){ busy=false; Comments.clearState(a.key); window.alert=hush; tcHandleFile({files:[a.file],value:''},a.key); }
   begin(); var iv=setInterval(function(){ var x=Comments.readMedia(a.key)[0]; if(busy){ begin(); return; } if(x&&x._uploading){ var p=/(\d+)%/.exec(x._progress||''), s=/process/i.test(x._progress||'')?'Getting it ready':p?'Uploading '+p[1]+'%':'Uploading'; if(s!==a.st){ a.st=s; a.tell(); } return; }
    clearInterval(iv); if(window.alert===hush) window.alert=real; if(x&&x.playbackId){ a.st=''; a.out={type:'mux',playbackId:x.playbackId,assetId:x.assetId,name:a.name}; if(a.w){ a.out.w=a.w; a.out.h=a.h; } if(a.len) a.out.duration=Math.round(a.len); if(a.gone) window.tc_removeInlineMedia(a.key,0); } else { a.st='Didn\u2019t upload'; a.bad=true; } a.tell(); done(); },400); }); }); }
 function toss(L){ (L||[]).forEach(function(a){ if(!a.key||a.sent) return; a.gone=true; a.tell=function(){}; if(a.type==='video'){ if(a.out) window.tc_removeInlineMedia(a.key,0); } else Comments.clearState(a.key); if(/^blob:/.test(a.url||'')) URL.revokeObjectURL(a.url); }); }

 function make(o){
 var root=document.createElement('div'); root.className='aq fa'; root.innerHTML='<div class="pg"><main tabindex="-1"></main></div><button type="button" class="x" aria-label="Close">'+CROSS+'</button><input type="file" data-in="img" accept="image/*" multiple hidden><input type="file" data-in="file" multiple hidden><input type="file" data-in="vid" accept="video/*" multiple hidden>';
 var pg=root.firstChild, m=pg.firstChild, X=root.querySelector('.x'), dead=false, busy=false, R=null, MS=[], N='', I='?', D={text:'',media:[]}, at='', from='', mine=false, fresh=false, lostIt=false, RAW=null, id=o.id||'';
 var meta=document.querySelector('meta[name=theme-color]'), was=meta&&meta.content, own=function(){ return !!(R&&o.owner(R)); };
 document.body.appendChild(root);
 function $(q){ return m.querySelector(q); }
 function big(n){ return Number(n||0).toLocaleString('en-GB'); }
 function cost(){ return big(R&&R.cost!=null?R.cost:o.cost); }

 /* ---- the request, sorted into messages and one of its states ---- */
 function take(r){ R=r; var b=r.body||{}, z=r.response||{}, L=Array.isArray(r.messages)?r.messages:[]; MS=[{f:'m',t:String(b.text||''),a:readAll(b.media),at:r.created_at}];
  if(L.length) L.forEach(function(x){ MS.push({f:x.from==='owner'?'o':'m',t:String(x.text||''),a:readAll(x.media),at:x.at}); });
  else if(r.status!=='cancelled'?(z.text||(z.media||[]).length):(z.declined&&z.text)) MS.push({f:'o',t:String(z.text||''),a:readAll(z.media),at:r.delivered_at||r.created_at}); }
 function last(){ return MS[MS.length-1]; }
 function wrote(){ return MS.slice(1).some(function(x){ return x.f==='m'; }); }
 function left(){ var t=Date.parse(last().at); return t?t+DAY2-Date.now():0; }
 /* they ask, Matt answers, one follow-up within 48 hours, Matt answers a final time, closed */
 function base(){ if(lostIt) return 'lost'; if(!R) return id?'load':poor()?'short':'ask'; var w=own();
  if(R.status==='cancelled') return w?'o-gone':(R.response||{}).declined?'declined':'withdrawn';
  if(R.status!=='delivered') return w?'o-answer':'wait'; if(last().f==='m'&&MS.length>1) return w?'o-back':'back';
  return MS.length>1&&!wrote()&&left()>0?(w?'o-sent':'replied'):w?'o-closed':'closed'; }
 function poor(){ var b=o.balance(); return b!=null&&b<o.cost; }
 var SUB={sees:1,how:1,edit:1,'o-record':1,'o-decline':1};
 function fits(k){ var b=base(); return k==='edit'?b==='wait':k==='o-decline'?b==='o-answer':k==='how'?b==='short':k==='o-record'?own():k==='sees'?!own()&&!lostIt&&b!=='short'&&b!=='load':false; }
 function hours(){ var h=left()/36e5, n=Math.min(48,Math.round(h)); return h<1?'less than an hour':n+' hour'+(n===1?'':'s'); }
 function leftLine(){ return own()?N+' has '+hours()+' to respond or ask a follow-up before this conversation closes.':'You have '+hours()+' to respond or ask a follow-up before this conversation closes.'; }
 function shutLine(){ return wrote()||MS.length<2?'This chat has closed.':'This chat closed after 48 hours.'; }
 function when(){ var f=MS.slice(1).filter(function(x){ return x.f==='m'; }).pop(); return f?'Wrote back'+ago(f.at):'Sent'+ago(R.created_at); }

 /* ---- pieces of a screen ---- */
 function btn(k,t,c){ return '<button type="button" class="'+(c||'go')+'" data-go="'+k+'">'+t+'</button>'; }
 function row(h){ return '<div class="row">'+h+'</div>'; }
 function field(ph,v){ return '<textarea class="scr" aria-label="'+ph+'"'+(v?'':' placeholder="'+ph+'"')+'>'+esc(D.text).replace(/<br>/g,'\n')+'</textarea>'; }
 function vd(a){ var r=' style="--r:'+((a.w&&a.h)?a.w/a.h:16/9)+'"'; if(a.type==='embed') return '<div class="vd"'+r+'><iframe src="'+esc(a.src)+'" title="'+esc(a.name)+'" allow="'+ALLOW+'" allowfullscreen loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe></div>';
  return '<div class="vd" data-vid="'+a.id+'"'+r+'><button type="button" class="pl" data-play="'+a.id+'" aria-label="Play '+(own()?'your':'Matt\u2019s')+' video'+(a.len?', '+clock(a.len):'')+'"><img src="https://image.mux.com/'+a.id+'/thumbnail.jpg?time=2&amp;width=1280" alt=""><i>'+PLAY+'<span>'+(a.len?clock(a.len):'Play')+'</span></i></button></div>'; }
 function au(a){ var c=a.len?clock(a.len):''; return '<div class="au"><button type="button" data-au="1" data-len="'+(a.len||0)+'" aria-label="Play the voice note'+(c?', '+c:'')+'">'+PLAY+'</button><span><u></u></span><b>'+c+'</b><audio src="'+esc(a.url)+'" preload="metadata"></audio></div>'; }
 function media(L){ return L.map(function(a){ return a.type==='image'?'<img src="'+esc(a.url)+'" alt="'+esc(a.name)+'" tabindex="0" role="button">':a.type==='audio'?au(a):'<a class="fl" data-u="'+esc(a.url)+'" href="'+esc(save(a.url,a.name))+'" download="'+esc(a.name)+'" target="_blank" rel="noopener">'+esc(a.name)+'</a>'; }).join(''); }
 function matt(x){ return '<div class="av mt"'+(x?' role="img" aria-label="Matt"':'')+'></div>'; }
 function them(){ return '<div class="av tp" aria-hidden="true">'+I+'</div>'; }
 /* one message. A video is the message itself, as big as the screen allows; any words go in their own bubble above it */
 function said(x,i,s){ var ma=x.f==='o', me=ma===own(), v=films(x.a), rest=x.a.filter(function(a){ return v.indexOf(a)<0; }), b=(x.t?'<p>'+words(x.t)+'</p>':'')+(rest.length?'<div class="med">'+media(rest)+'</div>':''), h=b?'<div class="'+(ma?'his':'mine')+'">'+b+'</div>':'', A=ma?matt(1):them(), end=i===MS.length-1; if(v.length) h='<div class="vc">'+h+v.map(vd).join('')+'</div>';
  return '<div class="ln2 '+(me?'me2':'he2')+(v.length?' vm':'')+'">'+(me?h+A:A+h)+'</div>'+(i===0&&s.act||'')+(end&&s.sm?'<p class="hn'+(me?' mn':'')+'">'+s.sm+'</p>':''); }
 function side(n){ return '<div class="sd">'+matt()+'<b>Matt</b><p>Typically responds in 12\u201324 hours</p><ul><li>'+PR+'</li><li>'+cost()+' credits '+n+'</li></ul>'+SEE+'</div><div class="top">'+matt()+'<h1>Matt</h1></div>'; }
 function note(t,b){ return '<div class="rb"><p>'+t+'</p>'+(b||'')+'</div>'; }
 /* Withdraw asks once, in the place of the buttons it replaces */
 var SW=0; function unask(){ SW=0; var a=$('.ma'); if(a){ a.innerHTML=(R.status==='open'?'<button type="button" class="yes" data-go="edit">Edit</button>':'')+'<button type="button" data-ask="1">Withdraw</button>'; a.classList.remove('sw'); a.querySelector('[data-ask]').focus({focusVisible:false}); } }
 function askw(){ SW=Date.now(); var a=$('.ma'); a.classList.add('sw'); a.innerHTML='<span>Are you sure?</span><button type="button" data-ask="0">Cancel</button><button type="button" class="yes" data-go="withdraw">Withdraw</button>'; a.querySelector('[data-ask]').focus({focusVisible:false}); }
 function again(){ return note('You can ask Matt something else any time.',NEW); }
 function box(ph,k){ return '<div class="cp"><div class="cb">'+field(ph)+'<div class="trays"></div><div class="bar">'+(own()?OT:ADD+SEE)+'</div></div><div class="sn">'+SND+'</div></div>'; }
 function pen(h,b){ return ['w','<h1>'+h+'</h1><div class="box">'+field(h,1)+'<div class="trays"></div><div class="bar">'+ADD+SEE+'</div></div>'+row(b)]; }
 /* before Matt answers, and after they take it back: their question at the top, Matt's place under it */
 function room(gone){ var x=MS[0], s=!gone?'':(R.response||{}).withdrawn||mine?'You withdrew this. ':'', cr=cost(); return ['rm'+(fresh?' in':''),side(gone?'returned':'held')+'<div class="rt scr" tabindex="0"><div class="ri"><p class="st2">'+PR+'.'+(gone?'':' '+cr+' credits held.')+'</p>'+said(x,0,{})+'<div class="ma">'+(gone?'<span>'+s+'Your '+cr+' credits have been returned.</span>':(R.status==='open'?'<button type="button" class="yes" data-go="edit">Edit</button>':'')+'<button type="button" data-ask="1">Withdraw</button>')+'</div>'+(gone?'':'<div class="ln2 he2">'+matt(1)+'<div class="his">I\u2019ll respond to your message as soon as I can.</div></div><p class="hn"><span>'+WAIT+'. </span>You\u2019ll get a notification when he does.</p>')+'</div></div>'+(gone?again():note('You can write back once Matt has replied.',SEE))]; }
 function talk(s){ return ['rm tk',side(s.cr||'spent')+'<div class="rt scr" tabindex="0"><div class="ri"><p class="st2">'+PR+'.</p>'+MS.map(function(x,i){ return said(x,i,s); }).join('')+'</div></div>'+s.ft]; }
 /* Matt's side: the same chat from the other chair, their practice down the side on desktop and behind a button on the phone */
 function otalk(s){ var st=when(), cr=cost()+' credits '+s.cr; return ['rm tk ow','<div class="sd"><div class="hd">'+them()+'<div><b>'+N+'</b><p>'+st+'</p><p>'+cr+'</p></div></div><div class="pbk">'+pback()+'</div><div class="hs scr pbox" tabindex="0">'+rec()+'</div></div><div class="top">'+them()+'<h1>'+N+'</h1><button type="button" class="lg" data-go="o-record">Practice log</button></div><div class="rt scr" tabindex="0"><div class="ri"><p class="st2">'+st+'. '+cr+'.</p>'+MS.map(function(x,i){ return said(x,i,s); }).join('')+'</div></div>'+s.ft]; }

 /* the practice panel: a stack of steps, so everything that opens has a way back to where it was */
 var PM=null, PS=['home'], PY=[0];
 function pback(){ var n=PS.length; return PM&&n>1?'<button type="button" class="bk" data-pback="1">'+svg('<path d="M15 18l-6-6 6-6"/>',2.6)+'<span>Back to '+AQSees.h.esc(AQPanel.name(PM,PS[n-2]))+'</span></button>':''; }
 function rec(){ return '<div class="pn">'+(PM?AQPanel.view(PM,PS[PS.length-1]):'')+'</div>'; }
 function pgo(r){ var b=$('.pbox'), f=$('.pfoot'), y; if(r){ PY[PS.length-1]=b.scrollTop; PS.push(r); y=0; } else { PS.pop(); y=PY[PS.length-1]||0; } b.innerHTML=rec(); b.firstChild.className='pn '+(r?'fw':'bw'); $('.pbk').innerHTML=pback(); if(f) f.hidden=PS.length>1; b.scrollTop=y; var h=b.querySelector('h2'); if(h) h.focus({preventScroll:true}); }

 var ST={
  load:function(){ return ['w','']; },
  lost:function(){ return ['w','<h1>This question didn\u2019t load</h1>'+row(btn('retry','Try again')+btn('home','Back to Ask','lo'))]; },
  ask:function(){ return pen('What would you like to ask Matt?','<button type="button" class="go" data-send="ask">Send for '+big(o.cost)+' credits</button>'); },
  edit:function(){ return pen('Edit your question','<button type="button" class="go" data-send="edit">Save</button>'); },
  sees:function(){ return ['f','<h1>What Matt sees</h1><div class="scr full" tabindex="0">'+(RAW?AQSees.html(RAW):'')+'</div>'+row(btn('back',from==='ask'||from==='edit'?'Back to your question':'Back to the conversation'))]; },
  short:function(){ var h=Math.max(0,Math.min(o.cost-1,Math.floor(o.balance()||0))), n=o.cost-h, w=h/o.cost*100; return ['w','<h1>You\u2019re '+n+' credit'+(n===1?'':'s')+' short</h1><div class="box sh2"><div class="br" data-w="'+w+'" role="img" aria-label="You have '+h+' of the '+o.cost+' credits you need"><b>'+o.cost+'</b><i style="clip-path:inset(0 '+(100-w)+'% 0 0 round 12px)"></i><em class="'+(w<20?'lo2':'')+'" style="'+(w<20?'left:calc('+w+'% + 12px)':'right:calc('+(100-w)+'% + 14px)')+'">'+h+'</em></div><p>You earn credits as you log your practice.</p></div>'+row(btn('how','How credits work')+btn('home','Back to Ask','lo'))]; },
  how:function(){ return ['w','<h1>How credits work</h1><div class="box sh2"><p>Every minute you practice earns a credit, up to 90 a day.</p><p>Courses and practice tools count too.</p></div>'+row(btn('back','Back'))]; },
  wait:function(){ return room(); },
  withdrawn:function(){ return room(1); },
  replied:function(){ return talk({sm:leftLine(),ft:box('Write back to Matt')}); },
  back:function(){ return talk({sm:'<span>'+WAIT+'. You\u2019ll get a notification when he does.</span><em>You\u2019ll get a notification when Matt replies.</em>',ft:note('This chat will close once Matt has replied.',SEE)}); },
  closed:function(){ return talk({sm:shutLine(),ft:again()}); },
  declined:function(){ return talk({cr:'returned',sm:'Matt couldn\u2019t answer this one. Your '+cost()+' credits have been returned.',ft:again()}); },
  'o-answer':function(){ return otalk({cr:'held',act:'<div class="ma"><button type="button" data-go="o-decline">Decline</button></div>',ft:box('Write your reply to '+N)}); },
  'o-record':function(){ return ['f or','<h1>'+N+'\u2019s practice log</h1><div class="scr full pbox" tabindex="0">'+rec()+'</div><div class="pbk row">'+pback()+'</div><div class="pfoot"'+(PS.length>1?' hidden':'')+'>'+row(btn('back','Back to the question'))+'</div>']; },
  'o-decline':function(){ return ['w','<h1>Decline this and give '+N+' '+cost()+' credits back?</h1><div class="box"><textarea class="scr" aria-label="Tell '+N+' why" placeholder="Tell '+N+' why, if you\u2019d like to."></textarea></div>'+row(btn('decline','Decline and refund')+btn('back','Keep it','lo'))]; },
  'o-sent':function(){ return otalk({cr:'spent',sm:leftLine(),ft:box('Add something else')}); },
  'o-back':function(){ return otalk({cr:'spent',ft:box('Write your final answer to '+N)}); },
  'o-closed':function(){ return otalk({cr:'spent',ft:note(shutLine())}); },
  'o-gone':function(){ var z=R.response||{}; return otalk({cr:'returned',sm:(z.withdrawn?N+' withdrew this. Their ':z.declined||mine?'You declined this. '+N+'\u2019s ':N+'\u2019s ')+cost()+' credits have been returned.',ft:note('This chat has closed.')}); } };

 /* ---- drawing ---- */
 var OV=/^(sees|how|o-decline|o-record)$/, LST='', UND='', RY=0;
 function draw(plain8){ var k=plain8||!LST||m.innerHTML===''?'':OV.test(at)&&!OV.test(LST)||at==='how'?'up':OV.test(LST)&&(at===UND||LST==='how')?'down':at===LST?'':'fade', rt=$('.rt'); if(k==='up'){ UND=LST; RY=rt?rt.scrollTop:-1; } if(k&&root.classList.contains('kb')&&document.activeElement) document.activeElement.blur(); ghost(root,m,X,k); SW=0; paint(); if(k==='down'&&RY>=0&&(rt=$('.rt'))) rt.scrollTop=RY; LST=at; }
 function paint(){ var pb=$('.pbox'), py=pb&&at!=='o-record'?pb.scrollTop:0, r=ST[at](), chat; m.className=r[0]; m.innerHTML=r[1]; X.hidden=r[0][0]==='f'; chat=/^rm/.test(r[0]); root.classList.toggle('chat',chat); if(meta) meta.content=chat?'#084fa8':'#0a6fe6'; if(at!=='o-record'&&(pb=$('.pbox'))) pb.scrollTop=py; trays(); bar(); grow(); newest(); }
 /* a chat opens on the newest message, and stays there while its pictures arrive, unless they've scrolled */
 var put0=0;
 m.addEventListener('load',function(e){ var c=$('.rt'); if(c&&e.target.matches('.med img')&&Math.abs(c.scrollTop-put0)<2) newest(); },true);
 function newest(){ var c=/ tk/.test(m.className)&&$('.rt'); if(!c) return; var L=c.querySelectorAll('.ln2'), z=L[L.length-1], d=innerWidth>999&&z.matches('.vm')?44:24, y=c.scrollTop+z.getBoundingClientRect().top-c.getBoundingClientRect().top-d, ri=c.querySelector('.ri'), sh=y+c.clientHeight-c.scrollHeight; if(d===44&&sh>0) ri.style.paddingBottom=parseFloat(getComputedStyle(ri).paddingBottom)+sh+'px'; c.scrollTop=y; put0=c.scrollTop; }
 /* the gold never covers the cost: as it reaches the number, the number goes, and only theirs is left */
 function bar(){ var g=$('.br'); if(!g) return; var b=g.querySelector('b'), e=g.getBoundingClientRect(), t=e.left+e.width*parseFloat(g.dataset.w)/100; b.style.visibility=t+8>=b.getBoundingClientRect().left?'hidden':''; }
 /* the reply box grows as they type, up to six lines (fewer on a very short screen), then it scrolls. What they were reading stays where it was */
 function grow(){ var t=$('.cp textarea'); if(!t) return; var c=$('.rt'), end=c.scrollHeight-c.scrollTop-c.clientHeight, y=t.scrollTop, g=getComputedStyle(t), l=parseFloat(g.lineHeight), p=parseFloat(g.paddingTop)+parseFloat(g.paddingBottom); t.style.height=''; var min=t.offsetHeight, max=p+l*Math.max(3,Math.min(6,Math.floor(root.clientHeight*.24/l))); t.style.overflowY='hidden'; var need=t.scrollHeight; t.style.height=Math.max(min,Math.min(need,max))+'px'; t.style.overflowY=need>max+1?'auto':'hidden'; t.scrollTop=t.selectionEnd===t.value.length?t.scrollHeight:y; c.scrollTop=c.scrollHeight-c.clientHeight-end; }
 function tname(a){ return a.st?a.st:a.type==='audio'?'Voice note, '+clock(a.len):a.type==='video'&&a.len?clock(a.len):a.name; }
 function trays(){ var w=$('.trays'); if(!w) return; w.innerHTML=D.media.length?'<div class="tray">'+D.media.map(function(a,i){ var n=esc(tname(a)); return '<div class="at'+(a.key&&a.type==='video'?' up':'')+'">'+(a.type==='image'?'<img src="'+esc(a.url)+'" alt="'+esc(a.name)+'">':a.type==='video'&&a.url?'<video src="'+esc(a.url)+'#t=0.1" muted playsinline preload="metadata"></video><span data-t="'+i+'">'+n+'</span>':a.type==='embed'?'<img src="'+esc(a.img||'')+'" alt=""><span>'+n+'</span>':'<span>'+n+'</span>')+(a.bad?'<button type="button" class="ag" data-again="'+i+'">Try again</button>':'')+'<button type="button" class="rmv" data-rm="'+i+'" aria-label="Remove '+(a.type==='video'?'the video':n)+'">\u00d7</button></div>'; }).join('')+'</div>':''; [].forEach.call(w.querySelectorAll('.at img[src=""]'),function(i){ i.remove(); }); grow(); }
 function keep(){ var t=$('textarea'); if(t&&at!=='o-decline') D.text=t.value; }
 function put(a){ D.media.push(a); sure(0); trays(); var t=$('.tray'); if(t){ t.scrollLeft=t.scrollWidth; if(D.media.length===1) unfold(t); } }
 function drop(){ var d=D; D={text:'',media:[]}; toss(d.media); }
 /* a reply can't be edited, withdrawn or followed by another, so Send asks once. Typing again, or Cancel, puts Send back */
 var sureAt=0; function sure(on){ var n=$('.sn'); if(!n||tl.on()) return; n.innerHTML=on?'<button type="button" class="lo" data-sure="0">Cancel</button><button type="button" class="go" data-send="reply">Confirm send</button>':SND; if(on) sureAt=Date.now(); }
 function bars(){ var b=$('.cp .bar'); if(!b) return; b.innerHTML=own()?OT:ADD+SEE; $('.sn').innerHTML=SND; grow(); }

 /* ---- getting about. Screens inside a chat go in the browser's own history, so Back closes them first ---- */
 function url(e){ var u=new URL(location.href), as=u.searchParams.get('as'), g=['gallery','s'].map(function(k){ return [k,u.searchParams.get(k)]; }); if(g[0][1]) return location.href; u.search=''; u.searchParams.set('flow','question'); if(id) u.searchParams.set('req',id); if(e) u.searchParams.set('edit','1'); if(as) u.searchParams.set('as',as); return u.href; }
 function show(k){ var f=at; if(k==='edit'&&f!=='sees'){ drop(); D={text:MS[0].t,media:MS[0].a.slice()}; } else if(f==='edit'&&!SUB[k]) drop(); if(k==='o-record'){ PS=['home']; PY=[0]; } from=f; at=k; draw(); m.focus({preventScroll:true}); }
 function open(k){ keep(); history.pushState({aq:k},'',url(k==='edit')); show(k); }
 function shut(){ if(history.state&&history.state.aq) history.back(); else { history.replaceState(null,'',url()); show(base()); } }
 function back(s){ var k=s&&s.aq; keep(); if(tl.on()) tl.off(true); [].forEach.call(root.querySelectorAll('.su:not(.off)'),function(e){ e.bye(); }); show(SUB[k]&&fits(k)?k:base()); }
 function to(k){ if(busy) return; if(tl.on()&&tl.close(function(){ to(k); })) return;
  if(k==='home') o.home(); else if(k==='fresh') o.fresh(); else if(k==='retry') start(); else if(k==='back') shut(); else if(k==='withdraw'){ if(Date.now()-SW>500) withdraw(); } else if(k==='decline') decline(); else open(k); }

 /* ---- doing things ---- */
 function lock(b,t){ busy=true; b.style.width=b.offsetWidth+'px'; b.style.flex='none'; b.dataset.was=b.textContent; b.textContent=t; b.disabled=true; var x=$('textarea'); if(x) x.readOnly=true; }
 function free(b){ busy=false; if(dead||!b.isConnected) return; b.style.width=b.style.flex=''; b.textContent=b.dataset.was; b.disabled=false; var x=$('textarea'); if(x) x.readOnly=false; if(b.closest('.sn')) $('.sn').innerHTML=SND; }
 async function pack(){ var out=[]; for(var i=0;i<D.media.length;i++){ var a=D.media[i]; if(a.raw){ out.push(a.raw); continue; } if(!a.out){ var r=(await Comments.uploadMedia(a.key))[0]; if(!r||!r.url) throw 0; a.out={type:a.type,url:r.url,name:a.type==='audio'?'Voice note '+clock(a.len):a.name}; if(a.type==='audio'){ a.out.mime=a.mime; a.out.duration=Math.round(a.len); } } out.push(a.out); } return out; }
 async function send(k,b){ keep(); var t=$('textarea'), txt=D.text.trim(); if(!txt&&!D.media.length){ if(k!=='reply') t.placeholder='Write your question, or attach a photo or file.'; t.focus(); return; }
  if(D.media.some(function(a){ return a.bad; })){ o.toast('Your video didn\u2019t upload. Try it again, or remove it.'); sure(0); return; }
  if(D.media.some(function(a){ return a.st; })){ o.toast('Your video is still uploading. You can send this as soon as it\u2019s done.'); sure(0); return; }
  lock(b,k==='edit'?'Saving':'Sending'); var d=D, media, r;
  try{ if(!await o.ready()){ free(b); return; } media=await pack(); }catch(e){ if(!dead) o.toast(/MB|too large/i.test(e&&e.message||'')?e.message:'An attachment didn\u2019t upload. Please try again.'); free(b); return; }
  try{ r=k==='ask'?await o.ask(txt,media):k==='edit'?await o.save(id,txt,media):await o.reply(id,txt,media,own()); }catch(e){ r={err:'That didn\u2019t send. Please try again.'}; }
  if(!r.err) d.media.forEach(function(a){ a.sent=true; if(a.key) Comments.clearState(a.key); });
  if(dead){ if(!r.err) o.after(); return; }
  if(!r.err) o.quiet();
  if(r.err){ o.toast(r.err); free(b); if(r.poor) show('short'); else if(r.stale) await again2(); return; }
  busy=false; if(k==='ask'){ id=r.id; history.replaceState(null,'',url()); take({id:id,email:o.me,kind:'question',status:'open',cost:o.cost,body:{text:txt,media:media},messages:[],created_at:new Date().toISOString()}); D={text:'',media:[]}; fresh=true; at='wait'; draw(calm()?false:true); fresh=false; m.focus({preventScroll:true}); return; }
  if(k==='edit'){ R.body={text:txt,media:media}; take(R); shut(); return; }
  D={text:'',media:[]}; var row=await o.row(id).catch(function(){}); if(dead) return; if(!row||!(row.messages||[]).length||row.messages.length<=(R.messages||[]).length){ row=R; row.messages=(MS.length>1&&!(R.messages||[]).length?[{from:'owner',text:MS[1].t,media:MS[1].a.map(function(a){ return a.raw; }),at:MS[1].at}]:R.messages||[]).concat({from:own()?'owner':'member',text:txt,media:media,at:new Date().toISOString()}); if(own()) row.status='delivered'; }
  take(row); await shapes(); if(dead) return; at=base(); draw(true); var nw=$('.rt')&&[].slice.call($('.rt').querySelectorAll('.ln2')).pop(); rose(nw); m.focus({preventScroll:true}); }
 async function again2(){ var row=await o.row(id).catch(function(){}); if(dead||!row) return; take(row); await shapes(); if(!dead){ if(SUB[at]) shut(); else show(base()); } }
 async function withdraw(){ var b=$('[data-go=withdraw]'), r; lock(b,'Withdrawing'); try{ r=await o.withdraw(id); }catch(e){ r={err:'That didn\u2019t withdraw. Please try again.'}; } if(dead){ if(!r.err) o.after(); return; } if(r.err){ o.toast(r.err); free(b); if(r.stale) again2(); return; } busy=false; R.status='cancelled'; mine=true; show('withdrawn'); }
 async function decline(){ var t=$('textarea'), w=t.value.trim(), b=$('[data-go=decline]'), r; lock(b,'Declining'); try{ r=await o.decline(id,w); }catch(e){ r={err:'That didn\u2019t go through. Please try again.'}; } if(dead) return; if(r.err){ o.toast(r.err,6000); free(b); if(r.stale) again2(); return; } busy=false; drop(); mine=true; R.status='cancelled'; R.response={declined:true,text:w}; take(R); shut(); }

 /* ---- Matt's tools, and picking photos and files ---- */
 var tl=(function(){ var cur=null;
  function off(now){ if(!cur) return; clearInterval(cur.iv); if(cur.rec&&cur.rec.state!=='inactive'){ cur.rec.onstop=null; cur.rec.stop(); } if(cur.stream) cur.stream.getTracks().forEach(function(t){ t.stop(); }); if(cur.ctx) cur.ctx.close(); if(cur.el) (function(e){ e.classList.add('bye'); e.inert=true; e.querySelectorAll('video').forEach(function(v){ v.pause(); }); setTimeout(function(){ e.remove(); },now||calm()?0:290); })(cur.el); cur=null; root.classList.remove('taping'); }
  function two(a,b){ $('.sn').innerHTML='<button type="button" class="lo" data-tool="'+a[0]+'">'+a[1]+'</button><button type="button" class="go" data-tool="'+b[0]+'">'+b[1]+'</button>'; }

  /* voice: the timer takes the place of the buttons, Cancel and Stop take the place of Send */
  function voice(){ keep(); off(); cur={k:'voice'}; var me=cur; $('.cp .bar').innerHTML='<div class="tb" role="status"><span>Starting your microphone</span></div>'; two(['cancel','Cancel'],['stop','Stop']); $('.sn .go').disabled=true;
   listen({audio:true}).then(function(s){ if(cur!==me){ s.getTracks().forEach(function(t){ t.stop(); }); return; } me.stream=s; var c=[], r=me.rec=recorder(s,['audio/mp4;codecs=mp4a.40.2','audio/mp4','audio/webm;codecs=opus','audio/webm']); r.ondataavailable=function(e){ if(e.data.size) c.push(e.data); };
     r.onstop=function(){ var len=me.len, save=me.save, then=me.then, b=new Blob(c,{type:r.mimeType}); if(cur===me) off(); if(dead) return; bars(); if(save&&b.size){ var f=named(b,'voice'), a={type:'audio',name:'Voice note',url:URL.createObjectURL(b),len:len,mime:f.type,key:'aqq-'+(++nth)}; tcHandleFile({files:[f],value:''},a.key); put(a); } if(then) then(); };
     $('.cp .bar').innerHTML='<div class="tb"><i class="dot"></i><b class="tm">0:00</b><span class="lv" aria-hidden="true">'+Array(25).join('<u></u>')+'</span></div>'; $('.sn .go').disabled=false; $('.sn .go').focus(); me.t0=Date.now(); r.start();
     var U=[].slice.call(m.querySelectorAll('.lv u')), an, buf, H=U.map(function(){ return 0; }); try{ me.ctx=new (window.AudioContext||window.webkitAudioContext)(); an=me.ctx.createAnalyser(); an.fftSize=512; buf=new Uint8Array(512); me.ctx.createMediaStreamSource(s).connect(an); }catch(e){}
     me.iv=setInterval(function(){ me.len=(Date.now()-me.t0)/1e3; var t=$('.tb .tm'); if(t) t.textContent=clock(me.len); if(an){ an.getByteTimeDomainData(buf); var p=0; for(var i=0;i<512;i++) p=Math.max(p,Math.abs(buf[i]-128)); H.push(Math.min(1,p/70)); H.shift(); U.forEach(function(u,k){ u.style.height=(4+26*H[k])+'px'; }); } },90);
   }).catch(function(e){ if(cur!==me) return; $('.cp .bar').innerHTML='<div class="tb" role="alert"><span>'+why(e)+'</span></div>'; two(['cancel','Cancel'],['voice','Try again']); }); }
  function endVoice(save,then){ var c=cur; c.len=c.t0?(Date.now()-c.t0)/1e3:0; c.save=save; c.then=then; clearInterval(c.iv); if(c.rec&&c.rec.state!=='inactive') c.rec.stop(); else { off(); bars(); if(then) then(); } }

  function link(){ keep(); off(); cur={k:'link'}; $('.cp .bar').innerHTML='<div class="tb li"><input type="url" inputmode="url" autocomplete="off" spellcheck="false" aria-label="YouTube or Vimeo link" placeholder="Paste a YouTube or Vimeo link"><p role="alert"></p></div>'; two(['cancel','Cancel'],['add','Add link']); var i=$('.li input'); i.focus(); i.onkeydown=function(e){ if(e.key==='Enter'){ e.preventDefault(); add(); } }; i.oninput=function(){ $('.li p').textContent=''; }; }
  function add(){ var i=$('.li input'), a=parse(i.value); if(!a){ $('.li p').textContent=i.value.trim()?'That\u2019s not a YouTube or Vimeo link.':''; i.focus(); return; } if(full()) return; off(); bars(); put(a); }

  /* recording a video: opens over the chat, so on desktop their practice stays beside it */
  function video(){ keep(); off(); var e=document.createElement('div'); e.className='vr'; e.setAttribute('role','dialog'); e.setAttribute('aria-label','Record a video'); e.innerHTML='<div class="vs"><video autoplay muted playsinline></video><p role="status"></p><span class="vt" hidden><i class="dot"></i><b class="tm">0:00</b></span></div><div class="vk"></div><div class="vn"></div>'; m.appendChild(e); root.classList.add('taping'); cur={k:'video',el:e}; start(); }
  function vb(h){ cur.el.querySelector('.vn').innerHTML=h; var g=cur.el.querySelector('.vn .go'); if(g) g.focus(); }
  function vm2(t){ var p=cur.el.querySelector('.vs p'); p.textContent=t||''; p.hidden=!t; }
  function start(cam,mic){ var me=cur; cam=me.cam=cam||me.cam; mic=me.mic=mic||me.mic; var v=me.el.querySelector('video'); me.step='wait'; if(me.stream) me.stream.getTracks().forEach(function(t){ t.stop(); }); v.controls=false; v.muted=true; v.autoplay=true; v.className='me'; v.removeAttribute('src'); vm2('Starting your camera'); vb('<button type="button" class="lo" data-tool="cancel">Cancel</button><button type="button" class="go" disabled>Record</button>');
   var up=innerHeight>innerWidth, vid={width:{ideal:up?720:1280},height:{ideal:up?1280:720}}; if(cam) vid.deviceId={exact:cam}; else vid.facingMode='user';
   listen({video:vid,audio:mic?{deviceId:{exact:mic}}:true}).then(function(s){ if(cur!==me){ s.getTracks().forEach(function(t){ t.stop(); }); return; } me.stream=s; v.srcObject=s; v.onloadedmetadata=size; vm2(''); me.step='ready'; vb('<button type="button" class="lo" data-tool="cancel">Cancel</button><button type="button" class="go" data-tool="rec">Record</button>'); pick(s); })
    .catch(function(x){ if(cur!==me) return; me.cam=me.mic=0; me.step='err'; vm2(why(x,true)); vb('<button type="button" class="lo" data-tool="cancel">Cancel</button><button type="button" class="go" data-tool="again">Try again</button>'); }); }
  function size(){ var v=cur&&cur.el&&cur.el.querySelector('video'); if(v&&v.videoWidth) cur.el.querySelector('.vs').style.setProperty('--r',v.videoWidth/v.videoHeight); }
  function pick(s){ var me=cur, k=me.el.querySelector('.vk'); navigator.mediaDevices.enumerateDevices().then(function(L){ if(cur!==me) return; function sel(kind,label,tr){ var A=L.filter(function(d){ return d.kind===kind&&d.deviceId; }), on=tr&&tr.getSettings().deviceId; return A.length>1?'<select aria-label="'+label+'" data-dev="'+kind+'">'+A.map(function(d,i){ return '<option value="'+esc(d.deviceId)+'"'+(d.deviceId===on?' selected':'')+'>'+esc(d.label||label+' '+(i+1))+'</option>'; }).join('')+'</select>':''; }
    k.classList.remove('off'); k.innerHTML=sel('videoinput','Camera',s.getVideoTracks()[0])+sel('audioinput','Microphone',s.getAudioTracks()[0]); k.onchange=function(){ var c=k.querySelector('[data-dev=videoinput]'), a=k.querySelector('[data-dev=audioinput]'); start(c&&c.value,a&&a.value); }; }).catch(function(){}); }
  function record(){ var me=cur; me.ask=0; var c=[], r=me.rec=recorder(me.stream,['video/mp4;codecs=avc1.42E01F,mp4a.40.2','video/mp4','video/webm']), tm=me.el.querySelector('.vt'); r.ondataavailable=function(e){ if(e.data.size) c.push(e.data); };
   r.onstop=function(){ if(cur!==me) return; clearInterval(me.iv); me.stream.getTracks().forEach(function(t){ t.stop(); }); tm.hidden=true; me.step='done'; me.blob=new Blob(c,{type:r.mimeType}); me.url=URL.createObjectURL(me.blob); var v=me.el.querySelector('video'); v.srcObject=null; v.className=''; v.autoplay=false; v.muted=false; v.controls=true; v.src=me.url; whole(v); v.onloadedmetadata=size; vb('<button type="button" class="lo" data-tool="again">Record again</button><button type="button" class="go" data-tool="use">Use this video</button>'); };
   me.el.querySelector('.vk').classList.add('off'); me.step='rec'; me.t0=Date.now(); tm.hidden=false; tm.querySelector('b').textContent='0:00'; r.start(1000); me.iv=setInterval(function(){ me.len=(Date.now()-me.t0)/1e3; tm.querySelector('b').textContent=clock(me.len); },250); vb('<button type="button" class="go" data-tool="stopv">Stop</button>'); }
  function use(){ if(full()) return; var v=cur.el.querySelector('video'), a={type:'video',name:'Your video',url:cur.url,file:named(cur.blob,'recording'),w:v.videoWidth||16,h:v.videoHeight||9,len:cur.len}; off(); film(a); }

  function click(b){ var t=b.dataset.tool; if(/^(voice|video|link)$/.test(t)&&full()) return; if(t==='voice') voice(); else if(t==='video') video(); else if(t==='link') link(); else if(t==='stop') endVoice(true); else if(t==='add') add(); else if(t==='rec') record(); else if(t==='stopv'){ if(cur.rec.state!=='inactive') cur.rec.stop(); } else if(t==='again') start(); else if(t==='use') use(); else if(t==='toss') off(); else if(t==='cancel'){ if(cur.k==='voice') endVoice(false); else { var v=cur.k==='video'; off(); if(!v) bars(); } } }
  /* the cross closes the tool that's open before it closes the chat; a recording that's running is stopped and kept */
  function close(then){ if(!cur) return false; if(cur.k==='voice') endVoice(true,then); else if(cur.k==='video'&&cur.step==='rec') cur.rec.stop(); else if(cur.k==='video'&&cur.step==='done'&&!cur.ask){ cur.ask=1; cur.el.querySelector('video').pause(); vb('<button type="button" class="lo" data-tool="toss">Delete it</button><button type="button" class="go" data-tool="use">Use this video</button>'); } else { var v=cur.k==='video'; off(); if(!v) bars(); if(then) then(); } return true; }
  return { off:off, click:click, close:close, on:function(){ return cur&&cur.k; } }; })();

 function full(){ if(D.media.length<MAX) return false; o.toast('You can attach up to '+MAX+' things to one message.'); return true; }
 function film(a){ a.key='aqq-'+(++nth); a.tell=function(){ if(dead) return; if(a.bad||!a.st) trays(); else { var i=D.media.indexOf(a), s=i>-1&&$('[data-t="'+i+'"]'); if(s) s.textContent=tname(a); } }; lift(a); put(a); }
 async function picked(i){ var L=[].slice.call(i.files), d=D; i.value=''; keep(); for(var n=0;n<L.length;n++){ var f=L[n]; if(full()) return; var k='aqq-'+(++nth), a;
   if(/^video\//.test(f.type)){ if(!own()){ o.toast('You can send photos and files, but not videos.'); continue; } a={type:'video',name:f.name,url:URL.createObjectURL(f),file:f}; var z=await dims(a.url); a.w=z.w; a.h=z.h; a.len=z.len; if(dead||d!==D) return; film(a); continue; }
   if(f.size>500*1048576){ o.toast('\u201c'+f.name+'\u201d is too big. Files can be up to 500 MB.'); continue; }
   if(/^image\//.test(f.type)){ await tcHandleImage({files:[f],value:''},k); var x=Comments.readMedia(k)[0]; if(!x) continue; a=await drawn(x.url)?{type:'image',url:x.url,name:x.name,key:k}:{type:'file',name:f.name,key:k}; } /* a photo this browser can't draw still goes, as a file */
   else { tcHandleFile({files:[f],value:''},k); a={type:'file',name:f.name,key:k}; }
   if(dead||d!==D){ toss([a]); return; } put(a); } }

 /* ---- playing ---- */
 function hush(but){ [].forEach.call(root.querySelectorAll('audio,video,mux-player'),function(x){ if(x!==but&&!x.paused) x.pause(); }); }
 function play(b){ var w=b.parentNode, i=b.querySelector('img'); import(MUX).then(function(){ if(!b.isConnected) return; hush(); var p=document.createElement('mux-player'); p.setAttribute('playback-id',b.dataset.play); p.setAttribute('stream-type','on-demand'); p.setAttribute('accent-color','#0a6fe6'); p.setAttribute('playsinline',''); if(i) p.setAttribute('poster',i.src); var g=function(){ if(p.paused) p.play().catch(function(){}); }; p.addEventListener('loadedmetadata',g,{once:true}); p.addEventListener('canplay',g,{once:true}); p.addEventListener('play',function(){ hush(p); }); w.replaceChildren(p); p.focus(); g(); },function(){ o.toast('The video didn\u2019t load. Please try again.'); }); }
 function playAu(b){ var w=b.parentNode, a=w.querySelector('audio'), len=+b.dataset.len, u=w.querySelector('u'), t=w.querySelector('b'); if(!a.dataset.on){ a.dataset.on=1; a.ontimeupdate=function(){ var L=isFinite(a.duration)&&a.duration?a.duration:len||1; u.style.width=Math.min(100,a.currentTime/L*100)+'%'; t.textContent=clock(a.currentTime); }; a.onplay=a.onpause=function(){ b.innerHTML=a.paused?PLAY:STOP; b.setAttribute('aria-label',a.paused?'Play the voice note':'Pause the voice note'); }; a.onended=function(){ u.style.width=0; t.textContent=clock(len||a.duration); }; }
  hush(a); if(a.paused) a.play().catch(function(){ o.toast('The voice note didn\u2019t play. Please try again.'); }); else a.pause(); }
 /* a photo or a PDF slides up over the page */
 var SH=sheets(root,m,X,function(on){ if(meta) meta.content=root.classList.contains('chat')?(on?'#04244c':'#084fa8'):on?'#053268':'#0a6fe6'; }); once(root,'textarea,input,.vd');
 function see(i){ hush(); SH.look(i.src,i.alt); }

 /* ---- listening ---- */
 m.addEventListener('click',function(e){ if(e.target.matches('.med img')){ see(e.target); return; } var pd=e.target.closest('a.fl'); if(pd&&/\.pdf($|\?)/i.test(pd.textContent+' '+pd.getAttribute('href'))&&!e.metaKey&&!e.ctrlKey){ e.preventDefault(); hush(); SH.read(pd.dataset.u,pd.textContent); return; } var b=e.target.closest('button'); if(!b||busy) return; var d=b.dataset;
  if(d.pn) pgo(d.pn); else if(d.pback) pgo(); else if(d.tool) tl.click(b); else if(d.au) playAu(b); else if(d.play) play(b); else if(tl.on()&&(d.rm||d.send)) return;
  else if(d.rm){ keep(); sure(0); var gone=D.media[+d.rm], out=function(){ var i=D.media.indexOf(gone); if(i<0) return; toss(D.media.splice(i,1)); trays(); }; if(D.media.length===1) fold($('.tray'),out); else out(); } else if(d.again){ var a=D.media[+d.again]; lift(a); trays(); }
  else if(d.p){ keep(); var f=root.querySelector('[data-in='+d.p+']'); if(d.p==='file') f.accept=DOCS[own()?'o':'m']; f.click(); }
  else if(d.ask){ if(d.ask==='1') askw(); else unask(); }
  else if(d.sure){ var tx=$('.cp textarea'); if(d.sure==='0'){ sure(0); $('.sn .go').focus(); } else if(!tx.value.trim()&&!D.media.length) tx.focus(); else { sure(1); $('.sn .go').focus(); } }
  else if(d.send){ if(d.send==='reply'&&Date.now()-sureAt<500) return; /* a double tap on Send doesn't confirm it */ send(d.send,b); } else if(d.go) to(d.go); });
 m.addEventListener('keydown',function(e){ if((e.key==='Enter'||e.key===' ')&&e.target.matches('.med img')){ e.preventDefault(); see(e.target); } });
 m.addEventListener('input',function(e){ if(e.target.closest('.cp')&&e.target.tagName==='TEXTAREA'){ grow(); if(!tl.on()&&$('.sn .lo')) sure(0); } });
 /* a still that far in may not exist on a very short video; metadata gives a voice note its length when the message didn't */
 m.addEventListener('error',function(e){ var i=e.target; if(i.matches&&i.matches('.pl img')&&/time=/.test(i.src)) i.src=i.src.replace('time=2&',''); },true);
 m.addEventListener('loadedmetadata',function(e){ var a=e.target; if(a.tagName!=='AUDIO'||!isFinite(a.duration)) return; var w=a.parentNode, b=w.querySelector('button'); if(!+b.dataset.len){ b.dataset.len=a.duration; if(!a.dataset.on) w.querySelector('b').textContent=clock(a.duration); } },true);
 [].forEach.call(root.querySelectorAll('input[type=file]'),function(i){ i.onchange=function(){ picked(i); }; });
 X.onclick=function(){ if(tl.close()) return; if(at==='edit'&&!busy) shut(); else o.home(); };
 function drafted(){ var t=$('textarea'); return !!(t&&t.value.trim())||D.media.length>0; }
 function key(e){ if(e.key!=='Escape'||e.defaultPrevented||root.querySelector('.su')) return; if(SW) unask(); else if(tl.on()) tl.close(); else if(at==='sees'||at==='how'||at==='o-record') shut(); else if(!drafted()&&!busy) X.onclick(); }
 var vv=window.visualViewport;
 /* the phone's keyboard: the screen takes the space that's left above it */
 function fit(){ var c=$('.rt'), end=c?c.scrollHeight-c.scrollTop-c.clientHeight:0, k=vv?Math.round(Math.max(innerHeight,document.documentElement.clientHeight)-vv.height):0, on=k>100&&vv.scale<1.05; root.style.top=on?vv.offsetTop+'px':''; root.style.height=on?vv.height+'px':''; root.classList.toggle('kb',on); if(c&&on) c.scrollTop=c.scrollHeight-c.clientHeight-end; bar(); grow(); }
 addEventListener('keydown',key); addEventListener('resize',fit); if(vv){ vv.addEventListener('resize',fit); vv.addEventListener('scroll',fit); }
 if(document.fonts) document.fonts.ready.then(function(){ if(!dead){ bar(); grow(); } });
 /* the hours left go down while it's open; when they run out the reply box goes, unless they're in the middle of writing */
 var tick=setInterval(function(){ if(at!=='replied'&&at!=='o-sent') return; var h=$('.hn'); if(left()>0){ if(h) h.innerHTML=leftLine(); return; } if(busy||tl.on()||drafted()) return; at=base(); var c=$('.cp'); if(c) c.outerHTML=own()?note(shutLine()):again(); if(h){ if(own()) h.remove(); else h.textContent=shutLine(); } },20000);

 /* ---- they can change it or take it back while he is writing. It simply happens, and he is told ---- */
 var LOOK=0; async function look9(){ if(LOOK||busy||dead||document.hidden||!own()||!(at==='o-answer'||base()==='o-answer')) return; LOOK=1; var w=await o.row(id).catch(function(){}); LOOK=0; if(!busy&&!dead&&base()==='o-answer') moved(w); }
 function moved(w){ if(!w||dead||!R) return false;
  if(w.status!==R.status||(w.messages||[]).length!==(R.messages||[]).length){ var g=w.status==='cancelled'&&(w.response||{}).withdrawn; tl.off(true); [].forEach.call(root.querySelectorAll('.su:not(.off)'),function(e){ e.bye(); }); drop(); take(w); if(SUB[at]) history.replaceState(null,'',url()); at=base(); draw(); shapes(); o.toast(g?N+' withdrew this while you were writing.':w.status==='cancelled'?'This one has been closed.':'This has already been answered.',6000); return true; }
  if(JSON.stringify(w.body)!==JSON.stringify(R.body)){ take(w); if(at==='o-answer'){ var a=$('.rt .ln2'); if(a){ a.outerHTML=said(MS[0],0,{}); rose($('.rt .ln2')); } } shapes(); o.toast(N+' has just edited this. You\u2019re looking at the new version.',6000); return true; } return false; }
 var tock=setInterval(look9,20000); document.addEventListener('visibilitychange',look9); addEventListener('focus',look9);

 /* ---- opening ---- */
 function pic(u,v,c){ if(!web(u)) return Promise.resolve(); return drawn(u).then(function(k){ if(k&&!dead){ root.style.setProperty(v,'url("'+encodeURI(decodeURI(u)).replace(/"/g,'%22')+'")'); if(c) root.classList.add(c); } }).catch(function(){}); }
 function shapes(){ var L=[]; MS.forEach(function(x){ x.a.forEach(function(a){ if(a.type==='image') L.push(drawn(a.url)); if(a.type==='video'&&!(a.w&&a.h&&a.len)) L.push(info(a.id).then(function(d){ if(!d) return; a.w=a.w||d.w; a.h=a.h||d.h; a.len=a.len||d.len; if(dead) return; [].forEach.call(m.querySelectorAll('[data-vid="'+a.id+'"]'),function(e){ if(a.w&&a.h) e.style.setProperty('--r',a.w/a.h); var s=e.querySelector('.pl span'); if(s&&a.len) s.textContent=clock(a.len); }); })); }); }); return L.length?soon(Promise.all(L),1500):Promise.resolve(); }
 function practice(e){ o.practice(e).then(function(r){ if(dead) return; RAW=r; if(own()){ PM=AQPanel.model(r); var b=$('.pbox'); if(b) b.innerHTML=rec(); } else if(at==='sees') $('.full').innerHTML=AQSees.html(r); }); }
 async function start(){ lostIt=false; var ty=type(); at='load'; draw(); if(!id){ await ty; if(dead) return; at=base(); draw(); m.focus({preventScroll:true}); o.who(null).then(function(w){ name(w); pic(w.matt||MATT,'--matt'); pic(w.pic,'--them','pic'); }); practice(o.me); return; }
  var r=await o.row(id).catch(function(){ return null; }); if(dead) return; if(!r){ lostIt=true; at='lost'; draw(); return; } if(r.kind!=='question'){ o.other(r); return; }
  R=r; var w=await o.who(r.email); if(dead) return; name(w); take(r); practice(r.email); await ty; await soon(Promise.all([pic(w.matt||MATT,'--matt'),pic(w.pic,'--them','pic'),shapes()]),1500); if(dead) return;
  at=o.edit&&fits('edit')?'edit':''; if(at){ at=''; show('edit'); } else { if(history.state&&history.state.aq||o.edit) history.replaceState(null,'',url()); show(base()); } }
 function name(w){ var n=String(w.name||'').trim(), f=n.split(/\s+/)[0]||'Someone'; N=esc(f); I=esc((Array.from(n)[0]||'?').toUpperCase()); }
 start();

 return { id:function(){ return id; }, back:back, end:function(){ dead=true; clearInterval(tick); clearInterval(tock); document.removeEventListener('visibilitychange',look9); removeEventListener('focus',look9); tl.off(true); if(!busy) toss(D.media); removeEventListener('keydown',key); removeEventListener('resize',fit); if(vv){ vv.removeEventListener('resize',fit); vv.removeEventListener('scroll',fit); } if(meta) meta.content=was; root.remove(); } };
 }
 var cur=null;
 return { mount:function(o){ if(cur) cur.end(); cur=make(o); }, unmount:function(){ if(cur){ cur.end(); cur=null; } },
  /* Back and Forward inside the question that's already open; false means it isn't, so draw it from the start */
  back:function(id,s){ if(!cur||cur.id()!==id) return false; cur.back(s); return true; }, parse:parse, read:readAll,
  /* what the recording page (ask-feedback.js) shares with this one */
  kit:{ esc:plain, clock:clock, web:web, words:words, svg:svg, ago:ago, info:info, lift:lift, toss:toss, dims:dims, drawn:drawn, soon:soon, type:type, why:why, listen:listen, recorder:recorder, named:named, whole:whole, pages:pages, sheets:sheets, once:once, save:save, ghost:ghost, fold:fold, unfold:unfold, rose:rose, DOCS:DOCS, MATT:MATT, MUX:MUX, ALLOW:ALLOW, PLAY:PLAY, STOP:STOP, CROSS:CROSS, DAY2:DAY2, MAX:MAX, key:function(){ return 'aqq-'+(++nth); } } };
})();
window.AskQuestion=AskQuestion; window.AQSees=AQSees; window.AQPanel=AQPanel;
})();
