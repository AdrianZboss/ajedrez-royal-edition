const assert=require('node:assert/strict'),C=require('../app/src/main/assets/chess.js'),A=require('../app/src/main/assets/actors.js');
assert.equal(Object.keys(A.roles).length,6);
for(const p of 'PNBRQKpnbrqk'){let svg=A.svg(p,3,'selected');assert.ok(svg.includes('actorbody'));assert.ok(svg.includes('actorhead'));assert.ok(svg.includes('kind-'+p.toLowerCase()));assert.ok(svg.includes('mood-selected'));assert.ok(svg.includes('viewBox="0 0 100 116"'));assert.equal((svg.match(/<g(?:\s|>)/g)||[]).length,(svg.match(/<\/g>/g)||[]).length,p+' SVG groups');}
let s=C.fen();assert.equal(A.mood(s,C.index('e2'),C.index('e2')),'selected');assert.equal(A.mood(s,C.index('e4')),'empty');assert.equal(A.mood(s,C.index('e2')),'idle');
s=C.fen('4k3/8/8/8/8/8/4r3/4K3 w - - 0 1');assert.equal(A.mood(s,C.index('e1')),'check');
s=C.fen('4k3/8/8/8/3r4/8/3Q4/7K w - - 0 1');assert.equal(A.mood(s,C.index('d2')),'alert');
assert.ok(A.duration('n',false)>A.duration('p',false));assert.ok(A.duration('p',true)>A.duration('p',false));assert.equal(A.duration('q',true,'off'),0);assert.ok(A.duration('q',true,'fast')<A.duration('q',true));
const a=A.svg('P'),b=A.svg('P');assert.notEqual(a,b);
console.log('Actores: 12 personajes, estados, perfiles y animaciones verificados.');
