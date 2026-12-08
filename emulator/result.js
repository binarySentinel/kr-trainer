'use strict';

const resultLabels = {
  en:'Computed expression (16-bit)', es:'Expresión calculada (16 bits)', pt:'Expressão calculada (16 bits)',
  ru:'Вычисленное выражение (16 бит)', ar:'التعبير المحسوب (16 بت)', fr:'Expression calculée (16 bits)',
  de:'Berechneter Ausdruck (16 Bit)', tr:'Hesaplanan ifade (16 bit)',
  'bn-BD':'গণনা করা রাশি (১৬ বিট)', 'zh-Hans':'计算式（16 位）', vi:'Biểu thức tính được (16 bit)'
};

function traceExpression(machine, state, core, asm) {
  const rows = state.rows, {R, hex} = core;
  if (!runHalted(machine,state) || rows.length > 200 ||
      rows[0].startSeq < machine.oldestSeq()) return null;

  const values = new Map(), inputs = new Map(), stores = [];
  const binary = {
    ADD:['+', 3, (a,b) => a+b], SUB:['−', 3, (a,b) => a-b],
    AND:['AND', 2, (a,b) => a&b], OR:['OR', 1, (a,b) => a|b]
  };
  const atom = (text,value) => ({text,value,priority:5});
  const group = (term, priority) => term.priority < priority ? '(' + term.text + ')' : term.text;
  let acc = atom('0x' + hex(rows[0].before[R.AC], 4), rows[0].before[R.AC]);
  let previous, observedOp = false;
  for (const row of rows) {
    if (row.kind !== 'instr' || acc.value !== row.before[R.AC]) return null;
    if (previous) {
      if (row.addr !== previous.regs[R.IP]) return null;
      for (let seq = previous.endSeq; seq < row.startSeq; seq++) {
        const before = machine.histBefore(seq), after = machine.histAfter(seq);
        if (!before || before[R.MP] !== 0xDF || before[R.AC] !== after[R.AC] || machine.histMemW(seq) >= 0) return null;
      }
    }
    previous = row;
    const d = asm.disasm(row.code,row.addr), writes = row.memw;
    let read = null;
    for (let seq = row.startSeq; seq < row.endSeq; seq++) {
      const before = machine.histBefore(seq), after = machine.histAfter(seq);
      if (!before) return null;
      const mp = before[R.MP], hi = after[R.MRH], lo = after[R.MRL] >>> 0;
      if (hex(hi,2) + hex(lo,8) !== (machine.stock[mp] || '0000000000').padStart(10,'0')) return null;
      if (mp >= 0x24 && mp <= 0x27 && !(hi & 0x80) && (hi & 1)) read = {address:after[R.AR], value:after[R.DR]};
    }
    let operand;
    if (d.mode === 'imm') operand = atom(String(d.imm),d.imm&0xFFFF);
    else if (read) {
      operand = values.get(read.address) || inputs.get(read.address);
      if (operand && operand.value !== read.value) return null;
      if (!operand) {
        operand = atom('@' + read.address + '@', read.value);
        inputs.set(read.address,operand);
      }
    }

    if (d.mnem === 'ST' && ['abs','rel'].includes(d.mode) && writes.length === 1 && writes[0].v === acc.value) {
      stores.push({address:writes[0].a,...acc});
      values.set(writes[0].a, atom('#' + (stores.length - 1) + '#',acc.value));
    } else if (d.mnem === 'LOOP' && operand && writes.length === 1 && read?.address === writes[0].a &&
        writes[0].v === ((operand.value - 1)&0xFFFF)) {
      stores.push({address:writes[0].a,text:group(operand,3) + ' − 1',value:writes[0].v});
      values.set(writes[0].a,atom('#' + (stores.length - 1) + '#',writes[0].v));
      observedOp = true;
    } else {
      if (writes.length) return null;
      if (d.mnem === 'LD' && operand) acc = operand;
      else if (d.mnem === 'CLA') acc = atom('0',0);
      else if (binary[d.mnem] && operand) {
        const [operator, priority, calculate] = binary[d.mnem];
        const text = d.mnem === 'SUB' && acc.text === '0' ? '−' + group(operand,4) :
          group(acc,priority < 3 && acc.priority === 3 ? 4 : priority) + ' ' + operator + ' ' +
          group(operand,priority < 3 && operand.priority === 3 ? 4 : priority+1);
        acc = {text,priority,value:calculate(acc.value,operand.value)&0xFFFF};
        observedOp = true;
      } else if (['NOT','NEG','INC','DEC','ASL'].includes(d.mnem)) {
        const transforms = {
          NOT:['NOT ',4,a=>~a,''], NEG:['−',4,a=>-a,''],
          INC:['',3,a=>a+1,' + 1'], DEC:['',3,a=>a-1,' − 1'], ASL:['2 × ',4,a=>a<<1,'']
        };
        const [prefix,priority,calculate,suffix] = transforms[d.mnem];
        acc = {text:prefix + group(acc,priority) + suffix, priority,value:calculate(acc.value)&0xFFFF};
        observedOp = true;
      } else if (!(d.valid && (d.type === 'branch' || ['CMP','JUMP','HLT','NOP'].includes(d.mnem)))) return null;
    }
    if (acc.value !== row.regs[R.AC] || acc.text.length > 260 || stores.length > 20) return null;
  }

  if (!observedOp) return null;
  const output = stores.at(-1) || {address:null,...acc};
  if (output.address !== null && machine.mem[output.address] !== output.value) return null;
  const addresses = [...inputs.keys()].sort((a,b)=>a-b);
  const names = new Map(), used = new Set(['R','X','Y','Z']);
  for (const address of addresses) {
    const label = state.labelAt[address];
    if (/^[A-Z]$/.test(label) && !used.has(label)) {
      names.set(address,label);
      used.add(label);
    }
  }
  const available = [...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'].filter(letter=>!used.has(letter));
  for (const address of addresses) {
    if (!names.has(address)) names.set(address,available.shift() || 'A' + (names.size+1));
  }
  const targets = stores.map((_,i)=>i === stores.length - 1 ? 'R' : ['X','Y','Z'][i] || 'T' + (i-2));
  const spell = term => term.replace(/@(\d+)@/g, (_,address)=>names.get(+address)).replace(/#(\d+)#/g, (_,i)=>targets[i]);
  const equations = stores.length ? stores.map((store,i)=>targets[i] + ' = ' + spell(store.text)) : ['R = ' + spell(acc.text)];
  equations[equations.length - 1] += ' → 0x' + hex(output.value,4);
  const key = [...names].map(([address,name])=>({name,address,value:inputs.get(address).value}));
  stores.forEach((store,i)=>key.push({name:targets[i],address:store.address,value:store.value}));
  if (!stores.length) key.push({name:'R',address:null,value:output.value});
  return {equations,key};
}

function traceBranches(rows, asm, R) {
  const branches = new Map();
  for (const row of rows) {
    if (row.kind !== 'instr') continue;
    const d = asm.disasm(row.code,row.addr);
    if (!d.valid || !(d.type === 'branch' || ['JUMP','LOOP'].includes(d.mnem))) continue;
    const next = row.regs[R.IP];
    const event = row.addr + ':' + next;
    const entry = branches.get(event);
    if (entry) entry.count++;
    else branches.set(event,{address:row.addr,next,mnemonic:d.mnem,count:1});
  }
  return [...branches.values()];
}

Object.assign(dictionary, {
  resultKey:'Letters and memory addresses|Letras y direcciones|Letras e endereços|Обозначения и адреса памяти|الحروف وعناوين الذاكرة|Lettres et adresses mémoire|Buchstaben und Speicheradressen|Harfler ve bellek adresleri|অক্ষর ও মেমরির ঠিকানা|字母与内存地址|Ký hiệu và địa chỉ bộ nhớ',
  resultPath:'Branches and loops in this run|Saltos y bucles ejecutados|Saltos e laços executados|Переходы и циклы этого запуска|الفروع والحلقات في هذا التشغيل|Sauts et boucles de cette exécution|Sprünge und Schleifen dieses Laufs|Bu çalıştırmadaki dallanmalar ve döngüler|এই নির্বাহের শাখা ও লুপ|本次运行中的分支与循环|Nhánh và vòng lặp trong lần chạy này',
  results:'Results|Resultados|Resultados|Результаты|النتائج|Résultats|Ergebnisse|Sonuçlar|ফলাফল|结果|Kết quả',
  haltedResult:'Program halted. Open Results to see the outcome.|El programa se detuvo. Abre Resultados.|O programa parou. Abra Resultados.|Программа остановилась. Откройте «Результаты».|توقف البرنامج. افتح النتائج.|Programme arrêté. Ouvrez Résultats.|Programm angehalten. Öffnen Sie Ergebnisse.|Program durdu. Sonuçlar sekmesini açın.|প্রোগ্রাম থেমেছে। ফলাফল ট্যাব খুলুন।|程序已停止。请打开“结果”。|Chương trình đã dừng. Mở tab Kết quả.',
  resultEmpty:'No result yet. Load and run a program.|Aún no hay resultado. Carga y ejecuta un programa.|Ainda não há resultado. Carregue e execute um programa.|Результата пока нет. Загрузите и запустите программу.|لا توجد نتيجة بعد. حمّل برنامجًا وشغّله.|Aucun résultat. Chargez et exécutez un programme.|Noch kein Ergebnis. Laden und starten Sie ein Programm.|Henüz sonuç yok. Bir program yükleyip çalıştırın.|এখনো ফল নেই। একটি প্রোগ্রাম লোড করে চালান।|暂无结果。请加载并运行程序。|Chưa có kết quả. Hãy nạp và chạy chương trình.',
  resultIncomplete:'No final result yet. The program has not reached HLT.|Aún no hay resultado final. El programa no ha llegado a HLT.|Ainda não há resultado final. O programa não chegou a HLT.|Итогового результата пока нет. Программа не дошла до HLT.|لا توجد نتيجة نهائية بعد. لم يصل البرنامج إلى HLT.|Pas de résultat final. Le programme n’a pas atteint HLT.|Noch kein Endergebnis. Das Programm hat HLT noch nicht erreicht.|Henüz nihai sonuç yok. Program HLT komutuna ulaşmadı.|চূড়ান্ত ফল নেই। প্রোগ্রাম এখনো HLT-এ পৌঁছায়নি।|暂无最终结果。程序尚未执行到 HLT。|Chưa có kết quả cuối. Chương trình chưa đến HLT.',
  resultAt:'Halted at|Se detuvo en|Parou em|Остановка по адресу|توقف عند|Arrêt à|Angehalten bei|Durma adresi|যে ঠিকানায় থেমেছে|停止地址|Dừng tại',
  resultNoFormula:'No equation could be reconstructed. The values below come from this run.|No se pudo reconstruir una ecuación. Los valores corresponden a esta ejecución.|Não foi possível reconstruir uma equação. Os valores vêm desta execução.|Формулу восстановить не удалось. Ниже показаны значения этого запуска.|تعذر إعادة بناء معادلة. القيم أدناه من هذا التشغيل.|Aucune équation n’a pu être reconstruite. Voici les valeurs de cette exécution.|Es konnte keine Formel rekonstruiert werden. Unten stehen die Werte dieses Laufs.|Denklem çıkarılamadı. Aşağıdaki değerler bu çalıştırmaya aittir.|সমীকরণ তৈরি করা যায়নি। নিচের মানগুলো এই নির্বাহ থেকে এসেছে।|无法重建算式。下方数值来自本次运行。|Không thể dựng lại công thức. Các giá trị bên dưới lấy từ lần chạy này.',
  resultNoWrites:'This run did not write to memory.|Esta ejecución no escribió en memoria.|Esta execução não escreveu na memória.|При выполнении не было записей в память.|لم يكتب هذا التشغيل في الذاكرة.|Cette exécution n’a rien écrit en mémoire.|Bei diesem Lauf wurde nichts in den Speicher geschrieben.|Bu çalıştırmada belleğe yazılmadı.|এই নির্বাহে মেমরিতে কিছু লেখা হয়নি।|本次运行没有写入内存。|Lần chạy này không ghi vào bộ nhớ.',
  resultMemory:'Last value written at each address|Último valor escrito en cada dirección|Último valor escrito em cada endereço|Последнее записанное значение по каждому адресу|آخر قيمة مكتوبة في كل عنوان|Dernière valeur écrite à chaque adresse|Zuletzt geschriebener Wert je Adresse|Her adrese son yazılan değer|প্রতি ঠিকানায় সর্বশেষ লেখা মান|每个地址最后一次写入的值|Giá trị ghi cuối cùng tại mỗi địa chỉ',
  resultIo:'Device writes|Escrituras a dispositivos|Escritas em dispositivos|Записи в устройства|الكتابة إلى الأجهزة|Écritures vers les périphériques|Schreibzugriffe auf Geräte|Aygıta yazılan değerler|ডিভাইসে লেখা|设备写入|Ghi vào thiết bị',
  resultInput:'This run used device input. Check the memory values for the received data.|Esta ejecución usó entrada de un dispositivo. Revisa los datos recibidos en memoria.|Esta execução usou entrada de um dispositivo. Consulte os dados recebidos na memória.|Программа читала данные с устройства. Принятые данные можно проверить в памяти.|قرأ البرنامج بيانات من جهاز. تحقق من البيانات المستلمة في الذاكرة.|Le programme a lu un périphérique. Vérifiez les données reçues en mémoire.|Das Programm las von einem Gerät. Prüfen Sie die empfangenen Daten im Speicher.|Program aygıttan veri okudu. Alınan verileri bellekte kontrol edin.|এই নির্বাহে ডিভাইস থেকে ডেটা পড়া হয়েছে। প্রাপ্ত ডেটা মেমরিতে দেখুন।|本次运行读取了设备输入。请查看内存中的接收数据。|Lần chạy này đã đọc dữ liệu từ thiết bị. Kiểm tra dữ liệu nhận được trong bộ nhớ.',
  resultIoTask:'This run wrote to an I/O device. The device writes are shown below.|La ejecución escribió en un dispositivo de E/S. Las escrituras se muestran abajo.|A execução escreveu num dispositivo de E/S. As escritas são mostradas abaixo.|Программа записала данные в устройство ввода-вывода. Записи показаны ниже.|كتب البرنامج إلى جهاز إدخال وإخراج. تظهر البيانات أدناه.|Le programme a écrit dans un périphérique. Les écritures figurent ci-dessous.|Das Programm schrieb auf ein E/A-Gerät. Die Zugriffe stehen unten.|Program bir giriş/çıkış aygıtına yazdı. Yazılanlar aşağıda gösterilir.|এই নির্বাহে ইনপুট/আউটপুট ডিভাইসে লেখা হয়েছে। নিচে সেই মানগুলো আছে।|本次运行向输入/输出设备写入了数据，记录如下。|Lần chạy này đã ghi vào thiết bị vào/ra. Các lần ghi được liệt kê bên dưới.'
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
    for (const equation of formula.equations) {
      append('br','',box);
      append('code',equation,box).dir = 'ltr';
    }
    append('h3',tr('resultKey')).dir = 'auto';
    const key = append('ul','');
    for (const item of formula.key) {
      const location = item.address === null ? 'AC' : 'M[' + hex(item.address,3) + ']';
      append('code', item.name + ' · ' + location + ' = 0x' + hex(item.value,4), append('li','',key)).dir = 'ltr';
    }
  } else {
    const readInput = state.rows.some(row => row.kind === 'instr' && asm.disasm(row.code,row.addr).mnem === 'IN');
    if (outputs.length) append('p', tr('resultIoTask')).dir = 'auto';
    if (readInput) append('p', tr('resultInput')).dir = 'auto';
    append('p', tr('resultNoFormula')).dir = 'auto';
  }
  const branches = traceBranches(state.rows,asm,core.R);
  if (branches.length) {
    append('h3',tr('resultPath')).dir = 'auto';
    const list = append('ul','');
    for (const branch of branches) {
      const line = hex(branch.address,3) + ' · ' + branch.mnemonic + ' → ' + hex(branch.next,3);
      append('code',line + (branch.count > 1 ? ' × ' + branch.count : ''),append('li','',list)).dir = 'ltr';
    }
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
