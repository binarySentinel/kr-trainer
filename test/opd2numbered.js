const assert = require('node:assert/strict');
const fs = require('node:fs');
for (const name of ['mc','bcomp']) eval(fs.readFileSync(__dirname+'/../src/'+name+'.js','utf8'));
let count = 0, moved = 0;
for (let n=0; n<=701; n++) {
  assert.equal(MC.validNumber(n), (n>=1 && n<=3) || (n>=100 && n<=700));
  if (!MC.validNumber(n)) continue;
  const t = MC.numbered(n), v = BCOMP.adapted(n,t);
  const d = BCOMP.adapted(n,t,true,true);
  assert.deepEqual([d.aA,d.aB,d.aC,d.start],[10,11,12,13]);
  assert(!d.source);
  assert.equal(d.formula,v.formula);
  assert.equal(d.final,v.final);
  assert.deepEqual([d.A,d.B,d.C0],[t.ac,t.value,t.dr]);
  assert.equal(d.prog.at(-1).mn,'HLT');
  assert.equal(d.prog.at(-2).mn,'ST');
  d.prog.forEach((p,i)=>{
    assert(['LD','ADD','SUB','AND','OR','ST','CLA','NOT','NEG','ASL','CLC','ROL','INC','DEC','HLT'].includes(p.mn));
    if (p.arg != null) {
      assert([d.aA,d.aB,d.aC].includes(p.arg));
      assert.equal(p.word & 0xFFF,p.arg);
    }
    assert.equal(parseInt(d.rows[i].IP,16),d.start+i+1);
    assert.equal(d.rows[i].SP,'000');
    assert.equal(parseInt(d.rows[i].CR,16),p.word);
    assert(!BCOMP.explain(d,i).includes('undefined'));
    for (const k of BCOMP.COLS) assert(BCOMP.checkCell(k,d.rows[i][k],d.rows[i][k]));
  });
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
