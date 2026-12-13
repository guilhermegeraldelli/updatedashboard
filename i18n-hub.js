// Portuguese (pt-BR) word list for the dashboard home (index.html). Loaded before i18n.js.
// The user's name, and anything they typed, is never translated.
(function () {
  (window.DASH_I18N = window.DASH_I18N || []).push({
    exact: {
      // header / greeting
      'Dashboard': 'Painel',
      'Your dashboard · everything in one place': 'Seu painel · tudo em um só lugar',
      'Set up profile': 'Criar perfil', 'Profile': 'Perfil', 'Settings': 'Configurações', 'Theme': 'Tema',
      'Edit your profile': 'Editar seu perfil', 'Favorite': 'Favorito',
      'Nocturne': 'Noturno', 'Aurora': 'Aurora', 'Daylight': 'Dia',

      // tiles
      'PEAK TRACKER': 'PEAK TRACKER', 'Peak Tracker': 'Peak Tracker', 'Daily readiness · energy curve': 'Prontidão diária · curva de energia',
      'PEAK · STANDALONE': 'PEAK · AVULSO', 'Peak · Standalone': 'Peak · Avulso', 'Self-contained · share / download': 'Arquivo único · compartilhar / baixar',
      'Finance': 'Finanças', 'Net worth · subs · orders · wishlist': 'Patrimônio · assinaturas · pedidos · desejos',
      'Gym': 'Academia', 'Progressive overload coach': 'Treino de sobrecarga progressiva', 'Logger': 'Registro', 'Health': 'Saúde', 'Training': 'Treino', 'Tracker': 'Rastreador', 'Standalone': 'Avulso', 'Nova': 'Nova', 'Supplements · caffeine · meds · food · water · recovery': 'Suplementos · cafeína · remédios · comida · água · recuperação', 'Workouts · sets & reps · body progress': 'Treinos · séries e reps · progresso do corpo', 'Your AI mentor · avatar · studio': 'Seu mentor de IA · avatar · estúdio', 'Sets · reps · progress': 'Séries · reps · progresso',
      'Enhancers': 'Suplementação', 'Supplements · stimulants · meds': 'Suplementos · estimulantes · remédios',
      'Food & Water': 'Comida e Água', 'Hydration target · daily macros': 'Meta de hidratação · macros do dia',
      'Fitness Band': 'Pulseira Fitness', 'Recovery · sleep · strain · trends': 'Recuperação · sono · esforço · tendências',
      'Mentor': 'Mentor', 'Nova · live chat + cozy thinking': 'Nova · chat ao vivo + pensamento aconchegante',
      'AI Mentor': 'Mentor IA', 'Nova · 3D avatar + animation kit': 'Nova · avatar 3D + kit de animações',
      'Nova Studio': 'Nova Studio', 'Glass avatar · chat box lab · cozy loader': 'Avatar de vidro · lab de chat · loader aconchegante',
      'Creator': 'Criador', 'Schedule · accounts · analytics': 'Agenda · contas · métricas',
      'Goals': 'Metas', 'Goals & streaks': 'Metas e sequências',
      'Progress': 'Progresso', 'Photos & measurements': 'Fotos e medidas',
      'Open': 'Abrir', 'launch': 'abrir',
      'net worth': 'patrimônio', 'taken today': 'tomados hoje', 'supplements today': 'suplementos hoje',
      'caffeine today': 'cafeína hoje', 'kcal today': 'kcal hoje', 'readiness': 'prontidão',
      'Log today’s weight': 'Registrar o peso de hoje', 'Log today’s gym': 'Registrar o treino de hoje', 'Rest day': 'Dia de descanso',
      'Today': 'Hoje',

      // vitals
      'Today’s vitals': 'Sinais vitais de hoje', 'No vitals yet': 'Ainda sem sinais vitais',
      'Add vitals': 'Adicionar sinais vitais', 'Update vitals': 'Atualizar sinais vitais',
      'Recovery': 'Recuperação', 'Recovery · est': 'Recuperação · est.', 'In bed': 'Na cama',
      'Resting HR': 'FC em repouso', 'Steps': 'Passos', 'No data yet — add vitals to go live': 'Sem dados ainda — adicione sinais vitais para ativar',
      'just now': 'agora mesmo', 'clear vitals': 'limpar sinais vitais', 'Cancel': 'Cancelar',
      'Clear today’s vitals from the suite?': 'Limpar os sinais vitais de hoje de todo o painel?',
      'Connect Whoop, link your Apple Watch, or enter recovery & sleep by hand. Your numbers then power the rest of the suite — the supplement recommender reads recovery & sleep automatically.': 'Conecte o Whoop, vincule seu Apple Watch ou informe recuperação e sono à mão. Seus números alimentam o resto do painel — o recomendador de suplementos lê recuperação e sono automaticamente.',
      'Health source': 'Fonte de saúde', 'Manual': 'Manual', 'Apple Watch': 'Apple Watch',

      // manual check-in
      '✍️ How you feel this morning': '✍️ Como você se sente esta manhã',
      'Sleep quality': 'Qualidade do sono', 'Energy': 'Energia', 'Mood': 'Humor',
      'Muscle soreness': 'Dor muscular', 'Stress': 'Estresse',
      'Terrible': 'Péssima', 'Poor': 'Ruim', 'OK': 'OK', 'Good': 'Boa', 'Great': 'Ótima',
      'Drained': 'Esgotado', 'Low': 'Baixa', 'Buzzing': 'A mil', 'Meh': 'Mais ou menos',
      'None': 'Nenhuma', 'Mild': 'Leve', 'Some': 'Alguma', 'Sore': 'Dolorido', 'Wrecked': 'Destruído',
      'Calm': 'Calmo', 'High': 'Alto', 'Frazzled': 'No limite',
      'Sleep (hours)': 'Sono (horas)', 'Resting pulse (bpm)': 'Pulso em repouso (bpm)',
      'Bedtime': 'Hora de dormir', 'Wake time': 'Hora de acordar', 'Sleep target (hours)': 'Meta de sono (horas)',
      'No band needed. Rate these and we turn them into a daily': 'Não precisa de pulseira. Avalie estes itens e nós os transformamos em uma',
      'readiness score (1–99)': 'nota de prontidão diária (1–99)',
      'Optional — sleep, and a pulse you count for 30s × 2 on waking, sharpen the score:': 'Opcional — o sono e o pulso contado por 30s × 2 ao acordar deixam a nota mais precisa:',
      'Recovery / readiness %': 'Recuperação / prontidão %', 'HRV (ms)': 'VFC (ms)', 'Resting HR (bpm)': 'FC em repouso (bpm)',

      // Whoop / Fitbit / Apple
      'Live Whoop sync runs on the deployed app (Vercel) with your Whoop API keys. Opened locally, use': 'A sincronização ao vivo com o Whoop roda no app publicado (Vercel) com suas chaves da API do Whoop. Aberto localmente, use',
      'Live Fitbit sync runs on the deployed app (Vercel) with your Fitbit API keys. Opened locally, use': 'A sincronização ao vivo com o Fitbit roda no app publicado (Vercel) com suas chaves da API do Fitbit. Aberto localmente, use',
      'or': 'ou', 'appears here. See': 'aparece aqui. Veja',
      'Connect Whoop': 'Conectar Whoop', 'Whoop connected.': 'Whoop conectado.', 'disconnect Whoop': 'desconectar Whoop',
      'Connect Fitbit': 'Conectar Fitbit', 'Fitbit connected.': 'Fitbit conectado.', 'disconnect Fitbit': 'desconectar Fitbit',
      'Sync now': 'Sincronizar agora',
      'Heads-up: Fitbit doesn’t expose a recovery score, so the recovery ring stays blank — everything else fills in.': 'Atenção: o Fitbit não fornece nota de recuperação, então o anel de recuperação fica vazio — todo o resto é preenchido.',
      '⌚ Got an Apple Watch? Here’s the 20-second way': '⌚ Tem um Apple Watch? Aqui vai o jeito de 20 segundos',
      'Open the': 'Abra o app', 'app on your iPhone.': 'no seu iPhone.',
      'Tap': 'Toque em', 'and note today’s': 'e anote de hoje a', 'bedtime': 'hora de dormir', 'wake time': 'hora de acordar',
      ', then these three numbers:': ', e depois estes três números:',
      'Heart Rate Variability': 'Variabilidade da Frequência Cardíaca', 'Resting Heart Rate': 'Frequência Cardíaca em Repouso', 'Time Asleep': 'Tempo Dormindo',
      'Type them into the fields below and hit': 'Digite-os nos campos abaixo e toque em', 'Save vitals': 'Salvar sinais vitais',
      'Apple won’t let a website read Health data directly, so this quick copy keeps it private — nothing leaves your phone. Saved as “Apple Watch.”': 'A Apple não deixa um site ler os dados do Saúde diretamente, então esta cópia rápida mantém tudo privado — nada sai do seu celular. Salvo como “Apple Watch.”',
      'Fill': 'Preencha', 'and we’ll work out hours asleep for you — or just type the hours directly.': 'e calculamos as horas de sono para você — ou digite as horas direto.',

      // profile
      'Welcome': 'Boas-vindas', 'Your profile': 'Seu perfil', 'Edit profile': 'Editar perfil',
      'Set up your dashboard': 'Configure seu painel', 'Skip for now': 'Pular por enquanto',
      'Save': 'Salvar', 'Save & start': 'Salvar e começar',
      'Tell the suite a little about you — your name personalizes it, and your stats pre-fill the apps (weight → Water, age/goal/training → Supplements). Stored only in this browser; edit anytime.': 'Conte um pouco sobre você — seu nome personaliza o painel e seus dados pré-preenchem os apps (peso → Água, idade/meta/treino → Suplementos). Fica salvo só neste navegador; edite quando quiser.',
      'Name': 'Nome', 'Your name': 'Seu nome', 'Age': 'Idade', 'Sex': 'Sexo', 'Male': 'Masculino', 'Female': 'Feminino',
      'Units': 'Unidades', 'Metric (cm/kg)': 'Métrico (cm/kg)', 'Imperial (in/lb)': 'Imperial (pol/lb)',
      'Workouts / week': 'Treinos / semana', 'Training level': 'Nível de treino',
      'Beginner': 'Iniciante', 'Intermediate': 'Intermediário', 'Advanced': 'Avançado',
      'Primary goal': 'Objetivo principal', 'Cut': 'Definir', 'Bulk': 'Ganhar massa', 'Recomp': 'Recomposição',
      'Maintain': 'Manter', 'General health': 'Saúde em geral',
      'Caffeine mg/day': 'Cafeína mg/dia', 'optional': 'opcional',
      'Add your name to continue (or Skip for now).': 'Adicione seu nome para continuar (ou Pule por enquanto).',
    },
    patterns: [
      [/^Welcome back, (.+)$/, (m) => 'Bem-vindo de volta, ' + m[1]],
      [/^updated (\d+)m ago$/, (m) => 'atualizado há ' + m[1] + ' min'],
      [/^updated (\d+)h ago$/, (m) => 'atualizado há ' + m[1] + ' h'],
      [/^updated just now$/, () => 'atualizado agora mesmo'],
      [/^Height \((cm|in)\)$/, (m) => 'Altura (' + (m[1] === 'in' ? 'pol' : 'cm') + ')'],
      [/^Weight \((kg|lb)\)$/, (m) => 'Peso (' + m[1] + ')'],
    ],
    // the big title is the user's own name
    skip: '.header .title',
  });
})();
