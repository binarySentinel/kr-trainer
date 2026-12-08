'use strict';

const languages = {en:'English', es:'Español', pt:'Português', ru:'Русский', ar:'العربية', fr:'Français', de:'Deutsch', tr:'Türkçe', 'bn-BD':'বাংলা (বাংলাদেশ)', 'zh-Hans':'简体中文', vi:'Tiếng Việt'};
const dictionary = {
language:'Language|Idioma|Idioma|Язык|اللغة|Langue|Sprache|Dil|ভাষা|语言|Ngôn ngữ',
home:'Kr-Trainer|Kr-Trainer|Kr-Trainer|Kr-Trainer|Kr-Trainer|Kr-Trainer|Kr-Trainer|Kr-Trainer|Kr-Trainer|Kr-Trainer|Kr-Trainer',
help:'Emulator guide|Guía del emulador|Guia do emulador|Инструкция к эмулятору|دليل المحاكي|Guide de l’émulateur|Anleitung zum Emulator|Emülatör kılavuzu|এমুলেটর নির্দেশিকা|模拟器指南|Hướng dẫn trình mô phỏng',
open:'Open emulator|Abrir emulador|Abrir emulador|Открыть эмулятор|افتح المحاكي|Ouvrir l’émulateur|Emulator öffnen|Emülatörü aç|এমুলেটর খুলুন|打开模拟器|Mở trình mô phỏng',
review:'Explain execution|Explicar ejecución|Explicar execução|Разобрать выполнение|شرح التنفيذ|Expliquer l’exécution|Ausführung erklären|Yürütmeyi açıkla|নির্বাহের ব্যাখ্যা|解读执行过程|Giải thích quá trình thực thi',
reset:'Reset|Reiniciar|Reiniciar|Сброс|إعادة الضبط|Réinitialiser|Zurücksetzen|Sıfırla|রিসেট|重置|Đặt lại',
backInstr:'Previous instruction|Instrucción anterior|Instrução anterior|Предыдущая команда|التعليمة السابقة|Instruction précédente|Vorheriger Befehl|Önceki komut|আগের নির্দেশ|上一条指令|Lệnh trước',
backTact:'Previous tact|Pulso anterior|Pulso anterior|Предыдущий такт|النبضة السابقة|Micro-pas précédent|Vorheriger Takt|Önceki saat darbesi|আগের ট্যাক্ট|上一拍|Nhịp trước',
tact:'Tact|Pulso|Pulso|Такт|نبضة|Micro-pas|Takt|Saat darbesi|ট্যাক্ট|单拍|Nhịp',
cycle:'Cycle|Ciclo|Ciclo|Цикл|دورة|Cycle|Zyklus|Çevrim|চক্র|单周期|Chu kỳ',
instr:'Instruction|Instrucción|Instrução|Команда|تعليمة|Instruction|Befehl|Komut|নির্দেশ|单指令|Lệnh',
run:'Run|Ejecutar|Executar|Выполнить|تشغيل|Exécuter|Ausführen|Çalıştır|চালান|运行|Chạy',
pause:'Pause|Pausar|Pausar|Пауза|إيقاف مؤقت|Pause|Pause|Duraklat|বিরতি|暂停|Tạm dừng',
work:'Continuous|Continuo|Contínuo|РАБОТА|مستمر|Continu|Dauerbetrieb|Sürekli çalıştırma|একটানা চালান|连续运行|Chạy liên tục',
stop:'Single instruction|Paso por instrucción|Passo por instrução|ОСТАНОВ|تعليمة واحدة|Pas à pas|Einzelschritt|Tek komut|একটি নির্দেশ|单指令模式|Chế độ từng lệnh',
asm:'Assembler|Ensamblador|Montador|Ассемблер|المجمّع|Assembleur|Assembler|Assembly|অ্যাসেম্বলার|汇编|Trình hợp dịch',
hex:'Hex|Hex|Hex|HEX|سداسي عشري|Hex|Hex|Hex|হেক্স|十六进制|Hex',
examples:'Examples|Ejemplos|Exemplos|Примеры|أمثلة|Exemples|Beispiele|Örnekler|উদাহরণ|示例|Ví dụ',
assemble:'Assemble and load|Ensamblar y cargar|Montar e carregar|Собрать и загрузить|تجميع وتحميل|Assembler et charger|Assemblieren und laden|Derle ve yükle|অ্যাসেম্বল ও লোড|汇编并加载|Hợp dịch và nạp',
load:'Load Hex|Cargar Hex|Carregar Hex|Загрузить HEX|تحميل القيم السداسية|Charger l’hexadécimal|Hex laden|Hex yükle|হেক্স লোড করুন|加载十六进制|Nạp Hex',
clearMem:'Clear memory|Borrar memoria|Limpar memória|Очистить память|مسح الذاكرة|Effacer la mémoire|Speicher leeren|Belleği temizle|মেমরি খালি করুন|清空内存|Xóa bộ nhớ',
start:'Start address|Dirección inicial|Endereço inicial|Адрес запуска|عنوان البداية|Adresse de départ|Startadresse|Başlangıç adresi|শুরুর ঠিকানা|起始地址|Địa chỉ bắt đầu',
memory:'Memory|Memoria|Memória|Память|الذاكرة|Mémoire|Speicher|Bellek|মেমরি|内存|Bộ nhớ',
trace:'Trace (Table 2.2)|Traza (tabla 2.2)|Rastreio (tabela 2.2)|Трассировка (таблица 2.2)|التتبّع (الجدول 2.2)|Trace (tableau 2.2)|Ablaufprotokoll (Tabelle 2.2)|Yürütme izi (Tablo 2.2)|নির্বাহের ট্রেস (সারণি 2.2)|执行跟踪（表 2.2）|Vết thực thi (Bảng 2.2)',
micro:'Micro-trace|Microtraza|Rastreio de microciclos|Микротрассировка|التتبّع الميكروي|Microtrace|Mikroprotokoll|Mikroişlem izi|মাইক্রোট্রেস|微指令跟踪|Vết vi lệnh',
io:'I/O devices|Dispositivos de E/S|Dispositivos de E/S|Устройства ввода-вывода|أجهزة الإدخال والإخراج|Périphériques E/S|E/A-Geräte|Giriş/çıkış aygıtları|ইনপুট/আউটপুট ডিভাইস|输入/输出设备|Thiết bị vào/ra',
mc:'Microcode|Microcódigo|Microcódigo|Микрокод|الرمز الميكروي|Microcode|Mikrocode|Mikrokod|মাইক্রোকোড|微代码|Vi mã',
tools:'Tools|Herramientas|Ferramentas|Инструменты|أدوات|Outils|Werkzeuge|Araçlar|টুলস|工具|Công cụ',
ref:'Reference|Referencia|Referência|Справочник|مرجع|Référence|Referenz|Başvuru|তথ্যসূত্র|参考资料|Tài liệu tham khảo',
close:'Close|Cerrar|Fechar|Закрыть|إغلاق|Fermer|Schließen|Kapat|বন্ধ করুন|关闭|Đóng',
IF:'Instruction fetch|Lectura de instrucción|Busca da instrução|Выборка команды|جلب التعليمة|Lecture de l’instruction|Befehl holen|Komut getirme|নির্দেশ আনা|取指令|Lấy lệnh',
AF:'Address fetch|Cálculo de dirección|Cálculo do endereço|Выборка адреса|جلب العنوان|Calcul de l’adresse|Adresse ermitteln|Adres getirme|ঠিকানা আনা|取地址|Lấy địa chỉ',
OF:'Operand fetch|Lectura del operando|Busca do operando|Выборка операнда|جلب المعامل|Lecture de l’opérande|Operand holen|İşlenen getirme|অপারেন্ড আনা|取操作数|Lấy toán hạng',
EX:'Execution|Ejecución|Execução|Выполнение|التنفيذ|Exécution|Ausführung|Yürütme|নির্বাহ|执行|Thực thi',
INT:'Interrupt check or service|Comprobación o gestión de interrupción|Verificação ou serviço de interrupção|Проверка или обработка прерывания|فحص المقاطعة أو معالجتها|Vérification ou traitement d’interruption|Interrupt prüfen oder behandeln|Kesme denetimi veya işleme|ইন্টারাপ্ট পরীক্ষা বা পরিচালনা|检查或处理 中断|Kiểm tra hoặc xử lý ngắt',
STOP:'Operator control|Control del operador|Controle do operador|Управление оператором|تحكم المشغّل|Contrôle opérateur|Bediensteuerung|Operatör denetimi|অপারেটর নিয়ন্ত্রণ|操作员控制|Điều khiển vận hành',
CUSTOM:'Custom microcode|Microcódigo personalizado|Microcódigo personalizado|Пользовательский микрокод|رمز ميكروي مخصص|Microcode personnalisé|Benutzerdefinierter Mikrocode|Özel mikrokod|কাস্টম মাইক্রোকোড|自定义微代码|Vi mã tùy chỉnh',
skipped:'This cycle was skipped.|Se omitió este ciclo.|Este ciclo foi ignorado.|Этот цикл пропущен.|تم تخطي هذه الدورة.|Ce cycle a été sauté.|Dieser Zyklus wurde übersprungen.|Bu çevrim atlandı.|এই চক্রটি বাদ গেছে।|此周期已跳过。|Chu kỳ này đã được bỏ qua.',
truncated:'Only instructions with retained microsteps are shown.|Solo se muestran instrucciones con micropasos conservados.|Apenas instruções com micropassos preservados são exibidas.|Показаны только команды, микротакты которых сохранились.|تُعرض فقط التعليمات التي بقيت نبضاتها مسجلة.|Seules les instructions dont les micro-pas sont conservés sont affichées.|Nur Befehle mit gespeicherten Mikroschritten werden angezeigt.|Yalnızca mikro adımları kayıtta bulunan komutlar gösterilir.|শুধু সংরক্ষিত মাইক্রোধাপসহ নির্দেশগুলো দেখানো হচ্ছে।|仅显示仍保留微步骤记录的指令。|Chỉ hiển thị các lệnh còn lưu vi bước.',
empty:'Run or step through an instruction to see its execution.|Ejecuta una instrucción para ver su desarrollo.|Execute uma instrução para ver as etapas.|Выполните команду, чтобы увидеть её разбор.|نفّذ تعليمة لرؤية خطواتها.|Exécutez une instruction pour afficher ses étapes.|Führen Sie einen Befehl aus, um seine Schritte zu sehen.|Yürütme adımlarını görmek için programı çalıştırın veya bir komut yürütün.|নির্বাহের ধাপ দেখতে একটি নির্দেশ চালান।|运行程序或单步执行一条指令以查看过程。|Chạy hoặc thực thi từng bước một lệnh để xem quá trình.',
details:'Microsteps|Micropasos|Micropassos|Микротакты|النبضات الميكروية|Micro-pas|Mikroschritte|Mikro adımlar|মাইক্রোধাপ|微步骤|Vi bước',
noChange:'No displayed register changed.|No cambió ningún registro mostrado.|Nenhum registrador exibido mudou.|Значения показанных регистров не изменились.|لم يتغير أي سجل معروض.|Aucun registre affiché n’a changé.|Keines der angezeigten Register änderte sich.|Gösterilen yazmaçların hiçbiri değişmedi.|দেখানো রেজিস্টারগুলোর মান বদলায়নি।|所显示的寄存器均未变化。|Các thanh ghi hiển thị không thay đổi.',
partial:'Instruction in progress|Instrucción en curso|Instrução em andamento|Команда ещё выполняется|التعليمة قيد التنفيذ|Instruction en cours|Befehl läuft|Komut yürütülüyor|নির্দেশ চলছে|指令正在执行|Lệnh đang thực thi',
read:'Read|Lectura|Leitura|Чтение|قراءة|Lecture|Lesen|Oku|পড়া|读|Đọc',
write:'Write|Escritura|Escrita|Запись|كتابة|Écriture|Schreiben|Yaz|লেখা|写|Ghi',
setip:'Set address|Fijar dirección|Definir endereço|Ввод адреса|ضبط العنوان|Fixer l’adresse|Adresse setzen|Adresi ayarla|ঠিকানা সেট করুন|设置地址|Đặt địa chỉ',
startRun:'Start|Iniciar|Iniciar|Пуск|بدء|Démarrer|Starten|Başlat|শুরু করুন|启动|Khởi động',
continue:'Continue|Continuar|Continuar|Продолжение|متابعة|Continuer|Fortsetzen|Devam et|চালিয়ে যান|继续|Tiếp tục',
power:'Power cycle|Apagar y encender|Desligar e ligar|Перезапуск питания|إعادة تشغيل الطاقة|Redémarrer|Aus- und einschalten|Kapat ve aç|বন্ধ করে আবার চালু করুন|重新上电|Tắt rồi bật lại',
copy:'Copy TSV|Copiar TSV|Copiar TSV|Копировать TSV|نسخ TSV|Copier le TSV|TSV kopieren|TSV kopyala|TSV কপি করুন|复制 TSV|Sao chép TSV',
clear:'Clear|Borrar|Limpar|Очистить|مسح|Effacer|Leeren|Temizle|খালি করুন|清除|Xóa',
set:'Set|Aplicar|Aplicar|Установить|ضبط|Appliquer|Setzen|Ayarla|সেট করুন|设置|Đặt'
};
const languageCodes = Object.keys(languages);
let locale = 'en';
try {
  const preferred = navigator.language.toLowerCase().split('-')[0];
  const browserLocale = {bn:'bn-BD', zh:'zh-Hans'}[preferred] || preferred;
  locale = localStorage.getItem('bevm.locale') || browserLocale;
} catch {}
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

dictionary.hexHint = 'Enter one address and word per line, for example 021: 4015.|Escribe una dirección y una palabra por línea, por ejemplo 021: 4015.|Digite um endereço e uma palavra por linha, por exemplo 021: 4015.|Вводите по одному адресу и слову на строку, например 021: 4015.|أدخل عنوانًا وكلمة في كل سطر، مثل 021: 4015.|Saisissez une adresse et un mot par ligne, par exemple 021: 4015.|Geben Sie pro Zeile eine Adresse und ein Wort ein, z. B. 021: 4015.|Her satıra bir adres ve bir sözcük girin. Örnek: 021: 4015.|প্রতি লাইনে একটি ঠিকানা ও একটি ওয়ার্ড লিখুন। যেমন 021: 4015।|每行输入一个地址和一个字，例如 021: 4015。|Nhập một địa chỉ và một từ nhớ trên mỗi dòng, chẳng hạn 021: 4015.';
Object.assign(dictionary, {
  IFMeaning:'IP points to the instruction word. The processor reads it into DR, copies it to CR, and advances IP.|IP apunta a la palabra de instrucción. El procesador la lee en DR, la copia a CR y avanza IP.|IP aponta para a palavra da instrução. O processador lê a palavra em DR, copia para CR e avança IP.|IP указывает на слово команды. Процессор читает его в DR, передаёт в CR и увеличивает IP.|يشير IP إلى كلمة التعليمة. يقرأها المعالج إلى DR، وينسخها إلى CR، ويقدّم IP.|IP indique le mot d’instruction. Le processeur le lit dans DR, le copie dans CR et avance IP.|IP zeigt auf das Befehlswort. Der Prozessor liest es in DR, kopiert es nach CR und erhöht IP.|IP, komut sözcüğünün adresini gösterir. İşlemci sözcüğü bellekten DR yazmacına okur, CR yazmacına aktarır ve IP değerini ilerletir.|IP নির্দেশের ঠিকানা দেখায়। প্রসেসর নির্দেশটি মেমরি থেকে DR-এ আনে, CR-এ কপি করে এবং IP বাড়ায়।|IP 指向指令字。处理器将其读入 DR，再复制到 CR，并递增 IP。|IP trỏ đến từ lệnh. Bộ xử lý đọc từ nhớ vào DR, chép sang CR rồi tăng IP.',
  AFMeaning:'The addressing mode determines where to find the operand or target. A pointer can require another memory read.|El modo de direccionamiento determina dónde buscar el operando o el destino. Un puntero puede requerir otra lectura.|O modo de endereçamento determina onde buscar o operando ou destino. Um ponteiro pode exigir outra leitura.|Режим адресации определяет адрес операнда или перехода. Для указателя может потребоваться дополнительное чтение памяти.|يحدد نمط العنونة مكان المعامل أو الهدف. قد يتطلب المؤشر قراءة إضافية من الذاكرة.|Le mode d’adressage détermine où trouver l’opérande ou la cible. Un pointeur peut nécessiter une lecture supplémentaire.|Die Adressierungsart bestimmt die Lage des Operanden oder Sprungziels. Ein Zeiger kann einen weiteren Speicherzugriff erfordern.|Adresleme modu, işlenenin veya hedefin adresinin nasıl belirleneceğini gösterir. Bir işaretçinin kullanılması ek bir bellek okuması gerektirebilir.|অ্যাড্রেসিং মোড অপারেন্ড বা লক্ষ্যের ঠিকানা নির্ধারণ করে। পয়েন্টারের জন্য আবার মেমরি পড়তে হতে পারে।|寻址方式决定如何找到操作数或目标。使用指针时可能需要额外读取内存。|Chế độ định địa chỉ xác định vị trí của toán hạng hoặc đích. Con trỏ có thể cần thêm một lần đọc bộ nhớ.',
  OFMeaning:'The processor prepares the operand. The recorded transfers show where its value came from.|El procesador prepara el operando. Las transferencias registradas muestran de dónde salió su valor.|O processador prepara o operando. As transferências registradas mostram a origem do valor.|Процессор подготавливает операнд. По записям ниже видно, откуда взялось его значение.|يجهّز المعالج المعامل. توضح عمليات النقل المسجلة مصدر قيمته.|Le processeur prépare l’opérande. Les transferts enregistrés indiquent l’origine de sa valeur.|Der Prozessor bereitet den Operanden vor. Die protokollierten Übertragungen zeigen seine Herkunft.|İşlemci işleneni hazırlar. Kaydedilen aktarımlar değerin nereden geldiğini gösterir.|প্রসেসর অপারেন্ড প্রস্তুত করে। নথিভুক্ত স্থানান্তর দেখে মানটি কোথা থেকে এসেছে বোঝা যায়।|处理器准备操作数。下面记录的传送操作显示其值来自何处。|Bộ xử lý chuẩn bị toán hạng. Các lần truyền được ghi lại cho biết giá trị đến từ đâu.',
  EXMeaning:'The CPU performs the instruction. Check the changes below to see its effect on memory and registers.|La CPU ejecuta la instrucción. Los cambios de abajo muestran su efecto en la memoria y los registros.|A CPU executa a instrução. As alterações abaixo mostram o efeito na memória e nos registradores.|Процессор выполняет команду. Ниже показано, как изменились память и регистры.|ينفّذ المعالج التعليمة. توضح التغييرات أدناه أثرها على الذاكرة والسجلات.|Le processeur exécute l’instruction. Les changements ci-dessous montrent son effet sur la mémoire et les registres.|Die CPU führt den Befehl aus. Die Änderungen unten zeigen seine Wirkung auf Speicher und Register.|İşlemci komutu yürütür. Bellek ve yazmaçlardaki değişiklikleri aşağıda görebilirsiniz.|প্রসেসর নির্দেশটি নির্বাহ করে। মেমরি ও রেজিস্টারের পরিবর্তন নিচে দেখুন।|处理器执行指令。下方显示内存和寄存器的变化。|Bộ xử lý thực thi lệnh. Xem các thay đổi của bộ nhớ và thanh ghi bên dưới.'
});
dictionary.manualPage = 'ITMO manual, p.|Manual de ITMO, p.|Manual da ITMO, p.|Методические указания ИТМО, с.|دليل إتمو، ص.|Manuel de l’ITMO, p.|ITMO-Handbuch, S.|ITMO kılavuzu, s.|ITMO নির্দেশিকা, পৃ.|ITMO 实验手册，第|Tài liệu ITMO, tr.';
dictionary.manualBackground = 'Microcode background, p.|Fundamentos de microcódigo, p.|Fundamentos de microcódigo, p.|Общие сведения о микрокоде, с.|أساسيات الرمز الميكروي، ص.|Principes du microcode, p.|Grundlagen des Mikrocodes, S.|Mikrokod hakkında, s.|মাইক্রোকোডের ধারণা, পৃ.|微代码基础，第|Kiến thức vi mã, tr.';
