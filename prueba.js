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
Object.assign(ESC,{'Ψ':[35,{},{11:'B',32:'R',49:'N'}],'Σ':[35,{},{32:'R',37:'N',38:'B'}],'Θ':[35,{},{18:'P',2:'R'}],'Π':[35,{},{17:'N',1:'B'}],'Δ':[35,{},{11:'R'}]});
/* escenarios de Ciberamenazas solo para Poderes; no cambian "Probar piezas" */
const SOLO=new URLSearchParams(location.search).has('solo')?{U:[33,{},{1:'R'}],T:[35,{},{19:'N',10:'Q',11:'R',12:'B'}],X:[32,{},{0:'R'}],W:[35,{},{9:'R',19:'N',12:'B'}],I:[35,{},{28:'N',19:'B'}],
 O:[35,{},{11:'N'}],Z:[33,{34:'P'},{39:'N'}],S:[32,{},{22:'N'}],V:[35,{},{10:'N'}],E:[35,{},{34:'N'}],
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
 S={b,turn:t=='Δ'||SOLO[t]&&t=='U'?'b':'w',ep:null,half:0,rows:{w:'RNBQKBNR',b:'RNBQKBNR'},seen:{},last:[],over:'',traps:[],pots:[],cordons:[],mines:[],rc:{w:0,b:0},log:[]};
 if(t=='L')S.last=[1,18]; /* jugada rival que se puede copiar */
 if(t=='i')S.undo={f:3,t:11,p:b[11],v:null};
 q('nota').textContent=['U','Δ','r','G'].includes(t)?'Para ver su efecto, desmarca la casilla y ataca con las negras.':'';
 draw();if(t!='Δ'&&!(SOLO[t]&&t=='U'))click(pos);
}
/* deja mover otra vez a las blancas cuando termina la animación */
const jugarNormal=play;
play=function(m,promo){
 jugarNormal(m,promo);
 if(!activo||!q('libre').checked)return;
 clearTimeout(espera);
 espera=setTimeout(()=>{
  S={...S,turn:'w',over:'',half:0,seen:{},rc:{w:0,b:0},b:S.b.map(p=>p&&p.s=='w'?{...p,cd:0,used:false,...(p.t=='k'?{ch:4}:{})}:p)};
  sel=null;moves=[];draw();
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
 document.head.append(e);abrir.onclick();panel.style.display='none';
 q('pieza').value=t;q('libre').checked=!'ΨXU'.includes(t);montar()}); /* Sekhmet juega ambos bandos para que las estatuas caigan */
/* empezar una partida nueva también cierra la prueba */
['new','mode','foe'].forEach(i=>$(i).addEventListener(i=='new'?'click':'change',()=>{if(activo){salir(false);start();schedule()}}));
})();
