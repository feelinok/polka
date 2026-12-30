var z=`#version 300 es
precision highp float;
layout (location=0) in vec3 point;
layout (location=1) in vec2 coord;
layout (location=2) in vec3 norm;
layout (location=3) in float face;
uniform mat3 pose;
uniform float size;
out vec2 uv;
out vec3 p;
out vec3 n;
flat out int who;
void main(){
  who=int(face);
  uv=coord;
  p=pose*point;
  n=pose*norm;
  float d=6.7-p.z;
  gl_Position=vec4(p.x*size,p.y*size,-.718*p.z,d/6.7);
}`,S=`#version 300 es
precision highp float;
in vec2 uv;
in vec3 p;
in vec3 n;
flat in int who;
uniform mat3 pose;
uniform sampler2D recto,verso,powder;
uniform float heat,drift;
out vec4 color;
float sat(float k){return clamp(k,0.,1.);}
float raised(vec2 t){
  return who==0 ? texture(recto,t).r : texture(verso,t).r;
}
float layer(vec2 t,float lod){
  return who==0 ? textureLod(recto,t,lod).r : textureLod(verso,t,lod).r;
}
float dotp(vec3 a,vec3 b){return max(dot(a,b),0.);}
float gauss(float x){return exp(-x*x);}
void main(){
  vec3 view=normalize(vec3(0.,0.,6.7)-p);
  vec3 N=normalize(n);
  vec3 tool=texture(powder,uv).rgb;
  float stain=tool.r, grit=tool.g, scar=tool.b;
  float h=.5,ao=.83,r=1.;
  if(who!=2){
    vec2 a=vec2(.000853,0.);
    r=length(uv*2.-1.);
    h=raised(uv);
    vec2 slope=vec2(raised(uv-a)-raised(uv+a),raised(uv-a.yx)-raised(uv+a.yx));
    float mid=layer(uv,3.7);
    float low=layer(uv,5.4);
    slope+=.27*vec2(layer(uv-3.8*a,1.7)-layer(uv+3.8*a,1.7),layer(uv-3.8*a.yx,1.7)-layer(uv+3.8*a.yx,1.7));
    slope.x*=who==1?-1.:1.;
    slope.y*=-1.;
    vec3 nor=pose*normalize(vec3(slope*5.8,who==0?1.:-1.));
    N=normalize(nor+N*.06);
    ao=sat(.765+2.85*(h-mid)+.90*(h-low)+.131*(grit-.5)-.15*scar);
  }else{
    float ridge=cos(uv.x*741.416+.24*sin(uv.y*3.));
    float edge=sin(uv.y*3.14159);
    vec2 edgeU=vec2(fract(uv.x*4.9),uv.y*.15);
    vec3 metal=texture(powder,edgeU).rgb;
    vec3 t=cross(pose[2],N);
    N=normalize(N+t*(ridge*.29+metal.g*.21-.08)+pose[2]*(cos(uv.y*3.14159)*.24-.29*metal.r));
    ao=clamp(.51+.22*ridge+.25*metal.g+.35*(1.-edge),.15,1.);
    h=.41+metal.g*.24;
    stain=metal.r;grit=metal.g;scar=metal.b;
  }
  float fres=pow(1.-sat(dot(view,N)),3.);
  float ridges=sat((h-.215)*1.84);
  float polish=sat(.25+.55*ao+.54*ridges-.66*stain-.24*scar+.13*grit);
  float patina=sat(.62*stain+.37-.73*ridges-.23*ao+.09*scar);
  float cut=(.38+.62*ao)*(.73+.37*grit-.26*scar);
  vec3 reflected=reflect(-view,N);
  vec3 left=normalize(vec3(-.49+.24*drift,.81,.81)-p*.24);
  vec3 right=normalize(vec3(.86,-.27,.51)-p*.19);
  vec3 cold=normalize(vec3(.34,.77,.55)-p*.32);
  vec3 up=vec3(.41,.59,.68);
  float broad=.22+.52*dotp(N,left)+.13*dotp(N,right)+.12*dotp(N,up)+.21*dotp(N,cold);
  vec3 mark=mix(vec3(.44,.199,.077),vec3(.925,.579,.252),polish*.71+.29*ridges);
  vec3 metal=mix(mark,vec3(.09,.181,.167),patina*.81);
  vec3 glossy=mix(metal,vec3(1.,.866,.704),.47+.29*fres);
  float specular=9.+34.*polish;
  float strip=gauss((reflected.x+.62-.21*reflected.y+.17*drift)*4.8)*smoothstep(-.55,.54,reflected.y)*sat(reflected.z*1.35);
  float key=pow(dotp(reflected,left),specular*.56);
  float side=pow(dotp(reflected,right),specular);
  float white=pow(dotp(reflected,cold),specular*.72);
  float core=pow(dotp(reflected,normalize(vec3(.08,.01,.986)-p*.28)),20.);
  vec3 env=vec3(1.,.79,.51)*(.64*strip+.77*key)+vec3(1.,.55,.27)*.76*side+vec3(.69,.84,1.)*white*.899+vec3(.16,.158,.14)*core;
  vec3 upper=vec3(.86,.42,.15)*max(-p.x+p.y*.51,0.)*sat(.68*reflected.y-.34*reflected.x+.08)*.42;
  vec3 gloss=glossy*env*(.81+.42*polish);
  vec3 radiance=((broad*metal*.97+gloss+upper)*cut)*(.71+.69*pow(ao,1.5))*(.873+.26*sat(p.y+.5));
  radiance+=.087*fres*vec3(.78,.65,.5);
  if(who==2)radiance*=.89+(.21*grit);
  if(heat>0.001){
    float fire=heat*(1.-.93*smoothstep(.32,.76,r-.31*stain-.118*grit));
    vec3 red=vec3(1.,.156,.021);
    vec3 yellow=vec3(1.5,.71,.18);
    vec3 light=mix(red,yellow,sat(fire*fire*.83+.53*ao-.36*grit));
    radiance*=1.-fire*.61;
    radiance+=light*(fire*(1.68-1.1*ridges+.37*stain)+.09*heat);
  }
  vec3 f=mix(radiance,1.-exp(-radiance*1.65),.26);
  f=mix(f,.716+.28*(1.-exp(-max(f-.716,vec3(0.))*3.74)),step(.716,f));
  color=vec4(f,1.);
}`;function B(){let l=[],d=[],e=Math.PI*2,v=(c,i,u,r=0,t=.5,o=0)=>{let a=c*e/288,s=1+.007*Math.sin(5*a+.45)+.0037*Math.sin(12*a)+.0025*Math.cos(23*a),f=u*s*Math.cos(a),g=u*s*Math.sin(a),A=l.length/9;return r===2?l.push(f,g,i,c/288,t,Math.cos(a),Math.sin(a),o,r):l.push(f,g,i,.5+f*(r?-.5:.5)/s,.5-g*.5/s,f*o,g*o,r?-1:1,r),A};for(let c of[0,1]){let i=c?-1:1,u=v(0,.064*i,0,c),r=[];for(let t=0;t<288;t++)r.push(v(t,.064*i,.979,c));for(let t=0;t<288;t++)c===0?d.push(u,r[t],r[(t+1)%288]):d.push(u,r[(t+1)%288],r[t])}let h;for(let[c,i,u,r]of[[.064,.979,0,1.9],[.058,.991,.054,.91],[.047,1,.126,.22],[-.04,1,.826,-.21],[-.058,.99,.943,-.94],[-.064,.979,1,-1.85]]){let t=[];for(let o=0;o<=288;o++)t.push(v(o,c,i,2,u,r)),h&&o&&d.push(h[o-1],t[o-1],t[o],h[o-1],t[o],h[o]);h=t}return{v:new Float32Array(l),indices:new Uint16Array(d)}}var U=async l=>{let d=new Image;return d.src="./art/ragnarok/"+l+".webp",await d.decode(),d};function X(l,d,m){let e=l.getContext("webgl2",{alpha:!0,stencil:!1,antialias:!0,depth:!0,powerPreference:"low-power"});if(!e)return null;let v=!1,h=d,c=!1,i=e.createProgram(),u=(a,s)=>{let f=e.createShader(s);e.shaderSource(f,a),e.compileShader(f),e.attachShader(i,f),e.deleteShader(f)};u(z,e.VERTEX_SHADER),u(S,e.FRAGMENT_SHADER),e.linkProgram(i);let r=()=>{v||(v=!0,e.deleteProgram(i),e.getExtension("WEBGL_lose_context")?.loseContext())},t=()=>{r(),m(!1)};l.addEventListener("webglcontextlost",()=>{v||(v=!0,m(!1))});let o=[];return Promise.all([U("struck"),U("die6"),...Array.from({length:6},(a,s)=>U("die"+s))]).then(a=>{if(v)return;if(!e.getProgramParameter(i,e.LINK_STATUS))return console.warn(e.getProgramInfoLog(i)),t();e.useProgram(i);let s=n=>e.getUniformLocation(i,n),{v:f,indices:g}=B(),A=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,A),e.bufferData(e.ARRAY_BUFFER,f,e.STATIC_DRAW);let b=e.createBuffer();e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,b),e.bufferData(e.ELEMENT_ARRAY_BUFFER,g,e.STATIC_DRAW);for(let[n,p,_]of[[0,3,0],[1,2,3],[2,3,5],[3,1,8]])e.enableVertexAttribArray(n),e.vertexAttribPointer(n,p,e.FLOAT,!1,36,4*_);for(let n of a){let p=e.createTexture();o.push(p),e.bindTexture(e.TEXTURE_2D,p),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,n),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.generateMipmap(e.TEXTURE_2D)}for(let[n,p]of["powder","verso","recto"].entries())e.uniform1i(s(p),n),e.activeTexture(e.TEXTURE0+n),e.bindTexture(e.TEXTURE_2D,o[n]);e.enable(e.DEPTH_TEST),e.enable(e.CULL_FACE);let M=s("pose"),N=s("size"),P=s("heat"),D=s("drift");c=(n,p,_,L,F,I)=>{let y=Math.cos(n),E=Math.sin(n),T=Math.cos(p),x=Math.sin(p),w=Math.cos(_),R=Math.sin(_);e.viewport(0,0,l.width,l.height),e.clear(e.COLOR_BUFFER_BIT|e.DEPTH_BUFFER_BIT),e.uniformMatrix3fv(M,!1,new Float32Array([y*T,y*x,-E,E*R*T-w*x,E*R*x+w*T,y*R,E*w*T+R*x,E*w*x-R*T,y*w])),e.bindTexture(e.TEXTURE_2D,o[2+h]),e.uniform1f(N,L),e.uniform1f(P,F),e.uniform1f(D,I),e.drawElements(e.TRIANGLES,g.length,e.UNSIGNED_SHORT,0)},m(!0)}).catch(t),{stamp(a){h=a,m()},draw(...a){c&&!v&&c(...a)},finish:r}}export{X as emboss};
