// Peak (energy tracker) — pt-BR word list. Load BEFORE i18n.js.
// "Peak" stays as the app's name; the readiness words are translated.
(window.DASH_I18N = window.DASH_I18N || []).push({
  exact: {
    // header + source picker
    'Source': 'Fonte', 'Manual': 'Manual', 'No vitals yet': 'Sem sinais vitais ainda', 'Live': 'Ao vivo', 'LIVE': 'AO VIVO',
    'Add your vitals.': 'Adicione seus sinais vitais.', 'Pick a source above and your day fills in.': 'Escolha uma fonte acima e seu dia se monta sozinho.',
    'Pick a source above — rate how you feel (Manual), connect Whoop, or pull from your Apple Watch. Your day then builds into a score and an energy curve.':
      'Escolha uma fonte acima — diga como você está (Manual), conecte o Whoop ou puxe os dados do Apple Watch. Seu dia vira uma pontuação e uma curva de energia.',
    'Connect your Whoop account? You’ll log in on whoop.com.': 'Conectar sua conta Whoop? Você vai entrar pelo whoop.com.',

    // readiness words
    'Prime': 'No auge', 'Solid': 'Firme', 'Moderate': 'Moderado', 'Low': 'Baixo', 'Depleted': 'Esgotado',
    'Peak now': 'Peak agora', 'Today': 'Hoje', 'Right now': 'Agora', 'Your day': 'Seu dia', 'Your schedule': 'Sua agenda',
    'Scrubbing': 'Navegando', 'Now scrubbing': 'Navegando no gráfico',
    'How this is calculated': 'Como isso é calculado',
    '— block it for what matters most.': '— reserve esse horário para o que mais importa.',
    'Prime time. Tackle your hardest, highest-focus work right now.': 'Seu melhor momento. Faça agora o trabalho mais difícil e que exige mais foco.',
    'Solid. Good window for focused work or training.': 'Bom momento. Ótima janela para trabalho focado ou treino.',
    'Moderate. Light cognitive load, easy admin tasks.': 'Energia moderada. Prefira tarefas leves e coisas administrativas.',
    'Low. Rest, hydrate, and protect your evening wind-down.': 'Energia baixa. Descanse, beba água e proteja seu ritual de desacelerar à noite.',
    'Stack your hardest training or thinking session inside the peak window.': 'Encaixe seu treino ou trabalho mais pesado dentro da janela de pico.',
    'Train smart — quality over max intensity today.': 'Treine com inteligência — hoje, qualidade acima de intensidade máxima.',
    'Go easy: light movement, hydration, protect tonight’s sleep.': 'Vá com calma: movimento leve, hidratação e proteja o sono de hoje à noite.',
    'You’re behind on water — top up to hold your afternoon energy.': 'Você está atrasado na água — beba mais para manter a energia à tarde.',
    'Hydration on target.': 'Hidratação em dia.',
    'Nicely topped up — that protects your focus curve.': 'Bem hidratado — isso protege sua curva de foco.',
    'Behind on protein — it’s the lever for recovery + muscle.': 'Pouca proteína até agora — ela é a chave para recuperação + músculo.',
    'Solid protein intake today.': 'Boa ingestão de proteína hoje.',
    'Full stack in — that compounds into recovery over weeks.': 'Todos os suplementos tomados — isso soma na recuperação ao longo das semanas.',
    'A few left — consistency is where supplements actually pay off.': 'Faltam alguns — é a constância que faz os suplementos valerem a pena.',
    'Trained today. ✔': 'Treinou hoje. ✔',
    'Session logged — recovery tonight is what banks the gains.': 'Treino registrado — é a recuperação desta noite que garante os ganhos.',
    'Sleep debt': 'Débito de sono', 'Supps': 'Suplem.', 'Gym': 'Academia', '✔ done': '✔ feito', 'Meds': 'Remédios',
    'Train': 'Treino', 'Protein': 'Proteína', 'Trained': 'Treinou', 'Hydration': 'Hidratação',

    // energy curve
    'line': 'linha', 'bars': 'barras', 'stack': 'camadas',
    '○ Free time': '○ Tempo livre', 'Free time': 'Tempo livre', 'Nothing scheduled': 'Nada agendado',
    '● Now · running': '● Agora · em andamento', 'ends in': 'termina em',
    '☾ sleep': '☾ sono', '☕ crash': '☕ queda', '💊 comedown': '💊 efeito passando',
    '✎ Edit wake & sleep time': '✎ Editar horário de acordar e dormir',
    'you should be asleep here': 'aqui você deveria estar dormindo', 'sleep here / wake here': 'dormir aqui / acordar aqui',
    'How do you feel right now?': 'Como você está se sentindo agora?',
    'Set this daily and I’ll tailor your model over 30 days': 'Marque isso todo dia e eu ajusto o modelo a você em 30 dias',
    'Tailored to your last 30 days ✓': 'Ajustado aos seus últimos 30 dias ✓',
    'how I feel': 'como me sinto', 'how I feel right now': 'como me sinto agora',
    'SET YOUR WAKE & SLEEP TIME': 'DEFINA SEU HORÁRIO DE ACORDAR E DORMIR', 'Set your wake & sleep time': 'Defina seu horário de acordar e dormir',
    'tap to add when you woke + when you’ll sleep': 'toque para informar quando acordou + quando vai dormir',
    'to bed · tap to edit': 'para dormir · toque para editar',
    '🌙 Bed': '🌙 Dormir', '☀️ Wake': '☀️ Acordar',

    // sleep editor
    'Your sleep': 'Seu sono', 'Wake': 'Acordar', 'Bed': 'Dormir', 'I woke up at': 'Acordei às', 'I’ll sleep at': 'Vou dormir às',
    'Cancel': 'Cancelar', 'Save': 'Salvar', 'Apply': 'Aplicar',
    'Pick a wake time + hours and we work out your bedtime.': 'Escolha a hora de acordar + quantas horas quer dormir, e calculamos a hora de deitar.',

    // schedule
    'Today’s plan': 'Plano de hoje', 'Free — tap to plan your day around your peak': 'Livre — toque para planejar o dia em volta do seu pico',
    'e.g. school 10-2, gym 1930 hard': 'ex.: escola 10-2, academia 1930 pesado',
    '＋ Add': '＋ Adicionar', 'Add': 'Adicionar',
    'give every task a time — e.g.': 'dê um horário a cada tarefa — ex.:',
    'school 10-2': 'escola 10-2', 'gym 1930 hard': 'academia 1930 pesado', 'claude 9-11': 'claude 9-11',
    '. “10-2” means 10am–2pm. easy/medium/hard = color · drag a pill to move it': '. “10-2” = das 10h às 14h. easy/medium/hard (leve/médio/pesado) = cor · arraste um bloco para movê-lo',
    'Fit to schedule': 'Encaixar na agenda', 'Override': 'Sobrepor',
    'Task': 'Tarefa', 'Gap': 'Intervalo', 'Workout': 'Treino', 'small gaps': 'intervalos curtos', 'fills day': 'ocupa o dia', 'free window': 'janela livre',
    'Movable — click to lock at this time': 'Móvel — clique para fixar neste horário',
    'Add a time — e.g. “school 10-2”, “gym 1930 hard”, “study 3-5”.': 'Adicione um horário — ex.: “escola 10-2”, “academia 1930 pesado”, “estudo 3-5”.',

    // creator themes
    '🎨 Import a creator theme': '🎨 Importar tema de criador', 'Import a creator theme': 'Importar tema de criador',
    'Creator theme active': 'Tema de criador ativo', 'Paste a Schedule Lab': 'Cole um', 'theme code': 'código de tema do Schedule Lab',
    '(color, background, cards) or a Graph Lab': '(cor, fundo, cartões) ou um', 'graph code': 'código de gráfico do Graph Lab',
    '(bars, stepped, dotted, glow)': '(barras, degraus, pontilhado, brilho)', '· reset to default': '· voltar ao padrão',
    'Also replace your schedule with the creator’s tasks?': 'Substituir também sua agenda pelas tarefas do criador?',
    'Couldn’t read that theme code — paste the whole PEAK-THEME… string the creator gave you.':
      'Não consegui ler esse código de tema — cole o texto PEAK-THEME… inteiro que o criador te passou.',
    'Enter': 'Entrar',

    // info card
    'Estimate · learns over 30 days': 'Estimativa · aprende em 30 dias',
    'Peak is a': 'O Peak é uma', 'science-based estimate from your own data': 'estimativa científica feita com os seus próprios dados',
    '— not a medical measurement.': '— não uma medição médica.',
    'Real inputs': 'Dados reais',
    'Your Whoop / Apple Watch / manual vitals, the caffeine + meds/substances you log, supplements (auto-read from that tracker), water, protein, gym, and your weight/age/sex.':
      'Seus sinais vitais do Whoop / Apple Watch / manuais, a cafeína + remédios/substâncias que você registra, suplementos (lidos automaticamente do rastreador), água, proteína, academia e seu peso/idade/sexo.',
    'The model': 'O modelo',
    'Energy curve = circadian rhythm (two-process sleep model) × your recovery, plus pharmacokinetics for caffeine':
      'Curva de energia = ritmo circadiano (modelo de sono de dois processos) × sua recuperação, mais a farmacocinética da cafeína',
    'and any med/substance you log': 'e de qualquer remédio/substância que você registrar',
    '(each with onset→peak→wear-off + comedown). Recovery scores HRV + resting HR against':
      '(cada um com início→pico→fim do efeito + queda). A recuperação compara VFC + FC em repouso com',
    'your own rolling baseline': 'a sua própria média recente',
    '(not population averages); manual readiness uses the Hooper index.': '(não médias da população); a prontidão manual usa o índice de Hooper.',
    'Tuned to you': 'Ajustado a você', 'It already adapts from your suite data:': 'Ele já se adapta aos dados dos seus apps:',
    'your HRV/RHR baselines': 'suas médias de VFC/FCR', 'multi-day sleep debt': 'débito de sono acumulado', ', your': ', seu',
    'chronotype': 'cronotipo', '(real wake/bed times), caffeine': '(horários reais de acordar/dormir), a', 'tolerance': 'tolerância à cafeína',
    'from habitual intake, and faster caffeine clearance if you log nicotine.': 'pelo consumo habitual e eliminação mais rápida da cafeína se você registrar nicotina.',
    'Learns you': 'Aprende com você',
    'Your “how I feel” checks correct the curve toward how you actually feel —': 'Seus registros de “como me sinto” corrigem a curva para como você realmente se sente —',
    'by time of day': 'por horário do dia',
    '(your mornings vs afternoons), gradually reaching full strength after ~30 days.': '(suas manhãs x suas tardes), chegando à força total aos poucos, em ~30 dias.',
    'in so far.': 'até agora.',
    'Peak is a science-based estimate from your own data — not a medical measurement. It personalizes to you over ~30 days. Tap the “i” to see how it’s calculated. Meds are modeled for information only, never as dosing advice.':
      'O Peak é uma estimativa científica feita com os seus próprios dados — não uma medição médica. Ele se adapta a você em ~30 dias. Toque no “i” para ver como é calculado. Os remédios são simulados só para informação, nunca como orientação de dose.',

    // caffeine card
    'Caffeine': 'Cafeína', 'Open Caffeine tracker →': 'Abrir rastreador de cafeína →', 'Today’s intake': 'Consumo de hoje',
    'Search drinks': 'Buscar bebidas', 'Add a custom drink…': 'Adicionar outra bebida…',
    'Espresso': 'Espresso', 'Double esp.': 'Espresso duplo', 'Coffee': 'Café', 'Cold brew': 'Cold brew', 'Tea': 'Chá', 'Energy drink': 'Energético',
    'Double espresso': 'Espresso duplo', 'Americano': 'Americano', 'Latte': 'Latte', 'Cappuccino': 'Cappuccino', 'Flat white': 'Flat white',
    'Mocha': 'Mocha', 'Black tea': 'Chá preto', 'Green tea': 'Chá verde', 'White tea': 'Chá branco', 'Oolong tea': 'Chá oolong',
    'Chai latte': 'Chai latte', 'Bottled iced tea': 'Chá gelado de garrafa', 'Yerba mate': 'Chimarrão / erva-mate', 'Hot chocolate': 'Chocolate quente',
    'Espresso martini': 'Espresso martini',
    'Clear all of today’s caffeine?': 'Apagar toda a cafeína de hoje?', 'Enter the caffeine amount in mg.': 'Digite a quantidade de cafeína em mg.',
    'daily ceiling. More now risks jitters + a worse crash.': 'diário. Mais agora pode dar tremedeira + uma queda pior.',

    // meds card
    'Meds & substances': 'Remédios e substâncias', 'rx · nicotine · nootropics': 'receita · nicotina · nootrópicos',
    'focus on board': 'de foco ativo', 'Open Meds tracker →': 'Abrir rastreador de remédios →', 'Today’s doses': 'Doses de hoje', 'clear all': 'apagar tudo',
    'Search': 'Buscar', 'No match — add it as a custom below ↓': 'Nada encontrado — adicione como personalizado abaixo ↓',
    'Log a med or pouch (Concerta, Zyn, anything) and it shapes your focus curve — onset, peak & wear-off.':
      'Registre um remédio ou sachê (Concerta, Zyn, qualquer um) e ele molda sua curva de foco — início, pico e fim do efeito.',
    'Nicotine pouch': 'Sachê de nicotina', 'Vape': 'Vape', 'Cigarette': 'Cigarro', 'Custom': 'Personalizado',
    '(Informational, not dosing advice.)': '(Informativo, não é orientação de dose.)',
    '. Stack your deep work before the fade.': '. Concentre o trabalho pesado antes do efeito passar.',
    'Clear all of today’s meds/substances?': 'Apagar todos os remédios/substâncias de hoje?',

    // water + supplements cards
    'Water': 'Água', 'hydration': 'hidratação', 'target hit ✓': 'meta batida ✓', 'Open Water tracker →': 'Abrir rastreador de água →',
    '+1 glass': '+1 copo', '+2 glasses': '+2 copos', '− undo': '− desfazer', 'last glass': 'último copo',
    'Supplements': 'Suplementos', 'supplements': 'suplementos', 'No stack yet': 'Nenhum suplemento ainda',
    'Set up Supplements →': 'Configurar suplementos →', 'Open Supplements →': 'Abrir suplementos →', 'tap to log': 'toque para registrar',

    // daily check-in
    'Daily check-in': 'Check-in diário', 'How you feel': 'Como você está', 'Sleep': 'Sono', 'Woke at': 'Acordou às',
    'Hours slept': 'Horas dormidas', 'Resting pulse': 'Pulso em repouso', 'tap 10s/30s & count beats': 'toque em 10s/30s e conte os batimentos',
    'counting…': 'contando…',
    'Sleep quality': 'Qualidade do sono', 'Terrible': 'Péssima', 'Poor': 'Ruim', 'OK': 'OK', 'Good': 'Boa', 'Great': 'Ótima',
    'Energy': 'Energia', 'Drained': 'Esgotado', 'Buzzing': 'A mil',
    'Mood': 'Humor', 'Meh': 'Mais ou menos',
    'Soreness': 'Dor muscular', 'None': 'Nenhuma', 'Mild': 'Leve', 'Some': 'Alguma', 'Sore': 'Dolorido', 'Wrecked': 'Destruído',
    'Stress': 'Estresse', 'Calm': 'Calmo', 'High': 'Alto', 'Frazzled': 'No limite',
    'Save today’s readiness': 'Salvar a prontidão de hoje', 'Tap at least how you feel — or pick your sleep.': 'Marque pelo menos como você está — ou escolha seu sono.',
    'Height': 'Altura', 'Weight': 'Peso', 'Sex': 'Sexo', 'Recovery': 'Recuperação',

    // Spark assistant
    '⬩ Spark': '⬩ Spark', 'Talk to Spark': 'Falar com o Spark', 'Close': 'Fechar', 'add to my day…': 'adicionar ao meu dia…',
    'Hold to talk': 'Segure para falar', 'Send': 'Enviar',
    'Tell me your day — like “school 11am to 4pm”.': 'Me conta seu dia — tipo “escola das 11h às 16h”.',
    'Added to your day.': 'Adicionado ao seu dia.', 'Hmm — I couldn’t reach my brain just now.': 'Hmm — não consegui pensar agora, tenta de novo.',
    'Send to Peak': 'Enviar para o Peak',

    '⚠ no gap there (tasks touch/overlap)': '⚠ não há intervalo aí (as tarefas se encostam/sobrepõem)',
    'That’s a Text Lab design (title animations) — it doesn’t style the energy graph.': 'Esse é um design do Text Lab (animações de título) — ele não muda o gráfico de energia.',
    '). Anything now is still in your system at bedtime and will cost you deep sleep.': '). O que tomar agora ainda vai estar no seu corpo na hora de dormir e vai custar sono profundo.',
    'Whoop & Apple Watch sync run on the deployed site (Vercel). Open your live dashboard URL to connect them, or use Manual here.':
      'A sincronização do Whoop e do Apple Watch funciona no site publicado (Vercel). Abra o endereço do seu painel para conectar, ou use o modo Manual aqui.',
    'No Apple Watch data yet. Set up the iPhone Shortcut that posts to /api/apple (see APPLE_WATCH_SHORTCUT.md), then tap Apple Watch again.':
      'Ainda não há dados do Apple Watch. Configure o Atalho do iPhone que envia para /api/apple (veja APPLE_WATCH_SHORTCUT.md) e toque em Apple Watch de novo.',
    // caffeine search list
    'Espresso (single)': 'Espresso (simples)', 'Brewed coffee (8 oz)': 'Café coado (240 ml)', 'Brewed coffee (12 oz)': 'Café coado (350 ml)',
    'Drip coffee (16 oz)': 'Café filtrado (470 ml)', 'Cold brew (16 oz)': 'Cold brew (470 ml)', 'Nitro cold brew (16 oz)': 'Nitro cold brew (470 ml)',
    'Instant coffee (8 oz)': 'Café solúvel (240 ml)', 'Decaf coffee (8 oz)': 'Café descafeinado (240 ml)', 'Matcha (1 tsp)': 'Matcha (1 colher de chá)',
    'Red Bull (8.4 oz)': 'Red Bull (250 ml)', 'Red Bull (12 oz)': 'Red Bull (355 ml)', 'Monster (16 oz)': 'Monster (473 ml)', 'Monster Ultra (16 oz)': 'Monster Ultra (473 ml)',
    'Bang (16 oz)': 'Bang (473 ml)', 'Celsius (12 oz)': 'Celsius (355 ml)', 'Rockstar (16 oz)': 'Rockstar (473 ml)', 'Reign (16 oz)': 'Reign (473 ml)',
    'Prime Energy (12 oz)': 'Prime Energy (355 ml)', 'G Fuel (1 scoop)': 'G Fuel (1 dosador)', 'Coca-Cola (12 oz)': 'Coca-Cola (lata 350 ml)',
    'Diet Coke (12 oz)': 'Coca-Cola Zero/Diet (lata 350 ml)', 'Pepsi (12 oz)': 'Pepsi (lata 350 ml)', 'Mountain Dew (12 oz)': 'Mountain Dew (lata 350 ml)',
    'Dr Pepper (12 oz)': 'Dr Pepper (lata 350 ml)', 'Pre-workout (1 scoop)': 'Pré-treino (1 dosador)', 'Caffeine pill (100 mg)': 'Cápsula de cafeína (100 mg)',
    'Caffeine pill (200 mg)': 'Cápsula de cafeína (200 mg)', 'Dark chocolate (1 oz)': 'Chocolate amargo (30 g)',

    'Daily readiness · energy curve': 'Prontidão diária · curva de energia'
  },
  tpl: {
    'Peak now · {t}': 'Peak agora · {t}',
    'at {t}': 'às {t}',
    '☀ wake {t}': '☀ acordar {t}',
    'Best hour today is': 'O melhor horário hoje é',
    'Recovery {n}%.': 'Recuperação {n}%.',
    'Sleep debt {n}': 'Débito de sono {n}',
    'Free until {t}': 'Livre até {t}',
    'until bedtime': 'até a hora de dormir',
    'until {x}': 'até {x}',
    'Up next · {x}': 'A seguir · {x}',
    '● Now · {x}': '● Agora · {x}',
    '· then {x}': '· depois {x}',
    '{n} scheduled · view against your curve': '{n} agendados · ver na sua curva',
    '⚠ “{a}” overlaps {b} —': '⚠ “{a}” se sobrepõe a {b} —',
    'Locked at {t} — click to unlock & drag': 'Fixado em {t} — clique para soltar e arrastar',
    '↳ {a} free window — type a task (“fill” = whole gap · “sleep 2h” = sized)': '↳ {a} janela livre — digite uma tarefa (“fill” = intervalo inteiro · “sleep 2h” = com duração)',
    '↳ {a} between {b} & {c} — type a task (“fill” = whole gap · “sleep 2h” = sized)': '↳ {a} entre {b} e {c} — digite uma tarefa (“fill” = intervalo inteiro · “sleep 2h” = com duração)',
    '{n}/30 days': '{n}/30 dias',
    'Currently building a more detailed analysis · {n}/30 days': 'Montando uma análise mais detalhada · {n}/30 dias',
    '{n} on board · clears {t}': '{n} ativos · elimina {t}',
    '/ {n} today': '/ {n} hoje',
    'mg today': 'mg hoje',
    '/ {n} taken': '/ {n} tomados',
    '~{n} ml': '~{n} ml',
    '→ In bed around': '→ Na cama por volta das',
    'Your dose for {x} (mg):': 'Sua dose de {x} (mg):',
    'How many beats did you count in {n} seconds?': 'Quantos batimentos você contou em {n} segundos?',
    'peaks ~': 'pico ~', ', fades ~': ', passa ~',
    'You’ve hit': 'Você chegou a', '— at/over your': '— no seu limite de', 'Energy dips to': 'A energia cai para', 'near': 'perto das',
    '. A ~{n} hit now would push your peak to': '. Uns ~{n} agora levariam seu pico para',
    '— but watch for a comedown around': '— mas fique atento a uma queda por volta das',
    'You’re in your morning rise — a': 'Você está na subida da manhã — uma dose de',
    'dose now sharpens the first peak with the least sleep cost later.': 'agora deixa o primeiro pico mais forte com o menor custo para o sono depois.',
    'on board, {a}/{b} today. Timing’s clean — clears by {t}.': 'ativos, {a}/{b} hoje. Bom horário — elimina até {t}.',
    'Nothing logged yet. Your ideal dose is ~': 'Nada registrado ainda. Sua dose ideal é ~',
    '; tap a drink to see it lift the curve.': '; toque numa bebida para ver a curva subir.',
    '· build {x}': '· versão {x}',
    'Past your caffeine cut-off (': 'Passou do seu horário-limite de cafeína ('
  }
});
