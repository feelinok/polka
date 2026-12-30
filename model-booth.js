var bt=Object.defineProperty;var de=(q,l)=>()=>(q&&(l=q(q=0)),l);var Re=(q,l)=>{for(var E in l)bt(q,E,{get:l[E],enumerable:!0})};var u1={};Re(u1,{makeLens:()=>Tt});function Tt(q){let l=typeof document<"u"&&/Win/.test(navigator.platform)&&/AppleWebKit/.test(navigator.userAgent)&&!/Chrom(e|ium)|Edg\//.test(navigator.userAgent),E=l?document.createElement("canvas"):q,T=E.getContext("webgl2",{premultipliedAlpha:!1,depth:!1,alpha:!1,preserveDrawingBuffer:!0,antialias:!1,stencil:!1,powerPreference:"low-power"});if(!T)return null;function e($,H){let F=T.createShader($);if(T.shaderSource(F,H),T.compileShader(F),!T.getShaderParameter(F,T.COMPILE_STATUS))throw Error(T.getShaderInfoLog(F));T.attachShader(j,F),T.deleteShader(F)}let R=l?q.getContext("2d",{alpha:!1}):null,j=T.createProgram();if(e(T.VERTEX_SHADER,xt),e(T.FRAGMENT_SHADER,Et),T.linkProgram(j),!T.getProgramParameter(j,T.LINK_STATUS))throw Error(T.getProgramInfoLog(j));T.useProgram(j);function W($,H){let F=T.createTexture();return T.activeTexture(T.TEXTURE0+$),T.bindTexture(T.TEXTURE_2D,F),T.texParameteri(T.TEXTURE_2D,T.TEXTURE_WRAP_S,T.CLAMP_TO_EDGE),T.texParameteri(T.TEXTURE_2D,T.TEXTURE_WRAP_T,T.CLAMP_TO_EDGE),T.texParameteri(T.TEXTURE_2D,T.TEXTURE_MAG_FILTER,T.LINEAR),T.texParameteri(T.TEXTURE_2D,T.TEXTURE_MIN_FILTER,$?T.LINEAR:T.LINEAR_MIPMAP_LINEAR),T.uniform1i(T.getUniformLocation(j,H),$),F}let V=W(0,"city"),J=W(1,"swipe"),z={};for(let $ of"scale eye tile t focus stage wet motion mirror blur".split(" "))z[$]=T.getUniformLocation(j,$);let re=null;function d($,H,F,te,ee,K,U,A,P,Q,y,t,r,i,m=q.clientWidth,p=q.clientHeight){l&&(q.width!==E.width||q.height!==E.height)&&(E.width=q.width,E.height=q.height),re!==$&&(T.activeTexture(T.TEXTURE0),T.bindTexture(T.TEXTURE_2D,V),T.texImage2D(T.TEXTURE_2D,0,T.RGBA,T.RGBA,T.UNSIGNED_BYTE,$),T.generateMipmap(T.TEXTURE_2D)),(!re||F)&&(T.activeTexture(T.TEXTURE1),T.bindTexture(T.TEXTURE_2D,J),T.texImage2D(T.TEXTURE_2D,0,T.RGBA,T.RGBA,T.UNSIGNED_BYTE,H)),re=$,T.viewport(0,0,q.width,q.height);let g=Math.min(1090,Math.max(650,p));T.uniform2f(z.tile,m/g,p/g),T.uniform2f(z.scale,K,U),T.uniform2f(z.eye,te,ee),T.uniform1f(z.t,A),T.uniform1f(z.focus,P),T.uniform1f(z.stage,Q),T.uniform1f(z.wet,y),T.uniform1f(z.motion,t),T.uniform1f(z.mirror,r),T.uniform1f(z.blur,i),T.drawArrays(T.TRIANGLES,0,3),l&&R.drawImage(E,0,0)}return{paint:d,end(){T.deleteTexture(V),T.deleteTexture(J),T.deleteProgram(j),T.getExtension("WEBGL_lose_context")?.loseContext()}}}var xt,Et,v1=de(()=>{xt=`#version 300 es
out vec2 v;
void main(){
 vec2 p=vec2(gl_VertexID==2?2.:0.,gl_VertexID==1?2.:0.);
 v=vec2(p.x,1.-p.y);gl_Position=vec4(2.*p-1.,0.,1.);
}`,Et=`#version 300 es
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
}`});function xe(q){let l=new Float32Array(1048576),E=0,T=q,e=()=>(T^=T<<13,T^=T>>>17,T^=T<<5,(T>>>0)/4294967296),R=(y=1,t=0)=>y+(t-y)*e(),j=y=>y[Math.floor(y.length*e())];function W(y,t,r,i,m,p){if(E>l.length-12){let g=new Float32Array(l.length*2);g.set(l),l=g}l[E++]=y[0],l[E++]=y[1],l[E++]=y[2],l[E++]=t[0],l[E++]=t[1],l[E++]=t[2],l[E++]=r,l[E++]=i,l[E++]=m,l[E++]=p}function V(y,t,r){let i=t[0]-y[0],m=t[1]-y[1],p=t[2]-y[2],g=r[0]-y[0],n=r[1]-y[1],o=r[2]-y[2],a=m*o-p*n,v=p*g-i*o,s=i*n-m*g,h=Oe(a,v,s)||1;return[a/h,v/h,s/h]}let J=(y,t)=>Oe(y[0]-t[0],y[1]-t[1],y[2]-t[2]),z=(y,t,r,i,m,p=.5,g=0,n=0,o=!1)=>{g=g||J(y,t),n=n||J(y,i);let a=o?V(i,r,y):V(y,t,i);W(y,a,0,0,m,p),W(t,a,g,0,m,p),W(r,a,g,n,m,p),W(y,a,0,0,m,p),W(r,a,g,n,m,p),W(i,a,0,n,m,p)},re=(y,t,r,i,m=.5,p,g=!1)=>{let n=p||(g?V(t,y,r):V(y,t,r));W(y,n,0,0,i,m),W(t,n,1,0,i,m),W(r,n,.5,1,i,m)},d=(y,t,r,i=.5,m=!1)=>{for(let p=0;p<y.length;p++){let g=(p+1)%y.length;z(y[p],y[g],t[g],t[p],r,i,0,0,m)}};function $(y,t,r=.5,i=[0,1,0]){let m=y.reduce((p,g)=>[p[0]+g[0]/y.length,p[1]+g[1]/y.length,p[2]+g[2]/y.length],[0,0,0]);for(let p=0;p<y.length;p++)re(m,y[p],y[(p+1)%y.length],t,r,i)}function H(y,t,r,i,m,p=12,g=0){let n=[];for(let o=0;o<p;o++){let a=g+o*$e/p;n.push([y+Se(a)*i,t,r+Ie(a)*m])}return n}function F(y,t,r,i,m=ve.steel,p=10,g=.5,n=1,o=0){let a;for(let v=0;v<i.length;v++){let[s,h,u=m]=i[v],b=H(y,t+s,r,h,h*n,p,o);a&&d(a,b,u,g),a=b}i.at(-1)[1]>0&&$(a,m,g)}function te(y,t,r,i=ve.steel,m=5,p=.5,g=r){let n=t[0]-y[0],o=t[1]-y[1],a=t[2]-y[2],v=1/(Oe(n,o,a)||1);n*=v,o*=v,a*=v;let s=Oe(n,a),h=s?a/s:1,u=s?-n/s:0,b=[u*o,a*h-n*u,-h*o],x=[],I=[];for(let D=0;D<m;D++){let C=Ie(D*$e/m),O=Se(D*$e/m),Z=C*h+O*b[0],M=O*b[1],ie=C*u+O*b[2];x.push([y[0]+Z*r,y[1]+M*r,y[2]+ie*r]),I.push([t[0]+Z*g,t[1]+M*g,t[2]+ie*g])}d(x,I,i,p)}function ee(y,t,r,i,m,p,g=.5,n=0){let o=K(y,t,r,i,m,n);z(o[0],o[1],o[2],o[3],p,g,i,m)}function K(y,t,r,i,m,p=0){let g=i*.5*Ie(p),n=i*.5*Se(p),o=m*.5*Ie(p),a=m*.5*Se(p);return[[y-g-a,t,r-n+o],[y+g-a,t,r+n+o],[y+g+a,t,r+n-o],[y-g+a,t,r-n-o]]}function U(y,t,r,i,m,p,g=ve.steel,n=.5,o=g,a=0){if(m<=0)return;let v=K(y,t,r,i,p,a),s=K(y,t+m,r,i,p,a);d(v,s,g,n),z(s[0],s[1],s[2],s[3],o,n)}function A(y,t,r,i,m,p,g,n,o=ve.copper,a=.5,v=0){let s=K(y,t+m,r,g,n,v);d(K(y,t,r,i,p,v),s,o,a),g&&n&&z(s[0],s[1],s[2],s[3],o,a)}function P(y,t,r,i,m,p,g){let n=[];for(let o=0;o<4;o++){let a=y+(o===1||o===0?1:-1)*(i*.5-p),v=r+(o===0||o===3?1:-1)*(m*.5-p);for(let s=0;s<=g;s++){let h=(o+s/g)*d1*.5;n.push([a+Se(h)*p,t,v+Ie(h)*p])}}return n}function Q(){let y;for(let[t,r,i]of[[-.127,-.032,ve.dark],[-.101,0,ve.edge],[-.056,0,ve.side],[-.05,-.008,ve.gilt],[-.039,0,ve.edge],[-.013,0,ve.side],[0,-.019,ve.edge],[7e-4,-.048,ve.clasp]]){let m=P(0,t,0,8.56+r*2,5.4+r*2,.25+r,10);y?d(y,m,i):$(m,ve.side,.5,[0,-1,0]),y=m}return $(y,ve.upper),E/10}return{M:ve,norm:V,tri:re,face:z,cap:$,lathe:F,rod:te,plane:ee,box:U,ring:H,join:d,frustum:A,soften:P,random:e,range:R,one:j,pass:Q,result:()=>l.slice(0,E)}}var kt,ve,d1,$e,Ie,Se,Oe,Wt,Yt,$t,je=de(()=>{kt={upper:0,edge:1,side:2,clasp:3,dark:4,gilt:5,stone:6,concrete:7,steel:8,spire:9,lit:10,red:11,tarmac:12,granite:13,beam:14,headlights:15,groove:16,copper:17,clock:18,pine:19,porch:20,torch:21,water:22,lamp:23,obscura:24,blue:25,brick:26},ve=kt,d1=Math.PI,$e=d1*2,{cos:Ie,sin:Se,hypot:Oe,min:Wt,max:Yt,abs:$t}=Math});function y1({sign:q,twig:l,shrub:E,r:T,pick:e,roll:R,box:j,lathe:W,rod:V,tri:J,frustum:z,wire:re,chain:d,girder:$,crane:H,mountain:F,block:te,tower:ee,pine:K,aerial:U,lamps:A,M:P}){F(440,13,57),F(383,6,40);for(let t=0;t<55;t++){let r=T(-430,700),i=T(-234,-346),m=T(6,43);j(r,-3,i,T(14,32),m,T(9,24),P.glass,T(),P.snow)}function Q(t,r,i){let m=i/99,p=(n,o,a,v,s,h=P.window,u=.4)=>j(t+m*a,n*m,r,o*m,v*m,s*m,h,u,P.snow);for(let n of[-1,1])p(0,21,n*25,22,18),p(16,18,n*28,10,16),p(23,14,n*28,9,13),p(30,12,n*28,3,14,P.marble),p(32,7,n*28,6,8),p(36,4,n*28,6,5,P.marble),p(40,1.3,n*28,8,1.3,P.iron);for(let[n,o,a]of[[0,42,29],[26,33,8],[31,22,31],[59,18.6,6],[65,14.7,6],[70,10,6],[76,7,6],[82,4.7,5]]){p(n,o,0,a,o*.512+3),p(n+a-.4,o+1,0,1.24,o*.512+4,P.marble);for(let v of[-1,1])p(n,2.4,v*o*.47,a+2,o*.512+4,P.stone)}W(t,83*m,r,[[0,3.8*m],[4*m,2.4*m],[5*m,1.3*m],[21*m,.17*m]],P.gilt,7);let g=104*m;for(let n=0;n<5;n++){let o=n*h1/5,a=2.1*m;J([t+Le(o)*a,g+Fe(o)*a,r],[t+Fe(o)*a*.63,g-Le(o)*a*.63,r],[t-Fe(o)*a*.63,g+Le(o)*a*.63,r],P.red)}}Q(55,-178,89),Q(331,-308,99),j(87,3.3,-82,654,3.6,13,P.stone);for(let t=-5;t<13;t++){let r=t*31;z(r,-2,-82,7,6,16,5.7,13,P.stone),j(r,7,-82,30.9,.45,13.3,P.snow),A(r,7,-76,4.8);for(let i=0;i<13;i++)j(r+i*2.39,7.44,-75.5,.15,1.12,.15,P.iron)}j(87,8.52,-75.5,651,.14,.18,P.iron);for(let t of[-1,1]){let r=193+t*17,i=-152-t*5.7;W(r,0,i,[[0,15],[9,14],[19,10.6],[25,9.55],[30,9.2],[36,9.18],[42,9.43],[46,10.13],[46.8,10.3,P.snow],[46.9,9.7,P.snow],[37,8.4,P.dark]],P.rib,24),W(r+29,0,i-57,[[0,3.4],[44,2.5],[49,2.45,P.red],[54,2.4],[59,2.26,P.red],[64,2.2],[69,2,P.red],[70,2.22,P.snow]],P.stone,12)}for(let t=0;t<9;t++)te(T(112,338),0,T(-181,-119),T(8,28),T(9,20),15,P.tin,P.snow,0);H(-98,0,-99,36,-1),H(280,0,-126,52,-1);for(let t=0;t<2;t++){let r=296+t*14,i=-115-t*16;te(r,0,i,21,30+17*t,16,P.dormer,P.snow,-.15);for(let m=0;m<11;m++)j(r+T(-11,11),30+17*t,i+T(-5,5),.17,T(1,4.4),.15,P.iron)}for(let t=-2;t<7;t++){let r=92+t*82,i=-62;$(r,0,i,23,2.33,.68,4,8);for(let m=0;m<3;m++){let p=15.4+m*3.1;j(r,p,i,1.07,.42,9,P.iron);for(let g of[-1,1])re([r,p,i+4.4*g],[r+82,p,i+4.4*g],4.6,.096,P.iron,13)}}j(120,-4,-18,590,9,28,P.tin),j(120,4.83,-18,588,1,29,P.snow);for(let t=0;t<48;t++){let r=T(-91,426),i=5,m=T(-24,-34);r>10&&r<69||r>160&&r<179||(z(r,4,m,15,T(.4,2.8),6,9,4,P.snow),K(r,i,m,T(3.13,15),R(.61)))}for(let t=-1;t<8;t++){let r=t*47+11,i=-19;j(r,4,i,.48,18,.49,P.iron),j(r,6.8,i,.85,1.12,.68,P.red),j(r,7.81,i,.85,.67,.68,P.marble);for(let m of[-1,1])V([r,17,i],[r+m*1.15,19,i],.05,P.iron,4),j(r+m*1.04,18.9,i,.15,.64,.18,P.dark),j(r+m*1.04,19.5,i,.33,.15,.26,P.stone);j(r,19,i,2.39,.26,2.42,P.dark),re([r,19,i],[r+47,19,i],2.08,.063,P.iron),re([r,22,i],[r+47,22,i],2.68,.057,P.iron);for(let m of[-1,1])j(r+m*.92,19.2,i,.24,.34,.39,P.snow)}let y=127;j(y,0,-41,24,5.23,18,P.wharf),j(y,5.16,-41,24,.24,18,P.snow),j(y,5.24,-42,14,9.42,10,P.brick,.18,P.snow),j(y,5.48,-36.3,16,.47,7,P.tin),j(y,5.92,-36.2,16,.09,7,P.snow);for(let t of[-1,1]){let r=y+4.41*t,i=-36.74;j(r,7.53,i,2.77,3.8,.73,P.dark),j(r,7.71,i+.3,2.4,3.5,.58,P.amber),j(r,7.66,i+.64,.163,3.66,.25,P.iron),j(r,9.71,i+.64,2.51,.19,.25,P.iron),j(r,7.42,i+.48,3.37,.37,.9,P.snow),j(y+t*6.72,6.17,i,.42,8.35,.86,P.stone);for(let m=0;m<6;m++)j(y+t*6.72,7.2+m*1.12,i,.95,.23,1.05,P.iron);j(y+t*6.9,6.23,i+2.85,.19,5.86,.19,P.iron)}j(y,5.78,-36.54,2.7,4.5,.94,P.iron),j(y,6,-36,2.29,4.3,.24,P.tin),j(y,11.8,-35.56,16.3,.28,4.38,P.tin),j(y,12.07,-35.56,16.87,.32,4.5,P.snow),q(1,y,12.66,-36.74,7.4,1.93),j(y-3,14.4,-39,.85,3.98,.83,P.iron),j(y-3,18.3,-39,1.39,.51,1.2,P.red),U(y+3.1,14.57,-39,5.38);for(let t=0;t<90;t++){let r=T(-60,359),i=T(-18,-31);E(r,5.54,i,T(.36,1.34),R(.23)?P.snow:P.shrubs),t%5===0&&l(r,5.55,i,T(3.13,13.4))}for(let t=-44;t<382;t+=4.4)j(t,4.82,-14,.2,2.3,.23,P.bark),R(.14)&&j(t,6.31,-14,.64,.74,.36,P.red),j(t+2.2,6.46,-14,4.52,.38,.16,P.iron),j(t+2.2,6.81,-14,4.52,.11,.22,P.snow);for(let t of[-43,41,151,248])j(t,5,-29,.24,6.28,.34,P.wire),q(0,t,9.42,-28.79,4.22,2.15);z(y,14.9,-42,16,3,11,12,.2,P.snow),j(y-4,17,-42,.68,2.87,.72,P.red);for(let t of[-1,1])A(y+t*11,5,-36,10.1,P.iron,P.lamp,-t)}function b1({sign:q,shrub:l,twig:E,r:T,pick:e,roll:R,box:j,lathe:W,rod:V,tri:J,frustum:z,wire:re,chain:d,girder:$,crane:H,mountain:F,block:te,tower:ee,pine:K,aerial:U,lamps:A,M:P}){F(389,14,55),F(318,6,22);for(let t=0;t<46;t++){let r=T(-305,606),i=T(-215,-370);Pt(r-30)>50&&ee(r,0,i,T(23,65),T(13,36),P.glass)}function Q(t,r,i,m=1){let p=i/158,g=(n,o,a,v,s,h,u,b=.6)=>{j(t+n*p,o*p,r+a*p,v*p,h*p,s*p,u,b,P.blue,-.14)};g(0,0,0,28,21,93,P.cladding),g(0,77,0,11,15,73,P.blue),g(-9,69,2,12,23,88,P.rib),g(-5,108,3,8,18,53,P.dark),g(4,111,3,7,14,36,P.cladding);for(let n=0;n<12;n++){let o=T(-14,14);g(o,T(2,38),T(-9,6),T(2,7),T(7,18),T(51,109),e([P.tin,P.cladding,P.dark]),T(.2,.8))}for(let n=0;n<6;n++)g(-12+n*4.8,6,13,1.7,T(4,7),T(71,131),n===3?P.aqua:P.iron),g(-11+n*4.8,2,14,1.1,3.32,T(61,89),P.blue);for(let n=0;n<8;n++)g(T(-9,8),135,T(-7,7),T(.3,1),2.1,T(6,33),P.wire);for(let n of[-1,1]){for(let o=0;o<3;o++)re([t+n*10,95*p-o*1.1,r+4],[t+n*119,39-o*2.6,r+T(30,100)],21,.43,P.wire,27);g(n*16,6,11,1.9,3.6,83,P.iron)}g(12,86,10,6,12,2,P.point)}Q(26,-188,126);for(let t=-131;t<473;){let r=T(16,42),i=T(14,28),m=T(-135,-95);te(t,0,m,r,i,16,P.dormer,P.stone,T(-.25,.25)),R(.83)&&U(t+2,i,m,6.53),t+=r+2}for(let t=0;t<5;t++){let r=190+t*31,i=-165+t*9,m=44+T(-11,11);ee(r,-1,i,m,24,P.glass),j(r,m,i,12,5,11,P.rib),$(r,m+4,i,21,3.6,.36),W(r,m+19,i,[[0,.44],[12,.28],[13,.26,P.point]],P.iron,7),re([r,m+25,i],[r+31,m+25,i+9],6,.133)}function y(t,r,i){for(let m of[-1,1])z(t+m*8,0,i,4,r,8,2.2,5,P.stone),V([t+m*8,13,i],[t+m*3,r,i],.41,P.iron,5);j(t,r,i,21,4,7,P.iron),j(t,r+1,i+3.45,16,2.7,.32,P.rib);for(let m of[-3,-2,-1,0,1,2,3])j(t+m*1.7,r+1.38,i+3.66,1.22,.43,.27,m===0?P.red:P.aqua);for(let m of[-1,1])j(t+m*9.15,r-4,i+3.8,.23,6,.2,P.aqua);j(t-8.3,r-6,i+3,1,4.51,.7,P.blue),j(t-8.3,r-4,i+3.38,.47,.54,.2,P.point)}for(let t=0;t<16;t++){let r=-93+32*t,i=-66;if(j(r,0,i,33,8.77,14,P.tin),j(r,8.7,i,32,1,14.8,P.stone),j(r,9.7,i,32,.37,11,P.dark),t%4===0)$(r,9.9,i,22,4.6,3.94),W(r,31.9,i,[[0,4.68],[.73,5.27],[9,5.27],[10,5.7],[12,.4]],P.iron,16);else{for(let m=0;m<5;m++)j(r+m*5-11.3,10,i+6,.22,1.38,.22,P.dark);t%3===0&&y(r,23,i)}}H(189,1,-89,39),j(118,-2,-14,545,16.3,29,P.flooring),j(118,-1,-50,560,5,72,P.tin),j(118,0,-131,1088,3,200,P.tin),j(18,9.7,-145,118,12,120,P.tin);for(let t=0;t<2;t++){let r=-22+t*14;j(78,14.31,r,579,.039,1,P.tin),j(78,14.4,r,579,.072,.381,P.gilt),j(78,14.51,r,579,.039,.14,P.stone)}for(let t=0;t<36;t++){let r=t*12-74,i=-41;if(j(r,2,i,.2,12.1,.19,P.iron),j(r+5.9,13.8,i,12.2,.23,.26,P.iron),t%4)for(let m=0;m<13;m++)j(r+m*.92,4,i,.66,9.52,.29,P.vent,T());else t>2&&(E(r+1.04,4,-47,T(9,24)),l(r+7.13,4,-48,5.17))}for(let t=-1;t<13;t++){let r=5+t*29,i=-32,m=t%3;if(j(r,0,i,9.1,10.36,8.62,P.rib),j(r,10.3,i,9.6,.64,9.1,P.iron),j(r-T(.3,1.4),10.9,i,5.7,1.05,5.32,P.vent),t===0||t===7)j(r,9,i,1.89,6,1.2,P.blue),j(r,15,i,11.53,5.6,.8,P.dark),q(6,r,15.2,i+.43,11.2,5.39,P.ventilator);else{for(let p=0;p<2;p++)j(r+p*2-2,10.9,i+.17,.96,2.2,1.18,P.iron);q(7,r,6.2,i+4.41,6.55,3.1)}}for(let t=-4;t<17;t++){let r=t*23.4-9,i=-19;if(j(r,13,i,.21,13,.4,P.iron),j(r,17,i,.79,1.12,.69,P.blue),t%4&&A(r+6,14.4,i,6.22,P.dark,P.amber,-1),t%3===2&&(j(r-1.6,14.53,i,2.14,2.7,2.73,P.iron),j(r-1.6,17.29,i,2.22,.19,2.77,P.dark),q(7,r-1.6,15.1,i+1.43,1.51,1.74),j(r+3,14.3,i,3.45,.42,.89,P.rib),j(r+3,14.61,i-.41,3.45,.5,.16,P.tin)),t===7||t===6||t===13){j(r,13,i,1.56,22,1.4,P.iron),j(r+11.7,32,i,24,1,16,P.iron);for(let m of[-1,1])V([r,26,i],[r+m*7,32,i],.38,P.iron,4);j(r+6.6,31.6,i-1,4,.34,.6,P.lamp)}re([r,25,i],[r+23.4,25,i],1,.085),re([r,23,i],[r+23.4,23,i],1.3,.102)}}function x1({sign:q,shrub:l,r:E,pick:T,roll:e,box:R,lathe:j,rod:W,tri:V,frustum:J,wire:z,chain:re,girder:d,crane:$,mountain:H,block:F,tower:te,pine:ee,aerial:K,lamps:U,M:A}){H(426,7,28);for(let y=0;y<42;y++){let t=E(-310,596),r=E(-160,-376),i=E(21,54);te(t,0,r,i,E(18,36),e(.6)?A.glass:A.iron),y%7===0&&d(t,i+1,r,33,4,.4)}function P(y,t,r,i){let m=[[0,1.04],[.18,1.07],[.23,1.08],[.3,1.07]];for(let p=0;p<14;p++){let g=p*g1/28;m.push([.33+Le(g),Fe(g),A.dome])}m.push([1.37,.092,A.stone],[1.42,.09,A.gilt],[1.43,.017],[1.59,.01,A.point]),j(y,t,r,m.map(([p,g,n])=>[i*p,i*g,n]),A.stone,36);for(let p=0;p<28;p++){let g=p*h1/28;j(y+Le(g)*i,t,r+Fe(g)*i,[[0,.039*i],[.28*i,.039*i]],A.marble,6)}}function Q(y,t,r,i,m,p){let g=Math.floor(i/6);R(y,t,r,i,m,p,A.window,.81),R(y,t,r+p*.52,i*1.04,m*.18,5,A.stone),R(y,t+m-5,r+p*.52,i*1.04,5,7,A.marble),R(y,t+m-6,r+p*.52,i*1.046,.52,8,A.red);for(let n=0;n<g;n++){let o=y+i/g*(n-(g-1)*.5),a=[0,1,g-1,g-2].includes(n)?A.marble:A.stone;R(o,t,r+.5*p,2.52,m-5,6,a),R(o,t+m-7,r+.5*p,3.8,1.1,7,A.marble),R(o,t+4.8,r+.5*p,3.8,2,7,A.marble);for(let v of[-.5,.5])R(o+v,t+7,r+.5*p+3.1,.19,m-14,.32,A.tin);n%3===0&&R(o,t+7,r+.5*p+3.6,.57,.17,1.3,A.lamp)}}P(35,42,-169,42),Q(35,0,-169,114,42,59),Q(35,0,-136,53,31,16);for(let y of[-1,1]){let t=35+69*y;R(t,0,-131,15,51,21,A.tin),R(t,48,-131,19,4,24,A.iron),R(t,22,-120,7,26,.77,A.red),R(t,52,-131,.37,11,.48,A.iron),R(t+3.5,59,-131,6.8,3.75,.28,A.red)}for(let y of[-3,-2,2,3,4,5,6]){let t=39+y*63;Q(t,0,-117,58,E(19,31),33),y%2&&(P(t,27,-139,17),d(t+12,24,-124,36,2.62,.26))}for(let y=0;y<15;y++){let t=y*31-55,r=-68;R(t,0,r,31,5,13,A.stone),R(t,5,r,31,.37,14,A.marble),R(t,5.4,r,31,.61,12,A.black),U(t,5.3,r+5.9,6.97,A.iron,A.amber),y%3===0&&(F(t,6,r-18,15,E(6,9),8,A.glass,A.iron),J(t,12,r-18,17,5,9,17,.03,A.dark))}for(let y=0;y<12;y++){let t=92+y*12,r=-43;R(t,0,r,.47,17,.62,A.dark),R(t,0,r,1.41,7.23,1.2,A.tin),R(t+5.9,19.5,r,12.76,.94,26,A.iron),R(t,16,r,12.23,.25,.5,A.red),R(t+3,18.9,r,5,.51,.5,A.lamp),R(t-3,18.9,r,5,.51,.5,A.lamp);for(let i of[1,-1])W([t,12,r],[t+i*5.34,19.55,r],.41,A.iron,5),W([t,12.5,r],[t+i*7.66,19.55,r],.07,A.iron,4),W([t,13,r],[t,19,r+i*9.39],.45,A.dark,5);y%4===0&&(R(t,10.6,r+.6,1.6,1.97,.2,A.black),R(t,10.8,r+.7,.43,.88,.19,A.amber),R(t+1.94,15.2,r,3.96,2.6,.26,A.red),R(t+1.93,16.3,r+.1,2.5,.26,.23,A.lamp))}R(162,0,-49,173,7,23,A.stone),R(113,0,-8,566,7.1,7,A.dark);for(let y=-65;y<480;y+=6.7){R(y,5,-62,.48,2,.48,A.iron),R(y+3.4,6.5,-62,6.81,.16,.2,A.tin),R(y,1,-61.1,.56,4.35,.51,A.rib),R(y,4.68,-61,1.13,.73,1.22,A.stone);for(let t=1;t<=6;t++)R(y+t*.94,5,-62,.15,1.61,.14,A.iron)}for(let y=-70;y<493;y+=48)R(y,0,-50,15,2.65,7,A.dark),R(y+2,2,-50,3.78,1.89,5,A.iron),R(y+2,3.4,-50,3.87,.32,5.2,A.lamp),R(y-1,2,-50,.55,2.14,.6,A.tin),R(y+2,3.58,-50,.16,2.71,.19,A.dark),R(y+2,6.3,-50,.26,.33,.28,A.point);for(let y of[-34,104]){q(10,y,20,-119.55,7.5,26.67);for(let t=-1;t<=1;t++)R(y+t*5,12,-119.6,.24,32,.41,A.gilt)}q(11,35,29,-123,37,5.5,A.ventilator),R(35,0,-111,48,3.12,45,A.wharf);for(let y=0;y<7;y++)R(35,3+y*.44,-101+y*1.1,46-y*.35,.49,9.5,A.marble);for(let y=0;y<9;y++){let t=-93+42*y;l(t,6,-68,E(1,4)),y%4===0&&(R(t,6,-71,1,7,.62,A.dark),R(t,12.5,-70,18,5,1.1,A.dark),q(y?8:9,t,12.55,-69.4,17.8,4.78,A.ventilator))}for(let y of[92,139,189,225])R(y+4,15.13,-38,7.32,2.46,.56,A.iron),q(y===189?9:8,y+4,15.29,-37.4,6.88,2.14,A.ventilator);R(0,0,-124,1039,2,114,A.tin);for(let y=0;y<116;y++){let t=y*3-28;R(t,7,-13,.11,1.4,.15,A.iron),y%15===0&&(R(t,7,-12,.34,14,.51,A.iron),z([t,20,-12],[t+45,20,-12],4.7,.036,A.iron,20))}R(146,8.35,-13,395,.18,.19,A.iron)}var Le,Fe,zt,Qt,Jt,Pt,g1,h1,E1=de(()=>{({sin:Le,cos:Fe,hypot:zt,max:Qt,min:Jt,abs:Pt,PI:g1}=Math),h1=g1*2});function T1({sign:q,shrub:l,r:E,pick:T,roll:e,box:R,lathe:j,rod:W,tri:V,frustum:J,wire:z,chain:re,girder:d,crane:$,mountain:H,block:F,tower:te,pine:ee,aerial:K,lamps:U,M:A,face:P}){H(465,15,82),H(337,-7,122),H(293,-6,57);function Q(t,r,i,m,p){j(t,r,i,[[0,m*.23],[m*.45,m*.13],[m*.91,m*.094],[m,m*.13],[m*1.21,.04,A.terracotta]],A.stone,12),R(t,r+m*.825,i,.64,.59,m*.6,A.iron);let g=r+m*.825;for(let n=0;n<5;n++){let o=p+n*Ke/5,a=m*.504,v=(s,h)=>[t+a*(Ee(o)*s+Ue(o)*h),g+a*(Ue(o)*s-Ee(o)*h),i+m*.276];P(v(.02,-.023),v(1,-.027),v(1,.123),v(.21,.045),A.sail,t+g*.01),P(v(0,-.041),v(1.09,-.041),v(1.09,-.018),v(0,-.018),A.blade,t+g*.01)}j(t,g-.7,i+m*.312,[[0,.54],[1.51,.49]],A.tin,8)}function y(t,r,i,m,p){let g=[t,r,i],n=[t+p*.084*m,r+m*.47,i],o=[t+p*.07*m,r+m,i];W(g,n,.029*m,A.bark,5,.3,.021*m),W(n,o,.021*m,A.bark,5,.31,.016*m);for(let a=0;a<13;a++){let v=a/13*Ke+E(-.17,.17),s=E(.17,.48)*m,h=o,u=o,b=E(-.264,.081);for(let x=1;x<=6;x++){let I=x/6,D=Ee(.09+I*2.99),C=[o[0]+Ee(v)*I*s,o[1]+m*(b*I+.43*I*(1-I)),o[2]+Ue(v)*I*s],O=[C[0]+Ue(v)*.075*D*m,C[1]-.062*D*m,C[2]-Ee(v)*.075*D*m];P(u,h,C,O,A.leaf,x/6),x<5&&V(h,O,[O[0],O[1]-.074*D*m,O[2]],A.leaf,.4),h=C,u=O}}}for(let t=-6;t<18;t++){let r=t*31,i=-170,m=16+Ee(r*.036)*9.4+Ee(r*.068)*4;J(r,0,i,62,m+3,115,40,69,A.marble);for(let p=0;p<4;p++){let g=E(9.7,16),n=E(10,36),o=r+E(-16,16),a=i-E(-32,53);R(o,m,a,g,n,14,A.dormer,E(),A.stone),J(o,m+n,a,g+1.5,4,14.4,g*.7,1,A.terracotta),e(.61)&&R(o+5,m+n,a,1,6.2,1.3,A.stone)}}for(let t=0;t<26;t++){let r=t*18-73,i=9+E(-7,1),m=E(-119,-97);J(r,0,m,36,i,42,22,22,A.stone),F(r,i,m,14,E(13,25),11,A.dormer,A.terracotta,E(-.21,.21)),e(.45)&&ee(r-6,i,m+6,E(9,24),!1,.38)}for(let t=0;t<30;t++){let r=t*16-54,i=-77-Math.cos(r*.17)*4,m=E(2.4,6.1);if(t===11||t===12||t===13)continue;R(r,0,i,16.56,m,15.2,A.wharf),R(r,m,i,17,.42,15.53,A.marble);let p=e(.68)?A.stone:A.terracotta;for(let g of[-1,1]){let n=r+g*3.75,o=E(6.7,12.4);if(R(n,m,i,7,o,9,A.dormer,E(.2,.8)),J(n,m+o,i,7.88,1.97,10.2,6,.24,A.terracotta),R(n,m+o-3.1,i+4.9,6.75,.39,1.93,p),t%3!==2){let a=t%2?A.terracotta:A.sail;P([n-3,m+3.1,i+4.66],[n+3,m+3.1,i+4.66],[n+3,m+2.67,i+6.6],[n-3,m+2.67,i+6.6],a);for(let v=0;v<10;v++)R(n+v*.6-2.7,m+2.19,i+6.5,.602,.56,.14,v%2?A.marble:a)}R(n,m+o-2.27,i+5.73,6.75,.07,.07,A.dark);for(let a=0;a<7;a++)R(n+a-3,m+o-3.1,i+5.66,.08,.92,.07,A.iron)}for(let g=0;g<7;g++)R(r+g*1.41-4,m+.21,i+6.6,.14,1.38,.14,A.iron);R(r+1.23,m+1.53,i+6.6,13,.1,.11,A.iron),t%4===0&&q(t%8===0?13:12,r+1,m+1.95,i+5.85,9,2.7),t%3===0&&y(r-5,m,i+6,10.3,1)}for(let t of[-43,30,216,266,310]){let r=t===-43?-129:t===30?-82:t===216?-111:t===266?-106:-110,i=t===-43?26:t===30?12:t===216?32:t===266?18:24;R(t,0,r,14,i+.22,14,A.dormer,.43),R(t,i,r,15,.53,15,A.marble);for(let m of[-1,1])R(t+m*3,i+.21,r+1,.62,3.8,.72,A.stone)}Q(30,12,-82,28,2.77),Q(-42,26,-129,26,0),Q(216,32,-111,25,1.116),Q(266,18,-106,19,-1),Q(310,24,-110,40,.24);for(let t of[-29,22,35,221,262])R(t,0,-94,14,15,19,A.tin),R(t,0,-83,9,13,16,A.stone);for(let t of[-3,-2,-1,0,1,2,3]){let r=t*7+44;R(r+64,0,-93,2,11,7,A.iron),R(r+64,10,-93,7.02,.92,8,A.stone)}R(130,0,-118,6,53,8,A.iron),j(130,48,-118,[[0,5],[2,5],[5,4],[12,4,A.amber],[13,5,A.iron],[19,.08,A.terracotta]],A.stone,8);for(let t of[65,110,151,168,250]){let r=E(-66,-42),i=E(6,14),m=.62;J(t,m,r,6,2.03,4,10.38,4,A.iron),R(t,m+2,r,.17,i,.11,A.dark),V([t+.11,m+i+1,r],[t+.11,m+2.55,r],[t+i*.49,m+2.55,r],A.marble),V([t-.31,m+i*.89,r],[t-.4,m+2.57,r],[t-i*.391,m+2.42,r],A.red)}for(let t of[-15,-5,51,80,85,162,210,234,302]){let r=E(-43,-31),i=1.53+t*.094;J(t,-12,r,33,i+12,27,19,12,A.stone),R(t,i-.16,r,19,.62,12,A.wharf);for(let m of[-1,1]){R(t+8*m,i,r,1.42,2,12,A.stone),R(t+8*m,i+2,r,1.54,.22,12.4,A.marble),R(t+8*m,i+1,r+2,1.54,2.14,1.23,A.stone),R(t+8*m,i+3.1,r+2,1.94,.27,1.56,A.terracotta);for(let p=0;p<10;p++)l(t+m*E(.38,8.28),i+.31,r+E(0,5),E(.51,2.32))}if(R(t,i,r+5.6,18,1.3,1.14,A.tin),R(t,i+1.12,r+5.58,18,.27,1.31,A.marble),![-5,85,162].includes(t)){let m=6.38+87/(i+12);for(let p of[-5,5])R(t+p,i-7.3,r+m-1.42,.37,6.7,3.8,A.iron);R(t,i-7.55,r+m+.08,14.57,5.02,.46,A.iron),q(t===234||t===51||t===-15?13:12,t,i-7.29,r+m+.34,14,4.45),R(t,i-2.67,r+m+.34,14.88,.18,.72,A.gilt)}y(t,i,r,E(8.7,16.3),e(.5)?-1:1)}for(let t=-1;t<6;t++){let r=33+t*69.7,i=-18,m=12.3+r*.116;J(r,-3,i,3,m+8.8,2,1.14,1,A.iron),R(r,m+4.4,i,6,.45,6,A.tin),z([r,m+4.4,i],[r+69.7,m+12.48,i],2.08,.099,A.iron),z([r,m+3.7,i+2],[r+69.7,m+11.78,i+2],2.08,.074,A.iron),(t===1||t===3)&&(R(r+9,m-.62,i,3.8,2.56,3,A.gondola),R(r+9,m+1.76,i,4.2,.35,3.7,A.terracotta),R(r+9,m+1.81,i,.17,2.62,.29,A.iron),R(r+9,m+4.4,i,1.7,.34,.43,A.iron))}}function k1({sign:q,r:l,pick:E,roll:T,box:e,lathe:R,rod:j,tri:W,frustum:V,wire:J,chain:z,girder:re,crane:d,mountain:$,block:H,tower:F,pine:te,aerial:ee,lamps:K,M:U,face:A}){$(318,-42,114),A([-850,-16,-930],[930,-16,-930],[930,-16,48],[-850,-16,48],U.dark);function P(y,t,r,i,m=U.glass,p=0){let g=r*.8,n=i*.78,o=l(.08,.99);e(y,-30,t,i*.98,30+g,n,m,o);for(let a=0;a<3;a++){let v=r*(.12+a*.049),s=i*(.82-.24*a);e(y,g,t,s,v,s*.81,m,o),e(y,g+v-1,t,s*1.05,1,s*.88,a===0?U.blue:U.gilt),T(.75)&&e(y,g+v-1.6,t,s,.45,s*.82,U.lamp)}if(p===1){let a=i*.48;R(y,r*.9,t,[[0,a],[5,a*.86],[8,a*.61,U.gilt],[11,.19*a],[15,.13*a,U.neon],[20,.041]],U.rib,12)}else R(y,r*1.017,t,[[0,i*.11],[4,i*.11],[6,.6,U.gilt],[15,.4],[17,.5,U.point]],U.stone,8);for(let a of[-1,1])for(let v=0;v<4;v++){let s=v===3?.944:.68+v*.055,h=a*i*(.56-.075*v);e(y+h,-3,t+.08*n,v===3?1.68:2.55,r*s+3,n*.94,U.rib),e(y+h,4,t+.55*n,.31,r*s-5,.73,p===0?U.gilt:U.aqua),v===2&&e(y+h-1,4,t+.55*n,.24,r*s-5,.24,U.neon)}}for(let y=0;y<51;y++){let t=l(-268,615),r=l(-340,-134);F(t,-30,r,l(34,145),l(19,31),U.glasshouse)}for(let[y,t,r,i]of[[-60,-106,78,25],[31,-99,107,21],[59,-152,109,24],[90,-127,67,16],[138,-111,84,24],[215,-161,76,23],[241,-94,62,18],[335,-103,102,19],[285,-145,72,29]])P(y,t,r,i,T(.46)?U.glasshouse:U.window,T(.5)?1:0);function Q(y,t,r,i,m=3.1){let p=y+i;j([y,t,r],[p,t,r],m,U.glasshouse,12);for(let g=y;g<=p;g+=3.8)j([g,t,r],[g+.63,t,r],m*1.12,U.gilt,10),T(.22)&&e(g,t,r+m,.19,1.1,.29,U.amber);for(let g of[m*.62,-m*.82])e((y+p)/2,t+g,r+m*.82,i,.32,.5,U.iron)}Q(-60,51,-88,96),Q(31,35,-93,101,2.24),Q(116,73,-107,128),Q(156,21,-98,97,2.46),Q(241,47,-97,98);for(let[y,t,r,i]of[[-16,-38,37,11],[79,-48,32,14],[178,-56,46,16],[233,-50,17,14],[330,-34,24,19]])P(y,t,r,i,U.dormer,1);for(let[y,t,r,i]of[[-60,-106,59,4],[32,-99,66,5],[88,-127,42,4],[178,-56,30,5],[241,-94,32,4],[317,-151,67,5]]){e(y,r-2,t+15,17.74+2,14,.91,U.rib);for(let p of[-8.5,8.5])e(y+p,r-9,t+10.2,1.54,19,9.3,U.dark);q(i,y,r-1,t+15.52,17.74,12.03,U.ventilator),e(y,r+11.54,t+15,17.74+1,.19,1.7,U.neon)}for(let y=-1;y<14;y++){let t=y*31,r=l(-96,-63),i=l(7,22);e(t,-30,r,29.3,i+30,17,U.glass,.49),e(t,i,r,30,.57,17.1,U.iron),e(t,i+1.21,r,24,.23,15,U.gilt),T(.7)&&R(t,i,r,[[0,6],[3.6,5.6],[5.3,3],[6.8,1.74],[7.1,1.78,U.neon]],U.rib,13)}for(let y=-2;y<8;y++){let t=y*45+19;J([t,3,-50],[t+46,3,-50],4,.13);for(let r=0;r<4;r++){let i=t+l(-20,25),m=l(-39,-17),p=l(1,13);R(i,-21,m,[[0,15],[11,7],[15,5],[21+p,1.2]],U.dark,7);for(let g=0;g<4;g++){let n=i+l(-1.6,1.2),o=l(1,14);for(let a=0;a<8;a++){let v=n+.63*Math.sin((a+i)*.74),s=n+.63*Math.sin((a+1+i)*.74);A([v,p-1.7+a/8*o,m],[v+.65,p-1.7+a/8*o,m],[s+.53,p-1.7+(a+1)/8*o,m],[s,p-1.7+(a+1)/8*o,m],U.leaf)}}}}}function P1({sign:q,r:l,pick:E,roll:T,box:e,lathe:R,rod:j,tri:W,frustum:V,wire:J,chain:z,girder:re,crane:d,mountain:$,block:H,tower:F,pine:te,aerial:ee,lamps:K,M:U,face:A,join:P,cap:Q,ring:y}){$(568,-14,31);for(let r of[202]){let i=r===202?-351:-252;R(r,-1,i,[[0,62],[7,46],[9,32],[17,17],[21,12]],U.iron,13,.4,.46),R(r,18,i,[[0,6],[9,5.28],[21,4.7,U.red],[34,4],[41,3.8,U.red],[43,5.1,U.iron],[49,3.85,U.lamp],[50,5,U.dark],[54,1.3,U.iron]],U.stone,12);for(let m=0;m<8;m++){let p=m*Ke/8;e(r+Ee(p)*4.4,61,i+Ue(p)*4.4,.51,6.65,.53,U.dark)}}function t(r,i,m,p,g=!0){let n=(s,h,u)=>[r+s*p,m+h*p,i+u*p],o;for(let[s,h,u,b]of[[-5,0,.84,.82],[3,0,.91,.93],[4.15,0,.94,.96],[12,3,1,1]]){let I=[[-110,0],[-100,13],[-73,16],[58,16],[94,11],[110,0],[94,-11],[58,-16],[-100,-13]].map(([D,C])=>n(D*b,s+h*Math.pow(wt(D)/110,5),C*u));o&&P(o,I,s<7?U.red:U.dark),o=I}Q(o,U.tin);function a(s,h,u,b,x,I,D,C=.5){e(...n(s,h,u),b*p,x*p,I*p,D,C)}for(let s=-5;s<10;s++)a(s*9,13,14,.12,1.9,.12,U.marble),s%3===0&&a(s*9,9,14.7,.73,.68,2.4,s%2?U.point:U.amber);a(17,14.24,14,137,.16,.13,U.stone),a(-70,12,0,27,24,24,U.window,.212),a(-64,34,0,21,5,36,U.glasshouse,.8);for(let s=0;s<4;s++)a(-70,14+s*6,0,28,.41,27,U.marble),a(-54,15.2+s*6,0,1.31,1.2,2,U.amber);a(-64,39,0,23,.5,37,U.stone),a(-63,39.6,0,15,.47,28,U.lamp),a(-81,23,-2,10,26,10,U.crate,.25),a(-81,46,-2,10.6,1.2,10.6,U.marble);let v=(s,h,u,b)=>{a(s,h,u,.82,b,.65,U.iron);for(let x=0;x<4;x++)a(s,h+b-x*3.1,u,3.8+x*1.7,.43,.54,U.stone);a(s,h+b,u,.65,1.3,.76,U.point);for(let x of[-1,1])j(n(s,h+b-5,u),n(s+x*7,h,u),.14*p,U.iron,4)};if(v(-65,40,0,13),v(88,13,0,19),g){for(let s=0;s<10;s++){let h=-43+s*12.7,u=Math.floor(l(1.9,5.61));for(let b=0;b<5;b++)for(let x=0;x<u-(b%2&&s%3?1:0);x++)a(h,12.4+x*2.85,-10+b*5.47,12.31,2.77,5.38,U.crate,l());if(s%3===2){let b=h-6.02;a(b,12,-9,2.17,25,2.48,U.gilt),j(n(b,35,-9),n(b+13,32,8),.75*p,U.iron,6),j(n(b+13,30,8),n(b+13,21,8),.083*p,U.iron,4),a(b,36,-9,1,2.4,1,U.lamp)}}J(n(-64,47,0),n(-24,37,-9),6*p,.18*p)}for(let s of[-72,62,-8])a(s,11.87,14.41,2.7,.68,3.7,U.lamp);for(let s=0;s<3;s++){let h=-96.5+3.26*s;a(h,9.12,12,1.31,1.15,4,U.marble)}}t(96,-111,.22,1),t(349,-176,.21,.6),t(-157,-185,.1,.56,!1),q(15,35,6.37,-94.5,26.8,5.54);for(let r=0;r<16;r++){let i=r*11.83+5;e(i,13.61,-95,.27,1.36,.3,U.tin),e(i,13.83,-94.6,3.4,.18,.22,U.iron),e(i,14.61,-94.6,3.4,.19,.23,U.iron),e(i,3.12,-94.8,.61,9.52,.62,U.dark),r%3===0&&(e(i,10,-94.95,1.1,1,.48,U.stone),e(i,11.06,-94.8,1.35,.11,.61,U.lamp))}for(let r=0;r<6;r++)J([28,51-r*.7,-111],[69,32,-114+r],4+r*.44,.119,U.wire);for(let r=-1;r<6;r++){let i=r*63-17,m=-45+l(-11,11);R(i,0,m,[[0,1.76],[1.75,1.36],[3.6,.6,U.red],[6,.33],[6.71,.36,U.point]],U.tin,6)}}var Ee,Ue,Mt,eo,to,wt,At,Ke,w1=de(()=>{({sin:Ee,cos:Ue,hypot:Mt,max:eo,min:to,abs:wt,PI:At}=Math),Ke=At*2});function _1(q){let l=Ze[q],E=xe(l.seed),{box:T,rod:e,lathe:R,tri:j,face:W,range:V,random:J,one:z,frustum:re,plane:d,ring:$,join:H}=E,F=(n,o,a,v,s,h,u=ae.sign)=>{W([o-s*.5,a,v],[o+s*.5,a,v],[o+s*.5,a+h,v],[o-s*.5,a+h,v],u,n,1,1)},te=n=>J()<n,ee=(n,o,a,v,s=.5,h=.85)=>{let u=[n[0]-a,n[1],n[2]],b=[n[0]+a,n[1],n[2]];W(u,b,[o[0]+a*h,o[1],o[2]],[o[0]-a*h,o[1],o[2]],v,s)},K=(n,o,a,v=.08,s=ae.wire,h=14)=>{let u=n;for(let b=1;b<=h;b++){let x=b/h,I=[n[0]+(o[0]-n[0])*x,n[1]+(o[1]-n[1])*x-4*x*(1-x)*a,n[2]+(o[2]-n[2])*x],D=C=>[C[0],C[1]+v,C[2]];W(u,I,D(I),D(u),s,-v,1,1),u=I}},U=(n,o,a=.1,v=3,s=1.2,h=ae.wire)=>{for(let u=1;u<n.length;u++)for(let b=0;b<v;b++)K([n[u-1][0],n[u-1][1]+s*b,n[u-1][2]],[n[u][0],n[u][1]+s*b,n[u][2]],o,a,h)},A=(n,o,a,v,s,h,u=4,b=6,x=ae.iron,I=!0)=>{let D=$(n,o,a,s,s,u,Je/u);for(let C=1;C<=b;C++){let O=s+(h-s)*C/b,Z=$(n,o+v*C/b,a,O,O,u,Je/u);for(let M=0;M<u;M++){if(e(D[M],Z[M],Ge(.22,.101*O)+.026,x,3),M>2||M===1)continue;let ie=(M+1)%u;e(Z[M],Z[ie],Ge(.14,.08*O)+.01,x,3),I&&e(C%2?D[M]:D[ie],C%2?Z[ie]:Z[M],Ge(.14,.062*O)+.02,x,3)}D=Z}},P=(n,o,a,v,s=1,h=ae.iron)=>{let u=v/40;A(n,o,a,v,u*2,u*1.35,4,8,h),T(n,o+v-1.6*u,a,4.87*u,3*u,4.7*u,ae.rib),T(n+s*2.35*u,o+v,a-.1*u,2.1*u,3.8*u,3.45*u,ae.crate,.3),T(n+s*2.35*u,o+v+1.6*u,a-.1*u,2.18*u,1.58*u,3.6*u,ae.black);let b=o+v+3.86*u;T(n+12*s*u,b,a,46*u,.66*u,1.55*u,h),T(n-8*s*u,b-.94*u,a,4*u,3.55*u,3.2*u,ae.stone);let x=[n,b+8*u,a];for(let D=-1;D<2;D+=2)e([n+3*D*u,b,a],x,.21*u,h),e(x,[n+(D<0?-9:33)*s*u,b,a],.081*u,h,3);for(let D=-2;D<10;D++){let C=n+D*3.4*u*s,O=[C+1.7*u*s,b+1.64*u,a];e([C,b+.4*u,a],O,.17*u,h,3),e(O,[C+3.4*u*s,b+.4*u,a],.17*u,h,3)}e([n-9*u*s,b+u*1.64,a],[n+33*u*s,b+u*1.64,a],.12*u,h,3);let I=n+u*27*s;T(I,b-v*.49,a,.12*u,v*.5,.123*u,h),T(I,b-v*.5,a,u*1.7,u*1.25,u*1.48,h),T(x[0],x[1],x[2],.54*u,.69*u,.54*u,ae.point)};function Q(n,o,a,v=112,s=0){let h,u=V(-2,2);for(let b=0;b<v;b++){let x=(b/v-.5)*n*3.9+130,I=x/a,D=a*(.41+.34*Math.cos(1.87*I-u)+.21*Math.sin(5.1*I+u)+.065*ze(7*I)+V(-.047,.057)),C=[x,o+D,-n+V(-a*.145,a*.15)];if(h){let O=[(x+h[0])/2+V(-5,5),-76,-n+a*.74],Z=[x,-76,-n];if(j(h,O,C,ae.ridge,V(.24,.62)),j([h[0],-76,-n],O,h,ae.ridge),j(O,Z,C,ae.ridge),s>0){let M=Nt((C[1]-s)*.003,0,.4);M>0&&j(C,[x-(x-h[0])*.65,C[1]*(1-M)+h[1]*M,C[2]+.35],[x,C[1]-19*M,C[2]+2.16*M],ae.snow)}}h=C}}function y(n,o,a,v,s,h,u=ae.glass,b=ae.stone,x=0,I=V(.02,.98)){T(n,o,a,v,s,h,u,I,b,x),T(n,o+s,a,v+.42,.62,h+.45,b,I,b,x);let D=o+s+.62,C=Math.min(5,Math.round(v*.32));for(let O=0;O<C;O++){let Z=n+V(-v*.32,v*.32),M=a+V(-h*.31,h*.31),ie=V(1,5.23);if(te(.7))T(Z,D,M,V(.85,2.6),.48*ie,V(1.22,2.3),z([ae.dark,ae.tin,ae.iron,ae.rib]),I);else{T(Z,D,M,.133,ie+2,.13,ae.dark);for(let me=0;me<3;me++)T(Z,D+ie+me*.63,M,2.11,.12,.12,ae.iron)}}}function t(n,o,a,v,s,h=ae.glass){let u=V(.02,.92);T(n,o,a,s,v,s*.81,h,u),T(n,o+v,a,s*.98,1.7,s*.85,ae.tin),T(n,o+v+1.4,a,s*.6,v*.05,s*.44,ae.iron),T(n,o+v+1.5,a,.59,v*.13,.54,ae.dark),te(.4)&&T(n,o+v*1.13+1.5,a,.69,1.08,.73,ae.point)}function r(n,o,a,v,s=!1,h=1){let u=V(.11,.92);e([n,o-.4,a],[n,o+v,a],.011*v,ae.bark,5,u,.001*v);let b=(I,D,C,O,Z,M)=>{let ie=Z,me=O*ze(ie)*h,_=O*A1(ie)*h,L=(k,c,S)=>[I+k*me+c*_,D-k*O*.494+O*S,C+k*_-c*me],B=[I,D,C],f=L(1,0,0);j(L(0,0,.29),L(.07,-.44,-.15),f,ae.leaf,u*.31),j(L(.03,0,.22),L(.04,.44,-.14),f,ae.leaf,u);for(let k of[-1,1]){let c=.54+V(-.06,.08);j(L(.13,.25*k,-.11),L(.33,.32*k,.091),L(.88,.31*k,-.32),ae.leaf,u),j(L(c,-.04,0),L(c-.11,.28*k,-.2),L(.83,.19*k,-.34),ae.leaf,.13),j(L(.07,-.03,.187),L(.59,.19*k,-.026),L(.93,.026*k,.046),s&&te(.49)?ae.snow:ae.leaf,u)}},x=v>7?14:7;for(let I=0;I<x;I++){let D=I/x*.74,C=o+v*(.234+D),O=v*(.194-.19*D)*V(.73,1.19),Z=V(Qe);for(let M=0;M<6;M++)b(n,C,a,O*V(.68,1.28),Z+M*Qe/6+V(-.21,.21),M)}j([n-v*.02,o+v*.89,a],[n+v*.02,o+v*.89,a],[n,o+v*1.024,a],ae.leaf)}function i(n,o,a,v,s=ae.shrubs){let h=V(.11,.95),u=$(n,o,a,v,v*.83,7,V(Qe));for(let b=0;b<3;b++){let x=$(n,o+v*(.31+.35*b),a,v*(1.12-.43*b),v*(.89-.29*b),7,V(.7));for(let I of x)I[1]+=V(-v*.14,v*.21),I[0]+=V(-v*.12,v*.11);H(u,x,s,h),u=x}for(let b=1;b<6;b++)j(u[0],u[b],u[b+1],s,h)}function m(n,o,a,v){let s=.48*V(.8,2.1);function h(u,b,x,I){let D=[u[0]+A1(x)*b,u[1]+ze(x)*b,u[2]+b*V(-.34,.34)],C=v*.0093*Math.pow(.58,I);if(ee(u,D,C,ae.bark,.6,.46),!(I>4)){h(D,b*V(.51,.91),x+V(-.26,.33),I+1);for(let O of[-1,1])te(.74)&&h(D,b*V(.433,.89),x+O*V(.21,.89),I+1)}}h([n,o,a],v*.399,V(-.25,.25),0)}function p(n,o,a,v){T(n,o,a,.095,v,.095,ae.wire);let s=[n,o+v*.73,a];for(let h of[-4,4])e([n+h,o,a],s,.041,ae.iron,3);for(let h=0;h<4;h++)T(n,o+v-.71*h,a,2.6-h*.35,.087,.09,ae.wire)}function g(n,o,a,v,s=ae.dark,h=ae.lamp,u=1){e([n,o,a],[n,o+v,a],.12,s,5,.5,.083);let b=[n,o+v-.4,a],x=[n+1.5*u,o+v+.26,a];e(b,x,.085,s,4),T(x[0]+.5*u,x[1],a,1.36,.27,.54,s),T(x[0]+.5*u,x[1]-.12,a,1.2,.15,.46,h)}return l.art({...E,r:V,sign:F,pick:z,M:ae,roll:te,shrub:i,twig:m,wire:K,chain:U,girder:A,crane:P,mountain:Q,block:y,tower:t,pine:r,aerial:p,lamps:g,bar:ee}),E.result()}var A1,ze,lo,_t,Ge,no,Je,Qe,Rt,ae,Ze,Nt,R1=de(()=>{je();E1();w1();({sin:A1,cos:ze,hypot:lo,max:_t,min:Ge,abs:no,PI:Je}=Math),Qe=Je*2,Rt={dark:0,iron:1,glass:2,dormer:3,stone:4,marble:5,brick:6,red:7,amber:8,lamp:9,point:10,black:11,bark:12,leaf:13,ridge:14,snow:15,terracotta:16,glasshouse:17,tin:18,rib:19,crate:20,root:21,wire:22,blue:23,blade:24,dome:25,gilt:26,aqua:27,frame:28,sail:29,gondola:30,fence:31,cladding:32,window:33,neon:34,vent:35,pearl:36,flat:37,sign:38,ventilator:39,wharf:40,flooring:41,rail:42,shrubs:43},ae=Rt,Ze={moscow:{id:0,seed:1152,eye:[13,15,.013],sun:[-.456,.128,-1],mist:.00342,art:y1,ink:["101727","54657c","f7e3bb","a45b3a","ffd28d","3d7092","ffe8bb","ffb952","a1b3c0"]},halflife:{id:1,seed:704,eye:[21,20,.193],sun:[.48,.184,-1],mist:.00286,art:b1,ink:["111b21","766356","c2a277","b75022","a4feff","446a71","f1c782","ffb95a","365354"]},wolf:{id:2,seed:4614,eye:[14.9,12,.132],sun:[-.507,.26,-1],mist:.00344,art:x1,ink:["090e17","36404f","958484","d62e2d","ffce98","13182b","d48568","f05033","332635"]},dishonored:{id:3,seed:5383,eye:[14.5,37,.028],sun:[.4,.292,-1],mist:.00365,art:T1,ink:["16232b","558e81","ffdb91","e0743f","ffed94","127896","ffe6ba","ffdb90","257479"]},bioshock:{id:4,seed:8865,eye:[76,13,.095],sun:[-.356,.42,-1],mist:.00748,art:k1,ink:["050e16","164654","7aafa1","c87832","fbd075","169397","0d4654","80ffcb","081418"]},mw1:{id:5,seed:789,eye:[31,38,-.157],sun:[.27,.242,-1],mist:.0026,art:P1,ink:["030c16","1d3943","527a7d","a54130","ffd288","0c1e39","79adbb","a8e1ff","16313e"]}};Nt=(q,l,E)=>Ge(E,_t(l,q))});var Me,e1,N1,D1,t1,I1,S1,j1=de(()=>{Me=`precision highp float;
precision highp int;
uniform vec3 ink[9],sun,eye;
uniform float time,mist;
uniform vec4 orbit;
uniform vec2 focus,extent;
uniform int story;
const float pi=3.1415926536;
const vec3 unitY=vec3(0.,1.,0.);
float sat(float v){return clamp(v,0.,1.);}
float sq(vec2 p){return dot(p,p);}
float bell(float v){return exp(-v*v);}
vec3 atlas(vec3 P){
  vec3 lateral=normalize(cross(unitY,sun));
  vec3 high=cross(sun,lateral);
  vec3 p=P-vec3(125.,12.,-100.);
  return vec3(dot(p,lateral)/308.,dot(p,high)/132.,-dot(p,sun)/420.);
}
float hash(vec2 p){
 vec3 j=fract(p.xyx*vec3(.1031,.1029,.0973));
 j+=dot(j,j.yzx+33.33);
 return fract((j.x+j.y)*j.z);
}
`,e1=`#version 300 es
${Me}
layout(location=0) in vec3 point;
layout(location=1) in vec3 normal;
layout(location=2) in vec4 specs;
uniform float pass;
out vec3 P;
flat out vec3 N;
flat out float finish;
flat out float hue;
out vec2 uv;
void main(){
  P=point;N=normal;uv=specs.xy;finish=specs.z;hue=specs.w;
  int m=int(finish);
  if(m==24||m==29){
    vec2 center=vec2(floor(hue),fract(hue)*100.);
    float a=time*(.47+.0018*abs(center.x));
    P.xy=center+mat2(cos(a),-sin(a),sin(a),cos(a))*(P.xy-center);
  }
  if(pass==0.){
    gl_Position=vec4(atlas(P),1.);
  }else{
    vec3 v=P*vec3(1.,pass,1.)-eye;
    float x=orbit.x*v.x+orbit.y*v.z;
    float z=-orbit.x*v.z+orbit.y*v.x;
    float y=v.y*orbit.z-z*orbit.w;
    float depth=z*orbit.z+v.y*orbit.w;
    gl_Position=vec4(vec2(x,y)*focus,1.005570682*depth-4.0111415,depth);
    if((m==22||m==1)&&hue<0.){
       float apparent=-hue*.5*focus.y*extent.y/max(1.,depth);
       gl_Position.y+=max(0.,1.16-apparent)*2.*(uv.y-.5)*depth/extent.y;
    }
  }
}
`,N1=`#version 300 es
precision highp float;
void main(){}
`,D1=`#version 300 es
${Me}
uniform highp sampler2DShadow shade;
uniform float pass;
uniform sampler2D fibres,atlasTex,wear;
in vec3 P;
flat in vec3 N;
flat in float hue;
flat in float finish;
in vec2 uv;
out vec4 outColor;
float pencil(vec3 normal){
 vec3 tex=atlas(P+normal*.235)*.5+.5;
 if(any(greaterThan(abs(tex.xy-.5),vec2(.497))))return 1.;
 tex.z-=.00038;
 vec2 v=vec2(.00033,0.);
 float l=texture(shade,tex+v.xyy)+texture(shade,tex-v.xyy);
 l+=texture(shade,tex+v.yxy)+texture(shade,tex-v.yxy);
 return l*.25;
}
float panel(vec2 a,vec2 size){
 vec2 aa=fwidth(a);
 vec2 p=abs(fract(a)-.5);
 return (1.-smoothstep(size.x,size.x+aa.x,p.x))*(1.-smoothstep(size.y,size.y+aa.y,p.y));
}
void main(){
 if(P.y<0.&&story!=4)discard;
 int m=int(finish);
 vec3 dir=P-eye;
 float z=-dir.z,D=length(dir),h=P.y;
 vec3 ray=dir/D;
 vec3 n=dot(N,ray)>0.?-N:N;
 float side=sat(n.y*.67+.5),sunlight=max(0.,dot(n,sun));
 float black=sat(.65*side+.16*hue);
 float sunMask=pencil(n);
 float light=sunlight*sunMask;
 vec3 hi=ink[2],low=mix(ink[0],ink[1],.092+.497*black);
 vec2 tile=abs(n.y)>.62?P.xz:(abs(n.z)>.64?P.xy:P.zy);
 vec3 dust=texture(wear,tile*vec2(.036,.073)).xyz;
 float patina=texture(wear,uv*.107).b;
 float rust=texture(wear,tile*vec2(.03,.134)).r;
 vec3 col=mix(low,hi,light*.68);
 vec3 lamp=ink[4];
 vec3 emission=vec3(0.);
 float y=h*.35;
 float shadow=1.;
 if(m==0||m==11||m==12||m==21||m==22||m==24) col=ink[0]*(.51+.45*black)+ink[1]*light*.18;
 if(m==1||m==18||m==25)col=col*(.66+hue*.3)+hi*pow(sat(dot(normalize(sun-ray),n)),17.)*.35;
 if(m==4||m==5||m==6||m==16||m==23||m==26||m==29){
    float sunface=.23+.61*light+.18*side;
    if(m==6||m==16)col=mix(low*.86,ink[3],.48+.38*light);
    else if(m==23)col=mix(low*1.07,vec3(.14,.46,.54),.32+.51*light);
    else if(m==26)col=mix(low*.56,lamp*.88,.23+.61*light+.08*side);
    else col=mix(low,hi,sunface*float(m==4?.64:1.));
    if(m==29)col=.53*ink[2]+.39*ink[1]+vec3(.19,.12,.07);
    if(m==6)col*=.83+.17*step(.095,fract(P.y*3.14));
 }
 if(m==2||m==3||m==17||m==30||m==33){
   float day=float(story==0||story==3||story==1);
   bool home=m==3;
   vec2 win=vec2(uv.x/(home?2.45:2.27),m==30?uv.y/2.5:y*.96+.14);
   if(m==17)win=vec2(uv.x/1.94,y*.8);
   if(m==33)win*=vec2(.87,1.15);
   if(m==30)win.x=uv.x/1.14;
   vec2 windowSize=m==17?vec2(.34,.38):(m==30?vec2(.4,.23):home?vec2(.24,.242):(m==33?vec2(.16,.33):vec2(.33,.216)));
   float glass=panel(win,windowSize)*float(abs(n.y)<.2);
   float rng=hash(floor(win)+hue*7.);
   float present=step(.759+day*.198,rng);
   if(m==17&&story==4)present=step(.713,rng);
   if(m==30)present=max(.43,present);
   vec3 facade=mix(low,hi,light*(home?.7:.47)+.037+.084*hue);
   if(story==3)facade=mix(mix(ink[0]*1.3,ink[1],.527+.29*hue),mix(hi,ink[3],hue*.56),.189+.67*light);
   if(story==3&&m==3)facade=mix(facade,hue>.58?vec3(.513,.272,.114):vec3(.392,.281,.195),.25+.29*hue);
   if(story==1&&hue>.5)facade=mix(facade,ink[3],.118);
   if(m==17)facade*=.61;
   if(m==30)facade=ink[3]*.63;
   col=mix(facade,ink[0]*(.66+.48*rng)+hi*(.047*day+.24*light*day),glass);
   emission=(mix(lamp,ink[7],.19+.26*hue))*(.4+1.6*fract(17.23*rng))*present*glass*(1.-.49*day);
   if(m==3||m==33){
      float frame=panel(win+vec2(.013,.07),windowSize+vec2(.081,.048));
      float shutter=panel(win-vec2(.04,-.009),windowSize+vec2(.083,.017));
      float shutterHit=step(.29,rng)*step(rng,.68);
      col*=1.-.39*frame*(1.-glass)-.31*shutter*shutterHit;
      col*=1.-.21*step(.94,fract(win.y+.064));
      col*=.89+.12*hash(vec2(floor(win.x),1.));
      vec2 f=fract(win);
      float sill=frame*step(.836,f.y+.079);
      col+=hi*.174*sill;
      glass*=1.-.56*panel(win,vec2(.018,.37));
      if(story==3&&m==3){
         vec2 coord=fract(win*vec2(.25,1.));
         vec3 balconies=texture(atlasTex,(vec2(2.,3.)+vec2(coord.x,1.-coord.y)*.968+.016)*.25).rgb;
         col=mix(col,balconies*(.62+light*.69),.23+step(.35,hue)*.46);
      }
   }
   if(m==2||m==17)col*=.64+.35*smoothstep(.081,.32,fract(win.x+.4));
   if(story==4)emission*=1.43;
 }
 if(m==13)col=mix(ink[0]*.91,ink[1]*.78,.17+.5*light+.42*hue);
 if(m==14){
   col=mix(ink[0],ink[1],.064+.36*light+.13*hue);
 }
 if(m==15){
    col=mix(ink[1]*1.12,ink[6],.16+light*.57+.126*side);
 }
 if(m==19||m==20||m==32||m==35){
   float flutes=uv.x*(m==20?3.9:m==32?.27:1.2);
   float rib=sin(flutes*6.283)*sat(1.-fwidth(flutes));
   if(m==20)col=mix(col*.42,vec3(.66,.22,.07),step(.701,hue)*.46);
   else if(m==32)col=col*.56+vec3(.044,.067,.088);
   col*=.89+.137*rib;
 }
 if(m==38||m==39){
    vec2 region=vec2(mod(hue,4.),floor(hue*.25));
    vec3 typ=texture(atlasTex,(region+vec2(uv.x,1.-uv.y)*.976+.012)*.25).rgb;
    col=typ*(.72+light*.5);
    if(story==2&&hue==10.)col*=1.33;
    if(story==4||m==39)emission=typ*.872;
 }
 if(m==40||m==41||m==42){
   float grime=dust.g*.78+.32*patina;
   col=mix(ink[0],hi*.74,.068+.28*light+grime*.22);
   if(m==41)col*=.84+.16*step(.11,fract(uv.x*.47))-.32*step(.94,fract(uv.y*.63));
   else col*=.71+.27*step(.035,fract(uv.x*.38));
 }
 if(m==43){
    col=mix(ink[0],story==3?vec3(.39,.55,.13):vec3(.137,.211,.12),.051+.56*light+.135*side+.085*hue);
 }
 if(m==25){
    float rib=abs(fract(atan(n.z,n.x)*46.)-.5);
    col=mix(ink[0],ink[1],.3+.64*side)*(.73+.32*step(.13,rib));
 }
 if(m!=38&&m!=39){
    vec2 v=abs(fract(tile*vec2(.129,.248))-.5);
    float cuts=step(.482,v.x)+step(.48,v.y);
    float metal=float(m==1||m==4||m==18||m==25||m==19||m==35||m==20||m==32);
    col*=.731+.389*dust.b+.151*patina+.094*rust;
    col*=mix(1.,.592+.646*rust-.214*cuts,metal);
    if(m==19||m==32)col+=ink[1]*.16*step(.918,fract(uv.y*.25));
    if(m==20){
       vec2 slot=step(vec2(.037,.045),fract(uv/vec2(12.32,2.77)));
       col*=.63+slot.x*slot.y*.437;
       col+=vec3(.51,.42,.29)*step(.76,fract(uv.y/2.77))*step(.7,fract(uv.x/6.16))*.218;
    }
 }
 
 if(m==7)col=mix(ink[3]*.46,ink[3]*1.35,light+.18*side);
 if(m==8||m==9||m==10||m==27||m==34){
    emission=(m==10?vec3(1.48,.087,.033):(m==27?vec3(.19,.91,1.):(m==34?vec3(.11,.85,.58):lamp)))*(m==9?3.8:m==8?2.6:1.86);
    if(m==10)emission*=mix(.18,1.,smoothstep(.0,.24,sin(time*3.7+P.x)));
 }
 float fog=1.-exp2(-D*mist*1.61);
 float warm=pow(max(0.,dot(sun,ray)),8.);
 vec3 air=mix(ink[1],ink[6],sat(.123+.38*warm+.53*fog));
 if(story==4){
   float gas=textureLod(fibres,(P.xy+P.z*.21)*.012+time*.008,0.).x;
   float shaft=.5+.5*sin(P.x*.16+P.y*.085+gas*.5+time*.23);
   col+=vec3(.059,.21,.23)*shaft*shaft*sat(h*.012);
   air=mix(ink[8]*1.58,ink[5],.17+.74*smoothstep(0.,130.,h));
   emission*=vec3(.69,.98,.91);
 }
 float paper=textureLod(fibres,P.xy*.0019+P.zz*.006,1.).r;
 col*=.956+paper*.093;
 col=mix(col,air,fog*.964);
 if(story==3){
    float slope=.5+.51*dot(n,normalize(vec3(.48,.53,.127)));
    col*=vec3(1.091,1.077,1.05)*(1.039+slope*.236);
    if(m==16)col=col*vec3(1.017,.895,.898)+vec3(.074,.006,.02);
 }
 if(story!=4)col+=ink[7]*warm*fog*.096;
 if(story==5)col*=mix(vec3(.48,.62,.65),vec3(.7,.82,.91),smoothstep(2.,43.,P.y));
 col+=emission*(1.-fog*.867);
 if(story==4){
   float fall=smoothstep(-18.,21.,h);
   float mask=textureLod(fibres,P.xy*.0011+P.zz*.004+vec2(time*.004,0.),.0).r;
   col*=vec3(1.,.882,.917)*(.68+.28*fall+.091*mask);
   col=mix(ink[8],col,fall);
   if(m==27)col=mix(col,vec3(.98,.56,.14),.41);
 }
 if(story==2||story==1)col*=vec3(.87,.86,.92)+hi*.19*light;
 if(story==0||story==3)col*=.869+.17*sunMask;

 float alpha=pass>0.?1.:.328;
 outColor=vec4(col,alpha);
}
`,t1=`#version 300 es
precision highp float;
out vec2 st;
void main(){
 vec2 uv=vec2(float((gl_VertexID<<1)&2),float(gl_VertexID&2));
 st=uv;
 gl_Position=vec4(uv*2.-1.,0.,1.);
}
`,I1=`#version 300 es
${Me}
in vec2 st;
out vec4 outColor;
uniform sampler2D fibres,paint,haze,wear;
uniform highp sampler2D geometry;
float eyeDepth(vec2 p){return 4.0111415/(2.005570682-2.*texture(geometry,p).r);}
uniform float packageSpeed;
vec3 aim(vec2 uv){
 vec2 v=(uv*2.-1.)/focus;
 float y=v.y*orbit.z+orbit.w,z=orbit.z-orbit.w*v.y;
 return normalize(vec3(orbit.x*v.x+orbit.y*z,y,-orbit.x*z+orbit.y*v.x));
}
float noise(vec2 p){
 vec2 q=floor(p),f=fract(p);
 return textureLod(fibres,(q+.5+f*f*(3.-2.*f))/256.,0.).x;
}
float deckle(vec2 p){
 float a=0.;
 mat2 m=mat2(1.514,-1.23,1.23,1.514);
 for(int i=0;i<5;i++){
    a+=noise(p)*(.54/exp2(float(i)));p=m*p+vec2(.127,24.);
 }
 return a;
}
vec3 sky(vec3 d){
 float v=dot(sun,d);
 float ng=max(0.,v);
 float above=sat(d.y);
 vec3 c=mix(ink[6],ink[5],pow(sat(above*(story==0?1.56:1.55)),.76));
 if(story==4){
   float m=d.x+eye.x*.003+.34*d.y;
   float shaft=noise(vec2(m*8.+.035*time,time*.09))*.43+noise(vec2(m*27.-.02*time,1.73+time*.031))*.3+noise(vec2(m*88.,143.+time*.13))*.19;
   c=mix(ink[8],ink[5],max(.0,(.15+.38*d.y+.44*eye.y/76.)*smoothstep(-.5,.06,d.y)));
   c+=vec3(.11,.42,.49)*pow(max(0.,d.y+.27),2.)*shaft;
   return c;
 }
 vec2 p=d.xz/(abs(d.y)+.066);
 vec2 f=p+vec2(eye.x/104.-time*.013,-5.);
 float b=deckle(f*vec2(.91,1.91));
 float cloud=smoothstep(.424,.78,b)*smoothstep(.0,.17,d.y);
 vec3 fg=story==3?mix(ink[2],ink[6],.77):mix(ink[0],ink[6],.66);
 if(story==5)fg=ink[0];
 if(story==2)fg=mix(ink[7],ink[0],.78);
 c+=ink[7]*(pow(ng,7.)*.28+pow(ng,67.)*.36+pow(ng,285.)*.14);
 if(story==5)c=mix(c,ink[0],.12+.32*b);
 c=mix(c,fg,cloud*(story==3?.76:.59));
 float size=story==2?.048:story==5?.029:.061;
 float disc=smoothstep(cos(size+.0019),cos(size-.0011),v);
 if(story==1||story==2){
    float stripe=smoothstep(.23,.4,fract(d.y*57.));
    disc*=.74+.26*stripe;
 }
 c+=mix(ink[7],vec3(1.,.96,.79),.39)*disc*(1.4-.56*cloud);
 return c;
}
float steam(vec3 d,vec3 source,float speed){
 vec3 p=d*((source.z-eye.z)/d.z)+eye-source;
 float t=p.y;
 if(t<0.||t>65.)return 0.;
 float a=deckle(vec2(p.x*.095+time*.08,t*.082-time*speed));
 return (1.-smoothstep(20.,69.,t))*bell((p.x+.93*t+(a-.5)*t*.82)/(2.+t*.32))*.43*(.52+a);
}
float streaks(vec2 p,float width,float length,float time){
 p.x-=p.y*.41;
 vec2 v=p*vec2(width,length);
 float id=floor(v.x);
 v.y+=time+sin(id*21.)*11.;
 float n=hash(floor(v));
 vec2 f=fract(v);
 return (1.-smoothstep(.0,.071,abs(f.x-n)))*smoothstep(.48,.92,f.y)*step(.67,n);
}
float flakes(vec2 p,float repeat,float pace,float width){
 vec2 v=p*repeat+vec2(time*.31*pace,time*(.22+pace))*1.13;
 vec2 id=floor(v);
 float h=hash(id),n=hash(id.yx);
 vec2 f=fract(v)-vec2(.18+.64*h,.17+.69*n);
 f.x-=.12*sin(h*12.+time*.7);
 return (1.-smoothstep(.2*width,width,length(f*vec2(1.17,.77))))*smoothstep(.31,.52,n);
}
vec3 flood(vec3 d,vec3 loc,vec3 aimPoint,float far){
 vec3 track=aimPoint-loc;
 float lengthRay=length(track);
 vec3 forward=track/lengthRay,delta=loc-eye;
 float c=dot(d,forward);
 float t=(c*dot(d,delta)-dot(forward,delta))/max(.001,1.-c*c);
 float s=dot(d,delta)+c*t;
 float b=length(delta+t*forward-s*d);
 float f=sat(t/lengthRay);
 float vis=1.-smoothstep(far-17.,far+4.,s);
 float spot=pow(1.-smoothstep(-2.,lengthRay*1.04,t),.67)*smoothstep(-1.,1.,t);
 float ray=bell(b/(t*.045+1.23))*spot;
 float head=length(delta-dot(d,delta)*d);
 return vec3(.79,.88,1.)*vis*(ray*.19+.94*bell(head*1.5)+.18*bell(head*.22));
}
vec3 foam(vec3 d,vec3 a,float reflectY){
 vec2 p=(d.xz*eye.y/max(.0001,-d.y)+eye.xz);
 float wave0=noise(vec2(p.x*.182+time*.46,p.y*1.6));
 float wave1=noise(vec2(p.x*.376+time*.20,p.y*2.9+time*.36));
 float wave2=noise(vec2(p.x*.052+time*.16,p.y*.31+time*.3));
 float j=.42*wave1+.39*wave0+.28*wave2-.545;
 vec2 bend=vec2(wave1*.01-.005,j*.129)*sat(.11-d.y*1.73);
 if(story==0)bend*=.124;
 vec2 q=clamp(st+bend,0.,1.);
 vec4 mirror=texture(paint,q);
 vec3 water=mix(ink[8],a,.28+.19*wave2);
 float glare=dot(sun,normalize(vec3(d.x+bend.x,-d.y+j*.25,d.z)));
 float shore=smoothstep(.22,.41,mirror.a);
 float waves=pow(sat(glare),267.);
 float lights=1.-smoothstep(.00,.2,abs(mirror.a-.328));
 if(story==0)water=mix(ink[8],mix(a,mirror.rgb,lights),.245)+wave1*.047;
 else {
   water=mix(water,mirror.rgb,.63*lights);
   water*=.92+.19*j;
 }
 water+=ink[7]*waves*(.57+j)*float(story!=0);
 water+=ink[6]*smoothstep(.276,.472,j)*.19;
 return water;
}
void main(){
 vec3 d=aim(st);
 vec4 a=texture(paint,st);
 float far=a.a>.49?eyeDepth(st):685.;
 vec3 colour=a.rgb;
 float precip=0.;
 if(a.a<.997){
   vec3 tint=sky(vec3(d.x,story==4?d.y:abs(d.y),d.z));
   if(d.y<0.&&story!=4){
      if(a.a<.583)colour=foam(d,tint,a.a);
      else if(a.a<.87)colour=mix(foam(d,tint,a.a),a.rgb,.79);
   }else colour+=tint*(1.-a.a);
 }
 float factor=smoothstep(0.,57.,far);
 if(story==0){
   float fog=steam(d,vec3(205.,69.,-214.),.256)+steam(d,vec3(239.,69.,-204.),.211);
   colour=mix(colour,vec3(.73,.73,.68),fog*smoothstep(148.,214.,far));
   colour+=ink[7]*.015*factor;
   vec2 s=st*vec2(extent.x/extent.y,1.);
   s.x+=eye.x*.013;
   precip=flakes(s,24.,.083,.062)*.23+flakes(s*vec2(1.,1.02)+.82,13.2,.24,.051)*.34+flakes(s+vec2(0.,.77),7.2,.437,.035)*.37;
 }
 if(story==1) {
   colour+=vec3(.14,.68,.94)*.19*bell(((d.x/(-d.z)*188.+eye.x-21.)-d.y*9.)*.111)*smoothstep(.09,.8,d.y)*factor;
   vec2 q=vec2(d.x/(-d.z)*187.+eye.x-24.,d.y*187.+eye.y);
   for(int i=0;i<2;++i){
     float j=float(i);
     float p=sin(time*(.17+.092*j)+4.*j);
     vec2 b=q-vec2(54.*p-j*26.,76.+j*23.+6.*sin(time*.53-j));
     float l=length(b*vec2(.37,1.));
     vec3 hull=mix(ink[0],ink[1],.43+.06*sin(b.x*1.7));
     float blimp=1.-smoothstep(2.2,2.52,l);
     blimp=max(blimp,(1.-smoothstep(.27,.44,abs(b.y+2.35)))*(1.-smoothstep(2.05,2.1,abs(b.x))));
     blimp*=smoothstep(89.,141.,far);
     colour=mix(colour,hull,blimp);
     colour+=vec3(1.,.22,.016)*bell((b.x-4.5)/.43)*bell((b.y+.54)/.54)*blimp;
   }
 }
 if(story==2){
   colour+=flood(d,vec3(104.,53.,-131.),vec3(38.+87.*sin(time*.37),190.,-125.),far);
   colour+=flood(d,vec3(-34.,53.,-131.),vec3(93.+80.*sin(time*.22),169.,-186.),far);
   colour+=flood(d,vec3(231.,16.,-92.),vec3(158.+52.*cos(time*.44),116.,-79.),far);
   colour*=1.-.153*bell((eye.x-152.)/43.);
 }
 if(story==3){
   // Чайки. Два конуса становятся крыльями при взгляде из окна.
   for(int j=0;j<7;j++){
     float t=float(j);
     vec2 p=d.xy/(-d.z)+vec2(eye.x/234.,0.);
     p-=vec2(.312+t*.19+.19*sin(time*.12+t*8.),.258+.104*cos(t*2.8+time*.11));
     float u=abs(p.x)*1.3;
     float height=abs(p.y-u*(.35+.44*sin(9.*time+t*8.))+.62*u*u*36.);
     float bird=(1.-smoothstep(.0,.0012,height))*step(u,.015);
     colour=mix(colour,ink[0],.81*bird*smoothstep(100.,140.,far));
   }
 }
 if(story==4){
   vec2 p=st*vec2(extent.x/extent.y,1.)+vec2(eye.x*.015,eye.y*.021);
   float lum=textureLod(fibres,p*vec2(.18,.005)+vec2(time*.004,time*.002),1.).x;
   float ray=pow(max(0.,.5+d.y*.5),2.)*bell((d.x+d.y*.41+.137)*1.4);
   colour+=vec3(.092,.34,.31)*(.38+lum)*ray;
   precip=flakes(p,18.,-1.11,.049)*.13+flakes(p,9.,-1.,.041)*.17;
   colour+=vec3(.051,.33,.32)*precip*1.4;
 }
 if(story==5){
    vec2 p=st*vec2(extent.x/extent.y,1.);
    precip=streaks(p,72.,8.,time*13.)*.14+streaks(p+.1,115.,12.,time*17.)*.13;
    colour+=flood(d,vec3(32.,40.,-95.),vec3(131.+55.*sin(time*.36),2.,-64.),far);
    colour+=flood(d,vec3(209.,66.,-351.),vec3(1.+70.*sin(time*.39),68.,-172.),far);
    colour+=flood(d,vec3(94.,34.,-98.),vec3(64.+99.*sin(time*.29),1.,-32.),far);
    float t=mod(time,13.4);
    colour+=vec3(.52,.67,.95)*(.23*bell((t-8.77)*18.)+.31*bell((t-8.97)*21.))*factor;
 }
 vec3 glow=texture(haze,st).rgb;
 colour+=glow*.52;
 float warm=max(0.,dot(d,sun));
 colour+=ink[7]*.065*pow(warm,17.)*factor;
 colour+=vec3(.95,.96,.93)*precip;
 // На стыках листовых деталей держим узкую тень.
 if(a.a>.93){
   float seam=0.;
   vec2 px=1./extent;
   float center=eyeDepth(st);
   vec2 slope=vec2(dFdx(center),dFdy(center));
   float radius=clamp(806./max(22.,center),2.,11.);
   for(int i=0;i<8;i++){
     float an=2.399963*float(i);
     vec2 o=vec2(cos(an),sin(an))*(.29+float(i)*.111)*radius;
     float delta=center+dot(o,slope)-eyeDepth(st+o*px);
     seam+=(1.-smoothstep(.26,7.,delta))*smoothstep(.05,.46,delta);
   }
   colour*=1.-.058*seam;
 }
 float pas=texture(wear,st*vec2(.86,1.)).b;
 colour*=.934+pas*.126;
 float frame=1.-.316*pow(2.*sq(st-.5),1.6);
 colour=clamp((colour-.416)*1.087+.402,0.,1.13);
 float grain=(textureLod(fibres,(gl_FragCoord.xy+floor(time*13.))/256.,0.).r-.48)*.031;
 outColor=vec4((colour+grain)*frame,1.);
}
`,S1=`#version 300 es
precision highp float;
uniform sampler2D layer;
uniform vec2 spread;
uniform int direction;
in vec2 st;
out vec4 outColor;
void main(){
 vec3 light=vec3(0.);
 for(int i=-4;i<=4;i++){
    float q=float(i);
    vec3 a=texture(layer,st+spread*q).rgb;
    if(direction==0)a=max(a*.924-vec3(.41,.44,.47),vec3(0.));
    light+=a*exp(-q*q*.093);
 }
 outColor=vec4(light*.182,1.);
}
`});var L1={};Re(L1,{excursion:()=>It,freshStock:()=>Dt});async function Dt(){let q=async l=>{let T=await(await fetch("./art/pressroom/"+l+".webp")).blob();if(typeof createImageBitmap=="function")return createImageBitmap(T);let e=URL.createObjectURL(T),R=new Image;R.src=e;try{await R.decode()}finally{URL.revokeObjectURL(e)}return R};return Promise.all(["stations","peel"].map(q))}function It(q,l,E,T){let e=q.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,stencil:!1,powerPreference:"high-performance",preserveDrawingBuffer:!0});if(!e)return;let R=Ze[l],j=R.ink.map(c=>[0,2,4].map(S=>parseInt(c.slice(S,S+2),16)/255)).flat(),{min:W,max:V,abs:J,round:z,cos:re,sin:d,PI:$}=Math,H=e.TEXTURE_2D,F=e.FRAMEBUFFER,te=e.RENDERBUFFER,ee=R.sun.map(c=>c/Math.hypot(...R.sun)),K=e.createVertexArray(),U=e.createBuffer(),A=[],P=[],Q=[],y=[],t=_1(l),r=t.length/10;e.bindVertexArray(K),e.bindBuffer(e.ARRAY_BUFFER,U),e.bufferData(e.ARRAY_BUFFER,t,e.STATIC_DRAW);for(let c=0;c<3;c++)e.enableVertexAttribArray(c),e.vertexAttribPointer(c,c===2?4:3,e.FLOAT,!1,40,12*c);e.bindVertexArray(null);function i(c,S){let w=e.createProgram(),N={};for(let[G,X]of[[e.VERTEX_SHADER,c],[e.FRAGMENT_SHADER,S]]){let Y=e.createShader(G);if(e.shaderSource(Y,X),e.compileShader(Y),!e.getShaderParameter(Y,e.COMPILE_STATUS))throw Error(e.getShaderInfoLog(Y));e.attachShader(w,Y),e.deleteShader(Y)}if(e.linkProgram(w),!e.getProgramParameter(w,e.LINK_STATUS))throw Error(e.getProgramInfoLog(w));e.useProgram(w),y.push(w);for(let G=0;G<e.getProgramParameter(w,e.ACTIVE_UNIFORMS);G++){let X=e.getActiveUniform(w,G).name;N[X.replace("[0]","")]=e.getUniformLocation(w,X)}return N.ink&&e.uniform3fv(N.ink,new Float32Array(j)),N.sun&&e.uniform3fv(N.sun,ee),N.mist&&e.uniform1f(N.mist,R.mist),N.story&&e.uniform1i(N.story,R.id),N.blend=()=>e.useProgram(w),N}let m=i(e1,N1),p=i(e1,D1),g=i(t1,I1),n=i(t1,S1);function o(c=!1,S=!1){let w=e.createTexture();return Q.push(w),e.bindTexture(H,w),e.texParameteri(H,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(H,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(H,e.TEXTURE_WRAP_S,S?e.REPEAT:e.CLAMP_TO_EDGE),e.texParameteri(H,e.TEXTURE_WRAP_T,S?e.REPEAT:e.CLAMP_TO_EDGE),c&&e.texParameteri(H,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),w}let a=o(!1,!0),v=new Uint8Array(256*256*2),s=327;for(let c=0;c<v.length;c++)s=s*16807%2147483647,v[c]=s>>12&255;e.texImage2D(H,0,e.RG8,256,256,0,e.RG,e.UNSIGNED_BYTE,v),e.generateMipmap(H),e.texParameteri(H,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR);let[h,u]=T.map((c,S)=>{let w=o(!1,S===1);return e.texImage2D(H,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,c),e.generateMipmap(H),e.texParameteri(H,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),c.close?.(),w});function b(c,S,w){e.activeTexture(e.TEXTURE0+w),e.bindTexture(H,c),e.uniform1i(S,w)}function x(c=!1,S=!1){let w=e.createFramebuffer(),N=o(c);P.push(w),e.bindFramebuffer(F,w);let G=S?o():null;G&&(e.texParameteri(H,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texParameteri(H,e.TEXTURE_MIN_FILTER,e.NEAREST),e.framebufferTexture2D(F,e.DEPTH_ATTACHMENT,H,G,0)),e.bindFramebuffer(F,w),e.framebufferTexture2D(F,c?e.DEPTH_ATTACHMENT:e.COLOR_ATTACHMENT0,H,N,0),c&&(e.drawBuffers([e.NONE]),e.readBuffer(e.NONE));let X=-1,Y=-1;return{resize:(pe,ue)=>{X===pe&&Y===ue||(X=pe,Y=ue,e.bindTexture(H,N),e.texImage2D(H,0,c?e.DEPTH_COMPONENT24:e.RGBA8,pe,ue,0,c?e.DEPTH_COMPONENT:e.RGBA,c?e.UNSIGNED_INT:e.UNSIGNED_BYTE,null),G&&(e.bindFramebuffer(F,w),e.bindTexture(H,G),e.texImage2D(H,0,e.DEPTH_COMPONENT24,pe,ue,0,e.DEPTH_COMPONENT,e.UNSIGNED_INT,null)))},mount:()=>{e.bindFramebuffer(F,w),e.viewport(0,0,X,Y)},pixels:N,zlayer:G}}let I=x(!0),D=x(!1,!0),C=x(),O=x(),Z=e.createFramebuffer(),M=e.createRenderbuffer(),ie=e.createRenderbuffer();P.push(Z),A.push(M,ie);let me=0,_=!1,L=(c,S)=>{if(me===c*10007+S)return;me=c*10007+S;let w=Math.min(e.getParameter(e.MAX_SAMPLES),c*S<154e4?4:2);if(_=!1,!(w<2)){e.bindFramebuffer(F,Z);for(let[N,G,X]of[[M,e.RGBA8,e.COLOR_ATTACHMENT0],[ie,e.DEPTH_COMPONENT24,e.DEPTH_ATTACHMENT]])e.bindRenderbuffer(te,N),e.renderbufferStorageMultisample(te,w,G,c,S),e.framebufferRenderbuffer(F,X,te,N);_=e.checkFramebufferStatus(F)===e.FRAMEBUFFER_COMPLETE}};I.resize(2048,1024),I.mount(),e.enable(e.DEPTH_TEST),e.clear(e.DEPTH_BUFFER_BIT),e.bindVertexArray(K),m.blend(),e.uniform1f(m.pass,0),e.drawArrays(e.TRIANGLES,0,r),e.disable(e.DEPTH_TEST),e.bindVertexArray(null),q.addEventListener("webglcontextlost",E);let B=()=>e.drawArrays(e.TRIANGLES,0,3),f=({value:c,time:S,turn:w=0,rise:N=0,speed:G=0,zoom:X=1})=>{if(e.isContextLost())return;let Y=q.width,oe=q.height,le=Y/oe,pe=z(Y*.29),ue=z(oe*.29);D.resize(Y,oe),C.resize(pe,ue),O.resize(pe,ue);let ne=R.id===5,fe=R.id===4,_e=R.id===3,Ce=fe?c*195+7:280*c,Ye=R.eye[0]*(1-c)+R.eye[1]*c,ht=d(S*2.7)*.043+d(S*.61)*.073,yt=Ye+(fe?.46*re(S*.62):ne?1.92*d(S*1.14)+d(c*14)*5:ht),c1=w+(ne?.132*d(c*12.69):.046*re(c*9.3)),f1=R.eye[2]+N+(_e?-.19*c:fe?.08*c:ne?.04*d(S*1.5):.002*d(S)),m1=(W(2.07,V(1.11,le*1.49))+(fe?-.06:ne?.042:.06))*X;function p1(Pe){Pe.blend(),e.uniform4f(Pe.orbit,re(c1),d(c1),re(f1),d(f1)),e.uniform3f(Pe.eye,Ce,yt,0),e.uniform2f(Pe.focus,m1/le,m1),e.uniform1f(Pe.time,S),Pe.extent&&e.uniform2f(Pe.extent,Y,oe)}L(Y,oe),D.mount(),_&&e.bindFramebuffer(F,Z),e.enable(e.DEPTH_TEST),e.clearColor(0,0,0,0),e.clear(e.DEPTH_BUFFER_BIT|e.COLOR_BUFFER_BIT),e.bindVertexArray(K),p1(p),b(I.pixels,p.shade,1),b(a,p.fibres,2),b(h,p.atlasTex,3),b(u,p.wear,4),fe||(e.uniform1f(p.pass,-1),e.drawArrays(e.TRIANGLES,0,r)),e.uniform1f(p.pass,1),e.drawArrays(e.TRIANGLES,0,r),e.disable(e.DEPTH_TEST),e.bindVertexArray(null),_&&(D.mount(),e.bindFramebuffer(e.READ_FRAMEBUFFER,Z),e.blitFramebuffer(0,0,Y,oe,0,0,Y,oe,e.COLOR_BUFFER_BIT|e.DEPTH_BUFFER_BIT,e.NEAREST)),n.blend(),C.mount(),b(D.pixels,n.layer,0),e.uniform2f(n.spread,1/pe,0),e.uniform1i(n.direction,0),B(),O.mount(),b(C.pixels,n.layer,0),e.uniform2f(n.spread,0,1/ue),e.uniform1i(n.direction,1),B(),e.bindFramebuffer(F,null),e.viewport(0,0,Y,oe),p1(g),b(D.pixels,g.paint,0),b(O.pixels,g.haze,1),b(a,g.fibres,2),b(u,g.wear,4),b(D.zlayer,g.geometry,5),B(),e.flush()};function k(){q.removeEventListener("webglcontextlost",E);for(let c of P)e.deleteFramebuffer(c);for(let c of y)e.deleteProgram(c);for(let c of A)e.deleteRenderbuffer(c);for(let c of Q)e.deleteTexture(c);e.deleteBuffer(U),e.deleteVertexArray(K),e.getExtension("WEBGL_lose_context")?.loseContext()}return{draw:f,dispose:k,gl:e,total:r}}var F1=de(()=>{R1();j1()});function B1(q){let l=xe(q?14048:8426),{box:E,face:T,rod:e,lathe:R,plane:j,range:W,one:V,random:J,tri:z,join:re}=l,d=St,$=_=>J()<_,H=(_,L,B,f,k,c=.65)=>T(_,L,B,f,k,c,1,1),F=(_,L,B,f,k,c,S=0,w=1)=>{let N=f*.5*ce(S),G=f*.5*se(S),X=k*.5;H([_-N,L-X,B-G],[_+N,L-X,B+G],[_+N,L+X,B+G],[_-N,L+X,B-G],40+c,w)},te=(_,L,B,f,k,c,S=.72,w=0)=>F(_,L,B,f,k,c-40,w,S),ee=q?4.21:2.28,K=q?3.51:3.71,U=q?-14.3:-21.62,A=_=>q&&_<-5.23?ee:q?2.135:ee,P=2.28;function Q(_,L,B,f=d.wall){te(0,B/2,_,L,B,f,.92),E(0,.01,_+.048,L,.127,.097,d.green,.57)}function y(_,L,B,f,k=6,c=.69){e(_,L,B,f,k,c)}function t(_,L,B,f=14,k=d.cord,c=.013){let S=_;for(let w=1;w<=f;w++){let N=w/f,G=1-N,X=[_[0]*G+L[0]*N,_[1]*G+L[1]*N-B*4*G*N,_[2]*G+L[2]*N];y(S,X,c,k,5),S=X}}function r(_,L,B,f,k,c){E(_-B*.5,.014,L,.09,f,.093,c),E(_+B*.5,.014,L,.09,f,.093,c),E(_-B*.5,.014,L+.036,.055,f,.067,c),E(_+B*.5,.014,L+.036,.055,f,.067,c),E(_-B*.5-.062,.016,L,.022,f+.1,.071,c),E(_+B*.5+.062,.016,L,.022,f+.1,.071,c),E(_,f,L,B+.254,.133,k,c),E(_,f+.1,L,B+.299,.063,k+.03,c),E(_,f-.014,L+.057,B+.166,.04,.034,c),E(_,0,L,B,.017,k+.1,d.steel)}function i(_,L,B,f,k=0,c=0){let S=ce(k),w=se(k),N=c&1?-1:1,G=(Y,oe,le,pe,ue,ne,fe=q?d.wood:d.green,_e=.74)=>E(_+S*Y-w*le,oe,L+w*Y+S*le,pe,ue,ne,fe,_e,fe,k),X=q?d.wood:d.green;G(0,.012,0,B,1.255,.064),G(0,f-.245,0,B,.245,.064),G(0,.087,.033,B-.1,.206,.013,d.steel,.65),G(0,.087,-.033,B-.1,.206,.013,d.steel,.57);for(let Y of[-1,1]){let oe=Y*(B/2-.121);G(oe,1.266,0,.242,f-1.511,.064),G(oe-Y*.125,1.223,.012,.044,f-1.419,.071,d.black,.5),G(oe-Y*.124,1.234,.043,.033,f-1.45,.039,d.steel),G(oe,1.09,.042,.032,.069,.02,d.chrome)}if(G(0,1.256,.026,B-.43,.035,.071,d.steel),G(0,f-.25,.017,B-.43,.039,.071,d.steel),G(0,1.277,0,B-.49,f-1.55,.007,q?d.glass:d.black,q?.69:.29),!q)for(let Y=0;Y<6;Y++)G((Y-2.5)*(B-.494)/6,1.29,.041,.013,f-1.554,.017,d.chrome,.72);c<2?(G(0,1.069,.07,B-.22,.13,.064,d.steel),G(0,1.11,.116,B-.15,.063,.071,d.chrome)):(G(B*.341*N,.856,.051,.132,.332,.031,d.chrome),G(B*.363*N,1.017,.087,.033,.031,.087,d.steel),G(B*.3*N,1.017,.141,.174,.031,.034,d.chrome));for(let Y of[.22,1.14,2.1])G(-N*B*.5,Y,0,.043,.12,.078,d.steel);G(0,f-.083,.063,B*.453,.048,.083,d.steel,.48);for(let Y of[.21,.92,1.9])G(B*.5-.021,Y,.031,.018,.112,.033,d.chrome)}function m(_,L,B,f=0){E(_,L-.162,B,.613,.32,.151,d.black,.86,d.steel,f),F(_-.08*se(f),L,B+.08*ce(f),.582,.273,0,f,.95);for(let k of[-1,1])y([_+k*.16,L+.14,B],[_+k*.16,K,B],.0078,d.steel)}function p(_,L,B,f,k,c=0){E(_,L,B,f,k,.032,d.steel,.76,d.steel,c),E(_-.018*se(c),L+.018,B+.018*ce(c),f-.039,k-.037,.012,d.black,.48,d.steel,c);for(let S=.042;S<k-.031;S+=.027)E(_-.032*se(c),L+S,B+.032*ce(c),f-.05,.0125,.022,d.steel,.69,d.steel,c)}function g(_,L,B,f=0,k=.5){let c=.698*ce(f),S=.698*se(f);for(let w of[-1,1])for(let N of[-1,1]){let G=_+c*w*.811-N*.1*se(f),X=L+S*w*.811+N*.1*ce(f);y([G,K,X],[G,B+.08,X],.007,d.cord)}E(_,B+.046,L,1.441,.086,.32,d.steel,.653,d.paint,f),E(_,B+.031,L,1.401,.023,.383,d.black,.52,d.black,f);for(let w of[-1,1]){let N=.072*w;y([_-c-N*se(f),B,L-S+N*ce(f)],[_+c-N*se(f),B,L+S+N*ce(f)],.025,k?d.tube:d.paint,9,k||.47),E(_+c*w,B-.041,L+S*w,.026,.097,.361,d.steel,.62,d.steel,f)}}function n(_,L,B){for(let f=0;f<4;f++){let k=_+f*.162,c=K-.153-.035*(f&1),S=[k,c,L],w=[k,c,B],N=f===0?.077:.042;y(S,w,N,f%2?d.rust:d.green,8);for(let G=B;G<L;G+=2.016)y([k,c,G],[k,c,G+.103],N+.016,d.steel,8)}for(let f=B+.06;f<L;f+=2.016){E(_+.23,K-.289,f,.77,.033,.076,d.steel);for(let k of[-.089,.586])E(_+k,K-.289,f,.042,.292,.053,d.steel)}}function o(_,L,B,f,k,c,S=1.032){let w=B,N=S;E(w+.093,0,_,.191,N,L,d.tile,.86),E(w+.093,f,_,.191,K-f,L,d.wall,.88),E(w-.056,N-.019,_,.384,.063,L+.16,d.paint),E(w-.032,f-.051,_,.22,.076,L+.09,d.wood),E(w+.07,f-.12,_,.14,.065,L,d.black);for(let X=0;X<7;X++){let Y=_+(X/6-.5)*L,oe=X%3?.031:.1;E(w+.095,N,Y,.156,f-N,oe,d.wood,X%3?.48:.73)}for(let X=1;X<4;X++)E(w+.088,N+(f-N)*X/4,_,.096,.041,L,d.steel);if(q){for(let X=0;X<23;X++){let Y=f-.171-X*.068;if(X>10&&X<19)continue;let oe=_-L/2,le=_+L/2;H([w-.019,Y,oe],[w-.019,Y,le],[w+.024,Y-.032,le],[w+.024,Y-.032,oe],d.paint,.56)}for(let X of[-1,1])y([w,N,_+X*L*.34],[w,f,_+X*L*.34],.004,d.black,3)}else{for(let X=0;X<15;X++)y([w-.11,N,_+(X/15-.5)*L],[w-.11,f,_+(X/15-.5)*L],.015,d.black);for(let X of[.55,1.63])E(w-.106,N+X,_,.027,.022,L,d.steel);for(let X of[-1,1])E(w-.052,N,_+X*L*.5,.156,f-N,.127,d.wood)}te(w+.36,(N+f)/2,_,L+.14,f-N+.092,d.window,1,he/2),E(w-.034,.116,_,.1,.057,L,d.steel);let G=q?.66:.97;for(let X=0;X<16;X++){let Y=_+X*.071-.48;E(w-.176,.196,Y,.225,G-.287,.061,d.steel,.57),E(w-.169,G-.12,Y,.184,.073,.053,d.steel,.78),E(w-.188,X%14?.278:.015,Y,.124,.366,.04,d.black,.37)}for(let X of[.253,G-.114])y([w-.161,X,_-.601],[w-.161,X,_+.646],.027,d.chrome)}function a(_,L,B,f,k=0){let c=A(L);for(let S=0;S<f;S++){let w=U1(-c+.085,jt(c-.087,_+B*W(-1,1))),N=L+W(-1,1)*B,G=W(.035,.293)*U1(.2,1-(Xe(w-_)+Xe(N-L))/(3*B)),X=W(2*he);if($(.214)){let Y=ce(X)*G,oe=se(X)*G,le=W(.003,.019);H([w-Y,le,N-oe],[w+oe*.707,le,N-Y*.707],[w+Y,le+.014,N+oe],[w-oe*.685,le,N+Y*.685],57+S%3,W(.63,.98))}else $(.382)?E(w,.001,N,G,W(.006,.069)*G*5,G*W(.38,1),$(.5)?d.paint:d.wood,W(.24,.91),d.wall,X):z([w,.01,N],[w+G*.39,.012,N+.046],[w+W(0,.047),.03,N+W(.023,.078)],d.paint,W(.3,.82))}}function v(_,L,B=1.14,f=0){let k=(c,S,w,N,G,X,Y,oe)=>E(_+c*ce(f)-se(f)*w,B+S,L+se(f)*c+ce(f)*w,N,G,X,Y,oe,Y,f);k(0,0,0,1.481,1.027,.108,d.green),k(0,.031,.063,1.375,.941,.019,d.box,.54);for(let c=0;c<15;c++){let S=W(-.53,.54),w=W(.172,.82),N=.078+c*.0022;F(_+S*ce(f)-se(f)*N,B+w,L+S*se(f)+ce(f)*N,.19,.257,17+c%3,f,W(.51,.91)),k(S,w+.113,N+.004,.019,.019,.018,d.blood)}}function s(_,L,B,f=0){let k=ce(B),c=se(B),S=([G,X,Y])=>[_+k*G-c*Y,X+f,L+c*G+k*Y];return{point:S,beam:(G,X,Y,oe=d.chrome,le=7,pe=.73)=>y(S(G),S(X),Y,oe,le,pe),plate:(G,X,Y,oe,le,pe,ue,ne,fe=0)=>E(...S([G,X,Y]),oe,le,pe,ue,ne,ue,B+fe)}}function h(_,L,B){let{beam:f,plate:k,point:c}=s(_,L,B);function S(w,N,G,X,Y,oe){let le=oe?28:10,pe=oe?.032:.019,ue=oe?d.black:d.leather;for(let ne=0;ne<le;ne++){let fe=(_e,Ce,Ye=0)=>[w+Ye,N+se(Ve*_e/le)*Ce,G+ce(Ve*_e/le)*Ce];f(fe(ne,X),fe(ne+1,X),pe,ue,6),oe&&(f(fe(ne,X-.032),fe(ne+1,X-.032),.012,d.chrome,5),f(fe(ne,X-.074,Y*.05),fe(ne+1,X-.074,Y*.05),.0085,d.chrome,5),f(fe(ne,X-.032),fe(ne+2,.028,ne%2?.022:-.021),.0028,d.steel,4),ne%7||f(fe(ne,X-.032),fe(ne,X-.075,Y*.05),.008,d.steel,5))}f([w-.047,N,G],[w+.054,N,G],X*.145,d.steel,9),oe||f([w-.014,N,G],[w+.012,N,G],X*.845,d.steel,9)}k(0,.485,0,.499,.075,.512,d.leather,.82),k(0,.559,-.254,.493,.438,.046,d.leather,.68);for(let w=0;w<7;w++)k(-.221+.073*w,.59,-.267,.044,.362,.03,d.leather,.79),k(-.221+.073*w,.546,.006,.062,.019,.41,d.leather,.951);for(let w of[-1,1]){let N=w*.257;S(.333*w,.367,-.168,.333,w,!0),S(.253*w,.125,.318,.106,w,!1),f([N,.17,-.246],[N,.995,-.258],.021),f([N,.995,-.258],[N,1.044,-.317],.021),f([N,1.044,-.317],[N,1.035,-.472],.024,d.black),f([N,.2,-.25],[N,.203,.302],.02),f([N,.202,.302],[N,.125,.318],.019),f([N,.23,.265],[N,.77,.264],.019),f([N,.49,-.246],[N,.49,.318],.017),f([N,.754,-.176],[N,.755,.251],.018),f([N,.738,-.24],[N,.738,.223],.018),k(N,.736,.02,.065,.037,.474,d.black),f([N,.698,-.13],[N,.693,.13],.017,d.steel),f([N,.193,-.16],[-N,.49,.142],.014),f([N,.411,.28],[N,.168,.578],.019),k(w*.147,.134,.581,.189,.024,.195,d.steel),f([w*.242,.184,.589],[w*.236,.139,.612],.017,d.steel)}for(let w of[1,-1]){f([w*.33,.367,-.168],[0,.367,-.168],.019,d.chrome);let N=w>0?d.leather:d.black;f([.22*w,.564,-.182],[-.074*w,.572,.08],.012,N)}}function u(_,L){R(_,0,L,[[.064,.032],[.141,.053],[.17,.019],[1.191,.019],[1.195,.033,d.black],[1.276,.033,d.black],[1.287,.014],[2.001,.014]],d.chrome,10);for(let f=0;f<5;f++){let k=_+.304*ce(f*Ve/5),c=L+.304*se(f*Ve/5);y([_,.11,L],[k,.093,c],.021,d.steel),y([k,.094,c],[k,.033,c],.023,d.chrome),y([k,.039,c],[k+.033,.039,c],.039,d.black)}for(let f of[-1,1])y([_,2,L],[_+.224*f,1.972,L],.0078,d.chrome),y([_+.224*f,1.972,L],[_+.232*f,2.018,L],.0078,d.chrome);let B=_-.205;y([B,1.961,L],[B,1.877,L],.013,d.steel),E(B,1.653,L,.114,.221,.053,d.cloth,.72),E(B,1.636,L,.101,.153,.072,d.blood,.88),F(B,1.777,L+.044,.093,.069,18),t([B,1.658,L],[_-.03,.15,L+.197],.025,16,d.black,.005),t([_-.03,.15,L+.197],[_+.097,.093,L-.136],.094,10,d.green,.008)}function b(_,L,B){let{beam:f,plate:k}=s(_,L,B);k(0,.691,0,.89,.059,2.138,d.steel),k(0,.752,0,.865,.162,2.028,d.cloth),k(0,.919,-.718,.61,.112,.441,d.cloth,.7,-.093);for(let c of[-1,1]){for(let S of[-1,1]){let w=c*.397,N=S*.925;f([w,.131,N],[w,.708,N],.025,d.steel),f([w-.032,.083,N],[w+.044,.083,N],.083,d.black),f([w,.222,N],[-w,.222,N],.016),f([w,.222,N],[w,.606,0],.014),f([c*.432,.726,S*1.066],[c*.432,1.153,S*1.066],.021)}for(let S=0;S<8;S++){let w=-.389+S*.11;f([w,.72,1.065*c],[w,1.148,1.065*c],.0093)}f([-.425,1.153,c*1.067],[.435,1.153,c*1.067],.021),f([c*.432,.723,-1.067],[c*.432,.723,1.067],.014),f([c*.406,.231,-.92],[c*.406,.231,.92],.017)}for(let c=0;c<17;c++){let S=.011+c*.044,w=.26+c*.012;k(.42,.563+w*.44,S,.071,1-(.563+w*.44),.045,d.cloth,W(.45,.7),se(c)*.041)}}function x(_,L,B){for(let f=0;f<B;f++){let k=L+f*.376,c=d.green,S=W(.477,.85);E(_,.008,k,.424,2.063,.368,d.steel,.28);let w=f===1?1.19:f===B-1?.29:0,{plate:N}=s(_+.232,k-.167,he/2-w);N(.17,.082,0,.334,1.921,.048,c,S);for(let G=0;G<7;G++)N(.17,1.63+G*.035,.024,.188,.021,.005,d.black,.29),N(.17,1.634+G*.035,.028,.2,.011,.008,d.steel,S),G<4&&N(.17,.21+.033*G,.025,.166,.012,.007,d.steel,.28);N(.272,.765,.033,.076,.279,.019,d.steel,S),N(.277,.794,.059,.023,.169,.034,d.chrome),N(.163,1.499,.031,.099,.063,.019,d.paint,.72),w||F(_+.274,1.522,k,.095,.049,28+f%4,-he/2)}}function I(_,L,B,f=1){let{beam:k,plate:c,point:S}=s(_,L,B);for(let w of[-1,1]){let N=.297*w;k([N,.021,.196],[N,.713,.172],.019),k([N,.02,-.212],[N,.711,-.186],.019),k([N,.131,-.19],[N,.131,.205],.013,d.steel),k([N,.214,-.208],[N,.58,.19],.012,d.black),k([N,.512,-.171],[-N,.519,-.171],.013,d.rust)}c(0,.534,0,.596,.153,.37,d.rust,.58),c(0,.557,.186,.528,.09,.009,d.black,.44),c(0,.697,0,.701,.065,.492,d.wood,.91);for(let w=0;w<f;w++)c(-.074,.766+w*.062,.078,.293,.059,.212,w%2?d.box:d.leather,.73,w*.113),c(-.074,.777+w*.062,.078,.294,.037,.213,d.folder,.69,w*.113)}function D(_,L,B){let{beam:f,plate:k}=s(_,L,B);for(let c of[-1,1]){let S=.172*c;f([S,.014,-.16],[S,.421,-.135],.019,d.steel),f([S,.014,.168],[S,.417,.135],.019,d.steel),f([S,.36,.15],[S,.846,.24],.018),f([S,.21,-.135],[S,.206,.149],.016,d.steel),f([S,.23,-.145],[-S,.23,-.145],.013,d.steel),f([S,.044,.165],[S,.014,.168],.024,d.black)}k(0,.418,0,.423,.047,.415,d.wood),k(0,.637,.213,.461,.197,.038,d.wood,.97)}function C(_,L,B,f,k=!1,c=0){let S=_*se(B)>0?1:-1,{plate:w}=s(_,L,B);w(0,.01,0,1.151,2.489,.051,d.unlit,.12);for(let Y of[-1,1])w(Y*.598,.002,.091,.092,2.514,.169,k?d.wood:d.steel,.65),w(Y*.538,.002,.153,.045,2.479,.045,d.wood,.78),w(Y*.657,.002,.095,.03,2.59,.102,d.green);w(0,2.451,.121,1.327,.13,.11,d.steel,.45),w(0,2.57,.1,1.383,.033,.145,d.wood),w(0,.002,.128,1.313,.022,.211,d.chrome),w(.72,1.54,.072,.191,.132,.093,d.steel,.47),F(_+S*-.123,1.604,L+S*.72,.177,.105,f,B);let[N,G,X]=s(_,L,B).point([-.534+.526*ce(c),0,.09+.526*se(c)]);i(N,X,1.051,2.441,B+c,2),c||F(_-.144*S,1.952,L,.271,.153,f,B)}function O(_,L,B,f=!1){let k=L-B,c=(L+B)/2,S=Math.sign(_)*he/2;te(_,K*.5,c,k+.036,K,d.wall,.821,S),f?(te(_-.018*Math.sign(_),.704,c,k,1.409,d.tile,.812,S),E(_-.036*Math.sign(_),1.4,c,.075,.096,k,d.green),E(_-.052*Math.sign(_),.087,c,.103,.057,k,d.black)):(E(_-.048*Math.sign(_),0,c,.096,.141,k,d.wood),E(_-.034*Math.sign(_),1.141,c,.077,.082,k,d.wood))}function Z(_,L,B,f=0,k=.426,c=.335){let{plate:S,point:w}=s(_,B,f,L);S(0,0,0,k,c,k*.853,d.box,.89),S(0,c,0,k+.011,.052,k*.853+.011,d.folder),F(...w([0,c*.53,k*.429]),k*.45,c*.34,7,f),S(k*.295,.046,0,.038,c+.015,k*.86,d.rust,.64)}function M(_,L,B,f=0){E(_,f,L,.732,B,.507,d.green,.58);for(let k=.034;k<B-.159;k+=.221){E(_,k+f,L+.267,.661,.21,.062,d.green,W(.61,.86)),E(_,k+.083+f,L+.314,.277,.064,.043,d.steel),E(_,k+.094+f,L+.342,.168,.044,.014,d.paint);for(let c of[-1,1])E(_+c*.211,k+.105+f,L+.328,.022,.026,.067,d.chrome)}}function ie(){j(0,0,-9.41,4.562,24.417,d.floor,.87),j(0,K,-9.411,4.582,24.419,d.wall,.52),O(-P,3,-21.571,!0),Q(-21.571,4.56,K);let L=3;for(let f=0;f<5;f++){let k=-2.008-f*4.667,c=2.374;O(P,L,k+c/2,!0),o(k,c,P,3.257,0,0,1.03),L=k-c/2,f<4&&C(P,k-2.161,he/2,21+f,!1,f===1?.37:0)}O(P,L,-21.571,!0);for(let f=0;f<5;f++){let k=-1.52-4.434*f;if(C(-P+.035,k,-he/2,25+f%3,!1,f===2?.441:0),f<4&&p(-P+.036,2.79,k+.045,1.25,.331,-he/2),(!f||f===2)&&v(-P+.046,k-1.837,1.347,-he/2),f===1||f===3)for(let c=0;c<3;c++)E(-P+.1,.33,k-1.21-.066*c,.041,1.38,.031,d.chrome)}for(let f of[-8.996,-15.08,-21.571+.165]){let k=f<-21.341;for(let c of[-1,1])if(E(1.717*c,0,f,1.128,K,.231,d.wall,.76),E(1.717*c,.024,f+.111,1.089,1.333,.073,d.tile,.83),E(1.711*c,1.338,f+.159,1.146,.09,.059,d.green),E(1.74*c,.042,f+.164,1.112,.119,.078,d.steel,.5),k)i(c*.552,f,1.096,2.488,0,c>0?1:0);else{let S=c<0?1.453:1.324;i(c*(1.105-.534*ce(S)),f-.563*se(S),1.082,2.511,c*S,+(c>0))}if(E(0,2.58,f,2.423,K-2.58,.184,d.wall,.85),r(0,f+.115,2.262,2.51,.19,d.steel),k){let c=f+.129;E(0,1.469,c-.023,.58,.34,.044,d.steel),F(0,1.64,c+.004,.557,.32,4)}k||f<-13?m(0,2.973,f+.23):(F(-1.745,1.759,f+.196,.736,.371,6),F(1.831,2.218,f+.196,.68,.329,3),E(0,2.748,f+.131,1.427,.703,.109,d.steel),F(0,3.092,f+.194,1.32,.624,1))}for(let f=0;f<7;f++){let k=-1.814-f*3.046,c=[0,.94,0,.37,0,.55,.932][f];g(.021,k,3.24,f===2?-.37:.018,c)}n(-1.226,2,-21.571+.1);for(let f of[1.32,1.58])y([f,K-.19,2],[f,K-.19,-21.571],.053,d.green);for(let f=0;f<8;f++){let k=-1.611-2.633*f;if(E(0,K-.392,k,4.561,.152,.12,d.steel,.36),E(0,K-.362,k,4.516,.082,.14,d.tile,.41),!(f%2))for(let c=0;c<6;c++){let S=k+W(.21,-1.7);t([-1.2,K-.21,k],[W(.94,1.811),K-.11,S],W(.511,1.016),14,c%2?d.cord:d.rust,W(.005,.019))}}function B(f,k,c,S,w=1,N=1){let G=.103*N*w,X=.121*N,Y=(oe,le)=>[f+oe*G*ce(S)-le*X*se(S),k+oe*G*se(S)+le*X*ce(S),c];H(Y(-1,-1),Y(1,-1),Y(1,1),Y(-1,1),55,.85)}for(let[f,k,c,S,w,N]of[[-.52,1.688,-21.167,-.313,.95,-1],[.224,1.32,-21.168,.41,.83],[.411,1.613,-21.159,.251,.94],[.005,1.66,-21.155,.197,.942],[-.424,.88,-21.168,-.25,1.13,-1],[.123,2.351,-21.107,.145,.83],[.915,1.558,-21.142,-.33,.79,-1],[.683,.847,-21.123,.042,.86],[-.766,1.794,-21.126,-.244,.865],[1.566,1.802,-8.768,-.14,.9],[-1.533,1.384,-14.875,-.413,.93,-1],[-1.686,1.55,-14.875,-.353,.934]]){let G=Xe(f);B(f,k,c<-20?Xe(f)<.01?-21.268:G<.318||k<1.261||k>2.246?-21.369:-21.394:c,S,N,w)}h(-.754,-3.45,.544),h(1.347,-12.297,-.87),u(-1.376,-4.107),u(.947,-6.18),b(1.393,-5.17,-.374),b(-1.208,-12.357,.166),b(1.309,-18.427,.618);for(let f=0;f<3;f++){let k=[-1.794,1.69,-1.785][f],c=[-7.03,-7.707,-19.385][f];M(k,c,f===0?1.817:1.13),Z(k,f===0?1.822:1.135,c,.118);for(let S of[-1,1])Z(k+.197*S,.005,c+.65,S*.35,.421,.37);a(k,c+.562,.862,68)}for(let[f,k,c,S]of[[-.67,-3.904,1.952,76],[1.658,-5.2,.83,41],[.57,-7.42,.97,44],[-1.28,-2.14,.795,88],[.67,-12.318,1.283,87],[-.641,-15.914,1.618,84],[1.207,-19.332,1.426,101]])a(f,k,c,S);t([-2.14,1.162,-2.574],[-1.814,.071,-2.762],.16),t([-1.814,.071,-2.762],[-.497,.019,-2.541],.053),E(-1.936,0,-2.523,.529,.711,.458,d.wood),F(-1.933,.851,-2.177,.263,.17,20,.174),F(-1.93,.426,-2.266,.385,.152,5),E(-1.936,.705,-2.52,.62,.055,.621,d.green);for(let f=0;f<6;f++)j(-1.87,.765+.0023*f,-2.387,.223,.171,d.folder,.86,W(.4,-.23));F(-1.945,1.486,-2.258,.431,.204,9),y([-1.94,.73,-2.348],[-1.94,1.499,-2.348],.012,d.steel),E(-1.945,1.387,-2.288,.434,.207,.04,d.steel);for(let f of[-8.721,-14.743,-21.184])R(1.948,.368,f,[[0,.112],[.641,.112],[.731,.036],[.83,.026]],d.blood,15),E(1.947,.786,f+.097,.153,.216,.038,d.folder),E(1.944,1.153,f,.212,.048,.077,d.steel),t([2.037,1.148,f],[1.84,.846,f+.043],.228,7,d.black,.014)}function me(){j(0,0,-5.7,ee*2+.1,17.4,d.wood,.82),j(0,K,-5.7,ee*2+.1,17.4,d.wall,.62),Q(U,ee*2,K);let _=-5.248;O(-2.135,3,_),O(2.135,3,-.93),o(-2.06,2.26,2.135,2.963,0,0,.839),O(2.135,-3.19,_),x(-1.912,-4.664,14),C(2.135,-4.099,he/2,30,!0),v(2.088,.017,1.181,he/2),E(0,2.54,_,8.52,K-2.51,.134,d.wall);for(let c of[-1,1])E(c*2.602,0,_,3.291,2.673,.168,d.wall),E(c*2.602,0,_,3.274,1.176,.181,d.wood,.68),E(c*2.602,1.183,_,3.291,.109,.212,d.wood,.64),i(c*(.894-.465*ce(1.5)),_-.473,.945,2.472,c*1.521,c===1?2:3);r(0,_+.012,1.93,2.482,.19,d.wood),F(0,2.847,_+.126,.887,.402,10),F(-1.573,1.728,_+.156,.684,.351,11),F(1.573,1.691,_+.127,.648,.335,14),O(-ee,_,U),O(ee,_,-5.674);for(let c=0;c<3;c++){let S=-6.799-c*2.941;o(S,2.254,ee,3.037,0,0,.752),O(ee,S-1.127,c===2?U:S-1.814)}for(let c=0;c<7;c++)E(0,K-.132,-1.47-c*2.064,8.417,.134,.126,d.wood,.51);for(let c=0;c<3;c++){g(-.15,-.73-1.821*c,K-.346,.015,c===1?.4:0);for(let S=0;S<2;S++)g(-1.657+S*3.306,-6.563-c*2.888,K-.259+c*.081,0,c===2&&S===0?.73:0)}for(let c=0;c<2;c++){let S=c?1.048:-.974;E(S,1.001,U+.124,2.04,1.311,.092,d.green,.46),F(S,1.676,U+.187,1.977,1.181,12+c)}E(0,1.001,U+.167,4.212,.076,.31,d.wood),E(-.924,1.105,U+.198,.22,.077,.152,d.black),E(.014,1.001,U+.151,.041,1.336,.08,d.wood);for(let c of[-2.034,2.071])E(c,.974,U+.151,.063,1.348,.08,d.wood);E(0,2.293,U+.144,4.17,.085,.083,d.wood),F(-1.6,2.849,U+.174,.439,.439,16),E(.061,2.637,U+.275,.071,.665,.044,d.wood,.58),E(.061,2.966,U+.281,.42,.073,.052,d.wood,.58),v(-3.13,U+.089,1.247),v(3.21,U+.092,1.254);for(let c=0;c<4;c++){let S=-7.342-1.283*c;for(let w of[-3,-1,1,3]){if(w===1&&c===0)continue;let N=w*.813+.162;if(w===-1&&c===2){D(N-.302,S+.618,.739);continue}I(N,S,w===3&&c===3?.22:W(-.05,.05),V([0,1,0,2])),!(w===1&&c===2)&&D(N+W(.13,-.089),S+.463,W(-.25,.25))}}E(-.86,.008,-12.693,2.304,.79,.836,d.wood,.75),E(-.86,.806,-12.693,2.404,.091,.961,d.wood,.85),Z(-1.413,.913,-12.701,.199);for(let c=0;c<4;c++)E(-.341,.917+c*.055,-12.384,.291,.051,.23,c%2?d.box:d.leather,.77,d.folder,W(.262,-.233));let L=-1.05,B=-12.59;y([L,.88,B],[L,1.123,B],.042,d.black),y([L,1.123,B],[L+.117,1.427,B+.115],.017,d.steel),R(L+.117,1.312,B+.111,[[0,.127],[.183,.041],[.201,.029]],d.green,16),R(L+.117,1.282,B+.111,[[0,.012],[.057,.06]],d.lumen,8);for(let c=0;c<5;c++)M(-3.658,-8.544-c*.634,1.29),Z(-3.582,1.31,-8.566-c*.634,.23);D(.831,-3.282,-.65),D(1.443,-2.962,1.232),D(-1.857,-12.029,-.59);for(let c=0;c<3;c++)Z(-1.295,c*.374,-3.853,.167*c);for(let[c,S,w,N]of[[-.67,-3.904,1.371,44],[.71,-1.21,.922,27],[-.97,-7.42,.97,44],[-1.28,-2.14,.795,36],[.57,-11.888,.891,75],[1.68,-7.349,.837,65]])a(c,S,w,N);let f=1.469,k=-10.538;for(let c of[-1,1])for(let S of[-1,1]){let w=f+c*.23,N=k+S*.261;y([w,.062,N],[w,1.096,N],.022,d.steel),y([w-.02,.063,N],[w+.024,.063,N],.065,d.black)}for(let c of[.164,.764,1.014])E(f,c,k,.51,.07,.574,d.green,.61);E(f,1.098,k,.431,.155,.352,d.steel,.53);for(let c=0;c<11;c++)E(f-.132+c*.028,1.117,k+.18,.013,.105,.009,d.black,.42);y([f,1.182,k-.162],[f,1.182,k-.234],.081,d.chrome,15),t([f-.217,1.206,k],[f-.358,.044,k+.37],.214,15,d.cord)}return q?me():ie(),l.result()}var St,se,ce,uo,vo,U1,jt,Xe,go,he,Ve,q1=de(()=>{je();St={floor:1,wall:2,tile:3,rust:4,wood:5,steel:6,black:7,chrome:8,green:9,paint:10,unlit:11,tube:12,glow:13,chair:14,leather:15,box:16,blood:17,snow:18,window:19,bar:20,lumen:21,glass:22,tile2:23,cloth:24,cord:25,shiny:26,spark:27,folder:28,yellow:29},{sin:se,cos:ce,hypot:uo,sqrt:vo,max:U1,min:jt,abs:Xe,atan2:go,PI:he}=Math,Ve=he*2});var we,C1,o1,O1,r1,G1,X1,V1,H1,W1=de(()=>{we=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
uniform float time,t,eye,night;
uniform int act;
uniform bool school;
uniform mat3 frame;
uniform vec3 position;
uniform vec2 focus,res;
uniform float blink,periscope;
const float farD=42.,nearD=.069;
const float bias=(farD+nearD)/(farD-nearD), offset=2.*nearD*farD/(farD-nearD);
float sq(float x){return x*x;}
vec2 sat(vec2 x){return clamp(x,vec2(0.),vec2(1.));}
float sat(float x){return clamp(x,.0,1.);}
float fall(vec3 d,float k){return k/(k+dot(d,d));}
float bell(float x){return exp(-sq(x));}
vec3 aperture(vec3 p){
   vec3 m=p;
   vec2 r=vec2(p.z-.642*p.x,p.y-.522*p.x);
   return vec3(r*vec2(.064,.209)+vec2(.595,-.289),-m.x*.138);
}
vec3 unproject(vec2 uv,float z){
    return position+frame*vec3((uv*2.-1.)/focus,1.)*z;
}
vec4 emit(vec3 p){
   vec3 q=transpose(frame)*(p-position);
   return vec4(q.xy*focus,q.z*bias-offset,q.z);
}
float linearize(float d){return offset/(bias-2.*d+1.);}
`,C1=we+`
layout(location=0) in vec3 P;
layout(location=1) in vec3 N;
layout(location=2) in vec2 S;
layout(location=3) in vec2 code;
out vec3 where,n;
out vec2 st;
flat out vec2 label;
void main(){
    where=P;n=N;st=S;label=code;
    if(act==1)gl_Position=vec4(aperture(P),1.);
    else gl_Position=emit(act==2?P*vec3(1.,-1.,1.):P);
}`,o1=`
uniform sampler2D shutters;
float pierced(vec3 p,float feather){
    vec3 q=aperture(p)*.5+.5;
    float a=texture(shutters,q.xy).r;
    return smoothstep(-.0001,feather+.00038,.00275+a-q.z);
}
float moon(vec3 p,vec3 norm){
   vec3 q=aperture(p+norm*.015)*.5+.5;
   float s=0.;
   for(int i=0;i<8;i++){
      float a=float(i)*2.399963;
      vec2 u=vec2(cos(a),sin(a));
      float r=sqrt((float(i)+1.)*.125);
      float v=texture(shutters,q.xy+u*r*vec2(.00065,.00232)).r;
      s+=smoothstep(-.0004,.0021,.00291+v-q.z);
   }
   return s*.125;
}
`,O1=we+o1+`
uniform sampler2D plaster,oxide,slabs,enamel,boards,signs,echo,noiseTex;
in vec3 where,n;
in vec2 st;
flat in vec2 label;
layout(location=0) out vec4 hdr;
float grain(vec2 p){return textureLod(noiseTex,p/512.,.63).r;}
vec3 arcLamp(vec3 base,vec3 norm,vec3 eyeD,vec3 v,vec3 tone,float r,float s){
    float d=1./(1.+r*dot(v,v));
    vec3 l=normalize(v);
    vec3 h=normalize(eyeD+l);
    float diffuse=max(0.,dot(norm,l));
    float spec=pow(max(0.,dot(norm,h)),25.+65.*s);
    return tone*d*(base*(diffuse*.779+.221)+spec*s*1.94);
}
void main(){
   int m=int(label.x+.5);
   float state=label.y;
   if(act==1){if(m==19||m==22||m==12||m==13||m==27||m==55)discard;hdr=vec4(0.);return;}
   if(act==2&&where.y<.024)discard;
   vec3 p=where;
   vec3 V=position-p;
   float dist=length(V);
   vec3 v=normalize(V);
   vec3 N=dot(v,n)<0.?-n:n;
   vec3 flatN=N;
   vec3 alb=vec3(.445),self=vec3(0.);
   float gloss=.15,rough=1.,leak=0.;
   float east=school?(where.z<-5.274?4.21:2.135):2.28;
   vec2 uv=abs(N.y)>.672?p.xz:abs(N.x)>.67?p.zy:p.xy;
   vec2 r=uv*.433;
   if(abs(N.y)>.68)r=vec2(p.z,p.x)*.471;
   vec3 a=texture(plaster,r*.634).rgb,b=texture(oxide,r*1.63).rgb;
   vec3 mat=a;
   float lum=state+.251;
   float scatter=grain(uv*385.);
   float contact=sat(p.y*4.);
   float mold=sat(.6*(a.r*2.15-.12)+.412*b.r);
   if(m==1||m==23){
      bool tile=m==23;
      mat=texture(slabs,p.xz*.691).rgb;
      float joint=1.-.172*mod(floor(p.x*2.764)+floor(p.z*2.764),2.);
      alb=mix(vec3(.368,.382,.362),vec3(.32,.273,.186),a.r*.45)*joint;
      gloss=.63;
   }else if(m==2){
      mat=a;
      alb=vec3(.654,.665,.595)*mix(vec3(.62,.711,.516),vec3(1.),smoothstep(1.281,1.319,p.y+a.r*.038));
      if(p.y>3.329)alb=vec3(.33,.352,.351);
      if(!school&&abs(p.y-1.534)<.018)alb*=.25;
      gloss=.12;
   }else if(m==3){
      mat=texture(enamel,r*1.641).rgb;
      alb=school?vec3(.193,.143,.098):vec3(.212,.33,.324);
      if(!school&&abs(p.y-.617)<.111)alb*=.52;
      gloss=.707;
   }else if(m==4){
      mat=b;
      alb=mix(vec3(.253,.136,.092),vec3(.133,.213,.197),smoothstep(.42,.68,b.r));
      gloss=.349;
   }else if(m==5||m==14){
      mat=texture(boards,r*vec2(1.144,.64)).rgb;
      alb=vec3(.32,.202,.097)*1.193;
      gloss=.435;
   }else if(m==6||m==20||m==26){
      mat=b;
      alb=vec3(.266,.267,.241)*1.19;
      gloss=.784;
   }else if(m==7||m==25||m==11){
      alb=vec3(m==11?.003:.069);mat=vec3(.46,.51,.5);
      gloss=m==11?.001:.16;
   }else if(m==8){
      mat=vec3(.695,.489,.51);
      alb=vec3(.358,.355,.318);
      gloss=1.;
   }else if(m==9){
      alb=vec3(.119,.241,.212);
      mat=mix(a,b,.62);
      gloss=.579;
   }else if(m==10||m==24){
      alb=vec3(.732,.714,.631);
      if(m==24)alb*=.774;
      mat=m==24?a:b;
      gloss=m==24?.09:.417;
   }else if(m==12||m==21||m==13){
      float e=m==12?(state<.5?blink:.956):1.;
      self=(m==12?vec3(.807,1.,.945):vec3(1.,.534,.168))*e*1.834;
      alb=vec3(.884,.863,.79);mat=vec3(.51);
      leak=e;gloss=.62;
   }else if(m==15){
      alb=vec3(.125,.111,.068);
      mat=mix(b,vec3(.537,.5,.5),.44);
      gloss=.659;
   }else if(m==16||m==28){
      alb=m==16?vec3(.566,.413,.225):vec3(.652,.553,.372);
      gloss=.043;
   }else if(m==17){
      alb=vec3(.564,.057,.023);
      mat=b;gloss=.466;
   }else if(m==19){
      float stained=.273+.761*a.r*b.r;
      self=vec3(.539,.769,.89)*stained;
      leak=stained;
      gloss=.01;alb=vec3(.677);
   }else if(m==22){
      mat=b;
      alb=vec3(.097,.109,.106);gloss=.533;
      if(school&&p.z<-4.)self=vec3(.14,.178,.208)*a.r;
   }else if(m>=40){
      int d=m-40;
      vec2 slot=vec2(d%4,d/4);
      vec2 uv2=(slot+.007+sat(vec2(st.x,1.-st.y))*.986)*vec2(.25,.125);
      vec4 l=texture(signs,uv2,-.48);
      if(l.a<.5)discard;
      if(d==12||d==13){
         vec3 latent=texture(signs,uv2+vec2(0.,d==12?-.375:-.125)+vec2(d==12?.5:-.25,0.),-.45).rgb;
         l.rgb=mix(l.rgb,latent,night);
         self=latent*night*.304;
      }
      if(d==15){if(night<.05)discard; l.rgb*=night*(.219+.131*scatter+.244*a.r); self=l.rgb*(.61+.28*b.r+.27*scatter)*night;}
      mat=a;alb=l.rgb*.895+.034;
      if(d==0){self=l.rgb*vec3(1.264,.68,.408);leak=self.r;}
      if(d==20)alb*=1.24;
      gloss=.213;
   }
   lum*=clamp(.19+1.38*mat.r,.17,1.26);
   alb*=lum*(.96+.084*scatter)*(.588+.409*mold);
   if(m==8||m==12||m>=40)alb*=1.28; if(m==44||m==40)alb*=1.-.42*night;
   if(school&&p.z>=-5.3)alb*=1.226;
   vec3 T=abs(N.x)>.67?vec3(0.,0.,1.):vec3(1.,0.,0.);
   vec3 B=abs(N.y)>.682?vec3(0.,0.,1.):vec3(0.,1.,0.);
   N=normalize(N+(.14+.24*float(m==2||m==5))*(T*(mat.g-.5)+B*(mat.b-.5)));
   float ao=1.-.403*bell((east-abs(p.x))/.251);
   if(abs(n.y)<.69)ao*=1.-.51*bell(p.y/.242);
   // Свет от окон и вспышки стартера. Поверхности за стёклами не усиливают отражение.
   vec3 key=normalize(vec3(1.,.522,.642));
   float sun=moon(p,flatN);
   float solar=max(0.,dot(N,key));
   vec3 h=normalize(v+key);
   float shine=pow(max(0.,dot(h,N)),28.+gloss*118.)*gloss;
   vec3 cold=vec3(.617,.81,1.27);
   vec3 l=alb*(vec3(.173,.21,.231)+vec3(.031,.088,.153)*sat(N.x));
   l+=cold*(.493+.62*mold)*sun*(alb*(1.646*solar+.088)+shine*2.86);
   float reach=0.;
   if(school){
      l+=arcLamp(alb,N,v,vec3(-1.653,3.019,-12.31)-p,vec3(.721,1.,1.22),.243,gloss);
      l+=arcLamp(alb,N,v,vec3(-.92,1.301,-12.49)-p,vec3(2.932,1.26,.322),1.713,gloss);
      l+=arcLamp(alb,N,v,vec3(-.15,3.132,-2.548)-p,vec3(.867,1.04,1.327)*blink,.332,gloss);
      l+=arcLamp(alb,N,v,vec3(1.29,1.942,-9.285)-p,vec3(.359,.493,.811),.583,gloss);
   }else{
      l+=arcLamp(alb,N,v,vec3(.021,3.157,-4.86)-p,vec3(.824,1.144,1.017),.241,gloss);
      l+=arcLamp(alb,N,v,vec3(.04,3.21,-10.95)-p,vec3(.681,1.,.991)*blink,.414,gloss);
      l+=arcLamp(alb,N,v,vec3(.045,3.194,-17.044)-p,vec3(.71,.95,1.),.278,gloss);
      l+=arcLamp(alb,N,v,vec3(.031,2.77,-14.5)-p,vec3(1.47,.182,.056),.831,gloss);
      l+=arcLamp(alb,N,v,vec3(.049,2.632,-20.873)-p,vec3(1.693,.184,.073),.91,gloss);
   }
   float spot=pow(max(0.,dot(-v,frame[2])),4.63);
   float front=max(.14,dot(N,v));
   float beam=.42*spot*fall(V,3.619);
   l+=alb*front*vec3(beam);
   l*=ao;
   if(act==0&&p.y<.014&&(m==1||m==5)){
      float puddle=smoothstep(.119,.477,a.r*(.667+.568*b.r));
      vec2 off=(mat.gb-.5)*vec2(.141,.251)+(a.gb-.5)*.056;
      vec2 q=gl_FragCoord.xy/res;
      vec3 room=texture(echo,sat(q+off)).rgb;
      float fresnel=(.59+.46*gloss)*pow(1.-max(0.,v.y),1.95);
      l+=room*fresnel*puddle*(school?.54:1.34);
   }
   if(night>.0){
     float ir=spot*(.25+3.586*fall(V,10.43))*front*front;
     float area=dot(alb,vec3(.318,.505,.177));
     float intensity=dot(l,vec3(.293,.498,.209))*.632+(ir*.5+.193)*area+.071*ir;
     intensity+=gloss*pow(max(0.,front),28.)*.372*ir;
     l=mix(l,vec3(intensity*.955),night);
     self=mix(self,vec3(dot(self,vec3(.394,.382,.224))),night);
   }
   vec3 col=l+self;
   float atmosphere=1.-exp2(-.033*dist);
   col=mix(col,vec3(.128,.165,.173),atmosphere);
   hdr=vec4(col,leak);
}
`,r1=we+`
out vec2 st;
void main(){
 vec2 uv=vec2((gl_VertexID<<1)&2,gl_VertexID&2);
 st=uv;gl_Position=vec4(uv*2.-1.,0.,1.);
}`,G1=we+`
in vec2 st;
uniform sampler2D pic;
uniform vec2 axis;
out vec4 warm;
void main(){
  vec4 c=vec4(0.);
  float count=0.;
  for(int j=-7;j<=7;j++){
    float s=float(j);
    vec4 bounce=texture(pic,sat(st+axis*s));
    float l=exp(-s*s/33.);
    if(act==3){
       float threshold=mix(.364,.54,night);
       float hi=max(max(bounce.g,bounce.r),bounce.b);
       bounce*=smoothstep(threshold,.91,hi)*.395+.735*bounce.a;
    }
    c+=l*bounce;count+=l;
  }
  warm=c/count;
}`,X1=we+o1+`
in vec2 st;
uniform sampler2D pic,zBuffer,noiseTex,haloTex;
uniform float error,shadeRing,dolly;
out vec4 color;
float noise(vec2 p){return textureLod(noiseTex,p/512.,.0).r;}
float ztest(vec2 uv){return linearize(textureLod(zBuffer,sat(uv),.0).r);}
float atmosphere(vec3 p,float uv,float d){
   vec3 v=p-position;
   float amt=0.;
   for(int i=0;i<11;i++){
       vec3 q=position+v*((float(i)+uv)/11.);
       amt+=pierced(q,.0)*.091;
   }
   return amt*(1.-exp2(-.217*d));
}
float lum(vec3 c){return dot(c,vec3(.247,.661,.092));}
float ambient(vec3 p,vec2 v,float d,float r){
   // Контактные тени по соседним поверхностям, без запечённых силуэтов.
   vec3 N=normalize(cross(dFdx(p),dFdy(p)));
   N*=sign(dot(position-p,N));
   float ao=0.;
   vec2 axis=vec2(cos(r),sin(r));
   float rad=min(.093,.183*focus.y/max(.5,d));
   float strength=mix(.035,.153,sat(d*.095));
   for(int j=0;j<13;j++){
       vec2 q=sat(v+axis*vec2(res.y/res.x,1.)*rad*(.09+float(j)*.074));
       vec3 b=unproject(q,ztest(q));
       vec3 y=b-p;
       float a=length(y);
       float mask=smoothstep(.001,.037,a)*(1.-smoothstep(.06,.597,a));
       ao+=mask*max(0.,dot(N,y/max(.0001,a))-.076);
       axis=mat2(-.73737,.67549,-.67549,-.73737)*axis;
   }
   return max(.34,1.-ao*.165);
}
void main(){
   vec2 dims=vec2(res.x/res.y,1.);
   vec2 q=st-.5,rr=q*dims;
   float tm=floor(time*26.);
   float n=noise(gl_FragCoord.xy+tm*vec2(67.,173.));
   float n2=noise(gl_FragCoord.xy*.713-tm*vec2(209.,49.));
   float g=(n+n2-1.);
   float tape=noise(vec2(322.,floor(st.y*119.)-tm*4.169))-.5;
   float drop=error*(.161+.28*tape)*bell((st.y-fract(time*.84))/.134);
   vec2 v=q*(1.-.139*(.499-dot(q,q)))+.5;
   v.x+=tape*.0032*error+.056*drop;
   vec2 sm=vec2(.00076,0.)*(.44+dot(rr,rr)*1.41+abs(drop)*95.);
   vec4 c=texture(pic,v);
   vec3 rgb=vec3(texture(pic,sat(v+sm)).r,c.g,texture(pic,sat(v-sm)).b);
   float d=ztest(v);
   vec3 world=unproject(v,d);
   float moire=cos(3.141592*floor(gl_FragCoord.y)+time*.46);
   float mask=ambient(world,v,d,n*6.28);
   vec3 bright=texture(haloTex,v).rgb;
   float m=atmosphere(world,n,d);
   float edge=dot(q,q);
   float slit=1.-.614*smoothstep(.053,.452,edge);
   float hot=1.-min(1.,dot(rr,rr)*1.188);
   rgb=rgb*mask+(bright*1.257+vec3(.145,.213,.233)*m)*(.728+.16*night);
   float gain=1.061+.11*blink+eye;
   vec3 film=vec3(.072,.095,.102);
   vec3 natural=max(vec3(.002,.003,.004),rgb*gain-vec3(.036,.039,.037));
   natural=natural*(1.153+.11*blink)/(natural+.732);
   natural=mix(vec3(lum(natural)),natural,1.016);
   float value=lum(rgb)+g*.076;
   float a=1.-exp(-1.526*max(.001,value+.034));
   vec3 phosphor=mix(vec3(.016,.054,.038),vec3(.626,.818,.596),a);
   phosphor+=vec3(.389,.283,.44)*smoothstep(.61,.96,a);
   vec3 result=mix(natural,phosphor,night);
   float dust=textureLod(noiseTex,fract((st+.056*vec2(.41,.90))*.72),1.25).g;
   result*=slit;
   result+=bright*(.049*slit);
   result+=(.039+.047*night+.06*error)*g+.019*tape+.007*moire+(.022*dust-.011);
   result+=vec3(.747,.897,.625)*max(0.,drop)*(.14+n*.437);
   result*=1.-shadeRing;
   color=vec4(result,1.);
}
`,V1=we+o1+`
out vec2 glow;
float dice(float n){
  return fract((n*.07117+.271)*fract(n*.351213+.94));
}
void main(){
    float n=float(gl_VertexID)+1.;
    vec3 a=vec3(dice(n+75.),dice(n+175.),dice(n+330.));
    float size=dice(n+535.);
    float x=(a.x-.5)*4.078+.24*sin(time*.78+n*1.115);
    float z=1.77-a.z*(school?15.8:23.1)+.15*sin(time*.883+n);
    float y=3.315*fract(a.y-time*(.002+.014*dice(n+975.)))+.049*cos(.748*time+.3*n);
    vec3 p=vec3(x,y,z);vec4 r=emit(p);
    float d=max(.04,r.w);
    float near=1.-smoothstep(.55,2.411,d);
    float bloom=(.241+size*.84)*near;
    float amount=dot(normalize(p-position),frame[2]);
    float key=moon(p,vec3(.0));
    float hot=key*.276+.029+night*pow(max(0.,amount),7.3)*.153;
    float flow=smoothstep(.22,.563,d)*smoothstep(.086,.435,y)*(1.-smoothstep(3.,7.219,d));
    glow=vec2(hot*mix(.214,1.,size)*flow/(.885+2.036*bloom),bloom);
    gl_PointSize=clamp(1.113+res.y*.563*focus.y*(.00304*size+.00816*bloom)/max(.329,d),1.,29.);
    gl_Position=r;
}`,H1=we+`
in vec2 glow;
out vec4 hdr;
void main(){
    float u=length(gl_PointCoord-.5)*2.;
    float s=(1.-smoothstep(.56,1.,u))*mix(1.-u*.73,1.,glow.y);
    hdr=vec4(vec3(.813,.91,.934)*glow.x*s,0.);
}`});var M1={};Re(M1,{cameraView:()=>Z1,projector:()=>Bt});function Z1(q,l,E,T){let{position:e,zoom:R,yaw:j,pitch:W,fix:V,heat:J=0}=T,z=e*$1*(E?21:34),re=ge(e*$1),d=E?.85-10.601*e:1.101-19.001*e,$=(E?.42*ge(e*6.459+.27)-.43:.417*ge(e*7.017+.46)-.012)+.034*ge(z)*re,H=(E?1.347:1.435)+.127*ge(7*e+.2)-.024*ge(z*2)*re-.17*K1(e,.852,1),F=Ft(E?-.071:-.207,E?.021:.116,K1(e,.018,.381))+.073*ge(11*e+1.084)+j,te=E?1.089:1.122,ee=1/Lt(te*.5)*R*Q1(1.37,J1(.662,q/l/1.53)),K=-.052+.051*ge(14*e+.291)+W,U=.009*He(z-.102)+.0151*ge(z*.311)+.022*ge(e*7.8-.22)-.023*V,A=He(F),P=ge(F),Q=He(K),y=ge(K),t=He(U),r=ge(U),i=[A,0,P],m=[-P*y,Q,A*y],p=[P*Q,y,-A*Q],g=i.map((o,a)=>o*t+r*m[a]),n=m.map((o,a)=>o*t-r*i[a]);return{frame:[...g,...n,...p],focus:[ee*l/q,ee],position:[$,H,d]}}function Bt(q,l,E,T){let e=q.getContext("webgl2",{alpha:!1,antialias:!1,premultipliedAlpha:!1,depth:!1});if(!e)return;let R=e.FRAMEBUFFER,j=e.TEXTURE_2D,W=e.COLOR_BUFFER_BIT,V=e.DEPTH_BUFFER_BIT,J=[],z=[],re=[];function d(s,h){let u=e.createProgram();for(let[x,I]of[[e.VERTEX_SHADER,s],[e.FRAGMENT_SHADER,h]]){let D=e.createShader(x);if(e.shaderSource(D,I),e.compileShader(D),!e.getShaderParameter(D,e.COMPILE_STATUS))throw Error(e.getShaderInfoLog(D));e.attachShader(u,D),e.deleteShader(D)}if(e.linkProgram(u),!e.getProgramParameter(u,e.LINK_STATUS))throw Error(e.getProgramInfoLog(u));let b={};e.useProgram(u);for(let x=0;x<e.getProgramParameter(u,e.ACTIVE_UNIFORMS);x++){let I=e.getActiveUniform(u,x).name;b[I]=e.getUniformLocation(u,I),z1.includes(I)&&e.uniform1i(b[I],z1.indexOf(I))}return re.push(u),{prog:u,u:b}}let $=d(C1,O1),H=d(r1,G1),F=d(r1,X1),te=d(V1,H1),ee=(s,h)=>{e.activeTexture(e.TEXTURE0+s),e.bindTexture(j,h)};E.concat(null).forEach((s,h)=>{let u=e.createTexture();if(J.push(u),ee(h,u),s)e.texImage2D(j,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,s);else{let b=Uint8Array.from({length:524288},()=>Math.random()*256);e.texImage2D(j,0,e.RG8,512,512,0,e.RG,e.UNSIGNED_BYTE,b)}e.generateMipmap(j),e.texParameteri(j,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(j,e.TEXTURE_MAG_FILTER,e.LINEAR);for(let b of[e.TEXTURE_WRAP_S,e.TEXTURE_WRAP_T])e.texParameteri(j,b,e.REPEAT)});let K=e.createBuffer(),U=B1(l),A=e.createVertexArray(),P=U.length/10;e.bindVertexArray(A),e.bindBuffer(e.ARRAY_BUFFER,K),e.bufferData(e.ARRAY_BUFFER,U,e.STATIC_DRAW),[[3,0],[3,12],[2,24],[2,32]].forEach(([s,h],u)=>{e.enableVertexAttribArray(u),e.vertexAttribPointer(u,s,e.FLOAT,!1,40,h)}),e.bindVertexArray(null);function Q(s,h,u=0){let b=e.createFramebuffer();e.bindFramebuffer(R,b);function x(O){let Z=e.createTexture();ee(13,Z);let M=O?e.NEAREST:e.LINEAR;e.texImage2D(j,0,O?e.DEPTH_COMPONENT24:e.RGBA8,s,h,0,O?e.DEPTH_COMPONENT:e.RGBA,O?e.UNSIGNED_INT:e.UNSIGNED_BYTE,null);for(let ie of[e.TEXTURE_MIN_FILTER,e.TEXTURE_MAG_FILTER])e.texParameteri(j,ie,M);for(let ie of[e.TEXTURE_WRAP_S,e.TEXTURE_WRAP_T])e.texParameteri(j,ie,e.CLAMP_TO_EDGE);return e.framebufferTexture2D(R,O?e.DEPTH_ATTACHMENT:e.COLOR_ATTACHMENT0,j,Z,0),Z}let I=u!==1?x(!1):null,D=u?x(!0):null;if(u===1&&(e.drawBuffers([e.NONE]),e.readBuffer(e.NONE)),e.checkFramebufferStatus(R)!==e.FRAMEBUFFER_COMPLETE)throw Error("Кадр видоискателя");e.bindFramebuffer(R,null),ee(13,null);let C={f:b,col:I,dep:D,w:s,h};return z.push(C),C}let y=({f:s,w:h,h:u})=>{e.bindFramebuffer(R,s),e.viewport(0,0,h,u)},t=s=>{for(let h of["col","dep"])s[h]&&e.deleteTexture(s[h]);e.deleteFramebuffer(s.f)},r=Q(3072,1024,1),i,m,p;function g(s,h){z.splice(1).forEach(t),i=Q(s,h,2),m=Q(We(s*.511),We(h*.511),2),p=[0,1].map(u=>Q(We(s*.248),We(h*.248)))}function n(s,h,u){let{u:b,prog:x}=s;e.useProgram(x),e.uniform2f(b.res??null,q.width,q.height),e.uniform1i(b.school??null,Number(l));let I={t:u.position,time:u.noise,night:u.night,eye:u.stop||0,act:h,blink:1-.63*Y1(-(((u.position-.369)*76)**2))-.43*Y1(-(((u.position-.638)*123)**2)),error:u.scan||0,shadeRing:u.fade||0};for(let[D,C]of Object.entries(I))b[D]&&(D==="act"?e.uniform1i(b[D],C):e.uniform1f(b[D],C));if(b.frame){let{position:D,frame:C,focus:O}=Z1(q.width,q.height,l,u);e.uniform3fv(b.position,D),e.uniform2fv(b.focus,O),e.uniformMatrix3fv(b.frame,!1,C)}}e.bindVertexArray(A),e.enable(e.DEPTH_TEST),y(r),e.useProgram($.prog),e.uniform1i($.u.act,1),e.clear(V),e.drawArrays(e.TRIANGLES,0,P),e.bindVertexArray(null);let o,a;function v(s){let{width:h,height:u}=q;(o!==h||a!==u)&&(g(h,u),o=h,a=u),e.enable(e.DEPTH_TEST),e.bindVertexArray(A),ee(7,r.dep),ee(8,null),ee(9,null),ee(10,null),ee(11,null),y(m),n($,2,s),e.clear(W|V),e.drawArrays(e.TRIANGLES,0,P),y(i),n($,0,s),ee(8,m.col),e.clear(W|V),e.drawArrays(e.TRIANGLES,0,P),e.bindVertexArray(null),e.enable(e.BLEND),e.blendFunc(e.ONE,e.ONE),e.depthMask(!1),n(te,0,s),e.drawArrays(e.POINTS,0,1494),e.disable(e.BLEND),e.depthMask(!0),e.disable(e.DEPTH_TEST);let b=0;for(let x of p)y(x),n(H,3+b,s),ee(9,b?p[0].col:i.col),e.uniform2f(H.u.axis,b?0:1/x.w,b?1/x.h:0),e.drawArrays(e.TRIANGLES,0,3),b++;e.bindFramebuffer(R,null),e.viewport(0,0,h,u),n(F,5,s),ee(9,i.col),ee(10,i.dep),ee(11,p[1].col),e.drawArrays(e.TRIANGLES,0,3)}return q.addEventListener("webglcontextlost",T),{draw:v,dispose(){q.removeEventListener("webglcontextlost",T),z.forEach(t),J.forEach(s=>e.deleteTexture(s)),re.forEach(s=>e.deleteProgram(s)),e.deleteVertexArray(A),e.deleteBuffer(K),e.getExtension("WEBGL_lose_context")?.loseContext()}}}var He,ge,Lt,We,Q1,J1,Y1,$1,Eo,Ft,Ut,K1,z1,et=de(()=>{q1();W1();({cos:He,sin:ge,tan:Lt,round:We,min:Q1,max:J1,exp:Y1,PI:$1,atan2:Eo}=Math),Ft=(q,l,E)=>q+(l-q)*E,Ut=(q,l=0,E=1)=>J1(l,Q1(q,E)),K1=(q,l,E)=>{let T=Ut((q-l)/(E-l));return T*T*(3-2*T)};z1=["plaster","oxide","slabs","enamel","boards","signs","noiseTex","shutters","echo","pic","zBuffer","haloTex"]});var a1,i1,tt,ot,l1,rt,at,it=de(()=>{a1=`
uniform vec2 origin;
uniform vec4 orbit; // cos yaw, sin yaw, cos pitch, sin pitch
uniform vec4 film; // focal/ratio, focal, x0, y0
uniform vec3 chair; // distance, target height, lift
uniform vec4 night; // seconds, scan front, district, tilt
const vec2 nf=vec2(69./63.,-396./63.);
const vec3 rightward=vec3(.736,0.,-.677);
const vec3 sun=vec3(-.521,.638,-.566);
const vec3 normalUp=vec3(0.,1.,0.);
const vec3 orange=vec3(1.,.477,.152);
float sat(float x){return clamp(x,0.,1.);}
float spike(float x){return exp(-x*x);}
mat3 viewspace(){
   vec4 r=orbit;
   vec3 v=vec3(-r.y,0.,r.x);
   return mat3(vec3(r.x,0.,r.y),-v*r.w+vec3(0.,r.z,0.),-v*r.z-vec3(0.,r.w,0.));
}
vec3 cam(){return vec3(0.,chair.y,0.)-chair.x*viewspace()[2];}
vec3 filmToLocal(vec3 p){
   return vec3(0.,chair.y,0.)+viewspace()*vec3(p.xy,p.z-chair.x);
}
vec4 lens(vec3 p){
   vec3 q=(p-vec3(0.,chair.y,0.))*viewspace()+vec3(0.,0.,chair.x);
   return vec4(film.xy*q.xy+film.zw*q.z,nf.x*q.z+nf.y,q.z);
}
vec3 sunspace(vec3 p){
   return vec3(dot(rightward,p)*.188,dot(cross(sun,rightward),p)*.174,-dot(sun,p)*.147);
}
float pulse(vec3 p){vec3 v=p-vec3(origin.x,0.,origin.y);return length(v*vec3(1.,.76,1.))+v.x*.11;}
`,i1=`#version 300 es
precision highp float;
precision highp int;
layout(location=0) in vec3 point;
layout(location=1) in vec3 axis;
layout(location=2) in vec4 attr;
out vec3 P;
out vec3 N;
out vec3 trace;
out vec2 uv;
flat out int type;
flat out float num;
uniform int layer;
${a1}
void main(){
   P=point;
   N=axis;
   type=int(attr.z+.5);
   num=attr.w;uv=attr.xy;
   if(type>3){
      float rise=chair.z;
      float gate=smoothstep(0.,1.,clamp(rise*1.47-.083*pulse(point),0.,1.));
      P.y=mix(-.164,point.y,gate);
   }
   trace=sunspace(P);
   if(layer==0)gl_Position=vec4(trace,1.);
   else if(layer==1)gl_Position=lens(vec3(P.x,-P.y,P.z));
   else gl_Position=lens(P);
}
`,tt=`#version 300 es
precision highp float;
precision highp int;
void main(){}
`,ot=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2DShadow;
uniform int layer;
uniform sampler2D passcard,chart,dust,mirror;
uniform sampler2DShadow shadow;
uniform vec2 screen;
uniform vec3 hands;
float pointerArm(vec2 loc,float phase,float reach,float width){
   vec2 dir=vec2(sin(phase),cos(phase));
   vec2 dist=loc-dir*clamp(dot(loc,dir),-.059,reach);
   return 1.-smoothstep(width,width+.016,length(dist));
}
in vec3 P;
in vec3 N;
in vec3 trace;
in vec2 uv;
flat in int type;
flat in float num;
layout(location=0) out vec4 coat;
layout(location=1) out vec4 relief;
${a1}
float hash(vec2 p){
 vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));
 q+=dot(q,q.yzx+33.33);
 return fract((q.x+q.y)*q.z);
}
float gn(vec2 p){return textureLod(dust,p/256.,0.).x;}
float occlusion(float lam){
 vec3 q=trace*.5+.5;
 q.z-=clamp(.00017+(.85-lam)*.00107,.00016,.0016);
 float light=0.;
 if(layer==1)return texture(shadow,q);
 const float d=.00062;
 light+=texture(shadow,q+vec3(d,-d*.2,0.));
 light+=texture(shadow,q+vec3(-d,d*.2,0.));
 light+=texture(shadow,q+vec3(-.2*d,-d,0.));
 light+=texture(shadow,q+vec3(.2*d,d,0.));
 return light*.25;
}
float dline(float x,float r){
 float t=clamp(fwidth(x)*.5,.00081,.14);
 return 1.-smoothstep(r-t,r+t,abs(x));
}
float edges(vec2 xy){
 vec2 fw=clamp(fwidth(xy),vec2(.004),vec2(.5));
 vec2 pos=abs(fract(xy+.5)-.5);
 return max(1.-smoothstep(0.,fw.x*1.1,pos.x),1.-smoothstep(0.,fw.y*1.1,pos.y));
}
vec3 colour(float v){
 return mix(vec3(1.,.448,.155),vec3(.656,.967,1.),smoothstep(.16,.98,v));
}
vec3 alloy(vec3 r,vec3 d,vec3 p,float fine){
   float g=gn(r.xy*4.+p.xz);
   vec3 a=mix(vec3(.036,.112,.149),vec3(.056,.149,.13),night.z);
   float top=sat(r.y);
   float sky=spike((r.y-.22)*5.3);
   vec3 ambient=mix(vec3(.006),a*.92,top+.2*sky);
   vec3 soft=vec3(.92,.986,1.)*(.74-.23*night.z);
   float u=dot(r,normalize(vec3(-.422,.46,-.8)));
   float v=dot(r,normalize(vec3(1.,.29,-.41)));
   float w=dot(r,normalize(vec3(-.67,.011,.66)));
   ambient+=soft*(pow(max(0.,u),17.)*.53+pow(max(0.,v),35.)*.55);
   ambient+=vec3(1.,.62,.28)*pow(max(0.,w),43.)*.854;
   ambient+=vec3(.89,.52,.38)*spike((r.y-.34)*33.)*.18;
   ambient+=vec3(.378,.879,1.)*spike((r.x-.2)*18.)*sat(.35-r.z)*.25;
   ambient*=.84+.33*g+fine*.27;
   return ambient;
}
vec3 water(vec2 q,float t,out float ripple){
  vec2 p=q*vec2(9.2,56.);
  float m=gn(p+vec2(t,.44*t))-.5;
  float a=gn(p*.43-t*.19);
  float b=gn(p*1.71+t*.42);
  vec2 ref=vec2(.0086*m+.004*(b-.5),(.0041+.021*a)*(b-.43)+m*.014);
  ripple=m*(a+.12)+b*.29;
  vec3 c=texture(mirror,gl_FragCoord.xy/screen+ref).rgb;
  return c*(.328+.73*smoothstep(.13,.79,max(c.b,c.r))+.217*a);
}
float wet(vec2 v,float t){
  vec2 p=v*8.6;
  float id=hash(floor(p));
  vec2 center=fract(p)-.5;
  float tm=fract(t*.49+id*4.);
  return step(.84,id)*(1.-tm)*spike((length(center)-tm*.51)*51.);
}
vec3 filaments(vec2 q,float n,out float line,out float gain){
 float px=type==26?.072:num>.45?.044:.051;
 float py=type==26?.146:type==20?.060:.057;
 vec2 p=q/vec2(px,py);
 vec2 f=fract(p),cell=floor(p);
 float point=hash(cell+vec2(floor(num*91.),floor(num*24.)));
 float stripe=hash(vec2(cell.x+17.,floor(num*72.)));
 float band=hash(vec2(cell.y,num*543.45));
 vec2 bar=abs(f-.5);
 float l=bar.x;
 float v=type==26?.199:type==20?.315:type==6?.351:.322;
 float fw=min(.37,.55*fwidth(p.x)),fh=min(.37,.55*fwidth(p.y));
 float x=1.-smoothstep(v-fw,v+fw,l);
 float y=1.-smoothstep(.302-fh,.302+fh,bar.y);
 if(type==20||type==26){
   float m=length((f-vec2(.5,.515))*vec2(.9,1.17));
   if(f.y>.51)y*=1.-smoothstep(.35-fh,.351+fh,m);
 }
 float profile=x*y;
 float on=smoothstep(.583,.777,point*.86+band*.266+stripe*.154);
 float groupId=hash(floor(cell/vec2(3.1,2.8))+num*64.1);
 line=profile;
 gain=on*profile*(.375+.777*smoothstep(.23,.71,groupId));
 vec3 color=colour(fract(stripe*.37+num*9.81+P.x*.024+P.z*.01));
 return color*(gain*(.43+point*.23+spike((band-.85)*5.)*.26));
}
void main(){
   if(P.y<.001&&type>3)discard;
   float t=night.x,arc=night.y;
   bool lab=night.z>.5;
   vec3 n=normalize(N);
   vec3 eye=cam();if(layer==1)eye.y=-eye.y;
   vec3 look=normalize(eye-P);
   float lam=max(dot(n,sun),0.);
   float shade=occlusion(lam);
   float fres=pow(sat(1.-abs(dot(n,look))),3.);
   vec3 local=P*vec3(23.,17.,19.);
   float fine=gn((P.xz+P.yy*.49)*411.)-.5;
   float patina=gn((P.xz+P.yy*.83)*17.7)-.5;
   float age=lab?.54:.16;
   float edge=gn((P.xz+P.yy*.77)*vec2(128.,49.));
   vec3 incident=reflect(-look,n);
   vec3 light=alloy(incident,look,P,fine);
   float rise=clamp(P.y*.391,.0,1.);
   float bounce=.061+.471*lam*shade+.073*n.y+.17*rise;
   bounce+=.21*sat(dot(n,normalize(vec3(.75,.24,.69))));
   vec3 base=mix(vec3(.61,.734,.815),vec3(.42,.62,.55),night.z);
   vec3 pigment=vec3(0.),spec=vec3(0.);
   vec3 paint=vec3(.47,.517,.591);
   float b=0.,g=.0,outline=.0;
   float fade=smoothstep(.0,.216,chair.z);
   float sweep=arc-pulse(P);
   float xray=smoothstep(-.29,.062,sweep);
   float rim=spike(sweep*11.);
   if(type==0){
      vec2 pt=vec2(P.x/8.56,P.z/5.40)+.5;
      vec3 id=texture(passcard,pt).rgb;
      vec3 grid=texture(chart,pt).rgb;
      vec3 paper=mix(id,grid,fade);
      float minEdge=max(abs(P.x)*.246,abs(P.z)*.395);
      bool inside=pt.x>.071&&pt.x<.929&&pt.y>.117&&pt.y<.884;
      float foil=smoothstep(.26,.74,paper.r);
      float hot=sat(1.24*paper.r-paper.b);
      float bevel=clamp((-dFdx(paper.r)*.43+dFdy(paper.r)*.29)/max(.01,fwidth(paper.r)+.11),-.52,.52);
      float w=spike((P.x-.54*P.z+2.24*look.x+.72*sin(t*.66))*1.27);
      vec3 gold=vec3(1.,.756,.443),chrome=vec3(.69,.93,1.05);
      pigment=paper*(.81+.21*shade-.083*fade+fine*.152);
      spec=light*(.31+foil*.537)+vec3(.08,.179,.18)*fres+mix(chrome,gold,hot)*(bevel*.526+(.24*w-.07)*foil);
      if(inside&&fade>0.){
         float ripple=0.;
         vec3 glass=water(P.xz,t,ripple);
         float tear=wet(P.xz,t);
         pigment=mix(pigment,paper*.466+glass,fade);
         spec=mix(spec,light*(.091+.671*abs(ripple))+.102*tear*base,fade);
      }
      b=foil*hot*.26;outline=edges(P.xz*3.)*.31;
   }else if(type<=3){
      pigment=type==2?vec3(.029,.072,.081):type==3?vec3(.21,.179,.075):vec3(.12,.16,.21);
      spec=light*(type==2?.51:1.06)+fres*base*.33;
   }else{
      if(type==6||type==7||type==20||type==26){
        vec3 lux=filaments(uv,(P.x+P.z)*.1875,g,b);
        // Оконные переплёты. У кромок стекло становится непрозрачным.
        float rim=smoothstep(.01,.03,min(uv.x,uv.y));
        pigment=lux*rim*(lab?.91:1.1);
        paint=mix(mix(base*.546,vec3(.416,.338,.291),sat(num*.57)),vec3(.043,.076,.097),g);
        paint+=.087*spike((fract(uv.x*7.1)-.5)*10.);
        b*=rim;
        if(lab){
           pigment=mix(pigment,pigment.r*vec3(1.051,.531,.114),.84);
           if(type==26){
              float brick=step(.866,fract(uv.x*18.4+floor(P.y*38.)*.5))*.158+step(.81,fract(P.y*38.))*.193;
              paint=mix(vec3(.51,.439,.335),paint,.42+g*.473)*(1.-brick);
              pigment=pigment*1.5*(.915+.167*sin(t*.916+P.z*39.))+g*vec3(.022,.121,.147);
           }
        }
        outline=max(g*.17,edges(vec2(uv.x*10.,uv.y*4.36))*.54);
      }else if(type==10||type==23||type==21){
         paint=vec3(.2,.39,.45);
         pigment=(type==23?vec3(1.3,.67,.22):type==21?vec3(1.02,1.25,1.45):vec3(.308,.792,1.))*(.81+.12*sin(t*2.+P.x*63.));
         b=(type==23?(lab?.749:.94):.937);outline=.49;
      }else if(type==11||type==25){
         pigment=(type==11?vec3(1.46,.051,.023):vec3(.017,.249,1.27))*(.16+.92*smoothstep(-.5,.6,sin(4.8*t+P.x*21.)));
         b=.74;outline=.98;
      }else if(type==18){
         vec2 loc=uv-.5;
         float radius=length(loc),v=atan(loc.x,loc.y);
         paint=vec3(.058,.092,.11);
         float fill=1.-smoothstep(.387,.419,radius);
         float rim=spike((radius-.457)*54.);
         float tick=step(.315,radius)*step(.81,cos(v*12.));
         float pointers=max(pointerArm(loc,hands.x,.196,.029),pointerArm(loc,hands.y,.296,.018));
         float second=pointerArm(loc,hands.z,.359,.009);
         float middle=1.-smoothstep(.045,.057,radius);
         float marks=max(max(pointers,middle),tick);
         pigment=vec3(.86,.764,.519)*(fill*(1.-marks)+.416*rim);
         pigment=mix(pigment,vec3(.55,.072,.019),second*.88);
         b=fill*.148+rim*.26;outline=rim;
      }else if(type==15){
         paint=vec3(.055,.084,.095);
         float side=sign(uv.y-.087);
         float lane=dline(uv.y-.087-side*.035,.013);
         float run=fract((uv.x+side*t*.37+P.x*.04)*1.53);
         float car=lane*spike((run-.5)*11.);
         float trace=dline(abs(uv.y-.087)-.072,.006);
         pigment=vec3(.84,.389,.091)*(.59*trace)+car*(side>0.?vec3(.996,.081,.014):vec3(.86,.95,1.02));
         b=max(.29*trace,car);outline=trace;
      }else if(type==12){
         paint=vec3(.105,.137,.163);
         outline=edges(P.xz*6.94)*.49;
      }else if(type==5){
         paint=vec3(.801,.521,.22);
         outline=.51;
      }else if(type==13){
         paint=vec3(.253,.294,.348);
         float bricks=fract((P.x+P.z)*9.01+floor(P.y*20.)*.49);
         paint*=1.-.32*step(.82,fract(P.y*20.))-.157*step(.84,bricks);
         outline=.152;
      }else if(type==9||type==17){
         paint=(lab?vec3(.22,.381,.31):vec3(.339,.373,.39))*max(.1,.87+age*patina);
         if(type==9)paint*=.71;
         outline=.104;
      }else if(type==19){
         paint=vec3(.102,.225,.196);
         outline=.273;
      }else if(type==4)paint=vec3(.038,.078,.086);
      else if(type==16)paint=vec3(.023,.059,.087);
      else if(type==24)paint=vec3(.663,.725,.653);
      else paint=vec3(.261,.343,.382);
      float reflectivity=(type==5?.79:type==8?.313:type==19?.047:.145);
      if(n.y>.88){
        float sleet=gn(P.xz*29.+t*.0017);
        paint*=.79+.25*sleet-.14*step(.841,fract(uv.y/.108));
        reflectivity+=.113*step(.739,sleet);
      }
      float exposure=.74+.29*shade+.047*rise;
      pigment+=paint*bounce*exposure*(1.+fine*.147+patina*.18)*vec3(.875,.99,1.075);
      pigment+=base*.11*lam*shade;
      spec=(light*reflectivity+base*fres*.141)*(1.+edge*.182);
      if(lab){
         float fill=max(dot(n,normalize(vec3(-.758,.697,.441))),.0);
         float roof=max(.15,n.y);
         float glow=spike((abs(P.x+.174)-.213)*7.)*spike((P.z-.874)*2.27)*spike((P.y-.39)*4.1);
         pigment+=vec3(.434,.642,.602)*(.061+fill*.231+roof*.041);
         pigment+=orange*glow*.24;
         pigment+=spike((P.y-.37)*6.71)*vec3(.037,.052,.059);
         spec+=vec3(.7,.812,.903)*(.36*fres*fill);
      }
      // Идущий вдоль берега свет патрульной машины
      vec3 drift=vec3(sin(t*.278)*3.11,.286,.144);
      float distanceTo=length(P-drift);
      if(!lab)pigment+=mix(vec3(.789,.056,.033),vec3(.022,.248,1.03),step(.05,sin(t*14.)))*spike(distanceTo*2.06)*.53;
   }
   vec3 col=pigment+spec;
   if(xray>0.||rim>.0){
      vec3 lineart=mix(vec3(.024,.118,.234),vec3(.094,.65,.861),outline);
      float horizontal=edges(vec2(P.y*3.1,P.y*.73));
      lineart=type<4?mix(pigment*.41+lineart*.22,lineart,outline):lineart*(1.-b*.46)+b*orange*1.056+base*(.021+.112*rise)+.076*(fres+horizontal);
      col=mix(col,lineart,xray*.977);
      col+=vec3(.348,.847,.966)*rim*(.44+.5*edge);
      b=max(b,rim*.67);
   }
   vec3 vision=(P-eye)*viewspace();
   float fadeBack=smoothstep(2.08,5.,vision.z-chair.x);
   col=mix(col,(lab?vec3(.132,.296,.253):vec3(.135,.272,.374)),fadeBack*.46);
   float bloom=max(b,max(max(col.r,col.b),col.g)-.55);
   coat=vec4(col,bloom);
   relief=vec4(normalize(n*viewspace())*.5+.5,min(1.,float(type+1)*.032));
}
`,l1=`#version 300 es
precision highp float;
precision highp int;
out vec2 st;
void main(){
   st=vec2(float((gl_VertexID<<1)&2),float(gl_VertexID&2));
   gl_Position=vec4(st*2.-1.,0.,1.);
}
`,rt=`#version 300 es
precision highp float;
precision highp int;
in vec2 st;
uniform vec2 spread;
uniform sampler2D light;
uniform int gate;
out vec4 glow;
vec4 sampleAt(float n){
 vec4 a=texture(light,st+spread*n);
 if(gate>0)return a;
 return vec4(a.rgb*a.a*a.a,1.);
}
void main(){
 glow=sampleAt(0.)*.172;
 glow+=(sampleAt(-1.3)+sampleAt(1.3))*.246;
 glow+=(sampleAt(-3.4)+sampleAt(3.4))*.125;
 glow+=(sampleAt(-5.46)+sampleAt(5.46))*.043;
}
`,at=`#version 300 es
precision highp float;
precision highp int;
in vec2 st;
uniform vec2 screen,hand;
uniform vec3 spotlight;
uniform sampler2D light,shape,north,dust,depth,wideBloom;
out vec4 colour;
${a1}
float gn(vec2 p){return textureLod(dust,p/256.,0.).x;}
vec2 line(vec2 p){return (p*2.-1.-film.zw)/film.xy;}
float readDepth(vec2 p){return nf.y/(textureLod(depth,p,0.).r*2.-1.-nf.x);}
vec3 view(vec2 p){return vec3(line(p),1.)*readDepth(p);}
float soil(vec3 d,vec3 n,vec2 uv){
   vec3 tangent=view(uv)-d;
   float r=dot(tangent,tangent);
   float samplePart=max(0.,dot(tangent,n)*inversesqrt(r+.00001)-.151);
   return samplePart/(1.+r*31.);
}
float shadow(vec3 q,vec3 n,float grain){
   float pixel=max(.00016*film.y,.064*film.y/q.z);
   vec2 d=vec2(screen.y/screen.x,1.);
   float occluder=0.;
   float t=6.283*grain;
   vec2 halfp=vec2(cos(t),sin(t));
   mat2 rot=mat2(-.737,.675,-.675,-.737);
   for(int k=0;k<12;k++){
      float v=float(k)*.08333333;
      halfp=rot*halfp;
      vec2 inc=halfp*pixel*(.213+v*v*2.7)*d;
      occluder+=soil(q,n,st+inc);
   }
   return min(.747,occluder*.126);
}
float streak(vec3 v,vec3 eye,float rayDist,float t){
   vec3 d=night.z<.5?normalize(vec3(.541*cos(t*.58),.68,-.571+.106*sin(t*.76))):normalize(vec3(-cos(t*.442),.112,sin(t*.442)));
   vec3 origin=spotlight;origin.y*=chair.z;
   vec3 start=eye-origin;
   float b=dot(v,d);
   float s=dot(d,start);
   float a=clamp((s-b*dot(start,v))/(1.-b*b+.000001),0.,3.);
   float q=clamp(b*a-dot(start,v),0.,rayDist);
   float size=.057+a*.097;
   float dist=length(start+v*q-d*a);
   return (spike(dist/(size*.65))+.41*spike(dist/size*2.4))*spike(a*(night.z<.5?.953:.641))*.75;
}
vec3 slate(vec2 p,vec3 ray,float t,float grain){
   float d=ray.y<-.001?min(200.,max(.1,(-.138-cam().y)/ray.y)):190.;
   vec3 hit=cam()+d*ray;
   vec2 mat=hit.xz;
   float near=dot(mat,mat);
   float scr=gn(mat*vec2(1.93,7.9)+119.+t*.017);
   float grey=.4*scr+.48*gn(mat*vec2(3.42,4.11))+.12*grain;
   vec2 delta=abs(mat)-vec2(4.25,2.68);
   float shadow=1.-smoothstep(-.06,.28,length(max(delta,vec2(0.))));
   vec2 dryM=mat+vec2(.16,.14);
   vec2 rim=abs(dryM)-vec2(4.19,2.63);
   float relief=1.-smoothstep(-.005,.075,length(max(rim,vec2(0.))));
   float soft=gn(vec2(p.x*1.3,p.y*2.6)*3.+t*.05);
   vec3 bg=mix(vec3(.012,.025,.053),vec3(.018,.064,.058),night.z);
   vec3 gleam=night.z<.5?vec3(.081,.175,.237):vec3(.129,.172,.158);
   vec3 lamp=vec3(.266,.107,.043);
   vec3 scene=bg+gleam*(.41+grey*.57)*spike((mat.x+4.)*.294)*spike((mat.y+3.9)*.281);
   scene+=lamp*(.31+grey*.74)*spike((mat.x-5.)*.511)*spike((mat.y-.73)*.181);
   float floor=gn(mat*vec2(.93,17.))*.36+gn(mat*.81)*.134+grey*.53;
   scene+=mix(.79,1.,grey)*gleam*.33*spike((p.x+.371)*.812);
   scene*=.64+floor*.57;
   float l=dot(reflect(ray,vec3(0.,1.,0.)),normalize(vec3(-.52,.64,-.81)));
   scene+=gleam*max(0.,l*l*l*l*l)*.482;
   scene*=1.-shadow*.62;
   scene*=1.-relief*.72;
   vec3 wall=mix(bg,gleam,smoothstep(.538,1.33,p.y)*(.21+soft*.53));
   scene=mix(scene,wall,smoothstep(6.,23.,d-chair.x));
   return scene;
}
void main(){
 float t=night.x;
 vec3 pos=view(st);
 vec3 ray=normalize(viewspace()*vec3(line(st),1.));
 vec3 obj=filmToLocal(pos);
 vec4 info=textureLod(shape,st,0.);
 float grain=gn(gl_FragCoord.xy)-.5;
 vec3 col=vec3(0.);
 if(pos.z>62.){
   col=slate(st,ray,t,grain+.5);
 }else{
   vec3 normal=normalize(2.*info.xyz-1.);
   vec4 asset=texture(light,st);
   float ao=shadow(pos,normal,grain);
   col=asset.rgb*(1.-ao*(1.-asset.a*.83));
   float fog=clamp((pos.z-chair.x+2.)*.017,0.,.25);
   col+=mix(vec3(.18,.346,.433),vec3(.21,.375,.292),night.z)*fog;
   float edge=0.;
   vec2 lensPixel=vec2(1.)/screen;
   vec3 diffuse=vec3(0.);
   for(int k=0;k<4;k++){
      vec2 o=vec2(k==0?1.:k==1?-1.:0.,k==2?-1.:k==3?1.:0.)*lensPixel;
      vec3 near=textureLod(shape,st+o,0.).rgb;
      diffuse+=texture(light,st+o*.67).rgb;
      edge=max(edge,min(1.,length(info.xyz-near)*1.17+abs(readDepth(st+o)-pos.z)*.67));
   }
   col=mix(col,diffuse*.25,edge*.27);
   float xray=smoothstep(-.29,.07,night.y-pulse(obj));
   col+=vec3(.382,.77,1.)*edge*(xray*.352+.024*max(info.z-.17,0.));
 }
 float rayDist=length(pos);
 float cone=streak(ray,cam(),rayDist,t)*smoothstep(.85,1.,chair.z);
 vec3 lantern=mix(vec3(.477,.9,1.11),vec3(.956,.657,.314),night.z);
 col+=cone*lantern*(.66+gn(st*vec2(97.,64.)+t*7.)*.24);
 vec3 haze=texture(north,st).rgb*1.948+texture(wideBloom,st).rgb*2.479;
 col+=haze*(1.-col*.28);
 // Короткая зона резкости при больших углах. Не размываем гравировку плоского пропуска.
 float tilt=abs(pos.z-chair.x-.242);
 float lens=night.w*smoothstep(2.45,5.6,tilt);
 if(lens>.01&&pos.z<65.){
    vec2 stepSize=vec2(1./screen)*lens*1.82;
    vec3 blur=vec3(0.);
    for(int i=0;i<6;i++){
       vec2 q=vec2(cos(float(i)*1.047),sin(float(i)*1.047));
       vec4 u=texture(light,st+stepSize*q);
       blur+=u.rgb;
    }
    col=mix(col,blur/6.+haze,.63*lens);
 }
 // Полоса тумана висит над доками на высоте первого этажа.
 if(chair.z>.47&&ray.y<-.01){
    vec3 eye=cam();
    float h=(.36-eye.y)/ray.y;
    vec3 bank=eye+ray*h;
    float f=smoothstep(-.31,.81,rayDist-h);
    float inside=spike(length(bank.xz*vec2(.236,.497)));
    float cell=gn(bank.xz*vec2(2.49,3.26)+vec2(t*.38,t*.127));
    float frost=smoothstep(.414,.829,cell*.491+.266*gn(bank.xz*4.936-t*.194)+gn(bank.xz*.874)*.243);
    col+=mix(vec3(.16,.297,.381),vec3(.277,.36,.396),night.z)*(.42+.58*night.z)*inside*f*frost*(1.-smoothstep(0.,2.,night.y))*.527;
 }
 // Резкость в средних тонах, лёгкий тёплый блик с правой стороны.
 float strength=1.-.232*dot(st-.5,st-.5);
 col=col*strength;
 col=mix(col,smoothstep(0.,1.,col),.24);
 col+=vec3(.08,.18,.233)*spike(length((st-hand)*vec2(screen.x/screen.y,1.))/.19)*.153;
 col+=grain*.023;
 colour=vec4(col,1.);
}
`});var ct={};Re(ct,{aperture:()=>Ct,project:()=>st});function st(q,l,E){let{yaw:T,pitch:e,lift:R,zoom:j,xShift:W=0,yShift:V=0}=E,J=n1(T),z=lt(T),re=n1(e),d=lt(e),$=q.center[1]*R,H=14.5,F=nt(2*l/(12.33-.93*(1-R)),2/(7.01-.91*(1-R)))*H*j,te=-$*(1-re)-.43*(1-R)*n1(e)+.28*R;return{orbit:[J,z,re,d],chair:[H,$,R],film:[F/l,F,W,V+F*te/H]}}function Ct(q,l,E,T){let e=q.getContext("webgl2",{antialias:!1,alpha:!1,stencil:!1,depth:!1,powerPreference:"high-performance"});if(!e)return null;let R=e.VERTEX_SHADER,j=e.FRAGMENT_SHADER,W=e.getUniformLocation.bind(e),V=e.TEXTURE_2D,J=e.FRAMEBUFFER,z=e.createVertexArray(),re=e.createBuffer(),d=[],$=[],H=[],F=l.geometry;e.bindVertexArray(z),e.bindBuffer(e.ARRAY_BUFFER,re),e.bufferData(e.ARRAY_BUFFER,F,e.STATIC_DRAW);for(let f=0;f<3;f++)e.enableVertexAttribArray(f),e.vertexAttribPointer(f,f===2?4:3,e.FLOAT,!1,40,12*f);e.bindVertexArray(null);function te(f,k){let c=e.createProgram(),S={};for(let[w,N]of[[R,f],[j,k]]){let G=e.createShader(w);if(e.shaderSource(G,N),e.compileShader(G),!e.getShaderParameter(G,e.COMPILE_STATUS))throw Error(e.getShaderInfoLog(G));e.attachShader(c,G),e.deleteShader(G)}if(e.linkProgram(c),!e.getProgramParameter(c,e.LINK_STATUS))throw Error(e.getProgramInfoLog(c));for(let w=0;w<e.getProgramParameter(c,e.ACTIVE_UNIFORMS);w++){let N=e.getActiveUniform(c,w).name;S[N]=W(c,N)}return d.push(c),{p:c,at:S}}let ee=te(i1,tt),K=te(i1,ot),U=te(l1,rt),A=te(l1,at),P=e.getParameter(e.MAX_TEXTURE_SIZE);function Q(f=0){let k=e.createTexture();e.bindTexture(V,k);let c=f===1?e.REPEAT:e.CLAMP_TO_EDGE,S=f===2||f===3?e.NEAREST:e.LINEAR;return e.texParameteri(V,e.TEXTURE_WRAP_S,c),e.texParameteri(V,e.TEXTURE_WRAP_T,c),e.texParameteri(V,e.TEXTURE_MAG_FILTER,S),e.texParameteri(V,e.TEXTURE_MIN_FILTER,S),f===4&&(e.texParameteri(V,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(V,e.TEXTURE_COMPARE_FUNC,e.LEQUAL)),k}let y=Q(1),t=Uint8Array.from({length:256*256},()=>Math.random()*255);e.texImage2D(V,0,e.R8,256,256,0,e.RED,e.UNSIGNED_BYTE,t);for(let f of E){let k=Q();if(f.width>P){let c=new OffscreenCanvas(1,1);c.width=P,c.height=qt(f.height*P/f.width),c.getContext("2d").drawImage(f,0,0,c.width,c.height),f=c}e.texImage2D(V,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,f),e.texParameteri(V,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.generateMipmap(V),$.push(k)}let r=()=>{for(let f of H.splice(0)){e.deleteFramebuffer(f.fb),f.depth&&e.deleteTexture(f.depth);for(let k of f.paint)e.deleteTexture(k)}};function i(f,k,c=1,S=!1){let w=e.createFramebuffer(),N=[],G=[],X={fb:w,paint:N,w:f,h:k};e.bindFramebuffer(J,w);for(let Y=0;Y<c;Y++){let oe=Q(Y>0?2:0);e.texImage2D(V,0,e.RGBA8,f,k,0,e.RGBA,e.UNSIGNED_BYTE,null),e.framebufferTexture2D(J,e.COLOR_ATTACHMENT0+Y,V,oe,0),G.push(e.COLOR_ATTACHMENT0+Y),N.push(oe)}if(e.drawBuffers(G.length?G:[e.NONE]),c||e.readBuffer(e.NONE),S&&(X.depth=Q(c?3:4),e.texImage2D(V,0,e.DEPTH_COMPONENT24,f,k,0,e.DEPTH_COMPONENT,e.UNSIGNED_INT,null),e.framebufferTexture2D(J,e.DEPTH_ATTACHMENT,V,X.depth,0)),e.checkFramebufferStatus(J)!==e.FRAMEBUFFER_COMPLETE)throw Error("Не удалось создать слой макета");return e.bindFramebuffer(J,null),H.push(X),X}let m,p,g,n,o=-2,a,v,s,h,u,b,x,I,D=1,C=0,O=0;function Z(){r(),C=q.width,O=q.height,D=C/O;let f=nt(2048,P,C<1024?1024:2048);a=i(f,f,0,!0),s=i(Ne(C*.465),Ne(O*.465),1,!0),v=i(C,O,2,!0),h=i(Ne(C/3),Ne(O/3)),u=i(h.w,h.h),x=i(Ne(C/9),Ne(O/9)),I=i(x.w,x.h),b={fb:null,w:C,h:O},o=-2}let M=(f,k)=>{let c=0;for(let[S,w]of Object.entries(k))e.activeTexture(e.TEXTURE0+c),e.bindTexture(V,w),e.uniform1i(f[S],c++)};function ie({p:f,at:k},c){return e.bindFramebuffer(J,c.fb),e.viewport(0,0,c.w,c.h),e.useProgram(f),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT|e.DEPTH_BUFFER_BIT),k.night&&e.uniform4fv(k.night,m),k.origin&&e.uniform2fv(k.origin,g),k.film&&e.uniform4fv(k.film,n.film),k.chair&&e.uniform3fv(k.chair,n.chair),k.orbit&&e.uniform4fv(k.orbit,n.orbit),k.screen&&e.uniform2f(k.screen,c.w,c.h),k}function me(f){let k=ie(f?K:ee,[a,s,v][f]);f&&e.uniform3fv(k.hands,p),f&&M(k,{passcard:$[0],chart:$[1],dust:y,mirror:f===1?$[1]:s.paint[0],shadow:a.depth}),e.uniform1i(k.layer,f);let c=f===1?l.slabSize:0;e.drawArrays(e.TRIANGLES,c,F.length/10-c)}function _(f,k,c,S){let w=ie(U,k);M(w,{light:f.paint[0]}),e.uniform1i(w.gate,S),e.uniform2f(w.spread,c/k.w,(1-c)/k.h),e.drawArrays(e.TRIANGLES,0,3)}function L(f){(!C||C!==q.width||O!==q.height)&&Z();let{lift:k,t:c,scan:S=-1,zoom:w=1,x:N=0,y:G=0}=f,X=new Date,Y=X.getMinutes(),oe=X.getSeconds();p=[(X.getHours()%12+Y/60)*Math.PI/6,(Y+oe/60)*Math.PI/30,oe*Math.PI/30],g=f.origin||[0,0],m=[c,S,l.island?1:0,k],n=st(l,D,f),e.enable(e.DEPTH_TEST),e.depthFunc(e.LESS),e.bindVertexArray(z),o!==k&&(me(0),o=k),k>0&&me(1),me(2),e.bindVertexArray(null),e.disable(e.DEPTH_TEST),_(v,h,1,0),_(h,u,0,1),_(u,x,1,1),_(x,I,0,1);let le=ie(A,b);M(le,{light:v.paint[0],shape:v.paint[1],depth:v.depth,dust:y,north:u.paint[0],wideBloom:I.paint[0]}),e.uniform3fv(le.spotlight,l.lights[0]),e.uniform2f(le.hand,N*.5+.5,.5-G*.5),e.drawArrays(e.TRIANGLES,0,3)}function B(){q.removeEventListener("webglcontextlost",T),r();for(let f of d)e.deleteProgram(f);for(let f of[...$,y])e.deleteTexture(f);e.deleteVertexArray(z),e.deleteBuffer(re),e.getExtension("WEBGL_lose_context")?.loseContext()}return q.addEventListener("webglcontextlost",T),{frame:L,dispose:B,gl:e}}var lt,n1,Po,nt,wo,Ao,qt,Ne,_o,ft=de(()=>{it();({sin:lt,cos:n1,tan:Po,min:nt,max:wo,hypot:Ao,round:qt,ceil:Ne,abs:_o}=Math)});var ut={};Re(ut,{downtown:()=>Ot});function Ot(){let q=xe(1488771),{M:l,box:E,plane:T,face:e,lathe:R,rod:j,frustum:W,random:V,range:J,one:z,join:re,soften:d}=q,$=q.pass(),H=(p,g,n,o=l.gilt,a=4)=>j(p,g,n,o,a),F=(p,g,n,o,a,v,s=l.concrete,h=.5)=>E(p,n,g,o,a,v,s,h,l.steel);function te(p,g,n,o,a,v){if(o<.114||a<.114)return;let s=Math.min(o,a),h=p+.186*o,u=n+.14*a;F(p-o*.14,n-a*.174,g,.52*o,.037,.39*a,l.steel),F(p-o*.09,n-a*.171,g+.036,.273*o,.013,.198*a,l.copper),o>.28&&F(p+.284*o,n-.073*a,g,.158*o,.023,.405*a,l.stone,.38);let b=s*.191;if(v>.39&&v<.71||v>.78&&o<.32){let x=s*.072;for(let I=0;I<(o>.24?2:1);I++)R(h-I*b*1.3,g,u,[[0,x*1.11],[.018,x*1.046],[.027,x,l.copper],[.027,x*.69,l.dark],[.024,x*.676,l.dark]],l.steel,7)}else if(v>.7)R(h,g,u,[[0,b*.58],[b*.411,b*.61],[b*.44,b*.949],[b*1.892,b*.901,l.stone],[b*1.952,b*.944,l.gilt],[b*2.065,b*.988],[b*2.79,.006,l.copper]],l.stone,9),H([p-b,g,n],[p-b,g+.192,n],.006,l.steel);else{let x=.08+v*.421;R(h,g,u,[[0,b*.496],[.048,b*.42],[.054,.01],[x,.003]],l.steel,6),F(h,u,g+x,.015,.015,.015,l.red),o>.277&&F(h-.077,u+.018,g,.014,.116,.014,l.steel)}}function ee(p,g,n,o,a){let v=a?l.lamp:l.lit;F(p,g,t,o,n*.264,o,l.concrete,.719),F(p,g,t+.261*n,o*1.06,.052,o*1.06,l.steel),F(p,g,t+.264*n+.044,o*.938,.019,o*.938,v),F(p,g,t+.264*n+.057,o*.867,n*.249,o*.867,l.porch,.148),F(p,g,t+.54*n,o*.911,.045,o*.911,l.steel),F(p,g,t+.54*n+.041,o*.811,.022,o*.808,l.gilt);let s=n*.55+t+.036,h=n*.267;R(p,s,g,[[0,.496*o],[h*.713,.45*o],[h*.757,.46*o,l.gilt],[h*.82,.457*o,l.stone],[h*.834,.433*o,v],[h,.372*o,l.concrete]],l.porch,8,.42,1,Te*.125);let u=s+h;R(p,u,g,[[0,.39*o],[.035,.391*o,l.gilt],[.064,.351*o,v],[.078,.368*o,l.copper],[.197,.117*o],[.255,.082*o],[.346,.042*o],[.54,.003]],l.copper,8,.38,1,Te*.125);let b=2*Te/8;for(let x=0;x<8;x++){let I=mt(x*b),D=pt(x*b),C=p+.381*o*I,O=g+.381*o*D;if(H([p+I*o*.454,s,g+D*o*.454],[C,u+.077,O],.013,l.steel,4),H([C,u+.055,O],[p+.146*o*I,u+.214,g+.146*o*D],.011,l.gilt,4),x%2===0){let Z=p+I*o*.453,M=g+D*o*.453;F(Z,M,t,.042,s-t+.051,.042,l.copper),F(Z,M,s+.051,.018,.06,.018,v)}}for(let x=0;x<3;x++)F(p,g,u+.286+x*.061,.077-x*.011,.013,.077-x*.011,l.gilt);F(p,g,u+.541,.022,.019,.022,l.red)}function K(p,g,n,o,a,v){let s=a+v;F(p,g,a,n,v,o,l.concrete,.178),F(p,g,s,n*1.03,.055,o*1.03,l.copper);let h=p+n*.326,u=g+o*.496;R(h,s-v*.51,u,[[0,.052],[v*.65,.068],[v*.682,.073,l.gilt],[v*.717,.053,l.red],[v*.928,.027],[v*.995,.001,l.gilt]],l.copper,8,.31);for(let x=0;x<6;x++)F(h,u+.068,s-.43*v+x*v*.081,.046,.014,.013,l.lamp);F(p,g+.552*o,a+.218*v,n,.025,o*.38,l.copper),F(p,g+.56*o,a+.218*v+.025,n,.025,o*.384,l.lamp),F(p,g+.55*o,a+.218*v+.051,n*1.043,.017,o*.404,l.steel),F(p-.094,g+.502*o,a+.276*v,n*.47,.308,o*.118,l.steel);for(let x=0;x<4;x++)F(p-.19+x*.058,g+.563*o,a+.29*v,n*.027,.224,o*.028,l.red);let b=p-n*.118;for(let x=0;x<9;x++){let I=b-n*.291+n*.582*x/8;F(I,g+.067,s+.052,.018,.19,.017,l.gilt);for(let D=0;D<3;D++)F(I,g+.067,s+.174+D*.029,.021,.013,.027,l.lamp)}te(p+.031,s+.058,g-.052,n*.746,o*.673,.831)}function U(p,g,n,o,a,v,s){let h=n,u=V(),b=z([l.stone,l.concrete,l.stone,l.porch]);function x(I,D,C,O=b){F(p,g,h,I,C,D,O,u),h+=C}if(a<.5){x(o,v,a),a>.25&&u>.46&&x(o*1.016,v*1.016,.019,l.steel),u<.91&&te(p,h,g,o,v,u);return}if(x(o*1.03,v*1.035,a*.14),x(o*1.064,v*1.061,.018,l.granite),s===1){x(o,v,a*.71),x(o,v,.048,l.steel),x(o*.91,v*.91,.012,u>.5?l.lit:l.gilt),x(o*.93,v*.93,.073,l.copper),x(o*.86,v*.86,.062,l.steel);for(let I of[-.5,.5])for(let D of[-.5,.5])F(p+o*I,g+v*D,n,.021,a*.91,.021,l.gilt)}else if(s===2){for(let I=0;I<3;I++){let D=1-I*.182;x(o*D,v*D,a*(I===0?.473:.183)),x(o*D,v*D,.021,l.copper)}x(o*.49,v*.49,a*.047,l.steel),a>1.2?R(p,h,g,[[0,o*.23],[.126,o*.07],[.39,.002]],l.gilt,6):te(p,h,g,o*.575,v*.57,u);return}else x(o*.92,v*.92,a*.632),x(o*.969,v*.961,.024,l.copper),x(o*.77,v*.73,a*.207);te(p,h,g,o*.79,v*.77,u)}function A(p,g,n,o,a,v){let s=(b,x)=>F(p,g,n+v*b,o*x,.023,a*x,l.gilt);F(p,g,n,o,v*.367,a,l.porch,.669),s(.201,1.067),s(.367,1.03),F(p,g,n+.368*v,o*.88,v*.093,a*.803,l.stone,.57),s(.46,.896),F(p,g,n+.46*v,o*.74,v*.318,a*.667,l.porch,.7),s(.766,.798);let h=n+v*.78;for(let b of[-1,1]){for(let x of[-.32,.32])F(p+x*o,g+b*a*.365,n+1.044,.037,h-n-1.003,.042,l.gilt),F(p+b*o*.368,g+x*a,n+1.044,.04,h-n-1.01,.037,l.gilt);for(let x of[-1,1]){F(p+x*o*.43,g+b*a*.443,n,.066,v*.536,.066,l.copper),W(p+x*o*.43,n+v*.536,g+b*a*.443,.073,.076,.073,.018,.02,l.gilt);let I=p+x*o*.397,D=g+b*a*.37;H([I,h-.062,D],[I+x*.082,h+.08,D+b*.08],.024),F(I+x*.075,D+b*.08,h+.074,.022,.026,.025,l.lamp)}}let u=o*.418;for(let b=0;b<4;b++){let x=1-b*.181,I=h+.089*b;R(p,I,g,[[0,x*u],[.012,x*u,l.gilt],[.026,x*u*.94,l.lit],[.092,(x-.113)*u,l.copper]],l.copper,10,.7,.86,Te/10)}for(let b=0;b<10;b++){let x=b*Te*.2,I=Math.sin(x),D=Math.cos(x)*.89;H([p+u*I,h,g+u*D],[p+u*.25*I,h+.376,g+u*.25*D],.012,l.gilt)}R(p,h+.353,g,[[0,.129],[.071,.055],[.16,.032],[.39,.003]],l.gilt,8),F(p,g,h+.743,.023,.023,.023,l.red);for(let b of[0,1,2,3]){let x=b*Te*.5,I=pt(x),D=mt(x),C=h-.172,O=(Z,M)=>[p+I*o*.375+Z*D,C+M,g+D*.343*.61-Z*I];e(O(-.119,-.119),O(.119,-.119),O(.119,.119),O(-.119,.119),l.clock,.5,1,1)}}function P(p,g,n){F(p,g,n,.765,.442,.41,l.stone,.375),F(p,g,n+.44,.799,.045,.43,l.copper),F(p,g,n+.48,.431,.138,.28,l.concrete,.27);for(let o of[-3,-2,-1,0,1,2,3])F(p+.107*o,g+.214,n,.029,.397,.05,l.steel);for(let o=0;o<4;o++)F(p,g+.227+o*.023,n,.572,.081-.019*o,.036,l.granite);W(p,n+.451,g+.227,.611,.1,.056,.001,.056,l.copper),R(p,n+.617,g,[[0,.21],[.023,.22],[.029,.207,l.lit],[.073,.209],[.097,.19,l.gilt],[.138,.159],[.186,.106],[.196,.077],[.26,.043],[.423,.001]],l.copper,12);for(let o=0;o<4;o++){let a=p-.286+o*.193;F(a,g+.249,n+.399,.07,.02,.02,l.lamp)}R(p-.291,n+.495,g+.013,[[0,.036],[.095,.066],[.103,.041,l.torch]],l.steel,7),F(p-.291,g+.017,n+.602,.052,.018,.045,l.torch)}function Q(p,g,n,o,a=0){let s=(b,x,I)=>a?[p+I,g+x,n+b]:[p+b,g+x,n+I],h=(b,x,I,D,C,O,Z)=>F(...a?[p+I,n+b]:[p+b,n+I],g+x,a?O:D,C,a?D:O,Z),u=o*.294;h(0,-.054,0,o,.054,.229,l.steel),T(p,g+.008,n,o,.229*.789,l.headlights,.5,a?Te*.5:0);for(let b of[-1,1]){let x=b*u;h(x,.008,0,.179,-g,.321,l.granite),h(x,-g+.008,0,.173,g,.356,l.stone);for(let I of[-1,1]){let D=I*.154;h(x,0,D,.106,.469,.088,l.granite),h(x,.416,D,.144,.098,.13,l.copper),h(x,.511,D,.096,.021,.083,l.gilt),h(x,.534,D,.02,.028,.028,l.red),h(x,.053,D,.02,.29,.094,l.gilt);for(let C=0;C<6;C++){let O=u*(.361+C*.06);h(b*O,-.142,D*.6,.019,.109,.014,l.steel)}H(s(b*u,.439,D),s(b*o*.49,.054,.65*D),.008)}h(x,.319,0,.063,.083,.355,l.granite),h(x,.334,0,.074,.017,.245,l.lit)}for(let b of[-1,1]){let x=I=>s(I*u,.105+.339*I*I,.133*b);for(let I=-8;I<8;I++){let D=I*.125;H(x(D),x(D+.125),.008),I!==-8&&H(s(D*u,0,b*.114),x(D),.0035,l.steel,3)}H(s(o*-.5,.019,.11*b),s(o*.5,.019,.11*b),.009,l.steel)}}let y=(p,g,n,o,a)=>{let v=d(p,.004,g,o,a,.085,3),s=d(p,n,g,o,a,.105,3);re(v,s,l.granite,.5),q.cap(s,l.tarmac)},t=.108;y(-2.112,-.467,t,2.88,2.796),y(1.91,.006,t,2.889,3.777),y(-1.904,1.735,t,2.692,.606),Q(-.102,.16,.143,1.612),Q(-.109,.16,-1.212,1.615),Q(-2.41,.172,1.167,.904,1);let r=(p,g,n,o)=>{n>o?T(p,t+.0025,g,n,o,l.headlights):T(p,t+.0025,g,o,n,l.headlights,.81,Te*.5)};for(let[p,g]of[[-3.401,-.781],[.548,3.225]])r((p+g)*.5,-1.212,g-p,.136),r((p+g)*.5,.144,g-p,.155),r((p+g)*.5,.78,g-p,.12);for(let p of[-3.37,-2.416,-1.752,-.815])r(p,-.43,.125,2.53);for(let p of[.615,1.613,2.217,3.213])r(p,.028,.103,3.576);r(1.917,1.663,2.61,.109),r(-1.897,1.922,2.457,.083);function i(p,g,n,o,a,v=1,s=1){let h=o/s,u=n/v;F(p,g,t,n+.037,.024,o+.035,l.granite);for(let b=0;b<v;b++)for(let x=0;x<s;x++){let I=a*(.481+.586*V()),D=p-n*.5+u*(b+.5),C=g-o*.5+h*(x+.5);U(D,C,t+.024,u*J(.74,.95),I,h*J(.75,.92),Math.floor(3*V()))}}i(-2.899,-1.552,.783,.352,1.38,2),i(-2.092,-1.552,.484,.368,1.74),i(-1.285,-1.548,.752,.369,1.37,2),i(-2.913,-.511,.723,1.094,1.13,2,3),ee(-2.124,-.799,1.787,.456,!1),i(-2.098,-.225,.433,.398,.92),i(-1.261,-.852,.717,.392,1.15,2),A(-1.284,-.299,t,.666,.611,2.67),i(-3.129,.465,.345,.374,.448),i(-2.707,.465,.349,.366,.765),i(-2.096,.465,.452,.375,.526,2),i(-1.28,.461,.752,.372,.363,3),i(-2.874,1.686,.535,.289,.328,2),i(-1.885,1.686,.785,.302,.245,4),i(-1.155,1.695,.605,.269,.25,3),i(1.102,-1.552,.803,.377,1.43,2),ee(1.923,-1.558,2.69,.409,!0),i(2.687,-1.553,.729,.376,.686,2),i(1.094,-.79,.791,.588,1.777,2),i(1.093,-.214,.725,.383,1.266,2),i(1.927,-.836,.439,.508,.966),i(1.921,-.229,.434,.452,1.034),i(2.708,-.533,.739,1.07,1.455,2,2),P(1.106,.459,t),i(1.942,.461,.384,.369,.436),K(2.697,.426,.744,.327,t,.769),i(2.71,1.239,.748,.655,.608,2,2),i(1.926,1.228,.359,.652,.546,1,2),i(1.117,1.239,.715,.682,.347,2,2);function m(p,g,n){F(p,g,t,.164,.063,.119,l.steel);let o=[p,t+.364,g];H([p-.06,t,g],o,.027,l.copper),H([p+.06,t,g],o,.027,l.copper);let a=[p+n*.144,t+.644,g];H(o,a,.013),H(o,[p+n*.502,t+.414,g],.026,l.copper),H([p+n*.47,t+.417,g],a,.005),H([p+n*.46,t+.419,g],[p+n*.46,t+.21,g],.003),F(p+n*.462,g,t+.206,.041,.03,.03,l.gilt),F(p,g,t+.33,.109,.087,.109,l.steel),F(p,g,t+.38,.078,.026,.126,l.lit),F(p+n*.144,g,t+.643,.021,.026,.023,l.red)}m(-.754,1.694,1),m(.558,1.811,-1);for(let p of[-1.677,-.744,.719,1.402]){let g=J(-.29,.265);F(g,p,.006,.08,.031,.195,l.steel),F(g,p+.027,.034,.056,.031,.072,l.stone),F(g,p+.02,.057,.058,.015,.061,l.lamp)}for(let[p,g,n]of[[-3.45,-.78,.899],[-3.132,-.66,2.008],[.597,3.149,1.825]])for(let o=p;o<g;o+=.283)F(o,n,t,.036,.12,.037,l.steel),F(o,n,t+.12,.034,.029,.034,l.lamp);return{geometry:q.result(),slabSize:$,lights:[[.811,.739,.471],[-1.298,2.497,-.299]],center:[0,.68,0]}}var mt,pt,No,Do,Io,So,Te,vt=de(()=>{je();({sin:mt,cos:pt,abs:No,max:Do,min:Io,floor:So,PI:Te}=Math)});var dt={};Re(dt,{foundation:()=>Gt});function Gt(){let q=xe(38914901),{M:l,box:E,plane:T,face:e,lathe:R,rod:j,frustum:W,random:V,range:J,one:z,join:re,ring:d}=q,$=q.pass(),H=.269,F=[-.173,-.368],te=F[0];function ee(o,a,v,s,h,u){let b,x=Array.from({length:u},(I,D)=>{let C=(D+.35)*be/u,O=Ae(C),Z=De(C),ie=Math.pow(Math.pow(Math.abs(O),3.12)+Math.pow(Math.abs(Z),3.12),-.321)*J(.907,1.046)+.046*Ae(C*7);return[o+O*v*ie,a+Z*s*ie]});for(let[I,D,C]of[[0,1.08,l.steel],[.113,1.06,l.granite],[.536,1.02,l.pine],[.68,1.035,l.granite],[.91,.976,l.pine],[1,.927,l.tarmac]]){let O=x.map(([Z,M])=>{let ie=I===1||I===0?1:J(.915,1.082);return[o+(Z-o)*D,h*ie*I,a+(M-a)*D]});b&&re(b,O,C,.178),b=O}q.cap(b,l.pine)}ee(-.254,-.096,2.893,1.556,H,72),ee(2.91,.371,.521,.592,.164,27),ee(-3.16,.749,.292,.328,.111,19);function K(o,a,v,s,h,u,b=!1){let I=Be/8;if(R(o,a,v,[[0,s*1.159],[.026*h,s*1.14,l.gilt],[.039*h,s*1.223,l.steel],[.155*h,s*.839,l.copper],[.79*h,s*.204,l.spire],[.871*h,s*.155,l.copper],[.891*h,s*.236,l.gilt],[.925*h,s*.206,l.gilt],[h,.002,l.gilt]],l.spire,8,.6,1,I),s>.082)for(let D=0;D<8;D++){let C=Ae(I+D*be/8),O=De(I+D*be/8);j([o+s*C*.85,a+.15*h,v+s*O*.85],[o+s*C*.202,a+.783*h,v+s*O*.202],.007,l.copper,4)}if(b)for(let D=0;D<8;D+=2){let C=Ae(D*be/8),O=De(D*be/8),Z=o+C*s*.89,M=v+O*s*.89;E(Z,a+.055*h,M,s*.276,h*.136,s*.275,l.porch,.731,l.gilt),W(Z,a+.187*h,M,s*.336,h*.092,s*.333,.009,.009,l.gilt)}}function U(o,a,v,s,h,u,b=!1){let x=b?4:8,I=b?s*1.414:s,D=b?Be*.25:Be/8;R(o,v,a,[[0,I*1.18],[.083,I*1.146,l.granite],[.105,I,l.steel],[.425*u,I,l.brick],[.441*u,I*1.059,l.gilt],[.475*u,I,l.concrete],[.83*u,I,l.brick],[.845*u,I*1.062,l.gilt],[.877*u,I*1.039,l.granite],[.931*u,I*1.027,l.porch],[.978*u,I*1.024,l.steel],[u,I*1.071,l.steel]],l.steel,x,h,1,D);for(let C=0;C<x;C+=x/4){let O=C*be/x,Z=Ae(O),M=De(O);if(b){let _=(B,f)=>[o+Z*s*1.012+M*s*B,v+u*.659+s*f,a+M*s*1.012-Z*s*B];e(_(-.898,-.898),_(.898,-.898),_(.898,.898),_(-.898,.898),l.clock,.7,1,1)}let ie=o+Ae(O+D)*I,me=a+De(O+D)*I;E(ie,v,me,.033,u*.902,.031,l.granite,h,l.copper),s>.083&&K(ie,v+.913*u,me,.032,u*.27,.87)}}function A(o,a,v,s,h,u,b=!1,x=l.copper){let I=b?Be*.5:0;E(o,a,v,s,.024,h,l.gilt,.5,x,I),W(o,a+.024,v,s,u,h,s*.93,.018,x,.44,I),E(o,a+u+.016,v,s*1.036,.023,.033,l.copper,.4,l.copper,I);let D=(C,O,Z)=>[o+(b?-O:C),a+Z,v+(b?C:O)];for(let C of[-1,1])for(let O of[-1,1])j(D(s*.468*C,0,u+.034),D(s*.5*C,O*h*.495,.026),.011,l.gilt,5)}function P(o,a,v,s,h){E(o,a,v,s,h,.062,l.granite),E(o,a,v+.045,s*.82,h*.885,.061,l.dark);for(let u=-2;u<=2;u++){let b=o+s*.145*u;E(b,a,v+.078,.018,h*.91,.015,l.steel),E(b,a+.522*h,v+.069,.028,.276*h,.014,l.lamp)}for(let u=-1;u<=1;u+=2){let b=o+s*.477*u;E(b,a,v+.132,.048,h,.054,l.copper),j([b,a+h,v+.136],[o,a+h+.126,v+.136],.018,l.gilt,5),E(b,a+h*.577,v+.163,.039,.042,.033,l.lamp)}A(o,a+h-.006,v+.076,.22,s*1.17,.119,!0,l.spire);for(let u=0;u<4;u++)E(o,a-.009,v+.19+.041*u,s+.057*u,.05-.01*u,.047,l.steel)}function Q(o,a,v,s,h,u,b=0){let x=H+b;E(o,x,a,v*1.042,.11,s*1.091,l.granite),E(o,x+.11,a,v,h-.11,s,l.brick,.821,l.spire);for(let I of[.196,.598,1])E(o,x+I*h,a,v+.018,.021,s+.018,l.steel);A(o,x+h,a,v*1.06,s+.047,s*.386,!1,l.spire);for(let I=0;I<u;I++){let D=o+v*((I+.5)/u-.5),C=(I+.12)/u,O=a+s*.468;(u<6||I%2===0)&&(E(D,x+.081,O,.052,h-.043,.081,l.granite),W(D,x+h,O,.098,.074,.096,.026,.026,l.copper)),E(D,x+h+.057,a+.198*s,.055,.112,.055,l.porch,C),W(D,x+h+.165,a+.196*s,.067,.062,.071,.011,.011,l.spire)}for(let I of[-1,1]){let D=o+I*v*.292;E(D,x+h+.032,a-s*.16,.06,s*.617,.046,l.granite),E(D,x+h+s*.627,a-s*.16,.075,.03,.068,l.copper)}}function y(o,a,v,s,h){let u=V();E(o,v,a,s*.063,s*.368,s*.062,l.copper);let b=d(o,v+s*.188,a,h,h*.81,6,u*be),x=d(o,v+s*.575,a,h*.576,h*.612,6,u*be),I=[o+s*.045,v+s,a];re(b,x,l.pine,u);for(let D=0;D<6;D++){let C=(D+1)%6,O=d(o,v+s*.42,a,h*.953,h*.84,6,u*be);q.tri(O[D],O[C],I,l.pine,u)}}function t(o,a,v,s,h,u,b=H){for(let x=0;x<h;x++){let I=o+v*J(-.5,.5),D=a+s*J(-.5,.5);y(I,D,b-.05,u*J(.54,1.19),u*J(.131,.256))}}let[r,i]=F,m=H;Q(r,i,1.039,.701,1.041,7),Q(r,i-.461,.731,.364,.663,4),U(r,i+.098,m+.822,.205,.489,1.18,!0),K(r,m+2.021,i+.098,.219,.881,.378,!0),E(r,m+.1,i+.38,.54,.856,.24,l.brick,.616),W(r,m+.958,i+.38,.583,.497,.244,.005,.224,l.spire);for(let o=-2;o<=2;o++){let a=r+o*.091,v=.507-Math.abs(o)*.061;E(a,m+.428,i+.51,.045,v,.027,l.porch,.711),E(a,m+.553,i+.526,.019,.518*v,.02,l.lamp),W(a,m+.428+v,i+.518,.063,.081,.043,.018,.012,l.copper)}P(r,m,i+.541,.317,.411);for(let o of[-1,1]){let a=s=>r+o*s,v=a(.438);U(v,i+.307,m,.152,.442,1.284),K(v,m+1.28,i+.307,.167,.844,.381,!0),U(a(.548),i-.313,m,.123,.7,1.018),K(a(.548),m+1.01,i-.313,.132,.582,.4),Q(a(.977),i-.014,.901,.409,.716,5),Q(a(1.741),i-.357,.714,.439,.82,5),Q(a(2.295),i-.573,.418,.355,.494,3),U(a(1.427),i-.106,m,.151,.268,.955),K(a(1.427),m+.935,i-.106,.157,.553,.773),U(a(2.002),i-.423,m,.122,.19,1.041),K(a(2.002),m+1.035,i-.423,.131,.71,.34,!0),Q(a(1.641),.414,.593,.471,.425,4),P(a(1.641),m,.658,.135,.217),U(a(1.92),.351,m,.117,.82,.476),K(a(1.92),m+.465,.115+.236,.122,.419,.39),t(a(.906),.271,.508,.512,23,.439),t(a(1.123),.897,.229,.213,8,.369),t(a(1.912),-.17,.44,.232,9,.395),t(a(2.401),-.069,.482,.687,22,.587),t(a(.894),-1.036,.589,.231,17,.426),t(a(.629),.93,.141,.49,4,.314)}function p(o,a,v,s,h=0){for(let u of[.057,.182])j([o,a+u,v],[o+s,a+u,v+h],.007,l.steel,3);for(let u=0;u<s/.068;u++){let b=u*.068,x=v+h*b/s;j([o+b,a,x],[o+b,a+.24+(u%3?0:.059),x],.0074,l.steel,4),u%3||R(o+b,a+.286,x,[[0,.019],[.018,.011],[.034,0]],l.gilt,5)}}E(r,m,.855,.371,.019,1.147,l.tarmac),E(r,m,.791,3.49,.017,.215,l.granite);for(let o=0;o<24;o++)E(r,m+.018,.411+.037*o,.361,.003,.003,l.steel);for(let o of[-1,1]){let a=r+o*.227;E(a,m,1.22,.157,.406,.131,l.granite),E(a,m+.364,1.22,.187,.08,.182,l.steel),R(a,m+.44,1.22,[[0,.059],[.076,.039,l.lamp],[.101,.051],[.135,.003]],l.copper,6);for(let v=0;v<4;v++){let s=1.12-.238*v,h=r+o*.231;j([h,m,s],[h,m+.143,s],.011,l.steel,6),E(h,m+.142,s,.041,.061,.043,l.lamp),W(h,m+.206,s,.055,.044,.054,.015,.015,l.granite)}}p(r-.165,m,1.226,.331),p(r+.29,m,1.207,.802,-.134),p(r-1.13,m,1.073,.857,.136);for(let o of[-1,1]){let a=r+o*.387,v=r+o*1.189;j([a,m+.026,1.419],[a,m+.026,1.971],.02,l.steel),j([r+o*.211,m+.029,1.264],[r+o*.211,.083,1.941],.013,l.gilt)}for(let o=0;o<18;o++)E(r,m-o*.012,1.331+o*.038,.416,.032,.039,l.copper);for(let o of[-1,1]){let a=te+o*2.023,v=.029;E(a,m,.911,.513,.055,.228,l.granite);for(let s=-3;s<=3;s++){let h=Math.sqrt(1-s*s/10)*.118;E(a+s*.059,m+.052,.9,.062,h,.181,l.porch,.681,l.copper),E(a+s*.059,m+.054+h,.9,.016,.013,.194,l.gilt)}}for(let o=0;o<18;o++)E(2.423+o*.032,.172,.441,.028,.034,.198,l.steel);for(let o=0;o<2;o++)E(2.53,.018,.384+o*.145,.033,.194,.039,l.steel);let g=2.958,n=.439;R(g,.138,n,[[0,.195],[.049,.188],[.516,.138,l.granite],[.613,.136,l.steel],[.842,.099,l.granite],[.855,.142],[.879,.142,l.gilt],[.903,.11],[1.047,.104,l.lamp],[1.064,.146,l.steel],[1.173,.011,l.copper]],l.steel,10);for(let o=0;o<6;o++){let a=be/6*o;E(g+De(a)*.11,1.027,n+Ae(a)*.11,.009,.225,.012,l.steel)}t(2.868,.741,.264,.108,7,.267,.163),t(3.194,.377,.163,.397,7,.361,.163),t(-3.166,.768,.269,.258,14,.312,.113);for(let[o,a]of[[1.841,1.631],[2.117,1.746],[-.719,1.828]])E(o,.013,a,.099,.031,.266,l.steel,.411,l.copper,.39),E(o,.042,a,.087,.054,.144,l.stone,.831,l.steel,.39),E(o,.096,a,.044,.011,.045,l.lamp);return{geometry:q.result(),slabSize:$,lights:[[g,1.124,n]],center:[0,.633,0],island:!0}}var De,Ae,Be,Lo,Fo,Uo,be,gt=de(()=>{je();({cos:De,sin:Ae,PI:Be,sqrt:Lo,min:Fo,max:Uo}=Math),be=Be*2});var ye,qe,s1=!1;function ke(q){s1||postMessage({fault:String(q)}),s1=!0}async function Xt(q){let l=await fetch("./art/"+q+".webp");if(!l.ok)throw Error(q);return createImageBitmap(await l.blob())}async function Vt(q){let l=q.startsWith("outlast");if(ye=new OffscreenCanvas(2,2),q==="night"){let{makeLens:V}=await Promise.resolve().then(()=>(v1(),u1)),J=V(ye);if(!J){ke("webgl2");return}let z=new Map,re=$=>(z.has($)||z.set($,fetch($).then(H=>H.blob()).then(H=>createImageBitmap(H))),z.get($));ye.addEventListener("webglcontextlost",()=>ke("context lost"));let d=new ImageData(464,232);qe=async({city:$,swipe:H,args:F})=>{let te=await re($);H&&(d=H),J.paint(te,d,!!H,...F)},await re("./art/night/gate0.webp"),postMessage({ready:!0});return}if(["moscow","dishonored","wolf","bioshock","halflife","mw1"].includes(q)){let{excursion:V,freshStock:J}=await Promise.resolve().then(()=>(F1(),L1)),z=V(ye,q,()=>ke("context lost"),await J());if(!z){ke("webgl2");return}qe=z.draw,postMessage({ready:!0});return}let E=l?"bunker0 bunker1 bunker2 bunker3 bunker4 charts".split(" ").map(V=>"outlast/"+V):[q+"/night-pass",q+"/chart"],[T,e,R]=await Promise.all([l?Promise.resolve().then(()=>(et(),M1)):Promise.resolve().then(()=>(ft(),ct)),Promise.all(E.map(Xt)),l?null:q==="batman"?Promise.resolve().then(()=>(vt(),ut)):Promise.resolve().then(()=>(gt(),dt))]),j=()=>ke("context lost"),W=l?T.projector(ye,q==="outlast2",e,j):T.aperture(ye,(R.downtown||R.foundation)(),e,j);if(e.forEach(V=>V.close()),!W){ke("webgl2");return}qe=l?W.draw:W.frame,postMessage({ready:!0})}self.onmessage=async({data:q})=>{if(!s1){if(q.k){Vt(q.k).catch(ke);return}if(qe)try{ye.width!==q.w&&(ye.width=q.w),ye.height!==q.h&&(ye.height=q.h),await qe(q.payload);let l=ye.transferToImageBitmap();postMessage({image:l},[l])}catch(l){ke(l)}}};
