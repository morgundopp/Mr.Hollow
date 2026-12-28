/* Live rooms over Supabase Realtime broadcast. No tables, no sign-in, nothing stored. */
{const CFG={url:'https://dmqokvdbcfjvptneufby.supabase.co',key:'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRtcW9rdmRiY2ZqdnB0bmV1ZmJ5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTgyNTAzNjksImV4cCI6MjExMzgyNjM2OX0.6NAe6V429aTO9Nyqmms-jQF6lwlT2jNhQU53mLWZ8UU'};
const id=Math.random().toString(36).slice(2)+Date.now().toString(36);
let sb;const client=()=>sb??=supabase.createClient(CFG.url,CFG.key,{auth:{persistSession:false,autoRefreshToken:false},realtime:{params:{eventsPerSecond:12}}});
const stub={peers:()=>[],presence:async()=>{},onPeers:()=>()=>{}};
function join(name){return new Promise((ok,no)=>{
 const ps=new Map(),ls=new Set();let mine={},last='',sent=0,done=false,open=false;
 const ch=client().channel(name,{config:{broadcast:{self:false,ack:false}}});
 const snap=()=>[...ps.values()],fire=()=>ls.forEach(f=>f({peers:snap()}));
 const put=(p,d)=>{ps.set(p,{peer:p,sameTab:p===id,isMe:p===id,kind:'viewer',guest:false,by:null,presence:d,updatedAt:Date.now()});fire()};
 const push=()=>{if(!open)return;const n=Date.now(),{hb,...r}=mine,k=JSON.stringify(r);if(n-sent<160||k===last&&n-sent<1000)return;last=k;sent=n;ch.send({type:'broadcast',event:'s',payload:{p:id,d:mine}})};
 const bye=()=>{if(open)ch.send({type:'broadcast',event:'bye',payload:{p:id}})};
 ch.on('broadcast',{event:'s'},({payload:m})=>{if(m&&typeof m.p==='string'&&m.p!==id&&m.d&&typeof m.d==='object'&&(ps.has(m.p)||ps.size<12))put(m.p,m.d)});
 ch.on('broadcast',{event:'bye'},({payload:m})=>{if(m&&m.p!==id&&ps.delete(m.p))fire()});
 const tick=setInterval(()=>{push();let c=0;for(const[k,p]of ps)if(k!==id&&Date.now()-p.updatedAt>12000){ps.delete(k);c=1}if(c)fire()},170);
 addEventListener('pagehide',bye);
 const stop=()=>{clearInterval(tick);removeEventListener('pagehide',bye);open=false;client().removeChannel(ch)};
 const R={name,peers:snap,onPeers:f=>{ls.add(f);queueMicrotask(()=>f({peers:snap()}));return()=>ls.delete(f)},
  presence:async d=>{for(const k in d)d[k]===null?delete mine[k]:mine[k]=d[k];mine={...mine};put(id,mine);push()},
  leave:async()=>{bye();ls.clear();setTimeout(stop,150)}};
 put(id,{});const to=setTimeout(()=>{if(!done){done=true;stop();no(Error('timeout'))}},10000);
 ch.subscribe(s=>{open=s==='SUBSCRIBED';if(open&&!done){done=true;clearTimeout(to);ok(R)}});
})}
window.claude={use:async n=>n==='room'?{...stub,join}:null};window.HH_WEB=true}
