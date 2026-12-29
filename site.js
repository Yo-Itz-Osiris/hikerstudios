// Akron Underground's test. People join the Google Group first. Set `open` to true once Google has
// approved the closed test with this group on its tester list, and the Google Play button appears.
const akronTest = {group:'https://groups.google.com/g/akron-underground-test',play:'https://play.google.com/apps/testing/com.akronunderground.app',open:false}
const games = [
  {
    title:'The Haunting of Hollowcrest', genre:'Mystery · Windows', status:'In development', art:'castle',
    icon:'<path d="M3 21V8h4V4h3v5h4V4h3v4h4v13h-7v-6h-4v6Z"/>',
    tagline:'Five friends and a nervous basset hound are stuck at a mansion that rebuilds itself every night.',
    detail:'You start as Biscuit, the basset hound, and the only one of the crew who didn’t get lost inside. Pick which room comes next at each door, follow your friends’ scents, and write down what you learn. At dawn the house resets. Your clues and the friends you’ve found don’t. When you think you know who’s behind the ghost, you make an accusation.',
    shots:[['hollowcrest-trailer','Trailer','video'],['castle','Title art'],['house','The house · Development build'],['fountain','The front courtyard · Development build'],['entrance','The Entrance Hall · Development build'],['laboratory','Iris in the Laboratory · Development build'],['casebook','The crew’s casebook · Development build']]
  },
  {
    title:'Akron Underground', genre:'Crime RPG · Android', status:'Testing on Android', art:'au-street', page:'akron-underground.html', cta:'Join the test',
    icon:'<path d="M2 22V9h5v13zm6 0V2h7v20zm8 0V6h6v16z"/>',
    tagline:'Work your way up in Akron. Run jobs, join a crew, take territory, and watch your heat.',
    detail:'An online RPG played on a map of Akron. You run jobs, trade with other players, and fight for districts with your crew. Shady work brings heat, and heat brings the police. A small group is testing it on Android now. It’s for adults, and there’s no public release yet.',
    shots:[['au-trailer','Trailer','video'],['au-street','The boulevard · Game art'],['au-corner','Kenmore · Game art'],['au-downtown','Downtown · Game art'],['au-hill','North Hill · Game art'],['au-crew','A crew’s planning table · Game art'],['au-dog','One of the strays · Game art'],['hiker','Hiker'],['osiris','Osiris']]
  },
  {
    title:'Nexus Elementalis', genre:'16-bit action adventure · Windows, Linux, Android', status:'Preparing for beta', art:'moth',
    icon:'<path d="m12 1 2 8 8 3-8 2-2 9-3-9-8-2 8-3Z"/>',
    tagline:'Four sisters rule the kingdom, one for each element. The fifth has spent her life in a cell.',
    detail:'You begin as Liora, called Moth, on the day the chain on her wrist snaps. After that you play each of her sisters too: Petra raises stone, Seraphine burns, Maren turns the tide, and Wren rides the wind. The story has 22 chapters and two endings.',
    shots:[['moth','Moth in the flooded chamber · Story art'],['stonereach','Petra in Stonereach · Gameplay'],['boss','A dungeon guardian · Gameplay'],['dark','A dark room in the halls · Gameplay'],['tide','Maren on the shore · Gameplay'],['tessara','The sisters · Story art'],['spire','The bell tower · Story art'],['camp','The Hollow Road · Story art'],['air','Wren · Story art'],['earth','Petra · Story art'],['fire','Seraphine · Story art'],['water','Maren · Story art']]
  },
  {
    title:'I Miss You Too', genre:'Psychological horror · Windows', status:'In development', art:'bedroom',
    icon:'<path d="M7 1h10v22H7zM9 4v14h6V4z" fill-rule="evenodd"/>',
    tagline:'Ryan Morgan keeps having the same dream. This morning he has to get up and tell his therapist about it.',
    detail:'A story about grief that looks like an old PlayStation horror game. Ryan gets out of bed, answers his phone, and goes to his appointment with Dr. Kaplan. You decide how honest he is, and people remember what he said. It deals with loss and mental health, and it’s made for adults.',
    shots:[['bedroom','Ryan’s apartment · Development build'],['bathroom','5:47 in the morning · Development build'],['reception','Dr. Kaplan’s front desk · Development build'],['waiting','The waiting room · Development build']]
  }
]
const [hollowcrest,akron,nexus,imyt]=games
const engine = {title:'Hiker Engine',detail:'These are drawings of where we want the tools to go. The editor we use today looks closer to standard Godot.',shots:[['engine','World editor · Design concept'],['graph','Graph editor · Design concept'],['launcher','Start screen · Design concept']]}
const $ = s=>document.querySelector(s)
const all = s=>document.querySelectorAll(s)
const img = name=>'<img class="art '+name+'" alt="" src="assets/'+name+'.webp">'
const art = name=>name==='montage'?'<div class="art montage">'+['hiker','osiris'].map(img).join('')+'</div>':img(name)

let project,shot
const dialog=document.querySelector("dialog")
const film=document.createElement('video')
film.controls=film.playsInline=true
film.preload='none'
film.hidden=true
$('#frame').after(film)
dialog.addEventListener('close',()=>film.pause())
function slide(index){
  shot=(index+project.shots.length)%project.shots.length
  const [name,label,video]=project.shots[shot]
  film.pause()
  film.hidden=!video
  $('#frame').hidden=!!video
  if(video){
    film.poster='assets/'+name+'.webp'
    film.src='assets/'+name+'.mp4'
    film.setAttribute('aria-label',project.title+' trailer')
  }else{
    $('#frame').src='assets/'+name+'.webp'
    $('#frame').alt=label
  }
  $('#caption').textContent=(shot+1)+' of '+project.shots.length+': '+label
}
function openProject(game){
  project=game
  $('#project').textContent=game.title
  $('#description').textContent=game.detail
  $('.details .cta')?.remove()
  if(game.page&&!akronPage){
    const link=document.createElement('a')
    link.className='cta'
    link.href=game.page
    link.textContent=game.cta
    $('.details').append(link)
  }
  slide(0)
  dialog.showModal()
  dialog.scrollTop=0
}
$('.close').onclick=()=>dialog.close()
dialog.onclick=e=>{
  if(e.target!==dialog)return
  const r=dialog.getBoundingClientRect()
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()
}


const news=!!$('#news')
const akronPage=!!$('#akron')
const home=news||akronPage?'index.html':''
const logo='<a class="logo" href="index.html" aria-label="Hiker Studios LLC home"></a>'
const links=`<a href="${home}#home">Home</a><a href="${home}#games">Games</a><a href="${home}#about">About</a><a href="${home}#studio">Studio</a><a href="news.html">News</a><a href="#press">Press</a>`
$('header').innerHTML=logo+'<nav id="nav">'+links+'</nav><a class="cta" href="'+(news?'#featured':'news.html')+'">Latest news</a><button id="menu" aria-label="Menu" aria-expanded="false" aria-controls="nav">☰</button>'
all('nav a')[news?4:akronPage?1:0].setAttribute('aria-current','page')
$('footer').innerHTML=`<div id="press"><div><h2>Press kit &amp; media</h2><p>A short text file about the studio and each game, plus art and screenshots.</p></div><a class="cta" href="Hiker-Media.zip" download>Download press kit</a></div>
<div class="bottom">${logo}<div>${links}</div><button id="sound" aria-pressed="false">♫ <span id="state">Sound off</span></button></div><audio loop preload="none" src="assets/title.ogg"></audio><small>© 2026 Hiker Studios LLC. All rights reserved.</small>`
// Newest first. The home page shows the first three.
const posts=[
 [imyt,'2026-12-25','The first chapter of I Miss You Too is playable','It runs from the dream to the end of Ryan’s therapy session.','bedroom','You can now play the first chapter from start to finish: the dream, the morning after, the waiting room, and the session with Dr. Kaplan. Our first playtest found it wasn’t scary enough and that Kaplan came across flat. So the dream hits harder now, the rooms are darker, and we rewrote his session. There’s no public demo yet.'],
 [akron,'2026-12-24','Akron Underground has its own server','It used to run on a laptop.','montage','Akron Underground ran on a laptop until December 24. Now it has a real server, so the game stays up when the laptop doesn’t. Everybody’s progress was reset for the move. The game is Android only and still in a small closed test, and there’s no public download yet.'],
 [nexus,'2026-12-16','Nexus Elementalis is getting ready for beta','All 22 chapters and both endings are in.','stonereach','The whole story can be played now, along with the Eclipse, a dark version of Tessara you reach through rifts. Lately we’ve been working on the phone version: bigger or smaller buttons, see-through controls, and a short buzz when Moth gets hurt. We haven’t set a beta date.'],
 [hollowcrest,'2026-12-09','Hollowcrest’s new look','Heavier ink lines and painted stone.','house','We’ve settled on how Hollowcrest should look. Edges have a heavy ink line, stone and cobbles look painted, and the lawns are flat color. All five acts are in our Windows test build. The ending scenes, controller support and balancing still need work.'],
 [engine,'2026-12-09','What we’ve added to Godot','A start screen, a graph editor, and a tidier Inspector.','engine','Hiker Engine is our version of Godot 4.7. It opens on a start screen with your recent projects. A Graph tab lets us build game logic by connecting boxes, and it now handles state machines and behavior trees. The Inspector groups settings by topic. The pictures here are design concepts, not screenshots.']
]
const day=d=>new Date(d+'T12:00').toLocaleDateString('en-US',{year:'numeric',month:'long',day:'numeric'})
function card(target,data,markup){
 const b=document.createElement('button')
 b.innerHTML=markup
 b.onclick=()=>openProject(data)
 $(target).append(b)
}
function story(target,[game,date,title,lead,image,detail]){
 const shots=[...game.shots].sort((a,b)=>Number(b[0]===image)-Number(a[0]===image))
 card(target,{title,detail,shots},`<span class="cover">${art(image)}</span><span class="copy"><small>${day(date)}</small><strong>${title}</strong><span>${lead}</span><b>Read it</b></span>`)
}
if(news){
 story('#featured',posts[0])
 posts.slice(1).forEach(p=>story('#stories',p))
}else if(akronPage){
 akron.shots.slice(2,7).forEach(([name,label])=>card('#scenes',akron,`<span class="cover">${img(name)}</span><span class="copy"><small>${label.split(' · ')[0]}</small></span>`))
 all('#scenes button').forEach((b,i)=>b.onclick=()=>{openProject(akron);slide(i+2)})
 $('#group').href=akronTest.group
 $('#play').href=akronTest.play
 $('#soon').hidden=akronTest.open
 $('#open').hidden=!akronTest.open
}else{
 games.forEach(game=>card('#cards',game,`<span class="cover">${art(game.art)}</span><span class="badge"><svg viewBox="0 0 24 24">${game.icon}</svg></span><span class="copy"><strong>${game.title}</strong><small>${game.genre}<br>${game.status}</small><span>${game.tagline}</span><b>Pictures and details</b></span>`))
 $('#concepts').onclick=()=>openProject(engine)
 posts.slice(0,3).forEach(p=>story('#latest',p))
}
function move(step){
  if(dialog.open)slide(shot+step)
}
all('.prev,.next').forEach(b=>b.onclick=()=>move(b.matches('.next')?1:-1))
document.addEventListener('keydown',e=>{
  if(e.key==='Escape')menu(false)
  if(!dialog.open)return
  if(e.target===film)return
  if(e.key==='ArrowLeft')move(-1)
  if(e.key==='ArrowRight')move(1)
})
for(const surface of [document.querySelector(".viewer")]){
  let start
  surface.addEventListener('touchstart',e=>start=e.touches[0],{passive:true})
  surface.addEventListener('touchend',e=>{
    if(!start)return
    const end=e.changedTouches[0],dx=start.clientX-end.clientX
    if(Math.abs(dx)>55 && Math.abs(dx)>Math.abs(start.clientY-end.clientY)*1.5)move(Math.sign(dx))
    start=null
  })
}
function menu(open){
  $('#nav').classList.toggle('open',open)
  $('#menu').setAttribute('aria-expanded',open)
  $('#menu').textContent=open?'×':'☰'
}
$('#menu').onclick=()=>menu(!$('#nav').classList.contains('open'))
document.addEventListener('click',e=>{if(!e.target.closest('#menu'))menu(false)})
const audio=$('audio')
audio.volume=.32
$('#sound').onclick=async()=>{
  try{
    if(audio.paused)await audio.play()
    else audio.pause()
    $('#sound').setAttribute('aria-pressed',!audio.paused)
    $('#state').textContent=audio.paused?'Sound off':'Sound on'
  }catch{
    $('#state').textContent='Audio unavailable'
  }
}
audio.onpause=()=>{
  $('#sound').setAttribute('aria-pressed',false)
  $('#state').textContent='Sound off'
}
// One thing plays at a time.
all('video,audio').forEach(v=>v.addEventListener('play',()=>all('video,audio').forEach(o=>o===v||o.pause())))
