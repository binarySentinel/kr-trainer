/* Программирование, контрольная работа №2: ООП (SOLID, переопределение, вложенные классы, исключения, enum, record, интерфейсы) */
var KR2 = (function () {
'use strict';
function mk(seed) {
  let a = seed >>> 0;
  const r = () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const R = { r, int: (x, y) => x + Math.floor(r() * (y - x + 1)), pick: arr => arr[Math.floor(r() * arr.length)] };
  R.shuffle = arr => { const b = arr.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
  R.sample = (arr, n) => R.shuffle(arr).slice(0, n);
  return R;
}
const L = a => a.join('\n');
const SOLID = ['S', 'O', 'L', 'I', 'D'];

/* ---------- 1–3. SOLID ---------- */
const SOLID_T = {
  I: R => {
    const v = R.pick([['Animal', 'run', 'jump'], ['Worker', 'work', 'eat'], ['Printer', 'print', 'scan', 'fax'], ['Animal', 'swim', 'fly'], ['Device', 'call', 'takePhoto', 'playMusic'], ['Shape', 'area', 'volume']]);
    return { code: L(['public interface ' + v[0] + ' {', '', ...v.slice(1).map(m => '    void ' + m + '();'), '', '}']), ans: ['I'],
      why: 'Нарушен I (Interface Segregation): «толстый» интерфейс заставляет реализовывать методы, которые нужны не всем (' + v.slice(1).join(', ') + '). Его стоит разделить на несколько маленьких интерфейсов.' };
  },
  D: R => {
    const v = R.pick([['Car', 'Wheel', 'wheels', true], ['UserService', 'MySqlDatabase', 'db'], ['Notifier', 'EmailSender', 'sender'], ['Lamp', 'PowerSwitch', 'powerSwitch'], ['Report', 'PdfPrinter', 'printer'], ['Robot', 'LithiumBattery', 'battery']]);
    const code = v[3]
      ? L(['public class Car {', '', '    private Wheel[] wheels;', '', '    public Car() {', '        this.wheels = new Wheel[]{ new Wheel() };', '    }', '}'])
      : L(['public class ' + v[0] + ' {', '', '    private ' + v[1] + ' ' + v[2] + ';', '', '    public ' + v[0] + '() {', '        this.' + v[2] + ' = new ' + v[1] + '();', '    }', '}']);
    return { code, ans: ['D'], deps: [v[1]],
      why: 'Нарушен D (Dependency Inversion): класс сам создаёт конкретную зависимость (new ' + v[1] + ') и зависит от реализации, а не от абстракции. Зависимость лучше передавать извне через интерфейс.' };
  },
  SO: R => {
    const v = R.pick([['Loser', 'age', 'luck'], ['Student', 'age', 'grade'], ['Account', 'id', 'balance'], ['Player', 'level', 'score'], ['Box', 'width', 'height']]);
    return { code: L(['public class ' + v[0] + ' {', '', '    public int ' + v[1] + ';', '    public int ' + v[2] + ';', '', '}']), ans: ['S', 'O'],
      why: 'Ответ: S и O. Открытые (public) поля нарушают инкапсуляцию — любой внешний код может менять состояние, поэтому класс нельзя расширять, не трогая код, который работает с этими полями.' };
  },
  S: R => {
    const n = R.pick(['Report', 'Invoice', 'Order']);
    return { code: L(['public class ' + n + ' {', '', '    public String generate() { ... }', '    public void print() { ... }', '    public void saveToFile(String path) { ... }', '    public void sendByEmail(String to) { ... }', '', '}']), ans: ['S'],
      why: 'Нарушен S (Single Responsibility): у класса несколько причин для изменения — формирование данных, печать, сохранение в файл и отправка почтой. Эти обязанности нужно разнести по разным классам.' };
  },
  O: R => {
    const v = R.pick([['AreaCalculator', 'area', 'Shape', [['Circle', 'Math.PI * c.r * c.r'], ['Square', 's.a * s.a']]], ['SoundPlayer', 'sound', 'Animal', [['Cat', '"Meow"'], ['Dog', '"Woof"']]]]);
    const [cls, m, base, kinds] = v, ret = cls === 'AreaCalculator' ? 'double' : 'String';
    const vars = ['c', 's'];
    return { code: L(['public class ' + cls + ' {', '', '    public ' + ret + ' ' + m + '(' + base + ' x) {',
      '        if (x instanceof ' + kinds[0][0] + ' ' + vars[0] + ') return ' + kinds[0][1] + ';',
      '        if (x instanceof ' + kinds[1][0] + ' ' + vars[1] + ') return ' + kinds[1][1] + ';',
      '        throw new IllegalArgumentException();', '    }', '}']), ans: ['O'],
      why: 'Нарушен O (Open/Closed): чтобы поддержать новый подтип ' + base + ', придётся менять этот метод (добавлять ещё одну проверку instanceof). Правильнее сделать ' + m + '() методом самого ' + base + ' и переопределять его в подклассах.' };
  },
  L: R => {
    const v = R.pick([['Bird', 'Penguin', 'fly'], ['Vehicle', 'Bicycle', 'refuel'], ['Account', 'FixedDeposit', 'withdraw']]);
    return { code: L(['public class ' + v[1] + ' extends ' + v[0] + ' {', '', '    @Override', '    public void ' + v[2] + '() {', '        throw new UnsupportedOperationException();', '    }', '', '}']), ans: ['L'],
      why: 'Нарушен L (Liskov Substitution): ' + v[1] + ' нельзя использовать везде, где ожидается ' + v[0] + ' — вызов ' + v[2] + '() вместо работы бросает исключение, то есть подкласс ломает поведение базового класса.' };
  }
};

/* ---------- 4. Переопределённые методы ---------- */
const OVR = {
  hashCode: { lines: ['@Override', 'public int hashCode()', '{ return super.hashCode(); }'], ov: 'hashCode' },
  hashCodeNoAnn: { lines: ['public int hashCode()', '{ return 42; }'], ov: 'hashCode' },
  toString: { lines: ['public String toString()', '{ return "MyClass {}"; }'], ov: 'toString' },
  toStringAnn: { lines: ['@Override', 'public String toString()', '{ return "MyClass {}"; }'], ov: 'toString' },
  clone: { lines: ['@Override', 'protected Object clone() { return null; }'], ov: 'clone' },
  equalsObj: { lines: ['public boolean equals(Object o)', '{ return this == o; }'], ov: 'equals' },
  equalsOverload: { lines: ['public boolean equals(MyClass o)', '{ return this == o; }'], ov: null, trap: 'equals(MyClass) — это перегрузка, а не переопределение: у Object метод equals(Object).' },
  hashcodeLower: { lines: ['public int hashcode()', '{ return 1; }'], ov: null, trap: 'hashcode() со строчной c — новый метод, а не переопределение hashCode().' },
  tostringLower: { lines: ['public String tostring()', '{ return ""; }'], ov: null, trap: 'tostring() со строчной s — новый метод, а не переопределение toString().' },
  save: { lines: ['public void save() { }'], ov: null }
};
function genOverride(R) {
  for (;;) {
    const picks = R.sample(Object.keys(OVR), R.int(3, 4));
    const ovs = picks.map(k => OVR[k].ov).filter(Boolean);
    if (new Set(ovs).size !== ovs.length) continue; // один и тот же метод дважды
    if (picks.includes('equalsObj') && picks.includes('equalsOverload')) continue;
    if (picks.includes('hashCode') && picks.includes('hashCodeNoAnn')) continue;
    const body = [];
    picks.forEach((k, i) => { if (i) body.push(''); OVR[k].lines.forEach(l => body.push('    ' + l)); });
    const opts = ['equals', 'hashCode', 'toString', 'clone', 'save', 'asString'];
    const traps = picks.map(k => OVR[k].trap).filter(Boolean);
    return { prompt: 'Укажите все переопределённые методы', code: L(['public class MyClass {', ...body, '}']), opts, correct: opts.map(o => ovs.includes(o)),
      explain: 'Переопределены методы класса Object: ' + (ovs.length ? ovs.join(', ') : 'нет') + '. Аннотация @Override не обязательна — toString() без неё всё равно переопределяет метод Object. ' + traps.join(' '), secs: 60, javac: { cls: 'MyClass', src: L(['public class MyClass {', ...body, '}']) } };
  }
}

/* ---------- 5. Вызов метода внешнего класса ---------- */
function genInner(R) {
  const [O, I, m, im] = R.pick([['Animal', 'Head', 'doIt', 'think'], ['Car', 'Engine', 'honk', 'start'], ['House', 'Door', 'lightOn', 'open'], ['Robot', 'Arm', 'beep', 'move'], ['Phone', 'Screen', 'ring', 'show']]);
  const kind = R.pick(['inner', 'inner', 'static', 'staticMethod', 'clash']);
  const outerM = kind === 'staticMethod' ? '    static void ' + m + '() {}' : '    void ' + m + '() {}';
  const inner = [kind === 'static' ? '    public static class ' + I + ' {' : '    public class ' + I + ' {'];
  if (kind === 'clash') inner.push('        void ' + m + '() {}', '');
  inner.push('        public void ' + im + '() {', '            //', '            // code here', '            //', '        }', '    }');
  const code = L(['public class ' + O + ' {', '', outerM, '', ...inner, '}']);
  let acc, ex;
  if (kind === 'inner') { acc = [m + '();', O + '.this.' + m + '();']; ex = I + ' — внутренний (не static) класс, у его объекта есть ссылка на внешний объект. Можно написать просто ' + m + '(); или явно ' + O + '.this.' + m + '();'; }
  else if (kind === 'clash') { acc = [O + '.this.' + m + '();']; ex = 'В ' + I + ' есть свой метод ' + m + '(), поэтому просто ' + m + '(); вызовет его. Метод внешнего класса вызывается через ' + O + '.this.' + m + '();'; }
  else if (kind === 'static') { acc = ['new ' + O + '().' + m + '();']; ex = I + ' — статический вложенный класс, ссылки на внешний объект у него нет (' + O + '.this не скомпилируется). Нужен объект: new ' + O + '().' + m + '();'; }
  else { acc = [m + '();', O + '.' + m + '();']; ex = 'Метод ' + m + '() статический, его можно вызвать по имени: ' + m + '(); или ' + O + '.' + m + '();'; }
  return { type: 'text', prompt: 'Замените комментарий на строку кода, которая вызывает метод ' + m + ' класса ' + O + '.', code, accept: acc, answer: acc[0], explain: ex, secs: 90,
    javac: { cls: O, src: code, slot: '            // code here', accept: acc } };
}

/* ---------- 6. Максимально абстрактный тип X ---------- */
const ABSTR = [
  { code: ['class Thrower {', '', '    public static void go(X x) throws X {', '        throw x;', '    }', '', '}'], ans: ['Throwable'], ex: 'Бросать (throw) и объявлять в throws можно любой подтип Throwable, а Throwable — самый общий из них.' },
  { code: ['class Closer {', '', '    public static void go(X x) throws Exception {', '        try (x) {', '        }', '    }', '', '}'], ans: ['AutoCloseable'], ex: 'В try-with-resources может стоять только объект, реализующий AutoCloseable (Closeable — его более узкий подтип).' },
  { code: ['class Walker {', '', '    public static void go(X x) {', '        for (Object o : x) {', '        }', '    }', '', '}'], ans: ['Iterable', 'Iterable<?>', 'Iterable<Object>', 'Iterable<? extends Object>'], ex: 'Цикл for-each работает с массивами и объектами Iterable; самый абстрактный тип — Iterable (коллекции — его подтипы).' },
  { code: ['class Printer {', '', '    public static String go(X x) {', '        return x.toString();', '    }', '', '}'], ans: ['Object'], ex: 'toString() объявлен в Object, поэтому подходит любой объект.' },
  { code: ['class Counter {', '', '    public static int go(X x) {', '        return x.length();', '    }', '', '}'], ans: ['CharSequence'], ex: 'Метод length() объявлен в интерфейсе CharSequence (его реализуют String, StringBuilder и др.).' },
  { code: ['class Starter {', '', '    public static void go(X x) {', '        new Thread(x).start();', '    }', '', '}'], ans: ['Runnable'], ex: 'Конструктор Thread принимает Runnable.' },
  { code: ['class Closer2 {', '', '    public static void go(X x) throws Exception {', '        x.close();', '    }', '', '}'], ans: ['AutoCloseable'], ex: 'close() с throws Exception объявлен в AutoCloseable — самом общем интерфейсе с этим методом.' }
];
function genAbstract(R) {
  const t = R.pick(ABSTR);
  return { type: 'text', prompt: 'Укажите максимально абстрактный допустимый тип данных X, при котором этот код скомпилируется', code: L(t.code), accept: t.ans, answer: t.ans[0], explain: t.ex, secs: 60,
    javac: { cls: t.code[0].split(' ')[1], src: L(t.code), x: t.ans } };
}

/* ---------- 7. Свойства исключений ---------- */
const EXC = [
  { q: 'Укажите все свойства проверяемых исключений (checked)', items: [
    [false, 'Блок finally обязательный'], [true, 'Генерируются компилятором'], [false, 'Генерируются JVM'], [false, 'Без try-catch не скомпилируется'],
    [true, 'try-catch или throws обязательны'], [true, 'Наследуются от Throwable'], [false, 'Наследуются от Error'], [false, 'Не могут иметь конструктора по умолчанию'], [false, 'Не содержат в себе стек вызовов']],
    ex: 'Проверяемые исключения наследуются от Exception (а значит, и от Throwable), но не от RuntimeException. Компилятор требует их обработать: try-catch или throws — что-то одно, поэтому «без try-catch не скомпилируется» неверно (хватит throws). Вариант «генерируются компилятором» здесь считается верным — точнее говоря, они проверяются компилятором. Стек вызовов есть у любого исключения, finally не обязателен.' },
  { q: 'Укажите все свойства непроверяемых исключений (unchecked)', items: [
    [true, 'Наследуются от RuntimeException или Error'], [true, 'Компилятор не требует их обрабатывать'], [false, 'try-catch или throws обязательны'], [true, 'Их можно перехватить в catch'],
    [true, 'Наследуются от Throwable'], [false, 'Не содержат в себе стек вызовов'], [false, 'Наследуются только от Exception напрямую'], [false, 'Блок finally обязательный']],
    ex: 'Непроверяемые — это RuntimeException, Error и их подклассы. Компилятор не заставляет их обрабатывать, но поймать в catch их можно. Как и все исключения, они наследуются от Throwable и содержат стек вызовов.' },
  { q: 'Укажите все верные утверждения об Error', items: [
    [true, 'Наследуется от Throwable'], [false, 'Наследуется от Exception'], [true, 'Обозначает серьёзные проблемы, например OutOfMemoryError'], [false, 'Обязательно указывать в throws'],
    [true, 'Является непроверяемым'], [false, 'Не может быть перехвачен в catch']],
    ex: 'Error — непроверяемый, прямой наследник Throwable (не Exception). Обычно его не обрабатывают, но синтаксически catch (Error e) допустим.' }
];
function genExc(R) {
  const t = R.pick([EXC[0], EXC[0], EXC[1], EXC[2]]);
  const it = R.shuffle(t.items);
  return { prompt: t.q, opts: it.map(x => x[1]), correct: it.map(x => x[0]), explain: t.ex, secs: 60 };
}

/* ---------- 8. enum ---------- */
function genEnum(R) {
  if (R.r() < 0.65) {
    const pool = [[true, 'name()'], [true, 'ordinal()'], [true, 'values()'], [true, 'valueOf(String)'], [false, 'toString()'], [false, 'hashCode()'], [false, 'equals(Object)'],
      [false, 'applySelfEffect(...)'], [false, 'order()'], [false, 'size()'], [false, 'getName()'], [false, 'sayPhrase(...)'], [false, 'getIndex()']];
    const tr = R.sample(pool.filter(x => x[0]), R.int(2, 3)), fl = R.sample(pool.filter(x => !x[0]), 7 - tr.length), it = R.shuffle(tr.concat(fl));
    return { prompt: 'Укажите методы enum (определённые ТОЛЬКО в enum)', opts: it.map(x => x[1]), correct: it.map(x => x[0]), secs: 60,
      explain: 'Только у перечислений есть name(), ordinal() (из класса Enum) и статические values(), valueOf(String), которые создаёт компилятор. toString(), hashCode(), equals() есть у любого объекта (Object).' };
  }
  const pool = [[true, 'name()'], [true, 'ordinal()'], [true, 'toString()'], [true, 'hashCode()'], [true, 'values()'], [true, 'compareTo(...)'],
    [false, 'order()'], [false, 'getName()'], [false, 'index()'], [false, 'applySelfEffect(...)'], [false, 'sayPhrase(...)'], [false, 'setOrdinal(int)']];
  const tr = R.sample(pool.filter(x => x[0]), R.int(3, 4)), fl = R.sample(pool.filter(x => !x[0]), 7 - tr.length), it = R.shuffle(tr.concat(fl));
  return { prompt: 'Укажите методы, которые есть у любого enum без объявления', opts: it.map(x => x[1]), correct: it.map(x => x[0]), secs: 60,
    explain: 'Любое перечисление наследует java.lang.Enum: name(), ordinal(), compareTo(), а также методы Object (toString(), hashCode()); компилятор добавляет values() и valueOf(String). Изменить ordinal нельзя.' };
}

/* ---------- 9. record ---------- */
function genRecord(R) {
  const pool = [[true, 'От record нельзя наследоваться'], [true, 'Не может содержать полей, кроме указанных в конструкторе'], [true, 'Может реализовывать интерфейсы'],
    [true, 'Автоматически генерирует equals(), hashCode() и toString()'], [true, 'Поля-компоненты неизменяемые (final)'], [true, 'Может содержать статические поля и методы'],
    [false, 'Может наследоваться от других классов'], [false, 'Не может реализовывать интерфейсы'], [false, 'Для компонентов создаются сеттеры'],
    [false, 'Методы доступа называются getX()'], [false, 'Может быть объявлен abstract']];
  const classic = R.r() < 0.35;
  let it;
  if (classic) it = [pool[6], pool[1], pool[7], pool[0]];
  else { const tr = R.sample(pool.filter(x => x[0]), R.int(2, 3)), fl = R.sample(pool.filter(x => !x[0]), 5 - tr.length); it = R.shuffle(tr.concat(fl)); }
  return { prompt: 'Укажите все свойства рекордов (record)', opts: it.map(x => x[1]), correct: it.map(x => x[0]), secs: 60,
    explain: 'record — неявно final класс, наследник java.lang.Record: от него нельзя наследоваться и сам он не может extends другой класс, но может реализовывать интерфейсы. Поля экземпляра — только компоненты (private final), статические поля разрешены. Методы доступа называются как компоненты: x(), а не getX(); сеттеров нет.' };
}

/* ---------- 10. Ошибки в интерфейсе ---------- */
const IFACE = [
  { code: ['interface Runnable {', '    public void run() {', '        System.out.println("not implemented yet");', '    }', '}'],
    opts: [[false, 'public interface => private interface'], [false, 'interface => default interface'], [false, 'interface => functional interface'], [true, 'public void => default void'], [false, 'нет ошибок']],
    fixed: ['interface Runnable {', '    default void run() {', '        System.out.println("not implemented yet");', '    }', '}'],
    ex: 'Обычный метод интерфейса не может иметь тела. Метод с реализацией по умолчанию объявляется со словом default.' },
  { code: ['interface Shape {', '    double PI;', '    double area();', '}'],
    opts: [[true, 'double PI; => double PI = 3.14;'], [false, 'double area(); => default double area();'], [false, 'interface => abstract interface'], [false, 'нет ошибок']],
    fixed: ['interface Shape {', '    double PI = 3.14;', '    double area();', '}'],
    ex: 'Поля интерфейса — это public static final константы, их обязательно инициализировать.' },
  { code: ['interface Greeter {', '    protected void hello();', '}'],
    opts: [[true, 'protected void => void'], [false, 'protected void => private void'], [false, 'interface => functional interface'], [false, 'нет ошибок']],
    fixed: ['interface Greeter {', '    void hello();', '}'],
    ex: 'Методы интерфейса не могут быть protected: абстрактные методы неявно public. private тоже не подойдёт — приватный метод интерфейса обязан иметь тело.' },
  { code: ['interface Greeter {', '    private void hello();', '}'],
    opts: [[true, 'private void hello(); => private void hello() { }'], [false, 'private => protected'], [false, 'interface => functional interface'], [false, 'нет ошибок']],
    fixed: ['interface Greeter {', '    private void hello() { }', '}'],
    ex: 'Приватные методы интерфейса (Java 9+) обязаны иметь тело — это вспомогательные методы для default-методов.' },
  { code: ['interface Greeter {', '    void greet();', '    default void bye() { System.out.println("bye"); }', '    static Greeter of() { return () -> {}; }', '}'],
    opts: [[false, 'default void => void'], [false, 'static Greeter => default Greeter'], [false, 'interface => functional interface'], [true, 'нет ошибок']], fixed: null,
    ex: 'Ошибок нет: абстрактный метод, default-метод с телом и статический метод с телом — всё допустимо.' }
];
function genIface(R) {
  const t = R.pick([IFACE[0], IFACE[0], IFACE[1], IFACE[2], IFACE[3], IFACE[4]]);
  const keepLast = t.opts[t.opts.length - 1][1] === 'нет ошибок';
  const it = keepLast ? R.shuffle(t.opts.slice(0, -1)).concat([t.opts[t.opts.length - 1]]) : R.shuffle(t.opts);
  return { prompt: 'Укажите все ошибки в коде (что нужно исправить, чтобы код скомпилировался)', code: L(t.code), opts: it.map(x => x[1]), correct: it.map(x => x[0]), explain: t.ex, secs: 60,
    javac: { cls: t.code[0].split(' ')[1], broken: t.fixed ? L(t.code) : null, ok: L(t.fixed || t.code) } };
}

/* ---------- сборка варианта ---------- */
function solidQ(R, key) {
  const t = SOLID_T[key](R);
  return { prompt: 'Какие из SOLID принципов нарушены в коде?', code: t.code, opts: SOLID.slice(), correct: SOLID.map(s => t.ans.includes(s)), explain: t.why,
    secs: key === 'I' || key === 'SO' ? 30 : 60, solidKey: key, deps: t.deps };
}
// Fixed student sets. Choice keys are zero-based. Keep order stable for saved attempts.
const studentSets = {
  studentA: [
  ["Что произойдёт при компиляции?", "class Base { public void act() {} }\nclass Child extends Base { public void act(int n) {} }", [0], "Child inherits act() and adds act(int). Java uses the argument list to tell these two overloads apart.", ["Код скомпилируется. Это перегрузка.", "Ошибка: нельзя добавить параметр.", "Код скомпилируется. Это переопределение.", "Ошибка: метод не переопределяет метод родителя."]],
  ["Какой метод объявлен в интерфейсе Comparator для сравнения двух объектов?", "", [3], "A Comparator compares two objects with compare(a, b). A class that implements Comparable compares itself with another object using compareTo(b).", ["equals", "compareTo", "sort", "compare"]],
  ["Какое утверждение о String верно?", "", [3], "A String is immutable. Concatenation produces a result while the original text stays the same.", ["String хранит символы в массиве char[], который можно изменять.", "Конкатенация строк изменяет исходный объект.", "String — изменяемый класс.", "Объект String нельзя изменить после создания."]],
  ["Что верно про непроверяемые (unchecked) исключения?", "", [3], "Unchecked exceptions can occur at runtime. You can catch them or declare them, but the compiler allows you to omit both.", ["Они не могут возникнуть во время выполнения.", "Их обязательно обрабатывать в try-catch.", "Их обязательно объявлять в throws.", "Компилятор не требует их обрабатывать или объявлять."]],
  ["Какие строки допустимы в методе read()? Рассматривайте строки независимо.", "class Counter {\n    int value;\n    static int count;\n    static int read() {\n        /* строка здесь */\n    }\n}", [1, 3], "A static method has no this. Both count and Counter.count access the shared field. Reading value requires an object.", ["return this.count;", "return count;", "return value;", "return Counter.count;"]],
  ["Какие модификаторы допустимы при переопределении метода act в подклассе Child?", "class Base { protected void act() {} }\nclass Child extends Base { /* переопределение act */ }", [1, 2], "An override can keep the same access or make it wider. A protected method can stay protected or become public. Both private and package access would hide it from some callers.", ["package-private", "public", "protected", "private"]],
  ["Что выведет фрагмент кода?", "class Ticket {\n    int number = 5;\n    { number += 3; }\n    Ticket() { number *= 2; }\n}\n\nSystem.out.print(new Ticket().number);", "16", "The field starts at 5. The initializer adds 3 before the constructor doubles 8 to 16."],
  ["Какие утверждения верны?", "interface Exportable { void export(); }\nclass Service implements Exportable {\n    public void export() {}\n}", [1, 3], "The interface requires public void export() with no arguments. Adding int mode changes the signature. Using protected would reduce the required public access.", ["Можно сузить доступ реализуемого метода до protected.", "Реализация обязана иметь тот же список параметров.", "Вместо реализации достаточно объявить public void export(int mode) {}.", "Подходит объявление public void export() {}."]],
  ["Какие утверждения верны?", "class Person {}\nclass Student extends Person {}\n\nPerson x = new Student();\nStudent y = (Student) x;", [1, 2, 3], "The object was created as a Student. Assigning it to a Person reference is allowed. Casting back succeeds and keeps the same object, so x == y is true.", ["Приведение вызывает конструктор и создаёт второй объект.", "Явное приведение к Student успешно.", "Неявное приведение к Person допустимо.", "x == y даёт true."]],
  ["Какие утверждения верны?", "", [0, 1], "Each new expression creates a separate object with its own instance fields. Java can reuse the loaded class. For object references, b = a copies the reference, so both variables point to the same object.", ["Оператор new создаёт новый объект.", "Поля экземпляра принадлежат конкретному объекту.", "Класс загружается в память при каждом вызове new.", "Присваивание b = a копирует объект."]]
],
  studentB: [
  ["Какое исключение возникает при целочисленном делении на ноль?", "", [0], "Integer division by zero throws ArithmeticException. For example, if int b = 0, evaluating 8 / b throws this exception.", ["ArithmeticException", "IOException", "NullPointerException", "SQLException"]],
  ["Что выведет код?", "class Lamp {\n    int power = 2;\n    { power *= 3; }\n    Lamp() { power += 5; }\n}\n\nSystem.out.print(new Lamp().power);", "11", "The field starts at 2. The initializer multiplies it by 3 to get 6. The constructor adds 5, so power ends at 11."],
  ["Выберите все верные утверждения о реализации read().", "interface Readable { void read(); }\nclass Service implements Readable {\n    public void read() {}\n}", [0, 1], "The interface requires a public read() with no parameters. A protected method would reduce access. A read(int) method takes an argument and leaves read() unimplemented.", ["Подходит public void read() {}.", "Реализация должна иметь тот же список параметров.", "Можно сузить доступ до protected.", "Достаточно объявить public void read(int mode) {}."]],
  ["Может ли enum явно наследовать другой класс?", "", [1], "Every Java enum already extends java.lang.Enum. It can implement interfaces, but it cannot choose another superclass.", ["Да, только абстрактный класс.", "Нет, его прямой суперкласс — java.lang.Enum.", "Да, любой класс.", "Да, но только Object."]],
  ["Что произойдёт при компиляции?", "class Base { public void act() {} }\nclass Child extends Base { public void act(int n) {} }", [0], "Child inherits act() and adds act(int). Java uses the argument list to tell these two overloads apart.", ["Код скомпилируется. Это перегрузка.", "Код скомпилируется. Это переопределение.", "Ошибка: метод не переопределяет метод родителя.", "Ошибка: нельзя добавить параметр."]],
  ["Что выведет код?", "int a = 10;\nInteger b = a;\nSystem.out.print(b);", [3], "Java automatically wraps the int value 10 in an Integer. This is called autoboxing. Printing b displays the value 10.", ["null", "Ошибка компиляции", "b", "10"]],
  ["Сколько различных объектов доступно по ссылкам a, b и c после выполнения кода?", "class Cell {}\n\nCell a = new Cell();\nCell b = new Cell();\nCell c = new Cell();\na = b;\nb = c;", "2", "Label the three objects 1, 2 and 3. After a = b, a points to 2. After b = c, both b and c point to 3. The variables now reach two distinct objects, 2 and 3."],
  ["Что выведет вызов new Child()?", "class Parent {\n    Parent() { System.out.print(\"K\"); }\n}\nclass Child extends Parent {\n    Child() { System.out.print(\"L\"); }\n}", "KL", "Java calls the parent constructor first through an implicit super(). It prints K, then Child prints L. Both use print(), so the letters appear together."],
  ["Выберите все верные утверждения.", "class Person {}\nclass Student extends Person {}\n\nPerson x = new Student();\nStudent y = (Student) x;", [0, 2, 3], "The object was created as a Student. Assigning it to a Person reference is allowed. Casting back succeeds and keeps the same object, so x == y is true.", ["x == y даёт true.", "Приведение вызывает конструктор и создаёт второй объект.", "Явное приведение к типу потомка здесь выполнится успешно.", "Неявное приведение к родительскому типу допустимо."]],
  ["Выберите все верные утверждения о переопределении act().", "class Base { public void act() {} }\nclass Child extends Base { /* переопределение act */ }", [1, 3], "Base.act() is public. An override must stay at least as accessible as the original method. Only public meets that requirement here.", ["Допустим protected.", "Доступ нельзя сузить.", "Допустим private.", "Допустим public."]],
  ["Что выведет код?", "int[] a = {1, 2};\nfor (int i = 0; i <= 2; i++) {\n    try {\n        System.out.print(a[i]);\n    } catch (ArrayIndexOutOfBoundsException e) {\n        System.out.print(\"X\");\n    }\n}", "12X", "The two valid indexes are 0 and 1, so the loop prints 1 and 2. It also tries index 2 because the condition includes 2. The catch block prints X for that invalid index."],
  ["Как открыть доступ к полю классам того же пакета и подклассам, включая подклассы в другом пакете?", "class Device { /* модификатор */ int code; }", [3], "protected gives access to classes in the same package and to subclasses. A subclass in another package has extra rules about which reference it can use to access the field.", ["private", "public", "final", "protected", "static"]],
  ["Что выведет код? Вызовы в конце восстановлены для тренировки.", "class Parent {\n    static void m1() { System.out.print(\"1\"); }\n    void m2() { System.out.print(\"2\"); }\n}\nclass Son extends Parent {\n    static void m1() { System.out.print(\"3\"); }\n    @Override void m2() { System.out.print(\"4\"); }\n}\n\nSon p = new Son();\np.m1();\np.m2();", "34", "The variable p is declared as Son, so the static call m1() prints 3. The object is also a Son, so m2() prints 4. Together they produce 34."],
  ["Какие примеры описывают наследование?", "", [0, 1], "Inheritance describes an “is a” relationship. A bus is a vehicle and a circle is a figure. A folder contains documents and a phone contains a camera. Those are “has a” relationships.", ["Автобус — разновидность транспорта с номером маршрута.", "Circle расширяет Figure и добавляет радиус.", "Папка содержит документы.", "Телефон содержит камеру."]],
  ["Выберите все верные утверждения.", "class Registry {\n    static int total;\n    int own;\n    Registry() { total++; }\n    void add() { own++; total++; }\n}", [0, 2, 3], "All Registry objects share total, so add() can change it. Java gives this static int a default value of 0 during class preparation. Each object has its own separate own field. A static method would need an object reference to change own.", ["Метод экземпляра может изменить статическое поле.", "Статический метод может изменить поле экземпляра без объекта.", "Статическое поле получает значение по умолчанию при подготовке класса.", "У каждого объекта своё поле экземпляра own."]]
],
  studentC: [
  ["Что выведет код?", "class Signal {\n    int value = 3;\n    { value += 3; }\n    Signal() { value += 2; }\n}\n\nSystem.out.print(new Signal().value);", "8", "The field starts at 3. The initializer adds 3 to get 6. The constructor then adds 2, giving 8."],
  ["Что выведет код?", "class Shape {\n    static void draw() { System.out.print(\"D\"); }\n    void fill() { System.out.print(\"F\"); }\n}\nclass Circle extends Shape {\n    static void draw() { System.out.print(\"E\"); }\n    void fill() { System.out.print(\"G\"); }\n}\n\nShape s = new Circle();\ns.draw();\ns.fill();", "DG", "The static draw() call uses the declared type Shape and prints D. The instance method fill() uses the actual Circle object and prints G. Both calls use print(), giving DG."],
  ["Что выведет код?", "try {\n    String s = null;\n    s.length();\n    System.out.print(\"S\");\n} catch (NullPointerException e) {\n    System.out.print(\"T\");\n}", "T", "The variable s is null. Calling s.length() throws NullPointerException before the program reaches the print for S. The catch block prints T."],
  ["Оба класса в одном пакете. Какие уровни доступа допустимы при переопределении act()?", "class Base { void act() {} }\nclass Child extends Base { /* переопределение act */ }", [0, 1, 3], "Both classes are in the same package, so Child inherits act(). It can keep package access or widen it to protected or public. Using private would reduce access.", ["public", "protected", "private", "Без модификатора"]],
  ["Может ли enum иметь собственные поля и методы?", "", [0], "An enum can have fields, constructors and methods. For example, each enum constant can store a number and have an instance method that returns it.", ["Да, оно может содержать поля, конструкторы и методы.", "Да, но только статические методы.", "Нет, это запрещено синтаксисом Java.", "Нет, enum содержит только список констант."]],
  ["Какое объявление добавит перегрузку print()?", "class Printer {\n    void print(String s) {}\n    /* новое объявление */\n}", [1], "Changing the parameter type from String to int creates an overload. Changing only the parameter name, access level or return type still leaves the same print(String) signature.", ["String print(String s) { return \"\"; }", "void print(int n) {}", "void print(String text) {}", "public void print(String s) {}"]],
  ["Какие модификаторы дают подклассам доступ к read() и запрещают переопределение?", "class Sensor {\n    /* модификаторы */ int read() { return 0; }\n}", [2], "protected lets subclasses call read(). final prevents them from overriding it. Combining the two modifiers satisfies both requirements.", ["protected", "private final", "protected final", "private static"]],
  ["Какой тип подходит для упорядоченной коллекции с изменяемым количеством элементов?", "", [1], "ArrayList can grow when you add elements and shrink when you remove them. An array has a fixed length once created.", ["int[]", "ArrayList", "StringBuilder", "String"]],
  ["Какие строки допустимы в read()? Рассматривайте варианты независимо.", "class Version {\n    int value;\n    static int version;\n    static int read() {\n        Version x = new Version();\n        /* строка здесь */\n    }\n}", [1, 3], "The static method can read version directly because it belongs to the class. The field value belongs to an object, so x.value works. There is no this in a static method.", ["return this.value;", "return version;", "return value;", "return x.value;"]],
  ["Какие утверждения верны?", "", [1, 2], "A class can extend one direct superclass and implement several interfaces. An interface can extend several interfaces. A class uses implements to adopt an interface.", ["Класс может иметь несколько прямых суперклассов.", "Интерфейс может наследовать несколько интерфейсов.", "Класс может наследовать один класс и реализовывать несколько интерфейсов.", "Класс реализует интерфейс с помощью extends."]],
  ["Что выведет код? Для тренировки размытый символ заменён на P.", "class Parent {\n    Parent(int value) { System.out.print(\"P\"); }\n}\nclass Child extends Parent {\n    Child() { super(5); System.out.print(\"L\"); }\n}\n\nnew Child();", "PL", "super(5) runs Parent first. The constructor receives 5 but prints the literal P used in this practice version. Child then prints L on the same line."],
  ["Какие утверждения о реализации export() верны?", "interface Exportable { void export(); }\nclass Service implements Exportable {\n    public void export() {}\n}", [0, 3], "The interface requires public void export() with no arguments. Adding int mode changes the signature. Using protected would reduce the required public access.", ["Подходит public void export() {}.", "Достаточно public void export(int mode) {}.", "Можно сузить доступ до protected.", "Нужно сохранить пустой список параметров."]],
  ["Что нужно сделать при обычном вызове метода, который объявляет throws IOException?", "void read() throws IOException", [0], "IOException is a checked exception. The caller must handle it with a suitable catch block or declare it, or a suitable superclass, in throws.", ["Обработать исключение или объявить его передачу через throws.", "Ничего.", "Удалить вызов.", "Вернуть null."]],
  ["Какие выражения дадут true?", "String x = new String(\"v\");\nString y = new String(\"v\");\nString z = x;", [0, 2, 3], "The two new String calls create distinct objects with the same text. equals() is true and their hash codes match. The assignment z = x copies the reference, so x == z is true while x == y is false.", ["x.equals(y)", "x == y", "x.hashCode() == y.hashCode()", "x == z"]]
]
};
const decPhotos = [
 [
  "В чём основное различие между Comparable и Comparator?",
  "",
  [
   1
  ],
  "Comparable defines the natural order with compareTo. A Comparator supplies a separate comparison rule.",
  [
   "Различий нет, это синонимы.",
   "Comparable задаёт естественный порядок внутри класса, а Comparator позволяет задать внешний порядок сравнения.",
   "Comparator является частью класса, а Comparable — внешним объектом.",
   "Comparable используется только для чисел, а Comparator для строк."
  ]
 ],
 [
  "Что произойдёт при компиляции?",
  "class Parent {\n    public void act(int n) {}\n}\nclass Son extends Parent {\n    public void act(String s) {}\n}",
  [
   3
  ],
  "Both act(int) and act(String) are available on Son. Different parameter types give overloading.",
  [
   "Код скомпилируется, метод будет переопределён.",
   "Ошибка компиляции: метод не переопределяет метод родителя.",
   "Ошибка компиляции: нельзя изменить тип параметра.",
   "Код скомпилируется, метод будет перегружен."
  ]
 ],
 [
  "Что нельзя сделать при вызове этого метода из обычного метода Java?",
  "void load() throws IOException",
  [
   1
  ],
  "IOException is checked. Catch it or declare it or a suitable superclass.",
  [
   "Обработать Exception в блоке catch.",
   "Вызвать load() без обработки, если вызывающий метод не объявляет throws.",
   "Передать IOException дальше через throws.",
   "Обработать IOException в блоке catch."
  ]
 ],
 [
  "Какой модификатор нужен, чтобы поле count было общим для всех объектов класса?",
  "class Counter {\n    /* пропуск */ int count;\n}",
  [
   2
  ],
  "A static field belongs to the class. Each instance would otherwise have its own count.",
  [
   "private",
   "final",
   "static",
   "protected",
   "public"
  ]
 ],
 [
  "Что выведет фрагмент кода?",
  "class A {\n    static void x() { System.out.print(\"X\"); }\n    void y() { System.out.print(\"Y\"); }\n}\nclass B extends A {\n    static void x() { System.out.print(\"Z\"); }\n    void y() { System.out.print(\"W\"); }\n}\n\nA a = new B();\na.x();\na.y();",
  "XW",
  "The reference type A selects static x(). The actual object B selects the overridden y()."
 ],
 [
  "Что выведет фрагмент кода? Класс до этого не использовался.",
  "class Group {\n    static int total = 1;\n    int own = 2;\n}\n\nGroup a = new Group();\nGroup b = new Group();\na.own += 3;\nSystem.out.print(a.own + b.own);",
  "7",
  "Only a.own changes. The two values are 5 and 2."
 ],
 [
  "Какие комбинации модификаторов допустимы для метода класса? Класс может быть абстрактным.",
  "",
  [
   0,
   1,
   3
  ],
  "An abstract method must be overridable and cannot be private. A public abstract method is valid in an abstract class.",
  [
   "protected final",
   "public static",
   "private abstract",
   "public abstract"
  ]
 ],
 [
  "Какие утверждения верны?",
  "abstract class Base {\n    void info() {}\n    abstract void work();\n}",
  [
   0,
   3
  ],
  "Abstract classes can have constructors and concrete methods. A concrete subclass needs an implementation of work().",
  [
   "Нельзя создать объект выражением new Base().",
   "Наличие реализованного info() запрещает объявить класс абстрактным.",
   "Абстрактный класс не может объявлять конструктор.",
   "Конкретный подкласс должен получить реализацию work() — свою или унаследованную."
  ]
 ],
 [
  "Какое утверждение об обёртках верно?",
  "",
  [
   2
  ],
  "Wrapper classes such as Integer allow primitive values to be used where an object is required.",
  [
   "Обёртки нельзя использовать в коллекциях.",
   "Обёртки — это примитивные типы.",
   "Обёртки позволяют использовать примитивные значения как объекты.",
   "Обёртки всегда быстрее примитивных типов."
  ]
 ],
 [
  "Какие строки допустимы в методе next()? Рассматривайте каждую независимо.",
  "class Registry {\n    static int counter;\n    int id;\n    static void next() {\n        /* строка здесь */\n    }\n}",
  [
   0,
   1
  ],
  "A static method has no this. A new Registry supplies the instance needed to access id.",
  [
   "new Registry().id++;",
   "counter++;",
   "id++;",
   "this.counter++;"
  ]
 ],
 [
  "Какие утверждения о наследовании верны?",
  "",
  [
   1,
   2
  ],
  "An interface can extend several interfaces. A class extends at most one class and can implement multiple interfaces.",
  [
   "Класс реализует интерфейс с помощью extends.",
   "Интерфейс может наследовать несколько интерфейсов.",
   "Класс может наследовать один класс и реализовывать несколько интерфейсов.",
   "Класс может наследовать несколько классов одновременно."
  ]
 ],
 [
  "Что выведет фрагмент кода?",
  "try {\n    int[] a = new int[2];\n    System.out.print(a[5]);\n    System.out.print(\"K\");\n} catch (IndexOutOfBoundsException e) {\n    System.out.print(\"L\");\n} finally {\n    System.out.print(\"M\");\n}",
  "LM",
  "Reading a[5] throws before print runs. The catch prints L, then finally prints M."
 ]
];
function reported15(index, randomSeed) {
  const prior = Object.values(studentSets).flat();
  const recent = decPhotos.slice();
  recent.splice(9,0,prior.pop()); // studentC's last item is the same String question.
  const rng = mk(index < 0 ? randomSeed : 21700 + index);
  const cycle = (list, start, n) => Array.from({length:n}, (_,j)=>list[(start+j)%list.length]);
  const rows = index < 0 ? rng.shuffle(rng.sample(recent,5).concat(rng.sample(prior,10)))
    : index === 0 ? recent.concat([studentSets.studentB[3],studentSets.studentC[0]])
    : rng.shuffle(cycle(mk(724).shuffle(recent), (index-1)*5,5)
        .concat(cycle(mk(725).shuffle(prior),(index-1)*10,10)));
  return asQuestions(rows).map(q=>({...q,secs:120}));
}
function studentQuestions(id) { return asQuestions(studentSets[id]); }
function asQuestions(rows) {
  return rows.map(([prompt, code, key, explain, opts]) => {
    const q = {prompt, code, explain, pts: 1, secs: 90};
    if (!opts) return {...q, type: 'text', answer: key};
    if (key.length === 1) return {...q, type: 'single', opts, correctIdx: key[0]};
    return {...q, type: 'multi', opts, correct: opts.map((_, i) => key.includes(i))};
  });
}
function exam15(seed, random) {
  if (typeof seed === 'string' && seed.startsWith('reported-')) {
    const id = seed.slice(9);
    return id.startsWith('r') ? reported15(-1,Number(id.slice(1))) : reported15(Number(id));
  }
  let questions;
  if (random) {
    const r = mk(seed);
    const students = Object.keys(studentSets).flatMap(id => r.sample(studentQuestions(id), 4));
    questions = r.shuffle(students.concat(r.sample(build(seed), 3)));
  } else {
    questions = build(seed).slice(0, 15);
    // Supplement incomplete sets with other student questions.
    const extra = seed === 'studentA' ? [0, 3, 5, 6, 10] : seed === 'studentC' ? [14] : [];
    if (extra.length) {
      const bank = studentQuestions('studentB');
      questions.push(...extra.map(i => bank[i]));
    }
  }
  return questions.map(q => ({...q, pts: 1, secs: 120}));
}
// Legacy random attempts retain their original order and length.
function mixed(seed) {
  const r = mk(seed);
  const selected = Object.keys(studentSets).flatMap(id => r.sample(studentQuestions(id), 4));
  return r.shuffle(selected.concat(r.sample(build(seed), 8))).map(q => ({...q, pts: 1}));
}
// Restore attempts saved before the sets became independent.
function priorityQuestions(seed) {
  const ids = Object.keys(studentSets);
  const fixed = ids.includes(seed);
  const order = fixed ? [seed, ...ids.filter(id => id !== seed)] : mk(seed).shuffle(ids);
  const first = order.flatMap(id => studentQuestions(id).map((q,i) => ({
    ...q, note: 'По материалам студентов · ' + id.slice(-1) + ' · ' + (i+1)
  })));
  return fixed ? first : first.concat(build(seed).map(q => ({...q, pts: 1})));
}
function build(seed) {
  if (Object.hasOwn(studentSets, seed)) return studentQuestions(seed);
  const R = mk(seed);
  const keys = R.sample(['I', 'D', 'SO', 'I', 'D', 'SO', 'S', 'O', 'L'], 9);
  const sol = []; for (const k of keys) { if (!sol.includes(k)) sol.push(k); if (sol.length === 3) break; }
  const theory = sol.map(k => solidQ(R, k)).concat([genOverride(R), genInner(R), genAbstract(R), genExc(R), genEnum(R), genRecord(R), genIface(R)])
    .map(q => Object.assign({ type: q.type || 'multi', pts: 0.04 }, q));
  const code = (typeof KR2CODE !== 'undefined' ? KR2CODE : require('./kr2code.js')).build(R).map(q => Object.assign({ pts: 0.06 }, q));
  return R.shuffle(theory.concat(code));
}
function normCode(s) { return String(s || '').replace(/\s+/g, '').replace(/;+$/, '').toLowerCase(); }
function grade(q, a) {
  if (q.type === 'single') return a === q.correctIdx ? 1 : 0;
  if (q.type === 'text' && !q.accept) return a != null && String(a).trim().replace(/\s+/g, ' ').replace(/^"(.*)"$/, '$1') === q.answer ? 1 : 0;
  if (q.type === 'text') return a != null && q.accept.some(x => normCode(x) === normCode(a)) ? 1 : 0;
  const sel = Array.isArray(a) ? a : [], nT = q.correct.filter(Boolean).length;
  const good = sel.filter(i => q.correct[i]).length, bad = sel.length - good;
  return Math.max(0, (good - bad) / nT);
}
return { exam15, mixed, priorityQuestions, studentIds: Object.keys(studentSets), studentCount: id => studentSets[id].length, build, grade, mk, SOLID_T, IFACE, ABSTR, OVR, genOverride, genInner, genAbstract, genIface, normCode };
})();
if (typeof module !== 'undefined') module.exports = KR2;
