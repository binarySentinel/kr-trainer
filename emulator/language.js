'use strict';

const languages = {en:'English', es:'Español', pt:'Português', ru:'Русский', ar:'العربية', fr:'Français', de:'Deutsch', tr:'Türkçe'};
const dictionary = {
language:'Language|Idioma|Idioma|Язык|اللغة|Langue|Sprache|Dil',
home:'Kr-Trainer|Kr-Trainer|Kr-Trainer|Kr-Trainer|Kr-Trainer|Kr-Trainer|Kr-Trainer|Kr-Trainer',
help:'Emulator guide|Guía del emulador|Guia do emulador|Инструкция к эмулятору|دليل المحاكي|Guide de l’émulateur|Anleitung zum Emulator|Emülatör kılavuzu',
open:'Open emulator|Abrir emulador|Abrir emulador|Открыть эмулятор|افتح المحاكي|Ouvrir l’émulateur|Emulator öffnen|Emülatörü aç',
review:'Explain execution|Explicar ejecución|Explicar execução|Разобрать выполнение|شرح التنفيذ|Expliquer l’exécution|Ausführung erklären|Yürütmeyi açıkla',
reset:'Reset|Reiniciar|Reiniciar|Сброс|إعادة الضبط|Réinitialiser|Zurücksetzen|Sıfırla',
backInstr:'Previous instruction|Instrucción anterior|Instrução anterior|Предыдущая команда|التعليمة السابقة|Instruction précédente|Vorheriger Befehl|Önceki komut',
backTact:'Previous tact|Pulso anterior|Pulso anterior|Предыдущий такт|النبضة السابقة|Micro-pas précédent|Vorheriger Takt|Önceki saat darbesi',
tact:'Tact|Pulso|Pulso|Такт|نبضة|Micro-pas|Takt|Saat darbesi',
cycle:'Cycle|Ciclo|Ciclo|Цикл|دورة|Cycle|Zyklus|Çevrim',
instr:'Instruction|Instrucción|Instrução|Команда|تعليمة|Instruction|Befehl|Komut',
run:'Run|Ejecutar|Executar|Выполнить|تشغيل|Exécuter|Ausführen|Çalıştır',
pause:'Pause|Pausar|Pausar|Пауза|إيقاف مؤقت|Pause|Pause|Duraklat',
work:'Continuous|Continuo|Contínuo|РАБОТА|مستمر|Continu|Dauerbetrieb|Sürekli çalıştırma',
stop:'Single instruction|Paso por instrucción|Passo por instrução|ОСТАНОВ|تعليمة واحدة|Pas à pas|Einzelschritt|Tek komut',
asm:'Assembler|Ensamblador|Montador|Ассемблер|المجمّع|Assembleur|Assembler|Assembly',
hex:'Hex|Hex|Hex|HEX|سداسي عشري|Hex|Hex|Hex',
examples:'Examples|Ejemplos|Exemplos|Примеры|أمثلة|Exemples|Beispiele|Örnekler',
assemble:'Assemble and load|Ensamblar y cargar|Montar e carregar|Собрать и загрузить|تجميع وتحميل|Assembler et charger|Assemblieren und laden|Derle ve yükle',
load:'Load Hex|Cargar Hex|Carregar Hex|Загрузить HEX|تحميل القيم السداسية|Charger l’hexadécimal|Hex laden|Hex yükle',
clearMem:'Clear memory|Borrar memoria|Limpar memória|Очистить память|مسح الذاكرة|Effacer la mémoire|Speicher leeren|Belleği temizle',
start:'Start address|Dirección inicial|Endereço inicial|Адрес запуска|عنوان البداية|Adresse de départ|Startadresse|Başlangıç adresi',
memory:'Memory|Memoria|Memória|Память|الذاكرة|Mémoire|Speicher|Bellek',
trace:'Trace (Table 2.2)|Traza (tabla 2.2)|Rastreio (tabela 2.2)|Трассировка (таблица 2.2)|التتبّع (الجدول 2.2)|Trace (tableau 2.2)|Ablaufprotokoll (Tabelle 2.2)|Yürütme izi (Tablo 2.2)',
micro:'Micro-trace|Microtraza|Rastreio de microciclos|Микротрассировка|التتبّع الميكروي|Microtrace|Mikroprotokoll|Mikroişlem izi',
io:'I/O devices|Dispositivos de E/S|Dispositivos de E/S|Устройства ввода-вывода|أجهزة الإدخال والإخراج|Périphériques E/S|E/A-Geräte|Giriş/çıkış aygıtları',
mc:'Microcode|Microcódigo|Microcódigo|Микрокод|الرمز الميكروي|Microcode|Mikrocode|Mikrokod',
tools:'Tools|Herramientas|Ferramentas|Инструменты|أدوات|Outils|Werkzeuge|Araçlar',
ref:'Reference|Referencia|Referência|Справочник|مرجع|Référence|Referenz|Başvuru',
close:'Close|Cerrar|Fechar|Закрыть|إغلاق|Fermer|Schließen|Kapat',
IF:'Instruction fetch|Lectura de instrucción|Busca da instrução|Выборка команды|جلب التعليمة|Lecture de l’instruction|Befehl holen|Komut getirme',
AF:'Address fetch|Cálculo de dirección|Cálculo do endereço|Выборка адреса|جلب العنوان|Calcul de l’adresse|Adresse ermitteln|Adres getirme',
OF:'Operand fetch|Lectura del operando|Busca do operando|Выборка операнда|جلب المعامل|Lecture de l’opérande|Operand holen|İşlenen getirme',
EX:'Execution|Ejecución|Execução|Выполнение|التنفيذ|Exécution|Ausführung|Yürütme',
INT:'Interrupt check or service|Comprobación o gestión de interrupción|Verificação ou serviço de interrupção|Проверка или обработка прерывания|فحص المقاطعة أو معالجتها|Vérification ou traitement d’interruption|Interrupt prüfen oder behandeln|Kesme denetimi veya işleme',
STOP:'Operator control|Control del operador|Controle do operador|Управление оператором|تحكم المشغّل|Contrôle opérateur|Bediensteuerung|Operatör denetimi',
CUSTOM:'Custom microcode|Microcódigo personalizado|Microcódigo personalizado|Пользовательский микрокод|رمز ميكروي مخصص|Microcode personnalisé|Benutzerdefinierter Mikrocode|Özel mikrokod',
skipped:'This cycle was skipped.|Se omitió este ciclo.|Este ciclo foi ignorado.|Этот цикл пропущен.|تم تخطي هذه الدورة.|Ce cycle a été sauté.|Dieser Zyklus wurde übersprungen.|Bu çevrim atlandı.',
truncated:'Only instructions with retained microsteps are shown.|Solo se muestran instrucciones con micropasos conservados.|Apenas instruções com micropassos preservados são exibidas.|Показаны только команды, микротакты которых сохранились.|تُعرض فقط التعليمات التي بقيت نبضاتها مسجلة.|Seules les instructions dont les micro-pas sont conservés sont affichées.|Nur Befehle mit gespeicherten Mikroschritten werden angezeigt.|Yalnızca mikro adımları kayıtta bulunan komutlar gösterilir.',
empty:'Run or step through an instruction to see its execution.|Ejecuta una instrucción para ver su desarrollo.|Execute uma instrução para ver as etapas.|Выполните команду, чтобы увидеть её разбор.|نفّذ تعليمة لرؤية خطواتها.|Exécutez une instruction pour afficher ses étapes.|Führen Sie einen Befehl aus, um seine Schritte zu sehen.|Yürütme adımlarını görmek için programı çalıştırın veya bir komut yürütün.',
details:'Microsteps|Micropasos|Micropassos|Микротакты|النبضات الميكروية|Micro-pas|Mikroschritte|Mikro adımlar',
noChange:'No displayed register changed.|No cambió ningún registro mostrado.|Nenhum registrador exibido mudou.|Значения показанных регистров не изменились.|لم يتغير أي سجل معروض.|Aucun registre affiché n’a changé.|Keines der angezeigten Register änderte sich.|Gösterilen yazmaçların hiçbiri değişmedi.',
partial:'Instruction in progress|Instrucción en curso|Instrução em andamento|Команда ещё выполняется|التعليمة قيد التنفيذ|Instruction en cours|Befehl läuft|Komut yürütülüyor',
read:'Read|Lectura|Leitura|Чтение|قراءة|Lecture|Lesen|Oku',
write:'Write|Escritura|Escrita|Запись|كتابة|Écriture|Schreiben|Yaz',
setip:'Set address|Fijar dirección|Definir endereço|Ввод адреса|ضبط العنوان|Fixer l’adresse|Adresse setzen|Adresi ayarla',
startRun:'Start|Iniciar|Iniciar|Пуск|بدء|Démarrer|Starten|Başlat',
continue:'Continue|Continuar|Continuar|Продолжение|متابعة|Continuer|Fortsetzen|Devam et',
power:'Power cycle|Apagar y encender|Desligar e ligar|Перезапуск питания|إعادة تشغيل الطاقة|Redémarrer|Aus- und einschalten|Kapat ve aç',
copy:'Copy TSV|Copiar TSV|Copiar TSV|Копировать TSV|نسخ TSV|Copier le TSV|TSV kopieren|TSV kopyala',
clear:'Clear|Borrar|Limpar|Очистить|مسح|Effacer|Leeren|Temizle',
set:'Set|Aplicar|Aplicar|Установить|ضبط|Appliquer|Setzen|Ayarla'
};
const languageCodes = Object.keys(languages);
let locale = 'en';
try { locale = localStorage.getItem('bevm.locale') || navigator.language.split('-')[0]; } catch {}
if (!languageCodes.includes(locale)) locale = 'en';

function tr(key) {
  return dictionary[key]?.split('|')[languageCodes.indexOf(locale)] || key;
}
function applyLanguage() {
  document.documentElement.lang = locale;
  document.documentElement.dir = 'ltr';
  document.querySelectorAll('[data-text]').forEach(node => { node.textContent = tr(node.dataset.text); node.dir = 'auto'; });
  document.querySelectorAll('[data-label]').forEach(node => node.setAttribute('aria-label', tr(node.dataset.label)));
  document.title = document.body.dataset.guide === undefined ? 'БЭВМ-NG · Kr-Trainer' : tr('help') + ' · БЭВМ-NG';
}
function setupLanguage(onChange) {
  const selector = document.getElementById('language');
  for (const [code, label] of Object.entries(languages)) selector.add(new Option(label, code));
  selector.value = locale;
  applyLanguage();
  selector.addEventListener('change', () => {
    locale = selector.value;
    try { localStorage.setItem('bevm.locale', locale); } catch {}
    applyLanguage();
    if (onChange) onChange();
  });
}

dictionary.hexHint = 'Enter one address and word per line, for example 021: 4015.|Escribe una dirección y una palabra por línea, por ejemplo 021: 4015.|Digite um endereço e uma palavra por linha, por exemplo 021: 4015.|Вводите по одному адресу и слову на строку, например 021: 4015.|أدخل عنوانًا وكلمة في كل سطر، مثل 021: 4015.|Saisissez une adresse et un mot par ligne, par exemple 021: 4015.|Geben Sie pro Zeile eine Adresse und ein Wort ein, z. B. 021: 4015.|Her satıra bir adres ve bir sözcük girin. Örnek: 021: 4015.';
Object.assign(dictionary, {
  IFMeaning:'IP points to the instruction word. The processor reads it into DR, copies it to CR, and advances IP.|IP apunta a la palabra de instrucción. El procesador la lee en DR, la copia a CR y avanza IP.|IP aponta para a palavra da instrução. O processador lê a palavra em DR, copia para CR e avança IP.|IP указывает на слово команды. Процессор читает его в DR, передаёт в CR и увеличивает IP.|يشير IP إلى كلمة التعليمة. يقرأها المعالج إلى DR، وينسخها إلى CR، ويقدّم IP.|IP indique le mot d’instruction. Le processeur le lit dans DR, le copie dans CR et avance IP.|IP zeigt auf das Befehlswort. Der Prozessor liest es in DR, kopiert es nach CR und erhöht IP.|IP, komut sözcüğünün adresini gösterir. İşlemci sözcüğü bellekten DR yazmacına okur, CR yazmacına aktarır ve IP değerini ilerletir.',
  AFMeaning:'The addressing mode determines where to find the operand or target. A pointer can require another memory read.|El modo de direccionamiento determina dónde buscar el operando o el destino. Un puntero puede requerir otra lectura.|O modo de endereçamento determina onde buscar o operando ou destino. Um ponteiro pode exigir outra leitura.|Режим адресации определяет адрес операнда или перехода. Для указателя может потребоваться дополнительное чтение памяти.|يحدد نمط العنونة مكان المعامل أو الهدف. قد يتطلب المؤشر قراءة إضافية من الذاكرة.|Le mode d’adressage détermine où trouver l’opérande ou la cible. Un pointeur peut nécessiter une lecture supplémentaire.|Die Adressierungsart bestimmt die Lage des Operanden oder Sprungziels. Ein Zeiger kann einen weiteren Speicherzugriff erfordern.|Adresleme modu, işlenenin veya hedefin adresinin nasıl belirleneceğini gösterir. Bir işaretçinin kullanılması ek bir bellek okuması gerektirebilir.',
  OFMeaning:'The processor prepares the operand. The recorded transfers show where its value came from.|El procesador prepara el operando. Las transferencias registradas muestran de dónde salió su valor.|O processador prepara o operando. As transferências registradas mostram a origem do valor.|Процессор подготавливает операнд. По записям ниже видно, откуда взялось его значение.|يجهّز المعالج المعامل. توضح عمليات النقل المسجلة مصدر قيمته.|Le processeur prépare l’opérande. Les transferts enregistrés indiquent l’origine de sa valeur.|Der Prozessor bereitet den Operanden vor. Die protokollierten Übertragungen zeigen seine Herkunft.|İşlemci işleneni hazırlar. Kaydedilen aktarımlar değerin nereden geldiğini gösterir.',
  EXMeaning:'The CPU performs the instruction. Check the changes below to see its effect on memory and registers.|La CPU ejecuta la instrucción. Los cambios de abajo muestran su efecto en la memoria y los registros.|A CPU executa a instrução. As alterações abaixo mostram o efeito na memória e nos registradores.|Процессор выполняет команду. Ниже показано, как изменились память и регистры.|ينفّذ المعالج التعليمة. توضح التغييرات أدناه أثرها على الذاكرة والسجلات.|Le processeur exécute l’instruction. Les changements ci-dessous montrent son effet sur la mémoire et les registres.|Die CPU führt den Befehl aus. Die Änderungen unten zeigen seine Wirkung auf Speicher und Register.|İşlemci komutu yürütür. Bellek ve yazmaçlardaki değişiklikleri aşağıda görebilirsiniz.'
});
dictionary.manualPage = 'ITMO manual, p.|Manual de ITMO, p.|Manual da ITMO, p.|Методические указания ИТМО, с.|دليل إتمو، ص.|Manuel de l’ITMO, p.|ITMO-Handbuch, S.|ITMO kılavuzu, s.';
dictionary.manualBackground = 'Microcode background, p.|Fundamentos de microcódigo, p.|Fundamentos de microcódigo, p.|Общие сведения о микрокоде, с.|أساسيات الرمز الميكروي، ص.|Principes du microcode, p.|Grundlagen des Mikrocodes, S.|Mikrokod hakkında, s.';
