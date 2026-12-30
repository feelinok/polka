var ve=t=>Math.max(0,Math.min(t,1)),pe="ticket sky stars air hall sphere bio sputnik valley bridge train toggle hill avenue flag cream trim esplanade".split(" "),de=t=>"./art/atomic/press-"+t+".webp",A=Math.cos,F=Math.sin;function me(t,c,e){let{p:d,rail:n,turn:E,tilt:U,air:N,orbit:z,light:_,zoom:j,bias:Y}=t,l=ve(d),I=l*1.63,v=F(I),x=A(I),h=614,w=[],X={},M=(r,o,s=0,i="",u=1,p=!1)=>{let y={key:r,id:i,kind:s,corners:o,shade:u,invert:p};return w.push(y),i&&(X[i]=y),y};function O(r,o,s,i,u,p=0,y=0,$="",ee=1){return M(r,[[o,p,s],[o+i,p,s],[o,p,s+u],[o+i,p,s+u]],y,$,ee)}function f(r,o,s,i,u=0){return O("cream",r-i*.5,o*x+u,i,s-u,o*v,3,"",.79)}function a(r,o,s,i,u,p=0,y=0,$="",ee=1,te=0,Te=!1){let re=o-i*.5,ce=re+i,oe=[[re,p+u],[ce,p+u],[re,p],[ce,p]];if(te!==0){let C=p+u/2,G=A(te),le=F(te);oe=oe.map(([fe,ue])=>[o+(fe-o)*G-(ue-C)*le,C+(fe-o)*le+(ue-C)*G])}return M(r,oe.map(([C,G])=>[C,v*G,x*G+s]),y,$,ee,Te)}let L=O("esplanade",0,0,1080,h,-.75,1,"floor");M("trim",[[0,-1,614],[1080,-1,614],[0,-12,614],[1080,-12,614]],2,"lip");for(let r of[0,1080])M("trim",[[r,-1,0],[r,-1,614],[r,-12,0],[r,-12,614]],2);if(l>.008){a("sky",540,0,1080,h,0,4,"horizon");let r=.4*n+N*.6;a("air",697+203*r,21,184,78,402+30*r,5,"aircraft"),a("valley",540,36,1048,205,0,5),f(359,242,83,49),f(710,217,83,40),a("hall",540,83,644,520,0,6,"hall"),f(206,178,126,76,35),f(916,140,126,74,35),a("bio",218,126,320,404,0,6,"bio"),a("sputnik",883,126,336,471,0,6,"space"),a("sphere",218,140,130,130,311,9,"sphere",1,z),a("hill",99,187,162,126),a("hill",968,195,184,119,0,0,"",.86,0,!0),a("flag",275,222,56,125,0,6),a("flag",807,222,56,125,0,6,"",.97,0,!0),a("bridge",540,313,1060,100,0,6,"rail"),O("cream",9,284+100*x,1062,29,100*v,3);for(let s of[161,540,915])f(s,80,312,35,188);let o=137+806*n;a("train",o,318,256,68,97,11,"train"),a("avenue",157,361,268,151,0,7,"lampA"),a("avenue",893,378,260,144,0,7,"lampB",.9,0,!0),a("flag",85,415,78,164,0,6),a("flag",978,401,81,163,0,6,"",1,0,!0),O("toggle",250+580*n-50,493,103,84,4,8,"tab")}let T=(r,o,s)=>[r,o*v+s*x+1.15,o*x-s*v],ae=M("ticket",[T(0,0,3),T(1080,0,3),T(0,h,3),T(1080,h,3)],10,"ticket");for(let r of[0,1080])M("trim",[T(r,0,3),T(r,h,3),T(r,0,0),T(r,h,0)],2);M("trim",[T(0,h,3),T(1080,h,3),T(0,h,0),T(1080,h,0)],2);let D=E*(.08+.33*l)+.049-.093*l,P=1.25-.871*l+(.059+.14*l)*U,H=2290-Math.min(1,c/e)*190,Z=540+Y,J=216*l+(t.rise||0),W=303-89*l,m=.062*(l-1),q=v*A(P)*A(D)-x*F(P),K=([r,o,s])=>{r-=Z,o-=J,s-=W;let i=r*A(D)-s*F(D),u=s*A(D)+r*F(D),p=o*A(P)-u*F(P),y=o*F(P)+u*A(P);return[i*A(m)+p*F(m),p*A(m)-i*F(m),y,1-y/H]},R=1120+132*l,b=(c>955?.698+.154*l:.94)*c,g=(e-(e<530?76:142))*.966,k=Math.min(b/R,Math.max(e*.44,g)/(635+178*l))*j,ne=e*.484-(e<530?11:0)-.026*e*(1-l),se=([r,o,s,i])=>[c*.5+r*k/i,ne-o*k/i];for(let r of w)r.verts=r.corners.map(K),r.xy=r.verts.map(se);let ie=(r,o,s)=>{let i=r.verts;return se(i[0].map((u,p)=>u+(i[1][p]-u)*o+(i[2][p]-u)*s))},he=r=>X[r]?ie(X[r],.5,.5):null;return{w:c,h:e,t:l,state:{...t},scale:k,centerY:ne,planes:w,nodes:X,anchor:ie,point:he,forward:q,C:x,S:v,light:_,table:L.xy,roll:m}}var ge=`#version 300 es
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
}`,_e=`#version 300 es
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
}`;function xe(t){let c=t.createProgram();for(let[d,n]of[[t.VERTEX_SHADER,ge],[t.FRAGMENT_SHADER,_e]]){let E=t.createShader(d);if(t.shaderSource(E,n),t.compileShader(E),!t.getShaderParameter(E,t.COMPILE_STATUS))throw Error(t.getShaderInfoLog(E));t.attachShader(c,E),t.deleteShader(E)}if(t.linkProgram(c),!t.getProgramParameter(c,t.LINK_STATUS))throw Error(t.getProgramInfoLog(c));t.useProgram(c);let e=Object.fromEntries("coat shade dusk night pass angle aperture layer tint shadow detail softness stepS trainX".split(" ").map(d=>[d,t.getUniformLocation(c,d)]));return{prog:c,u:e}}function Ee(t,c){let e=t.getContext("webgl2",{alpha:!0,antialias:!0,depth:!0,powerPreference:"low-power",preserveDrawingBuffer:!1});if(!e)return null;try{let M=function(f,a){if(w||e.isContextLost())return;let{t:L,light:T,w:ae,h:D,centerY:P,scale:H,C:Z,S:J,planes:W}=f,m=0;for(let R of W)for(let b=0;b<4;b++){let g=R.corners[b],k=R.verts[b];_[m++]=g[0],_[m++]=g[1],_[m++]=g[2],_[m++]=k[0]*H*2/ae,_[m++]=k[1]*H*2/D+(1-P*2/D)*k[3],_[m++]=-k[2]/1280,_[m++]=k[3],_[m++]=R.invert?1-b%2:b%2,_[m++]=b>1?1:0}e.bufferData(e.ARRAY_BUFFER,_.subarray(0,m),e.DYNAMIC_DRAW),e.uniform1f(n.night,T),e.uniform1f(n.aperture,L),e.uniform1f(n.trainX,(f.nodes.train?.corners[0][0]||0)+128),e.uniform2f(n.angle,Z,J),e.uniform1f(n.detail,!l||a?1:0);let q=R=>{e.uniform1f(n.pass,+R),e.uniform1f(n.shadow,+R),e.activeTexture(e.TEXTURE0);for(let[b,g]of W.entries())R&&(g.kind===1||g.kind===4||g.kind===2||g.kind===10)||(e.bindTexture(e.TEXTURE_2D,U[g.key]),e.uniform1f(n.layer,g.kind),e.uniform1f(n.tint,g.shade),e.drawArrays(e.TRIANGLE_STRIP,4*b,4))},K=[L,f.nodes.train?.corners[0][0],f.nodes.aircraft?.corners[0][0],f.nodes.sphere?.corners[0][0]].map(R=>(R??0).toFixed(3)).join(":");K!==X&&(X=K,e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,null),e.bindFramebuffer(e.FRAMEBUFFER,h),e.viewport(0,0,v,v),e.clear(e.DEPTH_BUFFER_BIT),L>.14&&q(!0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,x)),e.viewport(0,0,t.width,t.height),e.clear(e.COLOR_BUFFER_BIT|e.DEPTH_BUFFER_BIT),q(!1)},{prog:d,u:n}=xe(e),E=e.createBuffer(),U={},N=[3,4,2],z=9,_=new Float32Array(244*z),j=e.getExtension("EXT_texture_filter_anisotropic"),Y=e.getExtension("WEBGL_debug_renderer_info"),l=Y&&/swiftshader|llvmpipe|warp|basic render/i.test(String(e.getParameter(Y.UNMASKED_RENDERER_WEBGL)));e.bindBuffer(e.ARRAY_BUFFER,E);let I=0;for(let[f,a]of N.entries())e.enableVertexAttribArray(f),e.vertexAttribPointer(f,a,e.FLOAT,!1,4*z,4*I),I+=a;for(let[f,a]of Object.entries(c)){let L=U[f]=e.createTexture();e.bindTexture(e.TEXTURE_2D,L),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),j&&(!l||f==="esplanade")&&e.texParameterf(e.TEXTURE_2D,j.TEXTURE_MAX_ANISOTROPY_EXT,l?2:4),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,a),e.generateMipmap(e.TEXTURE_2D)}e.uniform1i(n.coat,0),e.uniform1i(n.shade,1),e.uniform1i(n.dusk,2),e.activeTexture(e.TEXTURE2),e.bindTexture(e.TEXTURE_2D,U.stars);let v=l?1024:1792;e.activeTexture(e.TEXTURE1);let x=e.createTexture();e.bindTexture(e.TEXTURE_2D,x),e.texImage2D(e.TEXTURE_2D,0,e.DEPTH_COMPONENT24,v,v,0,e.DEPTH_COMPONENT,e.UNSIGNED_INT,null);for(let[f,a]of[["TEXTURE_MIN_FILTER","LINEAR"],["TEXTURE_MAG_FILTER","LINEAR"],["TEXTURE_WRAP_S","CLAMP_TO_EDGE"],["TEXTURE_WRAP_T","CLAMP_TO_EDGE"],["TEXTURE_COMPARE_MODE","COMPARE_REF_TO_TEXTURE"],["TEXTURE_COMPARE_FUNC","LEQUAL"]])e.texParameteri(e.TEXTURE_2D,e[f],e[a]);let h=e.createFramebuffer();if(e.bindFramebuffer(e.FRAMEBUFFER,h),e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,x,0),e.drawBuffers([e.NONE]),e.readBuffer(e.NONE),e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE)throw Error("Свет: недоступно покрытие");e.enable(e.DEPTH_TEST),e.depthFunc(e.LEQUAL),e.clearDepth(1),e.clearColor(0,0,0,0),e.uniform1f(n.stepS,1/v),e.uniform1f(n.softness,l?.66:1);let w=!1,X="";return{run:M,close:()=>{w||(w=!0,e.deleteFramebuffer(h),e.deleteTexture(x),e.deleteBuffer(E),e.deleteProgram(d),Object.values(U).forEach(f=>e.deleteTexture(f)),e.getExtension("WEBGL_lose_context")?.loseContext())},cpu:l}}catch(d){return console.warn("Свет на макете:",d.message),e.getExtension("WEBGL_lose_context")?.loseContext(),null}}var B,S,Q=!1;function V(){Q||(Q=!0,postMessage({fail:!0}))}async function Re(t){S=t;let c=await Promise.all(pe.map(async e=>{let d=await fetch(de(e));if(!d.ok)throw Error(e);return[e,await createImageBitmap(await d.blob(),{premultiplyAlpha:"none"})]}));B=Ee(S,Object.fromEntries(c));for(let[,e]of c)e.close();if(!B){V();return}S.addEventListener("webglcontextlost",V),postMessage({ready:!0,cpu:B.cpu})}function be({w:t,h:c,k:e,state:d,detail:n}){if(!B||Q)return;let E=Math.round(t*e),U=Math.round(c*e);(S.width!==E||S.height!==U)&&(S.width=E,S.height=U);let N=me(d,t,c);B.run(N,n),postMessage({frame:!0,t:d.p})}onmessage=({data:t})=>{if(t.canvas)Re(t.canvas).catch(V);else if(t.finish)Q=!0,B?.close(),close();else try{be(t)}catch{V()}};
