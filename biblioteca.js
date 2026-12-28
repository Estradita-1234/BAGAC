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
{n:'Importar Three.js (3D, planetas)',k:'3d planeta tierra espacio solar cubo mundo esfera',c:String.raw`
// <script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>  (r128: sin OrbitControls ni CapsuleGeometry)
const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(45,innerWidth/innerHeight,.1,1000);cam.position.z=4;
const rd=new THREE.WebGLRenderer({antialias:true});rd.setPixelRatio(Math.min(devicePixelRatio,2));rd.setSize(innerWidth,innerHeight);document.body.append(rd.domElement);
// Luz moderada para no quemar colores a blanco
scene.add(new THREE.AmbientLight(0xffffff,.35));const sun=new THREE.DirectionalLight(0xffffff,.9);sun.position.set(5,2,4);scene.add(sun);
// Textura dibujada: océano azul opaco, continentes verdes grandes; material.color blanco
const tc=document.createElement('canvas');tc.width=1024;tc.height=512;const x=tc.getContext('2d');x.fillStyle='#14508c';x.fillRect(0,0,1024,512); // luego pinta continentes
const tex=new THREE.CanvasTexture(tc);const earth=new THREE.Mesh(new THREE.SphereGeometry(1,64,64),new THREE.MeshPhongMaterial({map:tex,shininess:8}));scene.add(earth);
// Nubes: radio 1.01, lienzo TRANSPARENTE con manchas, {transparent:true,opacity:.6,depthWrite:false}`},
{n:'Importar Phaser (juegos grandes)',k:'phaser plataforma mario aventura rpg niveles',c:String.raw`
// <script src="https://cdnjs.cloudflare.com/ajax/libs/phaser/3.80.1/phaser.min.js"></script>
new Phaser.Game({type:Phaser.AUTO,width:360,height:640,scale:{mode:Phaser.Scale.FIT,autoCenter:Phaser.Scale.CENTER_BOTH},physics:{default:'arcade',arcade:{gravity:{y:900}}},scene:{create,update}});
// Sin imágenes externas: crea texturas con this.add.graphics().generateTexture(nombre,w,h)`},
{n:'Importar Chart.js (gráficas)',k:'grafica graficas estadisticas gastos ventas finanzas presupuesto',c:String.raw`
// <script src="https://cdnjs.cloudflare.com/ajax/libs/Chart.js/4.4.1/chart.umd.min.js"></script>
let chart;function paintChart(labels,data){chart?.destroy();chart=new Chart(canvas,{type:'bar',data:{labels,datasets:[{label:'Total',data}]},options:{responsive:true,maintainAspectRatio:false}})} // el padre del canvas necesita altura`},
{n:'Importar Matter.js (física)',k:'fisica gravedad billar bolas rebote angry pinball',c:String.raw`
// <script src="https://cdnjs.cloudflare.com/ajax/libs/matter-js/0.19.0/matter.min.js"></script>
const {Engine,Render,Runner,Bodies,Composite}=Matter,engine=Engine.create();
const render=Render.create({element:document.body,engine,options:{width:innerWidth,height:innerHeight,wireframes:false}});
Composite.add(engine.world,[Bodies.rectangle(innerWidth/2,innerHeight,innerWidth,40,{isStatic:true})]);Render.run(render);Runner.run(Runner.create(),engine);`},
{n:'Movimiento en laberinto por casillas',k:'pacman laberinto casillas bomberman sokoban',c:String.raw`
const open=(c,r)=>map[r]?.[c]!==undefined&&map[r][c]!=='#';
function move(e,dt){let left=e.speed*dt; // e.c,e.r enteros; e.t avance 0..1
 while(left>0){if(e.t===0){if(open(e.c+e.nx,e.r+e.ny)){e.dx=e.nx;e.dy=e.ny}if(!open(e.c+e.dx,e.r+e.dy))return}
  const s=Math.min(left,1-e.t);e.t+=s;left-=s;if(e.t>=1){e.c+=e.dx;e.r+=e.dy;e.t=0}}}`},
{n:"Partículas y explosiones",k:"juego explosion particulas efectos disparo",c:"\nlet fx=[];const burst=(x,y,c)=>{for(let i=0;i<24;i++){const a=Math.random()*7,v=40+Math.random()*180;fx.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,t:1,c})}};\nfunction paintFx(g,dt){fx=fx.filter(p=>(p.t-=dt*2)>0);for(const p of fx){p.x+=p.vx*dt;p.y+=p.vy*dt;g.globalAlpha=p.t;g.fillStyle=p.c;g.fillRect(p.x,p.y,4,4)}g.globalAlpha=1}"},
{n:"Cámara que sigue al jugador",k:"plataforma mario aventura mundo mapa camara",c:"\nconst clamp=(v,a,b)=>Math.max(a,Math.min(b,v));function follow(cam,p,W,H,w,h){cam.x=clamp(p.x+p.w/2-W/2,0,Math.max(0,w-W));cam.y=clamp(p.y+p.h/2-H/2,0,Math.max(0,h-H))} // g.save();g.translate(-cam.x,-cam.y);...;g.restore()"},
{n:"Suelos y paredes por casillas",k:"plataforma mario mazmorra niveles bloques",c:"\nconst solid=(x,y,T)=>map[Math.floor(y/T)]?.[Math.floor(x/T)]==='#';\nfunction moveAxis(p,axis,d,T){p[axis]+=d;const xs=[p.x,p.x+p.w/2,p.x+p.w-.01],ys=[p.y,p.y+p.h/2,p.y+p.h-.01];if(!xs.some(x=>ys.some(y=>solid(x,y,T))))return false;const size=axis==='x'?p.w:p.h;p[axis]=d>0?Math.floor((p[axis]+size)/T)*T-size:Math.ceil(p[axis]/T)*T;return true} // cuerpo y pasos menores que una casilla"},
{n:"Enemigos que persiguen",k:"enemigo enemigos zombie fantasma pacman persecucion",c:"\nfunction chase(e,p,speed,dt){const dx=p.x-e.x,dy=p.y-e.y,d=Math.hypot(dx,dy);if(d<1)return;const s=Math.min(speed*dt,d);e.x+=dx/d*s;e.y+=dy/d*s}"},
{n:"Buscar camino (BFS)",k:"laberinto camino fantasma enemigo estrategia pacman",c:"\nfunction nextStep(start,goal,open){const k=p=>p.join(),q=[start],from=new Map([[k(start),null]]);while(q.length){const c=q.shift();if(k(c)===k(goal)){let n=c;while(from.get(k(n))&&k(from.get(k(n)))!==k(start))n=from.get(k(n));return n}for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const n=[c[0]+dx,c[1]+dy];if(!from.has(k(n))&&open(...n)){from.set(k(n),c);q.push(n)}}}return start} // open debe rechazar fuera del mapa"},
{n:"Disparos y enfriamiento",k:"nave disparo disparos shooter balas",c:"\nlet shots=[],cool=0;function fire(p){if(cool>0)return;shots.push({x:p.x+p.w/2-2,y:p.y,w:4,h:10});cool=.25}function moveShots(dt){cool-=dt;shots=shots.filter(s=>(s.y-=500*dt)>-s.h)}"},
{n:"Oleadas y dificultad",k:"oleadas dificultad enemigos nave zombie supervivencia",c:"\nlet wave=1,timer=0;function spawner(dt,spawn){timer-=dt;if(timer<=0){spawn(wave);timer=Math.max(.35,1.8-wave*.12)}}"},
{n:"Estados del juego",k:"juego menu inicio pausa reiniciar niveles",c:"\nlet state='menu';function go(s){state=s;document.querySelectorAll('[data-screen]').forEach(e=>e.hidden=e.dataset.screen!==s)} // menu, play, pause, over; actualizar solo en play. CSS: [hidden]{display:none!important}"},
{n:"Joystick virtual",k:"joystick control aventura rpg nave carrera",c:"\nconst axis={x:0,y:0};function stick(el){let id=null;el.style.touchAction='none';const set=e=>{const r=el.getBoundingClientRect(),dx=(e.clientX-r.left)/r.width*2-1,dy=(e.clientY-r.top)/r.height*2-1,l=Math.max(1,Math.hypot(dx,dy));axis.x=dx/l;axis.y=dy/l};el.onpointerdown=e=>{id=e.pointerId;el.setPointerCapture(id);set(e)};el.onpointermove=e=>{if(e.pointerId===id)set(e)};el.onpointerup=el.onpointercancel=()=>{id=null;axis.x=axis.y=0}}"},
{n:"Barajar y cartas de memoria",k:"memoria cartas memorama parejas baraja solitario",c:"\nfunction shuffle(a){for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}\nlet open=[],lock=false;function flip(c){if(lock||c.up)return;c.up=true;open.push(c);if(open.length===2){lock=true;const[a,b]=open;setTimeout(()=>{if(a.value!==b.value)a.up=b.up=false;open=[];lock=false;render()},700)}render()}"},
{n:"Preguntas y respuestas",k:"quiz preguntas trivia examen estudio",c:"\nlet i=0,score=0;function show(){const q=questions[i];title.textContent=q.q;box.replaceChildren(...q.o.map((t,n)=>{const b=document.createElement('button');b.textContent=t;b.onclick=()=>{box.querySelectorAll('button').forEach(x=>x.disabled=true);if(n===q.a)score++;b.classList.add(n===q.a?'ok':'bad');setTimeout(()=>{++i<questions.length?show():finish(score)},700)};return b}))}"},
{n:"Gato con ganador",k:"gato tictactoe tres raya tablero",c:"\nconst LINES=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];const winner=b=>{for(const[x,y,z]of LINES)if(b[x]&&b[x]===b[y]&&b[x]===b[z])return b[x];return b.every(Boolean)?'empate':null};"},
{n:"Ajedrez: reglas confiables",k:"ajedrez chess",c:"\n// <script type=\"module\">\nimport {Chess} from 'https://cdn.jsdelivr.net/npm/chess.js@1.0.0/+esm';\nconst chess=new Chess();function tryMove(from,to){try{chess.move({from,to,promotion:'q'});return true}catch{return false}} // chess.board(), chess.moves({square,verbose:true}), chess.isGameOver()"},
{n:"Girar y limpiar (Tetris)",k:"tetris bloques piezas",c:"\nconst rotate=m=>m[0].map((_,i)=>m.map(r=>r[i]).reverse());\nconst fits=(b,m,x,y)=>m.every((r,j)=>r.every((v,i)=>!v||(b[y+j]&&b[y+j][x+i]===0)));\nfunction clearRows(b){const keep=b.filter(r=>r.some(v=>!v)),n=b.length-keep.length;while(keep.length<b.length)keep.unshift(Array(b[0].length).fill(0));b.splice(0,b.length,...keep);return n}"},
{n:"Temporizador preciso",k:"temporizador cronometro reloj pomodoro alarma cuenta",c:"\nlet end=0,id;function countdown(sec,paint,done){clearInterval(id);end=Date.now()+sec*1000;const tick=()=>{const s=Math.max(0,Math.ceil((end-Date.now())/1000));paint(String(s/60|0).padStart(2,'0')+':'+String(s%60).padStart(2,'0'));if(!s){clearInterval(id);done()}};id=setInterval(tick,250);tick()}"},
{n:"Calculadora sin eval",k:"calculadora calcular propinas cuentas",c:"\nfunction calc(a,op,b){a=+a;b=+b;const r={'+':a+b,'-':a-b,'*':a*b,'/':b===0?NaN:a/b}[op];return Number.isFinite(r)?+r.toPrecision(12):'Error'}"},
{n:"Fechas y calendario",k:"calendario fecha agenda citas edad eventos",c:"\nconst ymd=d=>[d.getFullYear(),d.getMonth()+1,d.getDate()].map(n=>String(n).padStart(2,'0')).join('-');const parse=s=>new Date(s+'T00:00');\nconst monthCells=(y,m)=>[...Array((new Date(y,m,1).getDay()+6)%7).fill(null),...Array.from({length:new Date(y,m+1,0).getDate()},(_,i)=>i+1)]; // semana desde lunes"},
{n:"Buscar, filtrar y ordenar",k:"buscar buscador filtro catalogo inventario directorio productos",c:"\nconst norm=s=>String(s).toLowerCase().normalize('NFD').replace(/[\\u0300-\\u036f]/g,'');const filter=(list,q,key='name')=>list.filter(x=>norm(x[key]).includes(norm(q))).sort((a,b)=>a[key].localeCompare(b[key],'es'));"},
{n:"Consultar una API",k:"api clima datos internet noticias",c:"\nasync function getJSON(url){const c=new AbortController(),t=setTimeout(()=>c.abort(),8000);try{const r=await fetch(url,{signal:c.signal});if(!r.ok)throw Error('Error '+r.status);return await r.json()}finally{clearTimeout(t)}} // muestra carga, error y botón Reintentar; nunca pongas claves secretas"},
{n:"Foto elegida y compresión",k:"foto imagen galeria camara perfil subir",c:"\n// <input type=\"file\" accept=\"image/*\">\nasync function shrink(file,max=1024){const b=await createImageBitmap(file),k=Math.min(1,max/Math.max(b.width,b.height)),c=document.createElement('canvas');c.width=b.width*k;c.height=b.height*k;c.getContext('2d').drawImage(b,0,0,c.width,c.height);return c.toDataURL('image/jpeg',.85)}"},
{n:"Dibujar con el dedo",k:"dibujar pizarra firma pintar",c:"\nlet prev=null;cv.style.touchAction='none';const pos=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)*cv.width/r.width,(e.clientY-r.top)*cv.height/r.height]};cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);prev=pos(e)};cv.onpointermove=e=>{if(!prev)return;const p=pos(e);g.lineCap='round';g.lineWidth=6;g.beginPath();g.moveTo(...prev);g.lineTo(...p);g.stroke();prev=p};cv.onpointerup=cv.onpointercancel=()=>prev=null;"},
{n:"Descargar archivo",k:"descargar exportar guardar archivo csv",c:"\nfunction download(name,text,type='text/plain'){const a=document.createElement('a'),u=URL.createObjectURL(new Blob([text],{type}));a.href=u;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(u),1000)}"},
{n:"Copiar y compartir",k:"compartir copiar enlace invitacion",c:"\nasync function share(text){try{if(navigator.share)await navigator.share({text});else{await navigator.clipboard.writeText(text);toast('Copiado')}}catch(e){if(e.name!=='AbortError')toast('No se pudo compartir')}}"},
{n:"Aviso flotante",k:"app aviso notificacion mensaje formulario tienda",c:"\nlet tt;function toast(msg){let e=document.getElementById('toast');if(!e){e=document.createElement('div');e.id='toast';e.setAttribute('role','status');e.style.cssText='position:fixed;left:50%;bottom:24px;transform:translateX(-50%);background:#222;color:#fff;padding:10px 16px;border-radius:8px;z-index:99';document.body.append(e)}e.textContent=msg;e.hidden=false;clearTimeout(tt);tt=setTimeout(()=>e.hidden=true,2200)}"},
{n:"Tema claro y oscuro",k:"tema oscuro claro configuracion ajustes",c:"\nfunction setTheme(t){document.documentElement.dataset.theme=t;try{localStorage.setItem('theme',t)}catch{}} // CSS: [data-theme=dark]{--bg:#000;--ink:#fff} [data-theme=light]{--bg:#fff;--ink:#111}"},
{n:"Arrastrar y soltar táctil",k:"arrastrar soltar kanban tablero ordenar puzzle",c:"\nfunction drag(el,onDrop){let s;el.style.touchAction='none';el.onpointerdown=e=>{s=[e.clientX,e.clientY];el.setPointerCapture(e.pointerId)};el.onpointermove=e=>{if(s)el.style.transform='translate('+(e.clientX-s[0])+'px,'+(e.clientY-s[1])+'px)'};el.onpointerup=e=>{if(!s)return;s=null;el.style.pointerEvents='none';const target=document.elementFromPoint(e.clientX,e.clientY);el.style.pointerEvents='';el.style.transform='';onDrop(target)};el.onpointercancel=()=>{s=null;el.style.transform=''}}"},
{n:"Reproductor de audio",k:"musica reproductor canciones audio playlist",c:"\nconst au=new Audio();let n=0;function play(i){n=(i+tracks.length)%tracks.length;au.src=tracks[n].url;au.play().catch(()=>{})}au.onended=()=>play(n+1); // archivos: <input type=\"file\" accept=\"audio/*\" multiple> y URL.createObjectURL"},
{n:"Voz: leer en alto",k:"voz hablar leer pronunciar idiomas",c:"\nfunction say(text){speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.lang='es-MX';speechSynthesis.speak(u)} // llamar desde un toque"},
{n:"Ubicación del usuario",k:"ubicacion gps mapa cerca distancia",c:"\nconst locate=()=>new Promise((ok,fail)=>{if(!navigator.geolocation)return fail(Error('Sin GPS'));navigator.geolocation.getCurrentPosition(p=>ok([p.coords.latitude,p.coords.longitude]),fail,{timeout:10000})}); // solo tras tocar un botón"},
{n:"Mapa con Leaflet",k:"mapa ubicacion rutas sitios leaflet",c:"\n// <link rel=\"stylesheet\" href=\"https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css\"> y <script src=\"https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js\"></script>\nconst mp=L.map('map').setView([19.43,-99.13],12);L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{attribution:'© OpenStreetMap'}).addTo(mp); // #map{height:70vh}"},
{n:"Generar código QR",k:"qr codigo enlace",c:"\n// <script src=\"https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js\"></script>\nfunction makeQR(el,text){el.replaceChildren();new QRCode(el,{text,width:240,height:240})}"},
{n:"Crear PDF",k:"pdf factura recibo cotizacion curriculum reporte",c:"\n// <script src=\"https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js\"></script>\nfunction makePDF(title,lines){const d=new jspdf.jsPDF();d.setFontSize(18);d.text(title,15,20);d.setFontSize(12);let y=32;for(const l of lines)for(const t of d.splitTextToSize(l,180)){if(y>280){d.addPage();y=20}d.text(t,15,y);y+=7}d.save('documento.pdf')}"},
{n:"Atrapar errores visibles",k:"error errores bug bugs falla corrige arregla pantalla",c:"\nconst showErr=m=>{const e=document.createElement('pre');e.style.cssText='position:fixed;left:0;right:0;bottom:0;margin:0;padding:8px;background:#900;color:#fff;white-space:pre-wrap;z-index:9999';e.textContent=m;document.body?.append(e)};addEventListener('error',e=>showErr(e.message+' (línea '+e.lineno+')'));addEventListener('unhandledrejection',e=>showErr(String(e.reason))); // va en el primer script"},
{n:"Número aleatorio",k:"dados aleatorio sorteo azar rifa",c:"\nconst rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1))"},
{n:"Ruleta",k:"ruleta sorteo girar premios",c:"\nlet angle=0;function spin(el,n,done){const i=Math.floor(Math.random()*n);angle+=1800+(360-(i+.5)*360/n-angle%360+360)%360;el.style.transition='transform 4s cubic-bezier(.1,.7,.1,1)';el.style.transform='rotate('+angle+'deg)';setTimeout(()=>done(i),4000)}"},
{n:"Sudoku válido",k:"sudoku",c:"\nconst can=(b,r,c,v)=>!b[r].includes(v)&&!b.some(x=>x[c]===v)&&![...Array(9)].some((_,i)=>b[(r/3|0)*3+(i/3|0)][(c/3|0)*3+i%3]===v)"},
{n:"Buscaminas",k:"buscaminas minas",c:"\nconst around=(r,c,R,C)=>[-1,0,1].flatMap(a=>[-1,0,1].map(b=>[r+a,c+b])).filter(([y,x])=>(y!==r||x!==c)&&y>=0&&y<R&&x>=0&&x<C) // coloca minas tras el primer toque"},
{n:"Ahorcado",k:"ahorcado palabras adivinar",c:"\nconst mask=(w,used)=>[...w].map(l=>used.has(l)?l:'_').join(' ');const won=(w,used)=>[...w].every(l=>used.has(l))"},
{n:"Fila de 2048",k:"2048",c:"\nfunction slide(row){const a=row.filter(Boolean),out=[];let gain=0;for(let i=0;i<a.length;i++){if(a[i]===a[i+1]){out.push(a[i]*2);gain+=a[i]*2;i++}else out.push(a[i])}while(out.length<row.length)out.push(0);return{out,gain}}"},
{n:"Cuatro en línea",k:"conecta cuatro linea fichas",c:"\nconst wins=(b,r,c)=>[[0,1],[1,0],[1,1],[1,-1]].some(([y,x])=>{let n=1;for(const s of[1,-1])for(let i=1;b[r+y*i*s]?.[c+x*i*s]===b[r][c];i++)n++;return n>=4})"},
{n:"Juego Simón",k:"simon secuencia memoria colores",c:"\nlet seq=[],pos=0;const wait=ms=>new Promise(r=>setTimeout(r,ms));async function playSeq(flash){for(const n of seq){flash(n);await wait(600)}pos=0}const press=n=>n===seq[pos++]"},
{n:"Rebote de pelota",k:"pong ladrillos breakout pelota arkanoid",c:"\nfunction bounce(b,W){if(b.x<b.r){b.x=b.r;b.vx=Math.abs(b.vx)}if(b.x>W-b.r){b.x=W-b.r;b.vx=-Math.abs(b.vx)}if(b.y<b.r){b.y=b.r;b.vy=Math.abs(b.vy)}}"},
{n:"Obstáculos sin fin",k:"correr runner flappy dino obstaculos",c:"\nlet obs=[],wait=1;function stepObs(dt,W,speed,make){if((wait-=dt)<=0){obs.push(make(W));wait=.9+Math.random()*.8}for(const o of obs)o.x-=speed*dt;obs=obs.filter(o=>o.x+o.w>0)}"},
{n:"Animación por fotogramas",k:"sprite personaje animacion caminar",c:"\nconst frame=(t,count,fps=8)=>Math.floor(t*fps)%count"},
{n:"Sacudida de pantalla",k:"golpe sacudida impacto juego",c:"\nlet shake=0;function applyShake(g,dt){shake=Math.max(0,shake-dt*30);g.translate((Math.random()-.5)*shake,(Math.random()-.5)*shake)} // entre save() y restore()"},
{n:"Barra de vida",k:"vida salud combate pelea rpg",c:"\nfunction hpBar(g,x,y,w,hp,max){g.fillStyle='#400';g.fillRect(x,y,w,8);g.fillStyle='#3c6';g.fillRect(x,y,w*Math.max(0,hp)/max,8)}"},
{n:"Inventario y objetos",k:"inventario rpg objetos mochila aventura",c:"\nconst bag={};const give=(id,n=1)=>bag[id]=(bag[id]||0)+n;const use=id=>bag[id]>0?(bag[id]--,true):false"},
{n:"Diálogos ramificados",k:"historia dialogo aventura decisiones novela",c:"\nfunction scene(id){const s=story[id];text.textContent=s.text;options.replaceChildren(...s.go.map(([label,next])=>{const b=document.createElement('button');b.textContent=label;b.onclick=()=>scene(next);return b}))}"},
{n:"Récords",k:"record puntuacion ranking clasificacion",c:"\nfunction addScore(list,name,score){return[...list,{name,score}].sort((a,b)=>b.score-a.score).slice(0,10)}"},
{n:"Niveles desbloqueables",k:"niveles desbloquear progreso mundos",c:"\nlet unlocked=1;const complete=n=>unlocked=Math.max(unlocked,n+1);const canPlay=n=>n<=unlocked"},
{n:"Vibración",k:"vibrar vibracion haptico",c:"\nconst buzz=(ms=30)=>navigator.vibrate?.(ms)"},
{n:"Pantalla completa",k:"pantalla completa fullscreen",c:"\nfunction full(){document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.().catch(()=>{})}"},
{n:"Mantener pantalla encendida",k:"receta cronometro ejercicio encendida",c:"\nlet lock;async function awake(){try{lock=await navigator.wakeLock?.request('screen')}catch{}}"},
{n:"Esperar al escribir",k:"busqueda escribir autocompletar",c:"\nconst debounce=(fn,ms=250)=>{let t;return(...a)=>{clearTimeout(t);t=setTimeout(()=>fn(...a),ms)}}"},
{n:"Deshacer y rehacer",k:"deshacer rehacer editor dibujo",c:"\nconst past=[],future=[];const record=s=>{past.push(structuredClone(s));future.length=0};const undo=s=>past.length?(future.push(structuredClone(s)),past.pop()):s;const redo=s=>future.length?(past.push(structuredClone(s)),future.pop()):s"},
{n:"Paginación",k:"paginas paginacion tabla lista larga",c:"\nconst page=(a,n,size=10)=>({items:a.slice((n-1)*size,n*size),pages:Math.max(1,Math.ceil(a.length/size))})"},
{n:"Ordenar una tabla",k:"tabla columnas ordenar datos",c:"\nconst sortBy=(rows,k,dir=1)=>[...rows].sort((a,b)=>dir*String(a[k]).localeCompare(String(b[k]),'es',{numeric:true}))"},
{n:"Exportar CSV",k:"csv excel exportar datos",c:"\nconst toCSV=rows=>'\\ufeff'+rows.map(r=>r.map(v=>{let s=String(v);if(typeof v==='string'&&/^[=+@-]/.test(s))s=\"'\"+s;return'\"'+s.replace(/\"/g,'\"\"')+'\"'}).join(',')).join('\\n')"},
{n:"Importar JSON",k:"importar respaldo restaurar json",c:"\nasync function readJSON(file){try{return JSON.parse(await file.text())}catch{throw Error('El archivo no es un respaldo válido')}}"},
{n:"Sumar por categoría",k:"gastos categorias resumen finanzas presupuesto",c:"\nconst totals=a=>a.reduce((o,x)=>(o[x.cat]=(o[x.cat]||0)+x.amount,o),{}) // guarda el dinero en centavos"},
{n:"Interés de préstamo",k:"prestamo interes hipoteca credito mensualidad",c:"\nconst payment=(P,annual,months)=>{const r=annual/1200;return r?P*r/(1-(1+r)**-months):P/months}"},
{n:"Índice de masa corporal",k:"imc peso estatura salud",c:"\nconst bmi=(kg,cm)=>kg>0&&cm>0?kg/(cm/100)**2:null // orientativo, no es diagnóstico"},
{n:"Conversor de unidades",k:"conversor convertir unidades medidas",c:"\nconst toM={mm:.001,cm:.01,m:1,km:1000,in:.0254,ft:.3048,mi:1609.344};const convert=(v,a,b)=>v*toM[a]/toM[b];const cToF=c=>c*9/5+32"},
{n:"Contraseña segura",k:"contrasena password generador",c:"\nconst pass=(n=16)=>{const s='ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789!@#$%',out=[],max=256-256%s.length;while(out.length<n){const b=crypto.getRandomValues(new Uint8Array(1))[0];if(b<max)out.push(s[b%s.length])}return out.join('')}"},
{n:"Contar texto",k:"contador palabras caracteres texto",c:"\nconst count=t=>({chars:[...t].length,words:t.trim()?t.trim().split(/\\s+/).length:0})"},
{n:"Acordeón accesible",k:"preguntas frecuentes acordeon informacion",c:"\n// Sin JS: <details><summary>Pregunta</summary><p>Respuesta</p></details>"},
{n:"Carrusel",k:"carrusel galeria diapositivas portafolio",c:"\n// CSS: .car{display:flex;overflow-x:auto;scroll-snap-type:x mandatory}.car>*{flex:0 0 100%;scroll-snap-align:center}\nconst move=(el,d)=>el.scrollBy({left:d*el.clientWidth,behavior:'smooth'})"},
{n:"Aparecer al desplazar",k:"landing animacion scroll presentacion",c:"\nconst io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');io.unobserve(e.target)}}));document.querySelectorAll('.reveal').forEach(e=>io.observe(e))"},
{n:"Barra de progreso",k:"progreso habitos meta avance",c:"\n// <progress id=\"bar\" max=\"100\"></progress>\nconst progress=(done,total)=>bar.value=total?Math.round(done/total*100):0"},
{n:"Racha de hábitos",k:"habitos racha diario rutina",c:"\nfunction streak(days){const s=new Set(days),d=new Date(),k=()=>d.toLocaleDateString('en-CA');if(!s.has(k()))d.setDate(d.getDate()-1);let n=0;while(s.has(k())){n++;d.setDate(d.getDate()-1)}return n}"},
{n:"Turnos y citas",k:"citas reservas turnos barberia consultorio",c:"\nconst overlaps=(list,start,end)=>list.some(c=>start<c.end&&end>c.start)"},
{n:"Punto de venta",k:"venta caja cobro cambio tienda",c:"\nconst change=(total,paid)=>{const c=Math.round(paid*100)-Math.round(total*100);return c<0?null:c/100}"},
{n:"Enlace de WhatsApp",k:"whatsapp pedido contacto negocio",c:"\nconst wa=(phone,msg)=>'https://wa.me/'+phone.replace(/\\D/g,'')+'?text='+encodeURIComponent(msg) // con código de país"},
{n:"Correo prellenado",k:"correo email gmail contacto",c:"\nconst mail=(to,subject,body)=>location.href='mailto:'+to+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body)"},
{n:"Cámara en vivo",k:"camara video escanear",c:"\nasync function openCam(video){const s=await navigator.mediaDevices.getUserMedia({video:{facingMode:'environment'}});video.playsInline=true;video.srcObject=s;await video.play();return()=>s.getTracks().forEach(t=>t.stop())}"},
{n:"Grabar audio",k:"grabar grabadora microfono",c:"\nasync function record(){const s=await navigator.mediaDevices.getUserMedia({audio:true}),r=new MediaRecorder(s),parts=[];r.ondataavailable=e=>parts.push(e.data);r.start();return()=>new Promise(ok=>{r.onstop=()=>{s.getTracks().forEach(t=>t.stop());ok(new Blob(parts,{type:r.mimeType}))};r.stop()})}"},
{n:"Sensor de inclinación",k:"inclinar giroscopio acelerometro sensor",c:"\nasync function tilt(fn){const E=window.DeviceOrientationEvent;if(E?.requestPermission&&await E.requestPermission()!=='granted')return;addEventListener('deviceorientation',e=>fn(e.gamma||0,e.beta||0))}"},
{n:"Base de datos local",k:"indexeddb base datos grande archivos offline",c:"\nconst db=new Promise((ok,no)=>{const q=indexedDB.open('app',1);q.onupgradeneeded=()=>q.result.createObjectStore('kv');q.onsuccess=()=>ok(q.result);q.onerror=()=>no(q.error)});async function put(k,v){const t=(await db).transaction('kv','readwrite');t.objectStore('kv').put(v,k);return new Promise((ok,no)=>{t.oncomplete=ok;t.onerror=()=>no(t.error)})}"},
{n:"Sin conexión",k:"conexion offline internet",c:"\naddEventListener('offline',()=>net.hidden=false);addEventListener('online',()=>net.hidden=true) // <p id=\"net\" hidden>Sin conexión</p>"},
{n:"Importar confeti",k:"confeti celebracion ganar cumpleanos",c:"\n// <script src=\"https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js\"></script>\nconst party=()=>confetti({particleCount:150,spread:80,origin:{y:.7}})"},
{n:"Importar Markdown seguro",k:"markdown notas editor blog",c:"\n// <script src=\"https://cdnjs.cloudflare.com/ajax/libs/marked/12.0.2/marked.min.js\"></script> y <script src=\"https://cdnjs.cloudflare.com/ajax/libs/dompurify/3.1.6/purify.min.js\"></script>\nconst renderMD=(el,t)=>el.innerHTML=DOMPurify.sanitize(marked.parse(t))"},
{n:"Importar fórmulas KaTeX",k:"matematicas formulas ecuaciones fisica",c:"\n// <link rel=\"stylesheet\" href=\"https://cdnjs.cloudflare.com/ajax/libs/KaTeX/0.16.9/katex.min.css\"> y <script src=\"https://cdnjs.cloudflare.com/ajax/libs/KaTeX/0.16.9/katex.min.js\"></script>\nconst tex=(el,f)=>katex.render(f,el,{throwOnError:false,displayMode:true})"},
{n:"Fluidez y FPS",k:"lento rendimiento fps optimizar lag",c:"\nlet frames=0,since=performance.now();function fps(now){frames++;if(now-since>=1000){console.log('fps',frames);frames=0;since=now}} // si baja: menos partículas, pixelRatio máximo 2, no crees objetos en cada cuadro"},
];
// Devuelve hasta 3 módulos relacionados con lo pedido
const SIN_BUGS='\nANTES DE ENTREGAR, comprueba: cada id usado en JS existe en el HTML; los scripts externos van antes de usarse; nada se usa antes de declararse; hay un solo bucle de animación aunque se reinicie; los botones funcionan al tacto; nada tapa otros elementos; todo lo que anuncias existe y se ve con sus colores correctos. No uses imágenes externas.';
window.buscarBiblioteca=texto=>{
  const words=new Set(String(texto).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').match(/[a-z0-9]+/g));
  const found=window.BIBLIOTECA.map(m=>({m,p:m.k.split(' ').filter(k=>words.has(k)).length})).filter(x=>x.p).sort((a,b)=>b.p-a.p).slice(0,3).map(x=>x.m);
  if(!found.length)return SIN_BUGS;
  return SIN_BUGS+'\nREFERENCIAS DE LA BIBLIOTECA (adáptalas solo si sirven, no añadas funciones no pedidas):\n'+found.map(m=>'// '+m.n+m.c).join('\n');
};
