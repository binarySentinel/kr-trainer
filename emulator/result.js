'use strict';

const resultLabels = {
  en:'Computed expression (16-bit)', es:'Expresión calculada (16 bits)', pt:'Expressão calculada (16 bits)',
  ru:'Вычисленное выражение (16 бит)', ar:'التعبير المحسوب (16 بت)', fr:'Expression calculée (16 bits)',
  de:'Berechneter Ausdruck (16 Bit)', tr:'Hesaplanan ifade (16 bit)'
};

function traceExpression(machine, state, core, asm) {
  const rows = state.rows, last = rows.at(-1), {R, hex} = core;
  if (!last || state.cur || state.running || last.code !== 0x0100 || last.endSeq !== machine.seq ||
      rows.length > 200 || rows[0].startSeq < machine.oldestSeq()) return null;

  const values = new Map();
  const inputs = new Set();
  const binary = {
    ADD:['+', (a,b) => a+b], SUB:['−', (a,b) => a-b],
    AND:['AND', (a,b) => a&b], OR:['OR', (a,b) => a|b]
  };
  const unary = {
    NOT:['NOT ', a=>~a, ''], NEG:['−', a=>-a, ''],
    INC:['', a=>a+1, ' + 1'], DEC:['', a=>a-1, ' − 1'], ASL:['2 × ', a=>a<<1, '']
  };
  const label = address => state.labelAt[address] || 'M[' + hex(address, 3) + ']';
  let acc = {text:'0x' + hex(rows[0].before[R.AC], 4), value:rows[0].before[R.AC]}, result = null;
  let previous, observedOp = false;
  for (const row of rows) {
    if (row.kind !== 'instr' || (previous && (row.addr !== ((previous.addr+1)&0x7FF)))) return null;
    if (previous) {
      for (let seq = previous.endSeq; seq < row.startSeq; seq++) {
        const before = machine.histBefore(seq), after = machine.histAfter(seq);
        if (!before || before[R.MP] !== 0xDF || before[R.AC] !== after[R.AC] || machine.histMemW(seq) >= 0) return null;
      }
    }
    previous = row;
    if (acc.value !== row.before[R.AC]) return null;
    const d = asm.disasm(row.code, row.addr);
    const writes = row.memw;
    let read = null;
    for (let seq = row.startSeq; seq < row.endSeq; seq++) {
      const before = machine.histBefore(seq), after = machine.histAfter(seq);
      if (!before) return null;
      const mp = before[R.MP], hi = after[R.MRH], lo = after[R.MRL] >>> 0;
      const actual = hex(hi,2) + hex(lo,8);
      if (actual !== (machine.stock[mp] || '0000000000').padStart(10,'0')) return null;
      if (mp >= 0x24 && mp <= 0x27 && !(hi & 0x80) && (hi & 1)) read = {address:after[R.AR], value:after[R.DR]};
    }
    let operand;
    if (d.mode === 'imm') operand = {text:String(d.imm), value:d.imm&0xFFFF};
    else if (read) {
      operand = values.get(read.address);
      if (operand && operand.value !== read.value) return null;
      if (!operand) {
        const name = label(read.address);
        operand = {text:name, value:read.value};
        inputs.add(read.address);
      }
    }

    if (d.mnem === 'ST' && ['abs','rel'].includes(d.mode) && writes.length === 1 && writes[0].v === acc.value) {
      const address = writes[0].a;
      values.set(address,acc);
      result = {address, ...acc};
    } else {
      if (writes.length) return null;
      if (d.mnem === 'LD' && operand) acc = operand;
      else if (d.mnem === 'CLA') acc = {text:'0', value:0};
      else if (binary[d.mnem] && operand) {
        const [operator, calculate] = binary[d.mnem];
        acc = {text:'(' + acc.text + ' ' + operator + ' ' + operand.text + ')',
          value:calculate(acc.value,operand.value)&0xFFFF};
        observedOp = true;
      } else if (unary[d.mnem]) {
        const [prefix,calculate,suffix] = unary[d.mnem];
        acc = {text:'(' + prefix + acc.text + suffix + ')',value:calculate(acc.value)&0xFFFF};
        observedOp = true;
      } else if (!['HLT','NOP'].includes(d.mnem)) return null;
    }
    if (acc.value !== row.regs[R.AC] || acc.text.length > 260) return null;
  }
  if (!observedOp) return null;
  const output = result || {address:null,...acc};
  if (output.address !== null && machine.mem[output.address] !== output.value) return null;
  const destination = output.address === null ? 'AC' : label(output.address);
  const expression = inputs.has(output.address) ? output.text.split(/(\s|[()])/).map(token => token === destination ? token + '₀' : token).join('') : output.text;
  return destination + ' = ' + expression + ' → 0x' + hex(output.value,4);
}

function renderRunResult(machine, state, core, asm, element) {
  const formula = traceExpression(machine,state,core,asm);
  element.hidden = !formula;
  if (!formula) {
    element.replaceChildren();
    return;
  }
  const code = document.createElement('code');
  code.textContent = formula;
  code.dir = 'ltr';
  element.replaceChildren((resultLabels[locale] || resultLabels.en) + ': ', code);
}
