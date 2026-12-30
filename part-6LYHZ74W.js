import{b as P}from"./part-PMJKSMRT.js";import{b as A,c as D,d as E}from"./part-6APMB65C.js";import{c as b}from"./part-YCGUOFBI.js";import{R as $,S as s,U as M,e as a,g as k,r as g,t as l,v as u}from"./part-OWJHZETU.js";function C(c,e,G,f,J){let{width:o,height:i}=e,t=M("screen contact-negative",`
  <form class="contact-bench" tabindex="-1" autofocus>
    <div class="contact-paper"></div>
    <div class="contact-rail">
     <input aria-label="Подпись к снимку" placeholder="Подпись к снимку" maxlength="160" value="${k(f)}">
     <button type="button" class="to-file" title="Скачать JPG" aria-label="Скачать JPG">${l("download")}</button>
     <button type="submit" class="to-box">${l("add")} В коробку</button>
    </div>
    <button class="back-to-frame" type="button" data-close>${l("left")} Назад</button>
  </form>`,"Снимок. "+c.title),m=a("form",t),j=a(".contact-paper",t),h=a(".to-box",t),v=a(".back-to-frame",t);j.append(e),e.style.aspectRatio=o+"/"+i,e.setAttribute("aria-label",f),g(e,[{transform:"scale(1.091)",filter:"brightness(2.7)"},{transform:"none",filter:"none"}],390);let n=!1,y=null;return t.exit=()=>{n||t.close()},a(".to-file",t).onclick=async()=>{await P(e,G)?b("snap"):s("Не удалось сохранить фотографию",!0)},m.onsubmit=async w=>{if(u.guest){w.preventDefault();return}if(w.preventDefault(),n)return;h.disabled=n=v.disabled=!0;let{pics:d}=u.data,p=c.k;try{let r=Math.min(1,2910/Math.max(o,i));y??=await A(await E(e,0,0,o,i,Math.round(o*r),Math.round(i*r)));let x={id:y,caption:a("input",m).value.trim()};if((d[p]??=[]).push(x),!await $()){d[p]=d[p].filter(L=>L!==x);return}b("print"),t.redraw=!0,t.open&&t.close(),s("Снимок в коробке "+c.title)}catch(r){s(D(r),!0)}finally{h.disabled=n=v.disabled=!1}},t.addEventListener("close",()=>{e.width=e.height=0,J?.()},{once:!0}),t}export{C as a};
