async function x(o){let n=new Image;n.decoding="async",n.src=o;try{await n.decode()}catch(s){if(!n.naturalWidth)throw s}return n}function U(o,n,s=.952){return new Promise(E=>o.toBlob(h=>{if(!h){E(!1);return}let e=document.createElement("a");e.download=n,e.href=URL.createObjectURL(h),document.body.append(e),e.click(),e.remove(),setTimeout(()=>URL.revokeObjectURL(e.href),36e3),E(!0)},/\.png$/i.test(n)?"image/png":"image/jpeg",s))}var R=`#version 300 es
precision highp float;
out vec2 st;
void main(){
 vec2 v=vec2((gl_VertexID<<1)&2,gl_VertexID&2);
 st=vec2(v.x,1.-v.y);gl_Position=vec4(v*2.-1.,0.,1.);
}`,_=`#version 300 es
precision highp float;
precision highp sampler2D;
in vec2 st;
out vec4 pigment;
float sat(float x){return clamp(x,0.,1.);}
float bell(float a){return exp2(-a*a*1.4427);}
vec2 bound(vec2 p){return clamp(p,vec2(.0001),vec2(.9999));}
float iso(vec2 p){return dot(p,p);}
`;function v(o,n,s,E,h={}){let e=o.getContext("webgl2",{depth:!1,antialias:!1,stencil:!1,alpha:!1,premultipliedAlpha:!1,...h});if(!e)return null;let p=e.getParameter(e.MAX_TEXTURE_SIZE),c=e.createProgram();for(let[r,t]of[[R,e.VERTEX_SHADER],[_+n,e.FRAGMENT_SHADER]]){let a=e.createShader(t);if(e.shaderSource(a,r),e.compileShader(a),!e.getShaderParameter(a,e.COMPILE_STATUS))throw Error(e.getShaderInfoLog(a));e.attachShader(c,a),e.deleteShader(a)}if(e.linkProgram(c),!e.getProgramParameter(c,e.LINK_STATUS))throw Error(e.getProgramInfoLog(c));e.useProgram(c);let d={};for(let r=0;r<e.getProgramParameter(c,e.ACTIVE_UNIFORMS);r++){let t=e.getActiveUniform(c,r).name;d[t.replace(/\[0\]$/,"")]=e.getUniformLocation(c,t)}let T={},u=Object.keys(s);function g(r,t){let a=u.indexOf(r);if(a===-1)throw Error(r);if(e.activeTexture(e.TEXTURE0+a),e.bindTexture(e.TEXTURE_2D,T[r]??=e.createTexture()),t===null){let i=Uint8Array.from({length:524288},()=>Math.random()*256);e.texImage2D(e.TEXTURE_2D,0,e.RG8,512,512,0,e.RG,e.UNSIGNED_BYTE,i)}else{let i=t.naturalWidth||t.width,f=t.naturalHeight||t.height;if(Math.max(i,f)>p){let l=document.createElement("canvas"),m=p/Math.max(i,f);l.width=Math.round(i*m),l.height=Math.round(f*m),l.getContext("2d").drawImage(t,0,0,l.width,l.height),t=l}e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,t?e.LINEAR_MIPMAP_LINEAR:e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR);for(let i of[e.TEXTURE_WRAP_S,e.TEXTURE_WRAP_T])e.texParameteri(e.TEXTURE_2D,i,t?e.CLAMP_TO_EDGE:e.REPEAT);t&&e.generateMipmap(e.TEXTURE_2D),e.uniform1i(d[r]??null,a)}for(let r of u)g(r,s[r]);return o.addEventListener("webglcontextlost",E),{canvas:o,gl:e,at:d,upload:g,textures:T,draw(){e.viewport(0,0,o.width,o.height),e.drawArrays(e.TRIANGLES,0,3)},dispose(){o.removeEventListener("webglcontextlost",E);for(let r of Object.values(T))e.deleteTexture(r);e.deleteProgram(c),e.getExtension("WEBGL_lose_context")?.loseContext()}}}export{x as a,U as b,v as c};
