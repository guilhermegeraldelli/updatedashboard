// Nova showcase pages (ai-mentor.html, ai-avatar-2.html) — pt-BR. Load BEFORE i18n.js.
// Code (class names, Nova.setExpression(...), CSS vars) is never translated.
(window.DASH_I18N = window.DASH_I18N || []).push({
  exact: {
    // nav + header
    '← Dashboard': '← Painel', 'Chat Box Lab': 'Lab do chat', 'Cozy Loader': 'Carregador aconchegante', '▶ Auto-tour': '▶ Tour automático',
    '⬇ Copy everything': '⬇ Copiar tudo', 'AI MENTOR ·': 'MENTORA IA ·', 'AVATAR ·': 'AVATAR ·', 'Avatar + Animations': 'Avatar + animações',
    'Variants': 'Variações', 'Behaviors': 'Comportamentos',
    'Nebula': 'Nebulosa', 'Mint': 'Menta', 'Ember': 'Brasa', 'Ocean': 'Oceano', 'Rose': 'Rosa', 'Gold': 'Ouro', 'Mono': 'Mono',
    'your ai mentor': 'sua mentora de IA', 'your companion': 'sua companheira', 'Copied': 'Copiado', 'Copy CSS': 'Copiar CSS', 'Copy code': 'Copiar código',

    // 3D avatar prompt
    '↑ Prompt that built the 3D avatar': '↑ Prompt que criou o avatar 3D',
    '"Build me a 3D AI companion called': '"Crie uma companheira de IA em 3D chamada',
    "using Three.js — an iridescent glass octahedron floating in dark cosmic space. It should slowly rotate and 'breathe', follow the cursor, blink, and show emotions on a glowing face. No rings or wireframe borders — just the crystal, a soft inner glow, and a halo of drifting particles. Light it cyan → violet → pink, and put a serif italic 'Nova' name label with a 'your companion' role underneath. Expose a small JS API so the rest of the page can change its expression.\"":
      "usando Three.js — um octaedro de vidro iridescente flutuando no espaço escuro. Ele deve girar devagar e 'respirar', seguir o cursor, piscar e mostrar emoções num rosto brilhante. Sem anéis nem bordas de wireframe — só o cristal, um brilho interno suave e um halo de partículas flutuando. Ilumine em ciano → violeta → rosa e coloque o nome 'Nova' em serifa itálica com a legenda 'sua companheira' embaixo. Exponha uma pequena API em JS para o resto da página poder mudar a expressão dela.\"",
    'Core ideas in the prompt': 'Ideias principais do prompt', 'Crystal core': 'Núcleo de cristal',
    'in a physical glass material (transmission + iridescence) over a PMREM cyan→violet→pink environment.': 'num material de vidro físico (transmissão + iridescência) sobre um ambiente PMREM ciano→violeta→rosa.',
    'Alive idle': 'Viva mesmo parada',
    '— continuous slow rotation, a sine-wave "breathe" scale, and cursor-follow tilt (no user input required to feel living).':
      '— rotação lenta e contínua, uma escala que "respira" em onda senoidal e inclinação que segue o cursor (parece viva sem ninguém mexer).',
    'Expressive face': 'Rosto expressivo',
    '— eyes/mouth drawn to a canvas texture, random blinking, and a "pop" bounce whenever the expression changes.':
      '— olhos/boca desenhados numa textura de canvas, piscadas aleatórias e um pulinho "pop" sempre que a expressão muda.',
    'No borders': 'Sem bordas',
    '— rings & wireframe removed on purpose; only an additive inner glow sphere + a 70-point particle halo for atmosphere.':
      '— anéis e wireframe removidos de propósito; só uma esfera de brilho interno + um halo de 70 partículas para dar clima.',
    'Public hook': 'Gancho público', 'so the animation kit, expression picker, and chat lab can all drive the same face.': 'para que o kit de animações, o seletor de expressões e o lab do chat controlem o mesmo rosto.',

    // animation kit
    'Animation kit': 'Kit de animações', 'Click a tile to': 'Clique num bloco para', 'play it on Nova': 'tocar na Nova', '↑ · hit': '↑ · toque em',
    'copy ⧉': 'copiar ⧉', 'to grab the CSS for your dashboard.': 'para pegar o CSS para o seu painel.', 'Play all 15 animations': 'Tocar as 15 animações',
    'Float': 'Flutuar', 'Pulse': 'Pulsar', 'Spin': 'Girar', 'Wobble': 'Balançar', 'Glow': 'Brilhar', 'Bounce': 'Quicar', 'Shimmer': 'Cintilar', 'Flip': 'Virar',
    'Tilt 3D': 'Inclinar 3D', 'Heartbeat': 'Batimento', 'Jelly': 'Gelatina', 'Drift': 'Deriva', 'Swing': 'Pêndulo', 'Pop in': 'Surgir', 'Ripple': 'Ondulação',
    '↑ Prompt that built the animation kit': '↑ Prompt que criou o kit de animações', '"Make a gallery of': '"Faça uma galeria de',
    '15 ready-to-use, pure-CSS animations': '15 animações prontas, só com CSS',
    'for an avatar — float, pulse, spin, wobble, glow, bounce, shimmer, flip, 3D tilt, heartbeat, jelly, drift, swing, pop-in and ripple. Show each one in a clickable card with a small live preview. Clicking the card should':
      'para um avatar — flutuar, pulsar, girar, balançar, brilhar, quicar, cintilar, virar, inclinar em 3D, batimento, gelatina, deriva, pêndulo, surgir e ondulação. Mostre cada uma num cartão clicável com uma pequena prévia ao vivo. Clicar no cartão deve',
    'play that animation on the real Nova above': 'tocar essa animação na Nova de verdade lá em cima',
    ", and a 'copy' chip should copy the exact, self-contained CSS to the clipboard with a little toast confirmation.\"":
      ", e um botão 'copiar' deve copiar o CSS exato e independente para a área de transferência, com um aviso rápido de confirmação.\"",
    '15 named @keyframes': '15 @keyframes com nome', '— each one self-contained and paste-anywhere; the snippet you copy': '— cada um independente e pronto para colar em qualquer lugar; o trecho que você copia',
    'is': 'é', 'what runs the preview (same class names → no drift).': 'o que roda a prévia (mesmos nomes de classe → nada fica diferente).',
    'Two click targets per tile': 'Dois alvos de clique por bloco', '— body = "play on Nova", copy chip = "copy CSS" (': '— corpo = "tocar na Nova", botão = "copiar CSS" (',
    "so they don't fire together).": 'para não dispararem juntos).', 'Play on the live avatar': 'Tocar no avatar ao vivo',
    '— swap the CSS class onto the avatar wrapper over the running 3D idle, then auto-reset to calm after ~6s.': '— troca a classe CSS no contêiner do avatar por cima da animação 3D parada e volta ao normal depois de ~6s.',
    'Clipboard + toast': 'Área de transferência + aviso', 'with a textarea fallback, and a transient "Copied" toast for feedback.': 'com um textarea de reserva e um aviso "Copiado" rápido como retorno.',

    // expressions
    'Eye expressions': 'Expressões dos olhos',
    'Click an expression to play it on Nova ↑ — happy, sad, symbols. In the Chat Lab, Nova reacts with these when you send a prompt.':
      'Clique numa expressão para tocar na Nova ↑ — feliz, triste, símbolos. No Lab do chat, a Nova reage com elas quando você manda uma mensagem.',
    'Play every expression': 'Tocar todas as expressões', 'Neutral': 'Neutra', 'Happy': 'Feliz', 'Sad': 'Triste', 'Surprised': 'Surpresa', 'Thinking': 'Pensando',
    'Sleepy': 'Com sono', 'Wink': 'Piscadinha', 'Love': 'Apaixonada', 'Star-eyed': 'Olhos de estrela',
    '↑ Prompt that built the expression picker': '↑ Prompt que criou o seletor de expressões', '"Give Nova a face with': '"Dê à Nova um rosto com',
    '9 expressions': '9 expressões',
    "— neutral, happy, sad, surprised, thinking, sleepy, wink, love (heart eyes) and star-eyed. Each is just a few canvas strokes (arcs for eyes, a mouth, or a drawn heart/star symbol). Clicking an expression plays it on Nova for a few seconds then settles back to neutral. The 'copy' chip should hand over the":
      "— neutra, feliz, triste, surpresa, pensando, com sono, piscadinha, apaixonada (olhos de coração) e olhos de estrela. Cada uma é só alguns traços no canvas (arcos para os olhos, uma boca ou um coração/estrela desenhado). Clicar numa expressão toca ela na Nova por alguns segundos e depois volta ao neutro. O botão 'copiar' deve entregar o",
    'to drive it from any app —': 'para controlar de qualquer app —',
    "— with a worked example that shows 'thinking' while calling the model, then happy/sad based on the reply.\"": "— com um exemplo pronto que mostra 'pensando' enquanto chama o modelo e depois feliz/triste conforme a resposta.\"",
    'Expression table': 'Tabela de expressões', '— one': '— um único mapa',
    'map says how each face draws (eye shape + optional mouth + optional heart/star symbol).': 'diz como cada rosto é desenhado (formato dos olhos + boca opcional + coração/estrela opcional).',
    'Hold-then-return': 'Segura e volta', '— expressions auto-revert to neutral after their hold time; blinking is suppressed while a symbol face shows.':
      '— as expressões voltam sozinhas ao neutro depois do tempo definido; ela não pisca enquanto mostra um símbolo.',
    'Copy = real integration': 'Copiar = integração de verdade', "— the snippet isn't decorative; it's the actual API call pattern (": '— o trecho não é enfeite; é o padrão real de chamada da API (',
    'Shared face': 'Rosto compartilhado', '— same': '— a mesma função', "the Chat Lab calls, so a reply's mood lights up Nova live.": 'que o Lab do chat chama, então o humor de cada resposta aparece na Nova ao vivo.',

    // variants + behaviors (avatar page)
    'Nova — Variants': 'Nova — Variações', 'five shapes · five sizes · look through them': 'cinco formas · cinco tamanhos · veja todas',
    'Octahedron · classic': 'Octaedro · clássico', 'Orbit': 'Órbita', 'Icosahedron · large': 'Icosaedro · grande', 'Spark': 'Faísca', 'Tetrahedron · small': 'Tetraedro · pequeno',
    'Gem': 'Joia', 'Dodecahedron · faceted': 'Dodecaedro · lapidado', 'Cube': 'Cubo', 'Crystal cube · compact': 'Cubo de cristal · compacto',
    'Nova — Behaviors': 'Nova — Comportamentos', 'eye animations · reminder bubbles · idle sleep & wake': 'animações dos olhos · balões de lembrete · dormir e acordar quando parada',
    'Eye animations': 'Animações dos olhos', "Drive Nova's gaze and eye expressions directly — she eases back to neutral after a few seconds.": 'Controle o olhar e as expressões da Nova direto — ela volta ao neutro depois de alguns segundos.',
    '◀ Glance': '◀ Olhar', 'Glance ▶': 'Olhar ▶', '▲ Up': '▲ Cima', '▼ Down': '▼ Baixo', 'Wide': 'Arregalada', 'Heart': 'Coração', 'Star': 'Estrela',
    'Reminder bubbles': 'Balões de lembrete', 'Pop a speech bubble — a friendly nudge to drink water or chase a goal you set. Nova reacts to each one.':
      'Mostre um balão de fala — um empurrãozinho para beber água ou correr atrás de uma meta. A Nova reage a cada um.',
    '💧 Water': '💧 Água', '🎯 Goal': '🎯 Meta', '🧘 Stretch': '🧘 Alongar', '🍎 Log food': '🍎 Registrar comida', '🌙 Sleep': '🌙 Dormir',
    '▶ Auto reminders': '▶ Lembretes automáticos', 'Type your own reminder…': 'Digite seu próprio lembrete…', 'Remind': 'Lembrar',
    'Idle · sleep & wake': 'Parada · dormir e acordar', 'Leave the mouse still and Nova drifts off to sleep — closed eyes, a slow droop, drifting': 'Deixe o mouse parado e a Nova pega no sono — olhos fechados, uma caída lenta e',
    "'s. Move the mouse and she wakes with a little pop.": ' flutuando. Mexa o mouse e ela acorda com um pulinho.', '💤 Sleep now': '💤 Dormir agora', '☀️ Wake up': '☀️ Acordar',

    // chat box lab
    'Chat box lab': 'Lab do chat', 'Type below — your companion looks when you ask and talks when it answers. Restyle it on the right →':
      'Digite abaixo — sua companheira olha quando você pergunta e fala quando responde. Mude o estilo à direita →',
    'sad': 'triste', 'Ask your coach': 'Pergunte à sua coach', 'enough protein today?': 'comi proteína suficiente hoje?', 'Echo': 'Echo',
    'Not even close yet. You are at': 'Nem perto ainda. Você está em', 'out of 195g, so you have got a big gap to close. Still early though — plenty of time to': 'de 195g, então ainda falta bastante. Mas ainda é cedo — dá tempo de sobra para',
    'stack it up': 'compensar', 'what should I eat tonight?': 'o que eu janto hoje?', 'how am I tracking?': 'como estou indo?', 'ask your coach…': 'pergunte à sua coach…',
    'Accent color': 'Cor de destaque', 'Bubble design': 'Estilo do balão', 'glass': 'vidro', 'solid': 'sólido', 'outline': 'contorno', 'Corner radius': 'Arredondamento',
    'Thinking animation': 'Animação de “pensando”', 'dots': 'pontos', 'bars': 'barras', 'pulse': 'pulso', 'shimmer': 'brilho', 'Text reveal': 'Revelação do texto',
    'fade': 'esmaecer', 'rise': 'subir', 'typewriter': 'máquina de escrever', 'Companion': 'Companheira', 'on': 'ligada', 'off': 'desligada',
    'Preview reaction ▷': 'Ver reação ▷', 'Copy this chat box CSS ⧉': 'Copiar o CSS deste chat ⧉', '↑ Prompt that built the chat box lab': '↑ Prompt que criou o lab do chat',
    '"Build a live,': '"Crie uma caixa de chat de coach de IA', 'restyleable AI coach chat box': 'ao vivo e personalizável', '. The user types, a': '. O usuário digita, um',
    'thinking indicator': 'indicador de “pensando”', 'shows, then the reply': 'aparece, e depois a resposta', 'reveals with animation': 'surge com animação',
    '. A side panel changes it live: accent color, bubble design (': '. Um painel lateral muda tudo ao vivo: cor de destaque, estilo do balão (',
    'glass / solid / outline / glow': 'vidro / sólido / contorno / brilho', '), corner radius, thinking style (': '), arredondamento, estilo do “pensando” (',
    'dots / bars / pulse / shimmer': 'pontos / barras / pulso / brilho', ') and text reveal (': ') e revelação do texto (', 'fade / rise / typewriter': 'esmaecer / subir / máquina de escrever',
    "). A 'copy' button exports the chat-box CSS baked with whatever's currently selected — and Nova reacts with a face that matches each reply's mood.\"":
      "). Um botão 'copiar' exporta o CSS do chat com tudo o que estiver selecionado — e a Nova reage com um rosto que combina com o humor de cada resposta.\"",
    'CSS variables = single source of truth': 'Variáveis CSS = uma única fonte da verdade', '— every option writes a custom prop on': '— cada opção grava uma propriedade customizada em',
    ', so the live box and the exported snippet are the same thing.': ', então a caixa ao vivo e o trecho exportado são a mesma coisa.',
    'Two-step message': 'Mensagem em duas etapas',
    '— thinking bubble first, then swap to the answer with the chosen reveal (fade/rise/typewriter, the last typed char-by-char in JS).':
      '— primeiro o balão de “pensando”, depois a resposta com a revelação escolhida (esmaecer/subir/máquina de escrever, esta última letra por letra em JS).',
    'Mix-and-match': 'Combine à vontade', '— 4 skins × 4 thinking × 3 reveals × accent swatches + radius slider, all toggling instantly.':
      '— 4 visuais × 4 “pensando” × 3 revelações × cores de destaque + controle de arredondamento, tudo mudando na hora.',
    'Mood-linked avatar': 'Avatar ligado ao humor', '— canned replies carry a mood tag that calls': '— as respostas prontas levam uma etiqueta de humor que chama',
    "so the crystal's face answers too.": 'para o rosto do cristal responder também.',

    // cozy loader lab
    'Cozy loader lab': 'Lab do carregador aconchegante',
    'The playful "pop" loader from the app. Edit the tone, tag, title & lines → it rotates live. Copy it when it feels right.':
      'O carregador divertido "pop" do app. Edite o tom, a etiqueta, o título e as frases → muda ao vivo. Copie quando ficar do seu jeito.',
    'Analyzing your meal…': 'Analisando sua refeição…', 'Fuel fact': 'Curiosidade nutricional', 'Chicken and black coffee is a': 'Frango e café preto é um começo',
    'clean': 'limpo', ', no-nonsense start.': ', sem enrolação.', 'Title (optional)': 'Título (opcional)', 'Rotating tags — one per line': 'Etiquetas que alternam — uma por linha',
    'Lines — "text | highlighted phrase" per line': 'Frases — "texto | trecho em destaque" por linha', 'Tone': 'Tom', 'mint': 'menta', 'blue': 'azul', 'amber': 'âmbar',
    'violet': 'violeta', 'rose': 'rosa', 'Speed (ms between swaps)': 'Velocidade (ms entre trocas)', 'Parts': 'Partes', 'shimmer bar': 'barra de brilho', 'thumbnail': 'miniatura',
    'Copy this loader (HTML + CSS) ⧉': 'Copiar este carregador (HTML + CSS) ⧉', '↑ Prompt that built the cozy loader lab': '↑ Prompt que criou o lab do carregador',
    "\"Port the app's playful '": "\"Leve o cartão de carregamento divertido '", 'pop / cozy': 'pop / aconchegante', "' loading card into an editable lab. A little tag": "' do app para um lab editável. Uma etiquetinha",
    'bounces in': 'entra quicando', ', a line': ', uma frase', 'springs up': 'sobe com efeito de mola', 'with one phrase highlighted, dots pulse, a shimmer bar slides, and the whole card': 'com um trecho em destaque, pontos pulsam, uma barra de brilho desliza e o cartão inteiro',
    'tints to a tone': 'ganha a cor de um tom', '. Let me edit the title, the rotating tags, and the lines (written as': '. Quero editar o título, as etiquetas que alternam e as frases (escritas como',
    "'text | highlighted phrase'": "'texto | trecho em destaque'", '), pick a tone (': '), escolher um tom (', 'mint / blue / amber / violet / rose': 'menta / azul / âmbar / violeta / rosa',
    '), set the rotation speed, and toggle the shimmer bar, dots and thumbnail. Copy should export a fully self-contained': '), definir a velocidade e ligar/desligar a barra de brilho, os pontos e a miniatura. Copiar deve exportar um carregador',
    'HTML + CSS + JS': 'HTML + CSS + JS', 'loader."': 'totalmente independente."',
    'Spring personality': 'Personalidade de mola', '— overshoot': '— o exagero do', 'easing on the tag pop and line rise is what makes it read "cozy" instead of clinical.': 'na entrada da etiqueta e na subida da frase é o que deixa tudo "aconchegante" em vez de frio.',
    'Tone via CSS vars': 'Tom por variáveis CSS', 'trio recolors border, tag, highlight, dots and shimmer at once; swapping tone is one variable change.': 'é um trio que muda a cor da borda, etiqueta, destaque, pontos e brilho de uma vez; trocar o tom é mudar uma variável.',
    'Content you type rotates live': 'O que você digita alterna ao vivo', '— lines parse on the': '— as frases são divididas no',
    'to wrap the highlight; tags + lines cycle on an interval at the chosen speed.': 'para marcar o destaque; etiquetas + frases alternam na velocidade escolhida.',
    'Self-contained export': 'Exportação independente', '— the copy emits standalone HTML/CSS/JS (only the toggled-on parts), plus a': '— a cópia gera HTML/CSS/JS independente (só as partes ligadas), além de uma alternativa para',
    'fallback.': '.',
    '■ Stop tour': '■ Parar tour', '⏸ Auto reminders': '⏸ Lembretes automáticos', 'the whole kit — paste into one .html file': 'o kit inteiro — cole num único arquivo .html',
    'Nova is asleep 💤 — move your mouse to wake her': 'A Nova está dormindo 💤 — mexa o mouse para acordá-la',
    'Time to drink water — stay hydrated!': 'Hora de beber água — mantenha-se hidratado!', "Your goal today: 30 min workout. You've got this.": 'Sua meta hoje: 30 min de treino. Você consegue.',
    'Stand up and stretch for a minute.': 'Levante e alongue por um minuto.', "Don't forget to log your lunch.": 'Não esqueça de registrar seu almoço.',
    'Wind down soon — aim for 8 hours of sleep tonight.': 'Comece a desacelerar — busque 8 horas de sono hoje.',
    'Solid question. A plate with': 'Boa pergunta. Um prato com', 'some color': 'cores variadas', 'usually has some balance too.': 'costuma ser equilibrado também.',
    'Good instinct. Lock in protein first, then fill the rest with whatever keeps you': 'Boa intuição. Garanta a proteína primeiro e complete com o que te deixa',
    'full and moving': 'satisfeito e com energia', 'You are': 'Você está em', '— keep the momentum and do not overthink the next meal.': '— mantenha o ritmo e não complique a próxima refeição.',
    'Hot take': 'Opinião sincera', 'Did you know': 'Você sabia?', 'A plate with': 'Um prato com', '27g of protein out of the gate is a': '27g de proteína logo de cara é uma',
    'solid foundation.': 'base sólida.', 'play on Nova': 'tocar na Nova', 'copy CSS': 'copiar CSS'
  },
  tpl: {
    'Idle {a}s — sleeps at 6.0s': 'Parada {a}s — dorme em 6,0s',
    'Idle {a}s — sleeps at {b}s': 'Parada {a}s — dorme em {b}s'
  }
});
