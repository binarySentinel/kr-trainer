const LAB_DEFENCE_LANGUAGES = {
  ru:'Русский', en:'English', es:'Español', pt:'Português', ar:'العربية', fr:'Français',
  de:'Deutsch', tr:'Türkçe', 'bn-BD':'বাংলা (বাংলাদেশ)', 'zh-Hans':'简体中文', vi:'Tiếng Việt'
};

// Each translation follows the question order in the Russian Lab 2 section.
const LAB_DEFENCE_TRANSLATIONS = {
  en: `Language|Lab defence preparation|Lab|Defence questions and answers for Lab|Questions and answers will appear sooner.
How do you trace and simplify the program for your variant?|Use your own variant. Start at its entry address and explain each instruction in the order it runs. Show which data it reads, how it changes AC, flags or memory, and where the result is stored. Then show which instructions you removed or replaced and why the shorter program gives the same result. Check both versions with the same inputs, including boundary values.
What is an instruction mnemonic?|A mnemonic is the short name of an operation. ADD 021 means add the contents of memory address 021. Its machine code is 4021. Use the address instead of a label such as B if your teacher asks for it.
How do you recover the formula from a trace?|Record registers, flags and memory writes after each instruction. Give the inputs names and track the expression in AC. ST saves that expression in memory.
How do you check a shortened program?|Compare the original and shorter versions on several inputs, including boundary values. Explain why the replacement preserves the result for all allowed inputs.
How do you compute OR with AND and NOT?|By De Morgan’s law, A ∨ B = ¬(¬A ∧ ¬B). Invert both words, perform AND, then invert the result. This works independently for all 16 bits.
What is the difference between the representable range and the valid input domain?|Signed 16-bit integers range from −32768 to 32767. The valid input domain also depends on the program. For B + C, the sum must fit in this range. Bitwise AND and OR accept all 16-bit words and cannot cause arithmetic overflow.
What do the ALU, commutator and flag unit do?|The ALU performs arithmetic or logic. The commutator transforms the ALU output, for example by selecting bits or shifting. The flag unit computes flags and writes them to PS when enabled.
What do N, Z, V and C mean?|N is the top result bit, Z means zero, V means signed overflow, and C is carry for addition. For subtraction, check the operation’s carry convention. Each instruction updates only its specified flags.
What are the instruction-cycle stages?|IF transfers IP to AR, reads the word into DR, advances IP and copies the word to CR. AF works out the address if needed. OF prepares the operand. EX runs the instruction, after which an interrupt may be checked. AF and OF can be skipped.
What addressing modes does the BEVM support?|Direct absolute, direct relative, indirect relative, auto-increment relative, auto-decrement relative, stack relative and immediate. Absolute uses the address in the code, IP-relative uses IP after fetch, and stack-relative uses SP.
How is the memory hierarchy organised?|Registers, cache, RAM and SSD or HDD storage. The upper levels are generally faster and smaller. The lower levels generally hold more data.
How do RISC, CISC and VLIW differ?|RISC generally uses simpler, regular instructions. CISC allows more complex instructions. VLIW packs operations that can execute in parallel into one long instruction word.`,
  es: `Idioma|Preparación para la defensa|Práctica|Preguntas y respuestas para la defensa de la práctica|Las preguntas y respuestas se publicarán pronto.
¿Cómo trazas y simplificas el programa de tu variante?|Usa tu variante. Empieza en la dirección de inicio y explica cada instrucción en el orden de ejecución. Muestra qué datos lee, cómo cambia AC, los indicadores o la memoria y dónde guarda el resultado. Explica qué instrucciones quitaste o sustituiste y por qué el resultado se conserva. Comprueba ambas versiones con los mismos datos, incluidos los valores límite.
¿Qué es un mnemónico?|Es el nombre corto de una operación. ADD 021 suma el contenido de la dirección 021. Su código máquina es 4021. Usa la dirección en lugar de una etiqueta como B si lo pide el profesor.
¿Cómo se deduce la fórmula a partir de la traza?|Anota los registros, indicadores y escrituras en memoria después de cada instrucción. Nombra las entradas y sigue la expresión en AC. ST la guarda en memoria.
¿Cómo se comprueba un programa simplificado?|Compara ambas versiones con varios casos, incluidos los valores límite. Explica por qué el cambio conserva el resultado para todas las entradas válidas.
¿Cómo se obtiene OR con AND y NOT?|Por la ley de De Morgan, A ∨ B = ¬(¬A ∧ ¬B). Invierte ambas palabras, aplica AND e invierte el resultado. Se hace por separado para cada uno de los 16 bits.
¿Qué diferencia hay entre el rango representable y el dominio válido?|El rango con signo de 16 bits es −32768 a 32767. El dominio válido depende del programa. La suma B + C debe caber en ese rango. AND y OR aceptan cualquier palabra de 16 bits sin desbordamiento aritmético.
¿Qué hacen la ALU, el conmutador y la unidad de indicadores?|La ALU calcula. El conmutador selecciona o desplaza bits de la salida. La unidad de indicadores los calcula y los escribe en PS cuando corresponde.
¿Qué significan N, Z, V y C?|N es el bit más significativo, Z señala cero, V desbordamiento con signo y C acarreo en la suma. En la resta, consulta la convención de la operación. Cada instrucción actualiza sus indicadores definidos.
¿Cuáles son las fases del ciclo de instrucción?|IF lleva IP a AR, lee la palabra en DR, incrementa IP y copia la palabra a CR. AF calcula la dirección si hace falta. OF prepara el operando. EX ejecuta la instrucción y después puede comprobarse una interrupción. AF y OF pueden omitirse.
¿Qué modos de direccionamiento hay?|Directo absoluto, directo relativo, indirecto relativo, relativo con autoincremento, relativo con autodecremento, relativo a la pila e inmediato. El absoluto usa la dirección codificada, el relativo a IP usa IP tras IF y el de pila usa SP.
¿Cómo se organiza la jerarquía de memoria?|Registros, caché, RAM y almacenamiento SSD o HDD. Los niveles superiores suelen ser más rápidos y pequeños. Los inferiores suelen almacenar más.
¿Cómo se diferencian RISC, CISC y VLIW?|RISC suele usar instrucciones simples y regulares. CISC admite instrucciones más complejas. VLIW agrupa operaciones paralelas en una palabra de instrucción larga.`,
  pt: `Idioma|Preparação para a defesa|Laboratório|Perguntas e respostas para a defesa do laboratório|As perguntas e respostas serão publicadas em breve.
Como acompanhas a execução e simplificas o programa da tua variante?|Usa a tua variante. Começa no endereço inicial e explica cada instrução pela ordem de execução. Mostra que dados lê, como altera AC, os indicadores ou a memória e onde guarda o resultado. Explica que instruções removeste ou substituíste e por que o resultado se mantém. Testa as duas versões com os mesmos dados, incluindo valores limite.
O que é um mnemônico?|É o nome curto da operação. ADD 021 soma o conteúdo do endereço 021. O código de máquina é 4021. Use o endereço em vez de um rótulo como B se o professor pedir.
Como obter a fórmula a partir do rastreio?|Anote registradores, indicadores e escritas de memória após cada instrução. Dê nomes às entradas e acompanhe a expressão em AC. ST grava essa expressão na memória.
Como verificar um programa simplificado?|Compare as duas versões com várias entradas, incluindo valores limite. Explique por que a transformação mantém o resultado para todo o domínio válido.
Como fazer OR usando AND e NOT?|Pela lei de De Morgan, A ∨ B = ¬(¬A ∧ ¬B). Inverta as duas palavras, aplique AND e inverta o resultado. Isso é feito separadamente para cada um dos 16 bits.
Qual a diferença entre faixa representável e domínio válido?|Um inteiro de 16 bits com sinal vai de −32768 a 32767. O domínio válido depende do programa. Em B + C, a soma deve caber nesse intervalo. AND e OR aceitam qualquer palavra de 16 bits sem estouro aritmético.
O que fazem a ULA, o comutador e a unidade de indicadores?|A ULA calcula. O comutador transforma a saída, por exemplo selecionando ou deslocando bits. A unidade calcula os indicadores e os grava em PS quando habilitada.
O que significam N, Z, V e C?|N é o bit mais significativo, Z indica zero, V indica estouro com sinal e C indica transporte na soma. Para subtração, consulte a convenção da operação. Cada instrução altera os indicadores especificados.
Quais são as etapas do ciclo da instrução?|IF leva IP a AR, lê a palavra em DR, incrementa IP e copia a palavra para CR. AF calcula o endereço quando necessário. OF prepara o operando. EX executa a instrução e depois pode haver verificação de interrupção. AF e OF podem ser puladas.
Quais modos de endereçamento existem?|Direto absoluto, direto relativo, indireto relativo, relativo com autoincremento, relativo com autodecremento, relativo à pilha e imediato. O absoluto usa o endereço codificado, o relativo a IP usa IP após IF e o de pilha usa SP.
Como se organiza a hierarquia de memória?|Registradores, cache, RAM e armazenamento SSD ou HDD. Os níveis superiores costumam ser mais rápidos e menores. Os inferiores costumam guardar mais dados.
Como RISC, CISC e VLIW diferem?|RISC costuma usar instruções simples e regulares. CISC aceita instruções mais complexas. VLIW reúne operações paralelas em uma palavra de instrução longa.`,
  fr: `Langue|Préparation à la soutenance|TP|Questions et réponses pour la soutenance du TP|Les questions et réponses seront bientôt disponibles.
Comment tracer et simplifier le programme de ta variante ?|Utilise ta variante. Pars de son adresse de départ et explique chaque instruction dans son ordre d’exécution. Indique les données lues, les changements dans AC, les indicateurs ou la mémoire et l’adresse du résultat. Explique quelles instructions tu as supprimées ou remplacées et pourquoi le résultat reste identique. Teste les deux versions avec les mêmes données, y compris les valeurs limites.
Qu’est-ce qu’un mnémonique?|C’est le nom court de l’opération. ADD 021 ajoute le contenu de l’adresse 021. Son code machine est 4021. Indiquez l’adresse au lieu d’une étiquette comme B si l’enseignant le demande.
Comment retrouver la formule à partir de la trace?|Notez les registres, les indicateurs et les écritures mémoire après chaque instruction. Nommez les données d’entrée et suivez l’expression dans AC. ST enregistre cette expression en mémoire.
Comment vérifier un programme simplifié?|Comparez les deux versions sur plusieurs jeux de données, y compris les valeurs limites. Expliquez pourquoi la transformation conserve le résultat pour toutes les entrées admissibles.
Comment calculer OU à l’aide de ET et NON?|Selon la loi de De Morgan, A ∨ B = ¬(¬A ∧ ¬B). Inversez les deux mots, appliquez ET, puis inversez le résultat. Cette opération est indépendante pour chacun des 16 bits.
Quelle différence entre intervalle représentable et domaine admissible?|Sur 16 bits signés, les valeurs vont de −32768 à 32767. Le domaine admissible dépend aussi du programme. La somme B + C doit rester dans cet intervalle. ET et OU acceptent tous les mots de 16 bits sans débordement arithmétique.
À quoi servent l’UAL, le commutateur et l’unité des indicateurs?|L’UAL calcule. Le commutateur transforme la sortie, par exemple en sélectionnant ou décalant des bits. L’unité calcule les indicateurs et les écrit dans PS quand elle est activée.
Que signifient N, Z, V et C?|N est le bit de poids fort, Z signale zéro, V un débordement signé, et C une retenue lors d’une addition. Pour la soustraction, vérifiez la convention de l’opération. Chaque instruction ne modifie que les indicateurs prévus.
Quelles sont les étapes du cycle d’instruction?|IF transfère IP vers AR, lit le mot dans DR, incrémente IP et copie le mot vers CR. AF calcule l’adresse si nécessaire. OF prépare l’opérande. EX exécute l’instruction. Une interruption peut ensuite être vérifiée. AF et OF peuvent être sautées.
Quels sont les modes d’adressage?|Direct absolu, direct relatif, indirect relatif, relatif avec auto-incrément, relatif avec auto-décrément, relatif à la pile et immédiat. L’absolu utilise l’adresse codée, le relatif à IP utilise IP après IF et celui de la pile utilise SP.
Comment la hiérarchie mémoire est-elle organisée?|Registres, cache, RAM, puis stockage SSD ou HDD. Les niveaux supérieurs sont généralement plus rapides et plus petits. Les niveaux inférieurs stockent généralement davantage.
Comment distinguer RISC, CISC et VLIW?|RISC utilise généralement des instructions simples et régulières. CISC autorise des instructions plus complexes. VLIW réunit des opérations parallèles dans un mot d’instruction long.`,
  de: `Sprache|Vorbereitung auf die Laborverteidigung|Labor|Fragen und Antworten zur Verteidigung von Labor|Fragen und Antworten erscheinen in Kürze.
Wie verfolgst und vereinfachst du das Programm deiner Variante?|Verwende deine eigene Variante. Beginne an der Startadresse und erkläre jeden Befehl in Ausführungsreihenfolge. Zeige, welche Daten er liest, wie er AC, Flags oder Speicher verändert und wo das Ergebnis steht. Erkläre, welche Befehle du entfernt oder ersetzt hast und warum das Ergebnis gleich bleibt. Teste beide Versionen mit denselben Eingaben, auch mit Grenzwerten.
Was ist ein Mnemonik?|Ein Mnemonik ist der Kurzname einer Operation. ADD 021 addiert den Inhalt der Adresse 021. Der Maschinencode lautet 4021. Verwenden Sie die Adresse anstelle eines Labels wie B, wenn es verlangt wird.
Wie gewinnt man die Formel aus dem Ablaufprotokoll?|Notieren Sie Register, Flags und Speicherzugriffe nach jedem Befehl. Benennen Sie die Eingaben und verfolgen Sie den Ausdruck in AC. ST speichert ihn im Speicher.
Wie prüft man ein vereinfachtes Programm?|Vergleichen Sie beide Versionen mit mehreren Eingaben, auch Grenzwerten. Begründen Sie, warum die Änderung das Ergebnis für alle zulässigen Eingaben erhält.
Wie berechnet man ODER mit UND und NICHT?|Nach De Morgan gilt A ∨ B = ¬(¬A ∧ ¬B). Invertieren Sie beide Wörter, verknüpfen Sie sie mit UND und invertieren Sie das Ergebnis. Das gilt für jedes der 16 Bits einzeln.
Was unterscheidet den darstellbaren vom zulässigen Bereich?|Vorzeichenbehaftete 16-Bit-Zahlen reichen von −32768 bis 32767. Der zulässige Eingabebereich hängt vom Programm ab. B + C muss beispielsweise in diesen Bereich passen. Bitweises UND und ODER akzeptieren jedes 16-Bit-Wort ohne arithmetischen Überlauf.
Was machen ALU, Kommutator und Flag-Einheit?|Die ALU rechnet. Der Kommutator verändert die Ausgabe, etwa durch Auswahl oder Verschiebung von Bits. Die Flag-Einheit berechnet die Flags und schreibt sie bei Freigabe in PS.
Was bedeuten N, Z, V und C?|N ist das höchstwertige Ergebnisbit, Z bedeutet null, V steht für vorzeichenbehafteten Überlauf und C für den Übertrag bei der Addition. Prüfen Sie bei Subtraktion die Konvention des Befehls. Jeder Befehl ändert nur die vorgesehenen Flags.
Welche Phasen hat der Befehlszyklus?|IF überträgt IP nach AR, liest das Wort in DR, erhöht IP und kopiert das Wort nach CR. AF berechnet bei Bedarf die Adresse. OF bereitet den Operanden vor. EX führt den Befehl aus, danach kann ein Interrupt geprüft werden. AF und OF können entfallen.
Welche Adressierungsarten gibt es?|Direkt absolut, direkt relativ, indirekt relativ, relativ mit Autoinkrement, relativ mit Autodekrement, stapelrelativ und unmittelbar. Absolut nutzt die Adresse im Befehl, IP-relativ den IP nach IF und stapelrelativ den SP.
Wie ist die Speicherhierarchie aufgebaut?|Register, Cache, RAM und SSD- oder HDD-Speicher. Obere Ebenen sind meist schneller und kleiner. Untere Ebenen speichern meist mehr Daten.
Wie unterscheiden sich RISC, CISC und VLIW?|RISC verwendet meist einfache, regelmäßige Befehle. CISC erlaubt komplexere Befehle. VLIW fasst parallel ausführbare Operationen in einem langen Befehlswort zusammen.`,
  ar: `اللغة|التحضير لمناقشة المختبر|المختبر|أسئلة وأجوبة لمناقشة المختبر|ستُنشر الأسئلة والأجوبة قريبًا.
كيف تتتبّع برنامج نسختك من المهمة وتبسّطه؟|استخدم نسختك من المهمة. ابدأ من عنوان البدء واشرح كل تعليمة حسب ترتيب تنفيذها. بيّن ما تقرؤه من بيانات، وكيف تغيّر AC أو الأعلام أو الذاكرة، وأين يُخزّن الناتج. ثم اشرح التعليمات التي حذفتها أو استبدلتها ولماذا بقي الناتج نفسه. اختبر النسختين بالمدخلات نفسها، بما فيها القيم الحدّية.
ما الاسم المختصر للتعليمة وكيف أكتبه؟|هو اسم يسهل تذكّره مثل ADD. في الجدول، اكتب ADD 021 إذا كان عنوان المعامل 021، واكتب 4021 في خانة رمز التعليمة.
ماذا يبيّن التتبّع وكيف أستخرج المعادلة؟|تابع التعليمات بترتيب تنفيذها. اكتب تعبيراً لما يحتويه AC بعد كل عملية، وتتبع نتائج التخزين في الذاكرة.
كيف أتحقق من البرنامج المختصر؟|شغّل النسختين بالمدخلات نفسها وقارن النتائج. جرّب قيماً مختلفة وقِيَماً عند حدود المجال المسموح.
كيف أنفّذ OR باستخدام AND وNOT؟|بقانون دي مورغان: A OR B = NOT (NOT A AND NOT B). اعكس المدخلين ثم طبّق AND واعكس الناتج.
ما مجال التمثيل ومجال القيم المسموح بها؟|العدد الموقّع من 16 بت يمتد من ‎−32768 إلى 32767. المجال المسموح يقيّد المدخلات حتى تبقى نتائج الحساب ضمن هذا النطاق. العمليات المنطقية تعمل على البتات.
ما دور ALU والمبدّل؟|تنفّذ ALU العمليات الحسابية والمنطقية. يختار المبدّل صورة الناتج، وتحدّث وحدة الأعلام سجل PS.
ماذا تعني الأعلام NZVC؟|N للنتيجة السالبة، وZ للصفر، وV لتجاوز مجال الحساب الموقّع، وC للحمل أو الاستلاف حسب التعليمة.
ما مراحل دورة التعليمة؟|في IF يُقرأ عنوان IP وتُجلب التعليمة إلى DR ثم إلى CR ويزداد IP. تحسب AF العنوان عند الحاجة، وتجهّز OF المعامل، وتنفّذ EX التعليمة. قد تُتخطى AF وOF.
ما أنواع العنونة السبعة؟|مباشرة مطلقة، مباشرة نسبية، غير مباشرة نسبية، نسبية بزيادة تلقائية، نسبية بإنقاص تلقائي، نسبية للمكدس، وفورية. العنونة النسبية إلى IP تستخدم قيمته بعد جلب التعليمة.
كيف يُرتّب تسلسل الذاكرة؟|السجلات، ثم الذاكرة المخبئية، ثم RAM، ثم SSD أو HDD. المستويات الأقرب للمعالج أسرع وأصغر عادةً.
ما الفرق بين RISC وCISC وVLIW؟|تعليمات RISC أبسط عادةً. يدعم CISC تعليمات أعقد. يجمع VLIW عمليات يمكن تنفيذها بالتوازي في كلمة تعليمة طويلة.`,
  tr: `Dil|Laboratuvar savunmasına hazırlık|Laboratuvar|Laboratuvar savunması için soru ve cevaplar · No.|Sorular ve cevaplar yakında eklenecek.
Kendi varyantındaki programı nasıl izler ve sadeleştirirsin?|Kendi varyantını kullan. Başlangıç adresinden başla ve her komutu çalıştığı sırayla açıkla. Hangi veriyi okuduğunu, AC, bayraklar veya bellekte neyi değiştirdiğini ve sonucu nereye yazdığını göster. Hangi komutları kaldırdığını veya değiştirdiğini ve sonucun neden aynı kaldığını açıkla. İki sürümü de sınır değerleri dahil aynı girdilerle dene.
Komut anımsatıcısı nedir, tabloya nasıl yazılır?|ADD gibi bir kısa komut adıdır. İşlenenin adresi 021 ise komutu ADD 021, makine kodunu 4021 olarak yaz.
Yürütme izi neyi gösterir, formülü nasıl çıkarırım?|Komutları yürütüldükleri sırayla takip et. Her işlemden sonra AC için bir ifade yaz ve belleğe hangi sonuçların kaydedildiğini izle.
Sadeleştirilmiş programı nasıl kontrol ederim?|İki sürümü de aynı girdilerle çalıştır ve sonuçları karşılaştır. Farklı girdiler ve geçerli aralığın sınır değerlerini dene.
AND ve NOT ile OR nasıl yapılır?|De Morgan kuralı: A OR B = NOT (NOT A AND NOT B). İki girdiyi tersle, AND uygula ve sonucu tersle.
Temsil aralığı ile geçerli girdi aralığı arasındaki fark nedir?|16 bit işaretli aralık −32768 ile 32767 arasındadır. Geçerli girdiler, aritmetik sonuçların bu aralığa sığmasını sağlar. Mantıksal işlemler bitler üzerinde çalışır.
ALU ve anahtarlayıcı ne yapar?|ALU aritmetik ve mantıksal işlemleri yapar. Anahtarlayıcı çıkış biçimini seçer. Bayrak bloğu PS kaydını günceller.
NZVC bayrakları ne anlama gelir?|N negatif sonucu, Z sıfırı, V işaretli taşmayı, C ise komuta göre eldeyi veya ödüncü gösterir.
Komut döngüsünün aşamaları nelerdir?|IF, IP adresinden komutu DR'ye, ardından CR'ye alır ve IP'yi artırır. AF gerekirse adresi hesaplar, OF işleneni hazırlar, EX işlemi yürütür. AF ve OF atlanabilir.
Yedi adresleme modu nedir?|Doğrudan mutlak, doğrudan göreli, dolaylı göreli, otomatik artırmalı göreli, otomatik azaltmalı göreli, yığına göreli ve anında adresleme. IP'ye göreli adreslemede IF sonrasındaki IP kullanılır.
Bellek hiyerarşisi nasıl sıralanır?|Yazmaçlar, önbellek, RAM ve SSD veya HDD. İşlemciye yakın katmanlar genellikle daha küçük ve hızlıdır.
RISC, CISC ve VLIW nasıl ayrılır?|RISC genellikle daha basit komutlar kullanır. CISC daha karmaşık komutlar sunar. VLIW paralel yürütülebilecek işlemleri uzun bir komut sözcüğünde toplar.`,
  'bn-BD': `ভাষা|ল্যাব ডিফেন্সের প্রস্তুতি|ল্যাব|ডিফেন্সের প্রশ্ন ও উত্তর · ল্যাব|প্রশ্ন ও উত্তর শিগগিরই যোগ করা হবে।
নিজের ভ্যারিয়েন্টের প্রোগ্রাম কীভাবে ট্রেস ও সরল করবে?|নিজের ভ্যারিয়েন্ট ব্যবহার করো। শুরুর ঠিকানা থেকে নির্দেশগুলো যে ক্রমে চলে, সে ক্রমে ব্যাখ্যা করো। কোন ডেটা পড়া হয়, AC, ফ্ল্যাগ বা মেমরিতে কী বদলায় এবং ফল কোথায় জমা হয় তা দেখাও। কোন নির্দেশ বাদ দিয়েছ বা বদলেছ এবং ফল কেন একই থাকে তা বোঝাও। সীমার প্রান্তের মানসহ একই ইনপুট দিয়ে দুই সংস্করণ পরীক্ষা করো।
নির্দেশের সংক্ষিপ্ত নাম কী এবং টেবিলে কীভাবে লিখব?|ADD-এর মতো সংক্ষিপ্ত নাম দিয়ে নির্দেশ চেনা যায়। অপারেন্ডের ঠিকানা 021 হলে নির্দেশ ADD 021 এবং মেশিন কোড 4021 লিখো।
ট্রেস কী দেখায় এবং সূত্র কীভাবে বের করব?|যে ক্রমে নির্দেশগুলো চলে, সেই ক্রম অনুসরণ করো। প্রতিটি ধাপের পরে AC-এর রাশি লেখো এবং মেমরিতে কোন ফল জমা হয়েছে দেখো।
সরল করা প্রোগ্রাম কীভাবে যাচাই করব?|একই ইনপুট দিয়ে দুই সংস্করণ চালিয়ে ফল তুলনা করো। বিভিন্ন ইনপুট ও অনুমোদিত সীমার প্রান্তের মান দিয়ে পরীক্ষা করো।
AND ও NOT দিয়ে OR কীভাবে করব?|ডি মরগ্যানের সূত্র: A OR B = NOT (NOT A AND NOT B)। দুই ইনপুট উল্টে AND করো, তারপর ফল উল্টাও।
উপস্থাপনের সীমা আর বৈধ ইনপুটের সীমা কী?|১৬ বিটের চিহ্নযুক্ত সংখ্যার সীমা −32768 থেকে 32767। বৈধ ইনপুট বাছলে গাণিতিক ফল এই সীমায় থাকে। লজিক অপারেশন প্রতিটি বিটের ওপর কাজ করে।
ALU আর কমিউটেটর কী করে?|ALU গাণিতিক ও লজিক অপারেশন করে। কমিউটেটর আউটপুটের রূপ বেছে দেয়। ফ্ল্যাগ ইউনিট PS আপডেট করে।
NZVC ফ্ল্যাগের মানে কী?|N ঋণাত্মক ফল, Z শূন্য, V চিহ্নযুক্ত ওভারফ্লো এবং C নির্দেশ অনুযায়ী ক্যারি বা ধার বোঝায়।
নির্দেশচক্রের ধাপগুলো কী?|IF, IP-এর ঠিকানা থেকে নির্দেশ DR-এ আনে, CR-এ কপি করে এবং IP বাড়ায়। AF দরকারে ঠিকানা হিসাব করে, OF অপারেন্ড প্রস্তুত করে এবং EX নির্দেশ চালায়। AF ও OF বাদ যেতে পারে।
সাতটি অ্যাড্রেসিং মোড কী?|সরাসরি পরম, সরাসরি আপেক্ষিক, পরোক্ষ আপেক্ষিক, স্বয়ংক্রিয় বৃদ্ধি-সহ আপেক্ষিক, স্বয়ংক্রিয় হ্রাস-সহ আপেক্ষিক, স্ট্যাক-আপেক্ষিক ও তাৎক্ষণিক। IP-আপেক্ষিক মোড IF-এর পরের IP ব্যবহার করে।
মেমরির স্তরগুলো কী?|রেজিস্টার, ক্যাশ, RAM, তারপর SSD বা HDD। প্রসেসরের কাছের স্তর সাধারণত ছোট ও দ্রুত।
RISC, CISC ও VLIW-এর পার্থক্য কী?|RISC সাধারণত সহজ নির্দেশ ব্যবহার করে। CISC আরও জটিল নির্দেশ সমর্থন করে। VLIW একসঙ্গে চালানো যায় এমন অপারেশন একটি দীর্ঘ নির্দেশে রাখে।`,
  'zh-Hans': `语言|实验答辩准备|实验|答辩问答 · 实验|问答将很快发布。
如何跟踪并简化你自己的实验变体程序？|使用你分配到的实验变体。从入口地址开始，按实际执行顺序解释每条指令。说明它读取了哪些数据，怎样改变 AC、标志位或内存，以及结果存在哪里。再说明你删除或替换了哪些指令，为什么结果保持一致。用相同的输入测试两个版本，包括边界值。
什么是指令助记符？表格里怎么写？|助记符是 ADD 这样的简短指令名。如果操作数地址为 021，就写 ADD 021，机器码为 4021。
跟踪表显示什么？怎样推导公式？|按实际执行顺序查看指令。写出每步之后 AC 中的表达式，并记录存入内存的结果。
怎样检查简化后的程序？|用相同输入运行两个版本并比较输出。测试不同输入以及允许范围的边界值。
怎样用 AND 和 NOT 实现 OR？|使用德摩根定律：A OR B = NOT (NOT A AND NOT B)。先对两个输入取反，再做 AND，最后对结果取反。
表示范围和允许输入范围有什么区别？|16 位有符号数的表示范围是 −32768 到 32767。允许的输入应保证算术结果处于该范围。逻辑运算逐位执行。
ALU 和切换器有什么作用？|ALU 执行算术和逻辑运算。切换器选择输出形式，标志单元更新 PS。
NZVC 标志是什么意思？|N 表示结果为负，Z 表示为零，V 表示有符号溢出，C 根据指令表示进位或借位。
指令周期有哪些阶段？|IF 从 IP 指向的地址读取指令到 DR，再复制到 CR，并递增 IP。AF 按需计算地址，OF 准备操作数，EX 执行指令。AF 和 OF 可以跳过。
七种寻址方式是什么？|直接绝对、直接相对、间接相对、相对自动增量、相对自动减量、栈相对和立即寻址。IP 相对寻址使用取指之后的 IP。
存储层次怎样排列？|依次是寄存器、缓存、RAM，以及 SSD 或 HDD。越靠近处理器的层通常越快、容量越小。
RISC、CISC 和 VLIW 有什么区别？|RISC 通常使用较简单的指令。CISC 支持较复杂的指令。VLIW 将可以并行执行的操作打包到一个长指令字中。`,
  vi: `Ngôn ngữ|Chuẩn bị vấn đáp thực hành|Bài thực hành|Hỏi đáp vấn đáp · Bài|Câu hỏi và câu trả lời sẽ sớm được bổ sung.
Làm thế nào để theo dõi và rút gọn chương trình của biến thể được giao?|Dùng biến thể được giao. Bắt đầu từ địa chỉ khởi chạy và giải thích từng lệnh theo thứ tự thực thi. Cho biết lệnh đọc dữ liệu nào, thay đổi AC, cờ hoặc bộ nhớ ra sao và lưu kết quả ở đâu. Giải thích những lệnh đã bỏ hoặc thay thế và vì sao kết quả vẫn như cũ. Kiểm tra hai phiên bản với cùng đầu vào, kể cả các giá trị biên.
Tên gợi nhớ của lệnh là gì và ghi thế nào?|Đó là tên ngắn dễ nhớ, ví dụ ADD. Nếu địa chỉ toán hạng là 021, ghi ADD 021 và mã máy 4021.
Bảng vết cho biết gì và cách tìm công thức?|Theo dõi các lệnh theo thứ tự thực thi. Viết biểu thức của AC sau từng phép toán và ghi lại các kết quả được lưu vào bộ nhớ.
Kiểm tra chương trình rút gọn thế nào?|Chạy cả hai phiên bản với cùng đầu vào và so sánh kết quả. Thử các đầu vào khác nhau và các giá trị ở biên của miền hợp lệ.
Làm phép OR bằng AND và NOT thế nào?|Dùng định luật De Morgan: A OR B = NOT (NOT A AND NOT B). Đảo hai đầu vào, thực hiện AND rồi đảo kết quả.
Miền biểu diễn và miền giá trị hợp lệ khác nhau thế nào?|Số có dấu 16 bit biểu diễn từ −32768 đến 32767. Đầu vào hợp lệ giữ kết quả số học trong miền này. Phép logic thao tác trên từng bit.
ALU và bộ chuyển mạch làm gì?|ALU thực hiện các phép số học và logic. Bộ chuyển mạch chọn dạng đầu ra. Khối cờ cập nhật PS.
Các cờ NZVC có ý nghĩa gì?|N là kết quả âm, Z là kết quả bằng không, V là tràn có dấu, C là nhớ hoặc mượn tùy lệnh.
Chu kỳ lệnh gồm các giai đoạn nào?|IF lấy lệnh từ địa chỉ IP vào DR, chép sang CR và tăng IP. AF tính địa chỉ khi cần, OF chuẩn bị toán hạng, EX thực hiện lệnh. Có thể bỏ qua AF và OF.
Bảy chế độ định địa chỉ là gì?|Trực tiếp tuyệt đối, trực tiếp tương đối, gián tiếp tương đối, tương đối tự tăng, tương đối tự giảm, tương đối theo ngăn xếp và tức thời. Chế độ tương đối theo IP dùng IP sau khi lấy lệnh.
Các tầng bộ nhớ được sắp xếp thế nào?|Thanh ghi, bộ nhớ đệm, RAM, rồi SSD hoặc HDD. Tầng gần bộ xử lý thường nhanh hơn và có dung lượng nhỏ hơn.
RISC, CISC và VLIW khác nhau thế nào?|RISC thường dùng lệnh đơn giản hơn. CISC hỗ trợ lệnh phức tạp hơn. VLIW gói các thao tác có thể chạy song song trong một từ lệnh dài.`
};
