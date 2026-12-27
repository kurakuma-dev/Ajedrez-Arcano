/* Modo prueba: una pieza cada vez, en un escenario preparado. Cargar después de juego.js */
(()=>{
/* [casilla de la pieza, aliados, rivales]. Casillas 0-63: 0 es a8 y 63 es h1 */
const BASE=[35,{49:'P'},{26:'P',28:'N',11:'B',32:'R'}],PEON=[43,{},{34:'P',36:'N',18:'B'}],
ESC={C:[35,{},{19:'N',33:'P'}],j:[35,{},{27:'N'}],d:[49,{},{42:'N',35:'B',28:'P'}],A:[43,{},{35:'N',36:'B'}],
t:[59,{},{51:'P',43:'N'}],a:[35,{37:'a'},{28:'N'}],H:[35,{},{34:'N',37:'B'}],z:[35,{},{27:'N',11:'B'}],s:[35,{},{27:'N',11:'B'}],
u:[35,{43:'P'},{10:'N'}],c:[35,{34:'N'},{17:'B'}],m:[35,{34:'P'},{11:'B'}],e:[35,{34:'P'},{17:'B'}],M:[35,{33:'N'},{26:'P'}],
f:[35,{17:'N'},{26:'P'}],
Y:[35,{},{18:'N'}],o:[35,{},{9:'P',19:'N'}],W:[35,{},{9:'P',19:'N'}],T:[35,{},{27:'R',26:'Q',28:'N'}],h:[35,{},{11:'B'}],k:[35,{},{19:'N',11:'B',33:'R'}]};

/* escenarios de Egipto, usados por la página de Poderes */
Object.assign(ESC,{'Γ':[35,{34:'N',37:'P'},{11:'R',19:'P'}],'Ψ':[35,{},{11:'B',32:'R',49:'N'}],'Σ':[35,{},{32:'R',37:'N',38:'B'}],'Θ':[35,{},{18:'P',2:'R'}],'Π':[35,{},{17:'N',1:'B'}],'Δ':[35,{},{11:'R'}]});
/* escenarios de Ciberamenazas solo para Poderes; no cambian "Probar piezas" */
const SOLO=new URLSearchParams(location.search).has('solo')?{v:[35,{},{10:'R'}],r:[35,{},{11:'R',32:'R'}],f:[35,{17:'N'},{}],q:[35,{},{2:'R',28:'N'}],a:[35,{37:'a'},{36:'N'}],
 U:[33,{},{1:'R'}],T:[35,{},{19:'N',10:'Q',11:'R',12:'B'}],X:[32,{},{0:'R'}],W:[35,{},{9:'R',19:'N',12:'B'}],I:[35,{},{28:'N',19:'B'}],
 O:[35,{},{11:'N'}],Z:[33,{34:'P'},{14:'N'}],S:[32,{},{22:'N'}],V:[35,{},{10:'N'}],E:[35,{},{34:'N'}],
 'ñ':[33,{},{}],'Ω':[40,{35:'P'},{18:'N'}],'Φ':[33,{},{19:'N'}],'Ξ':[56,{},{11:'B'}],'Λ':[35,{},{}],
 l:[44,{35:'P'},{26:'N'}],p:[43,{},{34:'N',26:'B',29:'R'}]}:{};
const css=(el,t)=>(el.style.cssText=t,el);
const abrir=$('probar');
const panel=css(document.createElement('div'),'display:none;flex-wrap:wrap;gap:8px;align-items:center;justify-content:center;margin:10px 0');
const lista=Object.keys(P).sort((a,b)=>P[a][1].localeCompare(P[b][1],'es')).map(k=>`<option value="${k}">${P[k][1]}</option>`).join('');
panel.innerHTML=`<label>Pieza <select data-pieza>${lista}</select></label>
<label>Al tocar <select data-modo><option value="">jugar</option><option value="w">poner aliada</option><option value="b">poner rival</option><option value="x">borrar</option></select></label>
<label>Para poner <select data-poner>${lista}</select></label>
<label><input type="checkbox" data-libre checked> Sin descansos y siempre mueven las blancas</label>
<button type="button" class="t" data-reset>↻ Repetir escenario</button><button type="button" class="t" data-salir>Salir de la prueba</button><small data-nota style="flex-basis:100%;text-align:center"></small>`;
$('board').parentElement.after(panel);
const q=n=>panel.querySelector(`[data-${n}]`);
q('poner').value='P';

let activo=false,guardado,espera;
function limpiar(){clearTimeout(timer);clearTimeout(espera);limpiarFx();sel=null;moves=[];pending=null;aim=false}
function montar(){
 limpiar();hist=[];
 const t=q('pieza').value,[pos,al,ri]=SOLO[t]||ESC[t]||(isP(t)?PEON:BASE),b=Array(64).fill(null);
 const pon=(i,t,s)=>b[i]={t,s,m:true};
 for(const i in al)pon(i,al[i],'w');
 for(const i in ri)pon(i,ri[i],'b');
 pon(63,'K','w');pon(7,'K','b');
 if(t=='K'){b[63]=null}
 pon(pos,t,'w');
 if(t=='k')b[pos].ch=4;
 S={b,turn:t=='Δ'||SOLO[t]&&'Ur'.includes(t)?'b':'w',ep:null,half:0,rows:{w:'RNBQKBNR',b:'RNBQKBNR'},seen:{},last:[],over:'',traps:[],pots:[],cordons:[],mines:[],rc:{w:0,b:0},log:[],
  tramp:t=='Ξ'?[11]:[],caidas:{w:t=='Φ'?1:0,b:0}};
 if(t=='L')S.last=[1,18]; /* jugada rival que se puede copiar */
 if(t=='i')S.undo={f:3,t:11,p:b[11],v:null};
 q('nota').textContent=['U','Δ','r','G'].includes(t)?'Para ver su efecto, desmarca la casilla y ataca con las negras.':'';
 draw();if(t!='Δ'&&!(SOLO[t]&&'Ur'.includes(t)))click(pos);
}
/* deja mover otra vez a las blancas cuando termina la animación */
const PASOS={q:3,'Ψ':4,X:2,U:7,p:3,I:2,Z:2,O:3,'Ω':2};
const jugarNormal=play;
play=function(m,promo){
 jugarNormal(m,promo);
 if(document.body.dataset.solo&&hist.length>=(PASOS[document.body.dataset.pieza]||1))parent.postMessage('jugada','*');
 if(!activo||!q('libre').checked)return;
 clearTimeout(espera);
 espera=setTimeout(()=>{
  S={...S,turn:'w',over:'',half:0,seen:{},rc:{w:0,b:0},b:S.b.map(p=>p&&p.s=='w'?{...p,cd:0,used:false,...(p.t=='k'?{ch:4}:{})}:p)};
  sel=null;moves=[];draw();
  /* práctica: con la olla en el aire, los turnos pasan solos hasta que cae */
  if(document.body.dataset.solo&&S.pots.length)espera=setTimeout(()=>{
   const rey=S.b.findIndex(p=>p&&p.t=='K'&&p.s=='w'),m=legal(S,rey)[0];if(m)play(m);
  },900);
 },Math.max(600,fxHasta-Date.now()));
};
/* poner y borrar piezas tocando el tablero */
$('board').addEventListener('click',e=>{
 const modo=q('modo').value,casilla=e.target.closest('.sq');
 if(!activo||!modo||!casilla)return;
 e.stopPropagation();
 const i=[...$('board').children].indexOf(casilla),b=S.b.slice(),t=q('poner').value;
 if(b[i]?.t=='K'&&b.filter(p=>p?.t=='K'&&p.s==b[i].s).length<2&&(modo=='x'||t!='K'))return; /* no quitar el único rey */
 if(t=='K'&&modo!='x')b.forEach((p,n)=>{if(p?.t=='K'&&p.s==modo)b[n]=null});
 b[i]=modo=='x'?null:{t,s:modo,m:true};
 limpiar();S={...S,b,over:''};draw();
},true);

function salir(restaurar){
 if(!activo)return;
 activo=false;delete document.body.dataset.prueba;limpiar();panel.style.display='none';abrir.style.display='';
 $('rival').value=guardado.rival;verMotor=guardado.motor;motorClave='';
 if(restaurar){S=guardado.S;hist=guardado.hist;draw();schedule()}
}
abrir.onclick=()=>{
 guardado={S,hist,rival:$('rival').value,motor:verMotor};verMotor=false; /* la flecha del motor estorba al probar */
 activo=true;document.body.dataset.prueba=1;
 $('rival').value='0';panel.style.display='flex';abrir.style.display='none';
 montar();panel.scrollIntoView({block:'nearest'});
};
q('pieza').onchange=()=>{q('modo').value='';montar()};
q('reset').onclick=montar;
q('salir').onclick=()=>salir(true);
/* ?solo=Σ: solo el tablero y el botón de la habilidad, para incrustarlo en poderes.html */
addEventListener('load',()=>{const t=new URLSearchParams(location.search).get('solo');if(!ESC[t]&&!SOLO[t])return;
 const e=document.createElement('style');e.textContent=`header,.legend,#toasts,aside>:not(#promo){display:none!important}
 body,main{display:block!important;margin:0!important;padding:0!important;min-height:0!important;background:transparent!important}
 .marco{width:min(100vw - 8px,100vh - 56px)!important;margin:0 auto!important}aside{margin:0!important;padding:0!important}#promo{display:flex;justify-content:center;gap:8px;margin-top:8px}`;
 document.head.append(e);document.body.dataset.solo=1;document.body.dataset.pieza=t;vestirSolo();abrir.onclick();panel.style.display='none';
 q('pieza').value=t;q('libre').checked=!'ΨXUΩqr'.includes(t);montar();recortar(t);guiar(t);
 /* en la práctica nunca juega la máquina */
 think=()=>{};clearTimeout(timer);setTimeout(()=>{$('rival').value='0';draw()},300)}); /* Sekhmet juega ambos bandos para que las estatuas caigan */
/* práctica de poderes.html: colores del ejército, recorte del tablero y mano guía */
function vestirSolo(){
 const h=document.documentElement,c=new URLSearchParams(location.search).get('c');h.dataset.theme='dark';
 const e=document.createElement('style');e.textContent=`:root{color-scheme:dark}.filas,.cols{visibility:hidden}
 .banner-capa{display:none!important}
 .sq{position:relative}.mano{position:absolute;left:25%;top:45%;font-size:8cqw;z-index:5;pointer-events:none;animation:mano 1s ease-in-out infinite}
 #promo .guia{animation:mano 1s ease-in-out infinite;outline:3px solid var(--ac)}@keyframes mano{50%{translate:0 -6px}}
 .globo{position:absolute;left:50%;top:100%;translate:-50% 0;z-index:6;white-space:nowrap;pointer-events:none;background:#140d1e;color:#fff;border:2px solid var(--ac);border-radius:99px;padding:.2em .7em;font:700 max(13px,3.6cqw) system-ui}
 .globo.izq{left:0;translate:0}.globo.der{left:auto;right:0;translate:0}.globo.alto{top:auto;bottom:100%}
 .olla{position:absolute;inset:0;display:grid;place-items:center;font:700 6cqw system-ui;color:#fff;text-shadow:0 1px 3px #000;pointer-events:none}
 #promo .guia::after{content:" 👈"}
 @media(prefers-reduced-motion:reduce){.mano,#promo .guia{animation:none}}`;document.head.append(e);
 if(/^[0-9a-f]{6}$/i.test(c)){h.style.setProperty('--ac','#'+c);h.style.setProperty('--l',`color-mix(in srgb,#${c} 22%,#e6dfec)`);h.style.setProperty('--d',`color-mix(in srgb,#${c} 42%,#22182e)`)}
}
/* [columna, fila, lado]; las piezas que no están aquí usan el tablero entero */
const CORTE={v:[0,0,6],r:[0,0,5],f:[0,1,5],q:[0,0,5],a:[2,2,5],'Θ':[0,0,6],'Δ':[1,1,6],T:[1,1,5],W:[0,0,6],I:[1,0,6],V:[1,0,5],E:[1,2,5],k:[0,0,6],h:[1,0,5],l:[1,2,5],o:[0,0,6],p:[1,2,5],'ñ':[0,2,5],'Ω':[0,1,5],'Φ':[0,1,6],'Λ':[1,1,5]};
function recortar(t){
 const k=CORTE[t];if(!k)return;
 const tab=$('board'),marco=tab.parentElement,caja=marco.parentElement,[c,f,n]=k;
 const ajustar=()=>{
  marco.style.transform='';caja.style.cssText='';
  const W=marco.offsetWidth,lado=tab.clientWidth/8,s=W/(n*lado),
  x=tab.offsetLeft+tab.clientLeft+c*lado,y=tab.offsetTop+tab.clientTop+f*lado;
  caja.style.cssText=`width:${W}px;height:${W}px;margin:0 auto;overflow:hidden`;
  marco.style.cssText+=`;margin:0!important;width:${W}px!important;transform-origin:0 0;transform:scale(${s}) translate(${-x}px,${-y}px)`;
 };
 ajustar();addEventListener('resize',()=>{marco.style.width='';ajustar()});
}
function guiar(t){
 const BOTON='ΨΣΠkhOΩñ',DESTINO={v:27,q:18,o:18,W:18,X:32,Z:38};
 let armado=false,visto=false,rival;
 $('promo').addEventListener('click',()=>{armado=true},true);
 const sq=()=>[...$('board').children];
 const libre=s=>[...$('board').querySelectorAll(s)].find(e=>S.b[sq().indexOf(e)]?.t!='K');
 const poner=(i,texto)=>{
  const c=sq()[i];if(!c)return;
  const lado=i%8<2?' izq':i%8>5?' der':'',alto=i>47?' alto':'';
  c.insertAdjacentHTML('beforeend',`<span class="mano" aria-hidden="true">👆</span><span class="globo${lado}${alto}">${texto}</span>`);
 };
 const marcar=()=>{
  document.querySelectorAll('.mano,.globo,.olla').forEach(n=>n.remove());
  if(S.pots.length){for(const o of S.pots)sq()[o.i]?.insertAdjacentHTML('beforeend',`<span class="olla">🍲${o.t}</span>`);return}
  /* Escarabajo: primero se intenta de frente (no se puede) y después de lado */
  if(t=='r'&&!hist.length){
   if(sel==11){visto=true;poner(35,'🛡️ De frente no');poner(32,'Ahora esta')}
   else if(sel==32)poner(35,'De lado sí: ¡cómelo!');
   else poner(visto?32:11,visto?'Ahora esta':'¡Ataca de frente!');
   return;
  }
  /* Mantis: las negras juegan como la máquina, sin verla */
  if(t=='q'){
   clearTimeout(rival);
   const q_=S.b.findIndex(p=>p&&p.t=='q');
   if(hist.length==1){
    poner(q_,'👻 No te ve');
    rival=setTimeout(()=>{const m=legal(S,2).find(m=>m.to==0);if(m&&hist.length==1)play(m)},2200);
    return;
   }
   if(hist.length==2&&sel==null)return poner(q_,'Ignoró la Mantis');
   if(hist.length>=3)return poner(q_,'👁 Ahora te ven');
  }
  if(hist.length>=(PASOS[t]||1))return;
  const bt=$('promo').querySelector('button'),negras=S.turn=='b',busca=(k,s)=>S.b.findIndex(p=>p&&p.t==k&&p.s==s);
  if(sel==null){
   let i=busca(t,'w');
   if(negras){i=t=='Ψ'?-1:busca(t=='Ω'?'N':'R','b');if(i<0)i=busca('K','b')}
   else if(hist.length&&'ΨUO'.includes(t))i=busca('K','w');
   return poner(i,negras?'Mueve las negras':'¡Tócame!');
  }
  if(BOTON.includes(t)&&bt&&!armado){bt.classList.add('guia');return}
  const cap=libre('.cap,.swap'),fijo=DESTINO[t]!=null&&sq()[DESTINO[t]],meta=fijo&&fijo.matches('.move,.cap')?fijo:cap||libre('.move');
  if(meta)poner(sq().indexOf(meta),meta==cap?'¡Cómelo!':'¡Aquí!');
 };
 new MutationObserver(marcar).observe($('board'),{childList:true});
 q('reset').addEventListener('click',()=>{armado=false;visto=false;clearTimeout(rival);marcar()});marcar();
}
/* empezar una partida nueva también cierra la prueba */
['new','mode','foe'].forEach(i=>$(i).addEventListener(i=='new'?'click':'change',()=>{if(activo){salir(false);start();schedule()}}));
})();
