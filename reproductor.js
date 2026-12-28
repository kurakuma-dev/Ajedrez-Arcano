/* Reproductor: reconstruye la partida probando las jugadas reales del motor contra cada anotación */
(()=>{
const caja=document.createElement('section');caja.id='rep';caja.className='zone';
caja.innerHTML=`<label for="rep-txt"><b>Tablatura</b></label><textarea id="rep-txt" placeholder="Pega aquí tu tablatura"></textarea>
<div><button type="button" class="t main" id="rep-cargar">Cargar partida</button><label class="t">Abrir .txt <input type="file" id="rep-file" accept=".txt,text/plain" hidden></label></div>
<p id="rep-msg" role="status"></p><input type="range" id="rep-pos" min="0" max="0" value="0" aria-label="Posición en la partida">
<div><button type="button" class="t" id="rep-ini" aria-label="Al inicio">⏮</button><button type="button" class="t" id="rep-ant" aria-label="Jugada anterior">◀</button><button type="button" class="t main" id="rep-play">▶ Reproducir</button><button type="button" class="t" id="rep-sig" aria-label="Jugada siguiente">▶|</button><button type="button" class="t" id="rep-fin" aria-label="Al final">⏭</button>
<select id="rep-vel" aria-label="Velocidad"><option value="1800">Lento</option><option value="1000" selected>Normal</option><option value="400">Rápido</option></select></div>`;
document.querySelector('aside').prepend(caja);
click=()=>{};
let estados=[],jugadas=[],pos=0,reloj;
const msg=t=>$('rep-msg').textContent=t;
const limpio=t=>t.replace(/[+#]$/,'').replace(/\s+/g,' ').trim();

function leer(txt){
 const campo=n=>txt.match(new RegExp('^'+n+':\\s*(.+?)\\s*$','m'))?.[1];
 const ejercito=n=>{const nom=campo(n),o=[...$('mode').options].find(o=>o.text==nom);
  if(!o)throw Error(`No reconozco el ejército de la línea «${n}».`);return o.value};
 const w=ejercito('Blancas'),b=ejercito('Negras'),propio=campo('Propio');
 if(propio)EJERCITO.propio=propio.split(' ');
 const tokens=[];
 for(const l of txt.split('\n')){const m=l.trim().match(/^\d+\.\s+(.*)$/);if(!m)continue;
  for(const t of m[1].replace(/ †/g,'_†').split(/\s+/))if(t&&t!='...')tokens.push(t.replace('_†',' †'))}
 if(!tokens.length)throw Error('No encontré jugadas (líneas como «1. e2-e4 e7-e5»).');
 return{w,b,tokens,fin:txt.match(/^(1-0|0-1|½-½)\s*$/m)?.[1]};
}
/* búsqueda con vuelta atrás: si dos habilidades se escriben igual, prueba la otra cuando algo no encaja */
function reconstruir(inicio,tokens){
 let mejor=[],intentos=0;
 const paso=(s,i,camino)=>{
  if(camino.length>mejor.length)mejor=[...camino];
  if(i==tokens.length)return true;
  const meta=limpio(tokens[i]),cod=meta.match(/=([^ +#]+)/)?.[1];
  const promo=cod&&Object.keys(TAB.COD).find(t=>TAB.COD[t]==cod);
  for(let f=0;f<64;f++){if(s.b[f]?.s!=s.turn)continue;
   for(const m of acciones(s,f)){
    if(++intentos>200000)return false;
    const z=apply(s,m,promo),j=TAB.anotar(s,m,z,promo);
    if(limpio(j.x)!=meta)continue;
    z.tab=[...(s.tab||[]),{...j,x:tokens[i]}];z.log=[...describe(s,m,z),...(s.log||[])].slice(0,30);
    camino.push({m,z});if(paso(z,i+1,camino))return true;camino.pop();
   }}
  return false};
 paso(inicio,0,[]);return mejor;
}
function ir(n,animar){
 const antes=pos;pos=Math.max(0,Math.min(n,jugadas.length));
 S=estados[pos];sel=null;moves=[];pending=null;limpiarFx();$('toasts').innerHTML='';
 draw();$('rep-pos').value=pos;$('status').textContent=S.over||`Jugada ${pos} de ${jugadas.length}`;
 if(animar&&pos==antes+1){const prev=estados[antes],m=jugadas[antes].m;animate(prev,m,S);fx(prev,m);popup(describe(prev,m,S),prev,m)}
}
/* qué sonido toca, con el mismo criterio que play() */
function tipoSonido(i){const m=jugadas[i-1].m,sube=describe(estados[i-1],m,estados[i]).some(t=>t.includes('sube a nivel'));
 const hab=['hook','fire','forge','cordon','coach','ally','kill','petr','rew','runa','con'].some(k=>m[k]!=null&&m[k]!==false)||m.cool||m.launch||m.swap||m.knight||m.link||m.truco||m.hipno;
 return sube?'up':hab?'skill':m.cap?'cap':'move'}
const avanzar=n=>{const antes=pos;ir(n,true);if(pos==antes+1)sound(tipoSonido(pos))};
function parar(){clearInterval(reloj);reloj=null;$('rep-play').textContent='▶ Reproducir'}
function cargar(){
 parar();
 try{
  const{w,b,tokens,fin}=leer($('rep-txt').value);
  clearTimeout(timer);$('rival').value='0';$('mode').value=w;$('foe').value=b;verMotor=false;
  ['mode','foe'].forEach(i=>$(i).dispatchEvent(new Event('repintar')));
  const inicio=estadoInicial(EJERCITO[w],EJERCITO[b]);
  jugadas=reconstruir(inicio,tokens);estados=[inicio,...jugadas.map(j=>j.z)];
  const completa=jugadas.length==tokens.length;
  if(completa&&fin)estados[jugadas.length].over=fin=='½-½'?'Tablas.':'Ganan las '+(fin=='1-0'?'blancas':'negras')+'.';
  $('rep-pos').max=jugadas.length;pos=0;ir(0);
  msg(completa?`Partida cargada: ${jugadas.length} jugadas.`:`Cargué ${jugadas.length} jugadas. No pude reproducir «${tokens[jugadas.length]}»: revisa que esté bien escrita.`);
 }catch(e){msg(e.message)}
}
const manual=n=>{if(!estados.length)return;parar();avanzar(n)};
window.REP={sonido:tipoSonido,total:()=>jugadas.length,pos:()=>pos,ir,parar,jugada:n=>({m:jugadas[n-1].m,anota:estados[n].tab.at(-1)})};
$('rep-cargar').onclick=cargar;
/* la partida viaja comprimida en el propio enlace: reproductor.html#t=… */
const pasar=async(datos,Flujo)=>new Uint8Array(await new Response(new Blob([datos]).stream().pipeThrough(new Flujo('deflate-raw'))).arrayBuffer());
const enlazar=document.createElement('button');enlazar.type='button';enlazar.className='t';enlazar.textContent='🔗 Copiar enlace';$('rep-msg').before(enlazar);
enlazar.onclick=async()=>{
 const txt=$('rep-txt').value.split('\n').map(l=>l.trim()).filter(l=>/^(Blancas:|Negras:|Rival:|Propio:|\d+\.\s|(1-0|0-1|½-½)$)/.test(l)).join('\n');
 if(!/^\d+\./m.test(txt)){msg('Primero pega o carga una partida.');return}
 const bytes=await pasar(txt,CompressionStream),url=location.href.split('#')[0]+'#t='+btoa(String.fromCharCode(...bytes)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
 const aviso=location.protocol=='file:'?' Ojo: solo sirve en este equipo hasta que publiques el juego en internet.':'';
 try{await navigator.clipboard.writeText(url);msg('Enlace copiado.'+aviso)}catch(e){$('rep-txt').value=url;$('rep-txt').select();msg('Copia el enlace del cuadro.'+aviso)}
};
async function abrirEnlace(){
 const dato=location.hash.match(/^#t=([\w-]+)/)?.[1];if(!dato)return;
 try{const bytes=Uint8Array.from(atob(dato.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
  $('rep-txt').value=new TextDecoder().decode(await pasar(bytes,DecompressionStream));cargar();
  document.dispatchEvent(new Event('click')); /* aplica los colores del ejército */
 }catch(e){msg('El enlace está incompleto o dañado.')}
}
addEventListener('load',abrirEnlace);addEventListener('hashchange',abrirEnlace);
$('rep-file').onchange=async e=>{const f=e.target.files[0];if(!f)return;$('rep-txt').value=await f.text();e.target.value='';cargar()};
$('rep-ini').onclick=()=>manual(0);$('rep-ant').onclick=()=>manual(pos-1);$('rep-sig').onclick=()=>manual(pos+1);$('rep-fin').onclick=()=>manual(jugadas.length);
$('rep-pos').oninput=e=>manual(+e.target.value);
$('rep-play').onclick=()=>{if(reloj)return parar();if(!jugadas.length)return;if(pos==jugadas.length)ir(0);
 $('rep-play').textContent='⏸ Pausar';reloj=setInterval(()=>{avanzar(pos+1);if(pos==jugadas.length)parar()},+$('rep-vel').value)};
$('rep-vel').onchange=()=>{if(reloj){parar();$('rep-play').click()}};
document.addEventListener('keydown',e=>{if(e.target.matches('textarea,input,select'))return;if(e.key=='ArrowLeft')manual(pos-1);if(e.key=='ArrowRight')manual(pos+1)});
})();
