// Portuguese (pt-BR) translation for the dashboard (core list: Health + Gym; pages add their own lists).
// Follows the EN | PT switch on the Home page. English every time you open the
// dashboard: PT lasts for that visit only (sessionStorage 'dash_lang').
// It translates on-screen text as each page renders it, plus placeholders,
// tooltips and pop-up messages. Text the user typed (supplement names,
// exercise names, notes) is never changed.
(function () {
  'use strict';
  let LANG = 'en';
  try { LANG = sessionStorage.getItem('dash_lang') === 'pt' ? 'pt' : 'en'; } catch (e) {}
  // the old saved choice (it also synced between devices) is no longer used
  try { if (localStorage.getItem('dash_lang') != null) localStorage.removeItem('dash_lang'); } catch (e) {}
  window.dashLang = LANG;
  window.dashTr = function (s) { return s; };

  /* ---------------- EN | PT switch (same as the Home page) ---------------- */
  const swCss = document.createElement('style');
  swCss.textContent = `
.lang-switch{flex:none;display:inline-flex;padding:3px;gap:2px;cursor:pointer;margin-left:auto;color:inherit;
  background:rgba(127,127,127,.10);border:1px solid rgba(127,127,127,.28);border-radius:999px;
  font:700 12px/1 ui-monospace,"SF Mono",Menlo,Consolas,monospace;letter-spacing:.08em;-webkit-tap-highlight-color:transparent}
.lang-switch span{padding:9px 12px;border-radius:999px;color:inherit;opacity:.55;transition:background .15s,color .15s,opacity .15s}
.lang-switch span.is-on{opacity:1;background:#FAFAFA;color:#0A0A0B;box-shadow:0 0 0 1px rgba(0,0,0,.12)}
.lang-switch:hover span:not(.is-on){opacity:.9}
.lang-switch-float{position:fixed;top:calc(env(safe-area-inset-top,0px) + 12px);right:12px;z-index:9999;margin:0;color:#FAFAFA;
  background:rgba(10,10,14,.72);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px)}
.lang-switch:focus-visible{outline:2px solid #fff;outline-offset:2px}
.lang-switch-row{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:10px}
.lang-switch-row .po-day-pill{margin-bottom:0}
.section-title .lang-switch{letter-spacing:.08em}`;
  document.head.appendChild(swCss);

  function makeSwitch() {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'lang-switch';
    b.setAttribute('aria-label', 'Switch language / Mudar idioma');
    b.innerHTML = '<span data-l="en">EN</span><span data-l="pt">PT</span>';
    b.querySelectorAll('span').forEach(s => s.classList.toggle('is-on', s.dataset.l === LANG));
    b.addEventListener('click', () => {
      try { sessionStorage.setItem('dash_lang', LANG === 'pt' ? 'en' : 'pt'); } catch (e) {}
      location.reload();
    });
    return b;
  }
  function placeSwitch() {
    if (document.querySelector('.lang-switch')) return;
    if (document.readyState === 'loading' || !document.body) return; // wait until the page is parsed
    // Standard page header (pagehead.css): first in the controls group, like Finance
    const phc = document.querySelector('.ph-controls');
    if (phc) { phc.insertBefore(makeSwitch(), phc.firstChild); return; }
    // Hub: start of the header controls (theme · profile · gear)
    const hub = document.querySelector('.headerControls');
    if (hub) { hub.insertBefore(makeSwitch(), hub.firstChild); return; }
    // Nova Studio: in the sticky tab bar, just left of "Copy everything"
    const copyAll = document.getElementById('copyAll');
    if (copyAll) { const sw = makeSwitch(); sw.style.margin = '0 2px 0 0'; copyAll.before(sw); return; }
    // Every other page: beside its Back / Dashboard link
    const back = document.querySelector('a.back, a.backLink, a.en-back, a[href="index.html"]');
    if (back && back.parentNode) {
      const ps = getComputedStyle(back.parentNode);
      if (ps.display.indexOf('flex') > -1 && ps.flexDirection.indexOf('column') !== 0) {
        const sw = makeSwitch(); sw.style.marginLeft = '8px'; back.after(sw); return;   // already in a row
      }
      const row = document.createElement('div');                                        // give it a row
      row.className = 'lang-switch-row';
      row.style.marginBottom = getComputedStyle(back).marginBottom;
      back.parentNode.insertBefore(row, back);
      back.style.marginBottom = '0';
      row.append(back, makeSwitch());
      return;
    }
    // No Back link (labs, demos): small floating switch, top-right
    const sw = makeSwitch(); sw.classList.add('lang-switch-float'); document.body.appendChild(sw);
  }
  // The bars are injected (and Finance re-renders) after load, so keep trying
  // until the switch is on the page, and put it back if a re-render removes it.
  let placing = false;
  function ensureSwitch() {
    if (placing || document.querySelector('.lang-switch')) return;
    placing = true;
    try { placeSwitch(); } finally { placing = false; }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ensureSwitch);
  else ensureSwitch();
  window.addEventListener('load', ensureSwitch);
  let swQueued = false;
  new MutationObserver(() => {
    if (swQueued) return;
    swQueued = true;
    requestAnimationFrame(() => { swQueued = false; ensureSwitch(); });
  }).observe(document.documentElement, { childList: true, subtree: true });

  if (LANG !== 'pt') return;
  document.documentElement.lang = 'pt-BR';

  /* ---------------- word lists ---------------- */
  const DOW = { SUN: 'DOM', MON: 'SEG', TUE: 'TER', WED: 'QUA', THU: 'QUI', FRI: 'SEX', SAT: 'SÁB' };
  const MON = { JAN: 'JAN', FEB: 'FEV', MAR: 'MAR', APR: 'ABR', MAY: 'MAI', JUN: 'JUN', JUL: 'JUL', AUG: 'AGO', SEP: 'SET', OCT: 'OUT', NOV: 'NOV', DEC: 'DEZ' };
  const cap = (s) => s.charAt(0) + s.slice(1).toLowerCase();
  const dow = (s) => DOW[s.toUpperCase()] || s;
  const mon = (s) => MON[s.toUpperCase()] || s;
  const WIN = { morning: 'manhã', lunch: 'almoço', evening: 'noite', anytime: 'qualquer hora' };
  const WIN_DOSE = { morning: 'da manhã', lunch: 'do almoço', evening: 'da noite', anytime: '' };
  const UNIT_PL = { bottles: 'garrafas', glasses: 'copos', oz: 'oz', ml: 'ml' };

  /* ---------------- exact strings ---------------- */
  const EXACT = {
    // standard page headers (pagehead.css) — titles + subtitles used across the suite
    "Gym": "Academia", "Progressive overload coach": "Treino de sobrecarga progressiva",
    "Goals": "Metas", "Goals · to-do · streaks": "Metas · tarefas · sequências",
    "Creator": "Criador", "Schedule · accounts · analytics": "Agenda · contas · métricas",
    "Progress": "Progresso", "weight log · progress photos": "registro de peso · fotos de progresso",
    "Water": "Água", "Daily hydration · personal target": "Hidratação diária · meta pessoal",
    "Fitness Band": "Pulseira Fitness", "Recovery · sleep · strain · HRV": "Recuperação · sono · esforço · VFC",
    "recovery · sleep · strain · trends": "recuperação · sono · esforço · tendências",
    "Supplements": "Suplementos", "Daily stack · resets at 6 AM": "Stack diário · reinicia às 6h",
    "Stimulants": "Estimulantes", "caffeine · peak & crash timing": "cafeína · horário do pico e da queda",
    "Recovery": "Recuperação", "readiness · sleep · trends": "prontidão · sono · tendências",
    "onset · peak · comedown · clearance": "início · pico · queda · eliminação",
    "Macros": "Macros", "protein · carbs · fat": "proteína · carboidratos · gordura",
    "Enhancers": "Suplementação", "supplements · stimulants · meds — one stack": "suplementos · estimulantes · remédios — um só stack",
    "Food & Water": "Comida e Água", "hydration target · daily macros": "meta de hidratação · macros do dia",
    "Dashboard": "Painel",
    "Mentor": "Mentor", "Nova · live chat + cozy thinking": "Nova · chat ao vivo + pensamento aconchegante",
    "AI Mentor": "Mentor IA", "Nova · 3D avatar + animation kit": "Nova · avatar 3D + kit de animações",
    "Peak": "Peak", "Daily readiness · energy curve": "Prontidão diária · curva de energia",
    // page titles
    'Health': 'Saúde',
    'Progressive Overload Coach': 'Treino de Sobrecarga Progressiva',

    // ===== Health: WHOOP =====
    'Not connected': 'Não conectado',
    'Link your account to see live recovery, sleep, and strain.': 'Conecte sua conta para ver recuperação, sono e esforço ao vivo.',
    'Connect WHOOP': 'Conectar WHOOP',
    'live': 'ao vivo',
    'Refresh': 'Atualizar',
    'recovery': 'recuperação',
    'Go hard today': 'Pegue pesado hoje',
    'Moderate — listen to body': 'Moderado — ouça seu corpo',
    'Recover today': 'Recupere-se hoje',
    'Sleep stages': 'Fases do sono',
    'Deep': 'Profundo', 'Light': 'Leve', 'Awake': 'Acordado',
    'Sleep': 'Sono', 'Strain': 'Esforço', 'HRV': 'VFC', 'RHR': 'FCR', 'Steps': 'Passos', 'today so far': 'hoje até agora',
    'Skin temp': 'Temp. da pele', 'Blood O₂': 'O₂ no sangue', 'Resp rate': 'Freq. respiratória',
    'Good': 'Bom', 'Watch': 'Atenção', 'High / Low': 'Alto / Baixo',
    "Today's call": 'Recomendação de hoje',
    'GREEN': 'VERDE', 'YELLOW': 'AMARELO', 'RED': 'VERMELHO',
    "Push hard today. Body's primed — go for the PR, do the harder workout, take on the heavy task.":
      'Pegue pesado hoje. O corpo está pronto — busque o recorde, faça o treino mais difícil, encare a tarefa pesada.',
    "Moderate day. Train, but don't max out. Stick to planned volume, skip the max effort sets.":
      'Dia moderado. Treine, mas sem ir ao máximo. Mantenha o volume planejado e pule as séries de esforço máximo.',
    'Recover. Body is asking for rest — light movement, walk, mobility, sleep early.':
      'Recupere-se. O corpo está pedindo descanso — movimento leve, caminhada, mobilidade, durma cedo.',
    'Disconnect': 'Desconectar',

    // ===== Health: supplements =====
    'Daily Stack': 'Suplementos do dia',
    'Daily stack': 'Suplementos do dia',
    'STACK': 'SUPLEM.',
    'All caught up — keep it rolling': 'Tudo em dia — continue assim',
    'Tap each as you take it': 'Toque em cada um ao tomar',
    'Add to stack': 'Adicionar suplemento',
    'Name (e.g. B-complex)': 'Nome (ex.: complexo B)',
    'Dose (e.g. 1 cap)': 'Dose (ex.: 1 cápsula)',
    'Morning': 'Manhã', 'Lunch': 'Almoço', 'Evening': 'Noite', 'Anytime': 'Qualquer hora',
    '7–10 AM': '7h–10h', '12–2 PM': '12h–14h', '9–11 PM': '21h–23h', 'No fixed window': 'Sem horário fixo',
    '+ Add': '+ Adicionar',
    '// editable template · all data stays in your browser': '// modelo editável · todos os dados ficam no seu navegador',
    'not ordered': 'não comprado',
    '↓ Running low': '↓ Acabando',
    'Mark taken': 'Marcar como tomado',
    'No items yet — add one below to start your stack.': 'Nenhum item ainda — adicione um abaixo para montar sua lista.',

    // supplement database: names
    'Creatine monohydrate': 'Creatina monoidratada', 'Beta-alanine': 'Beta-alanina', 'L-citrulline': 'L-citrulina',
    'Casein protein': 'Caseína', 'L-carnitine': 'L-carnitina', 'Acetyl-L-carnitine': 'Acetil-L-carnitina',
    'Glutamine': 'Glutamina', 'Vitamin D3': 'Vitamina D3', 'Vitamin K2 (MK-7)': 'Vitamina K2 (MK-7)',
    'Vitamin C': 'Vitamina C', 'Vitamin B12': 'Vitamina B12', 'B-complex': 'Complexo B', 'Vitamin A': 'Vitamina A',
    'Vitamin E': 'Vitamina E', 'Folate': 'Folato', 'Biotin': 'Biotina', 'Multivitamin': 'Multivitamínico',
    'Magnesium glycinate': 'Glicinato de magnésio', 'Magnesium L-threonate': 'L-treonato de magnésio',
    'Magnesium citrate': 'Citrato de magnésio', 'Zinc': 'Zinco', 'Iron': 'Ferro', 'Calcium': 'Cálcio',
    'Selenium': 'Selênio', 'Iodine': 'Iodo', 'Omega-3 (Fish oil)': 'Ômega-3 (óleo de peixe)', 'Krill oil': 'Óleo de krill',
    'MCT oil': 'Óleo TCM', 'Flaxseed oil': 'Óleo de linhaça', 'L-theanine': 'L-teanina', 'Caffeine': 'Cafeína',
    "Lion's mane": 'Juba-de-leão', 'Phosphatidylserine': 'Fosfatidilserina', 'Melatonin': 'Melatonina', 'Glycine': 'Glicina',
    'Apigenin': 'Apigenina', 'L-tryptophan': 'L-triptofano', 'Valerian root': 'Raiz de valeriana', 'Probiotics': 'Probióticos',
    'Quercetin': 'Quercetina', 'Curcumin': 'Curcumina', 'Alpha lipoic acid': 'Ácido alfa-lipoico', 'Glutathione': 'Glutationa',
    'Astaxanthin': 'Astaxantina', 'Berberine': 'Berberina', 'Milk thistle': 'Cardo-mariano', 'Pregnenolone': 'Pregnenolona',
    'Maca root': 'Maca peruana', 'Collagen peptides': 'Colágeno hidrolisado', 'Glucosamine': 'Glucosamina',
    'Chondroitin': 'Condroitina', 'Hyaluronic acid': 'Ácido hialurônico',

    // supplement database: doses
    '1 cap': '1 cápsula', '1 serving': '1 porção', '1–2 tbsp': '1–2 colheres de sopa',
    '144mg elemental': '144mg elementar', '10–50 billion CFU': '10–50 bilhões de UFC',

    // supplement database: notes
    'Daily — consistency matters more than timing': 'Diário — constância importa mais que o horário',
    'Pre-workout — split doses to avoid tingles': 'Pré-treino — divida as doses para evitar formigamento',
    '~30 min pre-workout for pump': '~30 min antes do treino para o pump',
    'Around workout window': 'Perto do horário do treino',
    'Post-workout or to hit daily target': 'Pós-treino ou para bater a meta diária',
    'Before bed for slow overnight aminos': 'Antes de dormir, para aminoácidos lentos durante a noite',
    'With carbs for best uptake': 'Com carboidratos para melhor absorção',
    'Cognitive variant — crosses BBB': 'Versão cognitiva — atravessa a barreira hematoencefálica',
    'Split 3x daily — muscle preservation': 'Divida em 3x ao dia — preservação muscular',
    'Recovery — post-workout or before bed': 'Recuperação — pós-treino ou antes de dormir',
    'Fat-soluble — take with biggest meal': 'Lipossolúvel — tome com a maior refeição',
    'Pairs with D3 — same meal': 'Combina com D3 — mesma refeição',
    'Water-soluble — split if over 500mg': 'Hidrossolúvel — divida se passar de 500mg',
    'Methylcobalamin form preferred': 'Prefira a forma metilcobalamina',
    'All B vitamins — energy': 'Todas as vitaminas B — energia',
    'Fat-soluble — with fat': 'Lipossolúvel — com gordura',
    'Methylfolate preferred': 'Prefira metilfolato',
    'Hair, skin, nails': 'Cabelo, pele e unhas',
    'Take with food': 'Tome com comida',
    '30–60 min before bed — sleep helper': '30–60 min antes de dormir — ajuda no sono',
    'Also supports digestion': 'Também ajuda na digestão',
    'With food — not with calcium or iron': 'Com comida — não junto com cálcio ou ferro',
    'Empty stomach with vit C': 'Em jejum, com vitamina C',
    'With food — not with iron': 'Com comida — não junto com ferro',
    'Thyroid + antioxidant': 'Tireoide + antioxidante',
    'Thyroid support': 'Suporte à tireoide',
    'With biggest fatty meal': 'Com a refeição mais gordurosa',
    'More absorbable than fish oil': 'Absorvido melhor que óleo de peixe',
    'Fast energy — start low': 'Energia rápida — comece com pouco',
    'Plant omega-3 — with food': 'Ômega-3 vegetal — com comida',
    'Stacks with caffeine 2:1': 'Combina com cafeína na proporção 2:1',
    'Stack with L-theanine for cleaner focus': 'Combine com L-teanina para um foco mais limpo',
    'Adaptogen — energy and stress': 'Adaptógeno — energia e estresse',
    'Cognitive support — daily': 'Suporte cognitivo — diário',
    'With fat — long-term memory': 'Com gordura — memória de longo prazo',
    'Circulation and cognition': 'Circulação e cognição',
    'Choline — focus and learning': 'Colina — foco e aprendizado',
    'Cortisol regulation': 'Regulação do cortisol',
    'Glutathione precursor — split doses': 'Precursor da glutationa — divida as doses',
    '30–60 min before bed — start low': '30–60 min antes de dormir — comece com pouco',
    'Body temp drop = better sleep onset': 'Queda da temperatura corporal = adormecer mais fácil',
    'From chamomile — before bed': 'Da camomila — antes de dormir',
    'KSM-66 form — stress and cortisol': 'Forma KSM-66 — estresse e cortisol',
    'Serotonin precursor — sleep onset': 'Precursor da serotonina — ajuda a adormecer',
    'Calming — before bed': 'Calmante — antes de dormir',
    'Sleep onset support': 'Ajuda a adormecer',
    'Empty stomach or with food': 'Em jejum ou com comida',
    'Pairs well with vitamin C': 'Combina bem com vitamina C',
    'With black pepper + fat': 'Com pimenta-do-reino + gordura',
    'With fat for absorption': 'Com gordura para absorção',
    'Fat-soluble — with biggest meal': 'Lipossolúvel — com a maior refeição',
    'Empty stomach for absorption': 'Em jejum para melhor absorção',
    'Liposomal form for absorption': 'Forma lipossomal para melhor absorção',
    'Fat-soluble — with fatty meal': 'Lipossolúvel — com refeição gordurosa',
    'Before meals — glucose support': 'Antes das refeições — controle da glicose',
    'Silymarin — liver support': 'Silimarina — suporte ao fígado',
    'Algae — protein and antioxidants': 'Alga — proteína e antioxidantes',
    'Algae — detox support': 'Alga — suporte à desintoxicação',
    'Cycle 8 weeks on/off': 'Ciclo de 8 semanas com/sem',
    'Hormonal — consult doctor': 'Hormonal — consulte um médico',
    'Libido and energy': 'Libido e energia',
    'Adaptogen — energy and libido': 'Adaptógeno — energia e libido',
    'With vitamin C for synthesis': 'Com vitamina C para a síntese',
    'With food': 'Com comida',
    'Often paired with glucosamine': 'Costuma ser combinado com glucosamina',
    'Joint support': 'Suporte às articulações',
    'Skin and joint hydration': 'Hidratação da pele e das articulações',
    'Energy and endurance': 'Energia e resistência',
    'Calming adaptogen': 'Adaptógeno calmante',
    'Antioxidant and immune': 'Antioxidante e imunidade',

    // ===== Health: water =====
    'Water Coach': 'Controle de água',
    'WATER': 'ÁGUA',
    'healthy zone': 'zona ideal',
    'Undo last': 'Desfazer último',
    'Start the day — first one in.': 'Comece o dia — beba o primeiro.',
    'Behind pace — drink one in the next hour.': 'Abaixo do ritmo — beba mais um na próxima hora.',
    '✓ Target hit — top up if you train this evening.': '✓ Meta atingida — beba mais se for treinar à noite.',
    'Strong — way past target.': 'Excelente — bem acima da meta.',
    'Why this target?': 'Por que essa meta?',
    '+ Sex / age adjustment': '+ Ajuste por sexo / idade',
    'Daily target': 'Meta diária',
    'LAST 14 DAYS': 'ÚLTIMOS 14 DIAS',
    'No logs yet.': 'Nenhum registro ainda.',
    'Settings': 'Configurações',
    'Profile': 'Perfil',
    'Weight': 'Peso',
    'Weight unit': 'Unidade de peso',
    'Age': 'Idade',
    'Sex': 'Sexo',
    'Male': 'Masculino', 'Female': 'Feminino', 'Other': 'Outro',
    'Activity (training hours per week)': 'Atividade (horas de treino por semana)',
    'Display': 'Exibição',
    'Show water as': 'Mostrar água em',
    'Bottles': 'Garrafas', 'Glasses': 'Copos',
    'Bottle size (ml)': 'Tamanho da garrafa (ml)',
    'Glass size (ml)': 'Tamanho do copo (ml)',
    'Average caffeine per day (mg)': 'Média de cafeína por dia (mg)',
    '~1 cup of coffee = 95mg · espresso shot = 75mg · energy drink = 160mg. Above 200mg/day starts to add a small water requirement.':
      '~1 xícara de café = 95mg · 1 dose de espresso = 75mg · energético = 160mg. Acima de 200mg/dia, a necessidade de água aumenta um pouco.',
    'Stimulants & meds': 'Estimulantes e remédios',
    'Search to add': 'Pesquise para adicionar',
    'Type a name (Adderall, Concerta, Lithium…)': 'Digite um nome (Venvanse, Concerta, Lítio…)',
    'Each substance bumps your daily water target. Includes ADHD stims, diuretics, decongestants, nicotine, alcohol, and a few others.':
      'Cada substância aumenta sua meta diária de água. Inclui estimulantes para TDAH, diuréticos, descongestionantes, nicotina, álcool e alguns outros.',
    'Data': 'Dados',
    'Export JSON': 'Exportar JSON',
    'Import JSON': 'Importar JSON',
    'Reset all': 'Apagar tudo',
    'Done': 'Concluído',
    'No substances added.': 'Nenhuma substância adicionada.',
    'Remove': 'Remover',
    'No matches': 'Nenhum resultado',
    'Try a different name or category': 'Tente outro nome ou categoria',
    'Already added — edit the dose below.': 'Já adicionado — edite a dose abaixo.',
    'Replace ALL current data with the imported file?': 'Substituir TODOS os dados atuais pelo arquivo importado?',
    'Wipe ALL water logs and settings? This cannot be undone.': 'Apagar TODOS os registros de água e as configurações? Isso não pode ser desfeito.',

    // substances: names
    'Adderall (mixed amphetamine salts)': 'Adderall (sais mistos de anfetamina)',
    'Concerta (methylphenidate ER)': 'Concerta (metilfenidato de liberação prolongada)',
    'Vyvanse (lisdexamfetamine)': 'Venvanse (lisdexanfetamina)',
    'Ritalin IR (methylphenidate)': 'Ritalina (metilfenidato)',
    'Lithium': 'Lítio',
    'Hydrochlorothiazide (HCTZ)': 'Hidroclorotiazida (HCTZ)',
    'Furosemide (Lasix)': 'Furosemida (Lasix)',
    'Spironolactone': 'Espironolactona',
    'Pseudoephedrine (Sudafed)': 'Pseudoefedrina (Sudafed)',
    'Phenylephrine': 'Fenilefrina',
    'Nicotine pouch (Velo / Zyn)': 'Sachê de nicotina (Velo / Zyn)',
    'Nicotine patch': 'Adesivo de nicotina',
    'Alcohol': 'Álcool',
    'Pre-workout (caffeine + others)': 'Pré-treino (cafeína + outros)',
    'Metformin': 'Metformina',
    'SSRI (sertraline / escitalopram / fluoxetine)': 'ISRS (sertralina / escitalopram / fluoxetina)',
    'Bupropion (Wellbutrin)': 'Bupropiona (Wellbutrin)',
    // substances: categories
    'ADHD stim': 'Estimulante TDAH', 'Wakefulness': 'Vigília', 'Mood': 'Humor', 'Diuretic': 'Diurético',
    'Decongestant': 'Descongestionante', 'Stim': 'Estimulante', 'Depressant': 'Depressor',
    'Supplement': 'Suplemento', 'Glucose': 'Glicose', 'SSRI': 'ISRS', 'NDRI': 'IRND',
    // substances: units
    'pouches/day': 'sachês/dia', 'drinks/day': 'doses/dia', 'sessions/day': 'sessões/dia',
    'g/day': 'g/dia', 'servings/day': 'porções/dia',
    // substances: notes
    'Stim · reduces thirst signal · dries you out': 'Estimulante · reduz a sensação de sede · desidrata',
    'Stim · reduces thirst signal': 'Estimulante · reduz a sensação de sede',
    'Stim prodrug · long acting': 'Pró-fármaco estimulante · ação prolongada',
    'Short-acting stim': 'Estimulante de ação curta',
    'Methylphenidate isomer': 'Isômero do metilfenidato',
    'Mild dehydrating effect': 'Efeito desidratante leve',
    'Critical — narrow therapeutic window, dehydration → toxicity': 'Crítico — margem terapêutica estreita, desidratação → toxicidade',
    'Direct diuretic — drink to compensate': 'Diurético direto — beba para compensar',
    'Loop diuretic · talk to your doctor about target': 'Diurético de alça · converse com seu médico sobre a meta',
    'K-sparing diuretic': 'Diurético poupador de potássio',
    'Sympathomimetic · dries mucous membranes': 'Simpatomimético · resseca as mucosas',
    'Vasoconstrictor — mild': 'Vasoconstritor — leve',
    'Vasoconstriction + dry mouth': 'Vasoconstrição + boca seca',
    '24-h transdermal · sustained release': 'Transdérmico 24 h · liberação contínua',
    '~10ml urine per gram ethanol — adds up fast': '~10ml de urina por grama de etanol — soma rápido',
    'Cottonmouth — saliva gland inhibition': 'Boca seca — inibição das glândulas salivares',
    'Pulls water into muscle cells — drink more': 'Puxa água para as células musculares — beba mais',
    'High-stim formula on top of caffeine': 'Fórmula muito estimulante além da cafeína',
    'Mild GI fluid loss': 'Leve perda de líquido gastrointestinal',
    'Mild dry mouth in some users': 'Boca seca leve em algumas pessoas',
    'Stim-like profile': 'Perfil parecido com estimulante',

    // ===== Gym =====
    "Tap to switch the day filter to today's split": 'Toque para editar a rotação de treinos',
    'WEIGHT': 'PESO',
    'Log your first weight to start tracking.': 'Registre seu primeiro peso para começar a acompanhar.',
    '1 entry': '1 registro',
    'DAILY': 'DIÁRIO',
    '7-DAY AVG': 'MÉDIA 7 DIAS',
    'Composition estimate': 'Estimativa de composição',
    'LOGGED TODAY': 'REGISTRADO HOJE',
    'Edit': 'Editar',
    'Enter weight': 'Digite o peso',
    "Today's weight": 'Peso de hoje',
    'Save': 'Salvar',
    'PROGRESS PHOTOS': 'FOTOS DE PROGRESSO',
    'Open progress photos': 'Abrir fotos de progresso',
    '0 photos': '0 fotos',
    'Progress': 'Progresso',
    'Back': 'Voltar',
    'Take Photo': 'Tirar foto',
    'From Library': 'Da galeria',
    'No photos yet · tap Take Photo to start': 'Nenhuma foto ainda · toque em Tirar foto para começar',
    'Cancel': 'Cancelar',
    'Capture': 'Capturar',
    'Flip camera': 'Virar câmera',
    'Compare': 'Comparar',
    'Close': 'Fechar',
    'Delete': 'Excluir',
    'Confirm delete?': 'Confirmar exclusão?',
    '← Back': '← Voltar',
    'Tap to compare to a different photo': 'Toque para comparar com outra foto',
    'Compare to a different photo': 'Comparar com outra foto',
    '· no change': '· sem mudança',
    'Gym': 'Academia',
    'Day': 'Dia',
    'Exercise': 'Exercício',
    'Add exercise': 'Adicionar exercício',
    'Add': 'Adicionar',
    'Edit / delete': 'Editar / excluir',
    'No exercises here yet. Tap': 'Nenhum exercício aqui ainda. Toque em',
    'to add one.': 'para adicionar um.',
    "Log today's top set": 'Registre a melhor série de hoje',
    'Bodyweight — log reps only': 'Peso corporal — registre só as repetições',
    'Last time': 'Última vez',
    'today': 'hoje',
    'yesterday': 'ontem',
    'Weight (kg)': 'Peso (kg)',
    'Weight (lb)': 'Peso (lb)',
    'Reps': 'Repetições',
    'Log set': 'Registrar série',
    'Next session': 'Próxima sessão',
    'Stats': 'Estatísticas',
    'Est. 1RM': '1RM estimado',
    'Best reps': 'Mais repetições',
    'Best set': 'Melhor série',
    'Sessions': 'Sessões',
    'Trend (last 10 sessions)': 'Tendência (últimas 10 sessões)',
    'Need 2+ sessions for trend': 'São necessárias 2+ sessões para ver a tendência',
    'History': 'Histórico',
    'Pick a gym and day above.': 'Escolha uma academia e um dia acima.',
    'Start here': 'Comece aqui',
    'Push for more': 'Busque mais',
    'Add a rep': 'Mais uma repetição',
    'Repeat': 'Repita',
    'Deload': 'Deload',
    'Add weight': 'Aumente o peso',
    "Today's workout": 'Treino de hoje',
    'sets': 'séries',
    'Mark workout done': 'Marcar treino como feito',
    '✓ Done': '✓ Feito',
    "No sets logged today — log one above and it'll appear here.": 'Nenhuma série registrada hoje — registre uma acima e ela aparece aqui.',
    'Past workouts': 'Treinos anteriores',
    'DONE': 'FEITO',
    'No past workouts yet.': 'Nenhum treino anterior ainda.',
    'Edit exercise': 'Editar exercício',
    'Name': 'Nome',
    'e.g. Incline DB press': 'ex.: Supino inclinado com halteres',
    'Both': 'Ambas',
    'Bodyweight (track reps only, no weight)': 'Peso corporal (só repetições, sem carga)',
    'Starting weight': 'Peso inicial',
    'Reps min': 'Reps mín.',
    'Reps max': 'Reps máx.',
    'Increment': 'Incremento',
    'Delete this exercise': 'Excluir este exercício',
    'Edit split rotation': 'Editar rotação de treinos',
    'Days cycle in this order, repeating forever. Today is whichever entry is highlighted. Use':
      'Os dias seguem esta ordem e se repetem sem parar. Hoje é o item destacado. Use',
    'Today is →': 'Hoje é →',
    'to jump the cycle to a different starting day.': 'para mudar o ciclo para outro dia inicial.',
    'e.g. Arms': 'ex.: Braços',
    'TODAY': 'HOJE',
    'Move up': 'Mover para cima',
    'Move down': 'Mover para baixo',
    '+ Add day': '+ Adicionar dia',
    'Units': 'Unidades',
    'Gyms': 'Academias',
    'Days': 'Dias',
    'Gym name': 'Nome da academia',
    'Day name': 'Nome do dia',
    '+ Add gym': '+ Adicionar academia',
    'Home Gym': 'Academia em casa',
    'Commercial Gym': 'Academia comercial',
    'Rest': 'Descanso',
    // gym pop-ups
    'Delete this log?': 'Excluir este registro?',
    'Pick a rep count.': 'Escolha o número de repetições.',
    'Enter a weight.': 'Digite um peso.',
    'Name is required.': 'O nome é obrigatório.',
    'Pick a gym.': 'Escolha uma academia.',
    'Pick a day.': 'Escolha um dia.',
    'Delete this exercise and all its logs?': 'Excluir este exercício e todos os registros dele?',
    'Need at least one day in the cycle.': 'O ciclo precisa de pelo menos um dia.',
    'You need at least one gym.': 'Você precisa de pelo menos uma academia.',
    'You need at least one day.': 'Você precisa de pelo menos um dia.',
    'New gym name:': 'Nome da nova academia:',
    'New day name:': 'Nome do novo dia:',
    'Replace ALL current data with the imported file? This cannot be undone.': 'Substituir TODOS os dados atuais pelo arquivo importado? Isso não pode ser desfeito.',
    'Delete EVERYTHING (logs, edits, gyms, days)? This cannot be undone.': 'Excluir TUDO (registros, edições, academias, dias)? Isso não pode ser desfeito.',
    'Phone storage is full — delete some older progress photos before adding a new one.': 'O armazenamento está cheio — exclua algumas fotos antigas antes de adicionar uma nova.',
    'Camera unavailable. Use "From Library" instead.': 'Câmera indisponível. Use "Da galeria".',
    'Need at least one other photo to compare.': 'É preciso ter pelo menos outra foto para comparar.',

    // ===== Finance =====
    'Finances': 'Finanças',
    'Back to dashboard': 'Voltar ao painel',
    'RENEWS': 'RENOVA',
    'NET WORTH': 'PATRIMÔNIO',
    'Total net worth': 'Patrimônio total',
    'All-time': 'Desde o início',
    'All-time high': 'Máxima histórica',
    'All-time low': 'Mínima histórica',
    'Snapshots': 'Registros',
    'Add or edit an asset to start tracking your net worth over time.': 'Adicione ou edite um ativo para começar a acompanhar seu patrimônio ao longo do tempo.',
    'Allocation': 'Distribuição',
    'Add an account to see your breakdown': 'Adicione uma conta para ver a distribuição',
    'Recent activity': 'Atividade recente',
    'No activity yet — add your first account.': 'Nenhuma atividade ainda — adicione sua primeira conta.',
    '🏦 Bank accounts': '🏦 Contas bancárias',
    '📈 Stocks / Investments': '📈 Ações / Investimentos',
    '🪙 Crypto': '🪙 Cripto',
    '💼 Other assets': '💼 Outros ativos',
    'Account name': 'Nome da conta',
    'Amount': 'Valor',
    'Stock / fund': 'Ação / fundo',
    'Value': 'Valor',
    'Coin / wallet': 'Moeda / carteira',
    'Asset name': 'Nome do ativo',
    'Tap to rename': 'Toque para renomear',
    'Tap to edit · type +500 to add, -200 to subtract, or a new total': 'Toque para editar · digite +500 para somar, -200 para subtrair ou um novo total',
    'Flat': 'Estável',
    'Subs/yr': 'Assinaturas/ano',
    '(unnamed)': '(sem nome)',
    'yest': 'ontem',
    'ACTIVE SUBSCRIPTIONS': 'ASSINATURAS ATIVAS',
    'Monthly burn': 'Gasto mensal',
    '/ mo': '/ mês',
    '/ month': '/ mês',
    'No subscriptions yet': 'Nenhuma assinatura ainda',
    'Service (e.g. Netflix)': 'Serviço (ex.: Netflix)',
    'Monthly': 'Mensal', 'Yearly': 'Anual', 'Weekly': 'Semanal',
    'monthly': 'mensal', 'yearly': 'anual', 'weekly': 'semanal',
    'Next renewal date': 'Próxima data de renovação',
    'Which net worth account to deduct from': 'De qual conta do patrimônio descontar',
    'No accounts yet': 'Nenhuma conta ainda',
    'No account linked': 'Nenhuma conta vinculada',
    'Auto-deduct from the linked account on each renewal': 'Descontar automaticamente da conta vinculada a cada renovação',
    'Auto-deduct': 'Débito automático',
    'Auto-deduct ON': 'Débito automático: sim',
    'Auto-deduct off': 'Débito automático: não',
    'Pick a "From account" first (use the ✏ edit button) so the deduction knows where to take the money from.':
      'Escolha primeiro uma "conta de origem" (use o botão ✏ de editar) para o desconto saber de onde tirar o dinheiro.',
    'Pick a "From account" — auto-deduct needs somewhere to take the money from.':
      'Escolha uma "conta de origem" — o débito automático precisa saber de onde tirar o dinheiro.',
    'Pick a "From account" first — auto-deduct needs to know where to take the money from.':
      'Escolha primeiro uma "conta de origem" — o débito automático precisa saber de onde tirar o dinheiro.',
    'INCOMING ORDERS': 'PEDIDOS A CAMINHO',
    '+ NEW ORDER': '+ NOVO PEDIDO',
    'Item (e.g. New iPhone)': 'Item (ex.: iPhone novo)',
    'Cost': 'Custo',
    'Which net worth account this comes out of': 'De qual conta do patrimônio sai este valor',
    'Expected arrival': 'Previsão de chegada',
    '+ Add Order': '+ Adicionar pedido',
    'Type a cost — preview will show what % of net worth it takes.': 'Digite um custo — a prévia mostra quantos % do patrimônio ele representa.',
    'ITEMS ON THE WAY': 'ITENS A CAMINHO',
    'Nothing on the way': 'Nada a caminho',
    'Log an order above. Pick the account it comes out of, the expected arrival date, and the dashboard will show what % of your net worth it costs.':
      'Registre um pedido acima. Escolha a conta de onde sai o dinheiro e a data prevista de chegada, e o painel mostra quantos % do seu patrimônio ele custa.',
    'no arrival': 'sem previsão',
    'Undo': 'Desfazer',
    '− Deduct from net worth': '− Descontar do patrimônio',
    'cancel': 'cancelar',
    'Add at least one net worth account before deducting.': 'Adicione pelo menos uma conta ao patrimônio antes de descontar.',
    "That account doesn't have enough — deduct anyway? (it will go negative)": 'Essa conta não tem saldo suficiente — descontar mesmo assim? (ela ficará negativa)',
    'That account no longer exists. Refresh the chooser.': 'Essa conta não existe mais. Abra a lista de novo.',
    'WISHLIST': 'LISTA DE DESEJOS',
    'WISHLIST TOTAL': 'TOTAL DA LISTA',
    '% OF NET WORTH': '% DO PATRIMÔNIO',
    'Add net worth first to see this as a %': 'Adicione seu patrimônio primeiro para ver em %',
    'Add accounts in Net Worth first to see this as a %': 'Adicione contas em Patrimônio primeiro para ver em %',
    '+ ADD AN ITEM': '+ ADICIONAR ITEM',
    'Item name (e.g. New iPhone Pro Max)': 'Nome do item (ex.: iPhone Pro Max novo)',
    'YOUR WISHES': 'SEUS DESEJOS',
    'No wishes yet': 'Nenhum desejo ainda',
    "Add anything you're saving for — the dashboard will calculate what % of your net worth it'd cost.":
      'Adicione qualquer coisa para a qual esteja juntando dinheiro — o painel calcula quantos % do seu patrimônio custaria.',
    '— of NW': '— do patrimônio',
    'Net Worth': 'Patrimônio',
    'Subs': 'Assinaturas',
    'Orders': 'Pedidos',
    'Wishlist': 'Desejos',
    'Sections': 'Seções',
    'TOMORROW': 'AMANHÃ'
  };
  const FIN_CAT = { Bank: 'Banco', Stocks: 'Ações', Crypto: 'Cripto', Other: 'Outros', bank: 'banco', stocks: 'ações', crypto: 'cripto', other: 'outros' };
  const FIN_KIND = { ADD: 'ADICIONADO', EDIT: 'EDITADO', DELETE: 'EXCLUÍDO' };
  const PER = { monthly: 'mensal', yearly: 'anual', weekly: 'semanal' };
  // "Sat, Dec 12" (en-US toLocaleDateString) → "sáb., 12 dez"
  function usDate(s) {
    const m = String(s).match(/^(Sun|Mon|Tue|Wed|Thu|Fri|Sat), (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (\d+)$/);
    return m ? dow(m[1]).toLowerCase() + '., ' + m[3] + ' ' + mon(m[2]).toLowerCase() : s;
  }
  // Activity / wishlist "when": "yest", "3:45 PM" or "Dec 12"
  function when(s) {
    if (s === 'yest') return 'ontem';
    const t = s.match(/^(\d{1,2}):(\d{2}) (AM|PM)$/);
    if (t) { let h = +t[1] % 12; if (t[3] === 'PM') h += 12; return 'às ' + h + ':' + t[2]; }
    const m = s.match(/^(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (\d+)$/i);
    return m ? 'em ' + m[2] + ' ' + mon(m[1]).toLowerCase() : s;
  }
  function renewPrefix(p, n) {
    if (!p) return '';
    if (p === 'past') return 'atrasada · ';
    if (p === 'late') return 'atrasado · ';
    if (p === 'today') return 'hoje · ';
    if (p === 'tomorrow') return 'amanhã · ';
    return 'em ' + n + 'd · ';
  }

  // Composition headline tails (after "+1.2 kg — ")
  const COMP = {
    'mostly muscle, strength up.': 'principalmente músculo, força em alta.',
    'mixed. Tighten kcal or push lifts harder.': 'misto. Ajuste as calorias ou treine mais pesado.',
    'mostly fat. Strength flat. Cut kcal.': 'principalmente gordura. Força estagnada. Reduza as calorias.',
    'strength holding, fat dropping.': 'força mantida, gordura caindo.',
    'strength slipping. You may be losing muscle.': 'força caindo. Você pode estar perdendo músculo.'
  };
  const ex = (s) => (EXACT[s] != null ? EXACT[s] : s);
  const D = '(SUN|MON|TUE|WED|THU|FRI|SAT)';
  const M = '(JAN|FEB|MAR|APR|MAY|JUN|JUL|AUG|SEP|OCT|NOV|DEC)';
  const Mc = '(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)';

  /* ---------------- patterns (built strings) ---------------- */
  const WH_TAIL = {
    'you slept well.': 'você dormiu bem.', 'sub-par sleep.': 'sono abaixo do ideal.',
    'room to push today if recovery allows.': 'dá para puxar mais hoje se a recuperação permitir.', 'high load logged.': 'carga alta registrada.',
    'strong autonomic state.': 'sistema nervoso em ótimo estado.', 'autonomic stress.': 'sistema nervoso sob estresse.',
    'well-conditioned.': 'bem condicionado.', 'elevated.': 'elevada.'
  };
  const PATTERNS = [
    // health: WHOOP
    [/^Updated (.+)$/, (m) => 'Atualizado às ' + tr(m[1])],
    [/^(\d+h \d+m) total$/, (m) => m[1] + ' no total'],
    [/^([\d.]+) br\/min$/, (m) => m[1] + ' resp/min'],
    [/^(\S) Sleep score (\d+)% — (.+)$/, (m) => m[1] + ' Pontuação do sono ' + m[2] + '% — ' + (WH_TAIL[m[3]] || m[3])],
    [/^(\S) Strain ([\d.]+) yesterday — (.+)$/, (m) => m[1] + ' Esforço ' + m[2] + ' ontem — ' + (WH_TAIL[m[3]] || m[3])],
    [/^(\S) HRV (\d+)ms — (.+)$/, (m) => m[1] + ' VFC ' + m[2] + 'ms — ' + (WH_TAIL[m[3]] || m[3])],
    [/^(\S) RHR (\d+)bpm — (.+)$/, (m) => m[1] + ' FCR ' + m[2] + 'bpm — ' + (WH_TAIL[m[3]] || m[3])],

    // dates
    [new RegExp('^' + D + ', ' + M + ' (\\d+)$'), (m) => dow(m[1]) + ', ' + m[3] + ' ' + mon(m[2])],
    [new RegExp('^TODAY · ' + D + ', ' + M + ' (\\d+)$'), (m) => 'HOJE · ' + dow(m[1]) + ', ' + m[3] + ' ' + mon(m[2])],
    [new RegExp('^' + D + ' ' + M + ' (\\d+)$'), (m) => dow(m[1]) + ' ' + m[3] + ' ' + mon(m[2])],
    [new RegExp('^' + M + ' (\\d+)$'), (m) => m[2] + ' ' + mon(m[1])],
    [new RegExp('^' + Mc + ' (\\d+)$'), (m) => m[2] + ' ' + mon(m[1]).toLowerCase()],
    [new RegExp('^' + Mc + ' (\\d+) · (.+)$'), (m) => m[2] + ' ' + mon(m[1]).toLowerCase() + ' · ' + m[3]],
    [new RegExp('^' + Mc + ' (\\d+) → ' + Mc + ' (\\d+)(.*)$'), (m) =>
      m[2] + ' ' + mon(m[1]).toLowerCase() + ' → ' + m[4] + ' ' + mon(m[3]).toLowerCase() + (m[5] === ' · no change' ? ' · sem mudança' : m[5])],
    [/^(Sun|Mon|Tue|Wed|THU|Thu|Fri|Sat) (\d+)\/(\d+)$/, (m) => cap(dow(m[1])) + ' ' + m[3] + '/' + m[2]],

    // health: supplements
    [/^(.+) \/ (.+) taken today · resets at 6 AM$/, (m) => m[1] + ' / ' + m[2] + ' tomados hoje · reinicia às 6h'],
    [/^(.+) — missed (morning|lunch|evening|anytime) dose$/, (m) => m[1] + ' — dose ' + WIN_DOSE[m[2]] + ' esquecida'],
    [/^(.+) — running low, reorder soon$/, (m) => m[1] + ' — acabando, compre mais em breve'],
    [/^(.*) · (\S+) (morning|lunch|evening|anytime) · (.*)$/u, (m) => ex(m[1]) + ' · ' + m[2] + ' ' + WIN[m[3]] + ' · ' + ex(m[4])],

    // health: water
    [/^(BOTTLES|GLASSES|OZ|ML) DRANK TODAY$/, (m) => ({ BOTTLES: 'GARRAFAS BEBIDAS HOJE', GLASSES: 'COPOS BEBIDOS HOJE', OZ: 'OZ BEBIDAS HOJE', ML: 'ML BEBIDOS HOJE' })[m[1]]],
    [/^Drank a (bottle|glass|oz|ml)$/, (m) => ({ bottle: 'Bebi uma garrafa', glass: 'Bebi um copo', oz: 'Bebi 1 oz', ml: 'Bebi 1 ml' })[m[1]]],
    [/^(\d+) to go\. Pacing well\.$/, (m) => 'Faltam ' + m[1] + '. Bom ritmo.'],
    [/^Base \((.+) × 35 ml\)$/, (m) => 'Base (' + m[1] + ' × 35 ml)'],
    [/^\+ Exercise \((.+) h\/wk\)$/, (m) => '+ Exercício (' + m[1] + ' h/sem)'],
    [/^\+ Caffeine \((.+) mg\/day\)$/, (m) => '+ Cafeína (' + m[1] + ' mg/dia)'],
    [/^\+ (.+) \(([\d.]+) (.+)\)$/, (m) => '+ ' + ex(m[1]) + ' (' + m[2] + ' ' + ex(m[3]) + ')'],
    [/^(.+) ≈ (\d+) (bottles|glasses|oz|ml)$/, (m) => m[1] + ' ≈ ' + m[2] + ' ' + UNIT_PL[m[3]]],
    [/^\+ (.+) \/ day · (.*)$/, (m) => '+ ' + m[1] + ' / dia · ' + ex(m[2])],
    [/^(.+?) · ([\d.]+) (.+?) default → adds ~(.+)\/day · (.+)$/, (m) =>
      ex(m[1]) + ' · ' + m[2] + ' ' + ex(m[3]) + ' padrão → adiciona ~' + m[4] + '/dia · ' + ex(m[5])],
    [/^Import failed: (.*)$/, (m) => 'Falha ao importar: ' + m[1]],

    // gym: header + weight
    [/^(.+) DAY$/, (m) => (m[1] === 'REST' ? 'DIA DE DESCANSO' : 'TREINO ' + ex(cap(m[1])).toUpperCase())],
    [/^(\d+) entries · last (\d+) days$/, (m) => m[1] + ' registros · últimos ' + m[2] + ' dias'],
    [/^1 entry · last (\d+) days$/, (m) => '1 registro · últimos ' + m[1] + ' dias'],
    [/^(\d+) day streak$/, (m) => m[1] + ' dias seguidos'],
    [/^(.) (.+) · last 7d$/, (m) => m[1] + ' ' + m[2] + ' · últimos 7d'],
    [/^last (\d+)d$/, (m) => 'últimos ' + m[1] + 'd'],
    [/^([+−][\d.]+ (?:kg|lb)) — (.+)$/, (m) => (COMP[m[2]] ? m[1] + ' — ' + COMP[m[2]] : null)],
    [/^~(\S+) (kg|lb) muscle · ~(\S+) (kg|lb) fat · strength (\S+) · (\S+) sessions\/wk( \(no lift data\))?$/, (m) =>
      '~' + m[1] + ' ' + m[2] + ' músculo · ~' + m[3] + ' ' + m[4] + ' gordura · força ' + m[5] + ' · ' + m[6] + ' treinos/sem' + (m[7] ? ' (sem dados de treino)' : '')],
    [/^1 photo · latest (.+)$/, (m) => '1 foto · última em ' + tr(m[1])],
    [/^(\d+) photos · latest (.+)$/, (m) => m[1] + ' fotos · última em ' + tr(m[2])],

    // gym: logging + coach
    [/^(\d+) days ago$/, (m) => 'há ' + m[1] + ' dias'],
    [/^(\d+) reps$/, (m) => m[1] + ' repetições'],
    [/^× (\d+) reps$/, (m) => '× ' + m[1] + ' repetições'],
    [/^(.+) · starting point$/, (m) => m[1] + ' · ponto de partida'],
    [/^Aim for (\S+) clean reps\. Once you hit (\S+)\+, push for more\.$/, (m) => 'Faça ' + m[1] + ' repetições bem-feitas. Quando chegar a ' + m[2] + '+, busque mais.'],
    [/^Hit (\S+) reps\. Once logged, the coach will start prescribing\.$/, (m) => 'Faça ' + m[1] + ' repetições. Depois do primeiro registro, o treinador começa a orientar.'],
    [/^(\d+) reps — strong\. Push for (\d+) next time\.$/, (m) => m[1] + ' repetições — forte. Busque ' + m[2] + ' na próxima.'],
    [/^(\d+) reps\. Push for (\d+) next session\.$/, (m) => m[1] + ' repetições. Busque ' + m[2] + ' na próxima sessão.'],
    [/^(\d+) reps fell short\. Repeat until you hit (\d+)\+\.$/, (m) => m[1] + ' repetições ficaram abaixo. Repita até fazer ' + m[2] + '+.'],
    [/^Stuck at (.+) for (\d+) sessions\. Drop 10%, reset, build back cleaner\.$/, (m) => 'Estagnado em ' + m[1] + ' há ' + m[2] + ' sessões. Reduza 10%, recomece e evolua com mais técnica.'],
    [/^You hit (\d+) reps — time to add (.+)\. Expect (\S+) next session\.$/, (m) => 'Você fez ' + m[1] + ' repetições — hora de aumentar ' + m[2] + '. Espere ' + m[3] + ' na próxima sessão.'],
    [/^(\d+) reps in target\. Stay at (.+), push for (\d+)\.$/, (m) => m[1] + ' repetições dentro da meta. Mantenha ' + m[2] + ' e busque ' + m[3] + '.'],
    [/^(\d+) reps short of (\S+)\. Repeat (.+) until you hit (\d+)\+ clean\.$/, (m) => m[1] + ' repetições abaixo de ' + m[2] + '. Repita ' + m[3] + ' até fazer ' + m[4] + '+ com boa técnica.'],

    // gym: today's / past workouts
    [/^([\d.,\s]+) (kg|lb) lifted$/, (m) => m[1] + ' ' + m[2] + ' levantados'],
    [/^(\d+) sets? · top (.+?)(?: · (.+) total)?$/, (m) =>
      m[1] + (m[1] === '1' ? ' série' : ' séries') + ' · máx. ' + (/^\d+ reps$/.test(m[2]) ? m[2].replace('reps', 'repetições') : m[2]) + (m[3] ? ' · ' + m[3] + ' no total' : '')],
    [/^(\d+) sets · (.+)$/, (m) => m[1] + ' séries · ' + m[2]],

    // gym: pop-ups with names
    [/^Remove "(.+)"\? Exercises tagged to this gym will become invisible until you reassign them\.$/, (m) =>
      'Remover "' + m[1] + '"? Os exercícios desta academia ficam ocultos até você reatribuí-los.'],
    [/^Remove "(.+)"\?$/, (m) => 'Remover "' + m[1] + '"?'],

    // finance
    [/^(bank|stocks|crypto|other): /, (m) => m.input.replace(/\b(bank|stocks|crypto|other): /g, (x, c) => FIN_CAT[c] + ': ')],
    [/^(\d+) events?$/, (m) => m[1] + (m[1] === '1' ? ' evento' : ' eventos')],
    [/^(Bank|Stocks|Crypto|Other) · (ADD|EDIT|DELETE)$/, (m) => FIN_CAT[m[1]] + ' · ' + FIN_KIND[m[2]]],
    [/^(\d{1,2}):(\d{2}) (AM|PM)$/, (m) => when(m[0]).replace('às ', '')],
    [/^(\d+) slices?$/, (m) => m[1] + (m[1] === '1' ? ' fatia' : ' fatias')],
    [/^↻ Renews (?:(past|today|tomorrow|in (\d+)d) · )?(.+)$/, (m) => '↻ Renova ' + renewPrefix(m[1] && m[1].split(' ')[0], m[2]) + usDate(m[3])],
    [/^(late|today|tomorrow|in (\d+)d) · (.+)$/, (m) => renewPrefix(m[1].split(' ')[0], m[2]) + usDate(m[3])],
    [/^(Sun|Mon|Tue|Wed|Thu|Fri|Sat), (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (\d+)$/, (m) => usDate(m[0])],
    [/^from · (.+)$/, (m) => 'de · ' + (FIN_CAT[m[1]] || m[1])],
    [/^billed (.+) \/ (monthly|yearly|weekly)$/, (m) => 'cobrado ' + m[1] + ' / ' + PER[m[2]]],
    [/^Delete "(.+)"\?$/, (m) => 'Excluir "' + m[1] + '"?'],
    [/^~(.+) per year$/, (m) => '~' + m[1] + ' por ano'],
    [/^(\d+) subscriptions?$/, (m) => m[1] + (m[1] === '1' ? ' assinatura' : ' assinaturas')],
    [/^(\d+) items?$/, (m) => m[1] + (m[1] === '1' ? ' item' : ' itens')],
    [/^Your wishlist is ([\d.]+)% of your (.+) net worth$/, (m) => 'Sua lista de desejos equivale a ' + m[1] + '% do seu patrimônio de ' + m[2]],
    [/^(.+) · added (.+)$/, (m) => m[1] + ' · adicionado ' + when(m[2])],
    [/^([\d.]+)% of NW$/, (m) => m[1] + '% do patrimônio'],
    [/^Deducted from (.+)$/, (m) => 'Descontado de ' + m[1]],
    [/^Deduct (.+) from…$/, (m) => 'Descontar ' + m[1] + ' de…'],
    [/^(.+) available$/, (m) => m[1] + ' disponível'],
    [/^(.+) · not enough$/, (m) => m[1] + ' · insuficiente'],
    [/^(.+) from (.+) · ([\d.]+)% of your (.+) net worth$/, (m) => m[1] + ' de ' + (FIN_CAT[m[2]] || m[2]) + ' · ' + m[3] + '% do seu patrimônio de ' + m[4]],
    [/^(.+) from (.+) · add net worth first to see %$/, (m) => m[1] + ' de ' + (FIN_CAT[m[2]] || m[2]) + ' · adicione seu patrimônio primeiro para ver o %'],
    [/^(\d+)d late$/, (m) => m[1] + 'd de atraso'],
    [/^in (\d+)d$/, (m) => 'em ' + m[1] + 'd']
  ];

  /* ---------------- hub, template, Nova, avatar lab ---------------- */
  Object.assign(EXACT, {
    // hub tiles
    'Dashboard': 'Painel',
    'Main': 'Início', 'Goals & daily plan': 'Metas e plano do dia',
    'Fitness': 'Treino', 'Workouts, splits, sessions': 'Treinos, divisões, sessões',
    'Supplements & vitals': 'Suplementos e sinais vitais',
    'Water': 'Água', 'Hydration': 'Hidratação',
    'Finance': 'Finanças', 'Net worth & spending': 'Patrimônio e gastos',
    'Logger': 'Diário de treino', 'Sets, reps, progress': 'Séries, repetições, progresso',
    'Stack': 'Suplementos', 'Daily supplement check-off': 'Checklist diário de suplementos',
    'Radar': 'Radar', 'Subscriptions & renewals': 'Assinaturas e renovações',
    'Caffeine': 'Cafeína', 'Intake & timing': 'Consumo e horários',
    'Your AI mentor': 'Sua mentora de IA',
    // hub: Your Data panel
    'Your Data': 'Seus dados', 'Your data': 'Seus dados', 'Settings': 'Configurações', 'Close': 'Fechar',
    'Height': 'Altura', 'Weight': 'Peso', 'weight': 'peso', 'Age': 'Idade', 'years': 'anos',
    'Sex': 'Sexo', 'Male': 'Masculino', 'Female': 'Feminino', 'ft/in': 'pés/pol',
    'Active hours / week': 'Horas ativas / semana', 'Save': 'Salvar', 'Saved ✓': 'Salvo ✓',
    'Recovery': 'Recuperação', 'Rest HR': 'FC em repouso', 'Sync now': 'Sincronizar agora',
    'Syncing…': 'Sincronizando…', 'Connected': 'Conectado', 'Connected (sync failed)': 'Conectado (falha na sincronização)',
    'Connect on Health page': 'Conectar na página Saúde',
    // health leftovers
    'not ordered': 'não comprado',
    // template
    'New Section · Dashboard': 'Nova seção · Painel', 'New Section': 'Nova seção', 'Overview': 'Visão geral',
    'This Week': 'Esta semana', 'score': 'pontuação', '🔥 5 day streak': '🔥 5 dias seguidos', 'Workouts': 'Treinos',
    'Avg Sleep': 'Sono médio', 'Calories': 'Calorias', 'My List': 'Minha lista', 'Add': 'Adicionar',
    'Add an item…': 'Adicionar um item…', 'Nothing here yet — add your first item below.': 'Nada aqui ainda — adicione seu primeiro item abaixo.',
    // Nova Lite
    'Nova Lite · AI Mentor': 'Nova Lite · Mentora de IA', 'your mentor': 'sua mentora',
    'Your key is stored only in': 'Sua chave fica salva apenas', 'this browser': 'neste navegador',
    'and sent straight to Google — never to us. Get one free at': 'e vai direto para o Google — nunca para nós. Crie uma grátis em',
    'API key settings': 'Configurações da chave de API', 'API key': 'Chave de API',
    'paste your Gemini API key (AIza…)': 'cole sua chave de API do Gemini (AIza…)',
    'ask Nova anything…': 'pergunte qualquer coisa à Nova…', 'Send': 'Enviar',
    '✓ Key saved in this browser. Ask away.': '✓ Chave salva neste navegador. Pode perguntar.',
    '•••• key saved ••••': '•••• chave salva ••••',
    'Hey — I am': 'Oi — eu sou a',
    '. Paste your key above, then ask me about food, training, sleep, or where to start. I keep it short and give you':
      '. Cole sua chave acima e me pergunte sobre alimentação, treino, sono ou por onde começar. Sou direta e te dou',
    'one thing to act on': 'uma coisa para fazer', 'Paste your': 'Cole sua', 'Anthropic API key': 'chave de API da Anthropic', 'Gemini API key': 'chave de API do Gemini',
    'above first, then ask me again.': 'acima primeiro e pergunte de novo.',
    'Something went wrong — check your API key.': 'Algo deu errado — verifique sua chave de API.',
    'Hmm, no reply.': 'Hmm, sem resposta.',
    'Could not reach Anthropic — check your connection and key.': 'Não foi possível acessar a Anthropic — verifique sua conexão e a chave.',
    'Could not reach Gemini — check your connection and key.': 'Não foi possível acessar o Gemini — verifique sua conexão e a chave.',
    // Gym: Nova coach
    'Open Nova coach': 'Abrir a treinadora Nova', 'Nova gym coach': 'Nova, treinadora de academia',
    'Ask Nova…': 'Pergunte à Nova…', 'your gym coach': 'sua treinadora de academia',
    "Hey — I'm Nova, your coach. I can see your weight log, workouts and progress photos. Tap":
      'Oi — sou a Nova, sua treinadora. Vejo seu registro de peso, seus treinos e suas fotos de progresso. Toque em',
    'or ask me anything.': 'ou me pergunte qualquer coisa.',
    '📊 Overview': '📊 Visão geral', '⚖️ Weight': '⚖️ Peso', '💪 Lifts': '💪 Exercícios',
    "on the Nova page first (the 🧠 tile on the home screen) — it's saved in this browser and I'll use it here too.":
      'na página da Nova primeiro (o bloco 🧠 na tela inicial) — ela fica salva neste navegador e eu uso aqui também.',
    // Avatar Lab
    'Avatar Lab · Nova': 'Laboratório de avatar · Nova', 'Avatar Lab': 'Laboratório de avatar',
    'Nova design playground': 'Área de testes do visual da Nova',
    'Tweak the colors, watch all five designs react. Toggle the state to preview thinking & happy. Hit':
      'Ajuste as cores e veja os cinco designs reagirem. Troque o estado para ver “pensando” e “feliz”. Toque em',
    'Use in Nova': 'Usar na Nova', "to copy that design's CSS.": 'para copiar o CSS desse design.',
    'Colors': 'Cores', 'light': 'claro', 'glow': 'brilho', 'deep': 'escuro', 'Palettes': 'Paletas',
    'State': 'Estado', 'Idle': 'Parada', 'Thinking': 'Pensando', 'Happy': 'Feliz', 'Size': 'Tamanho',
    'Copied!': 'Copiado!', 'Apply palette': 'Aplicar paleta', '✓ Copied CSS': '✓ CSS copiado', 'CSS copied': 'CSS copiado',
    'Orb': 'Orbe', 'Glossy sphere with eyes — the original Nova.': 'Esfera brilhante com olhos — a Nova original.',
    'Reactor': 'Reator', 'Spinning energy rings around a bright core.': 'Anéis de energia girando em volta de um núcleo brilhante.',
    'Blob': 'Gota', 'Soft morphing droplet, playful and alive.': 'Gotinha macia que muda de forma, divertida e viva.',
    'Bot': 'Robô', 'Friendly robot head with a blinking face.': 'Cabeça de robô simpática, com um rosto que pisca.',
    'Plasma': 'Plasma', 'Glassy orb of swirling conic plasma.': 'Orbe de vidro com plasma em espiral.'
  });
  PATTERNS.push(
    [/^Last synced (.+)$/, (m) => 'Última sincronização: ' + ({ never: 'nunca', 'just now': 'agora mesmo' }[m[1]] ||
      m[1].replace(/^(\d+) (min|h|d) ago$/, 'há $1 $2'))]
  );

  /* ---------------- page add-ons ----------------
     A page can load its own word list BEFORE this file:
       <script src="i18n-stack.js"></script><script src="i18n.js"></script>
     Each add-on pushes { exact: {...}, patterns: [[regex, (m, h) => ...]], skip: 'css' }
     onto window.DASH_I18N. h gives the helpers below (tr, ex, usDate, when, mon, dow, clock).
     A pack can also give tpl: { 'Peak now · {t}': 'Pico agora · {t}' } for sentences built
     from pieces — each {x} matches any text and is translated on its own (times → 24 h). */
  let EXTRA_SKIP = '';
  const TPL = [];
  function addTpl(map) {
    Object.keys(map).forEach((key) => {
      const names = [];
      const src = key.replace(/\s+/g, ' ').trim().split(/(\{\w+\})/).map((part) => {
        const m = part.match(/^\{(\w+)\}$/);
        if (m) { names.push(m[1]); return '(.+?)'; }
        return part.replace(/[.*+?^$()|[\]\\{}]/g, '\\$&');
      }).join('');
      TPL.push([new RegExp('^' + src + '$'), names, map[key]]);
    });
  }
  function usePack(pack) {
    if (!pack) return;
    // soft packs only fill gaps — they never replace a translation the core or a page pack already has
    if (pack.exact) {
      if (pack.soft) { for (const k in pack.exact) if (!(k in EXACT)) EXACT[k] = pack.exact[k]; }
      else Object.assign(EXACT, pack.exact);
    }
    if (pack.tpl) addTpl(pack.tpl);
    (pack.patterns || []).forEach(([re, fn]) => PATTERNS.push([re, (m) => fn(m, { tr, ex, usDate, when, mon, dow, cap, clock })]));
    if (pack.skip) EXTRA_SKIP += ',' + pack.skip;
  }
  (window.DASH_I18N || []).forEach(usePack);

  /* ---------------- clock times → 24 h, full dates (Brazil) ---------------- */
  // "7 PM" → "19h", "11:19 PM" → "23:19", "12AM" → "0h" — also inside longer text.
  function clock(s) {
    const fmt = (H, mm) => (mm != null ? H + ':' + mm : H + 'h');
    return String(s)
      // ranges sharing one suffix: "1–3:30pm" → "13h–15:30", "11–1pm" → "11h–13h"
      .replace(/\b(\d{1,2})(?::(\d{2}))?\s?([–-])\s?(\d{1,2})(?::(\d{2}))?\s?(AM|PM|am|pm)(?![A-Za-z])/g, (all, h1, m1, dash, h2, m2, ap) => {
        const pm = /p/i.test(ap);
        const a = +h1 % 12, b = +h2 % 12;
        const E = b + (pm ? 12 : 0);
        const S = a <= b ? a + (pm ? 12 : 0) : a + (pm ? 0 : 12) % 24;
        return fmt(S, m1) + dash + fmt(E, m2);
      })
      .replace(/\b(\d{1,2})(?::(\d{2}))?\s?(AM|PM|am|pm)(?![A-Za-z])/g, (all, h, mm, ap) => {
        let H = +h % 12; if (/p/i.test(ap)) H += 12;
        return fmt(H, mm);
      });
  }
  const DOW_L = { Sunday: 'domingo', Monday: 'segunda-feira', Tuesday: 'terça-feira', Wednesday: 'quarta-feira', Thursday: 'quinta-feira', Friday: 'sexta-feira', Saturday: 'sábado' };
  const MON_L = { January: 'janeiro', February: 'fevereiro', March: 'março', April: 'abril', May: 'maio', June: 'junho', July: 'julho', August: 'agosto', September: 'setembro', October: 'outubro', November: 'novembro', December: 'dezembro' };
  const upper1 = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  PATTERNS.push(
    // "Sunday, December 13" → "Domingo, 13 de dezembro"
    [/^(Sunday|Monday|Tuesday|Wednesday|Thursday|Friday|Saturday), (January|February|March|April|May|June|July|August|September|October|November|December) (\d+)(?:, (\d{4}))?$/,
      (m) => upper1(DOW_L[m[1]]) + ', ' + m[3] + ' de ' + MON_L[m[2]] + (m[4] ? ' de ' + m[4] : '')],
    [/^(January|February|March|April|May|June|July|August|September|October|November|December) (\d+)(?:, (\d{4}))?$/,
      (m) => m[2] + ' de ' + MON_L[m[1]] + (m[3] ? ' de ' + m[3] : '')],
    [/^(Sunday|Monday|Tuesday|Wednesday|Thursday|Friday|Saturday)$/, (m) => upper1(DOW_L[m[1]])],
    [/^(\d+) (min|mins|minutes?|hours?|days?|weeks?) ago$/, (m) => 'há ' + m[1] + ' ' + ({ min: 'min', mins: 'min', minute: 'minuto', minutes: 'minutos', hour: 'hora', hours: 'horas', day: 'dia', days: 'dias', week: 'semana', weeks: 'semanas' })[m[2]]],
    [/^(\d+)(m|h|d) ago$/, (m) => 'há ' + m[1] + m[2]]
  );

  /* ---------------- core ---------------- */
  function tr(s) {
    if (s == null) return s;
    const raw = String(s);
    const k = raw.replace(/\s+/g, ' ').trim();
    if (!k) return raw;
    let out = EXACT[k];
    if (out == null) {
      for (const [re, fn] of PATTERNS) {
        const m = k.match(re);
        if (m) { const r = fn(m); if (r != null) { out = r; break; } }
      }
    }
    if (out == null) {
      for (const [re, names, to] of TPL) {
        const m = k.match(re);
        if (m) { out = names.reduce((o, n, i) => o.split('{' + n + '}').join(tr(m[i + 1]).trim()), to); break; }
      }
    }
    if (out == null) { // "🌿 Curcumin", "✓ Saved" — translate what follows the icon
      const m = k.match(/^([^\p{L}\p{N}]+)(\p{L}[\s\S]*)$/u);
      if (m) { const r = tr(m[2]); if (r !== m[2]) out = m[1] + r; }
    }
    if (out == null) { const c = clock(k); if (c !== k) out = c; }
    if (out == null) return raw;
    const lead = raw.match(/^\s*/)[0], trail = raw.match(/\s*$/)[0];
    return lead + out + trail;
  }
  window.dashTr = function (s) { const r = tr(s); return r == null ? s : r; };

  // Never touch text the user typed or the shared bars (they translate themselves).
  const SKIP = 'script,style,textarea,[contenteditable="true"],.stack-item-name,.stack-item-meta,#exSelect,.po-tw-row-name,.po-hist-set,#topbar,.tabbar,.ui-dlg,' +
    '.nw-name,.nw-activity-name,.wish-row-name,.ord-card-name,.ticker-item-name' + EXTRA_SKIP;
  const done = new WeakMap();

  function doText(node) {
    const p = node.parentElement;
    if (!p || p.closest(SKIP)) return;
    const cur = node.data;
    if (done.get(node) === cur) return;
    let out;
    // m/d dates in the gym history column → d/m
    if (p.classList.contains('po-hist-date')) {
      const m = cur.trim().match(/^(\d+)\/(\d+)$/);
      out = m ? m[2] + '/' + m[1] : cur;
    } else {
      out = tr(cur);
    }
    done.set(node, out);
    if (out !== cur) node.data = out;
  }
  const ATTRS = ['placeholder', 'title', 'aria-label'];
  const DATA_ATTRS = ['data-name', 'data-dose', 'data-note'];
  function doAttrs(el) {
    if (el.closest(SKIP)) return;
    for (const a of ATTRS) {
      const v = el.getAttribute(a);
      if (v) { const o = tr(v); if (o !== v) el.setAttribute(a, o); }
    }
    // supplement search results: translate what gets saved when you pick one
    if (el.classList && el.classList.contains('stack-result')) {
      for (const a of DATA_ATTRS) {
        const v = el.getAttribute(a);
        if (v) { const o = tr(v); if (o !== v) el.setAttribute(a, o); }
      }
    }
  }
  function walk(root) {
    if (root.nodeType === 3) { doText(root); return; }
    if (root.nodeType !== 1) return;
    doAttrs(root);
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
    let n;
    while ((n = w.nextNode())) {
      if (n.nodeType === 3) doText(n); else doAttrs(n);
    }
  }

  const obs = new MutationObserver((muts) => {
    for (const mu of muts) {
      if (mu.type === 'characterData') doText(mu.target);
      else if (mu.type === 'attributes') { if (mu.target.nodeType === 1) doAttrs(mu.target); }
      else mu.addedNodes.forEach(walk);
    }
  });
  obs.observe(document.documentElement, {
    childList: true, subtree: true, characterData: true,
    attributes: true, attributeFilter: ATTRS
  });

  // Page title
  function fixTitle() { const t = tr(document.title); if (t !== document.title) document.title = t; }
  fixTitle();

  // Empty-note hint is drawn by CSS, so override it.
  const st = document.createElement('style');
  st.textContent = ".stack-item-meta:empty::before{content:'adicionar notas…'}" +
    ".ord-meta-pill.pct.frozen::after{content:' · congelado'}";
  document.head.appendChild(st);

  // Pop-up messages (native and the in-page ones from ui.js)
  ['alert', 'confirm', 'prompt', 'uiAlert', 'uiConfirm', 'uiPrompt'].forEach((name) => {
    const f = window[name];
    if (typeof f !== 'function') return;
    window[name] = function (msg) {
      const args = Array.prototype.slice.call(arguments);
      args[0] = tr(msg);
      return f.apply(window, args);
    };
  });

  document.addEventListener('DOMContentLoaded', () => { fixTitle(); walk(document.body); });
})();
