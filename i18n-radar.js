// Portuguese (pt-BR) word list for radar.html. Loaded before i18n.js.
(function () {
  const PER = { monthly: 'mensal', yearly: 'anual', weekly: 'semanal' };
  const SHORT = { mo: 'mês', yr: 'ano', wk: 'sem' };
  const whenPt = (w) => w === 'today' ? 'hoje' : w === 'tomorrow' ? 'amanhã' : w === 'past' ? 'atrasada' : w.replace(/^in (\d+)d$/, 'em $1d');
  const WHEN = '(today|tomorrow|past|in \\d+d)';
  (window.DASH_I18N = window.DASH_I18N || []).push({
    exact: {
      'The Radar · every dollar, on schedule': 'O Radar · cada centavo, no calendário',
      'The Radar · Finance': 'O Radar · Finanças', 'Every dollar, on schedule': 'Cada centavo, no calendário',
      'on watch': 'de olho', 'all clear': 'tudo certo', 'demo data': 'dados de exemplo', 'clear demo': 'limpar exemplo',
      'The burn': 'O gasto', 'each blip = a renewal · closer = sooner': 'cada ponto = uma renovação · mais perto = mais cedo',
      'Monthly burn': 'Gasto mensal', '/ mo': '/ mês', 'that is': 'isso dá', 'a year': 'por ano',
      'add what auto-renews, watch the real number appear': 'adicione o que renova sozinho e veja o número real aparecer',
      'Coming up': 'Próximas', 'next 30 days': 'próximos 30 dias',
      'trial ending': 'fim do teste', 'price up': 'preço subiu', 'price down': 'preço caiu', 'tracked': 'já registrada',
      'free trial ends': 'teste grátis termina', '· cancel before it charges you': '· cancele antes da cobrança',
      'Add to the radar': 'Adicionar ao radar', '+ new subscription': '+ nova assinatura', 'paste a bill instead': 'ou cole uma conta',
      'Service (Netflix, gym, hosting)': 'Serviço (Netflix, academia, hospedagem)', 'Amount': 'Valor', 'Next renewal date': 'Próxima renovação',
      'Add': 'Adicionar', 'Every subscription': 'Todas as assinaturas',
      'Nothing auto-renews yet.': 'Nada renova sozinho ainda.',
      'Add anything on a schedule. Netflix, the gym, hosting bills,': 'Adicione tudo que é cobrado com frequência. Netflix, academia, hospedagem,',
      'whatever quietly leaves your account every month.': 'tudo que sai quietinho da sua conta todo mês.',
      'see it full · demo data': 'ver completo · dados de exemplo',
      'the radar · built from vitality dna · yours forever': 'o radar · feito com o DNA vitality · seu para sempre',
      '/ month': '/ mês', 'sure?': 'certeza?', 'Open billing page': 'Abrir página de cobrança', 'Edit': 'Editar', 'Cancel this sub': 'Cancelar esta assinatura',
      'service': 'serviço', 'amount': 'valor', 'billed': 'cobrança', 'next renewal': 'próxima renovação', 'free trial ends ': 'teste grátis termina',
      'billing page link': 'link da página de cobrança', 'Save': 'Salvar', 'cancel': 'cancelar',
      'back': 'de volta',
      'Bring a bill in': 'Traga uma conta',
      'Drop a screenshot of a bank statement, a receipt, or any billing page, or paste the text. The radar reads it right here in your browser: the image never leaves your device. Bring it again next month and a price that quietly went up fires the warning by itself.':
        'Solte um print de um extrato, um recibo ou qualquer página de cobrança, ou cole o texto. O radar lê tudo aqui no seu navegador: a imagem nunca sai do seu aparelho. Traga de novo no mês que vem e um preço que subiu em silêncio dispara o aviso sozinho.',
      'Drop a screenshot': 'Solte um print', 'or click to choose · reads in your browser': 'ou toque para escolher · lido no seu navegador',
      'Drop a screenshot or click to choose': 'Solte um print ou toque para escolher',
      'or paste the text': 'ou cole o texto', 'Paste a bill': 'Cole uma conta', 'Read it': 'Ler',
      'Reading your bill…': 'Lendo sua conta…', 'Finding what auto-renews…': 'Procurando o que renova sozinho…',
      'Adding up the damage…': 'Somando o estrago…', 'Reading your screenshot…': 'Lendo seu print…',
      'Staying on your device…': 'Tudo fica no seu aparelho…', 'Pulling out the numbers…': 'Separando os números…',
      'Found these': 'Encontrei estas', 'Add them all': 'Adicionar todas', 'Nothing found': 'Nada encontrado', 'Nothing left': 'Não sobrou nada',
      'Skip this one': 'Pular esta',
      'Could not read a price on any line. Try one subscription per line, like: Netflix $15.99/month':
        'Não consegui ler um preço em nenhuma linha. Tente uma assinatura por linha, por exemplo: Netflix R$ 39,90/mês',
      'Could not read that image': 'Não consegui ler essa imagem',
      'Reading needs a quick one-time download and a connection. You can paste the text instead, it always works.':
        'A leitura precisa de um download rápido (só uma vez) e de conexão. Você pode colar o texto, isso sempre funciona.',
      'monthly': 'mensal', 'yearly': 'anual', 'weekly': 'semanal', 'mo': 'mês', 'yr': 'ano', 'wk': 'sem',
      'Netflix $15.99/month Spotify Premium 11.99 monthly Adobe CC - 263.88 per year': 'Netflix R$ 39,90/mês Spotify Premium 21,90 mensal Adobe CC - 1.020,00 por ano'
    },
    patterns: [
      [/^(\d+) subs?$/, (m) => m[1] + (m[1] === '1' ? ' assinatura' : ' assinaturas')],
      [/^(\d+) due this week$/, (m) => m[1] + ' vence' + (m[1] === '1' ? '' : 'm') + ' esta semana'],
      [new RegExp('^' + WHEN + '$'), (m) => whenPt(m[1])],
      [new RegExp('^' + WHEN + ' · (.+)$'), (m, h) => whenPt(m[1]) + ' · ' + h.usDate(m[2])],
      [new RegExp('^↻ ' + WHEN + ' · (.+)$'), (m, h) => '↻ ' + whenPt(m[1]) + ' · ' + h.usDate(m[2])],
      [new RegExp('^trial ends ' + WHEN + '$'), (m) => 'teste termina ' + whenPt(m[1])],
      [/^went up (.+) →$/, (m) => 'subiu de ' + m[1] + ' →'],
      [/^billed (.+) \/ (yr|wk|mo)$/, (m) => 'cobrado ' + m[1] + ' / ' + SHORT[m[2]]],
      [/^Canceled (.+) ·$/, (m) => 'Cancelada: ' + m[1] + ' ·'],
      [/^\+(.+)\/mo$/, (m) => '+' + m[1] + '/mês'],
      [/^that is (.+) a year in your pocket$/, (m) => 'isso dá ' + m[1] + ' por ano no seu bolso'],
      [/^Found (\d+) subscriptions?$/, (m) => 'Encontrei ' + m[1] + (m[1] === '1' ? ' assinatura' : ' assinaturas')],
      [/^(\d+) · (.+)$/, (m, h) => { const t = h.ex(m[2]); return t !== m[2] ? m[1] + ' · ' + t : null; }],
      [/^(monthly|yearly|weekly)$/, (m) => PER[m[1]]]
    ],
    // subscription names are the user's own
    skip: '.r-nm,.nm,.tx b'
  });
})();
