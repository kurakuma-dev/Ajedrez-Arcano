const P={K:['♚','Rey','Una casilla en cualquier dirección. Puede enrocar.'],Q:['♛','Dama','Líneas rectas y diagonales.'],R:['♜','Torre','Líneas rectas.'],B:['♝','Alfil','Diagonales.'],N:['♞','Caballo','Salta en L.'],P:['♟','Peón','Avanza 1 (o 2 al salir) y captura en diagonal.'],
F:['👻','Fantasma','Como un alfil, pero puede atravesar una pieza sin capturarla.'],C:['🎯','Catapulta','Se mueve 1 casilla en cualquier dirección sin capturar. Captura a 2 o 3 casillas en línea recta, sin moverse y saltando lo que haya en medio.'],G:['🛡️','Guardián','Se mueve como un rey. Sus aliados vecinos no se pueden capturar (salvo el rey y otros guardianes).'],D:['🐉','Dragón','Se mueve como un rey o como un caballo.'],J:['🐸','Rana','Salta exactamente 2 casillas en 8 direcciones, o da 1 paso recto.'],M:['🪄','Mago','1 casilla en diagonal, o intercambia lugar con un aliado a 2 casillas o menos (no el rey).']};
/* dibujos propios de las piezas nuevas */
Object.entries({
F:'M5 22V10a7 7 0 0 1 14 0v12l-2.5-2.5L14 22l-2-2.5L10 22l-2.5-2.5zM9 8a1.6 2 0 1 0 .01 0zM15 8a1.6 2 0 1 0 .01 0z',
C:'M2 14h20v3H2zM6 16a3 3 0 1 0 .01 0zM18 16a3 3 0 1 0 .01 0zM6 14L16 4l2 2-8 8zM18.5 1a3.3 3.3 0 1 0 .01 0z',
G:'M12 1l9 3.5V12c0 5-4 9-9 11-5-2-9-6-9-11V4.5zM10.5 6v4.5H7v3h3.5V18h3v-4.5H17v-3h-3.5V6z',
D:'M5 23c0-5 2-8 5-10l-8-1 1-4 7-3 1-4 3 4 5-3-1 5c3 3 4 9 2 16zM11.5 7.5a1.4 1.4 0 1 0 .01 0z',
J:'M7 3a3.5 3.5 0 0 1 3.4 3h3.2a3.5 3.5 0 1 1 5 3.6C20.5 11 22 13 22 15s-1 3-2.5 4l3 2v2H15l-1-2h-4l-1 2H1.500v-2l3-2C3 18 2 17 2 15s1.500-4 3.400-5.400A3.5 3.5 0 0 1 7 3zM7 5a1.4 1.4 0 1 0 .01 0zM17 5a1.4 1.4 0 1 0 .01 0zM7 14q5 4 10 0v1.500q-5 4-10 0z',
M:'M13 1l5 16H6zM12 8l-1 2-2 .5 2 1 1 2 1-2 2-1-2-.5zM1 20c0-4 22-4 22 0s-22 4-22 0z'
}).forEach(([k,d])=>P[k][0]=`<svg viewBox="0 0 24 24" aria-hidden="true"><path ${k=='C'?'':'fill-rule="evenodd"'} d="${d}"/></svg>`);
[...'KQRBNP'].forEach(k=>P[k][0]=CL[k+'b']);
Object.entries({
U:['Bomba lógica','Se mueve como la dama. Quien la capture se autodestruye tras 3 turnos suyos (el rey es inmune).','M11 7a8 8 0 1 0 .01 0zM13 7l3-4 3 2-1 2-2-1-1 2zM19 1l1 2 3-1-2 3z'],
T:['Troyano de degradación','Se mueve como la torre. Al capturar, rebaja un nivel a los enemigos vecinos. Recarga: 3 turnos.','M4 3h4v3h2V3h4v3h2V3h4v8h-3v7h3v4H4v-4h3v-7H4z'],
X:['Ransomware latente','Se mueve como el alfil. Deja en la casilla que abandona una trampa invisible para el enemigo. Máximo 1 activa; recarga: 5 turnos.','M7 10V7a5 5 0 0 1 10 0v3h2v12H5V10zM10 10h4V7a2 2 0 0 0-4 0zM11 14v5h2v-5z'],
I:['IA auto-mutante','Es un peón. Tras 1 captura salta como caballo (sin capturar al saltar). Tras 2, además se mueve como alfil.','M11 2h2v4h6v14H5V6h6zM8 10v3h3v-3zM13 10v3h3v-3zM8 16v2h8v-2z'],
W:['Gusano zero-day','Se mueve como el caballo. Al aterrizar infecta a los enemigos cercanos: no capturan durante 3 turnos.','M3 22c0-5 3-6 6-6s3-1 3-3c-4-1-4-10 3-11 8 0 8 12 1 12 0 6-4 8-7 8s-2 0-6 0zM14 6v3h2V6zM18 6v3h2V6z']
}).forEach(([k,[n,t,d]])=>P[k]=[`<svg viewBox="0 0 24 24" aria-hidden="true"><path fill-rule="evenodd" d="${d}"/></svg>`,n,t]);
Object.entries({
E:['Exprimidor','Es un peón. Además puede aplastar un enemigo vecino sin moverse; esa habilidad descansa 3 turnos.','M12 2c5 2 7 7 7 12H5c0-5 2-10 7-12zM2 16h20c0 4-4 6-10 6S2 20 2 16z'],
V:['Batidora','Se mueve como el caballo. También salta 3 casillas y 1 al lado; ese salto descansa 2 turnos.','M10 1h4v7c5 2 7 6 6 10-1 3-4 5-8 5s-7-2-8-5c-1-4 1-8 6-10zM8 12c-2 3-2 6 0 8h2c-2-3-2-5 0-8zM14 12c2 3 2 5 0 8h2c2-2 2-5 0-8z'],
S:['Sartén con aceite','Se mueve como el alfil y puede rebotar una vez en un borde (no en esquinas). El rebote descansa 2 turnos.','M9 6a8 8 0 1 0 .01 0zM9 10a4 4 0 1 1-.01 0zM14 9l7-7 2 2-7 8z'],
Z:['Cinta transportadora','Se mueve como la torre y puede salir por un borde y entrar por el opuesto, sin capturar al cruzar. El viaje descansa 3 turnos.','M6 10h12a6 6 0 0 1 0 12H6a6 6 0 0 1 0-12zM6 14a2 2 0 1 0 .01 0zM18 14a2 2 0 1 0 .01 0zM8 2h8v6H8z'],
O:['Olla a presión','Se mueve como la dama. O sale del tablero y marca una casilla: cae allí tras 2 turnos tuyos y elimina al enemigo que haya (no al rey).','M9 2h6v3H9zM3 7h18v3H3zM4 11h16v8a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3zM0 12h3v3H0zM21 12h3v3h-3z']
}).forEach(([k,[n,t,d]])=>P[k]=[`<svg viewBox="0 0 24 24" aria-hidden="true"><path fill-rule="evenodd" d="${d}"/></svg>`,n,t]);
Object.entries({
H:['Matón de callejón','Es un peón. Además se mueve o captura hasta 2 casillas de lado; el truco descansa 2 turnos.','M6 9l1-6h10l1 6h4v2H2V9zM8 12h8v3a4 4 0 0 1-8 0zM4 23c0-4 3-5 8-5s8 1 8 5z'],
Y:['Sicario de escape','Se mueve como el caballo. Al capturar elimina y vuelve a su casilla; ese truco descansa 3 turnos.','M12 2a10 10 0 1 0 .01 0zM12 5a7 7 0 1 1-.01 0zM11 0h2v9h-2zM11 15h2v9h-2zM0 11h9v2H0zM15 11h9v2h-9z'],
L:['Abogado del sindicato','Se mueve como el alfil o repite el desplazamiento de la última jugada rival; copiar descansa 2 turnos.','M2 7h6V3h8v4h6v15H2zM10 5v2h4V5zM2 13v2h20v-2z'],
n:['Cordón policial','Se mueve como la torre. Puede levantar un bloqueo que el rival no cruza durante 2 turnos (salvo para dar jaque). Descansa 4 turnos.','M2 7h20v7H2zM6 7l-3 7h3l3-7zM13 7l-3 7h3l3-7zM4 14h3v8H4zM17 14h3v8h-3z'],
g:['El Padrino','Se mueve como la dama. Puede intercambiar las identidades de dos enemigos (no reyes ni peones) por 3 turnos. Descansa 4 turnos.','M7 3l5 2 5-2 2 9h4v3H1v-3h4zM6 17h5v3H6zM13 17h5v3h-5zM11 18h2v1h-2z']
}).forEach(([k,[n,t,d]])=>P[k]=[`<svg viewBox="0 0 24 24" aria-hidden="true"><path fill-rule="evenodd" d="${d}"/></svg>`,n,t]);
Object.entries({
a:['Hormiga soldado','Es un peón. Si dos hormigas tocan a un enemigo, una salta y lo captura; queda agotada 2 turnos.','M12 2a3 3 0 1 0 .01 0zM12 8a3 3 0 1 0 .01 0zM12 14a4 4 0 1 0 .01 0zM3 7l6 3v2L3 9zM21 7l-6 3v2l6-3zM3 21l6-6 1 2-5 6zM21 21l-6-6-1 2 5 6z'],
q:['Mantis camuflada','Se mueve como el caballo. La máquina no la ve; al capturar queda revelada 3 turnos.','M6 2l6 4 6-4-2 7-3 2v3l6-5 2 3-8 7v4h-2v-4l-8-7 2-3 6 5v-3L8 9z'],
f:['Libélula','Se mueve como el alfil o intercambia lugar con un aliado en sus diagonales (no el rey). Recarga: 2 turnos.','M11 2h2v20h-2zM10 8L1 4v4l9 3zM14 8l9-4v4l-9 3zM10 12l-8 4 2 3 6-5zM14 12l8 4-2 3-6-5z'],
r:['Escarabajo rinoceronte','Se mueve como la torre. No se le puede capturar de frente desde 3 casillas o menos.','M11 1h2l1 6h3l-2 3c5 1 6 4 6 7s-4 6-9 6-9-3-9-6 1-6 6-7L7 7h3zM11.5 12v10h1V12z'],
v:['Avispón gigante','Se mueve como la dama. Al moverse, el enemigo más valioso a 2 casillas o menos huye solo. Recarga: 3 turnos.','M12 2a4 4 0 1 0 .01 0zM7 10h10l-1 3H8zM8 15h8l-1 3H9zM10 20h4l-2 4zM7 8L0 3l2 8 6 2zM17 8l7-5-2 8-6 2z']
}).forEach(([k,[n,t,d]])=>P[k]=[`<svg viewBox="0 0 24 24" aria-hidden="true"><path fill-rule="evenodd" d="${d}"/></svg>`,n,t]);
/* coraza del escarabajo: ataque recto desde delante, a 3 casillas o menos */
function armored(b,i,j){const q=b[j];if(q.t!='r'||i%8!=j%8)return false;const d=((i>>3)-(j>>3))*(q.s=='w'?-1:1);return d>0&&d<4}
Object.entries({
p:['Grumete hambriento','Es un peón. Tras 1 captura se mueve como rey; tras 2, como dama.','M7 8a5 5 0 0 1 10 0l2 1-2 2a5 5 0 0 1-10 0zM4 23c0-5 3-7 8-7s8 2 8 7z'],
o:['Coloso de bodega','Se mueve como el caballo. Al saltar aplasta peones enemigos vecinos y empuja a las otras piezas. Descansa 2 turnos.','M9 2h6v5H9zM3 8h18v8h-3v-4h-2v10h-3v-6h-2v6H8V12H6v4H3z'],
l:['Albatros fantasma','Se mueve como el alfil. También vuela en diagonal por encima de piezas; el vuelo descansa 3 turnos.','M12 7a2.500 2.500 0 0 1 2.500 2.500L14 12c3-4 6-5 10-4l-2 2 1 1-3 1 1 2c-3-1-5 0-7 3l1 6-3-2-3 2 1-6c-2-3-4-4-7-3l1-2-3-1 1-1-2-2c4-1 7 0 10 4l-.500-2.500A2.500 2.500 0 0 1 12 7z'],
h:['Galeón con garfio','Se mueve como la torre. Puede arrastrar al primer enemigo en línea y sujetarlo 1 turno. Descansa 3 turnos.','M2 16h20l-3 6H5zM11 2h2v13h-2zM13 3c6 2 7 8 0 11zM10 5c-5 2-6 6-7 9h7z'],
k:['Cañones malditos','Se mueve como la dama. Carga 1 mecha por turno; con 4 dispara una salva que elimina enemigos en 4 casillas.','M3 8L19 4l1-2 3 1-1 8-2-1-13 5a5 5 0 0 1-4-7zM9 9l1 5 2-1-1-5zM10 15a4.500 4.500 0 1 0 .01 0zM10 18a1.500 1.500 0 1 1-.01 0z']
}).forEach(([k,[n,t,d]])=>P[k]=[`<svg viewBox="0 0 24 24" aria-hidden="true"><path fill-rule="evenodd" d="${d}"/></svg>`,n,t]);
const promotes=p=>isP(p.t)&&!(p.t=='p'&&p.lvl);
/* acciones que no son un movimiento: garfio y salva */
function abilities(s,i){
 const p=s.b[i],r=i>>3,c=i%8,out=[];if(p.held||s.obliga?.s==p.s)return out;
 if(p.t=='h'&&!p.cd)O.forEach(([y,x])=>{for(let k=1;inb(r+y*k,c+x*k);k++){const j=(r+y*k)*8+c+x*k,q=s.b[j];if(!q)continue;
   if(q.s!=p.s&&q.t!='K')out.push({f:i,to:i,at:j,hook:[j,(r+y)*8+c+x]});break}});
 if(p.t=='k'&&p.ch>=4)A.forEach(([y,x])=>{const path=[];for(let k=1;k<5&&inb(r+y*k,c+x*k);k++)path.push((r+y*k)*8+c+x*k);
   if(path.some(j=>s.b[j]&&s.b[j].s!=p.s&&s.b[j].t!='K'))path.forEach(j=>out.push({f:i,to:i,at:j,fire:path}))});
 return out.filter(m=>!inCheck(apply(s,m),p.s));
}
let aim=false;
P.j=['<svg viewBox="0 0 24 24"><path d="M12 2a3 3 0 110 6 3 3 0 010-6zM3 5l6 5h6l6-5 1 2-6 7v3l4 5h-4l-4-5-4 5H4l4-5v-3L2 7z"/></svg>','Gimnasta','Peón. Si tiene un rival justo delante y la casilla de detrás está libre, lo salta y lo captura. Luego descansa 3 jugadas.'];P.t=['<svg viewBox="0 0 24 24"><path d="M12 2c6 0 9 4 9 9v4h-7l-2 3h6v4H8c-4 0-6-5-6-10 0-6 4-10 10-10zM13 9v3h6c0-2-1-3-2-3z"/></svg>','Placador','Torre. Carga hasta 3 casillas en línea recta derribando peones, caballos y alfiles. Luego descansa 2 jugadas.'];P.e=['<svg viewBox="0 0 24 24"><path d="M5 2h2v20H5zM8 3h13l-4 5 4 5H8z"/></svg>','Entrenador','Alfil. Las piezas pegadas a él (salvo el rey) pueden saltar como caballo. Tras un salto, baja la banda 3 jugadas.'];P.u=['<svg viewBox="0 0 24 24"><path d="M3 4h18v14h-2a3 3 0 11-6 0h-2a3 3 0 11-6 0H3zM5 7v5h6V7zM13 7v5h6V7z"/></svg>','Bus del equipo','Caballo. Con un peón pegado, viaja y lo baja por delante para capturar (nunca en la última fila). Luego descansa 3 jugadas.'];P.m=['<svg viewBox="0 0 24 24"><path d="M12 1l3 7 8 1-6 5 2 9-7-5-7 5 2-9-6-5 8-1z"/></svg>','MVP','Dama. Puede dar el espaldarazo: convierte un peón adyacente en caballo. Luego descansa 4 jugadas.'];
P.d=['<svg viewBox="0 0 24 24"><path d="M12 3a4 4 0 110 8 4 4 0 010-8zM4 21c0-6 4-9 8-9s8 3 8 9z"/></svg>','Célula durmiente','Peón. Puede encadenar hasta 3 capturas diagonales. Tras una cadena descansa 3 jugadas.'];P.c=['<svg viewBox="0 0 24 24"><path d="M2 5h20v14H2zM4 7l8 7 8-7z"/></svg>','Correo diplomático','Caballo. Despacho: una pieza pegada captura y el correo ocupa su lugar. Luego descansa 4 jugadas.'];P.b=['<svg viewBox="0 0 24 24"><path d="M6 9l2-7h8l2 7h4v3H2V9zM4 15h7v4H4zM13 15h7v4h-7z"/></svg>','Agente doble','Alfil. Gastando el turno, vincula dos rivales pegados en diagonal: si cae uno, cae el otro.'];P.w=['<svg viewBox="0 0 24 24"><path d="M2 7h12v9H2zM15 10h4l3 3v3h-7zM6 16a2.5 2.5 0 110 5 2.5 2.5 0 010-5zM17 16a2.5 2.5 0 110 5 2.5 2.5 0 010-5z"/></svg>','Convoy de sabotaje','Torre. Deja una mina donde estaba (máximo 2). Al pisarla explota y arrasa las casillas vecinas, también las propias.'];P.y=['<svg viewBox="0 0 24 24"><path d="M11 1h2v5h-2zM11 18h2v5h-2zM1 11h5v2H1zM18 11h5v2h-5zM12 7a5 5 0 110 10 5 5 0 010-10z"/></svg>','Francotiradora','Dama. Dispara a la vez en dos direcciones opuestas. Tras 6 salvas vuelve a ser una dama normal.'];
P.A=['<svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 110 20 10 10 0 010-20zM12 8a4 4 0 100 8 4 4 0 000-8z"/></svg>','Bola de carambola','Peón. Una vez por partida: con un rival de frente (a 1 o 2 casillas) y otro a su lado, elimina ambos.'];P.z=['<svg viewBox="0 0 24 24"><path d="M19 1l4 4-3 3-4-4zM15 5l4 4L5 23l-4-4z"/></svg>','Taco de saque','Torre. Golpea a un rival adyacente y lo lanza: cae él y la pieza con la que choca. Recarga en 3 jugadas.'];P.s=['<svg viewBox="0 0 24 24"><path d="M3 20C3 8 9 3 17 6l1-4 5 9-10 2 2-3c-6-2-8 2-8 10zM18 16a3 3 0 110 6 3 3 0 010-6z"/></svg>','Tiro de efecto','Caballo. Salta con el disparo la primera pieza de su fila o columna y derriba a la rival de detrás. Recarga en 2.'];P.i=['<svg viewBox="0 0 24 24"><path d="M2 9h13l7-3v6l-4 1a7 7 0 11-13 0H2zM10 2h3v5h-3z"/></svg>','Árbitro de mesa','Alfil. Canta falta: deshace la última jugada rival sencilla y prohíbe repetirla. Recarga en 4.'];P.x=['<svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 110 20 10 10 0 010-20zM9 6a3 3 0 100 6 3 3 0 000-6z"/></svg>','Bola blanca maestra','Dama. Sin moverse, derriba la primera pieza rival visible en cada una de sus 8 líneas. Recarga en 3.'];
P['Δ']=['','Momia','Peón. Una vez, si la capturan, renace en la segunda fila de su columna si está libre.'];P['Θ']=['','Horus','Caballo. Puede dar dos saltos en un turno y capturar en uno. Recarga en 3.'];P['Π']=['','Sacerdote del Sol','Alfil. Rayo diagonal que rebota una vez y elimina las dos primeras piezas rivales. Recarga en 2.'];P['Σ']=['','Sobek','Torre. Inunda su fila y barre a todos los rivales en ella. Recarga en 3.'];P['Ψ']=['','Sekhmet','Dama. Petrifica la primera pieza rival de cada línea: no se mueve y se desmorona en 2 jugadas. Recarga en 2.'];
/* Fantasía 2.0 */
P['Γ']=['<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 22V8H4V2h4v2h2V2h4v2h2V2h4v6h-1v14z"/></svg>','Bastión rúnico','Torre. Gastando el turno, pone una runa a un aliado vecino en línea recta (no al rey): no lo pueden capturar con jugadas normales durante 2 turnos rivales. Con una pieza especial al lado alcanza 2 casillas. Descansa 3.'];
P.J[2]='Salta exactamente 2 casillas en 8 direcciones, o da 1 paso recto. Tras saltar puede cambiar de lugar con un aliado vecino (no el rey).';
P.F[2]='Alfil que atraviesa 1 pieza. Puede atravesar 2; eso descansa 3 turnos.';
P.D[2]='Se mueve como un rey o como un caballo. Descarga: elimina a un rival vecino sin moverse (no al rey); descansa 3 turnos.';
/* circo: α acróbata, β domador (η sabueso), γ ilusionista, δ lanzador, ε hipnotizador */
[['α','M12 2a3 3 0 1 0 .1 0zM3 6l9 4 9-4 1 2-7 5 3 9h-3l-3-7-3 7H6l3-9-7-5z','Acróbata de doble impacto','Peón. Captura de frente, o en diagonal sigue de largo y golpea a un segundo rival. Tras ese golpe descansa 3 jugadas.'],
['β','M4 22l3-9-4-3 3-2 5 3 4-6 2 3 4-2-1 6-4 1 2 9h-3l-3-6-3 6z','Domador de sombras','Caballo. Al saltar deja un sabueso de sombra en la casilla que abandona: un caballo extra que dura 3 jugadas. Solo uno a la vez.'],
['η','M3 20l2-8-3-4 5 1 3-5 2 5h6l4 4-3 2v5h-3l-1-4H9l-2 4z','Sabueso de sombra','Caballo invocado. Se desvanece a las 3 jugadas.'],
['γ','M7 2h10v10h4v3H3v-3h4zM6 17h12l-2 5H8z','Ilusionista de palco','Alfil. Con una palmada cambia de sitio al rival más valioso de sus diagonales con el aliado que elijas. Descansa 2 jugadas.'],
['δ','M11 1l3 6v8h-4V7zM6 16h12v2h-4v5h-4v-5H6z','Lanzador de cuchillos','Torre. Lanza al primer rival de una línea contra la pieza siguiente y caen las dos. Si apunta a la dama, él también cae. Descansa 4 jugadas.'],
['ε','M12 2a10 10 0 1 0 .1 0zM12 5a7 7 0 1 1-.1 0zM12 8a4 4 0 1 0 .1 0z','Gran hipnotizador','Dama. Paraliza 3 jugadas a los rivales a 2 casillas y puede aparecer sobre cualquier paralizado para capturarlo. Descansa 3 jugadas.']
].forEach(([t,d,n,x])=>P[t]=[`<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="${d}"/></svg>`,n,x]);
/* ópera gótica: símbolos Λ Ξ Φ Ω ñ ð þ */
[['Λ','Figura del coro','Peón. Al llegar a la quinta fila asciende y baja como dama.'],
['Ξ','Espectro entre bambalinas','Sale por las trampillas de las 3 últimas caídas para capturar. Descansa 3 jugadas.'],
['Φ','Musa redentora','Al capturar, devuelve como peón a una pieza aliada caída.'],
['Ω','Titiritero de sombra','Obliga a una pieza rival a capturar un cebo. Descansa 3 jugadas.'],
['ñ','Diva bipartita','Se divide en una mitad alfil y otra torre. Si caen ambas, queda eliminada.']].forEach(([t,n,d])=>P[t]=['',n,d]);
P['ð']=['','Diva (mitad alfil)','Alfil. Si cae la otra mitad, vuelve a ser Diva en 2 jugadas.'];P['þ']=['','Diva (mitad torre)','Torre. Si cae la otra mitad, vuelve a ser Diva en 2 jugadas.'];
const isP=t=>t=='Λ'||t=='P'||t=='I'||t=='E'||t=='H'||t=='a'||t=='p'||t=='j'||t=='d'||t=='A'||t=='Δ'||t=='α',LV={'ε':'R','δ':'B','Γ':'B',Q:'R',U:'R',R:'B',T:'B'};
const O=[[1,0],[-1,0],[0,1],[0,-1]],X=[[1,1],[1,-1],[-1,1],[-1,-1]],A=[...O,...X],L=[[1,2],[2,1],[-1,2],[-2,1],[1,-2],[2,-1],[-1,-2],[-2,-1]];
let S,hist,sel=null,moves=[],pending=null;
const $=id=>document.getElementById(id),inb=(r,c)=>r>=0&&r<8&&c>=0&&c<8,other=s=>s=='w'?'b':'w';
const at=(b,r,c)=>inb(r,c)?b[r*8+c]:undefined;
/* PLAN PARA CUANDO SE ACABEN LAS LETRAS (todavía no hace falta)
   Hoy cada pieza es un solo carácter. Sin letras libres: se aplicó el paso 1. Egipto usa Δ Θ Π Σ Ψ.
   Ópera gótica usa Λ Ξ Φ Ω ñ ð þ (ð y þ son las mitades de la Diva).
   Quedan sin usar, por ejemplo: ß Γ.

   Paso 1: seguir con un carácter, pero fuera del alfabeto inglés (Δ Θ Λ Ξ Π Σ Φ Ψ Ω ñ ß).
     - No usar emojis: ocupan 2 posiciones y rompen las cadenas de 8 casillas de EJERCITO.
     - Anotar junto a cada símbolo qué pieza es.

   Por cada pieza nueva, revisar:
     - P (icono, nombre, explicación), V (valor) y sus dibujos.
     - Listas de letras escritas a mano: isP (peones), LV (degradación),
       'KRTZnrhtwzΣ' y 'RTZnrhtwzΣΩ' (enroque), 'ng', 'KQRBN' en clasica() y 'KQRBNP' en menu.js.
   Por cada ejército nuevo: EJERCITO, las opciones de #mode y #foe en el HTML,
     EJ en menu.js y ESCUDOS.

   Paso 2 (solo si los símbolos se vuelven difíciles de mantener): identificadores
     con nombre ('dragon'), filas como listas en vez de cadenas, propiedades en P
     (peon, enroca, clasica) en lugar de las listas a mano, y convertir el ejército
     guardado en 'ejercito-propio' para no perderlo.

   Interfaz: a partir de unas 12 entradas, lista de ejércitos en cuadrícula de escudos
     y pestañas por ejército en el creador. */
const EJERCITO={circo:['δβγεKγβδ','α'],opera:['ΩΞΦñKΦΞΩ','Λ'],cyber:['TWXUKXWT','I'],kitchen:['ZVSOKSVZ','E'],mafia:['nYLgKLYn','H'],bugs:['rqfvKfqr','a'],pirates:['holkKloh','p'],sports:['tuemKeut','j'],cold:['wcbyKbcw','d'],billar:['zsixKisz','A'],egipto:['ΣΘΠΨKΠΘΣ','Δ']};
function estadoInicial([rw,pw],[rb,pb]){
 const b=Array(64).fill(null);
 for(let c=0;c<8;c++){b[c]={t:rb[c],s:'b'};b[8+c]={t:pb,s:'b'};b[48+c]={t:pw,s:'w'};b[56+c]={t:rw[c],s:'w'}}
 const s={b,turn:'w',ep:null,half:0,rows:{w:rw,b:rb},seen:{},last:[],over:'',traps:[],pots:[],cordons:[],mines:[],rc:{w:0,b:0},tramp:[],caidas:{w:0,b:0},obliga:null};s.seen[key(s)]=1;return s}
function start(){S=estadoInicial(EJERCITO[$('mode').value],EJERCITO[$('foe').value]);hist=[];sel=null;moves=[];pending=null;draw()}
const key=s=>s.turn+s.ep+JSON.stringify([s.pots,s.cordons,s.mines,s.traps,s.rc,s.ban,s.tramp,s.caidas,s.obliga,s.b.some(p=>p?.t=='L')&&s.last])+s.b.map(p=>p?p.s+p.t+(('KRTZnrhtwzΣΓδ'.includes(p.t)&&!p.m)?'*':'')+[p.runa,p.vida,p.mark,p.inf,p.lvl,p.dg,p.cd,p.back,p.orig,p.rev,p.held,p.ch,p.ammo,p.used,p.tie,p.reb]:'.').join('');
function guarded(b,i){const p=b[i];if(p.t=='K'||p.t=='G')return false;return A.some(([y,x])=>{const q=at(b,(i>>3)+y,i%8+x);return q&&q.t=='G'&&q.s==p.s})}
/* movimientos sin comprobar jaque */
function pseudo(s,i){
 const b=s.b,p=b[i],r=i>>3,c=i%8,out=[];
 const add=(y,x,mode,extra)=>{if(!inb(y,x))return;const j=y*8+x,q=b[j];
  if(!q){if(mode!='cap')out.push({f:i,to:j,...extra})}
  else if(q.s!=p.s&&mode!='quiet'&&!guarded(b,j)&&!(q.runa&&(!extra||(extra.ranged&&p.t=='C')))&&(extra?.ranged||!armored(b,i,j)))out.push({f:i,to:j,cap:true,...extra})};
 const steps=d=>d.forEach(([y,x])=>add(r+y,c+x));
 const slide=(d,ghost)=>d.forEach(([y,x])=>{let passed=!ghost;for(let k=1;inb(r+y*k,c+x*k);k++){add(r+y*k,c+x*k);if(at(b,r+y*k,c+x*k)){if(passed)break;passed=true}}});
 switch(p.t){
  case'η':steps(L);break;
  case'β':steps(L);break;
  case'γ':{slide(X);if(p.cd)break;let e=null;X.forEach(([y,x])=>{for(let k=1;inb(r+y*k,c+x*k);k++){const n=(r+y*k)*8+c+x*k,q=b[n];if(!q)continue;if(q.s!=p.s&&q.t!='K'&&!guarded(b,n)&&(e==null||V[q.t]>V[b[e].t]))e=n;break}});
   if(e!=null)b.forEach((q,n)=>{const malo=(t,d)=>isP(t)&&(d<8||d>55);if(q&&q.s==p.s&&n!=i&&q.t!='K'&&!malo(q.t,e)&&!malo(b[e].t,n))out.push({f:i,to:i,at:n,truco:[e,n],wait:2,act:'Palmada'})})}break;
  case'δ':{slide(O);if(p.cd)break;O.forEach(([y,x])=>{const h=[];for(let k=1;h.length<2&&inb(r+y*k,c+x*k);k++){const n=(r+y*k)*8+c+x*k;if(b[n])h.push(n)}
   const[u,v]=h;if(v==null||b[u].s==p.s||b[u].t=='K'||b[v].t=='K'||guarded(b,u)||guarded(b,v))return;const dama=h.some(n=>b[n].s!=p.s&&clasica(b[n].t)=='Q');out.push({f:i,to:i,at:u,cap:true,kill:dama?[u,v,i]:h,wait:4,act:'Lanzar'})})}break;
  case'ε':{slide(A);b.forEach((q,n)=>{if(q&&q.s!=p.s&&q.held&&q.t!='K'&&!out.some(m=>m.to==n))add(n>>3,n%8,'cap')});if(p.cd)break;
   const k=[...b.keys()].filter(n=>b[n]&&b[n].s!=p.s&&b[n].t!='K'&&!b[n].held&&!guarded(b,n)&&Math.max(Math.abs((n>>3)-r),Math.abs(n%8-c))<=2);if(k.length)out.push({f:i,to:i,at:k[0],hipno:k,wait:3,act:'Hipnotizar'})}break;
  case'j':{const d=p.s=='w'?-1:1;if(inb(r+d,c)&&!at(b,r+d,c))out.push({f:i,to:i+d*8});if(r==(p.s=='w'?6:1)&&!at(b,r+d,c)&&!at(b,r+2*d,c))out.push({f:i,to:i+16*d,double:i+8*d});[-1,1].forEach(x=>{add(r+d,c+x,'cap');if(s.ep===(r+d)*8+c+x)out.push({f:i,to:s.ep,ep:i+x,cap:true})});
    const q=at(b,r+d,c);if(!p.cd&&q&&q.s!=p.s&&q.t!='K'&&!guarded(b,i+8*d)&&inb(r+2*d,c)&&!at(b,r+2*d,c))out.push({f:i,to:i+16*d,cap:true,ep:i+8*d,cool:3})}break;
  case't':slide(O);if(!p.cd)O.forEach(([y,x])=>{const hits=[];for(let k=1;k<4&&inb(r+y*k,c+x*k);k++){const n=(r+y*k)*8+c+x*k,q=b[n];if(q&&(q.s==p.s||guarded(b,n)||!'PNB'.includes(clasica(q.t))))break;if(hits.length)out.push({f:i,to:n,cap:true,ep:hits[0],hits:[...hits],cool:2});if(q)hits.push(n)}});break;
  case'd':{const d=p.s=='w'?-1:1;if(inb(r+d,c)&&!at(b,r+d,c)){out.push({f:i,to:i+d*8});if(r==(p.s=='w'?6:1)&&!at(b,r+2*d,c))out.push({f:i,to:i+16*d,double:i+8*d})}[-1,1].forEach(x=>{add(r+d,c+x,'cap');if(s.ep===(r+d)*8+c+x)out.push({f:i,to:s.ep,ep:i+x,cap:true})});
    /* golpe en cadena: hasta 3 capturas diagonales seguidas */
    const cadena=(y,x,hits)=>{for(const dx of[-1,1]){const a=y+d,z=x+dx;if(!inb(a,z))continue;const n=a*8+z,q=b[n];if(!q||q.s==p.s||q.t=='K'||guarded(b,n))continue;const h=[...hits,n];if(h.length>1)out.push({f:i,to:n,cap:true,ep:h[0],hits:h,cool:3});if(h.length<3)cadena(a,z,h)}};if(!p.cd)cadena(r,c,[])}break;
  case'c':steps(L);if(!p.cd)near(i).forEach(a=>{const q=b[a];if(q&&q.s==p.s&&q.t!='K'&&q.t!='c')pseudo(s,a).filter(m=>m.cap&&m.to!=a&&m.ep==null&&!m.hits&&!m.ranged&&b[m.to]&&b[m.to].t!='K').forEach(m=>out.push({f:i,to:m.to,at:m.to,cap:true,ally:a,cool:4,act:'Despacho'}))});break;
  case'b':{slide(X);const v=X.filter(([y,x])=>inb(r+y,c+x)).map(([y,x])=>(r+y)*8+c+x).filter(n=>b[n]&&b[n].s!=p.s&&b[n].t!='K'&&!b[n].tie);v.forEach((u,k)=>v.slice(k+1).forEach(t=>out.push({f:i,to:i,at:u,link:[u,t],act:'Vincular'})))}break;
  case'w':slide(O);break;
  case'Θ':{steps(L);if(p.cd)break;const ya=new Set(out.map(m=>m.to));
   L.forEach(([y,x])=>{const a=r+y,z=c+x;if(!inb(a,z))return;const n=a*8+z,q=b[n];if(q&&(q.s==p.s||q.t=='K'||guarded(b,n)))return;
    L.forEach(([v,u])=>{const h=a+v,k=z+u,t=h*8+k;if(!inb(h,k)||t==i||ya.has(t))return;const o=b[t];if(o&&(q||o.s==p.s||guarded(b,t)))return;ya.add(t);out.push({f:i,to:t,via:n,cool:3,...(q?{cap:true,ep:n}:o?{cap:true}:{})})})})}break;
  case'Π':slide(X);if(!p.cd)X.forEach(([y,x])=>{let a=r,z=c,rebote=false;const k=[],pts=[[c+.5,r+.5]];for(let n=0;n<16&&k.length<2;n++){if(!inb(a+y,z+x)){if(rebote)break;rebote=true;if(a+y<0||a+y>7)y=-y;if(z+x<0||z+x>7)x=-x;if(!inb(a+y,z+x))break}a+=y;z+=x;const t=a*8+z,q=b[t];if(q&&q.s!=p.s){if(q.t=='K')break;if(!guarded(b,t)&&!k.includes(t)){k.push(t);pts.push([z+.5,a+.5])}else pts.push([z+.5,a+.5])}else pts.push([z+.5,a+.5])}if(k.length)out.push({f:i,to:i,at:k[0],cap:true,kill:k,rayo:pts.slice(0,pts.findLastIndex(([px,py])=>k.includes((py-.5)*8+px-.5))+1),wait:2,act:'Rayo solar'})});break;
  case'Σ':{slide(O);const k=[0,1,2,3,4,5,6,7].map(x=>r*8+x).filter(t=>b[t]&&b[t].s!=p.s&&b[t].t!='K'&&!guarded(b,t));if(!p.cd&&k.length)out.push({f:i,to:i,at:k[0],cap:true,kill:k,wait:3,act:'Inundación'})}break;
  case'Ψ':{slide(A);if(p.cd)break;const k=A.map(([y,x])=>{for(let n=1;inb(r+y*n,c+x*n);n++){const t=(r+y*n)*8+c+x*n;if(b[t])return b[t].s!=p.s&&b[t].t!='K'&&!b[t].mark&&!guarded(b,t)?t:null}return null}).filter(t=>t!=null);if(k.length)out.push({f:i,to:i,at:k[0],petr:k,wait:2,act:'Petrificar'})}break;
  case'Δ':case'A':case'z':case's':case'i':case'x':{
   const d=p.s=='w'?-1:1,rival=n=>n!=null&&b[n]&&b[n].s!=p.s&&b[n].t!='K'&&!guarded(b,n),en=(y,x)=>inb(y,x)?y*8+x:null;
   const tiro=(kill,act,extra)=>out.push({f:i,to:i,at:kill[0],cap:true,kill,act,...extra});
   const primera=(y,x,desde=1)=>{for(let k=desde;inb(r+y*k,c+x*k);k++)if(b[(r+y*k)*8+c+x*k])return{n:(r+y*k)*8+c+x*k,k};return null};
   if(p.t=='A'||p.t=='Δ'){if(inb(r+d,c)&&!at(b,r+d,c)){out.push({f:i,to:i+d*8});if(r==(p.s=='w'?6:1)&&!at(b,r+2*d,c))out.push({f:i,to:i+16*d,double:i+8*d})}
    [-1,1].forEach(x=>{add(r+d,c+x,'cap');if(s.ep===(r+d)*8+c+x)out.push({f:i,to:s.ep,ep:i+x,cap:true})});
    const q=primera(d,0);if(p.t=='A'&&!p.used&&q&&q.k<3&&rival(q.n))[-1,1].forEach(x=>{const o=en(r+d*q.k,c+x);if(rival(o))tiro([q.n,o],'Carambola',{once:true})})}
   else if(p.t=='z'){slide(O);if(!p.cd)A.forEach(([y,x])=>{const e=en(r+y,c+x);if(!rival(e))return;const q=primera(y,x,2);tiro(q&&b[q.n].t!='K'?[e,q.n]:[e],'Saque',{wait:3})})}
   else if(p.t=='s'){steps(L);if(!p.cd)O.forEach(([y,x])=>{const q=primera(y,x),t=q&&primera(y,x,q.k+1);if(t&&rival(t.n))tiro([t.n],'Tiro de efecto',{wait:2})})}
   else if(p.t=='i'){slide(X);const u=s.undo;if(!p.cd&&u&&u.p.s!=p.s&&b[u.t]?.s==u.p.s&&!b[u.f])out.push({f:i,to:i,at:u.t,rew:u,wait:4,act:'Falta y reposición'})}
   else{slide(A);if(!p.cd){const k=A.map(([y,x])=>primera(y,x)?.n).filter(rival);if(k.length)tiro(k,'Tiro de apertura',{wait:3})}}}break;
  case'y':slide(A);[[0,1],[1,0],[1,1],[1,-1]].forEach(([y,x])=>{const fire=[1,-1].map(g=>{for(let k=1;inb(r+y*g*k,c+x*g*k);k++){const n=(r+y*g*k)*8+c+x*g*k;if(b[n])return b[n].s!=p.s&&b[n].t!='K'?n:null}return null}).filter(n=>n!=null);if(fire.length)out.push({f:i,to:i,at:fire[0],fire,ammo:true,act:'Disparar'})});break;
  case'e':slide(X);break;case'u':{steps(L);const d=p.s=='w'?-8:8,peon=near(i).find(n=>b[n]?.s==p.s&&isP(b[n].t));
    if(!p.cd&&peon!=null)L.forEach(([y,x])=>{if(!inb(r+y,c+x))return;const z=(r+y)*8+c+x,f=z+d,q=b[f];if(!b[z]&&f>7&&f<56&&q&&q.s!=p.s&&q.t!='K'&&!guarded(b,f))out.push({f:i,to:z,cap:true,ep:f,drop:[peon,f],cool:3,act:'Bajar peón'})})}break;
  case'm':slide(A);if(!p.cd)near(i).forEach(n=>{if(b[n]?.s==p.s&&isP(b[n].t))out.push({f:i,to:n,knight:true,cool:4})});break;
  case'o':steps(L);break;case'h':slide(O);break;case'k':slide(A);break;
  case'l':slide(X);if(!p.cd)X.forEach(([y,x])=>{let over=false;for(let k=1;inb(r+y*k,c+x*k);k++){if(over)add(r+y*k,c+x*k,undefined,{cool:3});if(at(b,r+y*k,c+x*k))over=true}});break;
  case'q':steps(L);break;case'r':slide(O);break;case'v':slide(A);break;
  case'f':slide(X);if(!p.cd)X.forEach(([y,x])=>{for(let k=1;inb(r+y*k,c+x*k);k++){const a=r+y*k,q=at(b,a,c+x*k);
    if(q&&q.s==p.s&&q.t!='K'&&q.t!='f'&&!(isP(q.t)&&(r==0||r==7)))out.push({f:i,to:a*8+c+x*k,swap:true,cool:2})}});break;
  case'n':slide(O);break;case'g':slide(A);break;case'Y':steps(L);break;
  case'L':{slide(X);const[a,z]=s.last;if(!p.cd&&a!=null&&a!=z){const y=(z>>3)-(a>>3),x=z%8-a%8,n=Math.max(Math.abs(y),Math.abs(x));
    let free=true;if(!y||!x||Math.abs(y)==Math.abs(x))for(let k=1;k<n;k++)if(at(b,r+Math.sign(y)*k,c+Math.sign(x)*k))free=false;
    if(free)add(r+y,c+x,undefined,{cool:2})}break}
  case'O':slide(A);break;
  case'V':steps(L);if(!p.cd)L.forEach(([y,x])=>add(r+(Math.abs(y)==2?y*1.5:y),c+(Math.abs(x)==2?x*1.5:x),undefined,{cool:2}));break;
  case'S':case'Z':(p.t=='S'?X:O).forEach(([y,x])=>{let a=r,d=c,used;const tramos=[[[c+.5,r+.5]]];for(let k=0;k<15;k++){let na=a+y,nd=d+x;
    if(!inb(na,nd)){if(used||p.cd)break;
     if(p.t=='Z'){tramos.at(-1).push([d+.5+x*.5,a+.5+y*.5]);na=(na+8)%8;nd=(nd+8)%8;tramos.push([[nd+.5-x*.5,na+.5-y*.5]])}else{const oy=na<0||na>7,ox=nd<0||nd>7;if(oy&&ox)break;if(oy){y=-y;na=a+y}else{x=-x;nd=d+x}if(!inb(na,nd))break}used=true}
    a=na;d=nd;const j=a*8+d;if(j==i)break;tramos.at(-1).push([d+.5,a+.5]);add(a,d,used&&p.t=='Z'?'quiet':undefined,used?{cool:p.t=='Z'?3:2,tramos:tramos.map(t=>[...t])}:undefined);if(b[j])break}});break;
  case'U':slide(A);break;case'T':slide(O);break;case'X':slide(X);break;case'W':steps(L);break;
  case'K':case'G':steps(A);break;
  case'Q':slide(A);break;case'R':slide(O);break;case'B':slide(X);break;
  case'F':X.forEach(([y,x])=>{let n=0;for(let k=1;inb(r+y*k,c+x*k);k++){if(n>1&&p.cd)break;add(r+y*k,c+x*k,undefined,n>1?{cool:3}:undefined);if(at(b,r+y*k,c+x*k)&&++n>2)break}});break;
  case'Γ':{slide(O);if(p.cd)break;const res=near(i).some(n=>b[n]&&b[n].s==p.s&&b[n].t!='K'&&!isP(b[n].t));
   O.forEach(([y,x])=>(res?[1,2]:[1]).forEach(k=>{const a=r+y*k,z=c+x*k,q=at(b,a,z);if(q&&q.s==p.s&&q.t!='K'&&!q.runa)out.push({f:i,to:i,at:a*8+z,runa:a*8+z,act:'Runa'})}))}break;
  case'N':steps(L);break;
  case'D':steps([...A,...L]);if(!p.cd)A.forEach(([y,x])=>{if(at(b,r+y,c+x)?.t!='K')add(r+y,c+x,'cap',{ranged:true,cool:3,act:'Descarga'})});break;
  case'J':{steps(A.map(([y,x])=>[2*y,2*x]));const saltos=out.slice();steps(O);
   saltos.forEach(m=>near(m.to).forEach(n=>{const q=b[n];if(q&&n!=i&&q.s==p.s&&q.t!='K'&&!(isP(q.t)&&(m.to<8||m.to>55)))out.push({...m,con:n})}))}break;
  case'M':steps(X);
   for(let y=-2;y<=2;y++)for(let x=-2;x<=2;x++){const q=at(b,r+y,c+x);
    if(q&&(y||x)&&q.s==p.s&&q.t!='K'&&q.t!='M'&&!(isP(q.t)&&(r==0||r==7)))out.push({f:i,to:(r+y)*8+c+x,swap:true})}
   break;
  case'C':A.forEach(([y,x])=>add(r+y,c+x,'quiet'));O.forEach(([y,x])=>[2,3].forEach(k=>add(r+k*y,c+k*x,'cap',{ranged:true})));break;
  case'Ω':slide(O);break;case'ñ':slide(A);break;case'ð':slide(X);break;case'þ':slide(O);break;case'Φ':slide(X);break;
  case'Ξ':steps(L);if(!p.cd)(s.tramp||[]).forEach(j=>{if(b[j]&&b[j].s!=p.s&&!out.some(m=>m.to==j))add(j>>3,j%8,'cap',{cool:3})});break;
  case'H':if(!p.cd)for(const x of[-1,1])for(let k=1;k<3;k++){add(r,c+x*k,undefined,{cool:2});if(at(b,r,c+x*k))break}
  case'p':if(p.lvl){p.lvl>1?slide(A):steps(A);break}
  case'a':case'E':case'I':if(p.lvl)L.forEach(([y,x])=>add(r+y,c+x,'quiet'));if(p.lvl>1)slide(X);
  case'α':case'Λ':case'P':{const d=p.s=='w'?-1:1;
   if(p.t=='α'&&!p.cd){add(r+d,c,'cap',{cool:3});for(const x of[-1,1]){const u=at(b,r+d,c+x),v=at(b,r+2*d,c+2*x),n=(r+d)*8+c+x,z=n+8*d+x;if(u&&v&&u.s!=p.s&&v.s!=p.s&&u.t!='K'&&v.t!='K'&&!guarded(b,n)&&!guarded(b,z))out.push({f:i,to:z,cap:true,ep:n,hits:[n,z],cool:3})}}
   if(inb(r+d,c)&&!at(b,r+d,c)){add(r+d,c,'quiet');if(r==(p.s=='w'?6:1)&&!at(b,r+2*d,c))add(r+2*d,c,'quiet',{double:(r+d)*8+c})}
   for(const x of[-1,1]){add(r+d,c+x,'cap');
    if(inb(r+d,c+x)&&s.ep===(r+d)*8+c+x&&isP(at(b,r,c+x)?.t)&&at(b,r,c+x).s!=p.s&&!guarded(b,r*8+c+x))out.push({f:i,to:(r+d)*8+c+x,cap:true,ep:r*8+c+x})}}
 }
 if(p.t=='E'&&!p.cd)A.forEach(([y,x])=>add(r+y,c+x,'cap',{ranged:true,cool:3}));
 if(p.t=='a'&&!p.cd)near(i).forEach(j=>{if(b[j]&&b[j].s!=p.s&&near(j).filter(k=>b[k]?.t=='a'&&b[k].s==p.s).length>1)add(j>>3,j%8,'cap',{cool:2})});
 if(p.t=='Y'&&!p.cd)out.forEach(m=>{if(m.cap){m.ranged=true;m.cool=3}});
 if(p.t!='K'){const e=near(i).find(n=>b[n]?.t=='e'&&b[n].s==p.s&&!b[n].cd);if(e!=null)L.forEach(([y,x])=>{if(!inb(r+y,c+x))return;const z=(r+y)*8+c+x;if(!out.some(m=>m.to==z))add(r+y,c+x,undefined,{coach:e})})}
 if(s.ban&&s.ban.s==p.s)for(let k=out.length;k--;)if(out[k].f==s.ban.f&&out[k].to==s.ban.t)out.splice(k,1);
 const free=out.filter(m=>(m.cap&&b[m.to]?.t=='K')||!(s.cordons||[]).some(o=>o.s!=p.s&&(o.v?(c<=o.k)!=(m.to%8<=o.k):(r<=o.k)!=((m.to>>3)<=o.k))));
 if(p.held)return[];
 return p.inf?free.filter(m=>!m.cap):free;
}
const attacked=(s,j,by)=>s.b.some((p,i)=>p&&p.s==by&&pseudo(s,i).some(m=>m.cap&&m.to==j));
const inCheck=(s,side)=>attacked(s,s.b.findIndex(p=>p&&p.t=='K'&&p.s==side),other(side));
/* después de cada jugada: minas y piezas vinculadas */
function apply(s,m,promo){
 s={...s,b:s.b.map((q,i)=>q?.t=='Δ'&&q.id==null?{...q,id:i+1}:q)};
 const z=aplicarBase(s,m,promo),b=z.b;z.renace=null;let mines=s.mines||[];
 const pisadas=mines.filter(x=>b[x.i]);
 pisadas.forEach(x=>[x.i,...near(x.i)].forEach(n=>{if(b[n]&&b[n].t!='K')b[n]=null}));
 mines=mines.filter(x=>!pisadas.includes(x));
 const p=s.b[m.f];
 if(m.con!=null&&b[m.to]&&b[m.con]){const rana=b[m.to];b[m.to]={...b[m.con],m:true};b[m.con]=rana}
 if(p.t=='w'&&m.to!=m.f&&!b[m.f]&&mines.filter(x=>x.s==p.s).length<2)mines=[...mines,{i:m.f,s:p.s}];
 const cuenta=t=>t.reduce((o,q)=>(q?.tie&&(o[q.tie]=(o[q.tie]||0)+1),o),{}),antes=cuenta(s.b),ahora=cuenta(b);
 b.forEach((q,n)=>{if(q?.tie&&antes[q.tie]==2&&ahora[q.tie]==1&&q.t!='K')b[n]=null});
 z.mines=mines;
 /* ópera: trampillas, coro, musa y diva */
 const me=p.s,muertes=m.cap||m.kill?[...(m.kill||[m.ep??m.to]),...(m.hits||[])]:[];
 z.tramp=[...(s.tramp||[]).filter(i=>!muertes.includes(i)),...new Set(muertes)].slice(-3);
 const n=(t,c)=>t.filter(q=>q?.s==c).length;
 z.caidas={...(s.caidas||{w:0,b:0})};for(const c of['w','b'])z.caidas[c]+=Math.max(0,n(s.b,c)-n(b,c));
 if(p.t=='Λ'&&b[m.to]?.t=='Λ'&&(me=='w'?(m.to>>3)<=3:(m.to>>3)>=4))b[m.to]={...b[m.to],t:'Q'};
 if(p.t=='Φ'&&m.cap&&z.caidas[me]){const f=me=='w'?48:8,h=[m.to%8,0,1,2,3,4,5,6,7].map(c=>f+c).find(i=>!b[i]);if(h!=null){b[h]={t:'Λ',s:me,m:true};z.caidas[me]--}}
 b.forEach((q,i)=>{if(q?.reco&&q.s==me)b[i]=q.reco==1?{...q,t:'ñ',reco:0}:{...q,reco:q.reco-1}});
 for(const c of['w','b']){const m2=t=>t.filter(q=>q?.s==c&&(q.t=='ð'||q.t=='þ'));
  if(m2(s.b).length==2&&m2(b).length==1){const i=b.findIndex(q=>q?.s==c&&(q.t=='ð'||q.t=='þ'));b[i]={...b[i],reco:2}}}
 z.obliga=m.susurra!=null?{s:other(me),i:m.susurra}:null;
 s.b.forEach((q,i)=>{if(!q?.id||q.reb||(promo&&i==m.f)||b.some(o=>o?.id==q.id))return;const h=(q.s=='w'?48:8)+i%8,donde=i==m.f?m.to%8:i%8,t=h-i%8+(i==m.to&&m.swap?m.f%8:donde);if(!b[t]){b[t]={t:'Δ',s:q.s,m:true,id:q.id,reb:true};z.renace=[i,t]}});
 const sencilla=m.con==null&&m.f!=m.to&&!m.swap&&!m.ranged&&!m.castle&&!m.drop&&m.ally==null&&!m.hits&&m.ep==null&&!m.launch&&!m.hook;
 z.undo=sencilla?{f:m.f,t:m.to,p:s.b[m.f],v:s.b[m.to]}:null;z.ban=m.rew?{s:m.rew.p.s,f:m.rew.f,t:m.rew.t}:null;return z}
function aplicarBase(s,m,promo){
 const b=s.b.slice(),p={...b[m.f],m:true};
 if(m.swap){b[m.f]={...b[m.to],m:true};b[m.to]=p}
 else if(m.launch)b[m.f]=null;
 else if(m.ranged)b[m.to]=null;
 else if(m.knight)b[m.to]={...b[m.to],t:'N'};
  else if(m.truco){const[u,v]=m.truco,x=b[u];b[u]={...b[v],m:true};b[v]={...x,m:true}}
  else if(m.hipno)m.hipno.forEach(n=>b[n]={...b[n],held:3});
  else if(m.kill)m.kill.forEach(n=>b[n]=null);
  else if(m.petr)m.petr.forEach(n=>b[n]={...b[n],mark:2,held:2});
  else if(m.rew){const u=m.rew;b[u.f]=u.p;b[u.t]=u.v}
  else if(m.runa!=null){}
  else if(m.link)m.link.forEach(n=>b[n]={...b[n],tie:m.link.join('-')});
  else if(m.ally!=null){b[m.to]={...b[m.ally],m:true};b[m.ally]=p;b[m.f]=null}
  else{b[m.f]=null;if(m.ep!=null)b[m.ep]=null;m.hits?.forEach(n=>b[n]=null);b[m.to]=promo?{t:promo,s:p.s,m:true,tie:p.tie}:p;
  if(m.castle){b[m.castle[1]]={...b[m.castle[0]],m:true};b[m.castle[0]]=null}}
 if(m.drop){const[a,z]=m.drop;b[z]={...b[a],m:true};b[a]=null}
 return{...s,b,turn:other(s.turn),ep:m.double??null,half:(m.cap||isP(s.b[m.f].t))?0:s.half+1,last:[m.f,m.launch?m.f:m.to],...effects(s,b,m,p)};
}
const near=i=>A.map(([y,x])=>[(i>>3)+y,i%8+x]).filter(([r,c])=>inb(r,c)).map(([r,c])=>r*8+c);
/* cuentas atrás y habilidades de las ciberpiezas */
function effects(s,b,m,p){
 const me=p.s,rc={...s.rc},con=(i,x)=>{if(b[i])b[i]={...b[i],...x}};let traps=s.traps,pots=s.pots,cordons=s.cordons.map(o=>o.s!=me?{...o,t:o.t-1}:o).filter(o=>o.t>0);
 b.forEach((q,i)=>{if(q&&q.s==me&&q.back)b[i]=q.back==1?{...q,t:q.orig,orig:undefined,back:0}:{...q,back:q.back-1}});
 if(rc[me])rc[me]--;
 b.forEach((q,i)=>{if(!q||q.s!=me)return;const n={...q};for(const k of['mark','inf','cd','rev','held'])if(n[k])n[k]--;if(n.vida)n.vida--;b[i]=q.mark==1||q.vida==1?null:n});
  pots=pots.map(o=>o.s==me?{...o,t:o.t-1}:o).filter(o=>{if(o.t>0)return true;
  const q=b[o.i],pot={t:'O',s:o.s,m:true};if(!q||(q.s!=o.s&&q.t!='K'))b[o.i]=pot;else if(!b[o.from])b[o.from]=pot;return false});
 /* las runas se gastan con los turnos rivales; bajo un Guardián quedan en reserva */
 b.forEach((q,i)=>{if(q?.runa&&q.s!=me&&!guarded(b,i))b[i]={...q,runa:q.runa-1}});
 if(m.runa!=null){con(m.runa,{runa:2});con(m.f,{cd:3});return{traps,rc,pots,cordons}}
 if(m.coach!=null&&b[m.coach])b[m.coach]={...b[m.coach],cd:3};
 if(m.susurra!=null){con(m.f,{cd:3});return{traps,rc,pots,cordons}}
 if(m.split!=null){b[m.f]={...b[m.f],t:'ð'};b[m.split]={t:'þ',s:me,m:true};return{traps,rc,pots,cordons}}
 if(m.kill||m.petr||m.rew||m.truco||m.hipno){con(m.f,m.once?{used:true}:{cd:m.wait});return{traps,rc,pots,cordons}}
 if(m.link)return{traps,rc,pots,cordons};
 if(m.ally!=null){con(m.ally,{cd:4});return{traps,rc,pots,cordons}}
 if(m.ammo){m.fire.forEach(n=>b[n]=null);const q=b[m.f],a=(q?.ammo??12)-2;con(m.f,a>0?{ammo:a}:{t:'Q'});return{traps,rc,pots,cordons}}
 if(m.knight){con(m.f,{cd:4});return{traps,rc,pots,cordons}}
 if(m.cordon){con(m.f,{cd:4});return{traps,rc,pots,cordons:[...cordons.filter(o=>o.s!=me),{...m.cordon,s:me,t:2}]}}
 if(m.forge){const[i,j]=m.forge,x=b[i],y=b[j];if(x&&y){b[i]={...x,t:y.t,orig:x.t,back:3};b[j]={...y,t:x.t,orig:y.t,back:3}}con(m.f,{cd:4});return{traps,rc,pots,cordons}}
 if(m.launch)return{cordons,traps,rc,pots:[...pots,{s:me,i:m.to,from:m.f,t:2}]};
  b.forEach((q,i)=>{if(q&&q.s==me&&q.t=='k')b[i]={...q,ch:Math.min(4,(q.ch||0)+1)}});
 if(m.hook){const[j,d]=m.hook,q=b[j];b[j]=null;if(q)b[d]={...q,held:1,m:true};con(m.f,{cd:3});return{traps,rc,pots,cordons}}
 if(m.fire){m.fire.forEach(j=>{if(b[j]&&b[j].s!=me&&b[j].t!='K')b[j]=null});con(m.f,{ch:0});return{traps,rc,pots,cordons}}
 const at1=m.ranged?m.f:m.to;
 if(!b[at1])return{traps,rc,pots,cordons};
 const u={...b[at1]},victim=m.cap?s.b[m.ep??m.to]:null;b[at1]=u;
 if(m.cool)u.cd=m.cool;
 if(u.t=='q'&&m.cap)u.rev=3;
 if(u.t=='β'&&m.f!=m.to&&!b[m.f]&&!b.some(q=>q?.t=='η'&&q.s==me))b[m.f]={t:'η',s:me,m:true,vida:3};
 if(u.t=='o'&&!u.cd)near(at1).forEach(j=>{const q=b[j];if(!q||q.s==me||q.t=='K')return;
  if(promotes(q)){b[j]=null;u.cd=2;return}
  const y=(j>>3)*2-(at1>>3),x=(j%8)*2-at1%8;if(inb(y,x)&&!b[y*8+x]){b[y*8+x]={...q,m:true};b[j]=null;u.cd=2}});
 if(u.t=='v'&&!u.cd){
  const dist=(x,y)=>Math.max(Math.abs((x>>3)-(y>>3)),Math.abs(x%8-y%8));
  const prey=[...b.keys()].filter(j=>b[j]&&b[j].s!=me&&b[j].t!='K'&&dist(j,at1)<=2).sort((x,y)=>V[b[y].t]-V[b[x].t]);
  for(const j of prey){const tmp={...s,b,cordons};
   const flee=pseudo(tmp,j).filter(n=>!n.cap&&!n.swap).filter(n=>{const c=b.slice();c[n.to]=c[j];c[j]=null;const z={...tmp,b:c};return!inCheck(z,b[j].s)&&!inCheck(z,me)}).sort((x,y)=>dist(y.to,at1)-dist(x.to,at1))[0];
   if(flee){b[flee.to]={...b[j],m:true};b[j]=null;u.cd=3;break}}
 }
 if(victim?.t=='U'&&u.t!='K')u.mark=3;
 if((u.t=='I'||u.t=='p')&&m.cap)u.lvl=Math.min(2,(u.lvl||0)+1);
 const foe=i=>b[i]&&b[i].s!=me&&b[i].t!='K';
 if(u.t=='T'&&m.cap&&!u.cd){u.cd=3;near(at1).filter(foe).forEach(i=>{const q=b[i];if(!q.dg&&q.t!='P')b[i]={...q,t:LV[q.t]||'P',dg:true,lvl:0}})}
 if(u.t=='W'){const first=near(at1).filter(foe),all=new Set(first);first.forEach(i=>near(i).filter(foe).forEach(j=>all.add(j)));all.forEach(i=>b[i]={...b[i],inf:3})}
 const hit=traps.find(t=>t.i==m.to&&t.s!=me);
 if(hit&&u.t!='K'&&!m.ranged){b[m.to]=null;traps=traps.filter(t=>t!=hit)}
 if(p.t=='X'&&!m.swap&&!rc[me]&&!traps.some(t=>t.s==me)){traps=[...traps,{i:m.f,s:me}];rc[me]=5}
 return{traps,rc,pots,cordons};
}
function legal(s,i){
 const p=s.b[i],list=pseudo(s,i).filter(m=>!inCheck(apply(s,m),p.s));
 if(p.t=='K'&&!p.m&&!inCheck(s,p.s))for(const[rc,step]of[[7,1],[0,-1]]){
  const base=i-i%8,rk=s.b[base+rc];
  if(!rk||!'RTZnrhtwzΣΩΓδ'.includes(rk.t)||rk.s!=p.s||rk.m)continue;
  let free=true;for(let j=i+step;j!=base+rc;j+=step)if(s.b[j])free=false;
  if(free&&[1,2].every(k=>!inCheck(apply(s,{f:i,to:i+step*k}),p.s)))list.push({f:i,to:i+2*step,castle:[base+rc,i+step]});
 }
 return operaticas(s,i,list);
}
function operaticas(s,i,list){
 const p=s.b[i],obligado=s.obliga&&s.obliga.s==p.s;
 if(obligado)return i==s.obliga.i?list.filter(m=>m.cap&&s.b[m.ep??m.to]&&s.b[m.ep??m.to].t!='K'):[];
 if(p.held)return list;
 const vale=m=>!inCheck(apply(s,m),p.s);
 if(p.t=='ñ')near(i).filter(j=>!s.b[j]).forEach(j=>{const m={f:i,to:i,at:j,split:j,act:'Dividirse'};if(vale(m))list.push(m)});
 if(p.t=='Ω'&&!p.cd)s.b.forEach((q,e)=>{if(!q||q.s==p.s||q.t=='K')return;const m={f:i,to:i,at:e,susurra:e,act:'Susurrar'};
  if(!vale(m))return;const z=apply(s,m);if(legal(z,e).length)list.push(m)});
 return list;
}
/* acciones de botón: olla, cordón y falsificación. Las usan la interfaz, la máquina y el final de partida */
function especiales(s,i){
 const p=s.b[i],out=[];if(!p||p.held||s.obliga?.s==p.s)return out;
 if(p.t=='O')for(let j=0;j<64;j++)if(j!=i)out.push({f:i,to:j,launch:true});
 if(p.t=='n'&&!p.cd)for(const v of[0,1])for(let j=0;j<64;j++){const k=v?j%8:j>>3;if(k<7)out.push({f:i,to:i,at:j,cordon:{v,k}})}
 if(p.t=='g'&&!p.cd){const e=eligible(s);e.forEach(a=>e.forEach(z=>{if(s.b[a].t!=s.b[z].t)out.push({f:i,to:i,at:z,forge:[a,z]})}))}
 return out.filter(m=>!inCheck(apply(s,m),p.s));
}
const acciones=(s,i)=>[...legal(s,i),...abilities(s,i),...especiales(s,i)];
const puedeMover=s=>s.b.some((p,i)=>p&&p.s==s.turn&&acciones(s,i).length);
/* para la máquina: sin repetidas y la olla solo contra piezas rivales */
function opciones(s,i){const vistas=new Set();return acciones(s,i).filter(m=>{
 if(m.launch){const q=s.b[m.to];return q&&q.s!=s.b[i].s&&q.t!='K'}
 const k=m.cordon?'c'+m.cordon.v+m.cordon.k:m.forge?'f'+[...m.forge].sort((a,b)=>a-b):null;
 if(k==null)return true;if(vistas.has(k))return false;vistas.add(k);return true})}
/* explica qué habilidad actuó, comparando antes y después */
function describe(a,m,z){
 const out=[],p=a.b[m.f],me=p.s,sq=i=>'abcdefgh'[i%8]+(8-(i>>3)),nm=q=>P[q.t][1]+(q.s=='w'?' blanco':' negro'),who=nm(p)+' ('+sq(m.f)+')';
 const say=t=>out.push(t),vs=$('rival').value!='0';
 if(m.runa!=null)say(who+' pone una runa en '+sq(m.runa)+'.');
 else if(m.truco)say(who+' da una palmada: '+m.truco.map(sq).join(' y ')+' cambian de sitio.');
 else if(m.hipno)say(who+' hipnotiza a '+m.hipno.length+' rivales.');
 else if(m.con!=null)say(who+' salta e intercambia su lugar con '+nm(a.b[m.con])+'.');
 else if(m.cordon)say(who+' levanta un cordón.');
 else if(m.hook)say(who+' arrastra con el garfio a '+nm(a.b[m.hook[0]])+', que no podrá moverse 1 turno.');
 else if(m.fire)say(who+' dispara una salva.');
 else if(m.forge)say(who+' intercambia las identidades en '+m.forge.map(sq).join(' y ')+'.');
 else if(m.launch)say(who+' lanza la olla'+(vs&&me=='w'?' hacia '+sq(m.to):'')+'. Caerá en 2 turnos.');
 else if(m.rew)say(who+' canta falta: se repone la última jugada y no se puede repetir.');
 else if(m.susurra!=null)say(who+' susurra a '+nm(a.b[m.susurra])+': debe capturar.');
 else if(m.split!=null)say(who+' se divide en dos mitades.');
 else if(m.petr)say(who+' petrifica '+m.petr.length+' piezas.');
 else if(m.kill)say(who+': '+m.act.toLowerCase()+'.');
 else if(m.link)say(who+' vincula dos piezas: si cae una, cae la otra.');
 else if(m.ally!=null)say(who+' entrega un despacho urgente.');
 else if(m.swap)say(who+' intercambia su lugar con '+nm(a.b[m.to])+'.');
 else if(m.knight)say(who+' asciende un peón a caballo.');
 else if(m.coach!=null)say(who+' salta como caballo por su entrenador.');
 else if(m.cool)say(who+': '+({D:'descarga arcana',F:'atraviesa dos piezas',j:'salta la valla',t:'carga y derriba',u:'baja un peón del bus',V:'salto largo',S:'rebote en el borde',Z:'cruza el borde',E:'aplasta sin moverse',H:'paso lateral',Y:'elimina y vuelve a su sitio',L:'copia la última jugada',a:'ataque en pareja',l:'vuela sobre otras piezas'}[p.t]||'habilidad especial')+' hacia '+sq(m.to)+(m.cap?', captura '+nm(a.b[m.ep??m.to]):'')+'. '+(z.b[m.ranged?m.f:m.to]?'Queda en '+sq(m.ranged?m.f:m.to)+(z.b[m.ranged?m.f:m.to].cd?' y descansa '+z.b[m.ranged?m.f:m.to].cd+' turnos.':'.'):'No sobrevive.'));
 else if(p.t=='C'&&m.ranged)say(who+' captura a distancia en '+sq(m.to)+'.');
 else if(p.t=='F'){const y=Math.sign((m.to>>3)-(m.f>>3)),x=Math.sign(m.to%8-m.f%8);for(let j=m.f+y*8+x;j!=m.to;j+=y*8+x)if(a.b[j]){say(who+' atraviesa una pieza.');break}}
 const end=z.b[m.to];
 if(z.renace)say('La momia renace en '+sq(z.renace[1])+'.');
 if(!m.swap&&!m.launch&&!m.cordon&&!m.forge&&!m.hook&&!m.fire&&!m.ranged&&!end)say(who+' cae en una trampa en '+sq(m.to)+'.');
 if(p.t=='X'&&vs&&me=='w'&&z.traps.length&&z.traps.some(t=>t.s==me&&t.i==m.f))say('Dejas una trampa en '+sq(m.f)+'.');
 if(end&&(end.lvl||0)>(p.lvl||0))say(nm(end)+' sube a nivel '+end.lvl+'.');
 if(p.t=='v'&&end&&end.cd==3)say('El zumbido del Avispón espanta a una pieza.');
 if(p.t=='o'&&end&&end.cd==2)say('El Coloso aplasta o empuja piezas al aterrizar.');
 z.b.forEach((q,i)=>{if(!q)return;const o=a.b[i];
  if(q.mark==3)say(nm(q)+' en '+sq(i)+' queda marcada: estallará en 3 turnos.');
  if(q.inf==3)say(nm(q)+' en '+sq(i)+' queda infectada: no puede capturar.');
  if(q.rev==3)say(nm(q)+' queda revelada.');
  if(q.dg&&o&&!o.dg)say(nm(o)+' en '+sq(i)+' baja a '+P[q.t][1]+'.')});
 a.b.forEach((q,i)=>{if(q&&q.mark==1&&q.s==me&&i!=m.f)say(nm(q)+' estalla.');if(q&&q.vida==1&&q.s==me&&i!=m.f)say('El sabueso de sombra se desvanece.');if(q&&q.back==1&&q.s==me)say(nm(q)+' recupera su identidad ('+P[q.orig][1]+').')});
 if(a.pots.some(o=>o.s==me&&o.t==1))say('La olla a presión cae.');
 const count=s=>s.b.filter(q=>q&&q.s!=me).length,lost=count(a)-count(z);
 if(lost>(m.cap?1:0)||(m.fire&&lost))say('Piezas rivales eliminadas: '+lost+'.');
 return out;
}
/* efectos de habilidad: cartel, flechas y casillas sobre el tablero */
let fxTimer,fxHasta=0;
function limpiarFx(){clearTimeout(fxTimer);clearTimeout(bannerTimer);fxHasta=0;document.querySelectorAll('.fx,.banner-capa').forEach(n=>n.remove())}
/* poderes que actúan sobre otras casillas. a = antes, S = después */
function poder(a,m){
 const p=a.b[m.f],me=p.s,quieto=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const X=i=>i%8+.5,Y=i=>(i>>3)+.5,anim=t=>quieto?'':t;
 let svg='',n,c;
 const nombre=(x,color)=>{if(!n){n=x;c=color}};
 const icono=(i,e,t=0)=>svg+=`<text x="${X(i)}" y="${Y(i)+.22}" text-anchor="middle" style="font-size:.62px;fill:#fff">${e}${anim(`<animate attributeName="opacity" values="0;0;1" keyTimes="0;${t/(t+.3)};1" dur="${t+.3}s"/>`)}</text>`;
 const onda=(i,color,r=.7,t=0)=>{if(!quieto)svg+=`<circle cx="${X(i)}" cy="${Y(i)}" r="0" style="stroke:${color};stroke-width:.12"><animate attributeName="r" from=".1" to="${r}" begin="${t}s" dur=".6s"/><animate attributeName="opacity" from="1" to="0" begin="${t}s" dur=".6s" fill="freeze"/></circle>`};
 const trazo=(d,color,w=.13,t=0)=>svg+=`<path class="fx-linea" pathLength="1" d="${d}" style="--d:${t}ms;stroke:${color};stroke-width:${w}"/>`;
 const recta=(f,to,color,t=0)=>trazo(`M${X(f)} ${Y(f)}L${X(to)} ${Y(to)}`,color,.09,t);
 const estallido=(i,color,t=0)=>{onda(i,color,1.5,t);onda(i,'#fff',1,t+.15);icono(i,'💥',t)};
 /* explosiones y caídas */
 (a.mines||[]).filter(x=>!(S.mines||[]).some(y=>y.i==x.i&&y.s==x.s)).forEach(x=>{nombre('Mina','#ff6a3d');estallido(x.i,'#ff6a3d')});
 a.b.forEach((q,i)=>{if(q?.mark==1&&q.s==me&&i!=m.f){nombre('Bomba lógica','#ff3b5c');estallido(i,'#ff3b5c')}});
 a.pots.filter(x=>x.s==me&&x.t<=1).forEach(x=>{nombre('Cae la olla','#ffa033');
  svg+=`<circle cx="${X(x.i)}" cy="${Y(x.i)}" r=".3" style="fill:#555;stroke:#fff;stroke-width:.06">${anim(`<animate attributeName="cy" from="${Y(x.i)-3}" to="${Y(x.i)}" dur=".35s"/><animate attributeName="opacity" from="1" to="0" begin=".35s" dur=".2s" fill="freeze"/>`)}</circle>`;estallido(x.i,'#ffa033',.35)});
 S.b.forEach((q,i)=>{if(!q)return;const antes=a.b[i];
  if(q.mark==3){nombre('Bomba armada','#ff3b5c');onda(i,'#ff3b5c');icono(i,'💣',.2)}
  if(q.inf==3){nombre('Infección','#7ddc3c');recta(m.to,i,'#7ddc3c');onda(i,'#7ddc3c',.6,.4);icono(i,'🦠',.45)}
  if(q.dg&&!antes?.dg){nombre('Degradación','#d86bff');recta(m.to,i,'#d86bff');icono(i,'⬇️',.45)}});
 /* trampa: al ponerla solo se muestra a quien ya puede verla en el tablero */
 const veo=document.body.dataset.prueba||($('rival').value!='0'&&(duelo()||me=='w'));
 if(veo&&S.traps.some(t=>t.s==me&&t.i==m.f&&!a.traps.some(u=>u.i==t.i))){nombre('Trampa lista','#d86bff');onda(m.f,'#d86bff');icono(m.f,'🔒',.3)}
 if(a.traps.some(t=>t.s!=me&&t.i==m.to&&!S.traps.some(u=>u.i==t.i&&u.s==t.s))){nombre('Ransomware activado','#d86bff');estallido(m.to,'#d86bff',.2)}
 if(p.t=='F'){const y=Math.sign((m.to>>3)-(m.f>>3)),x=Math.sign(m.to%8-m.f%8);
  for(let j=m.f+y*8+x;j!=m.to&&inb(j>>3,j%8);j+=y*8+x)if(a.b[j]){nombre('Atraviesa','#bfe4ff');onda(j,'#fff');icono(j,'👻',.15);break}}
 if(p.t=='v'&&S.b[m.to]?.cd==3){const de=a.b.findIndex((q,i)=>q&&q.s!=me&&!S.b[i]&&i!=m.to),al=S.b.findIndex((q,i)=>q&&q.s!=me&&!a.b[i]);
  if(de>=0&&al>=0){nombre('Zumbido','#ffd23f');onda(m.to,'#ffd23f',2.5);recta(de,al,'#ffd23f',300);icono(de,'💨',.3)}}
 if(p.t=='o'&&S.b[m.to]?.cd==2){nombre('Pisotón','#ffa033');onda(m.to,'#ffa033',1.6,.15);
  near(m.to).forEach(j=>{const q=a.b[j];if(!q||q.s==me||S.b[j])return;const y=(j>>3)*2-(m.to>>3),x=(j%8)*2-m.to%8;
   if(!promotes(q)&&inb(y,x)){recta(j,y*8+x,'#ffa033',300)}else icono(j,'💥',.25)})}
 if(p.t=='r'&&S.b[m.to]){const d=me=='w'?-1:1;for(let k=1;k<4&&inb((m.to>>3)+d*k,m.to%8);k++){const y=(m.to>>3)+d*k,x=m.to%8;nombre('Coraza frontal','#bfe4ff');
  trazo(`M${x+.15} ${y+.5-d*.2}Q${x+.5} ${y+.5+d*.25} ${x+.85} ${y+.5-d*.2}`,'#bfe4ff',.1,k*130)}}
 if(p.t=='a'&&m.cool){nombre('Ataque en pareja','#ff6a3d');near(m.to).filter(k=>k!=m.f&&a.b[k]?.t=='a'&&a.b[k].s==me).forEach(k=>recta(k,m.to,'#ff6a3d'));onda(m.to,'#ff6a3d',.8,.35)}
 if(p.t=='V'&&m.cool){nombre('Salto largo','#3fd8e8');[0,.2,.4].forEach(t=>onda(m.f,'#3fd8e8',.8,t));onda(m.to,'#fff',1,.45)}
 if(p.t=='l'&&m.cool){nombre('Vuelo fantasma','#bfe4ff');const y=Math.sign((m.to>>3)-(m.f>>3)),x=Math.sign(m.to%8-m.f%8);
  for(let j=m.f+y*8+x;j!=m.to&&inb(j>>3,j%8);j+=y*8+x){onda(j,'#bfe4ff',.55,.1);if(a.b[j])icono(j,'🪶',.2)}}
 return n?{n,c,svg}:null}
function tipoFx(a,m){const p=a.b[m.f];
 const extra=poder(a,m);if(extra)return[extra.n,extra.c];
 if(m.runa!=null)return['Runa de protección','#7fd0ff'];
 if(m.con!=null)return['Salto e intercambio','#4ee08a'];
 if(p.t=='D'&&m.ranged)return['Descarga arcana','#b792ff'];
 if(p.t=='C'&&m.ranged)return['Disparo de catapulta','#ffa033'];
 if(p.t=='E'&&m.ranged)return['Aplastón','#ffd23f'];
 if(m.tramos)return[p.t=='Z'?'Cruza el borde':'Rebote','#3fd8e8'];
 if(m.rew)return['Falta y reposición','#ffd23f'];
 if(m.petr)return['Petrificar','#d9a94a'];
 if(p.t=='Θ'&&m.cool)return['Doble salto','#3fd8e8'];
 if(m.kill)return[m.act,p.t=='Π'?'#ffd23f':p.t=='Σ'?'#3aa8ff':'#4ee08a'];
 if(m.link)return['Pacto de archivos','#d86bff'];
 if(m.ally!=null)return['Despacho urgente','#3fd8e8'];
 if(m.hits&&p.t=='d')return['Golpe en cadena','#ff6a3d'];
 if(m.knight)return['Espaldarazo','#ffd23f'];
 if(m.coach!=null)return['Salto de banda','#4ee08a'];
 if(m.hits)return['Carga','#ff6a3d'];
 if(m.drop)return['Bajada del bus','#ffa033'];
 if(p.t=='j'&&m.cool)return['Salto de valla','#4ee08a'];
 if(m.cordon)return['Barrera láser','#ff3b5c'];
 if(m.forge)return['Identidades cambiadas','#d86bff'];
 if(m.swap)return['Intercambio','#3fd8e8'];
 if(m.launch)return['Lanzamiento','#ffa033'];
 if(m.hook)return['Garfio','#ffa033'];
 if(m.fire)return['Salva','#ff6a3d'];
 if(p.t=='L'&&m.cool)return['Jugada copiada','#a57be8'];
 if(m.ranged)return['Golpe y regreso','#ffd23f'];
 if(isP(p.t)&&(m.f>>3)==(m.to>>3))return['Paso lateral','#4ee08a'];
 if(m.cool)return['Habilidad','#ffd23f'];
 return null}
function fx(a,m){
 const renace=S.renace,t=tipoFx(a,m)||(renace&&['Renacer','#d9a94a']);if(!t)return;
 const color=t[1],board=$('board'),marco=board.parentElement,quieto=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const X=i=>i%8+.5,Y=i=>(i>>3)+.5;
 let svg='';
 const casilla=(i,c=color)=>svg+=`<rect class="fx-casilla" x="${i%8+.05}" y="${(i>>3)+.05}" width=".9" height=".9" rx=".1" style="stroke:${c};fill:${c}"/>`;
 /* curva=0 recta; otro valor la arquea. La punta se calcula con la tangente final */
 const flecha=(f,to,{c=color,curva=0,espera=0,vuelta=false}={})=>{
  const x1=X(f),y1=Y(f),x2=X(to),y2=Y(to),d=Math.hypot(x2-x1,y2-y1)||1,cx=(x1+x2)/2-(y2-y1)/d*curva,cy=(y1+y2)/2+(x2-x1)/d*curva;
  const ang=Math.atan2(y2-cy,x2-cx),pt=(r,g)=>`${x2-r*Math.cos(ang+g)},${y2-r*Math.sin(ang+g)}`;
  svg+=`<g style="--d:${espera}ms"><path class="${vuelta?'fx-vuelta':'fx-linea'}" pathLength="1" d="M${x1} ${y1}Q${cx} ${cy} ${x2} ${y2}" style="stroke:${c}"/><polygon class="fx-punta" points="${x2},${y2} ${pt(.34,.5)} ${pt(.34,-.5)}" style="fill:${c}"/></g>`};
 const impacto=(i,t)=>{if(!quieto)svg+=`<circle cx="${X(i)}" cy="${Y(i)}" r="0" style="stroke:#fff;stroke-width:.1"><animate attributeName="r" from=".1" to=".65" begin="${t}s" dur=".35s"/><animate attributeName="opacity" from="1" to="0" begin="${t}s" dur=".35s" fill="freeze"/></circle>`};
 if(m.runa!=null){casilla(m.f);casilla(m.runa);flecha(m.f,m.runa)}
 else if(m.con!=null){casilla(m.f);flecha(m.f,m.to);casilla(m.con);flecha(m.con,m.to,{curva:.7,espera:350})}
 else if(m.cordon){const{v,k}=m.cordon,z=k+1;
  svg+=`<path class="fx-laser" pathLength="1" d="${v?`M${z} 0V8`:`M0 ${z}H8`}"/>`;casilla(m.f)}
 else if(m.forge){const[i,j]=m.forge;casilla(i);casilla(j);flecha(i,j,{curva:.9});flecha(j,i,{curva:.9});casilla(m.f,'#fff')}
 else if(m.petr){casilla(m.f);m.petr.forEach((n,k)=>{casilla(n);flecha(m.f,n,{espera:k*60});
   svg+=`<rect class="fx-vuelta" x="${n%8+.14}" y="${(n>>3)+.14}" width=".72" height=".72" rx=".2" style="--d:${450+k*60}ms;stroke:#ddd;fill:#8d8577;fill-opacity:.75"/>`})}
 else if(m.ranged&&a.b[m.f].t=='C'){casilla(m.f,'#fff');casilla(m.to);const x1=X(m.f),y1=Y(m.f),x2=X(m.to),y2=Y(m.to),arco=`M${x1} ${y1}Q${(x1+x2)/2} ${Math.min(y1,y2)-1.5} ${x2} ${y2}`;
   svg+=`<path class="fx-vuelta" d="${arco}" style="--d:0ms;stroke:${color};stroke-width:.06"/>`;
   if(!quieto)svg+=`<circle r=".2" style="fill:#444;stroke:#fff;stroke-width:.05"><animateMotion dur=".5s" fill="freeze" path="${arco}"/></circle>`;impacto(m.to,.5)}
 else if(m.ranged&&'ED'.includes(a.b[m.f].t)){casilla(m.f,'#fff');casilla(m.to);flecha(m.f,m.to);impacto(m.to,.3)}
 else if(m.hits&&a.b[m.f].t=='d'){casilla(m.f);[m.f,...m.hits].slice(1).forEach((n,k)=>{casilla(n);flecha(k?m.hits[k-1]:m.f,n,{espera:k*350,curva:.35})})}
 else if(m.kill&&'zA'.includes(a.b[m.f].t)){casilla(m.f,'#fff');m.kill.forEach((n,k)=>{casilla(n);flecha(k?m.kill[k-1]:m.f,n,{espera:k*400,c:k?'#fff':color});impacto(n,.4+k*.4)})}
 else if(m.tramos){casilla(m.f);casilla(m.to);const d=m.tramos.map(t=>'M'+t.join('L')).join('');
   svg+=`<path class="fx-linea" pathLength="1" d="${d}" style="--d:0ms;stroke:${color}"/>`}
 else if(m.rayo){casilla(m.f);svg+=`<path class="fx-linea" pathLength="1" d="M${m.rayo.join('L')}" style="--d:0ms;stroke:${color};stroke-width:.2"/>`;m.kill.forEach(n=>casilla(n,'#ff6a3d'))}
 else if(a.b[m.f].t=='Σ'&&m.kill){const y=m.f>>3,ola=(dy)=>{let d=`M0 ${y+dy}`;for(let k=0;k<8;k++)d+=`q.25 -.18 .5 0t.5 0`;return d};
   svg+=`<rect x="0" y="${y+.05}" width="8" height=".9" style="fill:${color};fill-opacity:.45">${quieto?'':`<animate attributeName="x" from="${X(m.f)}" to="0" dur=".5s"/><animate attributeName="width" from="0" to="8" dur=".5s"/>`}</rect>`;
   [.3,.7].forEach(dy=>svg+=`<path class="fx-linea" pathLength="1" d="${ola(dy)}" style="--d:150ms;stroke:#bfe4ff;stroke-width:.07"/>`);casilla(m.f,'#fff');m.kill.forEach(n=>casilla(n,'#ff6a3d'))}
 else if(m.via!=null){casilla(m.f);casilla(m.via);casilla(m.to);flecha(m.f,m.via,{curva:.6});flecha(m.via,m.to,{curva:.6,espera:450})}
 else if(m.kill){casilla(m.f);m.kill.forEach((n,k)=>{casilla(n);flecha(m.f,n,{espera:k*100,curva:a.b[m.f].t=='s'?1.4:0})})}
 else if(m.rew){casilla(m.rew.t);casilla(m.rew.f);flecha(m.rew.t,m.rew.f,{vuelta:true})}
 else if(m.link){const[u,v]=m.link;casilla(u);casilla(v);flecha(u,v,{curva:.6});flecha(v,u,{curva:.6})}
 else if(m.ally!=null){casilla(m.to);flecha(m.ally,m.to);flecha(m.f,m.ally,{espera:300})}
 else if(m.swap){casilla(m.f);casilla(m.to);flecha(m.f,m.to,{curva:.7});flecha(m.to,m.f,{curva:.7})}
 else if(m.hook){const[q,d]=m.hook;casilla(q);casilla(d);flecha(m.f,q);flecha(q,d,{c:'#fff',curva:.6,espera:400})}
 else if(m.launch)casilla(m.f);
 else if(m.fire){casilla(m.f);m.fire.forEach((i,n)=>{casilla(i);flecha(m.f,i,{espera:n*120})})}
 else if(m.ranged){casilla(m.f,'#fff');casilla(m.to);flecha(m.f,m.to,{curva:1});flecha(m.to,m.f,{curva:1,espera:500,vuelta:true})}
 else{
  if(a.b[m.f].t=='L'&&m.cool&&a.last.length){const[o,d]=a.last;casilla(o,'#fff');casilla(d,'#fff');flecha(o,d,{c:'#fff',vuelta:true})}
  casilla(m.f);casilla(m.to);flecha(m.f,m.to,{espera:m.cool?350:0,curva:m.cool?.5:0})}
 if(renace){casilla(renace[1],'#d9a94a');flecha(renace[0],renace[1],{c:'#d9a94a',curva:.8,espera:300,vuelta:true})}
 const capa=document.createElement('div');capa.className='fx'+(quieto?' quieto':'');capa.setAttribute('aria-hidden','true');
 capa.style.cssText=`left:${board.offsetLeft+board.clientLeft}px;top:${board.offsetTop+board.clientTop}px;width:${board.clientWidth}px;height:${board.clientHeight}px;--c:${color}`;
 capa.innerHTML=`<svg viewBox="0 0 8 8">${svg}${poder(a,m)?.svg||''}</svg>`;
 marco.append(capa);fxHasta=Math.max(fxHasta,Date.now()+1900);fxTimer=setTimeout(limpiarFx,1900);
}
/* animaciones: deslizar, saltar, atacar a distancia y desvanecer */
function animate(a,m,z){
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const el=$('board').children,w=el[0].offsetWidth,piece=i=>el[i].querySelector('.p');
 const off=(from,to)=>`translate(${(from%8-to%8)*w}px,${((from>>3)-(to>>3))*w}px)`;
 const slide=(from,to)=>{const n=piece(to);if(!n)return;
  const y=Math.abs((from>>3)-(to>>3)),x=Math.abs(from%8-to%8),jump=y&&x&&y!=x;
  n.style.zIndex=5;
  const frames=[{transform:off(from,to)},{transform:'none'}];
  if(jump)frames.splice(1,0,{transform:`translate(${(from%8-to%8)*w/2}px,${((from>>3)-(to>>3))*w/2-w*.4}px) scale(1.25)`});
  n.animate(frames,{duration:jump?180:150,easing:'ease-in-out'}).onfinish=()=>n.style.zIndex='';};
 const same=(p,q)=>p&&q&&p.s==q.s&&p.t==q.t,used=new Set(),done=new Set();
 const move=(from,to)=>{used.add(from);done.add(to);slide(from,to)};
 if(z.renace){const j=z.renace[1];done.add(j);piece(j)?.animate([{opacity:0,transform:'scale(.2)'},{opacity:1,transform:'none'}],{duration:400,delay:300,fill:'backwards'})}
 if(m.via!=null){used.add(m.f);done.add(m.to);const p=(i,alto=0)=>`translate(${(i%8-m.to%8)*w}px,${((i>>3)-(m.to>>3)-alto)*w}px)`,medio=(i,j)=>`translate(${((i%8+j%8)/2-m.to%8)*w}px,${(((i>>3)+(j>>3))/2-(m.to>>3)-.5)*w}px) scale(1.25)`;
  piece(m.to)?.animate([p(m.f),medio(m.f,m.via),p(m.via),medio(m.via,m.to),'none'].map(transform=>({transform})),{duration:600,easing:'ease-in-out'})}
 else if(m.ranged&&'CED'.includes(a.b[m.f].t)){used.add(m.f);done.add(m.f)}
 else if(m.tramos){used.add(m.f);done.add(m.to);const t=(x,y)=>`translate(${(x-.5-m.to%8)*w}px,${(y-.5-(m.to>>3))*w}px)`;
  let frames=m.tramos.flat().map(([x,y])=>({transform:t(x,y),opacity:1}));
  if(a.b[m.f].t=='Z'){const[u,v]=m.tramos,pt=(p,o,offset)=>({transform:t(...p),opacity:o,offset});frames=[pt(u[0],1,0),pt(u.at(-1),0,.48),pt(v[0],0,.52),pt(v.at(-1),1,1)]}
  piece(m.to)?.animate(frames,{duration:550,easing:'ease-in-out'})}
 else if(m.hits&&a.b[m.f].t=='d'){used.add(m.f);done.add(m.to);const t=i=>`translate(${(i%8-m.to%8)*w}px,${((i>>3)-(m.to>>3))*w}px)`;
  piece(m.to)?.animate([m.f,...m.hits].map(i=>({transform:t(i)})),{duration:350*m.hits.length,easing:'ease-in-out'})}
 else if(m.ranged){const n=piece(m.f);used.add(m.f);done.add(m.f);
  if(n){n.style.zIndex=5;n.animate([{transform:'none'},{transform:off(m.to,m.f)},{transform:'none'}],{duration:180,easing:'ease-in-out'}).onfinish=()=>n.style.zIndex=''}}
 else if(m.con!=null){move(m.f,m.con);move(m.con,m.to)}
 else if(m.f!=m.to&&!m.launch&&!m.knight&&m.ally==null&&z.b[m.to]){move(m.f,m.to);if(m.swap)move(m.to,m.f)}
 if(m.castle)move(...m.castle);
 /* piezas desplazadas: huida, empujón o garfio */
 z.b.forEach((q,j)=>{if(!q||done.has(j)||same(a.b[j],q))return;
  const i=a.b.findIndex((p,i)=>!used.has(i)&&same(p,q)&&!same(z.b[i],p));if(i>=0)move(i,j)});
 /* piezas eliminadas */
 const espera=i=>{const t=a.b[m.f].t,k=(m.kill||m.hits)?.indexOf(i)??-1;return t=='C'&&m.ranged?500:t=='E'&&m.ranged?300:k>=0&&'zAd'.includes(t)?350+k*380:60};
 a.b.forEach((p,i)=>{if(!p||used.has(i)||(z.b[i]&&z.b[i].s==p.s))return;
  const g=document.createElement('span');g.className='p '+p.s;g.innerHTML=CL[p.t+p.s]||P[p.t][0];el[i].prepend(g);
  g.animate([{opacity:1,transform:'none'},{opacity:0,transform:'scale(.3) rotate(25deg)'}],{duration:160,delay:espera(i),fill:'forwards'}).onfinish=()=>g.remove()});
}
/* banner sobre el tablero: nombre de la habilidad y lo que pasó */
let bannerTimer;
function popup(news,prev,m){
 const t=tipoFx(prev,m);if(!t&&!news.length)return;
 const board=$('board'),lado=prev.turn,vs=$('rival').value!='0';
 const quien=(lado=='w'?'♔ Blancas':'♚ Negras')+(duelo()?' (IA)':vs?lado=='w'?' (tú)':' (máquina)':'');
 const capa=document.createElement('div');capa.className='banner-capa';
 capa.style.cssText=`left:${board.offsetLeft+board.clientLeft}px;top:${board.offsetTop+board.clientTop}px;width:${board.clientWidth}px;height:${board.clientHeight}px;--c:${t?t[1]:lado=='w'?'#e8a317':'#a57be8'}`;
 /* va en la mitad contraria a la acción */
 capa.innerHTML=`<div class="banner ${((m.launch?m.f:m.at??m.to)>>3)<4?'abajo':''}"><b>${t?t[0]:quien}</b>${t?`<small>${quien}</small>`:''}${news.slice(0,2).map(x=>'<div>'+x+'</div>').join('')}${news.length>2?`<div>y ${news.length-2} más en el panel.</div>`:''}</div>`;
 board.parentElement.append(capa);
 const dura=news.length?2800:1900;fxHasta=Math.max(fxHasta,Date.now()+dura);bannerTimer=setTimeout(()=>capa.remove(),dura);
}
const enemy=p=>p.s!=($('rival').value!='0'?'w':S.turn);
function threats(i){
 const el=$('board').children,p=i==null?null:S.b[i];
 for(let j=0;j<64;j++){let hit=false;if(p&&j!=i){const b=S.b.slice();if(!b[j]||b[j].s==p.s)b[j]={t:'N',s:other(p.s)};hit=pseudo({...S,b},i).some(m=>m.cap&&m.to==j)}el[j].classList.toggle('threat',hit)}
}
let actx,muted=false;try{muted=localStorage.getItem('mute')=='1'}catch(e){}
function sound(k){
 if(muted)return;
 try{actx=actx||new AudioContext();actx.resume();
  ({move:[220],cap:[160,90],up:[440,554,659],skill:[520,390,620]})[k].forEach((f,n)=>{const o=actx.createOscillator(),g=actx.createGain(),t=actx.currentTime+n*.07;
   o.type=k=='cap'?'square':k=='skill'?'triangle':'sine';o.frequency.value=f;g.gain.setValueAtTime(.08,t);g.gain.exponentialRampToValueAtTime(.001,t+.12);o.connect(g).connect(actx.destination);o.start(t);o.stop(t+.13)})}catch(e){}
}
function play(m,promo){
 aim=false;limpiarFx();
 hist.push(S);const prev=S;S=apply(S,m,promo);const news=describe(prev,m,S);S.log=[...news,...(prev.log||[])].slice(0,30);const p0=prediccion&&prediccion.clave==key(prev)&&prediccion.r,imposible=!jugadas(comoNormal(prev)).some(x=>x.f==m.f&&x.to==m.to);
 popup(verMotor&&(imposible||m.ranged||m.swap)?['💥 El motor no la vio venir.',...news]:verMotor&&p0&&p0.mate&&(p0.m.f!=m.f||p0.m.to!=m.to)?['El motor veía mate y no se jugó.',...news]:news,prev,m);
 const skill=m.cool||m.hook||m.fire||m.forge||m.cordon||m.launch||m.swap||m.coach!=null||m.knight||m.link||m.ally!=null||m.kill||m.petr||m.rew||m.truco||m.hipno||m.runa!=null||m.con!=null;
 sound(news.some(t=>t.includes('sube a nivel'))?'up':skill?'skill':m.cap?'cap':'move');S.seen={...S.seen};const k=key(S);S.seen[k]=(S.seen[k]||0)+1;
 const any=puedeMover(S);
 if(!any)S.over=inCheck(S,S.turn)?'Jaque mate. Ganan las '+(S.turn=='w'?'negras':'blancas')+'.':'Tablas por ahogado.';
 else if(S.half>=100)S.over='Tablas por 50 jugadas sin avances ni capturas.';
 else if(S.seen[k]>=3)S.over='Tablas por repetición.';
 else if(S.b.filter(Boolean).length==2&&!S.pots.length)S.over='Tablas: solo quedan los reyes.';
 sel=null;moves=[];pending=null;draw();animate(prev,m,S);fx(prev,m);if(skill&&!matchMedia('(prefers-reduced-motion: reduce)').matches)$('board').children[m.launch?m.f:m.at??m.to].animate([{filter:'brightness(1.8)'},{filter:'none'}],180);schedule();
}
const eligible=(s=S)=>[...Array(64).keys()].filter(j=>{const q=s.b[j];return q&&q.s!=s.turn&&q.t!='K'&&!isP(q.t)&&!q.back});
function info(t){$('info').innerHTML=t?`<b>${P[t][0]} ${P[t][1]}</b><br>${P[t][2]}`:'Toca una pieza para ver cómo se mueve.'}
/* con una habilidad elegida, se marcan y se pueden tocar todas las piezas que alcanza */
const alcanza=i=>moves.every(m=>m.act)?moves.find(m=>(m.kill||m.petr||m.fire||m.hipno)?.includes(i)):undefined;
function click(i){
 if(S.over||pending||bot())return;
 const m=moves.find(m=>(m.at??m.to)==i&&!m.cool)||moves.find(m=>(m.at??m.to)==i)||alcanza(i);
 if(m&&m.first!=null){moves=especiales(S,m.f).filter(x=>x.forge[0]==m.first);return draw()}
 if(m&&m.salto){moves=legal(S,m.f).filter(x=>x.con!=null&&x.to==m.to).map(x=>({...x,at:x.con}));return draw()}
 if(m){const p=S.b[m.f];
  if(!m.ranged&&m.to!=m.f&&promotes(p)&&(m.to<8||m.to>55)){pending=m;return draw()}
  return play(m)}
 const p=S.b[i];
 aim=false;sel=p?i:null;moves=p&&p.s==S.turn?legal(S,i).filter(m=>m.runa==null&&m.con==null):[];info(p?.t);draw();
}
function draw(){
 const el=$('board');el.innerHTML='';const chk=inCheck(S,S.turn);
 S.b.forEach((p,i)=>{
  const q=document.createElement('button'),m=moves.find(m=>(m.at??m.to)==i)||alcanza(i);
  q.className='sq'+(((i>>3)+i%8)%2?' d':'')+(sel==i?' sel':'')+(S.last[0]==i?' from':S.last[1]==i?' last':'')+(m?m.swap||(m.con!=null&&m.at!=null)?' swap':m.cap||m.petr?' cap':' move':'')+(chk&&p?.t=='K'&&p.s==S.turn?' check':'');
  q.setAttribute('aria-label','abcdefgh'[i%8]+(8-(i>>3))+(p?' '+P[p.t][1]+(p.s=='w'?' blanco':' negro'):''));
  if(p)q.innerHTML=`<span class="p ${p.s}">${CL[p.t+p.s]||P[p.t][0]}${p.t.match(/[KQRBNP]/)?'\uFE0E':''}</span>`;
  for(const[c,l]of[['st',[p?.vida&&'⏳'+p.vida,p?.mark&&'💣'+p.mark,p?.inf&&'🐛'+p.inf,p?.cd&&'💤'+p.cd,p?.runa&&'🔰'+p.runa,p?.back&&'🎭'+p.back,p?.held&&'⚓']],['lv',[p?.lvl&&'▲'+p.lvl,p?.ch&&'🔥'+p.ch,p?.rev&&'👁'+p.rev]]]){const t=l.filter(Boolean).join(' ');if(t)q.insertAdjacentHTML('beforeend',`<span class="tag ${c}">${t}</span>`)}
  if(S.tramp?.includes(i)&&S.b.some(p=>p?.t=='Ξ'))q.insertAdjacentHTML('beforeend','<span class="tag">🕳</span>');
  if($('rival').value!='0'&&S.traps.some(t=>t.i==i&&(duelo()||t.s=='w')))q.insertAdjacentHTML('beforeend','<span class="tag">🔒</span>');
  const pot=$('rival').value!='0'&&S.pots.find(o=>o.i==i&&(duelo()||o.s=='w'));
  if(pot)q.insertAdjacentHTML('beforeend','<span class="tag">🍲'+pot.t+'</span>');
  for(const o of S.cordons)if((o.v?i%8:i>>3)==o.k)q.style[o.v?'borderRight':'borderBottom']='4px solid #ff3b5c';
  if(p?.t=='q'&&!p.rev)q.firstElementChild.style.opacity=.55;
  q.onpointerenter=()=>{if(!p)return;info(p.t);$('info').classList.add('hl');if(enemy(p))threats(i)};
  q.onpointerleave=()=>{$('info').classList.remove('hl');info(S.b[sel]?.t);threats(sel!=null&&S.b[sel]&&enemy(S.b[sel])?sel:null)};
  q.onclick=()=>click(i);el.append(q);
 });
 if(sel!=null&&S.b[sel]&&enemy(S.b[sel]))threats(sel);
 $('status').textContent=S.over||(pending?'Elige en qué corona el peón':(bot()?(duelo()?(pausa?'En pausa. Mueven las ':'Piensan las ')+(S.turn=='w'?'blancas':'negras'):'La máquina está pensando'):'Juegan las '+(S.turn=='w'?'blancas':'negras'))+(chk?'. ¡Jaque!':''));
 controles();
 pintarMotor();
 $('status').dataset.turno=S.turn;$('status').dataset.jugada=Math.floor(hist.length/2)+1;
 $('log').innerHTML=(S.log||[]).map(t=>'<li>'+t+'</li>').join('')||'<li>Todavía ninguna.</li>';
 const rd=[];if(!S.over&&!bot())S.b.forEach((q,i)=>{if(!q||q.s!=S.turn||q.held)return;
  if(legal(S,i).some(m=>m.cool||m.swap||m.ranged||m.runa!=null||m.con!=null)||abilities(S,i).length||q.t=='O'||('ng'.includes(q.t)&&!q.cd))rd.push(i)});
 $('ready').textContent=rd.length?'':'Ninguna habilidad disponible.';
 rd.forEach(i=>{const c=document.createElement('button');c.className='chip';c.textContent=P[S.b[i].t][1]+' ('+'abcdefgh'[i%8]+(8-(i>>3))+')';c.onclick=()=>click(i);c.onpointerenter=()=>$('board').children[i].classList.add('hl');c.onpointerleave=()=>$('board').children[i].classList.remove('hl');$('ready').append(c)});
 const pr=$('promo');pr.innerHTML='';
 const sp=S.b[sel];
 if(sp&&sp.s==S.turn&&!bot()&&!S.over&&abilities(S,sel).length){const bt=document.createElement('button');bt.className='t';bt.textContent=sp.t=='h'?'Lanzar garfio':'Disparar salva';
  bt.onclick=()=>{moves=abilities(S,sel);draw()};pr.append(bt)}
 if(sp&&'ng'.includes(sp.t)&&sp.s==S.turn&&!sp.cd&&!bot()&&!S.over){
  const opts=sp.t=='g'?[['Falsificar expedientes',()=>[...new Set(especiales(S,sel).map(m=>m.forge[0]))].map(j=>({f:sel,to:sel,at:j,first:j}))]]:
   [['Cordón horizontal',0],['Cordón vertical',1]].map(([n,v])=>[n,()=>especiales(S,sel).filter(m=>m.cordon.v==v)]);
  opts.forEach(([n,make])=>{const bt=document.createElement('button');bt.className='t';bt.textContent=n;bt.onclick=()=>{moves=make();draw()};pr.append(bt)})}
 if(sp&&sp.t=='O'&&sp.s==S.turn&&!bot()&&!pending&&!S.over){const bt=document.createElement('button');bt.className='t';bt.textContent=aim?'Cancelar marca':'Marcar casilla con la olla';
  bt.onclick=()=>{aim=!aim;moves=aim?especiales(S,sel):legal(S,sel);draw()};pr.append(bt)}
 if(pending)[...new Set(['Q','R','B','N',...S.rows[S.turn].replace('K','')])].forEach(t=>{const b=document.createElement('button');b.className='t';b.innerHTML=P[t][0]+' '+P[t][1];b.onclick=()=>play(pending,t);pr.append(b)});
}
/* motor de predicción: lee el tablero como ajedrez normal, sin poderes */
let verMotor=true,prediccion=null,motorClave='',motorTimer;
function clasica(t){if(t=='η')return'N';if(isP(t))return'P';if('KQRBN'.includes(t))return t;for(const[fila]of Object.values(EJERCITO)){const i=fila.indexOf(t);if(i>=0)return'RNBQKBNR'[i]}return t}
const comoNormal=s=>({...s,b:s.b.map(p=>p?{t:clasica(p.t),s:p.s,m:p.m}:null),traps:[],pots:[],cordons:[],mines:[],rc:{w:0,b:0}});
const jugadas=s=>s.b.flatMap((p,i)=>p&&p.s==s.turn?legal(s,i):[]);
const coronar=(s,m)=>promotes(s.b[m.f])&&(m.to<8||m.to>55)?'Q':undefined;
/* mate forzado en n jugadas; antes de la última solo prueba jaques */
function hayMate(s,n){for(const m of jugadas(s)){const d=apply(s,m,coronar(s,m));if(!inCheck(d,d.turn))continue;
  if(jugadas(d).every(r=>n>1&&hayMate(apply(d,r,coronar(d,r)),n-1)))return m}return null}
function calcular(){
 const c=comoNormal(S),lista=jugadas(c);if(!lista.length)return null;
 for(const n of[1,2]){const m=hayMate(c,n);if(m)return{m,mate:n,lado:c.turn,c}}
 let best=-1e9,pick=lista[0];
 for(const m of lista){const v=-search(apply(c,m,coronar(c,m)),3,-1e9,-best);if(v>best){best=v;pick=m}}
 return{m:pick,v:c.turn=='w'?best:-best,lado:c.turn,c};
}
const casillaTxt=i=>'abcdefgh'[i%8]+(8-(i>>3));
function pintarMotor(){
 document.querySelectorAll('.pred').forEach(n=>n.remove());
 $('motor-cuerpo').hidden=!verMotor;$('motor-ver').textContent=verMotor?'Ocultar':'Mostrar';
 if(!verMotor||S.over){$('motor-jugada').textContent=S.over?'Partida terminada.':'';return}
 const clave=key(S);
 if(clave!=motorClave){motorClave=clave;prediccion=null;clearTimeout(motorTimer);$('motor-jugada').textContent='Calculando…';
  motorTimer=setTimeout(()=>{prediccion={clave,r:calcular()};pintarMotor()},30);return}
 if(!prediccion||!prediccion.r)return;
 const{m,v,mate,lado,c}=prediccion.r,bando=lado=='w'?'blancas':'negras';
 /* parte de la barra que corresponde a las blancas */
 const gana=mate?lado:v>900?'w':v<-900?'b':null,pct=gana?(gana=='w'?100:0):Math.max(4,Math.min(96,50+v*8));
 $('barra-w').style.width=pct+'%';
 $('motor-valor').textContent=mate?`Mate en ${mate} para las ${bando}`:gana?'Ve caer un rey':Math.abs(v)<.5?'Igualado':`${v>0?'Blancas':'Negras'} +${Math.abs(v).toFixed(1).replace('.',',')}`;
 $('motor-jugada').textContent=`Espera que las ${bando} jueguen ${P[c.b[m.f].t][1]} ${casillaTxt(m.f)} → ${casillaTxt(m.to)}.`;
 const board=$('board'),capa=document.createElement('div'),x1=m.f%8+.5,y1=(m.f>>3)+.5,x2=m.to%8+.5,y2=(m.to>>3)+.5,a=Math.atan2(y2-y1,x2-x1);
 capa.className='pred';capa.setAttribute('aria-hidden','true');
 capa.style.cssText=`left:${board.offsetLeft+board.clientLeft}px;top:${board.offsetTop+board.clientTop}px;width:${board.clientWidth}px;height:${board.clientHeight}px`;
 capa.innerHTML=`<svg viewBox="0 0 8 8"><path d="M${x1} ${y1}L${x2} ${y2}"/><polygon points="${x2},${y2} ${x2-.32*Math.cos(a+.5)},${y2-.32*Math.sin(a+.5)} ${x2-.32*Math.cos(a-.5)},${y2-.32*Math.sin(a-.5)}"/></svg>`;
 board.parentElement.append(capa);
}
$('motor-ver').onclick=()=>{verMotor=!verMotor;motorClave='';draw()};
/* rival: negamax con poda alfa-beta */
let timer;
const duelo=()=>$('rival').value=='4';
const elegido=n=>+document.querySelector(`[name=${n}]:checked`).value;
const nivelIA=c=>elegido('ia-'+c);let pausa=false;
function bot(){return $('rival').value!='0'&&(duelo()||S.turn=='b')&&!S.over}
const V={α:1.5,β:3.5,η:3,γ:4,δ:5.5,ε:9,'Γ':6,Λ:1.8,Ξ:4,Φ:3.5,Ω:6,ñ:10,ð:3.5,þ:5,Δ:1.5,Θ:4,Π:3.5,Σ:6,Ψ:10,A:1.6,z:6,s:4,i:4,x:10,d:1.5,c:3.5,b:3.5,w:6,y:10,j:1.6,t:6,e:4,u:4,m:10,P:1,N:3,B:3,R:5,Q:9,F:4,C:4,G:3,D:7,J:3,M:3,K:0,U:9,T:6,X:4,I:1.5,W:4,E:1.8,V:4,S:3.5,Z:5.5,O:9,H:1.6,Y:4,L:4,n:5.5,g:9,a:1.6,q:4,f:4,r:6,v:9,p:1.8,o:4,l:4,h:5.5,k:9};
function score(s){let t=0;s.b.forEach((p,i)=>{if(!p)return;const r=i>>3,c=i%8;let v=V[p.t];
 if(p.mark||p.vida)v*=.3;else if(p.held)v*=.6;if(isP(p.t))v+=.06*(p.s=='w'?6-r:r-1);else if(p.t!='K')v+=.03*(7-Math.abs(3.5-r)-Math.abs(3.5-c));
 t+=p.s==s.turn?v:-v});
 for(const o of s.pots){const q=s.b[o.i],v=V.O+(q&&q.s!=o.s&&q.t!='K'?.3*V[q.t]:0);t+=o.s==s.turn?v:-v}
 return t}
function search(s,d,a,z){
 let list=[];s.b.forEach((p,i)=>{if(p&&p.s==s.turn)list.push(...pseudo(s,i))});
 if(list.some(m=>m.cap&&s.b[m.to]?.t=='K'))return 1000+d;
 if(d<=0){const now=score(s);if(now>=z||d<=-2)return now;a=Math.max(a,now);list=list.filter(m=>m.cap)}
 list.sort((x,y)=>(y.cap?V[s.b[y.to]?.t||'P']:-1)-(x.cap?V[s.b[x.to]?.t||'P']:-1));
 for(const m of list){const promo=promotes(s.b[m.f])&&!m.swap&&(m.to<8||m.to>55)?'Q':undefined;
  const v=-search(apply(s,m,promo),d-1,-z,-a);if(v>=z)return v;a=Math.max(a,v)}
 return a;
}
function elegir(S,level){
 const me=S.turn,op=other(me);let best=-1e9,pick,pp;
 const list=[];S.b.forEach((p,i)=>{if(p&&p.s==me)list.push(...opciones(S,i))});
 list.sort(()=>Math.random()-.5);
 for(const m of list){
  const promo=promotes(S.b[m.f])&&!m.swap&&(me=='b'?m.to>55:m.to<8)?'Q':undefined,n=apply({...S,b:S.b.map(p=>p&&p.t=='q'&&p.s==op&&!p.rev?null:p),traps:S.traps.filter(t=>t.s==me),pots:S.pots.filter(o=>o.s==me)},m,promo);
  const free=puedeMover(n);
  let v=!free?(inCheck(n,op)?2000:0):S.seen[key(apply(S,m,promo))]>=2?0:-search(n,level-1,-1e9,level==1?1e9:-best);
  if(m.cordon||m.forge||m.runa!=null)v-=.5; /* que no las gaste sin ganar nada */
  /* la palmada vale más si deja al rival donde podemos capturarlo */
  if(m.truco&&v<900&&attacked(n,m.truco[1],me))v+=.3*V[S.b[m.truco[0]].t];
  if(level==1)v+=Math.random()*2.5;
  if(v>best){best=v;pick=m;pp=promo}
 }
 return pick&&{m:pick,promo:pp};
}
function think(){const r=elegir(S,+(duelo()?nivelIA(S.turn):$('rival').value));if(r)play(r.m,r.promo)}
function schedule(){clearTimeout(timer);controles();if(bot()&&!(duelo()&&pausa))timer=setTimeout(think,Math.max(duelo()?elegido('ritmo'):600,fxHasta-Date.now()))}
function controles(){$('ia').hidden=!duelo();$('pausa').textContent=S.over?'↻ Revancha':pausa?'▶ Continuar':'⏸ Pausar'}
const verBandos=si=>{$('bandos').hidden=!si;$('personalizar').setAttribute('aria-expanded',si)};
$('personalizar').onclick=()=>verBandos($('bandos').hidden);
document.addEventListener('pointerdown',e=>{if(!e.target.closest('#bandos,#personalizar'))verBandos(false)});
document.addEventListener('keydown',e=>{if(e.key=='Escape'&&!$('bandos').hidden){verBandos(false);$('personalizar').focus()}});
document.querySelectorAll('[name=ritmo]').forEach(r=>r.onchange=()=>schedule());
$('pausa').onclick=()=>{if(S.over)return $('new').click();pausa=!pausa;draw();schedule()};
$('rival').onchange=()=>{pausa=false;sel=null;moves=[];pending=null;draw();schedule()};
const muteLabel=()=>$('mute').textContent=muted?'🔇 Sin sonido':'🔊 Sonido';muteLabel();
$('mute').onclick=()=>{muted=!muted;try{localStorage.setItem('mute',muted?'1':'0')}catch(e){}muteLabel()};
$('new').onclick=$('mode').onchange=$('foe').onchange=()=>{clearTimeout(timer);$('toasts').innerHTML='';limpiarFx();pausa=false;info();start();schedule()};
$('undo').onclick=()=>{clearTimeout(timer);$('toasts').innerHTML='';limpiarFx();if(hist.length){pausa=duelo();S=hist.pop();if(!duelo()&&$('rival').value!='0'&&S.turn=='b'&&hist.length)S=hist.pop();sel=null;moves=[];pending=null;draw();schedule()}};
info();start();

/* modo sin distracciones: tablero, turno y lo necesario para jugar */
function enfocar(si){
 document.body.classList.toggle('enfoque',si);$('enfoque').setAttribute('aria-pressed',si);$('enfoque').textContent=si?'✕ Salir (Esc)':'⛶ Sin distracciones';
 limpiarFx();draw();scrollTo(0,0);
}
$('enfoque').onclick=()=>enfocar(!document.body.classList.contains('enfoque'));
document.addEventListener('keydown',e=>{if(e.key=='Escape'&&document.body.classList.contains('enfoque')&&!document.querySelector('dialog[open]'))enfocar(false)});

/* marcas de la guerra fría y botón para las acciones sin movimiento */
new MutationObserver(()=>{const q=$('board').children,pon=(n,t)=>q[n]?.insertAdjacentHTML('beforeend',`<span class="tag st">${t}</span>`);
 (S.mines||[]).forEach(x=>pon(x.i,'💣'));S.b.forEach((p,n)=>{if(p?.tie)pon(n,'🔗');if(p?.mark&&p.held)pon(n,'🗿');if(p?.t=='y')pon(n,(p.ammo??12)+' balas')});
 const sp=sel!=null&&S.b[sel],pr=$('promo');pr.querySelector('.accion')?.remove();
 if(sp&&sp.s==S.turn&&!bot()&&!S.over&&'ucbyAzsixΠΣΨΩñΓDJγδε'.includes(sp.t)){const todas=legal(S,sel),acc=sp.t=='J'?[...new Set(todas.filter(m=>m.con!=null).map(m=>m.to))].map(to=>({f:sel,to,salto:true,act:'Saltar e intercambiar'})):todas.filter(m=>m.act);if(!acc.length)return;
  const bt=document.createElement('button');bt.type='button';bt.className='t accion';const activo=moves.length&&moves.every(m=>m.act||m.con!=null&&m.at!=null);
  bt.textContent=activo?'Cancelar':acc[0].act;bt.onclick=()=>{moves=activo?todas.filter(m=>m.runa==null&&m.con==null):acc;draw()};pr.append(bt)}
}).observe($('board'),{childList:true});
draw();
