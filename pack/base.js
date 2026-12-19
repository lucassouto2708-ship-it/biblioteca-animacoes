// Pack nativo: cada peça é P(id, nome, grupo, descrição, html, css, js). Sem bibliotecas.
window.PECAS=[];
window.P=(id,nome,grupo,desc,html,css='',js=null)=>PECAS.push({id,nome,grupo,desc,html,css,js});
window.BASE_CSS=`
*{box-sizing:border-box}
.raiz{--fundo:#f3f4f7;--papel:#fff;--tinta:#14161c;--suave:#5c6270;--linha:#d9dce4;--acento:#335eea;--sobre:#fff;--erro:#c8283c;--ok:#157f4f;color:var(--tinta);background:var(--fundo);font:400 15px/1.45 Inter,system-ui,sans-serif;position:relative;min-height:100%;display:grid;grid-template-columns:minmax(0,1fr);place-items:center;padding:24px;overflow:hidden}
.raiz.escuro{--fundo:#101216;--papel:#1a1d24;--tinta:#f1f3f8;--suave:#a4abba;--linha:#323743;--acento:#86a3ff;--sobre:#0d1120;--erro:#ff8090;--ok:#62d39d}
button,input,select,textarea{font:inherit;color:inherit}button{cursor:pointer}
button:focus-visible,a:focus-visible,[tabindex]:focus-visible{outline:2px solid var(--acento);outline-offset:3px}
h3,p{margin:0}b,strong{font-weight:700}
.halo{position:relative;background:var(--papel);border-radius:14px;box-shadow:0 1px 2px #0002}
.halo::before{content:"";position:absolute;inset:0;border-radius:inherit;padding:1.5px;background:linear-gradient(90deg,#ff8a5c,#e85d9e,#7a6bff,#35b6e6,#ff8a5c) 0/300% 100%;-webkit-mask:linear-gradient(#000 0 0) content-box exclude,linear-gradient(#000 0 0);mask:linear-gradient(#000 0 0) content-box exclude,linear-gradient(#000 0 0);opacity:.45;transition:opacity .25s;pointer-events:none;animation:halo 6s linear infinite}
.halo:hover::before{opacity:.75}.halo:focus-within::before{opacity:1}
@keyframes halo{to{background-position:300% 0}}
.palco-cheio{padding:0}.palco-cheio canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
@media(prefers-reduced-motion:reduce){*,*::before,*::after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important}}`;
// Ajudantes: só entram no código copiado quando a peça usa
window.criarH=function(){
  const calmo=matchMedia('(prefers-reduced-motion: reduce)').matches;
  // laço que só roda com o elemento visível
  const anima=(el,fn)=>{let vivo=0,antes=0,t=calmo?2:0;const q=a=>{if(!vivo)return;const dt=Math.max(0,Math.min(.05,(a-antes)/1000));antes=a;t+=dt;fn(t,dt);requestAnimationFrame(q)};
    new IntersectionObserver(e=>{const v=e[e.length-1].isIntersecting;if(v&&calmo)return requestAnimationFrame(()=>fn(t,0));if(v&&!vivo){vivo=1;antes=performance.now();requestAnimationFrame(q)}else if(!v)vivo=0}).observe(el)};
  const medir=(cv,max=1.5)=>{const k=Math.min(devicePixelRatio||1,max),w=cv.clientWidth,h=cv.clientHeight;if(cv.width!==Math.round(w*k)||cv.height!==Math.round(h*k)){cv.width=Math.round(w*k);cv.height=Math.round(h*k)}return[w,h,k]};
  const mouse=cv=>{const m={x:.5,y:.5,on:0};const p=cv.parentElement;p.addEventListener('pointermove',e=>{const b=cv.getBoundingClientRect();m.x=(e.clientX-b.left)/b.width;m.y=(e.clientY-b.top)/b.height;m.on=1});p.addEventListener('pointerleave',()=>m.on=0);return m};
  const d2=(cv,fn)=>{const g=cv.getContext('2d'),m=mouse(cv);anima(cv,(t,dt)=>{const[w,h,k]=medir(cv);g.setTransform(k,0,0,k,0,0);g.clearRect(0,0,w,h);fn(g,w,h,t,m,dt)})};
  const shader=(cv,frag)=>{const gl=cv.getContext('webgl');if(!gl)return;const m=mouse(cv),p=gl.createProgram();let mx=.5,my=.5;
    [[gl.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'],[gl.FRAGMENT_SHADER,'precision highp float;uniform vec2 r,m;uniform float t;'+frag]].forEach(([k,s])=>{const o=gl.createShader(k);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(o));gl.attachShader(p,o)});
    gl.bindAttribLocation(p,0,'a');gl.linkProgram(p);gl.useProgram(p);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
    const u=n=>gl.getUniformLocation(p,n),ur=u('r'),um=u('m'),ut=u('t');
    anima(cv,t=>{medir(cv);mx+=((m.on?m.x:.5+.25*Math.sin(t*.6))-mx)*.08;my+=((m.on?m.y:.5+.2*Math.cos(t*.5))-my)*.08;gl.viewport(0,0,cv.width,cv.height);gl.uniform2f(ur,cv.width,cv.height);gl.uniform2f(um,mx,1-my);gl.uniform1f(ut,t);gl.drawArrays(gl.TRIANGLES,0,3)})};
  return{calmo,anima,medir,d2,shader}};
