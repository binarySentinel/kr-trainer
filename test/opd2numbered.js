const assert = require('node:assert/strict');
const fs = require('node:fs');
for (const name of ['mc','bcomp']) eval(fs.readFileSync(__dirname+'/../src/'+name+'.js','utf8'));
let count = 0, moved = 0;
for (let n=0; n<=701; n++) {
  assert.equal(MC.validNumber(n), (n>=1 && n<=3) || (n>=100 && n<=700));
  if (!MC.validNumber(n)) continue;
  const t = MC.numbered(n), v = BCOMP.adapted(n,t);
  assert.equal(v.final, (v.A*v.lin.a + v.B*v.lin.b + v.lin.c)&65535, String(n));
  assert.equal(v.rows.at(-1).CR, '0100');
  assert.equal(v.rows.at(-2).AR, '772');
  for (const [x,y] of t.mem) assert.equal(v.memInit[x],y);
  if (v.relocated) moved++;
  for (const k of v.relocated ? ['AC','AR','DR','NZVC','SP'] : BCOMP.COLS)
    assert.equal(v.rows[0][k],t.rows.at(-1)[k.toLowerCase()],n+' '+k);
  v.prog.forEach((p,i)=>{
    assert(!BCOMP.explain(v,i).includes('undefined'));
    for (const k of BCOMP.COLS) assert(BCOMP.checkCell(k,v.rows[i][k],v.rows[i][k]));
  });
  count++;
}
assert.equal(count,604);
assert.equal(moved,8);
console.log(count,'variants passed');
