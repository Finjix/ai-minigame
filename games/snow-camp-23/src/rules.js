import { L,T,dist,clamp,turn } from '../../snow-camp/src/config.js';
import { allowed,clear,walkRoute,freePoint } from '../../snow-camp/src/navigation.js';

// 第一项是两块冰之间的落脚点。以各自入口到首领的方向为前进方向。
export const camps=[
  [[1160,-780],[1080,-896],[1300,-735]],
  [[22,-1680],[-115,-1685],[158,-1708]],
  [[-1280,-419],[-1264,-555],[-1372,-323]],
  [[-1250,522],[-1340,410],[-1155,640]],
];
// 冰湾南边的浮冰连到鲨鱼身后。落脚范围比可见边缘略小。
export const floes=[
  [-735,-329,81],[-834,-254,83],[-967,-249,91],[-1103,-250,89],
  [-1210,-294,101],[-1300,-430,186]
];
function rearPaths(g){
  g.extraGround=(x,z)=>
    (x>=950&&x<=1330&&z>=-960&&z<=-631&&(x<1220||z> -811))||
    (g.north&&z<=-1370&&z>=-1790&&x>=-145&&x<=290)||
    (g.inlet&&x< -675&&floes.some(([a,b,r])=>Math.hypot(x-a,z-b)<r))||
    (g.glacier&&x< -798&&x>=-1410&&z>156&&z<710);
  g.detour=[...g.detour,[756,-496],[841,-677],[964,-790],[1195,-621],[1200,-854],[-58,-1308],[-75,-1150],[-44,-1420],[33,-1463],[336,-1350],
    ...floes.map(([x,z])=>[x,z]),[-831,266],[-1003,272],[-1150,363],[-1185,464]];
}
// 新救的人在岸边与冰面展开，老队员留在门内，从两侧抛射。
const ranks={
  shark:[[-435,-459],[-527,-214],[-386,-564],[-487,-97],[-636,-508],[-681,-264]],
  beast:[[-505,361],[-483,111],[-414,411],[-408,19],[-848,282],[-756,590],[-707,208],[-612,481]]
};
const direction=(a,b)=>Math.atan2(b[0]-a[0],b[1]-a[1]);
const open=(g,i)=>!i||g[L.zones[i].gate];
export const throwTime=.315,spearRange=624;
export const iceHits=4,iceInterval=.39;

export function rescue({g,hit,play}){
  // 自动赶路略快，给四次破冰动作留时间，侧闪和手动移动仍按原速度。
  const h=g.hero,autoRun=990;
  rearPaths(g);
  const s=g.rescue={cells:[],team:[],shots:0,landed:0,damage:[0,0,0,0],swing:null};
  for(const [i,group] of camps.entries()){
    for(const p of group.slice(1)){
      s.cells.push({id:s.cells.length,i,p,life:iceHits,freed:null,crack:-10});
    }
  }
  const blocked=g.blocked;
  g.blocked=(x,z)=>blocked(x,z)||
    (g.hp[0]>0&&Math.hypot(x-1010,z+499)<190)||
    (g.hp[1]>0&&Math.hypot(x-167,z+1245)<197)||
    (g.hp[3]>0&&Math.hypot(x+943,z-523)<179)||
    s.cells.some(q=>q.life&&Math.hypot(q.p[0]-x,q.p[1]-z)<58);
  let working=false,next=0;
  // 如果下一个拐点能在出手前带主角出圈，继续绕行，避免闪回怪物面前。
  function passing(a,to){
    if(!to||!a||g.target.id==='pair')return false;
    const range=dist(h.p,a.aim);
    const reach=dist(h.p,to);
    if(range>a.radius+15)return dist(to,a.aim)>a.radius+20;
    const u=Math.min(1,Math.max(0,a.impact-g.time-.046)*autoRun/(reach||1));
    return Math.hypot(h.p[0]+(to[0]-h.p[0])*u-a.aim[0],h.p[1]+(to[1]-h.p[1])*u-a.aim[1])>a.radius+15;
  }
  function route(goal){
    if(g.target?.rescue!=null&&s.cells.some(q=>q.i===g.target.rescue&&q.life))return g.target;
    if(goal.kind!=='hunt')return;
    const q=s.cells.find(q=>q.life&&open(g,q.i)&&dist(goal.p,L.zones[q.i].at)<345);
    if(q)return {id:'ice-'+q.i,kind:'hunt',rescue:q.i,p:camps[q.i][0]};
  }
  function breakIce(t,auto){
    working=false;
    if(t<T.start&&!auto&&dist(h.p,L.spawn)<.01)return;
    const near=s.cells.filter(q=>q.life&&open(g,q.i)&&dist(q.p,h.p)<=161&&
      (!auto||g.target.id==='ice-'+q.i));
    if(!near.length)return;
    // 自动玩尽量在两个冰柱之间同时破冰，手动可以选择先救单人。
    if(auto&&near.length===1&&s.cells.some(q=>q.i===near[0].i&&q.life&&q!==near[0]))return;
    working=true;
    if(t<next)return;
    next=t+iceInterval;
    h.actT=t;
    s.swing={at:t,p:[...h.p],yaw:direction(h.p,near[0].p)};
    for(const q of near){
      q.crack=t;
      if(--q.life)continue;
      q.freed=t;
      const k=s.team.length;
      const r={k,p:[...q.p],yaw:direction(q.p,h.p),phase:0,pace:0,ready:0,joined:t,
        path:[],repath:0,next:t+.36+k*.047,shot:null};
      s.team.push(r);
      q.ranger=r;
    }
    play('cut',{vol:.74,rate:1.32});
    if(near.some(q=>!q.life)){
      play('unlock',{vol:.63,rate:1.28});
      play('pop',{vol:.68,rate:1.29});
    }else play('thud',{vol:.62});
  }
  // 行军走双列，接敌时向两侧展开。窄门内用主角真正走过的位置收队。
  const trail=[[...h.p]];
  function follow(r,t,dt,enemy){
    const row=r.k>>1,side=r.k%2?1:-1;
    const along=trail[Math.min(trail.length-1,4+3*row)];
    const head=enemy?direction(h.p,enemy.at):dist(h.p,along)>48?direction(along,h.p):h.heading;
    const way=enemy?h.p:along;
    const lateral=side*(enemy?105+46*row:55),back=enemy?45+65*(row%2):0;
    const x=way[0]+lateral*Math.cos(head)-back*Math.sin(head);
    const z=way[1]-lateral*Math.sin(head)-back*Math.cos(head);
    const flank=enemy&&ranks[enemy.id]?.[r.k];
    let to=flank||[x,z];
    if(!flank && (!allowed(x,z,g)||!clear(...way,x,z,g)))to=along;
    const a=g.danger;
    if(a&&t<a.impact+.11 && t-a.start>.09 && (dist(a.aim,r.p)<a.radius+34||dist(a.aim,to)<a.radius+28)){
      if(r.warning!==a){
        const away=direction(a.aim,r.p);
        r.warning=a;
        r.side=null;
        for(const c of [0,.48,-.48,1,-1,1.51,-1.51,2.06,-2.06,Math.PI]){
          const d=a.radius+57;
          const q=[a.aim[0]+d*Math.sin(away+c),a.aim[1]+d*Math.cos(away+c)];
          if(!clear(...r.p,...q,g))continue;
          r.side=q;
          break;
        }
      }
      if(r.side)to=r.side;
    }
    if(!allowed(...r.p,g))r.p=freePoint(...r.p,g)||r.p;
    if(!clear(...r.p,...to,g)){
      if(t>=r.repath){
        r.path=walkRoute(...r.p,...to,g);
        r.repath=t+.29;
      }
      while(r.path.length && dist(r.p,r.path[0])<9)r.path.shift();
      to=r.path[0]||along;
    }
    const d=dist(r.p,to),yaw=direction(r.p,to);
    const jump=clamp((t-r.joined-.12)*6);
    const stride=Math.min(d,dt*(dist(h.p,r.p)>370?895:670)*jump);
    let dx=stride*Math.sin(yaw),dz=stride*Math.cos(yaw);
    // 同一个窄门只让一列通过，离开门后散开。
    for(const b of [h,...s.team]){
      if(b===r)continue;
      const u=r.p[0]+dx-b.p[0],v=r.p[1]+dz-b.p[1],l=Math.hypot(u,v);
      if(l<70 && l>0){
        const k=Math.min(210*dt,(70-l)*(b===h?1:.5))/l;
        dx+=k*u;dz+=k*v;
      }
    }
    const prev=r.p;
    if(clear(...prev,prev[0]+dx,prev[1]+dz,g))r.p=[prev[0]+dx,prev[1]+dz];
    else if(clear(...prev,prev[0]+stride*Math.sin(yaw),prev[1]+stride*Math.cos(yaw),g))
      r.p=[prev[0]+stride*Math.sin(yaw),prev[1]+stride*Math.cos(yaw)];
    const moved=dist(prev,r.p);
    r.phase+=moved*.032;
    r.pace+=(clamp(moved/(dt*465))-r.pace)*clamp(13*dt);
    // 阵型跟随主角，瞄准由每位猎人移动后的实际位置决定。
    let target=null,range=spearRange;
    for(const [i,zone] of L.zones.entries()){
      if(!g.hp[i]||!open(g,i))continue;
      const d=dist(r.p,zone.at);
      if(d<=range){target=i;range=d;}
    }
    r.target=target;
    const look=target!=null?direction(r.p,L.zones[target].at):moved>dt*37?direction(prev,r.p):head;
    r.yaw=turn(r.yaw,look,dt*10);
  }
  function afterCombat(t,dt,auto){
    breakIce(t,auto);
    if(dist(h.p,trail[0])>=19){trail.unshift([...h.p]);if(trail.length>18)trail.pop();}
    const formation=L.zones[g.enemy];
    for(const r of s.team){
      follow(r,t,dt,formation);
      const i=r.target,enemy=L.zones[i],aiming=i!=null;
      r.ready=clamp(r.ready+(aiming?1:-1)*dt*6);
      const a=r.shot;
      if(a&&t>=a.at+throwTime){
        r.shot=null;
        if(g.hp[a.i]){
          const before=g.hp[a.i];
          hit(a.i,1,h,true);
          s.damage[a.i]+=before-g.hp[a.i];
          s.landed++;
        }
      }
      if(!aiming || !g.hp[i] || t<r.next || r.shot || (g.danger && t<g.danger.impact && dist(r.p,g.danger.aim)<=g.danger.radius))continue;
      const [x,z]=enemy.at,yaw=direction(r.p,enemy.at);
      r.shot={i,at:t,from:[r.p[0]-23*Math.cos(yaw),r.p[1]+23*Math.sin(yaw)],
        to:[x-78*Math.sin(yaw),z-78*Math.cos(yaw)]};
      r.next=t+1.31;
      s.shots++;
      play('whoosh',{gap:.1,vol:.35,rate:1.44});
    }
  }
  // 进门时先看清首领背后的冰块。玩家接管后恢复原跟拍。
  function focus(auto){
    if(!auto && g.time>=T.start)return;
    const [x,z]=h.p;
    if(g.target?.rescue===1)return [x,0,z-137,1110];
    if(g.target?.rescue>=2)return [x-62-clamp((x+1135)/454)*157,0,z-16,1150];
    if((!s.cells[0].life&&!s.cells[1].life)||x<610||z>0)return;
    const k=clamp((926-x)/276);
    return [x+k*168,0,z-16-k*94,1080+k*50];
  }
  return {autoRun,route,afterCombat,focus,passing,working:()=>working};
}
