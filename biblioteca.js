// Biblioteca de BAGAC CODE. Cada entrada: nombre, claves (sin acentos) y código.
// Para ampliarla copia un bloque y cambia sus tres partes.
window.BIBLIOTECA=[
{n:'Bucle de juego con tiempo delta',k:'juego game carrera nave snake pong plataforma disparo',c:String.raw`
let last=0,running=false,raf=0;
function loop(t){const dt=Math.min((t-last)/1000,.05);last=t;update(dt);draw();if(running)raf=requestAnimationFrame(loop)}
function start(){cancelAnimationFrame(raf);running=true;last=performance.now();raf=requestAnimationFrame(loop)}
function stop(){running=false;cancelAnimationFrame(raf)}
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});`},
{n:'Lienzo nítido que se adapta',k:'juego canvas lienzo dibujo pintar',c:String.raw`
const cv=document.querySelector('canvas'),g=cv.getContext('2d');let W,H;
function resize(){const d=devicePixelRatio||1,r=cv.getBoundingClientRect();W=r.width;H=r.height;cv.width=W*d;cv.height=H*d;g.setTransform(d,0,0,d,0,0)}
addEventListener('resize',resize);resize(); // CSS: canvas{width:100%;height:100%;touch-action:none}`},
{n:'Controles táctiles y teclado',k:'juego control joystick botones mover plataforma carrera nave',c:String.raw`
const keys=new Set();
addEventListener('keydown',e=>keys.add(e.code));addEventListener('keyup',e=>keys.delete(e.code));addEventListener('blur',()=>keys.clear());
function hold(el,code){el.style.touchAction='none';el.onpointerdown=e=>{e.preventDefault();el.setPointerCapture(e.pointerId);keys.add(code)};el.onpointerup=el.onpointercancel=el.onlostpointercapture=()=>keys.delete(code)}`},
{n:'Deslizar el dedo',k:'snake serpiente 2048 deslizar puzzle laberinto',c:String.raw`
function onSwipe(el,fn){let x,y;el.style.touchAction='none';el.onpointerdown=e=>{x=e.clientX;y=e.clientY};el.onpointerup=e=>{const dx=e.clientX-x,dy=e.clientY-y;if(Math.hypot(dx,dy)<24)return;fn(Math.abs(dx)>Math.abs(dy)?(dx>0?'right':'left'):(dy>0?'down':'up'))}}`},
{n:'Colisiones y gravedad',k:'juego plataforma salto pelota pong colision choque',c:String.raw`
const hit=(a,b)=>a.x<b.x+b.w&&a.x+a.w>b.x&&a.y<b.y+b.h&&a.y+a.h>b.y;
function fall(p,dt,floor){p.vy+=1800*dt;p.y+=p.vy*dt;p.ground=p.y+p.h>=floor;if(p.ground){p.y=floor-p.h;p.vy=0}}
function jump(p){if(p.ground){p.vy=-650;p.ground=false}}`},
{n:'Sonidos sin archivos',k:'juego sonido musica efecto piano',c:String.raw`
let ac;function beep(f=440,dur=.1,type='square'){ac??=new AudioContext();ac.resume();const o=ac.createOscillator(),v=ac.createGain();o.type=type;o.frequency.value=f;v.gain.setValueAtTime(.15,ac.currentTime);v.gain.exponentialRampToValueAtTime(.001,ac.currentTime+dur);o.connect(v).connect(ac.destination);o.start();o.stop(ac.currentTime+dur)}`},
{n:'Guardar datos seguro',k:'record puntos guardar lista tareas notas inventario gastos app agenda',c:String.raw`
const store={get(k,def){try{const v=localStorage.getItem(k);return v===null?def:JSON.parse(v)}catch{return def}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch{return false}}};`},
{n:'Lista con agregar, borrar y vacío',k:'lista tareas notas inventario gastos agenda compras contactos app',c:String.raw`
let items=store.get('items',[]); // requiere "Guardar datos seguro"
function render(){list.replaceChildren(...items.map(it=>{const li=document.createElement('li'),s=document.createElement('span'),b=document.createElement('button');s.textContent=it.text;b.textContent='Borrar';b.onclick=()=>{items=items.filter(x=>x.id!==it.id);save()};li.append(s,b);return li}));empty.hidden=items.length>0}
function save(){store.set('items',items);render()}
form.onsubmit=e=>{e.preventDefault();const text=input.value.trim();if(!text)return;items.push({id:Date.now(),text});input.value='';save()};render();`},
{n:'Formulario con validación',k:'formulario registro contacto login calculadora encuesta pagina',c:String.raw`
// <label>Correo<input name="email" type="email" required><small></small></label>
form.noValidate=true;form.onsubmit=e=>{e.preventDefault();let first;for(const i of form.querySelectorAll('input,textarea,select')){i.parentElement.querySelector('small').textContent=i.validationMessage;i.setAttribute('aria-invalid',!i.validity.valid);if(!i.validity.valid)first??=i}if(first)return first.focus();done(Object.fromEntries(new FormData(form)))};`},
{n:'Base visual para móvil',k:'pagina web app sitio tienda portafolio landing diseno menu',c:String.raw`
:root{--bg:#fff;--ink:#17202a;--accent:#1d5fd1;--gap:16px}
@media(prefers-color-scheme:dark){:root{--bg:#000;--ink:#fff;--accent:#4c8dff}}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.5 system-ui}
main{max-width:960px;margin:auto;padding:var(--gap)}.grid{display:grid;gap:var(--gap);grid-template-columns:repeat(auto-fit,minmax(min(240px,100%),1fr))}
button,input,select{font:inherit;min-height:44px}img{max-width:100%}:focus-visible{outline:3px solid var(--accent);outline-offset:2px}`},
{n:'Pestañas y ventana emergente',k:'menu pestanas secciones modal ventana pagina app tienda',c:String.raw`
// <nav><button data-tab="a">..</button></nav> <section id="a">  y  <dialog id="dlg">
function tab(id){document.querySelectorAll('section').forEach(s=>s.hidden=s.id!==id);document.querySelectorAll('[data-tab]').forEach(b=>b.setAttribute('aria-current',b.dataset.tab===id))}
document.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>tab(b.dataset.tab));
const openModal=()=>dlg.showModal();dlg.onclick=e=>{if(e.target===dlg)dlg.close()};`},
{n:'Carrito de compras',k:'tienda carrito compras venta productos menu restaurante',c:String.raw`
const cart=new Map();function add(p,q=1){const n=(cart.get(p.id)?.q||0)+q;n>0?cart.set(p.id,{...p,q:n}):cart.delete(p.id);paint()}
const total=()=>[...cart.values()].reduce((s,p)=>s+Math.round(p.price*100)*p.q,0)/100;
const money=v=>v.toLocaleString('es-MX',{style:'currency',currency:'MXN'});`},
];
// Devuelve hasta 3 módulos relacionados con lo pedido
window.buscarBiblioteca=texto=>{
  const words=new Set(String(texto).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').match(/[a-z0-9]+/g));
  const found=window.BIBLIOTECA.map(m=>({m,p:m.k.split(' ').filter(k=>words.has(k)).length})).filter(x=>x.p).sort((a,b)=>b.p-a.p).slice(0,3).map(x=>x.m);
  if(!found.length)return'';
  return'\nREFERENCIAS DE LA BIBLIOTECA (adáptalas solo si sirven, no añadas funciones no pedidas):\n'+found.map(m=>'// '+m.n+m.c).join('\n');
};
