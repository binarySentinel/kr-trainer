'use strict';

const manualUrl = 'https://se.ifmo.ru/documents/10180/38002/%D0%9C%D0%B5%D1%82%D0%BE%D0%B4%D0%B8%D1%87%D0%B5%D1%81%D0%BA%D0%B8%D0%B5+%D1%83%D0%BA%D0%B0%D0%B7%D0%B0%D0%BD%D0%B8%D1%8F+%D0%BA+%D0%B2%D1%8B%D0%BF%D0%BE%D0%BB%D0%BD%D0%B5%D0%BD%D0%B8%D1%8E+%D0%BB%D0%B0%D0%B1%D0%BE%D1%80%D0%B0%D1%82%D0%BE%D1%80%D0%BD%D1%8B%D1%85+%D1%80%D0%B0%D0%B1%D0%BE%D1%82+%D0%B8+%D1%80%D1%83%D0%B1%D0%B5%D0%B6%D0%BD%D0%BE%D0%B3%D0%BE+%D0%BA%D0%BE%D0%BD%D1%82%D1%80%D0%BE%D0%BB%D1%8F+%D0%91%D0%AD%D0%92%D0%9C+2019+bcomp-ng+v.1.45.pdf/d5a1be02-ad3f-4c43-8032-a2a04d6db12e';
const cycleReferences = {
  IF: [30, '30–32'],
  AF: [32, '32'],
  OF: [31, '31–32'],
  EX: [33, '33'],
  INT: [38, '38–39'],
  STOP: [33, '33'],
  CUSTOM: [29, '29']
};

Object.assign(dictionary, {
  addressingMode:'Addressing mode|Modo de direccionamiento|Modo de endereçamento|Режим адресации|نمط العنونة|Mode d’adressage|Adressierungsart|Adresleme modu|অ্যাড্রেসিং মোড|寻址方式|Chế độ định địa chỉ',
  absoluteMode:'Direct absolute|Absoluto directo|Absoluto direto|Прямая абсолютная|مباشرة مطلقة|Direct absolu|Direkt absolut|Doğrudan mutlak|সরাসরি পরম|绝对直接寻址|Trực tiếp tuyệt đối',
  indirectMode:'Indirect relative|Relativo indirecto|Relativo indireto|Косвенная относительная|غير مباشرة نسبية|Indirect relatif|Indirekt relativ|Dolaylı göreli|পরোক্ষ আপেক্ষিক|相对间接寻址|Gián tiếp tương đối',
  postincrementMode:'Indirect relative with post-increment|Relativo indirecto con posincremento|Relativo indireto com pós-incremento|Косвенная относительная с автоинкрементом|غير مباشرة نسبية مع زيادة لاحقة|Indirect relatif avec post-incrémentation|Indirekt relativ mit Postinkrement|Sonradan artırmalı dolaylı göreli|পরে বৃদ্ধি সহ পরোক্ষ আপেক্ষিক|带后置自增的相对间接寻址|Gián tiếp tương đối với hậu tăng',
  predecrementMode:'Indirect relative with pre-decrement|Relativo indirecto con predecremento|Relativo indireto com pré-decremento|Косвенная относительная с автодекрементом|غير مباشرة نسبية مع إنقاص مسبق|Indirect relatif avec pré-décrémentation|Indirekt relativ mit Prädekrement|Önceden azaltmalı dolaylı göreli|আগে হ্রাস সহ পরোক্ষ আপেক্ষিক|带前置自减的相对间接寻址|Gián tiếp tương đối với tiền giảm',
  stackMode:'Stack-relative (SP-relative)|Relativo a la pila (SP)|Relativo à pilha (SP)|Относительная стековая (относительно SP)|نسبية إلى المكدس (SP)|Relatif à la pile (SP)|Stapelrelativ (SP-relativ)|Yığına göreli (SP göreli)|স্ট্যাক আপেক্ষিক (SP)|栈相对寻址（SP）|Tương đối theo ngăn xếp (SP)',
  relativeMode:'Direct relative (IP-relative)|Relativo directo (IP)|Relativo direto (IP)|Прямая относительная (относительно IP)|مباشرة نسبية (إلى IP)|Direct relatif (IP)|Direkt relativ (IP-relativ)|Doğrudan göreli (IP göreli)|সরাসরি আপেক্ষিক (IP)|相对直接寻址（IP）|Trực tiếp tương đối (IP)',
  immediateMode:'Immediate|Inmediato|Imediato|Непосредственная|فورية|Immédiat|Unmittelbar|Anında değer|তাৎক্ষণিক মান|立即寻址|Tức thời',
  noOperandMode:'No explicit operand address|Sin dirección de operando explícita|Sem endereço explícito de operando|Без явного адреса операнда|دون عنوان صريح للمعامل|Sans adresse d’opérande explicite|Keine explizite Operandenadresse|Açık işlenen adresi yok|অপারেন্ডের স্পষ্ট ঠিকানা নেই|无显式操作数地址|Không có địa chỉ toán hạng tường minh',
  deviceMode:'Device or interrupt selector|Selector de dispositivo o interrupción|Seletor de dispositivo ou interrupção|Номер устройства или прерывания|محدد الجهاز أو المقاطعة|Sélecteur de périphérique ou d’interruption|Geräte- oder Interruptauswahl|Aygıt veya kesme seçicisi|ডিভাইস বা ইন্টারাপ্ট নির্বাচন|设备或中断选择器|Bộ chọn thiết bị hoặc ngắt',
  unknownMode:'Unknown or reserved encoding|Codificación desconocida o reservada|Codificação desconhecida ou reservada|Неизвестный или зарезервированный код|ترميز مجهول أو محجوز|Encodage inconnu ou réservé|Unbekannte oder reservierte Kodierung|Bilinmeyen veya ayrılmış kodlama|অজানা বা সংরক্ষিত এনকোডিং|未知或保留的编码|Mã hóa chưa biết hoặc dành riêng'
});

const addressingModes = {
  abs:'absoluteMode', indirect:'indirectMode', postinc:'postincrementMode',
  predec:'predecrementMode', sp:'stackMode', rel:'relativeMode', imm:'immediateMode'
};

function installReview(machine, state, core, asm, explain, format) {
  const button = document.getElementById('bReview');
  const dialog = document.getElementById('review');
  const body = document.getElementById('reviewRows');
  const registers = ['IP', 'AR', 'DR', 'CR', 'BR', 'AC', 'SP', 'PS'];
  const {R} = core;
  const word = (name, value) => format(value, core.REGWIDTH[name] > 12 ? 4 : 3);
  const flags = value => (value & 15).toString(2).padStart(4, '0');

  function changes(before, after) {
    return registers.filter(name => before[R[name]] !== after[R[name]]).map(name =>
      name + ': ' + word(name, before[R[name]]) + ' → ' + word(name, after[R[name]])
    );
  }

  function microsteps(row) {
    const groups = [];
    for (let seq = row.startSeq; seq < (row.endSeq ?? machine.seq); seq++) {
      const before = machine.histBefore(seq);
      if (!before) continue; // Operator and device events are not CPU tacts.
      const after = machine.histAfter(seq);
      const phase = explain.cycleOf(before[R.MP]);
      const phaseKey = ['IF', 'AF', 'OF', 'EX', 'INT', 'STOP'].includes(phase) ? phase : 'CUSTOM';
      let group = groups.at(-1);
      if (group?.phase !== phaseKey) {
        group = {phase: phaseKey, before: before.slice(), steps: [], access: []};
        groups.push(group);
      }
      group.after = after.slice();
      const hi = after[R.MRH];
      const access = [];
      if (!(hi & 0x80) && (hi & 1)) access.push(tr('read') + ' MEM[' + format(after[R.AR], 3) + '] → DR = ' + format(after[R.DR], 4));
      const written = machine.histMemW(seq);
      if (written >= 0) access.push(tr('write') + ' DR → MEM[' + format(written, 3) + '] = ' + format(after[R.DR], 4));
      group.access.push(...access);
      const updates = changes(before, after);
      if ((before[R.PS] & 15) !== (after[R.PS] & 15)) updates.push('NZVC: ' + flags(before[R.PS]) + ' → ' + flags(after[R.PS]));
      group.steps.push('MP ' + format(before[R.MP], 2) + ' · ' + [...access, ...updates].join(' · '));
    }
    return groups;
  }

  function append(tag, parent, value) {
    const node = document.createElement(tag);
    if (value) node.textContent = value;
    parent.append(node);
    return node;
  }

  function renderAddressing(parent, row, decoded) {
    if (decoded) {
      const mode = decoded.type === 'branch' ? 'rel' : decoded.mode;
      const label = !decoded.valid ? 'unknownMode' : addressingModes[mode] ||
        (decoded.type === 'io' && !['DI', 'EI'].includes(decoded.mnem) ? 'deviceMode' : 'noOperandMode');
      const line = append('p', parent);
      line.className = 'instruction-addressing';
      line.dir = 'auto';
      append('strong', line, tr('addressingMode') + ': ');
      line.append(tr(label));
      if (decoded.valid && mode === 'rel') {
        const ip = (row.addr + 1) & 0x7FF;
        const target = (ip + decoded.disp) & 0x7FF;
        const sign = decoded.disp < 0 ? '−' : '+';
        const formula = append('code', line, 'IP ' + format(ip, 3) + ' ' + sign + ' ' +
          format(Math.abs(decoded.disp), 2) + ' = ' + format(target, 3));
        formula.dir = 'ltr';
      }
    }
  }

  function renderRow(article, row, number, decoded) {
    const groups = microsteps(row);
    const phases = [];
    let cursor = 0;
    for (const phase of ['IF', 'AF', 'OF', 'EX']) {
      if (groups[cursor]?.phase === phase) phases.push(groups[cursor++]);
      else if (row.kind === 'instr' && row.endSeq !== undefined && ['AF', 'OF'].includes(phase)) phases.push({phase});
    }
    phases.push(...groups.slice(cursor));
    if (!phases.some(group => group.phase === 'AF')) renderAddressing(article, row, decoded);
    const list = append('ol', article);
    phases.forEach((group, i) => {
      const item = append('li', list);
      append('h3', item, number + '.' + (i + 1) + ' ' + tr(group.phase));
      if (group.phase === 'AF') renderAddressing(item, row, decoded);
      const [page, pages] = cycleReferences[group.phase];
      const reference = append('a', append('p', item), tr(group.phase === 'CUSTOM' ? 'manualBackground' : 'manualPage') + ' ' + pages);
      reference.className = 'manual-ref';
      reference.href = manualUrl + '#page=' + page;
      reference.target = '_blank';
      reference.rel = 'noopener';
      reference.dir = 'auto';
      if (!group.steps) {
        append('p', item, tr('skipped')).dir = 'auto';
        return;
      }
      const meaning = group.phase + 'Meaning';
      if (dictionary[meaning]) append('p', item, tr(meaning)).dir = 'auto';
      const updates = changes(group.before, group.after);
      append('p', item, [...group.access, ...updates].join(' · ') || tr('noChange')).dir = 'auto';
      const details = append('details', item);
      append('summary', details, tr('details') + ' (' + group.steps.length + ')');
      const steps = append('ol', details);
      group.steps.forEach(step => append('li', steps, step.replace(/ · $/, '')).dir = 'auto');
    });
  }

  function render() {
    body.replaceChildren();
    const rows = state.cur ? [...state.rows, state.cur] : state.rows;
    const retained = rows.filter(row => row.startSeq >= machine.oldestSeq());
    if (retained.length < rows.length || (rows.length && rows[0].startSeq > state.loadSeq && rows.length >= 2000)) append('p', body, tr('truncated'));
    if (!retained.length) append('p', body, tr('empty'));
    retained.forEach((row, i) => {
      const number = rows.length - retained.length + i + 1;
      const decoded = row.kind === 'instr' ? asm.disasm(row.code, row.addr) : null;
      const title = decoded ? format(row.addr, 3) + ' · ' + format(row.code, 4) + ' · ' + decoded.text : tr('INT');
      const article = append('details', body);
      append('summary', article, number + '. ' + title + (row.endSeq === undefined ? ' — ' + tr('partial') : '')).dir = 'auto';
      article.addEventListener('toggle', () => {
        if (article.open && article.childElementCount === 1) renderRow(article, row, number, decoded);
      });
      if (i === 0) article.open = true;
    });
  }

  button.addEventListener('click', () => {
    render();
    dialog.showModal();
  });
  return {render, dialog};
}
