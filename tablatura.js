/* Tablatura: planilla de la partida. Cargar después de juego.js.
   Se guarda dentro del estado (S.tab): deshacer y partida nueva la actualizan solas. */
(()=>{
/* códigos: R D T A C como en ajedrez; el peón no lleva letra; el resto, inicio único del nombre */
const COD={K:'R',Q:'D',R:'T',B:'A',N:'C',P:''},usados=new Set(Object.values(COD));
for(const t of Object.keys(P)){if(t in COD)continue;const n=P[t][1].replace(/[^\p{L}]/gu,'');let l=2,c=n.slice(0,l);
 while(usados.has(c)&&l<n.length)c=n.slice(0,++l);
 if(usados.has(c))c+=t;usados.add(c);COD[t]=c}
const cuantas=(s,c)=>s.b.filter(p=>p&&p.s==c).length;
function anotar(a,m,z,promo){
 const p=a.b[m.f],de=casillaTxt(m.f),hasta=casillaTxt(m.at??m.to),cod=COD[p.t]??p.t;
 let x;
 if(m.castle)x=m.castle[0]%8==7?'O-O':'O-O-O';
 else if(m.swap)x=cod+de+'⇄'+hasta;
 else if(m.ranged)x=cod+de+'»'+hasta;
 else if(m.f==m.to)x=cod+de+(hasta!=de?'*'+hasta:'*');
 else x=cod+de+(m.cap?'x':'-')+casillaTxt(m.to)+(m.act?'*':'');
 if(promo)x+='='+(COD[promo]??promo);
 /* piezas que salen del tablero por habilidades, minas, etc. */
 const bajas=['w','b'].reduce((n,c)=>n+Math.max(0,cuantas(a,c)-cuantas(z,c)),0);
 if(bajas>1||(bajas==1&&!m.cap))x+=' †'+bajas;
 if(z.over?.startsWith('Jaque mate'))x+='#';else if(inCheck(z,z.turn))x+='+';
 return{c:p.s,x,t:p.t,nota:P[p.t][1]+(m.act?': '+m.act:'')};
}
window.TAB={anotar,COD};
const original=play;
play=function(m,promo){const antes=S;original(m,promo);
 S.tab=[...(antes.tab||[]),anotar(antes,m,S,promo)];pintar()};

const filas=()=>{const f=[];for(const j of S.tab||[]){const u=f[f.length-1];
 if(j.c=='b'&&u&&!u.b)u.b=j;else f.push({[j.c]:j})}return f};
const resultado=()=>!S.over?'*':S.over.startsWith('Tablas')?'½-½':S.over.includes('blancas')?'1-0':'0-1';
const clave=()=>[...new Set((S.tab||[]).map(j=>j.t))].filter(t=>COD[t]).map(t=>COD[t]+' = '+P[t][1]);
const nombre=id=>$(id).selectedOptions[0].text;
const texto=()=>['Ajedrez Arcano',`Blancas: ${nombre('mode')}`,`Negras: ${nombre('foe')}`,`Rival: ${nombre('rival')}`,`Propio: ${EJERCITO.propio.join(' ')}`,'',
 ...filas().map((f,i)=>`${i+1}. ${f.w?.x??'...'} ${f.b?.x??''}`.trim()),resultado(),'',
 'x captura, ⇄ intercambio, » ataque a distancia, * habilidad, † piezas eliminadas, + jaque, # mate',...clave()].join('\n');

const estilo=document.createElement('style');
estilo.textContent=`#tab-caja{max-height:14em;overflow:auto;margin-top:6px}
#tab-caja table{width:100%;border-collapse:collapse;font-size:.9rem;font-variant-numeric:tabular-nums}
#tab-caja th{position:sticky;top:0;background:var(--card);text-align:left;padding:2px 4px;border-bottom:2px solid var(--ac)}
#tab-caja th:last-child{border-color:var(--rival,var(--d))}
#tab-caja td{padding:3px 4px;border-bottom:1px solid color-mix(in srgb,var(--ink) 12%,transparent)}
#tab-caja td:first-child{width:2.2em;opacity:.6}
#tab-acc{display:flex;gap:8px;margin-top:8px}`;
document.head.append(estilo);
const zona=document.createElement('details');zona.className='zone';zona.open=true;
zona.innerHTML=`<summary>Tablatura</summary><div id="tab-caja"></div><small id="tab-clave"></small>
<div id="tab-acc"><button type="button" class="t" id="tab-copiar">Copiar</button><button type="button" class="t" id="tab-bajar">Descargar .txt</button><a class="t" href="reproductor.html">Reproducir</a></div>`;
$('log').closest('details').before(zona);
function pintar(){
 const f=filas(),celda=j=>j?`<td title="${j.nota.replace(/"/g,'&quot;')}">${j.x}</td>`:'<td></td>';
 $('tab-caja').innerHTML=f.length?`<table><thead><tr><th>N.º</th><th>Blancas</th><th>Negras</th></tr></thead><tbody>${f.map((r,i)=>`<tr><td>${i+1}</td>${celda(r.w)}${celda(r.b)}</tr>`).join('')}</tbody></table>${S.over?`<b>${resultado()}</b>`:''}`:'Haz una jugada para empezar la tablatura.';
 $('tab-clave').textContent=clave().join(', ');
 $('tab-caja').scrollTop=$('tab-caja').scrollHeight;
}
$('tab-copiar').onclick=async e=>{const b=e.target;try{await navigator.clipboard.writeText(texto());b.textContent='Copiada'}catch(x){b.textContent='No se pudo copiar'}setTimeout(()=>b.textContent='Copiar',1500)};
$('tab-bajar').onclick=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([texto()],{type:'text/plain;charset=utf-8'}));a.download='tablatura.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)};
/* draw() reescribe #log al deshacer o empezar de nuevo */
new MutationObserver(pintar).observe($('log'),{childList:true});
pintar();
})();
