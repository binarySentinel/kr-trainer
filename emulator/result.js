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

Object.assign(dictionary, {
  results:'Results|Resultados|Resultados|Результаты|النتائج|Résultats|Ergebnisse|Sonuçlar',
  haltedResult:'Program halted. Open Results to see the outcome.|El programa se detuvo. Abre Resultados.|O programa parou. Abra Resultados.|Программа остановилась. Откройте «Результаты».|توقف البرنامج. افتح النتائج.|Programme arrêté. Ouvrez Résultats.|Programm angehalten. Öffnen Sie Ergebnisse.|Program durdu. Sonuçlar sekmesini açın.',
  resultEmpty:'No result yet. Load and run a program.|Aún no hay resultado. Carga y ejecuta un programa.|Ainda não há resultado. Carregue e execute um programa.|Результата пока нет. Загрузите и запустите программу.|لا توجد نتيجة بعد. حمّل برنامجًا وشغّله.|Aucun résultat. Chargez et exécutez un programme.|Noch kein Ergebnis. Laden und starten Sie ein Programm.|Henüz sonuç yok. Bir program yükleyip çalıştırın.',
  resultIncomplete:'No final result yet. The program has not reached HLT.|Aún no hay resultado final. El programa no ha llegado a HLT.|Ainda não há resultado final. O programa não chegou a HLT.|Итогового результата пока нет. Программа не дошла до HLT.|لا توجد نتيجة نهائية بعد. لم يصل البرنامج إلى HLT.|Pas de résultat final. Le programme n’a pas atteint HLT.|Noch kein Endergebnis. Das Programm hat HLT noch nicht erreicht.|Henüz nihai sonuç yok. Program HLT komutuna ulaşmadı.',
  resultAt:'Halted at|Se detuvo en|Parou em|Остановка по адресу|توقف عند|Arrêt à|Angehalten bei|Durma adresi',
  resultNoFormula:'No equation could be reconstructed. The values below come from this run.|No se pudo reconstruir una ecuación. Los valores corresponden a esta ejecución.|Não foi possível reconstruir uma equação. Os valores vêm desta execução.|Формулу восстановить не удалось. Ниже показаны значения этого запуска.|تعذر إعادة بناء معادلة. القيم أدناه من هذا التشغيل.|Aucune équation n’a pu être reconstruite. Voici les valeurs de cette exécution.|Es konnte keine Formel rekonstruiert werden. Unten stehen die Werte dieses Laufs.|Denklem çıkarılamadı. Aşağıdaki değerler bu çalıştırmaya aittir.',
  resultNoWrites:'This run did not write to memory.|Esta ejecución no escribió en memoria.|Esta execução não escreveu na memória.|При выполнении не было записей в память.|لم يكتب هذا التشغيل في الذاكرة.|Cette exécution n’a rien écrit en mémoire.|Bei diesem Lauf wurde nichts in den Speicher geschrieben.|Bu çalıştırmada belleğe yazılmadı.',
  resultMemory:'Last value written at each address|Último valor escrito en cada dirección|Último valor escrito em cada endereço|Последнее записанное значение по каждому адресу|آخر قيمة مكتوبة في كل عنوان|Dernière valeur écrite à chaque adresse|Zuletzt geschriebener Wert je Adresse|Her adrese son yazılan değer',
  resultIo:'Device writes|Escrituras a dispositivos|Escritas em dispositivos|Записи в устройства|الكتابة إلى الأجهزة|Écritures vers les périphériques|Schreibzugriffe auf Geräte|Aygıta yazılan değerler',
  resultInput:'This run used device input. Check the memory values for the received data.|Esta ejecución usó entrada de un dispositivo. Revisa los datos recibidos en memoria.|Esta execução usou entrada de um dispositivo. Consulte os dados recebidos na memória.|Программа читала данные с устройства. Принятые данные можно проверить в памяти.|قرأ البرنامج بيانات من جهاز. تحقق من البيانات المستلمة في الذاكرة.|Le programme a lu un périphérique. Vérifiez les données reçues en mémoire.|Das Programm las von einem Gerät. Prüfen Sie die empfangenen Daten im Speicher.|Program aygıttan veri okudu. Alınan verileri bellekte kontrol edin.',
  resultIoTask:'This run wrote to an I/O device. The device writes are shown below.|La ejecución escribió en un dispositivo de E/S. Las escrituras se muestran abajo.|A execução escreveu num dispositivo de E/S. As escritas são mostradas abaixo.|Программа записала данные в устройство ввода-вывода. Записи показаны ниже.|كتب البرنامج إلى جهاز إدخال وإخراج. تظهر البيانات أدناه.|Le programme a écrit dans un périphérique. Les écritures figurent ci-dessous.|Das Programm schrieb auf ein E/A-Gerät. Die Zugriffe stehen unten.|Program bir giriş/çıkış aygıtına yazdı. Yazılanlar aşağıda gösterilir.'
});

function runHalted(machine, state) {
  const last = state.rows.at(-1);
  return !state.running && !state.cur && last?.kind === 'instr' && last.code === 0x0100 &&
    last.endSeq === machine.seq && !(machine.reg('PS') & 0x100);
}

function memoryWrites(state, forDisplay = false) {
  const writes = new Map();
  for (const row of state.rows) {
    if (forDisplay && row.kind === 'instr') writes.delete(row.addr);
    for (const write of row.memw) writes.set(write.a, write.v);
  }
  if (state.cur) {
    if (forDisplay && state.cur.kind === 'instr') writes.delete(state.cur.addr);
    for (const write of state.cur.memw) writes.set(write.a, write.v);
  }
  return writes;
}

function renderRunResult(machine, state, core, asm, element, outputAtLoad) {
  const append = (tag, text, parent = element) => {
    const node = document.createElement(tag);
    node.textContent = text;
    parent.append(node);
    return node;
  };
  element.replaceChildren();
  if (!runHalted(machine, state)) {
    append('p', tr(state.rows.length || state.cur || state.running ? 'resultIncomplete' : 'resultEmpty')).dir = 'auto';
    return;
  }
  const {hex} = core;
  const last = state.rows.at(-1), writes = memoryWrites(state);
  const formula = traceExpression(machine,state,core,asm);
  const outputs = machine.outLog.slice(outputAtLoad);
  append('h3', tr('resultAt') + ' ' + hex(last.addr,3) + ' (HLT)').dir = 'auto';
  const status = (machine.reg('PS') & 15).toString(2).padStart(4,'0');
  append('p', 'AC = ' + hex(machine.reg('AC'),4) + ' · NZVC = ' + status).dir = 'ltr';
  if (formula) {
    const box = append('p', (resultLabels[locale] || resultLabels.en) + ': ');
    box.className = 'run-result';
    box.dir = 'auto';
    append('code', formula, box).dir = 'ltr';
  } else {
    const readInput = state.rows.some(row => row.kind === 'instr' && asm.disasm(row.code,row.addr).mnem === 'IN');
    if (outputs.length) append('p', tr('resultIoTask')).dir = 'auto';
    if (readInput) append('p', tr('resultInput')).dir = 'auto';
    append('p', tr('resultNoFormula')).dir = 'auto';
  }
  if (writes.size) {
    append('h3', tr('resultMemory')).dir = 'auto';
    const list = append('ul','');
    for (const [address,value] of writes) {
      const row = append('li','',list);
      append('code','M[' + hex(address,3) + '] = ' + hex(value,4),row).dir = 'ltr';
    }
  } else {
    append('p',tr('resultNoWrites')).dir = 'auto';
  }
  if (outputs.length) {
    append('h3',tr('resultIo')).dir = 'auto';
    for (const item of outputs.slice(-30)) {
      append('p','ВУ-' + item.dev + ' · #' + item.reg + ' ← ' + hex(item.val,2)).dir = 'ltr';
    }
  }
}
