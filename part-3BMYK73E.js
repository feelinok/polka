import{b as wt}from"./part-WUU2WC2H.js";import{c as X}from"./part-YCGUOFBI.js";import{R as bt,U as yt,e as gt,f as at,h as vt,m as V,q as Y,r as J,t as tt,v as ct}from"./part-OWJHZETU.js";var Et=`#version 300 es
out vec2 v;
void main(){
 vec2 p=vec2(gl_VertexID==2?2.:0.,gl_VertexID==1?2.:0.);
 v=vec2(p.x,1.-p.y);gl_Position=vec4(2.*p-1.,0.,1.);
}`,Tt=`#version 300 es
precision highp float;
in vec2 v;
out vec4 frag;
uniform vec2 scale;
uniform vec2 eye;
uniform vec2 shift;
uniform vec2 tile;
uniform float t;
uniform float focus;
uniform float stage;
uniform float wet;
uniform float motion;
uniform float mirror;
uniform float blur;
uniform sampler2D city;
uniform sampler2D swipe;
vec3 hash(vec2 p){
 vec3 h=fract(vec3(p.xyx)*vec3(.1031,.1919,.1141));
 h+=dot(h,h.yzx+19.19);
 return fract((h.xxy+h.yzz)*h.zyx);
}
// z = opacity, xy = radial offset, w = rim light
vec4 lens(vec2 p,vec2 cells,float drift,float level){
 float j=floor(p.x*cells.x);
 vec3 rail=hash(vec2(j,87.));
 float delta=level==0.?0.:(t*.00044*(.67+1.15*rail.y)+rail.z*37.)*drift;
 float x=j*27.31;
 float py=p.y*cells.y-delta+rail.z*3.;
 vec2 q=vec2(p.x*cells.x,py);
 vec3 r=hash(floor(q)+61.39*level);
 float radius=.036+pow(r.y,2.1)*.121;
 vec2 a=fract(q)-.5-(r.xz-.5)*.52;
 if(level>0.){
   float u=py-delta*.006;
   a.y-=.068*sin(delta*3.8+rail.x*22.);
   a.x+=.038*sin(u*12.+x)+.014*sin(u*52.+x);
   a.y*=.68;
   a.x*=1.+a.y*.93;
   radius=.040+.062*r.y;
 }
 vec2 d=a/radius;
 float d2=dot(d,d);
 float alpha=(1.-smoothstep(.65,1.24,d2))*step(level*.36,r.x);
 float glint=1.-smoothstep(.009,.19,dot(d+vec2(.24,.57),d+vec2(.24,.57)));
 glint+=.4*smoothstep(.36,.96,d2)*smoothstep(.3,.91,d.y);
 return vec4(d,alpha,glint*alpha);
}
vec3 colorAt(vec2 uv,float lod){return textureLod(city,uv,lod).rgb;}
void main(){
 vec2 uv=(v-.5)*scale+eye;
 float cleaned=texture(swipe,v).a;
 vec2 pane=v*tile;
 float rain=wet*(1.-cleaned);
 float fog=focus+rain*1.08;
 vec3 c=colorAt(uv,fog);
 if(rain>.02){
   vec4 u=lens(pane,vec2(32.,32.),0.,0.);
   vec4 i=lens(pane+15.,vec2(71.),0.,0.);
   vec4 h=lens(pane+1.7,vec2(15.,9.),.5,1.);
   vec4 a=u.z>i.z?u:i;
   if(h.z>a.z)a=h;
   if(a.z>.01){
    vec2 off=a.xy/vec2(2.095,1.);
    vec3 inv=colorAt(uv-off*vec2(.073,.095),2.87);
    vec3 dark=c*.21+inv*(1.45-.77*smoothstep(.5,1.,dot(a.xy,a.xy)));
    c=mix(c,dark+.38*a.w*vec3(.82,.96,1.),a.z*rain);
   }
   c+=.016*rain*vec3(.64,.78,1.);
 }
 if(blur>.03){
    vec2 smear=vec2(blur*.038,0.);
    c=.22*c+.23*colorAt(uv+smear,2.46)+.23*colorAt(uv-smear,2.46)+.16*colorAt(uv+smear*.5,1.62)+.16*colorAt(uv-smear*.5,1.62);
 }
 float f=mirror<0.?1.-v.x:v.x;
 // Steel uprights pass by, at two depths. City changes inside the first occlusion.
 if(motion>-.001&&motion<1.){
    float x=f-(motion*3.-1.);
    float b=abs(x);
    float cover=1.-smoothstep(.65,.78,b);
    if(cover>0.){
      vec3 bar=vec3(.015,.024,.045)+.026*smoothstep(.14,.75,b);
      float seam=.55*smoothstep(.02,.0+.07,abs(b-.56));
      bar+=vec3(.05,.15,.20)*(.5-seam)+vec3(.26,.37,.38)*(1.-smoothstep(.04,.14,abs(x+.68)));
      c=mix(c,bar,cover);
    }
 }
 c*=1.-(1.-stage)*.28;
 float dist=dot(v-.5,v-.5);
 c*=1.-dist*.73;
 frag=vec4(c,1.);
}`;function xt(s){let i=typeof document<"u"&&/Win/.test(navigator.platform)&&/AppleWebKit/.test(navigator.userAgent)&&!/Chrom(e|ium)|Edg\//.test(navigator.userAgent),n=i?document.createElement("canvas"):s,t=n.getContext("webgl2",{premultipliedAlpha:!1,depth:!1,alpha:!1,preserveDrawingBuffer:!0,antialias:!1,stencil:!1,powerPreference:"low-power"});if(!t)return null;function H(d,k){let c=t.createShader(d);if(t.shaderSource(c,k),t.compileShader(c),!t.getShaderParameter(c,t.COMPILE_STATUS))throw Error(t.getShaderInfoLog(c));t.attachShader(w,c),t.deleteShader(c)}let f=i?s.getContext("2d",{alpha:!1}):null,w=t.createProgram();if(H(t.VERTEX_SHADER,Et),H(t.FRAGMENT_SHADER,Tt),t.linkProgram(w),!t.getProgramParameter(w,t.LINK_STATUS))throw Error(t.getProgramInfoLog(w));t.useProgram(w);function x(d,k){let c=t.createTexture();return t.activeTexture(t.TEXTURE0+d),t.bindTexture(t.TEXTURE_2D,c),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,d?t.LINEAR:t.LINEAR_MIPMAP_LINEAR),t.uniform1i(t.getUniformLocation(w,k),d),c}let U=x(0,"city"),B=x(1,"swipe"),a={};for(let d of"scale eye tile t focus stage wet motion mirror blur".split(" "))a[d]=t.getUniformLocation(w,d);let A=null;function L(d,k,c,b,p,y,u,h,l,$,P,R,z,D,S=s.clientWidth,_=s.clientHeight){i&&(s.width!==n.width||s.height!==n.height)&&(n.width=s.width,n.height=s.height),A!==d&&(t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,U),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,t.RGBA,t.UNSIGNED_BYTE,d),t.generateMipmap(t.TEXTURE_2D)),(!A||c)&&(t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,B),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,t.RGBA,t.UNSIGNED_BYTE,k)),A=d,t.viewport(0,0,s.width,s.height);let G=Math.min(1090,Math.max(650,_));t.uniform2f(a.tile,S/G,_/G),t.uniform2f(a.scale,y,u),t.uniform2f(a.eye,b,p),t.uniform1f(a.t,h),t.uniform1f(a.focus,l),t.uniform1f(a.stage,$),t.uniform1f(a.wet,P),t.uniform1f(a.motion,R),t.uniform1f(a.mirror,z),t.uniform1f(a.blur,D),t.drawArrays(t.TRIANGLES,0,3),i&&f.drawImage(n,0,0)}return{paint:L,end(){t.deleteTexture(U),t.deleteTexture(B),t.deleteProgram(w),t.getExtension("WEBGL_lose_context")?.loseContext()}}}function Lt(s,i){let n,t=!1,H=()=>{u||t||(t=!0,s.classList.add("live"),i.style.filter="",i.style.opacity="",i.style.background="")},f=0,w=0,x=0,U=0,B=0,a=.5,A=.5,L=.5,d=.5,k=.87,c=0,b=0,p=0,y=.87,u=!1,h=1,l=1,$=1,P=0,R=null,z=!1,D=null,S=!0,_=0,G=document.createElement("canvas");G.width=464,G.height=232;let m=G.getContext("2d",{willReadFrequently:!0}),O=new Map,F=r=>{if(O.has(r))return O.get(r);let v=new Image;v.src="./art/night/gate"+r+".webp";let C=v.decode().then(()=>v).catch(()=>null);return O.set(r,C),C};function q(){h=s.clientWidth||1,l=s.clientHeight||1;let r=Math.min(devicePixelRatio,1950/h,1170/l),v=Math.round(h*r),C=Math.round(l*r);if(s.width!==v||s.height!==C){if(Math.abs(b-c)>.005){f=1,T();return}s.width=v,s.height=C,w=2}T()}function T(){!u&&!x&&P&&!document.hidden&&(x=requestAnimationFrame(Q))}function j(){m.clearRect(0,0,464,232),S=!0,_=0}function Q(r){if(x=0,!P||u||document.hidden)return;let v=Y(),C=!R&&!z&&Math.abs(L-a)+Math.abs(d-A)+Math.abs(k-y)+Math.abs(c-b)<.005;if(C&&!f&&v&&r-U<41){T();return}let W=Math.min(70,r-U||16);U=r,v&&(B+=W);let N=kt=>v?1-Math.exp(-W*kt*.001):1;c+=(b-c)*N(6),y+=(k-y)*N(8),a+=(L-a)*N(5.87),A+=(d-A)*N(5.87);let E=-1,rt=0,ot=0;R&&(E=v?V((r-R.start)/922):1,E=E*E*(3-2*E),E>=.5&&P!==R.f&&(P=R.f,j(),n||(i.style.background='url("'+P.src+'") center/cover'),R.switchTo()),rt=(E<.5?E*E:-1*(E-1)*(E-1))*$,ot=Math.sin(Math.PI*E),E>=1&&(R.done(),R=null)),_&&r>=_&&!z&&(m.save(),m.globalCompositeOperation="destination-out",m.fillStyle="rgba(0,0,0,"+Math.min(1,.04*W/18)+")",m.fillRect(0,0,464,232),m.restore(),r-_>2200&&j(),S=!0);let ut=h/l/(3168/1513),K=Math.min(1,ut)*(.788+c*.19),dt=Math.min(1,1/ut)*(.761+c*.218),ht=V(.5+(a-.5)*(1-K)*.96+rt*.52*K,K*.5,1-K*.5),mt=.5+(A-.5)*(1-dt)*.76;n?n.frame?n.frame({city:P.src,swipe:S||n.pending?m.getImageData(0,0,464,232):null,args:[ht,mt,K,dt,B,4.25*(1-c),c,y,E,$,ot,h,l]}):(n.paint(P,G,S,ht,mt,K,dt,B,4.25*(1-c),c,y,E,$,ot),H()):(i.style.backgroundPosition=a*100+"% "+A*100+"%",i.style.filter="blur("+((1-c)*7.8+ot*11+y*.33)+"px)",i.style.opacity=1-ot*.92),S=!1,f&&Math.abs(b-c)<=.005&&(f=0,q()),w>0&&w--,(f||w||R||!C||v&&(n&&y>.05||_))&&T()}function st(r,v,C){let W=s.getBoundingClientRect(),N=(r-W.left)/h*464,E=(v-W.top)/l*232;m.save(),m.lineCap="round",m.lineJoin="round",m.lineWidth=V(116/l*232,18,56),m.filter="blur(2px)",m.scale(l/h*2,1);let rt=h/l*.5;m.strokeStyle="#000",m.beginPath(),m.moveTo((C||!D?N:D[0])*rt,C||!D?E:D[1]),m.lineTo((N+.1)*rt,E+.1),m.stroke(),m.restore(),D=[N,E],_=Y()?performance.now()+1600:0,S=!0,T()}function it(r,v){z||!Y()||(L=V(r/innerWidth*1.085-.042),d=V(v/innerHeight),T())}function ft(r){L=V(r),T()}function e(){z=!1,D=null,_&&(_=performance.now()+1600),T()}let o=new ResizeObserver(q),M=()=>{document.hidden||T()};document.addEventListener("visibilitychange",M),o.observe(s),F(0).then(r=>{r&&!u&&(P=r,n||(i.style.background='url("'+r.src+'") center/cover'),q(),F(1))});let g=()=>{u||(n=null,t=!1,s.classList.remove("live"),P&&(i.style.background='url("'+P.src+'") center/cover'),T())};s.addEventListener("webglcontextlost",g);let I=wt(i.closest("dialog"),"night",s,g,H);function Z(){if(!u){try{n=xt(s)}catch{}S=!0,T()}}return I?I.then(r=>{if(!r){Z();return}if(u){r.dispose();return}n=r,S=!0,w=2,T()}).catch(g):Z(),{look:it,pan:ft,release:e,begin(){return z=!0,L},stroke:st,enter(r){b=r?1:0,L=.5,d=.44,T()},wet(r){k=r?.87:0,j(),i.classList.toggle("dry",!r),T()},async to(r,v,C,W){let N=await F(r);if(!N||u){W();return}$=v,p=r,L=.5,d=.45,R={f:N,switchTo:C,done:W,start:performance.now()},T(),F((r+v+6)%6)},dispose(){u=!0,cancelAnimationFrame(x),o.disconnect(),O.clear(),s.removeEventListener("webglcontextlost",g),document.removeEventListener("visibilitychange",M),n?.end?.(),n?.dispose?.()}}}var et=`<svg viewBox="0 0 758 136" aria-hidden="true" class="nc-logo">
 <g fill="currentColor" transform="translate(32 4)skewX(-13)" fill-rule="evenodd">
 <path d="M0 128V0H54L115 68V0H161V128H105L45 61V128Z"/>
 <path d="M193 0H329V37H221V89H329V128H194L171 106V21Z"/>
 <path d="M331 128L387 0H461L517 128H467L457 105H390L381 128ZM404 73H443L424 27Z"/>
 <path d="M519 128V0H657L678 20V75L661 92L686 128H631L608 94H567V128ZM567 34V60H630V34Z"/>
 <path d="M686 0H831V37H784V128H735V37H686Z"/></g></svg>`.replace("758","868"),lt=`<svg class="nc-air" viewBox="0 0 86 84" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round">
 <path d="M25 31Q31 42 25 53 M38 24Q49 42 38 60 M51 17Q67 42 51 67 M64 9Q85 42 64 75"/>
 <circle cx="13" cy="42" r="5" fill="currentColor" stroke="none"/></svg>`,pt='<svg class="nc-badge" viewBox="0 0 118 82" fill="currentColor" aria-hidden="true"><path d="M0 81 22 0H44L31 47L58 0H90L74 52H81L95 0H117L96 81H47L59 40L36 81Z"/></svg>';function Ht(){let s=7281,i=()=>(s=s*16807%2147483647)/2147483647,n="",t="",H="",f="",w="";function x(a,A,L,d,k,c){for(;a<A;){let b=382,p=Math.floor(L+(d-L)*i()),y=Math.floor((14+42*i())*k),u=Math.round(a+y*.76),h=b-p;a>755&&a<780&&(h=123),a>810&&a<828&&(h=71);let l=`M${a} 401V${h+10}L${a+6} ${h+3}H${u}L${a+y} ${h+9}V401Z`;if(p>80&&i()>.23&&(l+=`M${u-7} ${h+4}v-8h4v-${Math.round(p*.14)}h2v${Math.round(p*.14)+10}Z`),c){n+=l,a+=y+Math.floor(i()*7);continue}t+=l,H+=`M${u} ${h+2}L${a+y+1} ${h+10}V401H${u}Z`;for(let $=h+13;$<378;$+=5)i()>.59&&(f+=`M${a+3} ${$}H${u-3}`),i()>.83&&(f+=`M${u+1} ${$}H${a+y-2}`);p>61&&i()>.66&&(f+=`M${u-5} ${h+9}L${u-5} ${h+Math.round(.86*p)}`),a+=y+Math.floor(i()*6)}}x(0,593,70,123,.64,!0),x(588,788,86,167,.51,!0),x(777,1024,113,222,.55,!0),x(-11,530,14,94,1),x(522,755,35,138,.91),x(755,1010,89,215,.91);let U="M804 358V166L819 151V132H824V94H827V132H838V76H842V131H847V154L862 162V341ZM863 298V189H889V282ZM735 368V202H747V161H769V110H772V163H777L792 183V380Z";for(let a=0;a<17;a++)w+=`M-20 ${389+a*5}C333 ${308+a*7} 600 ${487+a*8} 1016 ${236+a*3}`;let B=Array.from({length:19},(a,A)=>`M${787+A*7} 126l-160 310`).join("");return`<svg class="nc-scape" aria-hidden="true" viewBox="0 0 1000 631">
  <defs>
   <linearGradient id="gloss-nc" gradientUnits="userSpaceOnUse" x1="0" x2="1075" y1="203" y2="395">
    <stop stop-color="#494163"/><stop offset=".15" stop-color="#9a87c2"/><stop offset=".26" stop-color="#a3f4fa"/>
    <stop offset=".41" stop-color="#eae2ab"/><stop offset=".51" stop-color="#5c7793"/><stop offset=".59" stop-color="#b5d9e7"/>
    <stop offset=".77" stop-color="#93d5d1"/><stop offset=".85" stop-color="#9077ad"/><stop offset="1" stop-color="#efb6ac"/>
   </linearGradient>
   <pattern id="nc-mesh" width="6" height="4" patternUnits="userSpaceOnUse"><path d="M0 2H6" stroke="#1a242c" stroke-width=".9"/></pattern>
   <pattern id="nc-fort" width="3.7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(29)"><path d="M1 0V7" stroke="#fff4ab" stroke-width="1.1"/></pattern>
  </defs>
  <path d="M672 -3H889L772 197H555Z" fill="url(#nc-mesh)" opacity=".42"/>
  <g fill="none" stroke="#1a1613"><circle cx="811" cy="223" r="155" stroke-width="2"/><circle cx="811" cy="223" r="138" stroke-width="18" stroke-dasharray="2 6.671"/></g>
  <circle cx="811" cy="223" r="113" fill="#fb5522"/>
  <path d="${n}" fill="url(#gloss-nc)"/><path d="${n}" fill="url(#nc-fort)"/>
  <g fill="#111920"><path d="${t}"/><path d="${U}"/></g>
  <path d="${H}" fill="url(#gloss-nc)"/>
  <path d="${f} M755 182V330 M761 184V312 M802 172L821 154 M836 146V327 M849 169V302" stroke="#fbe797" stroke-width="1.88" fill="none"/>
  <path d="${U}" fill="url(#nc-mesh)"/>
  <path d="M-20 383C333 302 600 463 1016 230V640H-20Z" fill="#0e141d"/>
  <path d="${w}" stroke="url(#gloss-nc)" stroke-width="2.77" fill="none"/>
  <path d="M-20 478C325 358 730 549 1018 358" fill="none" stroke="#fff89e" stroke-width="3"/>
  <path d="M-21 485C325 365 730 556 1018 365" fill="none" stroke="#ff602d" stroke-width="7"/>
  <path d="M1009 280L768 498H812L1008 320" fill="url(#nc-fort)"/>
  <path d="${B}" stroke-width="1" stroke="#ffd84c" fill="none" opacity=".13"/>
 </svg>`}function $t(s,i){return`<span class="nc-depth">
  <span class="nc-front nc-sheet">
    ${Ht()}
    <span class="nc-word">${et}<i>Night City Area Rapid Transit</i></span>
    <span class="nc-class">City Pass</span>
    <strong class="nc-year">20<span>77</span></strong>
    <span class="nc-strip"><span>NC / ${s} - 77</span><b>ALL DISTRICTS</b></span>
    <span class="nc-id">${lt}</span>
    <span class="nc-foil">${pt}</span>
    <span class="nc-varnish"></span>
  </span>
  <span class="nc-back nc-sheet">
    <span class="nc-coil"></span>
    <span class="nc-word">${et}</span><span class="nc-id">${lt}</span>
    <span class="nc-visits">${i.map(([n],t)=>`<span data-visited="${t}"><i></i>${n}</span>`).join("")}</span>
    <span class="nc-strip"><span>NC / ${s} - 77</span><b class="visit-count"></b></span><span class="nc-varnish"></span>
  </span>
 </span>`}var nt=[["Уотсон","Мегабашня H10","Watson","#5bdce1"],["Вестбрук","Южный Джапан-таун","Westbrook","#ff5597"],["Центр","Мемориальный парк","Center","#7cd0ff"],["Хейвуд","Северный Глен","Heywood","#fb9f68"],["Санто-Доминго","Воллесен-стрит","Santo-Domingo","#ffc465"],["Пасифика","Стадион Пасифики","Pacifica","#f785c3"]],Mt=(s=6)=>"<i></i>".repeat(s),At='<svg viewBox="0 0 24 24" class="ic" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="1.65" aria-hidden="true"><path d="M6 14H5a4 4 0 1 1 0-8a6.5 6.5 0 0 1 12.35.99A3.5 3.5 0 0 1 19 14h-1M10 12l-3 5m7-5-5 9m8-7-3 5"/></svg>';function zt(s){let i=yt("screen night-station",`
  <section tabindex="-1" class="metro-world" data-k="night">
    <section class="metro-window" aria-label="Вид из вагона">
       <div class="metro-scape"><canvas></canvas></div><i class="metro-shade"></i><i class="metro-seams"></i>
    </section>
    <button class="nc-exit" data-close title="Закрыть" aria-label="Закрыть">${tt("close")}</button>
    <div class="nc-plinth">
       <section class="nc-gate">
         <div class="nc-frame">
          <div class="nc-head">${et}<span>${Mt(5)}</span></div>
          <section class="nc-led"><i aria-hidden="true"></i><strong>Приложи карту</strong></section>
          <button class="nc-antenna" aria-label="Приложить карту" data-use>
            <span class="nc-ring"><span></span><em class="nc-target">${lt}</em></span>
          </button>
          <div class="nc-foot"><i></i>${pt}<i></i></div>
         </div>
         <div class="nc-stem"></div>
       </section>
       <section class="nc-slot">
         <button class="nc-carry" aria-label="Проездной. Перенеси на считыватель или нажми" title="Приложить проездной">${$t(vt(s.num,3),nt)}</button>
         <button class="nc-reverse">${tt("flip")} <span>Перевернуть</span></button>
       </section>
    </div>
    <section class="nc-cabin" inert>
       <div class="nc-cornice">
        <span class="nc-top-mark">${et}</span>
        <div class="nc-vista">
         <button class="nc-rain" aria-label="Дождь на стекле" aria-pressed="true" title="Дождь на стекле">${At}</button>
         <a class="nc-save" aria-label="Сохранить панораму" title="Сохранить панораму" download>${tt("download")}</a>
        </div>
       </div>
       <div class="nc-rail">
        <button class="nc-pocket" title="Достать проездной" aria-label="Вернуться к проездному"><span>${et}<i></i></span></button>
        <button class="nc-seek" data-next="-1" title="Предыдущая станция" aria-label="Предыдущая станция">${tt("left")}</button>
        <div class="nc-destination">
          <p aria-live="polite"><b>Уотсон</b><span>Мегабашня H10</span></p>
          <nav class="nc-grid" aria-label="По районам">${nt.map(([e],o)=>`<button title="${e}" aria-label="${e}" data-stop="${o}"><i></i></button>`).join("")}</nav>
        </div>
        <button class="nc-seek" data-next="1" title="Следующая станция" aria-label="Следующая станция">${tt("right")}</button>
        <div class="nc-bars">${Mt(10)}</div>
       </div>
    </section>
  </section>`,s.inlay),n=e=>gt(e,i),t=n(".metro-world"),H=n(".metro-window"),f=n(".nc-carry"),w=n(".nc-antenna"),x=n(".nc-slot"),U=n(".nc-plinth"),B=n(".nc-cabin"),a=n(".nc-reverse"),A=n(".nc-led strong"),L=n(".nc-depth"),d=Lt(n("canvas"),n(".metro-scape")),k=new Set((Array.isArray(ct.data.districts)?ct.data.districts:[]).filter(e=>nt[e])),c=!1,b=!1,p=!1,y=!0,u=0,h=!1,l=null,$=null,P=0,R=!1,z=-.28,D=.27,S=0;function _(e){!k.has(e)&&e!=null&&(k.add(e),ct.data.districts=Array.from(k),bt());for(let o of at("[data-visited]",i))o.classList.toggle("seen",k.has(+o.dataset.visited));n(".visit-count").textContent=k.size?"Районы: "+k.size+" / 6":"Найт-Сити"}function G(){b||p||l||(X("release",0,{pan:-.34,level:.74,rate:1.19}),c=!c,f.classList.toggle("rear",c),n(".nc-reverse span").textContent=c?"На лицевую":"Перевернуть",n(".nc-front").setAttribute("aria-hidden",String(c)),n(".nc-back").setAttribute("aria-hidden",String(!c)),c?f.setAttribute("aria-label","Открытые районы: "+Array.from(k).map(e=>nt[e][0]).join(", ")+" . Приложить проездной"):f.setAttribute("aria-label","Приложить проездной"))}function m(e,o){L.style.setProperty("--ax",-11*o+"deg"),L.style.setProperty("--ay",15*e+"deg"),L.style.setProperty("--foil",V(.5+.7*e-.21*o)*100+"%"),L.style.setProperty("--center",42+e*33+"%"),L.style.setProperty("--he",(.5+o*.5)*100+"%"),L.style.setProperty("--angle",26+e*31+o*8+"deg"),L.style.setProperty("--shine",V(.46+e*.85)*100+"%")}function O(e){if(b||l||$||!Y()||e.pointerType!=="mouse")return;let o=e.clientX/innerWidth,M=e.clientY/innerHeight;p||(z=V((o-.31)*3.2,-1,1),D=V((M-.46)*2.7,-1,1),m(z,D)),(!p||performance.now()>S)&&d.look(e.clientX,e.clientY)}function F(e){u=e;let[o,M,g,I]=nt[e];t.style.setProperty("--nc-light",I),n(".nc-destination b").textContent=o,n(".nc-destination p span").textContent=M;for(let r of at("[data-stop]",i))r.setAttribute("aria-current",String(+r.dataset.stop===e));p&&_(e);let Z=n(".nc-save");Z.href="./art/night/gate"+e+".webp",Z.download="NC - "+g+".webp"}function q(e,o){b||!p||e===u||e<0||e>=nt.length||(b=!0,X("notch"),Y()&&X("rail",0,{pan:o*.29,rate:1.04}),t.classList.add("tunnel"),d.to(e,o,()=>{F(e),X("latch",0,{pan:o*.32,level:.39,rate:.94})},()=>{b=!1,t.classList.remove("tunnel"),S=performance.now()+640}))}function T(e){q((u+e+6)%6,e)}let j=e=>Y()?new Promise(o=>setTimeout(o,e)):Promise.resolve();async function Q(e=0,o=0){if(b||p)return;b=!0,x.classList.add("flying");let M=x.getBoundingClientRect(),g=w.getBoundingClientRect(),I=g.x+g.width*.5-(M.x+M.width*.5),Z=g.y+g.height*.5-(M.y+M.height*.5),r=V(g.width*1.41/M.width,.48,1),v=`translate3d(${I}px,${Z}px,1px) rotate(-5deg) scale(${r})`;m(-.26,-.11);let C=J(f,[{transform:f.style.transform||"rotate(-8deg)"},{transform:`translate3d(${I*.65+e*.35}px,${Z*.6+o*.4-g.height*.11}px,22px) rotate(6deg) scale(${r*1.2})`,offset:.67},{transform:v}],e||o?204:443,{easing:"cubic-bezier(.37,0,.56,1)"});f.style.transform=v,C&&await C.finished.catch(()=>{}),!h&&(x.classList.remove("flying"),t.classList.remove("near"),t.classList.add("paid"),A.textContent="Проходи",X("beep",0,{pan:.32}),J(w,[{scale:1},{offset:.3,scale:.965},{scale:1}],260),await j(475),!h&&(p=!0,t.classList.add("passing"),d.enter(!0),_(u),S=performance.now()+700,X("rail",0,{level:.72,rate:.81,pan:.27}),U.inert=!0,B.inert=!1,t.focus({preventScroll:!0}),await j(620),b=!1))}function st(){if(!p||b)return;b=!0,p=!1,d.enter(!1),B.inert=!0,U.inert=!1,t.classList.remove("passing","paid"),A.textContent="Приложи карту",X("release",0,{rate:1.24});let e=f.style.transform;f.style.transform="",J(f,[{transform:e},{offset:.56,transform:"translate3d(4%,0,54px) rotate(-11deg)"},{transform:"rotate(-8deg)"}],649),m(-.23,.24),t.focus({preventScroll:!0}),j(400).then(()=>{b=!1})}function it(e){e!==R&&(R=e,t.classList.toggle("near",e),b||(A.textContent=e?"Отпусти карту":"Приложи карту"),e&&X("notch",0,{pan:.48}))}f.onpointerdown=e=>{b||p||e.button!==0||l||(l={startX:e.clientX,startY:e.clientY,id:e.pointerId,pad:w.getBoundingClientRect(),box:x.getBoundingClientRect(),on:!1},f.setPointerCapture(e.pointerId))},f.onpointermove=e=>{if(!l||l.id!==e.pointerId)return;let o=e.clientX-l.startX,M=e.clientY-l.startY;if(!l.on&&Math.hypot(o,M)<5)return;l.on||(x.classList.add("moving"),X("notch",0,{pan:-.3})),l.on=!0,l.x=o,l.y=M;let{pad:g,box:I}=l,Z=Math.hypot(I.x+I.width*.5+o-(g.x+g.width*.5),I.y+I.height*.5+M-(g.y+g.height*.5)),r=Math.hypot(e.clientX-(g.x+g.width*.5),e.clientY-(g.y+g.height*.5)),v=V(1.31-Z/g.width);it(Z<g.width*.86||r<g.width*.6),f.style.transform=`translate3d(${o}px,${M}px,32px) rotate(${-8+13*v}deg) scale(${1-v*.22})`,m(V(o/I.width,-.7,.78),V(M/I.height,-.8,.81))};function ft(e){if(!l||l.id!==e.pointerId)return;let o=l;if(l=null,x.classList.remove("moving"),!o.on)return;if(P=performance.now()+285,R&&e.type==="pointerup"){Q(o.x,o.y);return}it(!1),m(z,D);let M=f.style.transform;f.style.transform="",J(f,[{transform:M},{transform:"rotate(-8deg)"}],459)}f.onpointerup=f.onpointercancel=f.onlostpointercapture=ft,f.onclick=e=>{(!e.detail||performance.now()>P)&&Q()},w.onclick=()=>Q(),a.onclick=G,t.onpointermove=O,H.onpointerdown=e=>{!p||b||$||e.button!==0||($={x:e.clientX,y:e.clientY,id:e.pointerId,at:d.begin()},H.setPointerCapture(e.pointerId),y&&d.stroke(e.clientX,e.clientY,!0),H.classList.add("sweeping"))},H.onpointermove=e=>{$?.id===e.pointerId&&(y&&d.stroke(e.clientX,e.clientY,!1),innerWidth<innerHeight*1.67&&d.pan($.at+($.x-e.clientX)/(innerHeight*1.31)))},H.onpointerup=H.onpointercancel=H.onlostpointercapture=e=>{$?.id===e.pointerId&&($=null,d.release(),H.classList.remove("sweeping"),S=performance.now()+900)},n(".nc-rain").onclick=e=>{y=!y,d.wet(y),e.currentTarget.setAttribute("aria-pressed",String(y)),X("notch")},n(".nc-save").onclick=()=>X("film"),n(".nc-pocket").onclick=st;for(let e of at("[data-stop]",i))e.onclick=()=>q(+e.dataset.stop,Math.sign(+e.dataset.stop-u));for(let e of at("[data-next]",i))e.onclick=()=>T(+e.dataset.next);return i.keyNav=e=>{let{code:o}=e;!p&&o==="KeyF"?(G(),e.preventDefault()):!p&&(o==="Enter"||o==="Space")&&!e.target.closest("button,a")?(Q(),e.preventDefault()):p&&(o==="ArrowLeft"||o==="ArrowRight")?(T(o==="ArrowLeft"?-1:1),e.preventDefault()):p&&o==="Backspace"&&(st(),e.preventDefault())},i.addEventListener("close",()=>{h=!0,d.dispose()},{once:!0}),t.focus({preventScroll:!0}),_(),F(0),t.classList.toggle("no-shift",!Y()),m(z,D),n(".nc-back").setAttribute("aria-hidden","true"),J(x,[{transform:"translate3d(-30%,70%,145px) rotate(-13deg)",opacity:0},{offset:.7,transform:"translate3d(1%,0%,0) rotate(1.3deg)",opacity:1},{transform:"none"}],700),X("release",0,{rate:1.12}),i}export{zt as nighttram};
