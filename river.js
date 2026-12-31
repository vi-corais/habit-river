// Textos, ícones e regras de registro do app, usados pelo celular ao vivo e pelas páginas.
window.RIVER = (function () {
  const L = { pt: 0, en: 1, es: 2 };
  // Termos do app: Texts.kt e Words.kt.
  const W = {
    settings: ['Configurações', 'Settings', 'Ajustes'], screen: ['Tempo de tela', 'Screen time', 'Tiempo de uso'],
    date: ['Sábado, 26 de dezembro', 'Saturday, December 26', 'Sábado, 26 de diciembre'],
    timed: ['Com horário', 'Scheduled', 'Con hora'], free: ['Sem horário', 'Anytime', 'Sin hora'], tasks: ['Tarefas {0}', 'Tasks {0}', 'Tareas {0}'],
    logged: ['{0} de {1} registrados', '{0} of {1} logged', '{0} de {1} registrados'], all: ['Tudo registrado hoje', 'All logged today', 'Todo registrado hoy'],
    ok: ['Feito', 'Done', 'Hecho'], avoided: ['Não feito', 'Avoided', 'Evitado'], failed: ['Falha', 'Failed', 'Fallo'], skipped: ['Pulado', 'Skipped', 'Omitido'], partial: ['Parcial', 'Partial', 'Parcial'], pause: ['Pausa', 'Pause', 'Pausa'],
    fail: ['Falhei', 'Failed', 'Fallé'], skip: ['Pular', 'Skip', 'Omitir'], clear: ['Desmarcar', 'Clear', 'Desmarcar'],
    at: ['{0} às {1}', '{0} at {1}', '{0} a las {1}'], late: ['Atrasado {0}', '{0} late', '{0} de retraso'], daily: ['Diário', 'Daily', 'Diario'], quitDaily: ['Largar, diário', 'Quit, daily', 'Dejar, diario'],
    of: ['{0} de {1}', '{0} of {1}', '{0} de {1}'], items: ['{0} de {1} itens', '{0} of {1} items', '{0} de {1} ítems'], most: ['{0} de no máximo {1}', '{0} of at most {1}', '{0} de un máximo de {1}'],
    goal: ['de {0}', 'of {0}', 'de {0}'], goalMost: ['de no máximo {0}', 'of at most {0}', 'de un máximo de {0}'],
    then: ['Depois, {0}', 'Then {0}', 'Después, {0}'], doneThen: ['{0}, depois {1}', '{0}, then {1}', '{0}, después {1}'], done1: ['{0} feito', '{0} done', '{0} hecho'], doneN: ['{0} feitos', '{0} done', '{0} hechos'], and: [' e ', ' and ', ' y '],
    weekly: ['Semanal, até domingo', 'Weekly, until Sunday', 'Semanal, hasta el domingo'], anyWeek: ['1 de 3 nesta semana', '1 of 3 this week', '1 de 3 esta semana'],
    mark: ['Marcar {0} como {1}', 'Mark {0} as {1}', 'Marcar {0} como {1}'], unmark: ['Desmarcar {0}', 'Clear {0}', 'Desmarcar {0}'], openLog: ['Abrir registro de {0}', 'Open the log for {0}', 'Abrir el registro de {0}'],
    less: ['Diminuir um', 'One less', 'Uno menos'], more: ['Aumentar um', 'One more', 'Uno más'],
    done: ['Feita', 'Done', 'Hecha'], move: ['Reagendar', 'Reschedule', 'Posponer'], edit: ['Editar', 'Edit', 'Editar'], del: ['Apagar', 'Delete', 'Borrar'], doneAt: ['Feita às {0}', 'Done at {0}', 'Hecha a las {0}'],
    complete: ['Concluir {0}', 'Complete {0}', 'Completar {0}'], close: ['Voltar', 'Back', 'Volver'], openApps: ['Abrir lista de apps', 'Open app list', 'Abrir la lista de apps'],
    history: ['Histórico', 'History', 'Historial'], study: ['Estudos, diário', 'Study, daily', 'Estudios, diario'], month: ['Dezembro de 2026', 'December 2026', 'Diciembre de 2026'],
    week: ['dom seg ter qua qui sex sáb', 'Sun Mon Tue Wed Thu Fri Sat', 'dom lun mar mié jue vie sáb'], weekL: ['Domingo Segunda Terça Quarta Quinta Sexta Sábado', 'Sunday Monday Tuesday Wednesday Thursday Friday Saturday', 'Domingo Lunes Martes Miércoles Jueves Viernes Sábado'],
    dayLong: ['{0}, {1} de dezembro', '{0}, December {1}', '{0}, {1} de diciembre'], marked: ['{0}, marcado às {1}', '{0}, logged at {1}', '{0}, marcado a las {1}'], auto: ['Falha automática, sem registro', 'Failed automatically, not logged', 'Fallo automático, sin registro'], none: ['Sem registro', 'Not logged', 'Sin registro'],
    minutes: ['minutos', 'minutes', 'minutos'], pages: ['páginas', 'pages', 'páginas'], coffees: ['cafés', 'coffees', 'cafés'],
    search: ['Buscar app', 'Search apps', 'Buscar app'], allApps: ['Todos {0}', 'All {0}', 'Todas {0}'], hidden: ['Ocultos {0}', 'Hidden {0}', 'Ocultas {0}'],
    newHabit: ['Novo hábito', 'New habit', 'Nuevo hábito'], name: ['Nome (obrigatório)', 'Name (required)', 'Nombre (obligatorio)'], cat: ['Categoria (obrigatória)', 'Category (required)', 'Categoría (obligatoria)'],
    type: ['Tipo', 'Type', 'Tipo'], build: ['Fazer', 'Build', 'Hacer'], quit: ['Largar', 'Quit', 'Dejar'], tracking: ['Registro', 'Tracking', 'Registro'], yes: ['Sim ou não', 'Yes or no', 'Sí o no'], count: ['Contagem', 'Count', 'Conteo'], list: ['Itens', 'Items', 'Ítems'],
    freq: ['Frequência', 'Frequency', 'Frecuencia'], freqs: ['Diária Semanal Mensal Anual', 'Daily Weekly Monthly Yearly', 'Diaria Semanal Mensual Anual'], start: ['Data de início', 'Start date', 'Fecha de inicio'], startV: ['26/12/2026', 'Dec 26, 2026', '26/12/2026'], repeats: ['Repete em', 'Repeats on', 'Se repite'], everyDay: ['Todos os dias', 'Every day', 'Todos los días'],
    where: ['Lista na tela inicial', 'List on the home screen', 'Lista en la pantalla de inicio'], times: ['Horários', 'Times', 'Horarios'], prio: ['Prioridade', 'Priority', 'Prioridad'], prioV: ['1º da lista', '#1 on the list', '1.º de la lista'], save: ['Salvar hábito', 'Save habit', 'Guardar hábito'],
    look: ['Aparência e idioma', 'Look and language', 'Aspecto e idioma'], color: ['Cor do app', 'App color', 'Color de la app'], theme: ['Tema', 'Theme', 'Tema'], language: ['Idioma', 'Language', 'Idioma'],
    system: ['Igual ao celular', 'Same as phone', 'Del sistema'], lightT: ['Claro', 'Light', 'Claro'], darkT: ['Escuro', 'Dark', 'Oscuro'],
    now: ['Habit River · agora', 'Habit River · now', 'Habit River · ahora'],
    bell: ['Sino do barco', 'Ship bell', 'Campana del barco'], wave: ['Onda', 'Wave', 'Ola'], gull: ['Gaivota', 'Seagull', 'Gaviota'], dropS: ['Gota', 'Drop', 'Gota'],
    fixed: ['Dias fixos', 'Set days', 'Días fijos'], any: ['Qualquer dia', 'Any day', 'Cualquier día']
  };
  const t = (lang, k, ...a) => (W[k] ? W[k][L[lang] ?? 0] : k).replace(/\{(\d)\}/g, (_, i) => a[i]);

  const G = { ok: 'M5 12.5l4.5 4.5L19 7.5', fail: 'M7 7l10 10M17 7L7 17', skip: 'M5 6l6 6-6 6M12 6l6 6-6 6', slash: 'M17 7L7 17', plus: 'M12 5v14M5 12h14', minus: 'M5 12h14', close: 'M6 6l12 12M18 6L6 18', none: 'M0 0' };
  const I = {
    phone: ['M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z', ''],
    chat: ['M5 4h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-6l-5 4v-4H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z', 'M8 10.5h.01M12 10.5h.01M16 10.5h.01'],
    camera: ['M5 7h2l2-3h6l2 3h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2z', 'M12 9.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7'],
    web: ['M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z', 'M8 16l2-6 6-2-2 6z'],
    agenda: ['M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z', 'M3 10h18M8 3v4M16 3v4'],
    files: ['M3 6a2 2 0 0 1 2-2h4l2.5 3H19a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z', 'M3 11h18'],
    calc: ['M7 3h10a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z', 'M8.5 7h7M9 12h.01M12 12h.01M15 12h.01M9 16h.01M12 16h.01M15 16h.01'],
    cloud: ['M7 19a4 4 0 0 1-.5-8A6 6 0 0 1 18 10.5a4.3 4.3 0 0 1-.5 8.5z', ''],
    person: ['M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM4 21a8 8 0 0 1 16 0z', ''],
    mail: ['M5 5h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z', 'M3.5 7.5L12 13.5l8.5-6'],
    photos: ['M5 5h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z', 'M3 16l5-5 4 4 3-3 6 5M15.5 9h.01'],
    shop: ['M5 9h14l1 10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z', 'M8.5 12V7a3.5 3.5 0 0 1 7 0v5'],
    map: ['M12 21.5s7-6.5 7-11.5a7 7 0 0 0-14 0c0 5 7 11.5 7 11.5z', 'M12 7.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5'],
    music: ['M6.5 15.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM17 13.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z', 'M9 18V6l10.5-2v12'],
    notes: ['M6 3h9l4 4v12a2 2 0 0 1-2 2H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z', 'M8.5 10h7M8.5 14h7M8.5 17.5h4'],
    clock: ['M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z', 'M12 7v5l3.5 2'],
    heart: ['M12 20.5C5 15.5 3 12 3 8.7A4.7 4.7 0 0 1 12 7a4.7 4.7 0 0 1 9 1.7c0 3.3-2 6.8-9 11.8z', 'M6.5 12H10l1.5-2.5 2 4 1-1.5h3'],
    bus: ['M6 4h12a2 2 0 0 1 2 2v11H4V6a2 2 0 0 1 2-2z', 'M4 11.5h16M7.5 17v3M16.5 17v3M7.5 14.3h.01M16.5 14.3h.01'],
    video: ['M5 5h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z', 'M10 9l5.5 3-5.5 3z'],
    bell: ['M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 1.5h-15z', 'M10 21h4M12 5V3'],
    wave: ['M2 19v-5c4 0 5-8 11-8 4 0 6 3 6 5-2-1-5-1-5 2 0 3 3 4 8 4v2z', ''],
    gull: ['M3 9c4-3 7-1 9 4 2-5 5-7 9-4-4 0-6 3-9 8-3-5-5-8-9-8z', ''],
    drop: ['M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z', 'M9.5 14.5a2.5 2.5 0 0 0 2 2.5']
  };
  // [ícone ou vazio (usa a inicial), pt, en, es]
  const APPS = [['agenda', 'Agenda', 'Calendar', 'Agenda'], ['files', 'Arquivos', 'Files', 'Archivos'], ['', 'Brisa', 'Brisa', 'Brisa'], ['calc', 'Calculadora', 'Calculator', 'Calculadora'], ['camera', 'Câmera', 'Camera', 'Cámara'], ['cloud', 'Clima', 'Weather', 'Clima'], ['person', 'Contatos', 'Contacts', 'Contactos'], ['mail', 'E-mail', 'Email', 'Correo'], ['photos', 'Fotos', 'Photos', 'Fotos'], ['', 'Kumo', 'Kumo', 'Kumo'], ['shop', 'Loja', 'Store', 'Tienda'], ['map', 'Mapas', 'Maps', 'Mapas'], ['chat', 'Mensagens', 'Messages', 'Mensajes'], ['music', 'Música', 'Music', 'Música'], ['web', 'Navegador', 'Browser', 'Navegador'], ['notes', 'Notas', 'Notes', 'Notas'], ['', 'Órbita', 'Orbit', 'Órbita'], ['', 'Pingo', 'Pingo', 'Pingo'], ['clock', 'Relógio', 'Clock', 'Reloj'], ['heart', 'Saúde', 'Health', 'Salud'], ['phone', 'Telefone', 'Phone', 'Teléfono'], ['bus', 'Transporte', 'Transit', 'Transporte'], ['', 'Vértice', 'Vertex', 'Vértice'], ['video', 'Vídeos', 'Videos', 'Videos']];
  const ACCENTS = [['green', 'Verde', 'Green', 'Verde', '#7ACF70', '#A9E0A1'], ['teal', 'Turquesa', 'Teal', 'Turquesa', '#35D0C2', '#84E3D7'], ['blue', 'Azul', 'Blue', 'Azul', '#63C1FF', '#9ED6FF'], ['lilac', 'Lilás', 'Lilac', 'Lila', '#C4A3FE', '#D7C3FF'], ['pink', 'Rosa', 'Pink', 'Rosa', '#FF8BC5', '#FFB5D7'], ['coral', 'Coral', 'Coral', 'Coral', '#FE958D', '#FEBBB5'], ['orange', 'Laranja', 'Orange', 'Naranja', '#FF9B45', '#FEC091'], ['yellow', 'Amarelo', 'Yellow', 'Amarillo', '#F8D251', '#FBE49C']];
  const accents = (lang, on, pick) => ACCENTS.map((a) => ({ id: a[0], label: a[1 + L[lang]], hex: a[4], light: a[5], on: a[0] === on, line: a[0] === on ? '3px' : '1.5px', tick: a[0] === on ? '#262E2D' : 'transparent', pick: () => pick(a[0]) }));

  // ---------- hábitos do exemplo ----------
  const HABITS = {
    meditar: { h: [420], n: ['Meditar', 'Meditate', 'Meditar'] },
    agua: { h: [450], n: ['Beber água ao acordar', 'Drink water on waking', 'Beber agua al despertar'] },
    creatina: { h: [750], n: ['Tomar creatina', 'Take creatine', 'Tomar creatina'] },
    ingles: { h: [810], n: ['Estudar inglês', 'Study Spanish', 'Estudiar inglés'], goal: 30, unit: 'minutes' },
    academia: { h: [1080], n: ['Academia', 'Gym', 'Gimnasio'], items: [['Aquecer', 'Warm up', 'Calentar'], ['Supino', 'Bench press', 'Press banca'], ['Remada', 'Rowing', 'Remo'], ['Alongar', 'Stretch', 'Estirar']] },
    familia: { h: [1140], n: ['Ligar para a família', 'Call the family', 'Llamar a la familia'], sub: 'weekly' },
    celular: { h: [1350], n: ['Celular na cama', 'Phone in bed', 'Móvil en la cama'], quit: true },
    cozinhar: { h: [540, 780, 1140], n: ['Cozinhar', 'Cook', 'Cocinar'] },
    ler: { n: ['Ler', 'Read', 'Leer'], goal: 20, unit: 'pages' },
    cafe: { n: ['Café', 'Coffee', 'Café'], goal: 2, unit: 'coffees', quit: true },
    fio: { n: ['Passar fio dental', 'Floss', 'Usar hilo dental'] },
    correr: { n: ['Correr', 'Run', 'Correr'], sub: 'anyWeek' }
  };
  const TASKS = [
    { id: 't1', n: ['Devolver o livro da biblioteca', 'Return the library book', 'Devolver el libro'], due: ['Venceu em 24 de dezembro', 'Was due December 24', 'Venció el 24 de diciembre'], late: true },
    { id: 't2', n: ['Renovar a carteirinha', 'Renew my library card', 'Renovar el carné'], due: ['Prazo: 28 de dezembro', 'Due December 28', 'Para el 28 de diciembre'], subs: [['Pagar a taxa', 'Pay the fee', 'Pagar la tasa'], ['Tirar foto', 'Take a photo', 'Sacar la foto'], ['Levar documentos', 'Bring documents', 'Llevar papeles']] },
    { id: 't3', n: ['Marcar dentista', 'Book the dentist', 'Pedir cita al dentista'], due: ['Prazo: 5 de janeiro', 'Due January 5', 'Para el 5 de enero'] },
    { id: 't4', n: ['Comprar caderno', 'Buy a notebook', 'Comprar un cuaderno'], due: ['Sem prazo', 'No due date', 'Sin fecha'] }
  ];
  const CAST = ['meditar', 'agua', 'creatina', 'ingles', 'academia', 'celular', 'ler', 'cafe', 'fio'];
  const START = { meditar: { s: 'ok', at: 432 }, agua: { s: 'ok', at: 454 }, fio: { s: 'skip', at: 785 }, ingles: { n: 10 }, ler: { n: 8 }, cafe: { n: 1 }, t2: { marks: [true, false, false] } };
  const clock = (m) => String(Math.floor(m / 60) % 24).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0');
  const span = (m) => (m < 60 ? m + 'min' : Math.floor(m / 60) + 'h' + (m % 60 ? String(m % 60).padStart(2, '0') : ''));

  /** Com vários horários, o hábito só conta quando todos têm registro. */
  const settled = (h, r) => !!r && (h.h && h.h.length > 1 ? h.h.every((x) => r.parts && r.parts[x]) : !!r.s);
  /** O horário que a linha mostra: o primeiro sem registro, mesmo atrasado. */
  const slotOf = (h, r, held) => (held ?? (h.h.find((x) => !(r.parts && r.parts[x])) ?? h.h[h.h.length - 1]));

  function word(lang, h, s) { return t(lang, s === 'ok' ? (h.quit ? 'avoided' : 'ok') : s === 'fail' ? 'failed' : 'skipped'); }
  /** Novo registro depois de um toque. Mesmas regras de Registering.kt. */
  function apply(h, r = {}, a, now, slot) {
    const n = { ...r };
    if (a.clear) { if (slot != null) { n.parts = { ...r.parts }; delete n.parts[slot]; } else { delete n.s; delete n.at; if (!h.quit && h.goal && r.n >= h.goal) n.n = 0; if (r.marks && r.marks.every(Boolean)) n.marks = []; } return n; }
    if (a.s) { if (slot != null) n.parts = { ...r.parts, [slot]: { s: a.s, at: now } }; else { n.s = a.s; n.at = now; } return n; }
    const items = h.items || h.subs;
    if (a.flip != null) n.marks = items.map((_, i) => !!(r.marks && r.marks[i]) !== (i === a.flip));
    if (a.add) n.n = Math.max(0, Math.min(9999, (r.n || 0) + a.add));
    const hit = items ? n.marks.every(Boolean) : n.n >= h.goal;
    if (h.quit) { if (n.n > h.goal) { if (n.s !== 'fail') { n.s = 'fail'; n.at = now; } } else if (r.s === 'fail' && r.n > h.goal) { delete n.s; delete n.at; } return n; }
    if (hit) { if (n.s !== 'ok') { n.s = 'ok'; n.at = now; } } else if (r.s === 'ok') { delete n.s; delete n.at; }
    return n;
  }

  /** Uma linha da lista, pronta para o desenho. c: {lang, now, recs, open, held, tab, act(id, ação, slot), toggle(id), slot(id, x)} */
  function row(id, c, index) {
    const h = c.extra && c.extra[id] ? c.extra[id] : HABITS[id], lang = c.lang, li = L[lang], r = c.recs[id] || {};
    const multi = h.h && h.h.length > 1, held = c.held && c.held.id === id ? c.held.slot : null;
    const slot = h.h ? slotOf(h, r, multi ? held : null) : null, isOpen = c.open === id;
    const pick = multi ? (isOpen && c.picked != null ? c.picked : slot) : null;
    const part = multi ? (r.parts && r.parts[slot]) || {} : r, chosen = multi ? (r.parts && r.parts[pick]) || {} : r;
    const lateBy = !part.s && slot != null && !h.sub && c.now > slot ? c.now - slot : 0;
    let sub;
    if (multi && !(part.s && held != null)) {
      const done = h.h.filter((x) => r.parts && r.parts[x]), next = h.h.filter((x) => x > slot && !(r.parts && r.parts[x])).map(clock);
      const all = done.every((x) => r.parts[x].s === 'ok');
      const said = !done.length ? '' : all ? t(lang, done.length > 1 ? 'doneN' : 'done1', done.length > 1 ? done.slice(0, -1).map(clock).join(', ') + t(lang, 'and') + clock(done[done.length - 1]) : clock(done[0])) : t(lang, 'logged', done.length, h.h.length);
      const nx = next.join(t(lang, 'and'));
      sub = lateBy ? t(lang, 'late', span(lateBy)) : !said ? t(lang, 'then', nx) : nx ? t(lang, 'doneThen', said, nx) : said;
    } else if (part.s) {
      sub = t(lang, 'at', word(lang, h, part.s), clock(part.at ?? c.now)) + (part.s !== 'ok' && h.goal ? ', ' + t(lang, 'of', r.n || 0, h.goal) : '');
    } else if (lateBy) sub = t(lang, 'late', span(lateBy));
    else if (h.goal) sub = t(lang, h.quit ? 'most' : 'of', r.n || 0, h.goal + ' ' + (h.unitText || t(lang, h.unit)));
    else if (h.items) sub = t(lang, 'items', (r.marks || []).filter(Boolean).length, h.items.length);
    else sub = t(lang, h.sub || (h.quit ? 'quitDaily' : 'daily'));
    const name = typeof h.n === 'string' ? h.n : h.n[li];
    const simple = !h.items && !(h.goal && !h.quit) && !(h.quit && h.goal && (r.n || 0) > h.goal);
    const oneTap = !h.goal && !h.items;
    const act = (a, s) => () => c.act(id, a, multi ? s : null);
    const btn = (s, label) => { const on = chosen.s ? chosen.s === s : s === 'ok'; return { label, pick: act({ s }, pick), bg: on ? 'var(--ink)' : 'var(--paper)', fg: on ? 'var(--paper)' : 'var(--ink)' }; };
    const btns = [...(simple ? [btn('ok', word(lang, h, 'ok'))] : []), btn('fail', t(lang, 'fail')), btn('skip', t(lang, 'skip'))];
    if (chosen.s && c.canClear !== false) btns.push({ label: t(lang, 'clear'), pick: act({ clear: true }, pick), bg: 'var(--paper)', fg: 'var(--ink)' });
    return {
      id, name, sub, isOpen, late: lateBy > 0,
      chip: slot != null ? clock(slot) : String(index + 1), chipW: slot != null ? '64px' : '38px',
      chipBg: lateBy ? 'var(--blue)' : 'transparent', chipLine: lateBy ? 'var(--blue)' : 'var(--edge)', chipFg: lateBy ? 'var(--onblue)' : 'var(--ink)',
      subFg: isOpen || lateBy ? 'var(--blue)' : 'var(--mute)', frame: isOpen ? 'var(--blue)' : 'transparent', fill: isOpen ? 'var(--lblue)' : 'transparent',
      round: h.quit ? '50%' : '11px', boxLine: '2px solid var(--edge)', boxBg: part.s ? (part.s === 'ok' ? 'var(--main)' : 'var(--ink)') : 'var(--paper)', boxFg: part.s === 'ok' ? 'var(--night)' : part.s ? 'var(--paper)' : h.quit ? 'var(--ink)' : 'transparent',
      icon: part.s ? G[part.s] : h.quit ? G.slash : G.none, popName: part.s ? 'pop' : '',
      aria: part.s ? t(lang, 'unmark', name) : oneTap ? t(lang, 'mark', name, word(lang, h, 'ok').toLowerCase()) : t(lang, 'openLog', name),
      toggle: () => c.toggle(id), check: part.s ? act({ clear: true }, slot) : oneTap ? act({ s: 'ok' }, slot) : () => c.toggle(id),
      hasTabs: !!multi, tabs: multi ? h.h.map((x) => { const p = r.parts && r.parts[x]; return { label: clock(x), glyph: p ? G[p.s] : G.none, has: !!p, bg: x === pick ? 'var(--main)' : 'transparent', fg: x === pick ? 'var(--night)' : 'var(--snow)', pick: () => c.slot && c.slot(id, x) }; }) : [],
      hasCount: !!h.goal, n: r.n || 0, goalText: h.goal ? t(lang, h.quit ? 'goalMost' : 'goal', h.goal + ' ' + (h.unitText || t(lang, h.unit))) : '', less: act({ add: -1 }), more: act({ add: 1 }),
      hasItems: !!h.items, items: (h.items || []).map((x, i) => ({ label: x[li], bg: r.marks && r.marks[i] ? 'var(--main)' : 'var(--paper)', fg: r.marks && r.marks[i] ? 'var(--night)' : 'transparent', pick: act({ flip: i }) })),
      btns, rows: isOpen ? '1fr' : '0fr', vis: isOpen ? 'visible' : 'hidden'
    };
  }
  function taskRow(k, c) {
    const lang = c.lang, li = L[lang], r = c.recs[k.id] || {}, done = !!r.s, isOpen = c.open === k.id, late = k.late && !done;
    const b = (label, on, pick) => ({ label, pick, bg: on ? 'var(--ink)' : 'var(--paper)', fg: on ? 'var(--paper)' : 'var(--ink)' });
    const flip = () => c.act(k.id, done ? { clear: true } : { s: 'ok' });
    const base = done ? t(lang, 'doneAt', clock(r.at ?? c.now)) : k.due[li];
    return {
      id: k.id, name: k.n[li], sub: base + (k.subs ? ', ' + t(lang, 'of', (r.marks || []).filter(Boolean).length, k.subs.length) : ''), isOpen, chip: '', chipW: '4px', chipBg: 'transparent', chipLine: 'transparent', chipFg: 'transparent',
      subFg: late || isOpen ? 'var(--blue)' : 'var(--mute)', frame: isOpen ? 'var(--blue)' : 'transparent', fill: isOpen ? 'var(--lblue)' : 'transparent', round: '11px', boxLine: done ? '2px solid var(--edge)' : '2px dashed var(--edge)', boxBg: done ? 'var(--main)' : 'transparent', boxFg: done ? 'var(--night)' : 'transparent', icon: done ? G.ok : G.none, popName: done ? 'pop' : '',
      aria: t(lang, done ? 'unmark' : 'complete', k.n[li]), toggle: () => c.toggle(k.id), check: flip, hasTabs: false, tabs: [], hasCount: false, n: 0, goalText: '', less: null, more: null,
      hasItems: !!k.subs, items: (k.subs || []).map((x, i) => ({ label: x[li], bg: r.marks && r.marks[i] ? 'var(--main)' : 'var(--paper)', fg: r.marks && r.marks[i] ? 'var(--night)' : 'transparent', pick: () => c.act(k.id, { flip: i }) })),
      btns: done ? [b(t(lang, 'clear'), false, flip)] : [b(t(lang, 'done'), true, flip), b(t(lang, late ? 'move' : 'edit'), false, null), b(t(lang, 'del'), false, null)],
      rows: isOpen ? '1fr' : '0fr', vis: isOpen ? 'visible' : 'hidden'
    };
  }
  /** As linhas de uma aba, na ordem do app: com horário segue o relógio; vários horários usam o próximo. */
  function rows(tab, cast, c) {
    if (tab === 2) return TASKS.map((k) => taskRow(k, c));
    const get = (id) => (c.extra && c.extra[id]) || HABITS[id];
    const ids = cast.filter((id) => !!get(id).h === (tab === 0));
    if (tab === 0) { const at = (id) => slotOf(get(id), c.recs[id] || {}, c.held && c.held.id === id ? c.held.slot : null); ids.sort((a, b) => at(a) - at(b)); }
    return ids.map((id, i) => row(id, c, i));
  }
  const progress = (cast, recs, extra) => ({ total: cast.length, done: cast.filter((id) => settled((extra && extra[id]) || HABITS[id], recs[id])).length });

  // ---------- sons do app ----------
  let ctx, playing;
  const cache = {};
  // Volume de cada som: baixo, e com a mesma força entre eles.
  const LEVEL = { sino: .16, onda: .14, gaivota: .09, gota: .18 };
  async function play(id) {
    const data = window.RIVER_SOUNDS && window.RIVER_SOUNDS[id];
    if (!data) return;
    try {
      ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
      if (ctx.state === 'suspended') await ctx.resume();
      if (!cache[id]) { const s = atob(data), b = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) b[i] = s.charCodeAt(i); cache[id] = await ctx.decodeAudioData(b.buffer); }
      if (playing) playing.stop();
      playing = ctx.createBufferSource(); playing.buffer = cache[id]; const gain = ctx.createGain(); gain.gain.value = LEVEL[id] ?? .12; playing.connect(gain); gain.connect(ctx.destination); playing.start();
    } catch (e) { /* sem áudio neste navegador: a escolha continua valendo */ }
  }
  /** Toque curto e neutro, gerado na hora, para o que não tem som próprio no app. */
  async function tick() {
    try {
      ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
      if (ctx.state === 'suspended') await ctx.resume();
      if (playing) { try { playing.stop(); } catch (e) { /* já tinha acabado */ } }
      const o = ctx.createOscillator(), g = ctx.createGain(), t0 = ctx.currentTime;
      o.type = 'sine'; o.frequency.setValueAtTime(520, t0); o.frequency.exponentialRampToValueAtTime(780, t0 + .07);
      g.gain.setValueAtTime(.0001, t0); g.gain.exponentialRampToValueAtTime(.07, t0 + .012); g.gain.exponentialRampToValueAtTime(.0001, t0 + .16);
      o.connect(g); g.connect(ctx.destination); o.start(t0); o.stop(t0 + .18); playing = o;
    } catch (e) { /* sem áudio neste navegador */ }
  }
  const SOUNDS = [['sino', 'bell', 'bell'], ['onda', 'wave', 'wave'], ['gaivota', 'gull', 'gull'], ['gota', 'dropS', 'drop']];
  const sounds = (lang, on, pick) => SOUNDS.map(([id, w, i]) => ({ id, label: t(lang, w), a: I[i][0], b: I[i][1] || G.none, on: id === on, bg: id === on ? 'var(--main)' : 'transparent', line: id === on ? 'var(--edge)' : 'transparent', fg: id === on ? 'var(--night)' : 'var(--ink)', icon: id === on ? 'var(--sail)' : 'var(--icon)', tick: id === on ? 'var(--night)' : 'transparent', pick: () => { play(id); pick(id); } }));

  const isDark = (theme) => theme === 'dark' || (theme === 'system' && typeof matchMedia === 'function' && matchMedia('(prefers-color-scheme: dark)').matches);
  const langs = (on, pick) => [['pt', 'PT', 'Português'], ['en', 'EN', 'English'], ['es', 'ES', 'Español']].map(([id, short, label]) => ({ id, short, label, on: id === on, bg: id === on ? 'var(--main)' : 'transparent', fg: id === on ? 'var(--night)' : 'var(--snow)', pick: () => pick(id) }));
  return { L, t, G, I, APPS, HABITS, CAST, START, TASKS, accents, sounds, langs, rows, progress, apply, settled, slotOf, clock, span, play, tick, isDark };
})();
