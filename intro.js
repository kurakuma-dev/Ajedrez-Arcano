/* entrada de partida: enfoque, despliegue, sello y cinta */
(()=>{
if(new URLSearchParams(location.search).has('solo'))return; /* en Poderes no hay entrada */
const COLOR={cyber:'#4fd8c4',kitchen:'#e06a45',mafia:'#c4324c',bugs:'#7fbf4a',pirates:'#4aa3e0',all:'#d9a94a'};
const marco=document.querySelector('.marco'),tablero=$('board'),listos=$('ready');
let relojes=[],anims=[],capas=[],ultimo='';
const luego=(f,ms)=>relojes.push(setTimeout(f,ms));
const anim=(el,k,o)=>{if(el)anims.push(el.animate(k,{fill:'backwards',...o}))};
const capa=(clase,html='')=>{const d=document.createElement('div');d.className=clase;d.innerHTML=html;d.setAttribute('aria-hidden','true');marco.append(d);capas.push(d);return d};
const bloquear=si=>{tablero.inert=si;listos.inert=si};
function limpiar(){relojes.forEach(clearTimeout);anims.forEach(a=>a.cancel());capas.forEach(c=>c.remove());relojes=[];anims=[];capas=[];bloquear(false)}
function tono(frec,dur,tipo,vol){
 if(muted||(navigator.userActivation&&!navigator.userActivation.hasBeenActive))return;
 try{actx=actx||new AudioContext();actx.resume();const o=actx.createOscillator(),g=actx.createGain(),t=actx.currentTime;
  o.type=tipo;o.frequency.setValueAtTime(frec,t);o.frequency.exponentialRampToValueAtTime(frec*.6,t+dur);
  g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g).connect(actx.destination);o.start(t);o.stop(t+dur)}catch(e){}
}
function intro(){
 limpiar();
 const w=$('mode').value,b=$('foe').value,duelo=w+'-'+b,k=duelo==ultimo?1.3:2.2, fin=(1250+1200)*k,espejo=w==b;ultimo=duelo;
 if(matchMedia('(prefers-reduced-motion:reduce)').matches){anim(tablero,[{opacity:0},{opacity:1}],{duration:150});return}
 bloquear(true);
 capa('pista','<span>Toca el tablero o pulsa Esc para saltar</span>');
 anim(marco,[{transform:'scale(1.03)'},{transform:'none'}],{duration:250*k,easing:'ease-out'});
 marco.querySelectorAll('.filas,.cols').forEach(e=>anim(e,[{opacity:0},{opacity:1}],{duration:250*k}));
 anim(document.querySelector('aside'),[{opacity:0,transform:'translateX(12px)'},{opacity:1,transform:'none'}],{duration:250*k,easing:'ease-out'});
 const rival=espejo?0:180*k;
 [...tablero.children].forEach((c,i)=>{const p=c.querySelector('.p');if(!p)return;
  const fila=i>>3,col=i%8,peon=fila==1||fila==6,negro=fila<2;
  /* peones de izquierda a derecha; fondo de los extremos hacia el rey */
  const orden=peon?col:[0,1,2,4,6,5,3,1][col];
  const t=(250+(peon?0:150)+orden*40)*k+(negro?rival:0);
  anim(p,[{transform:'translateY(-70%)',opacity:0},{transform:'translateY(6%)',opacity:1,offset:.7},{transform:'none',opacity:1}],{duration:260*k,delay:t,easing:'ease-in'});
  anim(c,[{filter:'brightness(1)'},{filter:'brightness(1.35)'},{filter:'brightness(1)'}],{duration:200*k,delay:t+180*k});
 });
 luego(()=>tono(130,.09,'triangle',.18),620*k);
 if(rival)luego(()=>tono(110,.09,'triangle',.18),620*k+rival);
 luego(()=>{[[w,'75%'],[b,'0']].forEach(([e,top])=>{
   const f=capa('sello',ESCUDOS[e].svg);f.style.top=`calc((100% - 20px) * ${parseFloat(top)/100})`;f.style.setProperty('--c',COLOR[e]);
   anim(f,[{clipPath:'inset(0 100% 0 0)',opacity:1},{clipPath:'inset(0 0 0 0)',opacity:1,offset:.2},{clipPath:'inset(0 0 0 0)',opacity:1,offset:.88},{clipPath:'inset(0 0 0 0)',opacity:0}],{duration:fin-850*k,fill:'both'});
  });tono(660,.22,'sine',.07);tono(990,.18,'sine',.05)},850*k);
 luego(()=>{const nom=id=>$(id).selectedOptions[0].text;
  const c=capa('cinta',`<b>${nom('mode')} vs. ${nom('foe')}</b><span>Juegan las blancas</span>`);
  anim(c,[{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'none',offset:.15},{opacity:1,offset:.82},{opacity:0}],{duration:1200*k,fill:'both'});
  },1250*k);
 luego(()=>capas.forEach(c=>c.remove()),fin);
 luego(()=>bloquear(false),1500*k);
}
/* un toque en el tablero salta la entrada */
marco.addEventListener('pointerdown',()=>{if(tablero.inert||capas.some(c=>c.isConnected))limpiar()});
document.addEventListener('keydown',e=>{if(e.key=='Escape'&&capas.some(c=>c.isConnected))limpiar()});
const empezar=start;
start=()=>{empezar();intro()};
intro();
})();
