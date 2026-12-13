// Design labs (Graph / Schedule / Text / Peak Ring Lab, Rowan4 kit demo, page template) — pt-BR. Load BEFORE i18n.js.
// Example commands keep their English keywords (hard, easy, big gap…) because the schedule parser reads them.
(window.DASH_I18N = window.DASH_I18N || []).push({
  exact: {
    // lab nav + shared controls
    'Text': 'Texto', 'Graph': 'Gráfico', 'Schedule': 'Agenda', 'Color': 'Cor', 'Speed': 'Velocidade', 'Font': 'Fonte',
    'Replay all ⟳': 'Repetir tudo ⟳', 'replay ⟳': 'repetir ⟳', '↻ Replay all': '↻ Repetir tudo', '↻ replay': '↻ repetir',
    'copy': 'copiar', '⧉ copy': '⧉ copiar', '✓ copied': '✓ copiado', 'Copy this design:': 'Copie este design:',
    'mint': 'menta', 'amber': 'âmbar', 'coral': 'coral', 'sky': 'céu', 'violet': 'violeta', 'white': 'branco',
    'Mint': 'Menta', 'Cyan': 'Ciano', 'Violet': 'Violeta', 'Amber': 'Âmbar', 'Rose': 'Rosa', 'White': 'Branco', 'custom color': 'cor personalizada',
    'Import a creator theme': 'Importar tema de criador', 'Serif': 'Serifada', 'Sans': 'Sem serifa',

    // Graph Lab
    'Graph Lab': 'Graph Lab', 'Animate': 'Animação', 'Draw on': 'Desenhar', 'Wipe L→R': 'Varrer E→D', 'Rise up': 'Subir', 'Fade in': 'Aparecer',
    'Readiness (24h)': 'Prontidão (24h)', 'Wave': 'Onda', 'Growth': 'Crescimento', 'Volatile': 'Volátil',
    'Backdrop': 'Fundo', 'None': 'Nenhum', 'Particles': 'Partículas', 'Mountains': 'Montanhas', 'Stars + shooting': 'Estrelas + cadentes',
    'Grid': 'Grade', 'Dots': 'Pontos', 'Line': 'Linha', 'smooth': 'suave', 'Tilt': 'Inclinação', 'parallax': 'parallax',
    'height→color': 'altura→cor', 'High': 'Alto', 'Low': 'Baixo',
    '01 · area + line': '01 · área + linha', '02 · line only (glow)': '02 · só linha (brilho)', '03 · soft gradient': '03 · degradê suave',
    '04 · stepped area': '04 · área em degraus', '05 · bars': '05 · barras', '06 · dotted line': '06 · linha pontilhada',
    '07 · neon ribbon': '07 · fita neon', '08 · mirror reflect': '08 · reflexo espelhado', '09 · axis + markers': '09 · eixo + marcadores',
    '10 · sparkline': '10 · minigráfico', '11 · gradient stroke': '11 · traço em degradê', '12 · dots + line glow': '12 · pontos + linha com brilho',
    'Dashboard Backgrounds': 'Fundos do painel',
    '10 animated backgrounds for the whole Peak dashboard. Click a tile (or "copy"), then paste the code into Peak → "Import a creator theme".':
      '10 fundos animados para o painel inteiro do Peak. Clique num bloco (ou em "copiar") e cole o código no Peak → "Importar tema de criador".',
    'Starfield': 'Campo estelar', 'Nebula': 'Nebulosa', 'Synthwave': 'Synthwave', 'Plasma': 'Plasma', 'Mesh': 'Malha',
    'Rain': 'Chuva', 'Orbs': 'Orbes', 'Waves': 'Ondas', 'Embers': 'Brasas', 'Aurora': 'Aurora',

    // Schedule Lab
    'Schedule Lab': 'Schedule Lab', '⬇ Download': '⬇ Baixar', 'Copy config': 'Copiar configuração', '🎨 Copy theme code': '🎨 Copiar código do tema',
    'Send to Peak →': 'Enviar para o Peak →',
    'Download this Schedule Lab as a single file you can open on any computer': 'Baixe este Schedule Lab como um arquivo único que abre em qualquer computador',
    'Copy this style as JSON': 'Copiar este estilo como JSON',
    'Copy a share code your Patreon subscribers paste into their own Peak (graph color + background + card style + tasks)':
      'Copiar um código que seus apoiadores do Patreon colam no próprio Peak (cor do gráfico + fundo + estilo dos cartões + tarefas)',
    'Send this exact style to your own Peak tracker (same browser)': 'Enviar este estilo exato para o seu Peak (mesmo navegador)',
    'Movable — click to lock at this time': 'Móvel — clique para fixar neste horário',
    'Homework': 'Lição de casa', 'Wind down': 'Desacelerar',
    "Today's plan": 'Plano de hoje', 'Card style': 'Estilo do cartão', 'Glass': 'Vidro', 'Minimal': 'Minimalista', 'Solid': 'Sólido', 'Neon': 'Neon',
    'Band fill': 'Preenchimento da faixa', 'Gradient': 'Degradê', 'Outline': 'Contorno', 'Card color from': 'Cor do cartão vem de',
    'Auto (unique)': 'Automática (única)', 'Difficulty': 'Dificuldade', 'Per task': 'Por tarefa', 'Accent': 'Destaque', 'Readiness': 'Prontidão',
    'Background': 'Fundo', 'Difficulty colors': 'Cores da dificuldade', 'easy': 'leve', 'med': 'médio', 'hard': 'pesado',
    'Fill opacity': 'Opacidade do preenchimento', 'Corner radius': 'Arredondamento', 'Pill style': 'Estilo do bloco', 'Pill position': 'Posição do bloco',
    'Top': 'Topo', 'Middle': 'Meio', 'Bottom': 'Base', 'side borders': 'bordas laterais', 'show icon': 'mostrar ícone', 'show duration': 'mostrar duração',
    'now marker': 'marcador de agora', 'Now': 'Agora', 'Bedtime': 'Hora de dormir', 'value-colored curve': 'curva colorida pelo valor',
    'Tasks': 'Tarefas', 'Locked at a fixed time': 'Fixado num horário', 'Movable — drag on the graph': 'Móvel — arraste no gráfico',
    '+ add task': '+ adicionar tarefa', 'Schedule UI': 'Interface da agenda',
    'e.g. school 8-2, gym 1930 hard, gap claude': 'ex.: escola 8-2, academia 1930 hard, gap claude',
    '+ ADD': '+ ADICIONAR',
    'fixed task = give a time (9-11) · “big gap claude” fills your whole free day · “small gap email” fills only short windows · gaps never touch sleep · easy/med/hard = color · loose tasks auto-place at the best energy window on your curve':
      'tarefa fixa = informe um horário (9-11) · “big gap claude” ocupa todo o seu tempo livre · “small gap email” ocupa só as janelas curtas · os intervalos nunca invadem o sono · easy/med/hard (leve/médio/pesado) = cor · tarefas sem horário vão sozinhas para a melhor janela de energia da sua curva',
    'Try a prompt →': 'Experimente um comando →',
    '○ Free time': '○ Tempo livre', 'Nothing scheduled': 'Nada agendado', 'until bedtime': 'até a hora de dormir',
    'Schedule UI style': 'Estilo da agenda', 'Default': 'Padrão', 'Bold': 'Forte', 'Input bar': 'Barra de texto', 'Filled': 'Preenchida',
    'Chip style': 'Estilo das etiquetas', 'Accent bar': 'Barra de destaque', 'Dot': 'Ponto', 'Fill': 'Preenchido', 'Border': 'Borda',
    'Free-time card': 'Cartão de tempo livre', 'Peak badge': 'Selo do pico', 'Pill': 'Pílula', 'Chip entrance': 'Entrada das etiquetas',
    'Pop': 'Pop', 'Slide': 'Deslizar', 'Fade': 'Esmaecer', 'Bounce': 'Quicar', 'Flip': 'Virar', 'Pop speed': 'Velocidade do pop',
    'Replay pop ⟳': 'Repetir pop ⟳', 'row dividers': 'divisórias entre linhas', 'show times': 'mostrar horários',
    'No tasks — type a prompt above ↑': 'Nenhuma tarefa — digite um comando acima ↑',
    'Fit to schedule': 'Encaixar na agenda', 'Override': 'Sobrepor', 'Gap': 'Intervalo', 'Task': 'Tarefa', 'Enter': 'Entrar',
    '⚠ no gap there (tasks touch/overlap)': '⚠ não há intervalo aí (as tarefas se encostam/sobrepõem)',
    '✓ Sent your whole schedule + style to Peak — open Peak & refresh': '✓ Agenda + estilo enviados ao Peak — abra o Peak e atualize a página',
    'Could not save — storage blocked': 'Não foi possível salvar — armazenamento bloqueado',
    '✓ Full schedule + style copied (JSON)': '✓ Agenda completa + estilo copiados (JSON)', 'Copy the full schedule + style:': 'Copie a agenda completa + estilo:',
    'Copy your theme code (share on Patreon):': 'Copie o código do seu tema (compartilhe no Patreon):',
    '✓ Downloaded schedule-lab.html — double-click it to open': '✓ schedule-lab.html baixado — clique duas vezes para abrir',

    // Text Lab
    'Text Lab': 'Text Lab', 'type the title / tile text…': 'digite o título / texto do bloco…',
    '01 · fade up': '01 · surgir subindo', '02 · word stagger': '02 · palavra por palavra', '03 · char stagger': '03 · letra por letra',
    '04 · mask reveal': '04 · revelar com máscara', '05 · blur in': '05 · desfoque', '06 · tracking settle': '06 · espaçamento assentando',
    '07 · shine sweep': '07 · brilho passando', '08 · char glow': '08 · letras brilhando', '09 · 3D flip up': '09 · giro 3D',
    '10 · cinematic rise': '10 · subida cinematográfica', '11 · typewriter': '11 · máquina de escrever', '12 · scramble decode': '12 · decodificar embaralhado',

    // Peak Ring Lab
    'Peak Ring Lab': 'Peak Ring Lab', 'Animation': 'Animação', 'Sweep': 'Varredura', 'Count-up': 'Contagem', 'Pulse': 'Pulso', 'Spring': 'Mola',
    'Thickness': 'Espessura', 'Toggles': 'Opções', 'Glow': 'Brilho', 'Track': 'Trilho', 'Label': 'Rótulo', 'Replay on change': 'Repetir ao mudar',
    'Ten rings, one peak score.': 'Dez anéis, uma pontuação de pico.',
    'Each card is a distinct take on the circular peak tracker. Drive them all from the top bar, then tell Claude “card N, do X” to refine one. ↻ replays · ⧉ copies a config code.':
      'Cada cartão é uma versão diferente do medidor circular de pico. Controle todos pela barra de cima e depois peça ao Claude “cartão N, faça X” para refinar um. ↻ repete · ⧉ copia um código de configuração.',
    'Classic': 'Clássico', 'Single solid arc · count-up': 'Arco sólido único · contagem', 'Gradient Sweep': 'Varredura em degradê',
    'Two-tone stroke gradient': 'Traço em degradê de dois tons', 'Dotted Ticks': 'Marcas pontilhadas', '40 marks fill round the dial': '40 marcas preenchem o mostrador',
    'Dual Ring': 'Anel duplo', 'Outer + counter-rotating inner': 'Externo + interno girando ao contrário', 'Glow Pulse': 'Pulso de brilho',
    'Breathing halo behind the arc': 'Halo que “respira” atrás do arco', 'Gauge': 'Medidor', '270° open-bottom dial w/ end ticks': 'Mostrador de 270° aberto embaixo, com marcas nas pontas',
    'Thin bright line, deep track': 'Linha fina e brilhante, trilho escuro', 'Stepped': 'Em degraus', '12 chunky segments, battery-style': '12 segmentos grossos, estilo bateria',
    'Liquid Fill': 'Preenchimento líquido', 'Wave rises inside the ring': 'Uma onda sobe dentro do anel', 'Orbit': 'Órbita', 'Travelling comet leaves a trail': 'Um cometa viaja e deixa um rastro',

    // Rowan4 kit demo
    'Your dashboard': 'Seu painel', 'Welcome back,': 'Bem-vindo de volta,', 'Train': 'Treino', 'Fuel': 'Nutrição',
    'Macros, weight, water, supplements': 'Macros, peso, água, suplementos', 'Daily readiness': 'Prontidão diária', 'Mind': 'Mente',
    'Mentor, goals': 'Mentor, metas', 'Brand': 'Marca', 'Archetype, clipping, socials': 'Arquétipo, cortes, redes sociais',
    'Net worth, subscriptions': 'Patrimônio, assinaturas', 'Candlesticks': 'Candles',

    // page template
    'New Page': 'Nova página', 'one-line tagline': 'slogan de uma linha', '← Dashboard': '← Painel', 'Example card': 'Cartão de exemplo',
    'Replace this with your content — it already matches the suite.': 'Troque isto pelo seu conteúdo — já segue o visual do resto do painel.',
    'your metric': 'sua métrica', 'Buttons': 'Botões', 'The standard button styles:': 'Os estilos de botão padrão:', 'Primary': 'Principal', 'Ghost': 'Fantasma'
  },
  tpl: {
    '{n} scheduled · view against your curve': '{n} agendados · ver na sua curva',
    'Locked at {t} — click to unlock & drag': 'Fixado em {t} — clique para soltar e arrastar',
    '{a} → {b}': '{a} → {b}',
    'peak {n}': 'pico {n}',
    '— type a task ("fill" = whole gap · "sleep 2h" = sized)': '— digite uma tarefa ("fill" = intervalo inteiro · "sleep 2h" = com duração)',
    'card_{n} · {x}': 'cartão_{n} · {x}'
  }
});
