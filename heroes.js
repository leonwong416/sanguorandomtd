{
// 编号, 名字, 品级, 技能, 一句话
const H=`LvBu,吕布,神,无双,一戟扫一片。最爱一个人站，旁边只欢迎貂蝉。
DiaoChan,貂蝉,神,倾城,迷住敌人，让他们掉头往回走。
GuanYu,关羽,神,斩将,打倒几名敌人后，下一刀必斩。
ZhugeLiang,诸葛亮,神,八阵图,在地上布阵，进来的敌人又慢又疼。
CaoCao,曹操,神,奸雄,专挑血少的打，亲手打倒的多给粮草。
LiuBei,刘备,神,仁德,有他在，全场武将都更强。
SimaYi,司马懿,神,隐忍,先忍着，时间一到，变成你卡组里的一名武将。
CaiWenji,蔡文姬,神,胡笳,琴声一响，身边的武将打得又快又狠。
HuaTuo,华佗,神,五禽戏,拖到谁身上，就变成谁。
LvMeng,吕蒙,神,士别三日,每合成一次，场上所有吕蒙都变强。
ZhaoYun,赵云,传说,七进七出,出枪极快，打着打着连刺七下。
ZhangFei,张飞,传说,咆哮,一声大吼，把敌人震退、震晕。
MaChao,马超,传说,铁骑,盯着同一个人打，越打越快。
HuangZhong,黄忠,传说,老当益壮,守得越久，他越厉害。
SunCe,孙策,传说,小霸王,每一波刚开始时，出手特别快。
ZhouYu,周瑜,传说,火烧赤壁,火越叠越旺，烧到敌人倒下。
SunQuan,孙权,传说,制衡,把自己让出去，帮别的武将升一星。
XiahouDun,夏侯惇,传说,刚烈,拔箭怒斩，护甲也挡不住。
DianWei,典韦,传说,古之恶来,打倒的敌人越多，力气越大。
XuChu,许褚,传说,虎痴,往路上扔巨石，砸人又挡路。
ZhenJi,甄姬,传说,洛神,越打越冷，把敌人冻住。
SunShangxiang,孙尚香,传说,弓腰姬,箭会弹到旁边的敌人，专克骑兵。
ZhangLiao,张辽,传说,八百破阵,八名骑兵冲进敌阵，敌人越多越强。
PangTong,庞统,传说,铁索连环,把敌人锁在一起，打一个，疼三个。
GuoJia,郭嘉,传说,遗计,隔一阵喊一声，全场一起加快。
LuXun,陆逊,传说,火烧连营,着火的敌人倒下，火会传给旁边的人。
ZhangJiao,张角,传说,黄天落雷,全场落雷，劈中就麻住。
DaQiao,大乔,传说,国色,全场伤害提升，双数星的武将提升更多。
XiaoQiao,小乔,传说,天香,全场攻速提升，单数星的武将提升更多。
LiuShan,刘禅,传说,乐不思蜀,不打仗，只管种粮草。
GanNing,甘宁,传说,百骑劫营,合成时帮队友升星，或者让对手降星。
WeiYan,魏延,传说,子午谷,有机会把敌人直接送回起点。
MengHuo,孟获,传说,七擒七纵,合成了他，又多来一名武将。
HuangYueying,黄月英,传说,诸葛连弩,一口气连射十箭。诸葛亮在，两人都更快。
QuYi,麴义,传说,先登死士,站在一起的麴义越多，伤害越高。
LuSu,鲁肃,史诗,联盟,有他在，召唤更便宜。
HuangGai,黄盖,史诗,苦肉计,合成时引来一个带粮的小怪，打倒就有粮。
JiangWei,姜维,史诗,继志,隔几下来一次横扫。诸葛亮在场，他更强。
DongZhuo,董卓,史诗,暴虐,敌人快不行了，他直接了结。
TaishiCi,太史慈,史诗,神射,一次射几箭，打几个不同的敌人。
YuanShao,袁绍,史诗,四世三公,有他在，召唤有机会直接出两星。
XiahouYuan,夏侯渊,史诗,神速,全场出手最快的弓。
XuHuang,徐晃,稀有,断粮,敌人被减速、冻住或打晕时，伤害更高。
CaoRen,曹仁,稀有,拒马守城,在路上摆拒马，拦住敌人。
ZhangHe,张郃,稀有,巧变,每次都换人打，第一下最疼。
XunYu,荀彧,稀有,驱虎吞狼,让两个敌人自己打起来。
YanYan,严颜,稀有,断头将军,专打血最多的敌人。
ZhouTai,周泰,稀有,愈战愈勇,站着站着，自己就升星。
GongsunZan,公孙瓒,稀有,白马义从,场上骑将越多，他越快。
ZhangXiu,张绣,稀有,百鸟朝凤,隔几下，一枪刺中三个。
ChenGong,陈宫,稀有,明策,场上武将种类越多，他越强。
ZuoCi,左慈,稀有,移形换影,和同星的武将互换位置。`.split('\n').map(l=>{const [id,n,t,s,...d]=l.split(',');return{id,n,t,s,d:d.join(',')}});
const order=H.map(h=>h.id).slice().sort((a,b)=>a<b?-1:1); // 小图拼在 gen/all.webp，每行 13 个，按编号字母排
const $=i=>document.getElementById(i),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const tiers=['全部','神','传说','史诗','稀有'];
$('chips').innerHTML=tiers.map((t,i)=>`<button type="button" aria-pressed="${!i}" data-t="${t}">${t}</button>`).join('');
$('grid').innerHTML=H.map(h=>{const k=order.indexOf(h.id);return `<button type="button" id="g-${h.id}" data-id="${h.id}" data-t="${h.t}" aria-label="${h.n}" style="--x:${k%13};--y:${k/13|0}"><i></i><span>${h.n}</span></button>`}).join('');
const show=id=>{const h=H.find(x=>x.id===id);$('hImg').src=`gen/${id}.webp`;$('hImg').alt=h.n;$('hName').textContent=h.n;$('hName').classList.toggle('plain',/[惇彧郃]/.test(h.n));$('hTier').textContent=h.t;$('hTier').dataset.t=h.t;$('hSkill').textContent=h.s;$('hText').textContent=h.d;
 for(const b of $('grid').children)b.setAttribute('aria-pressed',b.dataset.id===id);
 if(!still)$('hImg').animate([{transform:'translateY(18px) scale(.94)'},{transform:'none'}],{duration:260,easing:'ease-out'})};
$('grid').addEventListener('click',e=>{const b=e.target.closest('button');if(b){show(b.dataset.id);if(on)say()}});
$('chips').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;for(const c of $('chips').children)c.setAttribute('aria-pressed',c===b);
 let first;for(const g of $('grid').children){g.hidden=b.dataset.t!=='全部'&&g.dataset.t!==b.dataset.t;if(!g.hidden&&!first)first=g}$('grid').scrollLeft=0;show(first.dataset.id)});
$('slices').addEventListener('click',e=>{const a=e.target.closest('a');if(a){$('chips').children[0].click();show(a.dataset.h);if(on)say()}});
show('LvBu');
// 计谋：编号, 名字, 颜色, 解释, 冷却秒数, 只在对战。影片里第 i 张从 2.4 + 6.8i 秒开始
const JI=[["Fire","火计","#e2521f","全场敌人着火 4 秒，每秒掉 15% 的血。首领每秒掉 3%。",90],["Flood","水淹七军","#2f7fe0","大水把全场敌人冲回一段路，再减速 50%，持续 4 秒。",60],["Rocks","落石","#a9793f","全场敌人掉 10% 的血，还会晕 1 秒。",60],["EmptyCity","空城计","#2f7fe0","全场敌人呆住 4 秒。首领只呆 2 秒。",75],["Chain","连环计","#8d55dd","10 秒内，打中一个敌人，全场其他敌人也受 10% 伤害。",90],["Provoke","激将法","#d8341f","全体武将伤害加 30%，攻速加 30%，持续 10 秒。",75],["Arrows","草船借箭","#3f9d4e","马上拿到粮草：100 加每波 20。再万箭齐发，全场敌人掉 10% 的血，首领掉 3%。",75],["Bitter","苦肉计","#d8341f","随机一名 2 星以上的武将掉 1 星，换全体暴击率加 10%，持续 15 秒。",120],["Heal","妙手回春","#3f9d4e","城防恢复 1 点。",150],["Ambush","伏兵","#a9793f","免费召唤 2 名卡组里的武将，站到空位上。",120],["Fate","天命所归","#d8341f","随机 2 名武将各升 1 星。同一局再用，每次升 1 名。",120],["Sow","反间计","#8d55dd","10 秒内，全场敌人受到的伤害加 40%，首领的护甲也没用了。",80],["Feint","声东击西","#a9793f","把你这边血最多的 5 个小兵，送到对手的路上从头跑。首领送不走。",120,1],["Decoy","疑兵","#8d55dd","对手的路上冒出 5 个假兵。8 秒内，他的武将先打假兵。",100,1],["Wind","借东风","#e2521f","吹 12 秒。对战：他的武将攻速减 50%，弓将减 80%。合作：小兵走慢 40%，首领不受影响。",60]];
$('jl').innerHTML=JI.map(([id,n,c,d,cd,pvp])=>`<li><button type="button" style="--c:${c}"><b>${n}</b><small>${pvp?'只在对战，':''}冷却 ${cd} 秒</small><span>${d}</span></button></li>`).join('');
const jv=$('jiV'),JA=2.4,JL=6.8,jb=[...$('jl').querySelectorAll('button')];
$('jl').addEventListener('click',e=>{const k=jb.indexOf(e.target.closest('button'));if(k<0)return;const t=JA+JL*k+.05,go=()=>{jv.currentTime=t};jv.readyState?go():jv.addEventListener('loadedmetadata',go,{once:true});jv.play().catch(()=>{});
 const r=jv.getBoundingClientRect();if(r.top<0||r.bottom>innerHeight)jv.scrollIntoView({block:innerWidth>900?'nearest':'center'})});
jv.addEventListener('timeupdate',()=>{const k=Math.floor((jv.currentTime-JA)/JL);jb.forEach((b,i)=>b.setAttribute('aria-current',i===k&&jv.currentTime>0))});
// 图片和录像：快滚到才下载，看得到才播放；可以一次全部暂停
const near=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const t=e.target;t.dataset.poster?t.poster=t.dataset.poster:t.classList.add('near');near.unobserve(t)}),{rootMargin:'600px'});
document.querySelectorAll('[data-poster],#heroes').forEach(x=>near.observe(x));
const vs=document.querySelectorAll('video[data-auto]'),vis=new Set;let off=false;
if(still)vs.forEach(v=>{if(!v.classList.contains('heroV'))v.controls=true});
else{const go=v=>{!off&&vis.has(v)?v.play().catch(()=>{}):v.pause()};
const seen=new IntersectionObserver(es=>es.forEach(e=>{vis[e.isIntersecting?'add':'delete'](e.target);go(e.target);$('still').hidden=!vis.size}),{threshold:.2});vs.forEach(v=>seen.observe(v));
$('still').addEventListener('click',()=>{off=!off;$('still').textContent=off?'播放动画':'暂停动画';vs.forEach(go)})}
// 声音：默认打开。浏览器不准自动出声时，第一次点网页就开始；关掉会记住。背景音乐和影片不会同时响
const bgm=new Audio(),voice=new Audio(),film=$('filmV');let on=true,live=false;try{on=localStorage.getItem('snd')!=='off'}catch{}
bgm.preload='none';bgm.src='snd/bgm.mp3';bgm.loop=true;bgm.volume=.35;
const label=()=>{const x=on&&live;$('snd').textContent=x?'关掉声音':'打开声音';$('snd').setAttribute('aria-pressed',x)};
const tune=()=>{on&&!document.hidden&&film.paused&&jv.paused?bgm.play().then(()=>{live=true;label()}).catch(()=>{}):bgm.pause()};
const ACT=['pointerdown','pointerup','touchend','click','keydown'];
const first=e=>{if(live||!on)return ACT.forEach(t=>removeEventListener(t,first,true));if(!e.target.closest?.('#snd'))tune()};
ACT.forEach(t=>addEventListener(t,first,true));
function say(){film.pause();jv.pause();voice.src=`snd/${$('grid').querySelector('[aria-pressed=true]').dataset.id}.mp3`;voice.play().catch(()=>{})}
voice.addEventListener('play',()=>bgm.volume=.12);for(const e of['ended','pause','error'])voice.addEventListener(e,()=>bgm.volume=.35);
$('say').addEventListener('click',say);
$('snd').addEventListener('click',()=>{on=!(on&&live);if(on)live=true;try{localStorage.setItem('snd',on?'on':'off')}catch{}label();if(!on)voice.pause();tune()});
const both=()=>{document.body.classList.toggle('vp',!film.paused||!jv.paused);tune()};
for(const [v,o] of [[film,jv],[jv,film]]){v.addEventListener('play',()=>{o.pause();voice.pause();both()});for(const e of['pause','ended'])v.addEventListener(e,both)}
document.addEventListener('visibilitychange',()=>{if(document.hidden)voice.pause();tune()});
label();tune();
}
