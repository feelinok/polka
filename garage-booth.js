var{hypot:d1,abs:st,sin:x0,cos:p0,min:U0,max:Y0,sign:St,sqrt:Ut,PI:W0,atan2:lt}=Math,f0=W0*2,l0=[1,0,0],a0=[0,1,0],Y=[0,0,1],h1=[0,0,0],c0=(o,r,m=1)=>[o[0]+m*r[0],o[1]+m*r[1],o[2]+m*r[2]],m0=(o,r)=>[o[0]-r[0],o[1]-r[1],o[2]-r[2]],Z0=(o,r)=>[o[0]*r,o[1]*r,o[2]*r],$0=(o,r)=>o[0]*r[0]+o[1]*r[1]+o[2]*r[2],z0=(o,r)=>[o[1]*r[2]-o[2]*r[1],o[2]*r[0]-o[0]*r[2],o[0]*r[1]-o[1]*r[0]],r0=o=>Z0(o,1/(d1(...o)||1)),g1=(o,r,m)=>[o[0]+(r[0]-o[0])*m,o[1]+(r[1]-o[1])*m,o[2]+(r[2]-o[2])*m],j0=(o,r)=>[o[0]*p0(r)+o[2]*x0(r),o[1],o[2]*p0(r)-o[0]*x0(r)],P0=(o,r)=>[o[0]*p0(r)-o[1]*x0(r),o[0]*x0(r)+o[1]*p0(r),o[2]];var b1=(o,r=0,m=1)=>Math.max(r,Math.min(o,m)),it=(o,r,m)=>r0(z0(m0(r,o),m0(m,o)));function c1(o=h1,r=l0,m=a0,t=Y){let C=([R,W,u])=>[R*r[0]+W*m[0]+u*t[0],R*r[1]+W*m[1]+u*t[1],R*r[2]+W*m[2]+u*t[2]];return{pt:R=>c0(C(R),o),vec:C}}var K0=(o,r)=>c1(o,j0(l0,r),a0,j0(Y,r));function M1(o){let r=r0(o),m=st(r[1])>.991?[0,0,-1]:a0,t=r0(z0(m,r));return[t,r0(z0(r,t)),r]}var T0=(o,r=Y)=>c1(o,...M1(r));function d0(o,r=139){let m=new Float32Array(65536),t=0,C=()=>(r^=r<<13,r^=r>>>17,r^=r<<5,(r>>>0)/4294967296),R=(a=1,s=0)=>s+(a-s)*C(),W=a=>a[Math.floor(C()*a.length)],u=(a,s,n,w,A,q,_=0)=>{if(t>m.length-13){let M=new Float32Array(m.length*2);M.set(m),m=M}m[t++]=a[0],m[t++]=a[1],m[t++]=a[2],m[t++]=s[0],m[t++]=s[1],m[t++]=s[2],m[t++]=n,m[t++]=w,m[t++]=A,m[t++]=q,m[t++]=_};function x(a,s,n,w,A,q){u(a[0],a[1],a[2],a[3],A,q,a[4]),u(s[0],s[1],s[2],s[3],A,q,s[4]),u(n[0],n[1],n[2],n[3],A,q,n[4]),w&&(u(a[0],a[1],a[2],a[3],A,q,a[4]),u(n[0],n[1],n[2],n[3],A,q,n[4]),u(w[0],w[1],w[2],w[3],A,q,w[4]))}function j(a,s,n,w,A=40,q=0,_=0){let M=T0(a,s);for(let f=1;f<n.length;f++){let[g,z]=n[f-1],[N,e,l=w,p=q]=n[f],k=N-g,S=z-e,b=(V,J,t0,K)=>{let P=_+V*f0/K,X=p0(P),B=x0(P);return[M.pt([X*t0,B*t0,J]),M.vec(r0([X*k,B*k,S])),V/K,J,t0]},I=b(0,g,z,A),L=b(0,N,e,A);for(let V=1;V<=A;V++){let J=b(V,g,z,A),t0=b(V,N,e,A);z?e?x(I,J,t0,L,l,p):x(I,J,t0,null,l,p):x(I,t0,L,null,l,p),I=J,L=t0}}}function F(a,s,n,w,A,q=32,_=0,M=0){j(a,s,[[0,0],[0,n],[w,n],[w,0]],A,q,_,M)}function D(a,s,n,w,A=12,q=0,_=n){let M=m0(s,a);j(a,M,[[0,n],[d1(...M),_]],w,A,q)}function H(a,s,n,w=11,A=0){let q,_=0,M;for(let f=0;f<a.length;f++){let g=a[f],z=f===0,N=a[U0(a.length-1,f+1)],e=a[Y0(0,f-1)],l=r0(m0(N,e));M||(M=M1(l)[0]);let p=r0(z0(l,M));M=r0(z0(p,l)),z||(_+=d1(...m0(g,e)));let k=[];for(let S=0;S<=w;S++){let b=f0*S/w,I=c0(Z0(M,p0(b)),p,x0(b));k.push([c0(g,I,g[3]??s),I,S/w,_,0]),!z&&S&&x(q[S-1],q[S],k[S],k[S-1],n,A)}q=k}}function O(a,s,n,w,A,q=22,_=0){T((f,g)=>{let z=f*f0,N=(.5-g)*W0,e=p0(z)*p0(N),l=x0(N),p=x0(z)*p0(N);return[c0(a,[e*s,l*n,p*w]),r0([e/s,l/n,p/w]),f,g]},q,Math.ceil(q/2),A,_)}function v(a,s,n,w,A,q=0,_=it(a,s,w)){x([a,_,0,1],[s,_,1,1],[n,_,1,0],[w,_,0,0],A,q)}function d(a,s,n,w,A=48,q=0){let _=T0(a,s);for(let M=1;M<=A;M++){let f=g=>{let z=p0(g*f0),N=x0(g*f0);return[_.pt([z*n,N*n,0]),s,z*.5+.5,.5-N*.5]};x([a,s,.5,.5],f((M-1)/A),f(M/A),null,w,q)}}function T(a,s,n,w,A=0){let q=[];for(let _=0;_<=n;_++){let M=[];for(let f=0;f<=s;f++)M.push(a(f/s,_/n,_,f)),_&&f&&x(q[f-1],q[f],M[f],M[f-1],w,A);q=M}}function U(a,s,n,w,A=0,q=1){T((M,f)=>{let g=a(M,f),z=r0(z0(m0(a(U0(1,M+8e-4),f),a(Y0(0,M-8e-4),f)),m0(a(M,U0(1,f+8e-4)),a(M,Y0(0,f-8e-4)))));return!z[0]&&!z[1]&&!z[2]&&(z=Y),[g,Z0(z,q),M,1-f]},s,n,w,A)}function c(a,s,n,w=0,A=null){let q=s[0]*.5,_=s[1]*.5,M=s[2]*.5,f=(b,I,L)=>c0(a,A?A([b*q,I*_,L*M]):[b*q,I*_,L*M]),g=f(-1,-1,1),z=f(1,-1,1),N=f(1,1,1),e=f(-1,1,1),l=f(-1,-1,-1),p=f(1,-1,-1),k=f(1,1,-1),S=f(-1,1,-1);v(g,z,N,e,n,w),v(p,l,S,k,n,w),v(z,p,k,N,n,w),v(l,g,e,S,n,w),v(e,N,k,S,n,w),v(l,p,z,g,n,w)}function E(a,s,n,w,A=7,q=0,_=!0){let M=T0(a,s),f;for(let N=0;N<n.length;N++){let[e,l,p,k,S=w,b=0,I]=n[N],L=[],V=n[Y0(0,N-1)],J=n[U0(N+1,n.length-1)],t0=I??lt(V[1]-J[1],J[0]-V[0]);for(let K=0;K<4;K++)for(let P=0;P<=A;P++){let X=W0*.5*(K+P/A),B=p0(X),o0=x0(X),Z=(l-k)*(K===0||K===3?1:-1)+B*k,n0=(p-k)*(K<=1?1:-1)+o0*k;L.push([M.pt([Z,n0,e]),M.vec([B*p0(t0),o0*p0(t0),x0(t0)]),.5+Z/(2*l),.5-n0/(2*p),b])}if(f)for(let K=0;K<L.length;K++){let P=(K+1)%L.length;x(f[K],f[P],L[P],L[K],S,q)}f=L}if(!_)return;let[g]=n.at(-1),z=[M.pt([0,0,g]),s,.5,.5];for(let N=0;N<f.length;N++){let e=l=>[f[l][0],s,f[l][2],f[l][3],0];x(z,e(N),e((N+1)%f.length),null,typeof _=="number"?_:w,q)}}function h(a,s,n,w,A=Y,q=0,_=5){let M=s[0]*.5,f=s[1]*.5,g=s[2]*.5,z=U0(n*.61,g*.86),N=z*.71,e=z*.29;E(a,A,[[-g,M-z,f-z,n-z,w,0,-W0*.5],[-g+e,M-e,f-e,n-e,w,.5,-.51],[-g+z,M,f,n,w,.71,0],[g-z,M,f,n,w,.61,0],[g-e,M-e,f-e,n-e,w,.86,.51],[g,M-z,f-z,n-z,w,0,W0*.5]],w,_,q)}return{random:C,rnd:R,one:W,w:u,pair:x,lathe:j,drum:F,tube:D,path:H,ball:O,face:v,panel:d,grid:T,sheet:U,block:c,bezel:E,rounded:h,result:()=>m.slice(0,t),view:()=>m.subarray(0,t),reset:()=>t=0}}function L0(o,r=8){let m=[];for(let t=1;t<o.length;t++){let C=o[Y0(0,t-2)],R=o[t-1],W=o[t],u=o[U0(o.length-1,t+1)];for(let x=0;x<r;x++){let j=x/r;m.push(R.map((F,D)=>F+.5*j*(W[D]-C[D]+j*(2*C[D]-5*F+4*W[D]-u[D]+j*(-C[D]+3*F-3*W[D]+u[D])))))}}return m.push(o.at(-1)),m}function n1(o,r){for(let m=0;m<o.length;m+=11)o.set(r.pt(o.subarray(m,m+3)),m),o.set(r.vec(o.subarray(m+3,m+6)),m+3);return o}var{cos:ft,sin:ut,PI:pt}=Math,u0={ruby:0,bright:1,rubber:2,bone:3,brass:4,aluminium:5,dark:6,black:7,paint:8,window:9,brake:10,bulb:11,snow:12,bubble:13,globe:16,dial:17,wings:18,regular:19,warning:20,plate:21,letters:22,store:23,tire:24,env:25,arrow:26,tags:27,gap:28,flats:29,masonry:30,steel:31,roof:32,roads:33,cable:34,glass:35,blast:36,signal:37,ices:38,slot:39,rolling:40,meter:41,volute:42,flash:43,badge:44},{ruby:v0,bright:$,rubber:Q0,bone:mt,brass:y1,aluminium:a1,dark:h0,black:A0,snow:Kt}=u0,B0=K0([-.606,0,-.013],.041),Qt=B0.pt([0,1.5705,.254]),F1=B0.pt([.384,.964,.014]),Jt=B0.pt([.355,1.394,.108]),L1=.5*pt;function I1(){let o=d0(0,64517),{rnd:r,one:m,w:t,pair:C,lathe:R,drum:W,tube:u,path:x,ball:j,face:F,panel:D,grid:H,sheet:O,block:v,bezel:d,rounded:T}=o;function U(i,a,s,n,w,A){let q=_=>[_,a,s,n];d([0,i,0],a0,[[0,a-.005,s-.005,n-.005],[.003,a,s,n],[A-.003,a,s,n],[A,a-.005,s-.005,n-.005]],w,7)}function c(i,a,s,n=.004){W([i,a,s],Y,n*1.126,.0017,h0,12),j([i,a,s+.001],n,n,n*.49,a1,9),v([i,a,s+.001+n*.46],[n*1.32,n*.199,76e-5],h0,0,w=>P0(w,r(.1,2.1)))}U(0,.356,.303,.066,A0,.063),U(.059,.331,.274,.068,v0,.092),U(.136,.316,.257,.069,$,.019),U(.154,.3,.239,.052,Q0,.015),U(.16,.299,.236,.065,v0,.846),U(.977,.305,.24,.064,h0,.026),U(.986,.316,.258,.073,$,.022),U(1.01,.31,.25,.057,Q0,.012),d([0,1.326,0],Y,[[-.229,.254,.306,.054,v0,0,-L1],[-.215,.281,.322,.07,v0,.77,-.649],[-.162,.301,.329,.074,v0,.9,0],[.143,.301,.329,.074,v0,.1,0],[.177,.299,.328,.074,v0,.51,.23],[.201,.29,.327,.071,v0,.91,.581],[.222,.268,.319,.069,v0,.84,1.07],[.229,.242,.307,.063,v0,.14,L1]],v0,11);for(let i of[-.11,-.085,.102,.127])for(let a of[-1,1]){let s=.302*a;u([s,1.018,i],[s,1.566,i],.0053,$,12)}let E=1.285;d([0,E,0],Y,[[.221,.258,.249,.043],[.228,.259,.25,.044],[.233,.253,.244,.04],[.237,.251,.242,.039]],h0,7,0,!1),d([0,E,0],Y,[[.227,.255,.247,.043,$,.41,0],[.237,.253,.245,.042,$,.72,.44],[.248,.248,.239,.039,$,.71,1.04],[.25,.243,.235,.034,$,.73,1.562],[.25,.24,.232,.033,$,.48,1.723],[.243,.235,.227,.029,$,.04,2.364],[.235,.231,.223,.026,h0,.04,2.11],[.235,.224,.214,.022,h0,0,1.59],[.238,.22,.21,.019,a1,0,1.87],[.236,.216,.206,.014,$,.32,2.39]],$,9,0,!1),d([0,E,0],Y,[[.234,.218,.208,.016]],u0.dial,10);for(let i of[-1,1])for(let a of[-1,1])c(i*.195,E+a*.184,.2348,.004);for(let i=0;i<3;i++){let a=1.572-i*.0125,s=.228-i*.023;for(let n of[1,-1]){let w=.044*n;T([n*(s+.044)/2,a,.229],[s-.044,.009,.012],.0043,$,Y,0,3),T([n*(s+.044)/2,a-.003,.229],[s-.044,.002,.005],.001,A0,Y,0,2)}}R([0,1.5705,.226],Y,[[0,.049],[.008,.049],[.013,.044,$],[.019,.043,$],[.022,.037,$],[.021,.034],[.013,.032],[.012,0]],h0,48),D([0,1.5705,.24],Y,.0336,u0.volute,48),R([0,1.5705,.241],Y,[[.008,.036],[.012,.0335],[.015,.031],[.016,.031],[.013,.027],[.013,.026]],$,56),j([0,1.5705,.248],.0046,.0046,.011,$,18);for(let i of[1,-1]){let a=.214*i;for(let s=0;s<2;s++){let n=a+i*s*.014;T([n,.585,.237],[.008,.818,.009],.0032,s?$:y1,Y,0,2)}}T([0,.951,.239],[.414,.066,.023],.012,A0),T([0,.954,.247],[.402,.058,.022],.015,$),T([0,.949,.258],[.352,.027,.008],.009,Q0),T([0,.957,.264],[.347,.004,.006],.0018,A0);for(let i of[-1,1])c(i*.19,.951,.2588);d([0,.698,.233],Y,[[0,.171,.151,.021],[.005,.168,.148,.018],[.006,.164,.144,.016]],$,7,0,u0.wings);for(let i of[-1,1])for(let a of[-1,1])c(i*.151,.698+a*.13,.2395,.0031);T([0,.444,.239],[.241,.086,.011],.008,mt),d([0,.444,.246],Y,[[0,.117,.039,.005]],u0.warning,4),R([0,1.64,.016],a0,[[0,.113],[.017,.122],[.023,.124,$],[.029,.123,$],[.033,.099],[.063,.093],[.074,.095],[.093,.082]],v0,38);let h=[0,1.909,.016];R(h,Y,[[-.073,0],[-.073,.176],[-.055,.188],[-.047,.195],[-.038,.203],[-.028,.208],[.022,.208],[.032,.206],[.041,.203],[.052,.199],[.058,.195],[.062,.193,$],[.063,.19,$],[.062,.187,$],[.049,.185,h0]],v0,64);for(let i of[-1,1])R(h,Y,[[i*.012,.207],[i*.017,.211],[i*.021,.211],[i*.023,.206]],$,42);for(let i=0;i<=4;i++){let a=i*.195;H((n,w)=>{let A=(a+w*.195)*.19,q=ft(n*f0),_=ut(n*f0);return[[A*q,h[1]+A*_,.096-.024*(A/.19)**2],r0([A*q*1.38,A*_*1.38,1]),q*A/.371+.5,.5-A*_/.371]},80,1,u0.globe,0)}R([.286,.975,.014],l0,[[0,.066],[.022,.054],[.032,.046],[.033,.029],[.067,.029],[.072,.022]],$,24),R([.345,.975,.014],l0,[[0,.027],[.011,.033],[.029,.033],[.032,.024]],y1,7),j([.383,.975,.014],.026,.026,.026,$,16),R([.383,.985,.014],[0,-1,0],[[0,.021],[.037,.018],[.048,.024],[.054,.024],[.056,.016],[.067,.016]],y1,18),T([.306,1.408,.105],[.145,.223,.037],.024,h0,l0),T([.319,1.421,.104],[.131,.177,.034],.02,$,l0),T([.334,1.44,.103],[.097,.106,.017],.022,A0,l0),R([.34,1.438,.104],l0,[[0,.039],[.009,.043],[.018,.044],[.023,.041],[.024,.033],[.022,.031,A0],[0,.029,A0],[0,0,A0]],a1,26);for(let i of[.054,.154]){let a=function(s,n,w){u([s,n,w],[s,n+.027,w],.012,a1)};u([.317,1.316,i],[.388,1.323,i],.012,h0),a(.388,1.323,i)}return R([-.303,1.056,.015],[-1,0,0],[[0,.046],[.021,.043],[.028,.036],[.053,.03],[.058,.024],[.059,0]],$,19),u([-.358,1.057,.015],[-.353,.946,.066],.012,$),u([-.365,.946,.066],[-.432,.946,.069],.013,Q0,14,.2,.022),j([-.432,.946,.069],.017,.021,.021,Q0,13),n1(o.result(),B0)}var s1=K0([1.672,.003,-.362],.56);var{cos:g0,sin:e0,abs:vt,pow:w1,exp:xt,PI:i0,hypot:me,sqrt:dt,max:C0,min:S1}=Math,{bright:G,rubber:D1,bone:z1,brass:J0,aluminium:E1,dark:b0,black:O1,snow:ve,paint:E0,window:N1,brake:ht,plate:gt,bulb:xe,letters:de}=u0,T1=o=>o*o,bt=o=>S1(1,C0(0,o)),y0=(o,r,m)=>xt(-T1((o-r)/m)),_0=(o,r,m)=>{let t=bt((m-o)/(r-o));return t*t*(3-2*t)};var l1=[-.921,.919,-.522],X0=r0([-.93,.427,.186]),U1=s1.pt(c0(l1,X0,.028)),j1=s1.vec(X0);function B1(){let o=d0(1,151085),{rnd:r,one:m,w:t,pair:C,lathe:R,drum:W,tube:u,path:x,ball:j,face:F,panel:D,grid:H,sheet:O,block:v,bezel:d,rounded:T}=o,U=(e,l,p=G,k=9,S=5)=>x(L0(e,S),l,p,k),c=(e,l,p)=>e<l?l:e>p?p:e,E=1.066,h=e=>.817-.121*_0(-.62,.08,e)-.153*_0(-4.213,-4.75,e)+.02*y0(e,-2.05,1.81),y=e=>E+.056*y0(e,-3.01,.92)+.062*y0(e,-1.23,.81)-.398*_0(-.69,.161,e)-.216*_0(-4.269,-4.86,e),i=(e,l)=>{let p=(e-.5)*i0,k=.09-4.954*l,S=e0(p)*h(k),b=.341+(y(k)-.341)*w1(C0(1e-7,g0(p)),.384);return[S,b,k]};O(i,73,90,E0,.149),O((e,l)=>{let p=(e-.5)*i0;return[e0(p)*h(.09),.329+(i(e,0)[1]-.329)*l,.089+.062*g0(p)*e0(l*i0)]},52,5,E0,.78),T([0,.564,.105],[.888,.24,.055],.074,E0),T([0,.56,.14],[.476,.181,.022],.015,G),T([0,.557,.151],[.457,.162,.024],.012,gt);for(let e of[-1,1])W([e*.181,.615,.164],Y,.009,.005,G,12);let s=[-1.026,-3.928];function n(e,l){let p=[l*.717,.358,e],k=[l,0,0];R(p,k,[[-.128,.223],[-.119,.309],[-.076,.356],[.066,.356],[.094,.343],[.117,.318],[.128,.276],[.131,.225],[.134,.197],[.131,.178]],D1,38),R(p,k,[[.114,.175],[.133,.182],[.136,.273],[.12,.308]],z1,40),R(p,k,[[.12,.189],[.138,.19],[.142,.177],[.136,.163],[.136,.132,b0],[.169,.126],[.188,.088],[.192,.04],[.193,0]],G,36),R(p,k,[[.179,.053],[.196,.051],[.203,.049,J0],[.204,0,J0]],J0,20);let S=T0(p,k);for(let b=0;b<8;b++){let I=b/8*f0,L=S.pt([.145*g0(I),.145*e0(I),.136]);W(L,k,.014,.006,G,6)}}for(let e of[-1,1]){let p=function(b){return S1(1,C0(0,b))};for(let b of s)n(b,e);let l=(b,I)=>{let L=.122-4.931*b,V=.616+.313*y0(L,-1.04,1.41)+.269*y0(L,-4.15,1.19)+.13*y0(L,-1.013,1.2),J=_0(-.466,.22,L)+_0(-4.202,-4.821,L),t0=.86+.087*y0(L,-1.034,1.29)+.083*y0(L,-3.959,1.04)-.113*J,K=.262+.084*J,P=K+(V-K)*(I*.954+.046),X=dt(C0(0,1-T1((I-.584)*1.631))),B=t0*(.862+.154*X)-.212*_0(.836,1,I);P+=.128*e0(i0*(I-.6)*.73)*(.7+.3*e0(b*i0));let o0=_0(-.206,.127,L),Z=p((L+.161)/.283);return P-=.035*o0,B-=.175*(1-g0(Z*1.52)),L=L-.283*Z+e0(Z*1.52)*.283,[e*B,P,L]};O(l,184,43,E0,.68,e),O((b,I)=>{let L=l(0,I),V=L[2]+.031*e0(b*i0);return[L[0]*(1-b*.276),L[1]-.062*b,V]},13,35,E0,.37,e);for(let b of s){let I=(t0,K)=>{let P=t0*i0,X=.402+K*.043;return[e*(.959+.022*e0(P)+.011*e0(K*i0)-.003*vt(e0(K*i0*2))),.296+e0(P)*X,b+g0(P)*X]};O(I,33,5,E0,.3,e);let L=Array.from({length:34},(t0,K)=>I(K/33,.449));x(L,.009,G,8),O((t0,K)=>{let P=t0*i0,X=.887+.01*e0(P);return[e*(X+.002),.296+.411*e0(P)*K,b+.403*g0(P)*K]},41,2,b0,0,-e);let J=[.89*e,.365,b];R(J,[e,0,0],[[0,.365],[.021,.363],[.041,.349],[.056,.316],[.064,.291],[.067,.259,z1],[.068,.193,z1],[.065,.181],[.068,.177,G],[.074,.159,G],[.065,.143,b0],[.079,.138,G],[.105,.091,G],[.114,0,G]],D1,53)}for(let b of[.713,.786]){let I=[];for(let L=0;L<=61;L++){let V=l(L/61*.938+.045,b);V[0]+=e*.01,I.push(V)}x(I,b<.77?.016:.0061,b<.77?G:E1,12),j(I[0],.011,.011,.021,G,11)}let S=[-3.368,-2.318,-1.49];for(let b of S){let I=(.091-b)/4.9,L=[];for(let V=0;V<21;V++){let J=l(I+.016*(.64-V/30),.1+V*.043);J[0]+=e*.003,L.push(J)}L.push([e*.69,1.055,b]),x(L,.0057,b0,5)}for(let b=0;b<2;b++){let I=b?-1.814:-2.539,L=.981,V=[[.712*e,L,I-.062],[.736*e,L,I-.058],[.796*e,L,I],[.802*e,L,I+.09],[.767*e,L,I+.105]];U(V,.0135,G,7),j(V[3],.019,.019,.024,G,10)}}function w(e,l){let p=i0*(e-.5),S=-.751-(.5-.5*g0(l*i0))*2.986-.137*T1(e0(p))*g0(l*i0),b=w1(C0(0,e0(l*i0)),1.255),I=.732-.06*y0(S,-3.19,.67)-.055*y0(S,-1.174,.59),L=.979+.113*e0(p)**2+.607*b*w1(C0(0,g0(p)),.405);return[I*e0(p)*(.937+.023*e0(i0*l)),L,S]}O(w,48,38,E0,.36);function A(e,l){let p=.23+.54*e,k=.131+l*.176+.039*e0(i0*e),S=w(p,k);return[S[0],S[1]+.017,S[2]+.021]}O(A,26,10,N1,.6);function q(e,l=G,p=.0117){let k=[];for(let S of[0,1,2,3])for(let b=0;b<16;b++){let I=b/16;k.push(S===0?e(I,0):S===1?e(1,I):S===2?e(1-I,1):e(0,1-I))}x([...k,k[0]],p,l,8)}q(A,G,.015);for(let e of[.02,.5,.98])x(Array.from({length:10},(l,p)=>A(e,p/9)),e===.5?.012:.006,G,7);for(let e of[-1,1]){let l=function(p){return(k,S)=>{let b=.264+.231*p,I=.491+.234*p,L=b+(I-b)*k+(p?-.036:.038)*S*(p?k:1-k),V=.003+.149*S,J=w(e>0?1-V:V,L);return J[0]+=e*.014,J[1]+=.024,J}};for(let p=0;p<2;p++){let k=l(p);O(k,17,13,N1,.17,-e),q(k)}U([[e*.718,.97,-.708],[e*.727,1.125,-1.286],[e*.752,1.147,-2.126],[e*.737,1.148,-2.801],[e*.659,1.055,-3.759]],.0098,G)}function _(e,l,p=0){let k=.162+l*.823,S=.103-.633*k**1.515,b=1-e*e,I=.492+.065*k,L=y(S)+.017+(b-1)*.079+.028*e0(i0*k);return[e*I,L+p,S+p*.28]}O((e,l)=>_(2*e-1,l),36,23,E0,.51);let M=(e,l,p)=>x(Array.from({length:34},(k,S)=>e(S/33)),l,p,8);for(let e of[1,-1])M(l=>_(.997*e,l,.003),.0042,b0),M(l=>_(.986*e,l,.009),.003,G);M(e=>_(e*2-1,.06,.003),.004,b0),M(e=>_(e*1.74-.87,.04,.008),.006,G),M(e=>_(0,e*.71+.31,.006),.008,G);let f=_(0,.177),g=r0([0,.71,.72]);R(f,g,[[0,.039],[.007,.043],[.011,.037],[.012,.03,J0],[.017,.024],[.018,0]],G,24);for(let e of[-1,1])for(let l=0;l<3;l++)M(p=>_(e*(.055+p*(.369-l*.073)),.121+.041*l,.018),.005-l*5e-4,G);for(let e of[-1,1]){let l=[e*.776,.701,.018],p=r0([e*.671,.148,.747]),k=T0(l,p),S=k.pt([0,0,.043]);d(l,p,[[-.111,.128,.187,.106],[-.039,.109,.145,.081],[.02,.089,.129,.072],[.051,.077,.113,.061]],E0,8,1),d(S,p,[[.006,.082,.109,.071],[.014,.078,.104,.065],[.02,.076,.101,.063],[.024,.069,.094,.061]],G,8),d(S,p,[[.024,.063,.089,.056],[.033,.061,.084,.055],[.042,.057,.078,.049],[.046,.043,.067,.039]],ht,9);for(let b of[-.023,.024])u(k.pt([-.068,b,.094]),k.pt([.068,b,.094]),.0049,G,8);for(let b of[-.102,.1])j(k.pt([0,b,.054]),.009,.008,.01,b0,8);j([e*.966,.36,-.45],.051,.051,.041,G,14),U([[e*.966,.36,-.45],[e*.968,.421,-.186],[e*.931,.422,.034],[e*.824,.426,.146],[e*.303,.425,.24],[0,.422,.247]],.053,G,13);for(let b of[.332,.77])T([b*e,.422,b>.7?.173:.242],[.066,.217,.092],.027,G)}R(l1,X0,[[-.051,.092],[.01,.086],[.023,.081],[.028,.076,G],[.031,.066,G],[.026,.061],[.027,.058,J0],[.012,.056,O1],[.013,0,O1]],E1,48);for(let e=0;e<8;e++){let l=e/8*f0,p=T0(l1,X0).pt([.073*g0(l),.073*e0(l),.03]);j(p,.0038,.0038,.0038,b0,8)}let z=T0(l1,X0),N=z.pt([-.141,0,.036]);return R(N,X0,[[0,.066],[.012,.074],[.017,.074],[.018,.06],[.014,.059,b0],[.014,0,E1]],G,36),u(z.pt([-.077,-.029,.026]),z.pt([-.077,.031,.026]),.009,G,12),U([z.pt([-.139,.02,.061]),z.pt([-.12,-.054,.083]),z.pt([-.13,-.101,.082]),z.pt([-.045,-.099,.054]),z.pt([-.032,-.043,.032])],.003,b0,5),n1(o.result(),s1)}var{cos:Re,sin:f1,abs:qe,pow:Me,exp:Le,PI:e1,hypot:Fe,sqrt:yt,max:wt,min:zt}=Math,{bright:t1,rubber:P1,bone:Ie,brass:G0,aluminium:F0,dark:i1,black:C1,snow:De,paint:Oe,window:Ne,brake:Se,plate:Ue,bulb:je,letters:Be}=u0,I0=P0(l0,.64),V0=[-.076,-.073,0],H0=[.043,.071,0],Et=c0(V0,I0,-.073),o1=[.244,.159,0],Tt=B0.pt([.342,1.44,.104]);function X1(){let o=d0(1,90576),{path:r,rod:m,lathe:t,tube:C,rounded:R,ball:W,drum:u,bezel:x,block:j}=o;t(V0,I0,[[-.073,.016],[-.066,.018],[-.05,.018],[-.041,.021,t1],[-.036,.022],[-.023,.022]],G0,17),t(V0,I0,[[-.034,.022],[-.032,.026],[-.014,.026],[-.011,.023]],t1,6),t(V0,I0,[[-.012,.025],[0,.028],[.009,.028],[.011,.024],[.137,.026],[.146,.031],[.164,.036],[.194,.024],[.207,.018]],F0,20),t(V0,I0,[[.008,.024],[.012,.027],[.017,.026],[.021,.024],[.118,.025],[.12,.03],[.123,.03],[.128,.025]],P1,16);for(let O=0;O<15;O++){let v=.023+O*.0063;t(V0,I0,[[v,.024],[v+.002,.0256],[v+.004,.0254],[v+.0062,.024]],P1,12)}W(H0,.048,.045,.04,F0,20);let F=P0(l0,.813);t(H0,F,[[-.039,.021],[-.017,.042],[.021,.043],[.031,.037],[.04,.022],[.057,.019]],F0,16),t(H0,F,[[.026,.041],[.03,.041],[.039,.034],[.043,.023]],G0,13),t(H0,F,[[.043,.024],[.049,.03],[.066,.03],[.072,.022]],t1,7);let D=L0([c0(H0,F,.048),c0(H0,F,.079),[.13,.151,0],[.159,.158,0],[.196,.159,0],o1],6);r(D,.014,t1,18),t(o1,l0,[[-.056,.014],[-.052,.016],[-.039,.016],[-.034,.014],[-.002,.014],[.001,.013],[.003,.009],[0,.009,C1],[0,0,C1]],F0,23);for(let O=0;O<7;O++){let v=.135+O*.0057;C([v,.152+(v-.134)*.17,0],[v+.0026,.153+(v-.134)*.17,0],.0162,G0,12)}for(let O of[-1,1]){let v=O*.013;r(L0([[-.064,-.074,v],[-.012,-.094,v],[.054,-.082,v],[.075,-.061,v],[.078,-.007,v],[.049,.059,v]],6),.0072,F0,7),C([.061,.014,v],[.068,.056,v],.007,i1,8),j([-.054,-.08,v],[.042,.016,.006],F0,0,d=>P0(d,-.36))}C([-.013,-.092,-.016],[-.013,-.092,.016],.006,t1),t([.041,.064,-.049],Y,[[0,.025],[.002,.027],[.095,.027],[.098,.023],[.101,.022,G0],[.102,.018],[.103,0]],i1,23);for(let O of[-1,1]){let v=O*.052;W([.041,.064,v],.014,.014,.002,G0,15),C([.009,.033,O*.022],[.069,.037,O*.022],.008,F0,9),C([.017,.122,O*.003],[.003,.102,O*.003],.008,i1,8)}return C([.041,-.028,0],[.041,.021,0],.007,i1),r(L0([[-.034,-.068,0],[-.016,-.065,0],[.016,-.039,0],[.046,-.016,0],[.066,.009,0]],6),.0085,G0,10,7),o.result()}function u1(o=0,r=0,m=0,t=0,C=0){let R=f1(o*e1),W=e1+.041+(.65-e1-.041)*o,u=.693*R-.362*o+t*.37,x=O=>j0(P0(O,u),W),j=m0(Tt,j0(o1,e1+.041)),F=m0(c0(U1,j1,-.027),j0(P0(o1,-.362),.65)),D=c0(g1(j,F,o),[.065*f1(f0*o)+r,.039*R+m,.232*R+.013*C]),H=c1(D,x(l0),x(a0),x(Y));return{x:x(l0),y:x(a0),z:x(Y),p:D,spout:H.pt(o1),base:H.pt(Et),direction:x(Z0(I0,-1))}}function G1(){let r=.05527777777777778,m=c0(F1,a0,-.048),t=d0(),C=u1(),R=[];for(let F=0;F<=36;F++){let D=F/36,H=f1(D*e1),O=c0(g1(m,C.base,D),[.067*H-.177*f1(D*f0),-H*.87,H*.18]);R.push([...O,...O])}let W=1;function u(F,D,H,O,v,d=1){let T=F[0]-D[0],U=F[1]-D[1],c=F[2]-D[2],E=yt(T*T+U*U+c*c)||.001,h=(1-H/E)*d,y=O*h,i=v*h;F[0]-=T*y,F[1]-=U*y,F[2]-=c*y,D[0]+=T*i,D[1]+=U*i,D[2]+=c*i}function x(F,D,H){let O=F.direction;for(let v=0;v<3;v++)R[36][v]=F.base[v],R[1][v]=m[v]-(v===1?r:0),R[35][v]=F.base[v]+O[v]*r;for(let v=2;v<35;v++){let d=R[v],T=(d[0]-d[3])*.923,U=(d[1]-d[4])*.923,c=(d[2]-d[5])*.923;d[3]=d[0],d[4]=d[1],d[5]=d[2],d[0]+=T,d[1]+=U-D*D*9.81,d[2]+=c+12e-6}for(let v=0;v<13;v++){let d=v%2===0;for(let T=1;T<35;T++){let U=d?36-T-1:T,c=U===1?0:U===34?1:.5;u(R[U],R[U+1],r,c,1-c)}for(let T=0;T<34;T++){let U=T<2?0:T>=33?1:.5;u(R[T],R[T+2],r*1.995,U,1-U,.37)}}W=0;for(let v=2;v<35;v++){let d=R[v];d[1]=wt(d[0]<-.039?.12:.033,d[1]),d[0]<-.28&&d[2]<.17&&(d[0]=-.28),d[0]>.309&&d[2]<-.121&&(d[2]=-.121);let T=d[0]-d[3],U=d[1]-d[4],c=d[2]-d[5];W+=T*T+U*U+c*c}}for(let F=0;F<135;F++)x(C,.016,0);let j=0;return function(D,H,O=!1){for(j=zt(j+H,.062);j>=.01;)x(D,.01,0),j-=.01;if(O)for(let T=0;T<23;T++)x(D,.015,0);t.reset();let v=R.map(T=>[T[0],T[1],T[2]]),d=L0(v,2);return t.path(d,.0164,P1,12,1),t.view()}}var{roof:k0,bulb:D0,roads:Pt,masonry:V1,steel:Q,snow:R0,signal:Y1,regular:At,cable:H1,brake:_t,store:A1,letters:kt,dark:Ke,flats:Rt}=u0,{cos:Qe,sin:Je,PI:to,abs:eo}=Math,qt=7;function W1(){let o=d0(1,1401),{w:r,face:m,tube:t,path:C,ball:R,drum:W,block:u,rnd:x,one:j,lathe:F}=o;function D(c,E,h,y=0){t(c,E,h,D0,7,y)}function H(c,E,h=.57,y=.026){let i=Array.from({length:15},(a,s)=>{let n=s/14;return[c[0]*(1-n)+n*E[0],c[1]*(1-n)+n*E[1]-n*(1-n)*4*h,c[2]*(1-n)+n*E[2]]});C(i,y,H1,qt)}m([-135,0,10],[135,0,10],[135,0,-177],[-135,0,-177],Pt),u([-1.88,.048,.03],[3.58,.098,2.1],k0);function O(c,E,h,y,i,a,s=0){m([c-y*.5,E,h],[c+y*.5,E,h],[c+y*.5,E+i,h],[c-y*.5,E+i,h],a,s)}function v(c,E,h,y,i,a,s,n){let w=x(),A=K0([E,0,h],s),q=(g,z,N)=>A.pt([g,z,N]),_=(g,z,N,e,l,p=V1,k=w)=>u(q(g,N,e),z,p,k,A.vec);_(0,[i,y,a],y*.5,-a*.5,0);let M=(g,z,N,e,l)=>m(q(g,N,l),q(z,N,l),q(z,e,l),q(g,e,l),Rt,x(12,1)),f=Math.ceil(i/14);for(let g=0;g<f;g++)for(let z=3;z<y-2;z+=18){let N=-i*.5+i*g/f,e=N+i/f,l=Math.min(y-.38,z+17.6);M(N+.328,e-.328,z,l,.018),_(N+.148,[.272,l-z,.353],(z+l)*.5,.034,0,k0),_(0,[i+.092,.245,.37],l+.18,.042,0,k0)}for(let g=0;g<3;g++)_(0,[i+.23*g,.22,.59],y-.68+.17*g,.051+.069*g,0,g===2?R0:Q);if(n){let g=x(.16,.45)*i;_(g-i*.5,[g,y*.14,g],y*1.012,-g,0);let z=j([.94,1.08,1.32]);t(q(g-i*.5,y,-g),q(g-i*.5,y*1.21,-g),.058,H1,6),R(q(g-i*.5,y*1.21,-g),.161,.161,.161,_t,6);for(let N=0;N<f*4;N++){let e=-i*.5+(N+.5)*i/(f*4);_(e,[.12,3,.12],1.53,.042,0,Q),_(e,[i/(f*4)-.14,2.61,.12],1.38,-.019,0,A1,j([1,0,1,3,2,2]))}}}for(let c of[-1,1]){let E=-35;for(let h=0;h<7;h++){let y=x(13,25),i=x(9.7,34);v(h,c*10-2.85-E*.045,E,i,y,x(12,24),-c*1.526,h<5),E-=y+.266}for(let h=0;h<8;h++){let y=c*8,i=-28-11.54*h;F([y,0,i],a0,[[0,.346],[.221,.367],[.304,.285],[.352,.252],[.681,.136],[5,.061]],Q,8),t([y,4.23,i],[y-1.6*c,5,i],.05,Q,6),t([y,5,i],[y-1.83*c,5,i],.065,Q,6);let a=[y-1.773*c,4.852,i];R(a,.341,.18,.282,D0,8,2),u(c0(a,a0,.124),[.748,.198,.61],Q),u(c0(a,a0,.217),[.639,.126,.525],R0),h<7&&H([y,4.8,i],[y,4.8,i-11.54])}u([c*27,.139,-93],[36,.258,138],R0);for(let h=0;h<13;h++){let y=x(1,63)*c;v(h,y,-x(93,143),x(25,62),x(6,19),16,x(-.3,.24),!1)}}for(let c of[-18.8,-21.5]){for(let E=-32;E<38;E+=13){let h=E-2.5;for(let y of[-1,1]){let i=h+y*.252;t([i,0,c],[i,5.541,c],.138,Q,6),t([i,3.988,c],[h+y*1.85,5.382,c],.132,Q,6)}u([h,2.763,c],[.401,5.43,.167],Q),u([h,5.14,c],[1.943,.29,.45],k0),u([h,.52,c],[1.044,1.026,.938],k0),R([h+1,5.216,c],.13,.124,.135,D0,8,0)}for(let E=0;E<4;E++)u([0,5.425+.203*E,c],[72,.249,E===0||E===3?.387:.174],E===3?R0:Q);for(let E=-21;E<23;E++){let h=E*.917;u([h,5.667,c+.073],[.094,.644,.124],Q),t([h,6.2,c],[h,6.624,c],.045,Q,6)}t([-31,6.58,c],[32,6.58,c],.039,Q,6)}u([0,5.922,-20.3],[72,.301,3.25],Q),H([-28,12,-20],[16,12,-20],2.42);for(let c of[-7.93,7.97]){W([c,.07,-15.52],a0,.086,5.13,Q,9),t([c,4.69,-15.5],[c*.735,4.7,-15.5],.062,Q,7);for(let E=0;E<3;E++){let h=[c*.747,4.431-.317*E,-15.5];u(h,[.375,.341,.307],Q),W(c0(h,Y,.154),Y,.119,.062,Y1,10,c<0?E:2-E)}}v(0,12.715,-13.37,16,19,14.4,-.115,!0),v(1,-13.938,-14.327,14.986,16,12.62,.361,!0);for(let c of[-1,1]){let E=c*5.7,h=c*8.224;for(let y=0;y<3;y++)u([h,2.823+y*.196,-11.91],[7.522,.172,3.14],y===2?R0:k0),D([h-3.68,2.795+y*.182,-10.318],[h+3.68,2.795+y*.182,-10.321],.061,y===0?1:0);for(let y=h-3.61;y<h+3.61;y+=.368)R([y,2.664,-10.474],.067,.064,.067,D0,6,0);u([E,.92,-10.415],[.123,3.587,.123],Q),u([h,.067,-11.748],[7.74,.215,6.981],R0);for(let y=h-3.19;y<h+3.241;y+=.785)u([y,1.575,-11.616],[.698,1.788,.416],A1,j([2,1,0,0])),u([y,1.476,-11.334],[.083,2.235,.064],Q)}O(0,.01,-148,123,128,u0.gap);for(let c=0;c<5;c++){let E=(c-2.23)*8.81;O(E,.25,-69-13*x(),8.465,12+29*x(),u0.flats,12*x())}for(let c=0;c<6;c++){let E=-6.325+c*3.16,h=-19.753-x(21);u([E,.54,h],[1.827,.994,3.966],Q);for(let y of[-.68,.68])R([E+y,.585,h+2.056],.143,.14,.133,D0,7,c%2?1:0)}for(let c=5.1;c<11.61;c+=.297){let E=1.36+x(.08,.51);u([c,E,-11.273],[.038,.106+x(.87),.31],Q),x()>.56&&R([c,1.36,-11.22],.076,.084,.093,D0,6,2)}for(let c=5.1;c<11.488;c+=1.731)u([c,2.104,-11.208],[1.891,.104,.216],Q);let d=3.149,T=-10.129,U=3.428;for(let c of[d-1.34,d+1.334])u([c,3.122,T-.179],[.089,3.954,.078],Q),t([c,U,T-.137],[c+1.863,U+1.57,T-.137],.042,Q,7);u([d,U+.735,T-.062],[3.474,1.926,.124],Q),u([d,U+1.699,T],[3.552,.129,.309],R0),O(d,U-.162,T+.011,3.364,1.788,At),O(-4.364,1.78,-6.59,2.449,.872,kt),u([-4.39,1.731,-6.6],[3.444,.152,.381],k0);for(let c=0;c<9;c++){let E=-6.088+c*.423;R([E,1.657,-6.49],.041,.039,.037,D0,8,1)}H([-5,5.775,-6.8],[5.232,3.998,-10.499],.765,.013),H([-5,5.841,-6.822],[5.298,3.866,-10.501],1.212,.017);for(let c=0;c<3;c++)H([-8,8.398-c*.15,-26],[7.91,8.123-c*.22,-26.093],.9+.38*c,.021);return o.result()}function Z1(){let o=d0(0,19735),{block:r,face:m,tube:t,ball:C,rnd:R,one:W}=o;for(let u=0;u<4;u++){let x=u*13.691,j=7.629,F=-20.27;r([x,j,F],[13.268,2.889,2.564],V1,.382),r([x,j+1.49,F],[12.79,.215,2.568],R0);for(let D=0;D<13;D++){let H=x+(D-6)*.975;r([H,j+.161,F+1.284],[.81,1.057,.042],A1,W([1,4,0,0,1,0])),r([H,j+.161,F+1.323],[.044,1.057,.072],Q)}for(let D of[-.526,.835])r([x,j+D,F+1.3],[13.119,.061,.092],k0);for(let D of[-1,1])C([x+D*6.37,j-.917,F+1.28],.114,.114,.09,Y1,6,D>0?0:4)}return o.result()}var $1=`#version 300 es
layout(location=0) in vec3 point;
layout(location=1) in vec3 norm;
layout(location=2) in vec2 st;
layout(location=3) in vec3 surface;
uniform vec3 eye;
uniform mat3 camera;
uniform vec2 focal;
uniform mat3 pose;
uniform vec3 slide;
uniform float pull;
out vec3 P;
out vec3 N;
out vec2 uv;
out vec2 fault;
flat out int m;
void main(){
 vec3 p=point;
 if(surface.y==7.0&&surface.x==4.) p.y+=pull*.026;
 P=pose*p+slide;N=pose*norm;uv=st;
 m=int(surface.x+.1);
 fault=surface.yz;
 vec3 q=transpose(camera)*(P-eye);
 gl_Position=vec4(q.xy*focal,-q.z*1.001-.16,-q.z);
}
`,Mt=`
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
`,K1=`#version 300 es
${Mt}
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
`,p1=`#version 300 es
out vec2 q;
void main(){
 q=vec2(gl_VertexID==1?2.:0.,gl_VertexID==2?2.:0.);gl_Position=vec4(q*2.-1.,0.,1.);
}
`,_1=`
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
`,Q1=`#version 300 es
${_1}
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
`,J1=`#version 300 es
${_1}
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
`,tt=`#version 300 es
${_1}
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
`;var{cos:Lt,sin:Ft,abs:mo,pow:vo,exp:xo,PI:ho,hypot:go,sqrt:bo,max:It,min:yo,round:Dt,ceil:m1}=Math,et=[...l0,...a0,...Y];function Ot(o,r={}){let{x:m=0,y:t=0,zoom:C=0,aimX:R=-.582,aimY:W=1.285}=r,u=b1((1.14-o)/.55),x=b1((1.44-o)/.53),j=It(1.98,2.035/o),F=-.137*x+.117,D=1.299-.098*u,H=F+(R-F)*C,O=D+(W-D)*C,v=[.142+m*.183+H*C,.981+t*.113+.451+.081*u,2.52-.298*C],d=r0(m0(v,[H,O,.13*C])),T=r0(z0(a0,d)),U=z0(d,T),c=[...T,...U,...d],E=2*2.52/j*(1+.955*C),h=[E/o,E];function y(i){let a=m0(i,v),s=-.5/$0(a,d);return[.5+s*h[0]*$0(a,T),.5-s*h[1]*$0(a,U),-$0(a,d)]}return{eye:v,focal:h,basis:c,project:y,spanY:j}}function ot(o,r,m=null){let t=o.getContext("webgl2",{alpha:!1,antialias:!1,preserveDrawingBuffer:!1,powerPreference:"high-performance"});if(!t)return null;let C=t.VERTEX_SHADER,R=t.FRAGMENT_SHADER,W=t.getUniformLocation.bind(t),u=t.TEXTURE_2D,x=t.FRAMEBUFFER,j=[],F=[],D=[],H=[];function O(P,X){let B=t.createProgram(),o0={};for(let[Z,n0]of[[C,P],[R,X]]){let s0=t.createShader(Z);if(t.shaderSource(s0,n0),t.compileShader(s0),!t.getShaderParameter(s0,t.COMPILE_STATUS))throw Error(t.getShaderInfoLog(s0));t.attachShader(B,s0),t.deleteShader(s0)}if(t.linkProgram(B),!t.getProgramParameter(B,t.LINK_STATUS))throw Error(t.getProgramInfoLog(B));for(let Z=0;Z<t.getProgramParameter(B,t.ACTIVE_UNIFORMS);Z++){let n0=t.getActiveUniform(B,Z).name;o0[n0]=W(B,n0)}return j.push(B),{p:B,at:o0}}let v=t.getParameter(t.MAX_TEXTURE_SIZE);function d(P=0){let X=t.createTexture();t.bindTexture(u,X);let B=P===1?t.REPEAT:t.CLAMP_TO_EDGE,o0=P===2||P===3?t.NEAREST:t.LINEAR;return t.texParameteri(u,t.TEXTURE_WRAP_S,B),t.texParameteri(u,t.TEXTURE_WRAP_T,B),t.texParameteri(u,t.TEXTURE_MAG_FILTER,o0),t.texParameteri(u,t.TEXTURE_MIN_FILTER,o0),P===4&&(t.texParameteri(u,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(u,t.TEXTURE_COMPARE_FUNC,t.LEQUAL)),X}for(let P of r){let X=d(F.length>0?1:0);if(P.width>v){let B=document.createElement("canvas");B.width=v,B.height=Dt(P.height*v/P.width),B.getContext("2d").drawImage(P,0,0,B.width,B.height),P=B}t.texImage2D(u,0,t.RGBA,t.RGBA,t.UNSIGNED_BYTE,P),t.texParameteri(u,t.TEXTURE_MIN_FILTER,t.LINEAR_MIPMAP_LINEAR),t.generateMipmap(u),F.push(X)}let T=()=>{for(let P of D.splice(0)){t.deleteFramebuffer(P.fb),P.depth&&t.deleteTexture(P.depth);for(let X of P.paint)t.deleteTexture(X)}};function U(P,X,B=1,o0=!1){let Z=t.createFramebuffer(),n0=[],s0=[],w0={fb:Z,paint:n0,w:P,h:X};t.bindFramebuffer(x,Z);for(let q0=0;q0<B;q0++){let r1=d(q0>0?2:0);t.texImage2D(u,0,t.RGBA8,P,X,0,t.RGBA,t.UNSIGNED_BYTE,null),t.framebufferTexture2D(x,t.COLOR_ATTACHMENT0+q0,u,r1,0),s0.push(t.COLOR_ATTACHMENT0+q0),n0.push(r1)}if(t.drawBuffers(s0.length?s0:[t.NONE]),B||t.readBuffer(t.NONE),o0&&(w0.depth=d(B?3:4),t.texImage2D(u,0,t.DEPTH_COMPONENT24,P,X,0,t.DEPTH_COMPONENT,t.UNSIGNED_INT,null),t.framebufferTexture2D(x,t.DEPTH_ATTACHMENT,u,w0.depth,0)),t.checkFramebufferStatus(x)!==t.FRAMEBUFFER_COMPLETE)throw Error("Не удалось создать слой макета");return t.bindFramebuffer(x,null),D.push(w0),w0}let c=O($1,K1),E=O(p1,Q1),h=O(p1,J1),y=O(p1,tt),i=t.ARRAY_BUFFER,a=G1();function s(P,X=!1){let B=t.createVertexArray();t.bindVertexArray(B);let o0=t.createBuffer();t.bindBuffer(i,o0),t.bufferData(i,P,X?t.STREAM_DRAW:t.STATIC_DRAW);let Z=0;for(let[s0,w0]of[3,3,2,3].entries())t.enableVertexAttribArray(s0),t.vertexAttribPointer(s0,w0,t.FLOAT,!1,44,Z),Z+=w0*4;t.bindVertexArray(null);let n0={vao:B,buffer:o0,count:P.length/11};return H.push(n0),n0}let n=s(I1()),w=s(B1()),A=s(X1()),q=s(a(u1(),.011),!0),_=s(W1()),M=s(Z1()),f=0,g=0,z,N,e,l,p,k;function S(){T(),f=o.width,g=o.height,N=U(f,g,1,!0),e=U(m1(f*.507),m1(g*.507)),l=U(m1(f*.174),m1(g*.174)),p=U(l.w,l.h),k={fb:null,w:f,h:g}}function b(P,X,B){t.useProgram(P.p),t.bindFramebuffer(x,X.fb),t.viewport(0,0,X.w,X.h);let o0=0,Z=P.at;for(let[n0,s0]of Object.entries(B))Z[n0]&&(t.activeTexture(t.TEXTURE0+o0),t.bindTexture(u,s0),t.uniform1i(Z[n0],o0++));return Z.size&&t.uniform2f(Z.size,f,g),Z.focal&&t.uniform2fv(Z.focal,z.focal),Z.camera&&t.uniformMatrix3fv(Z.camera,!1,z.basis),Z}let I=()=>t.drawArrays(t.TRIANGLES,0,3),L=null,V=(P={})=>{(f!==o.width||g!==o.height)&&S(),z=Ot(f/g,P);let{clock:X=0,gas:B=0,stage:o0=0,boost:Z=0,roll:n0=0,grab:s0=0,offX:w0=0,offY:q0=0,delta:r1=.016}=P,M0=b(c,N,{signs:F[0],sun:F[1],wear:F[2]});t.enable(t.DEPTH_TEST),t.clearColor(.103,.13,.162,1),t.clear(t.DEPTH_BUFFER_BIT|t.COLOR_BUFFER_BIT),t.uniform3fv(M0.eye,z.eye),t.uniform1f(M0.gallons,B),t.uniform1f(M0.pull,Z),t.uniform1f(M0.flow,Z),t.uniform1f(M0.lamp,1+.011*Ft(X*25.4)+.003*Lt(X*83.1));let N0=u1(o0,w0,q0,n0,s0),rt=a(N0,r1,P.settle);t.bindBuffer(i,q.buffer),t.bufferSubData(i,0,rt);function S0(q1,nt=et,at=h1){t.bindVertexArray(q1.vao),t.uniformMatrix3fv(M0.pose,!1,nt),t.uniform3fv(M0.slide,at),t.drawArrays(t.TRIANGLES,0,q1.count)}S0(A,[...N0.x,...N0.y,...N0.z],N0.p),S0(q),S0(n),S0(w),S0(_),S0(M,et,[(X*5.82+49)%120-68,0,0]),t.bindVertexArray(null),t.disable(t.DEPTH_TEST),b(E,e,{feed:N.paint[0],depth:N.depth}),I();let R1=b(h,l,{feed:e.paint[0]});t.uniform2f(R1.shift,1.414/l.w,0),I(),b(h,p,{feed:l.paint[0]}),t.uniform2f(R1.shift,0,1.414/l.h),I();let ct=b(y,k,{feed:N.paint[0],depth:N.depth,rough:e.paint[0],soft:p.paint[0]});return t.uniform1f(ct.time,X),I(),L={pov:z,pose:N0},L},J=!1,t0=()=>{J||m?.()};o.addEventListener("webglcontextlost",t0);function K(){J||(J=!0,o.removeEventListener("webglcontextlost",t0),T(),j.forEach(P=>t.deleteProgram(P)),H.forEach(P=>{t.deleteBuffer(P.buffer),t.deleteVertexArray(P.vao)}),F.forEach(P=>t.deleteTexture(P)),t.getExtension("WEBGL_lose_context")?.loseContext())}return{beam:V,dispose:K,get last(){return L},gl:t}}var O0,x1,k1=!1;function v1(o){k1||self.postMessage({missing:String(o)}),k1=!0}async function Nt(){try{O0=new OffscreenCanvas(2,2);let o=await Promise.all(["texaco","sun","wear"].map(async r=>{let m=await fetch("./art/mafia2/"+r+".webp");if(!m.ok)throw Error(r);return createImageBitmap(await m.blob())}));x1=ot(O0,o,()=>v1("gl")),o.forEach(r=>r.close()),x1?self.postMessage({ready:!0}):v1("surface")}catch(o){v1(o)}}self.onmessage=({data:o})=>{if(!k1){if(o.start){Nt();return}if(x1)try{O0.width!==o.w&&(O0.width=o.w),O0.height!==o.h&&(O0.height=o.h),x1.beam(o.v);let r=O0.transferToImageBitmap();self.postMessage({image:r,seq:o.seq,v:o.v},[r])}catch(r){v1(r)}}};
