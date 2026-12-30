

// Не ждём, пока браузер впервые нарисует весь шкаф. На совсем пустом
// профиле подготовка графики иначе попадает в середину движения.
;(()=>{
 // Static guest links carry their own preview. The app keeps using its old hash routes.
 const route=location.hash||document.documentElement.dataset.ticket||''
 if(route.startsWith('#letter/')&&matchMedia('(prefers-reduced-motion: reduce)').matches)return
 if(!/^#?(home|mine|letter|box|year|$)(\/|$)/.test(route))return
 if(typeof OffscreenCanvas==='undefined'||typeof ImageBitmapRenderingContext==='undefined')return
 const shelf=new OffscreenCanvas(2,2)
 const gl=shelf.getContext('webgl2',{alpha:true,antialias:false,premultipliedAlpha:true,depth:false,preserveDrawingBuffer:false,powerPreference:'low-power'})
 if(!gl||gl.isContextLost())return
 gl.getExtension('KHR_parallel_shader_compile')
 gl.getExtension('EXT_texture_filter_anisotropic')
 document.currentScript.prepared={canvas:shelf,gl,off:true}
 if(/^#mine/.test(location.hash))return
 const screen=document.createElement('canvas')
 screen.width=screen.height=1
 const lens=screen.getContext('webgl2',{alpha:true,antialias:false,preserveDrawingBuffer:false,depth:false,stencil:false})
 if(!lens||lens.isContextLost())return
 lens.getExtension('KHR_parallel_shader_compile')
 document.currentScript.screen=screen
})()

