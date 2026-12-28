/* Torneo: 4 veteranos contra 4 retadores, eliminación directa, botín y herencia */
(()=>{
const CLAVE='torneo-arcano',BANDO=['Veteranos','Retadores'],CLASE='RNBQKBNR',LIMITE=200;
const ids=()=>[...$('mode').options].map(o=>o.value),nombre=id=>[...$('mode').options].find(o=>o.value==id).text;
let T=null,corriendo=false,turnoCorrida=0,ultimo=0;
try{T=JSON.parse(localStorage.getItem(CLAVE));if(T&&(!T.cuadro||T.cuadro.some(id=>!EJERCITO[id])))T=null}catch(e){}

/* cede el control a la página cada 40 ms para que no se congele */
const canal=new MessageChannel();let seguir;canal.port1.onmessage=()=>seguir();
const respirar=async id=>{if(performance.now()-ultimo>40){await new Promise(r=>{seguir=r;canal.port2.postMessage(0)});ultimo=performance.now()}if(id!=turnoCorrida)throw'pausa'};

/* devuelve 'w', 'b' o null (tablas) */
async function partida(w,b,nivel,id,meta){
 let s=estadoInicial(w,b);
 const V_=window.VISTA,mirar=()=>V_&&V_.quiere(meta);let visto=mirar();if(visto){await quitar();V_.inicio(s,meta)}
 for(let n=0;n<LIMITE;n++){
  if(!mirar()&&!escena_.open&&cruce)await versus();
  await respirar(id);
  const r=elegir(s,nivel);
  if(!r)return inCheck(s,s.turn)?other(s.turn):null;
  const antes=s;s=apply(s,r.m,r.promo);
  const k=key(s);s.seen[k]=(s.seen[k]||0)+1;
  if(visto&&mirar()){await V_.jugada(antes,r.m,s);if(id!=turnoCorrida)throw'pausa'}
  if(s.half>=100||s.seen[k]>=3)return null;
 }
 /* sin mate al llegar al límite: gana quien tenga clara ventaja de material */
 const d=s.b.reduce((t,p)=>p?t+(p.s=='w'?V[p.t]:-V[p.t]):t,0);
 return Math.abs(d)>3?d>0?'w':'b':null;
}
/* puntos de A contra B en n partidas, alternando colores */
async function serie(a,b,n,nivel,id,aviso,ver){
 let pa=0;
 for(let g=0;g<n;g++){const blanco=g%2==0,meta=ver&&{blancas:ver[blanco?0:1],negras:ver[blanco?1:0],primera:ver[2]&&g==0,texto:`Partida ${g+1} de ${n}`},r=await partida(blanco?a:b,blanco?b:a,nivel,id,meta||{texto:'Prueba de pieza'});
  pa+=r==null?.5:(r=='w')==blanco?1:0;aviso(g+1,pa)}
 return pa;
}
const especialesDe=(e,sin)=>{const[f,p]=e.filas,out=[];
 [0,1,2,5,6,7].forEach(i=>out.push({t:f[i],clase:CLASE[i]}));out.push({t:p,clase:'P'});
 return out.filter((c,i)=>!'KQRBNP'.includes(c.t)&&out.findIndex(o=>o.t==c.t)==i&&!sin.includes(c.t))};
const poner=([f,p],c)=>c.clase=='P'?[f,c.t]:[[...f].map((x,i)=>CLASE[i]==c.clase?c.t:x).join(''),p];

/* escenas a pantalla completa: se cierran con el botón, o solas si la casilla está marcada */
let auto=false;try{auto=localStorage.getItem('torneo-auto')=='1'}catch(e){}
const casilla=()=>`<label class="auto"><input type="checkbox" role="switch" data-auto ${auto?'checked':''}> Saltar las escenas solas</label>`;
const escena_=document.createElement('dialog');escena_.id='escena';escena_.setAttribute('aria-labelledby','esc-tit');document.body.append(escena_);
/* la escena tapa el cálculo: se queda hasta que lo siguiente está listo */
let reloj,puerta=null,desde=0,relleno=false,cruce=null;
const soltar=()=>{clearTimeout(reloj);const p=puerta;puerta=null;p?.()};
const programar=()=>{clearTimeout(reloj);if(puerta&&(auto||relleno))reloj=setTimeout(soltar,Math.max(0,(relleno?2000:3500)-(performance.now()-desde)))};
const marcar=v=>{auto=v;try{localStorage.setItem('torneo-auto',v?'1':'0')}catch(e){}document.querySelectorAll('[data-auto]').forEach(c=>c.checked=v);programar()};
function relevo(){
 if(!escena_.open)return Promise.resolve();
 return new Promise(listo=>{puerta=listo;
  const b=escena_.querySelector('.main'),a=escena_.querySelector('.avance');if(b)b.disabled=false;if(a)a.textContent='✓ Listo';programar()});
}
async function quitar(){const id=turnoCorrida;await relevo();if(id!=turnoCorrida)throw'pausa';if(escena_.open)escena_.close()}
async function escena(titulo,cuerpo,esRelleno){
 const id=turnoCorrida;await relevo();if(id!=turnoCorrida)throw'pausa';
 relleno=!!esRelleno;desde=performance.now();
 escena_.innerHTML=`<h2 id="esc-tit">${titulo}</h2>${cuerpo}<p class="avance" role="status">Calculando…</p><button type="button" class="t main" disabled>Continuar</button><button type="button" class="t pausa">⏸ Pausar</button>${casilla()}`;
 escena_.querySelector('.main').onclick=soltar;escena_.querySelector('.pausa').onclick=()=>pausar();
 escena_.querySelector('input').onchange=e=>marcar(e.target.checked);
 if(!escena_.open){escena_.showModal();sound('up')}
}
escena_.oncancel=e=>{e.preventDefault();soltar()};
const versus=()=>escena('Duelo en curso',`<div class="viaje">${emblema(cruce[0])}<p class="grande">VS</p>${emblema(cruce[1])}</div>`,true);
const emblema=(id,clase='')=>`<figure class="${clase}">${ESCUDOS[id].svg}<figcaption>${nombre(id)}</figcaption></figure>`;
/* la pieza viaja del ejército que la pierde al que la recibe */
const entrega=(de,a,c)=>`<div class="viaje">${emblema(de,'caido')}<div class="pieza"><span class="p w">${P[c.t][0]}</span></div>${emblema(a)}</div>
 <p class="grande">${P[c.t][1]}</p><p>${P[c.t][2]}</p><p>Ocupa el puesto de ${P[c.clase][1].toLowerCase()}. Puntuó ${c.pts} de ${T.pruebas}.</p>`;

/* prueba cada candidata en el ejército y aplica la que más puntúe */
async function reforzar(e,cands,rival,id,motivo,origen){
 if(!cands.length)return anotar(`${motivo}: no hay pieza que entregar.`);
 const lista=[];let base=null;
 for(const c of cands){
  const pts=await serie(poner(e.filas,c),rival.filas,T.pruebas,T.nivel,id,g=>estado(`Probando ${P[c.t][1]} para ${nombre(e.id)}: ${g}/${T.pruebas}`));
  lista.push({...c,pts});
 }
 lista.sort((x,y)=>y.pts-x.pts);
 for(const c of lista){
  if(e.mejoras.includes(c.clase)){base??=await serie(e.filas,rival.filas,T.pruebas,T.nivel,id,g=>estado(`Comparando con la mejora actual: ${g}/${T.pruebas}`));
   if(c.pts<=base)continue}
  e.filas=poner(e.filas,c);if(!e.mejoras.includes(c.clase))e.mejoras.push(c.clase);e.ganadas.push(c.t);
  anotar(`${motivo}: ${nombre(e.id)} recibe ${P[c.t][1]} (${c.pts}/${T.pruebas}).`);
  await escena(motivo=='Botín'?'Botín de guerra':'Herencia',entrega(origen,e.id,c));if(id!=turnoCorrida)throw'pausa';return c.t;
 }
 anotar(`${motivo}: ${nombre(e.id)} conserva sus piezas, puntuaban mejor.`);
}
async function duelo(x,y,id){
 cruce=[x,y];const A=T.ej[x],B=T.ej[y],titulo=`${nombre(x)} vs. ${nombre(y)}`;
 let pa=await serie(A.filas,B.filas,T.partidas,T.nivel,id,(g,p)=>{vivo(`${p} a ${g-p}`,p,g-p);estado(`${titulo}: partida ${g}/${T.partidas}`)},[x,y,true]),n=T.partidas;
 for(let extra=0;pa*2==n&&extra<10;extra++){pa+=await serie(A.filas,B.filas,2,T.nivel,id,()=>estado(`${titulo}: desempate`));n+=2}
 const ganaA=pa*2==n?Math.random()<.5:pa*2>n,G=ganaA?A:B,C=ganaA?B:A;
 anotar(`🏁 ${titulo}: ${pa} a ${n-pa}. Gana ${nombre(G.id)}${pa*2==n?' por sorteo':''}.`);
 C.fuera=true;T.res.push({g:G.id,[x]:pa,[y]:n-pa});pintar();
 await escena('Ganador del duelo',`<div class="viaje">${emblema(G.id,'gana')}${emblema(C.id,'caido')}</div><p class="grande">${nombre(G.id)}</p><p>${ganaA?pa:n-pa} a ${ganaA?n-pa:pa}${pa*2==n?', por sorteo':''}. ${nombre(C.id)} queda fuera.</p>`);
 if(id!=turnoCorrida)throw'pausa';
 const robada=await reforzar(G,especialesDe(C,[...G.filas.join('')]),C,id,'Botín',C.id);
 let mates=Object.values(T.ej).filter(e=>!e.fuera&&e.bando==C.bando);
 if(mates.length>1)mates=mates.filter(e=>e!=G);
 if(!mates.length)return anotar('Herencia: no quedan compañeros, se pierde.'),G.id;
 const min=Math.min(...mates.map(e=>e.ganadas.length)),m=mates.filter(e=>e.ganadas.length==min),H=m[Math.random()*m.length|0];
 await reforzar(H,especialesDe(C,[...H.filas.join(''),robada]),G,id,'Herencia',C.id);
 return G.id;
}
async function correr(){
 const id=++turnoCorrida;corriendo=true;pintar();
 try{
  while(T.ronda.length>1){
   const i=T.hechos.length*2;
   if(i>=T.ronda.length){T.ronda=T.hechos;T.hechos=[];continue}
   const copia=JSON.stringify(T);
   try{T.hechos.push(await duelo(T.ronda[i],T.ronda[i+1],id))}catch(e){T=JSON.parse(copia);throw e}
   if(T.hechos.length*2==T.ronda.length){T.ronda=T.hechos;T.hechos=[]}
   guardar();pintar();
  }
  anotar(`👑 Campeón: ${nombre(T.ronda[0])}.`);guardar();pintar();
  const c=T.ej[T.ronda[0]];await escena('👑 Campeón',`${emblema(c.id,'gana')}<p class="grande">${nombre(c.id)}</p><p>${c.ganadas.length?'Piezas ganadas: '+c.ganadas.map(t=>P[t][1]).join(', ')+'.':''}</p>`);await quitar();
 }catch(e){if(e!='pausa'){console.error(e);estado('Error: '+e.message)}}
 if(id==turnoCorrida){corriendo=false;pintar()}
}
const pausar=()=>{if(corriendo){turnoCorrida++;corriendo=false;soltar();if(escena_.open)escena_.close();pintar()}};
const guardar=()=>{try{localStorage.setItem(CLAVE,JSON.stringify(T))}catch(e){}};
const anotar=t=>{T.log.unshift(t)};

const css=document.createElement('style');
css.textContent='#torneo{width:min(48rem,96vw);max-height:90vh;border:0;border-radius:12px;background:var(--card);color:var(--ink)}#torneo .lin{display:flex;align-items:center;gap:8px;margin:4px 0}#torneo .lin span{flex:1}#torneo svg.escudo{width:24px;height:28px}#torneo input{width:4.5em}#torneo li{margin:4px 0;font-size:.85rem}'+
 '#torneo .llaves{display:flex;gap:10px;overflow-x:auto}#torneo .llaves section{flex:1;min-width:9.5rem;display:flex;flex-direction:column;gap:8px}#torneo section>div{flex:1;display:flex;flex-direction:column;justify-content:space-around;gap:8px}#torneo h3{margin:0;font-size:.8rem;text-align:center;opacity:.7}'+
 '#torneo .cruce{border:1px solid var(--linea);border-radius:8px;overflow:hidden}#torneo .cruce.vivo{border:2px solid var(--ac)}#torneo .eq{display:flex;align-items:center;gap:6px;padding:2px 6px;min-height:32px;font-size:.8rem}#torneo .eq span{flex:1}#torneo .gano{font-weight:700;background:rgba(232,163,23,.18)}#torneo .perdio,#torneo .vacio{opacity:.45}#torneo .llaves svg.escudo{width:20px;height:24px}';
css.textContent+='#escena{box-sizing:border-box;width:100vw;height:100dvh;max-width:none;max-height:none;margin:0;border:0;padding:16px;background:radial-gradient(circle,#3a2a5e,#0d0b12 70%);color:#f6eedc;text-align:center}'+
 '#escena[open]{display:flex;flex-direction:column;align-items:center;justify-content:safe center;gap:12px;overflow:auto}#escena button{flex:none;min-width:12rem}#escena h2{font:600 clamp(2rem,7vw,4rem) "Grenze Gotisch",serif;margin:0;color:#ffd23f;animation:esc-cae .6s both}#escena p{margin:0;max-width:34rem}#escena .grande{font-size:1.8rem;font-weight:700}'+
 '#escena .viaje{display:flex;align-items:center;justify-content:center;gap:clamp(8px,5vw,48px)}#escena figure{margin:0;animation:esc-zoom .7s both}#escena figure svg.escudo{width:clamp(70px,18vw,150px);height:auto}#escena .gana svg.escudo{width:clamp(130px,34vw,240px);filter:drop-shadow(0 0 28px #ffd23f)}#escena .caido{animation:esc-caido 1.2s .3s both}'+
 '#escena .pieza{width:clamp(80px,20vw,160px);aspect-ratio:1;animation:esc-viaje 1.6s .4s both}#escena .pieza .p{display:block;width:100%;height:100%}#escena .pieza svg{width:100%!important;height:100%!important}'+
 '#escena figure svg,#escena .pieza .p{animation:esc-flota 3s ease-in-out infinite}@keyframes esc-flota{50%{transform:translateY(-10px)}}#escena .avance{opacity:.75;font-size:.9rem}#escena button:disabled{opacity:.4}'+
 '.auto{display:block;margin:6px 0;cursor:pointer}@keyframes esc-cae{from{opacity:0;transform:translateY(-40px)}}@keyframes esc-zoom{from{opacity:0;transform:scale(.2) rotate(-20deg)}70%{transform:scale(1.12)}}@keyframes esc-caido{to{opacity:.4;filter:grayscale(1);transform:translateY(12px)}}'+
 '@keyframes esc-viaje{from{opacity:0;transform:translateX(-140%) scale(.3) rotate(-360deg)}55%{opacity:1;transform:translateY(-35%) scale(1.3)}}@media(prefers-reduced-motion:reduce){#escena *{animation:none!important}}';
css.textContent+='#torneo .mandos2{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin:12px 0}#torneo .mandos2 .t{flex:none;width:auto;margin:0}#torneo #t-estado{margin:0 0 0 auto;font-size:.85rem;opacity:.75}#torneo .mandos2 .auto{margin:0 0 0 4px}'+
 '.auto{display:inline-flex!important;align-items:center;gap:8px;font-size:.85rem}.auto input{appearance:none;width:36px!important;height:20px;margin:0;border-radius:20px;border:1px solid #8a76ad;background:#2a2338;position:relative;cursor:pointer;flex:none}.auto input::after{content:"";position:absolute;top:2px;left:2px;width:14px;height:14px;border-radius:50%;background:#cfc6e0;transition:left .15s}.auto input:checked{background:#e8a317;border-color:#e8a317}.auto input:checked::after{left:18px;background:#15101f}.auto input:focus-visible{outline:2px solid var(--ac);outline-offset:2px}'+
 '#torneo .acordeon{border:1px solid var(--linea);border-radius:10px;padding:0 12px}#torneo summary{display:flex;justify-content:space-between;align-items:center;list-style:none;cursor:pointer;padding:10px 0;font-weight:700;outline:none}#torneo summary::-webkit-details-marker{display:none}#torneo summary::after{content:"▾";opacity:.6}#torneo [open]>summary::after{content:"▴"}#torneo .acordeon:has(summary:focus-visible){border-color:var(--ac)}'+
 '#torneo .acordeon ul{list-style:none;margin:0;padding:0 0 8px;max-height:18rem;overflow-y:auto;scroll-behavior:smooth;scrollbar-width:thin;scrollbar-color:#665386 transparent}#torneo .acordeon li{display:flex;align-items:center;gap:10px;margin:0;padding:7px 8px;border-top:1px solid var(--linea);border-left:3px solid transparent}#torneo li>span:nth-child(2){flex:1}'+
 '#torneo li.botin{--e:#e8a317}#torneo li.herencia{--e:#9d8cff}#torneo li.resultado{--e:#8fb8a0}#torneo li.nuevo{border-left-color:var(--e);background:color-mix(in srgb,var(--e) 8%,transparent)}#torneo .tipo{flex:none;width:6rem;text-align:center;font-size:.72rem;font-weight:700;border-radius:20px;padding:2px 0;border:1px solid var(--e);background:color-mix(in srgb,var(--e) 18%,transparent)}#torneo .pts{flex:none;font-size:.75rem;white-space:nowrap;border-radius:20px;padding:2px 9px;background:var(--linea)}';
css.textContent+='#torneo .bandos-t{display:grid;grid-template-columns:1fr auto 1fr;gap:10px;align-items:center}#torneo .b1{--g:#e8a317}#torneo .b2{--g:#9d8cff}#torneo .bando{border:2px solid var(--g);border-radius:14px;padding:8px;background:color-mix(in srgb,var(--g) 14%,transparent)}#torneo #plantel .bando h3{color:var(--g);opacity:1}#torneo .puestos{display:grid;grid-template-columns:1fr 1fr;gap:8px}'+
 '#torneo .ficha,#torneo .hueco{position:relative;box-sizing:border-box;min-height:104px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;border-radius:10px;font:inherit;font-size:.8rem;color:inherit}#torneo .ficha{border:1px solid var(--g);background:var(--card);cursor:pointer}#torneo .ficha i{position:absolute;top:3px;right:7px;font-style:normal;opacity:.6}#torneo .hueco{border:2px dashed var(--g);opacity:.45}'+
 '#torneo #plantel svg.escudo{width:52px;height:60px}#torneo .contra{font:600 2rem "Grenze Gotisch",serif}#torneo .banca{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0}#torneo .suplente{display:flex;flex-direction:column;align-items:center;gap:4px;padding:8px;border:1px solid var(--linea);border-radius:10px;font-size:.8rem}#torneo .suplente>div{display:flex;gap:4px}#torneo .suplente button{min-height:32px;border:1px solid var(--g);border-radius:8px;background:color-mix(in srgb,var(--g) 18%,transparent);color:inherit;font:inherit;font-size:.75rem;cursor:pointer}#torneo button:disabled{opacity:.35;cursor:default}'+
 '@media(max-width:600px){#torneo .bandos-t{grid-template-columns:1fr}#torneo .contra{text-align:center}}';
document.head.append(css);
const arena=document.getElementById('torneo'),dlg=arena||document.createElement('dialog');if(!arena){dlg.id='torneo';document.body.append(dlg)}
const estado=t=>{const av=escena_.querySelector('.avance');if(av&&!puerta)av.textContent=t;const n=dlg.querySelector('#t-estado');if(n)n.textContent=t};
const escudo=id=>ESCUDOS[id].mini;
/* elección de bandos: 0 banquillo, 1 veteranos, 2 retadores */
let equipos=null;
const enBando=j=>ids().filter(v=>equipos[v]==j),listos=()=>enBando(1).length==4&&enBando(2).length==4;
function plantel(){
 equipos??=Object.fromEntries(ids().map((v,i)=>[v,i<4?1:i<8?2:0]));
 const grupo=j=>{const l=enBando(j);return`<div class="bando b${j}"><h3>${BANDO[j-1]} <small>${l.length}/4</small></h3><div class="puestos">${[0,1,2,3].map(i=>{const v=l[i];
   return v?`<button type="button" class="ficha" data-mv="${v}" data-to="0" aria-label="Sacar a ${nombre(v)} de ${BANDO[j-1]}">${ESCUDOS[v].svg}<span>${nombre(v)}</span><i aria-hidden="true">✕</i></button>`:'<div class="hueco">Libre</div>'}).join('')}</div></div>`};
 const banca=enBando(0);
 return`<div class="bandos-t">${grupo(1)}<b class="contra" aria-hidden="true">VS</b>${grupo(2)}</div>
  <h3>Banquillo</h3><div class="banca">${banca.length?banca.map(v=>`<div class="suplente">${ESCUDOS[v].svg}<span>${nombre(v)}</span><div>${[1,2].map(j=>`<button type="button" class="b${j}" data-mv="${v}" data-to="${j}" ${enBando(j).length<4?'':'disabled'} aria-label="Pasar ${nombre(v)} a ${BANDO[j-1]}">+ ${BANDO[j-1]}</button>`).join('')}</div></div>`).join(''):'<p>No queda nadie fuera.</p>'}</div>
  <button type="button" class="t" data-sortear>🎲 Sortear bandos</button>`;
}
function elegirBando(b){
 if(b.dataset.mv)equipos[b.dataset.mv]=+b.dataset.to;
 else{const l=ids().sort(()=>Math.random()-.5);l.forEach((v,i)=>equipos[v]=i<4?1:i<8?2:0)}
 dlg.querySelector('#plantel').innerHTML=plantel();
 dlg.querySelector('[data-a="crear"]').disabled=!listos();
 estado(listos()?'':'Cada bando necesita 4 ejércitos. Toca uno para sacarlo.');
}
function pintar(){
 if(!T){dlg.innerHTML=`<h2>🏆 Torneo</h2><p>Elige 4 veteranos y 4 retadores.</p>
  <div id="plantel">${plantel()}</div>
  <label class="lin"><span>Partidas por duelo</span><input id="t-partidas" type="number" min="2" value="44"></label>
  <label class="lin"><span>Partidas de prueba por pieza</span><input id="t-pruebas" type="number" min="2" value="24"></label>
  <label class="lin"><span>Nivel de la IA</span><select id="t-nivel"><option value="1">Fácil (rápido)</option><option value="2">Media (lento)</option></select></label>
  <p id="t-estado" role="status"></p><button type="button" class="t main" data-a="crear">Empezar</button> ${arena?'':'<button type="button" class="t" data-a="cerrar">Cerrar</button>'}`;return}
 const fin=T.ronda.length==1;
 dlg.innerHTML=`<h2>🏆 Torneo</h2><div class="llaves">${llaves()}</div>
  <div class="mandos2">${fin?'':`<button type="button" class="t main" data-a="${corriendo?'pausa':'seguir'}">${corriendo?'⏸ Pausar':'▶ Continuar'}</button>`}<button type="button" class="t" data-a="nuevo">Nuevo torneo</button>${arena?'':'<button type="button" class="t" data-a="cerrar">Cerrar</button>'}${casilla()}
  <p id="t-estado" role="status">${fin?'Torneo terminado':corriendo?'Calculando…':'En pausa: el duelo a medias empieza de nuevo'}</p></div>
  <details class="acordeon"${abierto?' open':''}><summary>Botines y herencias</summary><ul>${T.log.map(registro).join('')}</ul></details>`;
 dlg.querySelector('.acordeon').ontoggle=e=>{abierto=e.target.open};
}
/* cuartos, semifinales, final y campeón; res guarda los duelos en ese orden */
function llaves(){
 const gana=i=>T.res[i]?.g,cruces=[[0,1],[2,3],[4,5],[6,7]].map(c=>c.map(i=>T.cuadro[i])),
 rondas=[['Cuartos',cruces],['Semifinales',[[gana(0),gana(1)],[gana(2),gana(3)]]],['Final',[[gana(4),gana(5)]]]];
 let n=0;
 const fila=(id,d,lado)=>{if(!id)return'<div class="eq vacio"><span>Por definir</span></div>';const e=T.ej[id];
  return`<div class="eq ${d?d.g==id?'gano':'perdio':''}" title="${BANDO[e.bando]}${e.ganadas.length?': ganó '+e.ganadas.map(t=>P[t][1]).join(', '):''}">${escudo(id)}<span>${nombre(id)}</span><b ${lado}>${d?d[id]:''}</b></div>`};
 return rondas.map(([titulo,l])=>`<section><h3>${titulo}</h3><div>${l.map(([x,y])=>{const k=n++,d=T.res[k],ya=!d&&corriendo&&k==T.res.length;
  return`<div class="cruce${ya?' vivo':''}">${fila(x,d,ya?'data-vivo="0"':'')}${fila(y,d,ya?'data-vivo="1"':'')}</div>`}).join('')}</div></section>`).join('')+
  `<section><h3>Campeón</h3><div><div class="cruce">${fila(gana(6))}</div></div></section>`;
}
function vivo(t,a,b){const n=dlg.querySelectorAll('[data-vivo]');if(n.length==2){n[0].textContent=a;n[1].textContent=b}}
let abierto=false;
/* cada anotación como fila con su etiqueta; los tres más recientes van resaltados */
function registro(t,i){
 const m=t.match(/^🏁 (.*?): ([\d.]+) a ([\d.]+)\. (.*)$/);
 let tipo='resultado',etiqueta='Resultado',texto=t,pts='';
 if(m){texto=`${m[1]}. ${m[4]}`;pts=`<b class="pts">${m[2].replace('.',',')} — ${m[3].replace('.',',')}</b>`}
 else if(t.startsWith('👑')){tipo='botin';etiqueta='👑 Campeón';texto=t.replace(/^👑 Campeón: /,'')}
 else{const h=t.match(/^(Botín|Herencia): (.*)$/);if(h){tipo=h[1]=='Botín'?'botin':'herencia';etiqueta=h[1];texto=h[2].replace(/ \((\d+(?:\.\d)?)\/(\d+)\)/,(x,a,b)=>{pts=`<b class="pts">${a.replace('.',',')} / ${b}</b>`;return''})}}
 return`<li class="${tipo}${i<3?' nuevo':''}"><span class="tipo">${etiqueta}</span><span>${texto}</span>${pts}</li>`;
}
function crear(){
 const q=s=>dlg.querySelector(s),b=[1,2].map(j=>enBando(j).sort(()=>Math.random()-.5));
 if(b[0].length!=4||b[1].length!=4)return estado(`Hay ${b[0].length} veteranos y ${b[1].length} retadores. Deben ser 4 y 4.`);
 const ej={};b.forEach((l,j)=>l.forEach(id=>ej[id]={id,bando:j,filas:[...EJERCITO[id]],mejoras:[],ganadas:[],fuera:false}));
 const par=v=>Math.max(2,Math.round(+v/2)*2||2);
 const cuadro=b[0].flatMap((v,i)=>[v,b[1][i]]);
 T={ej,cuadro,res:[],ronda:[...cuadro],hechos:[],log:[],partidas:par(q('#t-partidas').value),pruebas:par(q('#t-pruebas').value),nivel:+q('#t-nivel').value};
 guardar();correr();
}
dlg.onclick=e=>{const m=e.target.closest('[data-mv],[data-sortear]');if(m)return elegirBando(m);const a=e.target.closest('button')?.dataset.a;if(!a)return;
 if(a=='crear')crear();else if(a=='seguir')correr();else if(a=='pausa')pausar();else if(a=='cerrar')dlg.close();
 else if(a=='nuevo'&&e.target.textContent!='¿Borrar y empezar?')e.target.textContent='¿Borrar y empezar?';
 else{pausar();T=null;try{localStorage.removeItem(CLAVE)}catch(x){}pintar()}};
dlg.onclose=pausar;dlg.onchange=e=>{if('auto'in e.target.dataset)marcar(e.target.checked)};
const boton=document.createElement('button');boton.type='button';boton.className='t';boton.textContent='🏆 Torneo';
boton.onclick=()=>{clearTimeout(timer);if(duelo_())pausa=true;draw();pintar();dlg.showModal()};
const duelo_=()=>$('rival').value=='4';
if(arena)pintar();else document.querySelector('aside .row').append(boton);
})();
