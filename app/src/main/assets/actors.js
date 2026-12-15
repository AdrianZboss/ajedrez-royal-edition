(function(root){'use strict';
const C=root.ChessRoyal||require('./chess.js');
const roles={
p:{name:'Peón',motto:'Avanzo para abrir camino y ganar espacio.',move:'Avance',attack:'Embestida',idle:3100},
n:{name:'Caballo',motto:'Salto sobre otras piezas y ataco en L.',move:'Salto',attack:'Embestida',idle:2700},
b:{name:'Alfil',motto:'Domino las diagonales.',move:'Deslizamiento diagonal',attack:'Pulso diagonal',idle:4100},
r:{name:'Torre',motto:'Controlo filas y columnas.',move:'Marcha firme',attack:'Impacto',idle:4600},
q:{name:'Dama',motto:'Combino el alcance de la torre y el alfil.',move:'Desplazamiento real',attack:'Pulso real',idle:3600},
k:{name:'Rey',motto:'Protege mi casilla: mi seguridad decide la partida.',move:'Paso real',attack:'Impacto real',idle:4900}};
const other=c=>c==='w'?'b':'w';
function mood(s,i,selected=-1){const p=s.b[i];if(!p||p==='.')return 'empty';const c=C.color(p);if(p.toLowerCase()==='k'&&C.check(s,c))return 'check';if(i===selected)return 'selected';if(C.attacked(s,i,other(c)))return 'alert';return 'idle'}
function duration(kind,capture,style='full'){if(style==='off')return 0;if(style==='fast')return capture?390:220;return capture?1050:kind==='n'?650:540;}
let serial=0;
function svg(p,i=0,state='idle'){const t=p.toLowerCase(),white=C.color(p)==='w',id='actor'+(++serial),r=roles[t];const dark=white?'#4c2a0d':'#11151b',mid=white?'#b68232':'#777e8b',high=white?'#fff2bc':'#f7faff',edge=white?'#f8d682':'#cdd6e2',shade=white?'#784815':'#343943';
const metal='url(#'+id+'m)',light='url(#'+id+'l)',cloth='url(#'+id+'c)';
const defs='<defs><linearGradient id="'+id+'m" x1="0" y1="0" x2="1" y2=".22"><stop stop-color="'+dark+'"/><stop offset=".19" stop-color="'+mid+'"/><stop offset=".39" stop-color="'+high+'"/><stop offset=".53" stop-color="'+mid+'"/><stop offset=".78" stop-color="'+shade+'"/><stop offset="1" stop-color="'+high+'"/></linearGradient><linearGradient id="'+id+'l" x1="0" y1="0" x2=".8" y2="1"><stop stop-color="'+high+'"/><stop offset=".37" stop-color="'+mid+'"/><stop offset="1" stop-color="'+dark+'"/></linearGradient><linearGradient id="'+id+'c" x1="0" y1="0" x2="1" y2="1"><stop stop-color="'+shade+'"/><stop offset=".55" stop-color="'+dark+'"/><stop offset="1" stop-color="'+mid+'"/></linearGradient><radialGradient id="'+id+'g"><stop stop-color="'+high+'" stop-opacity=".7"/><stop offset="1" stop-color="'+edge+'" stop-opacity="0"/></radialGradient></defs>';
const path=(d,fill=metal,stroke=dark,w=1.15)=>'<path d="'+d+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+w+'" stroke-linejoin="round" stroke-linecap="round"/>';
const ellipse=(cx,cy,rx,ry,f=metal)=>'<ellipse cx="'+cx+'" cy="'+cy+'" rx="'+rx+'" ry="'+ry+'" fill="'+f+'" stroke="'+dark+'" stroke-width="1"/>';
const gem=(x,y,r=3)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+high+'" stroke="'+dark+'" stroke-width=".8"/>';
const outline=(d,w=2)=>path(d,'none',edge,w);
const band=(y,w,h=5)=>path('M'+(50-w/2)+' '+y+'Q50 '+(y-5)+' '+(50+w/2)+' '+y+'L'+(50+w/2)+' '+(y+h)+'Q50 '+(y+h+6)+' '+(50-w/2)+' '+(y+h)+'Z',metal);
const base='<g class="actorbase">'+ellipse(50,107,35,6,'#0009')+path('M24 91Q50 84 76 91L83 101Q50 112 17 101Z',metal)+ellipse(50,91,26,6,light)+band(97,60,5)+outline('M22 102Q50 111 78 102',1.3)+'</g>';
const stem=(d)=>path(d,metal)+outline('M37 78Q36 83 32 87',1.4);
let body='',head='';
if(t==='p'){
 body=stem('M40 51Q43 59 40 68L29 87Q50 96 71 87L60 68Q57 59 60 51Z')+band(48,33,5);
 head='<g class="actorhead">'+ellipse(50,34,15,16,light)+outline('M40 29Q41 22 49 21',2)+'</g>';
}
if(t==='r'){
 body=stem('M34 39H66L63 60Q64 73 73 87Q50 96 27 87L37 60Z')+band(38,42,6)+outline('M41 52V76M59 52V76',1);
 head='<g class="actorhead">'+path('M27 16H37V25H45V16H55V25H63V16H73V37Q50 43 27 37Z',metal)+outline('M28 35Q50 41 72 35',1.4)+'</g>';
}
if(t==='n'){
 body=path('M36 67Q35 79 27 88Q50 97 73 88L66 72L60 60Z',metal)+band(83,45,5);
 head='<g class="actorhead">'+path('M31 72Q29 57 37 43L41 31L39 15L51 23L59 11L62 25Q70 28 76 39L88 49L82 58L71 59L63 52L56 61L62 72Q46 80 31 72Z',metal)+path('M41 31Q24 41 25 63L31 72L37 55L48 42Z',cloth)+outline('M43 35Q32 47 34 64M67 49L80 52',1.6)+gem(63,38,2.5)+'</g>';
}
if(t==='b'){
 body=stem('M39 45Q44 57 39 69L27 87Q50 96 73 87L61 69Q56 57 61 45Z')+band(44,39,6);
 head='<g class="actorhead">'+path('M50 7Q68 23 66 36Q63 48 50 49Q37 48 34 36Q32 23 50 7Z',light)+path('M52 18L42 35L47 38L57 21Z',dark,dark,.8)+gem(50,5,3)+'</g>';
}
if(t==='q'){
 body=stem('M34 39Q44 52 40 65L25 87Q50 96 75 87L60 65Q56 52 66 39Z')+band(39,46,5)+band(64,27,4);
 head='<g class="actorhead">'+path('M25 17L37 28L40 10L50 25L60 10L63 28L75 17L65 42Q50 47 35 42Z',metal)+gem(25,16)+gem(40,9)+gem(60,9)+gem(75,16)+gem(50,23,2)+outline('M34 37Q50 41 66 37',1.6)+'</g>';
}
if(t==='k'){
 body=stem('M34 38Q44 51 40 65L25 87Q50 96 75 87L60 65Q56 51 66 38Z')+band(39,48,6)+band(64,31,4);
 head='<g class="actorhead">'+path('M35 25L30 18L43 22L50 29L57 22L70 18L65 40Q50 46 35 40Z',metal)+path('M46 3H54V12H64V20H54V31H46V20H36V12H46Z',light)+outline('M37 37Q50 42 63 37',1.4)+'</g>';
}
const scale=t==='p'?.83:t==='r'?.91:t==='n'?.96:t==='b'?.97:t==='q'?1.01:1.03;
const shape='<g transform="translate(50 106) scale('+scale+') translate(-50 -106)">'+base+'<g class="actorbody">'+body+head+'</g></g>';
return '<svg class="piece living classic kind-'+t+' mood-'+state+'" data-kind="'+t+'" viewBox="0 0 100 116" aria-hidden="true" style="--idle:'+r.idle+'ms;--phase:-'+((i*731+t.charCodeAt(0)*137)%r.idle)+'ms" xmlns="http://www.w3.org/2000/svg">'+defs+'<ellipse class="aura" cx="50" cy="99" rx="42" ry="15" fill="url(#'+id+'g)"/>'+shape+'</svg>';
}
root.RoyalActors={roles,mood,duration,svg};if(typeof module!=='undefined')module.exports=root.RoyalActors;
})(typeof globalThis!=='undefined'?globalThis:this);
