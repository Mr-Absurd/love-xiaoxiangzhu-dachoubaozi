const chapters=[
['初见','朋友聚餐','今年上半年，朋友聚餐的时候，我第一次见到你。\n\n老实说，当时有点心动。\n\n但也就仅此而已。我没敢多说什么。\n\n没想到六月，我们又碰上了。','那顿饭吃了什么，我早忘了。'],
['六月','那晚，车衣贴得特别慢','六月，我去了你公司那边上班。碰巧在同一层，又有朋友在旁边撮合。6 月 24 日，加上了你的微信。\n\n约你吃饭之前，我脑子里一直在想：这个话题聊完，下一个聊什么？\n\n后来买了山地车，晚上去你家贴车衣。骑车骑得屁股疼，我却磨蹭到很晚。\n\n一是因为真疼。二是因为，我不太想走。','🚲 这辆车，功不可没。'],
['七月','先有了女朋友，才有了表白','那天晚上散步，你聊起对未来伴侣的要求。我一边听一边想：坏了，我好像不太达标。真有点想打退堂鼓。\n\n结果挺神奇的，我们居然在一起了。连个正式的表白都没有。后来越想越觉得，该补的惊喜还是得补。\n\n带你去买金手镯那天，你在柜台前认真砍价，我在旁边困得眼睛都睁不开。价钱我倒是没听进去多少，就一个念头：你喜欢就好。\n\n7 月 24 日，西餐厅、花、小熊，还有终于把喜欢说出口的我。\n\n你好，女朋友。','🧸 小熊是证人，花也是。'],
['八月','我的电脑失宠了','八月，我把东西全搬了进来。包括陪了我好几年的电脑。\n\n刚搬来那阵儿，少打游戏还真有点不习惯。毕竟以前下班，我能坐在它前面一晚上。\n\n后来发现，跟你待在屋里，哪怕只是聊聊今天干了什么，也挺好。\n\n当然，偶尔还是想打两把的。','🎮 电脑退居二线了。'],
['九月','我准备好了吗','因为家里的习俗，我们吵了一架。那阵子我真琢磨过：自己是不是还没准备好。\n\n还好，后来我们和好了。','❤️ 吵归吵，没想过真分开。'],
['十月','新手女婿，上岗了','你跟我回了家。家里人带你逛街、买衣服、包红包。到了乡下，爷爷奶奶、爸爸妈妈、姑姑一家，还有妹妹，一大家子都见着了。\n\n看你站在我小时候生活过的地方，感觉挺奇妙。以后再想起那儿，画面里就有你了。\n\n轮到我去你家，见了叔叔阿姨和妹妹，还一口气干了好几个第一次：擦棚、喂猪、搬东西、杀鸡。几个月前还天天坐在电脑前，现在这些也会了。\n\n最开心的是，两边爸妈都祝福我们。那趟回来，心里踏实多了。','🏡 两边爸妈都点了头。'],
['十一月','记得趁热吃','你爸爸来这边看病，姐姐妹妹也来了。我们挤在租的小屋子里，都围着爸爸的事转。\n\n后来你们在医院没日没夜地陪护。我看着心疼，就过去陪你，给你带点饭。那几天总惦记着：你顾着爸爸，自己有没有好好吃上一口。\n\n爸爸一直想回家，我们就陪他在附近走了走，送他回去了。幸好后来情况稳住了。\n\n以后再忙，也记得分我一点。你也要有空吃口热饭，睡个好觉。','🍱 你顾着爸爸，我顾着你。'],
['十二月','我们都开始挑日子了','六月我还在发愁怎么找话题，十二月我们已经在聊婚礼了。说好过年订婚，一起买钻戒，跟家里人商量日子。\n\n12 月 9 日，你生日。我这个大臭宝，又稀里糊涂求了个婚。\n\n后来又吵了一架，也和好了。挑日子是大事，把每天过好也不容易。咱俩慢慢学。\n\n一转眼就到平安夜了。才半年，却已经发生了这么多事。','⭐ 生日那天，把求婚也一起送了。']]
const main=document.querySelector('main'),dlg=document.querySelector('dialog'),music=document.querySelector('#music'),bgm=document.querySelector('#bgm')
let timer,ctx,playing=false,page=0,code='',wrong=0
if(bgm)bgm.loop=true
function song(on=true){
if(!bgm)return
if(!on){bgm.pause();playing=false;music.textContent='♪';music.classList.remove('on');return}
ctx??=window.AudioContext?new AudioContext():null
ctx?.resume()
playing=true;music.textContent='♫';music.classList.add('on')
bgm.play()?.catch(()=>{playing=false;music.textContent='♪';music.classList.remove('on')})
}
function wakeMusic(){if(!playing)song(true)}
for(const ev of ['pointerdown','click','keydown','touchstart'])window.addEventListener(ev,wakeMusic,{capture:true})
function flakes(n,party=false){for(let j=0;j<n;j++){let e=document.createElement('i'),s=Math.random()*5+2;e.style.cssText='left:'+Math.random()*100+'%;width:'+s+'px;height:'+s+'px;opacity:.7;animation-duration:'+(party?3:6+Math.random()*10)+'s;animation-delay:'+ (party?Math.random():-Math.random()*12)+'s';if(party){e.style.background=['gold','pink','coral'][j%3];setTimeout(()=>e.remove(),4300)}document.querySelector('#snow').append(e)}}
flakes(55)
const btn=(label,fn,cls='cta')=>'<button class="'+cls+'" onclick="'+fn+'">'+label+'</button>',next=(n,l='继续读 →')=>btn(l,'go('+n+')')
function pic(i,photo=false){return '<span class="pic" style="background-position:'+i%3*50+'% '+Math.floor(i/3)*50+'%">'+(photo?'<img alt="我们的回忆" src="photos/'+i+'.jpg" onerror="this.remove()">':'')+'</span>'}
function pop(html){dlg.innerHTML=html+'<br>'+btn('收好 ♡','dlg.close()');dlg.showModal()}
function go(n){
clearInterval(timer);page=n;document.body.className=n?'':'home';let h='',paper=false
 if(!n)h='<small>✦　Christmas Eve　✦</small><h1>宝子，平安夜快乐！</h1>给你留了一份礼物。'+btn('拆开礼物　♡','go(1);song(true)')
 if(n===1){h='<small>June 24 · December 24</small><h2>刚好半年</h2><p id="clock"></p>六月还在发愁聊什么，<br>十二月已经在商量婚礼了。<br>'+next(2,'回到初见那天 →')
 function tick(){let d=new Date(),a=Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000;document.querySelector('#clock').innerHTML=['加上微信','在一起'].map((s,i)=>s+'　<strong>'+Math.max(0,a-Date.UTC(2026,5+i,24)/86400000)+'</strong> 天').join('<br>')+'<br>'+d.toTimeString().slice(0,8)}timer=setInterval(tick,1000);setTimeout(()=>{if(page===1)tick()},0)}
if(n>=2&&n<=9){paper=true;let i=n-2,[m,t,b,f]=chapters[i];h='<small>— '+m+' —</small><h2>'+t+'</h2><div class="hero">'+pic(i)+'</div><article>'+b+'</article><aside>'+f+'</aside>'+next(n+1,i===7?'打开回忆相册':i?'收好挂饰，翻一页 →':'翻一页 →')}
if(n===10)h=albumHTML()
if(n===11)h=treeHTML()
if(n===12){paper=true;h=letterHTML()}
if(n===13)h=wishHTML()
if(n===14)h=bonusHTML()
 if(n===15){code='';h='<h2>🔐 我们的暗号</h2><output></output><div class="keys">'+[1,2,3,4,5,6,7,8,9,'?',0,'⌫'].map(v=>btn(v,'key(this.textContent)','')).join('')+'</div><p id="hint">六个数字，两个特别的日子</p>'}
 if(n===16)h='<small>Christmas Eve · 12.24</small><h2>半周年快乐。</h2>七月欠你的那句表白，后来补上了。<p>十二月九日，我又稀里糊涂地求了婚。<br>那天想娶你，是认真的。</p>还记得贴车衣那晚吗？我磨蹭到很晚，就是不想走。<br>现在，我想名正言顺地和你有一个家。<p>有句话，我想亲口对你说。</p><br>'+next(17,'听我亲口说')
 if(n===17){h='<small>♡</small><h2>宝子，抬头。</h2>接下来这句话，我想看着你的眼睛说。<br>'+next(18,'听完了，打开戒指盒')}
if(n===18)h='<div class="hero">'+pic(8)+'</div><h2>宝子，你愿意嫁给我吗？</h2>'+next(19,'我愿意 ♡')+'<br>'+btn('想先抱抱你','go(17)','')
 if(n===19){flakes(160,true);h='<h2>她说：愿意。</h2><canvas width="900" height="1150"></canvas><a class="cta" download="平安夜求婚纪念卡.png">保存纪念卡</a><br>'+next(20,'牵手回家 →')}
 if(n===20)h='<small>Our home</small><h2>从贴车衣磨蹭到很晚，<br>到想和你有一个家。</h2><p>以后的日子，一起过。</p>'+btn('打开未来清单','list()','glass')+next(0,'回到封面')
main.innerHTML='<section class="'+(paper?'paper':'')+'">'+h+(n>1&&n<14?'<br>'+btn('‹ 上一页','go('+(n-1)+')',''):'')+'</section>';scrollTo(0,0)
initEve(n);if(n===19){card();fireworks()}
}
function photo(i){collectPhoto(i);pop(pic(i,true)+chapters[i][3]+'<br>'+['只记得你就坐我对面。','本车申请列入家族功臣名单。','一个认真砍价，一个认真犯困。','电脑说，搬家前也没人通知它会失宠。','下次下雨，伞往你那边偏一点。','小猪说，就是他，第一次来就给我喂饭。','今天换我洗碗。','等明年生日，再一起吹蜡烛。'][i])}
function key(v){let hint=document.querySelector('#hint');if(v==='?'){hint.textContent='六月加上微信，七月在一起。都是 24 号。';return}code=v==='⌫'?code.slice(0,-1):code+v;document.querySelector('output').textContent='♥'.repeat(code.length)+'·'.repeat(6-code.length);if(code.length===6){if(code==='624724'){flakes(55,true);go(16,true)}else{code='';hint.textContent=++wrong>1?'加微信的日子，接上在一起的日子。':'差一点，再试一次。';document.querySelector('output').textContent='······'}}}
document.onkeydown=e=>{if(page===15&&/^\d$/.test(e.key))key(e.key)}
function card(){let c=document.querySelector('canvas'),g=c.getContext('2d');g.fillStyle='#fff3d8';g.fillRect(0,0,900,1150);g.textAlign='center';g.strokeStyle=g.fillStyle='#a63631';g.lineWidth=4;g.strokeRect(28,28,844,1094);['♡','小香猪 & 大臭宝','2026.06.24　加上微信','2026.07.24　在一起','2026.12.09　生日这天，求了婚','2026.12.24　平安夜，她说：愿意','以后，一起回家。'].forEach((s,i)=>{g.font=(i===1?74:44)+'px serif';g.fillText(s,450,145+i*140)});document.querySelector('a').href=c.toDataURL()}

function fireworks(){
for(let j=0;j<7;j++)setTimeout(()=>{
if(page!==19)return
let x=10+80*Math.random(),y=8+50*Math.random()
for(let i=0;i<42;i++){
let a=i*Math.PI/21,r=55+Math.random()*70,e=document.createElement('b')
e.style.cssText='position:absolute;border-radius:50%;width:5px;height:5px;background:'+(j%2?'#ffe597':'#ff9a91')+';box-shadow:0 0 9px gold;left:'+x+'%;top:'+y+'%'
document.querySelector('#snow').append(e)
e.animate([{opacity:1},{opacity:0,transform:'translate('+r*Math.cos(a)+'px,'+(r*Math.sin(a)+34)+'px)'}],{duration:1550,easing:'ease-out'}).onfinish=()=>e.remove()
}},j*480)}
