var Y=`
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
`,$=`#version 300 es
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
${Y}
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
`,ie=`#version 300 es
precision highp float;
precision highp int;
void main(){}
`,re=`#version 300 es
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
${Y}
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
`,K=`#version 300 es
precision highp float;
precision highp int;
out vec2 st;
void main(){
   st=vec2(float((gl_VertexID<<1)&2),float(gl_VertexID&2));
   gl_Position=vec4(st*2.-1.,0.,1.);
}
`,ce=`#version 300 es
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
`,ne=`#version 300 es
precision highp float;
precision highp int;
in vec2 st;
uniform vec2 screen,hand;
uniform vec3 spotlight;
uniform sampler2D light,shape,north,dust,depth,wideBloom;
out vec4 colour;
${Y}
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
`;var{sin:le,cos:Q,tan:Pe,min:se,max:ze,hypot:Ee,round:xe,ceil:z,abs:Te}=Math;function ye(s,p,q){let{yaw:E,pitch:e,lift:v,zoom:M,xShift:U=0,yShift:i=0}=q,m=Q(E),T=le(E),A=Q(e),D=le(e),h=s.center[1]*v,y=14.5,b=se(2*p/(12.33-.93*(1-v)),2/(7.01-.91*(1-v)))*y*M,w=-h*(1-A)-.43*(1-v)*Q(e)+.28*v;return{orbit:[m,T,A,D],chair:[y,h,v],film:[b/p,b,U,i+b*w/y]}}function Ae(s,p,q,E){let e=s.getContext("webgl2",{antialias:!1,alpha:!1,stencil:!1,depth:!1,powerPreference:"high-performance"});if(!e)return null;let v=e.VERTEX_SHADER,M=e.FRAGMENT_SHADER,U=e.getUniformLocation.bind(e),i=e.TEXTURE_2D,m=e.FRAMEBUFFER,T=e.createVertexArray(),A=e.createBuffer(),D=[],h=[],y=[],b=p.geometry;e.bindVertexArray(T),e.bindBuffer(e.ARRAY_BUFFER,A),e.bufferData(e.ARRAY_BUFFER,b,e.STATIC_DRAW);for(let t=0;t<3;t++)e.enableVertexAttribArray(t),e.vertexAttribPointer(t,t===2?4:3,e.FLOAT,!1,40,12*t);e.bindVertexArray(null);function w(t,o){let a=e.createProgram(),c={};for(let[r,f]of[[v,t],[M,o]]){let n=e.createShader(r);if(e.shaderSource(n,f),e.compileShader(n),!e.getShaderParameter(n,e.COMPILE_STATUS))throw Error(e.getShaderInfoLog(n));e.attachShader(a,n),e.deleteShader(n)}if(e.linkProgram(a),!e.getProgramParameter(a,e.LINK_STATUS))throw Error(e.getProgramInfoLog(a));for(let r=0;r<e.getProgramParameter(a,e.ACTIVE_UNIFORMS);r++){let f=e.getActiveUniform(a,r).name;c[f]=U(a,f)}return D.push(a),{p:a,at:c}}let fe=w($,ie),pe=w($,re),ve=w(K,ce),me=w(K,ne),I=e.getParameter(e.MAX_TEXTURE_SIZE);function S(t=0){let o=e.createTexture();e.bindTexture(i,o);let a=t===1?e.REPEAT:e.CLAMP_TO_EDGE,c=t===2||t===3?e.NEAREST:e.LINEAR;return e.texParameteri(i,e.TEXTURE_WRAP_S,a),e.texParameteri(i,e.TEXTURE_WRAP_T,a),e.texParameteri(i,e.TEXTURE_MAG_FILTER,c),e.texParameteri(i,e.TEXTURE_MIN_FILTER,c),t===4&&(e.texParameteri(i,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(i,e.TEXTURE_COMPARE_FUNC,e.LEQUAL)),o}let B=S(1),he=Uint8Array.from({length:256*256},()=>Math.random()*255);e.texImage2D(i,0,e.R8,256,256,0,e.RED,e.UNSIGNED_BYTE,he);for(let t of q){let o=S();if(t.width>I){let a=new OffscreenCanvas(1,1);a.width=I,a.height=xe(t.height*I/t.width),a.getContext("2d").drawImage(t,0,0,a.width,a.height),t=a}e.texImage2D(i,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,t),e.texParameteri(i,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.generateMipmap(i),h.push(o)}let Z=()=>{for(let t of y.splice(0)){e.deleteFramebuffer(t.fb),t.depth&&e.deleteTexture(t.depth);for(let o of t.paint)e.deleteTexture(o)}};function x(t,o,a=1,c=!1){let r=e.createFramebuffer(),f=[],n=[],u={fb:r,paint:f,w:t,h:o};e.bindFramebuffer(m,r);for(let d=0;d<a;d++){let R=S(d>0?2:0);e.texImage2D(i,0,e.RGBA8,t,o,0,e.RGBA,e.UNSIGNED_BYTE,null),e.framebufferTexture2D(m,e.COLOR_ATTACHMENT0+d,i,R,0),n.push(e.COLOR_ATTACHMENT0+d),f.push(R)}if(e.drawBuffers(n.length?n:[e.NONE]),a||e.readBuffer(e.NONE),c&&(u.depth=S(a?3:4),e.texImage2D(i,0,e.DEPTH_COMPONENT24,t,o,0,e.DEPTH_COMPONENT,e.UNSIGNED_INT,null),e.framebufferTexture2D(m,e.DEPTH_ATTACHMENT,i,u.depth,0)),e.checkFramebufferStatus(m)!==e.FRAMEBUFFER_COMPLETE)throw Error("Не удалось создать слой макета");return e.bindFramebuffer(m,null),y.push(u),u}let J,ee,te,N,C=-2,O,P,G,k,F,oe,_,H,ae=1,l=0,g=0;function ge(){Z(),l=s.width,g=s.height,ae=l/g;let t=se(2048,I,l<1024?1024:2048);O=x(t,t,0,!0),G=x(z(l*.465),z(g*.465),1,!0),P=x(l,g,2,!0),k=x(z(l/3),z(g/3)),F=x(k.w,k.h),_=x(z(l/9),z(g/9)),H=x(_.w,_.h),oe={fb:null,w:l,h:g},C=-2}let X=(t,o)=>{let a=0;for(let[c,r]of Object.entries(o))e.activeTexture(e.TEXTURE0+a),e.bindTexture(i,r),e.uniform1i(t[c],a++)};function V({p:t,at:o},a){return e.bindFramebuffer(m,a.fb),e.viewport(0,0,a.w,a.h),e.useProgram(t),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT|e.DEPTH_BUFFER_BIT),o.night&&e.uniform4fv(o.night,J),o.origin&&e.uniform2fv(o.origin,te),o.film&&e.uniform4fv(o.film,N.film),o.chair&&e.uniform3fv(o.chair,N.chair),o.orbit&&e.uniform4fv(o.orbit,N.orbit),o.screen&&e.uniform2f(o.screen,a.w,a.h),o}function j(t){let o=V(t?pe:fe,[O,G,P][t]);t&&e.uniform3fv(o.hands,ee),t&&X(o,{passcard:h[0],chart:h[1],dust:B,mirror:t===1?h[1]:G.paint[0],shadow:O.depth}),e.uniform1i(o.layer,t);let a=t===1?p.slabSize:0;e.drawArrays(e.TRIANGLES,a,b.length/10-a)}function L(t,o,a,c){let r=V(ve,o);X(r,{light:t.paint[0]}),e.uniform1i(r.gate,c),e.uniform2f(r.spread,a/o.w,(1-a)/o.h),e.drawArrays(e.TRIANGLES,0,3)}function ue(t){(!l||l!==s.width||g!==s.height)&&ge();let{lift:o,t:a,scan:c=-1,zoom:r=1,x:f=0,y:n=0}=t,u=new Date,d=u.getMinutes(),R=u.getSeconds();ee=[(u.getHours()%12+d/60)*Math.PI/6,(d+R/60)*Math.PI/30,R*Math.PI/30],te=t.origin||[0,0],J=[a,c,p.island?1:0,o],N=ye(p,ae,t),e.enable(e.DEPTH_TEST),e.depthFunc(e.LESS),e.bindVertexArray(T),C!==o&&(j(0),C=o),o>0&&j(1),j(2),e.bindVertexArray(null),e.disable(e.DEPTH_TEST),L(P,k,1,0),L(k,F,0,1),L(F,_,1,1),L(_,H,0,1);let W=V(me,oe);X(W,{light:P.paint[0],shape:P.paint[1],depth:P.depth,dust:B,north:F.paint[0],wideBloom:H.paint[0]}),e.uniform3fv(W.spotlight,p.lights[0]),e.uniform2f(W.hand,f*.5+.5,.5-n*.5),e.drawArrays(e.TRIANGLES,0,3)}function de(){s.removeEventListener("webglcontextlost",E),Z();for(let t of D)e.deleteProgram(t);for(let t of[...h,B])e.deleteTexture(t);e.deleteVertexArray(T),e.deleteBuffer(A),e.getExtension("WEBGL_lose_context")?.loseContext()}return s.addEventListener("webglcontextlost",E),{frame:ue,dispose:de,gl:e}}export{Ae as aperture,ye as project};
