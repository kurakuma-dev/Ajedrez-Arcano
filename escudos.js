/* heráldica: forma y metal propios, versión grande (svg) y pequeña (mini) */
const ESCUDOS=(()=>{
const marfil='#f6eedc',tinta='#15101f';
const p=(d,f,extra='')=>`<path d="${d}"${f?` fill="${f}"`:''} ${extra}/>`;
const raya=(d,c,w)=>p(d,'none',`stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`);
const doble=s=>s+`<g transform="matrix(-1 0 0 1 48 0)">${s}</g>`;
const armar=({lema,forma,campo,luz,sombra,fondo='',detras='',ajuste='',emblema})=>{
 const svg=grande=>`<svg class="escudo" viewBox="0 0 48 56" aria-hidden="true">${p(forma,campo)}${grande?fondo:''}${raya(forma,sombra,4)}${raya(forma,luz,grande?1.6:2)}`+
  (grande?`<g transform="translate(24 28) scale(.84) translate(-24 -28)">${raya(forma,luz,.7)}</g>${detras}`:'')+
  `<g fill="${marfil}"${grande?` stroke="${tinta}" stroke-width=".8" stroke-linejoin="round"`:' transform="translate(24 27) scale(1.08) translate(-24 -27)"'}>${grande&&ajuste?`<g transform="${ajuste}">${emblema}</g>`:emblema}</g></svg>`;
 return{lema,svg:svg(true),mini:svg(false)}};
return{
cyber:armar({lema:'Una brecha basta',forma:'M13 3H35L45 13V38L24 54L3 38V13Z',campo:'#0a3442',luz:'#b8dbe6',sombra:'#3f6273',
 fondo:doble(raya('M6 17H11L15 21M6 34H11L15 30M16 7V11L19 15','#43c7d9',1.2)),
 emblema:p('M19 15H29L36 22V31L29 38H19L12 31V22Z')+p('M16 26.500Q24 18 32 26.500Q24 35 16 26.500Z','#0a3442')+p('M22 23H26V30H22Z','#6ff3ff')+p('M31 17H39V19H31ZM9 35H17V37H9Z','#6ff3ff')}),
kitchen:armar({lema:'Se sirve sin piedad',forma:'M4 4H44V32C44 46 34 54 24 54S4 46 4 32Z',campo:'#a23c2a',luz:'#f0b082',sombra:'#8a4a2a',
 fondo:p('M6 38H42L40 44H8Z',marfil,'opacity=".22"')+raya('M12 38V44M20 38V44M28 38V44M36 38V44','#a23c2a',3),
 detras:doble(`<g transform="rotate(-41 24 31)">${p('M22 32V12Q22 7 26 3V32Z','#dfe5ea',`stroke="#a23c2a" stroke-width="1.6"`)}<rect x="19.500" y="31.500" width="9" height="2.600" rx="1" fill="#f0b082"/><rect x="21.500" y="34" width="5" height="11.500" rx="2" fill="#3d2013" stroke="${marfil}" stroke-width=".8"/></g>`),
 ajuste:'translate(24 9) scale(.7) translate(-24 -10)',
 emblema:p('M16 33V27C8 27 9 15 17 17C18 9 30 9 31 17C39 15 40 27 32 27V33Z')+p('M16 36H32V41H16Z')+raya('M20 25V30M24 23V30M28 25V30','#a23c2a',1.2)}),
mafia:armar({lema:'Nada personal',forma:'M4 4Q14 10 24 4Q34 10 44 4V31C44 43 34 50 24 54C14 50 4 43 4 31Z',campo:'#201c25',luz:'#e4e0ea',sombra:'#8e1f32',
 fondo:p('M6 8L16 8L43 39L37 46Z','#8e1f32'),
 emblema:p('M15 29L17 14Q20 12 24 16Q28 12 31 14L33 29Z')+p('M15.500 24H32.500L33 29H15Z','#c4324c')+p('M6 29Q10 28 15 29H33Q38 28 42 29Q40 38 24 38T6 29Z','#ffffff')}),
bugs:armar({lema:'El enjambre no retrocede',forma:'M24 2L45 13V39L24 54L3 39V13Z',campo:'#3b6428',luz:'#e2cc72',sombra:'#6b5a22',
 fondo:p('M24 5L42 14V28H24Z','#558a30')+p('M6 28H24V51L6 39Z','#558a30'),
 emblema:doble(raya('M19 26L13 22V18M18 31H11M19 36L13 40V43',marfil,2.6))+p('M22 22L18 12L23 15L24 9L25 15L30 12L26 22Z')+p('M24 20C35 20 35 45 24 45S13 20 24 20Z')+raya('M17 28H31M24 28V43','#3b6428',1.6)}),
pirates:armar({lema:'Sin cuartel en alta mar',forma:'M4 4H44V52L34 46L24 54L14 46L4 52Z',campo:'#153a72',luz:'#e8c065',sombra:'#7a5a22',
 fondo:p('M6 36Q12 31 18 36T30 36T42 35V47L34 43L24 50L14 43L6 47Z','#2563a0'),
 emblema:doble(raya('M15 35L33 43',marfil,3)+'<circle cx="14" cy="33.500" r="2"/><circle cx="13.500" cy="37" r="2"/>')+p('M13 22C13 7 35 7 35 22Q35 27 30 29V34H18V29Q13 27 13 22Z')+`<g fill="#153a72"><circle cx="19" cy="21" r="3.500"/><circle cx="29" cy="21" r="3.500"/>${p('M24 24L22 28H26Z')}</g>`}),
all:armar({lema:'Magia, alas y escamas',forma:'M24 2C30 8 38 9 45 7V29C45 43 35 50 24 54C13 50 3 43 3 29V7C10 9 18 8 24 2Z',campo:'#38276a',luz:'#f3d583',sombra:'#7a52b0',
 fondo:raya('M10 40Q14 45 18 40Q21 45 24 40Q27 45 30 40Q34 45 38 40M15 45Q18 49 21 45Q24 49 27 45Q30 49 33 45','#8d70cc',1),
 detras:doble(`<g transform="translate(21 28) scale(.82) translate(-21 -28)">${p('M21 22C18 15 13 14 10 13Q7 12 8 8Q5 10 6 15L6 30Q11 27 12.500 34Q17 31 21 37Z','#9579d6',`stroke="${tinta}" stroke-width=".8" stroke-linejoin="round"`)+raya('M20 24C17 17 12 16 8 14L6 30M8 14L12.500 34','#4f3890',1.2)}</g>`),
 emblema:p('M25 9Q28 15 31 14L34 36H14Z')+'<ellipse cx="24" cy="37" rx="15" ry="4.500"/>'+p('M24 19L26 24.500L31 26L26 27.500L24 33L22 27.500L17 26L22 24.500Z','#d9a94a')}),
sports:armar({lema:'Se juega hasta el pitido final',forma:'M10 3H38V8H46Q46 24 37 27Q35 39 30 44L36 53H12L18 44Q13 39 11 27Q2 24 2 8H10Z',campo:'#17613f',luz:'#f3d583',sombra:'#8a6a22',
 fondo:p('M17 5H24V42H17ZM31 5H37V26L31 36Z','#1f7a50'),
 detras:doble(raya('M16 39C8 33 7 22 11 13','#f3d583',1.2)+p('M10 16Q5 15 6 10Q11 11 10 16ZM9 24Q4 24 4 19Q9 19 9 24ZM11 31Q6 33 4 28Q9 26 11 31Z','#d9a94a')),
 emblema:'<circle cx="24" cy="23" r="11"/>'+p('M24 18L29 21.500L27 27H21L19 21.500Z','#17613f')+raya('M24 18V12.500M29 21.500L34 19.500M27 27L30.500 32M21 27L17.500 32M19 21.500L14 19.500','#17613f',1.3)}),
cold:armar({lema:'Nadie es quien dice ser',forma:'M14 2H34L46 14V42L34 54H14L2 42V14Z',campo:'#343b4c',luz:'#d5dbe6',sombra:'#6d2733',
 fondo:p('M2 34L46 14V22L2 42Z','#8e1f32')+raya('M10 10H18M30 46H38M10 46H14','#8d97ad',1.4),
 emblema:p('M7 27Q24 9 41 27Q24 45 7 27Z')+'<circle cx="24" cy="27" r="8" fill="#343b4c"/>'+p('M24 21.500A3 3 0 0 1 26 26.800L27.500 33H20.500L22 26.800A3 3 0 0 1 24 21.500Z')}),
billar:armar({lema:'Cada golpe deja otro preparado',forma:'M24 2C37 2 46 12 46 25C46 39 33 45 24 54C15 45 2 39 2 25C2 12 11 2 24 2Z',campo:'#146b52',luz:'#e8c065',sombra:'#5a3418',
 fondo:'<circle cx="24" cy="25" r="17" fill="#1b8264"/>',
 detras:doble(raya('M8 9L38 43','#d9a066',2.6)+raya('M8 9L12 13.500','#6ff3ff',2.8)+raya('M31 35L38 43','#5a3418',3.4)),
 emblema:'<circle cx="24" cy="27" r="13" fill="#17131f"/><circle cx="24" cy="24" r="7.500"/>'+`<g fill="none" stroke="#17131f" stroke-width="1.6"><circle cx="24" cy="21.800" r="2.100"/><circle cx="24" cy="26.400" r="2.500"/></g>`}),
propio:armar({lema:'Tus reglas, tus piezas',forma:'M4 4H44V26C44 42 35 49 24 54C13 49 4 42 4 26Z',campo:'#b9761a',luz:'#fbe6ae',sombra:'#6e4410',
 fondo:p('M24 6H42V26H24ZM6 26H24V50Q8 42 6 26Z','#d18f24'),
 emblema:p('M14 30H34V38H27V48H21V38H14Z')+p('M24 7L27.500 15L36 16L29.500 21.500L31.500 29L24 25L16.500 29L18.500 21.500L12 16L20.500 15Z')}),
egipto:armar({lema:'El sol vuelve a salir',forma:'M16 2H32L35 12L46 16L41 54H7L2 16L13 12Z',campo:'#1d3f8f',luz:'#f3d583',sombra:'#8a6a22',
 fondo:p('M9 18H16L12 51H9ZM39 18H32L36 51H39Z','#d9a94a','opacity=".55"'),
 detras:doble(raya('M19 14L6 20M18 18L7 27M18 22L9 34','#3fd8e8',1.6)),
 emblema:'<circle cx="24" cy="12" r="6" fill="#e8a317"/>'+p('M10 29Q24 17 38 29Q24 39 10 29Z')+'<circle cx="24" cy="28.500" r="4.500" fill="#1d3f8f"/>'+raya('M24 34V46M28 34Q32 44 38 41','#f6eedc',2.6)}),
opera:armar({lema:'La función no termina',forma:'M4 54V18C4 8 14 6 24 2C34 6 44 8 44 18V54L34 49L24 54L14 49Z',campo:'#2a1226',luz:'#e6d3a3',sombra:'#6d1f35',
 fondo:p('M6 17C12 10 18 10 22 8C18 24 14 34 6 40ZM42 17C36 10 30 10 26 8C30 24 34 34 42 40Z','#7a1f38'),
 detras:doble(raya('M9 47Q10 38 16 34','#e6d3a3',1.2)),
 emblema:p('M13 14Q24 19 35 14V29C35 38 29 43 24 43S13 38 13 29Z')+p('M16 24Q19 20 22.500 24Q19 27 16 24ZM25.500 24Q29 20 32 24Q29 27 25.500 24ZM18 36Q24 29 30 36Q24 33 18 36Z','#2a1226')+raya('M24 16.500L22 21L25 25L23 30','#2a1226',1)})
};
})();
