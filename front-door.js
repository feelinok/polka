

// На первом обычном запуске вместо пустой заливки: четыре детали логотипа.
// Без таймера ожидания или процентов. С прямой ссылки сразу идём к нужной игре.
;(()=>{
 const html=document.documentElement
 const curtain=document.querySelector('.entrance')
 let open=false
 try{
    open=!html.dataset.ticket&&!sessionStorage.getItem('lit')&&(!location.hash||location.hash==='#home')&&!matchMedia('(prefers-reduced-motion: reduce)').matches&&document.visibilityState==='visible'
    if(open)sessionStorage.setItem('lit','1')
 }catch{}
 if(!open){curtain.remove();return}
 for(const bit of curtain.querySelectorAll('[data-foil]'))bit.src=bit.dataset.foil
 const loom=document.getElementById('loom')
 const withGL=!!loom?.prepared&&!!loom.screen
 html.classList.add('printing-plate')
 if(withGL)html.classList.add('preshow')
 let spent=false,finished=false
 const dropping=new AbortController()
 const clean=()=>{
    if(finished)return
    finished=true
    html.classList.remove('printing-plate','preshow')
    html.classList.remove('brand-transfer')
    curtain.remove()
    clearTimeout(limit)
    dropping.abort()
 }
 const limit=setTimeout(clean,3300)
 const release=()=>{
    html.classList.remove('preshow')
    const brand=document.querySelector('.top .brand svg')
    if(!brand||!curtain.animate||document.hidden||finished)return clean()
    const plate=curtain.querySelector('.plate-mark')
    const box=plate.getBoundingClientRect(),to=brand.getBoundingClientRect()
    const x=to.x+to.width*.5-box.x-box.width*.5,y=to.y+to.height*.5-box.y-box.height*.5
    const scale=to.width/box.width*1.14
    const slide='translate3d('+x+'px,'+y+'px,0) scale('+scale+') skew(-8deg)'
    const drop='translate3d('+x*.926+'px,'+y*.893+'px,0) scale('+(.1+.94*scale)+') skew(-8deg)'
    curtain.dispatchEvent(new Event('withdraw'))
    html.classList.add('brand-transfer')
    const t={duration:512,easing:'cubic-bezier(.53,.012,.2,.993)',fill:'forwards'}
    const move=plate.animate([{transform:'skew(-8deg)'},{offset:.82,transform:drop},{transform:slide}],t)
    curtain.querySelector('.negative-leader').animate([{transform:'none'},{offset:.82,transform:'translateY(-78%)'},{transform:'translateY(-107%)'}],t)
    move.finished.then(clean,clean)
 }
 const raise=()=>{
   if(spent||finished)return
   spent=true
   let prior=performance.now(),calm=0
   function ready(now){
     const dt=now-prior
     prior=now
     if(finished)return
     if(document.hidden||!document.querySelector('.showroom'))return clean()
     if(withGL?(document.querySelector('.cabinet.glass-on')&&document.querySelector('.theatre.lit-up')):document.querySelector('.poster .still')?.naturalWidth){
        if(dt>=0&&dt<24)calm++
        else calm=0
     }
     if((calm>6&&performance.now()>535)||performance.now()>2240){release();return}
     requestAnimationFrame(ready)
   }
   requestAnimationFrame(ready)
 }
 for(const evt of ['pointerdown','keydown','wheel','hashchange','pagehide','orientationchange','visibilitychange'])window.addEventListener(evt,clean,{capture:true,once:true,signal:dropping.signal,passive:true})
 curtain.addEventListener('open',raise,{once:true})
 curtain.addEventListener('skip',clean,{once:true})
})()

