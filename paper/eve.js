let eve
function resetEve(){
 eve={photos:new Set(),hung:new Map(),chosen:null,lit:false,ticket:'',wish:'',sealed:true}
}
function albumHTML(){
 return '<small>OUR LITTLE ALBUM</small><h2>我们的半年</h2><p id="albumHint"></p><div class="grid">'+chapters.map(([m],i)=>btn(pic(i,true)+m,'photo('+i+')','photo')).join('')+'</div><div id="albumNext"></div>'
}
function collectPhoto(i){
 if(i!==undefined)eve.photos.add(i)
 const count=eve.photos.size
 main.querySelectorAll('.photo').forEach((el,j)=>el.classList.toggle('seen',eve.photos.has(j)))
 document.querySelector('#albumHint').textContent=count===8?'八张都翻完了。':'点开每张照片，看看背面的小纸条　'+count+' / 8'
 document.querySelector('#albumNext').innerHTML=count===8?next(11,'去挂圣诞树 →'):''
}
const memories=[
 ['🚲','六月','车衣贴完了，我没走，是故意的。'],
 ['🧸','七月','这只小熊，是表白那天的证人。'],
 ['🎮','八月','电脑说：“今晚我又要自己玩了？”'],
 ['❤','九月','吵过，闹过。还好，手还牵着。'],
 ['🏡','十月','两边爸妈都点头了。喂猪这门课，也算及格了吧？'],
 ['🍱','十一月','你陪爸爸，我陪你。记得趁热吃饭。'],
 ['★','十二月','最后一颗星，挂上去就齐了。']
]
const hooks=[[50,27],[38,42],[62,42],[25,64],[50,59],[75,64],[50,9]]
function treeHTML(){
 return '<div class="treeStage"><small>12 · 24　/　CHRISTMAS EVE</small><h2>把这半年挂上圣诞树</h2><div class="evergreen"><div class="lights"></div><div class="hooks"></div></div><div id="whisper" aria-live="polite"></div><div class="tray"></div><div id="treeNext"></div></div>'
}
function treeSound(j){
 if(!playing||!ctx)return
 const t=ctx.currentTime,o=ctx.createOscillator(),g=ctx.createGain()
 o.frequency.value=[392,440,494,523,587,659,784,988][j]
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.07,t+.02);g.gain.exponentialRampToValueAtTime(.0001,t+1)
 o.connect(g).connect(ctx.destination);o.start();o.stop(t+1)
}
function paintTree(message){
 const tree=main.querySelector('.evergreen'),n=eve.hung.size
 const used=[...eve.hung.values()]
 if(n===6)eve.chosen=6
 const star=n===6
 tree.classList.toggle('lit',eve.lit)
 tree.querySelector('.hooks').innerHTML=hooks.map(([x,y],k)=>{
   const id=eve.hung.get(k),full=id!==undefined
   return '<button style="left:'+x+'%;top:'+y+'%" class="hook '+(k===6?'star ':'')+(full?'filled':(k===6&&!star?'waiting':eve.chosen!==null?'ready':''))+'" aria-label="'+(full?memories[id][1]+'的回忆':k===6?'树顶星星':'空树枝 '+(k+1))+'" data-place="'+k+'">'+(full?memories[id][0]:k===6?'☆':'+')+'</button>'
 }).join('')
 tree.querySelectorAll('.hook').forEach(el=>el.onclick=()=>hang(+el.dataset.place))
 const tray=main.querySelector('.tray')
 tray.innerHTML=n<6?memories.slice(0,6).map(([icon,m],j)=>'<button class="piece '+(j===eve.chosen?'chosen':'')+'" data-id="'+j+'" aria-pressed="'+(j===eve.chosen)+'" '+(used.includes(j)?'disabled':'')+'><span>'+icon+'</span>'+m+'</button>').join(''):''
 tray.querySelectorAll('.piece').forEach(el=>{
   const id=+el.dataset.id
   el.onclick=()=>{eve.chosen=id;paintTree('选好了。点树上任意一个发光的圆圈。')}
   el.onpointerdown=e=>{
    if(e.button!==0)return
    el.setPointerCapture(e.pointerId)
    let ghost=null
    const start=[e.clientX,e.clientY]
    const clear=()=>{ghost?.remove();tree.classList.remove('dragging');el.onpointermove=null}
    el.onpointermove=p=>{
     if(!ghost&&Math.hypot(p.clientX-start[0],p.clientY-start[1])>8){
      ghost=document.createElement('div');ghost.className='flying';ghost.textContent=memories[id][0]
      document.body.append(ghost);tree.classList.add('dragging')
     }
     if(ghost){ghost.style.left=p.clientX+'px';ghost.style.top=p.clientY+'px'}
    }
    el.onpointercancel=clear
    el.onpointerup=p=>{
     clear();if(!ghost)return
     const rect=tree.getBoundingClientRect()
     eve.chosen=id
     const closest=hooks.map(([x,y],k)=>[k,Math.hypot(rect.x+rect.width*x/100-p.clientX,rect.y+rect.height*y/100-p.clientY)]).filter(([k])=>k<6&&!eve.hung.has(k)).sort((a,b)=>a[1]-b[1])[0]
     if(closest&&closest[1]<rect.width*.2)hang(closest[0])
     else paintTree('差一点点！再点一下亮着的圆圈就行。')
    }
   }
 })
 const msg=main.querySelector('#whisper')
 msg.innerHTML='<b>'+n+' / 7</b> '+(message||'拖动挂饰到树上，或先选挂饰再点圆圈。')
 const guide=n<6?'':star?'<button class="tipStar" onclick="hang(6)">✦　把最后一颗星放到树顶</button>':!eve.lit?btn('一起点亮圣诞树','lightUp()'):next(12,'拆开树下的信 ♡')
 main.querySelector('#treeNext').innerHTML=guide
 tree.querySelectorAll('.bulb').forEach((b,k)=>b.classList.toggle('on',eve.lit||k%7<n))
}
function hang(k){
 if(eve.hung.has(k)){
  const id=eve.hung.get(k)
  treeSound(id);pop('<h2>'+memories[id][1]+'</h2>'+pic(id+1,true)+memories[id][2])
  return
 }
 if(k===6&&eve.hung.size<6)return paintTree('星星压轴，再等等。')
 if(eve.chosen===null)return paintTree('先在下面挑一个挂饰。')
 const id=eve.chosen;eve.hung.set(k,id);eve.chosen=null
 treeSound(eve.hung.size-1);paintTree(memories[id][2])
 const el=main.querySelector('[data-place="'+k+'"]')
 if(!matchMedia('(prefers-reduced-motion:reduce)').matches)el.animate([{scale:.3,rotate:'-25deg'},{scale:1.24,rotate:'14deg'},{scale:1,rotate:'0deg'}],{duration:520})
}
function lightUp(){
 if(eve.hung.size!==7)return
  eve.lit=true;paintTree('灯亮了。这半年，都挂在树上了。')
 treeSound(7);flakes(90,true)
}
function letterHTML(){
 return '<small>Christmas Eve · 2026.12.24</small><h2>半周年快乐</h2><article>六月二十四号加上你的微信，那时候我没想过，半年后我们会坐在这儿商量订婚的日子。\n\n去你家贴车衣那阵，我总想多留一会儿。现在上班快到点，就开始猜你晚上做了什么菜。\n\n九月那次，我问过自己是不是没准备好。后来见了彼此的家人，也陪你熬过医院那几天。要学的东西还有很多，好在时间还长，我们慢慢来。\n\n明天是我们一起过的第一个圣诞节。今晚先许个愿吧：希望两边爸妈都平平安安；希望你累了，能放心靠着我睡一会儿。\n\n明年这个时候，我们再把今天翻出来看看。\n\n平安夜快乐。</article>爱你的大臭宝<br>2026 年 12 月 24 日<br>'+next(13,'把信收好，去许愿 ♡')
}
function wishHTML(){
 return '<h2>许个愿吧</h2><div id="wishTip">按住星星三秒，在心里许个愿</div><button class="heart" aria-label="长按许愿">⭐</button><p>我的愿望：明年的平安夜，我们还一起过。</p>'
}
function bonusHTML(){
 return '<small>Christmas Eve · 12.24</small><h2>平安夜快乐</h2>从六月到十二月，刚好半年。<p>🧸　♡　🐰</p><div id="bonus"></div><div id="secret"></div>'
}
function reward(){
 document.querySelector('#bonus').innerHTML='<p>挑一张券，再选一件想一起做的事。</p>'+btn(eve.ticket?'✓ 已领券':'领一张券','tickets()','glass')+' '+btn(eve.wish?'✓ 已选好':'未来清单','list()','glass')
 if(eve.wish&&eve.ticket)document.querySelector('#secret').innerHTML='<p>还有一份礼物，放在最后。</p>'+next(15,'打开最后的礼物')
}
function tickets(){
 dlg.innerHTML='<h2>兑换券</h2>选一张，找我来兑。<div class="coupons">'+['一个超长拥抱','甜品随你挑','电影你选，零食我买','下次约会我来安排','一晚上专心陪你'].map(s=>'<button>'+s+'</button>').join('')+'</div>'
 dlg.querySelectorAll('button').forEach(b=>b.onclick=()=>{eve.ticket=b.textContent;dlg.close();reward();pop('<h2>♡ '+eve.ticket+' ♡</h2>有效期：到我兑现为止。<br>截图留证，赖不掉。')})
 dlg.showModal()
}
function list(){
 pop('<h2>以后一起做的事</h2>'+['订婚','拍婚纱照','领证','办婚礼','去蜜月旅行','布置我们的家','过第十个圣诞节','一起学做一道新菜'].map((s,i)=>'<label><input type="checkbox" data-key="wish'+i+'"> '+s+'</label>').join(''))
 const boxes=[...dlg.querySelectorAll('input')]
 for(const el of boxes){
  try{el.checked=localStorage[el.dataset.key]==='true'}catch{}
  el.onchange=()=>{
   try{localStorage[el.dataset.key]=el.checked}catch{}
   eve.wish=boxes.find(x=>x.checked)?.dataset.key||''
   if(page===14){document.querySelector('#secret').innerHTML='';reward()}
  }
 }
 if(page===14&&boxes.some(b=>b.checked))dlg.querySelector('.cta').onclick=()=>{eve.wish=boxes.find(x=>x.checked)?.dataset.key||'';reward();dlg.close()}
}
function initEve(n){
 if(n===10)collectPhoto()
 if(n===11){
  document.body.className='treeNight'
  const garlands=[[18,6],[31,13],[46,22],[65,31]]
  for(const [y,w] of garlands)for(let j=0;j<15;j++){
   const a=j/7-1
   const b=document.createElement('span')
   b.className='bulb';b.style.cssText='left:'+(50+w*a)+'%;top:'+(y+w*.28*(1-a*a))+'%;animation-delay:-'+j*.32+'s'
   main.querySelector('.lights').append(b)
  }
  paintTree()
 }
 if(n===13){
  const star=main.querySelector('.heart')
  let started=false
  function start(){if(started)return;started=true;star.classList.add('holding')
   timer=setTimeout(()=>{if(page===13){go(14);flakes(55,true)}},3000)}
  function stop(){if(page!==13||!started)return;started=false;clearTimeout(timer);star.classList.remove('holding');document.querySelector('#wishTip').textContent='还差一点，再按住三秒。'}
  star.onpointerdown=e=>{star.setPointerCapture(e.pointerId);start()}
  star.onpointerup=star.onpointercancel=star.onblur=stop
  star.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();start()}}
  star.onkeyup=e=>{if(['Enter',' '].includes(e.key))stop()}
 }
 if(n===14)reward()
}
