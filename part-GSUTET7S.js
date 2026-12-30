import{a as Pe,b as Ie,c as Se}from"./part-PMJKSMRT.js";import{c as P}from"./part-YCGUOFBI.js";import{S as me,U as Fe,e as ze,m as L,q as F,r as qe,t as ve}from"./part-OWJHZETU.js";var Xe=`
uniform vec4 crop;
uniform vec2 size;
uniform float hour,time,curb,pull;
uniform sampler2D light,shade,asphalt;
uniform vec3 drops[7];
vec2 grain(vec2 p){return textureLod(asphalt,p/512.,0.).xy;}
vec2 dice(vec2 p){return grain(floor(p)+.5);}
vec3 block(vec2 p,float d){
 vec2 uv=bound(p/vec2(2580.,1200.));
 if(hour<.0001)return textureLod(light,uv,d).rgb;
 if(hour>.9999)return textureLod(shade,uv,d).rgb;
 vec3 n=textureLod(light,uv,d).rgb;
 vec3 sun=textureLod(shade,uv,d).rgb;
 // Загораются сначала окна, затем сама вывеска.
 float delay=.081*smoothstep(.56,.95,n.r)*smoothstep(.28,.7,n.b);
 float threshold=smoothstep(0.,1.,sat((hour+delay)*1.21-.12+p.y*.000064));
 return sqrt(mix(n*n,sun*sun,threshold));
}
vec2 splash(vec2 p,float age){
 float dist=length(p);
 float travel=dist-age*.82;
 float l=sin(travel*57.)*bell((travel+.04)*11.);
 return p/max(.001,dist)*l*(1.-age);
}
vec2 rings(vec2 p,float t){
 vec2 shift=vec2(0.);
 for(int i=0;i<7;i++){
   float a=t-drops[i].z;
   if(a<0.||a>.998)continue;
   vec2 d=(p-drops[i].xy)/vec2(193.,61.);
   if(iso(d)<1.45)shift+=splash(d,a);
 }
 vec2 cell=p/vec2(132.,25.);
 for(int k=0;k<2;k++){
   vec2 home=floor(cell);
   vec2 q=dice(home);
   float a=fract(t*(.57+q.x*.47)+q.y);
   vec2 unit=fract(cell)-.28-q*.44;
   shift+=splash(unit*3.85,a)*.188;
   cell=cell*1.521+38.77;
 }
 return shift;
}
float streak(vec2 v){
 vec2 grain=grain(v*vec2(.206,1.14));
 return grain.x*.22+grain.y*.47;
}
vec3 tarmac(vec2 p,float y){
 // Передний ряд луж отражает верхний этаж. Под колёсами виден только низ дверей.
 float z=.38+1.35*y;
 vec2 point=vec2((p.x-1112.)/z+1520.,p.y*2.3/z);
 vec2 groove=grain(point*vec2(.0073,.0108));
 vec2 wide=grain(point*vec2(.0034,.012));
 vec2 seam=grain(point*vec2(.031,.041));
 vec2 salt=dice(point*vec2(.71,.98))-.5;
 vec2 body=grain(point*vec2(.27,.91));
 float frost=grain(point*vec2(.114,.57)).x;
 float rip=groove.x*.4+wide.y*.48+seam.x*.21+.11*frost+salt.x*.1;
 float depth=smoothstep(.486,.796,rip+.09);
 float water=mix(.11,1.,depth);
 vec2 sp=rings(p,time);
 vec2 drips=vec2(sin(time*.74+point.y*.01),time*.61);
 float wind=grain(point*vec2(.042,.33)+drips).r-.5;
 vec2 d=(seam-.5)*vec2(.59,1.)+(body-.5)*vec2(.48,.85)+salt*.49;
 d.y+=(frost-.5)*1.06+wind*.24+(wide.y-.5)*.34;
 d.x+=(wide.x-.5)*.52;
 d*=mix(vec2(26.,182.),vec2(10.,21.),depth)*(.33+.85*smoothstep(0.,.51,y));
 d+=sp*vec2(33.,117.)*(.75+.45*depth);
 float edge=1.-exp(-y*30.);
 d*=edge;
 float offset=y*877.;
 float k=smoothstep(0.,.37,y);
 vec2 s=vec2(p.x,1204.-offset)+d;
 float lod=mix(3.,.42,depth)*edge+.46;
 vec3 a=block(s,lod);
 vec3 b=block(s+vec2(0.,31.)*k,lod+1.43);
 vec3 glow=block(vec2(s.x,1176.-offset),5.1);
 vec3 r=.84*a+.16*b;
 vec3 pavement=mix(vec3(.07,.042,.132),vec3(.285,.21,.318),hour);
 float grit=.41+frost*.27+salt.y*.26+body.y*.38;
 vec3 diffuse=pavement*grit;
 vec3 base=mix(diffuse,r*(1.02-y*.44)+.045*glow,water*.82+.081);
 base+=glow*glow*(.64-.33*hour)*grit*(1.-depth*.68);
 float petrol=bell((p.x-640.+d.x*1.6)/(5.+64.*y+26.*frost));
 float rear=bell((p.x-1369.+d.x*.9)/(9.+73.*y+13.*frost));
 base+=pow(grit,4.)*vec3(.19,.23,.39)*petrol*bell((y-.26)*1.72)*(1.-hour);
 base+=vec3(.34,.015,.095)*rear*pow(grit,2.5)*bell((y-.17)*1.28)*(1.-hour);
 base+=vec3(.121,.164,.216)*max(sp.x,sp.y)*(.73+depth);
 float wet=smoothstep(.735,.995,body.y+salt.x*.2)*smoothstep(.48,.78,grain(point*.35).y);
 base+=wet*(.69-depth*.37)*(.16+.84*glow);
 return base;
}
void main(){
 vec2 uv=st;
 vec2 p=crop.xy+st*crop.zw;
 vec3 rgb;
 float y=(st.y-curb)/(1.-curb);
 vec2 v=st-.5;
 if(st.y<=curb){
    // Только верхушки пальм. Дом, неон и машина неподвижны.
    float fronds=0.;
    fronds+=bell((p.x-486.)*.0036)*smoothstep(835.,1073.,1260.-p.y);
    fronds+=bell((p.x-1690.)*.0038)*smoothstep(705.,1126.,1260.-p.y);
    fronds+=bell((p.x-2350.)*.0031)*smoothstep(652.,1038.,1260.-p.y);
    p.x+=fronds*(4.1*sin(time*1.45+p.x*.0171+p.y*.008)+2.6*cos(time*2.76+p.x*.0081));
    float ld=max(0.,log2(1.48*crop.z/size.x)-.31);
    rgb=block(p,ld);
    vec2 vp=vec2((p.x-651.)/220.,(p.y-1093.)/13.);
    float lightCut=exp(-iso(vp));
    vec2 gp=(p-vec2(1000.,660.))/vec2(273.,66.);
    float neon=.71+.09*sin(122.*time)*sin(53.*time)+pull*2.;
    rgb+=(1.-hour)*(vec3(.19,.08,.36)*lightCut+vec3(.158,.021,.103)*exp(-iso(gp))*neon);
 }else rgb=tarmac(vec2(p.x,p.y-1200.),y);
 float shadeFactor=1.-.56*dot(v,v);
 rgb=rgb*shadeFactor+(1.-shadeFactor)*vec3(.032,.022,.067);
 float lum=dot(rgb,vec3(.26,.6,.14));
 rgb=mix(vec3(lum),rgb,1.057);
 // Не окрашивать весь экран одним фильтром: фиолетовый поднимается только в тёмных участках.
 rgb+=bell(lum*5.)*vec3(.019,.002,.027);
 rgb+=(dice(gl_FragCoord.xy).r-.5)*.034;
 pigment=vec4(rgb,1.);
}`;function Re(c,O,f,t){let h=Se(c,Xe,{light:O,shade:f,asphalt:null},t);if(!h)return null;let{gl:x,at:i}=h;return{target:c,draw({cx:R,cy:T,W:$,H:C,t:s,level:p,curb:l,points:w,flick:g}){x.uniform4f(i.crop,R,T,$,C),x.uniform2f(i.size,c.width,c.height),x.uniform1f(i.curb,l),x.uniform1f(i.hour,p),x.uniform1f(i.time,s),x.uniform3fv(i.drops,w),x.uniform1f(i.pull,g),h.draw()},dispose:h.dispose}}function Ve(c,O,f){let t=c.getContext("2d",{alpha:!1}),h=null,x=($,C,s,p,l,w,g)=>{let d=$.naturalWidth/2580;t.globalAlpha=C,t.drawImage($,p*d,l*d,w*d,(1200-l)*d,0,0,c.width,s)},i=1143,R=()=>(i=i*16807%2147483647,i/2147483647),T=Array.from({length:1024},()=>[R()-.5,R()-.5,R()-.5]);return{target:c,draw({cx:$,cy:C,W:s,H:p,t:l,level:w,curb:g,points:d}){let v=c.width,b=c.height,k=Math.round(b*g);w<.999&&x(O,1,k,$,C,s,p),w>.001&&x(f,w,k,$,C,s,p),t.globalAlpha=1;let B=b-k;t.fillStyle=w>.5?"#50425c":"#190c2a",t.fillRect(0,k,v,B);let z=Math.max(1,B/271|0);for(let r=0;r<B;r+=z){let m=r/B,D=r/z,[W,V,y]=T[D%1024],a=(W+V*.34+Math.sin(r*.32+l)*.06)*m,j=Math.min(k-z,Math.max(0,k-(m*877+a*113)*b/p)),Y=(y+.16*Math.sin(r*.97+l))*v*(.002+.013*m);t.globalAlpha=.75+.23*W-.25*m,t.drawImage(c,0,j,v,z,Y,k+r,v,z)}t.globalAlpha=1;for(let r=0;r<d.length;r+=3){let m=l-d[r+2];if(m<0||m>1)continue;let D=v*(d[r]-$)/s,W=k+b*d[r+1]/p;t.save(),t.beginPath(),t.rect(0,k,v,B),t.clip();let V=m*133*v/s;for(let y=0;y<3;y++)t.beginPath(),t.ellipse(D,W,V+y*4,V*.22+y,0,0,Math.PI*2),t.strokeStyle="rgba(253,235,255,"+(1-m)*(.52-y*.11)+")",t.stroke();t.restore()}let E=t.createRadialGradient(v*.42,b*.47,b*.15,v*.45,b*.46,Math.max(v,b)*.69);E.addColorStop(0,"#160b2b00"),E.addColorStop(1,"#160b2b67"),t.fillStyle=E,t.fillRect(0,0,v,b)},dispose(){}}}var se="./art/vice/",Ee=Math.PI,ge=Ee/180,je=`<svg viewBox="0 0 32 48" aria-hidden="true">
 <defs><linearGradient id="alloyVC" x1="0.2" y1="0.9" x2="0.9" y2="0.13">
 <stop stop-color="#77383f"/><stop offset=".19" stop-color="#fbcd8e"/><stop offset=".29" stop-color="#5a2736"/><stop offset=".51" stop-color="#ffe0ac"/><stop offset=".57" stop-color="#96726b"/>
 <stop offset=".76" stop-color="#b67d55"/><stop offset=".82" stop-color="#fffbea"/><stop offset=".93" stop-color="#653844"/><stop offset="1" stop-color="#ffbc85"/></linearGradient></defs>
 <path d="M15 44C34 44 33 4 16 4C-2 4 -3 44 17 44" stroke="#431524" stroke-width="4.4" fill="none"/>
 <path d="M15 44C34 44 33 4 16 4C-2 4 -3 44 17 44" stroke="url(#alloyVC)" stroke-width="3.25" fill="none"/>
 <path d="M15 43C34 43 33 3 16 3C-2 3 -3 43 17 43" stroke="#ffeaba99" stroke-width=".7" fill="none"/>
</svg>`,He=`<svg viewBox="0 0 32 48" aria-hidden="true"><path d="M15 44C32 44 34 11 21 5" stroke="#24041580" stroke-width="4" fill="none"/>
<path d="M15 44C32 44 34 11 21 5" stroke="url(#alloyVC)" stroke-width="3.25" fill="none"/>
<path d="M15 43C32 43 34 10 21 4" stroke="#ffdec8aa" stroke-width=".5" fill="none"/></svg>`,Ye='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="1.55"><circle cx="12" cy="12" r="5"/><path d="M12 1v2m-8 1L5.5 5.5M1 12h2m1 8L5.5 18.5M12 21v2m6.5-4.5L20 20m1-8h2m-3-8-1.5 1.5"/></svg>',Ge='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65"><path d="M20.9 13A9 9 0 0 1 11 3a9.2 9.2 0 1 0 9.9 10Z"/></svg>',Ke='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-width="1.6"><path d="M2.4 19V7.1h5l1.5-2.85h6.2l1.45 2.85h5.1V19Z"/><circle cx="12" cy="12.88" r="3.86"/><path d="M17.6 9.7h1.66"/></svg>',Ne=new Float32Array(21),Oe=()=>Promise.all(["boulevard","pension"].map(c=>Pe(se+c+".webp"))),Te=c=>c*c*(3-2*c),Ze=()=>`
<div class="ocean-view" tabindex="-1" autofocus>
 <canvas class="at-curb" aria-label="На Оушен-драйв после дождя"></canvas>
 <div class="lanyard">
    <i class="chain-back"></i><i class="chain" aria-hidden="true"></i>
    <button class="fob" aria-label="Перевернуть брелок. Потяни за него вниз, чтобы сменить время суток" aria-pressed="false">
      <span class="motel-ring">${je}</span>
      <span class="room-key"><img src="${se}chain-key.webp" draggable="false" alt=""></span>
      <span class="tag207">
          <span class="tag-edge"></span>
          <span class="obverse"><img src="${se}room207.webp" draggable="false" alt=""></span>
          <span class="check-out"><img src="${se}room-return.webp" draggable="false" alt=""></span>
      </span>
      <span class="ring-bridge">${He}</span>
    </button>
    <div class="tug-cue">${ve("down")}<span>Потяни за ключ</span></div>
 </div>
 <div class="hotel-control">
   <button data-noon type="button" title="Потяни за ключ или нажми сюда">${Ye}<span>Включить солнце</span></button>
   <button data-souvenir type="button" aria-label="Сохранить открытку без кнопок и брелка" disabled>${Ke}<span>Снять открытку</span></button>
 </div>
 <button class="round exit" aria-label="Закрыть" data-close>${ve("close")}</button>
</div>`;function at(c){let O=Oe(),f=Fe("screen motel",Ze(),c.inlay),t=e=>ze(e,f),h=t(".ocean-view"),x=t(".lanyard"),i=t(".fob"),R=t(".tag207"),T=t(".room-key"),$=t("[data-noon]"),C=t("[data-souvenir]"),s=t("canvas"),p=1,l=1,w=null,g=null,d=null,v=!1,b=0,k=0,B=performance.now(),z=Ne.slice(),E=0,r=!1,m=0,D=0,W=0,V=0,y=0,a,j=0,Y=0,Z=0,A=F()?-14:-2.85,H=F()?28:0,J=F()?-6:-10,G=0,Q=F()?26:32,U=0,_=0,I=!1,be=0,ee=!1,te=0,re=0,K=0,oe=0,ae=0,S=.7,ye=0,ie=0,xe=0,we=0;z.fill(-1e4),P("keys",0,{pan:.48,level:.78});function ke(){let e=h.getBoundingClientRect();p=e.width,l=e.height,S=L(.699+.046*(p/l-1.5),.68,.76);let o=Math.min(1168/S,Math.max(912/S,2490*l/p)),n=Math.min(2500,o*p/l);o=Math.max(848/S,o);let u=L(993-n*L(.5-(p/l-.76)*.127,.392,.5),24,2556-n);d={W:n,H:o,cx:u,cy:1200-o*S,curb:S};let M=Math.min(devicePixelRatio||1,v?1:2,Math.sqrt((v?118e4:54e5)/(p*l)));s.width=Math.round(M*p),s.height=Math.round(M*l),ye=x.offsetHeight,ie=i.offsetWidth,X(),q()}function Me(){let e=d.cx+L(K*Math.min(d.W*.023,23),-d.cx,2580-d.W-d.cx),o=d.H+L(oe*10,-7,9);return{...d,cx:e,H:o,cy:1200-o*S,t:y,level:m,points:z,flick:D}}function X(){!g||!d||f.closing||(g.draw(Me()),ee=!1)}function le(e=!1){if(!(!f.open||f.closing)){if(e){g?.dispose();let o=s.cloneNode(!1);s.replaceWith(o),s=o,g=Ve(s,...w),v=!0}else{try{g=Re(s,...w,()=>le(!0))}catch(o){console.warn("Ocean View",o)}if(!g)return le(!0)}h.classList.add("ready"),C.disabled=!1,ke()}}O.then(e=>{w=e,le()}).catch(()=>{f.open&&me("Не загрузилась улица. Закрой и открой ключ заново.",!0)});function ce(){I=!I,F()&&(U+=I?121:-105,G+=I?-71:86,H+=I?-14:16),i.setAttribute("aria-pressed",I),P("keys",0,{pan:.44,rate:I?.968:1.17,level:.72}),q()}function pe(){h.classList.add("pulled"),r=!r,$.innerHTML=r?Ge+"<span>Зажечь неон</span>":Ye+"<span>Включить солнце</span>",D=F()?1:0,V=m,W=performance.now(),F()||(m=+r),P("lamp",.021,{pan:.37,rate:r?.79:1.09}),F()&&(Y<3&&(Y=Math.min(36,l*.064),Z=138,U+=119,G-=111),P("keys",.13,{level:.54,pan:.38})),ee=!0,q()}$.onclick=pe;async function Ce(){if(!(!g||C.disabled)){C.disabled=!0;try{let e=s.width,o=s.height,n=L((v?1840:3100)/Math.max(e,o),1,4),u=document.createElement("canvas");u.width=Math.round(e*n),u.height=Math.round(o*n),P("exposure",0,{level:.71}),qe(h,[{filter:"brightness(1)"},{filter:"brightness(2.1)",offset:.16},{filter:"brightness(1)"}],380);try{n>1.001&&(s.width=u.width,s.height=u.height),X(),u.getContext("2d",{alpha:!1}).drawImage(s,0,0,u.width,u.height)}finally{n>1.001&&(s.width=e,s.height=o,X())}if(!await Ie(u,"Vice City - Ocean Drive "+(m>.5?"day":"night")+".jpg"))throw Error()}catch{me("Не удалось снять открытку",!0)}finally{C.disabled=!1}}}C.onclick=Ce;function q(){!b&&f.open&&!f.closing&&!document.hidden&&(b=requestAnimationFrame(Be))}let N=()=>F()&&!document.hidden;function de(){x.style.transform=`translateY(${Y}px) rotate(${A}deg)`,T.style.transform=`translateY(-5.6%) rotate(${Q}deg) scale(-.50,.50) scaleX(${.935+.06*Math.cos((A-H*.1)*ge*4)})`,R.style.transform=`rotate(${J}deg) rotateY(${_+A*.45+H*.11}deg)`,R.style.setProperty("--gleam",36-42*Math.sin((_+A)*ge)+.13*G+"%")}function Be(e){if(b=0,!f.open||f.closing)return;let o=N(),n=L((e-(k||e-14))*.001,0,.057);if(k=e,!o){Y=a?j:0,A=a?ae:-2.85,_=I?180:0,m=+r,K=oe=0,Q=32,J=-9,de(),X(),g&&requestAnimationFrame(()=>{f.open&&!N()&&(X(),requestAnimationFrame(()=>{f.open&&!N()&&X()}))});return}y=(e-B)*.001,K+=(te-K)*(1-Math.exp(-n*6)),oe+=(re-oe)*(1-Math.exp(-n*6)),m!==+r&&(m=V+(+r-V)*Te(L((e-W)/882)),ee=!0),D*=Math.exp(-n*5.8);let u=Math.max(1,Math.ceil(n*165)),M=n/u;for(let ne=0;ne<u;ne++){let We=a?ae:-2.85+K*1.64+Math.sin(y*1.76)*.73,ue=(a?510:37)*(We-A)-(a?36:2.44)*H;H+=ue*M,A+=M*H,A=L(A,-49,57),Z+=((a?675:304)*((a?j:0)-Y)-(a?39:16)*Z)*M,Y+=Z*M,G+=M*((-9.25+Math.sin(y*2)*.32-J)*84-4.41*G-.68*ue),J+=M*G,U+=M*((32.5-Q)*122-3.48*U-.85*ue-.32*Z),Q+=M*U}_+=((I?180:0)-_)*(1-Math.exp(-n*8.3)),de();let he=v?21:Math.abs(K-te)>.02||y<we?60:37;(ee||e-be>=999/he)&&(X(),be=e),q()}let fe=!1;i.onpointerdown=e=>{e.button||a||(h.classList.add("touched"),a={id:e.pointerId,x:e.clientX,y:e.clientY,theta:A,t:e.timeStamp,max:0,arm:!1},i.setPointerCapture(e.pointerId),fe=!1,j=0,ae=A,q())},i.onpointermove=e=>{if(e.pointerId!==a?.id)return;let o=e.clientX-a.x,n=e.clientY-a.y;a.max=Math.max(a.max,Math.hypot(o,n)),ae=L(a.theta-Math.atan2(o,Math.max(ie*.7,ye+n+ie*.7))/ge,-48,52),a.max>5&&(fe=!0);let u=Math.min(112,l*.116);j=n>0?u*Math.tanh(n/u):Math.max(n*.33,-44),!a.arm&&n>Math.min(47,l*.061)&&n>Math.abs(o)*.28?(P("notch",0,{pan:.54}),a.arm=!0,h.classList.add("tension")):a.arm&&n<15&&(a.arm=!1,h.classList.remove("tension")),q()};function De(e){if(e.pointerId!==a?.id)return;let o=a;a=null,h.classList.remove("tension"),e.type==="pointerup"&&(o.arm?pe():fe?P("keys",0,{pan:.46,level:.66}):ce()),q()}i.onpointerup=i.onpointercancel=i.onlostpointercapture=De,i.onclick=e=>{e.detail===0&&!e.pointerType&&ce()};function Le(e,o){if(e.target!==s||!g)return;let n=e.clientY/l;if(n<S||e.timeStamp-xe<(o?22:78)||!N()&&!o)return;xe=e.timeStamp;let{cx:u,W:M,H:he}=Me(),ne=E%7;N()||z.fill(-1e4),z.set([u+M*e.clientX/p,he*(n-S),y-(N()?0:.237)],ne*3),E++,we=y+.72,o&&P("drop",0,{pan:L(e.clientX/p*2-1,-1,1)}),q()}h.onpointerdown=e=>Le(e,!0),h.onpointermove=e=>{te=e.clientX/p*2-1,re=e.clientY/l*2-1,a||Le(e,!1)},h.onpointerleave=()=>{te=0,re=0},f.keyNav=e=>{if(!e.repeat){if(e.code==="KeyF")ce();else if(e.code==="KeyD"||e.key==="ArrowDown")pe();else if(e.code==="KeyP")Ce();else return;e.preventDefault()}};let $e=new ResizeObserver(ke),Ae=()=>{document.hidden?(cancelAnimationFrame(b),b=0):(k=0,q())};return $e.observe(h),document.addEventListener("visibilitychange",Ae),f.addEventListener("close",()=>{document.removeEventListener("visibilitychange",Ae),$e.disconnect(),cancelAnimationFrame(b),g?.dispose(),g=w=null,P("keys",0,{level:.39,rate:1.08,pan:.35})},{once:!0}),de(),q(),f}export{at as ocean};
