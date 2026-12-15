(function(root){'use strict';
const C=root.ChessRoyal||require('./chess.js');
const roles={
p:{name:'Guardia',motto:'Avanzo, protejo y abro el camino.',move:'Marcha de infantería',attack:'Estocada de lanza',idle:3100},
n:{name:'Jinete',motto:'Salto sobre las líneas enemigas.',move:'Salto del caballo',attack:'Embestida del jinete',idle:2400},
b:{name:'Oráculo',motto:'Vigilo las diagonales desde lejos.',move:'Paso espectral',attack:'Pulso del báculo',idle:4100},
r:{name:'Bastión',motto:'Domino las filas y columnas.',move:'Marcha del bastión',attack:'Golpe del martillo',idle:4600},
q:{name:'Soberana',motto:'Mi alcance es mi mayor poder.',move:'Desplazamiento real',attack:'Descarga del cetro',idle:3600},
k:{name:'Monarca',motto:'Mi seguridad decide la batalla.',move:'Paso del monarca',attack:'Golpe de espada',idle:4900}};
const other=c=>c==='w'?'b':'w';
function mood(s,i,selected=-1){const p=s.b[i];if(!p||p==='.')return 'empty';const c=C.color(p);if(p.toLowerCase()==='k'&&C.check(s,c))return 'check';if(i===selected)return 'selected';if(C.attacked(s,i,other(c)))return 'alert';return 'idle'}
function duration(kind,capture,style='full'){if(style==='off')return 0;if(style==='fast')return capture?390:220;return capture?1050:kind==='n'?650:540;}
let serial=0;
function svg(p,i=0,state='idle'){const t=p.toLowerCase(),white=C.color(p)==='w',id='actor'+(++serial),r=roles[t];const dark=white?'#4c2a0d':'#11151b',mid=white?'#b68232':'#777e8b',high=white?'#fff2bc':'#f7faff',edge=white?'#f8d682':'#cdd6e2',shade=white?'#784815':'#343943';
const metal='url(#'+id+'m)',light='url(#'+id+'l)',cloth='url(#'+id+'c)';
const defs='<defs><linearGradient id="'+id+'m" x1="0" y1="0" x2="1" y2=".22"><stop stop-color="'+dark+'"/><stop offset=".19" stop-color="'+mid+'"/><stop offset=".39" stop-color="'+high+'"/><stop offset=".53" stop-color="'+mid+'"/><stop offset=".78" stop-color="'+shade+'"/><stop offset="1" stop-color="'+high+'"/></linearGradient><linearGradient id="'+id+'l" x1="0" y1="0" x2=".8" y2="1"><stop stop-color="'+high+'"/><stop offset=".37" stop-color="'+mid+'"/><stop offset="1" stop-color="'+dark+'"/></linearGradient><linearGradient id="'+id+'c" x1="0" y1="0" x2="1" y2="1"><stop stop-color="'+shade+'"/><stop offset=".55" stop-color="'+dark+'"/><stop offset="1" stop-color="'+mid+'"/></linearGradient><radialGradient id="'+id+'g"><stop stop-color="'+high+'" stop-opacity=".7"/><stop offset="1" stop-color="'+edge+'" stop-opacity="0"/></radialGradient></defs>';
const path=(d,fill=metal,stroke=dark,w=1.15)=>'<path d="'+d+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+w+'" stroke-linejoin="round" stroke-linecap="round"/>';
const ellipse=(cx,cy,rx,ry,f=metal)=>'<ellipse cx="'+cx+'" cy="'+cy+'" rx="'+rx+'" ry="'+ry+'" fill="'+f+'" stroke="'+dark+'" stroke-width="1"/>';
const gem=(x,y)=>'<circle cx="'+x+'" cy="'+y+'" r="2.5" fill="'+high+'" stroke="'+dark+'" stroke-width=".7"/>';
const base='<g class="actorbase">'+ellipse(50,110,34,5,'#0008')+path('M25 98Q50 90 75 98L82 105Q50 116 18 105Z')+ellipse(50,98,25,6,light)+path('M24 104Q50 112 76 104','none',edge,1)+'</g>';
const legs='<g class="legs">'+path('M38 75L48 76L47 96L35 98L31 94Z')+path('M52 76L62 75L69 94L65 98L53 96Z')+path('M33 91L47 91M53 91L67 91','none',edge,.8)+'</g>';
const helmet=(crown='')=>'<g class="actorhead">'+path('M39 25Q39 13 50 10Q61 13 61 25L57 33L43 33Z',light)+path('M40 24Q50 20 60 24L56 28H44Z',cloth)+path('M45 25H48M52 25H55','none',high,1.5)+path('M50 13V21','none',edge,1)+crown+'</g>';
const body=path('M39 33Q50 29 61 33L68 52L60 68L64 79H36L40 68L32 52Z')+path('M38 38L50 45L62 38L58 59L50 65L42 59Z',light)+path('M50 45V60M39 69H61','none',edge,1)+gem(50,52);
const armL='<g class="actorarm armleft">'+path('M34 36L25 37L19 48L26 55L35 49L40 42Z')+path('M25 49L20 65L28 70L34 55Z')+'</g>';
const armR='<g class="actorarm armright">'+path('M66 36L75 37L81 48L74 55L65 49L60 42Z')+path('M75 49L80 65L72 70L66 55Z');
const end='</g>';
const shield=path('M18 49Q29 43 40 49L37 68L29 76L21 68Z',light)+path('M29 50V69M23 57H35','none',edge,1.4);
const spear=path('M80 11L85 24L81 33L77 24Z',light)+path('M81 27L81 96','none',edge,2.4);
const sword=path('M79 16L83 8L87 16L85 58L81 63L79 58Z',light)+path('M74 61H90M82 61V76','none',edge,3);
const staff=path('M83 24V99','none',edge,3)+ellipse(83,19,6,7,light)+path('M77 19L83 10L89 19L83 28Z',metal)+gem(83,19);
const hammer=path('M82 41V94','none',edge,3.5)+path('M69 31L91 31L96 40L91 50H69L64 40Z',metal)+path('M72 34V47M88 34V47','none',edge,1.2);
let figure='';
if(t==='p'){figure=legs+body+armL+shield+armR+spear+end+helmet(path('M43 12L50 5L57 12','none',edge,1.5));}
if(t==='r'){figure=legs+path('M32 34L68 34L75 50L65 76L35 76L25 50Z',metal)+path('M34 41H66V62H34Z',light)+path('M50 43V59M39 51H61','none',edge,1.5)+armL+shield+armR+hammer+end+helmet(path('M37 18V6H43V12H47V6H53V12H57V6H63V18Z',metal));}
if(t==='b'){figure=path('M40 32L27 62L18 93Q50 105 82 93L73 62L60 32Z',cloth)+path('M42 35L37 68L29 91L45 97L50 64L55 97L71 91L63 68L58 35Z',metal)+path('M50 39V91M36 84L46 90M64 84L54 90','none',edge,1)+armL+armR+staff+end+helmet(path('M39 20Q37 9 50 3L61 20L54 17L50 9L46 17Z',metal));}
if(t==='q'){figure=path('M39 31L26 58L15 93Q50 104 85 93L74 58L61 31Z',cloth)+path('M42 35L32 67L22 94L43 97L50 63L57 97L78 94L68 67L58 35Z',metal)+path('M38 36L50 46L62 36L58 62H42Z',light)+gem(50,51)+armL+armR+staff+end+helmet(path('M37 18L34 7L43 12L50 2L57 12L66 7L63 18Z',metal)+gem(50,7)+gem(36,8)+gem(64,8));}
if(t==='k'){figure=path('M39 32L25 59L22 93Q50 104 78 93L75 59L61 32Z',cloth)+legs+body+path('M39 34L31 62L26 91L37 94L48 62L50 43Z',metal)+armL+shield+armR+sword+end+helmet(path('M37 18L35 8L44 12L50 6L56 12L65 8L63 18Z',metal)+path('M48 8V0H52V8M44 3H56','none',edge,2));}
if(t==='n'){figure='<g class="horselegs">'+path('M25 72L37 76L28 99L19 98L20 92Z')+path('M54 76L65 70L77 94L72 100L64 96Z')+'</g>'+path('M20 53Q31 42 48 47L66 42L73 52Q85 75 67 86Q41 94 22 80Q13 67 20 53Z',metal)+path('M57 56L64 30L73 22L80 25L87 39L94 43L89 51L76 48L70 65Z',light)+path('M70 26L70 15L77 23L84 16L84 29Z',metal)+path('M78 32L81 33','none',dark,2)+path('M18 58Q7 49 7 73L16 79','none',edge,3)+path('M29 49L53 49L60 60L42 69L25 60Z',cloth)+path('M37 39L49 39L57 53L47 58L34 52Z',metal)+path('M36 55L44 58L35 78L29 76Z',metal)+helmet(path('M43 13L50 7L57 13','none',edge,1.5))+ '<g class="actorarm armright">'+path('M49 39L65 48L60 54L48 47Z')+path('M62 46L88 8','none',edge,2.2)+path('M85 10L93 3L89 17Z',light)+'</g>';}
return '<svg class="piece living kind-'+t+' mood-'+state+'" data-kind="'+t+'" viewBox="0 0 100 116" aria-hidden="true" style="--idle:'+r.idle+'ms;--phase:-'+((i*731+t.charCodeAt(0)*137)%r.idle)+'ms" xmlns="http://www.w3.org/2000/svg">'+defs+'<ellipse class="aura" cx="50" cy="99" rx="41" ry="16" fill="url(#'+id+'g)"/>'+base+'<g class="actorbody">'+figure+'</g><path class="foil" d="M22 89Q31 58 39 37" fill="none" stroke="'+high+'" stroke-width="1.4" opacity=".35"/></svg>';
}
root.RoyalActors={roles,mood,duration,svg};if(typeof module!=='undefined')module.exports=root.RoyalActors;
})(typeof globalThis!=='undefined'?globalThis:this);
