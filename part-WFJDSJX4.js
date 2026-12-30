import{a as ze}from"./part-6LYHZ74W.js";import{a as Z,c as Me}from"./part-PMJKSMRT.js";import"./part-6APMB65C.js";import{c as P}from"./part-YCGUOFBI.js";import{T as we,U as ke,e as x,g as ye,m as b,q as ce,r as xe,t as O}from"./part-OWJHZETU.js";var Le=`
uniform sampler2D proof,back,phosphor,foil,dust,barrier;
uniform float shutter;
uniform vec2 glassSize, light, sheet;
uniform vec4 pivot;
uniform float knob, reach;
uniform int taking;
const vec2 span=vec2(.397,.2514333333);
float roundBox(vec2 x,vec2 size,float r){
 vec2 a=abs(x)-size+r;
 return length(max(a,0.))+min(max(a.x,a.y),0.)-r;
}
mat3 lens(vec3 a){
 vec3 s=sin(a),c=cos(a);
 return mat3(c.z,s.z,0., -s.z,c.z,0.,0.,0.,1.)*mat3(1.,0.,0.,0.,c.x,s.x,0.,-s.x,c.x)*mat3(c.y,0.,-s.y, 0.,1.,0.,s.y,0.,c.y);
}
float across(vec2 p){
 float t=knob*1.117-.5585-p.x+.033*p.y;
 return smoothstep(-.072,.072,t);
}
vec3 exposure(vec2 tc,vec3 e,vec3 n,vec2 pos,bool reverse,float grade,float border){
 vec2 q=tc-.5;
 float inky=across(pos);
 vec4 metal=texture(foil,tc);
 vec2 m=reverse?vec2(0.):metal.rb;
 float printHeight=reverse?0.:metal.g;
 vec3 paper=reverse?texture(back,tc).rgb:texture(proof,tc).rgb;
 vec3 detail=texture(phosphor,tc).rgb;
 // Полосатая плёнка. Шесть фаз читаются через щели, соседний кадр проступает с края.
 if(shutter>=0.&&!reverse){
    float channel=tc.x*326.+.02*tc.y;
    float tick=shutter+tc.x*.27;
    float diff=fract(channel);
    float field=smoothstep(.22,.74,diff);
    float z=mod(floor(tick+diff*.32),6.);
    vec2 shift=vec2(mod(z,3.),floor(z*.333334));
    vec2 b=(clamp(tc,vec2(.002),vec2(.998))+shift)/vec2(3.,2.);
    vec2 s=tc/vec2(3.,2.);
    detail=textureGrad(barrier,b,dFdx(s),dFdy(s)).rgb;
    float blur=smoothstep(.47,1.56,fwidth(channel));
    detail*=1.-(1.-blur)*(.151*field+.12*abs(diff-.5));
    detail+=vec3(.034,.079,.12)*bell((diff-.19)*10.)*(1.-blur);
 }
 vec2 silk=texture(dust,tc*vec2(3.1,1.9)).rg-.5;
 vec2 warp=texture(dust,tc*vec2(.1,.085)).rg-.5;
 float scratch=texture(dust,tc*vec2(1.7,.58)*mat2(.92,.42,-.42,.92)).r;
 n=normalize(n+vec3(warp*.008+silk*.012,0.));
 vec3 r=reflect(-e,n),metallic=vec3(0.);
 vec2 rr=r.xy+light*vec2(.29,.175);
 float bar=rr.x-.32*rr.y;
 float narrow=bell((bar+.33)*29.);
 float soft=bell((bar+.41)*6.)+.34*bell((bar-.43)*8.);
 float soft2=bell((rr.y+.338)*12.);
 float strip=bell((bar-.47)*29.)+.47*soft2;
 vec3 bounce=vec3(.94,.97,1.);
 vec3 sky=vec3(.99,.88,.79);
 float contact=max(0.,dot(n,normalize(vec3(-.2,-.55,1.))));
 float varnish=m.y*.59+.33*m.x;
 float spec=(.022+soft*.18+narrow*.21+strip*.091);
 float shine=(.3+varnish*1.4);
 float edge=pow(1.-clamp(dot(n,e),0.,1.),4.);
 float curve=.092*rr.y+.066*(warp.y+silk.x*.07);
 float silkAngle=tc.x*.69+tc.y*.392+curve;
 float halo=(.52+.48*cos((q.y+q.x*.46)*83.+rr.x*21.));
 float cut=1.-smoothstep(.0,.32,abs(sin((q.x*1.1+q.y*2.35)*5.31)));
 float peak=1.-smoothstep(.14,.46,abs(rr.x+.43*rr.y+.15+curve));
 float arc=atan(q.y,q.x+.067)*.55;
 vec3 tones=.51+.48*cos(6.28318*(vec3(.0,.287,.589)+vec3(bar+rr.y*.86+silkAngle*1.8+arc*.12+cut*.06)));
 float etched=.76+.12*cos(rr.x*14.+length((q+vec2(.032,-.18))*vec2(1.,.52))*108.)+.09*halo;
 float burnish=etched*(.16+.73*peak);
 paper*=.81+contact*.206-.061*dot(q,q)+printHeight*.085;
 paper+=.22*m.y*soft;
 paper=mix(paper,paper*vec3(.42,.52,.56)+tones*burnish+.167*strip,m.x*.83);
 // Отражение в прозрачном верхнем слое, отдельно от печати под ним.
 paper+=shine*spec*mix(sky,bounce,.47);
 if(reverse)detail=vec3(.065,.058,.2)+paper*vec3(.34,.81,.94)+vec3(.1,.37,.31)*smoothstep(.02,.31,paper.r-paper.g);
 else {
   vec3 bloom=shutter<0.?textureLod(phosphor,tc,3.8).xyz:detail*.57;
   detail=detail*vec3(1.,1.005,1.05)+bloom*.123+vec3(.026,.013,.105)*(.3+peak)+paper*.048;
 }
 vec3 rgb=mix(paper,detail+vec3(.29,.29,.88)*spec,inky);
 vec3 rim=mix(vec3(1.,.96,.89),vec3(.42,.58,1.),inky);
 float wall=pow(1.-sat(border*465.),1.8);
 rgb+=.082*bell((knob*1.117-.5585-pos.x+.033*pos.y)*65.)*vec3(.37,.2,1.);
 rgb+=silk.r*.019+sat((scratch-.927)*20.)*(.029+soft*.061)+edge*rim*.31;
 rgb=mix(rgb,rim*vec3(.73,.73,.68),wall*.85);
 return rgb*grade;
}
void main(){
 vec2 uv=st;
 if(taking==1){
   float side=cos(pivot.y)<0.?-1.:1.;
   vec2 px=(uv-.5)*2.*span;
   vec2 film=px*vec2(side,1.);
   vec3 eye=normalize(vec3(-px,1.72));
   vec3 col=exposure(uv,eye,vec3(0.,0.,1.),film,side<0.,1.,.009);
   pigment=vec4(col,1.);return;
 }
 vec2 p=(uv-.5)*glassSize+sheet;
 vec2 o=p-vec2(.5,.356);
 float px=dFdx(p.x);
 float tex=texture(dust,p*vec2(3.2,3.22)).g;
 float z=1.84;
 vec3 eye=vec3(0.,.022,z);
 vec3 r=vec3(o,0.)-eye;
 mat3 M=lens(pivot.xyz);
 float swivel=abs(sin(pivot.y));
 float size=(1.-swivel*.125)*reach;
 vec3 center=vec3(.0,.003*swivel,pivot.w+.313*swivel);
 vec3 N=M[2];
 float forward=dot(eye-center,N);
 float up=sign(forward);
 float denom=dot(r,N);
 vec2 coated=p-vec2(.5,.357);
 float lensArea=1.-smoothstep(.0,.004,roundBox(coated,vec2(.449,.298),.005));
 float intensity=across(coated);
 float spare=1.-smoothstep(.001,.12,roundBox(coated,vec2(.443,.278),.017));
 float a=lensArea*.185+intensity*spare*.84;
 vec3 color=mix(vec3(1.,.983,.811),vec3(.097,.066,.313)+vec3(.138,.083,.46)*(.71-.52*length(coated)),sat(intensity*5.2));
 color+=.029*(tex-.5);
 color+=.15*vec3(.63,.28,1.)*bell((knob*1.117-.5585-o.x+.033*o.y)*47.);
 // Перспективная тень по стеклу, вторая плоская - от рамки и лампы под ней.
 vec3 dir=normalize(vec3(.103+.039*light.x,.192+.055*light.y,-1.));
 vec3 from=vec3(o,0.)-center;
 float onLight=dot(from,N)/dot(dir,N);
 vec3 base=transpose(M)*(from-dir*onLight);
 float gap=roundBox(base.xy,span*size,.023);
 float penumbra=.0027+max(0.,onLight)*.4;
 float shadow=(1.-smoothstep(-penumbra,penumbra*1.6,gap))*.43*sat(onLight*380.);
 float ss=roundBox(o-vec2(.001,.004),vec2(max(.02,abs(cos(pivot.y)))*span.x,span.y)*size,.02);
 shadow+=.3*(1.-smoothstep(-.069,.059,ss))*exp(-center.z*7.);
 float area=shadow*(1.-.7*intensity);
 color=mix(color,vec3(.025,.034,.045),area/max(.001,a*(1.-area)+area));
 a+=area*(1.-a);
 if(abs(denom)<.00001){pigment=vec4(color,a);return;}
 // Пересекаем верх, торец и низ. Без ушедшего в бесконечность UV на ребре.
 vec3 orig=transpose(M)*(eye-center),ray=transpose(M)*r;
 vec3 halfSize=vec3(span*size,.00295*size);
 vec3 near=(-halfSize-orig)/ray,far=(halfSize-orig)/ray;
 vec3 latest=min(near,far),last=max(near,far);
 float enter=max(latest.x,max(latest.y,latest.z)),leave=min(last.x,min(last.y,last.z));
 if(leave>enter){
    vec3 loc=orig+ray*enter;
    vec2 h=loc.xy/size;
    float dist=roundBox(h,span,.023);
    bool side=latest.z<enter-.000003;
    float aa=max(px/size*.62,fwidth(dist)*.53);
    vec2 tc=h*vec2(up,1.)/(2.*span)+.5;
    float mask=side?1.-smoothstep(0.,aa*1.24,dist):1.-smoothstep(-aa,aa,dist);
    vec3 cart=exposure(bound(tc),normalize(-r),N*up,h,up<0.,1.,-dist);
    if(side){
      float stripe=bell((abs(loc.z/halfSize.z)-.76)*6.);
      cart=mix(vec3(.33,.31,.29),vec3(.27,.29,.68),intensity)+stripe*vec3(.53,.51,.5)+.22*bell(o.x*7.)+(tex-.5)*.064;
    }
    color=mix(color,cart,mask/max(.001,a*(1.-mask)+mask));a+=mask*(1.-a);
 }
 pigment=vec4(color,a);
}
`;var Se="./art/credentials/",F=(f,r)=>Se+f.k+"-"+r+".webp",De=f=>`
  <section class="uv-booth" style="--laboratory:url('${F(f,"bench")}');--obverse:url('${F(f,"face")}');--verso:url('${F(f,"back")}');--phosphor:url('${F(f,"blue")}')">
    <div class="uv-heading"><h2>${ye(f.inlay)}</h2><button class="round" data-close aria-label="Закрыть">${O("close")}</button></div>
    <div class="uv-table">
      <button class="pocket-table" aria-label="Перевернуть карточку" title="Тяни за край или нажми, чтобы перевернуть"><i class="uv-proofing"><i></i><b></b></i></button>
      <span data-mark></span>
      <div class="uv-steps">
        <button data-side="0"><i></i>Свет</button>
        <div class="uv-pot">
          <img alt="" src="./art/credentials/thumb.webp" draggable="false">
          <input type="range" aria-label="Положение ультрафиолетовой лампы" value="0" min="0" max="100" step="1">
        </div>
        <button data-side="1"><i></i><span>УФ<span>-свет</span></span></button>
      </div>
    </div>
    <button class="uv-glass" tabindex="-1" aria-label="Взять лупу" draggable="false"><canvas></canvas><i class="glass-real"></i></button>
    <div class="uv-actions">
       <button data-use>${O("flip")} Перевернуть</button>
       <button data-loupe aria-pressed="false">${O("search")} Лупа</button>
       <button data-snap>${O("scan2")} Сканировать</button>
    </div>
    <canvas class="uv-emulsion" aria-hidden="true"></canvas>
  </section>`,w=Math.PI,Te={control:[.133,.405],fallout:[.25,.586],hitman:[.76,.31],watchdogs:[.695,.53],max:[.21,.487],dispatch:[.235,.486],split:[.488,.305],doom:[.277,.503],blackops2:[.747,.525]},ee=(f,r,k)=>f+(r-f)*k;function Ae(){return{tip:0,turn:0,twist:-.052,glow:0,ax:0,ay:0,h:.0065}}function Xe(f,r,k,N){let z=!1;for(let g in r){let B=f[g],s=r[g],v=g==="turn"?N?42:16:g==="glow"?28:g==="h"?17:13;if(Math.abs(B-s)>28e-5&&k){let G=1-Math.exp(-v*k);f[g]=ee(B,s,G),z=!0}else f[g]=s}return z}function Oe(f){let r=ke("screen uv-room",De(f),f.inlay),k=x(".uv-booth",r),N=x(".uv-table",r),z=x(".pocket-table",r),g=x(".uv-proofing",r),B=x("input",r),s=x(".uv-glass",r),v=x(".uv-emulsion",r),G=x("[data-loupe]",r),te=x("[data-snap]",r),I=x("canvas",s),Q=x("[data-mark]",r),$e=matchMedia("(max-aspect-ratio:78/100)"),n=Ae(),l=Ae(),L=0,y=null,j=0,o=null,E=!1,R,ae=0,H=0,oe,i,M,A=null,u=!1,re=!1,K=Te[f.k]||[.5,.44],S=K.slice(),fe=-1,Y=["watchdogs","split"].includes(f.k),D=-1,pe=()=>Y?D:-1;function de(e){if(!Y)return!1;let t=V()?S[0]*2-1:n.ax,c=b(Math.floor((t*.5+.5)*6.04-.002),0,5)+.25+(n.glow-1)*11.8+Math.sin(n.turn)*3,d=b(c,-17,5.25)+18;return!e||D===-1||Math.abs(D-d)<.007?(D=d,!1):(D=ee(D,d,1-Math.exp(-45*e)),!0)}let C=Y?document.createElement("canvas"):null;C&&(g.firstChild.append(C),C.width=1040,C.height=660,C.style.cssText="width:100%;height:100%;display:block;position:absolute;inset:0;border-radius:inherit");function ue(e,t,a){let c=Math.floor(pe()+.27)%6;e.drawImage(A.barrier,c%3*1040,Math.floor(c/3)*660,1040,660,0,0,t,a)}let m=()=>$e.matches;function he(){z.style.cursor=u?"none":"",G.setAttribute("aria-pressed",String(u))}function ve(){R=k.getBoundingClientRect(),i=N.getBoundingClientRect();let e=R.width,t=R.height,a=Math.min(2.4,devicePixelRatio,Math.sqrt(41e5/(e*t)));v.width=Math.round(e*a),v.height=Math.round(t*a),oe=[e/i.width,t/i.width,(R.x+.5*e-i.x)/i.width,(R.y+.5*t-i.y)/i.width],k.classList.toggle("portrait-glass",m()),m()&&u&&(u=!1,he(),s.classList.remove("up"),s.removeAttribute("style"));let c=s.getBoundingClientRect().width;I.width=I.height=Math.min(920,Math.max(426,Math.round(c*1.52))),$()}function Pe(){let e=Math.cos(n.turn)<0;g.classList.toggle("backlit",e),C&&A&&ue(C.getContext("2d"),1040,660),g.style.transform=`perspective(${i.width*1.73}px) rotate(${n.twist}rad) rotateY(${n.turn+(e?w:0)}rad) rotateX(${n.tip}rad)`}function ie(){if(!M){Pe();return}let{at:e,gl:t}=M;t.uniform2f(e.glassSize,...oe.slice(0,2)),t.uniform2f(e.sheet,...oe.slice(2)),t.uniform2f(e.light,n.ax,n.ay),t.uniform4f(e.pivot,n.tip,n.turn,n.twist,n.h),t.uniform1f(e.knob,n.glow),t.uniform1i(e.taking,0),t.uniform1f(e.shutter,pe()),t.uniform1f(e.reach,1),M.draw()}let V=()=>m()||u;function me(e,t,a,c){if(!A)return;e.drawImage(c?A.back:A.proof,0,0,t,a);let d=n.glow;if(d>0)if(c)e.fillStyle=`rgba(52,42,197,${d*.37})`,e.fillRect(0,0,t,a);else{e.save(),e.beginPath();let p=d*1.117-.5585,h=.5+(c?-p:p)/.794;e.moveTo(0,0),e.lineTo(t*(h-.012),0),e.lineTo(t*(h+.012),a),e.lineTo(0,a),e.clip(),Y?ue(e,t,a):e.drawImage(A.phosphor,0,0,t,a),e.restore()}}function be(){if(!A||y)return;let e=document.createElement("canvas"),t=e.getContext("2d"),a=Math.cos(n.turn)<0;if(e.width=1632,e.height=1034,M){let{gl:c,at:d}=M,p=v.width,h=v.height;v.width=e.width,v.height=e.height,c.uniform1i(d.taking,1);try{M.draw(),t.drawImage(v,0,0)}finally{v.width=p,v.height=h,ie()}}else me(t,e.width,e.height,a);P("exposure"),ze(f,e,f.title+" - "+f.inlay+".jpg",f.inlay+(a?", оборот":n.glow>.8?", ультрафиолет":""),$)}function qe(){let e=i.x+.5*i.width+(S[0]-.5)*.8*i.width,t=i.y+.356*i.width+(S[1]-.5)*.507*i.width;return[e,t]}function se(){if(!V())return;let[e,t]=qe();if(u){s.style.left=e-R.x+"px",s.style.top=t-R.y+"px";let Ye=-.3+S[0]*.37-S[1]*.135;s.style.setProperty("--turn",Ye+"rad")}else Q.style.left=e-i.x+"px",Q.style.top=t-i.y+"px",Q.style.transform="translate(-50%,-50%)",Q.style.opacity=Math.pow(Math.abs(Math.cos(n.turn)),2.5),s.style.setProperty("--turn",-.183+S[0]*.36+"rad");if(!A)return;let a=I.getContext("2d"),c=I.width,d=I.height,p=(m()?2.45:2.4)*c/(s.offsetWidth*.658||1),h=i.width*.794,W=h*760/1200,Ee=i.x+.5*i.width-e,Ke=i.y+.356*i.width-t;a.fillStyle=n.glow>.5?"#382887":"#ddd6c9",a.fillRect(0,0,c,d),a.save(),a.translate(c*.5,d*.5),a.scale(p,p),a.translate(Ee,Ke),a.rotate(n.twist),a.scale(Math.abs(Math.cos(n.turn)),1),a.translate(-h*.5,-W*.5),a.imageSmoothingQuality="high",me(a,h,W,Math.cos(n.turn)<0),a.restore()}function Be(e){let t=ce()?b((e-ae)*.001,.001,.038):0;if(H=0,ae=e,!r.open)return;if(y){j||(j=e);let p=t?b((e-j)/y.len):1,h=1-(Math.cos(w*p)+1)/2+Math.sin(p*w*1.95)*.052;l.turn=n.turn=ee(y.from,L*w,h),p===1&&(l.turn=n.turn=L*w,j=0,y=null,re&&(re=!1,q(!0)),P("notch",.01,{level:.46,rate:.76}))}let a=Xe(n,l,t,o?.moved),c=!1;for(let p=0;p<2;p++){let h=K[p],W=S[p];!t||Math.abs(W-h)<34e-5?S[p]=h:(c=!0,S[p]=ee(W,h,1-Math.exp(-34*t)))}fe!==n.glow&&(k.style.setProperty("--power",n.glow),fe=n.glow);let d=de(t);ie(),se(),(a||y||c||d)&&$()}function $(){!H&&r.open&&(ae=performance.now(),H=requestAnimationFrame(Be))}function U(e){if(e=b(e),e!==l.glow&&(e===0||e===1||Math.floor(e*6)!==Math.floor(l.glow*6))){let t=!e||e===1;P(t?"latch":"notch",0,{level:t?.46:.19,rate:1.04+e*.45,pan:(e-.5)*.64}),t&&P("lamp",.047,{level:.42,rate:e?1.32:.8})}B.value=e*100,l.glow=e,B.setAttribute("aria-valuetext",e===0?"Обычный свет":e===1?"Ультрафиолет":Math.round(e*100)+"%"),$()}B.oninput=()=>U(+B.value/100);for(let e of N.querySelectorAll("[data-side]"))e.onclick=()=>U(+e.dataset.side);function T(){l.turn=L*w,l.tip=0,l.twist=-.052,l.h=.0065,$()}function _(e=1,t=L+e){if(y||!r.open)return;u&&(re=!0,q(!1));let a=n.turn;L=t,T(),y={from:a,len:Math.max(146,Math.min(1,Math.abs(a-L*w)/w)*585)},j=0,P(t?"pick":"snap",0,{level:.67,rate:1.22}),P("fiber",.035,{level:.32,rate:1.15}),$()}function X(e,t){K=[b(e,.025,.975),b(t,.025,.975)],$()}function q(e=!u){if(m()||y)return;let t=s.getBoundingClientRect();u=e,s.getAnimations().forEach(c=>c.cancel()),s.classList.toggle("up",u),he(),T(),u?(l.ax=l.ay=0,se()):s.removeAttribute("style");let a=s.getBoundingClientRect();t.width>0&&a.width>0&&xe(s,[{translate:`${t.x-a.x}px ${t.y-a.y}px`,scale:1},{scale:1.123,offset:.46},{translate:"0px 0px",scale:1}],314,{easing:"cubic-bezier(.36,.03,.19,1)"}),P("lens",0,{rate:u?1.1:.88,level:.58}),$()}function J(e){let t=(e.clientX-i.x)/i.width,a=(e.clientY-i.y)/i.width;return[(t-.5)/.798+.5,(a-.356)/.505+.5]}let Ie=e=>{if(!o||o.id!==e.pointerId||o.kind!=="glass")return;let t=e.clientX-o.x,a=e.clientY-o.y;Math.hypot(t,a)>5&&(o.moved=!0),o.moved&&(!u&&!m()&&(s.classList.add("moving"),q(!0)),m()?X(o.p[0]-t/(i.width*1.14),o.p[1]-a/(i.width*.8)):X(...J(e)))};s.onpointerdown=e=>{o||e.button||!e.isPrimary||y||(o={kind:"glass",id:e.pointerId,x:e.clientX,y:e.clientY,p:K},s.setPointerCapture(e.pointerId))},s.onpointermove=Ie,s.onpointercancel=s.onlostpointercapture=s.onpointerup=e=>{!o||o.kind!=="glass"||o.id!==e.pointerId||(e.type==="pointerup"&&!o.moved&&!m()&&q(),s.classList.remove("moving"),o=null)},s.onclick=e=>{!e.detail&&!m()&&q()};function Re(e){if(!o||o.id!==e.pointerId||o.kind!=="card")return;let t=o;if(o=null,t.moved){if(E=!0,!t.zoom){let a=(l.turn-L*w)/w,c=Math.sign(a),d=Math.abs(a)>.39||Math.abs(a)>.059&&e.timeStamp-t.last<109&&c*t.speed>.45;_(0,d&&e.type==="pointerup"?L+c:L)}}else t.zoom&&!m()&&e.type==="pointerup"?(E=!0,q(!1)):T()}z.onpointerdown=e=>{if(e.button||!e.isPrimary||o||y)return;E=!1;let[t,a]=J(e);z.setPointerCapture(e.pointerId),o={kind:"card",id:e.pointerId,x:e.clientX,y:e.clientY,uv:[t,a],speed:0,dx:0,last:e.timeStamp,zoom:u||m()&&Math.hypot((t-S[0])*.798,(a-S[1])*.505)<.14},(m()||u)&&X(t,a)},z.onpointermove=e=>{if(!o||o.id!==e.pointerId||o.kind!=="card")return;let t=e.clientX-o.x,a=e.clientY-o.y;if(!(!o.moved&&Math.hypot(t,a)<7)){if(!o.moved&&m()&&Math.abs(a)>Math.abs(t)*.68&&(o.zoom=!0),o.moved=!0,o.zoom){X(...J(e));return}o.speed=.61*o.speed+.39*(t-o.dx)/Math.max(e.timeStamp-o.last,1),o.dx=t,o.last=e.timeStamp,l.turn=w*L+w*b(t/(i.width*.66),-1,1),l.tip=-b(a/i.width,-.27,.27),l.h=.016,l.twist=-.052+b(a/i.width,-.29,.29)*(.5-o.uv[0])*.79,$()}},z.onclick=e=>{if(E&&e.detail){E=!1;return}_()},z.onpointerup=z.onpointercancel=z.onlostpointercapture=Re,k.addEventListener("pointermove",e=>{if(e.pointerType!=="mouse"||o||!ce()||y)return;let[t,a]=J(e);if(V()){t>-.09&&t<1.09&&a>-.12&&a<1.12&&X(t,a);return}l.ax=b(2*t-1,-1.7,1.7),l.ay=b(2*a-1,-1.7,1.7),t>=0&&t<=1&&a>=0&&a<=1?(l.turn=L*w+.055*(t-.5),l.tip=-.065*(a-.5),l.h=.021,l.twist=-.034+.014*(a-.5),$()):T()}),k.addEventListener("pointerleave",()=>{!o&&!y&&T()}),k.addEventListener("wheel",e=>{e.ctrlKey||e.metaKey||!e.deltaY||(e.preventDefault(),U(l.glow+b(e.deltaY*.0019,-.17,.17)))},{passive:!1});let Ce=()=>U(l.glow<.5?1:0),ge=e=>{if(!(!r.open||r.waiting||r.closing||we()!==r||e.altKey||e.metaKey||e.ctrlKey)){if(e.key==="Escape")if(o)o=null,E=!0,s.classList.remove("moving"),T();else if(u)q(!1);else return;else if(e.code==="KeyL"&&!m())e.repeat||q();else if(e.code==="KeyU")e.repeat||Ce();else if(e.code==="KeyF")e.repeat||_();else if(e.code==="KeyS")e.repeat||be();else if(e.key.startsWith("Arrow")&&B!==e.target)if(V()){let t=["ArrowLeft","ArrowUp","ArrowRight","ArrowDown"].indexOf(e.key);X(K[0]+([-.044,0,.044,0][t]||0),K[1]+([0,-.074,0,.074][t]||0))}else U(l.glow+(["ArrowLeft","ArrowDown"].includes(e.key)?-.1:.1));else return;e.preventDefault(),e.stopImmediatePropagation()}};document.addEventListener("keydown",ge,!0),x("[data-use]",r).onclick=()=>_(),G.onclick=()=>q(),te.onclick=be,te.disabled=!0;let ne=new ResizeObserver(()=>ve());ne.observe(k),ne.observe(N),ve();function le(){M?.dispose(),M=null,v.style.visibility="hidden",g.hidden=!1,$()}return r.prepare=Promise.all(["face","back","blue","mask","bench"].map(e=>Z(F(f,e))).concat([Y?Z(F(f,"barrier")):null],["reader","lens"].map(e=>Z(Se+e+".webp")))).then(([e,t,a,c,d,p])=>{if(r.open){A={proof:e,back:t,phosphor:a,foil:c,...Y?{barrier:p}:{}};try{M=Me(v,Le,{...A,dust:null},le,{alpha:!0,preserveDrawingBuffer:!0})}catch(h){console.warn("Пропуск",h),le()}g.hidden=!!M,te.disabled=!1,de(0),ie(),se(),Promise.resolve(r.landing).then(()=>{r.open&&(P("lamp",.12,{level:.54,rate:.86}),P("print",.31,{level:.5,rate:1.19}))})}}).catch(e=>{console.warn("Стол",e),le()}),r.addEventListener("close",()=>{document.removeEventListener("keydown",ge,!0),cancelAnimationFrame(H),H=null,ne.disconnect(),M?.dispose(),M=null,A=null,I.width=I.height=v.width=v.height=0},{once:!0}),r}export{Oe as inspect};
