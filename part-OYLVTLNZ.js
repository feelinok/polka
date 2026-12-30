import{c as G}from"./part-YCGUOFBI.js";import{S as be,U as Ee,e as j,m as z,q as fe,t as le}from"./part-OWJHZETU.js";var Pe=n=>Math.max(0,Math.min(n,1)),xe="ticket sky stars air hall sphere bio sputnik valley bridge train toggle hill avenue flag cream trim esplanade".split(" "),de=n=>"./art/atomic/press-"+n+".webp",$=Math.cos,Z=Math.sin;function ye(n,o,e){let{p:d,rail:s,turn:E,tilt:p,air:h,orbit:k,light:t,zoom:m,bias:g}=n,a=Pe(d),A=a*1.63,R=Z(A),c=$(A),v=614,M=[],L={},D=(l,T,w=0,u="",P=1,I=!1)=>{let Y={key:l,id:u,kind:w,corners:T,shade:P,invert:I};return M.push(Y),u&&(L[u]=Y),Y};function O(l,T,w,u,P,I=0,Y=0,ee="",ne=1){return D(l,[[T,I,w],[T+u,I,w],[T,I,w+P],[T+u,I,w+P]],Y,ee,ne)}function b(l,T,w,u,P=0){return O("cream",l-u*.5,T*c+P,u,w-P,T*R,3,"",.79)}function f(l,T,w,u,P,I=0,Y=0,ee="",ne=1,Q=0,ce=!1){let re=T-u*.5,ae=re+u,ue=[[re,I+P],[ae,I+P],[re,I],[ae,I]];if(Q!==0){let ie=I+P/2,se=$(Q),me=Z(Q);ue=ue.map(([ve,ge])=>[T+(ve-T)*se-(ge-ie)*me,ie+(ve-T)*me+(ge-ie)*se])}return D(l,ue.map(([ie,se])=>[ie,R*se,c*se+w]),Y,ee,ne,ce)}let i=O("esplanade",0,0,1080,v,-.75,1,"floor");D("trim",[[0,-1,614],[1080,-1,614],[0,-12,614],[1080,-12,614]],2,"lip");for(let l of[0,1080])D("trim",[[l,-1,0],[l,-1,614],[l,-12,0],[l,-12,614]],2);if(a>.008){f("sky",540,0,1080,v,0,4,"horizon");let l=.4*s+h*.6;f("air",697+203*l,21,184,78,402+30*l,5,"aircraft"),f("valley",540,36,1048,205,0,5),b(359,242,83,49),b(710,217,83,40),f("hall",540,83,644,520,0,6,"hall"),b(206,178,126,76,35),b(916,140,126,74,35),f("bio",218,126,320,404,0,6,"bio"),f("sputnik",883,126,336,471,0,6,"space"),f("sphere",218,140,130,130,311,9,"sphere",1,k),f("hill",99,187,162,126),f("hill",968,195,184,119,0,0,"",.86,0,!0),f("flag",275,222,56,125,0,6),f("flag",807,222,56,125,0,6,"",.97,0,!0),f("bridge",540,313,1060,100,0,6,"rail"),O("cream",9,284+100*c,1062,29,100*R,3);for(let w of[161,540,915])b(w,80,312,35,188);let T=137+806*s;f("train",T,318,256,68,97,11,"train"),f("avenue",157,361,268,151,0,7,"lampA"),f("avenue",893,378,260,144,0,7,"lampB",.9,0,!0),f("flag",85,415,78,164,0,6),f("flag",978,401,81,163,0,6,"",1,0,!0),O("toggle",250+580*s-50,493,103,84,4,8,"tab")}let _=(l,T,w)=>[l,T*R+w*c+1.15,T*c-w*R],U=D("ticket",[_(0,0,3),_(1080,0,3),_(0,v,3),_(1080,v,3)],10,"ticket");for(let l of[0,1080])D("trim",[_(l,0,3),_(l,v,3),_(l,0,0),_(l,v,0)],2);D("trim",[_(0,v,3),_(1080,v,3),_(0,v,0),_(1080,v,0)],2);let X=E*(.08+.33*a)+.049-.093*a,C=1.25-.871*a+(.059+.14*a)*p,K=2290-Math.min(1,o/e)*190,oe=540+g,q=216*a+(n.rise||0),V=303-89*a,x=.062*(a-1),te=R*$(C)*$(X)-c*Z(C),J=([l,T,w])=>{l-=oe,T-=q,w-=V;let u=l*$(X)-w*Z(X),P=w*$(X)+l*Z(X),I=T*$(C)-P*Z(C),Y=T*Z(C)+P*$(C);return[u*$(x)+I*Z(x),I*$(x)-u*Z(x),Y,1-Y/K]},W=1120+132*a,H=(o>955?.698+.154*a:.94)*o,N=(e-(e<530?76:142))*.966,r=Math.min(H/W,Math.max(e*.44,N)/(635+178*a))*m,y=e*.484-(e<530?11:0)-.026*e*(1-a),S=([l,T,w,u])=>[o*.5+l*r/u,y-T*r/u];for(let l of M)l.verts=l.corners.map(J),l.xy=l.verts.map(S);let F=(l,T,w)=>{let u=l.verts;return S(u[0].map((P,I)=>P+(u[1][I]-P)*T+(u[2][I]-P)*w))},B=l=>L[l]?F(L[l],.5,.5):null;return{w:o,h:e,t:a,state:{...n},scale:r,centerY:y,planes:M,nodes:L,anchor:F,point:B,forward:te,C:c,S:R,light:t,table:i.xy,roll:x}}function Te(n,o,e){let d=(p,h,k,t=1)=>{let m=n.nodes[p];if(!m)return!1;let g=n.anchor(m,h,k),a=n.scale*t;return Math.hypot(o-g[0],e-g[1])<Math.max(a,23)},s=n.table,E=(p,h=12)=>{let k=n.nodes[p];if(!k)return!1;let t=k.xy;return o>Math.min(t[0][0],t[2][0])-h&&o<Math.max(t[1][0],t[3][0])+h&&e>Math.min(t[0][1],t[1][1])-h&&e<Math.max(t[2][1],t[3][1])+h};return n.t<.5?E("ticket")||E("floor")?"lid":"":E("tab",21)?"thumb":E("train",11)?"train":E("rail",6)?"route":d("horizon",.171,.24,83)?"sun":d("aircraft",.5,.5,85)?"air":d("hall",.5,.077,51)?"sun":d("sphere",.5,.5,72)?"planet":E("bio",0)?"west":E("space",0)&&!d("aircraft",.5,.65,54)?"east":E("hall",0)?"center":E("floor",14)?"slider":E("horizon",14)?"lid":""}function we(n){let o=document.createElement("canvas"),e=o.getContext("2d");o.width=o.height=144;let d=e.createRadialGradient(72,72,0,72,72,72);for(let[s,E]of[[0,"#fffed3ff"],[.068,"#ffef96de"],[.126,"#ffce6d9b"],[.25,"#ffaa5248"],[.49,"#ff960e20"],[.76,"#ff74070b"],[1,"#ff6d1400"]])d.addColorStop(s,n?E.replace("ffef96","fffcd9"):E);return e.fillStyle=d,e.fillRect(0,0,144,144),o}function pe(n){let o=document.createElement("canvas");n.append(o),o.className="expo-halation",o.setAttribute("aria-hidden","true");let e=o.getContext("2d"),d=we(),s=we(!0);return function(p){let h=Math.min(.63,863/p.w,652/p.h),k=Math.floor(p.w*h),t=Math.floor(p.h*h),m=z(p.light)*z((p.t-.72)*4);if(m<.028){o.style.visibility="hidden";return}(o.width!==k||o.height!==t)&&(o.width=k,o.height=t),o.style.visibility="",e.globalCompositeOperation="source-over",e.clearRect(0,0,k,t),e.globalCompositeOperation="lighter";let g=(a,A,R,c,v=1,M=d,L=1)=>{let D=p.nodes[a];if(!D)return;let[O,b]=p.anchor(D,A,R),f=c*h*p.scale;e.globalAlpha=m*v,e.drawImage(M,O*h-f,b*h-f*L,f*2,f*2*L)};for(let a of["lampA","lampB"])for(let A of[74/282,1-74/282]){g(a,A,.176,81,.67);for(let R of[-1,0,1])g(a,A+R*21/282,(R?35:24)/159,21,.83,s);g(a,A,.956,67,.3,d,.21)}g("train",.908,.603,58,.96,s),g("train",.908,.603,119,.51,d,.1),g("sphere",.5,.5,57,.48),g("hall",.501,.071,139,.58),g("hall",.5,.44,178,.22);for(let a of[.247,.753])g("hall",a,.307,53,.57);g("hall",.503,.614,147,.23,d,.25),g("space",.752,.093,63,.59)}}var Ue=`#version 300 es
precision highp float;
layout(location=0) in vec3 object;
layout(location=1) in vec4 coord;
layout(location=2) in vec2 tex;
uniform float shadow;
uniform float pulse;
out vec2 uv;
out vec3 under;
out vec3 p;
void main(){
  p=object;
  uv=tex;
  // The lamp looks slightly toward the wall. The z component is depth.
  vec2 paper=vec2(p.x+.58*p.y,p.z-.47*p.y);
  under=vec3((paper+vec2(50.,344.))/vec2(1550.,1072.),.92-p.y/814.);
  gl_Position=shadow>0.5?vec4(under*2.-1.,1.):coord;
}`,Fe=`#version 300 es
precision highp float;
uniform sampler2D coat;
uniform highp sampler2DShadow shade;
uniform sampler2D dusk;
uniform float pass;
uniform float layer;
uniform float tint;
uniform float night;
uniform float aperture;
uniform float trainX;
uniform vec2 angle;
uniform float detail;
uniform float softness;
uniform float stepS;
in vec3 under;
in vec2 uv;
in vec3 p;
out vec4 colour;
float randomSeed(vec2 a){return fract(52.982*fract(dot(a,vec2(.06711,.00583))));}
float castShadow(){
   // The folded back must not shadow the print on the outside.
   if(layer==10.||under.y<0.||under.x>1.||under.x<0.)return 1.;
   vec2 texel=vec2(stepS,stepS);
   float z=under.z-.00385;
   float delta=texture(shade,vec3(under.xy,z));
   if(detail<.5)return delta;
   float edge=randomSeed(gl_FragCoord.xy)*6.283185;
   vec2 a=vec2(cos(edge),sin(edge));
   float accum=delta*.7;
   float amount=.7;
   float r=clamp(.82+under.z*2.1,.92,2.85)*softness*(1.+(layer==4.?1.21:0.));
   mat2 rot=mat2(-.737,.676,-.676,-.737);
   for(int i=0;i<9;i++){
     float j=sqrt((float(i)+.5)*.82);
     vec2 ds=a*j*r*texel;
     accum+=texture(shade,vec3(under.xy+ds,z-1.35*length(ds)));
     amount+=1.;
     a=rot*a;
   }
   return accum/amount;
}
void main(){
 vec4 ink=texture(coat,uv);
 if(ink.a<.38)discard;
 if(pass>.5){colour=vec4(1.);return;}
 vec3 c=ink.rgb;
 float sky=step(3.5,layer)*(1.-step(4.5,layer));
 if(sky>.5)c=mix(c,texture(dusk,uv).rgb,night);
 float sun=castShadow();
 vec3 toBulb=vec3(267.,951.,930.)-p;
 vec3 n=vec3(0.,-angle.x,angle.y);
 if(layer==10.)n=-n;
 else if(layer<3.5||abs(layer-8.)<.5)n=vec3(0.,1.,0.);
 float edgeLight=max(dot(normalize(toBulb),n),0.);
 vec3 base=mix(vec3(.94,.965,1.),vec3(.96,1.,1.),uv.y);
 float crease=1.;
 if(layer>3.5&&layer<9.5)crease=1.-.39*exp(-p.y*.024)-.23*exp(-p.y*.114);
 if(layer==1.)crease=.92-.42*exp(-p.z*.018)-.14*exp(-abs(p.z-272.)*.036);
 if(layer==10.)crease=1.-.18*exp(-uv.y*69.);
 float spot=clamp(1.05-.00042*length(p-vec3(290.,280.,220.)),.56,1.);
 // The folds have occlusion even for a diffuse source.
 float room=layer==10.?1.:.46+.54*smoothstep(.17,.92,aperture);
 float fill=layer==10.?.651:.616;
 float diffuse=.266+.19*edgeLight;
 vec3 sunny=c*(base*fill+sun*diffuse*vec3(1.09,1.03,.965)*spot)*crease*room;
 sunny+=.013*sun*spot*vec3(1.,.82,.55);
 float limit=layer==11.||abs(layer-6.)<.5||abs(layer-7.)<.5?1.:.16;
 // Amber and cadmium ink pick up the festoon lights.
 float enamel=smoothstep(.32,.66,c.r-c.b)*smoothstep(.34,.57,c.g)*smoothstep(.55,.85,c.r);
 float bright=smoothstep(.72,.99,c.r)*smoothstep(.7,.98,c.g);
 float lift=exp(-pow(abs((p.y-142.)/207.),2.));
 float source=lift*(.23+.69*pow(max(0.,cos((p.x-543.)*.017)),2.));
 
 float horizon=mix(.67,1.14,sky);
 vec3 dark=c*vec3(.34,.53,.75)*horizon*base*(.46+.54*crease)*room;
 dark+=c*vec3(.8,.52,.17)*source*.64;
 dark+=vec3(1.02,.61,.16)*(enamel*.92+bright*.22)*limit;
 if(layer==4.)dark=c*vec3(1.05,1.025,1.09)*room*crease;
 if(layer==1.||layer==8.)dark+=c*vec3(.62,.43,.26)*smoothstep(388.,587.,p.z);
 if(layer==7.)dark+=vec3(1.,.59,.1)*smoothstep(.76,.91,c.r)*.3;
 if(layer==9.)dark+=vec3(1.,.63,.23)*(.9*bright+.26);
 // Свет в вагоне и полоса на ограждении следуют за поездом.
 if(layer==11.){
   float windows=step(.079,uv.x)*step(uv.x,.723)*smoothstep(.32,.365,uv.y)*smoothstep(-.57,-.53,-uv.y);
   float glass=smoothstep(.012,.15,c.b-c.r);
   dark=mix(dark,vec3(1.,.55,.09)+c*.47,glass*windows);
   dark+=c*vec3(.5,.21,.11);
   dark+=vec3(1.,.76,.28)*(1.-smoothstep(.01,.03,length((uv-vec2(.91,.61))*vec2(1.,.25))));
 }else if(layer!=10.&&layer!=4.){
   vec3 sep=p-vec3(trainX+101.,133.,320.);
   sep*=vec3(.75,1.,1.);
   float spotLight=1./(1.+dot(sep,sep)*.000317);
   dark+=vec3(.6,.37,.17)*spotLight*(.2+c);
 }
 if(layer==5.)dark+=c*vec3(.32,.24,.2)*smoothstep(316.,396.,p.y);
 if(layer==10.)dark=sunny;
 vec3 rgb=mix(sunny,dark,night)*tint;
 if(layer==2.)rgb*=.75;
 if(layer==10.){
   float gloss=dot(normalize(toBulb),n);
   rgb+=.053*vec3(1.,.82,.54)*exp(-pow(abs(gloss-.84)*15.,2.));
 }
 colour=vec4(rgb,1.);
}`;function De(n){let o=n.createProgram();for(let[d,s]of[[n.VERTEX_SHADER,Ue],[n.FRAGMENT_SHADER,Fe]]){let E=n.createShader(d);if(n.shaderSource(E,s),n.compileShader(E),!n.getShaderParameter(E,n.COMPILE_STATUS))throw Error(n.getShaderInfoLog(E));n.attachShader(o,E),n.deleteShader(E)}if(n.linkProgram(o),!n.getProgramParameter(o,n.LINK_STATUS))throw Error(n.getProgramInfoLog(o));n.useProgram(o);let e=Object.fromEntries("coat shade dusk night pass angle aperture layer tint shadow detail softness stepS trainX".split(" ").map(d=>[d,n.getUniformLocation(o,d)]));return{prog:o,u:e}}function ke(n,o){let e=n.getContext("webgl2",{alpha:!0,antialias:!0,depth:!0,powerPreference:"low-power",preserveDrawingBuffer:!1});if(!e)return null;try{let D=function(b,f){if(M||e.isContextLost())return;let{t:i,light:_,w:U,h:X,centerY:C,scale:K,C:oe,S:q,planes:V}=b,x=0;for(let W of V)for(let H=0;H<4;H++){let N=W.corners[H],r=W.verts[H];t[x++]=N[0],t[x++]=N[1],t[x++]=N[2],t[x++]=r[0]*K*2/U,t[x++]=r[1]*K*2/X+(1-C*2/X)*r[3],t[x++]=-r[2]/1280,t[x++]=r[3],t[x++]=W.invert?1-H%2:H%2,t[x++]=H>1?1:0}e.bufferData(e.ARRAY_BUFFER,t.subarray(0,x),e.DYNAMIC_DRAW),e.uniform1f(s.night,_),e.uniform1f(s.aperture,i),e.uniform1f(s.trainX,(b.nodes.train?.corners[0][0]||0)+128),e.uniform2f(s.angle,oe,q),e.uniform1f(s.detail,!a||f?1:0);let te=W=>{e.uniform1f(s.pass,+W),e.uniform1f(s.shadow,+W),e.activeTexture(e.TEXTURE0);for(let[H,N]of V.entries())W&&(N.kind===1||N.kind===4||N.kind===2||N.kind===10)||(e.bindTexture(e.TEXTURE_2D,p[N.key]),e.uniform1f(s.layer,N.kind),e.uniform1f(s.tint,N.shade),e.drawArrays(e.TRIANGLE_STRIP,4*H,4))},J=[i,b.nodes.train?.corners[0][0],b.nodes.aircraft?.corners[0][0],b.nodes.sphere?.corners[0][0]].map(W=>(W??0).toFixed(3)).join(":");J!==L&&(L=J,e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,null),e.bindFramebuffer(e.FRAMEBUFFER,v),e.viewport(0,0,R,R),e.clear(e.DEPTH_BUFFER_BIT),i>.14&&te(!0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,c)),e.viewport(0,0,n.width,n.height),e.clear(e.COLOR_BUFFER_BIT|e.DEPTH_BUFFER_BIT),te(!1)},{prog:d,u:s}=De(e),E=e.createBuffer(),p={},h=[3,4,2],k=9,t=new Float32Array(244*k),m=e.getExtension("EXT_texture_filter_anisotropic"),g=e.getExtension("WEBGL_debug_renderer_info"),a=g&&/swiftshader|llvmpipe|warp|basic render/i.test(String(e.getParameter(g.UNMASKED_RENDERER_WEBGL)));e.bindBuffer(e.ARRAY_BUFFER,E);let A=0;for(let[b,f]of h.entries())e.enableVertexAttribArray(b),e.vertexAttribPointer(b,f,e.FLOAT,!1,4*k,4*A),A+=f;for(let[b,f]of Object.entries(o)){let i=p[b]=e.createTexture();e.bindTexture(e.TEXTURE_2D,i),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),m&&(!a||b==="esplanade")&&e.texParameterf(e.TEXTURE_2D,m.TEXTURE_MAX_ANISOTROPY_EXT,a?2:4),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,f),e.generateMipmap(e.TEXTURE_2D)}e.uniform1i(s.coat,0),e.uniform1i(s.shade,1),e.uniform1i(s.dusk,2),e.activeTexture(e.TEXTURE2),e.bindTexture(e.TEXTURE_2D,p.stars);let R=a?1024:1792;e.activeTexture(e.TEXTURE1);let c=e.createTexture();e.bindTexture(e.TEXTURE_2D,c),e.texImage2D(e.TEXTURE_2D,0,e.DEPTH_COMPONENT24,R,R,0,e.DEPTH_COMPONENT,e.UNSIGNED_INT,null);for(let[b,f]of[["TEXTURE_MIN_FILTER","LINEAR"],["TEXTURE_MAG_FILTER","LINEAR"],["TEXTURE_WRAP_S","CLAMP_TO_EDGE"],["TEXTURE_WRAP_T","CLAMP_TO_EDGE"],["TEXTURE_COMPARE_MODE","COMPARE_REF_TO_TEXTURE"],["TEXTURE_COMPARE_FUNC","LEQUAL"]])e.texParameteri(e.TEXTURE_2D,e[b],e[f]);let v=e.createFramebuffer();if(e.bindFramebuffer(e.FRAMEBUFFER,v),e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,c,0),e.drawBuffers([e.NONE]),e.readBuffer(e.NONE),e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE)throw Error("Свет: недоступно покрытие");e.enable(e.DEPTH_TEST),e.depthFunc(e.LEQUAL),e.clearDepth(1),e.clearColor(0,0,0,0),e.uniform1f(s.stepS,1/R),e.uniform1f(s.softness,a?.66:1);let M=!1,L="";return{run:D,close:()=>{M||(M=!0,e.deleteFramebuffer(v),e.deleteTexture(c),e.deleteBuffer(E),e.deleteProgram(d),Object.values(p).forEach(b=>e.deleteTexture(b)),e.getExtension("WEBGL_lose_context")?.loseContext())},cpu:a}}catch(d){return console.warn("Свет на макете:",d.message),e.getExtension("WEBGL_lose_context")?.loseContext(),null}}function Me(){let n={};return Promise.all(xe.map(o=>new Promise((e,d)=>{let s=n[o]=new Image;s.onload=()=>{s.decode&&(/Firefox|Version\//.test(navigator.userAgent)||typeof OffscreenCanvas>"u")?s.decode().then(e,e):e()},s.onerror=()=>d(new Error("Печатная форма: "+o)),s.src=de(o)}))).then(()=>n)}function _e(n){let o=[];return({planes:e,scale:d,w:s,centerY:E,forward:p,light:h,t:k})=>{let t=0;for(let m of e){if(p>=.025&&m.key==="ticket"||p<.025&&!["ticket","esplanade","trim"].includes(m.key))continue;let g=m.key==="sky"&&h>.5?"stars":m.key,a=o[t];a||(o[t]=a=document.createElement("img"),a.alt="",a.draggable=!1,n.append(a)),t++,a.dataset.plate!==g&&(a.dataset.plate=g,a.src=de(g)),a.hidden=!1;let[A,R,c]=m.verts,v=m.invert?R:A,M=([i,_,U,X])=>[i*d+s*X*.5,-_*d+E*X,0,X],L=M(v),D=M(m.invert?A:R).map((i,_)=>(i-L[_])/512),O=M(c).map((i,_)=>(i-M(A)[_])/512);a.style.transform="matrix3d("+[...D,...O,0,0,1,0,...L].join(",")+")";let b=z((.84+.15*m.shade)*(1-h*(m.kind===4?.08:.34))*(m.kind===1?.8:1)*(["ticket","trim"].includes(g)?1:.83+.17*k),.33,1),f=["hall","sputnik","bio","train","bridge","toggle"].includes(g)?" drop-shadow(5px 6px 7px #2b070665)":"";a.style.filter="brightness("+b.toFixed(2)+")"+f}for(let m=t;m<o.length;m++)o[m].hidden=!0}}function Re(n,o){let e=j(".pop-theatre",n),d=j("canvas",n),s=j(".paper-shade",n),E=pe(e),p=/AppleWebKit\/.*Version.*Safari/i.test(navigator.userAgent)&&/Windows/.test(navigator.userAgent),h=p?document.createElement("canvas"):d,k=()=>(d.hidden=!0,e.dataset.light="paper",_e(e)),t=ke(h,o),m=t?null:k(),g=!1,a="",A=p?d.getContext("2d"):null;t&&(e.dataset.light=t.cpu?"soft":"studio");function R(){g||(t=null,m=k())}h.addEventListener("webglcontextlost",R);function c(M,L=!1){E(M);let D=M.w,O=M.h,b=M.table.map(([_,U])=>_+"px "+U+"px");if(s.style.clipPath="polygon("+[b[0],b[1],b[3],b[2]].join()+")",!t){m(M);return}let f=Math.min(2,devicePixelRatio,(L?2770:t.cpu?1080:2350)/D,(L?1720:t.cpu?765:1430)/O),i=D+"x"+O+"@"+f;a!==i&&(h.width=Math.round(D*f),h.height=Math.round(O*f),A&&(d.width=h.width,d.height=h.height),a=i),t.run(M,L),A&&(A.clearRect(0,0,d.width,d.height),A.drawImage(h,0,0))}function v(){g=!0,h.removeEventListener("webglcontextlost",R),t?.close()}return{paint:c,close:v}}function Ae(n,o){let e=j(".pop-theatre",n),d=j("canvas",n),s=j(".paper-shade",n);if(typeof Worker>"u"||typeof OffscreenCanvas>"u"||!d.transferControlToOffscreen||/Firefox|Version\/.*Safari/i.test(navigator.userAgent))return Re(n,o);let p;try{p=new Worker(new URL("expo-thread.js",import.meta.url),{type:"module"});let i=d.transferControlToOffscreen();p.postMessage({canvas:i},[i])}catch{return p?.terminate(),Re(n,o)}let h=pe(e),k=_e(e),t=!1,m=!1,g=!1,a=!1,A=!1,R=!1,c,v,M=0;e.classList.add("warming"),e.dataset.light="warming";let L=()=>{a||(p.terminate(),m=!1,t=!1,clearTimeout(M),d.style.visibility="hidden",e.classList.remove("on-film"),e.dataset.light="paper",c&&k(c.m))},D=()=>{if(!v||g||!m||a)return;let{m:i,detail:_}=v;v=null;let{w:U,h:X,state:C}=i,K=Math.min(devicePixelRatio,2,(_?2770:R?1080:2600)/U,(_?1720:R?765:1480)/X);g=!0,p.postMessage({state:C,w:U,h:X,k:K,detail:_})},O=()=>{a||!m||(t=!0,e.dataset.light=R?"soft":"studio",e.classList.remove("warming"),e.classList.add("on-film"))};p.onerror=i=>{i.preventDefault(),L()},p.onmessage=({data:i})=>{if(!a){if(i.fail){L();return}i.ready&&(m=!0,R=i.cpu),i.frame&&(g=!1,!A&&c&&Math.abs(c.m.t-i.t)<.1&&(A=!0,M=setTimeout(O,44))),D()}};function b(i,_=!1){let U=i.table.map(([X,C])=>X+"px "+C+"px");s.style.clipPath="polygon("+[U[0],U[1],U[3],U[2]].join()+")",h(i),t||k(i),v=c={m:i,detail:_},D()}function f(){a=!0,clearTimeout(M),m?p.postMessage({finish:!0}):p.terminate(),p.onmessage=p.onerror=null}return{paint:b,close:f}}var ze='<svg class="ic" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><path d="M16 2v4m0 20v4M2 16h4m20 0h4M6 6l3 3m14 14l3 3M6 26l3-3M23 9l3-3"/><circle cx="16" cy="16" r="6.4"/></svg>',Le='<svg class="ic" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" aria-hidden="true"><path d="M25 20A12.1 12.1 0 0 1 13 4a12 12 0 1 0 12 16Z"/><path d="M17 11h10m-5-5v10" stroke-linecap="round"/></svg>',Xe='<svg class="ic" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M2 21V9h16c6 0 12 5 12 10q0 2-3 2ZM2 26h28M12 9V5h7m-1 4v7h11M7 13v3m5-3v3"/></svg>',he=()=>({p:0,rail:.13,turn:0,tilt:0,air:.18,orbit:0,light:0,zoom:1,bias:0,rise:0});function tt(n){let o=Ee("screen expo-room",`
 <div class="paper-city" tabindex="-1" autofocus>
  <div class="oak-edge"></div><div class="vellum"></div><div class="blue-hour"></div>
  <div class="expo-projector">
    <div class="paper-shade"></div>
  </div>
  <div class="pop-theatre" role="img" aria-label="Выставка робототехники 1955 года. Потяни за край билета вверх, чтобы развернуть."><canvas aria-hidden="true"></canvas></div>
  <img class="admit" src="./art/atomic/press-ticket.webp" draggable="false" alt="Выставка робототехники. СССР, 1955. Входной билет № 019.">
  <div class="print-tools">
   <button type="button" data-use>${le("book")}<span>Развернуть билет</span></button>
   <div class="with-town">
    <button type="button" data-commute aria-label="Пустить поезд" title="Пустить поезд">${Xe} <span>Поезд</span></button>
    <button type="button" data-lights aria-label="Зажечь огни" title="Зажечь огни">${Le}<span>Зажечь огни</span></button>
    <button type="button" data-crop aria-label="Приблизить">${le("full")}</button>
   </div>
  </div>
  <button type="button" class="round exit" data-close title="Закрыть" aria-label="Закрыть">${le("close")}</button>
 </div>`,"Билет на выставку",null),e=j(".paper-city",o),d=j(".admit",o),s=j(".pop-theatre",e),E=j("[data-use]",o),p=j("[data-lights]",o),h=j("[data-crop]",o),k=he(),t=he(),m,g=!1,a=0,A=0,R=0,c,v,M=0,L=he(),D=j(".blue-hour",o),O="";for(let r in L)L[r]=0;let b=()=>c?.dist>4,f=new Map,i=null,_=()=>{let[r,y]=[...f.values()];return{x:(r.x+y.x)/2,y:(r.y+y.y)/2,len:Math.max(8,Math.hypot(r.x-y.x,r.y-y.y))}},U=()=>t.p>.5,X=()=>{t.light=1-t.light,p.innerHTML=(t.light?ze:Le)+"<span>"+(t.light?"Рассвет":"Зажечь огни")+"</span>",p.title=t.light?"Рассвет":"Зажечь огни",p.setAttribute("aria-label",p.title),G("lamp",0,{rate:.81}),x()},C=r=>{t.p=+r,t.zoom=1,t.bias=0,t.rise=0,t.turn=t.tilt=0,!r&&t.light&&X(),e.classList.toggle("on-stage",r),s.setAttribute("aria-label",r?"Бумажный макет. Передвинь поезд или нажми на солнце.":"Билет на выставку робототехники, 1955 год"),E.innerHTML=le(r?"down":"book")+"<span>"+(r?"Сложить":"Развернуть билет")+"</span>",E.title=r?"Сложить":"Развернуть билет",e.classList.remove("zoomed"),h.setAttribute("aria-pressed","false"),h.setAttribute("aria-label","Приблизить"),h.title="Приблизить",G("fold",0,{rate:r?.82:.98,level:.87}),r&&G("paperPop",fe()?.38:.09,{level:.75}),x()},K=r=>{Math.abs(r-t.rail)<.02&&(r=r>.5?.02:.98),G("carriage",0,{pan:r*2-1,level:.89,rate:.88+Math.abs(k.rail-r)*.16}),t.rail=r,t.air=1-t.air,t.zoom>1.3&&(t.bias=z((r-.5)*470,-236,236)),x()},oe=()=>{t.orbit+=Math.PI*1.15,G("disc",0,{level:.78,rate:1.36}),x()},q=(r,y=0,S=0)=>{t.zoom=z(r,1,2.76);let F=t.zoom>1.01,B=1-1/t.zoom;t.bias=z(y,-623*B,623*B),t.rise=z(S,-454*B,435*B),e.classList.toggle("zoomed",F),h.setAttribute("aria-pressed",String(F)),h.title=F?"Отдалить":"Приблизить",h.setAttribute("aria-label",h.title),F||(t.turn=0,t.tilt=0)},V=(r,y=0)=>{q(r?innerWidth<innerHeight?1.73:1.42:1,y),G("lens",0,{rate:r?1.14:.87}),x()};E.onclick=()=>C(!U()),j("[data-commute]",o).onclick=()=>K(t.rail>.53?.047:.959),p.onclick=X,h.onclick=()=>V(t.zoom===1);function x(){!g&&m&&!A&&!document.hidden&&(A=requestAnimationFrame(te))}function te(r){if(A=0,g||!o.open||document.hidden)return;let y=z((r-R)/1e3,1/420,.048);R=r;let S=fe(),F=k.rail,B=!1;for(let u of Object.keys(t)){let P=t[u]-k[u],I=b()&&(i&&["bias","zoom","rise"].includes(u)||c.what==="front"&&u==="p"||c.what==="rail"&&u==="rail"),Y=u==="bias"||u==="rise"?.11:56e-5;if(I||!S||Math.abs(P)<=Y&&Math.abs(L[u])<=Y*45){k[u]=t[u],L[u]=0;continue}let ee={p:9.9,rail:5.7,turn:14,tilt:14,bias:16,rise:17,air:2.38,orbit:6.81,light:6.7,zoom:11}[u],ne=u==="p"?.83:u==="orbit"?.63:u==="rail"?.87:.91,Q=L[u],ce=Math.ceil(y/.011),re=y/ce;for(let ae=0;ae<ce;ae++)Q+=re*(P*ee*ee-2*Q*ne*ee),P-=Q*re;k[u]=t[u]-P,L[u]=Q,B=!0}Math.floor(F*8)!==Math.floor(k.rail*8)&&U()&&S&&r-a>74&&(G("notch",0,{pan:k.rail*1.8-.9,rate:.84,level:.56}),a=r),M>0&&M--,(B||b())&&(M=3);let l=e.clientWidth,T=e.clientHeight;if(l<5||T<5)return;v=ye(k,l,T),m.paint(v,!B&&!M);let w=z(k.light).toFixed(3);w!==O&&(D.style.opacity=w,O=w),d&&!d.hidden&&(d.hidden=!0,e.classList.add("built")),(B||M>0)&&x()}function J(r,y){return v?Te(v,r,y):"lid"}function W(r){if(!U()){C(!0);return}r==="sun"?X():r==="planet"?oe():r==="air"?(t.air=1-t.air,G("grass",0,{rate:.71,level:.92}),x()):["train","thumb","route","slider"].includes(r)?K(t.rail>.5?.02:.99):["east","west","center"].includes(r)?K({east:.989,west:.01,center:.5}[r]):r==="lid"?C(!1):t.zoom>1.01&&V(!1)}s.onpointerdown=r=>{if(r.button!==0||f.size>=2)return;let y=r.clientX,S=r.clientY,F=J(y,S);if(s.setPointerCapture(r.pointerId),f.set(r.pointerId,{x:y,y:S}),c){U()&&v&&f.size===2&&(i={..._(),...k,scale:v.scale},c.what="pinch",c.dist=20);return}let B=!U()||F==="lid"?"front":["thumb","route","train","slider"].includes(F)?"rail":F==="planet"?"spin":"rotate";c={id:r.pointerId,target:F,what:B,x:y,y:S,dist:0,start:{...k}}},s.onpointermove=r=>{let y=r.clientX,S=r.clientY;if(f.has(r.pointerId)&&(f.set(r.pointerId,{x:y,y:S}),i)){let w=_(),u=z(w.len/i.len*i.zoom,1,2.76),P=(i.x-innerWidth/2)/i.scale,I=(innerHeight*.484-i.y)/i.scale;q(u,i.bias+P-(w.x-innerWidth/2)/i.scale*i.zoom/u,i.rise+I-(innerHeight*.484-w.y)/i.scale*i.zoom/u),x();return}if(!c){let w=J(y,S);s.style.cursor=["thumb","train","planet"].includes(w)?"grab":w?"pointer":"default",r.pointerType==="mouse"&&fe()&&t.zoom<1.1&&(t.turn=z(y/innerWidth-.5,-.5,.5)*.72,t.tilt=z(.5-S/innerHeight,-.5,.5)*.62,x());return}if(r.pointerId!==c.id||!v)return;let F=y-c.x,B=S-c.y,l=c.start,T=Math.max(135,v.scale*660);if(c.dist=Math.max(c.dist,Math.hypot(F,B)),!!b()){if(s.style.cursor="grabbing",c.what==="front")t.p=z(l.p-B/(T*.58));else if(c.what==="spin")t.orbit=l.orbit+(F-B)*Se/T*2.61;else if(c.what==="rail"){let w=c.target==="train"?770:580;t.rail=z(l.rail+F/(v.scale*w),0,1),t.air=1-t.rail}else t.zoom>1.01?q(t.zoom,l.bias-F/v.scale,l.rise+B/v.scale):(t.turn=z(l.turn-F*1.42/T,-1.06,1.06),t.tilt=z(l.tilt+B*2.3/T,-.92,1.17));x()}};function H(r){if(!f.delete(r.pointerId))return;if(i){let S=t.zoom<1.06?1:t.zoom;q(S,t.bias,t.rise),G("lens",0,{rate:S>i.zoom?1.26:.85,level:.59});let[F]=f.entries();i=null,c=F?{id:F[0],target:"",what:"rotate",...F[1],dist:10,start:{...t}}:null,x();return}if(c?.id!==r.pointerId)return;let y=c;if(c=null,s.style.cursor="",y.dist<=4){r.type==="pointerup"&&W(y.target);return}y.what==="front"?C(t.p>.5):y.what==="rail"?(t.rail=z(t.rail,.01,.99),G("snap",0,{level:.67,pan:t.rail*1.8-.9})):y.what==="spin"&&(t.orbit+=Math.sign(t.orbit-y.start.orbit)*.81,G("disc",0,{level:.57})),x()}s.onpointerup=s.onlostpointercapture=s.onpointercancel=H,s.onpointerleave=()=>{!c&&t.zoom===1&&(t.turn=t.tilt=0,x())},s.onwheel=r=>{if(r.ctrlKey&&U()&&v){r.preventDefault();let y=z(t.zoom*Math.exp(-r.deltaY*.009),1,2.76),S=(1-t.zoom/y)/v.scale;q(y,t.bias+(r.clientX-innerWidth/2)*S,t.rise+(innerHeight*.484-r.clientY)*S),x();return}if(!(r.ctrlKey||Math.abs(r.deltaY)<10))if(r.preventDefault(),!U())C(r.deltaY<0);else{if(t.zoom===1&&r.deltaY>0)return;r.deltaY<0!=t.zoom>1.1&&V(r.deltaY<0,z((r.clientX/innerWidth-.5)*456,-228,228))}},o.keyNav=r=>{r.key==="ArrowUp"||r.key==="ArrowDown"?(r.preventDefault(),C(r.key==="ArrowUp")):["ArrowLeft","ArrowRight"].includes(r.key)&&U()?(r.preventDefault(),K(z(t.rail+(r.key==="ArrowRight"?.24:-.24)))):r.code==="KeyL"&&U()?X():r.code==="KeyZ"&&U()&&V(t.zoom===1)};let N=new ResizeObserver(x);return N.observe(e),document.addEventListener("visibilitychange",x),o.addEventListener("close",()=>{g=!0,m?.close(),N.disconnect(),document.removeEventListener("visibilitychange",x),cancelAnimationFrame(A)},{once:!0}),G("fold",0,{rate:1.26,level:.58}),Me().then(r=>{g||!o.open||(m=Ae(e,r),x())}).catch(r=>{console.warn(r),be("Не удалось открыть панораму",!0)}),o}var Se=Math.PI*2;export{tt as expo};
