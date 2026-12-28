/* Mi ejército: el jugador mezcla piezas dentro de un presupuesto */
(()=>{
const TOPE=50,CLASICO=['RNBQKBNR','P'];
const coste=([f,p])=>Math.round(([...f].reduce((a,t)=>a+V[t],0)+8*V[p])*10)/10;
const valido=e=>Array.isArray(e)&&typeof e[0]=='string'&&e[0].length==8&&[...e[0]].every((t,i)=>P[t]&&!'ηΓJFDGMC'.includes(t)&&(t=='K')==(i==4))&&P[e[1]]&&isP(e[1])&&coste(e)<=TOPE;
let guardado;try{guardado=JSON.parse(localStorage.getItem('ejercito-propio'))}catch(e){}
EJERCITO.propio=valido(guardado)?guardado:[...CLASICO];

const dlg=document.createElement('dialog');dlg.id='taller';dlg.setAttribute('aria-labelledby','taller-tit');document.body.append(dlg);
const num=n=>String(n).replace('.',',');
const ficha=t=>`<span class="hueco"><span class="p w">${CL[t+'w']||P[t][0]}</span></span>`;
let borrador,hueco=0; /* 0-7 fila de atrás, 8 peones */
const con=t=>{const[f,p]=borrador;return hueco==8?[f,t]:[f.slice(0,hueco)+t+f.slice(hueco+1),p]};
function pintar(){
 const[f,p]=borrador,total=coste(borrador),actual=hueco==8?p:f[hueco];
 const opciones=Object.keys(P).filter(t=>V[t]!=null&&!'KðþηΓJFDGMC'.includes(t)&&isP(t)==(hueco==8));
 dlg.innerHTML=`<h2 id="taller-tit">Mi ejército</h2>
 <p class="puntos"><b>${num(total)}</b> de ${TOPE} puntos. Libres: ${num(Math.round((TOPE-total)*10)/10)}</p><div class="medidor"><i style="width:${total/TOPE*100}%"></i></div>
 <div class="fila">${[...f].map((t,i)=>`<button type="button" data-h="${i}" aria-pressed="${i==hueco}" ${i==4?'disabled':''} aria-label="Casilla ${'abcdefgh'[i]}: ${P[t][1]}">${ficha(t)}</button>`).join('')}</div>
 <button type="button" class="peones" data-h="8" aria-pressed="${hueco==8}">${ficha(p)} 8 peones: ${P[p][1]}</button>
 <p class="detalle"><b>${P[actual][1]}.</b> ${P[actual][2]}</p>
 <div class="surtido">${opciones.map(t=>`<button type="button" data-t="${t}" title="${P[t][1]}: ${P[t][2].replace(/"/g,'&quot;')}" aria-pressed="${t==actual}" ${coste(con(t))>TOPE?'disabled':''}>${ficha(t)}<small>${P[t][1]}</small><em>${num(hueco==8?Math.round(V[t]*80)/10:V[t])}</em></button>`).join('')}</div>
 <div class="acciones"><button type="button" class="t main" data-usar="mode">Jugar con blancas</button><button type="button" class="t main" data-usar="foe">Jugar con negras</button><button type="button" class="t" data-clasico>Volver al clásico</button><button type="button" class="t" data-cerrar>Cerrar</button></div>
 <small>Al usarlo empieza una partida nueva.</small>`;
}
dlg.onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.h!=null)hueco=+d.h;
 else if(d.t)borrador=con(d.t);
 else if('clasico'in d)borrador=[...CLASICO];
 else if('cerrar'in d)return dlg.close();
 else if(d.usar){EJERCITO.propio=borrador;try{localStorage.setItem('ejercito-propio',JSON.stringify(borrador))}catch(e){}
  $(d.usar).value='propio';['mode','foe'].forEach(i=>$(i).dispatchEvent(new Event('repintar')));dlg.close();$(d.usar).dispatchEvent(new Event('change'));return}
 const marca=d.h!=null?`[data-h="${d.h}"]`:d.t?`[data-t="${d.t}"]`:'[data-clasico]';pintar();dlg.querySelector(marca)?.focus()};
$('crear').onclick=()=>{borrador=[...EJERCITO.propio];hueco=0;pintar();dlg.showModal()};
})();
/* la portada enlaza con ?taller=1 para abrir Mi ejército */
if(new URLSearchParams(location.search).has('taller'))addEventListener('load',()=>document.getElementById('crear').click());
