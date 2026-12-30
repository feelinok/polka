import{a as vt}from"./part-6LYHZ74W.js";import"./part-PMJKSMRT.js";import"./part-6APMB65C.js";import{c as T,e as dt}from"./part-YCGUOFBI.js";import{R as pt,U as mt,e as _,m as ae,q as je,r as de,t as Z,v as we}from"./part-OWJHZETU.js";function ht(){return dt((e,o)=>{let n=[],a=[],m=e.sampleRate,f=l=>(n.push(l),l),s=f(e.createGain());s.gain.value=0;let u=e.createStereoPanner?f(e.createStereoPanner()):null;u?(u.pan.value=.04,u.connect(o),s.connect(u)):s.connect(o);let h=41571837,q=()=>(h=Math.imul(h,1664525)+1013904223>>>0)/2147483648-1,b=e.createBuffer(1,Math.floor(m*2.375),m),y=b.getChannelData(0);for(let l=0;l<y.length;l++){let M=l/m;y[l]=q()*(.748+.116*Math.cos(M*2*Math.PI*8.01)+.118*Math.sin(M*2*Math.PI*18.52))}function R(l){return a.push(l),f(l)}let k=R(e.createBufferSource());k.buffer=b,k.loop=!0;let w=(l,M,N)=>{let g=f(e.createBiquadFilter());g.type="bandpass",g.frequency.value=l,g.Q.value=M;let z=f(e.createGain());return z.gain.value=N,k.connect(g),g.connect(z),z.connect(s),g};w(211,.65,.263);let P=w(582,.61,.121),L=w(2685,1.31,.0241),K=w(96,4.056,.389),S=R(e.createOscillator()),i=f(e.createGain());i.gain.value=.032;let p=e.createPeriodicWave(new Float32Array(10),Float32Array.from([0,.66,.42,.089,.129,.054,.03,.021,.037,.043]));S.setPeriodicWave(p),S.frequency.value=69.7,S.connect(i),i.connect(s);let Y=!1,d=-1,E=-1;for(let l of a)l.start();let r=(l,M,N)=>l.setTargetAtTime(M,e.currentTime,N);return{set(l,M){Y||e.currentTime-d<.029&&l&&E>0||!l&&!E||(d=e.currentTime,E=l,r(s.gain,.775*l,.052),r(S.frequency,46.8+22*l+.92*Math.cos(M*8.7),.09),r(P.frequency,450+180*l+56*Math.sin(5.41*M),.061),r(k.playbackRate,.56+.423*l,.104),r(L.frequency,2149+314*Math.sin(M*9.41),.091),r(K.frequency,76+29*l,.063))},dispose(){Y=!0,r(s.gain,0,.014);for(let l of a)l.stop(e.currentTime+.072);setTimeout(()=>{for(let l of n)l.disconnect()},201)}}})}var{hypot:Nt,abs:v0,sin:Oe,cos:Xe,min:h0,max:g0,sign:x0,sqrt:b0,PI:Yt,atan2:y0}=Math,Ce=Yt*2,se=[1,0,0],oe=[0,1,0],re=[0,0,1],gt=[0,0,0],fe=(e,o,n=1)=>[e[0]+n*o[0],e[1]+n*o[1],e[2]+n*o[2]],Pe=(e,o)=>[e[0]-o[0],e[1]-o[1],e[2]-o[2]],He=(e,o)=>[e[0]*o,e[1]*o,e[2]*o],Re=(e,o)=>e[0]*o[0]+e[1]*o[1]+e[2]*o[2],$e=(e,o)=>[e[1]*o[2]-e[2]*o[1],e[2]*o[0]-e[0]*o[2],e[0]*o[1]-e[1]*o[0]],Ee=e=>He(e,1/(Nt(...e)||1)),xt=(e,o,n)=>[e[0]+(o[0]-e[0])*n,e[1]+(o[1]-e[1])*n,e[2]+(o[2]-e[2])*n],ze=(e,o)=>[e[0]*Xe(o)+e[2]*Oe(o),e[1],e[2]*Xe(o)-e[0]*Oe(o)],Le=(e,o)=>[e[0]*Xe(o)-e[1]*Oe(o),e[0]*Oe(o)+e[1]*Xe(o),e[2]];var ue=(e,o=0,n=1)=>Math.max(o,Math.min(e,n));function Ve(e=gt,o=se,n=oe,a=re){let m=([f,s,u])=>[f*o[0]+s*n[0]+u*a[0],f*o[1]+s*n[1]+u*a[1],f*o[2]+s*n[2]+u*a[2]];return{pt:f=>fe(m(f),e),vec:m}}var Ne=(e,o)=>Ve(e,ze(se,o),oe,ze(re,o));var{cos:I0,sin:_0,PI:Ut}=Math,ve={ruby:0,bright:1,rubber:2,bone:3,brass:4,aluminium:5,dark:6,black:7,paint:8,window:9,brake:10,bulb:11,snow:12,bubble:13,globe:16,dial:17,wings:18,regular:19,warning:20,plate:21,letters:22,store:23,tire:24,env:25,arrow:26,tags:27,gap:28,flats:29,masonry:30,steel:31,roof:32,roads:33,cable:34,glass:35,blast:36,signal:37,ices:38,slot:39,rolling:40,meter:41,volute:42,flash:43,badge:44},{ruby:F0,bright:S0,rubber:D0,bone:j0,brass:O0,aluminium:X0,dark:C0,black:N0,snow:Y0}=ve,ne=Ne([-.606,0,-.013],.041),B0=ne.pt([0,1.5705,.254]),Gt=ne.pt([.384,.964,.014]),U0=ne.pt([.355,1.394,.108]),G0=.5*Ut;var Ze=Ne([1.672,.003,-.362],.56);var{cos:s1,sin:c1,abs:i1,pow:l1,exp:f1,PI:u1,hypot:p1,sqrt:m1,max:d1,min:v1}=Math,{bright:h1,rubber:g1,bone:x1,brass:b1,aluminium:y1,dark:w1,black:z1,snow:P1,paint:E1,window:T1,brake:k1,plate:q1,bulb:A1,letters:R1}=ve;var $t=[-.921,.919,-.522],bt=Ee([-.93,.427,.186]),Te=Ze.pt(fe($t,bt,.028)),yt=Ze.vec(bt);var{cos:Y1,sin:wt,abs:B1,pow:U1,exp:G1,PI:Ye,hypot:H1,sqrt:$1,max:V1,min:W1}=Math,{bright:Z1,rubber:K1,bone:Q1,brass:J1,aluminium:eo,dark:to,black:oo,snow:ro,paint:no,window:ao,brake:so,plate:co,bulb:io,letters:lo}=ve,zt=Le(se,.64),Vt=[-.076,-.073,0];var Wt=fe(Vt,zt,-.073),Ke=[.244,.159,0],Zt=ne.pt([.342,1.44,.104]);function he(e=0,o=0,n=0,a=0,m=0){let f=wt(e*Ye),s=Ye+.041+(.65-Ye-.041)*e,u=.693*f-.362*e+a*.37,h=R=>ze(Le(R,u),s),q=Pe(Zt,ze(Ke,Ye+.041)),F=Pe(fe(Te,yt,-.027),ze(Le(Ke,-.362),.65)),b=fe(xt(q,F,e),[.065*wt(Ce*e)+o,.039*f+n,.232*f+.013*m]),y=Ve(b,h(se),h(oe),h(re));return{x:h(se),y:h(oe),z:h(re),p:b,spout:y.pt(Ke),base:y.pt(Wt),direction:h(He(zt,-1))}}var{roof:yo,bulb:wo,roads:zo,masonry:Po,steel:Eo,snow:To,signal:ko,regular:qo,cable:Ao,brake:Ro,store:Lo,letters:Mo,dark:Io,flats:_o}=ve,{cos:Fo,sin:So,PI:Do,abs:jo}=Math;var Kt=`
precision highp float;
precision highp sampler2D;
uniform vec3 eye;
uniform vec2 focal;
uniform mat3 camera;
uniform sampler2D signs,sun,wear;
uniform float gallons,flow,clock,nightfall,lamp;
const vec3 warmth=vec3(1.,.49,.175),arc=vec3(.39,.73,1.),stopLamp=vec3(1.,.063,.009);
const vec3 milk=vec3(1.,.762,.47);
const float pi=3.14159265;
float sat(float v){return clamp(v,0.,1.);}
float sq(float v){return v*v;}
float dot2(vec2 v){return dot(v,v);}
float dot3(vec3 v){return dot(v,v);}
float lamp2(vec2 p){float q=dot2(p);return 1./(1.+q*q);}
float strip(float x,float w,float l){return 1.-smoothstep(w,w+l,abs(x));}
float h(vec2 p){
 vec3 a=fract(p.xyx*vec3(.1131,.1037,.1941));
 a+=dot(a,a.yzx+19.36);return fract((a.x+a.z)*a.y);
}
vec3 sky(vec3 r){
 return mix(mix(vec3(.48,.338,.295),vec3(.156,.26,.417),smoothstep(.0,.196,r.y)),vec3(.073,.126,.284),smoothstep(.11,.338,r.y))
     +vec3(.454,.171,.067)*lamp2((r.xy-vec2(-.112,.044))*vec2(4.,12.));
}
vec3 tile(int i,vec2 v){
 vec2 p=vec2(i%4,i/4);
 return texture(signs,(p+clamp(v,.002,.998))*.25).rgb;
}
vec4 emit(vec3 a){return vec4(sqrt(clamp(a*.1225,vec3(0.),vec3(1.))),1.);}
vec3 spin(float val,float place,vec2 v,bool negative){
  float pos=floor(val/place);
  float q=clamp(val-pos*place-place+1.,0.,1.);
  float phase=place==1.?q:smoothstep(.15,.96,q);
  float z=asin(clamp((v.y-.5)*1.413,-1.,1.))/1.565+.5-phase;
  float n=mod(pos-floor(z),10.);
  vec2 a=(vec2(mod(n,5.),floor(n*.2))+.014+.972*vec2(v.x,fract(z)))/vec2(5.,4.)+vec2(0,negative?.5:0.);
  vec3 b=textureLod(signs,(vec2(0.,2.)+a)*.25,.12).rgb;
  float j=1.-abs(v.x*2.-1.);
  float hp=smoothstep(.06,.32,j);
  float tilt=1.-abs(v.y-.51)*2.;
  return b*b*(.26+.73*smoothstep(-.05,.64,tilt))*(.36+.6*hp)+vec3(.019,.01,.004)+.062*strip(v.y-.284,.054,.096);
}
vec3 readDial(vec2 v,vec3 bg){
   bool top=v.y<.424;
   float x=v.x;
   float c=top?(x<.431?.317:x<.623?.544:.701):(x<.309?.231:x<.5?.387:x<.691?.613:.769);
   float place=top?(x<.431?100.:x<.623?10.:1.):(x<.309?1000.:x<.5?100.:x<.691?10.:1.);
   vec2 p=.5+(v-vec2(c,top?.265:.589))/vec2(.135,.198);
   float volume=gallons*(top?27.:100.);
   volume=mix(floor(volume+.5),volume,smoothstep(.04,.491,flow));
   if(all(lessThan(abs(p-.5),vec2(.5))))bg=spin(volume+.00008,place,p,!top);
   return bg;
}
vec3 volute(vec2 v){
    vec2 p=v-.5;float x=length(p);
    float a=atan(p.y,p.x)-51.*gallons;
    vec3 col=vec3(.112,.051,.014);
    float k=fract(a*1.11408+2.35*x);
    vec3 brass=mix(vec3(.94,.49,.075),vec3(.187,.055,.01),smoothstep(.0,.67,k));
    col=mix(col,brass,(1.-smoothstep(.59,.68,k))*smoothstep(.45,.4,x));
    if(x<.19) col=vec3(.98,.56,.14);
    return col+.9*milk*lamp2((v-vec2(.34,.254))*vec2(8.,13.))+.38*arc*strip(x-.364,.021,.022);
}
vec3 lightBox(vec3 ray,vec3 at,float k){
    vec2 p=ray.xy/max(.03,abs(ray.z));
    float rf=k*.39;
    float s=strip(p.y-.383,.087,.013+rf)*strip(p.x+.12,1.52,.017+rf);
    float a=strip(p.x+.596,.082,.016+rf)*strip(p.y-.124,1.26,.037+rf);
    float c=strip(p.x-.819,.036,.012+rf)*strip(p.y-.264,.855,.011+rf);
    float cut=strip(p.x+.22,.47,.121+rf)*strip(p.y-.108,.207,.007+rf);
    vec3 b=milk*(4.066*s*(1.-cut)+1.474*a*.79);
    b+=arc*3.71*c;
    b+=vec3(.691,.024,.002)*strip(p.y+.136,.018,.009+rf)*strip(p.x-.592,.32,.034+rf);
    b*=smoothstep(.0,.32,ray.z);
    b+=milk*2.9*strip(ray.y-.638,.028,.02+rf)*smoothstep(.0,.78,ray.z);
    return b;
}
vec3 ambience(vec3 r,vec3 p,float rough){
    vec2 st=vec2(.3992+atan(r.x,r.z)*.15915494,.5-asin(r.y)*.31831);
    vec3 env=(exp2(textureLod(sun,st,rough*6.82).rgb*14.5)-1.)/300.;
    env=min(env,vec3(13.))*vec3(.26,.256,.208);
    float card=strip(r.x+.28,.152,.025+rough*.13)*strip(r.y,.527,.018+rough*.133)*smoothstep(.14,.37,r.z);
    env*=1.-.94*card;
    vec3 q=r*2.72+p-vec3(0.,1.238,0.);
    env+=lightBox(normalize(q),p,rough)*(1.-rough);
    env+=vec3(1.,.067,.014)*1.38*strip(r.y-.39,.034,.019+rough*.12)*smoothstep(.15,.88,r.x);
    vec3 d=normalize(vec3(-.585,2.721,.841)-p);
    env+=milk*3.77*lamp2((r-d).xy*6.)*sat(dot(d,r));
    return env;
}
// Отражение сферы и фасада в кузове, фонаря и бортовой полосы в стали колонки.
vec3 neighbours(vec3 env,vec3 v,vec3 p){
    if(p.x>.025&&v.x<-.19){
       float n=(-.533-p.x)/v.x;
       vec2 q=(p+v*n).zy;
       float e=strip(q.x,.34,.08)*strip(q.y-.873,.846,.129);
       vec3 metal=vec3(.189,.004,.001)+vec3(.445,.276,.119)*strip(q.y-1.28,.197,.038)*strip(q.x-.183,.119,.034);
       env=mix(env,metal,e);
       env+=2.75*vec3(1.,.542,.137)*lamp2((q-vec2(.023,1.895))*5.01);
       env+=.293*vec3(.93,.018,.007)*strip(q.x,.44,.187)*strip(q.y-.92,.922,.176);
    }
    if(p.x<.19&&v.x>.163){
       float n=(.972-p.x)/v.x;
       vec2 q=(p+v*n).zy;
       env=mix(env,vec3(.013,.079,.086)+.61*arc*strip(q.y-.936,.007,.076),strip(q.x+.52,1.424,.1)*smoothstep(1.365,.877,q.y));
       env+=1.9*stopLamp*lamp2((q-vec2(.227,.77))*6.634);
    }
    return env;
}
`,Qt=`#version 300 es
${Kt}
in vec3 P;
in vec3 N;
in vec2 uv;
flat in int m;
in vec2 fault;
out vec4 light;
void main() {
  vec3 n=normalize(N);
  vec3 v=normalize(eye-P);
  if(dot(n,v)<0.)n=-n;
  float d=distance(P,eye);
  if(m>=26&&m<40||m==23||m==19||m==22||m==11||m==12){
     vec3 c=vec3(.012,.019,.027);
     if(m==28){c=vec3(.057,.071,.129);}else if(m==19){
       vec3 b=tile(3,uv);c=vec3(.003)+b*b*vec3(2.84,1.85,1.39);
     }else if(m==22){vec3 b=tile(6,uv);c=b*b*.39;}
     else if(m==23){
        float id=fault.x;
        c=(id==1.?.228:1.)*(id==2.?vec3(.118,.192,.216):id==3.?vec3(.681,.057,.024):vec3(.436,.19,.061));
        c*=.076+.916*strip(uv.y-.391,.193,.318);c*=.44+.56*strip(uv.x-.467,.297,.246);
     }
     else if(m==29){
        vec2 st=fract(uv+vec2(floor(fault.x)*.125,.0));
        vec3 b=tile(7,st);
        c=b*b*1.92+vec3(.009,.008,.013);
     }else if(m==30){
         c=vec3(.025,.014,.013)*(.73+.91*abs(dot(n,normalize(vec3(.74,1.,.315)))))*(.43+fault.x);
     }else if(m==11)c=fault.x==0.?3.442*warmth:fault.x==1.?3.51*vec3(.97,.071,.003):3.142*milk;
     else if(m==37)c=fault.x==0.?vec3(.041,2.036,1.281):fault.x==4.?4.7*milk:fault.x==2.?stopLamp*3.41:vec3(.011);
     else if(m==31)c=vec3(.008,.015,.022)*(.6+sat(n.y));
     else if(m==12)c=vec3(.093,.131,.228)*(.63+sat(n.y)*.33);
     else if(m==32){
       c=vec3(.032,.039,.051);
       if(P.z>-3.){
         vec3 t=texture(wear,P.xz*.78).xyz;
         vec2 edge=P.xz+vec2(.08,0.);
         float strip1=.91-.087*mod(floor(P.z*1.771),2.);
         float curb=strip(edge.x+.072,.055,.008);
         c=mix(c,vec3(.194,.089,.009)*strip1,curb*(.391+.6*t.b));
         c*=.713+t.b*.56+.156*h(floor(P.xz*243.));
         c+=arc*vec3(.093)*strip(edge.x,.013,.043)*t.g;
         c*=1.-.856*strip(P.x+.61,.346,.182)*strip(P.z,.327,.205);
         c*=1.-.47*strip(fract(P.z*1.71+.561)-.5,.004,.007);
       }
     }
     else if(m==33){
        vec2 asphalt=P.xz*vec2(.456,.56);
        vec3 t=texture(wear,asphalt).xyz;
        vec2 k=P.xz+vec2(t.r-.5,t.b-.536)*1.19;
        c=vec3(.049,.072,.126)*t.b+vec3(.063,.023,.011)*strip(k.x-.931,.172,.661);
        c+=.0571*lamp2(k*vec2(3.017,.33))*warmth; 
        float lamp=strip(k.x-.347,.13,.36);
        float glint=lamp2((k-vec2(.781,.44))*vec2(4.,.667));
        float shade=strip(P.x-1.279,1.,.26)*strip(P.z+.854,1.135,.391);
        float fleck=h(floor(P.xz*191.));
        c*=1.-.74*shade;
        c+=stopLamp*glint*.086*t.r+(vec3(.032,.026,.023)*lamp+vec3(.006,.009,.014))*(fleck*.59+.37);
        c*=1.-.79*lamp2((P.xz-vec2(.478,-.554))*vec2(2.85,3.073));
        c*=1.-.61*strip(P.x+.982,.982,.254)*strip(P.z,.973,.563);
     }
     float haze=1.-exp(-.0078*max(0.,d-7.));
     light=emit(mix(c,vec3(.064,.103,.188),haze));return;
  }
  if(m==8&&abs(fault.x-.68)<.002){
      vec3 local=P-vec3(1.672,.003,-.362);
      float rz=local.z*.847255+local.x*.531186;
      vec2 delta=vec2(min(abs(rz+1.026),abs(rz+3.928)),max(.0,local.y-.296));
      if(dot(delta,delta)<.16561)discard;
  }
  vec2 coords=P.xy+P.zz*vec2(.83,.43);
  vec3 rust=texture(wear,coords*1.64).rgb;
  vec3 flaw=texture(wear,coords*.478).rgb;
  float defect=sat((rust.b-.5)*4.65+(flaw.b-.55)*6.);
  float chip=sat((defect-.691)*2.+fault.y*.39);
  vec3 matter=vec3(.271,.019,.008);
  float shine=.061,rough=.157,metal=.011;
  vec3 source=vec3(0.);
  float cc=.511;
  if(m==0){
      matter=vec3(.316,.0088,.0027);
      matter*=1.-.16*defect;rough=.105+.17*defect;
      matter=mix(matter,vec3(.098,.055,.031),chip*.796);
      shine=.105;cc=.69;
  }
  if(m==1||m==4||m==5||m==6){
     metal=1.;shine=.785;
     rough=m==1?.093:m==4?.227:m==6?.237:.341;
     rough+=.103*defect;
     matter=m==4?vec3(.889,.541,.134):m==5?vec3(.534,.524,.479):m==6?vec3(.137,.142,.156):vec3(.927,.928,.95);
     cc=m==1?.496:.261;
  }
  if(m==2||m==7){matter=vec3(.013,.015,.016);rough=m==2?.51:.276;shine=.041;cc=.071;}
  if(m==3){matter=vec3(.724,.663,.546);rough=.349;shine=.019;cc=.02;}
  if(m==8||m==9){
     matter=m==8?vec3(.011,.102,.107):vec3(.008,.024,.033);
     rough=m==8?.146:.04;
     shine=m==9?.182:.146;
     cc=.98;
  }
  if(m==10){
     matter=stopLamp*.138;rough=.07;
     source=stopLamp*(.651+.257*sin(P.y*687.)+2.26*strip(P.y-.779,.033,.031))*(.68+.21*cos(P.x*761.));
  }
  if(m==42){matter=volute(uv);source=matter*.394;shine=.18;rough=.088;cc=1.;}
  if(m>=16&&m<23){
      vec3 enamel=tile(m-16,uv);
      matter=enamel*enamel;
      rough=.211;shine=.065;cc=.747;
      if(m==16){
        float z=sat(1.-dot2(uv-.5)*3.328);
        source=matter*milk*(.825+.414*z)*lamp;
        shine=.044;cc=.67;
      }
      if(m==17){
        matter=readDial(uv,matter);
        float j=sat(min(min(uv.x,1.-uv.x),min(uv.y,1.-uv.y))*15.);
        source=matter*milk*(.188+.425*j)*lamp;
        shine=.064;rough=.075;cc=.608;
      }
  }



  // Разные частоты шероховатости у литья, полированного металла и лаковой краски.
  vec3 burr=vec3(rust.rg-.5,flaw.r-.5);
  vec3 mm=vec3(flaw.rg-.5,rust.g-.5);
  float etch=m==5?.737:m==2?.377:m==8?.038:m==1?.053:m==0?.188:m>14?.046:.146;
  n=normalize(n+burr*etch+mm*(.082+chip*.19)*etch);
  float grazing=sat(dot(n,v)),f=pow(1.-grazing,5.);
  vec3 ray=reflect(-v,n);
  vec3 env=neighbours(ambience(ray,P,rough),ray,P);
  if(m==0||m==17||m==16){
    float lam=strip(ray.x+.178,.135,.17)*strip(ray.y,.61,.173)*smoothstep(.06,.68,ray.z);
    env=mix(env,vec3(.039,.032,.019)+lamp2(vec2((ray.x-.092)*16.,ray.y-1.11))*milk*.29,lam*.956);
  }
  vec3 key=vec3(-1.436,2.638,1.203)-P;
  vec3 top=vec3(-.582,1.929,.232)-P;
  vec3 tail=vec3(.887,.807,.277)-P;
  vec3 l=normalize(key),u=normalize(top),r=normalize(tail);
  vec3 ambient=vec3(.128,.173,.264)*(.76+.41*n.y);
  vec3 diffuse=ambient+milk*(2.94/(.383+dot3(key)))*(.098+sat(dot(n,l))*.9);
  diffuse+=.054*lamp*milk*sat(dot(n,u))/(.045+dot3(top));
  diffuse+=.121*stopLamp*(.192+.719*sat(dot(n,r)))/(.076+dot3(tail));
  diffuse+=.371*arc*sat(dot(n,normalize(vec3(.81,1.,-.92))));
  // Огни кромок полезнее равномерного усиления зеркальности.
  vec3 spec=env*mix(vec3(shine),.921*vec3(1.),f*(.151+.849*cc));
  vec3 bloom=vec3(0.);
  bloom+=pow(sat(dot(normalize(v+l),n)),max(19.,2./(sq(rough)+.003)))*milk*.99;
  bloom+=pow(sat(dot(normalize(v+r),n)),71.)*stopLamp*.129/(.064+dot3(tail));
  bloom+=pow(sat(dot(normalize(v+u),n)),66.)*milk*.075/(.061+dot3(top));
  spec+=bloom*(.08+.815*shine+cc*.51);
  float mixer=m==17?.155:m==16?.071:m==18?.24:m==0?.407:1.;
  vec3 dye=diffuse*matter*(1.-metal*.9);
  vec3 col=dye+spec*(1.-metal+metal*matter)*mixer+source;
  float oxide=.45*rough*defect;
  if(m==8||m==9){
      col*=.67+.12*n.y;
      // Холодный свет киосков ловит только нижний скос.
      col+=.01*arc*sq(1.-grazing)*sat(2.-P.y);
   }
  if(m==1||m==4||m==5)col*=.884;
  if(m==0)col+=stopLamp*.009*(.77+.23*defect);
  col*=1.-oxide;
  if(m==2) col+=.036*arc*pow(1.-grazing,2.);
  light=emit(col);
}
`;var Qe=`
precision highp float;
precision highp sampler2D;
in vec2 q;
uniform sampler2D feed,depth;
uniform vec2 size,focal;
uniform mat3 camera;
out vec4 outRgb;
vec3 linearLight(vec3 rgb){return (rgb*rgb)/.1225;}
float meters(vec2 s){return .08/(1.0005-texture(depth,s).x);}
vec3 value(vec2 s){return linearLight(texture(feed,s).rgb);}
float h(vec2 p){vec3 a=fract(p.xyx*vec3(.1131,.1037,.1941));a+=dot(a,a.yzx+19.36);return fract((a.x+a.z)*a.y);}
float falloff(vec2 d){return exp(-dot(d,d));}
const mat2 golden=mat2(-.73737,.67549,-.67549,-.73737);
`,Jt=`#version 300 es
${Qe}
void main(){
   vec3 col=vec3(0.);float w=0.;
   float focus=meters(q);
   vec2 delta=vec2(1.,.0);
   vec2 radius=vec2(.0076*size.y/size.x,.0076);
   // Кольцо нерезкости. Вне зоны фокуса большие точечные огни.
   for(int i=0;i<24;i++){
      float r=sqrt((float(i)+1.)*.041667);
      vec2 p=q+delta*radius*r;
      vec3 a=value(p);
      float source=dot(a,vec3(.36,.5,.14));
      float t=1.+min(2.,source*1.76);
      if(focus>4.)t*=smoothstep(2.94,4.7,meters(p));
      col+=a*t;w+=t;delta=golden*delta;
   }
   outRgb=vec4(sqrt(clamp(.1225*col/max(.18,w),vec3(0.),vec3(1.))),1.);
}
`,e0=`#version 300 es
${Qe}
uniform vec2 shift;
void main(){
  vec3 col=vec3(0.);float w=0.;
  for(int i=-6;i<=6;i++){
      float r=float(i);
      vec2 p=q+shift*r;
      vec3 a=value(p);
      float t=exp(-r*r*.077);
      col+=a*t;w+=t;
  }
  outRgb=vec4(sqrt(clamp(.1225*col/w,vec3(0.),vec3(1.))),1.);
}
`,t0=`#version 300 es
${Qe}
uniform sampler2D rough,soft;
uniform float time;
vec3 fog(vec3 r){
 return mix(mix(vec3(.48,.338,.295),vec3(.156,.26,.417),smoothstep(.0,.196,r.y)),vec3(.038,.076,.156),smoothstep(.11,.383,r.y))
     +vec3(.454,.171,.067)*falloff((r.xy-vec2(-.112,.044))*vec2(4.,12.));
}
vec3 exposed(vec2 uv){
    vec3 n=value(uv);
    float z=meters(uv);
    if(z>153.)return fog(camera*normalize(vec3((uv*2.-1.)/focal,-1.)));
    return n;
}
vec3 filmic(vec3 x){
   x=max(x-.0016,vec3(.0));
   return (x*(2.26*x+.113))/(x*(2.31*x+.69)+.178);
}
// Экранная окклюзия малой дальности. Вторая половина дуги компенсирует уклон поверхности.
float ao(float z,vec2 v){
   vec2 a=vec2(1.,0.);float j=6.28*h(gl_FragCoord.xy*.713);
   a=vec2(cos(j),sin(j));
   float roll=.0;
   for(int i=0;i<8;i++){
      float r=(float(i)+1.)*.0137;
      vec2 d=a*r*v;
      float m=z-meters(q+d),o=z-meters(q-d);
      float amt=(m+o)/r;
      roll+=clamp(amt-.034,0.,1.)*(1.-smoothstep(.086,.193,max(abs(m),abs(o))));
      a=golden*a;
   }
   return max(.25,1.-roll*.094);
}
float snow(vec2 p,float t,float s,float rad,float blur){
   p=p*s;
   p.y+=t*s*.132;
   p.x-=sin(t+5.+s+p.y*.322)*.23+t*.16;
   vec2 id=floor(p);
   float a=h(id);
   vec2 f=.16+.62*vec2(a,h(id+11.64));
   vec2 d=fract(p)-f;
   d.y*=.797;
   return (1.-smoothstep(rad-blur,rad+blur,length(d)))*step(.72,a)*(.36+.61*sin(id.y+s+t*.31)*sin(id.x*.94));
}
void main(){
   vec2 px=1./size;
   vec2 scale=vec2(size.x/size.y,1.);
   vec2 d=(q-.5)*scale;
   float z=meters(q);
   vec3 col=exposed(q);
   float faraway=smoothstep(3.,11.,z);
   vec3 f=linearLight(texture(rough,q).rgb),g=linearLight(texture(soft,q).rgb);
   if(z>151.) f=fog(camera*normalize(vec3((q*2.-1.)/focal,-1.)));
   if(z<4.131){
     vec2 e=vec2(px.x,0.),d=vec2(0.,px.y);
     float oc=ao(z,.5*focal/max(1.021,z));
     col*=oc*oc*.65+.35;
     float a=abs(z-meters(q+e))+abs(z-meters(q+d));
     a+=abs(z-meters(q-e))+abs(z-meters(q-d));
     if(a>.045){
       vec2 p=px*vec2(.39,.21),r=px*vec2(-.21,.39);
       col=.451*col+.13725*(exposed(q+p)+exposed(q+r)+exposed(q-p)+exposed(q-r));
     }
   }
   col=mix(col,f,faraway*.97);
   col*=mix(vec3(1.),vec3(.632,.69,.851),faraway);
   col+=vec3(.022,.031,.083)*faraway*falloff((q-vec2(.417,.656))*vec2(2.98,3.2));
   col+=max(vec3(0.),f-.31)*vec3(.018,.012,.008);
   col+=vec3(.003,.004,.007)*falloff((q-vec2(.14,.159))*vec2(3.92,4.7));
   col+=max(vec3(0.),g-.151)*vec3(.184,.164,.149);
   col+=max(vec3(0.),f-.48)*.061;
   vec3 dust=vec3(1.,.937,.822);
   float flakes=max(0.,snow(d,time*.7,17.,.036,.019)+snow(d+2.8,time*.84,23.,.031,.02));
   col+=dust*flakes*faraway;
   col+=dust*max(0.,.39*snow(d-1.6,time*1.79,11.,.029,.023)+.157*snow(d+3.3,time*2.7,6.,.043,.051));
   float vig=1.-.608*smoothstep(.293,1.055,length((q-.5)*vec2(1.547,1.168)));
   vec3 c=filmic(col*vig*.87);
   c=mix(vec3(dot(c,vec3(.25,.68,.07))),c,1.061);
   c=pow(max(vec3(.0),c),vec3(.463))*.978+vec3(.012,.017,.024);
   float n=h(gl_FragCoord.xy+fract(time*.587))-.5;
   c+=n*.027;
   outRgb=vec4(c,1.);
}
`;var{cos:rr,sin:nr,abs:ar,pow:sr,exp:cr,PI:ir,hypot:lr,sqrt:fr,max:o0,min:ur,round:pr,ceil:mr}=Math,dr=[...se,...oe,...re];function Je(e,o={}){let{x:n=0,y:a=0,zoom:m=0,aimX:f=-.582,aimY:s=1.285}=o,u=ue((1.14-e)/.55),h=ue((1.44-e)/.53),q=o0(1.98,2.035/e),F=-.137*h+.117,b=1.299-.098*u,y=F+(f-F)*m,R=b+(s-b)*m,k=[.142+n*.183+y*m,.981+a*.113+.451+.081*u,2.52-.298*m],w=Ee(Pe(k,[y,R,.13*m])),P=Ee($e(oe,w)),L=$e(w,P),K=[...P,...L,...w],S=2*2.52/q*(1+.955*m),i=[S/e,S];function p(Y){let d=Pe(Y,k),E=-.5/Re(d,w);return[.5+E*i[0]*Re(d,P),.5-E*i[1]*Re(d,L),-Re(d,w)]}return{eye:k,focal:i,basis:K,project:p,spanY:q}}var{hypot:yr,min:wr,max:r0,round:Et,floor:n0,ceil:zr,sin:Pr,cos:Er,sqrt:Tr,exp:kr,abs:qr,PI:Ar}=Math,ke=ne.pt([0,1.285,.235]),Tt=ne.pt([0,.951,.267]),Pt=e=>new Promise((o,n)=>{let a=new Image;a.decoding="async",a.onload=()=>o(a),a.onerror=n,a.src="./art/mafia2/"+e+".webp"}),a0=(e,o)=>{e.fillStyle=o?"#3b2615":"#eec984",e.fillRect(-.53,-.51,1.06,1.02),e.fillStyle=o?"#f6d69d":"#3e2e1d"};function s0(e,o,n,a,m,f,s){let u=m===1?a%1:ue(a%m-(m-1)),h=n0(a/m)%10;e.save(),e.translate(o,n),e.rotate(s),e.beginPath(),e.rect(-.5,-.5,1,1),e.clip(),a0(e,f),e.font="bold 127px Arial",e.textAlign="center",e.scale(.0091,.00872),e.fillText(h,0,45-u*113),e.fillText((h+1)%10,0,158-u*113),e.restore()}var c0=(e,o,n,a)=>{let m=ne.pt([-.218,1.285,.234]),f=ne.pt([.218,1.285,.234]),s=o(m),u=o(f),h=u[0]-s[0],q=h*.933,F=Math.atan2(u[1]-s[1],h);e.save(),e.translate(...s.slice(0,2)),e.rotate(F),e.translate(0,-q/2),e.scale(h,q);for(let[b,y,R,k]of[[!1,[.317,.544,.701],.265,27*n],[!0,[.231,.387,.613,.769],.589,100*n]])y.forEach((w,P)=>{let L=10**(y.length-P-1);e.save(),e.translate(w,R),e.scale(.135,.198),s0(e,0,0,(a>.43?k:Et(k))+9e-5,L,b,0),e.restore()});e.restore()};function i0(e){let o=e?"pump":"car",n=[],a=e?[206,762]:[846,283],m=Pt(o+"0").then(u=>n[0]=u),f;function s(){return f??=Promise.all(Array.from({length:9},(u,h)=>Pt(o+(h+1)).then(q=>n[h+1]=q)))}return{pages:n,b:a,prepared:m,fill:s}}function kt(e,o,n,a){let m=e.getContext("2d",{alpha:!1}),f,s=0,u=!1,h=!1,q,F=0,b,y=[],R=()=>e.width/e.height<1.026?1:0,k=i=>y[i]??=i0(!!i),w=(i,p,Y)=>{if(u)return;let d=e.width,E=e.height,r=he(p.stage,p.offX,p.offY,p.roll,p.grab),l,M=d/E;if(Y)m.drawImage(i,0,0,d,E),l=Je(M,p);else{let N=R(),g=k(N);if(!g.pages[0]){g.prepared.then(()=>{s!==2&&n()});return}let{width:z,height:D}=g.pages[0],G=Je(z/D),pe=G.project([p.aimX||-.582,p.aimY||1.285,.132]),ie=p.zoom||0,v=r0(d/z,E/D)*(1+1.23*ie),Q=(d-z*v)*.5+(.5-pe[0])*z*v*ie,J=(E-D*v)*.5+(.5-pe[1])*D*v*ie;Q=ue(Q,d-z*v,0),J=ue(J,E-D*v,0);let ge=A=>{let[xe,be,$]=G.project(A);return[(Q+xe*z*v)/d,(J+be*D*v)/E,$]};m.drawImage(g.pages[0],Q,J,z*v,D*v);let O=Et(ue(p.stage)*9);if(O&&!g.pages[O]&&g.fill().then(()=>{!u&&s!==2&&n()}),O&&g.pages[O]){let A=g.pages[O];m.drawImage(A,Q+g.b[0]*v,J+g.b[1]*v,A.width*v,A.height*v)}p.gas>1e-4&&c0(m,A=>{let[xe,be]=ge(A);return[xe*d,be*E]},p.gas,p.boost),l={...G,project:ge}}b={pov:l,pose:r},o(b,p,Y)};function P(i){if(s===-1||u)return;f?.terminate(),f=null,s=-1,q=null;let p=k(R());p.prepared.then(()=>{u||n()},a),p.fill().then(()=>{u||n()},a)}function L(i){h=!0,F++,f.postMessage({seq:F,v:i,w:e.width,h:e.height})}function K(i){s===2?h?q=i:L(i):w(null,i,!1)}let S=()=>k(R()).prepared.then(()=>{!u&&s!==2&&n()},a);if(S(),typeof Worker=="function"&&typeof OffscreenCanvas=="function")try{f=new Worker(new URL("./garage-booth.js",import.meta.url),{type:"module"}),f.onerror=i=>{i.preventDefault(),P(i)},f.onmessage=({data:i})=>{if(u){i.image?.close();return}if(i.missing)return P(i.missing);if(i.ready){s=2,n();return}if(h=!1,i.image&&(e.width===i.image.width&&e.height===i.image.height&&w(i.image,i.v,!0),i.image.close()),q&&!u&&s===2){let p=q;q=null,L(p)}},f.postMessage({start:!0})}catch(i){P(i)}else P("surface");return{draw:K,show:S,get live(){return s===2},get pending(){return s===0},get last(){return b},dispose(){u=!0,q=null,f?.terminate(),y.length=0}}}var{max:et,min:qt,sin:_r,cos:Fr,hypot:Sr,abs:Dr,round:jr,PI:Or}=Math,At=`<div class="till-well" hidden>
   <div class="till-clip">
    <button class="till-slip" aria-label="Достать чек"><img alt="" src="./art/mafia2/courtesy.webp" draggable="false"></button>
   </div>
</div>
<div class="account-counter" hidden>
  <div class="station-paper">
   <img alt="Заправка № 12. Вито Скалетта, EB-028. Двенадцать галлонов по 27 центов. Уплачено $3.24 наличными." src="./art/mafia2/courtesy.webp" draggable="false">
   <form autocomplete="off" class="pencil-ink">
     <input aria-label="Пробег на чеке, миль" title="Вписать пробег" inputmode="numeric" pattern="[0-9]{0,6}" maxlength="6" placeholder="пробег" spellcheck="false">
     <button type="submit" class="write-miles" aria-label="Запомнить пробег">${Z("pen")}</button>
   </form>
   <span class="joes-hand">Вито, стрелка опять врёт.<i>Запиши пробег!</i><em>Джо</em></span>
   <button class="station-pocket" aria-label="Убрать чек">${Z("close")}</button>
  </div>
</div>`;function Rt(e,o){let n=_(".till-well",e),a=_(".till-slip",e),m=_(".station-paper",e),f=m.parentElement,s=_("form",m),u=_("input",s),h=_("button",s),q=_(".station-pocket",m),F=!1,b=!1,y,R=0,k,w=!1,P=!1,L=()=>{n.hidden=!0,R=0,F=!1,b=!1};u.value=String(we.data.mileage??"");function K(){k?.cancel(),b=!0,n.hidden=!1;let r=[{transform:"translateY(-100%) rotateX(5deg)"},{transform:"translateY(-61%) rotateX(6deg)",offset:.43},{transform:"translateY(-49%) rotateX(8deg)",offset:.66},{transform:"translateY(-53%) rotateX(1deg)",offset:.82},{transform:"translateY(-49%)"}];R=0,k=de(a,r,831,{easing:"cubic-bezier(.14,.37,.45,1)"}),T("printer",.032,{pan:-.47,rate:.76}),T("carbon",.31,{pan:-.47})}function S(r,l,M){let N=r.pov,g=N.project([-.595,.949,.252]),z=N.project([-.759,.949,.258]),D=N.project([-.43,.949,.244]),G=(D[0]-z[0])*l;n.style.setProperty("width",G+"px"),n.style.setProperty("transform","translate3d("+(g[0]*l-G*.5)+"px,"+g[1]*M+"px,0) rotate("+Math.atan2((D[1]-z[1])*M,(D[0]-z[0])*l)+"rad)")}function i(){let r=m.getBoundingClientRect(),l=a.getBoundingClientRect();return"translate3d("+(l.left+l.width*.5-r.left-r.width*.5)+"px,"+(l.top+l.height*.53-r.top-r.height*.5)+"px,0) rotate(.3deg) scale("+et(.046,l.width/r.width)+")"}function p(){if(w||P)return;o(!0),k?.cancel(),f.hidden=!1,w=!0,s.classList.remove("unsaved"),h.innerHTML=Z("pen");let r=i();e.classList.add("at-counter"),F||T("rip",0,{level:.85,rate:.87,pan:-.31}),T("page",F?0:.185,{rate:.876}),F=!0,a.style.removeProperty("transform"),n.hidden=!0,q.focus({preventScroll:!0}),de(f,[{opacity:.08},{opacity:1}],330),de(m,[{transform:r,filter:"brightness(.67)"},{transform:"translate(2%,6%) rotate(2deg) scale(1.026)",offset:.74,filter:"brightness(1.085)"},{transform:"rotate(-3deg)",filter:"none"}],571)}async function Y(){let r=u.value.trim();if(r===String(we.data.mileage??""))return!0;let l=we.data.mileage;return we.data.mileage=r,await pt()?!0:(we.data.mileage=l,!1)}async function d(){if(!w||P)return;if(P=!0,!await Y()){P=!1;return}T("page"),e.classList.remove("at-counter"),de(m,[{transform:"rotate(-3deg)"},{transform:"translateY(38%) rotate(3deg) scale(.816)"}],238),await de(f,[{opacity:1},{opacity:0}],234)?.finished.catch(()=>{}),f.hidden=!0,w=P=!1,e.isConnected&&o(!1)}u.oninput=()=>{u.value=u.value.replace(/\D/g,"").slice(0,6),s.classList.contains("unsaved")||(s.classList.add("unsaved"),h.innerHTML=Z("check")),T("keys",0,{level:.43})},s.onsubmit=async r=>{if(r.preventDefault(),!s.classList.contains("unsaved")){u.focus(),u.select();return}if(await Y()){u.blur(),s.classList.remove("unsaved"),h.innerHTML=Z("pen");let l=_(".joes-hand i",m);T("seal",0,{level:.74}),de(l,[{color:"#263555"},{color:"#a32816"},{color:"#263555"}],775)}},f.onclick=r=>{r.target===f&&d()},q.onclick=d,a.onpointerdown=r=>{r.button!==0||w||(k?.cancel(),y={y:r.clientY,id:r.pointerId,x:r.clientX},a.setPointerCapture(r.pointerId))},a.onpointermove=r=>{y?.id===r.pointerId&&(R=et(0,qt(1,(r.clientY-y.y)/(a.clientHeight*.41))),a.style.transform="translateY("+(-49+R*48)+"%) rotate("+et(-8,qt(8,(r.clientX-y.x)*.157))+"deg)")};function E(r){y?.id===r.pointerId&&(y=null,r.type==="pointerup"?p():a.style.removeProperty("transform"))}return a.onpointerup=a.onpointercancel=E,a.onclick=r=>{r.detail||p()},{run:K,open:p,hide:d,ride:S,deflate:L,get big(){return w},get ready(){return b},get loose(){return b&&!F}}}var{min:tt,max:Me,sin:l0,abs:ce,cos:Lt,hypot:Mt,sqrt:f0,exp:It,round:Ie,floor:Be}=Math,u0='<svg viewBox="0 0 34 29" width="32" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1 26q0 -4 5 -6l2 -1.5m11 -11 4 -4q1 -1 4 -1h5m-12 8 4 -4q1 -1 4 -1h4 M6 18l10-11q2-2 4 0l1 2q2 2 0 4l-10 9Z M20 14l-1 6q0 3-3 3h-5m3-4h3"/><path d="m9 15 3 3m0-6 3 3"/></svg>',p0=`<div class="garage-view" tabindex="-1" autofocus>
  <canvas class="empire-lot" aria-label="Колонка Empire Oil. Потяни заправочный пистолет к бензобаку. Нажми на счётчик, чтобы посмотреть ближе."></canvas>
  <div class="air-glass"></div>
  <div class="cash-desk">
    <button class="closer-meter" title="Рассмотреть счётчик (F)" aria-label="Рассмотреть счётчик" aria-pressed="false">${Z("search")}</button>
    <button class="empire-photo" title="Сфотографировать (P)" aria-label="Сфотографировать" disabled>${Z("pic")}</button>
    <button aria-label="Закрыть" data-close>${Z("close")}</button>
  </div>
  <div class="last-sale">
    <button class="home-gun" type="button" aria-label="Вернуть пистолет на место" title="На место (R)" hidden>${Z("reload")}</button>
    <button class="red-trigger" type="button" disabled><span class="meter-foil">${u0}<span>К баку</span></span></button>
  </div>
  <div class="pistol-press" aria-hidden="true"></div>
  ${At}
  <div class="air-cue" role="status" aria-live="polite"></div>
</div>`;function Vr(e){let o=mt("screen service-station",p0,"Чек с заправки. Эмпайр-Бэй"),n=_(".garage-view",o),a=_(".empire-lot",n),m=_(".closer-meter",o),f=_(".empire-photo",o),s=_(".red-trigger",o),u=_(".meter-foil span",s),h=_(".home-gun",n),q=_(".pistol-press",n),F=_(".air-cue",n),b,y,R,k=0,w=!1,P=!1,L=!1,K=0,S=0,i,p,Y=0,d=0,E=0,r=!1,l=0,M=!0,N=0,g=0,z=0,D=0,G=0,pe=0,ie=0,j=0,v=0,Q=0,J=0,ge=0,O=0,A=0,xe=ke[0],be=ke[1],$,_e=!1,_t=he().p,Ft=he(1).p,x=Rt(n,St),qe=t=>{F.textContent=t},le=()=>performance.now(),X=()=>{!R&&!P&&o.open&&!w&&g&&!document.hidden&&(R=requestAnimationFrame(jt))},Fe=()=>{(r||p)&&(r=!1,p=null,E=0,y?.set(0,0))};function St(t){Fe(),n.querySelectorAll(".cash-desk,.last-sale").forEach(c=>c.inert=t),P=t,n.classList.toggle("writing-mile",t),P||(s.focus({preventScroll:!0}),X())}function Ue(t){if(r||x.big)return;t===0&&x.ready&&(qe("Новая заправка"),d=0,x.deflate(),T("carriage",0,{rate:1.04}));let c=v;v=t,me(0),je()?(t!==c&&T("steel",0,{level:.681,pan:t?-.42:.19}),K=le()):(j=v,_e=!0,ot()),V(),X()}function ot(){T("latch",.016,{level:.87,rate:v?1.324:.89,pan:v?.195:-.261}),T("metal",.02,{level:.39,rate:v?1.11:.76}),V(),v&&qe("Пистолет в баке. Зажми спуск или нажми один раз, чтобы заправить полностью.")}function me(t,c=ke){A=t,xe=c[0],be=c[1],t!==O&&T("lens",0,{level:.64}),m.setAttribute("aria-pressed",String(!!t)),m.title=(t?"Отъехать":"Рассмотреть счётчик")+" (F)",m.setAttribute("aria-label",t?"Отъехать":"Рассмотреть счётчик"),n.classList.toggle("in-macro",!!t),X()}m.onclick=()=>me(A?0:1);function rt(){Se(!1),d=12,(O>.02||A)&&me(0),T("metal",.034,{rate:.781,pan:.15}),T("latch",.024,{rate:1.05}),T("anvil",.118,{level:.404,rate:1.88,pan:-.36}),x.run(),qe("Двенадцать галлонов. Три доллара двадцать четыре цента. На чеке записка от Джо."),V()}function V(){let t=x.ready?"Взять чек":r?"Остановить":v===1&&j>.999?"Заправить":"К баку";u.textContent!==t&&(u.textContent=t),s.title=x.ready?"Открыть чек":r?"Отпустить спуск":v?"Зажать пробел или нажать один раз до полного бака":"Снять пистолет и вставить в бак",h.hidden=!(v||x.ready||d),h.title=x.ready?"Сбросить счётчик (R)":"На место (R)",s.classList.toggle("depress",r),s.classList.toggle("check-ready",x.ready),s.classList.toggle("connected",v===1&&!x.ready),s.querySelector(".meter-foil svg").style.display=x.ready?"none":"",s.setAttribute("aria-pressed",String(r))}function nt(){if(!(!L||d>=12||x.big)){if(!v||j<.999){Ue(1);return}r=!0,N=le(),M=!1,y??=ht(),T("notch",0,{level:.8,pan:.15}),T("sluice",.05,{level:.37,rate:.76}),V(),X()}}function Se(t=!0){r=!1,p=null,t&&d<12&&(T("latch",.02,{rate:1.185,level:.71}),qe("В баке "+d.toFixed(2).replace(".",",")+" галлона")),V(),X()}function De(){if(!x.big){if(x.ready){x.open();return}if(r){Se();return}nt()}}function at(t){if(!L||p||i||t.button!==0||x.big)return;t.currentTarget.setPointerCapture(t.pointerId);let c=j>.999&&v===1&&!r&&!x.ready;c&&nt(),p={id:t.pointerId,quick:c,t:le()}}function Ge(t){if(!p||p.id!==t.pointerId)return;let c=p;p=null,c.quick?(le()-c.t>227||t.type!=="pointerup")&&Se():t.type==="pointerup"&&De()}s.onpointerdown=at,s.onpointerup=s.onpointercancel=s.onlostpointercapture=Ge,s.onclick=t=>{!t.detail&&le()>l&&De()},h.onclick=()=>{if(r&&Se(),!v){d=0,x.deflate(),T("carriage"),V(),X();return}Ue(0)};function Dt({pov:t,pose:c},ee,H){L||(L=!0,f.disabled=s.disabled=!1,n.classList.add("attended"),V()),H&&!n.classList.contains("evening")&&n.classList.add("evening");let B=t.project,I=U=>{let[ye,te]=B(U);return[ye*g,te*z]};$={p:I(c.p),b:I(c.base),q:I(c.spout),dial:I(ke),v:I(Te),m:I(_t),n:I(Ft),bill:I(Tt),scale:z/t.spanY*(1+O),to:I},x.loose&&x.ride({pov:t},g,z);let[W,C]=i?$.v:$.p;q.style.transform="translate3d("+W+"px,"+C+"px,0)"}function st(){if(g=n.clientWidth,z=n.clientHeight,!g||!z)return;let t=tt(Me(1,devicePixelRatio)*1.23,2.4,2536/Me(g,z),f0(39e5/(g*z)));(a.width!==Ie(t*g)||a.height!==Ie(t*z))&&(a.width=Ie(t*g),a.height=Ie(t*z)),X()}function jt(t){if(R=0,P||w||!g||!z||!o.open||document.hidden)return;let c=je(),ee=i||r||O!==A||j!==v||ce(D-pe)+ce(G-ie)>.048||t-K<826;if(c&&t-k<(ee?10:21)&&!(b.pending&&!L)){X();return}let H=tt(.051,(t-k)*.001);k=t;let B=c?1-It(-H*11.7):1;if(c&&(S+=H),!i){let C=v-j,U=H*(.875+4.41*ce(C));C!==0&&(j=c&&ce(C)>U?j+U*Math.sign(C):v,j===v&&ot()),Q*=1-B,J*=1-B,ge*=1-B}A!==O&&(O=ce(A-O)<.001?A:O+(A-O)*B*.974);let I=c?.021:0;if(pe+=((c?D:0)-pe)*B*.492,ie+=((c?G:0)-ie)*B*.437,E+=((r?1:0)-E)*(1-It(-H*(r?16.8:43.1))),r&&d<12){let C=d;d=tt(12,d+ae((t-N)*.001,0,.68)*E*2.445),N=Me(N,t),Be(d)!==Be(C)?T("notch",0,{rate:.843+d*.022,level:.76,pan:-.31}):Be(d*6)!==Be(C*6)&&T("perforate",0,{rate:1.632-.08*Lt(d*12),level:.183,pan:-.21}),d===12&&rt()}else!r&&d<12&&!M&&(d=Ie(d*100)/100,M=!0,d>=12&&rt());y?.set(E>.004?E:0,d);let W={x:pe+I*l0(S*.37),y:ie+I*Lt(S*.55),zoom:O,aimX:xe,aimY:be,delta:H,stage:j,offX:Q,offY:J,roll:ge,grab:i?1:0,boost:E,gas:d,clock:S,settle:_e};(!b.pending||!L||ee||_e||!c||t<Y)&&b.draw(W),_e=!1,(c&&(b.live||ee)||r||O!==A||j!==v||E>.003||ce(Q)+ce(J)>.001)&&X()}function ct(t){let c=t.clientX,ee=t.clientY;if(!$||x.big)return"";let{p:H,q:B,b:I,dial:W,v:C,scale:U,bill:ye}=$,te=ut=>Mt(ut[0]-c,ut[1]-ee),Ae=ae(U*.131,27,135);return te(H)<Ae||te(I)<Ae*.677||te(B)<Ae*.541||te(C)<Ae*.741?"gun":ce(W[0]-c)<Me(51,.25*U)&&ce(W[1]-ee)<.252*U?"dial":x.ready&&te(ye)<Ae?"sale":A?"out":""}function Ot(t){let c=i;if(!c||t.pointerId!==c.id)return;let{scale:ee,m:H,n:B}=$,I=t.clientX-c.x,W=t.clientY-c.y;if(c.d=Me(c.d,Mt(I,W)),c.d<3)return;let C=B[0]-H[0],U=B[1]-H[1],ye=C*C+U*U;j=ae(c.u+(I*C+W*U)/ye);let te=$.to(he(j).p);Q=ae((c.p[0]+I-te[0])/ee,-.186,.269),J=ae(-(c.p[1]+W-te[1])/ee,-.208,.182),ge=ae((I*U-W*C)/ye,-.742,.73),X()}a.onpointermove=t=>{if(D=ae(t.clientX/g*2-1,-1,1),G=ae(t.clientY/z*2-1,-1,1),t.pointerType==="touch"&&(D=G=0),i){Ot(t);return}let c=ct(t);a.style.cursor=c==="gun"?v===1?"pointer":"grab":c==="sale"?"pointer":c==="dial"&&!A?"zoom-in":A?"zoom-out":"default",je()&&b.live&&X()},a.onpointerleave=()=>{D=G=0},a.onpointerdown=t=>{if(t.button!==0||!L||i||p||!$)return;let c=ct(t);if(a.setPointerCapture(t.pointerId),n.focus({preventScroll:!0}),c==="gun"){if(v||r||x.ready){at(t);return}T("notch",0,{level:.62,pan:-.19}),i={x:t.clientX,y:t.clientY,id:t.pointerId,d:0,u:j,p:$.p},n.classList.add("tug"),X()}else c==="sale"?x.open():c==="dial"||A?me(A?0:1):t.clientX>g*.54&&me(1,Te)};function Xt(t){if(p){Ge(t);return}if(!i||i.id!==t.pointerId)return;let{d:c}=i;i=null,n.classList.remove("tug"),Ue(t.type==="pointerup"&&(j>.483||c<9)?1:0)}a.onpointerup=a.onlostpointercapture=a.onpointercancel=Xt,a.onwheel=t=>{t.preventDefault(),!i&&!p&&me(t.deltaY<0?1:0,t.clientX>g*.544?Te:ke)};let it=()=>{document.hidden?(Fe(),V()):X()};document.addEventListener("visibilitychange",it);let lt=()=>{(r||p)&&(Fe(),V(),X())};window.addEventListener("blur",lt),o.oncancel=t=>{t.preventDefault(),x.big?x.hide():A?me(0):o.shut()},o.addEventListener("keydown",t=>{if(!(x.big||!L||t.metaKey||t.ctrlKey||t.altKey||t.target.closest("input")))if(t.code==="Space"&&!t.target.closest("button:not(.red-trigger)")){if(t.preventDefault(),!t.repeat&&!p){l=le()+341;let c=j===1&&v&&!x.ready&&!r;De(),c&&(p={id:"space",t:le(),quick:c})}}else t.key==="Enter"&&!t.repeat&&!t.target.closest("button")?(t.preventDefault(),De()):t.code==="KeyR"&&!t.repeat&&!h.hidden?h.click():t.code==="KeyF"&&!t.repeat?m.click():t.code==="KeyP"&&!t.repeat&&f.click()}),o.addEventListener("keyup",t=>{t.code==="Space"&&p?.id==="space"&&(t.preventDefault(),Ge({type:"pointerup",pointerId:"space"}))}),f.onclick=()=>{if(x.big||!L||P)return;Fe(),V();let t=document.createElement("canvas");t.width=a.width,t.height=a.height,t.getContext("2d").drawImage(a,0,0),P=!0,T("exposure"),vt(e,t,"Empire-Oil-12.jpg","Эмпайр-Бэй. Станция № 12",()=>{P=!1,n.focus({preventScroll:!0}),X()})};function Ct(){w||qe("Колонка не загрузилась. Попробуй достать чек ещё раз.")}b=kt(a,Dt,()=>{Y=le()+280,X()},Ct);let ft=new ResizeObserver(st);ft.observe(n),st(),V(),o.addEventListener("close",()=>{w=!0,cancelAnimationFrame(R),ft.disconnect(),document.removeEventListener("visibilitychange",it),window.removeEventListener("blur",lt),b.dispose(),y?.dispose(),y=null},{once:!0})}export{Vr as station};
