'use strict';

const STORAGE_KEY = 'aalami-enti-v1';
const WATER_INTERVAL = 24 * 60 * 60 * 1000;

const roseMessages = [
  { title: 'الوردة الأولى · عيونك', message: 'في عيونك عالم، وكل ما أتوه فيه بلاقي حالي.' },
  { title: 'الوردة الثانية · حبك', message: 'لو الحب ورد، كنت زرعتلك بستان وما خليت يوم يمر بدون ما يزهر.' },
  { title: 'الوردة الثالثة · وجودك', message: 'وجودك بحياتي مش تفصيل، إنتِ أجمل تفاصيلها.' },
  { title: 'الوردة الرابعة · اشتياقي', message: 'في غيابك حتى الأماكن اللي بحبها بتصير ناقصة.' },
  { title: 'الوردة الخامسة · زعلك', message: 'ما بحب أشوف الزعل بعيونك، وبعرف إن الكلمة الحلوة ما بتصلح كل شيء، بس نفسي أكون سبب ابتسامتك.' },
  { title: 'الوردة السادسة · اعتذاري', message: 'إذا جرحت قلبك بيوم، سامحيني، ما بدي يكون مني إشي يوجعك بدل ما يفرحك.' },
  { title: 'الوردة السابعة · ضحكتك', message: 'ضحكتك مثل أول شمس بعد شتا طويل.' },
  { title: 'الوردة الثامنة · اختياري', message: 'من بين كل الصدف، إنتِ الصدفة اللي بتمنى تضل معي.' },
  { title: 'الوردة التاسعة · مكانك', message: 'إلك مكان بقلبي ما بتوصله المسافات ولا بتغيره الأيام.' },
  { title: 'الوردة العاشرة · الأخيرة', message: 'لو خيروني بين ألف حكاية حلوة، بختار أعيش حكايتي معك.' }
];

const quizQuestions = [
  {
    title: 'المرحلة الأولى · سر الحب',
    question: 'إشي كل ما أعطيته من قلبك، بكبر، وما إله وزن ولا بنقدر نمسكه بإيدينا، شو هو؟',
    options: ['المال', 'الحب', 'الوقت', 'الذهب'], answer: 1,
    success: 'بداية حلوة! الحب هو أول خيط بالمفتاح.'
  },
  {
    title: 'المرحلة الثانية · لغة العيون',
    question: 'إشي ما بحكي ولا كلمة، بس ممكن يوصل للقلب كلام أكثر من ألف رسالة، شو هو؟',
    options: ['الصوت', 'الكتاب', 'النظرة', 'الهاتف'], answer: 2,
    success: 'شطورة! في نظرات بتحكي حكاية كاملة.'
  },
  {
    title: 'المرحلة الثالثة · الغياب',
    question: 'شعور بيخليك تتذكري شخص حتى لو ما كان قدامك، وكل ما طال غيابه ممكن يزيد، شو هو؟',
    options: ['الخوف', 'الشوق', 'النوم', 'التعب'], answer: 1,
    success: 'صح! الشوق بخلي الغايب حاضر بالقلب.'
  },
  {
    title: 'المرحلة الرابعة · الذكريات',
    question: 'إشي بنعيشه مرة، لكن ممكن نرجع نعيشه آلاف المرات بذاكرتنا، شو هو؟',
    options: ['الحلم', 'المستقبل', 'الذكرى', 'الساعة'], answer: 2,
    success: 'ممتاز! الذكريات الحلوة بتضل عايشة فينا.'
  },
  {
    title: 'المرحلة الخامسة · المفتاح الأخير',
    question: 'اسم من ثلاثة أحرف، لما ينذكر بترسم البسمة على وجه شخص بحبّه، مين هي؟',
    options: ['ليلى', 'سارة', 'شهد', 'نور'], answer: 2,
    success: 'وصلتي للمفتاح الأخير، والاسم كان واضح من البداية.'
  }
];

const treeMessages = [
  'كل حكاية جميلة إلها بداية، وهاي بدايتنا.',
  'الأشياء الصغيرة لما نهتم فيها بتصير كبيرة.',
  'اليوم طلعت ورقة جديدة، وصار في سبب جديد للابتسامة.',
  'الحلو مش بسرعة الوصول، الحلو بالاهتمام بالطريق.',
  'نص الطريق، وشجرتنا بلشت تبين جمالها.',
  'كل يوم بنضيف إشي جديد لحكايتنا.',
  'سبعة أيام من الاهتمام، ولسه الجمال جاي.',
  'حتى البراعم الصغيرة بتخبّي وراها أجمل الزهور.',
  'بكرا بتكتمل شجرتنا، وبتصير أجمل من أول يوم.',
  'كبرت شجرتنا وأزهرت، وإن شاء الله تضل أيامنا مليانة زهور وفرح.'
];

const treeStageTitles = [
  'بداية الحكاية', 'شتلة صغيرة', 'شتلة صغيرة', 'بداية النمو', 'بداية النمو',
  'شجرة ناشئة', 'شجرة ناشئة', 'أغصان مورقة', 'أغصان مورقة', 'براعمها الأولى', 'اكتملت الحكاية'
];

const defaultState = {
  openedRoses: [],
  quizProgress: 0,
  quizChestOpened: false,
  treeWaterCount: 0,
  treeLastWaterAt: 0
};

let state = loadState();
let soundEnabled = false;
let audioContext = null;
let toastTimeout = null;
let timerInterval = null;
let lastFocusedElement = null;

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}') || {};
    return {
      ...defaultState,
      ...saved,
      openedRoses: Array.isArray(saved.openedRoses) ? saved.openedRoses : [],
      quizProgress: Math.max(0, Math.min(5, Number(saved.quizProgress) || 0)),
      treeWaterCount: Math.max(0, Math.min(10, Number(saved.treeWaterCount) || 0)),
      treeLastWaterAt: Number(saved.treeLastWaterAt) || 0
    };
  } catch (error) {
    console.warn('تعذّر قراءة التقدم المحفوظ:', error);
    return { ...defaultState };
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (error) {
    console.warn('تعذّر حفظ التقدم على هذا المتصفح:', error);
    showToast('المتصفح منع حفظ التقدم. تأكدي من السماح بالتخزين للموقع.');
  }
}

function showScreen(name) {
  const next = $(`[data-screen="${name}"]`);
  if (!next) return;

  $$('[data-screen]').forEach((screen) => {
    const active = screen.dataset.screen === name;
    screen.hidden = !active;
    screen.classList.toggle('is-active', active);
  });

  $('#topbar').hidden = name === 'intro';
  $('#siteFooter').hidden = name === 'intro';
  window.scrollTo({ top: 0, behavior: 'smooth' });

  if (name === 'garden') renderGarden();
  if (name === 'quiz') renderQuiz();
  if (name === 'tree') renderTree();
}

function showModal({ eyebrow = 'رسالة من القلب', title = 'إلك وحدك', message, decoration = '✿' }) {
  lastFocusedElement = document.activeElement;
  $('#modalEyebrow').textContent = eyebrow;
  $('#modalTitle').textContent = title;
  $('#modalMessage').textContent = message;
  $('#modalDecoration').textContent = decoration;
  $('#modalBackdrop').hidden = false;
  document.body.classList.add('modal-open');
  $('#modalClose').focus();
  playChime('open');
}

function closeModal() {
  $('#modalBackdrop').hidden = true;
  document.body.classList.remove('modal-open');
  if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') lastFocusedElement.focus();
}

function showToast(message) {
  const toast = $('#toast');
  toast.textContent = message;
  toast.classList.add('is-visible');
  window.clearTimeout(toastTimeout);
  toastTimeout = window.setTimeout(() => toast.classList.remove('is-visible'), 2900);
}

function playChime(type = 'tap') {
  if (!soundEnabled) return;
  try {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    audioContext = audioContext || new AudioContextClass();
    if (audioContext.state === 'suspended') audioContext.resume();
    const now = audioContext.currentTime;
    const notes = type === 'success' ? [523.25, 659.25, 783.99] : type === 'open' ? [493.88, 659.25] : [587.33];
    notes.forEach((frequency, index) => {
      const oscillator = audioContext.createOscillator();
      const gain = audioContext.createGain();
      oscillator.type = 'sine';
      oscillator.frequency.setValueAtTime(frequency, now + index * 0.09);
      gain.gain.setValueAtTime(0.0001, now + index * 0.09);
      gain.gain.exponentialRampToValueAtTime(0.045, now + index * 0.09 + 0.025);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + index * 0.09 + 0.28);
      oscillator.connect(gain);
      gain.connect(audioContext.destination);
      oscillator.start(now + index * 0.09);
      oscillator.stop(now + index * 0.09 + 0.3);
    });
  } catch (error) {
    console.warn('تعذّر تشغيل المؤثر الصوتي:', error);
  }
}

function createPetals() {
  const field = $('#petalField');
  const count = window.matchMedia('(max-width: 620px)').matches ? 9 : 16;
  for (let i = 0; i < count; i += 1) {
    const petal = document.createElement('span');
    petal.className = 'floating-petal';
    petal.style.left = `${Math.random() * 100}%`;
    petal.style.setProperty('--duration', `${12 + Math.random() * 13}s`);
    petal.style.setProperty('--delay', `${-Math.random() * 22}s`);
    petal.style.opacity = `${0.18 + Math.random() * 0.22}`;
    field.appendChild(petal);
  }
}

function roseSvg(index) {
  const palette = [
    ['#f29abd', '#d94f87'], ['#ffd0df', '#e77aa5'], ['#e989ad', '#bd3f77'],
    ['#f4b6cd', '#d65d91'], ['#ffe0e9', '#d86b97']
  ];
  const [light, dark] = palette[index % palette.length];
  return `
  <svg viewBox="0 0 90 100" aria-hidden="true">
    <defs><linearGradient id="rosePetal${index}" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${light}"/><stop offset="1" stop-color="${dark}"/></linearGradient><linearGradient id="roseStem${index}" x1="0" y1="0" x2="1" y2="0"><stop stop-color="#47764e"/><stop offset=".5" stop-color="#91b18a"/><stop offset="1" stop-color="#47764e"/></linearGradient></defs>
    <path d="M45 42 C44 60 43 73 46 93" fill="none" stroke="url(#roseStem${index})" stroke-width="4" stroke-linecap="round"/>
    <path d="M45 70 C30 55 21 64 36 77 C42 80 44 76 45 70Z" fill="#6f9b70"/><path d="M45 82 C58 64 70 73 54 87 C49 89 47 86 45 82Z" fill="#88ad7d"/>
    <g transform="translate(45 34)">
      <ellipse cx="0" cy="-14" rx="10" ry="15" fill="url(#rosePetal${index})"/><ellipse cx="12" cy="-7" rx="10" ry="14" transform="rotate(52 12 -7)" fill="url(#rosePetal${index})"/>
      <ellipse cx="11" cy="8" rx="10" ry="14" transform="rotate(112 11 8)" fill="url(#rosePetal${index})"/><ellipse cx="-3" cy="13" rx="10" ry="14" transform="rotate(178 -3 13)" fill="url(#rosePetal${index})"/>
      <ellipse cx="-13" cy="3" rx="10" ry="14" transform="rotate(235 -13 3)" fill="url(#rosePetal${index})"/><ellipse cx="-10" cy="-9" rx="9" ry="13" transform="rotate(300 -10 -9)" fill="url(#rosePetal${index})"/>
      <path d="M-7 1 Q-5 -12 5 -8 Q13 1 4 9 Q-7 12 -7 1Z" fill="${dark}" opacity=".72"/><path d="M-2 -3 Q2 -9 7 -2 Q8 4 1 5" fill="none" stroke="#ffe2eb" stroke-width="2" stroke-linecap="round" opacity=".6"/>
    </g>
  </svg>`;
}

function renderGarden() {
  const grid = $('#roseGrid');
  grid.innerHTML = '';
  roseMessages.forEach((rose, index) => {
    const opened = state.openedRoses.includes(index);
    const button = document.createElement('button');
    button.type = 'button';
    button.className = `rose-tile${opened ? ' is-opened' : ''}`;
    button.setAttribute('aria-label', `افتحي ${rose.title}`);
    button.innerHTML = `<span class="rose-illustration">${roseSvg(index)}</span><span class="rose-tile-label">الوردة ${index + 1}</span><span class="rose-tile-state">${opened ? 'انفتحت رسالتها ♥' : 'اضغطي لتفتحيها'}</span>`;
    button.addEventListener('click', () => {
      if (!state.openedRoses.includes(index)) {
        state.openedRoses.push(index);
        saveState();
        renderGarden();
      }
      showModal({ eyebrow: 'رسالة من حديقة الورد', title: rose.title, message: rose.message, decoration: '✿' });
      playChime('success');
    });
    grid.appendChild(button);
  });
  $('#roseCount').textContent = state.openedRoses.length;
}

function renderQuiz() {
  const progress = state.quizProgress;
  $('#quizQuestionWrap').hidden = progress >= quizQuestions.length;
  $('#chestFinale').hidden = progress < quizQuestions.length;
  $('#quizProgressText').textContent = progress >= 5 ? 'اكتملت الرحلة' : `اللغز ${progress + 1} من 5`;
  $('#quizProgressBar').style.width = `${progress * 20}%`;
  const keys = $$('.path-key');
  keys.forEach((key, index) => {
    key.classList.toggle('is-done', index < progress);
    key.classList.toggle('is-current', index === progress && progress < 5);
  });
  if (progress >= quizQuestions.length) return;

  const item = quizQuestions[progress];
  $('#questionKicker').textContent = item.title;
  $('#quizQuestion').textContent = item.question;
  $('#quizFeedback').textContent = 'اختاري الإجابة اللي بتحسيها صح.';
  $('#quizFeedback').className = 'quiz-feedback';
  const grid = $('#answerGrid');
  grid.innerHTML = '';
  item.options.forEach((option, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'answer-option';
    button.textContent = `${['أ', 'ب', 'ج', 'د'][index]}. ${option}`;
    button.addEventListener('click', () => selectAnswer(index, button));
    grid.appendChild(button);
  });
}

function selectAnswer(selectedIndex, selectedButton) {
  const questionIndex = state.quizProgress;
  const item = quizQuestions[questionIndex];
  if (!item || state.quizProgress >= 5) return;
  const buttons = $$('.answer-option', $('#answerGrid'));
  buttons.forEach((button) => { button.disabled = true; });

  if (selectedIndex === item.answer) {
    selectedButton.classList.add('is-correct');
    const feedback = $('#quizFeedback');
    feedback.textContent = item.success;
    feedback.className = 'quiz-feedback is-success';
    state.quizProgress = Math.min(5, state.quizProgress + 1);
    saveState();
    playChime('success');
    window.setTimeout(() => renderQuiz(), 950);
  } else {
    selectedButton.classList.add('is-wrong');
    const correctButton = buttons[item.answer];
    if (correctButton) correctButton.classList.add('is-correct');
    const feedback = $('#quizFeedback');
    feedback.textContent = 'مش هاي الإجابة، جربي مرة ثانية، المفتاح لسه بستناكي.';
    feedback.className = 'quiz-feedback is-error';
    playChime('tap');
    window.setTimeout(() => {
      buttons.forEach((button) => { button.disabled = false; button.classList.remove('is-wrong', 'is-correct'); });
      feedback.textContent = 'خذي وقتك وفكري فيها مرة ثانية.';
      feedback.className = 'quiz-feedback';
    }, 1050);
  }
}

function openChest() {
  const chest = $('.treasure-chest');
  const lid = $('.chest-lid');
  if (chest) chest.classList.add('is-opening');
  if (lid) lid.classList.add('is-open');
  state.quizChestOpened = true;
  saveState();
  playChime('success');
  window.setTimeout(() => {
    showModal({
      eyebrow: 'رسالة من داخل الصندوق',
      title: 'مفتاح قلبي ♥',
      message: 'شهد، يمكن مش دايماً بعرف أعبّر بالطريقة الصح، ويمكن مرات بقصر أو بغلط، بس بدي تعرفي إن وجودك بحياتي إله قيمة كبيرة عندي. ما بدي علاقتنا تكون مجرد كلام حلو، بدي تكون أفعال واهتمام وصدق، وبدي أضل أتعلم كيف أكون الشخص اللي بيريّح قلبك مش اللي بيتعبه.',
      decoration: '♥'
    });
  }, 550);
}

function treeSvg(count) {
  const is = (minimum) => count >= minimum ? 'is-visible' : 'is-hidden';
  const isRange = (minimum, maximum) => count >= minimum && count < maximum ? 'is-visible' : 'is-hidden';
  return `
  <svg viewBox="0 0 600 420" role="img" aria-label="شجرة كرز تنمو تدريجياً من شتلة صغيرة إلى شجرة مزهرة">
    <defs>
      <linearGradient id="barkGradient" x1="0" y1="0" x2="1" y2="0"><stop stop-color="#65432f"/><stop offset=".28" stop-color="#a47750"/><stop offset=".55" stop-color="#c09266"/><stop offset=".78" stop-color="#896042"/><stop offset="1" stop-color="#563d2d"/></linearGradient>
      <linearGradient id="leafGradient" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#bdd5a5"/><stop offset=".4" stop-color="#7eaa72"/><stop offset="1" stop-color="#487b56"/></linearGradient>
      <linearGradient id="leafLight" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#d3e2b5"/><stop offset=".55" stop-color="#91b97d"/><stop offset="1" stop-color="#5e8f64"/></linearGradient>
      <radialGradient id="flowerGradient"><stop offset="0" stop-color="#fff3f5"/><stop offset=".7" stop-color="#f6c2d3"/><stop offset="1" stop-color="#e993b2"/></radialGradient>
      <linearGradient id="soilGradient" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#987554"/><stop offset="1" stop-color="#604b3b"/></linearGradient>
      <filter id="treeShadow" x="-30%" y="-30%" width="160%" height="170%"><feGaussianBlur stdDeviation="7"/></filter>
    </defs>
    <circle cx="472" cy="69" r="31" fill="#fff4d9" opacity=".9"/><circle cx="472" cy="69" r="48" fill="#fff4d9" opacity=".18"/>
    <path d="M0 350 Q95 326 185 348 T375 345 T600 342 L600 420 L0 420Z" fill="#d9e7cd" opacity=".7"/>
    <ellipse cx="300" cy="373" rx="151" ry="20" fill="#6f7f59" opacity=".16" filter="url(#treeShadow)"/>
    <path d="M0 369 Q90 354 165 367 T320 364 T470 365 T600 357 L600 420 L0 420Z" fill="url(#soilGradient)"/>
    <path d="M0 369 Q100 353 190 367 T385 365 T600 358" fill="none" stroke="#b9cfa4" stroke-width="7" stroke-linecap="round"/>
    <g opacity=".65" fill="#6e9a69"><path d="M91 371q-9-24-2-31q13 13 9 31Z"/><path d="M111 368q4-23 17-27q2 17-10 29Z"/><path d="M497 366q-4-22 6-31q12 15 2 33Z"/><path d="M520 364q7-23 21-21q-2 17-17 25Z"/></g>
    <g class="tree-layer ${count < 3 ? 'is-visible' : 'is-hidden'}" id="treeSeedling">
      <path d="M300 370 Q297 347 300 319 Q303 299 297 286" fill="none" stroke="#668b58" stroke-width="6" stroke-linecap="round"/>
      <path d="M299 315 Q267 282 247 296 Q249 322 294 324 Q308 319 299 315Z" fill="url(#leafLight)" stroke="#6f9a68" stroke-width="1.5"/>
      <path d="M300 306 Q323 270 351 280 Q351 307 307 317 Q297 314 300 306Z" fill="url(#leafGradient)" stroke="#679266" stroke-width="1.5"/>
      <path d="M250 300 Q271 306 294 319 M348 284 Q326 295 304 312" fill="none" stroke="#71976b" stroke-width="1.4"/>
      <path d="M297 286 Q283 268 286 258" fill="none" stroke="#668b58" stroke-width="2" stroke-linecap="round"/>
    </g>
    <g class="tree-layer ${isRange(3, 5)}" id="treeSmall">
      <path class="tree-trunk" d="M281 371 Q292 337 291 300 Q291 276 279 246 Q276 228 284 210 Q292 235 299 256 Q311 277 308 303 Q307 337 321 371Z"/>
      <path class="tree-branch" d="M297 307 Q267 280 246 250 Q234 234 218 230 M298 292 Q329 267 348 238 Q359 220 377 213"/>
      <path class="tree-branch thin" d="M246 250 Q248 224 238 209 M348 238 Q343 213 353 197"/>
      <g class="tree-leaf-cluster"><path class="tree-leaf" d="M216 233 C188 199 208 173 244 193 C267 210 254 236 216 233Z"/><path class="tree-leaf light" d="M242 252 C218 228 231 204 260 215 C278 230 266 250 242 252Z"/><path class="tree-leaf" d="M375 216 C382 178 413 174 427 207 C428 233 402 240 375 216Z"/><path class="tree-leaf light" d="M351 243 C344 211 368 198 388 219 C398 241 377 252 351 243Z"/></g>
      <g class="tree-leaf-cluster"><path class="tree-leaf light" d="M284 218 C260 190 274 164 305 174 C325 192 312 216 284 218Z"/><path class="tree-leaf" d="M300 228 C301 192 332 182 347 210 C350 236 323 245 300 228Z"/></g>
    </g>
    <g class="tree-layer ${isRange(5, 7)}" id="treeMedium">
      <path class="tree-trunk" d="M279 372 Q290 327 283 278 Q273 239 262 208 Q252 181 267 159 Q274 188 291 215 Q309 247 307 280 Q306 330 324 372Z"/>
      <path class="tree-branch" d="M292 303 Q250 268 226 220 Q211 196 187 184 M297 284 Q335 250 364 205 Q380 181 402 174 M285 263 Q257 229 263 194 M302 246 Q322 216 319 184"/>
      <path class="tree-branch thin" d="M226 220 Q220 190 202 173 M364 205 Q365 177 383 157 M319 184 Q337 160 337 143"/>
      <g class="tree-leaf-cluster">
        <path class="tree-leaf" d="M184 190 C155 157 174 126 207 144 C230 167 215 193 184 190Z"/><path class="tree-leaf light" d="M215 222 C184 197 197 168 230 179 C252 201 241 224 215 222Z"/>
        <path class="tree-leaf" d="M401 180 C400 143 432 129 449 160 C453 190 424 201 401 180Z"/><path class="tree-leaf light" d="M368 210 C355 178 380 158 404 181 C414 205 391 220 368 210Z"/>
        <path class="tree-leaf" d="M260 177 C243 141 264 116 294 135 C311 160 289 181 260 177Z"/><path class="tree-leaf light" d="M316 187 C305 150 332 130 355 155 C362 184 340 198 316 187Z"/>
      </g>
      <g class="tree-leaf-cluster"><path class="tree-leaf light" d="M241 253 C211 227 222 199 255 208 C277 229 266 251 241 253Z"/><path class="tree-leaf" d="M347 244 C339 210 364 194 387 219 C396 245 372 257 347 244Z"/></g>
    </g>
    <g class="tree-layer ${is(7)}" id="treeFull">
      <path class="tree-branch" d="M291 279 Q253 230 238 191 Q222 154 193 145 M299 270 Q343 219 373 174 Q395 143 424 136 M288 235 Q271 190 284 147 M307 225 Q328 180 323 139"/>
      <path class="tree-branch thin" d="M193 145 Q177 119 183 99 M424 136 Q445 111 466 106 M284 147 Q268 121 273 98 M323 139 Q338 111 337 92"/>
      <g class="tree-leaf-cluster">
        <path class="tree-leaf" d="M176 152 C138 129 149 92 185 100 C214 124 205 151 176 152Z"/><path class="tree-leaf light" d="M207 181 C175 157 188 124 221 136 C244 161 232 184 207 181Z"/>
        <path class="tree-leaf" d="M443 145 C431 105 461 82 486 111 C493 144 467 158 443 145Z"/><path class="tree-leaf light" d="M399 175 C387 139 414 118 439 145 C446 174 422 187 399 175Z"/>
        <path class="tree-leaf light" d="M263 150 C235 116 254 82 287 99 C309 126 293 152 263 150Z"/><path class="tree-leaf" d="M303 149 C289 112 317 87 343 115 C352 146 328 161 303 149Z"/>
        <path class="tree-leaf" d="M326 181 C323 141 355 125 375 157 C378 190 349 198 326 181Z"/>
        <path class="tree-leaf light" d="M231 221 C203 194 218 164 249 175 C270 199 258 222 231 221Z"/><path class="tree-leaf" d="M366 221 C359 185 388 167 410 195 C415 225 389 237 366 221Z"/>
      </g>
    </g>
    <g class="tree-layer ${is(9)}" id="treeBuds">
      <g fill="#fff1f5"><circle class="tree-bud" cx="184" cy="119" r="5"/><circle class="tree-bud" cx="219" cy="161" r="4"/><circle class="tree-bud" cx="273" cy="111" r="5"/><circle class="tree-bud" cx="338" cy="111" r="4"/><circle class="tree-bud" cx="389" cy="147" r="5"/><circle class="tree-bud" cx="454" cy="119" r="4"/><circle class="tree-bud" cx="238" cy="199" r="4"/><circle class="tree-bud" cx="387" cy="196" r="5"/></g>
    </g>
    <g class="tree-layer ${count >= 10 ? 'is-visible' : 'is-hidden'}" id="treeBlossoms">
      ${flower(184, 119)}${flower(219, 161)}${flower(273, 111)}${flower(338, 111)}${flower(389, 147)}${flower(454, 119)}${flower(238, 199)}${flower(387, 196)}${flower(306, 154)}${flower(421, 169)}${flower(164, 146)}${flower(350, 179)}${flower(257, 136)}${flower(435, 143)}
    </g>
    <g class="tree-layer ${is(1)}" id="treeGrass">
      <path d="M254 371q-7-21 2-30q11 16 5 29m20 1q3-24 15-28q5 16-8 30m22-1q10-22 23-20q-2 18-18 24m42-1q-2-17 8-25q9 17-1 27" fill="none" stroke="#83a777" stroke-width="3" stroke-linecap="round"/>
    </g>
    <g class="water-splash" id="waterSplash" opacity="0">
      <circle cx="240" cy="290" r="5"/><circle cx="360" cy="276" r="4"/><circle cx="329" cy="311" r="3"/><circle cx="264" cy="323" r="3"/>
    </g>
  </svg>`;
}

function flower(x, y) {
  return `<g class="tree-flower" transform="translate(${x} ${y})"><ellipse cx="0" cy="-6" rx="5" ry="8"/><ellipse cx="6" cy="-2" rx="5" ry="8" transform="rotate(65 6 -2)"/><ellipse cx="4" cy="5" rx="5" ry="8" transform="rotate(135 4 5)"/><ellipse cx="-4" cy="5" rx="5" ry="8" transform="rotate(205 -4 5)"/><ellipse cx="-6" cy="-2" rx="5" ry="8" transform="rotate(290 -6 -2)"/><circle class="tree-flower-center" r="3"/></g>`;
}

function timeUntilWater() {
  if (state.treeWaterCount >= 10) return 0;
  if (!state.treeLastWaterAt) return 0;
  return Math.max(0, WATER_INTERVAL - (Date.now() - state.treeLastWaterAt));
}

function formatRemaining(milliseconds) {
  const totalSeconds = Math.ceil(milliseconds / 1000);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

function renderTree() {
  const count = state.treeWaterCount;
  $('#treeDayCount').textContent = count;
  $('#treeStageTitle').textContent = treeStageTitles[count];
  $('#treeProgressBar').style.width = `${count * 10}%`;
  $('#treeScene').innerHTML = treeSvg(count);
  $('#treeMessage').textContent = count > 0 ? treeMessages[count - 1] : 'كل حكاية جميلة إلها بداية، وهاي بدايتنا.';
  updateWaterButton();
}

function updateWaterButton() {
  const button = $('#waterButton');
  const timer = $('#waterTimer');
  const remaining = timeUntilWater();
  if (state.treeWaterCount >= 10) {
    button.disabled = true;
    button.innerHTML = '<span class="water-drop">♥</span> اكتملت شجرتنا';
    timer.textContent = 'وصلت شجرتنا لشكلها النهائي';
  } else if (remaining > 0) {
    button.disabled = true;
    button.innerHTML = '<span class="water-drop">♧</span> ارتاحي شوي';
    timer.textContent = `السقاية التالية بعد ${formatRemaining(remaining)}`;
  } else {
    button.disabled = false;
    button.innerHTML = '<span class="water-drop">♧</span> اسقي شجرتنا';
    timer.textContent = state.treeWaterCount === 0 ? 'السقاية الأولى بانتظارك' : 'صار وقت السقاية الجديدة';
  }
}

function waterTree() {
  if (state.treeWaterCount >= 10) {
    showToast('شجرتنا اكتملت وصارت بأجمل شكل ♥');
    return;
  }
  if (timeUntilWater() > 0) {
    showToast('لسه بدها وقت قبل السقاية الجاية.');
    updateWaterButton();
    return;
  }

  state.treeWaterCount += 1;
  state.treeLastWaterAt = Date.now();
  saveState();
  renderTree();
  const splash = $('#waterSplash');
  if (splash) {
    splash.classList.remove('water-splash');
    void splash.getBoundingClientRect();
    splash.classList.add('water-splash');
  }
  playChime('success');
  if (state.treeWaterCount === 10) {
    window.setTimeout(() => showModal({
      eyebrow: 'اكتملت شجرتنا',
      title: 'عشرة أيام من الاهتمام 🌸',
      message: treeMessages[9],
      decoration: '✿'
    }), 500);
  }
}

function resetQuiz() {
  const confirmed = window.confirm('متأكدة إنك بدك ترجعي الألغاز من البداية؟');
  if (!confirmed) return;
  state.quizProgress = 0;
  state.quizChestOpened = false;
  saveState();
  renderQuiz();
  showToast('رجعنا من أول لغز. بالتوفيق ♥');
}

function toggleSound() {
  soundEnabled = !soundEnabled;
  $('#soundToggle').setAttribute('aria-pressed', String(soundEnabled));
  $('#soundToggle').setAttribute('aria-label', soundEnabled ? 'إيقاف المؤثرات الصوتية' : 'تشغيل المؤثرات الصوتية');
  $('#soundIcon').textContent = soundEnabled ? '♫' : '♪';
  showToast(soundEnabled ? 'المؤثرات الصوتية اشتغلت' : 'تم إيقاف المؤثرات الصوتية');
  if (soundEnabled) playChime('success');
}

function bindEvents() {
  $('#enterButton').addEventListener('click', () => { playChime('success'); showScreen('home'); });
  $$('[data-go]').forEach((button) => button.addEventListener('click', () => {
    playChime('tap');
    showScreen(button.dataset.go);
  }));
  $('#soundToggle').addEventListener('click', toggleSound);
  $('#modalClose').addEventListener('click', closeModal);
  $('#modalOkay').addEventListener('click', closeModal);
  $('#modalBackdrop').addEventListener('click', (event) => {
    if (event.target === $('#modalBackdrop')) closeModal();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !$('#modalBackdrop').hidden) closeModal();
  });
  $('#openChestButton').addEventListener('click', openChest);
  $('#resetQuizButton').addEventListener('click', resetQuiz);
  $('#waterButton').addEventListener('click', waterTree);
}

function init() {
  createPetals();
  bindEvents();
  $('#topbar').hidden = true;
  $('#siteFooter').hidden = true;
  timerInterval = window.setInterval(() => {
    if (!$('[data-screen="tree"]').hidden) updateWaterButton();
  }, 1000);
  window.addEventListener('pagehide', () => {
    if (timerInterval) window.clearInterval(timerInterval);
  });
}

document.addEventListener('DOMContentLoaded', init);
