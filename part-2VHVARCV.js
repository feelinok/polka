import{a as tt}from"./part-6LYHZ74W.js";import{a as Oe,c as et}from"./part-PMJKSMRT.js";import"./part-6APMB65C.js";import{c as Fe}from"./part-YCGUOFBI.js";import{U as Je,e as ye,m as W,q as ae,t as Ce}from"./part-OWJHZETU.js";var{sin:j,cos:I,hypot:bt,sqrt:xt,min:Lt,abs:Nt,asin:gt,max:yt,PI:Ve}=Math,le=.47,we=1-le,Se=(t,r)=>[t,r];var ot=[];function ze(t,r,n,l,u=0){for(let e=2;e<l.length;e++){let d=[l[0],l[e-1],l[e]],s=d.map(([a,P])=>t===1?[a*r,P]:[a*r,1+le*2+P*n]),[b,v,m]=s;(v[0]-b[0])*(m[1]-b[1])-(m[0]-b[0])*(v[1]-b[1])<0&&(s.reverse(),d.reverse()),ot.push({kind:t,U:r,V:n,xy:s,p:d,level:u})}}for(let t of[-1,1]){let r=Se(0,0),n=Se(1,1),l=Se(.5,.5);for(let u of[-1,1]){let e=u<0?Se(0,1):Se(1,0);ze(1,t,u,[r,l,e],0),ze(1,t,u,[l,n,e],1)}for(let u of[-1,1])for(let e=0;e<2;e++){let d=e?le*2:0;ze(2,t,u,[[0,le],[0,d],[we,d],[we,le]],e),ze(3,t,u,[[we,d],[we,le],[1,le]],e),ze(4,t,u,[[we,d],[1,d],[1,le]],e)}}var L=(t,r,n)=>{let l=Math.max(0,Math.min(1,(t-r)/(n-r)));return l*l*(3-2*l)},Pe=(t,r,n)=>Ve*L(t,r,n);function wt(t,r){let n=1-2*r,l=Pe(t,.172,.434)*n,u=Pe(t,.154,.303),e=Pe(t,.295,.461),d=Pe(t,.418,.567),s=Pe(t,.565,.675),b=.092*L(t,.646,.758),v=.5*Pe(t,.545,.758),m=L(t,.382,.646),x=m*1.017,a=L(t,.603,.774)*gt(1/Math.tan(1.017)),P=j(s),q=j(v),he=1.094,U=L(t,.692,.868),te=L(t,.073,.359)*(1-U),f=L(t,.095,.297)*(1-L(t,.274,.54)),V=1-L(t,.124,.445),h=1-L(t,.409,.794),$=L(t,.109,.389)*1.17-.086*P-.16*U,se=L(t,.346,.728),N=L(t,.186,.678),X=L(t,.35,.699),Z=yt(6e-4,.0023*m);return(be,[ie,F])=>{let{kind:M,U:oe,V:p,level:k}=be;if(M===1){let g=ie,S=F,G=0;if(p===1&&d>0){let B=(ie-F)*.5;g=ie-B*(1-I(d)),S=F+B*(1-I(d)),G=B*Math.SQRT2*j(d)+.00137*L(t,.419,.567)}if(k&&s>0){let B=(g+S-1)*.5;g-=B*(1-I(s)),S-=B*(1-I(s)),G+=B*Math.SQRT2*P*(p<0?1:-1),G+=.0023*(p<0?1:-1)*L(t,.52,.672)}if(b>0){let B=S-g,ce=I(b),ve=j(b);S=g/ce+B*ce,G+=B*p*ve,g=g*xt(1-ve*ve/(ce*ce))}g*=oe;let C=g*I(l)+G*j(l),de=G*I(l)-g*j(l),ne=1-.072*se;return[C*ne,(S*I(v)+de*q)*ne-1.94*h-.12*f,(-S*q+de*I(v))*ne+$+.55*f+.138*P+.093*U]}let E=ie,R=F,w=0;if(k&&(R=le+(F-le)*I(u),w=(F-le)*j(u)+Z*L(t,.143,.319)),M===4&&e>0){let g=(ie-we-R)*.5;E-=g*(1-I(e)),R+=g*(1-I(e)),w=w*I(e)+g*Math.SQRT2*j(e)+Z*2.7*L(t,.293,.471)}if(M>=3&&a>0){let g=E-we;E=we+g*I(a)-w*j(a),w=g*j(a)+w*I(a)}return[oe*E,p*(R*I(x)-w*j(x)),R*j(x)+w*I(x)]}}function Et(t,r,n){let l=1-L(t,.715,1),u=L(t,0,.132),e=(n===0?-.029:.04)*u,s=.5*(1-L(t,.133,.617)),b=r.r+e+r.hook,v=r.slant-.144*u*j(t*Ve*2),m=r.tilt,x=r.s,a=j(b),P=I(b),q=j(v),he=I(v),U=j(m),te=I(m),f=-.024+.16*l+.27*j(Ve*t)+r.bob;return([V,h,$])=>{h+=s;let se=h*he-$*q,N=$*he+h*q,X=V*te-N*U,Z=N*te+V*U;return[r.x+x*(X*P-se*a),r.y+x*(X*a+se*P),x*(Z+f)]}}function Tt(t,r,n){let l=r[0]-t[0],u=r[1]-t[1],e=r[2]-t[2],d=n[0]-t[0],s=n[1]-t[1],b=n[2]-t[2],v=u*b-e*s,m=e*d-l*b,x=l*s-u*d,a=bt(v,m,x)||1;return[v/a,m/a,x/a]}function rt(t){let r=[];for(let n=0;n<2;n++){let l=t[n],u=l.clock,e=wt(u,n),d=Et(u,l,n);for(let s of ot){let b=s.p.map(x=>d(e(s,x))),v=s.xy.map(([x,a])=>[(x+1)*.5,a/2.88]),m=Tt(...b);r.push({xyz:b,uv:v,n:m,id:n,sail:s.kind===1,part:s.level})}}return r}function at(t){let r=new Float32Array(t.length*36),n=0;for(let{xyz:l,uv:u,n:e,id:d,sail:s,part:b}of t)for(let v=0;v<3;v++){let m=l[v],x=u[v];r[n++]=m[0],r[n++]=m[1],r[n++]=m[2],r[n++]=x[0],r[n++]=x[1],r[n++]=e[0],r[n++]=e[1],r[n++]=e[2],r[n++]=d,r[n++]=s?1:0,r[n++]=b,r[n++]=0}return r}var Ge=`
uniform vec2 size,slant;
uniform vec3 sunlight;
uniform vec2 span;
vec2 aerial(vec3 w){return (w.xy-sunlight.xy*w.z/sunlight.z)/span+.5;}
vec3 front(vec3 w){return vec3(w.x,w.y*slant.x-w.z*slant.y,w.y*slant.y+w.z*slant.x);}
`,it=`
uniform sampler2D breeze,silt,grain,negative;
uniform vec2 px;
uniform float time;
float storm(vec2 p){return texture(grain,p/512.).g-.5;}
float dapple(vec2 p){
  vec2 def=textureLod(breeze,fract(p*1.7+.05*time),2.).gb-.5;
  float leaves=textureLod(silt,bound(p+def*.002+vec2(.004*sin(p.x*11.+time*.635),.009*cos(time*.73+p.y*8.))),2.1).r;
  return smoothstep(.08,.94,leaves);
}
float shade(vec3 w){
   vec2 uv=aerial(w);
   float dark=0.;
   float h=.5-w.z*.137;
   vec2 loc=1./vec2(textureSize(negative,0));
   float r=fract(52.982*fract(dot(vec2(.06711056,.00583715),gl_FragCoord.xy)));
   float angle=r*6.28;
   vec2 ray=vec2(cos(angle),sin(angle));
   float z=texture(negative,uv).r;
   float rad=min(16.,1.4+max(0.,h-z)*97.);
   for(int i=1;i<=12;i++){
      float d=texture(negative,uv+ray*loc*rad*sqrt(float(i)/12.)).r;
      dark+=smoothstep(.00057,.00307,h-d);
      ray=mat2(-.73737,.67549,-.67549,-.73737)*ray;
   }
   return dark/12.;
}
`,kt=`
uniform sampler2D field,refl;
uniform vec3 ships[2];
uniform vec4 prop[2],pulses[4];
float ripple(vec2 uv){return texture(field,uv).r-.5;}
vec3 seaLight(vec2 p){return textureLod(breeze,fract(p),.45).rgb;}
void main(){
  vec2 pos=(st-.5)*size;
  pos.y/=slant.x;
  vec2 uv=pos*.157;
  float len=clamp(size.x/(size.y*1.5),.612,1.35);
  float foreshorten=mix(1.,.839,st.y);
  vec2 axis=vec2(uv.x,uv.y*foreshorten);
  float t=time;
  vec3 swell=seaLight(axis*.34+vec2(.009,-.017)*t);
  vec3 dune=seaLight(axis*.78+swell.gb*.13+vec2(-.007,.012)*t);
  vec3 curl=seaLight(axis*vec2(1.63,2.4)+dune.gb*.074+vec2(-.018,-.02)*t);
  vec2 breezeSlope=(.68*swell.gb+.84*dune.gb+.473*curl.gb-.9965);
  vec2 wind=seaLight(axis*vec2(3.41,7.85)+breezeSlope*.179+vec2(.034,-.023)*t).gb-.5;
  vec2 fleck=seaLight(axis*vec2(6.6,14.4)+curl.gb*.244+vec2(.029,-.081)*t).gb-.5;
  vec2 dx=vec2(px.x,0.),dy=vec2(0.,px.y);
  vec2 wake=vec2(ripple(st+dx)-ripple(st-dx),ripple(st+dy)-ripple(st-dy));
  float vol=ripple(st),breaking=0.;
  for(int j=0;j<4;j++){
    vec4 wave=pulses[j];
    vec2 gap=(st-wave.xy)*size;
    float d=length(gap);
    float t=d-wave.z*3.35;
    float h=bell(t/.051)-.71*bell((t+.065)/.049)+.52*bell((t+.124)/.061);
    wake+=wave.w*h*gap/max(.06,d)*.174;
    breaking+=wave.w*bell((t+.023)/.019);
  }
  vec2 slope=breezeSlope+wind*.319+fleck*.15+wake*5.2;
  vec2 bottom=st+slope*vec2(.038,.032);
  vec3 bed=textureLod(silt,bottom,.01).rgb;
  vec2 def=axis+slope*.072;
  vec3 a=seaLight(def*vec2(1.018,1.29)+.069*dune.gb+.0231*swell.gb-vec2(-.008,.022)*t);
  vec3 b=seaLight(def*vec2(-1.414,1.72)+.055*curl.gb+.037*swell.gb-vec2(.020,-.006)*t);
  float beams=.365*a.r+.407*b.r+3.85*a.r*b.r;
  float shoal=clamp(.24+(1.-st.y)*.484+(1.-st.x)*.196+(swell.g-.5)*.42,0.,1.);
  vec3 deep=mix(vec3(.016,.262,.315),vec3(.013,.605,.617),.11+shoal);
  vec3 sand=mix(deep,vec3(.513,.93,.834),smoothstep(.05,1.,shoal));
  vec3 surf=sand+vec3(.149,.111,.038)*(bed.b-.438)+vec3(.428,.263,.20)*(bed.g-.689);
  float grey=.012+storm(floor(gl_FragCoord.xy))*.044;
  surf+=grey;
  surf+=beams*vec3(.206,.181,.126)*(bed.b+.49);
  float palm=dapple(st*.995+breezeSlope*.035+slope*.057);
  float mud=shade(vec3(pos+slope*.134,.019));
  float focus=0.,touch=0.,keel=0.;
  for(int m=0;m<2;m++){
      vec3 boat=ships[m];
      vec2 q=(pos-boat.xy)/max(.001,boat.z);
      focus+=bell(length(q)*1.292)*step(.02,boat.z);
      vec4 b=prop[m]; 
      vec2 local=mat2(b.x,-b.y,b.y,b.x)*(q+wind*.026+.006*slope);
      float dyQ=abs(local.y);
      float sd=length(vec2(max(0.,abs(local.x)-.562),dyQ))+.039*wind.y+.008*fleck.x;
      touch+=b.z*(bell(sd/.17)*.54+.28*bell(sd/.056));
      keel+=b.z*bell((sd-.069)/.012)*clamp(.17+.5*wind.x+1.3*abs(wake.y)+fleck.y+.46*wind.y,0.,.75);
  }
  float eclipse=mud*.426+palm*.54+focus*.179;
  surf=mix(surf,vec3(.002,.126,.159)+vec3(0.,.019,.051)*beams,min(.92,eclipse));
  vec3 sky=vec3(.403,.733,.878);
  float mirror=.038+smoothstep(-.23,.71,slope.y+(1.-st.y)*.228)*.221;
  surf=mix(surf,sky,mirror*.715);
  vec4 detail=texture(refl,bound(st+slope*vec2(.029,.039)+vec2(0.,vol*.02)));
  surf=mix(surf,detail.rgb,max(.32,mirror*2.03)*detail.a*1.012);
  vec2 rays=vec2((st.x-.673)*1.36,(st.y-.157)*.596);
  float point=bell(length(slope*.83+wind*.173+fleck*.19+rays)*9.5);
  float wide=bell(length(slope*.75+rays)*4.1);
  surf+=vec3(1.,.962,.839)*(point*.929+.147*wide+.017*beams)*(1.-.84*sat(eclipse));
  surf+=vec3(.39,.7,.62)*abs(vol)*.413;
  surf=min(vec3(1.,1.,.992),surf*vec3(.94,1.,1.056));
  surf=mix(surf,vec3(.002,.047,.061),touch);
  surf+=(keel+breaking*.246)*vec3(1.,1.,1.);
  surf=max(surf,vec3(.026,.09,.13));
  surf*=1.-.61*dot(st-.5,st-.5);
  surf*=1.-smoothstep(.76,1.,st.y)*.147;
  pigment=vec4(surf,1.);
}`,He=`#version 300 es
precision highp float;
precision highp sampler2D;
`,Rt=He+`out vec2 st;
void main(){
 vec2 v=vec2((gl_VertexID<<1)&2,gl_VertexID&2);
 st=v;gl_Position=vec4(v*2.-1.,0.,1.);
}`,At=He+`
in vec2 st;
uniform sampler2D field;
uniform vec2 px;
uniform vec4 splash[6];
uniform vec2 axis;
out vec4 dest;
void main(){
  vec4 old=texture(field,st)-.5;
  float left=texture(field,st-vec2(px.x,0.)).r;
  float right=texture(field,st+vec2(px.x,0.)).r;
  float up=texture(field,st-vec2(0.,px.y)).r;
  float down=texture(field,st+vec2(0.,px.y)).r;
  float speed=old.g+.413*(left+right+up+down-2.-4.*old.r);
  vec2 bounds=min(st,1.-st);
  float k=smoothstep(.0,.062,min(bounds.x,bounds.y));
  float h=(old.r+speed*k)*mix(.76,.99915,k);
  for(int i=0;i<6;i++){
    vec4 q=splash[i];
    vec2 gap=(st-q.xy)*axis;
    h+=q.w*exp(-dot(gap,gap)*q.z);
  }
  dest=clamp(.5+vec4(h,speed*.983*k,0.,0.),0.,1.);
}`,_t=He+Ge+`
layout(location=0) in vec3 point;
layout(location=1) in vec2 uv;
layout(location=2) in vec3 normal;
layout(location=3) in vec4 facets;
out vec2 st;
out vec3 N,world;
flat out vec4 meta;
uniform highp int pass;
void main(){
  st=uv;meta=facets;N=normal;world=point;
  vec3 m=front(pass==2?point*vec3(1.,1.,-1.):point);
  if(pass==1)gl_Position=vec4(aerial(point)*2.-1.,-point.z*.274,1.);
  else gl_Position=vec4((m.xy/size)*vec2(2.,pass==2?2.:-2.),-m.z*.112,1.);
}`,Pt=He+Ge+`
in vec2 st;
in vec3 N,world;
flat in vec4 meta;
uniform sampler2D ticket0,ticket1,verso0,verso1;
uniform highp int pass;
uniform vec2 fold;
out vec4 pigment;
vec2 bound(vec2 p){return clamp(p,vec2(.0001),vec2(.9999));}
`+it+`
void main(){
   float a=meta.x<.5?fold.x:fold.y;
   float torn=smoothstep(.001,.12,a);
   vec2 mill=st*vec2(1000.,1440.);
   float distress=abs(fract(mill.y/19.)-.5);
   float bite=min(mill.x,1000.-mill.x),height=min(mill.y,1440.-mill.y);
   bool inner=(st.x<.5)==(meta.x>.5);
   float paper=texture(grain,mill*.132/512.).r;
   float chop=abs(mill.y-500.);
   if(bite<min(16.,8.*(1.1+cos(mill.y*.334)))*(inner?mix(.13,.25,torn):1.))discard;
   if(height<1.6*paper||chop<1.5*paper)discard;
   if(length(vec2(min(mill.x,1000.-mill.x),chop))<12.)discard;
   if(chop<2.8&&abs(fract(mill.x/17.)-.5)<.303)discard;
   if(inner&&bite<4.2&&distress<.31)discard;
   if(bite<1.8*paper)discard;
   if(pass==1){pigment=vec4(0.);return;}
   vec3 view=vec3(0.,slant.y,slant.x*(pass==2?-1.:1.));
   vec3 n=normalize(N);
   bool print=dot(view,n)>=0.;
   vec3 face=print?n:-n;
   vec3 artwork;
   if(meta.x<.5)artwork=print?texture(ticket0,st,-.714).rgb:texture(verso0,st,-.714).rgb;
   else artwork=print?texture(ticket1,st,-.714).rgb:texture(verso1,st,-.714).rgb;
   float wear=texture(grain,mill/512.).g;
   if(meta.y>.5&&a>.66){
      float foldX=(mill.x-500.)*.043;
      float pressed=exp2(-abs(foldX))*.12;
      float rib=exp2(-abs(foldX)*5.)*.156;
      artwork*=1.+smoothstep(.66,.8,a)*(sign(foldX)*pressed-rib);
   }
   float edge=min(min(chop,height),bite);
   artwork=mix(artwork,vec3(.942,.883,.689),.59*(1.-smoothstep(.02,2.6,edge-wear)));
   if(pass==2){pigment=vec4(artwork*.695,clamp(1.1-1.11*world.z,.17,.88));return;}
   float rim=dapple(front(world).xy/size+.5)*.17;
   float soft=shade(world+face*.0033)*.31;
   float into=dot(face,sunlight);
   float contact=smoothstep(.46,.93,a)*(1.-smoothstep(.0,.49,world.z));
   vec3 light=mix(vec3(.733,.743,.805),vec3(1.219,1.144,1.069),clamp(into+.141,.0,1.));
   light+=vec3(.229,.329,.32)*.6*max(0.,.6-face.z);
   light*=1.-(soft+rim+contact*.11);
   light+=vec3(.042,.128,.10)*textureLod(breeze,fract(world.xy*.27+time*.048),1.81).r;
   if(a>.89&&world.z<.028){
      float wet=1.-smoothstep(.0,.046,world.z);
      light+=vec3(.04,.31,.21)*wet;
      if(world.z<-.031)discard;
   }
   if(a<.03)light=mix(vec3(1.043,1.032,1.002)-rim,light,rampDummy);
   pigment=vec4(light*artwork+(wear-.5)*.036+(paper-.5)*.035,1.);
}`.replace("rampDummy","smoothstep(.0,.03,a)");function st(t,r,n){let l=t.createProgram();for(let[e,d]of[[t.VERTEX_SHADER,r],[t.FRAGMENT_SHADER,n]]){let s=t.createShader(e);if(t.shaderSource(s,d),t.compileShader(s),!t.getShaderParameter(s,t.COMPILE_STATUS))throw Error(t.getShaderInfoLog(s));t.attachShader(l,s),t.deleteShader(s)}if(t.linkProgram(l),!t.getProgramParameter(l,t.LINK_STATUS))throw Error(t.getProgramInfoLog(l));let u={};for(let e=0;e<t.getProgramParameter(l,t.ACTIVE_UNIFORMS);e++){let d=t.getActiveUniform(l,e).name;u[d.split("[")[0]]=t.getUniformLocation(l,d)}return{prog:l,at:u}}function nt(t,r,n){let l={breeze:r[4],silt:r[5],grain:null,ticket0:r[0],ticket1:r[1],verso0:r[2],verso1:r[3]},u=et(t,Ge+it+kt,l,n,{depth:!0,antialias:!0});if(!u)return null;let{gl:e,at:d}=u,s=e.getParameter(e.CURRENT_PROGRAM),b=st(e,_t,Pt),v=st(e,Rt,At),m=[],x=new Float32Array(24),a=[...Object.keys(l),"negative","field","refl"],P=e.createBuffer(),q=e.createVertexArray();e.bindVertexArray(q),e.bindBuffer(e.ARRAY_BUFFER,P);let he=[3,2,3,4];for(let p=0,k=0;p<he.length;k+=he[p++])e.enableVertexAttribArray(p),e.vertexAttribPointer(p,he[p],e.FLOAT,!1,48,k*4);e.bindVertexArray(null);let U=e.TEXTURE_2D,te=e.FRAMEBUFFER,f=(p,k)=>{e.activeTexture(e.TEXTURE0+p),e.bindTexture(U,k)},V=!!e.getExtension("EXT_color_buffer_float");function h(p,k,E){let R=e.createFramebuffer(),w=null,g=e.createTexture();e.bindFramebuffer(te,R),f(10,g);let S=E===1,G=E===3&&V,C=S?e.NEAREST:e.LINEAR;e.texImage2D(U,0,S?e.DEPTH_COMPONENT24:G?e.RG16F:e.RGBA8,p,k,0,S?e.DEPTH_COMPONENT:G?e.RG:e.RGBA,S?e.UNSIGNED_INT:G?e.HALF_FLOAT:e.UNSIGNED_BYTE,null),e.texParameteri(U,e.TEXTURE_MIN_FILTER,C),e.texParameteri(U,e.TEXTURE_MAG_FILTER,C);for(let ne of[e.TEXTURE_WRAP_S,e.TEXTURE_WRAP_T])e.texParameteri(U,ne,e.CLAMP_TO_EDGE);if(e.framebufferTexture2D(te,S?e.DEPTH_ATTACHMENT:e.COLOR_ATTACHMENT0,U,g,0),E===2&&(w=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,w),e.renderbufferStorage(e.RENDERBUFFER,e.DEPTH_COMPONENT24,p,k),e.framebufferRenderbuffer(te,e.DEPTH_ATTACHMENT,e.RENDERBUFFER,w)),S&&(e.drawBuffers([e.NONE]),e.readBuffer(e.NONE)),e.checkFramebufferStatus(te)!==e.FRAMEBUFFER_COMPLETE)throw Error("Кадр воды не собран");E===3&&(e.clearColor(.5,.5,.5,.5),e.clear(e.COLOR_BUFFER_BIT)),e.bindFramebuffer(te,null),f(10,null);let de={f:R,x:g,w:p,h:k,r:w};return m.push(de),de}function $(p){e.deleteTexture(p.x),e.deleteFramebuffer(p.f),p.r&&e.deleteRenderbuffer(p.r)}let se=h(Math.min(2048,e.getParameter(e.MAX_TEXTURE_SIZE)),Math.min(2048,e.getParameter(e.MAX_TEXTURE_SIZE)),1),N,X,Z,be=p=>{e.bindFramebuffer(te,p.f),e.viewport(0,0,p.w,p.h)};for(let{prog:p,at:k}of[{prog:s,at:d},v,b]){e.useProgram(p);for(let E=0;E<a.length;E++){let R=a[E];k[R]&&e.uniform1i(k[R],E)}k.sunlight&&e.uniform3f(k.sunlight,.547,.431,.718)}e.clearColor(0,0,0,0);function ie(p,k){let E=Math.max(p,k);N&&m.splice(1).forEach($),N=h(Math.round(517*p/E),Math.round(517*k/E),3),X=h(N.w,N.h,3),Z=h(Math.ceil(p*.52),Math.ceil(k*.52),2),e.clearColor(0,0,0,0)}let F=-1,M=0;function oe(p,k){let{boats:E,width:R,height:w,slant:g,time:S,water:G,projection:C,origin:de}=k;(!N||Z.w!==Math.ceil(t.width*.52)||Z.h!==Math.ceil(t.height*.52))&&ie(t.width,t.height);let ne=Math.cos(g),B=Math.sin(g);M+=Math.min(.062,Math.max(0,S-F)),F=S,e.useProgram(v.prog),e.disable(e.DEPTH_TEST),e.uniform2f(v.at.px,1/N.w,1/N.h),e.uniform2f(v.at.axis,R,w),x.fill(0);for(let A=0;A<6&&G.length;A++){let re=G.shift();x.set([re[0],re[1],1/(re[2]*re[2]),re[3]],A*4)}for(x[2]&&(M=Math.max(M,.014));M>.01365;)be(X),f(8,N.x),e.uniform4fv(v.at.splash,x),e.drawArrays(e.TRIANGLES,0,3),[N,X]=[X,N],M-=.01365,x.fill(0);let ce=A=>{e.uniform2f(A.size,R,w),e.uniform2f(A.span,R*1.55+1.25,w/ne*1.56+2),e.uniform2f(A.slant,ne,B),e.uniform1f(A.time,S)};e.enable(e.DEPTH_TEST),e.bindVertexArray(q),e.bindBuffer(e.ARRAY_BUFFER,P);let ve=at(p);e.bufferData(e.ARRAY_BUFFER,ve,e.DYNAMIC_DRAW),e.useProgram(b.prog);let fe=b.at;ce(fe),e.uniform2f(fe.fold,E[0].clock,E[1].clock),be(se),f(7,null),e.clear(e.DEPTH_BUFFER_BIT),e.uniform1i(fe.pass,1),e.drawArrays(e.TRIANGLES,0,p.length*3),be(Z),f(7,se.x),e.clear(e.DEPTH_BUFFER_BIT|e.COLOR_BUFFER_BIT),e.uniform1i(fe.pass,2),e.drawArrays(e.TRIANGLES,0,p.length*3),e.bindFramebuffer(te,null),f(9,Z.x),f(8,N.x),e.bindVertexArray(null),e.disable(e.DEPTH_TEST),e.clear(e.DEPTH_BUFFER_BIT),e.useProgram(s),ce(d),e.uniform3fv(d.ships,E.flatMap(A=>[A.x,A.y,A.s]));let Ie=new Float32Array(16);for(let[A,re]of k.swirls?.slice(-4).entries()||[]){let Ae=S-re.t;Ie.set([re.u,re.v,Ae,Math.min(1,Math.max(0,Ae*18))*re.volume*Math.exp(-Ae*3.151)],A*4)}e.uniform4fv(d.pulses,Ie),e.uniform4fv(d.prop,E.flatMap(A=>[Math.cos(A.r+A.hook),Math.sin(A.r+A.hook),Math.max(0,Math.min(1,(A.clock-.74)*4.2)),A.s])),e.uniform2f(d.px,.89/N.w,.89/N.h),u.draw(),e.enable(e.DEPTH_TEST),e.useProgram(b.prog),e.uniform1i(fe.pass,0),e.bindVertexArray(q),e.drawArrays(e.TRIANGLES,0,p.length*3),e.bindVertexArray(null)}return{render:oe,dispose(){m.forEach($),e.deleteProgram(v.prog),e.deleteProgram(b.prog),e.deleteBuffer(P),e.deleteVertexArray(q),u.dispose()}}}var me=(t,r,n)=>{let l=W((t-r)/(n-r));return l*l*(3-2*l)},Le=(t,r,n)=>t+(r-t)*n,{round:Ne,sin:ee,cos:je,min:qe,max:Ee,sqrt:Mt,hypot:Re,PI:Xe,atan2:Gt,abs:De,exp:lt}=Math,Ft='<svg width="26" height="22" viewBox="0 0 32 23" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M2 9l8 10h13l7-10-14 5Z M9 11L16 2l7 9m-7-9v12m0 0l7 5"/></svg>',ct="./art/farcry6/",St=`
  <div class="vientos" autofocus tabindex="-1">
    <canvas class="bahia" aria-label="Два билета на паром. Потяни в сторону от линии перфорации."></canvas>
    <div class="orilla"><button type="button" class="carrete" title="Сделать снимок (P)" aria-label="Сделать снимок" disabled>${Ce("pic")}</button>
      <button type="button" title="Закрыть" aria-label="Закрыть" data-close>${Ce("close")}</button></div>
    <div class="puerto">
     <button type="button" class="barquitos"><span>${Ft} Сложить кораблики</span><span>${Ce("reload")} К билетам</span></button>
     <label class="cordel"><input type="range" min="0" max="1000" value="0" step="1" aria-label="Сгибы"></label>
    </div>
    <output class="deriva"></output>
  </div>`;function Yt(t){let r=Je("screen trip",St,"Билеты на паром. Яра"),n=ye(".vientos",r),l=ye(".barquitos",r),u=ye(".cordel input",r),e=ye(".deriva",r),d=ye(".carrete",r),s=ye(".bahia",r),b,v=!1,m=null,x=[],a,P=!1,q=!1,he=!1,U=!1,te=!1,f=0,V=0,h=0,$=1,se=0,N=0,X=0,Z=0,be=0,ie=0,F=0,M=0,oe=0,p=0,k=0,E=[],R=[],w=[0,1].map(o=>({clock:0,id:o,ax:0,ay:0,vx:0,vy:0,w:0,spin:0,slant:0,tilt:0,bob:0,hook:0})),g=(o,c,_=0)=>[o/oe+.5,(c*je(X)-_*ee(X))/p+.5],S=(o,c)=>{se=o-.5,N=c-.5},G=o=>{e.value=o,ae()&&e.animate([{opacity:0},{opacity:1,offset:.06},{opacity:1,offset:.81},{opacity:0}],{duration:4200,easing:"ease-out"})},C=()=>{!b&&m&&!U&&!v&&(b=requestAnimationFrame(re))};function de(){F=s.clientWidth,M=s.clientHeight;let o=Ee(1,window.devicePixelRatio);$=qe(o*1.35,2.25,2380/Ee(F,M),Mt(39e5/(F*M))),(s.width!==Ne(F*$)||s.height!==Ne(M*$))&&(s.width=Ne(F*$),s.height=Ne(M*$));let c=Ee(F,M);oe=F/c*7,p=M/c*7,C()}let ne=new ResizeObserver(de);ne.observe(n);let B=(o,c,_=.13,y=.2)=>{!m||!ae()||E.length<28&&E.push([o,c,_,y])};function ce(o){let c=f;if(f=W(o),f!==c){let _=f>c?1:-1;for(let[y,H,T]of[[.031,"rip",.97],[.137,"fiber",1.1],[.216,"fold",1.12],[.364,"paperPop",1.23],[.447,"fiber",.95],[.537,"fold",1.32],[.671,"page",1.47],[.827,"drop",.78],[.934,"drop",1.1]])(f-y)*_>=0&&(c-y)*_<0&&((y<.1||y>.79||De(c-f)<.36)&&Fe(H,0,{rate:T,level:H==="drop"?.95:.63,pan:y>.91?.4:-.32}),y>.8&&B(...g(w[y>.92?1:0].x||0,w[y>.92?1:0].y||0),.226,.34*_));f>=1&&c<1&&(G("Проведи по воде или подтолкни кораблик"),s.setAttribute("aria-label","Перетащи кораблик или проведи по воде")),f===0&&(e.value="",s.setAttribute("aria-label","Билеты до Майами")),f<.66&&w.forEach(y=>Object.assign(y,{ax:0,ay:0,vx:0,vy:0,w:0,spin:0}))}q||(u.value=Ne(f*1e3)),n.style.setProperty("--pos",f*100+"%"),n.classList.toggle("regata",f>.934),n.classList.toggle("retour",P?f>.37:V===1)}function ve(){V=(P?f>.37:V===1)?0:1,P=!1,C()}function fe(o){P=!0,V=o,ce(o),C()}u.oninput=()=>{fe(Number(u.value)/1e3)},u.onpointerdown=()=>{q=!0},u.onlostpointercapture=u.onpointercancel=u.onpointerup=()=>{q=!1,C()},l.onclick=ve;function Ie(o){let c=F/M,_=F<486,y=M<=550,H=oe,T=p,Y=me(1/c,1.465,1.71),xe=me(Y,.854,.987),Te=qe((.222+xe*.043-.017*(Y-xe))*H,Ee(110,M-(y?86:_?178:162))*T/M/(3.065+2.96*Y)),Me=me(1/c,.81,1.63),dt=qe(H*(.189+Me*.135),T*(.265-Me*.085)),vt=-T*(y?.018:_?.021:.028),ge=me(f,.684,1),zt=me(f,0,.389),ke=ae()?1:0;X=Le(.043,1.016,ge)+.163*ee(Xe*f)+N*.087*ge;for(let i of w){let K=i.id,J=K?1:-1,D=i.clock=W((f-K*.03)/.97),O=me(D,0,.144),pe=me(D,.001,.194)*(1-me(D,.516,.765)),z=Le(Te,dt,ge)*(1-pe*(.231+Y*.167));i.s=z;let Q=me(D,.021,.874),ue=ee(D*Xe),mt=Le(Te*(1+.122*O-.49*xe+.088*(Y-xe)),H*(.202-.127*Me),Q),ht=Le(1.534*Te*Y,T*(.113+Me*.06),Q),Ue=J*mt-H*.019*ue+(.019*ee(h*.577+K*3*O)+se*.041)*ke,Be=(J*ht+vt+z*.22*ge)/je(X)+z*(.15*ee(Xe*D)+.228*ee(Xe*2*D))*pe+.024*ee(h*.813)*ke;if(a?.piece!==i&&D===1&&ke){let _e=lt(-o*1.72);i.ax+=i.vx*o,i.ay+=i.vy*o,i.spin+=i.w*o,i.vx*=_e,i.vy*=_e,i.w*=_e}if(D>.935){let _e=Ee(.16,H*.489-z*.924),We=Ee(.18,(T*.463-z*.617)/je(X)),Ze=W(Ue+i.ax,-_e,_e),$e=W(Be+i.ay,-We,We);De(Ze-Ue-i.ax)>.001&&(i.vx*=-.36),De($e-Be-i.ay)>.001&&(i.vy*=-.36),i.ax=Ze-Ue,i.ay=$e-Be}i.x=Ue+i.ax,i.y=Be+i.ay-J*Te*.025*(1-O),i.r=Le(-.025+Y*J*.104,.071*J+(K?.15:-.25)+.108*Me,Q)+i.spin+(ee(h*.921+K*1.61)*.045+se*.087)*ge*ke,i.tilt=(.042*ee(h*1.41+K)+W(-i.vx*.052,-.113,.113))*ge*ke+.078*J*ue,i.slant=(.067*ee(h*2.15+K*1.67)+W(-i.vy*.033,-.092,.092))*ke*ge-.069*ue,i.hook=0,i.bob=Y*.048*-J*(1-O)+ke*ge*(.012*ee(h*1.834+K*1.34)+.004*ee(h*3.23+K*1.797)),D>.97&&h-(i.splash||0)>.17&&Re(i.vx,i.vy)>.6&&(B(...g(i.x,i.y),i.s*.165,.119),i.splash=h)}for(;R.length&&(h-R[0].t>1.92||R.length>30);)R.shift();if(f>=1&&ae())for(let i of w){if(a?.piece===i)continue;let[K,J]=g(i.x,i.y);for(let D of R){let O=H*(K-D.u),pe=T*(J-D.v),z=Ee(.027,Re(O,pe)),Q=z-(h-D.t)*3.35;if(Q>.7||Q<-.62)continue;let ue=D.volume*lt(-z*.8-Q*Q*29);i.vx+=O/z*ue*o*4.6,i.vy+=pe/z*ue*o*4.6,i.w+=O/z*ue*o*.93,i.bob+=ue*.061*ee((Q+.16)*8.8),i.tilt+=ue*.053*O/z,i.slant+=ue*.059*pe/z}}if(f>=1){let[i,K]=w,J=K.x-i.x,D=K.y-i.y,O=Math.max(.001,Re(J,D)),pe=(i.s+K.s)*(.811-.289*De(D/O));if(O<pe){for(let z of w)if(z!==a?.piece){let Q=z===i?-1:1;z.ax+=Q*J/O*(pe-O)*.61,z.ay+=Q*D/O*(pe-O)*.61,ae()&&(z.vx+=J/O*Q*.22,z.vy+=D/O*Q*.22,z.w+=Q*.137)}}}}function A(){let o={boats:w,width:oe,height:p,time:h,slant:X,water:E,swirls:R};m.render(rt(w),o)}function re(o){if(b=0,v||U||!m||!F||document.hidden||!r.open)return;let c=qe(.052,(o-Z)*.001);if(Z&&c<.014&&ae()&&a==null&&!q){C();return}Z=o,ae()&&(h+=c),!P&&!q&&ce(!ae()||De(V-f)<c*.263?V:f+Math.sign(V-f)*c*.263),Ie(c),A(),(ae()||!P&&f!==V)&&C()}function Ae(o){return[o.clientX/F,o.clientY/M]}function ft(){if(a){if(a.afloat)a.piece&&(B(...g(a.piece.x,a.piece.y),.16,.19),Fe("drop",0,{rate:1.26}));else{let{start:o,dx:c}=a;c<.015?ve():(P=!1,V=f>o?1:0,C())}a=null,n.classList.remove("rudder")}}function pt(){s.onpointerdown=o=>{if(o.button!==0||a)return;let[c,_]=Ae(o);if(s.setPointerCapture(o.pointerId),a={u:c,v:_,oo:c,pp:_,dx:0,start:f,id:o.pointerId,at:o.timeStamp,afloat:f>=.995},!a.afloat){P=!0;return}for(let y of w){let[H,T]=g(y.x,y.y,.361*y.s);if(Re((c-H)*oe,(_-T)*p*1.336)<y.s*.97){a.piece=y,a.xr=W((c-H)*oe/(y.s*.79),-1,1),y.w=y.vx=y.vy=0,n.classList.add("rudder");break}}Fe("drop",0,{rate:.954,pan:c*2-1}),B(c,_,.132,.31),!a.piece&&ae()&&R.push({u:c,v:_,t:h,volume:1.28}),C()},s.onpointermove=o=>{let[c,_]=Ae(o);if(S(c,_),!a||a.id!==o.pointerId){f>=1&&o.pointerType!=="touch"&&h-be>.046&&(B(c,_,.074,.035),be=h);return}let y=c-a.u,H=_-a.v;if(a.dx=Ee(a.dx,Re(y,H)),!a.afloat){let Y=a.start<.07?Re(y,H):a.start>.9?-Re(y,H):y-H*.48;fe(W(a.start+Y*2.09));return}let T=a.piece;if(T){let Y=(c-a.oo)*oe,xe=(_-a.pp)*p/je(X),Te=W((o.timeStamp-a.at)*.001,.008,.076);T.ax+=Y,T.ay+=xe,T.spin+=a.xr*(xe-Y*.37)*.227,T.vx=W(.65*T.vx+.35*Y/Te,-4,4),T.vy=W(.65*T.vy+.35*xe/Te,-4,4),T.w=a.xr*(T.vy-T.vx*.48)*.33}h-ie>(T?.017:.038)&&(B(c,_,T?.127:.105,T?.131:.117),!T&&ae()&&h-ie>.036&&R.push({u:c,v:_,t:h,volume:.63}),ie=h),a.oo=c,a.pp=_,a.at=o.timeStamp,C()},s.onlostpointercapture=s.onpointerup=s.onpointercancel=ft,s.onwheel=o=>{o.preventDefault(),fe(f+W(o.deltaY*78e-5,-.095,.095))}}function ut(){U=!1,C()}r.addEventListener("keydown",o=>{o.target===u||o.ctrlKey||o.metaKey||o.altKey||!m||((o.key==="ArrowLeft"||o.key==="ArrowRight")&&(o.preventDefault(),o.stopPropagation(),fe(W(f+(o.key==="ArrowRight"?.041:-.041)))),o.code==="KeyP"&&!o.repeat&&d.click(),(o.code==="Space"||o.code==="Enter")&&!o.target.closest("button")&&(o.preventDefault(),ve()))}),d.onclick=()=>{if(!m||U)return;let o=document.createElement("canvas");o.width=s.width,o.height=s.height,A(),o.getContext("2d").drawImage(s,0,0),U=!0,Fe("exposure"),tt(t,o,"Yara-"+(f>.5?"vela":"viaje")+".jpg","Яра. До Майами вдвоём",ut)};let Ye=()=>{document.hidden||C()};document.addEventListener("visibilitychange",Ye),r.addEventListener("close",()=>{v=!0,m?.dispose(),cancelAnimationFrame(b),ne.disconnect(),document.removeEventListener("visibilitychange",Ye),x.length=0},{once:!0});function Ke(){if(v)return;s=n.querySelector("canvas");let o=s.cloneNode();s.replaceWith(o),s=o,import("./part-YHILBSLZ.js").then(({shipyard:c})=>{v||(m?.dispose(),m=c(s,x),Qe())})}function Qe(){d.disabled=l.disabled=u.disabled=!1,n.classList.add("ashore"),pt(),de(),C()}l.disabled=u.disabled=!0,Promise.all([0,1,2,3].map(o=>Oe(ct+"pasaje"+o+".webp")).concat(Oe("./art/subnautica/beam.webp"),Oe(ct+"cala.webp"))).then(o=>{if(!v){x=o;try{m=nt(s,x,Ke)}catch(c){console.warn(c)}m?Qe():Ke()}},()=>{r.open&&(ye(".puerto",n).textContent="Билеты не загрузились. Открой вкладыш ещё раз.")})}export{Yt as passage};
