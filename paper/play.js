(function play(){
const scenes=[
[2,"dinner","还记得那次朋友聚餐吗？<br>一桌人，我老是忍不住看你。","那你怎么没说？","♡"],
[2,"dinner","心动归心动，嘴上是一句没敢说。<br>还以为咱俩就那一面了。","谁能想到呢"],
[3,0,"六月，我去你公司那边上班。<br>一抬头，怎么是你？","偷偷乐了好久","♡"],
[3,0,"那顿饭之后，我还以为没下文了。<br>结果，咱俩在同一层上班。","这回不能再怂了","♡"],
[3,1,"朋友也在旁边敲边鼓。<br>6 月 24 日，终于加上了你的微信。","约你吃顿饭","♡"],
[3,"love0","那顿饭，你、我、你闺蜜，三个人。<br>我一个劲儿找话题，生怕冷场。","其实我藏了点小心思"],
[3,"june","骑车骑得屁股疼。到了你家贴车衣，<br>我反倒一点都不着急。","怎么还没贴完呀？"],
[3,"june","心里一直在盘算：再剩一小块就好了。<br>贴慢一点，就能多待一会儿。","承认吧，不想走","♡"],
[4,2,"那晚散步，你聊起想找什么样的人。<br>我一边听，一边给自己打分：悬。","越听越没底"],
[4,"love1","那会儿是真有点泄气。<br>好不容易又遇见你，不会又要错过吧。","谁知道后来……"],
[4,"love2","后来我们真在一起了。在家抱着你，<br>我还是觉得不太真实。","我偷偷想……","♡"],
[4,"love2","前阵子还觉得自己没戏，<br>现在你已经是我的女朋友了。","可我还没好好表白呢"],
[4,"love3","带你挑金镯子，你跟店员认真砍价。<br>我在旁边困得直点头。","困归困……","Zzz"],
[4,"love3","我就一个念想：她喜欢，就买。<br>她是我的未来，我会把最好的都给她。","还欠你一句喜欢"],
[4,3,"7 月 24 日，西餐厅。<br>花和小熊到了，欠你的那句喜欢也补上了。","抱抱小熊","♡"],
[5,4,"搬来和你住，我把电脑也搬来了。<br>以前下班，我能坐在它前面一晚上。","电脑有话说","？"],
[5,"home0","电脑还是天天开，游戏倒是玩得少了。<br>在沙发上跟你聊着聊着，就该睡了。","偶尔还是想打两把"],
[6,"sept0","在一起才两个月，我就张罗着带你回家。<br>那会儿觉得，就是你了。","可临出发前……"],
[6,"sept1","因为家里的一些习俗，我们吵了一架。<br>吵完才发现，很多事我根本没想过。","那天我说……"],
[6,"sept2","“要不，还是别回去了吧。”<br>这句话说出口，我自己心里也没底。","我一直在想……"],
[6,"sept2","我是不是想得太简单了？<br>结婚这件事，我真的准备好了吗？<br>那一次，我们差点就分开。","还好……"],
[6,"sept3","很多事我还没想明白。<br>但有一件事很清楚：我不想和你分开。","还好，我们和好了","♡"],
[7,"family0","家里人带你逛街、买衣服、包红包。<br>看你跟我一大家子坐在一起，我很开心。","轮到我去你家了"],
[7,"october","头一回喂猪，桶刚拎起来，<br>那两只已经急得直哼哼。","下一样我也没干过"],
[7,"farm0","连杀鸡都让我赶上了。<br>这趟下来，我算不算长了点本事？","来，搭把手"],
[7,"farm1","搬东西我来。<br>……这个放哪儿来着？","往上瞧瞧"],
[7,"farm2","屋顶也得擦？<br>行，你帮我看着，哪儿没擦干净说一声。","还有扇窗"],
[7,"farm3","玻璃擦好了。<br>现在看得见我了没？","收工喽"],
[7,"family0","我爸妈喜欢你，你爸妈也认可我。<br>两边都点了头，我心里踏实多了。","咱们回家","♡"],
[8,"home3","你爸爸来上海看病，姐姐妹妹也来了。<br>咱们租的小屋，一下子住满了人。","后来，爸爸住院了"],
[8,"care0","你们姐妹几个轮流守在床边。<br>白天黑夜连着熬，我看着都累。","我也去陪你"],
[8,"care1","给你带饭了。<br>先吃两口热的，我在这儿陪你。","夜深了"],
[8,"care2","你守着爸爸，我陪着你。<br>困了就靠一会儿，别硬撑。","爸爸想回家了"],
[8,"care3","回家前，我们推着爸爸出去转了转。<br>东方明珠下那张合照，还记得吗？","把这张照片收好"],
[8,"care3","送爸爸回去以后，<br>听到病情稳下来，我们才松了口气。","回到咱们的小日子"],
[8.5,"daily0","以前上班走神，想的是晚上玩什么。<br>现在嘛……","猜猜我在想谁"],
[8.5,"daily1","“今天家里做什么好吃的？”<br>下班那一路，越想越饿。","我回来啦！"],
[8.5,"daily2","你做饭，我洗碗。<br>还剩三个，帮忙擦一下？","洗好啦"],
[8.5,"daily3","周末轮到我掌勺。<br>尝一口，给个评价？","大厨等你打分"],
[8.5,"life0","当然，也有互相嫌弃的时候。<br>“大臭宝。”　“大臭宝子。”","哼，不理你了"],
[8.5,"life1","嘴上说不理你，<br>过一会儿就偷偷看你消气没有。","喂，抱一下嘛"],
[8.5,"life2","刚才还一人坐沙发一头。<br>这会儿又挤到一块儿了。","再抱一会儿","♡"],
[8.5,"life3","有时候什么也不说，就这么坐着。<br>我居然一点也不觉得无聊。","后来有一天……"],
[9,"winter0","记不清是谁先提起的了。<br>聊着聊着，话题就跑到结婚上去了。","等一下……"],
[9,"winter1","我还没反应过来，<br>钻戒已经买好了。","然后呢？"],
[9,"home2","过年前订婚的事也定了。<br>我们开始跟两边家里商量日子。","真要结婚啦！"],
[9,"winter2","九月还在担心自己没准备好。<br>现在看，要学的东西还有不少。","可我知道……"],
[9,"life3","以后一起吃饭、洗碗、商量大小事。<br>这些平常事，我想都和你一起做。","翻到 12 月 9 日","♡"],
[9,7,"给你过生日那天，<br>稀里糊涂地，就把婚求了。","又是我这个大臭宝"],
[9,"family2","后来我们又吵了一架。<br>明明坐得很近，谁也不先开口。","咱俩聊聊吧"],
[9,"family3","吵完和好，还是这样抱着最踏实。","抱紧一点","♡"],
[9,"calendar","从 6 月 24 日认识那天算起，<br>到今天，刚好半年。","翻翻这半年"],
[9,"flash","6 月 24 日认识，7 月 24 日在一起。<br>到十二月，又刚好赶上平安夜。","还真挺巧"],
[9,"winter3","半周年快乐。<br>明天，是我们一起过的第一个圣诞节。","平安夜快乐 ♡","♡"],
[9,"cover","这半年，我攒了不少照片和故事。<br>要不要翻翻看？","打开回忆相册"]
]
const feed=scenes.findIndex(s=>s[1]==='october')

function sheet(img){

 const tile=Number(img.slice(-1))
 return 'background-image:url(paper/'+img.slice(0,-1)+'.png);background-size:204% 204%;background-position:'+tile%2*100+'% '+Math.floor(tile/2)*100+'%'
}
const original=go,oldPic=pic
pic=(i,photo=false)=>{let s=oldPic([0,1,3,4,5,1,6,7,8][i],photo).replace('photos/'+[0,1,3,4,5,1,6,7,8][i]+'.jpg','photos/'+i+'.jpg');if(i===4)return s.replace('background-position:',sheet('sept3')+';--pos:');if(i===6)return s.replace('background-position:',sheet('care3')+';--pos:');return i===0||i===1||i===5?s.replace('background-position:',`background-image:url(paper/${i===0?'dinner':i===1?'june':'october'}.png);background-size:cover;background-position:center!important;--pos:`):s}

// The artwork is kept at its native ratio. Only the image layer moves.
const reduce=matchMedia('(prefers-reduced-motion: reduce)')
const sections=[[0,'初见','那顿饭'],[2,'六月','又见面了'],[8,'七月','小熊和鲜花'],[15,'八月','搬家啦'],[17,'九月','没准备好的事'],[22,'十月','见家长'],[29,'十一月','医院那几天'],[35,'日常','一起过日子'],[43,'十二月','挑日子'],[51,'半周年','平安夜快乐']]
const pictures=new Map()
function source(key){
 if(typeof key==='number')return 'stories.png'
 if(key==='calendar')return ''
 if(key==='flash')return 'paper/dinner.png'
 return 'paper/'+key.replace(/\d$/,'')+'.png'
}
function preload(key){
 const path=source(key)
 if(!path)return Promise.resolve()
 if(!pictures.has(path)){
  const image=new Image()
  image.src=path
  pictures.set(path,image.decode().catch(()=>{}))
 }
 return pictures.get(path)
}
function paint(key){
 if(key==='calendar')return 'background:none'
 if(typeof key==='number')return 'background-image:url(stories.png);background-size:306% 306%;background-position:'+key%3*50+'% '+Math.floor(key/3)*50+'%'
 if(/\d$/.test(key))return sheet(key)
 return 'background:url('+source(key)+') center/cover'
}
let active=-1,request=0,farthest=0
const NAV_COOLDOWN=650
let navLockedUntil=0
function nudge(){
 const root=main.querySelector('.journey')
 if(!root)return
 const tip=root.querySelector('.hint')
 const task=root.querySelector('.action button:not(:disabled)')
 if(task)move(task,[{scale:1},{scale:1.15},{scale:1}],400)
 move(tip,[{translate:'0'},{translate:'-5px'},{translate:'5px'},{translate:'0'}],350)
}
function contents(){
 dlg.innerHTML='<div class="route"><h2>我们的半年</h2>'+sections.map(([i,m,t],k)=>'<button data-start="'+i+'" class="'+(i<=active&&(sections[k+1]?.[0]??55)>active?'current':'')+'"><b>'+m+'</b> '+t+' <span>›</span></button>').join('')+'<button data-start="55"><b>相册</b> 回忆收藏馆 <span>›</span></button></div><button class="cta" onclick="dlg.close()">继续看</button>'
 dlg.querySelectorAll('[data-start]').forEach(item=>{
 const target=Number(item.dataset.start)
 item.disabled=target>farthest
 if(item.disabled)item.querySelector('span').textContent='未解锁'
 else item.onclick=()=>{dlg.close();frameAt(target)}
})
 dlg.showModal()
}
function move(el,frames,duration=530,delay=0){
 if(reduce.matches||!el)return
 return el.animate(frames,{duration,delay,fill:'backwards',easing:'cubic-bezier(.19,.78,.22,1)'})
}
function sparkle(box,x=50,y=50,glyph='♥'){
 if(reduce.matches)return
 for(let k=0;k<10;k++){
  const dot=document.createElement('span'),a=k*.628,r=34+Math.random()*65
  dot.className='spark'
  dot.textContent=k%3?glyph:'✦'
  dot.style.cssText='left:'+x+'%;top:'+y+'%;color:'+['#ffda71','#fff6cd','#e94351'][k%3]
  box.append(dot)
  const anim=dot.animate([{opacity:0,transform:'scale(.15)'},{opacity:1,offset:.2},{opacity:0,transform:'translate('+Math.cos(a)*r+'px,'+(Math.sin(a)*r-32)+'px) rotate('+Math.round(Math.cos(a)*60)+'deg)'}],{duration:700+Math.random()*350,easing:'ease-out'})
  anim.onfinish=()=>dot.remove()
 }
}
function chime(){
 if(!playing||!ctx)return
 ;[659,988].forEach((hz,k)=>{
  const t=ctx.currentTime+k*.085,o=ctx.createOscillator(),g=ctx.createGain()
  o.frequency.value=hz;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.023,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+.43)
  o.connect(g).connect(ctx.destination);o.start(t);o.stop(t+.46)
 })
}
function animateScene(root,i,key,direction,same){
 const art=root.querySelector('.art'),view=root.querySelector('.view')
 const calm=i>=17&&i<=21||i>=29&&i<=32
 if(!same&&i!==34)move(view,[{transform:'translateX('+direction*5+'%) scale(1.02)'},{transform:'none'}],calm?820:630)
 move(root.querySelector('.copy'),[{opacity:0,transform:'translateY(10px)'},{opacity:1,transform:'translateY(0)'}],430,80)
 if(key!=='calendar'&&key!=='flash'&&!reduce.matches){
  const zoom=same?1.075:1.025
  art.animate([{transform:'scale('+(same?1.025:1)+')'},{transform:'scale('+zoom+')'}],{duration:same?1600:5200,fill:'forwards',easing:'ease-out'})
 }
 if([0,1,5,31,36,38].includes(i)){
  const steam=document.createElement('div')
  steam.className='steam';steam.innerHTML='<b></b><b></b><b></b>'
  steam.style.cssText='left:'+(i===31?45:50)+'%;top:'+(i===31?47:62)+'%'
  view.append(steam)
 }
 if([8,9,32,42,51,52,53].includes(i)){
  for(let j=0;j<10;j++){
   const glint=document.createElement('span');glint.className='glint'
   glint.style.cssText='left:'+Math.random()*100+'%;top:'+Math.random()*46+'%;animation-delay:-'+Math.random()*4+'s'
   view.append(glint)
  }
 }
 if(i===12)root.querySelector('.float').classList.add('sleepy')
 if(i===34)move(view,[{opacity:.4,transform:'scale(1.03)'},{opacity:1,transform:'rotate(-3deg) scale(.87)'}],750)
 if(i===54)root.classList.add('lastGift')
 if(i===53||i===54)document.body.classList.add('xmas')
 if(key==='calendar'){
  art.innerHTML='<div class="datebook"><small>2026</small><b>6 月</b><strong>24</strong><span>加上微信</span></div>'
  let m=6
  timer=setInterval(()=>{
   if(++m===12)clearInterval(timer)
   art.querySelector('b').textContent=m+' 月'
   art.querySelector('span').textContent=m===12?'正式认识半年啦！':'♡'
   move(art.querySelector('.datebook'),[{opacity:.3,transform:'translateY(-6px)'},{opacity:1,transform:'none'}],270)
  },410)
 }
 if(key==='flash'){
  const shots=['dinner','june','love2','home0','family0','care3','daily3','winter2']
  shots.forEach(preload)
  let j=0
  timer=setInterval(()=>{
   const prev=art.cloneNode(false)
   view.append(prev)
   art.style.cssText=paint(shots[++j%shots.length])
   const a=move(prev,[{opacity:1},{opacity:0}],580)
   if(a)a.onfinish=()=>prev.remove();else prev.remove()
  },1450)
 }
}

function interact(root,i){
 const view=root.querySelector('.view'),words=root.querySelector('.copy'),forward=root.querySelector('.forward'),hint=root.querySelector('.hint')
 function prompt(text){
  root.classList.add('playing')
  hint.textContent=text
  forward.hidden=true;forward.disabled=true
 }
 function done(line,x=50,y=60,symbol='♥'){
  root.classList.remove('playing');forward.disabled=false;forward.hidden=false
  root.querySelector('.action')?.remove()
  hint.textContent='轻点画面继续'
  if(line)words.innerHTML=line
  forward.textContent=scenes[i][3]
  sparkle(view,x,y,symbol);chime()
  move(words,[{opacity:.25,transform:'translateY(6px)'},{opacity:1,transform:'none'}],350)
 }
 function add(html){
  const a=document.createElement('div');a.className='action';a.innerHTML=html;view.append(a);return a
 }
 const moments={
  0:[21,76,'戳戳小熊','其实那会儿，我就已经有点稀罕你了，<br>就那么一点，才没有很多。'],
  4:[50,75,'通过好友申请','已经是好友啦！<br>大臭宝正在输入……'],
  12:[51,84,'再砍一点','你在认真砍价，我在认真犯困。'],
  14:[50,84,'收下鲜花','你好，女朋友。'],
  15:[46,64,'听电脑吐槽','“说好把我搬来一起玩的呢？”'],
  23:[49,22,'撒一把大豆','慢点儿吃，还有呢！'],

  31:[49,82,'接过饭盒','先吃，趁热。<br>我在这儿，慢慢吃。'],
  33:[50,85,'拍张合照',''],
  48:[44,84,'吹蜡烛','生日快乐。<br>还有件事想跟你说……']
 }
 if(i===27){
  prompt('在玻璃上来回擦一擦，看看小兔')
  const fog=add('<button class="mist" aria-label="擦亮窗户">擦一擦 ✦</button>').firstChild
  let pct=0, x=0, y=0
  function clean(delta){
   if(!fog.isConnected)return
   pct=Math.min(1,pct+delta)
   fog.style.opacity=1-pct*.8
   if(pct===1)done('玻璃擦亮了。<br>那头看得见我吗？',74,40,'✦')
  }
  fog.onpointerdown=e=>{x=e.clientX;y=e.clientY;fog.setPointerCapture(e.pointerId)}
  fog.onpointermove=e=>{if(fog.hasPointerCapture(e.pointerId)){clean(Math.hypot(e.clientX-x,e.clientY-y)/view.clientWidth);x=e.clientX;y=e.clientY}}
  fog.onclick=()=>clean(.5)
 }else if(moments[i]){
  const [x,y,label,response]=moments[i]
  let taps=0
  const marker=add('<button class="hot"><span>✦</span>'+label+'</button>').firstChild
  marker.style.cssText='left:'+x+'%;top:'+y+'%'
  prompt('轻点画面里的「'+label+'」')
  marker.onclick=()=>{
   if(i===12&&++taps<3){
    chime()
    marker.textContent=taps===1?'再省一点！':'最后一次，真的！'
    words.innerHTML=taps===1?'才砍完第一轮，<br>我的眼皮已经开始打架。':'砍好了没……<br>我再眯一小会儿。'
    marker.style.left=taps===1?'70%':'42%'
    hint.textContent='再点一次，看看大臭宝醒了没'
    return
   }
   if(i===33){root.classList.remove('playing');marker.disabled=true;const flash=add('');flash.classList.add('expose');chime();setTimeout(()=>{if(active===i)frameAt(i+1,true)},350);return}
   if(i===23&&++taps===1){
   chime();sparkle(view,43,78,'●');marker.textContent='还有一只呢！';marker.style.left='71%'
   words.innerHTML='左边那只吃上了。<br>右边那只急得快跳进槽里了。'
   hint.textContent='再给另一只小猪撒一把大豆'
   return
  }
  if(i===23&&!reduce.matches)for(let j=0;j<19;j++){
    const grain=document.createElement('span');grain.className='grain';view.append(grain)
    const anim=move(grain,[{transform:'translate(0,0)'},{transform:'translate('+(Math.random()-.5)*120+'px, '+view.clientHeight*.25+'px) rotate(240deg)',opacity:0}],650,Math.random()*300)
    anim.onfinish=()=>grain.remove()
   }
   if(i===48)move(artOf(view),[{filter:'brightness(1.4)'},{filter:'brightness(.7)'},{filter:'none'}],900)
   done(response,x,y,[27,48,23].includes(i)?'✦':'♥')
  }
 }else if(i===6||i===40){
  const hug=i===40
  prompt(hug?'把小熊拖到小兔身边':'向右滑动，帮小熊贴车衣')
  const rail=add('<div class="rail"><button aria-label="'+(hug?'抱抱小兔':'贴车衣')+'">'+(hug?'🐻':'➜')+'</button><span>'+(hug?'抱一下嘛':'慢慢贴')+'</span><b>'+(hug?'🐰':'🚲')+'</b></div>').firstChild
  const knob=rail.firstChild
  let anchor=0,travel=0,dragged=false
  function finish(){if(hug){root.classList.remove("playing");chime();frameAt(i+1,true)}else done('贴好啦！<br>哎，怎么这么快就贴完了？')}
  knob.onpointerdown=e=>{anchor=e.clientX;travel=0;dragged=false;knob.setPointerCapture(e.pointerId)}
  knob.onpointermove=e=>{
   if(!knob.hasPointerCapture(e.pointerId))return
   travel=Math.max(0,Math.min(1,(e.clientX-anchor)/(rail.clientWidth-knob.offsetWidth-10)))
   dragged ||= travel>.04
   knob.style.translate=travel*(rail.clientWidth-knob.offsetWidth-10)+'px'
   rail.style.setProperty('--fill',travel*100+'%')
  }
  knob.onpointerup=()=>{if(travel>.74)finish();else{knob.style.translate='0';rail.style.setProperty('--fill','0%')}}
  knob.onpointercancel=()=>{knob.style.translate='0';rail.style.setProperty('--fill','0%')}
  knob.onclick=e=>{if(!dragged||e.detail===0)finish()}
 }else if(i===37){
  prompt('依次轻点，洗好三个盘子')
  const plates=add([1,2,3].map(j=>'<button class="dish" aria-label="洗第'+j+'个盘子">🍽</button>').join(''))
  plates.querySelectorAll('button').forEach(b=>{b.onclick=()=>{b.disabled=true;b.textContent='✦';chime()
   const count=plates.querySelectorAll(':disabled').length
   hint.textContent='洗干净啦　'+count+' / 3'
   if(count===3){done('洗好了。<br>来验收，亮不亮？',50,77,'✦');forward.textContent='验收合格 ✓'}
  }})
 }else if(i===38){
  prompt('尝一口，给大厨打个分')
  add('<button>好吃！</button><button>再练练</button>').querySelectorAll('button').forEach((b,j)=>b.onclick=()=>{
   done(j?'收到！下个周末再露一手。':'那下次还给你做！');forward.textContent='吃饱啦'
  })
 }
}
function artOf(view){return view.querySelector('.art')}

window.frameAt=async function(i,force=false){
 if(i>active&&(main.querySelector('.journey.playing:not(.leaving)')||i>Math.max(farthest,active+1))){nudge();return}
 if(!force&&Date.now()<navLockedUntil)return
 if(i<0)return go(0)
 if(i>=scenes.length)return go(10)
 navLockedUntil=Date.now()+NAV_COOLDOWN
 const token=++request
 const [n,key,caption,label,effect]=scenes[i]
 await preload(key)
 if(token!==request)return
 const previous=main.querySelector('.stage'),same=key===scenes[active]?.[1],dir=i<active?-1:1
 clearInterval(timer)
 farthest=Math.max(farthest,i);active=i;page=n;document.body.className='theatre'
 const root=document.createElement('div')
 root.className='stage journey'
 const chapter=i>=51?'12 月 24 日':n===8.5?'我们的小日子':n===2?'初见':key===0?'再见 · 心动':chapters[n-2][0]
 const step=i>=feed&&i<feed+5?'  ·  '+(i-feed+1)+'/5':''
 const tall=['june','october','cover'].includes(key)
 root.innerHTML='<div class="topbar"><button class="menu" aria-label="章节目录">☰　'+chapter+step+'</button><span>'+String(i+1).padStart(2,'0')+' / 55</span></div>'+
 '<div class="view '+(tall?'portrait':'')+(i===34?' keepsake':'')+'"><div class="art" style="'+paint(key)+'"></div>'+(effect?'<span class="float">'+effect+'</span>':'')+'</div>'+
 '<div class="dialogue"><div class="copy" aria-live="polite">'+caption+'</div><div class="hint">轻点画面继续　·　左右滑动切换</div><div class="nav">'+btn(i?'‹ 上一幕':'‹ 封面','frameAt('+(i-1)+')','back')+btn(label,'frameAt('+(i+1)+')','forward')+'</div></div>'
 root.style.setProperty('--percent',(i+1)/scenes.length*100+'%')
 root.querySelector('.menu').onclick=contents
 const view=root.querySelector('.view')
 let start=null
 view.onpointerdown=e=>{if(!e.target.closest('.action')){view.setPointerCapture(e.pointerId);start=[e.clientX,e.clientY]}}
 view.onpointercancel=()=>start=null
 view.onpointerup=e=>{
  if(!start)return
  const dx=e.clientX-start[0],dy=e.clientY-start[1]
  start=null
  if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.2)frameAt(i+(dx>0?-1:1))
  else if(Math.hypot(dx,dy)<14){
   if(root.classList.contains('playing')){move(view.querySelector('.action button'),[{scale:'1'},{scale:'1.13'},{scale:'1'}],420);return}
   frameAt(i+1)
  }
 }
 main.replaceChildren(root)
 navLockedUntil=Date.now()+NAV_COOLDOWN
 scrollTo(0,0)
 animateScene(root,i,key,dir,same)
 interact(root,i)
 if(previous&&!reduce.matches){
  previous.inert=true
  previous.classList.add('leaving')
  main.append(previous)
  const out=move(previous,[{opacity:1},{opacity:0}],same?300:480)
  out.onfinish=()=>previous.remove()
 }
 for(const scene of scenes.slice(i+1,i+3))preload(scene[1])
}

go=function(n,force=false){
 if(n>0&&n<10)return frameAt(n===9?scenes.length-1:n===1?0:scenes.findIndex(s=>s[0]===n))
 if(!force&&Date.now()<navLockedUntil)return
 navLockedUntil=Date.now()+NAV_COOLDOWN
 request++;clearInterval(timer)
 if(n>9){
  if(n===10){farthest=55}
  active=-1;original(n)
  if(n===10){

   main.querySelector("h2").insertAdjacentHTML("afterend","<p>6 月 24 日 — 12 月 24 日 · 刚好半年</p>")
  }
  return
 }
 page=n;active=-1;farthest=0;resetEve();document.body.className='theatre xmas';scrollTo(0,0)
 main.innerHTML='<div class="stage"><button class="front" aria-label="拆开平安夜礼物" onclick="go(1);song(true)"><span class="eveCover"><em>✦　12 · 24　✦</em>宝子，<br>平安夜快乐！</span></button></div>'
 preload('dinner')
}
document.addEventListener('keydown',e=>{
 if(active<0||dlg.open)return
 if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();frameAt(active+(e.key==='ArrowRight'?1:-1))}
})
go(0)
navLockedUntil=0
})()
