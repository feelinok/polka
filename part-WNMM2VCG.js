import{a as Je}from"./part-6LYHZ74W.js";import{a as Ze,c as Ke}from"./part-PMJKSMRT.js";import"./part-6APMB65C.js";import{c as ue}from"./part-YCGUOFBI.js";import{S as He,U as je,e as De,m as Y,q as Ee,r as Qe,t as ze}from"./part-OWJHZETU.js";var vt=`
uniform sampler2D shelf,vents,beam,haze;
uniform vec2 extent,aim;
uniform float depth,time,lit,reply;
uniform vec3 view;
vec2 noise(vec2 q){return textureLod(haze,q/512.,0.).rg;}
vec3 waves(vec2 p){return textureLod(beam,fract(p),.8).rgb;}
vec2 boundOffset(vec2 uv){return clamp(uv,vec2(.0005),vec2(.9995));}
float mist(vec2 p){
 return dot(vec3(noise(p).r,noise(p*2.3).g,noise(p*4.7).r),vec3(.46,.33,.21));
}
vec3 summer(vec2 p,vec2 s,float day,float k,out float foam){
 float ca=0.;
 float t=time*.023;
 vec2 lightUV=p-vec2(min(.22,k*.149)-view.x*.023,-.49-depth*.77);
 float L=length(lightUV*vec2(.82,1.434));
 float pos=max(.1,st.y+.29+.62*depth);
 float cone=lightUV.x/pos;
 float sheet=lightUV.x*(1./pos+.01)+.0011*sin(p.y*41.+time);
 vec2 noiseUV=vec2(sheet*16.5+239.+time*.62,7.-time*.24);
 float rays=0.;
 rays+=(noise(noiseUV*.57).r-.51)*.312;
 rays+=(noise(noiseUV*2.527).r-.375)*.31;
 rays+=(noise(noiseUV*7.16).r-.48)*.106;
 rays+=(noise(noiseUV*10.8).g-.47)*.063;
 float gain=bell(cone*.97+.177);
 float shimmer=bell(L*.97);

 vec3 deep=mix(vec3(.012,.166,.392),vec3(.015,.063,.171),smoothstep(.09,.46,depth));
 vec3 sky=mix(vec3(.064,.647,.776),vec3(.025,.483,.655),smoothstep(.01,.25,depth));
 sky=mix(sky,vec3(.029,.334,.545),smoothstep(.23,.49,depth));
 vec3 color=mix(sky,deep,sat(.088+s.y*.961+.181*depth));
 color+=vec3(.361,.432,.287)*rays*day*1.37*gain*(.963+.41*shimmer)*(1.-s.y*.72);
 color+=vec3(.43,.428,.322)*shimmer*day*.56;
 color+=vec3(.92,.66,.31)*bell(L*5.41)*day*.94;
 float y=s.y+.54*depth;
 vec2 topUV=vec2(lightUV.x*(.71+2.*y),.018/(.114+y)+.571*y)+vec2(t,1.14*t);
 vec2 n=waves(topUV*vec2(.747,2.18)-t*2.761).gb-.5;
 vec3 a=waves(topUV*vec2(1.,5.7)+n*.141);
 vec3 b=waves(topUV*vec2(2.03,10.2)+a.gb*.023+vec2(-t*2.271,t*2.72));
 float sheen=(a.r*.53+b.r*.27)+b.g*.754-abs(a.g-.21)*.51;
 float angular=smoothstep(.27,.82,a.g*.4+b.b*.59);
 float wake=1.-smoothstep(0.,.252,y-.01*sheen);
 foam=wake;
 color+=wake*(vec3(.36,.272,.183)*(sheen-.422)+vec3(.23,.235,.231)*angular);
 color+=vec3(.92,.89,.733)*smoothstep(.43,.86,b.r)*wake*bell(L*1.39)*day*.73;
 return color;
}
float chimney(vec2 pt,vec2 src,vec2 wind,float w,out float tongue){
 float y=src.y-pt.y;
 if(y< -17.||y>1130.||abs(pt.x-src.x)>529.){tongue=0.;return 0.;}
 float up=smoothstep(-15.,12.,y);
 vec2 p=vec2(pt.x,pt.y+time*97.);
 float twist=mist(p*.007+wind);
 float wave=cos(time*.72+y*.019);
 float x=pt.x-src.x-.21*y+wave*(4.+y*.031)+(twist-.53)*(.88*y+55.);
 float r=w+.186*y;
 float body=bell(x/r);
 float heat=bell(y/68.)*bell(x/(w*1.13));
 float shape=smoothstep(.11,.86,twist+.14*body+.181*wind.x);
 tongue=heat*mix(.73,1.42,twist)*up;
 return up*body*shape*(1.-smoothstep(116.,800.,y));
}
vec4 smoke(vec2 p){
 vec2 uv=vec2(p.x+time*29.,p.y+time*98.);
 vec2 wind=vec2(mist(uv*.021),noise(.0047*uv).x)-.45;
 float s=0.,a=0.,b=0.,c=0.,d=0.,e=0.,f=0.,g=0.,h=0.,i=0.,j=0.;
 if(p.x<1500.){
    s+=chimney(p,vec2(319.,406.),wind,29.,a);
    s+=chimney(p,vec2(997.,744.),wind,31.,b);
    s+=chimney(p,vec2(856.,660.),wind,65.,c);
    s+=chimney(p,vec2(630.,791.),wind,43.,d);
 }
 if(p.x>1050.){
    s+=chimney(p,vec2(1530.,675.),wind,24.,e);
    s+=chimney(p,vec2(2120.,424.),wind,38.,f);
    s+=chimney(p,vec2(2553.,296.),wind,31.,g);
    s+=chimney(p,vec2(1744.,502.),wind,48.,h);
    s+=chimney(p,vec2(1796.,713.),wind,47.,i);
    s+=chimney(p,vec2(1591.,829.),wind,47.,j);
 }
 float ember=a+b+c+d+e+f+g+h+i+j;
 vec3 color=vec3(.132,.138,.228)+s*(.3+wind.x)*vec3(.35,.112,.037);
 return vec4(color+vec3(1.68,.484,.118)*ember,sat(s*.84+ember*.32));
}
void main(){
 float ratio=extent.x/extent.y;
 vec2 center=(st-.5)*vec2(ratio,1.);
 float mobile=1.-smoothstep(.44,1.1,ratio);
 float wide=min(2.226,ratio+mobile*.28);
 float zoom=1.0-.061*depth;
 vec2 axis=vec2(1340.*wide,1360.+267.*mobile)*zoom;
 if(axis.x>2730.)axis.y*=2730./axis.x;
 axis.x=min(axis.x,2730.);
 float surface=1.-smoothstep(.111,.621,depth);
 vec2 look=vec2(1.,.84)*view.xy;
 vec2 map=center*vec2(axis.x/ratio,axis.y)+look*vec2(39.,26.)+vec2(1420.,636.+133.*mobile);
 vec2 n=noise(map*.003+time*.13)-.5;
 vec2 p=center+look*.009+.003*n;
 vec2 drift=vec2(time*.025,-time*.011);
 float black=smoothstep(.305,.703,depth);
 float scatter=smoothstep(.178,.412,depth);
 vec3 water=vec3(.013,.035,.089)+vec3(.013,.067,.116)*bell((p.x+.29)*.96)*bell((p.y+.73)*1.3);
 vec3 rgb=vec3(.0035,.012,.033)+bell((p.x-.063)*1.6)*bell((p.y+.18)*1.41)*vec3(.001,.024,.067);
 if(depth<.7){
    float edge=0.;
    vec3 first=summer(p,st,surface,ratio,edge);
    first=mix(first,water,smoothstep(.307,.611,depth));
    if(depth<.337){
       vec2 uv=map+vec2(-21.+cos(time*.76)*6.,depth*6283.-73.);
       float closeup=smoothstep(1326.,1522.,uv.y);
       if(uv.y>-.05&&uv.y<1756.){
         uv.x+=noise(uv*.006+drift*5.).x*6.;
         vec2 shortUV=uv/vec2(2840.,1760.);
         float lo=log2(max(axis.x*1.34/extent.x,1.));
         vec4 scape=textureLod(shelf,shortUV,lo);
         vec2 a=uv*vec2(.0019,.00245)+n*.12;
         float ca=.077+.53*waves(a+drift*1.49).r+.58*waves(a*1.2-drift).r;
         ca=smoothstep(.233,.947,ca)*(1.-st.y*.281);
         vec3 surfaceColor=scape.rgb*vec3(.926,.988,.976)+ca*vec3(.099,.25,.261)*scape.rgb*2.7;
         surfaceColor+=ca*vec3(.019,.041,.042);
         float h=bell((st.x-.53)*2.7)*(1.-closeup);
         surfaceColor+=h*vec3(.001,.062,.069);
         surfaceColor=mix(surfaceColor,first,.26*h+.14*smoothstep(.81,1.,depth*6.12));
         first=mix(first,surfaceColor,scape.a*(1.-smoothstep(1453.,1726.,uv.y)));
       }
    }
    rgb=mix(first,rgb,black);
 }
 if(depth>.649){
   vec2 uv=map+vec2(129.*mobile+3.,(depth-1.)*4901.+109.);
   float orange=smoothstep(.705,1.,depth);
   float plume=mist(vec2(map.x*.00371,uv.y*.00263+time*.15));
   float cool=bell((uv.x-1350.)*.00136)*bell((uv.y-360.)*.0011);
   vec3 f=vec3(.01,.038,.103)+vec3(.114,.076,.152)*cool*plume;
   rgb=mix(rgb,f,smoothstep(.655,.974,depth));
   vec4 vapor=smoke(uv);
   rgb+=vec3(.226,.051,.052)*orange*cool*plume;
   if(uv.y>0.){
     float lo=log2(max(axis.x*1.36/extent.x,1.));
     vec2 dv=vec2(plume*1.7,0.);
     vec4 chimney=textureLod(vents,(uv+dv)/vec2(2840.,1760.),lo);
     rgb=mix(rgb,chimney.rgb*vec3(.993,.897,.916),chimney.a);
   }
   rgb=mix(rgb,vapor.rgb,vapor.a*orange);
   vec2 co=uv*vec2(.001,.0012);
   float sparks=noise(co*vec2(244.,177.)+vec2(0.,time*8.61)).r;
   rgb+=vec3(.51,.054,.008)*orange*bell(co.y-1.31)*smoothstep(.886,.995,sparks)*plume;
 }
 vec2 off=st-aim;
 off.x*=ratio;
 float dist=length(off);
 float lamp=lit*bell(3.94*dist);
 float stroke=reply>0.?1.-smoothstep(0.,1.07,reply):0.;
 float pulse=stroke*bell((dist-reply*1.91)*58.);
 rgb+=vec3(.31,.621,.841)*(pulse*.49+lamp*.114);
 rgb*=1.+lit*lamp*.24;
 rgb=mix(rgb,rgb*vec3(.6,.79,.8),smoothstep(.33,.85,length(st-.5)));
 float d=noise(gl_FragCoord.xy).r;
 pigment=vec4(rgb+(d-.5)*(.017+.013*surface),1.);
}`;function et(a,c,o){let t=Ke(a,vt,{shelf:c[0],vents:c[1],beam:c[2],haze:null},o);if(!t)return null;let{gl:e,at:r}=t;return{draw(l){let{t:p,p:E,x:P,y:q,speed:s,lx:i,ly:f,tap:C,ping:h}=l;e.uniform2f(r.extent,a.width,a.height),e.uniform2f(r.aim,i,f),e.uniform1f(r.time,p),e.uniform1f(r.depth,E),e.uniform1f(r.lit,C),e.uniform1f(r.reply,h),e.uniform3f(r.view,P,q,s),t.draw()},dispose:t.dispose}}function tt(a,c){let o=a.getContext("2d",{alpha:!1});return{draw({p:t,x:e,y:r,t:l,lx:p,ly:E,tap:P,ping:q}){let s=a.width,i=a.height,f=Y(1-t*1.67),C=Y((t-.663)*3),h=s/i,d=Y((1.1-h)/.66),y=Y(h+.28*d,.5,2.226)*1340,U=1360+261*d;y>2730&&(U*=2730/y,y=2730);let b=1420-y*.5+e*37,g=636+131*d-U*.5+r*23;o.fillStyle="#02081a",o.fillRect(0,0,s,i);let T=o.createLinearGradient(0,0,0,i);if(T.addColorStop(0,"#53e3ec"),T.addColorStop(.264,"#0893bd"),T.addColorStop(.68,"#067c99"),T.addColorStop(1,"#055579"),o.globalAlpha=f,o.fillStyle=T,o.fillRect(0,0,s,i),f){let m=s*.5+i*Math.min(.22,h*.148);o.save(),o.globalCompositeOperation="screen";let k=o.createRadialGradient(m,0,0,m,0,i);k.addColorStop(0,"#fffbd4"),k.addColorStop(.22,"#b9edd550"),k.addColorStop(1,"#d8f5ff00"),o.fillStyle=k,o.fillRect(0,0,s,i);for(let x=0;x<52;x++){let w=s*((x+.5)/47+Math.sin(l*.49+x*44.3)*.09);o.beginPath(),o.moveTo(m+(w-m)*.37,0),o.lineTo(w,i),o.lineTo(w+(12+Math.sin(x)*10)*s/1024,i),o.closePath(),o.globalAlpha=f*(.041+Math.sin(x*-.71)*.022),o.fill()}o.restore()}if(o.globalAlpha=1,t<.35&&o.drawImage(c[0],-s*b/y,-i*(g+t*6283)/U,s*2840/y,i*1760/U),C&&(o.globalAlpha=C,o.fillStyle="#241837",o.fillRect(0,0,s,i),o.drawImage(c[1],-s*(b+129*d)/y,-i*(g+(t-1)*4901+109)/U,s*2840/y,i*1760/U),o.globalAlpha=1),P>0){let m=o.createRadialGradient(p*s,i*E,2,p*s,i*E,i*.27);m.addColorStop(0,"#bce9fd2a"),m.addColorStop(1,"#a9ecff00"),o.globalAlpha=P,o.fillStyle=m,o.fillRect(0,0,s,i),o.globalAlpha=1}q>0&&q<.89&&(o.strokeStyle="#cbfbff81",o.lineWidth=2.1,o.beginPath(),o.arc(p*s,E*i,i*q*1.91,0,2*Math.PI),o.stroke())},dispose(){}}}var{abs:Vt,exp:Se,sin:oe,cos:ve,min:gt,max:bt,hypot:yt,pow:Xt,atan2:Ot,PI:Qt}=Math,te=84,de=45;var xt=1210,wt=`#version 300 es
precision highp float;
layout(location=0) in vec3 position;
layout(location=1) in vec2 st;
out vec2 uv;
out vec3 world;
void main(){
  uv=st;
  world=position;
  gl_Position=vec4(position.x,-position.y,position.z,1.+position.z*.56);
}`,Tt=`#version 300 es
precision highp float;
in vec2 uv;
in vec3 world;
out vec4 ray;
uniform sampler2D skin;
uniform vec3 murk;
uniform vec4 edge;
uniform vec4 lamp;
void main(){
 vec4 col=uv.y<-.57?vec4(.024,.094,.156,1.):texture(skin,uv);
 if(col.a<.065)discard;
 vec3 normal=normalize(cross(dFdx(world),dFdy(world)));
 float rim=1.-abs(normal.z);
 float u=uv.x-.5;
 float v=uv.y-.443;
 float g=dot(normal,normalize(vec3(.55,-.83,.31)));
 float soft=clamp(.62+world.z*-.9+.26*g,.21,.95);
 float shine=pow(max(.0,rim),1.98);
 vec2 pt=world.xy-lamp.xy;
 float light=exp(-dot(pt,pt)*5.)*lamp.z;
 vec3 reflected=col.rgb*soft*vec3(.62,.92,.98);
 vec3 fresnel=clamp(shine+.23*light,0.,1.)*vec3(.105,.393,.442);
 vec3 wet=col.rgb*(.28+.11*sin(edge.x+13.*u+7.*v))*vec3(.62,.86,1.);
 vec3 foam=vec3(.44,.74,.91)*light*(.26+.96*abs(normal.z))*col.b;
 vec3 flesh=reflected+wet+fresnel+foam;
 vec3 water=mix(flesh,murk,edge.y+world.z*.15);
 vec3 detail=vec3(.72,.86,.98)*(.19+.19*edge.z)*rim*.34;
 water=mix(water,detail,edge.y*.23);
 ray=vec4(water,col.a*edge.w);
}`;function Et(a,c,o){let t=a.getContext("webgl2",{alpha:!0,premultipliedAlpha:!1,antialias:!0,depth:!0});if(!t)return;let e=t.createProgram();for(let[s,i]of[[wt,t.VERTEX_SHADER],[Tt,t.FRAGMENT_SHADER]]){let f=t.createShader(i);if(t.shaderSource(f,s),t.compileShader(f),!t.getShaderParameter(f,t.COMPILE_STATUS))throw Error(t.getShaderInfoLog(f));t.attachShader(e,f),t.deleteShader(f)}if(t.linkProgram(e),!t.getProgramParameter(e,t.LINK_STATUS))throw Error(t.getProgramInfoLog(e));t.useProgram(e);let r=Object.fromEntries(["skin","murk","edge","lamp"].map(s=>[s,t.getUniformLocation(e,s)])),l=t.createTexture();t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,l),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,t.RGBA,t.UNSIGNED_BYTE,c),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR_MIPMAP_LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.generateMipmap(t.TEXTURE_2D),t.uniform1i(r.skin,0);let p=t.createBuffer(),E=t.createBuffer();t.bindBuffer(t.ARRAY_BUFFER,p),t.enableVertexAttribArray(0),t.enableVertexAttribArray(1),t.vertexAttribPointer(0,3,t.FLOAT,!1,20,0),t.vertexAttribPointer(1,2,t.FLOAT,!1,20,12),t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,E);let P=[];function q(s,i,f=0){for(let C=0;C<i;C++)for(let h=0;h<s;h++){let d=f+h+C*(s+1),y=d+s+1;P.push(d,y,d+1,y,d+1,y+1)}}return q(te,de),q(1,40,(te+1)*(de+1)),t.bufferData(t.ELEMENT_ARRAY_BUFFER,new Uint16Array(P),t.STATIC_DRAW),t.enable(t.DEPTH_TEST),t.depthFunc(t.LESS),t.clearColor(0,0,0,0),a.addEventListener("webglcontextlost",o),{start(){t.viewport(0,0,a.width,a.height),t.clear(t.COLOR_BUFFER_BIT|t.DEPTH_BUFFER_BIT)},draw(s,i,f){t.bufferData(t.ARRAY_BUFFER,s,t.DYNAMIC_DRAW);let{alpha:C,mist:h,p:d,x:y,y:U,light:b}=f;t.uniform4f(r.edge,i,h,d,C),t.uniform4f(r.lamp,y*2-1,U*2-1,b,d),t.uniform3f(r.murk,.003,.125-d*.016,.247-d*.067),t.drawElements(t.TRIANGLES,P.length,t.UNSIGNED_SHORT,0)},dispose(){a.removeEventListener("webglcontextlost",o),t.deleteBuffer(p),t.deleteBuffer(E),t.deleteTexture(l),t.deleteProgram(e),t.getExtension("WEBGL_lose_context")?.loseContext()}}}function St(a,c){let o=a.getContext("2d"),t=document.createElement("canvas");t.width=960,t.height=553;let e=t.getContext("2d");return e.drawImage(c,0,0,t.width,t.height),e.globalCompositeOperation="source-atop",e.fillStyle="#00355551",e.fillRect(0,0,t.width,t.height),{start(){o.clearRect(0,0,a.width,a.height)},draw(r,l,{alpha:p,mist:E,light:P}){let q=a.width*.5,s=a.height*.5,i=b=>{let g=b*5,T=1/(1+r[g+2]*.56);return[(1+r[g]*T)*q,(1+r[g+1]*T)*s]};o.save(),o.globalAlpha=p*(1-E*.97),o.imageSmoothingEnabled=!0;let f=t.width/te,C=t.height/de,h=3,d=3;for(let b=0;b<de;b+=d)for(let g=0;g<te;g+=h){let T=g+b*(te+1),m=T+d*(te+1),[k,x]=i(T),[w,u]=i(T+h),[v,A]=i(m);o.setTransform((w-k)/(f*h),(u-x)/(f*h),(v-k)/(C*d),(A-x)/(C*d),k,x),o.drawImage(t,g*f,b*C,f*h+2,C*d+2,0,0,f*h+2,C*d+2)}o.resetTransform(),o.strokeStyle="#0c1931",o.lineCap="round";let y,U=(te+1)*(de+1);for(let b=0;b<=40;b++){let g=i(U+b*2);y&&(o.lineWidth=bt(.66,s*.023*(1-b/41)),o.beginPath(),o.moveTo(...y),o.lineTo(...g),o.stroke()),y=g}o.restore()},dispose(){}}}var Ye=a=>a*a*(3-2*a);function kt(a,c,o,t,e,r,l,p,E,P){let q=ve(r),s=oe(r),i=ve(l),f=oe(l),C=ve(p),h=oe(p);function d(b,g,T,m,k){let x=b*q+T*s,w=T*q-b*s,u=g*C-w*h,v=g*h+w*C,A=a.i,F=x*i-u*f,L=x*f+u*i,R=v*.29*e+P;a[A]=F*t+c*(1+R*.56),a[A+1]=L*e+o*(1+R*.56),a[A+2]=R,a[A+3]=m,a[A+4]=k,a.i=A+5}a.i=0;for(let b=0;b<=de;b++){let g=b/de,T=(g*xt-468)/1050,m=b*(te+1)*5,k=oe(E*.7+T)*.026;for(let x=-1;x<=1;x+=2){let w=0,u=-.018;for(let v=x===-1?0:1;v<=te/2;v++){let A=v/(te/2),F=(1+x*A)/2;a.i=m+5*(te/2+v*x);let L=Y((A-.142)*1.64),R=E-1.217*A-.888*T+.13*x,M=L*(.84*oe(R)+.279*oe(1.73*R-.91)+.13);v&&(w+=x*ve(M)*2/te,u+=oe(M)*2/te);let D=Se(-T*T*5.8),O=Se(-17.5*A*A),W=Se(-((A-.167)**2)*107)*Se(-((T+.352)**2)*147),$=.142*D*O+.045*W,B=.044*oe(E-1.62*T+.24*x)*L;d(w,T+k*L,u-$-.017*D+B,F,g)}}}let y=0,U=0;for(let b=0;b<=40;b++){let g=b*.025,T=.0091*(1-g*.9),m=E*.71-4.27*g;y+=oe(m)*g*.009,U+=ve(m)*.0037;for(let k of[-1,1])d(y+k*T,.459+g*.799,U-.054-.032*g,0,-1)}return a}function qe(a,c,o=!1,t){let e=new Float32Array(((te+1)*(de+1)+82)*5),r=o?null:Et(a,c,t);return r||(r=St(a,c)),{draw({p:l,t:p,x:E,y:P,px:q,py:s,lx:i,ly:f,tap:C,ping:h}){if(r.start(),l<.061||l>.571)return;let d=a.width/a.height,y=Ye(Y((1.33-d)/.883)),U=Ye(Y((l-.065)/.127))*Ye(Y((.565-l)/.168)),b=l-.323;for(let g=2;g>=0;g--){let T=g>0,m=g%2?-1:1,k=T?g===1?.323:.148:1,x=-oe(p*.201-.716)*(T?.58:.184),w=k*gt(1.239,d*(.698+.283*y)),u=T?m*.54-.298+x+.06*E:.111+.041*E+.74*b+x,v=-b*7.18-(T?.362+.18*g:.029)+.053*P+.044*oe(p*.98),A=(T?p*1.84:p*1.21)+.31*g+.056,F=-.631-y*.369-.166*ve(p*.159)+.073*E-.54*b-(T?.312:0),L=.214+.369*oe(p*.371)+b*2-.18*y,R=.137*oe(p*.46)+.081*E+.094*m+.082*ve(A),M=yt((i-.5-u*.5)*d,f-.5-v*.5),D=h>=0&&h<1?Se(-((M-1.91*h)**2)*21)*.38:0;kt(e,u,v,w/d,w,R,F,L,A,g*.186),r.draw(e,p,{alpha:U*(T?.41:.976),mist:T?.66:.068,p:l,x:i,y:f,light:C+D})}},dispose(){r.dispose()}}}var{PI:ke,cos:Pe,sin:ge,max:Ae,min:Le,exp:_e,abs:At,hypot:ot,floor:at}=Math,Ce=ke*2,pe=a=>Le(1,Ae(0,a)),we=a=>a-Math.floor(a),nt=(a,c)=>c>0&&c<1?_e(-((a-c*1.91)**2)*56):0;function Ct(){let a=document.createElement("canvas"),c=a.getContext("2d");a.width=a.height=112,c.translate(56,56),c.scale(1,.89);let o=c.createRadialGradient(0,0,2,-1,0,49);for(let[e,r]of[[0,"#537dd10c"],[.69,"#041b431c"],[.83,"#03081643"],[.93,"#7fc7e570"],[.97,"#8adbd49a"],[1,"#2b649b00"]])o.addColorStop(e,r);c.fillStyle=o,c.beginPath(),c.arc(0,0,50,0,Ce),c.fill();function t(e,r,l,p,E){c.strokeStyle=p,c.lineWidth=E,c.beginPath(),c.arc(0,0,e,r,l),c.stroke()}return c.lineCap="round",t(42,1.11*ke,1.66*ke,"#aaefff91",3.5),t(40,1.21*ke,1.32*ke,"#eefeffef",7.1),t(45,.14,.55,"#76d9ffc8",4),t(33,.85,1.53,"#fff6e68c",4.7),a}var st=[["#03182e","#186783","#0f587e","#9cc4c7"],["#08314f","#078db3","#0d5490","#a1ffff"],["#932438","#ffb32c","#d64b2c","#ffe282"],["#fc8034","#7e1729","#ff6c1e","#fff8ab"]];function Mt(a,c,o){let t=document.createElement("canvas"),e=t.getContext("2d");t.width=184,t.height=108;let[r,l,p,E]=st[a];e.translate(107,54),e.scale(1,.85);let P=(h,d,y=0)=>{let U=new Path2D(h);y?(e.strokeStyle=d,e.lineWidth=y,e.stroke(U)):(e.fillStyle=d,e.fill(U))},q=(h,d,...y)=>{let U=e.createLinearGradient(0,h,0,d);return y.forEach((b,g)=>U.addColorStop(g/(y.length-1),b)),U},s=(h,d,y,U)=>{e.fillStyle=U,e.beginPath(),e.arc(h,d,y,0,Ce),e.fill()},i=Math.sin(o)*11,f=-88+Pe(o)*7;P(`M-39 ${i*.43-5} Q-64 ${i*.7-13} ${f} ${i-36}L${f+19} ${i}L${f+2} ${i+31}Q-64 ${i+20} -38 ${i*.41+6}Z`,q(-19,17,r,l,p)),P("M-19 -18L4 -37L37 -23L21 3Z",r),P("M-41 4Q-11 45 9 34L2 9Z",p);let C=`M-51 ${i*.36} Q-3 -36 24 -25Q46 -19 64 0Q35 30 8 24Q-32 14 -51 ${i*.36+7}Z`;return P(C,q(-26,20,r,l,p,E)),e.save(),e.clip(new Path2D(C)),a>1&&(P("M-11 -22Q-23 5 -9 18M25 -32Q1 -4 17 28",a===3?"#fafdff":"#211635",11),P("M36 -21Q15 2 36 15","#fed689",9)),P("M-42 -9 Q22 -16 56 -5","#e6fff68f",2),P("M51 -2Q69 0 55 6","#03141f",2.2),e.restore(),P("M24 -2 Q3 6 -11 14 Q16 17 24 -2",p),s(43,-6,6,E),s(43,-6,4,"#06071a"),s(45,-8,1.3,"white"),t}function Be(a){let c=document.createElement("canvas"),o=c.getContext("2d");c.width=c.height=72;let t=o.createRadialGradient(36,36,1,36,36,36);for(let[e,r]of[[0,"#fff8df"],[.116,a+"ee"],[.26,a+"5a"],[.5,a+"25"],[1,a+"00"]])t.addColorStop(e,r);return o.fillStyle=t,o.fillRect(0,0,72,72),c}function lt(){let a=Ct(),c=Be("#c5f4fb"),o=Be("#58ebff"),t=Be("#ff7228"),e=st.map((s,i)=>Array.from({length:12},(f,C)=>Mt(i,0,C*Ce/12))),r=33109,l=()=>(r=Math.imul(r,1664525)+1013904223>>>0,r/4294967296),p=Array.from({length:477},(s,i)=>[l(),l(),l(),l(),l(),i%29]),E=Array.from({length:153},(s,i)=>({id:i<56?0:i<110?1:i<140?2:3,phase:l()*Ce,dx:l()+l()-1,dy:(l()+l()+l())/3-.5,z:l(),u:0,v:0})),P=0;function q(s,i,f,C){let{p:h,t:d,x:y,y:U,tap:b,lx:g,ly:T,ping:m,speed:k}=C,x=Le(i*1.35,f),w=Le(.048,Ae(0,d-P));P=d;let u=pe(1-(h-.035)*5),v=pe((h-.09)*10)*pe(1-(h-.388)*9),A=pe((h-.415)*6.12),F=pe((h-.784)*7.38);if(s.save(),u>0||v>0){s.imageSmoothingEnabled=!0;let L=pe((i/f-.7)*1.6);for(let R of E){let{id:M,dx:D,dy:O,z:W,phase:$}=R,B=M<2,_=v>u,z=M===1||M===2?-1:1,G=d*[.031,.026,.039,.023][M],se=(we(G+[.296,.611,.328,.148][M]+.044*ge(d*.47+M))*1.6-.8)*z,le=_?M===0?.23:.58:M===0?.31:M===1?.47:M===2?.611:.76,J=_?(h-.302)*2.11:h*3.91,j=(.5+se)*i+x*D*(B?.43:.438),N=f*(le-J)+x*((B?.31:.26)*O+.075*ge(.61*d+D*1.81+M)+.017*ge(1.32*d+$));j+=x*(.027*Pe(.61*d+$)+y*.034*W),N+=x*U*.034*W;let Z=(j-i*g)/x,ee=(N-f*T)/x,ne=ot(Z,ee),he=m>0?nt(ne*x/f,m):0,Q=_e(-ne*ne*46)*b+he*.47,ce=1-_e(-5.07*w);R.u+=(Z/Ae(.03,ne)*Q*.156-R.u)*ce,R.v+=(ee/Ae(.03,ne)*Q*.156-R.v)*ce;let H=x*((B?.014:.027)+W*(B?.016:.032))*(_?.797:1);if(j+=R.u*x,N+=R.v*x,j<-H||N<-H||j>i+H||N>f+H)continue;let Te=.21*Pe(d*.61+D*1.81+M)+R.v*3.47+.173*ge(d*1.32+$),fe=we($+d*(1.86+W*.57)),K=H*(.82+.18*Pe($+d*1.34));s.save(),s.translate(j,N),s.scale(z,1),s.rotate(Te),s.globalAlpha=(B?.31+W*.31:.74+W*.26)*Ae(u,v)*(_?.54:1),s.drawImage(e[_?0:M][Math.floor(12*fe)],-.5*K,-.25*H,K,.49*H),s.restore()}}s.globalCompositeOperation="lighter";for(let[L,R,M,D,O,W]of p){let $=we(L+y*.043*M+.041*ge(d*.116*D+R*Ce)+d*(D-.32)*.0017),B=we(R+U*.033*M-h*(1.1+M*2.66)-d*(.0013+.0092*M*M)),_=$*i,z=B*f,G=ot((_-g*i)/f,(z-T*f)/f),se=nt(G,m),le=b*_e(-G*G*12),J=(.25+.4*D)*(.71+.29*ge(d*.57+O*19)),j=F>.6&&D>.39,N=(j?3.92:O*2.11)+M*M*(.002+.01*D)*x;W===1&&(N+=x*.037),s.globalAlpha=pe((J+le*.56+se*.87)*(W===1?.35:.96));let Z=1+Le(At(k)*.33,2)+M*.27;s.drawImage(j?t:A>.3&&O>.35?o:c,_-N*.5,z-N*Z*.5,N,N*Z)}s.globalCompositeOperation="source-over";for(let L=0;L<46;L++){let[R,M,D,O,W]=p[L],$=we(M*.21+d*(.062+L%5*.0047)+at(L/5)*.716+h*7.09),B=we(.144+at(L/5)*.429),_=(B+.021*D)*i+x*(.029*ge($*13+B)+y*.021),z=(1.063-$*1.22)*f,G=x*.0021*(.81+O)+(L%5===0?.009:.003)*O*x;s.globalAlpha=pe(.37+.23*D+u*.349),s.drawImage(a,_-G,z-G,G*2.16,G*2)}s.restore()}return q}var{PI:ct,sin:V,cos:ae,sqrt:rt,abs:Fe,exp:Rt,min:Pt,max:ie,hypot:Lt}=Math,Ue=2*ct,it=["#7975ff","#3e8eff","#49ffff","#6effa4","#ffedf5","#ff83bb","#ffbd76","#90d1ff","#59dfff"],We=(a,c,o,...t)=>{let e=a.createRadialGradient(0,0,c,0,0,o);for(let[r,l]of t)e.addColorStop(r,l);return e},_t=(a,c,o)=>{let t=We(a,0,o,[0,c+"f5"],[.077,c+"c6"],[.31,c+"47"],[1,c+"00"]);a.fillStyle=t,a.fillRect(-o,-o,2*o,2*o)};function Ut(){let a=t=>{let e=document.createElement("canvas");e.width=e.height=64;let r=e.getContext("2d");return r.translate(32,32),_t(r,t,31),e},c=it.map(a),o=Array.from({length:340},(t,e)=>{let r=Math.sqrt((e+.2)*.235636%1),l=e*.7517795%1*Ue;return[r*ae(l),r*V(l),e%10/10,(e+.17)*.6181%1]});return function(e,r,l,p,E,P,q){let s=l<74,i=l,f=e.globalAlpha,C=q*.963,h=.23*r+.71*E+.21*V(r*.56)+.38*C,d=.17*V(r*.29+1.65*E)+P*.26,y=.948+.031*V(r*1.681)+.061*C,U=1.22-.042*V(r*1.681);e.save(),e.lineJoin="round",e.lineCap="round",e.globalCompositeOperation="lighter",e.rotate(d);let b=e.createRadialGradient(0,0,0,0,0,l*2.93);b.addColorStop(0,p?"#5f174123":"#073d6e2a"),b.addColorStop(.48,p?"#4d153532":"#09235940"),b.addColorStop(1,"#091a7900"),e.fillStyle=b,e.fillRect(-l*3,-l*3,l*6,l*6);function g(){let w=new Path2D,u=y*l,v=l*U;return w.moveTo(-.173*u,-v),w.bezierCurveTo(-u,-.96*v,-u*1.24,-v*.13,-u*.819,.472*v),w.bezierCurveTo(-u*.714,.662*v,-u*.441,.916*v,-u*.193,v*.96),w.quadraticCurveTo(0,v*1.076,u*.193,v*.96),w.bezierCurveTo(u*.472,v*.875,u*.721,v*.684,u*.82,v*.479),w.bezierCurveTo(u*1.24,-v*.13,u,-.964*v,u*.168,-v),w.quadraticCurveTo(0,-v*1.009,-u*.173,-v),w}let T=g();e.save(),e.clip(T),e.scale(1,U/y),e.fillStyle=We(e,0,l*y*1.049,[0,"#00234542"],[.37,"#1a054c36"],[.68,p?"#5a18353d":"#14306458"],[.85,"#4732b839"],[.93,p?"#f7518482":"#0372a77f"],[.971,"#34a9c291"],[1,"#c3d1da41"]),e.fillRect(-l*1.27,-l*1.27,2.55*l,2.55*l),e.restore();let m=l*.006;e.lineWidth=ie(.56,m),e.strokeStyle=p?"#ffa1a797":"#80ddffa5",e.stroke(T),e.globalAlpha=f*.58,e.lineWidth=m*5.8,e.strokeStyle=p?"#ed80b22e":"#138aff59",e.stroke(T),e.globalAlpha=f;for(let w of[-1,1]){let u=w*(.83+.04*ae(h)),v=new Path2D,A=new Path2D,F=new Path2D,L=-.3*l,R=.42*l*w,M=2.85+.49*V(h+w),D=L;v.moveTo(R,D);let O=0,W=s?42:112;for(let $=0;$<=W;$++){let B=$/W,_=w*(.46*ae(-2.27+B*3.241)+.42*V(r*.73-B*6-.43*w)+.17*V(r*.53-B*11))+P*B*.72;if(R+=V(_)*l*M/W,D+=ae(_)*l*M/W,v.lineTo(R,D),$%2===0){let z=(.096+.42*V(B*ct))*l*(.817+.26*V(r*.75+$*4.95)),G=w*z*(.51+.24*ae(h)+.14*V($*8.41));A.moveTo(R,D),A.quadraticCurveTo(R-G,D+z*.3,R-G*.32,D+z),$%4===0&&(F.moveTo(R+m,D),F.quadraticCurveTo(R+G*1.46,D+z*.7,R+G*.87,D+z*1.33))}}e.strokeStyle=p?"#f76d9e9c":"#649aff9b",e.lineWidth=ie(.53,m*1.39),e.stroke(v),e.strokeStyle="#1e53f62d",e.lineWidth=ie(.7,m*5.75),e.stroke(v),e.strokeStyle=p?"#f7857551":"#84d7ff4b",e.lineWidth=ie(.33,m*.62),e.stroke(A),e.strokeStyle=p?"#ef5a6c69":"#1988fd61",e.lineWidth=ie(.4,m*.64),e.stroke(F)}let k=Array.from({length:8},(w,u)=>[u,ae(h+u*Ue/8)]).sort((w,u)=>w[1]-u[1]);function x(){e.save(),e.scale(l,l),e.lineWidth=.0077,e.strokeStyle="#2c6cff5a",e.fillStyle=We(e,0,.644,[0,"#c1277899"],[.26,"#87117652"],[.86,"#4148de31"],[1,"#27081600"]),e.fillRect(-1,-1,2,2);for(let w of[-1,1]){e.save(),e.scale(w,1);let u=new Path2D("M0 -.84 C-.12 -.62 -.42 -.15 -.3 .16 C-.21 .53 -.09 .1 0 .89 C.05 .04 -.16 .38 -.16 -.01 Q-.12 -.41 0 -.84");e.strokeStyle="#ffa6828e",e.lineWidth=.0057,e.stroke(u),e.fillStyle=p?"#ff7d3779":"#e049525a",e.fill(u),e.strokeStyle="#be52938f";for(let v=0;v<9;v++){let A=.02*v,F=.0087*v;e.lineWidth=.007,e.beginPath(),e.moveTo(-.04,.805-A),e.bezierCurveTo(-.01,.27-F,-.226-A,.22,-.224-A,.035),e.bezierCurveTo(-.32-A,-.197-F,-.041-A,-.439,-.026,-.659-A),e.stroke()}e.restore()}if(e.restore(),!s){e.fillStyle="#d7fbff6d";for(let[w,u,v,A]of o){let F=w*l*(.87-.11*u),L=u*l*1.176;e.globalAlpha=f*(.44+.39*V(h*11+v*Ue+A*9)),e.fillRect(F,L,1+A,1.41+v)}}e.globalAlpha=f}for(let w=0;w<k.length;w++){w===4&&x();let[u,v]=k[w];if(s&&v<-.25)continue;let A=s?21:65,F=new Path2D,L=u*Ue/8,R=v<0,M=f*(R?.208:.87),D=h+L,O,W,$=0;for(let B=0;B<A;B++){let _=B/(A-1),z=(_-.5)*2,G=z*.91,se=.996+.06*V(r*2+L+z*.6),le=y*.945*rt(ie(0,1-G*G))*(1-.206*G)*se,J=D+.063*V(r*.52+G*5.16),j=ae(J),N=l*le*V(J),Z=l*(G*U+le*j*.21),ee=(.106*Fe(j)+.042)*l*(1-z*z*.443);B?F.lineTo(N,Z):F.moveTo(N,Z);let ne=z*8.2-.26*E-r*(1.54+.06*ae(E*3.19))+1.73*u,he=.5+.5*ae(ne*5.12),Q=.5+.5*ae(r*4.2+z*13+.92*L+z*z*.41),ce=.77+.17*V(z*13+L+1),be=Dt(u)*V(J)*z*.49,ye=Fe(9+It(r*1.87+8.72*z+L*2.47)),H=Y(.16+Q**3*.93+he**4*.46+(s?.02:0)+C*.611,0,1.39),Te=it[ye%9],fe=N-ee*.6,K=Z+be*ee,Re=N+ee*.6,xe=Z-be*ee;if(e.globalAlpha=Y(M*(.35+H*.78)),e.lineWidth=ie(.71,l*(s?.008:.0092)*(1+he)),e.strokeStyle=Te,e.beginPath(),e.moveTo(fe,K),e.quadraticCurveTo(N,Z+l*.035,Re,xe),e.stroke(),H>.361){let me=ee*3.41*rt(H);e.globalAlpha=Y(M*(.14+H*.31)),e.drawImage(c[ye%9],N-me*.5,Z-me*.5,me,me)}!R&&H>.65&&!s&&(e.fillStyle="#d5cdff",e.fillRect(fe,K,m*2.1,m*2.1))}e.globalAlpha=M*.89,e.strokeStyle=R?"#2a8bc9":"#aecfee",e.lineWidth=ie(.41,l*.0076),e.stroke(F),e.globalAlpha=M*.336,e.strokeStyle="#507af9",e.lineWidth=ie(.55,l*.064),e.stroke(F)}e.restore()}}var It=Math.floor,Dt=a=>a%2===0?1:-1;function ft(){let a=Ut(),c=[[.118,.64,.052,.62,0,1.14],[.601,.164,.049,.57,1,-.36],[.879,.56,.039,.636,0,-.09],[.049,.85,.039,.543,0,.76],[.306,.256,.059,.774,1,.43],[.87,.232,.07,.615,0,-.26],[.39,.74,.126,.75,0,-.57],[.757,.76,.09,.719,1,-.49],[.312,.34,.112,.63,1,-.87],[.65,.59,.169,.672,0,.36]];return function(t,e,r,{p:l,t:p,x:E,y:P,lx:q,ly:s,tap:i,ping:f,speed:C}){if(l<.336||l>.921)return;let h=Y(1-(e/r-.49)*1.62);for(let d=0;d<c.length;d++){let[y,U,b,g,T,m]=c[d],k=l-g,x=d===c.length-1,w=(y+(x?-.105*h:.023)+.032*ae(p*.451+d)+.064*E)*e,u=(U-(x?.09:0)+.03*V(p*.5+d)+.026*P-k*(x?4.45:4.01))*r,v=Lt(w-e*q,u-r*s)/r,A=f>=0&&f<1.1?Rt(-((v-1.91*f)**2)*69):0,F=Pt(e*1.22,r)*b*(1+.06*ae(d*10+p*.21)),L=Y(1.62-Fe(k)*7)*Y((.92-l)*8)*Y(3.6*(l-.34));L<.001||u>r+F*1.9||u<-F*4.27||(t.save(),t.translate(w,u),t.rotate(m-.27+.02*E),t.globalAlpha=Y(L*(.58+b*2.9+.59*A+i*.31)),a(t,p*(.77+d*.067),F,T,d,C,A),t.restore())}}}function dt(a,c,o=!1){let t=lt(),e=ft(),r=document.createElement("canvas");r.className=a.className,r.style.cssText=a.style.cssText,r.setAttribute("aria-hidden","true"),a.after(r);let l=r.getContext("2d"),p,E=a;function P(){p?.dispose();let s=E.cloneNode(!1);E.replaceWith(s),E=s,p=qe(s,c,!0,()=>{})}try{p=qe(a,c,o,P)}catch(s){console.warn("Дуга",s),P()}let q=!1;return E.style.visibility="hidden",{draw(s){let i=a.width,f=a.height;(r.width!==i||r.height!==f)&&(a!==E&&(E.width=i,E.height=f),r.width=i,r.height=f),s.p>=.061&&s.p<=.571?(q||(E.style.visibility="visible"),p.draw(s),q=!0):q&&(E.style.visibility="hidden",q=!1),l.clearRect(0,0,i,f),e(l,i,f,s),t(l,i,f,s)},compose(s){q&&s.drawImage(E,0,0,s.canvas.width,s.canvas.height),s.drawImage(r,0,0,s.canvas.width,s.canvas.height)},dispose(){p.dispose(),r.remove()}}}var Ie=[[0,"Риф"],[.316,"Скаты"],[.665,"Гребневики"],[1,"Горячие источники"]],pt=a=>Math.round(4+169*a+1190*a*a),$e=a=>Ie.reduce((c,o)=>Math.abs(c[0]-a)<Math.abs(o[0]-a)?c:o),ht="./art/subnautica/",zt='<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-width="1.65"><path d="M2 7h5l1.6-2.7h6.8L17 7h5v13H2Z"/><circle cx="12" cy="13" r="4.1"/><path d="M18 10h2"/></svg>',Yt='<svg viewBox="0 0 40 40" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" aria-hidden="true"><path d="M12.5 12a11 11 0 0 0 0 16m15 0a11 11 0 0 0 0-16M8.5 8a16.8 16.8 0 0 0 0 24m23 0a16.8 16.8 0 0 0 0-24"/><circle fill="currentColor" cx="20" cy="20" r="3.15"/></svg>',Ge=(a,c)=>c>0?Ie.find(([o])=>o>a+.018)?.[0]??1:[...Ie].reverse().find(([o])=>o<a-.018)?.[0]??0,qt=Array.from({length:37},(a,c)=>"<s></s>").join("");function Bt(){return`<div class="pressure" autofocus tabindex="-1">
   <div class="the-ocean" role="img" aria-label="Подводная панорама. Зажми, чтобы посветить, отпусти, чтобы послать сигнал.">
      <canvas class="wavefront"></canvas><canvas class="waters"></canvas>
   </div>
   <div class="pressure-tools">
     <button class="aqualens" disabled type="button" aria-label="Сделать снимок" title="Сделать снимок (P)">${zt}<span>Снять</span></button>
     <button type="button" class="scuttle" title="Закрыть (Esc)" aria-label="Закрыть" data-close>${ze("close")}</button>
   </div>
   <button type="button" class="baton" aria-label="Эхолот. Послать сигнал" title="Послать сигнал (S)">
     <img alt="" src="${ht}transponder.webp" draggable="false">
     <span class="bathyscope"><span class="lead"><b>4</b> м</span><small>макс. <i>4</i></small></span>
     <span class="hydrophone">${Yt}</span>
   </button>
   <div class="bathy-scale" role="slider" aria-label="Глубина" aria-orientation="vertical" tabindex="0" aria-valuemin="4" aria-valuemax="1363" aria-valuenow="4">
     <div class="soundings" aria-hidden="true">
       ${qt}
       ${Ie.map(([a,c])=>`<span class="trench" style="top:${a*100}%" data-up="${a}"><span>${c}</span></span>`).join("")}
       <div class="cursor-mark"></div>
     </div>
   </div>
   <button type="button" class="submerge"><span>Погрузиться</span>${ze("down")}</button>
   <span class="preparing" role="status">Под водой</span>
 </div>`}var Ft=()=>Promise.all(["littoral","vents","beam","ray"].map(a=>Ze(ht+a+".webp"))),Me=(a,c)=>1-Math.exp(-a*c);function fo(a){let c=je("screen bathyal",Bt(),"Subnautica. Глубиномер капсулы 05"),o=n=>De(n,c),t=o(".pressure"),e=o(".the-ocean"),r=o(".baton"),l=o(".submerge"),p=o(".bathy-scale"),E=o(".lead b"),P=o(".lead + small i"),q=o(".soundings"),s=o(".cursor-mark"),i=o(".aqualens"),f=null,C=null,h=o(".wavefront"),d=o(".waters"),y=null,U=!1,b=1,g=1,T=4.1,m=0,k=0,x=4,w=!1,u=0,v=0,A=0,F=0,L=0,R=0,M=0,D=.5,O=.5,W=-1,$=0,B=0,_=null,z=null,G=!1,se=-4,le=null,J=3,j=-1,N=0,Z=0,ee=-1,ne=-10,he=()=>c.open&&!c.closing&&!G&&!document.hidden,Q=()=>{!A&&he()&&(A=requestAnimationFrame(Te))},ce=()=>{b=t.clientWidth||1,g=t.clientHeight||1;let n=Math.min(Math.max(1,devicePixelRatio),Math.sqrt(286e4/(b*g)),3650/Math.max(b,g));for(let S of[h,d])S.width!==Math.round(b*n)&&(S.width=Math.round(b*n)),S.height!==Math.round(g*n)&&(S.height=Math.round(g*n));ee=-1,J=3,Q()};function be(){if(!c.open||!y)return;f?.dispose();let n=h.cloneNode(!1);h.replaceWith(n),h=n,f=tt(n,y),U=!0,ce()}function ye(){let n=pt(m);n!==j&&(j=n,p.setAttribute("aria-valuenow",n),p.setAttribute("aria-valuetext",n+" м, "+$e(m)[1]),E.textContent=n,x=Math.max(n,x),P.textContent=x,s.style.top=m*100+"%");let S=k>=.982;w!==S?(w=S,De("span",l).textContent=S?"Всплыть":k<=.01?"Погрузиться":"Глубже",l.classList.toggle("ascent",S)):!S&&l.firstElementChild.textContent!==(k<=.01?"Погрузиться":"Глубже")&&(l.firstElementChild.textContent=k<=.01?"Погрузиться":"Глубже");let I=Math.round(36*m);N!==I&&(T>=Z&&Ee()&&(Z=T+.087,ue("notch",0,{level:.235,pan:.55,rate:1.08-m*.38})),N=I)}function H(){return{p:m,t:T,x:F,y:L,lx:D,ly:O,ping:W,tap:$,speed:u}}function Te(n){if(A=0,!he()||!C)return;let S=Ee(),I=Y((n-(v||n-17))/1e3,0,.062);if(I<.0136&&S){Q();return}v=n,S&&(T+=I);let X=m;if(S){let mt=Math.abs(k-m),ut=z?24:4.74;m+=(k-m)*Me(I,Math.min(ut,1.46/Math.max(.001,mt))),Math.abs(m-k)<8e-5&&(m=k),u+=(Y((m-X)/Math.max(.001,I),-.72,.72)-u)*Me(I,5.5),F+=(R-F)*Me(I,3.77),L+=(M-L)*Me(I,4.61),$+=(B-$)*Me(I,B?8.8:3.73),W>=0&&(W=W>1.13?-1:W+I)}else m=k,u=F=L=0,$=B,W>=0&&performance.now()-se>500&&(W=-1);ye();let re=H();(J||ee<0||m!==ne||T-ee>1/38||W>=0||$>.01||!S)&&(f.draw(re),ee=T,ne=m),C.draw(re),J>0&&(J--,i.disabled&&(i.disabled=!1,t.classList.add("ready"))),(S||J||m!==k||W>=0)&&Q()}function fe(n=.5,S=.5){let I=performance.now();I-se<140||(se=I,W=Ee()?0:.125,D=n,O=S,ue("echo",0,{level:.84,rate:1.12-m*.37,pan:(n-.5)*1.54}),le?.cancel(),le=Qe(o(".hydrophone"),[{filter:"brightness(3)",transform:"scale(.92)"},{filter:"brightness(1.25)",offset:.48},{filter:"none",transform:"none"}],940),Q())}function K(n){n=Y(n),n!==k&&(Math.abs(n-k)>.126&&ue("breath",0,{rate:n>k?.87:1.24,level:.81}),k=n,Ee()||(m=k),ye(),Q())}function Re(){if(!f||!C||G||i.disabled)return;G=!0;let n=document.createElement("canvas");n.width=h.width,n.height=h.height;let S=n.getContext("2d",{alpha:!1}),I=H(),X=pt(m);try{f.draw(I),S.drawImage(h,0,0),C.draw(I),C.compose(S),ue("exposure",0,{rate:.78,level:.72}),Je(a,n,"4546B-"+X+"m.jpg","4546B, "+X+" м",()=>{G=!1,v=0,ee=-1,$=B=0,_=null,J=3,Q()})}catch{G=!1,Q(),He("Не получилось снять кадр",!0)}}function xe(n,S){let I=null;n.addEventListener("touchstart",X=>{let re=X.touches[0];I=X.touches.length===1?[re.clientX,re.clientY]:null},{passive:!0}),n.addEventListener("touchcancel",()=>{I=null}),n.addEventListener("touchend",X=>{if(!I||X.touches.length||!X.cancelable)return;let re=X.changedTouches[0];X.preventDefault(),Math.hypot(I[0]-re.clientX,I[1]-re.clientY)<17&&!n.disabled&&S(),I=null},{passive:!1}),n.onclick=S}xe(r,()=>fe()),xe(i,Re),xe(l,()=>K(w?0:Ge(k,1)));let me=o(".scuttle");me.removeAttribute("data-close"),xe(me,c.shut),p.onpointerdown=n=>{if(n.button||z!=null)return;z=n.pointerId;let S=n.target.closest("[data-up]");p.setPointerCapture(z),p.classList.add("steer"),S?K(+S.dataset.up):Ne(n)};function Ne(n){if(n.pointerId!==z)return;let S=q.getBoundingClientRect(),I=Y((n.clientY-S.top)/S.height),X=$e(I)[0];K(Math.abs(X-I)*S.height<10?X:I)}p.onpointermove=Ne,p.onpointerup=p.onpointercancel=p.onlostpointercapture=n=>{n.pointerId===z&&(z=null,p.classList.remove("steer"))};function Ve(n){if(R=n.clientX/b*2-1,M=n.clientY/g*2-1,_?.id===n.pointerId)if(_.swipe||Math.abs(n.clientY-_.y)>8&&n.timeStamp-_.t<250){_.swipe=!0,B=0;let S=_.y-n.clientY,I=Y((n.timeStamp-_.lastT)*.001,.007,.09);Math.abs(n.clientY-_.lastY)>.25&&(_.v=.54*_.v+.46*(_.lastY-n.clientY)/I),_.lastY=n.clientY,_.lastT=n.timeStamp,K(_.p+S/Math.max(445,g)*.63)}else D=Y(n.clientX/b),O=Y(n.clientY/g),B=1,Q()}e.oncontextmenu=n=>n.preventDefault(),e.onpointerdown=n=>{n.button||_||(_={id:n.pointerId,t:n.timeStamp,lastT:n.timeStamp,y:n.clientY,lastY:n.clientY,p:k,v:0,swipe:!1},e.setPointerCapture(n.pointerId),Ve(n))},e.onpointermove=Ve,e.onpointerleave=()=>{R=M=0},e.onpointercancel=e.onpointerup=e.onlostpointercapture=n=>{if(n.pointerId!==_?.id)return;let S=_;if(_=null,B=0,n.type==="pointerup")if(S.swipe){if(Math.abs(S.v)>320&&n.timeStamp-S.lastT<120){let I=Y(k+Y(S.v/Math.max(420,g)*.089,-.176,.176)),X=$e(I)[0];K(Math.abs(X-I)<.084?X:I)}}else n.timeStamp-S.t<350&&fe(Y(n.clientX/b),Y(n.clientY/g));Q()},t.addEventListener("wheel",n=>{if(n.ctrlKey||!n.deltaY)return;n.preventDefault();let S=n.deltaY*(n.deltaMode===1?32:n.deltaMode===2?g*.86:1);K(k+Y(S*316e-6,-.123,.123))},{passive:!1}),c.keyNav=n=>{let S=n.key;if(n.code==="KeyS"&&!n.repeat)fe();else if(n.code==="KeyP"&&!n.repeat)Re();else if(["ArrowDown","PageDown","ArrowRight"].includes(S))K(Ge(k,1));else if(["ArrowUp","PageUp","ArrowLeft"].includes(S))K(Ge(k,-1));else if(S==="Home"||S==="End")K(S==="Home"?0:1);else return;n.preventDefault()};let Xe=new ResizeObserver(ce),Oe=()=>{document.hidden||(v=0,Q())};return Xe.observe(t),document.addEventListener("visibilitychange",Oe),c.addEventListener("close",()=>{document.removeEventListener("visibilitychange",Oe),Xe.disconnect(),cancelAnimationFrame(A),C?.dispose(),f?.dispose(),C=f=y=null,ue("sluice",0,{rate:1.08,level:.36})},{once:!0}),ce(),ue("breath",0,{rate:.88}),Ft().then(n=>{if(c.open){y=n;try{f=et(h,y,be)}catch{}f||be(),C=dt(d,y[3],U),ce(),Q()}}).catch(()=>{c.open&&(o(".preparing").textContent="Не удалось открыть панораму")}),c}export{fo as dive};
