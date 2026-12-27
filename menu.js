/* menús propios; los <select> ocultos siguen guardando el valor que lee el juego */
(()=>{
const EJ={opera:'ΛΞΦΩñ',cyber:'ITWXU',kitchen:'EZVSO',mafia:'HnYLg',bugs:'arqfv',pirates:'pholk',all:'JFDMGC',sports:'tuemj',cold:'dcbwy',billar:'Azsix',egipto:'ΔΘΠΣΨ',
 get propio(){const[f,p]=EJERCITO.propio;return[...new Set(f+p)].filter(t=>!'KQRBNP'.includes(t)).join('')}};
const icono=t=>P[t][0];
function menu(id,rico){
 const sel=$(id),campo=sel.closest('.campo'),ops=[...sel.options];
 const datos=ops.map(o=>{const m=o.text.match(/^(.*?)\s*\((.*)\)$/);
  return{v:o.value,n:m?m[1]:o.text,sub:!rico?'':m?m[2]:o.value=='propio'?'a tu gusto':EJ[o.value].length+' piezas nuevas'}});
 const bt=document.createElement('button'),panel=document.createElement('div'),ul=document.createElement('ul'),vista=document.createElement('div');
 bt.type='button';bt.className='sel-bt';bt.id=id+'-bt';bt.setAttribute('aria-haspopup','listbox');bt.setAttribute('aria-labelledby',id+'-rot '+id+'-bt');
 panel.className='menu';ul.setAttribute('role','listbox');ul.tabIndex=-1;ul.id=id+'-lista';ul.setAttribute('aria-labelledby',id+'-rot');
 bt.setAttribute('aria-controls',ul.id);vista.className='vista';vista.setAttribute('aria-live','polite');
 panel.append(ul);if(rico){panel.append(vista);
  const editar=document.createElement('button');editar.type='button';editar.className='editar';editar.textContent='🛠 Crear o editar mi ejército';
  editar.onclick=()=>{abrir(false);$('crear').click()};editar.onkeydown=e=>{if(e.key=='Escape'){abrir(false);bt.focus()}};panel.append(editar);
  const azar=editar.cloneNode();azar.textContent='🎲 Ejércitos al azar';azar.onclick=()=>{abrir(false);$('azar').click();bt.focus()};azar.onkeydown=editar.onkeydown;panel.append(azar)}campo.append(bt,panel);
 let act=0;
 const contenido=d=>(rico?`<span class="ico">${ESCUDOS[d.v].svg}</span>`:'')+`<span class="nom">${d.n}</span>`+(d.sub?`<span class="sub">${d.sub}</span>`:'');
 const items=datos.map((d,i)=>{const li=document.createElement('li');li.id=id+'-op'+i;li.setAttribute('role','option');li.innerHTML=contenido(d);li.onpointermove=()=>marcar(i);li.onclick=()=>elegir(i);ul.append(li);return li});
 function marcar(i){act=(i+items.length)%items.length;
  items.forEach((li,j)=>li.classList.toggle('act',j==act));ul.setAttribute('aria-activedescendant',items[act].id);
  if(rico){const d=datos[act],e=ESCUDOS[d.v];vista.innerHTML=`<div class="estandarte">${e.svg}<p><b>${d.n}</b><br><i>${e.lema}</i></p></div>`+[...EJ[datos[act].v]].map(t=>`<span>${icono(t)}<small>${P[t][1]}</small></span>`).join('')}}
 function pintar(){bt.innerHTML=contenido(datos[sel.selectedIndex]);items.forEach((li,j)=>li.setAttribute('aria-selected',j==sel.selectedIndex))}
 function abrir(si){panel.hidden=!si;bt.setAttribute('aria-expanded',si);if(si){marcar(sel.selectedIndex);ul.focus();items[act].scrollIntoView({block:'nearest'})}}
 function elegir(i){const cambia=i!=sel.selectedIndex;sel.selectedIndex=i;pintar();abrir(false);bt.focus();if(cambia)sel.dispatchEvent(new Event('change'))}
 bt.onclick=()=>abrir(panel.hidden);
 bt.onkeydown=e=>{if(e.key=='ArrowDown'||e.key=='ArrowUp'){e.preventDefault();abrir(true)}};
 ul.onkeydown=e=>{const paso={ArrowDown:act+1,ArrowUp:act-1,Home:0,End:items.length-1}[e.key];
  if(paso!=null){e.preventDefault();marcar(paso);items[act].scrollIntoView({block:'nearest'})}
  else if(e.key=='Enter'||e.key==' '){e.preventDefault();elegir(act)}
  else if(e.key=='Escape'){e.preventDefault();abrir(false);bt.focus()}
  else if(e.key=='Tab'&&!rico){abrir(false);bt.focus()}};
 document.addEventListener('pointerdown',e=>{if(!campo.contains(e.target))abrir(false)});
 sel.addEventListener('repintar',pintar);pintar();abrir(false);
}
menu('mode',true);menu('foe',true);
$('swap').onclick=()=>{const a=$('mode').value,b=$('foe').value;if(a==b)return;$('mode').value=b;$('foe').value=a;['mode','foe'].forEach(i=>$(i).dispatchEvent(new Event('repintar')));$('mode').dispatchEvent(new Event('change'))};
/* rival: fichas que escriben en el <select> oculto */
document.querySelectorAll('[name=rival-op]').forEach(r=>{r.checked=r.value==$('rival').value;r.onchange=()=>{$('rival').value=r.value;$('rival').dispatchEvent(new Event('change'))}});

/* aviso de espejo */
function choque(){const espejo=$('mode').value==$('foe').value;
 $('choque').innerHTML=espejo?'<span class="espejo">Espejo</span>':'';
 $('swap').disabled=espejo}
['mode','foe'].forEach(i=>['change','repintar'].forEach(ev=>$(i).addEventListener(ev,choque)));

/* aleatorio: siempre cambia al menos un ejército */
$('azar').onclick=()=>{const v=Object.keys(EJ),al=()=>v[Math.random()*v.length|0],antes=$('mode').value+$('foe').value;let a,b;
 do{a=al();b=al()}while(a+b==antes);
 $('mode').value=a;$('foe').value=b;['mode','foe'].forEach(i=>$(i).dispatchEvent(new Event('repintar')));$('mode').dispatchEvent(new Event('change'))};
choque();
})();
