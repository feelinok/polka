import{a as ht}from"./part-2NM4BRXX.js";import{b as bt}from"./part-WUU2WC2H.js";import{a as mt}from"./part-6LYHZ74W.js";import{a as pt}from"./part-PMJKSMRT.js";import"./part-6APMB65C.js";import{c as K,d as ut,e as vt}from"./part-YCGUOFBI.js";import{E as ft,U as dt,e as V,f as Ae,g as it,h as je,m as ve,q as me,r as Se,t as Ne,v as ct}from"./part-OWJHZETU.js";var zt={floor:1,wall:2,tile:3,rust:4,wood:5,steel:6,black:7,chrome:8,green:9,paint:10,unlit:11,tube:12,glow:13,chair:14,leather:15,box:16,blood:17,snow:18,window:19,bar:20,lumen:21,glass:22,tile2:23,cloth:24,cord:25,shiny:26,spark:27,folder:28,yellow:29},{sin:Y,cos:te,hypot:i1,sqrt:c1,max:gt,min:Qt,abs:Ue,atan2:f1,PI:xe}=Math,Ve=xe*2;function xt(m){let x=ht(m?14048:8426),{box:i,face:D,rod:a,lathe:O,plane:q,range:b,one:ne,random:oe,tri:F,join:de}=x,t=zt,z=l=>oe()<l,Q=(l,c,f,e,s,o=.65)=>D(l,c,f,e,s,o,1,1),P=(l,c,f,e,s,o,d=0,r=1)=>{let n=e*.5*te(d),p=e*.5*Y(d),v=s*.5;Q([l-n,c-v,f-p],[l+n,c-v,f+p],[l+n,c+v,f+p],[l-n,c+v,f-p],40+o,r)},E=(l,c,f,e,s,o,d=.72,r=0)=>P(l,c,f,e,s,o-40,r,d),g=m?4.21:2.28,T=m?3.51:3.71,_=m?-14.3:-21.62,G=l=>m&&l<-5.23?g:m?2.135:g,h=2.28;function w(l,c,f,e=t.wall){E(0,f/2,l,c,f,e,.92),i(0,.01,l+.048,c,.127,.097,t.green,.57)}function y(l,c,f,e,s=6,o=.69){a(l,c,f,e,s,o)}function $(l,c,f,e=14,s=t.cord,o=.013){let d=l;for(let r=1;r<=e;r++){let n=r/e,p=1-n,v=[l[0]*p+c[0]*n,l[1]*p+c[1]*n-f*4*p*n,l[2]*p+c[2]*n];y(d,v,o,s,5),d=v}}function j(l,c,f,e,s,o){i(l-f*.5,.014,c,.09,e,.093,o),i(l+f*.5,.014,c,.09,e,.093,o),i(l-f*.5,.014,c+.036,.055,e,.067,o),i(l+f*.5,.014,c+.036,.055,e,.067,o),i(l-f*.5-.062,.016,c,.022,e+.1,.071,o),i(l+f*.5+.062,.016,c,.022,e+.1,.071,o),i(l,e,c,f+.254,.133,s,o),i(l,e+.1,c,f+.299,.063,s+.03,o),i(l,e-.014,c+.057,f+.166,.04,.034,o),i(l,0,c,f,.017,s+.1,t.steel)}function B(l,c,f,e,s=0,o=0){let d=te(s),r=Y(s),n=o&1?-1:1,p=(k,C,H,ye,se,ee,ie=m?t.wood:t.green,Te=.74)=>i(l+d*k-r*H,C,c+r*k+d*H,ye,se,ee,ie,Te,ie,s),v=m?t.wood:t.green;p(0,.012,0,f,1.255,.064),p(0,e-.245,0,f,.245,.064),p(0,.087,.033,f-.1,.206,.013,t.steel,.65),p(0,.087,-.033,f-.1,.206,.013,t.steel,.57);for(let k of[-1,1]){let C=k*(f/2-.121);p(C,1.266,0,.242,e-1.511,.064),p(C-k*.125,1.223,.012,.044,e-1.419,.071,t.black,.5),p(C-k*.124,1.234,.043,.033,e-1.45,.039,t.steel),p(C,1.09,.042,.032,.069,.02,t.chrome)}if(p(0,1.256,.026,f-.43,.035,.071,t.steel),p(0,e-.25,.017,f-.43,.039,.071,t.steel),p(0,1.277,0,f-.49,e-1.55,.007,m?t.glass:t.black,m?.69:.29),!m)for(let k=0;k<6;k++)p((k-2.5)*(f-.494)/6,1.29,.041,.013,e-1.554,.017,t.chrome,.72);o<2?(p(0,1.069,.07,f-.22,.13,.064,t.steel),p(0,1.11,.116,f-.15,.063,.071,t.chrome)):(p(f*.341*n,.856,.051,.132,.332,.031,t.chrome),p(f*.363*n,1.017,.087,.033,.031,.087,t.steel),p(f*.3*n,1.017,.141,.174,.031,.034,t.chrome));for(let k of[.22,1.14,2.1])p(-n*f*.5,k,0,.043,.12,.078,t.steel);p(0,e-.083,.063,f*.453,.048,.083,t.steel,.48);for(let k of[.21,.92,1.9])p(f*.5-.021,k,.031,.018,.112,.033,t.chrome)}function Z(l,c,f,e=0){i(l,c-.162,f,.613,.32,.151,t.black,.86,t.steel,e),P(l-.08*Y(e),c,f+.08*te(e),.582,.273,0,e,.95);for(let s of[-1,1])y([l+s*.16,c+.14,f],[l+s*.16,T,f],.0078,t.steel)}function M(l,c,f,e,s,o=0){i(l,c,f,e,s,.032,t.steel,.76,t.steel,o),i(l-.018*Y(o),c+.018,f+.018*te(o),e-.039,s-.037,.012,t.black,.48,t.steel,o);for(let d=.042;d<s-.031;d+=.027)i(l-.032*Y(o),c+d,f+.032*te(o),e-.05,.0125,.022,t.steel,.69,t.steel,o)}function pe(l,c,f,e=0,s=.5){let o=.698*te(e),d=.698*Y(e);for(let r of[-1,1])for(let n of[-1,1]){let p=l+o*r*.811-n*.1*Y(e),v=c+d*r*.811+n*.1*te(e);y([p,T,v],[p,f+.08,v],.007,t.cord)}i(l,f+.046,c,1.441,.086,.32,t.steel,.653,t.paint,e),i(l,f+.031,c,1.401,.023,.383,t.black,.52,t.black,e);for(let r of[-1,1]){let n=.072*r;y([l-o-n*Y(e),f,c-d+n*te(e)],[l+o-n*Y(e),f,c+d+n*te(e)],.025,s?t.tube:t.paint,9,s||.47),i(l+o*r,f-.041,c+d*r,.026,.097,.361,t.steel,.62,t.steel,e)}}function be(l,c,f){for(let e=0;e<4;e++){let s=l+e*.162,o=T-.153-.035*(e&1),d=[s,o,c],r=[s,o,f],n=e===0?.077:.042;y(d,r,n,e%2?t.rust:t.green,8);for(let p=f;p<c;p+=2.016)y([s,o,p],[s,o,p+.103],n+.016,t.steel,8)}for(let e=f+.06;e<c;e+=2.016){i(l+.23,T-.289,e,.77,.033,.076,t.steel);for(let s of[-.089,.586])i(l+s,T-.289,e,.042,.292,.053,t.steel)}}function X(l,c,f,e,s,o,d=1.032){let r=f,n=d;i(r+.093,0,l,.191,n,c,t.tile,.86),i(r+.093,e,l,.191,T-e,c,t.wall,.88),i(r-.056,n-.019,l,.384,.063,c+.16,t.paint),i(r-.032,e-.051,l,.22,.076,c+.09,t.wood),i(r+.07,e-.12,l,.14,.065,c,t.black);for(let v=0;v<7;v++){let k=l+(v/6-.5)*c,C=v%3?.031:.1;i(r+.095,n,k,.156,e-n,C,t.wood,v%3?.48:.73)}for(let v=1;v<4;v++)i(r+.088,n+(e-n)*v/4,l,.096,.041,c,t.steel);if(m){for(let v=0;v<23;v++){let k=e-.171-v*.068;if(v>10&&v<19)continue;let C=l-c/2,H=l+c/2;Q([r-.019,k,C],[r-.019,k,H],[r+.024,k-.032,H],[r+.024,k-.032,C],t.paint,.56)}for(let v of[-1,1])y([r,n,l+v*c*.34],[r,e,l+v*c*.34],.004,t.black,3)}else{for(let v=0;v<15;v++)y([r-.11,n,l+(v/15-.5)*c],[r-.11,e,l+(v/15-.5)*c],.015,t.black);for(let v of[.55,1.63])i(r-.106,n+v,l,.027,.022,c,t.steel);for(let v of[-1,1])i(r-.052,n,l+v*c*.5,.156,e-n,.127,t.wood)}E(r+.36,(n+e)/2,l,c+.14,e-n+.092,t.window,1,xe/2),i(r-.034,.116,l,.1,.057,c,t.steel);let p=m?.66:.97;for(let v=0;v<16;v++){let k=l+v*.071-.48;i(r-.176,.196,k,.225,p-.287,.061,t.steel,.57),i(r-.169,p-.12,k,.184,.073,.053,t.steel,.78),i(r-.188,v%14?.278:.015,k,.124,.366,.04,t.black,.37)}for(let v of[.253,p-.114])y([r-.161,v,l-.601],[r-.161,v,l+.646],.027,t.chrome)}function J(l,c,f,e,s=0){let o=G(c);for(let d=0;d<e;d++){let r=gt(-o+.085,Qt(o-.087,l+f*b(-1,1))),n=c+b(-1,1)*f,p=b(.035,.293)*gt(.2,1-(Ue(r-l)+Ue(n-c))/(3*f)),v=b(2*xe);if(z(.214)){let k=te(v)*p,C=Y(v)*p,H=b(.003,.019);Q([r-k,H,n-C],[r+C*.707,H,n-k*.707],[r+k,H+.014,n+C],[r-C*.685,H,n+k*.685],57+d%3,b(.63,.98))}else z(.382)?i(r,.001,n,p,b(.006,.069)*p*5,p*b(.38,1),z(.5)?t.paint:t.wood,b(.24,.91),t.wall,v):F([r,.01,n],[r+p*.39,.012,n+.046],[r+b(0,.047),.03,n+b(.023,.078)],t.paint,b(.3,.82))}}function fe(l,c,f=1.14,e=0){let s=(o,d,r,n,p,v,k,C)=>i(l+o*te(e)-Y(e)*r,f+d,c+Y(e)*o+te(e)*r,n,p,v,k,C,k,e);s(0,0,0,1.481,1.027,.108,t.green),s(0,.031,.063,1.375,.941,.019,t.box,.54);for(let o=0;o<15;o++){let d=b(-.53,.54),r=b(.172,.82),n=.078+o*.0022;P(l+d*te(e)-Y(e)*n,f+r,c+d*Y(e)+te(e)*n,.19,.257,17+o%3,e,b(.51,.91)),s(d,r+.113,n+.004,.019,.019,.018,t.blood)}}function A(l,c,f,e=0){let s=te(f),o=Y(f),d=([p,v,k])=>[l+s*p-o*k,v+e,c+o*p+s*k];return{point:d,beam:(p,v,k,C=t.chrome,H=7,ye=.73)=>y(d(p),d(v),k,C,H,ye),plate:(p,v,k,C,H,ye,se,ee,ie=0)=>i(...d([p,v,k]),C,H,ye,se,ee,se,f+ie)}}function N(l,c,f){let{beam:e,plate:s,point:o}=A(l,c,f);function d(r,n,p,v,k,C){let H=C?28:10,ye=C?.032:.019,se=C?t.black:t.leather;for(let ee=0;ee<H;ee++){let ie=(Te,_e,we=0)=>[r+we,n+Y(Ve*Te/H)*_e,p+te(Ve*Te/H)*_e];e(ie(ee,v),ie(ee+1,v),ye,se,6),C&&(e(ie(ee,v-.032),ie(ee+1,v-.032),.012,t.chrome,5),e(ie(ee,v-.074,k*.05),ie(ee+1,v-.074,k*.05),.0085,t.chrome,5),e(ie(ee,v-.032),ie(ee+2,.028,ee%2?.022:-.021),.0028,t.steel,4),ee%7||e(ie(ee,v-.032),ie(ee,v-.075,k*.05),.008,t.steel,5))}e([r-.047,n,p],[r+.054,n,p],v*.145,t.steel,9),C||e([r-.014,n,p],[r+.012,n,p],v*.845,t.steel,9)}s(0,.485,0,.499,.075,.512,t.leather,.82),s(0,.559,-.254,.493,.438,.046,t.leather,.68);for(let r=0;r<7;r++)s(-.221+.073*r,.59,-.267,.044,.362,.03,t.leather,.79),s(-.221+.073*r,.546,.006,.062,.019,.41,t.leather,.951);for(let r of[-1,1]){let n=r*.257;d(.333*r,.367,-.168,.333,r,!0),d(.253*r,.125,.318,.106,r,!1),e([n,.17,-.246],[n,.995,-.258],.021),e([n,.995,-.258],[n,1.044,-.317],.021),e([n,1.044,-.317],[n,1.035,-.472],.024,t.black),e([n,.2,-.25],[n,.203,.302],.02),e([n,.202,.302],[n,.125,.318],.019),e([n,.23,.265],[n,.77,.264],.019),e([n,.49,-.246],[n,.49,.318],.017),e([n,.754,-.176],[n,.755,.251],.018),e([n,.738,-.24],[n,.738,.223],.018),s(n,.736,.02,.065,.037,.474,t.black),e([n,.698,-.13],[n,.693,.13],.017,t.steel),e([n,.193,-.16],[-n,.49,.142],.014),e([n,.411,.28],[n,.168,.578],.019),s(r*.147,.134,.581,.189,.024,.195,t.steel),e([r*.242,.184,.589],[r*.236,.139,.612],.017,t.steel)}for(let r of[1,-1]){e([r*.33,.367,-.168],[0,.367,-.168],.019,t.chrome);let n=r>0?t.leather:t.black;e([.22*r,.564,-.182],[-.074*r,.572,.08],.012,n)}}function L(l,c){O(l,0,c,[[.064,.032],[.141,.053],[.17,.019],[1.191,.019],[1.195,.033,t.black],[1.276,.033,t.black],[1.287,.014],[2.001,.014]],t.chrome,10);for(let e=0;e<5;e++){let s=l+.304*te(e*Ve/5),o=c+.304*Y(e*Ve/5);y([l,.11,c],[s,.093,o],.021,t.steel),y([s,.094,o],[s,.033,o],.023,t.chrome),y([s,.039,o],[s+.033,.039,o],.039,t.black)}for(let e of[-1,1])y([l,2,c],[l+.224*e,1.972,c],.0078,t.chrome),y([l+.224*e,1.972,c],[l+.232*e,2.018,c],.0078,t.chrome);let f=l-.205;y([f,1.961,c],[f,1.877,c],.013,t.steel),i(f,1.653,c,.114,.221,.053,t.cloth,.72),i(f,1.636,c,.101,.153,.072,t.blood,.88),P(f,1.777,c+.044,.093,.069,18),$([f,1.658,c],[l-.03,.15,c+.197],.025,16,t.black,.005),$([l-.03,.15,c+.197],[l+.097,.093,c-.136],.094,10,t.green,.008)}function S(l,c,f){let{beam:e,plate:s}=A(l,c,f);s(0,.691,0,.89,.059,2.138,t.steel),s(0,.752,0,.865,.162,2.028,t.cloth),s(0,.919,-.718,.61,.112,.441,t.cloth,.7,-.093);for(let o of[-1,1]){for(let d of[-1,1]){let r=o*.397,n=d*.925;e([r,.131,n],[r,.708,n],.025,t.steel),e([r-.032,.083,n],[r+.044,.083,n],.083,t.black),e([r,.222,n],[-r,.222,n],.016),e([r,.222,n],[r,.606,0],.014),e([o*.432,.726,d*1.066],[o*.432,1.153,d*1.066],.021)}for(let d=0;d<8;d++){let r=-.389+d*.11;e([r,.72,1.065*o],[r,1.148,1.065*o],.0093)}e([-.425,1.153,o*1.067],[.435,1.153,o*1.067],.021),e([o*.432,.723,-1.067],[o*.432,.723,1.067],.014),e([o*.406,.231,-.92],[o*.406,.231,.92],.017)}for(let o=0;o<17;o++){let d=.011+o*.044,r=.26+o*.012;s(.42,.563+r*.44,d,.071,1-(.563+r*.44),.045,t.cloth,b(.45,.7),Y(o)*.041)}}function W(l,c,f){for(let e=0;e<f;e++){let s=c+e*.376,o=t.green,d=b(.477,.85);i(l,.008,s,.424,2.063,.368,t.steel,.28);let r=e===1?1.19:e===f-1?.29:0,{plate:n}=A(l+.232,s-.167,xe/2-r);n(.17,.082,0,.334,1.921,.048,o,d);for(let p=0;p<7;p++)n(.17,1.63+p*.035,.024,.188,.021,.005,t.black,.29),n(.17,1.634+p*.035,.028,.2,.011,.008,t.steel,d),p<4&&n(.17,.21+.033*p,.025,.166,.012,.007,t.steel,.28);n(.272,.765,.033,.076,.279,.019,t.steel,d),n(.277,.794,.059,.023,.169,.034,t.chrome),n(.163,1.499,.031,.099,.063,.019,t.paint,.72),r||P(l+.274,1.522,s,.095,.049,28+e%4,-xe/2)}}function le(l,c,f,e=1){let{beam:s,plate:o,point:d}=A(l,c,f);for(let r of[-1,1]){let n=.297*r;s([n,.021,.196],[n,.713,.172],.019),s([n,.02,-.212],[n,.711,-.186],.019),s([n,.131,-.19],[n,.131,.205],.013,t.steel),s([n,.214,-.208],[n,.58,.19],.012,t.black),s([n,.512,-.171],[-n,.519,-.171],.013,t.rust)}o(0,.534,0,.596,.153,.37,t.rust,.58),o(0,.557,.186,.528,.09,.009,t.black,.44),o(0,.697,0,.701,.065,.492,t.wood,.91);for(let r=0;r<e;r++)o(-.074,.766+r*.062,.078,.293,.059,.212,r%2?t.box:t.leather,.73,r*.113),o(-.074,.777+r*.062,.078,.294,.037,.213,t.folder,.69,r*.113)}function U(l,c,f){let{beam:e,plate:s}=A(l,c,f);for(let o of[-1,1]){let d=.172*o;e([d,.014,-.16],[d,.421,-.135],.019,t.steel),e([d,.014,.168],[d,.417,.135],.019,t.steel),e([d,.36,.15],[d,.846,.24],.018),e([d,.21,-.135],[d,.206,.149],.016,t.steel),e([d,.23,-.145],[-d,.23,-.145],.013,t.steel),e([d,.044,.165],[d,.014,.168],.024,t.black)}s(0,.418,0,.423,.047,.415,t.wood),s(0,.637,.213,.461,.197,.038,t.wood,.97)}function ae(l,c,f,e,s=!1,o=0){let d=l*Y(f)>0?1:-1,{plate:r}=A(l,c,f);r(0,.01,0,1.151,2.489,.051,t.unlit,.12);for(let k of[-1,1])r(k*.598,.002,.091,.092,2.514,.169,s?t.wood:t.steel,.65),r(k*.538,.002,.153,.045,2.479,.045,t.wood,.78),r(k*.657,.002,.095,.03,2.59,.102,t.green);r(0,2.451,.121,1.327,.13,.11,t.steel,.45),r(0,2.57,.1,1.383,.033,.145,t.wood),r(0,.002,.128,1.313,.022,.211,t.chrome),r(.72,1.54,.072,.191,.132,.093,t.steel,.47),P(l+d*-.123,1.604,c+d*.72,.177,.105,e,f);let[n,p,v]=A(l,c,f).point([-.534+.526*te(o),0,.09+.526*Y(o)]);B(n,v,1.051,2.441,f+o,2),o||P(l-.144*d,1.952,c,.271,.153,e,f)}function I(l,c,f,e=!1){let s=c-f,o=(c+f)/2,d=Math.sign(l)*xe/2;E(l,T*.5,o,s+.036,T,t.wall,.821,d),e?(E(l-.018*Math.sign(l),.704,o,s,1.409,t.tile,.812,d),i(l-.036*Math.sign(l),1.4,o,.075,.096,s,t.green),i(l-.052*Math.sign(l),.087,o,.103,.057,s,t.black)):(i(l-.048*Math.sign(l),0,o,.096,.141,s,t.wood),i(l-.034*Math.sign(l),1.141,o,.077,.082,s,t.wood))}function re(l,c,f,e=0,s=.426,o=.335){let{plate:d,point:r}=A(l,f,e,c);d(0,0,0,s,o,s*.853,t.box,.89),d(0,o,0,s+.011,.052,s*.853+.011,t.folder),P(...r([0,o*.53,s*.429]),s*.45,o*.34,7,e),d(s*.295,.046,0,.038,o+.015,s*.86,t.rust,.64)}function ge(l,c,f,e=0){i(l,e,c,.732,f,.507,t.green,.58);for(let s=.034;s<f-.159;s+=.221){i(l,s+e,c+.267,.661,.21,.062,t.green,b(.61,.86)),i(l,s+.083+e,c+.314,.277,.064,.043,t.steel),i(l,s+.094+e,c+.342,.168,.044,.014,t.paint);for(let o of[-1,1])i(l+o*.211,s+.105+e,c+.328,.022,.026,.067,t.chrome)}}function ke(){q(0,0,-9.41,4.562,24.417,t.floor,.87),q(0,T,-9.411,4.582,24.419,t.wall,.52),I(-h,3,-21.571,!0),w(-21.571,4.56,T);let c=3;for(let e=0;e<5;e++){let s=-2.008-e*4.667,o=2.374;I(h,c,s+o/2,!0),X(s,o,h,3.257,0,0,1.03),c=s-o/2,e<4&&ae(h,s-2.161,xe/2,21+e,!1,e===1?.37:0)}I(h,c,-21.571,!0);for(let e=0;e<5;e++){let s=-1.52-4.434*e;if(ae(-h+.035,s,-xe/2,25+e%3,!1,e===2?.441:0),e<4&&M(-h+.036,2.79,s+.045,1.25,.331,-xe/2),(!e||e===2)&&fe(-h+.046,s-1.837,1.347,-xe/2),e===1||e===3)for(let o=0;o<3;o++)i(-h+.1,.33,s-1.21-.066*o,.041,1.38,.031,t.chrome)}for(let e of[-8.996,-15.08,-21.571+.165]){let s=e<-21.341;for(let o of[-1,1])if(i(1.717*o,0,e,1.128,T,.231,t.wall,.76),i(1.717*o,.024,e+.111,1.089,1.333,.073,t.tile,.83),i(1.711*o,1.338,e+.159,1.146,.09,.059,t.green),i(1.74*o,.042,e+.164,1.112,.119,.078,t.steel,.5),s)B(o*.552,e,1.096,2.488,0,o>0?1:0);else{let d=o<0?1.453:1.324;B(o*(1.105-.534*te(d)),e-.563*Y(d),1.082,2.511,o*d,+(o>0))}if(i(0,2.58,e,2.423,T-2.58,.184,t.wall,.85),j(0,e+.115,2.262,2.51,.19,t.steel),s){let o=e+.129;i(0,1.469,o-.023,.58,.34,.044,t.steel),P(0,1.64,o+.004,.557,.32,4)}s||e<-13?Z(0,2.973,e+.23):(P(-1.745,1.759,e+.196,.736,.371,6),P(1.831,2.218,e+.196,.68,.329,3),i(0,2.748,e+.131,1.427,.703,.109,t.steel),P(0,3.092,e+.194,1.32,.624,1))}for(let e=0;e<7;e++){let s=-1.814-e*3.046,o=[0,.94,0,.37,0,.55,.932][e];pe(.021,s,3.24,e===2?-.37:.018,o)}be(-1.226,2,-21.571+.1);for(let e of[1.32,1.58])y([e,T-.19,2],[e,T-.19,-21.571],.053,t.green);for(let e=0;e<8;e++){let s=-1.611-2.633*e;if(i(0,T-.392,s,4.561,.152,.12,t.steel,.36),i(0,T-.362,s,4.516,.082,.14,t.tile,.41),!(e%2))for(let o=0;o<6;o++){let d=s+b(.21,-1.7);$([-1.2,T-.21,s],[b(.94,1.811),T-.11,d],b(.511,1.016),14,o%2?t.cord:t.rust,b(.005,.019))}}function f(e,s,o,d,r=1,n=1){let p=.103*n*r,v=.121*n,k=(C,H)=>[e+C*p*te(d)-H*v*Y(d),s+C*p*Y(d)+H*v*te(d),o];Q(k(-1,-1),k(1,-1),k(1,1),k(-1,1),55,.85)}for(let[e,s,o,d,r,n]of[[-.52,1.688,-21.167,-.313,.95,-1],[.224,1.32,-21.168,.41,.83],[.411,1.613,-21.159,.251,.94],[.005,1.66,-21.155,.197,.942],[-.424,.88,-21.168,-.25,1.13,-1],[.123,2.351,-21.107,.145,.83],[.915,1.558,-21.142,-.33,.79,-1],[.683,.847,-21.123,.042,.86],[-.766,1.794,-21.126,-.244,.865],[1.566,1.802,-8.768,-.14,.9],[-1.533,1.384,-14.875,-.413,.93,-1],[-1.686,1.55,-14.875,-.353,.934]]){let p=Ue(e);f(e,s,o<-20?Ue(e)<.01?-21.268:p<.318||s<1.261||s>2.246?-21.369:-21.394:o,d,n,r)}N(-.754,-3.45,.544),N(1.347,-12.297,-.87),L(-1.376,-4.107),L(.947,-6.18),S(1.393,-5.17,-.374),S(-1.208,-12.357,.166),S(1.309,-18.427,.618);for(let e=0;e<3;e++){let s=[-1.794,1.69,-1.785][e],o=[-7.03,-7.707,-19.385][e];ge(s,o,e===0?1.817:1.13),re(s,e===0?1.822:1.135,o,.118);for(let d of[-1,1])re(s+.197*d,.005,o+.65,d*.35,.421,.37);J(s,o+.562,.862,68)}for(let[e,s,o,d]of[[-.67,-3.904,1.952,76],[1.658,-5.2,.83,41],[.57,-7.42,.97,44],[-1.28,-2.14,.795,88],[.67,-12.318,1.283,87],[-.641,-15.914,1.618,84],[1.207,-19.332,1.426,101]])J(e,s,o,d);$([-2.14,1.162,-2.574],[-1.814,.071,-2.762],.16),$([-1.814,.071,-2.762],[-.497,.019,-2.541],.053),i(-1.936,0,-2.523,.529,.711,.458,t.wood),P(-1.933,.851,-2.177,.263,.17,20,.174),P(-1.93,.426,-2.266,.385,.152,5),i(-1.936,.705,-2.52,.62,.055,.621,t.green);for(let e=0;e<6;e++)q(-1.87,.765+.0023*e,-2.387,.223,.171,t.folder,.86,b(.4,-.23));P(-1.945,1.486,-2.258,.431,.204,9),y([-1.94,.73,-2.348],[-1.94,1.499,-2.348],.012,t.steel),i(-1.945,1.387,-2.288,.434,.207,.04,t.steel);for(let e of[-8.721,-14.743,-21.184])O(1.948,.368,e,[[0,.112],[.641,.112],[.731,.036],[.83,.026]],t.blood,15),i(1.947,.786,e+.097,.153,.216,.038,t.folder),i(1.944,1.153,e,.212,.048,.077,t.steel),$([2.037,1.148,e],[1.84,.846,e+.043],.228,7,t.black,.014)}function Fe(){q(0,0,-5.7,g*2+.1,17.4,t.wood,.82),q(0,T,-5.7,g*2+.1,17.4,t.wall,.62),w(_,g*2,T);let l=-5.248;I(-2.135,3,l),I(2.135,3,-.93),X(-2.06,2.26,2.135,2.963,0,0,.839),I(2.135,-3.19,l),W(-1.912,-4.664,14),ae(2.135,-4.099,xe/2,30,!0),fe(2.088,.017,1.181,xe/2),i(0,2.54,l,8.52,T-2.51,.134,t.wall);for(let o of[-1,1])i(o*2.602,0,l,3.291,2.673,.168,t.wall),i(o*2.602,0,l,3.274,1.176,.181,t.wood,.68),i(o*2.602,1.183,l,3.291,.109,.212,t.wood,.64),B(o*(.894-.465*te(1.5)),l-.473,.945,2.472,o*1.521,o===1?2:3);j(0,l+.012,1.93,2.482,.19,t.wood),P(0,2.847,l+.126,.887,.402,10),P(-1.573,1.728,l+.156,.684,.351,11),P(1.573,1.691,l+.127,.648,.335,14),I(-g,l,_),I(g,l,-5.674);for(let o=0;o<3;o++){let d=-6.799-o*2.941;X(d,2.254,g,3.037,0,0,.752),I(g,d-1.127,o===2?_:d-1.814)}for(let o=0;o<7;o++)i(0,T-.132,-1.47-o*2.064,8.417,.134,.126,t.wood,.51);for(let o=0;o<3;o++){pe(-.15,-.73-1.821*o,T-.346,.015,o===1?.4:0);for(let d=0;d<2;d++)pe(-1.657+d*3.306,-6.563-o*2.888,T-.259+o*.081,0,o===2&&d===0?.73:0)}for(let o=0;o<2;o++){let d=o?1.048:-.974;i(d,1.001,_+.124,2.04,1.311,.092,t.green,.46),P(d,1.676,_+.187,1.977,1.181,12+o)}i(0,1.001,_+.167,4.212,.076,.31,t.wood),i(-.924,1.105,_+.198,.22,.077,.152,t.black),i(.014,1.001,_+.151,.041,1.336,.08,t.wood);for(let o of[-2.034,2.071])i(o,.974,_+.151,.063,1.348,.08,t.wood);i(0,2.293,_+.144,4.17,.085,.083,t.wood),P(-1.6,2.849,_+.174,.439,.439,16),i(.061,2.637,_+.275,.071,.665,.044,t.wood,.58),i(.061,2.966,_+.281,.42,.073,.052,t.wood,.58),fe(-3.13,_+.089,1.247),fe(3.21,_+.092,1.254);for(let o=0;o<4;o++){let d=-7.342-1.283*o;for(let r of[-3,-1,1,3]){if(r===1&&o===0)continue;let n=r*.813+.162;if(r===-1&&o===2){U(n-.302,d+.618,.739);continue}le(n,d,r===3&&o===3?.22:b(-.05,.05),ne([0,1,0,2])),!(r===1&&o===2)&&U(n+b(.13,-.089),d+.463,b(-.25,.25))}}i(-.86,.008,-12.693,2.304,.79,.836,t.wood,.75),i(-.86,.806,-12.693,2.404,.091,.961,t.wood,.85),re(-1.413,.913,-12.701,.199);for(let o=0;o<4;o++)i(-.341,.917+o*.055,-12.384,.291,.051,.23,o%2?t.box:t.leather,.77,t.folder,b(.262,-.233));let c=-1.05,f=-12.59;y([c,.88,f],[c,1.123,f],.042,t.black),y([c,1.123,f],[c+.117,1.427,f+.115],.017,t.steel),O(c+.117,1.312,f+.111,[[0,.127],[.183,.041],[.201,.029]],t.green,16),O(c+.117,1.282,f+.111,[[0,.012],[.057,.06]],t.lumen,8);for(let o=0;o<5;o++)ge(-3.658,-8.544-o*.634,1.29),re(-3.582,1.31,-8.566-o*.634,.23);U(.831,-3.282,-.65),U(1.443,-2.962,1.232),U(-1.857,-12.029,-.59);for(let o=0;o<3;o++)re(-1.295,o*.374,-3.853,.167*o);for(let[o,d,r,n]of[[-.67,-3.904,1.371,44],[.71,-1.21,.922,27],[-.97,-7.42,.97,44],[-1.28,-2.14,.795,36],[.57,-11.888,.891,75],[1.68,-7.349,.837,65]])J(o,d,r,n);let e=1.469,s=-10.538;for(let o of[-1,1])for(let d of[-1,1]){let r=e+o*.23,n=s+d*.261;y([r,.062,n],[r,1.096,n],.022,t.steel),y([r-.02,.063,n],[r+.024,.063,n],.065,t.black)}for(let o of[.164,.764,1.014])i(e,o,s,.51,.07,.574,t.green,.61);i(e,1.098,s,.431,.155,.352,t.steel,.53);for(let o=0;o<11;o++)i(e-.132+o*.028,1.117,s+.18,.013,.105,.009,t.black,.42);y([e,1.182,s-.162],[e,1.182,s-.234],.081,t.chrome,15),$([e-.217,1.206,s],[e-.358,.044,s+.37],.214,15,t.cord)}return m?Fe():ke(),x.result()}var Pe=`#version 300 es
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
`,yt=Pe+`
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
}`,ze=`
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
`,wt=Pe+ze+`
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
`,Qe=Pe+`
out vec2 st;
void main(){
 vec2 uv=vec2((gl_VertexID<<1)&2,gl_VertexID&2);
 st=uv;gl_Position=vec4(uv*2.-1.,0.,1.);
}`,kt=Pe+`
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
}`,Et=Pe+ze+`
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
`,Tt=Pe+ze+`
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
}`,At=Pe+`
in vec2 glow;
out vec4 hdr;
void main(){
    float u=length(gl_PointCoord-.5)*2.;
    float s=(1.-smoothstep(.56,1.,u))*mix(1.-u*.73,1.,glow.y);
    hdr=vec4(vec3(.813,.91,.934)*glow.x*s,0.);
}`;var{cos:He,sin:he,tan:Zt,round:Ge,min:Rt,max:Dt,exp:Nt,PI:Pt,atan2:m1}=Math,Jt=(m,x,i)=>m+(x-m)*i,e1=(m,x=0,i=1)=>Dt(x,Rt(m,i)),Lt=(m,x,i)=>{let D=e1((m-x)/(i-x));return D*D*(3-2*D)};function t1(m,x,i,D){let{position:a,zoom:O,yaw:q,pitch:b,fix:ne,heat:oe=0}=D,F=a*Pt*(i?21:34),de=he(a*Pt),t=i?.85-10.601*a:1.101-19.001*a,z=(i?.42*he(a*6.459+.27)-.43:.417*he(a*7.017+.46)-.012)+.034*he(F)*de,Q=(i?1.347:1.435)+.127*he(7*a+.2)-.024*he(F*2)*de-.17*Lt(a,.852,1),P=Jt(i?-.071:-.207,i?.021:.116,Lt(a,.018,.381))+.073*he(11*a+1.084)+q,E=i?1.089:1.122,g=1/Zt(E*.5)*O*Rt(1.37,Dt(.662,m/x/1.53)),T=-.052+.051*he(14*a+.291)+b,_=.009*He(F-.102)+.0151*he(F*.311)+.022*he(a*7.8-.22)-.023*ne,G=He(P),h=he(P),w=He(T),y=he(T),$=He(_),j=he(_),B=[G,0,h],Z=[-h*y,w,G*y],M=[h*w,y,-G*w],pe=B.map((X,J)=>X*$+j*Z[J]),be=Z.map((X,J)=>X*$-j*B[J]);return{frame:[...pe,...be,...M],focus:[g*x/m,g],position:[z,Q,t]}}var _t=["plaster","oxide","slabs","enamel","boards","signs","noiseTex","shutters","echo","pic","zBuffer","haloTex"];function It(m,x,i,D){let a=m.getContext("webgl2",{alpha:!1,antialias:!1,premultipliedAlpha:!1,depth:!1});if(!a)return;let O=a.FRAMEBUFFER,q=a.TEXTURE_2D,b=a.COLOR_BUFFER_BIT,ne=a.DEPTH_BUFFER_BIT,oe=[],F=[],de=[];function t(A,N){let L=a.createProgram();for(let[W,le]of[[a.VERTEX_SHADER,A],[a.FRAGMENT_SHADER,N]]){let U=a.createShader(W);if(a.shaderSource(U,le),a.compileShader(U),!a.getShaderParameter(U,a.COMPILE_STATUS))throw Error(a.getShaderInfoLog(U));a.attachShader(L,U),a.deleteShader(U)}if(a.linkProgram(L),!a.getProgramParameter(L,a.LINK_STATUS))throw Error(a.getProgramInfoLog(L));let S={};a.useProgram(L);for(let W=0;W<a.getProgramParameter(L,a.ACTIVE_UNIFORMS);W++){let le=a.getActiveUniform(L,W).name;S[le]=a.getUniformLocation(L,le),_t.includes(le)&&a.uniform1i(S[le],_t.indexOf(le))}return de.push(L),{prog:L,u:S}}let z=t(yt,wt),Q=t(Qe,kt),P=t(Qe,Et),E=t(Tt,At),g=(A,N)=>{a.activeTexture(a.TEXTURE0+A),a.bindTexture(q,N)};i.concat(null).forEach((A,N)=>{let L=a.createTexture();if(oe.push(L),g(N,L),A)a.texImage2D(q,0,a.RGBA,a.RGBA,a.UNSIGNED_BYTE,A);else{let S=Uint8Array.from({length:524288},()=>Math.random()*256);a.texImage2D(q,0,a.RG8,512,512,0,a.RG,a.UNSIGNED_BYTE,S)}a.generateMipmap(q),a.texParameteri(q,a.TEXTURE_MIN_FILTER,a.LINEAR_MIPMAP_LINEAR),a.texParameteri(q,a.TEXTURE_MAG_FILTER,a.LINEAR);for(let S of[a.TEXTURE_WRAP_S,a.TEXTURE_WRAP_T])a.texParameteri(q,S,a.REPEAT)});let T=a.createBuffer(),_=xt(x),G=a.createVertexArray(),h=_.length/10;a.bindVertexArray(G),a.bindBuffer(a.ARRAY_BUFFER,T),a.bufferData(a.ARRAY_BUFFER,_,a.STATIC_DRAW),[[3,0],[3,12],[2,24],[2,32]].forEach(([A,N],L)=>{a.enableVertexAttribArray(L),a.vertexAttribPointer(L,A,a.FLOAT,!1,40,N)}),a.bindVertexArray(null);function w(A,N,L=0){let S=a.createFramebuffer();a.bindFramebuffer(O,S);function W(I){let re=a.createTexture();g(13,re);let ge=I?a.NEAREST:a.LINEAR;a.texImage2D(q,0,I?a.DEPTH_COMPONENT24:a.RGBA8,A,N,0,I?a.DEPTH_COMPONENT:a.RGBA,I?a.UNSIGNED_INT:a.UNSIGNED_BYTE,null);for(let ke of[a.TEXTURE_MIN_FILTER,a.TEXTURE_MAG_FILTER])a.texParameteri(q,ke,ge);for(let ke of[a.TEXTURE_WRAP_S,a.TEXTURE_WRAP_T])a.texParameteri(q,ke,a.CLAMP_TO_EDGE);return a.framebufferTexture2D(O,I?a.DEPTH_ATTACHMENT:a.COLOR_ATTACHMENT0,q,re,0),re}let le=L!==1?W(!1):null,U=L?W(!0):null;if(L===1&&(a.drawBuffers([a.NONE]),a.readBuffer(a.NONE)),a.checkFramebufferStatus(O)!==a.FRAMEBUFFER_COMPLETE)throw Error("Кадр видоискателя");a.bindFramebuffer(O,null),g(13,null);let ae={f:S,col:le,dep:U,w:A,h:N};return F.push(ae),ae}let y=({f:A,w:N,h:L})=>{a.bindFramebuffer(O,A),a.viewport(0,0,N,L)},$=A=>{for(let N of["col","dep"])A[N]&&a.deleteTexture(A[N]);a.deleteFramebuffer(A.f)},j=w(3072,1024,1),B,Z,M;function pe(A,N){F.splice(1).forEach($),B=w(A,N,2),Z=w(Ge(A*.511),Ge(N*.511),2),M=[0,1].map(L=>w(Ge(A*.248),Ge(N*.248)))}function be(A,N,L){let{u:S,prog:W}=A;a.useProgram(W),a.uniform2f(S.res??null,m.width,m.height),a.uniform1i(S.school??null,Number(x));let le={t:L.position,time:L.noise,night:L.night,eye:L.stop||0,act:N,blink:1-.63*Nt(-(((L.position-.369)*76)**2))-.43*Nt(-(((L.position-.638)*123)**2)),error:L.scan||0,shadeRing:L.fade||0};for(let[U,ae]of Object.entries(le))S[U]&&(U==="act"?a.uniform1i(S[U],ae):a.uniform1f(S[U],ae));if(S.frame){let{position:U,frame:ae,focus:I}=t1(m.width,m.height,x,L);a.uniform3fv(S.position,U),a.uniform2fv(S.focus,I),a.uniformMatrix3fv(S.frame,!1,ae)}}a.bindVertexArray(G),a.enable(a.DEPTH_TEST),y(j),a.useProgram(z.prog),a.uniform1i(z.u.act,1),a.clear(ne),a.drawArrays(a.TRIANGLES,0,h),a.bindVertexArray(null);let X,J;function fe(A){let{width:N,height:L}=m;(X!==N||J!==L)&&(pe(N,L),X=N,J=L),a.enable(a.DEPTH_TEST),a.bindVertexArray(G),g(7,j.dep),g(8,null),g(9,null),g(10,null),g(11,null),y(Z),be(z,2,A),a.clear(b|ne),a.drawArrays(a.TRIANGLES,0,h),y(B),be(z,0,A),g(8,Z.col),a.clear(b|ne),a.drawArrays(a.TRIANGLES,0,h),a.bindVertexArray(null),a.enable(a.BLEND),a.blendFunc(a.ONE,a.ONE),a.depthMask(!1),be(E,0,A),a.drawArrays(a.POINTS,0,1494),a.disable(a.BLEND),a.depthMask(!0),a.disable(a.DEPTH_TEST);let S=0;for(let W of M)y(W),be(Q,3+S,A),g(9,S?M[0].col:B.col),a.uniform2f(Q.u.axis,S?0:1/W.w,S?1/W.h:0),a.drawArrays(a.TRIANGLES,0,3),S++;a.bindFramebuffer(O,null),a.viewport(0,0,N,L),be(P,5,A),g(9,B.col),g(10,B.dep),g(11,M[1].col),a.drawArrays(a.TRIANGLES,0,3)}return m.addEventListener("webglcontextlost",D),{draw:fe,dispose(){m.removeEventListener("webglcontextlost",D),F.forEach($),oe.forEach(A=>a.deleteTexture(A)),de.forEach(A=>a.deleteProgram(A)),a.deleteVertexArray(G),a.deleteBuffer(T),a.getExtension("WEBGL_lose_context")?.loseContext()}}}var{PI:Ze,min:y1,max:w1,hypot:o1,atan2:Mt,abs:a1,sqrt:Oe}=Math,St=`<div class="dv-shell">
    <i class="backplate"></i><i class="reel-gear main"></i><i class="reel-gear end"></i>
    <img alt="" draggable="false" src="./art/outlast/dv60.webp">
    <i class="smoked"></i></div>`,qt='<img draggable="false" alt="" src="./art/outlast/admission.webp">';function Ct(m,x){return`<button type="button" class="view-tape" aria-label="${x}" title="${x} (E)" disabled>
    <i class="clue-preview">${m?St:qt}</i><span>${m?"Кассета":"Пропуск"}</span></button>
   <div class="tape-deck" hidden>
      <button type="button" class="to-film">${Ne("left")} К записи</button>
      <figure class="in-glove">
        ${m?`<div class="loaded-dv">${St}
          <div class="pan-reel" role="slider" aria-label="Перемотка ленты" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" tabindex="0"></div>
        </div>`:`<button class="pass-stub" type="button" aria-label="Перевернуть пропуск">
           <span class="dv-fibers one">${qt}<i></i></span>
           <span class="dv-fibers other"><img alt="Под конец включи ночной режим. Смотри на двери." draggable="false" src="./art/outlast/unseen.webp">
            <span class="proof-live"><canvas width="572" height="366"></canvas><em></em></span><i></i></span></button>`}
        <figcaption>${m?'<div class="remind-dv"><time></time><span>Крути катушки для перемотки</span></div>':`<button type="button" class="flip-pass">${Ne("flip")} Перевернуть</button>`}
         <button type="button" class="look-inside">${m?"Класс":"Выход"} в ночном режиме ${Ne("next")}</button>
        </figcaption>
      </figure>
   </div>`}function Ft(m,x,i,D,a,O,q){let b=V(".tape-deck",m),ne=V(".view-tape",m),oe=V(".loaded-dv,.pass-stub",b),F=V(".pan-reel",b),de=V("time",b),t=Ae(".dv-shell",m),z=x?F:oe,Q=!1,P=null;function E(){let h=i();if(!x)return;let w=ve(h),y=Oe(1-w*.701),$=Oe(.299+w*.701);for(let j of t)j.closest(".tape-deck")&&b.hidden||(j.style.setProperty("--pin1",7.319*(1-y)+"turn"),j.style.setProperty("--pin2",7.319*($-.547)+"turn"),j.style.setProperty("--mass1",y),j.style.setProperty("--mass2",$));b.hidden||(de.textContent=q(h),F.setAttribute("aria-valuenow",Math.round(h*100)),F.setAttribute("aria-valuetext",q(h)))}function g(h){if(b.hidden||Q)return;Q=!0;let w=Se(oe,[{opacity:1,transform:"none"},{opacity:0,transform:T()}],292,{easing:"cubic-bezier(.4,.02,.69,.67)"});Se(b,[{opacity:1},{opacity:0}],248),K(x?"latch":"page",.019,{level:.8,pan:-.63});function y(){b.hidden=!0,Q=!1;for(let $ of Ae(".dv-glass,.dv-console",m))$.inert=!1;m.isConnected&&(ne.focus({preventScroll:!0}),a(h))}w?w.finished.then(y,y):y()}function T(){let h=V(".clue-preview",m).getBoundingClientRect(),w=oe.getBoundingClientRect();return`translate(${h.left+h.width*.5-(w.left+w.width*.5)}px,${h.top+h.height*.5-(w.top+w.height*.5)}px) rotate(${x?-8:7}deg) scale(${h.width/w.width})`}function _(h){if(!(!b.hidden||Q)){b.hidden=!1;for(let w of Ae(".dv-glass,.dv-console",m))w.inert=!0;x?E():(oe.classList.remove("other-side"),O(V(".proof-live canvas",b)),V(".proof-live em",b).textContent=q(i())),K(x?"open":"fold",0,{level:.74,pan:-.5}),Se(b,[{opacity:.12},{opacity:1}],295),Se(oe,[{transform:T()},{transform:"none"}],456),h?z.focus({preventScroll:!0}):(b.tabIndex=-1,b.focus({preventScroll:!0}))}}if(V(".to-film",b).onclick=()=>g(!1),V(".look-inside",b).onclick=()=>g(!0),b.onclick=h=>{(h.target===b||h.target.matches(".in-glove"))&&g(!1)},x){let h=()=>{F.classList.remove("engaged"),P=null};F.onpointerdown=w=>{let y=F.getBoundingClientRect(),j=w.clientX-y.left<y.width/2,B=(j?.25333:.735)*y.width+y.left,Z=y.height*.45556+y.top,M=Mt(w.clientY-Z,w.clientX-B);P={id:w.pointerId,u:B,v:Z,pt:M,x:w.clientX,side:j,start:i(),a:i(),flat:o1(w.clientX-B,w.clientY-Z)<y.width*.052},F.classList.add("engaged"),F.setPointerCapture(w.pointerId)},F.onpointermove=w=>{if(!P||P.id!==w.pointerId)return;let{u:y,v:$,pt:j}=P,B=Mt(w.clientY-$,w.clientX-y),Z=B-j;a1(Z)>Ze&&(Z-=Math.sign(Z)*Ze*2);let M=P.side?Oe(1-.701*P.a):Oe(.299+.701*P.a),pe=Z/(Ze*2)*2*M/(.701*7.319);P.a=ve(P.flat?P.start+(w.clientX-P.x)/(F.clientWidth*.9):P.a+pe),P.pt=B,D(P.a)},F.onlostpointercapture=F.onpointercancel=F.onpointerup=h,F.onwheel=w=>{w.preventDefault(),D(i()+ve(w.deltaY*3e-4,-.08,.08))}}else{let h=()=>{let w=oe.classList.toggle("other-side");oe.setAttribute("aria-pressed",w),K("fiber"),K("page",.09,{rate:1.322,level:.506})};oe.onclick=h,V(".flip-pass",b).onclick=h}function G(h){return b.hidden?!1:(h.code==="Escape"||h.code==="KeyE"?(h.preventDefault(),g(!1)):(h.code==="ArrowRight"||h.code==="ArrowLeft"||h.code==="Home"||h.code==="End")&&(h.preventDefault(),x?D(h.code==="Home"?0:h.code==="End"?1:i()+(h.code==="ArrowLeft"?-.02:.02)):h.repeat||oe.click()),!0)}return{control:ne,keys:G,mark:E,close:g,expose:_,get visible(){return!b.hidden}}}function $t(m){return vt((x,i)=>{let D=[],a=[],O=x.sampleRate,q=358602,b=()=>(q=1664525*q+1013904223>>>0)/2147483648-1,ne=O*2.35|0,oe=x.createBuffer(2,ne,O);for(let g=0;g<2;g++){let T=oe.getChannelData(g);for(let _=0;_<ne;_++)T[_]=b()}let F=g=>(D.push(g),g),de=F(x.createBufferSource());de.buffer=oe,de.loop=!0;let t=F(x.createGain());t.gain.value=0,t.connect(i);let z=(g,T,_,G=0)=>{let h=F(x.createBiquadFilter());h.type="bandpass",h.frequency.value=g,h.Q.value=T;let w=F(x.createGain()),y=x.createStereoPanner?F(x.createStereoPanner()):null;y?(y.pan.value=G,w.connect(y),y.connect(t)):w.connect(t),w.gain.value=_,de.connect(h),h.connect(w),a.push({b:h,g:w,v:y})};z(m?114:79,4.76,.286),z(227,.86,.053,-.32),z(6410,.64,.0016,.12),z(m?254:426,34,.052,.25),z(1597,7,.003,0);let Q=0,P=!1;de.start();let E=(g,T,_=.061)=>{g&&g.setTargetAtTime(T,x.currentTime,_)};return{set(g,T,_,G,h,w,y=!0){let $=x.currentTime;if(!y||P){t.gain.cancelScheduledValues($),t.gain.setTargetAtTime(0,$,.018),Q=0;return}if($-Q<.043)return;let j=Math.sin(g*15+.752)-G,B=1-Math.exp(-((g*(m?10:17))**2));E(t.gain,(h?.733:.193)+.141*w,.085),E(a[0].g.gain,.2+.118*B),E(a[1].v?.pan,ve(-G*1.14-.35,-1,1)),E(a[1].g.gain,.041+.034*_),E(a[2].g.gain,.0016+.0024*T+.02*w),E(a[3].b.frequency,(m?254:426)-36*_),E(a[3].v?.pan,ve(j,-1,1)),E(a[3].g.gain,.041+.065*T*_),E(a[4].b.frequency,1823+407*w+74*Math.sin($*5.2)),E(a[4].g.gain,.005+.022*w),Q=$},end(){P=!0,this.set();try{de.stop(x.currentTime+.19)}catch{}setTimeout(()=>{for(let g of D)g.disconnect()},300)}}})}function Bt(m,x,i,D){if(!(x<=m||x-m>.01))for(let[a,O,q,b,ne]of[[.052,"drag",.672,.2,-.26],[.114,"metal",.661,.131,.72],[.266,"breath",.77,.25,0],[.369,"lamp",.968,.374,.41],[.38,"snap",.644,.164,.25],[.526,i?"wood":"echo",.831,.376,.76],[.638,"lamp",.751,.362,-.41],[.684,"wood",.733,.291,-.91],[.715,"echo",.752,.268,-.82],[.841,"breath",.634,.381,0],[.909,i?"drop":"latch",.751,.371,.21]])m<a&&x>=a&&(K(O,0,{pan:ne,rate:q,level:b}),D&&K("echo",.14,{pan:-ne,rate:q*.77,level:.154}))}var{round:Le,abs:Re,hypot:jt,sin:q1,min:Xe,max:Ee,exp:qe,PI:C1,floor:Ut}=Math,Vt='<path d="M5 3l15 9L5 21Z"/>',Ht='<path d="M6 4h4v16H6zM14 4h4v16h-4z"/>',Ce=m=>`<svg viewBox="0 0 24 24" fill="currentColor" width="22" height="22" aria-hidden="true">${m}</svg>`,l1='<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="M2 12Q12 -2 22 12Q12 26 2 12Z"/><circle cx="12" cy="12" r="3.3" /><path d="M11 1h2M11 23h2"/></svg>',r1=(m,x)=>{let i=Le(m*x*25),D=i%25,a=Ut(i/25)%60,O=Ut(i/1500);return[je(O),je(a),je(D)].join(":")},De=(m,x,i,D="")=>`<button type="button" class="dv-key ${m}" disabled title="${x}" aria-label="${x}">${i}${D?`<span>${D}</span>`:""}</button>`;function n1(m,x){let D=ft(m)?.date||m.year;return`<section class="dv-room" tabindex="-1" autofocus>
     <div class="dv-glass">
       <canvas class="dv-video" aria-label="${x?"Класс 204":"Отделение C"}. Потяни в сторону для поворота камеры. Колесо мыши меняет приближение."></canvas>
       <section class="dv-osd" aria-hidden="true">
         <div class="dv-cue"><i>${Ce(Vt)}${Ce(Ht)}</i><time>00:00:00</time><kbd>ИК</kbd></div>
         <div class="dv-optical"><span>W</span><i></i><span>T</span><b>1.0x</b></div>
         <div class="dv-select"><b>+</b></div>
         <div class="dv-corner">
          <div class="dv-type"><i>DV</i><span>SP</span><sub>${it(D)}</sub></div>
          <div class="dv-audio"><span>CH1</span><i><b></b></i></div></div>
         <small class="dv-empty"><img class="dv-cassette" src="./art/pockets/${m.k}.webp" alt="Загрузка кассеты" draggable="false"></small>
       </section>
       <div class="dv-utility"><button class="dv-erase" aria-label="Скрыть индикаторы" title="Скрыть индикаторы (D)">
        <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M3 9V5h5m8 0h5v4m0 6v4h-5m-8 0H3v-4"/><path d="M9 12h6m-3-3v6" /></svg>
       </button><button type="button" aria-label="Закрыть" data-close>${Ne("close")}</button></div>
     </div>
     <section class="dv-console">
       <i class="dv-bolt"></i>
       ${Ct(x,m.inlay)}
       <div class="dv-playback">
        ${De("dv-rewind","К началу (Home)",Ce('<path d="M4 5h2v14H4zM14 5v14l-8-7zM22 5v14l-8-7z"/>'))}
        ${De("dv-motor","Воспроизвести (Пробел)",Ce(Vt)+Ce(Ht))}
       </div>
       <label class="dv-slider"><i></i>
         <input type="range" min="0" max="1000" value="0" step="1" aria-label="Перемотка записи" disabled>
       </label>
       <section class="dv-rocker" aria-label="Трансфокатор">
         ${De("dv-wide","Отдалить (-)","W")}<i></i>${De("dv-tight","Приблизить (+)","T")}
       </section>
       ${De("dv-boost","Ночной режим (N)",l1,"Ночной режим")}
       ${De("dv-keep","Сделать снимок (P)",Ne("pic"))}
       <i class="dv-bolt"></i>
     </section>
   </section>`}function F1(m){let x=m.k==="outlast2",i=dt("screen mini-dv",n1(m,x),"Камера. "+m.title),D=V(".dv-room",i),a=V(".dv-glass",i),O=V(".dv-boost",i),q=V(".dv-motor",i),b=V(".dv-slider input",i),ne=V(".dv-cue time",i),oe=V(".dv-audio b",i),F=V(".dv-keep",i),de=V(".dv-optical b",i),t=V(".dv-erase",i),z=V(".dv-console",i),Q=V(".dv-rocker",i),P=V(".dv-empty",i),E=V(".dv-video",i),g=null,T=null,_=0,G=!1,h=!1,w=!1,y=0,$=!1,j,B,Z=x?16:21,M=0,pe=0,be=0,X=0,J=!1,fe=0,A=0,N=me(),L=0,S=0,W=0,le=0,U=0,ae=0,I=1,re=1,ge=0,ke=0,Fe=0,l=0,c=!1,f=1,e=0,s=0,o=u=>r1(u,Z),d=ut(),r=Ft(z,x,()=>M,u=>{Re(u-M)>.001&&K("film",0,{level:.43,rate:u>M?1.31:.87}),H(u),$e()},u=>{u&&(J=!1,X=0,H(h?1:.956),N=!1,U=x?-.014:-.149,ae=x?.13:.113,I=h?j/B<.82?1:1.123:x?j/B<.82?1:1.38:1.591,se(),ee()),V(".dv-console",D).removeAttribute("aria-busy"),v(!0)},Je,o);D.append(V(".tape-deck",z));let n=new Map,p=()=>{!_&&!G&&g&&!w&&!document.hidden&&(_=requestAnimationFrame(Ot))};function v(u=!1){u&&(y=0),$=!0,p()}function k(){j=a.clientWidth,B=a.clientHeight;let u=Xe(1.69,devicePixelRatio*1.12,2160/Ee(j,B),Math.sqrt(235e4/(j*B)))*f;!j||!B||(E.width!==Le(j*u)||E.height!==Le(B*u))&&(E.width=Le(j*u),E.height=Le(B*u),v())}let C=new ResizeObserver(k);C.observe(a);function H(u){let R=M;M=ve(u),fe=me()?Ee(fe,ve(Re(M-R)*26+.419)):0,$=!0,ye(),p()}function ye(){ne.textContent=o(M),b.value=Le(M*1e3),b.setAttribute("aria-valuetext",o(M)),b.parentNode.style.setProperty("--video",M*100+"%"),r.mark()}function se(){D.classList.toggle("dv-running",N),q.title=(N?"Пауза":M>=1?"Смотреть с начала":"Воспроизвести")+" (Пробел)",q.setAttribute("aria-label",q.title),O.setAttribute("aria-pressed",String(J)),D.classList.toggle("dv-ir",J),ye()}function ee(){J=!J,me()?(A=.94,fe=Ee(fe,.449)):X=Number(J),K("latch",0,{rate:J?1.177:.802}),K("beep",.035,{rate:J?1.08:.751,level:.614}),se(),v(!0)}function ie(){g&&(M>=1&&(M=0,N=!1,I=1,U=ae=0,fe=.6),N=!N,se(),v(!0),K(N?"snap":"latch",0,{level:.851,rate:1.18}))}function Te(){g&&(H(0),I=1,U=ae=0,se(),v(!0),K("printer",0,{level:.414,rate:1.53}))}function _e(u,R){U=ve(u,-.86,.86),ae=ve(R,-.517,.5),me()||(W=U,le=ae),v()}function we(u){let R=I;I=ve(u,1,3.8),I!==R&&(me()||(re=I),(!ge||pe-Fe>.122)&&(K("notch",0,{level:.234,rate:I>R?1.22:.86}),Fe=pe)),v()}function Gt(){let u=(re-1)/2.8;D.style.setProperty("--optical",u),de.textContent=re.toFixed(1)+"x"}function $e(){g&&(g.draw({position:M,night:X,fix:J?X:-X,zoom:re,yaw:W,pitch:le,noise:pe,scan:fe,stop:A*.616,fade:A*.34}),$=!1)}function Je(u){let R=u.getContext("2d",{alpha:!1});$e();let ce=Ee(u.width/E.width,u.height/E.height);R.drawImage(E,(u.width-E.width*ce)*.5,(u.height-E.height*ce)*.5,E.width*ce,E.height*ce)}function Ot(u){if(_=0,!g||w||G||document.hidden||r.visible&&!$)return;let R=y?u-y:0,ce=n.size||ge||fe>.04||A>.01||Re(re-I)>.002||Re(U-W)+Re(ae-le)>.001;if(R&&R<(ce?10.3:31.2)&&!$){p();return}let ue=Xe(.068,R/1e3);y=u,pe+=ue;let Be=M;N&&!r.visible&&!S&&u>=be&&(M=Xe(1,M+ue/Z),Bt(Be,M,x,J),ye(),M===1&&(N=!1,se(),K("latch",0,{level:.643}))),ge&&we(I*qe(ge*ue*1.28));let Ke=me()?1-qe(-ue*15.422):1;W+=(U-W)*Ke,le+=(ae-le)*Ke,re+=(I-re)*Ke;let Me=Number(J);X=me()?X+(Me-X)*(1-qe(-ue*13)):Me,Re(Me-X)<.001&&(X=Me),A=me()?Ee(0,A-ue*3.93):0,fe=me()?Ee(0,fe-ue*2.114):0,!T&&ct.data.sound&&!r.visible&&(T=$t(x));let Ye=N&&!S;T?.set(M,X,(re-1)/2.8,W,Ye,fe,!r.visible&&(me()||Ye||ce)),ke=Ee(ke*qe(-ue*9.161),ve(Xt(d.value(ue)*25.33))),oe.style.transform="scaleX("+Le(ke*15)/15+")",Gt(),$e(),!h&&R&&N&&!ce&&u>be+500&&(s=e===0?R:s*.942+R*.058,++e>40&&s>55&&f>.61&&(f*=.813,e=0,k())),!r.visible&&(me()||Ye||n.size||ce||X!==Me||ke>.018||ge)&&p()}function Xt(u){return Math.sqrt(u)*.94}function et(u){return{x:u.clientX,y:u.clientY}}function tt(){let[u,R]=n.values();l=R?Ee(11,jt(u.x-R.x,u.y-R.y)):0,L=I}function Wt(){E.onpointerdown=u=>{u.button||(E.setPointerCapture(u.pointerId),n.set(u.pointerId,et(u)),tt(),D.classList.add("dv-holding"),v(!0))},E.onpointermove=u=>{if(!n.has(u.pointerId))return;let R=et(u),ce=n.get(u.pointerId);if(n.set(u.pointerId,R),n.size===2){let[ue,Be]=n.values();we(L*jt(ue.x-Be.x,ue.y-Be.y)/l)}else{let ue=1.317/(Xe(j,B)*re);_e(U+(ce.x-R.x)*ue,ae+(R.y-ce.y)*ue)}},E.onpointercancel=E.onlostpointercapture=E.onpointerup=u=>{n.delete(u.pointerId)&&tt(),n.size||D.classList.remove("dv-holding")},E.ondblclick=()=>{I=1,_e(0,0),K("lens")},E.onwheel=u=>{u.preventDefault(),we(I*qe(-ve(u.deltaY*.0011,-.28,.28)))}}function Kt(){w=!1,v(!0)}function ot(){if(!g||w)return;let u=document.createElement("canvas");u.width=E.width,u.height=E.height,Je(u),w=!0,T?.set(0,0,0,0,0,0,!1),K("exposure",0,{level:.89});let R=o(M);mt(m,u,(x?"Sybil-204":"Ward-C")+"-"+R.replaceAll(":","-")+".jpg",(x?"Класс 204":"Отделение C")+(X>.5?", ИК":"")+". "+R,Kt)}function at(){c=!c,D.classList.toggle("dv-clean",c),t.title=c?"Показать индикаторы (D)":"Скрыть индикаторы (D)",t.setAttribute("aria-label",t.title),K("tick")}b.onpointerdown=()=>{S=1},b.onlostpointercapture=b.onpointercancel=b.onpointerup=()=>{S=0,y=0,p()},b.onchange=()=>{S=0,p()},b.oninput=u=>{H(Number(u.target.value)*.001),K("notch",0,{rate:1.04+Number(u.target.value)*13e-5,level:.413}),M===1&&(N=!1,se())};for(let u of Ae("button",Q)){let R=u.matches(".dv-wide")?-1:1;u.onpointerdown=ce=>{g&&(u.setPointerCapture(ce.pointerId),ge=R,Q.setAttribute("data-axis",R),we(I*(R<0?.91:1.097)),K("lens",0,{level:.546,rate:1.317}))},u.onclick=ce=>{ce.detail||we(I+R*.22)},u.onlostpointercapture=u.onpointercancel=u.onpointerup=()=>{ge=0,Q.removeAttribute("data-axis")}}O.onclick=ee,F.onclick=ot,V(".dv-rewind",z).onclick=Te,q.onclick=ie,r.control.onclick=u=>{g&&(T?.set(0,0,0,0,0,0,!1),r.expose(u.detail===0))},t.onclick=at,i.addEventListener("keydown",u=>{if(!g||u.altKey||u.ctrlKey||u.metaKey)return;if(r.keys(u)){u.stopPropagation();return}let R={ArrowLeft:()=>{N=!1,H(M-1/Z),se()},ArrowRight:()=>{N=!1,H(M+1/Z),se()},ArrowUp:()=>we(I+.097),ArrowDown:()=>we(I-.097),Equal:()=>we(I+.11),Minus:()=>we(I-.11),Home:Te,End:()=>{H(1),N=!1,se()},KeyP:ot,KeyN:ee,KeyE:()=>r.control.click(),KeyD:at,Space:ie,Digit0:()=>{I=1,_e(0,0)}}[u.code];u.target===b&&(u.code.startsWith("Arrow")||u.code==="Home"||u.code==="End")||u.code==="Space"&&u.target.closest("button")||R&&(u.preventDefault(),(!u.repeat||u.code.startsWith("Arrow"))&&R())});let lt=()=>{document.hidden||v(!0)};document.addEventListener("visibilitychange",lt),i.addEventListener("close",()=>{G=!0,cancelAnimationFrame(_),C.disconnect(),T?.end(),d.disconnect(),g?.dispose(),document.removeEventListener("visibilitychange",lt)},{once:!0});function We(u){if(G){u.dispose();return}g=u,Wt(),k(),$e(),se(),g.pending||rt()}async function rt(){if(!G&&!(i.landing&&me()&&(await i.landing,await new Promise(u=>setTimeout(u,245)),G||D.classList.contains("dv-ready")))){for(let u of Ae("button,input",D))u.disabled=!1;D.classList.add("dv-ready"),me()||(N=!1),K("snap",0,{level:.689}),N&&K("film",.045,{level:.566}),be=performance.now()+720,v(!0)}}function Yt(){G||(P.textContent="Не удалось открыть запись")}function Ie(){if(G||h)return;h=!0,D.classList.remove("dv-ready");let u=E;E=u.cloneNode(),u.replaceWith(E),g?.dispose(),g=null,import("./part-NWNJSVYW.js").then(R=>R.thumbnails(E,m,v)).then(We,Yt)}se();async function nt(){return Promise.all("bunker0 bunker1 bunker2 bunker3 bunker4 charts".split(" ").map(u=>pt("./art/outlast/"+u+".webp"))).then(u=>{if(G)return;let R=null;try{R=It(E,x,u,Ie)}catch(ce){console.warn(ce)}R?We(R):Ie()},Ie)}let st=bt(i,m.k,E,Ie,rt);return st?st.then(u=>{u?We(u):G||nt()}).catch(Ie):nt(),i}export{F1 as handy};
