'use strict';
(function(root){const C=root.ChessRoyal||require('./chess.js');
const basics=[
['El peón','Avanza una casilla. Desde su origen puede avanzar dos. Captura en diagonal, nunca de frente.','4k3/8/8/8/8/8/4P3/4K3 w - - 0 1','e2','e4','Avanzar dos casillas desde el origen gana espacio.'],
['La torre','La torre se desplaza por filas y columnas. No puede saltar piezas.','4k3/8/8/8/3R4/8/8/4K3 w - - 0 1','d4','d7','La torre domina una columna; comprueba que el camino esté libre.'],
['El alfil','Se mueve en diagonal. Cada alfil conserva el color de sus casillas.','4k3/8/8/8/3B4/8/8/4K3 w - - 0 1','d4','g7','La diagonal d4–g7 permanece del mismo color.'],
['El caballo','Salta en forma de L: dos casillas en una dirección y una perpendicular.','4k3/8/8/8/3N4/8/8/4K3 w - - 0 1','d4','f5','El caballo es la única pieza que puede saltar otras piezas.'],
['La dama','Combina los movimientos de torre y alfil. Es la pieza más potente.','4k3/8/8/8/3Q4/8/8/4K3 w - - 0 1','d4','h4','La dama recorre toda la fila si el camino está despejado.'],
['El rey','Avanza una sola casilla en cualquier dirección, pero nunca hacia un ataque.','4k3/8/8/8/8/8/8/4K3 w - - 0 1','e1','f2','El rey puede moverse en diagonal solo si la casilla es segura.'],
['Capturar','Identifica una pieza rival y comprueba el recorrido antes de capturarla.','4k3/8/8/3p4/4P3/8/8/4K3 w - - 0 1','e4','d5','El peón captura en diagonal: e4 por d5.'],
['El enroque','Mueve el rey dos casillas hacia la torre. No puede estar en jaque ni atravesar una casilla atacada.','4k3/8/8/8/8/8/8/4K2R w K - 0 1','e1','g1','Enroque corto: el rey termina en g1 y la torre en f1.'],
['Jaque mate','Busca una jugada que ataque al rey sin dejarle escape.','7k/5Q2/6K1/8/8/8/8/8 w - - 0 1','f7','g7','La dama ataca h8 y el rey blanco protege g7: jaque mate.'],
['Control del centro','Comienza una partida controlando el centro para abrir líneas a tus piezas.','rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1','e2','e4','e4 controla d5 y f5, y libera diagonales de la dama y el alfil.']];

const groups=['Fundamentos','Reglas especiales','Aperturas','Táctica','Finales'];
const item=(group,title,concept,fen,from,to,why,goal,promo)=>({group,title,concept,fen,from,to,why,goal,promo});
const lessons=basics.map((l,i)=>item(i===7?'Reglas especiales':i===8?'Finales':i===9?'Aperturas':'Fundamentos',l[0],l[1],l[2],l[3],l[4],l[5],['Avanza dos casillas.','Lleva la torre a d7.','Lleva el alfil a g7.','Salta a f5.','Lleva la dama a h4.','Lleva el rey a f2.','Captura el peón.','Enroca corto.','Encuentra mate en una.','Controla el centro con el peón del rey.'][i]));
function opening(seq){let s=C.fen();for(let [a,b] of seq){let m=C.legal(s).find(m=>m.from===C.index(a)&&m.to===C.index(b));if(!m)throw Error('Apertura ilegal '+a+b);s=C.apply(s,m)}return C.encode(s)}
lessons.push(
item('Reglas especiales','Captura al paso','Un peón que avanzó dos casillas puede ser capturado al paso inmediatamente.','4k3/8/8/3pP3/8/8/8/4K3 w - d6 0 1','e5','d6','Capturas d5 al pasar a d6. Esta oportunidad desaparece si juegas otra cosa.','Captura al paso.'),
item('Reglas especiales','Coronación','Cuando un peón llega a la última fila se transforma en otra pieza.','7k/P7/8/8/8/8/8/4K3 w - - 0 1','a7','a8','La dama combina alcance horizontal y diagonal.','Corona el peón en dama.','q'),
item('Aperturas','Desarrollo natural','Activa tus piezas menores antes de lanzar ataques con la dama.',opening([['e2','e4'],['e7','e5']]),'g1','f3','Cf3 controla d4 y ataca el peón e5. Además libera g1 para enrocar.','Desarrolla el caballo atacando e5.'),
item('Aperturas','La italiana','Los alfiles pueden apuntar a los puntos débiles cerca del rey rival.',opening([['e2','e4'],['e7','e5'],['g1','f3'],['b8','c6']]),'f1','c4','Ac4 apunta a f7, defendida inicialmente solo por el rey. No significa que debas sacrificar allí.','Desarrolla el alfil hacia f7.'),
item('Aperturas','Preparar el enroque','Desarrolla piezas, controla el centro y mantén seguro al rey.',opening([['e2','e4'],['e7','e5'],['g1','f3'],['b8','c6'],['f1','c4'],['g8','f6']]),'e1','g1','El rey sale del centro y la torre se acerca a las columnas centrales.','Pon el rey a salvo.'),
item('Táctica','Ataque doble','Un caballo puede atacar dos objetivos de gran valor al mismo tiempo.','3q3k/8/8/4N3/8/8/8/4K3 w - - 0 1','e5','f7','Cf7 da jaque al rey h8 y amenaza la dama d8. El rey debe responder primero.','Da jaque y amenaza la dama.'),
item('Táctica','Clavada absoluta','Una pieza rival no puede apartarse si deja expuesto a su propio rey.','4k3/8/2n5/8/8/8/8/4KB2 w - - 0 1','f1','b5','Ab5 clava el caballo c6 contra el rey e8.','Clava el caballo contra el rey.'),
item('Táctica','Enfilada','Ataca una pieza de más valor para descubrir otra detrás.','4q3/8/4k3/8/8/8/8/R6K w - - 0 1','a1','e1','Te1 obliga al rey e6 a responder al jaque y puede abrir el camino hacia la dama e8.','Da jaque alineando rey y dama.'),
item('Táctica','Ataque descubierto','Mover una pieza puede abrir la línea de ataque de otra.','4k3/8/8/8/8/8/4B3/4R2K w - - 0 1','e2','f3','Af3 despeja la columna e: la torre e1 da jaque al rey e8.','Abre la columna de la torre moviendo el alfil a f3.'),
item('Táctica','Captura gratuita','Busca las piezas rivales sin defensa antes de realizar un ataque complicado.','7k/8/8/8/3r4/8/3Q4/7K w - - 0 1','d2','d4','La dama captura la torre sin que el rey rival pueda recapturar.','Gana la torre sin sacrificar material.'),
item('Táctica','Salvar la dama','Una pieza valiosa amenazada necesita una respuesta concreta.','3r4/7k/8/8/3Q4/8/8/7K w - - 0 1','d4','d8','Dxd8 captura la torre sin defensa. No toda amenaza exige retirarse.','Elimina la amenaza capturando la torre.'),
item('Finales','Mate de pasillo','Un rey encerrado por sus propios peones puede recibir mate en la última fila.','6k1/5ppp/8/8/8/8/8/4R1K1 w - - 0 1','e1','e8','Te8 es mate: sus peones bloquean las salidas y la torre controla la fila.','Encuentra mate en una.'),
item('Finales','Activar el rey','En los finales el rey debe ayudar a sus peones y controlar casillas clave.','8/7k/8/8/8/4P3/8/4K3 w - - 0 1','e1','d2','Rd2 acerca el rey al centro y al peón e3 para apoyarlo.','Acerca el rey por d2.'),
item('Finales','Peón pasado','Un peón sin peones rivales delante o en columnas vecinas puede avanzar hacia coronación.','7k/8/4P3/8/8/8/4K3/8 w - - 0 1','e6','e7','e7 queda a una casilla de coronar y obliga al rival a reaccionar.','Avanza el peón pasado.'));
const V={p:100,n:320,b:330,r:500,q:900,k:0},other=c=>c==='w'?'b':'w';
const same=(a,b)=>a&&b&&a.from===b.from&&a.to===b.to&&(a.promo||'')===(b.promo||'');
function correct(s,l,m){if(l.goal.includes('mate en una'))return C.status(C.apply(s,m))==='mate';return m.from===C.index(l.from)&&m.to===C.index(l.to)&&(!l.promo||m.promo===l.promo)}
function explain(s,m,ranked){const next=C.apply(s,m),piece=s.b[m.from].toLowerCase(),name=C.names[piece],target=s.b[m.to],enemy=next.turn,me=s.turn;let points=[];
if(m.castle)points.push('Seguridad del rey: el enroque activa la torre y aparta al rey del centro.');
if(target!=='.'||m.ep)points.push('Captura '+(m.ep?'un peón':C.names[target.toLowerCase()])+' en '+C.square(m.to)+'.');
if(m.promo)points.push('El peón se convierte en '+C.names[m.promo]+'.');
if(C.check(next))points.push(C.legal(next).length?'Da jaque: el rival debe responder antes de iniciar su propio plan.':'Jaque mate: no existe ninguna respuesta legal.');
const reply=C.legal(next).filter(r=>r.to===m.to||r.ep&&m.to===r.to+(enemy==='w'?8:-8));
if(reply.length&&piece!=='k')points.push('Atención: el rival puede capturar esta pieza con '+reply.slice(0,2).map(r=>C.names[next.b[r.from].toLowerCase()]+' desde '+C.square(r.from)).join(' o ')+'. Comprueba el intercambio.');
let before={...s,turn:me},after={...next,turn:me,ep:-1};
const attacks=C.legal(after).filter(r=>r.from===m.to&&next.b[r.to]!=='.'&&C.color(next.b[r.to])===enemy);
if(attacks.length)points.push('Desde '+C.square(m.to)+' amenaza '+attacks.slice(0,3).map(r=>C.names[next.b[r.to].toLowerCase()]+' '+C.square(r.to)).join(', ')+'.');
const center=['d4','e4','d5','e5'].filter(x=>C.attacked(next,C.index(x),me)&&!C.attacked(s,C.index(x),me));
if(center.length)points.push('Aumenta el control del centro: '+center.join(', ')+'.');
if(!points.length)points.push('Reubica '+name+' de '+C.square(m.from)+' a '+C.square(m.to)+'. Evalúa su seguridad y las futuras líneas de ataque.');
if(ranked&&C.legal(next).length){let response=C.ranked(next,1)[0];if(response){let victim=next.b[response.to];points.push('Respuesta a vigilar: '+C.notation(next,response)+(victim!=='.'?' captura '+C.names[victim.toLowerCase()]+'.':C.check(C.apply(next,response))?' da jaque.':'. Es una posible respuesta del motor, no una predicción segura.'));}}
let result=ranked?.find(r=>same(r,m)),best=ranked?.[0],loss=result&&best?Math.max(0,best.value-result.value):null;
let grade=loss===null?'Jugada legal':loss<=15?'Excelente':loss<=65?'Buena':loss<=140?'Imprecisión':loss<=300?'Error':'Error grave';
return {grade,loss,points,best,score:result?.value??null,notation:C.notation(s,m)};
}
root.RoyalMentor={groups,lessons,correct,explain,same,V,other};if(typeof module!=='undefined')module.exports=root.RoyalMentor;
})(typeof globalThis!=='undefined'?globalThis:this);
