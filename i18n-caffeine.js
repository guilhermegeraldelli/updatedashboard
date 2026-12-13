// Portuguese (pt-BR) word list for caffeine.html. Loaded before i18n.js.
(function () {
  // "7:30 PM" -> "19:30"
  const T = '(\\d{1,2}:\\d{2} (?:AM|PM))';
  const t24 = (s) => { const m = s.match(/^(\d{1,2}):(\d{2}) (AM|PM)$/); if (!m) return s; let h = +m[1] % 12; if (m[3] === 'PM') h += 12; return h + ':' + m[2]; };
  const CAT = { Coffee: 'Café', Espresso: 'Espresso', Tea: 'Chá', Energy: 'Energético', Soda: 'Refrigerante', Supplement: 'Suplemento', Other: 'Outro', Custom: 'Personalizado' };
  const re = (s) => new RegExp('^' + s.replace(/\{T\}/g, T) + '$');
  (window.DASH_I18N = window.DASH_I18N || []).push({
    exact: {
      'Caffeine · Dashboard': 'Cafeína · Painel', 'Caffeine': 'Cafeína',
      'Your Day': 'Seu dia', 'Energy': 'Energia', 'Right now': 'Agora',
      'Hover / drag the curve': 'Passe o dedo / arraste na curva',
      "Your predicted energy, hour by hour — built from your caffeine, your body clock, and how long you've been awake.":
        'Sua energia prevista, hora a hora — calculada a partir da sua cafeína, do seu relógio biológico e de quanto tempo você está acordado.',
      'LINE': 'LINHA', 'BARS': 'BARRAS', 'STACK': 'EMPILHADO',
      'Peak focus': 'Pico de foco', 'Predicted crash': 'Queda prevista', 'Last coffee by': 'Último café até',
      'none soon': 'nenhuma em breve',
      'Smart Timing': 'Horários inteligentes', 'Most productive': 'Mais produtivo', "You'll crash": 'Você vai cair',
      'Coffee cutoff': 'Limite do café', 'Today': 'Hoje',
      "You haven't logged anything today.": 'Você ainda não registrou nada hoje.',
      'Log a Drink': 'Registrar uma bebida', 'Add': 'Adicionar', 'Logged Today': 'Registrado hoje',
      'Search a drink… (coffee, monster, matcha…)': 'Busque uma bebida… (café, monster, matcha…)',
      'Custom drink name': 'Nome da bebida personalizada', 'Delete': 'Excluir',
      'Peak': 'Pico', 'High': 'Alta', 'Steady': 'Estável', 'Dip': 'Queda', 'Low': 'Baixa',
      'Log a drink to see your curve.': 'Registre uma bebida para ver sua curva.',
      'No crash': 'Sem queda', 'No steep drop predicted in the next several hours.': 'Nenhuma queda forte prevista nas próximas horas.',
      'Drink a glass of water per caffeinated drink — dehydration mimics and worsens the crash.':
        'Beba um copo de água para cada bebida com cafeína — a desidratação imita e piora a queda.',
      "⚠️ That's over your limit for today — ease off the caffeine.": '⚠️ Isso passou do seu limite de hoje — pegue leve na cafeína.',
      'Using the 400 mg/day ceiling — add your weight in Settings for a personalized target.':
        'Usando o teto de 400 mg/dia — adicione seu peso em Configurações para uma meta personalizada.',
      'No drinks logged today — search one above to start tracking.': 'Nenhuma bebida registrada hoje — busque uma acima para começar.',
      'No match — add it as a custom drink below.': 'Nada encontrado — adicione como bebida personalizada abaixo.',
      // drinks
      'Brewed coffee (8 oz)': 'Café coado (8 oz)', 'Brewed coffee (12 oz)': 'Café coado (12 oz)', 'Brewed coffee (16 oz)': 'Café coado (16 oz)',
      'Large drip coffee (20 oz)': 'Café coado grande (20 oz)', 'Cold brew (16 oz)': 'Cold brew (16 oz)', 'Nitro cold brew (16 oz)': 'Cold brew nitro (16 oz)',
      'Instant coffee (8 oz)': 'Café solúvel (8 oz)', 'Decaf coffee (8 oz)': 'Café descafeinado (8 oz)',
      'Espresso (1 shot)': 'Espresso (1 dose)', 'Double espresso (2 shots)': 'Espresso duplo (2 doses)',
      'Latte (1 shot)': 'Latte (1 dose)', 'Latte, large (2 shots)': 'Latte grande (2 doses)', 'Cappuccino (1 shot)': 'Cappuccino (1 dose)',
      'Americano (2 shots)': 'Americano (2 doses)', 'Flat white (2 shots)': 'Flat white (2 doses)', 'Mocha (2 shots)': 'Mocha (2 doses)',
      'Macchiato (1 shot)': 'Macchiato (1 dose)', 'Starbucks grande Pike': 'Starbucks grande Pike', 'Starbucks grande Blonde': 'Starbucks grande Blonde',
      'Dunkin medium coffee': 'Café médio Dunkin', 'Black tea (8 oz)': 'Chá preto (8 oz)', 'Green tea (8 oz)': 'Chá verde (8 oz)',
      'Matcha (1 tsp)': 'Matcha (1 colher de chá)', 'Oolong tea (8 oz)': 'Chá oolong (8 oz)', 'White tea (8 oz)': 'Chá branco (8 oz)',
      'Chai latte (8 oz)': 'Chai latte (8 oz)', 'Yerba mate (8 oz)': 'Erva-mate (8 oz)', 'Iced tea (16 oz)': 'Chá gelado (16 oz)',
      'Herbal / rooibos tea': 'Chá de ervas / rooibos', 'Pre-workout (1 scoop)': 'Pré-treino (1 dose)',
      'Caffeine pill (200 mg)': 'Cápsula de cafeína (200 mg)', 'Caffeine pill (100 mg)': 'Cápsula de cafeína (100 mg)',
      'Dark chocolate (1 oz)': 'Chocolate amargo (1 oz)', 'Milk chocolate (1 oz)': 'Chocolate ao leite (1 oz)', 'Hot chocolate (8 oz)': 'Chocolate quente (8 oz)',
      'Barq\'s Root Beer (12 oz)': 'Barq\'s Root Beer (12 oz)', 'Mtn Dew Kickstart': 'Mtn Dew Kickstart',
      // peak redesign
      'Source': 'Fonte', 'Manual': 'Manual', 'Apple Watch': 'Apple Watch', 'Live': 'Agora', 'Recovery': 'Recuperação',
      'Sleep debt': 'Dívida de sono', 'Active': 'Ativa', 'Bed': 'Dormir', 'Wake': 'Acordar',
      "Today's energy curve": 'Sua curva de energia hoje',
      'Your predicted score, hour by hour. Hover or drag the curve. Red = a caffeine crash.': 'Sua pontuação prevista, hora a hora. Passe o dedo ou arraste na curva. Vermelho = queda da cafeína.',
      'How do you feel right now?': 'Como você está se sentindo agora?',
      "WHOOP isn't connected yet — connect it on the Health page. Using your manual times for now.": 'O WHOOP ainda não está conectado — conecte na página Saúde. Usando seus horários manuais por enquanto.',
      'Loading your WHOOP sleep and recovery…': 'Carregando seu sono e recuperação do WHOOP…',
      "A web page can't read Apple Health directly — copy your bed time, wake time and HRV from the Health app on your iPhone.": 'Uma página web não consegue ler o Apple Saúde direto — copie seu horário de dormir, de acordar e a VFC do app Saúde no iPhone.',
      'Exhausted': 'Exausto', 'Okay': 'Ok', 'Good': 'Bem', 'Wired': 'Elétrico'
    },
    patterns: [
      [re('Currently building a more detailed analysis · (\\d+)/30 days'), (m) => 'Montando uma análise mais detalhada · ' + m[1] + '/30 dias'],
      [re('{T}'), (m) => t24(m[1])],
      [re('at {T}'), (m) => 'às ' + t24(m[1])],
      [re('~{T}'), (m) => '~' + t24(m[1])],
      [re('{T}–{T}'), (m) => t24(m[1]) + '–' + t24(m[2])],
      [re('Energy ~(\\d+)/100 · window {T}–{T}'), (m) => 'Energia ~' + m[1] + '/100 · janela ' + t24(m[2]) + '–' + t24(m[3])],
      [re('Drops toward ~(\\d+)/100 — plan lighter work then\\.'), (m) => 'Cai para ~' + m[1] + '/100 — planeje tarefas mais leves nesse horário.'],
      [re('Last coffee to keep <30 mg by your {T} bedtime\\.'), (m) => 'Último café para ter <30 mg na hora de dormir (' + t24(m[1]) + ').'],
      [re('Front-load it\\. Caffeine works best 30–90 min after waking — aim your first cup near {T}\\.'), (m) =>
        'Tome cedo. A cafeína funciona melhor 30–90 min depois de acordar — mire a primeira xícara perto das ' + t24(m[1]) + '.'],
      [re("It's past your coffee cutoff \\({T}\\)\\. More caffeine now will likely cost you sleep tonight\\."), (m) =>
        'Já passou do seu limite do café (' + t24(m[1]) + '). Mais cafeína agora provavelmente vai custar seu sono esta noite.'],
      [re('You can still have coffee until ~{T} without wrecking your {T} bedtime\\.'), (m) =>
        'Você ainda pode tomar café até ~' + t24(m[1]) + ' sem atrapalhar seu sono das ' + t24(m[2]) + '.'],
      [re("~(\\d+) mg will still be active at bedtime — that's enough to delay deep sleep\\. Ease off\\."), (m) =>
        '~' + m[1] + ' mg ainda estarão ativos na hora de dormir — o suficiente para atrasar o sono profundo. Pegue leve.'],
      [re("Beat the {T} dip with 10 min of daylight \\+ water instead of another coffee — you'll avoid stacking a late crash\\."), (m) =>
        'Vença a queda das ' + t24(m[1]) + ' com 10 min de luz do dia + água em vez de outro café — você evita acumular uma queda mais tarde.'],
      [re("WHOOP recovery is (\\d+)% — low\\. Caffeine masks fatigue but won't repay sleep debt; keep today under (\\d+) mg\\."), (m) =>
        'Recuperação WHOOP em ' + m[1] + '% — baixa. A cafeína mascara o cansaço, mas não paga a dívida de sono; fique abaixo de ' + m[2] + ' mg hoje.'],
      [re('(\\d+) mg active now'), (m) => m[1] + ' mg ativos agora'],
      [re('Getting up there\\. (\\d+) mg until your ceiling\\.'), (m) => 'Está chegando perto. Faltam ' + m[1] + ' mg para o seu teto.'],
      [re("You're in a good range — (\\d+) mg under your target\\."), (m) => 'Você está numa boa faixa — ' + m[1] + ' mg abaixo da sua meta.'],
      [re('Target ~(\\d+) mg \\(3 mg/kg for (\\d+) kg\\)\\. Ceiling (\\d+) mg\\.'), (m) => 'Meta ~' + m[1] + ' mg (3 mg/kg para ' + m[2] + ' kg). Teto ' + m[3] + ' mg.'],
      [re('WHOOP recovery (\\d+)%( — limit pulled back to (\\d+) mg)?\\.'), (m) => 'Recuperação WHOOP ' + m[1] + '%' + (m[2] ? ' — limite reduzido para ' + m[3] + ' mg' : '') + '.'],
      [re('Peaks {T}'), (m) => 'Pico ' + t24(m[1])],
      [re('Half gone {T}'), (m) => 'Metade saiu ' + t24(m[1])],
      [re('Cleared {T}'), (m) => 'Eliminado ' + t24(m[1])],
      [/^· (\w+)$/, (m) => (CAT[m[1]] ? '· ' + CAT[m[1]] : null)]
    ]
  });
})();
