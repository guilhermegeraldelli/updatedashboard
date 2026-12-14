// Portuguese (pt-BR) word list for finance.html (standalone Finance). Loaded before i18n.js.
(function () {
  const MONTH = { January: 'Janeiro', February: 'Fevereiro', March: 'Março', April: 'Abril', May: 'Maio', June: 'Junho', July: 'Julho', August: 'Agosto', September: 'Setembro', October: 'Outubro', November: 'Novembro', December: 'Dezembro' };
  const MON3 = { Jan: 'jan', Feb: 'fev', Mar: 'mar', Apr: 'abr', May: 'mai', Jun: 'jun', Jul: 'jul', Aug: 'ago', Sep: 'set', Oct: 'out', Nov: 'nov', Dec: 'dez' };
  const TYPE = { 'Fixed income': 'Renda fixa', Bank: 'Banco', Stocks: 'Ações', Crypto: 'Cripto', Debt: 'Dívida', Other: 'Outros' };
  const KIND = { add: 'adicionado', edit: 'editado', delete: 'excluído', 'money in': 'entrada', 'money out': 'saída', saved: 'guardado', redeemed: 'resgatado' };
  const CAT = { Groceries: 'Mercado', Dining: 'Restaurantes', Shopping: 'Compras', Transport: 'Transporte', Subscriptions: 'Assinaturas', Health: 'Saúde', Tech: 'Tecnologia', Other: 'Outros' };
  const DOC = { statement: 'seu extrato', subscriptions: 'suas assinaturas', receipt: 'seu recibo' };
  const rel = (w, n) => w === 'today' ? 'hoje' : w === 'tomorrow' ? 'amanhã' : w === 'past' ? 'atrasada' : 'em ' + n + 'd';
  (window.DASH_I18N = window.DASH_I18N || []).push({
    exact: {
      'Finance — Vitality (standalone)': 'Finanças — Vitality',
      'Net worth · subs · orders · wishlist': 'Patrimônio · assinaturas · pedidos · desejos',
      'API keys for AI features': 'Chaves de API para os recursos de IA', '⚙ keys': '⚙ chaves', '● keys': '● chaves',
      'Display currency': 'Moeda exibida', 'Finance sections': 'Seções de finanças',
      // tabs
      'net worth': 'patrimônio', 'subs': 'assinaturas', 'orders': 'pedidos', 'wishlist': 'desejos', 'Subs': 'Assinaturas', 'Orders': 'Pedidos', 'coach': 'coach',
      'renews': 'renova', 'today': 'hoje', 'tomorrow': 'amanhã',
      // net worth
      'Net worth': 'Patrimônio', 'Total net worth': 'Patrimônio total', 'months of runway': 'meses de reserva',
      'Bank cash ÷ monthly burn': 'Dinheiro no banco ÷ gasto mensal', 'Projected from your recent trend': 'Projetado a partir da sua tendência recente',
      'Goal: on pace for': 'Meta: no ritmo para',
      'Import a statement screenshot, or add an account manually below to start tracking.':
        'Importe um print do extrato ou adicione uma conta manualmente abaixo para começar.',
      'Import from screenshot': 'Importar de um print', 'fastest way to get started': 'o jeito mais rápido de começar',
      'read a statement in 5 seconds': 'leia um extrato em 5 segundos',
      'flat · 24h': 'estável · 24h', '◎ set a goal': '◎ definir uma meta',
      'All-time': 'Desde o início', 'All': 'Tudo', '1W': '1S', '1Y': '1A', 'Flat': 'Estável',
      'Add or edit an asset to start tracking net worth over time.': 'Adicione ou edite um ativo para começar a acompanhar seu patrimônio ao longo do tempo.',
      '1% of NW': '1% do patrimônio', 'All-time high': 'Máxima histórica', 'All-time low': 'Mínima histórica', 'Snapshots': 'Registros',
      'Allocation': 'Distribuição', 'total': 'total', 'Add an account to see your breakdown': 'Adicione uma conta para ver a distribuição',
      'Subs / yr': 'Assinaturas / ano',
      'Bank accounts': 'Contas bancárias', 'Stocks · investments': 'Ações · investimentos', 'Crypto · live': 'Cripto · ao vivo',
      'Other assets': 'Outros ativos', 'Debt · liabilities': 'Dívidas · passivos',
      'Account name': 'Nome da conta', 'Amount': 'Valor', 'Stock / fund': 'Ação / fundo', 'Value': 'Valor',
      'Coin (e.g. BTC)': 'Moeda (ex.: BTC)', 'Asset name': 'Nome do ativo', 'Card / loan': 'Cartão / empréstimo', 'Balance owed': 'Saldo devedor',
      '+ add': '+ adicionar', '+ add holding': '+ adicionar ativo', '+ add coin': '+ adicionar moeda',
      'Ticker (e.g. VTI)': 'Ticker (ex.: VTI)', 'Shares': 'Cotas', 'Quantity': 'Quantidade',
      '↻ refresh prices': '↻ atualizar preços', '+ add manual entry': '+ adicionar manualmente',
      'Name (e.g. 401k)': 'Nome (ex.: previdência)', 'Name (e.g. cold wallet)': 'Nome (ex.: carteira fria)',
      'Fetch fresh prices (needs a Finnhub key in ⚙ keys)': 'Buscar preços atualizados (precisa de uma chave Finnhub em ⚙ chaves)',
      'Fetch fresh prices': 'Buscar preços atualizados',
      'Unknown coin — try a ticker like BTC, ETH, or SOL, or add it as a manual entry below.':
        'Moeda desconhecida — tente um ticker como BTC, ETH ou SOL, ou adicione manualmente abaixo.',
      'Edit to rename': 'Edite para renomear',
      'Edit · type +500 to add, -200 to subtract, or a new total': 'Editar · digite +500 para somar, -200 para subtrair ou um novo total',
      'Delete': 'Excluir', 'Edit': 'Editar', '· cached': '· em cache', 'cached': 'em cache',
      'Recent activity': 'Atividade recente', 'Activity will appear here as you add or edit accounts.': 'A atividade aparece aqui quando você adiciona ou edita contas.',
      'Today': 'Hoje', 'Yesterday': 'Ontem', 'Earlier this week': 'No início da semana', 'Earlier': 'Antes', '(unnamed)': '(sem nome)',
      // subs
      'Active subscriptions': 'Assinaturas ativas', 'Trial ending': 'Teste terminando', 'Price up': 'Preço subiu',
      ' — cancel before you’re charged.': ' — cancele antes da cobrança.', '— cancel before you’re charged.': '— cancele antes da cobrança.',
      'Coming up': 'Próximas', 'next 30 days': 'próximos 30 dias',
      'Import subscriptions': 'Importar assinaturas', 'snap a billing page, pull every sub at once': 'tire um print da cobrança e traga todas as assinaturas de uma vez',
      'Monthly burn': 'Gasto mensal', '/ mo': '/ mês', '/ month': '/ mês', '+ new subscription': '+ nova assinatura',
      'Service (e.g. Netflix)': 'Serviço (ex.: Netflix)', 'Monthly': 'Mensal', 'Yearly': 'Anual', 'Weekly': 'Semanal',
      'monthly': 'mensal', 'yearly': 'anual', 'weekly': 'semanal',
      'From account…': 'Conta de origem…', '+ Add': '+ Adicionar',
      'No subscriptions yet.': 'Nenhuma assinatura ainda.',
      'Add anything that auto-renews. Netflix, gym, hosting bills, whatever drains money on a schedule.':
        'Adicione tudo que renova sozinho. Netflix, academia, hospedagem, tudo que tira dinheiro com frequência.',
      'save': 'salvar', 'cancel': 'cancelar', 'delete': 'excluir',
      'Free trial ends — leave blank if not a trial': 'Fim do teste grátis — deixe em branco se não for teste',
      // orders
      'Incoming orders': 'Pedidos a caminho', '+ set a monthly budget': '+ definir um orçamento mensal',
      'Groceries': 'Mercado', 'Dining': 'Restaurantes', 'Shopping': 'Compras', 'Transport': 'Transporte',
      'Subscriptions': 'Assinaturas', 'Health': 'Saúde', 'Tech': 'Tecnologia', 'Other': 'Outros',
      'Import receipt': 'Importar recibo', 'snap a receipt, auto-log the purchase': 'tire um print do recibo e a compra é registrada sozinha',
      '+ income received': '+ entrada recebida', '+ today’s purchase': '+ compra de hoje', '+ new order': '+ novo pedido',
      'Ordered': 'Pedido', 'Bought today': 'Comprei hoje', 'Income': 'Entrada',
      'Source (e.g. Paycheck)': 'Origem (ex.: salário)', 'What did you buy?': 'O que você comprou?', 'Item (e.g. New iPhone)': 'Item (ex.: iPhone novo)',
      'From account (required)…': 'Conta de origem (obrigatória)…', 'Expected arrival': 'Previsão de chegada',
      '+ Log income': '+ Registrar entrada', '− Log purchase': '− Registrar compra', '+ Add order': '+ Adicionar pedido',
      'Log money coming in (paycheck, refund, sale). It won’t touch an account.': 'Registre o dinheiro que entra (salário, reembolso, venda). Não mexe em nenhuma conta.',
      'Type a cost. We will deduct it from the chosen account on Add.': 'Digite um custo. Ele é descontado da conta escolhida ao adicionar.',
      'Type a cost. Preview will show what % of net worth it takes.': 'Digite um custo. A prévia mostra quantos % do patrimônio ele representa.',
      'income': 'entrada', 'unassigned': 'sem conta', '- of NW': '- do patrimônio', 'no arrival date': 'sem previsão de chegada',
      'Undo': 'Desfazer', '− Deduct from net worth': '− Descontar do patrimônio', 'Remove': 'Remover',
      'Nothing on the way.': 'Nada a caminho.',
      'Log an order above. Pick the account it comes out of and the expected arrival date. The dashboard will show what % of your net worth it costs.':
        'Registre um pedido acima. Escolha a conta de onde sai o dinheiro e a data prevista de chegada. O painel mostra quantos % do seu patrimônio ele custa.',
      'Set a “from account” to deduct from.': 'Defina uma “conta de origem” para descontar.',
      'Pick a “from account” to deduct from.': 'Escolha uma “conta de origem” para descontar.',
      // wishlist
      'Wishlist': 'Desejos', 'Wishlist total': 'Total da lista', '% of net worth': '% do patrimônio',
      'Add net worth first to see this as a %': 'Adicione seu patrimônio primeiro para ver em %',
      '+ add to wishlist': '+ adicionar aos desejos', 'Item name (e.g. New iPhone Pro Max)': 'Nome do item (ex.: iPhone Pro Max novo)',
      'No wishes yet.': 'Nenhum desejo ainda.',
      'Add anything you’re saving for. The dashboard will calculate what % of your net worth it’d cost.':
        'Adicione qualquer coisa para a qual esteja juntando dinheiro. O painel calcula quantos % do seu patrimônio custaria.',
      // coach
      'Your money coach': 'Seu coach financeiro', "Today's money": 'Seu dinheiro hoje', 'Today’s read': 'A leitura de hoje',
      'Echo runs on Claude. Paste an Anthropic API key to wake your coach.': 'O Echo usa o Claude. Cole uma chave de API da Anthropic para acordar seu coach.',
      'Add API key': 'Adicionar chave de API', 'Reading your money…': 'Lendo suas finanças…',
      'Add an account or a subscription and I will take a look.': 'Adicione uma conta ou uma assinatura e eu dou uma olhada.',
      '↻ rescore': '↻ reavaliar', 'scoring…': 'avaliando…', 'Ask your coach': 'Pergunte ao seu coach', 'ask your coach…': 'pergunte ao seu coach…',
      'Echo is thinking…': 'O Echo está pensando…', 'am I overspending?': 'estou gastando demais?', 'what should I cancel?': 'o que devo cancelar?',
      "how's my month?": 'como está meu mês?', 'Coach could not score right now.': 'O coach não conseguiu avaliar agora.',
      'Coach could not answer right now.': 'O coach não conseguiu responder agora.',
      // import modals
      'Bring statements in': 'Traga extratos', 'instantly': 'na hora', 'Move every sub over in': 'Traga todas as assinaturas em',
      'seconds': 'segundos', 'Log a purchase': 'Registre uma compra',
      'Drop a bank statement, portfolio screenshot, or any finance dashboard. Vitality reads the balances and stages them for review.':
        'Solte um extrato, um print da sua carteira ou de qualquer painel financeiro. O Vitality lê os saldos e prepara tudo para você revisar.',
      'Screenshot your Apple / Google Play / Netflix billing page, your bank’s recurring charges, or any subs dashboard.':
        'Tire um print da página de cobrança da Apple / Google Play / Netflix, das cobranças recorrentes do banco ou de qualquer painel de assinaturas.',
      'Snap a paper receipt, email confirmation, or order screenshot. It becomes an order, already deducted from the account you pick.':
        'Fotografe um recibo, um e-mail de confirmação ou um print do pedido. Vira um pedido, já descontado da conta que você escolher.',
      'Drop a screenshot': 'Solte um print', 'Drop a receipt': 'Solte um recibo',
      'or click to choose · PNG, JPEG, WebP up to 5MB': 'ou toque para escolher · PNG, JPEG, WebP até 5MB',
      'Sent straight to Anthropic from your browser using your own key. Never stored.': 'Enviado direto do seu navegador para a Anthropic com a sua própria chave. Nunca fica guardado.',
      'this usually takes a few seconds': 'isso costuma levar alguns segundos',
      'Couldn’t read': 'Não consegui ler', 'try another': 'tentar outra',
      'That image is over 5 MB. Try a smaller screenshot.': 'Essa imagem tem mais de 5 MB. Tente um print menor.',
      'No balances detected. Try a clearer screenshot showing account names + amounts.': 'Nenhum saldo encontrado. Tente um print mais nítido com os nomes das contas e os valores.',
      'No subscriptions detected. Try a clearer screenshot of a subs / billing page.': 'Nenhuma assinatura encontrada. Tente um print mais nítido da página de assinaturas / cobrança.',
      'No purchase detected. Make sure the receipt shows a merchant and a total.': 'Nenhuma compra encontrada. Confira se o recibo mostra a loja e o total.',
      'Could not read this image.': 'Não consegui ler esta imagem.',
      'Detected': 'Encontrei', 'Detected purchase': 'Compra encontrada', 'upload another': 'enviar outra',
      'bank': 'banco', 'stocks': 'ações', 'crypto': 'cripto', 'other': 'outros',
      '/ yr': '/ ano', '/ wk': '/ sem', 'Merchant': 'Loja', 'Paid from': 'Pago com', '·required': '·obrigatório',
      'Pick an account…': 'Escolha uma conta…', 'Receipt date:': 'Data do recibo:',
      // keys modal
      'API keys': 'Chaves de API', 'Power the': 'Ative os', 'AI features': 'recursos de IA',
      'This standalone has no server, so AI features call providers directly from your browser using keys you paste here. Keys are stored only in this browser (localStorage) — nowhere else.':
        'Esta página não tem servidor, então os recursos de IA chamam os provedores direto do seu navegador com as chaves que você colar aqui. As chaves ficam salvas só neste navegador (localStorage) — em nenhum outro lugar.',
      'Anthropic API key': 'Chave de API da Anthropic', '· powers coach + screenshot import': '· ativa o coach + a importação por print',
      'Get one at': 'Crie uma em', 'Finnhub API key': 'Chave de API da Finnhub', '· optional, live stock prices': '· opcional, preços de ações ao vivo',
      'optional — for live stock quotes': 'opcional — para cotações de ações ao vivo', 'Free key at': 'Chave grátis em',
      '. Crypto prices use CoinGecko (no key needed).': '. Os preços de cripto vêm da CoinGecko (sem chave).',
      'Save keys': 'Salvar chaves',
      'Note: a browser-exposed key can be read by anyone with access to this device. Use a key with limits you’re comfortable with, and remove it (clear the field + Save) when you’re done recording.':
        'Atenção: uma chave guardada no navegador pode ser lida por qualquer pessoa com acesso a este aparelho. Use uma chave com limites que você aceite e apague-a (limpe o campo + Salvar) quando terminar.',
      'AI import needs an Anthropic API key.': 'A importação com IA precisa de uma chave de API da Anthropic.',
      'Live stock prices need a Finnhub key (optional).': 'Os preços de ações ao vivo precisam de uma chave Finnhub (opcional).',
      // money in / out
      'Money in / out': 'Entradas e saídas', 'Money in': 'Entrou', 'Money out': 'Saiu',
      'Amount': 'Valor', 'From which bank…': 'De qual banco…', 'Into which bank…': 'Para qual banco…',
      'What for (e.g. Rent)': 'Pra quê (ex.: Aluguel)', 'From (e.g. Salary, Pix)': 'De onde (ex.: Salário, Pix)',
      '+ Log': '+ Registrar', '− Log': '− Registrar', 'Transfer in': 'Transferência recebida', 'Transfer out': 'Transferência enviada',
      'Currency of the transfer': 'Moeda da transferência', 'Date': 'Data',
      'Save changes': 'Salvar alterações', 'Cancel': 'Cancelar', 'Transfer to / from a Caixinha': 'Transferência para / de uma Caixinha',
      'Add a bank account below first, then log money coming in or going out of it.': 'Adicione uma conta bancária abaixo primeiro e depois registre o que entra e sai dela.',
      'Exchange rates are still loading. Try again in a second.': 'As cotações ainda estão carregando. Tente de novo em um segundo.',
      'Pick the bank account the money went into.': 'Escolha em qual conta o dinheiro caiu.',
      'Pick the bank account the money left.': 'Escolha de qual conta o dinheiro saiu.',
      // renda fixa
      'Fixed income': 'Renda fixa',
      'Name (e.g. Caixinha)': 'Nome (ex.: Caixinha)', '% CDI': '% CDI',
      '% of the CDI it pays (Nubank caixinhas: 115)': '% do CDI que rende (caixinhas do Nubank: 115)',
      'Amount (R$)': 'Valor (R$)', 'From bank (optional)': 'De qual banco (opcional)', 'To bank (optional)': 'Pra qual banco (opcional)',
      'Date of the deposit': 'Data da aplicação', '+ add CDB / caixinha': '+ adicionar CDB / caixinha',
      'Invested': 'Aplicado', 'Earned': 'Rendeu', 'Per day now': 'Por dia agora', 'Net if redeemed': 'Líquido no resgate',
      'After income tax (22.5% → 15% by time held) and IOF (first 30 days)': 'Depois do IR (22,5% → 15% conforme o prazo) e do IOF (primeiros 30 dias)',
      '+ Save': '+ Guardar', '− Redeem': '− Resgatar', 'Save': 'Guardar', 'Redeem': 'Resgatar'
    },
    patterns: [
      [/^Edit · (.*)$/, (m) => 'Editar · ' + m[1]],
      [/^Delete "(.*)"\? The bank balance goes back to what it was without it\.$/, (m) => 'Excluir "' + m[1] + '"? O saldo do banco volta ao que era sem ele.'],
      // net worth
      [/^(Bank|Fixed income|Stocks|Crypto|Other): /, (m) => m.input.replace(/\b(Bank|Fixed income|Stocks|Crypto|Other): /g, (x, c) => TYPE[c] + ': ')],
      [/^(\d+(?:\.\d+)?)% CDI$/, (m) => m[1] + '% do CDI'],
      [/^CDI today (\S+)% a\.a\. · Banco Central(.*)$/, (m) => 'CDI hoje ' + m[1].replace('.', ',') + '% a.a. · Banco Central' + m[2].replace('estimate', 'estimativa')],
      [/^Amount \(max (.+)\)$/, (m) => 'Valor (máx. ' + m[1] + ')'],
      [/^You receive (.+) after (.+) in taxes \(IR\/IOF\)\.$/, (m) => 'Você recebe ' + m[1] + ' depois de ' + m[2] + ' de impostos (IR/IOF).'],
      [/^Balance of (.+) right after this$/, (m) => 'Saldo de ' + m[1] + ' logo depois disso'],
      [/^Delete "(.+)"\? Its history goes too\.$/, (m) => 'Excluir "' + m[1] + '"? O histórico vai junto.'],
      [/^Assets (.+)$/, (m) => 'Ativos ' + m[1]],
      [/^Debt −(.+)$/, (m) => 'Dívida −' + m[1]],
      [/^(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (\d{4})$/, (m) => MON3[m[1]] + ' ' + m[2]],
      [/^(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (\d{1,2})$/, (m) => m[2] + ' ' + MON3[m[1]]],
      [/^(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec) (\d{1,2})$/, (m) => m[2] + ' ' + MON3[m[1].charAt(0).toUpperCase() + m[1].slice(1)]],
      [/^(\d+)% of your (.+) goal — click to edit$/, (m) => m[1] + '% da sua meta de ' + m[2] + ' — toque para editar'],
      [/^(\d+(?:\.\d+)?) sh$/, (m) => m[1] + ' cotas'],
      [/^(Bank|Fixed income|Stocks|Crypto|Debt|Other) · (add|edit|delete|money in|money out|saved|redeemed)$/, (m) => TYPE[m[1]] + ' · ' + KIND[m[2]]],
      // subs
      [/^(\d+) subs?$/, (m) => m[1] + (m[1] === '1' ? ' assinatura' : ' assinaturas')],
      [/^· (.+) \/ yr$/, (m) => '· ' + m[1] + ' / ano'],
      [/^free trial ends (today|tomorrow|in (\d+) days)$/, (m) => 'teste grátis termina ' + (m[1] === 'today' ? 'hoje' : m[1] === 'tomorrow' ? 'amanhã' : 'em ' + m[2] + ' dias')],
      [/^went up (.+) →$/, (m) => 'subiu de ' + m[1] + ' →'],
      [/^↻ renews (?:(past|today|tomorrow|in (\d+)d) · )?(.+)$/, (m, h) => '↻ renova ' + (m[1] ? rel(m[1], m[2]) + ' · ' : '') + h.usDate(m[3])],
      [/^Amount \((\S+)\)$/, (m) => 'Valor (' + m[1] + ')'],
      [/^Cost \((\S+)\)$/, (m) => 'Custo (' + m[1] + ')'],
      // orders
      [/^(January|February|March|April|May|June|July|August|September|October|November|December) spending$/, (m) => 'Gastos de ' + MONTH[m[1]].toLowerCase()],
      [/^([↑↓]) (\d+)% vs last mo$/, (m) => m[1] + ' ' + m[2] + '% vs mês passado'],
      [/^\+(.+) in$/, (m) => '+' + m[1] + ' entrou'],
      [/^−(.+) out$/, (m) => '−' + m[1] + ' saiu'],
      [/^net ([+−])(.+)$/, (m) => 'saldo ' + m[1] + m[2]],
      [/^· (kept|over) (\d+)%$/, (m) => '· ' + (m[1] === 'kept' ? 'guardou' : 'passou') + ' ' + m[2] + '%'],
      [/^(.+) over budget$/, (m) => m[1] + ' acima do orçamento'],
      [/^(.+) left this month$/, (m) => 'sobram ' + m[1] + ' este mês'],
      [/^(.+) budget · edit$/, (m) => 'orçamento de ' + m[1] + ' · editar'],
      [/^bought (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (\d+)$/, (m) => 'comprado em ' + m[2] + ' ' + MON3[m[1]]],
      [/^arrives (today|tomorrow) · (.+)$/, (m, h) => 'chega ' + (m[1] === 'today' ? 'hoje' : 'amanhã') + ' · ' + h.usDate(m[2])],
      [/^(\d+)d late · (.+)$/, (m, h) => m[1] + 'd de atraso · ' + h.usDate(m[2])],
      [/^in (\d+)d · (.+)$/, (m, h) => 'em ' + m[1] + 'd · ' + h.usDate(m[2])],
      // coach + modals
      [/^Reading your (statement|subscriptions|receipt)$/, (m) => 'Lendo ' + DOC[m[1]]],
      [/^(accounts?) ·$/, (m) => (m[1] === 'account' ? 'conta ·' : 'contas ·')],
      [/^(subscriptions?)( ·)?$/, (m) => (m[1] === 'subscription' ? 'assinatura' : 'assinaturas') + (m[2] || '')],
      [/^Converting to (\S+) at live rates on import$/, (m) => 'Convertendo para ' + m[1] + ' com a cotação atual ao importar'],
      [/^Converted to (\S+) at live rates$/, (m) => 'Convertido para ' + m[1] + ' com a cotação atual'],
      [/^(\d+) negative\/credit balances? skipped$/, (m) => m[1] + (m[1] === '1' ? ' saldo negativo ignorado' : ' saldos negativos ignorados')],
      [/^Add (\d+) to net worth →$/, (m) => 'Adicionar ' + m[1] + ' ao patrimônio →'],
      [/^Add (\d+) subscriptions? →$/, (m) => 'Adicionar ' + m[1] + (m[1] === '1' ? ' assinatura →' : ' assinaturas →')],
      [/^Cost · (\S+)$/, (m) => 'Custo · ' + m[1]],
      [/^(\d+)d late$/, (m) => m[1] + 'd de atraso']
    ],
    // the user's own names
    skip: '.accountRowName,.activityName,.subRowName,.ordName,.wishRowName,.tickerItemName,.billName,.alertName,.importRowName,.donutLeg span:nth-child(2)'
  });
})();
