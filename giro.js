/* 2 jugadores: cara a cara (piezas negras giradas) o lado a lado (el tablero gira en cada turno) */
(()=>{
/* en los tableros de práctica de poderes.html (?solo=) no hay giro ni modo móvil */
if(new URLSearchParams(location.search).has('solo'))return;
const $=id=>document.getElementById(id),board=$('board'),marco=board.parentElement,estado=$('status');
const css=document.createElement('style');
css.textContent=`
.marco.vuelta :is(#board,.fx,.pred,.filas,.cols,.filas span,.cols span,.sq .p>*,.sq>.tag){rotate:180deg}
.marco.cara .p.b>*,.marco.cara .sq:has(>.p.b)>.tag{rotate:180deg}`;
document.head.append(css);


let destino=false,fundido,vista='cara',manual=false,espera,previo;
try{vista=localStorage.getItem('vista-dos')||vista}catch(e){}

/* modo móvil: una franja de botones a cada lado; las habilidades van a la de quien tiene el turno */
const info_=$('info'),promo=$('promo'),listas=$('ready').closest('.zone');
const sitios=[promo,listas,info_].map(n=>{const hueco=document.createComment('');n.before(hueco);return[n,hueco]});
const [arriba,abajo]=[0,1].map(()=>{const d=document.createElement('div');d.className='lado-jugador';
 d.innerHTML='<div class="fila"><b></b><button type="button" class="t" data-de="new" aria-label="Partida nueva">✦</button><button type="button" class="t" data-de="undo" aria-label="Deshacer jugada">↶</button><button type="button" class="t" data-de="giro" aria-label="Girar tablero">🔄</button></div><div class="fila"><select class="t" data-ejercito aria-label="Tu ejército">'+$('mode').innerHTML+'</select><select class="t" data-giro aria-label="Cómo gira el tablero"><option value="fija">Sin girar</option><option value="cara">Cara a cara</option><option value="turnos">Girar cada turno</option></select></div><div class="aviso" aria-live="polite"></div>';
 d.onclick=e=>{const q=e.target.closest('[data-de]')?.dataset.de;if(q=='undo'||(q=='new'&&confirm('¿Empezar partida nueva?')))$(q).click();if(q=='giro'){manual=!manual;pintar()}};return d});
/* cambiar de ejército empieza partida nueva, como en el menú completo */
[arriba,abajo].forEach(d=>d.onchange=e=>{const c=e.target;
 if(c.hasAttribute('data-giro'))return elegir(c.value);
 const destino_=$(c.dataset.de);
 if(hist.length&&!confirm('Cambiar de ejército empieza una partida nueva. ¿Seguir?'))return colocar();
 destino_.value=c.value;destino_.dispatchEvent(new Event('repintar'));destino_.dispatchEvent(new Event('change'))});
marco.closest('.col').before(arriba);marco.closest('.col').after(abajo);
function colocar(){
 const movil=document.body.classList.contains('movil'),negras=estado.dataset.turno=='b',vuelta=marco.classList.contains('vuelta');
 arriba.classList.toggle('cara-arriba',$('rival').value=='0'&&vista=='cara');
 [arriba,abajo].forEach((d,i)=>{const esNegras=(i==0)!=vuelta;
  d.querySelector('b').textContent=(esNegras?'Negras':'Blancas')+': '+(S.over||(esNegras!=negras?'espera':pending?'elige la coronación':/Jaque/.test(estado.textContent)?'¡jaque! Te toca':'te toca'));
  d.querySelector('[data-giro]').value=vista;
  const ej=d.querySelector('[data-ejercito]');ej.dataset.de=esNegras?'foe':'mode';ej.value=$(ej.dataset.de).value;
  d.querySelector('[data-de="giro"]').hidden=$('rival').value!='0'});
 if(movil){const d=negras==vuelta?abajo:arriba;if(promo.parentElement!=d)d.append(promo,listas,info_)}
 else sitios.forEach(([n,hueco])=>{if(hueco.nextSibling!=n)hueco.after(n)});
}
/* el aviso de cada habilidad se repite en las dos franjas, cada una mirando a su jugador */
let quitarAviso;
const poner=t=>[arriba,abajo].forEach(d=>d.querySelector('.aviso').textContent=t);
new MutationObserver(cambios=>{for(const c of cambios)for(const n of c.addedNodes){
 const b=n.classList?.contains('banner-capa')&&n.querySelector('.banner');if(!b)continue;
 poner([...b.children].map(x=>x.textContent).join(' · '));
 clearTimeout(quitarAviso);quitarAviso=setTimeout(poner,7000,'')}}).observe(marco,{childList:true});
/* se desvanece, se coloca del otro lado y vuelve a aparecer: sin piezas dando vueltas */
const girar=v=>{if(v==destino)return;destino=v;
 fundido?.cancel();
 const salida=fundido=marco.animate([{opacity:1,scale:1},{opacity:0,scale:.97}],{duration:400,easing:'ease-in',fill:'forwards'});
 salida.onfinish=()=>{marco.classList.toggle('vuelta',destino);salida.cancel();colocar();
  fundido=marco.animate([{opacity:0,scale:.97},{opacity:1,scale:1}],{duration:600,easing:'ease-out'})};
};
if(!['fija','cara','turnos'].includes(vista))vista='cara';
const elegir=v=>{vista=v;manual=false;try{localStorage.setItem('vista-dos',v)}catch(x){}pintar()};
const pintar=()=>{
 const dos=$('rival').value=='0'&&document.body.classList.contains('movil'),auto=dos&&vista=='turnos'&&estado.dataset.turno=='b';
 marco.classList.toggle('cara',dos&&vista=='cara');
 girar(dos&&auto!=manual);
 colocar();
};
/* espera a que se vea la jugada antes de girar */
const programar=()=>{const clave=$('rival').value+estado.dataset.turno;if(clave==previo)return colocar();previo=clave;
 clearTimeout(espera);
 if(vista!='turnos')return pintar();
 espera=setTimeout(alAcabar,1600)};
/* no gira mientras se ven los efectos y el aviso de una habilidad (fxHasta es de juego.js) */
const alAcabar=()=>{const falta=fxHasta-Date.now();if(falta>0)espera=setTimeout(alAcabar,falta+200);else pintar()};
new MutationObserver(programar).observe(estado,{attributes:true,childList:true});
$('new').addEventListener('click',()=>{manual=false;setTimeout(pintar)});
document.addEventListener('change',()=>setTimeout(pintar));
addEventListener('load',pintar);pintar();

/* modo móvil: parte de "Sin distracciones" y añade el menú de giro */
const estiloMovil=document.createElement('style');
estiloMovil.textContent=`
body.movil.enfoque main{--lado:min(calc(100vw - 16px),calc(100dvh - 380px));gap:8px;padding:8px}
body.movil.enfoque header #status,body.movil.enfoque .banner-capa,body.movil.enfoque #new,body.movil.enfoque #undo{display:none!important}
.lado-jugador{display:none}
body.movil.enfoque .lado-jugador{display:flex;flex-direction:column;gap:4px;width:var(--lado);height:150px;overflow-y:auto;align-self:center;flex:none}
body.movil.enfoque .lado-jugador.cara-arriba{rotate:180deg}
.lado-jugador .fila{display:flex;align-items:center;gap:6px}
.lado-jugador b{flex:1}
.lado-jugador .t{width:auto;min-width:44px;min-height:40px;margin:0}
.lado-jugador select.t{flex:1;min-width:0;padding:4px 6px}
.lado-jugador .aviso{font-size:.82rem;line-height:1.3}
.lado-jugador #info,.lado-jugador .zone{margin:0;padding:4px 8px}
body.movil.enfoque .row{display:flex;flex-wrap:wrap;gap:6px}
body.movil.enfoque .row .t{min-height:44px}
body.movil.enfoque #probar,body.movil.enfoque .row a.t{display:none!important}`;
document.head.append(estiloMovil);
const movil=document.createElement('button');movil.type='button';movil.className='t';movil.textContent='📱 Modo móvil';
$('enfoque').after(movil);
const esMovil=matchMedia('(max-width:700px),(pointer:coarse) and (max-height:500px)');
const mostrar=()=>movil.style.display=esMovil.matches&&!document.body.classList.contains('enfoque')?'':'none';
movil.onclick=()=>{
 if($('rival').value!='0')document.querySelector('[name="rival-op"][value="0"]').click();
 document.body.classList.add('movil');$('enfoque').click();scrollTo(0,0)};
/* al salir de "Sin distracciones" se sale también del modo móvil */
new MutationObserver(()=>{const c=document.body.classList;
 if(!c.contains('enfoque')&&c.contains('movil')){c.remove('movil');manual=false}
 pintar();mostrar()})
 .observe(document.body,{attributeFilter:['class']});
esMovil.addEventListener('change',mostrar);mostrar();
addEventListener('load',()=>setTimeout(()=>{
 if(esMovil.matches&&!['1','2','3'].includes(new URLSearchParams(location.search).get('rival')))movil.click()}));
})();
