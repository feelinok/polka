var P=`#version 300 es
precision highp float;
out vec2 st;
void main(){
 vec2 v=vec2((gl_VertexID<<1)&2,gl_VertexID&2);
 st=vec2(v.x,1.-v.y);gl_Position=vec4(v*2.-1.,0.,1.);
}`,D=`#version 300 es
precision highp float;
precision highp sampler2D;
in vec2 st;
out vec4 outColor;
uniform vec2 area,face,radius;
uniform vec4 spin;
uniform float gap,fr,t,vertical,drag,travel;
uniform sampler2D sideA,sideB,grit,uncut;
uniform float readAt;uniform int maskSheet;
float sat(float x){return clamp(x,0.,1.);}
float lens(float x){return exp2(-x*x*1.482);}
vec2 swap2(vec2 p){return mix(p,p.yx,vertical);}
float boxDistance(vec2 p,vec2 halfSize){
 vec2 r=abs(p)-halfSize;
 return min(max(r.x,r.y),0.)+length(max(r,0.));
}
float hash(vec2 p){
 vec3 h=fract(vec3(p.x,p.y,p.x)*vec3(.1031,.0973,.1099));
 h+=dot(h,h.yzx+31.311);
 return fract((h.x+h.y)*h.z);
}
float noise(vec2 p){
 vec2 i=floor(p);vec2 f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1)),f.x),f.y);
}
vec4 over(vec4 b,vec3 c,float a){return mix(b,vec4(c,1.),sat(a));}
void main(){
 vec2 px=area*(st-.5);
 vec2 q=swap2(px);
 vec2 f=swap2(face);
 float wing=abs(q.x)-gap;
 float side=sign(q.x);
 vec2 s=vec2(wing,q.y)/radius;
 float r=length(s);
 float aspect=radius.y/radius.x;
 vec2 nrm=s/max(.0001,r);
 float at=atan(nrm.y,nrm.x+.000042);
 // Мягкие участки уходят в сталь, внутри канала остаётся отражение второго кольца.
 float phase=t*(1.19+.72*drag)*side;
 vec3 a=vec3(.024,.644,1.),b=vec3(1.,.431,.035);
 vec3 flare=side<0.?a:b;
 vec3 dark=side<0.?vec3(.0,.156,.35):vec3(.60,.16,.01);
 vec3 far=side<0.?b:a;
 
 vec4 dst=vec4(0.);
 
 float grain=texture(grit,fract(st*vec2(2.19,2.41))).r-.5;
 float outerRim=0.;
 float line=0.;
 vec3 hot=vec3(0.);
 if(r<3.17){
    float depth=1.-min(r,1.);
    float sc=noise(s*2.+vec2(phase,-phase*.37));
    float fine=noise(s*vec2(9.8,19.)+vec2(-phase*3.,phase*.99));
    float fracture=noise(nrm*vec2(9.,31.)+vec2(phase*2.,-phase*.29));
    float current=.77+.23*sin(7.*at+phase*1.9)+.24*sc+.15*drag;
    float broken=(fine-.45)*.03+(fracture-.5)*.029+(sc-.5)*.04;
    float edge=(r-1.+broken);
    float falloff=lens((r-.76)*1.34)*current;
    vec2 arc=s*vec2(.9,1.);
    float corridor=min(.91,length(arc));
    float exitS=(r+.081*s.x+.14*s.y);
    float spiral=(at+3.14)*2.546+phase*.6+exitS*.37;
    float seam=(1.-smoothstep(.012,.069,abs(fract(spiral)-.5)));
    vec3 shade=vec3(.016,.046,.061)+.078*sc+vec3(.035*noise(s*9.));
    shade+=.32*pow(corridor,3.)*flare+.67*lens((exitS-.59)*17.)*far*current;
    shade+=.19*lens((exitS-.7)*17.)*far+.061*lens((exitS-.37)*16.)*flare;
    shade+=vec3(.29,.41,.48)*seam*(.35+.5*sc)*sat((exitS-.16)*3.);
    shade+=mix(flare,vec3(1.),.25)*max(0.,sin((at+exitS*.51)*4.+phase*2.))*.17;
    float sh=length((vec2(wing,q.y)-swap2(vec2(.24,.11))*radius)/radius);
    dst=over(dst,vec3(.037,.065,.089),lens(sh*.78)*.82);
    dst=over(dst,flare,falloff*(.4+.24*travel));
    dst=over(dst,dark,.51*lens(edge*3.3));
    dst=over(dst,shade+grain*.08,1.-smoothstep(-.02,.045,edge));
    
    float rim=lens(edge*10.5);
    float circle=1.-smoothstep(.013,.074,abs(edge));
    float glint=lens((r-.9+broken*.37)*27.);
    float stroke=1.-smoothstep(.005,.021,abs(r-1.111+.034*sin(at*8.+phase*3.)));
    float twirl=lens((edge+.116+.081*sin(3.*at+phase))*32.);

    float mote=pow(.5+.5*sin(116.*at+fracture+phase*17.),34.)*lens((edge-.19-fine*.26)*35.);
    outerRim=rim*.33+circle*.7+.41*glint+.38*twirl+.33*stroke*sc+.49*mote;
    hot=current*flare*(rim+.71*glint+.42*twirl+3.1*mote)+vec3(1.)*(.89*circle+.31*glint+.14*stroke);
    dst=over(dst,hot,outerRim);
 }
 // Физическое расстояние до раструба, а не до края прямоугольника.
 float rim=sqrt(max(0.,1.-s.y*s.y));
 float cut=wing-.47*rim*radius.x;
 float occl=1.-smoothstep(-.94,.88,cut);
 float across=max(0.,-wing);
 float magnetic=lens(across/(.182*gap))*travel;
 float displaced=spin.z*(.5+.5*drag);
 float angle=displaced*(.65+.35*smoothstep(0.,.13,abs(wing)/gap));
 vec2 sheet=q;
 sheet.y-=(spin.y+.92*spin.x*q.x/gap)*(.97-magnetic*.6);
 sheet.y*=1.+magnetic*.19;
 sheet.x+=side*magnetic*radius.x*.166*sin(t*.7+s.y*3.5);
 float swapPage=step(0.,sheet.x+(fr-.5)*2.*gap);
 float pos=2.*gap*(swapPage-fr);
 vec2 local=sheet-vec2(pos,0.);
 vec2 uv=vec2(local.x-angle*local.y,local.y+angle*local.x);
 uv.x+=spin.w*(uv.y/radius.y)*.55;
 float rise=(.36+.36*cos(clamp(uv.x/f.x,-.5,.5)*6.283))*travel;
 float lift=drag*.79+rise*.61;
 float stretch=1.+lift*.047;
 vec2 planeXY=swap2(uv)/stretch;
 vec2 sampleAt=planeXY/face+.5;
 vec2 shadow=planeXY-(vec2(.009,.018)+lift*vec2(.017,.061))*face.x;
 // Из двух теней выбираем ближнюю независимо от изображения: проекция смещена от листа.
 vec2 outer=shadow+swap2(vec2((swapPage<.5?-1.:1.)*gap*2.,0.))/stretch;
 float dist=min(boxDistance(shadow,face*.5),boxDistance(outer,face*.5));
 float shadowAlpha=.48*(.71-lift*.36)*(1.-smoothstep(-.033,.036+lift*.026,dist/face.x))+.218*lens(max(0.,dist/face.x)*11.);
 dst=over(dst,vec3(.039,.052,.055),shadowAlpha*occl);
 float clipInner=boxDistance(planeXY,face*.5);
 float cutoff=1.-smoothstep(-1.,.61,clipInner);
 // Производные аналитические: при проходе границы между листами нет полосы размытия.
 vec2 d=vec2(abs(dFdx(px.x)),abs(dFdy(px.y)))/face;
 vec2 q1=vec2(d.x,0.),q2=vec2(0.,d.y);
 vec2 where=clamp(sampleAt,vec2(.0001),vec2(.9999));
 vec4 card=swapPage<.5?textureGrad(sideA,where,q1,q2):textureGrad(sideB,where,q1,q2);
 if(readAt<1.&&int(swapPage)==maskSheet&&where.x>readAt)card=textureGrad(uncut,where,q1,q2);
 float band=exp(-max(0.,across)/(.116*gap))*(.39+.54*travel);
 float wear=.998-.098*sampleAt.y+.032*sampleAt.x+.038*lens((sampleAt.x-.1)*3.);
 float reflectance=.071*lens((sampleAt.x-.24+sampleAt.y*.36-spin.x*.011)*5.);
 vec3 ink=card.rgb*wear+reflectance;
 ink+= (flare*1.46-.52)*band + vec3(.095,.09,.086)*rise;
 ink+=grain*.009;
 float edgeShade=1.-smoothstep(-.31,2.3,clipInner);
 dst=over(dst,vec3(.19,.19,.16),sat(edgeShade-cutoff)*occl*card.a);
 dst=over(dst,ink,card.a*cutoff*occl);
 dst=over(dst,flare*1.26+.38,lens((cut+.74)/3.)*travel*cutoff*.73);
 float cheek=smoothstep(-.13,.07,wing/radius.x);
 dst=over(dst,hot,outerRim*cheek);
 if(wing<0.&&r<1.92){
    dst=over(dst,flare+.23*travel,travel*.18*lens((r-.73)*1.42)*cutoff);
 }
 float bound=1.-smoothstep(.963,1.,abs(q.y)*2./swap2(area).y);
 outColor=vec4(clamp(dst.rgb,0.,1.)/max(.001,dst.a),sat(dst.a)*bound);
}`;function I(f,m,R){let e=f.getContext("webgl2",{depth:!1,antialias:!1,stencil:!1,alpha:!0,premultipliedAlpha:!1,desynchronized:!1});if(!e)return null;let l=e.createProgram();for(let[a,i]of[[P,e.VERTEX_SHADER],[D,e.FRAGMENT_SHADER]]){let s=e.createShader(i);if(e.shaderSource(s,a),e.compileShader(s),!e.getShaderParameter(s,e.COMPILE_STATUS))throw Error(e.getShaderInfoLog(s));e.attachShader(l,s),e.deleteShader(s)}if(e.linkProgram(l),!e.getProgramParameter(l,e.LINK_STATUS))throw Error(e.getProgramInfoLog(l));e.useProgram(l);let r=Object.fromEntries("area face radius gap fr spin t vertical drag travel sideA sideB grit uncut readAt maskSheet".split(" ").map(a=>[a,e.getUniformLocation(l,a)])),u=a=>{let i=e.createTexture();if(e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,i),a)e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,a);else{let s=Uint8Array.from({length:262144},()=>Math.random()*256);e.texImage2D(e.TEXTURE_2D,0,e.R8,512,512,0,e.RED,e.UNSIGNED_BYTE,s)}return e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,a?e.LINEAR_MIPMAP_LINEAR:e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),a&&e.generateMipmap(e.TEXTURE_2D),i},g=u(),v=m.map(u);e.activeTexture(e.TEXTURE2),e.bindTexture(e.TEXTURE_2D,g),e.uniform1i(r.sideA,0),e.uniform1i(r.sideB,1),e.uniform1i(r.grit,2),e.uniform1i(r.uncut,3),e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,v[4]);let h=!1,b=()=>{h||R()};return f.addEventListener("webglcontextlost",b),{change(a,i){e.deleteTexture(v[a]),v[a]=u(i)},draw(a,i,s,n,c,y,S,T,x=1){let{w:t,h:w,W:o,H:p,r:A,R:_,xy:E,gap:d}=n;e.viewport(0,0,f.width,f.height),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,v[a]),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,v[i]),e.uniform2f(r.area,t,w),e.uniform2f(r.face,o,p),e.uniform2f(r.radius,A,_),e.uniform1f(r.gap,d),e.uniform1f(r.fr,s),e.uniform1f(r.vertical,E),e.uniform1i(r.maskSheet,a===3?0:i===3?1:-1),e.uniform1f(r.readAt,x),e.uniform1f(r.t,y),e.uniform1f(r.drag,S),e.uniform1f(r.travel,T),e.uniform4f(r.spin,c.x,c.y,c.a,c.z),e.drawArrays(e.TRIANGLES,0,3)},dispose(){h=!0,f.removeEventListener("webglcontextlost",b);for(let a of[g,...v])e.deleteTexture(a);e.deleteProgram(l),e.getExtension("WEBGL_lose_context")?.loseContext()}}}function U(f,m){let R=f.getContext("2d");return{change(e,l){m[e]=l},draw(e,l,r,u,g,v,h,b,a=1){let{w:i,h:s,W:n,H:c,r:y,R:S,xy:T,gap:x}=u,t=R;t.setTransform(f.width/i,0,0,f.height/s,0,0),t.clearRect(0,0,i,s),t.save(),t.translate(i/2,s/2),T&&t.transform(0,1,1,0,0,0);function w(o,p){let A=o*x,_=0,E=o>0?"#ff670d":"#1eaefa";if(t.save(),t.translate(A,_),t.scale(y,S),t.beginPath(),t.arc(0,0,.99,p?o>0?1.5*Math.PI:.5*Math.PI:0,p?o>0?2.5*Math.PI:1.5*Math.PI:Math.PI*2),t.shadowBlur=32,t.shadowColor=E,!p){let d=t.createRadialGradient(0,0,.02,.02,.04,1);d.addColorStop(0,"#1b3237"),d.addColorStop(.52,o>0?"#064080":"#863010"),d.addColorStop(.58,o>0?"#3989b4":"#ff9226"),d.addColorStop(.62,"#0d2026"),d.addColorStop(.93,E),d.addColorStop(1,"#fffcf8"),t.fillStyle=d,t.fill()}t.strokeStyle=E,t.lineWidth=.086,t.stroke(),t.lineWidth=.026,t.strokeStyle="#f9ffff",t.stroke(),t.restore()}for(let o of[-1,1])w(o,!1);t.save(),t.beginPath(),t.rect(-x,-s-i,x*2,(i+s)*2),t.clip(),t.globalAlpha=1;for(let o=0;o<2;o++){let p=m[o?l:e];t.save(),t.translate((o-r)*x*2,g.y),t.rotate(-g.a),t.scale(1+h*.024,1+h*.024),T&&t.transform(0,1,1,0,0,0),t.shadowBlur=16+22*h,t.shadowColor="#0e1a2581",t.shadowOffsetY=10+18*h,t.drawImage(p,-n/2,-c/2,n,c),a<1&&p===m[3]&&(t.shadowColor="transparent",t.beginPath(),t.rect(-n/2+a*n,-c/2,n*(1-a),c),t.clip(),t.drawImage(m[4],-n/2,-c/2,n,c)),t.restore()}t.restore();for(let o of[-1,1])w(o,!0);t.restore()},dispose(){}}}export{I as mountRelay,U as roller};
