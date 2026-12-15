const assert=require('node:assert/strict'),C=require('../app/src/main/assets/chess.js'),M=require('../app/src/main/assets/mentor.js'),R=require('../app/src/main/assets/campaign.js');
assert.equal(R.chapters.length,4);assert.equal(R.guided.length,4);assert.equal(R.quizzes.length,8);
const ids=R.chapters.flatMap(c=>c.ids);assert.equal(ids.length,28);assert.equal(new Set(ids).size,28);
for(const l of R.guided){let s=C.fen(l.fen);for(const step of l.steps){assert.ok(!C.check(s,M.other(s.turn)),l.title+': posición ilegal');let m=R.match(s,step);assert.ok(m,l.title+': '+step[0]+step[1]);s=C.apply(s,m);if(step[4]){let reply=C.legal(s).find(r=>r.from===C.index(step[4])&&r.to===C.index(step[5]));assert.ok(reply,l.title+': respuesta');s=C.apply(s,reply)}}}
assert.equal(R.stats([],[]).xp,0);assert.equal(R.stats([0,0],[0,0]).xp,130);assert.equal(R.stats(ids,[0,1,2,3,4,5,6,7]).xp,3040);assert.equal(R.stats(ids,[0,1,2,3,4,5,6,7]).total,36);assert.equal(R.stats(ids,[0,1,2,3,4,5,6,7]).rank,'Maestro de la academia');
console.log('Campaña: 36 retos, líneas legales, progreso y XP verificados.');
