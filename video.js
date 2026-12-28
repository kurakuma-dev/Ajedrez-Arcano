/* Video de la partida: copia el tablero a un canvas y lo graba. Cargar después de reproductor.js */
(()=>{
const bt=document.createElement('button'),msg=document.createElement('p');
bt.type='button';bt.className='t';bt.textContent='🎬 Descargar video';msg.setAttribute('role','status');
$('rep').append(bt,msg);
const PROPS=['fill','fill-opacity','fill-rule','stroke','stroke-width','stroke-opacity','stroke-linecap','stroke-linejoin','stroke-dasharray','opacity','paint-order','display','visibility','stroke-dashoffset','font-size','font-family','text-anchor'];
const imagenes=new Map();
const estilo=n=>{const c=getComputedStyle(n);return PROPS.map(k=>k+':'+c.getPropertyValue(k)).join(';')+(c.transform!='none'?`;transform:${c.transform};transform-origin:${c.transformOrigin}`:'')};
async function imagen(svg){
 const copia=svg.cloneNode(true),orig=svg.querySelectorAll('*'),nuevos=copia.querySelectorAll('*');
 orig.forEach((n,i)=>nuevos[i].setAttribute('style',estilo(n)));
 copia.setAttribute('style',estilo(svg));copia.setAttribute('width',200);copia.setAttribute('height',200);copia.setAttribute('xmlns','http://www.w3.org/2000/svg');
 /* degradados o símbolos definidos fuera de la pieza */
 for(const[,id]of copia.outerHTML.matchAll(/(?:url\((?:&quot;|")?#|href="#)([\w-]+)/g)){const d=document.getElementById(id);
  if(d&&!copia.querySelector('#'+CSS.escape(id))){const defs=document.createElementNS('http://www.w3.org/2000/svg','defs');defs.append(d.cloneNode(true));copia.prepend(defs)}}
 const src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(new XMLSerializer().serializeToString(copia));
 if(!imagenes.has(src)){const img=new Image();img.src=src;await img.decode().catch(()=>{});imagenes.set(src,img)}
 return imagenes.get(src);
}
const piezas=new Map();
async function foto(){
 const casillas=[];
 for(const q of $('board').querySelectorAll('.sq')){
  const r=q.getBoundingClientRect(),p=q.querySelector('.p'),svg=p?.querySelector('svg');let pieza=null;
  if(svg){const s=svg.getBoundingClientRect();const clave=p.className+svg.outerHTML;if(!piezas.has(clave))piezas.set(clave,await imagen(svg));pieza={img:piezas.get(clave),x:(s.left-r.left)/r.width,y:(s.top-r.top)/r.height,w:s.width/r.width,h:s.height/r.height,filtro:getComputedStyle(svg).filter}}
  else if(p)pieza={txt:p.textContent,color:getComputedStyle(p).color};
  casillas.push({fondo:getComputedStyle(q).backgroundColor,ultima:q.matches('.from,.last'),pieza,tags:[...q.querySelectorAll('.tag')].map(t=>t.textContent).join(' '),bd:q.style.borderRight,bb:q.style.borderBottom});
 }
 return casillas;
}
const T=90;
/* alto del video y posición del tablero: cambian en vertical */
let ARRIBA=80,ALTO=880,vertical=false;
function pieza(c,p,x,y){
 if(!p)return;
 if(p.img){c.filter=p.filtro&&p.filtro!='none'?p.filtro:'none';c.drawImage(p.img,x+p.x*T,y+p.y*T,p.w*T,p.h*T);c.filter='none'}
 else{c.fillStyle=p.color;c.font=T*.7+'px serif';c.textAlign='center';c.textBaseline='middle';c.fillText(p.txt,x+T/2,y+T/2)}
}
const xy=i=>[i%8*T,ARRIBA+(i>>3)*T];
/* k va de 0 a 1 mientras la pieza se desliza */
function cuadro(c,antes,ahora,m,k,titulo,pie){
 const desliza=m&&k<1&&m.f!=m.to&&!m.swap&&!m.ranged&&antes[m.f].pieza,base=desliza?antes:ahora;
 c.fillStyle='#050308';c.fillRect(0,0,720,ALTO);if(arte)c.drawImage(arte,0,0);
 base.forEach((q,i)=>{const[x,y]=xy(i);c.fillStyle=q.fondo;c.fillRect(x,y,T,T);
  if(q.ultima){c.fillStyle='#ffd23f77';c.fillRect(x,y,T,T)}
  if(!(desliza&&i==m.f))pieza(c,q.pieza,x,y);
  c.fillStyle='#ff3b5c';if(q.bd)c.fillRect(x+T-4,y,4,T);if(q.bb)c.fillRect(x,y+T-4,T,4);
  if(q.tags){c.font='bold 16px system-ui';c.textAlign='left';c.textBaseline='bottom';c.lineWidth=4;c.strokeStyle='#000';c.strokeText(q.tags,x+3,y+T-3);c.fillStyle='#fff';c.fillText(q.tags,x+3,y+T-3)}});
 if(desliza){const[a,b]=xy(m.f),[x,y]=xy(m.to),e=k*k*(3-2*k);pieza(c,antes[m.f].pieza,a+(x-a)*e,b+(y-b)*e)}
 c.fillStyle='#fff';c.textAlign='center';c.textBaseline='middle';
 if(!vertical){c.font='600 30px system-ui';c.fillText(titulo,360,40,690);c.font='26px system-ui';c.fillText(pie,360,840,690);return}
 const color=v=>getComputedStyle(document.documentElement).getPropertyValue(v).trim()||'#fff',ejercito=id=>$(id).selectedOptions[0].text;
 c.font="600 54px 'Grenze Gotisch',serif";c.fillText('Ajedrez Arcano',360,120,690);
 c.font='700 38px system-ui';c.fillStyle='#fff';c.fillStyle=color('--rival');c.fillText(ejercito('foe'),360,ARRIBA-45,690);
 c.fillStyle='#fff';c.fillStyle=color('--ac');c.fillText(ejercito('mode'),360,ARRIBA+765,690);
 c.fillStyle='#fff';c.font='28px system-ui';c.fillText(pie,360,ARRIBA+840,640);
}
/* valor de un <animate> del juego en el segundo t */
function smil(a,t){
 const ini=parseFloat(a.getAttribute('begin')||0),dur=parseFloat(a.getAttribute('dur')),v=a.getAttribute('values')?.split(';').map(Number)||[+a.getAttribute('from'),+a.getAttribute('to')];
 if(t<ini||(t>ini+dur&&a.getAttribute('fill')!='freeze'))return null;
 const k=Math.min(1,(t-ini)/dur),kt=a.getAttribute('keyTimes')?.split(';').map(Number)||v.map((_,i)=>i/(v.length-1));
 let i=0;while(i<kt.length-2&&k>kt[i+1])i++;
 return v[i]+(v[i+1]-v[i])*Math.min(1,(k-kt[i])/(kt[i+1]-kt[i]||1));
}
/* la capa de flechas y casillas del juego, congelada en el milisegundo ms */
async function efecto(capa,ms){
 capa.getAnimations({subtree:true}).forEach(a=>{a.pause();a.currentTime=ms});
 const svg=capa.querySelector('svg'),copia=svg.cloneNode(true),orig=[...svg.querySelectorAll('*')],nuevos=[...copia.querySelectorAll('*')];
 orig.forEach((n,i)=>nuevos[i].setAttribute('style',estilo(n)));
 orig.forEach((n,i)=>{const padre=nuevos[i].parentNode;
  if(n.tagName=='animate'){const k=n.getAttribute('attributeName'),v=smil(n,ms/1000);
   if(k=='opacity')padre.style.opacity=v??1;else if(v!=null)padre.setAttribute(k,v)}
  else if(n.tagName=='animateMotion'){const ruta=document.createElementNS('http://www.w3.org/2000/svg','path');ruta.setAttribute('d',n.getAttribute('path'));
   const q=ruta.getPointAtLength(ruta.getTotalLength()*Math.min(1,ms/1000/parseFloat(n.getAttribute('dur'))));padre.setAttribute('transform',`translate(${q.x} ${q.y})`)}});
 copia.querySelectorAll('animate,animateMotion').forEach(n=>n.remove());
 copia.setAttribute('style','fill:none;overflow:visible');copia.setAttribute('width',720);copia.setAttribute('height',720);copia.setAttribute('xmlns','http://www.w3.org/2000/svg');
 const img=new Image();img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(new XMLSerializer().serializeToString(copia));
 await img.decode().catch(()=>{});
 return{img,alfa:+getComputedStyle(capa).opacity};
}
/* cartel con el nombre de la habilidad y lo que pasó */
function cartel(c,b){
 const lineas=[];
 [...b.childNodes].forEach(n=>{const texto=n.textContent.trim();if(!texto)return;
  const titulo=n.nodeName=='B',fuente=titulo?"600 38px 'Grenze Gotisch',serif":'24px system-ui';c.font=fuente;let l='';
  for(const p of texto.split(/\s+/)){if(l&&c.measureText(l+' '+p).width>670){lineas.push([l,fuente,titulo]);l=p}else l=l?l+' '+p:p}
  lineas.push([l,fuente,titulo])});
 const alto=lineas.reduce((a,l)=>a+(l[2]?46:32),24),y0=ARRIBA+720*(b.classList.contains('abajo')?.75:.25)-alto/2;
 c.fillStyle='#161320f2';c.fillRect(0,y0,720,alto);
 c.fillStyle=getComputedStyle(b).borderTopColor;c.fillRect(0,y0,720,4);c.fillRect(0,y0+alto-4,720,4);
 c.fillStyle='#f6eedc';c.textAlign='center';c.textBaseline='middle';let y=y0+12;
 for(const[l,fuente,titulo]of lineas){const h=titulo?46:32;c.font=fuente;c.fillText(l,360,y+h/2,690);y+=h}
}
/* los mismos tonos de sound(), en una pista completa */
const NOTAS={move:[220],cap:[160,90],up:[440,554,659],skill:[520,390,620]},HZ=48000;
async function pista(sonidos,segundos){
 const a=new OfflineAudioContext(1,Math.ceil(segundos*HZ),HZ);
 for(const[k,cuando]of sonidos.filter(x=>Array.isArray(x[0]))){const[frec,dur,tipo,vol]=k,o=a.createOscillator(),g=a.createGain();
  o.type=tipo;o.frequency.setValueAtTime(frec,cuando);o.frequency.exponentialRampToValueAtTime(frec*.6,cuando+dur);
  g.gain.setValueAtTime(vol*2,cuando);g.gain.exponentialRampToValueAtTime(.001,cuando+dur);o.connect(g).connect(a.destination);o.start(cuando);o.stop(cuando+dur)}
 for(const[k,cuando]of sonidos.filter(x=>!Array.isArray(x[0])))NOTAS[k].forEach((f,n)=>{const o=a.createOscillator(),g=a.createGain(),t=cuando+n*.07;
  o.type=k=='cap'?'square':k=='skill'?'triangle':'sine';o.frequency.value=f;g.gain.setValueAtTime(.2,t);g.gain.exponentialRampToValueAtTime(.001,t+.12);o.connect(g).connect(a.destination);o.start(t);o.stop(t+.13)});
 return(await a.startRendering()).getChannelData(0);
}
async function codecAudio(){
 if(!window.AudioEncoder)return;
 for(const[codec,tipo]of[['mp4a.40.2','aac'],['opus','opus']]){const config={codec,sampleRate:HZ,numberOfChannels:1,bitrate:128000};
  if((await AudioEncoder.isConfigSupported(config)).supported)return{config,tipo}}
}
/* entrada (la de intro.js) y cierre del video */
const COLOR={cyber:'#4fd8c4',kitchen:'#e06a45',mafia:'#c4324c',bugs:'#7fbf4a',pirates:'#4aa3e0'},K=2;
const tramo=(t,ini,dur)=>Math.max(0,Math.min(1,(t-ini)/dur));
async function escudo(id){const img=new Image();
 img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(ESCUDOS[id].svg.replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" width="240" height="280" '));
 await img.decode().catch(()=>{});return img}
function sello(c,img,id,x,y,w,abre,alfa){
 if(alfa<=0||abre<=0)return;
 c.save();c.globalAlpha=alfa;c.beginPath();c.rect(x-w,y-w,2*w*abre,2*w);c.clip();
 c.shadowColor=COLOR[id]||'#d9a94a';c.shadowBlur=30;c.drawImage(img,x-w/2,y-w*7/12,w,w*7/6);c.restore();
}
function banda(c,y,lineas,alfa){
 c.save();c.globalAlpha=alfa;const alto=lineas.length*52+28;
 c.fillStyle='#161320f2';c.fillRect(0,y-alto/2,720,alto);c.fillStyle='#d9a94a';c.fillRect(0,y-alto/2,720,4);c.fillRect(0,y+alto/2-4,720,4);
 c.textAlign='center';c.textBaseline='middle';
 lineas.forEach((l,i)=>{c.font=i?'28px system-ui':"600 42px 'Grenze Gotisch',serif";c.fillStyle='#f6eedc';c.fillText(l,360,y-alto/2+40+i*52,680)});c.restore();
}
/* escenario de los dos ejércitos: blancas a la izquierda, negras a la derecha, sobre negro */
let arte=null;
const CARPETA={cyber:'cyber',kitchen:'cocina',mafia:'mafia',bugs:'insectos',pirates:'piratas',circo:'circo',sports:'sports',cold:'cold',billar:'billar',egipto:'egipto',opera:'opera'};
/* se cargan como datos para que el canvas pueda exportarse; si no se puede, queda solo el color */
async function dibujo(ruta){try{
 const r=await fetch(ruta);if(!r.ok)return;let t=await r.text();
 const v=t.match(/viewBox="\s*\S+[\s,]+\S+[\s,]+([\d.]+)[\s,]+([\d.]+)/);
 if(v)t=t.replace(/<svg\b[^>]*>/,m=>m.replace(/\s(width|height)="[^"]*"/g,'').replace('<svg',`<svg width="${v[1]}" height="${v[2]}"`));
 const img=new Image();img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(t);await img.decode();return img}catch(e){}}
async function escenario([w,b]){
 const nuevo=()=>{const l=document.createElement('canvas');l.width=720;l.height=ALTO;return l},todo=nuevo(),c=todo.getContext('2d');
 c.fillStyle='#050308';c.fillRect(0,0,720,ALTO);
 for(const[ej,v,izq]of[[w,'--ac',true],[b,'--rival',false]]){
  const media=nuevo(),m=media.getContext('2d'),d=CARPETA[ej];
  m.fillStyle='#050308';m.fillRect(0,0,720,ALTO);m.globalAlpha=.08;m.fillStyle=getComputedStyle(document.documentElement).getPropertyValue(v).trim()||'#888';m.fillRect(0,0,720,ALTO);
  if(d){const[f,o,su,col]=await Promise.all([d=='cocina'?'':'fondo','circulo','suelo',izq?'decor-izq':'decor-der'].map(n=>n&&dibujo(`img/${d}/${n}.svg`)));
   const cubrir=(i,y,h,a)=>{if(!i)return;const k=Math.max(720/i.width,h/i.height);m.save();m.beginPath();m.rect(0,y,720,h);m.clip();m.globalAlpha=a;m.drawImage(i,360-i.width*k/2,y+h-i.height*k,i.width*k,i.height*k);m.restore()};
   cubrir(f,0,ALTO*.66,.8);
   if(o){m.globalAlpha=.6;m.drawImage(o,0,ALTO/2-360,720,720)}
   cubrir(su,ALTO*.64,ALTO*.36,.85);
   if(col){const k=Math.min(170/col.width,ALTO*.8/col.height);m.globalAlpha=.95;m.drawImage(col,izq?0:720-col.width*k,ALTO-col.height*k,col.width*k,col.height*k)}}
  const g=m.createLinearGradient(302,0,418,0);g.addColorStop(0,izq?'#000':'#0000');g.addColorStop(1,izq?'#0000':'#000');
  m.globalAlpha=1;m.globalCompositeOperation='destination-in';m.fillStyle=g;m.fillRect(0,0,720,ALTO);
  c.globalCompositeOperation='lighter';c.drawImage(media,0,0);
 }
 return todo;
}
/* t en milisegundos */
function entrada(c,foto,t,titulo,pie,[iw,ib],[w,b]){
 cuadro(c,foto,foto.map(q=>({...q,pieza:null})),null,1,titulo,pie);
 const rival=w==b?0:180*K,telon=1-tramo(t,250,450);
 if(telon&&arte){c.globalAlpha=telon;c.drawImage(arte,0,0);c.fillStyle='#f6eedc';c.textAlign='center';c.textBaseline='middle';c.font="600 72px 'Grenze Gotisch',serif";c.fillText('Ajedrez Arcano',360,ALTO/2,680);c.globalAlpha=1}
 foto.forEach((q,i)=>{if(!q.pieza)return;const[x,y]=xy(i),fila=i>>3,col=i%8,peon=fila==1||fila==6;
  const v=tramo(t,(250+(peon?0:150)+(peon?col:[0,1,2,4,6,5,3,1][col])*40)*K+(fila<2?rival:0),260*K);if(!v)return;
  const dy=v<.7?-.7+.76*v/.7:.06*(1-v)/.3;c.globalAlpha=Math.min(1,v/.7);pieza(c,q.pieza,x,y+dy*T);c.globalAlpha=1});
 const s=tramo(t,850*K,1600*K),alfa=s<.88?1:(1-s)/.12;
 if(s){sello(c,iw,w,360,ARRIBA+590,170,Math.min(1,s/.2),alfa);sello(c,ib,b,360,ARRIBA+130,170,Math.min(1,s/.2),alfa)}
 const n=tramo(t,1250*K,1200*K),nom=id=>$(id).selectedOptions[0].text;
 if(n&&n<1)banda(c,ARRIBA+360,[`${nom('mode')} vs. ${nom('foe')}`,'Juegan las blancas'],Math.min(1,n/.15,(1-n)/.18));
}
function cierre(c,foto,t,titulo,[iw,ib],[w,b],fin){
 cuadro(c,foto,foto,null,1,titulo,'Fin de la partida');
 const v=tramo(t,0,600),gana=fin.includes('Ganan las blancas')?'w':fin.includes('Ganan las negras')?'b':'';
 c.globalAlpha=v;if(arte)c.drawImage(arte,0,0);else{c.fillStyle='#07040d';c.fillRect(0,0,720,ALTO)}c.globalAlpha=1;
 if(gana){const id=gana=='w'?w:b;sello(c,gana=='w'?iw:ib,id,360,ARRIBA+240,250*(.8+.2*v),1,v);
  banda(c,ARRIBA+530,[`Ganan las ${gana=='w'?'blancas':'negras'}`,$(gana=='w'?'mode':'foe').selectedOptions[0].text,ESCUDOS[id].lema],v)}
 else{sello(c,iw,w,230,ARRIBA+240,180,1,v);sello(c,ib,b,490,ARRIBA+240,180,1,v);
  banda(c,ARRIBA+530,fin?['Tablas',fin.replace(/^Tablas:?\s*/,'')||' ']:['Fin de la partida'],v)}
}
const espera=ms=>new Promise(r=>setTimeout(r,ms));
const resumen=bt.cloneNode();resumen.textContent='⭐ Mejores momentos';bt.after(resumen);
/* capturas, habilidades, subidas de nivel, coronaciones, jaques y la última jugada */
const destacada=(i,n)=>i==n||REP.sonido(i)!='move'||/[+#†=]/.test(REP.jugada(i).anota.x);
const opcion=document.createElement('label');opcion.innerHTML='<input type="checkbox"> Video vertical (9:16)';resumen.after(opcion);
/* pantalla de espera con las animaciones del torneo y vista previa del video */
let cancelar=false,pintado=0;
const canal=new MessageChannel();let seguir;canal.port1.onmessage=()=>seguir();
const respiro=async()=>{if(performance.now()-pintado<100)return;await new Promise(r=>{seguir=r;canal.port2.postMessage(0)});pintado=performance.now()};
const sala=document.createElement('dialog');sala.id='espera';sala.setAttribute('aria-label','Creando el video');document.body.append(sala);
const hoja=document.createElement('style');
hoja.textContent=`#espera{box-sizing:border-box;width:100vw;height:100dvh;max-width:none;max-height:none;margin:0;border:0;padding:16px;background:radial-gradient(circle,#3a2a5e,#0d0b12 70%);color:#f6eedc;text-align:center}#espera{background:#050308}#espera h2,#espera p{text-shadow:0 2px 6px #000}
#espera[open]{display:flex;flex-direction:column;align-items:center;justify-content:safe center;gap:10px;overflow:auto}
#espera h2{font:600 clamp(1.8rem,6vw,3rem) "Grenze Gotisch",serif;margin:0;color:#ffd23f;animation:esc-cae .6s both}#espera p{margin:0;max-width:34rem}
#espera .viaje{display:flex;align-items:center;justify-content:center;gap:clamp(8px,4vw,40px)}#espera figure{margin:0;animation:esc-zoom .7s both}
#espera figure svg{width:clamp(60px,14vw,120px);height:auto;animation:esc-flota 3s ease-in-out infinite}#espera .gana svg{filter:drop-shadow(0 0 28px #ffd23f);width:clamp(100px,24vw,180px)}#espera .caido{animation:esc-caido 1.2s .3s both}
#espera .previa canvas{max-height:34vh;max-width:40vw;border:2px solid #ffd23f;border-radius:12px}
#espera .pieza{width:clamp(56px,12vw,90px);aspect-ratio:1;margin:auto;animation:esc-viaje 1.6s both}#espera .pieza .p{display:block;width:100%;height:100%}#espera .pieza svg{width:100%!important;height:100%!important}
#espera .dato{min-height:11em}#espera progress{width:min(24rem,80vw);accent-color:#ffd23f}#espera button{flex:none;min-width:12rem}
@keyframes esc-flota{50%{transform:translateY(-10px)}}@keyframes esc-cae{from{opacity:0;transform:translateY(-40px)}}@keyframes esc-zoom{from{opacity:0;transform:scale(.2) rotate(-20deg)}70%{transform:scale(1.12)}}
@keyframes esc-caido{to{opacity:.4;filter:grayscale(1);transform:translateY(12px)}}@keyframes esc-viaje{from{opacity:0;transform:translateX(-140%) scale(.3) rotate(-360deg)}55%{opacity:1;transform:translateY(-20%) scale(1.3)}}
@media(prefers-reduced-motion:reduce){#espera *{animation:none!important}}`;
document.head.append(hoja);
let carrusel;
const emblema=(id,clase='')=>`<figure class="${clase}">${ESCUDOS[id].svg}</figure>`;
function abrirSala(lienzo){
 const w=$('mode').value,b=$('foe').value;
 const piezas=[[w,'w'],[b,'b']].flatMap(([e,c])=>[...new Set(EJERCITO[e].join(''))].map(t=>[t,c]));
 sala.innerHTML=`<h2>Preparando tu video</h2><div class="viaje">${emblema(w)}<div class="previa"></div>${emblema(b)}</div>
 <progress max="1" aria-label="Avance del video"></progress><p class="avance" role="status"></p><div class="dato"></div><button type="button" class="t">Cancelar</button>`;
 sala.querySelector('.previa').append(lienzo);
 const deco=document.querySelector('.tema-deco');if(deco)sala.prepend(deco.cloneNode(true));
 sala.querySelector('button').onclick=()=>{if(carrusel){cancelar=true}else sala.close()};
 let n=Math.random()*piezas.length|0;
 const mostrarPieza=()=>{const[t,c]=piezas[n++%piezas.length];sala.querySelector('.dato').innerHTML=`<div class="pieza"><span class="p ${c}">${CL[t+c]||P[t][0]}</span></div><p><b>${P[t][1]}.</b> ${P[t][2]}</p>`};
 mostrarPieza();clearInterval(carrusel);carrusel=setInterval(mostrarPieza,4500);
 sala.showModal();
}
sala.oncancel=e=>{if(carrusel){e.preventDefault();cancelar=true}};
function avanceSala(texto,parte){sala.querySelector('.avance').textContent=texto;if(parte!=null)sala.querySelector('progress').value=parte}
function cerrarSala(texto,gana){
 clearInterval(carrusel);carrusel=null;if(!sala.open)return;
 if(cancelar){sala.close();return}
 const w=$('mode').value,b=$('foe').value;
 sala.querySelector('h2').textContent=texto.startsWith('Video')?'¡Video listo!':'Algo falló';
 sala.querySelector('.viaje').innerHTML=gana?emblema(gana=='w'?w:b,'gana')+emblema(gana=='w'?b:w,'caido'):emblema(w)+emblema(b);
 sala.querySelector('.dato').innerHTML='';sala.querySelector('progress').hidden=true;avanceSala(texto);
 sala.querySelector('button').textContent='Cerrar';if(texto.startsWith('Video'))sound('up');
}
const breveBt=bt.cloneNode();breveBt.textContent='📱 Video corto vertical';resumen.after(breveBt);
/* los 8 momentos más fuertes: final, mate, eliminaciones múltiples, coronación, habilidades y capturas */
const fuerza=(i,n)=>{const x=REP.jugada(i).anota.x,s=REP.sonido(i);
 return(i==n?1000:0)+(x.includes('#')?500:0)+10*+(x.match(/†(\d+)/)?.[1]||0)+(x.includes('=')?15:0)+(s=='skill'||s=='up'?5:s=='cap'?3:0)+(x.includes('+')?2:0)};
const crear=async(corto,breve)=>{
 const n=REP.total();
 if(!n){msg.textContent='Primero carga una partida.';return}
 if(!window.VideoEncoder||!window.Mp4Muxer){msg.textContent=window.Mp4Muxer?'Este navegador no puede crear el video. Prueba con Chrome actualizado, abriendo el juego por https o localhost.':'Falta el archivo mp4-muxer.js junto al reproductor.';return}
 cancelar=false;arte=null;
 vertical=breve||opcion.firstChild.checked;ARRIBA=vertical?270:80;ALTO=vertical?1280:880;
 const volver=REP.pos(),ritmo=+$('rep-vel').value,controles=$('rep').querySelectorAll('button,input,select,textarea');
 REP.parar();controles.forEach(e=>e.disabled=true);
 try{
  msg.textContent='Preparando el tablero…';
  piezas.clear();imagenes.clear();abrirSala(document.createElement('canvas'));sala.querySelector('.previa canvas').hidden=true;
  const fotos=[];for(let i=0;i<=n;i++){if(cancelar)throw Error('cancelado');avanceSala('Preparando el tablero…',i/n*.1);await respiro();REP.ir(i);fotos.push(await foto())}
  const lienzo=document.createElement('canvas');lienzo.width=720;sala.querySelector('.previa').replaceChildren(lienzo);lienzo.height=ALTO;const c=lienzo.getContext('2d');
  const titulo=$('mode').selectedOptions[0].text+' vs '+$('foe').selectedOptions[0].text;
  /* MP4 construido fotograma a fotograma: no depende del reloj ni de la pestaña */
  const FPS=30;let elegido;
  for(const[codec,tipo]of[['avc1.4d001f','avc'],['avc1.42001f','avc'],['vp09.00.31.08','vp9']]){
   const config={codec,width:720,height:ALTO,bitrate:3e6,framerate:FPS};
   if((await VideoEncoder.isConfigSupported(config)).supported){elegido={config,tipo};break}}
  if(!elegido)throw Error('el navegador no tiene un codificador compatible.');
  const audio=await codecAudio(),sonidos=[];
  const salida=new Mp4Muxer.ArrayBufferTarget(),mp4=new Mp4Muxer.Muxer({target:salida,video:{codec:elegido.tipo,width:720,height:ALTO},...(audio&&{audio:{codec:audio.tipo,sampleRate:HZ,numberOfChannels:1}}),fastStart:'in-memory'});
  let fallo,num=0,clavar=0;
  const cod=new VideoEncoder({output:(trozo,meta)=>mp4.addVideoChunk(trozo,meta),error:e=>fallo=e});cod.configure(elegido.config);
  const mostrar=async(i,ms)=>{const j=i?REP.jugada(i):null,pie=j?`${Math.ceil(i/2)}. ${j.anota.x}  ${j.anota.nota}`:corto?'Mejores momentos':'';
   let capa,banner,fxImg;
   if(j){REP.ir(i-1);REP.ir(i,true);clearTimeout(fxTimer);clearTimeout(bannerTimer);
    capa=document.querySelector('.fx');banner=document.querySelector('.banner');if(capa||banner)ms=Math.max(ms,1900);sonidos.push([REP.sonido(i),num/FPS])}
   for(let k=0,total=Math.round(ms*FPS/1000),paso;k<total;k+=paso){
    paso=Math.min(total-k,k<9?1:capa&&k<57?2:15);
    if(cancelar)throw Error('cancelado');if(fallo)throw fallo;
    cuadro(c,fotos[Math.max(0,i-1)],fotos[i],j?.m,Math.min(1,k/9),titulo,pie);
    if(capa){if((k>=9||k%2==0)&&k*1000/FPS<=1900)fxImg=await efecto(capa,k*1000/FPS);
     if(k*1000/FPS<1900){c.globalAlpha=fxImg.alfa;c.drawImage(fxImg.img,0,ARRIBA,720,720);c.globalAlpha=1}}
    if(banner)cartel(c,banner);
    const f=new VideoFrame(lienzo,{timestamp:Math.round(num*1e6/FPS),duration:Math.round(paso*1e6/FPS)});
    cod.encode(f,{keyFrame:num>=clavar});if(num>=clavar)clavar=num+60;f.close();num+=paso;
    while(cod.encodeQueueSize>8&&!fallo)await espera(5);await respiro()}};
  const lista=[...Array(n).keys()].map(i=>i+1).filter(i=>!corto||destacada(i,n));
  if(breve)lista.splice(0,lista.length,...lista.sort((a,b)=>fuerza(b,n)-fuerza(a,n)).slice(0,8).sort((a,b)=>a-b));
  const prisa=breve?2:1; /* la entrada del video corto va al doble de velocidad */
  const ids=[$('mode').value,$('foe').value],imgs=await Promise.all(ids.map(escudo));arte=await escenario(ids);await document.fonts.load("600 40px 'Grenze Gotisch'").catch(()=>{});
  const emitir=async paso=>{if(cancelar)throw Error('cancelado');if(fallo)throw fallo;const f=new VideoFrame(lienzo,{timestamp:Math.round(num*1e6/FPS),duration:Math.round(paso*1e6/FPS)});
   cod.encode(f,{keyFrame:num>=clavar});if(num>=clavar)clavar=num+60;f.close();num+=paso;while(cod.encodeQueueSize>8&&!fallo)await espera(5);await respiro()};
  msg.textContent='Creando la entrada…';avanceSala(msg.textContent);
  sonidos.push([[130,.09,'triangle',.18],.62*K/prisa],[[660,.22,'sine',.07],.85*K/prisa],[[990,.18,'sine',.05],.85*K/prisa]);
  if(ids[0]!=ids[1])sonidos.push([[110,.09,'triangle',.18],.8*K/prisa]);
  for(let k=0;k<2650*K*FPS/1000/prisa;k++){entrada(c,fotos[0],k*1000*prisa/FPS,titulo,corto?'Mejores momentos':'',imgs,ids);await emitir(1)}
  for(const[h,i]of lista.entries()){msg.textContent=`Creando jugada ${h+1} de ${lista.length}…`;avanceSala(msg.textContent,.1+.85*h/lista.length);
   /* al saltar jugadas, primero se enseña cómo estaba el tablero */
   if(corto){limpiarFx();cuadro(c,fotos[i-1],fotos[i-1],null,1,titulo,`Momento ${h+1} de ${lista.length}`);
    const f=new VideoFrame(lienzo,{timestamp:Math.round(num*1e6/FPS),duration:Math.round(18*1e6/FPS)});cod.encode(f);f.close();num+=18}
   await mostrar(i,corto?Math.max(ritmo,1500):ritmo)}
  msg.textContent='Creando el final…';avanceSala(msg.textContent,.95);limpiarFx();REP.ir(n);const fin=S.over||'';
  cuadro(c,fotos[n],fotos[n],null,1,titulo,'');await emitir(24);
  sonidos.push(['up',num/FPS]);
  for(let k=0;k<18;k++){cierre(c,fotos[n],k*1000/FPS,titulo,imgs,ids,fin);await emitir(1)}
  cierre(c,fotos[n],600,titulo,imgs,ids,fin);for(let k=0;k<6;k++)await emitir(15);
  await cod.flush();if(cancelar)throw Error('cancelado');if(fallo)throw fallo;cod.close();
  if(audio){msg.textContent='Añadiendo los sonidos…';
   const datos=await pista(sonidos,num/FPS),ac=new AudioEncoder({output:(t,meta)=>mp4.addAudioChunk(t,meta),error:e=>fallo=e});ac.configure(audio.config);
   for(let i=0;i<datos.length;i+=4800){const trozo=datos.slice(i,i+4800),d=new AudioData({format:'f32-planar',sampleRate:HZ,numberOfFrames:trozo.length,numberOfChannels:1,timestamp:Math.round(i*1e6/HZ),data:trozo});ac.encode(d);d.close()}
   await ac.flush();if(cancelar)throw Error('cancelado');if(fallo)throw fallo;ac.close()}
  mp4.finalize();
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([salida.buffer],{type:'video/mp4'}));
  a.download=breve?'video-corto.mp4':corto?'mejores-momentos.mp4':'partida.mp4';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),60000);
  msg.textContent=`Video descargado: ${lista.length} jugadas, ${Math.round(num/FPS)} segundos${audio?'':', sin sonido (este navegador no puede codificar audio)'}.`;
 }catch(e){msg.textContent=cancelar?'Video cancelado.':'No se pudo crear el video: '+e.message}
 finally{controles.forEach(e=>e.disabled=false);REP.ir(n);const final=S.over||'';REP.ir(volver);
  cerrarSala(msg.textContent,final.includes('Ganan las blancas')?'w':final.includes('Ganan las negras')?'b':'')}
};
bt.onclick=()=>crear(false);resumen.onclick=()=>crear(true);breveBt.onclick=()=>crear(true,true);
})();
